// 模块：drawer-dialog-core
// 职责：抽屉建模对话核心：放置工具、面板/支撑数量、重绑定
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { findProfilePlacementCandidates as profilePlacementSolver_findProfilePlacementCandidates } from "../geometry/profile-placement-solver.js";
import {
  readProjectMemo as projectIdentity_readProjectMemo,
  writeProjectMemo as projectIdentity_writeProjectMemo,
} from "../core/project-identity.js";
import { l as hardwareCatalog_l } from "../materials/hardware-catalog.js";
import { m as appLogger_m } from "../core/app-logger.js";
import {
  J as geometryCore_J,
  K as geometryCore_K,
  Kb as geometryCore_Kb,
  Lb as geometryCore_Lb,
  M as geometryCore_M,
  Mb as geometryCore_Mb,
  Nb as geometryCore_Nb,
  O as geometryCore_O,
  Ob as geometryCore_Ob,
  P as geometryCore_P,
  Pb as geometryCore_Pb,
} from "../geometry/geometry-core.js";
import { parseLengthMm as numberValidation_parseLengthMm } from "../core/number-validation.js";
import * as THREE from "three";
import * as THREE_2 from "three";
var value1 = new THREE_2.Vector3(0, 0, 1),
  fn1 = (arg1) => new THREE_2.Vector3(...arg1),
  fn2 = (arg2) => Math.round(Number(arg2) * 2) / 2,
  fn3 = (arg3, arg4, arg5 = 1.2) => Math.abs(arg3 - arg4) <= arg5,
  fn4 = (arg6, arg7) => {
    let local1 = arg6.map((arg8) => arg8.dot(arg7));
    return [Math.min(...local1), Math.max(...local1)];
  },
  fn5 = (arg9, arg10) =>
    Math.min(arg9[1], arg10[1]) - Math.max(arg9[0], arg10[0]),
  fn6 = (arg11) => {
    let local2 = String(arg11?.abstractId || "").match(/^PROF(20|30|40)-/);
    if (local2) return Number(local2[1]);
    let local3 = arg11?.bounds || arg11?.meshData?.bounds;
    if (!local3) return 30;
    let local4 = Math.round(local3.max[0] - local3.min[0]);
    return [20, 30, 40].includes(local4) ? local4 : 30;
  };
