"""Write a native SketchUp .skp file using SketchUp 2022 C API (SketchUpAPI.dll)."""
import ctypes as C
import json
import os
import sys
from pathlib import Path


class Ref(C.Structure):
    _fields_ = [('ptr', C.c_void_p)]


class Point3D(C.Structure):
    _fields_ = [('x', C.c_double), ('y', C.c_double), ('z', C.c_double)]


class Color(C.Structure):
    _fields_ = [('r', C.c_ubyte), ('g', C.c_ubyte), ('b', C.c_ubyte), ('a', C.c_ubyte)]


class MaterialInput(C.Structure):
    _fields_ = [
        ('num_uv_coords', C.c_size_t),
        ('uv_coords', (C.c_double * 2) * 4),
        ('vertex_indices', C.c_size_t * 4),
        ('material', Ref),
    ]


def parse_hex_color(value):
    s = str(value or '#cbd5e1').strip().lstrip('#')
    if len(s) == 3:
        s = ''.join(ch * 2 for ch in s)
    if len(s) != 6:
        return (203, 213, 225, 255)
    try:
        return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)
    except ValueError:
        return (203, 213, 225, 255)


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
    raise RuntimeError(
        '本机未检测到 SketchUpAPI.dll：可放到 tools/SketchUpAPI.dll 或设置 ALU_SKETCHUP_API'
    )


def load_sketchup_dll():
    dll_path = resolve_sketchup_dll()
    if os.name == 'nt' and hasattr(os, 'add_dll_directory'):
        try:
            os.add_dll_directory(str(dll_path.parent))
        except OSError:
            pass
    return dll_path, C.CDLL(str(dll_path))


