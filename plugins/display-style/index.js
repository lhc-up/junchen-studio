import { a as _0x2e91f7 } from "../../dist/chunks/chunk-2KLQTHXI.js";
import { m as _0x22b5c0 } from "../../dist/chunks/chunk-XMH4N5LU.js";
import "../../dist/chunks/chunk-EI7TSDDX.js";
import "../../dist/chunks/chunk-T7GLXWM6.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
function k(_0x69172a) {
  return (
    _0x69172a["registerCommand"]({
      id: "display.settings",
      label: "背景\x20/\x20边线\x20/\x20阴影",
      execute: () => {
        document["querySelector"]("#display-settings")?.["remove"]();
        let _0x5e0f3b = _0x22b5c0(
            "section",
            { id: "display-settings", class: "display-settings" },
            _0x22b5c0(
              "header",
              {},
              _0x22b5c0("strong", { text: "设置\x20·\x20操作与显示" }),
              _0x22b5c0("button", { text: "关闭", onclick: () => _0x5e0f3b["remove"]() }),
            ),
          ),
          _0x275439 = _0x22b5c0("div", { class: "style-fields" });
        _0x5e0f3b["append"](_0x275439);
        let _0x5752b7 = [
            ["autosaveEnabled", "自动保存恢复副本", "checkbox"],
            ["autosaveMinutes", "保存间隔（分钟）", "number", 0x1, 0x5a0, 0x1],
            ["orbitSpeed", "镜头旋转速度", "range", 0.05, 0x2, 0.05],
            ["wheelZoomSpeed", "滚轮缩放速度", "range", 0.1, 0x2, 0.1],
            ["profileSnapDistance", "型材吸附距离\x20mm", "range", 0x0, 0x14, 0x5],
            ["background", "背景颜色", "color"],
            ["edges", "显示边线", "checkbox"],
            ["edgeColor", "边线颜色", "color"],
            ["edgeOpacity", "边线深浅", "range", 0x0, 0x1, 0.05],
            ["grid", "显示辅助网格", "checkbox"],
            ["gridSpacingMm", "网格间距\x20mm", "number", 0x1, 0x3e8, 0x1],
            ["shadows", "显示阴影", "checkbox"],
            ["hour", "太阳时", "range", 0x0, 0x18, 0.25],
            ["day", "日期（年内天数）", "range", 0x1, 0x16d, 0x1],
            ["latitude", "参考纬度", "range", -0x55, 0x55, 0x1],
            ["light", "亮部", "range", 0x0, 0x64, 0x1],
            ["dark", "暗部亮度", "range", 0x0, 0x64, 0x1],
            ["sunShading", "使用太阳着色", "checkbox"],
            ["onFaces", "投影到模型", "checkbox"],
            ["onGround", "投影到地面", "checkbox"],
          ],
          _0x3d4eeb = () => {
            _0x275439["replaceChildren"]();
            let _0xed8a2a = _0x69172a["view"]["style"]();
            for (let [
              _0x18c702,
              _0x31d4fa,
              _0x539c26,
              _0xc282d4,
              _0x1d71f7,
              _0x20da32,
            ] of _0x5752b7) {
              let _0x28187e = _0x22b5c0("input", {
                  type: _0x539c26,
                  "data-style": _0x18c702,
                  "aria-label": _0x31d4fa,
                  min: _0xc282d4,
                  max: _0x1d71f7,
                  step: _0x20da32,
                }),
                _0x5438ea = _0x22b5c0("output");
              _0x539c26 === "checkbox"
                ? (_0x28187e["checked"] = _0xed8a2a[_0x18c702])
                : (_0x28187e["value"] = _0xed8a2a[_0x18c702]);
              let _0x6d9a6f = () =>
                _0x18c702 === "hour"
                  ? String(Math["floor"](+_0x28187e["value"]))["padStart"](0x2, "0") +
                    ":" +
                    String(Math["round"]((+_0x28187e["value"] % 0x1) * 0x3c))["padStart"](0x2, "0")
                  : _0x18c702 === "day"
                    ? new Date(Date["UTC"](0x7e9, 0x0, +_0x28187e["value"]))
                        ["toISOString"]()
                        ["slice"](0x5, 0xa)
                    : _0x28187e["value"];
              _0x539c26 === "range" && (_0x5438ea["textContent"] = _0x6d9a6f());
              let _0xf6fb3d = () => {
                let _0x46cb20 =
                  _0x539c26 === "checkbox"
                    ? _0x28187e["checked"]
                    : _0x539c26 === "color"
                      ? _0x28187e["value"]
                      : Number(_0x28187e["value"]);
                (_0x69172a["view"]["setStyle"]({ [_0x18c702]: _0x46cb20 }),
                  _0x539c26 === "range" && (_0x5438ea["textContent"] = _0x6d9a6f()));
              };
              (_0x18c702 === "gridSpacingMm"
                ? (_0x28187e["onchange"] = _0xf6fb3d)
                : (_0x28187e["oninput"] = _0xf6fb3d),
                _0x275439["append"](
                  _0x22b5c0(
                    "label",
                    {},
                    _0x22b5c0("span", { text: _0x31d4fa }),
                    _0x28187e,
                    _0x5438ea,
                  ),
                ));
            }
          };
        (_0x5e0f3b["append"](
          _0x22b5c0("p", {
            class: "muted",
            text: "旋转速度默认\x200.35\x20倍，滚轮缩放速度默认\x200.5\x20倍；网格间距默认\x2050\x20mm，缩放与平移不会改格距。吸附精度独立于网格；吸附距离为毫米，0\x20关闭面贴合。型材长度按0.5\x20mm规范。默认每30分钟保存恢复副本；正式工程由“保存”写入。",
          }),
          _0x22b5c0("button", {
            class: "wide",
            text: "恢复默认设置",
            onclick: () => {
              (_0x69172a["view"]["setStyle"](_0x2e91f7), _0x3d4eeb());
            },
          }),
        ),
          document["querySelector"]("#viewport")["append"](_0x5e0f3b),
          _0x3d4eeb());
      },
    }),
    () => document["querySelector"]("#display-settings")?.["remove"]()
  );
}
export { k as activate };
