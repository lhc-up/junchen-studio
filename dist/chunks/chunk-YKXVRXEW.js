import { i as _0x3f4445, u as _0xb90a16, v as _0x22740c } from "./chunk-WOMNMX6Q.js";
import * as _0x551e14 from "three";
var M = (_0x2db0a5) => _0x2db0a5?.["bounds"] || _0x2db0a5?.["meshData"]?.["bounds"],
  j = (_0x493581) => new _0x551e14["Vector3"]()["setComponent"](_0x493581, 0x1),
  T = (_0x420343, _0xf4f26e) =>
    _0xf4f26e["applyQuaternion"](new _0x551e14["Quaternion"](..._0x420343["quaternion"]))["add"](
      new _0x551e14["Vector3"](..._0x420343["position"]),
    ),
  B = new WeakMap();
function N(_0xbb4252, _0x3f76a5) {
  let _0x455271 = B["get"](_0xbb4252);
  if (!_0x455271) {
    _0x455271 = new Map();
    let _0x564e60 = _0xbb4252["entities"]["filter"](
      (_0x452c3e) =>
        !_0x452c3e["hidden"] &&
        _0xbb4252["definitions"][_0x452c3e["componentId"]]?.["kind"] === "profile",
    );
    for (let _0x387263 of _0x564e60) _0x455271["set"](_0x387263["id"], new Set());
    for (let _0x1d9961 = 0x0; _0x1d9961 < _0x564e60["length"]; _0x1d9961++)
      for (let _0x38fd93 = _0x1d9961 + 0x1; _0x38fd93 < _0x564e60["length"]; _0x38fd93++) {
        let _0x53c844 = _0x564e60[_0x1d9961],
          _0x48d5d5 = _0x564e60[_0x38fd93],
          _0x2f050b = _0xbb4252["definitions"][_0x53c844["componentId"]],
          _0x406380 = _0xbb4252["definitions"][_0x48d5d5["componentId"]];
        [0x0, 0x1]["some"](
          (_0x104332) =>
            _0xb90a16(_0x53c844, _0x2f050b, _0x48d5d5, _0x406380, _0x104332, 0x0)?.["state"] ===
              "valid" ||
            _0xb90a16(_0x48d5d5, _0x406380, _0x53c844, _0x2f050b, _0x104332, 0x0)?.["state"] ===
              "valid",
        ) &&
          (_0x455271["get"](_0x53c844["id"])["add"](_0x48d5d5["id"]),
          _0x455271["get"](_0x48d5d5["id"])["add"](_0x53c844["id"]));
      }
    B["set"](_0xbb4252, _0x455271);
  }
  let _0x1c8e56 = new Set([_0x3f76a5]),
    _0x3aad10 = [[_0x3f76a5, 0x0]];
  for (let [_0x184ca6, _0x5cf0a0] of _0x3aad10)
    if (_0x5cf0a0 !== 0x2) {
      for (let _0x42d9bb of _0x455271["get"](_0x184ca6) || [])
        _0x1c8e56["has"](_0x42d9bb) ||
          (_0x1c8e56["add"](_0x42d9bb), _0x3aad10["push"]([_0x42d9bb, _0x5cf0a0 + 0x1]));
    }
  return _0x1c8e56;
}
function P(_0x3e2fe0, _0x3a69b3) {
  let _0xc30084 = M(_0x3a69b3),
    _0x567467 = [];
  for (let _0x5661cc of [0x0, 0x1]) {
    let _0x44d5fb = _0x5661cc ? _0x3e2fe0["length"] : 0x0,
      _0x19fca3 = j(0x2)
        ["multiplyScalar"](_0x5661cc ? 0x1 : -0x1)
        ["applyQuaternion"](new _0x551e14["Quaternion"](..._0x3e2fe0["quaternion"])),
      _0xf8dac1 = [];
    for (let _0x253b1e of [_0xc30084["min"][0x0], _0xc30084["max"][0x0]])
      for (let _0x53299e of [_0xc30084["min"][0x1], _0xc30084["max"][0x1]])
        _0xf8dac1["push"](T(_0x3e2fe0, new _0x551e14["Vector3"](_0x253b1e, _0x53299e, _0x44d5fb)));
    _0x567467["push"]({
      axis: 0x2,
      sign: _0x5661cc ? 0x1 : -0x1,
      end: _0x5661cc,
      normal: _0x19fca3,
      corners: _0xf8dac1,
      point: T(
        _0x3e2fe0,
        new _0x551e14["Vector3"](
          (_0xc30084["min"][0x0] + _0xc30084["max"][0x0]) / 0x2,
          (_0xc30084["min"][0x1] + _0xc30084["max"][0x1]) / 0x2,
          _0x44d5fb,
        ),
      ),
    });
  }
  let _0x5c2bcd = _0x3f4445(_0x3a69b3)["planes"];
  for (let _0x3f4f16 of [0x0, 0x1])
    for (let _0x340eef of [-0x1, 0x1]) {
      if (!_0x5c2bcd[_0x3f4f16 + ":" + _0x340eef]) continue;
      let _0xad509b = _0x340eef > 0x0 ? _0xc30084["max"][_0x3f4f16] : _0xc30084["min"][_0x3f4f16],
        _0x198722 = 0x1 - _0x3f4f16,
        _0x8eaa4e = j(_0x3f4f16)
          ["multiplyScalar"](_0x340eef)
          ["applyQuaternion"](new _0x551e14["Quaternion"](..._0x3e2fe0["quaternion"])),
        _0x2c0965 = [];
      for (let _0x928838 of [_0xc30084["min"][_0x198722], _0xc30084["max"][_0x198722]])
        for (let _0x2f6925 of [0x0, _0x3e2fe0["length"]]) {
          let _0x1ed0ab = new _0x551e14["Vector3"]()
            ["setComponent"](_0x3f4f16, _0xad509b)
            ["setComponent"](_0x198722, _0x928838)
            ["setZ"](_0x2f6925);
          _0x2c0965["push"](T(_0x3e2fe0, _0x1ed0ab));
        }
      let _0x49bbfe = new _0x551e14["Vector3"](0x0, 0x0, _0x3e2fe0["length"] / 0x2)
        ["setComponent"](_0x3f4f16, _0xad509b)
        ["setComponent"](
          _0x198722,
          (_0xc30084["min"][_0x198722] + _0xc30084["max"][_0x198722]) / 0x2,
        );
      _0x567467["push"]({
        axis: _0x3f4f16,
        sign: _0x340eef,
        end: null,
        normal: _0x8eaa4e,
        corners: _0x2c0965,
        point: T(_0x3e2fe0, _0x49bbfe),
      });
    }
  return _0x567467;
}
function U(_0x386349, _0x4fb260) {
  let _0x382d78 = _0x4fb260["corners"][0x0],
    _0x45da8a = _0x4fb260["corners"][0x1]["clone"]()["sub"](_0x382d78),
    _0x448f2c = _0x4fb260["corners"][0x2]["clone"]()["sub"](_0x382d78),
    _0x185efe = _0x386349["clone"]()["sub"](_0x382d78),
    _0x3493d2 = _0x45da8a["lengthSq"]()
      ? _0x185efe["dot"](_0x45da8a) / _0x45da8a["lengthSq"]()
      : 0x0,
    _0x53c8c6 = _0x448f2c["lengthSq"]()
      ? _0x185efe["dot"](_0x448f2c) / _0x448f2c["lengthSq"]()
      : 0x0;
  return _0x382d78["clone"]()
    ["addScaledVector"](_0x45da8a, _0x551e14["MathUtils"]["clamp"](_0x3493d2, 0x0, 0x1))
    ["addScaledVector"](_0x448f2c, _0x551e14["MathUtils"]["clamp"](_0x53c8c6, 0x0, 0x1))
    ["distanceTo"](_0x386349);
}
function J(
  _0x4afddf,
  {
    source: _0x5bc19e,
    ends: _0x4bca4b = [0x0, 0x1],
    axis: _0xcb5a49 = null,
    referenceId: _0x1282af = null,
    referencePoint: _0x34b019 = null,
    linkSeedId: _0xd35b61 = null,
    previousTargetId: _0xde940d = null,
    excludeIds: _0x3ab717 = [],
    tolerance: _0x298d52 = 0x5,
  } = {},
) {
  let _0xe9099 = _0x4afddf["definitions"][_0x5bc19e?.["componentId"]],
    _0x1109cc = M(_0xe9099);
  if (_0xe9099?.["kind"] !== "profile" || !_0x1109cc || !Number["isFinite"](_0x5bc19e["length"]))
    return null;
  let _0xb74f0c = P(_0x5bc19e, _0xe9099)["filter"](
      (_0xb4c9e4) => _0xb4c9e4["axis"] === 0x2 && _0x4bca4b["includes"](_0xb4c9e4["end"]),
    ),
    _0x5683bd = new Set([..._0x3ab717, _0x5bc19e["id"]]),
    _0x276ce2 = _0xd35b61 ? N(_0x4afddf, _0xd35b61) : new Set(),
    _0x5cd7bf = [];
  for (let _0x177a2a of _0x4afddf["entities"]) {
    let _0x4ee823 = _0x4afddf["definitions"][_0x177a2a["componentId"]],
      _0x1173bf = M(_0x4ee823);
    if (!(
      _0x5683bd["has"](_0x177a2a["id"]) ||
      _0x177a2a["hidden"] ||
      _0x4ee823?.["kind"] !== "profile" ||
      !_0x1173bf
    )) {
      for (let _0x4d876a of P(_0x177a2a, _0x4ee823))
        for (let _0x447866 of _0xb74f0c) {
          if (Math["abs"](_0x447866["normal"]["dot"](_0x4d876a["normal"])) < 0.9999) continue;
          let _0x4cea82 = _0x447866["normal"],
            _0x4dc6f5 = _0x4d876a["point"]["clone"]()["sub"](_0x447866["point"])["dot"](_0x4cea82),
            _0x1fc8cf = _0x177a2a["id"] === _0xde940d ? 0x7 : _0x298d52;
          if (Math["abs"](_0x4dc6f5) > _0x1fc8cf + 0.000001) continue;
          let _0x311fe1 = _0xcb5a49 ? _0xcb5a49["clone"]()["normalize"]() : _0x4cea82["clone"](),
            _0x59a465 = _0x4cea82["dot"](_0x311fe1);
          if (Math["abs"](_0x59a465) < 0.9999) continue;
          let _0x2ea339 = _0x311fe1["multiplyScalar"](_0x4dc6f5 / _0x59a465),
            _0x46073b = _0x447866["point"]["clone"]()["add"](_0x2ea339),
            _0x1ce78f = U(_0x46073b, _0x4d876a),
            _0x431a42 = Math["max"](
              _0x1109cc["max"][0x0] - _0x1109cc["min"][0x0],
              _0x1109cc["max"][0x1] - _0x1109cc["min"][0x1],
              _0x1173bf["max"][0x0] - _0x1173bf["min"][0x0],
              _0x1173bf["max"][0x1] - _0x1173bf["min"][0x1],
            ),
            _0x2d68f3 = _0x34b019?.["isVector3"]
              ? _0x34b019
              : _0x34b019
                ? new _0x551e14["Vector3"](..._0x34b019)
                : null,
            _0x565a54 =
              _0x177a2a["id"] === _0x1282af &&
              _0x2d68f3 &&
              Math["abs"](
                _0x2d68f3["clone"]()["sub"](_0x4d876a["point"])["dot"](_0x4d876a["normal"]),
              ) <= _0x298d52 &&
              U(_0x2d68f3, _0x4d876a) <= _0x298d52,
            _0x4da4bc =
              _0x4d876a["axis"] === 0x2 &&
              (_0x276ce2["has"](_0x177a2a["id"]) || _0x565a54) &&
              !_0x22740c(_0x4afddf, _0x177a2a, _0x4ee823, _0x4d876a["end"], 0x0);
          (_0x1ce78f > _0x431a42 + _0x298d52 && !_0x4da4bc) ||
            _0x5cd7bf["push"]({
              kind: "coplanar",
              alignmentKind: "coplanar",
              sourceId: _0x5bc19e["id"],
              sourceEnd: _0x447866["end"],
              targetId: _0x177a2a["id"],
              targetFace: {
                axis: _0x4d876a["axis"],
                sign: _0x4d876a["sign"],
                end: _0x4d876a["end"],
              },
              position: new _0x551e14["Vector3"](..._0x5bc19e["position"])["add"](_0x2ea339),
              delta: _0x2ea339,
              activePoint: _0x46073b,
              planePoint: _0x4d876a["point"],
              normal: _0x4d876a["normal"],
              referenceCorners: _0x4d876a["corners"],
              activeCorners: _0x447866["corners"]["map"]((_0x5919a8) =>
                _0x5919a8["add"](_0x2ea339),
              ),
              distanceMm: _0x4dc6f5,
              remote: _0x4da4bc,
              score:
                Math["abs"](_0x4dc6f5) +
                (_0x177a2a["id"] === _0x1282af ? -0x2 : 0x0) +
                _0x1ce78f * 0.001,
            });
        }
    }
  }
  return (
    _0x5cd7bf["sort"](
      (_0x37dc3c, _0xa8bc87) =>
        _0x37dc3c["score"] - _0xa8bc87["score"] ||
        _0x37dc3c["targetId"]["localeCompare"](_0xa8bc87["targetId"]) ||
        _0x37dc3c["sourceEnd"] - _0xa8bc87["sourceEnd"],
    )[0x0] || null
  );
}
export { J as a };
