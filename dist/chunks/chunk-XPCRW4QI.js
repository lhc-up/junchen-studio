import * as _0x508ad3 from "three";
import { Font as _0x5ba8f1 } from "three/addons/loaders/FontLoader.js";
import { TextGeometry as _0x15acd } from "three/addons/geometries/TextGeometry.js";
import _0x22cf82 from "three/addons/libs/opentype.module.js";
var N = Object["freeze"]([
    {
      id: "noto-sans-sc",
      name: "思源黑体",
      file: "NotoSansSC-Bold.ttf",
      license: "SIL\x20OFL\x201.1（免费商用）",
      tag: "现代黑体\x20·\x20广告招牌通用",
    },
    {
      id: "zcool-qingke-huangyou",
      name: "站酷庆科黄油体",
      file: "ZCOOLQingKeHuangYou-Regular.ttf",
      license: "SIL\x20OFL\x201.1（免费商用）",
      tag: "圆润几何\x20·\x20展柜标题",
    },
    {
      id: "zcool-kuaile",
      name: "站酷快乐体",
      file: "ZCOOLKuaiLe-Regular.ttf",
      license: "SIL\x20OFL\x201.1（免费商用）",
      tag: "活泼圆体\x20·\x20零售标牌",
    },
    {
      id: "zcool-xiaowei",
      name: "站酷小薇体",
      file: "ZCOOLXiaoWei-Regular.ttf",
      license: "SIL\x20OFL\x201.1（免费商用）",
      tag: "优雅衬线\x20·\x20品牌门头",
    },
    {
      id: "ma-shan-zheng",
      name: "马善政毛笔楷书",
      file: "MaShanZheng-Regular.ttf",
      license: "SIL\x20OFL\x201.1（免费商用）",
      tag: "书法手写\x20·\x20中式招牌",
    },
  ]),
  h = Object["freeze"]({
    version: 0x1,
    text: "峻晨木业",
    fontId: "noto-sans-sc",
    sizeMm: 0x64,
    depthMm: 0xf,
    bevelMm: 0x1,
    letterSpacingMm: 0x0,
    lineHeight: 1.25,
    align: "center",
    orientation: "standing",
  }),
  y = new Map(),
  k = new Map();
