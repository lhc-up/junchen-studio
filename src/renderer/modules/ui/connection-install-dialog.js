// 模块：connection-install-dialog
// 职责：连接件安装 / 连接加工对话框
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  exportConnectionMachiningDrawings as connectionMachining_exportConnectionMachiningDrawings,
  openConnectionMachiningDrawingPreview as connectionMachining_openConnectionMachiningDrawingPreview,
} from "../machining/connection-machining.js";
import "../machining/machining-plan.js";
import "../features/profile-catalog.js";
import "../features/hardware-geometry.js";
import "../core/report-access.js";
import "../features/panel-geometry.js";
import "../materials/hardware-catalog.js";
import "../materials/product-templates.js";
import "../core/clone-utils.js";
import { m as appLogger_m } from "../core/app-logger.js";
import "../core/report-styles.js";
import "../core/dialog-utils.js";
import "../geometry/geometry-core.js";
import "../core/number-validation.js";
import "../materials/material-catalog.js";
import "../geometry/model-transforms.js";
import "../materials/material-assets.js";
import "../core/internal-export-helper.js";
var fn1 = (arg1) =>
    arg1 === "angle-bracket"
      ? "角度角码（30°/60°/120°）· 一键装配"
      : arg1 === "slot-angle"
        ? "内置角槽 · 一键参考装配"
        : arg1 === "flat-plate"
          ? "外置连接板 · 一键参考装配"
          : arg1 === "corner-bracket"
            ? "角码连接件 · 一键参考装配"
            : arg1 === "slider-connector"
              ? "滑块连接件 · 参考装配"
              : arg1 === "internal-anchor"
                ? "卯式连接件 · 内置锚栓"
                : arg1 === "mixed"
                  ? "混合连接 · 沉孔＋弹性扣件"
                  : "沉孔＋攻丝标注",
  fn2 = (arg2) =>
    arg2.kind === "angle-bracket"
      ? "将安装 " +
        arg2.installable.length +
        " 套角度角码 · 已安装 " +
        (arg2.existing?.length || 0) +
        " 套 · 跳过 " +
        arg2.skipped.length +
        " 处"
      : arg2.kind === "corner-bracket"
        ? "将安装 " +
          arg2.installable.length +
          " 套 · 保留 " +
          (arg2.existing?.length || 0) +
          " 套 · 移除内侧 " +
          (arg2.removeRecordIds?.length || 0) +
          " 套 · 跳过 " +
          arg2.skipped.length +
          " 处"
        : ["slot-angle", "flat-plate"].includes(arg2.kind)
          ? "将安装 " +
            arg2.installable.length +
            " 套 · 已安装 " +
            (arg2.existing?.length || 0) +
            " 套" +
            (arg2.kind === "flat-plate" && arg2.removeRecordIds?.length
              ? " · 将替换 " + arg2.removeRecordIds.length + " 套旧平板"
              : "") +
            " · 跳过 " +
            arg2.skipped.length +
            " 处"
          : arg2.kind === "slider-connector"
            ? "将安装 " +
              arg2.installable.length * 2 +
              " 套 · 已安装 " +
              (arg2.existing?.length * 2 || 0) +
              " 套 · 跳过 " +
              arg2.skipped.length +
              " 处"
            : "将安装 " +
              arg2.installable.length +
              " 处 · 已安装 " +
              (arg2.existing?.length || 0) +
              " 处 · 跳过 " +
              arg2.skipped.length +
              " 处",
  fn3 = (arg3) =>
    ({
      installable: "可安装",
      "needs-review": "待核实",
      blocked: "不可安装",
    })[arg3] || arg3,
  fn4 = (arg4) =>
    ({
      passed: "通过",
      pending: "待核实",
      blocked: "受阻",
    })[arg4] || arg4,
  fn5 = (arg5) =>
    ({
      "jlcfa-process": "嘉立创 FA 工艺参数（可编辑初值）",
      "嘉立创FA工艺参数 · 可编辑初值": "嘉立创 FA 工艺参数（可编辑初值）",
      "user-specification": "用户编辑值",
    })[arg5] || "来源待核实",
  fn6 = (arg6) => {
    let local1 = new Map();
    for (let local3 of arg6) {
      let local4 = local3.reason || String(local3);
      local1.set(local4, (local1.get(local4) || 0) + 1);
    }
    let local2 = appLogger_m("ul");
    for (let [local5, local6] of local1)
      local2.append(
        appLogger_m("li", {
          text: local6 > 1 ? local5 + "（" + local6 + " 处）" : local5,
        }),
      );
    return local2;
  },
  fn7 = (arg7, arg8, arg9 = "未打孔 / 跳过节点") => {
    if (!arg8?.length) return null;
    let fn8 = (arg10) => {
        let local8 = arg7.doc.state.entities.find(
          (arg11) => arg11.id === arg10,
        );
        return local8?.partNumber || local8?.name || null;
      },
      local7 = appLogger_m("div", {
        style: "display:flex;flex-direction:column;gap:6px;margin-top:6px;",
      });
    for (let local9 of arg8) {
      let local10 = [local9.srcId, local9.dstId].filter(
          (arg12, arg13, arg14) =>
            arg12 &&
            arg14.indexOf(arg12) === arg13 &&
            arg7.doc.state.entities.some((arg15) => arg15.id === arg12),
        ),
        local11 = local10.map(fn8).filter(Boolean),
        local12 = local11.length ? local11.join(" → ") : "未定位节点",
        local13 = local9.reason || String(local9),
        fn9 = () => {
          local10.length &&
            (arg7.doc.select(local10),
            arg7.viewport?.fit?.(true),
            arg7.ui.message("已选中并定位未打孔型材：" + local12));
        },
        local14 = appLogger_m(
          "div",
          {
            style:
              "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #fecaca;border-radius:6px;background:#fef2f2;font-size:12px;" +
              (local10.length ? "cursor:pointer;" : ""),
            onclick: local10.length ? fn9 : void 0,
          },
          appLogger_m(
            "div",
            {
              style: "min-width:0;",
            },
            appLogger_m("strong", {
              text: local12,
              style: "color:#991b1b;",
            }),
            appLogger_m("span", {
              text: "：" + local13,
              style: "color:#7f1d1d;",
            }),
          ),
          ...(local10.length
            ? [
                appLogger_m("button", {
                  type: "button",
                  text: "定位选中",
                  style:
                    "flex-shrink:0;font-size:11px;padding:3px 8px;border-radius:5px;border:1px solid #dc2626;background:#fff;color:#dc2626;cursor:pointer;",
                  onclick: (arg16) => {
                    (arg16.stopPropagation(), fn9());
                  },
                }),
              ]
            : []),
        );
      local7.append(local14);
    }
    return appLogger_m(
      "details",
      {
        open: true,
        style:
          "margin:8px 0;padding:8px 10px;border:1px solid #fca5a5;border-radius:8px;background:#fff5f5;",
      },
      appLogger_m("summary", {
        text:
          "⚠ " +
          arg9 +
          "（" +
          arg8.length +
          " 处 · 点击条目可在 3D 中选中并定位该型材）",
        style: "font-weight:600;color:#b91c1c;cursor:pointer;",
      }),
      local7,
    );
  };
