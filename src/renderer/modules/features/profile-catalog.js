// 模块：profile-catalog
// 职责：型材目录与默认型材规格
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  c as hardwareGeometry_c,
  d as hardwareGeometry_d,
  h as hardwareGeometry_h,
  v as hardwareGeometry_v,
} from "./hardware-geometry.js";
import { d as panelGeometry_d } from "./panel-geometry.js";
import {
  Aa as geometryCore_Aa,
  I as geometryCore_I,
  L as geometryCore_L,
  Qb as geometryCore_Qb,
  U as geometryCore_U,
  g as geometryCore_g,
  w as geometryCore_w,
  wa as geometryCore_wa,
} from "../geometry/geometry-core.js";
import { l as materialCatalog_l } from "../materials/material-catalog.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "../geometry/model-transforms.js";
import { BUILTIN_MATERIALS as materialAssets_BUILTIN_MATERIALS } from "../materials/material-assets.js";
import * as THREE from "three";
var NON_ENTITY_TYPES = new Set(["line", "curve", "guide", "dimension"]),
  value2 = {
    20: 14,
    30: 16,
    40: 18,
  },
  value3 = Object.freeze({
    bda457307048856dc1e44123: {
      series: "2020",
      sku: "1.10.020020.43LP",
      spec: "20 × 20 mm 四槽型材",
    },
    "6d9e02ab804ea5a78a5439b0": {
      series: "3030",
      sku: "1.11.030030.43LP",
      spec: "30 × 30 mm 四槽型材",
    },
  }),
  fn1 = (arg1) => Math.round(arg1 * 100000) / 100000,
  fn2 = (arg2) =>
    Number.isFinite(arg2) ? String(Number(arg2.toFixed(3))) : "—",
  fn3 = (arg3) =>
    Number.isFinite(arg3) ? String(Number(arg3.toFixed(1))) : "—",
  fn4 = (arg4) =>
    arg4 == null
      ? ""
      : String(arg4)
          .replace(/MAY-?CAD/gi, "")
          .replace(/ {2,}/g, " ")
          .trim(),
  fn5 = (arg5) =>
    Math.abs(
      arg5.reduce(
        (arg6, arg7, arg8) =>
          arg6 +
          arg7[0] * arg5[(arg8 + 1) % arg5.length][1] -
          arg5[(arg8 + 1) % arg5.length][0] * arg7[1],
        0,
      ),
    ) / 2,
  fn6 = (arg9) => [
    Math.max(...arg9.map((arg10) => arg10[0])) -
      Math.min(...arg9.map((arg11) => arg11[0])),
    Math.max(...arg9.map((arg12) => arg12[1])) -
      Math.min(...arg9.map((arg13) => arg13[1])),
  ],
  fn7 = (arg14) => JSON.stringify(arg14),
  fn8 = (arg15, arg16, arg17) => {
    let local1 = new Set(arg15.filter(arg16).map((arg18) => arg18[arg17]));
    return (local1.size === 1 && [...local1][0]) || null;
  },
  fn9 = (arg19) => {
    let local2 = arg19?.kind === "profile" && arg19.bounds?.size;
    if (!Array.isArray(local2)) return null;
    let [local3, local4] = local2,
      fn18 = (arg20, arg21) => Math.abs(arg20 - arg21) < 0.05;
    return arg19.abstractId === "PROF30-JLCFA-3090" &&
      arg19.sku === "TXCK-H6-3090" &&
      fn18(local3, 30) &&
      fn18(local4, 90)
      ? "30 × 90 mm 铝型材"
      : [local3, local4].every((arg22) =>
            [20, 30, 40].some((arg23) => fn18(arg22, arg23)),
          )
        ? fn3(local3) + " × " + fn3(local4) + " mm 铝型材"
        : null;
  };
