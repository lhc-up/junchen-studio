import { Wb as _0x543de6 } from "./chunk-WOMNMX6Q.js";
import {
  A as _0x2aa156,
  C as _0xacf7ee,
  D as _0x1de944,
  G as _0x42c1bf,
} from "./chunk-GISH4TRA.js";
import { a as _0xf15e77 } from "./chunk-FDZ32DBG.js";
import * as _0x3a1d17 from "three";
var ot = Object["freeze"]([
    {
      id: "10x10",
      name: "10×10\x20橱柜嵌入式铝槽（常用）",
      widthMm: 0xa,
      depthMm: 0xa,
      flangeWidthMm: 0xc,
      flangeThickMm: 1.2,
    },
    {
      id: "12x10",
      name: "12×10\x20宽边嵌入式铝槽",
      widthMm: 0xc,
      depthMm: 0xa,
      flangeWidthMm: 0xe,
      flangeThickMm: 1.2,
    },
    {
      id: "16x8",
      name: "16×8\x20浅宽嵌入式铝槽",
      widthMm: 0x10,
      depthMm: 0x8,
      flangeWidthMm: 0x12,
      flangeThickMm: 1.2,
    },
    {
      id: "custom",
      name: "自定义槽宽\x20/\x20槽深",
      widthMm: 0xa,
      depthMm: 0xa,
      flangeWidthMm: 0xc,
      flangeThickMm: 1.2,
    },
  ]),
  _ = Object["freeze"]([
    { id: "3000K", label: "3000K\x20暖白光", hex: "#ffd08a" },
    { id: "4000K", label: "4000K\x20中性白光（默认）", hex: "#fff0d6" },
    { id: "6000K", label: "6000K\x20正白光", hex: "#eef6ff" },
    { id: "custom", label: "自定义颜色（RGB）", hex: "#ff9d42" },
  ]),
  d = (_0xe835ab) => Math["round"](_0xe835ab * 0x3e8) / 0x3e8,
  y = (_0x49ab09) => Math["round"](_0x49ab09 * 0x2) / 0x2,
  b = (_0x3d16e6, _0x3f61b6, _0x554486) =>
    Math["max"](_0x3f61b6, Math["min"](_0x554486, _0x3d16e6));
