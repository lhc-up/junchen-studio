// 模块：machining-plan
// 职责：型材加工计划、加工图与导出
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { computeProfileCatalogBom as profileCatalog_computeProfileCatalogBom } from "../features/profile-catalog.js";
import {
  c as hardwareGeometry_c,
  d as hardwareGeometry_d,
  h as hardwareGeometry_h,
  v as hardwareGeometry_v,
} from "../features/hardware-geometry.js";
import {
  canPreviewReports as reportAccess_canPreviewReports,
  showReportExportRequiredDialog as reportAccess_showReportExportRequiredDialog,
  runReportExport as reportAccess_runReportExport,
} from "../core/report-access.js";
import { a as panelGeometry_a } from "../features/panel-geometry.js";
import { openNativeReportWindow as reportStyles_openNativeReportWindow } from "../core/report-styles.js";
import { enhanceDialogWindow as dialogUtils_enhanceDialogWindow } from "../core/dialog-utils.js";
import {
  H as geometryCore_H,
  ra as geometryCore_ra,
  sa as geometryCore_sa,
} from "../geometry/geometry-core.js";
function export_a(arg1, arg2) {
  if (arg2 === void 0) return arg1.connections || [];
  let local1 = new Set(arg2),
    local2 = (arg1.connections || []).filter((arg3) => local1.has(arg3.id));
  if (
    !local1.size ||
    local2.length !== local1.size ||
    local2.some((arg4) => arg4.purpose !== "machining-plan")
  )
    throw Error("所选连接加工记录缺失或类型不一致");
  return local2;
}
function fn1(arg5, arg6, arg7) {
  if (arg5.kind === "tapAnnotation") return null;
  let local3 =
    arg5.face ||
    {
      "-1,0,0": "A",
      "0,-1,0": "B",
      "1,0,0": "C",
      "0,1,0": "D",
    }[arg5.localAxis.join(",")];
  if (arg7 === local3) return "entry";
  let local4 = {
      A: "C",
      B: "D",
      C: "A",
      D: "B",
    }[local3],
    local5 = ["A", "C"].includes(local3) ? 0 : 1;
  if (arg7 !== local4) return null;
  let local6 =
      arg5.localOrigin[local5] + arg5.localAxis[local5] * arg5.parameters.depth,
    local7 = ["A", "B"].includes(local3) ? arg6.min[local5] : arg6.max[local5];
  return arg5.localAxis[local5] * (local6 - local7) >= -0.001 ? "exit" : null;
}
function export_b(
  arg8,
  { recordIds: arg9, ownerIds: arg10, recipes: arg11 } = {},
) {
  let local8 = arg9 !== void 0 || arg10 !== void 0,
    local9 = export_a(arg8, arg9),
    local10 = new Map(arg8.entities.map((arg12) => [arg12.id, arg12])),
    local11 = local8 ? new Set(arg10 || []) : null;
  if (arg10 !== void 0)
    for (let local23 of local11) {
      let local24 = local10.get(local23);
      if (!local24 || arg8.definitions[local24.componentId]?.kind !== "profile")
        throw Error("所选型材 " + local23 + " 不存在或类型无效");
    }
  if (arg9 !== void 0) {
    for (let local25 of local9)
      for (let local26 of local25.machining || [])
        local11.add(local26.ownerEntityId);
  }
  if (local11 && !local11.size) throw Error("所选型材没有可出图的加工记录");
  let local12 = local11
      ? (arg8.connections || []).filter((arg13) =>
          (arg13.machining || []).some((arg14) =>
            local11.has(arg14.ownerEntityId),
          ),
        )
      : local9,
    local13 = arg11
      ? hardwareGeometry_v(
          arg8,
          arg11,
          local11
            ? {
                ownerIds: [...local11],
              }
            : {},
        )
      : {
          operations: local12.flatMap((arg15) => arg15.machining || []),
          issues: [],
        };
  if (local13.issues.length)
    throw Error(
      local13.issues
        .map(
          (arg16) =>
            (arg16.partNumber ||
              local10.get(arg16.ownerEntityId)?.partNumber ||
              "连接加工") +
            "：" +
            arg16.reason,
        )
        .join("；"),
    );
  let local14 = new Map();
  for (let local27 of local13.operations) {
    if (
      ![
        "tapAnnotation",
        "counterbore",
        "crossBlind",
        "accessHole",
        "throughHole",
      ].includes(local27.kind)
    )
      continue;
    let local28 = local10.get(local27.ownerEntityId);
    if (!local28) throw Error("加工记录的所属型材不存在");
    (local14.has(local28.id) ||
      local14.set(local28.id, {
        owner: local28,
        operations: [],
      }),
      local14.get(local28.id).operations.push(local27));
  }
  if (arg10 !== void 0)
    for (let local29 of local11) {
      let local30 = local10.get(local29);
      local30 &&
        arg8.definitions[local30.componentId]?.kind === "profile" &&
        !local14.has(local29) &&
        local14.set(local29, {
          owner: local30,
          operations: [],
        });
    }
  for (let local31 of arg8.entities)
    local31.hidden ||
      arg8.definitions[local31.componentId]?.kind !== "profile" ||
      (local11 && !local11.has(local31.id)) ||
      (hardwareGeometry_c(local31.endSlices) &&
        !local14.has(local31.id) &&
        local14.set(local31.id, {
          owner: local31,
          operations: [],
        }));
  if (!local14.size)
    throw Error(
      local8
        ? "所选连接没有可出图的加工记录"
        : "工程中没有已安装连接件的加工标注",
    );
  let local15 = [...local14.values()]
      .sort((arg17, arg18) =>
        String(arg17.owner.partNumber).localeCompare(
          String(arg18.owner.partNumber),
        ),
      )
      .map(({ owner: arg19, operations: arg20 }) => {
        let local32 = arg8.definitions[arg19.componentId];
        if (
          !local32?.bounds ||
          !Number.isFinite(arg19.length) ||
          arg19.length <= 0 ||
          !arg19.partNumber
        )
          throw Error("加工图缺少型材编号、长度或截面尺寸");
        let local33 = local32.bounds,
          local34 = local33.min,
          local35 = local33.size;
        if (
          !Array.isArray(local34) ||
          !Array.isArray(local35) ||
          ![...local34, ...local35].every(Number.isFinite) ||
          local35[0] <= 0 ||
          local35[1] <= 0
        )
          throw Error("型材截面尺寸无效");
        for (let local36 of arg20)
          if (local36.kind === "tapAnnotation") {
            if (
              !["A", "B"].includes(local36.end) ||
              !Array.isArray(local36.localXY) ||
              local36.localXY.length !== 2 ||
              !local36.localXY.every(Number.isFinite) ||
              !local36.thread ||
              !Number.isFinite(local36.effectiveDepthMm) ||
              local36.effectiveDepthMm <= 0
            )
              throw Error("攻丝标注缺少端面、坐标、螺纹或深度");
          } else {
            let local37 = local36.parameters;
            if (
              !Array.isArray(local36.localOrigin) ||
              local36.localOrigin.length !== 3 ||
              !local36.localOrigin.every(Number.isFinite) ||
              !Array.isArray(local36.localAxis) ||
              local36.localAxis.length !== 3 ||
              !local36.localAxis.every(Number.isFinite) ||
              !local37 ||
              ![local37.diameter, local37.depth].every(
                (arg21) => Number.isFinite(arg21) && arg21 > 0,
              ) ||
              (!["accessHole", "throughHole"].includes(local36.kind) &&
                ![local37.secondDiameter, local37.secondDepth].every(
                  (arg22) => Number.isFinite(arg22) && arg22 > 0,
                ))
            )
              throw Error("切孔记录缺少真实孔径、深度、坐标或孔轴");
            let local38 =
              (local36.endAnchor ? arg19.length : 0) + local36.localOrigin[2];
            if (local38 < 0 || local38 > arg19.length)
              throw Error(
                arg19.partNumber +
                  " 的 " +
                  (arg20.indexOf(local36) + 1) +
                  " 号孔超出型材长度，局部 Z=" +
                  local38,
              );
          }
        return {
          owner: arg19,
          definition: local32,
          operations: arg20,
        };
      }),
    fn58 = (arg23) => Number(arg23).toFixed(6),
    fn59 = (arg24, arg25) =>
      arg24.kind === "tapAnnotation"
        ? [
            "tap",
            arg24.end,
            arg24.localXY.map(fn58),
            arg24.thread,
            fn58(arg24.effectiveDepthMm),
            arg24.pilotDiameterMm ?? null,
          ]
        : [
            arg24.kind,
            arg24.face ||
              {
                "-1,0,0": "A",
                "0,-1,0": "B",
                "1,0,0": "C",
                "0,1,0": "D",
              }[arg24.localAxis.join(",")] ||
              null,
            [
              arg24.localOrigin[0],
              arg24.localOrigin[1],
              (arg24.endAnchor ? arg25 : 0) + arg24.localOrigin[2],
            ].map(fn58),
            arg24.localAxis.map(fn58),
            fn58(arg24.parameters.diameter),
            fn58(arg24.parameters.depth),
            arg24.parameters.secondDiameter == null
              ? null
              : fn58(arg24.parameters.secondDiameter),
            arg24.parameters.secondDepth == null
              ? null
              : fn58(arg24.parameters.secondDepth),
          ],
    local16 = new Map();
  for (let local39 of local15) {
    let local40 = JSON.stringify([
        local39.owner.componentId,
        fn58(local39.owner.length),
        hardwareGeometry_c(local39.owner.endSlices) || null,
        local39.operations
          .map((arg26) => fn59(arg26, local39.owner.length))
          .map(JSON.stringify)
          .sort(),
      ]),
      local41 = local16.get(local40);
    local41
      ? (local41.memberIds.push(local39.owner.id),
        local41.partNumbers.push(local39.owner.partNumber),
        local41.quantity++)
      : local16.set(local40, {
          ...local39,
          memberIds: [local39.owner.id],
          partNumbers: [local39.owner.partNumber],
          quantity: 1,
        });
  }
  let local17 = [...local16.values()],
    local18 = new Set(local12.map((arg27) => arg27.id)),
    local19 = (arg8.assemblyNodes || []).filter(
      (arg28) =>
        arg28.memberConnectionIds?.some((arg29) => local18.has(arg29)) ||
        !local8,
    ),
    local20 = new Set([
      ...local18,
      ...local19.flatMap((arg30) => arg30.memberConnectionIds || []),
    ]),
    local21 = new Map();
  for (let local42 of arg8.connections || []) {
    if (!local20.has(local42.id)) continue;
    let local43 = local42.specifiedHardware?.find(
      (arg31) => arg31.role === "screw",
    );
    for (let local44 of local42.specifiedHardware || []) {
      let local45 =
          local44.role === "clip" && local43
            ? {
                standard: local43.standard,
                thread: local43.thread,
                lengthMm: local43.lengthMm,
                sku: local43.sku,
              }
            : void 0,
        local46 = JSON.stringify([
          local44.role,
          local44.standard,
          local44.thread,
          local44.lengthMm,
          local44.sku,
          local45,
        ]),
        local47 = local21.get(local46);
      local21.set(
        local46,
        local47
          ? {
              ...local47,
              quantity: local47.quantity + local44.quantity,
            }
          : {
              ...local44,
              ...(local45
                ? {
                    pairedScrew: local45,
                  }
                : {}),
            },
      );
    }
  }
  let local22 = [...local21.values()];
  return {
    panels: local17,
    hardware: local22,
    nodes: local19,
    entities: local10,
    selected: local8,
    title:
      arg10 !== void 0
        ? "所选型材加工图"
        : local8
          ? "所选连接加工图"
          : "连接件加工标注图",
  };
}
function fn2(arg32, arg33, arg34) {
  let [local48, local49] = arg34,
    local50 = arg32.min,
    local51 = arg32.size;
  return [
    arg33 === "A" ? local50[0] + local51[0] - local48 : local48 - local50[0],
    local49 - local50[1],
  ];
}
function fn3(arg35, arg36, arg37) {
  let local52 = arg35.min,
    local53 = arg35.size;
  switch (arg36) {
    case "A":
      return [local52[1] + local53[1] - arg37[1], local53[1]];
    case "B":
      return [arg37[0] - local52[0], local53[0]];
    case "C":
      return [arg37[1] - local52[1], local53[1]];
    case "D":
      return [local52[0] + local53[0] - arg37[0], local53[0]];
    default:
      throw Error("未知型材侧面");
  }
}
function fn4(arg38, arg39, arg40) {
  let local54 = ["A", "C"].includes(arg39) ? 0 : 1,
    local55 = ["A", "B"].includes(arg39)
      ? arg38.max[local54]
      : arg38.min[local54],
    local56 = arg38.size[1 - local54],
    local57 = 0.0001,
    local58 = arg40
      .filter(
        (arg41) =>
          Math.abs(arg41.a[local54] - local55) <= local57 &&
          Math.abs(arg41.b[local54] - local55) <= local57,
      )
      .map((arg42) =>
        [fn3(arg38, arg39, arg42.a)[0], fn3(arg38, arg39, arg42.b)[0]].sort(
          (arg43, arg44) => arg43 - arg44,
        ),
      )
      .filter(([arg45, arg46]) => arg46 - arg45 > local57)
      .sort((arg47, arg48) => arg47[0] - arg48[0]),
    local59 = [];
  for (let [local61, local62] of local58) {
    let local63 = local59.at(-1);
    local63 && local61 <= local63[1] + local57
      ? (local63[1] = Math.max(local63[1], local62))
      : local59.push([local61, local62]);
  }
  let local60 = [];
  for (let local64 = 1; local64 < local59.length; local64++)
    if (local59[local64][0] - local59[local64 - 1][1] > local57) {
      let local65 = local59[local64 - 1][1],
        local66 = local59[local64][0];
      local65 > local57 &&
        local66 < local56 - local57 &&
        local60.push(local65, local66);
    }
  return local60;
}
var fn5 = (arg49, arg50) => arg49 + "\n" + arg50 + "\n",
  fn6 = (arg51) => Number(arg51.toFixed(5)),
  fn7 = (arg52) =>
    String(arg52).replace(/[^\x20-\x7e]/gu, (arg53) =>
      arg53
        .split("")
        .map(
          (arg54) =>
            "\\U+" +
            arg54.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"),
        )
        .join(""),
    );
function fn8(arg55) {
  let local67 = arg55?.parts;
  if (!Array.isArray(local67) || !local67.length)
    throw Error("DXF 端视缺少真实型材截面网格");
  let local68 = 1 / 0;
  for (let local71 of local67)
    for (let local72 = 2; local72 < local71.positions.length; local72 += 3)
      local68 = Math.min(local68, local71.positions[local72]);
  if (!Number.isFinite(local68)) throw Error("DXF 型材截面网格无效");
  let local69 = new Map(),
    fn60 = (arg56, arg57) =>
      Array.from(arg56.positions.slice(arg57 * 3, arg57 * 3 + 3)),
    fn61 = (arg58) =>
      arg58
        .slice(0, 2)
        .map((arg59) => Math.round(arg59 * 100000))
        .join(",");
  for (let local73 of local67)
    for (let local74 = 0; local74 < local73.indices.length; local74 += 3) {
      let local75 = [0, 1, 2].map((arg60) =>
        fn60(local73, local73.indices[local74 + arg60]),
      );
      if (!local75.some((arg61) => Math.abs(arg61[2] - local68) > 0.0001))
        for (let local76 = 0; local76 < 3; local76++) {
          let local77 = local75[local76],
            local78 = local75[(local76 + 1) % 3],
            local79 = fn61(local77),
            local80 = fn61(local78);
          if (local79 === local80) continue;
          let local81 =
              local79 < local80
                ? local79 + "|" + local80
                : local80 + "|" + local79,
            local82 = local69.get(local81);
          local69.set(
            local81,
            local82
              ? {
                  ...local82,
                  count: local82.count + 1,
                }
              : {
                  a: local77,
                  b: local78,
                  count: 1,
                },
          );
        }
    }
  let local70 = [...local69.values()].filter((arg62) => arg62.count === 1);
  if (!local70.length) throw Error("DXF 无法从原始网格提取真实端面轮廓");
  return local70;
}
function export_e(arg63, { referenceReason: arg64 = null } = {}) {
  let local83 = arg64 ? null : export_c(arg63),
    local84 = [],
    local85 = 4096,
    fn62 = (arg65, arg66, arg67, arg68) =>
      local84.push(
        "0\n" +
          arg65 +
          "\n5\n" +
          (local85++).toString(16).toUpperCase() +
          "\n330\n17\n100\nAcDbEntity\n8\n" +
          arg66 +
          "\n" +
          (arg68 ? "62\n" + arg68 + "\n" : "") +
          "100\nAcDb" +
          (arg65[0] + arg65.slice(1).toLowerCase()) +
          "\n" +
          arg67 +
          (arg65 === "TEXT" ? "7\nALU_CJK\n100\nAcDbText\n" : ""),
      ),
    fn63 = (arg69) =>
      arg69 === "section" || arg69 === "outline" || arg69 === "groove"
        ? "OUTLINE"
        : arg69 === "hole" ||
            arg69 === "counterbore" ||
            arg69 === "tap" ||
            arg69 === "tapMarker" ||
            arg69 === "marker"
          ? "HOLE"
          : arg69 === "dimension" ||
              arg69 === "dimensionText" ||
              arg69 === "stationDimension" ||
              arg69 === "stationText"
            ? "DIM"
            : arg69 === "frame"
              ? "REF"
              : "NOTE";
  for (let [local87, local88] of (local83?.pages || []).entries()) {
    let local89 = local87 * (local83.height + 6);
    for (let local90 of local88.items) {
      let local91 =
        local90.style === "tapMarker"
          ? 1
          : local90.style === "stationDimension" ||
              local90.style === "stationText"
            ? 5
            : local90.style === "hole" || local90.style === "counterbore"
              ? 7
              : void 0;
      local90.type === "line"
        ? fn62(
            "LINE",
            fn63(local90.style),
            fn5(10, fn6(local90.x1)) +
              fn5(20, fn6(-local90.y1 - local89)) +
              fn5(30, 0) +
              fn5(11, fn6(local90.x2)) +
              fn5(21, fn6(-local90.y2 - local89)) +
              fn5(31, 0),
            local91,
          )
        : local90.type === "circle"
          ? fn62(
              "CIRCLE",
              fn63(local90.style),
              fn5(10, fn6(local90.x)) +
                fn5(20, fn6(-local90.y - local89)) +
                fn5(30, 0) +
                fn5(40, fn6(local90.r)),
              local91,
            )
          : fn62(
              "TEXT",
              fn63(local90.style),
              fn5(10, fn6(local90.x)) +
                fn5(20, fn6(-local90.y - local89)) +
                fn5(30, 0) +
                fn5(40, fn6(local90.size)) +
                fn5(1, fn7(local90.value)) +
                (local90.angle ? fn5(50, fn6(-local90.angle)) : ""),
              local91,
            );
    }
  }
  let local86 = 0,
    fn64 = (arg70, arg71, arg72, arg73, arg74 = "MODEL_1_1") =>
      fn62(
        "LINE",
        arg74,
        fn5(10, fn6(arg70)) +
          fn5(20, fn6(arg71)) +
          fn5(30, 0) +
          fn5(11, fn6(arg72)) +
          fn5(21, fn6(arg73)) +
          fn5(31, 0),
      ),
    fn65 = (arg75, arg76, arg77) =>
      fn62(
        "CIRCLE",
        "MODEL_HOLE",
        fn5(10, fn6(arg75)) +
          fn5(20, fn6(arg76)) +
          fn5(30, 0) +
          fn5(40, fn6(arg77 / 2)),
      ),
    fn66 = (arg78, arg79, arg80) =>
      fn62(
        "TEXT",
        "MODEL_NOTE",
        fn5(10, fn6(arg78)) +
          fn5(20, fn6(arg79)) +
          fn5(30, 0) +
          fn5(40, 3) +
          fn5(1, fn7(arg80)),
      );
  for (let [local92, local93] of arg63.panels.entries()) {
    let {
        owner: local94,
        definition: local95,
        operations: local96,
        quantity: local97,
      } = local93,
      local98 = local95.bounds,
      local99 = local98.size,
      local100 = 350,
      local101 = fn8(local95.meshData),
      local102 = Math.max(local99[0], local99[1]);
    fn66(
      local100,
      local86 + local102 + 13,
      arg64
        ? "设计参考 不可投产 孔位未核实 " +
            (local93.partNumbers?.join(" / ") || local94.partNumber) +
            " L=" +
            local94.length +
            " mm  " +
            arg64
        : "G" +
            String(local92 + 1).padStart(3, "0") +
            "  1:1 REAL-MM  " +
            (local95.sku || local95.abstractId || "") +
            "  L=" +
            local94.length +
            "  QTY=" +
            local97 +
            "  SAME HOLES IN FOUR VIEWS",
    );
    for (let [local105, local106] of [..."ABCD"].entries()) {
      let local107 = ["A", "C"].includes(local106) ? local99[1] : local99[0],
        local108 = local86 - local105 * (local102 + 18);
      (fn64(local100, local108, local100 + local94.length, local108),
        fn64(
          local100 + local94.length,
          local108,
          local100 + local94.length,
          local108 + local107,
        ),
        fn64(
          local100 + local94.length,
          local108 + local107,
          local100,
          local108 + local107,
        ),
        fn64(local100, local108 + local107, local100, local108));
      for (let local109 of fn4(local98, local106, local101))
        fn64(
          local100,
          local108 + local109,
          local100 + local94.length,
          local108 + local109,
        );
      fn66(
        local100,
        local108 + local107 + 4,
        local106 + " FACE · Z FROM L · 1:1",
      );
      for (let local110 of local96) {
        if (local110.kind === "tapAnnotation") continue;
        let local111 = fn1(local110, local98, local106);
        if (!local111) continue;
        let local112 =
            (local110.endAnchor ? local94.length : 0) + local110.localOrigin[2],
          local113 = fn3(local98, local106, local110.localOrigin)[0],
          local114 = local110.parameters;
        (fn65(local100 + local112, local108 + local113, local114.diameter),
          local111 === "entry" &&
            local114.secondDiameter &&
            fn65(
              local100 + local112,
              local108 + local113,
              local114.secondDiameter,
            ));
      }
    }
    let local103 = local86 - 4 * (local102 + 18) - local102,
      local104 = [];
    for (let [local115, local116] of ["A", "B"].entries()) {
      let local117 = local100 + local115 * (local102 + 18);
      for (let local118 of local101) {
        let local119 = fn2(local98, local116, local118.a),
          local120 = fn2(local98, local116, local118.b);
        fn64(
          local117 + local119[0],
          local103 + local119[1],
          local117 + local120[0],
          local103 + local120[1],
        );
      }
      fn66(
        local117,
        local103 + local102 + 4,
        (local116 === "A" ? "L" : "R") + " END 1:1",
      );
      for (let local121 of local96)
        if (local121.kind === "tapAnnotation" && local121.end === local116) {
          let [local122, local123] = fn2(local98, local116, local121.localXY);
          (fn64(
            local117 + local122 - 1.5,
            local103 + local123,
            local117 + local122 + 1.5,
            local103 + local123,
            "MODEL_HOLE",
          ),
            fn64(
              local117 + local122,
              local103 + local123 - 1.5,
              local117 + local122,
              local103 + local123 + 1.5,
              "MODEL_HOLE",
            ),
            local104.push(
              (local116 === "A" ? "L" : "R") +
                "端攻丝 " +
                local121.thread +
                " 深" +
                local121.effectiveDepthMm +
                " X" +
                local121.localXY[0] +
                " Y" +
                local121.localXY[1],
            ));
        }
    }
    (local104.forEach((arg81, arg82) =>
      fn66(local100, local103 - 8 - arg82 * 5, arg81),
    ),
      (local86 = local103 - local102 - Math.max(35, 13 + local104.length * 5)));
  }
  if (
    !panelGeometry_a.includes("__ALU_ENTITIES__") ||
    !panelGeometry_a.includes("__ALU_HANDSEED__")
  )
    throw Error("DXF 基础结构缺少实体或句柄标记");
  return panelGeometry_a
    .replace("__ALU_ENTITIES__", local84.join(""))
    .replace("__ALU_HANDSEED__", local85.toString(16).toUpperCase());
}
var value1 = ["A面(+X)留长", "B面(+Y)留长", "C面(-X)留长", "D面(-Y)留长"],
  value2 = {
    width: 297,
    height: 210,
  },
  value3 = 138,
  value4 = 6.5,
  value5 = 5.7,
  value6 = 195,
  fn9 = (arg83) => Number(arg83.toFixed(4)),
  fn10 = (arg84) =>
    Number(arg84)
      .toFixed(2)
      .replace(/\.00$/, "")
      .replace(/(\.\d)0$/, "$1"),
  fn11 = (arg85) =>
    String(arg85).replace(
      /[&<>"']/g,
      (arg86) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&apos;",
        })[arg86],
    ),
  fn12 = (arg87) =>
    arg87.face ||
    {
      "-1,0,0": "A",
      "0,-1,0": "B",
      "1,0,0": "C",
      "0,1,0": "D",
    }[arg87.localAxis?.join(",")] ||
    "?",
  fn13 = (arg88, arg89) => (arg88.endAnchor ? arg89 : 0) + arg88.localOrigin[2],
  fn14 = (arg90) => JSON.stringify(arg90),
  fn15 = (arg91, arg92, arg93, arg94, arg95 = 2.8, arg96 = "note") =>
    arg91.push({
      type: "text",
      x: fn9(arg92),
      y: fn9(arg93),
      value: String(arg94),
      size: arg95,
      style: arg96,
    }),
  fn16 = (arg97, arg98, arg99, arg100, arg101, arg102 = "outline") =>
    arg97.push({
      type: "line",
      x1: fn9(arg98),
      y1: fn9(arg99),
      x2: fn9(arg100),
      y2: fn9(arg101),
      style: arg102,
    }),
  fn17 = (arg103, arg104, arg105, arg106, arg107 = "hole") =>
    arg103.push({
      type: "circle",
      x: fn9(arg104),
      y: fn9(arg105),
      r: fn9(arg106),
      style: arg107,
    }),
  fn18 = (arg108, arg109, arg110 = "outline") => {
    for (let local124 = 0; local124 < arg109.length - 1; local124++)
      fn16(arg108, ...arg109[local124], ...arg109[local124 + 1], arg110);
  },
  fn19 = (arg111, arg112, arg113, arg114, arg115, arg116 = "frame") =>
    fn18(
      arg111,
      [
        [arg112, arg113],
        [arg112 + arg114, arg113],
        [arg112 + arg114, arg113 + arg115],
        [arg112, arg113 + arg115],
        [arg112, arg113],
      ],
      arg116,
    );
