import { a as _0x170d7f } from "./chunk-UF3HUQNU.js";
import { a as _0x1e5eb7, b as _0x8b5189 } from "./chunk-ZHDFT73S.js";
import { l as _0x3cc197 } from "./chunk-T6ASGOGU.js";
import { m as _0x1f689d } from "./chunk-XMH4N5LU.js";
import {
  J as _0x4e4378,
  K as _0x5d1d0d,
  Kb as _0x55acd5,
  Lb as _0x2d70a2,
  M as _0x38f0ae,
  Mb as _0x109cd3,
  Nb as _0x1675ba,
  O as _0x2be707,
  Ob as _0x5cf6e4,
  P as _0x24242f,
  Pb as _0x5f4d59,
} from "./chunk-WOMNMX6Q.js";
import { c as _0x163fc4 } from "./chunk-EFCIVH6J.js";
import * as _0x17e845 from "three";
import * as _0x285533 from "three";
var Ut = new _0x285533["Vector3"](0x0, 0x0, 0x1),
  $e = (_0x5238e3) => new _0x285533["Vector3"](..._0x5238e3),
  N = (_0x5e5192) => Math["round"](Number(_0x5e5192) * 0x2) / 0x2,
  nt = (_0x2f1da1, _0x4048d2, _0x26e984 = 1.2) => Math["abs"](_0x2f1da1 - _0x4048d2) <= _0x26e984,
  Me = (_0x125fe1, _0x2735a4) => {
    let _0x4d9150 = _0x125fe1["map"]((_0x7ff81c) => _0x7ff81c["dot"](_0x2735a4));
    return [Math["min"](..._0x4d9150), Math["max"](..._0x4d9150)];
  },
  $t = (_0x3d280e, _0x5c77fd) =>
    Math["min"](_0x3d280e[0x1], _0x5c77fd[0x1]) - Math["max"](_0x3d280e[0x0], _0x5c77fd[0x0]),
  Zt = (_0x35701f) => {
    let _0x42c42a = String(_0x35701f?.["abstractId"] || "")["match"](/^PROF(20|30|40)-/);
    if (_0x42c42a) return Number(_0x42c42a[0x1]);
    let _0x309446 = _0x35701f?.["bounds"] || _0x35701f?.["meshData"]?.["bounds"];
    if (!_0x309446) return 0x1e;
    let _0x39be66 = Math["round"](_0x309446["max"][0x0] - _0x309446["min"][0x0]);
    return [0x14, 0x1e, 0x28]["includes"](_0x39be66) ? _0x39be66 : 0x1e;
  };
