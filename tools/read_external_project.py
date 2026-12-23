"""Read MAYCAD XML or SKP via SketchUp 2022 C API. Never writes the source file."""
import ctypes as C
import base64
import hashlib
import json
import math
import os
import sys
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

LIMIT = 100 * 1024 * 1024


def scene(path):
    raw = path.read_bytes()
    if len(raw) > LIMIT:
        raise ValueError('MAYCAD 文件超过 100 MB')
    if b'<!DOCTYPE' in raw.upper() or b'<!ENTITY' in raw.upper():
        raise ValueError('不接受外部 XML 实体')
    root = ET.fromstring(raw)
    if root.tag != 'scene' or root.findtext('version') != '14':
        raise ValueError('仅支持已核实的 MAYCAD scene XML v14')
    objects = []
    for item in root.findall('./objects/object'):
        vector = item.find('./position/Vector3d')
        pos = [float(vector.findtext(k)) for k in ('x', 'y', 'z')] if vector is not None else [0, 0, 0]
        contour = [[float(v.findtext('x')), float(v.findtext('y')), float(v.findtext('z'))] for v in item.findall('./contour/Vector3d')]
        slice_top = item.find('slicetop')
        slice_bottom = item.find('slicebottom')
        hole_slots = item.findall('.//hole_slot')
        objects.append({'id': item.findtext('id'), 'type': item.findtext('type'), 'name': item.findtext('name'),
                        'uid': item.findtext('profile'), 'heightCm': item.findtext('height'),
                        'widthCm': item.findtext('width'), 'rotation': item.findtext('rotation'),
                        'positionCm': pos, 'contourCm': contour, 'color': item.findtext('cust_color'),
                        'pseudoNormals': [[float(slot.findtext(k)) for k in ('nx', 'ny', 'nz')] for slot in item.findall('./pseudo_slot_list/panel_pseudo_slot')],
                        'group': item.findtext('group_stack'), 'parent': item.findtext('parent'),
                        'comment': item.findtext('comment'), 'accessories': item.findtext('accessories'),
                        'sliceTop': ET.tostring(slice_top, encoding='unicode') if slice_top is not None else None,
                        'sliceBottom': ET.tostring(slice_bottom, encoding='unicode') if slice_bottom is not None else None,
                        'holeSlots': [ET.tostring(slot, encoding='unicode') for slot in hole_slots],
                        'holeSlotCount': len(hole_slots),
                        'bomExclude': item.findtext('bom_exclude') == '1'})
    connections = [{'srcId': n.findtext('src_id'), 'dstId': n.findtext('dst_id'), 'data': n.findtext('data')}
                   for n in root.findall('./connection_data/connectorset')]
    json_text = root.findtext('JSON')
    json_entities = json.loads(json_text).get('entities', []) if json_text else []
    if not isinstance(json_entities, list) or len(json_entities) > 20000:
        raise ValueError('MAYCAD 内嵌 JSON 实体表无效或过大')
    embedded, panel_specs, subcomponents, embedded_issues = recover_missing_visuals(objects)
    return {'format': 'maycad-scene', 'version': 14, 'sha256': hashlib.sha256(raw).hexdigest(),
            'objects': objects, 'connections': connections,
            'jsonMirrorPresent': json_text is not None, 'jsonEntities': json_entities,
            'embeddedMeshes': embedded, 'panelSpecs': panel_specs,
            'accessorySubcomponents': subcomponents, 'embeddedIssues': embedded_issues}


