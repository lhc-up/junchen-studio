var V = {
    metal: { label: "金属", color: "#9aafbd" },
    wood: { label: "木质", color: "#c69a67" },
    acrylic: { label: "亚克力", color: "#c7dce7" },
  },
  W = 0x9c4,
  mt = (_0x3fae8c, _0x3f4716) => Math["abs"](_0x3fae8c - _0x3f4716) < 0.00001,
  lt = (_0x39dfd3) =>
    Array["isArray"](_0x39dfd3)
      ? [
          ...new Set(
            _0x39dfd3["map"]((_0x89dac6) => Math["trunc"](Number(_0x89dac6)))["filter"](
              (_0x34661a) => Number["isInteger"](_0x34661a) && _0x34661a >= 0x1,
            ),
          ),
        ]["sort"]((_0x35409a, _0x175205) => _0x35409a - _0x175205)
      : typeof _0x39dfd3 != "string" || !_0x39dfd3["trim"]()
        ? []
        : [
            ...new Set(
              _0x39dfd3["split"](/[,，\s]+/)
                ["map"]((_0x5940fe) => Math["trunc"](Number(_0x5940fe)))
                ["filter"]((_0x1e13a9) => Number["isInteger"](_0x1e13a9) && _0x1e13a9 >= 0x1),
            ),
          ]["sort"]((_0xcea1ab, _0xb6c909) => _0xcea1ab - _0xb6c909),
  zt = (_0x446d6c, _0x5790c5, _0x3424d3) => {
    let _0x308164 = _0x3424d3[0x0] - _0x5790c5[0x0],
      _0x54109c = _0x3424d3[0x1] - _0x5790c5[0x1],
      _0x59b9f9 = Math["max"](
        0x0,
        Math["min"](
          0x1,
          ((_0x446d6c[0x0] - _0x5790c5[0x0]) * _0x308164 +
            (_0x446d6c[0x1] - _0x5790c5[0x1]) * _0x54109c) /
            (_0x308164 * _0x308164 + _0x54109c * _0x54109c),
        ),
      );
    return Math["hypot"](
      _0x446d6c[0x0] - _0x5790c5[0x0] - _0x59b9f9 * _0x308164,
      _0x446d6c[0x1] - _0x5790c5[0x1] - _0x59b9f9 * _0x54109c,
    );
  },
  It = (_0x313a4f, _0x1fede1) => {
    let _0x4bebdf = !0x1;
    for (
      let _0x5a5e12 = 0x0, _0x2bb45d = _0x1fede1["length"] - 0x1;
      _0x5a5e12 < _0x1fede1["length"];
      _0x2bb45d = _0x5a5e12++
    ) {
      let _0xfefe7e = _0x1fede1[_0x2bb45d],
        _0x2107de = _0x1fede1[_0x5a5e12];
      _0xfefe7e[0x1] > _0x313a4f[0x1] != _0x2107de[0x1] > _0x313a4f[0x1] &&
        _0x313a4f[0x0] <
          ((_0x2107de[0x0] - _0xfefe7e[0x0]) * (_0x313a4f[0x1] - _0xfefe7e[0x1])) /
            (_0x2107de[0x1] - _0xfefe7e[0x1]) +
            _0xfefe7e[0x0] &&
        (_0x4bebdf = !_0x4bebdf);
    }
    return _0x4bebdf;
  };