async function openConnectionInstallDialog_2(
  arg17,
  arg18,
  { selectionIds: arg19 = [...arg17.doc.selection] } = {},
) {
  if (
    ![
      "internal-anchor",
      "counterbore-tap",
      "mixed",
      "slider-connector",
      "corner-bracket",
      "angle-bracket",
      "slot-angle",
      "flat-plate",
    ].includes(arg18)
  )
    throw Error("未知连接方式");
  let local15 = [...arg19],
    local16 = appLogger_m("div", {
      class: "help",
    }),
    local17 = appLogger_m("p", {
      role: "status",
      text: "正在读取当前选择与真实目录…",
    }),
    local18 = appLogger_m("form"),
    local19 = appLogger_m("div");
  local16.append(
    appLogger_m("p", {
      text:
        arg18 === "slot-angle"
          ? "内置角槽两臂进入真实槽；每个有效内角一套，不加工型材。"
          : arg18 === "flat-plate"
            ? "在共同外侧面安装平板；L、T、十字按所选节点和有限槽线自动核对。"
            : arg18 === "mixed"
              ? "仅规划当前选中型材组成的三向节点；请先框选至少三根型材。"
              : arg18 === "corner-bracket"
                ? "每个有效侧位安装 1 套角码；内侧是否安装可选择。不生成钻孔或攻丝，4040A 须实物核对槽型。"
                : arg18 === "slider-connector"
                  ? "每连接端 2 套；模型仅供参考，以实际发货型材和配件为准。"
                  : "仅检查当前选中型材之间的接头；请先框选至少两根型材。",
    }),
    local17,
    local18,
    local19,
  );
  let local20 =
    arg18 === "corner-bracket"
      ? appLogger_m(
          "select",
          {
            "aria-label": "角码内侧安装选项",
          },
          appLogger_m("option", {
            value: "yes",
            text: "内侧也安装",
          }),
          appLogger_m("option", {
            value: "no",
            text: "内侧不安装",
          }),
        )
      : null;
  local20 &&
    local18.append(
      appLogger_m(
        "label",
        {},
        appLogger_m("span", {
          text: "角码内侧",
        }),
        local20,
      ),
    );
  let local21 =
    arg18 === "flat-plate"
      ? appLogger_m(
          "select",
          {
            "aria-label": "外置连接板形状",
          },
          appLogger_m("option", {
            value: "auto",
            text: "自动混用（L／T／十字）",
          }),
          appLogger_m("option", {
            value: "L",
            text: "L 形",
          }),
          appLogger_m("option", {
            value: "T",
            text: "T 形",
          }),
          appLogger_m("option", {
            value: "+",
            text: "十字形",
          }),
        )
      : null;
  local21 &&
    local18.append(
      appLogger_m(
        "label",
        {},
        appLogger_m("span", {
          text: "平板形状",
        }),
        local21,
      ),
    );
  let local22 = null,
    local23 = false,
    local24 = false,
    local25 = false,
    local26 = false,
    local27 = null,
    local28 = [],
    local29 = [],
    local30 = [],
    local31 = {},
    local32 = arg17.ui.dialog(fn1(arg18), local16, {
      width: arg18 === "mixed" ? 820 : 680,
      buttons: [
        {
          label: "取消",
          run: (arg20) => arg20.close(),
        },
        {
          label: "批量安装",
          primary: true,
          run: () => fn16(),
        },
      ],
    }),
    [local33, local34] = local32.querySelectorAll(".dialog-buttons button"),
    local35 = local32.querySelector("header button");
  local18.onsubmit = (arg21) => arg21.preventDefault();
  let fn10 = () => {
    ((local34.disabled =
      local23 ||
      (!local22?.installable?.length && !local22?.removeRecordIds?.length)),
      (local33.disabled = false),
      (local35.disabled = false));
    for (let local37 of [
      ...local18.querySelectorAll("select,input,button"),
      ...local19.querySelectorAll("select,button"),
    ])
      local37.disabled = local23;
  };
  (fn10(),
    local32.addEventListener("close", () => {
      ((local25 = true),
        local26 && !local27 && arg17.connectionInstaller.inspect(false));
    }));
  let fn11 = () => {
      local26 ||
        ((local26 = true),
        (local27 = arg17.ui.dialog(
          "连接件检查",
          appLogger_m("p", {
            class: "muted",
            text: "可在模型中环绕观察真实连接件与加工孔。",
          }),
          {
            width: 260,
            modal: false,
            buttons: [
              {
                label: "恢复正常显示 / 关闭",
                run: (arg22) => arg22.close(),
              },
            ],
          },
        )),
        Object.assign(local27.style, {
          position: "fixed",
          top: "118px",
          right: "18px",
          left: "auto",
          margin: "0",
          zIndex: "30",
        }),
        local27.addEventListener("close", () => {
          (arg17.connectionInstaller.inspect(false),
            (local26 = false),
            (local27 = null));
        }),
        local32.close(),
        arg17.doc.select([]),
        arg17.connectionInstaller.inspect(true));
    },
    fn12 = () => {
      if (!(arg17.doc.state.connections || []).length) return;
      let local38 = appLogger_m("div", {
        class: "dialog-buttons",
      });
      (["corner-bracket", "angle-bracket", "slot-angle", "flat-plate"].includes(
        arg18,
      ) ||
        local38.append(
          appLogger_m("button", {
            text: "导出加工图 SVG",
            onclick: async () => {
              try {
                await connectionMachining_exportConnectionMachiningDrawings(
                  arg17,
                );
              } catch (local39) {
                local17.textContent = "加工图导出失败：" + local39.message;
              }
            },
          }),
        ),
        local38.append(
          appLogger_m("button", {
            text: "查看连接件",
            onclick: fn11,
          }),
        ),
        local19.append(local38));
    },
    fn13 = (arg23) => {
      if (!Array.isArray(arg23.nodes)) throw Error("混合连接方案缺少节点");
      ((local22 = arg23), local19.replaceChildren());
      let local40 = appLogger_m(
          "details",
          {},
          appLogger_m("summary", {
            text: "展开节点、校核与跳过详情",
          }),
        ),
        local41 = {
          installable: 0,
          "needs-review": 0,
          blocked: 0,
        };
      for (let local42 of arg23.nodes)
        local41[local42.state] = (local41[local42.state] || 0) + 1;
      local17.textContent =
        "可安装 " +
        local41.installable +
        " 个节点 · 待核实 " +
        local41["needs-review"] +
        " 个 · 受阻 " +
        local41.blocked +
        " 个 · 已安装 " +
        arg23.existing.length +
        " 处 · 跳过 " +
        arg23.skipped.length +
        " 处";
      for (let local43 of arg23.nodes) {
        if (
          !Array.isArray(local43.profileIds) ||
          !Array.isArray(local43.candidates) ||
          (local43.candidates.length &&
            !local43.candidates.some(
              (arg24) => arg24.id === local43.selectedCandidateId,
            ))
        )
          throw Error("混合连接节点候选不完整");
        let local44 = local43.profileIds
            .map(
              (arg25) =>
                arg17.doc.state.entities.find((arg26) => arg26.id === arg25)
                  ?.partNumber || arg25,
            )
            .join(" / "),
          local45 = appLogger_m(
            "div",
            {},
            appLogger_m("strong", {
              text: "节点 " + local44 + " · " + fn3(local43.state),
            }),
          ),
          local46 = local43.candidates.find(
            (arg27) => arg27.id === local43.selectedCandidateId,
          );
        if (local43.candidates.length) {
          let local48 = appLogger_m("select", {
            "aria-label": "节点 " + local44 + " 的连接组合",
            onchange: (arg28) => {
              ((local31[local43.id] = arg28.target.value), fn15());
            },
          });
          for (let local49 of local43.candidates) {
            let local50 = local49.connections
              .map((arg29) =>
                arg29.kind === "spring-clip"
                  ? "弹性扣件"
                  : arg29.kind === "counterbore-tap"
                    ? "沉孔螺钉"
                    : arg29.kind,
              )
              .join("＋");
            local48.append(
              appLogger_m("option", {
                value: local49.id,
                text: (local50 || local49.id) + " · " + fn3(local49.state),
              }),
            );
          }
          ((local48.value = local43.selectedCandidateId),
            (local31[local43.id] = local43.selectedCandidateId),
            local45.append(
              appLogger_m(
                "label",
                {},
                appLogger_m("span", {
                  text: "节点组合",
                }),
                local48,
              ),
            ));
        }
        if (local46) {
          let local51 = appLogger_m("ul");
          for (let local55 of local46.connections) {
            let local56 =
                arg17.doc.state.entities.find(
                  (arg30) => arg30.id === local55.srcId,
                )?.partNumber || local55.srcId,
              local57 =
                arg17.doc.state.entities.find(
                  (arg31) => arg31.id === local55.dstId,
                )?.partNumber || local55.dstId,
              local58 = (local55.hardware || [])
                .map((arg32) => arg32.label || arg32.role + " " + arg32.sku)
                .join("、"),
              local59 = [
                local56 +
                  " → " +
                  local57 +
                  "：" +
                  (local55.kind === "spring-clip" ? "弹性扣件" : "沉孔螺钉"),
                local58,
              ];
            Number.isFinite(local55.engagementMm) &&
              local59.push(
                "螺钉进入源端 " +
                  Number(local55.engagementMm.toFixed(2)) +
                  " mm；攻丝仅标注有效深 60 mm",
              );
            for (let local60 of local55.operations || [])
              local60.kind === "accessHole" &&
                local59.push(
                  "扳手通孔 Ø" +
                    local60.parameters?.diameter +
                    " mm，深 " +
                    local60.parameters?.depth +
                    " mm",
                );
            local51.append(
              appLogger_m("li", {
                text: local59.filter(Boolean).join(" · "),
              }),
            );
          }
          local45.append(
            appLogger_m("p", {
              text: "逐侧连接与真实部件",
            }),
            local51,
          );
          let local52 = [...(local46.steps || local43.steps || [])].sort(
              (arg33, arg34) => arg33.order - arg34.order,
            ),
            local53 = appLogger_m("ol");
          for (let local61 of local52)
            local53.append(
              appLogger_m("li", {
                text:
                  (local61.description || local61.action) +
                  " · " +
                  fn4(local61.status) +
                  (local61.reason ? "：" + local61.reason : ""),
              }),
            );
          local52.length &&
            local45.append(
              appLogger_m("p", {
                text: "装配顺序",
              }),
              local53,
            );
          let local54 = local46.checks || local43.checks || [];
          if (local54.length) {
            let local62 = appLogger_m("ul");
            for (let local63 of local54)
              local62.append(
                appLogger_m("li", {
                  text:
                    local63.label +
                    "：" +
                    fn4(local63.status) +
                    (local63.reason ? " · " + local63.reason : ""),
                }),
              );
            local45.append(
              appLogger_m("p", {
                text: "校核",
              }),
              local62,
            );
          }
        }
        let local47 = [
          ...new Map(
            [...(local43.issues || []), ...(local46?.issues || [])].map(
              (arg35) => [arg35.severity + ":" + arg35.reason, arg35],
            ),
          ).values(),
        ];
        if (local47.length) {
          let local64 = appLogger_m("ul");
          for (let local65 of local47)
            local64.append(
              appLogger_m("li", {
                text: fn3(local65.severity) + "：" + local65.reason,
              }),
            );
          local45.append(
            appLogger_m("p", {
              text: "待处理原因",
            }),
            local64,
          );
        }
        local40.append(
          appLogger_m(
            "section",
            {
              class: "plugin-row",
            },
            local45,
          ),
        );
      }
      (arg23.skipped.length &&
        local40.append(
          appLogger_m("strong", {
            text: "跳过原因",
          }),
          fn6(arg23.skipped),
        ),
        local19.append(local40),
        arg23.installable.length ||
          local19.append(
            appLogger_m("p", {
              text: "没有可提交的三向节点；待核实或受阻的候选不会标记为已安装。",
            }),
          ),
        fn12(),
        fn10());
    },
    fn14 = (arg36) => {
      if (arg18 === "mixed") return fn13(arg36);
      ((local22 = arg36),
        local19.replaceChildren(),
        (local17.textContent = fn2(arg36)));
      let local66 = appLogger_m(
        "details",
        {},
        appLogger_m("summary", {
          text: "展开安装与跳过详情",
        }),
      );
      if (arg36.installable.length) {
        let local67 = appLogger_m("ul");
        for (let local68 of arg36.installable) {
          let local69 =
            local68.description ||
            local68.label ||
            local68.srcId + " → " + local68.dstId + " · " + local68.sku;
          if (arg18 === "counterbore-tap") {
            if (
              !Number.isFinite(local68.engagementMm) ||
              !Number.isFinite(local68.tapDepthMm)
            )
              throw Error("安装方案缺少螺钉进入长度或攻丝标注深度");
            let local70 =
              local28.find((arg37) => arg37.key === local68.series)?.screw
                .selectedOptions[0]?.textContent || local68.sku;
            (local69.endsWith(" · " + local68.sku) &&
              (local69 = local69.slice(0, -(" · " + local68.sku).length)),
              (local69 +=
                " · 螺钉 " +
                local70 +
                " · 螺钉进入源端 " +
                Number(local68.engagementMm.toFixed(2)) +
                " mm · 攻丝标注有效深度 " +
                local68.tapDepthMm +
                " mm"));
          }
          local67.append(
            appLogger_m("li", {
              text: local69,
            }),
          );
        }
        local66.append(
          appLogger_m("strong", {
            text: "将安装",
          }),
          local67,
        );
      }
      if (
        (arg36.existing?.length &&
          local66.append(
            appLogger_m("p", {
              text: "已有 " + arg36.existing.length + " 处，不重复安装。",
            }),
          ),
        arg18 === "corner-bracket" &&
          arg36.removeRecordIds?.length &&
          local66.append(
            appLogger_m("p", {
              text:
                "确认后将移除 " +
                arg36.removeRecordIds.length +
                " 套已登记内侧角码；外侧和手动配件保留，撤销可恢复。",
            }),
          ),
        arg18 === "flat-plate" &&
          arg36.removeRecordIds?.length &&
          local19.append(
            appLogger_m("p", {
              text:
                "确认后将替换 " +
                arg36.removeRecordIds.length +
                " 套形状不符的旧平板；新平板已计入将安装数量，撤销可恢复。",
            }),
          ),
        arg36.skipped.length)
      ) {
        let fn17 = (arg38) => {
          let local71 = arg17.doc.state.entities.find(
            (arg39) => arg39.id === arg38,
          );
          return local71?.partNumber || local71?.name || "所选型材";
        };
        local66.append(
          appLogger_m("strong", {
            text: "跳过原因",
          }),
          fn6(
            arg36.skipped.map((arg40) => ({
              reason: ["slider-connector", "corner-bracket"].includes(arg18)
                ? fn17(arg40.srcId) +
                  " → " +
                  fn17(arg40.dstId) +
                  "：" +
                  arg40.reason
                : (arg40.srcId || "所选型材") +
                  " → " +
                  (arg40.dstId || "接头") +
                  "：" +
                  arg40.reason,
            })),
          ),
        );
      }
      (local66.children.length > 1 && local19.append(local66),
        (local34.textContent =
          arg18 === "flat-plate" && arg36.removeRecordIds?.length
            ? "确认替换并安装"
            : "批量安装"),
        !arg36.installable.length &&
          !arg36.removeRecordIds?.length &&
          local19.append(
            appLogger_m("p", {
              text: "当前选择没有可安装接头；可调整型材贴合或规格后重新检查。",
            }),
          ),
        fn12(),
        fn10());
    },
    fn15 = async () => {
      if (!(local25 || local23 || local24)) {
        if (
          arg18 === "mixed" &&
          local29.some((arg41) => !arg41.input.checkValidity())
        ) {
          ((local22 = null),
            (local17.textContent =
              "请输入每个系列大于 0 的扳手通孔直径（mm）。"),
            local19.replaceChildren(),
            fn10());
          return;
        }
        if (
          arg18 === "counterbore-tap" &&
          local28.some((arg42) => !arg42.screw.value)
        ) {
          ((local22 = null),
            (local17.textContent = "请为每个所选系列选择适配的真实目录螺钉。"),
            local19.replaceChildren(),
            fn10());
          return;
        }
        ((local22 = null),
          (local23 = true),
          (local34.textContent = "批量安装"),
          fn10(),
          local19.replaceChildren(),
          (local17.textContent = [
            "slider-connector",
            "corner-bracket",
          ].includes(arg18)
            ? "正在定位参考装配…"
            : "正在核对孔槽、紧固件与加工条件…"));
        try {
          let local72 =
              arg18 === "flat-plate"
                ? {
                    shape: local21.value,
                  }
                : arg18 === "corner-bracket"
                  ? {
                      includeInner: local20.value === "yes",
                    }
                  : [
                        "internal-anchor",
                        "slider-connector",
                        "angle-bracket",
                      ].includes(arg18)
                    ? {}
                    : arg18 === "mixed"
                      ? {
                          candidateIds: {
                            ...local31,
                          },
                          accessDiameters: Object.fromEntries(
                            local29
                              .filter(
                                (arg43) =>
                                  Number(arg43.input.value) !== arg43.initial,
                              )
                              .map((arg44) => [
                                arg44.key,
                                Number(arg44.input.value),
                              ]),
                          ),
                          series: Object.fromEntries(
                            local30
                              .filter((arg45) => arg45.screw.value)
                              .map((arg46) => [
                                arg46.key,
                                {
                                  screwSku: arg46.screw.value,
                                  tapDepthMm: 60,
                                },
                              ]),
                          ),
                        }
                      : {
                          method: "direct",
                          series: Object.fromEntries(
                            local28.map((arg47) => [
                              arg47.key,
                              {
                                screwSku: arg47.screw.value,
                                tapDepthMm: 60,
                              },
                            ]),
                          ),
                        },
            local73 = await arg17.connectionInstaller.planInstall(
              arg17.doc.state,
              local15,
              arg18,
              local72,
            );
          if (
            !local73 ||
            !Array.isArray(local73.installable) ||
            !Array.isArray(local73.skipped) ||
            !Array.isArray(local73.existing)
          )
            throw Error("安装服务返回的方案不完整");
          local25 || fn14(local73);
        } catch (local74) {
          local25 ||
            ((local17.textContent = "无法计算安装方案：" + local74.message),
            local19.replaceChildren());
        } finally {
          ((local23 = false), local25 || fn10());
        }
      }
    },
    local36 = appLogger_m("button", {
      type: "button",
      class: "wide",
      text: "重新核对",
      onclick: fn15,
    });
  (local20?.addEventListener("change", fn15),
    local21?.addEventListener("change", fn15));
  let fn16 = async () => {
    if (!(
      local23 ||
      local24 ||
      !local22 ||
      (!local22.installable.length && !local22.removeRecordIds?.length)
    )) {
      ((local24 = true),
        (local23 = true),
        fn10(),
        (local17.textContent =
          arg18 === "angle-bracket"
            ? "正在放置角度角码套件…"
            : arg18 === "corner-bracket"
              ? "正在放置角码套件…"
              : arg18 === "slot-angle"
                ? "正在放置内置槽角套件…"
                : arg18 === "flat-plate"
                  ? "正在放置外置平板套件…"
                  : arg18 === "slider-connector"
                    ? "正在放置滑块套件…"
                    : "正在计算真实连接件与加工孔，完成前请稍候…"));
      try {
        if ((await new Promise((arg48) => setTimeout(arg48, 0)), local25))
          return;
        let local75 = await arg17.connectionInstaller.apply(local22, {
          canCommit: () => !local25 && local32.open,
        });
        if (local25) return;
        ((local22 = null),
          (local17.textContent =
            arg18 === "mixed"
              ? "已安装 " +
                local75.nodesInstalled +
                " 个节点、" +
                local75.installed +
                " 处连接 · 跳过 " +
                (local75.skipped?.length || 0) +
                " 处"
              : arg18 === "corner-bracket"
                ? "已安装 " +
                  local75.installed +
                  " 套 · 已移除内侧 " +
                  (local75.removed || 0) +
                  " 套 · 跳过 " +
                  (local75.skipped?.length || 0) +
                  " 处"
                : ["slot-angle", "flat-plate", "slider-connector"].includes(
                      arg18,
                    )
                  ? "已安装 " +
                    local75.installed +
                    " 套" +
                    (arg18 === "flat-plate" && local75.removed
                      ? " · 已替换 " + local75.removed + " 套旧平板"
                      : "") +
                    " · 跳过 " +
                    (local75.skipped?.length || 0) +
                    " 处"
                  : "已安装 " +
                    local75.installed +
                    " 处 · 跳过 " +
                    (local75.skipped?.length || 0) +
                    " 处"),
          local19.replaceChildren(),
          local75.skipped?.length &&
            local19.append(
              appLogger_m(
                "details",
                {},
                appLogger_m("summary", {
                  text: "未安装原因 · " + local75.skipped.length + " 处",
                }),
                fn6(local75.skipped),
              ),
            ),
          fn12(),
          arg17.ui.message(
            arg18 === "mixed"
              ? "已安装 " + local75.nodesInstalled + " 个混合节点"
              : arg18 === "angle-bracket"
                ? "已安装 " + local75.installed + " 套角度角码"
                : arg18 === "corner-bracket"
                  ? "已安装 " + local75.installed + " 套角码连接件"
                  : arg18 === "slot-angle"
                    ? "已安装 " + local75.installed + " 套内置槽角"
                    : arg18 === "flat-plate"
                      ? "已安装 " + local75.installed + " 套外置平板"
                      : arg18 === "slider-connector"
                        ? "已安装 " + local75.installed + " 套滑块连接件"
                        : "已安装 " + local75.installed + " 处连接件",
          ),
          (local34.textContent = "安装完成"),
          (local33.textContent = "关闭"));
      } catch (local76) {
        local25 ||
          ((local17.textContent = "安装未提交：" + local76.message),
          local19.append(
            appLogger_m("p", {
              text: "请检查当前工程与规格后重新核对。",
            }),
          ),
          (local22 = null));
      } finally {
        ((local24 = false), (local23 = false), local25 || fn10());
      }
    }
  };
  try {
    if (local15.length < (arg18 === "mixed" ? 3 : 2))
      return (
        (local17.textContent =
          arg18 === "mixed"
            ? "请先框选至少三根型材，再规划混合连接。"
            : "请先框选至少两根型材，再从自动连接件入口批量安装。"),
        fn10(),
        local32
      );
    if (!arg17.connectionInstaller) throw Error("安装服务尚未载入");
    if (arg18 === "mixed") {
      let local77 = await arg17.connectionInstaller.hardwareOptions(
        arg18,
        local15,
      );
      if (local25) return local32;
      if (!Array.isArray(local77?.series))
        throw Error("安装服务没有返回真实弹性扣件规格");
      for (let local78 of local77.series) {
        if (
          !["2020", "3030", "4040"].includes(local78.key) ||
          !Number.isFinite(local78.accessDiameterMm) ||
          !local78.springSku ||
          !local78.screwSku
        )
          throw Error("混合连接规格不完整");
        let local79 = local78.springDimensions;
        if (
          !local79 ||
          ![
            local79.outerWidthMm,
            local79.plateHoleDiameterMm,
            local79.plateThicknessMm,
            local79.shortSpanMm,
            local79.innerSpanMm,
            local79.archHeightMm,
            local79.earWidthMm,
          ].every(Number.isFinite)
        )
          throw Error("弹性扣件尺寸来源不完整");
        let local80 = appLogger_m("input", {
          type: "number",
          step: "any",
          min: "0.001",
          required: "",
          value: local78.accessDiameterMm,
          "aria-label": local78.key + " 扳手通孔直径 mm",
          oninput: () => {
            ((local22 = null),
              local19.replaceChildren(),
              (local17.textContent = "工具孔直径已修改；完成输入后重新核对。"),
              fn10());
          },
          onchange: fn15,
        });
        if (!Array.isArray(local78.screws))
          throw Error("沉孔侧缺少真实目录螺钉列表");
        let local81 = appLogger_m(
          "select",
          {
            "aria-label": local78.key + " 沉孔侧真实螺钉",
            onchange: fn15,
          },
          appLogger_m("option", {
            value: "",
            text: "请选择沉孔侧真实螺钉",
          }),
        );
        for (let local83 of local78.screws) {
          if (!local83.sku || !Number.isFinite(local83.length))
            throw Error("沉孔侧螺钉规格不完整");
          local81.append(
            appLogger_m("option", {
              value: local83.sku,
              text:
                local83.label || local83.sku + " · " + local83.length + " mm",
            }),
          );
        }
        local78.defaultSku &&
          local78.screws.some((arg49) => arg49.sku === local78.defaultSku) &&
          (local81.value = local78.defaultSku);
        let local82 = appLogger_m(
          "div",
          {},
          appLogger_m("strong", {
            text:
              local78.label +
              " · " +
              local78.springSku +
              " ＋ " +
              (local78.screwLabel || local78.screwSku),
          }),
          appLogger_m("p", {
            class: "muted",
            text:
              "OB 外宽 " +
              local79.outerWidthMm +
              " mm · 板宽 " +
              local79.shortSpanMm +
              " mm · 板中孔 Ø" +
              local79.plateHoleDiameterMm +
              " mm · 板厚 " +
              local79.plateThicknessMm +
              " mm · 卷耳宽 " +
              local79.earWidthMm +
              " mm · 图示 " +
              local79.innerSpanMm +
              " mm · 拱高 " +
              local79.archHeightMm +
              " mm；卷边形面为近似显示，未验证压缩量。",
          }),
        );
        (local82.append(
          appLogger_m(
            "label",
            {},
            appLogger_m("span", {
              text: "沉孔侧螺钉",
            }),
            local81,
          ),
          appLogger_m(
            "label",
            {},
            appLogger_m("span", {
              text: "扳手通孔 Ø mm",
            }),
            local80,
          ),
          appLogger_m("p", {
            class: "muted",
            text:
              fn5(local78.accessDiameterSource) +
              "；此孔供工具进入，不是 OB 板中孔。OB 侧半圆头螺钉采用用户指定固定长度；沉孔侧可按真实目录选择。",
          }),
        ),
          local18.append(
            appLogger_m(
              "section",
              {
                class: "plugin-row",
              },
              local82,
            ),
          ),
          local29.push({
            key: local78.key,
            input: local80,
            initial: local78.accessDiameterMm,
          }),
          local30.push({
            key: local78.key,
            screw: local81,
          }));
      }
      if (!local29.length)
        return (
          (local17.textContent =
            "所选型材没有可规划的 2020、3030 或 4040 三向节点。"),
          fn10(),
          local32
        );
    }
    if (arg18 === "counterbore-tap") {
      let local84 = await arg17.connectionInstaller.hardwareOptions(
        arg18,
        local15,
      );
      if (local25) return local32;
      if (
        !local84 ||
        !Array.isArray(local84.series) ||
        !Array.isArray(local84.methods)
      )
        throw Error("安装服务返回的系列规格不完整");
      if (!local84.methods.some((arg50) => arg50.value === "direct"))
        throw Error("当前没有已验证的直接端面攻丝方式");
      local18.append(
        appLogger_m("p", {
          class: "muted",
          text: "以下通孔直径、柱形沉孔直径、螺纹规格及 60 mm 有效攻丝深度由用户指定。沉孔深度按真实槽底自动计算，小通孔贯穿目标型材。DIN 912 / DIN 6912 为柱形沉孔，非 90° 锥形沉头孔。源端仅作攻丝位置与工艺标注，模型不生成螺纹实体。",
        }),
      );
      for (let local85 of local84.series) {
        if (
          !["2020", "3030", "4040"].includes(local85.key) ||
          !Array.isArray(local85.screws)
        )
          throw Error("安装服务返回未知型材系列或螺钉");
        let local86 = appLogger_m(
            "section",
            {
              class: "plugin-row",
            },
            appLogger_m(
              "div",
              {},
              appLogger_m("strong", {
                text:
                  (local85.label || local85.key) +
                  " · 通孔 Ø" +
                  local85.clearanceDiameterMm +
                  " mm · 柱形沉孔 Ø" +
                  local85.counterboreDiameterMm +
                  " mm · 攻丝 " +
                  local85.thread,
              }),
            ),
          ),
          local87 = appLogger_m("select", {
            "aria-label": local85.key + " 真实目录螺钉",
            onchange: fn15,
          });
        for (let local88 of local85.screws)
          local87.append(
            appLogger_m("option", {
              value: local88.sku,
              text: local88.label || local88.sku,
            }),
          );
        (local85.screws.length ||
          local87.append(
            appLogger_m("option", {
              value: "",
              text: "此系列没有适配的目录螺钉",
            }),
          ),
          local85.screws.some(
            (arg51) => arg51.sku === local85.recommendedSku,
          ) && (local87.value = local85.recommendedSku),
          local86.firstChild.append(
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "目录螺钉",
              }),
              local87,
            ),
            appLogger_m("p", {
              class: "muted",
              text: "柱形沉孔至真实槽底 · 小通孔贯穿 · 有效攻丝 60 mm。默认选择当前几何可放置规格；不推断机械强度。",
            }),
          ),
          local18.append(local86),
          local28.push({
            key: local85.key,
            screw: local87,
          }));
      }
      if (!local28.length)
        return (
          (local17.textContent =
            "当前选择没有支持的 2020、3030 或 4040 系列。"),
          fn10(),
          local32
        );
    }
    (local18.append(local36), await fn15());
  } catch (local89) {
    local25 ||
      ((local17.textContent = "无法读取安装选项：" + local89.message), fn10());
  }
  return local32;
}
async function openConnectionMachiningDialog_2(
  arg52,
  { selectionIds: arg53 = [...arg52.doc.selection] } = {},
) {
  let local90 = [...arg53],
    local91 = appLogger_m("div", {
      class: "help",
    }),
    local92 = appLogger_m("p", {
      role: "status",
      text: "正在核对所选型材的真实端孔与槽面…",
    }),
    local93 = appLogger_m("p", {
      role: "alert",
    }),
    local94 = appLogger_m("input", {
      type: "checkbox",
      checked: true,
    }),
    local95 = appLogger_m(
      "label",
      {},
      local94,
      " 我已核对真实入口面，接受多面加工",
    ),
    local96 = appLogger_m("div");
  ((local95.hidden = true),
    local91.append(
      appLogger_m("p", {
        text: "选择两根或多根型材后，一键生成孔加工与端面攻丝标注；对向共轴三件节点使用用户指定全牙螺杆。出图同时包含相关型材已有的手动加工。",
      }),
      appLogger_m("p", {
        class: "muted",
        text: "加工记录不代表螺杆已安装；装配顺序待实物确认。",
      }),
      local92,
      local93,
      local95,
      local96,
    ));
  let local97 = null,
    local98 = false,
    local99 = false,
    local100 = null,
    local101 = 0,
    local102 = arg52.ui.dialog("一键生成连接加工", local91, {
      width: 720,
      buttons: [
        {
          label: "取消",
          run: (arg54) => arg54.close(),
        },
        {
          label: "生成加工图",
          primary: true,
          run: () => fn20(),
        },
      ],
    }),
    local103 = local102.querySelector(".dialog-buttons .primary"),
    local104 = local102.querySelector(".dialog-buttons button:not(.primary)"),
    local105 = local102.querySelector("header button");
  (local102.addEventListener("close", () => {
    local99 = true;
  }),
    local102.addEventListener("cancel", (arg55) => {
      local98 && arg55.preventDefault();
    }));
  let fn18 = () => {
      ((local103.disabled =
        local98 ||
        (!local100 &&
          !(local97?.records?.length || local97?.existing?.length))),
        (local104.disabled = local98),
        (local105.disabled = local98),
        (local103.textContent = local98
          ? "正在保存加工记录…"
          : local100
            ? "查看加工图"
            : "生成加工图"));
    },
    fn19 = (arg56) => {
      local96.replaceChildren();
      for (let local106 of arg56) {
        let local107 = (local106.operations || [])
            .filter((arg57) => arg57.kind === "tapAnnotation")
            .map(
              (arg58) =>
                (arg58.end === "A" ? "起点端" : "末端") +
                " " +
                arg58.thread +
                " 有效深 " +
                arg58.effectiveDepthMm +
                " mm",
            ),
          local108 =
            local106.partNumber +
            "：侧面打孔 " +
            local106.holeCount +
            " 处" +
            (local107.length ? "；" + local107.join("、") : ""),
          local109 = appLogger_m(
            "details",
            {},
            appLogger_m("summary", {
              text: "孔位与自动配套详情",
            }),
          ),
          local110 = appLogger_m("ul");
        for (let local111 of local106.operations || [])
          local111.kind === "tapAnnotation"
            ? local110.append(
                appLogger_m("li", {
                  text:
                    (local111.end === "A" ? "起点端" : "末端") +
                    "局部 X=" +
                    local111.localXY?.[0] +
                    " Y=" +
                    local111.localXY?.[1] +
                    " · " +
                    local111.thread +
                    " 有效深 " +
                    local111.effectiveDepthMm +
                    " mm",
                }),
              )
            : local110.append(
                appLogger_m("li", {
                  text:
                    (local111.kind === "accessHole"
                      ? "扳手通孔"
                      : "柱形沉孔＋通孔") +
                    " · 局部 " +
                    local111.localOrigin?.join(", ") +
                    " mm · Ø" +
                    local111.parameters?.diameter +
                    " mm" +
                    (local111.parameters?.secondDiameter
                      ? " / Ø" + local111.parameters.secondDiameter + " mm"
                      : ""),
                }),
              );
        for (let local112 of local106.specifiedHardware || []) {
          let local113 = local112.standard === "无头全牙紧定螺丝",
            local114 =
              local112.standard === "DIN 912"
                ? "杯头螺丝"
                : local112.standard === "ISO 7380-1"
                  ? "半圆头螺丝"
                  : local113
                    ? "全牙螺杆"
                    : "标准螺钉",
            local115 =
              local112.role === "clip"
                ? (local106.specifiedHardware || []).find(
                    (arg59) => arg59.role === "screw",
                  )
                : null;
          local110.append(
            appLogger_m("li", {
              text:
                local112.role === "clip"
                  ? "配套弹性扣件（" +
                    local112.sku +
                    "）×" +
                    local112.quantity +
                    (local115
                      ? "；同连接配套 " +
                        local115.standard +
                        " " +
                        local115.thread +
                        "×" +
                        local115.lengthMm +
                        " 半圆头螺丝（螺丝另计）"
                      : "")
                  : "配套" +
                    local114 +
                    " " +
                    local112.thread +
                    "×" +
                    local112.lengthMm +
                    " mm ×" +
                    local112.quantity +
                    (local113
                      ? ""
                      : " · " +
                        local112.standard +
                        (local112.sku
                          ? " · " + local112.sku
                          : " · 当前目录无精确 SKU")),
            }),
          );
        }
        (local109.append(local110),
          local96.append(
            appLogger_m(
              "section",
              {
                class: "plugin-row",
              },
              appLogger_m(
                "div",
                {},
                appLogger_m("strong", {
                  text: local108,
                }),
                local109,
              ),
            ),
          ));
      }
    },
    fn20 = async () => {
      if (!local98) {
        if (local100) {
          try {
            await connectionMachining_openConnectionMachiningDrawingPreview(
              arg52,
              local100,
            );
          } catch (local116) {
            local92.textContent = "图纸预览失败：" + local116.message;
          }
          return;
        }
        if (local97) {
          ((local98 = true),
            fn18(),
            (local92.textContent = "正在保存连接加工记录…"));
          try {
            let local117 = await arg52.connectionInstaller.applyMachining(
              local97,
              {
                canCommit: () => !local99 && local102.open,
              },
            );
            if (local99) return;
            if (
              !Array.isArray(local117.recordIds) ||
              !local117.recordIds.length
            )
              throw Error("加工服务未返回本次图纸的记录编号");
            ((local100 = local117.recordIds), fn19(local117.summary || []));
            let local118 =
              "已保存 " +
              local117.created +
              " 条新连接加工记录" +
              (local97.nodes?.length
                ? "（" +
                  local97.nodes.length +
                  " 个对向共轴节点，每节点只打一侧沉孔）"
                : "") +
              " · 已有 " +
              local117.existing +
              " 条" +
              (local117.skipped?.length
                ? " · 未打孔 " + local117.skipped.length + " 处（可点击定位）"
                : "") +
              (local117.notchedSlotBoards
                ? " · 已自动为 " +
                  local117.notchedSlotBoards +
                  " 块插槽板材开避让缺口"
                : "") +
              (local117.modelPreviewIssues?.length
                ? "；模型孔预览未完成，尺寸图纸仍可查看"
                : "");
            ((local92.textContent = local118),
              local92.scrollIntoView?.({
                block: "nearest",
              }),
              arg52.ui.message(local118));
            let local119 = fn7(arg52, local117.skipped, "以下节点未打上孔");
            (local119 && local96.prepend(local119),
              local117.modelPreviewIssues?.length &&
                local96.append(
                  appLogger_m(
                    "details",
                    {},
                    appLogger_m("summary", {
                      text:
                        "模型孔预览未完成 · " +
                        local117.modelPreviewIssues.length +
                        " 条原因",
                    }),
                    fn6(local117.modelPreviewIssues),
                  ),
                ));
          } catch (local120) {
            if (!local99) {
              let local121 =
                (local100 ? "图纸预览失败：" : "生成失败：") +
                (local120?.message || local120);
              ((local92.textContent = local121),
                local92.scrollIntoView?.({
                  block: "nearest",
                }),
                arg52.ui.message(local121, true));
            }
          } finally {
            ((local98 = false), local99 || fn18());
          }
        }
      }
    };
  if ((fn18(), local90.length < 2))
    return ((local92.textContent = "请先框选至少两根型材。"), local102);
  if (!arg52.connectionInstaller?.planMachining)
    return ((local92.textContent = "连接加工服务尚未就绪。"), local102);
  let fn21 = async () => {
    let local122 = ++local101;
    ((local97 = null),
      (local92.textContent = "正在重新核对真实入口面…"),
      fn18());
    try {
      let local123 = await arg52.connectionInstaller.planMachining(
        arg52.doc.state,
        local90,
        {
          allowMultiFace: local94.checked,
        },
      );
      if (local99 || local122 !== local101) return local102;
      if (
        !local123 ||
        local123.purpose !== "machining-plan" ||
        !Array.isArray(local123.records) ||
        !Array.isArray(local123.summary) ||
        !Array.isArray(local123.skipped) ||
        !Array.isArray(local123.existing)
      )
        throw Error("连接加工服务返回的方案不完整");
      ((local97 = local123),
        fn19(local123.summary),
        (local93.textContent = (local123.faceWarnings || [])
          .map((arg60) => arg60.reason)
          .join("；")),
        (local95.hidden = !local123.faceWarnings?.length));
      let local124 = [
        ...new Set(
          local123.summary.map((arg61) => arg61.ownerEntityId).filter(Boolean),
        ),
      ];
      if (local124.length) {
        let local126 = new Set(local123.replaceIds || []),
          local127 = {
            ...arg52.doc.state,
            connections: [
              ...(arg52.doc.state.connections || []).filter(
                (arg62) => !local126.has(arg62.id),
              ),
              ...local123.records,
            ],
            assemblyNodes: [
              ...(arg52.doc.state.assemblyNodes || []).filter(
                (arg63) =>
                  !arg63.memberConnectionIds.some((arg64) =>
                    local126.has(arg64),
                  ),
              ),
              ...(local123.nodes || []),
            ],
          },
          local128 = arg52.machining.collect(local127, {
            ownerIds: local124,
          }).issues;
        if (local128.length)
          return (
            (local97 = null),
            (local92.textContent =
              "所选型材已有 " +
              local128.length +
              " 条冲突或失效加工，展开原因查看"),
            local96.append(
              appLogger_m(
                "details",
                {},
                appLogger_m("summary", {
                  text: "冲突与失效原因 · " + local128.length + " 条",
                }),
                fn6(local128),
              ),
            ),
            fn18(),
            local102
          );
      }
      local92.textContent =
        "将生成 " +
        local123.records.length +
        " 条连接加工记录" +
        (local123.nodes?.length
          ? "（" + local123.nodes.length + " 个对向共轴节点，单侧沉孔）"
          : "") +
        " · 已有 " +
        local123.existing.length +
        " 条 · 未打孔/跳过 " +
        local123.skipped.length +
        " 处";
      let local125 = fn7(arg52, local123.skipped, "未打孔 / 跳过节点");
      (local125 && local96.prepend(local125),
        !local123.records.length &&
          !local123.existing.length &&
          local96.append(
            appLogger_m("p", {
              text: local123.faceWarnings?.length
                ? "请核对上方实际入口面；接受多面加工后可生成这组孔位，或调整接法。"
                : "当前选择没有可出图的端孔对槽接头。",
            }),
          ));
    } catch (local129) {
      !local99 &&
        local122 === local101 &&
        (local92.textContent = "无法规划连接加工：" + local129.message);
    }
    fn18();
  };
  return (local94.addEventListener("change", fn21), await fn21(), local102);
}
export {
  openConnectionInstallDialog_2 as openConnectionInstallDialog,
  openConnectionMachiningDialog_2 as openConnectionMachiningDialog,
};
