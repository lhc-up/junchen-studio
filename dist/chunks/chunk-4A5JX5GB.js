import { a as _0x4122c2 } from "./chunk-XYOAIZ5Y.js";
import { e as _0x20e1cc } from "./chunk-TTIPQKQA.js";
import { m as _0x2b8310 } from "./chunk-XMH4N5LU.js";
import { a as _0x3e0c3e } from "./chunk-YKXVRXEW.js";
import {
  Db as _0x1a95dc,
  Eb as _0x43ca0f,
  Fb as _0x23740d,
  Gb as _0xe403c5,
  Ib as _0xafba4b,
  O as _0x3cca28,
  P as _0x17f5ae,
  gb as _0x17fb26,
  hb as _0x34c321,
  i as _0x509d43,
  ib as _0x432aea,
  ob as _0x4306d5,
  pb as _0x6af70a,
  qb as _0x18395b,
  sb as _0x38562c,
  u as _0x42f0c9,
  ua as _0x3c6438,
  ub as _0x181b2b,
  vb as _0x37d5e7,
  xb as _0x22d453,
  yb as _0x8e2176,
  zb as _0x1e2ded,
} from "./chunk-WOMNMX6Q.js";
import { a as _0x3f30d2 } from "./chunk-EFCIVH6J.js";
import {
  s as _0x17253c,
  t as _0x3b72d7,
  u as _0x16a8eb,
  w as _0x15febf,
} from "./chunk-GISH4TRA.js";
import { a as _0xc7bb00 } from "./chunk-FDZ32DBG.js";
import * as _0x18fd38 from "three";
import * as _0x3c31f2 from "three";
import * as _0x50f825 from "three";
var N = 0.0001,
  me = (_0x491661) => _0x491661?.["bounds"] || _0x491661?.["meshData"]?.["bounds"],
  Ue = (_0x2f1b3a) => [
    (_0x2f1b3a["min"][0x0] + _0x2f1b3a["max"][0x0]) / 0x2,
    (_0x2f1b3a["min"][0x1] + _0x2f1b3a["max"][0x1]) / 0x2,
  ],
  he = (_0x584a5e) => new _0x50f825["Vector3"]()["setComponent"](_0x584a5e, 0x1);
function Ye(_0x1681ef, _0x129109, _0x20f2a5, _0x53d412) {
  let _0x111176 = me(_0x129109),
    _0x190124 = new _0x50f825["Vector3"](..._0x1681ef["position"]),
    _0x5d6898 = new _0x50f825["Quaternion"](..._0x1681ef["quaternion"]),
    _0x5d696b = [];
  for (let _0xf26c5e of [_0x111176["min"][0x0], _0x111176["max"][0x0]])
    for (let _0x4b8d63 of [_0x111176["min"][0x1], _0x111176["max"][0x1]])
      for (let _0x4437b1 of [0x0, _0x1681ef["length"]])
        _0x5d696b["push"](
          new _0x50f825["Vector3"](_0xf26c5e, _0x4b8d63, _0x4437b1)
            ["applyQuaternion"](_0x5d6898)
            ["add"](_0x190124)
            ["sub"](_0x20f2a5)
            ["applyQuaternion"](_0x53d412),
        );
  return [0x0, 0x1, 0x2]["map"]((_0x355011) => [
    Math["min"](..._0x5d696b["map"]((_0x501cfc) => _0x501cfc["getComponent"](_0x355011))),
    Math["max"](..._0x5d696b["map"]((_0x17a6e4) => _0x17a6e4["getComponent"](_0x355011))),
  ]);
}
function Ke(_0x37344a, _0x92f40f) {
  let _0x5787e0 = new _0x50f825["Quaternion"](..._0x37344a["quaternion"]),
    _0x135811 = new Set();
  for (let _0x2b7520 = 0x0; _0x2b7520 < 0x3; _0x2b7520++) {
    let _0x15eab1 = he(_0x2b7520)["applyQuaternion"](_0x5787e0)["applyQuaternion"](_0x92f40f),
      _0x450a7e = [0x0, 0x1, 0x2]["find"](
        (_0x2713b6) => Math["abs"](_0x15eab1["getComponent"](_0x2713b6)) > 0.9999,
      );
    if (_0x450a7e === void 0x0 || _0x135811["has"](_0x450a7e)) return !0x1;
    _0x135811["add"](_0x450a7e);
  }
  return !0x0;
}
function st(_0x4647d2) {
  let _0x127d4d = [];
  for (let _0x123892 of _0x4647d2["sort"](
    (_0xe8c996, _0x420456) =>
      _0xe8c996["start"] - _0x420456["start"] || _0xe8c996["end"] - _0x420456["end"],
  )) {
    let _0x26bd24 = _0x127d4d["at"](-0x1);
    _0x26bd24 && _0x123892["start"] <= _0x26bd24["end"] + N
      ? ((_0x26bd24["end"] = Math["max"](_0x26bd24["end"], _0x123892["end"])),
        _0x26bd24["members"]["push"](..._0x123892["members"]))
      : _0x127d4d["push"]({ ..._0x123892, members: [..._0x123892["members"]] });
  }
  return _0x127d4d;
}
function Te(_0x4016db, _0x216da1, _0x2e8a8d, _0x48de06) {
  let _0x33099a = _0x50f825["MathUtils"]["clamp"](_0x4016db, _0x2e8a8d, _0x48de06),
    _0x1902d7 = null;
  for (let _0x1674ae of _0x216da1) {
    if (_0x33099a <= _0x1674ae["start"] + N || _0x33099a >= _0x1674ae["end"] - N) continue;
    let _0x306a4e = [_0x1674ae["start"], _0x1674ae["end"]]["filter"](
      (_0xf39ffd) => _0xf39ffd >= _0x2e8a8d - N && _0xf39ffd <= _0x48de06 + N,
    );
    if (!_0x306a4e["length"]) return null;
    ((_0x33099a = _0x306a4e["sort"](
      (_0x481f4b, _0x38addc) =>
        Math["abs"](_0x33099a - _0x481f4b) - Math["abs"](_0x33099a - _0x38addc),
    )[0x0]),
      (_0x1902d7 = _0x1674ae));
  }
  return { value: _0x33099a, blocked: _0x1902d7 };
}
function at(_0x10d817, _0x1be0c0, _0x4dada3, _0x4793aa, _0x3fd785, _0x16465f) {
  let _0x53992a = Te(_0x1be0c0, _0x4dada3, _0x4793aa, _0x3fd785),
    _0x4b9dcf = _0x50f825["MathUtils"]["clamp"](_0x10d817, _0x4793aa, _0x3fd785);
  if (!_0x53992a) return null;
  if (_0x4b9dcf > _0x53992a["value"] + N) {
    let _0x4ef726 = _0x4dada3["find"](
      (_0x5af43d) =>
        _0x5af43d["start"] >= _0x53992a["value"] - N &&
        _0x5af43d["start"] <= _0x4b9dcf + _0x16465f + N,
    );
    if (_0x4ef726) return { value: Math["min"](_0x4ef726["start"], _0x3fd785), blocked: _0x4ef726 };
  } else {
    if (_0x4b9dcf < _0x53992a["value"] - N) {
      let _0x353abb = [..._0x4dada3]
        ["reverse"]()
        ["find"](
          (_0x1304b7) =>
            _0x1304b7["end"] <= _0x53992a["value"] + N &&
            _0x1304b7["end"] >= _0x4b9dcf - _0x16465f - N,
        );
      if (_0x353abb) return { value: Math["max"](_0x353abb["end"], _0x4793aa), blocked: _0x353abb };
    }
  }
  let _0x2b4ea3 = Te(_0x4b9dcf, _0x4dada3, _0x4793aa, _0x3fd785);
  return _0x2b4ea3
    ? { value: _0x2b4ea3["value"], blocked: _0x2b4ea3["blocked"] || _0x53992a["blocked"] }
    : null;
}
function We(
  _0x1fa2d6,
  {
    source: _0x122575,
    target: _0x511025,
    sourceEnd: _0x40b908 = 0x0,
    requestedStation: _0x2028e1,
    previousStation: _0x475390 = null,
    excludeIds: _0x588f0e = [],
    tolerance: _0x355fea = 0x5,
  } = {},
) {
  let _0x27f0f8 = _0x1fa2d6["definitions"][_0x122575?.["componentId"]],
    _0x1f5c00 = _0x1fa2d6["definitions"][_0x511025?.["componentId"]];
  if (
    _0x27f0f8?.["kind"] !== "profile" ||
    _0x1f5c00?.["kind"] !== "profile" ||
    !Number["isFinite"](_0x122575?.["length"]) ||
    !Number["isFinite"](_0x511025?.["length"])
  )
    return null;
  let _0x648f70 = new _0x50f825["Vector3"](..._0x511025["position"]),
    _0x56e166 = new _0x50f825["Quaternion"](..._0x511025["quaternion"]),
    _0x1a4bf2 = _0x56e166["clone"]()["invert"](),
    _0x29b9f2 = new _0x50f825["Quaternion"](..._0x122575["quaternion"]),
    _0x3e2313 = me(_0x27f0f8),
    [_0x367417, _0x1d96c4] = Ue(_0x3e2313),
    _0x522246 = new _0x50f825["Vector3"](
      _0x367417,
      _0x1d96c4,
      _0x40b908 ? _0x122575["length"] : 0x0,
    )
      ["applyQuaternion"](_0x29b9f2)
      ["add"](new _0x50f825["Vector3"](..._0x122575["position"]))
      ["clone"]()
      ["sub"](_0x648f70)
      ["applyQuaternion"](_0x1a4bf2),
    _0x105449 = _0x522246["z"],
    _0x149b8c = Ye(_0x122575, _0x27f0f8, _0x648f70, _0x1a4bf2),
    _0x284f58 = _0x149b8c[0x2][0x0] - _0x105449,
    _0x546d83 = _0x149b8c[0x2][0x1] - _0x105449,
    _0x1af40e = -_0x284f58,
    _0x3e83f3 = _0x511025["length"] - _0x546d83;
  if (_0x1af40e > _0x3e83f3 + N) return null;
  let _0x1b423e = Number["isFinite"](_0x2028e1) ? _0x2028e1 : _0x105449,
    _0x1de006 = new Set([..._0x588f0e, _0x122575["id"], _0x511025["id"]]),
    _0x398cbf = [];
  for (let _0x3e0e45 of Ke(_0x122575, _0x1a4bf2) ? _0x1fa2d6["entities"] : []) {
    let _0x2686bb = _0x1fa2d6["definitions"][_0x3e0e45["componentId"]];
    if (
      _0x1de006["has"](_0x3e0e45["id"]) ||
      _0x3e0e45["hidden"] ||
      _0x2686bb?.["kind"] !== "profile" ||
      !Ke(_0x3e0e45, _0x1a4bf2)
    )
      continue;
    let _0x569ac2 = Ye(_0x3e0e45, _0x2686bb, _0x648f70, _0x1a4bf2);
    if (
      [0x0, 0x1]["some"](
        (_0x378fda) =>
          Math["min"](_0x149b8c[_0x378fda][0x1], _0x569ac2[_0x378fda][0x1]) -
            Math["max"](_0x149b8c[_0x378fda][0x0], _0x569ac2[_0x378fda][0x0]) <=
          N,
      )
    )
      continue;
    let _0x307ad2 = _0x569ac2[0x2][0x0] - _0x546d83,
      _0x39d27f = _0x569ac2[0x2][0x1] - _0x284f58;
    _0x307ad2 < _0x3e83f3 - N &&
      _0x39d27f > _0x1af40e + N &&
      _0x398cbf["push"]({ start: _0x307ad2, end: _0x39d27f, members: [{ id: _0x3e0e45["id"] }] });
  }
  let _0x2acc8d = st(_0x398cbf),
    _0x48c3ef =
      _0x475390 === null
        ? Te(_0x1b423e, _0x2acc8d, _0x1af40e, _0x3e83f3)
        : at(_0x1b423e, _0x475390, _0x2acc8d, _0x1af40e, _0x3e83f3, _0x355fea);
  if (!_0x48c3ef)
    return {
      valid: !0x1,
      sourceId: _0x122575["id"],
      targetId: _0x511025["id"],
      reason: "当前贴面轨道没有可放置位置",
      blocked: !0x0,
      alignmentKind: "invalid",
      forbidden: _0x2acc8d,
    };
  let _0x235839 = _0x48c3ef["value"],
    _0x519cff = null;
  if (!_0x48c3ef["blocked"])
    for (let _0x696a75 of _0x1fa2d6["entities"]) {
      let _0x5990a5 = _0x1fa2d6["definitions"][_0x696a75["componentId"]];
      if (!(
        _0x1de006["has"](_0x696a75["id"]) ||
        _0x696a75["hidden"] ||
        _0x5990a5?.["kind"] !== "profile"
      ))
        for (let _0x46c2bb of [0x0, 0x1]) {
          if (
            _0x42f0c9(_0x696a75, _0x5990a5, _0x511025, _0x1f5c00, _0x46c2bb, _0x355fea)?.[
              "state"
            ] !== "valid"
          )
            continue;
          let [_0x45f80d, _0x14901b] = Ue(me(_0x5990a5)),
            _0x1cb58a = new _0x50f825["Vector3"](
              _0x45f80d,
              _0x14901b,
              _0x46c2bb ? _0x696a75["length"] : 0x0,
            )
              ["applyQuaternion"](new _0x50f825["Quaternion"](..._0x696a75["quaternion"]))
              ["add"](new _0x50f825["Vector3"](..._0x696a75["position"]))
              ["sub"](_0x648f70)
              ["applyQuaternion"](_0x1a4bf2),
            _0x4de9e9 = _0x1cb58a["z"];
          Math["abs"](_0x4de9e9 - _0x235839) > _0x355fea + N ||
            _0x4de9e9 < _0x1af40e - N ||
            _0x4de9e9 > _0x3e83f3 + N ||
            _0x2acc8d["some"](
              (_0x453beb) => _0x4de9e9 > _0x453beb["start"] + N && _0x4de9e9 < _0x453beb["end"] - N,
            ) ||
            ((!_0x519cff ||
              Math["abs"](_0x4de9e9 - _0x235839) < Math["abs"](_0x519cff["station"] - _0x235839)) &&
              (_0x519cff = { id: _0x696a75["id"], end: _0x46c2bb, station: _0x4de9e9 }));
        }
    }
  let _0x52b5b4 = _0x519cff?.["station"] ?? _0x235839,
    _0x573e50 = new _0x50f825["Vector3"](..._0x122575["position"])["add"](
      he(0x2)
        ["applyQuaternion"](_0x56e166)
        ["multiplyScalar"](_0x52b5b4 - _0x105449),
    ),
    _0x83836e = new _0x50f825["Vector3"](_0x522246["x"], _0x522246["y"], 0x0),
    _0x1e41e6 = (_0x22a66d) =>
      _0x83836e["clone"]()["setZ"](_0x22a66d)["applyQuaternion"](_0x56e166)["add"](_0x648f70),
    _0x19c6a1 = _0x52b5b4 + _0x284f58,
    _0x30acce = _0x52b5b4 + _0x546d83,
    _0x186258 =
      _0x48c3ef["blocked"] &&
      _0x1fa2d6["entities"]["find"](
        (_0x18926f) => _0x18926f["id"] === _0x48c3ef["blocked"]["members"][0x0]?.["id"],
      ),
    _0x4da4cb = _0x186258 && _0x1fa2d6["definitions"][_0x186258["componentId"]],
    _0x2e2969 = null,
    _0x3c4afb = null;
  if (_0x186258 && _0x4da4cb) {
    let _0x512639 = _0x1e41e6(_0x52b5b4),
      _0x44bd77 = (_0x5bd390) =>
        new _0x50f825["Vector3"](0x0, 0x0, _0x5bd390 ? _0x186258["length"] : 0x0)
          ["applyQuaternion"](new _0x50f825["Quaternion"](..._0x186258["quaternion"]))
          ["add"](new _0x50f825["Vector3"](..._0x186258["position"])),
      _0x593545 = me(_0x1f5c00),
      _0x58bd34 = (_0x8eb058) => {
        let _0x501de8 = _0x44bd77(_0x8eb058)["sub"](_0x648f70)["applyQuaternion"](_0x1a4bf2),
          _0x5b5a70 = new _0x50f825["Quaternion"](..._0x186258["quaternion"]),
          _0x4167ae = he(0x2)
            ["multiplyScalar"](_0x8eb058 ? 0x1 : -0x1)
            ["applyQuaternion"](_0x5b5a70)
            ["applyQuaternion"](_0x1a4bf2);
        if (_0x501de8["z"] < -N || _0x501de8["z"] > _0x511025["length"] + N) return !0x1;
        for (let _0x8d0844 of [0x0, 0x1])
          for (let _0x4f9cfb of [-0x1, 0x1]) {
            let _0x5edc01 = 0x1 - _0x8d0844,
              _0x23ceb5 =
                _0x4f9cfb > 0x0 ? _0x593545["max"][_0x8d0844] : _0x593545["min"][_0x8d0844];
            if (
              Math["abs"](_0x501de8["getComponent"](_0x8d0844) - _0x23ceb5) <= N &&
              _0x501de8["getComponent"](_0x5edc01) >= _0x593545["min"][_0x5edc01] - N &&
              _0x501de8["getComponent"](_0x5edc01) <= _0x593545["max"][_0x5edc01] + N &&
              _0x4167ae["dot"](he(_0x8d0844)["multiplyScalar"](_0x4f9cfb)) < -0.9999
            )
              return !0x0;
          }
        return !0x1;
      },
      _0x24b9d8 = [0x0, 0x1]["filter"](
        (_0x2b50d2) =>
          _0x42f0c9(_0x186258, _0x4da4cb, _0x511025, _0x1f5c00, _0x2b50d2, _0x355fea)?.["state"] ===
            "valid" || _0x58bd34(_0x2b50d2),
      );
    _0x24b9d8["length"]
      ? (_0x2e2969 = _0x24b9d8["sort"](
          (_0xc5fd41, _0x27e665) =>
            _0x44bd77(_0xc5fd41)["distanceToSquared"](_0x512639) -
            _0x44bd77(_0x27e665)["distanceToSquared"](_0x512639),
        )[0x0])
      : (_0x3c4afb = _0x50f825["MathUtils"]["clamp"](
          _0x512639["clone"]()
            ["sub"](new _0x50f825["Vector3"](..._0x186258["position"]))
            ["dot"](
              new _0x50f825["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
                new _0x50f825["Quaternion"](..._0x186258["quaternion"]),
              ),
            ),
          0x0,
          _0x186258["length"],
        ));
  }
  return {
    sourceId: _0x122575["id"],
    targetId: _0x511025["id"],
    position: _0x573e50,
    station: _0x52b5b4,
    footprint: { start: _0x19c6a1, end: _0x30acce, lo: _0x284f58, hi: _0x546d83 },
    midpoint: Math["abs"](_0x52b5b4 - _0x511025["length"] / 0x2) < N,
    alignmentKind: _0x48c3ef["blocked"] ? "blocked" : _0x519cff ? "aligned" : null,
    neighborId: _0x48c3ef["blocked"]?.["members"][0x0]?.["id"] || _0x519cff?.["id"] || null,
    neighborEnd: _0x519cff?.["end"] ?? _0x2e2969,
    neighborStation: _0x3c4afb,
    blocked: !!_0x48c3ef["blocked"],
    stopStation: _0x48c3ef["blocked"] ? _0x52b5b4 : null,
    reason: _0x48c3ef["blocked"] ? "已顶住邻杆" : _0x519cff ? "与邻杆端面对齐" : null,
    distances: [
      { value: _0x19c6a1, a: _0x1e41e6(0x0), b: _0x1e41e6(_0x19c6a1) },
      {
        value: _0x511025["length"] - _0x30acce,
        a: _0x1e41e6(_0x30acce),
        b: _0x1e41e6(_0x511025["length"]),
      },
    ],
    forbidden: _0x2acc8d,
  };
}
var be = (_0x11323c) => new _0x3c31f2["Vector3"]()["setComponent"](_0x11323c, 0x1),
  Re = (_0x5ddacc) => _0x5ddacc["bounds"] || _0x5ddacc["meshData"]?.["bounds"],
  _e = (_0x503f7d) =>
    new _0x3c31f2["Vector3"](
      (_0x503f7d["min"][0x0] + _0x503f7d["max"][0x0]) / 0x2,
      (_0x503f7d["min"][0x1] + _0x503f7d["max"][0x1]) / 0x2,
      0x0,
    ),
  xe = (_0x52291a, _0x424f3b) => _0x52291a + ":" + _0x424f3b,
  dt = (_0x3da150, _0x4b2209, _0x231df2) =>
    _0x3da150["clone"]()["sub"](_0x4b2209)["applyQuaternion"](_0x231df2);
