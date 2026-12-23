import { a as _0x440f16 } from "./chunk-X7UXPP6E.js";
import { Wb as _0x3e3566 } from "./chunk-WOMNMX6Q.js";
import { a as _0x41d44e } from "./chunk-GISH4TRA.js";
import { a as _0x561cf2 } from "./chunk-FDZ32DBG.js";
import * as _0x5a0858 from "three";
function g(_0x264fbb) {
  return [
    { id: "outer", points: _0x264fbb["polygon"] },
    ...(_0x264fbb["holes"] || [])["map"]((_0x52ef03, _0x5d309e) => ({
      id: "hole:" + _0x5d309e,
      points: _0x52ef03,
    })),
  ];
}
function N(_0x1908fe) {
  let _0x13ab90 = [],
    _0x32a6e4 = _0x1908fe["depth"];
  for (let _0x40df9c of g(_0x1908fe))
    for (let _0x49ee3e = 0x0; _0x49ee3e < _0x40df9c["points"]["length"]; _0x49ee3e++) {
      let _0x4bbfc9 = _0x40df9c["points"][_0x49ee3e],
        _0x59b2f1 = _0x40df9c["points"][(_0x49ee3e + 0x1) % _0x40df9c["points"]["length"]],
        _0xfd1ee = _0x40df9c["id"] + ":" + _0x49ee3e,
        _0x475edc =
          _0x40df9c["id"] +
          ":" +
          ((_0x49ee3e + _0x40df9c["points"]["length"] - 0x1) % _0x40df9c["points"]["length"]);
      (_0x13ab90["push"]({
        id: _0xfd1ee + ":base",
        a: [..._0x4bbfc9, 0x0],
        b: [..._0x59b2f1, 0x0],
        surfaces: Math["abs"](_0x32a6e4) < 1e-8 ? ["cap"] : ["base", _0xfd1ee],
      }),
        Math["abs"](_0x32a6e4) > 1e-8 &&
          _0x13ab90["push"](
            {
              id: _0xfd1ee + ":cap",
              a: [..._0x4bbfc9, _0x32a6e4],
              b: [..._0x59b2f1, _0x32a6e4],
              surfaces: ["cap", _0xfd1ee],
            },
            {
              id: _0xfd1ee + ":vertical",
              a: [..._0x4bbfc9, 0x0],
              b: [..._0x4bbfc9, _0x32a6e4],
              surfaces: [_0x475edc, _0xfd1ee],
            },
          ));
    }
  return _0x13ab90;
}
function j(_0x9c4a78, _0x20ebb0) {
  let _0x17849b = _0x20ebb0["getAttribute"]("position"),
    _0xf1142e =
      _0x20ebb0["index"]?.["array"] ||
      Array["from"]({ length: _0x17849b["count"] }, (_0x2c14da, _0x3b6ffe) => _0x3b6ffe),
    _0x45596a = g(_0x9c4a78)["flatMap"]((_0x3f9595) =>
      _0x3f9595["points"]["map"]((_0x179406, _0x5dcdeb) => ({
        id: _0x3f9595["id"] + ":" + _0x5dcdeb,
        a: _0x179406,
        b: _0x3f9595["points"][(_0x5dcdeb + 0x1) % _0x3f9595["points"]["length"]],
      })),
    ),
    _0x553fcf = Math["max"](0.00001, Math["abs"](_0x9c4a78["depth"]) * 2e-7),
    _0x5a16e7 = [];
  for (let _0x47ef25 = 0x0; _0x47ef25 < _0xf1142e["length"]; _0x47ef25 += 0x3) {
    let _0xee22b9 = Array["from"](_0xf1142e["slice"](_0x47ef25, _0x47ef25 + 0x3), (_0x1e9718) =>
      new _0x5a0858["Vector3"]()["fromBufferAttribute"](_0x17849b, _0x1e9718),
    );
    if (
      Math["abs"](_0x9c4a78["depth"]) < 1e-8 ||
      _0xee22b9["every"](
        (_0x235a13) => Math["abs"](_0x235a13["z"] - _0x9c4a78["depth"]) < _0x553fcf,
      )
    ) {
      _0x5a16e7["push"]("cap");
      continue;
    }
    if (_0xee22b9["every"]((_0x1708a8) => Math["abs"](_0x1708a8["z"]) < _0x553fcf)) {
      _0x5a16e7["push"]("base");
      continue;
    }
    let _0x2ec7b0;
    for (let _0x3fff0e of _0x45596a) {
      let _0x4f8bd1 = _0x3fff0e["b"][0x0] - _0x3fff0e["a"][0x0],
        _0x2c4ffa = _0x3fff0e["b"][0x1] - _0x3fff0e["a"][0x1],
        _0x3802c6 = Math["hypot"](_0x4f8bd1, _0x2c4ffa),
        _0x4b19d6 = _0xee22b9["reduce"](
          (_0x366d93, _0x1efed9) =>
            _0x366d93 +
            Math["abs"](
              _0x4f8bd1 * (_0x1efed9["y"] - _0x3fff0e["a"][0x1]) -
                _0x2c4ffa * (_0x1efed9["x"] - _0x3fff0e["a"][0x0]),
            ) /
              _0x3802c6,
          0x0,
        );
      (!_0x2ec7b0 || _0x4b19d6 < _0x2ec7b0["distance"]) &&
        (_0x2ec7b0 = { id: _0x3fff0e["id"], distance: _0x4b19d6 });
    }
    _0x5a16e7["push"](_0x2ec7b0["id"]);
  }
  return _0x5a16e7;
}
function k(_0x3d02df, _0x7f9631) {
  let _0x4e6fbc = _0x3d02df["index"] ? _0x3d02df["toNonIndexed"]() : _0x3d02df,
    _0x4d2d9c = new Map();
  for (let _0x16030d = 0x0; _0x16030d < _0x7f9631["length"]; _0x16030d++)
    (_0x4d2d9c["has"](_0x7f9631[_0x16030d]) || _0x4d2d9c["set"](_0x7f9631[_0x16030d], []),
      _0x4d2d9c["get"](_0x7f9631[_0x16030d])["push"](
        _0x16030d * 0x3,
        _0x16030d * 0x3 + 0x1,
        _0x16030d * 0x3 + 0x2,
      ));
  let _0x2b1efa = [];
  for (let [_0x3fe76e, _0x5ababa] of _0x4d2d9c) {
    let _0x4f567b = new _0x5a0858["BufferGeometry"]();
    for (let [_0x4d877b, _0x3c3c71] of Object["entries"](_0x4e6fbc["attributes"])) {
      let _0x580f76 = [];
      for (let _0x2573ff of _0x5ababa)
        for (let _0x501fed = 0x0; _0x501fed < _0x3c3c71["itemSize"]; _0x501fed++)
          _0x580f76["push"](_0x3c3c71["array"][_0x2573ff * _0x3c3c71["itemSize"] + _0x501fed]);
      _0x4f567b["setAttribute"](
        _0x4d877b,
        new _0x5a0858["Float32BufferAttribute"](_0x580f76, _0x3c3c71["itemSize"]),
      );
    }
    (_0x4f567b["computeBoundingBox"](),
      _0x4f567b["computeBoundingSphere"](),
      _0x2b1efa["push"]({ id: _0x3fe76e, geometry: _0x4f567b }));
  }
  return (_0x4e6fbc !== _0x3d02df && _0x4e6fbc["dispose"](), _0x2b1efa);
}
function F(_0x52edf1, _0xd32cf8) {
  let _0x340974 = _0x561cf2(_0x52edf1, _0xd32cf8),
    _0x22d097 = new _0x5a0858["Matrix3"]()["getNormalMatrix"](_0x340974),
    _0x28b9c8 = [],
    _0x3b6f08 = (_0x3f420a, _0x32c5d4, _0x489f15, _0x50c9a9) => {
      let _0x186752 = _0x3f420a["map"]((_0x4b4520) =>
          new _0x5a0858["Vector3"](..._0x4b4520)["applyMatrix4"](_0x340974),
        ),
        _0x4f2c9c = _0x50c9a9["clone"]()["applyNormalMatrix"](_0x22d097),
        _0x48fd63 = _0x440f16(_0x186752);
      new _0x5a0858["Vector3"](0x0, 0x0, 0x1)
        ["applyQuaternion"](new _0x5a0858["Quaternion"](..._0x48fd63["quaternion"]))
        ["dot"](_0x4f2c9c) < 0x0 && _0x186752["reverse"]();
      let _0x430ef4 = _0x440f16(_0x186752),
        _0xcbd41a = _0x3e3566("face", {
          ..._0x430ef4,
          name: "开放壳\x20/\x20" + _0x52edf1["name"],
          groupId: _0x52edf1["groupId"],
          openShell: !0x0,
          materialId: _0x52edf1["surfaceMaterials"]?.[_0x489f15] || _0x52edf1["materialId"],
          color: _0x52edf1["color"],
        }),
        _0x38e390 = _0x561cf2(_0xcbd41a, _0xd32cf8),
        _0x1e6b03 = _0x38e390["clone"]()["invert"]();
      _0xcbd41a["holes"] = _0x32c5d4["map"]((_0x192456) =>
        _0x192456["map"]((_0x9de44) => {
          let _0xdb3100 = new _0x5a0858["Vector3"](..._0x9de44)
            ["applyMatrix4"](_0x340974)
            ["applyMatrix4"](_0x1e6b03);
          return [_0xdb3100["x"], _0xdb3100["y"]];
        }),
      );
      let _0xac8aea = new _0x5a0858["Matrix4"]()["makeScale"](
        ...(_0x52edf1["scale"] || [0x1, 0x1, 0x1])["map"](Math["abs"]),
      );
      (_0x52edf1["textureMatrix"] &&
        _0xac8aea["multiply"](new _0x5a0858["Matrix4"]()["fromArray"](_0x52edf1["textureMatrix"])),
        (_0xcbd41a["textureMatrix"] = _0xac8aea["multiply"](_0x340974["clone"]()["invert"]())
          ["multiply"](_0x38e390)
          ["toArray"]()),
        _0x28b9c8["push"]({ id: _0x489f15, entity: _0xcbd41a }));
    },
    _0x3156ef = _0x52edf1["depth"] < 0x0 ? -0x1 : 0x1;
  for (let [_0x14c51a, _0x166e19, _0x5f558a] of [
    ["base", 0x0, -_0x3156ef],
    ["cap", _0x52edf1["depth"], _0x3156ef],
  ])
    _0x3b6f08(
      _0x52edf1["polygon"]["map"]((_0x484398) => [..._0x484398, _0x166e19]),
      (_0x52edf1["holes"] || [])["map"]((_0x33b1be) =>
        _0x33b1be["map"]((_0x28e2ce) => [..._0x28e2ce, _0x166e19]),
      ),
      _0x14c51a,
      new _0x5a0858["Vector3"](0x0, 0x0, _0x5f558a),
    );
  for (let _0x12d7b6 of g(_0x52edf1))
    for (let _0x1389a6 = 0x0; _0x1389a6 < _0x12d7b6["points"]["length"]; _0x1389a6++) {
      let _0x1b5369 = _0x12d7b6["points"][_0x1389a6],
        _0x4db09b = _0x12d7b6["points"][(_0x1389a6 + 0x1) % _0x12d7b6["points"]["length"]],
        _0x5f74fc =
          Math["sign"](_0x41d44e(_0x12d7b6["points"])) * (_0x12d7b6["id"] === "outer" ? 0x1 : -0x1),
        _0x36f217 = new _0x5a0858["Vector3"](
          (_0x4db09b[0x1] - _0x1b5369[0x1]) * _0x5f74fc,
          -(_0x4db09b[0x0] - _0x1b5369[0x0]) * _0x5f74fc,
          0x0,
        );
      _0x3b6f08(
        [
          [..._0x1b5369, 0x0],
          [..._0x4db09b, 0x0],
          [..._0x4db09b, _0x52edf1["depth"]],
          [..._0x1b5369, _0x52edf1["depth"]],
        ],
        [],
        _0x12d7b6["id"] + ":" + _0x1389a6,
        _0x36f217,
      );
    }
  return _0x28b9c8;
}
export { N as a, j as b, k as c, F as d };
