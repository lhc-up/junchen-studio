import { c as _0x2a5df6 } from "./chunk-TTIPQKQA.js";
import { Eb as _0x20af0d, O as _0x28210f, P as _0x4fced4 } from "./chunk-WOMNMX6Q.js";
import { b as _0x37497a } from "./chunk-GISH4TRA.js";
import { a as _0x3369ca } from "./chunk-FDZ32DBG.js";
import * as _0x30b369 from "three";
var I = 0.01,
  K = (_0x4ade42, _0x506720, _0x4c5fc3) =>
    _0x4ade42["clone"]()["addScaledVector"](_0x506720, _0x4c5fc3),
  L = (_0x2c49ba, _0x46629a = null, _0x5f1a49 = null) => {
    let _0xa5e11e = { point: _0x2c49ba["toArray"](), label: _0x46629a ? "实体边界" : "基线端点" };
    return (
      _0x46629a &&
        (_0xa5e11e["ref"] = {
          entityId: _0x46629a["id"],
          local: _0x2a5df6(_0x46629a, _0x5f1a49, _0x2c49ba)["toArray"](),
        }),
      _0xa5e11e
    );
  };
function xe(_0x329b2c, _0x18ac3c, _0x15c1fa, _0x54e8d7, _0x3e1dc3) {
  let _0x371b24 = _0x3369ca(_0x329b2c, _0x18ac3c)["invert"](),
    _0x3c99bc = _0x15c1fa["clone"]()["applyMatrix4"](_0x371b24),
    _0x51db6b = _0x54e8d7["clone"]()["applyMatrix4"](_0x371b24),
    _0x247115 = _0x51db6b["sub"](_0x3c99bc),
    _0x22f694 = 0x0,
    _0x3de81b = 0x1;
  for (let _0xb4eb21 = 0x0; _0xb4eb21 < 0x3; _0xb4eb21++) {
    let _0x10fe36 = _0x3c99bc["getComponent"](_0xb4eb21),
      _0x4e9ffe = _0x247115["getComponent"](_0xb4eb21),
      _0x5660fc = _0x3e1dc3["min"][_0xb4eb21],
      _0x217304 = _0x3e1dc3["max"][_0xb4eb21];
    if (Math["abs"](_0x4e9ffe) < 1e-12) {
      if (_0x10fe36 < _0x5660fc - I || _0x10fe36 > _0x217304 + I) return null;
      continue;
    }
    let _0x2da1af = (_0x5660fc - _0x10fe36) / _0x4e9ffe,
      _0x356e48 = (_0x217304 - _0x10fe36) / _0x4e9ffe;
    if (
      (_0x2da1af > _0x356e48 && ([_0x2da1af, _0x356e48] = [_0x356e48, _0x2da1af]),
      (_0x22f694 = Math["max"](_0x22f694, _0x2da1af)),
      (_0x3de81b = Math["min"](_0x3de81b, _0x356e48)),
      _0x3de81b - _0x22f694 < I / Math["max"](_0x15c1fa["distanceTo"](_0x54e8d7), 0x1))
    )
      return null;
  }
  return { lo: _0x22f694, hi: _0x3de81b, entity: _0x329b2c };
}
function ye(_0x11766f, _0x5d32eb) {
  let _0x6f3b6f = _0x3369ca(_0x11766f, _0x5d32eb),
    _0x4afc02 = (_0x5cce87) => new _0x30b369["Vector3"](..._0x5cce87)["applyMatrix4"](_0x6f3b6f);
  if (_0x11766f["type"] === "line")
    return [[_0x4afc02([0x0, 0x0, 0x0]), _0x4afc02(_0x11766f["end"])]];
  if (_0x11766f["type"] === "curve")
    return _0x11766f["points"]
      ["slice"](0x1)
      ["map"]((_0x11ba28, _0x366f9b) => [
        _0x4afc02(_0x11766f["points"][_0x366f9b]),
        _0x4afc02(_0x11ba28),
      ])
      ["concat"](
        _0x11766f["closed"]
          ? [[_0x4afc02(_0x11766f["points"]["at"](-0x1)), _0x4afc02(_0x11766f["points"][0x0])]]
          : [],
      );
  if (_0x11766f["type"] !== "face") return [];
  let _0x4af520 = [_0x11766f["polygon"], ...(_0x11766f["holes"] || [])],
    _0x7057f = Math["abs"](_0x11766f["depth"]) > I ? [0x0, _0x11766f["depth"]] : [0x0],
    _0x4cf973 = [];
  for (let _0x420c82 of _0x4af520) {
    for (let _0x5b991c of _0x7057f)
      for (let _0xb205f1 = 0x0; _0xb205f1 < _0x420c82["length"]; _0xb205f1++)
        _0x4cf973["push"]([
          _0x4afc02([..._0x420c82[_0xb205f1], _0x5b991c]),
          _0x4afc02([..._0x420c82[(_0xb205f1 + 0x1) % _0x420c82["length"]], _0x5b991c]),
        ]);
    if (_0x7057f["length"] === 0x2) {
      for (let _0x54b7df of _0x420c82)
        _0x4cf973["push"]([
          _0x4afc02([..._0x54b7df, 0x0]),
          _0x4afc02([..._0x54b7df, _0x11766f["depth"]]),
        ]);
    }
  }
  return _0x4cf973;
}
function ge(_0x1299c7, _0x57843c, _0x528f5e, _0x4652fc) {
  let _0x11b52e = _0x3369ca(_0x1299c7, _0x57843c)["invert"](),
    _0x157c1e = _0x528f5e["clone"]()["applyMatrix4"](_0x11b52e),
    _0x16253c = _0x4652fc["clone"]()["applyMatrix4"](_0x11b52e),
    _0x11eb1a = _0x1299c7["depth"] || 0x0,
    _0x28403a = Math["min"](0x0, _0x11eb1a),
    _0x2e2927 = Math["max"](0x0, _0x11eb1a);
  if (
    Math["abs"](_0x157c1e["z"] - _0x16253c["z"]) > I ||
    _0x157c1e["z"] < _0x28403a - I ||
    _0x157c1e["z"] > _0x2e2927 + I
  )
    return null;
  let _0x1a5dce = [_0x1299c7["polygon"], ...(_0x1299c7["holes"] || [])],
    _0x48a1d7 = _0x16253c["x"] - _0x157c1e["x"],
    _0x195593 = _0x16253c["y"] - _0x157c1e["y"],
    _0x410b98 = [0x0, 0x1],
    _0x5a7fbf = (_0x5938e1, _0x480896) => {
      let _0x5db71f = !0x1;
      for (
        let _0x117e7b = 0x0, _0x3f437c = _0x480896["length"] - 0x1;
        _0x117e7b < _0x480896["length"];
        _0x3f437c = _0x117e7b++
      ) {
        let _0x4d3868 = _0x480896[_0x117e7b],
          _0x4b3d04 = _0x480896[_0x3f437c];
        _0x4d3868[0x1] > _0x5938e1["y"] != _0x4b3d04[0x1] > _0x5938e1["y"] &&
          _0x5938e1["x"] <
            ((_0x4b3d04[0x0] - _0x4d3868[0x0]) * (_0x5938e1["y"] - _0x4d3868[0x1])) /
              (_0x4b3d04[0x1] - _0x4d3868[0x1]) +
              _0x4d3868[0x0] &&
          (_0x5db71f = !_0x5db71f);
      }
      return _0x5db71f;
    };
  for (let _0x3c32a6 of _0x1a5dce)
    for (let _0x39c1f9 = 0x0; _0x39c1f9 < _0x3c32a6["length"]; _0x39c1f9++) {
      let _0x1e2246 = _0x3c32a6[_0x39c1f9],
        _0x274313 = _0x3c32a6[(_0x39c1f9 + 0x1) % _0x3c32a6["length"]],
        _0x286d74 = _0x274313[0x0] - _0x1e2246[0x0],
        _0x4a1465 = _0x274313[0x1] - _0x1e2246[0x1],
        _0x2ce9cc = _0x48a1d7 * _0x4a1465 - _0x195593 * _0x286d74;
      if (Math["abs"](_0x2ce9cc) < 1e-12) continue;
      let _0x439a4a = _0x1e2246[0x0] - _0x157c1e["x"],
        _0x50b2f9 = _0x1e2246[0x1] - _0x157c1e["y"],
        _0x4bcacb = (_0x439a4a * _0x4a1465 - _0x50b2f9 * _0x286d74) / _0x2ce9cc,
        _0x47f641 = (_0x439a4a * _0x195593 - _0x50b2f9 * _0x48a1d7) / _0x2ce9cc;
      _0x4bcacb >= -1e-8 &&
        _0x4bcacb <= 0x1 + 1e-8 &&
        _0x47f641 >= -1e-8 &&
        _0x47f641 <= 0x1 + 1e-8 &&
        _0x410b98["push"](Math["max"](0x0, Math["min"](0x1, _0x4bcacb)));
    }
  let _0x5d9c07 = [
      ...new Set(_0x410b98["map"]((_0xe05cf) => Math["round"](_0xe05cf * 0x5f5e100) / 0x5f5e100)),
    ]["sort"]((_0x2d29ce, _0x2ba4f4) => _0x2d29ce - _0x2ba4f4),
    _0x42ba9c = [];
  for (let _0x1eee50 = 0x0; _0x1eee50 < _0x5d9c07["length"] - 0x1; _0x1eee50++) {
    let _0x530f6 = _0x5d9c07[_0x1eee50],
      _0x117155 = _0x5d9c07[_0x1eee50 + 0x1],
      _0x527bda = {
        x: _0x157c1e["x"] + (_0x48a1d7 * (_0x530f6 + _0x117155)) / 0x2,
        y: _0x157c1e["y"] + (_0x195593 * (_0x530f6 + _0x117155)) / 0x2,
      };
    _0x117155 - _0x530f6 > 1e-8 &&
      _0x5a7fbf(_0x527bda, _0x1a5dce[0x0]) &&
      !_0x1a5dce["slice"](0x1)["some"]((_0xe431b8) => _0x5a7fbf(_0x527bda, _0xe431b8)) &&
      _0x42ba9c["push"]({ lo: _0x530f6, hi: _0x117155, entity: _0x1299c7 });
  }
  return _0x42ba9c;
}
function we(_0x13fcd9, _0x421abb, _0xfbda9f, _0xb7c94b) {
  let _0x559a3e = _0x421abb["clone"]()["sub"](_0x13fcd9),
    _0x36eb8c = _0xb7c94b["clone"]()["sub"](_0xfbda9f),
    _0x37701e = _0x13fcd9["clone"]()["sub"](_0xfbda9f),
    _0x4dbca5 = _0x559a3e["lengthSq"](),
    _0x2a6f09 = _0x559a3e["dot"](_0x36eb8c),
    _0x105f4e = _0x36eb8c["lengthSq"](),
    _0x207c70 = _0x559a3e["dot"](_0x37701e),
    _0x29fb99 = _0x36eb8c["dot"](_0x37701e),
    _0x2499ac = _0x4dbca5 * _0x105f4e - _0x2a6f09 * _0x2a6f09;
  if (_0x4dbca5 < I * I || _0x105f4e < I * I || Math["abs"](_0x2499ac) < 1e-12) return null;
  let _0x1e9c62 = (_0x2a6f09 * _0x29fb99 - _0x105f4e * _0x207c70) / _0x2499ac,
    _0x309e7f = (_0x4dbca5 * _0x29fb99 - _0x2a6f09 * _0x207c70) / _0x2499ac;
  return _0x1e9c62 < -0.000001 ||
    _0x1e9c62 > 0x1 + 0.000001 ||
    _0x309e7f < -0.000001 ||
    _0x309e7f > 0x1 + 0.000001
    ? null
    : K(_0x13fcd9, _0x559a3e, _0x1e9c62)["distanceTo"](K(_0xfbda9f, _0x36eb8c, _0x309e7f)) < I
      ? Math["max"](0x0, Math["min"](0x1, _0x1e9c62))
      : null;
}
var ie = (_0x28b21b, _0x4ae2ff) => Math["abs"](_0x28b21b - _0x4ae2ff) < 0.00001,
  Me = (_0x24044a) =>
    _0x24044a["sort"](
      (_0x10fe24, _0x252665) =>
        _0x10fe24["t"] - _0x252665["t"] ||
        +!!_0x252665["entity"] - +!!_0x10fe24["entity"] ||
        String(_0x10fe24["entity"]?.["id"] || "")["localeCompare"](
          String(_0x252665["entity"]?.["id"] || ""),
        ),
    )["filter"](
      (_0x4af0c8, _0x1d2ec2, _0x310ba6) =>
        !_0x1d2ec2 || !ie(_0x4af0c8["t"], _0x310ba6[_0x1d2ec2 - 0x1]["t"]),
    );
