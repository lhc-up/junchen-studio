// 模块：board-machining-dialog
// 职责：板件加工对话框：可加工板件选择、加工图与 NC 导出
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { m as appLogger_m } from "../core/app-logger.js";
import "../core/report-styles.js";
import "../core/dialog-utils.js";
import { formatMillimeterValue as numberValidation_formatMillimeterValue } from "../core/number-validation.js";
import {
  A as materialCatalog_A,
  C as materialCatalog_C,
  D as materialCatalog_D,
  E as materialCatalog_E,
  F as materialCatalog_F,
  G as materialCatalog_G,
  H as materialCatalog_H,
  J as materialCatalog_J,
  x as materialCatalog_x,
  y as materialCatalog_y,
  z as materialCatalog_z,
} from "../materials/material-catalog.js";
import "../core/internal-export-helper.js";
var value1 = "http://www.w3.org/2000/svg",
  fn1 = (arg1, arg2 = {}, arg3 = null) => {
    let local1 = document.createElementNS(value1, arg1);
    for (let [local2, local3] of Object.entries(arg2))
      local3 != null && local1.setAttribute(local2, String(local3));
    return (arg3 !== null && (local1.textContent = arg3), local1);
  },
  fn2 = (arg4) =>
    numberValidation_formatMillimeterValue(Math.round(arg4 * 10) / 10),
  value2 = ["左下", "右下", "右上", "左上"],
  value3 = {
    select: "M5 3l14 8-6 1.6L9.5 19z",
    circle: "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z",
    rect: "M4 6h16v12H4z",
    slot: "M8 8h8a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8z",
    arch: "M5 20V12a7 7 0 0 1 14 0v8z",
    groove: "M3 10h18M3 14h18M6 10v4M18 10v4",
    outline:
      "M4 11V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2",
  },
  value4 = {
    circle: {
      w: 35,
      h: 35,
    },
    rect: {
      w: 100,
      h: 50,
      r: 0,
    },
    slot: {
      w: 60,
      h: 12,
    },
    arch: {
      w: 60,
      h: 80,
    },
  };
