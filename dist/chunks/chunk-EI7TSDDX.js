var o,
  d =
    "\x0a:root{--report-surface:#f3f6f8;--report-ink:#192d3d;--report-muted:#516574;--report-line:#d5e0e8;--report-accent:#215871;--report-inset:clamp(16px,3vw,36px);--report-summary-width:808px}\x0ahtml,body{margin:0;width:100%;height:100%;font:14px/1.6\x20\x22Segoe\x20UI\x22,\x22Microsoft\x20YaHei\x20UI\x22,sans-serif;color:var(--report-ink);background:var(--report-surface)}\x0a.report-host>dialog.report-native[open]{position:fixed!important;inset:0!important;margin:0!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;border:0!important;box-shadow:none!important;resize:none!important;box-sizing:border-box;background:var(--report-surface)}\x0a.report-native>.bom-titlebar,.report-native>.manual-drag-handle,.report-native>header{display:none!important}\x0a.report-native\x20.bom-actions,.report-native\x20.dialog-buttons{padding:12px\x20var(--report-inset);background:white;border-top:1px\x20solid\x20var(--report-line);flex-wrap:wrap}\x0a.bom-export-balance:not(:empty){margin-inline-end:auto;align-self:center;color:var(--report-muted,#516574)}\x0a.report-native\x20button.report-primary{background:var(--report-accent);border:1px\x20solid\x20var(--report-accent);color:white;font-weight:600}\x0a.report-native\x20button.report-primary:hover{background:#18475e;color:white}\x0a.report-summary{width:calc(100%\x20-\x20var(--report-inset)\x20-\x20var(--report-inset));max-width:var(--report-summary-width);margin:calc(2\x20*\x20var(--report-inset))\x20auto\x2022px;box-sizing:border-box}\x0a.report-summary>.bom-legacy{width:100%;box-sizing:border-box;border-radius:10px;overflow:hidden;margin:18px\x200\x200}\x0a.report-summary>.bom-legacy>summary{padding:10px\x2015px}\x0a.report-summary\x20h1{font-size:clamp(22px,3vw,34px);line-height:1.2;margin:0;overflow-wrap:anywhere;font-weight:650}\x0a.report-summary\x20p{color:var(--report-muted);margin:12px\x200\x200}\x0a.report-counts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin:22px\x200}\x0a.report-counts\x20div{background:white;border:1px\x20solid\x20var(--report-line);border-radius:10px;padding:12px\x2016px}\x0a.report-counts\x20dt{font-size:13px;color:var(--report-muted)}\x0a.report-counts\x20dd{font-size:25px;line-height:1.35;font-weight:650;margin:3px\x200\x200;font-variant-numeric:tabular-nums}\x0a.report-counts\x20small{font-size:13px;font-weight:400;margin-left:5px}\x0a";
function m(_0x2ab76a, _0x51da45, { compact: _0x3eaf3d = !0x1 } = {}) {
  if (!window["desktop"]?.["nativeReportWindows"])
    return (document["body"]["append"](_0x2ab76a), !0x1);
  o?.["close"]();
  let _0x5211b8 = window["open"](
    "about:blank",
    _0x3eaf3d ? "yujing-report-summary" : "yujing-report",
    "popup",
  );
  if (!_0x5211b8) throw Error("无法打开报告窗口");
  o = _0x5211b8;
  let _0x16638b = _0x5211b8["document"];
  _0x16638b["title"] = _0x51da45;
  let _0x25044e = _0x16638b["createElement"]("base");
  _0x25044e["href"] = location["origin"] + "/";
  let _0x2bee7e = _0x16638b["createElement"]("style");
  _0x2bee7e["textContent"] = d;
  let _0x5559d8 = _0x16638b["createElement"]("link");
  return (
    (_0x5559d8["rel"] = "stylesheet"),
    (_0x5559d8["href"] = "/style.css"),
    _0x16638b["head"]["append"](_0x25044e, _0x5559d8, _0x2bee7e),
    (_0x16638b["body"]["className"] = "report-host"),
    _0x2ab76a["classList"]["add"]("report-native"),
    _0x16638b["body"]["append"](_0x2ab76a),
    _0x2ab76a["addEventListener"]("close", () => _0x5211b8["close"](), { once: !0x0 }),
    _0x5211b8["addEventListener"](
      "beforeunload",
      () => {
        (o === _0x5211b8 && (o = null),
          _0x2ab76a["open"] &&
            (_0x2ab76a["removeAttribute"]("open"), _0x2ab76a["dispatchEvent"](new Event("close"))));
      },
      { once: !0x0 },
    ),
    !0x0
  );
}
export { m as a };
