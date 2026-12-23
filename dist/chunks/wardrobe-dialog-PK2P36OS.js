import { a as _0x134a19, b as _0x5f073f, c as _0x6da28d } from "./chunk-ZHDFT73S.js";
import { m as _0x52f44a } from "./chunk-XMH4N5LU.js";
import "./chunk-EI7TSDDX.js";
import "./chunk-T7GLXWM6.js";
import {
  Eb as _0x2873b3,
  Fb as _0x29c637,
  Gb as _0x1098a9,
  Ib as _0x26bdbe,
  J as _0x5ca7ef,
  K as _0x4c3c09,
  Kb as _0x2a4b77,
  M as _0x502c95,
  Mb as _0x2737ab,
  Oa as _0x22ff67,
  Wb as _0x320b37,
  Xa as _0x19b214,
  Ya as _0x46ac19,
  fa as _0x27a488,
  ga as _0x1cde0d,
  sb as _0x50b9ed,
  xb as _0x550ad4,
  ya as _0xc7594a,
  yb as _0x4615ec,
  zb as _0x175f0d,
} from "./chunk-WOMNMX6Q.js";
import "./chunk-EFCIVH6J.js";
import { p as _0x56140e, w as _0x5e6e9c } from "./chunk-GISH4TRA.js";
import "./chunk-FDZ32DBG.js";
import { a as _0x4c1688 } from "./chunk-KMEMMADF.js";
import "./chunk-IKMDM3HU.js";
import * as _0x5d1d59 from "three";
var K = (_0x94a7f) => Math["round"](Number(_0x94a7f) * 0x2) / 0x2,
  we = (_0x21db62, _0x335622, _0x836ab7) =>
    Math["max"](_0x335622, Math["min"](_0x836ab7, _0x21db62)),
  Xe = Object["freeze"]([
    {
      id: "2020",
      label: "2020\x20欧标轻型",
      size: 0x14,
      maxSpanWarn: 0x384,
      defaultFoot: "FOOT-D40-M8-50",
      defaultCaster: "SKP-CASTER-1P5-M6",
    },
    {
      id: "3030",
      label: "3030\x20欧标推荐",
      size: 0x1e,
      maxSpanWarn: 0x4b0,
      defaultFoot: "FOOT-D50-M8-50",
      defaultCaster: "SKP-CASTER-2-M8",
    },
    {
      id: "4040",
      label: "4040\x20欧标重型",
      size: 0x28,
      maxSpanWarn: 0x640,
      defaultFoot: "FOOT-D60-M8-50",
      defaultCaster: "SKP-CASTER-2-M8",
    },
  ]),
  qe = Object["freeze"]([
    {
      id: "sk-14",
      label: "Ø14\x20SK\x20吊装光轴挂衣杆（默认\x20·\x20倒挂顶梁底槽）",
      kind: "shaft",
      mode: "sk",
      diameter: 0xe,
      desc: "默认推荐：Ø14\x20光轴\x20+\x20SK14\x20吊装轴座，同层多列直线贯通",
    },
    {
      id: "sk-16",
      label: "Ø16\x20SK\x20吊装光轴挂衣杆（倒挂顶梁底槽）",
      kind: "shaft",
      mode: "sk",
      diameter: 0x10,
      desc: "SK16\x20支座直接倒挂在上方纵梁底面槽，免额外加梁",
    },
    {
      id: "sk-20",
      label: "Ø20\x20SK\x20吊装加粗光轴（重型大衣推荐）",
      kind: "shaft",
      mode: "sk",
      diameter: 0x14,
      desc: "SK20\x20支座倒挂在上方纵梁底面槽，宽跨度大衣防下弯",
    },
    {
      id: "sk-12",
      label: "Ø12\x20SK\x20吊装轻型光轴（裤架/围巾）",
      kind: "shaft",
      mode: "sk",
      diameter: 0xc,
      desc: "SK12\x20轻型吊装杆，适合裤架、领带与丝巾收纳",
    },
    {
      id: "shaft-14",
      label: "Ø14\x20SHF\x20侧装光轴挂衣杆（配两端法兰座）",
      kind: "shaft",
      mode: "shf",
      diameter: 0xe,
      desc: "SHF14\x20侧装在左右挂杆支承梁内侧槽",
    },
    {
      id: "shaft-16",
      label: "Ø16\x20SHF\x20侧装光轴挂衣杆（配两端法兰座）",
      kind: "shaft",
      mode: "shf",
      diameter: 0x10,
      desc: "SHF16\x20侧装在左右挂杆支承梁内侧槽",
    },
    {
      id: "shaft-20",
      label: "Ø20\x20SHF\x20侧装加粗光轴（配两端法兰座）",
      kind: "shaft",
      mode: "shf",
      diameter: 0x14,
      desc: "SHF20\x20重型侧装光轴挂衣杆",
    },
    {
      id: "oval-rod",
      label: "椭圆铝合金挂衣杆（30×15mm\x20阳极氧化）",
      kind: "oval",
      width: 0xf,
      height: 0x1e,
      desc: "经典椭圆防滑挂衣杆，配两端法兰底座",
    },
    {
      id: "profile-rod",
      label: "2020\x20铝型材挂衣杆（工业极简风）",
      kind: "profile",
      series: "2020",
      desc: "直接横装\x202020\x20铝型材，极简统一风格",
    },
  ]),
  Oe = Object["freeze"]([
    {
      id: "hang-long",
      label: "长衣挂区",
      short: "长衣",
      color: "#f4f7fb",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: !0x0,
    },
    {
      id: "hang-short",
      label: "短衣挂区",
      short: "短衣",
      color: "#f4f8fc",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: !0x0,
    },
    {
      id: "hang-double",
      label: "双层挂衣",
      short: "双挂",
      color: "#f3f6fb",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: !0x0,
    },
    {
      id: "shelves",
      label: "叠放层板",
      short: "叠放",
      color: "#faf8f5",
      stroke: "#a8a29e",
      defaultRod: null,
      hasRod: !0x1,
    },
    {
      id: "drawer",
      label: "抽屉收纳",
      short: "抽屉",
      color: "#f7f3ed",
      stroke: "#b49672",
      defaultRod: null,
      hasRod: !0x1,
    },
    {
      id: "pegboard",
      label: "洞洞板区",
      short: "洞洞板",
      color: "#f4f6f8",
      stroke: "#94a3b8",
      defaultRod: null,
      hasRod: !0x1,
    },
    {
      id: "pants",
      label: "多杆裤架",
      short: "裤架",
      color: "#f5f6fa",
      stroke: "#94a3b8",
      defaultRod: "sk-14",
      hasRod: !0x0,
    },
    {
      id: "open",
      label: "开放留空",
      short: "留空",
      color: "#f8fafc",
      stroke: "#cbd5e1",
      defaultRod: null,
      hasRod: !0x1,
    },
  ]),
  Ge = Object["freeze"]([
    { id: "none", label: "无（型材直接落地）", sku: null, heightMm: 0x0 },
    {
      id: "foot-d40",
      label: "调节脚杯\x20D40（M8·约\x2050mm）",
      sku: "FOOT-D40-M8-50",
      heightMm: 0x32,
    },
    {
      id: "foot-d50",
      label: "调节脚杯\x20D50（M8·约\x2050mm）",
      sku: "FOOT-D50-M8-50",
      heightMm: 0x32,
    },
    {
      id: "foot-d60",
      label: "重型脚杯\x20D60（M8·约\x2060mm）",
      sku: "FOOT-D60-M8-50",
      heightMm: 0x3c,
    },
    {
      id: "caster-brake",
      label: "万向刹车脚轮（2\x20寸·约\x2065mm）",
      sku: "SKP-CASTER-2-M8",
      heightMm: 0x41,
    },
  ]),
  _e = Object["freeze"]([
    {
      id: "none",
      label: "暂不安装（仅生成骨架，后续手动选配）",
      short: "不装连接件",
      desc: "只生成铝型材与板材配件，可按需使用「自动连接件」工具单独处理。",
    },
    {
      id: "slot-angle",
      label: "内置角槽连接件（推荐\x20·\x20隐藏美观免加工）",
      short: "内置角槽",
      desc: "两臂隐藏入槽、外观极简，无需打孔攻丝，最适合开放式衣柜。",
    },
    {
      id: "corner-bracket",
      label: "角码连接件（外露\x20L\x20型角码\x20·\x20免加工）",
      short: "角码",
      desc: "安装最方便、承重直观，支持勾选内侧是否同时安装。",
    },
    {
      id: "counterbore-tap",
      label: "沉孔＋攻丝（隐藏高强度\x20·\x20自动打孔攻丝）",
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
      label: "滑块连接件（每端\x202\x20套\x20·\x20隐藏紧固）",
      short: "滑块连接",
      desc: "隐藏在槽内拉紧，免外露件，便于后期拆装。",
    },
    {
      id: "flat-plate",
      label: "外置平连接板（L\x20/\x20T\x20/\x20十字板加固）",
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
  Ce = Object["freeze"]([
    { id: "open", label: "开放（无侧板）" },
    { id: "panel", label: "侧面全封板" },
    { id: "pegboard", label: "侧面洞洞板" },
  ]),
  ht = Object["freeze"]([
    { id: "open", label: "开放（无背板）" },
    { id: "panel", label: "背面全封板" },
    { id: "pegboard", label: "背面全洞洞板" },
  ]),
  Ue = Object["freeze"]([
    { id: "marine-plywood", label: "海洋板\x20·\x20默认原木纹", color: "#d6b488" },
    { id: "marine-plywood-mp-wd-01", label: "海洋板\x20·\x20白桦\x20MP-WD-01", color: "#f4d8b3" },
    { id: "marine-plywood-mp-wd-03", label: "海洋板\x20·\x20樱桃\x20MP-WD-03", color: "#dca476" },
    {
      id: "marine-plywood-mp-wd-06",
      label: "海洋板\x20·\x20浅纹胡桃\x20MP-WD-06",
      color: "#8b5b3e",
    },
    { id: "marine-plywood-mp-bl-01", label: "海洋板\x20·\x20天苍青\x20MP-BL-01", color: "#839596" },
    { id: "marine-plywood-mp-bk-01", label: "海洋板\x20·\x20玄墨黑\x20MP-BK-01", color: "#232224" },
  ]),
  je = Object["freeze"]([
    {
      id: "wood-circle",
      label: "木质洞洞板\x20·\x20海洋板圆孔（Ø6·孔距32）",
      material: "wood",
      materialId: "marine-plywood",
      holeShape: "circle",
      holeDiameter: 0x6,
      pitchX: 0x20,
      pitchY: 0x20,
      marginX: 0x18,
      marginY: 0x18,
      thickness: 0xc,
    },
    {
      id: "metal-slot",
      label: "金属洞洞板\x20·\x20银灰跑道孔（宜家风）",
      material: "metal",
      materialId: "aluminum-natural",
      holeShape: "slot",
      holeDiameter: 0x5,
      slotLength: 0xf,
      pitchX: 0x28,
      pitchY: 0x1c,
      marginX: 0x18,
      marginY: 0x18,
      staggered: !0x0,
      thickness: 0x2,
    },
    {
      id: "metal-slot-black",
      label: "金属洞洞板\x20·\x20雅黑跑道孔（工业风）",
      material: "metal",
      materialId: "aluminum-black",
      holeShape: "slot",
      holeDiameter: 0x5,
      slotLength: 0xf,
      pitchX: 0x28,
      pitchY: 0x1c,
      marginX: 0x18,
      marginY: 0x18,
      staggered: !0x0,
      thickness: 0x2,
    },
    {
      id: "metal-slot-white",
      label: "金属洞洞板\x20·\x20极简白跑道孔",
      material: "metal",
      materialId: "aluminum-white",
      holeShape: "slot",
      holeDiameter: 0x5,
      slotLength: 0xf,
      pitchX: 0x28,
      pitchY: 0x1c,
      marginX: 0x18,
      marginY: 0x18,
      staggered: !0x0,
      thickness: 0x2,
    },
    {
      id: "metal-circle",
      label: "金属洞洞板\x20·\x20银灰圆孔（Ø6·孔距32）",
      material: "metal",
      materialId: "aluminum-natural",
      holeShape: "circle",
      holeDiameter: 0x6,
      pitchX: 0x20,
      pitchY: 0x20,
      marginX: 0x18,
      marginY: 0x18,
      thickness: 0x2,
    },
    {
      id: "acrylic-circle",
      label: "亚克力洞洞板\x20·\x20半透明圆孔（Ø6·孔距32）",
      material: "acrylic",
      materialId: "plastic-clear",
      holeShape: "circle",
      holeDiameter: 0x6,
      pitchX: 0x20,
      pitchY: 0x20,
      marginX: 0x18,
      marginY: 0x18,
      thickness: 0x5,
    },
  ]),
  et = (_0x477edc) => (_0x477edc === "4040" ? 0x12 : 0xc),
  Qe = Object["freeze"]([
    {
      id: "couple-3col",
      name: "双人三列全能衣帽间",
      desc: "2100×580×2200\x20·\x20左长衣\x20/\x20中短衣+3抽屉\x20/\x20右叠放+洞洞板\x20/\x20顶部被褥区",
      config: {
        width: 0x834,
        depth: 0x244,
        height: 0x898,
        profileSeries: "3030",
        kickHeight: 0x0,
        floorType: "none",
        includeFloorInHeight: !0x0,
        connectionType: "none",
        topBoard: !0x0,
        bottomBoard: !0x0,
        shelfBoards: !0x0,
        boardThickness: 0xc,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "panel",
        rightSide: "open",
        backMode: "open",
        pegboardStyleId: "wood-circle",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 0x46,
        columns: [
          {
            width: 0x2bc,
            zones: [
              { type: "open", height: 0x190, label: "顶部被褥区", backPegboard: !0x1 },
              {
                type: "hang-long",
                height: 0x564,
                label: "长衣大衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 0x46,
                backPegboard: !0x1,
              },
              { type: "open", height: 0x104, label: "行李箱/鞋靴", backPegboard: !0x1 },
            ],
          },
          {
            width: 0x2bc,
            zones: [
              { type: "open", height: 0x190, label: "顶部换季区", backPegboard: !0x1 },
              {
                type: "hang-short",
                height: 0x3d4,
                label: "短衣衬衫区",
                rodType: "sk-14",
                rodTopOffsetMm: 0x46,
                backPegboard: !0x1,
              },
              {
                type: "drawer",
                height: 0x294,
                label: "三层木抽屉",
                drawerCount: 0x3,
                drawerKind: "wood",
                backPegboard: !0x1,
              },
            ],
          },
          {
            width: 0x244,
            zones: [
              { type: "open", height: 0x190, label: "顶部收纳盒", backPegboard: !0x1 },
              { type: "pegboard", height: 0x2d0, label: "洞洞板饰品区", backPegboard: !0x0 },
              {
                type: "shelves",
                height: 0x398,
                label: "叠放层板区",
                shelfCount: 0x3,
                backPegboard: !0x1,
              },
            ],
          },
        ],
      },
    },
    {
      id: "minimal-2col",
      name: "单人极简双列衣柜",
      desc: "1400×550×2100\x20·\x20长衣\x20+\x20双层短衣\x20+\x20双抽屉，小户型首选",
      config: {
        width: 0x578,
        depth: 0x226,
        height: 0x834,
        profileSeries: "3030",
        kickHeight: 0x0,
        floorType: "none",
        includeFloorInHeight: !0x0,
        connectionType: "none",
        topBoard: !0x0,
        bottomBoard: !0x0,
        shelfBoards: !0x0,
        boardThickness: 0xc,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "open",
        rightSide: "open",
        backMode: "open",
        pegboardStyleId: "wood-circle",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 0x46,
        columns: [
          {
            width: 0x28a,
            zones: [
              { type: "open", height: 0x17c, label: "顶部大件区", backPegboard: !0x1 },
              {
                type: "hang-long",
                height: 0x528,
                label: "长衣挂衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 0x46,
                backPegboard: !0x1,
              },
              { type: "open", height: 0x104, label: "底部鞋靴区", backPegboard: !0x1 },
            ],
          },
          {
            width: 0x294,
            zones: [
              { type: "open", height: 0x17c, label: "顶部收纳区", backPegboard: !0x1 },
              {
                type: "hang-short",
                height: 0x3c0,
                label: "短衣上衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 0x46,
                backPegboard: !0x1,
              },
              {
                type: "drawer",
                height: 0x26c,
                label: "双层抽屉区",
                drawerCount: 0x2,
                drawerKind: "wood",
                backPegboard: !0x1,
              },
            ],
          },
        ],
      },
    },
    {
      id: "pegboard-studio",
      name: "工业风洞洞板收纳衣柜",
      desc: "1600×550×2100\x20·\x20两侧洞洞板\x20+\x20局部背洞洞板\x20+\x20裤架\x20+\x20抽屉",
      config: {
        width: 0x640,
        depth: 0x226,
        height: 0x834,
        profileSeries: "3030",
        kickHeight: 0x0,
        floorType: "none",
        includeFloorInHeight: !0x0,
        connectionType: "none",
        topBoard: !0x0,
        bottomBoard: !0x0,
        shelfBoards: !0x0,
        boardThickness: 0xc,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "pegboard",
        rightSide: "pegboard",
        backMode: "open",
        pegboardStyleId: "metal-slot",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 0x46,
        columns: [
          {
            width: 0x21c,
            zones: [
              { type: "pegboard", height: 0x3c0, label: "洞洞板挂件区", backPegboard: !0x0 },
              {
                type: "shelves",
                height: 0x3c0,
                label: "叠放陈列区",
                shelfCount: 0x3,
                backPegboard: !0x1,
              },
            ],
          },
          {
            width: 0x21c,
            zones: [
              {
                type: "hang-short",
                height: 0x3fc,
                label: "外套挂衣区",
                rodType: "sk-14",
                rodTopOffsetMm: 0x46,
                backPegboard: !0x1,
              },
              {
                type: "pants",
                height: 0x384,
                label: "多杆裤架区",
                rodType: "sk-14",
                pantsRodCount: 0x3,
                backPegboard: !0x1,
              },
            ],
          },
          {
            width: 0x190,
            zones: [
              {
                type: "shelves",
                height: 0x4ec,
                label: "包包帽架区",
                shelfCount: 0x3,
                backPegboard: !0x0,
              },
              {
                type: "drawer",
                height: 0x294,
                label: "三层抽屉区",
                drawerCount: 0x3,
                drawerKind: "wood",
                backPegboard: !0x1,
              },
            ],
          },
        ],
      },
    },
    {
      id: "entryway-combo",
      name: "玄关次净衣/鞋靴组合",
      desc: "1200×450×2000\x20·\x20进门挂外套\x20+\x20洞洞板钥匙区\x20+\x20鞋架\x20+\x20扫地机留空",
      config: {
        width: 0x4b0,
        depth: 0x1c2,
        height: 0x7d0,
        profileSeries: "2020",
        kickHeight: 0x0,
        floorType: "none",
        includeFloorInHeight: !0x0,
        connectionType: "none",
        topBoard: !0x0,
        bottomBoard: !0x0,
        shelfBoards: !0x0,
        boardThickness: 0xc,
        boardMountMode: "overlay",
        boardMaterialId: "marine-plywood",
        leftSide: "panel",
        rightSide: "open",
        backMode: "open",
        pegboardStyleId: "wood-circle",
        defaultRodType: "sk-14",
        rodTopOffsetMm: 0x41,
        columns: [
          {
            width: 0x26c,
            zones: [
              {
                type: "hang-long",
                height: 0x528,
                label: "次净衣外套区",
                rodType: "sk-14",
                rodTopOffsetMm: 0x41,
                backPegboard: !0x1,
              },
              {
                type: "shelves",
                height: 0x1cc,
                label: "常用鞋架区",
                shelfCount: 0x2,
                backPegboard: !0x1,
              },
            ],
          },
          {
            width: 0x208,
            zones: [
              { type: "pegboard", height: 0x348, label: "钥匙/包包洞洞板", backPegboard: !0x0 },
              {
                type: "drawer",
                height: 0x1b8,
                label: "双层杂物抽屉",
                drawerCount: 0x2,
                drawerKind: "wood",
                backPegboard: !0x1,
              },
              {
                type: "shelves",
                height: 0x1f4,
                label: "底部鞋靴层板",
                shelfCount: 0x2,
                backPegboard: !0x1,
              },
            ],
          },
        ],
      },
    },
  ]);
function tt(_0x15f07b = "couple-3col") {
  let _0x2832d0 = Qe["find"]((_0x39a013) => _0x39a013["id"] === _0x15f07b) || Qe[0x0];
  return ne(structuredClone(_0x2832d0["config"]));
}
function Bt(_0x4a2424) {
  return Xe["find"]((_0x4235b0) => _0x4235b0["id"] === _0x4a2424) || Xe[0x1];
}
function Je(_0x23e04f) {
  return Ge["find"]((_0x1bdc0a) => _0x1bdc0a["id"] === _0x23e04f) || Ge[0x0];
}
function Ct(_0x44bcfc) {
  return je["find"]((_0x3d96a1) => _0x3d96a1["id"] === _0x44bcfc) || je[0x0];
}
function We(_0x34e8ab) {
  return qe["find"]((_0x2249a7) => _0x2249a7["id"] === _0x34e8ab) || qe[0x0];
}
function pt(_0x9cb581) {
  return _e["find"]((_0x58d7f8) => _0x58d7f8["id"] === _0x9cb581) || _e[0x1];
}
function Pt(_0x235d73, _0x96de04, _0x218821 = 0xb4) {
  let _0x3ae1a3 = _0x235d73["length"];
  if (!_0x3ae1a3) return [];
  let _0x9ec75c = Math["max"](_0x3ae1a3 * _0x218821, Math["round"](_0x96de04)),
    _0x41a816 =
      _0x235d73["reduce"](
        (_0x33b2f1, _0xfb6bb4) =>
          _0x33b2f1 + Math["max"](_0x218821, Number(_0xfb6bb4) || _0x218821),
        0x0,
      ) || 0x1,
    _0x375bc2 = _0x235d73["map"]((_0x1487d9) =>
      Math["max"](
        _0x218821,
        Math["round"](
          (Math["max"](_0x218821, Number(_0x1487d9) || _0x218821) / _0x41a816) * _0x9ec75c,
        ),
      ),
    ),
    _0x5ccce5 =
      _0x9ec75c - _0x375bc2["reduce"]((_0x426c10, _0x4a65c5) => _0x426c10 + _0x4a65c5, 0x0),
    _0x3d69e3 = 0x0;
  for (; _0x5ccce5 !== 0x0 && _0x3d69e3++ < 0x64;)
    for (
      let _0x5485db = _0x375bc2["length"] - 0x1;
      _0x5485db >= 0x0 && _0x5ccce5 !== 0x0;
      _0x5485db--
    )
      _0x5ccce5 > 0x0
        ? ((_0x375bc2[_0x5485db] += 0x1), (_0x5ccce5 -= 0x1))
        : _0x375bc2[_0x5485db] > _0x218821 && ((_0x375bc2[_0x5485db] -= 0x1), (_0x5ccce5 += 0x1));
  return _0x375bc2;
}
function ne(_0x36c5ec = {}) {
  let _0x3df5ea = Bt(_0x36c5ec["profileSeries"] || "3030"),
    _0x247924 = _0x3df5ea["size"],
    _0x46b940 = we(K(_0x36c5ec["width"] ?? 0x708), Math["max"](0x1f4, _0x247924 * 0x6), 0x1770),
    _0x428820 = we(K(_0x36c5ec["depth"] ?? 0x226), Math["max"](0x140, _0x247924 * 0x4), 0x3e8),
    _0x3b72d7 = we(K(_0x36c5ec["height"] ?? 0x898), 0x3e8, 0xc80),
    _0x57e919 = Je(_0x36c5ec["floorType"] || "none")["id"],
    _0x32c38c = Je(_0x57e919)["heightMm"],
    _0x10c934 = _0x36c5ec["includeFloorInHeight"] !== !0x1,
    _0xad733e = we(K(_0x36c5ec["boardThickness"] ?? et(_0x3df5ea["id"])), 0x5, 0x24),
    _0x5a4e2b = _0x36c5ec["boardMountMode"] === "inset" ? "inset" : "overlay",
    _0x436946 = _0x36c5ec["topBoard"] !== !0x1,
    _0x4b96dc = Ce["some"]((_0x3e9543) => _0x3e9543["id"] === _0x36c5ec["leftSide"])
      ? _0x36c5ec["leftSide"]
      : "open",
    _0x1a0ae0 = Ce["some"]((_0x1b278a) => _0x1b278a["id"] === _0x36c5ec["rightSide"])
      ? _0x36c5ec["rightSide"]
      : "open",
    _0x27ebc2 = _0x4b96dc === "panel" ? _0xad733e : 0x0,
    _0x1dc7f6 = _0x1a0ae0 === "panel" ? _0xad733e : 0x0,
    _0x4f0f8a = _0x436946 && _0x5a4e2b === "overlay" ? _0xad733e : 0x0,
    _0x67b4c8 = Math["max"](0x320, (_0x10c934 ? _0x3b72d7 - _0x32c38c : _0x3b72d7) - _0x4f0f8a),
    _0x46a884 = Math["max"](_0x247924 * 0x4, _0x46b940 - _0x27ebc2 - _0x1dc7f6),
    _0x247a11 = we(K(_0x36c5ec["kickHeight"] ?? 0x0), 0x0, Math["min"](0x190, _0x67b4c8 - 0x1f4)),
    _0x305fa5 = We(_0x36c5ec["defaultRodType"] || "sk-14")["id"],
    _0x226a01 = we(K(_0x36c5ec["rodTopOffsetMm"] ?? 0x46), 0x23, 0xc8),
    _0x34aee4 =
      Array["isArray"](_0x36c5ec["columns"]) && _0x36c5ec["columns"]["length"]
        ? _0x36c5ec["columns"]["slice"](0x0, 0x6)
        : [
            { width: 0x258, zones: [{ type: "hang-long", height: 0x640 }] },
            {
              width: 0x258,
              zones: [
                { type: "hang-short", height: 0x3b6 },
                { type: "drawer", height: 0x28a, drawerCount: 0x3 },
              ],
            },
          ],
    _0x15dd64 = _0x34aee4["length"],
    _0x4f746f = Math["max"](_0x15dd64 * 0xdc, _0x46a884 - (_0x15dd64 + 0x1) * _0x247924),
    _0x1d3d87 = Pt(
      _0x34aee4["map"](
        (_0x10aa2c) => Number(_0x10aa2c?.["width"]) || Math["round"](_0x4f746f / _0x15dd64),
      ),
      _0x4f746f,
      0xdc,
    ),
    _0x52ec24 = Math["max"](0x190, _0x67b4c8 - _0x247a11 - 0x2 * _0x247924),
    _0x4b530e = _0x34aee4["map"]((_0x4ccb49, _0x58385c) => {
      let _0x116605 =
          Array["isArray"](_0x4ccb49?.["zones"]) && _0x4ccb49["zones"]["length"]
            ? _0x4ccb49["zones"]["slice"](0x0, 0x6)
            : [{ type: "open", height: _0x52ec24 }],
        _0x522326 = _0x116605["length"],
        _0x2c0ced = Math["max"](_0x522326 * 0xb4, _0x52ec24 - (_0x522326 - 0x1) * _0x247924),
        _0x5a2d8c = Pt(
          _0x116605["map"](
            (_0x3f0e48) => Number(_0x3f0e48?.["height"]) || Math["round"](_0x2c0ced / _0x522326),
          ),
          _0x2c0ced,
          0xb4,
        ),
        _0xa9e156 = _0x116605["map"]((_0x3e217c, _0x7c6a66) => {
          let _0x1228a0 = Oe["some"]((_0x37786f) => _0x37786f["id"] === _0x3e217c?.["type"])
              ? _0x3e217c["type"]
              : "open",
            _0x4b8fda = Oe["find"]((_0x183d3a) => _0x183d3a["id"] === _0x1228a0);
          return {
            id: _0x3e217c?.["id"] || "z-" + _0x58385c + "-" + _0x7c6a66,
            type: _0x1228a0,
            height: _0x5a2d8c[_0x7c6a66],
            label:
              typeof _0x3e217c?.["label"] == "string" && _0x3e217c["label"]["trim"]()
                ? _0x3e217c["label"]["trim"]()
                : _0x4b8fda["label"],
            rodType: We(_0x3e217c?.["rodType"] || _0x4b8fda["defaultRod"] || _0x305fa5)["id"],
            rodTopOffsetMm: we(K(_0x3e217c?.["rodTopOffsetMm"] ?? _0x226a01), 0x23, 0xc8),
            drawerCount: we(Math["round"](Number(_0x3e217c?.["drawerCount"]) || 0x2), 0x1, 0x4),
            drawerKind:
              _0x3e217c?.["drawerKind"] === "aluminum-acrylic" ? "aluminum-acrylic" : "wood",
            shelfCount: we(Math["round"](Number(_0x3e217c?.["shelfCount"]) || 0x2), 0x1, 0x6),
            pantsRodCount: we(Math["round"](Number(_0x3e217c?.["pantsRodCount"]) || 0x3), 0x2, 0x6),
            backPegboard: _0x1228a0 === "pegboard" ? !0x0 : !!_0x3e217c?.["backPegboard"],
          };
        });
      return {
        id: _0x4ccb49?.["id"] || "col-" + _0x58385c,
        width: _0x1d3d87[_0x58385c],
        zones: _0xa9e156,
      };
    });
  return {
    width: _0x46b940,
    depth: _0x428820,
    height: _0x3b72d7,
    profileSeries: _0x3df5ea["id"],
    floorType: _0x57e919,
    includeFloorInHeight: _0x10c934,
    kickHeight: _0x247a11,
    topBoard: _0x36c5ec["topBoard"] !== !0x1,
    bottomBoard: _0x36c5ec["bottomBoard"] !== !0x1,
    shelfBoards: _0x36c5ec["shelfBoards"] !== !0x1,
    boardThickness: _0xad733e,
    boardMountMode: _0x5a4e2b,
    boardMaterialId: Ue["some"]((_0x2fd59e) => _0x2fd59e["id"] === _0x36c5ec["boardMaterialId"])
      ? _0x36c5ec["boardMaterialId"]
      : Ue[0x0]["id"],
    leftSide: Ce["some"]((_0x10de6f) => _0x10de6f["id"] === _0x36c5ec["leftSide"])
      ? _0x36c5ec["leftSide"]
      : "open",
    rightSide: Ce["some"]((_0x5ba8b3) => _0x5ba8b3["id"] === _0x36c5ec["rightSide"])
      ? _0x36c5ec["rightSide"]
      : "open",
    backMode: ht["some"]((_0x107e50) => _0x107e50["id"] === _0x36c5ec["backMode"])
      ? _0x36c5ec["backMode"]
      : "open",
    pegboardStyleId: Ct(_0x36c5ec["pegboardStyleId"] || "wood-circle")["id"],
    defaultRodType: _0x305fa5,
    rodTopOffsetMm: _0x226a01,
    connectionType: _e["some"]((_0x329ee1) => _0x329ee1["id"] === _0x36c5ec["connectionType"])
      ? _0x36c5ec["connectionType"]
      : "none",
    connectionCornerInner: _0x36c5ec["connectionCornerInner"] !== !0x1,
    connectionFlatShape: ["auto", "L", "T", "+"]["includes"](_0x36c5ec["connectionFlatShape"])
      ? _0x36c5ec["connectionFlatShape"]
      : "auto",
    columns: _0x4b530e,
  };
}
function Ne(_0x188344) {
  let _0xdf7c5d = ne(_0x188344),
    _0x4a885c = Bt(_0xdf7c5d["profileSeries"]),
    _0x5540a8 = _0x4a885c["size"],
    _0x2befd6 = Je(_0xdf7c5d["floorType"])["heightMm"],
    _0x120538 = _0xdf7c5d["leftSide"] === "panel" ? _0xdf7c5d["boardThickness"] : 0x0,
    _0x2bd33a = _0xdf7c5d["rightSide"] === "panel" ? _0xdf7c5d["boardThickness"] : 0x0,
    _0x49b850 =
      _0xdf7c5d["topBoard"] && _0xdf7c5d["boardMountMode"] === "overlay"
        ? _0xdf7c5d["boardThickness"]
        : 0x0,
    _0xda62c = Math["max"](_0x5540a8 * 0x4, _0xdf7c5d["width"] - _0x120538 - _0x2bd33a),
    _0x36efb4 = Math["max"](
      0x320,
      (_0xdf7c5d["includeFloorInHeight"] ? _0xdf7c5d["height"] - _0x2befd6 : _0xdf7c5d["height"]) -
        _0x49b850,
    ),
    _0x58cf35 = _0x36efb4 + _0x2befd6 + _0x49b850,
    _0xe69320 = _0x2befd6 + _0xdf7c5d["kickHeight"],
    _0x4cdc4a = _0x2befd6 + _0x36efb4,
    _0x411d17 = _0xdf7c5d["depth"] - 0x2 * _0x5540a8,
    _0x3f0763 = [],
    _0x32a756 = [],
    _0x282164 = _0x120538,
    _0x59e663 = [];
  for (let _0xb011e1 = 0x0; _0xb011e1 < _0xdf7c5d["columns"]["length"]; _0xb011e1++) {
    let _0xb6ed0d = _0xdf7c5d["columns"][_0xb011e1];
    _0x32a756["push"](_0x282164);
    let _0x4ea218 = _0x282164 + _0x5540a8,
      _0x514ff5 = _0x4ea218 + _0xb6ed0d["width"];
    _0xb6ed0d["width"] > _0x4a885c["maxSpanWarn"] &&
      _0x3f0763["push"](
        "第\x20" +
          (_0xb011e1 + 0x1) +
          "\x20列净宽\x20" +
          _0xb6ed0d["width"] +
          "\x20mm\x20超过\x20" +
          _0xdf7c5d["profileSeries"] +
          "\x20推荐跨度（" +
          _0x4a885c["maxSpanWarn"] +
          "\x20mm），建议升级型材或拆分立柱",
      );
    let _0x4f7849 = _0x4cdc4a - _0x5540a8,
      _0x2ea256 = [];
    for (let _0xf3bace = 0x0; _0xf3bace < _0xb6ed0d["zones"]["length"]; _0xf3bace++) {
      let _0x48bb61 = _0xb6ed0d["zones"][_0xf3bace],
        _0x1c3c20 = _0x4f7849,
        _0x5b0f23 =
          _0xf3bace === _0xb6ed0d["zones"]["length"] - 0x1
            ? _0xe69320 + _0x5540a8
            : _0x1c3c20 - _0x48bb61["height"],
        _0xb16d5e = Math["max"](0x64, Math["round"]((_0x1c3c20 - _0x5b0f23) * 0x2) / 0x2);
      if (
        (_0x48bb61["type"] === "hang-long" &&
          _0xb16d5e < 0x4e2 &&
          _0x3f0763["push"](
            "第\x20" +
              (_0xb011e1 + 0x1) +
              "\x20列「" +
              _0x48bb61["label"] +
              "」净高\x20" +
              _0xb16d5e +
              "\x20mm\x20偏矮，长款大衣/连衣裙建议\x20≥\x201300\x20mm",
          ),
        _0x48bb61["type"] === "hang-double" &&
          _0xb16d5e < 0x5dc &&
          _0x3f0763["push"](
            "第\x20" +
              (_0xb011e1 + 0x1) +
              "\x20列「" +
              _0x48bb61["label"] +
              "」双层挂衣净高\x20" +
              _0xb16d5e +
              "\x20mm\x20偏紧，建议\x20≥\x201600\x20mm",
          ),
        _0x48bb61["type"] === "drawer")
      ) {
        let _0x543c04 = Math["round"](_0xb16d5e / _0x48bb61["drawerCount"]);
        (_0x543c04 < 0x82 &&
          _0x3f0763["push"](
            "第\x20" +
              (_0xb011e1 + 0x1) +
              "\x20列「" +
              _0x48bb61["label"] +
              "」单层抽屉高约\x20" +
              _0x543c04 +
              "\x20mm，建议减少层数或拉高区格",
          ),
          _0xdf7c5d["depth"] < 0x17c &&
            _0x3f0763["push"](
              "衣柜总深\x20" +
                _0xdf7c5d["depth"] +
                "\x20mm\x20较浅，抽屉建议总深\x20≥\x20400\x20mm\x20以适配标准滑轨",
            ));
      }
      (_0x2ea256["push"]({
        colIndex: _0xb011e1,
        zoneIndex: _0xf3bace,
        zone: _0x48bb61,
        x0: _0x4ea218,
        x1: _0x514ff5,
        width: _0xb6ed0d["width"],
        y0: _0x5540a8,
        y1: _0xdf7c5d["depth"] - _0x5540a8,
        depth: _0x411d17,
        z0: _0x5b0f23,
        z1: _0x1c3c20,
        height: _0xb16d5e,
        hasBottomDivider: _0xf3bace < _0xb6ed0d["zones"]["length"] - 0x1,
      }),
        (_0x4f7849 = _0x5b0f23 - _0x5540a8));
    }
    (_0x59e663["push"]({
      colIndex: _0xb011e1,
      col: _0xb6ed0d,
      x0: _0x4ea218,
      x1: _0x514ff5,
      width: _0xb6ed0d["width"],
      zones: _0x2ea256,
    }),
      (_0x282164 = _0x514ff5));
  }
  _0x32a756["push"](_0x282164);
  let _0x46253a = 0x0,
    _0x26691b = 0x0,
    _0x56264e = 0x0,
    _0x307953 = 0x0,
    _0xceebfb = _0x32a756["length"] * 0x2 * _0x36efb4;
  ((_0xceebfb += _0xdf7c5d["columns"]["reduce"](
    (_0x1fce2e, _0x309040) => _0x1fce2e + _0x309040["width"] * 0x4,
    0x0,
  )),
    (_0xceebfb += _0x32a756["length"] * 0x2 * _0x411d17));
  for (let _0x13267b of _0x59e663)
    for (let _0x2487b6 of _0x13267b["zones"]) {
      if (
        (_0x2487b6["hasBottomDivider"] &&
          ((_0xceebfb += _0x2487b6["width"] * 0x2 + _0x411d17 * 0x2),
          _0xdf7c5d["shelfBoards"] && (_0x307953 += 0x1)),
        _0x2487b6["zone"]["type"] === "hang-long" || _0x2487b6["zone"]["type"] === "hang-short")
      )
        _0x46253a += 0x1;
      else {
        if (_0x2487b6["zone"]["type"] === "hang-double") _0x46253a += 0x2;
        else {
          if (_0x2487b6["zone"]["type"] === "pants")
            _0x46253a += _0x2487b6["zone"]["pantsRodCount"];
          else {
            if (_0x2487b6["zone"]["type"] === "shelves") {
              let _0x2ffcac = _0x2487b6["zone"]["shelfCount"];
              ((_0xceebfb += _0x2ffcac * (_0x2487b6["width"] * 0x2 + _0x411d17 * 0x2)),
                _0xdf7c5d["shelfBoards"] && (_0x307953 += _0x2ffcac));
            } else
              _0x2487b6["zone"]["type"] === "drawer" &&
                ((_0x26691b += _0x2487b6["zone"]["drawerCount"]),
                (_0xceebfb += _0x2487b6["zone"]["drawerCount"] * 0x2 * _0x411d17));
          }
        }
      }
      _0x2487b6["zone"]["backPegboard"] &&
        _0xdf7c5d["backMode"] !== "pegboard" &&
        (_0x56264e += 0x1);
    }
  (_0xdf7c5d["leftSide"] === "pegboard" && (_0x56264e += 0x1),
    _0xdf7c5d["rightSide"] === "pegboard" && (_0x56264e += 0x1),
    _0xdf7c5d["backMode"] === "pegboard" && (_0x56264e += 0x1));
  let _0x26c38e =
    _0x307953 +
    (_0xdf7c5d["topBoard"] ? 0x1 : 0x0) +
    (_0xdf7c5d["bottomBoard"] ? _0xdf7c5d["columns"]["length"] : 0x0);
  (_0xdf7c5d["leftSide"] === "panel" && (_0x26c38e += 0x1),
    _0xdf7c5d["rightSide"] === "panel" && (_0x26c38e += 0x1),
    _0xdf7c5d["backMode"] === "panel" && (_0x26c38e += 0x1));
  let _0xc8f05f = {
    profileMeters: Math["round"](_0xceebfb / 0x64) / 0xa,
    postCount: _0x32a756["length"] * 0x2,
    floorCount: _0xdf7c5d["floorType"] === "none" ? 0x0 : _0x32a756["length"] * 0x2,
    boardCount: _0x26c38e,
    pegboardCount: _0x56264e,
    drawerTotal: _0x26691b,
    rodCount: _0x46253a,
    totalHeight: _0x58cf35,
    frameHeight: _0x36efb4,
  };
  return {
    config: _0xdf7c5d,
    seriesSize: _0x5540a8,
    floorLift: _0x2befd6,
    leftPanelDeduct: _0x120538,
    rightPanelDeduct: _0x2bd33a,
    topPanelDeduct: _0x49b850,
    frameWidth: _0xda62c,
    frameHeight: _0x36efb4,
    totalHeight: _0x58cf35,
    bottomBeamZ0: _0xe69320,
    topBeamZ1: _0x4cdc4a,
    innerDepth: _0x411d17,
    postsX: _0x32a756,
    columns: _0x59e663,
    warnings: _0x3f0763,
    stats: _0xc8f05f,
  };
}
function $t(_0x224944, _0x3e2cf9) {
  let _0x553756 = (_0x224944?.["items"] || [])["filter"](
      (_0x26ee46) =>
        _0x26ee46["kind"] === "profile" &&
        _0x26ee46["mesh"] &&
        Math["abs"](
          (_0x26ee46["bounds"]?.["size"]?.[0x0] || 0x0) -
            (_0x26ee46["bounds"]?.["size"]?.[0x1] || 0x0),
        ) < 0.001,
    ),
    _0x440bb7 = Number(_0x3e2cf9["slice"](0x0, 0x2)),
    _0x27870c = _0x553756["filter"](
      (_0x512bd4) => Math["abs"](_0x512bd4["bounds"]["size"][0x0] - _0x440bb7) < 0.2,
    ),
    _0x9b1828 = _0x27870c["length"] ? _0x27870c : _0x553756;
  return (
    _0x9b1828["find"]((_0x5f6b59) =>
      String(_0x5f6b59["abstractId"] || "")["includes"](
        "PROF" + _0x440bb7 + "-PUBLIC-" + _0x3e2cf9 + "L",
      ),
    ) ||
    _0x9b1828["find"]((_0x1b7c80) =>
      String(_0x1b7c80["abstractId"] || "")["includes"]("PROF" + _0x440bb7 + "-" + _0x3e2cf9 + "L"),
    ) ||
    _0x9b1828["find"]((_0xf74fe4) =>
      String(_0xf74fe4["abstractId"] || "")["includes"]("PROF" + _0x440bb7 + "-"),
    ) ||
    _0x9b1828[0x0]
  );
}
function Ht(_0x106849) {
  let _0xdd6881 = Math["max"](0x78, K(_0x106849)),
    _0x1ac3a8 = "wardrobe-oval-rod-" + Math["round"](_0xdd6881 * 0xa),
    _0x44a87d = [],
    _0x4a1f20 = (_0x40c1df, _0x8d274f, _0x57a5cb) => {
      let _0x2f69ce = _0x40c1df["index"] ? _0x40c1df : _0x40c1df["toNonIndexed"](),
        _0x900361 = Array["from"](_0x2f69ce["getAttribute"]("position")["array"]),
        _0x4dc036 = _0x2f69ce["index"]
          ? Array["from"](_0x2f69ce["index"]["array"])
          : Array["from"](
              { length: _0x900361["length"] / 0x3 },
              (_0x1c1149, _0x35abde) => _0x35abde,
            );
      _0x44a87d["push"]({
        positions: _0x900361,
        indices: _0x4dc036,
        role: _0x8d274f,
        material: _0x57a5cb,
      });
    },
    _0x22a74b = Math["max"](0x14, _0xdd6881 - 0xc),
    _0x258db7 = new _0x5d1d59["Shape"]();
  _0x258db7["absellipse"](0x0, 0x0, 7.5, 0xf, 0x0, Math["PI"] * 0x2, !0x1, 0x0);
  let _0x21b4d0 = new _0x5d1d59["ExtrudeGeometry"](_0x258db7, {
    depth: _0x22a74b,
    bevelEnabled: !0x1,
    curveSegments: 0x14,
  });
  (_0x21b4d0["translate"](0x0, 0x0, 0x6), _0x4a1f20(_0x21b4d0, "rod", "aluminum-anodized"));
  for (let _0x449e7b of [0x0, _0xdd6881 - 0x6]) {
    let _0x52d96c = new _0x5d1d59["CylinderGeometry"](0x12, 0x12, 0x6, 0x14);
    (_0x52d96c["rotateX"](Math["PI"] / 0x2),
      _0x52d96c["translate"](0x0, 0x0, _0x449e7b + 0x3),
      _0x4a1f20(_0x52d96c, "flange", "chrome-steel"));
  }
  let _0x5d8571 = [-0x12, -0x12, 0x0],
    _0x2e810c = [0x12, 0x12, _0xdd6881];
  return {
    id: _0x1ac3a8,
    name: "椭圆铝合金挂衣杆\x20" + Math["round"](_0xdd6881) + "\x20mm",
    kind: "accessory",
    programmatic: "wardrobe-oval-rod",
    sourceHash: "wardrobe-oval-rod:" + _0xdd6881 + ":v1",
    wardrobeRodSpec: {
      version: 0x1,
      kind: "oval",
      lengthMm: _0xdd6881,
      widthMm: 0xf,
      heightMm: 0x1e,
    },
    bounds: {
      min: _0x5d8571,
      max: _0x2e810c,
      size: [
        _0x2e810c[0x0] - _0x5d8571[0x0],
        _0x2e810c[0x1] - _0x5d8571[0x1],
        _0x2e810c[0x2] - _0x5d8571[0x2],
      ],
    },
    meshData: {
      parts: _0x44a87d,
      bounds: {
        min: _0x5d8571,
        max: _0x2e810c,
        size: [
          _0x2e810c[0x0] - _0x5d8571[0x0],
          _0x2e810c[0x1] - _0x5d8571[0x1],
          _0x2e810c[0x2] - _0x5d8571[0x2],
        ],
      },
    },
  };
}
function Le({
  name: _0x1651af,
  width: _0x581b02,
  height: _0x2420ba,
  thickness: _0x1017d0,
  position: _0x38e919,
  quaternion: _0x191ea0,
  materialId: _0x379a47,
  groupName: _0x5d75b7,
  wardrobeId: _0x471a7b,
}) {
  let _0x2365c2 = K(_0x581b02),
    _0x3863ff = K(_0x2420ba),
    _0x43fe2b = K(_0x1017d0);
  return _0x320b37("face", {
    name: _0x1651af,
    polygon: [
      [0x0, 0x0],
      [_0x2365c2, 0x0],
      [_0x2365c2, _0x3863ff],
      [0x0, _0x3863ff],
    ],
    holes: [],
    depth: _0x43fe2b,
    position: _0x38e919,
    quaternion: _0x191ea0,
    productionRole: "board",
    ...(_0x379a47 ? { materialId: _0x379a47 } : {}),
    groupName: _0x5d75b7,
    ...(_0x471a7b ? { wardrobeId: _0x471a7b } : {}),
  });
}
function jt(_0x46be1d, _0x3fe187, _0x4c85e7) {
  let _0x1ef000 = -0x1 / 0x0;
  for (let _0x2506c0 of _0x46be1d["entities"] || [])
    _0x2506c0["hidden"] ||
      (Array["isArray"](_0x2506c0["position"]) &&
        Number["isFinite"](_0x2506c0["position"][0x0]) &&
        (_0x1ef000 = Math["max"](_0x1ef000, _0x2506c0["position"][0x0])));
  return Number["isFinite"](_0x1ef000)
    ? [Math["ceil"]((_0x1ef000 + 0x190) / 0x64) * 0x64, 0x0, 0x0]
    : [0x0, 0x0, 0x0];
}
function Wt(_0x4f60d5) {
  let _0x33a01a = _0x5ca7ef["filter"]((_0x32b3e9) => _0x32b3e9 <= _0x4f60d5 - 0x19);
  return _0x33a01a["length"] ? _0x33a01a[_0x33a01a["length"] - 0x1] : _0x5ca7ef[0x0];
}
function ft(_0x3ed799) {
  ((_0x3ed799["assets"] = _0x3ed799["assets"] || {}),
    _0x3ed799["assets"][_0x4c1688["hash"]] || (_0x3ed799["assets"][_0x4c1688["hash"]] = _0x4c1688));
}
async function Ft(
  _0x43bf1e,
  {
    mode: _0x5e23ae,
    centerWorld: _0x1de644,
    normalWorld: _0x4496f9,
    expectedSize: _0x168723,
    thicknessOverride: _0x57a665 = null,
    widthOverride: _0x4e136f = null,
    name: _0xa6769c,
    materialId: _0x40bdf9,
    groupName: _0x2eb940,
    wardrobeId: _0x20502a,
  },
) {
  let _0x49025e = _0x43bf1e["doc"]["state"],
    _0x1d8936 = new _0x5d1d59["Vector3"](..._0x1de644),
    _0x3cc810 = new _0x5d1d59["Vector3"](..._0x4496f9)["normalize"](),
    _0x506f7d = _0x1d8936["clone"]()["addScaledVector"](_0x3cc810, 0x2710)["toArray"](),
    _0x304989 =
      _0x5e23ae === "overlay"
        ? _0x29c637(_0x49025e, { cameraPosition: _0x506f7d })
        : _0x2873b3(_0x49025e, { cameraPosition: _0x506f7d }),
    _0x3b148b = null,
    _0x1303b3 = 0x1 / 0x0;
  for (let _0xb50516 of _0x304989) {
    let _0x221dca = new _0x5d1d59["Vector3"](..._0xb50516["axes"]["n"]);
    if (_0x221dca["dot"](_0x3cc810) < 0.999) continue;
    let _0x55e299 = Math["abs"](_0x1d8936["dot"](_0x221dca) - _0xb50516["plane"]);
    if (_0x55e299 > 0x2d) continue;
    let _0x202414 = new _0x5d1d59["Vector3"](..._0xb50516["axes"]["u"]),
      _0x4a917f = new _0x5d1d59["Vector3"](..._0xb50516["axes"]["v"]),
      _0x17aee1 = _0x5e23ae === "overlay" ? _0xb50516["outer"] : _0xb50516["inner"],
      _0x587e01 = _0x17aee1[0x1] - _0x17aee1[0x0],
      _0x4c77b6 = _0x17aee1[0x3] - _0x17aee1[0x2],
      _0xedbdee = (_0x17aee1[0x0] + _0x17aee1[0x1]) / 0x2,
      _0x2e80c6 = (_0x17aee1[0x2] + _0x17aee1[0x3]) / 0x2,
      _0x2442a7 = Math["abs"](_0x1d8936["dot"](_0x202414) - _0xedbdee),
      _0x507415 = Math["abs"](_0x1d8936["dot"](_0x4a917f) - _0x2e80c6);
    if (_0x2442a7 > 0x19 || _0x507415 > 0x19) continue;
    let _0x2ef945 = Math["min"](
      Math["abs"](_0x587e01 - _0x168723[0x0]) + Math["abs"](_0x4c77b6 - _0x168723[0x1]),
      Math["abs"](_0x587e01 - _0x168723[0x1]) + Math["abs"](_0x4c77b6 - _0x168723[0x0]),
    );
    if (_0x2ef945 > 0x50) continue;
    let _0x59d5d9 = _0x55e299 * 0x4 + _0x2442a7 + _0x507415 + _0x2ef945;
    _0x59d5d9 < _0x1303b3 && ((_0x1303b3 = _0x59d5d9), (_0x3b148b = _0xb50516));
  }
  if (!_0x3b148b) return null;
  let _0x3cbbbf = _0x1098a9(_0x49025e, _0x43bf1e["connectionRecipes"], _0x3b148b, _0x5e23ae),
    _0x38ce9d = {
      ..._0x3cbbbf,
      ...(Number["isFinite"](_0x57a665) ? { thickness: _0x57a665 } : {}),
      ...(_0x5e23ae === "overlay" && Number["isFinite"](_0x4e136f) ? { width: _0x4e136f } : {}),
      autoFasteners: _0x3cbbbf["autoFasteners"] || _0x50b9ed(),
    },
    _0x3a8ebb = _0x26bdbe(_0x49025e, _0x3b148b, _0x38ce9d);
  ((_0x3a8ebb["name"] = _0xa6769c),
    (_0x3a8ebb["materialId"] = _0x40bdf9),
    (_0x3a8ebb["productionRole"] = "board"),
    (_0x3a8ebb["groupName"] = _0x2eb940),
    (_0x3a8ebb["wardrobeId"] = _0x20502a));
  let _0x2d504c = (await _0x5e6e9c(_0x3a8ebb))["faces"]["map"]((_0x435786) => ({
      ..._0x435786,
      name: _0xa6769c,
      materialId: _0x40bdf9,
      productionRole: "board",
      groupName: _0x2eb940,
      wardrobeId: _0x20502a,
    })),
    _0x328b0f = _0x2d504c[0x0],
    _0x2b852f = { ..._0x49025e, entities: [..._0x49025e["entities"], ..._0x2d504c] };
  _0x38ce9d["fastenerType"] === "shelf-support" &&
    _0x38ce9d["autoFasteners"]?.["counts"]?.["every"]((_0x5756da) => _0x5756da === 0x1) &&
    _0x4615ec(_0x2b852f, _0x328b0f);
  let _0x19cb0c = _0x550ad4(_0x2b852f, _0x328b0f),
    _0x3332ed = {};
  for (let _0x36660c of _0x19cb0c) {
    if (_0x3332ed[_0x36660c["series"]]) continue;
    let _0x52a29a = (_0x43bf1e["catalog"]?.["items"] || [])["find"]((_0x2a78b7) =>
      _0x38ce9d["fastenerType"] === "shelf-support"
        ? _0x2a78b7["shelfSupportSeries"] === _0x36660c["series"] &&
          (_0x2a78b7["shelfSupportFace"] || "front") === (_0x38ce9d["supportFace"] || "front")
        : _0x2a78b7["boardFastenerSeries"] === _0x36660c["series"],
    );
    _0x52a29a &&
      (_0x3332ed[_0x36660c["series"]] = await _0x43bf1e["catalog"]["load"](_0x52a29a["id"]));
  }
  let _0x4fb2f2 = _0x19cb0c["filter"]((_0x2054e7) => _0x3332ed[_0x2054e7["series"]]),
    _0x3b20af = [];
  return (
    _0x4fb2f2["length"] === _0x19cb0c["length"] &&
      _0x19cb0c["length"] &&
      (_0x3b20af = _0x175f0d(_0x2b852f, _0x328b0f, _0x3332ed)["map"]((_0x181f34) => ({
        ..._0x181f34,
        groupName: _0x2eb940,
        wardrobeId: _0x20502a,
      }))),
    _0x43bf1e["doc"]["transact"]("添加" + _0xa6769c, (_0x597773) => {
      ft(_0x597773);
      for (let _0x5a81fa of Object["values"](_0x3332ed))
        _0x597773["definitions"][_0x5a81fa["id"]] ||
          (_0x597773["definitions"][_0x5a81fa["id"]] = _0x5a81fa);
      _0x597773["entities"]["push"](..._0x2d504c, ..._0x3b20af);
    }),
    { faces: _0x2d504c, kits: _0x3b20af }
  );
}
async function At(
  _0x254dbe,
  {
    pegEntityId: _0x593f49,
    centerWorld: _0x56dc10,
    normalWorld: _0x291c3a,
    expectedSize: _0x1a852a,
    thickness: _0x5830fc,
    name: _0x2b93a7,
    groupName: _0x5de451,
    wardrobeId: _0x4bc90e,
  },
) {
  let _0x3c28a6 = _0x254dbe["doc"]["state"],
    _0x1b3720 = new _0x5d1d59["Vector3"](..._0x56dc10),
    _0x17dd8a = new _0x5d1d59["Vector3"](..._0x291c3a)["normalize"](),
    _0x780b31 = _0x1b3720["clone"]()["addScaledVector"](_0x17dd8a, 0x2710)["toArray"](),
    _0x3f127b = _0x2873b3(_0x3c28a6, { cameraPosition: _0x780b31 }),
    _0x101da6 = null,
    _0x240658 = 0x1 / 0x0;
  for (let _0x465179 of _0x3f127b) {
    let _0x98d6c = new _0x5d1d59["Vector3"](..._0x465179["axes"]["n"]);
    if (_0x98d6c["dot"](_0x17dd8a) < 0.999) continue;
    let _0x4356f8 = Math["abs"](_0x1b3720["dot"](_0x98d6c) - _0x465179["plane"]);
    if (_0x4356f8 > 0x2d) continue;
    let _0x560974 = new _0x5d1d59["Vector3"](..._0x465179["axes"]["u"]),
      _0x24c918 = new _0x5d1d59["Vector3"](..._0x465179["axes"]["v"]),
      _0x13bedc = _0x465179["inner"],
      _0x57e4e1 = _0x13bedc[0x1] - _0x13bedc[0x0],
      _0x4ea1e4 = _0x13bedc[0x3] - _0x13bedc[0x2],
      _0x307f5a = (_0x13bedc[0x0] + _0x13bedc[0x1]) / 0x2,
      _0x5249cc = (_0x13bedc[0x2] + _0x13bedc[0x3]) / 0x2,
      _0x841b66 = Math["abs"](_0x1b3720["dot"](_0x560974) - _0x307f5a),
      _0x54d3ff = Math["abs"](_0x1b3720["dot"](_0x24c918) - _0x5249cc);
    if (_0x841b66 > 0x19 || _0x54d3ff > 0x19) continue;
    let _0x5ba8ad = Math["min"](
      Math["abs"](_0x57e4e1 - _0x1a852a[0x0]) + Math["abs"](_0x4ea1e4 - _0x1a852a[0x1]),
      Math["abs"](_0x57e4e1 - _0x1a852a[0x1]) + Math["abs"](_0x4ea1e4 - _0x1a852a[0x0]),
    );
    if (_0x5ba8ad > 0x50) continue;
    let _0x20fc9a = _0x4356f8 * 0x4 + _0x841b66 + _0x54d3ff + _0x5ba8ad;
    _0x20fc9a < _0x240658 && ((_0x240658 = _0x20fc9a), (_0x101da6 = _0x465179));
  }
  if (!_0x101da6) return [];
  let _0x272dc3 = _0x1098a9(_0x3c28a6, _0x254dbe["connectionRecipes"], _0x101da6, "inset"),
    _0x223e5b =
      _0x272dc3["fastenerType"] === "shelf-support"
        ? ["shelf-support", "board-fastener"]
        : [_0x272dc3["fastenerType"], "board-fastener", "shelf-support"],
    _0xa94c93 = null,
    _0x20d9e6 = null,
    _0x32b14f = null,
    _0x504a1f = [];
  for (let _0x28b2c4 of [...new Set(_0x223e5b)])
    try {
      let _0x29f3ae = {
          ..._0x272dc3,
          fastenerType: _0x28b2c4,
          thickness: Number["isFinite"](_0x5830fc) ? _0x5830fc : _0x272dc3["thickness"],
          autoFasteners: { version: 0x1, enabled: !0x0, counts: [0x1, 0x1, 0x1, 0x1] },
        },
        _0x38a070 = _0x26bdbe(_0x3c28a6, _0x101da6, _0x29f3ae);
      _0x38a070["id"] = _0x593f49;
      let _0x512dcc = {
        ..._0x3c28a6,
        entities: [
          ..._0x3c28a6["entities"]["filter"]((_0x1f4f6e) => _0x1f4f6e["id"] !== _0x593f49),
          _0x38a070,
        ],
      };
      _0x28b2c4 === "shelf-support" && _0x4615ec(_0x512dcc, _0x38a070);
      let _0x21159e = _0x550ad4(_0x512dcc, _0x38a070);
      if (_0x21159e["length"]) {
        ((_0xa94c93 = _0x29f3ae),
          (_0x20d9e6 = _0x512dcc),
          (_0x32b14f = _0x38a070),
          (_0x504a1f = _0x21159e));
        break;
      }
    } catch {}
  if (!_0x504a1f["length"] || !_0xa94c93) return [];
  let _0x141068 = {};
  for (let _0x8a23e7 of _0x504a1f) {
    if (_0x141068[_0x8a23e7["series"]]) continue;
    let _0x23bac1 = (_0x254dbe["catalog"]?.["items"] || [])["find"]((_0x1e0d3e) =>
      _0xa94c93["fastenerType"] === "shelf-support"
        ? _0x1e0d3e["shelfSupportSeries"] === _0x8a23e7["series"] &&
          (_0x1e0d3e["shelfSupportFace"] || "front") === (_0xa94c93["supportFace"] || "front")
        : _0x1e0d3e["boardFastenerSeries"] === _0x8a23e7["series"],
    );
    _0x23bac1 &&
      (_0x141068[_0x8a23e7["series"]] = await _0x254dbe["catalog"]["load"](_0x23bac1["id"]));
  }
  if (
    _0x504a1f["filter"]((_0x24ba97) => _0x141068[_0x24ba97["series"]])["length"] !==
    _0x504a1f["length"]
  )
    return [];
  let _0x182e6c = _0x175f0d(_0x20d9e6, _0x32b14f, _0x141068)["map"]((_0x382fb1) => {
    let { boardFastenerMount: _0x565c40, ..._0x4276cc } = _0x382fb1;
    return {
      ..._0x4276cc,
      pegboardFastenerMount: {
        pegboardId: _0x593f49,
        edge: _0x565c40?.["edge"],
        index: _0x565c40?.["index"],
        kind: _0x565c40?.["kind"] || _0xa94c93["fastenerType"],
      },
      groupName: _0x5de451,
      wardrobeId: _0x4bc90e,
    };
  });
  if (!_0x182e6c["length"]) return [];
  let _0x5e8acd = new _0x5d1d59["Vector3"](..._0x101da6["axes"]["n"])["normalize"](),
    _0x5dc39b = new _0x5d1d59["Vector3"](..._0x32b14f["position"])["dot"](_0x5e8acd),
    _0x4f713a = Number["isFinite"](_0x5830fc) ? _0x5830fc : _0xa94c93["thickness"] || 0xc;
  return (
    _0x254dbe["doc"]["transact"]("添加" + _0x2b93a7 + "连接件", (_0x2a7877) => {
      for (let _0x17e34c of Object["values"](_0x141068))
        _0x2a7877["definitions"][_0x17e34c["id"]] ||
          (_0x2a7877["definitions"][_0x17e34c["id"]] = _0x17e34c);
      let _0x4c3dec = _0x2a7877["entities"]["find"]((_0x27bffe) => _0x27bffe["id"] === _0x593f49);
      if (
        _0x4c3dec &&
        Array["isArray"](_0x4c3dec["position"]) &&
        Array["isArray"](_0x4c3dec["quaternion"])
      ) {
        let _0x4c7bae = new _0x5d1d59["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
            new _0x5d1d59["Quaternion"](..._0x4c3dec["quaternion"]),
          ),
          _0x52c3bf = new _0x5d1d59["Vector3"](..._0x4c3dec["position"])["dot"](_0x5e8acd),
          _0x198618 =
            (_0x4c7bae["dot"](_0x5e8acd) >= 0x0 ? _0x5dc39b : _0x5dc39b + _0x4f713a) - _0x52c3bf;
        Math["abs"](_0x198618) > 0.001 &&
          (_0x4c3dec["position"] = new _0x5d1d59["Vector3"](..._0x4c3dec["position"])
            ["addScaledVector"](_0x5e8acd, _0x198618)
            ["toArray"]()
            ["map"](K));
      }
      _0x2a7877["entities"]["push"](..._0x182e6c);
    }),
    _0x182e6c
  );
}
async function Dt(_0x2d739b, _0x26d4b2, { origin: _0x4f3a2d = null } = {}) {
  let _0xcfca98 = Ne(_0x26d4b2),
    {
      config: _0xc053e,
      seriesSize: _0xd31e62,
      floorLift: _0x4b7a16,
      leftPanelDeduct: _0x2a867f,
      rightPanelDeduct: _0x25f948,
      topPanelDeduct: _0x29c47d,
      frameWidth: _0x142d8e,
      frameHeight: _0x137f9a,
      totalHeight: _0xbf7bf8,
      bottomBeamZ0: _0x44af6d,
      topBeamZ1: _0x15f114,
      innerDepth: _0x3f6652,
      postsX: _0x5b6d1b,
      columns: _0x535e09,
    } = _0xcfca98,
    _0x3d3d10 = _0x2a867f,
    _0x2ced29 = _0x2a867f + _0x142d8e,
    _0x18e920 = $t(_0x2d739b["catalog"], _0xc053e["profileSeries"]);
  if (!_0x18e920)
    throw Error("未在组件库中找到\x20" + _0xc053e["profileSeries"] + "\x20方形铝型材");
  let _0xead8 = await _0x2d739b["catalog"]["load"](_0x18e920["id"]),
    _0x11a10d = null;
  if (
    _0x535e09["some"]((_0x5e6754) =>
      _0x5e6754["zones"]["some"](
        (_0x1bd68b) =>
          ["hang-long", "hang-short", "hang-double", "pants"]["includes"](
            _0x1bd68b["zone"]["type"],
          ) && _0x1bd68b["zone"]["rodType"] === "profile-rod",
      ),
    )
  ) {
    let _0x1c509a = $t(_0x2d739b["catalog"], "2020");
    _0x1c509a && (_0x11a10d = await _0x2d739b["catalog"]["load"](_0x1c509a["id"]));
  }
  let _0x4fa72b = _0x4f3a2d || jt(_0x2d739b["doc"]["state"], _0xc053e["width"], _0xc053e["depth"]),
    _0x177ad9 =
      "开放式衣柜\x20" +
      Math["round"](_0xc053e["width"]) +
      "×" +
      Math["round"](_0xc053e["depth"]) +
      "×" +
      Math["round"](_0xbf7bf8),
    _0x1dafdc = "wardrobe-" + crypto["randomUUID"]()["slice"](0x0, 0x8),
    _0x210854 = ([_0xb7b4e4, _0x232725, _0x23f717]) => [
      K(_0x4fa72b[0x0] + _0xb7b4e4),
      K(_0x4fa72b[0x1] + _0x232725),
      K(_0x4fa72b[0x2] + _0x23f717),
    ],
    _0x4c1ce0 = { [_0xead8["id"]]: _0xead8 };
  _0x11a10d && (_0x4c1ce0[_0x11a10d["id"]] = _0x11a10d);
  let _0x4f7c13 = [],
    _0x550bd2 = (_0x4678b4, _0x595e01, _0xba086b, _0x45440c = _0xead8) => {
      let _0x52bf13 = new _0x5d1d59["Vector3"](..._0x210854(_0x4678b4)),
        _0x43ceaf = new _0x5d1d59["Vector3"](..._0x210854(_0x595e01)),
        _0x3a5d5a = K(_0x52bf13["distanceTo"](_0x43ceaf));
      if (_0x3a5d5a < 0xa) return null;
      let _0xc21b32 = _0x43ceaf["clone"]()["sub"](_0x52bf13)["normalize"](),
        _0x4fa6e5 = new _0x5d1d59["Quaternion"]()["setFromUnitVectors"](
          new _0x5d1d59["Vector3"](0x0, 0x0, 0x1),
          _0xc21b32,
        ),
        _0x384b6a = _0x45440c["bounds"] || _0x45440c["meshData"]["bounds"],
        _0x52e09c = new _0x5d1d59["Vector3"](
          (_0x384b6a["min"][0x0] + _0x384b6a["max"][0x0]) / 0x2,
          (_0x384b6a["min"][0x1] + _0x384b6a["max"][0x1]) / 0x2,
          0x0,
        ),
        _0x5183a4 = _0x52bf13["clone"]()
          ["sub"](_0x52e09c["applyQuaternion"](_0x4fa6e5))
          ["toArray"](),
        _0x5735c7 = _0x320b37("component", {
          name: _0xba086b,
          componentId: _0x45440c["id"],
          position: _0x5183a4,
          quaternion: _0x4fa6e5["toArray"](),
          length: _0x3a5d5a,
          groupName: _0x177ad9,
          wardrobeId: _0x1dafdc,
        });
      return (_0x4f7c13["push"](_0x5735c7), _0x5735c7);
    },
    _0x49ce67 = [],
    _0x1dd468 = [],
    _0x4cd47e = Array["from"]({ length: _0x5b6d1b["length"] }, () => []),
    _0x44eb3 = (_0x1df20d, _0x2194e4, _0x8400ba) => {
      let _0x44bef2 = K(_0x2194e4),
        _0x3d7d31 = _0x4cd47e[_0x1df20d]["find"](
          (_0x3aa213) => Math["abs"](_0x3aa213["z"] - _0x44bef2) < _0xd31e62 - 0.5,
        );
      if (_0x3d7d31) return _0x3d7d31["entity"];
      let _0x1a4f31 = _0x5b6d1b[_0x1df20d] + _0xd31e62 / 0x2,
        _0x3ab3a2 = _0x550bd2(
          [_0x1a4f31, _0xd31e62, _0x44bef2],
          [_0x1a4f31, _0xc053e["depth"] - _0xd31e62, _0x44bef2],
          _0x8400ba,
        );
      return (
        _0x3ab3a2 && _0x4cd47e[_0x1df20d]["push"]({ z: _0x44bef2, entity: _0x3ab3a2 }),
        _0x3ab3a2
      );
    };
  for (let _0x3baed3 = 0x0; _0x3baed3 < _0x5b6d1b["length"]; _0x3baed3++) {
    let _0x46f9cb = _0x5b6d1b[_0x3baed3] + _0xd31e62 / 0x2,
      _0x19470b = _0x550bd2(
        [_0x46f9cb, _0xd31e62 / 0x2, _0x4b7a16],
        [_0x46f9cb, _0xd31e62 / 0x2, _0x15f114],
        "衣柜前立柱\x20" + (_0x3baed3 + 0x1),
      ),
      _0x3824af = _0x550bd2(
        [_0x46f9cb, _0xc053e["depth"] - _0xd31e62 / 0x2, _0x4b7a16],
        [_0x46f9cb, _0xc053e["depth"] - _0xd31e62 / 0x2, _0x15f114],
        "衣柜后立柱\x20" + (_0x3baed3 + 0x1),
      );
    (_0x49ce67["push"](_0x19470b),
      _0x1dd468["push"](_0x3824af),
      _0x44eb3(_0x3baed3, _0x44af6d + _0xd31e62 / 0x2, "衣柜底纵梁\x20" + (_0x3baed3 + 0x1)),
      _0x44eb3(_0x3baed3, _0x15f114 - _0xd31e62 / 0x2, "衣柜顶纵梁\x20" + (_0x3baed3 + 0x1)));
  }
  let _0x48b85a = [0x0, 0x0, 0x0, 0x1],
    _0x35c845 = new _0x5d1d59["Quaternion"]()
      ["setFromRotationMatrix"](
        new _0x5d1d59["Matrix4"]()["makeBasis"](
          new _0x5d1d59["Vector3"](0x1, 0x0, 0x0),
          new _0x5d1d59["Vector3"](0x0, 0x0, 0x1),
          new _0x5d1d59["Vector3"](0x0, -0x1, 0x0),
        ),
      )
      ["toArray"](),
    _0x13580f = new _0x5d1d59["Quaternion"]()
      ["setFromRotationMatrix"](
        new _0x5d1d59["Matrix4"]()["makeBasis"](
          new _0x5d1d59["Vector3"](0x0, 0x1, 0x0),
          new _0x5d1d59["Vector3"](0x0, 0x0, 0x1),
          new _0x5d1d59["Vector3"](0x1, 0x0, 0x0),
        ),
      )
      ["toArray"](),
    _0x4d5182 = _0xc053e["boardMaterialId"] || "marine-plywood",
    _0x5c1e88 = _0xc053e["boardThickness"],
    _0x5cdb39 = Ct(_0xc053e["pegboardStyleId"]),
    _0x19c18b = _0x5cdb39["thickness"] || 0xc,
    _0x240069 =
      _0x5cdb39["material"] === "wood" ? _0x4d5182 : _0x5cdb39["materialId"] || "aluminum-natural",
    _0x14eb51 = [],
    _0x38b84e = [],
    _0x2e0567 = [],
    _0xf89ec9 = [],
    _0x37056c = (
      _0x39016f,
      _0xfdc59,
      _0x3e8159,
      _0x25dd0d,
      _0x36a2b2,
      _0x3eb4ba,
      _0x41e5a3 = "inset",
    ) => {
      _0x36a2b2 < 0x28 ||
        _0x3eb4ba < 0x28 ||
        _0xf89ec9["push"]({
          mode: _0x41e5a3,
          centerWorld: _0x210854([
            _0xfdc59 + _0x36a2b2 / 0x2,
            _0x3e8159 + _0x3eb4ba / 0x2,
            _0x25dd0d,
          ]),
          normalWorld: [0x0, 0x0, 0x1],
          expectedSize: [_0x36a2b2, _0x3eb4ba],
          thicknessOverride: _0x5c1e88,
          name: _0x39016f,
          fallback: () =>
            Le({
              name: _0x39016f,
              width: _0x36a2b2,
              height: _0x3eb4ba,
              thickness: _0x5c1e88,
              position: _0x210854([
                _0xfdc59,
                _0x3e8159,
                _0x41e5a3 === "inset" ? _0x25dd0d - _0x5c1e88 : _0x25dd0d,
              ]),
              quaternion: _0x48b85a,
              materialId: _0x4d5182,
              groupName: _0x177ad9,
              wardrobeId: _0x1dafdc,
            }),
        });
    },
    _0x53f107 = (
      _0x184c7d,
      _0x5bd733,
      _0x282e69,
      _0x46f272,
      _0x52735a,
      _0x1792c0,
      _0xabbab0 = null,
    ) => {
      let _0x289e63 = We(_0x184c7d),
        _0x4da0aa = _0xc053e["depth"] / 0x2;
      if (
        _0x289e63["kind"] === "shaft" &&
        _0x289e63["mode"] === "sk" &&
        Number["isFinite"](_0xabbab0)
      ) {
        let _0x1ddfc6 = K(_0xabbab0 + _0xd31e62 / 0x2),
          _0x37ce28 = _0x44eb3(_0x5bd733, _0x1ddfc6, _0x1792c0 + "上方左纵梁"),
          _0x2a3231 = _0x44eb3(_0x5bd733 + 0x1, _0x1ddfc6, _0x1792c0 + "上方右纵梁");
        if (_0x37ce28 && _0x2a3231) {
          let _0x3dfc21 =
              _0x4cd47e[_0x5bd733]["find"](
                (_0x3b432a) => _0x3b432a["entity"]["id"] === _0x37ce28["id"],
              )?.["z"] ?? _0x1ddfc6,
            _0x26b629 =
              _0x4cd47e[_0x5bd733 + 0x1]["find"](
                (_0x2c9bbb) => _0x2c9bbb["entity"]["id"] === _0x2a3231["id"],
              )?.["z"] ?? _0x1ddfc6,
            _0x532946 = K(_0x3dfc21 - _0xd31e62 / 0x2),
            _0x4eee4f = K(_0x26b629 - _0xd31e62 / 0x2);
          _0x38b84e["push"]({
            colIdx: _0x5bd733,
            endColIdx: _0x5bd733 + 0x1,
            zRef: _0x532946,
            mode: "sk",
            leftRailId: _0x37ce28["id"],
            rightRailId: _0x2a3231["id"],
            leftPoint: _0x210854([_0x5b6d1b[_0x5bd733] + _0xd31e62 / 0x2, _0x4da0aa, _0x532946]),
            rightPoint: _0x210854([
              _0x5b6d1b[_0x5bd733 + 0x1] + _0xd31e62 / 0x2,
              _0x4da0aa,
              _0x4eee4f,
            ]),
            leftNormal: [0x0, 0x0, -0x1],
            rightNormal: [0x0, 0x0, -0x1],
            diameter: _0x289e63["diameter"],
          });
        }
      } else {
        if (_0x289e63["kind"] === "shaft") {
          let _0x3fe61d = _0x44eb3(_0x5bd733, _0x52735a, _0x1792c0 + "左挂杆支承梁"),
            _0x25aaf3 = _0x44eb3(_0x5bd733 + 0x1, _0x52735a, _0x1792c0 + "右挂杆支承梁");
          if (_0x3fe61d && _0x25aaf3) {
            let _0x3ad8dd =
                _0x4cd47e[_0x5bd733]["find"](
                  (_0x23bf7a) => _0x23bf7a["entity"]["id"] === _0x3fe61d["id"],
                )?.["z"] ?? _0x52735a,
              _0x7127db =
                _0x4cd47e[_0x5bd733 + 0x1]["find"](
                  (_0x6b2a6f) => _0x6b2a6f["entity"]["id"] === _0x25aaf3["id"],
                )?.["z"] ?? _0x52735a,
              _0x4c4f5c = Math["abs"](_0x3ad8dd - _0x7127db) < 0.5 ? _0x3ad8dd : _0x52735a;
            _0x38b84e["push"]({
              mode: "shf",
              leftRailId: _0x3fe61d["id"],
              rightRailId: _0x25aaf3["id"],
              leftPoint: _0x210854([_0x5b6d1b[_0x5bd733] + _0xd31e62, _0x4da0aa, _0x4c4f5c]),
              rightPoint: _0x210854([_0x5b6d1b[_0x5bd733 + 0x1], _0x4da0aa, _0x4c4f5c]),
              leftNormal: [0x1, 0x0, 0x0],
              rightNormal: [-0x1, 0x0, 0x0],
              diameter: _0x289e63["diameter"],
            });
          }
        } else {
          if (_0x289e63["kind"] === "oval") {
            let _0x1377cc = _0x46f272 - _0x282e69,
              _0x17c756 = Ht(_0x1377cc);
            _0x4c1ce0[_0x17c756["id"]] = _0x17c756;
            let _0x4a98e6 = new _0x5d1d59["Quaternion"]()["setFromUnitVectors"](
              new _0x5d1d59["Vector3"](0x0, 0x0, 0x1),
              new _0x5d1d59["Vector3"](0x1, 0x0, 0x0),
            );
            _0x4f7c13["push"](
              _0x320b37("component", {
                name: _0x1792c0 + "椭圆挂衣杆",
                componentId: _0x17c756["id"],
                position: _0x210854([_0x282e69, _0x4da0aa, _0x52735a]),
                quaternion: _0x4a98e6["toArray"](),
                groupName: _0x177ad9,
                wardrobeId: _0x1dafdc,
              }),
            );
          } else
            _0x289e63["kind"] === "profile" &&
              _0x11a10d &&
              _0x550bd2(
                [_0x282e69, _0x4da0aa, _0x52735a],
                [_0x46f272, _0x4da0aa, _0x52735a],
                _0x1792c0 + "型材挂衣杆",
                _0x11a10d,
              );
        }
      }
    };
  for (let _0x3e15bf of _0x535e09) {
    let _0x3cdd16 = _0x3e15bf["colIndex"];
    (_0x550bd2(
      [_0x3e15bf["x0"], _0xd31e62 / 0x2, _0x44af6d + _0xd31e62 / 0x2],
      [_0x3e15bf["x1"], _0xd31e62 / 0x2, _0x44af6d + _0xd31e62 / 0x2],
      "第" + (_0x3cdd16 + 0x1) + "列底前横梁",
    ),
      _0x550bd2(
        [_0x3e15bf["x0"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x44af6d + _0xd31e62 / 0x2],
        [_0x3e15bf["x1"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x44af6d + _0xd31e62 / 0x2],
        "第" + (_0x3cdd16 + 0x1) + "列底后横梁",
      ),
      _0x550bd2(
        [_0x3e15bf["x0"], _0xd31e62 / 0x2, _0x15f114 - _0xd31e62 / 0x2],
        [_0x3e15bf["x1"], _0xd31e62 / 0x2, _0x15f114 - _0xd31e62 / 0x2],
        "第" + (_0x3cdd16 + 0x1) + "列顶前横梁",
      ),
      _0x550bd2(
        [_0x3e15bf["x0"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x15f114 - _0xd31e62 / 0x2],
        [_0x3e15bf["x1"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x15f114 - _0xd31e62 / 0x2],
        "第" + (_0x3cdd16 + 0x1) + "列顶后横梁",
      ),
      _0xc053e["bottomBoard"] &&
        _0x37056c(
          "第" + (_0x3cdd16 + 0x1) + "列底板",
          _0x3e15bf["x0"],
          _0xd31e62,
          _0x44af6d + _0xd31e62,
          _0x3e15bf["width"],
          _0x3f6652,
          "inset",
        ));
    for (let _0x421943 of _0x3e15bf["zones"]) {
      let _0x4c3024 = _0x421943["zone"];
      if (_0x421943["hasBottomDivider"]) {
        let _0x5ef212 = _0x421943["z0"] - _0xd31e62 / 0x2;
        (_0x550bd2(
          [_0x421943["x0"], _0xd31e62 / 0x2, _0x5ef212],
          [_0x421943["x1"], _0xd31e62 / 0x2, _0x5ef212],
          "第" + (_0x3cdd16 + 0x1) + "列隔层前梁",
        ),
          _0x550bd2(
            [_0x421943["x0"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x5ef212],
            [_0x421943["x1"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x5ef212],
            "第" + (_0x3cdd16 + 0x1) + "列隔层后梁",
          ),
          _0x44eb3(_0x3cdd16, _0x5ef212, "第" + (_0x3cdd16 + 0x1) + "列隔层左纵梁"),
          _0x44eb3(_0x3cdd16 + 0x1, _0x5ef212, "第" + (_0x3cdd16 + 0x1) + "列隔层右纵梁"),
          _0xc053e["shelfBoards"] &&
            _0x37056c(
              "第" + (_0x3cdd16 + 0x1) + "列隔层板",
              _0x421943["x0"],
              _0xd31e62,
              _0x421943["z0"],
              _0x421943["width"],
              _0x3f6652,
              "inset",
            ));
      }
      if (_0x4c3024["type"] === "hang-long" || _0x4c3024["type"] === "hang-short") {
        let _0x21f3dd = we(
          _0x421943["z1"] - _0x4c3024["rodTopOffsetMm"],
          _0x421943["z0"] + 0x78,
          _0x421943["z1"] - Math["max"](0x28, _0xd31e62 + 0xa),
        );
        _0x53f107(
          _0x4c3024["rodType"],
          _0x3cdd16,
          _0x421943["x0"],
          _0x421943["x1"],
          _0x21f3dd,
          _0x4c3024["label"],
          _0x421943["z1"],
        );
      } else {
        if (_0x4c3024["type"] === "hang-double") {
          let _0x1d3d6f = we(
              _0x421943["z1"] - _0x4c3024["rodTopOffsetMm"],
              _0x421943["z0"] + 0x12c,
              _0x421943["z1"] - Math["max"](0x28, _0xd31e62 + 0xa),
            ),
            _0x4b41ae = we(
              _0x421943["z0"] + _0x421943["height"] / 0x2 - _0x4c3024["rodTopOffsetMm"],
              _0x421943["z0"] + 0x78,
              _0x1d3d6f - 0xfa,
            );
          (_0x53f107(
            _0x4c3024["rodType"],
            _0x3cdd16,
            _0x421943["x0"],
            _0x421943["x1"],
            _0x1d3d6f,
            _0x4c3024["label"] + "(上)",
            _0x421943["z1"],
          ),
            _0x53f107(
              _0x4c3024["rodType"],
              _0x3cdd16,
              _0x421943["x0"],
              _0x421943["x1"],
              _0x4b41ae,
              _0x4c3024["label"] + "(下)",
              null,
            ));
        } else {
          if (_0x4c3024["type"] === "pants") {
            let _0x46ef94 = we(_0x4c3024["pantsRodCount"] || 0x3, 0x2, 0x6),
              _0x16a090 = we(
                _0x421943["z1"] - Math["min"](0x5a, _0x4c3024["rodTopOffsetMm"]),
                _0x421943["z0"] + 0x96,
                _0x421943["z1"] - Math["max"](0x28, _0xd31e62 + 0xa),
              ),
              _0x17866f = _0x44eb3(_0x3cdd16, _0x16a090, _0x4c3024["label"] + "左支承梁"),
              _0x27f65c = _0x44eb3(_0x3cdd16 + 0x1, _0x16a090, _0x4c3024["label"] + "右支承梁"),
              _0x46624d = We(_0x4c3024["rodType"]),
              _0x83d4a = (_0x3f6652 - 0x50) / Math["max"](0x1, _0x46ef94 - 0x1);
            for (let _0x5447b4 = 0x0; _0x5447b4 < _0x46ef94; _0x5447b4++) {
              let _0x19641d = _0xd31e62 + 0x28 + _0x5447b4 * _0x83d4a;
              if (_0x46624d["kind"] === "shaft" && _0x17866f && _0x27f65c)
                _0x38b84e["push"]({
                  leftRailId: _0x17866f["id"],
                  rightRailId: _0x27f65c["id"],
                  leftPoint: _0x210854([_0x5b6d1b[_0x3cdd16] + _0xd31e62, _0x19641d, _0x16a090]),
                  rightPoint: _0x210854([_0x5b6d1b[_0x3cdd16 + 0x1], _0x19641d, _0x16a090]),
                  diameter: _0x46624d["diameter"],
                });
              else {
                if (_0x46624d["kind"] === "oval") {
                  let _0x2cdc53 = Ht(_0x421943["width"]);
                  _0x4c1ce0[_0x2cdc53["id"]] = _0x2cdc53;
                  let _0x377453 = new _0x5d1d59["Quaternion"]()["setFromUnitVectors"](
                    new _0x5d1d59["Vector3"](0x0, 0x0, 0x1),
                    new _0x5d1d59["Vector3"](0x1, 0x0, 0x0),
                  );
                  _0x4f7c13["push"](
                    _0x320b37("component", {
                      name: _0x4c3024["label"] + "裤杆\x20" + (_0x5447b4 + 0x1),
                      componentId: _0x2cdc53["id"],
                      position: _0x210854([_0x421943["x0"], _0x19641d, _0x16a090]),
                      quaternion: _0x377453["toArray"](),
                      groupName: _0x177ad9,
                      wardrobeId: _0x1dafdc,
                    }),
                  );
                } else
                  _0x11a10d &&
                    _0x550bd2(
                      [_0x421943["x0"], _0x19641d, _0x16a090],
                      [_0x421943["x1"], _0x19641d, _0x16a090],
                      _0x4c3024["label"] + "裤杆\x20" + (_0x5447b4 + 0x1),
                      _0x11a10d,
                    );
              }
            }
          } else {
            if (_0x4c3024["type"] === "shelves") {
              let _0x3c66bc = we(_0x4c3024["shelfCount"] || 0x2, 0x1, 0x6),
                _0x473d36 = _0x421943["height"] / (_0x3c66bc + 0x1);
              for (let _0x1d5bb1 = 0x1; _0x1d5bb1 <= _0x3c66bc; _0x1d5bb1++) {
                let _0x3824a7 = K(_0x421943["z0"] + _0x473d36 * _0x1d5bb1),
                  _0x509802 = _0x4cd47e[_0x3cdd16]["find"](
                    (_0x44eda9) => Math["abs"](_0x44eda9["z"] - _0x3824a7) < _0xd31e62 - 0.5,
                  ),
                  _0x59924e = _0x4cd47e[_0x3cdd16 + 0x1]["find"](
                    (_0x341207) => Math["abs"](_0x341207["z"] - _0x3824a7) < _0xd31e62 - 0.5,
                  ),
                  _0x40b953 =
                    _0x509802 && !_0x59924e
                      ? _0x509802["z"]
                      : _0x59924e && !_0x509802
                        ? _0x59924e["z"]
                        : _0x509802 &&
                            _0x59924e &&
                            Math["abs"](_0x509802["z"] - _0x59924e["z"]) < 0.5
                          ? _0x509802["z"]
                          : null;
                (_0x40b953 !== null &&
                  _0x40b953 > _0x421943["z0"] + _0xd31e62 &&
                  _0x40b953 < _0x421943["z1"] - _0xd31e62 &&
                  (_0x3824a7 = K(_0x40b953)),
                  _0x550bd2(
                    [_0x421943["x0"], _0xd31e62 / 0x2, _0x3824a7],
                    [_0x421943["x1"], _0xd31e62 / 0x2, _0x3824a7],
                    "第" + (_0x3cdd16 + 0x1) + "列层板前梁\x20" + _0x1d5bb1,
                  ),
                  _0x550bd2(
                    [_0x421943["x0"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x3824a7],
                    [_0x421943["x1"], _0xc053e["depth"] - _0xd31e62 / 0x2, _0x3824a7],
                    "第" + (_0x3cdd16 + 0x1) + "列层板后梁\x20" + _0x1d5bb1,
                  ),
                  _0x44eb3(
                    _0x3cdd16,
                    _0x3824a7,
                    "第" + (_0x3cdd16 + 0x1) + "列层板左纵梁\x20" + _0x1d5bb1,
                  ),
                  _0x44eb3(
                    _0x3cdd16 + 0x1,
                    _0x3824a7,
                    "第" + (_0x3cdd16 + 0x1) + "列层板右纵梁\x20" + _0x1d5bb1,
                  ),
                  _0xc053e["shelfBoards"] &&
                    _0x37056c(
                      "第" + (_0x3cdd16 + 0x1) + "列层板\x20" + _0x1d5bb1,
                      _0x421943["x0"],
                      _0xd31e62,
                      _0x3824a7 + _0xd31e62 / 0x2,
                      _0x421943["width"],
                      _0x3f6652,
                      "inset",
                    ));
              }
            } else {
              if (_0x4c3024["type"] === "drawer") {
                let _0x28d183 = we(_0x4c3024["drawerCount"] || 0x2, 0x1, 0x4),
                  _0x540b26 = _0x421943["z0"] + 0x4,
                  _0x14da81 = Math["max"](0x78, _0x421943["z1"] - _0x540b26 - 0x4),
                  _0x5acf9f = Math["floor"](_0x14da81 / _0x28d183),
                  _0xed5612 = Math["max"](0x6e, _0x5acf9f - 0x4);
                for (let _0x378399 = 0x0; _0x378399 < _0x28d183; _0x378399++) {
                  let _0x3705ef = K(_0x540b26 + _0x378399 * _0x5acf9f),
                    _0x2feab8 = K(
                      _0x4c3024["drawerKind"] === "aluminum-acrylic"
                        ? Math["max"](_0x3705ef + 0xa, _0x421943["z0"] + _0xd31e62 / 0x2 + 0x2)
                        : Math["max"](
                            _0x3705ef + _0xed5612 / 0x2,
                            _0x421943["z0"] + _0xd31e62 / 0x2 + 0x2,
                          ),
                    ),
                    _0x11e0fc = _0x44eb3(
                      _0x3cdd16,
                      _0x2feab8,
                      "第" + (_0x3cdd16 + 0x1) + "列抽屉" + (_0x378399 + 0x1) + "左滑轨梁",
                    ),
                    _0x52c693 = _0x44eb3(
                      _0x3cdd16 + 0x1,
                      _0x2feab8,
                      "第" + (_0x3cdd16 + 0x1) + "列抽屉" + (_0x378399 + 0x1) + "右滑轨梁",
                    );
                  _0x11e0fc &&
                    _0x52c693 &&
                    _0x2e0567["push"]({
                      leftRailId: _0x11e0fc["id"],
                      rightRailId: _0x52c693["id"],
                      openingWidth: _0x421943["width"],
                      openingHeight: _0xed5612,
                      drawerKind: _0x4c3024["drawerKind"] || "wood",
                      position: _0x210854([_0x421943["x0"], _0xd31e62, _0x3705ef]),
                      label: "第" + (_0x3cdd16 + 0x1) + "列抽屉\x20" + (_0x378399 + 0x1),
                    });
                }
              }
            }
          }
        }
      }
      if (_0x4c3024["backPegboard"] && _0xc053e["backMode"] !== "pegboard") {
        let _0x2262d3 = K(_0x421943["width"] - 0x4),
          _0x13d33e = K(_0x421943["height"] - 0x4);
        _0x2262d3 >= 0x64 &&
          _0x13d33e >= 0x64 &&
          _0x14eb51["push"]({
            name: "第" + (_0x3cdd16 + 0x1) + "列「" + _0x4c3024["label"] + "」洞洞板",
            width: _0x2262d3,
            height: _0x13d33e,
            position: _0x210854([
              _0x421943["x0"] + 0x2,
              _0xc053e["depth"] - _0xd31e62 / 0x2 + _0x19c18b / 0x2,
              _0x421943["z0"] + 0x2,
            ]),
            quaternion: _0x35c845,
            centerWorld: _0x210854([
              _0x421943["x0"] + _0x421943["width"] / 0x2,
              _0xc053e["depth"] - _0xd31e62,
              _0x421943["z0"] + _0x421943["height"] / 0x2,
            ]),
            normalWorld: [0x0, -0x1, 0x0],
            expectedSize: [_0x421943["width"], _0x421943["height"]],
            thickness: _0x19c18b,
          });
      }
    }
  }
  if (_0xc053e["topBoard"]) {
    if ((_0xc053e["boardMountMode"] === "inset" ? "inset" : "overlay") === "overlay")
      _0xf89ec9["push"]({
        mode: "overlay",
        centerWorld: _0x210854([_0x3d3d10 + _0x142d8e / 0x2, _0xc053e["depth"] / 0x2, _0x15f114]),
        normalWorld: [0x0, 0x0, 0x1],
        expectedSize: [_0x142d8e, _0xc053e["depth"]],
        thicknessOverride: _0x5c1e88,
        name: "衣柜顶板",
        fallback: () =>
          Le({
            name: "衣柜顶板",
            width: _0x142d8e,
            height: _0xc053e["depth"],
            thickness: _0x5c1e88,
            position: _0x210854([_0x3d3d10, 0x0, _0x15f114]),
            quaternion: _0x48b85a,
            materialId: _0x4d5182,
            groupName: _0x177ad9,
            wardrobeId: _0x1dafdc,
          }),
      });
    else {
      for (let _0x497b9d of _0x535e09)
        _0x37056c(
          "第" + (_0x497b9d["colIndex"] + 0x1) + "列顶板",
          _0x497b9d["x0"],
          _0xd31e62,
          _0x15f114,
          _0x497b9d["width"],
          _0x3f6652,
          "inset",
        );
    }
  }
  let _0x8c3eab = K(_0x15f114 - _0x44af6d),
    _0x16890c = (_0x1c8d8b, _0x5434e5, _0x53e7fa, _0x3fcd62) => {
      let _0x4b3036 = [...new Set(_0x4cd47e[_0x1c8d8b]["map"]((_0x2913cd) => _0x2913cd["z"]))][
          "sort"
        ]((_0x4c11fa, _0x4116b2) => _0x4c11fa - _0x4116b2),
        _0x511921 = _0x3fcd62 < 0x0 ? _0x3d3d10 : _0x2ced29;
      for (let _0x352966 = 0x0; _0x352966 < _0x4b3036["length"] - 0x1; _0x352966++) {
        let _0x5c7f38 = K(_0x4b3036[_0x352966] + _0xd31e62 / 0x2 + 0x2),
          _0x246648 = K(_0x4b3036[_0x352966 + 0x1] - _0xd31e62 / 0x2 - 0x2),
          _0x409aee = K(_0x246648 - _0x5c7f38);
        _0x409aee >= 0x64 &&
          _0x3f6652 - 0x4 >= 0x64 &&
          _0x14eb51["push"]({
            name:
              _0x4b3036["length"] > 0x2
                ? _0x5434e5 + "洞洞板\x20" + (_0x352966 + 0x1)
                : _0x5434e5 + "洞洞板",
            width: K(_0x3f6652 - 0x4),
            height: _0x409aee,
            position: _0x210854([_0x53e7fa, _0xd31e62 + 0x2, _0x5c7f38]),
            quaternion: _0x13580f,
            centerWorld: _0x210854([
              _0x511921,
              _0xc053e["depth"] / 0x2,
              _0x5c7f38 + _0x409aee / 0x2,
            ]),
            normalWorld: [_0x3fcd62, 0x0, 0x0],
            expectedSize: [_0x3f6652, _0x409aee],
            thickness: _0x19c18b,
          });
      }
    };
  if (
    (_0xc053e["leftSide"] === "panel"
      ? _0xf89ec9["push"]({
          mode: "overlay",
          centerWorld: _0x210854([_0x3d3d10, _0xc053e["depth"] / 0x2, _0x44af6d + _0x8c3eab / 0x2]),
          normalWorld: [-0x1, 0x0, 0x0],
          expectedSize: [_0xc053e["depth"], _0x8c3eab],
          thicknessOverride: _0x5c1e88,
          name: "衣柜左侧全封板",
          fallback: () =>
            Le({
              name: "衣柜左侧全封板",
              width: _0xc053e["depth"],
              height: _0x8c3eab,
              thickness: _0x5c1e88,
              position: _0x210854([0x0, 0x0, _0x44af6d]),
              quaternion: _0x13580f,
              materialId: _0x4d5182,
              groupName: _0x177ad9,
              wardrobeId: _0x1dafdc,
            }),
        })
      : _0xc053e["leftSide"] === "pegboard" &&
        _0x16890c(0x0, "衣柜左侧", _0x3d3d10 + _0xd31e62 / 0x2 - _0x19c18b / 0x2, -0x1),
    _0xc053e["rightSide"] === "panel"
      ? _0xf89ec9["push"]({
          mode: "overlay",
          centerWorld: _0x210854([_0x2ced29, _0xc053e["depth"] / 0x2, _0x44af6d + _0x8c3eab / 0x2]),
          normalWorld: [0x1, 0x0, 0x0],
          expectedSize: [_0xc053e["depth"], _0x8c3eab],
          thicknessOverride: _0x5c1e88,
          name: "衣柜右侧全封板",
          fallback: () =>
            Le({
              name: "衣柜右侧全封板",
              width: _0xc053e["depth"],
              height: _0x8c3eab,
              thickness: _0x5c1e88,
              position: _0x210854([_0x2ced29, 0x0, _0x44af6d]),
              quaternion: _0x13580f,
              materialId: _0x4d5182,
              groupName: _0x177ad9,
              wardrobeId: _0x1dafdc,
            }),
        })
      : _0xc053e["rightSide"] === "pegboard" &&
        _0x16890c(
          _0x5b6d1b["length"] - 0x1,
          "衣柜右侧",
          _0x2ced29 - _0xd31e62 / 0x2 - _0x19c18b / 0x2,
          0x1,
        ),
    _0xc053e["backMode"] === "panel")
  )
    _0xf89ec9["push"]({
      mode: "overlay",
      centerWorld: _0x210854([
        _0x3d3d10 + _0x142d8e / 0x2,
        _0xc053e["depth"],
        _0x44af6d + _0x8c3eab / 0x2,
      ]),
      normalWorld: [0x0, 0x1, 0x0],
      expectedSize: [_0x142d8e, _0x8c3eab],
      thicknessOverride: Math["min"](_0x5c1e88, 0xc),
      name: "衣柜背面全封板",
      fallback: () =>
        Le({
          name: "衣柜背面全封板",
          width: _0x142d8e,
          height: _0x8c3eab,
          thickness: Math["min"](_0x5c1e88, 0xc),
          position: _0x210854([
            _0x3d3d10,
            _0xc053e["depth"] + Math["min"](_0x5c1e88, 0xc),
            _0x44af6d,
          ]),
          quaternion: _0x35c845,
          materialId: _0x4d5182,
          groupName: _0x177ad9,
          wardrobeId: _0x1dafdc,
        }),
    });
  else {
    if (_0xc053e["backMode"] === "pegboard") {
      for (let _0x2713d5 of _0x535e09)
        for (let _0x422803 of _0x2713d5["zones"]) {
          let _0x7fc75a = K(_0x422803["width"] - 0x4),
            _0x38aa12 = K(_0x422803["height"] - 0x4);
          _0x7fc75a >= 0x64 &&
            _0x38aa12 >= 0x64 &&
            _0x14eb51["push"]({
              name:
                "第" +
                (_0x2713d5["colIndex"] + 0x1) +
                "列「" +
                _0x422803["zone"]["label"] +
                "」背洞洞板",
              width: _0x7fc75a,
              height: _0x38aa12,
              position: _0x210854([
                _0x422803["x0"] + 0x2,
                _0xc053e["depth"] - _0xd31e62 / 0x2 + _0x19c18b / 0x2,
                _0x422803["z0"] + 0x2,
              ]),
              quaternion: _0x35c845,
              centerWorld: _0x210854([
                _0x422803["x0"] + _0x422803["width"] / 0x2,
                _0xc053e["depth"] - _0xd31e62,
                _0x422803["z0"] + _0x422803["height"] / 0x2,
              ]),
              normalWorld: [0x0, -0x1, 0x0],
              expectedSize: [_0x422803["width"], _0x422803["height"]],
              thickness: _0x19c18b,
            });
        }
    }
  }
  let _0x5bd720 = 0x0,
    _0x24ffb2 = [];
  for (let _0x51b558 of _0x14eb51) {
    let _0x4aa20a = null;
    try {
      let _0x32aefa = await _0x56140e({
        ..._0x5cdb39,
        width: _0x51b558["width"],
        height: _0x51b558["height"],
        holeMode: "through",
      });
      ((_0x4c1ce0[_0x32aefa["id"]] = _0x32aefa),
        (_0x4aa20a = _0x320b37("component", {
          name: _0x51b558["name"],
          componentId: _0x32aefa["id"],
          position: _0x51b558["position"],
          quaternion: _0x51b558["quaternion"],
          materialId: _0x240069,
          groupName: _0x177ad9,
          wardrobeId: _0x1dafdc,
        })),
        _0x4f7c13["push"](_0x4aa20a),
        _0x5bd720++);
    } catch {
      let _0x732ce4 = {
        ..._0x5cdb39,
        pitchX: Math["max"](0x28, _0x5cdb39["pitchX"] * 1.5),
        pitchY: Math["max"](0x28, _0x5cdb39["pitchY"] * 1.5),
        width: _0x51b558["width"],
        height: _0x51b558["height"],
        holeMode: "through",
      };
      try {
        let _0x474f23 = await _0x56140e(_0x732ce4);
        ((_0x4c1ce0[_0x474f23["id"]] = _0x474f23),
          (_0x4aa20a = _0x320b37("component", {
            name: _0x51b558["name"],
            componentId: _0x474f23["id"],
            position: _0x51b558["position"],
            quaternion: _0x51b558["quaternion"],
            materialId: _0x240069,
            groupName: _0x177ad9,
            wardrobeId: _0x1dafdc,
          })),
          _0x4f7c13["push"](_0x4aa20a),
          _0x5bd720++);
      } catch {}
    }
    _0x4aa20a &&
      _0x51b558["centerWorld"] &&
      _0x51b558["normalWorld"] &&
      _0x24ffb2["push"]({ ..._0x51b558, pegEntityId: _0x4aa20a["id"] });
  }
  let _0x35fa52 = new Set(_0x4f7c13["map"]((_0x1f8c79) => _0x1f8c79["id"]));
  _0x2d739b["doc"]["transact"](
    "生成开放式衣柜\x20" +
      Math["round"](_0xc053e["width"]) +
      "×" +
      Math["round"](_0xc053e["depth"]) +
      "×" +
      Math["round"](_0xbf7bf8),
    (_0x598823) => {
      ft(_0x598823);
      for (let [_0x42a85c, _0x530d21] of Object["entries"](_0x4c1ce0))
        _0x598823["definitions"][_0x42a85c] || (_0x598823["definitions"][_0x42a85c] = _0x530d21);
      _0x598823["entities"]["push"](..._0x4f7c13);
    },
  );
  let _0x261a19 = 0x0,
    _0x31b6ed = 0x0;
  for (let _0xba055 of _0xf89ec9) {
    try {
      let _0x394902 = await Ft(_0x2d739b, {
        ..._0xba055,
        materialId: _0x4d5182,
        groupName: _0x177ad9,
        wardrobeId: _0x1dafdc,
      });
      if (_0x394902?.["faces"]?.["length"]) {
        for (let _0x25ca8d of _0x394902["faces"]) _0x35fa52["add"](_0x25ca8d["id"]);
        for (let _0x37a6f5 of _0x394902["kits"] || []) _0x35fa52["add"](_0x37a6f5["id"]);
        ((_0x261a19 += _0x394902["faces"]["length"]),
          (_0x31b6ed += (_0x394902["kits"] || [])["length"]));
        continue;
      }
    } catch {}
    let _0x5b03a1 = _0xba055["fallback"]?.();
    _0x5b03a1 &&
      (_0x2d739b["doc"]["transact"]("添加" + _0xba055["name"], (_0x1838ca) => {
        (ft(_0x1838ca), _0x1838ca["entities"]["push"](_0x5b03a1));
      }),
      _0x35fa52["add"](_0x5b03a1["id"]),
      (_0x261a19 += 0x1));
  }
  for (let _0x400e8b of _0x24ffb2)
    try {
      let _0x79ca10 = await At(_0x2d739b, {
        ..._0x400e8b,
        groupName: _0x177ad9,
        wardrobeId: _0x1dafdc,
      });
      for (let _0x54a4ce of _0x79ca10) _0x35fa52["add"](_0x54a4ce["id"]);
      _0x31b6ed += _0x79ca10["length"];
    } catch {}
  let _0x81936a = [],
    _0x54d9dd = _0x38b84e["filter"](
      (_0x2e6223) => _0x2e6223["mode"] === "sk" && Number["isInteger"](_0x2e6223["colIdx"]),
    )["sort"](
      (_0x103e13, _0x393619) =>
        _0x103e13["diameter"] - _0x393619["diameter"] ||
        Math["round"](_0x103e13["zRef"] * 0x2) - Math["round"](_0x393619["zRef"] * 0x2) ||
        _0x103e13["colIdx"] - _0x393619["colIdx"],
    );
  for (let _0x4d5634 of _0x54d9dd) {
    let _0x54922e = _0x81936a["at"](-0x1);
    _0x54922e &&
    _0x54922e["mode"] === "sk" &&
    _0x54922e["diameter"] === _0x4d5634["diameter"] &&
    Math["abs"](_0x54922e["zRef"] - _0x4d5634["zRef"]) <= 0x1 &&
    _0x54922e["endColIdx"] === _0x4d5634["colIdx"]
      ? ((_0x54922e["endColIdx"] = _0x4d5634["endColIdx"]),
        (_0x54922e["intermediateRails"] = _0x54922e["intermediateRails"] || []),
        _0x54922e["intermediateRails"]["push"]({
          railId: _0x4d5634["leftRailId"],
          point: _0x4d5634["leftPoint"],
          normal: _0x4d5634["leftNormal"] || [0x0, 0x0, -0x1],
        }),
        (_0x54922e["rightRailId"] = _0x4d5634["rightRailId"]),
        (_0x54922e["rightPoint"] = _0x4d5634["rightPoint"]))
      : _0x81936a["push"]({ ..._0x4d5634, intermediateRails: [] });
  }
  for (let _0x5ea218 of _0x38b84e)
    (_0x5ea218["mode"] === "sk" && Number["isInteger"](_0x5ea218["colIdx"])) ||
      _0x81936a["push"](_0x5ea218);
  let _0x57f2d0 = 0x0;
  for (let _0x56db4a of _0x81936a) {
    let _0x156555 = _0x56db4a["mode"] === "sk" ? [0x0, 0x44, -0x44, 0x50, -0x50] : [0x0];
    for (let _0x2da694 of _0x156555)
      try {
        let _0x3ab985 = [
            _0x56db4a["leftPoint"][0x0],
            _0x56db4a["leftPoint"][0x1] + _0x2da694,
            _0x56db4a["leftPoint"][0x2],
          ],
          _0x315a6e = [
            _0x56db4a["rightPoint"][0x0],
            _0x56db4a["rightPoint"][0x1] + _0x2da694,
            _0x56db4a["rightPoint"][0x2],
          ],
          _0x256734 = _0xc7594a(
            _0x2d739b["doc"]["state"],
            _0x2d739b["connectionRecipes"],
            _0x56db4a["leftRailId"],
            _0x3ab985,
            _0x56db4a["leftNormal"] || [0x1, 0x0, 0x0],
          ),
          _0x4146f3 = _0xc7594a(
            _0x2d739b["doc"]["state"],
            _0x2d739b["connectionRecipes"],
            _0x56db4a["rightRailId"],
            _0x315a6e,
            _0x56db4a["rightNormal"] || [-0x1, 0x0, 0x0],
          ),
          _0x50735e = (_0x56db4a["intermediateRails"] || [])
            ["map"]((_0x3a195d) =>
              _0xc7594a(
                _0x2d739b["doc"]["state"],
                _0x2d739b["connectionRecipes"],
                _0x3a195d["railId"],
                [
                  _0x3a195d["point"][0x0],
                  _0x3a195d["point"][0x1] + _0x2da694,
                  _0x3a195d["point"][0x2],
                ],
                _0x3a195d["normal"] || [0x0, 0x0, -0x1],
              ),
            )
            ["filter"](Boolean);
        if (_0x256734 && _0x4146f3) {
          let _0x32e619 = new Set(
            _0x2d739b["doc"]["state"]["entities"]["map"]((_0x1fe26b) => _0x1fe26b["id"]),
          );
          _0x22ff67(_0x2d739b["doc"], _0x2d739b["connectionRecipes"], _0x256734, _0x4146f3, {
            diameter: _0x56db4a["diameter"],
            mode: _0x56db4a["mode"] || "shf",
            count: 0x1,
            layout: "from-start",
            ...(_0x50735e["length"] ? { intermediateSlots: _0x50735e } : {}),
          });
          for (let _0x1c8bd1 of _0x2d739b["doc"]["state"]["entities"])
            _0x32e619["has"](_0x1c8bd1["id"]) || _0x35fa52["add"](_0x1c8bd1["id"]);
          _0x57f2d0++;
          break;
        }
      } catch {}
  }
  let _0x2606c7 = 0x0;
  for (let _0x300739 of _0x2e0567)
    try {
      let _0x258002 = Wt(_0x3f6652);
      if (_0x300739["drawerKind"] === "wood") {
        let _0x2834de = _0x502c95({
            kind: "wood",
            version: 0x4,
            openingWidth: _0x300739["openingWidth"],
            openingDepth: _0x3f6652,
            openingHeight: _0x300739["openingHeight"],
            slideLength: _0x258002,
            position: _0x300739["position"],
            quaternion: [0x0, 0x0, 0x0, 0x1],
            centeredSideRails: !0x0,
          }),
          _0x9237db = Object["values"](_0x2834de["definitions"])[0x0],
          _0x2b35ed = {
            ..._0x2834de["entities"][0x0],
            name: _0x300739["label"],
            groupName: _0x177ad9,
            wardrobeId: _0x1dafdc,
          };
        (_0x2d739b["doc"]["transact"]("安装" + _0x300739["label"], (_0x7a24b6) => {
          ((_0x7a24b6["definitions"][_0x9237db["id"]] = _0x9237db),
            _0x7a24b6["entities"]["push"](_0x2b35ed));
        }),
          _0x35fa52["add"](_0x2b35ed["id"]),
          _0x2606c7++);
      } else {
        let _0x18cc8f = _0x502c95({
            kind: "aluminum-acrylic",
            version: 0x4,
            openingWidth: _0x300739["openingWidth"],
            openingDepth: _0xc053e["depth"],
            openingHeight: _0x300739["openingHeight"],
            slideLength: _0x258002,
            mountProfileSize: _0xd31e62,
            railSetback: _0xd31e62,
            sideClearance: 0xd,
          }),
          _0x1609e5 = Object["values"](_0x18cc8f["definitions"])[0x0],
          _0x33f82f = _0x2a4b77(_0x1609e5),
          _0x26f10c = _0x2737ab(
            _0x2d739b["doc"]["state"],
            _0x300739["leftRailId"],
            _0x300739["rightRailId"],
            {
              front: "start",
              datum: "front-face",
              slideLength: _0x258002,
              openingDepth: _0xc053e["depth"],
              openingHeight: _0x300739["openingHeight"],
              boxHeight: _0x4c3c09(_0x1609e5["drawerSpec"]),
              mountingStations: _0x33f82f,
              sideClearance: _0x1609e5["drawerSpec"]["sideClearance"] ?? 0xd,
              railSetback: _0x1609e5["drawerSpec"]["railSetback"],
            },
          ),
          _0x1f11b1 = _0x320b37("component", {
            name: _0x300739["label"],
            componentId: _0x1609e5["id"],
            position: _0x26f10c["position"],
            quaternion: _0x26f10c["quaternion"],
            mount: _0x26f10c["mount"],
            groupName: _0x177ad9,
            wardrobeId: _0x1dafdc,
          });
        (_0x2d739b["doc"]["transact"]("安装" + _0x300739["label"], (_0x3454d8) => {
          ((_0x3454d8["definitions"][_0x1609e5["id"]] = _0x1609e5),
            _0x3454d8["entities"]["push"](_0x1f11b1));
        }),
          _0x35fa52["add"](_0x1f11b1["id"]),
          _0x2606c7++);
      }
    } catch {}
  let _0x1c35fa = 0x0;
  if (_0xc053e["floorType"] !== "none") {
    let _0x14fc7e = Je(_0xc053e["floorType"])["sku"];
    if (
      (_0xc053e["floorType"] === "caster-brake" &&
        _0xc053e["profileSeries"] === "2020" &&
        (_0x14fc7e = "SKP-CASTER-1P5-M6"),
      _0x14fc7e && _0x27a488[_0x14fc7e])
    )
      try {
        let _0x35254a = await _0x1cde0d(_0x14fc7e),
          _0x3888de = new Set(
            [..._0x49ce67, ..._0x1dd468]["filter"](Boolean)["map"]((_0x299cf0) => _0x299cf0["id"]),
          ),
          _0x2f54dd = _0x19b214(
            _0x2d739b["doc"]["state"],
            _0x35254a,
            _0x2d739b["connectionRecipes"],
          )["filter"](
            (_0x4c059d) => _0x3888de["has"](_0x4c059d["hostEntityId"]) && _0x4c059d["end"] === 0x0,
          );
        for (let _0x4559a7 of _0x2f54dd)
          try {
            let _0x488d52 = new Set(
              _0x2d739b["doc"]["state"]["entities"]["map"]((_0x5b6d2f) => _0x5b6d2f["id"]),
            );
            _0x46ac19(
              _0x2d739b["doc"],
              _0x4559a7,
              _0x35254a,
              _0x2d739b["connectionRecipes"],
              null,
              null,
              { deductHeight: !0x1 },
            );
            for (let _0x4b7d63 of _0x2d739b["doc"]["state"]["entities"])
              _0x488d52["has"](_0x4b7d63["id"]) || _0x35fa52["add"](_0x4b7d63["id"]);
            _0x1c35fa++;
          } catch {}
      } catch {}
  }
  let _0x22bb56 = 0x0;
  if (
    _0xc053e["connectionType"] &&
    _0xc053e["connectionType"] !== "none" &&
    _0x2d739b["connectionInstaller"]
  ) {
    let _0x4f90e9 = _0x4f7c13["filter"](
      (_0x12d960) =>
        _0x12d960["type"] === "component" &&
        _0x4c1ce0[_0x12d960["componentId"]]?.["kind"] === "profile",
    )["map"]((_0x57efd5) => _0x57efd5["id"]);
    if (_0x4f90e9["length"] >= 0x2)
      try {
        let _0x5196d3 = _0xc053e["connectionType"],
          _0x3c39a0 = {};
        if (_0x5196d3 === "corner-bracket")
          _0x3c39a0 = { includeInner: _0xc053e["connectionCornerInner"] !== !0x1 };
        else {
          if (_0x5196d3 === "flat-plate")
            _0x3c39a0 = { shape: _0xc053e["connectionFlatShape"] || "auto" };
          else {
            if (_0x5196d3 === "counterbore-tap") {
              let _0x58ff20 = await _0x2d739b["connectionInstaller"]["hardwareOptions"](
                  _0x5196d3,
                  _0x4f90e9,
                ),
                _0x3b60ba = {};
              for (let _0x2b0519 of _0x58ff20?.["series"] || []) {
                let _0x290f38 = _0x2b0519["recommendedSku"] || _0x2b0519["screws"]?.[0x0]?.["sku"];
                _0x290f38 &&
                  (_0x3b60ba[_0x2b0519["key"]] = { screwSku: _0x290f38, tapDepthMm: 0x3c });
              }
              _0x3c39a0 = { method: "direct", series: _0x3b60ba };
            } else {
              if (_0x5196d3 === "mixed") {
                let _0x1249f4 = await _0x2d739b["connectionInstaller"]["hardwareOptions"](
                    _0x5196d3,
                    _0x4f90e9,
                  ),
                  _0x13b5d2 = {};
                for (let _0x5a909e of _0x1249f4?.["series"] || []) {
                  let _0x3c8106 = _0x5a909e["defaultSku"] || _0x5a909e["screws"]?.[0x0]?.["sku"];
                  _0x3c8106 &&
                    (_0x13b5d2[_0x5a909e["key"]] = { screwSku: _0x3c8106, tapDepthMm: 0x3c });
                }
                _0x3c39a0 = { series: _0x13b5d2 };
              }
            }
          }
        }
        let _0x1aeb49 = await _0x2d739b["connectionInstaller"]["planInstall"](
          _0x2d739b["doc"]["state"],
          _0x4f90e9,
          _0x5196d3,
          _0x3c39a0,
        );
        if (_0x1aeb49?.["installable"]?.["length"]) {
          let _0x3ce285 = new Set(
              _0x2d739b["doc"]["state"]["entities"]["map"]((_0x4dc0a1) => _0x4dc0a1["id"]),
            ),
            _0x5336ee = await _0x2d739b["connectionInstaller"]["apply"](_0x1aeb49);
          for (let _0x38094d of _0x2d739b["doc"]["state"]["entities"])
            _0x3ce285["has"](_0x38094d["id"]) || _0x35fa52["add"](_0x38094d["id"]);
          _0x22bb56 = _0x5336ee?.["installed"] || _0x1aeb49["installable"]["length"];
        }
      } catch {}
  }
  let _0x192892 = [..._0x35fa52];
  return (
    _0x2d739b["doc"]["select"](_0x192892),
    _0x2d739b["viewport"]?.["fit"]?.(),
    {
      entityIds: _0x192892,
      profiles: _0x4f7c13["filter"](
        (_0x23b044) =>
          _0x23b044["type"] === "component" &&
          _0x4c1ce0[_0x23b044["componentId"]]?.["kind"] === "profile",
      )["length"],
      boards: _0x261a19,
      boardFasteners: _0x31b6ed,
      pegboards: _0x5bd720,
      drawers: _0x2606c7,
      rods:
        _0x57f2d0 +
        _0x4f7c13["filter"](
          (_0x37d780) =>
            _0x4c1ce0[_0x37d780["componentId"]]?.["programmatic"] === "wardrobe-oval-rod",
        )["length"],
      floors: _0x1c35fa,
      connections: _0x22bb56,
      totalHeight: _0xbf7bf8,
    }
  );
}
var Ot = (_0x483b42) => Math["round"](Number(_0x483b42) / 0xa) * 0xa,
  ut = "wardrobe-system";
async function ro(_0x52f764) {
  let _0x28fc17 = _0x134a19(_0x52f764["doc"], ut),
    _0x3257ac = _0x28fc17?.["cfg"] ? ne(_0x28fc17["cfg"]) : tt("couple-3col"),
    _0x5b019b = _0x28fc17?.["activePresetId"] ?? "couple-3col",
    _0x51e5a3 = _0x28fc17?.["selCol"] ?? 0x0,
    _0x5cd641 = _0x28fc17?.["selZone"] ?? 0x1,
    _0xceb7f2 = _0x28fc17?.["activeTab"] ?? "zone",
    _0x398d26 = null,
    _0x1b1db0 = null,
    _0x287348 = () => {
      _0x5f073f(_0x52f764["doc"], ut, {
        cfg: _0x3257ac,
        activePresetId: _0x5b019b,
        selCol: _0x51e5a3,
        selZone: _0x5cd641,
        activeTab: _0xceb7f2,
      });
    },
    _0x4d8947 = _0x52f44a("div", {
      class: "yj-dialog-fill",
      style:
        "display:flex;flex-direction:column;gap:10px;width:100%;max-width:100%;box-sizing:border-box;font-family:var(--yj-font-sans,sans-serif);color:var(--yj-text,#0f172a);",
    }),
    _0x16d634 = _0x52f44a("div", {
      style:
        "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px\x2012px;border:1px\x20solid\x20var(--yj-border,#dbe3ee);border-radius:10px;background:var(--yj-bg-subtle,#f8fafc);box-sizing:border-box;",
    }),
    _0x4f04f8 = _0x52f44a("div", {
      style: "display:flex;flex-wrap:wrap;align-items:center;gap:5px;",
    });
  _0x4f04f8["append"](
    _0x52f44a("span", {
      style: "font-size:12px;font-weight:600;color:var(--yj-text-muted,#475569);margin-right:2px;",
      text: "布局预设",
    }),
  );
  let _0x281355 = new Map();
  for (let _0x27c689 of Qe) {
    let _0x4b0bc7 = _0x52f44a("button", {
      type: "button",
      title: _0x27c689["desc"],
      style:
        "padding:5px\x2010px;font-size:12px;border-radius:6px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);background:var(--yj-bg-surface,#fff);color:var(--yj-text,#1e293b);cursor:pointer;transition:all\x20.12s;white-space:nowrap;",
      text: _0x27c689["name"],
      onclick: () => {
        ((_0x5b019b = _0x27c689["id"]),
          (_0x3257ac = tt(_0x27c689["id"])),
          (_0x51e5a3 = 0x0),
          (_0x5cd641 = Math["min"](0x1, _0x3257ac["columns"][0x0]["zones"]["length"] - 0x1)),
          _0x5ef589());
      },
    });
    (_0x281355["set"](_0x27c689["id"], _0x4b0bc7), _0x4f04f8["append"](_0x4b0bc7));
  }
  let _0x2a0620 = _0x52f44a("button", {
    type: "button",
    title: "恢复为当前工程默认设置（无脚杯、无连接件）",
    style:
      "padding:5px\x209px;font-size:11px;border-radius:6px;border:1px\x20solid\x20transparent;background:transparent;color:var(--yj-text-muted,#64748b);cursor:pointer;",
    text: "重置默认",
    onclick: () => {
      (_0x6da28d(_0x52f764["doc"], ut),
        (_0x5b019b = "couple-3col"),
        (_0x3257ac = tt("couple-3col")),
        (_0x51e5a3 = 0x0),
        (_0x5cd641 = 0x1),
        (_0xceb7f2 = "zone"),
        _0x5ef589());
    },
  });
  _0x16d634["append"](_0x4f04f8, _0x2a0620);
  let _0x1c2927 = _0x52f44a("div", {
      style:
        "display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11.5px;font-variant-numeric:tabular-nums;color:var(--yj-text-muted,#475569);",
    }),
    _0x334417 = _0x52f44a("div", {
      style:
        "display:none;padding:7px\x2011px;border-radius:8px;background:#fefce8;border:1px\x20solid\x20#fde047;color:#854d0e;font-size:12px;line-height:1.45;",
    }),
    _0x47dbe2 = _0x52f44a("div", {
      class: "yj-fill-grid",
      style:
        "display:grid;grid-template-columns:minmax(0,1.12fr)\x20minmax(0,1fr);gap:14px;align-items:stretch;width:100%;box-sizing:border-box;",
    }),
    _0x4a999c = _0x52f44a("div", {
      class: "yj-fill-col",
      style: "display:flex;flex-direction:column;gap:8px;min-width:0;box-sizing:border-box;",
    }),
    _0x3c1c4d = _0x52f44a("div", {
      class: "yj-fill-stage",
      style:
        "position:relative;border:1px\x20solid\x20var(--yj-border,#cbd5e1);border-radius:10px;background:#ffffff;overflow:hidden;user-select:none;box-shadow:inset\x200\x201px\x202px\x20rgba(15,23,42,0.03);",
    }),
    _0x339f49 = document["createElement"]("canvas");
  ((_0x339f49["width"] = 0x208),
    (_0x339f49["height"] = 0x19a),
    (_0x339f49["style"]["cssText"] = "width:100%;height:400px;display:block;cursor:default;"),
    _0x3c1c4d["append"](_0x339f49));
  let _0x6b1671 = _0x52f44a("div", {
      style:
        "display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;",
    }),
    _0x2268f5 = _0x52f44a("div", { style: "display:flex;flex-wrap:wrap;gap:5px;" }),
    _0x262350 = (_0x4f8090, _0x260bc2, _0x30ed03 = "") =>
      _0x52f44a("button", {
        type: "button",
        text: _0x4f8090,
        title: _0x30ed03,
        onclick: _0x260bc2,
        style:
          "padding:5px\x209px;font-size:12px;border-radius:6px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);background:var(--yj-bg-surface,#fff);color:var(--yj-text,#1e293b);cursor:pointer;white-space:nowrap;",
      }),
    _0x475374 = _0x262350(
      "+\x20列",
      () => {
        _0x3257ac["columns"]["length"] >= 0x6 ||
          (_0x3257ac["columns"]["push"]({
            width: 0x1f4,
            zones: [
              {
                type: "hang-short",
                height: 0x3b6,
                label: "短衣挂区",
                rodType: _0x3257ac["defaultRodType"],
              },
              { type: "shelves", height: 0x3b6, label: "叠放层板", shelfCount: 0x3 },
            ],
          }),
          (_0x3257ac = ne(_0x3257ac)),
          (_0x51e5a3 = _0x3257ac["columns"]["length"] - 0x1),
          (_0x5cd641 = 0x0),
          _0x5ef589());
      },
      "新增一列功能区",
    ),
    _0x5d1f53 = _0x262350("-\x20删列", () => {
      _0x3257ac["columns"]["length"] <= 0x1 ||
        (_0x3257ac["columns"]["splice"](_0x51e5a3, 0x1),
        (_0x3257ac = ne(_0x3257ac)),
        (_0x51e5a3 = Math["min"](_0x51e5a3, _0x3257ac["columns"]["length"] - 0x1)),
        (_0x5cd641 = Math["min"](
          _0x5cd641,
          _0x3257ac["columns"][_0x51e5a3]["zones"]["length"] - 0x1,
        )),
        _0x5ef589());
    }),
    _0xd28c86 = _0x262350("均分列宽", () => {
      let _0xa0d016 = Math["round"](
        _0x3257ac["columns"]["reduce"](
          (_0x1b19a1, _0xa5db42) => _0x1b19a1 + _0xa5db42["width"],
          0x0,
        ) / _0x3257ac["columns"]["length"],
      );
      for (let _0x467036 of _0x3257ac["columns"]) _0x467036["width"] = _0xa0d016;
      ((_0x3257ac = ne(_0x3257ac)), _0x5ef589());
    }),
    _0x8dee2d = _0x262350("↕\x20拆分区", () => {
      let _0x2444a5 = _0x3257ac["columns"][_0x51e5a3];
      if (!_0x2444a5 || _0x2444a5["zones"]["length"] >= 0x6) return;
      let _0xe3099d = _0x2444a5["zones"][_0x5cd641],
        _0x2079e7 = Math["max"](0xb4, Math["floor"](_0xe3099d["height"] / 0x2));
      ((_0xe3099d["height"] = _0x2079e7),
        _0x2444a5["zones"]["splice"](_0x5cd641 + 0x1, 0x0, {
          type: "shelves",
          height: _0x2079e7,
          label: "新增叠放区",
          shelfCount: 0x2,
          rodType: _0x3257ac["defaultRodType"],
          drawerCount: 0x2,
          drawerKind: "wood",
          backPegboard: !0x1,
        }),
        (_0x3257ac = ne(_0x3257ac)),
        (_0x5cd641 = Math["min"](
          _0x5cd641 + 0x1,
          _0x3257ac["columns"][_0x51e5a3]["zones"]["length"] - 0x1,
        )),
        _0x5ef589());
    }),
    _0x27f479 = _0x262350("合并区", () => {
      let _0x13e7e2 = _0x3257ac["columns"][_0x51e5a3];
      if (!_0x13e7e2 || _0x13e7e2["zones"]["length"] <= 0x1) return;
      let _0x906221 = _0x13e7e2["zones"]["splice"](_0x5cd641, 0x1)[0x0],
        _0xb1313a = Math["max"](0x0, _0x5cd641 - 0x1);
      ((_0x13e7e2["zones"][_0xb1313a]["height"] += _0x906221["height"]),
        (_0x3257ac = ne(_0x3257ac)),
        (_0x5cd641 = _0xb1313a),
        _0x5ef589());
    });
  (_0x2268f5["append"](_0x475374, _0x5d1f53, _0xd28c86, _0x8dee2d, _0x27f479),
    _0x6b1671["append"](_0x2268f5));
  let _0x1c0d0a = _0x52f44a("div", {
    style: "font-size:11.5px;color:var(--yj-text-muted,#64748b);line-height:1.45;",
    text: "单击区格切换右侧编辑\x20·\x20按住蓝色滑块直接拖拽调列宽与区高（10\x20mm\x20步进）",
  });
  _0x4a999c["append"](_0x3c1c4d, _0x6b1671, _0x1c0d0a);
  let _0x243a4b = _0x52f44a("div", {
      class: "yj-fill-col",
      style:
        "display:flex;flex-direction:column;gap:10px;min-width:0;max-height:468px;overflow-y:auto;overflow-x:hidden;padding-right:4px;box-sizing:border-box;",
    }),
    _0x20b329 = _0x52f44a("div", {
      style:
        "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:3px;border-radius:8px;background:var(--yj-bg-subtle,#f1f5f9);border:1px\x20solid\x20var(--yj-border,#dbe3ee);box-sizing:border-box;flex-shrink:0;",
    }),
    _0x15a5c1 = [
      ["frame", "整体与连接"],
      ["zone", "当前功能区"],
      ["panels", "板材与侧面"],
    ],
    _0x16ce34 = {};
  for (let [_0x5a1eeb, _0x10cf8c] of _0x15a5c1) {
    let _0x2f07d8 = _0x52f44a("button", {
      type: "button",
      text: _0x10cf8c,
      style:
        "padding:6px\x204px;font-size:12px;font-weight:600;border-radius:6px;border:none;cursor:pointer;transition:all\x20.15s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
      onclick: () => {
        ((_0xceb7f2 = _0x5a1eeb), _0x287348(), _0x2c23af());
      },
    });
    ((_0x16ce34[_0x5a1eeb] = _0x2f07d8), _0x20b329["append"](_0x2f07d8));
  }
  let _0x3297c5 = _0x52f44a("div", {
    style: "display:flex;flex-direction:column;gap:9px;min-width:0;box-sizing:border-box;",
  });
  (_0x243a4b["append"](_0x20b329, _0x3297c5),
    _0x47dbe2["append"](_0x4a999c, _0x243a4b),
    _0x4d8947["append"](_0x16d634, _0x1c2927, _0x334417, _0x47dbe2));
  let _0xf5fa69 = (_0x2d39b8, _0x4d32c9) => {
      let _0xa7a74f = _0x52f44a("div", {
        style:
          "display:flex;flex-direction:column;gap:8px;padding:10px\x2011px;border:1px\x20solid\x20var(--yj-border,#e2e8f0);border-radius:9px;background:var(--yj-bg-surface,#fff);box-sizing:border-box;min-width:0;",
      });
      return (
        _0xa7a74f["append"](
          _0x52f44a("div", {
            style:
              "font-size:12px;font-weight:600;color:var(--yj-text,#0f172a);letter-spacing:0.01em;",
            text: _0x2d39b8,
          }),
        ),
        _0xa7a74f["append"](...(Array["isArray"](_0x4d32c9) ? _0x4d32c9 : [_0x4d32c9])),
        _0xa7a74f
      );
    },
    _0x2b4316 = (_0x59a945, _0x45a764) =>
      _0x52f44a(
        "label",
        {
          style:
            "display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--yj-text-muted,#475569);min-width:0;box-sizing:border-box;",
        },
        _0x52f44a("span", {
          style: "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",
          text: _0x59a945,
        }),
        _0x45a764,
      ),
    _0x1f5382 = (_0xa82f3f, _0x5a9205, _0x2ac461, _0x29c63d, _0xe477c8) => {
      let _0x5a5b74 = _0x52f44a("input", {
        type: "number",
        value: String(_0xa82f3f),
        min: String(_0x5a9205),
        max: String(_0x2ac461),
        step: String(_0x29c63d),
        style:
          "width:100%;box-sizing:border-box;padding:5px\x208px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);border-radius:6px;font-size:12px;font-variant-numeric:tabular-nums;background:var(--yj-bg-subtle,#f8fafc);color:var(--yj-text,#0f172a);",
      });
      return (
        (_0x5a5b74["onchange"] = () => {
          let _0x59cd5c = Number(_0x5a5b74["value"]);
          Number["isFinite"](_0x59cd5c) && _0xe477c8(_0x59cd5c);
        }),
        _0x5a5b74
      );
    },
    _0xc3110c = (_0x241df1, _0x2f671a, _0xa566d2) => {
      let _0x1e40dc = _0x52f44a("select", {
        style:
          "width:100%;box-sizing:border-box;padding:5px\x208px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);border-radius:6px;font-size:12px;background:var(--yj-bg-subtle,#f8fafc);color:var(--yj-text,#0f172a);",
      });
      for (let _0x78cd6d of _0x241df1)
        _0x1e40dc["append"](
          _0x52f44a("option", { value: _0x78cd6d["id"], text: _0x78cd6d["label"] }),
        );
      return (
        (_0x1e40dc["value"] = _0x2f671a),
        (_0x1e40dc["onchange"] = () => _0xa566d2(_0x1e40dc["value"])),
        _0x1e40dc
      );
    },
    _0x96a7e5 = (_0x14fa07, _0x30e373, _0xf9d0ad) => {
      let _0x42389b = _0x52f44a("input", {
        type: "checkbox",
        style: "margin:0;accent-color:var(--yj-accent,#1d6ce0);",
      });
      return (
        (_0x42389b["checked"] = !!_0x14fa07),
        (_0x42389b["onchange"] = () => _0xf9d0ad(_0x42389b["checked"])),
        _0x52f44a(
          "label",
          {
            style:
              "display:flex;align-items:center;gap:6px;font-size:12px;color:var(--yj-text,#1e293b);cursor:pointer;line-height:1.35;",
          },
          _0x42389b,
          _0x52f44a("span", { text: _0x30e373 }),
        )
      );
    };
  function _0x2c23af() {
    for (let [_0x3d9fab, _0x1c4871] of Object["entries"](_0x16ce34)) {
      let _0x562388 = _0x3d9fab === _0xceb7f2;
      ((_0x1c4871["style"]["background"] = _0x562388
        ? "var(--yj-bg-surface,#ffffff)"
        : "transparent"),
        (_0x1c4871["style"]["color"] = _0x562388
          ? "var(--yj-accent,#1d6ce0)"
          : "var(--yj-text-muted,#475569)"),
        (_0x1c4871["style"]["boxShadow"] = _0x562388
          ? "0\x201px\x202px\x20rgba(15,23,42,0.08)"
          : "none"));
    }
    for (let [_0xe665b5, _0x399f06] of _0x281355["entries"]()) {
      let _0x5c5959 = _0xe665b5 === _0x5b019b;
      ((_0x399f06["style"]["borderColor"] = _0x5c5959
        ? "var(--yj-accent,#1d6ce0)"
        : "var(--yj-border,#cbd5e1)"),
        (_0x399f06["style"]["background"] = _0x5c5959
          ? "var(--yj-accent-soft,#eff6ff)"
          : "var(--yj-bg-surface,#fff)"),
        (_0x399f06["style"]["color"] = _0x5c5959
          ? "var(--yj-accent,#1d6ce0)"
          : "var(--yj-text,#1e293b)"),
        (_0x399f06["style"]["fontWeight"] = _0x5c5959 ? "600" : "400"));
    }
    _0x3297c5["replaceChildren"]();
    let _0x223630 = Ne(_0x3257ac);
    if (_0xceb7f2 === "frame") {
      let _0x31761b = _0x52f44a("div", {
        style: "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;",
      });
      (_0x31761b["append"](
        _0x2b4316(
          "总宽\x20mm",
          _0x1f5382(_0x3257ac["width"], 0x1f4, 0x1770, 0xa, (_0x852d52) => {
            ((_0x3257ac = ne({ ..._0x3257ac, width: _0x852d52 })), _0x5ef589());
          }),
        ),
        _0x2b4316(
          "总深\x20mm",
          _0x1f5382(_0x3257ac["depth"], 0x140, 0x3e8, 0xa, (_0x402113) => {
            ((_0x3257ac = ne({ ..._0x3257ac, depth: _0x402113 })), _0x5ef589());
          }),
        ),
        _0x2b4316(
          "总高\x20mm",
          _0x1f5382(_0x3257ac["height"], 0x3e8, 0xc80, 0xa, (_0x252a64) => {
            ((_0x3257ac = ne({ ..._0x3257ac, height: _0x252a64 })), _0x5ef589());
          }),
        ),
      ),
        _0x3297c5["append"](_0xf5fa69("外框总尺寸（长\x20×\x20深\x20×\x20高）", _0x31761b)));
      let _0x587594 = _0x52f44a("div", {
        style: "display:grid;grid-template-columns:minmax(0,1fr)\x20minmax(0,1fr);gap:8px;",
      });
      _0x587594["append"](
        _0x2b4316(
          "铝型材规格",
          _0xc3110c(Xe, _0x3257ac["profileSeries"], (_0x3af108) => {
            let _0x201b48 = et(_0x3257ac["profileSeries"]),
              _0x189fe4 =
                _0x3257ac["boardThickness"] === _0x201b48
                  ? et(_0x3af108)
                  : _0x3257ac["boardThickness"];
            ((_0x3257ac = ne({
              ..._0x3257ac,
              profileSeries: _0x3af108,
              boardThickness: _0x189fe4,
            })),
              _0x5ef589());
          }),
        ),
        _0x2b4316(
          "底部留空\x20/\x20扫地机\x20mm",
          _0x1f5382(_0x3257ac["kickHeight"], 0x0, 0x190, 0xa, (_0xa09be5) => {
            ((_0x3257ac = ne({ ..._0x3257ac, kickHeight: _0xa09be5 })), _0x5ef589());
          }),
        ),
      );
      let _0x4cf477 = _0x52f44a(
        "div",
        {
          style:
            "display:flex;gap:5px;flex-wrap:wrap;align-items:center;font-size:11px;color:var(--yj-text-muted,#64748b);",
        },
        _0x52f44a("span", { text: "快捷留空：" }),
      );
      for (let _0x5eadcc of [0x0, 0x50, 0x64, 0x8c]) {
        let _0x9b36c3 = _0x262350(_0x5eadcc + "mm", () => {
          ((_0x3257ac = ne({ ..._0x3257ac, kickHeight: _0x5eadcc })), _0x5ef589());
        });
        ((_0x9b36c3["style"]["padding"] = "3px\x207px"),
          (_0x9b36c3["style"]["fontSize"] = "11px"),
          _0x3257ac["kickHeight"] === _0x5eadcc &&
            ((_0x9b36c3["style"]["borderColor"] = "var(--yj-accent,#1d6ce0)"),
            (_0x9b36c3["style"]["color"] = "var(--yj-accent,#1d6ce0)"),
            (_0x9b36c3["style"]["background"] = "var(--yj-accent-soft,#eff6ff)")),
          _0x4cf477["append"](_0x9b36c3));
      }
      _0x3297c5["append"](_0xf5fa69("骨架型材与底部留空", [_0x587594, _0x4cf477]));
      let _0x501cdd = pt(_0x3257ac["connectionType"]),
        _0x1d80c7 = [
          _0x2b4316(
            "型材框架连接件（默认不装，可按需选配）",
            _0xc3110c(_e, _0x3257ac["connectionType"], (_0x367b68) => {
              ((_0x3257ac = ne({ ..._0x3257ac, connectionType: _0x367b68 })), _0x5ef589());
            }),
          ),
          _0x52f44a("div", {
            style: "font-size:11px;color:var(--yj-text-muted,#64748b);line-height:1.4;",
            text: _0x501cdd["desc"],
          }),
        ];
      (_0x3257ac["connectionType"] === "corner-bracket"
        ? _0x1d80c7["push"](
            _0x96a7e5(
              _0x3257ac["connectionCornerInner"],
              "角码内侧也同时安装（不勾则仅装外侧）",
              (_0x4be214) => {
                ((_0x3257ac["connectionCornerInner"] = _0x4be214), _0x5ef589());
              },
            ),
          )
        : _0x3257ac["connectionType"] === "flat-plate" &&
          _0x1d80c7["push"](
            _0x2b4316(
              "外置连接板形状",
              _0xc3110c(
                [
                  { id: "auto", label: "自动混用（L\x20/\x20T\x20/\x20十字）" },
                  { id: "L", label: "仅\x20L\x20形平板" },
                  { id: "T", label: "仅\x20T\x20形平板" },
                  { id: "+", label: "仅十字形平板" },
                ],
                _0x3257ac["connectionFlatShape"],
                (_0x200bf3) => {
                  ((_0x3257ac["connectionFlatShape"] = _0x200bf3), _0x5ef589());
                },
              ),
            ),
          ),
        _0x3297c5["append"](_0xf5fa69("型材连接件", _0x1d80c7)));
      let _0x196ae3 = [
        _0x2b4316(
          "底部脚杯\x20/\x20脚轮（默认直接落地）",
          _0xc3110c(Ge, _0x3257ac["floorType"], (_0x438826) => {
            ((_0x3257ac = ne({ ..._0x3257ac, floorType: _0x438826 })), _0x5ef589());
          }),
        ),
      ];
      (_0x3257ac["floorType"] !== "none" &&
        _0x196ae3["push"](
          _0x96a7e5(
            _0x3257ac["includeFloorInHeight"],
            "总高（" +
              _0x3257ac["height"] +
              "\x20mm）包含底脚高度（立柱扣减\x20" +
              _0x223630["floorLift"] +
              "\x20mm）",
            (_0x573d23) => {
              ((_0x3257ac = ne({ ..._0x3257ac, includeFloorInHeight: _0x573d23 })), _0x5ef589());
            },
          ),
        ),
        _0x196ae3["push"](
          _0x52f44a("div", {
            style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
            text:
              "立柱高\x20" +
              _0x223630["frameHeight"] +
              "\x20mm\x20·\x20成品总高\x20" +
              _0x223630["totalHeight"] +
              "\x20mm\x20·\x20底脚\x20" +
              _0x223630["stats"]["floorCount"] +
              "\x20个",
          }),
        ),
        _0x3297c5["append"](_0xf5fa69("底部支撑（脚杯\x20/\x20脚轮）", _0x196ae3)));
    } else {
      if (_0xceb7f2 === "zone") {
        let _0xfe763d = _0x3257ac["columns"][_0x51e5a3],
          _0x33a48a = _0xfe763d?.["zones"][_0x5cd641];
        if (!_0xfe763d || !_0x33a48a) return;
        let _0x32777e = _0x52f44a("div", {
          style: "display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;",
        });
        for (let _0x4941dd of Oe) {
          let _0x16526e = _0x33a48a["type"] === _0x4941dd["id"];
          _0x32777e["append"](
            _0x52f44a("button", {
              type: "button",
              text: _0x4941dd["short"],
              title: _0x4941dd["label"],
              style:
                "padding:6px\x204px;font-size:11.5px;border-radius:6px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1px\x20solid\x20" +
                (_0x16526e ? "var(--yj-accent,#1d6ce0)" : "var(--yj-border,#cbd5e1)") +
                ";background:" +
                (_0x16526e ? "var(--yj-accent-soft,#eff6ff)" : "var(--yj-bg-surface,#fff)") +
                ";color:" +
                (_0x16526e ? "var(--yj-accent,#1d6ce0)" : "var(--yj-text,#1e293b)") +
                ";font-weight:" +
                (_0x16526e ? "600" : "400") +
                ";",
              onclick: () => {
                let _0x281ca9 = _0x33a48a["type"] === "pegboard";
                ((_0x33a48a["type"] = _0x4941dd["id"]),
                  (_0x33a48a["label"] = _0x4941dd["label"]),
                  _0x4941dd["defaultRod"] && (_0x33a48a["rodType"] = _0x4941dd["defaultRod"]),
                  _0x4941dd["id"] === "pegboard"
                    ? (_0x33a48a["backPegboard"] = !0x0)
                    : _0x281ca9 && (_0x33a48a["backPegboard"] = !0x1),
                  (_0x3257ac = ne(_0x3257ac)),
                  _0x5ef589());
              },
            }),
          );
        }
        _0x3297c5["append"](
          _0xf5fa69(
            "第\x20" +
              (_0x51e5a3 + 0x1) +
              "\x20列\x20·\x20第\x20" +
              (_0x5cd641 + 0x1) +
              "\x20区（" +
              _0x33a48a["label"] +
              "）",
            _0x32777e,
          ),
        );
        let _0xbd6ccd = _0x52f44a("div", {
          style: "display:grid;grid-template-columns:minmax(0,1fr)\x20minmax(0,1fr);gap:8px;",
        });
        (_0xbd6ccd["append"](
          _0x2b4316(
            "当前列净宽\x20mm",
            _0x1f5382(_0xfe763d["width"], 0xdc, 0xbb8, 0xa, (_0x273c81) => {
              if (_0x3257ac["columns"]["length"] > 0x1) {
                let _0x6d6972 =
                    _0x51e5a3 < _0x3257ac["columns"]["length"] - 0x1
                      ? _0x51e5a3 + 0x1
                      : _0x51e5a3 - 0x1,
                  _0x2c1547 = _0x273c81 - _0xfe763d["width"],
                  _0x790309 = _0x3257ac["columns"][_0x6d6972]["width"] - _0x2c1547;
                _0x790309 >= 0xdc
                  ? ((_0xfe763d["width"] = _0x273c81),
                    (_0x3257ac["columns"][_0x6d6972]["width"] = _0x790309))
                  : (_0xfe763d["width"] = _0x273c81);
              } else _0xfe763d["width"] = _0x273c81;
              ((_0x3257ac = ne(_0x3257ac)), _0x5ef589());
            }),
          ),
          _0x2b4316(
            "当前区净高\x20mm",
            _0x1f5382(_0x33a48a["height"], 0xb4, 0xaf0, 0xa, (_0x5969cc) => {
              if (_0xfe763d["zones"]["length"] > 0x1) {
                let _0x15d214 =
                    _0x5cd641 < _0xfe763d["zones"]["length"] - 0x1
                      ? _0x5cd641 + 0x1
                      : _0x5cd641 - 0x1,
                  _0x348c34 = _0x5969cc - _0x33a48a["height"],
                  _0x461e96 = _0xfe763d["zones"][_0x15d214]["height"] - _0x348c34;
                _0x461e96 >= 0xb4
                  ? ((_0x33a48a["height"] = _0x5969cc),
                    (_0xfe763d["zones"][_0x15d214]["height"] = _0x461e96))
                  : (_0x33a48a["height"] = _0x5969cc);
              } else _0x33a48a["height"] = _0x5969cc;
              ((_0x3257ac = ne(_0x3257ac)), _0x5ef589());
            }),
          ),
        ),
          _0x3297c5["append"](_0xf5fa69("尺寸微调", _0xbd6ccd)));
        let _0x34dbe7 = [];
        if (["hang-long", "hang-short", "hang-double", "pants"]["includes"](_0x33a48a["type"]))
          (_0x34dbe7["push"](
            _0x2b4316(
              "挂衣杆选型（光轴\x20/\x20椭圆杆\x20/\x20型材杆）",
              _0xc3110c(qe, _0x33a48a["rodType"], (_0x177425) => {
                ((_0x33a48a["rodType"] = _0x177425), _0x5ef589());
              }),
            ),
          ),
            _0x34dbe7["push"](
              _0x52f44a("div", {
                style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
                text: We(_0x33a48a["rodType"])["desc"],
              }),
            ),
            _0x34dbe7["push"](
              _0x2b4316(
                "挂衣杆离顶距离\x20mm",
                _0x1f5382(_0x33a48a["rodTopOffsetMm"], 0x23, 0xc8, 0x5, (_0x414ac9) => {
                  ((_0x33a48a["rodTopOffsetMm"] = _0x414ac9), _0x5ef589());
                }),
              ),
            ),
            _0x33a48a["type"] === "pants" &&
              _0x34dbe7["push"](
                _0x2b4316(
                  "平行裤杆数量（根）",
                  _0x1f5382(_0x33a48a["pantsRodCount"], 0x2, 0x6, 0x1, (_0x67ad9d) => {
                    ((_0x33a48a["pantsRodCount"] = _0x67ad9d),
                      (_0x3257ac = ne(_0x3257ac)),
                      _0x5ef589());
                  }),
                ),
              ));
        else {
          if (_0x33a48a["type"] === "shelves") {
            _0x34dbe7["push"](
              _0x2b4316(
                "内部等分层板数量（块）",
                _0x1f5382(_0x33a48a["shelfCount"], 0x1, 0x6, 0x1, (_0x19fb72) => {
                  ((_0x33a48a["shelfCount"] = _0x19fb72), (_0x3257ac = ne(_0x3257ac)), _0x5ef589());
                }),
              ),
            );
            let _0x2a5227 = Math["round"](_0x33a48a["height"] / (_0x33a48a["shelfCount"] + 0x1));
            _0x34dbe7["push"](
              _0x52f44a("div", {
                style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
                text:
                  "每格净高约\x20" + _0x2a5227 + "\x20mm\x20·\x20原生内嵌齐平\x20+\x20自动配层板托",
              }),
            );
          } else {
            if (_0x33a48a["type"] === "drawer") {
              let _0x5b0044 = _0x52f44a("div", {
                style: "display:grid;grid-template-columns:minmax(0,1fr)\x20minmax(0,1fr);gap:8px;",
              });
              (_0x5b0044["append"](
                _0x2b4316(
                  "抽屉层数（1–4）",
                  _0x1f5382(_0x33a48a["drawerCount"], 0x1, 0x4, 0x1, (_0x3fe86a) => {
                    ((_0x33a48a["drawerCount"] = _0x3fe86a),
                      (_0x3257ac = ne(_0x3257ac)),
                      _0x5ef589());
                  }),
                ),
                _0x2b4316(
                  "抽屉款式",
                  _0xc3110c(
                    [
                      { id: "wood", label: "海洋板木抽屉" },
                      { id: "aluminum-acrylic", label: "铝框亚克力抽屉" },
                    ],
                    _0x33a48a["drawerKind"],
                    (_0x3b03d7) => {
                      ((_0x33a48a["drawerKind"] = _0x3b03d7), _0x5ef589());
                    },
                  ),
                ),
              ),
                _0x34dbe7["push"](_0x5b0044));
              let _0x2087b6 = Math["round"](_0x33a48a["height"] / _0x33a48a["drawerCount"]);
              _0x34dbe7["push"](
                _0x52f44a("div", {
                  style: "font-size:11px;color:var(--yj-text-muted,#64748b);",
                  text:
                    "单层开口约\x20" +
                    _0x2087b6 +
                    "\x20mm\x20·\x20自动添加左右滑轨梁并预留\x2013\x20mm\x20侧隙",
                }),
              );
            } else
              _0x33a48a["type"] === "pegboard" &&
                _0x34dbe7["push"](
                  _0x2b4316(
                    "洞洞板材质与孔型（木质\x20/\x20金属\x20/\x20亚克力）",
                    _0xc3110c(je, _0x3257ac["pegboardStyleId"], (_0x356268) => {
                      ((_0x3257ac["pegboardStyleId"] = _0x356268), _0x5ef589());
                    }),
                  ),
                );
          }
        }
        (_0x33a48a["type"] !== "pegboard" &&
          (_0x34dbe7["push"](
            _0x96a7e5(_0x33a48a["backPegboard"], "在本区背面加装洞洞板", (_0x2406e5) => {
              ((_0x33a48a["backPegboard"] = _0x2406e5), _0x5ef589());
            }),
          ),
          _0x33a48a["backPegboard"] &&
            _0x34dbe7["push"](
              _0x2b4316(
                "洞洞板材质与孔型",
                _0xc3110c(je, _0x3257ac["pegboardStyleId"], (_0xe0fbe0) => {
                  ((_0x3257ac["pegboardStyleId"] = _0xe0fbe0), _0x5ef589());
                }),
              ),
            )),
          _0x34dbe7["length"] && _0x3297c5["append"](_0xf5fa69("本区功能配置", _0x34dbe7)));
      } else {
        if (_0xceb7f2 === "panels") {
          let _0x56eecf = _0x52f44a("div", { style: "display:flex;flex-wrap:wrap;gap:12px;" });
          _0x56eecf["append"](
            _0x96a7e5(_0x3257ac["topBoard"], "生成顶板", (_0x38cfac) => {
              ((_0x3257ac["topBoard"] = _0x38cfac), _0x5ef589());
            }),
            _0x96a7e5(_0x3257ac["bottomBoard"], "生成底板", (_0x450b33) => {
              ((_0x3257ac["bottomBoard"] = _0x450b33), _0x5ef589());
            }),
            _0x96a7e5(_0x3257ac["shelfBoards"], "生成隔板/层板", (_0x200e19) => {
              ((_0x3257ac["shelfBoards"] = _0x200e19), _0x5ef589());
            }),
          );
          let _0x34695f = _0x52f44a("div", {
            style: "display:grid;grid-template-columns:minmax(0,1fr)\x20minmax(0,1fr);gap:8px;",
          });
          (_0x34695f["append"](
            _0x2b4316(
              "板材厚度\x20mm",
              _0x1f5382(_0x3257ac["boardThickness"], 0x5, 0x24, 0x1, (_0x14959d) => {
                ((_0x3257ac = ne({ ..._0x3257ac, boardThickness: _0x14959d })), _0x5ef589());
              }),
            ),
            _0x2b4316(
              "顶板固定方式",
              _0xc3110c(
                [
                  { id: "overlay", label: "平铺顶板（配\x20L\x20固定件）" },
                  { id: "inset", label: "内嵌顶板（配层板托）" },
                ],
                _0x3257ac["boardMountMode"],
                (_0x45dea6) => {
                  ((_0x3257ac["boardMountMode"] = _0x45dea6), _0x5ef589());
                },
              ),
            ),
          ),
            _0x3297c5["append"](
              _0xf5fa69("水平板材（海洋板原木纹默认）", [
                _0x56eecf,
                _0x34695f,
                _0x2b4316(
                  "默认板材材质",
                  _0xc3110c(Ue, _0x3257ac["boardMaterialId"], (_0x353233) => {
                    ((_0x3257ac["boardMaterialId"] = _0x353233), _0x5ef589());
                  }),
                ),
              ]),
            ));
          let _0x1493f6 = _0x52f44a("div", {
            style: "display:grid;grid-template-columns:minmax(0,1fr)\x20minmax(0,1fr);gap:8px;",
          });
          (_0x1493f6["append"](
            _0x2b4316(
              "左侧面围护",
              _0xc3110c(Ce, _0x3257ac["leftSide"], (_0x59cd0e) => {
                ((_0x3257ac["leftSide"] = _0x59cd0e), _0x5ef589());
              }),
            ),
            _0x2b4316(
              "右侧面围护",
              _0xc3110c(Ce, _0x3257ac["rightSide"], (_0x78d5b9) => {
                ((_0x3257ac["rightSide"] = _0x78d5b9), _0x5ef589());
              }),
            ),
          ),
            _0x3297c5["append"](
              _0xf5fa69("侧面与背面围护", [
                _0x1493f6,
                _0x2b4316(
                  "整柜背面围护",
                  _0xc3110c(ht, _0x3257ac["backMode"], (_0x359fa0) => {
                    if (((_0x3257ac["backMode"] = _0x359fa0), _0x359fa0 === "open")) {
                      for (let _0x5a5c06 of _0x3257ac["columns"])
                        for (let _0x581884 of _0x5a5c06["zones"])
                          ((_0x581884["backPegboard"] = !0x1),
                            _0x581884["type"] === "pegboard" &&
                              ((_0x581884["type"] = "open"), (_0x581884["label"] = "开放留空区")));
                    }
                    ((_0x3257ac = ne(_0x3257ac)), _0x5ef589());
                  }),
                ),
                _0x2b4316(
                  "洞洞板材质与孔型（木质\x20/\x20金属\x20/\x20亚克力）",
                  _0xc3110c(je, _0x3257ac["pegboardStyleId"], (_0x34ae9b) => {
                    ((_0x3257ac["pegboardStyleId"] = _0x34ae9b), _0x5ef589());
                  }),
                ),
              ]),
            ));
        }
      }
    }
  }
  function _0x399b3e() {
    let _0xdb5c6f = Ne(_0x3257ac),
      _0x5408f3 = _0xdb5c6f["stats"];
    _0x1c2927["replaceChildren"]();
    let _0x1640c3 = [
      _0x3257ac["width"] + "×" + _0x3257ac["depth"] + "×" + _0x5408f3["totalHeight"] + "\x20mm",
      _0x3257ac["profileSeries"] + "\x20型材\x20≈" + _0x5408f3["profileMeters"] + "\x20m",
      "板材\x20" + _0x5408f3["boardCount"],
      "挂杆\x20" + _0x5408f3["rodCount"],
      "抽屉\x20" + _0x5408f3["drawerTotal"],
      "洞洞板\x20" + _0x5408f3["pegboardCount"],
      "连接：" + pt(_0x3257ac["connectionType"])["short"],
      _0x5408f3["floorCount"] ? "底脚\x20" + _0x5408f3["floorCount"] : "无底脚",
    ];
    for (let _0x15ccf4 of _0x1640c3)
      _0x1c2927["append"](
        _0x52f44a("span", {
          style:
            "padding:3px\x208px;border-radius:6px;background:var(--yj-bg-subtle,#f1f5f9);border:1px\x20solid\x20var(--yj-border,#e2e8f0);font-size:11px;color:var(--yj-text-muted,#334155);",
          text: _0x15ccf4,
        }),
      );
    (_0xdb5c6f["warnings"]["length"]
      ? ((_0x334417["style"]["display"] = "block"),
        (_0x334417["textContent"] = "结构建议：" + _0xdb5c6f["warnings"]["join"]("；")))
      : (_0x334417["style"]["display"] = "none"),
      (_0x5d1f53["disabled"] = _0x3257ac["columns"]["length"] <= 0x1),
      (_0x475374["disabled"] = _0x3257ac["columns"]["length"] >= 0x6));
    let _0x5a55ad = _0x3257ac["columns"][_0x51e5a3];
    ((_0x8dee2d["disabled"] = !_0x5a55ad || _0x5a55ad["zones"]["length"] >= 0x6),
      (_0x27f479["disabled"] = !_0x5a55ad || _0x5a55ad["zones"]["length"] <= 0x1));
  }
  function _0x25a9cf() {
    let _0x31ce30 = _0x339f49["getContext"]("2d"),
      _0x1ecd4d = _0x339f49["width"],
      _0xfcbe93 = _0x339f49["height"];
    (_0x31ce30["clearRect"](0x0, 0x0, _0x1ecd4d, _0xfcbe93),
      (_0x31ce30["fillStyle"] = "#ffffff"),
      _0x31ce30["fillRect"](0x0, 0x0, _0x1ecd4d, _0xfcbe93),
      (_0x31ce30["fillStyle"] = "#e2e8f0"));
    for (let _0x44641b = 0x10; _0x44641b < _0x1ecd4d; _0x44641b += 0x14)
      for (let _0x2662b7 = 0x10; _0x2662b7 < _0xfcbe93; _0x2662b7 += 0x14)
        _0x31ce30["fillRect"](_0x44641b, _0x2662b7, 1.2, 1.2);
    let _0x38b449 = Ne(_0x3257ac),
      _0x119fc9 = 0x38,
      _0x506d8c = 0x32,
      _0x3f9158 = 0x2a,
      _0xa110c1 = 0x2c,
      _0x16abc1 = _0x1ecd4d - _0x119fc9 - _0x506d8c,
      _0x45fca1 = _0xfcbe93 - _0x3f9158 - _0xa110c1,
      _0x172765 = Math["min"](_0x16abc1 / _0x3257ac["width"], _0x45fca1 / _0x38b449["totalHeight"]),
      _0x1924ad = _0x3257ac["width"] * _0x172765,
      _0x10d147 = _0x38b449["totalHeight"] * _0x172765,
      _0x4587ad = _0x119fc9 + (_0x16abc1 - _0x1924ad) / 0x2,
      _0x1d0cad = _0x3f9158 + (_0x45fca1 - _0x10d147) / 0x2,
      _0x4b868b = (_0x336fbf) => _0x4587ad + _0x336fbf * _0x172765,
      _0x41e471 = (_0x2a4685) => _0x1d0cad + (_0x38b449["totalHeight"] - _0x2a4685) * _0x172765;
    ((_0x31ce30["strokeStyle"] = "#94a3b8"),
      (_0x31ce30["lineWidth"] = 0x1),
      _0x31ce30["beginPath"](),
      _0x31ce30["moveTo"](_0x4587ad - 0x16, _0x41e471(0x0)),
      _0x31ce30["lineTo"](_0x4587ad + _0x1924ad + 0x16, _0x41e471(0x0)),
      _0x31ce30["stroke"]());
    let _0x3c6da8 = (_0x2ad3b0, _0x3b8f66) => {
      if (_0x2ad3b0 === "open") return;
      let _0x28f39f = _0x3b8f66 ? _0x4587ad - 0x7 : _0x4587ad + _0x1924ad + 0x3,
        _0x902e51 = _0x41e471(_0x38b449["topBeamZ1"]),
        _0x3106c0 = (_0x38b449["topBeamZ1"] - _0x38b449["bottomBeamZ0"]) * _0x172765;
      ((_0x31ce30["fillStyle"] = _0x2ad3b0 === "pegboard" ? "#64748b" : "#b89364"),
        _0x31ce30["fillRect"](_0x28f39f, _0x902e51, 0x4, _0x3106c0),
        _0x31ce30["save"](),
        _0x31ce30["translate"](
          _0x3b8f66 ? _0x4587ad - 0xe : _0x4587ad + _0x1924ad + 0x12,
          _0x902e51 + _0x3106c0 / 0x2,
        ),
        _0x31ce30["rotate"](-Math["PI"] / 0x2),
        (_0x31ce30["fillStyle"] = "#475569"),
        (_0x31ce30["font"] = "500\x2010px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
        (_0x31ce30["textAlign"] = "center"),
        _0x31ce30["fillText"](_0x2ad3b0 === "pegboard" ? "侧洞洞板" : "侧封板", 0x0, 0x0),
        _0x31ce30["restore"]());
    };
    if (
      (_0x3c6da8(_0x3257ac["leftSide"], !0x0),
      _0x3c6da8(_0x3257ac["rightSide"], !0x1),
      _0x38b449["floorLift"] > 0x0)
    )
      for (let _0x1ea754 of _0x38b449["postsX"]) {
        let _0x197c7f = _0x4b868b(_0x1ea754 + _0x38b449["seriesSize"] / 0x2),
          _0x7b2db0 = _0x41e471(_0x38b449["floorLift"]),
          _0x2a588a = _0x41e471(0x0);
        ((_0x31ce30["strokeStyle"] = "#475569"),
          (_0x31ce30["lineWidth"] = 1.8),
          _0x31ce30["beginPath"](),
          _0x31ce30["moveTo"](_0x197c7f, _0x7b2db0),
          _0x31ce30["lineTo"](_0x197c7f, _0x2a588a - 0x4),
          _0x31ce30["stroke"](),
          (_0x31ce30["fillStyle"] = "#334155"),
          _0x3257ac["floorType"] === "caster-brake"
            ? (_0x31ce30["beginPath"](),
              _0x31ce30["arc"](_0x197c7f, _0x2a588a - 4.5, 4.5, 0x0, Math["PI"] * 0x2),
              _0x31ce30["fill"]())
            : _0x31ce30["fillRect"](_0x197c7f - 0x6, _0x2a588a - 0x4, 0xc, 0x4));
      }
    let _0x1a7ad7 = _0x4b868b(_0x38b449["frameX0"] || 0x0),
      _0x4c33ae = (_0x38b449["frameWidth"] || _0x3257ac["width"]) * _0x172765,
      _0x4a8742 = _0x41e471(_0x38b449["topBeamZ1"]),
      _0xa1884 = (_0x38b449["topBeamZ1"] - _0x38b449["floorLift"]) * _0x172765;
    ((_0x31ce30["fillStyle"] = "#cbd5e1"),
      _0x31ce30["fillRect"](_0x1a7ad7, _0x4a8742, _0x4c33ae, _0xa1884),
      (_0x31ce30["strokeStyle"] = "#334155"),
      (_0x31ce30["lineWidth"] = 1.4),
      _0x31ce30["strokeRect"](_0x1a7ad7 + 0.5, _0x4a8742 + 0.5, _0x4c33ae - 0x1, _0xa1884 - 0x1),
      _0x3257ac["kickHeight"] > 0x0 &&
        ((_0x31ce30["fillStyle"] = "#f8fafc"),
        _0x31ce30["fillRect"](
          _0x4b868b((_0x38b449["frameX0"] || 0x0) + _0x38b449["seriesSize"]),
          _0x41e471(_0x38b449["bottomBeamZ0"]),
          ((_0x38b449["frameWidth"] || _0x3257ac["width"]) - 0x2 * _0x38b449["seriesSize"]) *
            _0x172765,
          _0x3257ac["kickHeight"] * _0x172765,
        ),
        (_0x31ce30["fillStyle"] = "#64748b"),
        (_0x31ce30["font"] = "10px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
        (_0x31ce30["textAlign"] = "center"),
        _0x31ce30["fillText"](
          "留空\x20" + _0x3257ac["kickHeight"] + "\x20mm",
          _0x4b868b(
            (_0x38b449["frameX0"] || 0x0) + (_0x38b449["frameWidth"] || _0x3257ac["width"]) / 0x2,
          ),
          _0x41e471(_0x38b449["floorLift"] + _0x3257ac["kickHeight"] / 0x2) + 0x3,
        )));
    let _0x1ee2b5 = [],
      _0x4e45a9 = [],
      _0x5a486d = [];
    for (let _0x5f0605 of _0x38b449["columns"])
      for (let _0x5195ec of _0x5f0605["zones"]) {
        let _0x2dd086 = _0x4b868b(_0x5195ec["x0"]),
          _0x584ec7 = _0x41e471(_0x5195ec["z1"]),
          _0x25ce3e = _0x5195ec["width"] * _0x172765,
          _0x47d93f = _0x5195ec["height"] * _0x172765,
          _0x1f1392 =
            Oe["find"]((_0x2b7f80) => _0x2b7f80["id"] === _0x5195ec["zone"]["type"]) || Oe[0x7],
          _0x30a399 = _0x5f0605["colIndex"] === _0x51e5a3 && _0x5195ec["zoneIndex"] === _0x5cd641;
        if (
          ((_0x31ce30["fillStyle"] = _0x30a399 ? "#eff6ff" : _0x1f1392["color"]),
          _0x31ce30["fillRect"](_0x2dd086, _0x584ec7, _0x25ce3e, _0x47d93f),
          _0x5195ec["zone"]["type"] === "pegboard" ||
            _0x5195ec["zone"]["backPegboard"] ||
            _0x3257ac["backMode"] === "pegboard")
        ) {
          _0x31ce30["fillStyle"] = "rgba(71,85,105,0.26)";
          let _0x358780 = 0xa;
          for (
            let _0x280a44 = _0x2dd086 + 0x7;
            _0x280a44 < _0x2dd086 + _0x25ce3e - 0x5;
            _0x280a44 += _0x358780
          )
            for (
              let _0x3bc065 = _0x584ec7 + 0x7;
              _0x3bc065 < _0x584ec7 + _0x47d93f - 0x5;
              _0x3bc065 += _0x358780
            )
              (_0x31ce30["beginPath"](),
                _0x31ce30["arc"](_0x280a44, _0x3bc065, 1.15, 0x0, Math["PI"] * 0x2),
                _0x31ce30["fill"]());
        }
        if (
          _0x5195ec["zone"]["type"] === "hang-long" ||
          _0x5195ec["zone"]["type"] === "hang-short" ||
          _0x5195ec["zone"]["type"] === "hang-double"
        ) {
          let _0x121ce8 = (_0x2ab8ff) => {
            ((_0x31ce30["strokeStyle"] = "#334155"),
              (_0x31ce30["lineWidth"] = 2.4),
              _0x31ce30["beginPath"](),
              _0x31ce30["moveTo"](_0x2dd086 + 0x4, _0x2ab8ff),
              _0x31ce30["lineTo"](_0x2dd086 + _0x25ce3e - 0x4, _0x2ab8ff),
              _0x31ce30["stroke"](),
              (_0x31ce30["strokeStyle"] = "rgba(71,85,105,0.42)"),
              (_0x31ce30["lineWidth"] = 0x1));
            let _0x1ba6ea = Math["max"](0x2, Math["min"](0x5, Math["floor"](_0x25ce3e / 0x1c)));
            for (let _0x19b032 = 0x0; _0x19b032 < _0x1ba6ea; _0x19b032++) {
              let _0xcd233e = _0x2dd086 + (_0x25ce3e * (_0x19b032 + 0x1)) / (_0x1ba6ea + 0x1);
              (_0x31ce30["beginPath"](),
                _0x31ce30["moveTo"](_0xcd233e, _0x2ab8ff),
                _0x31ce30["lineTo"](_0xcd233e, _0x2ab8ff + 0x4),
                _0x31ce30["lineTo"](_0xcd233e - 0x7, _0x2ab8ff + 0xa),
                _0x31ce30["lineTo"](_0xcd233e + 0x7, _0x2ab8ff + 0xa),
                _0x31ce30["lineTo"](_0xcd233e, _0x2ab8ff + 0x4),
                _0x31ce30["stroke"]());
            }
          };
          (_0x121ce8(_0x584ec7 + Math["max"](0xa, _0x5195ec["zone"]["rodTopOffsetMm"] * _0x172765)),
            _0x5195ec["zone"]["type"] === "hang-double" &&
              _0x121ce8(
                _0x584ec7 +
                  _0x47d93f / 0x2 +
                  Math["max"](0xa, _0x5195ec["zone"]["rodTopOffsetMm"] * _0x172765),
              ));
        } else {
          if (_0x5195ec["zone"]["type"] === "shelves") {
            let _0xaaf530 = _0x5195ec["zone"]["shelfCount"] || 0x2;
            _0x31ce30["fillStyle"] = "#b89364";
            for (let _0x42329f = 0x1; _0x42329f <= _0xaaf530; _0x42329f++) {
              let _0x4766ab = _0x584ec7 + (_0x47d93f * _0x42329f) / (_0xaaf530 + 0x1);
              _0x31ce30["fillRect"](_0x2dd086 + 0x2, _0x4766ab - 1.5, _0x25ce3e - 0x4, 0x3);
            }
          } else {
            if (_0x5195ec["zone"]["type"] === "drawer") {
              let _0x38127d = _0x5195ec["zone"]["drawerCount"] || 0x2,
                _0x3c281a = (_0x47d93f - 0x6) / _0x38127d;
              for (let _0x2b8d12 = 0x0; _0x2b8d12 < _0x38127d; _0x2b8d12++) {
                let _0x2b7f12 = _0x584ec7 + 0x3 + _0x2b8d12 * _0x3c281a;
                ((_0x31ce30["fillStyle"] =
                  _0x5195ec["zone"]["drawerKind"] === "aluminum-acrylic"
                    ? "rgba(203,213,225,0.35)"
                    : "rgba(184,147,100,0.16)"),
                  (_0x31ce30["strokeStyle"] = "#94a3b8"),
                  (_0x31ce30["lineWidth"] = 0x1),
                  _0x31ce30["fillRect"](
                    _0x2dd086 + 0x4,
                    _0x2b7f12 + 0x2,
                    _0x25ce3e - 0x8,
                    _0x3c281a - 0x4,
                  ),
                  _0x31ce30["strokeRect"](
                    _0x2dd086 + 0x4,
                    _0x2b7f12 + 0x2,
                    _0x25ce3e - 0x8,
                    _0x3c281a - 0x4,
                  ),
                  (_0x31ce30["fillStyle"] = "#64748b"),
                  _0x31ce30["fillRect"](
                    _0x2dd086 + _0x25ce3e / 0x2 - 0xb,
                    _0x2b7f12 + _0x3c281a / 0x2 - 1.5,
                    0x16,
                    0x3,
                  ));
              }
            } else {
              if (_0x5195ec["zone"]["type"] === "pants") {
                let _0x306097 =
                  _0x584ec7 + Math["max"](0xc, _0x5195ec["zone"]["rodTopOffsetMm"] * _0x172765);
                ((_0x31ce30["strokeStyle"] = "#475569"),
                  (_0x31ce30["lineWidth"] = 0x2),
                  _0x31ce30["beginPath"](),
                  _0x31ce30["moveTo"](_0x2dd086 + 0x4, _0x306097),
                  _0x31ce30["lineTo"](_0x2dd086 + _0x25ce3e - 0x4, _0x306097),
                  _0x31ce30["stroke"](),
                  _0x31ce30["setLineDash"]([0x3, 0x3]),
                  _0x31ce30["beginPath"](),
                  _0x31ce30["moveTo"](_0x2dd086 + 0x6, _0x306097 + 0x5),
                  _0x31ce30["lineTo"](_0x2dd086 + _0x25ce3e - 0x6, _0x306097 + 0x5),
                  _0x31ce30["stroke"](),
                  _0x31ce30["setLineDash"]([]));
              }
            }
          }
        }
        ((_0x31ce30["strokeStyle"] = _0x30a399 ? "#1d6ce0" : "#94a3b8"),
          (_0x31ce30["lineWidth"] = _0x30a399 ? 0x2 : 0.9),
          _0x31ce30["strokeRect"](
            _0x2dd086 + 0.5,
            _0x584ec7 + 0.5,
            _0x25ce3e - 0x1,
            _0x47d93f - 0x1,
          ));
        let _0x5d9f49 = _0x584ec7 + _0x47d93f / 0x2;
        if (
          ((_0x31ce30["fillStyle"] = _0x30a399 ? "#1d6ce0" : "#1e293b"),
          (_0x31ce30["font"] = "600\x2011px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
          (_0x31ce30["textAlign"] = "center"),
          _0x31ce30["fillText"](
            _0x5195ec["zone"]["label"],
            _0x2dd086 + _0x25ce3e / 0x2,
            _0x5d9f49 - 0x2,
          ),
          (_0x31ce30["fillStyle"] = "#64748b"),
          (_0x31ce30["font"] = "10px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
          _0x31ce30["fillText"](
            Math["round"](_0x5195ec["width"]) + "\x20×\x20" + Math["round"](_0x5195ec["height"]),
            _0x2dd086 + _0x25ce3e / 0x2,
            _0x5d9f49 + 0xc,
          ),
          _0x1ee2b5["push"]({
            colIdx: _0x5f0605["colIndex"],
            zoneIdx: _0x5195ec["zoneIndex"],
            x: _0x2dd086,
            y: _0x584ec7,
            w: _0x25ce3e,
            h: _0x47d93f,
          }),
          _0x5195ec["hasBottomDivider"])
        ) {
          let _0x37c290 = _0x41e471(_0x5195ec["z0"] - _0x38b449["seriesSize"] / 0x2);
          ((_0x31ce30["fillStyle"] = "#1d6ce0"),
            _0x31ce30["beginPath"](),
            _0x31ce30["roundRect"](
              _0x2dd086 + _0x25ce3e / 0x2 - 0xe,
              _0x37c290 - 0x2,
              0x1c,
              0x4,
              0x2,
            ),
            _0x31ce30["fill"](),
            _0x5a486d["push"]({
              colIdx: _0x5f0605["colIndex"],
              zoneIdx: _0x5195ec["zoneIndex"],
              x0: _0x2dd086,
              x1: _0x2dd086 + _0x25ce3e,
              y: _0x37c290,
            }));
        }
      }
    for (let _0xf4b78a = 0x1; _0xf4b78a < _0x38b449["postsX"]["length"] - 0x1; _0xf4b78a++) {
      let _0x1e1d84 = _0x4b868b(_0x38b449["postsX"][_0xf4b78a] + _0x38b449["seriesSize"] / 0x2),
        _0x4ccf33 = _0x41e471(_0x38b449["topBeamZ1"] - _0x38b449["seriesSize"]),
        _0x314177 = _0x41e471(_0x38b449["bottomBeamZ0"] + _0x38b449["seriesSize"]);
      ((_0x31ce30["fillStyle"] = "#1d6ce0"),
        _0x31ce30["beginPath"](),
        _0x31ce30["roundRect"](
          _0x1e1d84 - 0x2,
          _0x4ccf33 + (_0x314177 - _0x4ccf33) / 0x2 - 0x10,
          0x4,
          0x20,
          0x2,
        ),
        _0x31ce30["fill"](),
        _0x4e45a9["push"]({ colIdx: _0xf4b78a - 0x1, x: _0x1e1d84, y0: _0x4ccf33, y1: _0x314177 }));
    }
    if (_0x3257ac["topBoard"]) {
      let _0x3e304a = Math["max"](3.5, (_0x38b449["topPanelDeduct"] || 0x0) * _0x172765);
      ((_0x31ce30["fillStyle"] = "#b89364"),
        _0x31ce30["fillRect"](
          _0x1a7ad7,
          _0x41e471(_0x38b449["topBeamZ1"]) - _0x3e304a,
          _0x4c33ae,
          _0x3e304a,
        ));
    }
    let _0x4dc4b8 = (_0x13d74e, _0x736530, _0x50101e, _0x5f0ea2, _0x5e24ab, _0x22fe0b = !0x1) => {
      ((_0x31ce30["strokeStyle"] = "#64748b"),
        (_0x31ce30["lineWidth"] = 0.9),
        _0x31ce30["beginPath"](),
        _0x31ce30["moveTo"](_0x13d74e, _0x736530),
        _0x31ce30["lineTo"](_0x50101e, _0x5f0ea2),
        _0x31ce30["stroke"]());
      for (let [_0x41bfea, _0x2da643] of [
        [_0x13d74e, _0x736530],
        [_0x50101e, _0x5f0ea2],
      ])
        (_0x31ce30["beginPath"](),
          _0x31ce30["moveTo"](_0x41bfea - 0x3, _0x2da643 + 0x3),
          _0x31ce30["lineTo"](_0x41bfea + 0x3, _0x2da643 - 0x3),
          _0x31ce30["stroke"]());
      (_0x31ce30["save"](),
        _0x31ce30["translate"]((_0x13d74e + _0x50101e) / 0x2, (_0x736530 + _0x5f0ea2) / 0x2),
        _0x22fe0b && _0x31ce30["rotate"](-Math["PI"] / 0x2),
        (_0x31ce30["fillStyle"] = "#334155"),
        (_0x31ce30["font"] = "600\x2010.5px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
        (_0x31ce30["textAlign"] = "center"),
        _0x31ce30["fillText"](_0x5e24ab, 0x0, -0x5),
        _0x31ce30["restore"]());
    };
    (_0x4dc4b8(
      _0x4587ad,
      _0x1d0cad - 0xe,
      _0x4587ad + _0x1924ad,
      _0x1d0cad - 0xe,
      _0x3257ac["width"] + "\x20mm\x20\x20(深\x20" + _0x3257ac["depth"] + "\x20mm)",
      !0x1,
    ),
      _0x4dc4b8(
        _0x4587ad - 0x1c,
        _0x41e471(_0x38b449["totalHeight"]),
        _0x4587ad - 0x1c,
        _0x41e471(0x0),
        _0x38b449["totalHeight"] + "\x20mm",
        !0x0,
      ));
    for (let _0x29f51f of _0x38b449["columns"])
      ((_0x31ce30["fillStyle"] = "#475569"),
        (_0x31ce30["font"] = "10px\x20\x22Microsoft\x20YaHei\x20UI\x22,sans-serif"),
        (_0x31ce30["textAlign"] = "center"),
        _0x31ce30["fillText"](
          "列" + (_0x29f51f["colIndex"] + 0x1) + "\x20·\x20" + Math["round"](_0x29f51f["width"]),
          _0x4b868b((_0x29f51f["x0"] + _0x29f51f["x1"]) / 0x2),
          _0x41e471(0x0) + 0x10,
        ));
    _0x1b1db0 = {
      scale: _0x172765,
      zoneRects: _0x1ee2b5,
      colHandles: _0x4e45a9,
      rowHandles: _0x5a486d,
    };
  }
  function _0xa8cc11(_0x602dc6) {
    let _0x1279a9 = _0x339f49["getBoundingClientRect"]();
    return {
      x: (_0x602dc6["clientX"] - _0x1279a9["left"]) * (_0x339f49["width"] / _0x1279a9["width"]),
      y: (_0x602dc6["clientY"] - _0x1279a9["top"]) * (_0x339f49["height"] / _0x1279a9["height"]),
    };
  }
  function _0x6ba4c4(_0x52313f) {
    if (!_0x1b1db0) return null;
    for (let _0x2af27b of _0x1b1db0["colHandles"])
      if (
        Math["abs"](_0x52313f["x"] - _0x2af27b["x"]) <= 0x8 &&
        _0x52313f["y"] >= _0x2af27b["y0"] &&
        _0x52313f["y"] <= _0x2af27b["y1"]
      )
        return { kind: "col", handle: _0x2af27b };
    for (let _0x11a86a of _0x1b1db0["rowHandles"])
      if (
        Math["abs"](_0x52313f["y"] - _0x11a86a["y"]) <= 0x8 &&
        _0x52313f["x"] >= _0x11a86a["x0"] &&
        _0x52313f["x"] <= _0x11a86a["x1"]
      )
        return { kind: "row", handle: _0x11a86a };
    for (let _0x7a9f86 of _0x1b1db0["zoneRects"])
      if (
        _0x52313f["x"] >= _0x7a9f86["x"] &&
        _0x52313f["x"] <= _0x7a9f86["x"] + _0x7a9f86["w"] &&
        _0x52313f["y"] >= _0x7a9f86["y"] &&
        _0x52313f["y"] <= _0x7a9f86["y"] + _0x7a9f86["h"]
      )
        return { kind: "zone", rect: _0x7a9f86 };
    return null;
  }
  (_0x339f49["addEventListener"]("pointerdown", (_0x234c5b) => {
    let _0x1eb9ef = _0xa8cc11(_0x234c5b),
      _0x20ac9a = _0x6ba4c4(_0x1eb9ef);
    if (_0x20ac9a) {
      if (_0x20ac9a["kind"] === "col") {
        let _0x201df8 = _0x20ac9a["handle"]["colIdx"];
        ((_0x398d26 = {
          kind: "col",
          colIdx: _0x201df8,
          startPx: _0x1eb9ef["x"],
          origA: _0x3257ac["columns"][_0x201df8]["width"],
          origB: _0x3257ac["columns"][_0x201df8 + 0x1]["width"],
        }),
          _0x339f49["setPointerCapture"](_0x234c5b["pointerId"]));
      } else {
        if (_0x20ac9a["kind"] === "row") {
          let { colIdx: _0x4c4d47, zoneIdx: _0x2347d9 } = _0x20ac9a["handle"],
            _0x2877a0 = _0x3257ac["columns"][_0x4c4d47]["zones"];
          ((_0x398d26 = {
            kind: "row",
            colIdx: _0x4c4d47,
            zoneIdx: _0x2347d9,
            startPx: _0x1eb9ef["y"],
            origA: _0x2877a0[_0x2347d9]["height"],
            origB: _0x2877a0[_0x2347d9 + 0x1]["height"],
          }),
            _0x339f49["setPointerCapture"](_0x234c5b["pointerId"]));
        } else
          _0x20ac9a["kind"] === "zone" &&
            ((_0x51e5a3 = _0x20ac9a["rect"]["colIdx"]),
            (_0x5cd641 = _0x20ac9a["rect"]["zoneIdx"]),
            (_0xceb7f2 = "zone"),
            _0x5ef589());
      }
    }
  }),
    _0x339f49["addEventListener"]("pointermove", (_0x16788e) => {
      let _0x5d906c = _0xa8cc11(_0x16788e);
      if (_0x398d26 && _0x1b1db0) {
        let _0x897bc2 = _0x1b1db0["scale"] || 0.2;
        if (_0x398d26["kind"] === "col") {
          let _0xe2935a = Ot((_0x5d906c["x"] - _0x398d26["startPx"]) / _0x897bc2),
            _0x424be1 = _0x398d26["origA"] + _0x398d26["origB"],
            _0x334cde = Math["max"](
              0xdc,
              Math["min"](_0x424be1 - 0xdc, _0x398d26["origA"] + _0xe2935a),
            );
          ((_0x3257ac["columns"][_0x398d26["colIdx"]]["width"] = _0x334cde),
            (_0x3257ac["columns"][_0x398d26["colIdx"] + 0x1]["width"] = _0x424be1 - _0x334cde),
            _0x25a9cf(),
            _0x399b3e());
        } else {
          if (_0x398d26["kind"] === "row") {
            let _0x5281d0 = Ot((_0x5d906c["y"] - _0x398d26["startPx"]) / _0x897bc2),
              _0x1b7886 = _0x3257ac["columns"][_0x398d26["colIdx"]]["zones"],
              _0x5023f9 = _0x398d26["origA"] + _0x398d26["origB"],
              _0x1859da = Math["max"](
                0xb4,
                Math["min"](_0x5023f9 - 0xb4, _0x398d26["origA"] + _0x5281d0),
              );
            ((_0x1b7886[_0x398d26["zoneIdx"]]["height"] = _0x1859da),
              (_0x1b7886[_0x398d26["zoneIdx"] + 0x1]["height"] = _0x5023f9 - _0x1859da),
              _0x25a9cf(),
              _0x399b3e());
          }
        }
        return;
      }
      let _0x522822 = _0x6ba4c4(_0x5d906c);
      _0x339f49["style"]["cursor"] =
        _0x522822?.["kind"] === "col"
          ? "col-resize"
          : _0x522822?.["kind"] === "row"
            ? "row-resize"
            : _0x522822?.["kind"] === "zone"
              ? "pointer"
              : "default";
    }),
    _0x339f49["addEventListener"]("pointerup", () => {
      _0x398d26 && ((_0x398d26 = null), (_0x3257ac = ne(_0x3257ac)), _0x5ef589());
    }));
  function _0x5ef589() {
    ((_0x51e5a3 = Math["min"](_0x51e5a3, _0x3257ac["columns"]["length"] - 0x1)),
      (_0x5cd641 = Math["min"](
        _0x5cd641,
        _0x3257ac["columns"][_0x51e5a3]["zones"]["length"] - 0x1,
      )),
      _0x287348(),
      _0x399b3e(),
      _0x2c23af(),
      _0x25a9cf());
  }
  _0x5ef589();
  let _0x1f9b3e = !0x1;
  return _0x52f764["ui"]["dialog"]("开放式衣柜规划系统", _0x4d8947, {
    width: 0x3c0,
    buttons: [
      { label: "取消", run: (_0x2c97e0) => _0x2c97e0["close"]() },
      {
        label: "生成\x203D\x20开放式衣柜",
        primary: !0x0,
        run: async (_0x5ed532) => {
          if (_0x1f9b3e) return;
          _0x1f9b3e = !0x0;
          let _0x46a937 = _0x5ed532["querySelector"](".dialog-buttons\x20.primary");
          _0x46a937 &&
            ((_0x46a937["disabled"] = !0x0),
            (_0x46a937["textContent"] = "正在生成衣柜与板材固定件…"));
          try {
            _0x287348();
            let _0x28dcd2 = await Dt(_0x52f764, _0x3257ac);
            (_0x52f764["ui"]["message"](
              "开放式衣柜已生成：" +
                _0x28dcd2["profiles"] +
                "\x20根铝型材、" +
                _0x28dcd2["boards"] +
                "\x20块板材（配\x20" +
                (_0x28dcd2["boardFasteners"] || 0x0) +
                "\x20套固定件）、" +
                _0x28dcd2["pegboards"] +
                "\x20块洞洞板、" +
                _0x28dcd2["rods"] +
                "\x20根挂衣杆、" +
                _0x28dcd2["drawers"] +
                "\x20个抽屉" +
                (_0x28dcd2["floors"] ? "、" + _0x28dcd2["floors"] + "\x20个底脚" : "") +
                (_0x28dcd2["connections"] ? "、" + _0x28dcd2["connections"] + "\x20处连接件" : ""),
            ),
              _0x5ed532["close"]());
          } catch (_0x20ad84) {
            _0x52f764["ui"]["message"](
              "开放式衣柜生成失败：" + (_0x20ad84?.["message"] || _0x20ad84),
              !0x0,
            );
          } finally {
            ((_0x1f9b3e = !0x1),
              _0x46a937 &&
                ((_0x46a937["disabled"] = !0x1),
                (_0x46a937["textContent"] = "生成\x203D\x20开放式衣柜")));
          }
        },
      },
    ],
  });
}
export { ro as openWardrobeDialog };