function ct(_0xbd2778) {
  let _0x566930 =
    _0xbd2778["holeShape"] === "slot"
      ? _0xbd2778["centers"]["map"]((_0x4278d5) => ({
          center: _0x4278d5,
          diameter: _0xbd2778["holeDiameter"],
          shape: "slot",
          slotLength: _0xbd2778["slotLength"],
        }))
      : _0xbd2778["centers"]["map"]((_0x137518, _0x426336) => ({
          center: _0x137518,
          diameter:
            _0xbd2778["smallHoleDiameter"] !== void 0x0 &&
            ((_0x426336 % _0xbd2778["countX"]) % 0x2 ||
              Math["floor"](_0x426336 / _0xbd2778["countX"]) % 0x2)
              ? _0xbd2778["smallHoleDiameter"]
              : _0xbd2778["holeDiameter"],
        }));
  if (Array["isArray"](_0xbd2778["extraHoles"]) && _0xbd2778["extraHoles"]["length"]) {
    for (let _0x4a94b1 of _0xbd2778["extraHoles"])
      _0x566930["push"]({
        center: [_0x4a94b1["x"], _0x4a94b1["y"]],
        diameter: _0x4a94b1["diameter"],
        extra: !0x0,
      });
  }
  return _0x566930;
}
function gt(_0x80cd3d) {
  if (!_0x80cd3d?.["pegboard"]) return null;
  if (!["panel", "face"]["includes"](_0x80cd3d["type"])) throw Error("洞洞孔必须属于板件实体");
  let _0x39fcaf = Bt(_0x80cd3d["pegboard"]),
    _0x59022f =
      _0x80cd3d["type"] === "panel"
        ? [
            [0x0, 0x0],
            [_0x80cd3d["size"][0x0], 0x0],
            [_0x80cd3d["size"][0x0], _0x80cd3d["size"][0x1]],
            [0x0, _0x80cd3d["size"][0x1]],
          ]
        : _0x80cd3d["polygon"],
    _0x59dc23 = _0x80cd3d["type"] === "face" ? _0x80cd3d["holes"] || [] : [],
    _0x2102ec = Math["min"](..._0x59022f["map"]((_0x3b7b58) => _0x3b7b58[0x0])),
    _0x36013a = Math["min"](..._0x59022f["map"]((_0x5c347c) => _0x5c347c[0x1])),
    _0x34b3b7 = Math["max"](..._0x59022f["map"]((_0x480555) => _0x480555[0x0])),
    _0x21dbda = Math["max"](..._0x59022f["map"]((_0x55b971) => _0x55b971[0x1])),
    _0x25e8ac =
      _0x80cd3d["type"] === "panel" ? _0x80cd3d["size"][0x2] : Math["abs"](_0x80cd3d["depth"]);
  if (
    !mt(_0x39fcaf["width"], _0x34b3b7 - _0x2102ec) ||
    !mt(_0x39fcaf["height"], _0x21dbda - _0x36013a) ||
    !mt(_0x39fcaf["thickness"], _0x25e8ac)
  )
    throw Error("洞洞孔尺寸与原板实体不一致，请重新设定孔阵");
  if (_0x39fcaf["holeMode"] !== "through")
    throw Error("已有板件原位开孔仅支持通孔；盲孔需另行核实实体工艺");
  let _0x3ea71e = ct(_0x39fcaf)["map"](
    ({
      center: [_0x1accf8, _0x4f93e4],
      diameter: _0x5d28d8,
      shape: _0x110a35,
      slotLength: _0x1cf739,
    }) => ({
      center: [_0x1accf8 + _0x2102ec, _0x4f93e4 + _0x36013a],
      diameter: _0x5d28d8,
      ...(_0x110a35 === "slot" ? { shape: _0x110a35, slotLength: _0x1cf739 } : {}),
    }),
  );
  for (let {
    center: _0x54f313,
    diameter: _0x1fc1fb,
    shape: _0x21ba34,
    slotLength: _0x34e261,
  } of _0x3ea71e) {
    let _0x433d04 = _0x21ba34 === "slot" ? (_0x34e261 - _0x1fc1fb) / 0x2 : 0x0,
      _0x24626f =
        _0x21ba34 === "slot"
          ? [
              [_0x54f313[0x0], _0x54f313[0x1] - _0x433d04],
              [_0x54f313[0x0], _0x54f313[0x1]],
              [_0x54f313[0x0], _0x54f313[0x1] + _0x433d04],
            ]
          : [_0x54f313];
    for (let _0x5c6511 of _0x24626f)
      if (
        !It(_0x5c6511, _0x59022f) ||
        _0x59dc23["some"]((_0x20d1e1) => It(_0x5c6511, _0x20d1e1)) ||
        [_0x59022f, ..._0x59dc23]["some"]((_0x173376) =>
          _0x173376["some"](
            (_0x2f8dad, _0x187992) =>
              zt(_0x5c6511, _0x2f8dad, _0x173376[(_0x187992 + 0x1) % _0x173376["length"]]) <=
              _0x1fc1fb / 0x2 + 0.00001,
          ),
        )
      )
        throw Error("洞洞孔与原板边缘或已有孔相交");
  }
  return { spec: _0x39fcaf, holes: _0x3ea71e };
}
function pt(_0x1a0d24, _0x596a4d, _0x16ce7d) {
  if (!Array["isArray"](_0x1a0d24) || !_0x1a0d24["length"]) return;
  let _0x289fa7 = [];
  for (let _0x9fc8b1 of _0x1a0d24) {
    let _0x5fe69e = Number(_0x9fc8b1?.["x"]),
      _0x143f07 = Number(_0x9fc8b1?.["y"]),
      _0x4ef20f = Number(_0x9fc8b1?.["diameter"]);
    if (
      !Number["isFinite"](_0x5fe69e) ||
      !Number["isFinite"](_0x143f07) ||
      !Number["isFinite"](_0x4ef20f) ||
      _0x4ef20f < 0x1 ||
      _0x4ef20f > 0xc8
    )
      throw Error("安装通孔参数无效");
    if (
      _0x5fe69e - _0x4ef20f / 0x2 <= 0x0 ||
      _0x5fe69e + _0x4ef20f / 0x2 >= _0x596a4d ||
      _0x143f07 - _0x4ef20f / 0x2 <= 0x0 ||
      _0x143f07 + _0x4ef20f / 0x2 >= _0x16ce7d
    )
      throw Error("安装通孔必须留在板内");
    _0x289fa7["push"]({
      x: Math["round"](_0x5fe69e * 0x64) / 0x64,
      y: Math["round"](_0x143f07 * 0x64) / 0x64,
      diameter: Math["round"](_0x4ef20f * 0x64) / 0x64,
    });
  }
  return _0x289fa7;
}
function ot(_0x16312b) {
  let _0x1f8664 = (_0x6a2a22, _0x19c5a9, _0x5ce99d) => {
      let _0x509e40 = Number(_0x16312b[_0x6a2a22]);
      if (!Number["isFinite"](_0x509e40) || _0x509e40 < _0x19c5a9 || _0x509e40 > _0x5ce99d)
        throw Error(_0x6a2a22 + "\x20必须在\x20" + _0x19c5a9 + "—" + _0x5ce99d + "\x20mm\x20之间");
      return _0x509e40;
    },
    _0x37acce = String(_0x16312b["material"] || "metal"),
    _0x44fbd2 = String(_0x16312b["holeMode"] || "through");
  if (!V[_0x37acce]) throw Error("请选择金属、木质或亚克力");
  if (!["through", "blind"]["includes"](_0x44fbd2)) throw Error("请选择通孔或盲孔");
  let _0x565af8 = _0x16312b["holeShape"] === "slot";
  if (_0x16312b["holeShape"] !== void 0x0 && _0x16312b["holeShape"] !== "circle" && !_0x565af8)
    throw Error("洞洞板孔型无效");
  let _0x4fb581 = _0x1f8664("width", 0xa, 0x2ee0),
    _0x1ff364 = _0x1f8664("height", 0xa, 0x2ee0),
    _0xd8b2b0 = _0x1f8664("thickness", 0.5, 0xc8),
    _0x332750 = _0x1f8664("holeDiameter", 0.5, 0xc8),
    _0x4c1500 = _0x1f8664("pitchX", 0.5, 0x2ee0),
    _0xeecf4 = _0x1f8664("pitchY", 0.5, 0x2ee0),
    _0x306e89 = _0x44fbd2 === "through" ? _0xd8b2b0 : _0x1f8664("holeDepth", 0.1, 0xc8);
  if (_0x44fbd2 === "blind" && _0x306e89 >= _0xd8b2b0)
    throw Error("盲孔深度必须小于板厚；通孔请切换孔型");
  if (_0x16312b["gridMode"] === "explicit" || _0x16312b["version"] === 0x4) {
    let _0x22aa1f = Math["trunc"](_0x1f8664("countX", 0x1, 0xc8)),
      _0x5a08fa = Math["trunc"](_0x1f8664("countY", 0x1, 0xc8)),
      _0x30a5b5 = _0x1f8664("edgeMargin", 0x0, 0x1388),
      _0xf4e16e = Number["isFinite"](Number(_0x16312b["offsetX"]))
        ? Number(_0x16312b["offsetX"])
        : 0x0,
      _0x11329e = Number["isFinite"](Number(_0x16312b["offsetY"]))
        ? Number(_0x16312b["offsetY"])
        : 0x0,
      _0x2f5f91 = _0x16312b["autoCenter"] !== !0x1,
      _0x8c84a2 = lt(_0x16312b["excludeCols"]),
      _0x404818 = lt(_0x16312b["excludeRows"]),
      _0x2b7f7c = new Set(_0x8c84a2),
      _0x782afd = new Set(_0x404818),
      _0x471bba = _0x565af8 ? _0x1f8664("slotLength", _0x332750 + 0.5, 0x2ee0) : void 0x0,
      _0x3468da = _0x565af8 ? _0x16312b["staggered"] !== !0x1 : !0x1,
      _0x379a35 = _0x332750 / 0x2,
      _0x547667 = _0x565af8 ? _0x471bba / 0x2 : _0x332750 / 0x2;
    if (_0x22aa1f > 0x1 && _0x4c1500 <= _0x332750) throw Error("横向中心距必须大于孔径/槽宽");
    if (_0x5a08fa > 0x1 && _0xeecf4 <= (_0x565af8 ? _0x471bba : _0x332750))
      throw Error("纵向中心距必须大于孔径/槽长");
    let _0x5dccca = (_0x22aa1f - 0x1) * _0x4c1500,
      _0x2ee830 = (_0x5a08fa - 0x1) * _0xeecf4,
      _0x403183 = (_0x2f5f91 ? (_0x4fb581 - _0x5dccca) / 0x2 : _0x30a5b5 + _0x379a35) + _0xf4e16e,
      _0x18f6c2 = (_0x2f5f91 ? (_0x1ff364 - _0x2ee830) / 0x2 : _0x30a5b5 + _0x547667) + _0x11329e,
      _0x26a8fb = [];
    for (let _0xa75928 = 0x0; _0xa75928 < _0x5a08fa; _0xa75928++) {
      if (_0x782afd["has"](_0xa75928 + 0x1)) continue;
      let _0x317e21 = _0x3468da && _0xa75928 % 0x2 === 0x1,
        _0x13baa1 = _0x317e21 ? Math["max"](0x0, _0x22aa1f - 0x1) : _0x22aa1f,
        _0x523463 = _0x317e21 ? _0x403183 + _0x4c1500 / 0x2 : _0x403183;
      for (let _0x4043b7 = 0x0; _0x4043b7 < _0x13baa1; _0x4043b7++) {
        if (_0x2b7f7c["has"](_0x4043b7 + 0x1)) continue;
        let _0x48c7e5 = Math["round"]((_0x523463 + _0x4043b7 * _0x4c1500) * 0x3e8) / 0x3e8,
          _0x7f9a31 = Math["round"]((_0x18f6c2 + _0xa75928 * _0xeecf4) * 0x3e8) / 0x3e8;
        if (
          _0x48c7e5 - _0x379a35 < _0x30a5b5 - 0.00001 ||
          _0x48c7e5 + _0x379a35 > _0x4fb581 - _0x30a5b5 + 0.00001 ||
          _0x7f9a31 - _0x547667 < _0x30a5b5 - 0.00001 ||
          _0x7f9a31 + _0x547667 > _0x1ff364 - _0x30a5b5 + 0.00001
        )
          throw Error(
            "第\x20" +
              (_0x4043b7 + 0x1) +
              "\x20列第\x20" +
              (_0xa75928 + 0x1) +
              "\x20行孔超出板边或边缘净距（" +
              _0x30a5b5 +
              "\x20mm），请减小行列数、孔距或偏移",
          );
        if (
          _0x48c7e5 - _0x379a35 <= 0x0 ||
          _0x48c7e5 + _0x379a35 >= _0x4fb581 ||
          _0x7f9a31 - _0x547667 <= 0x0 ||
          _0x7f9a31 + _0x547667 >= _0x1ff364
        )
          throw Error("完整孔位必须留在板内");
        _0x26a8fb["push"]([_0x48c7e5, _0x7f9a31]);
      }
    }
    if (!_0x26a8fb["length"]) throw Error("排除后没有剩余孔位，请调整行列数或排除设置");
    if (_0x26a8fb["length"] > W)
      throw Error("当前共\x20" + _0x26a8fb["length"] + "\x20孔，超过单板上限\x20" + W + "\x20孔");
    let _0x1ca433 = pt(_0x16312b["extraHoles"], _0x4fb581, _0x1ff364);
    return {
      version: 0x4,
      gridMode: "explicit",
      material: _0x37acce,
      width: _0x4fb581,
      height: _0x1ff364,
      thickness: _0xd8b2b0,
      holeDiameter: _0x332750,
      ...(_0x565af8
        ? { holeShape: "slot", slotLength: _0x471bba, staggered: _0x3468da }
        : { holeShape: "circle" }),
      pitchX: _0x4c1500,
      pitchY: _0xeecf4,
      edgeMargin: _0x30a5b5,
      marginX: Math["round"](_0x403183 * 0x3e8) / 0x3e8,
      marginY: Math["round"](_0x18f6c2 * 0x3e8) / 0x3e8,
      offsetX: _0xf4e16e,
      offsetY: _0x11329e,
      autoCenter: _0x2f5f91,
      excludeCols: _0x8c84a2,
      excludeRows: _0x404818,
      holeMode: _0x44fbd2,
      holeDepth: _0x306e89,
      countX: _0x22aa1f,
      countY: _0x5a08fa,
      centers: _0x26a8fb,
      ...(_0x1ca433 ? { extraHoles: _0x1ca433 } : {}),
    };
  }
  let _0x1777cf = _0x1f8664("marginX", 0.5, 0x2ee0),
    _0x5866fa = _0x1f8664("marginY", 0.5, 0x2ee0);
  if (_0x565af8) {
    let _0x121b58 = _0x1f8664("slotLength", _0x332750 + 0.5, 0x2ee0),
      _0x579eb3 = _0x16312b["staggered"] !== !0x1;
    if (_0x579eb3) {
      if (_0x4c1500 / 0x2 <= _0x332750)
        throw Error("交错跑道孔\x20X\x20孔中心距必须大于槽宽的\x202\x20倍");
      if (0x2 * _0xeecf4 <= _0x121b58)
        throw Error("交错跑道孔\x20Y\x20行距的\x202\x20倍必须大于槽长");
    } else {
      if (_0x4c1500 <= _0x332750) throw Error("X\x20孔中心距必须大于槽宽");
      if (_0xeecf4 <= _0x121b58) throw Error("Y\x20孔中心距必须大于槽长");
    }
    if (_0x1777cf <= _0x332750 / 0x2 || _0x5866fa <= _0x121b58 / 0x2)
      throw Error("板边到首孔中心必须大于半槽宽\x20/\x20半槽长");
    if (0x2 * _0x1777cf > _0x4fb581 || 0x2 * _0x5866fa > _0x1ff364)
      throw Error("首孔边距超过板尺寸，孔阵无法排入");
    let _0x20437c = Math["floor"]((_0x4fb581 - 0x2 * _0x1777cf) / _0x4c1500 + 1e-9) + 0x1,
      _0x297f32 = Math["floor"]((_0x1ff364 - 0x2 * _0x5866fa) / _0xeecf4 + 1e-9) + 0x1,
      _0x206f8c = (_0x4fb581 - (_0x20437c - 0x1) * _0x4c1500) / 0x2,
      _0x1a1e05 = (_0x1ff364 - (_0x297f32 - 0x1) * _0xeecf4) / 0x2,
      _0x4779e1 = [];
    for (let _0x3d55fb = 0x0; _0x3d55fb < _0x297f32; _0x3d55fb++) {
      let _0x23990e = _0x579eb3 && _0x3d55fb % 0x2 === 0x1,
        _0xd8098 = _0x23990e ? Math["max"](0x0, _0x20437c - 0x1) : _0x20437c,
        _0x334f77 = _0x23990e ? _0x206f8c + _0x4c1500 / 0x2 : _0x206f8c;
      for (let _0x5a9f1f = 0x0; _0x5a9f1f < _0xd8098; _0x5a9f1f++)
        _0x4779e1["push"]([_0x334f77 + _0x5a9f1f * _0x4c1500, _0x1a1e05 + _0x3d55fb * _0xeecf4]);
    }
    if (!_0x4779e1["length"]) throw Error("当前板尺寸下无法排入跑道孔");
    if (_0x4779e1["length"] > W)
      throw Error(
        "当前孔阵\x20" +
          _0x4779e1["length"] +
          "\x20孔超过\x20" +
          W +
          "\x20孔的单板建模上限，请增大孔距或拆分板件",
      );
    let _0x34c96f = pt(_0x16312b["extraHoles"], _0x4fb581, _0x1ff364),
      _0x2a9be2 = {
        version: 0x3,
        holeShape: "slot",
        slotLength: _0x121b58,
        staggered: _0x579eb3,
        material: _0x37acce,
        width: _0x4fb581,
        height: _0x1ff364,
        thickness: _0xd8b2b0,
        holeDiameter: _0x332750,
        pitchX: _0x4c1500,
        pitchY: _0xeecf4,
        marginX: _0x1777cf,
        marginY: _0x5866fa,
        holeMode: _0x44fbd2,
        holeDepth: _0x306e89,
        countX: _0x20437c,
        countY: _0x297f32,
        centers: _0x4779e1,
        ...(_0x34c96f ? { extraHoles: _0x34c96f } : {}),
      };
    if (
      _0x4779e1["some"](
        ([_0x99783, _0x4e4a38]) =>
          _0x99783 - _0x332750 / 0x2 <= 0x0 ||
          _0x99783 + _0x332750 / 0x2 >= _0x4fb581 ||
          _0x4e4a38 - _0x121b58 / 0x2 <= 0x0 ||
          _0x4e4a38 + _0x121b58 / 0x2 >= _0x1ff364,
      )
    )
      throw Error("完整跑道孔必须留在板内");
    return _0x2a9be2;
  }
  let _0x559e1f = _0x16312b["smallHoleDiameter"] !== void 0x0,
    _0x4ac44c = _0x559e1f ? _0x1f8664("smallHoleDiameter", 0.5, 0xc8) : void 0x0;
  if (_0x16312b["layout"] !== void 0x0 && (!_0x559e1f || _0x16312b["layout"] !== "centered"))
    throw Error("洞洞板孔阵布局无效");
  let _0x3e055b = _0x559e1f && (_0x16312b["version"] !== 0x2 || _0x16312b["layout"] === "centered");
  if (_0x559e1f && _0x4ac44c >= _0x332750) throw Error("小孔直径必须小于大孔直径");
  let _0x5dd77d = _0x559e1f ? (_0x332750 + _0x4ac44c) / 0x2 : _0x332750;
  if (_0x4c1500 <= _0x5dd77d || _0xeecf4 <= _0x5dd77d)
    throw Error("孔中心距必须大于相邻孔半径之和，保留正的孔间余料");
  if (_0x1777cf <= _0x332750 / 0x2 || _0x5866fa <= _0x332750 / 0x2)
    throw Error("板边到首孔中心必须大于孔半径");
  if (0x2 * _0x1777cf > _0x4fb581 || 0x2 * _0x5866fa > _0x1ff364)
    throw Error("首孔边距超过板尺寸，孔阵无法排入");
  let _0x4aa318 = (_0x591fdb, _0x186732, _0x14133a) => {
      let _0x33055e = Math["floor"]((_0x591fdb - 0x2 * _0x186732) / _0x14133a + 1e-9) + 0x1,
        _0x3b14af = _0x3e055b && _0x33055e % 0x2 === 0x0 ? _0x33055e - 0x1 : _0x33055e;
      return [_0x3b14af, _0x3e055b ? (_0x591fdb - (_0x3b14af - 0x1) * _0x14133a) / 0x2 : _0x186732];
    },
    [_0x2eeab0, _0x478731] = _0x4aa318(_0x4fb581, _0x1777cf, _0x4c1500),
    [_0x3931bc, _0x3c3dee] = _0x4aa318(_0x1ff364, _0x5866fa, _0xeecf4);
  if (_0x2eeab0 * _0x3931bc > W)
    throw Error(
      "当前孔阵\x20" +
        _0x2eeab0 * _0x3931bc +
        "\x20孔超过\x20" +
        W +
        "\x20孔的单板建模上限，请增大孔距或拆分板件",
    );
  let _0x2ac09e = [];
  for (let _0x58fcd6 = 0x0; _0x58fcd6 < _0x3931bc; _0x58fcd6++)
    for (let _0x1b7ca8 = 0x0; _0x1b7ca8 < _0x2eeab0; _0x1b7ca8++)
      _0x2ac09e["push"]([_0x478731 + _0x1b7ca8 * _0x4c1500, _0x3c3dee + _0x58fcd6 * _0xeecf4]);
  let _0x5879fc = pt(_0x16312b["extraHoles"], _0x4fb581, _0x1ff364),
    _0x44674a = {
      version: _0x559e1f ? 0x2 : 0x1,
      ...(_0x3e055b ? { layout: "centered" } : {}),
      material: _0x37acce,
      width: _0x4fb581,
      height: _0x1ff364,
      thickness: _0xd8b2b0,
      holeDiameter: _0x332750,
      ...(_0x559e1f ? { smallHoleDiameter: _0x4ac44c } : {}),
      pitchX: _0x4c1500,
      pitchY: _0xeecf4,
      marginX: _0x1777cf,
      marginY: _0x5866fa,
      holeMode: _0x44fbd2,
      holeDepth: _0x306e89,
      countX: _0x2eeab0,
      countY: _0x3931bc,
      centers: _0x2ac09e,
      ...(_0x5879fc ? { extraHoles: _0x5879fc } : {}),
    };
  if (
    ct(_0x44674a)["some"](
      ({ center: [_0x169973, _0x15ea1e], diameter: _0x5d059c }) =>
        _0x169973 - _0x5d059c / 0x2 <= 0x0 ||
        _0x169973 + _0x5d059c / 0x2 >= _0x4fb581 ||
        _0x15ea1e - _0x5d059c / 0x2 <= 0x0 ||
        _0x15ea1e + _0x5d059c / 0x2 >= _0x1ff364,
    )
  )
    throw Error("完整圆孔必须留在板内");
  return _0x44674a;
}
function Bt(_0x2a57d0) {
  let _0x416830;
  try {
    _0x416830 = ot(_0x2a57d0);
  } catch (_0x3d3c13) {
    throw Error("洞洞板规格无效：" + _0x3d3c13["message"]);
  }
  let {
    centers: _0x137d8c,
    extraHoles: _0x5b7cee,
    excludeCols: _0x405209,
    excludeRows: _0x4abc15,
    ..._0x1ce69b
  } = _0x416830;
  if (
    Object["entries"](_0x1ce69b)["some"](([_0xf17015, _0x116819]) =>
      _0xf17015 === "holeDepth"
        ? !Number["isFinite"](_0x2a57d0[_0xf17015]) ||
          Math["abs"](_0x2a57d0[_0xf17015] - _0x116819) > 0.000001
        : _0x2a57d0[_0xf17015] !== _0x116819,
    ) ||
    (_0x405209 &&
      JSON["stringify"](lt(_0x2a57d0["excludeCols"])) !== JSON["stringify"](_0x405209)) ||
    (_0x4abc15 &&
      JSON["stringify"](lt(_0x2a57d0["excludeRows"])) !== JSON["stringify"](_0x4abc15)) ||
    !Array["isArray"](_0x2a57d0["centers"]) ||
    _0x2a57d0["centers"]["length"] !== _0x137d8c["length"] ||
    _0x137d8c["some"](([_0x32765d, _0x94c38], _0xb32497) => {
      let _0x1cc8ef = _0x2a57d0["centers"][_0xb32497];
      return (
        !Array["isArray"](_0x1cc8ef) ||
        _0x1cc8ef["length"] !== 0x2 ||
        !_0x1cc8ef["every"](Number["isFinite"]) ||
        Math["abs"](_0x1cc8ef[0x0] - _0x32765d) > 0.000001 ||
        Math["abs"](_0x1cc8ef[0x1] - _0x94c38) > 0.000001
      );
    })
  )
    throw Error("洞洞板规格或孔位阵列无效");
  return _0x416830;
}
var Ct;
async function Tt() {
  return (
    (Ct ??= (async () => {
      let _0x50c7f4 = (await import("manifold-3d"))["default"],
        _0x1c3b50 = await _0x50c7f4(
          typeof window > "u"
            ? void 0x0
            : { locateFile: () => "/vendor/manifold-3d/manifold.wasm" },
        );
      return (_0x1c3b50["setup"](), _0x1c3b50);
    })()),
    Ct
  );
}
function jt(_0x35593f, _0x33039e, _0x1776b9, _0x3f576e, _0x49c814 = 0xc) {
  let _0xbea3d0 = _0x1776b9 / 0x2,
    _0x448527 = (_0x3f576e - _0x1776b9) / 0x2,
    _0x19896a = [];
  for (let _0x2acd18 = 0x0; _0x2acd18 <= _0x49c814; _0x2acd18++) {
    let _0x3f10c7 = (Math["PI"] * _0x2acd18) / _0x49c814;
    _0x19896a["push"]([
      _0x35593f + _0xbea3d0 * Math["cos"](_0x3f10c7),
      _0x33039e + _0x448527 + _0xbea3d0 * Math["sin"](_0x3f10c7),
    ]);
  }
  for (let _0x2c3ad6 = 0x0; _0x2c3ad6 <= _0x49c814; _0x2c3ad6++) {
    let _0x2a3344 = Math["PI"] + (Math["PI"] * _0x2c3ad6) / _0x49c814;
    _0x19896a["push"]([
      _0x35593f + _0xbea3d0 * Math["cos"](_0x2a3344),
      _0x33039e - _0x448527 + _0xbea3d0 * Math["sin"](_0x2a3344),
    ]);
  }
  return _0x19896a;
}
async function de(_0x289475) {
  let _0x52a075 = ot(_0x289475),
    _0xa5c619 = await Tt(),
    { Manifold: _0x5df181 } = _0xa5c619,
    _0x348b86 = [];
  try {
    let _0x2f58fc = _0x5df181["cube"](
      [_0x52a075["width"], _0x52a075["height"], _0x52a075["thickness"]],
      !0x1,
    );
    _0x348b86["push"](_0x2f58fc);
    let _0x52eee5 = Math["min"](0.05, _0x52a075["thickness"] * 0.05),
      _0x170d20 =
        _0x52a075["holeMode"] === "through"
          ? _0x52a075["thickness"] + 0x2 * _0x52eee5
          : _0x52a075["holeDepth"] + _0x52eee5,
      _0x436aff =
        _0x52a075["holeMode"] === "through"
          ? -_0x52eee5
          : _0x52a075["thickness"] - _0x52a075["holeDepth"],
      _0x173342;
    if (_0x52a075["holeShape"] === "slot") {
      let _0x4dbfed = ct(_0x52a075),
        _0x3b7083 = _0x4dbfed["filter"]((_0x2dd32d) => _0x2dd32d["shape"] === "slot")["map"](
          ({ center: [_0x502b52, _0x124991], diameter: _0xd5fcc7, slotLength: _0x79d55c }) =>
            jt(_0x502b52, _0x124991, _0xd5fcc7, _0x79d55c),
        ),
        _0x3e5b0e = _0x5df181["extrude"](_0x3b7083, _0x170d20),
        _0x295877 = _0x3e5b0e["translate"](0x0, 0x0, _0x436aff);
      (_0x3e5b0e["delete"](), _0x348b86["push"](_0x295877));
      let _0x558f38 = _0x4dbfed["filter"]((_0x247a48) => _0x247a48["extra"])["map"](
        ({ center: [_0x405ed1, _0xaf906d], diameter: _0x538bb1 }) => {
          let _0x56f7b1 = _0x5df181["cylinder"](
              _0x52a075["thickness"] + 0x2 * _0x52eee5,
              _0x538bb1 / 0x2,
              _0x538bb1 / 0x2,
              0x30,
            ),
            _0x4187fb = _0x56f7b1["translate"](_0x405ed1, _0xaf906d, -_0x52eee5);
          return (_0x56f7b1["delete"](), _0x348b86["push"](_0x4187fb), _0x4187fb);
        },
      );
      ((_0x173342 = _0x558f38["length"]
        ? _0x5df181["compose"]([_0x295877, ..._0x558f38])
        : _0x295877),
        _0x558f38["length"] && _0x348b86["push"](_0x173342));
    } else {
      let _0xfff09b = ct(_0x52a075)["map"](
        ({ center: [_0x113053, _0x35e5da], diameter: _0x3e4c2b, extra: _0x54eea2 }) => {
          let _0x3ed46b = _0x54eea2 ? _0x52a075["thickness"] + 0x2 * _0x52eee5 : _0x170d20,
            _0x542ad7 = _0x54eea2 ? -_0x52eee5 : _0x436aff,
            _0x38d71b = _0x5df181["cylinder"](_0x3ed46b, _0x3e4c2b / 0x2, _0x3e4c2b / 0x2, 0x30),
            _0xe54e93 = _0x38d71b["translate"](_0x113053, _0x35e5da, _0x542ad7);
          return (_0x38d71b["delete"](), _0x348b86["push"](_0xe54e93), _0xe54e93);
        },
      );
      ((_0x173342 = _0x5df181["compose"](_0xfff09b)), _0x348b86["push"](_0x173342));
    }
    let _0x5c0204 = _0x2f58fc["subtract"](_0x173342);
    if (
      (_0x348b86["push"](_0x5c0204),
      _0x5c0204["status"]() !== "NoError" ||
        _0x5c0204["volume"]() <= 0x0 ||
        _0x5c0204["volume"]() >= _0x2f58fc["volume"]())
    )
      throw Error("洞洞板孔阵差集失败");
    let _0x104483 = _0x5c0204["getMesh"](),
      _0x3da4cc = Array["from"](
        _0x104483["vertProperties"]["filter"](
          (_0x19b66f, _0x38a716) => _0x38a716 % _0x104483["numProp"] < 0x3,
        ),
      ),
      _0x5d2841 = Array["from"](_0x104483["triVerts"]);
    if (
      !_0x5d2841["length"] ||
      _0x3da4cc["length"] / 0x3 > 0x1e8480 ||
      _0x5d2841["length"] / 0x3 > 0x3d0900
    )
      throw Error("洞洞板网格过大，请减少孔数");
    let _0x420853 = {
        min: [0x0, 0x0, 0x0],
        max: [_0x52a075["width"], _0x52a075["height"], _0x52a075["thickness"]],
        size: [_0x52a075["width"], _0x52a075["height"], _0x52a075["thickness"]],
      },
      _0x1f5e94 = {
        format: "alu-display-mesh",
        version: 0x1,
        units: "mm",
        axis: "Z",
        baseLength: _0x52a075["thickness"],
        bounds: _0x420853,
        parts: [{ positions: _0x3da4cc, indices: _0x5d2841 }],
      },
      _0x13aea7 = await crypto["subtle"]["digest"](
        "SHA-256",
        new TextEncoder()["encode"](JSON["stringify"](_0x52a075)),
      ),
      _0x34daf1 = [...new Uint8Array(_0x13aea7)]
        ["map"]((_0x3993ff) => _0x3993ff["toString"](0x10)["padStart"](0x2, "0"))
        ["join"]("");
    return {
      id: crypto["randomUUID"](),
      name:
        V[_0x52a075["material"]]["label"] +
        "洞洞板\x20" +
        _0x52a075["width"] +
        "×" +
        _0x52a075["height"] +
        "×" +
        _0x52a075["thickness"],
      sku: "PEGBOARD-" + _0x52a075["material"]["toUpperCase"](),
      kind: "board",
      reusable: !0x0,
      bounds: _0x420853,
      meshData: _0x1f5e94,
      meshHash: _0x34daf1,
      pegboard: _0x52a075,
      color: V[_0x52a075["material"]]["color"],
    };
  } finally {
    for (let _0x157d48 of _0x348b86) _0x157d48["delete"]();
  }
}
function fe(_0x4e36e2) {
  return V[_0x4e36e2]?.["color"] || V["metal"]["color"];
}
function me(_0x508403) {
  return V[_0x508403]?.["label"] || V["metal"]["label"];
}
var U = Math["PI"] * 0x2,
  C = (_0x37d85c, _0x2dfc71) => [_0x37d85c[0x0] - _0x2dfc71[0x0], _0x37d85c[0x1] - _0x2dfc71[0x1]],
  z = (_0x4fb66b, _0x1a17fd) => _0x4fb66b[0x0] * _0x1a17fd[0x1] - _0x4fb66b[0x1] * _0x1a17fd[0x0],
  j = (_0x14931b, _0x222c0f) => _0x14931b[0x0] * _0x222c0f[0x0] + _0x14931b[0x1] * _0x222c0f[0x1],
  L = (_0x15d368) => Math["hypot"](..._0x15d368),
  Mt = (_0x2e7c7c) => ((_0x2e7c7c % U) + U) % U,
  B = (_0x22a10f) => {
    if (
      !Array["isArray"](_0x22a10f) ||
      _0x22a10f["length"] !== 0x2 ||
      _0x22a10f["some"]((_0x25ab09) => !Number["isFinite"](_0x25ab09))
    )
      throw Error("二维点无效");
    return _0x22a10f;
  },
  O = (_0x5a2819) =>
    _0x5a2819["reduce"](
      (_0x17f220, _0x4c1396, _0x31f487) =>
        _0x17f220 + z(_0x4c1396, _0x5a2819[(_0x31f487 + 0x1) % _0x5a2819["length"]]),
      0x0,
    ) / 0x2;