function v(_0x1468fd) {
  return N["find"]((_0x2095b6) => _0x2095b6["id"] === _0x1468fd) || N[0x0];
}
async function X(_0xb7c0ea) {
  let _0x1715d4 = "assets/fonts/" + _0xb7c0ea;
  if (typeof window < "u" && typeof fetch == "function") {
    let _0x5d3bbc = await fetch("/" + _0x1715d4);
    if (!_0x5d3bbc["ok"]) throw Error("字体文件加载失败：" + _0xb7c0ea);
    return await _0x5d3bbc["arrayBuffer"]();
  }
  let { readFile: _0x1eddd7 } = await import("node:fs/promises"),
    _0x500cd8 = await _0x1eddd7(new URL("../../" + _0x1715d4, import.meta["url"]));
  return _0x500cd8["buffer"]["slice"](
    _0x500cd8["byteOffset"],
    _0x500cd8["byteOffset"] + _0x500cd8["byteLength"],
  );
}
async function $(_0x48c751) {
  let _0x369634 = v(_0x48c751);
  if (y["has"](_0x369634["id"])) return y["get"](_0x369634["id"]);
  let _0x3548e9 = (async () => {
    let _0x4d8414 = await X(_0x369634["file"]);
    return _0x22cf82["parse"](_0x4d8414);
  })()["catch"]((_0x4f73fd) => {
    throw (y["delete"](_0x369634["id"]), _0x4f73fd);
  });
  return (y["set"](_0x369634["id"], _0x3548e9), _0x3548e9);
}
function P(_0x397393, _0x3081db) {
  let _0x207dfe = Math["round"],
    _0x4bef93 = {
      ha: _0x207dfe((_0x397393["advanceWidth"] || 0x0) * _0x3081db),
      x_min: _0x207dfe((_0x397393["xMin"] || 0x0) * _0x3081db),
      x_max: _0x207dfe((_0x397393["xMax"] || 0x0) * _0x3081db),
      o: "",
    },
    _0x3bbaf7 = _0x397393["path"]?.["commands"] || [];
  for (let _0x2daba4 of _0x3bbaf7) {
    let _0x76c441 = _0x2daba4["type"]["toLowerCase"]();
    (_0x76c441 === "c" && (_0x76c441 = "b"),
      (_0x4bef93["o"] += _0x76c441 + "\x20"),
      _0x2daba4["x"] !== void 0x0 &&
        _0x2daba4["y"] !== void 0x0 &&
        (_0x4bef93["o"] +=
          _0x207dfe(_0x2daba4["x"] * _0x3081db) +
          "\x20" +
          _0x207dfe(_0x2daba4["y"] * _0x3081db) +
          "\x20"),
      _0x2daba4["x1"] !== void 0x0 &&
        _0x2daba4["y1"] !== void 0x0 &&
        (_0x4bef93["o"] +=
          _0x207dfe(_0x2daba4["x1"] * _0x3081db) +
          "\x20" +
          _0x207dfe(_0x2daba4["y1"] * _0x3081db) +
          "\x20"),
      _0x2daba4["x2"] !== void 0x0 &&
        _0x2daba4["y2"] !== void 0x0 &&
        (_0x4bef93["o"] +=
          _0x207dfe(_0x2daba4["x2"] * _0x3081db) +
          "\x20" +
          _0x207dfe(_0x2daba4["y2"] * _0x3081db) +
          "\x20"));
  }
  return _0x4bef93;
}
function Z(_0xc64053, _0x1cc2ff, _0x69d06e) {
  let _0x31439c = 0x186a0 / ((_0x1cc2ff["unitsPerEm"] || 0x800) * 0x48),
    _0x5f0c1a = k["get"](_0xc64053);
  _0x5f0c1a || ((_0x5f0c1a = new Map()), k["set"](_0xc64053, _0x5f0c1a));
  let _0x9ef22 = {},
    _0x46a835 = new Set([...String(_0x69d06e || ""), "\x20", "?"]);
  for (let _0x30e9c0 of _0x46a835) {
    if (_0x30e9c0 === "\x0a" || _0x30e9c0 === "\x0d") continue;
    let _0x3bb654 = _0x5f0c1a["get"](_0x30e9c0);
    if (!_0x3bb654) {
      let _0x438f9b = _0x1cc2ff["charToGlyph"](_0x30e9c0);
      ((_0x3bb654 = P(_0x438f9b, _0x31439c)), _0x5f0c1a["set"](_0x30e9c0, _0x3bb654));
    }
    _0x9ef22[_0x30e9c0] = _0x3bb654;
  }
  return new _0x5ba8f1({
    glyphs: _0x9ef22,
    familyName: _0x1cc2ff["getEnglishName"]("fullName") || _0xc64053,
    ascender: Math["round"]((_0x1cc2ff["ascender"] || 0x320) * _0x31439c),
    descender: Math["round"]((_0x1cc2ff["descender"] || -0xc8) * _0x31439c),
    underlinePosition: _0x1cc2ff["tables"]?.["post"]?.["underlinePosition"] ?? -0x64,
    underlineThickness: _0x1cc2ff["tables"]?.["post"]?.["underlineThickness"] ?? 0x32,
    boundingBox: {
      xMin: _0x1cc2ff["tables"]?.["head"]?.["xMin"] ?? 0x0,
      xMax: _0x1cc2ff["tables"]?.["head"]?.["xMax"] ?? 0x3e8,
      yMin: _0x1cc2ff["tables"]?.["head"]?.["yMin"] ?? -0xc8,
      yMax: _0x1cc2ff["tables"]?.["head"]?.["yMax"] ?? 0x3e8,
    },
    resolution: 0x3e8,
  });
}
function U(_0x19fcf5 = {}) {
  let _0x23a7cb = String(_0x19fcf5["text"] ?? h["text"])["replace"](/\r\n/g, "\x0a"),
    _0x5e45d9 = _0x23a7cb["trim"]() ? _0x23a7cb : h["text"],
    _0x199b07 = v(_0x19fcf5["fontId"]),
    _0x1865bc = Math["max"](0xa, Math["min"](0x7d0, Number(_0x19fcf5["sizeMm"]) || h["sizeMm"])),
    _0x4e8d60 = Math["max"](0x1, Math["min"](0x12c, Number(_0x19fcf5["depthMm"]) || h["depthMm"])),
    _0x70105 = Math["min"](0xa, _0x1865bc * 0.08, _0x4e8d60 * 0.35),
    _0x5f2c5e = Math["max"](
      0x0,
      Math["min"](_0x70105, Number(_0x19fcf5["bevelMm"] ?? h["bevelMm"]) || 0x0),
    ),
    _0x5d7937 = Math["max"](
      -_0x1865bc * 0.3,
      Math["min"](_0x1865bc * 0x2, Number(_0x19fcf5["letterSpacingMm"]) || 0x0),
    ),
    _0x11e56c = Math["max"](
      0.9,
      Math["min"](0x3, Number(_0x19fcf5["lineHeight"]) || h["lineHeight"]),
    ),
    _0x10cd85 = ["left", "center", "right"]["includes"](_0x19fcf5["align"])
      ? _0x19fcf5["align"]
      : "center",
    _0x22760c = _0x19fcf5["orientation"] === "flat" ? "flat" : "standing";
  return {
    version: 0x1,
    text: _0x5e45d9,
    fontId: _0x199b07["id"],
    sizeMm: Math["round"](_0x1865bc * 0x64) / 0x64,
    depthMm: Math["round"](_0x4e8d60 * 0x64) / 0x64,
    bevelMm: Math["round"](_0x5f2c5e * 0x64) / 0x64,
    letterSpacingMm: Math["round"](_0x5d7937 * 0x64) / 0x64,
    lineHeight: Math["round"](_0x11e56c * 0x64) / 0x64,
    align: _0x10cd85,
    orientation: _0x22760c,
  };
}
function W(_0x14f041) {
  let _0x5939d3 = 0x811c9dc5;
  for (let _0x2616ce = 0x0; _0x2616ce < _0x14f041["length"]; _0x2616ce++)
    ((_0x5939d3 ^= _0x14f041["charCodeAt"](_0x2616ce)),
      (_0x5939d3 = Math["imul"](_0x5939d3, 0x1000193)));
  return (_0x5939d3 >>> 0x0)["toString"](0x10)["padStart"](0x8, "0");
}
function j(_0x1b821e, _0x5f15d6, _0x1e6198) {
  let _0xb8ce56 = _0x1e6198["bevelMm"] > 0.05,
    _0x34f77a = {
      font: _0x5f15d6,
      size: _0x1e6198["sizeMm"],
      depth: _0x1e6198["depthMm"],
      curveSegments: 0x5,
      bevelEnabled: _0xb8ce56,
      bevelThickness: _0xb8ce56 ? _0x1e6198["bevelMm"] : 0x0,
      bevelSize: _0xb8ce56 ? _0x1e6198["bevelMm"] * 0.8 : 0x0,
      bevelOffset: 0x0,
      bevelSegments: _0xb8ce56 ? 0x2 : 0x1,
    };
  if (Math["abs"](_0x1e6198["letterSpacingMm"]) < 0.05) {
    let _0x3fec8f = new _0x15acd(_0x1b821e, _0x34f77a);
    return (_0x3fec8f["computeBoundingBox"](), _0x3fec8f);
  }
  let _0x2c3d26 = [],
    _0x50fc5f = 0x0,
    _0x437bdd = _0x1e6198["sizeMm"] / (_0x5f15d6["data"]["resolution"] || 0x3e8);
  for (let _0x3d12bd of [..._0x1b821e]) {
    let _0x1aafa1 =
      ((_0x5f15d6["data"]["glyphs"][_0x3d12bd] || _0x5f15d6["data"]["glyphs"]["?"])?.["ha"] ||
        _0x1e6198["sizeMm"] * 0.5) * _0x437bdd;
    if (_0x3d12bd["trim"]()) {
      let _0x2ba184 = new _0x15acd(_0x3d12bd, _0x34f77a);
      (_0x2ba184["translate"](_0x50fc5f, 0x0, 0x0), _0x2c3d26["push"](_0x2ba184));
    }
    _0x50fc5f += _0x1aafa1 + _0x1e6198["letterSpacingMm"];
  }
  if (!_0x2c3d26["length"]) return null;
  let _0xe6cf14 = H(_0x2c3d26);
  for (let _0x448b6c of _0x2c3d26) _0x448b6c["dispose"]();
  return (_0xe6cf14["computeBoundingBox"](), _0xe6cf14);
}
function H(_0x5e99d1) {
  let _0x256176 = 0x0,
    _0x45891b = _0x5e99d1["map"]((_0x4968ea) => {
      let _0x42eb84 = _0x4968ea["index"] ? _0x4968ea["toNonIndexed"]() : _0x4968ea;
      return ((_0x256176 += _0x42eb84["attributes"]["position"]["count"]), _0x42eb84);
    }),
    _0x310b8b = new Float32Array(_0x256176 * 0x3),
    _0x888222 = 0x0;
  for (let _0x12f866 of _0x45891b) {
    let _0x59ef69 = _0x12f866["attributes"]["position"]["array"];
    (_0x310b8b["set"](_0x59ef69, _0x888222),
      (_0x888222 += _0x59ef69["length"]),
      _0x5e99d1["includes"](_0x12f866) || _0x12f866["dispose"]());
  }
  let _0x4a5fd6 = new _0x508ad3["BufferGeometry"]();
  return (
    _0x4a5fd6["setAttribute"]("position", new _0x508ad3["BufferAttribute"](_0x310b8b, 0x3)),
    _0x4a5fd6
  );
}
async function J(_0x33f931 = {}, _0xebf1e9 = {}) {
  let _0xdd6473 = U(_0x33f931),
    _0x1b69c2 = v(_0xdd6473["fontId"]),
    _0x26a9a5 = await $(_0xdd6473["fontId"]),
    _0x2efc67 = Z(_0xdd6473["fontId"], _0x26a9a5, _0xdd6473["text"]),
    _0x233a7b = _0xdd6473["text"]["split"]("\x0a"),
    _0x390b01 = [],
    _0x3ebf97 = 0x0;
  for (let _0x2a605e of _0x233a7b) {
    if (!_0x2a605e["trim"]()) {
      _0x390b01["push"]({ geom: null, width: 0x0 });
      continue;
    }
    let _0x4ada75 = j(_0x2a605e, _0x2efc67, _0xdd6473);
    if (!_0x4ada75 || !_0x4ada75["attributes"]["position"]?.["count"]) {
      (_0x4ada75?.["dispose"](), _0x390b01["push"]({ geom: null, width: 0x0 }));
      continue;
    }
    let _0x1a6c6d = _0x4ada75["boundingBox"],
      _0x26072c = _0x1a6c6d["max"]["x"] - _0x1a6c6d["min"]["x"];
    (_0x4ada75["translate"](-_0x1a6c6d["min"]["x"], 0x0, 0x0),
      _0x26072c > _0x3ebf97 && (_0x3ebf97 = _0x26072c),
      _0x390b01["push"]({ geom: _0x4ada75, width: _0x26072c }));
  }
  let _0x2fdcea = [],
    _0x398511 = _0xdd6473["sizeMm"] * _0xdd6473["lineHeight"],
    _0x133122 = _0x390b01["length"];
  for (let _0x127be0 = 0x0; _0x127be0 < _0x133122; _0x127be0++) {
    let _0x18b5cc = _0x390b01[_0x127be0];
    if (!_0x18b5cc["geom"]) continue;
    let _0x302c11 =
        _0xdd6473["align"] === "center"
          ? (_0x3ebf97 - _0x18b5cc["width"]) / 0x2
          : _0xdd6473["align"] === "right"
            ? _0x3ebf97 - _0x18b5cc["width"]
            : 0x0,
      _0x2336a6 = (_0x133122 - 0x1 - _0x127be0) * _0x398511;
    (_0x18b5cc["geom"]["translate"](_0x302c11, _0x2336a6, 0x0),
      _0x2fdcea["push"](_0x18b5cc["geom"]));
  }
  if (!_0x2fdcea["length"]) throw Error("当前输入的文字没有可生成的立体轮廓，请检查字符或更换字体");
  let _0x364c74 = H(_0x2fdcea);
  for (let _0x5925b2 of _0x2fdcea) _0x5925b2["dispose"]();
  (_0xdd6473["orientation"] === "standing" && _0x364c74["rotateX"](Math["PI"] / 0x2),
    _0x364c74["computeBoundingBox"]());
  let _0x1492ba = _0x364c74["boundingBox"],
    _0x25e5e6 = (_0x1492ba["min"]["x"] + _0x1492ba["max"]["x"]) / 0x2,
    _0x19aa3a = (_0x1492ba["min"]["y"] + _0x1492ba["max"]["y"]) / 0x2;
  (_0x364c74["translate"](-_0x25e5e6, -_0x19aa3a, -_0x1492ba["min"]["z"]),
    _0x364c74["computeBoundingBox"]());
  let _0xa8ab3d = _0x364c74["attributes"]["position"],
    _0x54d202 = _0xa8ab3d["count"],
    _0x3e7007 = new Array(_0x54d202 * 0x3);
  for (let _0x4f7a25 = 0x0; _0x4f7a25 < _0x54d202 * 0x3; _0x4f7a25++)
    _0x3e7007[_0x4f7a25] = Math["round"](_0xa8ab3d["array"][_0x4f7a25] * 0x3e8) / 0x3e8;
  let _0x5caec3 = new Array(_0x54d202);
  for (let _0x480ac1 = 0x0; _0x480ac1 < _0x54d202; _0x480ac1++) _0x5caec3[_0x480ac1] = _0x480ac1;
  let _0x147608 = _0x364c74["boundingBox"],
    _0x53aba7 = _0x147608["min"]
      ["toArray"]()
      ["map"]((_0x15de06) => Math["round"](_0x15de06 * 0x3e8) / 0x3e8),
    _0x4dbc3c = _0x147608["max"]
      ["toArray"]()
      ["map"]((_0x137649) => Math["round"](_0x137649 * 0x3e8) / 0x3e8),
    _0x43c506 = _0x4dbc3c["map"](
      (_0x5ad328, _0x31c3c7) => Math["round"]((_0x5ad328 - _0x53aba7[_0x31c3c7]) * 0x3e8) / 0x3e8,
    );
  _0x364c74["dispose"]();
  let _0x47a308 = W(JSON["stringify"](_0xdd6473)),
    _0x4a102d = _0xebf1e9["id"] || "text3d:" + _0x47a308 + ":" + Date["now"]()["toString"](0x24),
    _0x5c8379 = _0xdd6473["text"]["replace"](/\s+/g, "\x20")["trim"]()["slice"](0x0, 0x10);
  return {
    id: _0x4a102d,
    sku: "TEXT3D-" + _0x1b69c2["id"]["toUpperCase"](),
    name: "3D文字\x20·\x20" + _0x5c8379,
    category: "DECOR_TEXT",
    groupName: "3D文字（免费商用字体）",
    kind: "part",
    meshHash: "text3d-" + _0x47a308,
    textSpec: _0xdd6473,
    bounds: { min: _0x53aba7, max: _0x4dbc3c, size: _0x43c506 },
    meshData: {
      format: "alu-display-mesh",
      version: 0x1,
      units: "mm",
      axis: "Z",
      bounds: { min: _0x53aba7, max: _0x4dbc3c, size: _0x43c506 },
      parts: [{ name: "text-body", role: "text-body", positions: _0x3e7007, indices: _0x5caec3 }],
    },
  };
}
export { N as a, h as b, v as c, U as d, J as e };
