// 模块：machining-features
// 职责：加工特征解析（打孔、攻丝、起点/两端攻丝等）
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

function formatTappingSummary(rows_2) {
  let local1 = new Map();
  for (let local2 of rows_2) {
    let local3 =
      new Set(
        (local2.notes || [])
          .filter((arg2) => arg2.includes("攻丝"))
          .map((arg3) =>
            arg3.startsWith("起点")
              ? "A"
              : arg3.startsWith("末端")
                ? "B"
                : null,
          )
          .filter(Boolean),
      ).size ||
      (local2.machiningPlan?.includes("两端攻丝")
        ? 2
        : local2.machiningPlan?.includes("单端攻丝")
          ? 1
          : 0);
    if (!local3) continue;
    let local4 =
      local3 === 2
        ? "两端攻丝"
        : local3 === 1
          ? "单端攻丝"
          : local3 + " 处攻丝";
    local1.set(local4, (local1.get(local4) || 0) + local2.modelQuantity);
  }
  return [...local1].map(([arg4, arg5]) => arg5 + " 根" + arg4).join("；");
}
function normalizeLegacyOverrideSourceKey(sourceKey_2) {
  if (typeof sourceKey_2 != "string") return null;
  let local5 = sourceKey_2.indexOf(":");
  if (
    local5 < 0 ||
    !["profiles", "boards", "accessories"].includes(
      sourceKey_2.slice(0, local5),
    )
  )
    return null;
  try {
    let local6 = JSON.parse(sourceKey_2.slice(local5 + 1));
    if (
      !Array.isArray(local6) ||
      local6.length !== 7 ||
      typeof local6[3] != "string"
    )
      return null;
    let local7 = JSON.parse(local6[3]);
    return !Array.isArray(local7) ||
      local7.length !== 5 ||
      local7[4] !== null ||
      (local7[0] !== "component" &&
        local7[0] !== "panel" &&
        !Array.isArray(local7[0]))
      ? null
      : ((local6[3] = JSON.stringify(local7.slice(0, 4))),
        sourceKey_2.slice(0, local5 + 1) + JSON.stringify(local6));
  } catch {
    return null;
  }
}
function projectProfileSourceKey(sourceKey_3) {
  if (typeof sourceKey_3 != "string" || !sourceKey_3.startsWith("profiles:"))
    return null;
  try {
    let local8 = JSON.parse(sourceKey_3.slice(9));
    return Array.isArray(local8) && local8.length === 7
      ? JSON.stringify(local8.slice(0, -1))
      : null;
  } catch {
    return null;
  }
}
function parseLegacyOverrideSignature(signature) {
  try {
    let [local9, local10, local11] = JSON.parse(signature);
    return Number.isInteger(local9) &&
      Array.isArray(local10) &&
      Array.isArray(local11) &&
      !local11.length &&
      local10.every(
        (arg9) =>
          Array.isArray(arg9) &&
          typeof arg9[0] == "string" &&
          Number.isInteger(arg9[1]) &&
          arg9[1] > 0,
      ) &&
      new Map(local10).size === local10.length &&
      local10.reduce((arg10, arg11) => arg10 + arg11[1], 0) === local9
      ? {
          quantity: local9,
          members: new Map(local10),
        }
      : null;
  } catch {
    return null;
  }
}
function expandLegacyOverrides(summary_2, purchase_2) {
  if (!purchase_2?.overrides?.length)
    return {
      purchase: purchase_2,
      changed: false,
    };
  let local12 = new Map(
      summary_2.rows.map((arg14) => [arg14.sourceKey, arg14]),
    ),
    local13 = new Set(
      purchase_2.overrides
        .filter(
          (arg15) =>
            local12.get(arg15.sourceKey)?.sourceSignature ===
            arg15.sourceSignature,
        )
        .map((arg16) => arg16.sourceKey),
    ),
    local14 = false,
    local15 = purchase_2.overrides.flatMap((arg17) => {
      if (
        local12.get(arg17.sourceKey)?.sourceSignature === arg17.sourceSignature
      )
        return [arg17];
      let local16 = normalizeLegacyOverrideSourceKey(arg17.sourceKey),
        local17 = local12.get(local16);
      if (
        local17 &&
        local17.sourceSignature === arg17.sourceSignature &&
        !local13.has(local16)
      )
        return (
          local13.add(local16),
          (local14 = true),
          [
            {
              ...arg17,
              sourceKey: local16,
            },
          ]
        );
      let local18 = projectProfileSourceKey(arg17.sourceKey),
        local19 = parseLegacyOverrideSignature(arg17.sourceSignature);
      if (!local18 || !local19) return [arg17];
      let local20 = summary_2.sections[0].rows.filter(
        (arg18) =>
          projectProfileSourceKey(arg18.sourceKey) === local18 &&
          !local13.has(arg18.sourceKey) &&
          arg18.members.every((arg19) => local19.members.has(arg19.id)),
      );
      if (local12.has(arg17.sourceKey) && local20.length < 2) return [arg17];
      let local21 = new Map();
      for (let local22 of local20)
        for (let [local23, local24] of local22.memberQuantities)
          local21.set(local23, (local21.get(local23) || 0) + local24);
      if (
        !local20.length ||
        local21.size !== local19.members.size ||
        [...local19.members].some(
          ([arg20, arg21]) => local21.get(arg20) !== arg21,
        ) ||
        local20.reduce((arg22, arg23) => arg22 + arg23.quantity, 0) !==
          local19.quantity ||
        (local20.length > 1 &&
          arg17.quantity !== void 0 &&
          arg17.quantity !== local19.quantity)
      )
        return [arg17];
      for (let local25 of local20) local13.add(local25.sourceKey);
      return (
        (local14 = true),
        local20.map((arg24) => ({
          ...arg17,
          sourceKey: arg24.sourceKey,
          sourceSignature: arg24.sourceSignature,
          quantity: local20.length === 1 ? arg17.quantity : arg24.quantity,
        }))
      );
    });
  return {
    purchase: local14
      ? {
          ...purchase_2,
          overrides: local15,
        }
      : purchase_2,
    changed: local14,
  };
}
function reconcilePurchaseOverrides(summary_3, purchase_3) {
  if (!purchase_3?.overrides?.length)
    return {
      purchase: purchase_3,
      changed: false,
    };
  let local26 = expandLegacyOverrides(summary_3, purchase_3),
    local27 = new Map(
      summary_3.rows.map((arg27) => [arg27.sourceKey, arg27.sourceSignature]),
    ),
    local28 = local26.purchase.overrides.filter(
      (arg28) => local27.get(arg28.sourceKey) === arg28.sourceSignature,
    ),
    local29 =
      local26.changed || local28.length !== local26.purchase.overrides.length;
  return {
    purchase: local29
      ? {
          ...local26.purchase,
          overrides: local28,
        }
      : purchase_3,
    changed: local29,
  };
}
function buildPurchasePlan(summary_4, purchase_4) {
  purchase_4 = expandLegacyOverrides(summary_4, purchase_4).purchase;
  let local30 = new Map(
      (purchase_4?.overrides || []).map((arg31) => [arg31.sourceKey, arg31]),
    ),
    local31 = [],
    local32 = new Set(
      Array.isArray(purchase_4?.removedKeys) ? purchase_4.removedKeys : [],
    ),
    local33 = 0,
    local34 = [],
    local35 = summary_4.sections.map((arg32) => ({
      ...arg32,
      rows: arg32.rows
        .filter((arg33) =>
          local32.has(arg33.sourceKey) ? (local33++, false) : true,
        )
        .map((arg34) => {
          let local42 = local30.get(arg34.sourceKey),
            local43 =
              !!local42 && local42.sourceSignature !== arg34.sourceSignature;
          local43 &&
            (local31.push(
              "位置 " + arg34.position + " 的采购设置来源已变化，需重新核对",
            ),
            local34.push({
              item: local42,
              reason: "模型数量或来源已变化",
              position: arg34.position,
            }));
          let local44 = local42 && !local43 ? local42 : null;
          return {
            ...arg34,
            modelQuantity: arg34.quantity,
            modelUnit: arg34.unit,
            purchaseQuantity: local44?.quantity ?? arg34.quantity,
            quantity: local44?.quantity ?? arg34.quantity,
            unit: local44?.unit || arg34.unit,
            purchaseName: local44?.name,
            purchaseSpec: local44?.spec,
            wallThicknessMm: local44?.wallThicknessMm,
            color: local44?.color,
            remark: local44?.remark ?? "",
            purchaseStale: local43,
            manualPurchase: false,
          };
        }),
    })),
    local36 = local35.find((arg35) => arg35.key === "profiles"),
    local37 = new Map();
  for (let local45 of local36.rows) {
    let local46 = JSON.stringify([
      local45.code,
      local45.stockName,
      local45.lengthMm,
      local45.material,
      local45.wallThicknessMm ?? null,
      local45.color ?? null,
      local45.purchaseName || "",
      local45.purchaseSpec || "",
      local45.unit,
    ]);
    local37.has(local46) ||
      local37.set(local46, {
        ...local45,
        sourceRows: [],
        members: [],
        modelQuantity: 0,
        quantity: 0,
      });
    let local47 = local37.get(local46);
    (local47.sourceRows.push(local45),
      local47.members.push(...local45.members),
      (local47.modelQuantity += local45.modelQuantity),
      (local47.quantity += local45.quantity));
  }
  local36.rows = [...local37.values()].map((arg36) => ({
    ...arg36,
    remark: [
      ...new Set(arg36.sourceRows.map((arg37) => arg37.remark).filter(Boolean)),
    ].join("；"),
    note: [
      ...new Set(arg36.sourceRows.map((arg38) => arg38.note).filter(Boolean)),
    ].join("；"),
    relatedParts:
      [
        ...new Set(
          arg36.sourceRows
            .flatMap((arg39) => arg39.relatedParts.split("、"))
            .filter((arg40) => arg40 !== "未关联"),
        ),
      ].join("、") || "未关联",
    tapSummary: formatTappingSummary(arg36.sourceRows),
  }));
  for (let local48 of local35.filter((arg41) => arg41.key !== "profiles")) {
    let local49 = new Map();
    for (let local50 of local48.rows) {
      let local51 = ["drawer-rail-screw", "drawer-rail-t-nut"].includes(
          local50.kind,
        )
          ? local50.code.replace(/-(?:cabinet|drawer)-/, "-")
          : local50.code,
        local52 =
          local51 && local51 !== "—" && local51 !== "手填"
            ? local51
            : JSON.stringify([local50.kind, local50.name]),
        local53 = JSON.stringify([
          local52,
          local50.material,
          local50.boardSizeMm || null,
          local50.areaMm2 ?? null,
          local50.lengthMm ?? null,
          local50.accessorySpec || null,
          local50.accessorySeries || null,
          local50.accessoryThread || null,
          local50.unit,
          local50.purchaseName || "",
          local50.purchaseSpec || "",
          local50.wallThicknessMm ?? null,
          local50.color || "",
        ]);
      local49.has(local53) ||
        local49.set(local53, {
          ...local50,
          code: local51,
          sourceRows: [],
          members: [],
          records: [],
          modelQuantity: 0,
          quantity: 0,
        });
      let local54 = local49.get(local53);
      (local54.sourceRows.push(local50),
        local54.members.push(...local50.members),
        local54.records.push(...local50.records),
        (local54.modelQuantity += local50.modelQuantity),
        (local54.quantity += local50.quantity));
    }
    local48.rows = [...local49.values()].map((arg42) => ({
      ...arg42,
      status:
        arg42.sourceRows.find((arg43) => arg43.status === "待核实")?.status ||
        arg42.status,
      purchaseStale: arg42.sourceRows.some((arg44) => arg44.purchaseStale),
      remark: [
        ...new Set(
          arg42.sourceRows.map((arg45) => arg45.remark).filter(Boolean),
        ),
      ].join("；"),
      note: [
        ...new Set(arg42.sourceRows.map((arg46) => arg46.note).filter(Boolean)),
      ].join("；"),
      relatedParts:
        [
          ...new Set(
            arg42.sourceRows
              .flatMap((arg47) => arg47.relatedParts.split("、"))
              .filter((arg48) => arg48 !== "未关联"),
          ),
        ].join("、") || "未关联",
    }));
  }
  let local38 = local35.find((arg49) => arg49.key === "accessories");
  for (let [local55, local56] of (purchase_4?.items || []).entries())
    local38.rows.push({
      section: "accessories",
      position: "自" + (local55 + 1),
      sourceKey: "manual:" + local56.id,
      sourceSignature: local56.id,
      code: "手填",
      name: local56.name,
      material: "采购手填",
      unit: local56.unit,
      quantity: local56.quantity,
      modelQuantity: 0,
      modelUnit: "",
      purchaseQuantity: local56.quantity,
      purchaseName: local56.name,
      purchaseSpec: local56.spec,
      wallThicknessMm: local56.wallThicknessMm,
      color: local56.color,
      remark: local56.remark ?? "",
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
      manualPurchase: true,
    });
  let local39 = new Set(summary_4.rows.map((arg50) => arg50.sourceKey));
  for (let local57 of purchase_4?.overrides || [])
    local39.has(local57.sourceKey) ||
      (local31.push(
        "采购设置“" +
          String(local57.name || local57.spec || "未命名").slice(0, 80) +
          "”的模型来源已删除或规格改变，需复核或删除",
      ),
      local34.push({
        item: local57,
        reason: "模型来源已删除或规格改变",
      }));
  for (let local58 of local35)
    local58.subtotal = local58.rows.reduce(
      (arg51, arg52) => arg51 + arg52.quantity,
      0,
    );
  let local40 = local35.flatMap((arg53) => arg53.rows),
    local41 = {
      ...summary_4.summary,
      types: local40.length,
      totalPieces: local40.reduce((arg54, arg55) => arg54 + arg55.quantity, 0),
      profilePieces: local35[0].subtotal,
      accessoryPieces: local35[1].subtotal,
      boardPieces: local35[2].subtotal,
      profileMeters:
        local35[0].rows.reduce(
          (arg56, arg57) => arg56 + arg57.quantity * (arg57.lengthMm || 0),
          0,
        ) / 1000,
    };
  return {
    ...summary_4,
    sections: local35,
    rows: local40,
    summary: local41,
    modelSummary: summary_4.summary,
    cuttingSource: "模型用量",
    purchaseIssues: local31,
    unresolvedOverrides: local34,
    removedCount: local33,
  };
}
export { reconcilePurchaseOverrides, buildPurchasePlan };
