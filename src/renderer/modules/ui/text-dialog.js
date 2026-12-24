// 模块：text-dialog
// 职责：3D 文字对话框（字体、内容、对齐）
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  TEXT_FONT_PRESETS as textGeometry_TEXT_FONT_PRESETS,
  DEFAULT_TEXT_OPTIONS as textGeometry_DEFAULT_TEXT_OPTIONS,
  normalizeTextOptions as textGeometry_normalizeTextOptions,
  buildText3DGeometry as textGeometry_buildText3DGeometry,
} from "./text-geometry.js";
import { m as appLogger_m } from "../core/app-logger.js";
import "../core/report-styles.js";
import "../core/dialog-utils.js";
import { Wb as geometryCore_Wb } from "../geometry/geometry-core.js";
import "../core/number-validation.js";
import "../materials/material-catalog.js";
import "../geometry/model-transforms.js";
import "../materials/material-assets.js";
import "../core/internal-export-helper.js";
var TEXT_STYLE_PRESETS = [
  {
    id: "aluminum-white",
    label: "铝合金 · 白色喷涂（招牌常用）",
  },
  {
    id: "aluminum-black",
    label: "铝合金 · 黑色阳极",
  },
  {
    id: "aluminum-natural",
    label: "铝合金 · 本色",
  },
  {
    id: "steel-polished",
    label: "钢 · 拉丝金属",
  },
  {
    id: "acrylic-clear",
    label: "亚克力 · 透明",
  },
  {
    id: "marine-plywood-mp-wd-01",
    label: "海洋板 · 白桦 MP-WD-01",
  },
  {
    id: "marine-plywood-mp-wd-11",
    label: "海洋板 · 柚木 MP-WD-11",
  },
  {
    id: "marine-plywood-mp-wd-06",
    label: "海洋板 · 浅纹胡桃 MP-WD-06",
  },
  {
    id: "marine-plywood-mp-bk-01",
    label: "海洋板 · 玄墨黑 MP-BK-01",
  },
];
async function openTextDialog_2(app, editingEntity = null) {
  let local1 = editingEntity
      ? app.doc.state.definitions[editingEntity.componentId]
      : null,
    local2 = textGeometry_normalizeTextOptions(
      local1?.textSpec || textGeometry_DEFAULT_TEXT_OPTIONS,
    ),
    local3 = editingEntity?.materialId || "aluminum-white",
    local4 = appLogger_m("div", {
      class: "help",
    }),
    local5 = appLogger_m("form"),
    local6 = appLogger_m("p", {
      class: "muted",
      text: "内置字体均采用 SIL OFL 1.1 协议，可免费商用；生成后可用右侧「材质 / 贴图」或油漆桶（G）赋予任意木纹、亚克力、金属或自定义颜色。",
    }),
    local7 = appLogger_m("textarea", {
      rows: 3,
      required: "",
      placeholder: "输入需要生成的 3D 文字（支持多行换行）",
      style:
        "width:100%;box-sizing:border-box;font-family:inherit;resize:vertical;padding:6px 8px;",
    });
  local7.value = local2.text;
  let local8 = appLogger_m("select", {
    "aria-label": "免费商用字体",
  });
  for (let local23 of textGeometry_TEXT_FONT_PRESETS)
    local8.append(
      appLogger_m("option", {
        value: local23.id,
        text: local23.name + " · " + local23.tag + "（免费商用）",
      }),
    );
  local8.value = local2.fontId;
  let local9 = appLogger_m("input", {
      type: "number",
      min: "10",
      max: "2000",
      step: "1",
      required: "",
      value: String(local2.sizeMm),
    }),
    local10 = appLogger_m("input", {
      type: "number",
      min: "1",
      max: "300",
      step: "0.5",
      required: "",
      value: String(local2.depthMm),
    }),
    local11 = appLogger_m("input", {
      type: "number",
      min: "0",
      max: "10",
      step: "0.5",
      required: "",
      value: String(local2.bevelMm),
    }),
    local12 = appLogger_m("input", {
      type: "number",
      min: "-50",
      max: "200",
      step: "1",
      required: "",
      value: String(local2.letterSpacingMm),
    }),
    local13 = appLogger_m("input", {
      type: "number",
      min: "0.9",
      max: "3",
      step: "0.05",
      required: "",
      value: String(local2.lineHeight),
    }),
    local14 = appLogger_m(
      "select",
      {
        "aria-label": "多行对齐",
      },
      appLogger_m("option", {
        value: "center",
        text: "居中对齐",
      }),
      appLogger_m("option", {
        value: "left",
        text: "左对齐",
      }),
      appLogger_m("option", {
        value: "right",
        text: "右对齐",
      }),
    );
  local14.value = local2.align;
  let local15 = appLogger_m(
    "select",
    {
      "aria-label": "摆放朝向",
    },
    appLogger_m("option", {
      value: "standing",
      text: "立放（广告牌 / 门头正面）",
    }),
    appLogger_m("option", {
      value: "flat",
      text: "平放（桌面 / 台面顶面）",
    }),
  );
  local15.value = local2.orientation;
  let local16 = appLogger_m("select", {
      "aria-label": "初始材质",
    }),
    local17 = app.materials?.list?.() || [],
    local18 = new Set();
  for (let local24 of TEXT_STYLE_PRESETS)
    (local16.append(
      appLogger_m("option", {
        value: local24.id,
        text: local24.label,
      }),
    ),
      local18.add(local24.id));
  if (local3 && !local18.has(local3)) {
    let local25 = local17.find((arg3) => arg3.id === local3);
    local16.append(
      appLogger_m("option", {
        value: local3,
        text: local25?.name || local3,
      }),
    );
  }
  local16.value = local3;
  let fn1 = (arg4, arg5) =>
      appLogger_m(
        "label",
        {},
        appLogger_m("span", {
          text: arg4,
        }),
        arg5,
      ),
    local19 = appLogger_m("div", {
      style:
        "display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;margin-top:8px;",
    });
  (local19.append(
    fn1("字高 (mm)", local9),
    fn1("厚度 (mm)", local10),
    fn1("边缘倒角 (mm)", local11),
    fn1("字间距 (mm)", local12),
    fn1("行距倍数", local13),
    fn1("多行对齐", local14),
    fn1("摆放朝向", local15),
    fn1("初始材质", local16),
  ),
    local5.append(
      appLogger_m(
        "label",
        {
          style: "display:block;margin-bottom:8px;",
        },
        appLogger_m("span", {
          text: "文字内容（支持回车换行）",
          style: "display:block;margin-bottom:4px;",
        }),
        local7,
      ),
      appLogger_m(
        "label",
        {
          style: "display:block;margin-bottom:8px;",
        },
        appLogger_m("span", {
          text: "字体（全部免费商用 · SIL OFL 1.1）",
          style: "display:block;margin-bottom:4px;",
        }),
        local8,
      ),
      local19,
    ),
    local4.append(local6, local5));
  let local20 = false,
    local21 = app.ui.dialog(
      editingEntity ? "编辑 3D 文字" : "生成 3D 文字",
      local4,
      {
        width: 520,
        buttons: [
          {
            label: "取消",
            run: (arg6) => arg6.close(),
          },
          {
            label: editingEntity ? "更新 3D 文字" : "生成 3D 文字",
            primary: true,
            run: () => local5.requestSubmit(),
          },
        ],
      },
    ),
    local22 = local21.querySelector(".dialog-buttons .primary");
  return (
    (local5.onsubmit = async (arg7) => {
      if ((arg7.preventDefault(), local20 || !local5.reportValidity())) return;
      if (!local7.value.trim()) {
        local6.textContent = "请输入至少一个字符。";
        return;
      }
      ((local20 = true),
        (local22.disabled = true),
        (local22.textContent = "正在生成立体轮廓…"));
      try {
        let local26 = textGeometry_normalizeTextOptions({
            text: local7.value,
            fontId: local8.value,
            sizeMm: Number(local9.value),
            depthMm: Number(local10.value),
            bevelMm: Number(local11.value),
            letterSpacingMm: Number(local12.value),
            lineHeight: Number(local13.value),
            align: local14.value,
            orientation: local15.value,
          }),
          local27 = await textGeometry_buildText3DGeometry(local26),
          local28 = local16.value || "aluminum-white";
        if (editingEntity)
          (app.doc.transact("编辑 3D 文字", (arg8) => {
            let local29 = arg8.entities.find(
              (arg9) => arg9.id === editingEntity.id,
            );
            if (!local29) throw Error("该 3D 文字已不存在");
            ((arg8.definitions[local27.id] = local27),
              (local29.componentId = local27.id),
              (local29.name = local27.name),
              (local29.materialId = local28));
          }),
            app.doc.select([editingEntity.id]),
            app.ui.message(
              "已更新 3D 文字（" +
                local27.bounds.size
                  .map((arg10) => Math.round(arg10))
                  .join(" × ") +
                " mm）",
            ));
        else {
          let local30 = app.viewport?.controls?.target,
            local31 = Number.isFinite(local30?.x) ? Math.round(local30.x) : 0,
            local32 = Number.isFinite(local30?.y) ? Math.round(local30.y) : 0,
            local33 = Number.isFinite(local30?.z)
              ? Math.max(0, Math.round(local30.z))
              : 0,
            local34 = geometryCore_Wb("component", {
              componentId: local27.id,
              name: local27.name,
              position: [local31, local32, local33],
              materialId: local28,
            });
          (app.doc.transact("生成 3D 文字", (arg11) => {
            ((arg11.definitions[local27.id] = local27),
              arg11.entities.push(local34));
          }),
            app.doc.select([local34.id]),
            app.ui.message(
              "已生成 3D 文字（" +
                local27.bounds.size
                  .map((arg12) => Math.round(arg12))
                  .join(" × ") +
                " mm），可按 M 移动或用材质面板/油漆桶(G)附材质",
            ));
        }
        local21.close();
      } catch (local35) {
        local6.textContent = "生成失败：" + (local35?.message || local35);
      } finally {
        ((local20 = false),
          (local22.disabled = false),
          (local22.textContent = editingEntity
            ? "更新 3D 文字"
            : "生成 3D 文字"));
      }
    }),
    local21
  );
}
export { openTextDialog_2 as openTextDialog };
