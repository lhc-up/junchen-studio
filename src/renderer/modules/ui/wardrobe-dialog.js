// 模块：wardrobe-dialog
// 职责：衣柜 / 柜体设计对话框
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  readProjectMemo as projectIdentity_readProjectMemo,
  writeProjectMemo as projectIdentity_writeProjectMemo,
  clearProjectMemo as projectIdentity_clearProjectMemo,
} from "../core/project-identity.js";
import { m as appLogger_m } from "../core/app-logger.js";
import "../core/report-styles.js";
import "../core/dialog-utils.js";
import {
  Eb as geometryCore_Eb,
  Fb as geometryCore_Fb,
  Gb as geometryCore_Gb,
  Ib as geometryCore_Ib,
  J as geometryCore_J,
  K as geometryCore_K,
  Kb as geometryCore_Kb,
  M as geometryCore_M,
  Mb as geometryCore_Mb,
  Oa as geometryCore_Oa,
  Wb as geometryCore_Wb,
  Xa as geometryCore_Xa,
  Ya as geometryCore_Ya,
  fa as geometryCore_fa,
  ga as geometryCore_ga,
  sb as geometryCore_sb,
  xb as geometryCore_xb,
  ya as geometryCore_ya,
  yb as geometryCore_yb,
  zb as geometryCore_zb,
} from "../geometry/geometry-core.js";
import "../core/number-validation.js";
import {
  p as materialCatalog_p,
  w as materialCatalog_w,
} from "../materials/material-catalog.js";
import "../geometry/model-transforms.js";
import { MARINE_PLYWOOD_TEXTURE_ASSET as materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET } from "../materials/material-assets.js";
import "../core/internal-export-helper.js";
import * as THREE from "three";
var fn1 = (arg1) => Math.round(Number(arg1) * 2) / 2,
  fn2 = (arg2, arg3, arg4) => Math.max(arg3, Math.min(arg4, arg2)),
  value1 = Object.freeze([
    {
      id: "2020",
      label: "2020 欧标轻型",
      size: 20,
      maxSpanWarn: 900,
      defaultFoot: "FOOT-D40-M8-50",
      defaultCaster: "SKP-CASTER-1P5-M6",
    },
    {
      id: "3030",
      label: "3030 欧标推荐",
      size: 30,
      maxSpanWarn: 1200,
      defaultFoot: "FOOT-D50-M8-50",
      defaultCaster: "SKP-CASTER-2-M8",
    },
    {
      id: "4040",
      label: "4040 欧标重型",
      size: 40,
      maxSpanWarn: 1600,
      defaultFoot: "FOOT-D60-M8-50",
      defaultCaster: "SKP-CASTER-2-M8",
    },
  ]),
  value2 = Object.freeze([
    {
      id: "sk-14",
      label: "Ø14 SK 吊装光轴挂衣杆（默认 · 倒挂顶梁底槽）",
      kind: "shaft",
      mode: "sk",
      diameter: 14,
      desc: "默认推荐：Ø14 光轴 + SK14 吊装轴座，同层多列直线贯通",
    },
    {
      id: "sk-16",
      label: "Ø16 SK 吊装光轴挂衣杆（倒挂顶梁底槽）",
      kind: "shaft",
      mode: "sk",
      diameter: 16,
      desc: "SK16 支座直接倒挂在上方纵梁底面槽，免额外加梁",
    },
    {
      id: "sk-20",
      label: "Ø20 SK 吊装加粗光轴（重型大衣推荐）",
      kind: "shaft",
      mode: "sk",
      diameter: 20,
      desc: "SK20 支座倒挂在上方纵梁底面槽，宽跨度大衣防下弯",
    },
    {
      id: "sk-12",
      label: "Ø12 SK 吊装轻型光轴（裤架/围巾）",
      kind: "shaft",
      mode: "sk",
      diameter: 12,
      desc: "SK12 轻型吊装杆，适合裤架、领带与丝巾收纳",
    },
    {
      id: "shaft-14",
      label: "Ø14 SHF 侧装光轴挂衣杆（配两端法兰座）",
      kind: "shaft",
      mode: "shf",
      diameter: 14,
      desc: "SHF14 侧装在左右挂杆支承梁内侧槽",
    },
    {
      id: "shaft-16",
      label: "Ø16 SHF 侧装光轴挂衣杆（配两端法兰座）",
      kind: "shaft",
      mode: "shf",
      diameter: 16,
      desc: "SHF16 侧装在左右挂杆支承梁内侧槽",
    },
    {
      id: "shaft-20",
      label: "Ø20 SHF 侧装加粗光轴（配两端法兰座）",
      kind: "shaft",
      mode: "shf",
      diameter: 20,
      desc: "SHF20 重型侧装光轴挂衣杆",
    },
    {
      id: "oval-rod",
      label: "椭圆铝合金挂衣杆（30×15mm 阳极氧化）",
      kind: "oval",
      width: 15,
      height: 30,
      desc: "经典椭圆防滑挂衣杆，配两端法兰底座",
    },
    {
      id: "profile-rod",
      label: "2020 铝型材挂衣杆（工业极简风）",
      kind: "profile",
      series: "2020",
      desc: "直接横装 2020 铝型材，极简统一风格",
    },
  ]),
  value3 = Object.freeze([
    {
      id: "hang-long",
      label: "长衣挂区",
      short: "长衣",
      color: "#f4f7fb",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: true,
    },
    {
      id: "hang-short",
      label: "短衣挂区",
      short: "短衣",
      color: "#f4f8fc",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: true,
    },
    {
      id: "hang-double",
      label: "双层挂衣",
      short: "双挂",
      color: "#f3f6fb",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: true,
    },
    {
      id: "shelves",
      label: "叠放层板",
      short: "叠放",
      color: "#faf8f5",
      stroke: "#a8a29e",
      defaultRod: null,
      hasRod: false,
    },
    {
      id: "drawer",
      label: "抽屉收纳",
      short: "抽屉",
      color: "#f7f3ed",
      stroke: "#b49672",
      defaultRod: null,
      hasRod: false,
    },
    {
      id: "pegboard",
      label: "洞洞板区",
      short: "洞洞板",
      color: "#f4f6f8",
      stroke: "#94a3b8",
      defaultRod: null,
      hasRod: false,
    },
    {
      id: "pants",
      label: "多杆裤架",
      short: "裤架",
      color: "#f5f6fa",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: true,
    },
    {
      id: "open",
      label: "开放留空",
      short: "留空",
      color: "#f8fafc",
      stroke: "#cbd5e1",
      defaultRod: null,
      hasRod: false,
    },
  ]),
  value4 = Object.freeze([
    {
      id: "none",
      label: "无（型材直接落地）",
      sku: null,
      heightMm: 0,
    },
    {
      id: "foot-d40",
      label: "调节脚杯 D40（M8·约 50mm）",
      sku: "FOOT-D40-M8-50",
      heightMm: 50,
    },
    {
      id: "foot-d50",
      label: "调节脚杯 D50（M8·约 50mm）",
      sku: "FOOT-D50-M8-50",
      heightMm: 50,
    },
    {
      id: "foot-d60",
      label: "重型脚杯 D60（M8·约 60mm）",
      sku: "FOOT-D60-M8-50",
      heightMm: 60,
    },
    {
      id: "caster-brake",
      label: "万向刹车脚轮（2 寸·约 65mm）",
      sku: "SKP-CASTER-2-M8",
      heightMm: 65,
    },
  ]),
  value5 = Object.freeze([
    {
      id: "none",
      label: "暂不安装（仅生成骨架，后续手动选配）",
      short: "不装连接件",
      desc: "只生成铝型材与板材配件，可按需使用「自动连接件」工具单独处理。",
    },
    {
      id: "slot-angle",
      label: "内置角槽连接件（推荐 · 隐藏美观免加工）",
      short: "内置角槽",
      desc: "两臂隐藏入槽、外观极简，无需打孔攻丝，最适合开放式衣柜。",
    },
    {
      id: "corner-bracket",
      label: "角码连接件（外露 L 型角码 · 免加工）",
      short: "角码",
      desc: "安装最方便、承重直观，支持勾选内侧是否同时安装。",
    },
    {
      id: "counterbore-tap",
      label: "沉孔＋攻丝（隐藏高强度 · 自动打孔攻丝）",
      short: "沉孔攻丝",
      desc: "纯隐藏连接且刚性最强，自动生成打孔与端面攻丝加工图。",
    },
    {
      id: "internal-anchor",
      label: "卯式内置锚栓（隐藏高强度连接）",
      short: "内置锚栓",
      desc: "经典内置锚栓结构，外观整洁无外露角码。",
    },
    {
      id: "slider-connector",
      label: "滑块连接件（每端 2 套 · 隐藏紧固）",
      short: "滑块连接",
      desc: "隐藏在槽内拉紧，免外露件，便于后期拆装。",
    },
    {
      id: "flat-plate",
      label: "外置平连接板（L / T / 十字板加固）",
      short: "外置平板",
      desc: "贴合外侧面安装平连接板，免加工且刚性好。",
    },
    {
      id: "mixed",
      label: "混合三向连接（沉孔＋弹性扣件）",
      short: "混合连接",
      desc: "针对三向节点自动规划沉孔螺钉与弹性扣件组合。",
    },
  ]),
  value6 = Object.freeze([
    {
      id: "open",
      label: "开放（无侧板）",
    },
    {
      id: "panel",
      label: "侧面全封板",
    },
    {
      id: "pegboard",
      label: "侧面洞洞板",
    },
  ]),
  value7 = Object.freeze([
    {
      id: "open",
      label: "开放（无背板）",
    },
    {
      id: "panel",
      label: "背面全封板",
    },
    {
      id: "pegboard",
      label: "背面全洞洞板",
    },
  ]),
  value8 = Object.freeze([
    {
      id: "marine-plywood",
      label: "海洋板 · 默认原木纹",
      color: "#d6b488",
    },
    {
      id: "marine-plywood-mp-wd-01",
      label: "海洋板 · 白桦 MP-WD-01",
      color: "#f4d8b3",
    },
    {
      id: "marine-plywood-mp-wd-03",
      label: "海洋板 · 樱桃 MP-WD-03",
      color: "#dca476",
    },
    {
      id: "marine-plywood-mp-wd-06",
      label: "海洋板 · 浅纹胡桃 MP-WD-06",
      color: "#8b5b3e",
    },
    {
      id: "marine-plywood-mp-bl-01",
      label: "海洋板 · 天苍青 MP-BL-01",
      color: "#839596",
    },
    {
      id: "marine-plywood-mp-bk-01",
      label: "海洋板 · 玄墨黑 MP-BK-01",
      color: "#232224",
    },
  ]),
  value9 = Object.freeze([
    {
      id: "wood-circle",
      label: "木质洞洞板 · 海洋板圆孔（Ø6·孔距32）",
      material: "wood",
      materialId: "marine-plywood",
      holeShape: "circle",
      holeDiameter: 6,
      pitchX: 32,
      pitchY: 32,
      marginX: 24,
      marginY: 24,
      thickness: 12,
    },
    {
      id: "metal-slot",
      label: "金属洞洞板 · 银灰跑道孔（宜家风）",
      material: "metal",
      materialId: "aluminum-natural",
      holeShape: "slot",
      holeDiameter: 5,
      slotLength: 15,
      pitchX: 40,
      pitchY: 28,
      marginX: 24,
      marginY: 24,
      staggered: true,
      thickness: 2,
    },
    {
      id: "metal-slot-black",
      label: "金属洞洞板 · 雅黑跑道孔（工业风）",
      material: "metal",
      materialId: "aluminum-black",
      holeShape: "slot",
      holeDiameter: 5,
      slotLength: 15,
      pitchX: 40,
      pitchY: 28,
      marginX: 24,
      marginY: 24,
      staggered: true,
      thickness: 2,
    },
    {
      id: "metal-slot-white",
      label: "金属洞洞板 · 极简白跑道孔",
      material: "metal",
      materialId: "aluminum-white",
      holeShape: "slot",
      holeDiameter: 5,
      slotLength: 15,
      pitchX: 40,
      pitchY: 28,
      marginX: 24,
      marginY: 24,
      staggered: true,
      thickness: 2,
    },
    {
      id: "metal-circle",
      label: "金属洞洞板 · 银灰圆孔（Ø6·孔距32）",
      material: "metal",
      materialId: "aluminum-natural",
      holeShape: "circle",
      holeDiameter: 6,
      pitchX: 32,
      pitchY: 32,
      marginX: 24,
      marginY: 24,
      thickness: 2,
    },
    {
      id: "acrylic-circle",
      label: "亚克力洞洞板 · 半透明圆孔（Ø6·孔距32）",
      material: "acrylic",
      materialId: "plastic-clear",
      holeShape: "circle",
      holeDiameter: 6,
      pitchX: 32,
      pitchY: 32,
      marginX: 24,
      marginY: 24,
      thickness: 5,
    },
  ]),
  fn3 = (arg5) => (arg5 === "4040" ? 18 : 12),
  value10 = Object.freeze([
    {
      id: "couple-3col",
      name: "双人三列全能衣帽间",
      desc: "2100×580×2200 · 左长衣 / 中短衣+3抽屉 / 右叠放+洞洞板 / 顶部被褥区",
      config: {
        width: 2100,
        depth: 580,
        height: 2200,
        profileSeries: "3030",
        kickHeight: 0,
        floorType: "none",
        includeFloorInHeight: true,
        connectionType: "none",
        topBoard: true,
        bottomBoard: true,
        shelfBoards: true,
        boardThickness: 12,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "panel",
        rightSide: "open",
        backMode: "open",
        pegboardStyleId: "wood-circle",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 70,
        columns: [
          {
            width: 700,
            zones: [
              {
                type: "open",
                height: 400,
                label: "顶部被褥区",
                backPegboard: false,
              },
              {
                type: "hang-long",
                height: 1380,
                label: "长衣大衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 70,
                backPegboard: false,
              },
              {
                type: "open",
                height: 260,
                label: "行李箱/鞋靴",
                backPegboard: false,
              },
            ],
          },
          {
            width: 700,
            zones: [
              {
                type: "open",
                height: 400,
                label: "顶部换季区",
                backPegboard: false,
              },
              {
                type: "hang-short",
                height: 980,
                label: "短衣衬衫区",
                rodType: "sk-14",
                rodTopOffsetMm: 70,
                backPegboard: false,
              },
              {
                type: "drawer",
                height: 660,
                label: "三层木抽屉",
                drawerCount: 3,
                drawerKind: "wood",
                backPegboard: false,
              },
            ],
          },
          {
            width: 580,
            zones: [
              {
                type: "open",
                height: 400,
                label: "顶部收纳盒",
                backPegboard: false,
              },
              {
                type: "pegboard",
                height: 720,
                label: "洞洞板饰品区",
                backPegboard: true,
              },
              {
                type: "shelves",
                height: 920,
                label: "叠放层板区",
                shelfCount: 3,
                backPegboard: false,
              },
            ],
          },
        ],
      },
    },
    {
      id: "minimal-2col",
      name: "单人极简双列衣柜",
      desc: "1400×550×2100 · 长衣 + 双层短衣 + 双抽屉，小户型首选",
      config: {
        width: 1400,
        depth: 550,
        height: 2100,
        profileSeries: "3030",
        kickHeight: 0,
        floorType: "none",
        includeFloorInHeight: true,
        connectionType: "none",
        topBoard: true,
        bottomBoard: true,
        shelfBoards: true,
        boardThickness: 12,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "open",
        rightSide: "open",
        backMode: "open",
        pegboardStyleId: "wood-circle",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 70,
        columns: [
          {
            width: 650,
            zones: [
              {
                type: "open",
                height: 380,
                label: "顶部大件区",
                backPegboard: false,
              },
              {
                type: "hang-long",
                height: 1320,
                label: "长衣挂衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 70,
                backPegboard: false,
              },
              {
                type: "open",
                height: 260,
                label: "底部鞋靴区",
                backPegboard: false,
              },
            ],
          },
          {
            width: 660,
            zones: [
              {
                type: "open",
                height: 380,
                label: "顶部收纳区",
                backPegboard: false,
              },
              {
                type: "hang-short",
                height: 960,
                label: "短衣上衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 70,
                backPegboard: false,
              },
              {
                type: "drawer",
                height: 620,
                label: "双层抽屉区",
                drawerCount: 2,
                drawerKind: "wood",
                backPegboard: false,
              },
            ],
          },
        ],
      },
    },
    {
      id: "pegboard-studio",
      name: "工业风洞洞板收纳衣柜",
      desc: "1600×550×2100 · 两侧洞洞板 + 局部背洞洞板 + 裤架 + 抽屉",
      config: {
        width: 1600,
        depth: 550,
        height: 2100,
        profileSeries: "3030",
        kickHeight: 0,
        floorType: "none",
        includeFloorInHeight: true,
        connectionType: "none",
        topBoard: true,
        bottomBoard: true,
        shelfBoards: true,
        boardThickness: 12,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "pegboard",
        rightSide: "pegboard",
        backMode: "open",
        pegboardStyleId: "metal-slot",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 70,
        columns: [
          {
            width: 540,
            zones: [
              {
                type: "pegboard",
                height: 960,
                label: "洞洞板挂件区",
                backPegboard: true,
              },
              {
                type: "shelves",
                height: 960,
                label: "叠放陈列区",
                shelfCount: 3,
                backPegboard: false,
              },
            ],
          },
          {
            width: 540,
            zones: [
              {
                type: "hang-short",
                height: 1020,
                label: "外套挂衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 70,
                backPegboard: false,
              },
              {
                type: "pants",
                height: 900,
                label: "多杆裤架区",
                rodType: "sk-14",
                pantsRodCount: 3,
                backPegboard: false,
              },
            ],
          },
          {
            width: 400,
            zones: [
              {
                type: "shelves",
                height: 1260,
                label: "包包帽架区",
                shelfCount: 3,
                backPegboard: true,
              },
              {
                type: "drawer",
                height: 660,
                label: "三层抽屉区",
                drawerCount: 3,
                drawerKind: "wood",
                backPegboard: false,
              },
            ],
          },
        ],
      },
    },
    {
      id: "entryway-combo",
      name: "玄关次净衣/鞋靴组合",
      desc: "1200×450×2000 · 进门挂外套 + 洞洞板钥匙区 + 鞋架 + 扫地机留空",
      config: {
        width: 1200,
        depth: 450,
        height: 2000,
        profileSeries: "2020",
        kickHeight: 0,
        floorType: "none",
        includeFloorInHeight: true,
        connectionType: "none",
        topBoard: true,
        bottomBoard: true,
        shelfBoards: true,
        boardThickness: 12,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "panel",
        rightSide: "open",
        backMode: "open",
        pegboardStyleId: "wood-circle",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 65,
        columns: [
          {
            width: 620,
            zones: [
              {
                type: "hang-long",
                height: 1320,
                label: "次净衣外套区",
                rodType: "sk-14",
                rodTopOffsetMm: 65,
                backPegboard: false,
              },
              {
                type: "shelves",
                height: 460,
                label: "常用鞋架区",
                shelfCount: 2,
                backPegboard: false,
              },
            ],
          },
          {
            width: 520,
            zones: [
              {
                type: "pegboard",
                height: 840,
                label: "钥匙/包包洞洞板",
                backPegboard: true,
              },
              {
                type: "drawer",
                height: 440,
                label: "双层杂物抽屉",
                drawerCount: 2,
                drawerKind: "wood",
                backPegboard: false,
              },
              {
                type: "shelves",
                height: 500,
                label: "底部鞋靴层板",
                shelfCount: 2,
                backPegboard: false,
              },
            ],
          },
        ],
      },
    },
  ]);
