// 模块：light-channel-specs
// 职责：嵌入式铝槽 / 灯槽规格目录与计算
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { Wb as geometryCore_Wb } from "../geometry/geometry-core.js";
import {
  A as materialCatalog_A,
  C as materialCatalog_C,
  D as materialCatalog_D,
  G as materialCatalog_G,
} from "./material-catalog.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "../geometry/model-transforms.js";
import * as THREE from "three";
var LIGHT_CHANNEL_SPECS = Object.freeze([
    {
      id: "10x10",
      name: "10×10 橱柜嵌入式铝槽（常用）",
      widthMm: 10,
      depthMm: 10,
      flangeWidthMm: 12,
      flangeThickMm: 1.2,
    },
    {
      id: "12x10",
      name: "12×10 宽边嵌入式铝槽",
      widthMm: 12,
      depthMm: 10,
      flangeWidthMm: 14,
      flangeThickMm: 1.2,
    },
    {
      id: "16x8",
      name: "16×8 浅宽嵌入式铝槽",
      widthMm: 16,
      depthMm: 8,
      flangeWidthMm: 18,
      flangeThickMm: 1.2,
    },
    {
      id: "custom",
      name: "自定义槽宽 / 槽深",
      widthMm: 10,
      depthMm: 10,
      flangeWidthMm: 12,
      flangeThickMm: 1.2,
    },
  ]),
  LIGHT_COLOR_PRESETS = Object.freeze([
    {
      id: "3000K",
      label: "3000K 暖白光",
      hex: "#ffd08a",
    },
    {
      id: "4000K",
      label: "4000K 中性白光（默认）",
      hex: "#fff0d6",
    },
    {
      id: "6000K",
      label: "6000K 正白光",
      hex: "#eef6ff",
    },
    {
      id: "custom",
      label: "自定义颜色（RGB）",
      hex: "#ff9d42",
    },
  ]),
  roundToThousandth = (value) => Math.round(value * 1000) / 1000,
  roundToHalf = (value_2) => Math.round(value_2 * 2) / 2,
  clampValue = (value_3, min_2, max_2) =>
    Math.max(min_2, Math.min(max_2, value_3));
