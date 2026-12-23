import { a as _0x33176c } from "../../dist/chunks/chunk-FZIL7PJW.js";
import {
  a as _0x500a50,
  b as _0x35ac9e,
  c as _0x5134d5,
  d as _0x5a0190,
  e as _0x344b74,
  f as _0x46ada3,
  g as _0x247bb1,
  h as _0x6f86b9,
} from "../../dist/chunks/chunk-HCN3LVRU.js";
import {
  a as _0x413d61,
  c as _0x89df4a,
  d as _0x3d291f,
  e as _0x2f8d7c,
  g as _0x5a77f8,
} from "../../dist/chunks/chunk-6GI5INC4.js";
import { a as _0x108f89 } from "../../dist/chunks/chunk-UF3HUQNU.js";
import "../../dist/chunks/chunk-3EUUAQNR.js";
import "../../dist/chunks/chunk-R74JQXAC.js";
import "../../dist/chunks/chunk-RLXRQZUU.js";
import { r as _0x4e3c6d } from "../../dist/chunks/chunk-MDXOG4FA.js";
import { e as _0x1a23a5, p as _0xd195b3 } from "../../dist/chunks/chunk-4A5JX5GB.js";
import { a as _0x4148a0 } from "../../dist/chunks/chunk-U5YWWNPE.js";
import "../../dist/chunks/chunk-HSJ6MCDX.js";
import "../../dist/chunks/chunk-X7UXPP6E.js";
import { a as _0x303da8 } from "../../dist/chunks/chunk-XYOAIZ5Y.js";
import { c as _0x1417b8, e as _0x4965f7 } from "../../dist/chunks/chunk-TTIPQKQA.js";
import { m as _0x139447 } from "../../dist/chunks/chunk-XMH4N5LU.js";
import "../../dist/chunks/chunk-EI7TSDDX.js";
import "../../dist/chunks/chunk-T7GLXWM6.js";
import "../../dist/chunks/chunk-YKXVRXEW.js";
import {
  Ab as _0x14c806,
  C as _0xdedffe,
  D as _0x22e5fd,
  Db as _0x13bac6,
  E as _0x57fc54,
  Eb as _0x3cfd4d,
  Fb as _0x1a3b3b,
  Gb as _0x53a266,
  Ib as _0x514626,
  J as _0x4ec808,
  Jb as _0x2c06b0,
  Kb as _0x39710d,
  M as _0x1442ee,
  Mb as _0x5943d8,
  Nb as _0x3a5188,
  Ob as _0x197966,
  Pb as _0x49f9f6,
  Qb as _0x46f284,
  Rb as _0x11b59d,
  Sb as _0xbf8472,
  Ub as _0x22f3c9,
  Vb as _0x4c57e3,
  ia as _0x43dcfc,
  zb as _0x1b465b,
} from "../../dist/chunks/chunk-WOMNMX6Q.js";
import "../../dist/chunks/chunk-EFCIVH6J.js";
import { e as _0x39bbb2, n as _0x10ef94 } from "../../dist/chunks/chunk-GISH4TRA.js";
import "../../dist/chunks/chunk-FDZ32DBG.js";
import { a as _0x16920e } from "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
var Se = "double-drawer-marine-table",
  le = (_0xd34345, _0x446938) => Math["abs"](_0xd34345 - _0x446938) < 0.2;
function so(_0x5bd010, _0x48c217) {
  let _0x2e0277 = Number(_0x5bd010["width"]),
    _0x3151dc = Number(_0x5bd010["depth"]),
    _0x45367f = Number(_0x5bd010["height"]);
  if (
    ![_0x2e0277, _0x3151dc, _0x45367f]["every"](
      (_0x5ee8cc) =>
        Number["isFinite"](_0x5ee8cc) &&
        _0x5ee8cc >= 0.5 &&
        _0x5ee8cc <= 0x2ee0 &&
        Math["abs"](_0x5ee8cc * 0x2 - Math["round"](_0x5ee8cc * 0x2)) < 0.000001,
    )
  )
    throw Error("桌子外长、外宽、含板高须为\x200.5\x20mm\x20整数倍，且在\x200.5–12000\x20mm\x20内");
  if (
    _0x2e0277 < 0x258 ||
    _0x2e0277 > 0x988 ||
    _0x3151dc < 0x190 ||
    _0x3151dc > 0x4c4 ||
    _0x45367f < 0x1f4
  )
    throw Error(
      "当前双抽屉桌使用单张\x201220\x20×\x202440\x20mm\x20台面；外长限\x20600–2440、外宽限\x20400–1220、含板高至少\x20500\x20mm",
    );
  if (_0x2e0277 / 0x2 - 0x1e < 0x78 || _0x3151dc - 0x3c < 0x130)
    throw Error("抽屉侧纵梁净宽或安装深度不足");
  if (
    _0x2e0277 - 0x3c > _0x48c217["maxLength"] ||
    _0x3151dc - 0x3c > _0x48c217["maxLength"] ||
    _0x45367f - 0x30 > _0x48c217["maxLength"]
  )
    throw Error("桌架杆件超过\x203030\x20型材目录最大长度");
  let _0x23b51e = [0x1f4, 0x1c2, 0x190, 0x15e, 0x12c]["find"](
    (_0x3f4507) => _0x3f4507 + 0x4 <= _0x3151dc - 0x3c,
  );
  if (!_0x23b51e) throw Error("外宽不足以安装目录中的抽屉轨道");
  return { width: _0x2e0277, depth: _0x3151dc, height: _0x45367f, slideLength: _0x23b51e };
}
async function Me(
  _0x362cb9,
  _0x415917,
  {
    origin: _0x95f9f4 = [0x0, 0x0, 0x0],
    instanceId: _0x51f3e2 = crypto["randomUUID"](),
    baseState: _0x487c46 = null,
  } = {},
) {
  let _0x159e84 =
    _0x362cb9["catalog"]
      ["items"]()
      ["find"](
        (_0x4bdb89) => _0x4bdb89["abstractId"] === "PROF30-PUBLIC-3030L" && _0x4bdb89["mesh"],
      ) ||
    _0x362cb9["catalog"]
      ["items"]()
      ["find"]((_0xbdecb0) => _0xbdecb0["abstractId"] === "PROF30-3030L" && _0xbdecb0["mesh"]);
  if (!_0x159e84) throw Error("目录缺少\x203030L\x20型材");
  let _0x3447dd = await _0x362cb9["catalog"]["load"](_0x159e84["id"]),
    _0x3df6a9 = so(_0x415917, _0x3447dd),
    { width: _0x30c74c, depth: _0x3d1be8, height: _0x20d0dd, slideLength: _0x2ca7c0 } = _0x3df6a9;
  if (!le(_0x3447dd["bounds"]["size"][0x0], 0x1e) || !le(_0x3447dd["bounds"]["size"][0x1], 0x1e))
    throw Error("3030L\x20型材截面不是\x2030\x20×\x2030\x20mm");
  let _0x2a4358 = await fetch("/assets/catalog/connection-recipes.json");
  if (!_0x2a4358["ok"]) throw Error("连接加工配方加载失败");
  let _0x454341 = await _0x2a4358["json"](),
    _0x2522f6 = {
      name: "双抽屉海洋板桌",
      entities: [],
      connections: [],
      assemblyNodes: [],
      definitions: {},
      materials: {},
      assets: {},
    },
    _0x3a4f4e = [];
  _0x2522f6["definitions"][_0x3447dd["id"]] = _0x3447dd;
  let _0x4512e1 = _0x362cb9["THREE"],
    _0x474b20 = (_0x3f3369) =>
      _0x3f3369["map"]((_0x4c3038, _0x3ac1d7) => _0x4c3038 + _0x95f9f4[_0x3ac1d7]),
    _0xe12426 = (_0x35265d, _0xda2912, _0x4fa66e) => {
      let _0x2c6e07 = new _0x4512e1["Vector3"](..._0x474b20(_0x35265d)),
        _0x1a8134 = new _0x4512e1["Vector3"](..._0x474b20(_0xda2912))["clone"]()["sub"](_0x2c6e07),
        _0x4243b7 = _0x1a8134["length"](),
        _0x3703e0 = new _0x4512e1["Quaternion"]()["setFromUnitVectors"](
          new _0x4512e1["Vector3"](0x0, 0x0, 0x1),
          _0x1a8134["normalize"](),
        ),
        _0x3875aa = new _0x4512e1["Vector3"](
          (_0x3447dd["bounds"]["min"][0x0] + _0x3447dd["bounds"]["max"][0x0]) / 0x2,
          (_0x3447dd["bounds"]["min"][0x1] + _0x3447dd["bounds"]["max"][0x1]) / 0x2,
          0x0,
        ),
        _0x25e2b6 = _0x362cb9["model"]["entity"]("component", {
          name: _0x4fa66e,
          componentId: _0x3447dd["id"],
          position: _0x2c6e07["sub"](_0x3875aa["applyQuaternion"](_0x3703e0))["toArray"](),
          quaternion: _0x3703e0["toArray"](),
          length: _0x4243b7,
          productId: _0x51f3e2,
        });
      return (_0x2522f6["entities"]["push"](_0x25e2b6), _0x3a4f4e["push"](_0x25e2b6), _0x25e2b6);
    };
  for (let _0x328c0e of [0xf, _0x30c74c - 0xf])
    for (let _0x5a0b51 of [0xf, _0x3d1be8 - 0xf])
      _0xe12426([_0x328c0e, _0x5a0b51, 0x0], [_0x328c0e, _0x5a0b51, _0x20d0dd - 0x30], "外立柱");
  for (let _0x57dc79 of [0xf, _0x3d1be8 - 0xf])
    _0xe12426(
      [0x1e, _0x57dc79, _0x20d0dd - 0x21],
      [_0x30c74c - 0x1e, _0x57dc79, _0x20d0dd - 0x21],
      "上横梁",
    );
  for (let _0x29b035 of [0xf, _0x30c74c - 0xf])
    _0xe12426(
      [_0x29b035, 0x1e, _0x20d0dd - 0x21],
      [_0x29b035, _0x3d1be8 - 0x1e, _0x20d0dd - 0x21],
      "上纵梁",
    );
  let _0x347727 = [0xf, _0x30c74c / 0x2, _0x30c74c - 0xf]["map"]((_0x1b422a) =>
    _0xe12426(
      [_0x1b422a, 0x1e, _0x20d0dd - 0xbe],
      [_0x1b422a, _0x3d1be8 - 0x1e, _0x20d0dd - 0xbe],
      "滑轨承托纵梁",
    ),
  );
  for (let _0x351c81 of [0xf, _0x3d1be8 - 0xf])
    _0xe12426(
      [_0x30c74c / 0x2, _0x351c81, _0x20d0dd - 0xcd],
      [_0x30c74c / 0x2, _0x351c81, _0x20d0dd - 0x30],
      "中隔短立柱",
    );
  for (let _0x5b92ea of [0xf, _0x3d1be8 - 0xf])
    _0xe12426(
      [0x1e, _0x5b92ea, _0x20d0dd - 0xdc],
      [_0x30c74c - 0x1e, _0x5b92ea, _0x20d0dd - 0xdc],
      "抽屉下横向补强梁",
    );
  for (let _0x3c8ebc of [0xf, _0x30c74c - 0xf])
    _0xe12426([_0x3c8ebc, 0x1e, 0xf], [_0x3c8ebc, _0x3d1be8 - 0x1e, 0xf], "桌脚底部纵向补强梁");
  let _0x29c53b = {
      get state() {
        return _0x2522f6;
      },
      transact(_0xd8dc7d, _0x2f00bb) {
        _0x2f00bb(_0x2522f6);
      },
    },
    _0x4f6b1a = new Set(_0x3a4f4e["map"]((_0xb447c4) => _0xb447c4["id"])),
    _0x435784 = _0xdedffe(_0x2522f6, [], _0x454341)["filter"](
      (_0x42f457) =>
        _0x42f457["series"] === "3030" &&
        le(_0x42f457["center"][0x2], _0x20d0dd - 0x21 + _0x95f9f4[0x2]) &&
        [0xf, _0x30c74c - 0xf]["some"]((_0x251efd) =>
          le(_0x42f457["center"][0x0], _0x251efd + _0x95f9f4[0x0]),
        ) &&
        [0xf, _0x3d1be8 - 0xf]["some"]((_0x13ec1f) =>
          le(_0x42f457["center"][0x1], _0x13ec1f + _0x95f9f4[0x1]),
        ) &&
        _0x42f457["profileIds"]["every"]((_0x46d5d3) => _0x4f6b1a["has"](_0x46d5d3)),
    );
  if (_0x435784["length"] !== 0x4)
    throw Error("上角三通候选应为\x204\x20处，实际\x20" + _0x435784["length"]);
  for (let _0x194abc of _0x435784) {
    let _0xb18274 = _0x194abc["profileIds"]["slice"]()["sort"]()["join"](),
      _0x3300cb = _0xdedffe(_0x2522f6, [], _0x454341)["find"](
        (_0x2a4bf2) => _0x2a4bf2["profileIds"]["slice"]()["sort"]()["join"]() === _0xb18274,
      );
    if (!_0x3300cb) throw Error("上角三通候选失效");
    _0x22e5fd(_0x29c53b, _0x3300cb, _0x57fc54("3030"), _0x454341);
  }
  let _0x5d0a11 = {
    kind: "aluminum-acrylic",
    version: 0x4,
    openingHeight: 0xa0,
    openingDepth: Math["min"](_0x2ca7c0 + 0x28, _0x3d1be8 - 0x3c),
    slideLength: _0x2ca7c0,
    supportCount: 0x4,
  };
  for (let [_0x16e7ce, _0x301139] of [
    [_0x347727[0x0], _0x347727[0x1]],
    [_0x347727[0x1], _0x347727[0x2]],
  ]) {
    let _0x25fa23 = _0x474b20([0x0, 0x1e, _0x20d0dd - 0xbe]),
      _0x4d871a = _0x3a5188(_0x2522f6, _0x16e7ce["id"], _0x301139["id"], _0x25fa23, {
        openingDepth: _0x5d0a11["openingDepth"],
        openingHeight: _0x5d0a11["openingHeight"],
      }),
      _0x3ffd64 = _0x1442ee({
        ..._0x5d0a11,
        openingWidth: _0x4d871a["openingWidth"],
        mountProfileSize: _0x4d871a["mountProfileSize"],
        railSetback: _0x4d871a["railSetback"],
      }),
      _0x2f7da1 = Object["values"](_0x3ffd64["definitions"])[0x0],
      _0xa2b2f5 = _0x3a5188(_0x2522f6, _0x16e7ce["id"], _0x301139["id"], _0x25fa23, {
        slideLength: _0x2ca7c0,
        openingDepth: _0x5d0a11["openingDepth"],
        openingHeight: _0x5d0a11["openingHeight"],
        railSetback: _0x4d871a["railSetback"],
        mountingStations: _0x39710d(_0x2f7da1),
      });
    ((_0x2522f6["definitions"][_0x2f7da1["id"]] = _0x2f7da1),
      _0x2522f6["entities"]["push"]({
        ..._0x3ffd64["entities"][0x0],
        position: _0xa2b2f5["position"],
        quaternion: _0xa2b2f5["quaternion"],
        mount: _0xa2b2f5["mount"],
        productId: _0x51f3e2,
      }));
  }
  let _0x464b39 = _0x3cfd4d(_0x2522f6, {
    profileIds: _0x3a4f4e["slice"](0x0, 0x8)["map"]((_0x43b53e) => _0x43b53e["id"]),
  })["find"](
    (_0x13e937) =>
      _0x13e937["axes"]["n"][0x2] > 0.999 &&
      le(_0x13e937["plane"], _0x20d0dd - 0x12 + _0x95f9f4[0x2]) &&
      le(_0x13e937["outer"][0x1] - _0x13e937["outer"][0x0], _0x30c74c) &&
      le(_0x13e937["outer"][0x3] - _0x13e937["outer"][0x2], _0x3d1be8),
  );
  if (!_0x464b39) throw Error("未找到桌面真实四边顶框");
  let _0x1e3bb2 = {
      ..._0x53a266(_0x2522f6, _0x454341, _0x464b39, "overlay"),
      width: _0x30c74c,
      height: _0x3d1be8,
      thickness: 0x12,
      autoCuts: !0x1,
      manualCuts: {},
      autoFasteners: { version: 0x1, enabled: !0x0, counts: [0x1, 0x1, 0x1, 0x1] },
    },
    _0x1f8d8b = {
      doc: {
        get state() {
          return _0x2522f6;
        },
        selection: new Set(),
      },
      catalog: {
        items: _0x362cb9["catalog"]["items"](),
        load: (_0x5d72ef) => _0x362cb9["catalog"]["load"](_0x5d72ef),
      },
      connectionRecipes: _0x454341,
    },
    _0xf4c114 = await _0xd195b3(_0x1f8d8b, _0x464b39, _0x1e3bb2);
  if (_0xf4c114["faces"]["length"] !== 0x1 || _0xf4c114["kits"]["length"] !== 0x4)
    throw Error(
      "桌面或固定件数量异常：" +
        _0xf4c114["faces"]["length"] +
        "\x20块、" +
        _0xf4c114["kits"]["length"] +
        "\x20套",
    );
  for (let [_0x3cebee, _0x4b79fe] of Object["entries"](_0xf4c114["definitions"]))
    _0x2522f6["definitions"][_0x4b79fe["id"]] = _0x4b79fe;
  for (let _0x56134d of [..._0xf4c114["faces"], ..._0xf4c114["kits"]])
    ((_0x56134d["productId"] = _0x51f3e2), _0x2522f6["entities"]["push"](_0x56134d));
  ((_0xf4c114["faces"][0x0]["materialId"] = "marine-plywood"),
    (_0x2522f6["assets"][_0x16920e["hash"]] = _0x16920e));
  let _0x5b03e5 = _0x3a4f4e["map"]((_0x5ec086) => _0x5ec086["id"]),
    _0x9bc00e = await new _0x5a77f8({ connectionRecipes: _0x454341 })["planMachining"](
      _0x2522f6,
      _0x5b03e5,
      { allowMultiFace: !0x0 },
    );
  if (_0x9bc00e["records"]["length"] !== 0x12)
    throw Error("桌架普通连接加工应为\x2018\x20处，实际\x20" + _0x9bc00e["records"]["length"]);
  (_0x2522f6["connections"]["push"](..._0x9bc00e["records"]),
    _0x2522f6["assemblyNodes"]["push"](..._0x9bc00e["nodes"]));
  for (let _0x58ea50 of _0x2522f6["entities"]) _0x58ea50["productId"] = _0x51f3e2;
  let _0x5b93aa = _0x3a4f4e[0x0];
  return (
    _0x500a50(_0x2522f6, {
      kind: Se,
      instanceId: _0x51f3e2,
      origin: _0x95f9f4,
      params: _0x3df6a9,
      anchor: _0x5b93aa,
    }),
    {
      state: _0x5134d5(_0x487c46 || _0x362cb9["document"]["read"](), _0x2522f6),
      added: _0x2522f6["entities"],
      anchor: _0x5b93aa,
      instanceId: _0x51f3e2,
      dims: _0x3df6a9,
    }
  );
}
async function Rt(_0x2821c3, _0x57d06c, _0x3cd939) {
  let _0x171246 = _0x2821c3["document"]["read"](),
    {
      spec: _0x532e50,
      delta: _0x24c747,
      baseState: _0x12c808,
    } = _0x35ac9e(_0x171246, _0x57d06c, Se),
    _0x778444 = await Me(_0x2821c3, _0x3cd939, {
      origin: _0x532e50["origin"]["map"](
        (_0x539984, _0x2c82d8) => _0x539984 + _0x24c747[_0x2c82d8],
      ),
      instanceId: _0x532e50["instanceId"],
      baseState: _0x12c808,
    });
  if (JSON["stringify"](_0x2821c3["document"]["read"]()) !== JSON["stringify"](_0x171246))
    throw Error("工程已变化，请重新修改成品");
  return (
    _0x2821c3["document"]["transact"]("修改双抽屉海洋板桌尺寸", (_0x5227a7) =>
      Object["assign"](_0x5227a7, _0x778444["state"]),
    ),
    _0x2821c3["document"]["select"]([_0x778444["anchor"]["id"]]),
    _0x2821c3["view"]["fit"](),
    _0x778444
  );
}
var Ce = "marine-cabinet-v1",
  ke = (_0x25b3b9, _0x3c9377, _0x4c11c6) =>
    Number["isFinite"](_0x25b3b9) &&
    _0x25b3b9 >= _0x3c9377 &&
    _0x25b3b9 <= _0x4c11c6 &&
    Math["abs"](_0x25b3b9 * 0x2 - Math["round"](_0x25b3b9 * 0x2)) < 0.000001;
function ao(_0x819dc) {
  let _0x451b70 = Number(_0x819dc["width"]),
    _0x4bb0d4 = Number(_0x819dc["height"]),
    _0x12a681 = Number(_0x819dc["depth"]),
    _0x3de7e0 = Number(_0x819dc["thickness"]),
    _0x4ce70b = Number(_0x819dc["backThickness"]),
    _0x135c44 = Number(_0x819dc["dividerCount"]),
    _0x1ed3fe = Number(_0x819dc["shelfCount"]);
  if (
    !ke(_0x451b70, 0xc8, 0x988) ||
    !ke(_0x4bb0d4, 0xc8, 0x988) ||
    !ke(_0x12a681, 0x64, 0x4c4) ||
    !ke(_0x3de7e0, 0x6, 0x24) ||
    !ke(_0x4ce70b, 0x6, 0x24) ||
    !Number["isInteger"](_0x135c44) ||
    _0x135c44 < 0x0 ||
    _0x135c44 > 0x8 ||
    !Number["isInteger"](_0x1ed3fe) ||
    _0x1ed3fe < 0x0 ||
    _0x1ed3fe > 0xc
  )
    throw Error("柜体尺寸、板厚或分仓数量无效");
  if (
    _0x451b70 <= 0x2 * _0x3de7e0 + 0x8 ||
    _0x4bb0d4 <= 0x4 * _0x3de7e0 + 0x8 ||
    _0x12a681 <= _0x4ce70b + 0x8
  )
    throw Error("柜体外包不足以容纳板厚与加工余量");
  let _0xd9f0c7 = _0x451b70 - 0x2 * _0x3de7e0,
    _0x4dbc3f = _0x12a681 - _0x4ce70b,
    _0x3ef4a4 = (_0xd9f0c7 - _0x135c44 * _0x3de7e0) / (_0x135c44 + 0x1),
    _0x3fc64b = 0x4,
    _0x3e7796 = 0x4;
  if (_0x3ef4a4 <= 0x2 * _0x3e7796 + 0x2 * _0x3fc64b) throw Error("分仓净宽过小，无法加工榫卯");
  let _0x2c405d = [
      [0x1, 0x0, 0x0],
      [0x0, 0x1, 0x0],
      [0x0, 0x0, 0x1],
    ],
    _0x2df089 = [
      [0x0, 0x0, 0x1],
      [0x0, -0x1, 0x0],
      [0x1, 0x0, 0x0],
    ],
    _0x37d7e3 = [
      [0x0, 0x0, 0x1],
      [0x0, 0x1, 0x0],
      [-0x1, 0x0, 0x0],
    ],
    _0xb3fcdd = [
      [0x1, 0x0, 0x0],
      [0x0, 0x0, 0x1],
      [0x0, -0x1, 0x0],
    ],
    _0x3db25c = [
      [0x0, 0x0, 0x1],
      [0x0, 0x1, 0x0],
      [0x1, 0x0, 0x0],
    ],
    _0x5e8d49 = [],
    _0x4dabe9 = (_0x41880b, _0x2d2513, _0x475f8c, _0x3c0acd, _0x18e344, _0xb44205, _0x4fd7db) =>
      _0x5e8d49["push"]({
        role: _0x41880b,
        name: _0x2d2513,
        length: _0x475f8c,
        breadth: _0x3c0acd,
        thickness: _0x18e344,
        origin: _0xb44205,
        axes: _0x4fd7db,
      });
  (_0x4dabe9(
    "left_side",
    "左侧板",
    _0x4bb0d4,
    _0x12a681,
    _0x3de7e0,
    [0x0, _0x12a681, 0x0],
    _0x2df089,
  ),
    _0x4dabe9(
      "right_side",
      "右侧板",
      _0x4bb0d4,
      _0x12a681,
      _0x3de7e0,
      [_0x451b70, 0x0, 0x0],
      _0x37d7e3,
    ),
    _0x4dabe9("bottom", "底板", _0xd9f0c7, _0x4dbc3f, _0x3de7e0, [_0x3de7e0, 0x0, 0x0], _0x2c405d),
    _0x4dabe9(
      "top",
      "顶板",
      _0xd9f0c7,
      _0x12a681,
      _0x3de7e0,
      [_0x3de7e0, 0x0, _0x4bb0d4 - _0x3de7e0],
      _0x2c405d,
    ),
    _0x4dabe9(
      "back",
      "背板",
      _0xd9f0c7,
      _0x4bb0d4 - _0x3de7e0,
      _0x4ce70b,
      [_0x3de7e0, _0x12a681, 0x0],
      _0xb3fcdd,
    ));
  for (let _0x14e8f6 = 0x0; _0x14e8f6 < _0x135c44; _0x14e8f6++)
    _0x4dabe9(
      "divider",
      "竖隔板" + (_0x14e8f6 + 0x1),
      _0x4bb0d4 - 0x2 * _0x3de7e0,
      _0x4dbc3f,
      _0x3de7e0,
      [_0x3de7e0 + (_0x14e8f6 + 0x1) * _0x3ef4a4 + _0x14e8f6 * _0x3de7e0, 0x0, _0x3de7e0],
      _0x3db25c,
    );
  if (_0x1ed3fe) {
    let _0x46920c = (_0x4bb0d4 - 0x2 * _0x3de7e0 - _0x1ed3fe * _0x3de7e0) / (_0x1ed3fe + 0x1);
    if (_0x46920c <= 0x2 * _0x3e7796) throw Error("柜体高度不足以形成有效层板净空");
    for (let _0x365ced = 0x0; _0x365ced < _0x1ed3fe; _0x365ced++)
      for (let _0x3f2391 = 0x0; _0x3f2391 <= _0x135c44; _0x3f2391++)
        _0x4dabe9(
          "shelf",
          _0x135c44
            ? "层板" + (_0x365ced + 0x1) + "-仓" + (_0x3f2391 + 0x1)
            : "中间层板" + (_0x365ced + 0x1),
          _0x3ef4a4,
          _0x4dbc3f,
          _0x3de7e0,
          [
            _0x3de7e0 + _0x3f2391 * (_0x3ef4a4 + _0x3de7e0),
            0x0,
            _0x3de7e0 + _0x46920c + _0x365ced * (_0x3de7e0 + _0x46920c),
          ],
          _0x2c405d,
        );
  }
  return _0x5e8d49;
}
function ot(
  _0xa44362,
  _0x28f54b,
  {
    origin: _0x2e60fb = [0x0, 0x0, 0x0],
    instanceId: _0x1e2272 = crypto["randomUUID"](),
    baseState: _0x3e9fae = null,
    verifiedPreset: _0x159444 = !0x1,
  } = {},
) {
  let _0x4ca7cb = ao(_0x28f54b),
    _0x1221ef = { entities: [], connections: [], assemblyNodes: [], definitions: {}, assets: {} },
    _0x2d0f72 = _0xa44362["THREE"];
  if (
    _0x159444 &&
    !Object["entries"](_0x4148a0["params"])["every"](
      ([_0x312aa5, _0x264791]) => _0x28f54b[_0x312aa5] === _0x264791,
    )
  )
    throw Error("已验证柜体仅支持已核对的\x20800\x20×\x20720\x20×\x20350\x20mm\x20规格");
  for (let [_0xedec4f, _0x7abdfe] of _0x4ca7cb["entries"]()) {
    let _0x1ed9ca = _0x7abdfe["axes"]["map"]((_0x221542) => new _0x2d0f72["Vector3"](..._0x221542)),
      _0x55d0b8 = _0x1ed9ca[0x0]["clone"]()["cross"](_0x1ed9ca[0x1])["dot"](_0x1ed9ca[0x2]) < 0x0;
    _0x55d0b8 && _0x1ed9ca[0x2]["negate"]();
    let _0x2687c8 = new _0x2d0f72["Matrix4"]()["makeBasis"](..._0x1ed9ca),
      _0x5175a8 = new _0x2d0f72["Quaternion"]()["setFromRotationMatrix"](_0x2687c8),
      _0x5b531b = _0x159444 ? _0x4148a0["boards"][_0xedec4f] : null,
      _0x3fc978 =
        _0x7abdfe["role"] +
        ":" +
        _0x4ca7cb["slice"](0x0, _0xedec4f + 0x1)["filter"](
          (_0x1053b2) => _0x1053b2["role"] === _0x7abdfe["role"],
        )["length"];
    if (
      _0x5b531b &&
      (_0x5b531b["role"] !== _0x7abdfe["role"] ||
        _0x5b531b["memberKey"] !== _0x3fc978 ||
        JSON["stringify"](_0x5b531b["origin"]) !== JSON["stringify"](_0x7abdfe["origin"]) ||
        _0x5b531b["thickness"] !== _0x7abdfe["thickness"])
    )
      throw Error("已验证柜体板件与插件基准失配");
    let _0x42a082 = _0xa44362["model"]["entity"]("face", {
      name: _0x7abdfe["name"],
      position: _0x7abdfe["origin"]["map"](
        (_0x300592, _0x49f748) => _0x300592 + _0x2e60fb[_0x49f748],
      ),
      quaternion: _0x5175a8["toArray"](),
      ...(_0x55d0b8 ? { scale: [0x1, 0x1, -0x1] } : {}),
      polygon: _0x5b531b
        ? structuredClone(_0x5b531b["profile"])
        : [
            [0x0, 0x0],
            [_0x7abdfe["length"], 0x0],
            [_0x7abdfe["length"], _0x7abdfe["breadth"]],
            [0x0, _0x7abdfe["breadth"]],
          ],
      holes: _0x5b531b ? structuredClone(_0x5b531b["holes"]) : [],
      depth: _0x7abdfe["thickness"],
      materialId: "marine-plywood",
      productId: _0x1e2272,
      cabinetBoard: {
        version: 0x1,
        role: _0x7abdfe["role"],
        memberKey: _0x3fc978,
        ...(_0x5b531b ? { templateId: _0x4148a0["id"] } : { joineryStatus: "unverified" }),
      },
    });
    _0x1221ef["entities"]["push"](_0x42a082);
  }
  let _0x5c734a = _0x1221ef["entities"][0x0],
    _0x4a5492 = {
      width: Number(_0x28f54b["width"]),
      height: Number(_0x28f54b["height"]),
      depth: Number(_0x28f54b["depth"]),
      thickness: Number(_0x28f54b["thickness"]),
      backThickness: Number(_0x28f54b["backThickness"]),
      dividerCount: Number(_0x28f54b["dividerCount"]),
      shelfCount: Number(_0x28f54b["shelfCount"]),
      ...(_0x159444 ? { verifiedTemplateId: _0x4148a0["id"] } : {}),
    };
  return (
    _0x500a50(_0x1221ef, {
      kind: Ce,
      instanceId: _0x1e2272,
      origin: _0x2e60fb,
      params: _0x4a5492,
      anchor: _0x5c734a,
    }),
    {
      state: _0x5134d5(_0x3e9fae || _0xa44362["document"]["read"](), _0x1221ef),
      anchor: _0x5c734a,
      instanceId: _0x1e2272,
    }
  );
}
function At(_0x2df07e, _0x2c4f30, _0x4d53a6) {
  let _0x543fdd = _0x2df07e["document"]["read"](),
    {
      spec: _0x387e8d,
      delta: _0x74f74e,
      baseState: _0x2ff972,
    } = _0x35ac9e(_0x543fdd, _0x2c4f30, Ce),
    _0x51eb95 = ot(_0x2df07e, _0x4d53a6, {
      origin: _0x387e8d["origin"]["map"](
        (_0x174c5d, _0x20e3b0) => _0x174c5d + _0x74f74e[_0x20e3b0],
      ),
      instanceId: _0x387e8d["instanceId"],
      baseState: _0x2ff972,
    });
  if (JSON["stringify"](_0x2df07e["document"]["read"]()) !== JSON["stringify"](_0x543fdd))
    throw Error("工程已变化，请重新修改成品");
  return (
    _0x2df07e["document"]["transact"]("修改海洋板柜体尺寸", (_0x2d0d2f) =>
      Object["assign"](_0x2d0d2f, _0x51eb95["state"]),
    ),
    _0x2df07e["document"]["select"]([_0x51eb95["anchor"]["id"]]),
    _0x2df07e["view"]["fit"](),
    _0x51eb95
  );
}
import { zipSync as _0xa90705, strToU8 as _0x3c022a } from "fflate";
import * as _0x3c0b0e from "three";
var oe = "bound-source-geometry",
  Q = ["x", "y", "z"],
  ze = 0.00001,
  H = (_0x9c7b17) => new _0x3c0b0e["Vector3"](..._0x9c7b17),
  te = (_0x5ed47e) => new _0x3c0b0e["Quaternion"](..._0x5ed47e),
  W = (_0x5b4a3b) => Math["round"](_0x5b4a3b * 0xf4240) / 0xf4240,
  me = (_0x5418a6, _0x2e527d) =>
    H(_0x2e527d)["applyQuaternion"](te(_0x5418a6["quaternion"]))["add"](H(_0x5418a6["position"])),
  _e = (_0x125912, _0x1a6bba) =>
    _0x1a6bba["clone"]()
      ["sub"](H(_0x125912["position"]))
      ["applyQuaternion"](te(_0x125912["quaternion"])["invert"]()),
  co = (_0x506705, _0x325c97) => {
    let _0x2935bd = [];
    for (let _0x5ba1c5 of [_0x506705["x"], _0x325c97["x"]])
      for (let _0x1923a7 of [_0x506705["y"], _0x325c97["y"]])
        for (let _0x1f5864 of [_0x506705["z"], _0x325c97["z"]])
          _0x2935bd["push"](new _0x3c0b0e["Vector3"](_0x5ba1c5, _0x1923a7, _0x1f5864));
    return _0x2935bd;
  };