function fn7(arg12) {
  return arg12.entities
    .filter(
      (arg13) =>
        arg13.type === "component" &&
        !arg13.hidden &&
        arg12.definitions[arg13.componentId]?.kind === "profile" &&
        Number.isFinite(arg13.length) &&
        arg13.length > 0,
    )
    .map((arg14) => {
      let local5 = arg12.definitions[arg14.componentId],
        local6 = geometryCore_O(arg14, local5),
        local7 = [
          ...geometryCore_P(arg14, local5, 0, local6),
          ...geometryCore_P(arg14, local5, 1, local6),
        ];
      return {
        entity: arg14,
        def: local5,
        frame: local6,
        corners: local7,
        size: fn6(local5),
      };
    });
}
function fn8(arg15, arg16, arg17, arg18) {
  let local8 = arg18.clone().sub(arg17),
    local9 = numberValidation_parseLengthMm(local8.length());
  if (local9 < 10) throw Error("自动生成的侧纵梁长度不足 10 mm");
  let local10 = local8.normalize(),
    local11 = new THREE_2.Quaternion().setFromUnitVectors(
      new THREE_2.Vector3(0, 0, 1),
      local10,
    ),
    local12 = arg15.definitions[arg16];
  return {
    id: crypto.randomUUID(),
    type: "component",
    componentId: arg16,
    name: local12?.name || "铝型材",
    position: arg17.toArray().map((arg19) => Math.round(arg19 * 10000) / 10000),
    quaternion: local11.toArray(),
    length: local9,
    hidden: false,
    locked: false,
  };
}
function fn9(arg20, arg21) {
  let local13 = fn1(arg21.axes.u),
    local14 = fn1(arg21.axes.v),
    local15 = fn1(arg21.axes.n),
    local16 = fn7(arg20),
    local17 = new Map(local16.map((arg22) => [arg22.entity.id, arg22])),
    local18 = local17.get(arg21.profileIds[3]),
    local19 = local17.get(arg21.profileIds[1]),
    local20 =
      local18?.size ||
      local19?.size ||
      Math.round(arg21.borderWidths?.left || 30),
    local21 =
      local18?.entity.componentId ||
      local19?.entity.componentId ||
      local16[0]?.entity.componentId,
    fn18 = (arg23) => ({
      m: arg23,
      u: fn4(arg23.corners, local13),
      v: fn4(arg23.corners, local14),
      n: fn4(arg23.corners, local15),
    }),
    [local22, local23, local24, local25] = arg21.inner,
    local26 = local18
      ? fn4(local18.corners, local13)
      : [local22 - local20, local22],
    local27 = local19
      ? fn4(local19.corners, local13)
      : [local23, local23 + local20],
    local28 = (local26[0] + local26[1]) / 2,
    local29 = (local27[0] + local27[1]) / 2,
    local30 = arg21.plane,
    local31 = local18 ? fn4(local18.corners, local15)[0] : local30 - local20,
    local32 = local16
      .filter((arg24) => Math.abs(arg24.frame.axis.dot(value1)) > 0.999)
      .map(fn18),
    fn19 = (arg25) =>
      local32
        .filter(
          (arg26) =>
            arg26.m.entity.id !== local18?.entity.id &&
            arg26.m.entity.id !== local19?.entity.id,
        )
        .filter((arg27) =>
          fn3((arg27.u[0] + arg27.u[1]) / 2, arg25, Math.max(local20 * 0.6, 8)),
        )
        .filter(
          (arg28) =>
            fn5(arg28.v, [local24, local25]) >
            Math.min(100, (local25 - local24) * 0.3),
        )
        .filter((arg29) => arg29.n[1] < local31 - 120)
        .sort((arg30, arg31) => arg31.n[1] - arg30.n[1])[0] || null,
    local33 = fn19(local28),
    local34 = fn19(local29),
    local35 = local16
      .filter((arg32) => Math.abs(arg32.frame.axis.dot(local15)) > 0.999)
      .map(fn18),
    fn20 = (arg33) =>
      local35.filter(
        (arg34) =>
          fn3(
            (arg34.u[0] + arg34.u[1]) / 2,
            arg33,
            Math.max(local20 * 0.6, 8),
          ) &&
          arg34.n[1] <= local30 + 2 &&
          arg34.n[0] < local31 - 120,
      ),
    local36 = fn20(local28),
    local37 = fn20(local29),
    local38 = 500,
    local39 = null,
    local40 = false;
  if (local33 && local34 && fn3(local33.n[0], local34.n[0], 5)) {
    let local43 = Math.min(local33.n[0], local34.n[0]);
    ((local39 = Math.max(local33.n[1], local34.n[1])),
      (local38 = fn2(local30 - local43)),
      (local40 = true));
  } else {
    if (local33 || local34) {
      let local44 = local33 || local34;
      ((local39 = local44.n[1]),
        (local38 = fn2(local30 - local44.n[0])),
        (local40 = true));
    } else {
      if (local36.length || local37.length) {
        let local45 = [...local36, ...local37],
          local46 = Math.min(...local45.map((arg35) => arg35.n[0]));
        local38 = fn2(local30 - local46);
      }
    }
  }
  let local41 = Math.max(304, fn2(local38 - local20)),
    local42 = local39 !== null ? fn2(local31 - local39) : null;
  return {
    profileSize: local20,
    profileComponentId: local21,
    cabinetTotalDepth: local38,
    autoDepth: local41,
    hasRearPosts: local40,
    frontFaceN: local30,
    frontBackN: local31,
    rearFrontN: local39,
    maxRailSpan: local42,
    leftUCenter: local28,
    rightUCenter: local29,
    openingWidth: fn2(arg21.openingWidth),
    openingHeight: fn2(arg21.openingHeight),
  };
}
function fn10(arg36, arg37) {
  let local47 = [...geometryCore_J].reverse();
  for (let local48 of local47)
    if (local48 + 4 <= arg36 + 0.15 && local48 <= arg37 + 0.15) return local48;
  return null;
}
function fn11(arg38, arg39, arg40 = {}) {
  let local49 = arg40.kind === "aluminum-acrylic" ? "aluminum-acrylic" : "wood",
    local50 =
      Array.isArray(arg40.slotHeights) && arg40.slotHeights.length
        ? arg40.slotHeights
            .map((arg41) => fn2(Number(arg41) || 0))
            .filter((arg42) => arg42 > 0)
        : null,
    local51 = local50
      ? Math.max(1, Math.min(10, local50.length))
      : Math.max(1, Math.min(10, Math.round(Number(arg40.count) || 1))),
    local52 = fn9(arg38, arg39),
    local53 = local52.profileSize,
    local54 = fn1(arg39.axes.u),
    local55 = fn1(arg39.axes.v),
    local56 = fn1(arg39.axes.n),
    local57 = local56.clone().negate(),
    [local58, , local59, local60] = arg39.inner,
    local61 = fn2(arg39.openingWidth),
    fn21 = (arg43) =>
      Math.round(Math.max(0, Math.min(100, Number(arg43) || 0)) * 2) / 2,
    local62 = fn21(arg40.topGap ?? 5),
    local63 = fn21(arg40.bottomGap ?? 5),
    local64 = local51 > 1 ? fn21(arg40.interGap ?? 3) : 0,
    local65 = fn2(local59 + local63),
    local66 = fn2(local60 - local62),
    local67 = fn2(local66 - local65),
    local68 = fn2(local67 - local64 * (local51 - 1)),
    local69 = local49 === "aluminum-acrylic" ? 79 : 50,
    local70;
  if (local50 && local50.length === local51) {
    let local82 = local50.reduce((arg44, arg45) => arg44 + arg45, 0);
    if (Math.abs(local82 - local68) > 1 && local82 > 0) {
      local70 = local50.map((arg46) => fn2((arg46 / local82) * local68));
      let local83 = fn2(
        local68 - local70.reduce((arg47, arg48) => arg47 + arg48, 0),
      );
      local70[0] = fn2(local70[0] + local83);
    } else local70 = [...local50];
  } else {
    let local84 = fn2(local68 / local51);
    local70 = Array.from(
      {
        length: local51,
      },
      () => local84,
    );
    let local85 = fn2(
      local68 - local70.reduce((arg49, arg50) => arg49 + arg50, 0),
    );
    local70[local51 - 1] = fn2(local70[local51 - 1] + local85);
  }
  for (let local86 = 0; local86 < local70.length; local86++)
    if (local70[local86] < local69)
      throw Error(
        "第 " +
          (local86 + 1) +
          " 层抽屉高度 " +
          local70[local86] +
          " mm 不足最小要求 " +
          local69 +
          " mm，请调整高度或减少抽屉数量",
      );
  let local71 =
    arg40.depthMode === "custom"
      ? fn2(Number(arg40.customDepth))
      : local52.autoDepth;
  if (!Number.isFinite(local71) || local71 < 304)
    throw Error(
      "抽屉深度 " + (local71 || 0) + " mm 不足最小要求 304 mm，请增大抽屉深度",
    );
  let local72 = local71,
    local73 = Math.max(300, fn2(local72 - 20)),
    local74 = fn10(local72, local73);
  if (!local74)
    throw Error(
      "抽屉深度 " +
        local72 +
        " mm 无法匹配 300 mm 及以上的标准滑轨，请增大深度至 320 mm 以上",
    );
  let local75 =
      local52.maxRailSpan && local52.maxRailSpan >= 200
        ? local52.maxRailSpan
        : fn2(Math.max(local72 - local53, local74 + 20, 300)),
    local76 = [],
    local77 = [],
    local78 = local74,
    fn22 = (arg51, arg52) => {
      let local87 = fn7(arg38)
          .filter((arg53) => Math.abs(arg53.frame.axis.dot(local56)) > 0.999)
          .map((arg54) => ({
            m: arg54,
            u: fn4(arg54.corners, local54),
            v: fn4(arg54.corners, local55),
            n: fn4(arg54.corners, local56),
          }))
          .filter((arg55) =>
            fn3(
              (arg55.u[0] + arg55.u[1]) / 2,
              arg51,
              Math.max(local53 * 0.6, 8),
            ),
          )
          .filter(
            (arg56) =>
              arg56.n[1] <= local52.frontFaceN + 2 &&
              arg56.n[0] < local52.frontBackN - 120,
          ),
        local88 = arg52 - local53 / 2 + 0.5,
        local89 = arg52 + local53 / 2 - 0.5,
        local90 = local87
          .filter((arg57) => {
            let local94 = (arg57.v[0] + arg57.v[1]) / 2;
            return (
              Math.abs(local94 - arg52) <= 6 ||
              fn5(arg57.v, [local88, local89]) > 1
            );
          })
          .sort(
            (arg58, arg59) =>
              Math.abs((arg58.v[0] + arg58.v[1]) / 2 - arg52) -
              Math.abs((arg59.v[0] + arg59.v[1]) / 2 - arg52),
          )[0];
      if (local90) {
        let local95 = local90.m.frame.axis.dot(local57) > 0 ? "start" : "end";
        return {
          id: local90.m.entity.id,
          centerZ: (local90.v[0] + local90.v[1]) / 2,
          front: local95,
        };
      }
      if (!local52.profileComponentId)
        throw Error("无法识别框架型材型号，不能自动补齐滑轨侧纵梁");
      let local91 = local54
          .clone()
          .multiplyScalar(arg51)
          .addScaledVector(local55, arg52)
          .addScaledVector(local56, local52.frontBackN),
        local92 = local91.clone().addScaledVector(local57, local75),
        local93 = fn8(arg38, local52.profileComponentId, local91, local92);
      return (
        arg38.entities.push(local93),
        local76.push(local93.id),
        {
          id: local93.id,
          centerZ: arg52,
          front: "start",
        }
      );
    },
    local79 = new THREE_2.Quaternion().setFromRotationMatrix(
      new THREE_2.Matrix4().makeBasis(local54, local57, local55),
    ),
    local80 = local65,
    local81 = [];
  for (let local96 = 0; local96 < local51; local96++) {
    let local97 = local70[local96],
      local98 = fn2(local80),
      local99 = local96 === local51 - 1 ? local66 : fn2(local98 + local97);
    if (((local80 = fn2(local99 + local64)), local49 === "wood")) {
      let local100 = {
          ...(arg40.woodFields || {}),
        },
        local101 = local100.constructionMode || "five_board_mixed",
        local102 = 10,
        local103 = {
          kind: "wood",
          joinery: "tenon",
          version: 4,
          openingWidth: local61,
          openingHeight: local97,
          openingDepth: local72,
          boxDepth: local73,
          slideLength: local74,
          mountProfileSize: local53,
          railSetback: local53,
          autoDualBeam: true,
          centeredSideRails: true,
          boardThickness: local100.boardThickness ?? 18,
          boxMarginBottom: local100.boxMarginBottom ?? local102,
          boxMarginTop: local100.boxMarginTop ?? local102,
          ...local100,
          constructionMode: local101,
        },
        local104 = geometryCore_M(local103),
        local105 = Object.values(local104.definitions)[0],
        local106 = local105.meshData.parts.find(
          (arg60) =>
            arg60.role === "slide" &&
            arg60.drawerStage === "cabinet" &&
            arg60.side === "left",
        ),
        local107 = local106
          ? local106.positions.filter((arg61, arg62) => arg62 % 3 === 2)
          : [local97 * 0.45],
        local108 = (Math.min(...local107) + Math.max(...local107)) / 2,
        local109 = Math.max(
          local59 + local53 / 2,
          Math.min(local60 - local53 / 2, fn2(local98 + local108)),
        ),
        local110 = fn22(local52.leftUCenter, local109, local98, local99),
        local111 = fn22(
          local52.rightUCenter,
          local110.centerZ,
          local98,
          local99,
        ),
        local112 = (local110.centerZ + local111.centerZ) / 2,
        local113 = local105.bounds,
        local114 = local54
          .clone()
          .multiplyScalar(local58)
          .addScaledVector(local56, local52.frontFaceN),
        local115 = new THREE_2.Vector3(
          local113.min[0],
          local113.min[1],
          0,
        ).applyQuaternion(local79),
        local116 = local114.sub(local115);
      local116.z = fn2(local98);
      let local117 = arg38.definitions[local105.id];
      if (local117 && local117.meshHash !== local105.meshHash)
        throw Error("抽屉组件定义冲突");
      arg38.definitions[local105.id] = local105;
      let local118 = {
        ...local104.entities[0],
        id: crypto.randomUUID(),
        position: local116.toArray(),
        quaternion: local79.toArray(),
        drawer: {
          ...local104.entities[0].drawer,
          apertureId: arg39.id,
          slideSelection: "automatic",
        },
      };
      if (
        (arg38.entities.push(local118),
        local77.push(local118.id),
        arg40.handleStyleId && arg40.handleStyleId !== "none")
      ) {
        let local119 = hardwareCatalog_l(arg38, local118, {
          styleId: arg40.handleStyleId,
          color: arg40.handleColor || "silver",
        });
        local119 && local81.push(local119.id);
      }
      local78 = local104.dimensions.slideLength;
    } else {
      let local120 = Math.max(
          local59 + local53 / 2,
          Math.min(local60 - local53 / 2, fn2(local98 + 10)),
        ),
        local121 = fn22(local52.leftUCenter, local120, local98, local99),
        local122 = fn22(
          local52.rightUCenter,
          local121.centerZ,
          local98,
          local99,
        ),
        local123 = fn2((local121.centerZ + local122.centerZ) / 2 - 10),
        local124 = Math.max(72, fn2(local99 - local123)),
        local125 = fn2(local124 + 16),
        local126 = {
          kind: "aluminum-acrylic",
          version: 4,
          openingWidth: local61,
          openingHeight: local125,
          supportCount: Math.max(
            4,
            Math.min(40, Math.round(Number(arg40.supportCount) || 4)),
          ),
          sideClearance: 13,
          ...(arg40.front || {}),
        },
        local127 = geometryCore_Mb(arg38, local121.id, local122.id, {
          front: local121.front || "start",
          datum: local52.hasRearPosts ? "front-face" : "rail-end",
          openingHeight: local125,
          boxHeight: geometryCore_K(local126),
          sideClearance: 13,
        }),
        local128 = fn2(Math.min(local72, local127.frameDepth)),
        local129 = Math.max(300, fn2(local128 - 20)),
        local130 = null;
      for (let local132 of [...geometryCore_J].reverse())
        if (!(local132 + 4 > local128 + 0.15 || local132 > local129 + 0.15))
          try {
            let local133 = geometryCore_M({
                ...local126,
                openingDepth: local128,
                boxDepth: local129,
                slideLength: local132,
                mountProfileSize: local127.mountProfileSize,
                railSetback: local127.railSetback,
              }),
              local134 = Object.values(local133.definitions)[0],
              local135 = geometryCore_Mb(arg38, local121.id, local122.id, {
                front: local127.mount.front,
                datum: local127.mount.datum || "rail-end",
                slideLength: local132,
                openingDepth: local128,
                openingHeight: local133.dimensions.openingHeight,
                boxHeight: local133.dimensions.boxHeight,
                railSetback: local127.railSetback,
                mountingStations: geometryCore_Kb(local134),
                sideClearance: local133.dimensions.sideClearance,
              });
            local130 = {
              resolved: local133,
              mount: local135,
            };
            break;
          } catch (local136) {
            if (!/固定轨.*孔|安装孔|纵向孔/.test(local136.message))
              throw local136;
          }
      if (!local130)
        throw Error(
          "第 " +
            (local96 + 1) +
            " 个铝框抽屉深度 " +
            local128 +
            " mm 与侧纵梁孔位无法安装 300 mm 及以上标准滑轨",
        );
      for (let [local137, local138] of Object.entries(
        local130.resolved.definitions,
      )) {
        let local139 = arg38.definitions[local137];
        if (local139 && local139.meshHash !== local138.meshHash)
          throw Error("抽屉组件定义冲突");
        arg38.definitions[local137] = local138;
      }
      let local131 = {
        ...local130.resolved.entities[0],
        id: crypto.randomUUID(),
        position: local130.mount.position,
        quaternion: local130.mount.quaternion,
        mount: {
          ...local130.mount.mount,
          apertureId: arg39.id,
        },
        drawer: {
          ...local130.resolved.entities[0].drawer,
          apertureId: arg39.id,
          slideSelection: "automatic",
        },
      };
      if (
        (arg38.entities.push(local131),
        local77.push(local131.id),
        arg40.handleStyleId && arg40.handleStyleId !== "none")
      ) {
        let local140 = hardwareCatalog_l(arg38, local131, {
          styleId: arg40.handleStyleId,
          color: arg40.handleColor || "silver",
        });
        local140 && local81.push(local140.id);
      }
      local78 = local130.resolved.dimensions.slideLength;
    }
  }
  return {
    drawerIds: local77,
    handleIds: local81,
    createdRailIds: local76,
    slideLength: local78,
    openingDepth: local72,
    boxDepth: local73,
    count: local51,
    slotHeights: local70,
    cabinetTotalDepth: local52.cabinetTotalDepth,
    profileSize: local53,
  };
}
var value2 = [
    ["six_board_open", "六板 · 明榫"],
    ["six_board_hidden", "六板 · 暗榫（插件已关闭自动生成）"],
    ["five_board_mixed", "五板 · 抽面直连"],
  ],
  value3 = [
    ["none", "普通抽面"],
    ["top_notch", "顶部扣手缺口"],
    ["slot_150x40", "贯通手孔"],
    ["bevel_45", "45° 斜切"],
    ["push_to_open", "按压开启"],
  ];
