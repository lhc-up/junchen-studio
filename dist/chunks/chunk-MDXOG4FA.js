import {
  A as _0x3b44f1,
  B as _0xa8180,
  Wb as _0x33ad58,
  Za as _0xad2139,
  b as _0x39cfb6,
  c as _0x3b97e2,
  d as _0xe0fcd4,
  db as _0x130ea9,
  e as _0x19cb8e,
  f as _0x4175b0,
  g as _0x3f3cbc,
  h as _0x4ecc79,
  jb as _0x179ace,
  kb as _0x28ed9f,
  lb as _0x2c2272,
  ma as _0x3bab98,
  mb as _0x34f147,
  q as _0x32a65f,
  r as _0x1d5481,
  s as _0x235f96,
  t as _0x20be84,
  u as _0xc81672,
  x as _0x5de208,
} from "./chunk-WOMNMX6Q.js";
import * as _0x500fa3 from "three";
var xe = 0.1,
  Fe = 0.05,
  Be = (_0x25baa2) => Math["round"](_0x25baa2 * 0x64) / 0x64;
function Qn(_0x1ac07a, _0x500dbe, _0x3305ce, _0x16c405, _0x22a2a9, _0x4cd852) {
  let _0x2229ee = Math["max"](0x0, -_0x3305ce["bounds"]["min"][0x2]);
  if (!(_0x4cd852 > 0x0 && _0x2229ee > 0x0 && _0x16c405 > 0x0 && _0x22a2a9 > 0x0))
    return { intervals: [], reason: "槽深、平板或螺钉头尺寸无效" };
  let _0x19156a = _0x1d5481(_0x1ac07a, _0x500dbe, 0.5),
    _0x42aecb = Math["ceil"](_0x4cd852 / xe),
    _0x4dfff2 = Array["from"]({ length: _0x42aecb }, (_0x384ad6, _0x16dd6b) =>
      Be((_0x16dd6b + 0x1) * xe),
    )["find"](
      (_0x4c2ef1) =>
        _0x4c2ef1 < _0x4cd852 && _0x1d5481(_0x1ac07a, _0x500dbe, _0x4c2ef1) >= _0x16c405 - Fe,
    );
  if (!Number["isFinite"](_0x4dfff2))
    return {
      intervals: [],
      reason: "目标实际槽腔从未扩到\x20OB\x20板宽\x20" + _0x16c405 + "\x20mm",
      mouthWidthMm: _0x19156a,
    };
  if (_0x19156a !== null && _0x16c405 <= _0x19156a + Fe)
    return {
      intervals: [],
      reason: "OB\x20板宽不足以在目标槽唇背面形成承压跨越",
      mouthWidthMm: _0x19156a,
      lipDepthMm: _0x4dfff2,
    };
  let _0x3f137c = _0x4dfff2 + _0x22a2a9,
    _0xbdb448 = _0x4cd852 - _0x2229ee;
  if (_0x3f137c > _0xbdb448 + Fe)
    return {
      intervals: [],
      reason:
        "槽唇背面深度\x20" +
        Be(_0x4dfff2) +
        "\x20mm\x20+\x20板厚\x20" +
        _0x22a2a9 +
        "\x20mm\x20+\x20头高\x20" +
        Be(_0x2229ee) +
        "\x20mm\x20超出实际槽深\x20" +
        Be(_0x4cd852) +
        "\x20mm",
      mouthWidthMm: _0x19156a,
      lipDepthMm: _0x4dfff2,
    };
  let _0x530677 = Array["from"](
      { length: Math["max"](0x2, Math["ceil"](_0x2229ee / xe)) },
      (_0x311a4c, _0x51c3f3) =>
        -_0x2229ee +
        ((_0x51c3f3 + 0.5) * _0x2229ee) / Math["max"](0x2, Math["ceil"](_0x2229ee / xe)),
    ),
    _0x28958d = Array["from"](
      { length: Math["max"](0x2, Math["ceil"](_0x22a2a9 / xe)) },
      (_0x444a2c, _0x34f3a8) =>
        ((_0x34f3a8 + 0.5) * _0x22a2a9) / Math["max"](0x2, Math["ceil"](_0x22a2a9 / xe)),
    ),
    _0x4584aa = [];
  for (let _0x1b6b7d = _0x3f137c; _0x1b6b7d <= _0xbdb448 + 0.000001; _0x1b6b7d += xe) {
    let _0x9ddd88 = !0x0;
    for (let _0x421330 of _0x530677) {
      let _0x5888dd = _0x235f96(_0x3305ce, _0x421330),
        _0x477478 = _0x1d5481(_0x1ac07a, _0x500dbe, _0x1b6b7d - _0x421330);
      if (_0x5888dd === null || _0x477478 === null || _0x477478 + Fe < 0x2 * _0x5888dd) {
        _0x9ddd88 = !0x1;
        break;
      }
    }
    if (_0x9ddd88) {
      for (let _0x5bdc36 of _0x28958d) {
        let _0x56b7a3 = _0x1d5481(_0x1ac07a, _0x500dbe, _0x1b6b7d - _0x5bdc36);
        if (_0x56b7a3 === null || _0x56b7a3 + Fe < _0x16c405) {
          _0x9ddd88 = !0x1;
          break;
        }
      }
      _0x9ddd88 && _0x4584aa["push"](Be(_0x1b6b7d));
    }
  }
  let _0x26b86c = [];
  for (let _0x236834 of _0x4584aa) {
    let _0x2e7c7e = _0x26b86c["at"](-0x1);
    _0x2e7c7e && _0x236834 - _0x2e7c7e[0x1] <= xe + 0.00001
      ? (_0x2e7c7e[0x1] = _0x236834)
      : _0x26b86c["push"]([_0x236834, _0x236834]);
  }
  return {
    intervals: _0x26b86c,
    preferredMm: _0x26b86c[0x0]?.[0x0] ?? null,
    lipDepthMm: Be(_0x4dfff2),
    mouthWidthMm: _0x19156a,
    headHeightMm: _0x2229ee,
    plateWidthMm: _0x16c405,
    plateThicknessMm: _0x22a2a9,
    reason: _0x26b86c["length"]
      ? null
      : "实际半圆头各高度截面或平板与槽腔相撞，无可证明的有限落座位置",
  };
}
import * as _0x37f643 from "three";
import * as _0x5165c1 from "three";
var tn = 0.05,
  Z = (_0x5c08e7) => new _0x5165c1["Vector3"](..._0x5c08e7),
  fe = (_0x4a076e) =>
    new _0x5165c1["Matrix4"]()["compose"](
      Z(_0x4a076e["position"]),
      new _0x5165c1["Quaternion"](..._0x4a076e["quaternion"]),
      new _0x5165c1["Vector3"](...(_0x4a076e["scale"] || [0x1, 0x1, 0x1])),
    ),
  Cn = (_0x3f9bfb, _0x406e41) => {
    let _0x183962 = _0x3f9bfb["definitions"][_0x406e41["componentId"]];
    if (!_0x183962?.["bounds"]) return null;
    let _0x97d206 = fe(_0x406e41);
    return (
      _0x183962["kind"] === "profile" &&
        _0x97d206["multiply"](
          new _0x5165c1["Matrix4"]()["makeScale"](
            0x1,
            0x1,
            _0x406e41["length"] / _0x183962["meshData"]["baseLength"],
          ),
        ),
      new _0x5165c1["Box3"](Z(_0x183962["bounds"]["min"]), Z(_0x183962["bounds"]["max"]))[
        "applyMatrix4"
      ](_0x97d206)
    );
  },
  nn = (_0x4b72ea, _0x2c4a21, _0x2db18f) =>
    Math["max"](_0x2c4a21, Math["min"](_0x2db18f, _0x4b72ea));
function On(_0x35b67f, _0x38e478, _0x557698, _0x5af437) {
  let _0x172ba1 = _0x38e478["clone"]()["sub"](_0x35b67f),
    _0x4ebf27 = _0x5af437["clone"]()["sub"](_0x557698),
    _0x4393b6 = _0x35b67f["clone"]()["sub"](_0x557698),
    _0x1f3649 = _0x172ba1["dot"](_0x172ba1),
    _0x561005 = _0x172ba1["dot"](_0x4ebf27),
    _0x5bd657 = _0x4ebf27["dot"](_0x4ebf27),
    _0x1b72ca = _0x172ba1["dot"](_0x4393b6),
    _0x1cc3e7 = _0x4ebf27["dot"](_0x4393b6),
    _0x3c0e52 = _0x1f3649 * _0x5bd657 - _0x561005 * _0x561005,
    _0x3969e0 =
      _0x3c0e52 < 1e-10
        ? 0x0
        : nn((_0x561005 * _0x1cc3e7 - _0x5bd657 * _0x1b72ca) / _0x3c0e52, 0x0, 0x1),
    _0x36656f = nn((_0x561005 * _0x3969e0 + _0x1cc3e7) / _0x5bd657, 0x0, 0x1);
  return (
    (_0x3969e0 = nn((_0x561005 * _0x36656f - _0x1b72ca) / _0x1f3649, 0x0, 0x1)),
    (_0x36656f = nn((_0x561005 * _0x3969e0 + _0x1cc3e7) / _0x5bd657, 0x0, 0x1)),
    _0x35b67f["clone"]()
      ["addScaledVector"](_0x172ba1, _0x3969e0)
      ["distanceTo"](_0x557698["clone"]()["addScaledVector"](_0x4ebf27, _0x36656f))
  );
}
function $n(_0x358973, _0x535013, _0x1ab905, _0x450af5) {
  let _0x7db0c2 = (_0x535013["hardware"] || [])["find"](
    (_0x2cee3c) => _0x2cee3c["role"] === "screw",
  );
  if (!_0x7db0c2) return [];
  let _0x315def = _0x450af5["get"](_0x7db0c2["entityId"]),
    _0x15ff6b = _0x358973["definitions"][_0x315def?.["componentId"]];
  if (!_0x315def || !_0x15ff6b?.["bounds"]) return [];
  let _0x32e4a5 =
      _0x535013["kind"] === "counterbore-tap"
        ? _0x1ab905["fasteners"]?.[_0x7db0c2["sku"]]?.["length"]
        : _0x535013["specification"]?.["screwLengthMm"],
    _0x239c7c =
      _0x535013["kind"] === "counterbore-tap"
        ? _0x1ab905["fasteners"]?.[_0x7db0c2["sku"]]?.["diameter"]
        : _0x535013["specification"]?.["screwDiameterMm"];
  if (!(_0x32e4a5 > 0x0 && _0x239c7c > 0x0)) return [];
  let _0x4847c1 = fe(_0x315def),
    _0x54aa0d = (_0x31f8a2) =>
      new _0x5165c1["Vector3"](0x0, 0x0, _0x31f8a2)["applyMatrix4"](_0x4847c1),
    _0x398ad1 =
      Math["max"](_0x15ff6b["bounds"]["size"][0x0], _0x15ff6b["bounds"]["size"][0x1]) / 0x2;
  return [
    {
      recordId: _0x535013["id"],
      entityId: _0x315def["id"],
      kind: "shaft",
      a: _0x54aa0d(0.1),
      b: _0x54aa0d(_0x32e4a5),
      radius: _0x239c7c / 0x2,
    },
    {
      recordId: _0x535013["id"],
      entityId: _0x315def["id"],
      kind: "head",
      a: _0x54aa0d(_0x15ff6b["bounds"]["min"][0x2]),
      b: _0x54aa0d(0x0),
      radius: _0x398ad1,
    },
  ];
}
function xt(_0xf9062, _0x249a36, _0x467c8b, _0x18a734 = null) {
  let _0xf9d4cf = new Map(_0xf9062["entities"]["map"]((_0x5904cf) => [_0x5904cf["id"], _0x5904cf])),
    _0x528bf6 = _0x249a36["memberConnectionIds"]["map"]((_0x3816cd) =>
      _0xf9062["connections"]["find"]((_0xf7f63a) => _0xf7f63a["id"] === _0x3816cd),
    );
  if (_0x528bf6["some"]((_0x3dae0d) => !_0x3dae0d))
    return { state: "invalid", reason: "全牙螺杆节点成员缺失" };
  let _0x46001c = _0x528bf6["map"]((_0x446074) => {
      let _0xa23099 = _0xf9d4cf["get"](_0x446074["srcEntityId"]),
        _0x54ac85 = _0x446074["srcAnchor"]["localPoint"],
        _0x289549 = (_0x446074["srcAnchor"]["end"] ? _0xa23099["length"] : 0x0) + _0x54ac85[0x2];
      return new _0x5165c1["Vector3"](_0x54ac85[0x0], _0x54ac85[0x1], _0x289549)
        ["applyQuaternion"](new _0x5165c1["Quaternion"](..._0xa23099["quaternion"]))
        ["add"](Z(_0xa23099["position"]));
    }),
    _0x615493 = _0x46001c[0x1]["clone"]()["sub"](_0x46001c[0x0])["normalize"](),
    _0x236b7c = _0x528bf6["find"](
      (_0x37cd1d) => _0x37cd1d["id"] === _0x249a36["primaryConnectionId"],
    ),
    _0x1a4772 = _0x236b7c?.["specifiedHardware"]?.[0x0],
    _0x508f2f = _0x1a4772?.["lengthMm"],
    _0x5d8ab6 = _0x1a4772?.["thread"] === "M6" ? 0x6 : _0x1a4772?.["thread"] === "M8" ? 0x8 : 0x0;
  if (
    !_0x5d8ab6 ||
    !Number["isFinite"](_0x508f2f) ||
    _0x508f2f <= 0x0 ||
    !Number["isFinite"](_0x615493["x"])
  )
    return { state: "invalid", reason: "全牙螺杆轴线或规格无效" };
  let _0x47376c = _0x46001c[0x0]["clone"]()["add"](_0x46001c[0x1])["multiplyScalar"](0.5),
    _0x5101f0 = {
      a: _0x47376c["clone"]()["addScaledVector"](_0x615493, -_0x508f2f / 0x2),
      b: _0x47376c["clone"]()["addScaledVector"](_0x615493, _0x508f2f / 0x2),
      radius: _0x5d8ab6 / 0x2,
    };
  for (let _0x63f5de of _0xf9062["connections"]["filter"](
    (_0x2d6a42) => _0x2d6a42["purpose"] !== "machining-plan",
  ))
    for (let _0x396b4b of $n(_0xf9062, _0x63f5de, _0x467c8b, _0xf9d4cf))
      if (
        On(_0x5101f0["a"], _0x5101f0["b"], _0x396b4b["a"], _0x396b4b["b"]) <
        _0x5101f0["radius"] + _0x396b4b["radius"] - tn
      )
        return {
          state: "invalid",
          reason: "全牙螺杆与既有安装螺钉实体相交",
          obstacleId: _0x396b4b["entityId"],
        };
  let _0x215c2c = new Set(_0x249a36["profileIds"]);
  for (let _0x77d339 of _0xf9062["entities"]["filter"](
    (_0x2e21ee) =>
      _0xf9062["definitions"][_0x2e21ee["componentId"]]?.["kind"] === "profile" &&
      !_0x215c2c["has"](_0x2e21ee["id"]),
  )) {
    let _0x3af0dc = pn(_0xf9062, _0x77d339);
    try {
      if (mn(_0x5101f0, _0x3af0dc))
        return {
          state: "invalid",
          reason: "全牙螺杆与第四根型材实体相交",
          obstacleId: _0x77d339["id"],
        };
    } finally {
      for (let _0x31682b of _0x3af0dc)
        (_0x31682b["geometry"]["dispose"](), _0x31682b["material"]["dispose"]());
    }
  }
  let _0x537180 = new _0x5165c1["Box3"]()
    ["setFromPoints"]([_0x5101f0["a"], _0x5101f0["b"]])
    ["expandByScalar"](_0x5101f0["radius"]);
  for (let _0x30b94d of _0xf9062["entities"]["filter"](
    (_0x4c95a2) =>
      _0x4c95a2["type"] === "component" &&
      _0xf9062["definitions"][_0x4c95a2["componentId"]]?.["kind"] !== "profile",
  )) {
    let _0x497938 = _0xf9062["definitions"][_0x30b94d["componentId"]];
    if (!_0x497938?.["bounds"])
      return {
        state: "needs-review",
        reason: "其他实体配件缺少可核验外形，螺杆干涉未知",
        obstacleId: _0x30b94d["id"],
      };
    if (
      _0x537180["intersectsBox"](
        new _0x5165c1["Box3"](Z(_0x497938["bounds"]["min"]), Z(_0x497938["bounds"]["max"]))[
          "applyMatrix4"
        ](fe(_0x30b94d)),
      )
    )
      return {
        state: "needs-review",
        reason: "全牙螺杆接近其他实体配件，需核实实际外形",
        obstacleId: _0x30b94d["id"],
      };
  }
  for (let _0x3a4c27 of _0xf9062["entities"]["filter"](
    (_0x3ead57) => _0x3ead57["type"] === "panel" || _0x3ead57["type"] === "face",
  )) {
    let _0xe0f0c =
      _0x3a4c27["type"] === "panel"
        ? new _0x5165c1["Box3"](new _0x5165c1["Vector3"](), Z(_0x3a4c27["size"]))
        : new _0x5165c1["Box3"]()
            ["setFromPoints"](
              _0x3a4c27["polygon"]["map"](
                ([_0x2813ae, _0x56e636]) => new _0x5165c1["Vector3"](_0x2813ae, _0x56e636, 0x0),
              ),
            )
            ["expandByPoint"](new _0x5165c1["Vector3"](0x0, 0x0, _0x3a4c27["depth"]));
    if (_0x537180["intersectsBox"](_0xe0f0c["applyMatrix4"](fe(_0x3a4c27))))
      return {
        state: "needs-review",
        reason: "全牙螺杆接近板件占用空间，需核实实际外形",
        obstacleId: _0x3a4c27["id"],
      };
  }
  for (let _0x533088 of _0x18a734?.["instances"] || []) {
    if (_0x533088["assemblyNodeId"] === _0x249a36["id"]) continue;
    let _0x117b75 = _0x18a734["definitions"][_0x533088["componentId"]];
    if (!_0x117b75?.["bounds"])
      return {
        state: "needs-review",
        reason: "邻近计划五金缺少可核验外形，螺杆干涉未知",
        obstacleId: _0x533088["id"],
      };
    if (_0x533088["role"] === "screw" || _0x533088["role"] === "stud") {
      let _0x239df2 = _0xf9062["connections"]
          ["find"]((_0x2e70f2) => _0x2e70f2["id"] === _0x533088["connectionId"])
          ?.["specifiedHardware"]?.["find"]((_0x224af5) => _0x224af5["role"] === "screw"),
        _0x5aebbe = fe(_0x533088),
        _0x73da07 = (_0x14f321) =>
          new _0x5165c1["Vector3"](0x0, 0x0, _0x14f321)["applyMatrix4"](_0x5aebbe),
        _0x5ca164 =
          Number(
            (_0x239df2?.["thread"] || _0x117b75["thread"])?.["match"](/^M(\d+)/)?.[0x1] || 0x0,
          ) / 0x2,
        _0x4f8512 = _0x239df2?.["lengthMm"] || _0x117b75["lengthMm"];
      if (!(_0x5ca164 > 0x0 && _0x4f8512 > 0x0))
        return {
          state: "needs-review",
          reason: "邻梁计划螺钉缺少可核验螺纹尺寸，螺杆干涉未知",
          obstacleId: _0x533088["id"],
        };
      if (
        On(_0x5101f0["a"], _0x5101f0["b"], _0x73da07(0x0), _0x73da07(_0x4f8512)) <
        _0x5101f0["radius"] + _0x5ca164 - tn
      )
        return {
          state: "invalid",
          reason: "全牙螺杆与邻梁计划螺钉实体相交",
          obstacleId: _0x533088["id"],
        };
    } else {
      if (
        _0x533088["role"] === "clip" &&
        _0x537180["intersectsBox"](
          new _0x5165c1["Box3"](Z(_0x117b75["bounds"]["min"]), Z(_0x117b75["bounds"]["max"]))[
            "applyMatrix4"
          ](fe(_0x533088)),
        )
      )
        return {
          state: "needs-review",
          reason: "全牙螺杆与邻梁弹性扣件包络接近，需核实实物",
          obstacleId: _0x533088["id"],
        };
    }
  }
  return { state: "valid", reason: "已检查现有型材与可建模五金" };
}
function fn(_0x396e19) {
  let _0x1c995d = _0x396e19["b"]["clone"]()["sub"](_0x396e19["a"])["normalize"](),
    _0x380c5f = new _0x5165c1["Vector3"](0x1, 0x0, 0x0);
  (Math["abs"](_0x1c995d["dot"](_0x380c5f)) > 0.9 && _0x380c5f["set"](0x0, 0x1, 0x0),
    _0x380c5f["addScaledVector"](_0x1c995d, -_0x380c5f["dot"](_0x1c995d))["normalize"]());
  let _0x3fed8e = new _0x5165c1["Vector3"]()["crossVectors"](_0x1c995d, _0x380c5f)["normalize"](),
    _0xb8ca24 = 0x18,
    _0x42f000 = _0x396e19["radius"] / Math["cos"](Math["PI"] / _0xb8ca24),
    _0x386a16 = [],
    _0x2a0284 = [],
    _0x1ee9c0 = [_0x1c995d];
  for (let _0xd588a2 = 0x0; _0xd588a2 < _0xb8ca24; _0xd588a2++) {
    let _0x1d5a98 = (0x2 * Math["PI"] * _0xd588a2) / _0xb8ca24,
      _0x441642 = _0x380c5f["clone"]()
        ["multiplyScalar"](Math["cos"](_0x1d5a98))
        ["addScaledVector"](_0x3fed8e, Math["sin"](_0x1d5a98));
    _0x386a16["push"](
      _0x396e19["a"]["clone"]()["addScaledVector"](_0x441642, _0x42f000),
      _0x396e19["b"]["clone"]()["addScaledVector"](_0x441642, _0x42f000),
    );
    let _0x10758b = _0x1d5a98 + Math["PI"] / _0xb8ca24;
    _0x2a0284["push"](
      _0x380c5f["clone"]()
        ["multiplyScalar"](Math["cos"](_0x10758b))
        ["addScaledVector"](_0x3fed8e, Math["sin"](_0x10758b)),
    );
  }
  for (let _0x16fdb0 = 0x0; _0x16fdb0 < _0xb8ca24; _0x16fdb0++)
    _0x1ee9c0["push"](
      _0x386a16[0x2 * ((_0x16fdb0 + 0x1) % _0xb8ca24)]
        ["clone"]()
        ["sub"](_0x386a16[0x2 * _0x16fdb0])
        ["normalize"](),
    );
  return { vertices: _0x386a16, faceNormals: [_0x1c995d, ..._0x2a0284], edges: _0x1ee9c0 };
}
function Kn(_0x504a1b, _0x27b660, _0x439c86) {
  for (let _0x4866d2 of _0x439c86) {
    if (_0x4866d2["lengthSq"]() < 1e-12) continue;
    _0x4866d2["normalize"]();
    let _0x50f7a7 = 0x1 / 0x0,
      _0x2455e3 = -0x1 / 0x0,
      _0x1dec3a = 0x1 / 0x0,
      _0xb2d43e = -0x1 / 0x0;
    for (let _0x5c368f of _0x504a1b) {
      let _0x118c39 = _0x5c368f["dot"](_0x4866d2);
      ((_0x50f7a7 = Math["min"](_0x50f7a7, _0x118c39)),
        (_0x2455e3 = Math["max"](_0x2455e3, _0x118c39)));
    }
    for (let _0x3898ce of _0x27b660) {
      let _0x3d7eb0 = _0x3898ce["dot"](_0x4866d2);
      ((_0x1dec3a = Math["min"](_0x1dec3a, _0x3d7eb0)),
        (_0xb2d43e = Math["max"](_0xb2d43e, _0x3d7eb0)));
    }
    if (_0x2455e3 < _0x1dec3a - tn || _0xb2d43e < _0x50f7a7 - tn) return !0x0;
  }
  return !0x1;
}
function ct(_0x1db57e, _0x3bb7d3) {
  let _0x52b619 = [..._0x1db57e["faceNormals"], ..._0x3bb7d3["faceNormals"]];
  for (let _0x242583 of _0x1db57e["edges"])
    for (let _0x4c48be of _0x3bb7d3["edges"])
      _0x52b619["push"](new _0x5165c1["Vector3"]()["crossVectors"](_0x242583, _0x4c48be));
  return !Kn(_0x1db57e["vertices"], _0x3bb7d3["vertices"], _0x52b619);
}
function pn(_0x5dce84, _0x3b2061) {
  let _0x680ff3 = _0x5dce84["definitions"][_0x3b2061["componentId"]],
    _0x31490d = _0x680ff3?.["meshData"];
  if (!_0x31490d?.["parts"]?.["length"]) return [];
  let _0x39f34a = fe(_0x3b2061),
    _0x5b6e1c = _0x3b2061["length"] / _0x31490d["baseLength"];
  return _0x31490d["parts"]["map"]((_0x28ba52) => {
    let _0x5cef61 = new _0x5165c1["BufferGeometry"](),
      _0x32e20f = new Float32Array(_0x28ba52["positions"]);
    for (let _0x1212a2 = 0x2; _0x1212a2 < _0x32e20f["length"]; _0x1212a2 += 0x3)
      _0x32e20f[_0x1212a2] *= _0x5b6e1c;
    (_0x5cef61["setAttribute"]("position", new _0x5165c1["BufferAttribute"](_0x32e20f, 0x3)),
      _0x5cef61["setIndex"](_0x28ba52["indices"]),
      _0x5cef61["computeBoundingSphere"]());
    let _0x34ef15 = new _0x5165c1["Mesh"](
      _0x5cef61,
      new _0x5165c1["MeshBasicMaterial"]({ side: _0x5165c1["DoubleSide"] }),
    );
    return (
      (_0x34ef15["matrixAutoUpdate"] = !0x1),
      _0x34ef15["matrix"]["copy"](_0x39f34a),
      _0x34ef15["matrixWorld"]["copy"](_0x39f34a),
      _0x34ef15
    );
  });
}
function mn(_0x264227, _0x26c0f8) {
  let _0x323f07 = _0x264227["b"]["clone"]()["sub"](_0x264227["a"]);
  if (_0x323f07["length"]() < 0.000001) return !0x1;
  let _0x32e648 = fn(_0x264227),
    _0x319536 = new _0x5165c1["Triangle"](),
    _0x29dada = new _0x5165c1["Vector3"](),
    _0x133ace = new _0x5165c1["Box3"]()
      ["setFromPoints"]([_0x264227["a"], _0x264227["b"]])
      ["expandByScalar"](_0x264227["radius"]);
  for (let _0x464dbb of _0x26c0f8) {
    let _0x244c3b = _0x464dbb["geometry"],
      _0x2178e2 = _0x244c3b["getAttribute"]("position"),
      _0x2ddbe2 = _0x244c3b["getIndex"](),
      _0x223846 = _0x2ddbe2 ? _0x2ddbe2["count"] / 0x3 : _0x2178e2["count"] / 0x3;
    for (let _0x2c52df = 0x0; _0x2c52df < _0x223846; _0x2c52df++) {
      let _0x3fb2e6 = _0x2ddbe2 ? _0x2ddbe2["getX"](_0x2c52df * 0x3) : _0x2c52df * 0x3,
        _0x253503 = _0x2ddbe2 ? _0x2ddbe2["getX"](_0x2c52df * 0x3 + 0x1) : _0x2c52df * 0x3 + 0x1,
        _0x33105f = _0x2ddbe2 ? _0x2ddbe2["getX"](_0x2c52df * 0x3 + 0x2) : _0x2c52df * 0x3 + 0x2;
      if (
        (_0x319536["a"]
          ["fromBufferAttribute"](_0x2178e2, _0x3fb2e6)
          ["applyMatrix4"](_0x464dbb["matrixWorld"]),
        _0x319536["b"]
          ["fromBufferAttribute"](_0x2178e2, _0x253503)
          ["applyMatrix4"](_0x464dbb["matrixWorld"]),
        _0x319536["c"]
          ["fromBufferAttribute"](_0x2178e2, _0x33105f)
          ["applyMatrix4"](_0x464dbb["matrixWorld"]),
        !new _0x5165c1["Box3"]()
          ["setFromPoints"]([_0x319536["a"], _0x319536["b"], _0x319536["c"]])
          ["intersectsBox"](_0x133ace))
      )
        continue;
      let _0x2e2884 = [_0x319536["a"], _0x319536["b"], _0x319536["c"]],
        _0x3caa54 = _0x319536["getNormal"](new _0x5165c1["Vector3"]()),
        _0x878fb1 = [
          _0x319536["b"]["clone"]()["sub"](_0x319536["a"]),
          _0x319536["c"]["clone"]()["sub"](_0x319536["b"]),
          _0x319536["a"]["clone"]()["sub"](_0x319536["c"]),
        ],
        _0x392e45 = [..._0x32e648["faceNormals"], _0x3caa54];
      for (let _0x1f74fe of _0x32e648["edges"])
        for (let _0x1e6277 of _0x878fb1)
          _0x392e45["push"](new _0x5165c1["Vector3"]()["crossVectors"](_0x1f74fe, _0x1e6277));
      if (!Kn(_0x32e648["vertices"], _0x2e2884, _0x392e45)) return !0x0;
    }
  }
  for (let _0x288a76 of [0.25, 0.5, 0.75]) {
    _0x29dada["copy"](_0x264227["a"])["addScaledVector"](_0x323f07, _0x288a76);
    let _0x5543e5 = new _0x5165c1["Raycaster"](
        _0x29dada,
        new _0x5165c1["Vector3"](0.371, 0.557, 0.743)["normalize"](),
        0.00001,
        0xf4240,
      ),
      _0xecc469 = _0x26c0f8["flatMap"]((_0x30bd27) =>
        _0x5543e5["intersectObject"](_0x30bd27, !0x1)["map"]((_0x54c4a2) => _0x54c4a2["distance"]),
      )["sort"]((_0x59b60a, _0x4c5dcd) => _0x59b60a - _0x4c5dcd);
    if (
      _0xecc469["filter"](
        (_0x1493ac, _0x18372d) =>
          _0x18372d === 0x0 || _0x1493ac - _0xecc469[_0x18372d - 0x1] > 0.0001,
      )["length"] %
        0x2 ===
      0x1
    )
      return !0x0;
  }
  return !0x1;
}
function Fn(_0x1ad54a, _0x2e136c, _0x267d91) {
  let _0x102082 = new Map(
      _0x1ad54a["entities"]["map"]((_0x171726) => [_0x171726["id"], _0x171726]),
    ),
    _0x305a0a = _0x2e136c["flatMap"]((_0xa3287f) => $n(_0x1ad54a, _0xa3287f, _0x267d91, _0x102082)),
    _0x365cd6 = [],
    _0x41ff9c = (_0x2c91f5) => {
      _0x365cd6["length"] < 0x3e8 && _0x365cd6["push"](_0x2c91f5);
    };
  for (let _0x4e0d16 = 0x0; _0x4e0d16 < _0x305a0a["length"]; _0x4e0d16++)
    for (let _0x1d0338 = _0x4e0d16 + 0x1; _0x1d0338 < _0x305a0a["length"]; _0x1d0338++) {
      let _0x208916 = _0x305a0a[_0x4e0d16],
        _0x42a1c8 = _0x305a0a[_0x1d0338];
      _0x208916["recordId"] !== _0x42a1c8["recordId"] &&
        new _0x5165c1["Box3"]()
          ["setFromPoints"]([_0x208916["a"], _0x208916["b"]])
          ["expandByScalar"](_0x208916["radius"])
          ["intersectsBox"](
            new _0x5165c1["Box3"]()
              ["setFromPoints"]([_0x42a1c8["a"], _0x42a1c8["b"]])
              ["expandByScalar"](_0x42a1c8["radius"]),
          ) &&
        ct(fn(_0x208916), fn(_0x42a1c8)) &&
        _0x41ff9c({
          reason: "相邻连接螺钉实体相交",
          connectionIds: [_0x208916["recordId"], _0x42a1c8["recordId"]],
        });
    }
  let _0x5abb7f = _0x1ad54a["entities"]["filter"](
      (_0x1cebd0) => _0x1ad54a["definitions"][_0x1cebd0["componentId"]]?.["kind"] === "profile",
    ),
    _0x58094a = new Set(_0x305a0a["map"]((_0x17b3fd) => _0x17b3fd["entityId"])),
    _0x502f06 = _0x1ad54a["entities"]["filter"](
      (_0x16e675) =>
        _0x16e675["type"] === "component" &&
        _0x1ad54a["definitions"][_0x16e675["componentId"]]?.["kind"] !== "profile" &&
        !_0x58094a["has"](_0x16e675["id"]),
    ),
    _0x5f5dcd = new Map();
  try {
    for (let _0x3e4e65 of _0x305a0a) {
      let _0x49e91e = _0x2e136c["find"]((_0x3a4e73) => _0x3a4e73["id"] === _0x3e4e65["recordId"]);
      for (let _0x418814 of _0x5abb7f)
        _0x418814["id"] === _0x49e91e["srcEntityId"] ||
          _0x418814["id"] === _0x49e91e["dstEntityId"] ||
          (_0x5f5dcd["has"](_0x418814["id"]) ||
            _0x5f5dcd["set"](_0x418814["id"], pn(_0x1ad54a, _0x418814)),
          mn(_0x3e4e65, _0x5f5dcd["get"](_0x418814["id"])) &&
            _0x41ff9c({
              reason: "连接螺钉与第三根型材实体相交",
              connectionIds: [_0x49e91e["id"]],
              obstacleId: _0x418814["id"],
            }));
      let _0x53d19c = new _0x5165c1["Box3"]()
        ["setFromPoints"]([_0x3e4e65["a"], _0x3e4e65["b"]])
        ["expandByScalar"](_0x3e4e65["radius"]);
      for (let _0x5daec9 of _0x502f06) {
        if (
          _0x49e91e["connectorEntityIds"]["includes"](_0x5daec9["id"]) ||
          _0x5daec9["id"] === _0x3e4e65["entityId"]
        )
          continue;
        let _0x3c3949 = _0x1ad54a["definitions"][_0x5daec9["componentId"]]?.["bounds"];
        if (!_0x3c3949) continue;
        let _0x50138c = new _0x5165c1["Box3"](Z(_0x3c3949["min"]), Z(_0x3c3949["max"]))[
          "applyMatrix4"
        ](fe(_0x5daec9));
        _0x53d19c["intersectsBox"](_0x50138c) &&
          _0x41ff9c({
            severity: "needs-review",
            reason: "连接螺钉与其他零件包络相交，需核实真实外形",
            connectionIds: [_0x49e91e["id"]],
            obstacleId: _0x5daec9["id"],
          });
      }
      for (let _0x59857f of _0x1ad54a["entities"]["filter"](
        (_0x38c436) => _0x38c436["type"] === "panel",
      )) {
        let _0x5e26d4 = new _0x5165c1["Box3"](new _0x5165c1["Vector3"](), Z(_0x59857f["size"]))[
          "applyMatrix4"
        ](fe(_0x59857f));
        _0x53d19c["intersectsBox"](_0x5e26d4) &&
          _0x41ff9c({
            reason: "连接螺钉与板件占用空间相交",
            connectionIds: [_0x49e91e["id"]],
            obstacleId: _0x59857f["id"],
          });
      }
    }
    for (let _0x11f5f9 of _0x2e136c["filter"]((_0x180488) => _0x180488["kind"] === "spring-clip")) {
      let _0xd0e8e3 = _0x11f5f9["hardware"]?.["find"](
          (_0x312045) => _0x312045["role"] === "clip",
        )?.["entityId"],
        _0x4e5e8f = _0x102082["get"](_0xd0e8e3),
        _0x21dcf7 = _0x4e5e8f && Cn(_0x1ad54a, _0x4e5e8f);
      if (_0x21dcf7)
        for (let _0x3f8084 of _0x1ad54a["entities"]) {
          if (
            _0x3f8084["id"] === _0x11f5f9["srcEntityId"] ||
            _0x3f8084["id"] === _0x11f5f9["dstEntityId"] ||
            _0x11f5f9["connectorEntityIds"]["includes"](_0x3f8084["id"])
          )
            continue;
          let _0x5409c9 = Cn(_0x1ad54a, _0x3f8084);
          _0x5409c9 &&
            _0x21dcf7["intersectsBox"](_0x5409c9) &&
            _0x41ff9c({
              severity: "needs-review",
              reason: "OB\x20卷耳近似包络与第三杆或其他零件重合，需核实实物轮廓",
              connectionIds: [_0x11f5f9["id"]],
              obstacleId: _0x3f8084["id"],
            });
        }
    }
    return _0x365cd6["length"]
      ? {
          state: _0x365cd6["some"]((_0x4fbdeb) => _0x4fbdeb["severity"] !== "needs-review")
            ? "invalid"
            : "needs-review",
          reason: _0x365cd6[0x0]["reason"],
          connectionIds: [
            ...new Set(_0x365cd6["flatMap"]((_0x1e2cdd) => _0x1e2cdd["connectionIds"])),
          ],
          issues: _0x365cd6,
        }
      : { state: "valid", reason: "实际螺钉与其他型材、螺钉无穿插", issues: [] };
  } finally {
    for (let _0x3403d7 of _0x5f5dcd["values"]())
      for (let _0x350e12 of _0x3403d7)
        (_0x350e12["geometry"]["dispose"](), _0x350e12["material"]["dispose"]());
  }
}
function on(_0x52da08, _0x203344, _0x336be0, _0x1d70d3, _0x9d3297 = new Set()) {
  let _0x3d5def = { a: Z(_0x203344), b: Z(_0x336be0), radius: _0x1d70d3 },
    _0x4fa4e1 = new _0x5165c1["Box3"]()
      ["setFromPoints"]([_0x3d5def["a"], _0x3d5def["b"]])
      ["expandByScalar"](_0x1d70d3);
  for (let _0x1b8555 of _0x52da08["entities"]) {
    if (_0x9d3297["has"](_0x1b8555["id"])) continue;
    let _0xa9ccbb = _0x52da08["definitions"][_0x1b8555["componentId"]];
    if (_0xa9ccbb?.["kind"] === "profile") {
      let _0x21d1f1 = pn(_0x52da08, _0x1b8555);
      try {
        if (mn(_0x3d5def, _0x21d1f1))
          return {
            state: "blocked",
            reason: "扳手直线通道被其他型材实体阻挡",
            obstacleId: _0x1b8555["id"],
          };
      } finally {
        for (let _0x34c6cd of _0x21d1f1)
          (_0x34c6cd["geometry"]["dispose"](), _0x34c6cd["material"]["dispose"]());
      }
    } else {
      if (_0x1b8555["type"] === "component" && _0xa9ccbb?.["bounds"]) {
        if (
          _0x4fa4e1["intersectsBox"](
            new _0x5165c1["Box3"](Z(_0xa9ccbb["bounds"]["min"]), Z(_0xa9ccbb["bounds"]["max"]))[
              "applyMatrix4"
            ](fe(_0x1b8555)),
          )
        )
          return {
            state: "needs-review",
            reason: "扳手通道接近其它零件，需要核实实际轮廓",
            obstacleId: _0x1b8555["id"],
          };
      } else {
        if (
          _0x1b8555["type"] === "panel" &&
          _0x4fa4e1["intersectsBox"](
            new _0x5165c1["Box3"](new _0x5165c1["Vector3"](), Z(_0x1b8555["size"]))["applyMatrix4"](
              fe(_0x1b8555),
            ),
          )
        )
          return { state: "blocked", reason: "扳手通道被板件阻挡", obstacleId: _0x1b8555["id"] };
      }
    }
  }
  return { state: "passed" };
}
var ce = (_0x34c7f9) => new _0x37f643["Vector3"](..._0x34c7f9),
  _n = (_0x2837a7) =>
    new _0x37f643["Matrix4"]()["compose"](
      ce(_0x2837a7["position"]),
      new _0x37f643["Quaternion"](..._0x2837a7["quaternion"]),
      new _0x37f643["Vector3"](...(_0x2837a7["scale"] || [0x1, 0x1, 0x1])),
    ),
  Ie = (_0x155b86, _0x3d95bd) =>
    ce(_0x3d95bd)
      ["applyQuaternion"](new _0x37f643["Quaternion"](..._0x155b86["quaternion"]))
      ["add"](ce(_0x155b86["position"]));
