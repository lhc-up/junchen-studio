import {
  c as _0x16eebe,
  d as _0x3be4f4,
  h as _0x3f031c,
  v as _0x49ad45,
} from "./chunk-MDXOG4FA.js";
import { d as _0xf5fe48 } from "./chunk-7IOVTHGN.js";
import {
  Aa as _0x47d9ee,
  I as _0x4122a7,
  L as _0x2a996b,
  Qb as _0x1db517,
  U as _0x5eaee5,
  g as _0x860885,
  w as _0x1d1663,
  wa as _0x5181bc,
} from "./chunk-WOMNMX6Q.js";
import { l as _0x2519ee } from "./chunk-GISH4TRA.js";
import { a as _0x3c0f13 } from "./chunk-FDZ32DBG.js";
import { b as _0x46bbd1 } from "./chunk-KMEMMADF.js";
import * as _0x231cd4 from "three";
var wt = new Set(["line", "curve", "guide", "dimension"]),
  De = { 0x14: 0xe, 0x1e: 0x10, 0x28: 0x12 },
  qe = Object["freeze"]({
    bda457307048856dc1e44123: {
      series: "2020",
      sku: "1.10.020020.43LP",
      spec: "20\x20×\x2020\x20mm\x20四槽型材",
    },
    "6d9e02ab804ea5a78a5439b0": {
      series: "3030",
      sku: "1.11.030030.43LP",
      spec: "30\x20×\x2030\x20mm\x20四槽型材",
    },
  }),
  Y = (_0x400a27) => Math["round"](_0x400a27 * 0x186a0) / 0x186a0,
  Q = (_0x24e0ce) =>
    Number["isFinite"](_0x24e0ce) ? String(Number(_0x24e0ce["toFixed"](0x3))) : "—",
  k = (_0x59f228) =>
    Number["isFinite"](_0x59f228) ? String(Number(_0x59f228["toFixed"](0x1))) : "—",
  ce = (_0x5539c3) =>
    _0x5539c3 == null
      ? ""
      : String(_0x5539c3)
          ["replace"](/MAY-?CAD/gi, "")
          ["replace"](/ {2,}/g, "\x20")
          ["trim"](),
  X = (_0x3a233e) =>
    Math["abs"](
      _0x3a233e["reduce"](
        (_0xd04b1, _0x13a216, _0x37dddc) =>
          _0xd04b1 +
          _0x13a216[0x0] * _0x3a233e[(_0x37dddc + 0x1) % _0x3a233e["length"]][0x1] -
          _0x3a233e[(_0x37dddc + 0x1) % _0x3a233e["length"]][0x0] * _0x13a216[0x1],
        0x0,
      ),
    ) / 0x2,
  at = (_0x1f95dc) => [
    Math["max"](..._0x1f95dc["map"]((_0x59aaa4) => _0x59aaa4[0x0])) -
      Math["min"](..._0x1f95dc["map"]((_0xe43c2f) => _0xe43c2f[0x0])),
    Math["max"](..._0x1f95dc["map"]((_0x56f765) => _0x56f765[0x1])) -
      Math["min"](..._0x1f95dc["map"]((_0x713f8f) => _0x713f8f[0x1])),
  ],
  g = (_0x192431) => JSON["stringify"](_0x192431),
  Pe = (_0x8663b5, _0x576059, _0x39b49e) => {
    let _0x1d52c2 = new Set(
      _0x8663b5["filter"](_0x576059)["map"]((_0x1f3533) => _0x1f3533[_0x39b49e]),
    );
    return (_0x1d52c2["size"] === 0x1 && [..._0x1d52c2][0x0]) || null;
  },
  st = (_0x36a45c) => {
    let _0x53563a = _0x36a45c?.["kind"] === "profile" && _0x36a45c["bounds"]?.["size"];
    if (!Array["isArray"](_0x53563a)) return null;
    let [_0x229e54, _0x395dfe] = _0x53563a,
      _0x131018 = (_0x2d0c39, _0x2a506a) => Math["abs"](_0x2d0c39 - _0x2a506a) < 0.05;
    return _0x36a45c["abstractId"] === "PROF30-JLCFA-3090" &&
      _0x36a45c["sku"] === "TXCK-H6-3090" &&
      _0x131018(_0x229e54, 0x1e) &&
      _0x131018(_0x395dfe, 0x5a)
      ? "30\x20×\x2090\x20mm\x20铝型材"
      : [_0x229e54, _0x395dfe]["every"]((_0x1c5308) =>
            [0x14, 0x1e, 0x28]["some"]((_0x591157) => _0x131018(_0x1c5308, _0x591157)),
          )
        ? k(_0x229e54) + "\x20×\x20" + k(_0x395dfe) + "\x20mm\x20铝型材"
        : null;
  };
