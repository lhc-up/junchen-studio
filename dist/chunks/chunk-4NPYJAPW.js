function K(_0x3c6d64) {
  let _0x5339a0 = new Map();
  for (let _0x4e0568 of _0x3c6d64) {
    let _0xef4eeb =
      new Set(
        (_0x4e0568["notes"] || [])
          ["filter"]((_0x276735) => _0x276735["includes"]("攻丝"))
          ["map"]((_0x7755e8) =>
            _0x7755e8["startsWith"]("起点") ? "A" : _0x7755e8["startsWith"]("末端") ? "B" : null,
          )
          ["filter"](Boolean),
      )["size"] ||
      (_0x4e0568["machiningPlan"]?.["includes"]("两端攻丝")
        ? 0x2
        : _0x4e0568["machiningPlan"]?.["includes"]("单端攻丝")
          ? 0x1
          : 0x0);
    if (!_0xef4eeb) continue;
    let _0x5bfdea =
      _0xef4eeb === 0x2 ? "两端攻丝" : _0xef4eeb === 0x1 ? "单端攻丝" : _0xef4eeb + "\x20处攻丝";
    _0x5339a0["set"](_0x5bfdea, (_0x5339a0["get"](_0x5bfdea) || 0x0) + _0x4e0568["modelQuantity"]);
  }
  return [..._0x5339a0]
    ["map"](([_0x334227, _0x3b6c90]) => _0x3b6c90 + "\x20根" + _0x334227)
    ["join"]("；");
}
function v(_0x368078) {
  if (typeof _0x368078 != "string") return null;
  let _0xa87068 = _0x368078["indexOf"](":");
  if (
    _0xa87068 < 0x0 ||
    !["profiles", "boards", "accessories"]["includes"](_0x368078["slice"](0x0, _0xa87068))
  )
    return null;
  try {
    let _0x204469 = JSON["parse"](_0x368078["slice"](_0xa87068 + 0x1));
    if (
      !Array["isArray"](_0x204469) ||
      _0x204469["length"] !== 0x7 ||
      typeof _0x204469[0x3] != "string"
    )
      return null;
    let _0x362b45 = JSON["parse"](_0x204469[0x3]);
    return !Array["isArray"](_0x362b45) ||
      _0x362b45["length"] !== 0x5 ||
      _0x362b45[0x4] !== null ||
      (_0x362b45[0x0] !== "component" &&
        _0x362b45[0x0] !== "panel" &&
        !Array["isArray"](_0x362b45[0x0]))
      ? null
      : ((_0x204469[0x3] = JSON["stringify"](_0x362b45["slice"](0x0, 0x4))),
        _0x368078["slice"](0x0, _0xa87068 + 0x1) + JSON["stringify"](_0x204469));
  } catch {
    return null;
  }
}
function M(_0x1598bf) {
  if (typeof _0x1598bf != "string" || !_0x1598bf["startsWith"]("profiles:")) return null;
  try {
    let _0x35c1f9 = JSON["parse"](_0x1598bf["slice"](0x9));
    return Array["isArray"](_0x35c1f9) && _0x35c1f9["length"] === 0x7
      ? JSON["stringify"](_0x35c1f9["slice"](0x0, -0x1))
      : null;
  } catch {
    return null;
  }
}
function N(_0x41a78e) {
  try {
    let [_0x52f423, _0x3ae309, _0x4ec569] = JSON["parse"](_0x41a78e);
    return Number["isInteger"](_0x52f423) &&
      Array["isArray"](_0x3ae309) &&
      Array["isArray"](_0x4ec569) &&
      !_0x4ec569["length"] &&
      _0x3ae309["every"](
        (_0x1540da) =>
          Array["isArray"](_0x1540da) &&
          typeof _0x1540da[0x0] == "string" &&
          Number["isInteger"](_0x1540da[0x1]) &&
          _0x1540da[0x1] > 0x0,
      ) &&
      new Map(_0x3ae309)["size"] === _0x3ae309["length"] &&
      _0x3ae309["reduce"]((_0x5629a1, _0x175ddb) => _0x5629a1 + _0x175ddb[0x1], 0x0) === _0x52f423
      ? { quantity: _0x52f423, members: new Map(_0x3ae309) }
      : null;
  } catch {
    return null;
  }
}
function q(_0x5ac9e8, _0x35538a) {
  if (!_0x35538a?.["overrides"]?.["length"]) return { purchase: _0x35538a, changed: !0x1 };
  let _0x145bce = new Map(
      _0x5ac9e8["rows"]["map"]((_0x53ee26) => [_0x53ee26["sourceKey"], _0x53ee26]),
    ),
    _0x5cefe0 = new Set(
      _0x35538a["overrides"]
        ["filter"](
          (_0x2d1e5d) =>
            _0x145bce["get"](_0x2d1e5d["sourceKey"])?.["sourceSignature"] ===
            _0x2d1e5d["sourceSignature"],
        )
        ["map"]((_0x429cf6) => _0x429cf6["sourceKey"]),
    ),
    _0x5efc96 = !0x1,
    _0x318e8c = _0x35538a["overrides"]["flatMap"]((_0x496393) => {
      if (
        _0x145bce["get"](_0x496393["sourceKey"])?.["sourceSignature"] ===
        _0x496393["sourceSignature"]
      )
        return [_0x496393];
      let _0x4191cd = v(_0x496393["sourceKey"]),
        _0x3bd594 = _0x145bce["get"](_0x4191cd);
      if (
        _0x3bd594 &&
        _0x3bd594["sourceSignature"] === _0x496393["sourceSignature"] &&
        !_0x5cefe0["has"](_0x4191cd)
      )
        return (
          _0x5cefe0["add"](_0x4191cd),
          (_0x5efc96 = !0x0),
          [{ ..._0x496393, sourceKey: _0x4191cd }]
        );
      let _0x3669a8 = M(_0x496393["sourceKey"]),
        _0x1857c3 = N(_0x496393["sourceSignature"]);
      if (!_0x3669a8 || !_0x1857c3) return [_0x496393];
      let _0x59a455 = _0x5ac9e8["sections"][0x0]["rows"]["filter"](
        (_0x2ccd78) =>
          M(_0x2ccd78["sourceKey"]) === _0x3669a8 &&
          !_0x5cefe0["has"](_0x2ccd78["sourceKey"]) &&
          _0x2ccd78["members"]["every"]((_0x483e43) =>
            _0x1857c3["members"]["has"](_0x483e43["id"]),
          ),
      );
      if (_0x145bce["has"](_0x496393["sourceKey"]) && _0x59a455["length"] < 0x2) return [_0x496393];
      let _0x377f1e = new Map();
      for (let _0x23743f of _0x59a455)
        for (let [_0x31edfb, _0x185ac4] of _0x23743f["memberQuantities"])
          _0x377f1e["set"](_0x31edfb, (_0x377f1e["get"](_0x31edfb) || 0x0) + _0x185ac4);
      if (
        !_0x59a455["length"] ||
        _0x377f1e["size"] !== _0x1857c3["members"]["size"] ||
        [..._0x1857c3["members"]]["some"](
          ([_0x128e61, _0x303cf2]) => _0x377f1e["get"](_0x128e61) !== _0x303cf2,
        ) ||
        _0x59a455["reduce"]((_0xfa7129, _0x3b0be1) => _0xfa7129 + _0x3b0be1["quantity"], 0x0) !==
          _0x1857c3["quantity"] ||
        (_0x59a455["length"] > 0x1 &&
          _0x496393["quantity"] !== void 0x0 &&
          _0x496393["quantity"] !== _0x1857c3["quantity"])
      )
        return [_0x496393];
      for (let _0x9ae33c of _0x59a455) _0x5cefe0["add"](_0x9ae33c["sourceKey"]);
      return (
        (_0x5efc96 = !0x0),
        _0x59a455["map"]((_0x4f04ce) => ({
          ..._0x496393,
          sourceKey: _0x4f04ce["sourceKey"],
          sourceSignature: _0x4f04ce["sourceSignature"],
          quantity: _0x59a455["length"] === 0x1 ? _0x496393["quantity"] : _0x4f04ce["quantity"],
        }))
      );
    });
  return {
    purchase: _0x5efc96 ? { ..._0x35538a, overrides: _0x318e8c } : _0x35538a,
    changed: _0x5efc96,
  };
}
function k(_0x2af373, _0xeee884) {
  if (!_0xeee884?.["overrides"]?.["length"]) return { purchase: _0xeee884, changed: !0x1 };
  let _0x30f054 = q(_0x2af373, _0xeee884),
    _0x13d4b1 = new Map(
      _0x2af373["rows"]["map"]((_0x52e0d1) => [
        _0x52e0d1["sourceKey"],
        _0x52e0d1["sourceSignature"],
      ]),
    ),
    _0xaa6a0a = _0x30f054["purchase"]["overrides"]["filter"](
      (_0x30c755) => _0x13d4b1["get"](_0x30c755["sourceKey"]) === _0x30c755["sourceSignature"],
    ),
    _0x414a22 =
      _0x30f054["changed"] || _0xaa6a0a["length"] !== _0x30f054["purchase"]["overrides"]["length"];
  return {
    purchase: _0x414a22 ? { ..._0x30f054["purchase"], overrides: _0xaa6a0a } : _0xeee884,
    changed: _0x414a22,
  };
}
function A(_0x556ecc, _0x35bae3) {
  _0x35bae3 = q(_0x556ecc, _0x35bae3)["purchase"];
  let _0x1220e2 = new Map(
      (_0x35bae3?.["overrides"] || [])["map"]((_0x51e7d4) => [_0x51e7d4["sourceKey"], _0x51e7d4]),
    ),
    _0x4586f0 = [],
    _0x7d2cac = new Set(
      Array["isArray"](_0x35bae3?.["removedKeys"]) ? _0x35bae3["removedKeys"] : [],
    ),
    _0xd010e1 = 0x0,
    _0x40a684 = [],
    _0x5b0536 = _0x556ecc["sections"]["map"]((_0x34c6f4) => ({
      ..._0x34c6f4,
      rows: _0x34c6f4["rows"]
        ["filter"]((_0x5cbe1b) =>
          _0x7d2cac["has"](_0x5cbe1b["sourceKey"]) ? (_0xd010e1++, !0x1) : !0x0,
        )
        ["map"]((_0x2e24f6) => {
          let _0x288938 = _0x1220e2["get"](_0x2e24f6["sourceKey"]),
            _0x411651 =
              !!_0x288938 && _0x288938["sourceSignature"] !== _0x2e24f6["sourceSignature"];
          _0x411651 &&
            (_0x4586f0["push"](
              "位置\x20" + _0x2e24f6["position"] + "\x20的采购设置来源已变化，需重新核对",
            ),
            _0x40a684["push"]({
              item: _0x288938,
              reason: "模型数量或来源已变化",
              position: _0x2e24f6["position"],
            }));
          let _0xd54f1f = _0x288938 && !_0x411651 ? _0x288938 : null;
          return {
            ..._0x2e24f6,
            modelQuantity: _0x2e24f6["quantity"],
            modelUnit: _0x2e24f6["unit"],
            purchaseQuantity: _0xd54f1f?.["quantity"] ?? _0x2e24f6["quantity"],
            quantity: _0xd54f1f?.["quantity"] ?? _0x2e24f6["quantity"],
            unit: _0xd54f1f?.["unit"] || _0x2e24f6["unit"],
            purchaseName: _0xd54f1f?.["name"],
            purchaseSpec: _0xd54f1f?.["spec"],
            wallThicknessMm: _0xd54f1f?.["wallThicknessMm"],
            color: _0xd54f1f?.["color"],
            remark: _0xd54f1f?.["remark"] ?? "",
            purchaseStale: _0x411651,
            manualPurchase: !0x1,
          };
        }),
    })),
    _0x50696c = _0x5b0536["find"]((_0x4b7819) => _0x4b7819["key"] === "profiles"),
    _0x44bcab = new Map();
  for (let _0x1b8c06 of _0x50696c["rows"]) {
    let _0x2ddef4 = JSON["stringify"]([
      _0x1b8c06["code"],
      _0x1b8c06["stockName"],
      _0x1b8c06["lengthMm"],
      _0x1b8c06["material"],
      _0x1b8c06["wallThicknessMm"] ?? null,
      _0x1b8c06["color"] ?? null,
      _0x1b8c06["purchaseName"] || "",
      _0x1b8c06["purchaseSpec"] || "",
      _0x1b8c06["unit"],
    ]);
    _0x44bcab["has"](_0x2ddef4) ||
      _0x44bcab["set"](_0x2ddef4, {
        ..._0x1b8c06,
        sourceRows: [],
        members: [],
        modelQuantity: 0x0,
        quantity: 0x0,
      });
    let _0x39b23d = _0x44bcab["get"](_0x2ddef4);
    (_0x39b23d["sourceRows"]["push"](_0x1b8c06),
      _0x39b23d["members"]["push"](..._0x1b8c06["members"]),
      (_0x39b23d["modelQuantity"] += _0x1b8c06["modelQuantity"]),
      (_0x39b23d["quantity"] += _0x1b8c06["quantity"]));
  }
  _0x50696c["rows"] = [..._0x44bcab["values"]()]["map"]((_0x5332f8) => ({
    ..._0x5332f8,
    remark: [
      ...new Set(
        _0x5332f8["sourceRows"]["map"]((_0x5ba7f8) => _0x5ba7f8["remark"])["filter"](Boolean),
      ),
    ]["join"]("；"),
    note: [
      ...new Set(
        _0x5332f8["sourceRows"]["map"]((_0x421995) => _0x421995["note"])["filter"](Boolean),
      ),
    ]["join"]("；"),
    relatedParts:
      [
        ...new Set(
          _0x5332f8["sourceRows"]
            ["flatMap"]((_0x58c361) => _0x58c361["relatedParts"]["split"]("、"))
            ["filter"]((_0x19fcc7) => _0x19fcc7 !== "未关联"),
        ),
      ]["join"]("、") || "未关联",
    tapSummary: K(_0x5332f8["sourceRows"]),
  }));
  for (let _0x50412f of _0x5b0536["filter"]((_0x1f90c7) => _0x1f90c7["key"] !== "profiles")) {
    let _0x208914 = new Map();
    for (let _0x2f27d5 of _0x50412f["rows"]) {
      let _0x168d29 = ["drawer-rail-screw", "drawer-rail-t-nut"]["includes"](_0x2f27d5["kind"])
          ? _0x2f27d5["code"]["replace"](/-(?:cabinet|drawer)-/, "-")
          : _0x2f27d5["code"],
        _0x458ce8 =
          _0x168d29 && _0x168d29 !== "—" && _0x168d29 !== "手填"
            ? _0x168d29
            : JSON["stringify"]([_0x2f27d5["kind"], _0x2f27d5["name"]]),
        _0x478f29 = JSON["stringify"]([
          _0x458ce8,
          _0x2f27d5["material"],
          _0x2f27d5["boardSizeMm"] || null,
          _0x2f27d5["areaMm2"] ?? null,
          _0x2f27d5["lengthMm"] ?? null,
          _0x2f27d5["accessorySpec"] || null,
          _0x2f27d5["accessorySeries"] || null,
          _0x2f27d5["accessoryThread"] || null,
          _0x2f27d5["unit"],
          _0x2f27d5["purchaseName"] || "",
          _0x2f27d5["purchaseSpec"] || "",
          _0x2f27d5["wallThicknessMm"] ?? null,
          _0x2f27d5["color"] || "",
        ]);
      _0x208914["has"](_0x478f29) ||
        _0x208914["set"](_0x478f29, {
          ..._0x2f27d5,
          code: _0x168d29,
          sourceRows: [],
          members: [],
          records: [],
          modelQuantity: 0x0,
          quantity: 0x0,
        });
      let _0x40ff68 = _0x208914["get"](_0x478f29);
      (_0x40ff68["sourceRows"]["push"](_0x2f27d5),
        _0x40ff68["members"]["push"](..._0x2f27d5["members"]),
        _0x40ff68["records"]["push"](..._0x2f27d5["records"]),
        (_0x40ff68["modelQuantity"] += _0x2f27d5["modelQuantity"]),
        (_0x40ff68["quantity"] += _0x2f27d5["quantity"]));
    }
    _0x50412f["rows"] = [..._0x208914["values"]()]["map"]((_0x58dfd7) => ({
      ..._0x58dfd7,
      status:
        _0x58dfd7["sourceRows"]["find"]((_0x389802) => _0x389802["status"] === "待核实")?.[
          "status"
        ] || _0x58dfd7["status"],
      purchaseStale: _0x58dfd7["sourceRows"]["some"]((_0x51320e) => _0x51320e["purchaseStale"]),
      remark: [
        ...new Set(
          _0x58dfd7["sourceRows"]["map"]((_0x4ccfb3) => _0x4ccfb3["remark"])["filter"](Boolean),
        ),
      ]["join"]("；"),
      note: [
        ...new Set(
          _0x58dfd7["sourceRows"]["map"]((_0x8bfe5) => _0x8bfe5["note"])["filter"](Boolean),
        ),
      ]["join"]("；"),
      relatedParts:
        [
          ...new Set(
            _0x58dfd7["sourceRows"]
              ["flatMap"]((_0xa9ba93) => _0xa9ba93["relatedParts"]["split"]("、"))
              ["filter"]((_0x544c67) => _0x544c67 !== "未关联"),
          ),
        ]["join"]("、") || "未关联",
    }));
  }
  let _0x572a64 = _0x5b0536["find"]((_0x5249da) => _0x5249da["key"] === "accessories");
  for (let [_0x16c5d1, _0x1aa8af] of (_0x35bae3?.["items"] || [])["entries"]())
    _0x572a64["rows"]["push"]({
      section: "accessories",
      position: "自" + (_0x16c5d1 + 0x1),
      sourceKey: "manual:" + _0x1aa8af["id"],
      sourceSignature: _0x1aa8af["id"],
      code: "手填",
      name: _0x1aa8af["name"],
      material: "采购手填",
      unit: _0x1aa8af["unit"],
      quantity: _0x1aa8af["quantity"],
      modelQuantity: 0x0,
      modelUnit: "",
      purchaseQuantity: _0x1aa8af["quantity"],
      purchaseName: _0x1aa8af["name"],
      purchaseSpec: _0x1aa8af["spec"],
      wallThicknessMm: _0x1aa8af["wallThicknessMm"],
      color: _0x1aa8af["color"],
      remark: _0x1aa8af["remark"] ?? "",
      relatedParts: "无模型关联",
      note: "采购手填项；不生成模型、加工图或安装步骤",
      status: "手填",
      lengthMm: null,
      kind: "manual",
      notes: ["采购手填"],
      members: [],
      memberQuantities: new Map(),
      records: [],
      recordQuantities: new Map(),
      manualPurchase: !0x0,
    });
  let _0x51e26e = new Set(_0x556ecc["rows"]["map"]((_0x319006) => _0x319006["sourceKey"]));
  for (let _0x21410c of _0x35bae3?.["overrides"] || [])
    _0x51e26e["has"](_0x21410c["sourceKey"]) ||
      (_0x4586f0["push"](
        "采购设置“" +
          String(_0x21410c["name"] || _0x21410c["spec"] || "未命名")["slice"](0x0, 0x50) +
          "”的模型来源已删除或规格改变，需复核或删除",
      ),
      _0x40a684["push"]({ item: _0x21410c, reason: "模型来源已删除或规格改变" }));
  for (let _0x5c7019 of _0x5b0536)
    _0x5c7019["subtotal"] = _0x5c7019["rows"]["reduce"](
      (_0x5a1456, _0x1b6865) => _0x5a1456 + _0x1b6865["quantity"],
      0x0,
    );
  let _0xcc17b8 = _0x5b0536["flatMap"]((_0x328fea) => _0x328fea["rows"]),
    _0x364484 = {
      ..._0x556ecc["summary"],
      types: _0xcc17b8["length"],
      totalPieces: _0xcc17b8["reduce"](
        (_0x1c87c4, _0x39be79) => _0x1c87c4 + _0x39be79["quantity"],
        0x0,
      ),
      profilePieces: _0x5b0536[0x0]["subtotal"],
      accessoryPieces: _0x5b0536[0x1]["subtotal"],
      boardPieces: _0x5b0536[0x2]["subtotal"],
      profileMeters:
        _0x5b0536[0x0]["rows"]["reduce"](
          (_0x2b6cca, _0x2d4aa1) =>
            _0x2b6cca + _0x2d4aa1["quantity"] * (_0x2d4aa1["lengthMm"] || 0x0),
          0x0,
        ) / 0x3e8,
    };
  return {
    ..._0x556ecc,
    sections: _0x5b0536,
    rows: _0xcc17b8,
    summary: _0x364484,
    modelSummary: _0x556ecc["summary"],
    cuttingSource: "模型用量",
    purchaseIssues: _0x4586f0,
    unresolvedOverrides: _0x40a684,
    removedCount: _0xd010e1,
  };
}
export { k as a, A as b };