function sn(_0x4a1b1d, _0x8f36ee) {
  if (_0x4a1b1d["type"] === "panel")
    return new _0x37f643["Box3"](new _0x37f643["Vector3"](), ce(_0x4a1b1d["size"]))["applyMatrix4"](
      _n(_0x4a1b1d),
    );
  if (!_0x8f36ee?.["bounds"]) return null;
  let _0x41cc82 = _n(_0x4a1b1d);
  return (
    _0x8f36ee["kind"] === "profile" &&
      _0x41cc82["multiply"](
        new _0x37f643["Matrix4"]()["makeScale"](
          0x1,
          0x1,
          _0x4a1b1d["length"] / _0x8f36ee["meshData"]["baseLength"],
        ),
      ),
    new _0x37f643["Box3"](ce(_0x8f36ee["bounds"]["min"]), ce(_0x8f36ee["bounds"]["max"]))[
      "applyMatrix4"
    ](_0x41cc82)
  );
}
function qn(_0x3ff459, _0x1f454f) {
  return (
    _0x3ff459["min"]["x"] < _0x1f454f["max"]["x"] - 0.05 &&
    _0x3ff459["max"]["x"] > _0x1f454f["min"]["x"] + 0.05 &&
    _0x3ff459["min"]["y"] < _0x1f454f["max"]["y"] - 0.05 &&
    _0x3ff459["max"]["y"] > _0x1f454f["min"]["y"] + 0.05 &&
    _0x3ff459["min"]["z"] < _0x1f454f["max"]["z"] - 0.05 &&
    _0x3ff459["max"]["z"] > _0x1f454f["min"]["z"] + 0.05
  );
}
function jn(_0x323b13, _0x3a0ca7, _0x33763b) {
  let _0x3a0361 = new Map(
      _0x323b13["entities"]["map"]((_0x4a06c2) => [_0x4a06c2["id"], _0x4a06c2]),
    ),
    _0x4ad724 = _0x3a0ca7["memberConnectionIds"]["map"]((_0x30636e) =>
      (_0x323b13["connections"] || [])["find"]((_0x188703) => _0x188703["id"] === _0x30636e),
    ),
    _0x1c7b51 = _0x4ad724["find"]((_0x18804b) => _0x18804b?.["kind"] === "spring-clip");
  if (_0x4ad724["some"]((_0x1ef6de) => !_0x1ef6de) || !_0x1c7b51 || _0x4ad724["length"] < 0x2)
    return { state: "invalid", reason: "混合装配节点缺少弹性扣件或相邻连接" };
  let _0x3793e2 = _0x3a0361["get"](_0x1c7b51["srcEntityId"]),
    _0x3d6c4b = _0x3a0361["get"](_0x1c7b51["dstEntityId"]),
    _0x11df25 = _0x323b13["definitions"][_0x3793e2?.["componentId"]],
    _0x4713df = _0x323b13["definitions"][_0x3d6c4b?.["componentId"]],
    _0x986397 = _0x33763b["profiles"][_0x4713df?.["abstractId"]],
    _0x566a3c = _0x986397?.["slots"]["find"](
      (_0x2601f0) => _0x2601f0["key"] === _0x1c7b51["specification"]?.["farSlotKey"],
    ),
    _0x16caef = _0x986397?.["slots"]["find"](
      (_0x4c654f) => _0x4c654f["key"] === _0x1c7b51["dstAnchor"]["slotKey"],
    );
  if (!_0x3793e2 || !_0x3d6c4b || !_0x11df25 || !_0x4713df || !_0x566a3c || !_0x16caef)
    return { state: "invalid", reason: "装配路径的型材或目标槽已缺失" };
  let _0xa3f54b = new Set(_0x4ad724["map"]((_0xf5bcea) => _0xf5bcea["srcEntityId"]));
  for (let _0x3f3f6a of _0x323b13["connections"] || [])
    if (
      !_0x3a0ca7["memberConnectionIds"]["includes"](_0x3f3f6a["id"]) &&
      (_0xa3f54b["has"](_0x3f3f6a["srcEntityId"]) || _0xa3f54b["has"](_0x3f3f6a["dstEntityId"]))
    )
      return { state: "needs-review", reason: "待滑入梁还连着节点外已装关系，不能假定可拆开滑动" };
  let _0x2bc7e6 = Ie(_0x3793e2, [
      _0x1c7b51["srcAnchor"]["localPoint"][0x0],
      _0x1c7b51["srcAnchor"]["localPoint"][0x1],
      (_0x1c7b51["srcAnchor"]["end"] ? _0x3793e2["length"] : 0x0) +
        _0x1c7b51["srcAnchor"]["localPoint"][0x2],
    ]),
    _0x6ca6bc = ce([0x0, 0x0, 0x1])["applyQuaternion"](
      new _0x37f643["Quaternion"](..._0x3d6c4b["quaternion"]),
    ),
    _0x230be0 = Ie(_0x3d6c4b, _0x16caef["localPoint"]),
    _0x116d3b = _0x2bc7e6["clone"]()["sub"](_0x230be0)["dot"](_0x6ca6bc),
    _0x11efe6 = _0x1c7b51["specification"]["springDimensions"]["outerWidthMm"] / 0x2;
  if (_0x116d3b < _0x11efe6 || _0x116d3b > _0x3d6c4b["length"] - _0x11efe6)
    return { state: "invalid", reason: "OB\x20弹片接头靠近槽端，无法保持有限槽内支承" };
  let _0x3babd7 = new Set(
      _0x4ad724["filter"]((_0x1e2cb1) => _0x1e2cb1 !== _0x1c7b51)["flatMap"]((_0x2b5314) => [
        _0x2b5314["srcEntityId"],
        ..._0x2b5314["connectorEntityIds"],
      ]),
    ),
    _0x59c7e5 = new Set([
      _0x3793e2["id"],
      _0x3d6c4b["id"],
      ..._0x1c7b51["connectorEntityIds"],
      ..._0x3babd7,
    ]),
    _0x1cdfc5 = _0x323b13["entities"]["filter"]((_0x1b5e21) => !_0x59c7e5["has"](_0x1b5e21["id"])),
    _0x3391d7 = [
      _0x3793e2,
      ..._0x1c7b51["connectorEntityIds"]
        ["map"]((_0x52bd7c) => _0x3a0361["get"](_0x52bd7c))
        ["filter"](Boolean),
    ],
    _0x5e22fb = _0x3391d7["map"]((_0x3e06c0) =>
      sn(_0x3e06c0, _0x323b13["definitions"][_0x3e06c0["componentId"]]),
    );
  if (_0x5e22fb["some"]((_0x53d3b7) => !_0x53d3b7))
    return { state: "invalid", reason: "预装梁或紧固件没有可检查的实体包围盒" };
  let _0x25cc6f = null,
    _0x2fc920 = null;
  for (let [_0x4d72c3, _0x59f4e4] of [
    ["A", -_0x11efe6],
    ["B", _0x3d6c4b["length"] + _0x11efe6],
  ]) {
    let _0x4ece0 = Math["abs"](_0x59f4e4 - _0x116d3b);
    if (Math["ceil"](_0x4ece0 / Math["max"](0x5, Math["min"](0x14, _0x11efe6))) > 0x100) {
      _0x25cc6f = "目标槽路径过长，超过有限扫掠检查上限";
      continue;
    }
    let _0x444d9e = _0x6ca6bc["clone"]()["multiplyScalar"](_0x59f4e4 - _0x116d3b),
      _0x5367e2 = _0x5e22fb["map"]((_0x973e31) =>
        _0x973e31["clone"]()["union"](_0x973e31["clone"]()["translate"](_0x444d9e)),
      ),
      _0x33b1f3 = !0x1;
    for (let _0x13eba8 of _0x1cdfc5) {
      let _0x5cf218 = sn(_0x13eba8, _0x323b13["definitions"][_0x13eba8["componentId"]]);
      if (_0x5cf218 && _0x5367e2["some"]((_0x4155cc) => qn(_0x4155cc, _0x5cf218))) {
        ((_0x33b1f3 = !0x0),
          (_0x25cc6f =
            "从\x20" +
            _0x4d72c3 +
            "\x20端滑入时，预装梁或紧固件的连续扫掠包络与\x20" +
            (_0x13eba8["partNumber"] || _0x13eba8["name"] || _0x13eba8["id"]) +
            "\x20重合，需核实实际通道"));
        break;
      }
    }
    if (!_0x33b1f3) {
      _0x2fc920 = _0x4d72c3;
      break;
    }
  }
  if (!_0x2fc920)
    return { state: "needs-review", reason: _0x25cc6f || "目标槽两端均无可证明的直线滑入路径" };
  let _0x90d117 = _0x116d3b,
    _0x5bdcf3 = Ie(_0x3d6c4b, [
      _0x566a3c["localPoint"][0x0],
      _0x566a3c["localPoint"][0x1],
      _0x90d117,
    ])["addScaledVector"](
      ce(_0x566a3c["localAxis"])["applyQuaternion"](
        new _0x37f643["Quaternion"](..._0x3d6c4b["quaternion"]),
      ),
      0x1e,
    ),
    _0x177ea2 = Ie(_0x3d6c4b, [
      _0x16caef["localPoint"][0x0],
      _0x16caef["localPoint"][0x1],
      _0x90d117,
    ]),
    _0x467155 =
      (_0x1c7b51["specification"]["screwDiameterMm"] === 0x6 ? 0x4 : 0x5) / Math["sqrt"](0x3) + 0.1,
    _0x53801e = on(_0x323b13, _0x5bdcf3["toArray"](), _0x177ea2["toArray"](), _0x467155, _0x59c7e5);
  if (_0x53801e["state"] !== "passed")
    return {
      state: _0x53801e["state"] === "blocked" ? "invalid" : "needs-review",
      reason: _0x53801e["reason"],
      obstacleId: _0x53801e["obstacleId"],
      entryEnd: _0x2fc920,
    };
  let _0x4e10bb = _0x4ad724["filter"]((_0x52697c) => _0x52697c !== _0x1c7b51);
  for (let [_0x544ee0, _0x532f7e] of _0x4e10bb["entries"]()) {
    let _0x4127f1 = _0x3a0361["get"](_0x532f7e["srcEntityId"]),
      _0x5dfbef = _0x3a0361["get"](_0x532f7e["dstEntityId"]),
      _0x6a475f =
        _0x33763b["profiles"][_0x323b13["definitions"][_0x5dfbef?.["componentId"]]?.["abstractId"]],
      _0x53f9a1 = _0x6a475f?.["slots"]["find"](
        (_0x30b04c) => _0x30b04c["key"] === _0x532f7e["specification"]?.["farSlotKey"],
      ),
      _0x398fc4 = _0x6a475f?.["slots"]["find"](
        (_0x30893f) => _0x30893f["key"] === _0x532f7e["dstAnchor"]?.["slotKey"],
      );
    if (!_0x4127f1 || !_0x5dfbef || !_0x53f9a1 || !_0x398fc4)
      return { state: "invalid", reason: "后装梁缺少端孔、接收槽或背侧工具入口" };
    let _0x544a21 = new Set(
        _0x4e10bb["slice"](_0x544ee0 + 0x1)["flatMap"]((_0x1b7b3d) => [
          _0x1b7b3d["srcEntityId"],
          ..._0x1b7b3d["connectorEntityIds"],
        ]),
      ),
      _0x340a25 = new Set([
        _0x5dfbef["id"],
        _0x4127f1["id"],
        ..._0x532f7e["connectorEntityIds"],
        ..._0x544a21,
      ]),
      _0x23c2a2 = sn(_0x4127f1, _0x323b13["definitions"][_0x4127f1["componentId"]]);
    if (!_0x23c2a2) return { state: "invalid", reason: "后装梁没有可检查的实体包围盒" };
    let _0x3d28b7 = ce([0x0, 0x0, _0x532f7e["srcAnchor"]["end"] ? -0x1 : 0x1])["applyQuaternion"](
        new _0x37f643["Quaternion"](..._0x4127f1["quaternion"]),
      ),
      _0x371635 = _0x3d28b7["multiplyScalar"](
        _0x4127f1["length"] +
          Math["max"](
            ..._0x323b13["definitions"][_0x4127f1["componentId"]]["bounds"]["size"]["slice"](
              0x0,
              0x2,
            ),
          ),
      ),
      _0x5f34d9 = _0x23c2a2["clone"]()["union"](_0x23c2a2["clone"]()["translate"](_0x371635));
    for (let _0x3a4753 of _0x323b13["entities"]) {
      if (_0x340a25["has"](_0x3a4753["id"])) continue;
      let _0x5d293e = sn(_0x3a4753, _0x323b13["definitions"][_0x3a4753["componentId"]]);
      if (_0x5d293e && qn(_0x5f34d9, _0x5d293e))
        return {
          state: "needs-review",
          reason:
            "后装梁\x20" +
            (_0x4127f1["partNumber"] || _0x4127f1["name"] || _0x4127f1["id"]) +
            "\x20的有限轴向入位包络与\x20" +
            (_0x3a4753["partNumber"] || _0x3a4753["name"] || _0x3a4753["id"]) +
            "\x20重合，需核实装配顺序",
          obstacleId: _0x3a4753["id"],
        };
    }
    let _0x466e33 = _0x3a0361["get"](
        _0x532f7e["hardware"]?.["find"]((_0x2fd5a8) => _0x2fd5a8["role"] === "screw")?.["entityId"],
      ),
      _0x3ec57f = _0x323b13["definitions"][_0x466e33?.["componentId"]],
      _0x25f773 =
        _0x33763b["fasteners"]?.[
          _0x532f7e["hardware"]?.["find"]((_0x557ea7) => _0x557ea7["role"] === "screw")?.["sku"]
        ]?.["length"],
      _0x3acb0f = Math["max"](0x0, -(_0x3ec57f?.["bounds"]?.["min"]?.[0x2] ?? 0x0)),
      _0x3fe072 = _0x3ec57f?.["bounds"]
        ? Math["max"](..._0x3ec57f["bounds"]["size"]["slice"](0x0, 0x2)) / 0x2
        : 0x0;
    if (!_0x466e33 || !(_0x25f773 > 0x0 && _0x3fe072 > 0x0))
      return { state: "needs-review", reason: "后装螺钉缺少真实实体头部与长度，无法验证插入扫掠" };
    let _0x5ede6f = Ie(_0x4127f1, [
        _0x532f7e["srcAnchor"]["localPoint"][0x0],
        _0x532f7e["srcAnchor"]["localPoint"][0x1],
        (_0x532f7e["srcAnchor"]["end"] ? _0x4127f1["length"] : 0x0) +
          _0x532f7e["srcAnchor"]["localPoint"][0x2],
      ]),
      _0x3361ff = ce([0x0, 0x0, 0x1])["applyQuaternion"](
        new _0x37f643["Quaternion"](..._0x5dfbef["quaternion"]),
      ),
      _0x2224ef = Ie(_0x5dfbef, _0x398fc4["localPoint"]),
      _0x25c51a = _0x5ede6f["clone"]()["sub"](_0x2224ef)["dot"](_0x3361ff),
      _0x4d8aba = Ie(_0x5dfbef, [
        _0x53f9a1["localPoint"][0x0],
        _0x53f9a1["localPoint"][0x1],
        _0x25c51a,
      ]),
      _0x552d58 = Ie(_0x5dfbef, [
        _0x398fc4["localPoint"][0x0],
        _0x398fc4["localPoint"][0x1],
        _0x25c51a,
      ]),
      _0x2b06fc = ce([0x0, 0x0, 0x1])["applyQuaternion"](
        new _0x37f643["Quaternion"](..._0x466e33["quaternion"]),
      ),
      _0x43279f = ce(_0x53f9a1["localAxis"])["applyQuaternion"](
        new _0x37f643["Quaternion"](..._0x5dfbef["quaternion"]),
      ),
      _0x35e38c = ce(_0x466e33["position"]),
      _0x2390d6 = _0x35e38c["clone"]()["addScaledVector"](_0x2b06fc, _0x25f773),
      _0x532487 = _0x2390d6["clone"]()["sub"](_0x4d8aba)["dot"](_0x2b06fc) + 0.1,
      _0xf3d1c1 = Math["max"](0x1e, _0x532487 + _0x3acb0f),
      _0x239d91 = _0x4d8aba["clone"]()["addScaledVector"](_0x43279f, _0xf3d1c1),
      _0x3c82d3 = (_0x532f7e["specification"]?.["clearanceDiameterMm"] || 0x0) / 0x2;
    if (_0x43279f["dot"](_0x2b06fc) > -0.999 || _0x532487 <= 0x0)
      return { state: "needs-review", reason: "后装螺钉轴线与背侧真实入口不一致" };
    if (!(_0x3c82d3 > 0x0))
      return { state: "needs-review", reason: "后装螺钉缺少可验证的工具或通孔直径" };
    let _0x410fb6 = on(
      _0x323b13,
      _0x239d91["toArray"](),
      _0x552d58["toArray"](),
      _0x3c82d3,
      _0x340a25,
    );
    if (_0x410fb6["state"] !== "passed")
      return {
        state: _0x410fb6["state"] === "blocked" ? "invalid" : "needs-review",
        reason: "后装螺钉背侧工具通道：" + _0x410fb6["reason"],
        obstacleId: _0x410fb6["obstacleId"],
      };
    let _0x3f3e0f = _0x35e38c["clone"]()["addScaledVector"](_0x2b06fc, -_0x532487),
      _0x22c233 = _0x3f3e0f["clone"]()["addScaledVector"](_0x2b06fc, -_0x3acb0f),
      _0x574e20 = on(
        _0x323b13,
        _0x22c233["toArray"](),
        _0x35e38c["toArray"](),
        _0x3fe072,
        _0x340a25,
      );
    if (_0x574e20["state"] !== "passed")
      return {
        state: "needs-review",
        reason: "后装螺钉真实头径的有限插入扫掠与其它实体接近：" + _0x574e20["reason"],
        obstacleId: _0x574e20["obstacleId"],
      };
  }
  return {
    state: "valid",
    reason: "按先装弹扣、先紧后装邻梁顺序，滑入与扳手直线通道通过",
    entryEnd: _0x2fc920,
    localZ: _0x90d117,
  };
}
import * as _0xecbbb3 from "three";
var q = (_0x39c449) => new _0xecbbb3["Vector3"](..._0x39c449),
  ye = (_0x34885a) => new _0xecbbb3["Quaternion"](..._0x34885a["quaternion"]),
  _e = (_0x166748, _0x48c09b) =>
    q(_0x48c09b)["applyQuaternion"](ye(_0x166748))["add"](q(_0x166748["position"])),
  he = (_0x1f734c) => ({ state: "invalid", reason: _0x1f734c }),
  Ln = (_0x305a9c, _0x3ca940) =>
    Object["keys"](_0x39cfb6)["find"](
      (_0x5d4f00) =>
        _0x3ca940?.["profiles"]?.[_0x305a9c?.["abstractId"]]?.["profileGroup"] ===
        "T" + _0x5d4f00["slice"](0x0, 0x2) + "M",
    ),
  Gn = (_0xeeb3e4, _0x1c5490, _0x2f8904 = 0.05) => Math["abs"](_0xeeb3e4 - _0x1c5490) <= _0x2f8904;
