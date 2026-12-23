import { s as _0x52943a, v as _0x4cf86a } from "./chunk-MDXOG4FA.js";
import { A as _0x1daa57, B as _0x171289, p as _0x4ba1ce } from "./chunk-WOMNMX6Q.js";
var g = (_0x5ca0c2, _0x535c11) => Math["abs"](_0x5ca0c2 - _0x535c11) < 0.00001,
  b = (_0x38f355) => Number["isFinite"](_0x38f355) && _0x38f355 > 0x0 && _0x38f355 <= 0x3e8,
  H = (_0x2e5c76) => Number["isFinite"](_0x2e5c76) && _0x2e5c76 > 0x0 && _0x2e5c76 <= 0xf4240;
function j(_0x47e854, _0x113622, _0x2c48b6) {
  _0x47e854 = _0x4ba1ce(_0x47e854, _0x2c48b6);
  let _0x40e5b4 = [],
    _0x267ed5 = [],
    _0x30e022 = new Map(),
    _0x4fb73f = _0x113622 / _0x47e854["baseLength"];
  if (!H(_0x47e854["baseLength"]) || !H(_0x113622)) throw Error("型材加工基准长度无效");
  let _0xcb3dbe = (_0x463ed8, _0xc44b5e) => {
    let _0x23f759 = _0x463ed8[_0xc44b5e * 0x3],
      _0x4c6ae0 = _0x463ed8[_0xc44b5e * 0x3 + 0x1],
      _0x3ade16 = _0x463ed8[_0xc44b5e * 0x3 + 0x2] * _0x4fb73f,
      _0x3668e3 = [_0x23f759, _0x4c6ae0, _0x3ade16]
        ["map"]((_0x2cca5a) => Math["round"](_0x2cca5a * 0xf4240))
        ["join"](",");
    return (
      _0x30e022["has"](_0x3668e3) ||
        (_0x30e022["set"](_0x3668e3, _0x40e5b4["length"] / 0x3),
        _0x40e5b4["push"](_0x23f759, _0x4c6ae0, _0x3ade16)),
      _0x30e022["get"](_0x3668e3)
    );
  };
  for (let _0xc8df08 of _0x47e854["parts"])
    for (let _0x45b6d2 = 0x0; _0x45b6d2 < _0xc8df08["indices"]["length"]; _0x45b6d2 += 0x3) {
      let _0x2691b0 = [0x0, 0x1, 0x2]["map"]((_0x5503b9) =>
        _0xcb3dbe(_0xc8df08["positions"], _0xc8df08["indices"][_0x45b6d2 + _0x5503b9]),
      );
      new Set(_0x2691b0)["size"] === 0x3 && _0x267ed5["push"](..._0x2691b0);
    }
  if (_0x40e5b4["length"] / 0x3 > 0xf4240 || _0x267ed5["length"] / 0x3 > 0x1e8480)
    throw Error("型材加工网格过大");
  let _0x33e8b7 = new Map(),
    _0x493153 = 0x0;
  for (let _0x2ce026 = 0x0; _0x2ce026 < _0x267ed5["length"]; _0x2ce026 += 0x3) {
    let _0x5a47f8 = _0x267ed5["slice"](_0x2ce026, _0x2ce026 + 0x3),
      _0x4e5357 = _0x40e5b4["slice"](_0x5a47f8[0x0] * 0x3, _0x5a47f8[0x0] * 0x3 + 0x3),
      _0x2a4b2a = _0x40e5b4["slice"](_0x5a47f8[0x1] * 0x3, _0x5a47f8[0x1] * 0x3 + 0x3),
      _0x216202 = _0x40e5b4["slice"](_0x5a47f8[0x2] * 0x3, _0x5a47f8[0x2] * 0x3 + 0x3);
    _0x493153 +=
      (_0x4e5357[0x0] * (_0x2a4b2a[0x1] * _0x216202[0x2] - _0x2a4b2a[0x2] * _0x216202[0x1]) +
        _0x4e5357[0x1] * (_0x2a4b2a[0x2] * _0x216202[0x0] - _0x2a4b2a[0x0] * _0x216202[0x2]) +
        _0x4e5357[0x2] * (_0x2a4b2a[0x0] * _0x216202[0x1] - _0x2a4b2a[0x1] * _0x216202[0x0])) /
      0x6;
    for (let _0x461ac5 = 0x0; _0x461ac5 < 0x3; _0x461ac5++) {
      let _0x209850 = _0x5a47f8[_0x461ac5],
        _0x28a515 = _0x5a47f8[(_0x461ac5 + 0x1) % 0x3],
        _0x4a7177 =
          _0x209850 < _0x28a515 ? _0x209850 + "," + _0x28a515 : _0x28a515 + "," + _0x209850;
      (_0x33e8b7["has"](_0x4a7177) || _0x33e8b7["set"](_0x4a7177, []),
        _0x33e8b7["get"](_0x4a7177)["push"](_0x209850 < _0x28a515 ? 0x1 : -0x1));
    }
  }
  if (
    _0x493153 <= 0x0 ||
    [..._0x33e8b7["values"]()]["some"](
      (_0x1d418d) => _0x1d418d["length"] !== 0x2 || _0x1d418d[0x0] === _0x1d418d[0x1],
    )
  )
    throw Error("原型材网格不封闭，拒绝钻孔");
  return { vertices: _0x40e5b4, triangles: _0x267ed5 };
}
function R(_0xa2f9e1, _0x1c96ec, _0x95b7db) {
  let { parameters: _0x2142b9 } = _0xa2f9e1,
    _0x305af7 = _0xa2f9e1["localAxis"],
    _0x53290b = _0xa2f9e1["localOrigin"],
    _0x3bdc87 =
      _0xa2f9e1["provenance"] === "manual-specification"
        ? _0x52943a
        : ["user-specification", "jlcfa-process"]["includes"](_0xa2f9e1["provenance"])
          ? _0x1daa57
          : _0x95b7db["sourceHash"];
  if (
    _0xa2f9e1["sourceHash"] !== _0x3bdc87 ||
    !Array["isArray"](_0x305af7) ||
    _0x305af7["length"] !== 0x3 ||
    _0x305af7["some"]((_0x313738) => !Number["isFinite"](_0x313738)) ||
    !g(Math["hypot"](..._0x305af7), 0x1) ||
    !Array["isArray"](_0x53290b) ||
    _0x53290b["length"] !== 0x3 ||
    _0x53290b["some"]((_0x285c2c) => !Number["isFinite"](_0x285c2c))
  )
    throw Error("加工坐标或目录哈希无效");
  if (
    !b(_0x2142b9["diameter"]) ||
    !b(_0x2142b9["depth"]) ||
    _0x2142b9["depth"] > Math["max"](_0x1c96ec["length"], 0x3e8)
  )
    throw Error("加工孔径或深度超限");
  if (_0xa2f9e1["kind"] === "crossBlind") {
    let _0x4b46e0 = _0x95b7db["bores"][_0xa2f9e1["recipeId"]];
    if (
      _0x4b46e0?.["bore_type"] !== "CROSS_BLIND" ||
      ![
        _0x2142b9["diameter"],
        _0x2142b9["depth"],
        _0x2142b9["secondDiameter"],
        _0x2142b9["secondDepth"],
      ]["every"](b) ||
      _0x2142b9["secondDepth"] > _0x2142b9["depth"] ||
      !g(_0x2142b9["diameter"], _0x4b46e0["normalized"]?.["diameterMm"]) ||
      !g(_0x2142b9["depth"], _0x4b46e0["normalized"]?.["depthMm"]) ||
      !g(_0x2142b9["secondDiameter"], _0x4b46e0["normalized"]?.["value2Mm"]) ||
      !g(_0x2142b9["secondDepth"], _0x4b46e0["normalized"]?.["value3Mm"])
    )
      throw Error("横衬套阶梯孔参数与源配方不符");
  } else {
    if (_0xa2f9e1["kind"] === "endTap") {
      let _0x432586 = _0x95b7db["taps"][_0xa2f9e1["recipeId"]];
      if (
        _0x432586?.["bore_type"] !== "END_TAP" ||
        !g(_0x2142b9["diameter"], _0x432586["diameter"]) ||
        !g(_0x2142b9["depth"], _0x432586["depth"])
      )
        throw Error("端面攻丝底孔与源配方不符");
    } else {
      if (_0xa2f9e1["kind"] === "counterbore") {
        let _0x1bc419 = _0x95b7db["counterbores"][_0xa2f9e1["recipeId"]],
          _0x55f3d4 = Object["values"](_0x171289)["find"](
            (_0x3116d6) => "user-" + _0x3116d6["key"] === _0xa2f9e1["recipeId"],
          ),
          _0xea8c20 =
            !b(_0x2142b9["secondDiameter"]) ||
            !b(_0x2142b9["secondDepth"]) ||
            _0x2142b9["secondDepth"] > _0x2142b9["depth"],
          _0xa10748 =
            _0xa2f9e1["provenance"] === "manual-specification"
              ? _0xa2f9e1["recipeId"] !== "manual-counterbore"
              : _0xa2f9e1["provenance"] === "user-specification"
                ? !_0x55f3d4 ||
                  !g(_0x2142b9["diameter"], _0x55f3d4["clearanceDiameterMm"]) ||
                  !g(_0x2142b9["secondDiameter"], _0x55f3d4["counterboreDiameterMm"])
                : !_0x1bc419 ||
                  !g(_0x2142b9["diameter"], _0x1bc419["main_diameter"]) ||
                  !g(_0x2142b9["secondDiameter"], _0x1bc419["second_diameter"]) ||
                  !g(_0x2142b9["secondDepth"], _0x1bc419["second_depth"]);
        if (_0xea8c20 || _0xa10748) throw Error("沉头阶梯孔参数与指定规格不符");
      } else {
        if (_0xa2f9e1["kind"] === "throughHole") {
          if (
            _0xa2f9e1["provenance"] !== "manual-specification" ||
            _0xa2f9e1["recipeId"] !== "manual-throughHole" ||
            _0xa2f9e1["geometryEffect"] !== "cut"
          )
            throw Error("手动通孔参数无效");
        } else {
          if (_0xa2f9e1["kind"] === "accessHole") {
            if (
              !["user-specification", "jlcfa-process"]["includes"](_0xa2f9e1["provenance"]) ||
              _0xa2f9e1["geometryEffect"] !== "cut" ||
              !g(_0x2142b9["diameter"], _0xa2f9e1["accessDiameterMm"]) ||
              _0xa2f9e1["recipeId"] !== "user-access-hole" ||
              _0xa2f9e1["sourceHash"] !== _0x1daa57
            )
              throw Error("扳手通孔参数与来源规格不符");
          } else throw Error("不支持的加工类型");
        }
      }
    }
  }
  let _0x42b098 = (_0xa2f9e1["endAnchor"] ? _0x1c96ec["length"] : 0x0) + _0x53290b[0x2];
  if (
    _0x42b098 < -0.001 ||
    _0x42b098 > _0x1c96ec["length"] + 0.001 ||
    (_0xa2f9e1["kind"] === "endTap" && _0x2142b9["depth"] > _0x1c96ec["length"] + 0.001)
  )
    throw Error("型材改长后加工孔越出实体");
  return [_0x53290b[0x0], _0x53290b[0x1], _0x42b098];
}
function F(_0x1e3b86, _0x3b7a19, _0xf3633c, _0x34a96f, _0x24159f) {
  let _0x52ca7d = _0xf3633c["map"]((_0x2185b4) => Math["round"](_0x2185b4));
  if (
    _0x52ca7d["reduce"]((_0x35e0a1, _0x323114) => _0x35e0a1 + Math["abs"](_0x323114), 0x0) !==
      0x1 ||
    _0xf3633c["some"](
      (_0x5bdaa9, _0x245b2a) => Math["abs"](_0x5bdaa9 - _0x52ca7d[_0x245b2a]) > 0.0001,
    )
  )
    throw Error("加工轴须对齐型材局部主轴");
  let _0x135554 = 0.05,
    _0x470464 = _0x1e3b86["Manifold"]["cylinder"](
      _0x24159f + _0x135554,
      _0x34a96f / 0x2,
      _0x34a96f / 0x2,
      0x30,
    ),
    _0x803985 =
      _0x52ca7d[0x0] === 0x1
        ? [0x0, 0x5a, 0x0]
        : _0x52ca7d[0x0] === -0x1
          ? [0x0, -0x5a, 0x0]
          : _0x52ca7d[0x1] === 0x1
            ? [-0x5a, 0x0, 0x0]
            : _0x52ca7d[0x1] === -0x1
              ? [0x5a, 0x0, 0x0]
              : _0x52ca7d[0x2] === -0x1
                ? [0xb4, 0x0, 0x0]
                : [0x0, 0x0, 0x0],
    _0x409a9c = _0x470464["rotate"](..._0x803985),
    _0x4314d0 = _0x409a9c["translate"](
      ..._0x3b7a19["map"]((_0x164e50, _0x3f50aa) => _0x164e50 - _0xf3633c[_0x3f50aa] * _0x135554),
    );
  return (_0x470464["delete"](), _0x409a9c["delete"](), _0x4314d0);
}
var N = class {
  constructor(_0x1d6801) {
    ((this["app"] = _0x1d6801),
      (this["wasm"] = null),
      (this["initializing"] = null),
      (this["cache"] = new Map()),
      (this["jobs"] = new WeakMap()),
      (this["previewIssues"] = new WeakMap()));
  }
  async ["init"]() {
    if (this["wasm"]) return;
    this["initializing"] ||
      (this["initializing"] = (async () => {
        let _0x44eb34 = (await import("manifold-3d"))["default"],
          _0x227a44 = await _0x44eb34(
            typeof window > "u"
              ? void 0x0
              : { locateFile: () => "/vendor/manifold-3d/manifold.wasm" },
          );
        (_0x227a44["setup"](), (this["wasm"] = _0x227a44));
      })());
    let _0x53cdcc = this["initializing"];
    try {
      await _0x53cdcc;
    } finally {
      this["initializing"] === _0x53cdcc && (this["initializing"] = null);
    }
  }
  ["collect"](_0x38a336, _0x5955a6 = {}) {
    return _0x4cf86a(_0x38a336, this["app"]["connectionRecipes"], _0x5955a6);
  }
  ["operations"](_0x14cf62) {
    if (this["jobs"]["has"](_0x14cf62)) return this["jobs"]["get"](_0x14cf62);
    let { byOwner: _0x2c7c9a } = _0x4cf86a(_0x14cf62, this["app"]["connectionRecipes"]),
      _0x3e5fe7 = new Map();
    for (let [_0x1b7af9, _0x441bb0] of _0x2c7c9a) {
      let _0x4817ae = _0x441bb0["filter"]((_0x5633c7) => _0x5633c7["geometryEffect"] !== "none");
      _0x4817ae["length"] && _0x3e5fe7["set"](_0x1b7af9, _0x4817ae);
    }
    return (this["jobs"]["set"](_0x14cf62, _0x3e5fe7), _0x3e5fe7);
  }
  ["key"](_0x8ecc75, _0x2f68c5, _0x11c022) {
    return JSON["stringify"]([
      _0x2f68c5["meshHash"],
      _0x8ecc75["length"],
      _0x11c022["map"]((_0x163034) => [
        _0x163034["kind"],
        _0x163034["recipeId"],
        _0x163034["localOrigin"],
        _0x163034["localAxis"],
        _0x163034["parameters"],
        _0x163034["endAnchor"],
        _0x163034["sourceHash"],
      ]),
    ]);
  }
  ["readyFor"](_0x413c48, _0x158010) {
    for (let _0x11ab61 of new Set(
      _0x413c48["machining"]
        ["filter"]((_0x46072d) => _0x46072d["geometryEffect"] !== "none")
        ["map"]((_0x380609) => _0x380609["ownerEntityId"]),
    )) {
      let _0x32a685 = _0x158010["entities"]["find"]((_0x5c8667) => _0x5c8667["id"] === _0x11ab61),
        _0x2e7a57 = _0x158010["definitions"][_0x32a685?.["componentId"]],
        _0x2b79d5 = this["operations"](_0x158010)["get"](_0x11ab61);
      if (
        _0x2b79d5?.["length"] &&
        !this["cache"]["has"](this["key"](_0x32a685, _0x2e7a57, _0x2b79d5))
      )
        return !0x1;
    }
    return !0x0;
  }
  ["previewIssueFor"](_0xe0e33c, _0x4dc167) {
    let _0x3b8727 = this["previewIssues"]["get"](_0x4dc167);
    for (let _0x10dc5f of new Set(
      _0xe0e33c["machining"]
        ["filter"]((_0x34d229) => _0x34d229["geometryEffect"] !== "none")
        ["map"]((_0x53c6b0) => _0x53c6b0["ownerEntityId"]),
    ))
      if (_0x3b8727?.["has"](_0x10dc5f)) return _0x3b8727["get"](_0x10dc5f);
    return null;
  }
  ["definitionFor"](_0x95a140, _0x4f3a1b) {
    let _0x32b5ab = this["operations"](_0x4f3a1b)["get"](_0x95a140["id"]);
    return (
      (_0x32b5ab?.["length"] &&
        this["cache"]["get"](
          this["key"](_0x95a140, _0x4f3a1b["definitions"][_0x95a140["componentId"]], _0x32b5ab),
        )) ||
      null
    );
  }
  async ["prepareState"](_0x2b62f9, { ownerIds: _0x4a552c } = {}) {
    let _0x2db7bf = this["operations"](_0x2b62f9);
    if (!_0x2db7bf["size"]) return !0x1;
    let _0x11e3ab = _0x4a552c ? new Set(_0x4a552c) : null,
      _0x44d8f3 = new Map(
        _0x2b62f9["entities"]["map"]((_0x3c44c2) => [_0x3c44c2["id"], _0x3c44c2]),
      ),
      _0xf6f43b = [..._0x2db7bf]["some"](
        ([_0x5ca0e6, _0x8e015]) =>
          (!_0x11e3ab || _0x11e3ab["has"](_0x5ca0e6)) &&
          !this["cache"]["has"](
            this["key"](
              _0x44d8f3["get"](_0x5ca0e6),
              _0x2b62f9["definitions"][_0x44d8f3["get"](_0x5ca0e6)["componentId"]],
              _0x8e015,
            ),
          ),
      );
    await this["init"]();
    let _0x4c41e5 = new Map(),
      _0x485cd1 = new Set(
        (_0x2b62f9["connections"] || [])
          ["filter"]((_0x27fcc3) => _0x27fcc3["purpose"] !== "machining-plan")
          ["flatMap"](
            (_0x576ebb) =>
              _0x576ebb["machining"]
                ?.["filter"]((_0x247154) => _0x247154["geometryEffect"] !== "none")
                ["map"]((_0x49925b) => _0x49925b["ownerEntityId"]) || [],
          ),
      );
    for (let [_0x80ce4c, _0x456118] of _0x2db7bf) {
      if (_0x11e3ab && !_0x11e3ab["has"](_0x80ce4c)) continue;
      let _0x5c4e24 = _0x44d8f3["get"](_0x80ce4c),
        _0x3f83f1 = _0x2b62f9["definitions"][_0x5c4e24["componentId"]],
        _0x25472b = this["key"](_0x5c4e24, _0x3f83f1, _0x456118);
      if (!this["cache"]["has"](_0x25472b))
        try {
          this["cache"]["set"](_0x25472b, this["cut"](_0x3f83f1, _0x5c4e24, _0x456118));
        } catch (_0x6a54a8) {
          if (_0x485cd1["has"](_0x80ce4c)) throw _0x6a54a8;
          _0x4c41e5["set"](
            _0x80ce4c,
            "模型孔预览未完成：" + String(_0x6a54a8["message"] || _0x6a54a8),
          );
        }
    }
    return (this["previewIssues"]["set"](_0x2b62f9, _0x4c41e5), _0xf6f43b);
  }
  ["cut"](_0x1852f9, _0x2fbd7e, _0x12c3e6) {
    if (_0x12c3e6["length"] > 0x80) throw Error("单根型材加工孔数超限");
    let _0x473331 = j(_0x1852f9["meshData"], _0x2fbd7e["length"], _0x1852f9),
      { Manifold: _0x4c6796, Mesh: _0x1f11ae } = this["wasm"],
      _0x57aa23 = [];
    try {
      let _0x300d2c = new _0x4c6796(
        new _0x1f11ae({
          numProp: 0x3,
          vertProperties: new Float32Array(_0x473331["vertices"]),
          triVerts: new Uint32Array(_0x473331["triangles"]),
        }),
      );
      if (
        (_0x57aa23["push"](_0x300d2c),
        _0x300d2c["status"]() !== "NoError" || _0x300d2c["volume"]() <= 0x0)
      )
        throw Error("原型材不是可加工的封闭实体");
      let _0x1d2f4b = _0x300d2c,
        _0x4c67d1 = _0x300d2c["volume"]();
      for (let _0x2a9953 of _0x12c3e6) {
        let _0x1b98cb = R(_0x2a9953, _0x2fbd7e, this["app"]["connectionRecipes"]),
          _0x3c4ed8 = _0x2a9953["parameters"],
          _0x3c6149 = [[_0x3c4ed8["diameter"], _0x3c4ed8["depth"]]];
        ["crossBlind", "counterbore"]["includes"](_0x2a9953["kind"]) &&
          _0x3c6149["push"]([_0x3c4ed8["secondDiameter"], _0x3c4ed8["secondDepth"]]);
        for (let [_0x5d449d, _0x23c900] of _0x3c6149) {
          let _0x26038e = F(this["wasm"], _0x1b98cb, _0x2a9953["localAxis"], _0x5d449d, _0x23c900);
          _0x57aa23["push"](_0x26038e);
          let _0x13d1a7 = _0x1d2f4b["subtract"](_0x26038e);
          if (
            (_0x57aa23["push"](_0x13d1a7),
            _0x13d1a7["status"]() !== "NoError" ||
              !(_0x13d1a7["volume"]() > 0x0 && _0x13d1a7["volume"]() < _0x4c67d1 - 0.00001))
          )
            throw Error("加工孔未进入原型材：" + _0x2a9953["recipeId"]);
          let _0x295a94 = _0x300d2c["subtract"](_0x26038e);
          if (
            (_0x57aa23["push"](_0x295a94),
            _0x295a94["status"]() !== "NoError" || _0x295a94["volume"]() <= 0x0)
          )
            throw Error("加工差集失败：" + _0x2a9953["recipeId"]);
          _0x300d2c = _0x295a94;
        }
      }
      if (_0x300d2c["volume"]() >= _0x4c67d1 - 0.00001) throw Error("加工总差集未切除型材");
      let _0x4feeb2 = _0x300d2c["getMesh"](),
        _0xf4bc1d = Array["from"](
          _0x4feeb2["vertProperties"]["filter"](
            (_0x28dfde, _0x2f2543) => _0x2f2543 % _0x4feeb2["numProp"] < 0x3,
          ),
        ),
        _0x591a22 = Array["from"](_0x4feeb2["triVerts"]);
      if (_0xf4bc1d["length"] / 0x3 > 0x2dc6c0 || !_0x591a22["length"])
        throw Error("加工结果网格无效");
      let _0xf8f2a3 = {
        format: "alu-display-mesh",
        version: 0x1,
        units: "mm",
        axis: "Z",
        baseLength: _0x2fbd7e["length"],
        parts: [{ positions: _0xf4bc1d, indices: _0x591a22 }],
        bounds: _0x1852f9["bounds"],
      };
      return {
        ..._0x1852f9,
        meshData: _0xf8f2a3,
        meshHash:
          _0x1852f9["meshHash"] + ":machined:" + this["key"](_0x2fbd7e, _0x1852f9, _0x12c3e6),
        machined: !0x0,
      };
    } finally {
      for (let _0x26cffe of _0x57aa23) _0x26cffe["delete"]();
    }
  }
};
export { j as a, N as b };