function zt(_0x47c89b) {
  return _0x47c89b["entities"]
    ["filter"](
      (_0x52e9a5) =>
        _0x52e9a5["type"] === "component" &&
        !_0x52e9a5["hidden"] &&
        _0x47c89b["definitions"][_0x52e9a5["componentId"]]?.["kind"] === "profile" &&
        Number["isFinite"](_0x52e9a5["length"]) &&
        _0x52e9a5["length"] > 0x0,
    )
    ["map"]((_0x4e11a3) => {
      let _0x79649e = _0x47c89b["definitions"][_0x4e11a3["componentId"]],
        _0x175ef0 = _0x2be707(_0x4e11a3, _0x79649e),
        _0x47f33a = [
          ..._0x24242f(_0x4e11a3, _0x79649e, 0x0, _0x175ef0),
          ..._0x24242f(_0x4e11a3, _0x79649e, 0x1, _0x175ef0),
        ];
      return {
        entity: _0x4e11a3,
        def: _0x79649e,
        frame: _0x175ef0,
        corners: _0x47f33a,
        size: Zt(_0x79649e),
      };
    });
}
function Yt(_0x1a9c34, _0x878ac2, _0xf96f99, _0x2260dd) {
  let _0x1b5215 = _0x2260dd["clone"]()["sub"](_0xf96f99),
    _0x5acf84 = _0x163fc4(_0x1b5215["length"]());
  if (_0x5acf84 < 0xa) throw Error("自动生成的侧纵梁长度不足\x2010\x20mm");
  let _0x5dbcaa = _0x1b5215["normalize"](),
    _0x3aa2f5 = new _0x285533["Quaternion"]()["setFromUnitVectors"](
      new _0x285533["Vector3"](0x0, 0x0, 0x1),
      _0x5dbcaa,
    ),
    _0x584a9e = _0x1a9c34["definitions"][_0x878ac2];
  return {
    id: crypto["randomUUID"](),
    type: "component",
    componentId: _0x878ac2,
    name: _0x584a9e?.["name"] || "铝型材",
    position: _0xf96f99["toArray"]()["map"](
      (_0x1ffa46) => Math["round"](_0x1ffa46 * 0x2710) / 0x2710,
    ),
    quaternion: _0x3aa2f5["toArray"](),
    length: _0x5acf84,
    hidden: !0x1,
    locked: !0x1,
  };
}
function mt(_0x5d566b, _0x1d4027) {
  let _0x45161a = $e(_0x1d4027["axes"]["u"]),
    _0x524847 = $e(_0x1d4027["axes"]["v"]),
    _0xd05e01 = $e(_0x1d4027["axes"]["n"]),
    _0x3d79eb = zt(_0x5d566b),
    _0x3a2dea = new Map(_0x3d79eb["map"]((_0x339a25) => [_0x339a25["entity"]["id"], _0x339a25])),
    _0x2777b1 = _0x3a2dea["get"](_0x1d4027["profileIds"][0x3]),
    _0x578ce1 = _0x3a2dea["get"](_0x1d4027["profileIds"][0x1]),
    _0xe5689e =
      _0x2777b1?.["size"] ||
      _0x578ce1?.["size"] ||
      Math["round"](_0x1d4027["borderWidths"]?.["left"] || 0x1e),
    _0x883c48 =
      _0x2777b1?.["entity"]["componentId"] ||
      _0x578ce1?.["entity"]["componentId"] ||
      _0x3d79eb[0x0]?.["entity"]["componentId"],
    _0x202d09 = (_0x715337) => ({
      m: _0x715337,
      u: Me(_0x715337["corners"], _0x45161a),
      v: Me(_0x715337["corners"], _0x524847),
      n: Me(_0x715337["corners"], _0xd05e01),
    }),
    [_0x1089c3, _0x3f0655, _0x3c1b44, _0x449a6c] = _0x1d4027["inner"],
    _0x3b4d24 = _0x2777b1
      ? Me(_0x2777b1["corners"], _0x45161a)
      : [_0x1089c3 - _0xe5689e, _0x1089c3],
    _0x56e239 = _0x578ce1
      ? Me(_0x578ce1["corners"], _0x45161a)
      : [_0x3f0655, _0x3f0655 + _0xe5689e],
    _0x4799f5 = (_0x3b4d24[0x0] + _0x3b4d24[0x1]) / 0x2,
    _0x491b75 = (_0x56e239[0x0] + _0x56e239[0x1]) / 0x2,
    _0x3aed38 = _0x1d4027["plane"],
    _0x4f1b5b = _0x2777b1 ? Me(_0x2777b1["corners"], _0xd05e01)[0x0] : _0x3aed38 - _0xe5689e,
    _0x262fbc = _0x3d79eb["filter"](
      (_0x539f15) => Math["abs"](_0x539f15["frame"]["axis"]["dot"](Ut)) > 0.999,
    )["map"](_0x202d09),
    _0x4d5aad = (_0x154cac) =>
      _0x262fbc["filter"](
        (_0x76b66b) =>
          _0x76b66b["m"]["entity"]["id"] !== _0x2777b1?.["entity"]["id"] &&
          _0x76b66b["m"]["entity"]["id"] !== _0x578ce1?.["entity"]["id"],
      )
        ["filter"]((_0xc6f59d) =>
          nt(
            (_0xc6f59d["u"][0x0] + _0xc6f59d["u"][0x1]) / 0x2,
            _0x154cac,
            Math["max"](_0xe5689e * 0.6, 0x8),
          ),
        )
        ["filter"](
          (_0x5707cf) =>
            $t(_0x5707cf["v"], [_0x3c1b44, _0x449a6c]) >
            Math["min"](0x64, (_0x449a6c - _0x3c1b44) * 0.3),
        )
        ["filter"]((_0x49ff50) => _0x49ff50["n"][0x1] < _0x4f1b5b - 0x78)
        ["sort"]((_0x104550, _0x493eec) => _0x493eec["n"][0x1] - _0x104550["n"][0x1])[0x0] || null,
    _0x469588 = _0x4d5aad(_0x4799f5),
    _0x56a058 = _0x4d5aad(_0x491b75),
    _0x1e68e8 = _0x3d79eb["filter"](
      (_0x3562aa) => Math["abs"](_0x3562aa["frame"]["axis"]["dot"](_0xd05e01)) > 0.999,
    )["map"](_0x202d09),
    _0x4a937d = (_0x20425a) =>
      _0x1e68e8["filter"](
        (_0x1c3ad5) =>
          nt(
            (_0x1c3ad5["u"][0x0] + _0x1c3ad5["u"][0x1]) / 0x2,
            _0x20425a,
            Math["max"](_0xe5689e * 0.6, 0x8),
          ) &&
          _0x1c3ad5["n"][0x1] <= _0x3aed38 + 0x2 &&
          _0x1c3ad5["n"][0x0] < _0x4f1b5b - 0x78,
      ),
    _0x27a3b4 = _0x4a937d(_0x4799f5),
    _0x4d0754 = _0x4a937d(_0x491b75),
    _0x3bd096 = 0x1f4,
    _0x5e9761 = null,
    _0x2527aa = !0x1;
  if (_0x469588 && _0x56a058 && nt(_0x469588["n"][0x0], _0x56a058["n"][0x0], 0x5)) {
    let _0x4c8733 = Math["min"](_0x469588["n"][0x0], _0x56a058["n"][0x0]);
    ((_0x5e9761 = Math["max"](_0x469588["n"][0x1], _0x56a058["n"][0x1])),
      (_0x3bd096 = N(_0x3aed38 - _0x4c8733)),
      (_0x2527aa = !0x0));
  } else {
    if (_0x469588 || _0x56a058) {
      let _0x57e974 = _0x469588 || _0x56a058;
      ((_0x5e9761 = _0x57e974["n"][0x1]),
        (_0x3bd096 = N(_0x3aed38 - _0x57e974["n"][0x0])),
        (_0x2527aa = !0x0));
    } else {
      if (_0x27a3b4["length"] || _0x4d0754["length"]) {
        let _0x5ae33b = [..._0x27a3b4, ..._0x4d0754],
          _0x13d63a = Math["min"](..._0x5ae33b["map"]((_0x3453b0) => _0x3453b0["n"][0x0]));
        _0x3bd096 = N(_0x3aed38 - _0x13d63a);
      }
    }
  }
  let _0x3e80a0 = Math["max"](0x130, N(_0x3bd096 - _0xe5689e)),
    _0x3243fd = _0x5e9761 !== null ? N(_0x4f1b5b - _0x5e9761) : null;
  return {
    profileSize: _0xe5689e,
    profileComponentId: _0x883c48,
    cabinetTotalDepth: _0x3bd096,
    autoDepth: _0x3e80a0,
    hasRearPosts: _0x2527aa,
    frontFaceN: _0x3aed38,
    frontBackN: _0x4f1b5b,
    rearFrontN: _0x5e9761,
    maxRailSpan: _0x3243fd,
    leftUCenter: _0x4799f5,
    rightUCenter: _0x491b75,
    openingWidth: N(_0x1d4027["openingWidth"]),
    openingHeight: N(_0x1d4027["openingHeight"]),
  };
}
function Qt(_0x34701a, _0x42b984) {
  let _0x2602a9 = [..._0x4e4378]["reverse"]();
  for (let _0x429b85 of _0x2602a9)
    if (_0x429b85 + 0x4 <= _0x34701a + 0.15 && _0x429b85 <= _0x42b984 + 0.15) return _0x429b85;
  return null;
}
function _t(_0x361dd8, _0x130f9d, _0x1a2e1f = {}) {
  let _0xe8ed2e = _0x1a2e1f["kind"] === "aluminum-acrylic" ? "aluminum-acrylic" : "wood",
    _0x566710 =
      Array["isArray"](_0x1a2e1f["slotHeights"]) && _0x1a2e1f["slotHeights"]["length"]
        ? _0x1a2e1f["slotHeights"]
            ["map"]((_0x104295) => N(Number(_0x104295) || 0x0))
            ["filter"]((_0x39c7c9) => _0x39c7c9 > 0x0)
        : null,
    _0x3293d6 = _0x566710
      ? Math["max"](0x1, Math["min"](0xa, _0x566710["length"]))
      : Math["max"](0x1, Math["min"](0xa, Math["round"](Number(_0x1a2e1f["count"]) || 0x1))),
    _0xf66e7 = mt(_0x361dd8, _0x130f9d),
    _0x16898f = _0xf66e7["profileSize"],
    _0x4dba3a = $e(_0x130f9d["axes"]["u"]),
    _0x45b521 = $e(_0x130f9d["axes"]["v"]),
    _0xa62285 = $e(_0x130f9d["axes"]["n"]),
    _0x125397 = _0xa62285["clone"]()["negate"](),
    [_0x5489fa, , _0x33df98, _0x2a574c] = _0x130f9d["inner"],
    _0x55bf44 = N(_0x130f9d["openingWidth"]),
    _0x2aca70 = (_0xddd1bd) =>
      Math["round"](Math["max"](0x0, Math["min"](0x64, Number(_0xddd1bd) || 0x0)) * 0x2) / 0x2,
    _0x218088 = _0x2aca70(_0x1a2e1f["topGap"] ?? 0x5),
    _0x521475 = _0x2aca70(_0x1a2e1f["bottomGap"] ?? 0x5),
    _0xf54086 = _0x3293d6 > 0x1 ? _0x2aca70(_0x1a2e1f["interGap"] ?? 0x3) : 0x0,
    _0x556209 = N(_0x33df98 + _0x521475),
    _0x2a6918 = N(_0x2a574c - _0x218088),
    _0x22aafb = N(_0x2a6918 - _0x556209),
    _0x22254a = N(_0x22aafb - _0xf54086 * (_0x3293d6 - 0x1)),
    _0x3cd040 = _0xe8ed2e === "aluminum-acrylic" ? 0x4f : 0x32,
    _0x4e977c;
  if (_0x566710 && _0x566710["length"] === _0x3293d6) {
    let _0x5595c = _0x566710["reduce"]((_0xcac7c3, _0x3a97e9) => _0xcac7c3 + _0x3a97e9, 0x0);
    if (Math["abs"](_0x5595c - _0x22254a) > 0x1 && _0x5595c > 0x0) {
      _0x4e977c = _0x566710["map"]((_0xafdbf5) => N((_0xafdbf5 / _0x5595c) * _0x22254a));
      let _0x29f82e = N(
        _0x22254a - _0x4e977c["reduce"]((_0x44e1f0, _0x48e08d) => _0x44e1f0 + _0x48e08d, 0x0),
      );
      _0x4e977c[0x0] = N(_0x4e977c[0x0] + _0x29f82e);
    } else _0x4e977c = [..._0x566710];
  } else {
    let _0x2ec63c = N(_0x22254a / _0x3293d6);
    _0x4e977c = Array["from"]({ length: _0x3293d6 }, () => _0x2ec63c);
    let _0x538f41 = N(
      _0x22254a - _0x4e977c["reduce"]((_0xe7776, _0x3e1637) => _0xe7776 + _0x3e1637, 0x0),
    );
    _0x4e977c[_0x3293d6 - 0x1] = N(_0x4e977c[_0x3293d6 - 0x1] + _0x538f41);
  }
  for (let _0x1e6fed = 0x0; _0x1e6fed < _0x4e977c["length"]; _0x1e6fed++)
    if (_0x4e977c[_0x1e6fed] < _0x3cd040)
      throw Error(
        "第\x20" +
          (_0x1e6fed + 0x1) +
          "\x20层抽屉高度\x20" +
          _0x4e977c[_0x1e6fed] +
          "\x20mm\x20不足最小要求\x20" +
          _0x3cd040 +
          "\x20mm，请调整高度或减少抽屉数量",
      );
  let _0x5b2137 =
    _0x1a2e1f["depthMode"] === "custom"
      ? N(Number(_0x1a2e1f["customDepth"]))
      : _0xf66e7["autoDepth"];
  if (!Number["isFinite"](_0x5b2137) || _0x5b2137 < 0x130)
    throw Error(
      "抽屉深度\x20" + (_0x5b2137 || 0x0) + "\x20mm\x20不足最小要求\x20304\x20mm，请增大抽屉深度",
    );
  let _0x13289f = _0x5b2137,
    _0x150ff9 = Math["max"](0x12c, N(_0x13289f - 0x14)),
    _0x5cb967 = Qt(_0x13289f, _0x150ff9);
  if (!_0x5cb967)
    throw Error(
      "抽屉深度\x20" +
        _0x13289f +
        "\x20mm\x20无法匹配\x20300\x20mm\x20及以上的标准滑轨，请增大深度至\x20320\x20mm\x20以上",
    );
  let _0x571705 =
      _0xf66e7["maxRailSpan"] && _0xf66e7["maxRailSpan"] >= 0xc8
        ? _0xf66e7["maxRailSpan"]
        : N(Math["max"](_0x13289f - _0x16898f, _0x5cb967 + 0x14, 0x12c)),
    _0x57ad41 = [],
    _0x4dc88 = [],
    _0x5d2d65 = _0x5cb967,
    _0x5439ff = (_0x37e361, _0x158e08) => {
      let _0x57d75f = zt(_0x361dd8)
          ["filter"](
            (_0x5855c5) => Math["abs"](_0x5855c5["frame"]["axis"]["dot"](_0xa62285)) > 0.999,
          )
          ["map"]((_0x1c90d1) => ({
            m: _0x1c90d1,
            u: Me(_0x1c90d1["corners"], _0x4dba3a),
            v: Me(_0x1c90d1["corners"], _0x45b521),
            n: Me(_0x1c90d1["corners"], _0xa62285),
          }))
          ["filter"]((_0x511ebf) =>
            nt(
              (_0x511ebf["u"][0x0] + _0x511ebf["u"][0x1]) / 0x2,
              _0x37e361,
              Math["max"](_0x16898f * 0.6, 0x8),
            ),
          )
          ["filter"](
            (_0x1ab922) =>
              _0x1ab922["n"][0x1] <= _0xf66e7["frontFaceN"] + 0x2 &&
              _0x1ab922["n"][0x0] < _0xf66e7["frontBackN"] - 0x78,
          ),
        _0x463091 = _0x158e08 - _0x16898f / 0x2 + 0.5,
        _0x1dfe81 = _0x158e08 + _0x16898f / 0x2 - 0.5,
        _0x5def7d = _0x57d75f["filter"]((_0x4f8ecb) => {
          let _0x112619 = (_0x4f8ecb["v"][0x0] + _0x4f8ecb["v"][0x1]) / 0x2;
          return (
            Math["abs"](_0x112619 - _0x158e08) <= 0x6 ||
            $t(_0x4f8ecb["v"], [_0x463091, _0x1dfe81]) > 0x1
          );
        })["sort"](
          (_0x4ba8da, _0x462b23) =>
            Math["abs"]((_0x4ba8da["v"][0x0] + _0x4ba8da["v"][0x1]) / 0x2 - _0x158e08) -
            Math["abs"]((_0x462b23["v"][0x0] + _0x462b23["v"][0x1]) / 0x2 - _0x158e08),
        )[0x0];
      if (_0x5def7d) {
        let _0x15e0ee = _0x5def7d["m"]["frame"]["axis"]["dot"](_0x125397) > 0x0 ? "start" : "end";
        return {
          id: _0x5def7d["m"]["entity"]["id"],
          centerZ: (_0x5def7d["v"][0x0] + _0x5def7d["v"][0x1]) / 0x2,
          front: _0x15e0ee,
        };
      }
      if (!_0xf66e7["profileComponentId"])
        throw Error("无法识别框架型材型号，不能自动补齐滑轨侧纵梁");
      let _0x199f9c = _0x4dba3a["clone"]()
          ["multiplyScalar"](_0x37e361)
          ["addScaledVector"](_0x45b521, _0x158e08)
          ["addScaledVector"](_0xa62285, _0xf66e7["frontBackN"]),
        _0x518334 = _0x199f9c["clone"]()["addScaledVector"](_0x125397, _0x571705),
        _0x2f28d3 = Yt(_0x361dd8, _0xf66e7["profileComponentId"], _0x199f9c, _0x518334);
      return (
        _0x361dd8["entities"]["push"](_0x2f28d3),
        _0x57ad41["push"](_0x2f28d3["id"]),
        { id: _0x2f28d3["id"], centerZ: _0x158e08, front: "start" }
      );
    },
    _0xc8488a = new _0x285533["Quaternion"]()["setFromRotationMatrix"](
      new _0x285533["Matrix4"]()["makeBasis"](_0x4dba3a, _0x125397, _0x45b521),
    ),
    _0x3a9e64 = _0x556209,
    _0x2a54c2 = [];
  for (let _0x321840 = 0x0; _0x321840 < _0x3293d6; _0x321840++) {
    let _0x1f5a16 = _0x4e977c[_0x321840],
      _0x3f9432 = N(_0x3a9e64),
      _0xc984cd = _0x321840 === _0x3293d6 - 0x1 ? _0x2a6918 : N(_0x3f9432 + _0x1f5a16);
    if (((_0x3a9e64 = N(_0xc984cd + _0xf54086)), _0xe8ed2e === "wood")) {
      let _0x4ba7f5 = { ...(_0x1a2e1f["woodFields"] || {}) },
        _0x1d9c26 = _0x4ba7f5["constructionMode"] || "five_board_mixed",
        _0x40a4b6 = 0xa,
        _0x55b00e = {
          kind: "wood",
          joinery: "tenon",
          version: 0x4,
          openingWidth: _0x55bf44,
          openingHeight: _0x1f5a16,
          openingDepth: _0x13289f,
          boxDepth: _0x150ff9,
          slideLength: _0x5cb967,
          mountProfileSize: _0x16898f,
          railSetback: _0x16898f,
          autoDualBeam: !0x0,
          centeredSideRails: !0x0,
          boardThickness: _0x4ba7f5["boardThickness"] ?? 0x12,
          boxMarginBottom: _0x4ba7f5["boxMarginBottom"] ?? _0x40a4b6,
          boxMarginTop: _0x4ba7f5["boxMarginTop"] ?? _0x40a4b6,
          ..._0x4ba7f5,
          constructionMode: _0x1d9c26,
        },
        _0x2a2481 = _0x38f0ae(_0x55b00e),
        _0x2c5bba = Object["values"](_0x2a2481["definitions"])[0x0],
        _0x30528e = _0x2c5bba["meshData"]["parts"]["find"](
          (_0x483479) =>
            _0x483479["role"] === "slide" &&
            _0x483479["drawerStage"] === "cabinet" &&
            _0x483479["side"] === "left",
        ),
        _0x769a49 = _0x30528e
          ? _0x30528e["positions"]["filter"]((_0x2ca7a1, _0x4ceaa7) => _0x4ceaa7 % 0x3 === 0x2)
          : [_0x1f5a16 * 0.45],
        _0xf96a72 = (Math["min"](..._0x769a49) + Math["max"](..._0x769a49)) / 0x2,
        _0x2bb959 = Math["max"](
          _0x33df98 + _0x16898f / 0x2,
          Math["min"](_0x2a574c - _0x16898f / 0x2, N(_0x3f9432 + _0xf96a72)),
        ),
        _0x238322 = _0x5439ff(_0xf66e7["leftUCenter"], _0x2bb959, _0x3f9432, _0xc984cd),
        _0x1f2298 = _0x5439ff(_0xf66e7["rightUCenter"], _0x238322["centerZ"], _0x3f9432, _0xc984cd),
        _0x4bd848 = (_0x238322["centerZ"] + _0x1f2298["centerZ"]) / 0x2,
        _0x232908 = _0x2c5bba["bounds"],
        _0x3f81b2 = _0x4dba3a["clone"]()
          ["multiplyScalar"](_0x5489fa)
          ["addScaledVector"](_0xa62285, _0xf66e7["frontFaceN"]),
        _0x3652d3 = new _0x285533["Vector3"](_0x232908["min"][0x0], _0x232908["min"][0x1], 0x0)[
          "applyQuaternion"
        ](_0xc8488a),
        _0x404012 = _0x3f81b2["sub"](_0x3652d3);
      _0x404012["z"] = N(_0x3f9432);
      let _0x5bb688 = _0x361dd8["definitions"][_0x2c5bba["id"]];
      if (_0x5bb688 && _0x5bb688["meshHash"] !== _0x2c5bba["meshHash"])
        throw Error("抽屉组件定义冲突");
      _0x361dd8["definitions"][_0x2c5bba["id"]] = _0x2c5bba;
      let _0x285bb5 = {
        ..._0x2a2481["entities"][0x0],
        id: crypto["randomUUID"](),
        position: _0x404012["toArray"](),
        quaternion: _0xc8488a["toArray"](),
        drawer: {
          ..._0x2a2481["entities"][0x0]["drawer"],
          apertureId: _0x130f9d["id"],
          slideSelection: "automatic",
        },
      };
      if (
        (_0x361dd8["entities"]["push"](_0x285bb5),
        _0x4dc88["push"](_0x285bb5["id"]),
        _0x1a2e1f["handleStyleId"] && _0x1a2e1f["handleStyleId"] !== "none")
      ) {
        let _0xc13c4f = _0x3cc197(_0x361dd8, _0x285bb5, {
          styleId: _0x1a2e1f["handleStyleId"],
          color: _0x1a2e1f["handleColor"] || "silver",
        });
        _0xc13c4f && _0x2a54c2["push"](_0xc13c4f["id"]);
      }
      _0x5d2d65 = _0x2a2481["dimensions"]["slideLength"];
    } else {
      let _0x5babb3 = Math["max"](
          _0x33df98 + _0x16898f / 0x2,
          Math["min"](_0x2a574c - _0x16898f / 0x2, N(_0x3f9432 + 0xa)),
        ),
        _0x28c6a9 = _0x5439ff(_0xf66e7["leftUCenter"], _0x5babb3, _0x3f9432, _0xc984cd),
        _0x132bb8 = _0x5439ff(_0xf66e7["rightUCenter"], _0x28c6a9["centerZ"], _0x3f9432, _0xc984cd),
        _0x59d4d9 = N((_0x28c6a9["centerZ"] + _0x132bb8["centerZ"]) / 0x2 - 0xa),
        _0x3c57b6 = Math["max"](0x48, N(_0xc984cd - _0x59d4d9)),
        _0x39a0f1 = N(_0x3c57b6 + 0x10),
        _0x4cce13 = {
          kind: "aluminum-acrylic",
          version: 0x4,
          openingWidth: _0x55bf44,
          openingHeight: _0x39a0f1,
          supportCount: Math["max"](
            0x4,
            Math["min"](0x28, Math["round"](Number(_0x1a2e1f["supportCount"]) || 0x4)),
          ),
          sideClearance: 0xd,
          ...(_0x1a2e1f["front"] || {}),
        },
        _0xd8bd9c = _0x109cd3(_0x361dd8, _0x28c6a9["id"], _0x132bb8["id"], {
          front: _0x28c6a9["front"] || "start",
          datum: _0xf66e7["hasRearPosts"] ? "front-face" : "rail-end",
          openingHeight: _0x39a0f1,
          boxHeight: _0x5d1d0d(_0x4cce13),
          sideClearance: 0xd,
        }),
        _0x4d8642 = N(Math["min"](_0x13289f, _0xd8bd9c["frameDepth"])),
        _0x28d9b6 = Math["max"](0x12c, N(_0x4d8642 - 0x14)),
        _0x15a812 = null;
      for (let _0x27bd50 of [..._0x4e4378]["reverse"]())
        if (!(_0x27bd50 + 0x4 > _0x4d8642 + 0.15 || _0x27bd50 > _0x28d9b6 + 0.15))
          try {
            let _0x538c38 = _0x38f0ae({
                ..._0x4cce13,
                openingDepth: _0x4d8642,
                boxDepth: _0x28d9b6,
                slideLength: _0x27bd50,
                mountProfileSize: _0xd8bd9c["mountProfileSize"],
                railSetback: _0xd8bd9c["railSetback"],
              }),
              _0x2f159d = Object["values"](_0x538c38["definitions"])[0x0],
              _0x533abb = _0x109cd3(_0x361dd8, _0x28c6a9["id"], _0x132bb8["id"], {
                front: _0xd8bd9c["mount"]["front"],
                datum: _0xd8bd9c["mount"]["datum"] || "rail-end",
                slideLength: _0x27bd50,
                openingDepth: _0x4d8642,
                openingHeight: _0x538c38["dimensions"]["openingHeight"],
                boxHeight: _0x538c38["dimensions"]["boxHeight"],
                railSetback: _0xd8bd9c["railSetback"],
                mountingStations: _0x55acd5(_0x2f159d),
                sideClearance: _0x538c38["dimensions"]["sideClearance"],
              });
            _0x15a812 = { resolved: _0x538c38, mount: _0x533abb };
            break;
          } catch (_0x8b6e84) {
            if (!/固定轨.*孔|安装孔|纵向孔/["test"](_0x8b6e84["message"])) throw _0x8b6e84;
          }
      if (!_0x15a812)
        throw Error(
          "第\x20" +
            (_0x321840 + 0x1) +
            "\x20个铝框抽屉深度\x20" +
            _0x4d8642 +
            "\x20mm\x20与侧纵梁孔位无法安装\x20300\x20mm\x20及以上标准滑轨",
        );
      for (let [_0x484651, _0x3fedf4] of Object["entries"](_0x15a812["resolved"]["definitions"])) {
        let _0x113d7d = _0x361dd8["definitions"][_0x484651];
        if (_0x113d7d && _0x113d7d["meshHash"] !== _0x3fedf4["meshHash"])
          throw Error("抽屉组件定义冲突");
        _0x361dd8["definitions"][_0x484651] = _0x3fedf4;
      }
      let _0x4fd0fb = {
        ..._0x15a812["resolved"]["entities"][0x0],
        id: crypto["randomUUID"](),
        position: _0x15a812["mount"]["position"],
        quaternion: _0x15a812["mount"]["quaternion"],
        mount: { ..._0x15a812["mount"]["mount"], apertureId: _0x130f9d["id"] },
        drawer: {
          ..._0x15a812["resolved"]["entities"][0x0]["drawer"],
          apertureId: _0x130f9d["id"],
          slideSelection: "automatic",
        },
      };
      if (
        (_0x361dd8["entities"]["push"](_0x4fd0fb),
        _0x4dc88["push"](_0x4fd0fb["id"]),
        _0x1a2e1f["handleStyleId"] && _0x1a2e1f["handleStyleId"] !== "none")
      ) {
        let _0x38f87f = _0x3cc197(_0x361dd8, _0x4fd0fb, {
          styleId: _0x1a2e1f["handleStyleId"],
          color: _0x1a2e1f["handleColor"] || "silver",
        });
        _0x38f87f && _0x2a54c2["push"](_0x38f87f["id"]);
      }
      _0x5d2d65 = _0x15a812["resolved"]["dimensions"]["slideLength"];
    }
  }
  return {
    drawerIds: _0x4dc88,
    handleIds: _0x2a54c2,
    createdRailIds: _0x57ad41,
    slideLength: _0x5d2d65,
    openingDepth: _0x13289f,
    boxDepth: _0x150ff9,
    count: _0x3293d6,
    slotHeights: _0x4e977c,
    cabinetTotalDepth: _0xf66e7["cabinetTotalDepth"],
    profileSize: _0x16898f,
  };
}
var Kt = [
    ["six_board_open", "六板\x20·\x20明榫"],
    ["six_board_hidden", "六板\x20·\x20暗榫（插件已关闭自动生成）"],
    ["five_board_mixed", "五板\x20·\x20抽面直连"],
  ],
  Lt = [
    ["none", "普通抽面"],
    ["top_notch", "顶部扣手缺口"],
    ["slot_150x40", "贯通手孔"],
    ["bevel_45", "45°\x20斜切"],
    ["push_to_open", "按压开启"],
  ];