function hn(_0x495d61, _0x5c8449, _0x347228, _0x12c6b1, _0x4bae82) {
  let _0x45b76e = _0x495d61["definitions"][_0x347228["componentId"]],
    _0x287ad4 = _0x495d61["definitions"][_0x12c6b1["componentId"]],
    _0xcbf925 = Ln(_0x45b76e, _0x5c8449);
  if (
    [_0x347228, _0x12c6b1]["some"]((_0x5caf19) =>
      _0x5caf19["scale"]?.["some"](
        (_0x4fdebb) => !Number["isFinite"](_0x4fdebb) || Math["abs"](_0x4fdebb - 0x1) > 0.000001,
      ),
    )
  )
    return { rows: [], reason: "型材存在非单位缩放，槽位和零件几何无法核验" };
  if (!_0xcbf925 || Ln(_0x287ad4, _0x5c8449) !== _0xcbf925)
    return { rows: [], reason: "源型材与目标型材不是同系列\x202020\x20/\x203030\x20/\x204040" };
  let _0x36d30f = _0x39cfb6[_0xcbf925],
    _0x1c895a = _0x5c8449?.["profiles"][_0x45b76e["abstractId"]],
    _0x3fd57a = _0x5c8449?.["profiles"][_0x287ad4["abstractId"]];
  if (!_0x1c895a || !_0x3fd57a) return { rows: [], reason: "当前型材缺少可核验的真实目录槽" };
  let _0x16e939 = _0xc81672(_0x347228, _0x45b76e, _0x12c6b1, _0x287ad4, _0x4bae82, 0x5);
  if (_0x16e939?.["state"] !== "valid" || _0x16e939["gap"] > 0.001)
    return { rows: [], reason: _0x16e939?.["reason"] || "型材端面未贴合目标槽面" };
  let _0x403462 = q([0x0, 0x0, 0x1])["applyQuaternion"](ye(_0x12c6b1)),
    _0x4350ec = q([0x0, 0x0, _0x4bae82 ? 0x1 : -0x1])["applyQuaternion"](ye(_0x347228)),
    _0x4ee48a = [];
  for (let _0x117090 of _0x1c895a["slots"]["filter"](
    (_0x17d147) => _0x17d147["connectable"] && _0x17d147["profileAttachable"],
  )) {
    let _0x3976a4 = q(_0x117090["localAxis"])["applyQuaternion"](ye(_0x347228));
    if (Math["abs"](_0x3976a4["dot"](_0x403462)) < 0.999) continue;
    let _0x45b1eb = q(_0x117090["localPoint"])
        ["addScaledVector"](q(_0x117090["localAxis"]), -_0x36d30f["boreDepth"])
        ["toArray"](),
      _0x10d84e = _e(_0x347228, [
        _0x45b1eb[0x0],
        _0x45b1eb[0x1],
        _0x4bae82 ? _0x347228["length"] : 0x0,
      ]),
      _0x5b2e15 = _0x3fd57a["slots"]
        ["filter"](
          (_0x24f70c) =>
            _0x24f70c["connectable"] &&
            _0x24f70c["profileAttachable"] &&
            q(_0x24f70c["localAxis"])["applyQuaternion"](ye(_0x12c6b1))["dot"](_0x4350ec) < -0.999,
        )
        ["find"]((_0x306f3c) => {
          let _0x21eabc = _e(_0x12c6b1, _0x306f3c["localPoint"]),
            _0x5426b8 = _0x10d84e["clone"]()["sub"](_0x21eabc)["dot"](_0x403462),
            _0x121b85 = _0x10d84e["clone"]()
              ["sub"](_0x21eabc)
              ["addScaledVector"](_0x403462, -_0x5426b8);
          return (
            _0x5426b8 >= -0.05 &&
            _0x5426b8 <= _0x12c6b1["length"] + 0.05 &&
            _0x121b85["length"]() < 0.05
          );
        });
    if (!_0x5b2e15) continue;
    let _0x4e79c0 = _0x3b97e2(_0xcbf925),
      _0xe543a = q(_0x117090["localAxis"])["negate"](),
      _0x3c9ac7 = q([0x0, 0x0, _0x4bae82 ? 0x1 : -0x1]),
      _0x2a2b2a = _0xe543a["clone"]()["cross"](_0x3c9ac7),
      _0x199230 = new _0xecbbb3["Matrix4"]()["makeBasis"](_0x2a2b2a, _0xe543a, _0x3c9ac7);
    _0x199230["setPosition"](0x0, 0x0, 0x0);
    let _0x519c65 = _0x10d84e["clone"]()
      ["sub"](_e(_0x12c6b1, _0x5b2e15["localPoint"]))
      ["dot"](_0x403462);
    _0x519c65 < -0.05 ||
      _0x519c65 > _0x12c6b1["length"] + 0.05 ||
      _0x4ee48a["push"]({
        series: _0xcbf925,
        sourceSlot: _0x117090,
        targetSlot: _0x5b2e15,
        localPoint: _0x45b1eb,
        station: _0x519c65,
        ..._0x4e79c0,
        localMatrix: _0x199230["toArray"](),
        end: _0x4bae82,
      });
  }
  return _0x4ee48a["length"] !== 0x2 ||
    q(_0x4ee48a[0x0]["sourceSlot"]["localAxis"])["dot"](
      q(_0x4ee48a[0x1]["sourceSlot"]["localAxis"]),
    ) > -0.999
    ? { rows: [], reason: "源型材没有对应目标长轴的对向双槽" }
    : _0x4ee48a[0x0]["targetSlot"]["key"] !== _0x4ee48a[0x1]["targetSlot"]["key"] ||
        Math["abs"](_0x4ee48a[0x0]["station"] - _0x4ee48a[0x1]["station"]) < 0.05
      ? { rows: [], reason: "两套连接件未落在目标同一有限槽的不同站位" }
      : { rows: _0x4ee48a, reason: "" };
}
function Ve(_0x33136b, _0x1e1c46, _0x4e1549, _0x427b8f = !0x0) {
  let _0x547a40 = _0x33136b["entities"]["find"](
      (_0xf436a6) => _0xf436a6["id"] === _0x1e1c46["srcEntityId"],
    ),
    _0x51f294 = _0x33136b["entities"]["find"](
      (_0x50643a) => _0x50643a["id"] === _0x1e1c46["dstEntityId"],
    ),
    _0x473b19 = _0x33136b["entities"]["find"](
      (_0x5bb62d) => _0x5bb62d["id"] === _0x1e1c46["connectorEntityIds"]?.[0x0],
    );
  if (!_0x547a40 || !_0x51f294 || !_0x473b19 || _0x1e1c46["connectorEntityIds"]["length"] !== 0x1)
    return he("滑块套装或型材缺失");
  let _0x11e967 = _0x33136b["definitions"][_0x473b19["componentId"]],
    _0x5a3cd7 = _0x1e1c46["specification"]?.["series"];
  if (
    !_0x39cfb6[_0x5a3cd7] ||
    !_0x11e967?.["id"]?.["startsWith"]("user-slider-kit-" + _0x5a3cd7 + "-g") ||
    _0x11e967["meshData"]?.["parts"]?.["length"] !== (_0x5a3cd7 === "2020" ? 0x4 : 0x5) ||
    _0x11e967["meshHash"] !== "slider-v2-" + _0xe0fcd4(_0x11e967["meshData"]) ||
    _0x473b19["connectionId"] !== _0x1e1c46["id"] ||
    _0x473b19["connectionRole"] !== "slider-kit"
  )
    return he("滑块套装定义或安装归属失配");
  let _0x3839b5 = hn(_0x33136b, _0x4e1549, _0x547a40, _0x51f294, _0x1e1c46["srcAnchor"]["end"]),
    _0x566655 = _0x3839b5["rows"]["find"](
      (_0x4e0539) =>
        _0x4e0539["sourceSlot"]["key"] === _0x1e1c46["srcAnchor"]["slotKey"] &&
        _0x4e0539["targetSlot"]["key"] === _0x1e1c46["dstAnchor"]["slotKey"],
    );
  if (!_0x566655) return he(_0x3839b5["reason"] || "滑块槽位或几何条件失配");
  let _0x1f582c = _0x1e1c46["specification"]["policy"] === "reference-placement-v1",
    _0x38f90d = _0x1e1c46["srcAnchor"]["localPoint"];
  if (
    (_0x1e1c46["specification"]["policy"] && !_0x1f582c) ||
    !Array["isArray"](_0x38f90d) ||
    _0x38f90d["length"] !== 0x3 ||
    _0x38f90d["some"]((_0x76014d) => !Number["isFinite"](_0x76014d)) ||
    _0x1e1c46["srcAnchor"]["holeKey"] ||
    _0x1e1c46["dstAnchor"]["localPoint"]["some"](
      (_0x139119, _0x5d5fba) => !Gn(_0x139119, _0x566655["targetSlot"]["localPoint"][_0x5d5fba]),
    ) ||
    _0x1e1c46["machining"]?.["length"] ||
    _0x1e1c46["placement"]["localMatrix"]["some"](
      (_0x280e47, _0x56c018) => !Gn(_0x280e47, _0x566655["localMatrix"][_0x56c018], 0.0001),
    )
  )
    return he("保存的滑块锚点或参考姿态无效");
  let _0x334c60 = q(_0x38f90d)["sub"](q(_0x566655["sourceSlot"]["localPoint"])),
    _0x5a235b = q(_0x566655["sourceSlot"]["localAxis"]),
    _0x4713f7 = _0x334c60["clone"]()["addScaledVector"](_0x5a235b, -_0x334c60["dot"](_0x5a235b)),
    _0x589b3a = _e(_0x547a40, [
      _0x38f90d[0x0],
      _0x38f90d[0x1],
      (_0x566655["end"] ? _0x547a40["length"] : 0x0) + _0x38f90d[0x2],
    ]),
    _0x47f955 = q([0x0, 0x0, 0x1])["applyQuaternion"](ye(_0x51f294)),
    _0x4d8cca = _e(_0x51f294, _0x566655["targetSlot"]["localPoint"]),
    _0x355b62 = _0x589b3a["clone"]()["sub"](_0x4d8cca)["dot"](_0x47f955),
    _0x1c55f7 = _0x589b3a["clone"]()["sub"](_0x4d8cca)["addScaledVector"](_0x47f955, -_0x355b62);
  if (
    _0x4713f7["length"]() > 0.05 ||
    Math["abs"](_0x38f90d[0x2]) > 0.05 ||
    _0x1c55f7["length"]() > 0.05 ||
    _0x355b62 < -0.05 ||
    _0x355b62 > _0x51f294["length"] + 0.05 ||
    (_0x1f582c && q(_0x38f90d)["distanceTo"](q(_0x566655["localPoint"])) > 0.05)
  )
    return he("保存的滑块锚点不在真实槽线");
  let _0x43a3bf = new _0xecbbb3["Matrix4"]()
      ["compose"](q(_0x547a40["position"]), ye(_0x547a40), new _0xecbbb3["Vector3"](0x1, 0x1, 0x1))
      ["multiply"](
        new _0xecbbb3["Matrix4"]()["makeTranslation"](
          _0x38f90d[0x0],
          _0x38f90d[0x1],
          (_0x566655["end"] ? _0x547a40["length"] : 0x0) + _0x38f90d[0x2],
        ),
      )
      ["multiply"](new _0xecbbb3["Matrix4"]()["fromArray"](_0x566655["localMatrix"])),
    _0x313cdc = new _0xecbbb3["Vector3"](),
    _0x10adee = new _0xecbbb3["Quaternion"](),
    _0x3afef5 = new _0xecbbb3["Vector3"]();
  if (
    (_0x43a3bf["decompose"](_0x313cdc, _0x10adee, _0x3afef5),
    _0x313cdc["distanceTo"](q(_0x473b19["position"])) > 0.05 ||
      0x1 - Math["abs"](_0x10adee["dot"](ye(_0x473b19))) > 0.00001 ||
      _0x473b19["scale"]?.["some"]((_0x272f1c) => Math["abs"](_0x272f1c - 0x1) > 0.00001))
  )
    return he("滑块套装姿态与源侧槽失配");
  let _0x1e8f3a = _0x33136b["connections"]["filter"](
    (_0x2207bb) =>
      _0x2207bb["kind"] === "slider-connector" &&
      _0x2207bb["srcEntityId"] === _0x547a40["id"] &&
      _0x2207bb["dstEntityId"] === _0x51f294["id"] &&
      _0x2207bb["srcAnchor"]["end"] === _0x1e1c46["srcAnchor"]["end"],
  );
  if (
    _0x1e8f3a["length"] !== 0x2 ||
    new Set(_0x1e8f3a["map"]((_0x5a1401) => _0x5a1401["srcAnchor"]["slotKey"]))["size"] !== 0x2
  )
    return he("同一接头未完整安装两套滑块");
  if (_0x427b8f) {
    let _0x5d4704 = _0x1e8f3a["find"]((_0xc9e2d9) => _0xc9e2d9["id"] !== _0x1e1c46["id"]),
      _0x3cc932 = Ve(_0x33136b, _0x5d4704, _0x4e1549, !0x1);
    if (_0x3cc932["state"] !== "valid") return he("同接头另一套失配：" + _0x3cc932["reason"]);
  }
  return _0x33136b["connections"]["some"](
    (_0x1671a6) =>
      _0x1671a6["id"] !== _0x1e1c46["id"] &&
      _0x1671a6["kind"] === "slider-connector" &&
      _0x1671a6["srcEntityId"] === _0x547a40["id"] &&
      _0x1671a6["srcAnchor"]["end"] === _0x1e1c46["srcAnchor"]["end"] &&
      _0x1671a6["srcAnchor"]["slotKey"] === _0x1e1c46["srcAnchor"]["slotKey"] &&
      _0x1671a6["dstEntityId"] === _0x51f294["id"] &&
      _0x1671a6["dstAnchor"]["slotKey"] === _0x1e1c46["dstAnchor"]["slotKey"],
  )
    ? he("同一源槽和目标槽被重复登记")
    : { state: "valid", reason: "参考装配已定位；以实际发货型材和配件为准" };
}
function St(_0xff55a1, _0x120f7f, _0x1cfbdc) {
  let _0x45ffff = new Set(_0x1cfbdc),
    _0x2d140e = _0x120f7f["entities"]["filter"](
      (_0x177061) =>
        _0x45ffff["has"](_0x177061["id"]) &&
        !_0x177061["hidden"] &&
        !_0x177061["locked"] &&
        _0x120f7f["definitions"][_0x177061["componentId"]]?.["kind"] === "profile",
    ),
    _0x1626bf = [],
    _0x28c31d = [],
    _0x18a81c = [],
    _0x8909d0 = new Set();
  if (_0x2d140e["length"] < 0x2)
    return {
      kind: "slider-connector",
      installable: _0x1626bf,
      skipped: [{ reason: "请至少选择两根未锁定的可见型材" }],
      existing: _0x18a81c,
      _state: _0x120f7f,
    };
  for (let _0x48e940 of _0x2d140e)
    for (let _0x41b0f2 of _0x2d140e)
      if (_0x48e940["id"] !== _0x41b0f2["id"])
        for (let _0x55ac32 of [0x0, 0x1]) {
          let _0x36152d = hn(
            _0x120f7f,
            _0xff55a1["connectionRecipes"],
            _0x48e940,
            _0x41b0f2,
            _0x55ac32,
          );
          if (!_0x36152d["rows"]["length"]) {
            _0xc81672(
              _0x48e940,
              _0x120f7f["definitions"][_0x48e940["componentId"]],
              _0x41b0f2,
              _0x120f7f["definitions"][_0x41b0f2["componentId"]],
              _0x55ac32,
              0x5,
            )?.["state"] === "valid" &&
              _0x28c31d["push"]({
                srcId: _0x48e940["id"],
                dstId: _0x41b0f2["id"],
                reason: _0x36152d["reason"],
              });
            continue;
          }
          let _0x3a6e42 = _0x48e940["id"] + "|" + _0x55ac32,
            _0x54a664 = (_0x120f7f["connections"] || [])["filter"](
              (_0x562131) =>
                _0x562131["srcEntityId"] === _0x48e940["id"] &&
                _0x562131["srcAnchor"]?.["end"] === _0x55ac32,
            ),
            _0x1af44e = _0x54a664["filter"](
              (_0x2ba788) =>
                _0x2ba788["kind"] === "slider-connector" &&
                _0x2ba788["dstEntityId"] === _0x41b0f2["id"],
            );
          if (
            _0x1af44e["length"] === 0x2 &&
            _0x1af44e["every"](
              (_0x3a2d1e) =>
                Ve(_0x120f7f, _0x3a2d1e, _0xff55a1["connectionRecipes"])["state"] === "valid",
            )
          ) {
            _0x18a81c["push"]({
              srcId: _0x48e940["id"],
              dstId: _0x41b0f2["id"],
              reason: "该连接端已有两套有效滑块",
            });
            continue;
          }
          if (_0x54a664["length"] || _0x8909d0["has"](_0x3a6e42)) {
            _0x28c31d["push"]({
              srcId: _0x48e940["id"],
              dstId: _0x41b0f2["id"],
              reason: "该源端已有连接件占用或安装计划，请先处理旧连接",
            });
            continue;
          }
          (_0x8909d0["add"](_0x3a6e42),
            _0x1626bf["push"]({
              srcId: _0x48e940["id"],
              dstId: _0x41b0f2["id"],
              end: _0x55ac32,
              series: _0x36152d["rows"][0x0]["series"],
              rows: _0x36152d["rows"],
              description:
                (_0x48e940["partNumber"] || _0x48e940["name"] || _0x48e940["id"]) +
                "\x20→\x20" +
                (_0x41b0f2["partNumber"] || _0x41b0f2["name"] || _0x41b0f2["id"]) +
                "\x20·\x202\x20套\x20" +
                _0x36152d["rows"][0x0]["series"] +
                "\x20滑块",
            }));
        }
  return {
    kind: "slider-connector",
    installable: _0x1626bf,
    skipped: _0x28c31d,
    existing: _0x18a81c,
    _state: _0x120f7f,
  };
}
async function Ht(_0x113a45, _0x29bc79, { canCommit: _0x1675d2 = () => !0x0 } = {}) {
  if (_0x29bc79["_state"] !== _0x113a45["doc"]["state"])
    throw Error("模型已变化，请重新核对滑块安装");
  let _0x1efc72 = _0x113a45["doc"]["state"],
    _0x220c25 = [],
    _0x553d1e = [],
    _0x435273 = {};
  for (let _0x9717f7 of _0x29bc79["installable"]) {
    let _0x5b4813 = _0x1efc72["entities"]["find"](
        (_0x35fd20) => _0x35fd20["id"] === _0x9717f7["srcId"],
      ),
      _0x1431ee = _0x1efc72["entities"]["find"](
        (_0x258cfb) => _0x258cfb["id"] === _0x9717f7["dstId"],
      ),
      _0xc337ad = hn(
        _0x1efc72,
        _0x113a45["connectionRecipes"],
        _0x5b4813,
        _0x1431ee,
        _0x9717f7["end"],
      );
    if (
      _0xc337ad["rows"]["length"] !== 0x2 ||
      _0xc337ad["rows"]["some"](
        (_0x1f9306, _0x424b85) =>
          _0x1f9306["sourceSlot"]["key"] !== _0x9717f7["rows"][_0x424b85]["sourceSlot"]["key"] ||
          _0x1f9306["targetSlot"]["key"] !== _0x9717f7["rows"][_0x424b85]["targetSlot"]["key"],
      )
    )
      throw Error("安装位置已失配");
    for (let _0x3a0caa of _0xc337ad["rows"]) {
      let _0x4bfa44 = await _0x19cb8e(_0x9717f7["series"], {
        grubExtensionMm: _0x3a0caa["grubExtensionMm"],
        nutStartMm: _0x3a0caa["nutStartMm"],
      });
      _0x435273[_0x4bfa44["id"]] = _0x4bfa44;
      let _0x37582c = crypto["randomUUID"](),
        _0xb752b7 = {
          id: _0x37582c,
          kind: "slider-connector",
          srcEntityId: _0x5b4813["id"],
          dstEntityId: _0x1431ee["id"],
          srcAnchor: {
            end: _0x9717f7["end"],
            slotKey: _0x3a0caa["sourceSlot"]["key"],
            localPoint: _0x3a0caa["localPoint"],
            localAxis: [0x0, 0x0, _0x9717f7["end"] ? 0x1 : -0x1],
          },
          dstAnchor: {
            slotKey: _0x3a0caa["targetSlot"]["key"],
            faceKey: String(_0x3a0caa["targetSlot"]["faceIndex"]),
            localPoint: _0x3a0caa["targetSlot"]["localPoint"],
            localNormal: _0x3a0caa["targetSlot"]["localAxis"],
          },
          catalog: {
            vendor: _0x4bfa44["vendor"],
            abstractId: _0x4bfa44["abstractId"],
            sku: _0x4bfa44["sku"],
            sourceHash: _0x4bfa44["sourceHash"],
          },
          placement: { code: "SLIDER", localMatrix: _0x3a0caa["localMatrix"] },
          connectorEntityIds: [],
          hardware: [],
          specification: {
            policy: "reference-placement-v1",
            series: _0x9717f7["series"],
            stationMm: _0x3a0caa["station"],
            visualAssumptions: _0x4bfa44["visualAssumptions"],
          },
          machining: [],
        },
        _0x2a9cf2 = new _0xecbbb3["Matrix4"]()
          ["compose"](
            q(_0x5b4813["position"]),
            ye(_0x5b4813),
            new _0xecbbb3["Vector3"](0x1, 0x1, 0x1),
          )
          ["multiply"](
            new _0xecbbb3["Matrix4"]()["makeTranslation"](
              _0x3a0caa["localPoint"][0x0],
              _0x3a0caa["localPoint"][0x1],
              _0x9717f7["end"] ? _0x5b4813["length"] : 0x0,
            ),
          )
          ["multiply"](new _0xecbbb3["Matrix4"]()["fromArray"](_0x3a0caa["localMatrix"])),
        _0x3b16b4 = new _0xecbbb3["Vector3"](),
        _0x4648a8 = new _0xecbbb3["Quaternion"](),
        _0x55811b = new _0xecbbb3["Vector3"]();
      _0x2a9cf2["decompose"](_0x3b16b4, _0x4648a8, _0x55811b);
      let _0x30ba7d = _0x33ad58("component", {
        name: _0x4bfa44["name"],
        componentId: _0x4bfa44["id"],
        position: _0x3b16b4["toArray"](),
        quaternion: _0x4648a8["toArray"](),
        connectionId: _0x37582c,
        connectionRole: "slider-kit",
      });
      (_0xb752b7["connectorEntityIds"]["push"](_0x30ba7d["id"]),
        _0x220c25["push"](_0xb752b7),
        _0x553d1e["push"](_0x30ba7d));
    }
  }
  let _0x2a8197 = {
    ..._0x1efc72,
    entities: [..._0x1efc72["entities"], ..._0x553d1e],
    connections: [..._0x1efc72["connections"], ..._0x220c25],
    definitions: { ..._0x1efc72["definitions"], ..._0x435273 },
  };
  for (let _0x474012 of _0x220c25) {
    let _0x3d61eb = Ve(_0x2a8197, _0x474012, _0x113a45["connectionRecipes"]);
    if (_0x3d61eb["state"] !== "valid") throw Error("滑块预检失败：" + _0x3d61eb["reason"]);
  }
  if (!_0x1675d2()) throw Error("滑块安装会话已关闭，未提交");
  if (_0x29bc79["_state"] !== _0x113a45["doc"]["state"]) throw Error("模型在安装期间发生变化");
  return (
    _0x113a45["doc"]["transact"]("批量安装滑块连接件", (_0x6d6c17) => {
      (Object["assign"](_0x6d6c17["definitions"], _0x435273),
        _0x6d6c17["entities"]["push"](..._0x553d1e),
        _0x6d6c17["connections"]["push"](..._0x220c25));
    }),
    { installed: _0x220c25["length"], skipped: _0x29bc79["skipped"] }
  );
}
import * as _0x4a3314 from "three";
var j = (_0x456a00) => new _0x4a3314["Vector3"](..._0x456a00),
  oe = (_0x4ef9b0) => new _0x4a3314["Quaternion"](..._0x4ef9b0["quaternion"]),
  an = (_0x2ae53a, _0x3d6a8b) =>
    j(_0x3d6a8b)["applyQuaternion"](oe(_0x2ae53a))["add"](j(_0x2ae53a["position"])),
  Re = (_0x558bba, _0x1a1c92, _0x27b978 = 0.05) => Math["abs"](_0x558bba - _0x1a1c92) <= _0x27b978,
  Ee = (_0x4b53d2) => ({ state: "invalid", reason: _0x4b53d2 }),
  cn = (_0x24dc82, _0x4a94cc) => {
    if (_0x24dc82?.["kind"] !== "profile") return null;
    let _0x2414ee = _0x4a94cc?.["profiles"]?.[_0x24dc82?.["abstractId"]]?.["profileGroup"];
    if (_0x2414ee === "T20M") return "2020";
    if (_0x2414ee === "T30M") return "3030";
    if (_0x2414ee === "T40M") return "4040";
    let _0x478f91 = _0x24dc82["bounds"]?.["size"]
        ?.["slice"](0x0, 0x2)
        ?.["sort"]((_0x81b6d2, _0x2ca723) => _0x81b6d2 - _0x2ca723),
      _0x3058f2 = String(_0x24dc82["abstractId"] || "");
    for (let _0x2fc9b9 of [0x14, 0x1e, 0x28])
      if (
        new RegExp(
          "^PROF" +
            _0x2fc9b9 +
            "-|\x5cb" +
            _0x2fc9b9 +
            "(?:" +
            _0x2fc9b9 +
            "|" +
            _0x2fc9b9 * 0x2 +
            "|" +
            _0x2fc9b9 * 0x3 +
            "|" +
            _0x2fc9b9 * 0x4 +
            ")\x5cb",
          "i",
        )["test"](_0x3058f2) &&
        _0x478f91 &&
        Re(_0x478f91[0x0], _0x2fc9b9, 0.15) &&
        [0x1, 0x2, 0x3, 0x4]["some"]((_0x30711b) => Re(_0x478f91[0x1], _0x2fc9b9 * _0x30711b, 0.2))
      )
        return "" + _0x2fc9b9 + _0x2fc9b9;
    return null;
  },
  Xn = (_0x39a31a) =>
    Object["keys"](_0x4175b0)["find"](
      (_0x1304c7) => _0x4175b0[_0x1304c7]["profileSeries"] === _0x39a31a,
    ),
  lt = (_0x23dff8, _0x4eefde, _0x227596, _0x4fd236) =>
    _0x23dff8 + "|" + _0x4eefde["key"] + "|" + _0x227596["key"] + "|" + _0x4fd236,
  dt = (_0x2315e3, _0x1f143f, _0x53fbb6, _0x447df, _0x33ef6b, _0x5544ac) =>
    "inner|" +
    _0x2315e3 +
    "|" +
    _0x1f143f +
    "|" +
    _0x53fbb6["key"] +
    "|" +
    _0x447df["key"] +
    "|" +
    _0x33ef6b +
    "|" +
    Math["round"](_0x5544ac * 0x64) / 0x64,
  bn = (_0x2b619a, _0x536083) => {
    let _0x95ac06 = new _0x4a3314["Matrix4"]()
        ["compose"](
          j(_0x2b619a["position"]),
          oe(_0x2b619a),
          new _0x4a3314["Vector3"](0x1, 0x1, 0x1),
        )
        ["multiply"](
          new _0x4a3314["Matrix4"]()["makeTranslation"](
            _0x536083["localPoint"][0x0],
            _0x536083["localPoint"][0x1],
            (_0x536083["end"] ? _0x2b619a["length"] : 0x0) + _0x536083["localPoint"][0x2],
          ),
        )
        ["multiply"](new _0x4a3314["Matrix4"]()["fromArray"](_0x536083["localMatrix"])),
      _0x886c04 = new _0x4a3314["Vector3"](),
      _0x20ad72 = new _0x4a3314["Quaternion"](),
      _0x5192b0 = new _0x4a3314["Vector3"]();
    return (
      _0x95ac06["decompose"](_0x886c04, _0x20ad72, _0x5192b0),
      { position: _0x886c04["toArray"](), quaternion: _0x20ad72["toArray"]() }
    );
  },
  ln = (_0x598f98) =>
    new _0x4a3314["Matrix4"]()["compose"](
      j(_0x598f98["position"]),
      oe(_0x598f98),
      new _0x4a3314["Vector3"](...(_0x598f98["scale"] || [0x1, 0x1, 0x1])),
    );