function fn20(arg117) {
  let local125 = new Map();
  for (let local126 of arg117.operations) {
    let local127 =
        local126.kind === "tapAnnotation"
          ? local126.end === "A"
            ? "L 端"
            : "R 端"
          : fn12(local126) + " 面",
      local128 = local126.parameters,
      local129 =
        local126.kind === "tapAnnotation"
          ? "X " +
            fn10(local126.localXY[0]) +
            " / Y " +
            fn10(local126.localXY[1])
          : {
              A: "B",
              B: "C",
              C: "D",
              D: "A",
            }[local127[0]] +
            "边 " +
            fn10(
              fn3(
                arg117.definition.bounds,
                local127[0],
                local126.localOrigin,
              )[0],
            ),
      local130 =
        local126.kind === "tapAnnotation"
          ? "攻丝 " +
            local126.thread +
            " 有效深 " +
            fn10(local126.effectiveDepthMm) +
            (local126.pilotDiameterMm
              ? " 底孔 Ø" + fn10(local126.pilotDiameterMm)
              : " 底孔待定")
          : local126.kind === "crossBlind"
            ? "Ø" +
              fn10(local128.diameter) +
              " 盲孔深 " +
              fn10(local128.depth) +
              " / Ø" +
              fn10(local128.secondDiameter) +
              " 深 " +
              fn10(local128.secondDepth)
            : local126.kind === "counterbore"
              ? local126.recipeId === "user-3030" &&
                local128.diameter === 9 &&
                local128.secondDiameter === 14 &&
                local128.secondDepth === 6.5
                ? "30系列沉头孔"
                : "Ø" +
                  fn10(local128.diameter) +
                  " 通孔 / 沉孔 Ø" +
                  fn10(local128.secondDiameter) +
                  " 深 " +
                  fn10(local128.secondDepth)
              : "Ø" +
                fn10(local128.diameter) +
                (local126.kind === "throughHole" ||
                local128.depth >=
                  arg117.definition.bounds.size[
                    ["A", "C"].includes(local127[0]) ? 0 : 1
                  ] -
                    0.001
                  ? " 通孔"
                  : " 操作孔 深 " + fn10(local128.depth)),
      local131 = fn14([
        local127,
        local129,
        local126.kind,
        local128,
        local126.thread,
        local126.effectiveDepthMm,
        local126.pilotDiameterMm,
      ]);
    (local125.has(local131) ||
      local125.set(local131, {
        face: local127,
        transverse: local129,
        spec: local130,
        operations: [],
      }),
      local125.get(local131).operations.push(local126));
  }
  return [...local125.values()]
    .sort(
      (arg118, arg119) =>
        arg118.face.localeCompare(arg119.face) ||
        Math.min(
          ...arg118.operations.map((arg120) =>
            arg120.kind === "tapAnnotation"
              ? 0
              : fn13(arg120, arg117.owner.length),
          ),
        ) -
          Math.min(
            ...arg119.operations.map((arg121) =>
              arg121.kind === "tapAnnotation"
                ? 0
                : fn13(arg121, arg117.owner.length),
            ),
          ) ||
        fn14([arg118.transverse, arg118.spec]).localeCompare(
          fn14([arg119.transverse, arg119.spec]),
        ),
    )
    .map((arg122, arg123) => ({
      ...arg122,
      id: "H" + (arg123 + 1),
      operations: arg122.operations.sort((arg124, arg125) =>
        arg124.kind === "tapAnnotation"
          ? arg124.end.localeCompare(arg125.end)
          : fn13(arg124, arg117.owner.length) -
            fn13(arg125, arg117.owner.length),
      ),
    }));
}
function fn21(arg126) {
  let local132 = hardwareGeometry_c(arg126.owner?.endSlices);
  if (!local132) return [];
  let local133 = arg126.definition.bounds,
    local134 = arg126.owner.length,
    local135 = [],
    local136 = local132.start
      ? hardwareGeometry_d(local133, local132.start)
      : 0,
    local137 = local132.end ? hardwareGeometry_d(local133, local132.end) : 0,
    local138 = Math.max(0, local134 - local136 - local137),
    local139 = 1;
  for (let [local140, local141, local142] of [
    ["start", "L 端", local136],
    ["end", "R 端", local137],
  ]) {
    let local143 = local132[local140];
    local143 &&
      local135.push({
        id: "S" + local139++,
        face: local141 + "斜切",
        count: "1",
        stations:
          local140 === "start" ? "0（外尖）" : fn10(local134) + "（外尖）",
        transverse: value1[local143.orient] || "+X 留长",
        spec:
          "锯切 " +
          fn10(local143.angle) +
          "° · 退让深 " +
          fn10(local142) +
          " mm · 总长 " +
          fn10(local134) +
          " / 短边 " +
          fn10(local138) +
          " mm",
      });
  }
  return local135;
}
function fn22(arg127, arg128) {
  let local144 = fn21(arg127);
  if (!arg128.length && !local144.length)
    return [
      {
        id: "—",
        face: "—",
        count: "0",
        stations: "无加工，仅下料",
        transverse: "—",
        spec: "—",
      },
    ];
  let local145 = new Set(),
    local146 = arg128.flatMap((arg129) => {
      if (local145.has(arg129.id)) return [];
      if (arg129.face === "L 端") {
        let local149 = arg128.find(
          (arg130) =>
            arg130.face === "R 端" &&
            arg130.transverse === arg129.transverse &&
            arg130.spec === arg129.spec &&
            arg130.operations.length === arg129.operations.length,
        );
        if (local149)
          return (
            local145.add(local149.id),
            [
              {
                id: arg129.id + "/" + local149.id,
                face: "两端",
                count: String(arg129.operations.length * 2),
                stations: "L / R",
                transverse: arg129.transverse,
                spec: arg129.spec,
              },
            ]
          );
      }
      let local147 = arg129.operations.map((arg131) =>
          arg131.kind === "tapAnnotation"
            ? "端面"
            : fn10(fn13(arg131, arg127.owner.length)),
        ),
        local148 = [];
      for (let local150 = 0; local150 < local147.length; local150 += 8)
        local148.push({
          id: local150 ? arg129.id + " 续" : arg129.id,
          face: arg129.face,
          count: local150 ? "" : String(arg129.operations.length),
          stations: local147.slice(local150, local150 + 8).join(" / "),
          transverse: local150 ? "" : arg129.transverse,
          spec: local150 ? "" : arg129.spec,
        });
      return local148;
    });
  return [...local144, ...local146];
}
function fn23(
  arg132,
  arg133,
  arg134,
  arg135,
  arg136,
  arg137,
  arg138,
  arg139,
  arg140 = false,
) {
  let { bounds: local151 } = arg132.definition,
    local152 = local151.size,
    local153 = Math.min((arg139 - 3) / local152[0], (arg139 - 3) / local152[1]),
    fn67 = (arg141) => {
      let [local163, local164] = fn2(local151, arg136, arg141);
      return [
        fn9(
          arg137 + (arg139 - local152[0] * local153) / 2 + local163 * local153,
        ),
        fn9(
          arg138 +
            (arg139 - local152[1] * local153) / 2 +
            (local152[1] - local164) * local153,
        ),
      ];
    };
  for (let local165 of arg133)
    fn18(arg135, [fn67(local165.a), fn67(local165.b)], "section");
  let [local154, local155] = fn67([
    local151.min[0] + local152[0] / 2,
    local151.min[1] + local152[1] / 2,
  ]);
  (fn16(
    arg135,
    local154 - 1.5,
    local155,
    local154 + 1.5,
    local155,
    "dimension",
  ),
    fn16(
      arg135,
      local154,
      local155 - 1.5,
      local154,
      local155 + 1.5,
      "dimension",
    ));
  let local156 = [
    local151.min[0] + local152[0] / 2,
    local151.min[1] + local152[1] / 2,
  ];
  arg134.some((arg142) =>
    arg142.operations.some(
      (arg143) =>
        arg143.kind === "tapAnnotation" &&
        arg143.end === arg136 &&
        Math.hypot(
          arg143.localXY[0] - local156[0],
          arg143.localXY[1] - local156[1],
        ) < 6,
    ),
  ) || fn15(arg135, local154 + 1.8, local155 - 1.2, "0", 2);
  let local157 = [
      fn67(local151.min),
      fn67([local151.min[0] + local152[0], local151.min[1] + local152[1]]),
    ],
    local158 = Math.min(local157[0][0], local157[1][0]),
    local159 = Math.max(local157[0][0], local157[1][0]),
    local160 = Math.min(local157[0][1], local157[1][1]),
    local161 = Math.max(local157[0][1], local157[1][1]);
  (fn15(
    arg135,
    local158 - 3,
    (local160 + local161) / 2,
    arg136 === "A" ? "A" : "C",
    2.8,
    "markerText",
  ),
    fn15(
      arg135,
      local159 + 1,
      (local160 + local161) / 2,
      arg136 === "A" ? "C" : "A",
      2.8,
      "markerText",
    ),
    fn15(
      arg135,
      (local158 + local159) / 2,
      local160 - 2,
      "B",
      2.8,
      "markerText",
    ),
    fn15(
      arg135,
      (local158 + local159) / 2,
      local161 + 3,
      "D",
      2.8,
      "markerText",
    ));
  let local162 = arg134
    .flatMap((arg144) =>
      arg144.operations
        .filter(
          (arg145) => arg145.kind === "tapAnnotation" && arg145.end === arg136,
        )
        .map((arg146) => ({
          group: arg144,
          op: arg146,
        })),
    )
    .sort(
      (arg147, arg148) =>
        fn67(arg147.op.localXY)[1] - fn67(arg148.op.localXY)[1] ||
        fn67(arg147.op.localXY)[0] - fn67(arg148.op.localXY)[0],
    );
  for (let [
    local166,
    { group: local167, op: local168 },
  ] of local162.entries()) {
    let [local169, local170] = fn67(local168.localXY);
    if (
      (fn17(arg135, local169, local170, arg139 >= 60 ? 2.7 : 2, "tapMarker"),
      fn16(
        arg135,
        local169 - 3.8,
        local170,
        local169 + 3.8,
        local170,
        "dimension",
      ),
      fn16(
        arg135,
        local169,
        local170 - 3.8,
        local169,
        local170 + 3.8,
        "dimension",
      ),
      arg140)
    ) {
      let local171 = arg137 - 6,
        local172 = arg138 + arg139 + 4 + local166 * 4;
      (fn16(
        arg135,
        local169,
        local170,
        local171 + 3,
        local172 - 2,
        "dimension",
      ),
        fn15(arg135, local171, local172, local167.id, 2.5, "tapMarker"));
    } else
      arg139 >= 60
        ? fn15(
            arg135,
            arg137,
            arg138 + arg139 + 5 + local166 * 4.5,
            local167.id +
              " " +
              (arg136 === "A" ? "L" : "R") +
              "端攻丝 " +
              local168.thread +
              " 深" +
              fn10(local168.effectiveDepthMm) +
              " · X " +
              fn10(local168.localXY[0]) +
              " / Y " +
              fn10(local168.localXY[1]),
            3.2,
            "markerText",
          )
        : fn15(
            arg135,
            211,
            arg138 + arg139 + 6 + local166 * 3.5,
            local167.id +
              " " +
              (arg136 === "A" ? "L" : "R") +
              "端攻丝 " +
              local168.thread +
              " 深" +
              fn10(local168.effectiveDepthMm) +
              " X" +
              fn10(local168.localXY[0]) +
              " Y" +
              fn10(local168.localXY[1]),
            2.7,
            "markerText",
          );
  }
  arg140
    ? fn15(
        arg135,
        arg137,
        arg138 - 5,
        (arg136 === "A" ? "L" : "R") +
          "端 · 沿 " +
          (arg136 === "A" ? "+Z" : "−Z") +
          " 看",
        2.5,
      )
    : local162.length && arg139 < 60
      ? (fn15(
          arg135,
          arg137,
          arg138 - 8,
          (arg136 === "A" ? "L" : "R") + " 端攻丝 · " + local162.length + " 孔",
          3.2,
        ),
        fn15(
          arg135,
          arg137,
          arg138 - 4,
          "沿 " + (arg136 === "A" ? "+Z" : "−Z") + " 看",
          3.2,
        ))
      : fn15(
          arg135,
          arg137,
          arg138 - 8,
          local162.length
            ? (arg136 === "A" ? "L" : "R") +
                " 端攻丝 · " +
                local162.length +
                " 孔 · 沿 " +
                (arg136 === "A" ? "+Z" : "−Z") +
                " 看"
            : arg136 === "A"
              ? "L 端 · 沿 +Z 看"
              : "R 端 · 沿 −Z 看",
          3.2,
        );
}
function fn24(arg149, arg150, arg151) {
  let local173 = new Map();
  for (let local176 of arg151.ops) {
    let local177 = fn13(local176, arg149.owner.length),
      local178 = arg150.find((arg152) => arg152.operations.includes(local176));
    (local173.has(local178.id) || local173.set(local178.id, []),
      local173.get(local178.id).push(fn10(local177)));
  }
  let local174 = [...local173].map(
      ([arg153, arg154]) => arg153 + " Z " + arg154.join("/") + " mm",
    ),
    local175 = [];
  for (let local179 of local174)
    local175.length && local175.at(-1).length + local179.length + 3 <= 54
      ? (local175[local175.length - 1] += " · " + local179)
      : local175.push(local179);
  if (local175.some((arg155) => arg155.length > 54))
    throw Error(arg151.face + " 面局部详图站位文字超出 A4 图格");
  return local175;
}
function fn25(arg156, arg157, arg158, arg159, arg160, arg161, arg162) {
  let local180 = ["A", "C"].includes(arg159.face)
    ? arg157.definition.bounds.size[1]
    : arg157.definition.bounds.size[0];
  fn19(arg156, arg160, arg161, 132, arg162, "frame");
  let local181 = arg160 + 3,
    local182 = arg161 + 5,
    local183 = Math.min(29 / arg159.length, (arg162 - 7) / local180),
    local184 = arg159.length * local183,
    local185 = local180 * local183;
  (fn15(
    arg156,
    arg160 + 2,
    arg161 + 3.5,
    arg159.face +
      " 面侧孔局部详图 · Z " +
      fn10(arg159.startZ) +
      "–" +
      fn10(arg159.startZ + arg159.length) +
      " mm · 1:" +
      fn10(1 / local183),
    2.6,
    "markerText",
  ),
    fn19(arg156, local181, local182, local184, local185, "outline"));
  for (let local186 of fn4(arg157.definition.bounds, arg159.face, arg158))
    fn16(
      arg156,
      local181,
      local182 + local185 - local186 * local183,
      local181 + local184,
      local182 + local185 - local186 * local183,
      "groove",
    );
  for (let local187 of arg159.ops) {
    let local188 = fn13(local187, arg157.owner.length),
      [local189] = fn3(
        arg157.definition.bounds,
        arg159.face,
        local187.localOrigin,
      ),
      local190 = local181 + (local188 - arg159.startZ) * local183,
      local191 = local182 + (local180 - local189) * local183;
    (local187.parameters.secondDiameter &&
      fn17(
        arg156,
        local190,
        local191,
        (local187.parameters.secondDiameter * local183) / 2,
        "counterbore",
      ),
      fn17(
        arg156,
        local190,
        local191,
        (local187.parameters.diameter * local183) / 2,
        "hole",
      ));
  }
  arg159.labels.forEach((arg163, arg164) =>
    fn15(
      arg156,
      arg160 + 36,
      arg161 + 8 + arg164 * 4,
      arg163,
      2.6,
      "dimensionText",
    ),
  );
}
function fn26(arg165, arg166) {
  let local192 = [];
  for (let local193 = 0; local193 < arg165.length; local193 += 2) {
    let local194 = arg165.slice(local193, local193 + 2),
      local195 = Math.max(
        ...local194.map((arg167) => 7 + 4 * arg167.labels.length),
      );
    if (local195 > arg166 + 0.000001) break;
    (local192.push({
      cells: local194,
      height: local195,
    }),
      (arg166 -= local195));
  }
  return local192;
}
function fn27(arg168, arg169) {
  let local196 = value6 - value3 - value4 - 3,
    local197 = fn26(arg169, local196 - value5).reduce(
      (arg170, arg171) => arg170 + arg171.height,
      0,
    );
  return Math.min(arg168.length, 6, Math.floor((local196 - local197) / value5));
}
function fn28(arg172, arg173, arg174, arg175, arg176) {
  let local198 = fn26(arg175, value6 - arg176),
    local199 =
      value6 -
      arg176 -
      local198.reduce((arg177, arg178) => arg177 + arg178.height, 0),
    local200 = 0;
  for (let { cells: local201, height: local202 } of local198) {
    let local203 =
      local202 +
      Math.min(Math.max(0, 20 - local202), local199 / local198.length);
    (local201.forEach((arg179, arg180) =>
      fn25(
        arg172,
        arg173,
        arg174,
        arg179,
        13 + arg180 * 135,
        arg176,
        local203 - 0.5,
      ),
    ),
      (arg176 += local203),
      (local200 += local201.length));
  }
  return arg175.slice(local200);
}
function fn29(arg181, arg182, arg183, arg184, arg185, arg186 = []) {
  let local204 = arg181.definition.bounds,
    local205 = arg181.owner.length,
    local206 = arg181.operations.filter(
      (arg187) => arg187.kind !== "tapAnnotation" && fn12(arg187) === arg185,
    ),
    local207 = ["A", "C"].includes(arg185)
      ? local204.size[1]
      : local204.size[0],
    local208 = ["A", "C"].includes(arg185)
      ? local204.size[0]
      : local204.size[1],
    local209 = {
      A: "D",
      B: "A",
      C: "B",
      D: "C",
    }[arg185],
    local210 = {
      A: "B",
      B: "C",
      C: "D",
      D: "A",
    }[arg185],
    local211 = local205,
    local212 = local206.filter(
      (arg188) => fn13(arg188, local205) <= local205 / 2,
    ).length,
    local213 = 118 - 4 * Math.max(0, Math.min(local212, 5) - 2),
    local214 = Math.min(
      180 / (local211 * 0.92 + local208 * 0.32),
      (local213 - 54) / (local211 * 0.36 + local207 * 0.82 + local208 * 0.24),
      1,
    ),
    local215 = 22 + local208 * 0.32 * local214,
    fn68 = (arg189, arg190) => [
      local215 + arg189 * 0.92 * local214,
      local213 - arg189 * 0.36 * local214 - arg190 * 0.82 * local214,
    ],
    fn69 = (arg191, arg192 = local208) => [
      arg191[0] - arg192 * 0.32 * local214,
      arg191[1] - arg192 * 0.24 * local214,
    ],
    fn70 = (arg193, arg194, arg195 = "outline") =>
      fn16(arg184, ...arg193, ...arg194, arg195),
    local216 = [[0, local205]];
  fn15(
    arg184,
    13,
    43,
    (local206.length ? arg185 + " 面斜轴视" : "型材斜轴视 · 端部攻丝") +
      " · L→R · 邻面 " +
      local209 +
      " · " +
      local210 +
      " 基准边",
    3.3,
    "title",
  );
  for (let [local228, local229] of local216) {
    let local230 = fn68(local228, 0),
      local231 = fn68(local229, 0),
      local232 = fn68(local228, local207),
      local233 = fn68(local229, local207);
    (fn70(local230, local231, "section"),
      fn70(local232, local233),
      fn70(local230, local232),
      fn70(local231, local233),
      fn70(fn69(local232), fn69(local233)),
      fn70(local232, fn69(local232)),
      fn70(local233, fn69(local233)));
    for (let local234 of fn4(local204, arg185, arg182)) {
      let local235 = local206
          .flatMap((arg196) => {
            let [local237] = fn3(local204, arg185, arg196.localOrigin),
              local238 =
                Math.max(
                  arg196.parameters.diameter,
                  arg196.parameters.secondDiameter || 0,
                ) / 2,
              local239 = Math.sqrt(
                Math.max(0, local238 * local238 - (local237 - local234) ** 2),
              );
            return local239 > 0
              ? [
                  [
                    Math.max(local228, fn13(arg196, local205) - local239),
                    Math.min(local229, fn13(arg196, local205) + local239),
                  ],
                ]
              : [];
          })
          .filter(([arg197, arg198]) => arg197 < arg198)
          .sort((arg199, arg200) => arg199[0] - arg200[0]),
        local236 = local228;
      for (let [local240, local241] of local235)
        (local240 > local236 &&
          fn70(fn68(local236, local234), fn68(local240, local234), "groove"),
          (local236 = Math.max(local236, local241)));
      local236 < local229 &&
        fn70(fn68(local236, local234), fn68(local229, local234), "groove");
    }
    for (let local242 of fn4(local204, local209, arg182)) {
      let local243 = fn69(local232, local242),
        local244 = fn69(local233, local242);
      fn70(local243, local244, "groove");
    }
  }
  for (let local245 of arg182) {
    let fn72 = (arg201) => {
      let local246 = fn3(local204, arg185, arg201)[0],
        local247 =
          arg185 === "A"
            ? local204.max[0] - arg201[0]
            : arg185 === "B"
              ? local204.max[1] - arg201[1]
              : arg185 === "C"
                ? arg201[0] - local204.min[0]
                : arg201[1] - local204.min[1];
      return fn69(fn68(0, local246), local247);
    };
    fn70(fn72(local245.a), fn72(local245.b), "section");
  }
  let local217 = arg181.operations.filter(
    (arg202) => arg202.kind === "tapAnnotation",
  );
  for (let local248 of local217) {
    let local249 = fn3(local204, arg185, local248.localXY)[0],
      local250 =
        arg185 === "A"
          ? local204.max[0] - local248.localXY[0]
          : arg185 === "B"
            ? local204.max[1] - local248.localXY[1]
            : arg185 === "C"
              ? local248.localXY[0] - local204.min[0]
              : local248.localXY[1] - local204.min[1],
      [local251, local252] = fn69(
        fn68(local248.end === "A" ? 0 : local205, local249),
        local250,
      );
    (fn17(arg184, local251, local252, 1.4, "tapMarker"),
      fn15(
        arg184,
        local251 + 2,
        local252 - 2,
        arg183.find((arg203) => arg203.operations.includes(local248)).id,
        2.6,
        "tapMarker",
      ));
  }
  local217.length &&
    fn15(
      arg184,
      13,
      57,
      "红色圆标 = 端部攻丝（详见 H 组与端视）",
      2.6,
      "tapMarker",
    );
  let local218 = fn68(0, 0),
    local219 = fn68(local205, 0);
  (fn15(arg184, local218[0] - 10, local218[1] + 1, "L端", 2.8, "markerText"),
    fn15(arg184, local219[0] + 4, local219[1] - 2, "R端", 2.8, "markerText"));
  let local220 = fn68(local205 * 0.68, local207 * 0.5),
    local221 = fn68(local205 * 0.68, local207 + 25);
  (fn70(local220, local221, "dimension"),
    fn15(
      arg184,
      local221[0] + 2,
      local221[1] - 3,
      "" + arg185 + (local206.length ? "加工面" : "面"),
      3,
      "markerText",
    ));
  let local222 = fn69(fn68(local205 * 0.3, local207), local208 * 0.5);
  (fn70(local222, [local222[0] - 5, local222[1] - 5], "dimension"),
    fn15(
      arg184,
      local222[0] - 18,
      local222[1] - 6,
      local209 + "邻面",
      2.7,
      "markerText",
    ),
    fn15(
      arg184,
      13,
      48,
      local210 +
        " 基准边 · " +
        arg185 +
        " 面宽 " +
        fn10(local207) +
        " mm · " +
        local209 +
        " 面宽 " +
        fn10(local208) +
        " mm" +
        (local206.length ? " · 深蓝=相邻轴向站位" : ""),
      2.8,
      "dimensionText",
    ));
  let local223 = [];
  for (let local253 of local206) {
    let local254 = fn13(local253, local205),
      [local255] = fn3(local204, arg185, local253.localOrigin),
      local256 = local253.parameters,
      local257 = fn68(local254, local255),
      local258 = arg183.find((arg204) => arg204.operations.includes(local253)),
      fn73 = (arg205, arg206) => {
        let local259 = (arg205 * local214) / 2,
          local260 = [];
        for (let local261 = 0; local261 <= 32; local261++) {
          let local262 = (local261 * Math.PI) / 16;
          local260.push([
            local257[0] + local259 * 0.92 * Math.cos(local262),
            local257[1] -
              local259 * 0.36 * Math.cos(local262) -
              local259 * 0.82 * Math.sin(local262),
          ]);
        }
        fn18(arg184, local260, arg206);
      };
    (local256.secondDiameter && fn73(local256.secondDiameter, "counterbore"),
      fn73(local256.diameter, "hole"),
      local223.push({
        centre: local257,
        id: local258.id,
      }));
  }
  for (let local263 = 0; local263 < local223.length;) {
    let local264 = [local223[local263++]];
    for (
      ;
      local263 < local223.length &&
      local223[local263].id === local264[0].id &&
      Math.hypot(
        local223[local263].centre[0] - local264.at(-1).centre[0],
        local223[local263].centre[1] - local264.at(-1).centre[1],
      ) < 4.5;
    )
      local264.push(local223[local263++]);
    if (local264.length === 1) {
      fn15(
        arg184,
        local264[0].centre[0] + 2,
        local264[0].centre[1] - 2,
        local264[0].id,
        3,
        "markerText",
      );
      continue;
    }
    let local265 =
        local264.reduce((arg207, arg208) => arg207 + arg208.centre[0], 0) /
        local264.length,
      local266 =
        local264.reduce((arg209, arg210) => arg209 + arg210.centre[1], 0) /
        local264.length;
    (local264.forEach((arg211) =>
      fn16(arg184, ...arg211.centre, local265 + 1, local266 - 3, "dimension"),
    ),
      fn15(
        arg184,
        local265 + 2,
        local266 - 4,
        local264[0].id,
        3,
        "markerText",
      ));
  }
  let local224 = local206.length
    ? [
        0,
        ...new Set(
          local206
            .map((arg212) => fn13(arg212, local205))
            .sort((arg213, arg214) => arg213 - arg214),
        ),
        local205,
      ]
    : [];
  if (local224.length > 32) throw Error(arg185 + " 面孔位尺寸超出 A4 图面");
  let local225 = local224.map((arg215) => fn68(arg215, -11));
  for (let local267 = 0; local267 < local225.length; local267++) {
    let [local268, local269] = local225[local267];
    local267 &&
      fn16(
        arg184,
        ...local225[local267 - 1],
        local268,
        local269,
        "stationDimension",
      );
    let [local270, local271] = fn68(local224[local267], 0);
    (fn16(
      arg184,
      local270,
      local271,
      local268,
      local269 + 1.2,
      "stationDimension",
    ),
      fn16(
        arg184,
        local268 - 1,
        local269 - 2,
        local268 + 1,
        local269 + 2,
        "stationDimension",
      ));
  }
  let local226 = [];
  for (let local272 = 1; local272 < local225.length;) {
    let local273 = local224[local272] - local224[local272 - 1];
    if (local273 < 0.00001) {
      local272++;
      continue;
    }
    let local274 = local272;
    for (
      ;
      local274 + 1 < local225.length &&
      Math.abs(local224[local274 + 1] - local224[local274] - local273) <
        0.00001;
    )
      local274++;
    let local275 = local274 - local272 + 1,
      local276 = local275 >= 3,
      local277 = local225[local272 - 1],
      local278 = local225[local276 ? local274 : local272];
    (local226.push({
      a: local277,
      b: local278,
      value: local276
        ? local275 +
          " × " +
          fn10(local273) +
          " mm = " +
          fn10(local275 * local273) +
          " mm"
        : fn10(local273) + " mm",
    }),
      (local272 = local276 ? local274 + 1 : local272 + 1));
  }
  let local227 = [],
    fn71 = (arg216, arg217) =>
      arg216.left < arg217.right + 1 &&
      arg216.right + 1 > arg217.left &&
      arg216.top < arg217.bottom + 1 &&
      arg216.bottom + 1 > arg217.top;
  for (let { a: local279, b: local280, value: local281 } of local226) {
    let local282 = (local279[0] + local280[0]) / 2,
      local283 = (local279[1] + local280[1]) / 2,
      local284 = Math.hypot(
        local280[0] - local279[0],
        local280[1] - local279[1],
      ),
      local285 = (local280[0] - local279[0]) / local284,
      local286 = (local280[1] - local279[1]) / local284,
      local287 = local281.length * 1.65;
    if (local284 > local281.length * 2.2 + 4) {
      let local289 = local282 - (local285 * local287) / 2 - local286 * 4,
        local290 = local283 - (local286 * local287) / 2 + local285 * 4;
      (arg184.push({
        type: "text",
        x: fn9(local289),
        y: fn9(local290),
        value: local281,
        size: 2.8,
        style: "stationText",
        angle: -21.37,
      }),
        local227.push({
          left: Math.min(local289, local289 + local285 * local287) - 2,
          right: Math.max(local289, local289 + local285 * local287) + 2,
          top: Math.min(local290, local290 + local286 * local287) - 4,
          bottom: Math.max(local290, local290 + local286 * local287) + 1,
        }));
      continue;
    }
    let local288 = false;
    for (let local291 of [6, 11, 16]) {
      if (local288) break;
      for (let local292 of [0, 12, -12, 24, -24, 36, -36]) {
        let local293 =
            local282 + local285 * local292 - local286 * local291 - local287 / 2,
          local294 = local283 + local286 * local292 + local285 * local291,
          local295 = {
            left: local293,
            right: local293 + local287,
            top: local294 - 3.2,
            bottom: local294 + 0.8,
          };
        if (!(
          local295.left < 13 ||
          local295.right > 225 ||
          local295.top < 54 ||
          local295.bottom > 134 ||
          local227.some((arg218) => fn71(local295, arg218))
        )) {
          (fn16(
            arg184,
            local282,
            local283,
            local293 + local287 / 2,
            local294 - 2,
            "stationDimension",
          ),
            fn15(arg184, local293, local294, local281, 2.8, "stationText"),
            local227.push(local295),
            (local288 = true));
          break;
        }
      }
    }
    if (!local288)
      throw Error(arg185 + " 面孔位尺寸超出 A4 图面（相邻站位文字无法避让）");
  }
  if (local214 < 0.4) {
    let local296 = local206
      .slice()
      .sort(
        (arg219, arg220) => fn13(arg219, local205) - fn13(arg220, local205),
      );
    for (let local297 = 0; local297 < local296.length;) {
      let local298 = [],
        local299 = 1 / 0,
        local300 = -1 / 0;
      for (; local297 < local296.length && local298.length < 6;) {
        let local304 = local296[local297],
          local305 = fn13(local304, local205),
          local306 =
            Math.max(
              local304.parameters.diameter,
              local304.parameters.secondDiameter || 0,
            ) /
              2 +
            2;
        if (
          local298.length &&
          Math.max(local300, local305 + local306) -
            Math.min(local299, local305 - local306) >
            60
        )
          break;
        (local298.push(local304),
          (local299 = Math.min(local299, local305 - local306)),
          (local300 = Math.max(local300, local305 + local306)),
          local297++);
      }
      let local301 = Math.min(local205, Math.max(60, local300 - local299)),
        local302 =
          local299 >= 0 && local300 <= local301
            ? 0
            : local299 >= local205 - local301 && local300 <= local205
              ? local205 - local301
              : Math.max(
                  0,
                  Math.min(
                    local205 - local301,
                    (local299 + local300 - local301) / 2,
                  ),
                ),
        local303 = {
          face: arg185,
          startZ: local302,
          length: local301,
          ops: local298,
        };
      arg186.push({
        ...local303,
        labels: fn24(arg181, arg183, local303),
      });
    }
  }
}
function fn30(arg221, arg222, arg223) {
  let { bounds: local307 } = arg221.definition,
    local308 = arg221.operations.find(
      (arg224) => arg224.kind !== "tapAnnotation",
    ),
    local309 = hardwareGeometry_c(arg221.owner?.endSlices),
    local310 = local308 ? fn12(local308) : "A",
    local311 = ["A", "C"].includes(local310)
      ? local307.size[1]
      : local307.size[0],
    local312 = 10;
  for (let local317 of [20, 50, 100, 200, 500, 1000]) {
    if (arg221.owner.length / local312 <= 185 && local311 / local312 <= 8)
      break;
    local312 = local317;
  }
  (arg221.owner.length / local312 > 185 || local311 / local312 > 8) &&
    (local312 =
      Math.ceil(Math.max(arg221.owner.length / 185, local311 / 8) / 1000) *
      1000);
  let local313 = 95,
    local314 = 30,
    local315 = arg221.owner.length / local312,
    local316 = local311 / local312;
  if (
    (fn15(
      arg223,
      13,
      32,
      "型材外形 1:" +
        local312 +
        " · " +
        local310 +
        " 面" +
        (local309 ? "（含端面斜切）" : ""),
      2.9,
      "title",
    ),
    local309)
  ) {
    let local318 = local309.start
        ? hardwareGeometry_d(local307, local309.start) / local312
        : 0,
      local319 = local309.end
        ? hardwareGeometry_d(local307, local309.end) / local312
        : 0,
      local320 =
        local309.start &&
        (local309.start.orient === 0 || local309.start.orient === 1)
          ? 0
          : local318,
      local321 =
        local309.start &&
        (local309.start.orient === 0 || local309.start.orient === 1)
          ? local318
          : 0,
      local322 =
        local309.end && (local309.end.orient === 0 || local309.end.orient === 1)
          ? 0
          : local319,
      local323 =
        local309.end && (local309.end.orient === 0 || local309.end.orient === 1)
          ? local319
          : 0;
    fn18(
      arg223,
      [
        [local313 + local320, local314],
        [local313 + local315 - local322, local314],
        [local313 + local315 - local323, local314 + local316],
        [local313 + local321, local314 + local316],
        [local313 + local320, local314],
      ],
      "outline",
    );
  } else fn19(arg223, local313, local314, local315, local316, "outline");
  for (let local324 of fn4(local307, local310, arg222))
    fn16(
      arg223,
      local313,
      local314 + local316 - local324 / local312,
      local313 + local315,
      local314 + local316 - local324 / local312,
      "groove",
    );
  fn15(arg223, 13, 35.5, "A4 按实际大小（100%）打印", 2.7);
}
function fn31(arg225, arg226) {
  let local325 = hardwareGeometry_c(arg225.owner?.endSlices);
  if (!local325) return;
  let local326 = arg225.definition.bounds,
    local327 = arg225.owner.length,
    local328 = local325.start
      ? hardwareGeometry_d(local326, local325.start)
      : 0,
    local329 = local325.end ? hardwareGeometry_d(local326, local325.end) : 0,
    local330 = Math.max(0, local327 - local328 - local329),
    local331 =
      (local325.start?.orient ?? local325.end?.orient ?? 0) % 2 === 0
        ? local326.size[0]
        : local326.size[1],
    local332 = 13,
    local333 = 46,
    local334 = 190,
    local335 = 80;
  (fn15(
    arg226,
    local332,
    local333 - 2,
    "端面斜切下料详图（锯切基准：外尖总长 L，内边校验短边）",
    3.2,
    "title",
  ),
    fn19(arg226, local332, local333, local334, local335, "frame"));
  let local336 = 136,
    local337 = Math.max(18, Math.min(30, local331 * 0.75)),
    local338 = local332 + 27,
    local339 = local333 + 25,
    local340 = local325.start
      ? Math.max(
          10,
          Math.min(
            28,
            local337 * Math.tan((local325.start.angle * Math.PI) / 180),
          ),
        )
      : 0,
    local341 = local325.end
      ? Math.max(
          10,
          Math.min(
            28,
            local337 * Math.tan((local325.end.angle * Math.PI) / 180),
          ),
        )
      : 0,
    local342 =
      !local325.start ||
      local325.start.orient === 0 ||
      local325.start.orient === 1,
    local343 =
      !local325.end || local325.end.orient === 0 || local325.end.orient === 1,
    local344 = [local338 + (local342 ? 0 : local340), local339],
    local345 = [local338 + local336 - (local343 ? 0 : local341), local339],
    local346 = [
      local338 + local336 - (local343 ? local341 : 0),
      local339 + local337,
    ],
    local347 = [local338 + (local342 ? local340 : 0), local339 + local337];
  (fn16(
    arg226,
    local338,
    local339 - 10,
    local338,
    local339 + local337 + 10,
    "dimension",
  ),
    fn16(
      arg226,
      local338 + local336,
      local339 - 10,
      local338 + local336,
      local339 + local337 + 10,
      "dimension",
    ),
    fn16(
      arg226,
      local338,
      local339 - 7,
      local338 + local336,
      local339 - 7,
      "stationDimension",
    ),
    fn15(
      arg226,
      local338 + local336 / 2 - 22,
      local339 - 9.5,
      "下料外总长 L = " + fn10(local327) + " mm",
      3.1,
      "stationText",
    ),
    fn18(arg226, [local344, local345, local346, local347, local344], "outline"),
    fn16(
      arg226,
      local338 + 4,
      local339 + local337 / 2,
      local338 + local336 - 4,
      local339 + local337 / 2,
      "groove",
    ));
  let local348 = Math.max(local344[0], local347[0]),
    local349 = Math.min(local345[0], local346[0]);
  (local349 > local348 + 12 &&
    (fn16(
      arg226,
      local348,
      local339 + local337 + 2,
      local348,
      local339 + local337 + 10,
      "dimension",
    ),
    fn16(
      arg226,
      local349,
      local339 + local337 + 2,
      local349,
      local339 + local337 + 10,
      "dimension",
    ),
    fn16(
      arg226,
      local348,
      local339 + local337 + 8,
      local349,
      local339 + local337 + 8,
      "stationDimension",
    ),
    fn15(
      arg226,
      (local348 + local349) / 2 - 20,
      local339 + local337 + 13,
      "短边校验 = " + fn10(local330) + " mm",
      2.9,
      "stationText",
    )),
    local325.start
      ? (fn15(
          arg226,
          local332 + 4,
          local339 + local337 / 2 - 3,
          "L 端 " + fn10(local325.start.angle) + "°",
          3.1,
          "tapMarker",
        ),
        fn15(
          arg226,
          local332 + 4,
          local339 + local337 / 2 + 2,
          "切深 " + fn10(local328) + "mm",
          2.5,
          "markerText",
        ),
        fn15(
          arg226,
          local332 + 4,
          local339 + local337 + 20,
          "L 端基准：" + value1[local325.start.orient],
          2.6,
          "dimensionText",
        ))
      : fn15(
          arg226,
          local332 + 4,
          local339 + local337 / 2,
          "L 端 90°直切",
          2.7,
          "dimensionText",
        ),
    local325.end
      ? (fn15(
          arg226,
          local338 + local336 + 3,
          local339 + local337 / 2 - 3,
          "R 端 " + fn10(local325.end.angle) + "°",
          3.1,
          "tapMarker",
        ),
        fn15(
          arg226,
          local338 + local336 + 3,
          local339 + local337 / 2 + 2,
          "切深 " + fn10(local329) + "mm",
          2.5,
          "markerText",
        ),
        fn15(
          arg226,
          local332 + 96,
          local339 + local337 + 20,
          "R 端基准：" + value1[local325.end.orient],
          2.6,
          "dimensionText",
        ))
      : fn15(
          arg226,
          local338 + local336 + 3,
          local339 + local337 / 2,
          "R 端 90°直切",
          2.7,
          "dimensionText",
        ));
}
function fn32(
  arg227,
  arg228,
  arg229,
  arg230,
  arg231,
  arg232,
  arg233,
  arg234,
  arg235,
) {
  let { owner: local350, definition: local351, quantity: local352 } = arg227,
    local353 = arg227.partNumbers || [local350.partNumber],
    local354 = local351.bounds.size;
  fn19(arg228, 8, 8, 281, 194, "frame");
  let local355 = !!hardwareGeometry_c(local350.endSlices),
    local356 = arg232?.startsWith("门框角部设计加工图")
      ? "门框角部设计加工图" + (arg233 ? " · " + arg233 + "面" : "")
      : arg233
        ? arg233 +
          "面加工（同件第" +
          arg234 +
          "/" +
          arg235 +
          "面）" +
          (local355 ? " · 含斜切" : "")
        : local355
          ? "型材端面斜切加工图"
          : "型材工厂加工图";
  (fn15(
    arg228,
    13,
    16,
    (local353.length === 1 ? local353[0] : arg231 + "-" + (arg233 || "端")) +
      " · 长 " +
      fn10(local350.length) +
      " mm · " +
      local356,
    4.3,
    "title",
  ),
    fn15(
      arg228,
      221,
      16,
      local351.sku || local351.abstractId || local351.name || "型号待核实",
      3,
      "title",
    ));
  let local357 =
    local353.length <= 6
      ? local353.join(" / ")
      : local353[0] + "…" + local353.at(-1) + "（完整编号附页）";
  (fn15(
    arg228,
    13,
    23,
    "图号 " +
      arg231 +
      " · " +
      local357 +
      "   长 " +
      fn10(local350.length) +
      " mm   数量 " +
      local352 +
      " 件   截面 " +
      fn10(local354[0]) +
      "×" +
      fn10(local354[1]) +
      " mm",
    3.1,
  ),
    fn15(arg228, 258, 23, "第 " + arg229 + " / " + arg230 + " 页", 2.8),
    fn16(arg228, 8, 27, 289, 27, "frame"),
    fn15(
      arg228,
      13,
      200,
      arg232?.startsWith("门框角部设计加工图")
        ? "单位 mm · L/R 为型材两端；角部孔位按已建门框几何，合页及安装工法未确认"
        : "单位 mm · L=局部 Z 0；R=局部 Z 长度 · 局部图同孔放大、不增加孔数；孔径和偏置见 H 表",
      2.6,
    ));
}
function fn33(
  arg236,
  arg237,
  arg238,
  arg239,
  arg240 = arg239.operations.length,
) {
  let local358 = [13, 28, 51, 66, 143, 175, 283],
    local359 = arg239.operations.length;
  fn15(
    arg236,
    13,
    arg238 - 3,
    "H 组加工表 · " +
      (local359 === arg240
        ? "每件 " + local359 + " 孔位"
        : "本面每件 " + local359 + " 孔位 · 整件 " + arg240 + " 孔位") +
      " · " +
      (local359 === arg240 ? "本组" : "本面合计") +
      " " +
      local359 * arg239.quantity +
      " 孔位 · 数量按型材件数计",
    3.1,
    "title",
  );
  let local360 = arg238 + value4 + arg237.length * value5;
  fn19(arg236, 13, arg238, 270, local360 - arg238, "frame");
  for (let local361 of local358.slice(1, -1))
    fn16(arg236, local361, arg238, local361, local360, "frame");
  for (let local362 = 0; local362 < arg237.length; local362++)
    fn16(
      arg236,
      13,
      arg238 + value4 + local362 * value5,
      283,
      arg238 + value4 + local362 * value5,
      "frame",
    );
  (["组号", "入口", "孔数", "距 L 端 Z (mm)", "距指定边", "加工规格"].forEach(
    (arg241, arg242) =>
      fn15(arg236, local358[arg242] + 1, arg238 + 4.5, arg241, 2.55, "header"),
  ),
    arg237.forEach((arg243, arg244) =>
      [
        arg243.id,
        arg243.face,
        arg243.count,
        arg243.stations,
        arg243.transverse,
        arg243.spec,
      ].forEach((arg245, arg246) =>
        fn15(
          arg236,
          local358[arg246] + 1,
          arg238 + 10.5 + arg244 * value5,
          arg245,
          2.45,
        ),
      ),
    ));
}
function export_c(arg247) {
  let local363 = [],
    local364 = [];
  for (let [local365, local366] of arg247.panels.entries()) {
    let local367 = local363.length,
      local368 = [],
      local369 = [],
      local370 = fn8(local366.definition.meshData),
      local371 = fn20(local366),
      local372 = fn22(local366, local371),
      local373 = [..."ABCD"].filter((arg248) =>
        local366.operations.some(
          (arg249) =>
            arg249.kind !== "tapAnnotation" && fn12(arg249) === arg248,
        ),
      ),
      local374 = "G" + String(local365 + 1).padStart(3, "0"),
      local375 = local366.partNumbers || [local366.owner.partNumber],
      local376 = local375.length > 6 ? Math.ceil(local375.length / 40) : 0,
      local377 = 0,
      local378 = local366.operations.filter(
        (arg250) => arg250.kind === "tapAnnotation",
      );
    local364.push({
      code: local374,
      panel: local366,
      start: local363.length + 1,
      taps: local378,
      sideHoles: local366.operations.length - local378.length,
    });
    for (
      let local379 = 0, local380 = 0;
      local380 < local372.length;
      local379++
    ) {
      let local381 = [],
        local382 = local379 === 0;
      if (
        (fn32(
          local366,
          local381,
          local379 + 1,
          local377,
          local374,
          arg247.title,
          local382 ? local373[0] : null,
          1,
          local373.length,
        ),
        local382)
      ) {
        if (
          (fn30(local366, local370, local381),
          local373.length || local378.length
            ? fn29(
                local366,
                local370,
                local371,
                local381,
                local373[0] || "A",
                local368,
              )
            : hardwareGeometry_c(local366.owner?.endSlices) &&
              fn31(local366, local381),
          !local378.length)
        )
          (fn23(local366, local370, local371, local381, "A", 240, 50, 15.5),
            fn23(local366, local370, local371, local381, "B", 265, 50, 15.5));
        else {
          let local385 = local378.filter((arg251) => arg251.end === "A"),
            local386 = local378.filter((arg252) => arg252.end === "B"),
            fn74 = (arg253) =>
              arg253
                .map((arg254) =>
                  fn14([
                    arg254.localXY,
                    arg254.thread,
                    arg254.effectiveDepthMm,
                    arg254.pilotDiameterMm ?? null,
                  ]),
                )
                .sort(),
            local387 =
              local385.length > 0 &&
              local385.length === local386.length &&
              fn14(fn74(local385)) === fn14(fn74(local386));
          local387
            ? fn23(
                local366,
                local370,
                local371,
                local381,
                "A",
                241,
                55,
                25,
                true,
              )
            : (local385.length &&
                fn23(
                  local366,
                  local370,
                  local371,
                  local381,
                  "A",
                  local385.length && local386.length ? 216 : 241,
                  55,
                  25,
                  true,
                ),
              local386.length &&
                fn23(
                  local366,
                  local370,
                  local371,
                  local381,
                  "B",
                  252,
                  55,
                  25,
                  true,
                ));
          let local388 = 210,
            local389 = local387
              ? "每件两端各 " + local385.length + " 孔"
              : "每件 L 端 " +
                local385.length +
                " 孔 / R 端 " +
                local386.length +
                " 孔";
          (fn15(
            local381,
            local388,
            91,
            "型材 " + local366.quantity + " 件 · " + local389,
            2.5,
            "tapMarker",
          ),
            fn15(
              local381,
              local388,
              95,
              "每件攻牙共 " +
                local378.length +
                " 孔 · 本组攻牙共 " +
                local378.length * local366.quantity +
                " 孔",
              2.5,
              "tapMarker",
            ));
          let local390 = [
            ...new Set(
              local378.map(
                (arg255) =>
                  arg255.thread +
                  " · 有效深" +
                  fn10(arg255.effectiveDepthMm) +
                  " mm",
              ),
            ),
          ];
          if (local387)
            fn15(
              local381,
              local388,
              100,
              local390.length === 1
                ? "两端攻丝 " + local390[0]
                : "两端攻丝 · 各孔规格见 H 组",
              2.5,
              "tapMarker",
            );
          else
            for (let [local391, [local392, local393]] of [
              ["L", local385],
              ["R", local386],
            ]
              .filter(([, arg256]) => arg256.length)
              .entries()) {
              let local394 = [
                ...new Set(
                  local393.map(
                    (arg257) =>
                      arg257.thread +
                      " · 有效深" +
                      fn10(arg257.effectiveDepthMm) +
                      " mm",
                  ),
                ),
              ];
              fn15(
                local381,
                local388,
                100 + local391 * 4,
                local394.length === 1
                  ? local392 + "端攻丝 " + local394[0]
                  : local392 + "端攻丝 · 各孔规格见 H 组",
                2.5,
                "tapMarker",
              );
            }
        }
      } else
        fn15(
          local381,
          13,
          48,
          "孔组续页 · 型材、长度与件数同首页；站位均从 L 端测量。",
          3,
        );
      let local383 = local382 ? fn27(local372, local368) : 19,
        local384 = value3 + value4 + local383 * value5 + 3;
      (fn33(
        local381,
        local372.slice(local380, local380 + local383),
        local382 ? value3 : 60,
        local366,
      ),
        (local380 += local383),
        local363.push({
          panel: local366,
          items: local381,
          number: local379 + 1,
          total: local377,
        }),
        local382 &&
          local373.length &&
          local369.push({
            face: local373[0],
            items: local381,
            detailTop: local384,
          }));
    }
    for (let local395 = 1; local395 < local373.length; local395++) {
      let local396 = [],
        local397 = local363.length - local367 + 1;
      (fn32(
        local366,
        local396,
        local397,
        local377,
        local374,
        arg247.title,
        local373[local395],
        local395 + 1,
        local373.length,
      ),
        fn15(local396, 13, 38, local373[local395] + " 面加工续页", 3, "title"),
        fn29(
          local366,
          local370,
          local371,
          local396,
          local373[local395],
          local368,
        ));
      let local398 = fn22(
          local366,
          local371.filter(
            (arg258) => arg258.face === local373[local395] + " 面",
          ),
        ),
        local399 = {
          ...local366,
          operations: local366.operations.filter(
            (arg259) => fn12(arg259) === local373[local395],
          ),
        },
        local400 = fn27(
          local398,
          local368.filter((arg260) => arg260.face === local373[local395]),
        );
      (fn33(
        local396,
        local398.slice(0, local400),
        value3,
        local399,
        local366.operations.length,
      ),
        local363.push({
          panel: local366,
          items: local396,
          number: local397,
          total: local377,
        }),
        local369.push({
          face: local373[local395],
          items: local396,
          detailTop: value3 + value4 + local400 * value5 + 3,
        }));
      for (
        let local401 = local400;
        local401 < local398.length;
        local401 += 19
      ) {
        let local402 = [],
          local403 = local363.length - local367 + 1;
        (fn32(local366, local402, local403, local377, local374, arg247.title),
          fn15(
            local402,
            13,
            48,
            local373[local395] + " 面孔组续表 · 站位均从 L 端测量",
            3,
            "title",
          ),
          fn33(
            local402,
            local398.slice(local401, local401 + 19),
            60,
            local399,
            local366.operations.length,
          ),
          local363.push({
            panel: local366,
            items: local402,
            number: local403,
            total: local377,
          }));
      }
    }
    for (let {
      face: local404,
      items: local405,
      detailTop: local406,
    } of local369) {
      let local407 = fn28(
        local405,
        local366,
        local370,
        local368.filter((arg261) => arg261.face === local404),
        local406,
      );
      for (; local407.length;) {
        let local408 = [],
          local409 = local363.length - local367 + 1;
        (fn32(
          local366,
          local408,
          local409,
          local377,
          local374,
          arg247.title,
          local404,
          local373.indexOf(local404) + 1,
          local373.length,
        ),
          fn15(
            local408,
            13,
            38,
            local404 + " 面侧孔详图续页 · 孔径、偏置及数量见 H 组加工表",
            3,
            "title",
          ),
          (local407 = fn28(local408, local366, local370, local407, 44)),
          local363.push({
            panel: local366,
            items: local408,
            number: local409,
            total: local377,
          }));
      }
    }
    for (let local410 = 0; local410 < local376; local410++) {
      let local411 = [],
        local412 = local363.length - local367 + 1;
      (fn32(local366, local411, local412, local377, local374, arg247.title),
        fn15(
          local411,
          13,
          38,
          "同工艺型材完整编号 · 数量 " + local366.quantity + " 件",
          3.5,
          "title",
        ),
        local375
          .slice(local410 * 40, (local410 + 1) * 40)
          .forEach((arg262, arg263) =>
            fn15(
              local411,
              13 + Math.floor(arg263 / 20) * 130,
              48 + (arg263 % 20) * 6.4,
              arg262,
              3,
            ),
          ),
        local363.push({
          panel: local366,
          items: local411,
          number: local412,
          total: local377,
        }));
    }
    local377 = local363.length - local367;
    for (let local413 of local363.slice(local367)) {
      local413.total = local377;
      let local414 = local413.items.find(
        (arg264) =>
          arg264.type === "text" && arg264.x === 258 && arg264.y === 23,
      );
      local414 &&
        (local414.value = "第 " + local413.number + " / " + local377 + " 页");
    }
  }
  if (local364.length) {
    let local415 = Math.ceil(local364.length / 18),
      local416 = [];
    for (let local417 = 0; local417 < local415; local417++) {
      let local418 = [];
      (fn19(local418, 8, 8, 281, 194, "frame"),
        fn15(local418, 13, 17, "加工图目录 · 按实际工艺分组", 5, "title"),
        fn15(
          local418,
          230,
          17,
          "第 " + (local417 + 1) + " / " + local415 + " 页",
          2.8,
        ),
        fn15(local418, 13, 24, "图号 / 型号与编号", 2.8, "header"),
        fn15(local418, 110, 24, "长度", 2.8, "header"),
        fn15(local418, 138, 24, "件数", 2.8, "header"),
        fn15(local418, 158, 24, "侧孔/件", 2.8, "header"),
        fn15(local418, 186, 24, "L 端攻丝/件", 2.8, "header"),
        fn15(local418, 225, 24, "R 端攻丝/件", 2.8, "header"),
        fn15(local418, 266, 24, "图纸页", 2.8, "header"),
        fn16(local418, 13, 27, 283, 27, "frame"),
        local364
          .slice(local417 * 18, (local417 + 1) * 18)
          .forEach((arg265, arg266) => {
            let { panel: local419, taps: local420 } = arg265,
              local421 = 33 + arg266 * 8,
              local422 = local419.partNumbers || [local419.owner.partNumber],
              local423 =
                local422.length <= 3
                  ? local422.join("/")
                  : local422[0] +
                    "…" +
                    local422.at(-1) +
                    "（" +
                    (local422.length > 6 ? "编号附页" : "完整编号见图头") +
                    "）";
            (fn15(
              local418,
              13,
              local421,
              arg265.code +
                " " +
                (local419.definition.sku ||
                  local419.definition.abstractId ||
                  ""),
              2.55,
            ),
              fn15(local418, 13, local421 + 3.1, local423, 2.05),
              fn15(local418, 110, local421, fn10(local419.owner.length), 2.7),
              fn15(local418, 138, local421, String(local419.quantity), 2.7),
              fn15(local418, 158, local421, String(arg265.sideHoles), 2.7),
              fn15(
                local418,
                186,
                local421,
                String(local420.filter((arg267) => arg267.end === "A").length),
                2.7,
              ),
              fn15(
                local418,
                225,
                local421,
                String(local420.filter((arg268) => arg268.end === "B").length),
                2.7,
              ),
              fn15(
                local418,
                266,
                local421,
                String(arg265.start + local415),
                2.7,
              ));
          }),
        fn15(
          local418,
          13,
          197,
          "每行侧孔及 L/R 端攻丝均按单件计；完整成员编号见对应图头或附页。",
          2.6,
        ),
        local416.push({
          panel: null,
          items: local418,
          number: local417 + 1,
          total: local415,
        }));
    }
    local363.unshift(...local416);
  }
  if (arg247.hardware?.length || arg247.nodes?.length) {
    let local424 = [
      ...(arg247.hardware || []).map((arg269) =>
        arg269.role === "clip"
          ? "弹性扣件 " +
            (arg269.sku || "规格待定") +
            " · " +
            arg269.quantity +
            " 个" +
            (arg269.pairedScrew
              ? "；配套 " +
                (arg269.pairedScrew.standard === "ISO 7380-1"
                  ? "半圆头螺丝"
                  : "螺丝") +
                " " +
                arg269.pairedScrew.standard +
                " " +
                arg269.pairedScrew.thread +
                "×" +
                arg269.pairedScrew.lengthMm +
                "（见螺丝行）"
              : "")
          : arg269.role === "cover"
            ? "装饰盖 " +
              (arg269.sku || "规格待定") +
              " · " +
              arg269.quantity +
              " 个"
            : arg269.standard === "无头全牙紧定螺丝"
              ? "全牙螺杆 " +
                arg269.thread +
                "×" +
                arg269.lengthMm +
                " · " +
                arg269.quantity +
                " 根"
              : (arg269.standard === "DIN 912"
                  ? "杯头螺丝"
                  : arg269.standard === "ISO 7380-1"
                    ? "半圆头螺丝"
                    : "螺丝") +
                " " +
                (arg269.standard || arg269.sku || "规格待定") +
                " " +
                (arg269.thread || "") +
                "×" +
                (arg269.lengthMm || "") +
                " · " +
                arg269.quantity +
                " 颗",
      ),
      ...(arg247.nodes || []).flatMap((arg270) => [
        "节点 " +
          (arg270.profileIds || [])
            .map((arg271) => arg247.entities?.get(arg271)?.partNumber || arg271)
            .join(" / "),
        ...(arg270.steps || []).map(
          (arg272) =>
            arg272.order +
            ". " +
            (arg272.description || arg272.action) +
            " · " +
            (arg272.status || "待核实"),
        ),
      ]),
    ];
    for (let local425 = 0; local425 < local424.length; local425 += 24) {
      let local426 = [];
      (fn19(local426, 8, 8, 281, 194, "frame"),
        fn15(local426, 13, 17, "配套与装配说明", 5, "title"),
        fn15(
          local426,
          260,
          17,
          "第 " + (Math.floor(local425 / 24) + 1) + " 页",
          2.8,
        ),
        local424
          .slice(local425, local425 + 24)
          .forEach((arg273, arg274) =>
            fn15(local426, 15, 30 + arg274 * 6.5, arg273, 3),
          ),
        fn15(
          local426,
          13,
          198,
          "配套数量按连接记录统计，不按加工图张数倍乘。",
          2.6,
        ),
        local363.push({
          panel: null,
          items: local426,
          number: 1,
          total: 1,
        }));
    }
  }
  return {
    pages: local363,
    width: value2.width,
    height: value2.height,
    hardware: arg247.hardware || [],
    nodes: arg247.nodes || [],
    entities: arg247.entities || new Map(),
    title: arg247.title,
  };
}
function fn34(arg275, arg276) {
  let local427 = {
      outline: "#111",
      section: "#111",
      groove: "#555",
      hole: "#000",
      counterbore: "#000",
      tap: "#000",
      tapMarker: "#c22",
      dimension: "#111",
      stationDimension: "#173b69",
      frame: "#666",
      marker: "#000",
    },
    local428 = arg275.items.map((arg277) =>
      arg277.type === "line"
        ? '<line x1="' +
          arg277.x1 +
          '" y1="' +
          arg277.y1 +
          '" x2="' +
          arg277.x2 +
          '" y2="' +
          arg277.y2 +
          '" stroke="' +
          (local427[arg277.style] || local427.outline) +
          '" stroke-width="' +
          (arg277.style === "section" ? 0.36 : 0.24) +
          '"/>'
        : arg277.type === "circle"
          ? '<circle cx="' +
            arg277.x +
            '" cy="' +
            arg277.y +
            '" r="' +
            arg277.r +
            '" fill="' +
            (arg277.style === "tapMarker" ? "#c22" : "white") +
            '" stroke="' +
            (local427[arg277.style] || local427.hole) +
            '" stroke-width=".35"/>'
          : '<text x="' +
            arg277.x +
            '" y="' +
            arg277.y +
            '"' +
            (arg277.angle
              ? ' transform="rotate(' +
                arg277.angle +
                " " +
                arg277.x +
                " " +
                arg277.y +
                ')"'
              : "") +
            ' font-size="' +
            arg277.size +
            '" fill="' +
            (arg277.style === "tapMarker"
              ? "#c22"
              : arg277.style === "stationText"
                ? "#173b69"
                : "#111") +
            '" font-family="Microsoft YaHei, Noto Sans CJK SC, sans-serif">' +
            fn11(arg277.value) +
            "</text>",
    );
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    arg276.width +
    'mm" height="' +
    arg276.height +
    'mm" viewBox="0 0 ' +
    arg276.width +
    " " +
    arg276.height +
    '" role="img"><rect width="100%" height="100%" fill="white"/>' +
    local428.join("") +
    "</svg>"
  );
}
function export_d(arg278) {
  let local429 = arg278.pages.length * (arg278.height + 6),
    local430 = arg278.pages
      .map((arg279, arg280) => {
        let local431 = fn34(arg279, arg278)
          .replace(/^<svg[^>]*>/, "")
          .replace(/<\/svg>$/, "");
        return (
          '<g transform="translate(0 ' +
          arg280 * (arg278.height + 6) +
          ')">' +
          local431 +
          "</g>"
        );
      })
      .join("");
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="' +
    Math.round((local429 / arg278.width) * 1120) +
    '" viewBox="0 0 ' +
    arg278.width +
    " " +
    local429 +
    '" role="img" aria-label="' +
    fn11(arg278.title || "型材加工图") +
    '">' +
    local430 +
    "</svg>"
  );
}
function export_f(arg281) {
  let local432 =
      Array.isArray(arg281.profileSummary?.rows) &&
      arg281.profileSummary.rows.length > 0,
    local433 =
      arg281.panels?.length || !local432
        ? export_c(arg281)
        : {
            pages: [],
          },
    fn75 = (arg282) =>
      String(arg282 ?? "").replace(
        /[&<>"']/g,
        (arg283) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[arg283],
      ),
    local434 = fn75(arg281.title || "型材工厂加工图"),
    fn76 = (arg284) =>
      Array.from(String(arg284 ?? "")).reduce(
        (arg285, arg286) => arg285 + (arg286.charCodeAt(0) < 128 ? 0.6 : 1),
        0,
      ),
    local435 = Array.isArray(arg281.profileSummary?.rows)
      ? arg281.profileSummary.rows
      : [],
    fn77 = (arg287) =>
      6.5 +
      4 *
        Math.max(
          Math.ceil(fn76(arg287.spec) / 22),
          Math.ceil(fn76(arg287.material) / 12),
          Math.ceil(fn76(arg287.machining) / 20),
          Math.ceil(fn76(arg287.partNumbers) / 22),
          1,
        ),
    local436 = [],
    local437 = [],
    local438 = 0;
  for (let local448 of local435) {
    let local449 = fn77(local448);
    (local437.length &&
      local438 + local449 > 126 &&
      (local436.push(local437), (local437 = []), (local438 = 0)),
      local437.push(local448),
      (local438 += local449));
  }
  local437.length && local436.push(local437);
  let local439 = Array.isArray(arg281.directory) ? arg281.directory : [],
    fn78 = (arg288) =>
      6 +
      4 *
        Math.max(
          Math.ceil(fn76(arg288.position) / 8),
          Math.ceil(fn76(arg288.partNumber) / 20),
          Math.ceil(fn76(arg288.status) / 12),
          Math.ceil(fn76(arg288.drawing) / 28),
          1,
        ),
    local440 = [],
    local441 = [],
    local442 = 0;
  for (let local450 of local439) {
    let local451 = fn78(local450);
    if (local451 > 130)
      throw Error(
        "型材 " + local450.partNumber + " 的目录文字过长，无法安全排版 PDF",
      );
    (local441.length &&
      local442 + local451 > 130 &&
      (local440.push(local441), (local441 = []), (local442 = 0)),
      local441.push(local450),
      (local442 += local451));
  }
  local441.length && local440.push(local441);
  let local443 = local436.length + local433.pages.length + local440.length,
    local444 = [],
    local445 = 0;
  for (let local452 of local436) {
    let local453 = local452
        .map(
          (arg289) =>
            "<tr" +
            (arg289.unmachined ? ' class="unmachined"' : "") +
            "><td>" +
            ++local445 +
            "</td><td>" +
            fn75(arg289.spec) +
            "</td><td>" +
            fn75(arg289.material) +
            '</td><td class="num">' +
            fn75(arg289.lengthMm) +
            '</td><td class="num">' +
            fn75(arg289.quantity) +
            "</td><td>" +
            fn75(arg289.machining) +
            "</td><td>" +
            fn75(arg289.partNumbers) +
            "</td></tr>",
        )
        .join(""),
      local454 = arg281.profileSummary;
    local444.push(
      '<section class="page directory summary"><h1>全工程铝型材清单明细（含无加工仅下料型材）</h1><p>共 ' +
        fn75(local454.rows.length) +
        " 项，总计 <strong>" +
        fn75(local454.totalPieces) +
        "</strong> 支 / <strong>" +
        fn75(local454.totalMeters) +
        "</strong> m（其中有加工 " +
        fn75(local454.machinedPieces) +
        " 支，无加工仅下料 <strong>" +
        fn75(local454.unmachinedPieces) +
        '</strong> 支）。请加工厂按本明细核对全部铝型材备料与下料，切勿漏掉无加工型材。</p><table class="summary-table"><thead><tr><th>序号</th><th>型号 / 规格</th><th>材质 / 颜色</th><th>下料长度 (mm)</th><th>数量 (支)</th><th>加工状态 / 说明</th><th>对应零件号</th></tr></thead><tbody>' +
        local453 +
        '</tbody></table><span class="sheet-page">第 ' +
        (local444.length + 1) +
        " / " +
        local443 +
        " 页</span></section>",
    );
  }
  let local446 = local433.pages
      .map(
        (arg290, arg291) =>
          '<section class="page">' +
          fn34(arg290, local433) +
          '<span class="sheet-page">第 ' +
          (local444.length + arg291 + 1) +
          " / " +
          local443 +
          " 页</span></section>",
      )
      .join(""),
    local447 = [];
  for (let local455 of local440) {
    let local456 = local455
      .map(
        (arg292) =>
          "<tr><td>" +
          fn75(arg292.position) +
          "</td><td>" +
          fn75(arg292.partNumber) +
          "</td><td>" +
          fn75(arg292.status) +
          "</td><td>" +
          fn75(arg292.drawing) +
          "</td></tr>",
      )
      .join("");
    local447.push(
      '<section class="page directory"><h1>全工程型材成员核对目录 · 附录</h1><p>模型型材 ' +
        arg281.modelCount +
        " 件；有加工图纸 " +
        arg281.drawingCount +
        " 件；全部成员逐件状态见下表。</p><table><thead><tr><th>清单位置</th><th>零件号</th><th>状态</th><th>图纸</th></tr></thead><tbody>" +
        local456 +
        '</tbody></table><span class="sheet-page">第 ' +
        (local444.length + local433.pages.length + local447.length + 1) +
        " / " +
        local443 +
        " 页</span></section>",
    );
  }
  return (
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>' +
    local434 +
    '</title><style>@page{size:A4 landscape;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0}body{font-family:"Microsoft YaHei","Noto Sans CJK SC",sans-serif;color:#203745}.page{width:297mm;height:210mm;position:relative;break-after:page;overflow:hidden}.page:last-child{break-after:auto}.page>svg{display:block;width:297mm;height:210mm}.sheet-page{position:absolute;right:11mm;bottom:4mm;font-size:8pt}.directory{padding:13mm 14mm}.directory h1{font-size:16pt;margin:0 0 4mm}.directory p{font-size:9pt;margin:0 0 5mm}.directory table{width:100%;border-collapse:collapse;font-size:8pt;table-layout:fixed}.directory th,.directory td{border:1px solid #cedae8;padding:2mm 2.5mm;word-break:break-all}.directory th{background:#eaf2fb}.directory th:nth-child(1){width:14%}.directory th:nth-child(2){width:31%}.directory th:nth-child(3){width:18%}.summary .summary-table th:nth-child(1){width:6%;text-align:center}.summary .summary-table th:nth-child(2){width:24%}.summary .summary-table th:nth-child(3){width:12%}.summary .summary-table th:nth-child(4){width:12%;text-align:right}.summary .summary-table th:nth-child(5){width:9%;text-align:right}.summary .summary-table th:nth-child(6){width:19%}.summary .summary-table th:nth-child(7){width:18%}.summary .summary-table td:first-child{text-align:center}.summary .summary-table td.num{text-align:right;font-variant-numeric:tabular-nums}.summary .summary-table tr.unmachined td{background:#fff8eb}</style></head><body>' +
    local444.join("") +
    local446 +
    local447.join("") +
    "</body></html>"
  );
}
import * as THREE from "three";
var value7 = [
    "#0f6b8a",
    "#e07022",
    "#1b8a5a",
    "#c92a6a",
    "#6d42c7",
    "#2563eb",
    "#b45309",
    "#0d9488",
    "#be123c",
    "#4f46e5",
    "#15803d",
    "#a21caf",
    "#0369a1",
    "#c2410c",
  ],
  fn35 = (arg293) =>
    String(arg293 ?? "").replace(
      /[&<>"']/g,
      (arg294) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[arg294],
    ),
  fn36 = (arg295) =>
    Number.isFinite(arg295) ? String(Number(arg295.toFixed(1))) : "";
function fn37(arg296) {
  let local457 = String(arg296?.abstractId || arg296?.name || "")
    .trim()
    .match(
      /\b(2020|2040|2060|2080|3030|3060|3090|4040|4080|4545|5050|6060|8080)\b/,
    );
  if (local457) return local457[1] + " 型材";
  let local458 = arg296?.bounds?.size;
  if (local458 && local458.length >= 2) {
    let local459 = Math.round(Math.min(local458[0], local458[1])),
      local460 = Math.round(Math.max(local458[0], local458[1]));
    if (local459 >= 10 && local460 >= 10)
      return "" + local459 + local460 + " 型材";
  }
  return arg296?.name || "铝型材";
}
function fn38(arg297) {
  if (arg297.length <= 6) return arg297.join("、");
  let local461 = arg297.map((arg298) => {
    let local462 = /^([A-Za-z]+)(\d+)$/.exec(arg298);
    return local462
      ? {
          p: local462[1],
          n: Number(local462[2]),
          c: arg298,
        }
      : null;
  });
  if (local461.every(Boolean)) {
    let local463 = [];
    for (let local464 of local461) {
      let local465 = local463.at(-1);
      local465 && local465.p === local464.p && local464.n === local465.end + 1
        ? (local465.end = local464.n)
        : local463.push({
            p: local464.p,
            start: local464.n,
            end: local464.n,
            pad: local464.c.slice(local464.p.length).length,
          });
    }
    return local463
      .map((arg299) =>
        arg299.start === arg299.end
          ? "" + arg299.p + String(arg299.start).padStart(arg299.pad, "0")
          : "" +
            arg299.p +
            String(arg299.start).padStart(arg299.pad, "0") +
            "–" +
            arg299.p +
            String(arg299.end).padStart(arg299.pad, "0"),
      )
      .join("、");
  }
  return arg297.slice(0, 5).join("、") + " 等 " + arg297.length + " 根";
}
function fn39(arg300, arg301) {
  let local466 = arg301.entities.find(
      (arg302) =>
        arg302.id === arg300.srcEntityId || arg302.id === arg300.hostEntityId,
    ),
    local467 = local466 ? arg301.definitions[local466.componentId] : null,
    local468 =
      arg300.specification?.series || arg300.specification?.profileSeries || "",
    local469 = String(local468).match(/^(20|30|40|45|50|60|80)/)?.[1] || "",
    local470 = local469 ? local469 + "系列" : "",
    local471 = [];
  if (arg300.kind === "counterbore-tap") {
    let local472 = arg300.specifiedHardware?.find(
        (arg303) => arg303.role === "screw",
      ),
      local473 = local472
        ? (local472.thread || "M8") + "×" + (local472.lengthMm || "")
        : "杯头螺丝";
    return (
      local471.push({
        name: ((local472?.thread || "") + " 沉头杯头螺丝").trim(),
        spec: local473,
        qty: 1,
        icon: "screw",
      }),
      {
        key: "counterbore-" + local469 + "-" + local473,
        title: (local470 + "端面攻丝沉头连接").trim(),
        items: local471,
      }
    );
  }
  if (arg300.kind === "spring-clip") {
    let local474 = arg300.specifiedHardware?.find(
        (arg304) => arg304.role === "clip",
      ),
      local475 = arg300.specifiedHardware?.find(
        (arg305) => arg305.role === "screw",
      );
    return (
      local471.push({
        name: (local470 + "弹性扣件").trim(),
        spec: local474?.sku || "内置扣件",
        qty: 1,
        icon: "clip",
      }),
      local471.push({
        name: ((local475?.thread || "") + " 半圆头螺丝").trim(),
        spec: local475 ? local475.thread + "×" + local475.lengthMm : "配套螺丝",
        qty: 1,
        icon: "screw",
      }),
      {
        key: "spring-" + local469 + "-" + (local475?.lengthMm || ""),
        title: (local470 + "弹性扣件连接").trim(),
        items: local471,
      }
    );
  }
  if (arg300.kind === "opposed-stud") {
    let local476 = arg300.specifiedHardware?.find(
      (arg306) => arg306.role === "screw",
    );
    return local476
      ? (local471.push({
          name: ((local476.thread || "") + " 无头全牙螺杆").trim(),
          spec: (local476.thread || "") + "×" + (local476.lengthMm || ""),
          qty: 1,
          icon: "stud",
        }),
        {
          key: "opposed-" + local469 + "-" + (local476.lengthMm || ""),
          title: (local470 + "对向共轴螺杆连接").trim(),
          items: local471,
        })
      : null;
  }
  if (arg300.kind === "corner-bracket") {
    let local477 = arg300.specification?.code || "",
      local478 = arg301.entities.find(
        (arg307) => arg307.id === arg300.connectorEntityIds?.[0],
      ),
      local479 = (local478 ? arg301.definitions[local478.componentId] : null)
        ?.cornerBracketSpec;
    return (
      local471.push({
        name: (local470 + "角码本体 " + local477).trim(),
        spec: local479?.profileStandard || local470 + "连接件",
        qty: 1,
        icon: "bracket",
      }),
      local471.push({
        name: local479?.screw || "内六角螺丝",
        spec: "角码配套",
        qty: 2,
        icon: "screw",
      }),
      local471.push({
        name: local479?.tNut || "T 型螺母",
        spec: "入槽固定",
        qty: 2,
        icon: "tnut",
      }),
      local471.push({
        name: local479?.washer || "圆形垫片",
        spec: "防松垫片",
        qty: 2,
        icon: "washer",
      }),
      {
        key: "corner-" + (local477 || local469),
        title: (
          local470 +
          "直角角码连接" +
          (local477 ? " (" + local477 + ")" : "")
        ).trim(),
        items: local471,
      }
    );
  }
  if (arg300.kind === "slot-angle") {
    let local480 = arg301.entities.find(
        (arg308) => arg308.id === arg300.connectorEntityIds?.[0],
      ),
      local481 = local480
        ? arg301.definitions[local480.componentId]?.slotPlateSpec
        : null,
      local482 = local481?.series ? local481.series + "系列" : local470;
    return (
      local471.push({
        name: (local482 + "内置角槽").trim(),
        spec: local482 + "连接件本体",
        qty: 1,
        icon: "slot-angle",
      }),
      local471.push({
        name: (local481?.screw || "M6") + " 内六角顶丝",
        spec: "紧定螺钉",
        qty: 2,
        icon: "grub",
      }),
      {
        key: "slot-angle-" + (local481?.series || local469),
        title: (local482 + "内置角槽连接").trim(),
        items: local471,
      }
    );
  }
  if (arg300.kind === "flat-plate") {
    let local483 = arg301.entities.find(
        (arg309) => arg309.id === arg300.connectorEntityIds?.[0],
      ),
      local484 = local483
        ? arg301.definitions[local483.componentId]?.slotPlateSpec
        : null,
      local485 = local484?.series ? local484.series + "系列" : local470,
      local486 = local484?.shape || "L",
      local487 = local484?.count || 4;
    return (
      local471.push({
        name: (local485 + " " + local486 + " 型外置连接板").trim(),
        spec: local485 + "平板连接件",
        qty: 1,
        icon: "plate",
      }),
      local471.push({
        name: (local484?.screw || "M6") + " 圆头螺丝",
        spec: "连接板配套",
        qty: local487,
        icon: "screw",
      }),
      local471.push({
        name: "" + (local484?.nut || "T 型螺母"),
        spec: "入槽螺母",
        qty: local487,
        icon: "tnut",
      }),
      {
        key: "flat-plate-" + (local484?.series || local469) + "-" + local486,
        title: (local485 + " " + local486 + " 型外置连接板").trim(),
        items: local471,
      }
    );
  }
  if (arg300.kind === "slider")
    return (
      local471.push({
        name: (local470 + "内六角滑块组件").trim(),
        spec: "隐形内置连接",
        qty: 1,
        icon: "clip",
      }),
      {
        key: "slider-" + local469,
        title: (local470 + "滑块连接").trim(),
        items: local471,
      }
    );
  if (arg300.kind === "three-way-joint")
    return (
      local471.push({
        name: (local470 + "三维角接头").trim(),
        spec: "三向转角件",
        qty: 1,
        icon: "cube",
      }),
      {
        key: "three-way-" + local469,
        title: (local470 + "三维角接头").trim(),
        items: local471,
      }
    );
  if (arg300.kind === "end-cap") {
    let local488 = arg300.specification,
      local489 =
        local488?.material === "acrylic"
          ? "亚克力"
          : local488?.material === "aluminum"
            ? "铝合金"
            : "塑料";
    return (
      local471.push({
        name: ((local488?.series || "") + " " + local489 + "端盖").trim(),
        spec: local488?.material === "plastic" ? "免攻丝直插" : "端面封口",
        qty: 1,
        icon: "cap",
      }),
      local488?.fastener &&
        local471.push({
          name: "倒边内六角螺丝",
          spec: local488.fastener,
          qty: arg300.holes?.length || 1,
          icon: "screw",
        }),
      {
        key:
          "end-cap-" +
          (local488?.material || "") +
          "-" +
          (local488?.series || ""),
        title: ((local488?.series || "") + " " + local489 + "端盖安装").trim(),
        items: local471,
      }
    );
  }
  if (arg300.kind === "floor-mount") {
    let local490 =
      arg301.entities.find(
        (arg310) => arg310.id === arg300.connectorEntityIds?.[0],
      )?.name ||
      local467?.name ||
      "地脚 / 脚轮";
    return (
      local471.push({
        name: local490,
        spec: "底部承重安装",
        qty: 1,
        icon: "foot",
      }),
      {
        key: "floor-" + local490,
        title: "底部地脚 / 脚轮安装（" + local490 + "）",
        items: local471,
      }
    );
  }
  return null;
}
function export_g(arg311, arg312) {
  let local491 = [],
    local492 = [],
    local493 = 1,
    local494 = 1,
    local495 = 1,
    local496 = 1;
  for (let local501 of arg311.entities || []) {
    if (local501.hidden) continue;
    let local502 = arg311.definitions?.[local501.componentId];
    if (
      local501.type === "component" &&
      local502?.kind === "profile" &&
      Number.isFinite(local501.length) &&
      local501.length > 0
    ) {
      let local503 = new THREE.Quaternion(
          ...(local501.quaternion || [0, 0, 0, 1]),
        ),
        local504 = new THREE.Vector3(...(local501.position || [0, 0, 0])),
        local505 = local502.bounds ||
          local502.meshData?.bounds || {
            min: [-15, -15, 0],
            max: [15, 15, 1],
          },
        local506 = (local505.min[0] + local505.max[0]) / 2,
        local507 = (local505.min[1] + local505.max[1]) / 2,
        local508 = new THREE.Vector3(local506, local507, 0)
          .applyQuaternion(local503)
          .add(local504),
        local509 = new THREE.Vector3(local506, local507, local501.length)
          .applyQuaternion(local503)
          .add(local504),
        local510 = Math.round(local501.length * 10) / 10,
        local511 = fn37(local502),
        local512 =
          local501.partNumber || "P" + String(local493).padStart(3, "0");
      (local493++,
        local491.push({
          id: local501.id,
          code: local512,
          spec: local511,
          lengthMm: local510,
          a: [
            Number(local508.x.toFixed(1)),
            Number(local508.y.toFixed(1)),
            Number(local508.z.toFixed(1)),
          ],
          b: [
            Number(local509.x.toFixed(1)),
            Number(local509.y.toFixed(1)),
            Number(local509.z.toFixed(1)),
          ],
        }));
    } else {
      if (
        local501.type === "panel" ||
        local501.type === "face" ||
        (local501.type === "component" &&
          (local502?.drawerSpec || local502?.doorSpec))
      ) {
        let local513 = new THREE.Quaternion(
            ...(local501.quaternion || [0, 0, 0, 1]),
          ),
          local514 = new THREE.Vector3(...(local501.position || [0, 0, 0])),
          local515,
          local516;
        if (local501.type === "panel" && local501.size?.length === 3)
          ((local515 = [0, 0, 0]), (local516 = local501.size));
        else {
          if (local501.type === "face" && local501.polygon?.length) {
            let local528 = local501.polygon.map((arg313) => arg313[0]),
              local529 = local501.polygon.map((arg314) => arg314[1]);
            ((local515 = [
              Math.min(...local528),
              Math.min(...local529),
              Math.min(0, local501.depth || 0),
            ]),
              (local516 = [
                Math.max(...local528),
                Math.max(...local529),
                Math.max(0, local501.depth || 0),
              ]));
          } else {
            if (local502?.bounds)
              ((local515 = local502.bounds.min),
                (local516 = local502.bounds.max));
            else continue;
          }
        }
        let local517 = local516[0] - local515[0],
          local518 = local516[1] - local515[1],
          local519 = local516[2] - local515[2],
          local520 =
            local517 <= local518 && local517 <= local519
              ? 0
              : local518 <= local517 && local518 <= local519
                ? 1
                : 2,
          local521 = (local515[local520] + local516[local520]) / 2,
          local522 = (
            local520 === 2
              ? [
                  [local515[0], local515[1], local521],
                  [local516[0], local515[1], local521],
                  [local516[0], local516[1], local521],
                  [local515[0], local516[1], local521],
                ]
              : local520 === 1
                ? [
                    [local515[0], local521, local515[2]],
                    [local516[0], local521, local515[2]],
                    [local516[0], local521, local516[2]],
                    [local515[0], local521, local516[2]],
                  ]
                : [
                    [local521, local515[1], local515[2]],
                    [local521, local516[1], local515[2]],
                    [local521, local516[1], local516[2]],
                    [local521, local515[1], local516[2]],
                  ]
          ).map((arg315) => {
            let local530 = new THREE.Vector3(...arg315)
              .applyQuaternion(local513)
              .add(local514);
            return [
              Number(local530.x.toFixed(1)),
              Number(local530.y.toFixed(1)),
              Number(local530.z.toFixed(1)),
            ];
          }),
          local523 = !!local502?.drawerSpec || /抽屉/.test(local501.name || ""),
          local524 =
            !!local502?.doorSpec || /柜门|门板/.test(local501.name || ""),
          local525 = local523 ? "drawer" : local524 ? "door" : "board",
          local526 = local523
            ? "DR" + local496++
            : local524
              ? "D" + local495++
              : "B" + local494++,
          local527 = [local517, local518, local519].sort(
            (arg316, arg317) => arg317 - arg316,
          );
        local492.push({
          id: local501.id,
          code: local526,
          kind: local525,
          name:
            local501.name || (local523 ? "抽屉" : local524 ? "柜门" : "层板"),
          sizeLabel:
            Math.round(local527[0]) +
            "×" +
            Math.round(local527[1]) +
            "×" +
            Math.round(local527[2]),
          corners: local522,
        });
      }
    }
  }
  let local497 = new Map();
  for (let local531 of local491) {
    let local532 = local531.spec + "|" + local531.lengthMm,
      local533 = local497.get(local532);
    (local533 ||
      ((local533 = {
        key: local532,
        spec: local531.spec,
        lengthMm: local531.lengthMm,
        codes: [],
        memberIndices: [],
      }),
      local497.set(local532, local533)),
      local533.codes.push(local531.code),
      local533.memberIndices.push(local491.indexOf(local531)));
  }
  let local498 = [...local497.values()]
      .sort(
        (arg318, arg319) =>
          arg319.lengthMm - arg318.lengthMm ||
          arg319.codes.length - arg318.codes.length ||
          arg318.spec.localeCompare(arg319.spec),
      )
      .map((arg320, arg321) => ({
        ...arg320,
        color: value7[arg321 % value7.length],
      })),
    local499 = new Map();
  for (let local534 of arg311.connections || []) {
    let local535 = fn39(local534, arg311);
    if (!local535) continue;
    let local536 = local499.get(local535.key);
    (local536 ||
      ((local536 = {
        title: local535.title,
        count: 0,
        items: local535.items,
      }),
      local499.set(local535.key, local536)),
      local536.count++);
  }
  let local500 = [...local499.values()]
    .sort(
      (arg322, arg323) =>
        arg323.count - arg322.count || arg322.title.localeCompare(arg323.title),
    )
    .map((arg324, arg325) => ({
      code: "C" + (arg325 + 1),
      ...arg324,
    }));
  return {
    project: arg312?.meta?.project || arg311.meta?.name || "铝型材工程",
    profiles: local491,
    batches: local498,
    boards: local492,
    connections: local500,
  };
}
function fn40(arg326, arg327, arg328, arg329 = 95, arg330 = 36) {
  let local537 = Math.cos(Math.PI / 6),
    local538 = Math.sin(Math.PI / 6),
    fn79 = (arg331) => [
      (arg331[0] - arg331[1]) * local537,
      (arg331[0] + arg331[1]) * local538 - arg331[2],
    ],
    local539 = 1 / 0,
    local540 = -1 / 0,
    local541 = 1 / 0,
    local542 = -1 / 0;
  for (let local550 of arg326) {
    let [local551, local552] = fn79(local550);
    (local551 < local539 && (local539 = local551),
      local551 > local540 && (local540 = local551),
      local552 < local541 && (local541 = local552),
      local552 > local542 && (local542 = local552));
  }
  if (!Number.isFinite(local539)) return () => [arg327 / 2, arg328 / 2];
  let local543 = Math.max(1, local540 - local539),
    local544 = Math.max(1, local542 - local541),
    local545 = Math.max(40, arg327 - arg329 * 2),
    local546 = Math.max(40, arg328 - arg330 * 2),
    local547 = Math.min(local545 / local543, local546 / local544),
    local548 = (local539 + local540) / 2,
    local549 = (local541 + local542) / 2;
  return (arg332) => {
    let [local553, local554] = fn79(arg332);
    return [
      arg327 / 2 + (local553 - local548) * local547,
      arg328 / 2 + (local554 - local549) * local547,
    ];
  };
}
function fn41(
  arg333,
  arg334,
  arg335,
  arg336 = 20,
  arg337 = 20,
  arg338 = 44,
  arg339 = null,
) {
  let local555 = arg339 ?? arg334 - 44,
    local556 = arg334 / 2,
    local557 = [],
    local558 = [];
  for (let local559 of arg333)
    (local559.x < local556 ? local557 : local558).push({
      ...local559,
    });
  let fn80 = (arg340, arg341, arg342) => {
    if ((arg340.sort((arg343, arg344) => arg343.y - arg344.y), !arg340.length))
      return [];
    let local560 = Math.max(20, arg335 - arg336 - arg337),
      local561 = Math.min(20, local560 / Math.max(1, arg340.length)),
      local562 = arg336;
    for (let local563 of arg340)
      ((local563.labelY = Math.max(
        local562,
        Math.min(arg335 - arg337, local563.y),
      )),
        (local562 = local563.labelY + local561));
    if (arg340.length && arg340.at(-1).labelY > arg335 - arg337) {
      let local564 = local560 / Math.max(1, arg340.length - 1 || 1);
      arg340.forEach(
        (arg345, arg346) => (arg345.labelY = arg336 + arg346 * local564),
      );
    }
    return arg340.map((arg347) => ({
      ...arg347,
      labelX: arg341,
      side: arg342,
    }));
  };
  return [
    ...fn80(local557, arg338, "left"),
    ...fn80(local558, local555, "right"),
  ];
}
function fn42(arg348) {
  switch (arg348) {
    case "screw":
      return '<svg viewBox="0 0 48 48"><rect x="15" y="8" width="18" height="9" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.6"/><rect x="20" y="17" width="8" height="22" rx="1.5" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><path d="M20 22h8M20 27h8M20 32h8" stroke="#64748b" stroke-width="1.2"/></svg>';
    case "stud":
      return '<svg viewBox="0 0 48 48"><rect x="19" y="8" width="10" height="32" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><path d="M19 14h10M19 19h10M19 24h10M19 29h10M19 34h10" stroke="#64748b" stroke-width="1.2"/></svg>';
    case "clip":
      return '<svg viewBox="0 0 48 48"><path d="M14 14h20v20H14z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><circle cx="24" cy="24" r="5" fill="#fff" stroke="#475569" stroke-width="1.5"/><path d="M10 18h4M34 18h4M10 30h4M34 30h4" stroke="#475569" stroke-width="2"/></svg>';
    case "bracket":
      return '<svg viewBox="0 0 48 48"><path d="M12 10v26h26v-7H19V10z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><path d="M19 16l13 13" stroke="#64748b" stroke-width="1.5"/><circle cx="15.5" cy="18" r="2" fill="#475569"/><circle cx="30" cy="32.5" r="2" fill="#475569"/></svg>';
    case "slot-angle":
      return '<svg viewBox="0 0 48 48"><path d="M14 10v24h24v-8H22V10z" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/><circle cx="18" cy="17" r="2" fill="#f8fafc"/><circle cx="31" cy="30" r="2" fill="#f8fafc"/></svg>';
    case "grub":
      return '<svg viewBox="0 0 48 48"><rect x="18" y="12" width="12" height="24" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/><path d="M18 18h12M18 24h12M18 30h12" stroke="#475569" stroke-width="1.2"/></svg>';
    case "tnut":
      return '<svg viewBox="0 0 48 48"><path d="M10 22h28v10H10zM17 16h14v6H17z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><circle cx="24" cy="27" r="3" fill="#fff" stroke="#475569" stroke-width="1.4"/></svg>';
    case "washer":
      return '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="26" rx="14" ry="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><ellipse cx="24" cy="26" rx="6" ry="3.4" fill="#fff" stroke="#475569" stroke-width="1.4"/></svg>';
    case "plate":
      return '<svg viewBox="0 0 48 48"><path d="M10 10h12v16h16v12H10z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><circle cx="16" cy="16" r="2" fill="#fff"/><circle cx="16" cy="32" r="2" fill="#fff"/><circle cx="32" cy="32" r="2" fill="#fff"/></svg>';
    case "cube":
      return '<svg viewBox="0 0 48 48"><polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><path d="M24 8v16m0 0l14-8m-14 8l-14-8" stroke="#475569" stroke-width="1.3"/></svg>';
    case "cap":
      return '<svg viewBox="0 0 48 48"><rect x="12" y="14" width="24" height="20" rx="3" fill="#64748b" stroke="#334155" stroke-width="1.6"/><circle cx="24" cy="24" r="3" fill="#e2e8f0"/></svg>';
    default:
      return '<svg viewBox="0 0 48 48"><rect x="12" y="12" width="24" height="24" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><circle cx="24" cy="24" r="4" fill="#475569"/></svg>';
  }
}
function fn43(arg349) {
  if (!arg349 || typeof arg349 != "object") return "";
  let local565 = Array.isArray(arg349.profiles) ? arg349.profiles : [],
    local566 = Array.isArray(arg349.batches) ? arg349.batches : [],
    local567 = Array.isArray(arg349.boards) ? arg349.boards : [],
    local568 = Array.isArray(arg349.connections) ? arg349.connections : [];
  if (!local565.length && !local567.length && !local568.length) return "";
  let local569 = [];
  for (let local571 of local565) local569.push(local571.a, local571.b);
  for (let local572 of local567)
    for (let local573 of local572.corners || []) local569.push(local573);
  let local570 = [];
  if (local565.length && local566.length) {
    let local574 = fn40(local569, 760, 460, 60, 36),
      local575 = new Map();
    for (let local578 of local566)
      for (let local579 of local578.memberIndices || [])
        local575.set(local579, local578.color);
    let local576 = local565
        .map((arg350, arg351) => {
          let [local580, local581] = local574(arg350.a),
            [local582, local583] = local574(arg350.b),
            local584 = local575.get(arg351) || "#0f6b8a";
          return (
            '<line x1="' +
            fn36(local580) +
            '" y1="' +
            fn36(local581) +
            '" x2="' +
            fn36(local582) +
            '" y2="' +
            fn36(local583) +
            '" stroke="' +
            fn35(local584) +
            '" stroke-width="5.2" stroke-linecap="round" stroke-opacity="0.92"/>'
          );
        })
        .join(""),
      local577 = local566
        .map(
          (arg352) =>
            '\n      <div class="guide-batch-row">\n        <span class="guide-batch-pill" style="border-color:' +
            fn35(arg352.color) +
            ";color:" +
            fn35(arg352.color) +
            ";background:" +
            fn35(arg352.color) +
            '14">\n          <i style="background:' +
            fn35(arg352.color) +
            '"></i>' +
            fn35(fn36(arg352.lengthMm)) +
            " mm × " +
            arg352.codes.length +
            ' 根\n        </span>\n        <span class="guide-batch-meta">' +
            fn35(arg352.spec) +
            " · 本图 " +
            arg352.codes.length +
            " 根 · 编号 " +
            fn35(fn38(arg352.codes)) +
            "</span>\n      </div>",
        )
        .join("");
    local570.push(
      '\n      <section class="bom-guide-page" id="bom-guide-xray">\n        <h2>构件 X 光分色总览图与型材批次索引</h2>\n        <p class="guide-subtitle">批次按「规格 + 切长」自动分色，安装时先按颜色与长度归堆，再对照下方分批定位图逐批拼装框架。</p>\n        <div class="guide-xray-box">\n          <svg viewBox="0 0 760 460" aria-label="构件 X 光分色总览图">' +
        local576 +
        '</svg>\n        </div>\n        <h3 class="guide-subhead">型材批次索引</h3>\n        <div class="guide-batch-index">' +
        local577 +
        "</div>\n      </section>",
    );
  }
  if (local565.length && local566.length) {
    let local585 = Math.ceil(local566.length / 4);
    for (let local586 = 0; local586 < local585; local586++) {
      let local587 = local566
        .slice(local586 * 4, (local586 + 1) * 4)
        .map((arg353) => {
          let local588 = fn40(local569, 500, 320, 86, 28),
            local589 = new Set(arg353.memberIndices || []),
            local590 = [],
            local591 = [],
            local592 = [];
          local565.forEach((arg354, arg355) => {
            let [local594, local595] = local588(arg354.a),
              [local596, local597] = local588(arg354.b);
            local589.has(arg355)
              ? (local591.push(
                  '<line x1="' +
                    fn36(local594) +
                    '" y1="' +
                    fn36(local595) +
                    '" x2="' +
                    fn36(local596) +
                    '" y2="' +
                    fn36(local597) +
                    '" stroke="' +
                    fn35(arg353.color) +
                    '" stroke-width="4.8" stroke-linecap="round"/>',
                ),
                local592.push({
                  code: arg354.code,
                  x: (local594 + local596) / 2,
                  y: (local595 + local597) / 2,
                }))
              : local590.push(
                  '<line x1="' +
                    fn36(local594) +
                    '" y1="' +
                    fn36(local595) +
                    '" x2="' +
                    fn36(local596) +
                    '" y2="' +
                    fn36(local597) +
                    '" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round"/>',
                );
          });
          let local593 = fn41(local592.slice(0, 16), 500, 320, 22, 22, 42, 458)
            .map((arg356) => {
              let local598 = arg356.side === "left" ? "end" : "start",
                local599 =
                  arg356.side === "left"
                    ? arg356.labelX - 4
                    : arg356.labelX + 4;
              return (
                '<line x1="' +
                fn36(arg356.x) +
                '" y1="' +
                fn36(arg356.y) +
                '" x2="' +
                fn36(arg356.labelX) +
                '" y2="' +
                fn36(arg356.labelY) +
                '" stroke="' +
                fn35(arg353.color) +
                '" stroke-width="0.9" stroke-opacity="0.72"/><circle cx="' +
                fn36(arg356.x) +
                '" cy="' +
                fn36(arg356.y) +
                '" r="2.6" fill="' +
                fn35(arg353.color) +
                '"/><text x="' +
                fn36(local599) +
                '" y="' +
                fn36(arg356.labelY) +
                '" dy=".34em" text-anchor="' +
                local598 +
                '" fill="' +
                fn35(arg353.color) +
                '" font-size="11" font-weight="700">' +
                fn35(arg356.code) +
                "</text>"
              );
            })
            .join("");
          return (
            '\n          <article class="guide-batch-card">\n            <div class="guide-batch-card-head" style="border-left-color:' +
            fn35(arg353.color) +
            '">\n              <strong style="color:' +
            fn35(arg353.color) +
            '"><i style="background:' +
            fn35(arg353.color) +
            '"></i>' +
            fn35(fn36(arg353.lengthMm)) +
            " mm × " +
            arg353.codes.length +
            " 根</strong>\n              <span>" +
            fn35(arg353.spec) +
            " · 本图 " +
            arg353.codes.length +
            " 根 · 编号 " +
            fn35(fn38(arg353.codes)) +
            '</span>\n            </div>\n            <svg viewBox="0 0 500 320" aria-label="' +
            fn35(arg353.spec) +
            " " +
            fn35(fn36(arg353.lengthMm)) +
            ' mm 定位图">' +
            local590.join("") +
            local591.join("") +
            local593 +
            "</svg>\n          </article>"
          );
        })
        .join("");
      local570.push(
        '\n        <section class="bom-guide-page"' +
          (local586 === 0 ? ' id="bom-guide-batches"' : "") +
          ">\n          <h2>型材分批 X 光高亮定位图（" +
          (local586 + 1) +
          "/" +
          local585 +
          '）</h2>\n          <p class="guide-subtitle">X 光透视模式下按同规格同长度分批高亮，一眼看清每批型材的根数与安装位置。</p>\n          <div class="guide-batch-grid">' +
          local587 +
          "</div>\n        </section>",
      );
    }
  }
  if (local567.length) {
    let local600 = fn40(local569, 840, 480, 135, 34),
      local601 = local565
        .map((arg357) => {
          let [local606, local607] = local600(arg357.a),
            [local608, local609] = local600(arg357.b);
          return (
            '<line x1="' +
            fn36(local606) +
            '" y1="' +
            fn36(local607) +
            '" x2="' +
            fn36(local608) +
            '" y2="' +
            fn36(local609) +
            '" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>'
          );
        })
        .join(""),
      local602 = {
        board: "#d97742",
        door: "#c26735",
        drawer: "#64748b",
      },
      local603 = [],
      local604 = local567
        .map((arg358) => {
          let local610 = (arg358.corners || []).map((arg359) =>
            local600(arg359),
          );
          if (local610.length < 3) return "";
          let local611 =
              local610.reduce((arg360, arg361) => arg360 + arg361[0], 0) /
              local610.length,
            local612 =
              local610.reduce((arg362, arg363) => arg362 + arg363[1], 0) /
              local610.length;
          local603.push({
            code: arg358.code,
            sub: arg358.sizeLabel,
            x: local611,
            y: local612,
            kind: arg358.kind,
          });
          let local613 = local602[arg358.kind] || "#d97742";
          return (
            '<polygon points="' +
            local610
              .map((arg364) => fn36(arg364[0]) + "," + fn36(arg364[1]))
              .join(" ") +
            '" fill="' +
            local613 +
            '" fill-opacity="0.56" stroke="#7c2d12" stroke-width="1.15"/>'
          );
        })
        .join(""),
      local605 = fn41(local603, 840, 480, 24, 24, 108, 732)
        .map((arg365) => {
          let local614 = arg365.side === "left" ? "end" : "start",
            local615 =
              arg365.side === "left" ? arg365.labelX - 6 : arg365.labelX + 6;
          return (
            '<line x1="' +
            fn36(arg365.x) +
            '" y1="' +
            fn36(arg365.y) +
            '" x2="' +
            fn36(arg365.labelX) +
            '" y2="' +
            fn36(arg365.labelY) +
            '" stroke="#64748b" stroke-width="0.95" stroke-dasharray="2 2"/><circle cx="' +
            fn36(arg365.x) +
            '" cy="' +
            fn36(arg365.y) +
            '" r="2.8" fill="#1f3864"/><text x="' +
            fn36(local615) +
            '" y="' +
            fn36(arg365.labelY) +
            '" dy=".34em" text-anchor="' +
            local614 +
            '" fill="#1f3864" font-size="11.5" font-weight="700">' +
            fn35(arg365.code) +
            ' <tspan fill="#64748b" font-weight="400" font-size="10">' +
            fn35(arg365.sub) +
            "</tspan></text>"
          );
        })
        .join("");
    local570.push(
      '\n      <section class="bom-guide-page" id="bom-guide-boards">\n        <h2>板材编号定位总览图</h2>\n        <p class="guide-subtitle">图例说明：B 为层板/背板/侧板，D 为柜门板，DR 为抽屉组件；按左右引线核对每块板的安装位置与尺寸。</p>\n        <div class="guide-xray-box">\n          <svg viewBox="0 0 840 480" aria-label="板材编号定位总览图">' +
        local604 +
        local601 +
        local605 +
        "</svg>\n        </div>\n      </section>",
    );
  }
  if (local568.length) {
    let local616 = local568
      .map((arg366) => {
        let local617 = arg366.items
          .map(
            (arg367, arg368) =>
              "\n        " +
              (arg368 > 0 ? '<span class="guide-conn-plus">+</span>' : "") +
              '\n        <div class="guide-conn-part">\n          <div class="guide-conn-icon">' +
              fn42(arg367.icon) +
              "</div>\n          <strong>" +
              fn35(arg367.name) +
              " <b>×" +
              fn35(arg367.qty) +
              "</b></strong>\n          <span>" +
              fn35(arg367.spec || "") +
              "</span>\n        </div>",
          )
          .join("");
        return (
          '\n        <article class="guide-conn-card">\n          <div class="guide-conn-head">\n            <h3>' +
          fn35(arg366.code) +
          " · " +
          fn35(arg366.title) +
          '</h3>\n            <span class="guide-conn-total">共 ' +
          arg366.count +
          ' 处</span>\n          </div>\n          <div class="guide-conn-sub">每处需要</div>\n          <div class="guide-conn-body">' +
          local617 +
          "</div>\n        </article>"
        );
      })
      .join("");
    local570.push(
      '\n      <section class="bom-guide-page" id="bom-guide-connections">\n        <h2>每处连接怎么配</h2>\n        <p class="guide-subtitle">图示用于快速辨认，采购规格以物料清单为准；每张卡片展示单处连接标准配套与本工程总处数。</p>\n        <div class="guide-conn-list">' +
        local616 +
        "</div>\n      </section>",
    );
  }
  return local570.join("");
}
var value8 =
    '\n.bom-guide-page{box-sizing:border-box;max-width:1180px;margin:20px auto;padding:28px 32px;background:#fff;color:#0F172A;font:13px/1.55 "Microsoft YaHei UI","Microsoft YaHei","Segoe UI",sans-serif;border:1px solid #E2E8F0;border-radius:10px;box-shadow:0 4px 20px rgba(15,23,42,.05)}\n.bom-guide-page h2{margin:0 0 6px;padding:2px 0 2px 10px;color:#0F172A;font-size:17px;font-weight:700;border-left:3.5px solid #2563EB;border-bottom:0}\n.guide-subtitle{margin:0 0 14px;color:#64748B;font-size:12px}\n.guide-subhead{margin:18px 0 10px;color:#0F172A;font-size:14.5px;font-weight:700}\n.guide-xray-box{border:1px solid #E2E8F0;background:#FAFBFD;border-radius:6px;padding:10px}\n.guide-xray-box svg{display:block;width:100%;height:auto;max-height:520px;margin:0 auto}\n.guide-batch-index{display:grid;gap:7px}\n.guide-batch-row{display:flex;align-items:center;gap:12px;padding:6px 10px;border:1px solid #E2E8F0;border-radius:6px;background:#F8FAFC}\n.guide-batch-pill{display:inline-flex;align-items:center;gap:6px;padding:2px 10px;border:1.4px solid;border-radius:999px;font-weight:700;font-size:12px;white-space:nowrap}\n.guide-batch-pill i,.guide-batch-card-head i{display:inline-block;width:8px;height:8px;border-radius:50%}\n.guide-batch-meta{color:#334155;font-size:12.5px}\n.guide-batch-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\n.guide-batch-card{border:1px solid #D8DDE5;border-radius:6px;background:#FAFBFD;overflow:hidden;break-inside:avoid}\n.guide-batch-card-head{padding:8px 11px;border-left:4px solid #0f6b8a;border-bottom:1px solid #E2E8F0;background:#fff}\n.guide-batch-card-head strong{display:flex;align-items:center;gap:6px;font-size:13.5px}\n.guide-batch-card-head span{display:block;margin-top:2px;color:#64748b;font-size:11.5px}\n.guide-batch-card svg{display:block;width:100%;height:auto}\n.guide-conn-list{display:grid;gap:12px}\n.guide-conn-card{border:1px solid #D8DDE5;border-radius:8px;background:#FAFBFD;padding:14px 16px;break-inside:avoid}\n.guide-conn-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px}\n.guide-conn-head h3{margin:0;color:#1F3864;font-size:15px}\n.guide-conn-total{color:#1F3864;font-weight:700;font-size:13px;background:#E8F0FB;padding:2px 10px;border-radius:999px}\n.guide-conn-sub{color:#64748b;font-size:11.5px;margin-bottom:10px}\n.guide-conn-body{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:14px;padding:6px 0}\n.guide-conn-part{display:flex;flex-direction:column;align-items:center;min-width:130px;text-align:center}\n.guide-conn-icon{width:46px;height:46px;margin-bottom:4px}\n.guide-conn-icon svg{width:100%;height:100%;display:block}\n.guide-conn-part strong{font-size:12.5px;color:#1e293b}\n.guide-conn-part strong b{color:#0f6b8a}\n.guide-conn-part span{font-size:11px;color:#64748b;margin-top:2px}\n.guide-conn-plus{font-size:18px;font-weight:700;color:#94a3b8}\n@media(max-width:760px){.bom-guide-page{padding:12px}.guide-batch-grid{grid-template-columns:1fr}.guide-batch-row{flex-direction:column;align-items:flex-start}}\n@media print{.bom-guide-page{break-before:page;margin:0;padding:0;border:0;max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}.guide-batch-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}\n',
  fn44 = (arg369) =>
    String(arg369 ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;"),
  value9 = [
    "位置",
    "零件号",
    "名称 / 规格",
    "相关零件",
    "单位",
    "数量",
    "加工信息",
    "备注",
  ],
  fn45 = (arg370) => {
    let local618 = export_m(arg370),
      local619 =
        export_k(arg370) ||
        arg370.kind?.startsWith("shaft-guard-") ||
        [
          "drawer-threeway-kit",
          "cube-connector-kit",
          "drawer-shelf-support-kit",
          "shelf-support-kit",
        ].includes(arg370.kind)
          ? local618.shortName + "｜" + local618.spec
          : arg370.name;
    return [
      arg370.position,
      arg370.code,
      local619 + "\n材质 / 颜色：" + arg370.material,
      arg370.relatedParts,
      arg370.unit,
      arg370.quantity,
      fn50(arg370),
      arg370.remark || "",
    ];
  },
  fn46 = (arg371) =>
    Number.isFinite(arg371) ? String(Number(arg371.toFixed(3))) : "—";
function fn47(arg372) {
  let local620 = arg372.sections.find((arg373) => arg373.key === "accessories"),
    local621 = arg372.sections.find((arg374) => arg374.key === "boards"),
    local622 =
      local620?.rows.filter((arg375) =>
        arg375.kind?.startsWith("shaft-guard-"),
      ) || [],
    local623 =
      local621?.rows.filter(
        (arg376) =>
          arg376.selfDrawn ||
          arg376.material === "材质待核实" ||
          arg376.material === "",
      ) || [];
  if (!local622.length && !local623.length) return arg372.sections;
  let local624 = new Set(local622),
    local625 = new Set(local623),
    fn81 = (arg377, arg378) => ({
      ...arg377,
      rows: arg378,
      subtotal: arg378.reduce((arg379, arg380) => arg379 + arg380.quantity, 0),
    }),
    local626 = arg372.sections.map((arg381) =>
      arg381 === local620 && local622.length
        ? fn81(
            arg381,
            arg381.rows.filter((arg382) => !local624.has(arg382)),
          )
        : arg381 === local621 && local623.length
          ? fn81(
              arg381,
              arg381.rows.filter((arg383) => !local625.has(arg383)),
            )
          : arg381,
    );
  return (
    local623.length &&
      local626.push(
        fn81(
          {
            key: "unverified-boards",
            title: "自建参考块体 / 未核实材质",
          },
          local623,
        ),
      ),
    local622.length &&
      local626.push(
        fn81(
          {
            key: "shaft-guard",
            title: "轴系采购清单",
          },
          local622,
        ),
      ),
    local626
  );
}
function fn48(arg384) {
  if (arg384.section === "boards") {
    let local628 = arg384.boardSizeMm,
      local629 =
        Array.isArray(local628) &&
        local628.length >= 3 &&
        local628.every((arg385) => Number.isFinite(arg385) && arg385 > 0);
    return {
      wall: local629 ? fn46(local628[2]) : "待确认",
      color: local629
        ? fn46(local628[0]) + " × " + fn46(local628[1])
        : "待确认",
      dimension:
        Number.isFinite(arg384.areaMm2) && arg384.areaMm2 > 0
          ? fn46(arg384.areaMm2 / 1000000)
          : "待确认",
    };
  }
  let local627 = {
    "board-fastener-kit": "固定板材用",
    "shelf-support-kit": "固定板材用",
    "drawer-shelf-support-kit": "固定板材用",
    "slot-strip": "固定板材用",
    "corner-bracket-kit": "连接铝型材用",
    "slot-plate-kit": "连接铝型材用",
    "cube-connector-kit": "连接铝型材用",
    "drawer-threeway-kit": "连接铝型材用",
    "slider-kit": "连接铝型材用",
    "spring-clip-kit": "连接铝型材用",
    "drawer-front-mount": "固定抽面用",
    "drawer-slide": "抽屉导向用",
    "drawer-slide-pair": "抽屉导向用",
    "drawer-rail-screw": "固定滑轨用",
    "drawer-rail-t-nut": "固定滑轨用",
    "rail-screw": "固定滑轨用",
    "rail-t-nut": "固定滑轨用",
    "door-screw": "连接门框用",
    "end-cap-screw": "固定端盖用",
    "local-floor-product": "支撑/移动用",
    "shaft-guard-rod": "护栏横杆",
    "shaft-guard-support": "支撑光轴",
    "shaft-guard-screw": "固定轴座",
    "shaft-guard-nut": "固定轴座",
    "shaft-guard-cross-clamp": "连接两根光轴",
  };
  if (arg384.section === "accessories") {
    let local630 =
      arg384.kind === "planned" &&
      (export_k(arg384) || /^弹性扣件(?:\s|$)/.test(arg384.name || "")) &&
      arg384.records?.length > 0 &&
      arg384.records.every(
        (arg386) =>
          arg386.purpose === "machining-plan" &&
          arg386.srcEntityId &&
          arg386.dstEntityId,
      );
    return {
      wall:
        local627[arg384.kind] ||
        (local630 ? "连接铝型材用" : export_k(arg384) ? "" : "待确认"),
      color: arg384.color || "",
      dimension: "—",
    };
  }
  return {
    wall: arg384.wallThicknessMm ?? "",
    color: arg384.color || "",
    dimension: fn46(arg384.lengthMm),
  };
}
function fn49(arg387) {
  if (arg387.key === "accessories" || arg387.key === "shaft-guard") {
    let local631 = new Map();
    for (let local632 of arg387.rows)
      local631.set(
        local632.unit,
        (local631.get(local632.unit) || 0) + local632.quantity,
      );
    return (
      "总配件数量：" +
      ([...local631]
        .map(([arg388, arg389]) => fn46(arg389) + " " + arg388)
        .join(" · ") || "无")
    );
  }
  if (arg387.key === "boards") {
    let local633 = 0,
      local634 = false;
    for (let local635 of arg387.rows) {
      if (
        local635.unit !== "块" ||
        !Number.isFinite(local635.areaMm2) ||
        local635.areaMm2 <= 0
      ) {
        local634 = true;
        continue;
      }
      local633 += local635.areaMm2 * local635.quantity;
    }
    return (
      "总面积：" +
      fn46(local633 / 1000000) +
      " m²" +
      (local634 ? "（部分面积或采购单位待确认）" : "")
    );
  }
  return arg387.key === "unverified-boards"
    ? "共 " + arg387.subtotal + " 项（材质未核实，已从正式板材采购表中分离）"
    : "";
}
function fn50(arg390) {
  if (arg390.section === "boards" && arg390.pegboard) return "洞洞板";
  if (arg390.sourceRows?.length === 1) return fn50(arg390.sourceRows[0]);
  if (arg390.sourceRows?.length > 1) {
    let local641 = arg390.sourceRows.flatMap(
      (arg391) => arg391.machiningItems || [],
    );
    if (
      local641.length &&
      arg390.sourceRows.every((arg392) => !arg392.machiningPlan)
    )
      return fn50({
        ...arg390,
        sourceRows: null,
        machiningItems: local641,
      });
    let local642 = new Map(),
      local643 = [];
    for (let local644 of arg390.sourceRows) {
      if (
        local644.machiningPlan &&
        !/无需(?:端)?攻丝|无加工/.test(local644.machiningPlan)
      ) {
        local642.set(
          local644.machiningPlan,
          (local642.get(local644.machiningPlan) || 0) +
            (local644.modelQuantity ?? local644.quantity),
        );
        continue;
      }
      let local645 = fn50(local644);
      local645 && local643.push(local645);
    }
    return [
      ...[...local642].map(([arg393, arg394]) => arg394 + "根：" + arg393),
      ...local643,
    ].join("；");
  }
  if (arg390.machiningItems?.length && arg390.section === "profiles") {
    let local646 = {
        throughHole: "通孔",
        accessHole: "工具通孔",
        counterbore: "沉孔",
        crossBlind: "盲孔",
        tapAnnotation: "攻丝",
      },
      local647 = new Map(arg390.members.map((arg395) => [arg395.id, []]));
    for (let local649 of arg390.machiningItems)
      (local647.has(local649.memberId) || local647.set(local649.memberId, []),
        local647.get(local649.memberId).push(local649));
    let local648 = new Map();
    for (let local650 of local647.values()) {
      let local651 = new Map(),
        local652 = local650.filter((arg396) => arg396.kind === "tapAnnotation");
      for (let local654 of local650.filter(
        (arg397) => arg397.kind !== "tapAnnotation",
      )) {
        let local655 = JSON.stringify([
          local654.kind,
          local654.diameter ?? null,
        ]);
        local651.set(local655, (local651.get(local655) || 0) + 1);
      }
      let local653 = [
        local652.length === 2 &&
        new Set(local652.map((arg398) => arg398.end)).size === 2
          ? "两端攻丝"
          : local652.length === 1 && ["A", "B"].includes(local652[0].end)
            ? "单端攻丝"
            : local652.length
              ? local652.length + "处攻丝"
              : "",
        ...[...local651].map(([arg399, arg400]) => {
          let [local656, local657] = JSON.parse(arg399);
          return (
            "" +
            (local657 == null ? "" : "Ø" + fn46(local657)) +
            (local646[local656] || local656) +
            arg400 +
            "孔"
          );
        }),
      ]
        .filter(Boolean)
        .join("、");
      local648.set(local653, (local648.get(local653) || 0) + 1);
    }
    return [...local648]
      .filter(([arg401]) => arg401)
      .map(
        ([arg402, arg403]) => arg403 + "根：每根" + arg402 + "；孔位见加工图",
      )
      .join("；");
  }
  if (arg390.tapSummary) return arg390.tapSummary;
  if (
    arg390.machiningPlan &&
    !/无需(?:端)?攻丝|无加工/.test(arg390.machiningPlan)
  )
    return arg390.section === "profiles" && arg390.modelQuantity > 1
      ? arg390.modelQuantity + "根：" + arg390.machiningPlan
      : arg390.machiningPlan;
  let local636 = {
      throughHole: "通孔",
      accessHole: "工具通孔",
      counterbore: "沉孔",
      crossBlind: "盲孔",
      tapAnnotation: "攻丝",
    },
    local637 =
      Number.isFinite(arg390.modelQuantity ?? arg390.quantity) &&
      arg390.members?.length > 0,
    local638 = arg390.machiningCounts || {},
    local639 = Object.entries(local638).some(
      ([arg404, arg405]) => arg404 !== "tapAnnotation" && arg405 > 0,
    ),
    local640 = Object.entries(local638)
      .filter(([, arg406]) => arg406 > 0)
      .map(([arg407, arg408]) => {
        let local658 =
          local637 && arg408 % (arg390.modelQuantity ?? arg390.quantity) === 0
            ? arg408 / (arg390.modelQuantity ?? arg390.quantity)
            : arg408;
        return arg407 === "tapAnnotation"
          ? (local658 === 2
              ? "两端"
              : local658 === 1
                ? "单端"
                : fn46(local658) + " 处") + "攻丝"
          : (local636[arg407] || arg407) + " " + fn46(local658) + " 孔";
      });
  return local640.length
    ? "" +
        (local637 ? "每根：" : "") +
        local640.join("、") +
        (local639 ? "；孔位见加工图" : "")
    : "";
}
function export_h(arg409) {
  let local659 = arg409.meta,
    local660 = arg409.summary,
    local661 = arg409.cutting,
    local662 =
      '<header><h1>物料清单</h1><div class="bom-meta">' +
      [
        ["项目", local659.project],
        ["客户", local659.customer],
        ["外形尺寸", local659.size],
        ["设计师 / 单位", local659.designer],
        ["联系人 / 电话", local659.phone],
        ["日期", local659.date],
        ["统计范围", local659.scope],
      ]
        .map(
          ([arg410, arg411]) =>
            "<div><strong>" +
            fn44(arg410) +
            "</strong><span>" +
            fn44(arg411 || "—") +
            "</span></div>",
        )
        .join("") +
      "</div></header>",
    local663 =
      [
        local660.sliderKits && "滑块连接件 " + local660.sliderKits + " 套",
        local660.boardFastenerKits &&
          "板面 L 固定件 " + local660.boardFastenerKits + " 套",
        local660.accessoryPieces -
          local660.sliderKits -
          (local660.boardFastenerKits || 0) >
          0 &&
          "其他配件五金 " +
            (local660.accessoryPieces -
              local660.sliderKits -
              (local660.boardFastenerKits || 0)) +
            " 个",
      ]
        .filter(Boolean)
        .join(" / ") || "0 个",
    local664 = fn47(arg409)
      .map(
        (arg412) =>
          "<section><h2>" +
          fn44(arg412.title) +
          " <small>" +
          arg412.rows.length +
          " 种 / " +
          (arg412.key === "shaft-guard" ||
          (arg412.key === "accessories" &&
            arg412.subtotal !== local660.accessoryPieces)
            ? fn49(arg412)
            : arg412.key === "accessories" && local660.sliderKits
              ? local663
              : arg412.subtotal +
                " " +
                (arg412.key === "profiles"
                  ? "支"
                  : arg412.key === "boards"
                    ? "块"
                    : "个")) +
          "</small></h2><table><thead><tr>" +
          value9.map((arg413) => "<th>" + fn44(arg413) + "</th>").join("") +
          "</tr></thead><tbody>" +
          (arg412.rows
            .map(
              (arg414) =>
                "<tr>" +
                fn45(arg414)
                  .map((arg415) => "<td>" + fn44(arg415) + "</td>")
                  .join("") +
                "</tr>",
            )
            .join("") || '<tr><td colspan="8">无</td></tr>') +
          "</tbody></table></section>",
      )
      .join(""),
    local665 =
      "<section><h2>汇总</h2><p>总件数 " +
      local660.totalPieces +
      "，种类 " +
      local660.types +
      "；型材 " +
      local660.profilePieces +
      " 支 / " +
      fn46(local660.profileMeters) +
      " m；配件五金 " +
      local663 +
      "；板材 " +
      local660.boardPieces +
      " 块 / " +
      fn46(local660.boardAreaM2) +
      " m²（" +
      fn44(local660.boardAreaStatus) +
      "）；重量：" +
      fn44(local660.weight) +
      "。</p></section>",
    local666 = local661.groups
      .map(
        (arg416) =>
          '<section class="bom-cut-group"><h3>' +
          fn44(arg416.name) +
          "｜" +
          fn44(arg416.sku) +
          "｜" +
          fn44(arg416.material) +
          "</h3>" +
          arg416.bars
            .map((arg417) => {
              let local669 = arg417.cuts.reduce(
                  (arg418, arg419) =>
                    arg418 + arg419.lengthMm + local661.kerfMm,
                  0,
                ),
                fn82 = (arg420) =>
                  Math.max(
                    0,
                    Math.min(100, (arg420 / local661.stockLengthMm) * 100),
                  );
              return (
                '<div class="bom-bar-line"><strong>原料 ' +
                arg417.number +
                '</strong><div class="bom-bar">' +
                arg417.cuts
                  .map(
                    (arg421) =>
                      '<span class="bom-segment" style="width:' +
                      fn82(arg421.lengthMm + local661.kerfMm) +
                      '%" title="位置 ' +
                      arg421.position +
                      " " +
                      fn44(arg421.partNumber) +
                      " " +
                      fn46(arg421.lengthMm) +
                      ' mm"></span>',
                  )
                  .join("") +
                '<span class="bom-remain" style="width:' +
                fn82(arg417.remainingMm) +
                '%"></span></div><div>切段：' +
                arg417.cuts
                  .map(
                    (arg422) =>
                      "位置 " +
                      arg422.position +
                      (arg422.partNumber
                        ? " / " + fn44(arg422.partNumber)
                        : "") +
                      "：" +
                      fn46(arg422.lengthMm) +
                      " mm",
                  )
                  .join("；") +
                "；余料 " +
                fn46(arg417.remainingMm) +
                " mm</div></div>"
              );
            })
            .join("") +
          "</section>",
      )
      .join(""),
    local667 =
      "<section><h2>推荐切割方案</h2><p>原料长 " +
      fn46(local661.stockLengthMm) +
      " mm，锯缝 " +
      fn46(local661.kerfMm) +
      " mm；按长段优先最佳适配排列，每段计一次锯缝。原料 " +
      local661.stockCount +
      " 根；净料 " +
      fn46(local661.netLengthMm) +
      " mm，锯缝损耗 " +
      fn46(local661.kerfLossMm) +
      " mm，余料 " +
      fn46(local661.offcutMm) +
      " mm；" +
      (local661.utilization == null
        ? "利用率无可排型材"
        : "净料利用率 " + fn46(local661.utilization) + "%") +
      "。切割建议未计斜切、端头修整及库存余料。</p>" +
      local666 +
      (local661.oversized.length
        ? '<p class="bom-warning">超原料长，待调整：' +
          local661.oversized
            .map(
              (arg423) =>
                "位置 " +
                arg423.position +
                (arg423.partNumber ? " / " + fn44(arg423.partNumber) : "") +
                " " +
                fn46(arg423.lengthMm) +
                " mm",
            )
            .join("；") +
          "。未覆盖 " +
          local661.oversized.length +
          " 件。</p>"
        : "") +
      "</section>",
    local668 = arg409.issues.length
      ? "<section><h2>加工待核实</h2><ul>" +
        arg409.issues
          .map(
            (arg424) =>
              "<li>" +
              fn44(
                arg424.partNumber ||
                  arg424.ownerEntityId ||
                  arg424.recordId ||
                  "连接",
              ) +
              "：" +
              fn44(arg424.reason) +
              "</li>",
          )
          .join("") +
        "</ul></section>"
      : "";
  return (
    '<div class="bom-document">' +
    local662 +
    local664 +
    local665 +
    local667 +
    local668 +
    "</div>"
  );
}
var export_i =
    '.bom-document{font:13px/1.55 system-ui,"Microsoft YaHei",sans-serif;color:#253747;background:#fff;padding:20px;max-width:1200px;margin:auto}.bom-document *{box-sizing:border-box}.bom-document h1{font-size:24px;color:#173653;margin:0 0 12px}.bom-document h2{font-size:17px;color:#214761;border-bottom:2px solid #8ea9b9;margin:24px 0 9px;padding-bottom:5px}.bom-document h2 small{font-size:12px;font-weight:400;margin-left:8px}.bom-document h3{font-size:13px;margin:14px 0 6px}.bom-document .bom-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 16px}.bom-document .bom-meta div{display:flex;border-bottom:1px solid #dce5eb;padding:3px 0;gap:10px}.bom-document .bom-meta strong{min-width:100px;color:#4d6675}.bom-document table{width:100%;border-collapse:collapse;table-layout:fixed}.bom-document th,.bom-document td{border:1px solid #cbd8e1;padding:5px 7px;vertical-align:top;overflow-wrap:anywhere;white-space:pre-wrap}.bom-document th{background:#e7eff4;text-align:left}.bom-document th:nth-child(1){width:5%}.bom-document th:nth-child(2){width:13%}.bom-document th:nth-child(3){width:27%}.bom-document th:nth-child(4){width:14%}.bom-document th:nth-child(5){width:5%}.bom-document th:nth-child(6){width:6%}.bom-document th:nth-child(7){width:30%}.bom-document .bom-bar-line{margin:8px 0 14px;border-bottom:1px solid #dce5eb;padding-bottom:8px;overflow-wrap:anywhere}.bom-document .bom-bar{height:18px;width:100%;display:flex;border:1px solid #8ea9b9;background:#f5f7f8}.bom-document .bom-segment{height:100%;background:#6e9ebb;border-right:1px solid #fff;min-width:1px}.bom-document .bom-remain{height:100%;background:#edf1f3}.bom-document .bom-warning{color:#a83b22;font-weight:600}@media print{@page{size:A4 landscape;margin:12mm}.bom-document{padding:0;max-width:none;font-size:9pt}.bom-document h1{font-size:17pt}.bom-document h2{font-size:12pt}.bom-document section{break-inside:auto}.bom-document thead{display:table-header-group}.bom-document tr{break-inside:auto}.bom-document .bom-bar-line{break-inside:avoid}.bom-document th,.bom-document td{padding:3px 4px}}',
  export_j =
    ".bom-document>header{display:block;justify-content:initial;align-items:initial;background:transparent;padding:0;font-size:inherit}",
  export_k = (arg425) =>
    arg425.section === "accessories" &&
    (/(?:screw|nut)$/.test(arg425.kind || "") ||
      (arg425.kind === "planned" &&
        /螺丝|螺钉|螺母|全牙螺杆/.test(arg425.name || ""))),
  export_l = (arg426) =>
    arg426.status === "参考" ||
    (arg426.section === "profiles" &&
      arg426.procurementKnown &&
      arg426.status === "待核实") ||
    (export_k(arg426) && ["计划", "待确认"].includes(arg426.status))
      ? ""
      : arg426.status || "";
function export_m(arg427) {
  let local670 = String(arg427.name || "")
      .replace(/MAY-?CAD/gi, "")
      .replace(/ {2,}/g, " ")
      .trim(),
    [local671, ...local672] = local670.split("｜"),
    local673 = {
      "door-screw": "杯头螺丝",
      "wood-hinge-self-tapping-screw": "自攻螺丝",
      "drawer-rail-screw": "导轨固定螺丝",
      "drawer-rail-t-nut": "T 型螺母",
      "drawer-slide": "三节侧装导轨",
      "drawer-slide-pair": "三节侧装导轨",
      "slider-kit": "滑块连接件",
      "board-fastener-kit": "板面 L 固定件",
      "drawer-threeway-kit": "抽屉三通连接件",
      "drawer-shelf-support-kit": "层板托",
      "shelf-support-kit": "层板托",
      "end-cap-screw": "端盖固定螺丝",
      "cube-connector-kit": "三通连接件",
      "drawer-cam": "抽屉三合一连接件",
      "drawer-front-mount": "抽屉面板连接件",
      "drawer-rail-adapter": "抽屉导轨转接件",
      "door-profile": "铝型材",
      "drawer-profile": "铝型材",
    },
    local674 =
      arg427.kind === "planned"
        ? /^杯头螺丝(?:\s|$)/.test(local671)
          ? "杯头螺丝"
          : /^弹性扣件(?:\s|$)/.test(local671)
            ? "弹性扣件"
            : null
        : null,
    local675 = String(arg427.code || "").match(/^T(20|30|40)M\d/i)?.[1],
    local676 = /^(2020|3030|4040)$/.test(arg427.accessorySeries)
      ? arg427.accessorySeries
      : local675?.repeat(2) || null,
    local677 =
      local676 &&
      ["drawer-rail-t-nut", "rail-t-nut"].includes(arg427.kind) &&
      arg427.accessoryThread
        ? "欧标" + local676 + " T型螺母"
        : local676 &&
            ["drawer-threeway-kit", "cube-connector-kit"].includes(arg427.kind)
          ? "欧标" + local676 + "三通"
          : local676 &&
              ["drawer-shelf-support-kit", "shelf-support-kit"].includes(
                arg427.kind,
              )
            ? "欧标" + local676 + "层板托"
            : null;
  if (export_k(arg427)) {
    let local688 = /(?:^|-)nut$/.test(arg427.kind) || /螺母/.test(local671),
      local689 = local670
        .match(/M\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?/i)?.[0]
        ?.replace(/\s*[x×]\s*/i, "×"),
      local690 =
        arg427.accessoryThread || local670.match(/M\d+(?:\.\d+)?/i)?.[0];
    return {
      shortName:
        (arg427.purchaseName
          ? String(arg427.purchaseName)
              .replace(/MAY-?CAD/gi, "")
              .trim()
          : null) ||
        (local688
          ? local677 || "T 型螺母"
          : local673[arg427.kind] ||
            (/全牙螺杆/.test(local671)
              ? "全牙螺杆"
              : /半圆头/.test(local671)
                ? "半圆头螺丝"
                : /沉头/.test(local671)
                  ? "沉头内六角螺钉"
                  : /杯头/.test(local671)
                    ? "杯头螺丝"
                    : "螺钉")),
      spec:
        arg427.purchaseSpec ||
        (arg427.kind?.startsWith("shaft-guard-") && arg427.accessorySpec) ||
        (local688
          ? [
              local676 ? "欧标" + local676 + "型材" : "",
              local690 || "螺纹未提供",
            ]
              .filter(Boolean)
              .join(" · ")
          : local689 || "规格未提供"),
      original: local670,
      source: [
        local670,
        arg427.code && arg427.code !== "—" ? "SKU " + arg427.code : "",
      ]
        .filter(Boolean)
        .join(" · "),
    };
  }
  let fn83 = () => {
      let local691 =
          (arg427.procurementSpec || "") +
          " " +
          (arg427.stockName || "") +
          " " +
          local670 +
          " " +
          (arg427.code || ""),
        local692 = local691.match(/(\d{2})\s*[×x]\s*(\d{2,3})/i);
      if (local692) return "欧标 " + local692[1] + local692[2] + " 铝型材";
      let local693 = local691.match(
        /\b(2020|2040|2060|2080|3030|3060|3090|4040|4080|4545|5050|6060|8080)\b/,
      );
      if (local693) return "欧标 " + local693[1] + " 铝型材";
      let local694 = String(arg427.procurementCode || arg427.code || "").match(
        /\.0?(\d{2})0?(\d{2})\./,
      );
      return local694
        ? "欧标 " + local694[1] + local694[2] + " 铝型材"
        : "欧标铝型材";
    },
    fn84 = (arg428) => {
      let local695 = String(arg428 || "").trim();
      return (
        (local695 = local695
          .replace(/\s*[·•]\s*P-[A-Za-z0-9-]+$/i, "")
          .replace(/\s*[·•]\s*[A-Z]{1,3}\d+$/, "")),
        (local695 = local695
          .replace(/\s+\d+(?:\.\d+)?\s*mm\b/gi, "")
          .replace(
            /\s+\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?(?:\s*[×x]\s*\d+(?:\.\d+)?)?/gi,
            "",
          )
          .trim()),
        local695 || "板材"
      );
    },
    local678 =
      (arg427.purchaseName
        ? String(arg427.purchaseName)
            .replace(/MAY-?CAD/gi, "")
            .trim()
        : null) ||
      local674 ||
      local677 ||
      (arg427.section === "profiles"
        ? fn83()
        : arg427.section === "boards"
          ? fn84(local673[arg427.kind] || local671.trim() || local670)
          : local673[arg427.kind] || local671.trim() || local670),
    local679 = local672.join("｜").trim(),
    local680 = String(arg427.section || ""),
    local681 = (local679.match(
      /\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?(?:\s*[×x]\s*\d+(?:\.\d+)?)?/i,
    ) || local671.match(/\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?/i))?.[0],
    local682 = local670.match(/M\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?/i)?.[0],
    local683 = local679.match(/\d+(?:\.\d+)?\s*mm/i)?.[0],
    local684 = local670.match(/(?:20|30|40)\s*系列/i)?.[0],
    local685 =
      arg427.material && !/未提供|未指定/.test(arg427.material)
        ? arg427.material
        : "",
    local686 = [];
  (local680 === "profiles"
    ? local686.push(
        arg427.procurementSpec ||
          (local681
            ? local681.split(/[×x]/).slice(0, 2).join(" × ") + " mm"
            : "截面待核实"),
      )
    : local680 === "boards"
      ? local686.push(local685 || "材质待核实")
      : local680 === "accessories" && arg427.accessorySpec
        ? local686.push(arg427.accessorySpec)
        : ["drawer-rail-t-nut", "rail-t-nut"].includes(arg427.kind) && local677
          ? local686.push(
              "欧标" + local676 + "型材通用 · " + arg427.accessoryThread,
            )
          : local677
            ? local686.push("欧标" + local676 + "型材通用")
            : arg427.kind === "planned" && local674 === "弹性扣件"
              ? local686.push(
                  arg427.code && arg427.code !== "—"
                    ? arg427.code
                    : "型号未提供",
                )
              : ["drawer-rail-t-nut", "rail-t-nut"].includes(arg427.kind)
                ? local686.push("规格待核实")
                : local686.push(
                    local682?.replace(/\s*[x×]\s*/i, "×") ||
                      local684 ||
                      local683 ||
                      local681 ||
                      "规格待核实",
                  ),
    local685 &&
      local680 === "profiles" &&
      !arg427.procurementSpec &&
      local686.push(local685));
  let local687 = [
    arg427.purchaseSpec || local686.join(" · "),
    arg427.purchaseStale ? "采购覆盖待复核" : "",
  ];
  return {
    shortName: local678,
    spec: local687.filter(Boolean).join(" · "),
    original: local670,
    source: [
      local670,
      arg427.code && arg427.code !== "—" ? "SKU " + arg427.code : "",
    ]
      .filter(Boolean)
      .join(" · "),
  };
}
var export_n =
    '.bom-list-page{box-sizing:border-box;max-width:1050px;margin:0 auto;padding:25px 32px 36px;background:#fff;color:#253746;font:13px/1.6 "Microsoft YaHei",sans-serif}.bom-list-page *{box-sizing:border-box}.bom-list-page h1{margin:0;color:#17476f;font-size:25px;font-weight:600;letter-spacing:2px}.bom-list-page .list-subtitle{color:#73818b;font-size:12px;margin:1px 0 17px}.bom-list-page .list-meta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px 18px;margin-bottom:16px}.bom-list-page .list-meta div{border-bottom:1px solid #dbe2e7;padding:3px 0;overflow-wrap:anywhere}.bom-list-page .list-meta b{font-weight:400;color:#687986;margin-right:9px}.bom-list-page .list-directory{border:1px solid #cddbe5;padding:10px 13px;margin:0 0 18px;background:#f8fbfd}.bom-list-page .list-directory-title{color:#164d78;font-weight:600}.bom-list-page .list-directory-items{display:flex;flex-wrap:wrap;gap:8px 24px}.bom-list-page .list-directory button{border:0;background:none;color:#1c6193;font:inherit;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}.bom-list-page .list-directory span{color:#61717c}.bom-list-page h2{background:#164d78;color:#fff;font-size:14px;font-weight:500;margin:21px 0 0;padding:6px 11px}.bom-list-page table{border-collapse:collapse;width:100%;table-layout:fixed}.bom-list-page th,.bom-list-page td{border:1px solid #cdd8e0;padding:7px 8px;vertical-align:middle;overflow-wrap:anywhere}.bom-list-page th{background:#edf1f4;color:#354b5c;font-weight:500;text-align:left}.bom-list-page .list-number{width:7%;text-align:center}.bom-list-page .list-photo{width:31%}.bom-list-page .list-spec{width:34%}.bom-list-page .list-length{width:10%;text-align:right}.bom-list-page .list-qty{width:8%;text-align:right}.bom-list-page .list-unit{width:10%;text-align:center}.bom-list-page .list-item{display:flex;align-items:center;gap:10px;min-width:0}.bom-list-page .list-thumb{width:54px;height:48px;object-fit:contain;flex:none;filter:url(#bom-product-linework)}.bom-list-page .list-geometry{filter:none}.bom-list-page .list-missing{width:54px;min-width:54px;color:#9aa8b2;font-size:10px;line-height:1.3;text-align:center}.bom-list-page .list-item-name{font-weight:500}.bom-list-page .list-photo-note{display:block;color:#72828c;font-size:10px;line-height:1.4}.bom-list-page .list-spec-text{color:#52616d}.bom-list-page .list-note{color:#788691;font-size:11px}.bom-list-page .list-footer{border-top:1px solid #cdd8e0;padding-top:10px;color:#687986;font-size:11px;margin-top:17px}.bom-list-page .list-alert{color:#9a4b33}.bom-list-page .list-legacy{margin-top:20px}.bom-list-page .list-legacy summary{cursor:pointer;color:#365e7a}@media(max-width:760px){.bom-list-page{padding:15px 12px}.bom-list-page .list-meta{grid-template-columns:repeat(2,minmax(0,1fr))}.bom-list-page th,.bom-list-page td{padding:5px 4px;font-size:11px}.bom-list-page .list-thumb,.bom-list-page .list-missing{width:38px;min-width:38px;height:36px}.bom-list-page .list-item{gap:4px}.bom-list-page .list-photo-note{font-size:9px}}@media print{@page{size:A4 portrait;margin:12mm}body{background:#fff!important}.bom-list-page{padding:0;max-width:none}.bom-list-page .list-directory button{display:none}.bom-list-page thead{display:table-header-group}.bom-list-page tr{break-inside:avoid}.bom-list-page .list-legacy{display:none}}',
  export_o =
    '.bom-list-page{max-width:1180px;font:13px/1.6 "Microsoft YaHei","微软雅黑",Arial,sans-serif}.bom-list-page h1{color:#1f3864;letter-spacing:0;font-size:23px}.bom-list-page .list-subtitle{display:none}.bom-list-page header{display:block!important;background:#fff!important;color:#253746!important;padding:0 0 8px!important;border-bottom:1px solid #cdd6e0}.bom-list-page .list-directory{border:0;border-top:1px solid #dce3ea;background:transparent;padding:7px 0 0;margin:6px 0 0}.bom-list-page .list-directory-title{color:#1f3864}.bom-list-page .list-directory button{color:#1f3864;text-decoration:none}.bom-list-page .list-directory button:hover{text-decoration:underline}.bom-list-page .list-main-title{background:#1f3864;color:#fff;font-size:14px;padding:7px 10px;margin-top:14px}.bom-list-page section h2,.bom-list-page section:first-of-type h2,.bom-list-page section:not(:first-of-type) h2{background:transparent;color:#1f3864;border-bottom:1px solid #9dafc4;padding:4px 0;margin-top:14px;font-weight:600}.bom-list-page th,.bom-list-page td{font:13px/1.6 "Microsoft YaHei","微软雅黑",Arial,sans-serif;border-color:#cdd5de}.bom-list-page th{background:#edf0f3}.bom-list-page .list-number{width:6%}.bom-list-page .list-photo{width:23%}.bom-list-page .list-spec{width:28%}.bom-list-page .list-length{width:9%}.bom-list-page .list-qty{width:7%}.bom-list-page .list-unit{width:7%}.bom-list-page .list-remark{width:20%}.bom-list-page .list-note{font-size:12px;color:#5d6d78}.bom-list-page .list-note summary{cursor:pointer;color:#1f3864}.bom-list-page .list-note details>div{padding-top:5px;white-space:pre-wrap}@media print{.bom-list-page .list-note details>div{display:block!important}}@media(max-width:760px){.bom-list-page .list-note,.bom-list-page th,.bom-list-page td{font-size:11px}}',
  export_p =
    '\n.bom-list-page{max-width:1180px;margin:20px auto;padding:28px 32px 32px;background:#fff;border:1px solid #E2E8F0;border-radius:10px;box-shadow:0 4px 20px rgba(15,23,42,.05);color:#0F172A;font:13px/1.55 "Microsoft YaHei UI","Microsoft YaHei","Segoe UI",sans-serif}\n.bom-list-page header{padding:0 0 14px!important;border-bottom:1px solid #E2E8F0}\n.bom-list-page h1{margin:0 0 12px;color:#0F172A;font-size:22px;font-weight:700;letter-spacing:.3px;display:flex;align-items:center;gap:10px}\n.bom-list-page h1::before{content:"";display:inline-block;width:4px;height:20px;border-radius:2px;background:#2563EB}\n.bom-list-page .list-meta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 20px;padding:12px 16px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;margin-bottom:12px}\n.bom-list-page .list-meta div{border:0;padding:2px 0;font-size:12.5px;color:#1E293B;display:flex;align-items:baseline;gap:8px;min-width:0}\n.bom-list-page .list-meta b{color:#64748B;font-weight:500;white-space:nowrap;flex:none;margin:0}\n.bom-list-page .list-directory{border:0;padding:10px 0 0;margin:0;background:transparent;display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px}\n.bom-list-page .list-directory-title{color:#475569;font-size:12px;font-weight:600;margin:0}\n.bom-list-page .list-directory-items{display:flex;flex-wrap:wrap;gap:6px 8px}\n.bom-list-page .list-directory a,.bom-list-page .list-directory button{display:inline-flex;align-items:center;padding:4px 10px;border-radius:6px;border:1px solid #DBEAFE;background:#EFF6FF;color:#1D4ED8;font-size:12px;font-weight:500;text-decoration:none;cursor:pointer;transition:background .15s}\n.bom-list-page .list-directory a:hover,.bom-list-page .list-directory button:hover{background:#DBEAFE;text-decoration:none}\n.bom-list-page .list-main-title{display:none}\n.bom-list-page section{margin-top:20px}\n.bom-list-page section h2,.bom-list-page section:first-of-type h2,.bom-list-page section:not(:first-of-type) h2{display:flex;align-items:center;gap:8px;background:transparent;color:#0F172A;border:0;border-left:3.5px solid #2563EB;padding:2px 0 2px 10px;margin:0 0 10px;font-size:15px;font-weight:700}\n.bom-list-page table{border-collapse:separate;border-spacing:0;width:100%;table-layout:fixed;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden}\n.bom-list-page th,.bom-list-page td{border:0;border-bottom:1px solid #E2E8F0;border-right:1px solid #F1F5F9;padding:8px 6px;vertical-align:middle;font:12.5px/1.5 "Microsoft YaHei UI","Microsoft YaHei","Segoe UI",sans-serif;color:#1E293B;word-break:keep-all;overflow-wrap:break-word}\n.bom-list-page th:last-child,.bom-list-page td:last-child{border-right:0}\n.bom-list-page tbody tr:last-child td{border-bottom:0}\n.bom-list-page tbody tr{background:#fff}\n.bom-list-page tbody tr.has-machining{background:#EFF6FF}\n.bom-list-page tbody tr:hover{background:#F8FAFC}\n.bom-list-page tbody tr.has-machining:hover{background:#DBEAFE}\n.bom-list-page th{background:#F8FAFC;color:#475569;font-weight:600;font-size:11.5px;text-align:center;white-space:nowrap;border-bottom:1px solid #CBD5E1;padding:8px 5px}\n.bom-list-page th.list-photo,.bom-list-page th.list-spec,.bom-list-page th.list-machining,.bom-list-page th.list-remark{text-align:left}\n.bom-list-page [data-bom-section=shaft-guard] .list-photo{width:25%}\n.bom-list-page [data-bom-section=shaft-guard] .list-spec{width:23%}\n.bom-list-page [data-bom-section=shaft-guard] h2{break-after:avoid}\n.bom-list-page .list-number{width:5.5%;text-align:center;color:#64748B;font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}\n.bom-list-page .list-photo{width:19.5%}\n.bom-list-page .list-spec{width:16%}\n.bom-list-page .list-wall{width:7%;text-align:center;font-variant-numeric:tabular-nums}\n.bom-list-page .list-color{width:9.5%;text-align:center;font-variant-numeric:tabular-nums}\n.bom-list-page .list-length{width:8%;text-align:right;font-variant-numeric:tabular-nums;font-weight:600;color:#0F172A;white-space:nowrap}\n.bom-list-page .list-qty{width:7.5%;text-align:right;font-variant-numeric:tabular-nums;font-weight:700;color:#1D4ED8;white-space:nowrap}\n.bom-list-page th.list-qty{text-align:center;font-size:11px;padding:8px 2px}\n.bom-list-page .list-unit{width:4.5%;text-align:center;color:#475569;white-space:nowrap}\n.bom-list-page .list-machining{width:9.5%;font-size:12px}\n.bom-list-page .list-remark{width:13%}\n.bom-list-page .list-item{display:flex;align-items:center;gap:10px;min-width:0}\n.bom-list-page .list-thumb{filter:none;width:46px;height:38px;object-fit:contain;flex:none;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:5px;padding:2px}\n.bom-list-page .list-missing{width:46px;min-width:46px;height:38px;flex:none;background:#F8FAFC;border:1px dashed #CBD5E1;border-radius:5px}\n.bom-list-page .list-item-name{font-weight:600;color:#0F172A;line-height:1.4;word-break:keep-all}\n.bom-list-page .list-spec-text{color:#334155}\n.bom-list-page .list-section-total{margin:8px 2px 0;text-align:right;font-size:12px;color:#475569;font-weight:500}\n.bom-list-page .list-user-remark{margin:0;color:#334155;white-space:pre-wrap;font-size:12px}\n.bom-list-page .list-photo-note{font-size:11px;color:#94A3B8}\n.bom-list-page .list-note{font-size:12px;color:#64748B}\n.bom-list-page .list-note summary{color:#1D4ED8;font-size:12px}\n.bom-list-page .list-note details>div{font-size:11.5px;color:#475569}\n.bom-list-page .list-footer{margin-top:20px;padding-top:12px;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;display:flex;flex-wrap:wrap;gap:6px 14px}\n.bom-list-page .list-machining summary{cursor:pointer;color:#1D4ED8;font-weight:500;white-space:nowrap}\n.bom-list-page .list-machining details div{margin-top:5px;color:#334155;font-size:11.5px}\n.bom-list-page .list-machining ul{margin:4px 0 0;padding-left:15px}\n.list-machining-print{display:none}\n@media print{\n  .bom-list-page{margin:0;padding:0;border:0;border-radius:0;box-shadow:none;max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n  .bom-list-page .list-directory{display:none}\n  .bom-list-page .list-machining details{display:none}\n  .list-machining-print{display:inline}\n  .bom-list-page .list-print-appendix{display:block;break-before:page}\n  .bom-list-page .list-print-appendix h2{background:#0F172A!important;color:#fff!important;padding:6px 10px!important;border:0!important}\n  .bom-list-page .list-print-entry{border-bottom:1px solid #E2E8F0;padding:6px 0;break-inside:avoid}\n  .bom-list-page .list-print-entry strong{display:block;color:#0F172A}\n  .bom-list-page .list-print-entry span{display:block;color:#475569}\n  .bom-list-page .list-note details>div{display:none!important}\n}\n@media(max-width:760px){\n  .bom-list-page{padding:14px 12px;margin:0;border-radius:0}\n  .bom-list-page .list-meta{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .bom-list-page .list-thumb,.bom-list-page .list-missing{width:38px;min-width:38px;height:32px}\n}';
function fn51(arg429) {
  let local696 = fn50(arg429);
  if (!local696 || arg429.section !== "profiles") return fn44(local696);
  let local697 = (arg429.sourceRows?.length ? arg429.sourceRows : [arg429])
      .filter((arg430) => arg430.machiningPlan)
      .flatMap((arg431) => arg431.notes || []),
    local698 = [...new Set(local697)].filter(Boolean);
  return (
    "<details><summary>加工详情</summary>" +
    ("<div>" +
      fn44(local696) +
      (local698.length
        ? "<ul>" +
          local698.map((arg432) => "<li>" + fn44(arg432) + "</li>").join("") +
          "</ul>"
        : "") +
      "</div>") +
    '</details><span class="list-machining-print">' +
    fn44(local696) +
    "</span>"
  );
}
function export_q(
  arg433,
  {
    images: arg434 = {},
    photoNotes: arg435 = {},
    offline: arg436 = false,
    appendix: arg437 = null,
    linkedPositions: arg438 = new Set(),
  } = {},
) {
  let local699 = arg433.meta,
    local700 = arg433.summary,
    local701 = arg436
      ? arg437
        ? '<div class="list-directory-items"><a href="#bom-assembly-exploded">分解图</a><a href="#bom-assembly-iso">装配轴测</a>' +
          ((arg437.pages || []).some((arg439) => arg439.view === "front")
            ? '<a href="#bom-assembly-front">正视图</a>'
            : "") +
          ((arg437.pages || []).some((arg440) => arg440.view === "left")
            ? '<a href="#bom-assembly-left">左视图</a>'
            : "") +
          ((arg437.pages || []).some((arg441) => arg441.view === "top")
            ? '<a href="#bom-assembly-top">俯视图</a>'
            : "") +
          (arg437.guide?.batches?.length
            ? '<a href="#bom-guide-xray">X光分色总览</a><a href="#bom-guide-batches">型材分批定位</a>'
            : "") +
          (arg437.guide?.boards?.length
            ? '<a href="#bom-guide-boards">板材定位图</a>'
            : "") +
          (arg437.guide?.connections?.length
            ? '<a href="#bom-guide-connections">每处连接怎么配</a>'
            : "") +
          "</div>"
        : '<div class="list-directory-items"><span>铝型材加工图、板材下单图、安装步骤和独立安装示例请从工作台分别导出并随文件保存。</span></div>'
      : '<div class="list-directory-items"><button type="button" data-bom-directory="metal">单根铝型材加工图导出</button><button type="button" data-bom-directory="metal-all">全部铝型材加工图导出</button><button type="button" data-bom-directory="board">板材下单图下载</button><button type="button" data-bom-directory="manual">安装步骤</button><button type="button" data-bom-directory="example">安装示例</button><button type="button" data-bom-directory="cutting">汇总与切割方案</button></div>',
    local702 =
      '<header><h1>铝型材物料清单</h1><p class="list-subtitle">ALUMINUM PROFILE MATERIAL LIST</p><div class="list-meta">' +
      [
        ["项目名称", local699.project],
        ["客户名称", local699.customer],
        ["外形尺寸", local699.size],
        ["设计师 / 单位", local699.designer],
        ["联系方式", local699.phone],
        ["日期", local699.date],
      ]
        .map(
          ([arg442, arg443]) =>
            "<div><b>" + fn44(arg442) + "</b>" + fn44(arg443 || "—") + "</div>",
        )
        .join("") +
      '</div><nav class="list-directory"><div class="list-directory-title">资料目录</div>' +
      local701 +
      "</nav></header>",
    local703 = fn47(arg433)
      .map((arg444) => {
        let local705 = arg444.key === "shaft-guard",
          local706 =
            arg444.key === "boards" || arg444.key === "unverified-boards",
          local707 = local705 ? 8 : 10;
        return (
          '<section data-bom-section="' +
          arg444.key +
          '"><h2>' +
          fn44(arg444.title) +
          "\u3000" +
          arg444.rows.length +
          ' 种</h2><table><thead><tr><th class="list-number">编号</th><th class="list-photo">图片 / 名称</th><th class="list-spec">规格</th><th class="list-wall">' +
          (local706
            ? "厚度 mm"
            : arg444.key === "accessories" || local705
              ? "连接方式"
              : "壁厚 mm") +
          '</th><th class="list-color">' +
          (local706 ? "尺寸 mm" : "颜色") +
          "</th>" +
          (local705
            ? ""
            : '<th class="list-length">' +
              (arg444.key === "profiles"
                ? "长度 mm"
                : local706
                  ? "面积 m²"
                  : "尺寸 mm") +
              "</th>") +
          '<th class="list-qty">采购数量</th><th class="list-unit">单位</th>' +
          (local705 ? "" : '<th class="list-machining">加工信息</th>') +
          '<th class="list-remark">备注</th></tr></thead><tbody>' +
          (arg444.rows
            .map((arg445) => {
              let local708 = export_m(arg445),
                local709 = fn48(arg445),
                local710 = arg434[arg445.position],
                local711 = local710
                  ? '<img class="list-thumb' +
                    (arg445.section === "accessories" ? "" : " list-geometry") +
                    '" src="' +
                    fn44(local710) +
                    '" alt="' +
                    fn44(local708.shortName) +
                    '">'
                  : '<span class="list-missing"></span>',
                local712 = !!fn50(arg445);
              return (
                '<tr data-bom-row="' +
                fn44(arg445.position) +
                '"' +
                (local712 ? ' class="has-machining"' : "") +
                (arg437 ? ' id="bom-row-' + fn44(arg445.position) + '"' : "") +
                '><td class="list-number">' +
                (arg438.has(Number(arg445.position))
                  ? '<a href="#assembly-callout-' +
                    fn44(arg445.position) +
                    '">' +
                    fn44(arg445.position) +
                    "</a>"
                  : fn44(arg445.position)) +
                '</td><td><div class="list-item">' +
                local711 +
                '<span><span class="list-item-name">' +
                fn44(local708.shortName) +
                '</span></span></div></td><td class="list-spec-text">' +
                fn44(local708.spec) +
                (export_l(arg445)
                  ? '<span class="list-note"> · ' +
                    fn44(export_l(arg445)) +
                    "</span>"
                  : "") +
                '</td><td class="list-wall">' +
                fn44(local709.wall) +
                '</td><td class="list-color">' +
                fn44(local709.color) +
                "</td>" +
                (local705
                  ? ""
                  : '<td class="list-length">' +
                    fn44(local709.dimension) +
                    "</td>") +
                '<td class="list-qty">' +
                fn44(arg445.quantity) +
                '</td><td class="list-unit">' +
                fn44(arg445.unit) +
                "</td>" +
                (local705
                  ? ""
                  : '<td class="list-machining">' + fn51(arg445) + "</td>") +
                '<td class="list-note">' +
                (arg445.remark
                  ? '<p class="list-user-remark">' +
                    fn44(arg445.remark) +
                    "</p>"
                  : "") +
                "</td></tr>"
              );
            })
            .join("") || '<tr><td colspan="' + local707 + '">无</td></tr>') +
          "</tbody></table>" +
          (fn49(arg444)
            ? '<p class="list-section-total">' + fn44(fn49(arg444)) + "</p>"
            : "") +
          "</section>"
        );
      })
      .join(""),
    local704 = new Map();
  for (let local713 of arg433.sections)
    for (let local714 of local713.rows)
      local704.set(
        local714.unit,
        (local704.get(local714.unit) || 0) + local714.quantity,
      );
  return (
    '<div class="bom-list-page">' +
    local702 +
    '<div class="list-main-title">物料清单</div>' +
    local703 +
    '<footer class="list-footer">数量按单位汇总：' +
    ([...local704]
      .map(([arg446, arg447]) => fn44(arg446) + " " + fn44(arg447))
      .join(" · ") || "无") +
    "。" +
    (arg433.purchaseIssues?.length
      ? '<span class="list-alert">采购覆盖有 ' +
        arg433.purchaseIssues.length +
        " 项待复核：" +
        fn44(arg433.purchaseIssues.join("；")) +
        "。</span>"
      : "") +
    (arg433.issues.length
      ? '<span class="list-alert">有 ' +
        arg433.issues.length +
        " 项加工信息待核实，请查看加工资料。</span>"
      : "") +
    "</footer></div>"
  );
}
function fn52(arg448, arg449, arg450) {
  if (!arg448.length) return [];
  let local715 = Math.min(...arg448.map((arg451) => arg451.x)),
    local716 = Math.max(...arg448.map((arg452) => arg452.x)),
    local717 = (local715 + local716) / 2,
    fn85 = (arg453) => Math.min(arg449 - 24, Math.max(24, arg453)),
    local718 = [fn85(local715 - 72), fn85(local716 + 72)],
    local719 = 38,
    local720 = 26,
    local721 = Math.floor((arg450 - local720 * 2) / local719) + 1,
    local722 = [[], []];
  for (let [local723, local724] of arg448.entries()) {
    let local725 =
        Math.abs(local724.x - local717) < 1
          ? local723 % 2
          : local724.x < local717
            ? 0
            : 1,
      local726 = local722[local725].length < local721 ? local725 : 1 - local725;
    local722[local726].length < local721 && local722[local726].push(local724);
  }
  return local722.flatMap((arg454, arg455) => {
    arg454.sort(
      (arg456, arg457) =>
        arg456.y - arg457.y || arg456.position - arg457.position,
    );
    let local727 = local720 - local719;
    return arg454.map((arg458, arg459) => {
      let local728 = Math.min(
        arg450 - local720 - (arg454.length - 1 - arg459) * local719,
        Math.max(local727 + local719, arg458.y),
      );
      return (
        (local727 = local728),
        {
          ...arg458,
          labelX: local718[arg455],
          labelY: local728,
          side: arg455,
        }
      );
    });
  });
}
function fn53(arg460, arg461, arg462 = new Set()) {
  if (!arg461) return "";
  let { pages: local729, steps: local730 = [] } = arg461,
    local731 = new Map(
      arg460.rows
        .filter((arg463) => Number.isInteger(arg463.position))
        .map((arg464) => [arg464.position, arg464]),
    ),
    local732 = new Set(local731.keys());
  if (
    Object.keys(arg461).some(
      (arg465) =>
        !["pages", "steps", "boardImages", "profileImages", "guide"].includes(
          arg465,
        ),
    ) ||
    !Array.isArray(local729) ||
    local729.length < 2 ||
    local729.length > 5 ||
    local729[0].kind !== "exploded" ||
    local729.slice(1).some((arg466) => arg466?.kind !== "assembly")
  )
    throw Error("装配图页结构无效");
  if (!Array.isArray(local730) || local730.length > 1500)
    throw Error("安装顺序数据无效");
  let local733 = local730
      .map((arg467) => {
        if (
          !arg467 ||
          typeof arg467.title != "string" ||
          arg467.title.length > 240 ||
          typeof arg467.note != "string" ||
          arg467.note.length > 2000 ||
          !Array.isArray(arg467.items) ||
          arg467.items.length > 500
        )
          throw Error("安装顺序数据无效");
        let local739 = arg467.items
          .map((arg468) => {
            if (
              !arg468 ||
              !local732.has(arg468.position) ||
              !Number.isFinite(arg468.quantity) ||
              arg468.quantity <= 0 ||
              typeof arg468.unit != "string" ||
              arg468.unit.length > 16
            )
              throw Error("安装顺序编号与清单不一致");
            return (
              '<a href="#bom-row-' +
              arg468.position +
              '" title="' +
              fn44(export_m(local731.get(arg468.position)).shortName) +
              '">' +
              arg468.position +
              " <small>×" +
              fn46(arg468.quantity) +
              " " +
              fn44(arg468.unit) +
              "</small></a>"
            );
          })
          .join("");
        return (
          "<li><strong>" +
          fn44(arg467.title) +
          "</strong>" +
          (arg467.note ? "<p>" + fn44(arg467.note) + "</p>" : "") +
          (local739
            ? '<div class="bom-assembly-step-parts">' + local739 + "</div>"
            : "") +
          "</li>"
        );
      })
      .join(""),
    local734 = arg460.rows
      .filter(
        (arg469) =>
          arg469.section === "profiles" &&
          Number.isInteger(arg469.position) &&
          Number.isFinite(arg469.lengthMm),
      )
      .sort(
        (arg470, arg471) =>
          arg471.lengthMm - arg470.lengthMm ||
          arg470.position - arg471.position,
      ),
    local735 = local734.length
      ? '<div class="bom-assembly-legend"><h3>型材长度</h3><div class="bom-assembly-legend-rows">' +
        local734
          .map(
            (arg472) =>
              '<a href="#bom-row-' +
              arg472.position +
              '" title="' +
              fn44(export_m(arg472).shortName) +
              '"><b>' +
              arg472.position +
              "</b><span>" +
              fn44(fn46(arg472.lengthMm)) +
              " mm</span><small>× " +
              fn44(arg472.quantity) +
              "</small></a>",
          )
          .join("") +
        "</div></div>"
      : "",
    local736 = local735
      ? '<aside class="bom-assembly-sidebar">' + local735 + "</aside>"
      : "",
    local737 = local733
      ? '<details class="bom-assembly-order"><summary>安装顺序 <small>' +
        local730.length +
        " 个阶段</small></summary><ol>" +
        local733 +
        "</ol></details>"
      : "",
    local738 = local729.map((arg473, arg474) => {
      if (
        !arg473 ||
        Object.keys(arg473).some(
          (arg475) => !["kind", "view", "image", "callouts"].includes(arg475),
        ) ||
        !["iso", "front", "left", "top"].includes(arg473.view) ||
        typeof arg473.image != "string" ||
        arg473.image.length > 8 * 1024 * 1024 ||
        !arg473.image.startsWith("data:image/png;base64,") ||
        arg473.image.slice(22).length % 4 !== 0 ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(arg473.image.slice(22)) ||
        !Array.isArray(arg473.callouts) ||
        arg473.callouts.length > 500
      )
        throw Error("装配图图像或标号无效");
      let local740 = atob(arg473.image.slice(22, 54)),
        local741 = Array.from(local740, (arg476) => arg476.charCodeAt(0)),
        fn86 = (arg477) =>
          local741
            .slice(arg477, arg477 + 4)
            .reduce((arg478, arg479) => arg478 * 256 + arg479, 0),
        local742 = fn86(16),
        local743 = fn86(20);
      if (
        local741.slice(0, 8).join(",") !== "137,80,78,71,13,10,26,10" ||
        local740.slice(12, 16) !== "IHDR" ||
        local742 < 1 ||
        local743 < 1 ||
        local742 > 8192 ||
        local743 > 8192 ||
        local742 * local743 > 16 * 1024 * 1024
      )
        throw Error("装配图 PNG 尺寸无效");
      let local744 = arg473.callouts
          .map((arg480) => {
            if (
              !arg480 ||
              Object.keys(arg480).some(
                (arg481) => !["position", "x", "y"].includes(arg481),
              ) ||
              !local732.has(arg480.position) ||
              !Number.isFinite(arg480.x) ||
              !Number.isFinite(arg480.y) ||
              arg480.x < 0 ||
              arg480.x > 1 ||
              arg480.y < 0 ||
              arg480.y > 1
            )
              throw Error("装配图编号与清单不一致");
            return {
              position: arg480.position,
              x: arg480.x * local742,
              y: arg480.y * local743,
            };
          })
          .sort(
            (arg482, arg483) =>
              +(local731.get(arg482.position).section === "accessories") -
              +(local731.get(arg483.position).section === "accessories"),
          ),
        local745 = fn52(local744, local742, local743)
          .map(
            ({
              position: arg484,
              x: arg485,
              y: arg486,
              labelX: arg487,
              labelY: arg488,
              side: arg489,
            }) => {
              let local748 = arg462.has(arg484)
                ? ""
                : ' id="assembly-callout-' + arg484 + '"';
              arg462.add(arg484);
              let local749 = local731.get(arg484),
                local750 =
                  {
                    profiles: "#2E7D5B",
                    boards: "#956019",
                    accessories: "#4A6FA5",
                  }[local749.section] || "#1F3864",
                local751 = export_m(local749),
                local752 = [
                  local751.shortName,
                  Number.isFinite(local749.lengthMm)
                    ? fn46(local749.lengthMm) + " mm"
                    : local751.spec,
                ]
                  .filter(Boolean)
                  .join(" · "),
                local753 = arg487 + (arg489 === 0 ? 34 : -34);
              return (
                "<a" +
                local748 +
                ' href="#bom-row-' +
                arg484 +
                '" aria-label="清单位置 ' +
                arg484 +
                '"><title>' +
                fn44(local752) +
                '</title><path d="M ' +
                fn46(arg485) +
                " " +
                fn46(arg486) +
                " H " +
                fn46(local753) +
                " L " +
                fn46(arg487) +
                " " +
                fn46(arg488) +
                '" fill="none" stroke="' +
                local750 +
                '" stroke-opacity=".78" stroke-width="1.45"/><circle cx="' +
                fn46(arg485) +
                '" cy="' +
                fn46(arg486) +
                '" r="3.5" fill="' +
                local750 +
                '"/><circle cx="' +
                fn46(arg487) +
                '" cy="' +
                fn46(arg488) +
                '" r="16.5" fill="#fff" stroke="' +
                local750 +
                '" stroke-width="2"/><text x="' +
                fn46(arg487) +
                '" y="' +
                fn46(arg488) +
                '" dy=".33em" text-anchor="middle" fill="' +
                local750 +
                '">' +
                arg484 +
                "</text></a>"
              );
            },
          )
          .join(""),
        local746 =
          arg473.kind === "exploded"
            ? "分解图"
            : {
                iso: "装配轴测图",
                front: "正视图",
                left: "左视图",
                top: "俯视图",
              }[arg473.view],
        local747 =
          arg474 === 0
            ? "bom-assembly-exploded"
            : "bom-assembly-" + arg473.view;
      return (
        '<section class="bom-assembly-page' +
        (arg474 === 0 ? " bom-assembly-exploded" : "") +
        '" id="' +
        local747 +
        '"><h2>' +
        local746 +
        (arg474 >= 2
          ? '<a class="bom-assembly-enlarge" href="#' +
            local747 +
            '">放大</a><a class="bom-assembly-reduce" href="#bom-assembly-orthos">返回三视图</a>'
          : "") +
        '</h2><div class="bom-assembly-content"><figure><img src="' +
        arg473.image +
        '" alt="' +
        local746 +
        '"><svg class="bom-assembly-overlay" viewBox="0 0 ' +
        local742 +
        " " +
        local743 +
        '" preserveAspectRatio="none" aria-label="清单编号定位">' +
        local745 +
        "</svg></figure>" +
        (arg474 === 0 ? local736 : "") +
        "</div>" +
        (arg474 === 0 ? local737 : "") +
        "</section>"
      );
    });
  return (
    local738.slice(0, 2).join("") +
    (local738.length > 2
      ? '<div class="bom-assembly-orthos" id="bom-assembly-orthos">' +
        local738.slice(2).join("") +
        "</div>"
      : "") +
    fn43(arg461.guide)
  );
}
var value10 =
  '.bom-list-page{border:1px solid #D8DDE5}.bom-list-page h1,.bom-list-page .list-directory-title{color:#1F3864}.bom-list-page .list-directory a,.bom-list-page .list-number a{color:#1F3864;text-decoration:none}.bom-list-page .list-directory a:hover,.bom-list-page .list-number a:hover{text-decoration:underline}.bom-assembly-page{box-sizing:border-box;max-width:1180px;margin:20px auto;padding:24px;background:#fff;color:#253746;font:13px/1.5 "Microsoft YaHei UI","Microsoft YaHei","Segoe UI",sans-serif;border:1px solid #D8DDE5}.bom-assembly-page h2{margin:0 0 14px;padding:0 0 8px;color:#1F3864;font-size:19px;border-bottom:1px solid #D8DDE5}.bom-assembly-content{display:flex;align-items:flex-start;gap:16px}.bom-assembly-page figure{margin:0;position:relative;flex:1;min-width:0;border:1px solid #D8DDE5;background:#F8F7F4}.bom-assembly-page img{display:block;width:100%;height:auto}.bom-assembly-overlay{position:absolute;inset:0;width:100%;height:100%}.bom-assembly-overlay text{font:700 16px "Segoe UI",Arial,sans-serif;font-variant-numeric:tabular-nums}.bom-assembly-overlay a:hover circle{fill:#EEF1F5}.bom-assembly-sidebar{width:224px;flex:none;display:grid;gap:12px}.bom-assembly-legend,.bom-assembly-order{border:1px solid #D8DDE5;background:#F8F7F4;padding:11px}.bom-assembly-legend h3,.bom-assembly-order h3{margin:0 0 8px;color:#1F3864;font-size:13px}.bom-assembly-legend-rows{display:grid;gap:5px;}.bom-assembly-legend-rows a{display:flex;align-items:center;gap:7px;color:#253746;text-decoration:none;border-bottom:1px solid #D8DDE5;padding:3px 0}.bom-assembly-legend-rows a:hover{text-decoration:underline}.bom-assembly-legend-rows b{color:#2E7D5B;min-width:22px}.bom-assembly-legend-rows span{flex:1;white-space:nowrap}.bom-assembly-legend-rows small{color:#61717c}.bom-assembly-order{margin-top:12px}.bom-assembly-order summary{cursor:pointer;color:#1F3864;font-weight:600}.bom-assembly-order summary small{font-weight:400;color:#63778C;margin-left:8px}.bom-assembly-order ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px 26px;margin:12px 0 0;padding-left:20px}.bom-assembly-order li{margin:0;padding:2px 0 5px;border-bottom:1px solid #D8DDE5;break-inside:avoid}.bom-assembly-order li::marker{color:#61717c;font-weight:600}.bom-assembly-order p{margin:3px 0;white-space:pre-wrap;overflow-wrap:anywhere}.bom-assembly-step-parts{display:flex;flex-wrap:wrap;gap:3px 5px;margin-top:5px}.bom-assembly-step-parts a{display:inline-flex;gap:4px;align-items:baseline;padding:0 4px;background:#EDF3FB;color:#1F3864;text-decoration:none;border-radius:3px}.bom-assembly-step-parts a:hover{text-decoration:underline}.bom-assembly-step-parts small{color:#4B5D70}.bom-assembly-orthos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:1180px;margin:auto}.bom-assembly-orthos .bom-assembly-page{min-width:0;width:100%;margin:0}.bom-assembly-orthos .bom-assembly-page:target{grid-column:1/-1}.bom-assembly-enlarge,.bom-assembly-reduce{float:right;color:#4A6FA5;font-size:12px;line-height:2}.bom-assembly-reduce,.bom-assembly-page:target .bom-assembly-enlarge{display:none}.bom-assembly-page:target .bom-assembly-reduce{display:inline}.bom-list-page tr:target{background:#EDF3FB}.bom-assembly-overlay a:target circle:last-of-type{fill:#EDF3FB;stroke-width:3}@media(max-width:760px){.bom-assembly-page{padding:12px}.bom-assembly-content{display:block}.bom-assembly-sidebar{width:auto;margin-top:10px}.bom-assembly-orthos{display:block}.bom-assembly-orthos .bom-assembly-page{margin:12px auto}}@media print{.bom-assembly-order::details-content{content-visibility:visible;display:block}.bom-assembly-order ol{grid-template-columns:repeat(2,minmax(0,1fr))}.bom-assembly-enlarge,.bom-assembly-reduce,.bom-assembly-page:target .bom-assembly-reduce{display:none}.bom-assembly-page{break-before:page;break-inside:avoid;margin:0;padding:0;border:0;max-width:none}.bom-assembly-page h2{font-size:17px}.bom-assembly-exploded{break-inside:auto}.bom-assembly-exploded .bom-assembly-content{display:block}.bom-assembly-sidebar{width:auto;margin-top:8px}.bom-assembly-exploded .bom-assembly-legend-rows{grid-template-columns:repeat(4,minmax(0,1fr));max-height:none}.bom-assembly-orthos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:none;break-before:page}.bom-assembly-orthos .bom-assembly-page{break-before:auto;break-inside:avoid;width:100%;max-width:none;margin:0}.bom-assembly-overlay{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
function export_r(arg490, arg491 = {}) {
  let local754 = new Set(),
    local755 = fn53(arg490, arg491.appendix, local754),
    local756 = {
      ...arg491.images,
    };
  for (let [local757, local758] of [
    ["boardImages", "boards"],
    ["profileImages", "profiles"],
  ]) {
    let local759 = arg491.appendix?.[local757];
    if (local759 === void 0) continue;
    if (!local759 || typeof local759 != "object" || Array.isArray(local759))
      throw Error("物料缩略图无效");
    let local760 = new Set(
      arg490.rows
        .filter((arg492) => arg492.section === local758)
        .map((arg493) => String(arg493.position)),
    );
    for (let [local761, local762] of Object.entries(local759)) {
      if (
        !local760.has(local761) ||
        typeof local762 != "string" ||
        local762.length > 1024 * 1024 ||
        !/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(local762)
      )
        throw Error("物料缩略图与清单不一致");
      local756[local761] = local762;
    }
  }
  return (
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    fn44(arg490.meta.project || "工程") +
    " · 物料清单</title>" +
    (local755
      ? "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src data:; script-src 'none'; style-src 'unsafe-inline'; img-src data:\">"
      : "") +
    "<style>body{margin:0;background:" +
    (local755 ? "#EEF1F5" : "#e9eef2") +
    "}" +
    export_n +
    export_o +
    export_p +
    (local755 ? value10 + value8 : "") +
    "</style></head><body>" +
    export_q(arg490, {
      ...arg491,
      offline: true,
      images: local756,
      linkedPositions: local754,
    }) +
    local755 +
    "</body></html>"
  );
}
var fn54 = (arg494) =>
    String(arg494)
      .replace(/[\\/:*?"<>|]/g, "_")
      .slice(0, 80),
  value11 = {
    bda457307048856dc1e44123: geometryCore_H,
    "6d9e02ab804ea5a78a5439b0": geometryCore_ra,
  };
function fn55(arg495, arg496) {
  let local763 = new Map(arg495.entities.map((arg497) => [arg497.id, arg497])),
    local764 = [],
    local765 = {},
    local766 = [];
  for (let local768 of arg496) {
    let local769 = local763.get(local768.parentId),
      local770 = arg495.definitions[local769?.componentId];
    if (!local770?.doorSpec || local770.doorSpec.kind !== "aluminum")
      throw Error("门框来源缺失");
    geometryCore_sa(local770);
    let local771 = local770.meshData.parts[local768.partIndex],
      local772 = value11[local771?.profileSourceId];
    if (
      !local772 ||
      local771.material !== "aluminum" ||
      local768.id !== local769.id + ":door:" + (local768.partIndex + 1) ||
      local768.role !== local771.role ||
      local768.length !== local771.cutSize[0] ||
      local768.profileSourceId !== local771.profileSourceId
    )
      throw Error("门框型材与原始截面或几何不一致");
    let local773 = local772.bounds.size[0],
      local774 = local771.cutSize[0];
    if (
      !Number.isFinite(local774) ||
      local774 <= 0 ||
      local771.cutSize[1] !== local773 ||
      local771.cutSize[2] !== local773
    )
      throw Error("门框型材截面或长度无效");
    if (
      ((local765[local771.profileSourceId] = {
        kind: "profile",
        sku: local770.sku,
        bounds: local772.bounds,
        meshData: local772,
      }),
      local764.push({
        id: local768.id,
        componentId: local771.profileSourceId,
        partNumber: local768.partNumber,
        length: local774,
      }),
      ["top", "bottom"].includes(local771.role) ||
        (local770.doorSpec.joinery === "three-way" &&
          ["left", "right"].includes(local771.role)))
    ) {
      if (
        local771.tappedEnds !== 2 ||
        !["M6x1.0", "M8x1.25"].includes(local771.tapThread) ||
        !Array.isArray(local771.tapCenter) ||
        local771.tapCenter.length !== 2 ||
        !local771.tapCenter.every(Number.isFinite) ||
        !Number.isFinite(local771.tapDepthMm) ||
        local771.tapDepthMm <= 0 ||
        local771.tapDepthMm > local774
      )
        throw Error("门框横边端攻丝记录不完整");
      for (let local775 of ["A", "B"])
        local766.push({
          id: local768.id + ":" + local775,
          ownerEntityId: local768.id,
          kind: "tapAnnotation",
          end: local775,
          localXY: [...local771.tapCenter],
          thread: local771.tapThread,
          effectiveDepthMm: local771.tapDepthMm,
        });
    } else {
      if (["left", "right"].includes(local771.role)) {
        let local776 = local771.role === "left" ? "C" : "A",
          local777 =
            local776 === "C" ? local772.bounds.min[0] : local772.bounds.max[0],
          local778 = local776 === "C" ? 1 : -1;
        if (
          local771.drillAxis !== "across-frame-width" ||
          local771.counterboreFace !== local771.role + "-outside" ||
          !Array.isArray(local771.drillStations) ||
          local771.drillStations.length !== 2 ||
          !local771.drillStations.every(
            (arg498) =>
              Number.isFinite(arg498) && arg498 > 0 && arg498 < local774,
          ) ||
          !Number.isFinite(local771.drillDiameterMm) ||
          local771.drillDiameterMm <= 0 ||
          !Number.isFinite(local771.counterboreDiameterMm) ||
          local771.counterboreDiameterMm <= local771.drillDiameterMm ||
          !Number.isFinite(local771.counterboreDepthMm) ||
          local771.counterboreDepthMm <= 0 ||
          local771.counterboreDepthMm >= local773 ||
          local771.drillCenterY !== -local773 / 2
        )
          throw Error("门框立边孔位或外侧沉孔记录不完整");
        for (let [local779, local780] of local771.drillStations.entries())
          local766.push({
            id: local768.id + ":hole:" + local779,
            ownerEntityId: local768.id,
            kind: "counterbore",
            face: local776,
            localOrigin: [local777, 0, local780],
            localAxis: [local778, 0, 0],
            parameters: {
              diameter: local771.drillDiameterMm,
              depth: local773,
              secondDiameter: local771.counterboreDiameterMm,
              secondDepth: local771.counterboreDepthMm,
            },
          });
      } else throw Error("门框型材角色不支持出图");
    }
  }
  let local767 = export_b({
    entities: local764,
    definitions: local765,
    connections: [
      {
        id: "door-corners",
        purpose: "machining-plan",
        machining: local766,
      },
    ],
  });
  return ((local767.title = "门框角部设计加工图 · 合页安装未定"), local767);
}
function fn56(arg499, arg500, arg501, { recipes: arg502 } = {}) {
  if (
    arg500?.section !== "profiles" ||
    !Array.isArray(arg500.members) ||
    !arg500.members.length
  )
    throw Error("所选清单行不是型材");
  let local781 =
    arg501 === void 0
      ? arg500.members
      : arg500.members.filter((arg503) => arg503.id === arg501);
  if (!local781.length || (arg501 !== void 0 && local781.length !== 1))
    throw Error("所选型材成员已变化，请重新打开物料清单");
  if (arg500.kind === "drawer-profile")
    throw Error("抽屉参考型材攻丝有效深度未核实，不能生成加工图或 PDF/DXF");
  if (arg500.kind === "door-profile") return fn55(arg499, local781);
  let local782 = new Map(arg499.entities.map((arg504) => [arg504.id, arg504]));
  for (let local783 of local781)
    if (JSON.stringify(local782.get(local783.id)) !== JSON.stringify(local783))
      throw Error("所选型材已变化，请重新打开物料清单");
  return export_b(arg499, {
    ownerIds: local781.map((arg505) => arg505.id),
    recipes: arg502,
  });
}
function export_s(arg506) {
  let local784 = [],
    local785 = new Map(),
    local786 = 0,
    local787 = 0,
    local788 = 0,
    local789 = 0;
  for (let local790 of (arg506?.rows || []).filter(
    (arg507) => arg507.section === "profiles",
  )) {
    let local791 =
        local790.procurementSpec ||
        local790.stockName ||
        String(local790.name || "铝型材").split("｜")[0],
      local792 =
        local790.procurementCode ||
        (local790.code && local790.code !== "—" ? local790.code : ""),
      local793 =
        local792 && !local791.includes(local792)
          ? local791 + "（" + local792 + "）"
          : local791,
      local794 = local790.material || "铝本色",
      local795 = Number.isFinite(local790.lengthMm)
        ? Math.round(local790.lengthMm * 10) / 10
        : 0,
      local796 = fn50(local790),
      local797 =
        local790.sliceSummary ||
        hardwareGeometry_h(local790.members?.[0]?.endSlices),
      local798 =
        !!local796 ||
        !!local797 ||
        Object.values(local790.machiningCounts || {}).some(
          (arg508) => arg508 > 0,
        ) ||
        local790.machiningItems?.length > 0,
      local799 = local798
        ? [local797, local796].filter(Boolean).join("；") ||
          "有加工（见详细图）"
        : "无加工（仅下料切割）",
      local800 = (local790.members || [])
        .map((arg509) => arg509.partNumber || arg509.id)
        .filter(Boolean),
      local801 = JSON.stringify([local793, local794, local795, local799]);
    local785.has(local801) ||
      local785.set(local801, {
        spec: local793,
        material: local794,
        lengthMm: local795,
        quantity: 0,
        machining: local799,
        unmachined: !local798,
        partNumbers: [],
      });
    let local802 = local785.get(local801);
    ((local802.quantity += local790.quantity),
      local802.partNumbers.push(...local800),
      (local786 += local790.quantity),
      (local787 += local795 * local790.quantity),
      local798
        ? (local788 += local790.quantity)
        : (local789 += local790.quantity));
  }
  for (let local803 of local785.values())
    local784.push({
      ...local803,
      partNumbers: local803.partNumbers.join("、") || "—",
    });
  return (
    local784.sort(
      (arg510, arg511) =>
        arg510.spec.localeCompare(arg511.spec, "zh-CN") ||
        arg511.lengthMm - arg510.lengthMm,
    ),
    {
      rows: local784,
      totalPieces: local786,
      totalMeters: Number((local787 / 1000).toFixed(3)),
      machinedPieces: local788,
      unmachinedPieces: local789,
    }
  );
}
function export_t(arg512, arg513, { recipes: arg514 } = {}) {
  export_v(arg512);
  let local804 = [],
    local805 = new Set(),
    local806 = [],
    local807 = new Map();
  for (let local811 of arg513.rows.filter(
    (arg515) => arg515.section === "profiles",
  )) {
    if (local811.members.length !== local811.quantity)
      throw Error("位置 " + local811.position + " 的逐件编号与数量不一致");
    for (let local812 of local811.members) {
      if (local805.has(local812.id))
        throw Error("型材成员重复：" + local812.id);
      local805.add(local812.id);
      let local813 =
          local811.kind === "drawer-profile"
            ? null
            : fn56(arg512, local811, local812.id, {
                recipes: arg514,
              }),
        local814 =
          local813?.panels.flatMap((arg516) => arg516.operations) || [],
        local815 = local814.some((arg517) => arg517.kind !== "tapAnnotation"),
        local816 =
          local814.some((arg518) => arg518.kind === "tapAnnotation") ||
          (local811.kind === "drawer-profile" && local812.tappedEnds > 0),
        local817 = !!hardwareGeometry_c(local812.endSlices),
        local818 = local817
          ? local815
            ? "斜切 + 有孔"
            : local816
              ? "斜切 + 攻丝"
              : "端面斜切"
          : local815
            ? "有孔"
            : local816
              ? "仅攻丝"
              : "无加工";
      local804.push({
        row: local811,
        member: local812,
        data: local813,
        hasDrill: local815,
        hasTap: local816,
        hasSlice: local817,
        status: local818,
      });
    }
  }
  let local808 = local804.some(
    (arg519) =>
      arg519.hasDrill ||
      arg519.hasSlice ||
      (arg519.row.kind === "door-profile" && arg519.hasTap),
  );
  for (let local819 of local804)
    if (
      ((local819.includeDrawing =
        (local819.hasSlice ||
          (local808 && (local819.hasDrill || local819.hasTap))) &&
        !!local819.data),
      (local819.pending = local808 && local819.hasTap && !local819.data),
      local819.includeDrawing)
    ) {
      local806.push(...local819.data.panels);
      for (let [local820, local821] of local819.data.entities)
        local807.set(local820, local821);
    }
  let local809 = local804.map((arg520) => ({
      position: arg520.row.position,
      partNumber: arg520.member.partNumber || arg520.member.id,
      status: arg520.pending ? "仅攻丝 · 深度待核实" : arg520.status,
      drawing: arg520.includeDrawing
        ? (arg520.member.partNumber || arg520.member.id) + " · 详细加工图"
        : arg520.pending
          ? "攻丝资料未齐，未出图"
          : "清单说明，无需单独加工图",
    })),
    local810 = export_s(arg513);
  return {
    entries: local804,
    scopeHasDrill: local808,
    pending: local804.filter((arg521) => arg521.pending),
    data: {
      panels: local806,
      hardware: [],
      nodes: [],
      entities: local807,
      selected: true,
      title: "全部铝型材加工图 · 有孔工程包含所有可核实加工成员",
      directory: local809,
      profileSummary: local810,
      modelCount: local804.length,
      drawingCount: local804.filter((arg522) => arg522.includeDrawing).length,
    },
  };
}
function export_u(arg523, arg524, arg525, { recipes: arg526 } = {}) {
  let local822 = export_t(
      arg523,
      profileCatalog_computeProfileCatalogBom(arg523, {
        recipes: arg526,
      }),
      {
        recipes: arg526,
      },
    ).entries.filter(
      (arg527) =>
        arg527.row.sourceKey === arg524?.sourceKey &&
        (arg525 === void 0 || arg527.member.id === arg525),
    ),
    local823 = (
      arg525 === void 0 ? arg524?.members?.map((arg528) => arg528.id) : [arg525]
    )?.sort();
  if (
    !local823?.length ||
    JSON.stringify(local822.map((arg529) => arg529.member.id).sort()) !==
      JSON.stringify(local823)
  )
    throw Error("所选型材成员已变化，请重新打开物料清单");
  return local822.some((arg530) => arg530.includeDrawing);
}
function export_v(arg531) {
  for (let local824 of arg531.entities || []) {
    if (local824.hidden) continue;
    let local825 = arg531.definitions?.[local824.componentId];
    if (local825?.kind !== "profile" && local825?.machiningOperations?.length)
      throw Error(
        "组件 " +
          (local824.partNumber || local824.name || local824.id) +
          " 含已烘焙加工，但缺少可追溯型材成员，无法宣称全部铝型材加工图已导出",
      );
  }
}
function export_w(arg532, arg533, arg534) {
  let local826 = arg533.members.find((arg535) => arg535.id === arg534),
    local827 = arg532.entities.find(
      (arg536) => arg536.id === local826?.parentId,
    ),
    local828 =
      value11[local826?.profileSourceId] ||
      arg532.definitions[local826?.profileSourceId],
    local829 = local828?.meshData
      ? local828
      : local828?.parts
        ? {
            bounds: local828.bounds,
            meshData: local828,
          }
        : null;
  if (
    arg533.kind !== "drawer-profile" ||
    !local826 ||
    !local827 ||
    !local829?.bounds ||
    !local829.meshData?.parts?.length ||
    !Number.isFinite(local826.length) ||
    local826.length <= 0 ||
    !local826.partNumber
  )
    throw Error("型材 " + arg534 + " 缺少可核实的原始截面、长度或编号");
  let local830 = export_b(
    {
      entities: [
        {
          id: local826.id,
          componentId: local826.profileSourceId,
          partNumber: local826.partNumber,
          length: local826.length,
        },
      ],
      definitions: {
        [local826.profileSourceId]: {
          ...local829,
          kind: "profile",
        },
      },
      connections: [],
    },
    {
      ownerIds: [local826.id],
    },
  );
  return (
    (local830.title = "设计参考 · 不可投产 · 攻丝深度及孔位未核实"),
    local830
  );
}
function fn57(arg537, arg538, arg539, arg540 = {}) {
  return export_d(export_c(fn56(arg537, arg538, arg539, arg540)));
}
function export_x(arg541, arg542, arg543, arg544 = {}) {
  let local831 = export_c(fn56(arg541, arg542, arg543, arg544));
  return {
    count: local831.pages.length,
    initialPageIndex: local831.pages.findIndex(
      (arg545) => arg545.panel !== null,
    ),
  };
}
function export_y(arg546, arg547, arg548, arg549, arg550 = {}) {
  let local832 = export_c(fn56(arg546, arg547, arg548, arg550));
  if (
    !Number.isInteger(arg549) ||
    arg549 < 0 ||
    arg549 >= local832.pages.length
  )
    throw Error("加工图页码无效");
  return fn34(local832.pages[arg549], local832);
}
async function export_z(
  arg551,
  arg552,
  arg553,
  arg554,
  { recipes: arg555, format: arg556 = "pdf" } = {},
) {
  if (!["pdf", "dxf"].includes(arg556)) throw Error("仅支持 PDF 或 DXF 加工图");
  if (
    !export_u(arg552, arg553, arg554, {
      recipes: arg555,
    })
  )
    throw Error("当前工程没有该型材的独立加工图；纯攻丝工程在清单说明即可");
  let local833 = arg551.document.read();
  if (
    JSON.stringify({
      ...local833,
      bomSettings: void 0,
    }) !==
    JSON.stringify({
      ...arg552,
      bomSettings: void 0,
    })
  )
    throw Error("工程已变化，请重新打开物料清单");
  let local834 = arg551.viewport.app;
  if (!local834.installedConnectionStatus)
    throw Error("连接加工状态检查尚未就绪");
  let local835 =
    arg554 === void 0
      ? arg553.members
      : arg553.members.filter((arg557) => arg557.id === arg554);
  for (let local838 of arg552.connections || [])
    if (
      local838.machining?.some((arg558) =>
        local835.some((arg559) => arg559.id === arg558.ownerEntityId),
      )
    ) {
      let local839 = local834.installedConnectionStatus(arg552, local838);
      if (local839.state !== "valid")
        throw Error(
          "连接加工 " +
            local838.id +
            " 已失效：" +
            (local839.reason || "加工数据未就绪"),
        );
    }
  let local836 =
      arg554 === void 0
        ? "位置" + arg553.position + "-全部" + arg553.quantity + "件"
        : local835[0]?.partNumber || "位置" + arg553.position,
    local837 =
      fn54((arg552.name || "工程") + "-" + local836 + "-加工图") + "." + arg556;
  return reportAccess_runReportExport(arg552, {
    format: arg556,
    name: local837,
    generate: () => {
      let local840 = fn56(arg552, arg553, arg554, {
        recipes: arg555,
      });
      return arg556 === "pdf"
        ? {
            html: export_f(local840),
          }
        : {
            data: export_e(local840),
          };
    },
    legacy: (arg560) =>
      arg556 === "pdf"
        ? (window.desktop?.exportDrawingPdf?.(local837, arg560.html) ??
          Promise.reject(Error("PDF 导出需要桌面工作台")))
        : arg551.files.exportText(local837, arg560.data),
  });
}
async function export_A(
  arg561,
  arg562,
  arg563,
  arg564,
  { recipes: arg565 } = {},
) {
  if (!(await reportAccess_canPreviewReports(arg562)))
    return reportAccess_showReportExportRequiredDialog(arg561, "型材加工图");
  if (
    !export_u(arg562, arg563, arg564, {
      recipes: arg565,
    })
  )
    throw Error("当前工程没有该型材的独立加工图；纯攻丝工程在清单说明即可");
  let local841 = fn57(arg562, arg563, arg564, {
      recipes: arg565,
    }),
    local842 = URL.createObjectURL(
      new Blob([local841], {
        type: "image/svg+xml;charset=utf-8",
      }),
    ),
    local843 = document.createElement("dialog"),
    local844 = document.createElement("img"),
    local845 = document.createElement("p"),
    local846 = document.createElement("div");
  ((local843.style.cssText =
    "width:min(1120px,96vw);max-height:90vh;padding:12px"),
    (local844.src = local842),
    (local844.alt = "所选型材加工图"),
    (local844.style.cssText =
      "display:block;width:100%;height:auto;background:#fff"),
    (local846.className = "dialog-buttons"));
  for (let local852 of ["pdf", "dxf"]) {
    let local853 = document.createElement("button");
    ((local853.type = "button"),
      (local853.textContent = "导出 " + local852.toUpperCase()),
      (local853.onclick = async () => {
        try {
          ((local853.disabled = true),
            await export_z(arg561, arg562, arg563, arg564, {
              recipes: arg565,
              format: local852,
            }),
            (local845.textContent = ""));
        } catch (local854) {
          local845.textContent = "导出失败：" + local854.message;
        } finally {
          local853.disabled = false;
        }
      }),
      local846.append(local853));
  }
  let local847 = document.createElement("button");
  ((local847.type = "button"),
    (local847.textContent = "关闭"),
    (local847.onclick = () => local843.close()),
    local846.append(local847));
  let local848 = document.createElement("header");
  ((local848.textContent = "型材加工图"),
    local843.append(local848, local844, local845, local846));
  let local849 = arg561.on("project-context", () => {
    local843.open && local843.close();
  });
  (local843.addEventListener("close", () => {
    (local849(), local851(), URL.revokeObjectURL(local842), local843.remove());
  }),
    (local843.dataset.modal = "false"));
  let local850 = reportStyles_openNativeReportWindow(local843, "型材加工图");
  local843.show();
  let local851 = local850
    ? () => {}
    : dialogUtils_enhanceDialogWindow(local843, local848);
  return local843;
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
  export_f as f,
  export_g as g,
  export_h as h,
  export_i as i,
  export_j as j,
  export_k as k,
  export_l as l,
  export_m as m,
  export_n as n,
  export_o as o,
  export_p as p,
  export_q as q,
  export_r as r,
  export_s as s,
  export_t as t,
  export_u as u,
  export_v as v,
  export_w as w,
  export_x as x,
  export_y as y,
  export_z as z,
  export_A as A,
};