function Wt(
  _0x54b199,
  _0x177cd9,
  { allowProduction: _0x16543f = !0x1, form: _0x48c12b = null } = {},
) {
  let _0x243a14 = (_0x1711fc) =>
    (_0x48c12b || _0x54b199["closest"]?.("form"))?.["elements"]?.[_0x1711fc] ||
    _0x54b199["querySelector"]("[name=\x22" + _0x1711fc + "\x22]");
  if (_0x16543f) {
    let _0x55010e = _0x177cd9(
      "select",
      { name: "productionRecipe", "aria-label": "生产板件核验预设" },
      _0x177cd9("option", { value: "", text: "按当前参数生成\x20·\x20插件规则轮廓" }),
      _0x177cd9("option", {
        value: "marine-v4-open-500-notch",
        text: "插件核验预设\x20·\x20500\x20×\x20220\x20×\x20450，15\x20mm，顶部缺口",
      }),
      _0x177cd9("option", {
        value: "marine-v4-open-650",
        text: "插件核验预设\x20·\x20650\x20×\x20280\x20×\x20550，18\x20mm，普通抽面",
      }),
    );
    ((_0x55010e["onchange"] = () => {
      let _0x410d27 = {
        "marine-v4-open-500-notch": {
          openingWidth: 0x1f4,
          openingHeight: 0xdc,
          openingDepth: 0x1c6,
          slideLength: 0x1c2,
          boardThickness: 0xf,
          handleStyle: "top_notch",
        },
        "marine-v4-open-650": {
          openingWidth: 0x28a,
          openingHeight: 0x118,
          openingDepth: 0x22a,
          slideLength: 0x226,
          boardThickness: 0x12,
          handleStyle: "none",
        },
      }[_0x55010e["value"]];
      if (!_0x410d27) return;
      for (let [_0x516924, _0x26ed6d] of Object["entries"](_0x410d27)) {
        let _0xa8062f = _0x243a14(_0x516924);
        _0x516924 !== "openingWidth" && _0xa8062f && (_0xa8062f["value"] = _0x26ed6d);
      }
      let _0x248fc3 = _0x243a14("constructionMode"),
        _0x37a88d = _0x243a14("handleStyle");
      (_0x248fc3 && (_0x248fc3["value"] = "six_board_open"),
        _0x37a88d?.["dispatchEvent"](new Event("change", { bubbles: !0x0 })));
    }),
      _0x54b199["append"](
        _0x177cd9("label", {}, _0x177cd9("span", { text: "生产板件核验预设" }), _0x55010e),
      ));
  }
  for (let [_0x58ef6e, _0x2e4e5e, _0x8dd388] of [
    ["constructionMode", "板件结构", Kt],
    ["handleStyle", "免拉手方式", Lt],
  ]) {
    let _0xeecdf4 = _0x177cd9("select", { name: _0x58ef6e, "aria-label": _0x2e4e5e });
    for (let [_0xe9beca, _0x2454b7] of _0x8dd388)
      _0xeecdf4["append"](
        _0x177cd9("option", {
          value: _0xe9beca,
          text: _0x2454b7,
          ...(_0xe9beca === "six_board_hidden" ? { disabled: "" } : {}),
        }),
      );
    let _0x188d32 = _0x177cd9("label", {}, _0x177cd9("span", { text: _0x2e4e5e }), _0xeecdf4);
    (_0x58ef6e === "handleStyle" && (_0x188d32["hidden"] = !0x0), _0x54b199["append"](_0x188d32));
  }
  let _0xbed675 = _0x177cd9("div", {
    class: "drawer-handle-cards",
    role: "group",
    "aria-label": "免拉手方式",
  });
  for (let [_0x2340f7, _0x1bb311] of Lt)
    _0xbed675["append"](
      _0x177cd9(
        "button",
        {
          type: "button",
          class: "drawer-handle-card",
          "data-handle-card": _0x2340f7,
          "aria-pressed": "false",
          onclick: () => {
            let _0x7c1c99 = _0x243a14("handleStyle");
            _0x7c1c99 &&
              ((_0x7c1c99["value"] = _0x2340f7),
              _0x7c1c99["dispatchEvent"](new Event("change", { bubbles: !0x0 })));
          },
        },
        _0x177cd9("span", {
          class: "drawer-handle-visual",
          "data-handle-visual": _0x2340f7,
          "aria-hidden": "true",
        }),
        _0x177cd9("span", { text: _0x1bb311 }),
      ),
    );
  _0x54b199["append"](_0xbed675);
  let _0x31d48f = [
    ["boardThickness", "海洋板厚度", 0x12, 0x9, 0x24],
    ["boxMarginTop", "抽面高出侧板", 0xa, 0x0, 0x78],
    ["boxMarginBottom", "底板距抽面下沿", 0xa, 0x0, 0x78],
    ["handleNotchWidth", "顶部缺口宽度", 0x50, 0xa, 0x1f4],
    ["handleNotchDepth", "顶部缺口深度", 0x23, 0x5, 0x64],
    ["handleNotchCenterOffset", "顶部缺口中心偏移", 0x0, -0x1f4, 0x1f4],
    ["handleNotchRadius", "顶部缺口圆角", 0xa, 0x0, 0x32],
    ["handleSlotWidth", "贯通手孔宽度", 0x96, 0x28, 0x1f4],
    ["handleSlotHeight", "贯通手孔高度", 0x28, 0xf, 0x64],
    ["handleSlotTopOffset", "手孔上边距", 0x14, 0x5, 0x64],
    ["handleBevelSize", "45°\x20切削尺寸", 0x6, 0x1, 0x14],
    ["bevelInnerFrontTopSetback", "内前板上沿下移", 0x1e, 0x0, 0x64],
    ["pushToOpenGap", "按压开启前缝", 2.5, 0.5, 0xa],
  ];
  for (let [_0x2cf3e4, _0x2b9632, _0x5aa87d, _0x1dbf4b, _0x1e0acf] of _0x31d48f) {
    let _0x36e86b = _0x177cd9(
      "label",
      { "data-wood-field": _0x2cf3e4 },
      _0x177cd9("span", { text: _0x2b9632 + "（mm）" }),
      _0x177cd9("input", {
        name: _0x2cf3e4,
        type: "number",
        value: _0x5aa87d,
        min: _0x1dbf4b,
        max: _0x1e0acf,
        step: "any",
      }),
    );
    _0x54b199["append"](_0x36e86b);
  }
  let _0x3b13c6 = () => {
    let _0x30de1e = _0x243a14("constructionMode"),
      _0x51183b = _0x243a14("handleStyle");
    if (!_0x30de1e || !_0x51183b) return;
    let _0x1481d = _0x30de1e["value"],
      _0x593ce9 = _0x51183b["querySelector"]("[value=\x22bevel_45\x22]");
    (_0x593ce9 && (_0x593ce9["disabled"] = _0x1481d === "five_board_mixed"),
      _0x1481d === "five_board_mixed" &&
        _0x51183b["value"] === "bevel_45" &&
        (_0x51183b["value"] = "none"));
    let _0x289972 = _0x51183b["value"];
    for (let _0x20b0e6 of _0xbed675["children"])
      ((_0x20b0e6["disabled"] =
        _0x20b0e6["dataset"]["handleCard"] === "bevel_45" && _0x1481d === "five_board_mixed"),
        _0x20b0e6["classList"]["toggle"](
          "active",
          _0x20b0e6["dataset"]["handleCard"] === _0x289972,
        ),
        _0x20b0e6["setAttribute"](
          "aria-pressed",
          String(_0x20b0e6["dataset"]["handleCard"] === _0x289972),
        ));
    let _0x2fb84e =
        {
          top_notch: [
            "handleNotchWidth",
            "handleNotchDepth",
            "handleNotchCenterOffset",
            "handleNotchRadius",
          ],
          slot_150x40: ["handleSlotWidth", "handleSlotHeight", "handleSlotTopOffset"],
          bevel_45: ["handleBevelSize", "bevelInnerFrontTopSetback"],
          push_to_open: ["pushToOpenGap"],
        }[_0x289972] || [],
      _0x2e0d31 = ["boardThickness", "boxMarginTop", "boxMarginBottom"];
    for (let _0x9ade01 of _0x54b199["querySelectorAll"]("[data-wood-field]"))
      ((_0x9ade01["hidden"] =
        !_0x2e0d31["includes"](_0x9ade01["dataset"]["woodField"]) &&
        !_0x2fb84e["includes"](_0x9ade01["dataset"]["woodField"])),
        (_0x9ade01["querySelector"]("input")["disabled"] = _0x9ade01["hidden"]));
  };
  (_0x243a14("handleStyle")?.["addEventListener"]("change", _0x3b13c6),
    _0x243a14("constructionMode")?.["addEventListener"]("change", _0x3b13c6),
    _0x3b13c6());
}
function Ft(_0x4a583d) {
  let _0x593ae2 = {
    constructionMode: _0x4a583d["constructionMode"],
    boardThickness: _0x163fc4(_0x4a583d["boardThickness"] ?? 0x12),
    boxMarginTop:
      Math["round"](
        Math["max"](0x0, Math["min"](0x78, Number(_0x4a583d["boxMarginTop"] ?? 0xa) || 0x0)) * 0x2,
      ) / 0x2,
    boxMarginBottom:
      Math["round"](
        Math["max"](0x0, Math["min"](0x78, Number(_0x4a583d["boxMarginBottom"] ?? 0xa) || 0x0)) *
          0x2,
      ) / 0x2,
    handleStyle: _0x4a583d["handleStyle"],
  };
  _0x4a583d["productionRecipe"] &&
    ((_0x593ae2["productionRecipe"] = _0x4a583d["productionRecipe"]),
    (_0x593ae2["bottomThickness"] = _0x593ae2["boardThickness"]));
  let _0x15e9d6 =
    {
      top_notch: [
        "handleNotchWidth",
        "handleNotchDepth",
        "handleNotchCenterOffset",
        "handleNotchRadius",
      ],
      slot_150x40: ["handleSlotWidth", "handleSlotHeight", "handleSlotTopOffset"],
      bevel_45: ["handleBevelSize", "bevelInnerFrontTopSetback"],
      push_to_open: ["pushToOpenGap"],
    }[_0x593ae2["handleStyle"]] || [];
  for (let _0x42d046 of _0x15e9d6)
    _0x593ae2[_0x42d046] = _0x163fc4(_0x4a583d[_0x42d046], {
      min: _0x42d046 === "handleNotchCenterOffset" ? -0xf4240 : 0x0,
    });
  return _0x593ae2;
}
var At = "drawer-opening-dialog",
  Pt = "http://www.w3.org/2000/svg";