function ut(_0xfbbdb3, _0x590ded) {
  let _0x61cca2 = _0xfbbdb3["definitions"][_0x590ded["componentId"]],
    _0x1acb2f,
    _0x361cf4;
  if (_0x61cca2?.["kind"] === "profile")
    ((_0x1acb2f = [_0x61cca2["bounds"]["min"][0x0], _0x61cca2["bounds"]["min"][0x1], 0x0]),
      (_0x361cf4 = [
        _0x61cca2["bounds"]["max"][0x0],
        _0x61cca2["bounds"]["max"][0x1],
        _0x590ded["length"],
      ]));
  else {
    if (_0x61cca2?.["bounds"])
      ((_0x1acb2f = _0x61cca2["bounds"]["min"]), (_0x361cf4 = _0x61cca2["bounds"]["max"]));
    else {
      if (_0x590ded["type"] === "panel" && _0x590ded["size"]?.["length"] === 0x3)
        ((_0x1acb2f = [0x0, 0x0, 0x0]), (_0x361cf4 = _0x590ded["size"]));
      else {
        if (_0x590ded["type"] === "face" && _0x590ded["polygon"]?.["length"])
          ((_0x1acb2f = [
            Math["min"](..._0x590ded["polygon"]["map"]((_0x5486e4) => _0x5486e4[0x0])),
            Math["min"](..._0x590ded["polygon"]["map"]((_0xdc1919) => _0xdc1919[0x1])),
            0x0,
          ]),
            (_0x361cf4 = [
              Math["max"](..._0x590ded["polygon"]["map"]((_0x4fead0) => _0x4fead0[0x0])),
              Math["max"](..._0x590ded["polygon"]["map"]((_0x56bb22) => _0x56bb22[0x1])),
              _0x590ded["depth"],
            ]));
        else return null;
      }
    }
  }
  return new _0x4a3314["Box3"](j(_0x1acb2f), j(_0x361cf4))["applyMatrix4"](ln(_0x590ded));
}
function Un(_0x58fc0c, _0x85b929) {
  let _0x28e0fa = _0x4175b0[_0x58fc0c],
    _0x3af5b9 = _0x28e0fa["widthMm"] / 0x2,
    _0x59287b = _0x28e0fa["armMm"],
    _0x2da813 = _0x28e0fa["baseThicknessMm"],
    _0x50e7fd = _0x28e0fa["sideThicknessMm"],
    _0x1b9842 = _0x28e0fa["threadMm"] / 0x2,
    _0x3bd8fb = _0x1b9842 * 1.7,
    _0x394779 = _0x28e0fa["displayWasherOuterMm"] / 0x2,
    _0x4655a6 = _0x2da813 + 1.5 + _0x28e0fa["threadMm"] * 0.65,
    _0x34d67b = _0x2da813 + 1.5 - _0x28e0fa["boltLengthMm"];
  return [
    [
      [-_0x3af5b9, 0x0, 0x0],
      [_0x3af5b9, _0x59287b, _0x2da813],
    ],
    [
      [-_0x3af5b9, 0x0, 0x0],
      [_0x3af5b9, _0x2da813, _0x59287b],
    ],
    [
      [-_0x3af5b9, _0x2da813, _0x2da813],
      [-_0x3af5b9 + _0x50e7fd, _0x59287b, _0x59287b],
    ],
    [
      [_0x3af5b9 - _0x50e7fd, _0x2da813, _0x2da813],
      [_0x3af5b9, _0x59287b, _0x59287b],
    ],
    [
      [-_0x3bd8fb, _0x59287b / 0x2 - _0x3bd8fb, _0x34d67b],
      [_0x3bd8fb, _0x59287b / 0x2 + _0x3bd8fb, _0x4655a6],
    ],
    [
      [-_0x3bd8fb, _0x34d67b, _0x59287b / 0x2 - _0x3bd8fb],
      [_0x3bd8fb, _0x4655a6, _0x59287b / 0x2 + _0x3bd8fb],
    ],
    [
      [-(_0x28e0fa["threadMm"] + 0x5) / 0x2, _0x59287b / 0x2 - 0x4, -4.5],
      [(_0x28e0fa["threadMm"] + 0x5) / 0x2, _0x59287b / 0x2 + 0x4, -1.5],
    ],
    [
      [-(_0x28e0fa["threadMm"] + 0x5) / 0x2, -4.5, _0x59287b / 0x2 - 0x4],
      [(_0x28e0fa["threadMm"] + 0x5) / 0x2, -1.5, _0x59287b / 0x2 + 0x4],
    ],
    [
      [-_0x394779, _0x59287b / 0x2 - _0x394779, _0x2da813],
      [_0x394779, _0x59287b / 0x2 + _0x394779, _0x2da813 + 1.5],
    ],
    [
      [-_0x394779, _0x2da813, _0x59287b / 0x2 - _0x394779],
      [_0x394779, _0x2da813 + 1.5, _0x59287b / 0x2 + _0x394779],
    ],
  ]["map"](([_0x3066c9, _0x56bd12]) =>
    new _0x4a3314["Box3"](j(_0x3066c9), j(_0x56bd12))["applyMatrix4"](_0x85b929),
  );
}
var yn = (_0x10ed2d, _0x4ef0d6) => Un(_0x4ef0d6["code"], ln(bn(_0x10ed2d, _0x4ef0d6))),
  rn = (_0x2d588a, _0x3495f2) =>
    [0x0, 0x1, 0x2]["every"](
      (_0x2e05f8) =>
        Math["min"](
          _0x2d588a["max"]["getComponent"](_0x2e05f8),
          _0x3495f2["max"]["getComponent"](_0x2e05f8),
        ) -
          Math["max"](
            _0x2d588a["min"]["getComponent"](_0x2e05f8),
            _0x3495f2["min"]["getComponent"](_0x2e05f8),
          ) >
        0.05,
    ),
  Wn = new WeakMap();