function fn12(
  arg63,
  arg64,
  { allowProduction: arg65 = false, form: arg66 = null } = {},
) {
  let fn23 = (arg67) =>
    (arg66 || arg63.closest?.("form"))?.elements?.[arg67] ||
    arg63.querySelector('[name="' + arg67 + '"]');
  if (arg65) {
    let local143 = arg64(
      "select",
      {
        name: "productionRecipe",
        "aria-label": "生产板件核验预设",
      },
      arg64("option", {
        value: "",
        text: "按当前参数生成 · 插件规则轮廓",
      }),
      arg64("option", {
        value: "marine-v4-open-500-notch",
        text: "插件核验预设 · 500 × 220 × 450，15 mm，顶部缺口",
      }),
      arg64("option", {
        value: "marine-v4-open-650",
        text: "插件核验预设 · 650 × 280 × 550，18 mm，普通抽面",
      }),
    );
    ((local143.onchange = () => {
      let local144 = {
        "marine-v4-open-500-notch": {
          openingWidth: 500,
          openingHeight: 220,
          openingDepth: 454,
          slideLength: 450,
          boardThickness: 15,
          handleStyle: "top_notch",
        },
        "marine-v4-open-650": {
          openingWidth: 650,
          openingHeight: 280,
          openingDepth: 554,
          slideLength: 550,
          boardThickness: 18,
          handleStyle: "none",
        },
      }[local143.value];
      if (!local144) return;
      for (let [local147, local148] of Object.entries(local144)) {
        let local149 = fn23(local147);
        local147 !== "openingWidth" && local149 && (local149.value = local148);
      }
      let local145 = fn23("constructionMode"),
        local146 = fn23("handleStyle");
      (local145 && (local145.value = "six_board_open"),
        local146?.dispatchEvent(
          new Event("change", {
            bubbles: true,
          }),
        ));
    }),
      arg63.append(
        arg64(
          "label",
          {},
          arg64("span", {
            text: "生产板件核验预设",
          }),
          local143,
        ),
      ));
  }
  for (let [local150, local151, local152] of [
    ["constructionMode", "板件结构", value2],
    ["handleStyle", "免拉手方式", value3],
  ]) {
    let local153 = arg64("select", {
      name: local150,
      "aria-label": local151,
    });
    for (let [local155, local156] of local152)
      local153.append(
        arg64("option", {
          value: local155,
          text: local156,
          ...(local155 === "six_board_hidden"
            ? {
                disabled: "",
              }
            : {}),
        }),
      );
    let local154 = arg64(
      "label",
      {},
      arg64("span", {
        text: local151,
      }),
      local153,
    );
    (local150 === "handleStyle" && (local154.hidden = true),
      arg63.append(local154));
  }
  let local141 = arg64("div", {
    class: "drawer-handle-cards",
    role: "group",
    "aria-label": "免拉手方式",
  });
  for (let [local157, local158] of value3)
    local141.append(
      arg64(
        "button",
        {
          type: "button",
          class: "drawer-handle-card",
          "data-handle-card": local157,
          "aria-pressed": "false",
          onclick: () => {
            let local159 = fn23("handleStyle");
            local159 &&
              ((local159.value = local157),
              local159.dispatchEvent(
                new Event("change", {
                  bubbles: true,
                }),
              ));
          },
        },
        arg64("span", {
          class: "drawer-handle-visual",
          "data-handle-visual": local157,
          "aria-hidden": "true",
        }),
        arg64("span", {
          text: local158,
        }),
      ),
    );
  arg63.append(local141);
  let local142 = [
    ["boardThickness", "海洋板厚度", 18, 9, 36],
    ["boxMarginTop", "抽面高出侧板", 10, 0, 120],
    ["boxMarginBottom", "底板距抽面下沿", 10, 0, 120],
    ["handleNotchWidth", "顶部缺口宽度", 80, 10, 500],
    ["handleNotchDepth", "顶部缺口深度", 35, 5, 100],
    ["handleNotchCenterOffset", "顶部缺口中心偏移", 0, -500, 500],
    ["handleNotchRadius", "顶部缺口圆角", 10, 0, 50],
    ["handleSlotWidth", "贯通手孔宽度", 150, 40, 500],
    ["handleSlotHeight", "贯通手孔高度", 40, 15, 100],
    ["handleSlotTopOffset", "手孔上边距", 20, 5, 100],
    ["handleBevelSize", "45° 切削尺寸", 6, 1, 20],
    ["bevelInnerFrontTopSetback", "内前板上沿下移", 30, 0, 100],
    ["pushToOpenGap", "按压开启前缝", 2.5, 0.5, 10],
  ];
  for (let [local160, local161, local162, local163, local164] of local142) {
    let local165 = arg64(
      "label",
      {
        "data-wood-field": local160,
      },
      arg64("span", {
        text: local161 + "（mm）",
      }),
      arg64("input", {
        name: local160,
        type: "number",
        value: local162,
        min: local163,
        max: local164,
        step: "any",
      }),
    );
    arg63.append(local165);
  }
  let fn24 = () => {
    let local166 = fn23("constructionMode"),
      local167 = fn23("handleStyle");
    if (!local166 || !local167) return;
    let local168 = local166.value,
      local169 = local167.querySelector('[value="bevel_45"]');
    (local169 && (local169.disabled = local168 === "five_board_mixed"),
      local168 === "five_board_mixed" &&
        local167.value === "bevel_45" &&
        (local167.value = "none"));
    let local170 = local167.value;
    for (let local173 of local141.children)
      ((local173.disabled =
        local173.dataset.handleCard === "bevel_45" &&
        local168 === "five_board_mixed"),
        local173.classList.toggle(
          "active",
          local173.dataset.handleCard === local170,
        ),
        local173.setAttribute(
          "aria-pressed",
          String(local173.dataset.handleCard === local170),
        ));
    let local171 =
        {
          top_notch: [
            "handleNotchWidth",
            "handleNotchDepth",
            "handleNotchCenterOffset",
            "handleNotchRadius",
          ],
          slot_150x40: [
            "handleSlotWidth",
            "handleSlotHeight",
            "handleSlotTopOffset",
          ],
          bevel_45: ["handleBevelSize", "bevelInnerFrontTopSetback"],
          push_to_open: ["pushToOpenGap"],
        }[local170] || [],
      local172 = ["boardThickness", "boxMarginTop", "boxMarginBottom"];
    for (let local174 of arg63.querySelectorAll("[data-wood-field]"))
      ((local174.hidden =
        !local172.includes(local174.dataset.woodField) &&
        !local171.includes(local174.dataset.woodField)),
        (local174.querySelector("input").disabled = local174.hidden));
  };
  (fn23("handleStyle")?.addEventListener("change", fn24),
    fn23("constructionMode")?.addEventListener("change", fn24),
    fn24());
}
function fn13(arg68) {
  let local175 = {
    constructionMode: arg68.constructionMode,
    boardThickness: numberValidation_parseLengthMm(arg68.boardThickness ?? 18),
    boxMarginTop:
      Math.round(
        Math.max(0, Math.min(120, Number(arg68.boxMarginTop ?? 10) || 0)) * 2,
      ) / 2,
    boxMarginBottom:
      Math.round(
        Math.max(0, Math.min(120, Number(arg68.boxMarginBottom ?? 10) || 0)) *
          2,
      ) / 2,
    handleStyle: arg68.handleStyle,
  };
  arg68.productionRecipe &&
    ((local175.productionRecipe = arg68.productionRecipe),
    (local175.bottomThickness = local175.boardThickness));
  let local176 =
    {
      top_notch: [
        "handleNotchWidth",
        "handleNotchDepth",
        "handleNotchCenterOffset",
        "handleNotchRadius",
      ],
      slot_150x40: [
        "handleSlotWidth",
        "handleSlotHeight",
        "handleSlotTopOffset",
      ],
      bevel_45: ["handleBevelSize", "bevelInnerFrontTopSetback"],
      push_to_open: ["pushToOpenGap"],
    }[local175.handleStyle] || [];
  for (let local177 of local176)
    local175[local177] = numberValidation_parseLengthMm(arg68[local177], {
      min: local177 === "handleNotchCenterOffset" ? -1000000 : 0,
    });
  return local175;
}
var value4 = "drawer-opening-dialog",
  value5 = "http://www.w3.org/2000/svg";