function ge(_0x5bc2a0, _0x338778) {
  let [_0x141d5d, _0x1959e4, _0x210f41, _0x48db63] = _0x338778,
    _0x193b73 = [
      {
        inside: (_0x170ec6) => _0x170ec6[0x0] >= _0x141d5d,
        intersection: (_0x4a9660, _0x43da1c) => [
          _0x141d5d,
          _0x4a9660[0x1] +
            ((_0x43da1c[0x1] - _0x4a9660[0x1]) * (_0x141d5d - _0x4a9660[0x0])) /
              (_0x43da1c[0x0] - _0x4a9660[0x0]),
        ],
      },
      {
        inside: (_0x16fa26) => _0x16fa26[0x0] <= _0x141d5d + _0x210f41,
        intersection: (_0x37aa14, _0x2c49d5) => [
          _0x141d5d + _0x210f41,
          _0x37aa14[0x1] +
            ((_0x2c49d5[0x1] - _0x37aa14[0x1]) * (_0x141d5d + _0x210f41 - _0x37aa14[0x0])) /
              (_0x2c49d5[0x0] - _0x37aa14[0x0]),
        ],
      },
      {
        inside: (_0x122912) => _0x122912[0x1] >= _0x1959e4,
        intersection: (_0x3a1f50, _0x1e49f6) => [
          _0x3a1f50[0x0] +
            ((_0x1e49f6[0x0] - _0x3a1f50[0x0]) * (_0x1959e4 - _0x3a1f50[0x1])) /
              (_0x1e49f6[0x1] - _0x3a1f50[0x1]),
          _0x1959e4,
        ],
      },
      {
        inside: (_0x16890f) => _0x16890f[0x1] <= _0x1959e4 + _0x48db63,
        intersection: (_0x137097, _0x40148c) => [
          _0x137097[0x0] +
            ((_0x40148c[0x0] - _0x137097[0x0]) * (_0x1959e4 + _0x48db63 - _0x137097[0x1])) /
              (_0x40148c[0x1] - _0x137097[0x1]),
          _0x1959e4 + _0x48db63,
        ],
      },
    ],
    _0x48704e = (_0x36db24) => {
      let _0x3c6a77 = _0x36db24;
      for (let _0x23ef8e of _0x193b73) {
        if (!_0x3c6a77["length"]) break;
        let _0x4e9226 = [];
        for (let _0x6c2e7d = 0x0; _0x6c2e7d < _0x3c6a77["length"]; _0x6c2e7d++) {
          let _0x20cd92 = _0x3c6a77[_0x6c2e7d],
            _0x2905ec = _0x3c6a77[(_0x6c2e7d + 0x1) % _0x3c6a77["length"]],
            _0x4d2348 = _0x23ef8e["inside"](_0x20cd92),
            _0x13db61 = _0x23ef8e["inside"](_0x2905ec);
          (_0x4d2348 && _0x4e9226["push"](_0x20cd92),
            _0x4d2348 !== _0x13db61 &&
              _0x4e9226["push"](_0x23ef8e["intersection"](_0x20cd92, _0x2905ec)));
        }
        _0x3c6a77 = _0x4e9226;
      }
      return _0x3c6a77["length"] >= 0x3 ? Math["abs"](O(_0x3c6a77)) : 0x0;
    };
  return (
    _0x48704e(_0x5bc2a0["polygon"]) -
    (_0x5bc2a0["holes"] || [])["reduce"](
      (_0x2c2b09, _0x5191e4) => _0x2c2b09 + _0x48704e(_0x5191e4),
      0x0,
    )
  );
}
function Lt(_0x68f9a3, _0x230403, _0x1ba530) {
  let _0x2c1442 = C(_0x1ba530, _0x230403),
    _0x10f3c8 = C(_0x68f9a3, _0x230403);
  return (
    Math["abs"](z(_0x2c1442, _0x10f3c8)) < 1e-7 &&
    j(_0x10f3c8, _0x2c1442) >= -1e-7 &&
    j(_0x10f3c8, _0x2c1442) <= j(_0x2c1442, _0x2c1442) + 1e-7
  );
}
function Nt(_0x1ab244, _0x191a8b, _0xb6946, _0x2833db) {
  return Math["max"](
    Math["min"](_0x1ab244[0x0], _0x191a8b[0x0]),
    Math["min"](_0xb6946[0x0], _0x2833db[0x0]),
  ) >
    Math["min"](
      Math["max"](_0x1ab244[0x0], _0x191a8b[0x0]),
      Math["max"](_0xb6946[0x0], _0x2833db[0x0]),
    ) +
      1e-7 ||
    Math["max"](
      Math["min"](_0x1ab244[0x1], _0x191a8b[0x1]),
      Math["min"](_0xb6946[0x1], _0x2833db[0x1]),
    ) >
      Math["min"](
        Math["max"](_0x1ab244[0x1], _0x191a8b[0x1]),
        Math["max"](_0xb6946[0x1], _0x2833db[0x1]),
      ) +
        1e-7
    ? !0x1
    : z(C(_0x191a8b, _0x1ab244), C(_0xb6946, _0x1ab244)) *
        z(C(_0x191a8b, _0x1ab244), C(_0x2833db, _0x1ab244)) <=
        1e-7 * 1e-7 &&
        z(C(_0x2833db, _0xb6946), C(_0x1ab244, _0xb6946)) *
          z(C(_0x2833db, _0xb6946), C(_0x191a8b, _0xb6946)) <=
          1e-7 * 1e-7;
}
function ut(_0x3f5f68) {
  if (
    !Array["isArray"](_0x3f5f68) ||
    _0x3f5f68["length"] < 0x3 ||
    _0x3f5f68["length"] > 0x200 ||
    _0x3f5f68["some"](
      (_0x43d833) =>
        !Array["isArray"](_0x43d833) ||
        _0x43d833["length"] !== 0x2 ||
        _0x43d833["some"](
          (_0x28c94e) => !Number["isFinite"](_0x28c94e) || Math["abs"](_0x28c94e) > 0xf4240,
        ),
    )
  )
    throw Error("轮廓需要3至512个有效二维点");
  for (let _0x92c293 = 0x0; _0x92c293 < _0x3f5f68["length"]; _0x92c293++)
    for (let _0x5700e9 = _0x92c293 + 0x1; _0x5700e9 < _0x3f5f68["length"]; _0x5700e9++)
      if (L(C(_0x3f5f68[_0x92c293], _0x3f5f68[_0x5700e9])) < 1e-7) throw Error("轮廓包含重复点");
  for (let _0x20c9b3 = 0x0; _0x20c9b3 < _0x3f5f68["length"]; _0x20c9b3++) {
    let _0x3d181a = _0x3f5f68[(_0x20c9b3 + _0x3f5f68["length"] - 0x1) % _0x3f5f68["length"]],
      _0x31c6c6 = _0x3f5f68[_0x20c9b3],
      _0x1e53c1 = _0x3f5f68[(_0x20c9b3 + 0x1) % _0x3f5f68["length"]];
    if (
      Math["abs"](z(C(_0x31c6c6, _0x3d181a), C(_0x1e53c1, _0x31c6c6))) < 1e-7 &&
      j(C(_0x31c6c6, _0x3d181a), C(_0x1e53c1, _0x31c6c6)) < 0x0
    )
      throw Error("轮廓边线重叠");
    for (let _0x3d7bb9 = _0x20c9b3 + 0x2; _0x3d7bb9 < _0x3f5f68["length"]; _0x3d7bb9++)
      if (
        !(_0x20c9b3 === 0x0 && _0x3d7bb9 === _0x3f5f68["length"] - 0x1) &&
        Nt(
          _0x3f5f68[_0x20c9b3],
          _0x3f5f68[(_0x20c9b3 + 0x1) % _0x3f5f68["length"]],
          _0x3f5f68[_0x3d7bb9],
          _0x3f5f68[(_0x3d7bb9 + 0x1) % _0x3f5f68["length"]],
        )
      )
        throw Error("轮廓自交或边线重叠");
  }
  if (Math["abs"](O(_0x3f5f68)) < 1e-7) throw Error("轮廓面积过小");
  return _0x3f5f68;
}
function nt(_0x3ecc13, _0x1e1158) {
  let _0x3ffd5a = !0x1;
  for (
    let _0x42485a = 0x0, _0x565ced = _0x1e1158["length"] - 0x1;
    _0x42485a < _0x1e1158["length"];
    _0x565ced = _0x42485a++
  ) {
    let _0x5a8e0e = _0x1e1158[_0x565ced],
      _0x1c63a2 = _0x1e1158[_0x42485a];
    if (Lt(_0x3ecc13, _0x5a8e0e, _0x1c63a2)) return !0x1;
    _0x5a8e0e[0x1] > _0x3ecc13[0x1] != _0x1c63a2[0x1] > _0x3ecc13[0x1] &&
      _0x3ecc13[0x0] <
        ((_0x1c63a2[0x0] - _0x5a8e0e[0x0]) * (_0x3ecc13[0x1] - _0x5a8e0e[0x1])) /
          (_0x1c63a2[0x1] - _0x5a8e0e[0x1]) +
          _0x5a8e0e[0x0] &&
      (_0x3ffd5a = !_0x3ffd5a);
  }
  return _0x3ffd5a;
}
function vt(_0x4cd336, _0x14e84f) {
  return _0x4cd336["some"]((_0x1ba8f6, _0x298acb) =>
    _0x14e84f["some"]((_0x1ffb86, _0x55e532) =>
      Nt(
        _0x1ba8f6,
        _0x4cd336[(_0x298acb + 0x1) % _0x4cd336["length"]],
        _0x1ffb86,
        _0x14e84f[(_0x55e532 + 0x1) % _0x14e84f["length"]],
      ),
    ),
  );
}
function Z(_0x76a4e0, _0x6534c = []) {
  if ((ut(_0x76a4e0), !Array["isArray"](_0x6534c) || _0x6534c["length"] > 0x40))
    throw Error("孔轮廓无效或超过64个");
  for (let _0x1bfa45 = 0x0; _0x1bfa45 < _0x6534c["length"]; _0x1bfa45++) {
    let _0x197c32 = ut(_0x6534c[_0x1bfa45]);
    if (!_0x197c32["every"]((_0x46412a) => nt(_0x46412a, _0x76a4e0)) || vt(_0x197c32, _0x76a4e0))
      throw Error("孔必须严格位于外轮廓内部");
    for (let _0xe23064 = 0x0; _0xe23064 < _0x1bfa45; _0xe23064++)
      if (
        vt(_0x197c32, _0x6534c[_0xe23064]) ||
        nt(_0x197c32[0x0], _0x6534c[_0xe23064]) ||
        nt(_0x6534c[_0xe23064][0x0], _0x197c32)
      )
        throw Error("孔相交、相切或嵌套");
  }
  return !0x0;
}
function kt(_0x3284e3, _0x389275, _0x319643, _0xd856df, _0x2ae9a9) {
  if (
    !Number["isFinite"](_0x389275) ||
    _0x389275 < 1e-7 ||
    _0x389275 > 0xf4240 ||
    !Number["isFinite"](_0xd856df) ||
    Math["abs"](_0xd856df) < 1e-7 ||
    Math["abs"](_0xd856df) > U + 1e-7 ||
    !Number["isInteger"](_0x2ae9a9) ||
    _0x2ae9a9 < 0x3 ||
    _0x2ae9a9 > 0x100
  )
    throw Error("圆弧半径、角度或分段数无效（3至256段）");
  return {
    center: _0x3284e3,
    radius: _0x389275,
    startAngle: _0x319643,
    sweep: _0xd856df,
    points: Array["from"]({ length: _0x2ae9a9 + 0x1 }, (_0x43bb85, _0xa335b8) => {
      let _0x5e3341 = _0x319643 + (_0xd856df * _0xa335b8) / _0x2ae9a9;
      return [
        _0x3284e3[0x0] + _0x389275 * Math["cos"](_0x5e3341),
        _0x3284e3[0x1] + _0x389275 * Math["sin"](_0x5e3341),
      ];
    }),
  };
}
function Me(_0x27a161, _0x373d02, _0x4a0c21, _0x4c4b6f = null, _0x2c3989 = 0x18) {
  (B(_0x27a161), B(_0x373d02));
  let _0x59dd35 = L(C(_0x373d02, _0x27a161)),
    _0x4b1d25 = Math["atan2"](_0x373d02[0x1] - _0x27a161[0x1], _0x373d02[0x0] - _0x27a161[0x0]),
    _0x56476f =
      _0x4c4b6f === null
        ? Mt(
            Math["atan2"](B(_0x4a0c21)[0x1] - _0x27a161[0x1], _0x4a0c21[0x0] - _0x27a161[0x0]) -
              _0x4b1d25,
          )
        : (_0x4c4b6f * Math["PI"]) / 0xb4;
  return kt(_0x27a161, _0x59dd35, _0x4b1d25, _0x56476f, _0x2c3989);
}
function _t(_0x481582, _0x5ebaaa, _0x353248, _0x1834a7 = 0x18) {
  (B(_0x481582), B(_0x5ebaaa), B(_0x353248));
  let _0x104bf8 = C(_0x5ebaaa, _0x481582),
    _0x3cc218 = C(_0x353248, _0x481582),
    _0x25d7a9 = 0x2 * z(_0x104bf8, _0x3cc218);
  if (
    Math["abs"](_0x25d7a9) < 1e-7 ||
    L(_0x104bf8) < 1e-7 ||
    L(_0x3cc218) < 1e-7 ||
    L(C(_0x353248, _0x5ebaaa)) < 1e-7
  )
    throw Error("圆弧三点不能重合或共线");
  let _0x4d513b =
      (j(_0x104bf8, _0x104bf8) * _0x3cc218[0x1] - j(_0x3cc218, _0x3cc218) * _0x104bf8[0x1]) /
      _0x25d7a9,
    _0x42af9b =
      (_0x104bf8[0x0] * j(_0x3cc218, _0x3cc218) - _0x3cc218[0x0] * j(_0x104bf8, _0x104bf8)) /
      _0x25d7a9,
    _0x3b407e = [_0x481582[0x0] + _0x4d513b, _0x481582[0x1] + _0x42af9b],
    _0x383f3b = Math["atan2"](_0x481582[0x1] - _0x3b407e[0x1], _0x481582[0x0] - _0x3b407e[0x0]),
    _0x3e90b4 = Mt(
      Math["atan2"](_0x5ebaaa[0x1] - _0x3b407e[0x1], _0x5ebaaa[0x0] - _0x3b407e[0x0]) - _0x383f3b,
    ),
    _0x27a255 = Mt(
      Math["atan2"](_0x353248[0x1] - _0x3b407e[0x1], _0x353248[0x0] - _0x3b407e[0x0]) - _0x383f3b,
    ),
    _0x44529c = _0x3e90b4 < _0x27a255 ? _0x27a255 : _0x27a255 - U,
    _0x5c0db8 = kt(_0x3b407e, L(C(_0x481582, _0x3b407e)), _0x383f3b, _0x44529c, _0x1834a7),
    _0x2414e3 = _0x3e90b4 < _0x27a255 ? _0x3e90b4 : _0x3e90b4 - U,
    _0xef139 = Math["max"](
      0x1,
      Math["min"](_0x1834a7 - 0x1, Math["round"]((_0x1834a7 * _0x2414e3) / _0x44529c)),
    );
  return (
    (_0x5c0db8["points"] = Array["from"]({ length: _0x1834a7 + 0x1 }, (_0xaa672a, _0x4e1904) => {
      let _0x599a50 =
        _0x4e1904 <= _0xef139
          ? (_0x2414e3 * _0x4e1904) / _0xef139
          : _0x2414e3 + ((_0x44529c - _0x2414e3) * (_0x4e1904 - _0xef139)) / (_0x1834a7 - _0xef139);
      return [
        _0x3b407e[0x0] + _0x5c0db8["radius"] * Math["cos"](_0x383f3b + _0x599a50),
        _0x3b407e[0x1] + _0x5c0db8["radius"] * Math["sin"](_0x383f3b + _0x599a50),
      ];
    })),
    (_0x5c0db8["points"][0x0] = _0x481582["slice"]()),
    (_0x5c0db8["points"][_0xef139] = _0x5ebaaa["slice"]()),
    (_0x5c0db8["points"][_0x1834a7] = _0x353248["slice"]()),
    _0x5c0db8
  );
}
function be(_0x57243d, _0x3e01f2, _0x5171ba, _0x46987e = 0x18) {
  (B(_0x57243d), B(_0x3e01f2));
  let _0x40478b = C(_0x3e01f2, _0x57243d),
    _0x4b2a01 = L(_0x40478b);
  if (_0x4b2a01 < 1e-7 || !Number["isFinite"](_0x5171ba) || Math["abs"](_0x5171ba) < 1e-7)
    throw Error("弦长和弧高必须有效且非零");
  let _0x329945 = [
    (_0x57243d[0x0] + _0x3e01f2[0x0]) / 0x2 - (_0x40478b[0x1] * _0x5171ba) / _0x4b2a01,
    (_0x57243d[0x1] + _0x3e01f2[0x1]) / 0x2 + (_0x40478b[0x0] * _0x5171ba) / _0x4b2a01,
  ];
  return _t(_0x57243d, _0x329945, _0x3e01f2, _0x46987e);
}
function we(_0x52001f, _0x4a1ffd, _0x5e4b01 = 0x6, _0x5282dc = 0x0) {
  if (
    (B(_0x52001f),
    !Number["isFinite"](_0x4a1ffd) ||
      _0x4a1ffd <= 1e-7 ||
      _0x4a1ffd > 0xf4240 ||
      !Number["isInteger"](_0x5e4b01) ||
      _0x5e4b01 < 0x3 ||
      _0x5e4b01 > 0x100)
  )
    throw Error("半径须为正数，边数为3至256");
  return Array["from"]({ length: _0x5e4b01 }, (_0x1506ca, _0x56f00d) => [
    _0x52001f[0x0] + _0x4a1ffd * Math["cos"](_0x5282dc + (_0x56f00d * U) / _0x5e4b01),
    _0x52001f[0x1] + _0x4a1ffd * Math["sin"](_0x5282dc + (_0x56f00d * U) / _0x5e4b01),
  ]);
}
function ye(_0x78413d, _0x2be5a6, _0x293360) {
  (B(_0x78413d), B(_0x2be5a6));
  let _0x3f0c8e = C(_0x2be5a6, _0x78413d),
    _0x38f9cb = L(_0x3f0c8e);
  if (_0x38f9cb < 1e-7 || !Number["isFinite"](_0x293360) || Math["abs"](_0x293360) < 1e-7)
    throw Error("矩形边长和宽度必须有效");
  let _0x774203 = [
    (-_0x3f0c8e[0x1] * _0x293360) / _0x38f9cb,
    (_0x3f0c8e[0x0] * _0x293360) / _0x38f9cb,
  ];
  return [
    _0x78413d["slice"](),
    _0x2be5a6["slice"](),
    [_0x2be5a6[0x0] + _0x774203[0x0], _0x2be5a6[0x1] + _0x774203[0x1]],
    [_0x78413d[0x0] + _0x774203[0x0], _0x78413d[0x1] + _0x774203[0x1]],
  ];
}
function qt(_0x752e75, _0x51283b, _0x5ee514) {
  let _0x195156 = C(_0x5ee514, _0x51283b),
    _0x2a3133 = Math["max"](
      0x0,
      Math["min"](0x1, j(C(_0x752e75, _0x51283b), _0x195156) / j(_0x195156, _0x195156)),
    );
  return L(
    C(_0x752e75, [
      _0x51283b[0x0] + _0x195156[0x0] * _0x2a3133,
      _0x51283b[0x1] + _0x195156[0x1] * _0x2a3133,
    ]),
  );
}
function xe(_0x21ef20, _0x123b22) {
  if (
    (ut(_0x21ef20),
    !Number["isFinite"](_0x123b22) ||
      Math["abs"](_0x123b22) < 1e-7 ||
      Math["abs"](_0x123b22) > 0xf4240)
  )
    throw Error("偏移距离必须有效且非零");
  let _0x1b32fb = _0x21ef20["filter"](
      (_0x176854, _0x3c1393) =>
        Math["abs"](
          z(
            C(_0x176854, _0x21ef20[(_0x3c1393 + _0x21ef20["length"] - 0x1) % _0x21ef20["length"]]),
            C(_0x21ef20[(_0x3c1393 + 0x1) % _0x21ef20["length"]], _0x176854),
          ),
        ) > 1e-7,
    ),
    _0xda2b5f = Math["sign"](O(_0x1b32fb)),
    _0x4b951f = _0x1b32fb["map"]((_0x15c28f, _0x29a483) => {
      let _0x171686 = C(_0x1b32fb[(_0x29a483 + 0x1) % _0x1b32fb["length"]], _0x15c28f),
        _0x2fd980 = L(_0x171686);
      return {
        p: [
          _0x15c28f[0x0] - (_0x171686[0x1] / _0x2fd980) * _0x123b22 * _0xda2b5f,
          _0x15c28f[0x1] + (_0x171686[0x0] / _0x2fd980) * _0x123b22 * _0xda2b5f,
        ],
        d: _0x171686,
      };
    }),
    _0x5a133d = _0x4b951f["map"]((_0x26d79f, _0x19a6b5) => {
      let _0x3cf70a = _0x4b951f[(_0x19a6b5 + _0x4b951f["length"] - 0x1) % _0x4b951f["length"]],
        _0x31b221 = z(_0x3cf70a["d"], _0x26d79f["d"]);
      if (Math["abs"](_0x31b221) < 1e-7) throw Error("偏移边平行或轮廓退化");
      let _0x46d7e3 = z(C(_0x26d79f["p"], _0x3cf70a["p"]), _0x26d79f["d"]) / _0x31b221;
      return [
        _0x3cf70a["p"][0x0] + _0x3cf70a["d"][0x0] * _0x46d7e3,
        _0x3cf70a["p"][0x1] + _0x3cf70a["d"][0x1] * _0x46d7e3,
      ];
    });
  if (
    (ut(_0x5a133d),
    Math["sign"](O(_0x5a133d)) !== _0xda2b5f ||
      (_0x123b22 > 0x0 &&
        _0x5a133d["some"](
          (_0x1d812c) =>
            !nt(_0x1d812c, _0x21ef20) ||
            _0x21ef20["some"](
              (_0x7b0a05, _0x5e14f3) =>
                qt(_0x1d812c, _0x7b0a05, _0x21ef20[(_0x5e14f3 + 0x1) % _0x21ef20["length"]]) <
                _0x123b22 - 0.000001,
            ),
        )) ||
      (_0x123b22 < 0x0 && _0x5a133d["some"]((_0x75c19) => nt(_0x75c19, _0x21ef20))))
  )
    throw Error("偏移导致轮廓坍缩、自交或分裂，请减小距离");
  return _0x5a133d;
}
import * as _0x467333 from "three";
var Ut = [
    [0x4c4, 0x988],
    [0x988, 0x4c4],
  ],
  dt = (_0x4eda48) => Math["round"](_0x4eda48 * 0x186a0) / 0x186a0,
  Kt,
  bt = () =>
    (Kt ??= (async () => {
      let _0x3e61a4 = (await import("manifold-3d"))["default"],
        _0x462c95 = await _0x3e61a4(
          typeof window > "u"
            ? void 0x0
            : { locateFile: () => "/vendor/manifold-3d/manifold.wasm" },
        );
      return (_0x462c95["setup"](), _0x462c95);
    })()),
  wt = () => bt(),
  At = (_0x453412, _0x314266) => Math["max"](0x1, Math["ceil"]((_0x453412 - 0.00001) / _0x314266)),
  Vt = () => ({ version: 0x1, enabled: !0x0, counts: [0x1, 0x1, 0x1, 0x1] }),
  Ie = (_0x503a0c, _0x6f741e = _0x503a0c) =>
    _0x503a0c["boardSegment"]?.["key"] || _0x6f741e["boardSurface"]?.["segmentKey"] || "whole";