function fn4(arg6 = "couple-3col") {
  let local1 = value10.find((arg7) => arg7.id === arg6) || value10[0];
  return fn11(structuredClone(local1.config));
}
function fn5(arg8) {
  return value1.find((arg9) => arg9.id === arg8) || value1[1];
}
function fn6(arg10) {
  return value4.find((arg11) => arg11.id === arg10) || value4[0];
}
function fn7(arg12) {
  return value9.find((arg13) => arg13.id === arg12) || value9[0];
}
function fn8(arg14) {
  return value2.find((arg15) => arg15.id === arg14) || value2[0];
}
function fn9(arg16) {
  return value5.find((arg17) => arg17.id === arg16) || value5[1];
}
function fn10(arg18, arg19, arg20 = 180) {
  let local2 = arg18.length;
  if (!local2) return [];
  let local3 = Math.max(local2 * arg20, Math.round(arg19)),
    local4 =
      arg18.reduce(
        (arg21, arg22) => arg21 + Math.max(arg20, Number(arg22) || arg20),
        0,
      ) || 1,
    local5 = arg18.map((arg23) =>
      Math.max(
        arg20,
        Math.round((Math.max(arg20, Number(arg23) || arg20) / local4) * local3),
      ),
    ),
    local6 = local3 - local5.reduce((arg24, arg25) => arg24 + arg25, 0),
    local7 = 0;
  for (; local6 !== 0 && local7++ < 100;)
    for (let local8 = local5.length - 1; local8 >= 0 && local6 !== 0; local8--)
      local6 > 0
        ? ((local5[local8] += 1), (local6 -= 1))
        : local5[local8] > arg20 && ((local5[local8] -= 1), (local6 += 1));
  return local5;
}
function fn11(arg26 = {}) {
  let local9 = fn5(arg26.profileSeries || "3030"),
    local10 = local9.size,
    local11 = fn2(fn1(arg26.width ?? 1800), Math.max(500, local10 * 6), 6000),
    local12 = fn2(fn1(arg26.depth ?? 550), Math.max(320, local10 * 4), 1000),
    local13 = fn2(fn1(arg26.height ?? 2200), 1000, 3200),
    local14 = fn6(arg26.floorType || "none").id,
    local15 = fn6(local14).heightMm,
    local16 = arg26.includeFloorInHeight !== false,
    local17 = fn2(fn1(arg26.boardThickness ?? fn3(local9.id)), 5, 36),
    local18 = arg26.boardMountMode === "inset" ? "inset" : "overlay",
    local19 = arg26.topBoard !== false,
    local20 = value6.some((arg27) => arg27.id === arg26.leftSide)
      ? arg26.leftSide
      : "open",
    local21 = value6.some((arg28) => arg28.id === arg26.rightSide)
      ? arg26.rightSide
      : "open",
    local22 = local20 === "panel" ? local17 : 0,
    local23 = local21 === "panel" ? local17 : 0,
    local24 = local19 && local18 === "overlay" ? local17 : 0,
    local25 = Math.max(800, (local16 ? local13 - local15 : local13) - local24),
    local26 = Math.max(local10 * 4, local11 - local22 - local23),
    local27 = fn2(fn1(arg26.kickHeight ?? 0), 0, Math.min(400, local25 - 500)),
    local28 = fn8(arg26.defaultRodType || "sk-14").id,
    local29 = fn2(fn1(arg26.rodTopOffsetMm ?? 70), 35, 200),
    local30 =
      Array.isArray(arg26.columns) && arg26.columns.length
        ? arg26.columns.slice(0, 6)
        : [
            {
              width: 600,
              zones: [
                {
                  type: "hang-long",
                  height: 1600,
                },
              ],
            },
            {
              width: 600,
              zones: [
                {
                  type: "hang-short",
                  height: 950,
                },
                {
                  type: "drawer",
                  height: 650,
                  drawerCount: 3,
                },
              ],
            },
          ],
    local31 = local30.length,
    local32 = Math.max(local31 * 220, local26 - (local31 + 1) * local10),
    local33 = fn10(
      local30.map(
        (arg29) => Number(arg29?.width) || Math.round(local32 / local31),
      ),
      local32,
      220,
    ),
    local34 = Math.max(400, local25 - local27 - 2 * local10),
    local35 = local30.map((arg30, arg31) => {
      let local36 =
          Array.isArray(arg30?.zones) && arg30.zones.length
            ? arg30.zones.slice(0, 6)
            : [
                {
                  type: "open",
                  height: local34,
                },
              ],
        local37 = local36.length,
        local38 = Math.max(local37 * 180, local34 - (local37 - 1) * local10),
        local39 = fn10(
          local36.map(
            (arg32) => Number(arg32?.height) || Math.round(local38 / local37),
          ),
          local38,
          180,
        ),
        local40 = local36.map((arg33, arg34) => {
          let local41 = value3.some((arg35) => arg35.id === arg33?.type)
              ? arg33.type
              : "open",
            local42 = value3.find((arg36) => arg36.id === local41);
          return {
            id: arg33?.id || "z-" + arg31 + "-" + arg34,
            type: local41,
            height: local39[arg34],
            label:
              typeof arg33?.label == "string" && arg33.label.trim()
                ? arg33.label.trim()
                : local42.label,
            rodType: fn8(arg33?.rodType || local42.defaultRod || local28).id,
            rodTopOffsetMm: fn2(fn1(arg33?.rodTopOffsetMm ?? local29), 35, 200),
            drawerCount: fn2(Math.round(Number(arg33?.drawerCount) || 2), 1, 4),
            drawerKind:
              arg33?.drawerKind === "aluminum-acrylic"
                ? "aluminum-acrylic"
                : "wood",
            shelfCount: fn2(Math.round(Number(arg33?.shelfCount) || 2), 1, 6),
            pantsRodCount: fn2(
              Math.round(Number(arg33?.pantsRodCount) || 3),
              2,
              6,
            ),
            backPegboard: local41 === "pegboard" ? true : !!arg33?.backPegboard,
          };
        });
      return {
        id: arg30?.id || "col-" + arg31,
        width: local33[arg31],
        zones: local40,
      };
    });
  return {
    width: local11,
    depth: local12,
    height: local13,
    profileSeries: local9.id,
    floorType: local14,
    includeFloorInHeight: local16,
    kickHeight: local27,
    topBoard: arg26.topBoard !== false,
    bottomBoard: arg26.bottomBoard !== false,
    shelfBoards: arg26.shelfBoards !== false,
    boardThickness: local17,
    boardMountMode: local18,
    boardMaterialId: value8.some((arg37) => arg37.id === arg26.boardMaterialId)
      ? arg26.boardMaterialId
      : value8[0].id,
    leftSide: value6.some((arg38) => arg38.id === arg26.leftSide)
      ? arg26.leftSide
      : "open",
    rightSide: value6.some((arg39) => arg39.id === arg26.rightSide)
      ? arg26.rightSide
      : "open",
    backMode: value7.some((arg40) => arg40.id === arg26.backMode)
      ? arg26.backMode
      : "open",
    pegboardStyleId: fn7(arg26.pegboardStyleId || "wood-circle").id,
    defaultRodType: local28,
    rodTopOffsetMm: local29,
    connectionType: value5.some((arg41) => arg41.id === arg26.connectionType)
      ? arg26.connectionType
      : "none",
    connectionCornerInner: arg26.connectionCornerInner !== false,
    connectionFlatShape: ["auto", "L", "T", "+"].includes(
      arg26.connectionFlatShape,
    )
      ? arg26.connectionFlatShape
      : "auto",
    columns: local35,
  };
}
function fn12(arg42) {
  let local43 = fn11(arg42),
    local44 = fn5(local43.profileSeries),
    local45 = local44.size,
    local46 = fn6(local43.floorType).heightMm,
    local47 = local43.leftSide === "panel" ? local43.boardThickness : 0,
    local48 = local43.rightSide === "panel" ? local43.boardThickness : 0,
    local49 =
      local43.topBoard && local43.boardMountMode === "overlay"
        ? local43.boardThickness
        : 0,
    local50 = Math.max(local45 * 4, local43.width - local47 - local48),
    local51 = Math.max(
      800,
      (local43.includeFloorInHeight
        ? local43.height - local46
        : local43.height) - local49,
    ),
    local52 = local51 + local46 + local49,
    local53 = local46 + local43.kickHeight,
    local54 = local46 + local51,
    local55 = local43.depth - 2 * local45,
    local56 = [],
    local57 = [],
    local58 = local47,
    local59 = [];
  for (let local67 = 0; local67 < local43.columns.length; local67++) {
    let local68 = local43.columns[local67];
    local57.push(local58);
    let local69 = local58 + local45,
      local70 = local69 + local68.width;
    local68.width > local44.maxSpanWarn &&
      local56.push(
        "第 " +
          (local67 + 1) +
          " 列净宽 " +
          local68.width +
          " mm 超过 " +
          local43.profileSeries +
          " 推荐跨度（" +
          local44.maxSpanWarn +
          " mm），建议升级型材或拆分立柱",
      );
    let local71 = local54 - local45,
      local72 = [];
    for (let local73 = 0; local73 < local68.zones.length; local73++) {
      let local74 = local68.zones[local73],
        local75 = local71,
        local76 =
          local73 === local68.zones.length - 1
            ? local53 + local45
            : local75 - local74.height,
        local77 = Math.max(100, Math.round((local75 - local76) * 2) / 2);
      if (
        (local74.type === "hang-long" &&
          local77 < 1250 &&
          local56.push(
            "第 " +
              (local67 + 1) +
              " 列「" +
              local74.label +
              "」净高 " +
              local77 +
              " mm 偏矮，长款大衣/连衣裙建议 ≥ 1300 mm",
          ),
        local74.type === "hang-double" &&
          local77 < 1500 &&
          local56.push(
            "第 " +
              (local67 + 1) +
              " 列「" +
              local74.label +
              "」双层挂衣净高 " +
              local77 +
              " mm 偏紧，建议 ≥ 1600 mm",
          ),
        local74.type === "drawer")
      ) {
        let local78 = Math.round(local77 / local74.drawerCount);
        (local78 < 130 &&
          local56.push(
            "第 " +
              (local67 + 1) +
              " 列「" +
              local74.label +
              "」单层抽屉高约 " +
              local78 +
              " mm，建议减少层数或拉高区格",
          ),
          local43.depth < 380 &&
            local56.push(
              "衣柜总深 " +
                local43.depth +
                " mm 较浅，抽屉建议总深 ≥ 400 mm 以适配标准滑轨",
            ));
      }
      (local72.push({
        colIndex: local67,
        zoneIndex: local73,
        zone: local74,
        x0: local69,
        x1: local70,
        width: local68.width,
        y0: local45,
        y1: local43.depth - local45,
        depth: local55,
        z0: local76,
        z1: local75,
        height: local77,
        hasBottomDivider: local73 < local68.zones.length - 1,
      }),
        (local71 = local76 - local45));
    }
    (local59.push({
      colIndex: local67,
      col: local68,
      x0: local69,
      x1: local70,
      width: local68.width,
      zones: local72,
    }),
      (local58 = local70));
  }
  local57.push(local58);
  let local60 = 0,
    local61 = 0,
    local62 = 0,
    local63 = 0,
    local64 = local57.length * 2 * local51;
  ((local64 += local43.columns.reduce(
    (arg43, arg44) => arg43 + arg44.width * 4,
    0,
  )),
    (local64 += local57.length * 2 * local55));
  for (let local79 of local59)
    for (let local80 of local79.zones) {
      if (
        (local80.hasBottomDivider &&
          ((local64 += local80.width * 2 + local55 * 2),
          local43.shelfBoards && (local63 += 1)),
        local80.zone.type === "hang-long" || local80.zone.type === "hang-short")
      )
        local60 += 1;
      else {
        if (local80.zone.type === "hang-double") local60 += 2;
        else {
          if (local80.zone.type === "pants")
            local60 += local80.zone.pantsRodCount;
          else {
            if (local80.zone.type === "shelves") {
              let local81 = local80.zone.shelfCount;
              ((local64 += local81 * (local80.width * 2 + local55 * 2)),
                local43.shelfBoards && (local63 += local81));
            } else
              local80.zone.type === "drawer" &&
                ((local61 += local80.zone.drawerCount),
                (local64 += local80.zone.drawerCount * 2 * local55));
          }
        }
      }
      local80.zone.backPegboard &&
        local43.backMode !== "pegboard" &&
        (local62 += 1);
    }
  (local43.leftSide === "pegboard" && (local62 += 1),
    local43.rightSide === "pegboard" && (local62 += 1),
    local43.backMode === "pegboard" && (local62 += 1));
  let local65 =
    local63 +
    (local43.topBoard ? 1 : 0) +
    (local43.bottomBoard ? local43.columns.length : 0);
  (local43.leftSide === "panel" && (local65 += 1),
    local43.rightSide === "panel" && (local65 += 1),
    local43.backMode === "panel" && (local65 += 1));
  let local66 = {
    profileMeters: Math.round(local64 / 100) / 10,
    postCount: local57.length * 2,
    floorCount: local43.floorType === "none" ? 0 : local57.length * 2,
    boardCount: local65,
    pegboardCount: local62,
    drawerTotal: local61,
    rodCount: local60,
    totalHeight: local52,
    frameHeight: local51,
  };
  return {
    config: local43,
    seriesSize: local45,
    floorLift: local46,
    leftPanelDeduct: local47,
    rightPanelDeduct: local48,
    topPanelDeduct: local49,
    frameWidth: local50,
    frameHeight: local51,
    totalHeight: local52,
    bottomBeamZ0: local53,
    topBeamZ1: local54,
    innerDepth: local55,
    postsX: local57,
    columns: local59,
    warnings: local56,
    stats: local66,
  };
}
function fn13(arg45, arg46) {
  let local82 = (arg45?.items || []).filter(
      (arg47) =>
        arg47.kind === "profile" &&
        arg47.mesh &&
        Math.abs(
          (arg47.bounds?.size?.[0] || 0) - (arg47.bounds?.size?.[1] || 0),
        ) < 0.001,
    ),
    local83 = Number(arg46.slice(0, 2)),
    local84 = local82.filter(
      (arg48) => Math.abs(arg48.bounds.size[0] - local83) < 0.2,
    ),
    local85 = local84.length ? local84 : local82;
  return (
    local85.find((arg49) =>
      String(arg49.abstractId || "").includes(
        "PROF" + local83 + "-PUBLIC-" + arg46 + "L",
      ),
    ) ||
    local85.find((arg50) =>
      String(arg50.abstractId || "").includes(
        "PROF" + local83 + "-" + arg46 + "L",
      ),
    ) ||
    local85.find((arg51) =>
      String(arg51.abstractId || "").includes("PROF" + local83 + "-"),
    ) ||
    local85[0]
  );
}
function fn14(arg52) {
  let local86 = Math.max(120, fn1(arg52)),
    local87 = "wardrobe-oval-rod-" + Math.round(local86 * 10),
    local88 = [],
    fn23 = (arg53, arg54, arg55) => {
      let local94 = arg53.index ? arg53 : arg53.toNonIndexed(),
        local95 = Array.from(local94.getAttribute("position").array),
        local96 = local94.index
          ? Array.from(local94.index.array)
          : Array.from(
              {
                length: local95.length / 3,
              },
              (arg56, arg57) => arg57,
            );
      local88.push({
        positions: local95,
        indices: local96,
        role: arg54,
        material: arg55,
      });
    },
    local89 = Math.max(20, local86 - 12),
    local90 = new THREE.Shape();
  local90.absellipse(0, 0, 7.5, 15, 0, Math.PI * 2, false, 0);
  let local91 = new THREE.ExtrudeGeometry(local90, {
    depth: local89,
    bevelEnabled: false,
    curveSegments: 20,
  });
  (local91.translate(0, 0, 6), fn23(local91, "rod", "aluminum-anodized"));
  for (let local97 of [0, local86 - 6]) {
    let local98 = new THREE.CylinderGeometry(18, 18, 6, 20);
    (local98.rotateX(Math.PI / 2),
      local98.translate(0, 0, local97 + 3),
      fn23(local98, "flange", "chrome-steel"));
  }
  let local92 = [-18, -18, 0],
    local93 = [18, 18, local86];
  return {
    id: local87,
    name: "椭圆铝合金挂衣杆 " + Math.round(local86) + " mm",
    kind: "accessory",
    programmatic: "wardrobe-oval-rod",
    sourceHash: "wardrobe-oval-rod:" + local86 + ":v1",
    wardrobeRodSpec: {
      version: 1,
      kind: "oval",
      lengthMm: local86,
      widthMm: 15,
      heightMm: 30,
    },
    bounds: {
      min: local92,
      max: local93,
      size: [
        local93[0] - local92[0],
        local93[1] - local92[1],
        local93[2] - local92[2],
      ],
    },
    meshData: {
      parts: local88,
      bounds: {
        min: local92,
        max: local93,
        size: [
          local93[0] - local92[0],
          local93[1] - local92[1],
          local93[2] - local92[2],
        ],
      },
    },
  };
}
function fn15({
  name: arg58,
  width: arg59,
  height: arg60,
  thickness: arg61,
  position: arg62,
  quaternion: arg63,
  materialId: arg64,
  groupName: arg65,
  wardrobeId: arg66,
}) {
  let local99 = fn1(arg59),
    local100 = fn1(arg60),
    local101 = fn1(arg61);
  return geometryCore_Wb("face", {
    name: arg58,
    polygon: [
      [0, 0],
      [local99, 0],
      [local99, local100],
      [0, local100],
    ],
    holes: [],
    depth: local101,
    position: arg62,
    quaternion: arg63,
    productionRole: "board",
    ...(arg64
      ? {
          materialId: arg64,
        }
      : {}),
    groupName: arg65,
    ...(arg66
      ? {
          wardrobeId: arg66,
        }
      : {}),
  });
}
function fn16(arg67, arg68, arg69) {
  let local102 = -1 / 0;
  for (let local103 of arg67.entities || [])
    local103.hidden ||
      (Array.isArray(local103.position) &&
        Number.isFinite(local103.position[0]) &&
        (local102 = Math.max(local102, local103.position[0])));
  return Number.isFinite(local102)
    ? [Math.ceil((local102 + 400) / 100) * 100, 0, 0]
    : [0, 0, 0];
}
function fn17(arg70) {
  let local104 = geometryCore_J.filter((arg71) => arg71 <= arg70 - 25);
  return local104.length ? local104[local104.length - 1] : geometryCore_J[0];
}
function fn18(arg72) {
  ((arg72.assets = arg72.assets || {}),
    arg72.assets[materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.hash] ||
      (arg72.assets[materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.hash] =
        materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET));
}
async function fn19(
  arg73,
  {
    mode: arg74,
    centerWorld: arg75,
    normalWorld: arg76,
    expectedSize: arg77,
    thicknessOverride: arg82 = null,
    widthOverride: arg83 = null,
    name: arg78,
    materialId: arg79,
    groupName: arg80,
    wardrobeId: arg81,
  },
) {
  let local105 = arg73.doc.state,
    local106 = new THREE.Vector3(...arg75),
    local107 = new THREE.Vector3(...arg76).normalize(),
    local108 = local106.clone().addScaledVector(local107, 10000).toArray(),
    local109 =
      arg74 === "overlay"
        ? geometryCore_Fb(local105, {
            cameraPosition: local108,
          })
        : geometryCore_Eb(local105, {
            cameraPosition: local108,
          }),
    local110 = null,
    local111 = 1 / 0;
  for (let local122 of local109) {
    let local123 = new THREE.Vector3(...local122.axes.n);
    if (local123.dot(local107) < 0.999) continue;
    let local124 = Math.abs(local106.dot(local123) - local122.plane);
    if (local124 > 45) continue;
    let local125 = new THREE.Vector3(...local122.axes.u),
      local126 = new THREE.Vector3(...local122.axes.v),
      local127 = arg74 === "overlay" ? local122.outer : local122.inner,
      local128 = local127[1] - local127[0],
      local129 = local127[3] - local127[2],
      local130 = (local127[0] + local127[1]) / 2,
      local131 = (local127[2] + local127[3]) / 2,
      local132 = Math.abs(local106.dot(local125) - local130),
      local133 = Math.abs(local106.dot(local126) - local131);
    if (local132 > 25 || local133 > 25) continue;
    let local134 = Math.min(
      Math.abs(local128 - arg77[0]) + Math.abs(local129 - arg77[1]),
      Math.abs(local128 - arg77[1]) + Math.abs(local129 - arg77[0]),
    );
    if (local134 > 80) continue;
    let local135 = local124 * 4 + local132 + local133 + local134;
    local135 < local111 && ((local111 = local135), (local110 = local122));
  }
  if (!local110) return null;
  let local112 = geometryCore_Gb(
      local105,
      arg73.connectionRecipes,
      local110,
      arg74,
    ),
    local113 = {
      ...local112,
      ...(Number.isFinite(arg82)
        ? {
            thickness: arg82,
          }
        : {}),
      ...(arg74 === "overlay" && Number.isFinite(arg83)
        ? {
            width: arg83,
          }
        : {}),
      autoFasteners: local112.autoFasteners || geometryCore_sb(),
    },
    local114 = geometryCore_Ib(local105, local110, local113);
  ((local114.name = arg78),
    (local114.materialId = arg79),
    (local114.productionRole = "board"),
    (local114.groupName = arg80),
    (local114.wardrobeId = arg81));
  let local115 = (await materialCatalog_w(local114)).faces.map((arg84) => ({
      ...arg84,
      name: arg78,
      materialId: arg79,
      productionRole: "board",
      groupName: arg80,
      wardrobeId: arg81,
    })),
    local116 = local115[0],
    local117 = {
      ...local105,
      entities: [...local105.entities, ...local115],
    };
  local113.fastenerType === "shelf-support" &&
    local113.autoFasteners?.counts?.every((arg85) => arg85 === 1) &&
    geometryCore_yb(local117, local116);
  let local118 = geometryCore_xb(local117, local116),
    local119 = {};
  for (let local136 of local118) {
    if (local119[local136.series]) continue;
    let local137 = (arg73.catalog?.items || []).find((arg86) =>
      local113.fastenerType === "shelf-support"
        ? arg86.shelfSupportSeries === local136.series &&
          (arg86.shelfSupportFace || "front") ===
            (local113.supportFace || "front")
        : arg86.boardFastenerSeries === local136.series,
    );
    local137 &&
      (local119[local136.series] = await arg73.catalog.load(local137.id));
  }
  let local120 = local118.filter((arg87) => local119[arg87.series]),
    local121 = [];
  return (
    local120.length === local118.length &&
      local118.length &&
      (local121 = geometryCore_zb(local117, local116, local119).map(
        (arg88) => ({
          ...arg88,
          groupName: arg80,
          wardrobeId: arg81,
        }),
      )),
    arg73.doc.transact("添加" + arg78, (arg89) => {
      fn18(arg89);
      for (let local138 of Object.values(local119))
        arg89.definitions[local138.id] ||
          (arg89.definitions[local138.id] = local138);
      arg89.entities.push(...local115, ...local121);
    }),
    {
      faces: local115,
      kits: local121,
    }
  );
}
async function fn20(
  arg90,
  {
    pegEntityId: arg91,
    centerWorld: arg92,
    normalWorld: arg93,
    expectedSize: arg94,
    thickness: arg95,
    name: arg96,
    groupName: arg97,
    wardrobeId: arg98,
  },
) {
  let local139 = arg90.doc.state,
    local140 = new THREE.Vector3(...arg92),
    local141 = new THREE.Vector3(...arg93).normalize(),
    local142 = local140.clone().addScaledVector(local141, 10000).toArray(),
    local143 = geometryCore_Eb(local139, {
      cameraPosition: local142,
    }),
    local144 = null,
    local145 = 1 / 0;
  for (let local157 of local143) {
    let local158 = new THREE.Vector3(...local157.axes.n);
    if (local158.dot(local141) < 0.999) continue;
    let local159 = Math.abs(local140.dot(local158) - local157.plane);
    if (local159 > 45) continue;
    let local160 = new THREE.Vector3(...local157.axes.u),
      local161 = new THREE.Vector3(...local157.axes.v),
      local162 = local157.inner,
      local163 = local162[1] - local162[0],
      local164 = local162[3] - local162[2],
      local165 = (local162[0] + local162[1]) / 2,
      local166 = (local162[2] + local162[3]) / 2,
      local167 = Math.abs(local140.dot(local160) - local165),
      local168 = Math.abs(local140.dot(local161) - local166);
    if (local167 > 25 || local168 > 25) continue;
    let local169 = Math.min(
      Math.abs(local163 - arg94[0]) + Math.abs(local164 - arg94[1]),
      Math.abs(local163 - arg94[1]) + Math.abs(local164 - arg94[0]),
    );
    if (local169 > 80) continue;
    let local170 = local159 * 4 + local167 + local168 + local169;
    local170 < local145 && ((local145 = local170), (local144 = local157));
  }
  if (!local144) return [];
  let local146 = geometryCore_Gb(
      local139,
      arg90.connectionRecipes,
      local144,
      "inset",
    ),
    local147 =
      local146.fastenerType === "shelf-support"
        ? ["shelf-support", "board-fastener"]
        : [local146.fastenerType, "board-fastener", "shelf-support"],
    local148 = null,
    local149 = null,
    local150 = null,
    local151 = [];
  for (let local171 of [...new Set(local147)])
    try {
      let local172 = {
          ...local146,
          fastenerType: local171,
          thickness: Number.isFinite(arg95) ? arg95 : local146.thickness,
          autoFasteners: {
            version: 1,
            enabled: true,
            counts: [1, 1, 1, 1],
          },
        },
        local173 = geometryCore_Ib(local139, local144, local172);
      local173.id = arg91;
      let local174 = {
        ...local139,
        entities: [
          ...local139.entities.filter((arg99) => arg99.id !== arg91),
          local173,
        ],
      };
      local171 === "shelf-support" && geometryCore_yb(local174, local173);
      let local175 = geometryCore_xb(local174, local173);
      if (local175.length) {
        ((local148 = local172),
          (local149 = local174),
          (local150 = local173),
          (local151 = local175));
        break;
      }
    } catch {}
  if (!local151.length || !local148) return [];
  let local152 = {};
  for (let local176 of local151) {
    if (local152[local176.series]) continue;
    let local177 = (arg90.catalog?.items || []).find((arg100) =>
      local148.fastenerType === "shelf-support"
        ? arg100.shelfSupportSeries === local176.series &&
          (arg100.shelfSupportFace || "front") ===
            (local148.supportFace || "front")
        : arg100.boardFastenerSeries === local176.series,
    );
    local177 &&
      (local152[local176.series] = await arg90.catalog.load(local177.id));
  }
  if (
    local151.filter((arg101) => local152[arg101.series]).length !==
    local151.length
  )
    return [];
  let local153 = geometryCore_zb(local149, local150, local152).map((arg102) => {
    let { boardFastenerMount: local178, ...local179 } = arg102;
    return {
      ...local179,
      pegboardFastenerMount: {
        pegboardId: arg91,
        edge: local178?.edge,
        index: local178?.index,
        kind: local178?.kind || local148.fastenerType,
      },
      groupName: arg97,
      wardrobeId: arg98,
    };
  });
  if (!local153.length) return [];
  let local154 = new THREE.Vector3(...local144.axes.n).normalize(),
    local155 = new THREE.Vector3(...local150.position).dot(local154),
    local156 = Number.isFinite(arg95) ? arg95 : local148.thickness || 12;
  return (
    arg90.doc.transact("添加" + arg96 + "连接件", (arg103) => {
      for (let local181 of Object.values(local152))
        arg103.definitions[local181.id] ||
          (arg103.definitions[local181.id] = local181);
      let local180 = arg103.entities.find((arg104) => arg104.id === arg91);
      if (
        local180 &&
        Array.isArray(local180.position) &&
        Array.isArray(local180.quaternion)
      ) {
        let local182 = new THREE.Vector3(0, 0, 1).applyQuaternion(
            new THREE.Quaternion(...local180.quaternion),
          ),
          local183 = new THREE.Vector3(...local180.position).dot(local154),
          local184 =
            (local182.dot(local154) >= 0 ? local155 : local155 + local156) -
            local183;
        Math.abs(local184) > 0.001 &&
          (local180.position = new THREE.Vector3(...local180.position)
            .addScaledVector(local154, local184)
            .toArray()
            .map(fn1));
      }
      arg103.entities.push(...local153);
    }),
    local153
  );
}
async function fn21(arg105, arg106, { origin: arg107 = null } = {}) {
  let local185 = fn12(arg106),
    {
      config: local186,
      seriesSize: local187,
      floorLift: local188,
      leftPanelDeduct: local189,
      rightPanelDeduct: local190,
      topPanelDeduct: local191,
      frameWidth: local192,
      frameHeight: local193,
      totalHeight: local194,
      bottomBeamZ0: local195,
      topBeamZ1: local196,
      innerDepth: local197,
      postsX: local198,
      columns: local199,
    } = local185,
    local200 = local189,
    local201 = local189 + local192,
    local202 = fn13(arg105.catalog, local186.profileSeries);
  if (!local202)
    throw Error("未在组件库中找到 " + local186.profileSeries + " 方形铝型材");
  let local203 = await arg105.catalog.load(local202.id),
    local204 = null;
  if (
    local199.some((arg108) =>
      arg108.zones.some(
        (arg109) =>
          ["hang-long", "hang-short", "hang-double", "pants"].includes(
            arg109.zone.type,
          ) && arg109.zone.rodType === "profile-rod",
      ),
    )
  ) {
    let local238 = fn13(arg105.catalog, "2020");
    local238 && (local204 = await arg105.catalog.load(local238.id));
  }
  let local205 =
      arg107 || fn16(arg105.doc.state, local186.width, local186.depth),
    local206 =
      "开放式衣柜 " +
      Math.round(local186.width) +
      "×" +
      Math.round(local186.depth) +
      "×" +
      Math.round(local194),
    local207 = "wardrobe-" + crypto.randomUUID().slice(0, 8),
    fn24 = ([arg110, arg111, arg112]) => [
      fn1(local205[0] + arg110),
      fn1(local205[1] + arg111),
      fn1(local205[2] + arg112),
    ],
    local208 = {
      [local203.id]: local203,
    };
  local204 && (local208[local204.id] = local204);
  let local209 = [],
    fn25 = (arg113, arg114, arg115, arg116 = local203) => {
      let local239 = new THREE.Vector3(...fn24(arg113)),
        local240 = new THREE.Vector3(...fn24(arg114)),
        local241 = fn1(local239.distanceTo(local240));
      if (local241 < 10) return null;
      let local242 = local240.clone().sub(local239).normalize(),
        local243 = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          local242,
        ),
        local244 = arg116.bounds || arg116.meshData.bounds,
        local245 = new THREE.Vector3(
          (local244.min[0] + local244.max[0]) / 2,
          (local244.min[1] + local244.max[1]) / 2,
          0,
        ),
        local246 = local239
          .clone()
          .sub(local245.applyQuaternion(local243))
          .toArray(),
        local247 = geometryCore_Wb("component", {
          name: arg115,
          componentId: arg116.id,
          position: local246,
          quaternion: local243.toArray(),
          length: local241,
          groupName: local206,
          wardrobeId: local207,
        });
      return (local209.push(local247), local247);
    },
    local210 = [],
    local211 = [],
    local212 = Array.from(
      {
        length: local198.length,
      },
      () => [],
    ),
    fn26 = (arg117, arg118, arg119) => {
      let local248 = fn1(arg118),
        local249 = local212[arg117].find(
          (arg120) => Math.abs(arg120.z - local248) < local187 - 0.5,
        );
      if (local249) return local249.entity;
      let local250 = local198[arg117] + local187 / 2,
        local251 = fn25(
          [local250, local187, local248],
          [local250, local186.depth - local187, local248],
          arg119,
        );
      return (
        local251 &&
          local212[arg117].push({
            z: local248,
            entity: local251,
          }),
        local251
      );
    };
  for (let local252 = 0; local252 < local198.length; local252++) {
    let local253 = local198[local252] + local187 / 2,
      local254 = fn25(
        [local253, local187 / 2, local188],
        [local253, local187 / 2, local196],
        "衣柜前立柱 " + (local252 + 1),
      ),
      local255 = fn25(
        [local253, local186.depth - local187 / 2, local188],
        [local253, local186.depth - local187 / 2, local196],
        "衣柜后立柱 " + (local252 + 1),
      );
    (local210.push(local254),
      local211.push(local255),
      fn26(local252, local195 + local187 / 2, "衣柜底纵梁 " + (local252 + 1)),
      fn26(local252, local196 - local187 / 2, "衣柜顶纵梁 " + (local252 + 1)));
  }
  let local213 = [0, 0, 0, 1],
    local214 = new THREE.Quaternion()
      .setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(
          new THREE.Vector3(1, 0, 0),
          new THREE.Vector3(0, 0, 1),
          new THREE.Vector3(0, -1, 0),
        ),
      )
      .toArray(),
    local215 = new THREE.Quaternion()
      .setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(
          new THREE.Vector3(0, 1, 0),
          new THREE.Vector3(0, 0, 1),
          new THREE.Vector3(1, 0, 0),
        ),
      )
      .toArray(),
    local216 = local186.boardMaterialId || "marine-plywood",
    local217 = local186.boardThickness,
    local218 = fn7(local186.pegboardStyleId),
    local219 = local218.thickness || 12,
    local220 =
      local218.material === "wood"
        ? local216
        : local218.materialId || "aluminum-natural",
    local221 = [],
    local222 = [],
    local223 = [],
    local224 = [],
    fn27 = (
      arg121,
      arg122,
      arg123,
      arg124,
      arg125,
      arg126,
      arg127 = "inset",
    ) => {
      arg125 < 40 ||
        arg126 < 40 ||
        local224.push({
          mode: arg127,
          centerWorld: fn24([arg122 + arg125 / 2, arg123 + arg126 / 2, arg124]),
          normalWorld: [0, 0, 1],
          expectedSize: [arg125, arg126],
          thicknessOverride: local217,
          name: arg121,
          fallback: () =>
            fn15({
              name: arg121,
              width: arg125,
              height: arg126,
              thickness: local217,
              position: fn24([
                arg122,
                arg123,
                arg127 === "inset" ? arg124 - local217 : arg124,
              ]),
              quaternion: local213,
              materialId: local216,
              groupName: local206,
              wardrobeId: local207,
            }),
        });
    },
    fn28 = (arg128, arg129, arg130, arg131, arg132, arg133, arg134 = null) => {
      let local256 = fn8(arg128),
        local257 = local186.depth / 2;
      if (
        local256.kind === "shaft" &&
        local256.mode === "sk" &&
        Number.isFinite(arg134)
      ) {
        let local258 = fn1(arg134 + local187 / 2),
          local259 = fn26(arg129, local258, arg133 + "上方左纵梁"),
          local260 = fn26(arg129 + 1, local258, arg133 + "上方右纵梁");
        if (local259 && local260) {
          let local261 =
              local212[arg129].find(
                (arg135) => arg135.entity.id === local259.id,
              )?.z ?? local258,
            local262 =
              local212[arg129 + 1].find(
                (arg136) => arg136.entity.id === local260.id,
              )?.z ?? local258,
            local263 = fn1(local261 - local187 / 2),
            local264 = fn1(local262 - local187 / 2);
          local222.push({
            colIdx: arg129,
            endColIdx: arg129 + 1,
            zRef: local263,
            mode: "sk",
            leftRailId: local259.id,
            rightRailId: local260.id,
            leftPoint: fn24([
              local198[arg129] + local187 / 2,
              local257,
              local263,
            ]),
            rightPoint: fn24([
              local198[arg129 + 1] + local187 / 2,
              local257,
              local264,
            ]),
            leftNormal: [0, 0, -1],
            rightNormal: [0, 0, -1],
            diameter: local256.diameter,
          });
        }
      } else {
        if (local256.kind === "shaft") {
          let local265 = fn26(arg129, arg132, arg133 + "左挂杆支承梁"),
            local266 = fn26(arg129 + 1, arg132, arg133 + "右挂杆支承梁");
          if (local265 && local266) {
            let local267 =
                local212[arg129].find(
                  (arg137) => arg137.entity.id === local265.id,
                )?.z ?? arg132,
              local268 =
                local212[arg129 + 1].find(
                  (arg138) => arg138.entity.id === local266.id,
                )?.z ?? arg132,
              local269 =
                Math.abs(local267 - local268) < 0.5 ? local267 : arg132;
            local222.push({
              mode: "shf",
              leftRailId: local265.id,
              rightRailId: local266.id,
              leftPoint: fn24([
                local198[arg129] + local187,
                local257,
                local269,
              ]),
              rightPoint: fn24([local198[arg129 + 1], local257, local269]),
              leftNormal: [1, 0, 0],
              rightNormal: [-1, 0, 0],
              diameter: local256.diameter,
            });
          }
        } else {
          if (local256.kind === "oval") {
            let local270 = arg131 - arg130,
              local271 = fn14(local270);
            local208[local271.id] = local271;
            let local272 = new THREE.Quaternion().setFromUnitVectors(
              new THREE.Vector3(0, 0, 1),
              new THREE.Vector3(1, 0, 0),
            );
            local209.push(
              geometryCore_Wb("component", {
                name: arg133 + "椭圆挂衣杆",
                componentId: local271.id,
                position: fn24([arg130, local257, arg132]),
                quaternion: local272.toArray(),
                groupName: local206,
                wardrobeId: local207,
              }),
            );
          } else
            local256.kind === "profile" &&
              local204 &&
              fn25(
                [arg130, local257, arg132],
                [arg131, local257, arg132],
                arg133 + "型材挂衣杆",
                local204,
              );
        }
      }
    };
  for (let local273 of local199) {
    let local274 = local273.colIndex;
    (fn25(
      [local273.x0, local187 / 2, local195 + local187 / 2],
      [local273.x1, local187 / 2, local195 + local187 / 2],
      "第" + (local274 + 1) + "列底前横梁",
    ),
      fn25(
        [local273.x0, local186.depth - local187 / 2, local195 + local187 / 2],
        [local273.x1, local186.depth - local187 / 2, local195 + local187 / 2],
        "第" + (local274 + 1) + "列底后横梁",
      ),
      fn25(
        [local273.x0, local187 / 2, local196 - local187 / 2],
        [local273.x1, local187 / 2, local196 - local187 / 2],
        "第" + (local274 + 1) + "列顶前横梁",
      ),
      fn25(
        [local273.x0, local186.depth - local187 / 2, local196 - local187 / 2],
        [local273.x1, local186.depth - local187 / 2, local196 - local187 / 2],
        "第" + (local274 + 1) + "列顶后横梁",
      ),
      local186.bottomBoard &&
        fn27(
          "第" + (local274 + 1) + "列底板",
          local273.x0,
          local187,
          local195 + local187,
          local273.width,
          local197,
          "inset",
        ));
    for (let local275 of local273.zones) {
      let local276 = local275.zone;
      if (local275.hasBottomDivider) {
        let local277 = local275.z0 - local187 / 2;
        (fn25(
          [local275.x0, local187 / 2, local277],
          [local275.x1, local187 / 2, local277],
          "第" + (local274 + 1) + "列隔层前梁",
        ),
          fn25(
            [local275.x0, local186.depth - local187 / 2, local277],
            [local275.x1, local186.depth - local187 / 2, local277],
            "第" + (local274 + 1) + "列隔层后梁",
          ),
          fn26(local274, local277, "第" + (local274 + 1) + "列隔层左纵梁"),
          fn26(local274 + 1, local277, "第" + (local274 + 1) + "列隔层右纵梁"),
          local186.shelfBoards &&
            fn27(
              "第" + (local274 + 1) + "列隔层板",
              local275.x0,
              local187,
              local275.z0,
              local275.width,
              local197,
              "inset",
            ));
      }
      if (local276.type === "hang-long" || local276.type === "hang-short") {
        let local278 = fn2(
          local275.z1 - local276.rodTopOffsetMm,
          local275.z0 + 120,
          local275.z1 - Math.max(40, local187 + 10),
        );
        fn28(
          local276.rodType,
          local274,
          local275.x0,
          local275.x1,
          local278,
          local276.label,
          local275.z1,
        );
      } else {
        if (local276.type === "hang-double") {
          let local279 = fn2(
              local275.z1 - local276.rodTopOffsetMm,
              local275.z0 + 300,
              local275.z1 - Math.max(40, local187 + 10),
            ),
            local280 = fn2(
              local275.z0 + local275.height / 2 - local276.rodTopOffsetMm,
              local275.z0 + 120,
              local279 - 250,
            );
          (fn28(
            local276.rodType,
            local274,
            local275.x0,
            local275.x1,
            local279,
            local276.label + "(上)",
            local275.z1,
          ),
            fn28(
              local276.rodType,
              local274,
              local275.x0,
              local275.x1,
              local280,
              local276.label + "(下)",
              null,
            ));
        } else {
          if (local276.type === "pants") {
            let local281 = fn2(local276.pantsRodCount || 3, 2, 6),
              local282 = fn2(
                local275.z1 - Math.min(90, local276.rodTopOffsetMm),
                local275.z0 + 150,
                local275.z1 - Math.max(40, local187 + 10),
              ),
              local283 = fn26(local274, local282, local276.label + "左支承梁"),
              local284 = fn26(
                local274 + 1,
                local282,
                local276.label + "右支承梁",
              ),
              local285 = fn8(local276.rodType),
              local286 = (local197 - 80) / Math.max(1, local281 - 1);
            for (let local287 = 0; local287 < local281; local287++) {
              let local288 = local187 + 40 + local287 * local286;
              if (local285.kind === "shaft" && local283 && local284)
                local222.push({
                  leftRailId: local283.id,
                  rightRailId: local284.id,
                  leftPoint: fn24([
                    local198[local274] + local187,
                    local288,
                    local282,
                  ]),
                  rightPoint: fn24([
                    local198[local274 + 1],
                    local288,
                    local282,
                  ]),
                  diameter: local285.diameter,
                });
              else {
                if (local285.kind === "oval") {
                  let local289 = fn14(local275.width);
                  local208[local289.id] = local289;
                  let local290 = new THREE.Quaternion().setFromUnitVectors(
                    new THREE.Vector3(0, 0, 1),
                    new THREE.Vector3(1, 0, 0),
                  );
                  local209.push(
                    geometryCore_Wb("component", {
                      name: local276.label + "裤杆 " + (local287 + 1),
                      componentId: local289.id,
                      position: fn24([local275.x0, local288, local282]),
                      quaternion: local290.toArray(),
                      groupName: local206,
                      wardrobeId: local207,
                    }),
                  );
                } else
                  local204 &&
                    fn25(
                      [local275.x0, local288, local282],
                      [local275.x1, local288, local282],
                      local276.label + "裤杆 " + (local287 + 1),
                      local204,
                    );
              }
            }
          } else {
            if (local276.type === "shelves") {
              let local291 = fn2(local276.shelfCount || 2, 1, 6),
                local292 = local275.height / (local291 + 1);
              for (let local293 = 1; local293 <= local291; local293++) {
                let local294 = fn1(local275.z0 + local292 * local293),
                  local295 = local212[local274].find(
                    (arg139) => Math.abs(arg139.z - local294) < local187 - 0.5,
                  ),
                  local296 = local212[local274 + 1].find(
                    (arg140) => Math.abs(arg140.z - local294) < local187 - 0.5,
                  ),
                  local297 =
                    local295 && !local296
                      ? local295.z
                      : local296 && !local295
                        ? local296.z
                        : local295 &&
                            local296 &&
                            Math.abs(local295.z - local296.z) < 0.5
                          ? local295.z
                          : null;
                (local297 !== null &&
                  local297 > local275.z0 + local187 &&
                  local297 < local275.z1 - local187 &&
                  (local294 = fn1(local297)),
                  fn25(
                    [local275.x0, local187 / 2, local294],
                    [local275.x1, local187 / 2, local294],
                    "第" + (local274 + 1) + "列层板前梁 " + local293,
                  ),
                  fn25(
                    [local275.x0, local186.depth - local187 / 2, local294],
                    [local275.x1, local186.depth - local187 / 2, local294],
                    "第" + (local274 + 1) + "列层板后梁 " + local293,
                  ),
                  fn26(
                    local274,
                    local294,
                    "第" + (local274 + 1) + "列层板左纵梁 " + local293,
                  ),
                  fn26(
                    local274 + 1,
                    local294,
                    "第" + (local274 + 1) + "列层板右纵梁 " + local293,
                  ),
                  local186.shelfBoards &&
                    fn27(
                      "第" + (local274 + 1) + "列层板 " + local293,
                      local275.x0,
                      local187,
                      local294 + local187 / 2,
                      local275.width,
                      local197,
                      "inset",
                    ));
              }
            } else {
              if (local276.type === "drawer") {
                let local298 = fn2(local276.drawerCount || 2, 1, 4),
                  local299 = local275.z0 + 4,
                  local300 = Math.max(120, local275.z1 - local299 - 4),
                  local301 = Math.floor(local300 / local298),
                  local302 = Math.max(110, local301 - 4);
                for (let local303 = 0; local303 < local298; local303++) {
                  let local304 = fn1(local299 + local303 * local301),
                    local305 = fn1(
                      local276.drawerKind === "aluminum-acrylic"
                        ? Math.max(
                            local304 + 10,
                            local275.z0 + local187 / 2 + 2,
                          )
                        : Math.max(
                            local304 + local302 / 2,
                            local275.z0 + local187 / 2 + 2,
                          ),
                    ),
                    local306 = fn26(
                      local274,
                      local305,
                      "第" +
                        (local274 + 1) +
                        "列抽屉" +
                        (local303 + 1) +
                        "左滑轨梁",
                    ),
                    local307 = fn26(
                      local274 + 1,
                      local305,
                      "第" +
                        (local274 + 1) +
                        "列抽屉" +
                        (local303 + 1) +
                        "右滑轨梁",
                    );
                  local306 &&
                    local307 &&
                    local223.push({
                      leftRailId: local306.id,
                      rightRailId: local307.id,
                      openingWidth: local275.width,
                      openingHeight: local302,
                      drawerKind: local276.drawerKind || "wood",
                      position: fn24([local275.x0, local187, local304]),
                      label: "第" + (local274 + 1) + "列抽屉 " + (local303 + 1),
                    });
                }
              }
            }
          }
        }
      }
      if (local276.backPegboard && local186.backMode !== "pegboard") {
        let local308 = fn1(local275.width - 4),
          local309 = fn1(local275.height - 4);
        local308 >= 100 &&
          local309 >= 100 &&
          local221.push({
            name: "第" + (local274 + 1) + "列「" + local276.label + "」洞洞板",
            width: local308,
            height: local309,
            position: fn24([
              local275.x0 + 2,
              local186.depth - local187 / 2 + local219 / 2,
              local275.z0 + 2,
            ]),
            quaternion: local214,
            centerWorld: fn24([
              local275.x0 + local275.width / 2,
              local186.depth - local187,
              local275.z0 + local275.height / 2,
            ]),
            normalWorld: [0, -1, 0],
            expectedSize: [local275.width, local275.height],
            thickness: local219,
          });
      }
    }
  }
  if (local186.topBoard) {
    if (
      (local186.boardMountMode === "inset" ? "inset" : "overlay") === "overlay"
    )
      local224.push({
        mode: "overlay",
        centerWorld: fn24([
          local200 + local192 / 2,
          local186.depth / 2,
          local196,
        ]),
        normalWorld: [0, 0, 1],
        expectedSize: [local192, local186.depth],
        thicknessOverride: local217,
        name: "衣柜顶板",
        fallback: () =>
          fn15({
            name: "衣柜顶板",
            width: local192,
            height: local186.depth,
            thickness: local217,
            position: fn24([local200, 0, local196]),
            quaternion: local213,
            materialId: local216,
            groupName: local206,
            wardrobeId: local207,
          }),
      });
    else {
      for (let local310 of local199)
        fn27(
          "第" + (local310.colIndex + 1) + "列顶板",
          local310.x0,
          local187,
          local196,
          local310.width,
          local197,
          "inset",
        );
    }
  }
  let local225 = fn1(local196 - local195),
    fn29 = (arg141, arg142, arg143, arg144) => {
      let local311 = [
          ...new Set(local212[arg141].map((arg145) => arg145.z)),
        ].sort((arg146, arg147) => arg146 - arg147),
        local312 = arg144 < 0 ? local200 : local201;
      for (let local313 = 0; local313 < local311.length - 1; local313++) {
        let local314 = fn1(local311[local313] + local187 / 2 + 2),
          local315 = fn1(local311[local313 + 1] - local187 / 2 - 2),
          local316 = fn1(local315 - local314);
        local316 >= 100 &&
          local197 - 4 >= 100 &&
          local221.push({
            name:
              local311.length > 2
                ? arg142 + "洞洞板 " + (local313 + 1)
                : arg142 + "洞洞板",
            width: fn1(local197 - 4),
            height: local316,
            position: fn24([arg143, local187 + 2, local314]),
            quaternion: local215,
            centerWorld: fn24([
              local312,
              local186.depth / 2,
              local314 + local316 / 2,
            ]),
            normalWorld: [arg144, 0, 0],
            expectedSize: [local197, local316],
            thickness: local219,
          });
      }
    };
  if (
    (local186.leftSide === "panel"
      ? local224.push({
          mode: "overlay",
          centerWorld: fn24([
            local200,
            local186.depth / 2,
            local195 + local225 / 2,
          ]),
          normalWorld: [-1, 0, 0],
          expectedSize: [local186.depth, local225],
          thicknessOverride: local217,
          name: "衣柜左侧全封板",
          fallback: () =>
            fn15({
              name: "衣柜左侧全封板",
              width: local186.depth,
              height: local225,
              thickness: local217,
              position: fn24([0, 0, local195]),
              quaternion: local215,
              materialId: local216,
              groupName: local206,
              wardrobeId: local207,
            }),
        })
      : local186.leftSide === "pegboard" &&
        fn29(0, "衣柜左侧", local200 + local187 / 2 - local219 / 2, -1),
    local186.rightSide === "panel"
      ? local224.push({
          mode: "overlay",
          centerWorld: fn24([
            local201,
            local186.depth / 2,
            local195 + local225 / 2,
          ]),
          normalWorld: [1, 0, 0],
          expectedSize: [local186.depth, local225],
          thicknessOverride: local217,
          name: "衣柜右侧全封板",
          fallback: () =>
            fn15({
              name: "衣柜右侧全封板",
              width: local186.depth,
              height: local225,
              thickness: local217,
              position: fn24([local201, 0, local195]),
              quaternion: local215,
              materialId: local216,
              groupName: local206,
              wardrobeId: local207,
            }),
        })
      : local186.rightSide === "pegboard" &&
        fn29(
          local198.length - 1,
          "衣柜右侧",
          local201 - local187 / 2 - local219 / 2,
          1,
        ),
    local186.backMode === "panel")
  )
    local224.push({
      mode: "overlay",
      centerWorld: fn24([
        local200 + local192 / 2,
        local186.depth,
        local195 + local225 / 2,
      ]),
      normalWorld: [0, 1, 0],
      expectedSize: [local192, local225],
      thicknessOverride: Math.min(local217, 12),
      name: "衣柜背面全封板",
      fallback: () =>
        fn15({
          name: "衣柜背面全封板",
          width: local192,
          height: local225,
          thickness: Math.min(local217, 12),
          position: fn24([
            local200,
            local186.depth + Math.min(local217, 12),
            local195,
          ]),
          quaternion: local214,
          materialId: local216,
          groupName: local206,
          wardrobeId: local207,
        }),
    });
  else {
    if (local186.backMode === "pegboard") {
      for (let local317 of local199)
        for (let local318 of local317.zones) {
          let local319 = fn1(local318.width - 4),
            local320 = fn1(local318.height - 4);
          local319 >= 100 &&
            local320 >= 100 &&
            local221.push({
              name:
                "第" +
                (local317.colIndex + 1) +
                "列「" +
                local318.zone.label +
                "」背洞洞板",
              width: local319,
              height: local320,
              position: fn24([
                local318.x0 + 2,
                local186.depth - local187 / 2 + local219 / 2,
                local318.z0 + 2,
              ]),
              quaternion: local214,
              centerWorld: fn24([
                local318.x0 + local318.width / 2,
                local186.depth - local187,
                local318.z0 + local318.height / 2,
              ]),
              normalWorld: [0, -1, 0],
              expectedSize: [local318.width, local318.height],
              thickness: local219,
            });
        }
    }
  }
  let local226 = 0,
    local227 = [];
  for (let local321 of local221) {
    let local322 = null;
    try {
      let local323 = await materialCatalog_p({
        ...local218,
        width: local321.width,
        height: local321.height,
        holeMode: "through",
      });
      ((local208[local323.id] = local323),
        (local322 = geometryCore_Wb("component", {
          name: local321.name,
          componentId: local323.id,
          position: local321.position,
          quaternion: local321.quaternion,
          materialId: local220,
          groupName: local206,
          wardrobeId: local207,
        })),
        local209.push(local322),
        local226++);
    } catch {
      let local324 = {
        ...local218,
        pitchX: Math.max(40, local218.pitchX * 1.5),
        pitchY: Math.max(40, local218.pitchY * 1.5),
        width: local321.width,
        height: local321.height,
        holeMode: "through",
      };
      try {
        let local325 = await materialCatalog_p(local324);
        ((local208[local325.id] = local325),
          (local322 = geometryCore_Wb("component", {
            name: local321.name,
            componentId: local325.id,
            position: local321.position,
            quaternion: local321.quaternion,
            materialId: local220,
            groupName: local206,
            wardrobeId: local207,
          })),
          local209.push(local322),
          local226++);
      } catch {}
    }
    local322 &&
      local321.centerWorld &&
      local321.normalWorld &&
      local227.push({
        ...local321,
        pegEntityId: local322.id,
      });
  }
  let local228 = new Set(local209.map((arg148) => arg148.id));
  arg105.doc.transact(
    "生成开放式衣柜 " +
      Math.round(local186.width) +
      "×" +
      Math.round(local186.depth) +
      "×" +
      Math.round(local194),
    (arg149) => {
      fn18(arg149);
      for (let [local326, local327] of Object.entries(local208))
        arg149.definitions[local326] ||
          (arg149.definitions[local326] = local327);
      arg149.entities.push(...local209);
    },
  );
  let local229 = 0,
    local230 = 0;
  for (let local328 of local224) {
    try {
      let local330 = await fn19(arg105, {
        ...local328,
        materialId: local216,
        groupName: local206,
        wardrobeId: local207,
      });
      if (local330?.faces?.length) {
        for (let local331 of local330.faces) local228.add(local331.id);
        for (let local332 of local330.kits || []) local228.add(local332.id);
        ((local229 += local330.faces.length),
          (local230 += (local330.kits || []).length));
        continue;
      }
    } catch {}
    let local329 = local328.fallback?.();
    local329 &&
      (arg105.doc.transact("添加" + local328.name, (arg150) => {
        (fn18(arg150), arg150.entities.push(local329));
      }),
      local228.add(local329.id),
      (local229 += 1));
  }
  for (let local333 of local227)
    try {
      let local334 = await fn20(arg105, {
        ...local333,
        groupName: local206,
        wardrobeId: local207,
      });
      for (let local335 of local334) local228.add(local335.id);
      local230 += local334.length;
    } catch {}
  let local231 = [],
    local232 = local222
      .filter(
        (arg151) => arg151.mode === "sk" && Number.isInteger(arg151.colIdx),
      )
      .sort(
        (arg152, arg153) =>
          arg152.diameter - arg153.diameter ||
          Math.round(arg152.zRef * 2) - Math.round(arg153.zRef * 2) ||
          arg152.colIdx - arg153.colIdx,
      );
  for (let local336 of local232) {
    let local337 = local231.at(-1);
    local337 &&
    local337.mode === "sk" &&
    local337.diameter === local336.diameter &&
    Math.abs(local337.zRef - local336.zRef) <= 1 &&
    local337.endColIdx === local336.colIdx
      ? ((local337.endColIdx = local336.endColIdx),
        (local337.intermediateRails = local337.intermediateRails || []),
        local337.intermediateRails.push({
          railId: local336.leftRailId,
          point: local336.leftPoint,
          normal: local336.leftNormal || [0, 0, -1],
        }),
        (local337.rightRailId = local336.rightRailId),
        (local337.rightPoint = local336.rightPoint))
      : local231.push({
          ...local336,
          intermediateRails: [],
        });
  }
  for (let local338 of local222)
    (local338.mode === "sk" && Number.isInteger(local338.colIdx)) ||
      local231.push(local338);
  let local233 = 0;
  for (let local339 of local231) {
    let local340 = local339.mode === "sk" ? [0, 68, -68, 80, -80] : [0];
    for (let local341 of local340)
      try {
        let local342 = [
            local339.leftPoint[0],
            local339.leftPoint[1] + local341,
            local339.leftPoint[2],
          ],
          local343 = [
            local339.rightPoint[0],
            local339.rightPoint[1] + local341,
            local339.rightPoint[2],
          ],
          local344 = geometryCore_ya(
            arg105.doc.state,
            arg105.connectionRecipes,
            local339.leftRailId,
            local342,
            local339.leftNormal || [1, 0, 0],
          ),
          local345 = geometryCore_ya(
            arg105.doc.state,
            arg105.connectionRecipes,
            local339.rightRailId,
            local343,
            local339.rightNormal || [-1, 0, 0],
          ),
          local346 = (local339.intermediateRails || [])
            .map((arg154) =>
              geometryCore_ya(
                arg105.doc.state,
                arg105.connectionRecipes,
                arg154.railId,
                [arg154.point[0], arg154.point[1] + local341, arg154.point[2]],
                arg154.normal || [0, 0, -1],
              ),
            )
            .filter(Boolean);
        if (local344 && local345) {
          let local347 = new Set(
            arg105.doc.state.entities.map((arg155) => arg155.id),
          );
          geometryCore_Oa(
            arg105.doc,
            arg105.connectionRecipes,
            local344,
            local345,
            {
              diameter: local339.diameter,
              mode: local339.mode || "shf",
              count: 1,
              layout: "from-start",
              ...(local346.length
                ? {
                    intermediateSlots: local346,
                  }
                : {}),
            },
          );
          for (let local348 of arg105.doc.state.entities)
            local347.has(local348.id) || local228.add(local348.id);
          local233++;
          break;
        }
      } catch {}
  }
  let local234 = 0;
  for (let local349 of local223)
    try {
      let local350 = fn17(local197);
      if (local349.drawerKind === "wood") {
        let local351 = geometryCore_M({
            kind: "wood",
            version: 4,
            openingWidth: local349.openingWidth,
            openingDepth: local197,
            openingHeight: local349.openingHeight,
            slideLength: local350,
            position: local349.position,
            quaternion: [0, 0, 0, 1],
            centeredSideRails: true,
          }),
          local352 = Object.values(local351.definitions)[0],
          local353 = {
            ...local351.entities[0],
            name: local349.label,
            groupName: local206,
            wardrobeId: local207,
          };
        (arg105.doc.transact("安装" + local349.label, (arg156) => {
          ((arg156.definitions[local352.id] = local352),
            arg156.entities.push(local353));
        }),
          local228.add(local353.id),
          local234++);
      } else {
        let local354 = geometryCore_M({
            kind: "aluminum-acrylic",
            version: 4,
            openingWidth: local349.openingWidth,
            openingDepth: local186.depth,
            openingHeight: local349.openingHeight,
            slideLength: local350,
            mountProfileSize: local187,
            railSetback: local187,
            sideClearance: 13,
          }),
          local355 = Object.values(local354.definitions)[0],
          local356 = geometryCore_Kb(local355),
          local357 = geometryCore_Mb(
            arg105.doc.state,
            local349.leftRailId,
            local349.rightRailId,
            {
              front: "start",
              datum: "front-face",
              slideLength: local350,
              openingDepth: local186.depth,
              openingHeight: local349.openingHeight,
              boxHeight: geometryCore_K(local355.drawerSpec),
              mountingStations: local356,
              sideClearance: local355.drawerSpec.sideClearance ?? 13,
              railSetback: local355.drawerSpec.railSetback,
            },
          ),
          local358 = geometryCore_Wb("component", {
            name: local349.label,
            componentId: local355.id,
            position: local357.position,
            quaternion: local357.quaternion,
            mount: local357.mount,
            groupName: local206,
            wardrobeId: local207,
          });
        (arg105.doc.transact("安装" + local349.label, (arg157) => {
          ((arg157.definitions[local355.id] = local355),
            arg157.entities.push(local358));
        }),
          local228.add(local358.id),
          local234++);
      }
    } catch {}
  let local235 = 0;
  if (local186.floorType !== "none") {
    let local359 = fn6(local186.floorType).sku;
    if (
      (local186.floorType === "caster-brake" &&
        local186.profileSeries === "2020" &&
        (local359 = "SKP-CASTER-1P5-M6"),
      local359 && geometryCore_fa[local359])
    )
      try {
        let local360 = await geometryCore_ga(local359),
          local361 = new Set(
            [...local210, ...local211]
              .filter(Boolean)
              .map((arg158) => arg158.id),
          ),
          local362 = geometryCore_Xa(
            arg105.doc.state,
            local360,
            arg105.connectionRecipes,
          ).filter(
            (arg159) => local361.has(arg159.hostEntityId) && arg159.end === 0,
          );
        for (let local363 of local362)
          try {
            let local364 = new Set(
              arg105.doc.state.entities.map((arg160) => arg160.id),
            );
            geometryCore_Ya(
              arg105.doc,
              local363,
              local360,
              arg105.connectionRecipes,
              null,
              null,
              {
                deductHeight: false,
              },
            );
            for (let local365 of arg105.doc.state.entities)
              local364.has(local365.id) || local228.add(local365.id);
            local235++;
          } catch {}
      } catch {}
  }
  let local236 = 0;
  if (
    local186.connectionType &&
    local186.connectionType !== "none" &&
    arg105.connectionInstaller
  ) {
    let local366 = local209
      .filter(
        (arg161) =>
          arg161.type === "component" &&
          local208[arg161.componentId]?.kind === "profile",
      )
      .map((arg162) => arg162.id);
    if (local366.length >= 2)
      try {
        let local367 = local186.connectionType,
          local368 = {};
        if (local367 === "corner-bracket")
          local368 = {
            includeInner: local186.connectionCornerInner !== false,
          };
        else {
          if (local367 === "flat-plate")
            local368 = {
              shape: local186.connectionFlatShape || "auto",
            };
          else {
            if (local367 === "counterbore-tap") {
              let local370 = await arg105.connectionInstaller.hardwareOptions(
                  local367,
                  local366,
                ),
                local371 = {};
              for (let local372 of local370?.series || []) {
                let local373 =
                  local372.recommendedSku || local372.screws?.[0]?.sku;
                local373 &&
                  (local371[local372.key] = {
                    screwSku: local373,
                    tapDepthMm: 60,
                  });
              }
              local368 = {
                method: "direct",
                series: local371,
              };
            } else {
              if (local367 === "mixed") {
                let local374 = await arg105.connectionInstaller.hardwareOptions(
                    local367,
                    local366,
                  ),
                  local375 = {};
                for (let local376 of local374?.series || []) {
                  let local377 =
                    local376.defaultSku || local376.screws?.[0]?.sku;
                  local377 &&
                    (local375[local376.key] = {
                      screwSku: local377,
                      tapDepthMm: 60,
                    });
                }
                local368 = {
                  series: local375,
                };
              }
            }
          }
        }
        let local369 = await arg105.connectionInstaller.planInstall(
          arg105.doc.state,
          local366,
          local367,
          local368,
        );
        if (local369?.installable?.length) {
          let local378 = new Set(
              arg105.doc.state.entities.map((arg163) => arg163.id),
            ),
            local379 = await arg105.connectionInstaller.apply(local369);
          for (let local380 of arg105.doc.state.entities)
            local378.has(local380.id) || local228.add(local380.id);
          local236 = local379?.installed || local369.installable.length;
        }
      } catch {}
  }
  let local237 = [...local228];
  return (
    arg105.doc.select(local237),
    arg105.viewport?.fit?.(),
    {
      entityIds: local237,
      profiles: local209.filter(
        (arg164) =>
          arg164.type === "component" &&
          local208[arg164.componentId]?.kind === "profile",
      ).length,
      boards: local229,
      boardFasteners: local230,
      pegboards: local226,
      drawers: local234,
      rods:
        local233 +
        local209.filter(
          (arg165) =>
            local208[arg165.componentId]?.programmatic === "wardrobe-oval-rod",
        ).length,
      floors: local235,
      connections: local236,
      totalHeight: local194,
    }
  );
}
var fn22 = (arg166) => Math.round(Number(arg166) / 10) * 10,
  value11 = "wardrobe-system";