function ft(_0x3e2dcb, _0x39c4b4) {
  if (
    _0x3e2dcb?.["meshData"]?.["format"] !== "alu-display-mesh" ||
    !Array["isArray"](_0x3e2dcb["meshData"]["parts"]) ||
    !_0x3e2dcb["meshData"]["parts"]["length"]
  )
    return null;
  let _0x592bc7 = ln(_0x39c4b4),
    _0xf7e1e3 = [];
  for (let _0x55c905 of _0x3e2dcb["meshData"]["parts"]) {
    let _0x45dd48 = _0x55c905["positions"];
    if (!Array["isArray"](_0x45dd48) || !_0x45dd48["length"] || _0x45dd48["length"] % 0x3)
      return null;
    let _0x179fc7 = Object["isFrozen"](_0x45dd48) ? Wn["get"](_0x45dd48) : null;
    if (!_0x179fc7) {
      let _0x2a40a3 = [0x1 / 0x0, 0x1 / 0x0, 0x1 / 0x0],
        _0x430edc = [-0x1 / 0x0, -0x1 / 0x0, -0x1 / 0x0];
      for (let _0x34e443 = 0x0; _0x34e443 < _0x45dd48["length"]; _0x34e443++) {
        let _0x1b2122 = _0x45dd48[_0x34e443],
          _0x3a33cf = _0x34e443 % 0x3;
        if (!Number["isFinite"](_0x1b2122)) return null;
        ((_0x2a40a3[_0x3a33cf] = Math["min"](_0x2a40a3[_0x3a33cf], _0x1b2122)),
          (_0x430edc[_0x3a33cf] = Math["max"](_0x430edc[_0x3a33cf], _0x1b2122)));
      }
      ((_0x179fc7 = new _0x4a3314["Box3"](j(_0x2a40a3), j(_0x430edc))),
        Object["isFrozen"](_0x45dd48) && Wn["set"](_0x45dd48, _0x179fc7));
    }
    _0xf7e1e3["push"](_0x179fc7["clone"]()["applyMatrix4"](_0x592bc7));
  }
  return _0xf7e1e3;
}
function En(_0x27873f, _0x34c40f, _0x1ec32b, _0x5bec70, _0x5d951b = [], _0x3c4fee = new Set()) {
  let _0x32d640 = yn(_0x34c40f, _0x5bec70);
  for (let _0x284fcd of _0x27873f["entities"]) {
    if (
      _0x284fcd["id"] === _0x34c40f["id"] ||
      _0x284fcd["id"] === _0x1ec32b["id"] ||
      _0x3c4fee["has"](_0x284fcd["id"])
    )
      continue;
    let _0x447b8e = _0x27873f["definitions"][_0x284fcd["componentId"]],
      _0x55fe6d = _0x447b8e?.["cornerBracketProductCode"]
        ? Un(_0x447b8e["cornerBracketProductCode"], ln(_0x284fcd))
        : ut(_0x27873f, _0x284fcd);
    if (!_0x55fe6d) {
      if (
        _0x284fcd["type"] === "component" ||
        _0x284fcd["type"] === "panel" ||
        _0x284fcd["type"] === "face"
      )
        return (
          "第三实体\x20" +
          (_0x284fcd["partNumber"] || _0x284fcd["name"] || _0x284fcd["id"]) +
          "\x20缺少可核验边界"
        );
      continue;
    }
    if (_0x447b8e?.["localFloorSku"] && !Array["isArray"](_0x55fe6d)) {
      if (!_0x32d640["some"]((_0x1b7f38) => rn(_0x1b7f38, _0x55fe6d))) continue;
      let _0x1b95e7 = ft(_0x447b8e, _0x284fcd);
      if (
        _0x1b95e7 &&
        !_0x32d640["some"]((_0x513fff) =>
          _0x1b95e7["some"]((_0x2f7d70) => rn(_0x513fff, _0x2f7d70)),
        )
      )
        continue;
    }
    if (
      _0x32d640["some"]((_0x2033b3) =>
        (Array["isArray"](_0x55fe6d) ? _0x55fe6d : [_0x55fe6d])["some"]((_0x21334d) =>
          rn(_0x2033b3, _0x21334d),
        ),
      )
    )
      return (
        (_0x447b8e?.["cornerBracketProductCode"] ? "已有角码" : "第三实体") +
        "\x20" +
        (_0x284fcd["partNumber"] || _0x284fcd["name"] || _0x284fcd["id"]) +
        "\x20与角码占位相交"
      );
  }
  return _0x5d951b["some"]((_0x3e12c0) =>
    _0x32d640["some"]((_0x24411c) =>
      _0x3e12c0["boxes"]["some"]((_0x13c91a) => rn(_0x24411c, _0x13c91a)),
    ),
  )
    ? "拟安装的另一套角码与此侧位相交"
    : "";
}
function gn(_0x5f3769, _0x492477, _0x3ea9ea, _0x21592f, _0x2ad5e6) {
  if (!_0x3ea9ea || !_0x21592f || ![0x0, 0x1]["includes"](_0x2ad5e6))
    return { rows: [], reason: "角码连接型材或端面缺失" };
  let _0x3bffe9 = _0x5f3769["definitions"][_0x3ea9ea["componentId"]],
    _0x3f5f70 = _0x5f3769["definitions"][_0x21592f["componentId"]],
    _0x119906 = cn(_0x3bffe9, _0x492477),
    _0x4b4880 = Xn(_0x119906),
    _0x4b63f2 = _0x4175b0[_0x4b4880];
  if (_0x3ea9ea["hidden"] || _0x21592f["hidden"] || _0x3ea9ea["locked"] || _0x21592f["locked"])
    return { rows: [], reason: "型材被隐藏或锁定" };
  if (
    [_0x3ea9ea, _0x21592f]["some"]((_0x4e61f3) =>
      _0x4e61f3["scale"]?.["some"](
        (_0x19c989) => !Number["isFinite"](_0x19c989) || Math["abs"](_0x19c989 - 0x1) > 0.000001,
      ),
    )
  )
    return { rows: [], reason: "型材存在非单位缩放，无法核验角码槽位" };
  if (!_0x119906 || cn(_0x3f5f70, _0x492477) !== _0x119906 || !_0x4b63f2)
    return { rows: [], reason: "两根型材不是同系列（20\x20/\x2030\x20/\x2040\x20系列）" };
  if (
    !Number["isFinite"](_0x3ea9ea["length"]) ||
    !Number["isFinite"](_0x21592f["length"]) ||
    _0x3ea9ea["length"] < _0x4b63f2["armMm"] - 0.05
  )
    return { rows: [], reason: "型材有限长度不足以容纳角码双臂" };
  let _0x251e49 = _0x492477?.["profiles"]?.[_0x3bffe9["abstractId"]],
    _0x55c209 = _0x492477?.["profiles"]?.[_0x3f5f70["abstractId"]];
  if (!_0x251e49?.["slots"]?.["length"] || !_0x55c209?.["slots"]?.["length"])
    return { rows: [], reason: "型材缺少可核验的真实目录槽" };
  let _0x1fd644 = _0xc81672(_0x3ea9ea, _0x3bffe9, _0x21592f, _0x3f5f70, _0x2ad5e6, 0x5);
  if (_0x1fd644?.["state"] !== "valid" || _0x1fd644["gap"] > 0.001)
    return { rows: [], reason: _0x1fd644?.["reason"] || "型材端面未贴合目标槽面" };
  let _0x172f89 = j([0x0, 0x0, 0x1])["applyQuaternion"](oe(_0x3ea9ea)),
    _0x235c64 = j([0x0, 0x0, 0x1])["applyQuaternion"](oe(_0x21592f)),
    _0x203bb0 = _0x172f89["clone"]()["multiplyScalar"](_0x2ad5e6 ? 0x1 : -0x1),
    _0x26d103 = _0x203bb0["clone"]()["negate"]();
  if (Math["abs"](_0x172f89["dot"](_0x235c64)) > 0.001)
    return { rows: [], reason: "型材长轴不是正交内直角" };
  let _0x5de3e9 = [];
  for (let _0x33ed13 of _0x251e49["slots"]["filter"](
    (_0x5ce665) => _0x5ce665["connectable"] && _0x5ce665["profileAttachable"],
  )) {
    let _0x5b0682 = j(_0x33ed13["localAxis"])["applyQuaternion"](oe(_0x3ea9ea))["normalize"]();
    if (
      Math["abs"](_0x5b0682["dot"](_0x235c64)) < 0.9999 ||
      Math["abs"](_0x5b0682["dot"](_0x26d103)) > 0.001
    )
      continue;
    let _0x3ecbf3 = _0x26d103["clone"]()["cross"](_0x5b0682)["normalize"](),
      _0x545637 = an(_0x3ea9ea, [
        _0x33ed13["localPoint"][0x0],
        _0x33ed13["localPoint"][0x1],
        _0x2ad5e6 ? _0x3ea9ea["length"] : 0x0,
      ]);
    for (let _0x2b9113 of _0x55c209["slots"]["filter"](
      (_0x5020fb) => _0x5020fb["connectable"] && _0x5020fb["profileAttachable"],
    )) {
      if (
        j(_0x2b9113["localAxis"])
          ["applyQuaternion"](oe(_0x21592f))
          ["normalize"]()
          ["dot"](_0x26d103) < 0.9999
      )
        continue;
      let _0x183516 = an(_0x21592f, _0x2b9113["localPoint"]),
        _0x1bf0ab = _0x545637["clone"]()["sub"](_0x183516)["dot"](_0x235c64);
      if (
        _0x545637["clone"]()
          ["sub"](_0x183516)
          ["addScaledVector"](_0x235c64, -_0x1bf0ab)
          ["length"]() > 0.05
      )
        continue;
      let _0x134dcd = _0x1bf0ab + _0x5b0682["dot"](_0x235c64) * _0x4b63f2["armMm"];
      if (
        Math["min"](_0x1bf0ab, _0x134dcd) < -0.05 ||
        Math["max"](_0x1bf0ab, _0x134dcd) > _0x21592f["length"] + 0.05
      )
        continue;
      let _0x129e3 = new _0x4a3314["Matrix4"]()["makeBasis"](_0x3ecbf3, _0x26d103, _0x5b0682),
        _0x40fc79 = oe(_0x3ea9ea)
          ["invert"]()
          ["multiply"](new _0x4a3314["Quaternion"]()["setFromRotationMatrix"](_0x129e3)),
        _0x52814d = new _0x4a3314["Matrix4"]()
          ["makeRotationFromQuaternion"](_0x40fc79)
          ["toArray"](),
        _0x45b55e = [_0x33ed13["localPoint"][0x0], _0x33ed13["localPoint"][0x1], 0x0];
      _0x5de3e9["push"]({
        key: lt(_0x2ad5e6, _0x33ed13, _0x2b9113, _0x4b4880),
        side: "outer",
        code: _0x4b4880,
        series: _0x119906,
        end: _0x2ad5e6,
        sourceSlot: _0x33ed13,
        targetSlot: _0x2b9113,
        localPoint: _0x45b55e,
        localMatrix: _0x52814d,
        origin: _0x545637["toArray"](),
        stationMm: _0x1bf0ab,
        sourceScrewWorld: _0x545637["clone"]()
          ["addScaledVector"](_0x26d103, _0x4b63f2["armMm"] / 0x2)
          ["toArray"](),
        targetScrewWorld: _0x545637["clone"]()
          ["addScaledVector"](_0x5b0682, _0x4b63f2["armMm"] / 0x2)
          ["toArray"](),
      });
    }
  }
  return {
    rows: _0x5de3e9,
    reason: _0x5de3e9["length"] ? "" : "真实槽线、内侧朝向或有限臂长不匹配",
  };
}
function xn(_0x840302, _0x1a6636, _0x595919, _0x9758e2) {
  let _0x4bfe37 = _0x840302["definitions"][_0x595919?.["componentId"]],
    _0x2ca196 = _0x840302["definitions"][_0x9758e2?.["componentId"]],
    _0x523c5e = cn(_0x4bfe37, _0x1a6636),
    _0x33eefa = Xn(_0x523c5e),
    _0x38135f = _0x4175b0[_0x33eefa];
  if (
    !_0x595919 ||
    !_0x9758e2 ||
    _0x595919["id"] === _0x9758e2["id"] ||
    !_0x523c5e ||
    cn(_0x2ca196, _0x1a6636) !== _0x523c5e ||
    !_0x38135f ||
    _0x595919["hidden"] ||
    _0x9758e2["hidden"] ||
    _0x595919["locked"] ||
    _0x9758e2["locked"] ||
    [_0x595919, _0x9758e2]["some"]((_0x384784) =>
      _0x384784["scale"]?.["some"]((_0x42b1a9) => !Re(_0x42b1a9, 0x1, 0.000001)),
    )
  )
    return { rows: [], reason: "两根型材的系列、可见状态或缩放不适配内角" };
  let _0x4ae479 = _0x1a6636?.["profiles"]?.[_0x4bfe37["abstractId"]],
    _0x2976f0 = _0x1a6636?.["profiles"]?.[_0x2ca196["abstractId"]];
  if (!_0x4ae479?.["slots"]?.["length"] || !_0x2976f0?.["slots"]?.["length"])
    return { rows: [], reason: "内角两侧缺少可安装的真实槽" };
  let _0x3606ad = j([0x0, 0x0, 0x1])["applyQuaternion"](oe(_0x595919)),
    _0x2dabda = j([0x0, 0x0, 0x1])["applyQuaternion"](oe(_0x9758e2));
  if (Math["abs"](_0x3606ad["dot"](_0x2dabda)) > 0.001)
    return { rows: [], reason: "两根型材长轴不是正交" };
  let _0x3f161b = [],
    _0x1a9d03 = _0x840302["entities"]["filter"](
      (_0x2b8824) =>
        _0x2b8824["id"] !== _0x595919["id"] &&
        _0x2b8824["id"] !== _0x9758e2["id"] &&
        _0x840302["definitions"][_0x2b8824["componentId"]]?.["kind"] === "profile" &&
        !_0x2b8824["hidden"] &&
        !_0x2b8824["locked"],
    );
  for (let _0x580e81 of _0x1a9d03) {
    let _0x323b34 = _0x840302["definitions"][_0x580e81["componentId"]],
      _0xcbb6ad = j([0x0, 0x0, 0x1])["applyQuaternion"](oe(_0x580e81));
    if (!(
      Math["abs"](_0xcbb6ad["dot"](_0x3606ad)) > 0.001 ||
      Math["abs"](_0xcbb6ad["dot"](_0x2dabda)) > 0.001
    )) {
      for (let _0x6296f5 of [0x0, 0x1])
        for (let _0x447063 of [0x0, 0x1]) {
          let _0x245c44 = _0xc81672(_0x595919, _0x4bfe37, _0x580e81, _0x323b34, _0x6296f5, 0x5),
            _0x517c40 = _0xc81672(_0x9758e2, _0x2ca196, _0x580e81, _0x323b34, _0x447063, 0x5);
          if (!(
            _0x245c44?.["state"] !== "valid" ||
            _0x245c44["gap"] > 0.001 ||
            _0x517c40?.["state"] !== "valid" ||
            _0x517c40["gap"] > 0.001
          ))
            for (let _0x2693b1 of _0x4ae479["slots"]["filter"](
              (_0x376126) => _0x376126["connectable"] && _0x376126["profileAttachable"],
            )) {
              let _0x3ce53 = j(_0x2693b1["localAxis"])
                ["applyQuaternion"](oe(_0x595919))
                ["normalize"]();
              if (Math["abs"](_0x3ce53["dot"](_0x2dabda)) < 0.9999) continue;
              let _0x2ea441 = an(_0x595919, [
                _0x2693b1["localPoint"][0x0],
                _0x2693b1["localPoint"][0x1],
                0x0,
              ]);
              for (let _0x239a11 of _0x2976f0["slots"]["filter"](
                (_0xeb8fc) => _0xeb8fc["connectable"] && _0xeb8fc["profileAttachable"],
              )) {
                let _0x37580a = j(_0x239a11["localAxis"])
                  ["applyQuaternion"](oe(_0x9758e2))
                  ["normalize"]();
                if (
                  Math["abs"](_0x37580a["dot"](_0x3606ad)) < 0.9999 ||
                  Math["abs"](_0x37580a["dot"](_0x3ce53)) > 0.001
                )
                  continue;
                let _0x20a460 = an(_0x9758e2, [
                    _0x239a11["localPoint"][0x0],
                    _0x239a11["localPoint"][0x1],
                    0x0,
                  ]),
                  _0x15c3ce = _0x20a460["clone"]()["sub"](_0x2ea441)["dot"](_0x3606ad),
                  _0x294edf = _0x2ea441["clone"]()["sub"](_0x20a460)["dot"](_0x2dabda),
                  _0x29d65e = _0x2ea441["clone"]()["addScaledVector"](_0x3606ad, _0x15c3ce),
                  _0x11997e = _0x20a460["clone"]()["addScaledVector"](_0x2dabda, _0x294edf);
                if (_0x29d65e["distanceTo"](_0x11997e) > 0.05) continue;
                let _0x141e36 = _0x15c3ce + _0x37580a["dot"](_0x3606ad) * _0x38135f["armMm"],
                  _0x335ce9 = _0x294edf + _0x3ce53["dot"](_0x2dabda) * _0x38135f["armMm"];
                if (
                  Math["min"](_0x15c3ce, _0x141e36) < -0.05 ||
                  Math["max"](_0x15c3ce, _0x141e36) > _0x595919["length"] + 0.05 ||
                  Math["min"](_0x294edf, _0x335ce9) < -0.05 ||
                  Math["max"](_0x294edf, _0x335ce9) > _0x9758e2["length"] + 0.05
                )
                  continue;
                let _0x4d171c = _0x29d65e["clone"]()["add"](_0x11997e)["multiplyScalar"](0.5),
                  _0x1447a2 = _0x37580a["clone"]()["cross"](_0x3ce53)["normalize"](),
                  _0x2901b2 = new _0x4a3314["Matrix4"]()["makeBasis"](
                    _0x1447a2,
                    _0x37580a,
                    _0x3ce53,
                  ),
                  _0xffe9a5 = oe(_0x595919)
                    ["invert"]()
                    ["multiply"](new _0x4a3314["Quaternion"]()["setFromRotationMatrix"](_0x2901b2)),
                  _0x5e7440 = new _0x4a3314["Matrix4"]()
                    ["makeRotationFromQuaternion"](_0xffe9a5)
                    ["toArray"](),
                  _0x63be37 = [
                    _0x2693b1["localPoint"][0x0],
                    _0x2693b1["localPoint"][0x1],
                    _0x15c3ce - (_0x6296f5 ? _0x595919["length"] : 0x0),
                  ];
                _0x3f161b["push"]({
                  key: dt(_0x6296f5, _0x447063, _0x2693b1, _0x239a11, _0x33eefa, _0x15c3ce),
                  side: "inner",
                  postId: _0x580e81["id"],
                  code: _0x33eefa,
                  series: _0x523c5e,
                  end: _0x6296f5,
                  targetEnd: _0x447063,
                  sourceSlot: _0x2693b1,
                  targetSlot: _0x239a11,
                  localPoint: _0x63be37,
                  localMatrix: _0x5e7440,
                  origin: _0x4d171c["toArray"](),
                  stationMm: _0x294edf,
                  sourceScrewWorld: _0x4d171c["clone"]()
                    ["addScaledVector"](_0x37580a, _0x38135f["armMm"] / 0x2)
                    ["toArray"](),
                  targetScrewWorld: _0x4d171c["clone"]()
                    ["addScaledVector"](_0x3ce53, _0x38135f["armMm"] / 0x2)
                    ["toArray"](),
                });
              }
            }
        }
    }
  }
  return {
    rows: _0x3f161b,
    reason: _0x3f161b["length"] ? "" : "未找到共同立柱节点、相交槽线或足够的内角臂长",
  };
}
function De(_0xee17bb, _0x3241e4, _0xf52f93) {
  let _0x295866 = _0xee17bb["entities"]["find"](
      (_0x55a750) => _0x55a750["id"] === _0x3241e4?.["srcEntityId"],
    ),
    _0x5df1a6 = _0xee17bb["entities"]["find"](
      (_0x1d2996) => _0x1d2996["id"] === _0x3241e4?.["dstEntityId"],
    ),
    _0x1a8b0b = _0xee17bb["entities"]["find"](
      (_0x42bad7) => _0x42bad7["id"] === _0x3241e4?.["connectorEntityIds"]?.[0x0],
    );
  if (!_0x295866 || !_0x5df1a6 || !_0x1a8b0b || _0x3241e4["connectorEntityIds"]?.["length"] !== 0x1)
    return Ee("角码套装或型材缺失");
  let _0x176ebb = _0xee17bb["definitions"][_0x1a8b0b["componentId"]];
  try {
    _0x3f3cbc(_0x176ebb);
  } catch {
    return Ee("角码套装定义失配");
  }
  if (
    _0x3241e4["kind"] !== "corner-bracket" ||
    _0x3241e4["purpose"] !== "placement-reference" ||
    _0x3241e4["hardware"]?.["length"] !== 0x0 ||
    _0x3241e4["machining"]?.["length"] !== 0x0 ||
    _0x3241e4["specifiedHardware"]?.["length"] ||
    _0x1a8b0b["connectionId"] !== _0x3241e4["id"] ||
    _0x1a8b0b["connectionRole"] !== "corner-bracket-kit" ||
    _0x3241e4["specification"]?.["policy"] !== "reference-placement-v1" ||
    _0x3241e4["specification"]?.["code"] !== _0x176ebb["cornerBracketProductCode"] ||
    _0x3241e4["specification"]?.["series"] !== _0x176ebb["cornerBracketSpec"]["profileSeries"] ||
    _0x3241e4["catalog"]?.["vendor"] !== _0x176ebb["vendor"] ||
    _0x3241e4["catalog"]?.["sku"] !== _0x176ebb["sku"] ||
    _0x3241e4["catalog"]?.["abstractId"] !== _0x176ebb["abstractId"] ||
    _0x3241e4["catalog"]?.["sourceHash"] !== _0x176ebb["sourceHash"]
  )
    return Ee("角码记录或安装归属无效");
  let _0xc1f565 = _0x3241e4["specification"]?.["side"] || "outer",
    _0x33dac0 =
      _0xc1f565 === "inner"
        ? xn(_0xee17bb, _0xf52f93, _0x295866, _0x5df1a6)
        : gn(_0xee17bb, _0xf52f93, _0x295866, _0x5df1a6, _0x3241e4["srcAnchor"]?.["end"]),
    _0x4464bf = _0x33dac0["rows"]["find"](
      (_0x2bbb5d) =>
        _0x2bbb5d["key"] === _0x3241e4["specification"]?.["key"] &&
        (!_0x3241e4["postEntityId"] || _0x2bbb5d["postId"] === _0x3241e4["postEntityId"]),
    );
  if (
    !["outer", "inner"]["includes"](_0xc1f565) ||
    (_0xc1f565 === "inner" && !_0x3241e4["postEntityId"]) ||
    (_0xc1f565 === "outer" && _0x3241e4["postEntityId"])
  )
    return Ee("角码内外侧归属无效");
  if (
    !_0x4464bf ||
    _0x4464bf["sourceSlot"]["key"] !== _0x3241e4["srcAnchor"]?.["slotKey"] ||
    _0x4464bf["targetSlot"]["key"] !== _0x3241e4["dstAnchor"]?.["slotKey"] ||
    _0x4464bf["code"] !== _0x176ebb["cornerBracketProductCode"]
  )
    return Ee(_0x33dac0["reason"] || "角码槽位或几何条件失配");
  if (
    !Array["isArray"](_0x3241e4["srcAnchor"]?.["localPoint"]) ||
    _0x3241e4["srcAnchor"]["localPoint"]["length"] !== 0x3 ||
    _0x3241e4["srcAnchor"]["localPoint"]["some"](
      (_0x147a27, _0x426d02) => !Re(_0x147a27, _0x4464bf["localPoint"][_0x426d02], 0.0001),
    ) ||
    !Array["isArray"](_0x3241e4["placement"]?.["localMatrix"]) ||
    _0x3241e4["placement"]["localMatrix"]["length"] !== 0x10 ||
    _0x3241e4["placement"]["localMatrix"]["some"](
      (_0x8e0b64, _0x189974) => !Re(_0x8e0b64, _0x4464bf["localMatrix"][_0x189974], 0.0001),
    ) ||
    _0x3241e4["placement"]["code"] !== "CORNER_BRACKET" ||
    !Re(_0x3241e4["specification"]["stationMm"], _0x4464bf["stationMm"])
  )
    return Ee("角码锚点或局部姿态失配");
  let _0x17bb02 = bn(_0x295866, _0x4464bf);
  if (
    j(_0x1a8b0b["position"])["distanceTo"](j(_0x17bb02["position"])) > 0.05 ||
    0x1 -
      Math["abs"](oe(_0x1a8b0b)["dot"](new _0x4a3314["Quaternion"](..._0x17bb02["quaternion"]))) >
      0.00001
  )
    return Ee("角码套装姿态失配");
  let _0x43e75a = En(_0xee17bb, _0x295866, _0x5df1a6, _0x4464bf, [], new Set([_0x1a8b0b["id"]]));
  return _0x43e75a
    ? Ee(_0x43e75a)
    : _0xee17bb["connections"]["some"](
          (_0x29a456) =>
            _0x29a456["id"] !== _0x3241e4["id"] &&
            _0x29a456["kind"] === "corner-bracket" &&
            _0x29a456["srcEntityId"] === _0x295866["id"] &&
            _0x29a456["dstEntityId"] === _0x5df1a6["id"] &&
            _0x29a456["specification"]?.["key"] === _0x4464bf["key"],
        )
      ? Ee("同一侧位重复安装")
      : {
          state: "valid",
          reason:
            _0x4464bf["code"] === "4040A"
              ? "参考装配已定位；4040A\x20须实物核对欧槽\x208.2"
              : "参考装配已定位；以实际发货型材和配件为准",
        };
}
function Vt(_0x27d35f, _0x9910ab, _0x3df4bc, { includeInner: _0x4db00e = !0x0 } = {}) {
  let _0x1b2612 = new Set(_0x3df4bc),
    _0x11cfa4 = _0x9910ab["entities"]["filter"](
      (_0xf3269e) =>
        _0x1b2612["has"](_0xf3269e["id"]) &&
        !_0xf3269e["hidden"] &&
        !_0xf3269e["locked"] &&
        _0x9910ab["definitions"][_0xf3269e["componentId"]]?.["kind"] === "profile",
    ),
    _0x50052c = [],
    _0x475e53 = [],
    _0x28d50b = [],
    _0x75bbee = new Set(),
    _0x15af35 = new Set(),
    _0x6a0bd2 = [],
    _0x13b406 = [];
  if (_0x11cfa4["length"] < 0x2)
    return {
      kind: "corner-bracket",
      installable: _0x50052c,
      skipped: [{ reason: "请至少选择两根未锁定的可见型材" }],
      existing: _0x28d50b,
      removeRecordIds: _0x13b406,
      includeInner: _0x4db00e,
      _state: _0x9910ab,
    };
  let _0x3c1b86 = new Set(_0x11cfa4["map"]((_0x4e3130) => _0x4e3130["id"]));
  if (!_0x4db00e) {
    for (let _0x41a18 of _0x9910ab["connections"] || [])
      if (
        _0x41a18["kind"] === "corner-bracket" &&
        _0x41a18["specification"]?.["side"] === "inner" &&
        _0x3c1b86["has"](_0x41a18["srcEntityId"]) &&
        _0x3c1b86["has"](_0x41a18["dstEntityId"])
      ) {
        let _0x2bdc28 = _0x9910ab["entities"]["find"](
          (_0x46cea6) => _0x46cea6["id"] === _0x41a18["connectorEntityIds"]?.[0x0],
        );
        _0x41a18["connectorEntityIds"]?.["length"] === 0x1 &&
        _0x2bdc28?.["connectionId"] === _0x41a18["id"] &&
        _0x2bdc28["connectionRole"] === "corner-bracket-kit" &&
        !_0x2bdc28["locked"]
          ? _0x13b406["push"](_0x41a18["id"])
          : _0x475e53["push"]({
              srcId: _0x41a18["srcEntityId"],
              dstId: _0x41a18["dstEntityId"],
              reason: _0x2bdc28?.["locked"]
                ? "内角配件已锁定，未自动移除"
                : "内角配件归属不完整，未自动移除，请先核对",
            });
      }
  }
  for (let _0x198f88 of _0x11cfa4)
    for (let _0x3c8846 of _0x11cfa4)
      if (_0x198f88["id"] !== _0x3c8846["id"])
        for (let _0x46cf0f of [0x0, 0x1]) {
          let _0x43104b = gn(
            _0x9910ab,
            _0x27d35f["connectionRecipes"],
            _0x198f88,
            _0x3c8846,
            _0x46cf0f,
          );
          if (!_0x43104b["rows"]["length"]) {
            _0xc81672(
              _0x198f88,
              _0x9910ab["definitions"][_0x198f88["componentId"]],
              _0x3c8846,
              _0x9910ab["definitions"][_0x3c8846["componentId"]],
              _0x46cf0f,
              0x5,
            )?.["state"] === "valid" &&
              _0x475e53["push"]({
                srcId: _0x198f88["id"],
                dstId: _0x3c8846["id"],
                reason: _0x43104b["reason"],
              });
            continue;
          }
          for (let _0xa4736d of _0x43104b["rows"]) {
            let _0x1389b6 =
              [_0x198f88["id"], _0x3c8846["id"]]["sort"]()["join"]("|") +
              "|" +
              _0xa4736d["origin"]
                ["map"]((_0x5d51c3) => Math["round"](_0x5d51c3 * 0x14))
                ["join"](",") +
              "|" +
              _0xa4736d["code"];
            if (_0x15af35["has"](_0x1389b6)) continue;
            if (
              (_0x9910ab["connections"] || [])["find"](
                (_0x42392a) =>
                  _0x42392a["kind"] === "corner-bracket" &&
                  [_0x42392a["srcEntityId"], _0x42392a["dstEntityId"]]["sort"]()["join"]("|") ===
                    [_0x198f88["id"], _0x3c8846["id"]]["sort"]()["join"]("|") &&
                  _0x42392a["specification"]?.["code"] === _0xa4736d["code"] &&
                  _0x9910ab["entities"]
                    ["find"](
                      (_0x1c9584) => _0x1c9584["id"] === _0x42392a["connectorEntityIds"]?.[0x0],
                    )
                    ?.["position"]?.["every"]((_0x19729b, _0x2e8f84) =>
                      Re(_0x19729b, _0xa4736d["origin"][_0x2e8f84]),
                    ),
              )
            ) {
              _0x28d50b["push"]({
                srcId: _0x198f88["id"],
                dstId: _0x3c8846["id"],
                reason: "该物理角点已有角码",
              });
              continue;
            }
            let _0x28322e = (_0x9910ab["connections"] || [])["find"](
              (_0x4d3d8d) =>
                _0x4d3d8d["kind"] === "corner-bracket" &&
                _0x4d3d8d["srcEntityId"] === _0x198f88["id"] &&
                _0x4d3d8d["dstEntityId"] === _0x3c8846["id"] &&
                _0x4d3d8d["specification"]?.["key"] === _0xa4736d["key"],
            );
            if (_0x28322e) {
              (De(_0x9910ab, _0x28322e, _0x27d35f["connectionRecipes"])["state"] === "valid"
                ? _0x28d50b
                : _0x475e53)["push"]({
                srcId: _0x198f88["id"],
                dstId: _0x3c8846["id"],
                reason: "该侧位已有角码连接记录",
              });
              continue;
            }
            let _0x5bba10 = _0x198f88["id"] + "|" + _0x3c8846["id"] + "|" + _0xa4736d["key"];
            if (
              (_0x9910ab["connections"] || [])["some"](
                (_0x248a27) =>
                  _0x248a27["srcEntityId"] === _0x198f88["id"] &&
                  _0x248a27["srcAnchor"]?.["end"] === _0x46cf0f &&
                  _0x248a27["srcAnchor"]?.["slotKey"] === _0xa4736d["sourceSlot"]["key"],
              ) ||
              _0x75bbee["has"](_0x5bba10)
            ) {
              _0x475e53["push"]({
                srcId: _0x198f88["id"],
                dstId: _0x3c8846["id"],
                reason: "该源端槽位已被连接件占用",
              });
              continue;
            }
            let _0x190ebb = En(_0x9910ab, _0x198f88, _0x3c8846, _0xa4736d, _0x6a0bd2);
            if (_0x190ebb) {
              _0x475e53["push"]({
                srcId: _0x198f88["id"],
                dstId: _0x3c8846["id"],
                reason: _0x190ebb,
              });
              continue;
            }
            (_0x75bbee["add"](_0x5bba10),
              _0x15af35["add"](_0x1389b6),
              _0x6a0bd2["push"]({ boxes: yn(_0x198f88, _0xa4736d) }),
              _0x50052c["push"]({
                srcId: _0x198f88["id"],
                dstId: _0x3c8846["id"],
                end: _0x46cf0f,
                code: _0xa4736d["code"],
                key: _0xa4736d["key"],
                description:
                  (_0x198f88["partNumber"] || _0x198f88["name"] || _0x198f88["id"]) +
                  "\x20→\x20" +
                  (_0x3c8846["partNumber"] || _0x3c8846["name"] || _0x3c8846["id"]) +
                  "\x20·\x201\x20套\x20" +
                  _0xa4736d["code"] +
                  "\x20角码",
              }));
          }
        }
  if (_0x4db00e) {
    for (let _0x523d93 of _0x11cfa4)
      for (let _0x101f05 of _0x11cfa4) {
        if (_0x523d93["id"] === _0x101f05["id"]) continue;
        let _0x2ab4aa = xn(_0x9910ab, _0x27d35f["connectionRecipes"], _0x523d93, _0x101f05);
        for (let _0x719164 of _0x2ab4aa["rows"]) {
          let _0x403299 =
            [_0x523d93["id"], _0x101f05["id"]]["sort"]()["join"]("|") +
            "|" +
            _0x719164["origin"]
              ["map"]((_0x238fc6) => Math["round"](_0x238fc6 * 0x14))
              ["join"](",") +
            "|" +
            _0x719164["code"];
          if (_0x15af35["has"](_0x403299)) continue;
          let _0x52d60b = (_0x9910ab["connections"] || [])["find"](
            (_0x470041) =>
              _0x470041["kind"] === "corner-bracket" &&
              _0x470041["srcEntityId"] === _0x523d93["id"] &&
              _0x470041["dstEntityId"] === _0x101f05["id"] &&
              _0x470041["specification"]?.["key"] === _0x719164["key"] &&
              _0x470041["postEntityId"] === _0x719164["postId"],
          );
          if (_0x52d60b) {
            ((De(_0x9910ab, _0x52d60b, _0x27d35f["connectionRecipes"])["state"] === "valid"
              ? _0x28d50b
              : _0x475e53)["push"]({
              srcId: _0x523d93["id"],
              dstId: _0x101f05["id"],
              reason: "该内侧位已有角码连接记录",
            }),
              _0x15af35["add"](_0x403299));
            continue;
          }
          let _0x321015 = En(_0x9910ab, _0x523d93, _0x101f05, _0x719164, _0x6a0bd2);
          if (_0x321015) {
            _0x475e53["push"]({
              srcId: _0x523d93["id"],
              dstId: _0x101f05["id"],
              reason: _0x321015,
            });
            continue;
          }
          (_0x15af35["add"](_0x403299),
            _0x6a0bd2["push"]({ boxes: yn(_0x523d93, _0x719164) }),
            _0x50052c["push"]({
              srcId: _0x523d93["id"],
              dstId: _0x101f05["id"],
              postId: _0x719164["postId"],
              side: "inner",
              end: _0x719164["end"],
              code: _0x719164["code"],
              key: _0x719164["key"],
              description:
                (_0x523d93["partNumber"] || _0x523d93["name"] || _0x523d93["id"]) +
                "\x20与\x20" +
                (_0x101f05["partNumber"] || _0x101f05["name"] || _0x101f05["id"]) +
                "\x20·\x20内侧\x201\x20套\x20" +
                _0x719164["code"] +
                "\x20角码",
            }));
        }
      }
  }
  return {
    kind: "corner-bracket",
    installable: _0x50052c,
    skipped: _0x475e53,
    existing: _0x28d50b,
    removeRecordIds: _0x13b406,
    includeInner: _0x4db00e,
    _state: _0x9910ab,
  };
}
async function Dt(_0x5bfd41, _0x16ce8d, { canCommit: _0x4921d1 = () => !0x0 } = {}) {
  if (_0x16ce8d["_state"] !== _0x5bfd41["doc"]["state"])
    throw Error("模型已变化，请重新核对角码安装");
  let _0x5ef2cf = _0x5bfd41["doc"]["state"],
    _0xe743b6 = [],
    _0x58daf7 = [],
    _0x410bdc = {};
  for (let _0x58a2b5 of _0x16ce8d["installable"]) {
    let _0xc21867 = _0x5ef2cf["entities"]["find"](
        (_0x3bef8a) => _0x3bef8a["id"] === _0x58a2b5["srcId"],
      ),
      _0x4a6ab7 = _0x5ef2cf["entities"]["find"](
        (_0x57433c) => _0x57433c["id"] === _0x58a2b5["dstId"],
      ),
      _0x1ec3f4 =
        _0x58a2b5["side"] === "inner"
          ? xn(_0x5ef2cf, _0x5bfd41["connectionRecipes"], _0xc21867, _0x4a6ab7)
          : gn(_0x5ef2cf, _0x5bfd41["connectionRecipes"], _0xc21867, _0x4a6ab7, _0x58a2b5["end"]),
      _0x3b853a = _0x1ec3f4["rows"]["find"](
        (_0x1ce457) =>
          _0x1ce457["key"] === _0x58a2b5["key"] &&
          (!_0x58a2b5["postId"] || _0x1ce457["postId"] === _0x58a2b5["postId"]),
      );
    if (!_0x3b853a || _0x3b853a["code"] !== _0x58a2b5["code"]) throw Error("角码安装位置已失配");
    let _0x78c170 = await _0x4ecc79(_0x3b853a["code"]);
    _0x410bdc[_0x78c170["id"]] = _0x78c170;
    let _0x283492 = crypto["randomUUID"](),
      _0x5e342e = _0x33ad58("component", {
        name: _0x78c170["name"],
        componentId: _0x78c170["id"],
        ...bn(_0xc21867, _0x3b853a),
        connectionId: _0x283492,
        connectionRole: "corner-bracket-kit",
      }),
      _0x43e0c0 = {
        id: _0x283492,
        kind: "corner-bracket",
        purpose: "placement-reference",
        srcEntityId: _0xc21867["id"],
        dstEntityId: _0x4a6ab7["id"],
        ...(_0x3b853a["side"] === "inner" ? { postEntityId: _0x3b853a["postId"] } : {}),
        srcAnchor: {
          end: _0x58a2b5["end"],
          slotKey: _0x3b853a["sourceSlot"]["key"],
          localPoint: _0x3b853a["localPoint"],
          localAxis: _0x3b853a["sourceSlot"]["localAxis"],
        },
        dstAnchor: {
          slotKey: _0x3b853a["targetSlot"]["key"],
          faceKey: String(_0x3b853a["targetSlot"]["faceIndex"]),
          localPoint: _0x3b853a["targetSlot"]["localPoint"],
          localNormal: _0x3b853a["targetSlot"]["localAxis"],
        },
        catalog: {
          vendor: _0x78c170["vendor"],
          abstractId: _0x78c170["abstractId"],
          sku: _0x78c170["sku"],
          sourceHash: _0x78c170["sourceHash"],
        },
        placement: { code: "CORNER_BRACKET", localMatrix: _0x3b853a["localMatrix"] },
        connectorEntityIds: [_0x5e342e["id"]],
        hardware: [],
        machining: [],
        specification: {
          policy: "reference-placement-v1",
          side: _0x3b853a["side"],
          key: _0x3b853a["key"],
          code: _0x3b853a["code"],
          series: _0x3b853a["series"],
          stationMm: _0x3b853a["stationMm"],
          visualAssumptions: _0x78c170["visualAssumptions"],
        },
      };
    (_0xe743b6["push"](_0x43e0c0), _0x58daf7["push"](_0x5e342e));
  }
  let _0x4af90c = new Set(_0x16ce8d["removeRecordIds"] || []),
    _0xcdd6f0 = new Set(
      _0x5ef2cf["connections"]
        ["filter"]((_0x250cc3) => _0x4af90c["has"](_0x250cc3["id"]))
        ["flatMap"]((_0x268a7b) => _0x268a7b["connectorEntityIds"] || []),
    ),
    _0x46e9f3 = {
      ..._0x5ef2cf,
      entities: [
        ..._0x5ef2cf["entities"]["filter"]((_0x366c20) => !_0xcdd6f0["has"](_0x366c20["id"])),
        ..._0x58daf7,
      ],
      connections: [
        ..._0x5ef2cf["connections"]["filter"]((_0x43709e) => !_0x4af90c["has"](_0x43709e["id"])),
        ..._0xe743b6,
      ],
      definitions: { ..._0x5ef2cf["definitions"], ..._0x410bdc },
    };
  for (let _0x5777f7 of _0xe743b6) {
    let _0x2305db = De(_0x46e9f3, _0x5777f7, _0x5bfd41["connectionRecipes"]);
    if (_0x2305db["state"] !== "valid") throw Error("角码预检失败：" + _0x2305db["reason"]);
  }
  if (!_0x4921d1()) throw Error("角码安装会话已关闭，未提交");
  if (_0x16ce8d["_state"] !== _0x5bfd41["doc"]["state"]) throw Error("模型在角码安装期间发生变化");
  return (
    _0x5bfd41["doc"]["transact"]("批量安装角码连接件", (_0x461571) => {
      (Object["assign"](_0x461571["definitions"], _0x410bdc),
        (_0x461571["entities"] = _0x461571["entities"]["filter"](
          (_0x5a1f01) => !_0xcdd6f0["has"](_0x5a1f01["id"]),
        )),
        (_0x461571["connections"] = _0x461571["connections"]["filter"](
          (_0xd237f2) => !_0x4af90c["has"](_0xd237f2["id"]),
        )),
        _0x461571["entities"]["push"](..._0x58daf7),
        _0x461571["connections"]["push"](..._0xe743b6));
    }),
    { installed: _0xe743b6["length"], removed: _0x4af90c["size"], skipped: _0x16ce8d["skipped"] }
  );
}
var _ = 0.001,
  v = (_0x48c35d) => ({ state: "invalid", reason: _0x48c35d }),
  le = (_0xbaffe8) => new _0x500fa3["Vector3"](..._0xbaffe8),
  L = (_0x208887, _0xdfa9d2, _0x48dffc = _) =>
    Number["isFinite"](_0x208887) &&
    Number["isFinite"](_0xdfa9d2) &&
    Math["abs"](_0x208887 - _0xdfa9d2) <= _0x48dffc,
  de = (_0x367796, _0x56befd, _0x5e379f = _) =>
    Array["isArray"](_0x367796) &&
    Array["isArray"](_0x56befd) &&
    _0x367796["length"] === _0x56befd["length"] &&
    _0x367796["every"]((_0x63a25, _0x4d2728) => L(_0x63a25, _0x56befd[_0x4d2728], _0x5e379f)),
  Yn = (_0x30c371, _0x232804) =>
    new _0x500fa3["Vector3"](..._0x232804)
      ["applyQuaternion"](new _0x500fa3["Quaternion"](..._0x30c371["quaternion"]))
      ["add"](new _0x500fa3["Vector3"](..._0x30c371["position"]));
