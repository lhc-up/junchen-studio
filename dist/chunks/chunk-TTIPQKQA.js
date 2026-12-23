import { O as _0x568f38, P as _0x38e953, u as _0x52cbf1 } from "./chunk-WOMNMX6Q.js";
import { a as _0x14ea55 } from "./chunk-EFCIVH6J.js";
import { a as _0x36a9db } from "./chunk-FDZ32DBG.js";
import * as _0x3096cd from "three";
import * as _0x28943e from "three";
var I = 0.01,
  K = (_0x3ec2bd, _0x1af1b5) =>
    _0x3ec2bd["clone"]()["sub"](_0x1af1b5["start"])["dot"](_0x1af1b5["axis"]),
  S = (_0x2c270d, _0x5e5b84) => _0x2c270d["definitions"][_0x5e5b84["componentId"]],
  Y = (_0x39ec6c, _0x3deee2) =>
    _0x3deee2 &&
    !_0x3deee2["hidden"] &&
    S(_0x39ec6c, _0x3deee2)?.["kind"] === "profile" &&
    Number["isFinite"](_0x3deee2["length"]),
  H = (_0x3f3d05, _0x21e66e, _0x1f9fd7) => {
    let _0xebfe8c = _0x21e66e["bounds"] || _0x21e66e["meshData"]["bounds"];
    return _0x1f9fd7["start"]
      ["clone"]()
      ["add"](
        new _0x28943e["Vector3"](
          (_0xebfe8c["min"][0x0] + _0xebfe8c["max"][0x0]) / 0x2,
          (_0xebfe8c["min"][0x1] + _0xebfe8c["max"][0x1]) / 0x2,
          0x0,
        )["applyQuaternion"](_0x1f9fd7["q"]),
      );
  },
  et = (_0x58cd42, _0x214c27, _0x5d3497) => {
    let _0x259b71 = _0x568f38(_0x58cd42, _0x214c27),
      _0xe4a0e9 = H(_0x58cd42, _0x214c27, _0x259b71);
    return Math["max"](
      ..._0x38e953(_0x58cd42, _0x214c27, 0x0)["map"]((_0x118ccd) =>
        Math["abs"](_0x118ccd["sub"](_0xe4a0e9)["dot"](_0x5d3497)),
      ),
    );
  };