function ue(
  _0xa651a0,
  _0x5542f9,
  _0x2c03fb,
  { selectedIds: _0x2ec896 = [], editingGroup: _0xb4a50e = null, mode: _0x6f7986 = "net" } = {},
) {
  if (!["net", "continuous"]["includes"](_0x6f7986)) throw Error("未知批量尺寸模式");
  let _0x1f7fc1 =
      _0x5542f9 instanceof _0x30b369["Vector3"]
        ? _0x5542f9["clone"]()
        : new _0x30b369["Vector3"](..._0x5542f9),
    _0x1ba10b =
      _0x2c03fb instanceof _0x30b369["Vector3"]
        ? _0x2c03fb["clone"]()
        : new _0x30b369["Vector3"](..._0x2c03fb),
    _0x474261 = _0x1ba10b["clone"]()["sub"](_0x1f7fc1),
    _0x398216 = _0x474261["length"]();
  if (_0x398216 < I) throw Error("批量尺寸基线两端不能重合");
  let _0x48d916 = new Set(_0x2ec896),
    _0x19e7c3 = _0xa651a0["entities"]["filter"](
      (_0xc4a70) =>
        !_0xc4a70["hidden"] &&
        (!_0xb4a50e || _0xc4a70["groupId"] === _0xb4a50e) &&
        (!_0x48d916["size"] || _0x48d916["has"](_0xc4a70["id"])),
    ),
    _0x477e55 = [],
    _0x276908 = [];
  for (let _0xf9398b of _0x19e7c3) {
    let _0x4780bf = null,
      _0x1fada5 = !0x1;
    if (
      _0xf9398b["type"] === "component" &&
      _0xa651a0["definitions"][_0xf9398b["componentId"]]?.["kind"] === "profile"
    ) {
      let _0xf8abc5 = new _0x30b369["Vector3"](0x0, 0x0, 0x1)
        ["applyQuaternion"](new _0x30b369["Quaternion"](..._0xf9398b["quaternion"]))
        ["normalize"]();
      _0x1fada5 = Math["abs"](_0xf8abc5["dot"](_0x474261["clone"]()["normalize"]())) > 0.9999;
      let _0x1ab372 = _0xa651a0["definitions"][_0xf9398b["componentId"]],
        _0x3761bd = _0x1ab372["bounds"] || _0x1ab372["meshData"]?.["bounds"];
      _0x3761bd &&
        (_0x4780bf = {
          min: [_0x3761bd["min"][0x0], _0x3761bd["min"][0x1], 0x0],
          max: [_0x3761bd["max"][0x0], _0x3761bd["max"][0x1], 0x1],
        });
    } else
      _0xf9398b["type"] === "panel" &&
        (_0x4780bf = { min: [0x0, 0x0, 0x0], max: _0xf9398b["size"] });
    if (_0x4780bf) {
      let _0x25ed44 = xe(_0xf9398b, _0xa651a0, _0x1f7fc1, _0x1ba10b, _0x4780bf);
      if (_0x25ed44) {
        if (_0x1fada5) {
          let _0x2c04b8 = _0x28210f(_0xf9398b, _0xa651a0["definitions"][_0xf9398b["componentId"]]);
          for (let _0x58cd26 of [_0x2c04b8["start"], _0x2c04b8["end"]]) {
            let _0x54cee0 =
              _0x58cd26["clone"]()["sub"](_0x1f7fc1)["dot"](_0x474261) / _0x474261["lengthSq"]();
            _0x54cee0 >= -1e-8 &&
              _0x54cee0 <= 0x1 + 1e-8 &&
              (ie(_0x54cee0, _0x25ed44["lo"]) || ie(_0x54cee0, _0x25ed44["hi"])) &&
              _0x276908["push"]({
                t: Math["max"](0x0, Math["min"](0x1, _0x54cee0)),
                entity: _0xf9398b,
              });
          }
        } else _0x477e55["push"](_0x25ed44);
      }
      continue;
    }
    if (_0xf9398b["type"] === "face") {
      let _0x5bc7cf = ge(_0xf9398b, _0xa651a0, _0x1f7fc1, _0x1ba10b);
      if (_0x5bc7cf) {
        _0x477e55["push"](..._0x5bc7cf);
        continue;
      }
    }
    for (let [_0x5898c2, _0xfb826] of ye(_0xf9398b, _0xa651a0)) {
      let _0x1f0865 = we(_0x1f7fc1, _0x1ba10b, _0x5898c2, _0xfb826);
      _0x1f0865 !== null && _0x276908["push"]({ t: _0x1f0865, entity: _0xf9398b });
    }
  }
  _0x477e55["sort"](
    (_0x38da2d, _0x479c60) =>
      _0x38da2d["lo"] - _0x479c60["lo"] || _0x38da2d["hi"] - _0x479c60["hi"],
  );
  let _0x5430e4 = [];
  for (let _0xf2656c of _0x477e55) {
    let _0x2fe51c = _0x5430e4["at"](-0x1);
    _0x2fe51c && _0xf2656c["lo"] <= _0x2fe51c["hi"] + I / _0x398216
      ? _0xf2656c["hi"] > _0x2fe51c["hi"] &&
        ((_0x2fe51c["hi"] = _0xf2656c["hi"]), (_0x2fe51c["endOwner"] = _0xf2656c["entity"]))
      : _0x5430e4["push"]({
          lo: _0xf2656c["lo"],
          hi: _0xf2656c["hi"],
          startOwner: _0xf2656c["entity"],
          endOwner: _0xf2656c["entity"],
        });
  }
  let _0x5ac2b9 = Me([
      { t: 0x0, entity: null },
      { t: 0x1, entity: null },
      ..._0x5430e4["flatMap"]((_0x38a1f4) => [
        { t: _0x38a1f4["lo"], entity: _0x38a1f4["startOwner"] },
        { t: _0x38a1f4["hi"], entity: _0x38a1f4["endOwner"] },
      ]),
      ..._0x276908,
    ]),
    _0x193beb = [];
  for (let _0x9f50f2 = 0x0; _0x9f50f2 < _0x5ac2b9["length"] - 0x1; _0x9f50f2++) {
    let _0xafc15 = _0x5ac2b9[_0x9f50f2],
      _0x582866 = _0x5ac2b9[_0x9f50f2 + 0x1],
      _0x24d6ec = (_0xafc15["t"] + _0x582866["t"]) / 0x2,
      _0x343671 = _0x5430e4["some"](
        (_0xf9f12b) =>
          _0x24d6ec > _0xf9f12b["lo"] - I / _0x398216 &&
          _0x24d6ec < _0xf9f12b["hi"] + I / _0x398216,
      );
    (_0x582866["t"] - _0xafc15["t"]) * _0x398216 < I ||
      (_0x6f7986 === "net" && _0x343671) ||
      _0x193beb["push"]({
        kind: _0x6f7986 === "net" ? "net" : "continuous",
        value: (_0x582866["t"] - _0xafc15["t"]) * _0x398216,
        a: K(_0x1f7fc1, _0x474261, _0xafc15["t"]),
        b: K(_0x1f7fc1, _0x474261, _0x582866["t"]),
        first: L(K(_0x1f7fc1, _0x474261, _0xafc15["t"]), _0xafc15["entity"], _0xa651a0),
        second: L(K(_0x1f7fc1, _0x474261, _0x582866["t"]), _0x582866["entity"], _0xa651a0),
      });
  }
  return {
    mode: _0x6f7986,
    spans: _0x193beb,
    total: {
      kind: "total",
      value: _0x398216,
      a: _0x1f7fc1,
      b: _0x1ba10b,
      first: L(_0x1f7fc1, _0x5ac2b9[0x0]?.["entity"], _0xa651a0),
      second: L(_0x1ba10b, _0x5ac2b9["at"](-0x1)?.["entity"], _0xa651a0),
    },
    occupied: _0x5430e4,
    unsupported: _0x19e7c3["filter"](
      (_0x44fe4e) =>
        _0x44fe4e["type"] === "component" &&
        _0xa651a0["definitions"][_0x44fe4e["componentId"]]?.["kind"] !== "profile",
    )["map"]((_0xc9934) => _0xc9934["id"]),
  };
}
var k = (_0x1754dd, _0x5c6875, _0x11990b, _0x52824e) =>
    new _0x30b369["Vector3"](..._0x1754dd["axes"]["u"])
      ["multiplyScalar"](_0x5c6875)
      ["addScaledVector"](new _0x30b369["Vector3"](..._0x1754dd["axes"]["v"]), _0x11990b)
      ["addScaledVector"](new _0x30b369["Vector3"](..._0x1754dd["axes"]["n"]), _0x52824e),
  F = (_0x5822ec, _0x173333) => [
    Math["min"](..._0x5822ec["map"]((_0x3b7f91) => _0x3b7f91["dot"](_0x173333))),
    Math["max"](..._0x5822ec["map"]((_0xd8c7da) => _0xd8c7da["dot"](_0x173333))),
  ],
  G = (_0x579c05, _0x1d9124) =>
    Math["min"](_0x579c05[0x1], _0x1d9124[0x1]) - Math["max"](_0x579c05[0x0], _0x1d9124[0x0]),
  j = (_0x30d616, _0x4eb1d5) => [
    ..._0x4fced4(_0x30d616, _0x4eb1d5["definitions"][_0x30d616["componentId"]], 0x0),
    ..._0x4fced4(_0x30d616, _0x4eb1d5["definitions"][_0x30d616["componentId"]], 0x1),
  ],
  _ = (_0x1ffd72, _0x129606, _0xa51b5 = 0.15) => Math["abs"](_0x1ffd72 - _0x129606) <= _0xa51b5;