function Jt(_0x55c408, _0x1a498c) {
  if (
    !Number["isFinite"](_0x55c408) ||
    !Number["isFinite"](_0x1a498c) ||
    _0x55c408 <= 0x0 ||
    _0x1a498c <= 0x0
  )
    throw Error("板材外包尺寸无效");
  let _0x564537 = Ut["map"](([_0x4d7aa0, _0x5a8950]) => ({
    width: _0x4d7aa0,
    height: _0x5a8950,
    columns: At(_0x55c408, _0x4d7aa0),
    rows: At(_0x1a498c, _0x5a8950),
  }))["sort"](
    (_0x2b37c6, _0x273a6f) =>
      _0x2b37c6["columns"] * _0x2b37c6["rows"] - _0x273a6f["columns"] * _0x273a6f["rows"],
  )[0x0];
  if (_0x564537["columns"] * _0x564537["rows"] > 0xc8)
    throw Error("板面超出\x20200\x20块上限，请分成多个设计板面");
  return {
    ..._0x564537,
    capacity: [_0x564537["width"], _0x564537["height"]],
    count: _0x564537["columns"] * _0x564537["rows"],
  };
}
function Ce(_0x44ca6e) {
  let _0x40e703 = _0x44ca6e["boardSurface"]?.["sourceDesign"];
  return _0x40e703
    ? {
        ..._0x44ca6e,
        position: [..._0x40e703["position"]],
        quaternion: [..._0x40e703["quaternion"]],
        polygon: structuredClone(_0x40e703["polygon"]),
        holes: structuredClone(_0x40e703["holes"]),
      }
    : _0x44ca6e;
}
var Wt = (_0x44955f, _0xc50291 = []) =>
    Math["abs"](O(_0x44955f)) -
    _0xc50291["reduce"]((_0x4f0940, _0x365869) => _0x4f0940 + Math["abs"](O(_0x365869)), 0x0),
  Xt = (_0x5d655b, _0x2b619f, _0x15ce3f) =>
    _0x5d655b["map"](([_0x5c7d0f, _0x28c4f0]) => [
      dt(_0x5c7d0f - _0x2b619f),
      dt(_0x28c4f0 - _0x15ce3f),
    ]);