function fn14(arg69, arg70 = null, arg71 = null, arg72 = null) {
  let local178 = appLogger_m("input", {
    name: "frontEnabled",
    type: "checkbox",
    value: "true",
  });
  local178.checked = !!arg70;
  let local179 = appLogger_m(
      "select",
      {
        name: "frontMode",
      },
      appLogger_m("option", {
        value: "overhang",
        text: "分别设置四边伸出",
      }),
      appLogger_m("option", {
        value: "size",
        text: "设置抽面宽高（居中）",
      }),
    ),
    local180 = appLogger_m("div"),
    local181 = appLogger_m("div");
  for (let [local183, local184] of [
    ["left", "左"],
    ["right", "右"],
    ["top", "上"],
    ["bottom", "下"],
  ])
    local180.append(
      appLogger_m(
        "label",
        {},
        appLogger_m("span", {
          text: "抽面" + local184 + "伸出（mm）",
        }),
        appLogger_m("input", {
          name: "front" + local183,
          type: "number",
          value: arg70?.[local183] ?? 0,
          min: -100,
          max: 500,
          step: 0.5,
          required: "",
        }),
      ),
    );
  for (let [local185, local186, local187] of [
    [
      "Width",
      "宽",
      arg71 === null ? "" : arg71 + (arg70?.left || 0) + (arg70?.right || 0),
    ],
    [
      "Height",
      "高",
      arg72 === null ? "" : arg72 + (arg70?.top || 0) + (arg70?.bottom || 0),
    ],
  ])
    local181.append(
      appLogger_m(
        "label",
        {},
        appLogger_m("span", {
          text: "抽面" + local186 + "（mm）",
        }),
        appLogger_m("input", {
          name: "front" + local185,
          type: "number",
          value: local187,
          min: 60,
          max: local185 === "Width" ? 2100 : 1100,
          step: 0.5,
        }),
      ),
    );
  let local182 = appLogger_m("div");
  ((local179.onchange = () => {
    ((local181.hidden = local179.value !== "size"),
      (local180.hidden = local179.value === "size"));
    for (let local188 of local181.querySelectorAll("input"))
      ((local188.disabled = !local178.checked || local179.value !== "size"),
        (local188.required = local178.checked && local179.value === "size"));
    for (let local189 of local180.querySelectorAll("input"))
      local189.disabled = !local178.checked || local179.value === "size";
  }),
    (local178.onchange = () => {
      ((local182.hidden = !local178.checked), local179.onchange());
    }),
    local178.onchange(),
    local182.append(
      appLogger_m(
        "label",
        {},
        appLogger_m("span", {
          text: "独立抽面尺寸方式",
        }),
        local179,
      ),
      local180,
      local181,
      appLogger_m("p", {
        class: "muted",
        text: "抽面为独立 2020 四边框加亚克力嵌板，通过四处跨接钢板连到盒体前框；宽高方式按盒体居中，四边伸出方式可偏置。",
      }),
    ),
    arg69.append(
      appLogger_m(
        "label",
        {
          class: "board-surface-check",
        },
        local178,
        appLogger_m("span", {
          text: "添加独立抽面",
        }),
      ),
      local182,
    ));
}
function fn15(arg73) {
  return arg73.frontEnabled
    ? arg73.frontMode === "size"
      ? {
          frontWidth: Number(arg73.frontWidth),
          frontHeight: Number(arg73.frontHeight),
        }
      : {
          front: {
            left: Number(arg73.frontleft),
            right: Number(arg73.frontright),
            top: Number(arg73.fronttop),
            bottom: Number(arg73.frontbottom),
          },
        }
    : {};
}
async function openDrawerDialog(arg74) {
  (arg74.input.activate("drawer", {
    mode: "opening",
  }),
    arg74.ui.message(
      "抽屉工具已开启：点击柜体蓝色开口块中的“＋”标记，设置抽屉材质、数量与深度（缺滑轨型材会自动补齐）。Esc 退出。",
    ));
}
function fn16(arg75) {
  let local190 = arg75.viewport,
    local191 = appLogger_m("div", {
      class: "door-opening-markers",
    });
  local190.el.append(local191);
  let local192 = document.createElementNS(value5, "svg");
  ((local192.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;"),
    local191.append(local192));
  let local193 = appLogger_m("div", {
    style: "position:absolute;inset:0;pointer-events:none;",
  });
  local191.append(local193);
  let local194 = [],
    local195 = [],
    local196 = [],
    local197 = null,
    local198 = "",
    local199 = 0,
    local200 = null,
    local201 = 0,
    local202 = true,
    fn25 = (arg76) =>
      arg75.doc.state.entities.some(
        (arg77) =>
          arg77.mount?.apertureId === arg76.id ||
          arg77.drawer?.apertureId === arg76.id,
      ),
    fn26 = (arg78) => {
      let local203 = new THREE.Vector3(...arg78.center),
        local204 = local190.project(local203);
      if (
        new THREE.Vector3(...arg78.axes.n).dot(
          local190.camera.position.clone().sub(local203).normalize(),
        ) < 0.25 ||
        local204.z < -1 ||
        local204.z > 1 ||
        local204.x < 0 ||
        local204.y < 0 ||
        local204.x > local190.el.clientWidth ||
        local204.y > local190.el.clientHeight
      )
        return null;
      let local205 = local190.hit(local204.x, local204.y),
        local206 = local190.camera.position.distanceTo(local203);
      return local205 &&
        local205.distance + 2 < local206 &&
        !arg78.profileIds.includes(local205.object.userData.entityId)
        ? null
        : local204;
    },
    fn27 = (arg79) => {
      let local207 = new THREE.Vector3(...arg79.position),
        local208 = new THREE.Vector3(...arg79.axes.u),
        local209 = new THREE.Vector3(...arg79.axes.v),
        local210 = arg79.openingWidth,
        local211 = arg79.openingHeight;
      return [
        local207.clone(),
        local207.clone().addScaledVector(local208, local210),
        local207
          .clone()
          .addScaledVector(local208, local210)
          .addScaledVector(local209, local211),
        local207.clone().addScaledVector(local209, local211),
      ];
    },
    fn28 = () => {
      let local212 = [
        ...local190.camera.position.toArray(),
        ...local190.camera.quaternion.toArray(),
      ].join(",");
      if (
        (local212 !== local198 && (local202 = true),
        local197 === arg75.doc.state && local212 === local198 && !local202)
      ) {
        local199 = requestAnimationFrame(fn28);
        return;
      }
      if (
        ((local198 = local212),
        local197 !== arg75.doc.state || performance.now() - local201 > 120)
      ) {
        ((local197 = arg75.doc.state),
          (local201 = performance.now()),
          (local202 = false),
          (local194 = profilePlacementSolver_findProfilePlacementCandidates(
            local197,
            {
              cameraPosition: local190.camera.position.toArray(),
              minHeight: 50,
            },
          ).filter((arg80) => !fn25(arg80))));
        let local213 = local194
            .filter((arg81) => Math.abs(arg81.axes.n[1]) > 0.5)
            .map((arg82) => arg82.center[1]),
          local214 = local213.length
            ? (Math.min(...local213) + Math.max(...local213)) / 2
            : 0,
          local215 = local213.length
            ? Math.max(...local213) - Math.min(...local213)
            : 0;
        (local192.replaceChildren(),
          local193.replaceChildren(),
          (local195 = []),
          (local196 = []));
        for (let local216 of local194) {
          let local217 = Math.abs(local216.axes.n[0]) > 0.5,
            local218 =
              !local217 && local215 > 80 && local216.center[1] > local214,
            local219 = local217
              ? {
                  stroke: "#059669",
                  fill: "rgba(5,150,105,0.06)",
                  hoverFill: "rgba(5,150,105,0.18)",
                  text: "#047857",
                  dash: "6 4",
                }
              : local218
                ? {
                    stroke: "#ea580c",
                    fill: "rgba(234,88,12,0.04)",
                    hoverFill: "rgba(234,88,12,0.14)",
                    text: "#c2410c",
                    dash: "5 5",
                  }
                : {
                    stroke: "#2563eb",
                    fill: "rgba(37,99,235,0.10)",
                    hoverFill: "rgba(37,99,235,0.22)",
                    text: "#1d4ed8",
                    dash: "7 4",
                  },
            local220 = document.createElementNS(value5, "polygon");
          (local220.setAttribute("fill", local219.fill),
            local220.setAttribute("stroke", local219.stroke),
            local220.setAttribute("stroke-width", local218 ? "1.4" : "2"),
            local220.setAttribute("stroke-dasharray", local219.dash),
            (local220.style.pointerEvents = "auto"),
            (local220.style.cursor = "pointer"),
            local220.addEventListener("pointerenter", () =>
              local220.setAttribute("fill", local219.hoverFill),
            ),
            local220.addEventListener("pointerleave", () =>
              local220.setAttribute("fill", local219.fill),
            ),
            local220.addEventListener("click", () => fn30(local216)),
            local192.append(local220),
            local195.push(local220));
          let local221 = appLogger_m(
            "button",
            {
              type: "button",
              class: "door-opening-marker",
              style:
                "pointer-events:auto;background:rgba(255,255,255,0.88);border:1px dashed " +
                local219.stroke +
                ";color:" +
                local219.text +
                ";padding:3px 8px;min-width:0;box-shadow:0 2px 6px rgba(15,23,42,0.08);",
              "aria-label":
                "放置抽屉 " +
                local216.openingWidth +
                "×" +
                local216.openingHeight +
                " 毫米",
              "data-drawer-aperture-id": local216.id,
              onclick: () => fn30(local216),
            },
            appLogger_m("span", {
              text: "＋",
            }),
            appLogger_m("small", {
              text: local216.openingWidth + "×" + local216.openingHeight,
            }),
          );
          (local221.addEventListener("pointerenter", () =>
            local220.setAttribute("fill", local219.hoverFill),
          ),
            local221.addEventListener("pointerleave", () =>
              local220.setAttribute("fill", local219.fill),
            ),
            local193.append(local221),
            local196.push(local221));
        }
      }
      for (let local222 = 0; local222 < local194.length; local222++) {
        let local223 = local194[local222],
          local224 = local196[local222],
          local225 = local195[local222],
          local226 = fn26(local223),
          local227 = !local226 || !!local200;
        if (((local224.hidden = local227), local227)) {
          local225.setAttribute("display", "none");
          continue;
        }
        ((local224.style.left = local226.x + "px"),
          (local224.style.top = local226.y + "px"));
        let local228 = fn27(local223).map((arg83) => local190.project(arg83));
        local228.every(
          (arg84) =>
            Number.isFinite(arg84.x) &&
            Number.isFinite(arg84.y) &&
            arg84.z >= -1 &&
            arg84.z <= 1,
        )
          ? (local225.removeAttribute("display"),
            local225.setAttribute(
              "points",
              local228
                .map((arg85) => arg85.x.toFixed(1) + "," + arg85.y.toFixed(1))
                .join(" "),
            ))
          : local225.setAttribute("display", "none");
      }
      local199 = requestAnimationFrame(fn28);
    },
    fn29 = (arg86, arg87) => {
      local190.setRay(arg86, arg87);
      let local229 = local190.ray.ray;
      return local194
        .map((arg88) => {
          let local230 = new THREE.Vector3(...arg88.axes.n),
            local231 = new THREE.Vector3(...arg88.position),
            local232 = local229.intersectPlane(
              new THREE.Plane().setFromNormalAndCoplanarPoint(
                local230,
                local231,
              ),
              new THREE.Vector3(),
            );
          if (!local232) return null;
          let local233 = local229.origin.distanceTo(local232),
            local234 = local232.clone().sub(local231),
            local235 = local234.dot(new THREE.Vector3(...arg88.axes.u)),
            local236 = local234.dot(new THREE.Vector3(...arg88.axes.v));
          return local235 < 0 ||
            local235 > arg88.openingWidth ||
            local236 < 0 ||
            local236 > arg88.openingHeight
            ? null
            : fn26(arg88)
              ? {
                  opening: arg88,
                  distance: local233,
                }
              : null;
        })
        .filter(Boolean)
        .sort((arg89, arg90) => arg89.distance - arg90.distance)[0]?.opening;
    },
    fn30 = (arg91) => {
      if (local200 || fn25(arg91)) return;
      let local237 = arg75.doc.state,
        local238 = fn9(local237, arg91),
        local239 = projectIdentity_readProjectMemo(arg75.doc, value4) || {},
        fn31 = (arg92) => Math.round(Number(arg92) * 2) / 2,
        local240 =
          local239.kind === "aluminum-acrylic" ? "aluminum-acrylic" : "wood",
        local241 = local239.depthMode === "custom" ? "custom" : "auto",
        local242 =
          Number.isFinite(Number(local239.customDepth)) &&
          Number(local239.customDepth) >= 304
            ? Number(local239.customDepth)
            : local238.autoDepth,
        local243 =
          Number.isFinite(Number(local239.topGap)) &&
          Number(local239.topGap) >= 0
            ? Number(local239.topGap)
            : 5,
        local244 =
          Number.isFinite(Number(local239.bottomGap)) &&
          Number(local239.bottomGap) >= 0
            ? Number(local239.bottomGap)
            : 5,
        local245 =
          Number.isFinite(Number(local239.interGap)) &&
          Number(local239.interGap) >= 0
            ? Number(local239.interGap)
            : 3,
        local246 = local239.handleStyleId || "none",
        local247 = local239.handleColor === "black" ? "black" : "silver",
        fn32 = () => (local240 === "aluminum-acrylic" ? 79 : 50),
        fn33 = (arg93) =>
          Math.max(
            50,
            fn31(
              local238.openingHeight -
                local243 -
                local244 -
                (arg93 > 1 ? local245 * (arg93 - 1) : 0),
            ),
          ),
        fn34 = () =>
          Math.max(
            1,
            Math.min(
              10,
              Math.floor(
                (local238.openingHeight - local243 - local244 + local245) /
                  (fn32() + local245),
              ) || 1,
            ),
          ),
        fn35 = (arg94) => {
          let local294 = fn33(arg94),
            local295 = fn31(local294 / arg94),
            local296 = Array.from(
              {
                length: arg94,
              },
              () => local295,
            ),
            local297 = fn31(
              local294 - local296.reduce((arg95, arg96) => arg95 + arg96, 0),
            );
          return ((local296[0] = fn31(local296[0] + local297)), local296);
        },
        local248 = Math.max(
          1,
          Math.min(fn34(), Math.round(Number(local239.count) || 1)),
        ),
        local249 = fn35(local248),
        local250 = 0,
        fn36 = () => {
          let local298 = local249.length,
            local299 = fn33(local298),
            local300 = fn32(),
            local301 = local249.reduce((arg97, arg98) => arg97 + arg98, 0) || 1;
          if (Math.abs(local301 - local299) > 0.5) {
            local249 = local249.map((arg99) =>
              Math.max(local300, fn31((arg99 / local301) * local299)),
            );
            let local302 = fn31(
              local299 -
                local249.reduce((arg100, arg101) => arg100 + arg101, 0),
            );
            for (
              let local303 = 0;
              local303 < local298 && Math.abs(local302) >= 0.5;
              local303++
            ) {
              let local304 = fn31(local249[local303] + local302);
              local304 >= local300 &&
                ((local249[local303] = local304), (local302 = 0));
            }
          }
          local250 >= local298 && (local250 = local298 - 1);
        },
        local251 = appLogger_m("form", {
          class: "yj-dialog-fill",
          style:
            "display:flex;flex-direction:column;gap:10px;width:100%;box-sizing:border-box;",
        }),
        local252 = appLogger_m("p", {
          class: "board-surface-status error",
          hidden: "",
        }),
        local253 = appLogger_m(
          "div",
          {
            style:
              "display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;padding:8px 12px;border-radius:9px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12.5px;color:#334155;font-variant-numeric:tabular-nums;",
          },
          appLogger_m("strong", {
            style: "color:#0f172a;",
            text:
              "开口 " +
              local238.openingWidth +
              " × " +
              local238.openingHeight +
              " mm",
          }),
          appLogger_m("span", {
            text: "" + local238.profileSize + local238.profileSize + " 框架",
          }),
          appLogger_m("span", {
            text: "柜深 " + local238.cabinetTotalDepth + " mm",
          }),
          appLogger_m("span", {
            style: "color:#1d6ce0;font-weight:600;",
            text: "默认抽深 " + local238.autoDepth + " mm",
          }),
        ),
        local254 = appLogger_m("div", {
          class: "yj-fill-grid",
          style:
            "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:12px;align-items:stretch;width:100%;box-sizing:border-box;",
        }),
        local255 = appLogger_m("div", {
          class: "yj-fill-col",
          style: "display:flex;flex-direction:column;gap:8px;min-width:0;",
        }),
        local256 = appLogger_m("div", {
          style: "display:flex;flex-wrap:wrap;gap:5px;align-items:center;",
        }),
        fn37 = (arg102, arg103) =>
          appLogger_m("button", {
            type: "button",
            text: arg102,
            onclick: arg103,
            style:
              "padding:5px 9px;font-size:12px;font-weight:600;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#1e293b;cursor:pointer;white-space:nowrap;",
          }),
        local257 = fn37("+ 加一抽", () => {
          local249.length >= 10 ||
            local249.length >= fn34() ||
            ((local249 = fn35(local249.length + 1)),
            (local250 = local249.length - 1),
            fn43());
        }),
        local258 = fn37("- 删一抽", () => {
          local249.length <= 1 ||
            ((local249 = fn35(local249.length - 1)),
            (local250 = Math.min(local250, local249.length - 1)),
            fn43());
        }),
        local259 = fn37("均分高度", () => {
          ((local249 = fn35(local249.length)), fn43());
        }),
        local260 = fn37("下大上小", () => {
          let local305 = local249.length;
          if (local305 <= 1) return;
          let local306 = fn33(local305),
            local307 = fn32(),
            local308 = Array.from(
              {
                length: local305,
              },
              (arg104, arg105) => local305 - arg105 + 0.6,
            ),
            local309 = local308.reduce((arg106, arg107) => arg106 + arg107, 0);
          local249 = local308.map((arg108) =>
            Math.max(
              local307,
              Math.round(((arg108 / local309) * local306) / 5) * 5,
            ),
          );
          let local310 = fn31(
            local306 - local249.reduce((arg109, arg110) => arg109 + arg110, 0),
          );
          ((local249[0] = Math.max(local307, fn31(local249[0] + local310))),
            fn43());
        }),
        local261 = appLogger_m("span", {
          style:
            "margin-left:auto;font-size:12px;font-weight:600;color:#1d6ce0;font-variant-numeric:tabular-nums;",
        });
      local256.append(local257, local258, local259, local260, local261);
      let local262 = appLogger_m("div", {
          class: "yj-fill-stage",
          style:
            "position:relative;border:1px solid #cbd5e1;border-radius:10px;background:#ffffff;overflow:hidden;user-select:none;min-height:320px;",
        }),
        local263 = document.createElement("canvas");
      ((local263.width = 380),
        (local263.height = 360),
        (local263.style.cssText =
          "width:100%;height:100%;min-height:320px;display:block;cursor:default;"),
        local262.append(local263),
        local255.append(local256, local262));
      let local264 = {
          rects: [],
          handles: [],
          scale: 1,
        },
        fn38 = () => {
          let local311 = local262.clientWidth || 380,
            local312 = local262.clientHeight || 360;
          (local263.width !== local311 || local263.height !== local312) &&
            ((local263.width = local311), (local263.height = local312));
          let local313 = local263.getContext("2d");
          (local313.clearRect(0, 0, local311, local312),
            (local313.fillStyle = "#f8fafc"),
            local313.fillRect(0, 0, local311, local312));
          let local314 = 46,
            local315 = 22,
            local316 = 28,
            local317 = 22,
            local318 = Math.max(80, local311 - local314 - local315),
            local319 = Math.max(120, local312 - local316 - local317),
            local320 = Math.min(
              local318 / Math.max(200, local238.openingWidth),
              local319 / Math.max(100, local238.openingHeight),
            ),
            local321 = Math.max(
              110,
              Math.min(local318, local238.openingWidth * local320),
            ),
            local322 = local238.openingHeight * local320,
            local323 = local314 + (local318 - local321) / 2,
            local324 = local316 + (local319 - local322) / 2,
            fn44 = (arg111) =>
              local324 + (local238.openingHeight - arg111) * local320;
          ((local313.fillStyle = "#ffffff"),
            local313.fillRect(local323, local324, local321, local322),
            (local313.strokeStyle = "#334155"),
            (local313.lineWidth = 1.8),
            local313.strokeRect(local323, local324, local321, local322),
            (local313.fillStyle = "#334155"),
            (local313.font = '600 11px "Microsoft YaHei UI",sans-serif'),
            (local313.textAlign = "center"),
            local313.fillText(
              local238.openingWidth + " mm",
              local323 + local321 / 2,
              local324 - 9,
            ),
            local313.save(),
            local313.translate(local323 - 16, local324 + local322 / 2),
            local313.rotate(-Math.PI / 2),
            local313.fillText(local238.openingHeight + " mm", 0, 0),
            local313.restore());
          let local325 = [],
            local326 = [],
            local327 = local244;
          for (let local328 = 0; local328 < local249.length; local328++) {
            let local329 = local249[local328],
              local330 = fn44(local327 + local329),
              local331 = fn44(local327),
              local332 = Math.max(14, local331 - local330),
              local333 = local323 + 4,
              local334 = local321 - 8,
              local335 = local328 === local250,
              local336 = local329 < fn32();
            if (
              ((local313.fillStyle = local336
                ? "rgba(239,68,68,0.14)"
                : local240 === "aluminum-acrylic"
                  ? local335
                    ? "rgba(29,108,224,0.16)"
                    : "rgba(203,213,225,0.28)"
                  : local335
                    ? "rgba(29,108,224,0.14)"
                    : "rgba(184,147,100,0.18)"),
              (local313.strokeStyle = local336
                ? "#dc2626"
                : local335
                  ? "#1d6ce0"
                  : "#64748b"),
              (local313.lineWidth = local335 ? 2 : 1),
              local313.fillRect(local333, local330, local334, local332),
              local313.strokeRect(
                local333 + 0.5,
                local330 + 0.5,
                local334 - 1,
                local332 - 1,
              ),
              local246 !== "none")
            ) {
              local313.fillStyle = "#475569";
              let local338 = Math.min(local334 * 0.36, 36);
              local313.fillRect(
                local333 + local334 / 2 - local338 / 2,
                local330 + local332 / 2 - 2,
                local338,
                4,
              );
            }
            ((local313.fillStyle = local336
              ? "#dc2626"
              : local335
                ? "#1d4ed8"
                : "#0f172a"),
              (local313.font = '600 11.5px "Microsoft YaHei UI",sans-serif'),
              (local313.textAlign = "center"));
            let local337 =
              local330 + local332 / 2 + (local246 !== "none" ? -6 : 4);
            if (
              (local313.fillText(
                "第 " + (local328 + 1) + " 抽 · " + local329 + " mm",
                local333 + local334 / 2,
                Math.max(local330 + 12, local337),
              ),
              local325.push({
                idx: local328,
                x: local333,
                y: local330,
                w: local334,
                h: local332,
              }),
              local328 < local249.length - 1)
            ) {
              let local339 = fn44(local327 + local329 + local245 / 2);
              ((local313.fillStyle = "#1d6ce0"),
                local313.beginPath(),
                local313.roundRect(
                  local323 + local321 / 2 - 22,
                  local339 - 3,
                  44,
                  6,
                  3,
                ),
                local313.fill(),
                local326.push({
                  lowerIdx: local328,
                  upperIdx: local328 + 1,
                  y: local339,
                  x0: local323,
                  x1: local323 + local321,
                }));
            }
            local327 += local329 + local245;
          }
          if (local243 >= 1) {
            let local340 = fn44(local238.openingHeight - local243);
            local340 - local324 >= 10 &&
              ((local313.fillStyle = "rgba(245,158,11,0.12)"),
              local313.fillRect(
                local323 + 1,
                local324 + 1,
                local321 - 2,
                local340 - local324 - 1,
              ),
              (local313.fillStyle = "#b45309"),
              (local313.font = '600 10px "Microsoft YaHei UI",sans-serif'),
              (local313.textAlign = "center"),
              local313.fillText(
                "上距边 " + local243 + " mm",
                local323 + local321 / 2,
                local324 + (local340 - local324) / 2 + 3.5,
              ));
          }
          if (local244 >= 1) {
            let local341 = fn44(local244);
            local324 + local322 - local341 >= 10 &&
              ((local313.fillStyle = "rgba(245,158,11,0.12)"),
              local313.fillRect(
                local323 + 1,
                local341,
                local321 - 2,
                local324 + local322 - local341 - 1,
              ),
              (local313.fillStyle = "#b45309"),
              (local313.font = '600 10px "Microsoft YaHei UI",sans-serif'),
              (local313.textAlign = "center"),
              local313.fillText(
                "下距边 " + local244 + " mm",
                local323 + local321 / 2,
                local341 + (local324 + local322 - local341) / 2 + 3.5,
              ));
          }
          local264 = {
            rects: local325,
            handles: local326,
            scale: local320,
          };
        },
        local265 = null,
        fn39 = (arg112) => {
          let local342 = local263.getBoundingClientRect();
          return {
            x:
              (arg112.clientX - local342.left) *
              (local263.width / local342.width),
            y:
              (arg112.clientY - local342.top) *
              (local263.height / local342.height),
          };
        };
      (local263.addEventListener("pointerdown", (arg113) => {
        let local343 = fn39(arg113),
          local344 = local264.handles.find(
            (arg114) =>
              Math.abs(local343.y - arg114.y) <= 9 &&
              local343.x >= arg114.x0 &&
              local343.x <= arg114.x1,
          );
        if (local344) {
          ((local265 = {
            ...local344,
            startY: local343.y,
            origLower: local249[local344.lowerIdx],
            origUpper: local249[local344.upperIdx],
          }),
            local263.setPointerCapture(arg113.pointerId));
          return;
        }
        let local345 = local264.rects.find(
          (arg115) =>
            local343.x >= arg115.x &&
            local343.x <= arg115.x + arg115.w &&
            local343.y >= arg115.y &&
            local343.y <= arg115.y + arg115.h,
        );
        local345 && ((local250 = local345.idx), fn43());
      }),
        local263.addEventListener("pointermove", (arg116) => {
          let local346 = fn39(arg116);
          if (!local265) {
            let local351 = local264.handles.some(
              (arg117) =>
                Math.abs(local346.y - arg117.y) <= 9 &&
                local346.x >= arg117.x0 &&
                local346.x <= arg117.x1,
            );
            local263.style.cursor = local351 ? "ns-resize" : "pointer";
            return;
          }
          let local347 =
              Math.round(
                (local265.startY - local346.y) /
                  Math.max(0.01, local264.scale) /
                  5,
              ) * 5,
            local348 = fn32(),
            local349 = local265.origLower + local265.origUpper,
            local350 = Math.max(
              local348,
              Math.min(local349 - local348, local265.origLower + local347),
            );
          ((local249[local265.lowerIdx] = fn31(local350)),
            (local249[local265.upperIdx] = fn31(local349 - local350)),
            (local250 = local265.lowerIdx),
            fn43());
        }),
        local263.addEventListener("pointerup", (arg118) => {
          if (local265) {
            local265 = null;
            try {
              local263.releasePointerCapture(arg118.pointerId);
            } catch {}
          }
        }));
      let local266 = appLogger_m("div", {
          class: "yj-fill-col",
          style:
            "display:flex;flex-direction:column;gap:9px;min-width:0;overflow-y:auto;padding-right:2px;",
        }),
        local267 = appLogger_m("div", {
          style: "display:grid;grid-template-columns:1fr 1fr;gap:8px;",
        }),
        local268 = [
          {
            id: "wood",
            title: "海洋板抽屉",
          },
          {
            id: "aluminum-acrylic",
            title: "铝型材 + 亚克力",
          },
        ],
        local269 = {};
      for (let local352 of local268) {
        let local353 = appLogger_m("button", {
          type: "button",
          "data-drawer-kind": local352.id,
          style:
            "padding:9px 10px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s;",
          text: local352.title,
          onclick: () => {
            ((local240 = local352.id),
              local249.length > fn34() && (local249 = fn35(fn34())),
              fn36(),
              fn43());
          },
        });
        ((local269[local352.id] = local353), local267.append(local353));
      }
      let local270 = appLogger_m("div", {
          style:
            "display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;",
        }),
        local271 = appLogger_m("span", {
          style:
            "font-size:12.5px;font-weight:600;color:#0f172a;white-space:nowrap;",
        }),
        local272 = appLogger_m("input", {
          type: "number",
          min: 50,
          max: 1000,
          step: 1,
          style:
            "width:110px;text-align:right;font-variant-numeric:tabular-nums;",
        });
      (local272.addEventListener("change", () => {
        let local354 = local249.length;
        if (local354 <= 1) return;
        let local355 = fn32(),
          local356 = local250 < local354 - 1 ? local250 + 1 : local250 - 1,
          local357 = local249[local250] + local249[local356],
          local358 = Math.max(
            local355,
            Math.min(
              local357 - local355,
              fn31(Number(local272.value) || local249[local250]),
            ),
          );
        ((local249[local250] = local358),
          (local249[local356] = fn31(local357 - local358)),
          fn43());
      }),
        local270.append(local271, local272));
      let local273 = appLogger_m("div", {
          style:
            "display:grid;grid-template-columns:1.4fr 1fr;gap:8px;padding:9px 11px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;",
        }),
        local274 = appLogger_m(
          "select",
          {
            name: "drawerHandleStyle",
          },
          appLogger_m("option", {
            value: "none",
            text: "无拉手",
          }),
          appLogger_m("option", {
            value: "plate_u_224",
            text: "224 底板U型拉手",
          }),
          appLogger_m("option", {
            value: "t_bar_001",
            text: "001 T型拉手",
          }),
          appLogger_m("option", {
            value: "knob_101",
            text: "101 圆形拉手",
          }),
        ),
        fn40 = () => {
          let local359 =
            local240 === "aluminum-acrylic"
              ? [
                  ["none", "无拉手"],
                  ["plate_u_224", "224 底板U型拉手"],
                ]
              : [
                  ["none", "无拉手"],
                  ["arch_6834", "6834 弯管拉手"],
                  ["plate_u_224", "224 底板U型拉手"],
                  ["t_bar_001", "001 T型拉手"],
                  ["knob_101", "101 圆形拉手"],
                ];
          (local359.some(([arg119]) => arg119 === local246) ||
            (local246 = "none"),
            local274.replaceChildren(
              ...local359.map(([arg120, arg121]) =>
                appLogger_m("option", {
                  value: arg120,
                  text: arg121,
                }),
              ),
            ),
            (local274.value = local246));
        };
      (fn40(),
        (local274.onchange = () => {
          ((local246 = local274.value), fn43());
        }));
      let local275 = appLogger_m(
        "select",
        {
          name: "drawerHandleColor",
        },
        appLogger_m("option", {
          value: "silver",
          text: "银色",
        }),
        appLogger_m("option", {
          value: "black",
          text: "黑色",
        }),
      );
      ((local275.value = local247),
        (local275.onchange = () => {
          local247 = local275.value;
        }),
        local273.append(
          appLogger_m(
            "label",
            {
              style: "display:flex;flex-direction:column;gap:4px;margin:0;",
            },
            appLogger_m("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "拉手样式",
            }),
            local274,
          ),
          appLogger_m(
            "label",
            {
              style: "display:flex;flex-direction:column;gap:4px;margin:0;",
            },
            appLogger_m("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "拉手颜色",
            }),
            local275,
          ),
        ));
      let local276 = appLogger_m("div", {
          style:
            "display:flex;flex-direction:column;gap:8px;padding:9px 11px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;",
        }),
        local277 = appLogger_m("div", {
          style:
            "display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:3px;border-radius:8px;background:#f1f5f9;",
        }),
        local278 = appLogger_m("button", {
          type: "button",
          text: "系统自动（" + local238.autoDepth + " mm）",
          style:
            "padding:6px 8px;border-radius:6px;border:none;font-size:12px;font-weight:600;cursor:pointer;",
          onclick: () => {
            ((local241 = "auto"), fn43());
          },
        }),
        local279 = appLogger_m("button", {
          type: "button",
          text: "手动深度",
          style:
            "padding:6px 8px;border-radius:6px;border:none;font-size:12px;font-weight:600;cursor:pointer;",
          onclick: () => {
            ((local241 = "custom"), fn43());
          },
        });
      local277.append(local278, local279);
      let local280 = appLogger_m("input", {
        name: "customDepth",
        type: "number",
        value: String(local242),
        min: 304,
        max: 2000,
        step: 0.5,
        style: "width:100%;box-sizing:border-box;",
      });
      local280.addEventListener("input", () => {
        ((local242 = Number(local280.value)), fn42());
      });
      let local281 = appLogger_m(
        "label",
        {
          style: "display:flex;flex-direction:column;gap:4px;margin:0;",
        },
        appLogger_m("span", {
          style: "font-size:12px;color:#475569;",
          text: "抽屉深度（mm）",
        }),
        local280,
      );
      local276.append(
        appLogger_m("span", {
          style: "font-size:12.5px;font-weight:600;color:#0f172a;",
          text: "抽屉深度",
        }),
        local277,
        local281,
      );
      let local282 = appLogger_m("div", {
          style:
            "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:9px 11px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;",
        }),
        local283 = appLogger_m("input", {
          name: "topGap",
          type: "number",
          value: String(local243),
          min: 0,
          max: 100,
          step: 0.5,
          style: "width:100%;box-sizing:border-box;",
        }),
        local284 = appLogger_m("input", {
          name: "bottomGap",
          type: "number",
          value: String(local244),
          min: 0,
          max: 100,
          step: 0.5,
          style: "width:100%;box-sizing:border-box;",
        }),
        local285 = appLogger_m("input", {
          name: "interGap",
          type: "number",
          value: String(local245),
          min: 0,
          max: 50,
          step: 0.5,
          style: "width:100%;box-sizing:border-box;",
        }),
        fn41 = () => {
          ((local243 = Math.max(0, Number(local283.value) || 0)),
            (local244 = Math.max(0, Number(local284.value) || 0)),
            (local245 = Math.max(0, Number(local285.value) || 0)),
            fn36(),
            fn43());
        };
      (local283.addEventListener("change", fn41),
        local283.addEventListener("input", fn41),
        local284.addEventListener("change", fn41),
        local284.addEventListener("input", fn41),
        local285.addEventListener("change", fn41),
        local285.addEventListener("input", fn41),
        local282.append(
          appLogger_m(
            "label",
            {
              style: "display:flex;flex-direction:column;gap:4px;margin:0;",
            },
            appLogger_m("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "上距边 mm",
            }),
            local283,
          ),
          appLogger_m(
            "label",
            {
              style: "display:flex;flex-direction:column;gap:4px;margin:0;",
            },
            appLogger_m("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "下距边 mm",
            }),
            local284,
          ),
          appLogger_m(
            "label",
            {
              style: "display:flex;flex-direction:column;gap:4px;margin:0;",
            },
            appLogger_m("span", {
              style: "font-size:12px;font-weight:600;color:#334155;",
              text: "抽间缝 mm",
            }),
            local285,
          ),
        ));
      let local286 = appLogger_m(
          "details",
          {
            style:
              "border:1px solid #e2e8f0;border-radius:9px;padding:8px 11px;background:#fff;",
          },
          appLogger_m("summary", {
            style:
              "font-size:12.5px;font-weight:600;color:#334155;cursor:pointer;",
            text: "海洋板高级选项",
          }),
        ),
        local287 = appLogger_m("div", {
          style: "margin-top:8px;display:flex;flex-direction:column;gap:6px;",
        });
      fn12(local287, appLogger_m, {
        allowProduction: false,
        form: local251,
      });
      let local288 = local287.querySelector('[name="constructionMode"]');
      (local288 &&
        ((local288.value = "five_board_mixed"),
        local288.dispatchEvent(
          new Event("change", {
            bubbles: true,
          }),
        )),
        local286.append(local287));
      let local289 = appLogger_m(
          "details",
          {
            style:
              "border:1px solid #e2e8f0;border-radius:9px;padding:8px 11px;background:#fff;",
          },
          appLogger_m("summary", {
            style:
              "font-size:12.5px;font-weight:600;color:#334155;cursor:pointer;",
            text: "铝框高级选项",
          }),
        ),
        local290 = appLogger_m("div", {
          style: "margin-top:8px;display:flex;flex-direction:column;gap:6px;",
        });
      (fn14(local290),
        local290.append(
          appLogger_m(
            "label",
            {},
            appLogger_m("span", {
              text: "槽内层板托总数（套）",
            }),
            appLogger_m("input", {
              name: "supportCount",
              type: "number",
              value: 4,
              min: 4,
              max: 40,
              step: 1,
              required: "",
            }),
          ),
        ),
        local289.append(local290));
      let local291 = appLogger_m("div", {
        style:
          "font-size:12px;color:#475569;padding:6px 10px;border-radius:7px;background:#f8fafc;border:1px solid #e2e8f0;font-variant-numeric:tabular-nums;",
      });
      (local266.append(
        local267,
        local270,
        local273,
        local276,
        local282,
        local286,
        local289,
        local291,
      ),
        local254.append(local255, local266));
      let local292 = appLogger_m(
        "div",
        {
          class: "dialog-buttons",
          style: "margin-top:auto;padding-top:4px;",
        },
        appLogger_m("button", {
          type: "button",
          text: "取消",
          onclick: () => local200.close(),
        }),
        appLogger_m("button", {
          type: "submit",
          class: "primary",
          text: "确认放置抽屉",
        }),
      );
      local251.append(local253, local254, local252, local292);
      let fn42 = () => {
          let local360 =
              local241 === "custom"
                ? fn31(Number(local280.value) || 0)
                : local238.autoDepth,
            local361 = Math.max(300, local360 - 20),
            local362 =
              [...geometryCore_J]
                .reverse()
                .find(
                  (arg122) =>
                    arg122 + 4 <= local360 + 0.15 && arg122 <= local361 + 0.15,
                ) || null,
            local363 = fn32(),
            local364 = local249.findIndex((arg123) => arg123 < local363);
          ((local261.textContent = "共 " + local249.length + " 抽"),
            local364 >= 0
              ? ((local291.textContent =
                  "第 " + (local364 + 1) + " 抽高度不足 " + local363 + " mm"),
                (local291.style.color = "#dc2626"))
              : local362
                ? ((local291.textContent =
                    local249.length +
                    " 抽 · 深 " +
                    local360 +
                    " mm · " +
                    local362 +
                    " mm 滑轨"),
                  (local291.style.color = "#334155"))
                : ((local291.textContent =
                    "深度 " + local360 + " mm 无法匹配标准滑轨"),
                  (local291.style.color = "#dc2626")));
        },
        fn43 = () => {
          for (let local365 of local268) {
            let local366 = local240 === local365.id;
            ((local269[local365.id].style.border = local366
              ? "1.5px solid #1d6ce0"
              : "1px solid #cbd5e1"),
              (local269[local365.id].style.background = local366
                ? "#eff6ff"
                : "#ffffff"),
              (local269[local365.id].style.color = local366
                ? "#1d4ed8"
                : "#0f172a"));
          }
          ((local257.disabled =
            local249.length >= 10 || local249.length >= fn34()),
            (local258.disabled = local249.length <= 1),
            (local260.disabled = local249.length <= 1),
            (local271.textContent = "第 " + (local250 + 1) + " 抽高度（mm）"),
            (local272.value = String(local249[local250] ?? "")),
            (local272.disabled = local249.length <= 1),
            fn40(),
            (local275.disabled = local246 === "none"),
            (local278.style.background =
              local241 === "auto" ? "#ffffff" : "transparent"),
            (local278.style.color =
              local241 === "auto" ? "#1d6ce0" : "#64748b"),
            (local278.style.boxShadow =
              local241 === "auto" ? "0 1px 2px rgba(15,23,42,0.08)" : "none"),
            (local279.style.background =
              local241 === "custom" ? "#ffffff" : "transparent"),
            (local279.style.color =
              local241 === "custom" ? "#1d6ce0" : "#64748b"),
            (local279.style.boxShadow =
              local241 === "custom" ? "0 1px 2px rgba(15,23,42,0.08)" : "none"),
            (local281.hidden = local241 !== "custom"),
            (local280.disabled = local241 !== "custom"),
            (local286.hidden = local240 !== "wood"),
            (local289.hidden = local240 !== "aluminum-acrylic"),
            (local252.hidden = true),
            fn42(),
            fn38());
        };
      ((local200 = arg75.ui.dialog("抽屉配置", local251, {
        width: 840,
      })),
        (local200.dataset.drawerStep = "opening-config"));
      let local293 =
        typeof ResizeObserver < "u" ? new ResizeObserver(() => fn38()) : null;
      (local293?.observe(local262),
        (local251.onsubmit = (arg124) => {
          if ((arg124.preventDefault(), !!local251.reportValidity()))
            try {
              if (arg75.doc.state !== local237)
                throw Error("工程已变化，请重新点击柜体开口");
              let local367 = Object.fromEntries(new FormData(local251)),
                local368 = {
                  kind: local240,
                  count: local249.length,
                  slotHeights: [...local249],
                  depthMode: local241,
                  customDepth:
                    local241 === "custom"
                      ? fn31(local367.customDepth)
                      : local238.autoDepth,
                  topGap:
                    Math.round(
                      Math.max(0, Number(local367.topGap ?? 5) || 0) * 2,
                    ) / 2,
                  bottomGap:
                    Math.round(
                      Math.max(0, Number(local367.bottomGap ?? 5) || 0) * 2,
                    ) / 2,
                  interGap:
                    Math.round(
                      Math.max(0, Number(local367.interGap ?? 3) || 0) * 2,
                    ) / 2,
                  handleStyleId: local246,
                  handleColor: local247,
                  woodFields: local240 === "wood" ? fn13(local367) : void 0,
                  front:
                    local240 === "aluminum-acrylic" ? fn15(local367) : void 0,
                  supportCount:
                    local240 === "aluminum-acrylic"
                      ? Number(local367.supportCount || 4)
                      : void 0,
                },
                local369 = null;
              (arg75.doc.transact(
                "开口放置 " + local249.length + " 个抽屉",
                (arg125) => {
                  if (arg75.doc.state !== local237)
                    throw Error("工程已变化，请重新点击柜体开口");
                  local369 = fn11(arg125, arg91, local368);
                },
              ),
                projectIdentity_writeProjectMemo(arg75.doc, value4, {
                  kind: local240,
                  count: local249.length,
                  depthMode: local241,
                  customDepth: local368.customDepth,
                  topGap: local368.topGap,
                  bottomGap: local368.bottomGap,
                  interGap: local368.interGap,
                  handleStyleId: local246,
                  handleColor: local247,
                }),
                local200.close(),
                arg75.doc.select(local369.drawerIds));
              let local370 = local369.createdRailIds.length
                  ? "，补齐 " + local369.createdRailIds.length + " 根侧纵梁"
                  : "",
                local371 = local369.handleIds?.length
                  ? "，配 " + local369.handleIds.length + " 个拉手"
                  : "";
              arg75.ui.message(
                "已放置 " +
                  local369.count +
                  " 个" +
                  (local240 === "wood" ? "海洋板抽屉" : "铝型材+亚克力抽屉") +
                  "（深 " +
                  local369.openingDepth +
                  " mm，" +
                  local369.slideLength +
                  " mm 滑轨" +
                  local370 +
                  local371 +
                  "）。",
              );
            } catch (local372) {
              ((local252.textContent = local372.message),
                (local252.hidden = false));
            }
        }),
        local200.addEventListener("close", () => {
          (local293?.disconnect(), (local200 = null), local190.clearPreview());
        }),
        fn43());
    };
  return (
    fn28(),
    {
      hint: "抽屉 · 点击柜体开口中的蓝色“＋”标记放置抽屉（缺滑轨型材自动补齐）；Esc 退出",
      up() {
        let local373 = fn29(arg75.input.pointer.x, arg75.input.pointer.y);
        local373
          ? fn30(local373)
          : arg75.ui.message("请点击可见柜架开口内的“＋”标记。", true);
      },
      cancel() {
        (cancelAnimationFrame(local199),
          local200?.close(),
          local191.remove(),
          local190.clearPreview());
      },
    }
  );
}
function fn17(arg126, arg127, arg128, arg129, arg130, arg131) {
  let local374 = arg131.mount.frontPostIds.length,
    local375 = arg131.mount.rearPostIds.length;
  if ((local374 || local375) && (local374 !== 2 || local375 !== 2))
    throw Error(
      "当前左右框架前后立柱不完整，无法可靠推算柜体外深；请补齐两侧前后立柱",
    );
  if (arg130.kind === "aluminum-acrylic")
    return geometryCore_Ob(arg126, arg131, arg130);
  let local376 = numberValidation_parseLengthMm(arg131.frameDepth),
    local377 = local376 - 20;
  for (let local378 of [...geometryCore_J].reverse())
    if (!(local378 + 4 > local376 + 0.15 || local378 > local377))
      try {
        let local379 = geometryCore_M({
          ...arg130,
          openingDepth: local376,
          boxDepth: local377,
          slideLength: local378,
          openingWidth: numberValidation_parseLengthMm(arg131.openingWidth),
          mountProfileSize: arg131.mountProfileSize,
          railSetback: arg131.railSetback,
        });
        if (arg130.kind === "wood")
          return {
            resolved: local379,
            mount: arg131,
          };
        let local380 = geometryCore_Nb(arg126, arg127, arg128, arg129, {
          slideLength: local378,
          openingDepth: local376,
          openingHeight: local379.dimensions.openingHeight,
          boxHeight: local379.dimensions.boxHeight,
          railSetback: arg131.railSetback,
          mountingStations: geometryCore_Kb(
            Object.values(local379.definitions)[0],
          ),
          sideClearance: local379.dimensions.sideClearance,
        });
        return {
          resolved: local379,
          mount: local380,
        };
      } catch (local381) {
        if (!/固定轨.*孔|安装孔|纵向孔/.test(local381.message)) throw local381;
      }
  throw Error(
    "两侧纵梁共同覆盖 " +
      arg131.availableDepth +
      " mm，无法安装 300 mm 及以上的标准滑轨；请延长侧纵梁",
  );
}
function drawerPlacementTool(
  arg132,
  {
    prepared: arg133,
    spec: arg134,
    replaceEntityId: arg135 = null,
    mode: arg136 = null,
  } = {},
) {
  if (arg136 === "opening" || (!arg133 && !arg134 && !arg135))
    return fn16(arg132);
  let local382 = arg133?.entities[0],
    local383 =
      arg134?.kind === "aluminum-acrylic" ||
      arg132.doc.state.definitions[local382?.componentId]?.drawerSpec?.kind ===
        "aluminum-acrylic" ||
      arg133?.definitions[local382?.componentId]?.drawerSpec?.kind ===
        "aluminum-acrylic";
  if (arg134?.kind === "wood" && arg134.autoDualBeam) {
    let local386 = arg132.doc.state,
      local387 = null,
      fn47 = () => {
        ((local387 = null),
          (arg132.viewport.drawerPickRailId = null),
          arg132.viewport.highlight?.(),
          arg132.viewport.clearPreview());
      };
    return {
      hint: "木抽屉 · 先点靠柜前的一根侧纵梁，再点另一侧纵梁；自动测宽并放置",
      up(arg137) {
        if (arg132.doc.state !== local386)
          throw (fn47(), Error("工程已变化，请重新设置抽屉"));
        let local388 = arg132.viewport.hit?.(
            arg132.input.pointer.x,
            arg132.input.pointer.y,
          ),
          local389 = arg132.viewport.hit
            ? local388?.object?.userData?.entityId
            : arg137.id;
        if (!local389) throw Error("请点击真实的柜体侧纵梁");
        if (!local387) {
          (geometryCore_Lb(local386, local389),
            (local387 = {
              id: local389,
              point: (local388?.point || arg137.point).toArray(),
            }),
            (arg132.viewport.drawerPickRailId = local389),
            arg132.viewport.highlight?.(),
            arg132.ui.message("已选第一根侧纵梁；请点击另一侧纵梁。"));
          return;
        }
        let local390 = geometryCore_Nb(
            local386,
            local387.id,
            local389,
            local387.point,
          ),
          local391 = numberValidation_parseLengthMm(local390.openingWidth),
          local392 = {
            ...arg134,
            openingWidth: local391,
          };
        local392.productionRecipe &&
          (delete local392.productionRecipe,
          delete local392.bottomThickness,
          arg132.ui.message(
            "当前框架尺寸优先于插件固定尺寸核验预设，改用当前参数的通用轮廓；生产加工仍需核验。",
          ));
        let { resolved: local393 } = fn17(
            local386,
            local387.id,
            local389,
            local387.point,
            local392,
            local390,
          ),
          local394 = Object.values(local393.definitions)[0],
          local395 = local394.bounds,
          local396 = new THREE.Quaternion(...local390.quaternion),
          local397 = new THREE.Vector3(
            local395.min[0],
            local395.min[1],
            local395.min[2],
          ).applyQuaternion(local396),
          local398 = new THREE.Vector3(...local390.position).sub(local397),
          local399 = local394.meshData.parts.find(
            (arg138) =>
              arg138.role === "slide" &&
              arg138.drawerStage === "cabinet" &&
              arg138.side === "left",
          );
        if (local392.centeredSideRails) {
          if (!local399) throw Error("木抽屉固定轨缺失，无法对准柜体安装槽");
          let local401 = local399.positions.filter(
            (arg139, arg140) => arg140 % 3 === 2,
          );
          local398.z =
            local390.slotZ -
            (Math.min(...local401) + Math.max(...local401)) / 2;
        }
        let local400 = {
          ...local393.entities[0],
          position: local398.toArray(),
          quaternion: local390.quaternion,
          id: crypto.randomUUID(),
        };
        (arg132.doc.transact("双梁实测放置木抽屉", (arg141) => {
          if (arg132.doc.state !== local386)
            throw Error("工程已变化，请重新设置抽屉");
          let local402 = arg141.definitions[local394.id];
          if (local402 && local402.meshHash !== local394.meshHash)
            throw Error("抽屉组件定义冲突");
          ((arg141.definitions[local394.id] = local394),
            arg141.entities.push(local400));
        }),
          fn47(),
          arg132.input.activate("select"),
          arg132.doc.select([local400.id]),
          arg132.ui.message(
            "木抽屉已放置：实测净宽 " +
              local391 +
              " mm，盒体深度 " +
              local393.dimensions.boxDepth +
              " mm，标准滑轨 " +
              local393.dimensions.slideLength +
              " mm。",
          ));
      },
      cancel: fn47,
    };
  }
  if (local383) {
    let local403 = arg132.doc.state,
      local404 = null,
      fn48 = () => {
        ((local404 = null),
          (arg132.viewport.drawerPickRailId = null),
          arg132.viewport.highlight?.());
      };
    return {
      hint: "抽屉 · 点击靠柜前的第一根侧纵梁，再点击另一根侧纵梁；自动求净宽和姿态",
      up(arg142) {
        if (arg132.doc.state !== local403)
          throw (fn48(), Error("工程已变化，请重新设置抽屉"));
        let local405 = arg132.viewport.hit?.(
            arg132.input.pointer.x,
            arg132.input.pointer.y,
          ),
          local406 = arg132.viewport.hit
            ? local405?.object?.userData?.entityId
            : arg142.id;
        if (!local406) throw Error("请点击真实的柜体侧纵梁");
        if (!local404) {
          (geometryCore_Lb(local403, local406),
            (local404 = {
              id: local406,
              point: (local405?.point || arg142.point).toArray(),
            }),
            (arg132.viewport.drawerPickRailId = local406),
            arg132.viewport.highlight?.(),
            arg132.ui.message("已选第一根侧纵梁；请点击另一侧纵梁。"));
          return;
        }
        let local407 =
            arg134 || Object.values(arg133.definitions)[0].drawerSpec,
          local408 = geometryCore_Nb(
            local403,
            local404.id,
            local406,
            local404.point,
            {
              openingHeight: local407.openingHeight,
              boxHeight: geometryCore_K({
                ...local407,
                version: 4,
              }),
              sideClearance: local407.sideClearance ?? (arg134 ? 13 : 12.7),
            },
          ),
          local409,
          local410;
        if (arg134)
          ({ resolved: local409, mount: local410 } = fn17(
            local403,
            local404.id,
            local406,
            local404.point,
            {
              ...local407,
              version: 4,
            },
            local408,
          ));
        else {
          let local412 = Math.min(
            local407.openingDepth,
            Math.floor(local408.frameDepth * 2) / 2,
          );
          ((local409 = geometryCore_M({
            ...local407,
            version: 4,
            ...(local407.version === 4 && local407.sideClearance === void 0
              ? {
                  sideClearance: 12.7,
                }
              : {}),
            openingDepth: local412,
            ...(local407.boxDepth !== void 0
              ? {
                  boxDepth: local412 - 20,
                }
              : {}),
            openingWidth: local408.openingWidth,
            mountProfileSize: local408.mountProfileSize,
            railSetback: local408.railSetback,
          })),
            (local410 = geometryCore_Nb(
              local403,
              local404.id,
              local406,
              local404.point,
              {
                slideLength: local409.dimensions.slideLength,
                openingDepth: local409.dimensions.openingDepth,
                openingHeight: local409.dimensions.openingHeight,
                boxHeight: local409.dimensions.boxHeight,
                railSetback: local408.railSetback,
                mountingStations: geometryCore_Kb(
                  Object.values(local409.definitions)[0],
                ),
                sideClearance: local409.dimensions.sideClearance,
              },
            )));
        }
        let local411 = {
          ...local409.entities[0],
          position: local410.position,
          quaternion: local410.quaternion,
          mount: local410.mount,
          id: arg135 || crypto.randomUUID(),
          drawer: {
            ...local409.entities[0].drawer,
            slideSelection: arg134 ? "automatic" : "manual",
          },
        };
        (arg132.doc.transact(
          arg135 ? "重新绑定抽屉宿主" : "安装抽屉",
          (arg143) => {
            if (arg132.doc.state !== local403)
              throw Error("工程已变化，请重新设置抽屉");
            for (let [local413, local414] of Object.entries(
              local409.definitions,
            )) {
              let local415 = arg143.definitions[local413];
              if (local415 && local415.meshHash !== local414.meshHash)
                throw Error("抽屉组件定义冲突");
              arg143.definitions[local413] = local414;
            }
            if (arg135) {
              let local416 = arg143.entities.findIndex(
                (arg144) => arg144.id === arg135,
              );
              if (local416 < 0 || arg143.entities[local416].locked)
                throw Error("原抽屉不存在或已锁定");
              let local417 = arg143.entities[local416],
                local418 = geometryCore_Pb(
                  arg143.definitions[local417.componentId],
                  Object.values(local409.definitions)[0],
                  local417.partMaterials,
                );
              if (local418 === null)
                throw Error("原抽屉分件材质无法匹配新滑轨，已停止重新绑定");
              arg143.entities[local416] = {
                ...local417,
                ...local411,
                name:
                  local417.name ===
                  arg143.definitions[local417.componentId]?.name
                    ? local411.name
                    : local417.name,
                ...(local418
                  ? {
                      partMaterials: local418,
                    }
                  : {}),
              };
            } else arg143.entities.push(local411);
          },
        ),
          fn48(),
          arg132.input.activate("select"),
          arg132.doc.select([local411.id]),
          arg132.ui.message(
            "抽屉已绑定两根 " +
              local410.mountProfileSize +
              local410.mountProfileSize +
              " 纵梁，实测净宽 " +
              local410.openingWidth +
              " mm，盒体深度 " +
              local409.dimensions.boxDepth +
              " mm，标准滑轨 " +
              local409.dimensions.slideLength +
              " mm。" +
              (local409.dimensions.warnings?.join("；") || ""),
          ));
      },
      cancel() {
        (fn48(), arg132.viewport.clearPreview());
      },
    };
  }
  let local384 = 0,
    local385 = null,
    fn45 = (arg145) => ({
      position: arg145.toArray(),
      quaternion: new THREE.Quaternion()
        .setFromAxisAngle(new THREE.Vector3(0, 0, 1), (local384 * Math.PI) / 2)
        .toArray(),
    }),
    fn46 = (arg146) => {
      let local419 = fn45(arg146),
        local420 = {
          ...local382,
          ...local419,
        };
      arg132.viewport.previewEntities([local420], {
        ...arg132.doc.state,
        definitions: {
          ...arg132.doc.state.definitions,
          ...arg133.definitions,
        },
        entities: [...arg132.doc.state.entities, local420],
      });
    };
  return {
    hint: "抽屉 · 指定前左下角放置点；Tab 切换朝向；生成后选择对象按 Q 旋转",
    move(arg147) {
      ((local385 = arg147.point.clone()), fn46(local385));
    },
    key(arg148) {
      return arg148.key !== "Tab"
        ? false
        : (arg148.preventDefault(),
          (local384 = (local384 + (arg148.shiftKey ? 3 : 1)) % 4),
          local385 && fn46(local385),
          true);
    },
    up(arg149) {
      let local421 = fn45(arg149.point),
        local422 = {
          ...local382,
          ...local421,
          id: crypto.randomUUID(),
        };
      (arg132.doc.transact("放置抽屉", (arg150) => {
        for (let [local423, local424] of Object.entries(arg133.definitions)) {
          let local425 = arg150.definitions[local423];
          if (local425 && local425.meshHash !== local424.meshHash)
            throw Error("抽屉组件定义冲突");
          arg150.definitions[local423] = local424;
        }
        arg150.entities.push(local422);
      }),
        arg132.doc.select([local422.id]),
        arg132.input.activate("select"),
        arg132.ui.message("抽屉已生成；选择后按 Q 可整体旋转。"));
    },
    cancel() {
      arg132.viewport.clearPreview();
    },
  };
}
function rebindDrawer(arg151, arg152) {
  let local426 = arg151.doc.state.definitions[arg152.componentId]?.drawerSpec;
  if (local426?.kind !== "aluminum-acrylic") throw Error("请选择铝框抽屉");
  if (arg152.locked) throw Error("请先解除抽屉锁定");
  let local427 = geometryCore_M({
    ...local426,
    version: 4,
    ...(local426.version === 4 && local426.sideClearance === void 0
      ? {
          sideClearance: 12.7,
        }
      : {}),
  });
  (arg151.input.activate("drawer", {
    prepared: local427,
    replaceEntityId: arg152.id,
  }),
    arg151.ui.message(
      "点击一根侧纵梁靠柜前的端部，再点击另一侧；原抽屉将按实测净宽升级并绑定。",
    ));
}
function editDrawerFront(arg153, arg154) {
  let local428 = arg153.doc.state.definitions[arg154.componentId],
    local429 = local428?.drawerSpec;
  if (local429?.kind !== "aluminum-acrylic" || local429.version !== 4)
    throw Error("请选择 v4 铝框抽屉");
  if (arg154.locked) throw Error("请先解除抽屉锁定");
  let local430 = appLogger_m("form"),
    local431 = appLogger_m("p", {
      class: "board-surface-status error",
      hidden: "",
    }),
    local432 = local429.openingWidth - 2 * (local429.sideClearance ?? 12.7),
    local433 = geometryCore_K(local429);
  (fn14(local430, local429.front, local432, local433),
    local430.append(
      local431,
      appLogger_m(
        "div",
        {
          class: "dialog-buttons",
        },
        appLogger_m("button", {
          type: "submit",
          class: "primary",
          text: "更新当前抽屉",
        }),
      ),
    ));
  let local434 = arg153.ui.dialog("修改独立抽面", local430);
  local430.onsubmit = (arg155) => {
    if ((arg155.preventDefault(), !!local430.reportValidity()))
      try {
        let local435 = geometryCore_M({
            ...local429,
            sideClearance: local429.sideClearance ?? 12.7,
            front: void 0,
            frontWidth: void 0,
            frontHeight: void 0,
            ...fn15(Object.fromEntries(new FormData(local430))),
          }),
          local436 = Object.values(local435.definitions)[0];
        (arg153.doc.transact("修改抽屉抽面", (arg156) => {
          let local437 = arg156.entities.find(
            (arg157) => arg157.id === arg154.id,
          );
          if (
            !local437 ||
            local437.componentId !== local428.id ||
            local437.locked
          )
            throw Error("抽屉已变化或已锁定，请重新选择");
          let local438 = arg156.definitions[local436.id];
          if (local438 && local438.meshHash !== local436.meshHash)
            throw Error("抽屉组件定义冲突");
          ((arg156.definitions[local436.id] = local436),
            (local437.componentId = local436.id),
            local437.name === local428.name && (local437.name = local436.name));
        }),
          arg153.doc.select([arg154.id]),
          local434.close(),
          arg153.ui.message("当前抽屉抽面已更新。"));
      } catch (local439) {
        ((local431.textContent = local439.message), (local431.hidden = false));
      }
  };
}
async function editDrawerSupportCount(arg158, arg159) {
  let local440 = arg158.doc.state.definitions[arg159.componentId],
    local441 = local440?.drawerSpec;
  if (local441?.kind !== "aluminum-acrylic" || local441.version < 3)
    throw Error("当前对象不是可调层板托的铝框抽屉");
  let local442 = appLogger_m("form"),
    local443 = appLogger_m("input", {
      type: "number",
      value: local441.supportCount,
      min: 4,
      max: 40,
      step: 1,
      required: "",
    }),
    local444 = appLogger_m("p", {
      class: "board-surface-status error",
      hidden: "",
    });
  local442.append(
    appLogger_m(
      "label",
      {},
      appLogger_m("span", {
        text: "槽内层板托总数（套，至少每边 1 套）",
      }),
      local443,
    ),
    local444,
    appLogger_m(
      "div",
      {
        class: "dialog-buttons",
      },
      appLogger_m("button", {
        type: "submit",
        class: "primary",
        text: "更新当前抽屉",
      }),
    ),
  );
  let local445 = arg158.ui.dialog("修改层板托数量", local442);
  local442.onsubmit = (arg160) => {
    if ((arg160.preventDefault(), !!local442.reportValidity()))
      try {
        let local446 = Number(local443.value);
        if (local446 === local441.supportCount) {
          local445.close();
          return;
        }
        let local447 = geometryCore_M({
            ...local441,
            ...(local441.version === 4
              ? {
                  sideClearance: local441.sideClearance ?? 12.7,
                }
              : {}),
            supportCount: local446,
          }),
          local448 = Object.values(local447.definitions)[0];
        (arg158.doc.transact("修改抽屉层板托数量", (arg161) => {
          let local449 = arg161.entities.find(
            (arg162) => arg162.id === arg159.id,
          );
          if (!local449 || local449.componentId !== local440.id)
            throw Error("抽屉已变化，请重新选择");
          let local450 = arg161.definitions[local448.id];
          if (local450 && local450.meshHash !== local448.meshHash)
            throw Error("抽屉组件定义冲突");
          ((arg161.definitions[local448.id] = local448),
            (local449.componentId = local448.id),
            (local449.name = local448.name),
            (local449.drawer = {
              ...local449.drawer,
              version: local441.version,
            }));
        }),
          arg158.doc.select([arg159.id]),
          local445.close(),
          arg158.ui.message("当前抽屉已改为 " + local446 + " 套层板托。"));
      } catch (local451) {
        ((local444.textContent = local451.message), (local444.hidden = false));
      }
  };
}
export {
  openDrawerDialog,
  drawerPlacementTool,
  rebindDrawer,
  editDrawerFront,
  editDrawerSupportCount,
};