function ct(_0x5b43c7, _0x5d2f1c, _0x24095d, _0x490bca) {
  let _0x537fbc = Re(_0x5d2f1c),
    _0x393600 = new _0x3c31f2["Quaternion"](..._0x5b43c7["quaternion"]),
    _0x54cf87 = _e(_0x537fbc),
    _0xe19b76 = [];
  for (let _0x26b2b7 of [_0x537fbc["min"][0x0], _0x537fbc["max"][0x0]])
    for (let _0x2b1918 of [_0x537fbc["min"][0x1], _0x537fbc["max"][0x1]])
      _0xe19b76["push"](
        new _0x3c31f2["Vector3"](_0x26b2b7 - _0x54cf87["x"], _0x2b1918 - _0x54cf87["y"], 0x0)
          ["applyQuaternion"](_0x393600)
          ["applyQuaternion"](_0x490bca),
      );
  let _0x4dd36f = (_0x343b2c) =>
      Math["min"](..._0xe19b76["map"]((_0x44f92a) => _0x44f92a["getComponent"](_0x343b2c))),
    _0x180eab = (_0x4f789b) =>
      Math["max"](..._0xe19b76["map"]((_0x5c2603) => _0x5c2603["getComponent"](_0x4f789b)));
  return {
    sourceWorld: new _0x3c31f2["Vector3"](..._0x5b43c7["position"])["add"](
      new _0x3c31f2["Vector3"](
        _0x54cf87["x"],
        _0x54cf87["y"],
        _0x24095d ? _0x5b43c7["length"] : 0x0,
      )["applyQuaternion"](_0x393600),
    ),
    lo: _0x4dd36f,
    hi: _0x180eab,
    sourceCenter: _0x54cf87,
  };
}
function Le(_0x20cee2, _0x3c165d, _0x5e281d, _0x156d22, _0x4fee9f, _0x14c985) {
  let _0x4e7aa8 = 0x1 - _0x156d22,
    _0x2d285d = _0x509d43(_0x5e281d)[xe(_0x156d22, _0x4fee9f)] || [],
    _0x321bec = new _0x3c31f2["Quaternion"](..._0x20cee2["quaternion"]),
    _0x329502 = be(0x2)["applyQuaternion"](_0x14c985["clone"]()["invert"]()),
    _0x27877f = _0x329502["applyQuaternion"](_0x321bec["clone"]()["invert"]()),
    _0x4f4420 =
      Math["abs"](_0x27877f["x"]) > 0.9999
        ? 0x0
        : Math["abs"](_0x27877f["y"]) > 0.9999
          ? 0x1
          : null;
  if (_0x4f4420 === null)
    return _0x2d285d["length"] ? [] : [{ value: null, slotIndex: -0x1, sourceSlotIndex: -0x1 }];
  let _0x49440a =
    _0x509d43(_0x3c165d)[xe(_0x4f4420, Math["sign"](_0x27877f["getComponent"](_0x4f4420)))] || [];
  if (!_0x2d285d["length"] || !_0x49440a["length"])
    return [{ value: null, slotIndex: -0x1, sourceSlotIndex: -0x1 }];
  let _0x27014e = _e(Re(_0x3c165d));
  return _0x2d285d["flatMap"]((_0x21e69d, _0x348ff4) =>
    _0x49440a["map"]((_0x543308, _0x33266a) => {
      let _0x331f79 = be(0x1 - _0x4f4420)
        ["multiplyScalar"](_0x543308["center"] - _0x27014e["getComponent"](0x1 - _0x4f4420))
        ["applyQuaternion"](_0x321bec)
        ["applyQuaternion"](_0x14c985)
        ["getComponent"](_0x4e7aa8);
      return {
        value: _0x21e69d["center"] - _0x331f79,
        slotIndex: _0x348ff4,
        sourceSlotIndex: _0x33266a,
      };
    }),
  );
}
function Xe(
  _0x33b69b,
  _0x2a71b7,
  _0x2a1047,
  _0x12cd6f,
  _0x475c98,
  _0xbb3f2f,
  _0x18e9a8,
  _0x4abd19,
  _0x1e2b0c,
  _0x541162,
  {
    tolerance: _0x5c0229,
    pin: _0x51eabc,
    axisLock: _0x3a2ee8,
    axisBaseDelta: _0x1a7cf4,
    midpoint: _0x11aaba,
    grab: _0x2e997b,
    reference: _0x2834f9,
    excluded: _0x78df86,
    faceSlide: _0x2375ba,
  },
) {
  let _0x4f7fc5 = new _0x3c31f2["Quaternion"](..._0x2a71b7["quaternion"]),
    _0x5904de = new _0x3c31f2["Quaternion"](..._0x12cd6f["quaternion"]),
    _0x4b8422 = _0x5904de["clone"]()["invert"](),
    _0xaaba49 = new _0x3c31f2["Vector3"](..._0x12cd6f["position"]),
    _0x28d7bd = be(_0x18e9a8)["multiplyScalar"](_0x4abd19)["applyQuaternion"](_0x5904de);
  if (
    be(0x2)
      ["multiplyScalar"](_0xbb3f2f ? 0x1 : -0x1)
      ["applyQuaternion"](_0x4f7fc5)
      ["dot"](_0x28d7bd) > -0.9999
  )
    return null;
  let _0x4d0e85 = Re(_0x475c98),
    _0x4674f6 = ct(_0x2a71b7, _0x2a1047, _0xbb3f2f, _0x4b8422),
    _0x271894 = dt(_0x4674f6["sourceWorld"]["clone"]()["add"](_0x541162), _0xaaba49, _0x4b8422),
    _0x3b3ec8 = _0x271894["clone"](),
    _0x3f8fb2 = !!_0x51eabc;
  if (_0x18e9a8 === 0x2) {
    _0x3b3ec8["z"] = _0x4abd19 > 0x0 ? _0x12cd6f["length"] : 0x0;
    for (let _0x242098 of [0x0, 0x1]) {
      if (
        _0x4674f6["hi"](_0x242098) - _0x4674f6["lo"](_0x242098) >
        _0x4d0e85["max"][_0x242098] - _0x4d0e85["min"][_0x242098] + 0.00001
      )
        return null;
      _0x3b3ec8["setComponent"](
        _0x242098,
        (_0x4d0e85["min"][_0x242098] +
          _0x4d0e85["max"][_0x242098] -
          _0x4674f6["lo"](_0x242098) -
          _0x4674f6["hi"](_0x242098)) /
          0x2,
      );
    }
  } else {
    let _0x14c412 = 0x1 - _0x18e9a8,
      _0x2fd7d6 = -_0x4674f6["lo"](0x2),
      _0x252085 = _0x12cd6f["length"] - _0x4674f6["hi"](0x2);
    if (
      _0x2fd7d6 > _0x252085 + 0.00001 ||
      _0x4674f6["hi"](_0x14c412) - _0x4674f6["lo"](_0x14c412) >
        _0x4d0e85["max"][_0x14c412] - _0x4d0e85["min"][_0x14c412] + 0.00001
    )
      return null;
    _0x3b3ec8["setComponent"](
      _0x18e9a8,
      _0x4abd19 > 0x0 ? _0x4d0e85["max"][_0x18e9a8] : _0x4d0e85["min"][_0x18e9a8],
    );
    let _0xa869bf =
      _0x1e2b0c["value"] ??
      (_0x4d0e85["min"][_0x14c412] +
        _0x4d0e85["max"][_0x14c412] -
        _0x4674f6["lo"](_0x14c412) -
        _0x4674f6["hi"](_0x14c412)) /
        0x2;
    if (
      _0xa869bf + _0x4674f6["lo"](_0x14c412) < _0x4d0e85["min"][_0x14c412] - 0.00001 ||
      _0xa869bf + _0x4674f6["hi"](_0x14c412) > _0x4d0e85["max"][_0x14c412] + 0.00001
    )
      return null;
    (_0x3b3ec8["setComponent"](_0x14c412, _0xa869bf),
      (_0x3b3ec8["z"] = _0x3c31f2["MathUtils"]["clamp"](_0x271894["z"], _0x2fd7d6, _0x252085)));
    let _0x58a1ed =
      _0x2834f9?.["kind"] === "profile-midpoint" &&
      _0x2834f9["id"] === _0x12cd6f["id"] &&
      _0x2834f9["faceAxis"] === _0x18e9a8 &&
      _0x2834f9["faceSign"] === _0x4abd19;
    _0x11aaba &&
      (Math["abs"](_0x271894["z"] - _0x12cd6f["length"] / 0x2) <= _0x5c0229 || _0x58a1ed) &&
      _0x12cd6f["length"] / 0x2 >= _0x2fd7d6 &&
      _0x12cd6f["length"] / 0x2 <= _0x252085 &&
      (_0x3b3ec8["z"] = _0x12cd6f["length"] / 0x2);
  }
  let _0x28ff2d = _0x3b3ec8["clone"]()["applyQuaternion"](_0x5904de)["add"](_0xaaba49),
    _0x5cd881 = _0x28ff2d["clone"]()["sub"](_0x4674f6["sourceWorld"]),
    _0x42b77c = _0x3b3ec8["clone"]()["sub"](_0x271894);
  if (_0x3a2ee8) {
    let _0x58ce63 = new _0x3c31f2["Vector3"](..._0x3a2ee8)["normalize"](),
      _0x105971 = _0x5cd881["clone"]()["sub"](_0x1a7cf4);
    if (
      _0x58ce63["lengthSq"]() < 0.99 ||
      _0x105971["addScaledVector"](_0x58ce63, -_0x105971["dot"](_0x58ce63))["length"]() > 0.0001
    )
      return null;
  }
  let _0x31e9f7 = _0x2e997b
    ? _0x2e997b["clone"]()["add"](_0x541162)["distanceTo"](_0x28ff2d)
    : 0x1 / 0x0;
  if (
    (!_0x3f8fb2 && Math["abs"](_0x42b77c["getComponent"](_0x18e9a8)) > _0x5c0229 + 0.000001) ||
    (!_0x3f8fb2 &&
      _0x42b77c["length"]() > _0x5c0229 + 0.000001 &&
      !(_0x2834f9?.["id"] === _0x12cd6f["id"] && _0x31e9f7 <= _0x5c0229 + 0.000001))
  )
    return null;
  let _0xabd47 =
    _0x18e9a8 !== 0x2 && _0x2375ba
      ? We(_0x33b69b, {
          source: {
            ..._0x2a71b7,
            position: new _0x3c31f2["Vector3"](..._0x2a71b7["position"])
              ["add"](_0x5cd881)
              ["toArray"](),
          },
          target: _0x12cd6f,
          sourceEnd: _0xbb3f2f,
          requestedStation: _0x3b3ec8["z"],
          previousStation: _0x51eabc?.["station"] ?? null,
          excludeIds: [..._0x78df86],
          tolerance: _0x5c0229,
        })
      : null;
  if (_0xabd47?.["valid"] === !0x1)
    return {
      delta: new _0x3c31f2["Vector3"](),
      pin: _0x51eabc || {
        targetId: _0x12cd6f["id"],
        faceAxis: _0x18e9a8,
        sign: _0x4abd19,
        sourceEnd: _0xbb3f2f,
        slotIndex: _0x1e2b0c["slotIndex"],
        sourceSlotIndex: _0x1e2b0c["sourceSlotIndex"],
        station: _0x3b3ec8["z"],
      },
      snapPoint: _0x4674f6["sourceWorld"],
      feedback: _0xabd47,
      blocked: !0x0,
      preventCommit: !0x0,
      reason: _0xabd47["reason"],
      kind: "invalid",
      targetId: _0x12cd6f["id"],
      score: 0x0,
      sourceEnd: _0xbb3f2f,
    };
  if (
    (_0xabd47 &&
      ((_0x5cd881 = _0xabd47["position"]
        ["clone"]()
        ["sub"](new _0x3c31f2["Vector3"](..._0x2a71b7["position"]))),
      (_0x28ff2d = _0x4674f6["sourceWorld"]["clone"]()["add"](_0x5cd881))),
    _0x3a2ee8)
  ) {
    let _0x40c9b0 = new _0x3c31f2["Vector3"](..._0x3a2ee8)["normalize"](),
      _0x1f40d7 = _0x5cd881["clone"]()["sub"](_0x1a7cf4);
    if (_0x1f40d7["addScaledVector"](_0x40c9b0, -_0x1f40d7["dot"](_0x40c9b0))["length"]() > 0.0001)
      return null;
  }
  let _0x2b3149 = {
      targetId: _0x12cd6f["id"],
      faceAxis: _0x18e9a8,
      sign: _0x4abd19,
      sourceEnd: _0xbb3f2f,
      slotIndex: _0x1e2b0c["slotIndex"],
      sourceSlotIndex: _0x1e2b0c["sourceSlotIndex"],
      station: _0xabd47?.["station"] ?? _0x3b3ec8["z"],
    },
    _0xacb3b3 =
      _0xabd47?.["midpoint"] ||
      (_0x18e9a8 !== 0x2 && Math["abs"](_0x3b3ec8["z"] - _0x12cd6f["length"] / 0x2) < 0.00001);
  return {
    delta: _0x5cd881,
    pin: _0x2b3149,
    snapPoint: _0x28ff2d,
    feedback: _0xabd47,
    blocked: !!_0xabd47?.["blocked"],
    neighborId: _0xabd47?.["neighborId"],
    reason:
      _0xabd47?.["reason"] ||
      (_0xacb3b3
        ? "型材中点\x20" +
          Number((_0x12cd6f["length"] / 0x2)["toFixed"](0x2)) +
          "\x20mm\x20·\x20中点吸附"
        : _0x18e9a8 === 0x2
          ? "端面对齐"
          : _0x1e2b0c["slotIndex"] >= 0x0
            ? "槽中心贴合"
            : "型材面贴合"),
    kind: _0xabd47?.["blocked"]
      ? "blocked"
      : _0xabd47?.["alignmentKind"] === "aligned"
        ? "aligned"
        : _0xacb3b3
          ? "midpoint"
          : "face",
    targetId: _0x12cd6f["id"],
    score:
      Math["min"](_0x42b77c["length"](), _0x31e9f7) +
      Math["abs"](_0x42b77c["getComponent"](_0x18e9a8)),
    sourceEnd: _0xbb3f2f,
  };
}
function Je(
  _0x54d095,
  _0x4dfee7,
  _0x3b7eb0,
  {
    excludeIds: _0xff25b = [],
    tolerance: _0x41f7bb = 0x5,
    axisLock: _0x1f0e02 = null,
    axisBaseDelta: _0xda7184 = new _0x3c31f2["Vector3"](),
    pin: _0x241685 = null,
    faceSlide: _0x5919ad = !0x1,
    midpoint: _0xc6dfac = !0x0,
    grab: _0x24dcb3 = null,
    reference: _0x3b52bc = null,
    previousCoplanarTargetId: _0x31c53b = null,
  } = {},
) {
  let _0x4e2ea0 = _0x1f0e02 ? new _0x3c31f2["Vector3"](..._0x1f0e02)["normalize"]() : null,
    _0xe57206 =
      _0x4e2ea0?.["lengthSq"]() > 0.99
        ? _0xda7184["clone"]()["add"](
            _0x4e2ea0["multiplyScalar"](_0x3b7eb0["clone"]()["sub"](_0xda7184)["dot"](_0x4e2ea0)),
          )
        : _0x3b7eb0["clone"](),
    _0x4366f6 = _0x54d095["definitions"][_0x4dfee7?.["componentId"]],
    _0x48fb11 = {
      delta: _0xe57206,
      pin: null,
      snapPoint: null,
      reason: null,
      kind: null,
      targetId: null,
      conflict: !!(_0x241685 && _0x1f0e02),
    };
  if (
    _0x4366f6?.["kind"] !== "profile" ||
    !Number["isFinite"](_0x4dfee7["length"]) ||
    !Number["isFinite"](_0x41f7bb) ||
    _0x41f7bb <= 0x0
  )
    return _0x48fb11;
  let _0x3c112a = new Set([..._0xff25b, _0x4dfee7["id"]]),
    _0x19e195 = [],
    _0x183aa7 = [];
  for (let _0x5b4eeb of _0x54d095["entities"]) {
    let _0x536847 = _0x54d095["definitions"][_0x5b4eeb["componentId"]];
    if (
      _0x3c112a["has"](_0x5b4eeb["id"]) ||
      _0x5b4eeb["hidden"] ||
      _0x536847?.["kind"] !== "profile" ||
      !Number["isFinite"](_0x5b4eeb["length"]) ||
      (_0x241685 && _0x5b4eeb["id"] !== _0x241685["targetId"])
    )
      continue;
    let _0x4385a4 = new _0x3c31f2["Quaternion"](..._0x5b4eeb["quaternion"])["invert"](),
      _0x9c39cb = _0x509d43(_0x536847);
    for (let _0x56b2bb of [0x0, 0x1])
      for (let _0x2da77f of [0x0, 0x1, 0x2])
        for (let _0x2b6e29 of [-0x1, 0x1]) {
          if (
            (_0x241685 &&
              (_0x56b2bb !== _0x241685["sourceEnd"] ||
                _0x2da77f !== _0x241685["faceAxis"] ||
                _0x2b6e29 !== _0x241685["sign"])) ||
            (_0x2da77f !== 0x2 && !_0x9c39cb["planes"][xe(_0x2da77f, _0x2b6e29)])
          )
            continue;
          let _0x16f887 =
            _0x2da77f === 0x2
              ? [{ value: null, slotIndex: -0x1, sourceSlotIndex: -0x1 }]
              : Le(_0x4dfee7, _0x4366f6, _0x536847, _0x2da77f, _0x2b6e29, _0x4385a4);
          for (let _0x1811af of _0x16f887) {
            if (
              _0x241685 &&
              (_0x1811af["slotIndex"] !== _0x241685["slotIndex"] ||
                _0x1811af["sourceSlotIndex"] !== _0x241685["sourceSlotIndex"])
            )
              continue;
            let _0x550496 = Xe(
              _0x54d095,
              _0x4dfee7,
              _0x4366f6,
              _0x5b4eeb,
              _0x536847,
              _0x56b2bb,
              _0x2da77f,
              _0x2b6e29,
              _0x1811af,
              _0x3b7eb0,
              {
                tolerance: _0x41f7bb,
                pin: _0x241685,
                axisLock: _0x1f0e02,
                axisBaseDelta: _0xda7184,
                midpoint: _0xc6dfac,
                grab: _0x24dcb3,
                reference: _0x3b52bc,
                excluded: _0x3c112a,
                faceSlide: _0x5919ad,
              },
            );
            _0x550496 && (_0x550496["preventCommit"] ? _0x183aa7 : _0x19e195)["push"](_0x550496);
          }
        }
  }
  if (!_0x19e195["length"]) return _0x183aa7[0x0] || _0x194fc7(_0x48fb11);
  _0x19e195["sort"](
    (_0x5bf65e, _0x313fd8) =>
      _0x5bf65e["score"] - _0x313fd8["score"] ||
      _0x5bf65e["targetId"]["localeCompare"](_0x313fd8["targetId"]) ||
      _0x5bf65e["sourceEnd"] - _0x313fd8["sourceEnd"],
  );
  let _0x4c50fc = _0x19e195[0x0];
  return (_0x5919ad || (_0x4c50fc["pin"] = null), _0x194fc7(_0x4c50fc));
  function _0x194fc7(_0x36da3d) {
    if (_0x36da3d["preventCommit"] || _0x36da3d["blocked"] || _0x3b52bc?.["kind"] === "numeric")
      return _0x36da3d;
    let _0x38d20a = {
        ..._0x4dfee7,
        position: new _0x3c31f2["Vector3"](..._0x4dfee7["position"])
          ["add"](_0x36da3d["delta"])
          ["toArray"](),
      },
      _0x2a151e =
        _0x36da3d["pin"] &&
        _0x54d095["entities"]["find"](
          (_0x5568f4) => _0x5568f4["id"] === _0x36da3d["pin"]["targetId"],
        ),
      _0x1a821e = _0x2a151e
        ? new _0x3c31f2["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
            new _0x3c31f2["Quaternion"](..._0x2a151e["quaternion"]),
          )
        : null,
      _0x1e4dcd = _0x3e0c3e(_0x54d095, {
        source: _0x38d20a,
        axis: _0x1f0e02 ? new _0x3c31f2["Vector3"](..._0x1f0e02) : _0x1a821e,
        referenceId: _0x3b52bc?.["id"],
        referencePoint: _0x3b52bc?.["point"],
        linkSeedId: _0x4dfee7["id"],
        previousTargetId: _0x31c53b,
        excludeIds: [..._0x3c112a, ...(_0x2a151e ? [_0x2a151e["id"]] : [])],
        tolerance: _0x41f7bb,
      });
    if (!_0x1e4dcd) return _0x36da3d;
    if (_0x1e4dcd["delta"]["lengthSq"]() < 1e-10)
      return {
        ..._0x36da3d,
        feedback: _0x1e4dcd,
        reason: "端面齐平",
        kind: "coplanar",
        snapPoint: _0x1e4dcd["activePoint"],
      };
    let _0x5a5dfe = _0x36da3d["delta"]["clone"]()["add"](_0x1e4dcd["delta"]);
    if (_0x36da3d["pin"]) {
      let _0xf4fa36 = _0x54d095["definitions"][_0x2a151e["componentId"]],
        _0x160ca7 = new _0x3c31f2["Quaternion"](..._0x2a151e["quaternion"])["invert"](),
        _0x1ad84b = Le(
          _0x4dfee7,
          _0x4366f6,
          _0xf4fa36,
          _0x36da3d["pin"]["faceAxis"],
          _0x36da3d["pin"]["sign"],
          _0x160ca7,
        )["find"](
          (_0x128f27) =>
            _0x128f27["slotIndex"] === _0x36da3d["pin"]["slotIndex"] &&
            _0x128f27["sourceSlotIndex"] === _0x36da3d["pin"]["sourceSlotIndex"],
        );
      if (!_0x1ad84b) return _0x36da3d;
      let _0x2d4941 = Xe(
        _0x54d095,
        _0x4dfee7,
        _0x4366f6,
        _0x2a151e,
        _0xf4fa36,
        _0x36da3d["pin"]["sourceEnd"],
        _0x36da3d["pin"]["faceAxis"],
        _0x36da3d["pin"]["sign"],
        _0x1ad84b,
        _0x5a5dfe,
        {
          tolerance: _0x41f7bb,
          pin: _0x36da3d["pin"],
          axisLock: _0x1f0e02,
          axisBaseDelta: _0xda7184,
          midpoint: !0x1,
          grab: _0x24dcb3,
          reference: _0x3b52bc,
          excluded: _0x3c112a,
          faceSlide: _0x5919ad,
        },
      );
      return !_0x2d4941 ||
        _0x2d4941["preventCommit"] ||
        _0x2d4941["delta"]["distanceTo"](_0x5a5dfe) > 0.0001
        ? _0x36da3d
        : {
            ..._0x2d4941,
            feedback: _0x1e4dcd,
            reason: "端面齐平",
            kind: "coplanar",
            snapPoint: _0x1e4dcd["activePoint"],
          };
    }
    return {
      ..._0x36da3d,
      delta: _0x5a5dfe,
      feedback: _0x1e4dcd,
      reason: "端面齐平",
      kind: "coplanar",
      snapPoint: _0x1e4dcd["activePoint"],
    };
  }
}
import * as _0x137bc0 from "three";
var lt = Object["freeze"]({
    origin: 0x2,
    vertex: 0x0,
    intersection: 0x1,
    "profile-midpoint": 0x1,
    midpoint: 0x2,
    endpoint: 0x2,
    section: 0x2,
    edge: 0x3,
    face: 0x4,
    axis: 0x5,
    grid: 0x6,
    plane: 0x7,
  }),
  Ze = [
    { vector: [0x1, 0x0, 0x0], label: "红轴", color: "#d53a34" },
    { vector: [0x0, 0x1, 0x0], label: "绿轴", color: "#26934a" },
    { vector: [0x0, 0x0, 0x1], label: "蓝轴", color: "#315ee8" },
  ];