function bt(_0x33100c, _0xa64a80, _0x4a875e, _0xad3fa8, _0x3a3747) {
  let _0x5f0758 = _0x52cbf1(_0x33100c, _0xa64a80, _0xad3fa8, _0x3a3747, _0x4a875e, 0x5);
  if (_0x5f0758?.["state"] !== "valid") return null;
  let _0x44c0d5 = _0x568f38(_0x33100c, _0xa64a80),
    _0x137c10 = _0x568f38(_0xad3fa8, _0x3a3747);
  if (Math["abs"](_0x44c0d5["axis"]["dot"](_0x137c10["axis"])) > 0.1) return null;
  let _0x40e6f3 = _0x38e953(_0x33100c, _0xa64a80, _0x4a875e)["map"]((_0x4a71b8) =>
      K(_0x4a71b8, _0x137c10),
    ),
    _0x23c7b9 = Math["max"](0x0, Math["min"](..._0x40e6f3)),
    _0x10f386 = Math["min"](_0xad3fa8["length"], Math["max"](..._0x40e6f3));
  return _0x10f386 - _0x23c7b9 < I ? null : { min: _0x23c7b9, max: _0x10f386, contact: _0x5f0758 };
}
function st(_0x1ef56d, _0x5733f1, _0x12beeb, _0x889198) {
  return [0x0, 0x1]
    ["map"]((_0x5a0a32) => bt(_0x1ef56d, _0x5733f1, _0x5a0a32, _0x12beeb, _0x889198))
    ["filter"](Boolean);
}
function xt(_0x32d408, _0x81f4ff, _0x551cc8, _0x2ffa34, _0x44a178 = null) {
  let _0x32caf7 = _0x551cc8["flatMap"]((_0x47a5c0) =>
    _0x47a5c0["id"] === _0x32d408["id"]
      ? []
      : st(_0x47a5c0, S(_0x2ffa34, _0x47a5c0), _0x32d408, _0x81f4ff)["map"]((_0x1f6f17) => ({
          ..._0x1f6f17,
          sourceId: _0x47a5c0["id"],
        })),
  )["sort"]((_0x2a7c0f, _0x17893a) => _0x2a7c0f["min"] - _0x17893a["min"]);
  if (!_0x32caf7["length"]) return [];
  let _0x1c83c4 = [];
  for (let _0x14c601 of _0x32caf7) {
    let _0x409775 = _0x1c83c4["at"](-0x1);
    _0x409775 && _0x14c601["min"] <= _0x409775["max"] + I
      ? ((_0x409775["max"] = Math["max"](_0x409775["max"], _0x14c601["max"])),
        _0x409775["sourceIds"]["add"](_0x14c601["sourceId"]))
      : _0x1c83c4["push"]({
          min: _0x14c601["min"],
          max: _0x14c601["max"],
          sourceIds: new Set([_0x14c601["sourceId"]]),
        });
  }
  let _0x208886 = _0x568f38(_0x32d408, _0x81f4ff),
    _0x4c866c = H(_0x32d408, _0x81f4ff, _0x208886),
    _0x476158 = [],
    _0xa59952 = 0x0;
  for (let [_0x307add, _0x271b4c] of [
    ..._0x1c83c4,
    { min: _0x32d408["length"], max: _0x32d408["length"], sourceIds: new Set() },
  ]["entries"]()) {
    let _0x179818 = _0x271b4c["min"];
    if (_0x179818 - _0xa59952 > I) {
      let _0x394e43 =
        _0x44a178 &&
        (_0x271b4c["sourceIds"]["has"](_0x44a178) ||
          _0x1c83c4[_0x307add - 0x1]?.["sourceIds"]["has"](_0x44a178));
      _0x476158["push"]({
        kind: "net-segment",
        value: _0x179818 - _0xa59952,
        a: _0x4c866c["clone"]()["addScaledVector"](_0x208886["axis"], _0xa59952),
        b: _0x4c866c["clone"]()["addScaledVector"](_0x208886["axis"], _0x179818),
        hostId: _0x32d408["id"],
        active: !!_0x394e43,
      });
    }
    _0xa59952 = Math["max"](_0xa59952, _0x271b4c["max"]);
  }
  return _0x476158;
}
function gt(_0xb5fd58, _0x38ede7, _0x11e5ea, _0x2afcac, _0x160638) {
  let _0x3f917a = _0x568f38(_0xb5fd58, _0x38ede7),
    _0x261525 = H(_0xb5fd58, _0x38ede7, _0x3f917a),
    _0xd79fe7 = [],
    _0x15d1e3 = new _0x28943e["Vector3"](0x1, 0x0, 0x0)["applyQuaternion"](_0x3f917a["q"]),
    _0x28778a = new _0x28943e["Vector3"](0x0, 0x1, 0x0)["applyQuaternion"](_0x3f917a["q"]);
  for (let _0x39da40 of _0x11e5ea) {
    if (_0x39da40["id"] === _0xb5fd58["id"] || !Y(_0x2afcac, _0x39da40)) continue;
    let _0x4a16e8 = S(_0x2afcac, _0x39da40),
      _0x479c28 = _0x568f38(_0x39da40, _0x4a16e8);
    if (Math["abs"](_0x3f917a["axis"]["dot"](_0x479c28["axis"])) < 0.9999) continue;
    let _0x555885 = H(_0x39da40, _0x4a16e8, _0x479c28),
      _0x2bb223 = K(_0x555885, _0x3f917a),
      _0x597590 = K(
        _0x555885["clone"]()["addScaledVector"](_0x479c28["axis"], _0x39da40["length"]),
        _0x3f917a,
      ),
      _0x5345aa = Math["max"](0x0, Math["min"](_0x2bb223, _0x597590)),
      _0x14f926 = Math["min"](_0xb5fd58["length"], Math["max"](_0x2bb223, _0x597590));
    if (_0x14f926 - _0x5345aa < I) continue;
    let _0x983ed2 = _0x555885["sub"](_0x261525);
    _0x983ed2["addScaledVector"](_0x3f917a["axis"], -_0x983ed2["dot"](_0x3f917a["axis"]));
    let _0x1e6edb = _0x983ed2["length"]();
    if (_0x1e6edb < I) continue;
    let _0x54f8b2 = _0x983ed2["multiplyScalar"](0x1 / _0x1e6edb);
    if (_0x160638 && Math["abs"](_0x54f8b2["dot"](_0x160638)) < 0.9999) continue;
    let _0x52a6df = new _0x28943e["Vector3"](0x1, 0x0, 0x0)["applyQuaternion"](_0x479c28["q"]),
      _0x3440b5 = new _0x28943e["Vector3"](0x0, 0x1, 0x0)["applyQuaternion"](_0x479c28["q"]);
    if (
      Math["max"](
        Math["abs"](_0x54f8b2["dot"](_0x15d1e3)),
        Math["abs"](_0x54f8b2["dot"](_0x28778a)),
      ) < 0.9999 ||
      Math["max"](
        Math["abs"](_0x54f8b2["dot"](_0x52a6df)),
        Math["abs"](_0x54f8b2["dot"](_0x3440b5)),
      ) < 0.9999
    )
      continue;
    let _0x537f93 = et(_0xb5fd58, _0x38ede7, _0x54f8b2),
      _0x420446 = et(_0x39da40, _0x4a16e8, _0x54f8b2),
      _0x4901f7 = _0x1e6edb - _0x537f93 - _0x420446;
    if (_0x4901f7 <= I) continue;
    let _0x40d985 = (_0x5345aa + _0x14f926) / 0x2,
      _0x551cc9 = _0x261525["clone"]()
        ["addScaledVector"](_0x3f917a["axis"], _0x40d985)
        ["addScaledVector"](_0x54f8b2, _0x537f93),
      _0x39473c = _0x551cc9["clone"]()["addScaledVector"](_0x54f8b2, _0x4901f7),
      _0x11c4af = _0x54f8b2["dot"](_0x15d1e3),
      _0xe9b131 = _0x54f8b2["dot"](_0x28778a),
      _0x51cb2d =
        Math["abs"](_0x11c4af) > Math["abs"](_0xe9b131)
          ? _0x11c4af > 0x0
            ? "+X"
            : "-X"
          : _0xe9b131 > 0x0
            ? "+Y"
            : "-Y";
    _0xd79fe7["push"]({
      kind: "net-clearance",
      value: _0x4901f7,
      a: _0x551cc9,
      b: _0x39473c,
      hostId: _0xb5fd58["id"],
      otherId: _0x39da40["id"],
      directionKey: _0x51cb2d,
    });
  }
  let _0x2d9de7 = new Map();
  for (let _0xd136df of _0xd79fe7["sort"](
    (_0x445a6e, _0x3fc6f0) => _0x445a6e["value"] - _0x3fc6f0["value"],
  ))
    _0x2d9de7["has"](_0xd136df["directionKey"]) ||
      _0x2d9de7["set"](_0xd136df["directionKey"], _0xd136df);
  return [..._0x2d9de7["values"]()];
}
function it(_0xdea7b1, _0x14cb3c, _0x23f0ba, _0x34dd02) {
  let _0x1fe97b = _0x14cb3c?.["shaftGuardSpec"];
  if (!_0x1fe97b || !["shf", "sk"]["includes"](_0x1fe97b["kind"])) return null;
  let _0x3bf145 = new _0x28943e["Vector3"](..._0xdea7b1["position"]),
    _0xcd3f0f = null;
  for (let _0x3fb2d9 of _0x23f0ba) {
    let _0x583223 = S(_0x34dd02, _0x3fb2d9),
      _0x358612 = _0x568f38(_0x3fb2d9, _0x583223),
      _0x522532 = H(_0x3fb2d9, _0x583223, _0x358612),
      _0x4cf963 = _0x3bf145["clone"]()["sub"](_0x522532)["dot"](_0x358612["axis"]);
    if (_0x4cf963 < -I || _0x4cf963 > _0x3fb2d9["length"] + I) continue;
    let _0x238aa = _0x522532["clone"]()["addScaledVector"](_0x358612["axis"], _0x4cf963),
      _0x3309f0 = _0x3bf145["distanceTo"](_0x238aa),
      _0x39722b = _0x583223["bounds"] || _0x583223["meshData"]["bounds"],
      _0x58a228 =
        Math["max"](
          Math["abs"](_0x39722b["max"][0x0] - _0x39722b["min"][0x0]),
          Math["abs"](_0x39722b["max"][0x1] - _0x39722b["min"][0x1]),
        ) /
          0x2 +
        (_0x1fe97b["kind"] === "sk" ? _0x1fe97b["centerHeight"] || 0x23 : 0x5) +
        0x8;
    _0x3309f0 <= _0x58a228 &&
      (!_0xcd3f0f || _0x3309f0 < _0xcd3f0f["perpDist"]) &&
      (_0xcd3f0f = {
        host: _0x3fb2d9,
        hostDef: _0x583223,
        frame: _0x358612,
        center: _0x522532,
        station: _0x4cf963,
        perpDist: _0x3309f0,
      });
  }
  return _0xcd3f0f;
}
function nt(_0x5f506a, _0x2464ff, _0x1726ca, _0xf002c4) {
  let _0x320ad1 = it(_0x5f506a, _0x2464ff, _0x1726ca, _0xf002c4);
  if (!_0x320ad1) return [];
  let { host: _0x38a2dc, frame: _0xcdc0b3, center: _0xfd4a08 } = _0x320ad1,
    _0x22fff3 = [Math["max"](0x0, Math["min"](_0x38a2dc["length"], _0x320ad1["station"]))];
  for (let _0x2acc13 of _0xf002c4["entities"]) {
    if (_0x2acc13["hidden"] || _0x2acc13["id"] === _0x5f506a["id"]) continue;
    let _0x2b3d51 = S(_0xf002c4, _0x2acc13),
      _0x26cfe5 = _0x2b3d51?.["shaftGuardSpec"]?.["kind"];
    if (_0x26cfe5 !== "shf" && _0x26cfe5 !== "sk") continue;
    let _0x4d0599 = it(_0x2acc13, _0x2b3d51, _0x1726ca, _0xf002c4);
    _0x4d0599?.["host"]["id"] === _0x38a2dc["id"] &&
      _0x22fff3["push"](Math["max"](0x0, Math["min"](_0x38a2dc["length"], _0x4d0599["station"])));
  }
  let _0x1097c3 = [0x0, ..._0x22fff3, _0x38a2dc["length"]]["sort"](
      (_0x3881f6, _0x4b2790) => _0x3881f6 - _0x4b2790,
    ),
    _0x49b5b1 = [];
  for (let _0x3326b6 of _0x1097c3)
    (!_0x49b5b1["length"] || _0x3326b6 - _0x49b5b1[_0x49b5b1["length"] - 0x1] > 0.5) &&
      _0x49b5b1["push"](_0x3326b6);
  let _0x4aef3e = [];
  for (let _0x2c006c = 0x0; _0x2c006c < _0x49b5b1["length"] - 0x1; _0x2c006c++) {
    let _0x148f5b = _0x49b5b1[_0x2c006c],
      _0x54699c = _0x49b5b1[_0x2c006c + 0x1];
    _0x54699c - _0x148f5b > I &&
      _0x4aef3e["push"]({
        kind: "net-segment",
        value: _0x54699c - _0x148f5b,
        a: _0xfd4a08["clone"]()["addScaledVector"](_0xcdc0b3["axis"], _0x148f5b),
        b: _0xfd4a08["clone"]()["addScaledVector"](_0xcdc0b3["axis"], _0x54699c),
        hostId: _0x38a2dc["id"],
        active: !0x0,
      });
  }
  return _0x4aef3e;
}
function ot(
  _0x5d80bd,
  {
    selectedIds: _0x4ace09 = [],
    preview: _0x131737 = null,
    liveEntities: _0x4f3c1a = [],
    limit: _0x12f17e = 0x7,
  } = {},
) {
  let _0x12a27c = new Map(_0x4f3c1a["map"]((_0x3a4121) => [_0x3a4121["id"], _0x3a4121])),
    _0x383df3 = _0x5d80bd["entities"]
      ["filter"]((_0x1fc1ec) => Y(_0x5d80bd, _0x1fc1ec))
      ["map"]((_0x2761e9) => _0x12a27c["get"](_0x2761e9["id"]) || _0x2761e9);
  if (!_0x131737 && _0x4ace09["length"] >= 0x1) {
    let _0x50c5b6 = _0x4ace09["map"]((_0x2b0773) => {
      let _0x35babf = _0x5d80bd["entities"]["find"]((_0x37e3e1) => _0x37e3e1["id"] === _0x2b0773);
      return _0x35babf ? _0x12a27c["get"](_0x35babf["id"]) || _0x35babf : null;
    })["filter"]((_0x17070d) => _0x17070d && !_0x17070d["hidden"]);
    if (_0x50c5b6["length"] === 0x1) {
      let _0x42534b = _0x50c5b6[0x0],
        _0x533a30 = S(_0x5d80bd, _0x42534b);
      if (_0x533a30?.["shaftGuardSpec"]?.["kind"] === "shaft") {
        let _0x3a4934 = new _0x28943e["Quaternion"](..._0x42534b["quaternion"])["normalize"](),
          _0x531996 = new _0x28943e["Vector3"](..._0x42534b["position"]),
          _0x19983d = new _0x28943e["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x3a4934),
          _0x122430 = _0x533a30["shaftGuardSpec"]["lengthMm"];
        return [
          {
            kind: "full-length",
            value: _0x122430,
            a: _0x531996,
            b: _0x531996["clone"]()["addScaledVector"](_0x19983d, _0x122430),
            hostId: _0x42534b["id"],
          },
        ];
      }
      if (
        _0x533a30?.["shaftGuardSpec"]?.["kind"] === "shf" ||
        _0x533a30?.["shaftGuardSpec"]?.["kind"] === "sk"
      )
        return nt(_0x42534b, _0x533a30, _0x383df3, _0x5d80bd);
    } else {
      if (
        _0x50c5b6["length"] > 0x1 &&
        _0x50c5b6["every"]((_0x57438d) => S(_0x5d80bd, _0x57438d)?.["shaftGuardSpec"])
      ) {
        let _0x5d4e72 = _0x50c5b6["filter"]((_0x45b050) => {
          let _0x5deb71 = S(_0x5d80bd, _0x45b050)?.["shaftGuardSpec"]?.["kind"];
          return _0x5deb71 === "shf" || _0x5deb71 === "sk";
        });
        if (_0x5d4e72["length"]) {
          let _0x1b5646 = [],
            _0x287e34 = new Set();
          for (let _0x52d2d6 of _0x5d4e72) {
            let _0x5a9a2b = nt(_0x52d2d6, S(_0x5d80bd, _0x52d2d6), _0x383df3, _0x5d80bd);
            _0x5a9a2b["length"] &&
              !_0x287e34["has"](_0x5a9a2b[0x0]["hostId"]) &&
              (_0x287e34["add"](_0x5a9a2b[0x0]["hostId"]), _0x1b5646["push"](..._0x5a9a2b));
          }
          if (_0x1b5646["length"]) return _0x1b5646["slice"](0x0, _0x12f17e);
        }
      }
    }
  }
  let _0x4c2c17 =
    _0x131737 && Y(_0x5d80bd, _0x131737)
      ? _0x131737
      : _0x4ace09["length"] === 0x1
        ? _0x383df3["find"]((_0x3fc9da) => _0x3fc9da["id"] === _0x4ace09[0x0])
        : null;
  if (!_0x4c2c17) return [];
  let _0x47b2f5 = S(_0x5d80bd, _0x4c2c17),
    _0x11232d = _0x568f38(_0x4c2c17, _0x47b2f5),
    _0x50824e = H(_0x4c2c17, _0x47b2f5, _0x11232d),
    _0x1aed4b = [];
  _0x4c2c17["id"] !== "preview-hover" &&
    _0x1aed4b["push"]({
      kind: "full-length",
      value: _0x4c2c17["length"],
      a: _0x50824e,
      b: _0x50824e["clone"]()["addScaledVector"](_0x11232d["axis"], _0x4c2c17["length"]),
      hostId: _0x4c2c17["id"],
    });
  let _0x13c548 = [];
  if (_0x131737)
    for (let _0x2ac9d3 of _0x383df3) {
      if (_0x2ac9d3["id"] === _0x4c2c17["id"]) continue;
      let _0x5dd4b6 = S(_0x5d80bd, _0x2ac9d3);
      st(_0x4c2c17, _0x47b2f5, _0x2ac9d3, _0x5dd4b6)["length"] && _0x13c548["push"](_0x2ac9d3);
    }
  else _0x13c548["push"](_0x4c2c17);
  for (let _0x5d984d of _0x13c548) {
    let _0xd0e427 = S(_0x5d80bd, _0x5d984d);
    (_0x1aed4b["push"](
      ...xt(
        _0x5d984d,
        _0xd0e427,
        _0x131737 ? [..._0x383df3, _0x4c2c17] : _0x383df3,
        _0x5d80bd,
        _0x131737 ? _0x4c2c17["id"] : null,
      ),
    ),
      _0x1aed4b["push"](
        ...gt(_0x5d984d, _0xd0e427, _0x383df3, _0x5d80bd, _0x131737 ? _0x11232d["axis"] : null),
      ));
  }
  let _0x3aae69 = (_0x5b27a9) =>
      _0x5b27a9["kind"] === "full-length"
        ? 0x0
        : _0x5b27a9["kind"] === "net-clearance"
          ? 0x1
          : _0x5b27a9["active"]
            ? 0x2
            : 0x3,
    _0xe27534 = new Set();
  return _0x1aed4b["filter"]((_0x3532f5) => {
    let _0x1e4e0d = [_0x3532f5["a"], _0x3532f5["b"]]
        ["map"]((_0xd1ee0a) =>
          _0xd1ee0a["toArray"]()
            ["map"]((_0x28b2bd) => Math["round"](_0x28b2bd * 0x64) / 0x64)
            ["join"](","),
        )
        ["sort"](),
      _0x58ae32 = _0x3532f5["kind"] + ":" + _0x1e4e0d["join"]("|");
    return _0xe27534["has"](_0x58ae32) ? !0x1 : (_0xe27534["add"](_0x58ae32), !0x0);
  })
    ["sort"]((_0x24bb63, _0x51335f) => _0x3aae69(_0x24bb63) - _0x3aae69(_0x51335f))
    ["slice"](0x0, _0x12f17e);
}
function Q(_0x54d642, _0x4b101b) {
  let _0x14352b = Number["isFinite"](_0x54d642["deltaY"])
      ? _0x54d642["deltaY"]
      : Number["isFinite"](_0x54d642["wheelDelta"])
        ? -_0x54d642["wheelDelta"]
        : 0x0,
    _0x899372 =
      _0x54d642["deltaMode"] === 0x1 ? 0x20 : _0x54d642["deltaMode"] === 0x2 ? _0x4b101b : 0x1;
  return _0x14352b * _0x899372;
}
var rt = class {
    constructor(_0x4bb81a, _0x6da918, _0x40ac16) {
      ((this["input"] = _0x4bb81a),
        (this["el"] = _0x6da918),
        (this["navigation"] = _0x40ac16),
        (this["active"] = null),
        (this["pointer"] = { x: 0x0, y: 0x0 }),
        this["bind"]());
    }
    ["coords"](_0x472da4) {
      let _0x335cbf = this["el"]["getBoundingClientRect"]();
      return {
        x: _0x472da4["clientX"] - _0x335cbf["left"],
        y: _0x472da4["clientY"] - _0x335cbf["top"],
      };
    }
    ["bind"]() {
      (this["el"]["addEventListener"]("pointerdown", (_0x1d11dc) => this["pointerDown"](_0x1d11dc)),
        this["el"]["addEventListener"]("pointermove", (_0x2a9fff) =>
          this["pointerMove"](_0x2a9fff),
        ),
        this["el"]["addEventListener"]("pointerup", (_0x315de2) => this["pointerUp"](_0x315de2)),
        this["el"]["addEventListener"]("pointercancel", (_0x20e718) =>
          this["abort"](_0x20e718, "pointercancel"),
        ),
        this["el"]["addEventListener"]("lostpointercapture", (_0x18c6a6) =>
          this["lost"](_0x18c6a6),
        ),
        this["el"]["addEventListener"](
          "wheel",
          (_0x498d83) => {
            (_0x498d83["preventDefault"](), _0x498d83["stopPropagation"]());
            let _0x45efa5 = this["coords"](_0x498d83),
              _0x515839 = Q(_0x498d83, this["el"]["clientHeight"]);
            _0x515839 && this["navigation"]["zoom"](_0x45efa5["x"], _0x45efa5["y"], _0x515839);
          },
          { passive: !0x1 },
        ));
    }
    ["navigationMode"](_0x4a8acd) {
      return _0x4a8acd["button"] === 0x1
        ? _0x4a8acd["shiftKey"]
          ? "pan"
          : "orbit"
        : _0x4a8acd["button"] === 0x0 && this["input"]["navigationMode"]
          ? this["input"]["navigationMode"]
          : null;
    }
    ["pointerDown"](_0x151a32) {
      let _0xe6e43 = this["coords"](_0x151a32);
      ((this["pointer"] = _0xe6e43), (this["input"]["pointer"] = _0xe6e43));
      let _0xf126a6 = this["navigationMode"](_0x151a32);
      if (_0xf126a6) {
        (_0x151a32["preventDefault"](),
          (this["active"] = {
            kind: "navigation",
            pointerId: _0x151a32["pointerId"],
            button: _0x151a32["button"],
            mode: _0xf126a6,
          }),
          this["el"]["setPointerCapture"]?.(_0x151a32["pointerId"]),
          this["input"]["navigationStart"](_0xf126a6, _0xe6e43, _0x151a32),
          this["navigation"]["begin"](_0xf126a6, _0xe6e43["x"], _0xe6e43["y"]));
        return;
      }
      _0x151a32["button"] === 0x0 &&
        ((this["active"] = { kind: "tool", pointerId: _0x151a32["pointerId"], button: 0x0 }),
        this["el"]["setPointerCapture"]?.(_0x151a32["pointerId"]),
        this["input"]["toolDown"](_0xe6e43, _0x151a32));
    }
    ["pointerMove"](_0x296e94) {
      let _0x5d0395 = this["coords"](_0x296e94);
      if (
        ((this["pointer"] = _0x5d0395),
        (this["input"]["pointer"] = _0x5d0395),
        this["active"]?.["pointerId"] === _0x296e94["pointerId"])
      ) {
        if (this["active"]["kind"] === "navigation") {
          let _0x331248 =
            this["active"]["button"] === 0x1
              ? _0x296e94["shiftKey"]
                ? "pan"
                : "orbit"
              : this["active"]["mode"];
          _0x331248 !== this["active"]["mode"]
            ? ((this["active"]["mode"] = _0x331248),
              this["navigation"]["rebase"](_0x331248, _0x5d0395["x"], _0x5d0395["y"]),
              this["input"]["navigationChanged"](_0x331248))
            : this["navigation"]["move"](_0x5d0395["x"], _0x5d0395["y"]);
          return;
        }
        this["input"]["toolMove"](_0x5d0395, _0x296e94);
        return;
      }
      this["input"]["hoverMove"](_0x5d0395, _0x296e94);
    }
    ["pointerUp"](_0x57b396) {
      if (this["active"]?.["pointerId"] !== _0x57b396["pointerId"]) return;
      let _0x2f2d9a = this["coords"](_0x57b396);
      ((this["pointer"] = _0x2f2d9a), (this["input"]["pointer"] = _0x2f2d9a));
      let _0x56894a = this["active"];
      ((this["active"] = null),
        _0x56894a["kind"] === "navigation"
          ? (this["navigation"]["end"](), this["input"]["navigationEnd"](_0x2f2d9a, _0x57b396))
          : this["input"]["toolUp"](_0x2f2d9a, _0x57b396),
        this["release"](_0x57b396["pointerId"]));
    }
    ["modifierChanged"](_0x3280e1) {
      if (this["active"]?.["kind"] !== "navigation" || this["active"]["button"] !== 0x1) return;
      let _0x31fc12 = this["pointer"],
        _0x4c8d0d = _0x3280e1["shiftKey"] ? "pan" : "orbit";
      _0x4c8d0d !== this["active"]["mode"] &&
        ((this["active"]["mode"] = _0x4c8d0d),
        this["navigation"]["rebase"](_0x4c8d0d, _0x31fc12["x"], _0x31fc12["y"]),
        this["input"]["navigationChanged"](_0x4c8d0d));
    }
    ["abort"](_0x33f3a8, _0x8e9077 = "cancel") {
      if (
        !this["active"] ||
        (_0x33f3a8["pointerId"] !== void 0x0 &&
          this["active"]["pointerId"] !== _0x33f3a8["pointerId"])
      )
        return;
      let _0x2d762f = this["active"];
      ((this["active"] = null),
        this["navigation"]["end"](),
        this["input"]["gestureAborted"](_0x2d762f["kind"], _0x8e9077),
        this["release"](_0x2d762f["pointerId"]));
    }
    ["lost"](_0x374181) {
      this["active"]?.["pointerId"] === _0x374181["pointerId"] &&
        (this["active"]["captureLost"] = !0x0);
    }
    ["release"](_0x114478) {
      this["el"]["hasPointerCapture"]?.(_0x114478) &&
        this["el"]["releasePointerCapture"](_0x114478);
    }
  },
  yt = "http://www.w3.org/2000/svg",
  at = (_0x731a22) =>
    Array["isArray"](_0x731a22) &&
    _0x731a22["length"] === 0x3 &&
    _0x731a22["every"](Number["isFinite"]),
  z = 0x3,
  B = 0x4,
  q = 0x4,
  X = 0xa,
  dt = 0x5,
  lt = 0x28;
function ut(_0x40938f, _0x47458d) {
  return _0x36a9db(_0x40938f, _0x47458d);
}
function mt(_0x410cf1, _0x3bc0a2, _0x1b1385) {
  return _0x1b1385["clone"]()["applyMatrix4"](ut(_0x410cf1, _0x3bc0a2)["invert"]());
}
function vt(_0x2de21f, _0xe62d80, _0x540a42) {
  return _0x540a42["clone"]()["applyMatrix4"](ut(_0x2de21f, _0xe62d80));
}
function It(_0x3ebc0c, _0x23db14) {
  let _0x383871 = _0x23db14?.["point"]?.["clone"]();
  if (!_0x383871 || ![_0x383871["x"], _0x383871["y"], _0x383871["z"]]["every"](Number["isFinite"]))
    throw Error("尺寸端点无效");
  let _0x30a945 =
      _0x23db14["id"] &&
      _0x3ebc0c["app"]["doc"]["state"]["entities"]["find"](
        (_0x467acd) => _0x467acd["id"] === _0x23db14["id"],
      ),
    _0x5a9074 = {
      point: _0x383871["toArray"](),
      label: String(_0x23db14["label"] || "点"),
      kind: String(_0x23db14["kind"] || "point"),
    };
  return (
    _0x30a945 &&
      (_0x5a9074["ref"] = {
        entityId: _0x30a945["id"],
        end: Number["isInteger"](_0x23db14["end"]) ? _0x23db14["end"] : void 0x0,
        corner: Number["isInteger"](_0x23db14["corner"]) ? _0x23db14["corner"] : void 0x0,
        local: mt(_0x30a945, _0x3ebc0c["app"]["doc"]["state"], _0x383871)["toArray"](),
      }),
    _0x5a9074
  );
}
function wt(_0x4302e4, _0x327851) {
  if (!_0x4302e4 || !at(_0x4302e4["point"]))
    return { point: new _0x3096cd["Vector3"](), broken: !0x0, reason: "端点数据无效" };
  let _0x3c9676 = new _0x3096cd["Vector3"](..._0x4302e4["point"]),
    _0xfe8afc = _0x4302e4["ref"]?.["entityId"];
  if (!_0xfe8afc) return { point: _0x3c9676, broken: !0x1, fallback: !0x0 };
  let _0x468670 = _0x327851["entities"]["find"]((_0x41fcdf) => _0x41fcdf["id"] === _0xfe8afc);
  return _0x468670
    ? _0x468670["hidden"]
      ? { point: _0x3c9676, broken: !0x0, hidden: !0x0, reason: "引用对象已隐藏" }
      : at(_0x4302e4["ref"]["local"])
        ? {
            point: vt(_0x468670, _0x327851, new _0x3096cd["Vector3"](..._0x4302e4["ref"]["local"])),
            broken: !0x1,
          }
        : { point: _0x3c9676, broken: !0x0, reason: "引用端点无效" }
    : { point: _0x3c9676, broken: !0x0, reason: "引用对象已删除" };
}
function O(_0x3e94bf, _0x42c062) {
  let [_0x41b12a, _0x3b02a5] = (_0x3e94bf["endpoints"] || [])["map"]((_0x2fa0e5) =>
    wt(_0x2fa0e5, _0x42c062),
  );
  return {
    a: _0x41b12a,
    b: _0x3b02a5,
    distance: _0x41b12a["point"]["distanceTo"](_0x3b02a5["point"]),
    broken: _0x41b12a["broken"] || _0x3b02a5["broken"],
    hidden: !!(_0x41b12a["hidden"] || _0x3b02a5["hidden"]),
  };
}
function Nt(_0x184f65, _0x59bd93) {
  return !_0x59bd93 || _0x59bd93["size"] === 0x0
    ? _0x184f65
    : _0x184f65["filter"](
        (_0x275c30) =>
          !(
            _0x275c30["type"] === "dimension" &&
            (_0x275c30["endpoints"] || [])["some"](
              (_0x1d2c4d) => _0x1d2c4d["ref"] && _0x59bd93["has"](_0x1d2c4d["ref"]["entityId"]),
            )
          ),
      );
}
var N = [
  new _0x3096cd["Vector3"](0x1, 0x0, 0x0),
  new _0x3096cd["Vector3"](0x0, 0x1, 0x0),
  new _0x3096cd["Vector3"](0x0, 0x0, 0x1),
];
function ht(_0x5191c8, _0x145d82, _0x2cd655) {
  let _0x105fe2 = _0x145d82["clone"]()["sub"](_0x5191c8)["normalize"](),
    _0x383540 = N["map"]((_0x33cd64, _0x207dc1) => ({
      index: _0x207dc1,
      value: Math["abs"](_0x2cd655["getComponent"](_0x207dc1)),
      parallel: Math["abs"](_0x105fe2["dot"](_0x33cd64)),
    }))
      ["filter"]((_0x5994cf) => _0x5994cf["parallel"] < 0.999)
      ["sort"](
        (_0x5738db, _0x577da9) =>
          _0x577da9["value"] - _0x5738db["value"] || _0x5738db["parallel"] - _0x577da9["parallel"],
      )[0x0];
  return !_0x383540 || _0x383540["value"] < 1e-9
    ? N[_0x383540?.["index"] ?? 0x2]["clone"]()["multiplyScalar"](_0x2cd655["length"]())
    : N[_0x383540["index"]]
        ["clone"]()
        ["multiplyScalar"](_0x2cd655["getComponent"](_0x383540["index"]));
}
function pt(_0x5aac7d, _0xc2b5f1, _0x364972, _0xef6f9f) {
  _0x364972["updateMatrixWorld"]();
  let _0x5c561d = _0x5aac7d["clone"]()["lerp"](_0xc2b5f1, 0.5),
    _0x46a2c6 = _0x5c561d["clone"]()["project"](_0x364972),
    _0x11d7eb = _0xc2b5f1["clone"]()["project"](_0x364972),
    _0x5df4e3 = (_0x388437) =>
      new _0x3096cd["Vector2"](_0x388437["x"] * (_0x364972["aspect"] || 0x1), _0x388437["y"]),
    _0x15cee8 = _0x5df4e3(_0x11d7eb)["sub"](_0x5df4e3(_0x46a2c6)),
    _0x20670f = _0xef6f9f
      ? new _0x3096cd["Vector2"](_0xef6f9f["x"], _0xef6f9f["y"])["sub"](_0x5df4e3(_0x46a2c6))
      : null;
  return N["map"]((_0x1c7b92, _0x1601f9) => {
    let _0x59c38b = _0x5df4e3(_0x5c561d["clone"]()["add"](_0x1c7b92)["project"](_0x364972))["sub"](
        _0x5df4e3(_0x46a2c6),
      ),
      _0x3a6359 =
        _0x59c38b["lengthSq"]() > 1e-12 &&
        Math["abs"](_0x1c7b92["dot"](_0xc2b5f1["clone"]()["sub"](_0x5aac7d)["normalize"]())) < 0.999
          ? Math["abs"](
              _0x20670f
                ? _0x59c38b["clone"]()["normalize"]()["dot"](_0x20670f)
                : _0x59c38b["clone"]()["normalize"]()["cross"](_0x15cee8),
            )
          : -0x1;
    return { index: _0x1601f9, projection: _0x59c38b, score: _0x3a6359 };
  })["sort"]((_0x102c0c, _0x41586b) => _0x41586b["score"] - _0x102c0c["score"])[0x0];
}
function _(_0x12a903, _0x9cb4cf, _0x528d53, _0x3741e6 = lt) {
  if (!_0x528d53?.["isCamera"] || _0x9cb4cf["distanceToSquared"](_0x12a903) < 1e-9)
    return (
      N["find"](
        (_0xceabe) =>
          Math["abs"](_0xceabe["dot"](_0x9cb4cf["clone"]()["sub"](_0x12a903)["normalize"]())) <
          0.999,
      )
        ?.["clone"]()
        ["multiplyScalar"](_0x3741e6) || new _0x3096cd["Vector3"](0x0, 0x0, _0x3741e6)
    );
  let _0x244efa = pt(_0x12a903, _0x9cb4cf, _0x528d53),
    _0x283aa5 = N[_0x244efa["index"]]["clone"](),
    _0x3ec103 = _0x283aa5["dot"](_0x528d53["position"]["clone"]()["sub"](_0x12a903));
  return (
    (_0x3ec103 < 0x0 || (Math["abs"](_0x3ec103) < 1e-9 && _0x244efa["projection"]["y"] < 0x0)) &&
      _0x283aa5["negate"](),
    _0x283aa5["multiplyScalar"](_0x3741e6)
  );
}
function Lt(_0x4afe27, _0x5341f8, _0x1d50c2, _0x34fa5f, _0x58fdd7, _0x172099) {
  if (!_0x1d50c2?.["isCamera"] || !_0x58fdd7 || !_0x172099)
    return _(_0x4afe27, _0x5341f8, _0x1d50c2);
  let _0x16dcd2 = new _0x3096cd["Vector2"](
    (_0x34fa5f["x"] / _0x58fdd7) * 0x2 - 0x1,
    0x1 - (_0x34fa5f["y"] / _0x172099) * 0x2,
  );
  _0x16dcd2["x"] *= _0x1d50c2["aspect"] || 0x1;
  let _0x13044c = pt(_0x4afe27, _0x5341f8, _0x1d50c2, _0x16dcd2);
  if (_0x13044c["score"] < 0x0) return _(_0x4afe27, _0x5341f8, _0x1d50c2);
  let _0x22b404 = new _0x3096cd["Raycaster"]();
  _0x22b404["setFromCamera"](
    new _0x3096cd["Vector2"](
      (_0x34fa5f["x"] / _0x58fdd7) * 0x2 - 0x1,
      0x1 - (_0x34fa5f["y"] / _0x172099) * 0x2,
    ),
    _0x1d50c2,
  );
  let _0x3276d4 = N[_0x13044c["index"]],
    _0x324905 = _0x4afe27["clone"]()["lerp"](_0x5341f8, 0.5),
    _0x1a829c = _0x324905["sub"](_0x22b404["ray"]["origin"]),
    _0x402834 = _0x3276d4["dot"](_0x22b404["ray"]["direction"]),
    _0x5ceef5 = 0x1 - _0x402834 * _0x402834;
  if (_0x5ceef5 < 0.000001) return _(_0x4afe27, _0x5341f8, _0x1d50c2);
  let _0x3d0511 =
    (_0x402834 * _0x22b404["ray"]["direction"]["dot"](_0x1a829c) - _0x3276d4["dot"](_0x1a829c)) /
    _0x5ceef5;
  return _0x3276d4["clone"]()["multiplyScalar"](_0x3d0511);
}
function Et(
  _0x8ff9db,
  _0x173cb5,
  _0x3b54cc,
  _0x5596b9,
  _0x25f130,
  _0x368853,
  _0x123d4e,
  _0x38562d,
) {
  let _0x276950 = ht(_0x8ff9db, _0x173cb5, _0x3b54cc),
    _0x43522f =
      N["find"]((_0x4a679a) => Math["abs"](_0x276950["dot"](_0x4a679a)) > 1e-9) ||
      N["find"](
        (_0x4ed02a) =>
          Math["abs"](_0x4ed02a["dot"](_0x173cb5["clone"]()["sub"](_0x8ff9db)["normalize"]())) <
          0.999,
      );
  if (!_0x43522f || !_0x123d4e || !_0x38562d) return _0x276950;
  let _0x747eaa = _0x8ff9db["clone"]()["lerp"](_0x173cb5, 0.5),
    _0x4770bb = (_0x5487ed) => {
      let _0x4de3c7 = new _0x3096cd["Raycaster"]();
      _0x4de3c7["setFromCamera"](
        new _0x3096cd["Vector2"](
          (_0x5487ed["x"] / _0x123d4e) * 0x2 - 0x1,
          0x1 - (_0x5487ed["y"] / _0x38562d) * 0x2,
        ),
        _0x5596b9,
      );
      let _0x28f72e = _0x747eaa["clone"]()["sub"](_0x4de3c7["ray"]["origin"]),
        _0x5cc90 = _0x43522f["dot"](_0x4de3c7["ray"]["direction"]),
        _0x55634a = 0x1 - _0x5cc90 * _0x5cc90;
      return _0x55634a < 0.000001
        ? null
        : (_0x5cc90 * _0x4de3c7["ray"]["direction"]["dot"](_0x28f72e) -
            _0x43522f["dot"](_0x28f72e)) /
            _0x55634a;
    },
    _0xdbe0f9 = _0x4770bb(_0x25f130),
    _0x5dfd95 = _0x4770bb(_0x368853);
  return _0xdbe0f9 === null || _0x5dfd95 === null
    ? _0x276950
    : _0x276950["addScaledVector"](_0x43522f, _0x5dfd95 - _0xdbe0f9);
}
function E(_0x42b5ba, _0x274843 = {}) {
  let _0x368176 = document["createElementNS"](yt, _0x42b5ba);
  for (let [_0x64bdc8, _0x164087] of Object["entries"](_0x274843))
    _0x368176["setAttribute"](_0x64bdc8, String(_0x164087));
  return _0x368176;
}
function V(_0x486ba6, _0x5a0ec2, _0x45c329) {
  (_0x486ba6["setAttribute"]("x1", _0x5a0ec2["x"]),
    _0x486ba6["setAttribute"]("y1", _0x5a0ec2["y"]),
    _0x486ba6["setAttribute"]("x2", _0x45c329["x"]),
    _0x486ba6["setAttribute"]("y2", _0x45c329["y"]));
}
function W(_0x18f4ef, _0x422e48, _0x18ea8a) {
  let _0x18bae5 = _0x422e48["x"] - _0x18f4ef["x"],
    _0x487c4b = _0x422e48["y"] - _0x18f4ef["y"],
    _0x1970c1 = Math["hypot"](_0x18bae5, _0x487c4b);
  return _0x1970c1 < 0.000001 ? _0x18ea8a : { x: _0x18bae5 / _0x1970c1, y: _0x487c4b / _0x1970c1 };
}
var ct = class {
  constructor(_0x2d2657) {
    ((this["view"] = _0x2d2657),
      (this["nodes"] = new Map()),
      (this["preview"] = null),
      (this["pastePreview"] = []),
      (this["batchPreview"] = []),
      (this["svg"] = E("svg", { id: "dimension-overlay", "aria-hidden": "true" })),
      _0x2d2657["el"]["append"](this["svg"]),
      (this["drag"] = null),
      this["bindEditing"](),
      (this["autoNodes"] = []),
      (this["autoSpecs"] = []),
      (this["snapFeedback"] = null),
      (this["snapNodes"] = []),
      (this["tapePreview"] = null),
      (this["tapeNode"] = E("g", { class: "tape-measure", "data-tape-measure": "" })),
      (this["tapeLine"] = E("line")),
      (this["tapeBackground"] = E("rect", { rx: 0x5 })),
      (this["tapeText"] = E("text", { "text-anchor": "middle", "dominant-baseline": "central" })),
      (this["tapeEnds"] = [E("circle", { r: 0x5 }), E("circle", { r: 0x5 })]),
      this["tapeNode"]["append"](
        this["tapeLine"],
        this["tapeBackground"],
        this["tapeText"],
        ...this["tapeEnds"],
      ),
      this["svg"]["append"](this["tapeNode"]));
  }
  ["bindEditing"]() {
    (this["svg"]["addEventListener"](
      "wheel",
      (_0x4ce285) => {
        (_0x4ce285["preventDefault"](), _0x4ce285["stopPropagation"]());
        let _0x30a8fc = this["svg"]["getBoundingClientRect"](),
          _0x308213 = Q(_0x4ce285, _0x30a8fc["height"]);
        _0x308213 &&
          this["view"]["navigation"]["zoom"](
            _0x4ce285["clientX"] - _0x30a8fc["left"],
            _0x4ce285["clientY"] - _0x30a8fc["top"],
            _0x308213,
          );
      },
      { passive: !0x1 },
    ),
      this["svg"]["addEventListener"]("pointerdown", (_0x454f9) => {
        _0x454f9["button"] === 0x1 &&
          (_0x454f9["preventDefault"](),
          _0x454f9["stopPropagation"](),
          this["view"]["app"]["input"]["router"]["pointerDown"](_0x454f9));
      }),
      this["svg"]["addEventListener"]("pointerdown", (_0x4eab8e) => {
        if (
          _0x4eab8e["button"] !== 0x0 ||
          this["view"]["app"]["input"]?.["toolId"] !== "select" ||
          this["view"]["app"]["boardMode"]?.["active"] ||
          this["view"]["app"]["editingBoardId"]
        )
          return;
        let _0x1229a7 =
            _0x4eab8e["target"]["closest"]("[data-dimension-id]")?.["dataset"]["dimensionId"],
          _0x5b9257 = this["view"]["app"]["doc"]["state"]["entities"]["find"](
            (_0x3cd7f1) =>
              _0x3cd7f1["id"] === _0x1229a7 &&
              _0x3cd7f1["type"] === "dimension" &&
              !_0x3cd7f1["hidden"],
          );
        if (
          !_0x5b9257 ||
          (this["view"]["app"]["editingGroup"] &&
            _0x5b9257["groupId"] !== this["view"]["app"]["editingGroup"]) ||
          (_0x4eab8e["preventDefault"](),
          _0x4eab8e["stopPropagation"](),
          this["view"]["app"]["doc"]["select"]([_0x1229a7]),
          !_0x4eab8e["target"]["classList"]["contains"]("dimension-text") || _0x5b9257["locked"])
        )
          return;
        let _0x318e19 = this["svg"]["getBoundingClientRect"]();
        ((this["drag"] = {
          id: _0x1229a7,
          pointerId: _0x4eab8e["pointerId"],
          start: {
            x: _0x4eab8e["clientX"] - _0x318e19["left"],
            y: _0x4eab8e["clientY"] - _0x318e19["top"],
          },
          current: null,
          offset: null,
          state: this["view"]["app"]["doc"]["state"],
        }),
          this["svg"]["setPointerCapture"](_0x4eab8e["pointerId"]));
      }),
      this["svg"]["addEventListener"]("pointermove", (_0x5314a7) => {
        if (!this["drag"] || _0x5314a7["pointerId"] !== this["drag"]["pointerId"]) return;
        let _0x31b385 = this["svg"]["getBoundingClientRect"](),
          _0x15a8e9 = {
            x: _0x5314a7["clientX"] - _0x31b385["left"],
            y: _0x5314a7["clientY"] - _0x31b385["top"],
          };
        if (
          Math["hypot"](
            _0x15a8e9["x"] - this["drag"]["start"]["x"],
            _0x15a8e9["y"] - this["drag"]["start"]["y"],
          ) < 0x3 &&
          !this["drag"]["current"]
        )
          return;
        let _0x34d398 = this["drag"]["state"]["entities"]["find"](
          (_0x3b48ba) => _0x3b48ba["id"] === this["drag"]["id"],
        );
        if (!_0x34d398) {
          this["cancelDrag"]();
          return;
        }
        let { a: _0x3272e6, b: _0x89b6af } = O(_0x34d398, this["drag"]["state"]);
        ((this["drag"]["current"] = _0x15a8e9),
          (this["drag"]["offset"] = Et(
            _0x3272e6["point"],
            _0x89b6af["point"],
            new _0x3096cd["Vector3"](
              ...(_0x34d398["offset"] ||
                _(_0x3272e6["point"], _0x89b6af["point"], null)["toArray"]()),
            ),
            this["view"]["camera"],
            this["drag"]["start"],
            _0x15a8e9,
            _0x31b385["width"],
            _0x31b385["height"],
          )));
      }),
      this["svg"]["addEventListener"]("pointerup", (_0xc76512) => {
        if (!this["drag"] || _0xc76512["pointerId"] !== this["drag"]["pointerId"]) return;
        let { id: _0x281112, offset: _0x194a26, state: _0x34023a } = this["drag"];
        if ((this["cancelDrag"](), !!_0x194a26)) {
          if (this["view"]["app"]["doc"]["state"] !== _0x34023a) {
            this["view"]["app"]["ui"]["message"]("工程已变化，请重新拖动标注", !0x0);
            return;
          }
          try {
            this["view"]["app"]["doc"]["transactEntities"]("移动尺寸标注", (_0x5135f8) => {
              let _0x3c2a0f = _0x5135f8["entities"]["find"](
                (_0x1c53af) => _0x1c53af["id"] === _0x281112,
              );
              if (!_0x3c2a0f || _0x3c2a0f["locked"]) throw Error("尺寸标注不可编辑");
              _0x3c2a0f["offset"] = _0x194a26["toArray"]();
            });
          } catch (_0x580c76) {
            this["view"]["app"]["ui"]["message"](_0x580c76["message"], !0x0);
          }
        }
      }),
      this["svg"]["addEventListener"]("pointercancel", () => this["cancelDrag"]()),
      window["addEventListener"](
        "keydown",
        (_0x4e2a73) => {
          _0x4e2a73["key"] === "Escape" &&
            this["drag"] &&
            (_0x4e2a73["preventDefault"](),
            _0x4e2a73["stopImmediatePropagation"](),
            this["cancelDrag"]());
        },
        !0x0,
      ),
      window["addEventListener"]("blur", () => this["cancelDrag"]()));
  }
  ["updateHitTesting"]() {
    let _0x4d51e5 = this["view"]["app"]["input"],
      _0x5adc63 =
        _0x4d51e5?.["toolId"] === "select" &&
        !_0x4d51e5["navigationMode"] &&
        !_0x4d51e5["runtime"]["suspended"] &&
        !this["view"]["app"]["boardMode"]?.["active"] &&
        !this["view"]["app"]["editingBoardId"];
    (this["svg"]["classList"]["toggle"]("dimension-editable", _0x5adc63),
      _0x5adc63 || this["cancelDrag"]());
  }
  ["cancelDrag"]() {
    (this["drag"] &&
      this["svg"]["hasPointerCapture"](this["drag"]["pointerId"]) &&
      this["svg"]["releasePointerCapture"](this["drag"]["pointerId"]),
      (this["drag"] = null));
  }
  ["create"](_0x20f830) {
    let _0x50bca3 = new _0x3096cd["Group"]();
    return (
      (_0x50bca3["userData"]["entityId"] = _0x20f830["id"]),
      (_0x50bca3["userData"]["dimension"] = !0x0),
      (_0x50bca3["raycast"] = () => {}),
      this["ensureNode"](_0x20f830["id"]),
      _0x50bca3
    );
  }
  ["ensureNode"](_0x30af9c) {
    if (this["nodes"]["has"](_0x30af9c)) return this["nodes"]["get"](_0x30af9c);
    let _0xdbd809 = E("g", { "data-dimension-id": _0x30af9c }),
      _0x79e5e1 = E("line", { class: "dimension-extension" }),
      _0x22677b = E("line", { class: "dimension-extension" }),
      _0x857359 = E("line", { class: "dimension-hit-line" }),
      _0x1d6a2 = E("line", { class: "dimension-line" }),
      _0x3e18b4 = E("path", { class: "dimension-tick" }),
      _0xf2261e = E("path", { class: "dimension-tick" }),
      _0x62fda4 = E("text", { class: "dimension-text", "text-anchor": "middle" });
    (_0xdbd809["append"](
      _0x79e5e1,
      _0x22677b,
      _0x857359,
      _0x1d6a2,
      _0x3e18b4,
      _0xf2261e,
      _0x62fda4,
    ),
      this["svg"]["append"](_0xdbd809));
    let _0x453d31 = {
      group: _0xdbd809,
      extensionA: _0x79e5e1,
      extensionB: _0x22677b,
      hitLine: _0x857359,
      main: _0x1d6a2,
      tickA: _0x3e18b4,
      tickB: _0xf2261e,
      text: _0x62fda4,
    };
    return (this["nodes"]["set"](_0x30af9c, _0x453d31), _0x453d31);
  }
  ["sync"](_0x249e1a) {
    let _0x5b8eaa = new Set(
      _0x249e1a["entities"]
        ["filter"]((_0x53bbfe) => _0x53bbfe["type"] === "dimension")
        ["map"]((_0x57e9ed) => _0x57e9ed["id"]),
    );
    for (let _0x2016b4 = 0x0; _0x2016b4 < this["pastePreview"]["length"]; _0x2016b4++)
      _0x5b8eaa["add"]("__paste__" + _0x2016b4);
    for (let _0x5dd955 = 0x0; _0x5dd955 < this["batchPreview"]["length"]; _0x5dd955++)
      _0x5b8eaa["add"]("__batch__" + _0x5dd955);
    _0x5b8eaa["add"]("__preview__");
    for (let _0x94ee23 of this["nodes"]["keys"]())
      _0x5b8eaa["has"](_0x94ee23) ||
        (this["nodes"]["get"](_0x94ee23)["group"]["remove"](), this["nodes"]["delete"](_0x94ee23));
    for (let _0x59211a of _0x249e1a["entities"])
      _0x59211a["type"] === "dimension" && this["ensureNode"](_0x59211a["id"]);
    ((this["syncedState"] = _0x249e1a),
      (this["syncedPasteCount"] = this["pastePreview"]["length"]),
      (this["syncedBatchCount"] = this["batchPreview"]["length"]));
  }
  ["setPreview"](_0x302406, _0x5b7082, _0x5a1829 = null) {
    this["preview"] =
      _0x302406 && _0x5b7082 ? { first: _0x302406, second: _0x5b7082, offset: _0x5a1829 } : null;
  }
  ["setPastePreview"](_0x24b6a0) {
    this["pastePreview"] = _0x24b6a0;
  }
  ["setBatchPreview"](_0x5d1bae) {
    this["batchPreview"] = _0x5d1bae;
  }
  ["setSnapFeedback"](_0x541625) {
    this["snapFeedback"] = _0x541625;
  }
  ["setTapePreview"](_0x15aa6d) {
    ((this["tapePreview"] = _0x15aa6d), this["updateTapePreview"]());
  }
  ["updateTapePreview"]() {
    let _0x4fa8c1 = this["tapePreview"],
      _0x5220f1 = _0x4fa8c1 && this["view"]["project"](_0x4fa8c1["a"]),
      _0x41be9f = _0x4fa8c1 && this["view"]["project"](_0x4fa8c1["b"]);
    if (
      !_0x5220f1 ||
      !_0x41be9f ||
      ![_0x5220f1, _0x41be9f]["every"](
        (_0x4dc2b0) =>
          Number["isFinite"](_0x4dc2b0["x"]) &&
          Number["isFinite"](_0x4dc2b0["y"]) &&
          _0x4dc2b0["z"] > -0x1 &&
          _0x4dc2b0["z"] < 0x1,
      )
    ) {
      this["tapeNode"]["setAttribute"]("display", "none");
      return;
    }
    (this["tapeNode"]["removeAttribute"]("display"),
      (this["tapeNode"]["dataset"]["live"] = String(!!_0x4fa8c1["live"])));
    let _0x5899ee = "#" + _0x4fa8c1["color"]["toString"](0x10)["padStart"](0x6, "0"),
      _0x10a6dd = (_0x5220f1["x"] + _0x41be9f["x"]) / 0x2,
      _0x33972d = (_0x5220f1["y"] + _0x41be9f["y"]) / 0x2,
      _0x50aa07 = _0x4fa8c1["a"]["distanceTo"](_0x4fa8c1["b"])["toFixed"](0x3) + "\x20mm",
      _0x1e604a = _0x50aa07["length"] * 0x9 + 0x16,
      _0x46abbb =
        Math["hypot"](_0x41be9f["x"] - _0x5220f1["x"], _0x41be9f["y"] - _0x5220f1["y"]) >= 0x1;
    for (let _0x37a19e of [this["tapeLine"], this["tapeBackground"], this["tapeText"]])
      _0x37a19e["setAttribute"]("display", _0x46abbb ? "" : "none");
    for (let [_0x496b42, _0x5765aa] of [_0x5220f1, _0x41be9f]["entries"]()) {
      let _0x3cbf2c = this["tapeEnds"][_0x496b42];
      (_0x3cbf2c["setAttribute"]("display", _0x496b42 && !_0x46abbb ? "none" : ""),
        _0x3cbf2c["setAttribute"]("cx", _0x5765aa["x"]),
        _0x3cbf2c["setAttribute"]("cy", _0x5765aa["y"]),
        _0x3cbf2c["setAttribute"]("fill", _0x5899ee));
    }
    (this["tapeLine"]["setAttribute"]("x1", _0x5220f1["x"]),
      this["tapeLine"]["setAttribute"]("y1", _0x5220f1["y"]),
      this["tapeLine"]["setAttribute"]("x2", _0x41be9f["x"]),
      this["tapeLine"]["setAttribute"]("y2", _0x41be9f["y"]),
      this["tapeLine"]["setAttribute"]("stroke", _0x5899ee),
      this["tapeBackground"]["setAttribute"]("x", _0x10a6dd - _0x1e604a / 0x2),
      this["tapeBackground"]["setAttribute"]("y", _0x33972d - 0x10),
      this["tapeBackground"]["setAttribute"]("width", _0x1e604a),
      this["tapeBackground"]["setAttribute"]("height", 0x20),
      this["tapeText"]["setAttribute"]("x", _0x10a6dd),
      this["tapeText"]["setAttribute"]("y", _0x33972d),
      this["tapeText"]["setAttribute"]("fill", _0x5899ee),
      (this["tapeText"]["textContent"] = _0x50aa07));
  }
  ["update"](_0x370e36, { moving: _0x7b5628 = !0x1 } = {}) {
    (this["updateHitTesting"](),
      this["drag"] && this["drag"]["state"] !== _0x370e36 && this["cancelDrag"]());
    let _0x2c7bf1 =
      this["syncedState"] !== _0x370e36 ||
      this["syncedPasteCount"] !== this["pastePreview"]["length"] ||
      this["syncedBatchCount"] !== this["batchPreview"]["length"];
    _0x2c7bf1 && this["sync"](_0x370e36);
    let _0x4e62c5 = this["view"]["camera"],
      _0x20a662 = [
        _0x4e62c5["position"]["x"]["toFixed"](0x2),
        _0x4e62c5["position"]["y"]["toFixed"](0x2),
        _0x4e62c5["position"]["z"]["toFixed"](0x2),
        _0x4e62c5["quaternion"]["x"]["toFixed"](0x4),
        _0x4e62c5["quaternion"]["y"]["toFixed"](0x4),
        _0x4e62c5["quaternion"]["z"]["toFixed"](0x4),
        _0x4e62c5["quaternion"]["w"]["toFixed"](0x4),
        _0x4e62c5["zoom"]["toFixed"](0x4),
        this["view"]["el"]["clientWidth"],
        this["view"]["el"]["clientHeight"],
        this["view"]["app"]["doc"]["selection"]["size"],
        [...this["view"]["app"]["doc"]["selection"]]["join"](","),
        this["drag"]
          ? this["drag"]["id"] + ":" + this["drag"]["offset"]?.["toArray"]()["join"](",")
          : "",
        this["preview"]
          ? (this["preview"]["first"]?.["point"] || this["preview"]["first"]) +
            ":" +
            (this["preview"]["second"]?.["point"] || this["preview"]["second"])
          : "",
        this["snapFeedback"]
          ? this["snapFeedback"]["kind"] + ":" + this["snapFeedback"]["point"]?.["join"]?.(",")
          : "",
        this["tapePreview"]
          ? this["tapePreview"]["a"]?.["toArray"]?.()["join"](",") +
            ":" +
            this["tapePreview"]["b"]?.["toArray"]?.()["join"](",")
          : "",
        this["boardPreview"] ? this["boardPreview"]["id"] : "",
        this["view"]["movePreview"]
          ? this["view"]["movePreview"]["delta"]?.["toArray"]()["join"](",")
          : "",
        this["pastePreview"]["length"],
        this["batchPreview"]["length"],
      ]["join"]("|");
    if (!_0x2c7bf1 && _0x20a662 === this["_lastRenderKey"] && this["_lastStateRef"] === _0x370e36)
      return;
    let _0x15617f = performance["now"]();
    if (
      _0x7b5628 &&
      this["nodes"]["size"] > 0x10 &&
      !this["drag"] &&
      !this["preview"] &&
      !this["tapePreview"] &&
      _0x15617f - (this["_lastMovingUpdate"] || 0x0) < 0x22
    )
      return;
    ((this["_lastMovingUpdate"] = _0x15617f),
      (this["_lastRenderKey"] = _0x20a662),
      (this["_lastStateRef"] = _0x370e36));
    for (let _0x3b24e3 of _0x370e36["entities"])
      _0x3b24e3["type"] === "dimension" &&
        this["renderEntity"](
          this["drag"]?.["id"] === _0x3b24e3["id"] && this["drag"]["offset"]
            ? { ..._0x3b24e3, offset: this["drag"]["offset"]["toArray"]() }
            : _0x3b24e3,
          O(_0x3b24e3, _0x370e36),
          this["ensureNode"](_0x3b24e3["id"]),
        );
    for (let [_0x1c910d, _0x2aeaff] of this["pastePreview"]["entries"]()) {
      let _0x2b05e8 = {
        ..._0x2aeaff,
        endpoints: _0x2aeaff["endpoints"]["map"]((_0x4c758e) => ({ point: _0x4c758e["point"] })),
      };
      this["renderEntity"](
        _0x2b05e8,
        O(_0x2b05e8, _0x370e36),
        this["ensureNode"]("__paste__" + _0x1c910d),
        !0x0,
      );
    }
    for (let [_0x3231a7, _0x2d39ed] of this["batchPreview"]["entries"]())
      this["renderEntity"](
        _0x2d39ed,
        O(_0x2d39ed, _0x370e36),
        this["ensureNode"]("__batch__" + _0x3231a7),
        !0x0,
      );
    let _0x3d6b06 = this["ensureNode"]("__preview__");
    if (this["preview"]) {
      let _0x5a4afc = this["preview"]["first"]?.["point"] || this["preview"]["first"],
        _0x3eb433 = this["preview"]["second"]?.["point"] || this["preview"]["second"],
        _0x2a0e4f =
          _0x5a4afc instanceof _0x3096cd["Vector3"]
            ? _0x5a4afc
            : new _0x3096cd["Vector3"](..._0x5a4afc),
        _0x30c12f =
          _0x3eb433 instanceof _0x3096cd["Vector3"]
            ? _0x3eb433
            : new _0x3096cd["Vector3"](..._0x3eb433),
        _0x38a160 =
          this["preview"]["offset"] || _(_0x2a0e4f, _0x30c12f, this["view"]["camera"], lt);
      this["renderEntity"](
        {
          id: "__preview__",
          endpoints: [
            { point: _0x2a0e4f["toArray"]?.() || _0x2a0e4f },
            { point: _0x30c12f["toArray"]?.() || _0x30c12f },
          ],
          offset: _0x38a160["toArray"](),
          precision: 0x1,
        },
        {
          a: { point: _0x2a0e4f, broken: !0x1 },
          b: { point: _0x30c12f, broken: !0x1 },
          distance: _0x2a0e4f["distanceTo"](_0x30c12f),
          broken: !0x1,
        },
        _0x3d6b06,
        !0x0,
      );
    } else _0x3d6b06["group"]["setAttribute"]("display", "none");
    (this["updateAutomatic"](_0x370e36), this["updateSnapFeedback"](), this["updateTapePreview"]());
  }
  ["ensureAutoNode"](_0x4c3fcb) {
    if (this["autoNodes"][_0x4c3fcb]) return this["autoNodes"][_0x4c3fcb];
    let _0x1d38c9 = E("g", { class: "auto-dimension", "data-auto-dimension": _0x4c3fcb }),
      _0x2a9c34 = E("line", { class: "auto-dimension-line" }),
      _0x931a8c = [E("path"), E("path")],
      _0x5a786f = E("rect", { class: "auto-dimension-label-bg", rx: 0x2 }),
      _0x4dedab = E("text", {
        class: "auto-dimension-label",
        "text-anchor": "middle",
        "dominant-baseline": "central",
      }),
      _0x29201b = {
        group: _0x1d38c9,
        line: _0x2a9c34,
        arrows: _0x931a8c,
        background: _0x5a786f,
        label: _0x4dedab,
        spec: null,
        screenPos: null,
      },
      _0x4b54ab = (_0x7e4ccb) => {
        !_0x29201b["spec"] ||
          _0x29201b["spec"]["kind"] !== "net-clearance" ||
          (_0x7e4ccb["stopPropagation"](),
          _0x7e4ccb["preventDefault"](),
          this["openClearanceEditor"](_0x29201b["spec"], _0x29201b["screenPos"]));
      };
    return (
      _0x5a786f["addEventListener"]("pointerdown", _0x4b54ab),
      _0x4dedab["addEventListener"]("pointerdown", _0x4b54ab),
      _0x1d38c9["append"](_0x2a9c34, ..._0x931a8c, _0x5a786f, _0x4dedab),
      this["svg"]["append"](_0x1d38c9),
      (this["autoNodes"][_0x4c3fcb] = _0x29201b)
    );
  }
  ["openClearanceEditor"](_0x582e01, _0x158107) {
    if (!_0x582e01 || _0x582e01["kind"] !== "net-clearance" || !_0x158107) return;
    let _0x41a1da = this["view"]["app"],
      _0x220870 = _0x41a1da["doc"]["state"]["entities"]["find"](
        (_0x322b85) => _0x322b85["id"] === _0x582e01["hostId"],
      );
    if (
      !_0x220870 ||
      _0x220870["locked"] ||
      _0x220870["hidden"] ||
      !_0x41a1da["doc"]["selection"]["has"](_0x220870["id"])
    )
      return;
    this["closeClearanceEditor"]?.();
    let _0x39b98e = document["createElement"]("input");
    ((_0x39b98e["type"] = "text"),
      (_0x39b98e["inputMode"] = "decimal"),
      (_0x39b98e["value"] = String(Number(_0x582e01["value"]["toFixed"](0x1)))),
      (_0x39b98e["title"] = "输入目标内径净距\x20(mm)，回车确认，Esc\x20取消"),
      (_0x39b98e["style"]["cssText"] =
        "position:absolute;left:" +
        Math["round"](_0x158107["x"] - 0x2a) +
        "px;top:" +
        Math["round"](_0x158107["y"] - 0xd) +
        "px;width:84px;height:26px;padding:0\x206px;border:2px\x20solid\x20#2563eb;border-radius:5px;background:#ffffff;color:#0f172a;font:600\x2012px/22px\x20system-ui,-apple-system,sans-serif;text-align:center;box-shadow:0\x204px\x2012px\x20rgba(15,23,42,.22);z-index:40;outline:none;"));
    let _0x1e5b17 = !0x1,
      _0x272380 = () => {
        _0x1e5b17 ||
          ((_0x1e5b17 = !0x0),
          _0x39b98e["parentNode"] && _0x39b98e["parentNode"]["removeChild"](_0x39b98e),
          this["closeClearanceEditor"] === _0x272380 && (this["closeClearanceEditor"] = null));
      };
    this["closeClearanceEditor"] = _0x272380;
    let _0x2d0b54 = () => {
      let _0x3f8c88 = _0x39b98e["value"]["trim"](),
        _0x1a0917 = Number(_0x3f8c88);
      if (
        (_0x272380(),
        !_0x3f8c88 || !Number["isFinite"](_0x1a0917) || _0x1a0917 < 0x0 || _0x1a0917 > 0x186a0)
      ) {
        _0x41a1da["ui"]["message"]("请输入有效的内径尺寸（0\x20—\x20100000\x20mm）", !0x0);
        return;
      }
      let _0x239de8 = _0x582e01["value"] - _0x1a0917;
      if (Math["abs"](_0x239de8) < 0.000001) return;
      let _0x1dd8c1 = _0x582e01["b"]["clone"]()["sub"](_0x582e01["a"]);
      if (_0x1dd8c1["lengthSq"]() < 1e-10) return;
      _0x1dd8c1["normalize"]();
      let _0x10129a = _0x1dd8c1["multiplyScalar"](_0x239de8),
        _0x33470f = [..._0x41a1da["doc"]["selection"]]["filter"]((_0x1208b1) => {
          let _0x24669f = _0x41a1da["doc"]["state"]["entities"]["find"](
            (_0x8d6f12) => _0x8d6f12["id"] === _0x1208b1,
          );
          return _0x24669f && !_0x24669f["locked"] && !_0x24669f["hidden"];
        });
      _0x33470f["length"] &&
        (_0x41a1da["doc"]["transactEntities"]("调整内径净距", (_0x12edda) => {
          for (let _0x47a91e of _0x33470f) {
            let _0x424b76 = _0x12edda["entities"]["find"](
              (_0x4f945b) => _0x4f945b["id"] === _0x47a91e,
            );
            _0x424b76 &&
              ((_0x424b76["position"] = new _0x3096cd["Vector3"](..._0x424b76["position"])
                ["add"](_0x10129a)
                ["toArray"]()),
              _0x424b76["endpoints"] &&
                _0x424b76["endpoints"]["forEach"](
                  (_0x12a471) =>
                    (_0x12a471["point"] = new _0x3096cd["Vector3"](..._0x12a471["point"])
                      ["add"](_0x10129a)
                      ["toArray"]()),
                ));
          }
        }),
        _0x41a1da["ui"]["message"](
          "已将内径净距调整为\x20" + Number(_0x1a0917["toFixed"](0x1)) + "\x20mm",
        ));
    };
    (_0x39b98e["addEventListener"]("keydown", (_0x3f1150) => {
      (_0x3f1150["stopPropagation"](),
        _0x3f1150["key"] === "Enter"
          ? (_0x3f1150["preventDefault"](), _0x2d0b54())
          : _0x3f1150["key"] === "Escape" && (_0x3f1150["preventDefault"](), _0x272380()));
    }),
      _0x39b98e["addEventListener"]("pointerdown", (_0x3b1212) => _0x3b1212["stopPropagation"]()),
      _0x39b98e["addEventListener"]("blur", () => _0x272380()),
      this["view"]["el"]["append"](_0x39b98e),
      _0x39b98e["focus"](),
      _0x39b98e["select"]());
  }
  ["updateAutomatic"](_0x2fe872) {
    let _0x5933a9 = this["view"]["previewProfileDefinition"]
      ? {
          ..._0x2fe872,
          definitions: {
            ..._0x2fe872["definitions"],
            [this["view"]["previewProfileDefinition"]["id"]]:
              this["view"]["previewProfileDefinition"],
          },
        }
      : _0x2fe872;
    this["entityLookupState"] !== _0x2fe872 &&
      ((this["entityLookup"] = new Map(
        _0x2fe872["entities"]["map"]((_0x16622e) => [_0x16622e["id"], _0x16622e]),
      )),
      (this["entityLookupState"] = _0x2fe872));
    let _0xe1fac5 = [...this["view"]["app"]["doc"]["selection"]],
      _0x3a67c4 = _0xe1fac5["map"]((_0x50297f) => {
        let _0x1d89dd = this["entityLookup"]["get"](_0x50297f),
          _0x434391 = this["view"]["objects"]["get"](_0x50297f);
        return _0x1d89dd && _0x434391
          ? {
              ..._0x1d89dd,
              position: _0x434391["position"]["toArray"](),
              quaternion: _0x434391["quaternion"]["toArray"](),
              length: _0x434391["scale"]["z"],
            }
          : null;
      })["filter"](Boolean),
      _0xd9b3c8 = JSON["stringify"]([
        _0xe1fac5,
        _0x3a67c4["map"]((_0x28e44f) => [
          _0x28e44f["id"],
          _0x28e44f["position"],
          _0x28e44f["quaternion"],
          _0x28e44f["length"],
        ]),
        this["view"]["previewProfileEntity"],
        this["view"]["previewProfileDefinition"]?.["meshHash"],
      ]);
    ((this["automaticState"] !== _0x2fe872 || this["automaticKey"] !== _0xd9b3c8) &&
      ((this["cachedAutomaticSpecs"] =
        _0xe1fac5["length"] || this["view"]["previewProfileEntity"]
          ? ot(_0x5933a9, {
              selectedIds: _0xe1fac5,
              preview: this["view"]["previewProfileEntity"],
              liveEntities: _0x3a67c4,
            })
          : []),
      (this["automaticState"] = _0x2fe872),
      (this["automaticKey"] = _0xd9b3c8)),
      (this["autoSpecs"] = [...this["cachedAutomaticSpecs"]]));
    {
      let _0x376e69 =
          _0xe1fac5["length"] === 0x1 ? this["entityLookup"]["get"](_0xe1fac5[0x0]) : null,
        _0x4d1c8f =
          this["boardPreview"] ||
          (_0x376e69?.["boardSurface"]
            ? _0x376e69
            : _0x376e69?.["boardSegment"]
              ? this["entityLookup"]["get"](_0x376e69["boardSegment"]["designId"])
              : null);
      if (_0x4d1c8f?.["boardSurface"]) {
        let _0x441104 = _0x4d1c8f["boardSurface"],
          _0x5cc25c = _0x441104["sourceDesign"] || _0x4d1c8f,
          _0x46946e = new _0x3096cd["Quaternion"](..._0x5cc25c["quaternion"]),
          _0x47cc07 = new _0x3096cd["Vector3"](..._0x5cc25c["position"]),
          _0x2b6151 = (_0x58a71d, _0x16da31, _0x47e635) =>
            new _0x3096cd["Vector3"](_0x58a71d, _0x16da31, _0x47e635)
              ["applyQuaternion"](_0x46946e)
              ["add"](_0x47cc07);
        this["autoSpecs"]["push"](
          {
            kind: "board-width",
            a: _0x2b6151(0x0, 0x0, _0x441104["thickness"]),
            b: _0x2b6151(_0x441104["width"], 0x0, _0x441104["thickness"]),
            value: _0x441104["width"],
          },
          {
            kind: "board-height",
            a: _0x2b6151(0x0, 0x0, _0x441104["thickness"]),
            b: _0x2b6151(0x0, _0x441104["height"], _0x441104["thickness"]),
            value: _0x441104["height"],
          },
          {
            kind: "board-thickness",
            a: _0x2b6151(_0x441104["width"], _0x441104["height"], 0x0),
            b: _0x2b6151(_0x441104["width"], _0x441104["height"], _0x441104["thickness"]),
            value: _0x441104["thickness"],
          },
        );
      }
    }
    this["snapFeedback"] &&
      (this["autoSpecs"] = this["autoSpecs"]["filter"](
        (_0x19b8ea) => _0x19b8ea["hostId"] !== this["snapFeedback"]["targetId"],
      ));
    for (let [_0x4b208f, _0x194ec2] of this["autoSpecs"]["entries"]()) {
      let _0x16466b = this["ensureAutoNode"](_0x4b208f),
        _0x17a81a = this["view"]["project"](_0x194ec2["a"]),
        _0x33d906 = this["view"]["project"](_0x194ec2["b"]);
      if (
        ![_0x17a81a, _0x33d906]["every"](
          (_0x4298e7) =>
            Number["isFinite"](_0x4298e7["x"]) &&
            Number["isFinite"](_0x4298e7["y"]) &&
            _0x4298e7["z"] > -0x1 &&
            _0x4298e7["z"] < 0x1,
        )
      ) {
        _0x16466b["group"]["setAttribute"]("display", "none");
        continue;
      }
      let _0x5590f0 = _0x33d906["x"] - _0x17a81a["x"],
        _0x375ae9 = _0x33d906["y"] - _0x17a81a["y"],
        _0x5c89eb = Math["hypot"](_0x5590f0, _0x375ae9);
      if (_0x5c89eb < 0x22 && _0x194ec2["kind"] !== "board-thickness") {
        _0x16466b["group"]["setAttribute"]("display", "none");
        continue;
      }
      _0x5c89eb < 0x22 &&
        ((_0x33d906["x"] = _0x17a81a["x"] + 0x2a),
        (_0x33d906["y"] = _0x17a81a["y"] - 0x12),
        (_0x5590f0 = _0x33d906["x"] - _0x17a81a["x"]),
        (_0x375ae9 = _0x33d906["y"] - _0x17a81a["y"]),
        (_0x5c89eb = Math["hypot"](_0x5590f0, _0x375ae9)));
      let _0x46cb9e = { x: _0x5590f0 / _0x5c89eb, y: _0x375ae9 / _0x5c89eb },
        _0x195673 = { x: -_0x46cb9e["y"], y: _0x46cb9e["x"] },
        _0x55b980 = _0x17a81a,
        _0x364033 = _0x33d906;
      (_0x16466b["group"]["removeAttribute"]("display"),
        _0x16466b["group"]["setAttribute"]("data-kind", _0x194ec2["kind"]),
        _0x16466b["group"]["setAttribute"](
          "data-value-mm",
          Number(_0x194ec2["value"]["toFixed"](0x3)),
        ),
        V(_0x16466b["line"], _0x55b980, _0x364033));
      for (let [_0x4bd9af, _0x2d48e8, _0x2070b4] of [
        [_0x55b980, 0x1, _0x16466b["arrows"][0x0]],
        [_0x364033, -0x1, _0x16466b["arrows"][0x1]],
      ]) {
        let _0x407f00 = {
            x: _0x4bd9af["x"] + _0x46cb9e["x"] * _0x2d48e8 * 0x9,
            y: _0x4bd9af["y"] + _0x46cb9e["y"] * _0x2d48e8 * 0x9,
          },
          _0x51c8c4 = 0x3;
        _0x2070b4["setAttribute"](
          "d",
          "M\x20" +
            _0x4bd9af["x"]["toFixed"](0x1) +
            "\x20" +
            _0x4bd9af["y"]["toFixed"](0x1) +
            "\x20L\x20" +
            (_0x407f00["x"] + _0x195673["x"] * _0x51c8c4)["toFixed"](0x1) +
            "\x20" +
            (_0x407f00["y"] + _0x195673["y"] * _0x51c8c4)["toFixed"](0x1) +
            "\x20L\x20" +
            (_0x407f00["x"] - _0x195673["x"] * _0x51c8c4)["toFixed"](0x1) +
            "\x20" +
            (_0x407f00["y"] - _0x195673["y"] * _0x51c8c4)["toFixed"](0x1) +
            "\x20Z",
        );
      }
      let _0x187e77 = Number(_0x194ec2["value"]["toFixed"](0x1)) + "\x20mm",
        _0x3280e6 = _0x187e77["length"] * 7.2 + 0xc,
        _0xc913be = (_0x55b980["x"] + _0x364033["x"]) / 0x2,
        _0x48612d = (_0x55b980["y"] + _0x364033["y"]) / 0x2,
        _0xfab313 =
          _0x194ec2["kind"] === "net-clearance" &&
          this["view"]["app"]["doc"]["selection"]["has"](_0x194ec2["hostId"]) &&
          !this["entityLookup"]?.["get"](_0x194ec2["hostId"])?.["locked"];
      ((_0x16466b["spec"] = _0xfab313 ? _0x194ec2 : null),
        (_0x16466b["screenPos"] = _0xfab313 ? { x: _0xc913be, y: _0x48612d } : null),
        (_0x16466b["background"]["style"]["pointerEvents"] = _0xfab313 ? "auto" : "none"),
        (_0x16466b["background"]["style"]["cursor"] = _0xfab313 ? "pointer" : "default"),
        (_0x16466b["background"]["style"]["stroke"] = _0xfab313 ? "#2563eb" : ""),
        (_0x16466b["background"]["style"]["strokeWidth"] = _0xfab313 ? "1" : ""),
        (_0x16466b["label"]["style"]["pointerEvents"] = _0xfab313 ? "auto" : "none"),
        (_0x16466b["label"]["style"]["cursor"] = _0xfab313 ? "pointer" : "default"),
        _0x16466b["background"]["setAttribute"]("x", (_0xc913be - _0x3280e6 / 0x2)["toFixed"](0x1)),
        _0x16466b["background"]["setAttribute"]("y", (_0x48612d - 0x9)["toFixed"](0x1)),
        _0x16466b["background"]["setAttribute"]("width", _0x3280e6["toFixed"](0x1)),
        _0x16466b["background"]["setAttribute"]("height", "18"),
        _0x16466b["label"]["setAttribute"]("x", _0xc913be["toFixed"](0x1)),
        _0x16466b["label"]["setAttribute"]("y", _0x48612d["toFixed"](0x1)),
        (_0x16466b["label"]["textContent"] = _0x187e77));
    }
    for (
      let _0x5b7ca4 = this["autoSpecs"]["length"];
      _0x5b7ca4 < this["autoNodes"]["length"];
      _0x5b7ca4++
    )
      this["autoNodes"][_0x5b7ca4]["group"]["setAttribute"]("display", "none");
  }
  ["ensureSnapNode"](_0x4d344d) {
    if (this["snapNodes"][_0x4d344d]) return this["snapNodes"][_0x4d344d];
    let _0x2dcba2 = E("g", { class: "snap-dimension", "data-snap-segment": _0x4d344d }),
      _0x47a717 = E("line"),
      _0x477392 = [E("path"), E("path")],
      _0x1a70fe = E("rect", { rx: 0x2 }),
      _0x56cb91 = E("text", { "text-anchor": "middle", "dominant-baseline": "central" });
    return (
      _0x2dcba2["append"](_0x47a717, ..._0x477392, _0x1a70fe, _0x56cb91),
      this["svg"]["append"](_0x2dcba2),
      (this["snapNodes"][_0x4d344d] = {
        group: _0x2dcba2,
        line: _0x47a717,
        arrows: _0x477392,
        background: _0x1a70fe,
        label: _0x56cb91,
      })
    );
  }
  ["updateSnapFeedback"]() {
    let _0x1fd8dc = this["snapFeedback"];
    for (let _0x5a6215 = 0x0; _0x5a6215 < 0x2; _0x5a6215++) {
      let _0x406481 = this["ensureSnapNode"](_0x5a6215),
        _0x43c0e3 = _0x1fd8dc?.["distances"]?.[_0x5a6215],
        _0x19cc17 = _0x43c0e3 && this["view"]["project"](_0x43c0e3["a"]),
        _0x23ef3f = _0x43c0e3 && this["view"]["project"](_0x43c0e3["b"]);
      if (
        !_0x19cc17 ||
        !_0x23ef3f ||
        ![_0x19cc17, _0x23ef3f]["every"](
          (_0x3605f5) =>
            Number["isFinite"](_0x3605f5["x"]) &&
            Number["isFinite"](_0x3605f5["y"]) &&
            _0x3605f5["z"] > -0x1 &&
            _0x3605f5["z"] < 0x1,
        )
      ) {
        _0x406481["group"]["setAttribute"]("display", "none");
        continue;
      }
      let _0x1dba01 = _0x23ef3f["x"] - _0x19cc17["x"],
        _0x6fd49f = _0x23ef3f["y"] - _0x19cc17["y"],
        _0x20283a = Math["hypot"](_0x1dba01, _0x6fd49f);
      if (_0x20283a < 0xf) {
        _0x406481["group"]["setAttribute"]("display", "none");
        continue;
      }
      (_0x406481["group"]["removeAttribute"]("display"),
        _0x406481["group"]["setAttribute"](
          "data-value-mm",
          Number(_0x43c0e3["value"]["toFixed"](0x3)),
        ),
        V(_0x406481["line"], _0x19cc17, _0x23ef3f));
      let _0x440887 = { x: _0x1dba01 / _0x20283a, y: _0x6fd49f / _0x20283a },
        _0x530c08 = { x: -_0x440887["y"], y: _0x440887["x"] };
      for (let [_0x1c446c, _0xca451e, _0x29c0f2] of [
        [_0x19cc17, 0x1, _0x406481["arrows"][0x0]],
        [_0x23ef3f, -0x1, _0x406481["arrows"][0x1]],
      ]) {
        let _0x1659e4 = {
          x: _0x1c446c["x"] + _0x440887["x"] * _0xca451e * 0xb,
          y: _0x1c446c["y"] + _0x440887["y"] * _0xca451e * 0xb,
        };
        _0x29c0f2["setAttribute"](
          "d",
          "M\x20" +
            _0x1c446c["x"]["toFixed"](0x1) +
            "\x20" +
            _0x1c446c["y"]["toFixed"](0x1) +
            "\x20L\x20" +
            (_0x1659e4["x"] + _0x530c08["x"] * 3.5)["toFixed"](0x1) +
            "\x20" +
            (_0x1659e4["y"] + _0x530c08["y"] * 3.5)["toFixed"](0x1) +
            "\x20L\x20" +
            (_0x1659e4["x"] - _0x530c08["x"] * 3.5)["toFixed"](0x1) +
            "\x20" +
            (_0x1659e4["y"] - _0x530c08["y"] * 3.5)["toFixed"](0x1) +
            "\x20Z",
        );
      }
      let _0x3f3e62 = Number(_0x43c0e3["value"]["toFixed"](0x1)) + "\x20mm",
        _0x58e0dc = _0x3f3e62["length"] * 7.5 + 0xc,
        _0x4b3b4c = (_0x19cc17["x"] + _0x23ef3f["x"]) / 0x2,
        _0x5b1ea2 = (_0x19cc17["y"] + _0x23ef3f["y"]) / 0x2;
      (_0x406481["background"]["setAttribute"]("x", (_0x4b3b4c - _0x58e0dc / 0x2)["toFixed"](0x1)),
        _0x406481["background"]["setAttribute"]("y", (_0x5b1ea2 - 0xa)["toFixed"](0x1)),
        _0x406481["background"]["setAttribute"]("width", _0x58e0dc["toFixed"](0x1)),
        _0x406481["background"]["setAttribute"]("height", "20"),
        _0x406481["label"]["setAttribute"]("x", _0x4b3b4c["toFixed"](0x1)),
        _0x406481["label"]["setAttribute"]("y", _0x5b1ea2["toFixed"](0x1)),
        (_0x406481["label"]["textContent"] = _0x3f3e62));
    }
    let _0xb6e994 = this["ensureSnapNode"](0x2);
    if (_0x1fd8dc?.["kind"] === "coplanar") {
      let _0x2a9fa7 = this["view"]["project"](_0x1fd8dc["activePoint"]);
      if (
        !Number["isFinite"](_0x2a9fa7["x"]) ||
        !Number["isFinite"](_0x2a9fa7["y"]) ||
        _0x2a9fa7["z"] < -0x1 ||
        _0x2a9fa7["z"] > 0x1
      ) {
        _0xb6e994["group"]["setAttribute"]("display", "none");
        return;
      }
      (_0xb6e994["group"]["removeAttribute"]("display"),
        _0xb6e994["group"]["setAttribute"]("data-kind", "coplanar"),
        _0xb6e994["line"]["setAttribute"]("x1", _0x2a9fa7["x"] - 0x9),
        _0xb6e994["line"]["setAttribute"]("y1", _0x2a9fa7["y"]),
        _0xb6e994["line"]["setAttribute"]("x2", _0x2a9fa7["x"] + 0x9),
        _0xb6e994["line"]["setAttribute"]("y2", _0x2a9fa7["y"]),
        _0xb6e994["arrows"][0x0]["setAttribute"](
          "d",
          "M\x20" +
            (_0x2a9fa7["x"] - 0x7) +
            "\x20" +
            (_0x2a9fa7["y"] - 0x7) +
            "\x20L\x20" +
            (_0x2a9fa7["x"] + 0x7) +
            "\x20" +
            (_0x2a9fa7["y"] - 0x7) +
            "\x20L\x20" +
            (_0x2a9fa7["x"] + 0x7) +
            "\x20" +
            (_0x2a9fa7["y"] + 0x7) +
            "\x20L\x20" +
            (_0x2a9fa7["x"] - 0x7) +
            "\x20" +
            (_0x2a9fa7["y"] + 0x7) +
            "\x20Z",
        ),
        _0xb6e994["arrows"][0x1]["setAttribute"]("d", ""),
        _0xb6e994["background"]["setAttribute"]("x", _0x2a9fa7["x"] + 0xc),
        _0xb6e994["background"]["setAttribute"]("y", _0x2a9fa7["y"] - 0xc),
        _0xb6e994["background"]["setAttribute"]("width", "72"),
        _0xb6e994["background"]["setAttribute"]("height", "22"),
        _0xb6e994["label"]["setAttribute"]("x", _0x2a9fa7["x"] + 0x30),
        _0xb6e994["label"]["setAttribute"]("y", _0x2a9fa7["y"] - 0x1),
        (_0xb6e994["label"]["textContent"] = "端面齐平"));
      return;
    }
    if (!_0x1fd8dc?.["midpoint"]) {
      _0xb6e994["group"]["setAttribute"]("display", "none");
      return;
    }
    let _0x987d44 = this["view"]["project"](
      _0x1fd8dc["distances"][0x0]["b"]["clone"]()["lerp"](_0x1fd8dc["distances"][0x1]["a"], 0.5),
    );
    if (
      !Number["isFinite"](_0x987d44["x"]) ||
      !Number["isFinite"](_0x987d44["y"]) ||
      _0x987d44["z"] < -0x1 ||
      _0x987d44["z"] > 0x1
    ) {
      _0xb6e994["group"]["setAttribute"]("display", "none");
      return;
    }
    (_0xb6e994["group"]["removeAttribute"]("display"),
      _0xb6e994["group"]["setAttribute"]("data-kind", "midpoint"),
      _0xb6e994["line"]["setAttribute"]("x1", _0x987d44["x"] - 0xa),
      _0xb6e994["line"]["setAttribute"]("y1", _0x987d44["y"]),
      _0xb6e994["line"]["setAttribute"]("x2", _0x987d44["x"] + 0xa),
      _0xb6e994["line"]["setAttribute"]("y2", _0x987d44["y"]),
      _0xb6e994["arrows"][0x0]["setAttribute"](
        "d",
        "M\x20" +
          (_0x987d44["x"] - 0x6) +
          "\x20" +
          (_0x987d44["y"] - 0x6) +
          "\x20L\x20" +
          (_0x987d44["x"] + 0x6) +
          "\x20" +
          (_0x987d44["y"] - 0x6) +
          "\x20L\x20" +
          (_0x987d44["x"] + 0x6) +
          "\x20" +
          (_0x987d44["y"] + 0x6) +
          "\x20L\x20" +
          (_0x987d44["x"] - 0x6) +
          "\x20" +
          (_0x987d44["y"] + 0x6) +
          "\x20Z",
      ),
      _0xb6e994["arrows"][0x0]["setAttribute"](
        "style",
        "fill:rgba(254,243,199,0.45);stroke:#f59e0b;stroke-width:2;",
      ),
      _0xb6e994["arrows"][0x1]["setAttribute"]("d", ""),
      _0xb6e994["background"]["setAttribute"]("width", "0"),
      (_0xb6e994["label"]["textContent"] = ""));
  }
  ["renderEndpoint"](_0x5b52e7, _0x5d662d, _0x5edf01, _0xfe6c98, _0x10314a) {
    if (_0x5edf01 === "none") {
      _0x5d662d["setAttribute"]("d", "");
      return;
    }
    if (_0x5edf01 === "dot") {
      _0x5d662d["setAttribute"](
        "d",
        "M\x20" +
          (_0xfe6c98["x"] - 0x2) +
          "\x20" +
          _0xfe6c98["y"] +
          "\x20A\x202\x202\x200\x201\x200\x20" +
          (_0xfe6c98["x"] + 0x2) +
          "\x20" +
          _0xfe6c98["y"] +
          "\x20A\x202\x202\x200\x201\x200\x20" +
          (_0xfe6c98["x"] - 0x2) +
          "\x20" +
          _0xfe6c98["y"] +
          "\x20Z",
      );
      return;
    }
    if (_0x5edf01 === "closed") {
      let _0x3dfc39 = _0xfe6c98["x"] - Math["cos"](_0x10314a) * X,
        _0x1da18a = _0xfe6c98["y"] - Math["sin"](_0x10314a) * X,
        _0x6980f5 = Math["sin"](_0x10314a) * X * 0.22,
        _0x3a2748 = -Math["cos"](_0x10314a) * X * 0.22;
      _0x5d662d["setAttribute"](
        "d",
        "M\x20" +
          _0xfe6c98["x"] +
          "\x20" +
          _0xfe6c98["y"] +
          "\x20L\x20" +
          (_0x3dfc39 + _0x6980f5) +
          "\x20" +
          (_0x1da18a + _0x3a2748) +
          "\x20L\x20" +
          (_0x3dfc39 - _0x6980f5) +
          "\x20" +
          (_0x1da18a - _0x3a2748) +
          "\x20Z",
      );
      return;
    }
    let _0x29cb71 = _0x10314a + Math["PI"] / 0x4;
    _0x5d662d["setAttribute"](
      "d",
      "M\x20" +
        (_0xfe6c98["x"] - Math["cos"](_0x29cb71) * q)["toFixed"](0x2) +
        "\x20" +
        (_0xfe6c98["y"] - Math["sin"](_0x29cb71) * q)["toFixed"](0x2) +
        "\x20L\x20" +
        (_0xfe6c98["x"] + Math["cos"](_0x29cb71) * q)["toFixed"](0x2) +
        "\x20" +
        (_0xfe6c98["y"] + Math["sin"](_0x29cb71) * q)["toFixed"](0x2),
    );
  }
  ["renderEntity"](_0xeeea6b, _0x11ee2e, _0x745d8f, _0x320a04 = !0x1) {
    let {
      a: _0x561baa,
      b: _0x1e73e0,
      distance: _0x34f09b,
      broken: _0x42f455,
      hidden: _0x30171,
    } = _0x11ee2e;
    if (_0x30171 && !_0x320a04) {
      _0x745d8f["group"]["setAttribute"]("display", "none");
      return;
    }
    let _0x5b92d5 = new _0x3096cd["Vector3"](
        ...(_0xeeea6b["offset"] || _(_0x561baa["point"], _0x1e73e0["point"], null)["toArray"]()),
      ),
      _0x62dc07 = ht(_0x561baa["point"], _0x1e73e0["point"], _0x5b92d5),
      _0x483018 = this["view"]["project"](_0x561baa["point"]),
      _0xd4c707 = this["view"]["project"](_0x1e73e0["point"]),
      _0x2dac08 = this["view"]["project"](_0x561baa["point"]["clone"]()["add"](_0x62dc07)),
      _0x340820 = this["view"]["project"](_0x1e73e0["point"]["clone"]()["add"](_0x62dc07));
    if (!(
      [_0x483018, _0xd4c707, _0x2dac08, _0x340820]["every"](
        (_0x4b5cde) =>
          Number["isFinite"](_0x4b5cde["x"]) &&
          Number["isFinite"](_0x4b5cde["y"]) &&
          _0x4b5cde["z"] > -1.2 &&
          _0x4b5cde["z"] < 1.2,
      ) &&
      (Math["abs"](_0x483018["x"] - _0xd4c707["x"]) > 0.01 ||
        Math["abs"](_0x483018["y"] - _0xd4c707["y"]) > 0.01)
    )) {
      _0x745d8f["group"]["setAttribute"]("display", "none");
      return;
    }
    _0x745d8f["group"]["removeAttribute"]("display");
    let _0x2e37b7 = W(_0x2dac08, _0x340820, { x: 0x1, y: 0x0 }),
      _0x35f1f6 = { x: -_0x2e37b7["y"], y: _0x2e37b7["x"] },
      _0x228c66 = W(_0x483018, _0x2dac08, _0x35f1f6),
      _0x2c0db6 = W(_0xd4c707, _0x340820, _0x35f1f6);
    (V(
      _0x745d8f["extensionA"],
      { x: _0x483018["x"] + _0x228c66["x"] * z, y: _0x483018["y"] + _0x228c66["y"] * z },
      { x: _0x2dac08["x"] + _0x228c66["x"] * B, y: _0x2dac08["y"] + _0x228c66["y"] * B },
    ),
      V(
        _0x745d8f["extensionB"],
        { x: _0xd4c707["x"] + _0x2c0db6["x"] * z, y: _0xd4c707["y"] + _0x2c0db6["y"] * z },
        { x: _0x340820["x"] + _0x2c0db6["x"] * B, y: _0x340820["y"] + _0x2c0db6["y"] * B },
      ),
      V(_0x745d8f["hitLine"], _0x2dac08, _0x340820),
      V(_0x745d8f["main"], _0x2dac08, _0x340820));
    let _0x289599 = Math["atan2"](_0x340820["y"] - _0x2dac08["y"], _0x340820["x"] - _0x2dac08["x"]),
      _0x212cc8 = (_0x289599 * 0xb4) / Math["PI"];
    (_0x212cc8 > 0x5a || _0x212cc8 < -0x5a) && (_0x212cc8 += 0xb4);
    let _0x105a38 = (_0x212cc8 * Math["PI"]) / 0xb4,
      _0x4c5231 = _0xeeea6b["style"]?.["arrowType"] || "slash",
      _0x5bdbf1 = _0xeeea6b["style"]?.["lineStyle"] === "dashed";
    (this["renderEndpoint"](
      _0x745d8f,
      _0x745d8f["tickA"],
      _0x4c5231,
      _0x2dac08,
      _0x5bdbf1 && _0x4c5231 === "closed" ? _0x289599 + Math["PI"] : _0x105a38,
    ),
      this["renderEndpoint"](
        _0x745d8f,
        _0x745d8f["tickB"],
        _0x4c5231,
        _0x340820,
        _0x5bdbf1 && _0x4c5231 === "closed" ? _0x289599 : _0x105a38,
      ));
    let _0xadae78 = Math["sin"](_0x105a38),
      _0x206faa = -Math["cos"](_0x105a38),
      _0xc1ddc8 = (_0x2dac08["x"] + _0x340820["x"]) / 0x2 + _0xadae78 * dt,
      _0x4c9e7f = (_0x2dac08["y"] + _0x340820["y"]) / 0x2 + _0x206faa * dt;
    (_0x745d8f["text"]["setAttribute"]("x", _0xc1ddc8["toFixed"](0x1)),
      _0x745d8f["text"]["setAttribute"]("y", _0x4c9e7f["toFixed"](0x1)),
      _0x745d8f["text"]["setAttribute"](
        "transform",
        "rotate(" +
          _0x212cc8["toFixed"](0x2) +
          "\x20" +
          _0xc1ddc8["toFixed"](0x1) +
          "\x20" +
          _0x4c9e7f["toFixed"](0x1) +
          ")",
      ),
      (_0x745d8f["text"]["textContent"] = _0x42f455
        ? "引用失效"
        : _0x14ea55(_0xeeea6b["displayValueMm"] ?? _0x34f09b, _0xeeea6b["precision"] ?? 0x1) +
          "\x20mm"),
      _0x745d8f["group"]["classList"]["toggle"]("broken", _0x42f455),
      _0x745d8f["group"]["classList"]["toggle"]("frame-net", _0x5bdbf1),
      _0x745d8f["group"]["classList"]["toggle"]("preview", _0x320a04),
      _0x745d8f["group"]["classList"]["toggle"](
        "selected",
        !_0x320a04 && this["view"]["app"]["doc"]["selection"]["has"](_0xeeea6b["id"]),
      ));
  }
  ["clear"]() {
    (this["cancelDrag"](), (this["preview"] = null), (this["batchPreview"] = []));
    for (let _0x285868 of this["nodes"]["values"]()) _0x285868["group"]["remove"]();
    (this["nodes"]["clear"](),
      (this["autoNodes"] = []),
      (this["autoSpecs"] = []),
      this["svg"]["remove"]());
  }
};
export { ot as a, rt as b, mt as c, It as d, wt as e, O as f, Nt as g, _ as h, Lt as i, ct as j };
