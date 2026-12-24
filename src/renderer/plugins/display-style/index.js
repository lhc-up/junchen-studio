// 内置插件：display-style · 背景与阴影 v0.2.0
// 职责：灰底线面风格、边线开关、太阳时 / 日期、明暗及地面 / 模型阴影。
// 依赖：无；API 契约见 docs/plugin-api.md

import { DEFAULT_DISPLAY_SETTINGS as displaySettings_DEFAULT_DISPLAY_SETTINGS } from "../../modules/core/display-settings.js";
import { m as appLogger_m } from "../../modules/core/app-logger.js";
import "../../modules/core/report-styles.js";
import "../../modules/core/dialog-utils.js";
import "../../modules/core/internal-export-helper.js";
function activate_2(arg1) {
  return (
    arg1.registerCommand({
      id: "display.settings",
      label: "背景 / 边线 / 阴影",
      execute: () => {
        document.querySelector("#display-settings")?.remove();
        let local1 = appLogger_m(
            "section",
            {
              id: "display-settings",
              class: "display-settings",
            },
            appLogger_m(
              "header",
              {},
              appLogger_m("strong", {
                text: "设置 · 操作与显示",
              }),
              appLogger_m("button", {
                text: "关闭",
                onclick: () => local1.remove(),
              }),
            ),
          ),
          local2 = appLogger_m("div", {
            class: "style-fields",
          });
        local1.append(local2);
        let local3 = [
            ["autosaveEnabled", "自动保存恢复副本", "checkbox"],
            ["autosaveMinutes", "保存间隔（分钟）", "number", 1, 1440, 1],
            ["orbitSpeed", "镜头旋转速度", "range", 0.05, 2, 0.05],
            ["wheelZoomSpeed", "滚轮缩放速度", "range", 0.1, 2, 0.1],
            ["profileSnapDistance", "型材吸附距离 mm", "range", 0, 20, 5],
            ["background", "背景颜色", "color"],
            ["edges", "显示边线", "checkbox"],
            ["edgeColor", "边线颜色", "color"],
            ["edgeOpacity", "边线深浅", "range", 0, 1, 0.05],
            ["grid", "显示辅助网格", "checkbox"],
            ["gridSpacingMm", "网格间距 mm", "number", 1, 1000, 1],
            ["shadows", "显示阴影", "checkbox"],
            ["hour", "太阳时", "range", 0, 24, 0.25],
            ["day", "日期（年内天数）", "range", 1, 365, 1],
            ["latitude", "参考纬度", "range", -85, 85, 1],
            ["light", "亮部", "range", 0, 100, 1],
            ["dark", "暗部亮度", "range", 0, 100, 1],
            ["sunShading", "使用太阳着色", "checkbox"],
            ["onFaces", "投影到模型", "checkbox"],
            ["onGround", "投影到地面", "checkbox"],
          ],
          fn1 = () => {
            local2.replaceChildren();
            let local4 = arg1.view.style();
            for (let [
              local5,
              local6,
              local7,
              local8,
              local9,
              local10,
            ] of local3) {
              let local11 = appLogger_m("input", {
                  type: local7,
                  "data-style": local5,
                  "aria-label": local6,
                  min: local8,
                  max: local9,
                  step: local10,
                }),
                local12 = appLogger_m("output");
              local7 === "checkbox"
                ? (local11.checked = local4[local5])
                : (local11.value = local4[local5]);
              let fn2 = () =>
                local5 === "hour"
                  ? String(Math.floor(+local11.value)).padStart(2, "0") +
                    ":" +
                    String(Math.round((+local11.value % 1) * 60)).padStart(
                      2,
                      "0",
                    )
                  : local5 === "day"
                    ? new Date(Date.UTC(2025, 0, +local11.value))
                        .toISOString()
                        .slice(5, 10)
                    : local11.value;
              local7 === "range" && (local12.textContent = fn2());
              let fn3 = () => {
                let local13 =
                  local7 === "checkbox"
                    ? local11.checked
                    : local7 === "color"
                      ? local11.value
                      : Number(local11.value);
                (arg1.view.setStyle({
                  [local5]: local13,
                }),
                  local7 === "range" && (local12.textContent = fn2()));
              };
              (local5 === "gridSpacingMm"
                ? (local11.onchange = fn3)
                : (local11.oninput = fn3),
                local2.append(
                  appLogger_m(
                    "label",
                    {},
                    appLogger_m("span", {
                      text: local6,
                    }),
                    local11,
                    local12,
                  ),
                ));
            }
          };
        (local1.append(
          appLogger_m("p", {
            class: "muted",
            text: "旋转速度默认 0.35 倍，滚轮缩放速度默认 0.5 倍；网格间距默认 50 mm，缩放与平移不会改格距。吸附精度独立于网格；吸附距离为毫米，0 关闭面贴合。型材长度按0.5 mm规范。默认每30分钟保存恢复副本；正式工程由“保存”写入。",
          }),
          appLogger_m("button", {
            class: "wide",
            text: "恢复默认设置",
            onclick: () => {
              (arg1.view.setStyle(displaySettings_DEFAULT_DISPLAY_SETTINGS),
                fn1());
            },
          }),
        ),
          document.querySelector("#viewport").append(local1),
          fn1());
      },
    }),
    () => document.querySelector("#display-settings")?.remove()
  );
}
export { activate_2 as activate };
