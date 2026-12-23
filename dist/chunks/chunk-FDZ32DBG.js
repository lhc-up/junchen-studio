import * as _0xbd3f69 from "three";
function p(_0x25eef4, _0x1bb6b0 = { definitions: {} }) {
  let _0x354fbe = new _0xbd3f69["Vector3"](...(_0x25eef4["scale"] || [0x1, 0x1, 0x1]));
  return (
    _0x25eef4["type"] === "component" &&
      _0x1bb6b0["definitions"]?.[_0x25eef4["componentId"]]?.["kind"] === "profile" &&
      (_0x354fbe["z"] *= _0x25eef4["length"]),
    new _0xbd3f69["Matrix4"]()["compose"](
      new _0xbd3f69["Vector3"](..._0x25eef4["position"]),
      new _0xbd3f69["Quaternion"](..._0x25eef4["quaternion"]),
      _0x354fbe,
    )
  );
}
function T(_0x12c94f) {
  let _0x163fcd = new _0xbd3f69["Vector3"](),
    _0x2ddbdc = new _0xbd3f69["Quaternion"](),
    _0x5b5541 = new _0xbd3f69["Vector3"]();
  _0x12c94f["decompose"](_0x163fcd, _0x2ddbdc, _0x5b5541);
  let _0xdf677a = _0x12c94f["elements"],
    _0x1b437d = [
      new _0xbd3f69["Vector3"](_0xdf677a[0x0], _0xdf677a[0x1], _0xdf677a[0x2]),
      new _0xbd3f69["Vector3"](_0xdf677a[0x4], _0xdf677a[0x5], _0xdf677a[0x6]),
      new _0xbd3f69["Vector3"](_0xdf677a[0x8], _0xdf677a[0x9], _0xdf677a[0xa]),
    ];
  if (_0x1b437d["some"]((_0x124066) => _0x124066["length"]() < 1e-9)) throw Error("缩放不能为零");
  if (
    _0x1b437d["some"]((_0x2268e9, _0x5ce649) =>
      _0x1b437d["some"](
        (_0x3a5eb5, _0x441c35) =>
          _0x441c35 > _0x5ce649 &&
          Math["abs"](_0x2268e9["dot"](_0x3a5eb5)) /
            (_0x2268e9["length"]() * _0x3a5eb5["length"]()) >
            1e-8,
      ),
    )
  )
    return null;
  if (
    _0x5b5541["toArray"]()["some"](
      (_0x38751d) =>
        !Number["isFinite"](_0x38751d) ||
        Math["abs"](_0x38751d) < 0.000001 ||
        Math["abs"](_0x38751d) > 0x2710,
    )
  )
    throw Error("缩放倍率须有限且绝对值在0.000001至10000之间");
  return {
    position: _0x163fcd["toArray"](),
    quaternion: _0x2ddbdc["toArray"](),
    scale: _0x5b5541["toArray"](),
  };
}
function w(_0xe8af3a, _0x2d948f, _0x2d7e09 = new _0xbd3f69["Quaternion"]()) {
  let _0x313cd7 = new _0xbd3f69["Matrix4"]()["makeRotationFromQuaternion"](_0x2d7e09),
    _0x40e6d2 = _0x313cd7["clone"]()["invert"]();
  return new _0xbd3f69["Matrix4"]()
    ["makeTranslation"](..._0xe8af3a["toArray"]())
    ["multiply"](_0x313cd7)
    ["multiply"](new _0xbd3f69["Matrix4"]()["makeScale"](..._0x2d948f))
    ["multiply"](_0x40e6d2)
    ["multiply"](
      new _0xbd3f69["Matrix4"]()["makeTranslation"](
        ..._0xe8af3a["clone"]()["negate"]()["toArray"](),
      ),
    );
}
function R(_0x1b0b5f, _0x5d2d0d) {
  let _0x442d87 = new _0xbd3f69["Quaternion"](..._0x1b0b5f["quaternion"]),
    _0x75b8d9 = new _0xbd3f69["Vector3"](0x1, 0x0, 0x0)
      ["applyQuaternion"](_0x442d87)
      ["transformDirection"](_0x5d2d0d),
    _0x502417 = new _0xbd3f69["Vector3"](0x0, 0x1, 0x0)
      ["applyQuaternion"](_0x442d87)
      ["transformDirection"](_0x5d2d0d),
    _0x525370 = new _0xbd3f69["Vector3"]()["crossVectors"](_0x75b8d9, _0x502417)["normalize"](),
    _0xe445b4 = new _0xbd3f69["Quaternion"]()["setFromRotationMatrix"](
      new _0xbd3f69["Matrix4"]()["makeBasis"](_0x75b8d9, _0x502417, _0x525370),
    );
  return {
    ...structuredClone(_0x1b0b5f),
    position: new _0xbd3f69["Vector3"](0x0, 0x0, _0x1b0b5f["length"])
      ["applyQuaternion"](_0x442d87)
      ["add"](new _0xbd3f69["Vector3"](..._0x1b0b5f["position"]))
      ["applyMatrix4"](_0x5d2d0d)
      ["toArray"](),
    quaternion: _0xe445b4["toArray"](),
  };
}
function m(_0x102f1, _0x3cf560, _0x2938b7 = new _0xbd3f69["Vector3"]()) {
  let _0xed64e1 = structuredClone(_0x102f1);
  if (
    ((_0xed64e1["position"] = new _0xbd3f69["Vector3"](..._0x102f1["position"])
      ["sub"](_0x2938b7)
      ["applyQuaternion"](_0x3cf560)
      ["add"](_0x2938b7)
      ["toArray"]()),
    (_0xed64e1["quaternion"] = _0x3cf560["clone"]()
      ["multiply"](new _0xbd3f69["Quaternion"](..._0x102f1["quaternion"]))
      ["normalize"]()
      ["toArray"]()),
    _0xed64e1["type"] === "dimension")
  ) {
    for (let _0x3887b9 of _0xed64e1["endpoints"])
      _0x3887b9["ref"] ||
        (_0x3887b9["point"] = new _0xbd3f69["Vector3"](..._0x3887b9["point"])
          ["sub"](_0x2938b7)
          ["applyQuaternion"](_0x3cf560)
          ["add"](_0x2938b7)
          ["toArray"]());
    _0xed64e1["offset"] = new _0xbd3f69["Vector3"](...(_0xed64e1["offset"] || [0x0, 0x0, 0x28]))
      ["applyQuaternion"](_0x3cf560)
      ["toArray"]();
  }
  return _0xed64e1;
}
function H(_0x1dd1ed, _0x47683f = 0x0) {
  return new _0xbd3f69["Quaternion"]()
    ["setFromUnitVectors"](
      new _0xbd3f69["Vector3"](0x0, 0x0, 0x1),
      new _0xbd3f69["Vector3"](..._0x1dd1ed)["normalize"](),
    )
    ["multiply"](
      new _0xbd3f69["Quaternion"]()["setFromAxisAngle"](
        new _0xbd3f69["Vector3"](0x0, 0x0, 0x1),
        (_0x47683f * Math["PI"]) / 0xb4,
      ),
    )
    ["normalize"]();
}
function u(_0x818bc8, _0x27c7cc, _0x2acdf1) {
  let _0x5477f3 = _0x27c7cc?.["bounds"];
  if (!_0x5477f3?.["min"] || !_0x5477f3?.["max"]) throw Error("型材截面外形无效");
  let _0x16e202 = new _0xbd3f69["Vector3"](
      (_0x5477f3["min"][0x0] + _0x5477f3["max"][0x0]) / 0x2,
      (_0x5477f3["min"][0x1] + _0x5477f3["max"][0x1]) / 0x2,
      0x0,
    ),
    _0x1656f1 = new _0xbd3f69["Quaternion"](..._0x818bc8["quaternion"]),
    _0x4281e7 = _0x2acdf1["clone"]()["normalize"]();
  if (_0x1656f1["angleTo"](_0x4281e7) < 1e-10) return _0x818bc8;
  let _0x353a5a = new _0xbd3f69["Vector3"](..._0x818bc8["position"])["add"](
    _0x16e202["clone"]()["applyQuaternion"](_0x1656f1),
  );
  return {
    ..._0x818bc8,
    position: _0x353a5a["sub"](_0x16e202["applyQuaternion"](_0x4281e7))["toArray"](),
    quaternion: _0x4281e7["toArray"](),
  };
}
function f(_0x1c0bc2, _0x4c8c30, _0x593c25 = 0x1) {
  let _0x45c60c = new _0xbd3f69["Quaternion"](..._0x1c0bc2["quaternion"])["multiply"](
    new _0xbd3f69["Quaternion"]()["setFromAxisAngle"](
      new _0xbd3f69["Vector3"](0x0, 0x0, 0x1),
      (_0x593c25 * Math["PI"]) / 0x2,
    ),
  );
  return u(_0x1c0bc2, _0x4c8c30, _0x45c60c);
}
function d(_0x4ef1af, _0x10ce26, _0x40d009) {
  let _0x1aed75 = _0x4ef1af["clone"]()["addScaledVector"](_0x40d009, -_0x4ef1af["dot"](_0x40d009)),
    _0x50853b = _0x10ce26["clone"]()["addScaledVector"](_0x40d009, -_0x10ce26["dot"](_0x40d009));
  return _0x1aed75["lengthSq"]() < 1e-10 || _0x50853b["lengthSq"]() < 1e-10
    ? 0x0
    : Math["atan2"](
        _0x40d009["dot"](_0x1aed75["clone"]()["cross"](_0x50853b)),
        _0x1aed75["dot"](_0x50853b),
      );
}
export { p as a, T as b, w as c, R as d, m as e, H as f, u as g, f as h, d as i };