function tt(_0x586bb5) {
  if (_0x586bb5["lengthSq"]() < 1e-10) return 0x24394a;
  let _0x376b18 = _0x586bb5["clone"]()["normalize"]();
  for (let _0x150759 = 0x0; _0x150759 < 0x3; _0x150759++)
    if (Math["abs"](Math["abs"](_0x376b18["getComponent"](_0x150759)) - 0x1) < 0.0001)
      return [0xd53a34, 0x26934a, 0x315ee8][_0x150759];
  return 0x24394a;
}
var et = class {
  constructor(_0x1598da) {
    ((this["view"] = _0x1598da),
      (this["points"] = []),
      (this["locked"] = null),
      (this["last"] = null));
  }
  ["rebuild"](_0x336d6a) {
    this["points"] = _0x336d6a["map"]((_0x175eb9) => ({
      ..._0x175eb9,
      point: _0x175eb9["point"]["clone"](),
      kind: _0x175eb9["kind"] || this["kind"](_0x175eb9["label"]),
    }));
  }
  ["kind"](_0x33312a = "") {
    return _0x33312a["includes"]("断面")
      ? "section"
      : _0x33312a["includes"]("中点")
        ? "midpoint"
        : _0x33312a["includes"]("端点")
          ? "endpoint"
          : (_0x33312a["includes"]("角点") || _0x33312a["includes"]("基准点"), "vertex");
  }
  ["lock"](_0x510d5e) {
    this["locked"] = _0x510d5e ? new _0x137bc0["Vector3"](..._0x510d5e)["normalize"]() : null;
  }
  ["clearLock"]() {
    this["locked"] = null;
  }
  ["resolve"](
    _0x4948db,
    _0x22ab2a,
    {
      base: _0x4d654b = null,
      axis: _0x3cd2f3 = null,
      exclude: _0x6979bb = [],
      snap: _0x5683f0 = !0x0,
      preferFace: _0x2ef441 = !0x1,
      plane: _0x3ecbd0 = null,
      fallbackPlane: _0x501dc7 = !0x1,
      noAutoAxis: _0x19c5ad = !0x1,
      softAxis: _0x14ae49 = null,
      pointerAxis: _0x745d6c = !0x1,
    } = {},
  ) {
    let _0x3462cf = this["view"],
      _0x256290 = _0x3462cf["hit"](_0x4948db, _0x22ab2a, _0x6979bb),
      _0x2485aa = _0x3cd2f3
        ? new _0x137bc0["Vector3"](..._0x3cd2f3)["normalize"]()
        : this["locked"]?.["clone"](),
      _0x30758d = null;
    if (_0x3ecbd0 && _0x2485aa && !_0x501dc7) {
      if (
        (_0x2485aa["addScaledVector"](_0x3ecbd0["normal"], -_0x2485aa["dot"](_0x3ecbd0["normal"])),
        _0x2485aa["lengthSq"]() < 1e-12)
      )
        return this["remember"]({
          point: _0x4d654b?.["clone"]() || _0x3ecbd0["coplanarPoint"](new _0x137bc0["Vector3"]()),
          kind: "plane",
          invalidConstraint: !0x0,
          label: "锁定轴垂直于绘图平面，请解除或选择平面内方向",
        });
      _0x2485aa["normalize"]();
    }
    if (_0x5683f0) {
      let _0x4de7dc = [];
      for (let _0x59c946 of [
        ...this["points"],
        ...this["guideCandidates"](_0x4948db, _0x22ab2a, _0x501dc7 ? null : _0x3ecbd0, _0x6979bb),
        {
          point: new _0x137bc0["Vector3"](),
          kind: "origin",
          label: "原点\x20XYZ\x20(0,\x200,\x200)",
        },
      ]) {
        if (
          (_0x3462cf["app"]["editingBoardId"] &&
            _0x59c946["id"] !== _0x3462cf["app"]["editingBoardId"]) ||
          _0x6979bb["includes"](_0x59c946["id"]) ||
          (_0x3ecbd0 &&
            !_0x501dc7 &&
            Math["abs"](_0x3ecbd0["distanceToPoint"](_0x59c946["point"])) > 0.00001) ||
          (_0x59c946["kind"] === "origin" &&
            _0x4de7dc["some"]((_0xc2d2ee) => _0xc2d2ee["point"]["lengthSq"]() < 1e-12))
        )
          continue;
        let _0x2b7962 = _0x3462cf["project"](_0x59c946["point"]);
        if (_0x2b7962["z"] < -0x1 || _0x2b7962["z"] > 0x1) continue;
        let _0x30a7f0 = Math["hypot"](_0x2b7962["x"] - _0x4948db, _0x2b7962["y"] - _0x22ab2a);
        if (!(_0x30a7f0 > 0x12)) {
          if (_0x59c946["kind"] === "profile-midpoint") {
            if (!_0x256290 || _0x256290["object"]["userData"]["entityId"] !== _0x59c946["id"])
              continue;
            let _0x11933e = _0x3462cf["ray"]["ray"]["intersectPlane"](
              new _0x137bc0["Plane"]()["setFromNormalAndCoplanarPoint"](
                _0x59c946["normal"],
                _0x59c946["point"],
              ),
              new _0x137bc0["Vector3"](),
            );
            if (
              !_0x11933e ||
              _0x11933e["distanceTo"](_0x59c946["point"]) >
                (_0x3462cf["style"]?.["settings"]["profileSnapDistance"] ?? 0xa) + 0.000001
            )
              continue;
          }
          (_0x59c946["kind"] !== "origin" &&
            _0x256290 &&
            !_0x3462cf["app"]["doc"]["selection"]["has"](_0x59c946["id"]) &&
            _0x59c946["point"]["distanceTo"](_0x3462cf["camera"]["position"]) >
              _0x256290["point"]["distanceTo"](_0x3462cf["camera"]["position"]) + 0x1e) ||
            _0x4de7dc["push"]({
              ..._0x59c946,
              pixels: _0x30a7f0,
              priority: lt[_0x59c946["kind"]] ?? 0x9,
            });
        }
      }
      (_0x4de7dc["sort"](
        (_0x458409, _0x80cef8) =>
          _0x458409["priority"] - _0x80cef8["priority"] ||
          _0x458409["pixels"] - _0x80cef8["pixels"] ||
          _0x458409["point"]["distanceTo"](_0x3462cf["camera"]["position"]) -
            _0x80cef8["point"]["distanceTo"](_0x3462cf["camera"]["position"]),
      ),
        (_0x30758d = _0x4de7dc[0x0] || null));
    }
    if ((_0x3462cf["setRay"](_0x4948db, _0x22ab2a), _0x2485aa && _0x4d654b)) {
      _0x14ae49 && (_0x14ae49["axis"] = null);
      let _0x29a6b2 = _0x2485aa["toArray"](),
        _0x58d323 = () =>
          this["remember"]({
            point: _0x4d654b["clone"](),
            axis: _0x29a6b2,
            kind: "axis",
            invalidConstraint: !0x0,
            label: "当前视线沿约束轴，请换角度或输入长度",
          }),
        _0x3d691a = _0x4948db,
        _0x453ea0 = _0x22ab2a;
      if (_0x745d6c) {
        let _0x3dcde2 = _0x3462cf["project"](_0x4d654b),
          _0x25e0d4 = _0x3462cf["project"](_0x4d654b["clone"]()["add"](_0x2485aa)),
          _0x58c9f8 = _0x25e0d4["x"] - _0x3dcde2["x"],
          _0x2f3de2 = _0x25e0d4["y"] - _0x3dcde2["y"],
          _0x5059f6 = _0x58c9f8 * _0x58c9f8 + _0x2f3de2 * _0x2f3de2;
        if (!Number["isFinite"](_0x5059f6) || _0x5059f6 < 1e-8) return _0x58d323();
        let _0x268a11 =
          ((_0x4948db - _0x3dcde2["x"]) * _0x58c9f8 + (_0x22ab2a - _0x3dcde2["y"]) * _0x2f3de2) /
          _0x5059f6;
        ((_0x3d691a = _0x3dcde2["x"] + _0x268a11 * _0x58c9f8),
          (_0x453ea0 = _0x3dcde2["y"] + _0x268a11 * _0x2f3de2),
          _0x3462cf["setRay"](_0x3d691a, _0x453ea0));
      }
      if (
        (_0x745d6c || !_0x30758d) &&
        Math["abs"](_0x3462cf["ray"]["ray"]["direction"]["dot"](_0x2485aa)) > 0.999999
      )
        return _0x58d323();
      let _0x543532 = _0x4d654b["clone"]()["addScaledVector"](_0x2485aa, -0x3b9aca00),
        _0x213dd9 = _0x4d654b["clone"]()["addScaledVector"](_0x2485aa, 0x3b9aca00),
        _0xdc1f35 = new _0x137bc0["Vector3"]();
      if (
        (_0x3462cf["ray"]["ray"]["distanceSqToSegment"](
          _0x543532,
          _0x213dd9,
          new _0x137bc0["Vector3"](),
          _0xdc1f35,
        ),
        _0x30758d)
      ) {
        let _0x525808 = _0x30758d["point"]["clone"]()["sub"](_0x4d654b)["dot"](_0x2485aa),
          _0x98377 = _0x4d654b["clone"]()["addScaledVector"](_0x2485aa, _0x525808);
        if (_0x745d6c) {
          let _0x147e22 = _0xdc1f35["clone"]()["sub"](_0x4d654b)["dot"](_0x2485aa),
            _0x33452b = _0x3462cf["project"](_0x98377);
          (_0x147e22 * _0x525808 <= 0x0 ||
            Math["hypot"](_0x33452b["x"] - _0x3d691a, _0x33452b["y"] - _0x453ea0) > 0xe) &&
            (_0x30758d = null);
        }
        _0x30758d && _0xdc1f35["copy"](_0x98377);
      }
      return this["remember"]({
        point: _0xdc1f35,
        label: _0x30758d ? "沿锁定方向参考\x20" + _0x30758d["label"] : "锁定方向",
        axis: _0x29a6b2,
        kind: "axis",
        reference: _0x30758d,
      });
    }
    if (
      _0x30758d &&
      (!(_0x2ef441 && _0x256290?.["face"]) || _0x30758d["kind"] === "profile-midpoint")
    )
      return (
        _0x14ae49 && (_0x14ae49["axis"] = null),
        this["remember"]({ ..._0x30758d, point: _0x30758d["point"]["clone"]() })
      );
    if (_0x14ae49 && _0x4d654b && _0x5683f0) {
      let _0x2cca50 = this["resolveSoftAxis"](_0x4948db, _0x22ab2a, _0x4d654b, _0x14ae49);
      if (_0x2cca50) return this["remember"](_0x2cca50);
    }
    if (
      _0x256290 &&
      (_0x501dc7 ||
        !_0x3ecbd0 ||
        Math["abs"](_0x3ecbd0["distanceToPoint"](_0x256290["point"])) < 0.00001)
    ) {
      let _0x4a71d9 = _0x256290["face"]?.["normal"]?.["clone"]();
      return (
        _0x4a71d9 &&
          _0x4a71d9["applyNormalMatrix"](
            new _0x137bc0["Matrix3"]()["getNormalMatrix"](_0x256290["object"]["matrixWorld"]),
          )["normalize"](),
        this["remember"]({
          point: _0x256290["point"]["clone"](),
          label: "面上",
          kind: "face",
          id: _0x256290["object"]["userData"]["entityId"],
          normal: _0x4a71d9,
        })
      );
    }
    let _0xac2ed1 = _0x3462cf["ray"]["ray"]["intersectPlane"](
      _0x3ecbd0 ||
        new _0x137bc0["Plane"](new _0x137bc0["Vector3"](0x0, 0x0, 0x1), -(_0x4d654b?.["z"] || 0x0)),
      new _0x137bc0["Vector3"](),
    );
    if (!_0xac2ed1 && _0x3ecbd0)
      return this["remember"]({
        point: _0x4d654b?.["clone"]() || _0x3ecbd0["coplanarPoint"](new _0x137bc0["Vector3"]()),
        kind: "plane",
        invalidConstraint: !0x0,
        label: "当前视线平行绘图平面，请换角度或输入尺寸",
      });
    if (!_0xac2ed1) {
      let _0x5e15ae = _0x3462cf["camera"]["getWorldDirection"](new _0x137bc0["Vector3"]());
      _0xac2ed1 = _0x3462cf["ray"]["ray"]["intersectPlane"](
        new _0x137bc0["Plane"]()["setFromNormalAndCoplanarPoint"](
          _0x5e15ae,
          _0x4d654b || new _0x137bc0["Vector3"](),
        ),
        new _0x137bc0["Vector3"](),
      );
    }
    if (((_0xac2ed1 = _0xac2ed1 || new _0x137bc0["Vector3"]()), _0x5683f0)) {
      let _0x335608 = _0x3462cf["app"]["gridStep"] || 0x5;
      if (_0x3ecbd0) {
        let _0x5a5163 = _0x3ecbd0["coplanarPoint"](new _0x137bc0["Vector3"]()),
          _0x41e84e =
            Math["abs"](_0x3ecbd0["normal"]["x"]) < 0.9
              ? new _0x137bc0["Vector3"](0x1, 0x0, 0x0)
              : new _0x137bc0["Vector3"](0x0, 0x1, 0x0);
        _0x41e84e["addScaledVector"](_0x3ecbd0["normal"], -_0x41e84e["dot"](_0x3ecbd0["normal"]))[
          "normalize"
        ]();
        let _0x49d505 = new _0x137bc0["Vector3"]()["crossVectors"](_0x3ecbd0["normal"], _0x41e84e),
          _0x433260 = _0xac2ed1["clone"]()["sub"](_0x5a5163);
        _0xac2ed1["copy"](_0x5a5163)
          ["addScaledVector"](
            _0x41e84e,
            Math["round"](_0x433260["dot"](_0x41e84e) / _0x335608) * _0x335608,
          )
          ["addScaledVector"](
            _0x49d505,
            Math["round"](_0x433260["dot"](_0x49d505) / _0x335608) * _0x335608,
          );
      } else
        ((_0xac2ed1["x"] = Math["round"](_0xac2ed1["x"] / _0x335608) * _0x335608),
          (_0xac2ed1["y"] = Math["round"](_0xac2ed1["y"] / _0x335608) * _0x335608));
    }
    if (_0x4d654b && _0x5683f0 && !_0x14ae49 && !_0x19c5ad)
      for (let _0x335041 of Ze) {
        let _0x1a9d16 = new _0x137bc0["Vector3"](..._0x335041["vector"]);
        if (_0x3ecbd0) {
          if (
            (_0x1a9d16["addScaledVector"](
              _0x3ecbd0["normal"],
              -_0x1a9d16["dot"](_0x3ecbd0["normal"]),
            ),
            _0x1a9d16["lengthSq"]() < 1e-12)
          )
            continue;
          _0x1a9d16["normalize"]();
        }
        let _0x3294b1 = _0x4d654b["clone"]()["addScaledVector"](
            _0x1a9d16,
            _0xac2ed1["clone"]()["sub"](_0x4d654b)["dot"](_0x1a9d16),
          ),
          _0x43ccec = _0x3462cf["project"](_0x3294b1),
          _0x59d476 = _0x3462cf["project"](_0x4d654b);
        if (
          Math["hypot"](_0x59d476["x"] - _0x43ccec["x"], _0x59d476["y"] - _0x43ccec["y"]) > 0x14 &&
          Math["hypot"](_0x43ccec["x"] - _0x4948db, _0x43ccec["y"] - _0x22ab2a) < 0x9
        )
          return this["remember"]({
            point: _0x3294b1,
            label: _0x335041["label"],
            axis: _0x1a9d16["toArray"](),
            kind: "axis",
            color: _0x335041["color"],
          });
      }
    return this["remember"]({
      point: _0xac2ed1,
      label: _0x5683f0 ? "网格" : "工作平面",
      kind: _0x5683f0 ? "grid" : "plane",
    });
  }
  ["remember"](_0x1c07fc) {
    return ((this["last"] = _0x1c07fc), _0x1c07fc);
  }
  ["resolveSoftAxis"](_0x107b13, _0xf94e7e, _0x448422, _0x20c4b7) {
    let _0x2ac7cf = this["view"],
      _0x5f1a48 = _0x2ac7cf["project"](_0x448422);
    if (Math["hypot"](_0x107b13 - _0x5f1a48["x"], _0xf94e7e - _0x5f1a48["y"]) < 0x3)
      return ((_0x20c4b7["axis"] = null), null);
    let _0x225970 = Ze["map"]((_0x4937df, _0x42b062) => {
        let _0x188a3c = new _0x137bc0["Vector3"](..._0x4937df["vector"]),
          _0x268374 = Math["max"](
            0x64,
            Math["min"](0x3e8, _0x2ac7cf["camera"]["position"]["distanceTo"](_0x448422) * 0.25),
          ),
          _0x3f9d44 = _0x2ac7cf["project"](
            _0x448422["clone"]()["addScaledVector"](_0x188a3c, _0x268374),
          ),
          _0x240577 = _0x3f9d44["x"] - _0x5f1a48["x"],
          _0xcf3ee6 = _0x3f9d44["y"] - _0x5f1a48["y"],
          _0x295a73 = Math["hypot"](_0x240577, _0xcf3ee6);
        return {
          entry: _0x4937df,
          index: _0x42b062,
          dir: _0x188a3c,
          length: _0x295a73,
          perp:
            _0x295a73 > 0x8
              ? Math["abs"](
                  (_0x107b13 - _0x5f1a48["x"]) * _0xcf3ee6 -
                    (_0xf94e7e - _0x5f1a48["y"]) * _0x240577,
                ) / _0x295a73
              : 0x1 / 0x0,
        };
      })["filter"]((_0x31df01) => _0x31df01["length"] > 0x8),
      _0x109ea3 = _0x225970["find"](
        (_0x2953ad) => _0x2953ad["index"] === _0x20c4b7["axis"] && _0x2953ad["perp"] <= 0xa,
      );
    if (!_0x109ea3) {
      _0x20c4b7["axis"] = null;
      let _0x181702 = _0x225970["filter"]((_0x309f0c) => _0x309f0c["perp"] <= 0x6)["sort"](
        (_0x57d2b6, _0x5c7b4b) => _0x57d2b6["perp"] - _0x5c7b4b["perp"],
      );
      _0x181702["length"] &&
        (_0x181702["length"] === 0x1 || _0x181702[0x1]["perp"] - _0x181702[0x0]["perp"] > 0x1) &&
        (_0x109ea3 = _0x181702[0x0]);
    }
    if (!_0x109ea3) return null;
    _0x20c4b7["axis"] = _0x109ea3["index"];
    let _0xe20e21 = _0x448422["clone"]()["addScaledVector"](_0x109ea3["dir"], -0x3b9aca00),
      _0x369809 = _0x448422["clone"]()["addScaledVector"](_0x109ea3["dir"], 0x3b9aca00),
      _0x46c99a = new _0x137bc0["Vector3"]();
    return (
      _0x2ac7cf["ray"]["ray"]["distanceSqToSegment"](
        _0xe20e21,
        _0x369809,
        new _0x137bc0["Vector3"](),
        _0x46c99a,
      ),
      {
        point: _0x46c99a,
        axis: _0x109ea3["dir"]["toArray"](),
        kind: "soft-axis",
        label: _0x109ea3["entry"]["label"] + "\x20·\x20软吸附",
        color: _0x109ea3["entry"]["color"],
      }
    );
  }
  ["guideCandidates"](_0x551d01, _0x3202f0, _0x5b9593, _0x461778) {
    let _0x17ff5c = this["view"],
      _0x5665e0 = _0x17ff5c["app"]["doc"]["state"];
    if (!_0x5665e0) return [];
    _0x17ff5c["setRay"](_0x551d01, _0x3202f0);
    let _0x3c1659 = [];
    for (let _0x23c613 of _0x5665e0["entities"]) {
      if (
        _0x23c613["type"] !== "guide" ||
        !_0x23c613["direction"] ||
        _0x23c613["hidden"] ||
        _0x461778["includes"](_0x23c613["id"])
      )
        continue;
      let _0x14b313 = _0xc7bb00(_0x23c613, _0x5665e0),
        _0x16aef9 = new _0x137bc0["Vector3"]()["applyMatrix4"](_0x14b313),
        _0x53e594 = new _0x137bc0["Vector3"](..._0x23c613["direction"])["transformDirection"](
          _0x14b313,
        ),
        _0x451cba;
      if (_0x5b9593 && Math["abs"](_0x5b9593["normal"]["dot"](_0x53e594)) > 1e-9)
        _0x451cba = _0x16aef9["clone"]()["addScaledVector"](
          _0x53e594,
          -_0x5b9593["distanceToPoint"](_0x16aef9) / _0x5b9593["normal"]["dot"](_0x53e594),
        );
      else {
        if (_0x5b9593 && Math["abs"](_0x5b9593["distanceToPoint"](_0x16aef9)) > 0.00001) continue;
        let _0x3bbf70 = _0x17ff5c["ray"]["ray"],
          _0x5efe52 = _0x3bbf70["origin"]["clone"]()["sub"](_0x16aef9),
          _0x573a41 = _0x3bbf70["direction"]["dot"](_0x53e594),
          _0x3e3f18 = _0x3bbf70["direction"]["dot"](_0x5efe52),
          _0x15a220 = _0x53e594["dot"](_0x5efe52),
          _0x46641e = 0x1 - _0x573a41 * _0x573a41,
          _0x1d276a = _0x46641e > 1e-12 ? (_0x573a41 * _0x15a220 - _0x3e3f18) / _0x46641e : 0x0,
          _0x367587 = _0x1d276a > 0x0 ? (_0x15a220 - _0x573a41 * _0x3e3f18) / _0x46641e : _0x15a220;
        _0x451cba = _0x16aef9["clone"]()["addScaledVector"](_0x53e594, _0x367587);
      }
      _0x3c1659["push"]({ point: _0x451cba, id: _0x23c613["id"], kind: "edge", label: "参考线上" });
    }
    return _0x3c1659;
  }
};
function Vt(_0x29a26c, _0x19e30e, _0x5e5a77) {
  if (!_0x5e5a77?.["project"]) return null;
  let _0x4e62fe = [];
  for (let _0x5eedeb of _0x29a26c["entities"]["filter"](
    (_0xfc20a5) => _0x19e30e["includes"](_0xfc20a5["id"]) && !_0xfc20a5["hidden"],
  )) {
    let _0x4212d3 = _0x29a26c["definitions"][_0x5eedeb["componentId"]];
    if (_0x4212d3?.["kind"] === "profile")
      for (let _0x32e3fe of [0x0, 0x1]) {
        let _0x2e24e6 = _0x17f5ae(_0x5eedeb, _0x4212d3, _0x32e3fe)["map"]((_0x507a18) => ({
          world: _0x507a18,
          screen: _0x5e5a77["project"](_0x507a18),
        }));
        _0x2e24e6["some"](
          ({ screen: _0x117c2e }) =>
            !Number["isFinite"](_0x117c2e["x"]) ||
            !Number["isFinite"](_0x117c2e["y"]) ||
            _0x117c2e["z"] < -0x1 ||
            _0x117c2e["z"] > 0x1,
        ) ||
          _0x4e62fe["push"]({
            corners: _0x2e24e6,
            centerX:
              _0x2e24e6["reduce"](
                (_0x240d09, _0x42046e) => _0x240d09 + _0x42046e["screen"]["x"],
                0x0,
              ) / 0x4,
            centerY:
              _0x2e24e6["reduce"](
                (_0x2112b9, _0x49eefa) => _0x2112b9 + _0x49eefa["screen"]["y"],
                0x0,
              ) / 0x4,
            id: _0x5eedeb["id"],
            end: _0x32e3fe,
          });
      }
  }
  _0x4e62fe["sort"](
    (_0x333d4c, _0x336ef9) =>
      _0x336ef9["centerY"] - _0x333d4c["centerY"] ||
      _0x333d4c["centerX"] - _0x336ef9["centerX"] ||
      _0x333d4c["id"]["localeCompare"](_0x336ef9["id"]) ||
      _0x333d4c["end"] - _0x336ef9["end"],
  );
  let _0x25362b = _0x4e62fe[0x0]?.["corners"];
  if (!_0x25362b) return null;
  let _0x4531b9 = _0x25362b["map"]((_0x47c514) => _0x47c514["screen"]["x"]),
    _0x51943c = _0x25362b["map"]((_0x4f6f1d) => _0x4f6f1d["screen"]["y"]),
    _0x2f301e = Math["min"](..._0x4531b9),
    _0x3bee6d = Math["max"](..._0x4531b9),
    _0x50c9e8 = Math["min"](..._0x51943c),
    _0x224c10 = Math["max"](..._0x51943c);
  return (
    _0x25362b["sort"](
      (_0x391df1, _0xfb42af) =>
        (_0x391df1["screen"]["x"] - _0x2f301e) / Math["max"](_0x3bee6d - _0x2f301e, 0x1) +
          (_0x224c10 - _0x391df1["screen"]["y"]) / Math["max"](_0x224c10 - _0x50c9e8, 0x1) -
          ((_0xfb42af["screen"]["x"] - _0x2f301e) / Math["max"](_0x3bee6d - _0x2f301e, 0x1) +
            (_0x224c10 - _0xfb42af["screen"]["y"]) / Math["max"](_0x224c10 - _0x50c9e8, 0x1)) ||
        _0x391df1["screen"]["x"] - _0xfb42af["screen"]["x"] ||
        _0xfb42af["screen"]["y"] - _0x391df1["screen"]["y"],
    ),
    _0x25362b[0x0]["world"]["toArray"]()
  );
}
function Pt(_0x1a3a88, _0x35bf16, _0x4a8b9d = null) {
  let _0x3aaa15 = new Set(_0x35bf16);
  for (let _0x3d92b5 of _0x35bf16) {
    let _0x2462d7 = _0x1a3a88["entities"]["find"]((_0x21025b) => _0x21025b["id"] === _0x3d92b5),
      _0x45692e =
        _0x2462d7?.["boardSurface"] || _0x2462d7?.["boardMount"]
          ? _0x2462d7["id"]
          : _0x2462d7?.["boardSegment"]?.["designId"];
    if (_0x45692e) {
      for (let _0xaf009e of _0x1a3a88["entities"])
        (_0xaf009e["id"] === _0x45692e ||
          _0xaf009e["boardSegment"]?.["designId"] === _0x45692e ||
          (_0xaf009e["boardFastenerMount"]?.["boardId"] === _0x45692e &&
            (!_0x2462d7?.["boardMount"] ||
              _0x2462d7["boardMount"]["frame"]["profileIds"]["every"]((_0x484943) =>
                _0x3aaa15["has"](_0x484943),
              )))) &&
          _0x3aaa15["add"](_0xaf009e["id"]);
    }
    for (let _0x103864 of _0x1a3a88["entities"])
      (_0x103864["drawerHandleMount"]?.["drawerId"] === _0x3d92b5 ||
        _0x103864["doorHandleMount"]?.["doorId"] === _0x3d92b5) &&
        _0x3aaa15["add"](_0x103864["id"]);
  }
  for (let _0x561900 of _0x1a3a88["connections"] || [])
    if (
      (["end-cap", "floor-mount"]["includes"](_0x561900["kind"])
        ? _0x3aaa15["has"](_0x561900["hostEntityId"])
        : _0x3aaa15["has"](_0x561900["srcEntityId"]) &&
          _0x3aaa15["has"](_0x561900["dstEntityId"])) &&
      (!_0x561900["profileIds"] ||
        _0x561900["profileIds"]["every"]((_0x61b12c) => _0x3aaa15["has"](_0x61b12c))) &&
      (_0x561900["purpose"] === "machining-plan" ||
        _0x561900["kind"] !== "spring-clip" ||
        (_0x1a3a88["assemblyNodes"] || [])
          ["find"]((_0x4b8f16) => _0x4b8f16["id"] === _0x561900["assemblyNodeId"])
          ?.["profileIds"]["every"]((_0x4f9f42) => _0x3aaa15["has"](_0x4f9f42)))
    ) {
      for (let _0x249006 of _0x561900["connectorEntityIds"]) _0x3aaa15["add"](_0x249006);
    }
  let _0x5a7d55 = _0x1a3a88["entities"]
      ["filter"]((_0x25ba80) => _0x3aaa15["has"](_0x25ba80["id"]))
      ["map"]((_0x15b51a) => structuredClone(_0x15b51a)),
    _0x2c707f = _0x17fb26(_0x1a3a88, _0x5a7d55),
    _0x426cc1 = _0x5a7d55["filter"]((_0x5314de) => _0x5314de["type"] !== "dimension")["map"](
      (_0x5542ee) => _0x5542ee["position"],
    ),
    _0x520d1d = _0x426cc1["length"]
      ? [0x0, 0x1, 0x2]["map"]((_0x4e198c) =>
          Math["min"](..._0x426cc1["map"]((_0x1afd08) => _0x1afd08[_0x4e198c])),
        )
      : _0x5a7d55[0x0]?.["position"] || [0x0, 0x0, 0x0];
  for (let _0x327c91 of _0x5a7d55)
    if (_0x327c91["type"] === "dimension") {
      for (let _0x1aec0d of _0x327c91["endpoints"])
        _0x1aec0d["point"] = _0x20e1cc(_0x1aec0d, _0x1a3a88)["point"]["toArray"]();
    }
  let _0x58dedd = new Set(_0x2c707f["map"]((_0x5b07fa) => _0x5b07fa["id"])),
    _0x4e68e2 = (_0x1a3a88["assemblyNodes"] || [])
      ["filter"]((_0x5569dd) =>
        _0x5569dd["memberConnectionIds"]["every"]((_0x24628c) => _0x58dedd["has"](_0x24628c)),
      )
      ["map"]((_0x3ca8c2) => structuredClone(_0x3ca8c2));
  return {
    entities: _0x5a7d55,
    connections: _0x2c707f,
    assemblyNodes: _0x4e68e2,
    anchor:
      _0x4a8b9d ||
      (_0x426cc1["length"]
        ? _0x520d1d
        : _0x5a7d55[0x0]?.["endpoints"]?.[0x0]?.["point"] || _0x520d1d),
    definitions: Object["fromEntries"](
      _0x5a7d55["filter"]((_0x465d4c) => _0x465d4c["componentId"])["map"]((_0x854bee) => [
        _0x854bee["componentId"],
        structuredClone(_0x1a3a88["definitions"][_0x854bee["componentId"]]),
      ]),
    ),
    materials: structuredClone(_0x1a3a88["materials"] || {}),
    assets: structuredClone(_0x1a3a88["assets"] || {}),
  };
}
function nt(_0x27bc0a, _0x145c05) {
  let _0x4717e6 = new Map(
      _0x27bc0a["entities"]["map"]((_0x3df404) => [_0x3df404["id"], crypto["randomUUID"]()]),
    ),
    _0x5a615e = new Map(),
    _0x2ef098 = new Map(),
    _0x3d70d5 = _0x145c05["clone"]()["sub"](new _0x18fd38["Vector3"](..._0x27bc0a["anchor"])),
    _0x3502dd = _0x34c321(_0x27bc0a["connections"], _0x4717e6),
    _0x5db090 = _0x432aea(_0x27bc0a["assemblyNodes"], _0x3502dd, _0x4717e6),
    _0x2fcb0a = new Map(
      _0x3502dd["map"](({ sourceId: _0x4c04e6, record: _0x1a54d5 }) => [
        _0x4c04e6,
        _0x1a54d5["id"],
      ]),
    ),
    _0x52856d = new Map(
      (_0x27bc0a["assemblyNodes"] || [])["map"]((_0x262ecb) => [
        _0x262ecb["id"],
        _0x5db090["find"]((_0x36d32f) =>
          _0x262ecb["memberConnectionIds"]["every"]((_0x1e257b) =>
            _0x36d32f["memberConnectionIds"]["includes"](_0x2fcb0a["get"](_0x1e257b)),
          ),
        )?.["id"],
      ]),
    ),
    _0x22238e = _0x27bc0a["entities"]["map"]((_0x1ccd4e) => {
      let _0x25e6a5 = structuredClone(_0x1ccd4e);
      if (
        ((_0x25e6a5["id"] = _0x4717e6["get"](_0x25e6a5["id"])),
        delete _0x25e6a5["partNumber"],
        (_0x25e6a5["position"] = new _0x18fd38["Vector3"](..._0x25e6a5["position"])
          ["add"](_0x3d70d5)
          ["toArray"]()),
        _0x25e6a5["groupId"] &&
          (_0x5a615e["has"](_0x25e6a5["groupId"]) ||
            _0x5a615e["set"](_0x25e6a5["groupId"], crypto["randomUUID"]()),
          (_0x25e6a5["groupId"] = _0x5a615e["get"](_0x25e6a5["groupId"]))),
        _0x25e6a5["productId"] &&
          (_0x2ef098["has"](_0x25e6a5["productId"]) ||
            _0x2ef098["set"](_0x25e6a5["productId"], crypto["randomUUID"]()),
          (_0x25e6a5["productId"] = _0x2ef098["get"](_0x25e6a5["productId"]))),
        _0x25e6a5["productSpec"])
      ) {
        let _0x28807f = _0x25e6a5["productSpec"];
        _0x28807f["kind"] !== "bound-source-geometry" &&
        Array["isArray"](_0x28807f["memberIds"]) &&
        _0x28807f["memberIds"]["every"]((_0x243c3f) => _0x4717e6["has"](_0x243c3f)) &&
        (_0x28807f["connectionIds"] || [])["every"]((_0x55fb2e) => _0x2fcb0a["has"](_0x55fb2e)) &&
        (_0x28807f["nodeIds"] || [])["every"]((_0x3e7b4a) => _0x52856d["get"](_0x3e7b4a))
          ? ((_0x28807f["instanceId"] = _0x25e6a5["productId"]),
            (_0x28807f["memberIds"] = _0x28807f["memberIds"]["map"]((_0x144290) =>
              _0x4717e6["get"](_0x144290),
            )),
            (_0x28807f["connectionIds"] = (_0x28807f["connectionIds"] || [])["map"]((_0x185796) =>
              _0x2fcb0a["get"](_0x185796),
            )),
            (_0x28807f["nodeIds"] = (_0x28807f["nodeIds"] || [])["map"]((_0x58493e) =>
              _0x52856d["get"](_0x58493e),
            )),
            Array["isArray"](_0x28807f["origin"]) &&
              (_0x28807f["origin"] = _0x28807f["origin"]["map"](
                (_0x57de7b, _0xb854d) => _0x57de7b + _0x3d70d5["getComponent"](_0xb854d),
              )),
            Array["isArray"](_0x28807f["anchorPosition"]) &&
              (_0x28807f["anchorPosition"] = _0x28807f["anchorPosition"]["map"](
                (_0x27b5f7, _0x2d7acb) => _0x27b5f7 + _0x3d70d5["getComponent"](_0x2d7acb),
              )),
            _0x28807f["memberGeometry"] &&
              (_0x28807f["memberGeometry"] = Object["fromEntries"](
                Object["entries"](_0x28807f["memberGeometry"])["map"](([_0x5139e3, _0x201b7f]) => [
                  _0x4717e6["get"](_0x5139e3),
                  {
                    ..._0x201b7f,
                    position: _0x201b7f["position"]["map"](
                      (_0x442b76, _0x16b899) => _0x442b76 + _0x3d70d5["getComponent"](_0x16b899),
                    ),
                  },
                ]),
              )),
            _0x28807f["connectionGeometry"] &&
              (_0x28807f["connectionGeometry"] = Object["fromEntries"](
                Object["entries"](_0x28807f["connectionGeometry"])["map"](([_0x8f0c29]) => [
                  _0x2fcb0a["get"](_0x8f0c29),
                  JSON["stringify"](
                    _0x3502dd["find"]((_0x25c3ee) => _0x25c3ee["sourceId"] === _0x8f0c29)["record"],
                  ),
                ]),
              )))
          : delete _0x25e6a5["productSpec"];
      }
      if (
        (_0x25e6a5["connectionId"] &&
          (_0x2fcb0a["has"](_0x25e6a5["connectionId"])
            ? (_0x25e6a5["connectionId"] = _0x2fcb0a["get"](_0x25e6a5["connectionId"]))
            : (delete _0x25e6a5["connectionId"], delete _0x25e6a5["connectionRole"])),
        _0x25e6a5["type"] === "dimension")
      ) {
        for (let _0x3ed5ef of _0x25e6a5["endpoints"])
          ((_0x3ed5ef["point"] = new _0x18fd38["Vector3"](..._0x3ed5ef["point"])
            ["add"](_0x3d70d5)
            ["toArray"]()),
            _0x3ed5ef["ref"] &&
              (_0x4717e6["has"](_0x3ed5ef["ref"]["entityId"])
                ? (_0x3ed5ef["ref"]["entityId"] = _0x4717e6["get"](_0x3ed5ef["ref"]["entityId"]))
                : delete _0x3ed5ef["ref"]));
      }
      if (_0x25e6a5["boardSurface"]) {
        let _0x2d6a3d = _0x25e6a5["boardSurface"];
        (_0x2d6a3d["designId"] && (_0x2d6a3d["designId"] = _0x25e6a5["id"]),
          _0x2d6a3d["sourceDesign"] &&
            (_0x2d6a3d["sourceDesign"]["position"] = new _0x18fd38["Vector3"](
              ..._0x2d6a3d["sourceDesign"]["position"],
            )
              ["add"](_0x3d70d5)
              ["toArray"]()));
        let _0xc0f91a = _0x2d6a3d["frame"];
        if (_0xc0f91a["references"]["every"]((_0x2a07c0) => _0x4717e6["has"](_0x2a07c0["id"]))) {
          ((_0xc0f91a["profileIds"] = _0xc0f91a["profileIds"]["map"]((_0x47d107) =>
            _0x4717e6["get"](_0x47d107),
          )),
            _0xc0f91a["edgeProfileIds"] &&
              (_0xc0f91a["edgeProfileIds"] = _0xc0f91a["edgeProfileIds"]["map"]((_0x54314e) =>
                _0x54314e["map"]((_0x1d0b62) => _0x4717e6["get"](_0x1d0b62)),
              )),
            (_0xc0f91a["references"] = _0xc0f91a["references"]["map"]((_0x457328) => ({
              ..._0x457328,
              id: _0x4717e6["get"](_0x457328["id"]),
              position: new _0x18fd38["Vector3"](..._0x457328["position"])
                ["add"](_0x3d70d5)
                ["toArray"](),
            }))));
          let _0x5861ec = _0x3d70d5["dot"](new _0x18fd38["Vector3"](..._0xc0f91a["axes"]["u"])),
            _0x34f3ff = _0x3d70d5["dot"](new _0x18fd38["Vector3"](..._0xc0f91a["axes"]["v"])),
            _0x2ba5de = _0x3d70d5["dot"](new _0x18fd38["Vector3"](..._0xc0f91a["axes"]["n"]));
          ((_0xc0f91a["outer"] = [
            _0xc0f91a["outer"][0x0] + _0x5861ec,
            _0xc0f91a["outer"][0x1] + _0x5861ec,
            _0xc0f91a["outer"][0x2] + _0x34f3ff,
            _0xc0f91a["outer"][0x3] + _0x34f3ff,
          ]),
            (_0xc0f91a["inner"] = [
              _0xc0f91a["inner"][0x0] + _0x5861ec,
              _0xc0f91a["inner"][0x1] + _0x5861ec,
              _0xc0f91a["inner"][0x2] + _0x34f3ff,
              _0xc0f91a["inner"][0x3] + _0x34f3ff,
            ]),
            (_0xc0f91a["plane"] += _0x2ba5de),
            (_0xc0f91a["normalCenter"] += _0x2ba5de),
            Number["isFinite"](_0x2d6a3d["slotPlane"]) && (_0x2d6a3d["slotPlane"] += _0x2ba5de));
          for (let _0x32e235 of _0x2d6a3d["slotEdges"] || [])
            _0x32e235 &&
              Number["isFinite"](_0x32e235["plane"]) &&
              (_0x32e235["plane"] += _0x2ba5de);
          _0x2d6a3d["basePose"] &&
            (_0x2d6a3d["basePose"]["position"] = new _0x18fd38["Vector3"](
              ..._0x2d6a3d["basePose"]["position"],
            )
              ["add"](_0x3d70d5)
              ["toArray"]());
        } else _0xc0f91a["edgeProfileIds"] && delete _0x25e6a5["boardSurface"];
      }
      if (_0x25e6a5["boardMount"]) {
        let _0x348032 = _0x25e6a5["boardMount"],
          _0x36f387 = _0x348032["frame"];
        if (!_0x36f387["profileIds"]["every"]((_0x22002a) => _0x4717e6["has"](_0x22002a)))
          delete _0x25e6a5["boardMount"];
        else {
          ((_0x36f387["profileIds"] = _0x36f387["profileIds"]["map"]((_0xe20738) =>
            _0x4717e6["get"](_0xe20738),
          )),
            _0x36f387["edgeProfileIds"] &&
              (_0x36f387["edgeProfileIds"] = _0x36f387["edgeProfileIds"]["map"]((_0x258692) =>
                _0x258692["map"]((_0xcca06) => _0x4717e6["get"](_0xcca06)),
              )),
            (_0x36f387["references"] = _0x36f387["references"]["map"]((_0x3511d6) => ({
              ..._0x3511d6,
              id: _0x4717e6["get"](_0x3511d6["id"]),
              position: new _0x18fd38["Vector3"](..._0x3511d6["position"])
                ["add"](_0x3d70d5)
                ["toArray"](),
            }))));
          let _0x176d5f = _0x3d70d5["dot"](new _0x18fd38["Vector3"](..._0x36f387["axes"]["u"])),
            _0x32f095 = _0x3d70d5["dot"](new _0x18fd38["Vector3"](..._0x36f387["axes"]["v"])),
            _0xf02f1 = _0x3d70d5["dot"](new _0x18fd38["Vector3"](..._0x36f387["axes"]["n"]));
          ((_0x36f387["outer"] = [
            _0x36f387["outer"][0x0] + _0x176d5f,
            _0x36f387["outer"][0x1] + _0x176d5f,
            _0x36f387["outer"][0x2] + _0x32f095,
            _0x36f387["outer"][0x3] + _0x32f095,
          ]),
            (_0x36f387["inner"] = [
              _0x36f387["inner"][0x0] + _0x176d5f,
              _0x36f387["inner"][0x1] + _0x176d5f,
              _0x36f387["inner"][0x2] + _0x32f095,
              _0x36f387["inner"][0x3] + _0x32f095,
            ]),
            (_0x36f387["plane"] += _0xf02f1),
            (_0x36f387["normalCenter"] += _0xf02f1),
            (_0x348032["boardFrameRect"] = [
              _0x348032["boardFrameRect"][0x0] + _0x176d5f,
              _0x348032["boardFrameRect"][0x1] + _0x32f095,
            ]),
            Number["isFinite"](_0x348032["slotPlane"]) && (_0x348032["slotPlane"] += _0xf02f1));
          for (let _0x1f142a of _0x348032["slotEdges"] || [])
            _0x1f142a && (_0x1f142a["plane"] += _0xf02f1);
        }
      }
      if (
        (_0x25e6a5["boardSegment"] &&
          ((_0x25e6a5["boardSegment"]["designId"] = _0x4717e6["get"](
            _0x25e6a5["boardSegment"]["designId"],
          )),
          (_0x25e6a5["boardSegment"]["masterBoardId"] = _0x4717e6["get"](
            _0x25e6a5["boardSegment"]["masterBoardId"],
          ))),
        _0x25e6a5["mount"])
      ) {
        let _0x4515ca = _0x25e6a5["mount"];
        _0x4717e6["has"](_0x4515ca["leftRailId"]) &&
        _0x4717e6["has"](_0x4515ca["rightRailId"]) &&
        (_0x4515ca["frontPostIds"] || [])["every"]((_0x2f19eb) => _0x4717e6["has"](_0x2f19eb)) &&
        (_0x4515ca["rearPostIds"] || [])["every"]((_0x5a2778) => _0x4717e6["has"](_0x5a2778))
          ? ((_0x4515ca["leftRailId"] = _0x4717e6["get"](_0x4515ca["leftRailId"])),
            (_0x4515ca["rightRailId"] = _0x4717e6["get"](_0x4515ca["rightRailId"])),
            _0x4515ca["frontPostIds"] &&
              (_0x4515ca["frontPostIds"] = _0x4515ca["frontPostIds"]["map"]((_0x151d96) =>
                _0x4717e6["get"](_0x151d96),
              )),
            _0x4515ca["rearPostIds"] &&
              (_0x4515ca["rearPostIds"] = _0x4515ca["rearPostIds"]["map"]((_0x3f3b61) =>
                _0x4717e6["get"](_0x3f3b61),
              )))
          : delete _0x25e6a5["mount"];
      }
      if (_0x25e6a5["boardFastenerMount"]) {
        let _0x1bf499 = _0x25e6a5["boardFastenerMount"];
        _0x4717e6["has"](_0x1bf499["boardId"])
          ? ((_0x1bf499["boardId"] = _0x4717e6["get"](_0x1bf499["boardId"])),
            _0x1bf499["designId"] && (_0x1bf499["designId"] = _0x1bf499["boardId"]),
            _0x1bf499["attachmentPartId"] &&
              (_0x1bf499["attachmentPartId"] =
                _0x4717e6["get"](_0x1bf499["attachmentPartId"]) || _0x1bf499["boardId"]),
            _0x4717e6["has"](_0x1bf499["referenceProfileId"]) &&
              (_0x1bf499["referenceProfileId"] = _0x4717e6["get"](_0x1bf499["referenceProfileId"])))
          : delete _0x25e6a5["boardFastenerMount"];
      }
      if (_0x25e6a5["drawerHandleMount"]) {
        let _0xea233f = _0x25e6a5["drawerHandleMount"];
        _0x4717e6["has"](_0xea233f["drawerId"])
          ? (_0xea233f["drawerId"] = _0x4717e6["get"](_0xea233f["drawerId"]))
          : delete _0x25e6a5["drawerHandleMount"];
      }
      if (_0x25e6a5["doorHandleMount"]) {
        let _0x2e2fbb = _0x25e6a5["doorHandleMount"];
        _0x4717e6["has"](_0x2e2fbb["doorId"])
          ? (_0x2e2fbb["doorId"] = _0x4717e6["get"](_0x2e2fbb["doorId"]))
          : delete _0x25e6a5["doorHandleMount"];
      }
      if (_0x25e6a5["pegboardFastenerMount"]) {
        let _0x349fd3 = _0x25e6a5["pegboardFastenerMount"];
        _0x4717e6["has"](_0x349fd3["pegboardId"])
          ? ((_0x349fd3["pegboardId"] = _0x4717e6["get"](_0x349fd3["pegboardId"])),
            _0x4717e6["has"](_0x349fd3["referenceProfileId"]) &&
              (_0x349fd3["referenceProfileId"] = _0x4717e6["get"](_0x349fd3["referenceProfileId"])))
          : delete _0x25e6a5["pegboardFastenerMount"];
      }
      return _0x25e6a5;
    }),
    _0x33dcec = new Set(
      _0x22238e["filter"]((_0x5532f6) => _0x5532f6["boardSurface"] || _0x5532f6["boardMount"])[
        "map"
      ]((_0x3adbd7) => _0x3adbd7["id"]),
    );
  for (let _0x5b0adf of _0x22238e)
    _0x5b0adf["boardSegment"] &&
      !_0x33dcec["has"](_0x5b0adf["boardSegment"]["designId"]) &&
      delete _0x5b0adf["boardSegment"];
  for (let _0x97b43d of _0x22238e)
    _0x97b43d["boardFastenerMount"] &&
      !_0x33dcec["has"](_0x97b43d["boardFastenerMount"]["boardId"]) &&
      delete _0x97b43d["boardFastenerMount"];
  for (let _0x126c0f of _0x22238e["filter"]((_0x140bd4) => _0x140bd4["productSpec"])) {
    let _0x5858fc = _0x126c0f["productSpec"];
    for (let _0x419b0e of _0x22238e["filter"](
      (_0x1b1a1a) => _0x1b1a1a["productId"] === _0x5858fc["instanceId"],
    ))
      _0x5858fc["memberGeometry"][_0x419b0e["id"]]["fingerprint"] = _0x4122c2(_0x419b0e);
  }
  let _0x57ee53 = new Set(
    _0x22238e["filter"]((_0xc4c3ae) => _0xc4c3ae["productSpec"])["map"](
      (_0x19fb8e) => _0x19fb8e["productId"],
    ),
  );
  for (let _0x32c7b9 of _0x22238e)
    _0x32c7b9["productId"] &&
      !_0x57ee53["has"](_0x32c7b9["productId"]) &&
      delete _0x32c7b9["productId"];
  return {
    entities: _0x22238e,
    connections: _0x3502dd["map"](({ record: _0x2d4664 }) => _0x2d4664),
    assemblyNodes: _0x5db090,
  };
}
function ut(_0x151164, _0x4599ad, _0x4f8a26, _0x3b70a9 = null) {
  if (
    !_0x3b70a9 ||
    _0x3b70a9["source"] !== _0x151164["doc"]["state"] ||
    _0x3b70a9["clipboard"] !== _0x4599ad ||
    [..._0x3b70a9["objects"]]["some"](
      (_0x7018) => _0x7018["parent"] !== _0x151164["viewport"]["preview"],
    )
  ) {
    let _0x449342 = nt(_0x4599ad, _0x4f8a26),
      _0x12380c = _0x151164["doc"]["state"],
      _0x46c4f3 = {
        ..._0x12380c,
        entities: [..._0x12380c["entities"], ..._0x449342["entities"]],
        connections: [..._0x12380c["connections"], ..._0x449342["connections"]],
        definitions: { ..._0x12380c["definitions"], ..._0x4599ad["definitions"] },
        materials: { ..._0x12380c["materials"], ..._0x4599ad["materials"] },
        assets: { ..._0x12380c["assets"], ..._0x4599ad["assets"] },
      };
    return (
      _0x151164["viewport"]["previewEntities"](_0x449342["entities"], _0x46c4f3),
      {
        source: _0x12380c,
        clipboard: _0x4599ad,
        bundle: _0x449342,
        state: _0x46c4f3,
        point: _0x4f8a26["clone"](),
        objects: _0x151164["viewport"]["preview"]["children"]["filter"]((_0x4879f1) =>
          _0x449342["entities"]["some"](
            (_0x4fcff9) => _0x4fcff9["id"] === _0x4879f1["userData"]["entityId"],
          ),
        ),
      }
    );
  }
  let _0x46d869 = _0x4f8a26["clone"]()["sub"](_0x3b70a9["point"]);
  if (_0x46d869["lengthSq"]()) {
    for (let _0x41eccf of _0x3b70a9["bundle"]["entities"])
      if (
        ((_0x41eccf["position"] = new _0x18fd38["Vector3"](..._0x41eccf["position"])
          ["add"](_0x46d869)
          ["toArray"]()),
        _0x41eccf["type"] === "dimension")
      ) {
        for (let _0x58a98b of _0x41eccf["endpoints"])
          _0x58a98b["point"] = new _0x18fd38["Vector3"](..._0x58a98b["point"])
            ["add"](_0x46d869)
            ["toArray"]();
      }
    for (let _0x18662c of _0x3b70a9["objects"]) _0x18662c["position"]["add"](_0x46d869);
    (_0x3b70a9["point"]["copy"](_0x4f8a26),
      _0x151164["viewport"]["queuePreviewContacts"](
        _0x3b70a9["bundle"]["entities"],
        _0x3b70a9["state"],
      ));
  }
  return _0x3b70a9;
}
function ft(_0x2c3e17, _0x3ce209, _0x1c1ace, _0x716117 = "粘贴对象") {
  _0x2c3e17["doc"]["transact"](_0x716117, (_0x3cf30e) => {
    for (let [_0x4cddd7, _0x2842f1] of Object["entries"](_0x3ce209["definitions"])) {
      if (
        _0x3cf30e["definitions"][_0x4cddd7] &&
        _0x3cf30e["definitions"][_0x4cddd7]["meshHash"] !== _0x2842f1["meshHash"]
      )
        throw Error("复制的组件版本与工程冲突");
      _0x3cf30e["definitions"][_0x4cddd7] = structuredClone(_0x2842f1);
    }
    for (let [_0x57d2af, _0x17cc0f] of Object["entries"](_0x3ce209["materials"])) {
      if (
        _0x3cf30e["materials"][_0x57d2af] &&
        JSON["stringify"](_0x3cf30e["materials"][_0x57d2af]) !== JSON["stringify"](_0x17cc0f)
      )
        throw Error("复制的材质ID与工程冲突：" + _0x57d2af);
      _0x3cf30e["materials"][_0x57d2af] = structuredClone(_0x17cc0f);
    }
    (Object["assign"](_0x3cf30e["assets"], structuredClone(_0x3ce209["assets"])),
      _0x3cf30e["entities"]["push"](..._0x1c1ace["entities"]),
      _0x3cf30e["connections"]["push"](..._0x1c1ace["connections"]),
      _0x3cf30e["assemblyNodes"]["push"](..._0x1c1ace["assemblyNodes"]));
  });
}
function Nt(_0x24a834, { clipboard: _0x55b5d4 }) {
  let _0x37b4ed = new _0x18fd38["Vector3"](..._0x55b5d4["anchor"]),
    _0x8dcd5a = _0x55b5d4["entities"]["filter"](
      (_0x3b043b) => _0x55b5d4["definitions"][_0x3b043b["componentId"]]?.["kind"] === "profile",
    ),
    _0x243b1a =
      _0x8dcd5a["map"]((_0xec4084) => ({
        entity: _0xec4084,
        distance: Math["min"](
          ...[0x0, 0x1]["map"]((_0x31bf1a) =>
            new _0x18fd38["Vector3"](..._0x55b5d4["anchor"])["distanceTo"](
              _0x31bf1a
                ? _0x3cca28(_0xec4084, _0x55b5d4["definitions"][_0xec4084["componentId"]])["end"]
                : _0x3cca28(_0xec4084, _0x55b5d4["definitions"][_0xec4084["componentId"]])["start"],
            ),
          ),
        ),
      }))["sort"](
        (_0x4451d8, _0x59f5ce) =>
          _0x4451d8["distance"] - _0x59f5ce["distance"] ||
          _0x4451d8["entity"]["id"]["localeCompare"](_0x59f5ce["entity"]["id"]),
      )[0x0]?.["entity"] || null,
    _0x10e8a8 = _0x24a834["input"]["point"]()["point"]["clone"](),
    _0x4077cf = null,
    _0x3b6d02 = null,
    _0x294f14 = _0x10e8a8["clone"](),
    _0x34b6df = {
      hint: "粘贴对象跟随鼠标\x20·\x20单击放置\x20·\x20Esc取消",
      noAutoAxis: !0x0,
      get base() {
        return _0x294f14;
      },
      start() {
        _0x34b6df["move"]({ point: _0x10e8a8 });
      },
      move(_0x3bee1a) {
        ((_0x10e8a8 = _0x3bee1a["point"]["clone"]()),
          ["grid", "plane"]["includes"](_0x3bee1a["kind"]) &&
            (_0x24a834["viewport"]["setRay"](
              _0x24a834["input"]["pointer"]["x"],
              _0x24a834["input"]["pointer"]["y"],
            ),
            (_0x10e8a8 =
              _0x24a834["viewport"]["ray"]["ray"]["intersectPlane"](
                new _0x18fd38["Plane"]()["setFromNormalAndCoplanarPoint"](
                  _0x24a834["viewport"]["camera"]["getWorldDirection"](new _0x18fd38["Vector3"]()),
                  _0x294f14,
                ),
                new _0x18fd38["Vector3"](),
              ) || _0x10e8a8)));
        let _0x41fc05 = {
          ..._0x24a834["doc"]["state"],
          definitions:
            _0x3b6d02?.["source"] === _0x24a834["doc"]["state"]
              ? _0x3b6d02["state"]["definitions"]
              : { ..._0x24a834["doc"]["state"]["definitions"], ..._0x55b5d4["definitions"] },
        };
        if (_0x243b1a && _0x24a834["input"]["snap"]) {
          let _0x3ff62c = _0x10e8a8["clone"]()["sub"](_0x37b4ed),
            _0x5c8839 = Je(_0x41fc05, _0x243b1a, _0x3ff62c, {
              grab: _0x37b4ed,
              reference: _0x3bee1a,
              tolerance: _0x24a834["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
              axisLock: _0x24a834["input"]["axis"],
              axisBaseDelta: _0x294f14["clone"]()["sub"](_0x37b4ed),
              faceSlide: !0x1,
              previousCoplanarTargetId: _0x4077cf,
            });
          ((_0x4077cf =
            _0x5c8839["feedback"]?.["kind"] === "coplanar"
              ? _0x5c8839["feedback"]["targetId"]
              : null),
            (_0x34b6df["preventCommit"] = !!_0x5c8839["preventCommit"]),
            (_0x34b6df["snapFeedback"] = _0x5c8839["feedback"] || null));
          let _0x56c481 = _0x5c8839["delta"]["clone"]();
          if (!_0x3bee1a || ["plane", "grid", "axis", "soft-axis"]["includes"](_0x3bee1a["kind"]))
            for (let _0x2ff511 = 0x0; _0x2ff511 < 0x3; _0x2ff511++) {
              if (
                (_0x24a834["input"]["axis"] &&
                  Math["abs"](_0x24a834["input"]["axis"][_0x2ff511]) < 0.5) ||
                (!!_0x5c8839["reason"] &&
                  (_0x5c8839["kind"] === "midpoint" ||
                    _0x5c8839["kind"] === "coplanar" ||
                    _0x5c8839["kind"] === "aligned" ||
                    Math["abs"](
                      _0x56c481["getComponent"](_0x2ff511) - _0x3ff62c["getComponent"](_0x2ff511),
                    ) > 0.0001))
              )
                continue;
              let _0x41823c = _0x243b1a["position"][_0x2ff511];
              _0x56c481["setComponent"](
                _0x2ff511,
                Math["round"]((_0x41823c + _0x56c481["getComponent"](_0x2ff511)) * 0x2) / 0x2 -
                  _0x41823c,
              );
            }
          (_0x10e8a8["copy"](_0x37b4ed)["add"](_0x56c481),
            (_0x34b6df["faceSnap"] = _0x5c8839["reason"]
              ? {
                  point: _0x5c8839["snapPoint"] || _0x10e8a8["clone"](),
                  label: _0x5c8839["reason"],
                  marker: !!_0x5c8839["snapPoint"],
                }
              : null));
        } else
          ((_0x4077cf = null),
            (_0x34b6df["faceSnap"] = null),
            (_0x34b6df["snapFeedback"] = null),
            (_0x34b6df["preventCommit"] = !0x1));
        ((_0x3b6d02 = ut(_0x24a834, _0x55b5d4, _0x10e8a8, _0x3b6d02)),
          _0x24a834["viewport"]["previewLine"](
            _0x294f14,
            _0x10e8a8,
            tt(_0x10e8a8["clone"]()["sub"](_0x294f14)),
            { preserve: !0x0, dashed: !0x0 },
          ),
          _0x24a834["viewport"]["dimensions"]["setPastePreview"](
            _0x3b6d02["bundle"]["entities"]["filter"](
              (_0x1db06e) => _0x1db06e["type"] === "dimension",
            ),
          ));
      },
      up(_0x2cfb09) {
        if ((_0x34b6df["move"](_0x2cfb09), _0x34b6df["preventCommit"]))
          throw Error(_0x34b6df["faceSnap"]?.["label"] || "当前连接位置不可放置");
        let _0x3c8f1e = nt(_0x55b5d4, _0x10e8a8);
        (ft(_0x24a834, _0x55b5d4, _0x3c8f1e),
          _0x24a834["input"]["activate"]("select"),
          _0x24a834["doc"]["select"](_0x3c8f1e["entities"]["map"]((_0xf0d727) => _0xf0d727["id"])));
      },
      cancel() {
        ((_0x34b6df["snapFeedback"] = null),
          _0x24a834["viewport"]["clearPreview"](),
          _0x24a834["viewport"]["dimensions"]["setPastePreview"]([]));
      },
    };
  return _0x34b6df;
}
import * as _0x3785bc from "three";
var pt = [
  ["slot", "插槽固定", "板边入槽"],
  ["inset", "内嵌固定", "与框面齐平"],
  ["overlay", "平铺固定", "覆盖框外表面"],
];
function Ee(_0x498ba6, _0x4a4358, _0x5c9c0c = _0x4306d5, _0x4e1f8e = 0x18) {
  let _0x4811a8 = _0x5c9c0c / 0x2,
    _0x1d7f37 = [];
  for (let _0x3235eb = 0x0; _0x3235eb < _0x4e1f8e; _0x3235eb++) {
    let _0x85d571 = (-_0x3235eb / _0x4e1f8e) * Math["PI"] * 0x2;
    _0x1d7f37["push"]([
      Math["round"]((_0x498ba6 + _0x4811a8 * Math["cos"](_0x85d571)) * 0x2710) / 0x2710,
      Math["round"]((_0x4a4358 + _0x4811a8 * Math["sin"](_0x85d571)) * 0x2710) / 0x2710,
    ]);
  }
  return _0x1d7f37;
}
var ot = ["下", "右", "上", "左"];
function Gt(_0x719c17) {
  let _0x16638b = _0x719c17["boardSurface"];
  if (_0x16638b["mode"] !== "inset" || _0x16638b["fastenerType"] !== "shelf-support") return "";
  let _0x239dd3 =
      (_0x16638b["basePose"]?.["position"] || _0x719c17["position"])["reduce"](
        (_0xdd385b, _0x41f0d7, _0x3d646c) =>
          _0xdd385b + _0x41f0d7 * _0x16638b["frame"]["axes"]["n"][_0x3d646c],
        0x0,
      ) + _0x16638b["thickness"],
    _0x2ab10b = Number(_0x3f30d2(_0x239dd3 - _0x16638b["frame"]["plane"]));
  return Math["abs"](_0x2ab10b) < 0.05
    ? "板面与框架正面齐平"
    : "板面相对框架正面" +
        (_0x2ab10b > 0x0 ? "突出" : "内退") +
        "\x20" +
        Math["abs"](_0x2ab10b) +
        "\x20mm";
}
function rt(_0x5564ab, { newBoard: _0x3fc759 = !0x1 } = {}) {
  let _0x23ce74 =
    _0x5564ab["autoFasteners"] ||
    (_0x3fc759 ? _0x38562c() : { version: 0x1, enabled: !0x1, counts: [0x1, 0x1, 0x1, 0x1] });
  return {
    mode: _0x5564ab["mode"],
    width: _0x5564ab["width"],
    height: _0x5564ab["height"],
    edgeOffsets: [...(_0x5564ab["edgeOffsets"] || [0x0, 0x0, 0x0, 0x0])],
    thickness: _0x5564ab["thickness"],
    fastenerType:
      _0x5564ab["fastenerType"] ||
      (_0x3fc759 && _0x5564ab["mode"] === "inset"
        ? "shelf-support"
        : _0x5564ab["mode"] === "slot"
          ? "slot-strip"
          : "board-fastener"),
    supportFace: _0x5564ab["supportFace"] || "front",
    clearance: _0x5564ab["clearance"],
    autoCuts: _0x5564ab["autoCuts"],
    insertions: structuredClone(_0x5564ab["insertions"]),
    slotEdges: structuredClone(_0x5564ab["slotEdges"] || null),
    slotPlane: _0x5564ab["slotPlane"],
    slotReference: _0x5564ab["slotReference"],
    manualCuts: structuredClone(_0x5564ab["manualCuts"] || {}),
    ...(_0x5564ab["userCutouts"]?.["length"]
      ? { userCutouts: structuredClone(_0x5564ab["userCutouts"]) }
      : {}),
    autoFasteners: {
      version: 0x1,
      enabled: _0x23ce74["enabled"],
      counts: [..._0x23ce74["counts"]],
    },
  };
}
function mt(_0x27cee0, _0x4fc387) {
  let _0x24c6a2 = Number(_0x4fc387);
  if (!Number["isFinite"](_0x24c6a2) || _0x24c6a2 <= 0x0 || _0x24c6a2 > 0x3e8)
    throw Error("四边缩边量须大于\x200\x20mm");
  if (
    !Number["isFinite"](_0x27cee0["width"]) ||
    !Number["isFinite"](_0x27cee0["height"]) ||
    _0x27cee0["width"] <= 0x2 * _0x24c6a2 ||
    _0x27cee0["height"] <= 0x2 * _0x24c6a2
  )
    throw Error("四边缩边量超过当前板面尺寸");
  return {
    ..._0x27cee0,
    width: Math["round"]((_0x27cee0["width"] - 0x2 * _0x24c6a2) * 0x2) / 0x2,
    height: Math["round"]((_0x27cee0["height"] - 0x2 * _0x24c6a2) * 0x2) / 0x2,
    edgeOffsets: _0x27cee0["edgeOffsets"]["map"](
      (_0x284c42) => Math["round"]((_0x284c42 - _0x24c6a2) * 0x2) / 0x2,
    ),
  };
}
function ht(
  _0x5c28be,
  _0x5f2825,
  _0x1b3381,
  {
    existing: _0x3ea48a = null,
    selectedPartKey: _0xd200ee = null,
    pieceSettings: _0x33c5b9 = null,
  } = {},
) {
  let _0x1a7f33 = _0x33c5b9
    ? structuredClone(_0x33c5b9)
    : _0x3ea48a
      ? structuredClone(
          _0x3ea48a["boardSurface"]["pieceFasteners"] ||
            Object["fromEntries"](
              _0x5c28be["doc"]["state"]["entities"]
                ["filter"](
                  (_0x3417a4) =>
                    _0x3417a4["id"] === _0x3ea48a["id"] ||
                    _0x3417a4["boardSegment"]?.["designId"] === _0x3ea48a["id"],
                )
                ["map"]((_0x156186) => [
                  _0x17253c(_0x156186, _0x3ea48a),
                  _0x37d5e7(_0x5c28be["doc"]["state"], _0x3ea48a, _0x156186),
                ]),
            ),
        )
      : null;
  _0x1a7f33 &&
    _0xd200ee &&
    _0x1a7f33[_0xd200ee] &&
    (_0x1a7f33[_0xd200ee] = {
      version: 0x1,
      enabled: _0x1b3381["autoFasteners"]["enabled"],
      counts: [..._0x1b3381["autoFasteners"]["counts"]],
    });
  let _0x148fb = _0x3ea48a ? _0x16a8eb(_0x3ea48a) : null;
  return (
    _0x148fb &&
      _0x5f2825["profileIds"]["some"](
        (_0x493c25, _0x53b321) =>
          _0x493c25 !== _0x3ea48a["boardSurface"]["frame"]["profileIds"][_0x53b321],
      ) &&
      ((_0x148fb = structuredClone(_0x148fb)),
      (_0x148fb["boardSurface"]["basePose"] = {
        position: [..._0x148fb["position"]],
        quaternion: [..._0x148fb["quaternion"]],
      })),
    _0xafba4b(
      _0x5c28be["doc"]["state"],
      _0x5f2825,
      { ...structuredClone(_0x1b3381), ...(_0x1a7f33 ? { pieceFasteners: _0x1a7f33 } : {}) },
      { existing: _0x148fb },
    )
  );
}
function Ut(_0x262e17, _0x488b29, _0x304297) {
  let _0x3ed42b = _0x16a8eb(_0x488b29),
    _0x4227f9 = rt(_0x488b29["boardSurface"]),
    _0x294683 = new _0x3785bc["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
      new _0x3785bc["Quaternion"](..._0x3ed42b["quaternion"]),
    ),
    _0x6b54ec = new _0x3785bc["Vector3"](..._0x3ed42b["position"])
      ["addScaledVector"](_0x294683, 0x2710)
      ["toArray"](),
    _0x44b934 = [];
  for (let _0xf2b8ff of _0x488b29["boardSurface"]["frame"]["edgeProfileIds"]
    ? _0x23740d(_0x262e17["doc"]["state"], { cameraPosition: _0x6b54ec })
    : _0x43ca0f(_0x262e17["doc"]["state"], { cameraPosition: _0x6b54ec })) {
    if (new _0x3785bc["Vector3"](..._0xf2b8ff["axes"]["n"])["dot"](_0x294683) < 0.999) continue;
    let _0x2812f6 = new _0x3785bc["Vector3"](..._0x3ed42b["position"])["dot"](
        new _0x3785bc["Vector3"](..._0xf2b8ff["axes"]["n"]),
      ),
      _0x1e8f54,
      _0xf2cd84;
    try {
      _0x1e8f54 = _0xe403c5(
        _0x262e17["doc"]["state"],
        _0x262e17["connectionRecipes"],
        _0xf2b8ff,
        _0x4227f9["mode"],
        {
          boardBottom: _0x2812f6,
          boardCenter: _0x2812f6 + _0x4227f9["thickness"] / 0x2,
          supportFace: _0x4227f9["supportFace"],
        },
      );
      let _0xdfcd32 = {
        ..._0x4227f9,
        slotEdges: _0x1e8f54["slotEdges"],
        slotPlane: _0x1e8f54["slotPlane"],
        slotReference: _0x1e8f54["slotReference"],
        insertions: _0x1e8f54["insertions"],
      };
      _0xf2cd84 = _0xafba4b(_0x262e17["doc"]["state"], _0xf2b8ff, _0xdfcd32);
    } catch {
      continue;
    }
    let _0x5952db = new _0x3785bc["Vector3"](..._0x3ed42b["position"])["add"](
        new _0x3785bc["Vector3"](_0x4227f9["width"] / 0x2, _0x4227f9["height"] / 0x2, 0x0)[
          "applyQuaternion"
        ](new _0x3785bc["Quaternion"](..._0x3ed42b["quaternion"])),
      ),
      _0x42ca7e = new _0x3785bc["Vector3"](..._0xf2cd84["position"])["add"](
        new _0x3785bc["Vector3"](_0x4227f9["width"] / 0x2, _0x4227f9["height"] / 0x2, 0x0)[
          "applyQuaternion"
        ](new _0x3785bc["Quaternion"](..._0xf2cd84["quaternion"])),
      );
    _0x5952db["distanceTo"](_0x42ca7e) > 0.75 ||
      Math["abs"](
        new _0x3785bc["Quaternion"](..._0x3ed42b["quaternion"])["dot"](
          new _0x3785bc["Quaternion"](..._0xf2cd84["quaternion"]),
        ),
      ) < 0.999 ||
      _0x44b934["push"]({
        frame: _0xf2b8ff,
        params: {
          ..._0x304297,
          slotEdges: _0x1e8f54["slotEdges"],
          slotPlane: _0x1e8f54["slotPlane"],
          slotReference: _0x1e8f54["slotReference"],
          insertions: _0x1e8f54["insertions"],
        },
      });
  }
  if (_0x44b934["length"] !== 0x1)
    throw Error(
      _0x44b934["length"]
        ? "当前位置存在多个可匹配框架，请先确认板面宿主"
        : "当前板面没有唯一的真实四边支撑框架；请将副本放到对应框架后再修改或配置固定件",
    );
  return _0x44b934[0x0];
}
function Yt(
  _0x5093d2,
  _0x338a65,
  {
    onChange: _0x275ebd = () => {},
    onError: _0x11f5ee = () => {},
    showModes: _0x197cd2 = !0x0,
    cardsFirst: _0x553bb8 = !0x0,
    modeDefaults: _0x1d1984 = null,
  } = {},
) {
  let _0x31bef4 = rt(_0x338a65),
    _0x2f35f7 = { valid: !0x0 },
    _0x560e09 = null,
    _0x5e8c73 = () => {
      _0x2f35f7["valid"] =
        Number["isFinite"](_0x31bef4["width"]) &&
        _0x31bef4["width"] > 0x0 &&
        Number["isFinite"](_0x31bef4["height"]) &&
        _0x31bef4["height"] > 0x0 &&
        Number["isFinite"](_0x31bef4["thickness"]) &&
        _0x31bef4["thickness"] > 0x0 &&
        Number["isFinite"](_0x31bef4["clearance"]) &&
        _0x31bef4["clearance"] >= 0x0 &&
        _0x31bef4["edgeOffsets"]["every"](
          (_0x46e7db) => Number["isFinite"](_0x46e7db) && Math["abs"](_0x46e7db) <= 0x186a0,
        ) &&
        Object["values"](_0x31bef4["manualCuts"])["every"](
          (_0x5bc9e7) =>
            !Object["keys"](_0x5bc9e7)["length"] ||
            (Number["isFinite"](_0x5bc9e7["width"]) &&
              Number["isFinite"](_0x5bc9e7["height"]) &&
              _0x5bc9e7["width"] > 0x0 &&
              _0x5bc9e7["height"] > 0x0),
        ) &&
        _0x31bef4["autoFasteners"]["counts"]["every"](
          (_0x5437e1) =>
            Number["isInteger"](_0x5437e1) &&
            _0x5437e1 >= 0x0 &&
            _0x5437e1 <= (_0x31bef4["fastenerType"] === "slot-strip" ? 0x1 : 0x14),
        );
      try {
        let _0x1523fe = _0x3b72d7(_0x31bef4["width"], _0x31bef4["height"]);
        _0x560e09 &&
          (_0x560e09["textContent"] =
            "原板\x201220\x20×\x202440\x20mm\x20·\x20预计\x20" +
            _0x1523fe["count"] +
            "\x20块（" +
            _0x1523fe["width"] +
            "\x20×\x20" +
            _0x1523fe["height"] +
            "\x20排向）");
      } catch (_0x283d40) {
        ((_0x2f35f7["valid"] = !0x1),
          _0x560e09 && (_0x560e09["textContent"] = _0x283d40["message"]));
      }
      _0x275ebd(_0x31bef4, _0x2f35f7["valid"]);
    },
    _0x318c96 = () => {
      _0x5093d2["replaceChildren"]();
      let _0x51d89b = null;
      if (_0x197cd2) {
        _0x51d89b = _0x2b8310("div", { class: "board-surface-cards" });
        for (let [_0x3e8317, _0xe26b38, _0x5ef08c] of pt) {
          let _0x2766ff = _0x2b8310(
            "button",
            {
              type: "button",
              class: "board-surface-card" + (_0x3e8317 === _0x31bef4["mode"] ? "\x20active" : ""),
              onclick: () => {
                try {
                  if (_0x1d1984 && _0x3e8317 !== _0x31bef4["mode"]) {
                    let _0x28dec0 = _0x1d1984(_0x3e8317);
                    Object["assign"](_0x31bef4, _0x28dec0, {
                      manualCuts: _0x31bef4["manualCuts"],
                      autoFasteners: structuredClone(_0x28dec0["autoFasteners"]),
                    });
                  }
                  ((_0x31bef4["mode"] = _0x3e8317), _0x318c96(), _0x5e8c73());
                } catch (_0x2bf5b0) {
                  _0x11f5ee(_0x2bf5b0);
                }
              },
            },
            _0x2b8310("strong", { text: _0xe26b38 }),
            _0x2b8310("small", { text: _0x5ef08c }),
          );
          _0x51d89b["append"](_0x2766ff);
        }
        _0x553bb8 && _0x5093d2["append"](_0x51d89b);
      }
      let _0x5b80c3 = _0x2b8310("div", { class: "board-surface-fields" });
      for (let [_0x1c5ad7, _0x41de4] of [
        ["width", "宽度"],
        ["height", "高度"],
        ["thickness", "厚度"],
        ["clearance", "切角余量"],
      ]) {
        let _0x4e43db = _0x2b8310("input", {
          type: "number",
          step: "0.5",
          min: _0x1c5ad7 === "clearance" ? "0" : "0.5",
          value: _0x3f30d2(_0x31bef4[_0x1c5ad7]),
          "aria-label": _0x41de4 + "\x20mm",
        });
        ((_0x4e43db["oninput"] = () => {
          ((_0x31bef4[_0x1c5ad7] =
            _0x4e43db["value"]["trim"]() === ""
              ? NaN
              : Math["round"](Number(_0x4e43db["value"]) * 0x2) / 0x2),
            _0x5e8c73());
        }),
          (_0x4e43db["onchange"] = () => {
            Number["isFinite"](_0x31bef4[_0x1c5ad7]) &&
              (_0x4e43db["value"] = _0x3f30d2(_0x31bef4[_0x1c5ad7]));
          }),
          _0x5b80c3["append"](
            _0x2b8310("label", {}, _0x2b8310("span", { text: _0x41de4 + "\x20mm" }), _0x4e43db),
          ));
      }
      (_0x5093d2["append"](_0x5b80c3), _0x51d89b && !_0x553bb8 && _0x5093d2["append"](_0x51d89b));
      let _0x2fbb4c = _0x2b8310("input", {
          type: "number",
          min: "0.5",
          step: "0.5",
          value: "1",
          "aria-label": "四边各缩\x20mm",
        }),
        _0x3f180f = _0x2b8310("button", {
          type: "button",
          class: "board-secondary-btn",
          text: "四边同时缩边",
          onclick: () => {
            try {
              (Object["assign"](_0x31bef4, mt(_0x31bef4, _0x2fbb4c["value"])),
                _0x318c96(),
                _0x5e8c73());
            } catch (_0x599cbf) {
              _0x11f5ee(_0x599cbf);
            }
          },
        });
      _0x5093d2["append"](
        _0x2b8310(
          "div",
          { class: "board-surface-fields\x20board-inset-row" },
          _0x2b8310("label", {}, _0x2b8310("span", { text: "四边各缩\x20mm" }), _0x2fbb4c),
          _0x3f180f,
        ),
      );
      let _0x1f461f = _0x2b8310("p", { class: "board-surface-note" });
      _0x560e09 = _0x1f461f;
      try {
        let _0x4f1ef0 = _0x3b72d7(_0x31bef4["width"], _0x31bef4["height"]);
        _0x1f461f["textContent"] =
          "原板\x201220\x20×\x202440\x20mm\x20·\x20预计\x20" +
          _0x4f1ef0["count"] +
          "\x20块（" +
          _0x4f1ef0["width"] +
          "\x20×\x20" +
          _0x4f1ef0["height"] +
          "\x20排向）";
      } catch (_0x435884) {
        _0x1f461f["textContent"] = _0x435884["message"];
      }
      _0x5093d2["append"](_0x1f461f);
      let _0x3ad033 = _0x2b8310("input", { type: "checkbox" });
      ((_0x3ad033["checked"] = _0x31bef4["autoCuts"]),
        (_0x3ad033["onchange"] = () => {
          ((_0x31bef4["autoCuts"] = _0x3ad033["checked"]), _0x5e8c73());
        }),
        _0x5093d2["append"](
          _0x2b8310(
            "label",
            { class: "board-surface-check" },
            _0x3ad033,
            _0x2b8310("span", {
              text: "按立柱自动开缺（四角\x20/\x20边中段\x20/\x20内部孔），默认留\x201\x20mm",
            }),
          ),
        ));
      let _0x491a3a = _0x2b8310("div", { class: "board-cut-grid" });
      _0x491a3a["append"](
        _0x2b8310("span", {}),
        _0x2b8310("span", { class: "board-cut-head", text: "横切\x20mm" }),
        _0x2b8310("span", { class: "board-cut-head", text: "纵切\x20mm" }),
      );
      for (let [_0x2cbd02, _0x12c9de] of [
        ["bl", "左下"],
        ["br", "右下"],
        ["tr", "右上"],
        ["tl", "左上"],
      ]) {
        _0x491a3a["append"](_0x2b8310("span", { class: "board-cut-name", text: _0x12c9de }));
        for (let [_0x124b95, _0x2bece6] of [
          ["width", "横"],
          ["height", "纵"],
        ]) {
          let _0x3252d6 = _0x2b8310("input", {
            type: "number",
            min: "0",
            step: "0.5",
            placeholder: "不切",
            "aria-label": "" + _0x12c9de + _0x2bece6 + "切角\x20mm",
            value:
              _0x31bef4["manualCuts"][_0x2cbd02]?.[_0x124b95] === void 0x0
                ? ""
                : _0x3f30d2(_0x31bef4["manualCuts"][_0x2cbd02][_0x124b95]),
          });
          ((_0x3252d6["oninput"] = () => {
            ((_0x31bef4["manualCuts"][_0x2cbd02] ??= {}),
              _0x3252d6["value"]["trim"]() === ""
                ? delete _0x31bef4["manualCuts"][_0x2cbd02][_0x124b95]
                : (_0x31bef4["manualCuts"][_0x2cbd02][_0x124b95] =
                    Math["round"](Number(_0x3252d6["value"]) * 0x2) / 0x2),
              _0x5e8c73());
          }),
            (_0x3252d6["onchange"] = () => {
              _0x31bef4["manualCuts"][_0x2cbd02]?.[_0x124b95] !== void 0x0 &&
                (_0x3252d6["value"] = _0x3f30d2(_0x31bef4["manualCuts"][_0x2cbd02][_0x124b95]));
            }),
            _0x491a3a["append"](_0x3252d6));
        }
      }
      if (
        (_0x5093d2["append"](_0x491a3a),
        _0x31bef4["mode"] === "inset" && _0x31bef4["fastenerType"] === "board-fastener")
      ) {
        let _0x274dad = _0x2b8310("button", {
          type: "button",
          text: "将旧\x20L\x20固定件转换为独立层板托",
          onclick: () => {
            ((_0x31bef4["fastenerType"] = "shelf-support"), _0x318c96(), _0x5e8c73());
          },
        });
        _0x5093d2["append"](
          _0x2b8310("p", {
            class: "board-surface-note",
            text: "旧板面保留原\x20L\x20固定件；转换会在应用时按板托实际槽位重新安装。",
          }),
          _0x274dad,
        );
      }
      if (_0x31bef4["mode"] === "slot" && _0x31bef4["fastenerType"] === "board-fastener") {
        let _0x5a2483 = _0x2b8310("button", {
          type: "button",
          text: "将旧\x20L\x20固定件转换为承板条",
          onclick: () => {
            let _0x44e046 = _0x1d1984?.("slot");
            if (!_0x44e046?.["slotEdges"]) throw Error("缺少真实槽位，无法转换承板条");
            ((_0x31bef4["fastenerType"] = "slot-strip"),
              (_0x31bef4["slotEdges"] = _0x44e046["slotEdges"]),
              (_0x31bef4["autoFasteners"]["counts"] = _0x31bef4["autoFasteners"]["counts"]["map"](
                (_0x361ec4) => Math["min"](_0x361ec4, 0x1),
              )),
              _0x318c96(),
              _0x5e8c73());
          },
        });
        _0x5093d2["append"](
          _0x2b8310("p", {
            class: "board-surface-note",
            text: "现有板面仍保留旧\x20L\x20件；转换后按真实槽型、板厚与板边长度重新安装承板条。",
          }),
          _0x5a2483,
        );
      }
      if (_0x31bef4["mode"] === "overlay") {
        let _0x45f7a5 = [
            { id: "board-fastener", title: "板面\x20L\x20固定件", desc: "背面角码托紧" },
            { id: "acrylic-screw", title: "亚克力平铺固定", desc: "打孔+半圆头+T螺母" },
          ],
          _0x2f3152 =
            _0x31bef4["fastenerType"] === "acrylic-screw" ? "acrylic-screw" : "board-fastener",
          _0x3d1a6b = _0x2b8310("div", { class: "board-overlay-cards" });
        for (let _0x4e31a3 of _0x45f7a5) {
          let _0x2d3609 = _0x2f3152 === _0x4e31a3["id"];
          _0x3d1a6b["append"](
            _0x2b8310(
              "button",
              {
                type: "button",
                class: "board-surface-card" + (_0x2d3609 ? "\x20active" : ""),
                "data-overlay-method": _0x4e31a3["id"],
                onclick: () => {
                  _0x2f3152 !== _0x4e31a3["id"] &&
                    ((_0x31bef4["fastenerType"] = _0x4e31a3["id"]),
                    _0x31bef4["fastenerType"] === "acrylic-screw" && _0x31bef4["thickness"] >= 0xf
                      ? (_0x31bef4["thickness"] = 0x5)
                      : _0x31bef4["fastenerType"] === "board-fastener" &&
                        _0x31bef4["thickness"] <= 0xa &&
                        (_0x31bef4["thickness"] = _0x1d1984?.("overlay")?.["thickness"] ?? 0x12),
                    _0x318c96(),
                    _0x5e8c73());
                },
              },
              _0x2b8310("strong", { text: _0x4e31a3["title"] }),
              _0x2b8310("small", { text: _0x4e31a3["desc"] }),
            ),
          );
        }
        if (
          (_0x5093d2["append"](
            _0x2b8310(
              "div",
              { class: "board-section" },
              _0x2b8310("div", { class: "board-section-label", text: "平铺固定方式" }),
              _0x3d1a6b,
            ),
          ),
          _0x31bef4["fastenerType"] === "acrylic-screw")
        ) {
          let _0x811b83 = _0x6af70a("2020", _0x31bef4["thickness"]),
            _0x5863f7 = _0x6af70a("3030", _0x31bef4["thickness"]),
            _0x19a9fb = _0x6af70a("4040", _0x31bef4["thickness"]);
          _0x5093d2["append"](
            _0x2b8310("p", {
              class: "board-surface-note",
              text:
                "通孔\x20Ø" +
                _0x4306d5 +
                "\x20·\x2020型材配\x20M5×" +
                _0x811b83["screwLengthMm"] +
                "+20M5\x20·\x2030配\x20M5×" +
                _0x5863f7["screwLengthMm"] +
                "+30M5\x20·\x2040配\x20M5×" +
                _0x19a9fb["screwLengthMm"] +
                "+40M5",
            }),
          );
        }
      }
      if (_0x31bef4["mode"] === "inset" && _0x31bef4["fastenerType"] === "shelf-support") {
        let _0x4f4001 = _0x2b8310("select", { "aria-label": "层板托安装面" });
        for (let [_0x533494, _0x55cb77] of [
          ["front", "正装"],
          ["reverse", "反装"],
        ])
          _0x4f4001["append"](_0x2b8310("option", { value: _0x533494, text: _0x55cb77 }));
        ((_0x4f4001["value"] = _0x31bef4["supportFace"]),
          (_0x4f4001["onchange"] = () => {
            let _0x12aea6 = _0x1d1984?.("inset")["thickness"],
              _0x2a25bf = { 0xc: 0x3, 0x12: 0x7, 0x15: 0xb }[_0x12aea6];
            (_0x2a25bf &&
              ((_0x31bef4["supportFace"] === "front" && _0x31bef4["thickness"] === _0x12aea6) ||
                (_0x31bef4["supportFace"] === "reverse" && _0x31bef4["thickness"] === _0x2a25bf)) &&
              (_0x31bef4["thickness"] = _0x4f4001["value"] === "reverse" ? _0x2a25bf : _0x12aea6),
              (_0x31bef4["supportFace"] = _0x4f4001["value"]),
              _0x318c96(),
              _0x5e8c73());
          }),
          _0x5093d2["append"](
            _0x2b8310(
              "label",
              { class: "board-surface-check" },
              _0x2b8310("span", { text: "层板托安装面" }),
              _0x4f4001,
            ),
          ));
      }
      let _0x5b48d9 = _0x2b8310("input", { type: "checkbox" });
      _0x5b48d9["checked"] = _0x31bef4["autoFasteners"]["enabled"];
      let _0x442f13 = _0x2b8310("strong", {
          text:
            "共\x20" +
            _0x181b2b(_0x31bef4["autoFasteners"]) +
            "\x20" +
            (_0x31bef4["fastenerType"] === "slot-strip" ? "根" : "套"),
        }),
        _0x1cbbac = _0x2b8310("div", { class: "board-count-grid" });
      ((_0x5b48d9["onchange"] = () => {
        ((_0x31bef4["autoFasteners"]["enabled"] = _0x5b48d9["checked"]),
          (_0x442f13["textContent"] =
            "共\x20" +
            _0x181b2b(_0x31bef4["autoFasteners"]) +
            "\x20" +
            (_0x31bef4["fastenerType"] === "slot-strip" ? "根" : "套")),
          _0x1cbbac["querySelectorAll"]("input")["forEach"](
            (_0x3a30d6) => (_0x3a30d6["disabled"] = !_0x5b48d9["checked"]),
          ),
          _0x5e8c73());
      }),
        _0x5093d2["append"](
          _0x2b8310(
            "label",
            { class: "board-surface-check" },
            _0x5b48d9,
            _0x2b8310("span", {
              text:
                _0x31bef4["fastenerType"] === "slot-strip"
                  ? "自动配置承板卡槽条"
                  : _0x31bef4["fastenerType"] === "shelf-support"
                    ? "自动配置独立层板托"
                    : _0x31bef4["fastenerType"] === "acrylic-screw"
                      ? "自动配置亚克力螺丝+T螺母"
                      : "自动配置板面\x20L\x20固定件",
            }),
            _0x442f13,
          ),
        ));
      for (let _0x344b35 = 0x0; _0x344b35 < 0x4; _0x344b35++) {
        let _0x50f550 = _0x2b8310("input", {
          type: "number",
          min: "0",
          max: _0x31bef4["fastenerType"] === "slot-strip" ? "1" : "20",
          step: "1",
          value: _0x31bef4["autoFasteners"]["counts"][_0x344b35],
          "aria-label": ot[_0x344b35] + "边固定件套数",
        });
        ((_0x50f550["disabled"] = !_0x5b48d9["checked"]),
          (_0x50f550["oninput"] = () => {
            ((_0x31bef4["autoFasteners"]["counts"][_0x344b35] =
              _0x50f550["value"]["trim"]() === "" ? NaN : Number(_0x50f550["value"])),
              (_0x442f13["textContent"] =
                "共\x20" +
                _0x181b2b(_0x31bef4["autoFasteners"]) +
                "\x20" +
                (_0x31bef4["fastenerType"] === "slot-strip" ? "根" : "套")),
              _0x5e8c73());
          }),
          _0x1cbbac["append"](
            _0x2b8310("label", {}, _0x2b8310("span", { text: ot[_0x344b35] + "边" }), _0x50f550),
          ));
      }
      (_0x5093d2["append"](_0x1cbbac),
        _0x31bef4["fastenerType"] === "shelf-support" &&
          _0x5093d2["append"](
            _0x2b8310("button", {
              type: "button",
              class: "board-secondary-btn",
              text: "恢复层板托默认套数",
              onclick: () => {
                ((_0x31bef4["autoFasteners"] = _0x38562c()), _0x318c96(), _0x5e8c73());
              },
            }),
          ),
        _0x31bef4["slotReference"] &&
          _0x5093d2["append"](
            _0x2b8310("p", {
              class: "board-surface-note",
              text: "槽位为参考装配，实际安装请以发货型材及配件为准。",
            }),
          ));
    };
  return (
    _0x318c96(),
    {
      params: _0x31bef4,
      get valid() {
        return _0x2f35f7["valid"];
      },
      refreshSheet() {
        let _0x262583 = _0x5093d2["querySelector"](".board-surface-note");
        if (_0x262583)
          try {
            let _0x1d4a9c = _0x3b72d7(_0x31bef4["width"], _0x31bef4["height"]);
            _0x262583["textContent"] =
              "原板\x201220\x20×\x202440\x20mm\x20·\x20预计\x20" + _0x1d4a9c["count"] + "\x20块";
          } catch (_0x5f0715) {
            _0x262583["textContent"] = _0x5f0715["message"];
          }
      },
    }
  );
}
function bt(_0x1afcb6, _0x195920, _0x2e0faa, _0x7f0941 = null) {
  if (
    !_0x195920 ||
    _0x195920["boardSurface"]?.["mode"] !== "overlay" ||
    _0x2e0faa?.["mode"] !== "overlay"
  )
    return !0x1;
  let _0x1a714b = _0x195920["boardSurface"]["frame"];
  if (
    _0x1a714b?.["axes"]?.["n"] &&
    Array["isArray"](_0x195920["position"]) &&
    Array["isArray"](_0x195920["quaternion"])
  ) {
    let _0x456dbb = new _0x3785bc["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
        new _0x3785bc["Quaternion"](..._0x195920["quaternion"]),
      ),
      _0x4bc2ae = new _0x3785bc["Vector3"](..._0x1a714b["axes"]["n"]);
    if (
      _0x456dbb["dot"](_0x4bc2ae) < 0.999 ||
      (Number["isFinite"](_0x1a714b["plane"]) &&
        Math["abs"](
          new _0x3785bc["Vector3"](..._0x195920["position"])["dot"](_0x4bc2ae) - _0x1a714b["plane"],
        ) > 0x1)
    )
      return !0x1;
  }
  if (
    !_0x1afcb6["entities"]["filter"](
      (_0x3ebe93) => _0x3ebe93["boardFastenerMount"]?.["boardId"] === _0x195920["id"],
    )["length"]
  )
    return !0x1;
  let _0x879730 = _0x195920["boardSurface"]["fastenerType"] || "board-fastener",
    _0x14b821 = _0x2e0faa["fastenerType"] || "board-fastener";
  if (_0x879730 !== _0x14b821) return !0x1;
  let _0xa1f78e = _0x7f0941 || _0x17253c(_0x195920, _0x195920),
    _0x779d5c =
      _0x195920["boardSurface"]["pieceFasteners"]?.[_0xa1f78e] ||
      _0x37d5e7(_0x1afcb6, _0x195920, _0x195920),
    _0x235201 = _0x2e0faa["autoFasteners"];
  return !_0x779d5c ||
    !_0x235201 ||
    !!_0x779d5c["enabled"] != !!_0x235201["enabled"] ||
    !Array["isArray"](_0x779d5c["counts"]) ||
    !Array["isArray"](_0x235201["counts"]) ||
    _0x779d5c["counts"]["length"] !== 0x4 ||
    _0x235201["counts"]["length"] !== 0x4
    ? !0x1
    : _0x779d5c["counts"]["every"](
        (_0x1dc5bb, _0x1b8356) => _0x1dc5bb === _0x235201["counts"][_0x1b8356],
      );
}
function Et(_0x6444e, _0x24f32b, _0x269ed2, _0x55ab74) {
  let _0x5dd83f = _0x269ed2[0x0],
    _0x328050 = _0x16a8eb(_0x5dd83f),
    _0x5e8bb6 = new _0x3785bc["Vector3"](..._0x328050["position"]),
    _0x38583d = new _0x3785bc["Quaternion"](..._0x328050["quaternion"])["invert"](),
    _0x5d1f7d = new Map(
      _0x269ed2["map"]((_0x25628a) => [_0x17253c(_0x25628a, _0x5dd83f), _0x25628a]),
    ),
    _0x4df648 = {},
    _0x2b80e9 = [],
    _0x1e57f8 = [],
    _0xe1fce2 = _0x24f32b["boardSurface"]?.["pieceFasteners"];
  if (_0xe1fce2 && _0x5dd83f["boardSurface"]?.["pieceFasteners"]) {
    for (let [_0x4eb93a, _0x425681] of Object["entries"](
      _0x5dd83f["boardSurface"]["pieceFasteners"],
    ))
      _0xe1fce2[_0x4eb93a]?.["skippedKeys"] &&
        (_0x425681["skippedKeys"] = [..._0xe1fce2[_0x4eb93a]["skippedKeys"]]);
  }
  for (let _0x2aaa95 of _0x55ab74) {
    if (_0x2aaa95["locked"]) throw Error("请先解除自动固定件锁定，再修改板材面");
    let _0x3bbd6b = _0x6444e["definitions"][_0x2aaa95["componentId"]];
    _0x3bbd6b && (_0x4df648[_0x3bbd6b["id"]] = _0x3bbd6b);
    let _0x5146b6 = _0x2aaa95["boardFastenerMount"],
      _0x177845 = _0x5146b6["partKey"] || "whole",
      _0x22e780 = _0x5d1f7d["get"](_0x177845) || _0x5dd83f,
      _0x1df814 = new _0x3785bc["Vector3"](..._0x2aaa95["position"])
        ["sub"](_0x5e8bb6)
        ["applyQuaternion"](_0x38583d),
      _0x3238c7 = _0x38583d["clone"]()
        ["multiply"](new _0x3785bc["Quaternion"](..._0x2aaa95["quaternion"]))
        ["normalize"](),
      _0x408064 = { position: _0x1df814["toArray"](), quaternion: _0x3238c7["toArray"]() };
    if (
      (_0x2b80e9["push"]({
        ...structuredClone(_0x2aaa95),
        boardFastenerMount: {
          ...structuredClone(_0x5146b6),
          boardId: _0x5dd83f["id"],
          designId: _0x5dd83f["id"],
          partKey: _0x17253c(_0x22e780, _0x5dd83f),
          attachmentPartId: _0x22e780["id"],
          localPose: _0x408064,
        },
      }),
      _0x5146b6["kind"] === "acrylic-screw")
    ) {
      let _0x3c3db7 = _0x5146b6["holeDiameterMm"] || _0x4306d5;
      _0x1e57f8["push"]({
        cx: _0x1df814["x"],
        cy: _0x1df814["y"],
        dia: _0x3c3db7,
        piece: _0x22e780,
      });
    }
  }
  if (_0x1e57f8["length"]) {
    let _0x1fdff9 = [];
    for (let _0x47abcf of _0x1e57f8) {
      let _0x1c5721 = Ee(_0x47abcf["cx"], _0x47abcf["cy"], _0x47abcf["dia"]);
      _0x1fdff9["push"](_0x1c5721);
      let _0x29d0e8 = _0x47abcf["piece"]["boardSegment"]?.["rect"] ||
        _0x5dd83f["boardSurface"]["segmentRect"] || [0x0, 0x0];
      _0x47abcf["piece"]["holes"] = [
        ...(_0x47abcf["piece"]["holes"] || []),
        Ee(_0x47abcf["cx"] - _0x29d0e8[0x0], _0x47abcf["cy"] - _0x29d0e8[0x1], _0x47abcf["dia"]),
      ];
    }
    ((_0x5dd83f["boardSurface"]["acrylicScrewHoles"] = _0x1fdff9),
      _0x5dd83f["boardSurface"]["sourceDesign"] &&
        (_0x5dd83f["boardSurface"]["sourceDesign"]["holes"] = [
          ...(_0x5dd83f["boardSurface"]["sourceDesign"]["holes"] || []),
          ..._0x1fdff9,
        ]));
  }
  return { kits: Object["assign"](_0x2b80e9, { warnings: [] }), definitions: _0x4df648 };
}
async function Kt(
  _0xeb71af,
  _0x16cadc,
  _0x52e9e0,
  {
    existing: _0x548533 = null,
    selectedPartKey: _0x657a47 = null,
    pieceSettings: _0x1f0962 = null,
  } = {},
) {
  let _0x377803 = _0xeb71af["doc"]["state"],
    _0x32efec = [..._0xeb71af["doc"]["selection"]]["join"]("|");
  if (!_0x1a95dc(_0x377803, _0x16cadc)) throw Error("框架已变化，请重新选取");
  let _0x54c6e0 = _0x548533
    ? _0x377803["entities"]["filter"](
        (_0x187033) =>
          _0x187033["id"] === _0x548533["id"] ||
          _0x187033["boardSegment"]?.["designId"] === _0x548533["id"] ||
          _0x187033["boardFastenerMount"]?.["boardId"] === _0x548533["id"],
      )
    : [];
  if (_0x54c6e0["some"]((_0xefd6da) => _0xefd6da["locked"] || _0xefd6da["hidden"]))
    throw Error("请先解除板块或自动固定件的锁定及隐藏，再修改整个板面");
  let _0x5a5b92 = ht(_0xeb71af, _0x16cadc, _0x52e9e0, {
      existing: _0x548533,
      selectedPartKey: _0x657a47,
      pieceSettings: _0x1f0962,
    }),
    _0x1f93db = await _0x15febf(_0x5a5b92, { previous: _0x54c6e0 }),
    _0xbda58e = _0x1f93db["faces"],
    _0x2d2c83 = _0xbda58e[0x0],
    _0x9c669c = {
      ..._0x377803,
      entities: [
        ..._0x377803["entities"]["filter"](
          (_0x457c1e) => !_0x54c6e0["some"]((_0x2d8dda) => _0x2d8dda["id"] === _0x457c1e["id"]),
        ),
        ..._0xbda58e,
      ],
    },
    _0x23af5f = _0x548533
      ? _0x377803["entities"]["filter"](
          (_0x174b08) =>
            _0x174b08["id"] === _0x548533["id"] ||
            _0x174b08["boardSegment"]?.["designId"] === _0x548533["id"],
        )
      : [],
    _0x37fc3f = _0x548533
      ? _0x54c6e0["filter"](
          (_0x26e2e2) => _0x26e2e2["boardFastenerMount"]?.["boardId"] === _0x548533["id"],
        )
      : [];
  if (
    bt(_0x377803, _0x548533, _0x52e9e0, _0x657a47) &&
    _0xbda58e["length"] === _0x23af5f["length"]
  ) {
    if (
      _0xeb71af["doc"]["state"] !== _0x377803 ||
      [..._0xeb71af["doc"]["selection"]]["join"]("|") !== _0x32efec
    )
      throw Error("工程或选择已变化，请重新应用板材面参数");
    let _0x1ab5cf = Et(_0x377803, _0x548533, _0xbda58e, _0x37fc3f);
    return {
      faces: _0xbda58e,
      kits: _0x1ab5cf["kits"],
      definitions: _0x1ab5cf["definitions"],
      grid: _0x1f93db["grid"],
      whole: _0x5a5b92,
      source: _0x377803,
      selection: _0x32efec,
      warnings: [],
      selectedPartKey: _0x657a47,
      preservedOverlayFasteners: !0x0,
    };
  }
  let _0xf1c6bc = {};
  !_0x548533 &&
    !_0x1f0962 &&
    _0x52e9e0["fastenerType"] === "shelf-support" &&
    _0x52e9e0["autoFasteners"]?.["counts"]["every"]((_0x530791) => _0x530791 === 0x1) &&
    _0x8e2176(_0x9c669c, _0x2d2c83);
  let _0xe0e18f = _0x22d453(_0x9c669c, _0x2d2c83);
  if (
    _0x52e9e0["fastenerType"] === "slot-strip" &&
    _0x52e9e0["autoFasteners"]?.["enabled"] &&
    _0x52e9e0["autoFasteners"]["counts"]["some"](Boolean) &&
    !_0xe0e18f["length"]
  )
    throw Error("没有可安装的承板条：" + _0xe0e18f["warnings"]["join"]("；"));
  for (let _0x3b86f4 of _0xe0e18f) {
    if (_0x3b86f4["kind"] === "slot-strip") {
      let _0x257560 = _0x3b86f4["code"] + ":" + _0x3b86f4["lengthMm"];
      _0xf1c6bc[_0x257560] ??= await _0x3c6438(_0x3b86f4["code"], _0x3b86f4["lengthMm"]);
      continue;
    }
    if (_0x3b86f4["kind"] === "acrylic-screw") {
      let _0x7c54f4 = "acrylic:" + _0x3b86f4["series"] + ":" + _0x3b86f4["thicknessMm"];
      _0xf1c6bc[_0x7c54f4] ??= _0x18395b(_0x3b86f4["series"], _0x3b86f4["thicknessMm"]);
      continue;
    }
    if (_0xf1c6bc[_0x3b86f4["series"]]) continue;
    let _0x25b1d4 = _0xeb71af["catalog"]["items"]["find"]((_0x2a3eda) =>
      _0x52e9e0["fastenerType"] === "shelf-support"
        ? _0x2a3eda["shelfSupportSeries"] === _0x3b86f4["series"] &&
          (_0x2a3eda["shelfSupportFace"] || "front") === (_0x52e9e0["supportFace"] || "front")
        : _0x2a3eda["boardFastenerSeries"] === _0x3b86f4["series"],
    );
    if (!_0x25b1d4) throw Error(_0x3b86f4["series"] + "\x20板面固定件模型未找到");
    _0xf1c6bc[_0x3b86f4["series"]] = await _0xeb71af["catalog"]["load"](_0x25b1d4["id"]);
  }
  if (
    _0xeb71af["doc"]["state"] !== _0x377803 ||
    [..._0xeb71af["doc"]["selection"]]["join"]("|") !== _0x32efec
  )
    throw Error("工程或选择已变化，请重新应用板材面参数");
  let _0x334a4c = _0x1e2ded(_0x9c669c, _0x2d2c83, _0xf1c6bc, _0x54c6e0);
  if (_0x52e9e0["fastenerType"] === "acrylic-screw" && _0xe0e18f["length"]) {
    let _0x648e4b = [];
    for (let _0x4cecc3 of _0xe0e18f) {
      if (_0x4cecc3["kind"] !== "acrylic-screw" || !_0x4cecc3["holeCenter"]) continue;
      _0x648e4b["push"](
        Ee(_0x4cecc3["holeCenter"][0x0], _0x4cecc3["holeCenter"][0x1], _0x4cecc3["holeDiameterMm"]),
      );
      let _0x1603f1 = _0xbda58e["find"](
        (_0x33fc85) => _0x33fc85["id"] === _0x4cecc3["attachmentPartId"],
      );
      if (_0x1603f1) {
        let _0x349c99 = _0x1603f1["boardSegment"]?.["rect"] ||
          _0x2d2c83["boardSurface"]["segmentRect"] || [0x0, 0x0];
        _0x1603f1["holes"] = [
          ...(_0x1603f1["holes"] || []),
          Ee(
            _0x4cecc3["holeCenter"][0x0] - _0x349c99[0x0],
            _0x4cecc3["holeCenter"][0x1] - _0x349c99[0x1],
            _0x4cecc3["holeDiameterMm"],
          ),
        ];
      }
    }
    _0x648e4b["length"] &&
      ((_0x2d2c83["boardSurface"]["acrylicScrewHoles"] = _0x648e4b),
      _0x2d2c83["boardSurface"]["sourceDesign"] &&
        (_0x2d2c83["boardSurface"]["sourceDesign"]["holes"] = [
          ...(_0x2d2c83["boardSurface"]["sourceDesign"]["holes"] || []),
          ..._0x648e4b,
        ]));
  }
  return {
    faces: _0xbda58e,
    kits: _0x334a4c,
    definitions: _0xf1c6bc,
    grid: _0x1f93db["grid"],
    whole: _0x5a5b92,
    source: _0x377803,
    selection: _0x32efec,
    warnings: _0x334a4c["warnings"],
    selectedPartKey: _0x657a47,
  };
}
function Wt(_0x519584, _0x25c4aa, { existing: _0x404b57 = null } = {}) {
  if (
    _0x519584["doc"]["state"] !== _0x25c4aa["source"] ||
    [..._0x519584["doc"]["selection"]]["join"]("|") !== _0x25c4aa["selection"]
  )
    throw Error("工程或选择已变化，请重新应用板材面参数");
  let _0x1ff26d = _0x404b57
    ? _0x519584["doc"]["state"]["entities"]["filter"](
        (_0x5a32a3) =>
          _0x5a32a3["id"] === _0x404b57["id"] ||
          _0x5a32a3["boardSegment"]?.["designId"] === _0x404b57["id"] ||
          _0x5a32a3["boardFastenerMount"]?.["boardId"] === _0x404b57["id"],
      )
    : [];
  return (
    _0x519584["doc"]["transact"](_0x404b57 ? "修改板材面" : "添加板材面", (_0x4ff45e) => {
      _0x4ff45e["entities"] = _0x4ff45e["entities"]["filter"](
        (_0x1e35bc) => !_0x1ff26d["some"]((_0x16420a) => _0x16420a["id"] === _0x1e35bc["id"]),
      );
      for (let _0x563c62 of Object["values"](_0x25c4aa["definitions"])) {
        let _0x395c4a = _0x4ff45e["definitions"][_0x563c62["id"]];
        if (_0x395c4a && _0x395c4a["meshHash"] !== _0x563c62["meshHash"])
          throw Error("板面固定件模型版本冲突");
        _0x4ff45e["definitions"][_0x563c62["id"]] = _0x563c62;
      }
      _0x4ff45e["entities"]["push"](..._0x25c4aa["faces"], ..._0x25c4aa["kits"]);
    }),
    _0x25c4aa["faces"]["find"](
      (_0x53a3fa) => _0x17253c(_0x53a3fa, _0x25c4aa["faces"][0x0]) === _0x25c4aa["selectedPartKey"],
    )?.["id"] || _0x25c4aa["faces"][0x0]["id"]
  );
}
export {
  tt as a,
  et as b,
  Je as c,
  Vt as d,
  Pt as e,
  nt as f,
  ut as g,
  ft as h,
  Nt as i,
  Gt as j,
  rt as k,
  ht as l,
  Ut as m,
  Yt as n,
  bt as o,
  Kt as p,
  Wt as q,
};