function resolveLightColorHex(colorTemp_2 = "4000K", customHex = "#ff9d42") {
  return colorTemp_2 === "custom"
    ? /^#[0-9a-fA-F]{6}$/.test(String(customHex || ""))
      ? customHex
      : "#ff9d42"
    : LIGHT_COLOR_PRESETS.find((arg8) => arg8.id === colorTemp_2)?.hex ||
        "#fff0d6";
}
function describeBoardForLightChannel(entity_2, doc_2) {
  if (
    !entity_2 ||
    !materialCatalog_A(entity_2, doc_2) ||
    entity_2.type === "component"
  )
    return null;
  let local1 = materialCatalog_C(entity_2, doc_2),
    local2 = local1.polygon.map((arg11) => arg11[0]),
    local3 = local1.polygon.map((arg12) => arg12[1]),
    local4 = Math.min(...local2),
    local5 = Math.max(...local2),
    local6 = Math.min(...local3),
    local7 = Math.max(...local3),
    local8 = roundToThousandth(local5 - local4),
    local9 = roundToThousandth(local7 - local6),
    local10 = roundToThousandth(Math.abs(local1.depth));
  if (!(local8 > 20 && local9 > 20 && local10 > 0)) return null;
  let local11 = modelTransforms_buildEntityTransformMatrix(entity_2, doc_2);
  return {
    id: entity_2.id,
    name: entity_2.partNumber || entity_2.name || "板件",
    minX: local4,
    maxX: local5,
    minY: local6,
    maxY: local7,
    width: local8,
    height: local9,
    thickness: local10,
    polygon: local1.polygon,
    holes: local1.holes || [],
    matrix: local11,
  };
}
function normalizeLightChannelSlot(board, options = {}) {
  let local12 = board.width >= board.height,
    local13 = options.axis || (local12 ? "x" : "y"),
    local14 = clampValue(Number(options.grooveWidthMm) || 10, 4, 40),
    local15 = Math.max(2, Math.min(18, board.thickness - 2)),
    local16 = clampValue(Number(options.grooveDepthMm) || 10, 2, local15),
    local17 = local13 === "x" ? board.width : board.height,
    local18 = local13 === "x" ? board.height : board.width,
    local19 = clampValue(
      Number(options.startMarginMm ?? 20),
      0,
      Math.max(0, local17 / 2 - 20),
    ),
    local20 = clampValue(
      Number(options.endMarginMm ?? 20),
      0,
      Math.max(0, local17 / 2 - 20),
    ),
    local21 = clampValue(
      Number(options.offsetFromEdgeMm ?? Math.min(60, local18 / 2)),
      local14 / 2 + 5,
      Math.max(local14 / 2 + 5, local18 - local14 / 2 - 5),
    );
  return {
    slotId: options.slotId || "lc-" + board.id.slice(0, 8),
    boardId: board.id,
    axis: local13,
    offsetFromEdgeMm: roundToHalf(local21),
    startMarginMm: roundToHalf(local19),
    endMarginMm: roundToHalf(local20),
    grooveWidthMm: roundToHalf(local14),
    grooveDepthMm: roundToHalf(local16),
    face: options.face === "top" ? "top" : "bottom",
    wireExit: options.wireExit || "both",
  };
}
function computeLightChannelSlotRect(target, slot_2) {
  let local22 = Math.max(4, Number(slot_2.grooveWidthMm) || 10),
    local23 = clampValue(
      Number(slot_2.grooveDepthMm) || 10,
      2,
      Math.max(2, target.thickness - 1),
    );
  if (slot_2.axis === "x") {
    let local29 =
        target.minX +
        clampValue(Number(slot_2.startMarginMm) || 0, 0, target.width - 10),
      local30 =
        target.maxX -
        clampValue(Number(slot_2.endMarginMm) || 0, 0, target.width - 10),
      local31 = Math.max(10, local30 - local29),
      local32 =
        target.minY +
        clampValue(
          Number(slot_2.offsetFromEdgeMm) || target.height / 2,
          local22 / 2 + 2,
          target.height - local22 / 2 - 2,
        ),
      local33 = (local29 + local30) / 2;
    return {
      cx: roundToThousandth(local33),
      cy: roundToThousandth(local32),
      w: roundToThousandth(local31),
      h: roundToThousandth(local22),
      lengthMm: roundToThousandth(local31),
      depthMm: roundToThousandth(local23),
      startPt: [roundToThousandth(local29), roundToThousandth(local32)],
      endPt: [roundToThousandth(local30), roundToThousandth(local32)],
      startDir: [-1, 0],
      endDir: [1, 0],
    };
  }
  let local24 =
      target.minY +
      clampValue(Number(slot_2.startMarginMm) || 0, 0, target.height - 10),
    local25 =
      target.maxY -
      clampValue(Number(slot_2.endMarginMm) || 0, 0, target.height - 10),
    local26 = Math.max(10, local25 - local24),
    local27 =
      target.minX +
      clampValue(
        Number(slot_2.offsetFromEdgeMm) || target.width / 2,
        local22 / 2 + 2,
        target.width - local22 / 2 - 2,
      ),
    local28 = (local24 + local25) / 2;
  return {
    cx: roundToThousandth(local27),
    cy: roundToThousandth(local28),
    w: roundToThousandth(local22),
    h: roundToThousandth(local26),
    lengthMm: roundToThousandth(local26),
    depthMm: roundToThousandth(local23),
    startPt: [roundToThousandth(local27), roundToThousandth(local24)],
    endPt: [roundToThousandth(local27), roundToThousandth(local25)],
    startDir: [0, -1],
    endDir: [0, 1],
  };
}
function buildLightChannelPlan(doc_3, items, boardIds_2 = [], options_2 = {}) {
  let local34 = clampValue(Number(options_2.wireHoleDiameterMm) || 8, 4, 20),
    local35 = new Set(boardIds_2),
    local36 = doc_3.entities.filter(
      (arg21) =>
        !arg21.hidden &&
        !arg21.locked &&
        arg21.type === "component" &&
        doc_3.definitions[arg21.componentId]?.kind === "profile" &&
        (local35.size ? local35.has(arg21.id) : true),
    ),
    local37 = [],
    local38 = [];
  for (let local39 of items) {
    let { frame: local40, slot: local41 } = local39;
    if (!local40 || !local41) continue;
    let local42 = computeLightChannelSlotRect(local40, local41),
      local43 =
        local41.face === "top"
          ? local40.thickness - local42.depthMm / 2
          : local42.depthMm / 2,
      local44 = [];
    ((local41.wireExit === "start" || local41.wireExit === "both") &&
      local44.push({
        side: "start",
        pt: local42.startPt,
        dir: local42.startDir,
      }),
      (local41.wireExit === "end" || local41.wireExit === "both") &&
        local44.push({
          side: "end",
          pt: local42.endPt,
          dir: local42.endDir,
        }));
    for (let local45 of local44) {
      let local46 = new THREE.Vector3(
          local45.pt[0],
          local45.pt[1],
          local43,
        ).applyMatrix4(local40.matrix),
        local47 = new THREE.Vector3(local45.dir[0], local45.dir[1], 0)
          .transformDirection(local40.matrix)
          .normalize(),
        local48 = null;
      for (let local49 of local36) {
        let local50 = doc_3.definitions[local49.componentId]?.bounds?.size || [
            20,
            20,
            local49.length,
          ],
          local51 = Math.max(local50[0], local50[1]),
          local52 = new THREE.Quaternion(...local49.quaternion).invert(),
          local53 = local46
            .clone()
            .sub(new THREE.Vector3(...local49.position))
            .applyQuaternion(local52),
          local54 = local47.clone().applyQuaternion(local52).normalize();
        if (local53.z < -15 || local53.z > local49.length + 15) continue;
        let local55 = Math.hypot(local53.x, local53.y),
          local56 = local35.has(local49.id) ? local51 * 4 + 80 : local51 + 45;
        if (local55 > local56) continue;
        let local57 = new THREE.Vector3(-local53.x, -local53.y, 0),
          local58 =
            local57.length() > 0.0001
              ? local57
                  .normalize()
                  .dot(new THREE.Vector3(local54.x, local54.y, 0))
              : 1;
        if (local58 < -0.35 && local55 > local51) continue;
        let local59 = local55 - local58 * 25;
        if (!local48 || local59 < local48.score) {
          let local60 = Math.abs(local53.x),
            local61 = Math.abs(local53.y),
            local62 =
              local60 >= local61
                ? local53.x >= 0
                  ? "C"
                  : "A"
                : local53.y >= 0
                  ? "D"
                  : "B",
            local63 = 0,
            local64 = clampValue(
              roundToHalf(local53.z),
              10,
              Math.max(10, local49.length - 10),
            ),
            local65 = new THREE.Vector3(0, 0, local64)
              .applyQuaternion(new THREE.Quaternion(...local49.quaternion))
              .add(new THREE.Vector3(...local49.position));
          local48 = {
            score: local59,
            profileId: local49.id,
            partNumber: local49.partNumber || local49.name || "铝型材",
            profileLength: local49.length,
            face: local62,
            z: local64,
            offset: local63,
            diameter: local34,
            boardIds: [local40.id],
            boardNames: [local40.name],
            worldPoint: local65.toArray(),
            exitWorld: local46.toArray(),
          };
        }
      }
      if (local48) {
        local38.push({
          fromBoardId: local40.id,
          fromBoardName: local40.name,
          endSide: local45.side,
          profileId: local48.profileId,
          profileName: local48.partNumber,
          fromWorld: local48.exitWorld,
          toWorld: local48.worldPoint,
        });
        let local66 = local37.find(
          (arg22) =>
            arg22.profileId === local48.profileId &&
            Math.abs(arg22.z - local48.z) <= 8 &&
            ((["A", "C"].includes(arg22.face) &&
              ["A", "C"].includes(local48.face)) ||
              (["B", "D"].includes(arg22.face) &&
                ["B", "D"].includes(local48.face))),
        );
        local66
          ? (local66.boardIds.includes(local40.id) ||
              (local66.boardIds.push(local40.id),
              local66.boardNames.push(local40.name)),
            (local66.z = roundToHalf((local66.z + local48.z) / 2)))
          : local37.push(local48);
      }
    }
  }
  return {
    holes: local37,
    routes: local38,
  };
}
function fn4(arg23, arg24, arg25, arg26, arg27, arg28, arg29, arg30) {
  let local67 = arg23.length / 3,
    local68 = [
      [arg25, arg27, arg29],
      [arg26, arg27, arg29],
      [arg26, arg28, arg29],
      [arg25, arg28, arg29],
      [arg25, arg27, arg30],
      [arg26, arg27, arg30],
      [arg26, arg28, arg30],
      [arg25, arg28, arg30],
    ];
  for (let [local70, local71, local72] of local68)
    arg23.push(
      roundToThousandth(local70),
      roundToThousandth(local71),
      roundToThousandth(local72),
    );
  let local69 = [
    0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 2, 3, 7, 2, 7, 6, 0,
    4, 7, 0, 7, 3, 1, 2, 6, 1, 6, 5,
  ];
  for (let local73 of local69) arg24.push(local67 + local73);
}
function buildLightChannelDeviceProfile(options_3 = {}) {
  let local74 = Math.max(
      20,
      roundToThousandth(Number(options_3.lengthMm) || 300),
    ),
    local75 = clampValue(Number(options_3.grooveWidthMm) || 10, 4, 40),
    local76 = clampValue(Number(options_3.grooveDepthMm) || 10, 2, 25),
    local77 = local75 + 2.4,
    local78 = 1,
    local79 = 1.2,
    local80 = options_3.housingColor === "silver" ? "silver" : "black",
    local81 = options_3.colorTemp || "4000K",
    local82 = resolveLightColorHex(local81, options_3.colorHex),
    local83 = clampValue(Number(options_3.brightness ?? 85), 0, 100),
    local84 = options_3.enabled !== false,
    local85 = local74 / 2,
    local86 = local75 / 2,
    local87 = local77 / 2,
    local88 = [],
    local89 = [];
  (fn4(
    local88,
    local89,
    -local85,
    local85,
    -local86,
    local86,
    local76 - local79,
    local76,
  ),
    fn4(
      local88,
      local89,
      -local85,
      local85,
      -local86,
      -local86 + local79,
      0,
      local76,
    ),
    fn4(
      local88,
      local89,
      -local85,
      local85,
      local86 - local79,
      local86,
      0,
      local76,
    ),
    fn4(
      local88,
      local89,
      -local85,
      local85,
      -local87,
      -local86 + local79,
      -local78,
      0.2,
    ),
    fn4(
      local88,
      local89,
      -local85,
      local85,
      local86 - local79,
      local87,
      -local78,
      0.2,
    ));
  let local90 = [],
    local91 = [],
    local92 = Math.max(1.2, local86 - local79 + 0.15);
  fn4(
    local90,
    local91,
    -local85 + 0.5,
    local85 - 0.5,
    -local92,
    local92,
    -0.4,
    Math.min(3.5, local76 - local79 - 0.5),
  );
  let local93 = [-local85, -local87, -local78].map(roundToThousandth),
    local94 = [local85, local87, local76].map(roundToThousandth),
    local95 = local94.map((arg32, arg33) =>
      roundToThousandth(arg32 - local93[arg33]),
    ),
    local96 = {
      version: 1,
      presetId: options_3.presetId || "10x10",
      lengthMm: local74,
      grooveWidthMm: local75,
      grooveDepthMm: local76,
      housingColor: local80,
      colorTemp: local81,
      colorHex: local82,
      brightness: local83,
      enabled: local84,
      boardId: options_3.boardId || null,
      slotId: options_3.slotId || null,
    },
    local97 =
      "lc:" +
      local74 +
      ":" +
      local75 +
      "x" +
      local76 +
      ":" +
      local80 +
      ":" +
      local81 +
      ":" +
      local82 +
      ":" +
      local83 +
      ":" +
      (local84 ? 1 : 0);
  return {
    id:
      options_3.id ||
      "light-channel:" +
        Date.now().toString(36) +
        ":" +
        Math.random().toString(36).slice(2, 6),
    sku:
      "LED-" +
      Math.round(local75) +
      "x" +
      Math.round(local76) +
      "-" +
      (local80 === "silver" ? "SLV" : "BLK"),
    name:
      "嵌入式灯槽 " +
      Math.round(local75) +
      "×" +
      Math.round(local76) +
      " · " +
      Math.round(local74) +
      " mm",
    category: "ACCESSORY_LIGHT",
    groupName: "嵌入式灯槽与灯带",
    kind: "part",
    meshHash: local97,
    lightChannelSpec: local96,
    bounds: {
      min: local93,
      max: local94,
      size: local95,
    },
    meshData: {
      format: "alu-display-mesh",
      version: 1,
      units: "mm",
      axis: "Z",
      bounds: {
        min: local93,
        max: local94,
        size: local95,
      },
      parts: [
        {
          name: "铝槽壳体",
          role: "light-housing",
          positions: local88,
          indices: local89,
        },
        {
          name: "发光灯罩",
          role: "light-diffuser",
          positions: local90,
          indices: local91,
        },
      ],
    },
  };
}
function fn5(arg34, arg35) {
  let local98 = computeLightChannelSlotRect(arg34, arg35),
    local99,
    local100,
    local101,
    local102;
  arg35.face === "top"
    ? ((local101 = new THREE.Vector3(0, 0, -1)),
      (local99 =
        arg35.axis === "x"
          ? new THREE.Vector3(1, 0, 0)
          : new THREE.Vector3(0, 1, 0)),
      (local100 = new THREE.Vector3()
        .crossVectors(local101, local99)
        .normalize()),
      (local102 = new THREE.Vector3(local98.cx, local98.cy, arg34.thickness)))
    : ((local101 = new THREE.Vector3(0, 0, 1)),
      (local99 =
        arg35.axis === "x"
          ? new THREE.Vector3(1, 0, 0)
          : new THREE.Vector3(0, 1, 0)),
      (local100 = new THREE.Vector3()
        .crossVectors(local101, local99)
        .normalize()),
      (local102 = new THREE.Vector3(local98.cx, local98.cy, 0)));
  let local103 = new THREE.Matrix4()
      .makeBasis(local99, local100, local101)
      .setPosition(local102),
    local104 = arg34.matrix.clone().multiply(local103),
    local105 = new THREE.Vector3(),
    local106 = new THREE.Quaternion(),
    local107 = new THREE.Vector3();
  return (
    local104.decompose(local105, local106, local107),
    {
      position: local105.toArray().map(roundToThousandth),
      quaternion: local106
        .normalize()
        .toArray()
        .map((arg36) => Math.round(arg36 * 1000000) / 1000000),
    }
  );
}
async function applyLightChannelsToBoards(app, request) {
  let local108 = app.doc.state,
    local109 = [],
    local110 = 0;
  for (let local113 of request.boards || []) {
    let local114 = local108.entities.find(
      (arg39) => arg39.id === local113.boardId,
    );
    if (!local114 || local114.locked || !materialCatalog_A(local114, local108))
      continue;
    let local115 = describeBoardForLightChannel(local114, local108);
    if (!local115) continue;
    let local116 = local113.slotEnabled !== false && !!local113.slot,
      local117 = Array.isArray(local113.wireHoles) ? local113.wireHoles : [];
    if (!local116 && !local117.length) continue;
    let local118 = materialCatalog_D(local114, local108);
    local118.features = (local118.features || []).filter(
      (arg40) =>
        !String(arg40.id || "").startsWith("LC-") &&
        !String(arg40.id || "").startsWith("LCW-"),
    );
    let local119 = null,
      local120 = null;
    if (local116) {
      let local122 = computeLightChannelSlotRect(local115, local113.slot);
      local118.features.push({
        id: "LC-" + local113.slot.slotId,
        type: "rect",
        x: local122.cx,
        y: local122.cy,
        w: local122.w,
        h: local122.h,
        r: 0,
        angle: 0,
        depth: local122.depthMm,
        face: local113.slot.face === "top" ? "front" : "back",
      });
      let local123 = fn5(local115, local113.slot);
      ((local119 = buildLightChannelDeviceProfile({
        presetId: request.presetId || "10x10",
        lengthMm: local122.lengthMm,
        grooveWidthMm: local113.slot.grooveWidthMm,
        grooveDepthMm: local113.slot.grooveDepthMm,
        housingColor: request.housingColor || "black",
        colorTemp: request.colorTemp || "4000K",
        colorHex: request.colorHex,
        brightness: request.brightness ?? 85,
        enabled: request.enabled !== false,
        boardId: local114.id,
        slotId: local113.slot.slotId,
      })),
        (local120 = geometryCore_Wb("component", {
          componentId: local119.id,
          name: local119.name,
          position: local123.position,
          quaternion: local123.quaternion,
          lightChannelMount: {
            version: 1,
            boardId: local114.id,
            slotId: local113.slot.slotId,
          },
        })));
    }
    for (let local124 = 0; local124 < local117.length; local124++) {
      let local125 = local117[local124];
      if (
        local125.kind === "corner-notch" &&
        ["tl", "tr", "bl", "br"].includes(local125.corner)
      ) {
        let local129 = clampValue(
            roundToHalf(Number(local125.w ?? local125.diameter) || 15),
            6,
            Math.min(120, local115.width / 3),
          ),
          local130 = clampValue(
            roundToHalf(Number(local125.h ?? local125.diameter) || 15),
            6,
            Math.min(120, local115.height / 3),
          ),
          local131 = local125.corner.endsWith("l")
            ? local115.minX + local129 / 2 - 1
            : local115.maxX - local129 / 2 + 1,
          local132 = local125.corner.startsWith("t")
            ? local115.maxY - local130 / 2 + 1
            : local115.minY + local130 / 2 - 1;
        (local118.features.push({
          id: "LCW-" + (local124 + 1) + "-" + local125.corner,
          type: "rect",
          x: roundToThousandth(local131),
          y: roundToThousandth(local132),
          w: roundToThousandth(local129 + 2),
          h: roundToThousandth(local130 + 2),
          r: 0,
          angle: 0,
          depth: null,
        }),
          local110++);
        continue;
      }
      let local126 = clampValue(
          roundToHalf(Number(local125.diameter) || 12),
          4,
          80,
        ),
        local127 = clampValue(
          roundToHalf(Number(local125.x) ?? local115.minX + local115.width / 2),
          local115.minX + local126 / 2 + 2,
          local115.maxX - local126 / 2 - 2,
        ),
        local128 = clampValue(
          roundToHalf(
            Number(local125.y) ?? local115.minY + local115.height / 2,
          ),
          local115.minY + local126 / 2 + 2,
          local115.maxY - local126 / 2 - 2,
        );
      (local118.features.push({
        id: "LCW-" + (local124 + 1) + "-" + (local125.id || local124),
        type: "circle",
        x: local127,
        y: local128,
        w: local126,
        h: local126,
        r: 0,
        angle: 0,
        depth: null,
      }),
        local110++);
    }
    let { entity: local121 } = await materialCatalog_G(
      local114,
      local118,
      local108,
    );
    local109.push({
      boardId: local114.id,
      machined: local121,
      channelDef: local119,
      channelEnt: local120,
    });
  }
  let local111 = new Set(local109.map((arg41) => arg41.boardId)),
    local112 = 0;
  if (
    (app.doc.transact("灯槽与穿线联动加工", (arg42) => {
      arg42.entities = arg42.entities.filter(
        (arg43) =>
          !(
            arg43.lightChannelMount &&
            local111.has(arg43.lightChannelMount.boardId)
          ),
      );
      for (let local133 of local109) {
        let local134 = arg42.entities.findIndex(
          (arg44) => arg44.id === local133.boardId,
        );
        (local134 >= 0 && (arg42.entities[local134] = local133.machined),
          local133.channelDef &&
            local133.channelEnt &&
            ((arg42.definitions[local133.channelDef.id] = local133.channelDef),
            arg42.entities.push(local133.channelEnt)));
      }
      for (let local135 of request.holes || []) {
        if (local135.enabled === false) continue;
        let local136 = arg42.entities.find(
          (arg45) => arg45.id === local135.profileId && !arg45.locked,
        );
        if (
          !local136 ||
          arg42.definitions[local136.componentId]?.kind !== "profile"
        )
          continue;
        local136.manualMachining = Array.isArray(local136.manualMachining)
          ? [...local136.manualMachining]
          : [];
        let local137 = local136.manualMachining.findIndex(
            (arg46) =>
              arg46.kind === "throughHole" &&
              arg46.face === local135.face &&
              Math.abs(arg46.z - local135.z) <= 2 &&
              Math.abs((arg46.offset || 0) - (local135.offset || 0)) <= 2,
          ),
          local138 = {
            id: "lc-wire-" + crypto.randomUUID().slice(0, 8),
            kind: "throughHole",
            face: local135.face,
            z: clampValue(
              roundToHalf(local135.z),
              5,
              Math.max(5, local136.length - 5),
            ),
            offset: roundToHalf(local135.offset || 0),
            diameter: clampValue(roundToHalf(local135.diameter || 8), 4, 20),
          };
        (local137 >= 0
          ? (local136.manualMachining[local137] = local138)
          : local136.manualMachining.push(local138),
          local112++);
      }
    }),
    app.machining?.prepareState)
  )
    try {
      await app.machining.prepareState(app.doc.state);
    } catch {}
  return {
    boards: local109.length,
    holes: local112,
    wireHoles: local110,
    channels: local109.filter((arg47) => arg47.channelEnt).length,
  };
}
export {
  LIGHT_CHANNEL_SPECS,
  LIGHT_COLOR_PRESETS,
  resolveLightColorHex,
  describeBoardForLightChannel,
  normalizeLightChannelSlot,
  computeLightChannelSlotRect,
  buildLightChannelPlan,
  buildLightChannelDeviceProfile,
  applyLightChannelsToBoards,
};