function kt(_0x1e8a31, _0x2bc6d1, _0x895756) {
  let _0x9d1874 = _0x1e8a31["materialId"] || _0x2bc6d1?.["materialId"] || null,
    _0x7e98a6 = {
      ..._0x2bc6d1?.["partMaterials"],
      ..._0x1e8a31["partMaterials"],
      ..._0x1e8a31["surfaceMaterials"],
    },
    _0x42fbdb = _0x1e8a31["materialId"]
      ? { ..._0x1e8a31["partMaterials"], ..._0x1e8a31["surfaceMaterials"] }
      : _0x7e98a6,
    _0xe60e81 = [_0x9d1874, ...Object["values"](_0x42fbdb)]["filter"](Boolean);
  if (!_0xe60e81["length"] && _0x2bc6d1?.["pegboard"]?.["material"]) {
    let _0xc6dbce = { metal: "金属", wood: "木材", acrylic: "亚克力" };
    return {
      key: g(["pegboard", _0x2bc6d1["pegboard"]["material"]]),
      label: _0xc6dbce[_0x2bc6d1["pegboard"]["material"]] || _0x2bc6d1["pegboard"]["material"],
    };
  }
  if (!_0xe60e81["length"])
    return {
      key: g([_0x1e8a31["color"] ?? null, _0x2bc6d1?.["meshHash"] ?? null]),
      label: _0x1e8a31["color"] ? "对象原色\x20" + _0x1e8a31["color"] : "材质未指定",
    };
  let _0x7989cb = {
    ..._0x46bbd1,
    ..._0x2bc6d1?.["resources"]?.["materials"],
    ..._0x895756["materials"],
  };
  return {
    key: g([
      _0x9d1874,
      _0x42fbdb,
      _0xe60e81["map"]((_0x4db22e) => _0x7989cb[_0x4db22e] || _0x4db22e),
    ]),
    label:
      [...new Set(_0xe60e81["map"]((_0x3a6045) => _0x7989cb[_0x3a6045]?.["name"] || _0x3a6045))][
        "join"
      ]("、") + (Object["keys"](_0x42fbdb)["length"] ? "（分件/表面）" : ""),
  };
}
function Mt(_0x169bc8, _0x5a44bc) {
  if (_0x5a44bc?.["bounds"]) {
    let _0x1e33c1 = [..._0x5a44bc["bounds"]["min"]],
      _0x285489 = [..._0x5a44bc["bounds"]["max"]];
    return (
      _0x5a44bc["kind"] === "profile" && (_0x285489[0x2] = 0x1),
      { min: _0x1e33c1, max: _0x285489 }
    );
  }
  if (_0x169bc8["type"] === "panel") return { min: [0x0, 0x0, 0x0], max: [..._0x169bc8["size"]] };
  if (_0x169bc8["type"] === "face") {
    let _0x20b9ce = _0x169bc8["polygon"]["map"]((_0x260fbd) => _0x260fbd[0x0]),
      _0x249ec6 = _0x169bc8["polygon"]["map"]((_0x593b1c) => _0x593b1c[0x1]);
    return {
      min: [
        Math["min"](..._0x20b9ce),
        Math["min"](..._0x249ec6),
        Math["min"](0x0, _0x169bc8["depth"]),
      ],
      max: [
        Math["max"](..._0x20b9ce),
        Math["max"](..._0x249ec6),
        Math["max"](0x0, _0x169bc8["depth"]),
      ],
    };
  }
  return null;
}
function It(_0x171e61, _0x43e26f) {
  let _0x3a9e63 = new _0x231cd4["Box3"]();
  for (let _0x3292cc of _0x171e61) {
    let _0xdeabfa = Mt(_0x3292cc, _0x43e26f["definitions"][_0x3292cc["componentId"]]);
    _0xdeabfa &&
      _0x3a9e63["union"](
        new _0x231cd4["Box3"](
          new _0x231cd4["Vector3"](..._0xdeabfa["min"]),
          new _0x231cd4["Vector3"](..._0xdeabfa["max"]),
        )["applyMatrix4"](_0x3c0f13(_0x3292cc, _0x43e26f)),
      );
  }
  return _0x3a9e63["isEmpty"]()
    ? "未提供"
    : _0x3a9e63["getSize"](new _0x231cd4["Vector3"]())["toArray"]()["map"](k)["join"]("\x20×\x20") +
        "\x20mm（外形尺寸）";
}
function Nt(_0x13e0f3, _0x185e64) {
  if (_0x13e0f3["kind"] === "tapAnnotation")
    return [
      "tap",
      _0x13e0f3["end"],
      _0x13e0f3["localXY"]?.["map"](Y),
      _0x13e0f3["thread"],
      Y(_0x13e0f3["effectiveDepthMm"]),
    ];
  let _0x457500 = _0x13e0f3["localOrigin"]?.["map"]((_0x22aa88, _0x1258a7) =>
    Y(_0x1258a7 === 0x2 && _0x13e0f3["endAnchor"] ? _0x22aa88 + _0x185e64["length"] : _0x22aa88),
  );
  return [
    _0x13e0f3["kind"],
    _0x457500,
    _0x13e0f3["localAxis"]?.["map"](Y),
    Object["fromEntries"](
      Object["entries"](_0x13e0f3["parameters"] || {})
        ["sort"]()
        ["map"](([_0x1d2d4c, _0x37ccb5]) => [
          _0x1d2d4c,
          typeof _0x37ccb5 == "number" ? Y(_0x37ccb5) : _0x37ccb5,
        ]),
    ),
  ];
}
function Et(_0x47531b, _0x1fe500) {
  if (_0x47531b["kind"] === "tapAnnotation")
    return (
      (_0x47531b["end"] === "A" ? "起点" : "末端") +
      "攻丝，端面\x20XY\x20" +
      _0x47531b["localXY"]?.["map"](Q)["join"]("/") +
      "\x20mm，有效深度\x20" +
      Q(_0x47531b["effectiveDepthMm"]) +
      "\x20mm"
    );
  let _0x4ca629 = _0x47531b["localOrigin"]
      ?.["map"]((_0x1d5ef1, _0x448c39) =>
        Q(
          _0x448c39 === 0x2 && _0x47531b["endAnchor"] ? _0x1d5ef1 + _0x1fe500["length"] : _0x1d5ef1,
        ),
      )
      ["join"]("/"),
    _0x3caf95 = _0x47531b["parameters"] || {},
    _0x24eaf3 = _0x47531b["localAxis"] || [],
    _0x7c166f =
      _0x47531b["face"] ||
      { "-1,0,0": "A", "0,-1,0": "B", "1,0,0": "C", "0,1,0": "D" }[_0x24eaf3["join"](",")] ||
      "侧面待核实",
    _0x30a0ea =
      { throughHole: "通孔", accessHole: "工具通孔", counterbore: "沉孔", crossBlind: "盲孔" }[
        _0x47531b["kind"]
      ] || _0x47531b["kind"];
  return (
    _0x7c166f +
    "\x20面" +
    _0x30a0ea +
    "，局部\x20XYZ\x20" +
    _0x4ca629 +
    "\x20mm，孔径\x20" +
    Q(_0x3caf95["diameter"]) +
    "\x20mm，深度\x20" +
    Q(_0x3caf95["depth"]) +
    "\x20mm" +
    (_0x3caf95["secondDiameter"]
      ? "，沉孔径\x20" +
        Q(_0x3caf95["secondDiameter"]) +
        "\x20mm，沉深\x20" +
        Q(_0x3caf95["secondDepth"]) +
        "\x20mm"
      : "")
  );
}
function zt(_0x1078c5, _0x4f71b9) {
  let _0x568e65 = (_0x1078c5["scale"] || [0x1, 0x1, 0x1])["map"](Math["abs"]);
  if (_0x1078c5["type"] === "face")
    return {
      key: g([
        _0x1078c5["polygon"],
        _0x1078c5["holes"] || [],
        _0x1078c5["depth"],
        _0x568e65,
        ...(_0x1078c5["pegboard"] ? [_0x1078c5["pegboard"]] : []),
      ]),
      size: [...at(_0x1078c5["polygon"]), Math["abs"](_0x1078c5["depth"])]["map"](
        (_0x3028ae, _0x4a78fe) => _0x3028ae * _0x568e65[_0x4a78fe],
      ),
      areaMm2:
        (X(_0x1078c5["polygon"]) -
          (_0x1078c5["holes"] || [])["reduce"](
            (_0x27ae62, _0x29afe2) => _0x27ae62 + X(_0x29afe2),
            0x0,
          )) *
        _0x568e65[0x0] *
        _0x568e65[0x1],
    };
  let _0xcf604d =
    _0x1078c5["type"] === "panel" ? _0x1078c5["size"] : _0x4f71b9?.["bounds"]?.["size"];
  return {
    key: g([
      _0x1078c5["type"],
      _0xcf604d,
      _0x568e65,
      _0x4f71b9?.["meshHash"] || _0x4f71b9?.["sourceHash"] || null,
      ...(_0x1078c5["pegboard"] ? [_0x1078c5["pegboard"]] : []),
    ]),
    size: _0xcf604d?.["map"]((_0x103e9a, _0x42b8f5) => _0x103e9a * _0x568e65[_0x42b8f5]),
    areaMm2:
      _0x1078c5["type"] === "panel"
        ? _0x1078c5["size"][0x0] * _0x1078c5["size"][0x1] * _0x568e65[0x0] * _0x568e65[0x1]
        : _0x4f71b9?.["kind"] === "board"
          ? _0x4f71b9["pegboard"]["width"] *
            _0x4f71b9["pegboard"]["height"] *
            _0x568e65[0x0] *
            _0x568e65[0x1]
          : null,
  };
}
function Dt(_0x4267d7, _0x4d6ab7, _0x12c17a) {
  let _0x1c648f = new Map(),
    _0x17c77b = [];
  for (let _0x257db0 of _0x4267d7)
    for (let _0x5c74fe of _0x257db0["members"]) {
      let _0x3ba185 = {
        position: _0x257db0["position"],
        partNumber: _0x5c74fe["partNumber"] || "",
        lengthMm: _0x5c74fe["length"],
        entityId: _0x5c74fe["id"],
      };
      if (_0x3ba185["lengthMm"] + _0x12c17a > _0x4d6ab7 + 1e-8) {
        _0x17c77b["push"]({ ..._0x3ba185, reason: "超原料长，待调整" });
        continue;
      }
      let _0x1e4270 = _0x257db0["stockKey"];
      (_0x1c648f["has"](_0x1e4270) ||
        _0x1c648f["set"](_0x1e4270, {
          name: _0x257db0["stockName"],
          sku: _0x257db0["code"],
          material: _0x257db0["material"],
          pieces: [],
        }),
        _0x1c648f["get"](_0x1e4270)["pieces"]["push"](_0x3ba185));
    }
  let _0x3356c2 = [],
    _0x4ec2f8 = 0x0,
    _0x2e6012 = 0x0,
    _0x36dd17 = 0x0,
    _0x1d12a5 = 0x0;
  for (let _0x343442 of _0x1c648f["values"]()) {
    let _0x200608 = [];
    for (let _0x39e167 of _0x343442["pieces"]["sort"](
      (_0x59f2b1, _0xfe118a) =>
        _0xfe118a["lengthMm"] - _0x59f2b1["lengthMm"] ||
        _0x59f2b1["position"] - _0xfe118a["position"],
    )) {
      let _0x58a766 = null,
        _0x136e37 = 0x1 / 0x0;
      for (let _0x5c3c4c of _0x200608) {
        let _0x1f06d9 = _0x5c3c4c["remainingMm"] - _0x39e167["lengthMm"] - _0x12c17a;
        _0x1f06d9 >= -1e-8 &&
          _0x1f06d9 < _0x136e37 &&
          ((_0x58a766 = _0x5c3c4c), (_0x136e37 = _0x1f06d9));
      }
      (_0x58a766 ||
        ((_0x58a766 = { number: _0x200608["length"] + 0x1, cuts: [], remainingMm: _0x4d6ab7 }),
        _0x200608["push"](_0x58a766)),
        _0x58a766["cuts"]["push"](_0x39e167),
        (_0x58a766["remainingMm"] = Y(
          _0x58a766["remainingMm"] - _0x39e167["lengthMm"] - _0x12c17a,
        )));
    }
    _0x4ec2f8 += _0x200608["length"];
    for (let _0x560a05 of _0x200608) {
      _0x1d12a5 += _0x560a05["remainingMm"];
      for (let _0x2b211f of _0x560a05["cuts"])
        ((_0x2e6012 += _0x2b211f["lengthMm"]), (_0x36dd17 += _0x12c17a));
    }
    (_0x3356c2["push"]({ ..._0x343442, bars: _0x200608 }), delete _0x3356c2["at"](-0x1)["pieces"]);
  }
  return {
    stockLengthMm: _0x4d6ab7,
    kerfMm: _0x12c17a,
    groups: _0x3356c2,
    oversized: _0x17c77b,
    stockCount: _0x4ec2f8,
    netLengthMm: Y(_0x2e6012),
    kerfLossMm: Y(_0x36dd17),
    offcutMm: Y(_0x1d12a5),
    utilization: _0x4ec2f8 ? Y((_0x2e6012 / (_0x4ec2f8 * _0x4d6ab7)) * 0x64) : null,
  };
}
function qt(_0x440716, _0x49b0bc) {
  let _0x49cbeb = new Map(
      _0x440716["flatMap"]((_0x4c7bc8) => _0x49b0bc["get"](_0x4c7bc8["id"]) || [])["map"](
        (_0x3998ed) => [_0x3998ed["key"], _0x3998ed],
      ),
    ),
    _0x2b70fa = new Map();
  for (let _0x597a6b of _0x49cbeb["values"]())
    (_0x2b70fa["has"](_0x597a6b["position"]) ||
      _0x2b70fa["set"](_0x597a6b["position"], { ..._0x597a6b, quantity: 0x0 }),
      (_0x2b70fa["get"](_0x597a6b["position"])["quantity"] += _0x597a6b["quantity"]));
  return [..._0x2b70fa["values"]()]["map"](
    (_0x265d38) =>
      "位置\x20" +
      _0x265d38["position"] +
      "\x20" +
      _0x265d38["name"] +
      "\x20×\x20" +
      _0x265d38["quantity"],
  );
}
function Pt(_0x40291c, _0x1a072f, _0x1e9a6d = { materials: {} }) {
  if (!_0x40291c?.["drawerSpec"] || !_0x1a072f) return [];
  let _0x37c01b = {
      ..._0x46bbd1,
      ..._0x40291c["resources"]?.["materials"],
      ..._0x1e9a6d["materials"],
    },
    _0x4df6ce = 0x0;
  for (let _0x17897b of _0x1e9a6d["entities"] || []) {
    let _0x1c9b8a = String(_0x17897b?.["partNumber"] || "")["match"](/^P(\d+)$/i);
    _0x1c9b8a && (_0x4df6ce = Math["max"](_0x4df6ce, Number(_0x1c9b8a[0x1])));
  }
  let _0x909dbe = 0x0;
  for (let _0x48d62e of _0x1e9a6d["entities"] || []) {
    if (_0x48d62e["id"] === _0x1a072f["id"]) break;
    let _0x2fe82c = _0x1e9a6d["definitions"]?.[_0x48d62e["componentId"]];
    _0x2fe82c?.["drawerSpec"] &&
      (_0x909dbe += (_0x2fe82c["meshData"]?.["parts"] || [])["filter"](
        (_0x1daad1) => _0x1daad1["role"] === "reference-profile",
      )["length"]);
  }
  let _0x12e5b0 = 0x0;
  return (_0x40291c["meshData"]?.["parts"] || [])["flatMap"]((_0x46ca01, _0x3cb562) => {
    if (_0x46ca01["role"] !== "reference-profile") return [];
    let _0x11bd85 = _0x46ca01["cutSize"]?.[0x0];
    if (!Number["isFinite"](_0x11bd85) || _0x11bd85 <= 0x0)
      throw Error("抽屉型材长度无效，无法导出");
    let _0x40425f =
      _0x1a072f["partMaterials"]?.[String(_0x3cb562)] ||
      _0x1a072f["materialId"] ||
      _0x40291c["partMaterials"]?.[String(_0x3cb562)] ||
      _0x40291c["materialId"] ||
      "aluminum-natural";
    _0x12e5b0++;
    let _0x3827e2 = _0x4df6ce + _0x909dbe + _0x12e5b0,
      _0x240f58 = _0x46ca01["cutSize"][0x1] + "x" + _0x46ca01["cutSize"][0x2] + ",\x204F,\x20LP";
    return [
      {
        id: _0x1a072f["id"] + ":rod:" + (_0x3cb562 + 0x1),
        parentId: _0x1a072f["id"],
        partIndex: _0x3cb562,
        partNumber: "P" + String(_0x3827e2)["padStart"](0x3, "0"),
        length: _0x11bd85,
        lengthMm: _0x11bd85,
        materialId: _0x40425f,
        material: _0x37c01b[_0x40425f]?.["name"] || _0x40425f,
        profileSourceId: _0x46ca01["profileSourceId"],
        code:
          _0x46ca01["profileSourceId"] === "bda457307048856dc1e44123"
            ? "1.10.020020.43LP"
            : _0x40291c["sku"],
        stockName:
          _0x240f58 +
          "｜" +
          _0x46ca01["cutSize"][0x1] +
          "\x20×\x20" +
          _0x46ca01["cutSize"][0x2] +
          "\x20mm\x20截面",
        sectionLabel: _0x240f58,
        sectionDims: [_0x46ca01["cutSize"][0x1], _0x46ca01["cutSize"][0x2]],
        tappedEnds: _0x46ca01["tappedEnds"] || 0x0,
        tapThread:
          _0x46ca01["tapThread"] ||
          (_0x46ca01["profileSourceId"] === "bda457307048856dc1e44123" ? "M6x1.0" : null),
        referenceOnly: !!_0x46ca01["referenceOnly"],
      },
    ];
  });
}
function Qt(
  _0x1d40bf,
  {
    recipes: _0x27e6bb,
    metadata: _0x2c55a9 = {},
    stockLength: _0x64a165 = 0x1770,
    kerf: _0x5378dc = 3.5,
    entityIds: _0x3b3167,
  } = {},
) {
  if (
    !_0x1d40bf ||
    !Array["isArray"](_0x1d40bf["entities"]) ||
    !_0x1d40bf["definitions"] ||
    !Array["isArray"](_0x1d40bf["connections"] || [])
  )
    throw Error("工程结构不完整，无法导出清单");
  if (
    !Number["isFinite"](_0x64a165) ||
    _0x64a165 <= 0x0 ||
    !Number["isFinite"](_0x5378dc) ||
    _0x5378dc < 0x0
  )
    throw Error("原料长必须为正数，锯缝必须为非负数");
  let _0x5e076b = new Set(
      _0x3b3167 || _0x1d40bf["entities"]["map"]((_0x41583e) => _0x41583e["id"]),
    ),
    _0xcafd00 = _0x1d40bf["entities"]["filter"](
      (_0x3320d0) =>
        _0x5e076b["has"](_0x3320d0["id"]) && !_0x3320d0["hidden"] && !wt["has"](_0x3320d0["type"]),
    ),
    _0x42dda0 = new Map(_0xcafd00["map"]((_0x62ee11) => [_0x62ee11["id"], _0x62ee11])),
    _0x35109e = _0xcafd00["filter"](
      (_0x600e29) => _0x1d40bf["definitions"][_0x600e29["componentId"]]?.["kind"] === "profile",
    );
  for (let _0x3baa13 of _0x35109e)
    if (!Number["isFinite"](_0x3baa13["length"]) || _0x3baa13["length"] <= 0x0)
      throw Error(
        "型材\x20" + (_0x3baa13["partNumber"] || _0x3baa13["id"]) + "\x20长度无效，无法导出",
      );
  let _0x202047 = _0x49ad45(_0x1d40bf, _0x27e6bb, {
      ownerIds: _0x35109e["map"]((_0xb50088) => _0xb50088["id"]),
    }),
    _0x48c120 = _0x202047["issues"]["filter"](
      (_0x526bf9) =>
        !_0x526bf9["ownerEntityId"] ||
        _0x42dda0["has"](_0x526bf9["ownerEntityId"]) ||
        _0x526bf9["ownerEntityIds"]?.["some"]((_0x41c829) => _0x42dda0["has"](_0x41c829)),
    ),
    _0x4ad095 = new Map();
  for (let _0x305f5b of _0x48c120)
    for (let _0x303afc of _0x305f5b["ownerEntityIds"] || [_0x305f5b["ownerEntityId"]])
      _0x303afc &&
        (_0x4ad095["has"](_0x303afc) || _0x4ad095["set"](_0x303afc, []),
        _0x4ad095["get"](_0x303afc)["push"](_0x305f5b["reason"]));
  let _0x5f510f = new Map(),
    _0x162e83 = (_0x1db121, _0x300966) => {
      !_0x42dda0["has"](_0x1db121) ||
        !_0x42dda0["has"](_0x300966) ||
        (_0x5f510f["has"](_0x1db121) || _0x5f510f["set"](_0x1db121, new Set()),
        _0x5f510f["get"](_0x1db121)["add"](_0x300966));
    };
  for (let _0x19b2aa of _0x1d40bf["connections"] || []) {
    let _0x1f7691 = [
      _0x19b2aa["srcEntityId"],
      _0x19b2aa["dstEntityId"],
      _0x19b2aa["hostEntityId"],
      ...(_0x19b2aa["profileIds"] || []),
      ...(_0x19b2aa["connectorEntityIds"] || []),
      ...(_0x19b2aa["hardware"] || [])["map"]((_0xb2b3c9) => _0xb2b3c9["entityId"]),
    ]["filter"](Boolean);
    for (let _0x21c76b of _0x1f7691)
      for (let _0x1fd0d3 of _0x1f7691) _0x21c76b !== _0x1fd0d3 && _0x162e83(_0x21c76b, _0x1fd0d3);
  }
  for (let _0x9120c8 of _0xcafd00)
    if (_0x9120c8["railMount"]) {
      for (let _0x5a48d1 of [
        _0x9120c8["railMount"]["fixedHostId"],
        _0x9120c8["railMount"]["movingHostId"],
      ])
        (_0x162e83(_0x9120c8["id"], _0x5a48d1), _0x162e83(_0x5a48d1, _0x9120c8["id"]));
    }
  for (let _0x4bb84c of _0xcafd00)
    if (_0x4bb84c["boardFastenerMount"]) {
      for (let _0x4695d5 of [
        _0x4bb84c["boardFastenerMount"]["boardId"],
        _0x4bb84c["boardFastenerMount"]["referenceProfileId"],
      ])
        (_0x162e83(_0x4bb84c["id"], _0x4695d5), _0x162e83(_0x4695d5, _0x4bb84c["id"]));
    }
  let _0x59f368 = { profiles: [], accessories: [], boards: [] },
    _0x2c1049 = _0xcafd00["filter"]((_0x1e35de) => _0x1e35de["sourceAssemblyPart"]),
    _0x5c5d1b = (_0x1aa441) =>
      _0x1d40bf["definitions"][_0x1aa441["componentId"]]?.["meshData"]?.["parts"]?.[0x0],
    _0x38f51a = _0xf5fe48(_0x1d40bf),
    _0x1f73ba = new Map(_0x38f51a["boards"]["map"]((_0x15e107) => [_0x15e107["id"], _0x15e107])),
    _0xd21bbc = new Map(
      _0x38f51a["boards"]["map"]((_0x1d573d) => [_0x1d573d["entityId"], _0x1d573d]),
    ),
    _0x17137a = new Map(
      _0x38f51a["issues"]["map"]((_0x2a1476) => [_0x2a1476["entityId"], _0x2a1476["reason"]]),
    ),
    _0x11bdda = (_0x2c2591) =>
      _0x2c1049["filter"]((_0x380084) => _0x2c2591(_0x380084, _0x5c5d1b(_0x380084)))["length"],
    _0x9cb329 = new Map();
  for (let _0xf3df71 of _0x2c1049) {
    let _0x3e0988 = _0x5c5d1b(_0xf3df71),
      _0x2c466e = _0xf3df71["sourceAssemblyPart"],
      _0x19be9d = _0x3e0988?.["role"] || _0x2c466e["role"],
      _0x2f7f90 =
        _0x2c466e["kind"] +
        ":" +
        _0x2c466e["sourceEntityId"] +
        ":" +
        (_0x3e0988?.["connectorSeries"] || _0x3e0988?.["shelfSupportSeries"] || "");
    (_0x19be9d === "cube-body" ||
      _0x19be9d === "door-cube-body" ||
      _0x19be9d === "shelf-support-shelf-body") &&
      _0x9cb329["set"](
        _0x2f7f90 + ":" + _0x19be9d,
        _0x11bdda(
          (_0x4d237c, _0x4e171b) =>
            _0x4d237c["sourceAssemblyPart"]["kind"] === _0x2c466e["kind"] &&
            _0x4d237c["sourceAssemblyPart"]["sourceEntityId"] === _0x2c466e["sourceEntityId"] &&
            (_0x4e171b?.["connectorSeries"] || _0x4e171b?.["shelfSupportSeries"] || "") ===
              (_0x3e0988?.["connectorSeries"] || _0x3e0988?.["shelfSupportSeries"] || "") &&
            (_0x4e171b?.["role"] || _0x4d237c["sourceAssemblyPart"]["role"]) === _0x19be9d,
        ),
      );
  }
  let _0x4fc23c = new Map(),
    _0x55c092 = new Map();
  for (let _0x48ed0a of _0xcafd00) {
    let _0x2fafc3 = _0x1d40bf["definitions"][_0x48ed0a["componentId"]];
    (_0x2fafc3?.["cornerBracketProductCode"] && _0x860885(_0x2fafc3),
      _0x2fafc3?.["slotPlateSpec"] && _0x1d1663(_0x2fafc3));
    let _0x1d5ca8 = kt(_0x48ed0a, _0x2fafc3, _0x1d40bf),
      _0x407cb9 = zt(_0x48ed0a, _0x2fafc3),
      _0x10af82 = _0x2fafc3?.["kind"] === "profile",
      _0x11f7fd =
        _0x48ed0a["type"] === "panel" ||
        _0x48ed0a["type"] === "face" ||
        _0x2fafc3?.["kind"] === "board",
      _0xd9f79a = _0x10af82 ? "profiles" : _0x11f7fd ? "boards" : "accessories";
    if (_0x2fafc3?.["drawerHandleSpec"]) {
      let _0x3e4f22 = _0x2fafc3["drawerHandleSpec"],
        _0x3f548b = _0x48ed0a["drawerHandleMount"]?.["drawerId"]
          ? _0x42dda0["get"](_0x48ed0a["drawerHandleMount"]["drawerId"])
          : null,
        _0x55266c =
          (_0x48ed0a["drawerHandleMount"]?.["drawerKind"] ||
            _0x1d40bf["definitions"][_0x3f548b?.["componentId"]]?.["drawerSpec"]?.["kind"]) ===
          "aluminum-acrylic",
        _0x47a5c8 = _0x3e4f22["holeCount"] === 0x1 ? 0x1 : 0x2;
      (_0x59f368["accessories"]["push"]({
        key: g(["drawer-handle", _0x2fafc3["id"]]),
        entity: _0x48ed0a,
        code: _0x2fafc3["sku"],
        name: _0x3e4f22["name"],
        accessorySpec: _0x55266c
          ? _0x3e4f22["specLabel"] +
            "\x20·\x20铝框抽屉配\x20M4×10\x20沉头螺丝×" +
            _0x47a5c8 +
            "\x20+\x2020M4\x20T型螺母×" +
            _0x47a5c8
          : _0x3e4f22["specLabel"],
        material: "304不锈钢",
        unit: "个",
        notes: [
          _0x55266c
            ? "配\x202020\x20滑轨同款沉头内六角螺钉\x20M4×10（" +
              _0x47a5c8 +
              "枚）+\x2020M4\x20T型螺母（" +
              _0x47a5c8 +
              "枚）"
            : _0x48ed0a["handleDrills"]?.["length"]
              ? "抽面打孔\x20" +
                _0x48ed0a["handleDrills"]["length"] +
                "\x20处（Ø" +
                _0x48ed0a["handleDrills"][0x0]["diameter"] +
                "\x20mm），含配套拉手螺丝"
              : "抽屉拉手",
        ],
        status: "",
        kind: "drawer-handle",
      }),
        _0x55266c &&
          _0x59f368["accessories"]["push"](
            {
              key: g(["drawer-rail-screw", 0x14, 0xa]),
              entity: _0x48ed0a,
              code: "—",
              name: "沉头内六角螺钉\x20M4×10",
              accessorySpec: "20系铝框拉手/滑轨通用沉头内六角螺钉",
              material: "碳钢/不锈钢",
              quantity: _0x47a5c8,
              unit: "枚",
              notes: ["铝型材抽屉拉手安装配套（与2020滑轨同款）"],
              status: "",
              kind: "drawer-rail-screw",
            },
            {
              key: g(["drawer-rail-t-nut", 0x14]),
              entity: _0x48ed0a,
              code: "—",
              name: "20M4\x20T型螺母",
              accessorySpec: "欧标2020型材\x20M4\x20T型螺母（与滑轨同款）",
              material: "碳钢镀镍",
              quantity: _0x47a5c8,
              unit: "枚",
              notes: ["铝型材抽屉拉手安装配套（与2020滑轨同款）"],
              status: "",
              kind: "drawer-rail-t-nut",
            },
          ));
      continue;
    }
    if (_0x2fafc3?.["acrylicOverlaySpec"]) {
      let _0x1b0e19 = _0x2fafc3["acrylicOverlaySpec"];
      (_0x59f368["accessories"]["push"]({
        key: g(["acrylic-overlay-screw", _0x1b0e19["screwSku"]]),
        entity: _0x48ed0a,
        code: _0x1b0e19["screwSku"],
        name: _0x1b0e19["screwName"],
        accessorySpec:
          "ISO\x207380\x20半圆头内六角螺丝\x20·\x20" +
          _0x1b0e19["thread"] +
          "×" +
          _0x1b0e19["screwLengthMm"] +
          "\x20mm（" +
          _0x1b0e19["label"] +
          "亚克力平铺固定，板厚\x20" +
          _0x1b0e19["boardThicknessMm"] +
          "\x20mm，通孔\x20Ø" +
          _0x1b0e19["holeDiameterMm"] +
          "）",
        material: "304不锈钢",
        unit: "颗",
        notes: ["亚克力平铺固定配套半圆头螺丝"],
        status: "",
        kind: "acrylic-overlay-screw",
      }),
        _0x59f368["accessories"]["push"]({
          key: g(["acrylic-overlay-nut", _0x1b0e19["nutSku"]]),
          entity: _0x48ed0a,
          code: _0x1b0e19["nutSku"],
          name: _0x1b0e19["nutName"],
          accessorySpec:
            _0x1b0e19["label"] +
            "\x20T型螺母\x20·\x20" +
            _0x1b0e19["thread"] +
            "（亚克力平铺固定）",
          material: "碳钢镀镍",
          unit: "颗",
          notes: ["亚克力平铺固定配套\x20T\x20型螺母"],
          status: "",
          kind: "acrylic-overlay-nut",
        }));
      continue;
    }
    if (_0x2fafc3?.["shaftGuardSpec"]) {
      _0x47d9ee(_0x2fafc3);
      let _0x29b9fc = _0x2fafc3["shaftGuardSpec"],
        _0x3d7252 = _0x29b9fc["kind"] === "shaft",
        _0x3bd9b3 = _0x48ed0a["scale"]?.["some"](
          (_0x5ccc54) => Math["abs"](Math["abs"](_0x5ccc54) - 0x1) > 0.000001,
        ),
        _0x407246 = _0x3d7252 && !_0x3bd9b3 ? _0x29b9fc["lengthMm"] : null;
      if (_0x29b9fc["kind"] === "cross-clamp") {
        let [_0x263f1f, _0x4f080d] = _0x29b9fc["diameters"],
          _0x210de8 =
            _0x263f1f === _0x4f080d
              ? _0x263f1f + "×" + _0x4f080d + "同径光轴固定夹"
              : _0x263f1f + "×" + _0x4f080d + "异径光轴固定夹",
          _0x6f2c16 = _0x29b9fc["fastenerLengthMm"]
            ? "M" + _0x29b9fc["fastenerThread"] + "×" + _0x29b9fc["fastenerLengthMm"]
            : "M" + _0x29b9fc["fastenerThread"],
          _0x422419 = _0x29b9fc["bodyHeightMm"] ?? _0x29b9fc["bodySideMm"],
          _0x56b5e2 =
            _0x29b9fc["series"] === "DFV"
              ? _0x210de8 +
                "\x20·\x20外方\x20" +
                _0x29b9fc["bodySideMm"] +
                "×" +
                _0x422419 +
                "×" +
                _0x29b9fc["bodyWidthMm"] +
                "\x20mm\x20·\x20孔距\x20" +
                _0x29b9fc["axisSpacingMm"] +
                "\x20mm\x20·\x20锁紧螺丝\x20" +
                _0x6f2c16
              : _0x2fafc3["sku"] +
                "\x20·\x20Ø" +
                _0x263f1f +
                "\x20×\x20Ø" +
                _0x4f080d +
                "\x20mm\x20·\x2090°\x20·\x20孔距\x20" +
                _0x29b9fc["axisSpacingMm"] +
                "\x20mm\x20·\x20锁紧螺纹\x20" +
                _0x6f2c16;
        _0x59f368["accessories"]["push"]({
          key: g([_0x2fafc3["id"], _0x1d5ca8["key"], !!_0x3bd9b3]),
          entity: _0x48ed0a,
          code: _0x2fafc3["sku"],
          name: _0x210de8,
          accessorySpec: _0x56b5e2,
          material: _0x1d5ca8["label"],
          unit: "套",
          notes: [_0x3bd9b3 ? "模型已缩放，请重新放置并核对尺寸" : "从光轴端部穿入"],
          status: "待实配",
          kind: "shaft-guard-cross-clamp",
        });
        continue;
      }
      if (_0x29b9fc["kind"] === "mount-screw" || _0x29b9fc["kind"] === "slot-nut") {
        let _0x1d1132 = _0x29b9fc["kind"] === "mount-screw",
          _0x297fe2 = _0x1d1132 ? "shaft-guard-screw" : "shaft-guard-nut",
          _0x15ff39 = _0x2fafc3["sku"];
        if (_0x1d1132 && _0x29b9fc["thread"] === 0x5) {
          let _0x49c9a2 = _0x48ed0a["shaftGuardMountSeries"];
          if (!_0x49c9a2 && _0x48ed0a["groupId"]) {
            let _0x4e5a73 = _0x1d40bf["entities"]["filter"](
              (_0xaeea99) =>
                _0xaeea99["groupId"] === _0x48ed0a["groupId"] &&
                Number["isInteger"](_0xaeea99["shaftGuardMountSeries"]),
            );
            if (_0x4e5a73["length"]) {
              let _0x16a40c = 0x1 / 0x0;
              for (let _0xb5dab1 of _0x4e5a73) {
                let _0x227dcb =
                  (_0xb5dab1["position"][0x0] - _0x48ed0a["position"][0x0]) ** 0x2 +
                  (_0xb5dab1["position"][0x1] - _0x48ed0a["position"][0x1]) ** 0x2 +
                  (_0xb5dab1["position"][0x2] - _0x48ed0a["position"][0x2]) ** 0x2;
                _0x227dcb < _0x16a40c &&
                  ((_0x16a40c = _0x227dcb), (_0x49c9a2 = _0xb5dab1["shaftGuardMountSeries"]));
              }
            }
          }
          De[_0x49c9a2] && (_0x15ff39 = "M5×" + De[_0x49c9a2]);
        }
        _0x59f368["accessories"]["push"]({
          key: g(_0x3bd9b3 ? [_0x297fe2, _0x15ff39, "scaled"] : [_0x297fe2, _0x15ff39]),
          entity: _0x48ed0a,
          code: _0x15ff39,
          name: _0x1d1132 ? "内六角杯头螺丝\x20" + _0x15ff39 : _0x15ff39 + "\x20T\x20型螺母",
          accessorySpec: _0x15ff39,
          ...(_0x1d1132
            ? {}
            : {
                accessorySeries: String(_0x29b9fc["series"])["repeat"](0x2),
                accessoryThread: "M" + _0x29b9fc["thread"],
              }),
          material: "牌号待确认",
          unit: "颗",
          notes: [
            _0x3bd9b3
              ? "模型已缩放，请重新放置并核对尺寸"
              : _0x1d1132
                ? "按型材系列配套（20系\x20M5×14\x20/\x2030系\x20M5×16\x20/\x2040系\x20M5×18）"
                : "按实际槽型选购",
          ],
          status: "待实配",
          kind: _0x297fe2,
        });
        continue;
      }
      let _0x16cb65 = _0x3d7252
          ? "Ø" +
            _0x29b9fc["diameter"] +
            "\x20mm" +
            (_0x407246 === null ? "\x20·\x20下料长待核实" : "\x20×\x20" + Q(_0x407246) + "\x20mm")
          : _0x2fafc3["sku"] + "\x20·\x20Ø" + _0x29b9fc["diameter"] + "\x20mm",
        _0x28dfd2 = _0x3d7252
          ? null
          : _0x29b9fc["version"] === 0x1
            ? _0x5181bc[_0x29b9fc["diameter"]]
            : _0x29b9fc,
        _0x33e489 = _0x48ed0a["shaftGuardMountSeries"],
        _0x2ca316 = Number["isInteger"](_0x33e489) ? De[_0x33e489] : null,
        _0x4c628a = [
          _0x3bd9b3
            ? "模型已缩放，请重新放置并核对尺寸"
            : _0x3d7252
              ? "下料长度按轴座和轴端余量计算，实物确认后再切割"
              : "每座\x202\x20颗\x20M" +
                _0x28dfd2["mountingThread"] +
                "\x20安装螺丝及\x202\x20颗匹配槽螺母" +
                (_0x29b9fc["version"] === 0x2 ? "；轴座自带夹紧螺丝" : ""),
        ];
      if (
        (_0x59f368["accessories"]["push"]({
          key: g([_0x2fafc3["id"], _0x1d5ca8["key"], !!_0x3bd9b3]),
          entity: _0x48ed0a,
          code: _0x2fafc3["sku"],
          name: _0x3d7252
            ? "光轴"
            : _0x29b9fc["kind"] === "sk"
              ? "SK\x20立式光轴支撑座"
              : "SHF\x20光轴支撑座",
          accessorySpec: _0x16cb65,
          material: _0x1d5ca8["label"],
          length: _0x407246,
          unit: _0x3d7252 ? "根" : "个",
          notes: _0x4c628a,
          status: "待实配",
          kind: _0x3d7252 ? "shaft-guard-rod" : "shaft-guard-support",
        }),
        _0x29b9fc["version"] === 0x1 &&
          _0x28dfd2?.["mountingThread"] === 0x5 &&
          _0x2ca316 &&
          !_0x3bd9b3)
      ) {
        let _0x2dbcb7 = "M5×" + (_0x2ca316 + _0x28dfd2["baseDepth"] - _0x5181bc[0x8]["baseDepth"]),
          _0x1b68ee = "" + _0x33e489 + _0x33e489 + "\x20M5",
          _0x520102 = "对应轴座\x20" + (_0x48ed0a["partNumber"] || _0x2fafc3["sku"]);
        _0x59f368["accessories"]["push"](
          {
            key: g(["shaft-guard-screw", _0x2dbcb7]),
            code: _0x2dbcb7,
            name: "内六角杯头螺丝\x20" + _0x2dbcb7,
            accessorySpec: _0x2dbcb7,
            material: "牌号待确认",
            quantity: 0x2,
            unit: "颗",
            notes: [_0x520102, "按安装耳厚度换算，收货后核对螺纹咬合与槽底余量"],
            status: "待实配",
            kind: "shaft-guard-screw",
          },
          {
            key: g(["shaft-guard-nut", _0x1b68ee]),
            code: _0x1b68ee,
            name: _0x1b68ee + "\x20T\x20型螺母",
            accessorySpec: _0x1b68ee,
            accessorySeries: "" + _0x33e489 + _0x33e489,
            accessoryThread: "M5",
            material: "牌号待确认",
            quantity: 0x2,
            unit: "颗",
            notes: [_0x520102, "按实际槽型选购"],
            status: "待实配",
            kind: "shaft-guard-nut",
          },
        );
      }
      continue;
    }
    if (_0x48ed0a["sourceAssemblyPart"]) {
      let _0x459979 = _0x48ed0a["sourceAssemblyPart"],
        _0x2fbb67 = _0x2fafc3?.["meshData"]?.["parts"]?.[0x0],
        _0x4cdd0f = _0x2fbb67?.["role"] || _0x459979["role"],
        _0xf84975 = _0x1d40bf["definitions"][_0x459979["sourceComponentId"]],
        _0x2ff1f4 = _0x459979["sourceSku"] || _0xf84975?.["sku"] || "—",
        _0x5caf50 = _0x2fbb67?.["cutSize"],
        _0x3298ff =
          Array["isArray"](_0x5caf50) &&
          _0x5caf50["length"] >= 0x3 &&
          _0x5caf50["every"]((_0x36d4c9) => Number["isFinite"](_0x36d4c9) && _0x36d4c9 > 0x0),
        _0x5ce671 =
          _0x2fbb67?.["connectorSeries"] ||
          _0x2fbb67?.["shelfSupportSeries"] ||
          _0xf84975?.["doorSpec"]?.["series"] ||
          _0x2ff1f4["match"](/(?:2020|3030|4040)/)?.[0x0] ||
          (_0x3298ff &&
          _0x5caf50[0x1] === _0x5caf50[0x2] &&
          [0x14, 0x1e, 0x28]["includes"](_0x5caf50[0x1])
            ? String(_0x5caf50[0x1])["repeat"](0x2)
            : null);
      if (_0x2fbb67?.["profileSourceId"] && _0x3298ff) {
        let _0x3886da = qe[_0x2fbb67["profileSourceId"]],
          _0x563f25 = _0x459979["kind"] === "door",
          _0x34eb43 = _0x563f25 ? _0x2ff1f4 : _0x3886da?.["sku"] || _0x2ff1f4,
          _0xffbef7 = _0x5caf50[0x0],
          _0x32d759 = {
            ..._0x48ed0a,
            length: _0xffbef7,
            lengthMm: _0xffbef7,
            partNumber:
              _0x48ed0a["partNumber"] ||
              (_0x563f25
                ? "门框-" + _0x48ed0a["id"]["slice"](0x0, 0x8)
                : "P-" + _0x48ed0a["id"]["slice"](0x0, 0x6)),
          },
          _0x11e0f1 = _0x563f25
            ? _0x5ce671 + "\x20四槽型材"
            : _0x5caf50[0x1] +
              "x" +
              _0x5caf50[0x2] +
              ",\x204F,\x20LP｜" +
              _0x5caf50[0x1] +
              "\x20×\x20" +
              _0x5caf50[0x2] +
              "\x20mm\x20截面",
          _0x534152 = _0x2fbb67["tappedEnds"]
            ? "每根：" + (_0x2fbb67["tappedEnds"] === 0x2 ? "两端" : "单端") + "攻丝"
            : "",
          _0x2eab5d = _0x563f25 ? "铝型材" : _0x1d5ca8["label"]["replace"]("（分件/表面）", "");
        _0x59f368["profiles"]["push"]({
          key: g([
            "detached-profile",
            _0x34eb43,
            _0xffbef7,
            _0x2eab5d,
            _0x534152,
            _0x2fbb67["profileSourceId"],
          ]),
          entity: _0x32d759,
          code: _0x34eb43,
          procurementCode: _0x3886da?.["sku"] || null,
          procurementSpec: _0x3886da?.["spec"] || null,
          procurementKnown: !!_0x3886da,
          length: _0xffbef7,
          name: _0x563f25
            ? "门框铝型材｜" + k(_0xffbef7) + "\x20mm"
            : _0x5caf50[0x1] +
              "x" +
              _0x5caf50[0x2] +
              ",\x204F,\x20LP｜" +
              k(_0x5caf50[0x1]) +
              "\x20×\x20" +
              k(_0x5caf50[0x2]) +
              "\x20×\x20" +
              k(_0xffbef7) +
              "\x20mm",
          material: _0x2eab5d,
          stockName: _0x11e0f1,
          stockKey: g([_0x34eb43, _0x2eab5d]),
          profileSourceId: _0x2fbb67["profileSourceId"],
          machiningPlan: _0x534152,
          notes: [
            _0x2fbb67["tapDepthStatus"] === "未核实"
              ? "攻丝有效深度及孔位待核实"
              : "按当前单件加工信息核对",
          ],
          status: _0x2fbb67["tapDepthStatus"] === "未核实" ? "待核实" : "",
          kind: _0x563f25 ? "door-profile" : "drawer-profile",
        });
        continue;
      }
      if (_0x3298ff && ["acrylic", "marine-plywood"]["includes"](_0x2fbb67?.["material"])) {
        let _0x1628f2 = _0xd21bbc["get"](_0x48ed0a["id"]),
          _0xdc6da0 = _0x17137a["get"](_0x48ed0a["id"]),
          _0x34b78b =
            _0x1628f2?.["material"] ||
            _0x46bbd1[_0x2fbb67["material"]]?.["name"] ||
            (_0x2fbb67["material"] === "acrylic" ? "透明亚克力" : "海洋板"),
          _0x454fc4 = _0x1628f2
            ? [_0x1628f2["bounds"]["width"], _0x1628f2["bounds"]["height"], _0x1628f2["thickness"]]
            : _0x5caf50,
          _0xc4be59 = _0x1628f2
            ? X(_0x1628f2["polygon"]) -
              (_0x1628f2["holes"] || [])["reduce"](
                (_0x3efea4, _0x36762c) => _0x3efea4 + X(_0x36762c),
                0x0,
              )
            : _0x5caf50[0x0] * _0x5caf50[0x1] - 0x4 * (_0x2fbb67["cornerNotch"] || 0x0) ** 0x2;
        _0x59f368["boards"]["push"]({
          key: g([
            "detached-board",
            _0x2ff1f4,
            _0x34b78b,
            _0x454fc4,
            _0x2fbb67["cornerNotch"] || 0x0,
          ]),
          entity: {
            ..._0x48ed0a,
            partNumber: _0x1628f2?.["partNumber"] || _0x48ed0a["partNumber"],
          },
          code: _0x2ff1f4,
          name:
            _0x1628f2?.["name"] ||
            _0x34b78b +
              "\x20" +
              k(_0x454fc4[0x2]) +
              "mm\x20" +
              k(_0x454fc4[0x0]) +
              "×" +
              k(_0x454fc4[0x1]) +
              "\x20·\x20" +
              (_0x48ed0a["partNumber"] || _0x48ed0a["id"]["slice"](0x0, 0x8)),
          material: _0x34b78b,
          boardSizeMm: _0x454fc4,
          areaMm2: _0xc4be59,
          notes: [
            _0xdc6da0 ||
              (_0x2fbb67["cornerNotch"]
                ? "四角各避让\x20" +
                  k(_0x2fbb67["cornerNotch"]) +
                  "\x20×\x20" +
                  k(_0x2fbb67["cornerNotch"]) +
                  "\x20mm，按当前板件轮廓下料"
                : "按当前板件尺寸列示；安装孔位另行核验"),
          ],
          status: _0xdc6da0 ? "待核实" : "",
          kind: _0x459979["kind"] === "door" ? "door-panel" : "drawer-part",
        });
        continue;
      }
      if (_0x4cdd0f === "slide") {
        let _0xfec320 = _0x2fbb67["nominalLength"],
          _0xa26402 = "KA4532-" + _0xfec320,
          _0x48bb51 = _0x55c092["get"](_0xa26402) || {
            entity: _0x48ed0a,
            quantity: 0x0,
            length: _0xfec320,
          };
        (_0x48bb51["quantity"]++, _0x55c092["set"](_0xa26402, _0x48bb51));
        continue;
      }
      if (["cube-body", "door-cube-body", "shelf-support-shelf-body"]["includes"](_0x4cdd0f)) {
        let _0x332d45 = _0x4cdd0f === "shelf-support-shelf-body",
          _0x4fe8d5 = _0x332d45 ? "SHELF-SUPPORT-" + _0x5ce671 : "USER-CUBE-" + _0x5ce671,
          _0x4b38a8 = _0x332d45
            ? "drawer-shelf-support-kit"
            : _0x459979["kind"] === "door"
              ? "cube-connector-kit"
              : "drawer-threeway-kit",
          _0x2da820 = _0x332d45
            ? _0x5ce671 + "\x20槽内层板托（含\x20M4\x20机米及\x20M5\x20自攻）"
            : _0x5ce671 + "\x20三通立方连接件（含配套螺钉和盖帽）";
        _0x59f368["accessories"]["push"]({
          key: g(["detached-kit", _0x4b38a8, _0x4fe8d5]),
          entity: _0x48ed0a,
          code: _0x4fe8d5,
          name: _0x2da820,
          accessorySeries: _0x5ce671,
          material: _0x332d45 ? "铝合金、钢" : "锌合金、钢、装饰盖",
          unit: "套",
          notes: ["按当前保留的主体逐套计数；配套零件不重复列项"],
          status: "参考",
          kind: _0x4b38a8,
        });
        continue;
      }
      if (
        [
          "cube-screw",
          "cube-cap",
          "door-cube-screw",
          "door-cube-cap",
          "shelf-support-m4-set-screw",
          "shelf-support-m5-self-tap",
        ]["includes"](_0x4cdd0f)
      ) {
        let _0x32f985 = _0x4cdd0f["startsWith"]("door-cube-")
            ? "door-cube-body"
            : _0x4cdd0f["startsWith"]("cube-")
              ? "cube-body"
              : "shelf-support-shelf-body",
          _0x24e85a =
            _0x459979["kind"] +
            ":" +
            _0x459979["sourceEntityId"] +
            ":" +
            (_0x2fbb67["connectorSeries"] || _0x2fbb67["shelfSupportSeries"] || "") +
            ":" +
            _0x32f985,
          _0x3c7b24 =
            (_0x9cb329["get"](_0x24e85a) || 0x0) *
            (_0x32f985 === "shelf-support-shelf-body"
              ? 0x1
              : _0x32f985 === "door-cube-body"
                ? 0x2
                : 0x3),
          _0x14c6d8 = _0x4fc23c["get"](_0x24e85a + ":" + _0x4cdd0f) || 0x0;
        if ((_0x4fc23c["set"](_0x24e85a + ":" + _0x4cdd0f, _0x14c6d8 + 0x1), _0x14c6d8 < _0x3c7b24))
          continue;
      }
      let _0x55228d = {
          "rail-screw": [
            "沉头内六角螺钉",
            "M4×" + (_0x2fbb67?.["lengthMm"] || "规格未提供"),
            "drawer-rail-screw",
          ],
          "rail-t-nut": [
            "T型螺母",
            (_0x2fbb67?.["series"] || "系列未提供") +
              "M" +
              (String(_0x2fbb67?.["thread"] || "")["replace"](/^M/i, "") || "螺纹未提供"),
            "drawer-rail-t-nut",
          ],
          "cube-screw": ["三通配套螺钉", "规格未提供", "detached-part"],
          "cube-cap": ["三通装饰盖", "规格未提供", "detached-part"],
          "door-cube-screw": ["三通配套螺钉", "规格未提供", "detached-part"],
          "door-cube-cap": ["三通装饰盖", "规格未提供", "detached-part"],
          "shelf-support-m4-set-screw": ["层板托机米", "M4", "detached-part"],
          "shelf-support-m5-self-tap": ["层板托自攻螺钉", "M5", "detached-part"],
        }[_0x4cdd0f],
        _0x130f03 = _0x4cdd0f === "rail-screw" || _0x4cdd0f === "rail-t-nut",
        _0x547081 =
          _0x2fbb67?.["series"] ||
          _0xf84975?.["drawerSpec"]?.["mountProfileSize"] ||
          _0x2c1049["map"]((_0x14b906) => ({ other: _0x14b906, part: _0x5c5d1b(_0x14b906) }))[
            "find"
          ](
            (_0x4e7cd6) =>
              _0x4e7cd6["other"]["sourceAssemblyPart"]["sourceEntityId"] ===
                _0x459979["sourceEntityId"] &&
              _0x4e7cd6["part"]?.["role"] === "rail-t-nut" &&
              _0x4e7cd6["part"]["drawerStage"] === _0x2fbb67?.["drawerStage"],
          )?.["part"]["series"],
        _0x1cd67d =
          _0x4cdd0f === "rail-screw"
            ? "M4-CSK-" +
              _0x2fbb67["drawerStage"] +
              "-" +
              (_0x547081 || "系列未提供") +
              "-" +
              (_0x2fbb67["lengthMm"] || "长度未提供")
            : _0x4cdd0f === "rail-t-nut"
              ? "T-NUT-M4-" + _0x2fbb67["drawerStage"] + "-" + (_0x547081 || "系列未提供")
              : _0x55228d?.[0x1] || _0x2ff1f4;
      _0x59f368["accessories"]["push"]({
        key: g(["detached-accessory", _0x4cdd0f, _0x1cd67d]),
        entity: _0x48ed0a,
        code: _0x1cd67d,
        name: _0x55228d
          ? _0x130f03
            ? _0x55228d[0x0] + "\x20" + _0x55228d[0x1]
            : _0x55228d[0x0] + "｜" + _0x55228d[0x1]
          : "拆分配件（用途待核实）",
        material: _0x130f03 ? "镀锌钢" : _0x2fbb67?.["material"] === "steel" ? "钢" : "材质待核实",
        unit: _0x130f03 ? "枚" : "个",
        accessorySeries:
          _0x4cdd0f === "rail-t-nut" && _0x547081 ? String(_0x547081)["repeat"](0x2) : null,
        accessoryThread: _0x4cdd0f === "rail-t-nut" ? _0x2fbb67["thread"] : null,
        notes: [
          _0x55228d
            ? "当前保留的单件，未包含在整套配件计数中"
            : "缺少可识别的原装配元数据，保留实物计数并待人工核对",
        ],
        status: _0x130f03 ? "参考" : _0x55228d ? "" : "待核实",
        kind: _0x55228d?.[0x2] || "detached-part",
      });
      continue;
    }
    if (_0x2fafc3?.["doorSpec"]) {
      for (let _0x38844a of _0x2fafc3["doorBom"]["panels"]) {
        let _0x2f3e31 = _0x2fafc3["meshData"]["parts"]["findIndex"](
            (_0x82f680) => _0x82f680["role"] === "infill" && _0x82f680["material"] === "acrylic",
          ),
          _0x2fce6e =
            _0x2f3e31 < 0x0
              ? _0x48ed0a
              : {
                  id: _0x48ed0a["id"] + ":door:" + (_0x2f3e31 + 0x1),
                  parentId: _0x48ed0a["id"],
                  partIndex: _0x2f3e31,
                  role: "infill",
                  size: _0x38844a["size"],
                },
          _0x21b04c = _0x1f73ba["get"](_0x2fce6e["id"]);
        _0x21b04c && (_0x2fce6e["partNumber"] = _0x21b04c["partNumber"]);
        let _0xffae40 = _0x48ed0a["woodDoorHinges"],
          _0x524d4c =
            { full: "直弯（全盖）", half: "中弯（半盖）", inset: "大弯（内嵌+转接片）" }[
              _0xffae40?.["bend"]
            ] || _0xffae40?.["bend"];
        (_0x38844a["material"] === "金属网" ? _0x59f368["accessories"] : _0x59f368["boards"])[
          "push"
        ]({
          key: g([
            "door-panel",
            _0x2fafc3["id"],
            _0x38844a["name"],
            _0x38844a["size"],
            _0xffae40?.["bend"] || "",
            _0xffae40?.["count"] || 0x0,
          ]),
          entity: _0x2fce6e,
          code: _0x2fafc3["sku"],
          name:
            _0x21b04c?.["name"] ||
            _0x38844a["name"] + "｜" + _0x38844a["size"]["map"](k)["join"]("\x20×\x20") + "\x20mm",
          material: _0x21b04c?.["material"] || _0x38844a["material"],
          quantity: _0x38844a["quantity"],
          boardSizeMm: _0x21b04c
            ? [_0x21b04c["bounds"]["width"], _0x21b04c["bounds"]["height"], _0x21b04c["thickness"]]
            : _0x38844a["size"],
          areaMm2: _0x21b04c
            ? X(_0x21b04c["polygon"]) -
              (_0x21b04c["holes"] || [])["reduce"](
                (_0x526a9e, _0x5665d0) => _0x526a9e + X(_0x5665d0),
                0x0,
              )
            : _0x38844a["size"][0x0] * _0x38844a["size"][0x1] -
              (_0x38844a["cornerNotchMm"] || 0x0) ** 0x2 * 0x4,
          notes: [
            _0x38844a["cornerNotchMm"]
              ? "四角各避让\x20" +
                k(_0x38844a["cornerNotchMm"]) +
                "\x20×\x20" +
                k(_0x38844a["cornerNotchMm"]) +
                "\x20mm，按填芯真实轮廓下料"
              : _0xffae40
                ? "配\x2020型材不锈钢" +
                  _0x524d4c +
                  "铰链\x20" +
                  _0xffae40["count"] +
                  "\x20套；背面开\x20Ø35×11.5\x20mm\x20铰杯孔（孔心距边\x2022.5\x20mm），孔位见板件\x20CAD\x20图纸"
                : "名义下料尺寸；合页与安装孔位待核实",
          ],
          status:
            Array["isArray"](_0x38844a["size"]) &&
            _0x38844a["size"]["length"] >= 0x3 &&
            _0x38844a["size"]["every"](
              (_0x25ce0d) => Number["isFinite"](_0x25ce0d) && _0x25ce0d > 0x0,
            ) &&
            _0x38844a["material"]
              ? ""
              : "待核实",
          kind: _0x38844a["material"] === "金属网" ? "door-mesh" : "door-panel",
          group: _0x48ed0a["name"] || "",
        });
      }
      for (let [_0x2e692d, _0xd06dc6] of _0x2fafc3["meshData"]["parts"]["entries"]())
        if (["left", "right", "bottom", "top"]["includes"](_0xd06dc6["role"])) {
          let _0x5f52a0 =
              _0x1d40bf["entities"]
                ["filter"](
                  (_0xfbd715) => _0x1d40bf["definitions"][_0xfbd715["componentId"]]?.["doorSpec"],
                )
                ["findIndex"]((_0x132bda) => _0x132bda["id"] === _0x48ed0a["id"]) + 0x1,
            _0x21394e = _0xd06dc6["role"],
            _0x3c4d3a = {
              id: _0x48ed0a["id"] + ":door:" + (_0x2e692d + 0x1),
              parentId: _0x48ed0a["id"],
              partIndex: _0x2e692d,
              partNumber:
                "门" +
                String(_0x5f52a0)["padStart"](0x2, "0") +
                "-" +
                ({ left: "左立边", right: "右立边", bottom: "下横边", top: "上横边" }[_0x21394e] ||
                  _0x21394e),
              length: _0xd06dc6["cutSize"][0x0],
              lengthMm: _0xd06dc6["cutSize"][0x0],
              profileSourceId: _0xd06dc6["profileSourceId"],
              role: _0x21394e,
              referenceOnly: !!_0xd06dc6["referenceOnly"],
            },
            _0x4a1d72 = _0x2fafc3["doorBom"]["profiles"]["find"](
              (_0x10c383) =>
                _0x10c383["length"] === _0x3c4d3a["lengthMm"] &&
                !!_0x10c383["tappedEnds"] == !!_0xd06dc6["tappedEnds"] &&
                (_0x2fafc3["doorSpec"]["joinery"] !== "three-way" ||
                  (_0x21394e === "left" || _0x21394e === "right") ===
                    _0x10c383["name"]["includes"]("立边")),
            );
          if (!_0x4a1d72) throw Error("门框型材与清单工艺不一致");
          let _0x1f976e = qe[_0xd06dc6["profileSourceId"]],
            _0x559a52 =
              _0x1f976e?.["series"] === _0x2fafc3["doorSpec"]["series"] &&
              _0xd06dc6["cutSize"]?.[0x1] === Number(_0x1f976e["series"]["slice"](0x0, 0x2)) &&
              _0xd06dc6["cutSize"]?.[0x2] === Number(_0x1f976e["series"]["slice"](0x0, 0x2));
          _0x59f368["profiles"]["push"]({
            key: g([
              "door-profile",
              _0x2fafc3["id"],
              _0x4a1d72["name"],
              _0x4a1d72["length"],
              _0xd06dc6["tappedEnds"],
              _0xd06dc6["counterboreFace"] || "",
            ]),
            entity: _0x3c4d3a,
            code: _0x2fafc3["sku"],
            procurementCode: _0x559a52 ? _0x1f976e["sku"] : null,
            name:
              _0x4a1d72["name"] +
              "｜" +
              k(_0x4a1d72["length"]) +
              "\x20mm" +
              (_0xd06dc6["counterboreFace"]
                ? "（" + (_0x21394e === "left" ? "左" : "右") + "外侧）"
                : ""),
            material: "铝型材",
            stockName: _0x2fafc3["doorSpec"]["series"] + "\x20四槽型材",
            stockKey: g([_0x2fafc3["sku"], "aluminum-natural"]),
            profileSourceId: _0xd06dc6["profileSourceId"],
            procurementKnown: _0x559a52,
            procurementSpec: _0x559a52 ? _0x1f976e["spec"] : null,
            length: _0x4a1d72["length"],
            machiningPlan: _0xd06dc6["tappedEnds"]
              ? "每根：两端攻丝"
              : "每根：通孔\x20" +
                _0xd06dc6["drillStations"]["length"] +
                "\x20孔、沉孔\x20" +
                _0xd06dc6["drillStations"]["length"] +
                "\x20孔；孔位见加工图",
            notes: [
              _0xd06dc6["tappedEnds"]
                ? "每根两端中心孔攻丝，深\x20" + _0xd06dc6["tapDepthMm"] + "\x20mm"
                : "距门体底部\x20" +
                  _0xd06dc6["drillStations"]["map"](k)["join"]("、") +
                  "\x20mm，从" +
                  (_0x21394e === "left" ? "左" : "右") +
                  "外侧单面加工\x20Ø" +
                  k(_0xd06dc6["drillDiameterMm"]) +
                  "\x20mm\x20通孔、Ø" +
                  k(_0xd06dc6["counterboreDiameterMm"]) +
                  "\x20mm\x20柱形沉头孔深\x20" +
                  k(_0xd06dc6["counterboreDepthMm"]) +
                  "\x20mm",
            ],
            status: "参考",
            kind: "door-profile",
            group: _0x48ed0a["name"] || "",
          });
        }
      for (let _0x2bd876 of _0x2fafc3["doorBom"]["hardware"] || [])
        _0x59f368["accessories"]["push"](
          _0x2bd876["series"]
            ? {
                key: g(["door-threeway", _0x2fafc3["id"], _0x2bd876["series"]]),
                entity: _0x48ed0a,
                code: "USER-CUBE-" + _0x2bd876["series"],
                name: _0x2bd876["name"],
                accessorySeries: _0x2bd876["series"],
                material: "锌合金、钢、装饰盖",
                quantity: _0x2bd876["quantity"],
                unit: "套",
                notes: [
                  "四角各\x201\x20套；每套含主体\x201、螺钉\x203、盖帽\x203；门框每角仅安装两方向",
                ],
                status: "参考",
                kind: "cube-connector-kit",
                group: _0x48ed0a["name"] || "",
              }
            : {
                key: g([
                  "door-screw",
                  _0x2fafc3["id"],
                  _0x2bd876["standard"],
                  _0x2bd876["thread"],
                  _0x2bd876["lengthMm"],
                ]),
                entity: _0x48ed0a,
                code: "DIN912-" + _0x2bd876["thread"] + "-" + _0x2bd876["lengthMm"],
                name: _0x2bd876["name"] + "｜" + _0x2bd876["lengthMm"] + "\x20mm",
                material: "钢",
                quantity: _0x2bd876["quantity"],
                unit: "颗",
                notes: ["四角各\x201\x20颗；长度按穿过立边厚度加\x2010\x20mm\x20计"],
                status: "参考",
                kind: "door-screw",
                group: _0x48ed0a["name"] || "",
              },
        );
      continue;
    }
    if (_0x2fafc3?.["railAccessorySpec"]) {
      let _0x1468ec = _0x2fafc3["railAccessorySpec"],
        _0x12bf7e = _0x5eaee5(_0x1d40bf, _0x48ed0a),
        _0x393a28 = [
          _0x12bf7e["installed"]
            ? "已绑定固定纵梁与移动件；安装孔和紧固件需按实物核验"
            : "宿主绑定待修复：" + _0x12bf7e["reason"],
        ],
        _0x4917d7 = _0x48ed0a["railMount"]?.["fixedHostId"]
          ? _0x42dda0["get"](_0x48ed0a["railMount"]["fixedHostId"])
          : null,
        _0x38720f = String(
          _0x1d40bf["definitions"][_0x4917d7?.["componentId"]]?.["abstractId"] || "",
        )["match"](/^PROF(20|30|40)-/),
        _0x4f234f = _0x38720f ? Number(_0x38720f[0x1]) : _0x1468ec["series"],
        _0x458aff = { 0x14: 0xa, 0x1e: 0xa, 0x28: 0xc }[_0x4f234f] || 0xa;
      _0x59f368["accessories"]["push"]({
        key: g(["rail-accessory", _0x1468ec["length"], _0x1468ec["side"]]),
        entity: _0x48ed0a,
        code: _0x2fafc3["sku"],
        name:
          "Hettich\x20KA4532\x20Silent\x20System\x20侧装三节轨｜" + _0x1468ec["length"] + "\x20mm",
        material: "镀锌钢",
        quantity: 0x1,
        unit: "支",
        notes: _0x393a28,
        status: _0x12bf7e["installed"] ? "参考" : "待核实",
        kind: "drawer-slide",
        group: _0x48ed0a["name"] || "",
      });
      for (let _0x2a1279 of _0x1468ec["hardware"]) {
        let _0x22f57a = _0x2a1279["stage"] === "cabinet" ? _0x4f234f : _0x2a1279["profileSize"],
          _0x563af5 =
            _0x2a1279["role"] === "rail-screw"
              ? "沉头内六角螺钉\x20M4×" + (_0x2a1279["stage"] === "cabinet" ? _0x458aff : 0xa)
              : _0x22f57a + "M4\x20T型螺母";
        _0x59f368["accessories"]["push"]({
          key: g([
            "rail-accessory-hardware",
            _0x1468ec["length"],
            _0x22f57a,
            _0x1468ec["side"],
            _0x2a1279["stage"],
            _0x2a1279["role"],
            _0x563af5,
          ]),
          entity: _0x48ed0a,
          code:
            _0x2a1279["role"] === "rail-screw"
              ? "M4-CSK-" +
                _0x2a1279["stage"] +
                "-" +
                _0x22f57a +
                "-" +
                (_0x2a1279["stage"] === "cabinet" ? _0x458aff : 0xa)
              : "T-NUT-M4-" + _0x2a1279["stage"] + "-" + _0x22f57a,
          name: _0x563af5,
          material: "钢",
          quantity: _0x2a1279["quantity"],
          unit: _0x2a1279["unit"],
          accessorySeries:
            _0x2a1279["role"] === "rail-t-nut"
              ? { 0x14: "2020", 0x1e: "3030", 0x28: "4040" }[_0x22f57a]
              : null,
          accessoryThread: _0x2a1279["role"] === "rail-t-nut" ? "M4" : null,
          notes: [
            (_0x2a1279["stage"] === "cabinet" ? "固定端" : "移动端") +
              "\x20" +
              _0x22f57a +
              "\x20系列，孔位按轨道部件记录；规格待实物确认",
          ],
          status: "参考",
          kind: _0x2a1279["role"],
          group: _0x48ed0a["name"] || "",
        });
      }
      continue;
    }
    if (_0x2fafc3?.["drawerSpec"]) {
      _0x2a996b(_0x2fafc3);
      let _0x2f35a9 =
          "抽屉" +
          String(
            (_0x1d40bf["entities"] || [])
              ["filter"](
                (_0xf4a0d6) => _0x1d40bf["definitions"][_0xf4a0d6["componentId"]]?.["drawerSpec"],
              )
              ["findIndex"]((_0x3d029e) => _0x3d029e["id"] === _0x48ed0a["id"]) + 0x1,
          )["padStart"](0x2, "0"),
        _0x28cec4 = {
          cover: "抽面",
          side: "侧板",
          front: "前板",
          back: "后板",
          bottom: "底板",
          "reference-profile": "20×20\x20参考型材",
        },
        _0xdf2077 = { "marine-plywood": "海洋板", acrylic: "透明亚克力", aluminum: "铝型材" };
      if (
        _0x2fafc3["drawerSpec"]["productionRecipe"] ||
        _0x2fafc3["meshData"]["parts"]["some"]((_0x256884) => _0x256884["productionBoard"])
      )
        for (let _0x2d8a7a of _0x4122a7(_0x2fafc3, _0x48ed0a)) {
          let _0x32837e = [...at(_0x2d8a7a["polygon"]), _0x2d8a7a["thickness"]],
            _0x819d6a = _0x1f73ba["get"](_0x2d8a7a["id"]),
            _0x4b90ec = {
              id: _0x2d8a7a["id"],
              parentId: _0x48ed0a["id"],
              partIndex: _0x2d8a7a["sourcePartIndex"],
              partNumber: _0x819d6a?.["partNumber"] || _0x2d8a7a["id"],
              role: _0x2d8a7a["role"],
            };
          _0x59f368["boards"]["push"]({
            key: g(["drawer-production-board", _0x2fafc3["id"], _0x2d8a7a["role"]]),
            entity: _0x4b90ec,
            code: _0x2fafc3["sku"],
            name:
              _0x819d6a?.["name"] ||
              _0x2d8a7a["name"] + "｜" + _0x32837e["map"](k)["join"]("\x20×\x20") + "\x20mm",
            material: _0x819d6a?.["material"] || "海洋板",
            quantity: 0x1,
            boardSizeMm: _0x819d6a
              ? [
                  _0x819d6a["bounds"]["width"],
                  _0x819d6a["bounds"]["height"],
                  _0x819d6a["thickness"],
                ]
              : _0x32837e,
            areaMm2: _0x819d6a
              ? X(_0x819d6a["polygon"]) -
                (_0x819d6a["holes"] || [])["reduce"](
                  (_0x235fb9, _0x403739) => _0x235fb9 + X(_0x403739),
                  0x0,
                )
              : X(_0x2d8a7a["polygon"]) -
                (_0x2d8a7a["holes"] || [])["reduce"](
                  (_0x479437, _0x247777) => _0x479437 + X(_0x247777),
                  0x0,
                ),
            notes: ["插件核对名义完成轮廓；刀具补偿与清角由\x20CAM\x20确认"],
            status: "已核对轮廓",
            kind: "drawer-part",
            group: _0x48ed0a["name"] || "",
          });
        }
      else
        for (let _0x448604 of _0x2fafc3["drawerBom"]["panels"]) {
          let _0x2fcafa =
              Array["isArray"](_0x448604["size"]) &&
              _0x448604["size"]["length"] >= 0x2 &&
              _0x448604["size"]["every"](
                (_0x2978f9) => Number["isFinite"](_0x2978f9) && _0x2978f9 > 0x0,
              ),
            _0x191973 = _0x448604["size"]?.["map"](k)["join"]("\x20×\x20") || "尺寸待确认",
            _0x27f73b =
              !!_0x448604["referenceOnly"] ||
              _0x2fafc3["manufacturing"] === "reference-only" ||
              (_0x2fafc3["drawerSpec"]["version"] === 0x4 &&
                _0x2fafc3["drawerSpec"]["kind"] === "wood"),
            _0xb1ebf3 = ["acrylic", "marine-plywood"]["includes"](_0x448604["material"])
              ? _0x2fafc3["meshData"]["parts"]
                  ["map"]((_0x81c450, _0xc28557) => ({ part: _0x81c450, index: _0xc28557 }))
                  ["filter"](
                    ({ part: _0x40eef1 }) =>
                      _0x40eef1["material"] === _0x448604["material"] &&
                      _0x40eef1["role"] === _0x448604["role"] &&
                      JSON["stringify"](_0x40eef1["cutSize"]) ===
                        JSON["stringify"](_0x448604["size"]),
                  )
              : [null];
          for (let _0x66cb9a of _0xb1ebf3) {
            let _0x5adda4 = _0x66cb9a
                ? {
                    id: _0x48ed0a["id"] + ":drawer:" + (_0x66cb9a["index"] + 0x1),
                    parentId: _0x48ed0a["id"],
                    partIndex: _0x66cb9a["index"],
                    role: _0x448604["role"],
                    size: _0x448604["size"],
                  }
                : _0x48ed0a,
              _0x3dd397 = _0x1f73ba["get"](_0x5adda4["id"]);
            (_0x3dd397 && (_0x5adda4["partNumber"] = _0x3dd397["partNumber"]),
              _0x59f368["boards"]["push"]({
                key: g([
                  "drawer-part",
                  _0x2fafc3["id"],
                  _0x448604["role"],
                  _0x448604["material"],
                  _0x448604["size"],
                  ...(_0x448604["material"] === "acrylic" &&
                  _0x3dd397?.["materialId"] &&
                  _0x3dd397["materialId"] !== "acrylic"
                    ? [_0x3dd397["materialId"]]
                    : []),
                ]),
                entity: _0x5adda4,
                code: _0x2fafc3["sku"],
                name:
                  _0x3dd397?.["name"] ||
                  (_0x28cec4[_0x448604["role"]] || _0x448604["role"]) + "｜" + _0x191973 + "\x20mm",
                material:
                  _0x3dd397?.["material"] ||
                  _0xdf2077[_0x448604["material"]] ||
                  _0x448604["material"],
                quantity: _0x66cb9a ? 0x1 : _0x448604["quantity"],
                boardSizeMm: _0x3dd397
                  ? [
                      _0x3dd397["bounds"]["width"],
                      _0x3dd397["bounds"]["height"],
                      _0x3dd397["thickness"],
                    ]
                  : _0x448604["size"],
                areaMm2: _0x3dd397
                  ? X(_0x3dd397["polygon"]) -
                    (_0x3dd397["holes"] || [])["reduce"](
                      (_0x1e2cc3, _0x51bd84) => _0x1e2cc3 + X(_0x51bd84),
                      0x0,
                    )
                  : _0x448604["size"]
                    ? _0x448604["size"][0x0] * _0x448604["size"][0x1] -
                      0x4 * (_0x448604["cornerNotch"] || 0x0) ** 0x2
                    : null,
                notes: [
                  _0x27f73b
                    ? _0x2fcafa
                      ? "按模型尺寸列示；加工孔位与装配工法待确认"
                      : "参考模板，尺寸与工法待确认"
                    : _0x2fafc3["drawerSpec"]["joinery"] === "tenon"
                      ? "海洋板配对榫卯，孔榫加工待工厂确认"
                      : "海洋板三合一连接示意，孔位待确认",
                  ...(_0x448604["cornerNotch"]
                    ? [
                        "四角各让\x20" +
                          Q(_0x448604["cornerNotch"]) +
                          "\x20×\x20" +
                          Q(_0x448604["cornerNotch"]) +
                          "\x20mm，四边搭接下框\x20" +
                          Q(_0x448604["supportOverlap"]) +
                          "\x20mm",
                      ]
                    : []),
                  ...(_0x448604["insetGap"]
                    ? [
                        "净口内嵌，四边各留\x20" +
                          Q(_0x448604["insetGap"]) +
                          "\x20mm\x20缝；由槽内层板托承托，顶面与下框齐平",
                      ]
                    : []),
                ],
                status: _0x2fcafa ? "" : "待核实",
                kind: "drawer-part",
                group: _0x48ed0a["name"] || "",
              }));
          }
        }
      if (_0x2fafc3["drawerSpec"]["version"] >= 0x2)
        for (let _0x239c46 of Pt(_0x2fafc3, _0x48ed0a, _0x1d40bf)) {
          let _0x3d11d5 = _0x239c46["lengthMm"],
            _0x27a627 =
              _0x239c46["tappedEnds"] === 0x2
                ? "两端"
                : _0x239c46["tappedEnds"] === 0x1
                  ? "单端"
                  : "无端攻丝",
            _0x6e7733 = qe[_0x239c46["profileSourceId"]],
            _0x176c39 = _0x239c46["sectionDims"] || [0x14, 0x14],
            _0x4bbe0a =
              (_0x6e7733?.["series"] === "2020" ||
                _0x239c46["profileSourceId"] === "public-profile-2020-v1") &&
              _0x176c39[0x0] === 0x14 &&
              _0x176c39[0x1] === 0x14;
          _0x59f368["profiles"]["push"]({
            key: g([
              "drawer-profile",
              _0x239c46["code"],
              _0x239c46["materialId"],
              _0x3d11d5,
              _0x239c46["tappedEnds"],
              _0x239c46["tapThread"],
            ]),
            entity: _0x239c46,
            code: _0x239c46["code"],
            name:
              (_0x239c46["sectionLabel"] || "20x20,\x204F,\x20LP") +
              "｜" +
              k(_0x176c39[0x0]) +
              "\x20×\x20" +
              k(_0x176c39[0x1]) +
              "\x20×\x20" +
              k(_0x3d11d5) +
              "\x20mm",
            material: _0x239c46["material"],
            stockName: _0x239c46["stockName"],
            stockKey: g([_0x239c46["code"], _0x239c46["materialId"]]),
            profileSourceId: _0x239c46["profileSourceId"],
            procurementCode: (_0x4bbe0a && _0x6e7733?.["sku"]) || null,
            procurementSpec: _0x4bbe0a ? "20\x20×\x2020\x20mm\x20四槽型材" : null,
            procurementKnown: _0x4bbe0a,
            length: _0x3d11d5,
            machiningPlan: _0x239c46["tappedEnds"] > 0x0 ? "每根：" + _0x27a627 + "攻丝" : "",
            notes: _0x239c46["tappedEnds"] > 0x0 ? [_0x27a627 + "攻丝"] : [],
            status: "待核实",
            kind: "drawer-profile",
            group: _0x48ed0a["name"] || "",
          });
        }
      else
        for (let _0x5160ad of _0x2fafc3["drawerBom"]["other"]) {
          let _0x730994 = _0x5160ad["size"]?.["map"](k)["join"]("\x20×\x20") || "尺寸待确认";
          _0x59f368["accessories"]["push"]({
            key: g([
              "drawer-part",
              _0x2fafc3["id"],
              _0x5160ad["role"],
              _0x5160ad["material"],
              _0x5160ad["size"],
            ]),
            entity: _0x48ed0a,
            code: _0x2fafc3["sku"],
            name: (_0x28cec4[_0x5160ad["role"]] || _0x5160ad["role"]) + "｜" + _0x730994 + "\x20mm",
            material: _0xdf2077[_0x5160ad["material"]] || _0x5160ad["material"],
            quantity: _0x5160ad["quantity"],
            notes: ["参考模板，尺寸与工法待确认"],
            status: "待核实",
            kind: "drawer-part",
            group: _0x48ed0a["name"] || "",
          });
        }
      let _0x5158f8 =
          _0x2fafc3["drawerSpec"]["kind"] === "aluminum-acrylic" &&
          _0x2fafc3["drawerSpec"]["version"] >= 0x4
            ? _0x1db517(_0x1d40bf, _0x48ed0a)
            : null,
        _0x3fd46b = _0x2fafc3["drawerBom"]["hardware"]["filter"](
          (_0x108e4a) => _0x108e4a["role"] === "rail-screw" && _0x108e4a["quantity"] < 0x8,
        );
      for (let _0x2b22af of _0x2fafc3["drawerBom"]["hardware"]) {
        let _0x2978d5 = _0x2b22af["nominalLength"]
            ? "drawer-slide-pair"
            : _0x2b22af["role"] === "rail-screw"
              ? "drawer-rail-screw"
              : _0x2b22af["role"] === "rail-t-nut"
                ? "drawer-rail-t-nut"
                : _0x2b22af["role"] === "front-mount"
                  ? "drawer-front-mount"
                  : _0x2b22af["name"]["includes"]("三通立方连接件")
                    ? "drawer-threeway-kit"
                    : _0x2b22af["name"]["includes"]("槽内层板托")
                      ? "drawer-shelf-support-kit"
                      : _0x2b22af["name"]["includes"]("连接支架")
                        ? "drawer-rail-adapter"
                        : "drawer-cam",
          _0x187fc4 =
            _0x2978d5 === "drawer-rail-t-nut"
              ? { 0x14: "2020", 0x1e: "3030", 0x28: "4040" }[_0x2b22af["profileSize"]]
              : _0x2978d5 === "drawer-threeway-kit"
                ? Pe(
                    _0x2fafc3["meshData"]["parts"],
                    (_0x4224e2) => _0x4224e2["role"] === "cube-body",
                    "connectorSeries",
                  )
                : _0x2978d5 === "drawer-shelf-support-kit"
                  ? Pe(
                      _0x2fafc3["meshData"]["parts"],
                      (_0x5df1ac) => !!_0x5df1ac["shelfSupportSeries"],
                      "shelfSupportSeries",
                    )
                  : null,
          _0x52c3d1 =
            _0x2978d5 === "drawer-rail-t-nut"
              ? Pe(
                  _0x2fafc3["meshData"]["parts"],
                  (_0x4d5778) =>
                    _0x4d5778["role"] === "rail-t-nut" &&
                    _0x4d5778["drawerStage"] === _0x2b22af["stage"] &&
                    _0x4d5778["series"] === _0x2b22af["profileSize"],
                  "thread",
                )
              : null,
          _0x50fb77 =
            _0x2978d5 === "drawer-slide-pair"
              ? "KA4532-" + _0x2b22af["nominalLength"]
              : _0x2978d5 === "drawer-rail-screw"
                ? "M4-CSK-" +
                  _0x2b22af["stage"] +
                  "-" +
                  _0x2b22af["profileSize"] +
                  "-" +
                  (_0x2b22af["name"]["match"](/×(\d+)/)?.[0x1] || "")
                : _0x2978d5 === "drawer-rail-t-nut"
                  ? "T-NUT-M4-" + _0x2b22af["stage"] + "-" + _0x2b22af["profileSize"]
                  : _0x2978d5 === "drawer-front-mount"
                    ? "DRAWER-FRONT-MOUNT"
                    : _0x2978d5 === "drawer-threeway-kit"
                      ? "USER-CUBE-2020"
                      : _0x2978d5 === "drawer-shelf-support-kit"
                        ? "SHELF-SUPPORT-2020"
                        : _0x2978d5 === "drawer-rail-adapter"
                          ? "DRAWER-RAIL-ADAPTER"
                          : "DRAWER-CAM",
          _0x59bfb3 = [
            _0x2b22af["nominalLength"]
              ? "左右各一支，合计一副；轨道截面与孔位为示意"
              : _0x2978d5 === "drawer-front-mount"
                ? "每套跨接钢板\x201、两端\x20M4\x20槽固定件各\x201；板厚、孔位及悬臂承载须按实物确认"
                : _0x2978d5 === "drawer-threeway-kit"
                  ? "每个抽屉\x20" +
                    _0x2b22af["quantity"] +
                    "\x20套，含\x20" +
                    _0x2b22af["quantity"] * 0x3 +
                    "\x20枚螺钉、" +
                    _0x2b22af["quantity"] * 0x3 +
                    "\x20个装饰盖；清单合并数量按抽屉数累计"
                  : _0x2978d5 === "drawer-shelf-support-kit"
                    ? "每套含支撑体\x201、M4\x20机米\x201、M5\x20自攻\x201；正装托住\x2012\x20mm\x20底板"
                    : _0x2978d5 === "drawer-rail-screw" || _0x2978d5 === "drawer-rail-t-nut"
                      ? (_0x2b22af["stage"] === "cabinet" ? "柜侧外轨" : "抽屉内轨") +
                        "固定，" +
                        _0x2b22af["profileSize"] +
                        "\x20系列，孔位按轨道部件记录；规格待实物确认"
                      : "规格与孔位待确认",
          ];
        (_0x2978d5 === "drawer-slide-pair" &&
          _0x3fd46b["length"] &&
          _0x59bfb3["push"](
            _0x3fd46b["map"](
              (_0x1173d0) =>
                (_0x1173d0["stage"] === "cabinet" ? "外轨" : "活动轨") +
                "展示固定孔位共\x20" +
                _0x1173d0["quantity"] +
                "\x20个，低于每副至少\x208\x20个的要求；完全固定待核实",
            )["join"]("；"),
          ),
          _0x2978d5 === "drawer-rail-screw" &&
            _0x2b22af["quantity"] < 0x8 &&
            _0x59bfb3["push"](
              "该规格" +
                (_0x2b22af["stage"] === "cabinet" ? "外轨" : "活动轨") +
                "展示固定孔位共\x20" +
                _0x2b22af["quantity"] +
                "\x20个，低于每副至少\x208\x20个的要求；完全固定待核实",
            ),
          _0x5158f8 &&
            (_0x2978d5 === "drawer-slide-pair" || _0x2b22af["stage"] === "cabinet") &&
            _0x59bfb3["push"](
              _0x5158f8["installed"]
                ? "已绑定真实侧梁，但轨道和五金实物配合待核实"
                : "未绑定有效真实侧梁，外轨五金仅为参考，尚未落实安装：" + _0x5158f8["reason"],
            ));
        let _0x43e09c =
            _0x2978d5 === "drawer-threeway-kit"
              ? _0x2fafc3["meshData"]["parts"]
                  ["map"]((_0xa84307, _0x16a9d3) => ({ part: _0xa84307, index: _0x16a9d3 }))
                  ["filter"](({ part: _0x8ec5b }) => _0x8ec5b["role"] === "cube-body")
              : [],
          _0x101094 =
            _0x43e09c["length"] === _0x2b22af["quantity"]
              ? _0x43e09c["map"](({ index: _0x18107f }, _0x2be2f1) => {
                  let _0x2e3e44 = Array["from"](
                    { length: 0x7 },
                    (_0x5e8f27, _0x313916) => _0x18107f + _0x313916,
                  );
                  if (
                    _0x2e3e44["map"](
                      (_0x49d4f1) => _0x2fafc3["meshData"]["parts"][_0x49d4f1]?.["role"],
                    )["join"](",") !==
                    "cube-body,cube-screw,cube-screw,cube-screw,cube-cap,cube-cap,cube-cap"
                  )
                    throw Error("抽屉三通套件网格不完整");
                  return {
                    id: _0x48ed0a["id"] + ":cube:" + (_0x2be2f1 + 0x1),
                    parentId: _0x48ed0a["id"],
                    partIndex: _0x18107f,
                    partIndices: _0x2e3e44,
                    partNumber: "三通" + String(_0x2be2f1 + 0x1)["padStart"](0x2, "0"),
                    role: "cube-kit",
                  };
                })
              : null;
        for (let _0x1d16d6 of _0x101094 || [_0x48ed0a])
          _0x59f368["accessories"]["push"]({
            key: g([
              "drawer-hardware",
              _0x2fafc3["id"],
              _0x2978d5,
              _0x50fb77,
              _0x2b22af["name"],
              _0x2b22af["nominalLength"],
              ...(_0x5158f8 ? [_0x5158f8["installed"], _0x5158f8["reason"]] : []),
            ]),
            entity: _0x1d16d6,
            code: _0x50fb77,
            name: _0x2b22af["nominalLength"]
              ? _0x2b22af["name"] + "｜" + _0x2b22af["nominalLength"] + "\x20mm"
              : _0x2b22af["name"],
            accessorySeries: _0x187fc4,
            accessoryThread: _0x52c3d1,
            material:
              _0x2978d5 === "drawer-threeway-kit"
                ? "锌合金、钢、装饰盖"
                : _0x2978d5 === "drawer-shelf-support-kit"
                  ? "铝合金、钢"
                  : "镀锌钢",
            quantity: _0x101094 ? 0x1 : _0x2b22af["quantity"],
            unit: _0x2b22af["unit"],
            notes: _0x59bfb3,
            status: _0x2b22af["status"] || "",
            kind: _0x2978d5,
            group: _0x48ed0a["name"] || "",
          });
      }
      continue;
    }
    let _0xa6de4 = _0x202047["byOwner"]["get"](_0x48ed0a["id"]) || [],
      _0xbca952 = [...(_0x4ad095["get"](_0x48ed0a["id"]) || [])];
    _0x48ed0a["type"] === "face" &&
      (!Number["isFinite"](_0x48ed0a["depth"]) || Math["abs"](_0x48ed0a["depth"]) < 1e-8) &&
      _0xbca952["push"]("零厚度面不是已确认板件，请核实厚度");
    let _0x3d7f41 = _0xa6de4["map"]((_0x130c02) => Et(_0x130c02, _0x48ed0a)),
      _0x496583 = _0xa6de4["map"]((_0x472a27) => Nt(_0x472a27, _0x48ed0a))["sort"](
        (_0x2dde01, _0x27f9b9) => g(_0x2dde01)["localeCompare"](g(_0x27f9b9)),
      ),
      _0x463dba = _0x407cb9["size"]?.["map"](k)["join"]("\x20×\x20") || "尺寸未提供",
      _0x9b279e = ce(_0x2fafc3?.["name"] || _0x48ed0a["name"] || "自建件"),
      _0x4e6eae = _0x10af82 ? _0x48ed0a["length"] : null,
      _0x226fe3 = _0x2fafc3?.["slotStripSpec"],
      _0x826e65 = {
        "2028B": "欧标2020角码套装",
        "3030A": "欧标3030角码套装",
        "4040A": "欧标4040角码套装",
      }[_0x2fafc3?.["cornerBracketProductCode"]],
      _0x4bb79c = _0x2fafc3?.["cornerBracketProductCode"]
        ? "配\x20" +
          _0x2fafc3["cornerBracketSpec"]["screw"] +
          "×2\x20+\x20" +
          _0x2fafc3["cornerBracketSpec"]["tNut"] +
          "×2\x20+\x20" +
          _0x2fafc3["cornerBracketSpec"]["washer"] +
          "×2"
        : null,
      _0x56bf6b = _0x2fafc3?.["angleBracketSpec"],
      _0x2a4049 = _0x56bf6b
        ? "欧标" + _0x56bf6b["profileSeries"] + "\x20" + _0x56bf6b["angleDeg"] + "°角度角码套装"
        : null,
      _0x1b181a = _0x56bf6b
        ? "配\x20" +
          _0x56bf6b["screw"] +
          "×2\x20+\x20" +
          _0x56bf6b["tNut"] +
          "×2\x20+\x20" +
          _0x56bf6b["washer"] +
          "×2"
        : null,
      _0xa1c9c8 = _0x2fafc3?.["slotPlateSpec"],
      _0xd27cbc = _0xa1c9c8
        ? "欧标" +
          _0xa1c9c8["series"] +
          _0xa1c9c8["series"] +
          "\x20" +
          (_0xa1c9c8["kind"] === "slot-angle"
            ? "内置角槽"
            : "外置" + (_0xa1c9c8["shape"] === "+" ? "十字" : _0xa1c9c8["shape"]) + "连接板")
        : null,
      _0x4df375 = _0x2fafc3?.["aluminumHingeSpec"],
      _0x154e6d = _0x2fafc3?.["aircraftLatchSpec"],
      _0x51f4a6 = _0x2fafc3?.["woodCupHingeSpec"],
      _0x4bb4f9 = _0x2fafc3?.["localFloorSpec"],
      _0x3e507b =
        _0x4bb4f9 &&
        _0x1d40bf["connections"]?.["find"](
          (_0x253000) =>
            _0x253000["kind"] === "floor-mount" &&
            _0x253000["connectorEntityIds"]?.["includes"](_0x48ed0a["id"]),
        ),
      _0x2553a1 =
        _0x4bb4f9?.["mount"] === "plate"
          ? "平板安装定位；孔距/螺钉未确认，不生成攻丝；每放置\x201\x20个按\x201\x20件计数"
          : _0x4bb4f9
            ? _0x4bb4f9["thread"] +
              "\x20丝杆原图露出\x20" +
              _0x4bb4f9["exposedStemMm"] +
              "\x20mm" +
              (_0x3e507b
                ? "；实际旋入\x20" +
                  _0x3e507b["specification"]["engagementMm"] +
                  "\x20mm；型材单端攻丝\x2060\x20mm"
                : "；未安装") +
              "；每放置\x201\x20个按\x201\x20件计数"
            : null,
      _0x158162 = _0x226fe3
        ? _0x226fe3["code"] + "\x20承板卡槽条｜" + k(_0x226fe3["lengthMm"]) + "\x20mm"
        : _0x826e65
          ? _0x826e65 + "（" + _0x2fafc3["cornerBracketProductCode"] + "）"
          : _0x2a4049
            ? _0x2a4049 + "（" + _0x56bf6b["code"] + "）"
            : _0xd27cbc ||
              (_0xd9f79a === "accessories"
                ? _0x9b279e
                : _0x10af82
                  ? _0x9b279e +
                    "｜" +
                    _0x2fafc3["bounds"]["size"]["slice"](0x0, 0x2)["map"](k)["join"]("\x20×\x20") +
                    "\x20×\x20" +
                    k(_0x4e6eae) +
                    "\x20mm"
                  : _0x11f7fd
                    ? _0x9b279e +
                      "｜" +
                      _0x463dba +
                      "\x20mm" +
                      (_0x48ed0a["type"] === "face" ? "（轮廓外包）" : "")
                    : _0x9b279e),
      _0x18493b =
        _0x4bb4f9?.["type"] === "foot"
          ? "D" + _0x4bb4f9["diameterMm"] + "\x20·\x20M8×" + _0x4bb4f9["nominalStemMm"] + "\x20脚杯"
          : _0x4bb4f9?.["type"] === "heavy-caster"
            ? "40S\x20福马轮\x20·\x20M8"
            : _0x4bb4f9?.["type"] === "caster"
              ? "1\x20寸脚轮\x20·\x20" +
                _0x4bb4f9["thread"] +
                "\x20·\x20" +
                (_0x4bb4f9["brake"] ? "有刹" : "无刹")
              : null,
      _0x39345d =
        _0x2fafc3?.["boardFastenerSeries"] ||
        _0x2fafc3?.["sliderSeries"] ||
        _0x2fafc3?.["shelfSupportSeries"],
      _0xa44efb = _0x2fafc3?.["endCapSpec"]
        ? "欧标" +
          _0x2fafc3["endCapSpec"]["series"] +
          "型材通用（" +
          _0x2fafc3["endCapSpec"]["series"]["slice"](0x0, 0x2) +
          "通用）" +
          (_0x2fafc3["endCapSpec"]["fastener"]
            ? "\x20·\x20配\x20" + _0x2fafc3["endCapSpec"]["fastener"] + "\x20螺丝"
            : "\x20·\x20免攻丝")
        : null,
      _0x441eda =
        _0xd9f79a === "accessories"
          ? _0x226fe3
            ? _0x2fafc3["sku"] +
              "\x20·\x20" +
              k(_0x226fe3["lengthMm"]) +
              "\x20mm\x20·\x20" +
              _0x226fe3["family"] +
              "\x20槽承板"
            : _0x826e65
              ? _0x826e65 +
                "（" +
                _0x2fafc3["cornerBracketSpec"]["profileSeries"]["slice"](0x0, 0x2) +
                "通用）\x20·\x20" +
                _0x4bb79c
              : _0x56bf6b
                ? _0x2a4049 +
                  "\x20·\x20宽" +
                  _0x56bf6b["widthMm"] +
                  "×臂" +
                  _0x56bf6b["armMm"] +
                  "×厚" +
                  _0x56bf6b["thicknessMm"] +
                  "\x20mm\x20·\x20" +
                  _0x1b181a
                : _0x4df375
                  ? _0x4df375["forWoodDoor"]
                    ? _0x4df375["standard"] +
                      "\x20·\x20" +
                      _0x4df375["widthMm"] +
                      "×" +
                      _0x4df375["heightMm"] +
                      "×" +
                      _0x4df375["thicknessMm"] +
                      "\x20mm\x20·\x20柜侧配\x20" +
                      _0x4df375["tNut"] +
                      "×2\x20+\x20" +
                      _0x4df375["screw"] +
                      "×2"
                    : _0x4df375["standard"] +
                      "\x20·\x20" +
                      _0x4df375["widthMm"] +
                      "×" +
                      _0x4df375["heightMm"] +
                      "×" +
                      _0x4df375["thicknessMm"] +
                      "\x20mm\x20·\x20配\x20" +
                      _0x4df375["tNut"] +
                      "×4\x20+\x20" +
                      _0x4df375["screw"] +
                      "×4"
                  : _0x154e6d
                    ? _0x154e6d["standard"] +
                      "\x20·\x2043×43×4\x20mm\x20·\x20配\x20" +
                      _0x154e6d["tNut"] +
                      "×4\x20+\x20" +
                      _0x154e6d["screw"] +
                      "×4"
                    : _0x51f4a6
                      ? _0x51f4a6["spec"] + "\x20·\x20铰杯Ø35×11.5mm\x20·\x20孔心距边22.5mm"
                      : _0xa1c9c8
                        ? _0xd27cbc +
                          "\x20·\x20" +
                          (_0xa1c9c8["kind"] === "slot-angle"
                            ? _0xa1c9c8["legs"]
                            : _0xa1c9c8["size"])
                            ["map"](k)
                            ["join"]("\x20×\x20") +
                          "\x20mm\x20·\x20" +
                          _0xa1c9c8["screw"] +
                          (_0xa1c9c8["nut"] ? "\x20·\x20" + _0xa1c9c8["nut"] : "")
                        : _0xa44efb || _0x18493b || _0x39345d
                          ? _0xa44efb || _0x18493b || "欧标" + _0x39345d + "型材通用"
                          : _0x2fafc3?.["sku"] && _0x2fafc3["sku"] !== "—"
                            ? "型号\x20" + _0x2fafc3["sku"]
                            : "规格待核实"
          : null,
      _0x2c2193 = _0x10af82 ? _0x16eebe(_0x48ed0a["endSlices"]) : null,
      _0x10c0a2 = _0x2c2193 ? _0x3f031c(_0x2c2193) : "",
      _0x346612 = _0x2c2193
        ? (() => {
            let _0x4c1a8d = _0x2c2193["start"]
                ? _0x3be4f4(_0x2fafc3?.["bounds"], _0x2c2193["start"])
                : 0x0,
              _0x140d2c = _0x2c2193["end"]
                ? _0x3be4f4(_0x2fafc3?.["bounds"], _0x2c2193["end"])
                : 0x0;
            return (
              _0x10c0a2 +
              "（外总长\x20" +
              k(_0x4e6eae) +
              "\x20mm\x20/\x20短边\x20" +
              k(Math["max"](0x0, _0x4e6eae - _0x4c1a8d - _0x140d2c)) +
              "\x20mm）"
            );
          })()
        : null,
      _0x165fd1 = _0x4df375?.["forWoodDoor"]
        ? [
            "wood-aluminum-hinge-kit",
            _0x4df375["series"],
            _0x4df375["color"],
            _0x4df375["selfTappingLengthMm"],
          ]
        : _0x2fafc3?.["sliderSeries"]
          ? ["slider-kit", _0x2fafc3["sku"], _0x1d5ca8["key"]]
          : _0x2fafc3?.["shelfSupportSeries"]
            ? ["shelf-support-kit", _0x2fafc3["sku"], _0x1d5ca8["key"]]
            : [
                _0x48ed0a["componentId"] || _0x48ed0a["type"],
                _0x2fafc3?.["sku"] || "",
                _0x2fafc3?.["meshHash"] || _0x2fafc3?.["sourceHash"] || "",
                _0x407cb9["key"],
                _0x4e6eae,
                _0x1d5ca8["key"],
                _0x496583,
                _0x2c2193 || null,
              ],
      _0x5caed7 = g(_0xbca952["length"] ? [..._0x165fd1, _0x48ed0a["id"]] : _0x165fd1),
      _0x3ac15f = _0xd9f79a === "boards" ? _0x48ed0a["pegboard"] || _0x2fafc3?.["pegboard"] : null,
      _0x3f8566 = null;
    if (_0x3ac15f) {
      let _0x2f407f = "孔径\x20" + k(_0x3ac15f["holeDiameter"]) + "\x20mm";
      if (_0x3ac15f["version"] === 0x2) {
        let _0x3c5a80 = _0x2519ee(_0x3ac15f),
          _0x115c74 = _0x3c5a80["filter"](
            (_0x15e897) => _0x15e897["diameter"] === _0x3ac15f["holeDiameter"],
          )["length"];
        _0x2f407f =
          "孔径\x20" +
          Q(_0x3ac15f["holeDiameter"]) +
          "\x20mm（" +
          _0x115c74 +
          "\x20孔）、" +
          Q(_0x3ac15f["smallHoleDiameter"]) +
          "\x20mm（" +
          (_0x3c5a80["length"] - _0x115c74) +
          "\x20孔）";
      }
      _0x3f8566 =
        "孔阵\x20" +
        _0x3ac15f["countX"] +
        "\x20×\x20" +
        _0x3ac15f["countY"] +
        "（" +
        _0x3ac15f["centers"]["length"] +
        "\x20孔），" +
        _0x2f407f +
        "，" +
        (_0x3ac15f["holeMode"] === "through" ? "通孔" : "盲孔") +
        "深\x20" +
        k(_0x3ac15f["holeDepth"]) +
        "\x20mm";
    }
    let _0x160109 =
      _0x11f7fd &&
      _0x48ed0a["type"] === "face" &&
      !_0x48ed0a["boardSurface"] &&
      !_0x48ed0a["boardSegment"] &&
      !_0x48ed0a["cabinetBoard"] &&
      _0x48ed0a["productionRole"] !== "board";
    (_0x59f368[_0xd9f79a]["push"]({
      key: _0x5caed7,
      entity: _0x48ed0a,
      selfDrawn: _0x160109,
      code: _0x2fafc3?.["sku"] || "—",
      photoKey: _0x56bf6b ? "angle-bracket:" + _0x56bf6b["code"] : null,
      name: _0x158162,
      accessorySpec: _0x441eda,
      accessorySeries: _0x56bf6b
        ? _0x56bf6b["profileSeries"]
        : _0xa1c9c8
          ? "" + _0xa1c9c8["series"] + _0xa1c9c8["series"]
          : _0x51f4a6
            ? "2020"
            : _0x2fafc3?.["shelfSupportSeries"] || _0x2fafc3?.["cubeConnectorSeries"] || null,
      material: _0xd9f79a === "accessories" ? "成品配件" : _0x1d5ca8["label"],
      ...(_0x51f4a6 || _0x4df375 || _0x154e6d || _0x56bf6b ? { unit: "套" } : {}),
      stockName: _0x10af82
        ? _0x9b279e +
          "｜" +
          _0x2fafc3["bounds"]["size"]["slice"](0x0, 0x2)["map"](k)["join"]("\x20×\x20") +
          "\x20mm\x20截面"
        : null,
      stockKey: g([
        _0x48ed0a["componentId"],
        _0x2fafc3?.["sku"],
        _0x2fafc3?.["meshHash"] || _0x2fafc3?.["sourceHash"],
        _0x2fafc3?.["bounds"]?.["size"]?.["slice"](0x0, 0x2),
        _0x1d5ca8["key"],
      ]),
      procurementSpec: st(_0x2fafc3),
      procurementKnown: !!st(_0x2fafc3),
      procurementCode: null,
      length: _0x4e6eae,
      sliceSummary: _0x10c0a2,
      boardSizeMm: _0x11f7fd ? _0x407cb9["size"] : null,
      areaMm2:
        _0x48ed0a["type"] === "face" && Math["abs"](_0x48ed0a["depth"]) < 1e-8
          ? null
          : _0x407cb9["areaMm2"],
      pegboard: !!_0x3ac15f,
      machiningKinds: _0xa6de4["map"]((_0x11a8fd) => _0x11a8fd["kind"]),
      machiningItems: _0xa6de4["map"]((_0x25e2bb) => ({
        memberId: _0x48ed0a["id"],
        kind: _0x25e2bb["kind"],
        end: _0x25e2bb["end"],
        diameter: _0x25e2bb["parameters"]?.["diameter"],
        thread: _0x25e2bb["thread"],
        effectiveDepthMm: _0x25e2bb["effectiveDepthMm"],
      })),
      notes: [
        ...(_0x346612 ? [_0x346612] : []),
        ..._0x3d7f41,
        ...(_0x56bf6b
          ? [
              "每套含" +
                _0x56bf6b["code"] +
                "角度角码\x201、" +
                _0x56bf6b["screw"] +
                "\x202、" +
                _0x56bf6b["tNut"] +
                "\x202、" +
                _0x56bf6b["washer"] +
                "\x202；不要求型材打孔",
            ]
          : []),
        ...(_0x3f8566 ? [_0x3f8566] : []),
        ...(_0x4bb4f9 ? [_0x2553a1] : []),
        ...(_0x226fe3
          ? [
              "承板卡槽条\x20" +
                _0x226fe3["code"] +
                "；按实际安装长度\x20" +
                k(_0x226fe3["lengthMm"]) +
                "\x20mm\x20每根计数，不作为铝型材加工杆",
            ]
          : []),
        ...(_0x51f4a6
          ? [
              _0x51f4a6["adapter"]
                ? "20型材木门内嵌大弯铰链套装（含60×39×19mm转接片+铰链+20-M4滑轨同款螺丝螺母）；按套计数；门板背面开Ø35×11.5mm铰杯孔（孔心距边22.5mm）"
                : "20型材木门" +
                  _0x51f4a6["mountLabel"] +
                  _0x51f4a6["label"] +
                  "铰链套装（含铰链+20-M4滑轨同款螺丝螺母，无需转接片）；按套计数；门板背面开Ø35×11.5mm铰杯孔（孔心距边22.5mm）",
            ]
          : []),
        ...(_0x2fafc3?.["cornerBracketProductCode"]
          ? [
              "每套含" +
                _0x2fafc3["cornerBracketProductCode"] +
                "角码\x201、" +
                _0x2fafc3["cornerBracketSpec"]["tNut"] +
                "\x202、" +
                _0x2fafc3["cornerBracketSpec"]["screw"] +
                "\x202、" +
                _0x2fafc3["cornerBracketSpec"]["washer"] +
                "\x202；不要求型材打孔",
              ...(_0x2fafc3["fitStatus"] === "pending-physical-fit"
                ? ["4040A\x20国标字样与欧槽\x208.2\x20适配待实物确认"]
                : []),
            ]
          : []),
        ...(_0xa1c9c8
          ? [
              "每套含" +
                (_0xa1c9c8["kind"] === "slot-angle" ? "内置角槽" : "连接板") +
                "\x201、" +
                _0xa1c9c8["screw"] +
                "\x20" +
                _0x2fafc3["kitContents"]["screw"] +
                (_0xa1c9c8["nut"]
                  ? "、" + _0xa1c9c8["nut"] + "\x20" + _0x2fafc3["kitContents"]["tNut"]
                  : "") +
                "；不生成型材加工",
            ]
          : []),
        ...(_0x2fafc3?.["cubeConnectorSeries"]
          ? ["每套含立方体\x201、螺钉\x203、装饰盖\x203；装配工法待确认"]
          : []),
        ...(_0x2fafc3?.["shelfSupportSeries"]
          ? ["每套含支撑体\x201、M4\x20机米\x201、M5\x20自攻\x201"]
          : []),
        ...(_0x2fafc3?.["shelfSupportFace"] === "reverse"
          ? ["反装薄板时原配\x20M5\x20自攻过长，须另配合适长度"]
          : []),
        ..._0xbca952["map"](
          (_0x1c17e1) => (_0x48ed0a["type"] === "face" ? "待确认：" : "加工待修正：") + _0x1c17e1,
        ),
      ],
      status:
        _0x2fafc3?.["fitStatus"] === "pending-physical-fit"
          ? "待实配"
          : _0xbca952["length"]
            ? "待核实"
            : "",
      kind: _0x226fe3
        ? "slot-strip"
        : _0x2fafc3?.["cornerBracketProductCode"]
          ? "corner-bracket-kit"
          : _0x56bf6b
            ? "angle-bracket-kit"
            : _0x4df375
              ? "aluminum-hinge-kit"
              : _0x154e6d
                ? "aircraft-latch-kit"
                : _0x51f4a6
                  ? "wood-cup-hinge-kit"
                  : _0xa1c9c8
                    ? "slot-plate-kit"
                    : _0x4bb4f9
                      ? "local-floor-product"
                      : _0x2fafc3?.["cubeConnectorSeries"]
                        ? "cube-connector-kit"
                        : _0x2fafc3?.["shelfSupportSeries"]
                          ? "shelf-support-kit"
                          : _0x2fafc3?.["sliderSeries"]
                            ? "slider-kit"
                            : _0x2fafc3?.["boardFastenerSeries"]
                              ? "board-fastener-kit"
                              : _0x2fafc3?.["kind"] === "board"
                                ? "board"
                                : _0x48ed0a["type"],
      group: _0x48ed0a["groupName"] || _0x48ed0a["groupId"] || "",
    }),
      _0x4df375?.["forWoodDoor"] &&
        _0x4df375["selfTappingScrew"] &&
        _0x59f368["accessories"]["push"]({
          key: g(["wood-hinge-self-tapping-screw", "M4", _0x4df375["selfTappingLengthMm"]]),
          entity: _0x48ed0a,
          code: "ST-M4X" + _0x4df375["selfTappingLengthMm"],
          name: _0x4df375["selfTappingScrew"],
          accessorySpec:
            "304不锈钢\x20·\x20盘头Ø8.6×2.2\x20mm\x20·\x20内六角对边2.5\x20mm\x20·\x20长度\x20" +
            _0x4df375["selfTappingLengthMm"] +
            "\x20mm（海洋板外装铝合页门板侧配套，每只合页\x202\x20颗）",
          material: "304不锈钢",
          quantity: _0x4df375["selfTappingCount"] || 0x2,
          unit: "颗",
          notes: ["海洋板内嵌门外装铝合页门板侧专用自攻螺丝，按门板厚度自动匹配规格"],
          status: "",
          kind: "wood-hinge-self-tapping-screw",
          group: _0x48ed0a["groupName"] || _0x48ed0a["groupId"] || "",
        }));
  }
  for (let [_0x1ec93b, _0xe0e743] of _0x55c092)
    _0x59f368["accessories"]["push"]({
      key: g(["detached-slide-pair", _0x1ec93b]),
      entity: _0xe0e743["entity"],
      code: _0x1ec93b,
      name:
        "Hettich\x20KA4532\x20Silent\x20System\x20侧装三节轨｜" + _0xe0e743["length"] + "\x20mm",
      material: "镀锌钢",
      quantity: Math["ceil"](_0xe0e743["quantity"] / 0x6),
      unit: "对",
      notes: [
        "当前保留\x20" +
          _0xe0e743["quantity"] +
          "\x20段轨道，按每副\x206\x20段计采购；安装孔位需按实物核对",
      ],
      status: "",
      kind: "drawer-slide-pair",
    });
  for (let _0x47cdda of _0x1d40bf["connections"] || []) {
    if (_0x47cdda["kind"] === "end-cap") {
      if (
        !_0x42dda0["has"](_0x47cdda["hostEntityId"]) ||
        !_0x42dda0["has"](_0x47cdda["connectorEntityIds"]?.[0x0])
      )
        continue;
      for (let _0x6ed587 of _0x47cdda["specifiedHardware"] || [])
        _0x59f368["accessories"]["push"]({
          key: g([
            "end-cap-screw",
            _0x6ed587["standard"],
            _0x6ed587["thread"],
            _0x6ed587["lengthMm"],
          ]),
          record: _0x47cdda,
          code: "—",
          name: "倒边内六角螺丝\x20" + _0x6ed587["thread"] + "×" + _0x6ed587["lengthMm"],
          material: "钢",
          quantity: _0x6ed587["quantity"],
          notes: ["随端盖安装配套；螺丝朝型材内"],
          status: "已安装",
          kind: "end-cap-screw",
        });
      continue;
    }
    if (
      _0x47cdda["purpose"] !== "machining-plan" ||
      _0x47cdda["connectorEntityIds"]?.["length"] ||
      _0x47cdda["hardware"]?.["length"] ||
      !_0x42dda0["has"](_0x47cdda["srcEntityId"]) ||
      !_0x42dda0["has"](_0x47cdda["dstEntityId"])
    )
      continue;
    let _0x2df7ee = _0x47cdda["specifiedHardware"] || [],
      _0x1cc28e = _0x2df7ee["find"]((_0x2b5831) => _0x2b5831["role"] === "clip"),
      _0x158028 = _0x1cc28e
        ? _0x2df7ee["find"]((_0x475b4a) => _0x475b4a["role"] === "screw")
        : null;
    if (_0x1cc28e && _0x158028) {
      if (!Number["isFinite"](_0x1cc28e["quantity"]) || _0x1cc28e["quantity"] <= 0x0)
        throw Error("计划五金数量无效，无法导出");
      let _0x4b436c = String(_0x1cc28e["sku"] || _0x1cc28e["standard"] || "")["match"](
          /OB(20|30|40)/i,
        )?.[0x1],
        _0xe062f3 =
          (["2020", "3030", "4040"]["includes"](_0x47cdda["specification"]?.["series"])
            ? _0x47cdda["specification"]["series"]
            : null) ||
          String(_0x1cc28e["sku"] || _0x1cc28e["standard"] || "")["match"](
            /(2020|3030|4040)/,
          )?.[0x1] ||
          (_0x4b436c ? _0x4b436c["repeat"](0x2) : null) ||
          (_0x158028["thread"] === "M6" ? "2020" : "3030"),
        _0x5c2794 =
          _0xe062f3 === "2020"
            ? "专用螺丝\x20" + _0x158028["thread"] + "×" + _0x158028["lengthMm"]
            : "半圆头螺丝\x20" + _0x158028["thread"] + "×" + _0x158028["lengthMm"],
        _0x2b7a41 = _0x1cc28e["sku"] || "SPRING-CLIP-" + _0xe062f3;
      _0x59f368["accessories"]["push"]({
        key: g(["spring-clip-kit", _0xe062f3, _0x158028["thread"], _0x158028["lengthMm"]]),
        record: _0x47cdda,
        code: _0x2b7a41,
        name: "欧标" + _0xe062f3 + "弹性扣件套装",
        accessorySpec: "欧标" + _0xe062f3 + "扣件\x20+\x20" + _0x5c2794,
        accessorySeries: _0xe062f3,
        material: "碳钢镀镍",
        quantity: _0x1cc28e["quantity"],
        unit: "套",
        notes: [
          "每套含欧标" + _0xe062f3 + "弹性扣件\x201\x20个\x20+\x20" + _0x5c2794 + "\x201\x20颗",
        ],
        status: "",
        kind: "spring-clip-kit",
      });
      for (let _0x194d18 of _0x2df7ee) {
        if (_0x194d18 === _0x1cc28e || _0x194d18 === _0x158028) continue;
        if (!Number["isFinite"](_0x194d18["quantity"]) || _0x194d18["quantity"] <= 0x0)
          throw Error("计划五金数量无效，无法导出");
        let _0x3dd362 = _0x194d18["standard"] === "无头全牙紧定螺丝",
          _0x11b32d = [
            _0x3dd362
              ? "全牙螺杆"
              : _0x194d18["standard"] === "DIN\x20912"
                ? "杯头螺丝"
                : _0x194d18["standard"] === "ISO\x207380-1"
                  ? "半圆头螺丝"
                  : "螺钉",
            _0x3dd362 ? "" : _0x194d18["standard"] || "",
            (_0x194d18["thread"] || "") + "×" + (_0x194d18["lengthMm"] || ""),
          ]
            ["filter"](Boolean)
            ["join"]("\x20"),
          _0x4c5159 =
            _0x194d18["role"] === "screw" &&
            _0x194d18["standard"] === "DIN\x20912" &&
            ((_0x194d18["thread"] === "M8" &&
              [0x23, 0x28, 0x2d]["includes"](_0x194d18["lengthMm"])) ||
              (_0x194d18["thread"] === "M6" && _0x194d18["lengthMm"] === 0x1e))
              ? "planned:DIN912-" + _0x194d18["thread"] + "-" + _0x194d18["lengthMm"]
              : null;
        _0x59f368["accessories"]["push"]({
          key: g([
            "planned",
            _0x194d18["role"],
            _0x194d18["standard"],
            _0x194d18["thread"],
            _0x194d18["lengthMm"],
            _0x194d18["sku"],
          ]),
          record: _0x47cdda,
          code: _0x194d18["sku"] || "—",
          photoKey: _0x4c5159,
          name: _0x11b32d,
          material: "材质未提供",
          quantity: _0x194d18["quantity"],
          ...(_0x3dd362 ? { unit: "根" } : {}),
          notes: ["计划配套，未作为实体安装"],
          status: "",
          kind: "planned",
        });
      }
      continue;
    }
    for (let _0x153038 of _0x2df7ee) {
      if (!Number["isFinite"](_0x153038["quantity"]) || _0x153038["quantity"] <= 0x0)
        throw Error("计划五金数量无效，无法导出");
      let _0x39792e = _0x153038["standard"] === "无头全牙紧定螺丝",
        _0x311daf = _0x39792e
          ? "全牙螺杆"
          : _0x153038["standard"] === "DIN\x20912"
            ? "杯头螺丝"
            : _0x153038["standard"] === "ISO\x207380-1"
              ? "半圆头螺丝"
              : "螺钉",
        _0x55e61f =
          _0x153038["role"] === "clip"
            ? "弹性扣件\x20" + (_0x153038["sku"] || _0x153038["standard"] || "")
            : [
                _0x311daf,
                _0x39792e ? "" : _0x153038["standard"] || "",
                (_0x153038["thread"] || "") + "×" + (_0x153038["lengthMm"] || ""),
              ]
                ["filter"](Boolean)
                ["join"]("\x20"),
        _0x5f296e =
          _0x153038["role"] === "screw" &&
          _0x153038["standard"] === "DIN\x20912" &&
          ((_0x153038["thread"] === "M8" &&
            [0x23, 0x28, 0x2d]["includes"](_0x153038["lengthMm"])) ||
            (_0x153038["thread"] === "M6" && _0x153038["lengthMm"] === 0x1e))
            ? "planned:DIN912-" + _0x153038["thread"] + "-" + _0x153038["lengthMm"]
            : null;
      _0x59f368["accessories"]["push"]({
        key: g([
          "planned",
          _0x153038["role"],
          _0x153038["standard"],
          _0x153038["thread"],
          _0x153038["lengthMm"],
          _0x153038["sku"],
        ]),
        record: _0x47cdda,
        code: _0x153038["sku"] || "—",
        photoKey: _0x5f296e,
        name: _0x55e61f,
        material: "材质未提供",
        quantity: _0x153038["quantity"],
        ...(_0x39792e ? { unit: "根" } : {}),
        notes: ["计划配套，未作为实体安装"],
        status: "",
        kind: "planned",
      });
    }
  }
  let _0x2a08a4 = [],
    _0x3ffe92 = [],
    _0x42a946 = new Map(),
    _0x360404 = [],
    _0x3f42c2 = 0x0;
  for (let [_0x5b34bc, _0xec64aa] of [
    ["profiles", "铝型材"],
    ["accessories", "配件五金"],
    ["boards", "板材"],
  ]) {
    let _0x6e1940 = new Map();
    for (let _0x518b24 of _0x59f368[_0x5b34bc]) {
      _0x6e1940["has"](_0x518b24["key"]) ||
        _0x6e1940["set"](_0x518b24["key"], {
          ..._0x518b24,
          members: [],
          memberQuantities: new Map(),
          records: [],
          recordQuantities: new Map(),
          quantity: 0x0,
          notes: new Set(),
          machiningCounts: {},
          machiningItems: [],
        });
      let _0x56009e = _0x6e1940["get"](_0x518b24["key"]),
        _0x494b94 = _0x518b24["quantity"] || 0x1;
      ((_0x56009e["quantity"] += _0x494b94),
        _0x518b24["entity"] &&
          (_0x56009e["members"]["push"](_0x518b24["entity"]),
          _0x56009e["memberQuantities"]["set"](
            _0x518b24["entity"]["id"],
            (_0x56009e["memberQuantities"]["get"](_0x518b24["entity"]["id"]) || 0x0) + _0x494b94,
          )),
        _0x518b24["record"] &&
          (_0x56009e["records"]["push"](_0x518b24["record"]),
          _0x56009e["recordQuantities"]["set"](
            _0x518b24["record"]["id"],
            (_0x56009e["recordQuantities"]["get"](_0x518b24["record"]["id"]) || 0x0) + _0x494b94,
          )));
      for (let _0x4cbe03 of _0x518b24["machiningKinds"] || [])
        _0x56009e["machiningCounts"][_0x4cbe03] =
          (_0x56009e["machiningCounts"][_0x4cbe03] || 0x0) + 0x1;
      _0x56009e["machiningItems"]["push"](...(_0x518b24["machiningItems"] || []));
      for (let _0xed111a of _0x518b24["notes"]) _0x56009e["notes"]["add"](_0xed111a);
    }
    let _0x37c8a8 = [];
    for (let _0x21ce3d of _0x6e1940["values"]()) {
      let _0x8c1016 = _0x5b34bc + ":" + _0x21ce3d["key"],
        _0xeb347a = JSON["stringify"]([
          _0x21ce3d["quantity"],
          [..._0x21ce3d["memberQuantities"]]["sort"](),
          [..._0x21ce3d["recordQuantities"]]["sort"](),
        ]),
        _0x143040 = {
          section: _0x5b34bc,
          position: ++_0x3f42c2,
          sourceKey: _0x8c1016,
          sourceSignature: _0xeb347a,
          selfDrawn: !!_0x21ce3d["selfDrawn"],
          code: _0x21ce3d["code"],
          procurementCode: _0x21ce3d["procurementCode"] || null,
          procurementSpec: _0x21ce3d["procurementSpec"] || null,
          procurementKnown: !!_0x21ce3d["procurementKnown"],
          profileSourceId: _0x21ce3d["profileSourceId"] || null,
          photoKey: _0x21ce3d["photoKey"] || null,
          name: _0x21ce3d["name"],
          accessorySpec: _0x21ce3d["accessorySpec"] || null,
          accessorySeries: _0x21ce3d["accessorySeries"] || null,
          accessoryThread: _0x21ce3d["accessoryThread"] || null,
          material: _0x21ce3d["material"],
          unit:
            _0x21ce3d["unit"] ||
            (_0x5b34bc === "profiles"
              ? "支"
              : _0x5b34bc === "boards"
                ? "块"
                : _0x21ce3d["kind"] === "drawer-slide-pair"
                  ? "对"
                  : _0x21ce3d["kind"] === "slot-strip"
                    ? "根"
                    : [
                          "slider-kit",
                          "board-fastener-kit",
                          "corner-bracket-kit",
                          "slot-plate-kit",
                          "aluminum-hinge-kit",
                          "aircraft-latch-kit",
                          "drawer-cam",
                          "drawer-threeway-kit",
                          "cube-connector-kit",
                          "shelf-support-kit",
                          "drawer-shelf-support-kit",
                        ]["includes"](_0x21ce3d["kind"])
                      ? "套"
                      : "个"),
          quantity: _0x21ce3d["quantity"],
          relatedParts: "",
          note: "",
          members: _0x21ce3d["members"],
          memberQuantities: _0x21ce3d["memberQuantities"],
          records: _0x21ce3d["records"],
          recordQuantities: _0x21ce3d["recordQuantities"],
          status: _0x21ce3d["status"],
          lengthMm: _0x21ce3d["length"],
          sliceSummary: _0x21ce3d["sliceSummary"] || "",
          boardSizeMm: _0x21ce3d["boardSizeMm"],
          areaMm2: _0x21ce3d["areaMm2"],
          pegboard: !!_0x21ce3d["pegboard"],
          stockName: _0x21ce3d["stockName"],
          stockKey: _0x21ce3d["stockKey"],
          kind: _0x21ce3d["kind"],
          machiningPlan: _0x21ce3d["machiningPlan"],
          machiningCounts: _0x21ce3d["machiningCounts"],
          machiningItems: _0x21ce3d["machiningItems"],
          notes: [..._0x21ce3d["notes"]],
        };
      (_0x37c8a8["push"](_0x143040), _0x3ffe92["push"](_0x143040));
      for (let _0x22553c of _0x143040["members"]) _0x42a946["set"](_0x22553c["id"], _0x143040);
      for (let _0x242584 of _0x143040["records"]) _0x360404["push"]([_0x143040, _0x242584]);
    }
    _0x2a08a4["push"]({
      key: _0x5b34bc,
      title: _0xec64aa,
      rows: _0x37c8a8,
      subtotal: _0x37c8a8["reduce"](
        (_0x2594df, _0x28e21a) => _0x2594df + _0x28e21a["quantity"],
        0x0,
      ),
    });
  }
  let _0x2a5783 = (_0x49752e) =>
      _0x49752e["partNumber"] ||
      "位置\x20" + (_0x42a946["get"](_0x49752e["id"])?.["position"] || "?"),
    _0x133f80 = new Map(),
    _0x39d882 = (_0x3e4311, _0x1be73b) => {
      (_0x133f80["has"](_0x3e4311) || _0x133f80["set"](_0x3e4311, []),
        _0x133f80["get"](_0x3e4311)["push"](_0x1be73b));
    };
  for (let [_0x4d03f9, _0x1a0bc2] of _0x360404)
    for (let _0x96c644 of new Set([
      _0x1a0bc2["srcEntityId"],
      _0x1a0bc2["dstEntityId"],
      ...(_0x1a0bc2["profileIds"] || []),
    ]))
      _0x39d882(_0x96c644, {
        key: "planned:" + _0x1a0bc2["id"] + ":" + _0x4d03f9["position"],
        position: _0x4d03f9["position"],
        name: _0x4d03f9["name"],
        quantity: _0x4d03f9["recordQuantities"]["get"](_0x1a0bc2["id"]),
      });
  for (let _0x108057 of _0x1d40bf["connections"] || [])
    if (
      _0x108057["purpose"] !== "machining-plan" ||
      ["end-cap", "floor-mount"]["includes"](_0x108057["kind"])
    )
      for (let _0x1308bc of new Set([
        ...(_0x108057["connectorEntityIds"] || []),
        ...(_0x108057["hardware"] || [])["map"]((_0x4e766c) => _0x4e766c["entityId"]),
      ])) {
        let _0x157855 = _0x42a946["get"](_0x1308bc);
        if (_0x157855) {
          for (let _0x369b18 of ["end-cap", "floor-mount"]["includes"](_0x108057["kind"])
            ? [_0x108057["hostEntityId"]]
            : new Set([
                _0x108057["srcEntityId"],
                _0x108057["dstEntityId"],
                ...(_0x108057["profileIds"] || []),
              ]))
            _0x39d882(_0x369b18, {
              key: "actual:" + _0x108057["id"] + ":" + _0x1308bc,
              position: _0x157855["position"],
              name: _0x157855["name"],
              quantity: 0x1,
            });
        }
      }
  for (let _0x3553c9 of _0x3ffe92) {
    let _0x5ce956 = new Set();
    for (let _0x13cbfc of _0x3553c9["members"])
      for (let _0x49fd49 of _0x5f510f["get"](_0x13cbfc["id"]) || []) {
        let _0x3c1f02 = _0x42dda0["get"](_0x49fd49);
        _0x3c1f02 && _0x5ce956["add"](_0x2a5783(_0x3c1f02));
      }
    for (let _0x4c488e of _0x3553c9["records"])
      for (let _0x472fc6 of [_0x4c488e["srcEntityId"], _0x4c488e["dstEntityId"]]) {
        let _0x222e9e = _0x42dda0["get"](_0x472fc6);
        _0x222e9e && _0x5ce956["add"](_0x2a5783(_0x222e9e));
      }
    _0x3553c9["relatedParts"] = [..._0x5ce956]["sort"]()["join"]("、") || "未关联";
    let _0x29aeaa = _0x3553c9["members"]["map"]((_0x4ab2b1) => _0x2a5783(_0x4ab2b1)),
      _0x2c7eeb = [
        ...new Set(
          _0x3553c9["members"]
            ["map"]((_0x423420) => _0x423420["groupName"] || _0x423420["groupId"])
            ["filter"](Boolean),
        ),
      ],
      _0x7e4539 = qt(_0x3553c9["members"], _0x133f80);
    _0x3553c9["note"] =
      [
        _0x29aeaa["length"] ? "成员：" + _0x29aeaa["join"]("、") : "",
        _0x2c7eeb["length"] ? "组：" + _0x2c7eeb["join"]("、") : "",
        _0x7e4539["length"] ? "连接五金：" + _0x7e4539["join"]("；") : "",
        ..._0x3553c9["notes"],
      ]
        ["filter"](Boolean)
        ["join"]("；") || "—";
  }
  let _0x4d9149 = _0x2a08a4[0x0]["rows"],
    _0x10b6f8 = _0x2a08a4[0x2]["rows"],
    _0x455c4a = {
      types: _0x3ffe92["length"],
      totalPieces: _0x3ffe92["reduce"](
        (_0x56eab7, _0x5238b2) => _0x56eab7 + _0x5238b2["quantity"],
        0x0,
      ),
      profilePieces: _0x2a08a4[0x0]["subtotal"],
      profileMeters: Y(
        _0x4d9149["reduce"](
          (_0x57f0f4, _0x480612) => _0x57f0f4 + _0x480612["quantity"] * _0x480612["lengthMm"],
          0x0,
        ) / 0x3e8,
      ),
      accessoryPieces: _0x2a08a4[0x1]["subtotal"],
      sliderKits: _0x2a08a4[0x1]["rows"]
        ["filter"]((_0x3639bb) => _0x3639bb["kind"] === "slider-kit")
        ["reduce"]((_0x12e648, _0x47ddf6) => _0x12e648 + _0x47ddf6["quantity"], 0x0),
      shelfSupportKits: _0x2a08a4[0x1]["rows"]
        ["filter"]((_0x9ef5bf) =>
          ["shelf-support-kit", "drawer-shelf-support-kit"]["includes"](_0x9ef5bf["kind"]),
        )
        ["reduce"]((_0x390384, _0x3441ac) => _0x390384 + _0x3441ac["quantity"], 0x0),
      boardFastenerKits: _0x2a08a4[0x1]["rows"]
        ["filter"]((_0x5c68bb) => _0x5c68bb["kind"] === "board-fastener-kit")
        ["reduce"]((_0x233848, _0x109a2c) => _0x233848 + _0x109a2c["quantity"], 0x0),
      boardPieces: _0x2a08a4[0x2]["subtotal"],
      boardAreaM2: Y(
        _0x10b6f8["reduce"](
          (_0x198b79, _0x3f76e9) =>
            _0x198b79 + (_0x3f76e9["areaMm2"] || 0x0) * _0x3f76e9["quantity"],
          0x0,
        ) / 0xf4240,
      ),
      weight: "未提供",
      boardAreaStatus: _0x10b6f8["some"](
        (_0x5ac642) => _0x5ac642["areaMm2"] == null || _0x5ac642["areaMm2"] <= 0x0,
      )
        ? "含面积待确认板件"
        : "已计算",
    },
    _0x2a1e3d = Dt(_0x4d9149, _0x64a165, _0x5378dc),
    _0x1c9029 = new Date(),
    _0x4ee398 =
      _0x1c9029["getFullYear"]() +
      "-" +
      String(_0x1c9029["getMonth"]() + 0x1)["padStart"](0x2, "0") +
      "-" +
      String(_0x1c9029["getDate"]())["padStart"](0x2, "0");
  return {
    meta: {
      project: ce(_0x2c55a9["project"] || _0x1d40bf["name"] || ""),
      customer: ce(_0x2c55a9["customer"]),
      size: It(_0xcafd00, _0x1d40bf),
      designer: ce(_0x2c55a9["designer"]),
      phone: ce(_0x2c55a9["phone"]),
      date: ce(_0x2c55a9["date"] || _0x4ee398),
      scope: _0x3b3167 ? "选定可见实体" : "整个工程（仅可见实体）",
    },
    sections: _0x2a08a4,
    rows: _0x3ffe92,
    summary: _0x455c4a,
    cutting: _0x2a1e3d,
    issues: _0x48c120,
  };
}
export { Pt as a, Qt as b };