function $e(_0x32088d, _0x1efbd9) {
  if (
    !_0x1efbd9?.["bounds"]?.["min"] ||
    !_0x1efbd9?.["bounds"]?.["max"] ||
    !Number["isFinite"](_0x32088d["length"]) ||
    _0x32088d["length"] <= 0x0 ||
    _0x32088d["scale"]?.["some"]((_0x28e3f2) => Math["abs"](_0x28e3f2 - 0x1) > ze)
  )
    throw Error("成品含无法建立正交参数的型材");
  let _0x18217f = new _0x3c0b0e["Box3"]();
  for (let _0x1b888f of co(
    H([_0x1efbd9["bounds"]["min"][0x0], _0x1efbd9["bounds"]["min"][0x1], 0x0]),
    H([_0x1efbd9["bounds"]["max"][0x0], _0x1efbd9["bounds"]["max"][0x1], _0x32088d["length"]]),
  ))
    _0x18217f["expandByPoint"](me(_0x32088d, _0x1b888f["toArray"]()));
  let _0x2224a4 = new _0x3c0b0e["Vector3"](0x0, 0x0, 0x1)
      ["applyQuaternion"](te(_0x32088d["quaternion"]))
      ["normalize"](),
    _0x5b87b8 = Q["findIndex"](
      (_0x83b842, _0x1866a6) => Math["abs"](_0x2224a4["getComponent"](_0x1866a6)) > 0.99999,
    );
  if (_0x5b87b8 < 0x0) throw Error("成品包含斜向型材，不能按正交站位整体调整");
  for (let _0x5dbef7 of [
    [0x1, 0x0, 0x0],
    [0x0, 0x1, 0x0],
  ]) {
    let _0x4eecaa = H(_0x5dbef7)["applyQuaternion"](te(_0x32088d["quaternion"]));
    if (
      !Q["some"](
        (_0x5d60a0, _0x103329) => Math["abs"](_0x4eecaa["getComponent"](_0x103329)) > 0.99999,
      )
    )
      throw Error("型材截面已绕轴旋转，不能按正交站位整体调整");
  }
  return { box: _0x18217f, axis: _0x5b87b8 };
}
function lo(_0x1c3ba5) {
  let _0x3eef12 = [];
  for (let _0x10b483 of [_0x1c3ba5["polygon"], ...(_0x1c3ba5["holes"] || [])])
    for (let _0x5ed577 of _0x10b483) _0x3eef12["push"](me(_0x1c3ba5, [..._0x5ed577, 0x0]));
  return _0x3eef12;
}
function Bt(_0x449f12, _0x2d5e32, _0x517b98) {
  let _0x348669 = [];
  for (let [_0x17d2d7, _0x29a710] of _0x517b98["sort"](
    (_0x2ee76a, _0x2b56d9) => _0x2ee76a[0x0] - _0x2b56d9[0x0],
  ))
    !_0x348669["length"] || _0x17d2d7 - _0x348669["at"](-0x1)[0x1] > 0.15
      ? _0x348669["push"]([_0x17d2d7, _0x29a710])
      : (_0x348669["at"](-0x1)[0x1] = Math["max"](_0x348669["at"](-0x1)[0x1], _0x29a710));
  let _0x18324a = [],
    _0x3b4ba8 = [],
    _0x20e35d = _0x449f12;
  for (let [_0x332e01, _0x73365b] of _0x348669) {
    if (_0x332e01 > _0x20e35d + 0.15) {
      let _0x2c715a = { kind: "gap", from: _0x20e35d, to: _0x332e01, index: _0x3b4ba8["length"] };
      (_0x18324a["push"](_0x2c715a), _0x3b4ba8["push"](_0x332e01 - _0x20e35d));
    }
    (_0x18324a["push"]({ kind: "fixed", from: _0x332e01, to: _0x73365b }), (_0x20e35d = _0x73365b));
  }
  if (
    (_0x2d5e32 > _0x20e35d + 0.15 &&
      (_0x18324a["push"]({
        kind: "gap",
        from: _0x20e35d,
        to: _0x2d5e32,
        index: _0x3b4ba8["length"],
      }),
      _0x3b4ba8["push"](_0x2d5e32 - _0x20e35d)),
    !_0x3b4ba8["length"])
  )
    throw Error("成品骨架没有可调整的净跨站位");
  return {
    min: _0x449f12,
    max: _0x2d5e32,
    segments: _0x18324a,
    gaps: _0x3b4ba8,
    currentGaps: [..._0x3b4ba8],
  };
}
var K = (_0x20918f) => Math["round"](_0x20918f * 0x2) / 0x2;
function rt(_0x490404, _0x4995d7) {
  let _0x2068b1 = _0x4995d7["definitions"][_0x490404["componentId"]];
  if (_0x490404["type"] === "component" && _0x2068b1?.["kind"] === "profile") return "profile";
  if (_0x490404["type"] === "face" && !_0x490404["boardSegment"] && !_0x490404["boardMount"]) {
    if (!_0x490404["boardSurface"]) return "face";
    let _0x2686fd = _0x490404["boardSurface"];
    if (
      !_0x2686fd["sourceDesign"] &&
      !_0x2686fd["userCutouts"]?.["length"] &&
      !_0x2686fd["sheet"] &&
      _0x2686fd["fastenerType"] !== "slot-strip" &&
      !_0x490404["pegboard"]
    )
      return "board";
  }
  return _0x490404["type"] === "panel" &&
    !_0x490404["boardMount"] &&
    !_0x490404["boardSegment"] &&
    !_0x490404["pegboard"] &&
    (!_0x490404["scale"] ||
      _0x490404["scale"]["every"]((_0x2fece0) => Math["abs"](_0x2fece0 - 0x1) < ze))
    ? "panel"
    : _0x490404["boardFastenerMount"] && _0x490404["boardFastenerMount"]["kind"] !== "slot-strip"
      ? "board-fastener"
      : _0x2068b1?.["drawerSpec"]?.["version"] === 0x4 &&
          (_0x490404["mount"]?.["leftRailId"] || _0x2068b1["drawerSpec"]["kind"] === "wood")
        ? "drawer"
        : _0x490404["drawerHandleMount"]?.["drawerId"]
          ? "drawer-handle"
          : _0x490404["doorHandleMount"]?.["doorId"]
            ? "door-handle"
            : _0x2068b1?.["doorSpec"]?.["version"] === 0x2 &&
                _0x490404["mount"]?.["version"] === 0x2
              ? "door"
              : _0x490404["type"] === "component" &&
                  _0x2068b1?.["kind"] === "part" &&
                  !_0x490404["mount"] &&
                  !_0x490404["boardFastenerMount"] &&
                  !_0x490404["boardSurface"] &&
                  !_0x490404["boardMount"] &&
                  !_0x490404["boardSegment"] &&
                  !_0x490404["pegboard"] &&
                  (!_0x490404["scale"] ||
                    _0x490404["scale"]["every"]((_0x528c67) => Math["abs"](_0x528c67 - 0x1) < ze))
                ? "rigid-part"
                : null;
}
function nt(_0x5e345f, _0x4f4c14, _0x4f5fcc) {
  let _0x56a545 = _0x4f4c14["boardSurface"],
    _0x18de36 = _0x56a545["basePose"],
    _0x3246bf = (_0x5d268a) => {
      let _0x459555 = _0x3cfd4d(_0x5e345f, _0x5d268a),
        _0x164b67 =
          _0x56a545["mode"] === "overlay" || _0x56a545["frame"]?.["edgeProfileIds"]
            ? _0x1a3b3b(_0x5e345f, _0x5d268a)
            : [],
        _0x3ef11c = new Map();
      for (let _0x127c73 of [..._0x459555, ..._0x164b67]) {
        let _0x44ee37 =
          [..._0x127c73["profileIds"]]["sort"]()["join"]("|") +
          "|" +
          _0x127c73["axes"]["n"]
            ["map"]((_0x5015a6) => Math["round"](_0x5015a6 * 0x3e8))
            ["join"](",");
        _0x3ef11c["has"](_0x44ee37) || _0x3ef11c["set"](_0x44ee37, _0x127c73);
      }
      return [..._0x3ef11c["values"]()];
    };
  if (!_0x13bac6(_0x5e345f, _0x56a545["frame"])) {
    let _0x121b99 = H(_0x4f4c14["position"])
        ["addScaledVector"](H(_0x56a545["frame"]["axes"]["n"]), 0x2710)
        ["toArray"](),
      _0x5d6629 = _0x3246bf({
        profileIds: _0x56a545["frame"]["references"]["map"]((_0x32b4dd) => _0x32b4dd["id"]),
        cameraPosition: _0x121b99,
      });
    for (let _0x3a7d24 of _0x5d6629)
      if (
        ["u", "v", "n"]["every"]((_0x4e03da) =>
          _0x3a7d24["axes"][_0x4e03da]["every"](
            (_0x287024, _0x28c662) =>
              Math["abs"](_0x287024 - _0x56a545["frame"]["axes"][_0x4e03da][_0x28c662]) < 0.001,
          ),
        )
      )
        try {
          let _0xd1e8c3 = _0x53a266(_0x5e345f, _0x4f5fcc, _0x3a7d24, _0x56a545["mode"]),
            _0x118b7d = {
              ..._0x4f4c14,
              hidden: !0x1,
              boardSurface: {
                ..._0x56a545,
                basePose: {
                  position: [..._0x4f4c14["position"]],
                  quaternion: [..._0x4f4c14["quaternion"]],
                },
              },
            },
            _0x3571fb = _0x514626(
              _0x5e345f,
              _0x3a7d24,
              {
                ..._0x56a545,
                slotEdges: _0xd1e8c3["slotEdges"],
                slotPlane: _0xd1e8c3["slotPlane"],
                slotReference: _0xd1e8c3["slotReference"],
              },
              { existing: _0x118b7d },
            );
          if (
            H(_0x3571fb["position"])["distanceTo"](H(_0x4f4c14["position"])) < 0.05 &&
            te(_0x3571fb["quaternion"])["angleTo"](te(_0x4f4c14["quaternion"])) < 0.005
          )
            return { ..._0x4f4c14, boardSurface: _0x3571fb["boardSurface"] };
        } catch {}
    throw Error(
      (_0x4f4c14["name"] || "板件") +
        "（" +
        _0x4f4c14["id"] +
        "）的四边框架引用已变化，当前板面无法与型材几何核对",
    );
  }
  if (
    !_0x18de36 ||
    (H(_0x4f4c14["position"])["distanceTo"](H(_0x18de36["position"])) < 0.05 &&
      te(_0x4f4c14["quaternion"])["angleTo"](te(_0x18de36["quaternion"])) < 0.005)
  )
    return _0x4f4c14;
  let _0x362510 = new _0x3c0b0e["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
      te(_0x4f4c14["quaternion"]),
    ),
    _0x2d22df = _0x3246bf({
      cameraPosition: H(_0x4f4c14["position"])["addScaledVector"](_0x362510, 0x2710)["toArray"](),
    });
  for (let _0x53c0cc of _0x2d22df)
    if (!(
      H(_0x53c0cc["axes"]["n"])["dot"](_0x362510) < 0.999 ||
      Math["abs"](_0x53c0cc["plane"] - H(_0x4f4c14["position"])["dot"](_0x362510)) >
        _0x56a545["thickness"] + 0x19
    ))
      try {
        let _0x51573e = _0x53a266(_0x5e345f, _0x4f5fcc, _0x53c0cc, _0x56a545["mode"]),
          _0x4f448a = _0x514626(_0x5e345f, _0x53c0cc, {
            ..._0x56a545,
            slotEdges: _0x51573e["slotEdges"],
            slotPlane: _0x51573e["slotPlane"],
            slotReference: _0x51573e["slotReference"],
          });
        if (
          H(_0x4f448a["position"])["distanceTo"](H(_0x4f4c14["position"])) < 0.05 &&
          te(_0x4f448a["quaternion"])["angleTo"](te(_0x4f4c14["quaternion"])) < 0.005
        )
          return { ..._0x4f4c14, boardSurface: _0x4f448a["boardSurface"] };
      } catch {}
  return {
    ..._0x4f4c14,
    boardSurface: {
      ..._0x56a545,
      basePose: { position: [..._0x4f4c14["position"]], quaternion: [..._0x4f4c14["quaternion"]] },
    },
  };
}
function mo(_0x1df430, _0x4165d6, _0x310c6d, _0x1a8d44, _0x2c2982) {
  let _0x27834a = _0x4165d6["boardSurface"],
    _0x1a37e6 = structuredClone(_0x27834a["frame"]),
    { u: _0x6c3f7c, v: _0x46a199, n: _0x4787a8 } = _0x1a37e6["axes"],
    _0x3b5ae3 = (_0x593206, _0x1a7f61) =>
      W(_0x310c6d(H(_0x593206)["multiplyScalar"](_0x1a7f61)["toArray"]())["dot"](H(_0x593206)));
  for (let _0xce1e62 of ["inner", "outer"])
    _0x1a37e6[_0xce1e62] = _0x1a37e6[_0xce1e62]["map"]((_0x1f1c65, _0x3502e2) =>
      _0x3b5ae3(_0x3502e2 < 0x2 ? _0x6c3f7c : _0x46a199, _0x1f1c65),
    );
  for (let _0x4fe2cd of ["plane", "normalCenter"])
    _0x1a37e6[_0x4fe2cd] = _0x3b5ae3(_0x4787a8, _0x1a37e6[_0x4fe2cd]);
  _0x1a37e6["references"] = _0x1a37e6["references"]["map"]((_0xc23929) => {
    let {
      id: _0x581f26,
      componentId: _0x5d2aee,
      position: _0x2441ee,
      quaternion: _0x3c9177,
      length: _0x2a7919,
    } = _0x1a8d44["get"](_0xc23929["id"]);
    return {
      id: _0x581f26,
      componentId: _0x5d2aee,
      position: [..._0x2441ee],
      quaternion: [..._0x3c9177],
      length: _0x2a7919,
    };
  });
  let { mode: _0x34b27f } = _0x27834a,
    _0x32f776 = _0x53a266(_0x1df430, _0x2c2982, _0x1a37e6, _0x34b27f),
    _0x2c9b3a = _0x34b27f === "overlay" ? _0x27834a["frame"]["outer"] : _0x27834a["frame"]["inner"],
    _0x2ea5bb = _0x34b27f === "overlay" ? _0x1a37e6["outer"] : _0x1a37e6["inner"],
    _0x54eebf = W(
      _0x27834a["width"] + (_0x2ea5bb[0x1] - _0x2ea5bb[0x0]) - (_0x2c9b3a[0x1] - _0x2c9b3a[0x0]),
    ),
    _0x199f0c = W(
      _0x27834a["height"] + (_0x2ea5bb[0x3] - _0x2ea5bb[0x2]) - (_0x2c9b3a[0x3] - _0x2c9b3a[0x2]),
    );
  return _0x514626(
    _0x1df430,
    _0x1a37e6,
    {
      ..._0x27834a,
      width: _0x54eebf,
      height: _0x199f0c,
      slotEdges: _0x32f776["slotEdges"],
      slotPlane: _0x32f776["slotPlane"],
      slotReference: _0x32f776["slotReference"],
    },
    { existing: { ..._0x4165d6, hidden: !0x1 } },
  );
}
function jt(_0x1f4631, _0x3d4890, _0x4b45c7, _0x27f144, _0x22f383) {
  let _0x57f04f = _0x27f144["get"](_0x3d4890["id"]),
    _0x240572 = _0x1f4631["entities"]["filter"](
      (_0x4e69fe) => _0x4e69fe["boardFastenerMount"]?.["boardId"] === _0x3d4890["id"],
    );
  if (
    (Object["assign"](_0x57f04f, mo(_0x1f4631, _0x3d4890, _0x4b45c7, _0x27f144, _0x22f383), {
      hidden: _0x3d4890["hidden"],
    }),
    !_0x240572["length"])
  )
    return;
  let _0x2e4cfb = {},
    _0x56b735 = _0x57f04f["boardSurface"]?.["fastenerType"] === "shelf-support";
  for (let _0x5e594a of Object["values"](_0x1f4631["definitions"]))
    (_0x5e594a["slotStripSpec"] &&
      (_0x2e4cfb[
        _0x5e594a["slotStripSpec"]["code"] + ":" + _0x5e594a["slotStripSpec"]["lengthMm"]
      ] = _0x5e594a),
      _0x5e594a["acrylicOverlaySpec"] &&
        (_0x2e4cfb[
          "acrylic:" +
            _0x5e594a["acrylicOverlaySpec"]["series"] +
            ":" +
            _0x5e594a["acrylicOverlaySpec"]["thicknessMm"]
        ] = _0x5e594a),
      _0x56b735
        ? _0x5e594a["shelfSupportSeries"] &&
          (_0x5e594a["shelfSupportFace"] || "front") ===
            (_0x57f04f["boardSurface"]["supportFace"] || "front") &&
          (_0x2e4cfb[_0x5e594a["shelfSupportSeries"]] = _0x5e594a)
        : _0x5e594a["boardFastenerSeries"] &&
          (_0x2e4cfb[_0x5e594a["boardFastenerSeries"]] = _0x5e594a));
  try {
    let _0x44cd76 = _0x1b465b(_0x1f4631, _0x57f04f, _0x2e4cfb, _0x240572);
    for (let _0x5a7295 of _0x44cd76)
      _0x27f144["has"](_0x5a7295["id"]) &&
        Object["assign"](_0x27f144["get"](_0x5a7295["id"]), _0x5a7295);
  } catch {}
}
function uo(_0x1ac9c1, _0x556452, _0x5ed71c, _0x44da31, _0x1c5a32) {
  let _0xabdbd9 = _0x556452["definitions"][_0x5ed71c["componentId"]],
    _0x5d0940 = _0xabdbd9["drawerSpec"],
    _0x39043f = te(_0x5ed71c["quaternion"]),
    _0x3a35eb = new _0x3c0b0e["Vector3"](0x1, 0x0, 0x0)["applyQuaternion"](_0x39043f),
    _0x3ca06d = new _0x3c0b0e["Vector3"](0x0, 0x1, 0x0)["applyQuaternion"](_0x39043f),
    _0x555e40 = new _0x3c0b0e["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x39043f),
    _0x30b4ba = H(_0x5ed71c["position"]),
    _0x4ff3f2 = _0x30b4ba["clone"]()["addScaledVector"](_0x3a35eb, _0x5d0940["openingWidth"]),
    _0x5b8238 = _0x30b4ba["clone"]()["addScaledVector"](_0x3ca06d, _0x5d0940["openingDepth"]),
    _0x2af41a = _0x30b4ba["clone"]()["addScaledVector"](_0x555e40, _0x5d0940["openingHeight"]),
    _0x52fb50 = _0x44da31(_0x30b4ba["toArray"]()),
    _0x56fa5e = _0x44da31(_0x4ff3f2["toArray"]()),
    _0x2a41a8 = _0x44da31(_0x5b8238["toArray"]()),
    _0x9231cc = _0x44da31(_0x2af41a["toArray"]()),
    _0xdaeb70 = Math["max"](0x78, K(_0x56fa5e["clone"]()["sub"](_0x52fb50)["dot"](_0x3a35eb))),
    _0x2498f6 = Math["max"](0x130, K(_0x2a41a8["clone"]()["sub"](_0x52fb50)["dot"](_0x3ca06d))),
    _0x35dc86 = Math["max"](0x32, K(_0x9231cc["clone"]()["sub"](_0x52fb50)["dot"](_0x555e40))),
    _0x1c5ac3 = Math["max"](0x12c, K(_0x2498f6 - 0x14)),
    _0x3dd17a = [..._0x4ec808]
      ["reverse"]()
      ["find"]((_0x1e320e) => _0x1e320e + 0x4 <= _0x2498f6 + 0.15 && _0x1e320e <= _0x1c5ac3 + 0.15);
  if (!_0x3dd17a)
    throw Error(
      _0x5ed71c["name"] +
        "\x20调整后深度\x20" +
        _0x2498f6 +
        "\x20mm\x20无法匹配\x20300\x20mm\x20及以上标准滑轨",
    );
  let _0x1d3e1e = {
    ..._0x5d0940,
    openingWidth: _0xdaeb70,
    openingHeight: _0x35dc86,
    openingDepth: _0x2498f6,
    boxDepth: _0x1c5ac3,
    slideLength: _0x3dd17a,
  };
  delete _0x1d3e1e["productionRecipe"];
  let _0x241d68 = _0x1442ee(_0x1d3e1e),
    _0x1421cf = Object["values"](_0x241d68["definitions"])[0x0],
    _0x47e198 = _0x49f9f6(_0xabdbd9, _0x1421cf, _0x5ed71c["partMaterials"]);
  return (
    (_0x1ac9c1["definitions"][_0x1421cf["id"]] = _0x1421cf),
    {
      componentId: _0x1421cf["id"],
      position: _0x52fb50["toArray"]()["map"](K),
      quaternion: [..._0x5ed71c["quaternion"]],
      ...(_0x47e198 ? { partMaterials: _0x47e198 } : {}),
      ...(_0x5ed71c["name"] === _0xabdbd9["name"] ? { name: _0x1421cf["name"] } : {}),
      ...(_0x5ed71c["drawer"]
        ? {
            drawer: { ..._0x5ed71c["drawer"], slideLength: _0x1421cf["drawerSpec"]["slideLength"] },
          }
        : {}),
    }
  );
}
function fo(_0x464a02, _0x39a4b0, _0x3454b1, _0x219538, _0x3d74c0, _0x3e38da) {
  let _0xc4990a = _0x39a4b0["definitions"][_0x3454b1["componentId"]],
    _0x4692f3 = _0xc4990a["drawerSpec"];
  if (_0x4692f3["kind"] === "wood" && !_0x3454b1["mount"]?.["leftRailId"])
    return uo(_0x464a02, _0x39a4b0, _0x3454b1, _0x3e38da, _0x3d74c0);
  let {
      leftRailId: _0x7783c4,
      rightRailId: _0x4760f7,
      front: _0x3c8f65,
      datum: _0x5df765 = "rail-end",
    } = _0x3454b1["mount"],
    _0x1eca1d = (_0x4be43c) =>
      _0x5943d8(_0x4be43c, _0x7783c4, _0x4760f7, { front: _0x3c8f65, datum: _0x5df765 }),
    _0xc7ff19 = _0x1eca1d(_0x39a4b0),
    _0x42c2c1 = _0x1eca1d(_0x464a02),
    _0x596a57 = K(_0x4692f3["openingDepth"] + _0x42c2c1["frameDepth"] - _0xc7ff19["frameDepth"]),
    _0x381f54 = new _0x3c0b0e["Vector3"](0x1, 0x0, 0x0)["applyQuaternion"](
      te(_0x3454b1["quaternion"]),
    ),
    _0x48cb3e = H(_0x3454b1["position"]),
    _0x12c25b = _0x108f89(_0x39a4b0)["filter"](
      (_0x19ac7f) =>
        Math["abs"](_0x19ac7f["openingWidth"] - _0x4692f3["openingWidth"]) < 0.15 &&
        Math["abs"](_0x19ac7f["openingHeight"] - _0x4692f3["openingHeight"]) < 0.15 &&
        Math["abs"](H(_0x19ac7f["axes"]["u"])["dot"](_0x381f54)) > 0.999 &&
        Math["abs"](_0x48cb3e["dot"](H(_0x19ac7f["axes"]["u"])) - _0x19ac7f["inner"][0x0]) < 0.5 &&
        Math["abs"](_0x48cb3e["z"] - _0x19ac7f["inner"][0x2]) < 0x1e &&
        Math["abs"](_0x48cb3e["dot"](H(_0x19ac7f["axes"]["n"])) - _0x19ac7f["plane"]) < 0xc8,
    ),
    _0x40fd64 = _0x4692f3["openingHeight"];
  if (_0x12c25b["length"] === 0x1) {
    let _0x27fe8a = new Set(_0x219538),
      _0x49af0f = _0x108f89({
        ..._0x464a02,
        entities: _0x464a02["entities"]["filter"]((_0x3f3341) => _0x27fe8a["has"](_0x3f3341["id"])),
      })["find"](
        (_0x3f0860) =>
          _0x3f0860["id"] === _0x12c25b[0x0]["id"] &&
          _0x3f0860["axes"]["n"]["every"](
            (_0x2c1f0e, _0x4211c6) =>
              Math["abs"](_0x2c1f0e - _0x12c25b[0x0]["axes"]["n"][_0x4211c6]) < 0.001,
          ),
      );
    if (!_0x49af0f) throw Error(_0x3454b1["name"] + "\x20的上下开口边界在调整后无法核对");
    _0x40fd64 = _0x49af0f["openingHeight"];
  } else
    _0x3d74c0["push"](_0x3454b1["name"] + "\x20的双轨未提供唯一上下开口见证，抽屉净高保持原规格");
  let _0x1489e4 =
      _0x4692f3["kind"] === "aluminum-acrylic" &&
      _0x4692f3["version"] === 0x4 &&
      _0x5df765 === "front-face" &&
      _0x4692f3["boxDepth"] === _0x4692f3["openingDepth"] - 0x14 &&
      _0x3454b1["drawer"]?.["slideSelection"] !== "manual"
        ? _0x197966(_0x464a02, _0x42c2c1, {
            ..._0x4692f3,
            openingHeight: _0x40fd64,
            ...(_0x4692f3["sideClearance"] === void 0x0 ? { sideClearance: 12.7 } : {}),
          })
        : null,
    _0x17b11b = _0x1489e4
      ? Object["values"](_0x1489e4["resolved"]["definitions"])[0x0]
      : Object["values"](
          _0x1442ee({
            ..._0x4692f3,
            ...(_0x4692f3["kind"] === "aluminum-acrylic" &&
            _0x4692f3["version"] === 0x4 &&
            _0x4692f3["sideClearance"] === void 0x0
              ? { sideClearance: 12.7 }
              : {}),
            openingWidth: _0x42c2c1["openingWidth"],
            openingHeight: _0x40fd64,
            openingDepth: _0x596a57,
            mountProfileSize: _0x42c2c1["mountProfileSize"],
            railSetback: _0x42c2c1["railSetback"],
          })["definitions"],
        )[0x0],
    _0x19616c =
      _0x1489e4?.["mount"] ||
      _0x5943d8(_0x464a02, _0x7783c4, _0x4760f7, {
        front: _0x3c8f65,
        datum: _0x5df765,
        slideLength: _0x4692f3["slideLength"],
        openingDepth: _0x596a57,
        openingHeight: _0x40fd64,
        railSetback: _0x42c2c1["railSetback"],
        mountingStations: _0x39710d(_0x17b11b),
      }),
    _0x4006d9 = _0x49f9f6(_0xc4990a, _0x17b11b, _0x3454b1["partMaterials"]);
  if (_0x4006d9 === null)
    throw Error(_0x3454b1["name"] + "\x20的分件材质无法匹配新滑轨，已停止调整");
  return (
    (_0x464a02["definitions"][_0x17b11b["id"]] = _0x17b11b),
    {
      componentId: _0x17b11b["id"],
      position: _0x19616c["position"],
      quaternion: _0x19616c["quaternion"],
      mount: _0x19616c["mount"],
      ...(_0x4006d9 ? { partMaterials: _0x4006d9 } : {}),
      ...(_0x3454b1["name"] === _0xc4990a["name"] ? { name: _0x17b11b["name"] } : {}),
      ...(_0x3454b1["drawer"]
        ? {
            drawer: { ..._0x3454b1["drawer"], slideLength: _0x17b11b["drawerSpec"]["slideLength"] },
          }
        : {}),
    }
  );
}
function qt(_0x1d8aea, _0x2c9a73, _0x4ab7e5, _0x51c74d, _0x270640) {
  let _0x96902a = new Map();
  for (let _0x35322a of _0x4ab7e5) {
    let _0x35d674 = _0x35322a["mount"],
      _0x3a27e9 = H(_0x35d674["axes"]["n"]),
      _0x2fbd8b = _0x3a27e9["toArray"]()["join"](",");
    _0x96902a["has"](_0x2fbd8b) ||
      _0x96902a["set"](
        _0x2fbd8b,
        _0x108f89(_0x1d8aea, { cameraPosition: _0x3a27e9["multiplyScalar"](0xf4240)["toArray"]() }),
      );
    let _0x3ffa3a = _0x96902a["get"](_0x2fbd8b)["find"](
      (_0x48916e) =>
        _0x48916e["id"] === _0x35d674["apertureId"] &&
        _0x48916e["axes"]["n"]["every"](
          (_0x2f4168, _0x1fac4b) => Math["abs"](_0x2f4168 - _0x35d674["axes"]["n"][_0x1fac4b]) < ze,
        ) &&
        _0x48916e["profileIds"]["every"](
          (_0x439c11, _0x2698bf) => _0x439c11 === _0x35d674["profileIds"][_0x2698bf],
        ),
    );
    if (!_0x3ffa3a) throw Error("调整后无法在原型材上保持门洞");
    let _0x1f268e = _0x4ab7e5["filter"](
      (_0x5c22b7) =>
        _0x5c22b7["mount"]["apertureId"] === _0x35d674["apertureId"] &&
        _0x5c22b7["mount"]["profileIds"]["every"](
          (_0xbc78a5, _0x19022b) => _0xbc78a5 === _0x35d674["profileIds"][_0x19022b],
        ),
    )["sort"](
      (_0x4d3f79, _0x1ae7b0) => _0x4d3f79["mount"]["leafIndex"] - _0x1ae7b0["mount"]["leafIndex"],
    );
    if (_0x1f268e["length"] !== _0x35d674["leafCount"]) throw Error("原门洞缺少门扇，无法保持门缝");
    if (_0x35322a !== _0x1f268e[0x0]) continue;
    let _0x47213f = _0x2c9a73["definitions"][_0x35322a["componentId"]]["doorSpec"],
      _0x1ad28d = {
        ..._0x47213f,
        ..._0x35d674,
        count: _0x35d674["leafCount"],
        hingeSides: _0x1f268e["map"](
          (_0x442945) =>
            _0x2c9a73["definitions"][_0x442945["componentId"]]["doorSpec"]["hingeSide"],
        ),
      };
    delete _0x1ad28d["leafHeight"];
    let _0x270b1b = H(_0x35322a["position"])["dot"](H(_0x35d674["axes"]["v"])),
      _0x488df7 =
        _0x35d674["mounts"]["bottom"] === "inset"
          ? _0x35d674["openingInner"][0x2] + _0x35d674["reveal"]
          : _0x35d674["openingOuter"][0x2] + _0x35d674["reveal"];
    if (_0x35d674["mounts"]["bottom"] !== "half" && _0x270b1b > _0x488df7 + 0.25) {
      let _0x26292a = H(_0x35322a["position"])["addScaledVector"](
        H(_0x35d674["axes"]["v"]),
        _0x47213f["leafHeight"],
      );
      _0x1ad28d["leafHeight"] = K(
        _0x51c74d(_0x26292a["toArray"]())
          ["sub"](_0x51c74d(_0x35322a["position"]))
          ["dot"](H(_0x35d674["axes"]["v"])),
      );
    }
    let _0x4ecd21 = _0x2f8d7c(_0x3ffa3a, _0x1ad28d);
    Object["assign"](_0x1d8aea["definitions"], _0x4ecd21["definitions"]);
    for (let [_0x108370, _0x361571] of _0x1f268e["entries"]()) {
      let {
          componentId: _0x5b47f7,
          position: _0x469635,
          quaternion: _0x8a052b,
          mount: _0x4d1cd6,
        } = _0x4ecd21["entities"][_0x108370],
        _0x11969d = _0x270640["get"](_0x361571["id"]);
      Object["assign"](_0x11969d, {
        componentId: _0x5b47f7,
        position: _0x469635,
        quaternion: _0x8a052b,
        mount: _0x4d1cd6,
      });
      for (let _0x591cdd of _0x1d8aea["entities"]["filter"](
        (_0x48a8c1) => _0x48a8c1["doorHandleMount"]?.["doorId"] === _0x361571["id"],
      )) {
        let _0x4a7b61 = (_0x1d8aea["definitions"][_0x5b47f7]?.["meshData"]?.["parts"] || [])[
          "find"
        ]((_0x3cf35d) => _0x3cf35d["role"] === "door-leaf");
        if (!_0x4a7b61?.["positions"]?.["length"]) continue;
        let _0x408009 = 0x1 / 0x0,
          _0x561e8c = -0x1 / 0x0,
          _0x14d2b3 = 0x1 / 0x0,
          _0x1e73a3 = 0x1 / 0x0,
          _0x1b43c8 = -0x1 / 0x0;
        for (let _0x3c518e = 0x0; _0x3c518e < _0x4a7b61["positions"]["length"]; _0x3c518e += 0x3) {
          let _0xdea2d6 = _0x4a7b61["positions"][_0x3c518e],
            _0x4f39b1 = _0x4a7b61["positions"][_0x3c518e + 0x1],
            _0x597332 = _0x4a7b61["positions"][_0x3c518e + 0x2];
          (_0xdea2d6 < _0x408009 && (_0x408009 = _0xdea2d6),
            _0xdea2d6 > _0x561e8c && (_0x561e8c = _0xdea2d6),
            _0x4f39b1 < _0x14d2b3 && (_0x14d2b3 = _0x4f39b1),
            _0x597332 < _0x1e73a3 && (_0x1e73a3 = _0x597332),
            _0x597332 > _0x1b43c8 && (_0x1b43c8 = _0x597332));
        }
        if (Number["isFinite"](_0x408009)) {
          let _0x5e6baf = _0x591cdd["doorHandleMount"],
            _0x3cb312 = new _0x3c0b0e["Vector3"](
              (_0x408009 + _0x561e8c) / 0x2 + (_0x5e6baf["horizontalOffsetMm"] || 0x0),
              _0x14d2b3,
              _0x1b43c8 - (_0x5e6baf["topOffsetMm"] ?? (_0x1b43c8 - _0x1e73a3) / 0x2),
            );
          ((_0x591cdd["position"] = _0x3cb312["applyQuaternion"](te(_0x11969d["quaternion"]))
            ["add"](H(_0x11969d["position"]))
            ["toArray"]()
            ["map"](W)),
            (_0x591cdd["quaternion"] = [..._0x11969d["quaternion"]]));
        }
      }
    }
  }
}
function Ft(_0x45717a, _0x104f9c, _0x15f87f) {
  if (!_0x104f9c["length"]) {
    if (_0x45717a) throw Error("内部尺寸与外包尺寸互相冲突");
    return new Map();
  }
  let _0x5444c1 = _0x104f9c["reduce"](
      (_0x5545bc, _0x5d087d) => _0x5545bc + _0x15f87f[_0x5d087d],
      0x0,
    ),
    _0x2cfce3 = _0x104f9c["map"]((_0x12116b) => ({
      index: _0x12116b,
      ideal: _0x45717a * (_0x15f87f[_0x12116b] / _0x5444c1),
    })),
    _0x45d11a = new Map(
      _0x2cfce3["map"]((_0x338235) => [_0x338235["index"], Math["trunc"](_0x338235["ideal"])]),
    ),
    _0x146015 =
      _0x45717a -
      [..._0x45d11a["values"]()]["reduce"]((_0x27905c, _0x2e2486) => _0x27905c + _0x2e2486, 0x0);
  _0x2cfce3["sort"](
    (_0x168faf, _0x32ff30) =>
      Math["abs"](_0x32ff30["ideal"] - Math["trunc"](_0x32ff30["ideal"])) -
        Math["abs"](_0x168faf["ideal"] - Math["trunc"](_0x168faf["ideal"])) ||
      _0x168faf["index"] - _0x32ff30["index"],
  );
  for (
    let _0x1ce757 = 0x0;
    _0x146015 !== 0x0;
    _0x1ce757 = (_0x1ce757 + 0x1) % _0x2cfce3["length"]
  ) {
    let _0x13cd55 = Math["sign"](_0x146015);
    (_0x45d11a["set"](
      _0x2cfce3[_0x1ce757]["index"],
      _0x45d11a["get"](_0x2cfce3[_0x1ce757]["index"]) + _0x13cd55,
    ),
      (_0x146015 -= _0x13cd55));
  }
  return _0x45d11a;
}
function Ht(_0x9f6229, _0x865d57, _0x41c13b, _0x34002b, _0x2112b5 = []) {
  let _0x96e934 = _0x9f6229["currentGaps"],
    _0x26eef1 = _0x96e934["map"](
      (_0x3e7e59, _0x27d3b6) => _0x41c13b[_0x34002b + "Gap" + _0x27d3b6],
    ),
    _0x23e638 = [];
  for (let _0x185268 of _0x2112b5)
    if (_0x185268["axis"] === _0x34002b && _0x185268["gapIndex"] !== void 0x0) {
      if (
        !Number["isInteger"](_0x185268["gapIndex"]) ||
        _0x185268["gapIndex"] < 0x0 ||
        _0x185268["gapIndex"] >= _0x96e934["length"]
      )
        throw Error("锁定的净跨站位不存在");
      ((_0x26eef1[_0x185268["gapIndex"]] =
        _0x185268["value"] === void 0x0 ? _0x96e934[_0x185268["gapIndex"]] : _0x185268["value"]),
        _0x23e638["push"](_0x185268["gapIndex"]));
    }
  for (let _0x3e88d6 = 0x0; _0x3e88d6 < _0x26eef1["length"]; _0x3e88d6++)
    _0x26eef1[_0x3e88d6] !== void 0x0 &&
      Math["abs"](Number(_0x26eef1[_0x3e88d6]) - _0x96e934[_0x3e88d6]) > 0.24 &&
      !_0x23e638["includes"](_0x3e88d6) &&
      _0x23e638["push"](_0x3e88d6);
  let _0x1abc11 = _0x9f6229["segments"]
      ["filter"]((_0x40b3a4) => _0x40b3a4["kind"] === "fixed")
      ["reduce"]((_0x494fd4, _0x441297) => _0x494fd4 + _0x441297["to"] - _0x441297["from"], 0x0),
    _0x1caca8 = _0x865d57 - _0x1abc11,
    _0x3f0d99 = _0x96e934["reduce"]((_0x5fdf75, _0xd35c5) => _0x5fdf75 + _0xd35c5, 0x0),
    _0x2e62bd = _0x96e934["map"](() => 0x0),
    _0x31dc53 = new Set(_0x23e638);
  for (let _0x4c933d of _0x23e638)
    _0x2e62bd[_0x4c933d] = Math["round"](
      (Number(_0x26eef1[_0x4c933d]) - _0x96e934[_0x4c933d]) * 0x2,
    );
  let _0x502f47 = _0x2112b5["filter"](
    (_0x25be13) => _0x25be13["axis"] === _0x34002b && _0x25be13["from"] !== void 0x0,
  )["sort"](
    (_0x2070d4, _0x25ef2e) =>
      _0x2070d4["to"] - _0x2070d4["from"] - (_0x25ef2e["to"] - _0x25ef2e["from"]),
  );
  for (let _0x3ee233 of _0x502f47) {
    let _0x41f5ee = Number(_0x3ee233["from"]),
      _0x4b63e3 = Number(_0x3ee233["to"]),
      _0x46b0ec = Number(_0x3ee233["value"] ?? _0x4b63e3 - _0x41f5ee);
    if (
      !Number["isFinite"](_0x41f5ee) ||
      !Number["isFinite"](_0x4b63e3) ||
      !Number["isFinite"](_0x46b0ec) ||
      _0x4b63e3 - _0x41f5ee <= 0x1 ||
      _0x46b0ec <= 0x1
    )
      throw Error("锁定的开口区间无效");
    let _0x206d2e = _0x9f6229["min"],
      _0x196591 = 0x0,
      _0x409403 = [];
    for (let _0xfbe56c of _0x9f6229["segments"]) {
      let _0x87d7ac =
          _0xfbe56c["kind"] === "gap"
            ? _0x96e934[_0xfbe56c["index"]]
            : _0xfbe56c["to"] - _0xfbe56c["from"],
        _0x3b700f = _0x206d2e + _0x87d7ac,
        _0x132357 = Math["max"](
          0x0,
          Math["min"](_0x3b700f, _0x4b63e3) - Math["max"](_0x206d2e, _0x41f5ee),
        );
      if (((_0x196591 += _0x132357), _0xfbe56c["kind"] === "gap" && _0x132357 >= _0x87d7ac - 0.001))
        _0x409403["push"](_0xfbe56c["index"]);
      else {
        if (
          _0xfbe56c["kind"] === "gap" &&
          _0x132357 > 0.001 &&
          !_0x31dc53["has"](_0xfbe56c["index"])
        )
          throw Error("锁定开口边界落在可伸缩净跨内部，请选型材边界");
      }
      _0x206d2e = _0x3b700f;
    }
    if (Math["abs"](_0x196591 - (_0x4b63e3 - _0x41f5ee)) > 0.01)
      throw Error("锁定开口超出成品骨架");
    let _0x2521b5 = _0x409403["reduce"](
        (_0x1a6ea6, _0x1efe7c) => _0x1a6ea6 + _0x2e62bd[_0x1efe7c],
        0x0,
      ),
      _0x23799b = Math["round"]((_0x46b0ec - (_0x4b63e3 - _0x41f5ee)) * 0x2) - _0x2521b5,
      _0x131756 = _0x409403["filter"]((_0xcdfc92) => !_0x31dc53["has"](_0xcdfc92)),
      _0xd05576 = Ft(_0x23799b, _0x131756, _0x96e934);
    for (let [_0x4f05bd, _0x2973db] of _0xd05576) _0x2e62bd[_0x4f05bd] += _0x2973db;
    for (let _0x2cc501 of _0x409403) _0x31dc53["add"](_0x2cc501);
  }
  let _0x4fbc4d =
      Math["round"]((_0x1caca8 - _0x3f0d99) * 0x2) -
      _0x2e62bd["reduce"]((_0x4a2832, _0x47e14a) => _0x4a2832 + _0x47e14a, 0x0),
    _0x1ebb8d = _0x96e934["map"]((_0x39a94b, _0x47b267) => _0x47b267)["filter"](
      (_0x56b09d) => !_0x31dc53["has"](_0x56b09d),
    ),
    _0x3d1552 = Ft(_0x4fbc4d, _0x1ebb8d, _0x96e934),
    _0x1de7b2 = _0x96e934["map"](
      (_0x4a1e1d, _0x542ba5) =>
        _0x4a1e1d + (_0x2e62bd[_0x542ba5] + (_0x3d1552["get"](_0x542ba5) || 0x0)) / 0x2,
    );
  if (
    _0x1de7b2["some"]((_0x5cf2b8) => !Number["isFinite"](_0x5cf2b8) || _0x5cf2b8 <= 0x1) ||
    Math["abs"](
      _0x1de7b2["reduce"]((_0x5b374d, _0x241fb3) => _0x5b374d + _0x241fb3, 0x0) - _0x1caca8,
    ) > 0.001
  )
    throw Error("锁定净跨与外包尺寸冲突，或内部净跨不足，无法保持型材截面及板件间隙");
  for (let _0x4990bc of _0x502f47) {
    let _0x1f5a60 = _0x9f6229["min"],
      _0x417de5 = 0x0;
    for (let _0x24d693 of _0x9f6229["segments"]) {
      let _0x3a7cbd =
          _0x24d693["kind"] === "gap"
            ? _0x96e934[_0x24d693["index"]]
            : _0x24d693["to"] - _0x24d693["from"],
        _0x32a455 = _0x1f5a60 + _0x3a7cbd,
        _0x2c2284 = Math["max"](
          0x0,
          Math["min"](_0x32a455, _0x4990bc["to"]) - Math["max"](_0x1f5a60, _0x4990bc["from"]),
        );
      ((_0x417de5 +=
        _0x2c2284 *
        (_0x24d693["kind"] === "gap" ? _0x1de7b2[_0x24d693["index"]] / _0x3a7cbd : 0x1)),
        (_0x1f5a60 = _0x32a455));
    }
    if (
      Math["abs"](_0x417de5 - Number(_0x4990bc["value"] ?? _0x4990bc["to"] - _0x4990bc["from"])) >
      0.01
    )
      throw Error("多个锁定开口区间互相冲突，无法保持实际净尺寸");
  }
  return _0x1de7b2;
}
function ge(_0x4681ae, _0xcf26ff, _0x2fde73) {
  if (_0x2fde73 <= _0x4681ae["min"]) return _0x2fde73;
  let _0x2ee9d0 = _0x4681ae["min"];
  for (let _0x1dc37a of _0x4681ae["segments"]) {
    let _0x2c6edd =
      _0x1dc37a["kind"] === "gap"
        ? _0xcf26ff[_0x1dc37a["index"]]
        : _0x1dc37a["to"] - _0x1dc37a["from"];
    if (_0x2fde73 <= _0x1dc37a["to"] + ze)
      return (
        _0x2ee9d0 +
        ((_0x2fde73 - _0x1dc37a["from"]) * _0x2c6edd) / (_0x1dc37a["to"] - _0x1dc37a["from"])
      );
    _0x2ee9d0 += _0x2c6edd;
  }
  return _0x2ee9d0 + _0x2fde73 - _0x4681ae["max"];
}
function po(_0x1fb5e6, _0x2aaec8, _0x6877d4) {
  return (_0x16418b, _0x5c8448 = !0x1) =>
    new _0x3c0b0e["Vector3"](
      ..._0x16418b["map"]((_0x33ca6c, _0x1936ec) =>
        W(
          ge(
            _0x1fb5e6["axes"][Q[_0x1936ec]],
            _0x2aaec8[Q[_0x1936ec]],
            _0x33ca6c - (_0x5c8448 && _0x1936ec === 0x0 ? _0x1fb5e6["boardOffsetX"] : 0x0),
          ) +
            _0x6877d4[_0x1936ec] +
            (_0x5c8448 && _0x1936ec === 0x0 ? _0x1fb5e6["boardOffsetX"] : 0x0),
        ),
      ),
    );
}
function Gt(_0x488579, _0x28f53d) {
  let _0x376279 = new Set(_0x488579["memberIds"]);
  ((_0x488579["memberGeometry"] = Object["fromEntries"](
    _0x28f53d["entities"]
      ["filter"]((_0xfeab36) => _0x376279["has"](_0xfeab36["id"]))
      ["map"]((_0x3e68e2) => [
        _0x3e68e2["id"],
        { position: [..._0x3e68e2["position"]], fingerprint: _0x303da8(_0x3e68e2) },
      ]),
  )),
    (_0x488579["connectionGeometry"] = Object["fromEntries"](
      _0x28f53d["connections"]
        ["filter"]((_0x1699d6) => _0x488579["connectionIds"]["includes"](_0x1699d6["id"]))
        ["map"]((_0x32c43d) => [_0x32c43d["id"], JSON["stringify"](_0x32c43d)]),
    )));
  let _0x46e2f4 = _0x28f53d["entities"]["find"](
    (_0x27defc) => _0x27defc["id"] === _0x488579["memberIds"][0x0],
  );
  _0x488579["anchorPosition"] = [..._0x46e2f4["position"]];
}
function xe(
  _0x180180,
  { sourceHash: _0x3b3799 = null, sourceId: _0x5578bd = null, recipes: _0x1a0aca = null } = {},
) {
  if (_0x180180["entities"]["some"]((_0x512f4b) => _0x512f4b["productSpec"])) return null;
  let _0x42801d = _0x180180["entities"]["filter"]((_0x2be459) => _0x2be459["type"] !== "dimension"),
    _0x386a64 = new Map(
      _0x42801d["map"]((_0x4f5ae5) => [_0x4f5ae5["id"], rt(_0x4f5ae5, _0x180180)]),
    ),
    _0x3ea168 = _0x42801d["filter"]((_0x540495) => !_0x386a64["get"](_0x540495["id"]));
  if (_0x3ea168["length"])
    throw Error(
      "这些构件暂不能随框架调整：" +
        _0x3ea168["slice"](0x0, 0x4)
          ["map"](
            (_0x11e7c0) => (_0x11e7c0["name"] || _0x11e7c0["type"]) + "（" + _0x11e7c0["id"] + "）",
          )
          ["join"]("、"),
    );
  let _0x36d40f = _0x180180["entities"]["filter"](
      (_0x57d13d) => _0x386a64["get"](_0x57d13d["id"]) === "profile",
    ),
    _0x4ec6d6 = _0x180180["entities"]["filter"]((_0x10ab8d) => _0x10ab8d["type"] === "face");
  if (_0x36d40f["length"] < 0x4) throw Error("型材不足，无法建立正交骨架站位");
  for (let _0x2b667e of _0x42801d) {
    let _0x53b5d7 = _0x386a64["get"](_0x2b667e["id"]);
    if (
      (_0x53b5d7 === "board" &&
        (_0x2b667e["boardSurface"] = nt(_0x180180, _0x2b667e, _0x1a0aca)["boardSurface"]),
      _0x53b5d7 === "board-fastener" &&
        _0x386a64["get"](_0x2b667e["boardFastenerMount"]["boardId"]) !== "board")
    )
      throw Error(_0x2b667e["name"] + "\x20的所属板材不能随框架调整");
    if (_0x53b5d7 === "door" && !_0x413d61(_0x180180, _0x2b667e)["installed"])
      throw Error(_0x2b667e["name"] + "\x20的门洞绑定已变化");
    if (_0x53b5d7 === "drawer" && !_0x46f284(_0x180180, _0x2b667e)["installed"])
      throw Error(_0x2b667e["name"] + "\x20的滑轨绑定已变化");
  }
  let _0x34893f = _0x36d40f["map"]((_0x3437a0) => ({
      entity: _0x3437a0,
      ...$e(_0x3437a0, _0x180180["definitions"][_0x3437a0["componentId"]]),
    })),
    _0x2789d3 = new _0x3c0b0e["Box3"]();
  for (let _0x19e9d0 of _0x34893f) _0x2789d3["union"](_0x19e9d0["box"]);
  let _0x3dd6a3 = Q["map"]((_0x481c2f, _0x26b09b) =>
      _0x34893f["filter"]((_0x4faafe) => _0x4faafe["axis"] !== _0x26b09b)["map"]((_0x1c74ba) => [
        _0x1c74ba["box"]["min"]["getComponent"](_0x26b09b),
        _0x1c74ba["box"]["max"]["getComponent"](_0x26b09b),
      ]),
    ),
    _0x4966cc = Object["fromEntries"](
      Q["map"]((_0x3336d1, _0x1a1c40) => [
        _0x3336d1,
        Bt(
          _0x2789d3["min"]["getComponent"](_0x1a1c40),
          _0x2789d3["max"]["getComponent"](_0x1a1c40),
          _0x3dd6a3[_0x1a1c40],
        ),
      ]),
    ),
    _0x2d9100 = _0x4ec6d6["filter"](
      (_0x56ddb1) => !_0x56ddb1["hidden"] && !_0x56ddb1["boardSurface"],
    )["flatMap"](lo),
    _0x5c4d29 = _0x2d9100["length"]
      ? Math["round"](
          Math["min"](..._0x2d9100["map"]((_0x560a61) => _0x560a61["x"])) - _0x2789d3["min"]["x"],
        )
      : 0x0,
    _0x22683f = _0x5c4d29 > _0x2789d3["max"]["x"] - _0x2789d3["min"]["x"] + 0x64 ? _0x5c4d29 : 0x0;
  if (
    _0x2d9100["some"](
      (_0x279128) =>
        _0x279128["x"] - _0x22683f < _0x2789d3["min"]["x"] - 0x2 ||
        _0x279128["x"] - _0x22683f > _0x2789d3["max"]["x"] + 0x2 ||
        _0x279128["y"] < _0x2789d3["min"]["y"] - 0x2 ||
        _0x279128["y"] > _0x2789d3["max"]["y"] + 0x2 ||
        _0x279128["z"] < _0x2789d3["min"]["z"] - 0x2 ||
        _0x279128["z"] > _0x2789d3["max"]["z"] + 0x2,
    )
  )
    throw Error("板件展示位置无法与型材骨架对应，请先核对成品来源");
  let _0x1800ba = _0x42801d["map"]((_0x126981) => _0x126981["id"]),
    _0x57c6cb = new Set(_0x1800ba),
    _0x9fea66 = _0x180180["connections"]["map"]((_0x309366) => _0x309366["id"]),
    _0x17a4e0 = (_0x180180["assemblyNodes"] || [])["map"]((_0xdf985b) => _0xdf985b["id"]);
  if (
    _0x180180["connections"]["some"](
      (_0x481bc9) =>
        ![
          _0x481bc9["srcEntityId"],
          _0x481bc9["dstEntityId"],
          ...(_0x481bc9["profileIds"] || []),
          ...(_0x481bc9["connectorEntityIds"] || []),
        ]
          ["filter"](Boolean)
          ["every"]((_0x3c65d6) => _0x57c6cb["has"](_0x3c65d6)),
    )
  )
    throw Error("成品连接引用超出当前骨架");
  let _0x249009 = _0x1a0aca
      ? _0x180180["connections"]["filter"](
          (_0x317d1b) => _0x4e3c6d(_0x180180, _0x317d1b, _0x1a0aca)["state"] !== "valid",
        )["length"]
      : 0x0,
    _0x513b5c = crypto["randomUUID"](),
    _0x910fe4 = {
      kind: oe,
      version: 0x1,
      instanceId: _0x513b5c,
      sourceHash: _0x3b3799,
      sourceId: _0x5578bd,
      memberIds: _0x1800ba,
      connectionIds: _0x9fea66,
      nodeIds: _0x17a4e0,
      boardOffsetX: _0x22683f,
      axes: _0x4966cc,
      width: _0x2789d3["max"]["x"] - _0x2789d3["min"]["x"],
      depth: _0x2789d3["max"]["y"] - _0x2789d3["min"]["y"],
      height: _0x2789d3["max"]["z"] - _0x2789d3["min"]["z"],
      translation: [0x0, 0x0, 0x0],
      baselineInvalidCount: _0x249009,
      baselineEntities: Object["fromEntries"](
        _0x42801d["map"]((_0x5f4cfe) => [
          _0x5f4cfe["id"],
          structuredClone(
            _0x386a64["get"](_0x5f4cfe["id"]) === "board"
              ? nt(_0x180180, _0x5f4cfe, _0x1a0aca)
              : _0x5f4cfe,
          ),
        ]),
      ),
      baselineConnections: Object["fromEntries"](
        _0x180180["connections"]["map"]((_0x2db572) => [
          _0x2db572["id"],
          structuredClone(_0x2db572),
        ]),
      ),
      parameterSummary:
        _0x36d40f["length"] + "\x20根型材\x20·\x20" + _0x4ec6d6["length"] + "\x20块板件",
    },
    _0x108491 =
      _0x36d40f["find"]((_0x1ea273) => !_0x1ea273["hidden"] && !_0x1ea273["locked"]) ||
      _0x36d40f[0x0];
  _0x1800ba[0x0] !== _0x108491["id"] &&
    (_0x1800ba["splice"](_0x1800ba["indexOf"](_0x108491["id"]), 0x1),
    _0x1800ba["unshift"](_0x108491["id"]));
  for (let _0x211ce9 of _0x42801d) _0x211ce9["productId"] = _0x513b5c;
  return ((_0x108491["productSpec"] = _0x910fe4), Gt(_0x910fe4, _0x180180), _0x910fe4);
}
function Ne(
  _0x3335be,
  _0x3e3cb8,
  { sourceHash: _0x5f34f7 = null, sourceId: _0x47e172 = null } = {},
) {
  let _0x19d4ac = structuredClone(_0x3335be),
    _0x3a4713 = _0x19d4ac["entities"]["filter"]((_0x3ad25c) => _0x3ad25c["type"] !== "dimension");
  if (!_0x3a4713["length"]) throw Error("当前工程没有可上传的成品构件");
  let _0x44b0c2 = _0x3a4713["filter"]((_0x39e458) => _0x39e458["productSpec"]);
  for (let _0x23be67 of _0x44b0c2)
    if (
      !["basic-profile-frame", "marine-cabinet-v1", "double-drawer-marine-table", oe]["includes"](
        _0x23be67["productSpec"]["kind"],
      )
    )
      throw Error(
        (_0x23be67["name"] || _0x23be67["id"]) + "\x20使用未知成品参数格式，无法确认尺寸可改",
      );
  let _0x4ad31b = _0x44b0c2["map"]((_0x4bcdf8) => ({
      name: _0x4bcdf8["name"] || _0x4bcdf8["id"],
      memberIds: _0x4bcdf8["productSpec"]["memberIds"],
    })),
    _0xfc18aa = () => {
      let _0x5b88cf = new Set();
      for (let _0x362afb of _0x4ad31b) {
        let _0xdc0771 = new Set(
          _0x362afb["memberIds"]["map"](
            (_0x1730c4) =>
              _0x19d4ac["entities"]["find"]((_0xf6b59b) => _0xf6b59b["id"] === _0x1730c4)?.[
                "productId"
              ],
          ),
        );
        if (
          _0xdc0771["size"] !== 0x1 ||
          _0xdc0771["has"](void 0x0) ||
          _0x5b88cf["has"]([..._0xdc0771][0x0])
        )
          throw Error(_0x362afb["name"] + "\x20与另一成品的原有成员归属无法保持");
        _0x5b88cf["add"]([..._0xdc0771][0x0]);
      }
    };
  if (_0x44b0c2["length"]) {
    if (
      _0x3a4713["every"](
        (_0x28a364) =>
          _0x28a364["productId"] &&
          _0x44b0c2["some"]((_0x26580f) => _0x26580f["productId"] === _0x28a364["productId"]),
      )
    )
      try {
        for (let _0x117de8 of _0x44b0c2)
          _0x35ac9e(_0x19d4ac, _0x117de8, _0x117de8["productSpec"]["kind"]);
        return _0x19d4ac;
      } catch {}
    for (let _0x59c436 of _0x44b0c2)
      if (!["basic-profile-frame", oe]["includes"](_0x59c436["productSpec"]["kind"]))
        throw Error(
          (_0x59c436["name"] || _0x59c436["id"]) + "\x20的原成品参数无法与新增散件无损合并",
        );
    let _0x119bc2 = _0x44b0c2["filter"](
      (_0xe9c43a) =>
        _0xe9c43a["productSpec"]["kind"] === oe &&
        _0xe9c43a["productSpec"]["lockedGaps"]?.["length"],
    )["map"]((_0x2a7ed1) => ({ id: _0x2a7ed1["id"], spec: _0x2a7ed1["productSpec"] }));
    for (let _0x5b04d0 of _0x3a4713)
      (delete _0x5b04d0["productId"], delete _0x5b04d0["productSpec"]);
    _0x19d4ac["__sourceGeometryOldLocks"] = _0x119bc2;
  }
  let _0x2f8c35 = _0x3a4713["filter"](
      (_0x36f451) => _0x19d4ac["definitions"][_0x36f451["componentId"]]?.["kind"] === "profile",
    ),
    _0x6e141a = new Map(
      _0x2f8c35["map"]((_0x2e82a3) => [
        _0x2e82a3["id"],
        $e(_0x2e82a3, _0x19d4ac["definitions"][_0x2e82a3["componentId"]])["box"],
      ]),
    ),
    _0x342039 = new Map(_0x2f8c35["map"]((_0xe6fbee) => [_0xe6fbee["id"], _0xe6fbee["id"]])),
    _0xfb7f24 = (_0x685ae0) => {
      for (; _0x342039["get"](_0x685ae0) !== _0x685ae0;) _0x685ae0 = _0x342039["get"](_0x685ae0);
      return _0x685ae0;
    },
    _0x155b1f = (_0x575791, _0x33d55b) => {
      let _0x7a36fa = _0xfb7f24(_0x575791),
        _0x3e546f = _0xfb7f24(_0x33d55b);
      _0x7a36fa !== _0x3e546f && _0x342039["set"](_0x3e546f, _0x7a36fa);
    };
  for (let _0x1f501d = 0x0; _0x1f501d < _0x2f8c35["length"]; _0x1f501d++)
    for (let _0x566737 = _0x1f501d + 0x1; _0x566737 < _0x2f8c35["length"]; _0x566737++) {
      let _0x278f33 = _0x6e141a["get"](_0x2f8c35[_0x1f501d]["id"]),
        _0x3c1d08 = _0x6e141a["get"](_0x2f8c35[_0x566737]["id"]);
      Q["reduce"](
        (_0x812b5, _0x3fada5) =>
          _0x812b5 +
          Math["max"](
            0x0,
            _0x278f33["min"][_0x3fada5] - _0x3c1d08["max"][_0x3fada5],
            _0x3c1d08["min"][_0x3fada5] - _0x278f33["max"][_0x3fada5],
          ) **
            0x2,
        0x0,
      ) < 0x1 && _0x155b1f(_0x2f8c35[_0x1f501d]["id"], _0x2f8c35[_0x566737]["id"]);
    }
  let _0x57db3d = (_0x12aa28) =>
    [
      _0x12aa28["srcEntityId"],
      _0x12aa28["dstEntityId"],
      _0x12aa28["hostEntityId"],
      _0x12aa28["postEntityId"],
      ...(_0x12aa28["profileIds"] || []),
      ...(_0x12aa28["connectorEntityIds"] || []),
      ...(_0x12aa28["machining"] || [])["map"]((_0x219354) => _0x219354["ownerEntityId"]),
      ...(_0x12aa28["hardware"] || [])["map"]((_0x47a577) => _0x47a577["entityId"]),
    ]["filter"](Boolean);
  for (let _0x50fd43 of _0x19d4ac["connections"]) {
    let _0x433c65 = _0x57db3d(_0x50fd43)["filter"]((_0x1c0530) => _0x342039["has"](_0x1c0530));
    for (let _0x4d47e1 of _0x433c65["slice"](0x1)) _0x155b1f(_0x433c65[0x0], _0x4d47e1);
  }
  let _0x219171 = new Map();
  for (let _0x50b24c of _0x2f8c35) {
    let _0x240899 = _0xfb7f24(_0x50b24c["id"]);
    (_0x219171["has"](_0x240899) || _0x219171["set"](_0x240899, new Set()),
      _0x219171["get"](_0x240899)["add"](_0x50b24c["id"]));
  }
  if (_0x219171["size"] <= 0x1)
    return (
      xe(_0x19d4ac, { sourceHash: _0x5f34f7, sourceId: _0x47e172, recipes: _0x3e3cb8 }),
      Lt(_0x19d4ac),
      _0xfc18aa(),
      _0x22f3c9(_0x19d4ac),
      _0x19d4ac
    );
  let _0x2cf625 = new Map(
    [..._0x219171]["flatMap"](([_0x159ba6, _0x4e358a]) =>
      [..._0x4e358a]["map"]((_0x51fd4b) => [_0x51fd4b, _0x159ba6]),
    ),
  );
  for (let _0x156487 of _0x3a4713["filter"]((_0x13172a) => !_0x342039["has"](_0x13172a["id"]))) {
    let _0x28e5e7 = [
      ...new Set(
        [
          _0x156487["boardFastenerMount"]?.["referenceProfileId"],
          ...(_0x156487["boardSurface"]?.["frame"]?.["references"]?.["map"](
            (_0x1636c4) => _0x1636c4["id"],
          ) || []),
          ...(_0x156487["mount"]?.["profileIds"] || []),
          _0x156487["mount"]?.["leftRailId"],
          _0x156487["mount"]?.["rightRailId"],
          ..._0x19d4ac["connections"]
            ["filter"]((_0x4209f4) => _0x57db3d(_0x4209f4)["includes"](_0x156487["id"]))
            ["flatMap"](_0x57db3d),
        ]
          ["filter"]((_0x422669) => _0x2cf625["has"](_0x422669))
          ["map"]((_0x2b5136) => _0x2cf625["get"](_0x2b5136)),
      ),
    ];
    if (_0x28e5e7["length"] > 0x1)
      throw Error((_0x156487["name"] || _0x156487["id"]) + "\x20同时连接多个独立成品");
    let _0x29406e = _0x28e5e7[0x0];
    if (!_0x29406e) {
      let _0x2873a6 = [..._0x219171]
        ["filter"](([, _0x251fab]) => {
          let _0x3ac852 = new _0x3c0b0e["Box3"]();
          for (let _0x2a9108 of _0x251fab) _0x3ac852["union"](_0x6e141a["get"](_0x2a9108));
          return _0x3ac852["expandByScalar"](0x64)["containsPoint"](H(_0x156487["position"]));
        })
        ["map"](([_0x24f4bc]) => _0x24f4bc);
      if (_0x2873a6["length"] !== 0x1)
        throw Error((_0x156487["name"] || _0x156487["id"]) + "\x20无法确定所属成品");
      _0x29406e = _0x2873a6[0x0];
    }
    (_0x219171["get"](_0x29406e)["add"](_0x156487["id"]),
      _0x2cf625["set"](_0x156487["id"], _0x29406e));
  }
  for (let [_0x78eb13, _0x251bbb] of _0x219171) {
    let _0x2dfd0c = _0x19d4ac["connections"]["filter"]((_0x3fddfc) =>
      _0x57db3d(_0x3fddfc)["some"]((_0x1d56aa) => _0x251bbb["has"](_0x1d56aa)),
    );
    if (
      _0x2dfd0c["some"]((_0x2a256f) =>
        _0x57db3d(_0x2a256f)["some"](
          (_0x1428c1) =>
            _0x19d4ac["entities"]["some"]((_0x4f4e9f) => _0x4f4e9f["id"] === _0x1428c1) &&
            !_0x251bbb["has"](_0x1428c1),
        ),
      )
    )
      throw Error("独立成品之间存在跨组连接，无法安全拆分参数");
    let _0x32c606 = new Set(_0x2dfd0c["map"]((_0xcfe4bf) => _0xcfe4bf["id"])),
      _0x40ab = _0x19d4ac["assemblyNodes"]["filter"]((_0x5a899f) =>
        _0x5a899f["memberConnectionIds"]?.["some"]((_0x26ad88) => _0x32c606["has"](_0x26ad88)),
      );
    if (
      _0x40ab["some"]((_0x2bb09e) =>
        _0x2bb09e["memberConnectionIds"]["some"]((_0x28a0cf) => !_0x32c606["has"](_0x28a0cf)),
      )
    )
      throw Error("独立成品之间共用装配节点，无法安全拆分参数");
    let _0x1003de = {
      ..._0x19d4ac,
      entities: _0x19d4ac["entities"]["filter"]((_0x1ee8dd) => _0x251bbb["has"](_0x1ee8dd["id"])),
      connections: _0x2dfd0c,
      assemblyNodes: _0x40ab,
    };
    xe(_0x1003de, { sourceHash: _0x5f34f7, sourceId: _0x47e172, recipes: _0x3e3cb8 });
    let _0x1a92fe = new Map(
      _0x1003de["entities"]["map"]((_0x9cb7ef) => [_0x9cb7ef["id"], _0x9cb7ef]),
    );
    _0x19d4ac["entities"] = _0x19d4ac["entities"]["map"](
      (_0x361c35) => _0x1a92fe["get"](_0x361c35["id"]) || _0x361c35,
    );
  }
  return (Lt(_0x19d4ac), _0xfc18aa(), _0x22f3c9(_0x19d4ac), _0x19d4ac);
}
function Lt(_0x42760a) {
  for (let { id: _0x4ede91, spec: _0x2b759f } of _0x42760a["__sourceGeometryOldLocks"] || []) {
    let _0x67a6c6 =
      _0x42760a["entities"]["find"]((_0x3d51c8) => _0x3d51c8["id"] === _0x4ede91)?.[
        "productSpec"
      ] ||
      _0x42760a["entities"]["find"](
        (_0x1e8a23) =>
          _0x1e8a23["productId"] ===
            _0x42760a["entities"]["find"]((_0x38aff9) => _0x38aff9["id"] === _0x4ede91)?.[
              "productId"
            ] && _0x1e8a23["productSpec"],
      )?.["productSpec"];
    if (
      !_0x67a6c6 ||
      _0x67a6c6["kind"] !== oe ||
      Q["some"](
        (_0x138c10) =>
          JSON["stringify"](_0x67a6c6["axes"][_0x138c10]["currentGaps"]) !==
          JSON["stringify"](_0x2b759f["axes"][_0x138c10]["currentGaps"]),
      )
    )
      throw Error("原成品锁定净跨与新增散件无法无损合并");
    _0x67a6c6["lockedGaps"] = structuredClone(_0x2b759f["lockedGaps"]);
  }
  delete _0x42760a["__sourceGeometryOldLocks"];
}
function it(_0x390470) {
  if (_0x390470?.["kind"] !== oe) return [];
  let _0x559062 = [
    {
      name: "width",
      label: "外长",
      value: W(_0x390470["width"]),
      min: 0x64,
      max: 0x2ee0,
      step: 0.5,
    },
    {
      name: "depth",
      label: "外宽",
      value: W(_0x390470["depth"]),
      min: 0x64,
      max: 0x2ee0,
      step: 0.5,
    },
    {
      name: "height",
      label: "外高",
      value: W(_0x390470["height"]),
      min: 0x64,
      max: 0x2ee0,
      step: 0.5,
    },
  ];
  for (let [_0x3a06c9, _0x23346d, _0x18644e] of [
    ["x", "x", "内格宽"],
    ["y", "y", "内格深"],
    ["z", "z", "层间净高"],
  ])
    _0x390470["axes"][_0x3a06c9]["currentGaps"]["forEach"]((_0xf01a93, _0x23376c) => {
      _0xf01a93 > 0xa &&
        _0x390470["axes"][_0x3a06c9]["currentGaps"]["length"] > 0x1 &&
        _0x559062["push"]({
          name: _0x23346d + "Gap" + _0x23376c,
          label: _0x18644e + "\x20" + (_0x23376c + 0x1),
          value: W(_0xf01a93),
          min: 0x1,
          max: 0x2ee0,
          step: 0.5,
        });
    });
  return _0x559062;
}
function st(_0x1f93bd, _0x43619a, _0xdfea38) {
  let _0x2315ad = _0x43619a?.["mount"];
  if (
    _0x2315ad?.["version"] !== 0x2 ||
    _0x2315ad["leafCount"] !== 0x1 ||
    _0x2315ad["bottomDatum"] ||
    !_0x413d61(_0x1f93bd, _0x43619a)["installed"]
  )
    throw Error("请选择一扇绑定完整四边门洞的高柜门");
  let _0x15602e = H(_0x2315ad["axes"]["u"]),
    _0x331599 = Q["findIndex"](
      (_0x4c6515, _0x223893) => Math["abs"](_0x15602e["getComponent"](_0x223893)) > 0.99999,
    );
  if (_0x331599 < 0x0 || _0x331599 === 0x2 || _0x2315ad["axes"]["v"][0x2] < 0.99999)
    throw Error("柜体须沿水平坐标轴布置");
  let [_0x497733, _0x50cfb6, _0x361c07, _0x1f265d] = _0x2315ad["openingOuter"],
    [_0x4667ed, _0x46f622] = _0x2315ad["openingInner"],
    _0x503dd2 = _0x1f93bd["entities"]
      ["filter"](
        (_0x152f3c) =>
          !_0x152f3c["hidden"] &&
          _0x1f93bd["definitions"][_0x152f3c["componentId"]]?.["kind"] === "profile",
      )
      ["map"]((_0x19361b) => {
        let { box: _0x214115, axis: _0x2ce20e } = $e(
            _0x19361b,
            _0x1f93bd["definitions"][_0x19361b["componentId"]],
          ),
          _0x42acb1 = [_0x214115["min"]["dot"](_0x15602e), _0x214115["max"]["dot"](_0x15602e)][
            "sort"
          ]((_0x2d6082, _0x3d13b2) => _0x2d6082 - _0x3d13b2);
        return {
          entity: _0x19361b,
          box: _0x214115,
          direction: _0x2ce20e,
          min: _0x42acb1[0x0],
          max: _0x42acb1[0x1],
        };
      }),
    _0x5a491a = (_0x47583c, _0x2bca2d) => Math["abs"](_0x47583c - _0x2bca2d) < 0.02,
    _0x1b8726 = (_0x1bc2c4) =>
      _0x1bc2c4["min"] >= _0x497733 - 0.02 &&
      _0x1bc2c4["max"] <= _0x50cfb6 + 0.02 &&
      _0x1bc2c4["box"]["min"]["z"] >= _0x361c07 - 0.02 &&
      _0x1bc2c4["box"]["max"]["z"] <= _0x1f265d + 0.02,
    _0xc247e = _0x503dd2["filter"](
      (_0x4ef25a) =>
        _0x4ef25a["direction"] === 0x2 &&
        ((_0x5a491a(_0x4ef25a["min"], _0x497733) && _0x5a491a(_0x4ef25a["max"], _0x4667ed)) ||
          (_0x5a491a(_0x4ef25a["max"], _0x50cfb6) && _0x5a491a(_0x4ef25a["min"], _0x46f622))) &&
        _0x5a491a(_0x4ef25a["box"]["min"]["z"], _0x361c07) &&
        _0x4ef25a["box"]["max"]["z"] >= _0x1f265d - 0.02,
    );
  if (
    _0xc247e["length"] !== 0x4 ||
    _0xc247e["filter"]((_0x4707ee) => _0x5a491a(_0x4707ee["box"]["max"]["z"], _0x1f265d))[
      "length"
    ] < 0x2
  )
    throw Error("此柜门围住的是一个门洞，未找到同底且支撑整列的四根立柱");
  let _0x30ab9e = 0x1 - _0x331599,
    _0x3d0d7d = new _0x3c0b0e["Box3"]();
  for (let _0x57f7cd of _0xc247e) _0x3d0d7d["union"](_0x57f7cd["box"]);
  let _0x358b85 = ({ box: _0x22c10a }) =>
      _0x22c10a["min"]["getComponent"](_0x30ab9e) >=
        _0x3d0d7d["min"]["getComponent"](_0x30ab9e) - 0.02 &&
      _0x22c10a["max"]["getComponent"](_0x30ab9e) <=
        _0x3d0d7d["max"]["getComponent"](_0x30ab9e) + 0.02,
    _0x1753e0 = _0x503dd2["filter"](
      (_0x26f43c) =>
        _0x26f43c["direction"] === _0x331599 &&
        _0x1b8726(_0x26f43c) &&
        _0x358b85(_0x26f43c) &&
        _0x26f43c["max"] > _0x4667ed + 0.02 &&
        _0x26f43c["min"] < _0x46f622 - 0.02,
    ),
    _0x4678ef = _0x1753e0["map"](({ box: _0x40b16a }) => [
      _0x40b16a["min"]["z"],
      _0x40b16a["max"]["z"],
    ]),
    _0x104f10 = _0x503dd2["filter"](
      (_0x207381) =>
        _0x1b8726(_0x207381) &&
        _0x358b85(_0x207381) &&
        _0x207381["direction"] === _0x30ab9e &&
        _0x4678ef["some"](
          ([_0x51e835, _0x25af95]) =>
            _0x5a491a(_0x207381["box"]["min"]["z"], _0x51e835) &&
            _0x5a491a(_0x207381["box"]["max"]["z"], _0x25af95),
        ),
    ),
    _0x1f2c41 = new Set(
      [..._0x1753e0, ..._0x104f10, ..._0xc247e]["map"]((_0x2a8791) => _0x2a8791["entity"]["id"]),
    );
  if (!_0x2315ad["profileIds"]["every"]((_0x30eb0) => _0x1f2c41["has"](_0x30eb0)))
    throw Error("未找到与门洞共用的柜列边框");
  let _0x5fea9a = _0x1f93bd["entities"]
      ["filter"]((_0x6818d0) => rt(_0x6818d0, _0x1f93bd) === "board")
      ["map"]((_0x3441e7) => nt(_0x1f93bd, _0x3441e7, _0xdfea38)),
    _0x2aca41 = (_0x366317) =>
      _0x366317["boardSurface"]["frame"]["references"]["map"]((_0x3cbaef) => _0x3cbaef["id"]),
    _0x43084e = _0x5fea9a["filter"]((_0x43a780) =>
      _0x2aca41(_0x43a780)["every"]((_0x534751) => _0x1f2c41["has"](_0x534751)),
    ),
    _0x919974 = new Set(_0x43084e["map"]((_0x20d6b2) => _0x20d6b2["id"])),
    _0x522e54 = new Set(
      _0x5fea9a["filter"]((_0x2dd666) => !_0x919974["has"](_0x2dd666["id"]))["flatMap"](_0x2aca41),
    );
  for (let _0x54f706 of _0x1f93bd["entities"]["filter"](
    (_0x1fdc14) =>
      _0x1fdc14["id"] !== _0x43619a["id"] &&
      _0x1f93bd["definitions"][_0x1fdc14["componentId"]]?.["doorSpec"],
  ))
    for (let _0x306b36 of _0x54f706["mount"]?.["profileIds"] || []) _0x522e54["add"](_0x306b36);
  let _0x1d8952 = _0x503dd2["filter"](
      (_0x54f117) =>
        !_0x1f2c41["has"](_0x54f117["entity"]["id"]) && _0x54f117["direction"] === _0x331599,
    ),
    _0x492c7f = (_0x319cdc, _0x47fad9) =>
      _0x5a491a(_0x319cdc["max"], _0x47fad9["min"]) ||
      _0x5a491a(_0x319cdc["min"], _0x47fad9["max"]);
  for (let _0x469557 of _0xc247e)
    _0x1d8952["some"]((_0x572db0) => _0x492c7f(_0x572db0, _0x469557)) &&
      _0x522e54["add"](_0x469557["entity"]["id"]);
  for (let _0x7fd9f3 of _0x104f10)
    _0x1d8952["some"](
      (_0x8ee436) =>
        _0x492c7f(_0x8ee436, _0x7fd9f3) &&
        _0x5a491a(_0x8ee436["box"]["min"]["z"], _0x7fd9f3["box"]["min"]["z"]) &&
        _0x5a491a(_0x8ee436["box"]["max"]["z"], _0x7fd9f3["box"]["max"]["z"]),
    ) && _0x522e54["add"](_0x7fd9f3["entity"]["id"]);
  let _0x11ee51 = _0xc247e["filter"]((_0x26cde1) => _0x522e54["has"](_0x26cde1["entity"]["id"])),
    _0x1177f2 = _0x11ee51["length"]
      ? Math["min"](..._0x11ee51["map"]((_0x5e5dae) => _0x5e5dae["box"]["max"]["z"] - _0x361c07))
      : 0x2ee0;
  return {
    height: W(_0x1f265d - _0x361c07),
    limit: W(_0x1177f2),
    bottom: _0x361c07,
    band: Bt(_0x361c07, _0x1f265d, _0x4678ef),
    profiles: _0x503dd2,
    parts: [..._0x1753e0, ..._0x104f10, ..._0xc247e],
    rightBoards: _0x43084e,
    shared: _0x522e54,
  };
}
function _t(_0x3aa38b, _0x1c5a8f, _0x1066ec) {
  let _0x42fd84 = _0x3aa38b["document"]["read"](),
    _0x2fc646 = _0x3aa38b["viewport"]["app"]["connectionRecipes"];
  if (
    _0x42fd84["entities"]["find"](
      (_0x38fa97) =>
        _0x38fa97["productId"] === _0x1c5a8f["productId"] &&
        _0x38fa97["productSpec"]?.["kind"] === oe,
    )?.["productSpec"]?.["lockedGaps"]?.["length"]
  )
    throw Error("此柜体有锁定净尺寸，请先在整体尺寸面板解除锁定再调整单列高度");
  let _0x3e47b8 = st(_0x42fd84, _0x1c5a8f, _0x2fc646);
  if (
    !Number["isFinite"](_0x1066ec) ||
    _0x1066ec < 0x64 ||
    _0x1066ec > _0x3e47b8["limit"] + 0.001 ||
    Math["abs"](_0x1066ec - K(_0x1066ec)) > 0.001
  )
    throw Error(
      "柜列高度须在\x20100–" + _0x3e47b8["limit"] + "\x20mm\x20内，以\x200.5\x20mm\x20递增",
    );
  if (Math["abs"](_0x1066ec - _0x3e47b8["height"]) < 0.001) return;
  let _0x315fcf = Ht(_0x3e47b8["band"], _0x1066ec, {}, "z"),
    _0x25342f = new Set(_0x3e47b8["parts"]["map"]((_0x1f1174) => _0x1f1174["entity"]["id"])),
    _0x1654d9 = _0x3e47b8["profiles"]["filter"](
      (_0x4008e7) =>
        !_0x25342f["has"](_0x4008e7["entity"]["id"]) ||
        _0x3e47b8["shared"]["has"](_0x4008e7["entity"]["id"]),
    ),
    _0xdc0d90 = (_0x3610df, _0x459824) =>
      ["x", "y"]["every"](
        (_0x18bf5b) =>
          Math["min"](_0x3610df["max"][_0x18bf5b], _0x459824["max"][_0x18bf5b]) -
            Math["max"](_0x3610df["min"][_0x18bf5b], _0x459824["min"][_0x18bf5b]) >
          0.15,
      ),
    _0x2eeef9 = _0x3e47b8["band"]["segments"];
  for (let _0x2e7d2a = 0x1; _0x2e7d2a < _0x2eeef9["length"] - 0x1; _0x2e7d2a++) {
    let _0x172768 = _0x2eeef9[_0x2e7d2a];
    if (
      _0x172768["kind"] !== "fixed" ||
      _0x2eeef9[_0x2e7d2a - 0x1]["kind"] !== "gap" ||
      _0x2eeef9[_0x2e7d2a + 0x1]["kind"] !== "gap"
    )
      continue;
    let _0x4fab9a = ge(_0x3e47b8["band"], _0x315fcf, _0x172768["from"]),
      _0x55bf51 = _0x172768["to"] - _0x172768["from"],
      _0x4fbfd9 = _0x3e47b8["parts"]["filter"](
        (_0x2b7daa) =>
          _0x2b7daa["direction"] !== 0x2 &&
          Math["abs"](_0x2b7daa["box"]["min"]["z"] - _0x172768["from"]) < 0.02,
      ),
      _0x303670 = _0x1654d9["filter"](
        (_0x15711a) =>
          _0x15711a["direction"] !== 0x2 &&
          _0x4fbfd9["some"]((_0x4752ac) => _0xdc0d90(_0x4752ac["box"], _0x15711a["box"])),
      ),
      _0x1ca0f3 = (_0x899518) =>
        _0x303670["every"](
          (_0x421710) =>
            Math["min"](_0x899518 + _0x55bf51, _0x421710["box"]["max"]["z"]) -
              Math["max"](_0x899518, _0x421710["box"]["min"]["z"]) <
              0.15 ||
            (Math["abs"](_0x899518 - _0x421710["box"]["min"]["z"]) < 0.01 &&
              Math["abs"](_0x899518 + _0x55bf51 - _0x421710["box"]["max"]["z"]) < 0.01 &&
              _0x4fbfd9["some"](
                (_0x5c7f6b) =>
                  _0x5c7f6b["entity"]["id"] === _0x421710["entity"]["id"] ||
                  _0x5c7f6b["entity"]["columnBeamSourceId"] === _0x421710["entity"]["id"],
              )),
        );
    if (_0x1ca0f3(_0x4fab9a)) continue;
    let _0x29fa58 = _0x2eeef9[_0x2e7d2a - 0x1]["index"],
      _0x18390c = _0x2eeef9[_0x2e7d2a + 0x1]["index"],
      _0x5b9b3d = _0x303670["flatMap"]((_0x4da4ce) => [
        K(_0x4da4ce["box"]["min"]["z"] - _0x55bf51 - _0x4fab9a),
        K(_0x4da4ce["box"]["max"]["z"] - _0x4fab9a),
      ])
        ["sort"]((_0x4dd938, _0x17821c) => Math["abs"](_0x4dd938) - Math["abs"](_0x17821c))
        ["find"](
          (_0x4ccb8f) =>
            _0x315fcf[_0x29fa58] + _0x4ccb8f > 0x1 &&
            _0x315fcf[_0x18390c] - _0x4ccb8f > 0x1 &&
            _0x1ca0f3(_0x4fab9a + _0x4ccb8f),
        );
    _0x5b9b3d !== void 0x0 &&
      ((_0x315fcf[_0x29fa58] += _0x5b9b3d), (_0x315fcf[_0x18390c] -= _0x5b9b3d));
  }
  let _0x22cf0a = (_0x4b840d) =>
    H([_0x4b840d[0x0], _0x4b840d[0x1], W(ge(_0x3e47b8["band"], _0x315fcf, _0x4b840d[0x2]))]);
  (_0x3aa38b["document"]["transact"](
    "调整柜门所在柜列高度",
    (_0x6f70e2) => {
      let _0x13c394 = new Map(
          _0x6f70e2["entities"]["map"]((_0x7d112d) => [_0x7d112d["id"], _0x7d112d]),
        ),
        _0x11bab4 = new Map(),
        _0x2c4037 = new Set(),
        _0x568669 = _0x3e47b8["parts"]["flatMap"](
          ({ entity: _0x175156, box: _0x50f417, direction: _0x9f31a3 }) => {
            if (_0x9f31a3 === 0x2 && _0x3e47b8["shared"]["has"](_0x175156["id"])) return [];
            let _0x55159b =
                _0x22cf0a([0x0, 0x0, _0x50f417["min"]["z"]])["z"] - _0x50f417["min"]["z"],
              _0x23104b = _0x9f31a3 === 0x2 ? 0x0 : _0x55159b,
              _0x3688c5 = {
                ..._0x175156,
                position: _0x175156["position"]["map"]((_0x5c7ced, _0x2b700e) =>
                  _0x2b700e === 0x2 ? W(_0x5c7ced + _0x23104b) : _0x5c7ced,
                ),
              };
            if (_0x9f31a3 === 0x2) {
              let _0x40de39 =
                _0x22cf0a([0x0, 0x0, _0x50f417["max"]["z"]])["z"] -
                _0x22cf0a([0x0, 0x0, _0x50f417["min"]["z"]])["z"];
              (me(_0x175156, [0x0, 0x0, _0x175156["length"]])["z"] < _0x175156["position"][0x2] &&
                (_0x3688c5["position"][0x2] = W(
                  _0x175156["position"][0x2] + _0x40de39 - _0x175156["length"],
                )),
                (_0x3688c5["length"] = K(_0x40de39)));
            }
            return Math["abs"](_0x23104b) > 0.001 || _0x3688c5["length"] !== _0x175156["length"]
              ? [{ entity: _0x175156, next: _0x3688c5, direction: _0x9f31a3 }]
              : [];
          },
        ),
        _0x354709 = new Set(_0x568669["map"]((_0x16ba4c) => _0x16ba4c["entity"]["id"])),
        _0x18eab8 = _0x3e47b8["profiles"]["filter"](
          ({ entity: _0x41ae24 }) =>
            !_0x354709["has"](_0x41ae24["id"]) || _0x3e47b8["shared"]["has"](_0x41ae24["id"]),
        ),
        _0x33f3ff = (_0x22f80f, _0x5e07f1) =>
          _0x22f80f["min"]["distanceTo"](_0x5e07f1["min"]) < 0.01 &&
          _0x22f80f["max"]["distanceTo"](_0x5e07f1["max"]) < 0.01;
      for (let { entity: _0x481748, next: _0x5e211c, direction: _0x34ada9 } of _0x568669) {
        if (_0x481748["locked"]) throw Error(_0x481748["name"] + "\x20已锁定");
        if (
          _0x481748["manualMachining"]?.["length"] ||
          _0x6f70e2["connections"]["some"]((_0x5c5099) =>
            [
              _0x5c5099["srcEntityId"],
              _0x5c5099["dstEntityId"],
              ...(_0x5c5099["profileIds"] || []),
              ...(_0x5c5099["connectorEntityIds"] || []),
              ...(_0x5c5099["machining"] || [])["map"]((_0xadad97) => _0xadad97["ownerEntityId"]),
            ]["includes"](_0x481748["id"]),
          )
        )
          throw Error(_0x481748["name"] + "\x20带有连接或加工记录，需先核对新孔位");
        let { box: _0x1b2177 } = $e(_0x5e211c, _0x6f70e2["definitions"][_0x5e211c["componentId"]]),
          _0x40cd45 = _0x18eab8["find"](
            (_0x512b4b) =>
              _0x34ada9 !== 0x2 &&
              _0x512b4b["entity"]["componentId"] === _0x481748["componentId"] &&
              _0x33f3ff(_0x512b4b["box"], _0x1b2177),
          ),
          _0x421a04 = _0x3e47b8["shared"]["has"](_0x481748["id"]),
          _0x4b8e7f = _0x481748["id"];
        if (_0x40cd45 && (_0x421a04 || _0x481748["columnBeamSourceId"]))
          ((_0x4b8e7f = _0x40cd45["entity"]["id"]),
            _0x421a04 ||
              ((_0x6f70e2["entities"] = _0x6f70e2["entities"]["filter"](
                (_0x15af80) => _0x15af80["id"] !== _0x481748["id"],
              )),
              _0x13c394["delete"](_0x481748["id"])));
        else {
          let _0x267144 = _0x18eab8["find"]((_0x34c80a) => {
            let _0xb83555 = _0x1b2177["clone"]()
              ["intersect"](_0x34c80a["box"])
              ["getSize"](new _0x3c0b0e["Vector3"]());
            return Math["min"](..._0xb83555["toArray"]()) > 0.15;
          });
          if (_0x267144)
            throw Error(
              "距底\x20" +
                K(_0x1b2177["min"]["z"] - _0x3e47b8["bottom"]) +
                "\x20mm\x20的型材与距底\x20" +
                K(_0x267144["box"]["min"]["z"] - _0x3e47b8["bottom"]) +
                "\x20mm\x20的邻列型材相交，请调整目标高度",
            );
          if (_0x421a04) {
            _0x4b8e7f = crypto["randomUUID"]();
            let _0x4f39db = { ..._0x5e211c, id: _0x4b8e7f, columnBeamSourceId: _0x481748["id"] };
            (delete _0x4f39db["partNumber"],
              delete _0x4f39db["productSpec"],
              _0x6f70e2["entities"]["push"](_0x4f39db),
              _0x13c394["set"](_0x4b8e7f, _0x4f39db));
          } else Object["assign"](_0x13c394["get"](_0x4b8e7f), _0x5e211c);
          _0x18eab8["push"]({
            entity: _0x13c394["get"](_0x4b8e7f),
            box: _0x1b2177,
            direction: _0x34ada9,
          });
        }
        (_0x2c4037["add"](_0x481748["id"]),
          _0x4b8e7f !== _0x481748["id"] && _0x11bab4["set"](_0x481748["id"], _0x4b8e7f));
      }
      let _0xd555a7 = (_0x1285bb) => _0x11bab4["get"](_0x1285bb) || _0x1285bb;
      for (let _0x853e19 of _0x3e47b8["rightBoards"]) {
        if (_0x853e19["locked"]) throw Error(_0x853e19["name"] + "\x20已锁定");
        let _0x2e31e9 = structuredClone(_0x853e19["boardSurface"]["frame"]);
        ((_0x2e31e9["profileIds"] = _0x2e31e9["profileIds"]["map"](_0xd555a7)),
          (_0x2e31e9["references"] = _0x2e31e9["references"]["map"]((_0x563c66) => ({
            ..._0x563c66,
            id: _0xd555a7(_0x563c66["id"]),
          }))),
          _0x2e31e9["edgeProfileIds"] &&
            (_0x2e31e9["edgeProfileIds"] = _0x2e31e9["edgeProfileIds"]["map"]((_0x129636) =>
              _0x129636["map"](_0xd555a7),
            )),
          jt(
            _0x6f70e2,
            { ..._0x853e19, boardSurface: { ..._0x853e19["boardSurface"], frame: _0x2e31e9 } },
            _0x22cf0a,
            _0x13c394,
            _0x2fc646,
          ));
      }
      let _0x302a02 = _0x1c5a8f["mount"]["profileIds"]["map"](_0xd555a7),
        _0x70dba = {
          ..._0x1c5a8f["mount"],
          profileIds: _0x302a02,
          apertureId: [..._0x302a02]["sort"]()["join"]("|"),
        };
      if (
        (qt(_0x6f70e2, _0x42fd84, [{ ..._0x1c5a8f, mount: _0x70dba }], _0x22cf0a, _0x13c394),
        !_0x413d61(_0x6f70e2, _0x13c394["get"](_0x1c5a8f["id"]))["installed"])
      )
        throw Error("门扇无法保持原有门洞绑定");
      for (let _0xf2a123 of _0x42fd84["entities"])
        if (
          !(
            _0xf2a123["id"] === _0x1c5a8f["id"] ||
            _0x6f70e2["definitions"][_0xf2a123["componentId"]]?.["kind"] === "profile"
          ) &&
          _0xf2a123["mount"]?.["leftRailId"] &&
          [_0xf2a123["mount"]["leftRailId"], _0xf2a123["mount"]["rightRailId"]]["some"](
            (_0x21b8e9) => _0x2c4037["has"](_0x21b8e9) && !_0x3e47b8["shared"]["has"](_0x21b8e9),
          )
        )
          throw Error("此列还有已安装抽屉，请先确认抽屉和滑轨的位置");
      let _0x1d9e3e = _0x13c394["get"](
        _0x42fd84["entities"]["find"](
          (_0x11e7f9) =>
            _0x11e7f9["productId"] === _0x1c5a8f["productId"] && _0x11e7f9["productSpec"],
        )?.["id"],
      );
      if (_0x1d9e3e?.["productSpec"]?.["kind"] === oe) {
        let {
          sourceHash: _0x3c534b,
          sourceId: _0x1d7953,
          instanceId: _0x4aab73,
          connectionIds: _0x4559db,
          nodeIds: _0x219908,
        } = _0x1d9e3e["productSpec"];
        delete _0x1d9e3e["productSpec"];
        let _0x32a0ec = {
          ..._0x6f70e2,
          entities: _0x6f70e2["entities"]["filter"](
            (_0x2368f2) => _0x2368f2["productId"] === _0x4aab73,
          ),
          connections: _0x6f70e2["connections"]["filter"]((_0x463ce6) =>
            _0x4559db["includes"](_0x463ce6["id"]),
          ),
          assemblyNodes: _0x6f70e2["assemblyNodes"]["filter"]((_0x5be3ce) =>
            _0x219908["includes"](_0x5be3ce["id"]),
          ),
        };
        for (let _0x4ca999 of _0x32a0ec["entities"]) delete _0x4ca999["productId"];
        xe(_0x32a0ec, { sourceHash: _0x3c534b, sourceId: _0x1d7953, recipes: _0x2fc646 });
        let _0xea0d24 = new Map(
          _0x32a0ec["entities"]["map"]((_0x1e9246) => [_0x1e9246["id"], _0x1e9246]),
        );
        _0x6f70e2["entities"] = _0x6f70e2["entities"]["map"](
          (_0x437089) => _0xea0d24["get"](_0x437089["id"]) || _0x437089,
        );
      }
    },
    { reconcile: !0x1 },
  ),
    _0x3aa38b["document"]["select"]([_0x1c5a8f["id"]]),
    _0x3aa38b["view"]["fit"]());
}
function at(_0x4797e9, _0x2924bc, _0x39c704) {
  let _0x3c02bc = _0x4797e9["document"]["read"](),
    { spec: _0x5dbf48, delta: _0x338df0 } = _0x35ac9e(_0x3c02bc, _0x2924bc, oe),
    _0x4d5e24 = _0x5dbf48["translation"]["map"](
      (_0x2de4e2, _0x383239) => _0x2de4e2 + _0x338df0[_0x383239],
    ),
    _0x5bcc55 = {
      x: Number(_0x39c704["width"]),
      y: Number(_0x39c704["depth"]),
      z: Number(_0x39c704["height"]),
    },
    _0x3a50fb = _0x4797e9["viewport"]["app"]["connectionRecipes"],
    _0x498945 = new Map(
      _0x3c02bc["connections"]
        ["filter"]((_0x8d375b) => _0x5dbf48["connectionIds"]["includes"](_0x8d375b["id"]))
        ["map"]((_0x3c81ef) => [_0x3c81ef["id"], _0x4e3c6d(_0x3c02bc, _0x3c81ef, _0x3a50fb)]),
    );
  if (
    Object["values"](_0x5bcc55)["some"](
      (_0x5e6f6b) =>
        !Number["isFinite"](_0x5e6f6b) ||
        _0x5e6f6b <= 0x0 ||
        _0x5e6f6b > 0x2ee0 ||
        Math["abs"](_0x5e6f6b * 0x2 - Math["round"](_0x5e6f6b * 0x2)) > 0.001,
    )
  )
    throw Error("外包尺寸须为有效的\x200.5\x20mm\x20倍数");
  let _0x1cf44c =
    _0x39c704["locks"] === void 0x0 ? _0x5dbf48["lockedGaps"] || [] : _0x39c704["locks"];
  if (
    !Array["isArray"](_0x1cf44c) ||
    _0x1cf44c["some"](
      (_0x6adf65) =>
        !_0x6adf65 ||
        !Q["includes"](_0x6adf65["axis"]) ||
        (_0x6adf65["gapIndex"] === void 0x0 &&
          !(
            Number["isFinite"](Number(_0x6adf65["from"])) &&
            Number["isFinite"](Number(_0x6adf65["to"]))
          )) ||
        (_0x6adf65["gapIndex"] !== void 0x0 && !Number["isInteger"](_0x6adf65["gapIndex"])) ||
        (_0x6adf65["value"] !== void 0x0 &&
          (!Number["isFinite"](Number(_0x6adf65["value"])) ||
            Number(_0x6adf65["value"]) <= 0x1 ||
            Math["abs"](
              Number(_0x6adf65["value"]) * 0x2 - Math["round"](Number(_0x6adf65["value"]) * 0x2),
            ) > 0.001)),
    )
  )
    throw Error("锁定的净跨参数无效");
  let _0x175702 = _0x1cf44c["map"]((_0x533143) =>
      _0x533143["from"] === void 0x0 || _0x39c704["locks"] === void 0x0
        ? _0x533143
        : {
            ..._0x533143,
            from: Number(_0x533143["from"]) - _0x4d5e24[Q["indexOf"](_0x533143["axis"])],
            to: Number(_0x533143["to"]) - _0x4d5e24[Q["indexOf"](_0x533143["axis"])],
          },
    ),
    _0x5488e4 = Object["fromEntries"](
      Q["map"]((_0x1ff778) => [
        _0x1ff778,
        Ht(_0x5dbf48["axes"][_0x1ff778], _0x5bcc55[_0x1ff778], _0x39c704, _0x1ff778, _0x175702),
      ]),
    ),
    _0x75de6c = po(_0x5dbf48, _0x5488e4, _0x4d5e24),
    _0x7c777c = _0x5dbf48["baselineEntities"],
    _0x4c3bc1 = _0x5dbf48["baselineConnections"],
    _0x3d3c5c = { ..._0x3c02bc, entities: Object["values"](_0x7c777c) },
    _0x3dad00 = new Map(
      _0x3d3c5c["entities"]["map"]((_0x132f21) => [_0x132f21["id"], rt(_0x132f21, _0x3c02bc)]),
    ),
    _0x3f328a = Q["map"]((_0x461caf) => {
      let _0x3434f8 = _0x5dbf48["axes"][_0x461caf],
        _0xfda0ab = _0x3434f8["min"],
        _0x1511ba = _0x3434f8["segments"]["map"]((_0x3bef74, _0x39b1ba) => {
          let _0x242edc = _0xfda0ab;
          return (
            (_0xfda0ab +=
              _0x3bef74["kind"] === "gap"
                ? _0x3434f8["currentGaps"][_0x3bef74["index"]]
                : _0x3bef74["to"] - _0x3bef74["from"]),
            { from: _0x242edc, to: _0xfda0ab, kind: "gap", index: _0x39b1ba }
          );
        });
      return {
        min: _0x3434f8["min"],
        max: _0xfda0ab,
        segments: _0x1511ba,
        gaps: _0x3434f8["segments"]["map"]((_0x4f484d) => _0x4f484d["to"] - _0x4f484d["from"]),
      };
    }),
    _0x4c054a = (_0x599eb9, _0x3e9ab2) =>
      new _0x3c0b0e["Vector3"](
        ..._0x599eb9["map"]((_0xaf484d, _0x29ba8f) => {
          let _0x40507f = Q[_0x29ba8f],
            _0x5a617c = _0x3e9ab2 && _0x29ba8f === 0x0 ? _0x5dbf48["boardOffsetX"] : 0x0,
            _0xbf194 = _0xaf484d - _0x4d5e24[_0x29ba8f] - _0x5a617c,
            _0x172899 = _0x3f328a[_0x29ba8f];
          return W(
            ge(
              _0x5dbf48["axes"][_0x40507f],
              _0x5488e4[_0x40507f],
              ge(_0x172899, _0x172899["gaps"], _0xbf194),
            ) +
              _0x4d5e24[_0x29ba8f] +
              _0x5a617c,
          );
        }),
      ),
    _0x4f507f = [];
  (_0x4797e9["document"]["transact"](
    "调整成品外包与内部分格尺寸",
    (_0xc8079c) => {
      let _0x407357 = new Map(
        _0xc8079c["entities"]["map"]((_0x552f26) => [_0x552f26["id"], _0x552f26]),
      );
      for (let _0x2f4b9e of _0x5dbf48["memberIds"]) {
        let _0x5b6de9 = _0x407357["get"](_0x2f4b9e),
          _0xdcf167 = _0x7c777c[_0x2f4b9e];
        if (!_0x5b6de9 || !_0xdcf167) throw Error("成品构件已缺失");
        let _0x4aac3b = _0x3dad00["get"](_0x2f4b9e);
        if (_0x4aac3b === "profile") {
          let _0x3c1c86 = _0x75de6c(_0xdcf167["position"]),
            _0x56ea9f = new _0x3c0b0e["Vector3"](0x0, 0x0, 0x1)
              ["applyQuaternion"](te(_0xdcf167["quaternion"]))
              ["normalize"](),
            _0x1e0320 = _0x75de6c(me(_0xdcf167, [0x0, 0x0, _0xdcf167["length"]])["toArray"]()),
            _0x54a48d = _0x1e0320["clone"]()["sub"](_0x3c1c86),
            _0x2a6575 = _0x54a48d["dot"](_0x56ea9f);
          if (
            _0x2a6575 <= 0x1 ||
            _0x54a48d["clone"]()["addScaledVector"](_0x56ea9f, -_0x2a6575)["length"]() > 0.001
          )
            throw Error("型材站位变换偏离原有正交轴");
          let _0x3d494b = _0xc8079c["definitions"][_0x5b6de9["componentId"]]["maxLength"];
          if (_0x3d494b && K(_0x2a6575) > _0x3d494b)
            throw Error(_0x5b6de9["name"] + "\x20超过型材最大长度");
          ((_0x5b6de9["position"] = _0x3c1c86["toArray"]()), (_0x5b6de9["length"] = K(_0x2a6575)));
          for (let _0x36d590 of _0x5b6de9["manualMachining"] || []) {
            let _0x55ff6e = _0xdcf167["manualMachining"]?.["find"](
              (_0x44c56d) => _0x44c56d["id"] === _0x36d590["id"],
            );
            Number["isFinite"](_0x55ff6e?.["z"]) &&
              (_0x36d590["z"] = K(
                _e(_0x5b6de9, _0x75de6c(me(_0xdcf167, [0x0, 0x0, _0x55ff6e["z"]])["toArray"]()))[
                  "z"
                ],
              ));
          }
        } else {
          if (_0x4aac3b === "rigid-part")
            _0x5b6de9["position"] = _0x75de6c(_0xdcf167["position"])["toArray"]();
          else {
            if (_0x4aac3b === "panel") {
              let _0x3e45b1 = _0x75de6c(_0xdcf167["position"]),
                _0xe6810f = {
                  position: _0x3e45b1["toArray"](),
                  quaternion: _0xdcf167["quaternion"],
                },
                _0xa9ae99 = (_0x518d67, _0x3ff971) => {
                  let _0x5c2a70 = _e(_0xe6810f, _0x75de6c(me(_0xdcf167, _0x518d67)["toArray"]()));
                  if (
                    Q["some"](
                      (_0x3895f3, _0x2cbb96) =>
                        Math["abs"](
                          _0x5c2a70["getComponent"](_0x2cbb96) -
                            (_0x2cbb96 === _0x3ff971 ? _0x5c2a70["getComponent"](_0x3ff971) : 0x0),
                        ) > 0.001,
                    )
                  )
                    throw Error(
                      (_0xdcf167["name"] || _0xdcf167["id"]) +
                        "\x20的面板不沿正交骨架，无法保持板厚",
                    );
                  return K(_0x5c2a70["getComponent"](_0x3ff971));
                },
                _0x2ab187 = _0xa9ae99([_0xdcf167["size"][0x0], 0x0, 0x0], 0x0),
                _0xfc6d80 = _0xa9ae99([0x0, _0xdcf167["size"][0x1], 0x0], 0x1);
              if (_0x2ab187 <= 0x0 || _0xfc6d80 <= 0x0)
                throw Error((_0xdcf167["name"] || _0xdcf167["id"]) + "\x20的面板尺寸已无效");
              ((_0x5b6de9["position"] = _0x3e45b1["toArray"]()),
                (_0x5b6de9["size"] = [_0x2ab187, _0xfc6d80, _0xdcf167["size"][0x2]]));
            } else {
              if (_0x4aac3b === "face") {
                let _0xb0f6ae = _0x75de6c(_0xdcf167["position"], !0x0),
                  _0x4a5e27 = {
                    position: _0xb0f6ae["toArray"](),
                    quaternion: _0xdcf167["quaternion"],
                  },
                  _0x4bacf3 = (_0xbb9cc5) =>
                    _0xbb9cc5["map"]((_0x25cfe6) => {
                      let _0x5466e6 = me(_0xdcf167, [..._0x25cfe6, 0x0]),
                        _0x1e8adc = _e(_0x4a5e27, _0x75de6c(_0x5466e6["toArray"](), !0x0));
                      if (Math["abs"](_0x1e8adc["z"]) > 0.001)
                        throw Error("板面厚度方向被错误拉伸");
                      return [W(_0x1e8adc["x"]), W(_0x1e8adc["y"])];
                    });
                ((_0x5b6de9["position"] = _0xb0f6ae["toArray"]()["map"](K)),
                  (_0x5b6de9["polygon"] = _0x4bacf3(_0xdcf167["polygon"])),
                  (_0x5b6de9["holes"] = (_0xdcf167["holes"] || [])["map"](_0x4bacf3)),
                  (_0x5b6de9["depth"] = _0xdcf167["depth"]));
                let _0x160767 = _0x11b59d(_0x5b6de9);
                if (_0x160767) {
                  for (let _0x40b59e = 0x0; _0x40b59e < 0x3; _0x40b59e++)
                    Math["abs"](_0x160767[_0x40b59e] - K(_0x160767[_0x40b59e])) > 0.000001 &&
                      _0xbf8472(_0x5b6de9, _0x40b59e, K(_0x160767[_0x40b59e]));
                }
                if ((_0x39bbb2(_0x5b6de9["polygon"], _0x5b6de9["holes"]), _0xdcf167["pegboard"])) {
                  let _0x4f28a3 = _0x5b6de9["polygon"]["map"]((_0x508b64) => _0x508b64[0x0]),
                    _0x31b8db = _0x5b6de9["polygon"]["map"]((_0x2111c7) => _0x2111c7[0x1]);
                  _0x5b6de9["pegboard"] = _0x10ef94({
                    ..._0xdcf167["pegboard"],
                    width: W(Math["max"](..._0x4f28a3) - Math["min"](..._0x4f28a3)),
                    height: W(Math["max"](..._0x31b8db) - Math["min"](..._0x31b8db)),
                  });
                }
              }
            }
          }
        }
      }
      for (let _0x12aa18 of _0x3d3c5c["entities"]["filter"](
        (_0x251087) => _0x3dad00["get"](_0x251087["id"]) === "board",
      ))
        jt(_0xc8079c, _0x12aa18, _0x75de6c, _0x407357, _0x3a50fb);
      for (let _0x534736 of _0x3d3c5c["entities"]["filter"](
        (_0x5516e7) => _0x3dad00["get"](_0x5516e7["id"]) === "drawer",
      )) {
        let _0x457d95 = _0x407357["get"](_0x534736["id"]),
          _0x1941e4 = _0x3d3c5c["definitions"][_0x534736["componentId"]]?.["drawerSpec"]?.["kind"];
        if (
          (Object["assign"](
            _0x457d95,
            fo(_0xc8079c, _0x3d3c5c, _0x534736, _0x5dbf48["memberIds"], _0x4f507f, _0x75de6c),
          ),
          _0x1941e4 === "aluminum-acrylic")
        ) {
          let _0x1ad367 = _0x46f284(_0xc8079c, _0x457d95);
          if (!_0x1ad367["installed"])
            throw Error(_0x457d95["name"] + "\x20无法保持滑轨安装：" + _0x1ad367["reason"]);
        }
        for (let _0x3956b2 of _0xc8079c["entities"]["filter"](
          (_0x4cfe69) => _0x4cfe69["drawerHandleMount"]?.["drawerId"] === _0x534736["id"],
        )) {
          let _0x3f4ae9 =
              _0xc8079c["definitions"][_0x457d95["componentId"]]?.["meshData"]?.["parts"] || [],
            _0x11d8a6 =
              _0x1941e4 === "wood"
                ? _0x3f4ae9["filter"]((_0x6e6812) => _0x6e6812["role"] === "cover")
                : _0x3f4ae9["filter"](
                    (_0x2d87cf) =>
                      _0x2d87cf["drawerStage"] === "drawer" &&
                      (_0x2d87cf["role"] === "front-frame" ||
                        _0x2d87cf["role"] === "front-infill" ||
                        _0x2d87cf["role"] === "reference-profile"),
                  );
          if (!_0x11d8a6["length"]) continue;
          let _0x77a7f4 = 0x1 / 0x0,
            _0x16f427 = -0x1 / 0x0,
            _0xeedd37 = 0x1 / 0x0,
            _0x20595c = 0x1 / 0x0,
            _0x152508 = -0x1 / 0x0;
          for (let _0x7ee3a of _0x11d8a6)
            for (
              let _0x25fef0 = 0x0;
              _0x25fef0 < (_0x7ee3a["positions"] || [])["length"];
              _0x25fef0 += 0x3
            ) {
              let _0x47e33c = _0x7ee3a["positions"][_0x25fef0],
                _0x1846da = _0x7ee3a["positions"][_0x25fef0 + 0x1],
                _0x160b71 = _0x7ee3a["positions"][_0x25fef0 + 0x2];
              (_0x47e33c < _0x77a7f4 && (_0x77a7f4 = _0x47e33c),
                _0x47e33c > _0x16f427 && (_0x16f427 = _0x47e33c),
                _0x1846da < _0xeedd37 && (_0xeedd37 = _0x1846da),
                _0x160b71 < _0x20595c && (_0x20595c = _0x160b71),
                _0x160b71 > _0x152508 && (_0x152508 = _0x160b71));
            }
          if (Number["isFinite"](_0x77a7f4)) {
            let _0x41b436 = _0x3956b2["drawerHandleMount"],
              _0x15060d = new _0x3c0b0e["Vector3"](
                (_0x77a7f4 + _0x16f427) / 0x2 + (_0x41b436["horizontalOffsetMm"] || 0x0),
                _0xeedd37,
                _0x152508 -
                  (_0x41b436["topOffsetMm"] ??
                    (_0x1941e4 === "wood" ? (_0x152508 - _0x20595c) / 0x2 : 0xa)),
              );
            ((_0x3956b2["position"] = _0x15060d["applyQuaternion"](te(_0x457d95["quaternion"]))
              ["add"](H(_0x457d95["position"]))
              ["toArray"]()
              ["map"](W)),
              (_0x3956b2["quaternion"] = [..._0x457d95["quaternion"]]));
          }
        }
      }
      qt(
        _0xc8079c,
        _0x3d3c5c,
        _0x3d3c5c["entities"]["filter"](
          (_0x5a0ddd) => _0x3dad00["get"](_0x5a0ddd["id"]) === "door",
        ),
        _0x75de6c,
        _0x407357,
      );
      for (let _0x1adf7e of _0xc8079c["entities"]["filter"](
        (_0x3ef852) => _0x3ef852["type"] === "dimension",
      ))
        _0x1adf7e["endpoints"] = _0x1adf7e["endpoints"]["map"]((_0x196615) => {
          let _0x71f526 = _0x407357["get"](_0x196615["ref"]?.["entityId"]);
          if (
            !_0x71f526 ||
            !_0x3dad00["has"](_0x71f526["id"]) ||
            !["profile", "face", "board", "panel"]["includes"](_0x3dad00["get"](_0x71f526["id"]))
          )
            return _0x196615;
          let _0x55bc9e = _0x4965f7(_0x196615, _0x3c02bc);
          if (_0x55bc9e["broken"]) return _0x196615;
          let _0xa34969 = _0x4c054a(
            _0x55bc9e["point"]["toArray"](),
            _0x3dad00["get"](_0x71f526["id"]) === "face",
          );
          return {
            ..._0x196615,
            point: _0xa34969["toArray"](),
            ref: {
              ..._0x196615["ref"],
              local: _0x1417b8(_0x71f526, _0xc8079c, _0xa34969)["toArray"](),
            },
          };
        });
      for (let _0x1d1373 of _0xc8079c["connections"]["filter"]((_0x369c7a) =>
        _0x5dbf48["connectionIds"]["includes"](_0x369c7a["id"]),
      )) {
        let _0x2d6216 = _0x4c3bc1[_0x1d1373["id"]];
        if (!_0x2d6216) throw Error("连接加工基线缺失");
        _0x1d1373["machining"] = _0x2d6216["machining"]["map"]((_0x4d7fcf) => {
          if (!_0x4d7fcf["localOrigin"]) return structuredClone(_0x4d7fcf);
          let _0x1a0b88 = _0x7c777c[_0x4d7fcf["ownerEntityId"]],
            _0x54b640 = _0x407357["get"](_0x4d7fcf["ownerEntityId"]),
            _0xafb11c = me(_0x1a0b88, _0x4d7fcf["localOrigin"]),
            _0x234de9 = _0x75de6c(_0xafb11c["toArray"]()),
            _0x5b8e07 = _e(_0x54b640, _0x234de9);
          return { ...structuredClone(_0x4d7fcf), localOrigin: _0x5b8e07["toArray"]()["map"](W) };
        });
      }
      let _0x28f1f2 = _0x407357["get"](_0x5dbf48["memberIds"][0x0]),
        _0x39b86d = structuredClone(_0x5dbf48);
      ((_0x39b86d["width"] = _0x5bcc55["x"]),
        (_0x39b86d["depth"] = _0x5bcc55["y"]),
        (_0x39b86d["height"] = _0x5bcc55["z"]),
        (_0x39b86d["translation"] = _0x4d5e24),
        (_0x39b86d["resizeNotes"] = _0x4f507f),
        (_0x39b86d["lockedGaps"] = _0x175702["map"]((_0x2a59b7) => {
          if (_0x2a59b7["gapIndex"] !== void 0x0)
            return {
              axis: _0x2a59b7["axis"],
              gapIndex: _0x2a59b7["gapIndex"],
              value: _0x5488e4[_0x2a59b7["axis"]][_0x2a59b7["gapIndex"]],
            };
          let _0x5dc038 = Q["indexOf"](_0x2a59b7["axis"]),
            _0x103ca0 = (_0x339d09) =>
              ge(
                _0x5dbf48["axes"][_0x2a59b7["axis"]],
                _0x5488e4[_0x2a59b7["axis"]],
                ge(_0x3f328a[_0x5dc038], _0x3f328a[_0x5dc038]["gaps"], _0x339d09),
              );
          return {
            axis: _0x2a59b7["axis"],
            from: _0x103ca0(_0x2a59b7["from"]),
            to: _0x103ca0(_0x2a59b7["to"]),
            value: Number(_0x2a59b7["value"] ?? _0x2a59b7["to"] - _0x2a59b7["from"]),
          };
        })));
      for (let _0x194784 of Q) _0x39b86d["axes"][_0x194784]["currentGaps"] = _0x5488e4[_0x194784];
      ((_0x28f1f2["productSpec"] = _0x39b86d), Gt(_0x39b86d, _0xc8079c));
      for (let _0x118f8f of _0xc8079c["connections"]["filter"]((_0x50f910) =>
        _0x39b86d["connectionIds"]["includes"](_0x50f910["id"]),
      )) {
        let _0x2c0a83 = _0x4e3c6d(
          _0xc8079c,
          _0x118f8f,
          _0x4797e9["viewport"]["app"]["connectionRecipes"],
        );
        if (
          _0x498945["get"](_0x118f8f["id"])?.["state"] === "valid" &&
          _0x2c0a83["state"] !== "valid"
        )
          throw Error("原本有效的连接在新尺寸下失配：" + _0x2c0a83["reason"]);
      }
    },
    { reconcile: !0x1 },
  ),
    _0x4797e9["document"]["select"]([_0x5dbf48["memberIds"][0x0]]),
    _0x4797e9["view"]["fit"]());
}
function ct(_0xdcb0bc, _0x2ceea2, _0xe2b629) {
  if (!Array["isArray"](_0x2ceea2) || !_0x2ceea2["length"]) throw Error("请框选完整柜体");
  let _0x309b37 = new Set(_0x2ceea2),
    _0x34795b = _0xdcb0bc["entities"]["filter"]((_0x356637) => _0x356637["type"] !== "dimension"),
    _0x1d1ae8 = new Map(_0x34795b["map"]((_0x103d7b) => [_0x103d7b["id"], _0x103d7b])),
    _0x581afb = (_0xc83c12) =>
      [
        _0xc83c12["srcEntityId"],
        _0xc83c12["dstEntityId"],
        _0xc83c12["hostEntityId"],
        _0xc83c12["postEntityId"],
        ...(_0xc83c12["profileIds"] || []),
        ...(_0xc83c12["connectorEntityIds"] || []),
        ...(_0xc83c12["machining"] || [])["map"]((_0xceb55) => _0xceb55["ownerEntityId"]),
        ...(_0xc83c12["hardware"] || [])["map"]((_0xaea3c1) => _0xaea3c1["entityId"]),
      ]["filter"]((_0x718b78) => _0x718b78 && _0x1d1ae8["has"](_0x718b78));
  for (let _0xdb0b02 of _0xdcb0bc["connections"]) {
    let _0x2b1ec4 = _0x581afb(_0xdb0b02);
    if (_0x2b1ec4["some"]((_0x5afd33) => _0x309b37["has"](_0x5afd33))) {
      for (let _0x38092e of _0x2b1ec4)
        _0x1d1ae8["get"](_0x38092e)?.["hidden"] && _0x309b37["add"](_0x38092e);
    }
  }
  let _0x1aca53 = _0xdcb0bc["entities"]["find"](
    (_0xf59709) =>
      _0xf59709["productSpec"]?.["kind"] === oe &&
      _0x34795b["some"](
        (_0x747098) =>
          _0x309b37["has"](_0x747098["id"]) && _0x747098["productId"] === _0xf59709["productId"],
      ),
  );
  if (_0x1aca53) {
    for (let _0x33cd91 of _0x1aca53["productSpec"]["memberIds"])
      _0x1d1ae8["get"](_0x33cd91)?.["hidden"] && _0x309b37["add"](_0x33cd91);
  }
  let _0x35e2b4 = _0x34795b["filter"]((_0x52003d) => _0x309b37["has"](_0x52003d["id"]));
  if (
    _0xdcb0bc["connections"]["some"](
      (_0x45f51d) =>
        _0x581afb(_0x45f51d)["some"]((_0x580a04) => _0x309b37["has"](_0x580a04)) &&
        _0x581afb(_0x45f51d)["some"]((_0x2ba1e8) => !_0x309b37["has"](_0x2ba1e8)),
    ) ||
    _0xdcb0bc["entities"]["some"](
      (_0x33b12d) =>
        !_0x309b37["has"](_0x33b12d["id"]) &&
        _0x33b12d["mount"]?.["profileIds"]?.["some"]((_0x55c50b) => _0x309b37["has"](_0x55c50b)),
    )
  )
    throw Error("框选范围遗漏了连接、门洞或加工记录所依赖的构件");
  let _0x26f5f1 = structuredClone(_0xdcb0bc),
    _0x34ad14,
    _0x2333f9,
    _0x174049 = [0x0, 0x0, 0x0],
    _0x8c0c29 = _0x1aca53
      ? _0x1aca53["productSpec"]["memberIds"]["filter"]((_0x1e9131) => _0x1d1ae8["has"](_0x1e9131))
      : [];
  if (
    _0x1aca53 &&
    _0x8c0c29["length"] === _0x1aca53["productSpec"]["memberIds"]["length"] &&
    _0x35e2b4["length"] === _0x1aca53["productSpec"]["memberIds"]["length"] &&
    _0x35e2b4["every"]((_0xd986b) =>
      _0x1aca53["productSpec"]["memberIds"]["includes"](_0xd986b["id"]),
    )
  ) {
    ((_0x34ad14 = _0x1aca53["productSpec"]), (_0x2333f9 = _0x1aca53["id"]));
    let _0x2b52a4 = _0x35ac9e(_0xdcb0bc, _0x1aca53, oe);
    _0x174049 = _0x34ad14["translation"]["map"](
      (_0x342cb4, _0x57f286) => _0x342cb4 + _0x2b52a4["delta"][_0x57f286],
    );
  } else {
    if (_0x1aca53 && !_0x8c0c29["every"]((_0x461244) => _0x309b37["has"](_0x461244)))
      throw Error("请框选此成品的全部构件");
    let _0x1191c5 = _0x35e2b4["find"](
        (_0x477510) => _0x477510["productSpec"]?.["kind"] === "basic-profile-frame",
      )?.["productSpec"],
      _0x53cd6c = _0x1191c5
        ? _0x1191c5["memberIds"]["filter"]((_0x46a1df) => _0x1d1ae8["has"](_0x46a1df))
        : [];
    if (
      !_0x1aca53 &&
      (_0x35e2b4["some"](
        (_0x377aa9) =>
          (_0x377aa9["productSpec"] &&
            _0x377aa9["productSpec"]["kind"] !== "basic-profile-frame") ||
          (_0x377aa9["productId"] && _0x377aa9["productId"] !== _0x1191c5?.["instanceId"]),
      ) ||
        (_0x1191c5 && !_0x53cd6c["every"]((_0x24d931) => _0x309b37["has"](_0x24d931))))
    )
      throw Error("请框选完整的基础型材框架及附加柜体构件");
    let _0x22c3b1 = _0xdcb0bc["connections"]["filter"]((_0x43c05e) =>
      _0x581afb(_0x43c05e)["some"]((_0x1255bc) => _0x309b37["has"](_0x1255bc)),
    );
    if (
      _0x22c3b1["some"]((_0x36a85f) =>
        _0x581afb(_0x36a85f)["some"]((_0x253216) => !_0x309b37["has"](_0x253216)),
      )
    )
      throw Error("框选范围遗漏了连接或加工记录所依赖的构件");
    let _0x15d85d = new Set(_0x22c3b1["map"]((_0x20410e) => _0x20410e["id"])),
      _0x6e0100 = (_0xdcb0bc["assemblyNodes"] || [])["filter"]((_0x4d1f6c) =>
        _0x4d1f6c["memberConnectionIds"]?.["some"]((_0x2c250f) => _0x15d85d["has"](_0x2c250f)),
      );
    if (
      _0x6e0100["some"](
        (_0x2b392b) =>
          _0x2b392b["memberConnectionIds"]["some"]((_0x34f725) => !_0x15d85d["has"](_0x34f725)) ||
          _0x2b392b["profileIds"]?.["some"]((_0x199645) => !_0x309b37["has"](_0x199645)),
      )
    )
      throw Error("框选范围遗漏了装配节点所依赖的构件");
    let _0x2d01a0 = {
      ..._0x26f5f1,
      entities: _0x26f5f1["entities"]["filter"]((_0x578dac) => _0x309b37["has"](_0x578dac["id"])),
      connections: _0x22c3b1,
      assemblyNodes: _0x6e0100,
    };
    if (_0x1191c5 || _0x1aca53) {
      for (let _0x79e42 of _0x2d01a0["entities"])
        (_0x1191c5 &&
          _0x79e42["productId"] === _0x1191c5["instanceId"] &&
          delete _0x79e42["productId"],
          _0x1191c5 &&
            _0x79e42["productSpec"]?.["kind"] === "basic-profile-frame" &&
            delete _0x79e42["productSpec"],
          _0x1aca53 &&
            _0x79e42["productId"] === _0x1aca53["productId"] &&
            delete _0x79e42["productId"],
          _0x1aca53 && _0x79e42["productSpec"]?.["kind"] === oe && delete _0x79e42["productSpec"]);
    }
    if (((_0x34ad14 = xe(_0x2d01a0, { recipes: _0xe2b629 })), !_0x34ad14))
      throw Error("当前构件不能建立整体尺寸参数");
    let _0x541582 = new Map(
      _0x2d01a0["entities"]["map"]((_0x11ebac) => [_0x11ebac["id"], _0x11ebac]),
    );
    ((_0x26f5f1["entities"] = _0x26f5f1["entities"]["map"](
      (_0x4442fe) => _0x541582["get"](_0x4442fe["id"]) || _0x4442fe,
    )),
      (_0x2333f9 = _0x34ad14["memberIds"][0x0]),
      _0x35ac9e(
        _0x26f5f1,
        _0x26f5f1["entities"]["find"]((_0x25ccf6) => _0x25ccf6["id"] === _0x2333f9),
        oe,
      ));
  }
  return {
    state: _0x26f5f1,
    spec: _0x34ad14,
    fields: it(_0x34ad14),
    anchorId: _0x2333f9,
    openings: Vt(_0x26f5f1, _0x34ad14["memberIds"]),
    translation: _0x174049,
  };
}
function Vt(_0x5975fb, _0x16035f) {
  let _0x2fc043 = new Set(_0x16035f),
    _0x58f9d6 = {
      ..._0x5975fb,
      entities: _0x5975fb["entities"]["filter"]((_0x597f62) => _0x2fc043["has"](_0x597f62["id"])),
    },
    _0x2d0f76 = new _0x3c0b0e["Box3"]();
  for (let _0x1232a8 of _0x58f9d6["entities"])
    _0x5975fb["definitions"][_0x1232a8["componentId"]]?.["kind"] === "profile" &&
      _0x2d0f76["union"]($e(_0x1232a8, _0x5975fb["definitions"][_0x1232a8["componentId"]])["box"]);
  let _0x3563b8 = _0x2d0f76["getCenter"](new _0x3c0b0e["Vector3"]()),
    _0x2a3c68 = _0x2d0f76["getSize"](new _0x3c0b0e["Vector3"]())["length"]() + 0x2710,
    _0x56f813 = new Map();
  for (let _0x10b328 of [
    [0x1, 0x0, 0x0],
    [-0x1, 0x0, 0x0],
    [0x0, 0x1, 0x0],
    [0x0, -0x1, 0x0],
  ]) {
    let _0xe5b17c = _0x3563b8["clone"]()["addScaledVector"](H(_0x10b328), _0x2a3c68)["toArray"]();
    for (let _0x55592e of _0x108f89(_0x58f9d6, { cameraPosition: _0xe5b17c }))
      _0x56f813["set"](
        _0x55592e["id"] +
          ":" +
          _0x55592e["axes"]["n"]["map"]((_0x16a110) => Math["round"](_0x16a110))["join"](","),
        _0x55592e,
      );
  }
  return [..._0x56f813["values"]()]["flatMap"]((_0x570723, _0x111d31) => {
    let _0x42ed8a = Q["find"](
      (_0x3aaa21) =>
        _0x3aaa21 !== "z" && Math["abs"](_0x570723["axes"]["u"][Q["indexOf"](_0x3aaa21)]) > 0.99999,
    );
    if (!_0x42ed8a) return [];
    let _0x50fcab = _0x570723["axes"]["u"][Q["indexOf"](_0x42ed8a)],
      [_0x36b15e, _0x33fa26] = [
        _0x570723["inner"][0x0] * _0x50fcab,
        _0x570723["inner"][0x1] * _0x50fcab,
      ]["sort"]((_0x1741bb, _0x2eb3d1) => _0x1741bb - _0x2eb3d1),
      _0x29e4e2 = {
        openingId: _0x570723["id"],
        profileIds: _0x570723["profileIds"],
        center: _0x570723["center"],
        normal: _0x570723["axes"]["n"],
      },
      _0x33b204 =
        _0x570723["id"] +
        ":" +
        _0x570723["axes"]["n"]["map"]((_0x22af4d) => Math["round"](_0x22af4d))["join"](",");
    return [
      {
        ..._0x29e4e2,
        key: _0x33b204 + ":width",
        axis: _0x42ed8a,
        from: _0x36b15e,
        to: _0x33fa26,
        value: W(_0x33fa26 - _0x36b15e),
        label: "开口\x20" + (_0x111d31 + 0x1) + "\x20净宽",
      },
      {
        ..._0x29e4e2,
        key: _0x33b204 + ":height",
        axis: "z",
        from: _0x570723["inner"][0x2],
        to: _0x570723["inner"][0x3],
        value: _0x570723["openingHeight"],
        label: "开口\x20" + (_0x111d31 + 0x1) + "\x20净高",
      },
    ];
  });
}
function Ve(_0x4e9106, _0x57ecf9, _0x200a99, _0x36d230) {
  let _0x256318 = ct(_0x4e9106, _0x57ecf9, _0x36d230),
    _0x4348a2 = _0x256318["state"],
    _0x3d821b = _0x4348a2["entities"]["find"](
      (_0x5cd913) => _0x5cd913["id"] === _0x256318["anchorId"],
    );
  (at(
    {
      document: {
        read: () => _0x4348a2,
        transact: (_0x45c8e8, _0x205ed8) => _0x205ed8(_0x4348a2),
        select: () => {},
      },
      viewport: { app: { connectionRecipes: _0x36d230 } },
      view: { fit: () => {} },
    },
    _0x3d821b,
    _0x200a99,
  ),
    _0x22f3c9(_0x4348a2),
    _0x2c06b0(_0x4348a2),
    _0x14c806(_0x4348a2));
  let _0x3b2308 = _0x4348a2["entities"]["find"](
    (_0x38562c) => _0x38562c["id"] === _0x256318["anchorId"],
  )["productSpec"];
  return {
    state: _0x4348a2,
    spec: _0x3b2308,
    openings: Vt(_0x4348a2, _0x3b2308["memberIds"]),
    notes: _0x3b2308["resizeNotes"] || [],
    translation: _0x3b2308["translation"],
  };
}
var bo = (_0x54d3ca) =>
    [..._0x54d3ca]
      ["map"]((_0x35847b) => _0x35847b["toString"](0x10)["padStart"](0x2, "0"))
      ["join"](""),
  Ut = async (_0x8f125b) =>
    bo(new Uint8Array(await crypto["subtle"]["digest"]("SHA-256", _0x8f125b))),
  lt = (_0x16305b) => {
    if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/["test"](_0x16305b))
      throw Error("当前视口未生成有效\x20PNG");
    return Uint8Array["from"](atob(_0x16305b["slice"](0x16)), (_0x363af0) =>
      _0x363af0["charCodeAt"](0x0),
    );
  },
  Jt = (_0x53bf39) => {
    let _0x5c67ef = "";
    for (let _0x289406 = 0x0; _0x289406 < _0x53bf39["length"]; _0x289406 += 0x2000)
      _0x5c67ef += String["fromCharCode"](..._0x53bf39["subarray"](_0x289406, _0x289406 + 0x2000));
    return "data:image/png;base64," + btoa(_0x5c67ef);
  },
  ue = new Map(),
  dt = Promise["resolve"]();