def recover_missing_visuals(objects):
    """Use the existing restricted pickle opcode reader; never unpickle or execute catalog data."""
    runtime = Path(__file__).resolve().parents[1] / 'app/assets/catalog/index.json'
    source = Path('D:/Program Files/MayTec/MayCad-64/fdcatalogMAYTEC.bindata')
    if not runtime.is_file():
        return {}, {}, {}, [{'reason': '工作台运行目录缺失，无法核对额外目录网格'}]
    index = json.loads(runtime.read_text(encoding='utf8'))
    ready = {item['abstractId'] for item in index['items'] if item.get('mesh')}
    wanted = {item['uid'] for item in objects if item.get('uid') and item['uid'] not in ready and item['type'] not in ('Panel',)}
    panel_uids = {item['uid'] for item in objects if item.get('type') == 'Panel' and item.get('uid')}
    accessory_uids = {item['uid'] for item in objects if item.get('type') == 'SlotAccessory' and item.get('uid')}
    if not wanted and not panel_uids and not accessory_uids:
        return {}, {}, {}, []
    if not source.is_file():
        return {}, {}, {}, [{'uid': uid, 'reason': '本机 MAYCAD 安全目录源不可用'} for uid in sorted(wanted | panel_uids | accessory_uids)]
    from catalog_probe import read_records, array
    before = hashlib.file_digest(source.open('rb'), 'sha256').hexdigest()
    _, records = read_records(source)
    meshes, issues = {}, []
    abstract_panels = {r.state.get('uid'): r.state for r in records if r.kind[1].split()[-1] == 'FDAbstractPanelElement' and isinstance(r.state, dict)}
    panel_groups = {r.state.get('uid'): r.state for r in records if r.kind[1].split()[-1] == 'FDPanelGroupElement' and isinstance(r.state, dict)}
    accessory_subcomponents = {r.state.get('uid'): r.state.get('subcomponent_uid_list') for r in records if r.kind[1].split()[-1] == 'FDAccessoryElement' and isinstance(r.state, dict) and isinstance(r.state.get('subcomponent_uid_list'), list)}
    panel_specs = {}
    for uid in panel_uids:
        group_id = abstract_panels.get(uid, {}).get('profile_group')
        thickness = panel_groups.get(group_id, {}).get('thickness')
        if isinstance(thickness, (int, float)) and math.isfinite(thickness) and thickness > 0:
            panel_specs[uid] = {'groupUid': group_id, 'thicknessMm': round(thickness * 10, 6), 'sourceCatalogHash': before}
        else:
            issues.append({'uid': uid, 'reason': '板材目录组没有可核验的厚度'})
    for record in records:
        if record.kind[1].split()[-1] != 'FDVisualElement' or not isinstance(record.state, dict):
            continue
        visual = record.state
        uid = visual.get('uid_abstract')
        if uid not in wanted or visual.get('vendor_name') != 'MAYTEC' or uid in meshes:
            continue
        try:
            parts, points, empty = [], [], 0
            for name, piece in (visual.get('objfiledict') or {}).items():
                data = piece.state
                if data.get('primitive') != 0:
                    raise ValueError('原始件不是已确认的 TRIANGLE 类型')
                pos, ix = array(data['vertices']), array(data['indexes'])
                if not pos and not ix:
                    empty += 1
                    continue
                if not pos or len(pos) % 3 or not ix or len(ix) % 3 or any(not isinstance(i, int) or i < 0 or i >= len(pos)//3 for i in ix):
                    raise ValueError('原始三角件顶点或索引损坏')
                if any(not math.isfinite(v) for v in pos):
                    raise ValueError('原始三角件包含非有限坐标')
                verts = []
                for i in range(0, len(pos), 3):
                    xyz = [round(pos[i]*10, 6), round(-pos[i+2]*10, 6), round(pos[i+1]*10, 6)]
                    verts.extend(xyz)
                    points.append(xyz)
                part = {'name': name, 'positions': verts, 'indices': ix}
                parts.append(part)
            if not parts:
                raise ValueError('目录没有可恢复的真实三角件')
            lo = [min(p[i] for p in points) for i in range(3)]
            hi = [max(p[i] for p in points) for i in range(3)]
            bounds = {'min': lo, 'max': hi, 'size': [hi[i]-lo[i] for i in range(3)]}
            meshes[uid] = {'meshData': {'format': 'alu-display-mesh', 'version': 1, 'units': 'mm', 'axis': 'Z', 'bounds': bounds, 'parts': parts},
                           'sourceCatalogHash': before, 'emptyPiecesIgnored': empty, 'visualSku': visual.get('uid'),
                           'name': visual.get('display_name') or uid, 'sourceColor': visual.get('hex_color')}
        except (ValueError, TypeError, KeyError, AttributeError) as error:
            issues.append({'uid': uid, 'reason': str(error)})
    after = hashlib.file_digest(source.open('rb'), 'sha256').hexdigest()
    if before != after:
        raise ValueError('只读目录源在解析期间发生变化')
    for uid in wanted - meshes.keys():
        if not any(item.get('uid') == uid for item in issues):
            issues.append({'uid': uid, 'reason': '安全目录中未找到对应真实网格'})
    return meshes, panel_specs, {uid: accessory_subcomponents[uid] for uid in {item.get('uid') for item in objects} if uid in accessory_subcomponents}, issues


class Ref(C.Structure):
    _fields_ = [('ptr', C.c_void_p)]


class Point(C.Structure):
    _fields_ = [('x', C.c_double), ('y', C.c_double), ('z', C.c_double)]


class Color(C.Structure):
    _fields_ = [('r', C.c_ubyte), ('g', C.c_ubyte), ('b', C.c_ubyte), ('a', C.c_ubyte)]


class Transform(C.Structure):
    _fields_ = [('values', C.c_double * 16)]


def bind(dll, name, args, result=C.c_int):
    fn = getattr(dll, name)
    fn.argtypes = args
    fn.restype = result
    return fn


def resolve_sketchup_dll():
    """DLL 查找顺序：环境变量 ALU_SKETCHUP_API → 工具目录旁 → 项目 resources/sketchup → 旧默认 D:/su2022。"""
    candidates = []
    env_value = os.environ.get('ALU_SKETCHUP_API')
    if env_value:
        candidates.append(Path(env_value))
    here = Path(__file__).resolve().parent
    candidates.append(here / 'SketchUpAPI.dll')
    candidates.append(here.parent / 'resources' / 'sketchup' / 'SketchUpAPI.dll')
    candidates.append(Path('D:/su2022/SketchUpAPI.dll'))
    for candidate in candidates:
        if candidate.is_file():
            return candidate
    raise ValueError('本机 SketchUp 2022 C API 不可用：未找到 SketchUpAPI.dll（可放到 tools/SketchUpAPI.dll 或设置 ALU_SKETCHUP_API）')


def load_sketchup_dll():
    dll_path = resolve_sketchup_dll()
    if os.name == 'nt' and hasattr(os, 'add_dll_directory'):
        try:
            os.add_dll_directory(str(dll_path.parent))
        except OSError:
            pass
    return dll_path, C.CDLL(str(dll_path))


def skp(path):
    raw_hash = hashlib.file_digest(path.open('rb'), 'sha256').hexdigest()
    _dll_path, dll = load_sketchup_dll()
    api = {}
    def f(name, *types):
        api[name] = bind(dll, name, list(types))
        return api[name]
    f('SUInitialize')
    f('SUTerminate')
    api['SUInitialize'].restype = None
    api['SUTerminate'].restype = None
    f('SUModelCreateFromFileWithStatus', C.POINTER(Ref), C.c_char_p, C.POINTER(C.c_int))
    f('SUModelRelease', C.POINTER(Ref))
    f('SUModelGetEntities', Ref, C.POINTER(Ref))
    for kind in ('Faces', 'Groups', 'Instances'):
        f('SUEntitiesGetNum' + kind, Ref, C.POINTER(C.c_size_t))
        f('SUEntitiesGet' + kind, Ref, C.c_size_t, C.POINTER(Ref), C.POINTER(C.c_size_t))
    f('SUGroupGetEntities', Ref, C.POINTER(Ref))
    f('SUGroupGetTransform', Ref, C.POINTER(Transform))
    f('SUComponentInstanceGetDefinition', Ref, C.POINTER(Ref))
    f('SUComponentInstanceGetTransform', Ref, C.POINTER(Transform))
    f('SUComponentDefinitionGetEntities', Ref, C.POINTER(Ref))
    f('SUComponentDefinitionGetName', Ref, C.POINTER(Ref))
    f('SUComponentInstanceGetName', Ref, C.POINTER(Ref))
    f('SUGroupGetName', Ref, C.POINTER(Ref))
    f('SUStringCreate', C.POINTER(Ref))
    f('SUStringRelease', C.POINTER(Ref))
    f('SUStringGetUTF8Length', Ref, C.POINTER(C.c_size_t))
    f('SUStringGetUTF8', Ref, C.c_size_t, C.c_char_p, C.POINTER(C.c_size_t))
    f('SUMeshHelperCreate', C.POINTER(Ref), Ref)
    f('SUMeshHelperRelease', C.POINTER(Ref))
    f('SUMeshHelperGetNumVertices', Ref, C.POINTER(C.c_size_t))
    f('SUMeshHelperGetNumTriangles', Ref, C.POINTER(C.c_size_t))
    f('SUMeshHelperGetVertices', Ref, C.c_size_t, C.POINTER(Point), C.POINTER(C.c_size_t))
    f('SUMeshHelperGetVertexIndices', Ref, C.c_size_t, C.POINTER(C.c_size_t), C.POINTER(C.c_size_t))
    f('SUMeshHelperGetFrontSTQCoords', Ref, C.c_size_t, C.POINTER(Point), C.POINTER(C.c_size_t))
    f('SUFaceGetFrontMaterial', Ref, C.POINTER(Ref))
    f('SUFaceGetBackMaterial', Ref, C.POINTER(Ref))
    f('SUMaterialGetColor', Ref, C.POINTER(Color))
    f('SUMaterialGetOpacity', Ref, C.POINTER(C.c_double))
    f('SUMaterialGetTexture', Ref, C.POINTER(Ref))
    f('SUTextureWriteToFile', Ref, C.c_char_p)
    f('SUGroupToDrawingElement', Ref)
    api['SUGroupToDrawingElement'].restype = Ref
    f('SUComponentInstanceToDrawingElement', Ref)
    api['SUComponentInstanceToDrawingElement'].restype = Ref
    f('SUDrawingElementGetMaterial', Ref, C.POINTER(Ref))
    f('SUDrawingElementGetHidden', Ref, C.POINTER(C.c_bool))
    f('SUDrawingElementGetLayer', Ref, C.POINTER(Ref))
    f('SULayerGetVisibility', Ref, C.POINTER(C.c_bool))
    f('SUFaceToDrawingElement', Ref)
    api['SUFaceToDrawingElement'].restype = Ref
    for extra in ('Images', 'Dimensions', 'Texts', 'SectionPlanes', 'GuideLines', 'GuidePoints', 'Polyline3ds'):
        f('SUEntitiesGetNum' + extra, Ref, C.POINTER(C.c_size_t))
    f('SUEntitiesGetNumEdges', Ref, C.c_bool, C.POINTER(C.c_size_t))

    def check(name, *args):
        code = api[name](*args)
        if code != 0:
            raise RuntimeError(f'{name} 失败（SUResult {code}）')

    def name_of(function, reference):
        string = Ref()
        check('SUStringCreate', C.byref(string))
        try:
            if api[function](reference, C.byref(string)) != 0:
                return ''
            size = C.c_size_t()
            check('SUStringGetUTF8Length', string, C.byref(size))
            buffer = C.create_string_buffer(size.value + 1)
            copied = C.c_size_t()
            check('SUStringGetUTF8', string, size.value + 1, buffer, C.byref(copied))
            return buffer.value.decode('utf8', 'replace')
        finally:
            api['SUStringRelease'](C.byref(string))

    def list_of(entities, kind):
        size = C.c_size_t()
        check('SUEntitiesGetNum' + kind, entities, C.byref(size))
        if size.value > 100000:
            raise ValueError('SKP 实体数量超过安全限制')
        if not size.value:
            return []
        output = (Ref * size.value)()
        count = C.c_size_t()
        check('SUEntitiesGet' + kind, entities, size.value, output, C.byref(count))
        return output[:count.value]

    identity = [1., 0., 0., 0., 0., 1., 0., 0., 0., 0., 1., 0., 0., 0., 0., 1.]
    def multiply(a, b):
        return [sum(a[k*4+r]*b[c*4+k] for k in range(4)) for c in range(4) for r in range(4)]

    def at(matrix, point):
        x, y, z = point
        w = matrix[3]*x+matrix[7]*y+matrix[11]*z+matrix[15]
        if not math.isfinite(w) or abs(w) < 1e-12:
            raise ValueError('SKP 变换齐次坐标无效')
        result = [(matrix[0]*x+matrix[4]*y+matrix[8]*z+matrix[12])/w,
                  (matrix[1]*x+matrix[5]*y+matrix[9]*z+matrix[13])/w,
                  (matrix[2]*x+matrix[6]*y+matrix[10]*z+matrix[14])/w]
        if not all(math.isfinite(value) for value in result):
            raise ValueError('SKP 变换结果无效')
        return result

    def affine(matrix):
        if len(matrix) != 16 or not all(math.isfinite(value) for value in matrix):
            raise ValueError('SKP 变换矩阵含无效数值')
        w = matrix[15]
        if abs(w) < 1e-12 or any(abs(matrix[index]) > 1e-12 * max(1., abs(w)) for index in (3, 7, 11)):
            raise ValueError('SKP 变换不是有效仿射矩阵')
        result = [value / w for value in matrix]
        result[3], result[7], result[11], result[15] = 0., 0., 0., 1.
        determinant = (result[0]*(result[5]*result[10]-result[6]*result[9])-
                       result[4]*(result[1]*result[10]-result[2]*result[9])+
                       result[8]*(result[1]*result[6]-result[2]*result[5]))
        if not math.isfinite(determinant) or abs(determinant) < 1e-15:
            raise ValueError('SKP 变换矩阵退化')
        return result

    assets, texture_cache = {}, {}
    temporary = tempfile.TemporaryDirectory(prefix='alu-skp-read-')
    def color_for(mat):
        if not mat.ptr:
            return None
        color = Color()
        if api['SUMaterialGetColor'](mat, C.byref(color)) != 0:
            color.r = color.g = color.b = color.a = 255
        alpha = C.c_double(1)
        api['SUMaterialGetOpacity'](mat, C.byref(alpha))
        texture = Ref()
        textured = api['SUMaterialGetTexture'](mat, C.byref(texture)) == 0 and bool(texture.ptr)
        texture_hash, texture_issue = None, None
        if textured:
            if texture.ptr not in texture_cache:
                image_path = Path(temporary.name) / ('texture-' + str(len(texture_cache)) + '.png')
                code = api['SUTextureWriteToFile'](texture, str(image_path).encode('utf8'))
                if code == 0 and image_path.is_file() and image_path.stat().st_size <= 20*1024*1024:
                    data = image_path.read_bytes()
                    if data.startswith(b'\x89PNG\r\n\x1a\n'):
                        key = hashlib.sha256(data).hexdigest()
                        assets[key] = {'hash': key, 'mime': 'image/png', 'size': len(data), 'data': base64.b64encode(data).decode('ascii')}
                        texture_cache[texture.ptr] = (key, None)
                    else:
                        texture_cache[texture.ptr] = (None, '源贴图未能写成 PNG')
                else:
                    texture_cache[texture.ptr] = (None, '源贴图写出失败或超过 20 MB')
            texture_hash, texture_issue = texture_cache[texture.ptr]
        return {'color': '#%02x%02x%02x' % (color.r, color.g, color.b),
                'opacity': max(0.02, min(1., alpha.value)), 'textured': textured,
                'textureHash': texture_hash, 'textureIssue': texture_issue}

    def inherited_material(element):
        mat = Ref()
        return color_for(mat) if api['SUDrawingElementGetMaterial'](element, C.byref(mat)) == 0 else None

    def drawing_hidden(element):
        hidden = C.c_bool(False)
        direct = api['SUDrawingElementGetHidden'](element, C.byref(hidden)) == 0 and hidden.value
        layer = Ref()
        layer_hidden = False
        if api['SUDrawingElementGetLayer'](element, C.byref(layer)) == 0 and layer.ptr:
            visible = C.c_bool(True)
            layer_hidden = api['SULayerGetVisibility'](layer, C.byref(visible)) == 0 and not visible.value
        return direct or layer_hidden

    objects, issues, issue_keys = [], [], set()
    total_vertices = 0
    def note(hierarchy, reason):
        key = (tuple(hierarchy), reason)
        if key not in issue_keys:
            issue_keys.add(key)
            issues.append({'path': hierarchy, 'reason': reason})
    def walk(entities, matrix, hierarchy, fallback, active, inherited_hidden=False, source_definition=None):
        nonlocal total_vertices
        matrix = affine(matrix)
        if len(objects) > 20000:
            raise ValueError('SKP 对象数量超过 20000')
        for extra in ('Images', 'Dimensions', 'Texts', 'SectionPlanes', 'GuideLines', 'GuidePoints', 'Polyline3ds'):
            count = C.c_size_t()
            if api['SUEntitiesGetNum' + extra](entities, C.byref(count)) == 0 and count.value:
                note(hierarchy, '%s 对象 %d 个尚未转换为工作台实体' % (extra, count.value))
        edges = C.c_size_t()
        if api['SUEntitiesGetNumEdges'](entities, True, C.byref(edges)) == 0 and edges.value:
            note(hierarchy, '独立线边 %d 条尚未转换为工作台线段' % edges.value)
        faces = list_of(entities, 'Faces')
        parts = {}
        for face in faces:
            if drawing_hidden(api['SUFaceToDrawingElement'](face)):
                note(hierarchy, '隐藏面按源可见性跳过显示网格')
                continue
            mesh = Ref()
            if api['SUMeshHelperCreate'](C.byref(mesh), face) != 0:
                note(hierarchy, '面三角化失败')
                continue
            try:
                n = C.c_size_t()
                t = C.c_size_t()
                check('SUMeshHelperGetNumVertices', mesh, C.byref(n))
                check('SUMeshHelperGetNumTriangles', mesh, C.byref(t))
                if not n.value or not t.value:
                    continue
                if n.value > 3000000 or t.value > 3000000:
                    raise ValueError('SKP 单面网格超过安全限制')
                total_vertices += n.value
                if total_vertices > 3000000:
                    raise ValueError('SKP 全模型顶点超过 300 万')
                vertices = (Point * n.value)()
                indices = (C.c_size_t * (t.value * 3))()
                got = C.c_size_t()
                check('SUMeshHelperGetVertices', mesh, n.value, vertices, C.byref(got))
                check('SUMeshHelperGetVertexIndices', mesh, t.value * 3, indices, C.byref(got))
                mat = Ref()
                surface = color_for(mat) if api['SUFaceGetFrontMaterial'](face, C.byref(mat)) == 0 else None
                surface = surface or fallback or {'color': '#dddddd', 'opacity': 1., 'textured': False}
                back = Ref()
                back_surface = color_for(back) if api['SUFaceGetBackMaterial'](face, C.byref(back)) == 0 else None
                if back_surface and (back_surface['color'], back_surface['opacity'], back_surface['textureHash']) != (surface['color'], surface['opacity'], surface.get('textureHash')):
                    note(hierarchy, '源面的背面材质与正面不同；显示网格仅保留正面材质')
                if surface.get('textureIssue'):
                    note(hierarchy, surface['textureIssue'])
                key = (surface['color'], surface['opacity'], surface.get('textureHash'))
                part = parts.setdefault(key, {'positions': [], 'indices': [], 'color': '#ffffff' if key[2] else key[0],
                                              'sourceColor': key[0], 'opacity': key[1], 'textured': bool(key[2]), 'textureHash': key[2]})
                start = len(part['positions']) // 3
                origin = at(matrix, (0, 0, 0))
                for vertex in vertices:
                    point = at(matrix, (vertex.x, vertex.y, vertex.z))
                    part['positions'].extend([(point[i]-origin[i])*25.4 for i in range(3)])
                mirrored = ((matrix[0]*(matrix[5]*matrix[10]-matrix[6]*matrix[9])-
                            matrix[4]*(matrix[1]*matrix[10]-matrix[2]*matrix[9])+
                            matrix[8]*(matrix[1]*matrix[6]-matrix[2]*matrix[5])) / matrix[15]**3) < 0
                for i in range(0, t.value * 3, 3):
                    a, b, c = (start + int(indices[i+j]) for j in range(3))
                    part['indices'].extend((a, c, b) if mirrored else (a, b, c))
                if surface.get('textureHash'):
                    coords = (Point * n.value)()
                    if api['SUMeshHelperGetFrontSTQCoords'](mesh, n.value, coords, C.byref(got)) == 0 and got.value == n.value:
                        part.setdefault('uvs', []).extend([value for uv in coords for value in (uv.x/uv.z if uv.z else 0., uv.y/uv.z if uv.z else 0.)])
                    else:
                        note(hierarchy, '源纹理 UV 不完整；对应面将以材质颜色显示')
            finally:
                api['SUMeshHelperRelease'](C.byref(mesh))
        if parts:
            for part in parts.values():
                if part.get('textureHash') and len(part.get('uvs', [])) != len(part['positions'])//3*2:
                    part.pop('uvs', None)
                    part['textureHash'] = None
                    part['color'] = part['sourceColor']
            objects.append({'name': hierarchy[-1] if hierarchy else path.stem, 'hierarchy': hierarchy,
                            'sourceDefinition': source_definition,
                            'positionMm': [v*25.4 for v in at(matrix, (0, 0, 0))], 'hidden': inherited_hidden,
                            'parts': list(parts.values())})
        for kind in ('Groups', 'Instances'):
            for idx, instance in enumerate(list_of(entities, kind)):
                definition = Ref()
                transform = Transform()
                if kind == 'Groups':
                    check('SUGroupGetEntities', instance, C.byref(definition))
                    child_entities = definition
                    check('SUGroupGetTransform', instance, C.byref(transform))
                    label = (name_of('SUGroupGetName', instance) or '组') + '#G' + str(idx+1)
                    element = api['SUGroupToDrawingElement'](instance)
                    pointer = ('group', instance.ptr)
                    definition_name = None
                else:
                    check('SUComponentInstanceGetDefinition', instance, C.byref(definition))
                    check('SUComponentInstanceGetTransform', instance, C.byref(transform))
                    definition_name = name_of('SUComponentDefinitionGetName', definition)
                    label = (name_of('SUComponentInstanceGetName', instance) or definition_name or '组件') + '#I' + str(idx+1)
                    child_entities = Ref()
                    check('SUComponentDefinitionGetEntities', definition, C.byref(child_entities))
                    element = api['SUComponentInstanceToDrawingElement'](instance)
                    pointer = ('definition', definition.ptr)
                if pointer in active:
                    note(hierarchy+[label], '循环组件定义已跳过')
                    continue
                if len(hierarchy) >= 32:
                    raise ValueError('SKP 嵌套层级超过 32')
                child_fallback = inherited_material(element) or fallback
                walk(child_entities, multiply(matrix, list(transform.values)), hierarchy+[label], child_fallback, active|{pointer}, inherited_hidden or drawing_hidden(element), definition_name)

    api['SUInitialize']()
    model = Ref()
    status = C.c_int(-1)
    try:
        check('SUModelCreateFromFileWithStatus', C.byref(model), str(path).encode('utf8'), C.byref(status))
        if status.value not in (0, 1):
            raise ValueError('SKP 加载状态不可用：%s' % status.value)
        entities = Ref()
        check('SUModelGetEntities', model, C.byref(entities))
        root_counts = {kind.lower(): len(list_of(entities, kind)) for kind in ('Faces', 'Groups', 'Instances')}
        walk(entities, identity, [], None, set())
        if not objects:
            raise ValueError('SKP 没有可导入的面几何')
        return {'format': 'skp', 'version': 'SketchUp 2022 C API', 'loadStatus': status.value,
                'sha256': raw_hash, 'objects': objects, 'issues': issues, 'assets': assets,
                'rootCounts': root_counts, 'totalVertices': total_vertices}
    finally:
        if model.ptr:
            api['SUModelRelease'](C.byref(model))
        api['SUTerminate']()
        temporary.cleanup()


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in ('scene', 'skp'):
        raise ValueError('用法：read_external_project.py scene|skp 文件')
    path = Path(sys.argv[2])
    if not path.is_file() or path.stat().st_size > LIMIT:
        raise ValueError('源文件不存在或超过 100 MB')
    result = scene(path) if sys.argv[1] == 'scene' else skp(path)
    print(json.dumps(result, ensure_ascii=False, allow_nan=False, separators=(',', ':')))


if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        print(json.dumps({'error': str(error)}, ensure_ascii=False))
        sys.exit(1)