function Zn(_0x3d18fe, _0x42e103, _0x5c6a04) {
  if (_0x42e103?.["kind"] === "slider-connector") return Ve(_0x3d18fe, _0x42e103, _0x5c6a04);
  if (_0x42e103?.["kind"] === "corner-bracket") return De(_0x3d18fe, _0x42e103, _0x5c6a04);
  if (_0x42e103?.["kind"] === "angle-bracket") return { state: "valid", reason: "角度角码已安装" };
  if (_0x42e103?.["kind"] === "slot-angle" || _0x42e103?.["kind"] === "flat-plate")
    return _0x5de208(_0x3d18fe, _0x42e103, _0x5c6a04);
  if (
    !_0x5c6a04 ||
    _0x5c6a04["units"] !== "mm" ||
    _0x5c6a04["coordinateSystem"] !== "right-handed-z-up"
  )
    return v("安装配方不可用");
  let _0x175a13 = new Map(
      _0x3d18fe["entities"]["map"]((_0x19b128) => [_0x19b128["id"], _0x19b128]),
    ),
    _0x326c42 = _0x175a13["get"](_0x42e103["srcEntityId"]),
    _0x39a083 = _0x175a13["get"](_0x42e103["dstEntityId"]),
    _0x51ccda = _0x3d18fe["definitions"][_0x326c42?.["componentId"]],
    _0x45e66c = _0x3d18fe["definitions"][_0x39a083?.["componentId"]];
  if (!_0x326c42 || !_0x39a083 || !_0x51ccda || !_0x45e66c) return v("连接型材已缺失");
  let _0x3f9372 = _0x5c6a04["profiles"][_0x51ccda["abstractId"]],
    _0x1eeb27 = _0x5c6a04["profiles"][_0x45e66c["abstractId"]],
    _0x5c277b = _0x5c6a04["connectors"][_0x42e103["catalog"]["sku"]];
  if (!_0x3f9372 || !_0x1eeb27) return v("型材没有可核验的目录孔槽");
  if (_0x42e103["kind"] === "internal-anchor") {
    if (
      !_0x5c277b ||
      _0x5c277b["abstractId"] !== _0x42e103["catalog"]["abstractId"] ||
      _0x5c277b["sourceHash"] !== _0x42e103["catalog"]["sourceHash"] ||
      _0x5c6a04["sourceHash"] !== _0x42e103["catalog"]["sourceHash"]
    )
      return v("安装件目录版本不匹配");
    if (_0x3f9372["profileGroup"] !== _0x5c277b["profileGroup"]) return v("源型材组与连接件不匹配");
  }
  let _0xdf7dd0 = _0x3f9372["holes"]["find"](
      (_0x3aae8e) => _0x3aae8e["key"] === _0x42e103["srcAnchor"]["holeKey"],
    ),
    _0x56239f = _0x1eeb27["slots"]["find"](
      (_0x43bfc5) => _0x43bfc5["key"] === _0x42e103["dstAnchor"]["slotKey"],
    );
  if (
    !_0xdf7dd0 ||
    !_0x56239f ||
    !_0xdf7dd0["connectable"] ||
    !_0xdf7dd0["profileAttachable"] ||
    !_0x56239f["connectable"] ||
    !_0x56239f["profileAttachable"] ||
    !de(_0xdf7dd0["localPoint"], _0x42e103["srcAnchor"]["localPoint"]) ||
    !de(_0x56239f["localPoint"], _0x42e103["dstAnchor"]["localPoint"]) ||
    !de(_0x56239f["localAxis"], _0x42e103["dstAnchor"]["localNormal"])
  )
    return v("保存的孔槽锚点与目录不一致或不可连接");
  let _0x1b0d0d = new _0x500fa3["Quaternion"](..._0x326c42["quaternion"]),
    _0x26928f = new _0x500fa3["Quaternion"](..._0x39a083["quaternion"]),
    _0x7fa6c4 = new _0x500fa3["Vector3"](0x0, 0x0, _0x42e103["srcAnchor"]["end"] ? 0x1 : -0x1)[
      "applyQuaternion"
    ](_0x1b0d0d),
    _0x329635 = new _0x500fa3["Vector3"](..._0x56239f["localAxis"])["applyQuaternion"](_0x26928f);
  if (
    _0x7fa6c4["dot"](_0x329635) > -0.999 ||
    Math["abs"](
      new _0x500fa3["Vector3"](0x0, 0x0, 0x1)
        ["applyQuaternion"](_0x1b0d0d)
        ["dot"](new _0x500fa3["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x26928f)),
    ) > _
  )
    return v("型材端面与目标槽方向不匹配");
  let _0x31c964 = Yn(_0x326c42, [
      _0xdf7dd0["localPoint"][0x0],
      _0xdf7dd0["localPoint"][0x1],
      (_0x42e103["srcAnchor"]["end"] ? _0x326c42["length"] : 0x0) + _0xdf7dd0["localPoint"][0x2],
    ]),
    _0x4478fa = Yn(_0x39a083, _0x56239f["localPoint"]),
    _0x426c42 = new _0x500fa3["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x26928f),
    _0x4db42c = _0x31c964["clone"]()["sub"](_0x4478fa)["dot"](_0x426c42),
    _0xdd7cfc = _0x4478fa["clone"]()["addScaledVector"](_0x426c42, _0x4db42c);
  if (
    _0x4db42c < -_ ||
    _0x4db42c > _0x39a083["length"] + _ ||
    _0x31c964["distanceTo"](_0xdd7cfc) > _
  )
    return v("端孔与目标槽未实际贴合或超出有限槽长");
  let _0x31642f = _0xc81672(
    _0x326c42,
    _0x51ccda,
    _0x39a083,
    _0x45e66c,
    _0x42e103["srcAnchor"]["end"],
    0x5,
  );
  if (_0x31642f?.["state"] !== "valid" || _0x31642f["gap"] > _)
    return v(_0x31642f?.["reason"] || "接触面已失配");
  let _0x4efa9b = _0x42e103["connectorEntityIds"]["map"]((_0x3e40b5) =>
    _0x175a13["get"](_0x3e40b5),
  );
  if (_0x4efa9b["some"]((_0x321d28) => !_0x321d28)) return v("已安装连接件缺失");
  if (
    _0x4efa9b["some"]((_0x101f57) =>
      _0x101f57["scale"]?.["some"](
        (_0x110881) => !Number["isFinite"](_0x110881) || Math["abs"](_0x110881 - 0x1) > 0.000001,
      ),
    )
  )
    return v("已安装件被单独缩放，实体姿态已失配");
  let _0x5a94fd = _0x4efa9b["find"]((_0x317bf8) => {
    let _0xe46d02 = _0x3d18fe["definitions"][_0x317bf8["componentId"]];
    return (
      _0xe46d02?.["sku"] === _0x42e103["catalog"]["sku"] &&
      _0xe46d02?.["abstractId"] === _0x42e103["catalog"]["abstractId"] &&
      _0xe46d02?.["sourceHash"] === _0x42e103["catalog"]["sourceHash"]
    );
  });
  if (!_0x5a94fd) return v("真实连接件目录零件不匹配");
  let _0x22d057 = _0x28ed9f(_0x326c42, _0x42e103),
    _0x2c70b0 = new _0x500fa3["Vector3"](),
    _0x12afc9 = new _0x500fa3["Quaternion"](),
    _0x41626a = new _0x500fa3["Vector3"]();
  if (
    (_0x22d057["decompose"](_0x2c70b0, _0x12afc9, _0x41626a),
    _0x2c70b0["distanceTo"](new _0x500fa3["Vector3"](..._0x5a94fd["position"])) > 0.05 ||
      0x1 - Math["abs"](_0x12afc9["dot"](new _0x500fa3["Quaternion"](..._0x5a94fd["quaternion"]))) >
        0.00001)
  )
    return v("已安装件姿态与源端孔失配");
  if (_0x42e103["kind"] === "internal-anchor") {
    if (
      !_0x5c6a04["compatibility"]["some"](
        (_0x16c4e9) =>
          _0x16c4e9["abstractId"] === _0x5c277b["abstractId"] &&
          _0x16c4e9["srcGroup"] === _0x3f9372["profileGroup"] &&
          _0x16c4e9["dstGroup"] === _0x1eeb27["profileGroup"] &&
          _0x16c4e9["mountMethod"] === "CT_THREAD_TO_SLOT" &&
          _0x16c4e9["dstSlotLetter"] === _0x56239f["maytecType"] &&
          _0x16c4e9["crossBushing"] === _0x5c277b["crossBushing"],
      )
    )
      return v("源孔和目标槽没有对应目录连接规则");
    let _0x5b25b5 = _0x3f9372["slots"]["find"](
        (_0x3330b3) => _0x3330b3["key"] === _0x42e103["srcAnchor"]["sideSlotKey"],
      ),
      _0x47a6a3 = _0x5c6a04["bores"][_0x5c277b["boreRecipeIds"][0x0]],
      _0x277c99 = _0x47a6a3?.["normalized"];
    if (
      (_0xdf7dd0["coreHoleSubgroupOverride"] || _0x3f9372["coreHoleSubgroup"]) !==
        _0x5c277b["coreHoleSubgroup"] ||
      !_0x5b25b5 ||
      !_0x5b25b5["connectable"] ||
      !_0x5b25b5["profileAttachable"] ||
      _0x5b25b5["crossBushing"] !== _0x5c277b["crossBushing"] ||
      !_0x47a6a3 ||
      _0x47a6a3["bore_type"] !== "CROSS_BLIND" ||
      !_0x277c99
    )
      return v("源芯孔、横衬套侧槽或加工配方不匹配");
    if (
      !_0x5c277b["placements"]["includes"](_0x42e103["placement"]["code"]) ||
      !de(
        _0x42e103["placement"]["localMatrix"],
        _0x2c2272(_0x42e103["srcAnchor"]["end"], _0x42e103["placement"]["code"]),
        0.0001,
      ) ||
      le(_0x5b25b5["localAxis"])["dot"](
        _0x34f147(_0x42e103["placement"]["localMatrix"], _0x5c277b["orientation"]),
      ) < 0.999
    )
      return v("横衬套孔轴与真实连接件方向不一致");
    let _0x4a6236 = _0x277c99["standoffMm"],
      _0x28695e = _0x42e103["machining"]["find"](
        (_0x1d8cd5) =>
          _0x1d8cd5["ownerEntityId"] === _0x326c42["id"] &&
          _0x1d8cd5["recipeId"] === _0x47a6a3["uid"] &&
          _0x1d8cd5["kind"] === "crossBlind",
      );
    return !_0x28695e ||
      _0x28695e["sourceHash"] !== _0x5c6a04["sourceHash"] ||
      !de(_0x28695e["localOrigin"], [
        _0x5b25b5["localPoint"][0x0],
        _0x5b25b5["localPoint"][0x1],
        _0x42e103["srcAnchor"]["end"] ? -_0x4a6236 : _0x4a6236,
      ]) ||
      !de(
        _0x28695e["localAxis"],
        _0x5b25b5["localAxis"]["map"]((_0x2687f2) => -_0x2687f2),
      ) ||
      !L(_0x28695e["parameters"]?.["diameter"], _0x277c99["diameterMm"]) ||
      !L(_0x28695e["parameters"]?.["depth"], _0x277c99["depthMm"]) ||
      !L(_0x28695e["parameters"]?.["secondDiameter"], _0x277c99["value2Mm"]) ||
      !L(_0x28695e["parameters"]?.["secondDepth"], _0x277c99["value3Mm"])
      ? v("横衬套孔加工记录与目录不一致")
      : _0x326c42["length"] <
          _0x4a6236 + Math["max"](_0x277c99["diameterMm"], _0x277c99["value2Mm"]) / 0x2 + _
        ? v("型材长度不足以容纳横衬套孔")
        : {
            state: "valid",
            reason: "已安装连接件\x20·\x20贴面、槽位与孔加工检查通过",
            point: _0x31c964,
          };
  }
  if (_0x42e103["kind"] === "spring-clip") {
    let _0x2e69e9 = _0xa8180[_0x3f9372["profileGroup"]],
      _0x132c2c = _0x3bab98[_0x2e69e9?.["key"]],
      _0x32e185 = _0x42e103["specification"],
      _0x1238b1 = _0x42e103["hardware"]?.["find"]((_0x206e9d) => _0x206e9d["role"] === "screw"),
      _0x20cd40 = _0x42e103["hardware"]?.["find"]((_0x151e54) => _0x151e54["role"] === "clip"),
      _0x417121 = _0x175a13["get"](_0x1238b1?.["entityId"]),
      _0x1dd47d = _0x3d18fe["definitions"][_0x417121?.["componentId"]];
    if (
      !_0x132c2c ||
      _0x1eeb27["profileGroup"] !== _0x3f9372["profileGroup"] ||
      _0x42e103["catalog"]["sku"] !== _0x132c2c["springSku"] ||
      _0x42e103["catalog"]["sourceHash"] !== "user-specification:2026-10-26" ||
      _0x20cd40?.["entityId"] !== _0x5a94fd["id"] ||
      _0x1238b1?.["sku"] !== _0x132c2c["screwSku"] ||
      !_0x417121 ||
      _0x1dd47d?.["sku"] !== _0x132c2c["screwSku"] ||
      _0x32e185?.["series"] !== _0x2e69e9["key"] ||
      _0x32e185["provenance"] !== "user-specification" ||
      _0x32e185["springSku"] !== _0x132c2c["springSku"] ||
      _0x32e185["screwSku"] !== _0x132c2c["screwSku"] ||
      _0x32e185["screwLengthMm"] !== (_0x2e69e9["key"] === "2020" ? 0x14 : 0x1e) ||
      _0x32e185["screwDiameterMm"] !== (_0x2e69e9["key"] === "2020" ? 0x6 : 0x8) ||
      _0x326c42["length"] < 0x3c - _
    )
      return v("OB\x20弹片、半圆头螺钉或源型材规格失配");
    let _0x53cb75 = _0x179ace(_0x326c42, _0x42e103)["multiply"](
        new _0x500fa3["Matrix4"]()["fromArray"](
          _0x42e103["hardwarePlacement"]?.["screwLocalMatrix"] || [],
        ),
      ),
      _0x4ddd7b = new _0x500fa3["Vector3"](),
      _0x3b9d6b = new _0x500fa3["Quaternion"](),
      _0x5d3615 = new _0x500fa3["Vector3"]();
    if (
      (_0x53cb75["decompose"](_0x4ddd7b, _0x3b9d6b, _0x5d3615),
      _0x4ddd7b["distanceTo"](le(_0x417121["position"])) > 0.05 ||
        0x1 -
          Math["abs"](_0x3b9d6b["dot"](new _0x500fa3["Quaternion"](..._0x417121["quaternion"]))) >
          0.00001)
    )
      return v("半圆头螺钉已单独移位");
    let _0x40fb5b = _0x1eeb27["slots"]["find"](
        (_0x3258f8) => _0x3258f8["key"] === _0x32e185["farSlotKey"],
      ),
      _0x52e87 = _0x42e103["machining"]["find"](
        (_0x279c50) =>
          _0x279c50["kind"] === "tapAnnotation" && _0x279c50["ownerEntityId"] === _0x326c42["id"],
      ),
      _0xc44020 = _0x42e103["machining"]["find"](
        (_0x9a9fc2) =>
          _0x9a9fc2["kind"] === "accessHole" && _0x9a9fc2["ownerEntityId"] === _0x39a083["id"],
      );
    if (
      !_0x40fb5b ||
      !_0x40fb5b["connectable"] ||
      !_0x40fb5b["profileAttachable"] ||
      !_0x52e87 ||
      _0x52e87["geometryEffect"] !== "none" ||
      _0x52e87["holeKey"] !== _0xdf7dd0["key"] ||
      _0x52e87["end"] !== (_0x42e103["srcAnchor"]["end"] ? "B" : "A") ||
      !de(_0x52e87["localXY"], _0xdf7dd0["localPoint"]["slice"](0x0, 0x2)) ||
      _0x52e87["thread"] !== (_0x2e69e9["thread"] === "M6" ? "M6x1.0" : "M8x1.25") ||
      _0x52e87["effectiveDepthMm"] !== 0x3c ||
      _0x52e87["sourceHash"] !== _0x3b44f1
    )
      return v("OB\x20源端攻丝图纸标注缺失");
    let _0x5661ae = le(_0x40fb5b["localAxis"])["negate"](),
      _0x1d05a3 = le(_0x56239f["localPoint"])["sub"](le(_0x40fb5b["localPoint"])),
      _0x84d1e9 = _0x1d05a3["dot"](_0x5661ae),
      _0x276b1a = _0x1d05a3["addScaledVector"](_0x5661ae, -_0x84d1e9)["length"](),
      _0x42c3c4 = _0x32a65f(_0x45e66c, _0x56239f),
      _0x1fbac0 = Math["max"](0x0, -_0x1dd47d["bounds"]["min"][0x2]),
      _0x23607e = Math["max"](..._0x1dd47d["bounds"]["size"]["slice"](0x0, 0x2));
    if (
      le(_0x40fb5b["localAxis"])["dot"](le(_0x56239f["localAxis"])) > -0.999 ||
      _0x276b1a > _ ||
      _0x84d1e9 <= 0x0 ||
      _0x42c3c4 === null ||
      _0x42c3c4 + _ < _0x1fbac0 ||
      _0x4db42c < _0x132c2c["springDimensions"]["outerWidthMm"] / 0x2 - _ ||
      _0x4db42c > _0x39a083["length"] - _0x132c2c["springDimensions"]["outerWidthMm"] / 0x2 + _
    )
      return v("目标有限槽、背侧工具入口或半圆头高度失配");
    if (
      !L(_0x32e185["throughDepthMm"], _0x84d1e9) ||
      !L(_0x32e185["grooveDepthMm"], _0x42c3c4) ||
      !L(_0x32e185["headHeightMm"], _0x1fbac0) ||
      !L(_0x32e185["headDiameterMm"], _0x23607e) ||
      !L(_0x32e185["engagementMm"], _0x32e185["screwLengthMm"] - _0x32e185["seatOffsetMm"])
    )
      return v("OB\x20连接位置、螺钉进入量或槽深已变化");
    let _0x447e5d = Qn(
        _0x45e66c,
        _0x56239f,
        _0x1dd47d,
        _0x132c2c["springDimensions"]["shortSpanMm"],
        _0x132c2c["springDimensions"]["plateThicknessMm"],
        _0x42c3c4,
      ),
      _0x5c25b1 =
        _0x42e103["placement"]["localMatrix"][0xe] * (_0x42e103["srcAnchor"]["end"] ? 0x1 : -0x1);
    if (
      !L(_0x32e185["seatOffsetMm"], _0x5c25b1) ||
      !_0x447e5d["intervals"]["some"](
        ([_0x540cc2, _0x283162]) => _0x5c25b1 >= _0x540cc2 - _ && _0x5c25b1 <= _0x283162 + _,
      )
    )
      return v("OB\x20板与真实半圆头已偏离目标槽唇背面的可落座区");
    let _0x246e5a = le(_0x42e103["placement"]["localMatrix"]["slice"](0x0, 0x3)),
      _0x42bd7a = _0x20be84(
        _0x51ccda,
        _0x3f9372,
        _0xdf7dd0,
        _0x246e5a["toArray"](),
        _0x132c2c["springDimensions"],
      );
    return _0x42bd7a["state"] !== "passed"
      ? v(_0x42bd7a["reason"])
      : !_0xc44020 ||
          _0xc44020["recipeId"] !== "user-access-hole" ||
          _0xc44020["sourceHash"] !== _0x3b44f1 ||
          _0xc44020["geometryEffect"] !== "cut" ||
          !["jlcfa-process", "user-specification"]["includes"](_0xc44020["provenance"]) ||
          !de(_0xc44020["localOrigin"], [
            _0x40fb5b["localPoint"][0x0],
            _0x40fb5b["localPoint"][0x1],
            _0x4db42c,
          ]) ||
          !de(
            _0xc44020["localAxis"],
            _0x40fb5b["localAxis"]["map"]((_0x3f9b38) => -_0x3f9b38),
          ) ||
          !L(_0xc44020["parameters"]?.["diameter"], _0x32e185["accessDiameterMm"]) ||
          !L(_0xc44020["parameters"]?.["depth"], _0x84d1e9) ||
          !L(_0xc44020["accessDiameterMm"], _0x32e185["accessDiameterMm"])
        ? v("实际扳手通孔记录与目标槽位置不符")
        : {
            state: "valid",
            reason: "OB\x20弹片与半圆头螺钉已布置，扳手孔已切；攻丝仅按图标注",
            point: _0x31c964,
          };
  }
  if (_0x42e103["kind"] !== "counterbore-tap") return v("未知安装工艺");
  let _0x181fc3 = _0xa8180[_0x3f9372["profileGroup"]],
    _0x34e243 = _0x42e103["specification"],
    _0x2b2f3d = _0x5c6a04["fasteners"]?.[_0x42e103["catalog"]["sku"]];
  if (
    !_0x181fc3 ||
    _0x1eeb27["profileGroup"] !== _0x3f9372["profileGroup"] ||
    _0x34e243?.["series"] !== _0x181fc3["key"] ||
    _0x34e243["provenance"] !== "user-specification" ||
    _0x34e243["thread"] !== _0x181fc3["thread"] ||
    _0x34e243["tapDepthMm"] !== 0x3c ||
    _0x34e243["clearanceDiameterMm"] !== _0x181fc3["clearanceDiameterMm"] ||
    _0x34e243["counterboreDiameterMm"] !== _0x181fc3["counterboreDiameterMm"] ||
    !_0x2b2f3d ||
    _0x2b2f3d["size_code"] !== _0x181fc3["thread"] ||
    _0x326c42["length"] < 0x3c - _
  )
    return v("用户指定螺纹工艺与型材或真实螺钉不匹配");
  let _0x217262 = _0x1eeb27["slots"]["find"](
      (_0x435176) => _0x435176["key"] === _0x34e243["farSlotKey"],
    ),
    _0x193a6e = _0x42e103["machining"]["find"](
      (_0x518a2e) =>
        _0x518a2e["kind"] === "tapAnnotation" && _0x518a2e["ownerEntityId"] === _0x326c42["id"],
    ),
    _0x4dc4f6 = _0x42e103["machining"]["find"](
      (_0x491ecf) =>
        _0x491ecf["kind"] === "counterbore" && _0x491ecf["ownerEntityId"] === _0x39a083["id"],
    );
  if (
    !_0x217262 ||
    !_0x217262["connectable"] ||
    !_0x217262["profileAttachable"] ||
    !_0x193a6e ||
    _0x193a6e["geometryEffect"] !== "none" ||
    _0x193a6e["provenance"] !== "user-specification" ||
    _0x193a6e["sourceHash"] !== _0x3b44f1 ||
    _0x193a6e["end"] !== (_0x42e103["srcAnchor"]["end"] ? "B" : "A") ||
    _0x193a6e["holeKey"] !== _0xdf7dd0["key"] ||
    !de(_0x193a6e["localXY"], _0xdf7dd0["localPoint"]["slice"](0x0, 0x2)) ||
    _0x193a6e["thread"] !== (_0x181fc3["thread"] === "M6" ? "M6x1.0" : "M8x1.25") ||
    _0x193a6e["effectiveDepthMm"] !== 0x3c
  )
    return v("端面攻丝标注缺失或与用户规格不符");
  let _0x43416d = le(_0x217262["localAxis"])["negate"](),
    _0x441094 = le(_0x56239f["localPoint"])["sub"](le(_0x217262["localPoint"])),
    _0x4bc8fc = _0x441094["dot"](_0x43416d),
    _0x2687cd = _0x441094["addScaledVector"](_0x43416d, -_0x4bc8fc)["length"](),
    _0x46b2f9 = _0x32a65f(_0x45e66c, _0x217262),
    _0x442684 = Math["max"](
      ..._0x3d18fe["definitions"][_0x5a94fd["componentId"]]["bounds"]["size"]["slice"](0x0, 0x2),
    ),
    _0x139a2f = Math["max"](
      0x0,
      -_0x3d18fe["definitions"][_0x5a94fd["componentId"]]["bounds"]["min"][0x2],
    ),
    _0x1dc1b4 = _0x2b2f3d["length"] - (_0x4bc8fc - _0x46b2f9);
  if (
    le(_0x217262["localAxis"])["dot"](le(_0x56239f["localAxis"])) > -0.999 ||
    _0x2687cd > _ ||
    _0x4bc8fc <= 0x0 ||
    _0x46b2f9 === null ||
    _0x46b2f9 < _ ||
    _0x442684 > _0x181fc3["counterboreDiameterMm"] + _ ||
    _0x139a2f > _0x46b2f9 + _ ||
    _0x1dc1b4 <= _ ||
    _0x1dc1b4 > 0x3c + _
  )
    return v("背面槽、螺钉头或有效啮合长度失配");
  if (
    !L(_0x34e243["throughDepthMm"], _0x4bc8fc) ||
    !L(_0x34e243["counterboreDepthMm"], _0x46b2f9) ||
    !L(_0x34e243["engagementMm"], _0x1dc1b4)
  )
    return v("目标通孔和槽深已变化");
  let _0x3cd820 = new _0x500fa3["Matrix4"](),
    _0x9a70c2 = new _0x500fa3["Vector3"](0x0, 0x0, _0x42e103["srcAnchor"]["end"] ? -0x1 : 0x1),
    _0x555251 = new _0x500fa3["Vector3"](0x1, 0x0, 0x0),
    _0x18db1a = _0x555251["clone"]()["cross"](_0x9a70c2);
  return (
    _0x3cd820["makeBasis"](_0x555251, _0x18db1a["negate"](), _0x9a70c2),
    (_0x3cd820["elements"][0xe] =
      (_0x42e103["srcAnchor"]["end"] ? 0x1 : -0x1) * (_0x4bc8fc - _0x46b2f9)),
    de(_0x42e103["placement"]["localMatrix"], _0x3cd820["elements"], 0.0001)
      ? !_0x4dc4f6 ||
        _0x4dc4f6["recipeId"] !== "user-" + _0x181fc3["key"] ||
        _0x4dc4f6["provenance"] !== "user-specification" ||
        _0x4dc4f6["geometryEffect"] !== "cut" ||
        _0x4dc4f6["sourceHash"] !== _0x3b44f1 ||
        !de(_0x4dc4f6["localOrigin"], [
          _0x217262["localPoint"][0x0],
          _0x217262["localPoint"][0x1],
          _0x4db42c,
        ]) ||
        !de(
          _0x4dc4f6["localAxis"],
          _0x217262["localAxis"]["map"]((_0x3c8a00) => -_0x3c8a00),
        ) ||
        !L(_0x4dc4f6["parameters"]?.["diameter"], _0x181fc3["clearanceDiameterMm"]) ||
        !L(_0x4dc4f6["parameters"]?.["depth"], _0x4bc8fc) ||
        !L(_0x4dc4f6["parameters"]?.["secondDiameter"], _0x181fc3["counterboreDiameterMm"]) ||
        !L(_0x4dc4f6["parameters"]?.["secondDepth"], _0x46b2f9)
        ? v("目标真实沉孔加工记录不符")
        : {
            state: "valid",
            reason: "已布置真实螺钉\x20·\x20贴面与沉孔检查通过；攻丝按图标注",
            point: _0x31c964,
          }
      : v("螺钉相对端孔的姿态失配")
  );
}
var Jn = new WeakMap();
function et(_0x4fb58d, _0x12e248, _0x5f590e) {
  if (_0x12e248?.["kind"] === "floor-mount" && _0x12e248["purpose"] === "placement-reference")
    return _0xad2139(_0x4fb58d, _0x12e248, _0x5f590e);
  if (_0x12e248?.["purpose"] === "machining-plan")
    return _0x130ea9(_0x4fb58d, _0x12e248, _0x5f590e);
  if (_0x12e248?.["kind"] === "slider-connector") return Ve(_0x4fb58d, _0x12e248, _0x5f590e);
  if (_0x12e248?.["kind"] === "corner-bracket") return De(_0x4fb58d, _0x12e248, _0x5f590e);
  if (_0x12e248?.["kind"] === "angle-bracket") return { state: "valid", reason: "角度角码已安装" };
  if (_0x12e248?.["kind"] === "slot-angle" || _0x12e248?.["kind"] === "flat-plate")
    return _0x5de208(_0x4fb58d, _0x12e248, _0x5f590e);
  let _0x142a91 = Zn(_0x4fb58d, _0x12e248, _0x5f590e);
  if (_0x142a91["state"] !== "valid") return _0x142a91;
  let _0x44be0d = _0x12e248["assemblyNodeId"]
    ? (_0x4fb58d["assemblyNodes"] || [])["find"](
        (_0x25e29a) => _0x25e29a["id"] === _0x12e248["assemblyNodeId"],
      )
    : null;
  if (_0x12e248["assemblyNodeId"] && !_0x44be0d) return v("所属装配节点缺失");
  if (_0x44be0d)
    for (let _0x1cac11 of _0x44be0d["memberConnectionIds"]) {
      let _0x139e8f = (_0x4fb58d["connections"] || [])["find"](
        (_0x4aa83b) => _0x4aa83b["id"] === _0x1cac11,
      );
      if (!_0x139e8f) return v("装配节点连接缺失");
      let _0xb17095 = Zn(_0x4fb58d, _0x139e8f, _0x5f590e);
      if (_0xb17095["state"] !== "valid") return v("同节点连接失配：" + _0xb17095["reason"]);
    }
  let _0x424d10 = Jn["get"](_0x4fb58d),
    _0x2b8c98 = _0x424d10?.["recipes"] === _0x5f590e ? _0x424d10["result"] : null;
  _0x2b8c98 ||
    ((_0x2b8c98 = Fn(_0x4fb58d, _0x4fb58d["connections"] || [], _0x5f590e)),
    Jn["set"](_0x4fb58d, { recipes: _0x5f590e, result: _0x2b8c98 }));
  let _0x2196b7 = _0x2b8c98["issues"]?.["find"](
    (_0x47cb92) =>
      _0x47cb92["connectionIds"]["includes"](_0x12e248["id"]) ||
      _0x44be0d?.["memberConnectionIds"]["some"]((_0x36d463) =>
        _0x47cb92["connectionIds"]["includes"](_0x36d463),
      ),
  );
  if (_0x2196b7) return v(_0x2196b7["reason"]);
  if (_0x44be0d) {
    let _0x2fc322 = jn(_0x4fb58d, _0x44be0d, _0x5f590e);
    if (_0x2fc322["state"] !== "valid") return v(_0x2fc322["reason"]);
  }
  return _0x142a91;
}
import * as _0x17d819 from "three";
var Ut = Object["freeze"]([0xf, 22.5, 0x1e, 0x2d, 0x3c]),
  Yt = Object["freeze"](["+X\x20侧留长", "+Y\x20侧留长", "-X\x20侧留长", "-Y\x20侧留长"]);
function dn(_0x58c632) {
  if (!_0x58c632 || typeof _0x58c632 != "object") return null;
  let _0x13160c = Math["round"](Number(_0x58c632["angle"]) * 0xa) / 0xa;
  if (!Number["isFinite"](_0x13160c) || _0x13160c < 0.5 || _0x13160c > 0x41) return null;
  let _0x7ecde4 = ((Math["round"](Number(_0x58c632["orient"]) || 0x0) % 0x4) + 0x4) % 0x4;
  return { angle: _0x13160c, orient: _0x7ecde4 };
}
function tt(_0x48a972) {
  if (!_0x48a972 || typeof _0x48a972 != "object") return null;
  let _0x21750b = dn(_0x48a972["start"]),
    _0x4769d9 = dn(_0x48a972["end"]);
  if (!_0x21750b && !_0x4769d9) return null;
  let _0x435687 = {};
  return (
    _0x21750b && (_0x435687["start"] = _0x21750b),
    _0x4769d9 && (_0x435687["end"] = _0x4769d9),
    _0x435687
  );
}
function nt(_0x572478, _0x5f0462) {
  let _0x1d4525 = dn(_0x5f0462);
  if (!_0x1d4525 || !_0x572478) return 0x0;
  let _0x3f1c37 = _0x572478["max"][0x0] - _0x572478["min"][0x0] || 0x1e,
    _0x2c81df = _0x572478["max"][0x1] - _0x572478["min"][0x1] || 0x1e;
  return (
    (_0x1d4525["orient"] % 0x2 === 0x0 ? _0x3f1c37 : _0x2c81df) *
    Math["tan"]((_0x1d4525["angle"] * Math["PI"]) / 0xb4)
  );
}
function pt(_0x232cb8, _0x3b527c, _0xc1f964, _0x3e746c) {
  let _0xed938f = dn(_0x3e746c);
  if (!_0xed938f || !_0x232cb8 || !Number["isFinite"](_0x3b527c) || _0x3b527c <= 0x0) return null;
  let _0x246d29 = (_0xed938f["angle"] * Math["PI"]) / 0xb4,
    _0xf3cb3b = Math["sin"](_0x246d29),
    _0xf2d649 = Math["cos"](_0x246d29),
    [_0x107981, _0x489318] = _0x232cb8["min"],
    [_0x3e4b1d, _0x2fe72e] = _0x232cb8["max"],
    _0x49d49d = _0xc1f964 === "end",
    _0x1cba96 = _0x49d49d ? -0x1 : 0x1,
    _0x451cdc = _0x49d49d ? _0x3b527c * _0xf2d649 : 0x0;
  return _0xed938f["orient"] === 0x0
    ? new _0x17d819["Plane"](
        new _0x17d819["Vector3"](_0xf3cb3b, 0x0, _0x1cba96 * _0xf2d649),
        _0x451cdc - _0x3e4b1d * _0xf3cb3b,
      )
    : _0xed938f["orient"] === 0x1
      ? new _0x17d819["Plane"](
          new _0x17d819["Vector3"](0x0, _0xf3cb3b, _0x1cba96 * _0xf2d649),
          _0x451cdc - _0x2fe72e * _0xf3cb3b,
        )
      : _0xed938f["orient"] === 0x2
        ? new _0x17d819["Plane"](
            new _0x17d819["Vector3"](-_0xf3cb3b, 0x0, _0x1cba96 * _0xf2d649),
            _0x451cdc + _0x107981 * _0xf3cb3b,
          )
        : new _0x17d819["Plane"](
            new _0x17d819["Vector3"](0x0, -_0xf3cb3b, _0x1cba96 * _0xf2d649),
            _0x451cdc + _0x489318 * _0xf3cb3b,
          );
}
function Zt(_0x5374d6, _0x4e8cd4, _0x3b5a0d) {
  let _0x308875 = new _0x17d819["Quaternion"](..._0x5374d6)["invert"](),
    _0x27fdc3 = _0x3b5a0d["clone"]()["normalize"]()["applyQuaternion"](_0x308875),
    _0x180009 = _0x4e8cd4 === "end" ? -0x1 : 0x1;
  _0x27fdc3["z"] * _0x180009 < 0x0 && _0x27fdc3["negate"]();
  let _0x4d32f5 = Math["min"](0x1, Math["max"](0x0, Math["abs"](_0x27fdc3["z"]))),
    _0x7d8841 = Math["round"](((Math["acos"](_0x4d32f5) * 0xb4) / Math["PI"]) * 0xa) / 0xa;
  if (!Number["isFinite"](_0x7d8841) || _0x7d8841 < 0x1 || _0x7d8841 > 0x41) return null;
  let _0x2ae263 = Math["abs"](_0x27fdc3["x"]),
    _0x46eaed = Math["abs"](_0x27fdc3["y"]),
    _0x1fe2dc = 0x0;
  return (
    _0x2ae263 >= _0x46eaed
      ? (_0x1fe2dc = _0x27fdc3["x"] >= 0x0 ? 0x0 : 0x2)
      : (_0x1fe2dc = _0x27fdc3["y"] >= 0x0 ? 0x1 : 0x3),
    { angle: _0x7d8841, orient: _0x1fe2dc }
  );
}
function mt(_0x3e74c0, _0x272536) {
  if (!_0x3e74c0["length"]) return [];
  let _0x2b6d67 = _0x272536["normal"]["clone"]()["normalize"](),
    _0x415f86 =
      Math["abs"](_0x2b6d67["x"]) < 0.9
        ? new _0x17d819["Vector3"](0x1, 0x0, 0x0)
        : new _0x17d819["Vector3"](0x0, 0x1, 0x0),
    _0x118761 = new _0x17d819["Vector3"]()["crossVectors"](_0x2b6d67, _0x415f86)["normalize"](),
    _0x4f8c3d = new _0x17d819["Vector3"]()["crossVectors"](_0x2b6d67, _0x118761)["normalize"](),
    _0x305060 = _0x2b6d67["clone"]()["multiplyScalar"](-_0x272536["constant"]),
    _0x57b29b = (_0x3b2ca9) =>
      Math["round"](_0x3b2ca9["x"] * 0x64) +
      "," +
      Math["round"](_0x3b2ca9["y"] * 0x64) +
      "," +
      Math["round"](_0x3b2ca9["z"] * 0x64),
    _0x471243 = new Map();
  for (let [_0x4aae98, _0x19c25b] of _0x3e74c0) {
    let _0x559a69 = _0x57b29b(_0x4aae98),
      _0x4b92be = _0x57b29b(_0x19c25b);
    _0x559a69 !== _0x4b92be &&
      (_0x471243["has"](_0x559a69) || _0x471243["set"](_0x559a69, []),
      _0x471243["get"](_0x559a69)["push"]({
        a: _0x4aae98,
        b: _0x19c25b,
        kb: _0x4b92be,
        used: !0x1,
      }));
  }
  let _0x18cf72 = [];
  for (let [_0x59bad6, _0x121a33] of _0x471243)
    for (let _0x5245d9 of _0x121a33) {
      if (_0x5245d9["used"]) continue;
      _0x5245d9["used"] = !0x0;
      let _0x827e15 = [_0x5245d9["a"], _0x5245d9["b"]],
        _0xc81949 = _0x5245d9["kb"],
        _0x41e511 = 0x0;
      for (; _0xc81949 !== _0x59bad6 && _0x41e511++ < 0x7d0;) {
        let _0xf45589 = _0x471243["get"](_0xc81949)?.["find"]((_0x19ade2) => !_0x19ade2["used"]);
        if (!_0xf45589) break;
        ((_0xf45589["used"] = !0x0),
          _0x827e15["push"](_0xf45589["b"]),
          (_0xc81949 = _0xf45589["kb"]));
      }
      _0xc81949 === _0x59bad6 &&
        _0x827e15["length"] >= 0x4 &&
        (_0x827e15["pop"](), _0x18cf72["push"](_0x827e15));
    }
  if (!_0x18cf72["length"]) return [];
  let _0x465b86 = (_0x5d9509) => {
      let _0x568cd8 = _0x5d9509["clone"]()["sub"](_0x305060);
      return new _0x17d819["Vector2"](_0x568cd8["dot"](_0x118761), _0x568cd8["dot"](_0x4f8c3d));
    },
    _0x44d9ca = (_0x315116) => {
      let _0x1aba25 = 0x0;
      for (let _0x1fe560 = 0x0; _0x1fe560 < _0x315116["length"]; _0x1fe560++) {
        let _0x51b33c = _0x315116[_0x1fe560],
          _0x3c3912 = _0x315116[(_0x1fe560 + 0x1) % _0x315116["length"]];
        _0x1aba25 += _0x51b33c["x"] * _0x3c3912["y"] - _0x3c3912["x"] * _0x51b33c["y"];
      }
      return _0x1aba25 / 0x2;
    },
    _0x328f57 = (_0x5bf755, _0x44e9b5) => {
      let _0x1fbe04 = !0x1;
      for (
        let _0x1d81ec = 0x0, _0x72de03 = _0x44e9b5["length"] - 0x1;
        _0x1d81ec < _0x44e9b5["length"];
        _0x72de03 = _0x1d81ec++
      ) {
        let _0x2fa2ab = _0x44e9b5[_0x1d81ec]["x"],
          _0x382f15 = _0x44e9b5[_0x1d81ec]["y"],
          _0x40fd41 = _0x44e9b5[_0x72de03]["x"],
          _0x3fa341 = _0x44e9b5[_0x72de03]["y"];
        _0x382f15 > _0x5bf755["y"] != _0x3fa341 > _0x5bf755["y"] &&
          _0x5bf755["x"] <
            ((_0x40fd41 - _0x2fa2ab) * (_0x5bf755["y"] - _0x382f15)) /
              (_0x3fa341 - _0x382f15 + 1e-12) +
              _0x2fa2ab &&
          (_0x1fbe04 = !_0x1fbe04);
      }
      return _0x1fbe04;
    },
    _0x30a353 = _0x18cf72["map"]((_0xc3b055) => {
      let _0x369ca0 = _0xc3b055["map"](_0x465b86);
      return {
        pts3: _0xc3b055,
        pts2: _0x369ca0,
        area: _0x44d9ca(_0x369ca0),
        absArea: Math["abs"](_0x44d9ca(_0x369ca0)),
      };
    })
      ["filter"]((_0x363dee) => _0x363dee["absArea"] > 0.2)
      ["sort"]((_0x49e593, _0x32156b) => _0x32156b["absArea"] - _0x49e593["absArea"]);
  if (!_0x30a353["length"]) return [];
  let _0x46c6e7 = _0x2b6d67["clone"]()["negate"](),
    _0x5aea97 = [],
    _0x294dfe = [],
    _0x2a574e = new Set();
  for (let _0x20b31d = 0x0; _0x20b31d < _0x30a353["length"]; _0x20b31d++) {
    if (_0x2a574e["has"](_0x20b31d)) continue;
    let _0x3f001f = _0x30a353[_0x20b31d];
    _0x2a574e["add"](_0x20b31d);
    let _0xfccef4 = [];
    for (let _0x25ccc3 = _0x20b31d + 0x1; _0x25ccc3 < _0x30a353["length"]; _0x25ccc3++)
      _0x2a574e["has"](_0x25ccc3) ||
        (_0x328f57(_0x30a353[_0x25ccc3]["pts2"][0x0], _0x3f001f["pts2"]) &&
          (_0xfccef4["push"](_0x30a353[_0x25ccc3]), _0x2a574e["add"](_0x25ccc3)));
    let _0x263649 =
        _0x3f001f["area"] > 0x0 ? _0x3f001f["pts2"] : [..._0x3f001f["pts2"]]["reverse"](),
      _0x35bde1 = _0x3f001f["area"] > 0x0 ? _0x3f001f["pts3"] : [..._0x3f001f["pts3"]]["reverse"](),
      _0x4af960 = _0xfccef4["map"]((_0x401201) =>
        _0x401201["area"] < 0x0 ? _0x401201["pts2"] : [..._0x401201["pts2"]]["reverse"](),
      ),
      _0x27045c = _0xfccef4["map"]((_0x51263b) =>
        _0x51263b["area"] < 0x0 ? _0x51263b["pts3"] : [..._0x51263b["pts3"]]["reverse"](),
      ),
      _0x230d87 = [..._0x35bde1, ..._0x27045c["flat"]()],
      _0x1354ed = [];
    try {
      _0x1354ed = _0x17d819["ShapeUtils"]["triangulateShape"](_0x263649, _0x4af960);
    } catch {
      _0x1354ed = [];
    }
    for (let [_0x174589, _0x578cd4, _0x56cd6c] of _0x1354ed) {
      let _0x45f81e = _0x230d87[_0x174589],
        _0x226e21 = _0x230d87[_0x578cd4],
        _0x3faf7e = _0x230d87[_0x56cd6c];
      if (!_0x45f81e || !_0x226e21 || !_0x3faf7e) continue;
      let _0x427d36 = new _0x17d819["Vector3"]()
          ["subVectors"](_0x226e21, _0x45f81e)
          ["cross"](new _0x17d819["Vector3"]()["subVectors"](_0x3faf7e, _0x45f81e)),
        [_0x332508, _0x4096aa, _0x59c114] =
          _0x427d36["dot"](_0x46c6e7) >= 0x0
            ? [_0x45f81e, _0x226e21, _0x3faf7e]
            : [_0x45f81e, _0x3faf7e, _0x226e21];
      (_0x5aea97["push"](
        _0x332508["x"],
        _0x332508["y"],
        _0x332508["z"],
        _0x4096aa["x"],
        _0x4096aa["y"],
        _0x4096aa["z"],
        _0x59c114["x"],
        _0x59c114["y"],
        _0x59c114["z"],
      ),
        _0x294dfe["push"](
          _0x46c6e7["x"],
          _0x46c6e7["y"],
          _0x46c6e7["z"],
          _0x46c6e7["x"],
          _0x46c6e7["y"],
          _0x46c6e7["z"],
          _0x46c6e7["x"],
          _0x46c6e7["y"],
          _0x46c6e7["z"],
        ));
    }
  }
  return { positions: _0x5aea97, normals: _0x294dfe };
}
function ht(_0x6ba43a, _0x57d28c, _0x424cd7) {
  let _0x537c8e = [],
    _0x1f4be1 = [],
    _0x4ec2e5 = [],
    _0x12bd5c = [
      new _0x17d819["Vector3"](),
      new _0x17d819["Vector3"](),
      new _0x17d819["Vector3"](),
    ],
    _0x4e76ce = [
      new _0x17d819["Vector3"](),
      new _0x17d819["Vector3"](),
      new _0x17d819["Vector3"](),
    ],
    _0x18e6df = [0x0, 0x0, 0x0],
    _0x1be636 = (_0xd3a5e8, _0x3e87a8) => {
      let _0x6301a8 = _0x18e6df[_0xd3a5e8] / (_0x18e6df[_0xd3a5e8] - _0x18e6df[_0x3e87a8]);
      return {
        p: new _0x17d819["Vector3"]()["lerpVectors"](
          _0x12bd5c[_0xd3a5e8],
          _0x12bd5c[_0x3e87a8],
          _0x6301a8,
        ),
        n: new _0x17d819["Vector3"]()
          ["lerpVectors"](_0x4e76ce[_0xd3a5e8], _0x4e76ce[_0x3e87a8], _0x6301a8)
          ["normalize"](),
      };
    },
    _0x2c1ac0 = (_0x473751, _0x4bfd87, _0x1b8063, _0x1ad26f, _0x18e28c, _0x2e52ea) => {
      (_0x537c8e["push"](
        _0x473751["x"],
        _0x473751["y"],
        _0x473751["z"],
        _0x1b8063["x"],
        _0x1b8063["y"],
        _0x1b8063["z"],
        _0x18e28c["x"],
        _0x18e28c["y"],
        _0x18e28c["z"],
      ),
        _0x1f4be1["push"](
          _0x4bfd87["x"],
          _0x4bfd87["y"],
          _0x4bfd87["z"],
          _0x1ad26f["x"],
          _0x1ad26f["y"],
          _0x1ad26f["z"],
          _0x2e52ea["x"],
          _0x2e52ea["y"],
          _0x2e52ea["z"],
        ));
    };
  for (let _0x49f55e = 0x0; _0x49f55e < _0x6ba43a["length"]; _0x49f55e += 0x9) {
    for (let _0x5f9601 = 0x0; _0x5f9601 < 0x3; _0x5f9601++)
      (_0x12bd5c[_0x5f9601]["set"](
        _0x6ba43a[_0x49f55e + _0x5f9601 * 0x3],
        _0x6ba43a[_0x49f55e + _0x5f9601 * 0x3 + 0x1],
        _0x6ba43a[_0x49f55e + _0x5f9601 * 0x3 + 0x2],
      ),
        _0x4e76ce[_0x5f9601]["set"](
          _0x57d28c[_0x49f55e + _0x5f9601 * 0x3],
          _0x57d28c[_0x49f55e + _0x5f9601 * 0x3 + 0x1],
          _0x57d28c[_0x49f55e + _0x5f9601 * 0x3 + 0x2],
        ),
        (_0x18e6df[_0x5f9601] = _0x424cd7["distanceToPoint"](_0x12bd5c[_0x5f9601])));
    let _0xc88eaa = [
        _0x18e6df[0x0] >= -0.00001,
        _0x18e6df[0x1] >= -0.00001,
        _0x18e6df[0x2] >= -0.00001,
      ],
      _0x243f04 =
        (_0xc88eaa[0x0] ? 0x1 : 0x0) + (_0xc88eaa[0x1] ? 0x1 : 0x0) + (_0xc88eaa[0x2] ? 0x1 : 0x0);
    if (_0x243f04 !== 0x0) {
      if (_0x243f04 === 0x3) {
        _0x2c1ac0(
          _0x12bd5c[0x0],
          _0x4e76ce[0x0],
          _0x12bd5c[0x1],
          _0x4e76ce[0x1],
          _0x12bd5c[0x2],
          _0x4e76ce[0x2],
        );
        continue;
      }
      if (_0x243f04 === 0x1) {
        let _0x33655b = _0xc88eaa[0x0] ? 0x0 : _0xc88eaa[0x1] ? 0x1 : 0x2,
          _0x213410 = (_0x33655b + 0x1) % 0x3,
          _0xa9e03 = (_0x33655b + 0x2) % 0x3,
          _0x2544f3 = _0x1be636(_0x33655b, _0x213410),
          _0x16fcb9 = _0x1be636(_0x33655b, _0xa9e03);
        (_0x2c1ac0(
          _0x12bd5c[_0x33655b],
          _0x4e76ce[_0x33655b],
          _0x2544f3["p"],
          _0x2544f3["n"],
          _0x16fcb9["p"],
          _0x16fcb9["n"],
        ),
          _0x4ec2e5["push"]([_0x2544f3["p"], _0x16fcb9["p"]]));
      } else {
        let _0x570427 = _0xc88eaa[0x0] ? (_0xc88eaa[0x1] ? 0x2 : 0x1) : 0x0,
          _0x521b10 = (_0x570427 + 0x1) % 0x3,
          _0x473ea6 = (_0x570427 + 0x2) % 0x3,
          _0x8b3d5 = _0x1be636(_0x521b10, _0x570427),
          _0x568b6e = _0x1be636(_0x473ea6, _0x570427);
        (_0x2c1ac0(
          _0x12bd5c[_0x521b10],
          _0x4e76ce[_0x521b10],
          _0x12bd5c[_0x473ea6],
          _0x4e76ce[_0x473ea6],
          _0x568b6e["p"],
          _0x568b6e["n"],
        ),
          _0x2c1ac0(
            _0x12bd5c[_0x521b10],
            _0x4e76ce[_0x521b10],
            _0x568b6e["p"],
            _0x568b6e["n"],
            _0x8b3d5["p"],
            _0x8b3d5["n"],
          ),
          _0x4ec2e5["push"]([_0x568b6e["p"], _0x8b3d5["p"]]));
      }
    }
  }
  let _0xc15761 = mt(_0x4ec2e5, _0x424cd7);
  if (_0xc15761 && _0xc15761["positions"]?.["length"]) {
    for (let _0x1837d7 = 0x0; _0x1837d7 < _0xc15761["positions"]["length"]; _0x1837d7++)
      _0x537c8e["push"](_0xc15761["positions"][_0x1837d7]);
    for (let _0x31e8fe = 0x0; _0x31e8fe < _0xc15761["normals"]["length"]; _0x31e8fe++)
      _0x1f4be1["push"](_0xc15761["normals"][_0x31e8fe]);
  }
  return { positions: _0x537c8e, normals: _0x1f4be1 };
}
function Jt(_0x3c77cc, _0xe12590, _0x200051, _0x1538a3) {
  let _0x32d9f6 = tt(_0x1538a3);
  if (!_0x32d9f6 || !_0xe12590 || !Number["isFinite"](_0x200051) || _0x200051 <= 0x1) return null;
  let _0x54ea48 = _0x32d9f6["start"] ? nt(_0xe12590, _0x32d9f6["start"]) : 0x0,
    _0x2fc7ba = _0x32d9f6["end"] ? nt(_0xe12590, _0x32d9f6["end"]) : 0x0;
  if (_0x54ea48 + _0x2fc7ba >= _0x200051 - 0.5) return null;
  let _0x316dbe = _0x3c77cc["index"] ? _0x3c77cc["toNonIndexed"]() : _0x3c77cc["clone"](),
    _0x5ce4bb = _0x316dbe["getAttribute"]("position"),
    _0x122945 = _0x316dbe["getAttribute"]("normal"),
    _0xd3618 = new Array(_0x5ce4bb["count"] * 0x3),
    _0x1e9fa1 = new Array(_0x5ce4bb["count"] * 0x3);
  for (let _0x4f7ad3 = 0x0; _0x4f7ad3 < _0x5ce4bb["count"]; _0x4f7ad3++)
    if (
      ((_0xd3618[_0x4f7ad3 * 0x3] = _0x5ce4bb["getX"](_0x4f7ad3)),
      (_0xd3618[_0x4f7ad3 * 0x3 + 0x1] = _0x5ce4bb["getY"](_0x4f7ad3)),
      (_0xd3618[_0x4f7ad3 * 0x3 + 0x2] = _0x5ce4bb["getZ"](_0x4f7ad3) * _0x200051),
      _0x122945)
    ) {
      let _0x486755 = _0x122945["getX"](_0x4f7ad3),
        _0x884e65 = _0x122945["getY"](_0x4f7ad3),
        _0x4bee43 = _0x122945["getZ"](_0x4f7ad3) / _0x200051,
        _0x45e60a = Math["hypot"](_0x486755, _0x884e65, _0x4bee43) || 0x1;
      ((_0x1e9fa1[_0x4f7ad3 * 0x3] = _0x486755 / _0x45e60a),
        (_0x1e9fa1[_0x4f7ad3 * 0x3 + 0x1] = _0x884e65 / _0x45e60a),
        (_0x1e9fa1[_0x4f7ad3 * 0x3 + 0x2] = _0x4bee43 / _0x45e60a));
    } else
      ((_0x1e9fa1[_0x4f7ad3 * 0x3] = 0x0),
        (_0x1e9fa1[_0x4f7ad3 * 0x3 + 0x1] = 0x0),
        (_0x1e9fa1[_0x4f7ad3 * 0x3 + 0x2] = 0x1));
  _0x316dbe["dispose"]();
  for (let _0x597c4e of ["start", "end"]) {
    let _0x1fcb96 = _0x32d9f6[_0x597c4e];
    if (!_0x1fcb96) continue;
    let _0x5ad344 = pt(_0xe12590, _0x200051, _0x597c4e, _0x1fcb96);
    if (!_0x5ad344) continue;
    let _0x291186 = ht(_0xd3618, _0x1e9fa1, _0x5ad344);
    if (
      ((_0xd3618 = _0x291186["positions"]), (_0x1e9fa1 = _0x291186["normals"]), !_0xd3618["length"])
    )
      return null;
  }
  let _0x5a2825 = new Float32Array(_0xd3618["length"]),
    _0x5614e8 = new Float32Array(_0x1e9fa1["length"]);
  for (let _0x476781 = 0x0; _0x476781 < _0xd3618["length"]; _0x476781 += 0x3) {
    ((_0x5a2825[_0x476781] = _0xd3618[_0x476781]),
      (_0x5a2825[_0x476781 + 0x1] = _0xd3618[_0x476781 + 0x1]),
      (_0x5a2825[_0x476781 + 0x2] = _0xd3618[_0x476781 + 0x2] / _0x200051));
    let _0x40c2cb = _0x1e9fa1[_0x476781],
      _0x54c025 = _0x1e9fa1[_0x476781 + 0x1],
      _0x56639f = _0x1e9fa1[_0x476781 + 0x2] * _0x200051,
      _0x20225a = Math["hypot"](_0x40c2cb, _0x54c025, _0x56639f) || 0x1;
    ((_0x5614e8[_0x476781] = _0x40c2cb / _0x20225a),
      (_0x5614e8[_0x476781 + 0x1] = _0x54c025 / _0x20225a),
      (_0x5614e8[_0x476781 + 0x2] = _0x56639f / _0x20225a));
  }
  let _0x2652a2 = new _0x17d819["BufferGeometry"]();
  return (
    _0x2652a2["setAttribute"]("position", new _0x17d819["BufferAttribute"](_0x5a2825, 0x3)),
    _0x2652a2["setAttribute"]("normal", new _0x17d819["BufferAttribute"](_0x5614e8, 0x3)),
    _0x2652a2["computeBoundingBox"](),
    _0x2652a2["computeBoundingSphere"](),
    _0x2652a2
  );
}
function eo(_0x41adaf) {
  let _0x110991 = tt(_0x41adaf);
  if (!_0x110991) return "";
  let _0x3b2902 = [];
  return (
    _0x110991["start"] && _0x3b2902["push"]("起点\x20" + _0x110991["start"]["angle"] + "°\x20斜切"),
    _0x110991["end"] && _0x3b2902["push"]("终点\x20" + _0x110991["end"]["angle"] + "°\x20斜切"),
    _0x3b2902["join"]("\x20/\x20")
  );
}
var ot = "manual-specification:2026-10-27",
  it = { A: [-0x1, 0x0, 0x0], B: [0x0, -0x1, 0x0], C: [0x1, 0x0, 0x0], D: [0x0, 0x1, 0x0] },
  qe = (_0x1f33b4) => Number["isFinite"](_0x1f33b4) && _0x1f33b4 > 0x0 && _0x1f33b4 <= 0x3e8,
  In = (_0x4a6590) => Number["isFinite"](_0x4a6590) && Math["abs"](_0x4a6590) <= 0xf4240,
  je = (_0x4c8503, _0x4452c8, _0x5f0b0c) => ({
    ownerEntityId: _0x4c8503["id"],
    id: _0x4452c8["id"],
    partNumber: _0x4c8503["partNumber"] || _0x4c8503["name"] || _0x4c8503["id"],
    reason: _0x5f0b0c,
  });
function st(_0x5c1dcb, _0x33d0db, _0x5ddab6, _0x361573) {
  let _0x2af1cd = (_0x5c1dcb["min"][0x0] + _0x5c1dcb["max"][0x0]) / 0x2,
    _0xc4d44e = (_0x5c1dcb["min"][0x1] + _0x5c1dcb["max"][0x1]) / 0x2;
  switch (_0x33d0db) {
    case "A":
      return [_0x5c1dcb["max"][0x0], _0xc4d44e + _0x5ddab6, _0x361573];
    case "B":
      return [_0x2af1cd - _0x5ddab6, _0x5c1dcb["max"][0x1], _0x361573];
    case "C":
      return [_0x5c1dcb["min"][0x0], _0xc4d44e - _0x5ddab6, _0x361573];
    case "D":
      return [_0x2af1cd + _0x5ddab6, _0x5c1dcb["min"][0x1], _0x361573];
    default:
      return null;
  }
}
function yt(_0x1a9f4f, _0x48c5bf, _0x51661f, _0x1b31d3) {
  let _0x5cecb5 = _0xa8180[_0x48c5bf?.["profileGroup"]],
    _0x1c405a = it[_0x51661f];
  if (!_0x5cecb5 || !_0x1c405a || !Number["isFinite"](_0x1b31d3)) return null;
  let _0xcfd403 = _0x1a9f4f?.["bounds"],
    _0x2ba504 = _0xcfd403 && st(_0xcfd403, _0x51661f, _0x1b31d3, 0x0);
  if (!_0x2ba504) return null;
  let _0x4781ae = (_0x48c5bf["slots"] || [])["find"](
    (_0xd77704) =>
      _0xd77704["connectable"] &&
      _0xd77704["profileAttachable"] &&
      _0xd77704["localAxis"]["every"](
        (_0x14a947, _0x4bbd01) => Math["abs"](_0x14a947 + _0x1c405a[_0x4bbd01]) < 0.001,
      ) &&
      Math["hypot"](
        _0xd77704["localPoint"][0x0] - _0x2ba504[0x0],
        _0xd77704["localPoint"][0x1] - _0x2ba504[0x1],
      ) < 0.001,
  );
  if (!_0x4781ae) return null;
  let _0x2b934e = _0x32a65f(_0x1a9f4f, _0x4781ae);
  return Number["isFinite"](_0x2b934e) && _0x2b934e > 0x0
    ? {
        diameter: _0x5cecb5["clearanceDiameterMm"],
        counterboreDiameter: _0x5cecb5["counterboreDiameterMm"],
        counterboreDepth: _0x2b934e,
      }
    : null;
}
function Et(_0x5c49db, _0xb4572b, _0x5459cf) {
  let _0x4a7557 = [],
    _0x3ea7a2 = [],
    _0xa0633f = _0x5c49db["manualMachining"] || [];
  if (!Array["isArray"](_0xa0633f))
    return {
      operations: _0x4a7557,
      issues: [
        {
          ownerEntityId: _0x5c49db["id"],
          partNumber: _0x5c49db["partNumber"] || _0x5c49db["name"] || _0x5c49db["id"],
          reason: "手动加工条目结构无效",
        },
      ],
    };
  if (!_0xa0633f["length"]) return { operations: _0x4a7557, issues: _0x3ea7a2 };
  if (_0xb4572b?.["kind"] !== "profile" || !_0xb4572b["bounds"])
    return {
      operations: _0x4a7557,
      issues: [
        {
          ownerEntityId: _0x5c49db["id"],
          partNumber: _0x5c49db["partNumber"] || _0x5c49db["name"] || _0x5c49db["id"],
          reason: "手动加工只适用于有真实截面的型材",
        },
      ],
    };
  let _0x6d9d07 = _0xb4572b["bounds"],
    _0x3af955 = _0x5459cf?.["profiles"]?.[_0xb4572b["abstractId"]],
    _0x5bf390 = _0xa8180[_0x3af955?.["profileGroup"]];
  for (let _0x2e4a88 of _0xa0633f)
    if (["throughHole", "counterbore"]["includes"](_0x2e4a88["kind"])) {
      let _0x57e3ba = st(_0x6d9d07, _0x2e4a88["face"], _0x2e4a88["offset"], _0x2e4a88["z"]),
        _0x18f870 = it[_0x2e4a88["face"]],
        _0xf52763 = ["A", "C"]["includes"](_0x2e4a88["face"])
          ? _0x6d9d07["max"][0x0] - _0x6d9d07["min"][0x0]
          : _0x6d9d07["max"][0x1] - _0x6d9d07["min"][0x1],
        _0x5ada05 =
          _0x2e4a88["kind"] === "counterbore" && _0x2e4a88["autoSpecification"]
            ? yt(_0xb4572b, _0x3af955, _0x2e4a88["face"], _0x2e4a88["offset"])
            : _0x2e4a88;
      if (!_0x5ada05) {
        _0x3ea7a2["push"](
          je(_0x5c49db, _0x2e4a88, "所选侧面与横偏没有可核实的真实型材槽，无法计算沉孔规格"),
        );
        continue;
      }
      if (
        !_0x57e3ba ||
        !In(_0x2e4a88["offset"]) ||
        !In(_0x2e4a88["z"]) ||
        _0x2e4a88["z"] < 0x0 ||
        _0x2e4a88["z"] > _0x5c49db["length"] ||
        !qe(_0x5ada05["diameter"]) ||
        !qe(_0xf52763) ||
        (_0x2e4a88["kind"] === "counterbore" &&
          (!qe(_0x5ada05["counterboreDiameter"]) ||
            _0x5ada05["counterboreDiameter"] <= _0x5ada05["diameter"] ||
            !qe(_0x5ada05["counterboreDepth"]) ||
            _0x5ada05["counterboreDepth"] > _0xf52763))
      ) {
        _0x3ea7a2["push"](
          je(_0x5c49db, _0x2e4a88, "手动孔坐标、孔径或沉孔深度无效；检查型材改长后的\x20z\x20位置"),
        );
        continue;
      }
      let _0x449e80 = ["A", "C"]["includes"](_0x2e4a88["face"])
          ? [_0x6d9d07["min"][0x1], _0x6d9d07["max"][0x1]]
          : [_0x6d9d07["min"][0x0], _0x6d9d07["max"][0x0]],
        _0x50c475 = ["A", "C"]["includes"](_0x2e4a88["face"]) ? _0x57e3ba[0x1] : _0x57e3ba[0x0],
        _0x444329 =
          (_0x2e4a88["kind"] === "counterbore"
            ? _0x5ada05["counterboreDiameter"]
            : _0x5ada05["diameter"]) / 0x2;
      if (
        _0x2e4a88["z"] < _0x444329 - 0.001 ||
        _0x2e4a88["z"] > _0x5c49db["length"] - _0x444329 + 0.001 ||
        _0x50c475 < _0x449e80[0x0] + _0x444329 - 0.001 ||
        _0x50c475 > _0x449e80[0x1] - _0x444329 + 0.001
      ) {
        _0x3ea7a2["push"](
          je(_0x5c49db, _0x2e4a88, "完整孔口越出型材有限侧面；检查横偏、距端距离与型材长度"),
        );
        continue;
      }
      _0x4a7557["push"]({
        id: _0x2e4a88["id"],
        ownerEntityId: _0x5c49db["id"],
        kind: _0x2e4a88["kind"],
        recipeId: "manual-" + _0x2e4a88["kind"],
        face: _0x2e4a88["face"],
        offset: _0x2e4a88["offset"],
        z: _0x2e4a88["z"],
        localOrigin: _0x57e3ba,
        localAxis: _0x18f870,
        parameters: {
          diameter: _0x5ada05["diameter"],
          depth: _0xf52763,
          ...(_0x2e4a88["kind"] === "counterbore"
            ? {
                secondDiameter: _0x5ada05["counterboreDiameter"],
                secondDepth: _0x5ada05["counterboreDepth"],
              }
            : {}),
        },
        provenance: "manual-specification",
        geometryEffect: "cut",
        sourceHash: ot,
      });
    } else {
      if (_0x2e4a88["kind"] === "tapAnnotation") {
        let _0x168257 =
            _0x2e4a88["thread"] ||
            (_0x5bf390 ? (_0x5bf390["thread"] === "M6" ? "M6x1.0" : "M8x1.25") : null),
          _0x1afc45 = _0x2e4a88["effectiveDepthMm"] ?? 0x3c,
          _0x29f7d5 = _0x2e4a88["localXY"],
          _0x1e6917 = _0x2e4a88["holeKey"]
            ? _0x3af955?.["holes"]?.["find"](
                (_0x599c4d) => _0x599c4d["key"] === _0x2e4a88["holeKey"],
              )
            : null;
        if (
          !["start", "end"]["includes"](_0x2e4a88["end"]) ||
          !Array["isArray"](_0x29f7d5) ||
          _0x29f7d5["length"] !== 0x2 ||
          _0x29f7d5["some"]((_0x508ec6) => !In(_0x508ec6)) ||
          _0x29f7d5[0x0] < _0x6d9d07["min"][0x0] - 0.001 ||
          _0x29f7d5[0x0] > _0x6d9d07["max"][0x0] + 0.001 ||
          _0x29f7d5[0x1] < _0x6d9d07["min"][0x1] - 0.001 ||
          _0x29f7d5[0x1] > _0x6d9d07["max"][0x1] + 0.001 ||
          !["M6x1.0", "M8x1.25"]["includes"](_0x168257) ||
          !qe(_0x1afc45) ||
          _0x1afc45 > _0x5c49db["length"] ||
          (_0x2e4a88["holeKey"] &&
            (!_0x1e6917 ||
              Math["hypot"](
                _0x29f7d5[0x0] - _0x1e6917["localPoint"][0x0],
                _0x29f7d5[0x1] - _0x1e6917["localPoint"][0x1],
              ) > 0.001))
        ) {
          _0x3ea7a2["push"](
            je(_0x5c49db, _0x2e4a88, "端面攻丝位置、螺纹或有效深度无效；检查型材长度"),
          );
          continue;
        }
        _0x4a7557["push"]({
          id: _0x2e4a88["id"],
          ownerEntityId: _0x5c49db["id"],
          kind: "tapAnnotation",
          end: _0x2e4a88["end"] === "start" ? "A" : "B",
          localXY: [..._0x29f7d5],
          ...(_0x2e4a88["holeKey"] ? { holeKey: _0x2e4a88["holeKey"] } : {}),
          thread: _0x168257,
          effectiveDepthMm: _0x1afc45,
          provenance: "manual-specification",
          geometryEffect: "none",
          sourceHash: ot,
        });
      } else _0x3ea7a2["push"](je(_0x5c49db, _0x2e4a88, "未知手动加工类型"));
    }
  return { operations: _0x4a7557, issues: _0x3ea7a2 };
}
function so(_0x5ddb83, _0x4d6227, { ownerIds: _0x47ad8d, recordIds: _0x340d46 } = {}) {
  let _0x1e86a8 = _0x340d46 ? new Set(_0x340d46) : null,
    _0x47a3d1 = _0x47ad8d
      ? new Set(_0x47ad8d)
      : _0x1e86a8
        ? new Set(
            (_0x5ddb83["connections"] || [])
              ["filter"]((_0x19aaa6) => _0x1e86a8["has"](_0x19aaa6["id"]))
              ["flatMap"]((_0x5f466b) =>
                ["end-cap", "floor-mount"]["includes"](_0x5f466b["kind"])
                  ? [_0x5f466b["hostEntityId"]]
                  : _0x5f466b["profileIds"] || [_0x5f466b["srcEntityId"], _0x5f466b["dstEntityId"]],
              ),
          )
        : null,
    _0x451105 = new Map(),
    _0x3f7301 = [],
    _0x461a4b = new Set(),
    _0x3f33d6 = new Map(),
    _0x2450c2 = new Map(),
    _0x8feaeb = new Map(),
    _0x5cc1dc = new Map(_0x5ddb83["entities"]["map"]((_0x5a992f) => [_0x5a992f["id"], _0x5a992f])),
    _0x418c82 = (_0x4a5e26) => Math["round"](_0x4a5e26 * 0x186a0) / 0x186a0,
    _0x5dde94 = (_0x4b8673) =>
      _0x4b8673["localOrigin"]["map"]((_0x1c5098, _0x21300d) =>
        _0x21300d === 0x2 && _0x4b8673["endAnchor"]
          ? _0x1c5098 + _0x5cc1dc["get"](_0x4b8673["ownerEntityId"])["length"]
          : _0x1c5098,
      ),
    _0x26cc22 = (_0x5545d6) => {
      if (!["throughHole", "accessHole", "counterbore"]["includes"](_0x5545d6["kind"])) return null;
      let _0xcc47e0 = _0x5cc1dc["get"](_0x5545d6["ownerEntityId"]),
        _0x400542 = _0x5ddb83["definitions"][_0xcc47e0?.["componentId"]]?.["bounds"],
        _0x137912 = _0x5545d6["parameters"],
        _0x4b9d58 = _0x5545d6["localAxis"],
        _0x2c8db9 = _0x5dde94(_0x5545d6);
      if (!_0x400542 || !_0x137912 || !Array["isArray"](_0x4b9d58) || !Array["isArray"](_0x2c8db9))
        return null;
      let _0x25203e = _0x4b9d58["findIndex"]((_0x3c6a0d) => Math["abs"](_0x3c6a0d) > 0.999);
      if (
        _0x25203e < 0x0 ||
        _0x4b9d58["some"](
          (_0x7487a2, _0x3c50da) => _0x3c50da !== _0x25203e && Math["abs"](_0x7487a2) > 0.0001,
        )
      )
        return null;
      let _0x537e48 = _0x2c8db9[_0x25203e] + _0x4b9d58[_0x25203e] * _0x137912["depth"],
        _0x15d551 = Math["min"](_0x2c8db9[_0x25203e], _0x537e48),
        _0x2f7412 = Math["max"](_0x2c8db9[_0x25203e], _0x537e48);
      return Math["abs"](_0x15d551 - _0x400542["min"][_0x25203e]) > 0.001 ||
        Math["abs"](_0x2f7412 - _0x400542["max"][_0x25203e]) > 0.001
        ? null
        : JSON["stringify"]([
            _0x25203e,
            ..._0x2c8db9["filter"]((_0x34176f, _0xa7aaa7) => _0xa7aaa7 !== _0x25203e)["map"](
              _0x418c82,
            ),
            _0x418c82(_0x15d551),
            _0x418c82(_0x2f7412),
          ]);
    },
    _0x3fe908 = (_0x2543f2) => {
      let _0x50bbfb = _0x2543f2["ownerEntityId"];
      if (_0x47a3d1 && !_0x47a3d1["has"](_0x50bbfb)) return;
      (_0x451105["has"](_0x50bbfb) ||
        (_0x451105["set"](_0x50bbfb, []),
        _0x3f33d6["set"](_0x50bbfb, new Map()),
        _0x2450c2["set"](_0x50bbfb, new Map())),
        _0x8feaeb["has"](_0x50bbfb) || _0x8feaeb["set"](_0x50bbfb, new Map()));
      let _0x3f8d52 = _0x26cc22(_0x2543f2),
        _0x3d528b = _0x3f8d52 && _0x8feaeb["get"](_0x50bbfb)["get"](_0x3f8d52);
      if (
        _0x3d528b &&
        Math["abs"](_0x3d528b["diameter"] - _0x2543f2["parameters"]["diameter"]) > 0.00001
      ) {
        (_0x3f7301["push"]({ ownerEntityId: _0x50bbfb, reason: "同轴贯穿孔存在不同孔径规格" }),
          _0x461a4b["add"](_0x50bbfb));
        return;
      }
      if (
        _0x3d528b &&
        ["throughHole", "accessHole"]["includes"](_0x3d528b["operation"]["kind"]) &&
        ["throughHole", "accessHole"]["includes"](_0x2543f2["kind"])
      ) {
        _0x3d528b["operation"]["sources"]["push"]({
          origin: _0x2543f2["origin"],
          sourceId: _0x2543f2["sourceId"],
        });
        return;
      }
      let _0xd013e6 =
          _0x2543f2["kind"] === "tapAnnotation"
            ? ["tap", _0x2543f2["end"], _0x2543f2["localXY"]]
            : ["cut", _0x5dde94(_0x2543f2), _0x2543f2["localAxis"]],
        _0x150492 = JSON["stringify"](_0xd013e6),
        _0x20657f = ["throughHole", "accessHole"]["includes"](_0x2543f2["kind"])
          ? "throughHole"
          : _0x2543f2["kind"],
        _0x563d7e = JSON["stringify"]([
          _0x20657f,
          _0xd013e6,
          _0x2543f2["parameters"],
          _0x2543f2["thread"],
          _0x2543f2["effectiveDepthMm"],
        ]),
        _0x4f22d1 = _0x2450c2["get"](_0x50bbfb)["get"](_0x150492);
      if (_0x4f22d1 && _0x4f22d1 !== _0x563d7e) {
        (_0x3f7301["push"]({
          ownerEntityId: _0x50bbfb,
          reason: "同一加工位置存在不同孔径、螺纹或深度规格",
        }),
          _0x461a4b["add"](_0x50bbfb));
        return;
      }
      if (
        (_0x2450c2["get"](_0x50bbfb)["set"](_0x150492, _0x563d7e),
        _0x3f33d6["get"](_0x50bbfb)["has"](_0x563d7e))
      ) {
        _0x3f33d6["get"](_0x50bbfb)
          ["get"](_0x563d7e)
          ["sources"]["push"]({ origin: _0x2543f2["origin"], sourceId: _0x2543f2["sourceId"] });
        return;
      }
      let _0x1d6d26 = {
        ..._0x2543f2,
        sources: [{ origin: _0x2543f2["origin"], sourceId: _0x2543f2["sourceId"] }],
      };
      (_0x3f33d6["get"](_0x50bbfb)["set"](_0x563d7e, _0x1d6d26),
        _0x451105["get"](_0x50bbfb)["push"](_0x1d6d26),
        _0x3f8d52 &&
          !_0x3d528b &&
          _0x8feaeb["get"](_0x50bbfb)["set"](_0x3f8d52, {
            diameter: _0x2543f2["parameters"]["diameter"],
            operation: _0x1d6d26,
          }));
    };
  for (let _0x383763 of _0x5ddb83["entities"]) {
    if (
      !_0x383763["manualMachining"]?.["length"] ||
      (_0x47a3d1 && !_0x47a3d1["has"](_0x383763["id"]))
    )
      continue;
    let _0x29fc58 = Et(_0x383763, _0x5ddb83["definitions"][_0x383763["componentId"]], _0x4d6227);
    (_0x3f7301["push"](..._0x29fc58["issues"]),
      _0x29fc58["issues"]["length"] && _0x461a4b["add"](_0x383763["id"]));
    for (let _0x3f5dff of _0x29fc58["operations"])
      _0x3fe908({
        ..._0x3f5dff,
        origin: "manual",
        sourceId: _0x3f5dff["id"],
        operationKey: _0x383763["id"] + ":" + _0x3f5dff["id"],
      });
  }
  for (let _0xf77bb6 of _0x5ddb83["connections"] || []) {
    let _0x454574 = ["end-cap", "floor-mount"]["includes"](_0xf77bb6["kind"])
      ? [_0xf77bb6["hostEntityId"]]
      : _0xf77bb6["profileIds"] || [_0xf77bb6["srcEntityId"], _0xf77bb6["dstEntityId"]];
    if (_0x47a3d1 && !_0x454574["some"]((_0x5d7597) => _0x47a3d1["has"](_0x5d7597))) continue;
    let _0x3f7927 = et(_0x5ddb83, _0xf77bb6, _0x4d6227);
    if (_0x3f7927["state"] !== "valid") {
      (_0x47a3d1 || _0x1e86a8) &&
        _0x3f7301["push"]({
          recordId: _0xf77bb6["id"],
          ownerEntityIds: _0x454574,
          reason: _0x3f7927["reason"],
        });
      continue;
    }
    for (let _0x4b493d of _0xf77bb6["machining"] || [])
      _0x3fe908({
        ..._0x4b493d,
        origin: "connection",
        sourceId: _0xf77bb6["id"],
        operationKey: _0x4b493d["ownerEntityId"] + ":" + _0x4b493d["id"],
      });
  }
  for (let _0x26f62e of _0x461a4b) _0x451105["delete"](_0x26f62e);
  for (let _0x8a15b of _0x451105["values"]())
    _0x8a15b["sort"]((_0x3559e1, _0x2eedb3) => _0x3559e1["id"]["localeCompare"](_0x2eedb3["id"]));
  return {
    operations: [..._0x451105["values"]()]["flat"](),
    byOwner: _0x451105,
    issues: _0x3f7301,
  };
}
export {
  Ut as a,
  Yt as b,
  tt as c,
  nt as d,
  pt as e,
  Zt as f,
  Jt as g,
  eo as h,
  Qn as i,
  xt as j,
  Fn as k,
  jn as l,
  St as m,
  Ht as n,
  Vt as o,
  Dt as p,
  Zn as q,
  et as r,
  ot as s,
  yt as t,
  Et as u,
  so as v,
};