async function Zt(_0x56d53c, _0x211a41) {
  Z(_0x211a41, []);
  let { CrossSection: _0x54ca8c } = await bt(),
    _0x89025c = [],
    _0x1758c2 = (_0x3e71b1) => (_0x89025c["push"](_0x3e71b1), _0x3e71b1);
  try {
    let _0x26d32a = _0x1758c2(new _0x54ca8c([_0x56d53c["polygon"]], "EvenOdd"));
    _0x56d53c["holes"]?.["length"] &&
      (_0x26d32a = _0x1758c2(
        _0x26d32a["subtract"](_0x1758c2(new _0x54ca8c(_0x56d53c["holes"], "EvenOdd"))),
      ));
    let _0x5d25a0 = _0x26d32a["area"](),
      _0x2df787 = _0x1758c2(
        _0x26d32a["subtract"](_0x1758c2(new _0x54ca8c([_0x211a41], "EvenOdd"))),
      );
    if (_0x2df787["isEmpty"]() || _0x2df787["area"]() < 0.000001) throw Error("切口会删除整块板");
    if (_0x5d25a0 - _0x2df787["area"]() < 0.000001) throw Error("切口未进入板材");
    let _0x565e89 = _0x2df787["decompose"]();
    for (let _0x411a0e of _0x565e89) _0x1758c2(_0x411a0e);
    if (_0x565e89["length"] !== 0x1) throw Error("切口会把板材分成多块，请缩小或移动轮廓");
    let _0x184833 = _0x565e89[0x0]["toPolygons"](),
      _0x5182b8 = _0x184833["find"]((_0x218a50) => O(_0x218a50) > 0x0)?.["map"]((_0xb5c82b) =>
        _0xb5c82b["map"](dt),
      ),
      _0x44dde0 = _0x184833["filter"]((_0x3a9e19) => O(_0x3a9e19) < 0x0)["map"]((_0x30b9e0) =>
        _0x30b9e0["map"]((_0x58112b) => _0x58112b["map"](dt)),
      );
    if (!_0x5182b8) throw Error("切口外轮廓无效");
    return (Z(_0x5182b8, _0x44dde0), { ..._0x56d53c, polygon: _0x5182b8, holes: _0x44dde0 });
  } finally {
    for (let _0x516e6b of _0x89025c) _0x516e6b["delete"]();
  }
}
async function ve(_0x158ecd, { previous: _0x3cb3ed = [] } = {}) {
  if (_0x158ecd["type"] !== "face" || !_0x158ecd["boardSurface"]) throw Error("缺少完整板材面设计");
  if (_0x158ecd["boardSurface"]["userCutouts"]?.["length"]) {
    _0x158ecd = structuredClone(_0x158ecd);
    for (let _0x482ca2 of _0x158ecd["boardSurface"]["userCutouts"])
      _0x158ecd = await Zt(_0x158ecd, _0x482ca2);
    _0x158ecd["boardSurface"]["editedOutline"] = {
      polygon: structuredClone(_0x158ecd["polygon"]),
      holes: structuredClone(_0x158ecd["holes"] || []),
    };
  }
  let { width: _0x59ed69, height: _0x390ebc } = _0x158ecd["boardSurface"],
    _0x53f156 = Jt(_0x59ed69, _0x390ebc),
    _0x2d2e7d = _0x158ecd["boardSurface"]["pieceFasteners"],
    _0x155df5 =
      _0x158ecd["boardSurface"]["autoFasteners"] || Object["values"](_0x2d2e7d || {})[0x0] || Vt(),
    _0x26e989 = (_0x5a588a) => structuredClone(_0x2d2e7d?.[_0x5a588a] || _0x155df5);
  if (_0x53f156["count"] === 0x1) {
    let _0x5c618e = structuredClone(_0x158ecd);
    delete _0x5c618e["boardSegment"];
    for (let _0x43fcba of [
      "designId",
      "segmentIndex",
      "segmentCount",
      "segmentKey",
      "segmentRect",
      "sourceDesign",
      "sheet",
      "autoFasteners",
    ])
      delete _0x5c618e["boardSurface"][_0x43fcba];
    return (
      (_0x5c618e["boardSurface"]["pieceFasteners"] = { whole: _0x26e989("whole") }),
      _0x5c618e["pegboard"] &&
        ((_0x5c618e["pegboard"] = ot({
          ..._0x5c618e["pegboard"],
          width: _0x59ed69,
          height: _0x390ebc,
          thickness: Math["abs"](_0x5c618e["depth"]),
        })),
        gt(_0x5c618e)),
      { faces: [_0x5c618e], grid: { ..._0x53f156, actualCount: 0x1 }, full: _0x158ecd }
    );
  }
  let { CrossSection: _0x102ece } = await bt(),
    _0x5054e9 = [],
    _0x431b51 = (_0x3ba3b3) => (_0x5054e9["push"](_0x3ba3b3), _0x3ba3b3);
  try {
    let _0x2a8ea3 = _0x431b51(new _0x102ece([_0x158ecd["polygon"]], "EvenOdd"));
    if (_0x158ecd["holes"]?.["length"]) {
      let _0x330044 = _0x431b51(new _0x102ece(_0x158ecd["holes"], "EvenOdd"));
      _0x2a8ea3 = _0x431b51(_0x2a8ea3["subtract"](_0x330044));
    }
    let _0x451ea5 = _0x2a8ea3["area"](),
      _0x23d949 = [];
    for (let _0x1efff0 = 0x0; _0x1efff0 < _0x53f156["rows"]; _0x1efff0++)
      for (let _0x4cdc74 = 0x0; _0x4cdc74 < _0x53f156["columns"]; _0x4cdc74++) {
        let _0xf75a6b = _0x4cdc74 * _0x53f156["width"],
          _0x5cb8eb = _0x1efff0 * _0x53f156["height"],
          _0x593595 = Math["min"](_0x53f156["width"], _0x59ed69 - _0xf75a6b),
          _0x18e658 = Math["min"](_0x53f156["height"], _0x390ebc - _0x5cb8eb),
          _0x224798 = _0x431b51(_0x102ece["square"]([_0x593595, _0x18e658])),
          _0x549cf2 = _0x431b51(_0x224798["translate"](_0xf75a6b, _0x5cb8eb)),
          _0x404a2d = _0x431b51(_0x2a8ea3["intersect"](_0x549cf2));
        if (_0x404a2d["isEmpty"]() || _0x404a2d["area"]() < 0.000001) continue;
        let _0x54e03c = _0x404a2d["decompose"]();
        for (let _0x104d32 = 0x0; _0x104d32 < _0x54e03c["length"]; _0x104d32++) {
          let _0x43099a = _0x431b51(_0x54e03c[_0x104d32]);
          if (_0x43099a["area"]() < 0.000001) continue;
          let _0x469fa2 = _0x43099a["toPolygons"](),
            _0x4c3e88 = _0x469fa2["find"]((_0x350ccb) => O(_0x350ccb) > 0x0),
            _0x430bf4 = _0x469fa2["filter"]((_0x12025e) => O(_0x12025e) < 0x0);
          if (!_0x4c3e88) throw Error("板材分块外轮廓无效");
          let _0x3dea18 = Xt(_0x4c3e88, _0xf75a6b, _0x5cb8eb),
            _0x22554a = _0x430bf4["map"]((_0x3b8218) => Xt(_0x3b8218, _0xf75a6b, _0x5cb8eb));
          (Z(_0x3dea18, _0x22554a),
            _0x23d949["push"]({
              key:
                _0x53f156["width"] +
                "x" +
                _0x53f156["height"] +
                ":" +
                _0x4cdc74 +
                ":" +
                _0x1efff0 +
                ":" +
                _0x104d32,
              rect: [_0xf75a6b, _0x5cb8eb, _0x593595, _0x18e658],
              polygon: _0x3dea18,
              holes: _0x22554a,
              area: Wt(_0x3dea18, _0x22554a),
            }));
        }
      }
    if (
      !_0x23d949["length"] ||
      _0x23d949["length"] > 0xc8 ||
      Math["abs"](
        _0x23d949["reduce"]((_0x3d74cd, _0x267c90) => _0x3d74cd + _0x267c90["area"], 0x0) -
          _0x451ea5,
      ) > 0.2
    )
      throw Error("板材分块面积不守恒，请调整板材轮廓");
    let _0x518f57 = new Map(
        _0x3cb3ed["filter"](
          (_0x2c4701) => _0x2c4701["boardSegment"]?.["designId"] === _0x158ecd["id"],
        )["map"]((_0x32b461) => [_0x32b461["boardSegment"]["key"], _0x32b461]),
      ),
      _0x586c0b = new _0x467333["Quaternion"](..._0x158ecd["quaternion"]),
      _0x30b170 = new _0x467333["Vector3"](..._0x158ecd["position"]),
      _0x5ea830 = Object["fromEntries"](
        _0x23d949["map"]((_0x4ed247) => [_0x4ed247["key"], _0x26e989(_0x4ed247["key"])]),
      ),
      _0x3afada = _0x23d949["map"]((_0x3eacbc, _0x532d46) => {
        let _0x2d0e3e = _0x532d46 ? _0x518f57["get"](_0x3eacbc["key"]) : null,
          _0x3f8ba6 = new _0x467333["Vector3"](_0x3eacbc["rect"][0x0], _0x3eacbc["rect"][0x1], 0x0)[
            "applyQuaternion"
          ](_0x586c0b),
          _0x4f54b = {
            ...structuredClone(_0x158ecd),
            id: _0x532d46 ? _0x2d0e3e?.["id"] || crypto["randomUUID"]() : _0x158ecd["id"],
            name: _0x532d46
              ? _0x158ecd["name"] + "\x20·\x20第\x20" + (_0x532d46 + 0x1) + "\x20块"
              : _0x158ecd["name"],
            position: _0x30b170["clone"]()["add"](_0x3f8ba6)["toArray"](),
            quaternion: [..._0x158ecd["quaternion"]],
            polygon: _0x3eacbc["polygon"],
            holes: _0x3eacbc["holes"],
            depth: _0x158ecd["depth"],
          };
        return (
          _0x532d46
            ? (delete _0x4f54b["boardSurface"],
              (_0x4f54b["boardSegment"] = {
                version: 0x1,
                designId: _0x158ecd["id"],
                masterBoardId: _0x158ecd["id"],
                segmentIndex: _0x532d46,
                key: _0x3eacbc["key"],
                rect: _0x3eacbc["rect"],
              }))
            : (delete _0x4f54b["boardSegment"],
              (_0x4f54b["boardSurface"] = {
                ...structuredClone(_0x158ecd["boardSurface"]),
                designId: _0x158ecd["id"],
                segmentIndex: 0x0,
                segmentCount: _0x23d949["length"],
                segmentKey: _0x3eacbc["key"],
                segmentRect: _0x3eacbc["rect"],
                sourceDesign: {
                  polygon: structuredClone(_0x158ecd["polygon"]),
                  holes: structuredClone(_0x158ecd["holes"] || []),
                  position: [..._0x158ecd["position"]],
                  quaternion: [..._0x158ecd["quaternion"]],
                },
                sheet: {
                  version: 0x1,
                  capacity: _0x53f156["capacity"],
                  columns: _0x53f156["columns"],
                  rows: _0x53f156["rows"],
                },
                pieceFasteners: _0x5ea830,
              }),
              delete _0x4f54b["boardSurface"]["autoFasteners"]),
          _0x4f54b
        );
      });
    for (let _0x48a722 of _0x3afada) {
      let _0x3d7b06 = _0x3cb3ed["find"]((_0x6d4ef) =>
        _0x48a722["boardSegment"]
          ? _0x6d4ef["boardSegment"]?.["key"] === _0x48a722["boardSegment"]["key"]
          : _0x6d4ef["id"] === _0x48a722["id"],
      );
      if (
        (_0x48a722["boardSegment"] &&
          _0x3d7b06 &&
          (_0x3d7b06["materialId"] && (_0x48a722["materialId"] = _0x3d7b06["materialId"]),
          _0x3d7b06["surfaceMaterials"] &&
            (_0x48a722["surfaceMaterials"] = structuredClone(_0x3d7b06["surfaceMaterials"])),
          _0x3d7b06["partMaterials"] &&
            (_0x48a722["partMaterials"] = structuredClone(_0x3d7b06["partMaterials"]))),
        _0x3d7b06?.["pegboard"])
      ) {
        let _0x24e67e = _0x48a722["polygon"]["map"]((_0x4e132c) => _0x4e132c[0x0]),
          _0x37db63 = _0x48a722["polygon"]["map"]((_0x16e27f) => _0x16e27f[0x1]);
        ((_0x48a722["pegboard"] = ot({
          ..._0x3d7b06["pegboard"],
          width: Math["max"](..._0x24e67e) - Math["min"](..._0x24e67e),
          height: Math["max"](..._0x37db63) - Math["min"](..._0x37db63),
          thickness: Math["abs"](_0x48a722["depth"]),
        })),
          gt(_0x48a722));
      } else delete _0x48a722["pegboard"];
    }
    return {
      faces: _0x3afada,
      grid: { ..._0x53f156, actualCount: _0x3afada["length"] },
      full: _0x158ecd,
    };
  } finally {
    for (let _0x4b7ad5 of _0x5054e9) _0x4b7ad5["delete"]();
  }
}
var Gt = Object["freeze"]({
    circle: { label: "圆孔", short: "圆" },
    rect: { label: "方孔", short: "方" },
    slot: { label: "腰圆孔", short: "腰" },
    arch: { label: "拱形孔", short: "拱" },
  }),
  Xe = Object["freeze"]({ base: "原外形", "arch-top": "拱形顶", ellipse: "圆\x20/\x20椭圆" }),
  Y = (_0x517f60) => Math["round"](_0x517f60 * 0x2710) / 0x2710,
  Qt = (_0x187117) => Math["round"](_0x187117 * 0x2) / 0x2;
