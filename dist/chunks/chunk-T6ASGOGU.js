import { Wb as _0x4bf2fe } from "./chunk-WOMNMX6Q.js";
import { a as _0x51d9f7 } from "./chunk-FDZ32DBG.js";
import * as _0x54ca4b from "three";
var F = Object["freeze"]({
    t_bar_001: Object["freeze"]({
      id: "t_bar_001",
      sku: "HANDLE-001",
      name: "001\x20T型圆管拉手",
      fullName: "304不锈钢\x20T型圆管拉手（001系列）",
      photo: "/assets/hardware-originals/handle-001-reference.jpg",
      diameterMm: 0xc,
      heightMm: 0x23,
      defaultPitchMm: 0xe0,
      pitches: [0x60, 0x80, 0xa0, 0xe0],
      overhangMm: 0x26,
      holeCount: 0x2,
      defaultHoleDiameterMm: 0x5,
    }),
    knob_101: Object["freeze"]({
      id: "knob_101",
      sku: "HANDLE-101",
      name: "101\x20单孔锥形拉手",
      fullName: "拉丝不锈钢单孔锥形圆纽拉手（101大号）",
      photo: "/assets/hardware-originals/handle-101-reference.jpg",
      topDiameterMm: 0x19,
      bottomDiameterMm: 0x11,
      heightMm: 0x19,
      defaultPitchMm: 0x0,
      pitches: [0x0],
      holeCount: 0x1,
      defaultHoleDiameterMm: 0x5,
    }),
    plate_u_224: Object["freeze"]({
      id: "plate_u_224",
      sku: "HANDLE-224",
      name: "224\x20底板U型拉手",
      fullName: "不锈钢底板U型拉手（总长224\x20/\x20孔距195）",
      photo: "/assets/hardware-originals/handle-224-reference.jpg",
      plateLengthMm: 0xe0,
      plateWidthMm: 0x13,
      plateThicknessMm: 0x3,
      tubeDiameterMm: 0xa,
      heightMm: 0x26,
      defaultPitchMm: 0xc3,
      pitches: [0xc3],
      holeCount: 0x2,
      defaultHoleDiameterMm: 0x5,
    }),
    arch_6834: Object["freeze"]({
      id: "arch_6834",
      sku: "HANDLE-6834",
      name: "6834\x20弯管拉手",
      fullName: "锌合金\x206834\x20弯管拉手（孔距192\x20/\x20长202）",
      photo: "/assets/hardware-originals/handle-6834-reference.jpg",
      tubeDiameterMm: 0xa,
      heightMm: 0x21,
      defaultPitchMm: 0xc0,
      pitches: [0x60, 0x80, 0xa0, 0xc0, 0xe0],
      holeCount: 0x2,
      defaultHoleDiameterMm: 0x5,
    }),
  }),
  Y = Object["freeze"]({
    silver: Object["freeze"]({
      id: "silver",
      label: "银色",
      materialId: "aluminum-natural",
      swatch: "#d4d8de",
    }),
    black: Object["freeze"]({
      id: "black",
      label: "黑色",
      materialId: "aluminum-black",
      swatch: "#262a30",
    }),
  });
