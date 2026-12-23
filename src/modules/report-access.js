// 模块：report-access
// 职责：报告访问/预览放行与导出流程
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

// 离线版：报告访问与预览直接放行，不做在线校验。
async function export_a() {
  return true;
}
async function export_b(arg1) {
  return true;
}
function export_c(arg2, arg3, arg4 = "请先导出当前工程报告，再查看完整预览。") {
  let local1 = arg2.viewport?.app || arg2,
    local2 = document.createElement("div");
  local2.style.cssText = "padding:18px 22px;line-height:1.7";
  let local3 = document.createElement("strong");
  local3.textContent = arg3;
  let local4 = document.createElement("p");
  return (
    (local4.textContent = arg4),
    local2.append(local3, local4),
    local1.ui.dialog(arg3, local2, {
      width: 480,
      modal: false,
      report: "summary",
      buttons: [
        {
          label: "前往导出",
          primary: true,
          run: (arg5) => {
            (arg5.close(),
              Promise.resolve(local1.command("bom.show")).catch((arg6) =>
                local1.ui.message(arg6.message, true),
              ));
          },
        },
        {
          label: "关闭",
          run: (arg7) => arg7.close(),
        },
      ],
    })
  );
}
function export_d() {
  return false;
}
async function export_e(
  arg8,
  {
    kind: arg13 = null,
    format: arg9,
    formats: arg14 = null,
    name: arg10,
    generate: arg11,
    legacy: arg12,
  },
) {
  let local5 = window.desktop;
  if (!local5?.beginReportExport) {
    if (!arg12) throw Error("当前桌面版本不支持报告导出");
    return arg12(await arg11());
  }
  let local6 = await local5.beginReportExport({
    projectId: arg8.licenseProjectId,
    snapshot: arg8,
    name: arg10,
    ...(arg9
      ? {
          format: arg9,
        }
      : {}),
    ...(arg13
      ? {
          kind: arg13,
        }
      : {}),
    ...(arg14
      ? {
          formats: arg14,
        }
      : {}),
  });
  if (local6?.bundleOnly)
    return (window.dispatchEvent(new Event("workbench-report-bundle")), null);
  if (local6?.canceled) return null;
  if (!local6?.id) throw Error("报告导出响应无效");
  try {
    let local7 = await arg11();
    return await local5.finishReportExport({
      id: local6.id,
      ...local7,
    });
  } catch (local8) {
    try {
      await local5.failReportExport?.({
        id: local6.id,
      });
    } catch (local9) {
      console.error(local9);
    }
    throw local8;
  }
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
};
