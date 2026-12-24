// 模块：report-access
// 职责：报告访问/预览放行与导出流程
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

// 离线版：报告访问与预览直接放行，不做在线校验。
async function canAccessReports() {
  return true;
}
async function canPreviewReports(project) {
  return true;
}
function showReportExportRequiredDialog(
  app_2,
  title,
  message_2 = "请先导出当前工程报告，再查看完整预览。",
) {
  let appInstance = app_2.viewport?.app || app_2,
    content = document.createElement("div");
  content.style.cssText = "padding:18px 22px;line-height:1.7";
  let titleElement = document.createElement("strong");
  titleElement.textContent = title;
  let messageElement = document.createElement("p");
  return (
    (messageElement.textContent = message_2),
    content.append(titleElement, messageElement),
    appInstance.ui.dialog(title, content, {
      width: 480,
      modal: false,
      report: "summary",
      buttons: [
        {
          label: "前往导出",
          primary: true,
          run: (dialogHandle) => {
            (dialogHandle.close(),
              Promise.resolve(appInstance.command("bom.show")).catch(
                (error_2) => appInstance.ui.message(error_2.message, true),
              ));
          },
        },
        {
          label: "关闭",
          run: (dialogHandle_2) => dialogHandle_2.close(),
        },
      ],
    })
  );
}
function notifyPaymentRequired() {
  return false;
}
async function runReportExport(
  project_2,
  {
    kind: kind_2 = null,
    format: format_2,
    formats: formats_2 = null,
    name: name_2,
    generate: generate_2,
    legacy: legacyGenerate,
  },
) {
  let desktop_2 = window.desktop;
  if (!desktop_2?.beginReportExport) {
    if (!legacyGenerate) throw Error("当前桌面版本不支持报告导出");
    return legacyGenerate(await generate_2());
  }
  let startResponse = await desktop_2.beginReportExport({
    projectId: project_2.licenseProjectId,
    snapshot: project_2,
    name: name_2,
    ...(format_2
      ? {
          format: format_2,
        }
      : {}),
    ...(kind_2
      ? {
          kind: kind_2,
        }
      : {}),
    ...(formats_2
      ? {
          formats: formats_2,
        }
      : {}),
  });
  if (startResponse?.bundleOnly)
    return (window.dispatchEvent(new Event("workbench-report-bundle")), null);
  if (startResponse?.canceled) return null;
  if (!startResponse?.id) throw Error("报告导出响应无效");
  try {
    let payload = await generate_2();
    return await desktop_2.finishReportExport({
      id: startResponse.id,
      ...payload,
    });
  } catch (error_3) {
    try {
      await desktop_2.failReportExport?.({
        id: startResponse.id,
      });
    } catch (failError) {
      console.error(failError);
    }
    throw error_3;
  }
}
export {
  canAccessReports,
  canPreviewReports,
  showReportExportRequiredDialog,
  notifyPaymentRequired,
  runReportExport,
};