function be(
  _0x60d3f6,
  {
    selectedIds: _0x5edaf4 = [],
    visibleIds: _0x307e7c = null,
    editingGroup: _0x54c94c = null,
    cameraPosition: _0x191ac3 = null,
  } = {},
) {
  let _0x4ca6e6 = _0x60d3f6["entities"]["filter"](
    (_0x377b58) =>
      _0x377b58["type"] === "component" &&
      !_0x377b58["hidden"] &&
      (!_0x54c94c || _0x377b58["groupId"] === _0x54c94c) &&
      _0x60d3f6["definitions"][_0x377b58["componentId"]]?.["kind"] === "profile" &&
      Number["isFinite"](_0x377b58["length"]),
  );
  if (!_0x4ca6e6["length"]) return null;
  let _0x4ae4bc = new Map(_0x4ca6e6["map"]((_0x303574) => [_0x303574["id"], _0x303574])),
    _0x3585ab = new Map(
      _0x4ca6e6["map"]((_0x355b9c) => [
        _0x355b9c["id"],
        new _0x30b369["Box3"]()["setFromPoints"](j(_0x355b9c, _0x60d3f6)),
      ]),
    ),
    _0x285096 = _0x5edaf4["filter"]((_0x543050) => _0x4ae4bc["has"](_0x543050)),
    _0x3978db = _0x307e7c
      ? _0x307e7c["filter"]((_0x4795f0) => _0x4ae4bc["has"](_0x4795f0))
      : _0x4ca6e6["map"]((_0xfb1493) => _0xfb1493["id"]),
    _0x4f3991 = _0x285096["length"] ? _0x285096 : _0x3978db["slice"](0x0, 0x1);
  if (!_0x4f3991["length"]) return null;
  let _0x588649 = new Set(_0x4f3991),
    _0x52399e = [..._0x4f3991];
  for (let _0x37565a = 0x0; _0x37565a < _0x52399e["length"]; _0x37565a++)
    for (let _0x1bd70b of _0x4ca6e6) {
      if (_0x588649["has"](_0x1bd70b["id"])) continue;
      _0x3585ab["get"](_0x52399e[_0x37565a])
        ["clone"]()
        ["expandByScalar"](0.2)
        ["intersectsBox"](_0x3585ab["get"](_0x1bd70b["id"])) &&
        (_0x588649["add"](_0x1bd70b["id"]), _0x52399e["push"](_0x1bd70b["id"]));
    }
  let _0x55a64b = _0x4ca6e6["filter"]((_0x32d04a) => _0x588649["has"](_0x32d04a["id"])),
    _0x37fa7d = _0x55a64b["map"]((_0x4cbb44) => _0x4cbb44["id"]),
    _0x1b2b20 = _0x20af0d(_0x60d3f6, { profileIds: _0x37fa7d, cameraPosition: _0x191ac3 });
  if (!_0x1b2b20["length"]) return null;
  let _0x18b3ab = _0x191ac3 && new _0x30b369["Vector3"](..._0x191ac3),
    _0x57b816 = new _0x30b369["Box3"]()
      ["setFromPoints"](_0x55a64b["flatMap"]((_0x6a0958) => j(_0x6a0958, _0x60d3f6)))
      ["getCenter"](new _0x30b369["Vector3"]()),
    _0x3cef64 = _0x18b3ab?.["clone"]()["sub"](_0x57b816)["normalize"](),
    _0x321f95 = (_0x45e5df) =>
      _0x3cef64 ? _0x3cef64["dot"](new _0x30b369["Vector3"](..._0x45e5df["axes"]["n"])) : 0x0,
    _0x4501fc = [..._0x1b2b20]["sort"](
      (_0x23464f, _0x3a190e) =>
        _0x321f95(_0x3a190e) - _0x321f95(_0x23464f) ||
        Math["abs"](
          (_0x18b3ab?.["dot"](new _0x30b369["Vector3"](..._0x23464f["axes"]["n"])) ?? 0x0) -
            _0x23464f["plane"],
        ) -
          Math["abs"](
            (_0x18b3ab?.["dot"](new _0x30b369["Vector3"](..._0x3a190e["axes"]["n"])) ?? 0x0) -
              _0x3a190e["plane"],
          ),
    )[0x0],
    _0x54fc3b = new _0x30b369["Vector3"](..._0x4501fc["axes"]["n"]),
    _0x3feb89 = _0x1b2b20["filter"](
      (_0x1f705f) =>
        new _0x30b369["Vector3"](..._0x1f705f["axes"]["n"])["dot"](_0x54fc3b) > 0.999 &&
        _(_0x1f705f["plane"], _0x4501fc["plane"]),
    ),
    _0x4da16f = new _0x30b369["Vector3"](..._0x4501fc["axes"]["u"]),
    _0x4c273e = new _0x30b369["Vector3"](..._0x4501fc["axes"]["v"]),
    _0x3f8d01 = _0x55a64b["flatMap"]((_0x41fa8b) => j(_0x41fa8b, _0x60d3f6)),
    _0x47fc42 = F(_0x3f8d01, _0x4da16f),
    _0x2e816d = F(_0x3f8d01, _0x4c273e),
    _0x182cd3 = F(_0x3f8d01, _0x54fc3b),
    _0x4651a6 = (_0x306b6d, _0x36edc0) =>
      _0x55a64b["find"]((_0x12dbb8) =>
        j(_0x12dbb8, _0x60d3f6)["some"]((_0x26087f) =>
          _(_0x26087f["dot"](_0x306b6d), _0x36edc0, 0.01),
        ),
      ) || _0x55a64b[0x0],
    _0xbe254e = [],
    _0x5dd48b = (
      _0xada94a,
      _0x546569,
      _0x5aa7d8,
      _0x1b476c,
      _0x2129e3,
      _0xefd547,
      _0x4659b5 = "",
    ) => {
      _0x546569["distanceTo"](_0x5aa7d8) < I ||
        _0xbe254e["push"]({
          kind: _0xada94a,
          cellKey: _0x4659b5,
          endpoints: [L(_0x546569, _0x1b476c, _0x60d3f6), L(_0x5aa7d8, _0x2129e3, _0x60d3f6)],
          offset: _0xefd547["toArray"](),
        });
    };
  (_0x5dd48b(
    "outer-u",
    k(_0x4501fc, _0x47fc42[0x0], _0x2e816d[0x0], _0x182cd3[0x1]),
    k(_0x4501fc, _0x47fc42[0x1], _0x2e816d[0x0], _0x182cd3[0x1]),
    _0x4651a6(_0x4da16f, _0x47fc42[0x0]),
    _0x4651a6(_0x4da16f, _0x47fc42[0x1]),
    _0x4c273e["clone"]()["multiplyScalar"](-0x37),
  ),
    _0x5dd48b(
      "outer-v",
      k(_0x4501fc, _0x47fc42[0x0], _0x2e816d[0x0], _0x182cd3[0x1]),
      k(_0x4501fc, _0x47fc42[0x0], _0x2e816d[0x1], _0x182cd3[0x1]),
      _0x4651a6(_0x4c273e, _0x2e816d[0x0]),
      _0x4651a6(_0x4c273e, _0x2e816d[0x1]),
      _0x4da16f["clone"]()["multiplyScalar"](-0x37),
    ),
    _0x5dd48b(
      "outer-n",
      k(_0x4501fc, _0x47fc42[0x0], _0x2e816d[0x0], _0x182cd3[0x0]),
      k(_0x4501fc, _0x47fc42[0x0], _0x2e816d[0x0], _0x182cd3[0x1]),
      _0x4651a6(_0x54fc3b, _0x182cd3[0x0]),
      _0x4651a6(_0x54fc3b, _0x182cd3[0x1]),
      _0x4da16f["clone"]()["multiplyScalar"](-0x55),
    ));
  let _0x5b726a = { ..._0x60d3f6, entities: _0x55a64b },
    _0x1ba623 = new Set();
  for (let _0x2bf229 of _0x3feb89) {
    let _0xa0e7fd = new _0x30b369["Vector3"](..._0x2bf229["axes"]["u"]),
      _0x20af78 = new _0x30b369["Vector3"](..._0x2bf229["axes"]["v"]),
      _0x2d82b4 = new _0x30b369["Vector3"](..._0x2bf229["axes"]["n"]),
      _0x27f77b = [
        _0x2bf229["inner"][0x0],
        _0x2bf229["inner"][0x2],
        _0x2bf229["inner"][0x1] - _0x2bf229["inner"][0x0],
        _0x2bf229["inner"][0x3] - _0x2bf229["inner"][0x2],
      ];
    if (
      _0x55a64b["some"](
        (_0x513d23) =>
          !_0x2bf229["profileIds"]["includes"](_0x513d23["id"]) &&
          (() => {
            let _0x3fae1e = j(_0x513d23, _0x60d3f6),
              _0x471894 = F(_0x3fae1e, _0xa0e7fd),
              _0x1b455b = F(_0x3fae1e, _0x20af78),
              _0x4ed375 = F(_0x3fae1e, _0x2d82b4);
            return (
              G(_0x471894, [_0x2bf229["inner"][0x0], _0x2bf229["inner"][0x1]]) > 0.2 &&
              G(_0x1b455b, [_0x2bf229["inner"][0x2], _0x2bf229["inner"][0x3]]) > 0.2 &&
              G(_0x4ed375, [_0x2bf229["normalCenter"] - 0x1, _0x2bf229["normalCenter"] + 0x1]) > 0.1
            );
          })(),
      ) ||
      Ve(_0x60d3f6, _0x2bf229, _0x27f77b) > 0.01
    )
      continue;
    let _0x2ca770 = [..._0x2bf229["inner"], _0x2bf229["plane"]]
      ["map"]((_0x3db802) => Math["round"](_0x3db802 * 0x64) / 0x64)
      ["join"]("|");
    if (_0x1ba623["has"](_0x2ca770)) continue;
    _0x1ba623["add"](_0x2ca770);
    let _0x3068ef = (_0x2bf229["inner"][0x0] + _0x2bf229["inner"][0x1]) / 0x2,
      _0x23a4c1 = (_0x2bf229["inner"][0x2] + _0x2bf229["inner"][0x3]) / 0x2,
      _0x58b182 = _0x2bf229["normalCenter"],
      _0xb4811 = ue(
        _0x5b726a,
        k(_0x2bf229, _0x2bf229["outer"][0x0], _0x23a4c1, _0x58b182),
        k(_0x2bf229, _0x2bf229["outer"][0x1], _0x23a4c1, _0x58b182),
      ),
      _0xf66efd = ue(
        _0x5b726a,
        k(_0x2bf229, _0x3068ef, _0x2bf229["outer"][0x2], _0x58b182),
        k(_0x2bf229, _0x3068ef, _0x2bf229["outer"][0x3], _0x58b182),
      ),
      _0x7c65fb = (_0x2aff6c, _0x4eb8b1, _0x1a0b2c, _0x427ad2) =>
        _0x2aff6c["spans"]["find"](
          (_0x35c650) =>
            _(_0x35c650["a"]["dot"](_0x4eb8b1), _0x1a0b2c) &&
            _(_0x35c650["b"]["dot"](_0x4eb8b1), _0x427ad2),
        ),
      _0x172f1c = _0x7c65fb(_0xb4811, _0xa0e7fd, _0x2bf229["inner"][0x0], _0x2bf229["inner"][0x1]),
      _0x5d75db = _0x7c65fb(_0xf66efd, _0x20af78, _0x2bf229["inner"][0x2], _0x2bf229["inner"][0x3]);
    (_0x172f1c &&
      _0x5dd48b(
        "net-u",
        _0x172f1c["a"],
        _0x172f1c["b"],
        _0x4ae4bc["get"](_0x172f1c["first"]["ref"]?.["entityId"]),
        _0x4ae4bc["get"](_0x172f1c["second"]["ref"]?.["entityId"]),
        _0x20af78["clone"]()
          ["multiplyScalar"](-_0x27f77b[0x3] / 0x4)
          ["addScaledVector"](_0x2d82b4, 0x14),
        _0x2ca770,
      ),
      _0x5d75db &&
        _0x5dd48b(
          "net-v",
          _0x5d75db["a"],
          _0x5d75db["b"],
          _0x4ae4bc["get"](_0x5d75db["first"]["ref"]?.["entityId"]),
          _0x4ae4bc["get"](_0x5d75db["second"]["ref"]?.["entityId"]),
          _0xa0e7fd["clone"]()
            ["multiplyScalar"](-_0x27f77b[0x2] / 0x4)
            ["addScaledVector"](_0x2d82b4, 0x14),
          _0x2ca770,
        ));
  }
  let _0x53c4b5 = _0x54fc3b["toArray"]()
    ["map"]((_0x8fe8f6) => Math["round"](Math["abs"](_0x8fe8f6) * 0x3e8))
    ["join"](",");
  return {
    scopeKey: _0x37fa7d["slice"]()["sort"]()["join"]("|") + "|" + _0x53c4b5,
    profileIds: _0x37fa7d,
    dimensions: _0xbe254e,
  };
}
function Se(_0x28171b, _0x396d56 = {}) {
  let _0x352f69 = _0x396d56["selectedIds"]?.["length"]
      ? _0x396d56["selectedIds"]
      : _0x396d56["visibleIds"] || _0x28171b["entities"]["map"]((_0x306604) => _0x306604["id"]),
    _0x265823 = new Set(
      _0x352f69["filter"]((_0x27c668) => {
        let _0x13f3ac = _0x28171b["entities"]["find"]((_0x47597d) => _0x47597d["id"] === _0x27c668);
        return (
          _0x13f3ac?.["type"] === "component" &&
          !_0x13f3ac["hidden"] &&
          _0x28171b["definitions"][_0x13f3ac["componentId"]]?.["kind"] === "profile"
        );
      }),
    ),
    _0x226381 = [];
  for (; _0x265823["size"];) {
    let _0x1db1d1 = _0x265823["values"]()["next"]()["value"],
      _0x4a09bc = be(_0x28171b, { ..._0x396d56, selectedIds: [_0x1db1d1] });
    if ((_0x265823["delete"](_0x1db1d1), !!_0x4a09bc)) {
      for (let _0x10320c of _0x4a09bc["profileIds"]) _0x265823["delete"](_0x10320c);
      _0x4a09bc["dimensions"]["length"] && _0x226381["push"](_0x4a09bc);
    }
  }
  return _0x226381;
}
function Ve(_0x57f04c, _0x250aeb, _0xa8f8aa) {
  let _0xb0d630 = new _0x30b369["Vector3"](..._0x250aeb["axes"]["u"]),
    _0x5bcd22 = new _0x30b369["Vector3"](..._0x250aeb["axes"]["v"]),
    _0x5f0caf = new _0x30b369["Vector3"](..._0x250aeb["axes"]["n"]),
    _0x54b290 = (_0x2f03c9) => [_0x2f03c9["dot"](_0xb0d630), _0x2f03c9["dot"](_0x5bcd22)],
    _0x1adbd3 = (_0x534a2a) => _0x534a2a["dot"](_0x5f0caf),
    [_0x36145c, _0x2b5681, _0x58bdd4, _0x1b3ae0] = _0xa8f8aa,
    _0x3c0400 = _0x250aeb["profileIds"]
      ["map"]((_0x125504) =>
        _0x57f04c["entities"]["find"]((_0x5a41d0) => _0x5a41d0["id"] === _0x125504),
      )
      ["filter"](Boolean),
    _0x4ecd82 = _0x3c0400["flatMap"]((_0x3818f9) => j(_0x3818f9, _0x57f04c)),
    _0x5d6eca = F(_0x4ecd82, _0x5f0caf),
    _0x5a017a = (_0x39bd4f) => G(_0x39bd4f, [_0x5d6eca[0x0] - 0xa, _0x5d6eca[0x1] + 0xa]) > -0.01;
  for (let _0xe126f3 of _0x57f04c["entities"]) {
    if (_0xe126f3["hidden"]) continue;
    if (_0xe126f3["type"] === "face" || _0xe126f3["type"] === "panel") {
      let _0x4d7a1e = _0x3369ca(_0xe126f3, _0x57f04c),
        _0x387a0f = new _0x30b369["Vector3"](0x0, 0x0, 0x1)["transformDirection"](_0x4d7a1e);
      if (Math["abs"](_0x387a0f["dot"](_0x5f0caf)) < 0.999) continue;
      let _0x2c5d34 =
          _0xe126f3["type"] === "panel"
            ? [
                [0x0, 0x0],
                [_0xe126f3["size"][0x0], 0x0],
                [_0xe126f3["size"][0x0], _0xe126f3["size"][0x1]],
                [0x0, _0xe126f3["size"][0x1]],
              ]
            : _0xe126f3["polygon"],
        _0x1d55f0 = _0xe126f3["type"] === "face" ? _0xe126f3["holes"] || [] : [],
        _0x6185c7 = _0xe126f3["type"] === "panel" ? _0xe126f3["size"][0x2] : _0xe126f3["depth"];
      if (!_0x2c5d34?.["length"] || !Number["isFinite"](_0x6185c7)) continue;
      let _0x1677fa = (_0x5aea61, _0x464505 = 0x0) =>
          new _0x30b369["Vector3"](_0x5aea61[0x0], _0x5aea61[0x1], _0x464505)["applyMatrix4"](
            _0x4d7a1e,
          ),
        _0x352de5 = _0x2c5d34["map"]((_0x4856e5) => _0x1677fa(_0x4856e5)),
        _0x498865 = F(
          [..._0x352de5, ..._0x2c5d34["map"]((_0x42b92b) => _0x1677fa(_0x42b92b, _0x6185c7))],
          _0x5f0caf,
        );
      if (
        _0x5a017a(_0x498865) &&
        _0x37497a(
          {
            polygon: _0x352de5["map"](_0x54b290),
            holes: _0x1d55f0["map"]((_0x28e537) =>
              _0x28e537["map"]((_0x193c0f) => _0x54b290(_0x1677fa(_0x193c0f))),
            ),
          },
          [_0x36145c, _0x2b5681, _0x58bdd4, _0x1b3ae0],
        ) > 0.01
      )
        return !0x0;
      continue;
    }
    let _0x112622 = _0x57f04c["definitions"][_0xe126f3["componentId"]];
    if (_0xe126f3["type"] !== "component" || !_0x112622?.["meshData"]?.["parts"]?.["length"])
      continue;
    let _0x238ba0 = _0x3369ca(_0xe126f3, _0x57f04c);
    for (let _0x31ea7f of _0x112622["meshData"]["parts"]) {
      if (
        !["acrylic", "marine-plywood"]["includes"](_0x31ea7f["material"]) &&
        !_0x31ea7f["productionBoard"]
      )
        continue;
      let _0x1051a0 = _0x31ea7f["positions"],
        _0x30dfaf = _0x31ea7f["indices"];
      if (!(!_0x1051a0?.["length"] || !_0x30dfaf?.["length"]))
        for (let _0x14b69a = 0x0; _0x14b69a < _0x30dfaf["length"]; _0x14b69a += 0x3) {
          let _0x6501b9 = _0x30dfaf["slice"](_0x14b69a, _0x14b69a + 0x3)["map"]((_0x814890) =>
              new _0x30b369["Vector3"](
                ..._0x1051a0["slice"](_0x814890 * 0x3, _0x814890 * 0x3 + 0x3),
              )["applyMatrix4"](_0x238ba0),
            ),
            _0x168118 = _0x6501b9[0x1]
              ["clone"]()
              ["sub"](_0x6501b9[0x0])
              ["cross"](_0x6501b9[0x2]["clone"]()["sub"](_0x6501b9[0x0]))
              ["normalize"]();
          if (
            !(
              Math["abs"](_0x168118["dot"](_0x5f0caf)) < 0.999 ||
              !_0x5a017a(F(_0x6501b9, _0x5f0caf))
            ) &&
            _0x37497a({ polygon: _0x6501b9["map"](_0x54b290), holes: [] }, [
              _0x36145c,
              _0x2b5681,
              _0x58bdd4,
              _0x1b3ae0,
            ]) > 0.01
          )
            return !0x0;
        }
    }
  }
  return !0x1;
}
export { ue as a, Se as b };