async function wo(_0x2864a3) {
  let _0x1cef8e = await window["desktop"]["catalogThumbnail"](_0x2864a3["id"]);
  if (
    !_0x1cef8e?.["bytes"] ||
    !["image/png", "image/jpeg", "image/webp"]["includes"](_0x1cef8e["mimeType"])
  )
    throw Error("商品缩略图不可用");
  let _0x463118 = await createImageBitmap(
    new Blob([_0x1cef8e["bytes"]], { type: _0x1cef8e["mimeType"] }),
  );
  try {
    let _0x472f5a = Math["min"](0x1, 0x4b0 / Math["max"](_0x463118["width"], _0x463118["height"])),
      _0x15d010 = document["createElement"]("canvas");
    return (
      (_0x15d010["width"] = Math["max"](0x1, Math["round"](_0x463118["width"] * _0x472f5a))),
      (_0x15d010["height"] = Math["max"](0x1, Math["round"](_0x463118["height"] * _0x472f5a))),
      _0x15d010["getContext"]("2d")["drawImage"](
        _0x463118,
        0x0,
        0x0,
        _0x15d010["width"],
        _0x15d010["height"],
      ),
      _0x15d010["toDataURL"]("image/png")
    );
  } finally {
    _0x463118["close"]();
  }
}
var xo = (_0xf7efc6) =>
  String(_0xf7efc6 || "未命名成品")
    ["replace"](/[\\/:*?"<>|\x00-\x1f]/g, "_")
    ["replace"](/[. ]+$/g, "")
    ["slice"](0x0, 0x40) || "未命名成品";
async function yo(_0x3bba16, _0x4c2517) {
  if (!_0x4c2517?.["id"] || !_0x4c2517["sha256"] || !window["desktop"]?.["catalogPreview"])
    throw Error("成品预览不可用");
  let _0x1541bb = await window["desktop"]["catalogPreview"](_0x4c2517["id"]);
  if (_0x1541bb?.["sha256"] !== _0x4c2517["sha256"] || !(_0x1541bb["bytes"] instanceof Uint8Array))
    throw Error("成品预览与当前目录版本不符，请刷新目录");
  let _0x2db3af = await _0x3d291f(_0x1541bb["bytes"]),
    _0x163449 = new _0x4c57e3();
  _0x163449["load"](_0x2db3af);
  let _0x3262b7 = _0x163449["snapshot"]();
  for (let _0x5d23c1 of Object["values"](_0x3262b7["definitions"]))
    _0x5d23c1?.["meshData"] && _0x43dcfc(_0x5d23c1["meshData"]);
  return {
    src: await _0x33176c(_0x3262b7, _0x3bba16["viewport"]["app"], { width: 0x640, height: 0x3e8 }),
    sha256: _0x4c2517["sha256"],
    name: _0x1541bb["name"],
  };
}
function mt(_0x28c7a8, _0x38ca30) {
  let _0x5e8afd = _0x38ca30["id"] + ":" + _0x38ca30["sha256"];
  if (ue["has"](_0x5e8afd)) return ue["get"](_0x5e8afd);
  let _0x54a153 = dt["then"](async () => {
    let _0x5ba5d4 = await window["desktop"]["catalogPreviewImage"](_0x38ca30["id"]);
    return _0x5ba5d4?.["sha256"] === _0x38ca30["sha256"] && _0x5ba5d4["bytes"] instanceof Uint8Array
      ? { src: Jt(_0x5ba5d4["bytes"]), sha256: _0x38ca30["sha256"] }
      : _0x38ca30["hasThumbnail"]
        ? { src: await wo(_0x38ca30), sha256: _0x38ca30["sha256"] }
        : null;
  })["finally"](() => ue["delete"](_0x5e8afd));
  return (ue["set"](_0x5e8afd, _0x54a153), (dt = _0x54a153["catch"](() => {})), _0x54a153);
}
function Wt(_0x9ea782, _0x434440) {
  let _0x4a4c11 = _0x434440["id"] + ":" + _0x434440["sha256"] + ":full";
  if (ue["has"](_0x4a4c11)) return ue["get"](_0x4a4c11);
  let _0x536e1e = (async () => {
    let _0x4c6564 = await window["desktop"]["catalogPreviewImage"](_0x434440["id"]);
    if (_0x4c6564?.["sha256"] === _0x434440["sha256"] && _0x4c6564["bytes"] instanceof Uint8Array)
      return { src: Jt(_0x4c6564["bytes"]), sha256: _0x434440["sha256"] };
    let _0x3e622a = await yo(_0x9ea782, _0x434440);
    return (
      await window["desktop"]["catalogSavePreviewImage"](
        _0x434440["id"],
        _0x434440["sha256"],
        lt(_0x3e622a["src"]),
      ),
      _0x3e622a
    );
  })()["finally"](() => ue["delete"](_0x4a4c11));
  return (ue["set"](_0x4a4c11, _0x536e1e), (dt = _0x536e1e["catch"](() => {})), _0x536e1e);
}
async function Qt(_0x4159bc) {
  if (!(!window["desktop"]?.["catalogList"] || !window["desktop"]?.["catalogPreviewImage"]))
    try {
      let { items: _0x308904 = [] } = await window["desktop"]["catalogList"]({
        q: "",
        category: "",
      });
      for (let _0x306a73 of _0x308904["filter"]((_0x15f4e8) => _0x15f4e8["hasThumbnail"]))
        try {
          await mt({ viewport: { app: _0x4159bc } }, _0x306a73);
        } catch (_0x4257b4) {
          console["warn"]("成品预览后台准备失败：" + _0x4257b4["message"]);
        }
    } catch (_0x357b8a) {
      console["warn"]("本地成品库后台读取失败：" + _0x357b8a["message"]);
    }
}
async function Kt(_0x1dba09) {
  if (!window["desktop"]?.["exportBytes"]) throw Error("导出分享文件需要桌面工作台");
  let _0x592417 = _0x1dba09["viewport"]["app"],
    _0x14cf94 = _0x592417["doc"]["serialize"](),
    _0x1162d6 = xo(_0x592417["doc"]["state"]["name"]),
    _0xe23eff = await _0x89df4a(_0x14cf94),
    _0x38d4d3 = JSON["parse"](_0x14cf94),
    _0x25e163 = lt(await _0x33176c(_0x38d4d3, _0x592417, { width: 0x4b0, height: 0x2ee })),
    _0x415372 = {
      format: "yujing-local-product-share",
      version: 0x1,
      source: "当前工程（含未保存改动）",
      project: _0x1162d6 + ".YJL",
      thumbnail: _0x1162d6 + ".png",
      projectSha256: await Ut(_0xe23eff),
      thumbnailSha256: await Ut(_0x25e163),
    };
  if (_0x592417["doc"]["serialize"]() !== _0x14cf94)
    throw Error("工程在导出分享文件时发生变化，请重试");
  let _0x12b7ba = _0xa90705(
      {
        [_0x415372["project"]]: _0xe23eff,
        [_0x415372["thumbnail"]]: _0x25e163,
        "manifest.json": _0x3c022a(JSON["stringify"](_0x415372, null, 0x2)),
      },
      { level: 0x6 },
    ),
    _0x265f23 = await window["desktop"]["exportBytes"](_0x1162d6 + "-分享文件.zip", _0x12b7ba);
  return _0x265f23 ? "已导出本地分享文件；包含当前工程的未保存改动：" + _0x265f23 : "已取消导出";
}
async function vo(_0x348616, _0x245ead = _0x33176c) {
  let _0x17c6a5 = _0x348616["viewport"]["app"],
    _0x14d41d = _0x17c6a5["doc"]["serialize"](),
    _0x54f035 = Ne(JSON["parse"](_0x14d41d), _0x17c6a5["connectionRecipes"]),
    _0x573367 = new _0x4c57e3();
  _0x573367["load"](JSON["stringify"](_0x54f035));
  for (let _0x586f47 of Object["values"](_0x573367["state"]["definitions"]))
    _0x586f47?.["meshData"] && _0x43dcfc(_0x586f47["meshData"]);
  let _0x438d5b = lt(
    await _0x245ead(_0x573367["snapshot"](), _0x17c6a5, { width: 0x1e0, height: 0x12c }),
  );
  if (_0x17c6a5["doc"]["serialize"]() !== _0x14d41d)
    throw Error("工程在准备上传时发生变化，请重试");
  return _0x89df4a(_0x573367["serialize"](), { preview: _0x438d5b });
}
async function Xt(_0x1f8efa, _0x390fde, _0x41fa4a = _0x33176c) {
  let _0x129bbc = await vo(_0x1f8efa, _0x41fa4a);
  return window["desktop"]["catalogUpload"]({ ..._0x390fde, bytes: _0x129bbc });
}
var ut = [
    ["table", "双抽屉海洋板桌", "3030\x20桌架\x20·\x20双抽屉\x20·\x2018\x20mm\x20海洋板台面"],
    ["basic", "方形框架", "12\x20根独立型材\x20·\x20宽\x20/\x20深\x20/\x20高可调"],
  ],
  fe = (_0x890e0e) => _0x890e0e["id"] + ":" + _0x890e0e["sha256"];
function Yt(_0x4b3d79) {
  return new Promise((_0x18f606) => {
    let _0x785293 = "cloud",
      _0x2dd457 = [],
      _0x144fe8 = null,
      _0x582947 = "",
      _0x2b8a1c = "",
      _0xb57cd3 = 0x0,
      _0x1f6a14 = null,
      _0x476502 = !0x1,
      _0x11de5a = !0x1,
      _0x1bf97d = 0x0,
      _0x35372c = !0x1,
      _0x422b7d = [["", "全部"]],
      _0x16486c = new Map(),
      _0x13a7b3 = new Map(),
      _0x1dda9a = new Map(),
      _0x5293c7 = new Map(),
      _0x285335 = new Map(),
      _0x1231b3 = new Set(),
      _0x35eba3 = new Map(),
      _0x28d144 = _0x139447("div", { class: "product-catalog" }),
      _0x365c30 = _0x139447("div", { class: "product-catalog-filters" }),
      _0x460713 = _0x139447("input", {
        type: "search",
        placeholder: "搜索成品",
        "aria-label": "搜索成品",
        maxLength: 0x64,
      }),
      _0x2d64df = _0x139447("div", { class: "product-catalog-categories" }),
      _0x538fec = _0x139447("div", { class: "product-catalog-grid" }),
      _0x5c7ca4 = _0x139447("aside", { class: "product-catalog-detail" }),
      _0x33ff86 = _0x139447("div", { class: "product-catalog-body" }, _0x538fec, _0x5c7ca4),
      _0x56d65f = _0x139447("div", { class: "product-catalog-status", role: "status" }),
      _0x545ca0 = _0x4b3d79["ui"]["dialog"]("成品库", _0x28d144, { width: 0x528, modal: !0x1 });
    (_0x545ca0["classList"]["add"]("product-catalog-dialog"),
      (_0x545ca0["dataset"]["modal"] = "false"),
      (_0x545ca0["dataset"]["loading"] = "true"));
    let _0x121c30 = _0x545ca0["querySelector"]("header"),
      _0x393894 = _0x121c30["querySelector"](".window-actions"),
      _0x18f992 =
        _0x393894?.["querySelector"]("button:last-child") || _0x121c30["lastElementChild"],
      _0x292224 = _0x139447("button", {
        type: "button",
        class: "product-catalog-header-action",
        text: "本地模板",
        onclick: () => {
          ((_0x785293 = _0x785293 === "local" ? "cloud" : "local"),
            _0x26b092(),
            _0x785293 === "local" && _0x19ee24());
        },
      }),
      _0xdaf68e = _0x139447("button", {
        type: "button",
        class: "product-catalog-header-action",
        text: "导出分享文件",
        onclick: async () => {
          if (!_0x11de5a) {
            ((_0x11de5a = !0x0), (_0xdaf68e["disabled"] = !0x0));
            try {
              _0x4b3d79["ui"]["message"](await Kt(_0x4b3d79));
            } catch (_0x116b12) {
              _0x4b3d79["ui"]["message"](_0x116b12["message"], !0x0);
            } finally {
              ((_0x11de5a = !0x1), (_0xdaf68e["disabled"] = !0x1));
            }
          }
        },
      }),
      _0x5dd2fa = _0x139447("button", {
        type: "button",
        class: "product-catalog-header-action",
        text: "发布到本地成品库",
        onclick: () => void _0x3babc4(),
      });
    (_0x121c30["insertBefore"](_0x292224, _0x393894 || _0x18f992),
      _0x121c30["insertBefore"](_0xdaf68e, _0x393894 || _0x18f992),
      _0x121c30["insertBefore"](_0x5dd2fa, _0x393894 || _0x18f992),
      (_0x18f992["textContent"] = "×"),
      _0x18f992["setAttribute"]("aria-label", "关闭成品库"),
      (_0x18f992["title"] = "关闭成品库"));
    let _0x436261 = (_0x1c2ff4, _0x7a5953 = !0x1) => {
        ((_0x56d65f["textContent"] = _0x1c2ff4),
          _0x56d65f["classList"]["toggle"]("error", _0x7a5953));
      },
      _0x3babc4 = async () => {
        if (_0x11de5a) return;
        let _0x3dd2e7 = _0x139447("input", {
            type: "text",
            required: "",
            maxLength: 0x64,
            value: _0x4b3d79["viewport"]["app"]["doc"]["state"]["name"] || "",
          }),
          _0x199b99 = _0x139447("input", {
            type: "text",
            required: "",
            maxLength: 0x32,
            placeholder: "例如：工作台",
          }),
          _0x2c0669 = _0x139447("textarea", {
            rows: 0x3,
            maxLength: 0x1f4,
            placeholder: "简要说明结构和适用尺寸",
          }),
          _0x34e395 = _0x139447("button", { type: "submit", class: "primary", text: "确认发布" }),
          _0x51924b = _0x139447("p", {
            class: "product-catalog-upload-note",
            text: "发布前会验证工程并制作可修改尺寸的副本；当前工程不会切换。",
          }),
          _0x525f49 = _0x139447(
            "form",
            { class: "product-catalog-upload-form" },
            _0x139447("label", {}, _0x139447("span", { text: "成品名称" }), _0x3dd2e7),
            _0x139447("label", {}, _0x139447("span", { text: "分类" }), _0x199b99),
            _0x139447("label", {}, _0x139447("span", { text: "说明" }), _0x2c0669),
            _0x51924b,
            _0x139447(
              "div",
              { class: "dialog-buttons" },
              _0x139447("button", {
                type: "button",
                text: "取消",
                onclick: () => _0x3c2e5d["close"](),
              }),
              _0x34e395,
            ),
          ),
          _0x3c2e5d = _0x4b3d79["ui"]["dialog"]("发布到本地成品库", _0x525f49, {
            width: 0x208,
            modal: !0x1,
          });
        _0x525f49["addEventListener"]("submit", async (_0x270372) => {
          if ((_0x270372["preventDefault"](), !_0x11de5a)) {
            ((_0x11de5a = !0x0),
              (_0x34e395["disabled"] = !0x0),
              (_0x51924b["textContent"] = "正在检查并上传工程…"));
            try {
              let _0x19ad2b = await Xt(_0x4b3d79, {
                name: _0x3dd2e7["value"]["trim"](),
                category: _0x199b99["value"]["trim"](),
                description: _0x2c0669["value"]["trim"](),
              });
              if (!_0x19ad2b?.["ok"] || !_0x19ad2b["product"]?.["id"])
                throw Error("本地成品库未确认发布成功");
              (_0x3c2e5d["close"](),
                _0x436261(
                  "已发布：" + (_0x19ad2b["product"]["name"] || _0x3dd2e7["value"]["trim"]()),
                ),
                _0x4b3d79["ui"]["message"](
                  "已发布成品：" + (_0x19ad2b["product"]["name"] || _0x3dd2e7["value"]["trim"]()),
                ),
                (_0x2b8a1c = ""),
                (_0x582947 = ""),
                _0x785293 === "local" && (_0x785293 = "cloud"),
                _0x3a7eff());
            } catch (_0x417cc1) {
              ((_0x51924b["textContent"] = "发布失败：" + _0x417cc1["message"]),
                _0x436261(_0x51924b["textContent"], !0x0));
            } finally {
              ((_0x11de5a = !0x1), (_0x34e395["disabled"] = !0x1));
            }
          }
        });
      },
      _0x1eab7f = async (_0x330c00, _0x4c0dbf = !0x1) => {
        if (
          !_0x330c00 ||
          !window["desktop"]?.["catalogReviews"] ||
          _0x5293c7["get"](_0x330c00["id"])?.["loading"]
        )
          return;
        let _0x232192 = _0x5293c7["get"](_0x330c00["id"]) || { items: [] };
        (_0x5293c7["set"](_0x330c00["id"], { ..._0x232192, loading: !0x0, error: null }),
          _0x26b092());
        try {
          let _0x37aa8c = await window["desktop"]["catalogReviews"](
            _0x330c00["id"],
            _0x4c0dbf ? _0x232192["nextCursor"] : void 0x0,
          );
          if (_0x476502) return;
          (_0x5293c7["set"](_0x330c00["id"], {
            ..._0x37aa8c,
            items: _0x4c0dbf ? [..._0x232192["items"], ..._0x37aa8c["items"]] : _0x37aa8c["items"],
            loading: !0x1,
            error: null,
            myRating: _0x232192["myRating"] ?? null,
          }),
            _0x26b092());
        } catch (_0x204147) {
          if (_0x476502) return;
          (_0x5293c7["set"](_0x330c00["id"], {
            ..._0x232192,
            loading: !0x1,
            error: _0x204147["message"],
          }),
            _0x26b092());
        }
      },
      _0x4e2633 = async (_0x480241, _0x4c552c) => {
        try {
          let _0x4614ae = await window["desktop"]["catalogRate"](_0x480241["id"], _0x4c552c);
          if (!_0x4614ae?.["ok"]) throw Error("评分未被服务器确认");
          (_0x5293c7["set"](_0x480241["id"], {
            ..._0x5293c7["get"](_0x480241["id"]),
            myRating: _0x4c552c,
            ratingAverage: _0x4614ae["ratingAverage"],
            ratingCount: _0x4614ae["ratingCount"],
          }),
            _0x26b092());
        } catch (_0x5a0349) {
          (_0x436261("评分失败：" + _0x5a0349["message"], !0x0), _0x26b092());
        }
      },
      _0x483266 = async (_0x53fa8f, _0x4a335c) => {
        let _0x2d456b = _0x4a335c["value"]["trim"]();
        if (!(!_0x2d456b || _0x1231b3["has"](_0x53fa8f["id"]))) {
          (_0x1231b3["add"](_0x53fa8f["id"]), _0x26b092());
          try {
            let _0x3dd3d3 = await window["desktop"]["catalogComment"](_0x53fa8f["id"], _0x2d456b);
            if (!_0x3dd3d3?.["ok"] || !_0x3dd3d3["comment"]) throw Error("评论未被服务器确认");
            (_0x285335["get"](_0x53fa8f["id"]) === _0x4a335c["value"] &&
              _0x285335["delete"](_0x53fa8f["id"]),
              await _0x1eab7f(_0x53fa8f));
          } catch (_0x2e0251) {
            (_0x436261("评论失败：" + _0x2e0251["message"], !0x0), _0x26b092());
          } finally {
            (_0x1231b3["delete"](_0x53fa8f["id"]), _0x26b092());
          }
        }
      },
      _0x20051c = async (_0x262b57) => {
        if (!_0x262b57) return;
        let _0x50ab88 = fe(_0x262b57);
        if (!(_0x13a7b3["get"](_0x50ab88) === "loading" || _0x16486c["has"](_0x50ab88))) {
          (_0x13a7b3["set"](_0x50ab88, "loading"), _0x26b092());
          try {
            let _0x1599bf = await mt(_0x4b3d79, _0x262b57);
            if (_0x476502) return;
            (_0x1599bf?.["src"] &&
              _0x1dda9a["get"](_0x50ab88) !== "ready" &&
              _0x16486c["set"](_0x50ab88, _0x1599bf["src"]),
              _0x13a7b3["set"](_0x50ab88, _0x1599bf?.["src"] ? "ready" : "missing"),
              _0x1599bf?.["src"] && (_0x545ca0["dataset"]["preview"] = "ready"),
              _0x26b092());
          } catch (_0x4abf70) {
            if (_0x476502) return;
            (_0x13a7b3["set"](_0x50ab88, "error"),
              _0x436261("商品预览暂不可用：" + _0x4abf70["message"], !0x0),
              _0x26b092());
          }
        }
      },
      _0x2875b7 = async (_0x1ebce8) => {
        if (!(_0x11de5a || !_0x1ebce8)) {
          ((_0x11de5a = !0x0), _0x26b092(), _0x436261("正在下载并准备插入当前工程…"));
          try {
            if (!window["desktop"]?.["catalogPreview"]) throw Error("当前版本不支持插入本地成品");
            let _0x2f69fc = await window["desktop"]["catalogPreview"](_0x1ebce8["id"]),
              _0x1ad235 =
                _0x2f69fc?.["bytes"] instanceof Uint8Array
                  ? _0x2f69fc["bytes"]
                  : ArrayBuffer["isView"](_0x2f69fc?.["bytes"])
                    ? new Uint8Array(
                        _0x2f69fc["bytes"]["buffer"],
                        _0x2f69fc["bytes"]["byteOffset"],
                        _0x2f69fc["bytes"]["byteLength"],
                      )
                    : _0x2f69fc?.["bytes"] instanceof ArrayBuffer
                      ? new Uint8Array(_0x2f69fc["bytes"])
                      : null;
            if (_0x2f69fc?.["sha256"] !== _0x1ebce8["sha256"] || !_0x1ad235)
              throw Error("成品文件校验未通过，请刷新目录后重试");
            let _0x1b41dc = await _0x3d291f(_0x1ad235),
              _0x1d56ac = new _0x4c57e3();
            _0x1d56ac["load"](_0x1b41dc);
            let _0xa53bbb = _0x1d56ac["state"]["entities"]
              ["filter"]((_0x510068) => !_0x510068["hidden"])
              ["map"]((_0x553813) => _0x553813["id"]);
            if (!_0xa53bbb["length"]) throw Error("该成品工程没有可插入的模型");
            let _0x22688e = _0x1a23a5(_0x1d56ac["state"], _0xa53bbb);
            (_0x4b3d79["viewport"]["app"]["input"]["activate"]("paste", { clipboard: _0x22688e }),
              _0x545ca0["open"] && _0x545ca0["close"](),
              _0x4b3d79["ui"]["message"](
                "已加载「" + _0x1ebce8["name"] + "」：在画布单击即可放入当前工程，Esc\x20取消",
              ));
          } catch (_0x18448e) {
            let _0x2d366b = _0x18448e?.["message"] || "成品插入失败";
            (_0x476502 || _0x436261(_0x2d366b, !0x0),
              _0x4b3d79["ui"]["message"]("插入成品失败：" + _0x2d366b, !0x0));
          } finally {
            ((_0x11de5a = !0x1), _0x476502 || _0x26b092());
          }
        }
      },
      _0x5ec797 = async (_0x556967) => {
        if (
          !_0x556967 ||
          _0x1dda9a["get"](fe(_0x556967)) === "loading" ||
          _0x1dda9a["get"](fe(_0x556967)) === "ready"
        )
          return;
        let _0x159fed = fe(_0x556967);
        (_0x1dda9a["set"](_0x159fed, "loading"), _0x26b092());
        try {
          let _0x7e24a9 = await Wt(_0x4b3d79, _0x556967);
          if (_0x476502) return;
          (_0x16486c["set"](_0x159fed, _0x7e24a9["src"]),
            _0x1dda9a["set"](_0x159fed, "ready"),
            _0x144fe8?.["id"] === _0x556967["id"] && _0x436261(_0x1bf97d + "\x20个公开成品"),
            _0x26b092());
        } catch (_0x394720) {
          if (_0x476502) return;
          (_0x1dda9a["set"](_0x159fed, "error"),
            _0x144fe8?.["id"] === _0x556967["id"] &&
              _0x436261("高清预览暂不可用：" + _0x394720["message"], !0x0),
            _0x26b092());
        }
      },
      _0x33c3fd = (_0x322142) => {
        let _0x26ee6e = fe(_0x322142),
          _0x4d9cb9 = _0x16486c["get"](_0x26ee6e);
        if (_0x4d9cb9)
          return _0x139447("img", {
            src: _0x4d9cb9,
            alt: _0x322142["name"] + "真实模型预览",
            loading: "lazy",
          });
        let _0x2a0e2a = _0x13a7b3["get"](_0x26ee6e) === "error",
          _0x5254b8 = _0x139447(
            "div",
            { class: "product-catalog-no-image" },
            _0x139447("span", {
              text: _0x2a0e2a
                ? "预览暂不可用"
                : _0x322142["hasThumbnail"]
                  ? "正在准备缩略图…"
                  : "暂无预览",
            }),
          );
        return (
          _0x2a0e2a &&
            _0x5254b8["append"](
              _0x139447("button", {
                type: "button",
                text: "重试预览",
                onclick: (_0x220fa8) => {
                  (_0x220fa8["stopPropagation"](),
                    _0x13a7b3["delete"](_0x26ee6e),
                    _0x20051c(_0x322142));
                },
              }),
            ),
          _0x5254b8
        );
      },
      _0x5ecdd6 = () => {
        _0x2d64df["replaceChildren"]();
        for (let [_0x3c72e8, _0x28c27c] of _0x422b7d) {
          let _0x334a7f = _0x139447("button", {
            type: "button",
            class: _0x582947 === _0x3c72e8 ? "active" : "",
            text: _0x28c27c,
            "aria-pressed": String(_0x582947 === _0x3c72e8),
            onclick: () => {
              ((_0x582947 = _0x3c72e8), _0x3a7eff());
            },
          });
          _0x2d64df["append"](_0x334a7f);
        }
        (document["activeElement"] !== _0x460713 &&
          _0x460713["value"] !== _0x2b8a1c &&
          (_0x460713["value"] = _0x2b8a1c),
          (_0x365c30["hidden"] = _0x785293 === "local"));
      },
      _0x19ee24 = async () => {
        if (_0x35372c || _0x35eba3["size"] === ut["length"]) return;
        _0x35372c = !0x0;
        let _0x224390 = new _0x4c57e3()["snapshot"](),
          _0x22220e = _0x46ada3(_0x4b3d79["catalog"]["items"]());
        (await Promise["all"](
          ut["map"](async ([_0x1166af]) => {
            if (!_0x35eba3["has"](_0x1166af)) {
              try {
                let _0x15b029 =
                  _0x1166af === "table"
                    ? await Me(
                        _0x4b3d79,
                        { width: 0x4b0, depth: 0x1f4, height: 0x320 },
                        { baseState: _0x224390 },
                      )
                    : _0x22220e
                      ? await _0x247bb1(
                          _0x4b3d79,
                          { profile: _0x22220e["id"], ..._0x344b74 },
                          { baseState: _0x224390 },
                        )
                      : null;
                if (!_0x15b029) throw Error("目录缺少可用型材");
                if (_0x476502) return;
                let _0x11695b = await _0x33176c(_0x15b029["state"], _0x4b3d79["viewport"]["app"]);
                _0x35eba3["set"](_0x1166af, { src: _0x11695b });
              } catch (_0x329012) {
                _0x35eba3["set"](_0x1166af, { error: _0x329012["message"] });
              }
              !_0x476502 && _0x785293 === "local" && _0x26b092();
            }
          }),
        ),
          (_0x35372c = !0x1));
      },
      _0x26b092 = () => {
        let _0x11b5e2 = _0x5c7ca4["scrollTop"],
          _0x13aa92 =
            _0x5c7ca4["contains"](document["activeElement"]) &&
            document["activeElement"]?.["matches"]("textarea");
        if (
          ((_0x292224["textContent"] = _0x785293 === "local" ? "本地成品" : "本地模板"),
          _0x5ecdd6(),
          _0x538fec["replaceChildren"](),
          _0x5c7ca4["replaceChildren"](),
          _0x785293 === "local")
        ) {
          ((_0x545ca0["dataset"]["loading"] = "false"),
            _0x436261("本地模板直接在当前工程中生成。"));
          for (let [_0x362625, _0x4ca28d, _0x58e408] of ut) {
            let _0x372c6e = _0x35eba3["get"](_0x362625),
              _0x1ae117 = _0x372c6e?.["src"]
                ? _0x139447("img", { src: _0x372c6e["src"], alt: _0x4ca28d + "真实模板预览" })
                : _0x139447("div", {
                    class: "product-catalog-local-image",
                    text: _0x372c6e?.["error"]
                      ? "预览暂不可用：" + _0x372c6e["error"]
                      : "正在生成真实模板预览…",
                  });
            _0x538fec["append"](
              _0x139447(
                "button",
                {
                  type: "button",
                  class: "product-catalog-card\x20product-catalog-local-card",
                  onclick: () => {
                    (_0x18f606(_0x362625), _0x545ca0["close"]());
                  },
                },
                _0x1ae117,
                _0x139447("strong", { text: _0x4ca28d }),
                _0x139447("small", { text: _0x58e408 }),
              ),
            );
          }
          _0x5c7ca4["append"](
            _0x139447("div", {
              class: "product-catalog-detail-empty",
              text: "选择左侧模板，在当前工程中设置尺寸并生成结构。",
            }),
          );
          return;
        }
        _0x545ca0["dataset"]["loading"] === "true"
          ? _0x538fec["append"](
              _0x139447("p", { class: "product-catalog-empty", text: "正在读取本地成品…" }),
            )
          : _0x56d65f["classList"]["contains"]("error") && !_0x2dd457["length"]
            ? _0x538fec["append"](
                _0x139447(
                  "div",
                  { class: "product-catalog-empty" },
                  _0x139447("p", { text: _0x56d65f["textContent"] }),
                  _0x139447("button", { type: "button", text: "重试", onclick: _0x3a7eff }),
                ),
              )
            : _0x2dd457["length"] ||
              _0x538fec["append"](
                _0x139447("p", { class: "product-catalog-empty", text: "没有符合条件的公开成品" }),
              );
        for (let _0x1e4e7a of _0x2dd457) {
          let _0x306e2d = () => {
              ((_0x144fe8 = _0x1e4e7a),
                (_0x5c7ca4["scrollTop"] = 0x0),
                _0x436261(_0x1bf97d + "\x20个公开成品"),
                _0x26b092(),
                _0x5ec797(_0x1e4e7a),
                _0x1eab7f(_0x1e4e7a));
            },
            _0x4471ef = _0x5293c7["get"](_0x1e4e7a["id"]),
            _0x266a27 = _0x4471ef?.["ratingAverage"] ?? _0x1e4e7a["ratingAverage"],
            _0x333c0b = _0x4471ef?.["ratingCount"] ?? _0x1e4e7a["ratingCount"],
            _0x204832 = _0x139447(
              "div",
              {
                role: "button",
                tabindex: "0",
                class:
                  "product-catalog-card" +
                  (_0x144fe8?.["id"] === _0x1e4e7a["id"] ? "\x20selected" : ""),
                "aria-label": "预览\x20" + _0x1e4e7a["name"],
                onclick: _0x306e2d,
                onkeydown: (_0x59e474) => {
                  _0x59e474["target"] === _0x204832 &&
                    (_0x59e474["key"] === "Enter" || _0x59e474["key"] === "\x20") &&
                    (_0x59e474["preventDefault"](), _0x306e2d());
                },
              },
              _0x33c3fd(_0x1e4e7a),
              _0x139447(
                "div",
                { class: "product-catalog-card-caption" },
                _0x139447("strong", { text: _0x1e4e7a["name"] }),
                _0x139447("small", { text: _0x1e4e7a["category"] || "成品" }),
                _0x139447("small", {
                  text:
                    (_0x266a27 == null ? "暂无评分" : Number(_0x266a27)["toFixed"](0x1) + "\x20★") +
                    "\x20·\x20" +
                    (_0x333c0b || 0x0) +
                    "\x20人评分",
                }),
              ),
            );
          _0x538fec["append"](_0x204832);
        }
        if (_0x144fe8) {
          let _0x706a36 = _0x1dda9a["get"](fe(_0x144fe8)),
            _0x72ae80 = _0x5293c7["get"](_0x144fe8["id"]),
            _0x1a1e81 = _0x72ae80?.["ratingAverage"] ?? _0x144fe8["ratingAverage"],
            _0x360e62 = _0x72ae80?.["ratingCount"] ?? _0x144fe8["ratingCount"];
          _0x5c7ca4["append"](
            _0x139447("div", {
              class: "product-catalog-detail-kicker",
              text: _0x706a36 === "loading" ? "正在准备高清模型预览…" : "模型预览",
            }),
            _0x139447("div", { class: "product-catalog-detail-image" }, _0x33c3fd(_0x144fe8)),
            ...(_0x706a36 === "error"
              ? [
                  _0x139447("button", {
                    type: "button",
                    class: "wide",
                    text: "重试高清预览",
                    onclick: () => _0x5ec797(_0x144fe8),
                  }),
                ]
              : []),
            _0x139447("h2", { text: _0x144fe8["name"] }),
            _0x139447("p", {
              class: "product-catalog-detail-description",
              text: _0x144fe8["description"] || _0x144fe8["category"] || "成品工程",
            }),
            _0x139447("p", {
              class: "product-catalog-detail-meta",
              text:
                "上传者：" +
                (_0x144fe8["uploaderName"] || "未知") +
                "\x20·\x20" +
                [_0x144fe8["category"], _0x144fe8["dimensions"]]
                  ["filter"](Boolean)
                  ["join"]("\x20·\x20"),
            }),
            _0x139447("button", {
              type: "button",
              class: "product-catalog-open",
              text: _0x11de5a ? "请稍候…" : "插入当前工程",
              disabled: _0x11de5a ? "" : void 0x0,
              onclick: () => _0x2875b7(_0x144fe8),
            }),
          );
          let _0x366e41 = _0x139447("div", { class: "product-catalog-stars" });
          for (let _0x510618 = 0x1; _0x510618 <= 0x5; _0x510618++)
            _0x366e41["append"](
              _0x139447("button", {
                type: "button",
                text: _0x510618 <= Math["round"](_0x1a1e81 || 0x0) ? "★" : "☆",
                "aria-label": "评\x20" + _0x510618 + "\x20星",
                title: "评\x20" + _0x510618 + "\x20星",
                onclick: () => void _0x4e2633(_0x144fe8, _0x510618),
              }),
            );
          let _0x1d9a18 = _0x72ae80?.["error"]
              ? [
                  _0x139447("button", {
                    type: "button",
                    text: "加载失败：" + _0x72ae80["error"] + "，点击重试",
                    onclick: () => void _0x1eab7f(_0x144fe8),
                  }),
                ]
              : _0x72ae80?.["loading"]
                ? [_0x139447("p", { text: "正在读取评论…" })]
                : _0x72ae80?.["items"]?.["length"]
                  ? _0x72ae80["items"]["map"]((_0x2bf7b9) =>
                      _0x139447(
                        "article",
                        { class: "product-catalog-comment" },
                        _0x139447("strong", { text: _0x2bf7b9["authorName"] || "用户" }),
                        _0x139447("time", {
                          text: _0x2bf7b9["createdAt"]
                            ? new Date(_0x2bf7b9["createdAt"])["toLocaleDateString"]("zh-CN")
                            : "",
                        }),
                        _0x139447("p", { text: _0x2bf7b9["text"] }),
                      ),
                    )
                  : [_0x139447("p", { class: "product-catalog-review-empty", text: "暂无评论" })],
            _0x27c099 = _0x139447("textarea", {
              rows: 0x2,
              maxLength: 0x1f4,
              placeholder: "写下对这个成品的评论",
              "aria-label": "评论内容",
              oninput: () => _0x285335["set"](_0x144fe8["id"], _0x27c099["value"]),
            }),
            _0xc967d1 = _0x139447("button", {
              type: "button",
              text: _0x1231b3["has"](_0x144fe8["id"]) ? "发布中…" : "发布评论",
              disabled: _0x1231b3["has"](_0x144fe8["id"]) ? "" : void 0x0,
              onclick: () => void _0x483266(_0x144fe8, _0x27c099),
            });
          ((_0x27c099["value"] = _0x285335["get"](_0x144fe8["id"]) || ""),
            _0x5c7ca4["append"](
              _0x139447(
                "section",
                { class: "product-catalog-reviews" },
                _0x139447("h3", {
                  text:
                    "评分\x20" +
                    (_0x1a1e81 == null ? "暂无" : Number(_0x1a1e81)["toFixed"](0x1)) +
                    "\x20/\x205\x20·\x20" +
                    (_0x360e62 || 0x0) +
                    "\x20人",
                }),
                _0x366e41,
                _0x139447("h3", {
                  text:
                    "评论\x20" + (_0x72ae80?.["commentCount"] ?? _0x144fe8["commentCount"] ?? 0x0),
                }),
                ..._0x1d9a18,
                ...(_0x72ae80?.["nextCursor"]
                  ? [
                      _0x139447("button", {
                        type: "button",
                        class: "wide",
                        text: "加载更多评论",
                        disabled: _0x72ae80["loading"] ? "" : void 0x0,
                        onclick: () => void _0x1eab7f(_0x144fe8, !0x0),
                      }),
                    ]
                  : []),
                _0x139447("div", { class: "product-catalog-comment-form" }, _0x27c099, _0xc967d1),
              ),
            ));
        } else
          _0x5c7ca4["append"](
            _0x139447("div", {
              class: "product-catalog-detail-empty",
              text: _0x2dd457["length"] ? "选择左侧成品查看详情" : "公开成品会显示在这里",
            }),
          );
        ((_0x5c7ca4["scrollTop"] = _0x11b5e2),
          _0x13aa92 &&
            _0x144fe8 &&
            _0x5c7ca4["querySelector"](".product-catalog-comment-form\x20textarea")?.["focus"]({
              preventScroll: !0x0,
            }));
      },
      _0x3a7eff = async () => {
        if (_0x785293 === "local") return;
        let _0x2c46e4 = ++_0xb57cd3,
          _0x363216 = !_0x2b8a1c && !_0x582947;
        ((_0x545ca0["dataset"]["loading"] = "true"), _0x436261("正在读取本地成品…"), _0x26b092());
        try {
          let _0x5dbc08 = await window["desktop"]["catalogList"]({
            q: _0x2b8a1c,
            category: _0x582947,
          });
          if (
            _0x476502 ||
            (_0x363216 &&
              (_0x422b7d = [
                ["", "全部"],
                ...[
                  ...new Set(
                    (_0x5dbc08["items"] || [])
                      ["map"]((_0xd27dd) => _0xd27dd["category"])
                      ["filter"](Boolean),
                  ),
                ]["map"]((_0x287dc1) => [_0x287dc1, _0x287dc1]),
              ]),
            _0x2c46e4 !== _0xb57cd3)
          )
            return;
          ((_0x2dd457 = _0x5dbc08["items"] || []),
            (_0x1bf97d = _0x5dbc08["total"]),
            (_0x144fe8 =
              _0x2dd457["find"]((_0x4b3e96) => _0x4b3e96["id"] === _0x144fe8?.["id"]) ||
              _0x2dd457[0x0] ||
              null),
            (_0x545ca0["dataset"]["loading"] = "false"),
            _0x436261(_0x1bf97d + "\x20个公开成品"),
            _0x26b092(),
            _0x144fe8 && (_0x5ec797(_0x144fe8), _0x1eab7f(_0x144fe8)));
          for (let _0x442d2e of _0x2dd457)
            !_0x16486c["has"](fe(_0x442d2e)) &&
              !_0x13a7b3["has"](fe(_0x442d2e)) &&
              _0x20051c(_0x442d2e);
        } catch (_0x38f073) {
          if (_0x476502 || _0x2c46e4 !== _0xb57cd3) return;
          ((_0x2dd457 = []),
            (_0x144fe8 = null),
            (_0x545ca0["dataset"]["loading"] = "false"),
            _0x436261(_0x38f073["message"], !0x0),
            _0x26b092());
        }
      };
    (_0x460713["addEventListener"]("input", () => {
      ((_0x2b8a1c = _0x460713["value"]),
        clearTimeout(_0x1f6a14),
        (_0x1f6a14 = setTimeout(_0x3a7eff, 0x118)));
    }),
      _0x28d144["append"](_0x365c30, _0x33ff86, _0x56d65f),
      _0x365c30["append"](_0x460713, _0x2d64df));
    let _0x3c86e0 = _0x4b3d79["on"]("project-context", () => {
      _0x545ca0["open"] && _0x545ca0["close"]();
    });
    (_0x545ca0["addEventListener"]("close", () => {
      ((_0x476502 = !0x0), _0x3c86e0(), clearTimeout(_0x1f6a14), _0x18f606(null));
    }),
      window["desktop"]?.["catalogList"]
        ? _0x3a7eff()
        : ((_0x545ca0["dataset"]["loading"] = "false"),
          _0x436261("本地成品库不可用；可使用本地模板。", !0x0),
          _0x26b092()));
  });
}
var ae = (_0xc2bb5d) => Number(_0xc2bb5d)["toFixed"](0x1)["replace"](/\.0$/, ""),
  Io = { x: 0x0, y: 0x1, z: 0x2 };
function Zt(_0x50d222) {
  let _0x4e0f54 = _0x50d222["viewport"]["app"],
    _0x9da7f2 = _0x4e0f54["doc"]["state"],
    _0x42f47f = _0x50d222["document"]["selection"](),
    _0xb3bc3c = _0x4e0f54["connectionRecipes"],
    _0x47ca14 = ct(_0x9da7f2, _0x42f47f, _0xb3bc3c),
    _0x185881 = _0x47ca14["state"]["entities"]["find"](
      (_0x5088b8) =>
        _0x5088b8["mount"]?.["apertureId"] &&
        _0x47ca14["openings"]["some"](
          (_0x445cb1) => _0x445cb1["openingId"] === _0x5088b8["mount"]["apertureId"],
        ),
    ),
    _0x207c4d =
      _0x47ca14["openings"]["find"](
        (_0x5e0c9b) =>
          _0x5e0c9b["axis"] !== "z" &&
          (!_0x185881 || _0x5e0c9b["openingId"] === _0x185881["mount"]["apertureId"]),
      )?.["axis"] || "x",
    _0x1b5cac = [["width"], ["depth"], ["height"]],
    _0x395e5f = _0x139447("form", { class: "cabinet-resize-form" }),
    _0x13b9c0 = _0x139447("p", {
      class: "muted",
      text: "按当前骨架站位计算。未锁定的净空会按比例分配；锁定值固定在对应分格。",
    }),
    _0x1ecbaa = _0x139447("div", { class: "cabinet-resize-dimensions" }),
    _0x3fd44b = {},
    _0x3e7d86 = {};
  for (let [_0x5a53aa] of _0x1b5cac) {
    let _0x49c11e = _0x47ca14["fields"]["find"]((_0x2df8da) => _0x2df8da["name"] === _0x5a53aa),
      _0x29510a = _0x139447("input", {
        type: "number",
        name: _0x5a53aa,
        value: ae(_0x49c11e["value"]),
        min: _0x49c11e["min"],
        max: _0x49c11e["max"],
        step: _0x49c11e["step"],
        required: "",
      });
    ((_0x3fd44b[_0x5a53aa] = _0x29510a),
      (_0x3e7d86[_0x5a53aa] = _0x139447("label", {}, _0x139447("span"), _0x29510a)));
  }
  let _0xa0e48b = () => {
    for (let [_0x3df434, _0xc02946] of [
      ["width", "X"],
      ["depth", "Y"],
    ]) {
      let _0xb71a8e =
        _0xc02946 +
        "\x20向" +
        ((_0x3df434 === "width" ? "x" : "y") === _0x207c4d ? "柜体总长" : "前后总深") +
        "（mm）";
      ((_0x3e7d86[_0x3df434]["firstElementChild"]["textContent"] = _0xb71a8e),
        _0x3fd44b[_0x3df434]["setAttribute"]("aria-label", _0xb71a8e));
    }
    ((_0x3e7d86["height"]["firstElementChild"]["textContent"] = "总高度（mm）"),
      _0x3fd44b["height"]["setAttribute"]("aria-label", "总高度\x20mm"),
      _0x1ecbaa["replaceChildren"](
        _0x3e7d86[_0x207c4d === "x" ? "width" : "depth"],
        _0x3e7d86[_0x207c4d === "x" ? "depth" : "width"],
        _0x3e7d86["height"],
      ));
  };
  _0xa0e48b();
  let _0x500d8b = _0x185881
    ? null
    : _0x139447(
        "select",
        { "aria-label": "选择柜体总长方向" },
        _0x139447("option", { value: "x", text: "X\x20向是柜体总长" }),
        _0x139447("option", { value: "y", text: "Y\x20向是柜体总长" }),
      );
  _0x500d8b &&
    ((_0x500d8b["value"] = _0x207c4d),
    _0x500d8b["addEventListener"]("change", () => {
      ((_0x207c4d = _0x500d8b["value"]), _0xa0e48b(), _0x6ba33e());
    }));
  let _0x520065 = _0x139447("div", { class: "cabinet-resize-gaps" }),
    _0x4fe823 = [];
  _0x47ca14["openings"]["length"]
    ? _0x520065["append"](
        _0x139447("strong", { text: "可识别开口净尺寸\x20·\x20勾选后锁定或输入目标值" }),
      )
    : _0x520065["append"](
        _0x139447("p", {
          class: "muted",
          text: "当前骨架没有可识别的独立开口；仍可调整整体尺寸。",
        }),
      );
  let _0x3c1635 = new Map();
  for (let _0x352683 of _0x47ca14["openings"]) {
    let _0x5ec134 =
      _0x352683["axis"] +
      ":" +
      _0x352683["from"]["toFixed"](0x3) +
      ":" +
      _0x352683["to"]["toFixed"](0x3);
    (_0x3c1635["has"](_0x5ec134) ||
      _0x3c1635["set"](_0x5ec134, { opening: _0x352683, openings: [] }),
      _0x3c1635["get"](_0x5ec134)["openings"]["push"](_0x352683));
  }
  let _0x269398 = [..._0x3c1635["values"]()]["sort"](
    (_0x19a60e, _0x1d0dc7) =>
      _0x19a60e["opening"]["axis"]["localeCompare"](_0x1d0dc7["opening"]["axis"]) ||
      _0x19a60e["opening"]["from"] - _0x1d0dc7["opening"]["from"] ||
      _0x19a60e["opening"]["to"] - _0x1d0dc7["opening"]["to"],
  );
  for (let _0x5d5234 of _0x269398) {
    let { opening: _0x371d52, openings: _0x490b1c } = _0x5d5234,
      _0x26c7c3 = _0x371d52["axis"],
      _0x1e42f7 = _0x47ca14["spec"]["axes"][_0x26c7c3],
      _0x5a1e07 = _0x47ca14["translation"][Io[_0x26c7c3]],
      _0x52ec61 = ae(_0x371d52["from"] - _0x5a1e07 - _0x1e42f7["min"]),
      _0x19ab07 = ae(_0x371d52["to"] - _0x5a1e07 - _0x1e42f7["min"]),
      _0xd0315c =
        _0x26c7c3 === "z"
          ? "距底\x20" + _0x52ec61 + "–" + _0x19ab07 + "\x20mm\x20净高"
          : _0x26c7c3["toUpperCase"]() +
            "\x20向\x20" +
            _0x52ec61 +
            "–" +
            _0x19ab07 +
            "\x20mm\x20净宽",
      _0x446dd8 = (_0xbaf38a, _0x35950e) =>
        [
          ...new Set(
            _0x490b1c["map"]((_0x1c853f) =>
              ae(
                _0x1c853f["center"][_0xbaf38a] -
                  _0x47ca14["translation"][_0xbaf38a] -
                  _0x47ca14["spec"]["axes"][_0x35950e]["min"],
              ),
            ),
          ),
        ]
          ["sort"]((_0x73dd35, _0x5008f6) => Number(_0x73dd35) - Number(_0x5008f6))
          ["slice"](0x0, 0x3)
          ["join"]("、"),
      _0x51a6b6 =
        _0x26c7c3 === "z"
          ? "距\x20X/Y\x20起点中心\x20" +
            _0x446dd8(0x0, "x") +
            "\x20/\x20" +
            _0x446dd8(0x1, "y") +
            "\x20mm" +
            (_0x490b1c["length"] > 0x1 ? "\x20·\x20" + _0x490b1c["length"] + "\x20处共用" : "")
          : "距底中心\x20" +
            _0x446dd8(0x2, "z") +
            "\x20mm" +
            (_0x490b1c["length"] > 0x1 ? "\x20·\x20" + _0x490b1c["length"] + "\x20处共用" : ""),
      _0x4504e0 = _0x139447("input", { type: "checkbox", "aria-label": "锁定" + _0xd0315c }),
      _0x229e2d = _0x47ca14["spec"]["lockedGaps"]?.["find"](
        (_0x254354) =>
          _0x254354["axis"] === _0x26c7c3 &&
          Math["abs"](_0x254354["from"] - (_0x371d52["from"] - _0x5a1e07)) < 0.02 &&
          Math["abs"](_0x254354["to"] - (_0x371d52["to"] - _0x5a1e07)) < 0.02,
      );
    _0x4504e0["checked"] = !!_0x229e2d;
    let _0x40e21b = _0x139447("input", {
      type: "number",
      value: ae(_0x229e2d?.["value"] ?? _0x371d52["value"]),
      min: "1.5",
      max: "12000",
      step: "0.5",
      "aria-label": _0xd0315c + "\x20mm",
    });
    _0x40e21b["disabled"] = !_0x4504e0["checked"];
    let _0x1e4f1 = _0x139447("output", { text: "预计\x20" + ae(_0x371d52["value"]) + "\x20mm" });
    (_0x4504e0["addEventListener"]("change", () => {
      ((_0x40e21b["disabled"] = !_0x4504e0["checked"]), _0x6ba33e());
    }),
      _0x520065["append"](
        _0x139447(
          "div",
          { class: "cabinet-resize-gap-row" },
          _0x139447(
            "label",
            {},
            _0x4504e0,
            _0x139447(
              "span",
              {},
              _0x139447("strong", { text: _0xd0315c }),
              _0x139447("small", {
                text: _0x51a6b6,
                title: _0x490b1c["map"]((_0xcb8d52) =>
                  _0xcb8d52["center"]["map"](ae)["join"](",\x20"),
                )["join"]("\x20/\x20"),
              }),
            ),
          ),
          _0x40e21b,
          _0x1e4f1,
        ),
      ),
      _0x4fe823["push"]({
        opening: _0x371d52,
        openings: _0x490b1c,
        locked: _0x4504e0,
        value: _0x40e21b,
        projected: _0x1e4f1,
      }));
  }
  let _0x2ecb16 = _0x139447("p", { class: "board-surface-status", role: "status" }),
    _0xbdd487 = _0x139447("p", { class: "board-surface-note", hidden: "" });
  _0x395e5f["append"](
    _0x13b9c0,
    ...(_0x500d8b
      ? [
          _0x139447(
            "label",
            { class: "cabinet-resize-direction" },
            _0x139447("span", { text: "总长方向" }),
            _0x500d8b,
          ),
        ]
      : []),
    _0x1ecbaa,
    _0x520065,
    _0x2ecb16,
    _0xbdd487,
  );
  let _0x245e8f = null,
    _0x580a8c = null,
    _0x2a0df9 = _0x50d222["ui"]["dialog"]("整体调整柜体\x20·\x20尺寸预览", _0x395e5f, {
      width: 0x2a8,
      buttons: [
        { label: "取消", run: (_0x202847) => _0x202847["close"]() },
        { label: "应用整体尺寸", primary: !0x0, run: () => _0x395e5f["requestSubmit"]() },
      ],
    }),
    _0x2458cf = _0x2a0df9["querySelector"](".dialog-buttons\x20.primary");
  _0x2a0df9["addEventListener"]("close", () => clearTimeout(_0x580a8c));
  function _0x6ba33e() {
    (clearTimeout(_0x580a8c),
      (_0x245e8f = null),
      (_0x2458cf["disabled"] = !0x0),
      (_0x2ecb16["textContent"] = "正在计算尺寸与构件冲突…"),
      _0x2ecb16["classList"]["remove"]("error"),
      (_0xbdd487["hidden"] = !0x0),
      (_0x580a8c = setTimeout(_0x586797, 0xf0)));
  }
  function _0x586797() {
    if (
      (clearTimeout(_0x580a8c),
      (_0x580a8c = null),
      (_0x245e8f = null),
      !_0x395e5f["checkValidity"]())
    ) {
      ((_0x2458cf["disabled"] = !0x0),
        (_0x2ecb16["textContent"] = "请输入有效的尺寸，精度为\x200.5\x20mm。"),
        _0x2ecb16["classList"]["add"]("error"));
      return;
    }
    try {
      let _0x5b0686 = Object["fromEntries"](
        _0x1b5cac["map"](([_0x4ad04a]) => [_0x4ad04a, Number(_0x3fd44b[_0x4ad04a]["value"])]),
      );
      ((_0x5b0686["locks"] = _0x4fe823["filter"]((_0x18ef59) => _0x18ef59["locked"]["checked"])[
        "map"
      ]((_0x20f3f8) => ({
        axis: _0x20f3f8["opening"]["axis"],
        from: _0x20f3f8["opening"]["from"],
        to: _0x20f3f8["opening"]["to"],
        value: Number(_0x20f3f8["value"]["value"]),
      }))),
        (_0x245e8f = Ve(_0x47ca14["state"], _0x42f47f, _0x5b0686, _0xb3bc3c)));
      let _0x5884fd = _0x245e8f["spec"];
      ((_0x2ecb16["textContent"] =
        "可应用：总长\x20" +
        ae(_0x207c4d === "x" ? _0x5884fd["width"] : _0x5884fd["depth"]) +
        "\x20×\x20前后总深\x20" +
        ae(_0x207c4d === "x" ? _0x5884fd["depth"] : _0x5884fd["width"]) +
        "\x20×\x20高\x20" +
        ae(_0x5884fd["height"]) +
        "\x20mm；" +
        (_0x5884fd["parameterSummary"] || "构件已校验") +
        "。"),
        _0x2ecb16["classList"]["remove"]("error"),
        (_0x2458cf["disabled"] = !0x1),
        (_0xbdd487["textContent"] = _0x245e8f["notes"]?.["join"]("；") || ""),
        (_0xbdd487["hidden"] = !_0xbdd487["textContent"]));
      let _0x2ac6e5 = new Map(
        _0x245e8f["openings"]["map"]((_0x24704b) => [_0x24704b["key"], _0x24704b]),
      );
      for (let _0x4ce90a of _0x4fe823) {
        let _0x80c275 = _0x4ce90a["openings"]
          ["map"]((_0xba89ec) => _0x2ac6e5["get"](_0xba89ec["key"]))
          ["find"](Boolean);
        _0x4ce90a["projected"]["textContent"] = _0x80c275
          ? "预计\x20" + ae(_0x80c275["value"]) + "\x20mm"
          : "开口已变化";
      }
    } catch (_0x5bf865) {
      ((_0x2458cf["disabled"] = !0x0),
        (_0x2ecb16["textContent"] = "无法应用：" + _0x5bf865["message"]),
        _0x2ecb16["classList"]["add"]("error"));
    }
  }
  return (
    _0x395e5f["addEventListener"]("input", _0x6ba33e),
    _0x395e5f["addEventListener"]("submit", (_0x55a8e6) => {
      if ((_0x55a8e6["preventDefault"](), _0x245e8f || _0x586797(), !!_0x245e8f))
        try {
          let _0x243bcd = _0x50d222["document"]["selection"]();
          if (
            _0x4e0f54["doc"]["state"] !== _0x9da7f2 ||
            _0x42f47f["length"] !== _0x243bcd["length"] ||
            _0x42f47f["some"]((_0x2fb3a8) => !_0x243bcd["includes"](_0x2fb3a8))
          )
            throw Error("工程或选择已变化，请重新框选柜体");
          if (_0x4e0f54["boardMode"]?.["active"]) throw Error("请先退出板材面添加模式");
          (_0x4e0f54["doc"]["transact"](
            "调整柜体整体与分格尺寸",
            (_0x5a936b) => Object["assign"](_0x5a936b, _0x245e8f["state"]),
            { reconcile: !0x1 },
          ),
            _0x50d222["document"]["select"]([_0x47ca14["anchorId"]]),
            _0x50d222["view"]["fit"](),
            _0x2a0df9["close"](),
            _0x50d222["ui"]["message"]("已按预览尺寸更新柜体。"));
        } catch (_0x42e9a6) {
          ((_0x245e8f = null),
            (_0x2458cf["disabled"] = !0x0),
            (_0x2ecb16["textContent"] = "应用失败：" + _0x42e9a6["message"]),
            _0x2ecb16["classList"]["add"]("error"));
        }
    }),
    _0x586797(),
    _0x2a0df9
  );
}
var eo = (_0x22c133) => [
    { name: "width", label: "外长", value: _0x22c133["width"], min: 0x258, max: 0x988, step: 0.5 },
    { name: "depth", label: "外宽", value: _0x22c133["depth"], min: 0x190, max: 0x4c4, step: 0.5 },
    {
      name: "height",
      label: "含板高",
      value: _0x22c133["height"],
      min: 0x1f4,
      max: 0x2ee0,
      step: 0.5,
    },
  ],
  to = (_0x3798d8, _0x5c37bc) => [
    {
      name: "profile",
      label: "型材",
      options: _0x3798d8["map"]((_0x292bd4) => ({
        value: _0x292bd4["id"],
        label: _0x292bd4["name"] + "\x20·\x20" + _0x292bd4["sku"],
      })),
      value: _0x5c37bc["profile"],
    },
    { name: "width", label: "宽度", value: _0x5c37bc["width"], min: 0x64, max: 0x2ee0 },
    { name: "depth", label: "深度", value: _0x5c37bc["depth"], min: 0x64, max: 0x2ee0 },
    { name: "height", label: "高度", value: _0x5c37bc["height"], min: 0x64, max: 0x2ee0 },
  ],
  oo = (_0x2859f2) => [
    {
      name: "width",
      label: "柜体总宽",
      value: _0x2859f2["width"],
      min: 0xc8,
      max: 0x988,
      step: 0.5,
    },
    {
      name: "height",
      label: "柜体总高",
      value: _0x2859f2["height"],
      min: 0xc8,
      max: 0x988,
      step: 0.5,
    },
    {
      name: "depth",
      label: "柜体总深",
      value: _0x2859f2["depth"],
      min: 0x64,
      max: 0x4c4,
      step: 0.5,
    },
    {
      name: "thickness",
      label: "主体板厚",
      value: _0x2859f2["thickness"],
      min: 0x6,
      max: 0x24,
      step: 0.5,
    },
    {
      name: "backThickness",
      label: "背板厚度",
      value: _0x2859f2["backThickness"],
      min: 0x6,
      max: 0x24,
      step: 0.5,
    },
    {
      name: "dividerCount",
      label: "竖隔板数",
      value: _0x2859f2["dividerCount"],
      min: 0x0,
      max: 0x8,
      step: 0x1,
    },
    {
      name: "shelfCount",
      label: "层板层数",
      value: _0x2859f2["shelfCount"],
      min: 0x0,
      max: 0xc,
      step: 0x1,
    },
  ],
  no = (_0x4bf58e) =>
    _0x4bf58e["catalog"]
      ["items"]()
      ["filter"](
        (_0x413e59) =>
          _0x413e59["kind"] === "profile" &&
          _0x413e59["mesh"] &&
          Math["abs"](_0x413e59["bounds"]["size"][0x0] - _0x413e59["bounds"]["size"][0x1]) <
            0.000001 &&
          Math["abs"](
            _0x413e59["bounds"]["size"][0x0] * 0x2 -
              Math["round"](_0x413e59["bounds"]["size"][0x0] * 0x2),
          ) < 0.000001,
      );
function zn(_0x14b5c1) {
  ((_0x14b5c1["viewport"]["app"]["warmCatalogPreviews"] = () => Qt(_0x14b5c1["viewport"]["app"])),
    (_0x14b5c1["viewport"]["app"]["bindSourceGeometry"] = xe),
    (_0x14b5c1["viewport"]["app"]["prepareSourceGeometryForUpload"] = Ne),
    _0x14b5c1["registerCommand"]({
      id: "frame.resize-cabinet-selection",
      label: "整体调整柜体尺寸",
      execute: () => Zt(_0x14b5c1),
    }));
  let _0x3c6ba8 = (_0x3a4dae) =>
      _0x3a4dae["kind"] === Se
        ? eo(_0x3a4dae)
        : _0x3a4dae["kind"] === _0x5a0190
          ? to(no(_0x14b5c1), _0x3a4dae)
          : _0x3a4dae["kind"] === Ce
            ? oo(_0x3a4dae)
            : _0x3a4dae["kind"] === oe
              ? it(_0x3a4dae)
              : [],
    _0x50edb2 = async (_0x4574c3, _0x4f3199) => {
      let _0x59acc5 = _0x14b5c1["document"]
        ["read"]()
        ["entities"]["find"](
          (_0x581f6f) =>
            _0x581f6f["productId"] === _0x4574c3["productId"] && _0x581f6f["productSpec"],
        )?.["productSpec"];
      if (!_0x59acc5) throw Error("成品参数已变化，请重新选择构件");
      if (_0x59acc5["kind"] === Se)
        (await Rt(_0x14b5c1, _0x4574c3, _0x4f3199),
          _0x14b5c1["ui"]["message"]("已更新双抽屉海洋板桌尺寸与真实构件清单。"));
      else {
        if (_0x59acc5["kind"] === _0x5a0190)
          (await _0x6f86b9(_0x14b5c1, _0x4574c3, _0x4f3199),
            _0x14b5c1["ui"]["message"]("已更新方形框架的\x2012\x20根独立型材。"));
        else {
          if (_0x59acc5["kind"] === Ce)
            (At(_0x14b5c1, _0x4574c3, _0x4f3199),
              _0x14b5c1["ui"]["message"]("已更新柜体独立板件；榫卯生产图仍待插件对照。"));
          else {
            if (_0x59acc5["kind"] === oe)
              (at(_0x14b5c1, _0x4574c3, _0x4f3199),
                _0x14b5c1["ui"]["message"]("已更新外包尺寸及内部分格。"));
            else throw Error("此成品模板不支持尺寸调整");
          }
        }
      }
    };
  (_0x14b5c1["registerCommand"]({
    id: "frame.resize",
    label: "修改成品参数",
    fields: _0x3c6ba8,
    execute: async ({ entityId: _0x22ecf0, values: _0x433470 } = {}) => {
      let _0xcf49ed = _0x14b5c1["document"]["read"](),
        _0x578ff4 = _0xcf49ed["entities"]["find"](
          (_0x50c110) =>
            _0x50c110["id"] === _0x22ecf0 &&
            _0x14b5c1["document"]["selection"]()["includes"](_0x22ecf0),
        );
      if (!_0x578ff4 || !_0x433470 || typeof _0x433470 != "object")
        throw Error("请重新选择成品中的散件");
      await _0x50edb2(_0x578ff4, _0x433470);
    },
  }),
    _0x14b5c1["registerCommand"]({
      id: "frame.edit",
      label: "成品参数更改",
      execute: async () => {
        let _0x302b1b = _0x14b5c1["viewport"]["app"]["doc"]["state"],
          _0x4c9dc6 = _0x14b5c1["document"]["read"](),
          _0x4e7127 = _0x14b5c1["document"]["selection"](),
          _0x4b6d2d = _0x4c9dc6["entities"]["find"](
            (_0x2b8b37) => _0x2b8b37["id"] === _0x4e7127[0x0],
          );
        if (!_0x4e7127["length"] || !_0x4b6d2d || _0x4b6d2d["type"] === "dimension")
          throw Error("请先选择同一成品中的散件");
        let _0x33ba52 = _0x4b6d2d["productId"]
            ? _0x4c9dc6
            : Ne(_0x4c9dc6, _0x14b5c1["viewport"]["app"]["connectionRecipes"]),
          _0x12db98 = _0x33ba52["entities"]["find"](
            (_0x26adc3) => _0x26adc3["id"] === _0x4b6d2d["id"],
          );
        if (
          !_0x12db98?.["productId"] ||
          _0x4e7127["some"](
            (_0x732d2f) =>
              !_0x33ba52["entities"]["some"](
                (_0x1736c6) =>
                  _0x1736c6["id"] === _0x732d2f &&
                  _0x1736c6["productId"] === _0x12db98["productId"],
              ),
          )
        )
          throw Error("请先选择同一成品中的散件");
        let _0x5d3b2e = _0x33ba52["entities"]["find"](
          (_0x23cc99) =>
            _0x23cc99["productId"] === _0x12db98["productId"] && _0x23cc99["productSpec"],
        );
        if (!_0x5d3b2e) throw Error("所选散件没有可修改的成品参数");
        let _0x36b3ec = _0x5d3b2e["productSpec"];
        if (!_0x3c6ba8(_0x36b3ec)["length"]) throw Error("此成品模板不支持尺寸调整");
        let _0x414d1c = await _0x14b5c1["ui"]["form"]({
          title: "成品参数更改（mm）",
          fields: _0x3c6ba8(_0x36b3ec),
        });
        if (_0x414d1c) {
          if (
            _0x14b5c1["viewport"]["app"]["doc"]["state"] !== _0x302b1b ||
            JSON["stringify"](_0x14b5c1["document"]["selection"]()) !== JSON["stringify"](_0x4e7127)
          )
            throw Error("工程或选择已变化，请重新打开成品参数");
          if (_0x33ba52 === _0x4c9dc6) await _0x50edb2(_0x4b6d2d, _0x414d1c);
          else {
            let _0x2b35ad = Ve(
              _0x33ba52,
              _0x5d3b2e["productSpec"]["memberIds"],
              _0x414d1c,
              _0x14b5c1["viewport"]["app"]["connectionRecipes"],
            );
            (_0x14b5c1["document"]["transact"](
              "绑定并调整成品参数",
              (_0x31c0bb) => Object["assign"](_0x31c0bb, _0x2b35ad["state"]),
              { reconcile: !0x1 },
            ),
              _0x14b5c1["document"]["select"]([_0x2b35ad["spec"]["memberIds"][0x0]]),
              _0x14b5c1["view"]["fit"](),
              _0x14b5c1["ui"]["message"]("已更新外包尺寸及内部分格。"));
          }
        }
      },
    }),
    _0x14b5c1["registerCommand"]({
      id: "frame.column-height",
      label: "修改此列高度",
      execute: async ({ entityId: _0xc3221a } = {}) => {
        let _0x480efe = _0x14b5c1["viewport"]["app"],
          _0x305d66 = _0x480efe["doc"]["state"],
          _0x29ae98 = _0x14b5c1["document"]["selection"](),
          _0x25caec = _0x305d66["entities"]["find"](
            (_0x1d67be) => _0x1d67be["id"] === _0xc3221a && _0x29ae98["includes"](_0x1d67be["id"]),
          ),
          { height: _0x5c595f, limit: _0x564785 } = st(
            _0x305d66,
            _0x25caec,
            _0x480efe["connectionRecipes"],
          ),
          _0xa0f0d = await _0x14b5c1["ui"]["form"]({
            title: "修改此列高度",
            submit: "应用到此列",
            fields: [
              {
                name: "height",
                label: "目标高度（底部固定，最高\x20" + _0x564785 + "\x20mm）",
                value: _0x5c595f,
                min: 0x64,
                max: _0x564785,
              },
            ],
          });
        if (_0xa0f0d) {
          if (
            _0x480efe["doc"]["state"] !== _0x305d66 ||
            JSON["stringify"](_0x14b5c1["document"]["selection"]()) !== JSON["stringify"](_0x29ae98)
          )
            throw Error("工程或选择已变化，请重新选择柜门");
          (_t(_0x14b5c1, _0x25caec, Number(_0xa0f0d["height"])),
            _0x14b5c1["ui"]["message"]("已调整门扇、型材和层板所在柜列的高度。"));
        }
      },
    }),
    _0x14b5c1["registerCommand"]({
      id: "frame.create",
      label: "成品",
      execute: async () => {
        let _0x1bc4c4 = _0x14b5c1["document"]["read"](),
          _0x2588fa = await Yt(_0x14b5c1);
        if (!_0x2588fa) return;
        let _0x50b40b = no(_0x14b5c1),
          _0x407762 =
            _0x50b40b["find"](
              (_0x59b2c5) => _0x59b2c5["id"] === _0x14b5c1["catalog"]["current"]()?.["id"],
            ) ||
            _0x50b40b["find"]((_0xe58906) => _0xe58906["abstractId"] === "PROF30-PUBLIC-3030L") ||
            _0x50b40b["find"]((_0x57b93d) => _0x57b93d["abstractId"] === "PROF30-3030L") ||
            _0x50b40b[0x0];
        if (_0x2588fa === "basic" && !_0x407762) throw Error("没有可用的方形型材");
        let _0x5a0b18 = _0x1bc4c4["frameDefaults"]?.[_0x2588fa],
          _0x5836a8 =
            _0x2588fa === "table"
              ? await _0x14b5c1["ui"]["form"]({
                  title: "双抽屉海洋板桌\x20—\x20外包尺寸（mm）",
                  fields: eo(_0x5a0b18 || { width: 0x4b0, depth: 0x1f4, height: 0x320 }),
                })
              : _0x2588fa === "cabinet-verified"
                ? _0x4148a0["params"]
                : _0x2588fa === "cabinet"
                  ? await _0x14b5c1["ui"]["form"]({
                      title: "海洋板柜体\x20—\x20外包尺寸（mm）",
                      fields: oo(
                        _0x5a0b18 || {
                          width: 0x320,
                          height: 0x2d0,
                          depth: 0x15e,
                          thickness: 0x12,
                          backThickness: 0x12,
                          dividerCount: 0x1,
                          shelfCount: 0x0,
                        },
                      ),
                    })
                  : await _0x14b5c1["ui"]["form"]({
                      title: "方形框架\x20—\x20外包尺寸（mm）",
                      fields: to(_0x50b40b, {
                        ..._0x344b74,
                        ..._0x5a0b18,
                        profile: _0x50b40b["some"](
                          (_0x18525d) => _0x18525d["id"] === _0x5a0b18?.["profile"],
                        )
                          ? _0x5a0b18["profile"]
                          : _0x407762["id"],
                      }),
                    });
        if (!_0x5836a8) return;
        if (JSON["stringify"](_0x14b5c1["document"]["read"]()) !== JSON["stringify"](_0x1bc4c4))
          throw Error("工程已变化，请重新生成成品");
        let _0x36d558 =
          _0x2588fa === "table"
            ? await Me(_0x14b5c1, _0x5836a8, { baseState: _0x1bc4c4 })
            : _0x2588fa["startsWith"]("cabinet")
              ? ot(_0x14b5c1, _0x5836a8, {
                  baseState: _0x1bc4c4,
                  verifiedPreset: _0x2588fa === "cabinet-verified",
                })
              : await _0x247bb1(_0x14b5c1, _0x5836a8, { baseState: _0x1bc4c4 });
        if (JSON["stringify"](_0x14b5c1["document"]["read"]()) !== JSON["stringify"](_0x1bc4c4))
          throw Error("工程已变化，请重新生成成品");
        (_0x14b5c1["document"]["transact"](
          _0x2588fa === "table"
            ? "创建双抽屉海洋板桌"
            : _0x2588fa === "cabinet-verified"
              ? "创建已核对海洋板柜体"
              : _0x2588fa === "cabinet"
                ? "创建海洋板柜体"
                : "创建方形框架",
          (_0x381d8b) => {
            if ((Object["assign"](_0x381d8b, _0x36d558["state"]), _0x2588fa === "cabinet-verified"))
              return;
            let _0x29d00c = _0x36d558["anchor"]["productSpec"];
            _0x381d8b["frameDefaults"] = {
              ..._0x381d8b["frameDefaults"],
              [_0x2588fa]:
                _0x2588fa === "basic"
                  ? {
                      profile: _0x29d00c["profile"],
                      width: _0x29d00c["width"],
                      depth: _0x29d00c["depth"],
                      height: _0x29d00c["height"],
                    }
                  : _0x2588fa === "cabinet"
                    ? {
                        width: _0x29d00c["width"],
                        depth: _0x29d00c["depth"],
                        height: _0x29d00c["height"],
                        thickness: _0x29d00c["thickness"],
                        backThickness: _0x29d00c["backThickness"],
                        dividerCount: _0x29d00c["dividerCount"],
                        shelfCount: _0x29d00c["shelfCount"],
                      }
                    : {
                        width: _0x29d00c["width"],
                        depth: _0x29d00c["depth"],
                        height: _0x29d00c["height"],
                      },
            };
          },
        ),
          _0x14b5c1["document"]["select"]([_0x36d558["anchor"]["id"]]),
          _0x14b5c1["view"]["fit"](),
          _0x14b5c1["ui"]["message"](
            _0x2588fa === "table"
              ? "双抽屉海洋板桌已生成；选中任一散件可修改成品尺寸。"
              : _0x2588fa === "cabinet-verified"
                ? "已核对规格的完成板轮廓与榫卯通切已生成；修改尺寸后将转为待核对结构预览。"
                : _0x2588fa === "cabinet"
                  ? "柜体独立板件已生成；榫卯生产图待插件对照，选中板件可修改整体尺寸。"
                  : "已建立\x2012\x20根独立型材；连接件需另行选择并放置。",
          ));
      },
    }));
}
export { zn as activate };