function O(_0x504650, _0x878919, _0x60c577 = "steel") {
  let _0x3455e8 = Array["from"](_0x504650["getAttribute"]("position")["array"]),
    _0x40d9e8 = _0x504650["index"]
      ? Array["from"](_0x504650["index"]["array"])
      : Array["from"]({ length: _0x3455e8["length"] / 0x3 }, (_0x5e7aaf, _0x1212b7) => _0x1212b7);
  return (
    _0x504650["dispose"](),
    { positions: _0x3455e8, indices: _0x40d9e8, role: _0x878919, material: _0x60c577 }
  );
}
function j(_0x2bf336) {
  let _0x1b0afd = [0x1 / 0x0, 0x1 / 0x0, 0x1 / 0x0],
    _0x4dcbf0 = [-0x1 / 0x0, -0x1 / 0x0, -0x1 / 0x0];
  for (let _0x1204ef of _0x2bf336) {
    let _0x35f44e = _0x1204ef["positions"];
    for (let _0x11bf71 = 0x0; _0x11bf71 < _0x35f44e["length"]; _0x11bf71 += 0x3)
      for (let _0x3c7164 = 0x0; _0x3c7164 < 0x3; _0x3c7164++)
        (_0x35f44e[_0x11bf71 + _0x3c7164] < _0x1b0afd[_0x3c7164] &&
          (_0x1b0afd[_0x3c7164] = _0x35f44e[_0x11bf71 + _0x3c7164]),
          _0x35f44e[_0x11bf71 + _0x3c7164] > _0x4dcbf0[_0x3c7164] &&
            (_0x4dcbf0[_0x3c7164] = _0x35f44e[_0x11bf71 + _0x3c7164]));
  }
  return {
    min: _0x1b0afd,
    max: _0x4dcbf0,
    size: [
      _0x4dcbf0[0x0] - _0x1b0afd[0x0],
      _0x4dcbf0[0x1] - _0x1b0afd[0x1],
      _0x4dcbf0[0x2] - _0x1b0afd[0x2],
    ],
  };
}
function U(_0xabddc3, _0x355dc1, _0xa9f14d = {}) {
  if (_0xabddc3 === "t_bar_001") {
    let _0x32ce54 = F["t_bar_001"],
      _0x36a598 = _0x32ce54["diameterMm"] / 0x2,
      _0x5b96eb = _0x32ce54["heightMm"],
      _0x399b9a = _0x355dc1 || _0x32ce54["defaultPitchMm"],
      _0x374e51 = _0x399b9a + _0x32ce54["overhangMm"] * 0x2,
      _0x27f8d6 = -(_0x5b96eb - _0x36a598),
      _0x181bfb = _0x5b96eb - _0x36a598,
      _0xb2b162 = [],
      _0x3947d6 = new _0x54ca4b["CylinderGeometry"](_0x36a598, _0x36a598, _0x374e51, 0x1c)
        ["rotateZ"](Math["PI"] / 0x2)
        ["translate"](0x0, _0x27f8d6, 0x0);
    _0xb2b162["push"](O(_0x3947d6, "handle-bar", "steel"));
    for (let _0x382cf3 of [-0x1, 0x1]) {
      let _0x400169 = new _0x54ca4b["CylinderGeometry"](
        _0x36a598 * 0.92,
        _0x36a598 * 0.92,
        _0x181bfb,
        0x18,
      )["translate"]((_0x382cf3 * _0x399b9a) / 0x2, -_0x181bfb / 0x2, 0x0);
      _0xb2b162["push"](O(_0x400169, "handle-leg", "steel"));
    }
    return { parts: _0xb2b162, totalLen: _0x374e51, pitch: _0x399b9a, heightMm: _0x5b96eb };
  }
  if (_0xabddc3 === "knob_101") {
    let _0x1a8bea = F["knob_101"],
      _0x5be92c = _0x1a8bea["topDiameterMm"] / 0x2,
      _0x5804c8 = _0x1a8bea["bottomDiameterMm"] / 0x2,
      _0x5887a7 = _0x1a8bea["heightMm"],
      _0x50b6e6 = 1.5,
      _0x5aba9f = _0x5887a7 - _0x50b6e6,
      _0x3a2cec = new _0x54ca4b["CylinderGeometry"](_0x5804c8, _0x5be92c, _0x5aba9f, 0x20)[
        "translate"
      ](0x0, -_0x5aba9f / 0x2, 0x0),
      _0x3868c0 = new _0x54ca4b["CylinderGeometry"](
        _0x5be92c,
        _0x5be92c - _0x50b6e6,
        _0x50b6e6,
        0x20,
      )["translate"](0x0, -(_0x5aba9f + _0x50b6e6 / 0x2), 0x0);
    return {
      parts: [
        O(_0x3a2cec, "handle-knob-body", "steel"),
        O(_0x3868c0, "handle-knob-chamfer", "steel"),
      ],
      totalLen: _0x1a8bea["topDiameterMm"],
      pitch: 0x0,
      heightMm: _0x5887a7,
    };
  }
  if (_0xabddc3 === "plate_u_224") {
    let _0x48f0fd = F["plate_u_224"],
      _0x3a6f46 = _0x48f0fd["plateLengthMm"],
      _0x4df90c = _0x48f0fd["plateWidthMm"],
      _0x14681d = _0x48f0fd["plateThicknessMm"],
      _0x507060 = _0x4df90c / 0x2,
      _0x143b5f = _0x48f0fd["defaultPitchMm"],
      _0x421622 = _0x48f0fd["tubeDiameterMm"] / 0x2,
      _0x2bec02 = _0x48f0fd["heightMm"],
      _0x12cb58 = new _0x54ca4b["Shape"](),
      _0x593c47 = _0x3a6f46 / 0x2 - _0x507060;
    (_0x12cb58["absarc"](_0x593c47, 0x0, _0x507060, -Math["PI"] / 0x2, Math["PI"] / 0x2, !0x1),
      _0x12cb58["absarc"](-_0x593c47, 0x0, _0x507060, Math["PI"] / 0x2, Math["PI"] * 1.5, !0x1),
      _0x12cb58["closePath"]());
    for (let _0x4a3d92 of [-0x1, 0x1]) {
      let _0x2f6065 = new _0x54ca4b["Path"]();
      (_0x2f6065["absarc"]((_0x4a3d92 * _0x143b5f) / 0x2, 0x0, 2.5, 0x0, Math["PI"] * 0x2, !0x0),
        _0x12cb58["holes"]["push"](_0x2f6065));
    }
    let _0x18ce38 = new _0x54ca4b["ExtrudeGeometry"](_0x12cb58, {
        depth: _0x14681d,
        bevelEnabled: !0x1,
        curveSegments: 0x14,
        steps: 0x1,
      })
        ["rotateX"](Math["PI"] / 0x2)
        ["translate"](0x0, 0x0, 0x0),
      _0x3b0bd2 = [O(_0x18ce38, "handle-plate", "steel")],
      _0x2f163f = _0x143b5f / 0x2 - 0x12,
      _0xe19893 = 0xb,
      _0x5c3238 = -(_0x2bec02 - _0x421622),
      _0x255091 = new _0x54ca4b["CurvePath"]();
    (_0x255091["add"](
      new _0x54ca4b["LineCurve3"](
        new _0x54ca4b["Vector3"](-_0x2f163f, -_0x14681d, 0x0),
        new _0x54ca4b["Vector3"](-_0x2f163f, _0x5c3238 + _0xe19893, 0x0),
      ),
    ),
      _0x255091["add"](
        new _0x54ca4b["QuadraticBezierCurve3"](
          new _0x54ca4b["Vector3"](-_0x2f163f, _0x5c3238 + _0xe19893, 0x0),
          new _0x54ca4b["Vector3"](-_0x2f163f, _0x5c3238, 0x0),
          new _0x54ca4b["Vector3"](-_0x2f163f + _0xe19893, _0x5c3238, 0x0),
        ),
      ),
      _0x255091["add"](
        new _0x54ca4b["LineCurve3"](
          new _0x54ca4b["Vector3"](-_0x2f163f + _0xe19893, _0x5c3238, 0x0),
          new _0x54ca4b["Vector3"](_0x2f163f - _0xe19893, _0x5c3238, 0x0),
        ),
      ),
      _0x255091["add"](
        new _0x54ca4b["QuadraticBezierCurve3"](
          new _0x54ca4b["Vector3"](_0x2f163f - _0xe19893, _0x5c3238, 0x0),
          new _0x54ca4b["Vector3"](_0x2f163f, _0x5c3238, 0x0),
          new _0x54ca4b["Vector3"](_0x2f163f, _0x5c3238 + _0xe19893, 0x0),
        ),
      ),
      _0x255091["add"](
        new _0x54ca4b["LineCurve3"](
          new _0x54ca4b["Vector3"](_0x2f163f, _0x5c3238 + _0xe19893, 0x0),
          new _0x54ca4b["Vector3"](_0x2f163f, -_0x14681d, 0x0),
        ),
      ));
    let _0xc7b251 = new _0x54ca4b["TubeGeometry"](_0x255091, 0x28, _0x421622, 0x14, !0x1);
    if (
      (_0x3b0bd2["push"](O(_0xc7b251, "handle-u-tube", "steel")),
      _0xa9f14d?.["withAluRailFasteners"])
    )
      for (let _0x122d6b of [-0x1, 0x1]) {
        let _0x5bdaeb = (_0x122d6b * _0x143b5f) / 0x2,
          _0x54eda1 = new _0x54ca4b["CylinderGeometry"](3.8, 0x2, 2.2, 0x12)["translate"](
            _0x5bdaeb,
            -_0x14681d + 1.1,
            0x0,
          ),
          _0x52b28c = new _0x54ca4b["CylinderGeometry"](0x2, 0x2, 8.5, 0xe)["translate"](
            _0x5bdaeb,
            -_0x14681d + 5.5,
            0x0,
          ),
          _0x5bb9b5 = new _0x54ca4b["BoxGeometry"](0xa, 1.8, 5.8)["translate"](_0x5bdaeb, 0.9, 0x0),
          _0x333b60 = new _0x54ca4b["BoxGeometry"](0xa, 3.2, 0xa)["translate"](_0x5bdaeb, 3.4, 0x0);
        _0x3b0bd2["push"](
          O(_0x54eda1, "handle-rail-screw", "steel"),
          O(_0x52b28c, "handle-rail-screw", "steel"),
          O(_0x5bb9b5, "handle-rail-t-nut", "steel"),
          O(_0x333b60, "handle-rail-t-nut", "steel"),
        );
      }
    return { parts: _0x3b0bd2, totalLen: _0x3a6f46, pitch: _0x143b5f, heightMm: _0x2bec02 };
  }
  if (_0xabddc3 === "arch_6834") {
    let _0x4d1c01 = F["arch_6834"],
      _0x2f354c = _0x355dc1 || _0x4d1c01["defaultPitchMm"],
      _0x90a8a2 = _0x4d1c01["tubeDiameterMm"] / 0x2,
      _0x5d63eb = _0x4d1c01["heightMm"],
      _0x1e3bfd = _0x2f354c / 0x2,
      _0x41baa3 = -(_0x5d63eb - _0x90a8a2),
      _0x5a2e1a = Math["min"](0xc, _0x1e3bfd * 0.45, Math["abs"](_0x41baa3) * 0.55),
      _0x44b39a = new _0x54ca4b["CurvePath"]();
    (_0x44b39a["add"](
      new _0x54ca4b["LineCurve3"](
        new _0x54ca4b["Vector3"](-_0x1e3bfd, 0x0, 0x0),
        new _0x54ca4b["Vector3"](-_0x1e3bfd, _0x41baa3 + _0x5a2e1a, 0x0),
      ),
    ),
      _0x44b39a["add"](
        new _0x54ca4b["QuadraticBezierCurve3"](
          new _0x54ca4b["Vector3"](-_0x1e3bfd, _0x41baa3 + _0x5a2e1a, 0x0),
          new _0x54ca4b["Vector3"](-_0x1e3bfd, _0x41baa3, 0x0),
          new _0x54ca4b["Vector3"](-_0x1e3bfd + _0x5a2e1a, _0x41baa3, 0x0),
        ),
      ),
      _0x44b39a["add"](
        new _0x54ca4b["LineCurve3"](
          new _0x54ca4b["Vector3"](-_0x1e3bfd + _0x5a2e1a, _0x41baa3, 0x0),
          new _0x54ca4b["Vector3"](_0x1e3bfd - _0x5a2e1a, _0x41baa3, 0x0),
        ),
      ),
      _0x44b39a["add"](
        new _0x54ca4b["QuadraticBezierCurve3"](
          new _0x54ca4b["Vector3"](_0x1e3bfd - _0x5a2e1a, _0x41baa3, 0x0),
          new _0x54ca4b["Vector3"](_0x1e3bfd, _0x41baa3, 0x0),
          new _0x54ca4b["Vector3"](_0x1e3bfd, _0x41baa3 + _0x5a2e1a, 0x0),
        ),
      ),
      _0x44b39a["add"](
        new _0x54ca4b["LineCurve3"](
          new _0x54ca4b["Vector3"](_0x1e3bfd, _0x41baa3 + _0x5a2e1a, 0x0),
          new _0x54ca4b["Vector3"](_0x1e3bfd, 0x0, 0x0),
        ),
      ));
    let _0x126793 = new _0x54ca4b["TubeGeometry"](_0x44b39a, 0x30, _0x90a8a2, 0x18, !0x1),
      _0x3dbb33 = [O(_0x126793, "handle-arch-tube", "steel")];
    for (let _0x1c6d1c of [-0x1, 0x1]) {
      let _0x2e468c = new _0x54ca4b["CylinderGeometry"](_0x90a8a2, _0x90a8a2, 0.6, 0x14)[
        "translate"
      ](_0x1c6d1c * _0x1e3bfd, -0.3, 0x0);
      _0x3dbb33["push"](O(_0x2e468c, "handle-arch-foot", "steel"));
    }
    return {
      parts: _0x3dbb33,
      totalLen: _0x2f354c + _0x4d1c01["tubeDiameterMm"],
      pitch: _0x2f354c,
      heightMm: _0x5d63eb,
    };
  }
  throw Error("未知的拉手款式：" + _0xabddc3);
}
function q(
  _0x58a58c,
  _0xe7ea36,
  _0x5ae00d = "silver",
  { withAluRailFasteners: _0x12ed0e = !0x1 } = {},
) {
  let _0x58e8eb = F[_0x58a58c];
  if (!_0x58e8eb) throw Error("未知的拉手款式：" + _0x58a58c);
  let _0x43d89e = Y[_0x5ae00d] || Y["silver"],
    _0x35f782 =
      _0x58e8eb["holeCount"] === 0x1 ? 0x0 : Number(_0xe7ea36) || _0x58e8eb["defaultPitchMm"],
    _0x241885 = _0x12ed0e && _0x58a58c === "plate_u_224",
    {
      parts: _0x3af419,
      totalLen: _0x17627e,
      heightMm: _0x59557d,
    } = U(_0x58a58c, _0x35f782, { withAluRailFasteners: _0x241885 }),
    _0x90e7f2 = j(_0x3af419),
    _0x15e906 =
      "drawer-handle-" +
      _0x58a58c +
      "-" +
      _0x35f782 +
      "-" +
      _0x43d89e["id"] +
      (_0x241885 ? "-alu20" : "") +
      "-v1",
    _0x30af55 = _0x35f782
      ? _0x58e8eb["sku"] + "-" + _0x35f782 + "-" + _0x43d89e["id"]["toUpperCase"]()
      : _0x58e8eb["sku"] + "-" + _0x43d89e["id"]["toUpperCase"](),
    _0x33c782 =
      _0x58a58c === "t_bar_001"
        ? _0x43d89e["label"] +
          "\x20·\x20304不锈钢\x20·\x20孔距\x20" +
          _0x35f782 +
          "\x20mm\x20·\x20总长\x20" +
          _0x17627e +
          "\x20mm\x20·\x20管径\x20Ø12\x20·\x20高\x20" +
          _0x59557d +
          "\x20mm"
        : _0x58a58c === "knob_101"
          ? _0x43d89e["label"] + "\x20·\x20拉丝不锈钢\x20·\x20单孔\x20·\x20Ø25×25\x20mm"
          : _0x58a58c === "arch_6834"
            ? _0x43d89e["label"] +
              "\x20·\x20锌合金\x20·\x20孔距\x20" +
              _0x35f782 +
              "\x20mm\x20·\x20总长\x20" +
              _0x17627e +
              "\x20mm\x20·\x20管径\x20Ø10\x20·\x20高\x20" +
              _0x59557d +
              "\x20mm"
            : _0x43d89e["label"] +
              "\x20·\x20304不锈钢\x20·\x20总长\x20224\x20mm\x20·\x20孔距\x20195\x20mm\x20·\x20管径\x20Ø10\x20·\x20高\x2038\x20mm";
  return {
    id: _0x15e906,
    abstractId: _0x15e906["toUpperCase"](),
    sku: _0x30af55,
    name: _0x58e8eb["name"] + "（" + _0x43d89e["label"] + "）",
    vendor: "YUJING_HANDLE",
    sourceHash:
      "drawer-handle:" +
      _0x58a58c +
      ":" +
      _0x35f782 +
      ":" +
      _0x43d89e["id"] +
      (_0x241885 ? ":alu20" : ""),
    category: "ACCESSORY",
    kind: "part",
    programmatic: "drawer-handle",
    status: "display-mesh",
    manufacturing: "display-assumption",
    fitStatus: "reference-only",
    meshHash: _0x15e906,
    bounds: _0x90e7f2,
    meshData: {
      format: "alu-display-mesh",
      version: 0x1,
      units: "mm",
      axis: "Z",
      bounds: _0x90e7f2,
      parts: _0x3af419,
    },
    materialId: _0x43d89e["materialId"],
    partMaterials: Object["fromEntries"](
      _0x3af419["map"]((_0x31da6c, _0x4a09e0) => [
        _0x4a09e0,
        _0x31da6c["role"] === "handle-rail-screw" || _0x31da6c["role"] === "handle-rail-t-nut"
          ? "steel-polished"
          : _0x43d89e["materialId"],
      ]),
    ),
    drawerHandleSpec: {
      version: 0x1,
      styleId: _0x58a58c,
      color: _0x43d89e["id"],
      colorLabel: _0x43d89e["label"],
      name: _0x58e8eb["fullName"] + "（" + _0x43d89e["label"] + "）",
      specLabel: _0x33c782,
      pitchMm: _0x35f782,
      totalLengthMm: _0x17627e,
      heightMm: _0x59557d,
      holeCount: _0x58e8eb["holeCount"],
    },
  };
}
function W(_0x59816d) {
  let _0x412c1e = (_0x59816d?.["meshData"]?.["parts"] || [])["find"](
    (_0x253e02) => _0x253e02["role"] === "cover" || _0x253e02["role"] === "drawer_cover",
  );
  if (!_0x412c1e?.["positions"]?.["length"]) return null;
  let _0x20e548 = j([_0x412c1e]);
  return {
    minX: _0x20e548["min"][0x0],
    maxX: _0x20e548["max"][0x0],
    width: _0x20e548["size"][0x0],
    frontY: _0x20e548["min"][0x1],
    backY: _0x20e548["max"][0x1],
    thickness: _0x20e548["size"][0x1],
    minZ: _0x20e548["min"][0x2],
    maxZ: _0x20e548["max"][0x2],
    height: _0x20e548["size"][0x2],
    centerX: (_0x20e548["min"][0x0] + _0x20e548["max"][0x0]) / 0x2,
    centerZ: (_0x20e548["min"][0x2] + _0x20e548["max"][0x2]) / 0x2,
  };
}
function B(_0x1960c6, _0x305405) {
  return (
    (_0x1960c6["entities"] || [])["find"](
      (_0x48cb64) =>
        _0x48cb64["drawerHandleMount"]?.["drawerId"] === _0x305405 && !_0x48cb64["hidden"],
    ) || null
  );
}
function Q(_0x25712a, _0x4ae2d4) {
  if (!_0x25712a || !_0x4ae2d4) return [];
  let _0xbe9c7e = _0x25712a["width"] / 0x2 + (_0x4ae2d4["horizontalOffsetMm"] || 0x0),
    _0x116653 = _0x25712a["height"] - (_0x4ae2d4["topOffsetMm"] ?? _0x25712a["height"] / 0x2),
    _0x14474c = _0x4ae2d4["holeDiameterMm"] || 0x5,
    _0x3c3699 = _0x4ae2d4["holePitchMm"] || 0x0;
  return _0x3c3699 <= 0x0
    ? [
        {
          x: Math["round"](_0xbe9c7e * 0xa) / 0xa,
          y: Math["round"](_0x116653 * 0xa) / 0xa,
          diameter: _0x14474c,
        },
      ]
    : [
        {
          x: Math["round"]((_0xbe9c7e - _0x3c3699 / 0x2) * 0xa) / 0xa,
          y: Math["round"](_0x116653 * 0xa) / 0xa,
          diameter: _0x14474c,
        },
        {
          x: Math["round"]((_0xbe9c7e + _0x3c3699 / 0x2) * 0xa) / 0xa,
          y: Math["round"](_0x116653 * 0xa) / 0xa,
          diameter: _0x14474c,
        },
      ];
}
function K(_0x3bfa8a) {
  let _0x551d1b = (_0x3bfa8a?.["meshData"]?.["parts"] || [])["find"](
    (_0x2a5344) => _0x2a5344["role"] === "door-leaf",
  );
  if (!_0x551d1b?.["positions"]?.["length"]) return null;
  let _0x2ffd1e = j([_0x551d1b]);
  return {
    minX: _0x2ffd1e["min"][0x0],
    maxX: _0x2ffd1e["max"][0x0],
    width: _0x2ffd1e["size"][0x0],
    frontY: _0x2ffd1e["min"][0x1],
    backY: _0x2ffd1e["max"][0x1],
    thickness: _0x2ffd1e["size"][0x1],
    minZ: _0x2ffd1e["min"][0x2],
    maxZ: _0x2ffd1e["max"][0x2],
    height: _0x2ffd1e["size"][0x2],
    centerX: (_0x2ffd1e["min"][0x0] + _0x2ffd1e["max"][0x0]) / 0x2,
    centerZ: (_0x2ffd1e["min"][0x2] + _0x2ffd1e["max"][0x2]) / 0x2,
  };
}
function J(_0x100296, _0x1e4245) {
  return (
    (_0x100296["entities"] || [])["find"](
      (_0x3a87f1) => _0x3a87f1["doorHandleMount"]?.["doorId"] === _0x1e4245 && !_0x3a87f1["hidden"],
    ) || null
  );
}
function ee(_0x12608e, _0x525e73) {
  if (!_0x12608e) return { orientation: "vertical", topOffsetMm: 0x64, horizontalOffsetMm: 0x0 };
  let _0x2e4c60 = Math["min"](0x2d, Math["max"](0x16, Math["round"](_0x12608e["width"] * 0.1))),
    _0x42c18d = Math["min"](0x30, Math["max"](0x18, Math["round"](_0x12608e["height"] * 0.12)));
  if (_0x525e73 === "bottom")
    return { orientation: "horizontal", topOffsetMm: _0x42c18d, horizontalOffsetMm: 0x0 };
  if (_0x525e73 === "top")
    return {
      orientation: "horizontal",
      topOffsetMm: Math["round"]((_0x12608e["height"] - _0x42c18d) * 0x2) / 0x2,
      horizontalOffsetMm: 0x0,
    };
  let _0xa10631 =
    _0x525e73 === "left"
      ? Math["round"]((_0x12608e["width"] / 0x2 - _0x2e4c60) * 0x2) / 0x2
      : -Math["round"]((_0x12608e["width"] / 0x2 - _0x2e4c60) * 0x2) / 0x2;
  return {
    orientation: "vertical",
    topOffsetMm: Math["round"]((_0x12608e["height"] / 0x2) * 0x2) / 0x2,
    horizontalOffsetMm: _0xa10631,
  };
}
function te(_0x3492f6, _0x35cf78) {
  if (!_0x3492f6 || !_0x35cf78) return [];
  let _0x48de2a = _0x3492f6["width"] / 0x2 + (_0x35cf78["horizontalOffsetMm"] || 0x0),
    _0x3f11d9 = _0x3492f6["height"] - (_0x35cf78["topOffsetMm"] ?? _0x3492f6["height"] / 0x2),
    _0x569623 = _0x35cf78["holeDiameterMm"] || 0x5,
    _0x55ab35 = _0x35cf78["holePitchMm"] || 0x0;
  return _0x55ab35 <= 0x0
    ? [
        {
          x: Math["round"](_0x48de2a * 0xa) / 0xa,
          y: Math["round"](_0x3f11d9 * 0xa) / 0xa,
          diameter: _0x569623,
        },
      ]
    : _0x35cf78["orientation"] === "vertical"
      ? [
          {
            x: Math["round"](_0x48de2a * 0xa) / 0xa,
            y: Math["round"]((_0x3f11d9 - _0x55ab35 / 0x2) * 0xa) / 0xa,
            diameter: _0x569623,
          },
          {
            x: Math["round"](_0x48de2a * 0xa) / 0xa,
            y: Math["round"]((_0x3f11d9 + _0x55ab35 / 0x2) * 0xa) / 0xa,
            diameter: _0x569623,
          },
        ]
      : [
          {
            x: Math["round"]((_0x48de2a - _0x55ab35 / 0x2) * 0xa) / 0xa,
            y: Math["round"](_0x3f11d9 * 0xa) / 0xa,
            diameter: _0x569623,
          },
          {
            x: Math["round"]((_0x48de2a + _0x55ab35 / 0x2) * 0xa) / 0xa,
            y: Math["round"](_0x3f11d9 * 0xa) / 0xa,
            diameter: _0x569623,
          },
        ];
}
function oe(
  _0x230051,
  _0x15800c,
  {
    styleId: _0x15e655,
    color: _0x3bd70d = "silver",
    orientation: _0x5ba614,
    holePitchMm: _0x2c109d,
    topOffsetMm: _0x5438d0,
    horizontalOffsetMm: _0x2b9049,
    holeDiameterMm: _0x2b436c = 0x5,
  } = {},
) {
  let _0x325c17 = _0x230051["state"],
    _0x400f14 = _0x325c17["entities"]["find"]((_0x4f1af2) => _0x4f1af2["id"] === _0x15800c);
  if (!_0x400f14 || _0x400f14["locked"]) throw Error("门体不存在或已锁定");
  let _0x1a3f94 = _0x325c17["definitions"][_0x400f14["componentId"]];
  if (_0x1a3f94?.["doorSpec"]?.["kind"] !== "wood") throw Error("当前仅支持海洋板木门配置拉手");
  let _0x16ef54 = J(_0x325c17, _0x15800c);
  if (!_0x15e655 || _0x15e655 === "none")
    return _0x16ef54
      ? (_0x230051["transact"]("移除木门拉手", (_0x518e25) => {
          _0x518e25["entities"] = _0x518e25["entities"]["filter"](
            (_0x422fbd) => _0x422fbd["id"] !== _0x16ef54["id"],
          );
        }),
        { removed: !0x0 })
      : { removed: !0x1 };
  let _0x102a2d = K(_0x1a3f94);
  if (!_0x102a2d) throw Error("未找到木门门板几何");
  let _0x3fd75d = F[_0x15e655];
  if (!_0x3fd75d) throw Error("未知的拉手款式");
  let _0x248b1d = ee(_0x102a2d, _0x1a3f94["doorSpec"]["hingeSide"]),
    _0xb92e48 =
      _0x5ba614 === "vertical" || _0x5ba614 === "horizontal" ? _0x5ba614 : _0x248b1d["orientation"],
    _0x348246 =
      _0x3fd75d["holeCount"] === 0x1
        ? 0x0
        : Math["max"](0x0, Number(_0x2c109d ?? _0x3fd75d["defaultPitchMm"])),
    _0x2218b8 = Number["isFinite"](Number(_0x5438d0))
      ? Number(_0x5438d0)
      : _0x248b1d["topOffsetMm"],
    _0x38483a = Number["isFinite"](Number(_0x2b9049))
      ? Number(_0x2b9049)
      : _0x248b1d["horizontalOffsetMm"],
    _0x16de5c =
      Number["isFinite"](Number(_0x2b436c)) && Number(_0x2b436c) > 0x0
        ? Number(_0x2b436c)
        : _0x3fd75d["defaultHoleDiameterMm"],
    _0x284166 = _0xb92e48 === "horizontal" ? _0x348246 / 0x2 + 0xc : 0xc,
    _0x3640ef = _0xb92e48 === "vertical" ? _0x348246 / 0x2 + 0xc : 0xc;
  if (_0x2218b8 < _0x3640ef || _0x2218b8 > _0x102a2d["height"] - _0x3640ef)
    throw Error(
      "拉手距顶边距须在\x20" +
        Math["ceil"](_0x3640ef) +
        "—" +
        Math["floor"](_0x102a2d["height"] - _0x3640ef) +
        "\x20mm\x20之间",
    );
  if (
    _0x102a2d["width"] / 0x2 + _0x38483a < _0x284166 ||
    _0x102a2d["width"] / 0x2 - _0x38483a < _0x284166
  )
    throw Error("拉手孔距或水平偏移超出门板宽度");
  let _0x260c2f = Y[_0x3bd70d] ? _0x3bd70d : "silver",
    _0x19369c = q(_0x15e655, _0x348246, _0x260c2f),
    _0x381be7 = new _0x54ca4b["Vector3"](
      _0x102a2d["centerX"] + _0x38483a,
      _0x102a2d["frontY"],
      _0x102a2d["maxZ"] - _0x2218b8,
    ),
    _0x27f663 = _0x51d9f7(_0x400f14, _0x325c17),
    _0xaf426e = _0x381be7["applyMatrix4"](_0x27f663)["toArray"](),
    _0x7ee1c9 = new _0x54ca4b["Quaternion"](..._0x400f14["quaternion"]);
  _0xb92e48 === "vertical" &&
    _0x7ee1c9["multiply"](
      new _0x54ca4b["Quaternion"]()["setFromAxisAngle"](
        new _0x54ca4b["Vector3"](0x0, 0x1, 0x0),
        Math["PI"] / 0x2,
      ),
    );
  let _0x17e510 = _0x7ee1c9["toArray"](),
    _0x2fbea5 = {
      doorId: _0x15800c,
      styleId: _0x15e655,
      color: _0x260c2f,
      orientation: _0xb92e48,
      holePitchMm: _0x348246,
      topOffsetMm: Math["round"](_0x2218b8 * 0x2) / 0x2,
      horizontalOffsetMm: Math["round"](_0x38483a * 0x2) / 0x2,
      holeDiameterMm: Math["round"](_0x16de5c * 0x2) / 0x2,
    },
    _0x1745cb = te(_0x102a2d, _0x2fbea5);
  return (
    _0x230051["transact"]("配置木门拉手（" + _0x3fd75d["name"] + "）", (_0x45daf5) => {
      _0x45daf5["definitions"][_0x19369c["id"]] ||
        (_0x45daf5["definitions"][_0x19369c["id"]] = _0x19369c);
      let _0x315780 = _0x45daf5["entities"]["find"](
        (_0x179eb5) => _0x179eb5["doorHandleMount"]?.["doorId"] === _0x15800c,
      );
      _0x315780
        ? ((_0x315780["componentId"] = _0x19369c["id"]),
          (_0x315780["name"] = _0x19369c["name"]),
          (_0x315780["position"] = _0xaf426e),
          (_0x315780["quaternion"] = _0x17e510),
          (_0x315780["doorHandleMount"] = _0x2fbea5),
          (_0x315780["handleDrills"] = _0x1745cb))
        : _0x45daf5["entities"]["push"](
            _0x4bf2fe("component", {
              componentId: _0x19369c["id"],
              name: _0x19369c["name"],
              position: _0xaf426e,
              quaternion: _0x17e510,
              doorHandleMount: _0x2fbea5,
              handleDrills: _0x1745cb,
            }),
          );
    }),
    { handleDef: _0x19369c, mount: _0x2fbea5, drills: _0x1745cb }
  );
}
function ie(
  _0x20c61b,
  _0xc59b09,
  {
    styleId: _0x49cf2d,
    color: _0x454aba = "silver",
    holePitchMm: _0x5d4df0,
    topOffsetMm: _0x5131b6,
    horizontalOffsetMm: _0x117d20 = 0x0,
    holeDiameterMm: _0x4a205e = 0x5,
  } = {},
) {
  let _0x4d79cb = _0x20c61b["state"],
    _0x17c769 = _0x4d79cb["entities"]["find"]((_0x2c4bc2) => _0x2c4bc2["id"] === _0xc59b09);
  if (!_0x17c769 || _0x17c769["locked"]) throw Error("抽屉不存在或已锁定");
  let _0x1cd5f2 = _0x4d79cb["definitions"][_0x17c769["componentId"]],
    _0x1e24dc = _0x1cd5f2?.["drawerSpec"]?.["kind"];
  if (!["wood", "aluminum-acrylic"]["includes"](_0x1e24dc))
    throw Error("当前仅支持海洋板或铝框抽屉配置拉手");
  let _0x5a6977 = B(_0x4d79cb, _0xc59b09);
  if (!_0x49cf2d || _0x49cf2d === "none")
    return _0x5a6977
      ? (_0x20c61b["transact"]("移除抽屉拉手", (_0xcc27ad) => {
          _0xcc27ad["entities"] = _0xcc27ad["entities"]["filter"](
            (_0x3fb796) => _0x3fb796["id"] !== _0x5a6977["id"],
          );
        }),
        { removed: !0x0 })
      : { removed: !0x1 };
  let _0x899883 = null;
  if (_0x1e24dc === "wood") {
    if (((_0x899883 = W(_0x1cd5f2)), !_0x899883)) throw Error("未找到抽屉面板几何");
  } else {
    let _0x5c931a = _0x1cd5f2["meshData"]?.["parts"] || [],
      _0x127010 = _0x5c931a["filter"](
        (_0x273196) =>
          _0x273196["drawerStage"] === "drawer" &&
          (_0x273196["role"] === "front-frame" || _0x273196["role"] === "front-infill"),
      ),
      _0x20e862 = _0x127010["length"]
        ? _0x127010
        : _0x5c931a["filter"](
            (_0x26c319) =>
              _0x26c319["drawerStage"] === "drawer" && _0x26c319["role"] === "reference-profile",
          ),
      _0x3177ce = 0x1 / 0x0,
      _0x181e07 = -0x1 / 0x0,
      _0x4bbf6c = 0x1 / 0x0,
      _0x48720e = 0x1 / 0x0,
      _0x57f7fa = -0x1 / 0x0;
    for (let _0x485d4d of _0x20e862) {
      let _0x52ae63 = _0x485d4d["positions"] || [];
      for (let _0x3f228e = 0x0; _0x3f228e < _0x52ae63["length"]; _0x3f228e += 0x3)
        (_0x52ae63[_0x3f228e] < _0x3177ce && (_0x3177ce = _0x52ae63[_0x3f228e]),
          _0x52ae63[_0x3f228e] > _0x181e07 && (_0x181e07 = _0x52ae63[_0x3f228e]),
          _0x52ae63[_0x3f228e + 0x1] < _0x4bbf6c && (_0x4bbf6c = _0x52ae63[_0x3f228e + 0x1]),
          _0x52ae63[_0x3f228e + 0x2] < _0x48720e && (_0x48720e = _0x52ae63[_0x3f228e + 0x2]),
          _0x52ae63[_0x3f228e + 0x2] > _0x57f7fa && (_0x57f7fa = _0x52ae63[_0x3f228e + 0x2]));
    }
    if (!Number["isFinite"](_0x3177ce)) throw Error("未找到铝框抽屉前脸几何");
    _0x899883 = {
      minX: _0x3177ce,
      maxX: _0x181e07,
      centerX: (_0x3177ce + _0x181e07) / 0x2,
      width: _0x181e07 - _0x3177ce,
      frontY: _0x4bbf6c,
      minZ: _0x48720e,
      maxZ: _0x57f7fa,
      height: _0x57f7fa - _0x48720e,
      hasFront: _0x127010["length"] > 0x0,
    };
  }
  let _0x2c07a6 = F[_0x49cf2d];
  if (!_0x2c07a6) throw Error("未知的拉手款式");
  let _0x5ad1e5 =
      _0x2c07a6["holeCount"] === 0x1
        ? 0x0
        : Math["max"](0x0, Number(_0x5d4df0 ?? _0x2c07a6["defaultPitchMm"])),
    _0x55bfce =
      _0x1e24dc === "aluminum-acrylic" && !_0x899883["hasFront"]
        ? 0xa
        : Math["round"]((_0x899883["height"] / 0x2) * 0x2) / 0x2,
    _0x4c5284 = Number["isFinite"](Number(_0x5131b6)) ? Number(_0x5131b6) : _0x55bfce,
    _0xf9b524 = Number["isFinite"](Number(_0x117d20)) ? Number(_0x117d20) : 0x0,
    _0x83e05e =
      Number["isFinite"](Number(_0x4a205e)) && Number(_0x4a205e) > 0x0
        ? Number(_0x4a205e)
        : _0x2c07a6["defaultHoleDiameterMm"],
    _0x31c038 = _0x1e24dc === "aluminum-acrylic" && !_0x899883["hasFront"] ? 0x8 : 0xc;
  if (_0x4c5284 < _0x31c038 || _0x4c5284 > _0x899883["height"] - _0x31c038)
    throw Error(
      "拉手距顶边距须在\x20" +
        _0x31c038 +
        "—" +
        Math["round"](_0x899883["height"] - _0x31c038) +
        "\x20mm\x20之间",
    );
  let _0x3f6633 = _0x5ad1e5 / 0x2 + 0xc;
  if (
    _0x899883["width"] / 0x2 + _0xf9b524 < _0x3f6633 ||
    _0x899883["width"] / 0x2 - _0xf9b524 < _0x3f6633
  )
    throw Error("拉手孔距或水平偏移超出抽面宽度");
  let _0x2fcf37 = Y[_0x454aba] ? _0x454aba : "silver",
    _0x5eaa70 = q(_0x49cf2d, _0x5ad1e5, _0x2fcf37, {
      withAluRailFasteners: _0x1e24dc === "aluminum-acrylic",
    }),
    _0x4aee6f = new _0x54ca4b["Vector3"](
      _0x899883["centerX"] + _0xf9b524,
      _0x899883["frontY"],
      _0x899883["maxZ"] - _0x4c5284,
    ),
    _0x2815f1 = _0x51d9f7(_0x17c769, _0x4d79cb),
    _0x51a153 = _0x4aee6f["applyMatrix4"](_0x2815f1)["toArray"](),
    _0x4cdf55 = {
      drawerId: _0xc59b09,
      drawerKind: _0x1e24dc,
      styleId: _0x49cf2d,
      color: _0x2fcf37,
      holePitchMm: _0x5ad1e5,
      topOffsetMm: Math["round"](_0x4c5284 * 0x2) / 0x2,
      horizontalOffsetMm: Math["round"](_0xf9b524 * 0x2) / 0x2,
      holeDiameterMm: Math["round"](_0x83e05e * 0x2) / 0x2,
    },
    _0x4044cf = _0x1e24dc === "wood" ? Q(_0x899883, _0x4cdf55) : [];
  return (
    _0x20c61b["transact"]("配置抽屉拉手（" + _0x2c07a6["name"] + "）", (_0xef3013) => {
      _0xef3013["definitions"][_0x5eaa70["id"]] ||
        (_0xef3013["definitions"][_0x5eaa70["id"]] = _0x5eaa70);
      let _0x21815b = _0xef3013["entities"]["find"](
        (_0x1fcfe4) => _0x1fcfe4["drawerHandleMount"]?.["drawerId"] === _0xc59b09,
      );
      _0x21815b
        ? ((_0x21815b["componentId"] = _0x5eaa70["id"]),
          (_0x21815b["name"] = _0x5eaa70["name"]),
          (_0x21815b["position"] = _0x51a153),
          (_0x21815b["quaternion"] = [..._0x17c769["quaternion"]]),
          (_0x21815b["drawerHandleMount"] = _0x4cdf55),
          (_0x21815b["handleDrills"] = _0x4044cf))
        : _0xef3013["entities"]["push"](
            _0x4bf2fe("component", {
              componentId: _0x5eaa70["id"],
              name: _0x5eaa70["name"],
              position: _0x51a153,
              quaternion: [..._0x17c769["quaternion"]],
              drawerHandleMount: _0x4cdf55,
              handleDrills: _0x4044cf,
            }),
          );
    }),
    { handleDef: _0x5eaa70, mount: _0x4cdf55, drills: _0x4044cf }
  );
}
function ae(
  _0x3f6c32,
  _0x4aed3b,
  { styleId: _0x670a1, color: _0x364ac6 = "silver", holePitchMm: _0x30cb46 = null } = {},
) {
  if (!_0x670a1 || _0x670a1 === "none") return null;
  let _0x3636df = F[_0x670a1];
  if (!_0x3636df) return null;
  let _0x48c3c8 = _0x3f6c32["definitions"]?.[_0x4aed3b?.["componentId"]],
    _0x41f086 = _0x48c3c8?.["drawerSpec"]?.["kind"];
  if (!_0x41f086) return null;
  let _0x390193,
    _0x41d061,
    _0x36d014,
    _0x3a2d35,
    _0x331e99 = null;
  if (_0x41f086 === "wood") {
    let _0x3957c8 = W(_0x48c3c8);
    if (!_0x3957c8) return null;
    ((_0x390193 = _0x3957c8["centerX"]),
      (_0x41d061 = _0x3957c8["frontY"]),
      (_0x36d014 = (_0x3957c8["minZ"] + _0x3957c8["maxZ"]) / 0x2),
      (_0x3a2d35 = _0x3957c8["width"]),
      (_0x331e99 = _0x3957c8));
  } else {
    if (_0x41f086 === "aluminum-acrylic") {
      let _0x46cd2c = _0x48c3c8["meshData"]?.["parts"] || [],
        _0x281c4e = _0x46cd2c["filter"](
          (_0x1dedb9) =>
            _0x1dedb9["drawerStage"] === "drawer" &&
            (_0x1dedb9["role"] === "front-frame" || _0x1dedb9["role"] === "front-infill"),
        ),
        _0xdf9df = _0x281c4e["length"]
          ? _0x281c4e
          : _0x46cd2c["filter"](
              (_0x135814) =>
                _0x135814["drawerStage"] === "drawer" && _0x135814["role"] === "reference-profile",
            );
      if (!_0xdf9df["length"]) return null;
      let _0x316ce2 = 0x1 / 0x0,
        _0x2f22b7 = -0x1 / 0x0,
        _0x5edf8e = 0x1 / 0x0,
        _0x14ade4 = 0x1 / 0x0,
        _0x4d49fb = -0x1 / 0x0;
      for (let _0x9d75f7 of _0xdf9df) {
        let _0xa027c9 = _0x9d75f7["positions"] || [];
        for (let _0x22f59d = 0x0; _0x22f59d < _0xa027c9["length"]; _0x22f59d += 0x3)
          (_0xa027c9[_0x22f59d] < _0x316ce2 && (_0x316ce2 = _0xa027c9[_0x22f59d]),
            _0xa027c9[_0x22f59d] > _0x2f22b7 && (_0x2f22b7 = _0xa027c9[_0x22f59d]),
            _0xa027c9[_0x22f59d + 0x1] < _0x5edf8e && (_0x5edf8e = _0xa027c9[_0x22f59d + 0x1]),
            _0xa027c9[_0x22f59d + 0x2] < _0x14ade4 && (_0x14ade4 = _0xa027c9[_0x22f59d + 0x2]),
            _0xa027c9[_0x22f59d + 0x2] > _0x4d49fb && (_0x4d49fb = _0xa027c9[_0x22f59d + 0x2]));
      }
      if (!Number["isFinite"](_0x316ce2)) return null;
      ((_0x390193 = (_0x316ce2 + _0x2f22b7) / 0x2),
        (_0x41d061 = _0x5edf8e),
        (_0x36d014 = _0x281c4e["length"] ? (_0x14ade4 + _0x4d49fb) / 0x2 : _0x4d49fb - 0xa),
        (_0x3a2d35 = _0x2f22b7 - _0x316ce2));
    } else return null;
  }
  let _0x5efd2a = (_0x3636df["pitchesMm"] || [_0x3636df["defaultPitchMm"]])["filter"](
      (_0x3054fd) => _0x3054fd + 0x20 <= _0x3a2d35,
    ),
    _0x1b31c1 =
      _0x3636df["holeCount"] === 0x1 ? 0x0 : Number(_0x30cb46 ?? _0x3636df["defaultPitchMm"]);
  if (
    _0x3636df["holeCount"] > 0x1 &&
    _0x1b31c1 + 0x20 > _0x3a2d35 &&
    ((_0x1b31c1 = _0x5efd2a["length"] ? _0x5efd2a[_0x5efd2a["length"] - 0x1] : 0x0), !_0x1b31c1)
  )
    return null;
  let _0x4907f8 = Y[_0x364ac6] ? _0x364ac6 : "silver",
    _0x1f2557 = q(_0x670a1, _0x1b31c1, _0x4907f8, {
      withAluRailFasteners: _0x41f086 === "aluminum-acrylic",
    }),
    _0x206100 = new _0x54ca4b["Vector3"](_0x390193, _0x41d061, _0x36d014),
    _0x3cdf28 = _0x51d9f7(_0x4aed3b, _0x3f6c32),
    _0x323fe4 = _0x206100["applyMatrix4"](_0x3cdf28)["toArray"](),
    _0x1b9229 = _0x331e99 ? Math["round"]((_0x331e99["maxZ"] - _0x36d014) * 0x2) / 0x2 : 0xa,
    _0x56fa7f = {
      drawerId: _0x4aed3b["id"],
      drawerKind: _0x41f086,
      styleId: _0x670a1,
      color: _0x4907f8,
      holePitchMm: _0x1b31c1,
      topOffsetMm: _0x1b9229,
      horizontalOffsetMm: 0x0,
      holeDiameterMm: _0x3636df["defaultHoleDiameterMm"],
    },
    _0x2dbc2a = _0x331e99 ? Q(_0x331e99, _0x56fa7f) : [];
  _0x3f6c32["definitions"][_0x1f2557["id"]] ||
    (_0x3f6c32["definitions"][_0x1f2557["id"]] = _0x1f2557);
  let _0x203a8a = _0x4bf2fe("component", {
    componentId: _0x1f2557["id"],
    name: _0x1f2557["name"],
    position: _0x323fe4,
    quaternion: [..._0x4aed3b["quaternion"]],
    drawerHandleMount: _0x56fa7f,
    ...(_0x2dbc2a["length"] ? { handleDrills: _0x2dbc2a } : {}),
  });
  return (_0x3f6c32["entities"]["push"](_0x203a8a), _0x203a8a);
}
export {
  F as a,
  Y as b,
  W as c,
  B as d,
  Q as e,
  K as f,
  J as g,
  ee as h,
  te as i,
  oe as j,
  ie as k,
  ae as l,
};