function j(_0x3f608e = "4000K", _0x2b9815 = "#ff9d42") {
  return _0x3f608e === "custom"
    ? /^#[0-9a-fA-F]{6}$/["test"](String(_0x2b9815 || ""))
      ? _0x2b9815
      : "#ff9d42"
    : _["find"]((_0x550039) => _0x550039["id"] === _0x3f608e)?.["hex"] || "#fff0d6";
}
function U(_0x34382e, _0x12ecfc) {
  if (!_0x34382e || !_0x2aa156(_0x34382e, _0x12ecfc) || _0x34382e["type"] === "component")
    return null;
  let _0x432e41 = _0xacf7ee(_0x34382e, _0x12ecfc),
    _0x181bb0 = _0x432e41["polygon"]["map"]((_0x152a96) => _0x152a96[0x0]),
    _0x4be6c8 = _0x432e41["polygon"]["map"]((_0x1a3229) => _0x1a3229[0x1]),
    _0x289a46 = Math["min"](..._0x181bb0),
    _0x5b8667 = Math["max"](..._0x181bb0),
    _0x336526 = Math["min"](..._0x4be6c8),
    _0x57c00b = Math["max"](..._0x4be6c8),
    _0x59cf5b = d(_0x5b8667 - _0x289a46),
    _0xca7d70 = d(_0x57c00b - _0x336526),
    _0x4a4f1f = d(Math["abs"](_0x432e41["depth"]));
  if (!(_0x59cf5b > 0x14 && _0xca7d70 > 0x14 && _0x4a4f1f > 0x0)) return null;
  let _0x557b3d = _0xf15e77(_0x34382e, _0x12ecfc);
  return {
    id: _0x34382e["id"],
    name: _0x34382e["partNumber"] || _0x34382e["name"] || "板件",
    minX: _0x289a46,
    maxX: _0x5b8667,
    minY: _0x336526,
    maxY: _0x57c00b,
    width: _0x59cf5b,
    height: _0xca7d70,
    thickness: _0x4a4f1f,
    polygon: _0x432e41["polygon"],
    holes: _0x432e41["holes"] || [],
    matrix: _0x557b3d,
  };
}
function it(_0x476192, _0x3704cc = {}) {
  let _0x20a958 = _0x476192["width"] >= _0x476192["height"],
    _0x1d76ea = _0x3704cc["axis"] || (_0x20a958 ? "x" : "y"),
    _0x294b2e = b(Number(_0x3704cc["grooveWidthMm"]) || 0xa, 0x4, 0x28),
    _0x4bae9d = Math["max"](0x2, Math["min"](0x12, _0x476192["thickness"] - 0x2)),
    _0x3f94df = b(Number(_0x3704cc["grooveDepthMm"]) || 0xa, 0x2, _0x4bae9d),
    _0x34ce8c = _0x1d76ea === "x" ? _0x476192["width"] : _0x476192["height"],
    _0x1d0afc = _0x1d76ea === "x" ? _0x476192["height"] : _0x476192["width"],
    _0x6125b8 = b(
      Number(_0x3704cc["startMarginMm"] ?? 0x14),
      0x0,
      Math["max"](0x0, _0x34ce8c / 0x2 - 0x14),
    ),
    _0x4583e5 = b(
      Number(_0x3704cc["endMarginMm"] ?? 0x14),
      0x0,
      Math["max"](0x0, _0x34ce8c / 0x2 - 0x14),
    ),
    _0x42922d = b(
      Number(_0x3704cc["offsetFromEdgeMm"] ?? Math["min"](0x3c, _0x1d0afc / 0x2)),
      _0x294b2e / 0x2 + 0x5,
      Math["max"](_0x294b2e / 0x2 + 0x5, _0x1d0afc - _0x294b2e / 0x2 - 0x5),
    );
  return {
    slotId: _0x3704cc["slotId"] || "lc-" + _0x476192["id"]["slice"](0x0, 0x8),
    boardId: _0x476192["id"],
    axis: _0x1d76ea,
    offsetFromEdgeMm: y(_0x42922d),
    startMarginMm: y(_0x6125b8),
    endMarginMm: y(_0x4583e5),
    grooveWidthMm: y(_0x294b2e),
    grooveDepthMm: y(_0x3f94df),
    face: _0x3704cc["face"] === "top" ? "top" : "bottom",
    wireExit: _0x3704cc["wireExit"] || "both",
  };
}
function $(_0x47aa76, _0x4f12e7) {
  let _0x2ad2cf = Math["max"](0x4, Number(_0x4f12e7["grooveWidthMm"]) || 0xa),
    _0x4ed989 = b(
      Number(_0x4f12e7["grooveDepthMm"]) || 0xa,
      0x2,
      Math["max"](0x2, _0x47aa76["thickness"] - 0x1),
    );
  if (_0x4f12e7["axis"] === "x") {
    let _0x3ea082 =
        _0x47aa76["minX"] +
        b(Number(_0x4f12e7["startMarginMm"]) || 0x0, 0x0, _0x47aa76["width"] - 0xa),
      _0x173225 =
        _0x47aa76["maxX"] -
        b(Number(_0x4f12e7["endMarginMm"]) || 0x0, 0x0, _0x47aa76["width"] - 0xa),
      _0x22c9d7 = Math["max"](0xa, _0x173225 - _0x3ea082),
      _0xf36b3c =
        _0x47aa76["minY"] +
        b(
          Number(_0x4f12e7["offsetFromEdgeMm"]) || _0x47aa76["height"] / 0x2,
          _0x2ad2cf / 0x2 + 0x2,
          _0x47aa76["height"] - _0x2ad2cf / 0x2 - 0x2,
        ),
      _0x2d1193 = (_0x3ea082 + _0x173225) / 0x2;
    return {
      cx: d(_0x2d1193),
      cy: d(_0xf36b3c),
      w: d(_0x22c9d7),
      h: d(_0x2ad2cf),
      lengthMm: d(_0x22c9d7),
      depthMm: d(_0x4ed989),
      startPt: [d(_0x3ea082), d(_0xf36b3c)],
      endPt: [d(_0x173225), d(_0xf36b3c)],
      startDir: [-0x1, 0x0],
      endDir: [0x1, 0x0],
    };
  }
  let _0x48b764 =
      _0x47aa76["minY"] +
      b(Number(_0x4f12e7["startMarginMm"]) || 0x0, 0x0, _0x47aa76["height"] - 0xa),
    _0x2efada =
      _0x47aa76["maxY"] -
      b(Number(_0x4f12e7["endMarginMm"]) || 0x0, 0x0, _0x47aa76["height"] - 0xa),
    _0x12b6c6 = Math["max"](0xa, _0x2efada - _0x48b764),
    _0x4cf8e0 =
      _0x47aa76["minX"] +
      b(
        Number(_0x4f12e7["offsetFromEdgeMm"]) || _0x47aa76["width"] / 0x2,
        _0x2ad2cf / 0x2 + 0x2,
        _0x47aa76["width"] - _0x2ad2cf / 0x2 - 0x2,
      ),
    _0x40a366 = (_0x48b764 + _0x2efada) / 0x2;
  return {
    cx: d(_0x4cf8e0),
    cy: d(_0x40a366),
    w: d(_0x2ad2cf),
    h: d(_0x12b6c6),
    lengthMm: d(_0x12b6c6),
    depthMm: d(_0x4ed989),
    startPt: [d(_0x4cf8e0), d(_0x48b764)],
    endPt: [d(_0x4cf8e0), d(_0x2efada)],
    startDir: [0x0, -0x1],
    endDir: [0x0, 0x1],
  };
}
function rt(_0x374c13, _0x4df350, _0xb324cb = [], _0x31e419 = {}) {
  let _0x5a0191 = b(Number(_0x31e419["wireHoleDiameterMm"]) || 0x8, 0x4, 0x14),
    _0x32bcf6 = new Set(_0xb324cb),
    _0x54655a = _0x374c13["entities"]["filter"](
      (_0x255c25) =>
        !_0x255c25["hidden"] &&
        !_0x255c25["locked"] &&
        _0x255c25["type"] === "component" &&
        _0x374c13["definitions"][_0x255c25["componentId"]]?.["kind"] === "profile" &&
        (_0x32bcf6["size"] ? _0x32bcf6["has"](_0x255c25["id"]) : !0x0),
    ),
    _0x4ea5cd = [],
    _0x4e6c1f = [];
  for (let _0x39a3e3 of _0x4df350) {
    let { frame: _0x5dc757, slot: _0x3b6ac2 } = _0x39a3e3;
    if (!_0x5dc757 || !_0x3b6ac2) continue;
    let _0x20f6ef = $(_0x5dc757, _0x3b6ac2),
      _0x5cd9dc =
        _0x3b6ac2["face"] === "top"
          ? _0x5dc757["thickness"] - _0x20f6ef["depthMm"] / 0x2
          : _0x20f6ef["depthMm"] / 0x2,
      _0x90422a = [];
    ((_0x3b6ac2["wireExit"] === "start" || _0x3b6ac2["wireExit"] === "both") &&
      _0x90422a["push"]({ side: "start", pt: _0x20f6ef["startPt"], dir: _0x20f6ef["startDir"] }),
      (_0x3b6ac2["wireExit"] === "end" || _0x3b6ac2["wireExit"] === "both") &&
        _0x90422a["push"]({ side: "end", pt: _0x20f6ef["endPt"], dir: _0x20f6ef["endDir"] }));
    for (let _0x1b67b4 of _0x90422a) {
      let _0x29ab2d = new _0x3a1d17["Vector3"](
          _0x1b67b4["pt"][0x0],
          _0x1b67b4["pt"][0x1],
          _0x5cd9dc,
        )["applyMatrix4"](_0x5dc757["matrix"]),
        _0x10f2e5 = new _0x3a1d17["Vector3"](_0x1b67b4["dir"][0x0], _0x1b67b4["dir"][0x1], 0x0)
          ["transformDirection"](_0x5dc757["matrix"])
          ["normalize"](),
        _0x23f044 = null;
      for (let _0x29ee8c of _0x54655a) {
        let _0x1a77a2 = _0x374c13["definitions"][_0x29ee8c["componentId"]]?.["bounds"]?.[
            "size"
          ] || [0x14, 0x14, _0x29ee8c["length"]],
          _0x5e1c6b = Math["max"](_0x1a77a2[0x0], _0x1a77a2[0x1]),
          _0x2b58dd = new _0x3a1d17["Quaternion"](..._0x29ee8c["quaternion"])["invert"](),
          _0x4a5442 = _0x29ab2d["clone"]()
            ["sub"](new _0x3a1d17["Vector3"](..._0x29ee8c["position"]))
            ["applyQuaternion"](_0x2b58dd),
          _0x4b338b = _0x10f2e5["clone"]()["applyQuaternion"](_0x2b58dd)["normalize"]();
        if (_0x4a5442["z"] < -0xf || _0x4a5442["z"] > _0x29ee8c["length"] + 0xf) continue;
        let _0x148175 = Math["hypot"](_0x4a5442["x"], _0x4a5442["y"]),
          _0x45d78b = _0x32bcf6["has"](_0x29ee8c["id"]) ? _0x5e1c6b * 0x4 + 0x50 : _0x5e1c6b + 0x2d;
        if (_0x148175 > _0x45d78b) continue;
        let _0xaddeab = new _0x3a1d17["Vector3"](-_0x4a5442["x"], -_0x4a5442["y"], 0x0),
          _0x3b8562 =
            _0xaddeab["length"]() > 0.0001
              ? _0xaddeab["normalize"]()["dot"](
                  new _0x3a1d17["Vector3"](_0x4b338b["x"], _0x4b338b["y"], 0x0),
                )
              : 0x1;
        if (_0x3b8562 < -0.35 && _0x148175 > _0x5e1c6b) continue;
        let _0x2f93b3 = _0x148175 - _0x3b8562 * 0x19;
        if (!_0x23f044 || _0x2f93b3 < _0x23f044["score"]) {
          let _0x6a9a4b = Math["abs"](_0x4a5442["x"]),
            _0x4238c4 = Math["abs"](_0x4a5442["y"]),
            _0x1f59b1 =
              _0x6a9a4b >= _0x4238c4
                ? _0x4a5442["x"] >= 0x0
                  ? "C"
                  : "A"
                : _0x4a5442["y"] >= 0x0
                  ? "D"
                  : "B",
            _0x2a876d = 0x0,
            _0x31eb12 = b(y(_0x4a5442["z"]), 0xa, Math["max"](0xa, _0x29ee8c["length"] - 0xa)),
            _0x30a911 = new _0x3a1d17["Vector3"](0x0, 0x0, _0x31eb12)
              ["applyQuaternion"](new _0x3a1d17["Quaternion"](..._0x29ee8c["quaternion"]))
              ["add"](new _0x3a1d17["Vector3"](..._0x29ee8c["position"]));
          _0x23f044 = {
            score: _0x2f93b3,
            profileId: _0x29ee8c["id"],
            partNumber: _0x29ee8c["partNumber"] || _0x29ee8c["name"] || "铝型材",
            profileLength: _0x29ee8c["length"],
            face: _0x1f59b1,
            z: _0x31eb12,
            offset: _0x2a876d,
            diameter: _0x5a0191,
            boardIds: [_0x5dc757["id"]],
            boardNames: [_0x5dc757["name"]],
            worldPoint: _0x30a911["toArray"](),
            exitWorld: _0x29ab2d["toArray"](),
          };
        }
      }
      if (_0x23f044) {
        _0x4e6c1f["push"]({
          fromBoardId: _0x5dc757["id"],
          fromBoardName: _0x5dc757["name"],
          endSide: _0x1b67b4["side"],
          profileId: _0x23f044["profileId"],
          profileName: _0x23f044["partNumber"],
          fromWorld: _0x23f044["exitWorld"],
          toWorld: _0x23f044["worldPoint"],
        });
        let _0x2a4dcb = _0x4ea5cd["find"](
          (_0x338f0f) =>
            _0x338f0f["profileId"] === _0x23f044["profileId"] &&
            Math["abs"](_0x338f0f["z"] - _0x23f044["z"]) <= 0x8 &&
            ((["A", "C"]["includes"](_0x338f0f["face"]) &&
              ["A", "C"]["includes"](_0x23f044["face"])) ||
              (["B", "D"]["includes"](_0x338f0f["face"]) &&
                ["B", "D"]["includes"](_0x23f044["face"]))),
        );
        _0x2a4dcb
          ? (_0x2a4dcb["boardIds"]["includes"](_0x5dc757["id"]) ||
              (_0x2a4dcb["boardIds"]["push"](_0x5dc757["id"]),
              _0x2a4dcb["boardNames"]["push"](_0x5dc757["name"])),
            (_0x2a4dcb["z"] = y((_0x2a4dcb["z"] + _0x23f044["z"]) / 0x2)))
          : _0x4ea5cd["push"](_0x23f044);
      }
    }
  }
  return { holes: _0x4ea5cd, routes: _0x4e6c1f };
}
function W(_0x57f86e, _0x11f5fc, _0x4c48ce, _0x639db3, _0x173864, _0x2dfaa1, _0x7cc733, _0x39caf8) {
  let _0x234cda = _0x57f86e["length"] / 0x3,
    _0x5464ef = [
      [_0x4c48ce, _0x173864, _0x7cc733],
      [_0x639db3, _0x173864, _0x7cc733],
      [_0x639db3, _0x2dfaa1, _0x7cc733],
      [_0x4c48ce, _0x2dfaa1, _0x7cc733],
      [_0x4c48ce, _0x173864, _0x39caf8],
      [_0x639db3, _0x173864, _0x39caf8],
      [_0x639db3, _0x2dfaa1, _0x39caf8],
      [_0x4c48ce, _0x2dfaa1, _0x39caf8],
    ];
  for (let [_0x1427f6, _0x3db979, _0x5b151f] of _0x5464ef)
    _0x57f86e["push"](d(_0x1427f6), d(_0x3db979), d(_0x5b151f));
  let _0x3a3727 = [
    0x0, 0x2, 0x1, 0x0, 0x3, 0x2, 0x4, 0x5, 0x6, 0x4, 0x6, 0x7, 0x0, 0x1, 0x5, 0x0, 0x5, 0x4, 0x2,
    0x3, 0x7, 0x2, 0x7, 0x6, 0x0, 0x4, 0x7, 0x0, 0x7, 0x3, 0x1, 0x2, 0x6, 0x1, 0x6, 0x5,
  ];
  for (let _0x4dbd18 of _0x3a3727) _0x11f5fc["push"](_0x234cda + _0x4dbd18);
}
function Z(_0x365dc5 = {}) {
  let _0x1a8e85 = Math["max"](0x14, d(Number(_0x365dc5["lengthMm"]) || 0x12c)),
    _0x276f2e = b(Number(_0x365dc5["grooveWidthMm"]) || 0xa, 0x4, 0x28),
    _0x26bbd2 = b(Number(_0x365dc5["grooveDepthMm"]) || 0xa, 0x2, 0x19),
    _0x30e5d7 = _0x276f2e + 2.4,
    _0x5882a7 = 0x1,
    _0x43262d = 1.2,
    _0x23a91a = _0x365dc5["housingColor"] === "silver" ? "silver" : "black",
    _0x2a43d7 = _0x365dc5["colorTemp"] || "4000K",
    _0x49f4af = j(_0x2a43d7, _0x365dc5["colorHex"]),
    _0x219a28 = b(Number(_0x365dc5["brightness"] ?? 0x55), 0x0, 0x64),
    _0x40d50c = _0x365dc5["enabled"] !== !0x1,
    _0x11e958 = _0x1a8e85 / 0x2,
    _0x1594aa = _0x276f2e / 0x2,
    _0x1fcb96 = _0x30e5d7 / 0x2,
    _0x223f67 = [],
    _0x35dbb8 = [];
  (W(
    _0x223f67,
    _0x35dbb8,
    -_0x11e958,
    _0x11e958,
    -_0x1594aa,
    _0x1594aa,
    _0x26bbd2 - _0x43262d,
    _0x26bbd2,
  ),
    W(
      _0x223f67,
      _0x35dbb8,
      -_0x11e958,
      _0x11e958,
      -_0x1594aa,
      -_0x1594aa + _0x43262d,
      0x0,
      _0x26bbd2,
    ),
    W(
      _0x223f67,
      _0x35dbb8,
      -_0x11e958,
      _0x11e958,
      _0x1594aa - _0x43262d,
      _0x1594aa,
      0x0,
      _0x26bbd2,
    ),
    W(
      _0x223f67,
      _0x35dbb8,
      -_0x11e958,
      _0x11e958,
      -_0x1fcb96,
      -_0x1594aa + _0x43262d,
      -_0x5882a7,
      0.2,
    ),
    W(
      _0x223f67,
      _0x35dbb8,
      -_0x11e958,
      _0x11e958,
      _0x1594aa - _0x43262d,
      _0x1fcb96,
      -_0x5882a7,
      0.2,
    ));
  let _0x551192 = [],
    _0x10d49d = [],
    _0x356e63 = Math["max"](1.2, _0x1594aa - _0x43262d + 0.15);
  W(
    _0x551192,
    _0x10d49d,
    -_0x11e958 + 0.5,
    _0x11e958 - 0.5,
    -_0x356e63,
    _0x356e63,
    -0.4,
    Math["min"](3.5, _0x26bbd2 - _0x43262d - 0.5),
  );
  let _0x555ed2 = [-_0x11e958, -_0x1fcb96, -_0x5882a7]["map"](d),
    _0xa86aab = [_0x11e958, _0x1fcb96, _0x26bbd2]["map"](d),
    _0x1624d3 = _0xa86aab["map"]((_0x2dd0f1, _0x8fe0df) => d(_0x2dd0f1 - _0x555ed2[_0x8fe0df])),
    _0x1d4f38 = {
      version: 0x1,
      presetId: _0x365dc5["presetId"] || "10x10",
      lengthMm: _0x1a8e85,
      grooveWidthMm: _0x276f2e,
      grooveDepthMm: _0x26bbd2,
      housingColor: _0x23a91a,
      colorTemp: _0x2a43d7,
      colorHex: _0x49f4af,
      brightness: _0x219a28,
      enabled: _0x40d50c,
      boardId: _0x365dc5["boardId"] || null,
      slotId: _0x365dc5["slotId"] || null,
    },
    _0x37a7ef =
      "lc:" +
      _0x1a8e85 +
      ":" +
      _0x276f2e +
      "x" +
      _0x26bbd2 +
      ":" +
      _0x23a91a +
      ":" +
      _0x2a43d7 +
      ":" +
      _0x49f4af +
      ":" +
      _0x219a28 +
      ":" +
      (_0x40d50c ? 0x1 : 0x0);
  return {
    id:
      _0x365dc5["id"] ||
      "light-channel:" +
        Date["now"]()["toString"](0x24) +
        ":" +
        Math["random"]()["toString"](0x24)["slice"](0x2, 0x6),
    sku:
      "LED-" +
      Math["round"](_0x276f2e) +
      "x" +
      Math["round"](_0x26bbd2) +
      "-" +
      (_0x23a91a === "silver" ? "SLV" : "BLK"),
    name:
      "嵌入式灯槽\x20" +
      Math["round"](_0x276f2e) +
      "×" +
      Math["round"](_0x26bbd2) +
      "\x20·\x20" +
      Math["round"](_0x1a8e85) +
      "\x20mm",
    category: "ACCESSORY_LIGHT",
    groupName: "嵌入式灯槽与灯带",
    kind: "part",
    meshHash: _0x37a7ef,
    lightChannelSpec: _0x1d4f38,
    bounds: { min: _0x555ed2, max: _0xa86aab, size: _0x1624d3 },
    meshData: {
      format: "alu-display-mesh",
      version: 0x1,
      units: "mm",
      axis: "Z",
      bounds: { min: _0x555ed2, max: _0xa86aab, size: _0x1624d3 },
      parts: [
        { name: "铝槽壳体", role: "light-housing", positions: _0x223f67, indices: _0x35dbb8 },
        { name: "发光灯罩", role: "light-diffuser", positions: _0x551192, indices: _0x10d49d },
      ],
    },
  };
}
function J(_0x17bc3a, _0x365b19) {
  let _0x977666 = $(_0x17bc3a, _0x365b19),
    _0x480246,
    _0x229bed,
    _0x332b90,
    _0x754324;
  _0x365b19["face"] === "top"
    ? ((_0x332b90 = new _0x3a1d17["Vector3"](0x0, 0x0, -0x1)),
      (_0x480246 =
        _0x365b19["axis"] === "x"
          ? new _0x3a1d17["Vector3"](0x1, 0x0, 0x0)
          : new _0x3a1d17["Vector3"](0x0, 0x1, 0x0)),
      (_0x229bed = new _0x3a1d17["Vector3"]()["crossVectors"](_0x332b90, _0x480246)["normalize"]()),
      (_0x754324 = new _0x3a1d17["Vector3"](
        _0x977666["cx"],
        _0x977666["cy"],
        _0x17bc3a["thickness"],
      )))
    : ((_0x332b90 = new _0x3a1d17["Vector3"](0x0, 0x0, 0x1)),
      (_0x480246 =
        _0x365b19["axis"] === "x"
          ? new _0x3a1d17["Vector3"](0x1, 0x0, 0x0)
          : new _0x3a1d17["Vector3"](0x0, 0x1, 0x0)),
      (_0x229bed = new _0x3a1d17["Vector3"]()["crossVectors"](_0x332b90, _0x480246)["normalize"]()),
      (_0x754324 = new _0x3a1d17["Vector3"](_0x977666["cx"], _0x977666["cy"], 0x0)));
  let _0x4a6dc3 = new _0x3a1d17["Matrix4"]()
      ["makeBasis"](_0x480246, _0x229bed, _0x332b90)
      ["setPosition"](_0x754324),
    _0x400d79 = _0x17bc3a["matrix"]["clone"]()["multiply"](_0x4a6dc3),
    _0x1323cf = new _0x3a1d17["Vector3"](),
    _0x2d5251 = new _0x3a1d17["Quaternion"](),
    _0x1ea9ec = new _0x3a1d17["Vector3"]();
  return (
    _0x400d79["decompose"](_0x1323cf, _0x2d5251, _0x1ea9ec),
    {
      position: _0x1323cf["toArray"]()["map"](d),
      quaternion: _0x2d5251["normalize"]()
        ["toArray"]()
        ["map"]((_0x5a98c7) => Math["round"](_0x5a98c7 * 0xf4240) / 0xf4240),
    }
  );
}
async function st(_0x4a05d4, _0x1d0557) {
  let _0xbb7a95 = _0x4a05d4["doc"]["state"],
    _0x24d524 = [],
    _0x45082c = 0x0;
  for (let _0x5bde17 of _0x1d0557["boards"] || []) {
    let _0x3a65fa = _0xbb7a95["entities"]["find"](
      (_0x5d9d55) => _0x5d9d55["id"] === _0x5bde17["boardId"],
    );
    if (!_0x3a65fa || _0x3a65fa["locked"] || !_0x2aa156(_0x3a65fa, _0xbb7a95)) continue;
    let _0x31b565 = U(_0x3a65fa, _0xbb7a95);
    if (!_0x31b565) continue;
    let _0x2a9d24 = _0x5bde17["slotEnabled"] !== !0x1 && !!_0x5bde17["slot"],
      _0x5d39b1 = Array["isArray"](_0x5bde17["wireHoles"]) ? _0x5bde17["wireHoles"] : [];
    if (!_0x2a9d24 && !_0x5d39b1["length"]) continue;
    let _0x3223c5 = _0x1de944(_0x3a65fa, _0xbb7a95);
    _0x3223c5["features"] = (_0x3223c5["features"] || [])["filter"](
      (_0x2e76c7) =>
        !String(_0x2e76c7["id"] || "")["startsWith"]("LC-") &&
        !String(_0x2e76c7["id"] || "")["startsWith"]("LCW-"),
    );
    let _0x4f2e9e = null,
      _0x42d84f = null;
    if (_0x2a9d24) {
      let _0x11e703 = $(_0x31b565, _0x5bde17["slot"]);
      _0x3223c5["features"]["push"]({
        id: "LC-" + _0x5bde17["slot"]["slotId"],
        type: "rect",
        x: _0x11e703["cx"],
        y: _0x11e703["cy"],
        w: _0x11e703["w"],
        h: _0x11e703["h"],
        r: 0x0,
        angle: 0x0,
        depth: _0x11e703["depthMm"],
        face: _0x5bde17["slot"]["face"] === "top" ? "front" : "back",
      });
      let _0x3cd6ff = J(_0x31b565, _0x5bde17["slot"]);
      ((_0x4f2e9e = Z({
        presetId: _0x1d0557["presetId"] || "10x10",
        lengthMm: _0x11e703["lengthMm"],
        grooveWidthMm: _0x5bde17["slot"]["grooveWidthMm"],
        grooveDepthMm: _0x5bde17["slot"]["grooveDepthMm"],
        housingColor: _0x1d0557["housingColor"] || "black",
        colorTemp: _0x1d0557["colorTemp"] || "4000K",
        colorHex: _0x1d0557["colorHex"],
        brightness: _0x1d0557["brightness"] ?? 0x55,
        enabled: _0x1d0557["enabled"] !== !0x1,
        boardId: _0x3a65fa["id"],
        slotId: _0x5bde17["slot"]["slotId"],
      })),
        (_0x42d84f = _0x543de6("component", {
          componentId: _0x4f2e9e["id"],
          name: _0x4f2e9e["name"],
          position: _0x3cd6ff["position"],
          quaternion: _0x3cd6ff["quaternion"],
          lightChannelMount: {
            version: 0x1,
            boardId: _0x3a65fa["id"],
            slotId: _0x5bde17["slot"]["slotId"],
          },
        })));
    }
    for (let _0x2d5b1b = 0x0; _0x2d5b1b < _0x5d39b1["length"]; _0x2d5b1b++) {
      let _0x1121b4 = _0x5d39b1[_0x2d5b1b];
      if (
        _0x1121b4["kind"] === "corner-notch" &&
        ["tl", "tr", "bl", "br"]["includes"](_0x1121b4["corner"])
      ) {
        let _0xbd58f9 = b(
            y(Number(_0x1121b4["w"] ?? _0x1121b4["diameter"]) || 0xf),
            0x6,
            Math["min"](0x78, _0x31b565["width"] / 0x3),
          ),
          _0x53ce1a = b(
            y(Number(_0x1121b4["h"] ?? _0x1121b4["diameter"]) || 0xf),
            0x6,
            Math["min"](0x78, _0x31b565["height"] / 0x3),
          ),
          _0x16fac5 = _0x1121b4["corner"]["endsWith"]("l")
            ? _0x31b565["minX"] + _0xbd58f9 / 0x2 - 0x1
            : _0x31b565["maxX"] - _0xbd58f9 / 0x2 + 0x1,
          _0x12fa8e = _0x1121b4["corner"]["startsWith"]("t")
            ? _0x31b565["maxY"] - _0x53ce1a / 0x2 + 0x1
            : _0x31b565["minY"] + _0x53ce1a / 0x2 - 0x1;
        (_0x3223c5["features"]["push"]({
          id: "LCW-" + (_0x2d5b1b + 0x1) + "-" + _0x1121b4["corner"],
          type: "rect",
          x: d(_0x16fac5),
          y: d(_0x12fa8e),
          w: d(_0xbd58f9 + 0x2),
          h: d(_0x53ce1a + 0x2),
          r: 0x0,
          angle: 0x0,
          depth: null,
        }),
          _0x45082c++);
        continue;
      }
      let _0x4d5788 = b(y(Number(_0x1121b4["diameter"]) || 0xc), 0x4, 0x50),
        _0x205b52 = b(
          y(Number(_0x1121b4["x"]) ?? _0x31b565["minX"] + _0x31b565["width"] / 0x2),
          _0x31b565["minX"] + _0x4d5788 / 0x2 + 0x2,
          _0x31b565["maxX"] - _0x4d5788 / 0x2 - 0x2,
        ),
        _0x23e7de = b(
          y(Number(_0x1121b4["y"]) ?? _0x31b565["minY"] + _0x31b565["height"] / 0x2),
          _0x31b565["minY"] + _0x4d5788 / 0x2 + 0x2,
          _0x31b565["maxY"] - _0x4d5788 / 0x2 - 0x2,
        );
      (_0x3223c5["features"]["push"]({
        id: "LCW-" + (_0x2d5b1b + 0x1) + "-" + (_0x1121b4["id"] || _0x2d5b1b),
        type: "circle",
        x: _0x205b52,
        y: _0x23e7de,
        w: _0x4d5788,
        h: _0x4d5788,
        r: 0x0,
        angle: 0x0,
        depth: null,
      }),
        _0x45082c++);
    }
    let { entity: _0x107e22 } = await _0x42c1bf(_0x3a65fa, _0x3223c5, _0xbb7a95);
    _0x24d524["push"]({
      boardId: _0x3a65fa["id"],
      machined: _0x107e22,
      channelDef: _0x4f2e9e,
      channelEnt: _0x42d84f,
    });
  }
  let _0x197bcd = new Set(_0x24d524["map"]((_0x15f261) => _0x15f261["boardId"])),
    _0x15c9ce = 0x0;
  if (
    (_0x4a05d4["doc"]["transact"]("灯槽与穿线联动加工", (_0x1f10e2) => {
      _0x1f10e2["entities"] = _0x1f10e2["entities"]["filter"](
        (_0x25c184) =>
          !(
            _0x25c184["lightChannelMount"] &&
            _0x197bcd["has"](_0x25c184["lightChannelMount"]["boardId"])
          ),
      );
      for (let _0x2ba72b of _0x24d524) {
        let _0x2d3009 = _0x1f10e2["entities"]["findIndex"](
          (_0x48d547) => _0x48d547["id"] === _0x2ba72b["boardId"],
        );
        (_0x2d3009 >= 0x0 && (_0x1f10e2["entities"][_0x2d3009] = _0x2ba72b["machined"]),
          _0x2ba72b["channelDef"] &&
            _0x2ba72b["channelEnt"] &&
            ((_0x1f10e2["definitions"][_0x2ba72b["channelDef"]["id"]] = _0x2ba72b["channelDef"]),
            _0x1f10e2["entities"]["push"](_0x2ba72b["channelEnt"])));
      }
      for (let _0x21a1c3 of _0x1d0557["holes"] || []) {
        if (_0x21a1c3["enabled"] === !0x1) continue;
        let _0x44265d = _0x1f10e2["entities"]["find"](
          (_0x40b73b) => _0x40b73b["id"] === _0x21a1c3["profileId"] && !_0x40b73b["locked"],
        );
        if (
          !_0x44265d ||
          _0x1f10e2["definitions"][_0x44265d["componentId"]]?.["kind"] !== "profile"
        )
          continue;
        _0x44265d["manualMachining"] = Array["isArray"](_0x44265d["manualMachining"])
          ? [..._0x44265d["manualMachining"]]
          : [];
        let _0x4aa578 = _0x44265d["manualMachining"]["findIndex"](
            (_0xfe84bc) =>
              _0xfe84bc["kind"] === "throughHole" &&
              _0xfe84bc["face"] === _0x21a1c3["face"] &&
              Math["abs"](_0xfe84bc["z"] - _0x21a1c3["z"]) <= 0x2 &&
              Math["abs"]((_0xfe84bc["offset"] || 0x0) - (_0x21a1c3["offset"] || 0x0)) <= 0x2,
          ),
          _0x46f623 = {
            id: "lc-wire-" + crypto["randomUUID"]()["slice"](0x0, 0x8),
            kind: "throughHole",
            face: _0x21a1c3["face"],
            z: b(y(_0x21a1c3["z"]), 0x5, Math["max"](0x5, _0x44265d["length"] - 0x5)),
            offset: y(_0x21a1c3["offset"] || 0x0),
            diameter: b(y(_0x21a1c3["diameter"] || 0x8), 0x4, 0x14),
          };
        (_0x4aa578 >= 0x0
          ? (_0x44265d["manualMachining"][_0x4aa578] = _0x46f623)
          : _0x44265d["manualMachining"]["push"](_0x46f623),
          _0x15c9ce++);
      }
    }),
    _0x4a05d4["machining"]?.["prepareState"])
  )
    try {
      await _0x4a05d4["machining"]["prepareState"](_0x4a05d4["doc"]["state"]);
    } catch {}
  return {
    boards: _0x24d524["length"],
    holes: _0x15c9ce,
    wireHoles: _0x45082c,
    channels: _0x24d524["filter"]((_0x219bf9) => _0x219bf9["channelEnt"])["length"],
  };
}
export { ot as a, _ as b, j as c, U as d, it as e, $ as f, rt as g, Z as h, st as i };