function selectedMachinableBoard_2(arg5) {
  let local4 = [...arg5.doc.selection];
  if (local4.length !== 1) return null;
  let local5 = arg5.doc.state.entities.find((arg6) => arg6.id === local4[0]);
  return materialCatalog_A(local5, arg5.doc.state) ? local5 : null;
}
function openBoardMachiningDialog_2(arg7, arg8) {
  if (!materialCatalog_A(arg8, arg7.doc.state))
    throw Error("请先选中一块板件（木板、亚克力或带门板/亚克力的柜门）");
  if (arg8.locked) throw Error("板件已锁定，请先解锁");
  let local6 = materialCatalog_C(arg8, arg7.doc.state),
    local7 = materialCatalog_z(arg8, arg7.doc.state),
    local8 = local6.polygon.map((arg9) => arg9[0]),
    local9 = local6.polygon.map((arg10) => arg10[1]),
    local10 = {
      minX: Math.min(...local8),
      minY: Math.min(...local9),
      maxX: Math.max(...local8),
      maxY: Math.max(...local9),
    };
  ((local10.w = local10.maxX - local10.minX),
    (local10.h = local10.maxY - local10.minY));
  let local11 = materialCatalog_D(arg8, arg7.doc.state);
  ((local11.outline = {
    kind: "base",
    radii: [0, 0, 0, 0],
    archRise: Math.round(Math.min(local10.w / 4, local10.h / 3)),
    ...local11.outline,
  }),
    (local11.outline.radii = [0, 1, 2, 3].map(
      (arg11) => Number(local11.outline.radii?.[arg11]) || 0,
    )));
  let local12 = local11.features[0]?.id || null,
    local13 = local12 ? "feature" : "outline",
    local14 = "select",
    local15 = 1,
    local16 = [0, 0],
    local17 = null,
    local18 = [],
    local19 = 0,
    local20 = null,
    local21 = false,
    local22 = [],
    fn3 = () => {
      (local22.push(JSON.stringify(local11)),
        local22.length > 80 && local22.shift());
    },
    local23 = local11.features.reduce(
      (arg12, arg13) =>
        Math.max(arg12, Number(String(arg13.id).replace(/\D/g, "")) || 0),
      0,
    ),
    fn4 = () => "F" + ++local23,
    fn5 = () => local11.features.find((arg14) => arg14.id === local12) || null,
    local24 = appLogger_m("div", {
      class: "bm-root",
      tabindex: "0",
    }),
    local25 = appLogger_m("div", {
      class: "bm-head",
    }),
    local26 = appLogger_m("div", {
      class: "bm-seg",
      role: "group",
      "aria-label": "板材类型",
    }),
    local27 = appLogger_m("span", {
      class: "bm-chip",
      text:
        fn2(local10.w) + " × " + fn2(local10.h) + " × " + fn2(local7) + " mm",
    });
  local25.append(local26, local27);
  let local28 = appLogger_m("div", {
      class: "bm-rail",
      role: "toolbar",
      "aria-label": "加工工具",
    }),
    local29 = appLogger_m("div", {
      class: "bm-stage",
    }),
    local30 = fn1("svg", {
      class: "bm-canvas",
    }),
    local31 = appLogger_m("div", {
      class: "bm-coord",
    });
  local29.append(local30, local31);
  let local32 = appLogger_m("div", {
      class: "bm-side",
    }),
    local33 = appLogger_m("div", {
      class: "bm-foot",
    }),
    local34 = appLogger_m("span", {
      class: "bm-status",
    }),
    local35 = appLogger_m("button", {
      type: "button",
      class: "bm-btn",
      text: "重置加工",
    }),
    local36 = appLogger_m("button", {
      type: "button",
      class: "bm-btn",
      text: "取消",
    }),
    local37 = arg7.doc.state.entities.filter((arg15) => {
      if (
        arg15.id === arg8.id ||
        arg15.locked ||
        !materialCatalog_A(arg15, arg7.doc.state)
      )
        return false;
      try {
        let local44 = materialCatalog_C(arg15, arg7.doc.state),
          local45 = local44.polygon.map((arg16) => arg16[0]),
          local46 = local44.polygon.map((arg17) => arg17[1]),
          local47 = Math.max(...local45) - Math.min(...local45),
          local48 = Math.max(...local46) - Math.min(...local46);
        return (
          Math.abs(local47 - local10.w) <= 1 &&
          Math.abs(local48 - local10.h) <= 1
        );
      } catch {
        return false;
      }
    }),
    local38 = local37.length
      ? appLogger_m("button", {
          type: "button",
          class: "bm-btn",
          text: "同步同尺寸 (" + (local37.length + 1) + "块)",
          title:
            "将当前加工一键复制到全部 " +
            (local37.length + 1) +
            " 块 " +
            fn2(local10.w) +
            "×" +
            fn2(local10.h) +
            " mm 同尺寸板件/门板",
        })
      : null,
    local39 = appLogger_m("button", {
      type: "button",
      class: "bm-btn primary",
      text: "应用到板件",
    });
  local33.append(
    local34,
    local35,
    local36,
    ...(local38 ? [local38] : []),
    local39,
  );
  let local40 = appLogger_m(
    "div",
    {
      class: "bm-body",
    },
    local28,
    local29,
    local32,
  );
  local24.append(local25, local40, local33);
  let local41 = arg7.ui.dialog("板件加工", local24, {
    width: 1120,
  });
  local41.classList.add("bm-dialog");
  let fn6 = () => {
    local21 ||
      ((local21 = true), arg7.viewport.clearPreview?.(), local41.close());
  };
  (local41.addEventListener("close", () => {
    ((local21 = true), arg7.viewport.clearPreview?.());
  }),
    (local36.onclick = fn6),
    (local35.onclick = () => {
      (!local11.features.length &&
        (local11.outline.kind || "base") === "base" &&
        !local11.outline.radii.some((arg18) => arg18 > 0)) ||
        (fn3(),
        (local11.features = []),
        (local11.outline = {
          kind: "base",
          radii: [0, 0, 0, 0],
          archRise: Math.round(Math.min(local10.w / 4, local10.h / 3)),
        }),
        (local12 = null),
        (local13 = "outline"),
        fn35());
    }));
  let local42 = [
      ["select", "选择 / 移动  V"],
      ["circle", "圆孔  C"],
      ["rect", "方孔  R"],
      ["slot", "腰圆孔  S"],
      ["arch", "拱形孔  A"],
      ["groove", "铣槽  G（仅木板）"],
      ["outline", "板件外形 / 四角 R 边"],
    ],
    local43 = new Map();
  for (let [local49, local50] of local42) {
    let local51 = appLogger_m("button", {
        type: "button",
        class: "bm-tool",
        title: local50,
        "aria-label": local50,
        "data-bm-tool": local49,
        onclick: () => {
          if (local49 === "outline") {
            ((local13 = "outline"), fn7("select"), fn24(), fn14());
            return;
          }
          fn7(local49);
        },
      }),
      local52 = fn1("svg", {
        viewBox: "0 0 24 24",
        width: 20,
        height: 20,
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.7,
        "stroke-linejoin": "round",
        "stroke-linecap": "round",
      });
    (local52.append(
      fn1("path", {
        d: value3[local49],
      }),
    ),
      local51.append(local52),
      local28.append(local51),
      local43.set(local49, local51));
  }
  function fn7(arg19) {
    if (arg19 === "groove" && local11.material === "acrylic") {
      fn33("亚克力板不能铣槽");
      return;
    }
    local14 = arg19;
    for (let [local53, local54] of local43)
      local54.classList.toggle(
        "active",
        local53 === local14 ||
          (local53 === "outline" &&
            local13 === "outline" &&
            local14 === "select"),
      );
    local30.style.cursor = local14 === "select" ? "default" : "crosshair";
  }
  function fn8() {
    local26.replaceChildren();
    for (let [local55, local56] of [
      ["wood", "木板"],
      ["acrylic", "亚克力"],
    ])
      local26.append(
        appLogger_m("button", {
          type: "button",
          class: local11.material === local55 ? "active" : "",
          text: local56,
          onclick: () => {
            if (local55 !== local11.material) {
              if (
                local55 === "acrylic" &&
                local11.features.some((arg20) => arg20.depth != null)
              ) {
                fn33("有铣槽，先改为通孔或删除");
                return;
              }
              (fn3(),
                (local11.material = local55),
                local55 === "acrylic" && local14 === "groove" && fn7("select"),
                fn35());
            }
          },
        }),
      );
    local43.get("groove").disabled = local11.material === "acrylic";
  }
  let fn9 = () => {
      let local57 = local29.getBoundingClientRect(),
        local58 = Math.max(320, local57.width),
        local59 = Math.max(300, local57.height),
        local60 = 56,
        local61 = Math.min(
          (local58 - local60 * 2) / local10.w,
          (local59 - local60 * 2) / local10.h,
        ),
        local62 = local61 * local15,
        local63 = (local58 - local10.w * local62) / 2 + local16[0],
        local64 = (local59 - local10.h * local62) / 2 + local16[1];
      return {
        W: local58,
        H: local59,
        s: local62,
        ox: local63,
        oy: local64,
      };
    },
    fn10 = (arg21, arg22, arg23) => [
      arg23.ox + (arg21 - local10.minX) * arg23.s,
      arg23.oy + (local10.maxY - arg22) * arg23.s,
    ],
    fn11 = (arg24, arg25, arg26) => [
      local10.minX + (arg24 - arg26.ox) / arg26.s,
      local10.maxY - (arg25 - arg26.oy) / arg26.s,
    ],
    fn12 = (arg27, arg28) =>
      arg27
        .map((arg29, arg30) => {
          let [local65, local66] = fn10(arg29[0], arg29[1], arg28);
          return (
            "" +
            (arg30 ? "L" : "M") +
            local65.toFixed(2) +
            "," +
            local66.toFixed(2)
          );
        })
        .join("") + "Z",
    fn13 = (arg31) => [arg31.x - local10.minX, arg31.y - local10.minY];
  function fn14() {
    let local67 = fn9();
    (local30.setAttribute("viewBox", "0 0 " + local67.W + " " + local67.H),
      local30.setAttribute("width", local67.W),
      local30.setAttribute("height", local67.H),
      local30.replaceChildren());
    let local68 = fn1("defs"),
      local69 = fn1("pattern", {
        id: "bm-hatch",
        width: 6,
        height: 6,
        patternUnits: "userSpaceOnUse",
        patternTransform: "rotate(45)",
      });
    (local69.append(
      fn1("rect", {
        width: 6,
        height: 6,
        fill: "rgba(37,99,235,.10)",
      }),
      fn1("line", {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 6,
        stroke: "rgba(37,99,235,.45)",
        "stroke-width": 1.2,
      }),
    ),
      local68.append(local69),
      local30.append(local68));
    let local70 = fn1("g", {
        class: "bm-grid",
      }),
      local71 =
        [5, 10, 20, 50, 100, 200, 500].find(
          (arg32) => arg32 * local67.s >= 18,
        ) || 1000,
      [local72, local73] = fn11(0, 0, local67),
      [local74, local75] = fn11(local67.W, local67.H, local67);
    for (
      let local85 = Math.ceil(local72 / local71) * local71;
      local85 <= local74;
      local85 += local71
    ) {
      let [local86] = fn10(local85, 0, local67);
      local70.append(
        fn1("line", {
          x1: local86,
          y1: 0,
          x2: local86,
          y2: local67.H,
          class: Math.round(local85 / local71) % 5 === 0 ? "major" : "",
        }),
      );
    }
    for (
      let local87 = Math.ceil(local75 / local71) * local71;
      local87 <= local73;
      local87 += local71
    ) {
      let [, local88] = fn10(0, local87, local67);
      local70.append(
        fn1("line", {
          x1: 0,
          y1: local88,
          x2: local67.W,
          y2: local88,
          class: Math.round(local87 / local71) % 5 === 0 ? "major" : "",
        }),
      );
    }
    local30.append(local70);
    let local76;
    try {
      local76 = materialCatalog_F(local6.polygon, local11.outline);
    } catch {
      local76 = local6.polygon;
    }
    let local77 =
      fn12(local76, local67) +
      local6.holes.map((arg33) => fn12(arg33, local67)).join("");
    (local30.append(
      fn1("path", {
        d: local77,
        class: "bm-board " + local11.material,
        "fill-rule": "evenodd",
      }),
    ),
      ((local11.outline.kind || "base") !== "base" ||
        local11.outline.radii.some((arg34) => arg34 > 0)) &&
        local30.append(
          fn1("path", {
            d: fn12(local6.polygon, local67),
            class: "bm-board-ghost",
          }),
        ),
      local11.outline.kind !== "ellipse" &&
        [
          [local10.minX, local10.minY, 14, -14],
          [local10.maxX, local10.minY, -14, -14],
          [local10.maxX, local10.maxY, -14, 14],
          [local10.minX, local10.maxY, 14, 14],
        ].forEach(([arg35, arg36, arg37, arg38], arg39) => {
          let local89 = Number(local11.outline.radii[arg39]) || 0;
          if (
            local89 <= 0 ||
            (local11.outline.kind === "arch-top" && arg39 >= 2)
          )
            return;
          let [local90, local91] = fn10(arg35, arg36, local67);
          local30.append(
            fn1(
              "text",
              {
                x: local90 + arg37,
                y: local91 + arg38 + 4,
                class: "bm-tag",
              },
              "R" + fn2(local89),
            ),
          );
        }));
    let [local78, local79] = fn10(
        local10.minX + local10.w / 2,
        local10.minY,
        local67,
      ),
      [, local80] = fn10(0, local10.maxY, local67),
      [local81, local82] = fn10(
        local10.minX,
        local10.minY + local10.h / 2,
        local67,
      ),
      [local83] = fn10(local10.maxX, 0, local67);
    (local30.append(
      fn1("line", {
        x1: local78,
        y1: local79,
        x2: local78,
        y2: local80,
        class: "bm-center",
      }),
      fn1("line", {
        x1: local81,
        y1: local82,
        x2: local83,
        y2: local82,
        class: "bm-center",
      }),
    ),
      local11.features.forEach((arg40) => {
        let local92;
        try {
          local92 = materialCatalog_E(arg40);
        } catch {
          return;
        }
        let local93 = arg40.depth != null,
          local94 = arg40.id === local12,
          local95 = fn1("g", {
            class:
              "bm-feature" +
              (local93 ? " pocket" : "") +
              (local94 ? " selected" : ""),
            "data-id": arg40.id,
          });
        local95.append(
          fn1("path", {
            d: fn12(local92, local67),
            fill: local93 ? "url(#bm-hatch)" : void 0,
          }),
        );
        let [local96, local97] = fn10(arg40.x, arg40.y, local67);
        local95.append(
          fn1("circle", {
            cx: local96,
            cy: local97,
            r: 2.2,
            class: "bm-dot",
          }),
        );
        let local98 = local93
          ? "深" + fn2(arg40.depth)
          : arg40.type === "circle"
            ? "Ø" + fn2(arg40.w)
            : fn2(arg40.w) + "×" + fn2(arg40.h);
        (local98 &&
          Math.min(arg40.w, arg40.h || arg40.w) * local67.s > 28 &&
          local95.append(
            fn1(
              "text",
              {
                x: local96,
                y: local97 - 6,
                class: "bm-tag",
              },
              local98,
            ),
          ),
          local30.append(local95));
      }));
    let local84 = fn5();
    if (local84) {
      let local99 = ((Number(local84.rotation) || 0) * Math.PI) / 180,
        local100 = Math.cos(local99),
        local101 = Math.sin(local99),
        fn36 = (arg41, arg42) => [
          local84.x + arg41 * local100 - arg42 * local101,
          local84.y + arg41 * local101 + arg42 * local100,
        ],
        local102 =
          local84.type === "circle"
            ? [
                {
                  kind: "radius",
                  pt: fn36(local84.w / 2, 0),
                  cursor: "ew-resize",
                  tip: "拖动改直径",
                },
              ]
            : [
                {
                  kind: "width",
                  pt: fn36(local84.w / 2, 0),
                  cursor: "ew-resize",
                  tip: "拖动改宽度",
                },
                {
                  kind: "height",
                  pt: fn36(0, local84.h / 2),
                  cursor: "ns-resize",
                  tip: "拖动改高度",
                },
                {
                  kind: "corner",
                  pt: fn36(local84.w / 2, local84.h / 2),
                  cursor: "nesw-resize",
                  tip: "拖动改宽高",
                },
              ];
      for (let local103 of local102) {
        let [local104, local105] = fn10(
            local103.pt[0],
            local103.pt[1],
            local67,
          ),
          local106 = fn1("rect", {
            x: local104 - 5,
            y: local105 - 5,
            width: 10,
            height: 10,
            rx: 2,
            class: "bm-handle",
            "data-handle": local103.kind,
            style: "cursor:" + local103.cursor,
          });
        (local106.append(fn1("title", {}, local103.tip)),
          local30.append(local106));
      }
    }
    for (let local107 of local18)
      if (local107.axis === "x") {
        let [local108] = fn10(local107.value, 0, local67);
        local30.append(
          fn1("line", {
            x1: local108,
            y1: 0,
            x2: local108,
            y2: local67.H,
            class: "bm-guide",
          }),
        );
      } else {
        let [, local109] = fn10(0, local107.value, local67);
        local30.append(
          fn1("line", {
            x1: 0,
            y1: local109,
            x2: local67.W,
            y2: local109,
            class: "bm-guide",
          }),
        );
      }
    fn17(local67);
  }
  function fn15(arg43, arg44, arg45, arg46, arg47 = false) {
    let local110 = arg45.length * 6.6 + 12,
      local111 = 18,
      local112 = fn1("g", {
        class: "bm-dim-label" + (arg46 ? " editable" : ""),
        transform:
          "translate(" +
          arg43 +
          "," +
          arg44 +
          ")" +
          (arg47 ? " rotate(-90)" : ""),
      });
    (local112.append(
      fn1("rect", {
        x: -local110 / 2,
        y: -local111 / 2,
        width: local110,
        height: local111,
        rx: 4,
      }),
      fn1(
        "text",
        {
          x: 0,
          y: 4,
        },
        arg45,
      ),
    ),
      arg46 &&
        (local112.addEventListener("pointerdown", (arg48) => {
          (arg48.stopPropagation(),
            arg48.preventDefault(),
            fn18(arg43, arg44, arg45, arg46));
        }),
        local112.append(fn1("title", {}, "点击输入距离"))),
      local30.append(local112));
  }
  function fn16(arg49, arg50, arg51, arg52, arg53) {
    local30.append(
      fn1("line", {
        x1: arg49[0],
        y1: arg49[1],
        x2: arg50[0],
        y2: arg50[1],
        class: "bm-dim",
      }),
    );
    for (let local114 of [arg49, arg50])
      local30.append(
        fn1("line", {
          x1: local114[0] - (arg49[1] === arg50[1] ? 0 : 4),
          y1: local114[1] - (arg49[1] === arg50[1] ? 4 : 0),
          x2: local114[0] + (arg49[1] === arg50[1] ? 0 : 4),
          y2: local114[1] + (arg49[1] === arg50[1] ? 4 : 0),
          class: "bm-dim-tick",
        }),
      );
    let local113 = Math.hypot(arg50[0] - arg49[0], arg50[1] - arg49[1]);
    (local113 < 4 && !arg53) ||
      fn15(
        (arg49[0] + arg50[0]) / 2,
        (arg49[1] + arg50[1]) / 2,
        arg52,
        arg53,
        arg49[0] === arg50[0] && local113 > 60,
      );
  }
  function fn17(arg54) {
    let local115 = fn5();
    if (!local115) {
      let [local138, local139] = fn10(local10.minX, local10.minY, arg54),
        [local140, local141] = fn10(local10.maxX, local10.maxY, arg54);
      (fn16(
        [local138, local139 + 26],
        [local140, local139 + 26],
        arg54,
        fn2(local10.w),
      ),
        fn16(
          [local138 - 26, local141],
          [local138 - 26, local139],
          arg54,
          fn2(local10.h),
        ));
      return;
    }
    let local116;
    try {
      local116 = materialCatalog_E(local115);
    } catch {
      return;
    }
    let local117 = local116.map((arg55) => arg55[0]),
      local118 = local116.map((arg56) => arg56[1]),
      local119 = {
        minX: Math.min(...local117),
        maxX: Math.max(...local117),
        minY: Math.min(...local118),
        maxY: Math.max(...local118),
      },
      [local120, local121] = fn10(local115.x, local115.y, arg54),
      fn37 = (arg57, arg58) => {
        (fn3(),
          (local115[arg57] = materialCatalog_J(local115[arg57] + arg58)),
          fn35());
      },
      local122 = local119.minX - local10.minX,
      local123 = local10.maxX - local119.maxX,
      local124 = local119.minY - local10.minY,
      local125 = local10.maxY - local119.maxY,
      [local126] = fn10(local10.minX, 0, arg54),
      [local127] = fn10(local119.minX, 0, arg54),
      [local128] = fn10(local119.maxX, 0, arg54),
      [local129] = fn10(local10.maxX, 0, arg54),
      [, local130] = fn10(0, local10.minY, arg54),
      [, local131] = fn10(0, local119.minY, arg54),
      [, local132] = fn10(0, local119.maxY, arg54),
      [, local133] = fn10(0, local10.maxY, arg54),
      local134 = null,
      local135 = null,
      local136 = null,
      local137 = null;
    for (let local142 of local11.features) {
      if (local142.id === local115.id) continue;
      let local143;
      try {
        local143 = materialCatalog_E(local142);
      } catch {
        continue;
      }
      let local144 = local143.map((arg59) => arg59[0]),
        local145 = local143.map((arg60) => arg60[1]),
        local146 = {
          minX: Math.min(...local144),
          maxX: Math.max(...local144),
          minY: Math.min(...local145),
          maxY: Math.max(...local145),
        },
        local147 =
          Math.min(local119.maxX, local146.maxX) -
            Math.max(local119.minX, local146.minX) >
          -1,
        local148 =
          Math.min(local119.maxY, local146.maxY) -
            Math.max(local119.minY, local146.minY) >
          -1;
      if (local148 && local146.maxX <= local119.minX + 0.1) {
        let local149 = local119.minX - local146.maxX;
        (!local134 || local149 < local134.gap) &&
          (local134 = {
            gap: local149,
            edge: local146.maxX,
          });
      }
      if (local148 && local146.minX >= local119.maxX - 0.1) {
        let local150 = local146.minX - local119.maxX;
        (!local135 || local150 < local135.gap) &&
          (local135 = {
            gap: local150,
            edge: local146.minX,
          });
      }
      if (local147 && local146.maxY <= local119.minY + 0.1) {
        let local151 = local119.minY - local146.maxY;
        (!local136 || local151 < local136.gap) &&
          (local136 = {
            gap: local151,
            edge: local146.maxY,
          });
      }
      if (local147 && local146.minY >= local119.maxY - 0.1) {
        let local152 = local146.minY - local119.maxY;
        (!local137 || local152 < local137.gap) &&
          (local137 = {
            gap: local152,
            edge: local146.minY,
          });
      }
    }
    if (local134) {
      let [local153] = fn10(local134.edge, 0, arg54);
      fn16(
        [local153, local121],
        [local127, local121],
        arg54,
        fn2(local134.gap),
        (arg61) => fn37("x", arg61 - local134.gap),
      );
    } else
      fn16(
        [local126, local121],
        [local127, local121],
        arg54,
        fn2(local122),
        (arg62) => fn37("x", arg62 - local122),
      );
    if (local135) {
      let [local154] = fn10(local135.edge, 0, arg54);
      fn16(
        [local128, local121],
        [local154, local121],
        arg54,
        fn2(local135.gap),
        (arg63) => fn37("x", local135.gap - arg63),
      );
    } else
      fn16(
        [local128, local121],
        [local129, local121],
        arg54,
        fn2(local123),
        (arg64) => fn37("x", local123 - arg64),
      );
    if (local136) {
      let [, local155] = fn10(0, local136.edge, arg54);
      fn16(
        [local120, local155],
        [local120, local131],
        arg54,
        fn2(local136.gap),
        (arg65) => fn37("y", arg65 - local136.gap),
      );
    } else
      fn16(
        [local120, local130],
        [local120, local131],
        arg54,
        fn2(local124),
        (arg66) => fn37("y", arg66 - local124),
      );
    if (local137) {
      let [, local156] = fn10(0, local137.edge, arg54);
      fn16(
        [local120, local132],
        [local120, local156],
        arg54,
        fn2(local137.gap),
        (arg67) => fn37("y", local137.gap - arg67),
      );
    } else
      fn16(
        [local120, local132],
        [local120, local133],
        arg54,
        fn2(local125),
        (arg68) => fn37("y", local125 - arg68),
      );
  }
  function fn18(arg69, arg70, arg71, arg72) {
    local29.querySelector(".bm-inline")?.remove();
    let local157 = appLogger_m("input", {
      type: "number",
      step: "0.5",
      class: "bm-inline",
      value: arg71,
    });
    ((local157.style.left = arg69 - 38 + "px"),
      (local157.style.top = arg70 - 14 + "px"));
    let local158 = false,
      fn38 = (arg73) => {
        if (local158) return;
        local158 = true;
        let local159 = Number(local157.value);
        (local157.parentNode && local157.remove(),
          arg73 &&
            Number.isFinite(local159) &&
            local159 >= 0 &&
            arg72(local159),
          local24.focus());
      };
    (local157.addEventListener("keydown", (arg74) => {
      (arg74.stopPropagation(),
        arg74.key === "Enter" && fn38(true),
        arg74.key === "Escape" && fn38(false));
    }),
      local157.addEventListener("blur", () => fn38(true)),
      local29.append(local157),
      local157.focus(),
      local157.select());
  }
  let fn19 = (arg75) => {
      let local160 = local11.features.filter((arg76) => arg76.depth != null),
        local161 = local11.features.filter((arg77) => arg77.depth == null);
      return arg75.depth != null
        ? "G" + (local160.indexOf(arg75) + 1)
        : "H" + (local161.indexOf(arg75) + 1);
    },
    fn20 = (arg78) =>
      (arg78.type === "circle"
        ? "Ø" + fn2(arg78.w)
        : fn2(arg78.w) + "×" + fn2(arg78.h)) +
      (arg78.depth != null ? " 深" + fn2(arg78.depth) : "");
  function fn21() {
    for (let local162 of local11.features) {
      let local163 = local32.querySelector(
        '.bm-list-row[data-id="' + local162.id + '"] .bm-list-size',
      );
      local163 && (local163.textContent = fn20(local162));
    }
  }
  function fn22(
    arg79,
    arg80,
    arg81,
    {
      min: arg82 = 0,
      step: arg83 = "0.5",
      disabled: arg84 = false,
      syncInputs: arg85 = null,
    } = {},
  ) {
    let local164 = appLogger_m("input", {
      type: "number",
      step: arg83,
      min: String(arg82),
      value: fn2(arg80),
    });
    local164.disabled = arg84;
    let local165 = false,
      fn39 = () => {
        let local166 = local164.value.trim();
        if (local166 === "" || local166 === "-") return;
        let local167 = Number(local166);
        !Number.isFinite(local167) ||
          local167 < arg82 ||
          (local165 || (fn3(), (local165 = true)),
          arg81(local167),
          arg85 && arg85(local167),
          fn14(),
          fn21(),
          fn34());
      };
    return (
      local164.addEventListener("input", fn39),
      local164.addEventListener("change", () => {
        (fn39(), (local165 = false));
      }),
      local164.addEventListener("keydown", (arg86) => {
        (arg86.stopPropagation(),
          arg86.key === "Enter" &&
            (arg86.preventDefault(),
            fn39(),
            (local165 = false),
            local164.blur()));
      }),
      {
        wrap: appLogger_m(
          "label",
          {
            class: "bm-field",
          },
          appLogger_m("span", {
            text: arg79,
          }),
          local164,
        ),
        input: local164,
      }
    );
  }
  function fn23(arg87, arg88, arg89, { disabled: arg90 = [] } = {}) {
    let local168 = appLogger_m("div", {
      class: "bm-seg",
    });
    for (let [local169, local170] of arg87) {
      let local171 = appLogger_m("button", {
        type: "button",
        class: local169 === arg88 ? "active" : "",
        text: local170,
        onclick: () => {
          local169 !== arg88 && arg89(local169);
        },
      });
      ((local171.disabled = arg90.includes(local169)),
        local168.append(local171));
    }
    return local168;
  }
  function fn24() {
    local32.replaceChildren();
    let local172 = fn23(
      [
        ["outline", "外形 / 四角R"],
        ["feature", "孔槽属性"],
      ],
      local13,
      (arg91) => {
        ((local13 = arg91), fn24(), fn7(local14));
      },
    );
    if ((local32.append(local172), local13 === "outline")) {
      if (
        (local32.append(
          appLogger_m("div", {
            class: "bm-side-title",
            text: "板件外形与四角 R 边",
          }),
        ),
        local32.append(
          fn23(
            Object.entries(materialCatalog_y),
            local11.outline.kind || "base",
            (arg92) => {
              (fn3(), (local11.outline.kind = arg92), fn35());
            },
          ),
        ),
        local11.outline.kind !== "ellipse")
      ) {
        let local174 = appLogger_m("div", {
            class: "bm-grid2",
          }),
          local175 =
            local11.outline.kind === "arch-top" ? [0, 1] : [0, 1, 2, 3],
          local176 = new Map();
        for (let local179 of local175) {
          let local180 = fn22(
            value2[local179] + " R",
            local11.outline.radii[local179],
            (arg93) => {
              local11.outline.radii[local179] = materialCatalog_J(arg93);
            },
          );
          (local176.set(local179, local180.input),
            local174.append(local180.wrap));
        }
        let local177 = local175.every(
            (arg94) =>
              local11.outline.radii[arg94] ===
              local11.outline.radii[local175[0]],
          )
            ? local11.outline.radii[local175[0]]
            : 0,
          local178 = fn22("四角统一 R", local177, (arg95) => {
            let local181 = materialCatalog_J(arg95);
            for (let local182 of local175) {
              local11.outline.radii[local182] = local181;
              let local183 = local176.get(local182);
              local183 && (local183.value = fn2(local181));
            }
          });
        if (
          (local174.append(local178.wrap), local11.outline.kind === "arch-top")
        ) {
          let local184 = fn22("拱高 mm", local11.outline.archRise, (arg96) => {
            local11.outline.archRise = materialCatalog_J(
              Math.min(arg96, local10.h - 1),
            );
          });
          local174.append(local184.wrap);
        }
        local32.append(local174);
      }
    } else {
      let local185 = fn5();
      if (local185) {
        let local186 = local185.depth != null;
        local32.append(
          appLogger_m("div", {
            class: "bm-side-title",
            text:
              materialCatalog_x[local185.type].label + " · " + fn19(local185),
          }),
        );
        let [local187, local188] = fn13(local185),
          local189 = appLogger_m("div", {
            class: "bm-grid2",
          });
        (local189.append(
          fn22(
            "X 中心",
            local187,
            (arg97) => {
              local185.x = materialCatalog_J(local10.minX + arg97);
            },
            {
              min: -100000,
            },
          ).wrap,
          fn22(
            "Y 中心",
            local188,
            (arg98) => {
              local185.y = materialCatalog_J(local10.minY + arg98);
            },
            {
              min: -100000,
            },
          ).wrap,
          fn22(
            local185.type === "circle" ? "直径" : "宽",
            local185.w,
            (arg99) => {
              ((local185.w = Math.max(1, materialCatalog_J(arg99))),
                local185.type === "circle" && (local185.h = local185.w));
            },
            {
              min: 1,
            },
          ).wrap,
        ),
          local185.type !== "circle" &&
            local189.append(
              fn22(
                "高",
                local185.h,
                (arg100) => {
                  local185.h = Math.max(1, materialCatalog_J(arg100));
                },
                {
                  min: 1,
                },
              ).wrap,
            ),
          local185.type === "rect" &&
            local189.append(
              fn22("圆角 R", local185.r || 0, (arg101) => {
                local185.r = materialCatalog_J(arg101);
              }).wrap,
            ),
          local185.type !== "circle" &&
            local189.append(
              fn22(
                "旋转 °",
                local185.rotation || 0,
                (arg102) => {
                  local185.rotation = ((Math.round(arg102) % 360) + 360) % 360;
                },
                {
                  min: -360,
                  step: "1",
                },
              ).wrap,
            ),
          local32.append(local189),
          local32.append(
            appLogger_m("div", {
              class: "bm-label",
              text: "加工方式",
            }),
            fn23(
              [
                ["through", "通孔"],
                ["pocket", "铣槽"],
              ],
              local186 ? "pocket" : "through",
              (arg103) => {
                (fn3(),
                  arg103 === "pocket"
                    ? (local185.depth = Math.min(
                        8,
                        Math.max(1, Math.floor(local7 / 2)),
                      ))
                    : delete local185.depth,
                  fn35());
              },
              {
                disabled: local11.material === "acrylic" ? ["pocket"] : [],
              },
            ),
          ),
          local186 &&
            local32.append(
              appLogger_m(
                "div",
                {
                  class: "bm-grid2",
                },
                fn22(
                  "铣槽深度",
                  local185.depth,
                  (arg104) => {
                    local185.depth = Math.max(
                      0.5,
                      Math.round(arg104 * 10) / 10,
                    );
                  },
                  {
                    min: 0.5,
                    step: "0.5",
                  },
                ).wrap,
              ),
            ));
        let local190 = appLogger_m("div", {
          class: "bm-row",
        });
        local190.append(
          appLogger_m("button", {
            type: "button",
            class: "bm-btn",
            text: "水平居中",
            onclick: () => {
              (fn3(),
                (local185.x = materialCatalog_J(local10.minX + local10.w / 2)),
                fn35());
            },
          }),
          appLogger_m("button", {
            type: "button",
            class: "bm-btn",
            text: "垂直居中",
            onclick: () => {
              (fn3(),
                (local185.y = materialCatalog_J(local10.minY + local10.h / 2)),
                fn35());
            },
          }),
        );
        let local191 = appLogger_m("div", {
          class: "bm-row",
        });
        (local191.append(
          appLogger_m("button", {
            type: "button",
            class: "bm-btn",
            text: "复制",
            title: "Ctrl+D",
            onclick: fn26,
          }),
          appLogger_m("button", {
            type: "button",
            class: "bm-btn danger",
            text: "删除",
            title: "Delete",
            onclick: () => fn27(local185.id),
          }),
        ),
          local32.append(local190, local191));
      } else
        local32.append(
          appLogger_m("div", {
            class: "bm-empty",
            text: "点击左侧圆孔 / 方孔 / 铣槽后在板面点选添加，或点选下方清单项。",
          }),
        );
    }
    let local173 = appLogger_m("div", {
      class: "bm-list",
    });
    if (local11.features.length) {
      local173.append(
        appLogger_m("div", {
          class: "bm-label",
          text: "加工清单 · " + local11.features.length,
        }),
      );
      for (let local192 of local11.features) {
        let local193 = appLogger_m("div", {
            class: "bm-list-row" + (local192.id === local12 ? " active" : ""),
            "data-id": local192.id,
          }),
          local194 = appLogger_m(
            "button",
            {
              type: "button",
              class: "bm-list-pick",
              onclick: () => {
                ((local12 = local192.id), (local13 = "feature"), fn35(false));
              },
            },
            appLogger_m("span", {
              class: "bm-list-id",
              text: fn19(local192),
            }),
            appLogger_m("span", {
              text: materialCatalog_x[local192.type].label,
            }),
            appLogger_m("span", {
              class: "bm-list-size",
              text: fn20(local192),
            }),
          ),
          local195 = appLogger_m("button", {
            type: "button",
            class: "bm-list-del",
            title: "删除此项",
            "aria-label": "删除",
            text: "×",
            onclick: (arg105) => {
              (arg105.stopPropagation(), fn27(local192.id));
            },
          });
        (local193.append(local194, local195), local173.append(local193));
      }
    }
    local32.append(local173);
  }
  function fn25(arg106, arg107, arg108) {
    let local196 = arg106 === "groove",
      local197 = local196
        ? {
            type: "rect",
            w: Math.min(200, Math.round(local10.w * 0.6)),
            h: 10,
            r: 0,
            depth: Math.min(8, Math.max(1, Math.floor(local7 / 2))),
          }
        : {
            type: arg106,
            ...value4[arg106],
          },
      local198 = {
        id: fn4(),
        x: materialCatalog_J(arg107),
        y: materialCatalog_J(arg108),
        rotation: 0,
        ...local197,
      };
    (fn3(),
      local11.features.push(local198),
      (local12 = local198.id),
      (local13 = "feature"),
      fn7("select"),
      fn35());
  }
  function fn26() {
    let local199 = fn5();
    if (!local199) return;
    fn3();
    let local200 = {
      ...structuredClone(local199),
      id: fn4(),
      x: materialCatalog_J(local199.x + Math.max(10, local199.w + 10)),
    };
    (local11.features.push(local200),
      (local12 = local200.id),
      (local13 = "feature"),
      fn35());
  }
  function fn27(arg109) {
    let local201 = local11.features.findIndex((arg110) => arg110.id === arg109);
    local201 < 0 ||
      (fn3(),
      local11.features.splice(local201, 1),
      local12 === arg109 &&
        ((local12 =
          local11.features[Math.min(local201, local11.features.length - 1)]
            ?.id || null),
        local12 || (local13 = "outline")),
      fn35());
  }
  function fn28() {
    local12 && fn27(local12);
  }
  function fn29() {
    let local202 = local22.pop();
    if (!local202) return;
    let local203 = JSON.parse(local202);
    (Object.assign(local11, local203),
      local11.features.some((arg111) => arg111.id === local12) ||
        (local12 = null),
      fn35());
  }
  function fn30(arg112, arg113, arg114, arg115) {
    let local204 = 6 / arg115.s;
    local18 = [];
    let local205 = [
        local10.minX + local10.w / 2,
        ...local11.features
          .filter((arg116) => arg116 !== arg112)
          .map((arg117) => arg117.x),
      ],
      local206 = [
        local10.minY + local10.h / 2,
        ...local11.features
          .filter((arg118) => arg118 !== arg112)
          .map((arg119) => arg119.y),
      ],
      local207 = materialCatalog_J(arg113),
      local208 = materialCatalog_J(arg114),
      local209 = local205.find(
        (arg120) => Math.abs(arg120 - arg113) <= local204,
      );
    local209 !== void 0 &&
      ((local207 = local209),
      local18.push({
        axis: "x",
        value: local209,
      }));
    let local210 = local206.find(
      (arg121) => Math.abs(arg121 - arg114) <= local204,
    );
    return (
      local210 !== void 0 &&
        ((local208 = local210),
        local18.push({
          axis: "y",
          value: local210,
        })),
      [local207, local208]
    );
  }
  function fn31(arg122) {
    let local211 = arg122.closest?.(".bm-feature");
    return local211
      ? local11.features.find((arg123) => arg123.id === local211.dataset.id)
      : null;
  }
  (local30.addEventListener("pointerdown", (arg124) => {
    (local24.focus(), local29.querySelector(".bm-inline")?.remove());
    let local212 = fn9(),
      local213 = local30.getBoundingClientRect(),
      local214 = arg124.clientX - local213.left,
      local215 = arg124.clientY - local213.top,
      [local216, local217] = fn11(local214, local215, local212);
    if (
      arg124.button === 1 ||
      arg124.button === 2 ||
      (arg124.button === 0 && arg124.altKey)
    ) {
      ((local17 = {
        kind: "pan",
        sx: arg124.clientX,
        sy: arg124.clientY,
        pan: [...local16],
      }),
        local30.setPointerCapture(arg124.pointerId),
        arg124.preventDefault());
      return;
    }
    let local218 = arg124.target?.dataset?.handle;
    if (local218 && fn5()) {
      let local220 = fn5();
      (fn3(),
        (local17 = {
          kind: "resize",
          handle: local218,
          f: local220,
          moved: false,
        }),
        local30.setPointerCapture(arg124.pointerId),
        arg124.preventDefault());
      return;
    }
    let local219 = fn31(arg124.target);
    if (local219 && local14 === "select") {
      ((local12 = local219.id),
        (local13 = "feature"),
        fn3(),
        (local17 = {
          kind: "move",
          f: local219,
          dx: local219.x - local216,
          dy: local219.y - local217,
          moved: false,
        }),
        local30.setPointerCapture(arg124.pointerId),
        fn35(false));
      return;
    }
    if (local14 !== "select") {
      fn25(local14, local216, local217);
      return;
    }
    ((local12 = null), (local13 = "outline"), fn35(false));
  }),
    local30.addEventListener("pointermove", (arg125) => {
      let local221 = fn9(),
        local222 = local30.getBoundingClientRect(),
        local223 = arg125.clientX - local222.left,
        local224 = arg125.clientY - local222.top,
        [local225, local226] = fn11(local223, local224, local221);
      if (
        ((local31.textContent =
          "X " +
          fn2(local225 - local10.minX) +
          "   Y " +
          fn2(local226 - local10.minY)),
        !local17)
      )
        return;
      if (local17.kind === "pan") {
        ((local16 = [
          local17.pan[0] + arg125.clientX - local17.sx,
          local17.pan[1] + arg125.clientY - local17.sy,
        ]),
          fn14());
        return;
      }
      if (local17.kind === "resize") {
        let local229 = local17.f,
          local230 = (-(Number(local229.rotation) || 0) * Math.PI) / 180,
          local231 = Math.cos(local230),
          local232 = Math.sin(local230),
          local233 = local225 - local229.x,
          local234 = local226 - local229.y,
          local235 = local233 * local231 - local234 * local232,
          local236 = local233 * local232 + local234 * local231;
        if (local17.handle === "radius") {
          let local237 = Math.max(
            2,
            materialCatalog_J(Math.hypot(local233, local234) * 2),
          );
          local237 !== local229.w &&
            ((local229.w = local237),
            (local229.h = local237),
            (local17.moved = true),
            fn14(),
            fn21());
        } else {
          if (local17.handle === "width" || local17.handle === "corner") {
            let local238 = Math.max(
              4,
              materialCatalog_J(Math.abs(local235) * 2),
            );
            local238 !== local229.w &&
              ((local229.w = local238), (local17.moved = true));
          }
          if (local17.handle === "height" || local17.handle === "corner") {
            let local239 = Math.max(
              4,
              materialCatalog_J(Math.abs(local236) * 2),
            );
            local239 !== local229.h &&
              ((local229.h = local239), (local17.moved = true));
          }
          local17.moved && (fn14(), fn21());
        }
        return;
      }
      let [local227, local228] = fn30(
        local17.f,
        local225 + local17.dx,
        local226 + local17.dy,
        local221,
      );
      (local227 !== local17.f.x || local228 !== local17.f.y) &&
        ((local17.f.x = local227),
        (local17.f.y = local228),
        (local17.moved = true),
        fn14());
    }));
  let fn32 = () => {
    if (!local17) return;
    let local240 =
      (local17.kind === "move" || local17.kind === "resize") && local17.moved;
    ((local17.kind === "move" || local17.kind === "resize") &&
      !local17.moved &&
      local22.pop(),
      (local17 = null),
      (local18 = []),
      local240 ? fn35() : fn14());
  };
  (local30.addEventListener("pointerup", fn32),
    local30.addEventListener("pointercancel", fn32),
    local30.addEventListener("contextmenu", (arg126) =>
      arg126.preventDefault(),
    ),
    local30.addEventListener(
      "wheel",
      (arg127) => {
        arg127.preventDefault();
        let local241 = fn9(),
          local242 = local30.getBoundingClientRect(),
          local243 = arg127.clientX - local242.left,
          local244 = arg127.clientY - local242.top,
          [local245, local246] = fn11(local243, local244, local241);
        local15 = Math.max(
          0.4,
          Math.min(40, local15 * (arg127.deltaY < 0 ? 1.15 : 1 / 1.15)),
        );
        let local247 = fn9(),
          [local248, local249] = fn10(local245, local246, local247);
        ((local16 = [
          local16[0] + local243 - local248,
          local16[1] + local244 - local249,
        ]),
          fn14());
      },
      {
        passive: false,
      },
    ),
    local30.addEventListener("dblclick", (arg128) => {
      fn31(arg128.target) || ((local15 = 1), (local16 = [0, 0]), fn14());
    }),
    local24.addEventListener("keydown", (arg129) => {
      if (arg129.target.tagName === "INPUT") return;
      let local250 = fn5(),
        local251 = arg129.key.toLowerCase();
      if ((arg129.ctrlKey || arg129.metaKey) && local251 === "z") {
        (arg129.preventDefault(), fn29());
        return;
      }
      if ((arg129.ctrlKey || arg129.metaKey) && local251 === "d") {
        (arg129.preventDefault(), fn26());
        return;
      }
      if (arg129.key === "Delete" || arg129.key === "Backspace") {
        local250 && (arg129.preventDefault(), fn28());
        return;
      }
      if (arg129.key === "Escape") {
        local14 !== "select"
          ? (fn7("select"), arg129.preventDefault(), arg129.stopPropagation())
          : local250 &&
            ((local12 = null),
            (local13 = "outline"),
            fn35(false),
            arg129.preventDefault(),
            arg129.stopPropagation());
        return;
      }
      if (local250 && arg129.key.startsWith("Arrow")) {
        arg129.preventDefault();
        let local253 = arg129.shiftKey ? 10 : 1;
        (fn3(),
          arg129.key === "ArrowLeft" && (local250.x -= local253),
          arg129.key === "ArrowRight" && (local250.x += local253),
          arg129.key === "ArrowUp" && (local250.y += local253),
          arg129.key === "ArrowDown" && (local250.y -= local253),
          fn35());
        return;
      }
      let local252 = {
        v: "select",
        c: "circle",
        r: "rect",
        s: "slot",
        a: "arch",
        g: "groove",
      };
      !arg129.ctrlKey &&
        !arg129.metaKey &&
        local252[local251] &&
        (arg129.preventDefault(), fn7(local252[local251]));
    }));
  function fn33(arg130, arg131 = true) {
    ((local34.textContent = arg130), local34.classList.toggle("error", arg131));
  }
  function fn34() {
    let local254 = ++local19;
    ((local39.disabled = true),
      local38 && (local38.disabled = true),
      (local20 = null),
      setTimeout(async () => {
        if (!(local254 !== local19 || local21))
          try {
            let { entity: local255 } = await materialCatalog_G(
              arg8,
              structuredClone(local11),
              arg7.doc.state,
            );
            if (local254 !== local19 || local21) return;
            ((local20 = structuredClone(local11)),
              (local39.disabled = false),
              local38 && (local38.disabled = false));
            let local256 = local11.features.filter(
                (arg132) => arg132.depth == null,
              ).length,
              local257 = local11.features.length - local256,
              local258 = local11.outline.radii.filter(
                (arg133) => arg133 > 0,
              ).length,
              local259 =
                local11.outline.kind === "ellipse"
                  ? " · 椭圆外形"
                  : local11.outline.kind === "arch-top"
                    ? " · 拱形顶"
                    : local258
                      ? " · R角 " + local258 + " 处"
                      : "";
            (fn33("通孔 " + local256 + " · 铣槽 " + local257 + local259, false),
              arg7.viewport.previewEntities?.([local255], arg7.doc.state));
          } catch (local260) {
            local254 === local19 &&
              (fn33(local260.message), arg7.viewport.clearPreview?.());
          }
      }, 120));
  }
  ((local39.onclick = async () => {
    if (local20) {
      ((local39.disabled = true), local38 && (local38.disabled = true));
      try {
        (await materialCatalog_H(arg7.doc, arg8.id, local20),
          arg7.doc.select([arg8.id]),
          arg7.ui.message("板件加工已应用，清单与加工图纸同步更新"),
          fn6());
      } catch (local261) {
        (fn33(local261.message),
          (local39.disabled = false),
          local38 && (local38.disabled = false));
      }
    }
  }),
    local38 &&
      (local38.onclick = async () => {
        if (local20) {
          ((local39.disabled = true), (local38.disabled = true));
          try {
            let local262 = arg7.doc.state,
              local263 = [arg8, ...local37],
              local264 = [];
            for (let local265 of local263) {
              let local266 = structuredClone(local20),
                { entity: local267 } = await materialCatalog_G(
                  local265,
                  local266,
                  local262,
                );
              local264.push({
                id: local265.id,
                next: local267,
              });
            }
            if (arg7.doc.state !== local262)
              throw Error("工程已变化，请重新同步");
            (arg7.doc.transact(
              "批量同步板件加工（" + local264.length + " 块）",
              (arg134) => {
                for (let { id: local268, next: local269 } of local264) {
                  let local270 = arg134.entities.findIndex(
                    (arg135) => arg135.id === local268,
                  );
                  local270 >= 0 && (arg134.entities[local270] = local269);
                }
              },
            ),
              arg7.doc.select(local264.map((arg136) => arg136.id)),
              arg7.ui.message(
                "已将当前加工同步到全部 " + local264.length + " 块同尺寸板件",
              ),
              fn6());
          } catch (local271) {
            (fn33(local271.message),
              (local39.disabled = false),
              (local38.disabled = false));
          }
        }
      }));
  function fn35(arg137 = true) {
    (fn8(), fn24(), fn14(), fn7(local14), arg137 && fn34());
  }
  return (
    fn7("select"),
    requestAnimationFrame(() => {
      (fn35(), local24.focus());
    }),
    new ResizeObserver(() => {
      local21 || fn14();
    }).observe(local29),
    local41
  );
}
export {
  openBoardMachiningDialog_2 as openBoardMachiningDialog,
  selectedMachinableBoard_2 as selectedMachinableBoard,
};
