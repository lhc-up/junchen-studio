// 模块：light-channel-dialog
// 职责：灯槽/穿线孔联动开槽对话框
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  LIGHT_CHANNEL_SPECS as lightChannelSpecs_LIGHT_CHANNEL_SPECS,
  LIGHT_COLOR_PRESETS as lightChannelSpecs_LIGHT_COLOR_PRESETS,
  resolveLightColorHex as lightChannelSpecs_resolveLightColorHex,
  describeBoardForLightChannel as lightChannelSpecs_describeBoardForLightChannel,
  normalizeLightChannelSlot as lightChannelSpecs_normalizeLightChannelSlot,
  computeLightChannelSlotRect as lightChannelSpecs_computeLightChannelSlotRect,
  buildLightChannelPlan as lightChannelSpecs_buildLightChannelPlan,
  applyLightChannelsToBoards as lightChannelSpecs_applyLightChannelsToBoards,
} from "../materials/light-channel-specs.js";
import {
  readProjectMemo as projectIdentity_readProjectMemo,
  writeProjectMemo as projectIdentity_writeProjectMemo,
} from "../core/project-identity.js";
import { m as appLogger_m } from "../core/app-logger.js";
import "../core/report-styles.js";
import "../core/dialog-utils.js";
import "../geometry/geometry-core.js";
import "../core/number-validation.js";
import { A as materialCatalog_A } from "../materials/material-catalog.js";
import "../geometry/model-transforms.js";
import "../materials/material-assets.js";
import "../core/internal-export-helper.js";
var fn1 = (arg1) => Math.round(arg1 * 2) / 2;
async function openLightChannelDialog_2(
  arg2,
  { selectionIds: arg3 = [...arg2.doc.selection] } = {},
) {
  let local1 = arg2.doc.state,
    local2 = arg3
      .map((arg4) => local1.entities.find((arg5) => arg5.id === arg4))
      .filter((arg6) => arg6 && !arg6.hidden && !arg6.locked),
    local3 = local2.filter(
      (arg7) => materialCatalog_A(arg7, local1) && arg7.type !== "component",
    ),
    local4 = local2.filter(
      (arg8) =>
        arg8.type === "component" &&
        local1.definitions[arg8.componentId]?.kind === "profile",
    );
  if (!local3.length)
    return (
      arg2.ui.message(
        "请先框选至少 1 块板材（可同时框选相邻或中间的铝型材，一键联动开灯槽+打穿线孔）",
        true,
      ),
      null
    );
  let local5 = local3
    .map((arg9) => {
      let local45 = lightChannelSpecs_describeBoardForLightChannel(
        arg9,
        local1,
      );
      if (!local45) return null;
      let local46 = local45.thickness < 10,
        local47 = local46
          ? [
              {
                id: "w-tl",
                kind: "corner-notch",
                corner: "tl",
                w: 15,
                h: 15,
              },
            ]
          : [];
      return {
        board: arg9,
        frame: local45,
        slotEnabled: !local46,
        slot: lightChannelSpecs_normalizeLightChannelSlot(local45),
        wireHoles: local47,
      };
    })
    .filter(Boolean);
  if (!local5.length)
    return (arg2.ui.message("所选板材尺寸或类型不支持开灯槽", true), null);
  let local6 = 0,
    local7 = projectIdentity_readProjectMemo(arg2.doc, "light-channel") || {},
    local8 = {
      presetId: local7.presetId || "10x10",
      housingColor: local7.housingColor || "black",
      colorTemp: local7.colorTemp || "4000K",
      colorHex: local7.colorHex || "#ff9d42",
      brightness: local7.brightness ?? 85,
      enabled: local7.enabled !== false,
      wireHoleDiameterMm: local7.wireHoleDiameterMm ?? 8,
    },
    local9 = [],
    local10 = [],
    fn2 = () => {
      let local48 = new Map(
          local9.map((arg10) => [
            arg10.profileId + ":" + arg10.face + ":" + Math.round(arg10.z / 10),
            arg10,
          ]),
        ),
        local49 = lightChannelSpecs_buildLightChannelPlan(
          local1,
          local5.filter((arg11) => arg11.slotEnabled),
          local4.map((arg12) => arg12.id),
          {
            wireHoleDiameterMm: local8.wireHoleDiameterMm,
          },
        );
      ((local9 = local49.holes.map((arg13) => {
        let local50 =
            arg13.profileId + ":" + arg13.face + ":" + Math.round(arg13.z / 10),
          local51 = local48.get(local50);
        return local51
          ? {
              ...arg13,
              z: local51.z,
              offset: local51.offset,
              diameter: local51.diameter,
              face: local51.face,
              enabled: local51.enabled,
            }
          : {
              ...arg13,
              enabled: true,
            };
      })),
        (local10 = local49.routes));
    };
  fn2();
  let local11 = appLogger_m("div", {
      class: "yj-dialog-fill yj-fill-grid",
      style:
        "display:grid;grid-template-columns:1.1fr 1fr;gap:14px;align-items:stretch;",
    }),
    local12 = appLogger_m("div", {
      class: "yj-fill-col",
      style: "display:flex;flex-direction:column;gap:8px;min-width:0;",
    }),
    local13 = appLogger_m("div", {
      class: "yj-fill-col",
      style:
        "display:flex;flex-direction:column;gap:10px;max-height:70vh;overflow-y:auto;overflow-x:hidden;padding-right:6px;min-width:0;",
    }),
    local14 = appLogger_m("div", {
      style: "display:flex;flex-wrap:wrap;gap:6px;",
    }),
    local15 = appLogger_m("div", {
      class: "yj-fill-stage",
      style:
        "position:relative;border:1px solid var(--border,#cbd5e1);border-radius:8px;background:#f8fafc;overflow:hidden;user-select:none;",
    }),
    local16 = document.createElement("canvas");
  ((local16.width = 520),
    (local16.height = 380),
    (local16.style.cssText =
      "width:100%;height:360px;display:block;cursor:grab;"));
  let local17 = appLogger_m("div", {
    class: "muted",
    style: "font-size:12px;",
    text: "提示：在画布上按住灯槽或橙色「过线小孔」可直接拖动调整位置；黄色虚线表示与铝型材穿线孔联动。",
  });
  (local15.append(local16), local12.append(local14, local15, local17));
  let local18 = appLogger_m("select", {
    "aria-label": "灯槽规格",
  });
  for (let local52 of lightChannelSpecs_LIGHT_CHANNEL_SPECS)
    local18.append(
      appLogger_m("option", {
        value: local52.id,
        text: local52.name,
      }),
    );
  let local19 = appLogger_m("input", {
      type: "number",
      min: "4",
      max: "40",
      step: "0.5",
      value: "10",
    }),
    local20 = appLogger_m("input", {
      type: "number",
      min: "2",
      max: "20",
      step: "0.5",
      value: "10",
    }),
    local21 = appLogger_m(
      "select",
      {},
      appLogger_m("option", {
        value: "x",
        text: "横向（沿板宽）",
      }),
      appLogger_m("option", {
        value: "y",
        text: "纵向（沿板高）",
      }),
    ),
    local22 = appLogger_m(
      "select",
      {},
      appLogger_m("option", {
        value: "bottom",
        text: "底面开槽（向下照明）",
      }),
      appLogger_m("option", {
        value: "top",
        text: "顶面开槽（向上照明）",
      }),
    ),
    local23 = appLogger_m("input", {
      type: "number",
      min: "5",
      max: "5000",
      step: "0.5",
      value: "60",
    }),
    local24 = appLogger_m("input", {
      type: "number",
      min: "0",
      max: "5000",
      step: "0.5",
      value: "20",
    }),
    local25 = appLogger_m("input", {
      type: "number",
      min: "0",
      max: "5000",
      step: "0.5",
      value: "20",
    }),
    local26 = appLogger_m(
      "select",
      {},
      appLogger_m("option", {
        value: "both",
        text: "两端出线（串联走线）",
      }),
      appLogger_m("option", {
        value: "start",
        text: "仅起点端出线",
      }),
      appLogger_m("option", {
        value: "end",
        text: "仅末端出线",
      }),
    ),
    local27 = appLogger_m(
      "select",
      {},
      appLogger_m("option", {
        value: "black",
        text: "雅黑阳极铝槽",
      }),
      appLogger_m("option", {
        value: "silver",
        text: "本色银灰铝槽",
      }),
    ),
    local28 = appLogger_m("select", {});
  for (let local53 of lightChannelSpecs_LIGHT_COLOR_PRESETS)
    local28.append(
      appLogger_m("option", {
        value: local53.id,
        text: local53.label,
      }),
    );
  local28.value = local8.colorTemp;
  let local29 = appLogger_m("input", {
      type: "color",
      value: local8.colorHex,
      style: "width:44px;height:28px;padding:0;border:none;",
    }),
    local30 = appLogger_m("input", {
      type: "range",
      min: "10",
      max: "100",
      step: "5",
      value: String(local8.brightness),
    }),
    local31 = appLogger_m("span", {
      text: local8.brightness + "%",
      style: "font-size:12px;min-width:34px;",
    }),
    local32 = appLogger_m("input", {
      type: "checkbox",
      checked: true,
    }),
    local33 = appLogger_m("input", {
      type: "number",
      min: "4",
      max: "20",
      step: "0.5",
      value: String(local8.wireHoleDiameterMm),
    }),
    local34 = appLogger_m("div", {
      style:
        "height:14px;border-radius:7px;border:1px solid #cbd5e1;transition:all .15s;",
    }),
    local35 = appLogger_m("input", {
      type: "checkbox",
      checked: true,
    }),
    local36 = appLogger_m("div", {
      style: "display:flex;flex-direction:column;gap:6px;",
    }),
    fn3 = (arg14) => {
      let local54 = local5[local6],
        local55 = local54.wireHoles.findIndex(
          (arg15) => arg15.kind === "corner-notch" && arg15.corner === arg14,
        );
      (local55 >= 0
        ? local54.wireHoles.splice(local55, 1)
        : local54.wireHoles.push({
            id: "w-" + arg14,
            kind: "corner-notch",
            corner: arg14,
            w: 15,
            h: 15,
          }),
        fn13());
    },
    local37 = appLogger_m("div", {
      style: "display:grid;grid-template-columns:repeat(4,1fr);gap:5px;",
    }),
    local38 = {};
  for (let [local56, local57] of [
    ["tl", "左上角缺口"],
    ["tr", "右上角缺口"],
    ["bl", "左下角缺口"],
    ["br", "右下角缺口"],
  ]) {
    let local58 = appLogger_m("button", {
      type: "button",
      text: local57,
      style:
        "font-size:11px;padding:4px 2px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;color:#1e293b;cursor:pointer;",
      onclick: () => fn3(local56),
    });
    ((local38[local56] = local58), local37.append(local58));
  }
  let local39 = appLogger_m("button", {
      type: "button",
      text: "+ 自由添加孔",
      style:
        "font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid #d97706;background:#fffbeb;color:#b45309;cursor:pointer;",
      onclick: () => {
        let local59 = local5[local6],
          { frame: local60 } = local59;
        (local59.wireHoles.push({
          id: "w" + Date.now().toString(36).slice(-3),
          x: fn1(local60.minX + local60.width / 2),
          y: fn1(local60.minY + local60.height / 2),
          diameter: 12,
        }),
          fn13());
      },
    }),
    local40 = appLogger_m("div", {
      style: "display:flex;flex-direction:column;gap:6px;",
    }),
    fn4 = (arg16, arg17) => (
      (arg17.style.width = "100%"),
      (arg17.style.boxSizing = "border-box"),
      appLogger_m(
        "label",
        {
          style:
            "display:flex;flex-direction:column;gap:3px;font-size:12px;min-width:0;",
        },
        appLogger_m("span", {
          class: "muted",
          text: arg16,
        }),
        arg17,
      )
    ),
    fn5 = (...arg18) =>
      appLogger_m(
        "div",
        {
          style:
            "display:grid;grid-template-columns:1fr 1fr;gap:8px;min-width:0;",
        },
        ...arg18,
      ),
    local41 = appLogger_m("div", {
      style: "display:flex;gap:6px;flex-wrap:wrap;",
    });
  for (let [local61, local62] of [
    [
      "靠前 50mm",
      (arg19) => {
        arg19.slot.offsetFromEdgeMm = 50;
      },
    ],
    [
      "居中",
      (arg20) => {
        arg20.slot.offsetFromEdgeMm = fn1(
          (arg20.slot.axis === "x" ? arg20.frame.height : arg20.frame.width) /
            2,
        );
      },
    ],
    [
      "靠后 50mm",
      (arg21) => {
        arg21.slot.offsetFromEdgeMm = Math.max(
          15,
          fn1(
            (arg21.slot.axis === "x" ? arg21.frame.height : arg21.frame.width) -
              50,
          ),
        );
      },
    ],
    [
      "通槽（两端到边）",
      (arg22) => {
        ((arg22.slot.startMarginMm = 0), (arg22.slot.endMarginMm = 0));
      },
    ],
  ])
    local41.append(
      appLogger_m("button", {
        type: "button",
        text: local61,
        style: "font-size:11px;padding:3px 8px;",
        onclick: () => {
          (local62(local5[local6]), fn8(), fn2(), fn13());
        },
      }),
    );
  (local13.append(
    appLogger_m(
      "div",
      {
        style: "display:flex;justify-content:space-between;align-items:center;",
      },
      appLogger_m("strong", {
        text: "1. 灯槽尺寸与位置（当前板件）",
      }),
      appLogger_m(
        "label",
        {
          style: "display:flex;align-items:center;gap:4px;font-size:12px;",
        },
        local35,
        "本板开灯槽",
      ),
    ),
    fn5(fn4("标准规格", local18), fn4("开槽面", local22)),
    fn5(fn4("槽宽 (mm)", local19), fn4("槽深 (mm)", local20)),
    fn5(fn4("灯槽方向", local21), fn4("距边距 (mm)", local23)),
    fn5(fn4("起点缩进 (mm)", local24), fn4("末端缩进 (mm)", local25)),
    fn4("穿线出线端", local26),
    local41,
    appLogger_m("hr", {
      style:
        "border:none;border-top:1px solid var(--border,#e2e8f0);margin:2px 0;",
    }),
    appLogger_m(
      "div",
      {
        style:
          "display:flex;justify-content:space-between;align-items:center;gap:8px;",
      },
      appLogger_m("strong", {
        text: "2. 背板 / 四角过线小孔（可画布拖拽）",
      }),
      local39,
    ),
    local37,
    local36,
    appLogger_m("hr", {
      style:
        "border:none;border-top:1px solid var(--border,#e2e8f0);margin:2px 0;",
    }),
    appLogger_m("strong", {
      text: "3. 发光灯带与色温",
    }),
    fn5(fn4("铝槽颜色", local27), fn4("色温 / 光色", local28)),
    appLogger_m(
      "div",
      {
        style: "display:flex;align-items:center;gap:8px;",
      },
      appLogger_m(
        "label",
        {
          style: "display:flex;align-items:center;gap:4px;font-size:12px;",
        },
        local32,
        "开启发光",
      ),
      local29,
      appLogger_m("span", {
        class: "muted",
        text: "亮度",
        style: "font-size:12px;",
      }),
      local30,
      local31,
    ),
    local34,
    appLogger_m("hr", {
      style:
        "border:none;border-top:1px solid var(--border,#e2e8f0);margin:2px 0;",
    }),
    appLogger_m(
      "div",
      {
        style:
          "display:flex;justify-content:space-between;align-items:center;gap:8px;",
      },
      appLogger_m("strong", {
        text: "4. 联动铝型材穿线孔",
      }),
      appLogger_m(
        "label",
        {
          style: "display:flex;align-items:center;gap:4px;font-size:12px;",
        },
        appLogger_m("span", {
          class: "muted",
          text: "孔径 Ø",
        }),
        local33,
        appLogger_m("span", {
          text: "mm",
        }),
      ),
    ),
    local40,
  ),
    local11.append(local12, local13));
  let local42 = {
      scale: 1,
      ox: 0,
      oy: 0,
    },
    fn6 = () => {
      let local63 = local16.getContext("2d"),
        local64 = local5[local6],
        { frame: local65, slot: local66 } = local64,
        local67 = lightChannelSpecs_computeLightChannelSlotRect(
          local65,
          local66,
        ),
        local68 = local16.width,
        local69 = local16.height,
        local70 = 46;
      local63.clearRect(0, 0, local68, local69);
      let local71 = Math.min(
          (local68 - local70 * 2) / Math.max(1, local65.width),
          (local69 - local70 * 2) / Math.max(1, local65.height),
        ),
        local72 =
          (local68 - local65.width * local71) / 2 - local65.minX * local71,
        local73 =
          (local69 + local65.height * local71) / 2 + local65.minY * local71;
      local42 = {
        scale: local71,
        ox: local72,
        oy: local73,
      };
      let fn15 = (arg23) => local72 + arg23 * local71,
        fn16 = (arg24) => local73 - arg24 * local71;
      if (
        (local63.save(),
        local63.beginPath(),
        local65.polygon.forEach(([arg25, arg26], arg27) => {
          arg27 === 0
            ? local63.moveTo(fn15(arg25), fn16(arg26))
            : local63.lineTo(fn15(arg25), fn16(arg26));
        }),
        local63.closePath(),
        (local63.fillStyle = "#f3e3c6"),
        local63.fill(),
        (local63.lineWidth = 1.8),
        (local63.strokeStyle = "#334155"),
        local63.stroke(),
        (local63.fillStyle = "#475569"),
        (local63.font = "12px sans-serif"),
        (local63.textAlign = "center"),
        local63.fillText(
          "宽 " + local65.width + " mm（板厚 " + local65.thickness + " mm）",
          fn15((local65.minX + local65.maxX) / 2),
          fn16(local65.maxY) - 14,
        ),
        local63.save(),
        local63.translate(
          fn15(local65.minX) - 16,
          fn16((local65.minY + local65.maxY) / 2),
        ),
        local63.rotate(-Math.PI / 2),
        local63.fillText("高 " + local65.height + " mm", 0, 0),
        local63.restore(),
        local64.slotEnabled)
      ) {
        let local74 = fn15(local67.cx - local67.w / 2),
          local75 = fn16(local67.cy + local67.h / 2),
          local76 = Math.max(4, local67.w * local71),
          local77 = Math.max(4, local67.h * local71),
          local78 = lightChannelSpecs_resolveLightColorHex(
            local8.colorTemp,
            local8.colorHex,
          );
        if (
          ((local63.fillStyle =
            local8.housingColor === "silver" ? "#94a3b8" : "#1e293b"),
          local63.fillRect(
            local74 - 1.5,
            local75 - 1.5,
            local76 + 3,
            local77 + 3,
          ),
          local8.enabled
            ? (local63.save(),
              (local63.shadowColor = local78),
              (local63.shadowBlur = 12 * (local8.brightness / 100)),
              (local63.fillStyle = local78),
              local63.fillRect(local74, local75, local76, local77),
              local63.restore())
            : ((local63.fillStyle = "#e2e8f0"),
              local63.fillRect(local74, local75, local76, local77)),
          (local63.strokeStyle = "#2563eb"),
          (local63.lineWidth = 1),
          local63.setLineDash([4, 3]),
          local66.axis === "x")
        ) {
          let local80 = fn15(local67.cx);
          (local63.beginPath(),
            local63.moveTo(local80, fn16(local65.minY)),
            local63.lineTo(local80, fn16(local67.cy)),
            local63.stroke(),
            (local63.fillStyle = "#1d4ed8"),
            (local63.font = "bold 11px sans-serif"),
            (local63.textAlign = "left"),
            local63.fillText(
              local66.offsetFromEdgeMm + " mm",
              local80 + 5,
              fn16((local65.minY + local67.cy) / 2),
            ));
        } else {
          let local81 = fn16(local67.cy);
          (local63.beginPath(),
            local63.moveTo(fn15(local65.minX), local81),
            local63.lineTo(fn15(local67.cx), local81),
            local63.stroke(),
            (local63.fillStyle = "#1d4ed8"),
            (local63.font = "bold 11px sans-serif"),
            (local63.textAlign = "center"),
            local63.fillText(
              local66.offsetFromEdgeMm + " mm",
              fn15((local65.minX + local67.cx) / 2),
              local81 - 6,
            ));
        }
        let local79 = local10.filter(
          (arg28) => arg28.fromBoardId === local65.id,
        );
        for (let local82 of ["start", "end"]) {
          if (local66.wireExit !== "both" && local66.wireExit !== local82)
            continue;
          let local83 = local82 === "start" ? local67.startPt : local67.endPt,
            local84 = local82 === "start" ? local67.startDir : local67.endDir,
            local85 = fn15(local83[0]),
            local86 = fn16(local83[1]),
            local87 = local79.find((arg29) => arg29.endSide === local82);
          (local63.setLineDash([3, 3]),
            (local63.strokeStyle = local87 ? "#d97706" : "#94a3b8"),
            (local63.lineWidth = 2),
            local63.beginPath(),
            local63.moveTo(local85, local86),
            local63.lineTo(
              local85 + local84[0] * 24,
              local86 - local84[1] * 24,
            ),
            local63.stroke(),
            local63.setLineDash([]),
            (local63.fillStyle = local87 ? "#f59e0b" : "#94a3b8"),
            local63.beginPath(),
            local63.arc(
              local85 + local84[0] * 24,
              local86 - local84[1] * 24,
              4.5,
              0,
              Math.PI * 2,
            ),
            local63.fill(),
            local87 &&
              ((local63.fillStyle = "#b45309"),
              (local63.font = "bold 10px sans-serif"),
              (local63.textAlign = "center"),
              local63.fillText(
                "穿线→" + local87.profileName,
                local85 + local84[0] * 26,
                local86 - local84[1] * 26 - 8,
              )));
        }
      }
      for (let local88 of local64.wireHoles || []) {
        if (local88.kind === "corner-notch") {
          let local92 = local88.w || 15,
            local93 = local88.h || 15,
            local94 = local88.corner.endsWith("l")
              ? fn15(local65.minX)
              : fn15(local65.maxX - local92),
            local95 = local88.corner.startsWith("t")
              ? fn16(local65.maxY)
              : fn16(local65.minY + local93),
            local96 = Math.max(8, local92 * local71),
            local97 = Math.max(8, local93 * local71);
          (local63.setLineDash([4, 2]),
            (local63.fillStyle = "#f8fafc"),
            local63.fillRect(local94, local95, local96, local97),
            (local63.fillStyle = "rgba(245,158,11,0.28)"),
            local63.fillRect(local94, local95, local96, local97),
            (local63.strokeStyle = "#d97706"),
            (local63.lineWidth = 2),
            local63.strokeRect(local94, local95, local96, local97),
            local63.setLineDash([]),
            (local63.fillStyle = "#b45309"),
            (local63.font = "bold 10px sans-serif"),
            (local63.textAlign = "center"),
            local63.fillText(
              "缺口 " + local92 + "×" + local93,
              local94 + local96 / 2,
              local95 + (local88.corner.startsWith("t") ? -6 : local97 + 12),
            ));
          continue;
        }
        let local89 = fn15(local88.x),
          local90 = fn16(local88.y),
          local91 = Math.max(6, (local88.diameter / 2) * local71);
        (local63.setLineDash([]),
          (local63.fillStyle = "rgba(245,158,11,0.28)"),
          (local63.strokeStyle = "#d97706"),
          (local63.lineWidth = 2),
          local63.beginPath(),
          local63.arc(local89, local90, local91, 0, Math.PI * 2),
          local63.fill(),
          local63.stroke(),
          (local63.fillStyle = "#b45309"),
          (local63.font = "bold 10px sans-serif"),
          (local63.textAlign = "center"),
          local63.fillText(
            "过线孔 Ø" + local88.diameter,
            local89,
            local90 - local91 - 5,
          ),
          local63.setLineDash([3, 3]),
          (local63.strokeStyle = "rgba(217,119,6,0.55)"),
          (local63.lineWidth = 1),
          local63.beginPath(),
          local63.moveTo(fn15(local65.minX), local90),
          local63.lineTo(local89 - local91, local90),
          local63.moveTo(local89, fn16(local65.minY)),
          local63.lineTo(local89, local90 + local91),
          local63.stroke());
      }
      local63.restore();
    },
    local43 = null;
  (local16.addEventListener("pointerdown", (arg30) => {
    let local98 = local16.getBoundingClientRect(),
      local99 =
        (arg30.clientX - local98.left) * (local16.width / local98.width),
      local100 =
        (arg30.clientY - local98.top) * (local16.height / local98.height),
      local101 = local5[local6];
    for (
      let local102 = 0;
      local102 < (local101.wireHoles || []).length;
      local102++
    ) {
      let local103 = local101.wireHoles[local102];
      if (local103.kind === "corner-notch") continue;
      let local104 = local42.ox + local103.x * local42.scale,
        local105 = local42.oy - local103.y * local42.scale,
        local106 = Math.max(10, (local103.diameter / 2) * local42.scale + 6);
      if (Math.hypot(local99 - local104, local100 - local105) <= local106) {
        ((local43 = {
          kind: "wireHole",
          index: local102,
        }),
          local16.setPointerCapture(arg30.pointerId),
          (local16.style.cursor = "grabbing"));
        return;
      }
    }
    if (local101.slotEnabled) {
      let local107 = lightChannelSpecs_computeLightChannelSlotRect(
          local101.frame,
          local101.slot,
        ),
        local108 = local42.ox + (local107.cx - local107.w / 2) * local42.scale,
        local109 = local42.ox + (local107.cx + local107.w / 2) * local42.scale,
        local110 = local42.oy - (local107.cy + local107.h / 2) * local42.scale,
        local111 = local42.oy - (local107.cy - local107.h / 2) * local42.scale;
      local99 >= local108 - 14 &&
        local99 <= local109 + 14 &&
        local100 >= local110 - 14 &&
        local100 <= local111 + 14 &&
        ((local43 = {
          kind: "slot",
        }),
        local16.setPointerCapture(arg30.pointerId),
        (local16.style.cursor = "grabbing"));
    }
  }),
    local16.addEventListener("pointermove", (arg31) => {
      if (!local43) return;
      let local112 = local16.getBoundingClientRect(),
        local113 =
          (arg31.clientX - local112.left) * (local16.width / local112.width),
        local114 =
          (arg31.clientY - local112.top) * (local16.height / local112.height),
        local115 = local5[local6],
        { frame: local116, slot: local117 } = local115,
        local118 = (local113 - local42.ox) / local42.scale,
        local119 = (local42.oy - local114) / local42.scale;
      if (local43.kind === "wireHole") {
        let local120 = local115.wireHoles[local43.index];
        if (!local120) return;
        let local121 = local120.diameter / 2 + 2;
        ((local120.x = fn1(
          Math.max(
            local116.minX + local121,
            Math.min(local116.maxX - local121, local118),
          ),
        )),
          (local120.y = fn1(
            Math.max(
              local116.minY + local121,
              Math.min(local116.maxY - local121, local119),
            ),
          )),
          fn13());
        return;
      }
      if (local117.axis === "x") {
        let local122 = fn1(local119 - local116.minY);
        local117.offsetFromEdgeMm = Math.max(
          local117.grooveWidthMm / 2 + 5,
          Math.min(local116.height - local117.grooveWidthMm / 2 - 5, local122),
        );
      } else {
        let local123 = fn1(local118 - local116.minX);
        local117.offsetFromEdgeMm = Math.max(
          local117.grooveWidthMm / 2 + 5,
          Math.min(local116.width - local117.grooveWidthMm / 2 - 5, local123),
        );
      }
      ((local23.value = String(local117.offsetFromEdgeMm)), fn2(), fn13());
    }));
  let fn7 = () => {
    ((local43 = null), (local16.style.cursor = "grab"));
  };
  (local16.addEventListener("pointerup", fn7),
    local16.addEventListener("pointercancel", fn7));
  let fn8 = () => {
      let local124 = local5[local6],
        { slot: local125 } = local124;
      ((local35.checked = local124.slotEnabled),
        (local19.value = String(local125.grooveWidthMm)),
        (local20.value = String(local125.grooveDepthMm)),
        (local21.value = local125.axis),
        (local22.value = local125.face),
        (local23.value = String(local125.offsetFromEdgeMm)),
        (local24.value = String(local125.startMarginMm)),
        (local25.value = String(local125.endMarginMm)),
        (local26.value = local125.wireExit));
    },
    fn9 = () => {
      local36.replaceChildren();
      let local126 = local5[local6],
        { frame: local127, wireHoles: local128 } = local126;
      for (let [local130, local131] of Object.entries(local38)) {
        let local132 = local128.some((arg32) => arg32.corner === local130);
        ((local131.style.borderColor = local132 ? "#d97706" : "#cbd5e1"),
          (local131.style.background = local132 ? "#fef3c7" : "#f8fafc"),
          (local131.style.color = local132 ? "#b45309" : "#1e293b"),
          (local131.style.fontWeight = local132 ? "600" : "500"));
      }
      if (!local128.length) {
        local36.append(
          appLogger_m("p", {
            class: "muted",
            style: "font-size:12px;margin:0;",
            text: "点击上方「左上角 / 右上角 / 左下角 / 右下角」快速开过线孔，开孔后可在画布直接拖动或改大小。",
          }),
        );
        return;
      }
      let local129 = {
        tl: "左上角缺口",
        tr: "右上角缺口",
        bl: "左下角缺口",
        br: "右下角缺口",
      };
      local128.forEach((arg33, arg34) => {
        let local133 = appLogger_m("button", {
          type: "button",
          text: "删除",
          style: "font-size:11px;padding:2px 6px;",
          onclick: () => {
            (local128.splice(arg34, 1), fn13());
          },
        });
        if (arg33.kind === "corner-notch") {
          let local137 = appLogger_m("input", {
              type: "number",
              step: "1",
              min: "6",
              max: "120",
              value: String(arg33.w || 15),
              style: "width:54px;",
              onchange: () => {
                ((arg33.w = Math.max(6, fn1(Number(local137.value) || 15))),
                  fn6());
              },
            }),
            local138 = appLogger_m("input", {
              type: "number",
              step: "1",
              min: "6",
              max: "120",
              value: String(arg33.h || 15),
              style: "width:54px;",
              onchange: () => {
                ((arg33.h = Math.max(6, fn1(Number(local138.value) || 15))),
                  fn6());
              },
            });
          local36.append(
            appLogger_m(
              "div",
              {
                style:
                  "display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:5px 8px;border:1px solid #fed7aa;border-radius:6px;background:#fffbeb;font-size:12px;",
              },
              appLogger_m("strong", {
                text: local129[arg33.corner] || "角缺口",
              }),
              appLogger_m("span", {
                text: "宽",
              }),
              local137,
              appLogger_m("span", {
                text: "× 高",
              }),
              local138,
              appLogger_m("span", {
                text: "mm",
              }),
              local133,
            ),
          );
          return;
        }
        let local134 = appLogger_m("input", {
            type: "number",
            step: "0.5",
            value: String(fn1(arg33.x - local127.minX)),
            style: "width:62px;",
            onchange: () => {
              ((arg33.x = fn1(local127.minX + (Number(local134.value) || 0))),
                fn6());
            },
          }),
          local135 = appLogger_m("input", {
            type: "number",
            step: "0.5",
            value: String(fn1(arg33.y - local127.minY)),
            style: "width:62px;",
            onchange: () => {
              ((arg33.y = fn1(local127.minY + (Number(local135.value) || 0))),
                fn6());
            },
          }),
          local136 = appLogger_m("input", {
            type: "number",
            step: "0.5",
            min: "4",
            max: "80",
            value: String(arg33.diameter),
            style: "width:54px;",
            onchange: () => {
              ((arg33.diameter = Math.max(
                4,
                fn1(Number(local136.value) || 12),
              )),
                fn6());
            },
          });
        local36.append(
          appLogger_m(
            "div",
            {
              style:
                "display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:5px 8px;border:1px solid #fed7aa;border-radius:6px;background:#fffbeb;font-size:12px;",
            },
            appLogger_m("strong", {
              text: "圆孔" + (arg34 + 1),
            }),
            appLogger_m("span", {
              text: "X=",
            }),
            local134,
            appLogger_m("span", {
              text: "Y=",
            }),
            local135,
            appLogger_m("span", {
              text: "Ø",
            }),
            local136,
            local133,
          ),
        );
      });
    },
    fn10 = () => {
      (local14.replaceChildren(),
        local5.forEach((arg35, arg36) => {
          let local139 = arg36 === local6;
          local14.append(
            appLogger_m("button", {
              type: "button",
              text:
                arg35.frame.name +
                "（" +
                arg35.frame.width +
                "×" +
                arg35.frame.height +
                "）",
              style:
                "font-size:12px;padding:4px 10px;border-radius:6px;" +
                (local139
                  ? "background:#2563eb;color:#fff;border-color:#2563eb;"
                  : ""),
              onclick: () => {
                ((local6 = arg36), fn8(), fn13());
              },
            }),
          );
        }));
    },
    fn11 = () => {
      let local140 = lightChannelSpecs_resolveLightColorHex(
        local8.colorTemp,
        local8.colorHex,
      );
      ((local29.hidden = local8.colorTemp !== "custom"),
        (local31.textContent = local8.brightness + "%"),
        local8.enabled
          ? ((local34.style.background = local140),
            (local34.style.boxShadow =
              "0 0 " +
              Math.round((14 * local8.brightness) / 100) +
              "px " +
              local140))
          : ((local34.style.background = "#e2e8f0"),
            (local34.style.boxShadow = "none")));
    },
    fn12 = () => {
      if ((local40.replaceChildren(), !local9.length)) {
        local40.append(
          appLogger_m("p", {
            class: "muted",
            style: "font-size:12px;margin:0;",
            text: "暂未检测到灯槽出线端邻近的铝型材；如需联动打穿线孔，请同时框选灯槽两侧或中间的铝型材。",
          }),
        );
        return;
      }
      for (let local141 of local9) {
        let local142 = appLogger_m("input", {
            type: "checkbox",
            checked: local141.enabled !== false,
            onchange: () => {
              local141.enabled = local142.checked;
            },
          }),
          local143 = appLogger_m(
            "select",
            {
              style: "width:54px;",
            },
            ...["A", "B", "C", "D"].map((arg37) =>
              appLogger_m("option", {
                value: arg37,
                text: arg37 + "面",
              }),
            ),
          );
        ((local143.value = local141.face),
          (local143.onchange = () => {
            local141.face = local143.value;
          }));
        let local144 = appLogger_m("input", {
          type: "number",
          step: "0.5",
          min: "5",
          max: String(Math.max(10, local141.profileLength - 5)),
          value: String(local141.z),
          style: "width:68px;",
        });
        local144.onchange = () => {
          local141.z = fn1(Number(local144.value) || local141.z);
        };
        let local145 = appLogger_m("input", {
          type: "number",
          step: "0.5",
          min: "4",
          max: "20",
          value: String(local141.diameter),
          style: "width:54px;",
        });
        local145.onchange = () => {
          local141.diameter = fn1(Number(local145.value) || 8);
        };
        let local146 =
            local141.boardNames.length > 1
              ? "（串联 " + local141.boardNames.join(" ↔ ") + "）"
              : "（连 " + local141.boardNames[0] + "）",
          local147 = appLogger_m(
            "div",
            {
              style:
                "display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 8px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;font-size:12px;",
            },
            local142,
            appLogger_m("strong", {
              text: local141.partNumber,
            }),
            appLogger_m("span", {
              class: "muted",
              text: local146,
            }),
            local143,
            appLogger_m("span", {
              text: "Z=",
            }),
            local144,
            appLogger_m("span", {
              text: "Ø",
            }),
            local145,
          );
        local40.append(local147);
      }
    },
    fn13 = () => {
      (fn10(), fn9(), fn11(), fn12(), fn6());
    };
  ((local35.onchange = () => {
    ((local5[local6].slotEnabled = local35.checked), fn2(), fn13());
  }),
    (local18.onchange = () => {
      local8.presetId = local18.value;
      let local148 = lightChannelSpecs_LIGHT_CHANNEL_SPECS.find(
        (arg38) => arg38.id === local18.value,
      );
      if (local148 && local148.id !== "custom") {
        for (let local149 of local5)
          ((local149.slot.grooveWidthMm = local148.widthMm),
            (local149.slot.grooveDepthMm = Math.min(
              local148.depthMm,
              Math.max(2, local149.frame.thickness - 2),
            )));
        (fn8(), fn2(), fn13());
      }
    }));
  let fn14 = (arg39, arg40) => {
    arg39.onchange = () => {
      (arg40(local5[local6]), fn2(), fn13());
    };
  };
  (fn14(local19, (arg41) => {
    ((arg41.slot.grooveWidthMm = fn1(Number(local19.value) || 10)),
      (local18.value = "custom"));
  }),
    fn14(local20, (arg42) => {
      ((arg42.slot.grooveDepthMm = fn1(Number(local20.value) || 10)),
        (local18.value = "custom"));
    }),
    fn14(local21, (arg43) => {
      ((arg43.slot.axis = local21.value),
        (arg43.slot.offsetFromEdgeMm = fn1(
          (arg43.slot.axis === "x" ? arg43.frame.height : arg43.frame.width) /
            2,
        )),
        (local23.value = String(arg43.slot.offsetFromEdgeMm)));
    }),
    fn14(local22, (arg44) => {
      arg44.slot.face = local22.value;
    }),
    fn14(local23, (arg45) => {
      arg45.slot.offsetFromEdgeMm = fn1(Number(local23.value) || 50);
    }),
    fn14(local24, (arg46) => {
      arg46.slot.startMarginMm = fn1(Number(local24.value) || 0);
    }),
    fn14(local25, (arg47) => {
      arg47.slot.endMarginMm = fn1(Number(local25.value) || 0);
    }),
    fn14(local26, (arg48) => {
      arg48.slot.wireExit = local26.value;
    }),
    (local27.onchange = () => {
      ((local8.housingColor = local27.value), fn6());
    }),
    (local28.onchange = () => {
      ((local8.colorTemp = local28.value), fn11(), fn6());
    }),
    (local29.oninput = () => {
      ((local8.colorHex = local29.value), fn11(), fn6());
    }),
    (local30.oninput = () => {
      ((local8.brightness = Number(local30.value) || 85), fn11(), fn6());
    }),
    (local32.onchange = () => {
      ((local8.enabled = local32.checked), fn11(), fn6());
    }),
    (local33.onchange = () => {
      local8.wireHoleDiameterMm = fn1(Number(local33.value) || 8);
      for (let local150 of local9)
        local150.diameter = local8.wireHoleDiameterMm;
      fn12();
    }),
    fn8(),
    fn13());
  let local44 = false;
  return arg2.ui.dialog(
    "灯槽与穿线联动系统（开灯槽 · 型材穿线孔 · 发光灯带）",
    local11,
    {
      width: 980,
      buttons: [
        {
          label: "取消",
          run: (arg49) => arg49.close(),
        },
        {
          label: "一键生成灯槽与穿线孔",
          primary: true,
          run: async (arg50) => {
            if (local44) return;
            local44 = true;
            let local151 = arg50.querySelector(".dialog-buttons .primary");
            local151 &&
              ((local151.disabled = true),
              (local151.textContent = "正在联动开槽与打孔…"));
            try {
              let local152 = await lightChannelSpecs_applyLightChannelsToBoards(
                arg2,
                {
                  ...local8,
                  boards: local5.map((arg51) => ({
                    boardId: arg51.board.id,
                    slotEnabled: arg51.slotEnabled,
                    slot: arg51.slot,
                    wireHoles: arg51.wireHoles,
                  })),
                  holes: local9,
                },
              );
              (projectIdentity_writeProjectMemo(
                arg2.doc,
                "light-channel",
                local8,
              ),
                arg2.ui.message(
                  "灯槽联动完成：已处理 " +
                    local152.boards +
                    " 块板件、生成 " +
                    local152.channels +
                    " 条发光灯带、" +
                    (local152.wireHoles || 0) +
                    " 个板面过线孔、" +
                    local152.holes +
                    " 处铝型材穿线孔",
                ),
                arg50.close());
            } catch (local153) {
              arg2.ui.message(
                "灯槽生成失败：" + (local153?.message || local153),
                true,
              );
            } finally {
              ((local44 = false),
                local151 &&
                  ((local151.disabled = false),
                  (local151.textContent = "一键生成灯槽与穿线孔")));
            }
          },
        },
      ],
    },
  );
}
export { openLightChannelDialog_2 as openLightChannelDialog };
