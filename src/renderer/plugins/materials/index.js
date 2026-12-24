// 内置插件：materials · 材质与贴图 v0.1.0
// 职责：为型材、配件和板材分配工程内材质；贴图按内容哈希保存，不依赖外部绝对路径。
// 依赖：modeling；API 契约见 docs/plugin-api.md

import {
  MARINE_PLYWOOD_TEXTURE_ASSET as materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET,
  getFlutedAcrylicAxis as materialAssets_getFlutedAcrylicAxis,
  resolveMaterialSwatchDataUrl as materialAssets_resolveMaterialSwatchDataUrl,
} from "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
function fn1(arg1) {
  let local1 = arg1.viewport.app.doc.state,
    local2 = arg1.document.selection();
  return local1.entities.filter((arg2) => local2.includes(arg2.id));
}
function fn2(arg3, arg4) {
  let local3 = document.createElement("input");
  ((local3.type = "file"),
    (local3.accept = "image/png,image/jpeg,image/webp,image/gif,image/bmp"),
    (local3.onchange = async () => {
      let local4 = local3.files?.[0];
      if (local4)
        try {
          let local5 = await arg3.materials.importTexture(
            new Uint8Array(await local4.arrayBuffer()),
            local4.type,
            local4.name,
          );
          (arg3.materials.attachTexture(arg4, local5),
            arg3.ui.message(
              "贴图已保存到工程资产层：" + local5.slice(0, 12) + "…",
            ),
            arg3.ui.refresh());
        } catch (local6) {
          arg3.ui.message(local6.message, true);
        }
    }),
    local3.click());
}
function activate_2(arg5) {
  let local7 = null,
    local8,
    local9 = "",
    local10 = "木作",
    local11 = "",
    local12 = null,
    local13 = "",
    local14 = false;
  (arg5.registerCommand({
    id: "material.panel",
    label: "材质 / 贴图",
    execute: () => {
      arg5.viewport.app.materialRail
        ? arg5.viewport.app.materialRail.open()
        : arg5.ui.message("材质面板位于左侧快捷栏。");
    },
  }),
    arg5.registerContextAction({
      id: "material.panel",
      label: "材质 / 贴图",
    }));
  let local15 = {
    id: "materials",
    title: "材质 / 贴图",
    render(arg6, arg7) {
      local7 = arg6;
      let local16 = arg5.viewport.app.materialRail;
      (local16 &&
        !local14 &&
        ((local14 = true),
        local16.onCategory?.((arg8) => {
          ((local10 = arg8),
            (local11 = ""),
            local7?.isConnected && local15.render(local7));
        })),
        local16?.activeCategory && (local10 = local16.activeCategory()),
        arg6.replaceChildren());
      let local17 = arg5.viewport.app.doc.state,
        local18 = fn1(arg5),
        local19 = local18
          .map((arg9) => arg9.id + ":" + (arg9.materialId || ""))
          .sort()
          .join("|");
      (local19 !== local9 && ((local8 = void 0), (local9 = local19)),
        arg7 !== void 0 && (local8 = arg7));
      let local20 = arg5.materials.list(),
        local21 = local18.map((arg10) => arg10.materialId || ""),
        local22 =
          local8 !== void 0
            ? local8
            : (local21.length && local21.every((arg11) => arg11 === local21[0])
                ? local21[0]
                : "") ||
              arg5.materials.current() ||
              "",
        local23 =
          local20.find((arg12) => arg12.id === local22) ||
          local20.find((arg13) => arg13.id === "aluminum-natural");
      local13 !== local23?.id &&
        ((local13 = local23?.id || ""),
        (local12 = {
          hex: local23?.color || "#e6e6e2",
          opacity: Math.round((local23?.opacity ?? 1) * 100),
        }));
      let fn3 = (arg14) => {
          let local39 = arg14.baseMaterialId || arg14.id;
          return local39.startsWith("aluminum-")
            ? "铝型材"
            : local39.startsWith("acrylic-")
              ? "亚克力"
              : local39.startsWith("glass-")
                ? "玻璃"
                : local39.startsWith("wood-") || local39 === "marine-plywood"
                  ? "木作"
                  : "其他 / 自定义";
        },
        local24 = document.createElement("div");
      local24.className = "material-cards";
      for (let local40 of [
        "木作",
        "铝型材",
        "亚克力",
        "玻璃",
        "其他 / 自定义",
        "颜色",
      ]) {
        let local41 = document.createElement("button");
        ((local41.type = "button"),
          (local41.textContent = local40),
          (local41.className =
            "material-category" + (local10 === local40 ? " active" : "")),
          (local41.onclick = () => {
            ((local10 = local40), (local11 = ""), local15.render(arg6));
          }),
          local24.append(local41));
      }
      let fn4 = (arg15) =>
          arg15.id === "marine-plywood" ||
          arg15.baseMaterialId === "marine-plywood"
            ? "海洋板"
            : arg15.name.split(" · ")[0],
        local25 = local20.filter((arg16) => fn3(arg16) === local10),
        local26 = [...new Set(local25.map(fn4))];
      local26.includes(local11) || (local11 = local26[0] || "");
      let local27 = document.createElement("div");
      local27.className = "material-subgroups";
      for (let local42 of local26) {
        let local43 = document.createElement("button");
        ((local43.type = "button"),
          (local43.textContent = local42),
          (local43.className = local11 === local42 ? "active" : ""),
          (local43.onclick = () => {
            ((local11 = local42), local15.render(arg6));
          }),
          local27.append(local43));
      }
      let local28 = document.createElement("div");
      local28.className = "material-cards material-options";
      let local29 = local25.filter((arg17) => fn4(arg17) === local11);
      for (let local44 of local29) {
        let local45 = document.createElement("button");
        ((local45.type = "button"),
          (local45.className =
            "material-option" + (local22 === local44.id ? " active" : "")),
          local45.setAttribute(
            "aria-pressed",
            local22 === local44.id ? "true" : "false",
          ));
        let local46 = document.createElement("span");
        local46.className = "material-swatch";
        let local47 =
            local44.textureHash &&
            (arg5.materials.assetUrl(local44.textureHash) ||
              (local44.id === "marine-plywood" &&
                "data:" +
                  materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.mime +
                  ";base64," +
                  materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.data)),
          local48 = materialAssets_getFlutedAcrylicAxis(local44),
          local49 = materialAssets_resolveMaterialSwatchDataUrl(
            local44,
            (arg18) => {
              local46.style.background = 'url("' + arg18 + '") center / cover';
            },
          );
        local46.style.background = local48
          ? "repeating-linear-gradient(" +
            (local48 === "x" ? "0deg" : "90deg") +
            ", #e8f7fb 0 2px, #8faebc 3px, #fff 4px, #e8f7fb 5px)"
          : local49
            ? 'url("' + local49 + '") center / cover'
            : local44.baseMaterialId === "marine-plywood" &&
                local44.id !== "marine-plywood"
              ? local44.color
              : local47
                ? 'url("' + local47 + '") center / cover'
                : local44.color;
        let local50 = document.createElement("span");
        ((local50.textContent =
          local44.name.split(" · ").slice(1).join(" · ") || local44.name),
          local45.append(local46, local50),
          (local45.onclick = () => {
            (arg5.materials.select(local44.id),
              (local8 = local44.id),
              arg5.tools.activate("paint"),
              arg5.ui.message(
                "已选择 " + local44.name + "；连续点击模型上色，Esc 退出",
              ),
              local15.render(arg6, local44.id));
          }),
          local28.append(local45));
      }
      if (local10 === "亚克力" || local10 === "玻璃") {
        let local51 = local20.find(
            (arg19) =>
              arg19.id ===
              (local10 === "亚克力"
                ? materialAssets_getFlutedAcrylicAxis(local23)
                  ? local23.baseMaterialId || local23.id
                  : "acrylic-clear"
                : "glass-clear"),
          ),
          local52 = document.createElement("label");
        ((local52.className = "material-tint-choice"),
          (local52.textContent = "自定颜色"));
        let local53 = document.createElement("input");
        local53.type = "color";
        let local54 = local20.find((arg20) => arg20.id === local22);
        ((local53.value =
          local54?.baseMaterialId === local51.id
            ? local54.color
            : local51.color),
          local53.setAttribute("aria-label", "自定" + local10 + "颜色"),
          (local53.title = "选择" + local10 + "颜色，保持原透明度"),
          (local53.onchange = async () => {
            try {
              local53.disabled = true;
              let {
                  id: local56,
                  name: local57,
                  ...local58
                } = {
                  ...local51,
                  baseMaterialId: local51.id,
                  color: local53.value,
                },
                local59 = await crypto.subtle.digest(
                  "SHA-256",
                  new TextEncoder().encode(JSON.stringify(local58)),
                ),
                local60 = [...new Uint8Array(local59)]
                  .slice(0, 16)
                  .map((arg21) => arg21.toString(16).padStart(2, "0"))
                  .join(""),
                local61 = "user-color-" + local60;
              (arg5.materials.register({
                ...local58,
                id: local61,
                name:
                  local10 +
                  " · " +
                  local53.value.toUpperCase() +
                  " · " +
                  Math.round(local51.opacity * 100) +
                  "% 不透明",
              }),
                arg5.materials.select(local61),
                arg5.tools.activate("paint"),
                arg5.ui.message(
                  "已选择" + local10 + "颜色；连续点击模型上色，Esc 退出",
                ),
                local15.render(arg6, local61));
            } catch (local62) {
              arg5.ui.message(local62.message, true);
            } finally {
              local53.disabled = false;
            }
          }),
          local52.append(local53));
        let local55 = local29.findIndex((arg22) => arg22.id === local51.id);
        local55 >= 0 &&
          local28.insertBefore(local52, local28.children[local55 + 1] || null);
      }
      let local30 = document.createElement("select");
      (local30.setAttribute("aria-label", "当前材质"), (local30.hidden = true));
      for (let local63 of local20) {
        let local64 = document.createElement("option");
        ((local64.value = local63.id),
          (local64.textContent = local63.name),
          local30.append(local64));
      }
      local30.value = local22 || "";
      let local31 = document.createElement("button");
      ((local31.textContent = "应用到选中对象"),
        (local31.disabled = !local18.length),
        (local31.onclick = () => {
          try {
            let local65 = fn1(arg5).map((arg23) => arg23.id);
            if (local30.value) {
              let local66 = arg5.materials.get(local30.value),
                local67 = local66.baseMaterialId || local66.id,
                local68 =
                  !!materialAssets_getFlutedAcrylicAxis(local66) ||
                  local67.startsWith("acrylic-") ||
                  local67.startsWith("glass-");
              for (let local69 of fn1(arg5)) {
                let local70 = local17.definitions?.[local69.componentId];
                if (local68 && (local70?.doorSpec || local70?.drawerSpec)) {
                  let local71 = local70.meshData?.parts || [],
                    local72 = false;
                  for (let [local73, local74] of local71.entries())
                    local74.material === "acrylic" &&
                      (arg5.materials.assign(
                        [local69.id],
                        local30.value,
                        local73,
                      ),
                      (local72 = true));
                  local72 || arg5.materials.assign([local69.id], local30.value);
                } else arg5.materials.assign([local69.id], local30.value);
              }
              arg5.ui.message("已应用材质：" + local30.value);
            } else
              (arg5.materials.clear(local65),
                arg5.ui.message("已恢复对象原色"));
            arg5.ui.refresh();
          } catch (local75) {
            arg5.ui.message(local75.message, true);
          }
        }));
      let local32 = document.createElement("button");
      ((local32.textContent = "恢复对象原色"),
        (local32.disabled =
          !local18.length ||
          !local18.some((arg24) => arg24.materialId || arg24.partMaterials)),
        (local32.onclick = () => {
          try {
            (arg5.materials.clear(fn1(arg5).map((arg25) => arg25.id)),
              arg5.ui.message("已恢复对象原色"),
              arg5.ui.refresh());
          } catch (local76) {
            arg5.ui.message(local76.message, true);
          }
        }));
      let local33 = document.createElement("button");
      ((local33.textContent = "导入贴图并绑定"),
        (local33.disabled =
          !local30.value ||
          !!materialAssets_getFlutedAcrylicAxis(
            arg5.materials.get(local30.value),
          )),
        (local33.onclick = () => fn2(arg5, local30.value)));
      let fn5 = (arg26) => {
        let local77 = document.createElement("strong");
        return (
          (local77.className = "material-section-label"),
          (local77.textContent = arg26),
          local77
        );
      };
      if (
        (local16 || arg6.append(fn5("材质大类"), local24), local10 === "颜色")
      ) {
        let local78 = document.createElement("div");
        local78.className = "material-color-editor";
        let local79 = document.createElement("p");
        ((local79.className = "muted"),
          (local79.textContent =
            "基材：" +
            (local23?.name || "默认铝材") +
            " · 当前不透明度 " +
            Math.round((local23?.opacity ?? 1) * 100) +
            "%。选择具体材质后再调色；使用颜色会生成保留基材与贴图的新材质。"));
        let local80 = document.createElement("span");
        local80.className = "material-color-preview-pane";
        let local81 = document.createElement("span");
        ((local81.className = "material-color-preview"),
          local80.append(local81));
        let local82 = document.createElement("input");
        ((local82.type = "color"),
          local82.setAttribute("aria-label", "选择颜色"));
        let local83 = document.createElement("input");
        ((local83.type = "text"),
          (local83.maxLength = 7),
          local83.setAttribute("aria-label", "颜色 HEX"));
        let local84 = document.createElement("input");
        ((local84.type = "range"),
          (local84.min = "0"),
          (local84.max = "100"),
          (local84.step = "1"),
          local84.setAttribute("aria-label", "不透明度百分比"));
        let local85 = document.createElement("input");
        ((local85.type = "number"),
          (local85.min = "0"),
          (local85.max = "100"),
          (local85.step = "1"),
          local85.setAttribute("aria-label", "不透明度百分比数值"));
        let fn6 = () => {
            ((local82.value = local12.hex),
              (local83.value = local12.hex.toUpperCase()),
              (local84.value = String(local12.opacity)),
              (local85.value = String(local12.opacity)),
              (local81.style.backgroundColor = local12.hex),
              (local81.style.opacity = String(local12.opacity / 100)));
          },
          fn7 = (arg27) =>
            /^#[0-9a-f]{6}$/i.test(arg27)
              ? ((local12.hex = arg27.toLowerCase()), fn6(), true)
              : (arg5.ui.message("请输入 #RRGGBB 颜色值", true), fn6(), false),
          fn8 = (arg28) => {
            let local90 = Number(arg28);
            return !Number.isInteger(local90) || local90 < 0 || local90 > 100
              ? (arg5.ui.message("不透明度须为 0–100%", true), fn6(), false)
              : ((local12.opacity = local90), fn6(), true);
          };
        ((local82.oninput = () => fn7(local82.value)),
          (local83.onchange = () => fn7(local83.value.trim())),
          (local84.oninput = () => fn8(local84.value)),
          (local85.onchange = () => fn8(local85.value)));
        let local86 = document.createElement("div");
        local86.className = "material-color-palette";
        for (let local91 of [
          "#ffffff",
          "#d9d9d9",
          "#888888",
          "#333333",
          "#000000",
          "#e53935",
          "#f57c00",
          "#fbc02d",
          "#43a047",
          "#00897b",
          "#1e88e5",
          "#3949ab",
          "#8e24aa",
          "#ad6e45",
          "#c9b08a",
        ]) {
          let local92 = document.createElement("button");
          ((local92.type = "button"),
            (local92.style.backgroundColor = local91),
            local92.setAttribute("aria-label", "选择颜色 " + local91),
            (local92.title = local91),
            (local92.onclick = () => fn7(local91)),
            local86.append(local92));
        }
        let local87 = document.createElement("button");
        ((local87.type = "button"),
          (local87.textContent = "使用颜色"),
          (local87.onclick = async () => {
            try {
              let local93 = local83.value.trim(),
                local94 = local85.value;
              if (!fn7(local93) || !fn8(local94)) return;
              local87.disabled = true;
              let local95 =
                  local23 ||
                  local20.find((arg29) => arg29.id === "aluminum-natural"),
                {
                  id: local96,
                  name: local97,
                  ...local98
                } = {
                  ...local95,
                  baseMaterialId: local95.baseMaterialId || local95.id,
                  color: local12.hex,
                  opacity: local12.opacity / 100,
                },
                local99 = await crypto.subtle.digest(
                  "SHA-256",
                  new TextEncoder().encode(JSON.stringify(local98)),
                ),
                local100 = [...new Uint8Array(local99)]
                  .slice(0, 16)
                  .map((arg30) => arg30.toString(16).padStart(2, "0"))
                  .join(""),
                local101 = "user-color-" + local100;
              (arg5.materials.register({
                ...local98,
                id: local101,
                name:
                  local95.name.split(" · ")[0] +
                  " · " +
                  local12.hex.toUpperCase() +
                  " · " +
                  local12.opacity +
                  "% 不透明",
              }),
                arg5.materials.select(local101),
                arg5.tools.activate("paint"),
                arg5.ui.message("颜色材质已保存；点击模型上色，Esc 退出"),
                local15.render(arg6, local101));
            } catch (local102) {
              arg5.ui.message(local102.message, true);
            } finally {
              local87.disabled = false;
            }
          }));
        let local88 = document.createElement("label");
        ((local88.className = "material-color-row"),
          local88.append(document.createTextNode("基色"), local82, local83));
        let local89 = document.createElement("label");
        ((local89.className = "material-color-row material-opacity-row"),
          local89.append(
            document.createTextNode("不透明度 0–100%"),
            local84,
            local85,
          ),
          local78.append(local86, local80, local88, local89, local87),
          arg6.append(fn5("颜色与不透明度"), local79, local78, local30),
          fn6());
      } else
        arg6.append(
          fn5("子类"),
          local27,
          fn5("具体材质 · 点击后在模型上连续上色"),
          local28,
          local30,
        );
      let local34 = document.createElement("details");
      local34.className = "material-advanced";
      let local35 = document.createElement("summary");
      ((local35.textContent = "选中对象与贴图设置"),
        local34.append(local35, local31, local32, local33),
        arg6.append(local34));
      let local36 = local20.find((arg31) => arg31.id === local30.value);
      if (local36) {
        let local103 = document.createElement("div");
        if (
          ((local103.className = "muted"),
          (local103.textContent =
            local36.name +
            " · 基色 " +
            local36.color +
            " · 金属度 " +
            local36.metalness +
            " · 粗糙度 " +
            local36.roughness +
            (materialAssets_getFlutedAcrylicAxis(local36)
              ? " · 内置直纹示意"
              : local36.textureHash
                ? " · 已绑定贴图"
                : "")),
          local34.append(local103),
          !materialAssets_getFlutedAcrylicAxis(local36))
        )
          for (let [local104, local105, local106, local107] of [
            [
              "textureScale",
              local36.textureScaleY === void 0 ? "贴图单元 mm" : "贴图宽度 mm",
              0.001,
              100000,
            ],
            ...(local36.textureScaleY === void 0
              ? []
              : [["textureScaleY", "贴图高度 mm", 0.001, 100000]]),
            ["textureRotation", "贴图旋转 °", -360, 360],
          ]) {
            let local108 = document.createElement("label");
            local108.className = "property-row";
            let local109 = document.createElement("span");
            local109.textContent = local105;
            let local110 = document.createElement("input");
            ((local110.type = "number"),
              (local110.min = local106),
              (local110.max = local107),
              (local110.value = local36[local104]),
              local110.setAttribute("aria-label", local105),
              (local110.onchange = () => {
                let local111 = Number(local110.value);
                if (
                  !Number.isFinite(local111) ||
                  local111 < local106 ||
                  local111 > local107
                ) {
                  arg5.ui.message("贴图参数超出范围", true);
                  return;
                }
                arg5.materials.register({
                  ...local36,
                  [local104]: local111,
                });
              }),
              local108.append(local109, local110),
              local34.append(local108));
          }
      } else
        local18.length &&
          arg6.append(document.createTextNode("当前对象保留工程原色"));
      let local37 = document.createElement("button");
      ((local37.textContent = "新建材质…"),
        (local37.onclick = async () => {
          let local112 = await arg5.ui.form({
            title: "新建材质",
            fields: [
              {
                name: "id",
                label: "ID（英文）",
                type: "text",
                value: "material-custom",
              },
              {
                name: "name",
                label: "名称",
                type: "text",
                value: "自定义材质",
              },
              {
                name: "color",
                label: "基色",
                type: "text",
                value: "#b8bec2",
              },
              {
                name: "metalness",
                label: "金属度",
                value: 0.2,
                min: 0,
                max: 1,
              },
              {
                name: "roughness",
                label: "粗糙度",
                value: 0.65,
                min: 0.04,
                max: 1,
              },
              {
                name: "opacity",
                label: "不透明度（0–100%）",
                value: 100,
                min: 0,
                max: 100,
              },
            ],
          });
          if (local112)
            try {
              let local113 = Number(local112.opacity);
              if (!Number.isFinite(local113) || local113 < 0 || local113 > 100)
                throw Error("不透明度须为 0–100%");
              (arg5.materials.register({
                ...local112,
                metalness: Number(local112.metalness),
                roughness: Number(local112.roughness),
                opacity: local113 / 100,
              }),
                arg5.ui.message("材质已注册到当前工程"),
                arg5.ui.refresh());
            } catch (local114) {
              arg5.ui.message(local114.message, true);
            }
        }),
        local34.append(local37));
      let local38 = document.createElement("p");
      ((local38.className = "muted"),
        (local38.textContent =
          "工程材质 " +
          Object.keys(local17.materials || {}).length +
          " 个；选择高亮使用显示叠加，不覆盖材质。"),
        arg6.append(local38));
    },
  };
  (arg5.registerPanel(local15),
    arg5.on("material-current", (arg32) => {
      local7?.isConnected && local15.render(local7, arg32);
    }),
    arg5.on("selection", () => {
      local7?.isConnected && local15.render(local7);
    }));
}
export { activate_2 as activate };
