// 模块：recent-projects-page
// 职责：最近工程起始页渲染与打开/新建交互
import { m as appLogger_m } from "../core/app-logger.js";

export function renderRecentProjectsPage(app) {
  let local1243 = document.querySelector("#app"),
    local1244 = document.activeElement;
  local1243.inert = true;
  let local1245 = appLogger_m("section", {
      id: "recent-projects",
      "aria-label": "最近工程",
    }),
    local1246 = appLogger_m("p", {
      class: "recent-status",
      role: "status",
      text: "正在读取最近工程…",
    }),
    local1247 = appLogger_m("div", {
      class: "recent-grid",
    }),
    fn194 = () => {
      for (let local1258 of local1245.querySelectorAll("img[data-object-url]"))
        URL.revokeObjectURL(local1258.dataset.objectUrl);
      (local1245.remove(),
        (local1243.inert = false),
        app.doc?.state?.name &&
          (document.title =
            app.doc.state.name +
            (app.projectExtension || ".YJL") +
            (app.doc.dirty ? " *" : "") +
            " · " +
            (document.documentElement.dataset.workbenchTitle ||
              "峻晨木业Studio")),
        local1244?.isConnected && local1244.focus());
    },
    fn195 = async (arg640, arg641 = {}) => {
      (await app.command(arg640, arg641)) && fn194();
    },
    fn196 = async () => {
      (await app.command("new")) && fn194();
    },
    local1248 = appLogger_m(
      "div",
      {
        class: "recent-brand",
      },
      appLogger_m("img", {
        class: "recent-brand-logo",
        src: "/assets/icons/junchen-studio.png",
        alt: "峻晨木业",
      }),
      appLogger_m("span", {
        class: "recent-brand-name",
        text: "峻晨木业",
      }),
    ),
    local1249 = appLogger_m("button", {
      type: "button",
      class: "recent-nav-item is-active",
      text: "最近工程",
    }),
    local1250 = appLogger_m("button", {
      type: "button",
      class: "recent-nav-item recent-account",
      text: "个人中心",
      onclick: async () => {
        await app.command("account");
      },
    }),
    local1251 = appLogger_m(
      "nav",
      {
        class: "recent-nav",
        "aria-label": "启动导航",
      },
      local1249,
      local1250,
    ),
    local1252 = document.documentElement?.dataset?.workbenchTitle?.includes(
      "本地测试",
    )
      ? "本地测试版 · mm"
      : "峻晨木业Studio · mm",
    local1253 = appLogger_m(
      "aside",
      {
        class: "recent-rail",
      },
      local1248,
      local1251,
      appLogger_m("div", {
        class: "recent-rail-spacer",
      }),
      appLogger_m(
        "div",
        {
          class: "recent-rail-footer",
        },
        appLogger_m("span", {
          class: "recent-version-text",
          text: local1252,
        }),
      ),
    ),
    local1254 = appLogger_m("button", {
      type: "button",
      class: "recent-new",
      text: "新建工程",
      onclick: fn196,
    }),
    local1255 = appLogger_m("button", {
      type: "button",
      class: "recent-open",
      text: "打开文件",
      onclick: () => fn195("open"),
    }),
    local1256 = appLogger_m(
      "header",
      {
        class: "recent-header",
      },
      appLogger_m("h1", {
        text: "最近工程",
      }),
      appLogger_m(
        "div",
        {
          class: "recent-actions",
        },
        local1254,
        local1255,
      ),
    ),
    local1257 = appLogger_m(
      "div",
      {
        class: "recent-content",
      },
      local1256,
      local1246,
      local1247,
    );
  (local1245.append(
    appLogger_m(
      "div",
      {
        class: "recent-shell",
      },
      local1253,
      local1257,
    ),
  ),
    document.body.append(local1245),
    document.querySelector("#recent-boot")?.remove(),
    local1254.focus());
  let fn197 = async () => {
    local1246.textContent = "正在读取最近工程…";
    let local1259 = appLogger_m("img", {
        src: "/assets/examples/basic-frame.png",
        alt: "方形框架真实模型预览",
        onerror: (arg642) => {
          ((arg642.target.onerror = null),
            (arg642.target.src =
              "/assets/tool-icons/precision/component-project.svg"));
        },
      }),
      local1260 = appLogger_m(
        "button",
        {
          type: "button",
          class: "recent-card recent-sample",
          title: "本地示例 · 方形框架",
          "aria-label": "打开方形框架示例，12 根可编辑型材",
          onclick: () => fn195("open-example"),
        },
        appLogger_m(
          "span",
          {
            class: "recent-media",
          },
          local1259,
        ),
        appLogger_m(
          "span",
          {
            class: "recent-card-body",
          },
          appLogger_m("span", {
            class: "recent-card-name",
            text: "方形框架示例",
          }),
          appLogger_m("span", {
            class: "recent-card-date",
            text: "示例 · 12 根可编辑型材",
          }),
        ),
      ),
      local1261 = Array.from(
        {
          length: 5,
        },
        () =>
          appLogger_m("span", {
            class: "recent-empty-slot",
            "aria-hidden": "true",
          }),
      );
    local1247.replaceChildren(local1260, ...local1261);
    try {
      let local1262 = await window.desktop.recentProjects();
      if (
        !local1245.isConnected ||
        ((local1246.textContent = ""), !local1262.length)
      )
        return;
      local1247.replaceChildren(local1260);
      for (let local1263 of local1262) {
        let local1264 = appLogger_m(
            "span",
            {
              class: "recent-media",
            },
            appLogger_m("img", {
              class: "recent-placeholder",
              src: "/assets/tool-icons/precision/component-project.svg",
              alt: "",
            }),
          ),
          local1265 = new Date(local1263.usedAt).toLocaleString("zh-CN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          }),
          local1266 = appLogger_m(
            "button",
            {
              type: "button",
              class: "recent-card",
              title:
                local1263.directory +
                "\\" +
                local1263.name +
                local1263.extension,
              "aria-label":
                "打开 " + local1263.name + "，上次打开 " + local1265,
              onclick: () =>
                fn195("open", {
                  recentId: local1263.id,
                }),
            },
            local1264,
            appLogger_m(
              "span",
              {
                class: "recent-card-body",
              },
              appLogger_m("span", {
                class: "recent-card-name",
                text: local1263.name,
              }),
              appLogger_m("span", {
                class: "recent-card-date",
                text: local1265,
              }),
            ),
          );
        (local1247.append(local1266),
          window.desktop
            .recentProjectThumbnail(local1263.id)
            .then((arg643) => {
              if (!local1266.isConnected || !arg643?.bytes) return;
              let local1267 = URL.createObjectURL(
                  new Blob([arg643.bytes], {
                    type: "image/png",
                  }),
                ),
                local1268 = appLogger_m("img", {
                  src: local1267,
                  alt: "",
                  loading: "lazy",
                  "data-object-url": local1267,
                });
              local1264.replaceChildren(local1268);
            })
            .catch(() => {}));
      }
      local1247.append(
        ...local1261.slice(0, Math.max(0, 5 - local1262.length)),
      );
    } catch (local1269) {
      local1246.replaceChildren(
        document.createTextNode("最近工程读取失败：" + local1269.message + " "),
        appLogger_m("button", {
          type: "button",
          text: "重试",
          onclick: fn197,
        }),
      );
    }
  };
  return (fn197(), fn194);
}