def write_skp(json_path, out_path):
    _dll_path, dll = load_sketchup_dll()
    payload = json.loads(Path(json_path).read_text(encoding='utf-8'))
    meshes = payload.get('meshes') or []
    if not meshes:
        raise RuntimeError('没有可导出的 3D 模型实体')

    def f(name, *args, res=C.c_int):
        fn = getattr(dll, name)
        fn.argtypes = list(args)
        fn.restype = res
        return fn

    SUInitialize = f('SUInitialize', res=None)
    SUTerminate = f('SUTerminate', res=None)
    SUModelCreate = f('SUModelCreate', C.POINTER(Ref))
    SUModelRelease = f('SUModelRelease', C.POINTER(Ref))
    SUModelGetEntities = f('SUModelGetEntities', Ref, C.POINTER(Ref))
    SUModelSaveToFile = f('SUModelSaveToFile', Ref, C.c_char_p)
    SUModelAddMaterials = f('SUModelAddMaterials', Ref, C.c_size_t, C.POINTER(Ref))
    SUMaterialCreate = f('SUMaterialCreate', C.POINTER(Ref))
    SUMaterialSetName = f('SUMaterialSetName', Ref, C.c_char_p)
    SUMaterialSetColor = f('SUMaterialSetColor', Ref, C.POINTER(Color))
    SUGroupCreate = f('SUGroupCreate', C.POINTER(Ref))
    SUGroupSetName = f('SUGroupSetName', Ref, C.c_char_p)
    SUGroupGetEntities = f('SUGroupGetEntities', Ref, C.POINTER(Ref))
    SUEntitiesAddGroup = f('SUEntitiesAddGroup', Ref, Ref)
    SUGeometryInputCreate = f('SUGeometryInputCreate', C.POINTER(Ref))
    SUGeometryInputRelease = f('SUGeometryInputRelease', C.POINTER(Ref))
    SUGeometryInputSetVertices = f('SUGeometryInputSetVertices', Ref, C.c_size_t, C.POINTER(Point3D))
    SULoopInputCreate = f('SULoopInputCreate', C.POINTER(Ref))
    SULoopInputAddVertexIndex = f('SULoopInputAddVertexIndex', Ref, C.c_size_t)
    SUGeometryInputAddFace = f('SUGeometryInputAddFace', Ref, C.POINTER(Ref), C.POINTER(C.c_size_t))
    SUGeometryInputFaceSetFrontMaterial = f('SUGeometryInputFaceSetFrontMaterial', Ref, C.c_size_t, C.POINTER(MaterialInput))
    SUEntitiesFill = f('SUEntitiesFill', Ref, Ref, C.c_bool)

    SUInitialize()
    model = Ref()
    try:
        if SUModelCreate(C.byref(model)) != 0:
            raise RuntimeError('创建 SketchUp 模型失败')
        root_entities = Ref()
        if SUModelGetEntities(model, C.byref(root_entities)) != 0:
            raise RuntimeError('获取 SketchUp 根实体失败')

        mat_cache = {}
        mm_to_inch = 1.0 / 25.4

        for idx_part, part in enumerate(meshes):
            pos = part.get('positions') or []
            indices = part.get('indices') or []
            v_count = len(pos) // 3
            if v_count < 3 or len(indices) < 3:
                continue

            color_key = str(part.get('color') or '#cbd5e1').lower()
            if color_key not in mat_cache:
                mat = Ref()
                if SUMaterialCreate(C.byref(mat)) == 0:
                    r, g, b, a = parse_hex_color(color_key)
                    c = Color(r, g, b, a)
                    SUMaterialSetName(mat, f'YJ_{len(mat_cache)+1}'.encode('utf-8'))
                    SUMaterialSetColor(mat, C.byref(c))
                    arr = (Ref * 1)(mat)
                    SUModelAddMaterials(model, 1, arr)
                    mat_cache[color_key] = mat
                else:
                    mat_cache[color_key] = None
            mat_ref = mat_cache[color_key]

            grp = Ref()
            if SUGroupCreate(C.byref(grp)) != 0:
                continue
            SUEntitiesAddGroup(root_entities, grp)
            SUGroupSetName(grp, str(part.get('name') or f'Part_{idx_part+1}').encode('utf-8'))
            grp_entities = Ref()
            SUGroupGetEntities(grp, C.byref(grp_entities))

            geom = Ref()
            if SUGeometryInputCreate(C.byref(geom)) != 0:
                continue
            try:
                pts = (Point3D * v_count)()
                for i in range(v_count):
                    pts[i] = Point3D(pos[i*3] * mm_to_inch, pos[i*3+1] * mm_to_inch, pos[i*3+2] * mm_to_inch)
                SUGeometryInputSetVertices(geom, v_count, pts)

                mat_input = MaterialInput()
                mat_input.num_uv_coords = 0
                if mat_ref is not None:
                    mat_input.material = mat_ref

                for t in range(0, len(indices), 3):
                    i0, i1, i2 = indices[t], indices[t+1], indices[t+2]
                    if i0 == i1 or i1 == i2 or i2 == i0:
                        continue
                    loop = Ref()
                    if SULoopInputCreate(C.byref(loop)) != 0:
                        continue
                    SULoopInputAddVertexIndex(loop, i0)
                    SULoopInputAddVertexIndex(loop, i1)
                    SULoopInputAddVertexIndex(loop, i2)
                    face_idx = C.c_size_t(0)
                    if SUGeometryInputAddFace(geom, C.byref(loop), C.byref(face_idx)) == 0 and mat_ref is not None:
                        SUGeometryInputFaceSetFrontMaterial(geom, face_idx, C.byref(mat_input))

                SUEntitiesFill(grp_entities, geom, True)
            finally:
                SUGeometryInputRelease(C.byref(geom))

        out_bytes = str(Path(out_path)).encode('utf-8')
        if SUModelSaveToFile(model, out_bytes) != 0:
            raise RuntimeError('写入 SKP 文件失败')
    finally:
        if model.ptr:
            SUModelRelease(C.byref(model))
        SUTerminate()


if __name__ == '__main__':
    try:
        write_skp(sys.argv[1], sys.argv[2])
        print(json.dumps({'ok': True}))
    except Exception as exc:
        print(json.dumps({'ok': False, 'error': str(exc)}))
        sys.exit(1)
