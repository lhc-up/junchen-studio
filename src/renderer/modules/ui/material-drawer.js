// 模块：material-drawer
// 职责：材质栏抽屉/侧栏展开切换
import { m as appLogger_m } from "../core/app-logger.js";

export function createMaterialDrawerController(app) {
  let local1270 = document.querySelector("#material-rail"),
    local1271 = document.querySelector("#material-drawer");
  if (!local1270 || !local1271) return null;
  let local1272 = false,
    local1273 = false,
    local1274 = "木作",
    local1275 = new Set(),
    fn198 = () => {
      for (let local1280 of local1275)
        try {
          local1280(local1274);
        } catch {}
    },
    fn199 = (arg645) => {
      ((local1272 = !!arg645),
        local1272 && local1273 && fn200(false),
        (local1271.hidden = !local1272),
        local1270.classList.toggle("is-drawer-open", local1272),
        local1277.setAttribute("aria-expanded", String(local1272)),
        fn201());
    },
    local1276 = appLogger_m(
      "button",
      {
        type: "button",
        class: "material-rail-restore",
        title: "展开左侧快捷材质栏",
        "aria-label": "展开左侧快捷材质栏",
        hidden: "",
        onclick: () => fn200(false),
      },
      appLogger_m("span", {
        text: "材",
      }),
      appLogger_m("span", {
        class: "material-rail-restore-arrow",
        text: "›",
      }),
    );
  document.querySelector("#viewport")?.append(local1276);
  let fn200 = (arg646) => {
      ((local1273 = !!arg646),
        local1273 && fn199(false),
        (local1270.hidden = local1273),
        (local1276.hidden = !local1273),
        app.viewport?.resize?.());
    },
    local1277 = appLogger_m(
      "button",
      {
        type: "button",
        class: "material-rail-toggle",
        title: "展开 / 收起材质库",
        "aria-label": "展开或收起材质库",
        "aria-expanded": "false",
        onclick: () => fn199(!local1272),
      },
      appLogger_m("span", {
        class: "material-rail-glyph",
        text: "材",
      }),
      appLogger_m("span", {
        class: "material-rail-label",
        text: "材质",
      }),
    ),
    local1278 = appLogger_m("div", {
      class: "material-rail-swatches",
      role: "group",
      "aria-label": "材质大类快捷入口",
    }),
    local1279 = appLogger_m("button", {
      type: "button",
      class: "material-rail-minimize",
      title: "最小化隐藏材质栏",
      "aria-label": "最小化隐藏材质栏",
      text: "‹",
      onclick: () => fn200(true),
    }),
    fn201 = () => {
      local1278.replaceChildren();
      for (let local1281 of value14) {
        let local1282 = appLogger_m("span", {
            class: "material-rail-chip",
            style:
              "background:" +
              local1281.bg +
              ";width:22px;height:18px;border-radius:3px;border:1px solid rgba(15,23,42,.16);display:block;margin:0 auto 2px;",
          }),
          local1283 = appLogger_m("span", {
            text: local1281.short,
            style:
              "display:block;font-size:10px;line-height:1.1;color:inherit;",
          }),
          local1284 = local1272 && local1274 === local1281.id,
          local1285 = appLogger_m(
            "button",
            {
              type: "button",
              class: "material-rail-swatch" + (local1284 ? " active" : ""),
              style:
                "display:flex;flex-direction:column;align-items:center;justify-content:center;width:36px;height:40px;padding:3px 2px;gap:1px;",
              title: local1281.title,
              "aria-label": local1281.title,
              "aria-pressed": String(local1284),
              onclick: () => {
                if (local1272 && local1274 === local1281.id) {
                  fn199(false);
                  return;
                }
                ((local1274 = local1281.id), fn199(true), fn198());
              },
            },
            local1282,
            local1283,
          );
        local1278.append(local1285);
      }
    };
  return (
    local1270.replaceChildren(local1277, local1278, local1279),
    document.addEventListener("pointerdown", (arg647) => {
      local1272 &&
        (local1271.contains(arg647.target) ||
          local1270.contains(arg647.target) ||
          (app.input?.toolId === "paint" &&
            arg647.target?.closest?.("#viewport")) ||
          fn199(false));
    }),
    fn201(),
    {
      open: (arg648) => {
        (arg648 && ((local1274 = arg648), fn198()), fn199(true));
      },
      close: () => fn199(false),
      toggle: () => fn199(!local1272),
      isOpen: () => local1272,
      activeCategory: () => local1274,
      setCategory: (arg649) => {
        ((local1274 = arg649), fn198(), fn201());
      },
      onCategory: (arg650) => (
        local1275.add(arg650),
        () => local1275.delete(arg650)
      ),
      refresh: fn201,
    }
  );
}