function fn10(arg24, arg25, arg26) {
  let local5 = arg24.materialId || arg25?.materialId || null,
    local6 = {
      ...arg25?.partMaterials,
      ...arg24.partMaterials,
      ...arg24.surfaceMaterials,
    },
    local7 = arg24.materialId
      ? {
          ...arg24.partMaterials,
          ...arg24.surfaceMaterials,
        }
      : local6,
    local8 = [local5, ...Object.values(local7)].filter(Boolean);
  if (!local8.length && arg25?.pegboard?.material) {
    let local10 = {
      metal: "金属",
      wood: "木材",
      acrylic: "亚克力",
    };
    return {
      key: fn7(["pegboard", arg25.pegboard.material]),
      label: local10[arg25.pegboard.material] || arg25.pegboard.material,
    };
  }
  if (!local8.length)
    return {
      key: fn7([arg24.color ?? null, arg25?.meshHash ?? null]),
      label: arg24.color ? "对象原色 " + arg24.color : "材质未指定",
    };
  let local9 = {
    ...materialAssets_BUILTIN_MATERIALS,
    ...arg25?.resources?.materials,
    ...arg26.materials,
  };
  return {
    key: fn7([local5, local7, local8.map((arg27) => local9[arg27] || arg27)]),
    label:
      [...new Set(local8.map((arg28) => local9[arg28]?.name || arg28))].join(
        "、",
      ) + (Object.keys(local7).length ? "（分件/表面）" : ""),
  };
}
function fn11(arg29, arg30) {
  if (arg30?.bounds) {
    let local11 = [...arg30.bounds.min],
      local12 = [...arg30.bounds.max];
    return (
      arg30.kind === "profile" && (local12[2] = 1),
      {
        min: local11,
        max: local12,
      }
    );
  }
  if (arg29.type === "panel")
    return {
      min: [0, 0, 0],
      max: [...arg29.size],
    };
  if (arg29.type === "face") {
    let local13 = arg29.polygon.map((arg31) => arg31[0]),
      local14 = arg29.polygon.map((arg32) => arg32[1]);
    return {
      min: [
        Math.min(...local13),
        Math.min(...local14),
        Math.min(0, arg29.depth),
      ],
      max: [
        Math.max(...local13),
        Math.max(...local14),
        Math.max(0, arg29.depth),
      ],
    };
  }
  return null;
}
function fn12(arg33, arg34) {
  let local15 = new THREE.Box3();
  for (let local16 of arg33) {
    let local17 = fn11(local16, arg34.definitions[local16.componentId]);
    local17 &&
      local15.union(
        new THREE.Box3(
          new THREE.Vector3(...local17.min),
          new THREE.Vector3(...local17.max),
        ).applyMatrix4(
          modelTransforms_buildEntityTransformMatrix(local16, arg34),
        ),
      );
  }
  return local15.isEmpty()
    ? "未提供"
    : local15.getSize(new THREE.Vector3()).toArray().map(fn3).join(" × ") +
        " mm（外形尺寸）";
}
function fn13(arg35, arg36) {
  if (arg35.kind === "tapAnnotation")
    return [
      "tap",
      arg35.end,
      arg35.localXY?.map(fn1),
      arg35.thread,
      fn1(arg35.effectiveDepthMm),
    ];
  let local18 = arg35.localOrigin?.map((arg37, arg38) =>
    fn1(arg38 === 2 && arg35.endAnchor ? arg37 + arg36.length : arg37),
  );
  return [
    arg35.kind,
    local18,
    arg35.localAxis?.map(fn1),
    Object.fromEntries(
      Object.entries(arg35.parameters || {})
        .sort()
        .map(([arg39, arg40]) => [
          arg39,
          typeof arg40 == "number" ? fn1(arg40) : arg40,
        ]),
    ),
  ];
}
function fn14(arg41, arg42) {
  if (arg41.kind === "tapAnnotation")
    return (
      (arg41.end === "A" ? "起点" : "末端") +
      "攻丝，端面 XY " +
      arg41.localXY?.map(fn2).join("/") +
      " mm，有效深度 " +
      fn2(arg41.effectiveDepthMm) +
      " mm"
    );
  let local19 = arg41.localOrigin
      ?.map((arg43, arg44) =>
        fn2(arg44 === 2 && arg41.endAnchor ? arg43 + arg42.length : arg43),
      )
      .join("/"),
    local20 = arg41.parameters || {},
    local21 = arg41.localAxis || [],
    local22 =
      arg41.face ||
      {
        "-1,0,0": "A",
        "0,-1,0": "B",
        "1,0,0": "C",
        "0,1,0": "D",
      }[local21.join(",")] ||
      "侧面待核实",
    local23 =
      {
        throughHole: "通孔",
        accessHole: "工具通孔",
        counterbore: "沉孔",
        crossBlind: "盲孔",
      }[arg41.kind] || arg41.kind;
  return (
    local22 +
    " 面" +
    local23 +
    "，局部 XYZ " +
    local19 +
    " mm，孔径 " +
    fn2(local20.diameter) +
    " mm，深度 " +
    fn2(local20.depth) +
    " mm" +
    (local20.secondDiameter
      ? "，沉孔径 " +
        fn2(local20.secondDiameter) +
        " mm，沉深 " +
        fn2(local20.secondDepth) +
        " mm"
      : "")
  );
}
function fn15(arg45, arg46) {
  let local24 = (arg45.scale || [1, 1, 1]).map(Math.abs);
  if (arg45.type === "face")
    return {
      key: fn7([
        arg45.polygon,
        arg45.holes || [],
        arg45.depth,
        local24,
        ...(arg45.pegboard ? [arg45.pegboard] : []),
      ]),
      size: [...fn6(arg45.polygon), Math.abs(arg45.depth)].map(
        (arg47, arg48) => arg47 * local24[arg48],
      ),
      areaMm2:
        (fn5(arg45.polygon) -
          (arg45.holes || []).reduce((arg49, arg50) => arg49 + fn5(arg50), 0)) *
        local24[0] *
        local24[1],
    };
  let local25 = arg45.type === "panel" ? arg45.size : arg46?.bounds?.size;
  return {
    key: fn7([
      arg45.type,
      local25,
      local24,
      arg46?.meshHash || arg46?.sourceHash || null,
      ...(arg45.pegboard ? [arg45.pegboard] : []),
    ]),
    size: local25?.map((arg51, arg52) => arg51 * local24[arg52]),
    areaMm2:
      arg45.type === "panel"
        ? arg45.size[0] * arg45.size[1] * local24[0] * local24[1]
        : arg46?.kind === "board"
          ? arg46.pegboard.width *
            arg46.pegboard.height *
            local24[0] *
            local24[1]
          : null,
  };
}
function fn16(arg53, arg54, arg55) {
  let local26 = new Map(),
    local27 = [];
  for (let local33 of arg53)
    for (let local34 of local33.members) {
      let local35 = {
        position: local33.position,
        partNumber: local34.partNumber || "",
        lengthMm: local34.length,
        entityId: local34.id,
      };
      if (local35.lengthMm + arg55 > arg54 + 1e-8) {
        local27.push({
          ...local35,
          reason: "超原料长，待调整",
        });
        continue;
      }
      let local36 = local33.stockKey;
      (local26.has(local36) ||
        local26.set(local36, {
          name: local33.stockName,
          sku: local33.code,
          material: local33.material,
          pieces: [],
        }),
        local26.get(local36).pieces.push(local35));
    }
  let local28 = [],
    local29 = 0,
    local30 = 0,
    local31 = 0,
    local32 = 0;
  for (let local37 of local26.values()) {
    let local38 = [];
    for (let local39 of local37.pieces.sort(
      (arg56, arg57) =>
        arg57.lengthMm - arg56.lengthMm || arg56.position - arg57.position,
    )) {
      let local40 = null,
        local41 = 1 / 0;
      for (let local42 of local38) {
        let local43 = local42.remainingMm - local39.lengthMm - arg55;
        local43 >= -1e-8 &&
          local43 < local41 &&
          ((local40 = local42), (local41 = local43));
      }
      (local40 ||
        ((local40 = {
          number: local38.length + 1,
          cuts: [],
          remainingMm: arg54,
        }),
        local38.push(local40)),
        local40.cuts.push(local39),
        (local40.remainingMm = fn1(
          local40.remainingMm - local39.lengthMm - arg55,
        )));
    }
    local29 += local38.length;
    for (let local44 of local38) {
      local32 += local44.remainingMm;
      for (let local45 of local44.cuts)
        ((local30 += local45.lengthMm), (local31 += arg55));
    }
    (local28.push({
      ...local37,
      bars: local38,
    }),
      delete local28.at(-1).pieces);
  }
  return {
    stockLengthMm: arg54,
    kerfMm: arg55,
    groups: local28,
    oversized: local27,
    stockCount: local29,
    netLengthMm: fn1(local30),
    kerfLossMm: fn1(local31),
    offcutMm: fn1(local32),
    utilization: local29 ? fn1((local30 / (local29 * arg54)) * 100) : null,
  };
}
function fn17(arg58, arg59) {
  let local46 = new Map(
      arg58
        .flatMap((arg60) => arg59.get(arg60.id) || [])
        .map((arg61) => [arg61.key, arg61]),
    ),
    local47 = new Map();
  for (let local48 of local46.values())
    (local47.has(local48.position) ||
      local47.set(local48.position, {
        ...local48,
        quantity: 0,
      }),
      (local47.get(local48.position).quantity += local48.quantity));
  return [...local47.values()].map(
    (arg62) =>
      "位置 " + arg62.position + " " + arg62.name + " × " + arg62.quantity,
  );
}
function createDrawerReferenceProfiles(
  definition,
  entity_2,
  context = {
    materials: {},
  },
) {
  if (!definition?.drawerSpec || !entity_2) return [];
  let local49 = {
      ...materialAssets_BUILTIN_MATERIALS,
      ...definition.resources?.materials,
      ...context.materials,
    },
    local50 = 0;
  for (let local53 of context.entities || []) {
    let local54 = String(local53?.partNumber || "").match(/^P(\d+)$/i);
    local54 && (local50 = Math.max(local50, Number(local54[1])));
  }
  let local51 = 0;
  for (let local55 of context.entities || []) {
    if (local55.id === entity_2.id) break;
    let local56 = context.definitions?.[local55.componentId];
    local56?.drawerSpec &&
      (local51 += (local56.meshData?.parts || []).filter(
        (arg66) => arg66.role === "reference-profile",
      ).length);
  }
  let local52 = 0;
  return (definition.meshData?.parts || []).flatMap((arg67, arg68) => {
    if (arg67.role !== "reference-profile") return [];
    let local57 = arg67.cutSize?.[0];
    if (!Number.isFinite(local57) || local57 <= 0)
      throw Error("抽屉型材长度无效，无法导出");
    let local58 =
      entity_2.partMaterials?.[String(arg68)] ||
      entity_2.materialId ||
      definition.partMaterials?.[String(arg68)] ||
      definition.materialId ||
      "aluminum-natural";
    local52++;
    let local59 = local50 + local51 + local52,
      local60 = arg67.cutSize[1] + "x" + arg67.cutSize[2] + ", 4F, LP";
    return [
      {
        id: entity_2.id + ":rod:" + (arg68 + 1),
        parentId: entity_2.id,
        partIndex: arg68,
        partNumber: "P" + String(local59).padStart(3, "0"),
        length: local57,
        lengthMm: local57,
        materialId: local58,
        material: local49[local58]?.name || local58,
        profileSourceId: arg67.profileSourceId,
        code:
          arg67.profileSourceId === "bda457307048856dc1e44123"
            ? "1.10.020020.43LP"
            : definition.sku,
        stockName:
          local60 +
          "｜" +
          arg67.cutSize[1] +
          " × " +
          arg67.cutSize[2] +
          " mm 截面",
        sectionLabel: local60,
        sectionDims: [arg67.cutSize[1], arg67.cutSize[2]],
        tappedEnds: arg67.tappedEnds || 0,
        tapThread:
          arg67.tapThread ||
          (arg67.profileSourceId === "bda457307048856dc1e44123"
            ? "M6x1.0"
            : null),
        referenceOnly: !!arg67.referenceOnly,
      },
    ];
  });
}
function computeProfileCatalogBom(
  doc,
  {
    recipes: recipes_2,
    metadata: metadata_2 = {},
    stockLength: stockLength_2 = 6000,
    kerf: kerf_2 = 3.5,
    entityIds: entityIds_2,
  } = {},
) {
  if (
    !doc ||
    !Array.isArray(doc.entities) ||
    !doc.definitions ||
    !Array.isArray(doc.connections || [])
  )
    throw Error("工程结构不完整，无法导出清单");
  if (
    !Number.isFinite(stockLength_2) ||
    stockLength_2 <= 0 ||
    !Number.isFinite(kerf_2) ||
    kerf_2 < 0
  )
    throw Error("原料长必须为正数，锯缝必须为非负数");
  let local61 = new Set(entityIds_2 || doc.entities.map((arg75) => arg75.id)),
    local62 = doc.entities.filter(
      (arg76) =>
        local61.has(arg76.id) &&
        !arg76.hidden &&
        !NON_ENTITY_TYPES.has(arg76.type),
    ),
    local63 = new Map(local62.map((arg77) => [arg77.id, arg77])),
    local64 = local62.filter(
      (arg78) => doc.definitions[arg78.componentId]?.kind === "profile",
    );
  for (let local90 of local64)
    if (!Number.isFinite(local90.length) || local90.length <= 0)
      throw Error(
        "型材 " + (local90.partNumber || local90.id) + " 长度无效，无法导出",
      );
  let local65 = hardwareGeometry_v(doc, recipes_2, {
      ownerIds: local64.map((arg79) => arg79.id),
    }),
    local66 = local65.issues.filter(
      (arg80) =>
        !arg80.ownerEntityId ||
        local63.has(arg80.ownerEntityId) ||
        arg80.ownerEntityIds?.some((arg81) => local63.has(arg81)),
    ),
    local67 = new Map();
  for (let local91 of local66)
    for (let local92 of local91.ownerEntityIds || [local91.ownerEntityId])
      local92 &&
        (local67.has(local92) || local67.set(local92, []),
        local67.get(local92).push(local91.reason));
  let local68 = new Map(),
    fn19 = (arg82, arg83) => {
      !local63.has(arg82) ||
        !local63.has(arg83) ||
        (local68.has(arg82) || local68.set(arg82, new Set()),
        local68.get(arg82).add(arg83));
    };
  for (let local93 of doc.connections || []) {
    let local94 = [
      local93.srcEntityId,
      local93.dstEntityId,
      local93.hostEntityId,
      ...(local93.profileIds || []),
      ...(local93.connectorEntityIds || []),
      ...(local93.hardware || []).map((arg84) => arg84.entityId),
    ].filter(Boolean);
    for (let local95 of local94)
      for (let local96 of local94)
        local95 !== local96 && fn19(local95, local96);
  }
  for (let local97 of local62)
    if (local97.railMount) {
      for (let local98 of [
        local97.railMount.fixedHostId,
        local97.railMount.movingHostId,
      ])
        (fn19(local97.id, local98), fn19(local98, local97.id));
    }
  for (let local99 of local62)
    if (local99.boardFastenerMount) {
      for (let local100 of [
        local99.boardFastenerMount.boardId,
        local99.boardFastenerMount.referenceProfileId,
      ])
        (fn19(local99.id, local100), fn19(local100, local99.id));
    }
  let local69 = {
      profiles: [],
      accessories: [],
      boards: [],
    },
    local70 = local62.filter((arg85) => arg85.sourceAssemblyPart),
    fn20 = (arg86) => doc.definitions[arg86.componentId]?.meshData?.parts?.[0],
    local71 = panelGeometry_d(doc),
    local72 = new Map(local71.boards.map((arg87) => [arg87.id, arg87])),
    local73 = new Map(local71.boards.map((arg88) => [arg88.entityId, arg88])),
    local74 = new Map(
      local71.issues.map((arg89) => [arg89.entityId, arg89.reason]),
    ),
    fn21 = (arg90) =>
      local70.filter((arg91) => arg90(arg91, fn20(arg91))).length,
    local75 = new Map();
  for (let local101 of local70) {
    let local102 = fn20(local101),
      local103 = local101.sourceAssemblyPart,
      local104 = local102?.role || local103.role,
      local105 =
        local103.kind +
        ":" +
        local103.sourceEntityId +
        ":" +
        (local102?.connectorSeries || local102?.shelfSupportSeries || "");
    (local104 === "cube-body" ||
      local104 === "door-cube-body" ||
      local104 === "shelf-support-shelf-body") &&
      local75.set(
        local105 + ":" + local104,
        fn21(
          (arg92, arg93) =>
            arg92.sourceAssemblyPart.kind === local103.kind &&
            arg92.sourceAssemblyPart.sourceEntityId ===
              local103.sourceEntityId &&
            (arg93?.connectorSeries || arg93?.shelfSupportSeries || "") ===
              (local102?.connectorSeries ||
                local102?.shelfSupportSeries ||
                "") &&
            (arg93?.role || arg92.sourceAssemblyPart.role) === local104,
        ),
      );
  }
  let local76 = new Map(),
    local77 = new Map();
  for (let local106 of local62) {
    let local107 = doc.definitions[local106.componentId];
    (local107?.cornerBracketProductCode && geometryCore_g(local107),
      local107?.slotPlateSpec && geometryCore_w(local107));
    let local108 = fn10(local106, local107, doc),
      local109 = fn15(local106, local107),
      local110 = local107?.kind === "profile",
      local111 =
        local106.type === "panel" ||
        local106.type === "face" ||
        local107?.kind === "board",
      local112 = local110 ? "profiles" : local111 ? "boards" : "accessories";
    if (local107?.drawerHandleSpec) {
      let local147 = local107.drawerHandleSpec,
        local148 = local106.drawerHandleMount?.drawerId
          ? local63.get(local106.drawerHandleMount.drawerId)
          : null,
        local149 =
          (local106.drawerHandleMount?.drawerKind ||
            doc.definitions[local148?.componentId]?.drawerSpec?.kind) ===
          "aluminum-acrylic",
        local150 = local147.holeCount === 1 ? 1 : 2;
      (local69.accessories.push({
        key: fn7(["drawer-handle", local107.id]),
        entity: local106,
        code: local107.sku,
        name: local147.name,
        accessorySpec: local149
          ? local147.specLabel +
            " · 铝框抽屉配 M4×10 沉头螺丝×" +
            local150 +
            " + 20M4 T型螺母×" +
            local150
          : local147.specLabel,
        material: "304不锈钢",
        unit: "个",
        notes: [
          local149
            ? "配 2020 滑轨同款沉头内六角螺钉 M4×10（" +
              local150 +
              "枚）+ 20M4 T型螺母（" +
              local150 +
              "枚）"
            : local106.handleDrills?.length
              ? "抽面打孔 " +
                local106.handleDrills.length +
                " 处（Ø" +
                local106.handleDrills[0].diameter +
                " mm），含配套拉手螺丝"
              : "抽屉拉手",
        ],
        status: "",
        kind: "drawer-handle",
      }),
        local149 &&
          local69.accessories.push(
            {
              key: fn7(["drawer-rail-screw", 20, 10]),
              entity: local106,
              code: "—",
              name: "沉头内六角螺钉 M4×10",
              accessorySpec: "20系铝框拉手/滑轨通用沉头内六角螺钉",
              material: "碳钢/不锈钢",
              quantity: local150,
              unit: "枚",
              notes: ["铝型材抽屉拉手安装配套（与2020滑轨同款）"],
              status: "",
              kind: "drawer-rail-screw",
            },
            {
              key: fn7(["drawer-rail-t-nut", 20]),
              entity: local106,
              code: "—",
              name: "20M4 T型螺母",
              accessorySpec: "欧标2020型材 M4 T型螺母（与滑轨同款）",
              material: "碳钢镀镍",
              quantity: local150,
              unit: "枚",
              notes: ["铝型材抽屉拉手安装配套（与2020滑轨同款）"],
              status: "",
              kind: "drawer-rail-t-nut",
            },
          ));
      continue;
    }
    if (local107?.acrylicOverlaySpec) {
      let local151 = local107.acrylicOverlaySpec;
      (local69.accessories.push({
        key: fn7(["acrylic-overlay-screw", local151.screwSku]),
        entity: local106,
        code: local151.screwSku,
        name: local151.screwName,
        accessorySpec:
          "ISO 7380 半圆头内六角螺丝 · " +
          local151.thread +
          "×" +
          local151.screwLengthMm +
          " mm（" +
          local151.label +
          "亚克力平铺固定，板厚 " +
          local151.boardThicknessMm +
          " mm，通孔 Ø" +
          local151.holeDiameterMm +
          "）",
        material: "304不锈钢",
        unit: "颗",
        notes: ["亚克力平铺固定配套半圆头螺丝"],
        status: "",
        kind: "acrylic-overlay-screw",
      }),
        local69.accessories.push({
          key: fn7(["acrylic-overlay-nut", local151.nutSku]),
          entity: local106,
          code: local151.nutSku,
          name: local151.nutName,
          accessorySpec:
            local151.label +
            " T型螺母 · " +
            local151.thread +
            "（亚克力平铺固定）",
          material: "碳钢镀镍",
          unit: "颗",
          notes: ["亚克力平铺固定配套 T 型螺母"],
          status: "",
          kind: "acrylic-overlay-nut",
        }));
      continue;
    }
    if (local107?.shaftGuardSpec) {
      geometryCore_Aa(local107);
      let local152 = local107.shaftGuardSpec,
        local153 = local152.kind === "shaft",
        local154 = local106.scale?.some(
          (arg94) => Math.abs(Math.abs(arg94) - 1) > 0.000001,
        ),
        local155 = local153 && !local154 ? local152.lengthMm : null;
      if (local152.kind === "cross-clamp") {
        let [local161, local162] = local152.diameters,
          local163 =
            local161 === local162
              ? local161 + "×" + local162 + "同径光轴固定夹"
              : local161 + "×" + local162 + "异径光轴固定夹",
          local164 = local152.fastenerLengthMm
            ? "M" + local152.fastenerThread + "×" + local152.fastenerLengthMm
            : "M" + local152.fastenerThread,
          local165 = local152.bodyHeightMm ?? local152.bodySideMm,
          local166 =
            local152.series === "DFV"
              ? local163 +
                " · 外方 " +
                local152.bodySideMm +
                "×" +
                local165 +
                "×" +
                local152.bodyWidthMm +
                " mm · 孔距 " +
                local152.axisSpacingMm +
                " mm · 锁紧螺丝 " +
                local164
              : local107.sku +
                " · Ø" +
                local161 +
                " × Ø" +
                local162 +
                " mm · 90° · 孔距 " +
                local152.axisSpacingMm +
                " mm · 锁紧螺纹 " +
                local164;
        local69.accessories.push({
          key: fn7([local107.id, local108.key, !!local154]),
          entity: local106,
          code: local107.sku,
          name: local163,
          accessorySpec: local166,
          material: local108.label,
          unit: "套",
          notes: [
            local154 ? "模型已缩放，请重新放置并核对尺寸" : "从光轴端部穿入",
          ],
          status: "待实配",
          kind: "shaft-guard-cross-clamp",
        });
        continue;
      }
      if (local152.kind === "mount-screw" || local152.kind === "slot-nut") {
        let local167 = local152.kind === "mount-screw",
          local168 = local167 ? "shaft-guard-screw" : "shaft-guard-nut",
          local169 = local107.sku;
        if (local167 && local152.thread === 5) {
          let local170 = local106.shaftGuardMountSeries;
          if (!local170 && local106.groupId) {
            let local171 = doc.entities.filter(
              (arg95) =>
                arg95.groupId === local106.groupId &&
                Number.isInteger(arg95.shaftGuardMountSeries),
            );
            if (local171.length) {
              let local172 = 1 / 0;
              for (let local173 of local171) {
                let local174 =
                  (local173.position[0] - local106.position[0]) ** 2 +
                  (local173.position[1] - local106.position[1]) ** 2 +
                  (local173.position[2] - local106.position[2]) ** 2;
                local174 < local172 &&
                  ((local172 = local174),
                  (local170 = local173.shaftGuardMountSeries));
              }
            }
          }
          value2[local170] && (local169 = "M5×" + value2[local170]);
        }
        local69.accessories.push({
          key: fn7(
            local154 ? [local168, local169, "scaled"] : [local168, local169],
          ),
          entity: local106,
          code: local169,
          name: local167
            ? "内六角杯头螺丝 " + local169
            : local169 + " T 型螺母",
          accessorySpec: local169,
          ...(local167
            ? {}
            : {
                accessorySeries: String(local152.series).repeat(2),
                accessoryThread: "M" + local152.thread,
              }),
          material: "牌号待确认",
          unit: "颗",
          notes: [
            local154
              ? "模型已缩放，请重新放置并核对尺寸"
              : local167
                ? "按型材系列配套（20系 M5×14 / 30系 M5×16 / 40系 M5×18）"
                : "按实际槽型选购",
          ],
          status: "待实配",
          kind: local168,
        });
        continue;
      }
      let local156 = local153
          ? "Ø" +
            local152.diameter +
            " mm" +
            (local155 === null
              ? " · 下料长待核实"
              : " × " + fn2(local155) + " mm")
          : local107.sku + " · Ø" + local152.diameter + " mm",
        local157 = local153
          ? null
          : local152.version === 1
            ? geometryCore_wa[local152.diameter]
            : local152,
        local158 = local106.shaftGuardMountSeries,
        local159 = Number.isInteger(local158) ? value2[local158] : null,
        local160 = [
          local154
            ? "模型已缩放，请重新放置并核对尺寸"
            : local153
              ? "下料长度按轴座和轴端余量计算，实物确认后再切割"
              : "每座 2 颗 M" +
                local157.mountingThread +
                " 安装螺丝及 2 颗匹配槽螺母" +
                (local152.version === 2 ? "；轴座自带夹紧螺丝" : ""),
        ];
      if (
        (local69.accessories.push({
          key: fn7([local107.id, local108.key, !!local154]),
          entity: local106,
          code: local107.sku,
          name: local153
            ? "光轴"
            : local152.kind === "sk"
              ? "SK 立式光轴支撑座"
              : "SHF 光轴支撑座",
          accessorySpec: local156,
          material: local108.label,
          length: local155,
          unit: local153 ? "根" : "个",
          notes: local160,
          status: "待实配",
          kind: local153 ? "shaft-guard-rod" : "shaft-guard-support",
        }),
        local152.version === 1 &&
          local157?.mountingThread === 5 &&
          local159 &&
          !local154)
      ) {
        let local175 =
            "M5×" +
            (local159 + local157.baseDepth - geometryCore_wa[8].baseDepth),
          local176 = "" + local158 + local158 + " M5",
          local177 = "对应轴座 " + (local106.partNumber || local107.sku);
        local69.accessories.push(
          {
            key: fn7(["shaft-guard-screw", local175]),
            code: local175,
            name: "内六角杯头螺丝 " + local175,
            accessorySpec: local175,
            material: "牌号待确认",
            quantity: 2,
            unit: "颗",
            notes: [local177, "按安装耳厚度换算，收货后核对螺纹咬合与槽底余量"],
            status: "待实配",
            kind: "shaft-guard-screw",
          },
          {
            key: fn7(["shaft-guard-nut", local176]),
            code: local176,
            name: local176 + " T 型螺母",
            accessorySpec: local176,
            accessorySeries: "" + local158 + local158,
            accessoryThread: "M5",
            material: "牌号待确认",
            quantity: 2,
            unit: "颗",
            notes: [local177, "按实际槽型选购"],
            status: "待实配",
            kind: "shaft-guard-nut",
          },
        );
      }
      continue;
    }
    if (local106.sourceAssemblyPart) {
      let local178 = local106.sourceAssemblyPart,
        local179 = local107?.meshData?.parts?.[0],
        local180 = local179?.role || local178.role,
        local181 = doc.definitions[local178.sourceComponentId],
        local182 = local178.sourceSku || local181?.sku || "—",
        local183 = local179?.cutSize,
        local184 =
          Array.isArray(local183) &&
          local183.length >= 3 &&
          local183.every((arg96) => Number.isFinite(arg96) && arg96 > 0),
        local185 =
          local179?.connectorSeries ||
          local179?.shelfSupportSeries ||
          local181?.doorSpec?.series ||
          local182.match(/(?:2020|3030|4040)/)?.[0] ||
          (local184 &&
          local183[1] === local183[2] &&
          [20, 30, 40].includes(local183[1])
            ? String(local183[1]).repeat(2)
            : null);
      if (local179?.profileSourceId && local184) {
        let local190 = value3[local179.profileSourceId],
          local191 = local178.kind === "door",
          local192 = local191 ? local182 : local190?.sku || local182,
          local193 = local183[0],
          local194 = {
            ...local106,
            length: local193,
            lengthMm: local193,
            partNumber:
              local106.partNumber ||
              (local191
                ? "门框-" + local106.id.slice(0, 8)
                : "P-" + local106.id.slice(0, 6)),
          },
          local195 = local191
            ? local185 + " 四槽型材"
            : local183[1] +
              "x" +
              local183[2] +
              ", 4F, LP｜" +
              local183[1] +
              " × " +
              local183[2] +
              " mm 截面",
          local196 = local179.tappedEnds
            ? "每根：" + (local179.tappedEnds === 2 ? "两端" : "单端") + "攻丝"
            : "",
          local197 = local191
            ? "铝型材"
            : local108.label.replace("（分件/表面）", "");
        local69.profiles.push({
          key: fn7([
            "detached-profile",
            local192,
            local193,
            local197,
            local196,
            local179.profileSourceId,
          ]),
          entity: local194,
          code: local192,
          procurementCode: local190?.sku || null,
          procurementSpec: local190?.spec || null,
          procurementKnown: !!local190,
          length: local193,
          name: local191
            ? "门框铝型材｜" + fn3(local193) + " mm"
            : local183[1] +
              "x" +
              local183[2] +
              ", 4F, LP｜" +
              fn3(local183[1]) +
              " × " +
              fn3(local183[2]) +
              " × " +
              fn3(local193) +
              " mm",
          material: local197,
          stockName: local195,
          stockKey: fn7([local192, local197]),
          profileSourceId: local179.profileSourceId,
          machiningPlan: local196,
          notes: [
            local179.tapDepthStatus === "未核实"
              ? "攻丝有效深度及孔位待核实"
              : "按当前单件加工信息核对",
          ],
          status: local179.tapDepthStatus === "未核实" ? "待核实" : "",
          kind: local191 ? "door-profile" : "drawer-profile",
        });
        continue;
      }
      if (
        local184 &&
        ["acrylic", "marine-plywood"].includes(local179?.material)
      ) {
        let local198 = local73.get(local106.id),
          local199 = local74.get(local106.id),
          local200 =
            local198?.material ||
            materialAssets_BUILTIN_MATERIALS[local179.material]?.name ||
            (local179.material === "acrylic" ? "透明亚克力" : "海洋板"),
          local201 = local198
            ? [
                local198.bounds.width,
                local198.bounds.height,
                local198.thickness,
              ]
            : local183,
          local202 = local198
            ? fn5(local198.polygon) -
              (local198.holes || []).reduce(
                (arg97, arg98) => arg97 + fn5(arg98),
                0,
              )
            : local183[0] * local183[1] - 4 * (local179.cornerNotch || 0) ** 2;
        local69.boards.push({
          key: fn7([
            "detached-board",
            local182,
            local200,
            local201,
            local179.cornerNotch || 0,
          ]),
          entity: {
            ...local106,
            partNumber: local198?.partNumber || local106.partNumber,
          },
          code: local182,
          name:
            local198?.name ||
            local200 +
              " " +
              fn3(local201[2]) +
              "mm " +
              fn3(local201[0]) +
              "×" +
              fn3(local201[1]) +
              " · " +
              (local106.partNumber || local106.id.slice(0, 8)),
          material: local200,
          boardSizeMm: local201,
          areaMm2: local202,
          notes: [
            local199 ||
              (local179.cornerNotch
                ? "四角各避让 " +
                  fn3(local179.cornerNotch) +
                  " × " +
                  fn3(local179.cornerNotch) +
                  " mm，按当前板件轮廓下料"
                : "按当前板件尺寸列示；安装孔位另行核验"),
          ],
          status: local199 ? "待核实" : "",
          kind: local178.kind === "door" ? "door-panel" : "drawer-part",
        });
        continue;
      }
      if (local180 === "slide") {
        let local203 = local179.nominalLength,
          local204 = "KA4532-" + local203,
          local205 = local77.get(local204) || {
            entity: local106,
            quantity: 0,
            length: local203,
          };
        (local205.quantity++, local77.set(local204, local205));
        continue;
      }
      if (
        ["cube-body", "door-cube-body", "shelf-support-shelf-body"].includes(
          local180,
        )
      ) {
        let local206 = local180 === "shelf-support-shelf-body",
          local207 = local206
            ? "SHELF-SUPPORT-" + local185
            : "USER-CUBE-" + local185,
          local208 = local206
            ? "drawer-shelf-support-kit"
            : local178.kind === "door"
              ? "cube-connector-kit"
              : "drawer-threeway-kit",
          local209 = local206
            ? local185 + " 槽内层板托（含 M4 机米及 M5 自攻）"
            : local185 + " 三通立方连接件（含配套螺钉和盖帽）";
        local69.accessories.push({
          key: fn7(["detached-kit", local208, local207]),
          entity: local106,
          code: local207,
          name: local209,
          accessorySeries: local185,
          material: local206 ? "铝合金、钢" : "锌合金、钢、装饰盖",
          unit: "套",
          notes: ["按当前保留的主体逐套计数；配套零件不重复列项"],
          status: "参考",
          kind: local208,
        });
        continue;
      }
      if (
        [
          "cube-screw",
          "cube-cap",
          "door-cube-screw",
          "door-cube-cap",
          "shelf-support-m4-set-screw",
          "shelf-support-m5-self-tap",
        ].includes(local180)
      ) {
        let local210 = local180.startsWith("door-cube-")
            ? "door-cube-body"
            : local180.startsWith("cube-")
              ? "cube-body"
              : "shelf-support-shelf-body",
          local211 =
            local178.kind +
            ":" +
            local178.sourceEntityId +
            ":" +
            (local179.connectorSeries || local179.shelfSupportSeries || "") +
            ":" +
            local210,
          local212 =
            (local75.get(local211) || 0) *
            (local210 === "shelf-support-shelf-body"
              ? 1
              : local210 === "door-cube-body"
                ? 2
                : 3),
          local213 = local76.get(local211 + ":" + local180) || 0;
        if (
          (local76.set(local211 + ":" + local180, local213 + 1),
          local213 < local212)
        )
          continue;
      }
      let local186 = {
          "rail-screw": [
            "沉头内六角螺钉",
            "M4×" + (local179?.lengthMm || "规格未提供"),
            "drawer-rail-screw",
          ],
          "rail-t-nut": [
            "T型螺母",
            (local179?.series || "系列未提供") +
              "M" +
              (String(local179?.thread || "").replace(/^M/i, "") ||
                "螺纹未提供"),
            "drawer-rail-t-nut",
          ],
          "cube-screw": ["三通配套螺钉", "规格未提供", "detached-part"],
          "cube-cap": ["三通装饰盖", "规格未提供", "detached-part"],
          "door-cube-screw": ["三通配套螺钉", "规格未提供", "detached-part"],
          "door-cube-cap": ["三通装饰盖", "规格未提供", "detached-part"],
          "shelf-support-m4-set-screw": ["层板托机米", "M4", "detached-part"],
          "shelf-support-m5-self-tap": [
            "层板托自攻螺钉",
            "M5",
            "detached-part",
          ],
        }[local180],
        local187 = local180 === "rail-screw" || local180 === "rail-t-nut",
        local188 =
          local179?.series ||
          local181?.drawerSpec?.mountProfileSize ||
          local70
            .map((arg99) => ({
              other: arg99,
              part: fn20(arg99),
            }))
            .find(
              (arg100) =>
                arg100.other.sourceAssemblyPart.sourceEntityId ===
                  local178.sourceEntityId &&
                arg100.part?.role === "rail-t-nut" &&
                arg100.part.drawerStage === local179?.drawerStage,
            )?.part.series,
        local189 =
          local180 === "rail-screw"
            ? "M4-CSK-" +
              local179.drawerStage +
              "-" +
              (local188 || "系列未提供") +
              "-" +
              (local179.lengthMm || "长度未提供")
            : local180 === "rail-t-nut"
              ? "T-NUT-M4-" +
                local179.drawerStage +
                "-" +
                (local188 || "系列未提供")
              : local186?.[1] || local182;
      local69.accessories.push({
        key: fn7(["detached-accessory", local180, local189]),
        entity: local106,
        code: local189,
        name: local186
          ? local187
            ? local186[0] + " " + local186[1]
            : local186[0] + "｜" + local186[1]
          : "拆分配件（用途待核实）",
        material: local187
          ? "镀锌钢"
          : local179?.material === "steel"
            ? "钢"
            : "材质待核实",
        unit: local187 ? "枚" : "个",
        accessorySeries:
          local180 === "rail-t-nut" && local188
            ? String(local188).repeat(2)
            : null,
        accessoryThread: local180 === "rail-t-nut" ? local179.thread : null,
        notes: [
          local186
            ? "当前保留的单件，未包含在整套配件计数中"
            : "缺少可识别的原装配元数据，保留实物计数并待人工核对",
        ],
        status: local187 ? "参考" : local186 ? "" : "待核实",
        kind: local186?.[2] || "detached-part",
      });
      continue;
    }
    if (local107?.doorSpec) {
      for (let local214 of local107.doorBom.panels) {
        let local215 = local107.meshData.parts.findIndex(
            (arg101) =>
              arg101.role === "infill" && arg101.material === "acrylic",
          ),
          local216 =
            local215 < 0
              ? local106
              : {
                  id: local106.id + ":door:" + (local215 + 1),
                  parentId: local106.id,
                  partIndex: local215,
                  role: "infill",
                  size: local214.size,
                },
          local217 = local72.get(local216.id);
        local217 && (local216.partNumber = local217.partNumber);
        let local218 = local106.woodDoorHinges,
          local219 =
            {
              full: "直弯（全盖）",
              half: "中弯（半盖）",
              inset: "大弯（内嵌+转接片）",
            }[local218?.bend] || local218?.bend;
        (local214.material === "金属网"
          ? local69.accessories
          : local69.boards
        ).push({
          key: fn7([
            "door-panel",
            local107.id,
            local214.name,
            local214.size,
            local218?.bend || "",
            local218?.count || 0,
          ]),
          entity: local216,
          code: local107.sku,
          name:
            local217?.name ||
            local214.name + "｜" + local214.size.map(fn3).join(" × ") + " mm",
          material: local217?.material || local214.material,
          quantity: local214.quantity,
          boardSizeMm: local217
            ? [
                local217.bounds.width,
                local217.bounds.height,
                local217.thickness,
              ]
            : local214.size,
          areaMm2: local217
            ? fn5(local217.polygon) -
              (local217.holes || []).reduce(
                (arg102, arg103) => arg102 + fn5(arg103),
                0,
              )
            : local214.size[0] * local214.size[1] -
              (local214.cornerNotchMm || 0) ** 2 * 4,
          notes: [
            local214.cornerNotchMm
              ? "四角各避让 " +
                fn3(local214.cornerNotchMm) +
                " × " +
                fn3(local214.cornerNotchMm) +
                " mm，按填芯真实轮廓下料"
              : local218
                ? "配 20型材不锈钢" +
                  local219 +
                  "铰链 " +
                  local218.count +
                  " 套；背面开 Ø35×11.5 mm 铰杯孔（孔心距边 22.5 mm），孔位见板件 CAD 图纸"
                : "名义下料尺寸；合页与安装孔位待核实",
          ],
          status:
            Array.isArray(local214.size) &&
            local214.size.length >= 3 &&
            local214.size.every(
              (arg104) => Number.isFinite(arg104) && arg104 > 0,
            ) &&
            local214.material
              ? ""
              : "待核实",
          kind: local214.material === "金属网" ? "door-mesh" : "door-panel",
          group: local106.name || "",
        });
      }
      for (let [local220, local221] of local107.meshData.parts.entries())
        if (["left", "right", "bottom", "top"].includes(local221.role)) {
          let local222 =
              doc.entities
                .filter(
                  (arg105) => doc.definitions[arg105.componentId]?.doorSpec,
                )
                .findIndex((arg106) => arg106.id === local106.id) + 1,
            local223 = local221.role,
            local224 = {
              id: local106.id + ":door:" + (local220 + 1),
              parentId: local106.id,
              partIndex: local220,
              partNumber:
                "门" +
                String(local222).padStart(2, "0") +
                "-" +
                ({
                  left: "左立边",
                  right: "右立边",
                  bottom: "下横边",
                  top: "上横边",
                }[local223] || local223),
              length: local221.cutSize[0],
              lengthMm: local221.cutSize[0],
              profileSourceId: local221.profileSourceId,
              role: local223,
              referenceOnly: !!local221.referenceOnly,
            },
            local225 = local107.doorBom.profiles.find(
              (arg107) =>
                arg107.length === local224.lengthMm &&
                !!arg107.tappedEnds == !!local221.tappedEnds &&
                (local107.doorSpec.joinery !== "three-way" ||
                  (local223 === "left" || local223 === "right") ===
                    arg107.name.includes("立边")),
            );
          if (!local225) throw Error("门框型材与清单工艺不一致");
          let local226 = value3[local221.profileSourceId],
            local227 =
              local226?.series === local107.doorSpec.series &&
              local221.cutSize?.[1] === Number(local226.series.slice(0, 2)) &&
              local221.cutSize?.[2] === Number(local226.series.slice(0, 2));
          local69.profiles.push({
            key: fn7([
              "door-profile",
              local107.id,
              local225.name,
              local225.length,
              local221.tappedEnds,
              local221.counterboreFace || "",
            ]),
            entity: local224,
            code: local107.sku,
            procurementCode: local227 ? local226.sku : null,
            name:
              local225.name +
              "｜" +
              fn3(local225.length) +
              " mm" +
              (local221.counterboreFace
                ? "（" + (local223 === "left" ? "左" : "右") + "外侧）"
                : ""),
            material: "铝型材",
            stockName: local107.doorSpec.series + " 四槽型材",
            stockKey: fn7([local107.sku, "aluminum-natural"]),
            profileSourceId: local221.profileSourceId,
            procurementKnown: local227,
            procurementSpec: local227 ? local226.spec : null,
            length: local225.length,
            machiningPlan: local221.tappedEnds
              ? "每根：两端攻丝"
              : "每根：通孔 " +
                local221.drillStations.length +
                " 孔、沉孔 " +
                local221.drillStations.length +
                " 孔；孔位见加工图",
            notes: [
              local221.tappedEnds
                ? "每根两端中心孔攻丝，深 " + local221.tapDepthMm + " mm"
                : "距门体底部 " +
                  local221.drillStations.map(fn3).join("、") +
                  " mm，从" +
                  (local223 === "left" ? "左" : "右") +
                  "外侧单面加工 Ø" +
                  fn3(local221.drillDiameterMm) +
                  " mm 通孔、Ø" +
                  fn3(local221.counterboreDiameterMm) +
                  " mm 柱形沉头孔深 " +
                  fn3(local221.counterboreDepthMm) +
                  " mm",
            ],
            status: "参考",
            kind: "door-profile",
            group: local106.name || "",
          });
        }
      for (let local228 of local107.doorBom.hardware || [])
        local69.accessories.push(
          local228.series
            ? {
                key: fn7(["door-threeway", local107.id, local228.series]),
                entity: local106,
                code: "USER-CUBE-" + local228.series,
                name: local228.name,
                accessorySeries: local228.series,
                material: "锌合金、钢、装饰盖",
                quantity: local228.quantity,
                unit: "套",
                notes: [
                  "四角各 1 套；每套含主体 1、螺钉 3、盖帽 3；门框每角仅安装两方向",
                ],
                status: "参考",
                kind: "cube-connector-kit",
                group: local106.name || "",
              }
            : {
                key: fn7([
                  "door-screw",
                  local107.id,
                  local228.standard,
                  local228.thread,
                  local228.lengthMm,
                ]),
                entity: local106,
                code: "DIN912-" + local228.thread + "-" + local228.lengthMm,
                name: local228.name + "｜" + local228.lengthMm + " mm",
                material: "钢",
                quantity: local228.quantity,
                unit: "颗",
                notes: ["四角各 1 颗；长度按穿过立边厚度加 10 mm 计"],
                status: "参考",
                kind: "door-screw",
                group: local106.name || "",
              },
        );
      continue;
    }
    if (local107?.railAccessorySpec) {
      let local229 = local107.railAccessorySpec,
        local230 = geometryCore_U(doc, local106),
        local231 = [
          local230.installed
            ? "已绑定固定纵梁与移动件；安装孔和紧固件需按实物核验"
            : "宿主绑定待修复：" + local230.reason,
        ],
        local232 = local106.railMount?.fixedHostId
          ? local63.get(local106.railMount.fixedHostId)
          : null,
        local233 = String(
          doc.definitions[local232?.componentId]?.abstractId || "",
        ).match(/^PROF(20|30|40)-/),
        local234 = local233 ? Number(local233[1]) : local229.series,
        local235 =
          {
            20: 10,
            30: 10,
            40: 12,
          }[local234] || 10;
      local69.accessories.push({
        key: fn7(["rail-accessory", local229.length, local229.side]),
        entity: local106,
        code: local107.sku,
        name:
          "Hettich KA4532 Silent System 侧装三节轨｜" + local229.length + " mm",
        material: "镀锌钢",
        quantity: 1,
        unit: "支",
        notes: local231,
        status: local230.installed ? "参考" : "待核实",
        kind: "drawer-slide",
        group: local106.name || "",
      });
      for (let local236 of local229.hardware) {
        let local237 =
            local236.stage === "cabinet" ? local234 : local236.profileSize,
          local238 =
            local236.role === "rail-screw"
              ? "沉头内六角螺钉 M4×" +
                (local236.stage === "cabinet" ? local235 : 10)
              : local237 + "M4 T型螺母";
        local69.accessories.push({
          key: fn7([
            "rail-accessory-hardware",
            local229.length,
            local237,
            local229.side,
            local236.stage,
            local236.role,
            local238,
          ]),
          entity: local106,
          code:
            local236.role === "rail-screw"
              ? "M4-CSK-" +
                local236.stage +
                "-" +
                local237 +
                "-" +
                (local236.stage === "cabinet" ? local235 : 10)
              : "T-NUT-M4-" + local236.stage + "-" + local237,
          name: local238,
          material: "钢",
          quantity: local236.quantity,
          unit: local236.unit,
          accessorySeries:
            local236.role === "rail-t-nut"
              ? {
                  20: "2020",
                  30: "3030",
                  40: "4040",
                }[local237]
              : null,
          accessoryThread: local236.role === "rail-t-nut" ? "M4" : null,
          notes: [
            (local236.stage === "cabinet" ? "固定端" : "移动端") +
              " " +
              local237 +
              " 系列，孔位按轨道部件记录；规格待实物确认",
          ],
          status: "参考",
          kind: local236.role,
          group: local106.name || "",
        });
      }
      continue;
    }
    if (local107?.drawerSpec) {
      geometryCore_L(local107);
      let local239 =
          "抽屉" +
          String(
            (doc.entities || [])
              .filter(
                (arg108) => doc.definitions[arg108.componentId]?.drawerSpec,
              )
              .findIndex((arg109) => arg109.id === local106.id) + 1,
          ).padStart(2, "0"),
        local240 = {
          cover: "抽面",
          side: "侧板",
          front: "前板",
          back: "后板",
          bottom: "底板",
          "reference-profile": "20×20 参考型材",
        },
        local241 = {
          "marine-plywood": "海洋板",
          acrylic: "透明亚克力",
          aluminum: "铝型材",
        };
      if (
        local107.drawerSpec.productionRecipe ||
        local107.meshData.parts.some((arg110) => arg110.productionBoard)
      )
        for (let local244 of geometryCore_I(local107, local106)) {
          let local245 = [...fn6(local244.polygon), local244.thickness],
            local246 = local72.get(local244.id),
            local247 = {
              id: local244.id,
              parentId: local106.id,
              partIndex: local244.sourcePartIndex,
              partNumber: local246?.partNumber || local244.id,
              role: local244.role,
            };
          local69.boards.push({
            key: fn7(["drawer-production-board", local107.id, local244.role]),
            entity: local247,
            code: local107.sku,
            name:
              local246?.name ||
              local244.name + "｜" + local245.map(fn3).join(" × ") + " mm",
            material: local246?.material || "海洋板",
            quantity: 1,
            boardSizeMm: local246
              ? [
                  local246.bounds.width,
                  local246.bounds.height,
                  local246.thickness,
                ]
              : local245,
            areaMm2: local246
              ? fn5(local246.polygon) -
                (local246.holes || []).reduce(
                  (arg111, arg112) => arg111 + fn5(arg112),
                  0,
                )
              : fn5(local244.polygon) -
                (local244.holes || []).reduce(
                  (arg113, arg114) => arg113 + fn5(arg114),
                  0,
                ),
            notes: ["插件核对名义完成轮廓；刀具补偿与清角由 CAM 确认"],
            status: "已核对轮廓",
            kind: "drawer-part",
            group: local106.name || "",
          });
        }
      else
        for (let local248 of local107.drawerBom.panels) {
          let local249 =
              Array.isArray(local248.size) &&
              local248.size.length >= 2 &&
              local248.size.every(
                (arg115) => Number.isFinite(arg115) && arg115 > 0,
              ),
            local250 = local248.size?.map(fn3).join(" × ") || "尺寸待确认",
            local251 =
              !!local248.referenceOnly ||
              local107.manufacturing === "reference-only" ||
              (local107.drawerSpec.version === 4 &&
                local107.drawerSpec.kind === "wood"),
            local252 = ["acrylic", "marine-plywood"].includes(local248.material)
              ? local107.meshData.parts
                  .map((arg116, arg117) => ({
                    part: arg116,
                    index: arg117,
                  }))
                  .filter(
                    ({ part: arg118 }) =>
                      arg118.material === local248.material &&
                      arg118.role === local248.role &&
                      JSON.stringify(arg118.cutSize) ===
                        JSON.stringify(local248.size),
                  )
              : [null];
          for (let local253 of local252) {
            let local254 = local253
                ? {
                    id: local106.id + ":drawer:" + (local253.index + 1),
                    parentId: local106.id,
                    partIndex: local253.index,
                    role: local248.role,
                    size: local248.size,
                  }
                : local106,
              local255 = local72.get(local254.id);
            (local255 && (local254.partNumber = local255.partNumber),
              local69.boards.push({
                key: fn7([
                  "drawer-part",
                  local107.id,
                  local248.role,
                  local248.material,
                  local248.size,
                  ...(local248.material === "acrylic" &&
                  local255?.materialId &&
                  local255.materialId !== "acrylic"
                    ? [local255.materialId]
                    : []),
                ]),
                entity: local254,
                code: local107.sku,
                name:
                  local255?.name ||
                  (local240[local248.role] || local248.role) +
                    "｜" +
                    local250 +
                    " mm",
                material:
                  local255?.material ||
                  local241[local248.material] ||
                  local248.material,
                quantity: local253 ? 1 : local248.quantity,
                boardSizeMm: local255
                  ? [
                      local255.bounds.width,
                      local255.bounds.height,
                      local255.thickness,
                    ]
                  : local248.size,
                areaMm2: local255
                  ? fn5(local255.polygon) -
                    (local255.holes || []).reduce(
                      (arg119, arg120) => arg119 + fn5(arg120),
                      0,
                    )
                  : local248.size
                    ? local248.size[0] * local248.size[1] -
                      4 * (local248.cornerNotch || 0) ** 2
                    : null,
                notes: [
                  local251
                    ? local249
                      ? "按模型尺寸列示；加工孔位与装配工法待确认"
                      : "参考模板，尺寸与工法待确认"
                    : local107.drawerSpec.joinery === "tenon"
                      ? "海洋板配对榫卯，孔榫加工待工厂确认"
                      : "海洋板三合一连接示意，孔位待确认",
                  ...(local248.cornerNotch
                    ? [
                        "四角各让 " +
                          fn2(local248.cornerNotch) +
                          " × " +
                          fn2(local248.cornerNotch) +
                          " mm，四边搭接下框 " +
                          fn2(local248.supportOverlap) +
                          " mm",
                      ]
                    : []),
                  ...(local248.insetGap
                    ? [
                        "净口内嵌，四边各留 " +
                          fn2(local248.insetGap) +
                          " mm 缝；由槽内层板托承托，顶面与下框齐平",
                      ]
                    : []),
                ],
                status: local249 ? "" : "待核实",
                kind: "drawer-part",
                group: local106.name || "",
              }));
          }
        }
      if (local107.drawerSpec.version >= 2)
        for (let local256 of createDrawerReferenceProfiles(
          local107,
          local106,
          doc,
        )) {
          let local257 = local256.lengthMm,
            local258 =
              local256.tappedEnds === 2
                ? "两端"
                : local256.tappedEnds === 1
                  ? "单端"
                  : "无端攻丝",
            local259 = value3[local256.profileSourceId],
            local260 = local256.sectionDims || [20, 20],
            local261 =
              (local259?.series === "2020" ||
                local256.profileSourceId === "public-profile-2020-v1") &&
              local260[0] === 20 &&
              local260[1] === 20;
          local69.profiles.push({
            key: fn7([
              "drawer-profile",
              local256.code,
              local256.materialId,
              local257,
              local256.tappedEnds,
              local256.tapThread,
            ]),
            entity: local256,
            code: local256.code,
            name:
              (local256.sectionLabel || "20x20, 4F, LP") +
              "｜" +
              fn3(local260[0]) +
              " × " +
              fn3(local260[1]) +
              " × " +
              fn3(local257) +
              " mm",
            material: local256.material,
            stockName: local256.stockName,
            stockKey: fn7([local256.code, local256.materialId]),
            profileSourceId: local256.profileSourceId,
            procurementCode: (local261 && local259?.sku) || null,
            procurementSpec: local261 ? "20 × 20 mm 四槽型材" : null,
            procurementKnown: local261,
            length: local257,
            machiningPlan:
              local256.tappedEnds > 0 ? "每根：" + local258 + "攻丝" : "",
            notes: local256.tappedEnds > 0 ? [local258 + "攻丝"] : [],
            status: "待核实",
            kind: "drawer-profile",
            group: local106.name || "",
          });
        }
      else
        for (let local262 of local107.drawerBom.other) {
          let local263 = local262.size?.map(fn3).join(" × ") || "尺寸待确认";
          local69.accessories.push({
            key: fn7([
              "drawer-part",
              local107.id,
              local262.role,
              local262.material,
              local262.size,
            ]),
            entity: local106,
            code: local107.sku,
            name:
              (local240[local262.role] || local262.role) +
              "｜" +
              local263 +
              " mm",
            material: local241[local262.material] || local262.material,
            quantity: local262.quantity,
            notes: ["参考模板，尺寸与工法待确认"],
            status: "待核实",
            kind: "drawer-part",
            group: local106.name || "",
          });
        }
      let local242 =
          local107.drawerSpec.kind === "aluminum-acrylic" &&
          local107.drawerSpec.version >= 4
            ? geometryCore_Qb(doc, local106)
            : null,
        local243 = local107.drawerBom.hardware.filter(
          (arg121) => arg121.role === "rail-screw" && arg121.quantity < 8,
        );
      for (let local264 of local107.drawerBom.hardware) {
        let local265 = local264.nominalLength
            ? "drawer-slide-pair"
            : local264.role === "rail-screw"
              ? "drawer-rail-screw"
              : local264.role === "rail-t-nut"
                ? "drawer-rail-t-nut"
                : local264.role === "front-mount"
                  ? "drawer-front-mount"
                  : local264.name.includes("三通立方连接件")
                    ? "drawer-threeway-kit"
                    : local264.name.includes("槽内层板托")
                      ? "drawer-shelf-support-kit"
                      : local264.name.includes("连接支架")
                        ? "drawer-rail-adapter"
                        : "drawer-cam",
          local266 =
            local265 === "drawer-rail-t-nut"
              ? {
                  20: "2020",
                  30: "3030",
                  40: "4040",
                }[local264.profileSize]
              : local265 === "drawer-threeway-kit"
                ? fn8(
                    local107.meshData.parts,
                    (arg122) => arg122.role === "cube-body",
                    "connectorSeries",
                  )
                : local265 === "drawer-shelf-support-kit"
                  ? fn8(
                      local107.meshData.parts,
                      (arg123) => !!arg123.shelfSupportSeries,
                      "shelfSupportSeries",
                    )
                  : null,
          local267 =
            local265 === "drawer-rail-t-nut"
              ? fn8(
                  local107.meshData.parts,
                  (arg124) =>
                    arg124.role === "rail-t-nut" &&
                    arg124.drawerStage === local264.stage &&
                    arg124.series === local264.profileSize,
                  "thread",
                )
              : null,
          local268 =
            local265 === "drawer-slide-pair"
              ? "KA4532-" + local264.nominalLength
              : local265 === "drawer-rail-screw"
                ? "M4-CSK-" +
                  local264.stage +
                  "-" +
                  local264.profileSize +
                  "-" +
                  (local264.name.match(/×(\d+)/)?.[1] || "")
                : local265 === "drawer-rail-t-nut"
                  ? "T-NUT-M4-" + local264.stage + "-" + local264.profileSize
                  : local265 === "drawer-front-mount"
                    ? "DRAWER-FRONT-MOUNT"
                    : local265 === "drawer-threeway-kit"
                      ? "USER-CUBE-2020"
                      : local265 === "drawer-shelf-support-kit"
                        ? "SHELF-SUPPORT-2020"
                        : local265 === "drawer-rail-adapter"
                          ? "DRAWER-RAIL-ADAPTER"
                          : "DRAWER-CAM",
          local269 = [
            local264.nominalLength
              ? "左右各一支，合计一副；轨道截面与孔位为示意"
              : local265 === "drawer-front-mount"
                ? "每套跨接钢板 1、两端 M4 槽固定件各 1；板厚、孔位及悬臂承载须按实物确认"
                : local265 === "drawer-threeway-kit"
                  ? "每个抽屉 " +
                    local264.quantity +
                    " 套，含 " +
                    local264.quantity * 3 +
                    " 枚螺钉、" +
                    local264.quantity * 3 +
                    " 个装饰盖；清单合并数量按抽屉数累计"
                  : local265 === "drawer-shelf-support-kit"
                    ? "每套含支撑体 1、M4 机米 1、M5 自攻 1；正装托住 12 mm 底板"
                    : local265 === "drawer-rail-screw" ||
                        local265 === "drawer-rail-t-nut"
                      ? (local264.stage === "cabinet"
                          ? "柜侧外轨"
                          : "抽屉内轨") +
                        "固定，" +
                        local264.profileSize +
                        " 系列，孔位按轨道部件记录；规格待实物确认"
                      : "规格与孔位待确认",
          ];
        (local265 === "drawer-slide-pair" &&
          local243.length &&
          local269.push(
            local243
              .map(
                (arg125) =>
                  (arg125.stage === "cabinet" ? "外轨" : "活动轨") +
                  "展示固定孔位共 " +
                  arg125.quantity +
                  " 个，低于每副至少 8 个的要求；完全固定待核实",
              )
              .join("；"),
          ),
          local265 === "drawer-rail-screw" &&
            local264.quantity < 8 &&
            local269.push(
              "该规格" +
                (local264.stage === "cabinet" ? "外轨" : "活动轨") +
                "展示固定孔位共 " +
                local264.quantity +
                " 个，低于每副至少 8 个的要求；完全固定待核实",
            ),
          local242 &&
            (local265 === "drawer-slide-pair" ||
              local264.stage === "cabinet") &&
            local269.push(
              local242.installed
                ? "已绑定真实侧梁，但轨道和五金实物配合待核实"
                : "未绑定有效真实侧梁，外轨五金仅为参考，尚未落实安装：" +
                    local242.reason,
            ));
        let local270 =
            local265 === "drawer-threeway-kit"
              ? local107.meshData.parts
                  .map((arg126, arg127) => ({
                    part: arg126,
                    index: arg127,
                  }))
                  .filter(({ part: arg128 }) => arg128.role === "cube-body")
              : [],
          local271 =
            local270.length === local264.quantity
              ? local270.map(({ index: arg129 }, arg130) => {
                  let local272 = Array.from(
                    {
                      length: 7,
                    },
                    (arg131, arg132) => arg129 + arg132,
                  );
                  if (
                    local272
                      .map((arg133) => local107.meshData.parts[arg133]?.role)
                      .join(",") !==
                    "cube-body,cube-screw,cube-screw,cube-screw,cube-cap,cube-cap,cube-cap"
                  )
                    throw Error("抽屉三通套件网格不完整");
                  return {
                    id: local106.id + ":cube:" + (arg130 + 1),
                    parentId: local106.id,
                    partIndex: arg129,
                    partIndices: local272,
                    partNumber: "三通" + String(arg130 + 1).padStart(2, "0"),
                    role: "cube-kit",
                  };
                })
              : null;
        for (let local273 of local271 || [local106])
          local69.accessories.push({
            key: fn7([
              "drawer-hardware",
              local107.id,
              local265,
              local268,
              local264.name,
              local264.nominalLength,
              ...(local242 ? [local242.installed, local242.reason] : []),
            ]),
            entity: local273,
            code: local268,
            name: local264.nominalLength
              ? local264.name + "｜" + local264.nominalLength + " mm"
              : local264.name,
            accessorySeries: local266,
            accessoryThread: local267,
            material:
              local265 === "drawer-threeway-kit"
                ? "锌合金、钢、装饰盖"
                : local265 === "drawer-shelf-support-kit"
                  ? "铝合金、钢"
                  : "镀锌钢",
            quantity: local271 ? 1 : local264.quantity,
            unit: local264.unit,
            notes: local269,
            status: local264.status || "",
            kind: local265,
            group: local106.name || "",
          });
      }
      continue;
    }
    let local113 = local65.byOwner.get(local106.id) || [],
      local114 = [...(local67.get(local106.id) || [])];
    local106.type === "face" &&
      (!Number.isFinite(local106.depth) || Math.abs(local106.depth) < 1e-8) &&
      local114.push("零厚度面不是已确认板件，请核实厚度");
    let local115 = local113.map((arg134) => fn14(arg134, local106)),
      local116 = local113
        .map((arg135) => fn13(arg135, local106))
        .sort((arg136, arg137) => fn7(arg136).localeCompare(fn7(arg137))),
      local117 = local109.size?.map(fn3).join(" × ") || "尺寸未提供",
      local118 = fn4(local107?.name || local106.name || "自建件"),
      local119 = local110 ? local106.length : null,
      local120 = local107?.slotStripSpec,
      local121 = {
        "2028B": "欧标2020角码套装",
        "3030A": "欧标3030角码套装",
        "4040A": "欧标4040角码套装",
      }[local107?.cornerBracketProductCode],
      local122 = local107?.cornerBracketProductCode
        ? "配 " +
          local107.cornerBracketSpec.screw +
          "×2 + " +
          local107.cornerBracketSpec.tNut +
          "×2 + " +
          local107.cornerBracketSpec.washer +
          "×2"
        : null,
      local123 = local107?.angleBracketSpec,
      local124 = local123
        ? "欧标" +
          local123.profileSeries +
          " " +
          local123.angleDeg +
          "°角度角码套装"
        : null,
      local125 = local123
        ? "配 " +
          local123.screw +
          "×2 + " +
          local123.tNut +
          "×2 + " +
          local123.washer +
          "×2"
        : null,
      local126 = local107?.slotPlateSpec,
      local127 = local126
        ? "欧标" +
          local126.series +
          local126.series +
          " " +
          (local126.kind === "slot-angle"
            ? "内置角槽"
            : "外置" +
              (local126.shape === "+" ? "十字" : local126.shape) +
              "连接板")
        : null,
      local128 = local107?.aluminumHingeSpec,
      local129 = local107?.aircraftLatchSpec,
      local130 = local107?.woodCupHingeSpec,
      local131 = local107?.localFloorSpec,
      local132 =
        local131 &&
        doc.connections?.find(
          (arg138) =>
            arg138.kind === "floor-mount" &&
            arg138.connectorEntityIds?.includes(local106.id),
        ),
      local133 =
        local131?.mount === "plate"
          ? "平板安装定位；孔距/螺钉未确认，不生成攻丝；每放置 1 个按 1 件计数"
          : local131
            ? local131.thread +
              " 丝杆原图露出 " +
              local131.exposedStemMm +
              " mm" +
              (local132
                ? "；实际旋入 " +
                  local132.specification.engagementMm +
                  " mm；型材单端攻丝 60 mm"
                : "；未安装") +
              "；每放置 1 个按 1 件计数"
            : null,
      local134 = local120
        ? local120.code + " 承板卡槽条｜" + fn3(local120.lengthMm) + " mm"
        : local121
          ? local121 + "（" + local107.cornerBracketProductCode + "）"
          : local124
            ? local124 + "（" + local123.code + "）"
            : local127 ||
              (local112 === "accessories"
                ? local118
                : local110
                  ? local118 +
                    "｜" +
                    local107.bounds.size.slice(0, 2).map(fn3).join(" × ") +
                    " × " +
                    fn3(local119) +
                    " mm"
                  : local111
                    ? local118 +
                      "｜" +
                      local117 +
                      " mm" +
                      (local106.type === "face" ? "（轮廓外包）" : "")
                    : local118),
      local135 =
        local131?.type === "foot"
          ? "D" +
            local131.diameterMm +
            " · M8×" +
            local131.nominalStemMm +
            " 脚杯"
          : local131?.type === "heavy-caster"
            ? "40S 福马轮 · M8"
            : local131?.type === "caster"
              ? "1 寸脚轮 · " +
                local131.thread +
                " · " +
                (local131.brake ? "有刹" : "无刹")
              : null,
      local136 =
        local107?.boardFastenerSeries ||
        local107?.sliderSeries ||
        local107?.shelfSupportSeries,
      local137 = local107?.endCapSpec
        ? "欧标" +
          local107.endCapSpec.series +
          "型材通用（" +
          local107.endCapSpec.series.slice(0, 2) +
          "通用）" +
          (local107.endCapSpec.fastener
            ? " · 配 " + local107.endCapSpec.fastener + " 螺丝"
            : " · 免攻丝")
        : null,
      local138 =
        local112 === "accessories"
          ? local120
            ? local107.sku +
              " · " +
              fn3(local120.lengthMm) +
              " mm · " +
              local120.family +
              " 槽承板"
            : local121
              ? local121 +
                "（" +
                local107.cornerBracketSpec.profileSeries.slice(0, 2) +
                "通用） · " +
                local122
              : local123
                ? local124 +
                  " · 宽" +
                  local123.widthMm +
                  "×臂" +
                  local123.armMm +
                  "×厚" +
                  local123.thicknessMm +
                  " mm · " +
                  local125
                : local128
                  ? local128.forWoodDoor
                    ? local128.standard +
                      " · " +
                      local128.widthMm +
                      "×" +
                      local128.heightMm +
                      "×" +
                      local128.thicknessMm +
                      " mm · 柜侧配 " +
                      local128.tNut +
                      "×2 + " +
                      local128.screw +
                      "×2"
                    : local128.standard +
                      " · " +
                      local128.widthMm +
                      "×" +
                      local128.heightMm +
                      "×" +
                      local128.thicknessMm +
                      " mm · 配 " +
                      local128.tNut +
                      "×4 + " +
                      local128.screw +
                      "×4"
                  : local129
                    ? local129.standard +
                      " · 43×43×4 mm · 配 " +
                      local129.tNut +
                      "×4 + " +
                      local129.screw +
                      "×4"
                    : local130
                      ? local130.spec + " · 铰杯Ø35×11.5mm · 孔心距边22.5mm"
                      : local126
                        ? local127 +
                          " · " +
                          (local126.kind === "slot-angle"
                            ? local126.legs
                            : local126.size
                          )
                            .map(fn3)
                            .join(" × ") +
                          " mm · " +
                          local126.screw +
                          (local126.nut ? " · " + local126.nut : "")
                        : local137 || local135 || local136
                          ? local137 ||
                            local135 ||
                            "欧标" + local136 + "型材通用"
                          : local107?.sku && local107.sku !== "—"
                            ? "型号 " + local107.sku
                            : "规格待核实"
          : null,
      local139 = local110 ? hardwareGeometry_c(local106.endSlices) : null,
      local140 = local139 ? hardwareGeometry_h(local139) : "",
      local141 = local139
        ? (() => {
            let local274 = local139.start
                ? hardwareGeometry_d(local107?.bounds, local139.start)
                : 0,
              local275 = local139.end
                ? hardwareGeometry_d(local107?.bounds, local139.end)
                : 0;
            return (
              local140 +
              "（外总长 " +
              fn3(local119) +
              " mm / 短边 " +
              fn3(Math.max(0, local119 - local274 - local275)) +
              " mm）"
            );
          })()
        : null,
      local142 = local128?.forWoodDoor
        ? [
            "wood-aluminum-hinge-kit",
            local128.series,
            local128.color,
            local128.selfTappingLengthMm,
          ]
        : local107?.sliderSeries
          ? ["slider-kit", local107.sku, local108.key]
          : local107?.shelfSupportSeries
            ? ["shelf-support-kit", local107.sku, local108.key]
            : [
                local106.componentId || local106.type,
                local107?.sku || "",
                local107?.meshHash || local107?.sourceHash || "",
                local109.key,
                local119,
                local108.key,
                local116,
                local139 || null,
              ],
      local143 = fn7(local114.length ? [...local142, local106.id] : local142),
      local144 =
        local112 === "boards" ? local106.pegboard || local107?.pegboard : null,
      local145 = null;
    if (local144) {
      let local276 = "孔径 " + fn3(local144.holeDiameter) + " mm";
      if (local144.version === 2) {
        let local277 = materialCatalog_l(local144),
          local278 = local277.filter(
            (arg139) => arg139.diameter === local144.holeDiameter,
          ).length;
        local276 =
          "孔径 " +
          fn2(local144.holeDiameter) +
          " mm（" +
          local278 +
          " 孔）、" +
          fn2(local144.smallHoleDiameter) +
          " mm（" +
          (local277.length - local278) +
          " 孔）";
      }
      local145 =
        "孔阵 " +
        local144.countX +
        " × " +
        local144.countY +
        "（" +
        local144.centers.length +
        " 孔），" +
        local276 +
        "，" +
        (local144.holeMode === "through" ? "通孔" : "盲孔") +
        "深 " +
        fn3(local144.holeDepth) +
        " mm";
    }
    let local146 =
      local111 &&
      local106.type === "face" &&
      !local106.boardSurface &&
      !local106.boardSegment &&
      !local106.cabinetBoard &&
      local106.productionRole !== "board";
    (local69[local112].push({
      key: local143,
      entity: local106,
      selfDrawn: local146,
      code: local107?.sku || "—",
      photoKey: local123 ? "angle-bracket:" + local123.code : null,
      name: local134,
      accessorySpec: local138,
      accessorySeries: local123
        ? local123.profileSeries
        : local126
          ? "" + local126.series + local126.series
          : local130
            ? "2020"
            : local107?.shelfSupportSeries ||
              local107?.cubeConnectorSeries ||
              null,
      material: local112 === "accessories" ? "成品配件" : local108.label,
      ...(local130 || local128 || local129 || local123
        ? {
            unit: "套",
          }
        : {}),
      stockName: local110
        ? local118 +
          "｜" +
          local107.bounds.size.slice(0, 2).map(fn3).join(" × ") +
          " mm 截面"
        : null,
      stockKey: fn7([
        local106.componentId,
        local107?.sku,
        local107?.meshHash || local107?.sourceHash,
        local107?.bounds?.size?.slice(0, 2),
        local108.key,
      ]),
      procurementSpec: fn9(local107),
      procurementKnown: !!fn9(local107),
      procurementCode: null,
      length: local119,
      sliceSummary: local140,
      boardSizeMm: local111 ? local109.size : null,
      areaMm2:
        local106.type === "face" && Math.abs(local106.depth) < 1e-8
          ? null
          : local109.areaMm2,
      pegboard: !!local144,
      machiningKinds: local113.map((arg140) => arg140.kind),
      machiningItems: local113.map((arg141) => ({
        memberId: local106.id,
        kind: arg141.kind,
        end: arg141.end,
        diameter: arg141.parameters?.diameter,
        thread: arg141.thread,
        effectiveDepthMm: arg141.effectiveDepthMm,
      })),
      notes: [
        ...(local141 ? [local141] : []),
        ...local115,
        ...(local123
          ? [
              "每套含" +
                local123.code +
                "角度角码 1、" +
                local123.screw +
                " 2、" +
                local123.tNut +
                " 2、" +
                local123.washer +
                " 2；不要求型材打孔",
            ]
          : []),
        ...(local145 ? [local145] : []),
        ...(local131 ? [local133] : []),
        ...(local120
          ? [
              "承板卡槽条 " +
                local120.code +
                "；按实际安装长度 " +
                fn3(local120.lengthMm) +
                " mm 每根计数，不作为铝型材加工杆",
            ]
          : []),
        ...(local130
          ? [
              local130.adapter
                ? "20型材木门内嵌大弯铰链套装（含60×39×19mm转接片+铰链+20-M4滑轨同款螺丝螺母）；按套计数；门板背面开Ø35×11.5mm铰杯孔（孔心距边22.5mm）"
                : "20型材木门" +
                  local130.mountLabel +
                  local130.label +
                  "铰链套装（含铰链+20-M4滑轨同款螺丝螺母，无需转接片）；按套计数；门板背面开Ø35×11.5mm铰杯孔（孔心距边22.5mm）",
            ]
          : []),
        ...(local107?.cornerBracketProductCode
          ? [
              "每套含" +
                local107.cornerBracketProductCode +
                "角码 1、" +
                local107.cornerBracketSpec.tNut +
                " 2、" +
                local107.cornerBracketSpec.screw +
                " 2、" +
                local107.cornerBracketSpec.washer +
                " 2；不要求型材打孔",
              ...(local107.fitStatus === "pending-physical-fit"
                ? ["4040A 国标字样与欧槽 8.2 适配待实物确认"]
                : []),
            ]
          : []),
        ...(local126
          ? [
              "每套含" +
                (local126.kind === "slot-angle" ? "内置角槽" : "连接板") +
                " 1、" +
                local126.screw +
                " " +
                local107.kitContents.screw +
                (local126.nut
                  ? "、" + local126.nut + " " + local107.kitContents.tNut
                  : "") +
                "；不生成型材加工",
            ]
          : []),
        ...(local107?.cubeConnectorSeries
          ? ["每套含立方体 1、螺钉 3、装饰盖 3；装配工法待确认"]
          : []),
        ...(local107?.shelfSupportSeries
          ? ["每套含支撑体 1、M4 机米 1、M5 自攻 1"]
          : []),
        ...(local107?.shelfSupportFace === "reverse"
          ? ["反装薄板时原配 M5 自攻过长，须另配合适长度"]
          : []),
        ...local114.map(
          (arg142) =>
            (local106.type === "face" ? "待确认：" : "加工待修正：") + arg142,
        ),
      ],
      status:
        local107?.fitStatus === "pending-physical-fit"
          ? "待实配"
          : local114.length
            ? "待核实"
            : "",
      kind: local120
        ? "slot-strip"
        : local107?.cornerBracketProductCode
          ? "corner-bracket-kit"
          : local123
            ? "angle-bracket-kit"
            : local128
              ? "aluminum-hinge-kit"
              : local129
                ? "aircraft-latch-kit"
                : local130
                  ? "wood-cup-hinge-kit"
                  : local126
                    ? "slot-plate-kit"
                    : local131
                      ? "local-floor-product"
                      : local107?.cubeConnectorSeries
                        ? "cube-connector-kit"
                        : local107?.shelfSupportSeries
                          ? "shelf-support-kit"
                          : local107?.sliderSeries
                            ? "slider-kit"
                            : local107?.boardFastenerSeries
                              ? "board-fastener-kit"
                              : local107?.kind === "board"
                                ? "board"
                                : local106.type,
      group: local106.groupName || local106.groupId || "",
    }),
      local128?.forWoodDoor &&
        local128.selfTappingScrew &&
        local69.accessories.push({
          key: fn7([
            "wood-hinge-self-tapping-screw",
            "M4",
            local128.selfTappingLengthMm,
          ]),
          entity: local106,
          code: "ST-M4X" + local128.selfTappingLengthMm,
          name: local128.selfTappingScrew,
          accessorySpec:
            "304不锈钢 · 盘头Ø8.6×2.2 mm · 内六角对边2.5 mm · 长度 " +
            local128.selfTappingLengthMm +
            " mm（海洋板外装铝合页门板侧配套，每只合页 2 颗）",
          material: "304不锈钢",
          quantity: local128.selfTappingCount || 2,
          unit: "颗",
          notes: [
            "海洋板内嵌门外装铝合页门板侧专用自攻螺丝，按门板厚度自动匹配规格",
          ],
          status: "",
          kind: "wood-hinge-self-tapping-screw",
          group: local106.groupName || local106.groupId || "",
        }));
  }
  for (let [local279, local280] of local77)
    local69.accessories.push({
      key: fn7(["detached-slide-pair", local279]),
      entity: local280.entity,
      code: local279,
      name:
        "Hettich KA4532 Silent System 侧装三节轨｜" + local280.length + " mm",
      material: "镀锌钢",
      quantity: Math.ceil(local280.quantity / 6),
      unit: "对",
      notes: [
        "当前保留 " +
          local280.quantity +
          " 段轨道，按每副 6 段计采购；安装孔位需按实物核对",
      ],
      status: "",
      kind: "drawer-slide-pair",
    });
  for (let local281 of doc.connections || []) {
    if (local281.kind === "end-cap") {
      if (
        !local63.has(local281.hostEntityId) ||
        !local63.has(local281.connectorEntityIds?.[0])
      )
        continue;
      for (let local285 of local281.specifiedHardware || [])
        local69.accessories.push({
          key: fn7([
            "end-cap-screw",
            local285.standard,
            local285.thread,
            local285.lengthMm,
          ]),
          record: local281,
          code: "—",
          name: "倒边内六角螺丝 " + local285.thread + "×" + local285.lengthMm,
          material: "钢",
          quantity: local285.quantity,
          notes: ["随端盖安装配套；螺丝朝型材内"],
          status: "已安装",
          kind: "end-cap-screw",
        });
      continue;
    }
    if (
      local281.purpose !== "machining-plan" ||
      local281.connectorEntityIds?.length ||
      local281.hardware?.length ||
      !local63.has(local281.srcEntityId) ||
      !local63.has(local281.dstEntityId)
    )
      continue;
    let local282 = local281.specifiedHardware || [],
      local283 = local282.find((arg143) => arg143.role === "clip"),
      local284 = local283
        ? local282.find((arg144) => arg144.role === "screw")
        : null;
    if (local283 && local284) {
      if (!Number.isFinite(local283.quantity) || local283.quantity <= 0)
        throw Error("计划五金数量无效，无法导出");
      let local286 = String(local283.sku || local283.standard || "").match(
          /OB(20|30|40)/i,
        )?.[1],
        local287 =
          (["2020", "3030", "4040"].includes(local281.specification?.series)
            ? local281.specification.series
            : null) ||
          String(local283.sku || local283.standard || "").match(
            /(2020|3030|4040)/,
          )?.[1] ||
          (local286 ? local286.repeat(2) : null) ||
          (local284.thread === "M6" ? "2020" : "3030"),
        local288 =
          local287 === "2020"
            ? "专用螺丝 " + local284.thread + "×" + local284.lengthMm
            : "半圆头螺丝 " + local284.thread + "×" + local284.lengthMm,
        local289 = local283.sku || "SPRING-CLIP-" + local287;
      local69.accessories.push({
        key: fn7([
          "spring-clip-kit",
          local287,
          local284.thread,
          local284.lengthMm,
        ]),
        record: local281,
        code: local289,
        name: "欧标" + local287 + "弹性扣件套装",
        accessorySpec: "欧标" + local287 + "扣件 + " + local288,
        accessorySeries: local287,
        material: "碳钢镀镍",
        quantity: local283.quantity,
        unit: "套",
        notes: [
          "每套含欧标" + local287 + "弹性扣件 1 个 + " + local288 + " 1 颗",
        ],
        status: "",
        kind: "spring-clip-kit",
      });
      for (let local290 of local282) {
        if (local290 === local283 || local290 === local284) continue;
        if (!Number.isFinite(local290.quantity) || local290.quantity <= 0)
          throw Error("计划五金数量无效，无法导出");
        let local291 = local290.standard === "无头全牙紧定螺丝",
          local292 = [
            local291
              ? "全牙螺杆"
              : local290.standard === "DIN 912"
                ? "杯头螺丝"
                : local290.standard === "ISO 7380-1"
                  ? "半圆头螺丝"
                  : "螺钉",
            local291 ? "" : local290.standard || "",
            (local290.thread || "") + "×" + (local290.lengthMm || ""),
          ]
            .filter(Boolean)
            .join(" "),
          local293 =
            local290.role === "screw" &&
            local290.standard === "DIN 912" &&
            ((local290.thread === "M8" &&
              [35, 40, 45].includes(local290.lengthMm)) ||
              (local290.thread === "M6" && local290.lengthMm === 30))
              ? "planned:DIN912-" + local290.thread + "-" + local290.lengthMm
              : null;
        local69.accessories.push({
          key: fn7([
            "planned",
            local290.role,
            local290.standard,
            local290.thread,
            local290.lengthMm,
            local290.sku,
          ]),
          record: local281,
          code: local290.sku || "—",
          photoKey: local293,
          name: local292,
          material: "材质未提供",
          quantity: local290.quantity,
          ...(local291
            ? {
                unit: "根",
              }
            : {}),
          notes: ["计划配套，未作为实体安装"],
          status: "",
          kind: "planned",
        });
      }
      continue;
    }
    for (let local294 of local282) {
      if (!Number.isFinite(local294.quantity) || local294.quantity <= 0)
        throw Error("计划五金数量无效，无法导出");
      let local295 = local294.standard === "无头全牙紧定螺丝",
        local296 = local295
          ? "全牙螺杆"
          : local294.standard === "DIN 912"
            ? "杯头螺丝"
            : local294.standard === "ISO 7380-1"
              ? "半圆头螺丝"
              : "螺钉",
        local297 =
          local294.role === "clip"
            ? "弹性扣件 " + (local294.sku || local294.standard || "")
            : [
                local296,
                local295 ? "" : local294.standard || "",
                (local294.thread || "") + "×" + (local294.lengthMm || ""),
              ]
                .filter(Boolean)
                .join(" "),
        local298 =
          local294.role === "screw" &&
          local294.standard === "DIN 912" &&
          ((local294.thread === "M8" &&
            [35, 40, 45].includes(local294.lengthMm)) ||
            (local294.thread === "M6" && local294.lengthMm === 30))
            ? "planned:DIN912-" + local294.thread + "-" + local294.lengthMm
            : null;
      local69.accessories.push({
        key: fn7([
          "planned",
          local294.role,
          local294.standard,
          local294.thread,
          local294.lengthMm,
          local294.sku,
        ]),
        record: local281,
        code: local294.sku || "—",
        photoKey: local298,
        name: local297,
        material: "材质未提供",
        quantity: local294.quantity,
        ...(local295
          ? {
              unit: "根",
            }
          : {}),
        notes: ["计划配套，未作为实体安装"],
        status: "",
        kind: "planned",
      });
    }
  }
  let local78 = [],
    local79 = [],
    local80 = new Map(),
    local81 = [],
    local82 = 0;
  for (let [local299, local300] of [
    ["profiles", "铝型材"],
    ["accessories", "配件五金"],
    ["boards", "板材"],
  ]) {
    let local301 = new Map();
    for (let local303 of local69[local299]) {
      local301.has(local303.key) ||
        local301.set(local303.key, {
          ...local303,
          members: [],
          memberQuantities: new Map(),
          records: [],
          recordQuantities: new Map(),
          quantity: 0,
          notes: new Set(),
          machiningCounts: {},
          machiningItems: [],
        });
      let local304 = local301.get(local303.key),
        local305 = local303.quantity || 1;
      ((local304.quantity += local305),
        local303.entity &&
          (local304.members.push(local303.entity),
          local304.memberQuantities.set(
            local303.entity.id,
            (local304.memberQuantities.get(local303.entity.id) || 0) + local305,
          )),
        local303.record &&
          (local304.records.push(local303.record),
          local304.recordQuantities.set(
            local303.record.id,
            (local304.recordQuantities.get(local303.record.id) || 0) + local305,
          )));
      for (let local306 of local303.machiningKinds || [])
        local304.machiningCounts[local306] =
          (local304.machiningCounts[local306] || 0) + 1;
      local304.machiningItems.push(...(local303.machiningItems || []));
      for (let local307 of local303.notes) local304.notes.add(local307);
    }
    let local302 = [];
    for (let local308 of local301.values()) {
      let local309 = local299 + ":" + local308.key,
        local310 = JSON.stringify([
          local308.quantity,
          [...local308.memberQuantities].sort(),
          [...local308.recordQuantities].sort(),
        ]),
        local311 = {
          section: local299,
          position: ++local82,
          sourceKey: local309,
          sourceSignature: local310,
          selfDrawn: !!local308.selfDrawn,
          code: local308.code,
          procurementCode: local308.procurementCode || null,
          procurementSpec: local308.procurementSpec || null,
          procurementKnown: !!local308.procurementKnown,
          profileSourceId: local308.profileSourceId || null,
          photoKey: local308.photoKey || null,
          name: local308.name,
          accessorySpec: local308.accessorySpec || null,
          accessorySeries: local308.accessorySeries || null,
          accessoryThread: local308.accessoryThread || null,
          material: local308.material,
          unit:
            local308.unit ||
            (local299 === "profiles"
              ? "支"
              : local299 === "boards"
                ? "块"
                : local308.kind === "drawer-slide-pair"
                  ? "对"
                  : local308.kind === "slot-strip"
                    ? "根"
                    : [
                          "slider-kit",
                          "board-fastener-kit",
                          "corner-bracket-kit",
                          "slot-plate-kit",
                          "aluminum-hinge-kit",
                          "aircraft-latch-kit",
                          "drawer-cam",
                          "drawer-threeway-kit",
                          "cube-connector-kit",
                          "shelf-support-kit",
                          "drawer-shelf-support-kit",
                        ].includes(local308.kind)
                      ? "套"
                      : "个"),
          quantity: local308.quantity,
          relatedParts: "",
          note: "",
          members: local308.members,
          memberQuantities: local308.memberQuantities,
          records: local308.records,
          recordQuantities: local308.recordQuantities,
          status: local308.status,
          lengthMm: local308.length,
          sliceSummary: local308.sliceSummary || "",
          boardSizeMm: local308.boardSizeMm,
          areaMm2: local308.areaMm2,
          pegboard: !!local308.pegboard,
          stockName: local308.stockName,
          stockKey: local308.stockKey,
          kind: local308.kind,
          machiningPlan: local308.machiningPlan,
          machiningCounts: local308.machiningCounts,
          machiningItems: local308.machiningItems,
          notes: [...local308.notes],
        };
      (local302.push(local311), local79.push(local311));
      for (let local312 of local311.members) local80.set(local312.id, local311);
      for (let local313 of local311.records) local81.push([local311, local313]);
    }
    local78.push({
      key: local299,
      title: local300,
      rows: local302,
      subtotal: local302.reduce(
        (arg145, arg146) => arg145 + arg146.quantity,
        0,
      ),
    });
  }
  let fn22 = (arg147) =>
      arg147.partNumber || "位置 " + (local80.get(arg147.id)?.position || "?"),
    local83 = new Map(),
    fn23 = (arg148, arg149) => {
      (local83.has(arg148) || local83.set(arg148, []),
        local83.get(arg148).push(arg149));
    };
  for (let [local314, local315] of local81)
    for (let local316 of new Set([
      local315.srcEntityId,
      local315.dstEntityId,
      ...(local315.profileIds || []),
    ]))
      fn23(local316, {
        key: "planned:" + local315.id + ":" + local314.position,
        position: local314.position,
        name: local314.name,
        quantity: local314.recordQuantities.get(local315.id),
      });
  for (let local317 of doc.connections || [])
    if (
      local317.purpose !== "machining-plan" ||
      ["end-cap", "floor-mount"].includes(local317.kind)
    )
      for (let local318 of new Set([
        ...(local317.connectorEntityIds || []),
        ...(local317.hardware || []).map((arg150) => arg150.entityId),
      ])) {
        let local319 = local80.get(local318);
        if (local319) {
          for (let local320 of ["end-cap", "floor-mount"].includes(
            local317.kind,
          )
            ? [local317.hostEntityId]
            : new Set([
                local317.srcEntityId,
                local317.dstEntityId,
                ...(local317.profileIds || []),
              ]))
            fn23(local320, {
              key: "actual:" + local317.id + ":" + local318,
              position: local319.position,
              name: local319.name,
              quantity: 1,
            });
        }
      }
  for (let local321 of local79) {
    let local322 = new Set();
    for (let local326 of local321.members)
      for (let local327 of local68.get(local326.id) || []) {
        let local328 = local63.get(local327);
        local328 && local322.add(fn22(local328));
      }
    for (let local329 of local321.records)
      for (let local330 of [local329.srcEntityId, local329.dstEntityId]) {
        let local331 = local63.get(local330);
        local331 && local322.add(fn22(local331));
      }
    local321.relatedParts = [...local322].sort().join("、") || "未关联";
    let local323 = local321.members.map((arg151) => fn22(arg151)),
      local324 = [
        ...new Set(
          local321.members
            .map((arg152) => arg152.groupName || arg152.groupId)
            .filter(Boolean),
        ),
      ],
      local325 = fn17(local321.members, local83);
    local321.note =
      [
        local323.length ? "成员：" + local323.join("、") : "",
        local324.length ? "组：" + local324.join("、") : "",
        local325.length ? "连接五金：" + local325.join("；") : "",
        ...local321.notes,
      ]
        .filter(Boolean)
        .join("；") || "—";
  }
  let local84 = local78[0].rows,
    local85 = local78[2].rows,
    local86 = {
      types: local79.length,
      totalPieces: local79.reduce(
        (arg153, arg154) => arg153 + arg154.quantity,
        0,
      ),
      profilePieces: local78[0].subtotal,
      profileMeters: fn1(
        local84.reduce(
          (arg155, arg156) => arg155 + arg156.quantity * arg156.lengthMm,
          0,
        ) / 1000,
      ),
      accessoryPieces: local78[1].subtotal,
      sliderKits: local78[1].rows
        .filter((arg157) => arg157.kind === "slider-kit")
        .reduce((arg158, arg159) => arg158 + arg159.quantity, 0),
      shelfSupportKits: local78[1].rows
        .filter((arg160) =>
          ["shelf-support-kit", "drawer-shelf-support-kit"].includes(
            arg160.kind,
          ),
        )
        .reduce((arg161, arg162) => arg161 + arg162.quantity, 0),
      boardFastenerKits: local78[1].rows
        .filter((arg163) => arg163.kind === "board-fastener-kit")
        .reduce((arg164, arg165) => arg164 + arg165.quantity, 0),
      boardPieces: local78[2].subtotal,
      boardAreaM2: fn1(
        local85.reduce(
          (arg166, arg167) => arg166 + (arg167.areaMm2 || 0) * arg167.quantity,
          0,
        ) / 1000000,
      ),
      weight: "未提供",
      boardAreaStatus: local85.some(
        (arg168) => arg168.areaMm2 == null || arg168.areaMm2 <= 0,
      )
        ? "含面积待确认板件"
        : "已计算",
    },
    local87 = fn16(local84, stockLength_2, kerf_2),
    local88 = new Date(),
    local89 =
      local88.getFullYear() +
      "-" +
      String(local88.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(local88.getDate()).padStart(2, "0");
  return {
    meta: {
      project: fn4(metadata_2.project || doc.name || ""),
      customer: fn4(metadata_2.customer),
      size: fn12(local62, doc),
      designer: fn4(metadata_2.designer),
      phone: fn4(metadata_2.phone),
      date: fn4(metadata_2.date || local89),
      scope: entityIds_2 ? "选定可见实体" : "整个工程（仅可见实体）",
    },
    sections: local78,
    rows: local79,
    summary: local86,
    cutting: local87,
    issues: local66,
  };
}
export { createDrawerReferenceProfiles, computeProfileCatalogBom };
