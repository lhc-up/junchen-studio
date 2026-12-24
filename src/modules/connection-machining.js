// 模块：connection-machining
// 职责：连接加工计划校验与加工图数据
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  a as machiningPlan_a,
  b as machiningPlan_b,
  c as machiningPlan_c,
  d as machiningPlan_d,
  e as machiningPlan_e,
  f as machiningPlan_f,
  s as machiningPlan_s,
} from "./machining-plan.js";
import { b as profileCatalog_b } from "./profile-catalog.js";
import {
  canAccessReports as reportAccess_canAccessReports,
  canPreviewReports as reportAccess_canPreviewReports,
  showReportExportRequiredDialog as reportAccess_showReportExportRequiredDialog,
  runReportExport as reportAccess_runReportExport,
} from "./report-access.js";
function export_a(arg1, arg2 = {}) {
  return fn1(machiningPlan_b(arg1, arg2));
}
function fn1(arg3) {
  return machiningPlan_d(machiningPlan_c(arg3));
}
async function fn2(arg4, { recordIds: arg5, ownerIds: arg6 } = {}) {
  let local1 = arg4.doc.state;
  if (!arg4.installedConnectionStatus) throw Error("连接加工状态检查尚未就绪");
  if (arg5 === void 0 && arg6 === void 0) {
    if (!arg4.machining) throw Error("连接件加工状态检查尚未就绪");
    await arg4.machining.prepareState(local1);
  }
  if (arg4.doc.state !== local1) throw Error("工程已变化，请重新生成加工图");
  if (arg6 === void 0)
    for (let local2 of machiningPlan_a(local1, arg5)) {
      let local3 = arg4.installedConnectionStatus(local1, local2);
      if (local3.state !== "valid")
        throw Error(
          "连接加工 " +
            local2.id +
            " 已失效：" +
            (local3.reason || "加工数据未就绪") +
            "；请修正后出图",
        );
    }
  return machiningPlan_b(local1, {
    recordIds: arg5,
    ownerIds: arg6,
    recipes: arg4.connectionRecipes,
  });
}
async function export_b(
  arg7,
  { recordIds: arg8, ownerIds: arg9, format: arg10 = "svg" } = {},
) {
  if (!["svg", "dxf", "pdf"].includes(arg10)) throw Error("不支持的加工图格式");
  let local4 = arg7.doc.state,
    local5 =
      (local4.name || "连接件加工图")
        .replace(/[\\/:*?"<>|]/g, "_")
        .slice(0, 120) +
      (arg9 !== void 0
        ? "-所选型材加工图"
        : arg8 === void 0
          ? "-连接件加工图"
          : "-所选连接加工图") +
      "." +
      arg10,
    fn3 = (arg11) => {
      let local6 = URL.createObjectURL(
          new Blob([arg11], {
            type:
              arg10 === "svg"
                ? "image/svg+xml;charset=utf-8"
                : "application/dxf;charset=utf-8",
          }),
        ),
        local7 = document.createElement("a");
      return (
        (local7.href = local6),
        (local7.download = local5),
        local7.click(),
        setTimeout(() => URL.revokeObjectURL(local6), 2000),
        local5
      );
    };
  return reportAccess_runReportExport(local4, {
    format: arg10,
    name: local5,
    generate: async () => {
      let local8 = await fn2(arg7, {
        recordIds: arg8,
        ownerIds: arg9,
      });
      return (
        arg10 === "pdf" &&
          arg8 === void 0 &&
          arg9 === void 0 &&
          (local8.profileSummary = machiningPlan_s(
            profileCatalog_b(local4, {
              recipes: arg7.connectionRecipes,
            }),
          )),
        arg10 === "pdf"
          ? {
              html: machiningPlan_f(local8),
            }
          : {
              data: new TextEncoder().encode(
                arg10 === "svg" ? fn1(local8) : machiningPlan_e(local8),
              ),
            }
      );
    },
    legacy: (arg12) =>
      arg10 === "pdf"
        ? (window.desktop?.exportDrawingPdf?.(local5, arg12.html) ??
          Promise.reject(Error("PDF 导出需要桌面工作台")))
        : (window.desktop?.exportBytes?.(local5, arg12.data) ??
          fn3(arg12.data)),
  });
}
async function export_c(arg13, arg14) {
  if (
    (await reportAccess_canAccessReports(),
    !(await reportAccess_canPreviewReports(arg13.doc.state)))
  )
    return reportAccess_showReportExportRequiredDialog(
      arg13,
      "连接加工图",
      "请先导出当前工程报告，再查看完整图纸。可从连接加工入口直接导出 SVG、DXF 或 PDF。",
    );
  let local9 = arg13.projectEpoch,
    local10 = Array.isArray(arg14)
      ? {
          recordIds: arg14,
        }
      : arg14 || {},
    local11 = await fn2(arg13, local10);
  if (arg13.projectEpoch !== local9)
    throw Error("工程已切换，请重新打开加工图");
  let local12 = fn1(local11),
    local13 = URL.createObjectURL(
      new Blob([local12], {
        type: "image/svg+xml;charset=utf-8",
      }),
    ),
    local14 = document.createElement("div"),
    local15 = document.createElement("img"),
    local16 = document.createElement("p");
  ((local15.src = local13),
    (local15.alt = local10.ownerIds ? "所选型材加工图" : "所选连接加工图"),
    (local15.style.cssText =
      "display:block;width:100%;height:auto;background:#fff"),
    local14.append(local15, local16));
  let local17 = ["pdf"].map((arg15) => ({
    label: "导出 " + arg15.toUpperCase(),
    run: async () => {
      try {
        await export_b(arg13, {
          ...local10,
          format: arg15,
        });
      } catch (local20) {
        local16.textContent = "导出失败：" + local20.message;
      }
    },
  }));
  local17.push({
    label: "关闭",
    run: (arg16) => arg16.close(),
  });
  let local18 = arg13.ui.dialog(
    local10.ownerIds ? "所选型材加工图" : "所选连接加工图",
    local14,
    {
      width: 1120,
      buttons: local17,
      modal: false,
      report: true,
    },
  );
  local18.dataset.modal = "false";
  let local19 = arg13.doc.on("project-context", () => {
    local18.open && local18.close();
  });
  return (
    local18.addEventListener("close", () => {
      (local19(), URL.revokeObjectURL(local13));
    }),
    local18
  );
}
export { export_a as a, export_b as b, export_c as c };