function Ot(_0x5cba38, _0x184e21 = null, _0x5d1007 = null, _0x71d19a = null) {
  let _0x227bc1 = _0x1f689d("input", { name: "frontEnabled", type: "checkbox", value: "true" });
  _0x227bc1["checked"] = !!_0x184e21;
  let _0x5e79e3 = _0x1f689d(
      "select",
      { name: "frontMode" },
      _0x1f689d("option", { value: "overhang", text: "分别设置四边伸出" }),
      _0x1f689d("option", { value: "size", text: "设置抽面宽高（居中）" }),
    ),
    _0x222528 = _0x1f689d("div"),
    _0x4448ca = _0x1f689d("div");
  for (let [_0x2ffe9a, _0x2f9e58] of [
    ["left", "左"],
    ["right", "右"],
    ["top", "上"],
    ["bottom", "下"],
  ])
    _0x222528["append"](
      _0x1f689d(
        "label",
        {},
        _0x1f689d("span", { text: "抽面" + _0x2f9e58 + "伸出（mm）" }),
        _0x1f689d("input", {
          name: "front" + _0x2ffe9a,
          type: "number",
          value: _0x184e21?.[_0x2ffe9a] ?? 0x0,
          min: -0x64,
          max: 0x1f4,
          step: 0.5,
          required: "",
        }),
      ),
    );
  for (let [_0x29bdbe, _0xa5b04f, _0x3e17df] of [
    [
      "Width",
      "宽",
      _0x5d1007 === null
        ? ""
        : _0x5d1007 + (_0x184e21?.["left"] || 0x0) + (_0x184e21?.["right"] || 0x0),
    ],
    [
      "Height",
      "高",
      _0x71d19a === null
        ? ""
        : _0x71d19a + (_0x184e21?.["top"] || 0x0) + (_0x184e21?.["bottom"] || 0x0),
    ],
  ])
    _0x4448ca["append"](
      _0x1f689d(
        "label",
        {},
        _0x1f689d("span", { text: "抽面" + _0xa5b04f + "（mm）" }),
        _0x1f689d("input", {
          name: "front" + _0x29bdbe,
          type: "number",
          value: _0x3e17df,
          min: 0x3c,
          max: _0x29bdbe === "Width" ? 0x834 : 0x44c,
          step: 0.5,
        }),
      ),
    );
  let _0x2e885b = _0x1f689d("div");
  ((_0x5e79e3["onchange"] = () => {
    ((_0x4448ca["hidden"] = _0x5e79e3["value"] !== "size"),
      (_0x222528["hidden"] = _0x5e79e3["value"] === "size"));
    for (let _0x3f4001 of _0x4448ca["querySelectorAll"]("input"))
      ((_0x3f4001["disabled"] = !_0x227bc1["checked"] || _0x5e79e3["value"] !== "size"),
        (_0x3f4001["required"] = _0x227bc1["checked"] && _0x5e79e3["value"] === "size"));
    for (let _0x1844f8 of _0x222528["querySelectorAll"]("input"))
      _0x1844f8["disabled"] = !_0x227bc1["checked"] || _0x5e79e3["value"] === "size";
  }),
    (_0x227bc1["onchange"] = () => {
      ((_0x2e885b["hidden"] = !_0x227bc1["checked"]), _0x5e79e3["onchange"]());
    }),
    _0x227bc1["onchange"](),
    _0x2e885b["append"](
      _0x1f689d("label", {}, _0x1f689d("span", { text: "独立抽面尺寸方式" }), _0x5e79e3),
      _0x222528,
      _0x4448ca,
      _0x1f689d("p", {
        class: "muted",
        text: "抽面为独立\x202020\x20四边框加亚克力嵌板，通过四处跨接钢板连到盒体前框；宽高方式按盒体居中，四边伸出方式可偏置。",
      }),
    ),
    _0x5cba38["append"](
      _0x1f689d(
        "label",
        { class: "board-surface-check" },
        _0x227bc1,
        _0x1f689d("span", { text: "添加独立抽面" }),
      ),
      _0x2e885b,
    ));
}
function Bt(_0x4e63d6) {
  return _0x4e63d6["frontEnabled"]
    ? _0x4e63d6["frontMode"] === "size"
      ? {
          frontWidth: Number(_0x4e63d6["frontWidth"]),
          frontHeight: Number(_0x4e63d6["frontHeight"]),
        }
      : {
          front: {
            left: Number(_0x4e63d6["frontleft"]),
            right: Number(_0x4e63d6["frontright"]),
            top: Number(_0x4e63d6["fronttop"]),
            bottom: Number(_0x4e63d6["frontbottom"]),
          },
        }
    : {};
}
async function gn(_0x5bc81b) {
  (_0x5bc81b["input"]["activate"]("drawer", { mode: "opening" }),
    _0x5bc81b["ui"]["message"](
      "抽屉工具已开启：点击柜体蓝色开口块中的“＋”标记，设置抽屉材质、数量与深度（缺滑轨型材会自动补齐）。Esc\x20退出。",
    ));
}
function Xt(_0x1b7833) {
  let _0x22fd7e = _0x1b7833["viewport"],
    _0x340f1f = _0x1f689d("div", { class: "door-opening-markers" });
  _0x22fd7e["el"]["append"](_0x340f1f);
  let _0x25aa3f = document["createElementNS"](Pt, "svg");
  ((_0x25aa3f["style"]["cssText"] =
    "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;"),
    _0x340f1f["append"](_0x25aa3f));
  let _0x2a417d = _0x1f689d("div", { style: "position:absolute;inset:0;pointer-events:none;" });
  _0x340f1f["append"](_0x2a417d);
  let _0x3ac013 = [],
    _0x10a2e4 = [],
    _0x7fa724 = [],
    _0x2c17cb = null,
    _0x7128d9 = "",
    _0x273d49 = 0x0,
    _0xbdfeb0 = null,
    _0x49c0c9 = 0x0,
    _0x34b064 = !0x0,
    _0x65b637 = (_0x42a531) =>
      _0x1b7833["doc"]["state"]["entities"]["some"](
        (_0x5d310f) =>
          _0x5d310f["mount"]?.["apertureId"] === _0x42a531["id"] ||
          _0x5d310f["drawer"]?.["apertureId"] === _0x42a531["id"],
      ),
    _0x16eaf9 = (_0x323202) => {
      let _0x2d9529 = new _0x17e845["Vector3"](..._0x323202["center"]),
        _0x50c7de = _0x22fd7e["project"](_0x2d9529);
      if (
        new _0x17e845["Vector3"](..._0x323202["axes"]["n"])["dot"](
          _0x22fd7e["camera"]["position"]["clone"]()["sub"](_0x2d9529)["normalize"](),
        ) < 0.25 ||
        _0x50c7de["z"] < -0x1 ||
        _0x50c7de["z"] > 0x1 ||
        _0x50c7de["x"] < 0x0 ||
        _0x50c7de["y"] < 0x0 ||
        _0x50c7de["x"] > _0x22fd7e["el"]["clientWidth"] ||
        _0x50c7de["y"] > _0x22fd7e["el"]["clientHeight"]
      )
        return null;
      let _0x2932e8 = _0x22fd7e["hit"](_0x50c7de["x"], _0x50c7de["y"]),
        _0x52fc84 = _0x22fd7e["camera"]["position"]["distanceTo"](_0x2d9529);
      return _0x2932e8 &&
        _0x2932e8["distance"] + 0x2 < _0x52fc84 &&
        !_0x323202["profileIds"]["includes"](_0x2932e8["object"]["userData"]["entityId"])
        ? null
        : _0x50c7de;
    },
    _0x1d8dfb = (_0x1affa9) => {
      let _0x48d549 = new _0x17e845["Vector3"](..._0x1affa9["position"]),
        _0x2bee2e = new _0x17e845["Vector3"](..._0x1affa9["axes"]["u"]),
        _0x5d1e8c = new _0x17e845["Vector3"](..._0x1affa9["axes"]["v"]),
        _0x277999 = _0x1affa9["openingWidth"],
        _0x465857 = _0x1affa9["openingHeight"];
      return [
        _0x48d549["clone"](),
        _0x48d549["clone"]()["addScaledVector"](_0x2bee2e, _0x277999),
        _0x48d549["clone"]()
          ["addScaledVector"](_0x2bee2e, _0x277999)
          ["addScaledVector"](_0x5d1e8c, _0x465857),
        _0x48d549["clone"]()["addScaledVector"](_0x5d1e8c, _0x465857),
      ];
    },
    _0x21438b = () => {
      let _0x7b7191 = [
        ..._0x22fd7e["camera"]["position"]["toArray"](),
        ..._0x22fd7e["camera"]["quaternion"]["toArray"](),
      ]["join"](",");
      if (
        (_0x7b7191 !== _0x7128d9 && (_0x34b064 = !0x0),
        _0x2c17cb === _0x1b7833["doc"]["state"] && _0x7b7191 === _0x7128d9 && !_0x34b064)
      ) {
        _0x273d49 = requestAnimationFrame(_0x21438b);
        return;
      }
      if (
        ((_0x7128d9 = _0x7b7191),
        _0x2c17cb !== _0x1b7833["doc"]["state"] || performance["now"]() - _0x49c0c9 > 0x78)
      ) {
        ((_0x2c17cb = _0x1b7833["doc"]["state"]),
          (_0x49c0c9 = performance["now"]()),
          (_0x34b064 = !0x1),
          (_0x3ac013 = _0x170d7f(_0x2c17cb, {
            cameraPosition: _0x22fd7e["camera"]["position"]["toArray"](),
            minHeight: 0x32,
          })["filter"]((_0x3f7899) => !_0x65b637(_0x3f7899))));
        let _0x47dd6a = _0x3ac013["filter"](
            (_0x37fe29) => Math["abs"](_0x37fe29["axes"]["n"][0x1]) > 0.5,
          )["map"]((_0x1ef0b1) => _0x1ef0b1["center"][0x1]),
          _0x4b3ce2 = _0x47dd6a["length"]
            ? (Math["min"](..._0x47dd6a) + Math["max"](..._0x47dd6a)) / 0x2
            : 0x0,
          _0xcd3c25 = _0x47dd6a["length"]
            ? Math["max"](..._0x47dd6a) - Math["min"](..._0x47dd6a)
            : 0x0;
        (_0x25aa3f["replaceChildren"](),
          _0x2a417d["replaceChildren"](),
          (_0x10a2e4 = []),
          (_0x7fa724 = []));
        for (let _0x190d63 of _0x3ac013) {
          let _0x3f0254 = Math["abs"](_0x190d63["axes"]["n"][0x0]) > 0.5,
            _0x1558d3 = !_0x3f0254 && _0xcd3c25 > 0x50 && _0x190d63["center"][0x1] > _0x4b3ce2,
            _0xbbed = _0x3f0254
              ? {
                  stroke: "#059669",
                  fill: "rgba(5,150,105,0.06)",
                  hoverFill: "rgba(5,150,105,0.18)",
                  text: "#047857",
                  dash: "6\x204",
                }
              : _0x1558d3
                ? {
                    stroke: "#ea580c",
                    fill: "rgba(234,88,12,0.04)",
                    hoverFill: "rgba(234,88,12,0.14)",
                    text: "#c2410c",
                    dash: "5\x205",
                  }
                : {
                    stroke: "#2563eb",
                    fill: "rgba(37,99,235,0.10)",
                    hoverFill: "rgba(37,99,235,0.22)",
                    text: "#1d4ed8",
                    dash: "7\x204",
                  },
            _0x5ef063 = document["createElementNS"](Pt, "polygon");
          (_0x5ef063["setAttribute"]("fill", _0xbbed["fill"]),
            _0x5ef063["setAttribute"]("stroke", _0xbbed["stroke"]),
            _0x5ef063["setAttribute"]("stroke-width", _0x1558d3 ? "1.4" : "2"),
            _0x5ef063["setAttribute"]("stroke-dasharray", _0xbbed["dash"]),
            (_0x5ef063["style"]["pointerEvents"] = "auto"),
            (_0x5ef063["style"]["cursor"] = "pointer"),
            _0x5ef063["addEventListener"]("pointerenter", () =>
              _0x5ef063["setAttribute"]("fill", _0xbbed["hoverFill"]),
            ),
            _0x5ef063["addEventListener"]("pointerleave", () =>
              _0x5ef063["setAttribute"]("fill", _0xbbed["fill"]),
            ),
            _0x5ef063["addEventListener"]("click", () => _0x2dff04(_0x190d63)),
            _0x25aa3f["append"](_0x5ef063),
            _0x10a2e4["push"](_0x5ef063));
          let _0x522977 = _0x1f689d(
            "button",
            {
              type: "button",
              class: "door-opening-marker",
              style:
                "pointer-events:auto;background:rgba(255,255,255,0.88);border:1px\x20dashed\x20" +
                _0xbbed["stroke"] +
                ";color:" +
                _0xbbed["text"] +
                ";padding:3px\x208px;min-width:0;box-shadow:0\x202px\x206px\x20rgba(15,23,42,0.08);",
              "aria-label":
                "放置抽屉\x20" +
                _0x190d63["openingWidth"] +
                "×" +
                _0x190d63["openingHeight"] +
                "\x20毫米",
              "data-drawer-aperture-id": _0x190d63["id"],
              onclick: () => _0x2dff04(_0x190d63),
            },
            _0x1f689d("span", { text: "＋" }),
            _0x1f689d("small", {
              text: _0x190d63["openingWidth"] + "×" + _0x190d63["openingHeight"],
            }),
          );
          (_0x522977["addEventListener"]("pointerenter", () =>
            _0x5ef063["setAttribute"]("fill", _0xbbed["hoverFill"]),
          ),
            _0x522977["addEventListener"]("pointerleave", () =>
              _0x5ef063["setAttribute"]("fill", _0xbbed["fill"]),
            ),
            _0x2a417d["append"](_0x522977),
            _0x7fa724["push"](_0x522977));
        }
      }
      for (let _0x4672e3 = 0x0; _0x4672e3 < _0x3ac013["length"]; _0x4672e3++) {
        let _0x3baad2 = _0x3ac013[_0x4672e3],
          _0x366c91 = _0x7fa724[_0x4672e3],
          _0x2e82a8 = _0x10a2e4[_0x4672e3],
          _0x3689ec = _0x16eaf9(_0x3baad2),
          _0x6cea66 = !_0x3689ec || !!_0xbdfeb0;
        if (((_0x366c91["hidden"] = _0x6cea66), _0x6cea66)) {
          _0x2e82a8["setAttribute"]("display", "none");
          continue;
        }
        ((_0x366c91["style"]["left"] = _0x3689ec["x"] + "px"),
          (_0x366c91["style"]["top"] = _0x3689ec["y"] + "px"));
        let _0x57baca = _0x1d8dfb(_0x3baad2)["map"]((_0x4c1fc5) => _0x22fd7e["project"](_0x4c1fc5));
        _0x57baca["every"](
          (_0x1e7afa) =>
            Number["isFinite"](_0x1e7afa["x"]) &&
            Number["isFinite"](_0x1e7afa["y"]) &&
            _0x1e7afa["z"] >= -0x1 &&
            _0x1e7afa["z"] <= 0x1,
        )
          ? (_0x2e82a8["removeAttribute"]("display"),
            _0x2e82a8["setAttribute"](
              "points",
              _0x57baca["map"](
                (_0x1544bd) =>
                  _0x1544bd["x"]["toFixed"](0x1) + "," + _0x1544bd["y"]["toFixed"](0x1),
              )["join"]("\x20"),
            ))
          : _0x2e82a8["setAttribute"]("display", "none");
      }
      _0x273d49 = requestAnimationFrame(_0x21438b);
    },
    _0x5b1ed1 = (_0x1c7266, _0x141464) => {
      _0x22fd7e["setRay"](_0x1c7266, _0x141464);
      let _0x39bdf8 = _0x22fd7e["ray"]["ray"];
      return _0x3ac013["map"]((_0x47a560) => {
        let _0xa0ed79 = new _0x17e845["Vector3"](..._0x47a560["axes"]["n"]),
          _0x408c59 = new _0x17e845["Vector3"](..._0x47a560["position"]),
          _0x2132c6 = _0x39bdf8["intersectPlane"](
            new _0x17e845["Plane"]()["setFromNormalAndCoplanarPoint"](_0xa0ed79, _0x408c59),
            new _0x17e845["Vector3"](),
          );
        if (!_0x2132c6) return null;
        let _0x4755cf = _0x39bdf8["origin"]["distanceTo"](_0x2132c6),
          _0x44ff7f = _0x2132c6["clone"]()["sub"](_0x408c59),
          _0xc6f1d2 = _0x44ff7f["dot"](new _0x17e845["Vector3"](..._0x47a560["axes"]["u"])),
          _0x1e1eb0 = _0x44ff7f["dot"](new _0x17e845["Vector3"](..._0x47a560["axes"]["v"]));
        return _0xc6f1d2 < 0x0 ||
          _0xc6f1d2 > _0x47a560["openingWidth"] ||
          _0x1e1eb0 < 0x0 ||
          _0x1e1eb0 > _0x47a560["openingHeight"]
          ? null
          : _0x16eaf9(_0x47a560)
            ? { opening: _0x47a560, distance: _0x4755cf }
            : null;
      })
        ["filter"](Boolean)
        ["sort"]((_0xad404e, _0x20c8be) => _0xad404e["distance"] - _0x20c8be["distance"])[0x0]?.[
        "opening"
      ];
    },
    _0x2dff04 = (_0x2b7b19) => {
      if (_0xbdfeb0 || _0x65b637(_0x2b7b19)) return;
      let _0x42ac64 = _0x1b7833["doc"]["state"],
        _0x88a660 = mt(_0x42ac64, _0x2b7b19),
        _0x2f485a = _0x1e5eb7(_0x1b7833["doc"], At) || {},
        _0x458fe6 = (_0x5ef248) => Math["round"](Number(_0x5ef248) * 0x2) / 0x2,
        _0x5cae01 = _0x2f485a["kind"] === "aluminum-acrylic" ? "aluminum-acrylic" : "wood",
        _0xa490c2 = _0x2f485a["depthMode"] === "custom" ? "custom" : "auto",
        _0xb1afa5 =
          Number["isFinite"](Number(_0x2f485a["customDepth"])) &&
          Number(_0x2f485a["customDepth"]) >= 0x130
            ? Number(_0x2f485a["customDepth"])
            : _0x88a660["autoDepth"],
        _0x472199 =
          Number["isFinite"](Number(_0x2f485a["topGap"])) && Number(_0x2f485a["topGap"]) >= 0x0
            ? Number(_0x2f485a["topGap"])
            : 0x5,
        _0x692718 =
          Number["isFinite"](Number(_0x2f485a["bottomGap"])) &&
          Number(_0x2f485a["bottomGap"]) >= 0x0
            ? Number(_0x2f485a["bottomGap"])
            : 0x5,
        _0x218e0c =
          Number["isFinite"](Number(_0x2f485a["interGap"])) && Number(_0x2f485a["interGap"]) >= 0x0
            ? Number(_0x2f485a["interGap"])
            : 0x3,
        _0x394a6f = _0x2f485a["handleStyleId"] || "none",
        _0x17dfc2 = _0x2f485a["handleColor"] === "black" ? "black" : "silver",
        _0x31307d = () => (_0x5cae01 === "aluminum-acrylic" ? 0x4f : 0x32),
        _0x3fee25 = (_0x521c5f) =>
          Math["max"](
            0x32,
            _0x458fe6(
              _0x88a660["openingHeight"] -
                _0x472199 -
                _0x692718 -
                (_0x521c5f > 0x1 ? _0x218e0c * (_0x521c5f - 0x1) : 0x0),
            ),
          ),
        _0x35d213 = () =>
          Math["max"](
            0x1,
            Math["min"](
              0xa,
              Math["floor"](
                (_0x88a660["openingHeight"] - _0x472199 - _0x692718 + _0x218e0c) /
                  (_0x31307d() + _0x218e0c),
              ) || 0x1,
            ),
          ),
        _0x5a7bfd = (_0x20159f) => {
          let _0x4f0a41 = _0x3fee25(_0x20159f),
            _0x4f919c = _0x458fe6(_0x4f0a41 / _0x20159f),
            _0x16939b = Array["from"]({ length: _0x20159f }, () => _0x4f919c),
            _0x41f59a = _0x458fe6(
              _0x4f0a41 - _0x16939b["reduce"]((_0xed6662, _0x55e0a5) => _0xed6662 + _0x55e0a5, 0x0),
            );
          return ((_0x16939b[0x0] = _0x458fe6(_0x16939b[0x0] + _0x41f59a)), _0x16939b);
        },
        _0x1a64a8 = Math["max"](
          0x1,
          Math["min"](_0x35d213(), Math["round"](Number(_0x2f485a["count"]) || 0x1)),
        ),
        _0x10532d = _0x5a7bfd(_0x1a64a8),
        _0x1b0df1 = 0x0,
        _0x1cc971 = () => {
          let _0x3d0b15 = _0x10532d["length"],
            _0x8c9ef2 = _0x3fee25(_0x3d0b15),
            _0x3ff2db = _0x31307d(),
            _0x56a3e3 =
              _0x10532d["reduce"]((_0x1f816d, _0x516e38) => _0x1f816d + _0x516e38, 0x0) || 0x1;
          if (Math["abs"](_0x56a3e3 - _0x8c9ef2) > 0.5) {
            _0x10532d = _0x10532d["map"]((_0x5b6cc5) =>
              Math["max"](_0x3ff2db, _0x458fe6((_0x5b6cc5 / _0x56a3e3) * _0x8c9ef2)),
            );
            let _0x470c40 = _0x458fe6(
              _0x8c9ef2 - _0x10532d["reduce"]((_0x12196c, _0x137bb1) => _0x12196c + _0x137bb1, 0x0),
            );
            for (
              let _0x5542d1 = 0x0;
              _0x5542d1 < _0x3d0b15 && Math["abs"](_0x470c40) >= 0.5;
              _0x5542d1++
            ) {
              let _0x469df1 = _0x458fe6(_0x10532d[_0x5542d1] + _0x470c40);
              _0x469df1 >= _0x3ff2db && ((_0x10532d[_0x5542d1] = _0x469df1), (_0x470c40 = 0x0));
            }
          }
          _0x1b0df1 >= _0x3d0b15 && (_0x1b0df1 = _0x3d0b15 - 0x1);
        },
        _0xdfbbd6 = _0x1f689d("form", {
          class: "yj-dialog-fill",
          style: "display:flex;flex-direction:column;gap:10px;width:100%;box-sizing:border-box;",
        }),
        _0x25a74c = _0x1f689d("p", { class: "board-surface-status\x20error", hidden: "" }),
        _0x55e61b = _0x1f689d(
          "div",
          {
            style:
              "display:flex;flex-wrap:wrap;gap:6px\x2014px;align-items:center;padding:8px\x2012px;border-radius:9px;background:#f8fafc;border:1px\x20solid\x20#e2e8f0;font-size:12.5px;color:#334155;font-variant-numeric:tabular-nums;",
          },
          _0x1f689d("strong", {
            style: "color:#0f172a;",
            text:
              "开口\x20" +
              _0x88a660["openingWidth"] +
              "\x20×\x20" +
              _0x88a660["openingHeight"] +
              "\x20mm",
          }),
          _0x1f689d("span", {
            text: "" + _0x88a660["profileSize"] + _0x88a660["profileSize"] + "\x20框架",
          }),
          _0x1f689d("span", { text: "柜深\x20" + _0x88a660["cabinetTotalDepth"] + "\x20mm" }),
          _0x1f689d("span", {
            style: "color:#1d6ce0;font-weight:600;",
            text: "默认抽深\x20" + _0x88a660["autoDepth"] + "\x20mm",
          }),
        ),
        _0x27d4a2 = _0x1f689d("div", {
          class: "yj-fill-grid",
          style:
            "display:grid;grid-template-columns:minmax(0,1fr)\x20minmax(0,1.08fr);gap:12px;align-items:stretch;width:100%;box-sizing:border-box;",
        }),
        _0x4c695f = _0x1f689d("div", {
          class: "yj-fill-col",
          style: "display:flex;flex-direction:column;gap:8px;min-width:0;",
        }),
        _0x4b6b68 = _0x1f689d("div", {
          style: "display:flex;flex-wrap:wrap;gap:5px;align-items:center;",
        }),
        _0xdd54f5 = (_0x45b45a, _0x181da1) =>
          _0x1f689d("button", {
            type: "button",
            text: _0x45b45a,
            onclick: _0x181da1,
            style:
              "padding:5px\x209px;font-size:12px;font-weight:600;border-radius:6px;border:1px\x20solid\x20#cbd5e1;background:#fff;color:#1e293b;cursor:pointer;white-space:nowrap;",
          }),
        _0x218a12 = _0xdd54f5("+\x20加一抽", () => {
          _0x10532d["length"] >= 0xa ||
            _0x10532d["length"] >= _0x35d213() ||
            ((_0x10532d = _0x5a7bfd(_0x10532d["length"] + 0x1)),
            (_0x1b0df1 = _0x10532d["length"] - 0x1),
            _0x5c9b03());
        }),
        _0xfcae52 = _0xdd54f5("-\x20删一抽", () => {
          _0x10532d["length"] <= 0x1 ||
            ((_0x10532d = _0x5a7bfd(_0x10532d["length"] - 0x1)),
            (_0x1b0df1 = Math["min"](_0x1b0df1, _0x10532d["length"] - 0x1)),
            _0x5c9b03());
        }),
        _0x2005e8 = _0xdd54f5("均分高度", () => {
          ((_0x10532d = _0x5a7bfd(_0x10532d["length"])), _0x5c9b03());
        }),
        _0x5d4048 = _0xdd54f5("下大上小", () => {
          let _0x47edc6 = _0x10532d["length"];
          if (_0x47edc6 <= 0x1) return;
          let _0xca28a1 = _0x3fee25(_0x47edc6),
            _0x5e74ab = _0x31307d(),
            _0x5c2284 = Array["from"](
              { length: _0x47edc6 },
              (_0x4f2de2, _0x2f0763) => _0x47edc6 - _0x2f0763 + 0.6,
            ),
            _0x449c21 = _0x5c2284["reduce"]((_0x2b9494, _0x5a43a1) => _0x2b9494 + _0x5a43a1, 0x0);
          _0x10532d = _0x5c2284["map"]((_0x2325e6) =>
            Math["max"](
              _0x5e74ab,
              Math["round"](((_0x2325e6 / _0x449c21) * _0xca28a1) / 0x5) * 0x5,
            ),
          );
          let _0x3859d4 = _0x458fe6(
            _0xca28a1 - _0x10532d["reduce"]((_0x1feae3, _0x345041) => _0x1feae3 + _0x345041, 0x0),
          );
          ((_0x10532d[0x0] = Math["max"](_0x5e74ab, _0x458fe6(_0x10532d[0x0] + _0x3859d4))),
            _0x5c9b03());
        }),
        _0x3df5a3 = _0x1f689d("span", {
          style:
            "margin-left:auto;font-size:12px;font-weight:600;color:#1d6ce0;font-variant-numeric:tabular-nums;",
        });
      _0x4b6b68["append"](_0x218a12, _0xfcae52, _0x2005e8, _0x5d4048, _0x3df5a3);
      let _0x6ec645 = _0x1f689d("div", {
          class: "yj-fill-stage",
          style:
            "position:relative;border:1px\x20solid\x20#cbd5e1;border-radius:10px;background:#ffffff;overflow:hidden;user-select:none;min-height:320px;",
        }),
        _0x9a281 = document["createElement"]("canvas");
      ((_0x9a281["width"] = 0x17c),
        (_0x9a281["height"] = 0x168),
        (_0x9a281["style"]["cssText"] =
          "width:100%;height:100%;min-height:320px;display:block;cursor:default;"),
        _0x6ec645["append"](_0x9a281),
        _0x4c695f["append"](_0x4b6b68, _0x6ec645));
      let _0x1a90e8 = { rects: [], handles: [], scale: 0x1 },
        _0x2671cd = () => {
          let _0x22cfae = _0x6ec645["clientWidth"] || 0x17c,
            _0x38a93a = _0x6ec645["clientHeight"] || 0x168;
          (_0x9a281["width"] !== _0x22cfae || _0x9a281["height"] !== _0x38a93a) &&
            ((_0x9a281["width"] = _0x22cfae), (_0x9a281["height"] = _0x38a93a));
          let _0x22818e = _0x9a281["getContext"]("2d");
          (_0x22818e["clearRect"](0x0, 0x0, _0x22cfae, _0x38a93a),
            (_0x22818e["fillStyle"] = "#f8fafc"),
            _0x22818e["fillRect"](0x0, 0x0, _0x22cfae, _0x38a93a));
          let _0x6d4dd9 = 0x2e,
            _0xf7e33 = 0x16,
            _0x457b6d = 0x1c,
            _0x1e648b = 0x16,
            _0x8c973c = Math["max"](0x50, _0x22cfae - _0x6d4dd9 - _0xf7e33),
            _0x1113a8 = Math["max"](0x78, _0x38a93a - _0x457b6d - _0x1e648b),
            _0x440397 = Math["min"](
              _0x8c973c / Math["max"](0xc8, _0x88a660["openingWidth"]),
              _0x1113a8 / Math["max"](0x64, _0x88a660["openingHeight"]),
            ),
            _0x12a33e = Math["max"](
              0x6e,
              Math["min"](_0x8c973c, _0x88a660["openingWidth"] * _0x440397),
            ),
            _0x23d88c = _0x88a660["openingHeight"] * _0x440397,
            _0xd015a = _0x6d4dd9 + (_0x8c973c - _0x12a33e) / 0x2,
            _0x1b2bf9 = _0x457b6d + (_0x1113a8 - _0x23d88c) / 0x2,
            _0x201e8b = (_0x48aac3) =>
              _0x1b2bf9 + (_0x88a660["openingHeight"] - _0x48aac3) * _0x440397;
          ((_0x22818e["fillStyle"] = "#ffffff"),
            _0x22818e["fillRect"](_0xd015a, _0x1b2bf9, _0x12a33e, _0x23d88c),
            (_0x22818e["strokeStyle"] = "#334155"),
            (_0x22818e["lineWidth"] = 1.8),
            _0x22818e["strokeRect"](_0xd015a, _0x1b2bf9, _0x12a33e, _0x23d88c),
            (_0x22818e["fillStyle"] = "#334155"),
            (_0x22818e["font"] = "600\x2011px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
            (_0x22818e["textAlign"] = "center"),
            _0x22818e["fillText"](
              _0x88a660["openingWidth"] + "\x20mm",
              _0xd015a + _0x12a33e / 0x2,
              _0x1b2bf9 - 0x9,
            ),
            _0x22818e["save"](),
            _0x22818e["translate"](_0xd015a - 0x10, _0x1b2bf9 + _0x23d88c / 0x2),
            _0x22818e["rotate"](-Math["PI"] / 0x2),
            _0x22818e["fillText"](_0x88a660["openingHeight"] + "\x20mm", 0x0, 0x0),
            _0x22818e["restore"]());
          let _0x36a7f2 = [],
            _0xd435de = [],
            _0x4d55d1 = _0x692718;
          for (let _0x4c5134 = 0x0; _0x4c5134 < _0x10532d["length"]; _0x4c5134++) {
            let _0xa2beeb = _0x10532d[_0x4c5134],
              _0x3f513d = _0x201e8b(_0x4d55d1 + _0xa2beeb),
              _0x2ccddb = _0x201e8b(_0x4d55d1),
              _0x2653fd = Math["max"](0xe, _0x2ccddb - _0x3f513d),
              _0x1af642 = _0xd015a + 0x4,
              _0x2c391b = _0x12a33e - 0x8,
              _0x15c119 = _0x4c5134 === _0x1b0df1,
              _0x51d0f7 = _0xa2beeb < _0x31307d();
            if (
              ((_0x22818e["fillStyle"] = _0x51d0f7
                ? "rgba(239,68,68,0.14)"
                : _0x5cae01 === "aluminum-acrylic"
                  ? _0x15c119
                    ? "rgba(29,108,224,0.16)"
                    : "rgba(203,213,225,0.28)"
                  : _0x15c119
                    ? "rgba(29,108,224,0.14)"
                    : "rgba(184,147,100,0.18)"),
              (_0x22818e["strokeStyle"] = _0x51d0f7
                ? "#dc2626"
                : _0x15c119
                  ? "#1d6ce0"
                  : "#64748b"),
              (_0x22818e["lineWidth"] = _0x15c119 ? 0x2 : 0x1),
              _0x22818e["fillRect"](_0x1af642, _0x3f513d, _0x2c391b, _0x2653fd),
              _0x22818e["strokeRect"](
                _0x1af642 + 0.5,
                _0x3f513d + 0.5,
                _0x2c391b - 0x1,
                _0x2653fd - 0x1,
              ),
              _0x394a6f !== "none")
            ) {
              _0x22818e["fillStyle"] = "#475569";
              let _0x131641 = Math["min"](_0x2c391b * 0.36, 0x24);
              _0x22818e["fillRect"](
                _0x1af642 + _0x2c391b / 0x2 - _0x131641 / 0x2,
                _0x3f513d + _0x2653fd / 0x2 - 0x2,
                _0x131641,
                0x4,
              );
            }
            ((_0x22818e["fillStyle"] = _0x51d0f7 ? "#dc2626" : _0x15c119 ? "#1d4ed8" : "#0f172a"),
              (_0x22818e["font"] = "600\x2011.5px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
              (_0x22818e["textAlign"] = "center"));
            let _0x16db98 = _0x3f513d + _0x2653fd / 0x2 + (_0x394a6f !== "none" ? -0x6 : 0x4);
            if (
              (_0x22818e["fillText"](
                "第\x20" + (_0x4c5134 + 0x1) + "\x20抽\x20·\x20" + _0xa2beeb + "\x20mm",
                _0x1af642 + _0x2c391b / 0x2,
                Math["max"](_0x3f513d + 0xc, _0x16db98),
              ),
              _0x36a7f2["push"]({
                idx: _0x4c5134,
                x: _0x1af642,
                y: _0x3f513d,
                w: _0x2c391b,
                h: _0x2653fd,
              }),
              _0x4c5134 < _0x10532d["length"] - 0x1)
            ) {
              let _0x1711bf = _0x201e8b(_0x4d55d1 + _0xa2beeb + _0x218e0c / 0x2);
              ((_0x22818e["fillStyle"] = "#1d6ce0"),
                _0x22818e["beginPath"](),
                _0x22818e["roundRect"](
                  _0xd015a + _0x12a33e / 0x2 - 0x16,
                  _0x1711bf - 0x3,
                  0x2c,
                  0x6,
                  0x3,
                ),
                _0x22818e["fill"](),
                _0xd435de["push"]({
                  lowerIdx: _0x4c5134,
                  upperIdx: _0x4c5134 + 0x1,
                  y: _0x1711bf,
                  x0: _0xd015a,
                  x1: _0xd015a + _0x12a33e,
                }));
            }
            _0x4d55d1 += _0xa2beeb + _0x218e0c;
          }
          if (_0x472199 >= 0x1) {
            let _0x4cd803 = _0x201e8b(_0x88a660["openingHeight"] - _0x472199);
            _0x4cd803 - _0x1b2bf9 >= 0xa &&
              ((_0x22818e["fillStyle"] = "rgba(245,158,11,0.12)"),
              _0x22818e["fillRect"](
                _0xd015a + 0x1,
                _0x1b2bf9 + 0x1,
                _0x12a33e - 0x2,
                _0x4cd803 - _0x1b2bf9 - 0x1,
              ),
              (_0x22818e["fillStyle"] = "#b45309"),
              (_0x22818e["font"] = "600\x2010px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
              (_0x22818e["textAlign"] = "center"),
              _0x22818e["fillText"](
                "上距边\x20" + _0x472199 + "\x20mm",
                _0xd015a + _0x12a33e / 0x2,
                _0x1b2bf9 + (_0x4cd803 - _0x1b2bf9) / 0x2 + 3.5,
              ));
          }
          if (_0x692718 >= 0x1) {
            let _0x45935e = _0x201e8b(_0x692718);
            _0x1b2bf9 + _0x23d88c - _0x45935e >= 0xa &&
              ((_0x22818e["fillStyle"] = "rgba(245,158,11,0.12)"),
              _0x22818e["fillRect"](
                _0xd015a + 0x1,
                _0x45935e,
                _0x12a33e - 0x2,
                _0x1b2bf9 + _0x23d88c - _0x45935e - 0x1,
              ),
              (_0x22818e["fillStyle"] = "#b45309"),
              (_0x22818e["font"] = "600\x2010px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
              (_0x22818e["textAlign"] = "center"),
              _0x22818e["fillText"](
                "下距边\x20" + _0x692718 + "\x20mm",
                _0xd015a + _0x12a33e / 0x2,
                _0x45935e + (_0x1b2bf9 + _0x23d88c - _0x45935e) / 0x2 + 3.5,
              ));
          }
          _0x1a90e8 = { rects: _0x36a7f2, handles: _0xd435de, scale: _0x440397 };
        },
        _0x228e3a = null,
        _0x2d422f = (_0x3487fb) => {
          let _0x2be016 = _0x9a281["getBoundingClientRect"]();
          return {
            x:
              (_0x3487fb["clientX"] - _0x2be016["left"]) * (_0x9a281["width"] / _0x2be016["width"]),
            y:
              (_0x3487fb["clientY"] - _0x2be016["top"]) *
              (_0x9a281["height"] / _0x2be016["height"]),
          };
        };
      (_0x9a281["addEventListener"]("pointerdown", (_0x61e0e8) => {
        let _0x3792cb = _0x2d422f(_0x61e0e8),
          _0x1d041 = _0x1a90e8["handles"]["find"](
            (_0x4242d2) =>
              Math["abs"](_0x3792cb["y"] - _0x4242d2["y"]) <= 0x9 &&
              _0x3792cb["x"] >= _0x4242d2["x0"] &&
              _0x3792cb["x"] <= _0x4242d2["x1"],
          );
        if (_0x1d041) {
          ((_0x228e3a = {
            ..._0x1d041,
            startY: _0x3792cb["y"],
            origLower: _0x10532d[_0x1d041["lowerIdx"]],
            origUpper: _0x10532d[_0x1d041["upperIdx"]],
          }),
            _0x9a281["setPointerCapture"](_0x61e0e8["pointerId"]));
          return;
        }
        let _0x14fc8b = _0x1a90e8["rects"]["find"](
          (_0xd7910d) =>
            _0x3792cb["x"] >= _0xd7910d["x"] &&
            _0x3792cb["x"] <= _0xd7910d["x"] + _0xd7910d["w"] &&
            _0x3792cb["y"] >= _0xd7910d["y"] &&
            _0x3792cb["y"] <= _0xd7910d["y"] + _0xd7910d["h"],
        );
        _0x14fc8b && ((_0x1b0df1 = _0x14fc8b["idx"]), _0x5c9b03());
      }),
        _0x9a281["addEventListener"]("pointermove", (_0x251605) => {
          let _0x445c36 = _0x2d422f(_0x251605);
          if (!_0x228e3a) {
            let _0x462c49 = _0x1a90e8["handles"]["some"](
              (_0x2941c1) =>
                Math["abs"](_0x445c36["y"] - _0x2941c1["y"]) <= 0x9 &&
                _0x445c36["x"] >= _0x2941c1["x0"] &&
                _0x445c36["x"] <= _0x2941c1["x1"],
            );
            _0x9a281["style"]["cursor"] = _0x462c49 ? "ns-resize" : "pointer";
            return;
          }
          let _0x4dc34b =
              Math["round"](
                (_0x228e3a["startY"] - _0x445c36["y"]) /
                  Math["max"](0.01, _0x1a90e8["scale"]) /
                  0x5,
              ) * 0x5,
            _0x1106ba = _0x31307d(),
            _0x4a6c56 = _0x228e3a["origLower"] + _0x228e3a["origUpper"],
            _0x556f60 = Math["max"](
              _0x1106ba,
              Math["min"](_0x4a6c56 - _0x1106ba, _0x228e3a["origLower"] + _0x4dc34b),
            );
          ((_0x10532d[_0x228e3a["lowerIdx"]] = _0x458fe6(_0x556f60)),
            (_0x10532d[_0x228e3a["upperIdx"]] = _0x458fe6(_0x4a6c56 - _0x556f60)),
            (_0x1b0df1 = _0x228e3a["lowerIdx"]),
            _0x5c9b03());
        }),
        _0x9a281["addEventListener"]("pointerup", (_0x55a679) => {
          if (_0x228e3a) {
            _0x228e3a = null;
            try {
              _0x9a281["releasePointerCapture"](_0x55a679["pointerId"]);
            } catch {}
          }
        }));
      let _0xe7c454 = _0x1f689d("div", {
          class: "yj-fill-col",
          style:
            "display:flex;flex-direction:column;gap:9px;min-width:0;overflow-y:auto;padding-right:2px;",
        }),
        _0x410460 = _0x1f689d("div", {
          style: "display:grid;grid-template-columns:1fr\x201fr;gap:8px;",
        }),
        _0x247450 = [
          { id: "wood", title: "海洋板抽屉" },
          { id: "aluminum-acrylic", title: "铝型材\x20+\x20亚克力" },
        ],
        _0x320817 = {};
      for (let _0x5cefef of _0x247450) {
        let _0x508456 = _0x1f689d("button", {
          type: "button",
          "data-drawer-kind": _0x5cefef["id"],
          style:
            "padding:9px\x2010px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all\x20.15s;",
          text: _0x5cefef["title"],
          onclick: () => {
            ((_0x5cae01 = _0x5cefef["id"]),
              _0x10532d["length"] > _0x35d213() && (_0x10532d = _0x5a7bfd(_0x35d213())),
              _0x1cc971(),
              _0x5c9b03());
          },
        });
        ((_0x320817[_0x5cefef["id"]] = _0x508456), _0x410460["append"](_0x508456));
      }
      let _0x420044 = _0x1f689d("div", {
          style:
            "display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px\x2011px;border-radius:9px;border:1px\x20solid\x20#e2e8f0;background:#fff;",
        }),
        _0x34e35f = _0x1f689d("span", {
          style: "font-size:12.5px;font-weight:600;color:#0f172a;white-space:nowrap;",
        }),
        _0x2a1e8e = _0x1f689d("input", {
          type: "number",
          min: 0x32,
          max: 0x3e8,
          step: 0x1,
          style: "width:110px;text-align:right;font-variant-numeric:tabular-nums;",
        });
      (_0x2a1e8e["addEventListener"]("change", () => {
        let _0x499ec4 = _0x10532d["length"];
        if (_0x499ec4 <= 0x1) return;
        let _0xb63b1c = _0x31307d(),
          _0x128f05 = _0x1b0df1 < _0x499ec4 - 0x1 ? _0x1b0df1 + 0x1 : _0x1b0df1 - 0x1,
          _0x2ad4a8 = _0x10532d[_0x1b0df1] + _0x10532d[_0x128f05],
          _0x82808c = Math["max"](
            _0xb63b1c,
            Math["min"](
              _0x2ad4a8 - _0xb63b1c,
              _0x458fe6(Number(_0x2a1e8e["value"]) || _0x10532d[_0x1b0df1]),
            ),
          );
        ((_0x10532d[_0x1b0df1] = _0x82808c),
          (_0x10532d[_0x128f05] = _0x458fe6(_0x2ad4a8 - _0x82808c)),
          _0x5c9b03());
      }),
        _0x420044["append"](_0x34e35f, _0x2a1e8e));
      let _0x1dc531 = _0x1f689d("div", {
          style:
            "display:grid;grid-template-columns:1.4fr\x201fr;gap:8px;padding:9px\x2011px;border-radius:9px;border:1px\x20solid\x20#e2e8f0;background:#fff;",
        }),
        _0x25f7fa = _0x1f689d(
          "select",
          { name: "drawerHandleStyle" },
          _0x1f689d("option", { value: "none", text: "无拉手" }),
          _0x1f689d("option", { value: "plate_u_224", text: "224\x20底板U型拉手" }),
          _0x1f689d("option", { value: "t_bar_001", text: "001\x20T型拉手" }),
          _0x1f689d("option", { value: "knob_101", text: "101\x20圆形拉手" }),
        ),
        _0x2ead33 = () => {
          let _0x5aa7d6 =
            _0x5cae01 === "aluminum-acrylic"
              ? [
                  ["none", "无拉手"],
                  ["plate_u_224", "224\x20底板U型拉手"],
                ]
              : [
                  ["none", "无拉手"],
                  ["arch_6834", "6834\x20弯管拉手"],
                  ["plate_u_224", "224\x20底板U型拉手"],
                  ["t_bar_001", "001\x20T型拉手"],
                  ["knob_101", "101\x20圆形拉手"],
                ];
          (_0x5aa7d6["some"](([_0x69c737]) => _0x69c737 === _0x394a6f) || (_0x394a6f = "none"),
            _0x25f7fa["replaceChildren"](
              ..._0x5aa7d6["map"](([_0x42c320, _0x117fec]) =>
                _0x1f689d("option", { value: _0x42c320, text: _0x117fec }),
              ),
            ),
            (_0x25f7fa["value"] = _0x394a6f));
        };
      (_0x2ead33(),
        (_0x25f7fa["onchange"] = () => {
          ((_0x394a6f = _0x25f7fa["value"]), _0x5c9b03());
        }));
      let _0x2bf518 = _0x1f689d(
        "select",
        { name: "drawerHandleColor" },
        _0x1f689d("option", { value: "silver", text: "银色" }),
        _0x1f689d("option", { value: "black", text: "黑色" }),
      );
      ((_0x2bf518["value"] = _0x17dfc2),
        (_0x2bf518["onchange"] = () => {
          _0x17dfc2 = _0x2bf518["value"];
        }),
        _0x1dc531["append"](
          _0x1f689d(
            "label",
            { style: "display:flex;flex-direction:column;gap:4px;margin:0;" },
            _0x1f689d("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "拉手样式",
            }),
            _0x25f7fa,
          ),
          _0x1f689d(
            "label",
            { style: "display:flex;flex-direction:column;gap:4px;margin:0;" },
            _0x1f689d("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "拉手颜色",
            }),
            _0x2bf518,
          ),
        ));
      let _0x225a51 = _0x1f689d("div", {
          style:
            "display:flex;flex-direction:column;gap:8px;padding:9px\x2011px;border-radius:9px;border:1px\x20solid\x20#e2e8f0;background:#fff;",
        }),
        _0x423cc1 = _0x1f689d("div", {
          style:
            "display:grid;grid-template-columns:1fr\x201fr;gap:6px;padding:3px;border-radius:8px;background:#f1f5f9;",
        }),
        _0x3f9178 = _0x1f689d("button", {
          type: "button",
          text: "系统自动（" + _0x88a660["autoDepth"] + "\x20mm）",
          style:
            "padding:6px\x208px;border-radius:6px;border:none;font-size:12px;font-weight:600;cursor:pointer;",
          onclick: () => {
            ((_0xa490c2 = "auto"), _0x5c9b03());
          },
        }),
        _0x51e267 = _0x1f689d("button", {
          type: "button",
          text: "手动深度",
          style:
            "padding:6px\x208px;border-radius:6px;border:none;font-size:12px;font-weight:600;cursor:pointer;",
          onclick: () => {
            ((_0xa490c2 = "custom"), _0x5c9b03());
          },
        });
      _0x423cc1["append"](_0x3f9178, _0x51e267);
      let _0x4295b8 = _0x1f689d("input", {
        name: "customDepth",
        type: "number",
        value: String(_0xb1afa5),
        min: 0x130,
        max: 0x7d0,
        step: 0.5,
        style: "width:100%;box-sizing:border-box;",
      });
      _0x4295b8["addEventListener"]("input", () => {
        ((_0xb1afa5 = Number(_0x4295b8["value"])), _0x33af32());
      });
      let _0x2242c6 = _0x1f689d(
        "label",
        { style: "display:flex;flex-direction:column;gap:4px;margin:0;" },
        _0x1f689d("span", { style: "font-size:12px;color:#475569;", text: "抽屉深度（mm）" }),
        _0x4295b8,
      );
      _0x225a51["append"](
        _0x1f689d("span", {
          style: "font-size:12.5px;font-weight:600;color:#0f172a;",
          text: "抽屉深度",
        }),
        _0x423cc1,
        _0x2242c6,
      );
      let _0x16b626 = _0x1f689d("div", {
          style:
            "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:9px\x2011px;border-radius:9px;border:1px\x20solid\x20#e2e8f0;background:#fff;",
        }),
        _0x2bd302 = _0x1f689d("input", {
          name: "topGap",
          type: "number",
          value: String(_0x472199),
          min: 0x0,
          max: 0x64,
          step: 0.5,
          style: "width:100%;box-sizing:border-box;",
        }),
        _0x336483 = _0x1f689d("input", {
          name: "bottomGap",
          type: "number",
          value: String(_0x692718),
          min: 0x0,
          max: 0x64,
          step: 0.5,
          style: "width:100%;box-sizing:border-box;",
        }),
        _0x5bd866 = _0x1f689d("input", {
          name: "interGap",
          type: "number",
          value: String(_0x218e0c),
          min: 0x0,
          max: 0x32,
          step: 0.5,
          style: "width:100%;box-sizing:border-box;",
        }),
        _0xef1e54 = () => {
          ((_0x472199 = Math["max"](0x0, Number(_0x2bd302["value"]) || 0x0)),
            (_0x692718 = Math["max"](0x0, Number(_0x336483["value"]) || 0x0)),
            (_0x218e0c = Math["max"](0x0, Number(_0x5bd866["value"]) || 0x0)),
            _0x1cc971(),
            _0x5c9b03());
        };
      (_0x2bd302["addEventListener"]("change", _0xef1e54),
        _0x2bd302["addEventListener"]("input", _0xef1e54),
        _0x336483["addEventListener"]("change", _0xef1e54),
        _0x336483["addEventListener"]("input", _0xef1e54),
        _0x5bd866["addEventListener"]("change", _0xef1e54),
        _0x5bd866["addEventListener"]("input", _0xef1e54),
        _0x16b626["append"](
          _0x1f689d(
            "label",
            { style: "display:flex;flex-direction:column;gap:4px;margin:0;" },
            _0x1f689d("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "上距边\x20mm",
            }),
            _0x2bd302,
          ),
          _0x1f689d(
            "label",
            { style: "display:flex;flex-direction:column;gap:4px;margin:0;" },
            _0x1f689d("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "下距边\x20mm",
            }),
            _0x336483,
          ),
          _0x1f689d(
            "label",
            { style: "display:flex;flex-direction:column;gap:4px;margin:0;" },
            _0x1f689d("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "抽间缝\x20mm",
            }),
            _0x5bd866,
          ),
        ));
      let _0x5020ed = _0x1f689d(
          "details",
          {
            style:
              "border:1px\x20solid\x20#e2e8f0;border-radius:9px;padding:8px\x2011px;background:#fff;",
          },
          _0x1f689d("summary", {
            style: "font-size:12.5px;font-weight:600;color:#334155;cursor:pointer;",
            text: "海洋板高级选项",
          }),
        ),
        _0x5a541d = _0x1f689d("div", {
          style: "margin-top:8px;display:flex;flex-direction:column;gap:6px;",
        });
      Wt(_0x5a541d, _0x1f689d, { allowProduction: !0x1, form: _0xdfbbd6 });
      let _0x5a879a = _0x5a541d["querySelector"]("[name=\x22constructionMode\x22]");
      (_0x5a879a &&
        ((_0x5a879a["value"] = "five_board_mixed"),
        _0x5a879a["dispatchEvent"](new Event("change", { bubbles: !0x0 }))),
        _0x5020ed["append"](_0x5a541d));
      let _0x33ad27 = _0x1f689d(
          "details",
          {
            style:
              "border:1px\x20solid\x20#e2e8f0;border-radius:9px;padding:8px\x2011px;background:#fff;",
          },
          _0x1f689d("summary", {
            style: "font-size:12.5px;font-weight:600;color:#334155;cursor:pointer;",
            text: "铝框高级选项",
          }),
        ),
        _0x5100fa = _0x1f689d("div", {
          style: "margin-top:8px;display:flex;flex-direction:column;gap:6px;",
        });
      (Ot(_0x5100fa),
        _0x5100fa["append"](
          _0x1f689d(
            "label",
            {},
            _0x1f689d("span", { text: "槽内层板托总数（套）" }),
            _0x1f689d("input", {
              name: "supportCount",
              type: "number",
              value: 0x4,
              min: 0x4,
              max: 0x28,
              step: 0x1,
              required: "",
            }),
          ),
        ),
        _0x33ad27["append"](_0x5100fa));
      let _0x3ad0e9 = _0x1f689d("div", {
        style:
          "font-size:12px;color:#475569;padding:6px\x2010px;border-radius:7px;background:#f8fafc;border:1px\x20solid\x20#e2e8f0;font-variant-numeric:tabular-nums;",
      });
      (_0xe7c454["append"](
        _0x410460,
        _0x420044,
        _0x1dc531,
        _0x225a51,
        _0x16b626,
        _0x5020ed,
        _0x33ad27,
        _0x3ad0e9,
      ),
        _0x27d4a2["append"](_0x4c695f, _0xe7c454));
      let _0x28d972 = _0x1f689d(
        "div",
        { class: "dialog-buttons", style: "margin-top:auto;padding-top:4px;" },
        _0x1f689d("button", { type: "button", text: "取消", onclick: () => _0xbdfeb0["close"]() }),
        _0x1f689d("button", { type: "submit", class: "primary", text: "确认放置抽屉" }),
      );
      _0xdfbbd6["append"](_0x55e61b, _0x27d4a2, _0x25a74c, _0x28d972);
      let _0x33af32 = () => {
          let _0x4c6162 =
              _0xa490c2 === "custom"
                ? _0x458fe6(Number(_0x4295b8["value"]) || 0x0)
                : _0x88a660["autoDepth"],
            _0x5e9577 = Math["max"](0x12c, _0x4c6162 - 0x14),
            _0x279453 =
              [..._0x4e4378]
                ["reverse"]()
                ["find"](
                  (_0x1b88c6) =>
                    _0x1b88c6 + 0x4 <= _0x4c6162 + 0.15 && _0x1b88c6 <= _0x5e9577 + 0.15,
                ) || null,
            _0x124179 = _0x31307d(),
            _0x5ce613 = _0x10532d["findIndex"]((_0x5bf3a9) => _0x5bf3a9 < _0x124179);
          ((_0x3df5a3["textContent"] = "共\x20" + _0x10532d["length"] + "\x20抽"),
            _0x5ce613 >= 0x0
              ? ((_0x3ad0e9["textContent"] =
                  "第\x20" + (_0x5ce613 + 0x1) + "\x20抽高度不足\x20" + _0x124179 + "\x20mm"),
                (_0x3ad0e9["style"]["color"] = "#dc2626"))
              : _0x279453
                ? ((_0x3ad0e9["textContent"] =
                    _0x10532d["length"] +
                    "\x20抽\x20·\x20深\x20" +
                    _0x4c6162 +
                    "\x20mm\x20·\x20" +
                    _0x279453 +
                    "\x20mm\x20滑轨"),
                  (_0x3ad0e9["style"]["color"] = "#334155"))
                : ((_0x3ad0e9["textContent"] =
                    "深度\x20" + _0x4c6162 + "\x20mm\x20无法匹配标准滑轨"),
                  (_0x3ad0e9["style"]["color"] = "#dc2626")));
        },
        _0x5c9b03 = () => {
          for (let _0x4ae6cd of _0x247450) {
            let _0x5da1d6 = _0x5cae01 === _0x4ae6cd["id"];
            ((_0x320817[_0x4ae6cd["id"]]["style"]["border"] = _0x5da1d6
              ? "1.5px\x20solid\x20#1d6ce0"
              : "1px\x20solid\x20#cbd5e1"),
              (_0x320817[_0x4ae6cd["id"]]["style"]["background"] = _0x5da1d6
                ? "#eff6ff"
                : "#ffffff"),
              (_0x320817[_0x4ae6cd["id"]]["style"]["color"] = _0x5da1d6 ? "#1d4ed8" : "#0f172a"));
          }
          ((_0x218a12["disabled"] =
            _0x10532d["length"] >= 0xa || _0x10532d["length"] >= _0x35d213()),
            (_0xfcae52["disabled"] = _0x10532d["length"] <= 0x1),
            (_0x5d4048["disabled"] = _0x10532d["length"] <= 0x1),
            (_0x34e35f["textContent"] = "第\x20" + (_0x1b0df1 + 0x1) + "\x20抽高度（mm）"),
            (_0x2a1e8e["value"] = String(_0x10532d[_0x1b0df1] ?? "")),
            (_0x2a1e8e["disabled"] = _0x10532d["length"] <= 0x1),
            _0x2ead33(),
            (_0x2bf518["disabled"] = _0x394a6f === "none"),
            (_0x3f9178["style"]["background"] = _0xa490c2 === "auto" ? "#ffffff" : "transparent"),
            (_0x3f9178["style"]["color"] = _0xa490c2 === "auto" ? "#1d6ce0" : "#64748b"),
            (_0x3f9178["style"]["boxShadow"] =
              _0xa490c2 === "auto" ? "0\x201px\x202px\x20rgba(15,23,42,0.08)" : "none"),
            (_0x51e267["style"]["background"] = _0xa490c2 === "custom" ? "#ffffff" : "transparent"),
            (_0x51e267["style"]["color"] = _0xa490c2 === "custom" ? "#1d6ce0" : "#64748b"),
            (_0x51e267["style"]["boxShadow"] =
              _0xa490c2 === "custom" ? "0\x201px\x202px\x20rgba(15,23,42,0.08)" : "none"),
            (_0x2242c6["hidden"] = _0xa490c2 !== "custom"),
            (_0x4295b8["disabled"] = _0xa490c2 !== "custom"),
            (_0x5020ed["hidden"] = _0x5cae01 !== "wood"),
            (_0x33ad27["hidden"] = _0x5cae01 !== "aluminum-acrylic"),
            (_0x25a74c["hidden"] = !0x0),
            _0x33af32(),
            _0x2671cd());
        };
      ((_0xbdfeb0 = _0x1b7833["ui"]["dialog"]("抽屉配置", _0xdfbbd6, { width: 0x348 })),
        (_0xbdfeb0["dataset"]["drawerStep"] = "opening-config"));
      let _0x397648 = typeof ResizeObserver < "u" ? new ResizeObserver(() => _0x2671cd()) : null;
      (_0x397648?.["observe"](_0x6ec645),
        (_0xdfbbd6["onsubmit"] = (_0x132e65) => {
          if ((_0x132e65["preventDefault"](), !!_0xdfbbd6["reportValidity"]()))
            try {
              if (_0x1b7833["doc"]["state"] !== _0x42ac64)
                throw Error("工程已变化，请重新点击柜体开口");
              let _0xe5fdc1 = Object["fromEntries"](new FormData(_0xdfbbd6)),
                _0x845f0c = {
                  kind: _0x5cae01,
                  count: _0x10532d["length"],
                  slotHeights: [..._0x10532d],
                  depthMode: _0xa490c2,
                  customDepth:
                    _0xa490c2 === "custom"
                      ? _0x458fe6(_0xe5fdc1["customDepth"])
                      : _0x88a660["autoDepth"],
                  topGap:
                    Math["round"](
                      Math["max"](0x0, Number(_0xe5fdc1["topGap"] ?? 0x5) || 0x0) * 0x2,
                    ) / 0x2,
                  bottomGap:
                    Math["round"](
                      Math["max"](0x0, Number(_0xe5fdc1["bottomGap"] ?? 0x5) || 0x0) * 0x2,
                    ) / 0x2,
                  interGap:
                    Math["round"](
                      Math["max"](0x0, Number(_0xe5fdc1["interGap"] ?? 0x3) || 0x0) * 0x2,
                    ) / 0x2,
                  handleStyleId: _0x394a6f,
                  handleColor: _0x17dfc2,
                  woodFields: _0x5cae01 === "wood" ? Ft(_0xe5fdc1) : void 0x0,
                  front: _0x5cae01 === "aluminum-acrylic" ? Bt(_0xe5fdc1) : void 0x0,
                  supportCount:
                    _0x5cae01 === "aluminum-acrylic"
                      ? Number(_0xe5fdc1["supportCount"] || 0x4)
                      : void 0x0,
                },
                _0x39fa61 = null;
              (_0x1b7833["doc"]["transact"](
                "开口放置\x20" + _0x10532d["length"] + "\x20个抽屉",
                (_0x17ee70) => {
                  if (_0x1b7833["doc"]["state"] !== _0x42ac64)
                    throw Error("工程已变化，请重新点击柜体开口");
                  _0x39fa61 = _t(_0x17ee70, _0x2b7b19, _0x845f0c);
                },
              ),
                _0x8b5189(_0x1b7833["doc"], At, {
                  kind: _0x5cae01,
                  count: _0x10532d["length"],
                  depthMode: _0xa490c2,
                  customDepth: _0x845f0c["customDepth"],
                  topGap: _0x845f0c["topGap"],
                  bottomGap: _0x845f0c["bottomGap"],
                  interGap: _0x845f0c["interGap"],
                  handleStyleId: _0x394a6f,
                  handleColor: _0x17dfc2,
                }),
                _0xbdfeb0["close"](),
                _0x1b7833["doc"]["select"](_0x39fa61["drawerIds"]));
              let _0x54b761 = _0x39fa61["createdRailIds"]["length"]
                  ? "，补齐\x20" + _0x39fa61["createdRailIds"]["length"] + "\x20根侧纵梁"
                  : "",
                _0x1084f3 = _0x39fa61["handleIds"]?.["length"]
                  ? "，配\x20" + _0x39fa61["handleIds"]["length"] + "\x20个拉手"
                  : "";
              _0x1b7833["ui"]["message"](
                "已放置\x20" +
                  _0x39fa61["count"] +
                  "\x20个" +
                  (_0x5cae01 === "wood" ? "海洋板抽屉" : "铝型材+亚克力抽屉") +
                  "（深\x20" +
                  _0x39fa61["openingDepth"] +
                  "\x20mm，" +
                  _0x39fa61["slideLength"] +
                  "\x20mm\x20滑轨" +
                  _0x54b761 +
                  _0x1084f3 +
                  "）。",
              );
            } catch (_0x394603) {
              ((_0x25a74c["textContent"] = _0x394603["message"]), (_0x25a74c["hidden"] = !0x1));
            }
        }),
        _0xbdfeb0["addEventListener"]("close", () => {
          (_0x397648?.["disconnect"](), (_0xbdfeb0 = null), _0x22fd7e["clearPreview"]());
        }),
        _0x5c9b03());
    };
  return (
    _0x21438b(),
    {
      hint: "抽屉\x20·\x20点击柜体开口中的蓝色“＋”标记放置抽屉（缺滑轨型材自动补齐）；Esc\x20退出",
      up() {
        let _0x150224 = _0x5b1ed1(
          _0x1b7833["input"]["pointer"]["x"],
          _0x1b7833["input"]["pointer"]["y"],
        );
        _0x150224
          ? _0x2dff04(_0x150224)
          : _0x1b7833["ui"]["message"]("请点击可见柜架开口内的“＋”标记。", !0x0);
      },
      cancel() {
        (cancelAnimationFrame(_0x273d49),
          _0xbdfeb0?.["close"](),
          _0x340f1f["remove"](),
          _0x22fd7e["clearPreview"]());
      },
    }
  );
}
function Gt(_0x248e82, _0x169f07, _0xeb5f86, _0x4edbed, _0x1863f2, _0x53472) {
  let _0x490138 = _0x53472["mount"]["frontPostIds"]["length"],
    _0xe5822b = _0x53472["mount"]["rearPostIds"]["length"];
  if ((_0x490138 || _0xe5822b) && (_0x490138 !== 0x2 || _0xe5822b !== 0x2))
    throw Error("当前左右框架前后立柱不完整，无法可靠推算柜体外深；请补齐两侧前后立柱");
  if (_0x1863f2["kind"] === "aluminum-acrylic") return _0x5cf6e4(_0x248e82, _0x53472, _0x1863f2);
  let _0x29dd2e = _0x163fc4(_0x53472["frameDepth"]),
    _0x2ff126 = _0x29dd2e - 0x14;
  for (let _0x12a499 of [..._0x4e4378]["reverse"]())
    if (!(_0x12a499 + 0x4 > _0x29dd2e + 0.15 || _0x12a499 > _0x2ff126))
      try {
        let _0x353927 = _0x38f0ae({
          ..._0x1863f2,
          openingDepth: _0x29dd2e,
          boxDepth: _0x2ff126,
          slideLength: _0x12a499,
          openingWidth: _0x163fc4(_0x53472["openingWidth"]),
          mountProfileSize: _0x53472["mountProfileSize"],
          railSetback: _0x53472["railSetback"],
        });
        if (_0x1863f2["kind"] === "wood") return { resolved: _0x353927, mount: _0x53472 };
        let _0x263f5d = _0x1675ba(_0x248e82, _0x169f07, _0xeb5f86, _0x4edbed, {
          slideLength: _0x12a499,
          openingDepth: _0x29dd2e,
          openingHeight: _0x353927["dimensions"]["openingHeight"],
          boxHeight: _0x353927["dimensions"]["boxHeight"],
          railSetback: _0x53472["railSetback"],
          mountingStations: _0x55acd5(Object["values"](_0x353927["definitions"])[0x0]),
          sideClearance: _0x353927["dimensions"]["sideClearance"],
        });
        return { resolved: _0x353927, mount: _0x263f5d };
      } catch (_0x5f53d1) {
        if (!/固定轨.*孔|安装孔|纵向孔/["test"](_0x5f53d1["message"])) throw _0x5f53d1;
      }
  throw Error(
    "两侧纵梁共同覆盖\x20" +
      _0x53472["availableDepth"] +
      "\x20mm，无法安装\x20300\x20mm\x20及以上的标准滑轨；请延长侧纵梁",
  );
}
function bn(
  _0x358a57,
  {
    prepared: _0x25607a,
    spec: _0x2ad129,
    replaceEntityId: _0x5aaff7 = null,
    mode: _0x487f0d = null,
  } = {},
) {
  if (_0x487f0d === "opening" || (!_0x25607a && !_0x2ad129 && !_0x5aaff7)) return Xt(_0x358a57);
  let _0x58b82a = _0x25607a?.["entities"][0x0],
    _0x469fe1 =
      _0x2ad129?.["kind"] === "aluminum-acrylic" ||
      _0x358a57["doc"]["state"]["definitions"][_0x58b82a?.["componentId"]]?.["drawerSpec"]?.[
        "kind"
      ] === "aluminum-acrylic" ||
      _0x25607a?.["definitions"][_0x58b82a?.["componentId"]]?.["drawerSpec"]?.["kind"] ===
        "aluminum-acrylic";
  if (_0x2ad129?.["kind"] === "wood" && _0x2ad129["autoDualBeam"]) {
    let _0x3b4d16 = _0x358a57["doc"]["state"],
      _0x2d3b52 = null,
      _0x240e57 = () => {
        ((_0x2d3b52 = null),
          (_0x358a57["viewport"]["drawerPickRailId"] = null),
          _0x358a57["viewport"]["highlight"]?.(),
          _0x358a57["viewport"]["clearPreview"]());
      };
    return {
      hint: "木抽屉\x20·\x20先点靠柜前的一根侧纵梁，再点另一侧纵梁；自动测宽并放置",
      up(_0x2de0d8) {
        if (_0x358a57["doc"]["state"] !== _0x3b4d16)
          throw (_0x240e57(), Error("工程已变化，请重新设置抽屉"));
        let _0x1fdb54 = _0x358a57["viewport"]["hit"]?.(
            _0x358a57["input"]["pointer"]["x"],
            _0x358a57["input"]["pointer"]["y"],
          ),
          _0x34d0ca = _0x358a57["viewport"]["hit"]
            ? _0x1fdb54?.["object"]?.["userData"]?.["entityId"]
            : _0x2de0d8["id"];
        if (!_0x34d0ca) throw Error("请点击真实的柜体侧纵梁");
        if (!_0x2d3b52) {
          (_0x2d70a2(_0x3b4d16, _0x34d0ca),
            (_0x2d3b52 = {
              id: _0x34d0ca,
              point: (_0x1fdb54?.["point"] || _0x2de0d8["point"])["toArray"](),
            }),
            (_0x358a57["viewport"]["drawerPickRailId"] = _0x34d0ca),
            _0x358a57["viewport"]["highlight"]?.(),
            _0x358a57["ui"]["message"]("已选第一根侧纵梁；请点击另一侧纵梁。"));
          return;
        }
        let _0x50d4a9 = _0x1675ba(_0x3b4d16, _0x2d3b52["id"], _0x34d0ca, _0x2d3b52["point"]),
          _0x113cf9 = _0x163fc4(_0x50d4a9["openingWidth"]),
          _0x1e7053 = { ..._0x2ad129, openingWidth: _0x113cf9 };
        _0x1e7053["productionRecipe"] &&
          (delete _0x1e7053["productionRecipe"],
          delete _0x1e7053["bottomThickness"],
          _0x358a57["ui"]["message"](
            "当前框架尺寸优先于插件固定尺寸核验预设，改用当前参数的通用轮廓；生产加工仍需核验。",
          ));
        let { resolved: _0x58d4f3 } = Gt(
            _0x3b4d16,
            _0x2d3b52["id"],
            _0x34d0ca,
            _0x2d3b52["point"],
            _0x1e7053,
            _0x50d4a9,
          ),
          _0x47b97b = Object["values"](_0x58d4f3["definitions"])[0x0],
          _0x447574 = _0x47b97b["bounds"],
          _0x45f1de = new _0x17e845["Quaternion"](..._0x50d4a9["quaternion"]),
          _0xf3b63e = new _0x17e845["Vector3"](
            _0x447574["min"][0x0],
            _0x447574["min"][0x1],
            _0x447574["min"][0x2],
          )["applyQuaternion"](_0x45f1de),
          _0x4361eb = new _0x17e845["Vector3"](..._0x50d4a9["position"])["sub"](_0xf3b63e),
          _0x18b86a = _0x47b97b["meshData"]["parts"]["find"](
            (_0x28106a) =>
              _0x28106a["role"] === "slide" &&
              _0x28106a["drawerStage"] === "cabinet" &&
              _0x28106a["side"] === "left",
          );
        if (_0x1e7053["centeredSideRails"]) {
          if (!_0x18b86a) throw Error("木抽屉固定轨缺失，无法对准柜体安装槽");
          let _0x5c8373 = _0x18b86a["positions"]["filter"](
            (_0x10c978, _0x3bd7dd) => _0x3bd7dd % 0x3 === 0x2,
          );
          _0x4361eb["z"] =
            _0x50d4a9["slotZ"] - (Math["min"](..._0x5c8373) + Math["max"](..._0x5c8373)) / 0x2;
        }
        let _0x3686dc = {
          ..._0x58d4f3["entities"][0x0],
          position: _0x4361eb["toArray"](),
          quaternion: _0x50d4a9["quaternion"],
          id: crypto["randomUUID"](),
        };
        (_0x358a57["doc"]["transact"]("双梁实测放置木抽屉", (_0x5d39a2) => {
          if (_0x358a57["doc"]["state"] !== _0x3b4d16) throw Error("工程已变化，请重新设置抽屉");
          let _0x4c7ac4 = _0x5d39a2["definitions"][_0x47b97b["id"]];
          if (_0x4c7ac4 && _0x4c7ac4["meshHash"] !== _0x47b97b["meshHash"])
            throw Error("抽屉组件定义冲突");
          ((_0x5d39a2["definitions"][_0x47b97b["id"]] = _0x47b97b),
            _0x5d39a2["entities"]["push"](_0x3686dc));
        }),
          _0x240e57(),
          _0x358a57["input"]["activate"]("select"),
          _0x358a57["doc"]["select"]([_0x3686dc["id"]]),
          _0x358a57["ui"]["message"](
            "木抽屉已放置：实测净宽\x20" +
              _0x113cf9 +
              "\x20mm，盒体深度\x20" +
              _0x58d4f3["dimensions"]["boxDepth"] +
              "\x20mm，标准滑轨\x20" +
              _0x58d4f3["dimensions"]["slideLength"] +
              "\x20mm。",
          ));
      },
      cancel: _0x240e57,
    };
  }
  if (_0x469fe1) {
    let _0x201d95 = _0x358a57["doc"]["state"],
      _0x4a7be8 = null,
      _0x40609e = () => {
        ((_0x4a7be8 = null),
          (_0x358a57["viewport"]["drawerPickRailId"] = null),
          _0x358a57["viewport"]["highlight"]?.());
      };
    return {
      hint: "抽屉\x20·\x20点击靠柜前的第一根侧纵梁，再点击另一根侧纵梁；自动求净宽和姿态",
      up(_0x55e0dd) {
        if (_0x358a57["doc"]["state"] !== _0x201d95)
          throw (_0x40609e(), Error("工程已变化，请重新设置抽屉"));
        let _0x5b3e85 = _0x358a57["viewport"]["hit"]?.(
            _0x358a57["input"]["pointer"]["x"],
            _0x358a57["input"]["pointer"]["y"],
          ),
          _0x54611e = _0x358a57["viewport"]["hit"]
            ? _0x5b3e85?.["object"]?.["userData"]?.["entityId"]
            : _0x55e0dd["id"];
        if (!_0x54611e) throw Error("请点击真实的柜体侧纵梁");
        if (!_0x4a7be8) {
          (_0x2d70a2(_0x201d95, _0x54611e),
            (_0x4a7be8 = {
              id: _0x54611e,
              point: (_0x5b3e85?.["point"] || _0x55e0dd["point"])["toArray"](),
            }),
            (_0x358a57["viewport"]["drawerPickRailId"] = _0x54611e),
            _0x358a57["viewport"]["highlight"]?.(),
            _0x358a57["ui"]["message"]("已选第一根侧纵梁；请点击另一侧纵梁。"));
          return;
        }
        let _0x26f60c = _0x2ad129 || Object["values"](_0x25607a["definitions"])[0x0]["drawerSpec"],
          _0x3bacf9 = _0x1675ba(_0x201d95, _0x4a7be8["id"], _0x54611e, _0x4a7be8["point"], {
            openingHeight: _0x26f60c["openingHeight"],
            boxHeight: _0x5d1d0d({ ..._0x26f60c, version: 0x4 }),
            sideClearance: _0x26f60c["sideClearance"] ?? (_0x2ad129 ? 0xd : 12.7),
          }),
          _0x49d999,
          _0x84fd8a;
        if (_0x2ad129)
          ({ resolved: _0x49d999, mount: _0x84fd8a } = Gt(
            _0x201d95,
            _0x4a7be8["id"],
            _0x54611e,
            _0x4a7be8["point"],
            { ..._0x26f60c, version: 0x4 },
            _0x3bacf9,
          ));
        else {
          let _0x32488c = Math["min"](
            _0x26f60c["openingDepth"],
            Math["floor"](_0x3bacf9["frameDepth"] * 0x2) / 0x2,
          );
          ((_0x49d999 = _0x38f0ae({
            ..._0x26f60c,
            version: 0x4,
            ...(_0x26f60c["version"] === 0x4 && _0x26f60c["sideClearance"] === void 0x0
              ? { sideClearance: 12.7 }
              : {}),
            openingDepth: _0x32488c,
            ...(_0x26f60c["boxDepth"] !== void 0x0 ? { boxDepth: _0x32488c - 0x14 } : {}),
            openingWidth: _0x3bacf9["openingWidth"],
            mountProfileSize: _0x3bacf9["mountProfileSize"],
            railSetback: _0x3bacf9["railSetback"],
          })),
            (_0x84fd8a = _0x1675ba(_0x201d95, _0x4a7be8["id"], _0x54611e, _0x4a7be8["point"], {
              slideLength: _0x49d999["dimensions"]["slideLength"],
              openingDepth: _0x49d999["dimensions"]["openingDepth"],
              openingHeight: _0x49d999["dimensions"]["openingHeight"],
              boxHeight: _0x49d999["dimensions"]["boxHeight"],
              railSetback: _0x3bacf9["railSetback"],
              mountingStations: _0x55acd5(Object["values"](_0x49d999["definitions"])[0x0]),
              sideClearance: _0x49d999["dimensions"]["sideClearance"],
            })));
        }
        let _0x167eee = {
          ..._0x49d999["entities"][0x0],
          position: _0x84fd8a["position"],
          quaternion: _0x84fd8a["quaternion"],
          mount: _0x84fd8a["mount"],
          id: _0x5aaff7 || crypto["randomUUID"](),
          drawer: {
            ..._0x49d999["entities"][0x0]["drawer"],
            slideSelection: _0x2ad129 ? "automatic" : "manual",
          },
        };
        (_0x358a57["doc"]["transact"](_0x5aaff7 ? "重新绑定抽屉宿主" : "安装抽屉", (_0x375493) => {
          if (_0x358a57["doc"]["state"] !== _0x201d95) throw Error("工程已变化，请重新设置抽屉");
          for (let [_0x45fe23, _0x4da37a] of Object["entries"](_0x49d999["definitions"])) {
            let _0x5d797a = _0x375493["definitions"][_0x45fe23];
            if (_0x5d797a && _0x5d797a["meshHash"] !== _0x4da37a["meshHash"])
              throw Error("抽屉组件定义冲突");
            _0x375493["definitions"][_0x45fe23] = _0x4da37a;
          }
          if (_0x5aaff7) {
            let _0x282d9b = _0x375493["entities"]["findIndex"](
              (_0x8573a6) => _0x8573a6["id"] === _0x5aaff7,
            );
            if (_0x282d9b < 0x0 || _0x375493["entities"][_0x282d9b]["locked"])
              throw Error("原抽屉不存在或已锁定");
            let _0x1651cc = _0x375493["entities"][_0x282d9b],
              _0x43347f = _0x5f4d59(
                _0x375493["definitions"][_0x1651cc["componentId"]],
                Object["values"](_0x49d999["definitions"])[0x0],
                _0x1651cc["partMaterials"],
              );
            if (_0x43347f === null) throw Error("原抽屉分件材质无法匹配新滑轨，已停止重新绑定");
            _0x375493["entities"][_0x282d9b] = {
              ..._0x1651cc,
              ..._0x167eee,
              name:
                _0x1651cc["name"] === _0x375493["definitions"][_0x1651cc["componentId"]]?.["name"]
                  ? _0x167eee["name"]
                  : _0x1651cc["name"],
              ...(_0x43347f ? { partMaterials: _0x43347f } : {}),
            };
          } else _0x375493["entities"]["push"](_0x167eee);
        }),
          _0x40609e(),
          _0x358a57["input"]["activate"]("select"),
          _0x358a57["doc"]["select"]([_0x167eee["id"]]),
          _0x358a57["ui"]["message"](
            "抽屉已绑定两根\x20" +
              _0x84fd8a["mountProfileSize"] +
              _0x84fd8a["mountProfileSize"] +
              "\x20纵梁，实测净宽\x20" +
              _0x84fd8a["openingWidth"] +
              "\x20mm，盒体深度\x20" +
              _0x49d999["dimensions"]["boxDepth"] +
              "\x20mm，标准滑轨\x20" +
              _0x49d999["dimensions"]["slideLength"] +
              "\x20mm。" +
              (_0x49d999["dimensions"]["warnings"]?.["join"]("；") || ""),
          ));
      },
      cancel() {
        (_0x40609e(), _0x358a57["viewport"]["clearPreview"]());
      },
    };
  }
  let _0x4f47df = 0x0,
    _0x36754b = null,
    _0x420575 = (_0x45b4ab) => ({
      position: _0x45b4ab["toArray"](),
      quaternion: new _0x17e845["Quaternion"]()
        ["setFromAxisAngle"](
          new _0x17e845["Vector3"](0x0, 0x0, 0x1),
          (_0x4f47df * Math["PI"]) / 0x2,
        )
        ["toArray"](),
    }),
    _0x5e1b03 = (_0x50ddf8) => {
      let _0x20d311 = _0x420575(_0x50ddf8),
        _0x4ef7fb = { ..._0x58b82a, ..._0x20d311 };
      _0x358a57["viewport"]["previewEntities"]([_0x4ef7fb], {
        ..._0x358a57["doc"]["state"],
        definitions: { ..._0x358a57["doc"]["state"]["definitions"], ..._0x25607a["definitions"] },
        entities: [..._0x358a57["doc"]["state"]["entities"], _0x4ef7fb],
      });
    };
  return {
    hint: "抽屉\x20·\x20指定前左下角放置点；Tab\x20切换朝向；生成后选择对象按\x20Q\x20旋转",
    move(_0x122cd9) {
      ((_0x36754b = _0x122cd9["point"]["clone"]()), _0x5e1b03(_0x36754b));
    },
    key(_0x3ac5e9) {
      return _0x3ac5e9["key"] !== "Tab"
        ? !0x1
        : (_0x3ac5e9["preventDefault"](),
          (_0x4f47df = (_0x4f47df + (_0x3ac5e9["shiftKey"] ? 0x3 : 0x1)) % 0x4),
          _0x36754b && _0x5e1b03(_0x36754b),
          !0x0);
    },
    up(_0x1a24c4) {
      let _0x42cfb8 = _0x420575(_0x1a24c4["point"]),
        _0x6d1310 = { ..._0x58b82a, ..._0x42cfb8, id: crypto["randomUUID"]() };
      (_0x358a57["doc"]["transact"]("放置抽屉", (_0x73e687) => {
        for (let [_0x5270f2, _0x970930] of Object["entries"](_0x25607a["definitions"])) {
          let _0x733a7f = _0x73e687["definitions"][_0x5270f2];
          if (_0x733a7f && _0x733a7f["meshHash"] !== _0x970930["meshHash"])
            throw Error("抽屉组件定义冲突");
          _0x73e687["definitions"][_0x5270f2] = _0x970930;
        }
        _0x73e687["entities"]["push"](_0x6d1310);
      }),
        _0x358a57["doc"]["select"]([_0x6d1310["id"]]),
        _0x358a57["input"]["activate"]("select"),
        _0x358a57["ui"]["message"]("抽屉已生成；选择后按\x20Q\x20可整体旋转。"));
    },
    cancel() {
      _0x358a57["viewport"]["clearPreview"]();
    },
  };
}
function xn(_0x3c309c, _0x40dac3) {
  let _0x4f6b31 =
    _0x3c309c["doc"]["state"]["definitions"][_0x40dac3["componentId"]]?.["drawerSpec"];
  if (_0x4f6b31?.["kind"] !== "aluminum-acrylic") throw Error("请选择铝框抽屉");
  if (_0x40dac3["locked"]) throw Error("请先解除抽屉锁定");
  let _0x24bc13 = _0x38f0ae({
    ..._0x4f6b31,
    version: 0x4,
    ...(_0x4f6b31["version"] === 0x4 && _0x4f6b31["sideClearance"] === void 0x0
      ? { sideClearance: 12.7 }
      : {}),
  });
  (_0x3c309c["input"]["activate"]("drawer", {
    prepared: _0x24bc13,
    replaceEntityId: _0x40dac3["id"],
  }),
    _0x3c309c["ui"]["message"](
      "点击一根侧纵梁靠柜前的端部，再点击另一侧；原抽屉将按实测净宽升级并绑定。",
    ));
}
function yn(_0x3e8a0, _0xdbfe39) {
  let _0x42089a = _0x3e8a0["doc"]["state"]["definitions"][_0xdbfe39["componentId"]],
    _0x3b4a8a = _0x42089a?.["drawerSpec"];
  if (_0x3b4a8a?.["kind"] !== "aluminum-acrylic" || _0x3b4a8a["version"] !== 0x4)
    throw Error("请选择\x20v4\x20铝框抽屉");
  if (_0xdbfe39["locked"]) throw Error("请先解除抽屉锁定");
  let _0xe582f2 = _0x1f689d("form"),
    _0x37e7be = _0x1f689d("p", { class: "board-surface-status\x20error", hidden: "" }),
    _0x26afc4 = _0x3b4a8a["openingWidth"] - 0x2 * (_0x3b4a8a["sideClearance"] ?? 12.7),
    _0x4ae047 = _0x5d1d0d(_0x3b4a8a);
  (Ot(_0xe582f2, _0x3b4a8a["front"], _0x26afc4, _0x4ae047),
    _0xe582f2["append"](
      _0x37e7be,
      _0x1f689d(
        "div",
        { class: "dialog-buttons" },
        _0x1f689d("button", { type: "submit", class: "primary", text: "更新当前抽屉" }),
      ),
    ));
  let _0x1e8449 = _0x3e8a0["ui"]["dialog"]("修改独立抽面", _0xe582f2);
  _0xe582f2["onsubmit"] = (_0x31d2b9) => {
    if ((_0x31d2b9["preventDefault"](), !!_0xe582f2["reportValidity"]()))
      try {
        let _0x476755 = _0x38f0ae({
            ..._0x3b4a8a,
            sideClearance: _0x3b4a8a["sideClearance"] ?? 12.7,
            front: void 0x0,
            frontWidth: void 0x0,
            frontHeight: void 0x0,
            ...Bt(Object["fromEntries"](new FormData(_0xe582f2))),
          }),
          _0x50dbbd = Object["values"](_0x476755["definitions"])[0x0];
        (_0x3e8a0["doc"]["transact"]("修改抽屉抽面", (_0x43e8e9) => {
          let _0x153e1e = _0x43e8e9["entities"]["find"](
            (_0x9a7e2c) => _0x9a7e2c["id"] === _0xdbfe39["id"],
          );
          if (!_0x153e1e || _0x153e1e["componentId"] !== _0x42089a["id"] || _0x153e1e["locked"])
            throw Error("抽屉已变化或已锁定，请重新选择");
          let _0x57d1b1 = _0x43e8e9["definitions"][_0x50dbbd["id"]];
          if (_0x57d1b1 && _0x57d1b1["meshHash"] !== _0x50dbbd["meshHash"])
            throw Error("抽屉组件定义冲突");
          ((_0x43e8e9["definitions"][_0x50dbbd["id"]] = _0x50dbbd),
            (_0x153e1e["componentId"] = _0x50dbbd["id"]),
            _0x153e1e["name"] === _0x42089a["name"] && (_0x153e1e["name"] = _0x50dbbd["name"]));
        }),
          _0x3e8a0["doc"]["select"]([_0xdbfe39["id"]]),
          _0x1e8449["close"](),
          _0x3e8a0["ui"]["message"]("当前抽屉抽面已更新。"));
      } catch (_0x3760e7) {
        ((_0x37e7be["textContent"] = _0x3760e7["message"]), (_0x37e7be["hidden"] = !0x1));
      }
  };
}
async function vn(_0x3961c3, _0x34a722) {
  let _0x5a077c = _0x3961c3["doc"]["state"]["definitions"][_0x34a722["componentId"]],
    _0x48e5f6 = _0x5a077c?.["drawerSpec"];
  if (_0x48e5f6?.["kind"] !== "aluminum-acrylic" || _0x48e5f6["version"] < 0x3)
    throw Error("当前对象不是可调层板托的铝框抽屉");
  let _0x527784 = _0x1f689d("form"),
    _0x231d51 = _0x1f689d("input", {
      type: "number",
      value: _0x48e5f6["supportCount"],
      min: 0x4,
      max: 0x28,
      step: 0x1,
      required: "",
    }),
    _0x6c153c = _0x1f689d("p", { class: "board-surface-status\x20error", hidden: "" });
  _0x527784["append"](
    _0x1f689d(
      "label",
      {},
      _0x1f689d("span", { text: "槽内层板托总数（套，至少每边\x201\x20套）" }),
      _0x231d51,
    ),
    _0x6c153c,
    _0x1f689d(
      "div",
      { class: "dialog-buttons" },
      _0x1f689d("button", { type: "submit", class: "primary", text: "更新当前抽屉" }),
    ),
  );
  let _0x2956fd = _0x3961c3["ui"]["dialog"]("修改层板托数量", _0x527784);
  _0x527784["onsubmit"] = (_0x21c18a) => {
    if ((_0x21c18a["preventDefault"](), !!_0x527784["reportValidity"]()))
      try {
        let _0x484050 = Number(_0x231d51["value"]);
        if (_0x484050 === _0x48e5f6["supportCount"]) {
          _0x2956fd["close"]();
          return;
        }
        let _0x1b3b77 = _0x38f0ae({
            ..._0x48e5f6,
            ...(_0x48e5f6["version"] === 0x4
              ? { sideClearance: _0x48e5f6["sideClearance"] ?? 12.7 }
              : {}),
            supportCount: _0x484050,
          }),
          _0xe9427c = Object["values"](_0x1b3b77["definitions"])[0x0];
        (_0x3961c3["doc"]["transact"]("修改抽屉层板托数量", (_0x48b6c6) => {
          let _0x420f33 = _0x48b6c6["entities"]["find"](
            (_0x3343e9) => _0x3343e9["id"] === _0x34a722["id"],
          );
          if (!_0x420f33 || _0x420f33["componentId"] !== _0x5a077c["id"])
            throw Error("抽屉已变化，请重新选择");
          let _0x1d5ad4 = _0x48b6c6["definitions"][_0xe9427c["id"]];
          if (_0x1d5ad4 && _0x1d5ad4["meshHash"] !== _0xe9427c["meshHash"])
            throw Error("抽屉组件定义冲突");
          ((_0x48b6c6["definitions"][_0xe9427c["id"]] = _0xe9427c),
            (_0x420f33["componentId"] = _0xe9427c["id"]),
            (_0x420f33["name"] = _0xe9427c["name"]),
            (_0x420f33["drawer"] = { ..._0x420f33["drawer"], version: _0x48e5f6["version"] }));
        }),
          _0x3961c3["doc"]["select"]([_0x34a722["id"]]),
          _0x2956fd["close"](),
          _0x3961c3["ui"]["message"]("当前抽屉已改为\x20" + _0x484050 + "\x20套层板托。"));
      } catch (_0x1b1675) {
        ((_0x6c153c["textContent"] = _0x1b1675["message"]), (_0x6c153c["hidden"] = !0x1));
      }
  };
}
export { gn as a, bn as b, xn as c, yn as d, vn as e };