function G(_0x5d318e, _0x1d0307) {
  if (!_0x5d318e || _0x5d318e["hidden"] || _0x5d318e["type"] !== "component") return null;
  let _0x155ecb = _0x1d0307?.["definitions"]?.[_0x5d318e["componentId"]],
    _0xb80be8 = _0x155ecb?.["meshData"]?.["parts"];
  if (!Array["isArray"](_0xb80be8) || !_0xb80be8["length"]) return null;
  let _0x54a904 = -0x1,
    _0x174696 = "wood",
    _0x52f14e = _0x155ecb?.["doorSpec"];
  if (_0x52f14e) {
    if (_0x52f14e["kind"] === "wood")
      ((_0x54a904 = _0xb80be8["findIndex"](
        (_0x1fb1ef) =>
          _0x1fb1ef["role"] === "door-leaf" || _0x1fb1ef["material"] === "marine-plywood",
      )),
        (_0x174696 = "wood"));
    else {
      if (_0x52f14e["kind"] === "aluminum" && _0x52f14e["infill"] === "acrylic")
        ((_0x54a904 = _0xb80be8["findIndex"](
          (_0x1b3885) => _0x1b3885["material"] === "acrylic" || _0x1b3885["role"] === "infill",
        )),
          (_0x174696 = "acrylic"));
      else return null;
    }
  } else {
    if (_0x155ecb?.["drawerSpec"]?.["kind"] === "wood")
      ((_0x54a904 = _0xb80be8["findIndex"]((_0x5e1402) => _0x5e1402["role"] === "cover")),
        (_0x174696 = "wood"));
    else return null;
  }
  if (_0x54a904 < 0x0) return null;
  let _0x48292b = _0xb80be8[_0x54a904],
    _0x4475d8 = _0x48292b["positions"];
  if (!Array["isArray"](_0x4475d8) || _0x4475d8["length"] < 0x9) return null;
  let _0xadecc3 = 0x1 / 0x0,
    _0x5cbe24 = 0x1 / 0x0,
    _0x292669 = 0x1 / 0x0,
    _0x19117c = -0x1 / 0x0,
    _0x494cd9 = -0x1 / 0x0,
    _0x11dc02 = -0x1 / 0x0;
  for (let _0x3be772 = 0x0; _0x3be772 < _0x4475d8["length"]; _0x3be772 += 0x3)
    (_0x4475d8[_0x3be772] < _0xadecc3 && (_0xadecc3 = _0x4475d8[_0x3be772]),
      _0x4475d8[_0x3be772] > _0x19117c && (_0x19117c = _0x4475d8[_0x3be772]),
      _0x4475d8[_0x3be772 + 0x1] < _0x5cbe24 && (_0x5cbe24 = _0x4475d8[_0x3be772 + 0x1]),
      _0x4475d8[_0x3be772 + 0x1] > _0x494cd9 && (_0x494cd9 = _0x4475d8[_0x3be772 + 0x1]),
      _0x4475d8[_0x3be772 + 0x2] < _0x292669 && (_0x292669 = _0x4475d8[_0x3be772 + 0x2]),
      _0x4475d8[_0x3be772 + 0x2] > _0x11dc02 && (_0x11dc02 = _0x4475d8[_0x3be772 + 0x2]));
  let _0x541c3 = Y(_0x48292b["cutSize"]?.[0x0] ?? _0x19117c - _0xadecc3),
    _0x5509cc = Y(_0x48292b["cutSize"]?.[0x1] ?? _0x11dc02 - _0x292669),
    _0x590782 = Y(_0x48292b["cutSize"]?.[0x2] ?? _0x494cd9 - _0x5cbe24);
  if (!(_0x541c3 > 0x0 && _0x5509cc > 0x0 && _0x590782 > 0x0)) return null;
  let _0x26c3da = Number(_0x48292b["cornerNotch"]) || 0x0,
    _0x422720 =
      _0x26c3da > 0x0 && _0x26c3da * 0x2 < Math["min"](_0x541c3, _0x5509cc)
        ? [
            [_0x26c3da, 0x0],
            [_0x541c3 - _0x26c3da, 0x0],
            [_0x541c3 - _0x26c3da, _0x26c3da],
            [_0x541c3, _0x26c3da],
            [_0x541c3, _0x5509cc - _0x26c3da],
            [_0x541c3 - _0x26c3da, _0x5509cc - _0x26c3da],
            [_0x541c3 - _0x26c3da, _0x5509cc],
            [_0x26c3da, _0x5509cc],
            [_0x26c3da, _0x5509cc - _0x26c3da],
            [0x0, _0x5509cc - _0x26c3da],
            [0x0, _0x26c3da],
            [_0x26c3da, _0x26c3da],
          ]
        : [
            [0x0, 0x0],
            [_0x541c3, 0x0],
            [_0x541c3, _0x5509cc],
            [0x0, _0x5509cc],
          ];
  return {
    partIndex: _0x54a904,
    material: _0x174696,
    polygon: _0x422720,
    holes: [],
    depth: _0x590782,
    origin: [Y(_0xadecc3), Y(_0x5cbe24), Y(_0x292669)],
  };
}
function te(_0x75f409, _0x3c885a) {
  let _0x581751 = G(_0x75f409, _0x3c885a);
  if (_0x581751) return _0x581751["material"];
  let _0x25eee3 = String(_0x75f409?.["materialId"] || _0x75f409?.["partMaterials"]?.["0"] || "");
  return /acrylic|glass|plastic/i["test"](_0x25eee3) ? "acrylic" : "wood";
}
function Ye(_0x41a35b, _0x3acbfe) {
  let _0x406176 = G(_0x41a35b, _0x3acbfe);
  return _0x406176
    ? _0x406176["depth"]
    : _0x41a35b["type"] === "panel"
      ? Math["abs"](_0x41a35b["size"][0x2])
      : Math["abs"](_0x41a35b["depth"]);
}
function Ft(_0x37f5da) {
  let _0x15ea64 = _0x37f5da["map"]((_0x3664cd) => _0x3664cd[0x0]),
    _0x10b225 = _0x37f5da["map"]((_0x32788c) => _0x32788c[0x1]);
  return {
    minX: Math["min"](..._0x15ea64),
    minY: Math["min"](..._0x10b225),
    maxX: Math["max"](..._0x15ea64),
    maxY: Math["max"](..._0x10b225),
    get width() {
      return this["maxX"] - this["minX"];
    },
    get height() {
      return this["maxY"] - this["minY"];
    },
  };
}
function Ot(_0x29985f, _0x32d9ae, _0x506161) {
  let _0xe42c49 = JSON["stringify"]([_0x29985f, _0x32d9ae || [], Y(Number(_0x506161) || 0x0)]),
    _0xd4c46c = 0x1505;
  for (let _0x51cf36 = 0x0; _0x51cf36 < _0xe42c49["length"]; _0x51cf36++)
    _0xd4c46c = ((_0xd4c46c << 0x5) + _0xd4c46c + _0xe42c49["charCodeAt"](_0x51cf36)) | 0x0;
  return _0xe42c49["length"] + ":" + (_0xd4c46c >>> 0x0)["toString"](0x24);
}
function ee(_0x82005c, _0x2a0f36 = null) {
  return !_0x82005c || _0x82005c["hidden"]
    ? !0x1
    : _0x82005c["type"] === "panel"
      ? Array["isArray"](_0x82005c["size"]) &&
        _0x82005c["size"][0x2] > 0x0 &&
        !_0x82005c["pegboard"]
      : _0x82005c["type"] === "face"
        ? Math["abs"](Number(_0x82005c["depth"]) || 0x0) > 0.000001 &&
          !_0x82005c["pegboard"] &&
          !_0x82005c["openShell"]
        : !!(_0x2a0f36 && G(_0x82005c, _0x2a0f36));
}
function xt(_0x7b1397) {
  let _0x13fdb7 = _0x7b1397?.["boardMachining"];
  return !!(
    _0x13fdb7 &&
    _0x7b1397["type"] === "face" &&
    _0x13fdb7["resultSig"] === Ot(_0x7b1397["polygon"], _0x7b1397["holes"], _0x7b1397["depth"])
  );
}
function re(_0x4a4f0b, _0x347052 = null) {
  let _0x4b5f97 = G(_0x4a4f0b, _0x347052);
  if (_0x4b5f97) {
    let _0x1045c0 = _0x4a4f0b["doorPanelMachining"];
    return _0x1045c0 && _0x1045c0["partIndex"] === _0x4b5f97["partIndex"] && _0x1045c0["base"]
      ? {
          polygon: structuredClone(_0x1045c0["base"]["polygon"]),
          holes: structuredClone(_0x1045c0["base"]["holes"] || []),
          depth: _0x1045c0["base"]["depth"],
        }
      : { polygon: structuredClone(_0x4b5f97["polygon"]), holes: [], depth: _0x4b5f97["depth"] };
  }
  if (xt(_0x4a4f0b)) {
    let _0x470735 = _0x4a4f0b["boardMachining"]["base"];
    return {
      polygon: structuredClone(_0x470735["polygon"]),
      holes: structuredClone(_0x470735["holes"] || []),
      depth: _0x470735["depth"],
    };
  }
  if (_0x4a4f0b["type"] === "panel") {
    let [_0x476618, _0x101060, _0x9f6cbc] = _0x4a4f0b["size"];
    return {
      polygon: [
        [0x0, 0x0],
        [_0x476618, 0x0],
        [_0x476618, _0x101060],
        [0x0, _0x101060],
      ],
      holes: [],
      depth: _0x9f6cbc,
    };
  }
  return {
    polygon: structuredClone(_0x4a4f0b["polygon"]),
    holes: structuredClone(_0x4a4f0b["holes"] || []),
    depth: _0x4a4f0b["depth"],
  };
}
function Fe(_0x5a4c62, _0x3771c3 = null) {
  let _0x3b9c9b = G(_0x5a4c62, _0x3771c3);
  if (_0x3b9c9b && _0x5a4c62["doorPanelMachining"]?.["partIndex"] === _0x3b9c9b["partIndex"]) {
    let _0x52807f = _0x5a4c62["doorPanelMachining"];
    return {
      version: 0x1,
      material: _0x52807f["material"],
      outline: structuredClone(_0x52807f["outline"]),
      features: structuredClone(_0x52807f["features"]),
    };
  }
  if (xt(_0x5a4c62)) {
    let _0x3f270c = _0x5a4c62["boardMachining"];
    return {
      version: 0x1,
      material: _0x3f270c["material"],
      outline: structuredClone(_0x3f270c["outline"]),
      features: structuredClone(_0x3f270c["features"]),
    };
  }
  return {
    version: 0x1,
    material: te(_0x5a4c62, _0x3771c3),
    outline: { kind: "base", radii: [0x0, 0x0, 0x0, 0x0], archRise: 0x0 },
    features: [],
  };
}
function T(_0x316ebe, _0x49d236, _0x1c9c4f, _0x4fb570, _0x3efe12, _0x4d0705) {
  let _0x21ce9e = [];
  for (let _0x2efd70 = 0x0; _0x2efd70 <= _0x4d0705; _0x2efd70++) {
    let _0x4bd506 = _0x4fb570 + ((_0x3efe12 - _0x4fb570) * _0x2efd70) / _0x4d0705;
    _0x21ce9e["push"]([
      _0x316ebe + _0x1c9c4f * Math["cos"](_0x4bd506),
      _0x49d236 + _0x1c9c4f * Math["sin"](_0x4bd506),
    ]);
  }
  return _0x21ce9e;
}
function oe(_0x54ef3e, _0x3ef844, _0x4e289a, _0x40c50e) {
  let _0x48faff = ((Number(_0x40c50e) || 0x0) * Math["PI"]) / 0xb4;
  if (Math["abs"](_0x48faff) < 1e-9) return _0x54ef3e;
  let _0x16f7fc = Math["cos"](_0x48faff),
    _0x5beba8 = Math["sin"](_0x48faff);
  return _0x54ef3e["map"](([_0x4dad5d, _0xea8bee]) => [
    _0x3ef844 + (_0x4dad5d - _0x3ef844) * _0x16f7fc - (_0xea8bee - _0x4e289a) * _0x5beba8,
    _0x4e289a + (_0x4dad5d - _0x3ef844) * _0x5beba8 + (_0xea8bee - _0x4e289a) * _0x16f7fc,
  ]);
}
function at(_0x3934c0) {
  let _0x450252 = [];
  for (let _0x5b2f69 of _0x3934c0) {
    let _0x524f35 = [Y(_0x5b2f69[0x0]), Y(_0x5b2f69[0x1])],
      _0x2bff71 = _0x450252[_0x450252["length"] - 0x1];
    (!_0x2bff71 ||
      Math["hypot"](_0x2bff71[0x0] - _0x524f35[0x0], _0x2bff71[0x1] - _0x524f35[0x1]) > 0.001) &&
      _0x450252["push"](_0x524f35);
  }
  for (
    ;
    _0x450252["length"] > 0x2 &&
    Math["hypot"](
      _0x450252[0x0][0x0] - _0x450252[_0x450252["length"] - 0x1][0x0],
      _0x450252[0x0][0x1] - _0x450252[_0x450252["length"] - 0x1][0x1],
    ) < 0.001;
  )
    _0x450252["pop"]();
  return _0x450252;
}
function it(_0x6763a7) {
  return O(_0x6763a7) < 0x0 ? [..._0x6763a7]["reverse"]() : _0x6763a7;
}
function ne(_0x44fa73, _0x199a34, _0x59d7cb, _0x4b122e, _0x2f39a1) {
  let _0x3d4a0f = Math["max"](
      0x0,
      Math["min"](Number(_0x2f39a1) || 0x0, _0x59d7cb / 0x2 - 0.001, _0x4b122e / 0x2 - 0.001),
    ),
    _0x1e1c5d = _0x44fa73 - _0x59d7cb / 0x2,
    _0xeeb45 = _0x44fa73 + _0x59d7cb / 0x2,
    _0x5e0ffb = _0x199a34 - _0x4b122e / 0x2,
    _0x14e066 = _0x199a34 + _0x4b122e / 0x2;
  if (_0x3d4a0f < 0.05)
    return [
      [_0x1e1c5d, _0x5e0ffb],
      [_0xeeb45, _0x5e0ffb],
      [_0xeeb45, _0x14e066],
      [_0x1e1c5d, _0x14e066],
    ];
  let _0x10385e = Math["max"](0x4, Math["min"](0xc, Math["ceil"](_0x3d4a0f / 1.5)));
  return [
    ...T(_0xeeb45 - _0x3d4a0f, _0x5e0ffb + _0x3d4a0f, _0x3d4a0f, -Math["PI"] / 0x2, 0x0, _0x10385e),
    ...T(_0xeeb45 - _0x3d4a0f, _0x14e066 - _0x3d4a0f, _0x3d4a0f, 0x0, Math["PI"] / 0x2, _0x10385e),
    ...T(
      _0x1e1c5d + _0x3d4a0f,
      _0x14e066 - _0x3d4a0f,
      _0x3d4a0f,
      Math["PI"] / 0x2,
      Math["PI"],
      _0x10385e,
    ),
    ...T(
      _0x1e1c5d + _0x3d4a0f,
      _0x5e0ffb + _0x3d4a0f,
      _0x3d4a0f,
      Math["PI"],
      Math["PI"] * 1.5,
      _0x10385e,
    ),
  ];
}
function yt(_0x547243) {
  let _0x4e532f = Number(_0x547243["w"]),
    _0x1f20d8 = Number(_0x547243["h"]),
    _0x50f1ee = Number(_0x547243["x"]),
    _0x23cc2d = Number(_0x547243["y"]);
  if (![_0x4e532f, _0x50f1ee, _0x23cc2d]["every"](Number["isFinite"]) || _0x4e532f <= 0x0)
    throw Error("孔位尺寸无效");
  let _0x7620bf;
  if (_0x547243["type"] === "circle") {
    let _0x8590ee = _0x4e532f / 0x2,
      _0x116190 = Math["max"](0x18, Math["min"](0x40, Math["ceil"](_0x8590ee * 1.2)));
    _0x7620bf = T(_0x50f1ee, _0x23cc2d, _0x8590ee, 0x0, Math["PI"] * 0x2, _0x116190)["slice"](
      0x0,
      -0x1,
    );
  } else {
    if (_0x547243["type"] === "rect") {
      if (!(_0x1f20d8 > 0x0)) throw Error("方孔高度无效");
      _0x7620bf = ne(_0x50f1ee, _0x23cc2d, _0x4e532f, _0x1f20d8, _0x547243["r"]);
    } else {
      if (_0x547243["type"] === "slot") {
        if (!(_0x1f20d8 > 0x0)) throw Error("腰圆孔高度无效");
        let _0x40c984 = Math["max"](_0x4e532f, _0x1f20d8),
          _0x28d0e1 = Math["min"](_0x4e532f, _0x1f20d8),
          _0x1397f6 = _0x28d0e1 / 0x2,
          _0x3c9d67 = _0x40c984 / 0x2 - _0x1397f6,
          _0xdd4cc1 = 0x10;
        _0x7620bf = (
          _0x3c9d67 < 0.001
            ? T(0x0, 0x0, _0x1397f6, 0x0, Math["PI"] * 0x2, 0x20)["slice"](0x0, -0x1)
            : [
                ...T(_0x3c9d67, 0x0, _0x1397f6, -Math["PI"] / 0x2, Math["PI"] / 0x2, _0xdd4cc1),
                ...T(-_0x3c9d67, 0x0, _0x1397f6, Math["PI"] / 0x2, Math["PI"] * 1.5, _0xdd4cc1),
              ]
        )["map"](([_0x45c940, _0x2c9cb0]) =>
          _0x4e532f >= _0x1f20d8
            ? [_0x50f1ee + _0x45c940, _0x23cc2d + _0x2c9cb0]
            : [_0x50f1ee - _0x2c9cb0, _0x23cc2d + _0x45c940],
        );
      } else {
        if (_0x547243["type"] === "arch") {
          if (!(_0x1f20d8 > 0x0)) throw Error("拱形孔高度无效");
          let _0x2cf651 = _0x4e532f / 0x2,
            _0x2288d3 = Math["max"](0x0, _0x1f20d8 - _0x2cf651),
            _0x4d57eb = _0x23cc2d - _0x1f20d8 / 0x2;
          _0x7620bf = [
            [_0x50f1ee - _0x2cf651, _0x4d57eb],
            [_0x50f1ee + _0x2cf651, _0x4d57eb],
            ...(_0x2288d3 > 0.001 ? [[_0x50f1ee + _0x2cf651, _0x4d57eb + _0x2288d3]] : []),
            ...T(_0x50f1ee, _0x4d57eb + _0x2288d3, _0x2cf651, 0x0, Math["PI"], 0x18)["slice"](
              (_0x2288d3 > 0.001, 0x1),
              -0x1,
            ),
            ...(_0x2288d3 > 0.001 ? [[_0x50f1ee - _0x2cf651, _0x4d57eb + _0x2288d3]] : []),
          ];
        } else throw Error("未知的加工特征：" + _0x547243["type"]);
      }
    }
  }
  return it(at(oe(_0x7620bf, _0x50f1ee, _0x23cc2d, _0x547243["rotation"])));
}
function se(_0x3c6ba2, _0x256bd7, _0x170bad) {
  let _0x142511 = _0x3c6ba2["length"],
    _0x2c30b2 = _0x3c6ba2[_0x256bd7],
    _0x3089b8 = _0x3c6ba2[(_0x256bd7 - 0x1 + _0x142511) % _0x142511],
    _0x4622d4 = _0x3c6ba2[(_0x256bd7 + 0x1) % _0x142511],
    _0x2593fa = [_0x3089b8[0x0] - _0x2c30b2[0x0], _0x3089b8[0x1] - _0x2c30b2[0x1]],
    _0x38bd8c = [_0x4622d4[0x0] - _0x2c30b2[0x0], _0x4622d4[0x1] - _0x2c30b2[0x1]],
    _0x1e0123 = Math["hypot"](..._0x2593fa),
    _0x5e208d = Math["hypot"](..._0x38bd8c);
  if (_0x1e0123 < 0.000001 || _0x5e208d < 0.000001) return [_0x2c30b2];
  let _0x3453b0 =
      (_0x2593fa[0x0] * _0x38bd8c[0x0] + _0x2593fa[0x1] * _0x38bd8c[0x1]) / (_0x1e0123 * _0x5e208d),
    _0x3da4f1 = Math["acos"](Math["max"](-0x1, Math["min"](0x1, _0x3453b0)));
  if (_0x3da4f1 < 0.001 || Math["PI"] - _0x3da4f1 < 0.001) return [_0x2c30b2];
  let _0x560521 = _0x170bad,
    _0x8a6d89 = _0x560521 / Math["tan"](_0x3da4f1 / 0x2),
    _0x2bbc53 = Math["min"](_0x1e0123, _0x5e208d) / 0x2 - 0.001;
  if (
    (_0x8a6d89 > _0x2bbc53 &&
      ((_0x8a6d89 = _0x2bbc53), (_0x560521 = _0x8a6d89 * Math["tan"](_0x3da4f1 / 0x2))),
    _0x560521 < 0.05)
  )
    return [_0x2c30b2];
  let _0x315d89 = _0x2593fa[0x0] / _0x1e0123,
    _0x285437 = _0x2593fa[0x1] / _0x1e0123,
    _0x440bb0 = _0x38bd8c[0x0] / _0x5e208d,
    _0x5eaa39 = _0x38bd8c[0x1] / _0x5e208d,
    _0x4c245f = [_0x315d89 + _0x440bb0, _0x285437 + _0x5eaa39],
    _0x3aa2fb = Math["hypot"](..._0x4c245f),
    _0x599c48 = _0x560521 / Math["sin"](_0x3da4f1 / 0x2),
    _0x250a4e = [
      _0x2c30b2[0x0] + (_0x4c245f[0x0] / _0x3aa2fb) * _0x599c48,
      _0x2c30b2[0x1] + (_0x4c245f[0x1] / _0x3aa2fb) * _0x599c48,
    ],
    _0x1ab120 = [_0x2c30b2[0x0] + _0x315d89 * _0x8a6d89, _0x2c30b2[0x1] + _0x285437 * _0x8a6d89],
    _0x508fd9 = [_0x2c30b2[0x0] + _0x440bb0 * _0x8a6d89, _0x2c30b2[0x1] + _0x5eaa39 * _0x8a6d89],
    _0x4e017e = Math["atan2"](_0x1ab120[0x1] - _0x250a4e[0x1], _0x1ab120[0x0] - _0x250a4e[0x0]),
    _0x4efd5d = Math["atan2"](_0x508fd9[0x1] - _0x250a4e[0x1], _0x508fd9[0x0] - _0x250a4e[0x0]),
    _0x5202ea = _0x4efd5d - _0x4e017e;
  for (; _0x5202ea > Math["PI"];) _0x5202ea -= Math["PI"] * 0x2;
  for (; _0x5202ea < -Math["PI"];) _0x5202ea += Math["PI"] * 0x2;
  let _0x2c8cd1 = Math["max"](0x4, Math["min"](0x10, Math["ceil"](_0x560521 / 0x2)));
  return T(_0x250a4e[0x0], _0x250a4e[0x1], _0x560521, _0x4e017e, _0x4e017e + _0x5202ea, _0x2c8cd1);
}
function Yt(_0x489f64, _0x44ca43) {
  let _0x19a9cd = it(_0x489f64),
    _0x312f35 = Ft(_0x19a9cd),
    _0x4339ad = [
      [_0x312f35["minX"], _0x312f35["minY"]],
      [_0x312f35["maxX"], _0x312f35["minY"]],
      [_0x312f35["maxX"], _0x312f35["maxY"]],
      [_0x312f35["minX"], _0x312f35["maxY"]],
    ],
    _0xcb423d = new Map();
  if (
    (_0x4339ad["forEach"]((_0x5cbfbc, _0x5e9b83) => {
      let _0x574fa2 = Number(_0x44ca43?.[_0x5e9b83]) || 0x0;
      if (_0x574fa2 <= 0x0) return;
      let _0x3fb7c2 = -0x1,
        _0x3cca25 = 0x1 / 0x0;
      (_0x19a9cd["forEach"]((_0x22037c, _0x36187e) => {
        let _0x44cbf1 = Math["hypot"](
          _0x22037c[0x0] - _0x5cbfbc[0x0],
          _0x22037c[0x1] - _0x5cbfbc[0x1],
        );
        _0x44cbf1 < _0x3cca25 && ((_0x3cca25 = _0x44cbf1), (_0x3fb7c2 = _0x36187e));
      }),
        _0x3fb7c2 >= 0x0 &&
          _0x3cca25 <=
            Math["max"](0x2, Math["min"](_0x312f35["width"], _0x312f35["height"]) * 0.25) &&
          _0xcb423d["set"](_0x3fb7c2, Math["max"](_0xcb423d["get"](_0x3fb7c2) || 0x0, _0x574fa2)));
    }),
    !_0xcb423d["size"])
  )
    return _0x19a9cd;
  let _0x17b422 = [];
  return (
    _0x19a9cd["forEach"]((_0x40910c, _0x46504a) => {
      _0xcb423d["has"](_0x46504a)
        ? _0x17b422["push"](...se(_0x19a9cd, _0x46504a, _0xcb423d["get"](_0x46504a)))
        : _0x17b422["push"](_0x40910c);
    }),
    at(_0x17b422)
  );
}
function ae(_0x1089df, _0x428fef = {}) {
  let _0x23e9ff = Ft(_0x1089df);
  if (_0x428fef["kind"] === "ellipse") {
    let _0x283690 = _0x23e9ff["width"] / 0x2,
      _0x2072a1 = _0x23e9ff["height"] / 0x2,
      _0x90438c = _0x23e9ff["minX"] + _0x283690,
      _0x558e21 = _0x23e9ff["minY"] + _0x2072a1,
      _0xc0cc9a = 0x60;
    return at(
      Array["from"]({ length: _0xc0cc9a }, (_0x4ee425, _0x30661f) => {
        let _0x565683 = (_0x30661f / _0xc0cc9a) * Math["PI"] * 0x2;
        return [
          _0x90438c + _0x283690 * Math["cos"](_0x565683),
          _0x558e21 + _0x2072a1 * Math["sin"](_0x565683),
        ];
      }),
    );
  }
  if (_0x428fef["kind"] === "arch-top") {
    let _0x342e81 = Math["max"](
        0x0,
        Math["min"](Number(_0x428fef["archRise"]) || 0x0, _0x23e9ff["height"] - 0x1),
      ),
      _0x9bdad3 = Yt(
        [
          [_0x23e9ff["minX"], _0x23e9ff["minY"]],
          [_0x23e9ff["maxX"], _0x23e9ff["minY"]],
          [_0x23e9ff["maxX"], _0x23e9ff["maxY"]],
          [_0x23e9ff["minX"], _0x23e9ff["maxY"]],
        ],
        [_0x428fef["radii"]?.[0x0], _0x428fef["radii"]?.[0x1], 0x0, 0x0],
      );
    if (_0x342e81 < 0.5) return _0x9bdad3;
    let _0x1f8601 = _0x23e9ff["width"] / 0x2,
      _0x2e079d = (_0x1f8601 * _0x1f8601 + _0x342e81 * _0x342e81) / (0x2 * _0x342e81),
      _0x4c8017 = _0x23e9ff["minX"] + _0x1f8601,
      _0x342f18 = _0x23e9ff["maxY"] - _0x2e079d,
      _0x18094c = _0x23e9ff["maxY"] - _0x342e81,
      _0x481b38 = Math["atan2"](_0x18094c - _0x342f18, _0x23e9ff["maxX"] - _0x4c8017),
      _0x1238f6 = Math["atan2"](_0x18094c - _0x342f18, _0x23e9ff["minX"] - _0x4c8017),
      _0x273492 = 0x30,
      _0x1b427d = _0x9bdad3["filter"]((_0xd33941) => _0xd33941[0x1] < _0x18094c - 0.000001);
    return at(
      it([
        ..._0x1b427d,
        [_0x23e9ff["maxX"], _0x18094c],
        ...T(_0x4c8017, _0x342f18, _0x2e079d, _0x481b38, _0x1238f6, _0x273492)["slice"](0x1, -0x1),
        [_0x23e9ff["minX"], _0x18094c],
      ]),
    );
  }
  return Yt(_0x1089df, _0x428fef["radii"] || [0x0, 0x0, 0x0, 0x0]);
}
function ie(_0x38cfda, _0x2a2d03) {
  if (
    !_0x38cfda ||
    _0x38cfda["version"] !== 0x1 ||
    !["wood", "acrylic"]["includes"](_0x38cfda["material"]) ||
    !Array["isArray"](_0x38cfda["features"])
  )
    throw Error("板件加工参数无效");
  if (_0x38cfda["features"]["length"] > 0x40) throw Error("单块板件最多\x2064\x20个加工特征");
  for (let _0xd6df7d of _0x38cfda["features"]) {
    if (!Gt[_0xd6df7d["type"]]) throw Error("未知的加工特征");
    if (_0xd6df7d["depth"] != null) {
      if (_0x38cfda["material"] === "acrylic") throw Error("亚克力板不支持铣槽，请改为通孔");
      if (!Number["isFinite"](_0xd6df7d["depth"]) || _0xd6df7d["depth"] <= 0x0)
        throw Error("铣槽深度须大于\x200\x20mm");
      if (_0xd6df7d["depth"] >= _0x2a2d03 - 0.5)
        throw Error("铣槽深度须小于板厚\x20" + _0x2a2d03 + "\x20mm（至少留\x200.5\x20mm）");
    }
  }
}
var he = (_0x26a809) => {
  let _0x2da37f = Math["round"](_0x26a809 * 0xa) / 0xa,
    _0x3ca004 = Math["floor"](_0x2da37f),
    _0x4371ff = Math["round"]((_0x2da37f - _0x3ca004) * 0xa);
  return "POCKET_D" + _0x3ca004 + "_" + _0x4371ff;
};
async function le(_0x4a9651, _0x4de630) {
  let _0x4b24fd = Math["abs"](_0x4a9651["depth"]);
  ie(_0x4de630, _0x4b24fd);
  let { CrossSection: _0x23d4dc, Manifold: _0x5dc528 } = await wt(),
    _0x4c2258 = [],
    _0xd4b80e = (_0xc8d50f) => (_0x4c2258["push"](_0xc8d50f), _0xc8d50f),
    _0x3b1f6c = (_0xe12647) =>
      _0xe12647["toPolygons"]()
        ["map"]((_0xf88132) =>
          at(_0xf88132["map"]((_0x590edf) => [_0x590edf[0x0], _0x590edf[0x1]])),
        )
        ["filter"]((_0x491994) => _0x491994["length"] >= 0x3);
  try {
    let _0x412c36 = _0xd4b80e(
      new _0x23d4dc([ae(_0x4a9651["polygon"], _0x4de630["outline"])], "Positive"),
    );
    _0x4a9651["holes"]?.["length"] &&
      (_0x412c36 = _0xd4b80e(
        _0x412c36["subtract"](_0xd4b80e(new _0x23d4dc(_0x4a9651["holes"], "EvenOdd"))),
      ));
    let _0x10aae9 = _0x4de630["features"]["filter"]((_0x258330) => _0x258330["depth"] == null),
      _0x5a08a9 = _0x4de630["features"]["filter"]((_0x389784) => _0x389784["depth"] != null);
    if (_0x10aae9["length"]) {
      let _0x307b38 = _0xd4b80e(new _0x23d4dc(_0x10aae9["map"](yt), "Positive"));
      _0x412c36 = _0xd4b80e(_0x412c36["subtract"](_0x307b38));
    }
    if (_0x412c36["isEmpty"]() || _0x412c36["area"]() < 0x1) throw Error("加工后板件面积为零");
    let _0x40acf0 = _0x412c36["decompose"]();
    for (let _0x42e841 of _0x40acf0) _0xd4b80e(_0x42e841);
    let _0x58fc89 = _0x40acf0["filter"]((_0x4f822f) => _0x4f822f["area"]() > 0.001);
    if (_0x58fc89["length"] !== 0x1) throw Error("通孔会把板件切成多块，请调整孔位");
    let _0x57ebdf = _0x3b1f6c(_0x58fc89[0x0]),
      _0x5e2b9d = _0x57ebdf["find"]((_0x2adf37) => O(_0x2adf37) > 0x0),
      _0x39805a = _0x57ebdf["filter"]((_0x2549d7) => O(_0x2549d7) < 0x0);
    if (!_0x5e2b9d) throw Error("加工后外轮廓无效");
    if (_0x5e2b9d["length"] > 0x200) throw Error("外轮廓点数过多，请减少造型复杂度");
    if (_0x39805a["length"] > 0x40) throw Error("通孔数量超过\x2064\x20个");
    Z(_0x5e2b9d, _0x39805a);
    let _0x39b926 = _0xd4b80e(new _0x23d4dc([_0x5e2b9d, ..._0x39805a], "EvenOdd")),
      _0x473d39 = [],
      _0x1874db = [],
      _0x131ac6 = null;
    if (_0x5a08a9["length"]) {
      let _0x106413 = [
          ...new Set(
            _0x5a08a9["map"]((_0x283946) => Math["round"](_0x283946["depth"] * 0xa) / 0xa),
          ),
        ]["sort"]((_0x252f96, _0x2587b4) => _0x252f96 - _0x2587b4),
        _0x4c11e0 = 0x0;
      for (let _0x455a41 of _0x106413) {
        let _0x2734ac = _0x5a08a9["filter"](
            (_0x542c5d) => Math["round"](_0x542c5d["depth"] * 0xa) / 0xa >= _0x455a41,
          ),
          _0x5b29c4 = _0xd4b80e(
            _0x39b926["subtract"](_0xd4b80e(new _0x23d4dc(_0x2734ac["map"](yt), "Positive"))),
          );
        (_0x473d39["push"]({
          z0: _0x4b24fd - _0x455a41,
          z1: _0x4b24fd - _0x4c11e0,
          rings: _0x5b29c4["isEmpty"]() ? [] : _0x3b1f6c(_0x5b29c4),
        }),
          (_0x4c11e0 = _0x455a41));
      }
      _0x473d39["unshift"]({
        z0: 0x0,
        z1: _0x4b24fd - _0x106413[_0x106413["length"] - 0x1],
        rings: _0x57ebdf,
      });
      let _0x2c9d0b = _0xd4b80e(_0x5dc528["extrude"](_0x39b926, _0x4b24fd));
      _0x5a08a9["forEach"]((_0x7f8a36, _0x4f8c8e) => {
        let _0x33824e = Math["round"](_0x7f8a36["depth"] * 0xa) / 0xa,
          _0x240ff7 = _0x7f8a36["face"] === "back",
          _0x578707 = _0xd4b80e(new _0x23d4dc([yt(_0x7f8a36)], "Positive")),
          _0x2584b8 = _0xd4b80e(_0x39b926["intersect"](_0x578707));
        if (_0x2584b8["isEmpty"]() || _0x2584b8["area"]() < 0.5)
          throw Error("有铣槽不在板件范围内");
        let _0x4570a3 = _0xd4b80e(
          _0x5dc528["extrude"](_0x578707, _0x33824e + 0.2)["translate"]([
            0x0,
            0x0,
            _0x240ff7 ? -0.2 : _0x4b24fd - _0x33824e,
          ]),
        );
        _0x2c9d0b = _0xd4b80e(_0x2c9d0b["subtract"](_0x4570a3));
        for (let _0x459dab of _0x3b1f6c(_0x2584b8)["filter"]((_0x4cca3d) => O(_0x4cca3d) > 0x0))
          _0x1874db["push"]({
            kind: "pocket",
            id: _0x7f8a36["id"] || "G" + (_0x4f8c8e + 0x1),
            polygon: _0x459dab,
            depth: _0x33824e,
            face: _0x240ff7 ? "back" : "front",
            through: !0x1,
            layer: he(_0x7f8a36["depth"]),
          });
      });
      let _0x2c5841 = _0x2c9d0b["getMesh"](),
        _0x29b714 = _0x2c5841["vertProperties"],
        _0x180913 = _0x2c5841["numProp"] || 0x3,
        _0x5190c4 = _0x29b714["length"] / _0x180913,
        _0x18ee24 = [];
      for (let _0xb4b8b5 = 0x0; _0xb4b8b5 < _0x5190c4; _0xb4b8b5++)
        _0x18ee24["push"](
          Y(_0x29b714[_0xb4b8b5 * _0x180913]),
          Y(_0x29b714[_0xb4b8b5 * _0x180913 + 0x1]),
          Y(_0x29b714[_0xb4b8b5 * _0x180913 + 0x2]),
        );
      _0x131ac6 = { positions: _0x18ee24, indices: Array["from"](_0x2c5841["triVerts"]) };
    }
    return {
      polygon: _0x5e2b9d,
      holes: _0x39805a,
      layers: _0x473d39,
      pocketOps: _0x1874db,
      solidMesh: _0x131ac6,
    };
  } finally {
    for (let _0x5b7e48 of _0x4c2258) _0x5b7e48["delete"]();
  }
}
async function ce(_0xf76a5d, _0x12f36e, _0x65b212, _0x2eac7e, _0x5a2f5d) {
  let _0x277b93 = _0x5a2f5d;
  if (!_0x277b93) {
    let { Manifold: _0x531c8d, CrossSection: _0x398805 } = await wt(),
      _0x2df162 = [],
      _0x507c41 = (_0x2ce39d) => (_0x2df162["push"](_0x2ce39d), _0x2ce39d);
    try {
      let _0x1547e6 = [
          it(_0xf76a5d),
          ...(_0x12f36e || [])["map"]((_0x105e52) => [...it(_0x105e52)]["reverse"]()),
        ],
        _0x59bd35 = _0x507c41(new _0x398805(_0x1547e6, "NonZero")),
        _0x28b488 = _0x507c41(_0x531c8d["extrude"](_0x59bd35, _0x65b212))["getMesh"](),
        _0x145dff = _0x28b488["vertProperties"],
        _0x32342b = _0x28b488["numProp"] || 0x3,
        _0x5030be = _0x145dff["length"] / _0x32342b,
        _0x43282c = [];
      for (let _0x14f9c4 = 0x0; _0x14f9c4 < _0x5030be; _0x14f9c4++)
        _0x43282c["push"](
          Y(_0x145dff[_0x14f9c4 * _0x32342b]),
          Y(_0x145dff[_0x14f9c4 * _0x32342b + 0x1]),
          Y(_0x145dff[_0x14f9c4 * _0x32342b + 0x2]),
        );
      _0x277b93 = { positions: _0x43282c, indices: Array["from"](_0x28b488["triVerts"]) };
    } finally {
      for (let _0x1b0beb of _0x2df162) _0x1b0beb["delete"]();
    }
  }
  let [_0x12f651, _0x34ef56, _0x3967ed] = _0x2eac7e,
    _0x37a26d = [],
    _0x4466d1 = [];
  for (let _0xdd30e1 = 0x0; _0xdd30e1 < _0x277b93["positions"]["length"]; _0xdd30e1 += 0x3)
    _0x37a26d["push"](
      Y(_0x12f651 + _0x277b93["positions"][_0xdd30e1]),
      Y(_0x34ef56 + _0x277b93["positions"][_0xdd30e1 + 0x2]),
      Y(_0x3967ed + _0x277b93["positions"][_0xdd30e1 + 0x1]),
    );
  for (let _0x593dcc = 0x0; _0x593dcc < _0x277b93["indices"]["length"]; _0x593dcc += 0x3)
    _0x4466d1["push"](
      _0x277b93["indices"][_0x593dcc],
      _0x277b93["indices"][_0x593dcc + 0x2],
      _0x277b93["indices"][_0x593dcc + 0x1],
    );
  return { positions: _0x37a26d, indices: _0x4466d1 };
}
async function ue(_0x5868ae, _0x372a6d, _0x50e0c6 = null) {
  let _0x1b7d9a = G(_0x5868ae, _0x50e0c6),
    _0x51359c = re(_0x5868ae, _0x50e0c6),
    _0x46df11 = await le(_0x51359c, _0x372a6d),
    _0x22ddd1 = structuredClone(_0x5868ae),
    _0x113105 =
      !_0x372a6d["features"]["length"] &&
      (_0x372a6d["outline"]?.["kind"] || "base") === "base" &&
      !(_0x372a6d["outline"]?.["radii"] || [])["some"]((_0x47241c) => Number(_0x47241c) > 0x0);
  if (_0x1b7d9a) {
    if (_0x113105)
      return (delete _0x22ddd1["doorPanelMachining"], { entity: _0x22ddd1, result: _0x46df11 });
    let _0x2ffebd = await ce(
      _0x46df11["polygon"],
      _0x46df11["holes"],
      _0x51359c["depth"],
      _0x1b7d9a["origin"],
      _0x46df11["solidMesh"],
    );
    return (
      (_0x22ddd1["doorPanelMachining"] = {
        version: 0x1,
        partIndex: _0x1b7d9a["partIndex"],
        material: _0x372a6d["material"],
        outline: structuredClone(_0x372a6d["outline"]),
        features: structuredClone(_0x372a6d["features"]),
        base: {
          polygon: _0x51359c["polygon"],
          holes: _0x51359c["holes"],
          depth: _0x51359c["depth"],
        },
        polygon: _0x46df11["polygon"],
        holes: _0x46df11["holes"],
        depth: _0x51359c["depth"],
        pocketOps: _0x46df11["pocketOps"],
        meshPart: _0x2ffebd,
      }),
      { entity: _0x22ddd1, result: _0x46df11 }
    );
  }
  return (
    _0x22ddd1["type"] === "panel" && ((_0x22ddd1["type"] = "face"), delete _0x22ddd1["size"]),
    (_0x22ddd1["polygon"] = _0x46df11["polygon"]),
    (_0x22ddd1["holes"] = _0x46df11["holes"]),
    (_0x22ddd1["depth"] = _0x51359c["depth"]),
    _0x113105
      ? (delete _0x22ddd1["boardMachining"], { entity: _0x22ddd1, result: _0x46df11 })
      : ((_0x22ddd1["boardMachining"] = {
          version: 0x1,
          material: _0x372a6d["material"],
          outline: structuredClone(_0x372a6d["outline"]),
          features: structuredClone(_0x372a6d["features"]),
          base: {
            polygon: _0x51359c["polygon"],
            holes: _0x51359c["holes"],
            depth: _0x51359c["depth"],
          },
          layers: _0x46df11["layers"],
          ...(_0x46df11["solidMesh"] ? { solidMesh: _0x46df11["solidMesh"] } : {}),
          pocketOps: _0x46df11["pocketOps"],
          resultSig: Ot(_0x46df11["polygon"], _0x46df11["holes"], _0x51359c["depth"]),
        }),
        { entity: _0x22ddd1, result: _0x46df11 })
  );
}
async function Oe(_0x4ca853, _0xec304, _0x2dd213) {
  let _0x5bc4c1 = _0x4ca853["state"],
    _0x31868b = _0x5bc4c1["entities"]["find"]((_0x4e488c) => _0x4e488c["id"] === _0xec304);
  if (!_0x31868b) throw Error("板件已不存在");
  if (_0x31868b["locked"]) throw Error("板件已锁定，请先解锁");
  if (!ee(_0x31868b, _0x5bc4c1)) throw Error("当前对象不支持板件加工");
  let { entity: _0x908814, result: _0x3c0ca3 } = await ue(_0x31868b, _0x2dd213, _0x5bc4c1);
  if (_0x4ca853["state"] !== _0x5bc4c1) throw Error("工程已变化，请重新应用");
  return (
    _0x4ca853["transact"]("板件加工", (_0x5350c2) => {
      let _0x47f833 = _0x5350c2["entities"]["findIndex"](
        (_0x1ae3df) => _0x1ae3df["id"] === _0xec304,
      );
      if (_0x47f833 < 0x0) throw Error("板件已删除");
      _0x5350c2["entities"][_0x47f833] = _0x908814;
    }),
    _0x3c0ca3
  );
}
function Re(_0x82a08f) {
  return xt(_0x82a08f) ? structuredClone(_0x82a08f["boardMachining"]["pocketOps"] || []) : [];
}
var $e = Qt;
export {
  O as a,
  ge as b,
  ut as c,
  nt as d,
  Z as e,
  Me as f,
  _t as g,
  be as h,
  we as i,
  ye as j,
  xe as k,
  ct as l,
  gt as m,
  ot as n,
  Bt as o,
  de as p,
  fe as q,
  me as r,
  Ie as s,
  Jt as t,
  Ce as u,
  Zt as v,
  ve as w,
  Gt as x,
  Xe as y,
  Ye as z,
  ee as A,
  xt as B,
  re as C,
  Fe as D,
  yt as E,
  ae as F,
  ue as G,
  Oe as H,
  Re as I,
  $e as J,
};
