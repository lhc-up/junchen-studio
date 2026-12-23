// 模块：report-styles
// 职责：报告 HTML 内联样式
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var value1,
  value2 =
    '\n:root{--report-surface:#f3f6f8;--report-ink:#192d3d;--report-muted:#516574;--report-line:#d5e0e8;--report-accent:#215871;--report-inset:clamp(16px,3vw,36px);--report-summary-width:808px}\nhtml,body{margin:0;width:100%;height:100%;font:14px/1.6 "Segoe UI","Microsoft YaHei UI",sans-serif;color:var(--report-ink);background:var(--report-surface)}\n.report-host>dialog.report-native[open]{position:fixed!important;inset:0!important;margin:0!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;border:0!important;box-shadow:none!important;resize:none!important;box-sizing:border-box;background:var(--report-surface)}\n.report-native>.bom-titlebar,.report-native>.manual-drag-handle,.report-native>header{display:none!important}\n.report-native .bom-actions,.report-native .dialog-buttons{padding:12px var(--report-inset);background:white;border-top:1px solid var(--report-line);flex-wrap:wrap}\n.bom-export-balance:not(:empty){margin-inline-end:auto;align-self:center;color:var(--report-muted,#516574)}\n.report-native button.report-primary{background:var(--report-accent);border:1px solid var(--report-accent);color:white;font-weight:600}\n.report-native button.report-primary:hover{background:#18475e;color:white}\n.report-summary{width:calc(100% - var(--report-inset) - var(--report-inset));max-width:var(--report-summary-width);margin:calc(2 * var(--report-inset)) auto 22px;box-sizing:border-box}\n.report-summary>.bom-legacy{width:100%;box-sizing:border-box;border-radius:10px;overflow:hidden;margin:18px 0 0}\n.report-summary>.bom-legacy>summary{padding:10px 15px}\n.report-summary h1{font-size:clamp(22px,3vw,34px);line-height:1.2;margin:0;overflow-wrap:anywhere;font-weight:650}\n.report-summary p{color:var(--report-muted);margin:12px 0 0}\n.report-counts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin:22px 0}\n.report-counts div{background:white;border:1px solid var(--report-line);border-radius:10px;padding:12px 16px}\n.report-counts dt{font-size:13px;color:var(--report-muted)}\n.report-counts dd{font-size:25px;line-height:1.35;font-weight:650;margin:3px 0 0;font-variant-numeric:tabular-nums}\n.report-counts small{font-size:13px;font-weight:400;margin-left:5px}\n';
function export_a(arg1, arg2, { compact: arg3 = false } = {}) {
  if (!window.desktop?.nativeReportWindows)
    return (document.body.append(arg1), false);
  value1?.close();
  let local1 = window.open(
    "about:blank",
    arg3 ? "yujing-report-summary" : "yujing-report",
    "popup",
  );
  if (!local1) throw Error("无法打开报告窗口");
  value1 = local1;
  let local2 = local1.document;
  local2.title = arg2;
  let local3 = local2.createElement("base");
  local3.href = location.origin + "/";
  let local4 = local2.createElement("style");
  local4.textContent = value2;
  let local5 = local2.createElement("link");
  return (
    (local5.rel = "stylesheet"),
    (local5.href = "/style.css"),
    local2.head.append(local3, local5, local4),
    (local2.body.className = "report-host"),
    arg1.classList.add("report-native"),
    local2.body.append(arg1),
    arg1.addEventListener("close", () => local1.close(), {
      once: true,
    }),
    local1.addEventListener(
      "beforeunload",
      () => {
        (value1 === local1 && (value1 = null),
          arg1.open &&
            (arg1.removeAttribute("open"),
            arg1.dispatchEvent(new Event("close"))));
      },
      {
        once: true,
      },
    ),
    true
  );
}
export { export_a as a };