async function openWardrobeDialog_2(arg167) {
  let local381 = projectIdentity_readProjectMemo(arg167.doc, value11),
    local382 = local381?.cfg ? fn11(local381.cfg) : fn4("couple-3col"),
    local383 = local381?.activePresetId ?? "couple-3col",
    local384 = local381?.selCol ?? 0,
    local385 = local381?.selZone ?? 1,
    local386 = local381?.activeTab ?? "zone",
    local387 = null,
    local388 = null,
    fn30 = () => {
      projectIdentity_writeProjectMemo(arg167.doc, value11, {
        cfg: local382,
        activePresetId: local383,
        selCol: local384,
        selZone: local385,
        activeTab: local386,
      });
    },
    local389 = appLogger_m("div", {
      class: "yj-dialog-fill",
      style:
        "display:flex;flex-direction:column;gap:10px;width:100%;max-width:100%;box-sizing:border-box;font-family:var(--yj-font-sans,sans-serif);color:var(--yj-text,#0f172a);",
    }),
    local390 = appLogger_m("div", {
      style:
        "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border:1px solid var(--yj-border,#dbe3ee);border-radius:10px;background:var(--yj-bg-subtle,#f8fafc);box-sizing:border-box;",
    }),
    local391 = appLogger_m("div", {
      style: "display:flex;flex-wrap:wrap;align-items:center;gap:5px;",
    });
  local391.append(
    appLogger_m("span", {
      style:
        "font-size:12px;font-weight:600;color:var(--yj-text-muted,#475569);margin-right:2px;",
      text: "布局预设",
    }),
  );
  let local392 = new Map();
  for (let local414 of value10) {
    let local415 = appLogger_m("button", {
      type: "button",
      title: local414.desc,
      style:
        "padding:5px 10px;font-size:12px;border-radius:6px;border:1px solid var(--yj-border,#cbd5e1);background:var(--yj-bg-surface,#fff);color:var(--yj-text,#1e293b);cursor:pointer;transition:all .12s;white-space:nowrap;",
      text: local414.name,
      onclick: () => {
        ((local383 = local414.id),
          (local382 = fn4(local414.id)),
          (local384 = 0),
          (local385 = Math.min(1, local382.columns[0].zones.length - 1)),
          fn42());
      },
    });
    (local392.set(local414.id, local415), local391.append(local415));
  }
  let local393 = appLogger_m("button", {
    type: "button",
    title: "恢复为当前工程默认设置（无脚杯、无连接件）",
    style:
      "padding:5px 9px;font-size:11px;border-radius:6px;border:1px solid transparent;background:transparent;color:var(--yj-text-muted,#64748b);cursor:pointer;",
    text: "重置默认",
    onclick: () => {
      (projectIdentity_clearProjectMemo(arg167.doc, value11),
        (local383 = "couple-3col"),
        (local382 = fn4("couple-3col")),
        (local384 = 0),
        (local385 = 1),
        (local386 = "zone"),
        fn42());
    },
  });
  local390.append(local391, local393);
  let local394 = appLogger_m("div", {
      style:
        "display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11.5px;font-variant-numeric:tabular-nums;color:var(--yj-text-muted,#475569);",
    }),
    local395 = appLogger_m("div", {
      style:
        "display:none;padding:7px 11px;border-radius:8px;background:#fefce8;border:1px solid #fde047;color:#854d0e;font-size:12px;line-height:1.45;",
    }),
    local396 = appLogger_m("div", {
      class: "yj-fill-grid",
      style:
        "display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:14px;align-items:stretch;width:100%;box-sizing:border-box;",
    }),
    local397 = appLogger_m("div", {
      class: "yj-fill-col",
      style:
        "display:flex;flex-direction:column;gap:8px;min-width:0;box-sizing:border-box;",
    }),
    local398 = appLogger_m("div", {
      class: "yj-fill-stage",
      style:
        "position:relative;border:1px solid var(--yj-border,#cbd5e1);border-radius:10px;background:#ffffff;overflow:hidden;user-select:none;box-shadow:inset 0 1px 2px rgba(15,23,42,0.03);",
    }),
    local399 = document.createElement("canvas");
  ((local399.width = 520),
    (local399.height = 410),
    (local399.style.cssText =
      "width:100%;height:400px;display:block;cursor:default;"),
    local398.append(local399));
  let local400 = appLogger_m("div", {
      style:
        "display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;",
    }),
    local401 = appLogger_m("div", {
      style: "display:flex;flex-wrap:wrap;gap:5px;",
    }),
    fn31 = (arg168, arg169, arg170 = "") =>
      appLogger_m("button", {
        type: "button",
        text: arg168,
        title: arg170,
        onclick: arg169,
        style:
          "padding:5px 9px;font-size:12px;border-radius:6px;border:1px solid var(--yj-border,#cbd5e1);background:var(--yj-bg-surface,#fff);color:var(--yj-text,#1e293b);cursor:pointer;white-space:nowrap;",
      }),
    local402 = fn31(
      "+ 列",
      () => {
        local382.columns.length >= 6 ||
          (local382.columns.push({
            width: 500,
            zones: [
              {
                type: "hang-short",
                height: 950,
                label: "短衣挂区",
                rodType: local382.defaultRodType,
              },
              {
                type: "shelves",
                height: 950,
                label: "叠放层板",
                shelfCount: 3,
              },
            ],
          }),
          (local382 = fn11(local382)),
          (local384 = local382.columns.length - 1),
          (local385 = 0),
          fn42());
      },
      "新增一列功能区",
    ),
    local403 = fn31("- 删列", () => {
      local382.columns.length <= 1 ||
        (local382.columns.splice(local384, 1),
        (local382 = fn11(local382)),
        (local384 = Math.min(local384, local382.columns.length - 1)),
        (local385 = Math.min(
          local385,
          local382.columns[local384].zones.length - 1,
        )),
        fn42());
    }),
    local404 = fn31("均分列宽", () => {
      let local416 = Math.round(
        local382.columns.reduce((arg171, arg172) => arg171 + arg172.width, 0) /
          local382.columns.length,
      );
      for (let local417 of local382.columns) local417.width = local416;
      ((local382 = fn11(local382)), fn42());
    }),
    local405 = fn31("↕ 拆分区", () => {
      let local418 = local382.columns[local384];
      if (!local418 || local418.zones.length >= 6) return;
      let local419 = local418.zones[local385],
        local420 = Math.max(180, Math.floor(local419.height / 2));
      ((local419.height = local420),
        local418.zones.splice(local385 + 1, 0, {
          type: "shelves",
          height: local420,
          label: "新增叠放区",
          shelfCount: 2,
          rodType: local382.defaultRodType,
          drawerCount: 2,
          drawerKind: "wood",
          backPegboard: false,
        }),
        (local382 = fn11(local382)),
        (local385 = Math.min(
          local385 + 1,
          local382.columns[local384].zones.length - 1,
        )),
        fn42());
    }),
    local406 = fn31("合并区", () => {
      let local421 = local382.columns[local384];
      if (!local421 || local421.zones.length <= 1) return;
      let local422 = local421.zones.splice(local385, 1)[0],
        local423 = Math.max(0, local385 - 1);
      ((local421.zones[local423].height += local422.height),
        (local382 = fn11(local382)),
        (local385 = local423),
        fn42());
    });
  (local401.append(local402, local403, local404, local405, local406),
    local400.append(local401));
  let local407 = appLogger_m("div", {
    style:
      "font-size:11.5px;color:var(--yj-text-muted,#64748b);line-height:1.45;",
    text: "单击区格切换右侧编辑 · 按住蓝色滑块直接拖拽调列宽与区高（10 mm 步进）",
  });
  local397.append(local398, local400, local407);
  let local408 = appLogger_m("div", {
      class: "yj-fill-col",
      style:
        "display:flex;flex-direction:column;gap:10px;min-width:0;max-height:468px;overflow-y:auto;overflow-x:hidden;padding-right:4px;box-sizing:border-box;",
    }),
    local409 = appLogger_m("div", {
      style:
        "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:3px;border-radius:8px;background:var(--yj-bg-subtle,#f1f5f9);border:1px solid var(--yj-border,#dbe3ee);box-sizing:border-box;flex-shrink:0;",
    }),
    local410 = [
      ["frame", "整体与连接"],
      ["zone", "当前功能区"],
      ["panels", "板材与侧面"],
    ],
    local411 = {};
  for (let [local424, local425] of local410) {
    let local426 = appLogger_m("button", {
      type: "button",
      text: local425,
      style:
        "padding:6px 4px;font-size:12px;font-weight:600;border-radius:6px;border:none;cursor:pointer;transition:all .15s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
      onclick: () => {
        ((local386 = local424), fn30(), fn37());
      },
    });
    ((local411[local424] = local426), local409.append(local426));
  }
  let local412 = appLogger_m("div", {
    style:
      "display:flex;flex-direction:column;gap:9px;min-width:0;box-sizing:border-box;",
  });
  (local408.append(local409, local412),
    local396.append(local397, local408),
    local389.append(local390, local394, local395, local396));
  let fn32 = (arg173, arg174) => {
      let local427 = appLogger_m("div", {
        style:
          "display:flex;flex-direction:column;gap:8px;padding:10px 11px;border:1px solid var(--yj-border,#e2e8f0);border-radius:9px;background:var(--yj-bg-surface,#fff);box-sizing:border-box;min-width:0;",
      });
      return (
        local427.append(
          appLogger_m("div", {
            style:
              "font-size:12px;font-weight:600;color:var(--yj-text,#0f172a);letter-spacing:0.01em;",
            text: arg173,
          }),
        ),
        local427.append(...(Array.isArray(arg174) ? arg174 : [arg174])),
        local427
      );
    },
    fn33 = (arg175, arg176) =>
      appLogger_m(
        "label",
        {
          style:
            "display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--yj-text-muted,#475569);min-width:0;box-sizing:border-box;",
        },
        appLogger_m("span", {
          style: "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
          text: arg175,
        }),
        arg176,
      ),
    fn34 = (arg177, arg178, arg179, arg180, arg181) => {
      let local428 = appLogger_m("input", {
        type: "number",
        value: String(arg177),
        min: String(arg178),
        max: String(arg179),
        step: String(arg180),
        style:
          "width:100%;box-sizing:border-box;padding:5px 8px;border:1px solid var(--yj-border,#cbd5e1);border-radius:6px;font-size:12px;font-variant-numeric:tabular-nums;background:var(--yj-bg-subtle,#f8fafc);color:var(--yj-text,#0f172a);",
      });
      return (
        (local428.onchange = () => {
          let local429 = Number(local428.value);
          Number.isFinite(local429) && arg181(local429);
        }),
        local428
      );
    },
    fn35 = (arg182, arg183, arg184) => {
      let local430 = appLogger_m("select", {
        style:
          "width:100%;box-sizing:border-box;padding:5px 8px;border:1px solid var(--yj-border,#cbd5e1);border-radius:6px;font-size:12px;background:var(--yj-bg-subtle,#f8fafc);color:var(--yj-text,#0f172a);",
      });
      for (let local431 of arg182)
        local430.append(
          appLogger_m("option", {
            value: local431.id,
            text: local431.label,
          }),
        );
      return (
        (local430.value = arg183),
        (local430.onchange = () => arg184(local430.value)),
        local430
      );
    },
    fn36 = (arg185, arg186, arg187) => {
      let local432 = appLogger_m("input", {
        type: "checkbox",
        style: "margin:0;accent-color:var(--yj-accent,#1d6ce0);",
      });
      return (
        (local432.checked = !!arg185),
        (local432.onchange = () => arg187(local432.checked)),
        appLogger_m(
          "label",
          {
            style:
              "display:flex;align-items:center;gap:6px;font-size:12px;color:var(--yj-text,#1e293b);cursor:pointer;line-height:1.35;",
          },
          local432,
          appLogger_m("span", {
            text: arg186,
          }),
        )
      );
    };
  function fn37() {
    for (let [local434, local435] of Object.entries(local411)) {
      let local436 = local434 === local386;
      ((local435.style.background = local436
        ? "var(--yj-bg-surface,#ffffff)"
        : "transparent"),
        (local435.style.color = local436
          ? "var(--yj-accent,#1d6ce0)"
          : "var(--yj-text-muted,#475569)"),
        (local435.style.boxShadow = local436
          ? "0 1px 2px rgba(15,23,42,0.08)"
          : "none"));
    }
    for (let [local437, local438] of local392.entries()) {
      let local439 = local437 === local383;
      ((local438.style.borderColor = local439
        ? "var(--yj-accent,#1d6ce0)"
        : "var(--yj-border,#cbd5e1)"),
        (local438.style.background = local439
          ? "var(--yj-accent-soft,#eff6ff)"
          : "var(--yj-bg-surface,#fff)"),
        (local438.style.color = local439
          ? "var(--yj-accent,#1d6ce0)"
          : "var(--yj-text,#1e293b)"),
        (local438.style.fontWeight = local439 ? "600" : "400"));
    }
    local412.replaceChildren();
    let local433 = fn12(local382);
    if (local386 === "frame") {
      let local440 = appLogger_m("div", {
        style:
          "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;",
      });
      (local440.append(
        fn33(
          "总宽 mm",
          fn34(local382.width, 500, 6000, 10, (arg188) => {
            ((local382 = fn11({
              ...local382,
              width: arg188,
            })),
              fn42());
          }),
        ),
        fn33(
          "总深 mm",
          fn34(local382.depth, 320, 1000, 10, (arg189) => {
            ((local382 = fn11({
              ...local382,
              depth: arg189,
            })),
              fn42());
          }),
        ),
        fn33(
          "总高 mm",
          fn34(local382.height, 1000, 3200, 10, (arg190) => {
            ((local382 = fn11({
              ...local382,
              height: arg190,
            })),
              fn42());
          }),
        ),
      ),
        local412.append(fn32("外框总尺寸（长 × 深 × 高）", local440)));
      let local441 = appLogger_m("div", {
        style:
          "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;",
      });
      local441.append(
        fn33(
          "铝型材规格",
          fn35(value1, local382.profileSeries, (arg191) => {
            let local446 = fn3(local382.profileSeries),
              local447 =
                local382.boardThickness === local446
                  ? fn3(arg191)
                  : local382.boardThickness;
            ((local382 = fn11({
              ...local382,
              profileSeries: arg191,
              boardThickness: local447,
            })),
              fn42());
          }),
        ),
        fn33(
          "底部留空 / 扫地机 mm",
          fn34(local382.kickHeight, 0, 400, 10, (arg192) => {
            ((local382 = fn11({
              ...local382,
              kickHeight: arg192,
            })),
              fn42());
          }),
        ),
      );
      let local442 = appLogger_m(
        "div",
        {
          style:
            "display:flex;gap:5px;flex-wrap:wrap;align-items:center;font-size:11px;color:var(--yj-text-muted,#64748b);",
        },
        appLogger_m("span", {
          text: "快捷留空：",
        }),
      );
      for (let local448 of [0, 80, 100, 140]) {
        let local449 = fn31(local448 + "mm", () => {
          ((local382 = fn11({
            ...local382,
            kickHeight: local448,
          })),
            fn42());
        });
        ((local449.style.padding = "3px 7px"),
          (local449.style.fontSize = "11px"),
          local382.kickHeight === local448 &&
            ((local449.style.borderColor = "var(--yj-accent,#1d6ce0)"),
            (local449.style.color = "var(--yj-accent,#1d6ce0)"),
            (local449.style.background = "var(--yj-accent-soft,#eff6ff)")),
          local442.append(local449));
      }
      local412.append(fn32("骨架型材与底部留空", [local441, local442]));
      let local443 = fn9(local382.connectionType),
        local444 = [
          fn33(
            "型材框架连接件（默认不装，可按需选配）",
            fn35(value5, local382.connectionType, (arg193) => {
              ((local382 = fn11({
                ...local382,
                connectionType: arg193,
              })),
                fn42());
            }),
          ),
          appLogger_m("div", {
            style:
              "font-size:11px;color:var(--yj-text-muted,#64748b);line-height:1.4;",
            text: local443.desc,
          }),
        ];
      (local382.connectionType === "corner-bracket"
        ? local444.push(
            fn36(
              local382.connectionCornerInner,
              "角码内侧也同时安装（不勾则仅装外侧）",
              (arg194) => {
                ((local382.connectionCornerInner = arg194), fn42());
              },
            ),
          )
        : local382.connectionType === "flat-plate" &&
          local444.push(
            fn33(
              "外置连接板形状",
              fn35(
                [
                  {
                    id: "auto",
                    label: "自动混用（L / T / 十字）",
                  },
                  {
                    id: "L",
                    label: "仅 L 形平板",
                  },
                  {
                    id: "T",
                    label: "仅 T 形平板",
                  },
                  {
                    id: "+",
                    label: "仅十字形平板",
                  },
                ],
                local382.connectionFlatShape,
                (arg195) => {
                  ((local382.connectionFlatShape = arg195), fn42());
                },
              ),
            ),
          ),
        local412.append(fn32("型材连接件", local444)));
      let local445 = [
        fn33(
          "底部脚杯 / 脚轮（默认直接落地）",
          fn35(value4, local382.floorType, (arg196) => {
            ((local382 = fn11({
              ...local382,
              floorType: arg196,
            })),
              fn42());
          }),
        ),
      ];
      (local382.floorType !== "none" &&
        local445.push(
          fn36(
            local382.includeFloorInHeight,
            "总高（" +
              local382.height +
              " mm）包含底脚高度（立柱扣减 " +
              local433.floorLift +
              " mm）",
            (arg197) => {
              ((local382 = fn11({
                ...local382,
                includeFloorInHeight: arg197,
              })),
                fn42());
            },
          ),
        ),
        local445.push(
          appLogger_m("div", {
            style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
            text:
              "立柱高 " +
              local433.frameHeight +
              " mm · 成品总高 " +
              local433.totalHeight +
              " mm · 底脚 " +
              local433.stats.floorCount +
              " 个",
          }),
        ),
        local412.append(fn32("底部支撑（脚杯 / 脚轮）", local445)));
    } else {
      if (local386 === "zone") {
        let local450 = local382.columns[local384],
          local451 = local450?.zones[local385];
        if (!local450 || !local451) return;
        let local452 = appLogger_m("div", {
          style:
            "display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;",
        });
        for (let local455 of value3) {
          let local456 = local451.type === local455.id;
          local452.append(
            appLogger_m("button", {
              type: "button",
              text: local455.short,
              title: local455.label,
              style:
                "padding:6px 4px;font-size:11.5px;border-radius:6px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1px solid " +
                (local456
                  ? "var(--yj-accent,#1d6ce0)"
                  : "var(--yj-border,#cbd5e1)") +
                ";background:" +
                (local456
                  ? "var(--yj-accent-soft,#eff6ff)"
                  : "var(--yj-bg-surface,#fff)") +
                ";color:" +
                (local456
                  ? "var(--yj-accent,#1d6ce0)"
                  : "var(--yj-text,#1e293b)") +
                ";font-weight:" +
                (local456 ? "600" : "400") +
                ";",
              onclick: () => {
                let local457 = local451.type === "pegboard";
                ((local451.type = local455.id),
                  (local451.label = local455.label),
                  local455.defaultRod &&
                    (local451.rodType = local455.defaultRod),
                  local455.id === "pegboard"
                    ? (local451.backPegboard = true)
                    : local457 && (local451.backPegboard = false),
                  (local382 = fn11(local382)),
                  fn42());
              },
            }),
          );
        }
        local412.append(
          fn32(
            "第 " +
              (local384 + 1) +
              " 列 · 第 " +
              (local385 + 1) +
              " 区（" +
              local451.label +
              "）",
            local452,
          ),
        );
        let local453 = appLogger_m("div", {
          style:
            "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;",
        });
        (local453.append(
          fn33(
            "当前列净宽 mm",
            fn34(local450.width, 220, 3000, 10, (arg198) => {
              if (local382.columns.length > 1) {
                let local458 =
                    local384 < local382.columns.length - 1
                      ? local384 + 1
                      : local384 - 1,
                  local459 = arg198 - local450.width,
                  local460 = local382.columns[local458].width - local459;
                local460 >= 220
                  ? ((local450.width = arg198),
                    (local382.columns[local458].width = local460))
                  : (local450.width = arg198);
              } else local450.width = arg198;
              ((local382 = fn11(local382)), fn42());
            }),
          ),
          fn33(
            "当前区净高 mm",
            fn34(local451.height, 180, 2800, 10, (arg199) => {
              if (local450.zones.length > 1) {
                let local461 =
                    local385 < local450.zones.length - 1
                      ? local385 + 1
                      : local385 - 1,
                  local462 = arg199 - local451.height,
                  local463 = local450.zones[local461].height - local462;
                local463 >= 180
                  ? ((local451.height = arg199),
                    (local450.zones[local461].height = local463))
                  : (local451.height = arg199);
              } else local451.height = arg199;
              ((local382 = fn11(local382)), fn42());
            }),
          ),
        ),
          local412.append(fn32("尺寸微调", local453)));
        let local454 = [];
        if (
          ["hang-long", "hang-short", "hang-double", "pants"].includes(
            local451.type,
          )
        )
          (local454.push(
            fn33(
              "挂衣杆选型（光轴 / 椭圆杆 / 型材杆）",
              fn35(value2, local451.rodType, (arg200) => {
                ((local451.rodType = arg200), fn42());
              }),
            ),
          ),
            local454.push(
              appLogger_m("div", {
                style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
                text: fn8(local451.rodType).desc,
              }),
            ),
            local454.push(
              fn33(
                "挂衣杆离顶距离 mm",
                fn34(local451.rodTopOffsetMm, 35, 200, 5, (arg201) => {
                  ((local451.rodTopOffsetMm = arg201), fn42());
                }),
              ),
            ),
            local451.type === "pants" &&
              local454.push(
                fn33(
                  "平行裤杆数量（根）",
                  fn34(local451.pantsRodCount, 2, 6, 1, (arg202) => {
                    ((local451.pantsRodCount = arg202),
                      (local382 = fn11(local382)),
                      fn42());
                  }),
                ),
              ));
        else {
          if (local451.type === "shelves") {
            local454.push(
              fn33(
                "内部等分层板数量（块）",
                fn34(local451.shelfCount, 1, 6, 1, (arg203) => {
                  ((local451.shelfCount = arg203),
                    (local382 = fn11(local382)),
                    fn42());
                }),
              ),
            );
            let local464 = Math.round(
              local451.height / (local451.shelfCount + 1),
            );
            local454.push(
              appLogger_m("div", {
                style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
                text:
                  "每格净高约 " +
                  local464 +
                  " mm · 原生内嵌齐平 + 自动配层板托",
              }),
            );
          } else {
            if (local451.type === "drawer") {
              let local465 = appLogger_m("div", {
                style:
                  "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;",
              });
              (local465.append(
                fn33(
                  "抽屉层数（1–4）",
                  fn34(local451.drawerCount, 1, 4, 1, (arg204) => {
                    ((local451.drawerCount = arg204),
                      (local382 = fn11(local382)),
                      fn42());
                  }),
                ),
                fn33(
                  "抽屉款式",
                  fn35(
                    [
                      {
                        id: "wood",
                        label: "海洋板木抽屉",
                      },
                      {
                        id: "aluminum-acrylic",
                        label: "铝框亚克力抽屉",
                      },
                    ],
                    local451.drawerKind,
                    (arg205) => {
                      ((local451.drawerKind = arg205), fn42());
                    },
                  ),
                ),
              ),
                local454.push(local465));
              let local466 = Math.round(local451.height / local451.drawerCount);
              local454.push(
                appLogger_m("div", {
                  style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
                  text:
                    "单层开口约 " +
                    local466 +
                    " mm · 自动添加左右滑轨梁并预留 13 mm 侧隙",
                }),
              );
            } else
              local451.type === "pegboard" &&
                local454.push(
                  fn33(
                    "洞洞板材质与孔型（木质 / 金属 / 亚克力）",
                    fn35(value9, local382.pegboardStyleId, (arg206) => {
                      ((local382.pegboardStyleId = arg206), fn42());
                    }),
                  ),
                );
          }
        }
        (local451.type !== "pegboard" &&
          (local454.push(
            fn36(local451.backPegboard, "在本区背面加装洞洞板", (arg207) => {
              ((local451.backPegboard = arg207), fn42());
            }),
          ),
          local451.backPegboard &&
            local454.push(
              fn33(
                "洞洞板材质与孔型",
                fn35(value9, local382.pegboardStyleId, (arg208) => {
                  ((local382.pegboardStyleId = arg208), fn42());
                }),
              ),
            )),
          local454.length && local412.append(fn32("本区功能配置", local454)));
      } else {
        if (local386 === "panels") {
          let local467 = appLogger_m("div", {
            style: "display:flex;flex-wrap:wrap;gap:12px;",
          });
          local467.append(
            fn36(local382.topBoard, "生成顶板", (arg209) => {
              ((local382.topBoard = arg209), fn42());
            }),
            fn36(local382.bottomBoard, "生成底板", (arg210) => {
              ((local382.bottomBoard = arg210), fn42());
            }),
            fn36(local382.shelfBoards, "生成隔板/层板", (arg211) => {
              ((local382.shelfBoards = arg211), fn42());
            }),
          );
          let local468 = appLogger_m("div", {
            style:
              "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;",
          });
          (local468.append(
            fn33(
              "板材厚度 mm",
              fn34(local382.boardThickness, 5, 36, 1, (arg212) => {
                ((local382 = fn11({
                  ...local382,
                  boardThickness: arg212,
                })),
                  fn42());
              }),
            ),
            fn33(
              "顶板固定方式",
              fn35(
                [
                  {
                    id: "overlay",
                    label: "平铺顶板（配 L 固定件）",
                  },
                  {
                    id: "inset",
                    label: "内嵌顶板（配层板托）",
                  },
                ],
                local382.boardMountMode,
                (arg213) => {
                  ((local382.boardMountMode = arg213), fn42());
                },
              ),
            ),
          ),
            local412.append(
              fn32("水平板材（海洋板原木纹默认）", [
                local467,
                local468,
                fn33(
                  "默认板材材质",
                  fn35(value8, local382.boardMaterialId, (arg214) => {
                    ((local382.boardMaterialId = arg214), fn42());
                  }),
                ),
              ]),
            ));
          let local469 = appLogger_m("div", {
            style:
              "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;",
          });
          (local469.append(
            fn33(
              "左侧面围护",
              fn35(value6, local382.leftSide, (arg215) => {
                ((local382.leftSide = arg215), fn42());
              }),
            ),
            fn33(
              "右侧面围护",
              fn35(value6, local382.rightSide, (arg216) => {
                ((local382.rightSide = arg216), fn42());
              }),
            ),
          ),
            local412.append(
              fn32("侧面与背面围护", [
                local469,
                fn33(
                  "整柜背面围护",
                  fn35(value7, local382.backMode, (arg217) => {
                    if (((local382.backMode = arg217), arg217 === "open")) {
                      for (let local470 of local382.columns)
                        for (let local471 of local470.zones)
                          ((local471.backPegboard = false),
                            local471.type === "pegboard" &&
                              ((local471.type = "open"),
                              (local471.label = "开放留空区")));
                    }
                    ((local382 = fn11(local382)), fn42());
                  }),
                ),
                fn33(
                  "洞洞板材质与孔型（木质 / 金属 / 亚克力）",
                  fn35(value9, local382.pegboardStyleId, (arg218) => {
                    ((local382.pegboardStyleId = arg218), fn42());
                  }),
                ),
              ]),
            ));
        }
      }
    }
  }
  function fn38() {
    let local472 = fn12(local382),
      local473 = local472.stats;
    local394.replaceChildren();
    let local474 = [
      local382.width +
        "×" +
        local382.depth +
        "×" +
        local473.totalHeight +
        " mm",
      local382.profileSeries + " 型材 ≈" + local473.profileMeters + " m",
      "板材 " + local473.boardCount,
      "挂杆 " + local473.rodCount,
      "抽屉 " + local473.drawerTotal,
      "洞洞板 " + local473.pegboardCount,
      "连接：" + fn9(local382.connectionType).short,
      local473.floorCount ? "底脚 " + local473.floorCount : "无底脚",
    ];
    for (let local476 of local474)
      local394.append(
        appLogger_m("span", {
          style:
            "padding:3px 8px;border-radius:6px;background:var(--yj-bg-subtle,#f1f5f9);border:1px solid var(--yj-border,#e2e8f0);font-size:11px;color:var(--yj-text-muted,#334155);",
          text: local476,
        }),
      );
    (local472.warnings.length
      ? ((local395.style.display = "block"),
        (local395.textContent = "结构建议：" + local472.warnings.join("；")))
      : (local395.style.display = "none"),
      (local403.disabled = local382.columns.length <= 1),
      (local402.disabled = local382.columns.length >= 6));
    let local475 = local382.columns[local384];
    ((local405.disabled = !local475 || local475.zones.length >= 6),
      (local406.disabled = !local475 || local475.zones.length <= 1));
  }
  function fn39() {
    let local477 = local399.getContext("2d"),
      local478 = local399.width,
      local479 = local399.height;
    (local477.clearRect(0, 0, local478, local479),
      (local477.fillStyle = "#ffffff"),
      local477.fillRect(0, 0, local478, local479),
      (local477.fillStyle = "#e2e8f0"));
    for (let local499 = 16; local499 < local478; local499 += 20)
      for (let local500 = 16; local500 < local479; local500 += 20)
        local477.fillRect(local499, local500, 1.2, 1.2);
    let local480 = fn12(local382),
      local481 = 56,
      local482 = 50,
      local483 = 42,
      local484 = 44,
      local485 = local478 - local481 - local482,
      local486 = local479 - local483 - local484,
      local487 = Math.min(
        local485 / local382.width,
        local486 / local480.totalHeight,
      ),
      local488 = local382.width * local487,
      local489 = local480.totalHeight * local487,
      local490 = local481 + (local485 - local488) / 2,
      local491 = local483 + (local486 - local489) / 2,
      fn43 = (arg219) => local490 + arg219 * local487,
      fn44 = (arg220) => local491 + (local480.totalHeight - arg220) * local487;
    ((local477.strokeStyle = "#94a3b8"),
      (local477.lineWidth = 1),
      local477.beginPath(),
      local477.moveTo(local490 - 22, fn44(0)),
      local477.lineTo(local490 + local488 + 22, fn44(0)),
      local477.stroke());
    let fn45 = (arg221, arg222) => {
      if (arg221 === "open") return;
      let local501 = arg222 ? local490 - 7 : local490 + local488 + 3,
        local502 = fn44(local480.topBeamZ1),
        local503 = (local480.topBeamZ1 - local480.bottomBeamZ0) * local487;
      ((local477.fillStyle = arg221 === "pegboard" ? "#64748b" : "#b89364"),
        local477.fillRect(local501, local502, 4, local503),
        local477.save(),
        local477.translate(
          arg222 ? local490 - 14 : local490 + local488 + 18,
          local502 + local503 / 2,
        ),
        local477.rotate(-Math.PI / 2),
        (local477.fillStyle = "#475569"),
        (local477.font = '500 10px "Microsoft YaHei UI",sans-serif'),
        (local477.textAlign = "center"),
        local477.fillText(arg221 === "pegboard" ? "侧洞洞板" : "侧封板", 0, 0),
        local477.restore());
    };
    if (
      (fn45(local382.leftSide, true),
      fn45(local382.rightSide, false),
      local480.floorLift > 0)
    )
      for (let local504 of local480.postsX) {
        let local505 = fn43(local504 + local480.seriesSize / 2),
          local506 = fn44(local480.floorLift),
          local507 = fn44(0);
        ((local477.strokeStyle = "#475569"),
          (local477.lineWidth = 1.8),
          local477.beginPath(),
          local477.moveTo(local505, local506),
          local477.lineTo(local505, local507 - 4),
          local477.stroke(),
          (local477.fillStyle = "#334155"),
          local382.floorType === "caster-brake"
            ? (local477.beginPath(),
              local477.arc(local505, local507 - 4.5, 4.5, 0, Math.PI * 2),
              local477.fill())
            : local477.fillRect(local505 - 6, local507 - 4, 12, 4));
      }
    let local492 = fn43(local480.frameX0 || 0),
      local493 = (local480.frameWidth || local382.width) * local487,
      local494 = fn44(local480.topBeamZ1),
      local495 = (local480.topBeamZ1 - local480.floorLift) * local487;
    ((local477.fillStyle = "#cbd5e1"),
      local477.fillRect(local492, local494, local493, local495),
      (local477.strokeStyle = "#334155"),
      (local477.lineWidth = 1.4),
      local477.strokeRect(
        local492 + 0.5,
        local494 + 0.5,
        local493 - 1,
        local495 - 1,
      ),
      local382.kickHeight > 0 &&
        ((local477.fillStyle = "#f8fafc"),
        local477.fillRect(
          fn43((local480.frameX0 || 0) + local480.seriesSize),
          fn44(local480.bottomBeamZ0),
          ((local480.frameWidth || local382.width) - 2 * local480.seriesSize) *
            local487,
          local382.kickHeight * local487,
        ),
        (local477.fillStyle = "#64748b"),
        (local477.font = '10px "Microsoft YaHei UI",sans-serif'),
        (local477.textAlign = "center"),
        local477.fillText(
          "留空 " + local382.kickHeight + " mm",
          fn43(
            (local480.frameX0 || 0) +
              (local480.frameWidth || local382.width) / 2,
          ),
          fn44(local480.floorLift + local382.kickHeight / 2) + 3,
        )));
    let local496 = [],
      local497 = [],
      local498 = [];
    for (let local508 of local480.columns)
      for (let local509 of local508.zones) {
        let local510 = fn43(local509.x0),
          local511 = fn44(local509.z1),
          local512 = local509.width * local487,
          local513 = local509.height * local487,
          local514 =
            value3.find((arg223) => arg223.id === local509.zone.type) ||
            value3[7],
          local515 =
            local508.colIndex === local384 && local509.zoneIndex === local385;
        if (
          ((local477.fillStyle = local515 ? "#eff6ff" : local514.color),
          local477.fillRect(local510, local511, local512, local513),
          local509.zone.type === "pegboard" ||
            local509.zone.backPegboard ||
            local382.backMode === "pegboard")
        ) {
          local477.fillStyle = "rgba(71,85,105,0.26)";
          let local517 = 10;
          for (
            let local518 = local510 + 7;
            local518 < local510 + local512 - 5;
            local518 += local517
          )
            for (
              let local519 = local511 + 7;
              local519 < local511 + local513 - 5;
              local519 += local517
            )
              (local477.beginPath(),
                local477.arc(local518, local519, 1.15, 0, Math.PI * 2),
                local477.fill());
        }
        if (
          local509.zone.type === "hang-long" ||
          local509.zone.type === "hang-short" ||
          local509.zone.type === "hang-double"
        ) {
          let fn47 = (arg224) => {
            ((local477.strokeStyle = "#334155"),
              (local477.lineWidth = 2.4),
              local477.beginPath(),
              local477.moveTo(local510 + 4, arg224),
              local477.lineTo(local510 + local512 - 4, arg224),
              local477.stroke(),
              (local477.strokeStyle = "rgba(71,85,105,0.42)"),
              (local477.lineWidth = 1));
            let local520 = Math.max(2, Math.min(5, Math.floor(local512 / 28)));
            for (let local521 = 0; local521 < local520; local521++) {
              let local522 =
                local510 + (local512 * (local521 + 1)) / (local520 + 1);
              (local477.beginPath(),
                local477.moveTo(local522, arg224),
                local477.lineTo(local522, arg224 + 4),
                local477.lineTo(local522 - 7, arg224 + 10),
                local477.lineTo(local522 + 7, arg224 + 10),
                local477.lineTo(local522, arg224 + 4),
                local477.stroke());
            }
          };
          (fn47(
            local511 + Math.max(10, local509.zone.rodTopOffsetMm * local487),
          ),
            local509.zone.type === "hang-double" &&
              fn47(
                local511 +
                  local513 / 2 +
                  Math.max(10, local509.zone.rodTopOffsetMm * local487),
              ));
        } else {
          if (local509.zone.type === "shelves") {
            let local523 = local509.zone.shelfCount || 2;
            local477.fillStyle = "#b89364";
            for (let local524 = 1; local524 <= local523; local524++) {
              let local525 = local511 + (local513 * local524) / (local523 + 1);
              local477.fillRect(local510 + 2, local525 - 1.5, local512 - 4, 3);
            }
          } else {
            if (local509.zone.type === "drawer") {
              let local526 = local509.zone.drawerCount || 2,
                local527 = (local513 - 6) / local526;
              for (let local528 = 0; local528 < local526; local528++) {
                let local529 = local511 + 3 + local528 * local527;
                ((local477.fillStyle =
                  local509.zone.drawerKind === "aluminum-acrylic"
                    ? "rgba(203,213,225,0.35)"
                    : "rgba(184,147,100,0.16)"),
                  (local477.strokeStyle = "#94a3b8"),
                  (local477.lineWidth = 1),
                  local477.fillRect(
                    local510 + 4,
                    local529 + 2,
                    local512 - 8,
                    local527 - 4,
                  ),
                  local477.strokeRect(
                    local510 + 4,
                    local529 + 2,
                    local512 - 8,
                    local527 - 4,
                  ),
                  (local477.fillStyle = "#64748b"),
                  local477.fillRect(
                    local510 + local512 / 2 - 11,
                    local529 + local527 / 2 - 1.5,
                    22,
                    3,
                  ));
              }
            } else {
              if (local509.zone.type === "pants") {
                let local530 =
                  local511 +
                  Math.max(12, local509.zone.rodTopOffsetMm * local487);
                ((local477.strokeStyle = "#475569"),
                  (local477.lineWidth = 2),
                  local477.beginPath(),
                  local477.moveTo(local510 + 4, local530),
                  local477.lineTo(local510 + local512 - 4, local530),
                  local477.stroke(),
                  local477.setLineDash([3, 3]),
                  local477.beginPath(),
                  local477.moveTo(local510 + 6, local530 + 5),
                  local477.lineTo(local510 + local512 - 6, local530 + 5),
                  local477.stroke(),
                  local477.setLineDash([]));
              }
            }
          }
        }
        ((local477.strokeStyle = local515 ? "#1d6ce0" : "#94a3b8"),
          (local477.lineWidth = local515 ? 2 : 0.9),
          local477.strokeRect(
            local510 + 0.5,
            local511 + 0.5,
            local512 - 1,
            local513 - 1,
          ));
        let local516 = local511 + local513 / 2;
        if (
          ((local477.fillStyle = local515 ? "#1d6ce0" : "#1e293b"),
          (local477.font = '600 11px "Microsoft YaHei UI",sans-serif'),
          (local477.textAlign = "center"),
          local477.fillText(
            local509.zone.label,
            local510 + local512 / 2,
            local516 - 2,
          ),
          (local477.fillStyle = "#64748b"),
          (local477.font = '10px "Microsoft YaHei UI",sans-serif'),
          local477.fillText(
            Math.round(local509.width) + " × " + Math.round(local509.height),
            local510 + local512 / 2,
            local516 + 12,
          ),
          local496.push({
            colIdx: local508.colIndex,
            zoneIdx: local509.zoneIndex,
            x: local510,
            y: local511,
            w: local512,
            h: local513,
          }),
          local509.hasBottomDivider)
        ) {
          let local531 = fn44(local509.z0 - local480.seriesSize / 2);
          ((local477.fillStyle = "#1d6ce0"),
            local477.beginPath(),
            local477.roundRect(
              local510 + local512 / 2 - 14,
              local531 - 2,
              28,
              4,
              2,
            ),
            local477.fill(),
            local498.push({
              colIdx: local508.colIndex,
              zoneIdx: local509.zoneIndex,
              x0: local510,
              x1: local510 + local512,
              y: local531,
            }));
        }
      }
    for (let local532 = 1; local532 < local480.postsX.length - 1; local532++) {
      let local533 = fn43(local480.postsX[local532] + local480.seriesSize / 2),
        local534 = fn44(local480.topBeamZ1 - local480.seriesSize),
        local535 = fn44(local480.bottomBeamZ0 + local480.seriesSize);
      ((local477.fillStyle = "#1d6ce0"),
        local477.beginPath(),
        local477.roundRect(
          local533 - 2,
          local534 + (local535 - local534) / 2 - 16,
          4,
          32,
          2,
        ),
        local477.fill(),
        local497.push({
          colIdx: local532 - 1,
          x: local533,
          y0: local534,
          y1: local535,
        }));
    }
    if (local382.topBoard) {
      let local536 = Math.max(3.5, (local480.topPanelDeduct || 0) * local487);
      ((local477.fillStyle = "#b89364"),
        local477.fillRect(
          local492,
          fn44(local480.topBeamZ1) - local536,
          local493,
          local536,
        ));
    }
    let fn46 = (arg225, arg226, arg227, arg228, arg229, arg230 = false) => {
      ((local477.strokeStyle = "#64748b"),
        (local477.lineWidth = 0.9),
        local477.beginPath(),
        local477.moveTo(arg225, arg226),
        local477.lineTo(arg227, arg228),
        local477.stroke());
      for (let [local537, local538] of [
        [arg225, arg226],
        [arg227, arg228],
      ])
        (local477.beginPath(),
          local477.moveTo(local537 - 3, local538 + 3),
          local477.lineTo(local537 + 3, local538 - 3),
          local477.stroke());
      (local477.save(),
        local477.translate((arg225 + arg227) / 2, (arg226 + arg228) / 2),
        arg230 && local477.rotate(-Math.PI / 2),
        (local477.fillStyle = "#334155"),
        (local477.font = '600 10.5px "Microsoft YaHei UI",sans-serif'),
        (local477.textAlign = "center"),
        local477.fillText(arg229, 0, -5),
        local477.restore());
    };
    (fn46(
      local490,
      local491 - 14,
      local490 + local488,
      local491 - 14,
      local382.width + " mm  (深 " + local382.depth + " mm)",
      false,
    ),
      fn46(
        local490 - 28,
        fn44(local480.totalHeight),
        local490 - 28,
        fn44(0),
        local480.totalHeight + " mm",
        true,
      ));
    for (let local539 of local480.columns)
      ((local477.fillStyle = "#475569"),
        (local477.font = '10px "Microsoft YaHei UI",sans-serif'),
        (local477.textAlign = "center"),
        local477.fillText(
          "列" + (local539.colIndex + 1) + " · " + Math.round(local539.width),
          fn43((local539.x0 + local539.x1) / 2),
          fn44(0) + 16,
        ));
    local388 = {
      scale: local487,
      zoneRects: local496,
      colHandles: local497,
      rowHandles: local498,
    };
  }
  function fn40(arg231) {
    let local540 = local399.getBoundingClientRect();
    return {
      x: (arg231.clientX - local540.left) * (local399.width / local540.width),
      y: (arg231.clientY - local540.top) * (local399.height / local540.height),
    };
  }
  function fn41(arg232) {
    if (!local388) return null;
    for (let local541 of local388.colHandles)
      if (
        Math.abs(arg232.x - local541.x) <= 8 &&
        arg232.y >= local541.y0 &&
        arg232.y <= local541.y1
      )
        return {
          kind: "col",
          handle: local541,
        };
    for (let local542 of local388.rowHandles)
      if (
        Math.abs(arg232.y - local542.y) <= 8 &&
        arg232.x >= local542.x0 &&
        arg232.x <= local542.x1
      )
        return {
          kind: "row",
          handle: local542,
        };
    for (let local543 of local388.zoneRects)
      if (
        arg232.x >= local543.x &&
        arg232.x <= local543.x + local543.w &&
        arg232.y >= local543.y &&
        arg232.y <= local543.y + local543.h
      )
        return {
          kind: "zone",
          rect: local543,
        };
    return null;
  }
  (local399.addEventListener("pointerdown", (arg233) => {
    let local544 = fn40(arg233),
      local545 = fn41(local544);
    if (local545) {
      if (local545.kind === "col") {
        let local546 = local545.handle.colIdx;
        ((local387 = {
          kind: "col",
          colIdx: local546,
          startPx: local544.x,
          origA: local382.columns[local546].width,
          origB: local382.columns[local546 + 1].width,
        }),
          local399.setPointerCapture(arg233.pointerId));
      } else {
        if (local545.kind === "row") {
          let { colIdx: local547, zoneIdx: local548 } = local545.handle,
            local549 = local382.columns[local547].zones;
          ((local387 = {
            kind: "row",
            colIdx: local547,
            zoneIdx: local548,
            startPx: local544.y,
            origA: local549[local548].height,
            origB: local549[local548 + 1].height,
          }),
            local399.setPointerCapture(arg233.pointerId));
        } else
          local545.kind === "zone" &&
            ((local384 = local545.rect.colIdx),
            (local385 = local545.rect.zoneIdx),
            (local386 = "zone"),
            fn42());
      }
    }
  }),
    local399.addEventListener("pointermove", (arg234) => {
      let local550 = fn40(arg234);
      if (local387 && local388) {
        let local552 = local388.scale || 0.2;
        if (local387.kind === "col") {
          let local553 = fn22((local550.x - local387.startPx) / local552),
            local554 = local387.origA + local387.origB,
            local555 = Math.max(
              220,
              Math.min(local554 - 220, local387.origA + local553),
            );
          ((local382.columns[local387.colIdx].width = local555),
            (local382.columns[local387.colIdx + 1].width = local554 - local555),
            fn39(),
            fn38());
        } else {
          if (local387.kind === "row") {
            let local556 = fn22((local550.y - local387.startPx) / local552),
              local557 = local382.columns[local387.colIdx].zones,
              local558 = local387.origA + local387.origB,
              local559 = Math.max(
                180,
                Math.min(local558 - 180, local387.origA + local556),
              );
            ((local557[local387.zoneIdx].height = local559),
              (local557[local387.zoneIdx + 1].height = local558 - local559),
              fn39(),
              fn38());
          }
        }
        return;
      }
      let local551 = fn41(local550);
      local399.style.cursor =
        local551?.kind === "col"
          ? "col-resize"
          : local551?.kind === "row"
            ? "row-resize"
            : local551?.kind === "zone"
              ? "pointer"
              : "default";
    }),
    local399.addEventListener("pointerup", () => {
      local387 && ((local387 = null), (local382 = fn11(local382)), fn42());
    }));
  function fn42() {
    ((local384 = Math.min(local384, local382.columns.length - 1)),
      (local385 = Math.min(
        local385,
        local382.columns[local384].zones.length - 1,
      )),
      fn30(),
      fn38(),
      fn37(),
      fn39());
  }
  fn42();
  let local413 = false;
  return arg167.ui.dialog("开放式衣柜规划系统", local389, {
    width: 960,
    buttons: [
      {
        label: "取消",
        run: (arg235) => arg235.close(),
      },
      {
        label: "生成 3D 开放式衣柜",
        primary: true,
        run: async (arg236) => {
          if (local413) return;
          local413 = true;
          let local560 = arg236.querySelector(".dialog-buttons .primary");
          local560 &&
            ((local560.disabled = true),
            (local560.textContent = "正在生成衣柜与板材固定件…"));
          try {
            fn30();
            let local561 = await fn21(arg167, local382);
            (arg167.ui.message(
              "开放式衣柜已生成：" +
                local561.profiles +
                " 根铝型材、" +
                local561.boards +
                " 块板材（配 " +
                (local561.boardFasteners || 0) +
                " 套固定件）、" +
                local561.pegboards +
                " 块洞洞板、" +
                local561.rods +
                " 根挂衣杆、" +
                local561.drawers +
                " 个抽屉" +
                (local561.floors ? "、" + local561.floors + " 个底脚" : "") +
                (local561.connections
                  ? "、" + local561.connections + " 处连接件"
                  : ""),
            ),
              arg236.close());
          } catch (local562) {
            arg167.ui.message(
              "开放式衣柜生成失败：" + (local562?.message || local562),
              true,
            );
          } finally {
            ((local413 = false),
              local560 &&
                ((local560.disabled = false),
                (local560.textContent = "生成 3D 开放式衣柜")));
          }
        },
      },
    ],
  });
}
export { openWardrobeDialog_2 as openWardrobeDialog };
