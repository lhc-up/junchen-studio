// 离线版：报告访问与预览直接放行，不做在线校验。
async function w() {
  return !0x0;
}
async function x(_0x1d34db) {
  return !0x0;
}
function m(_0x4c2177, _0x569b08, _0x16cf3a = "请先导出当前工程报告，再查看完整预览。") {
  let _0x15b969 = _0x4c2177["viewport"]?.["app"] || _0x4c2177,
    _0x4eb11c = document["createElement"]("div");
  _0x4eb11c["style"]["cssText"] = "padding:18px\x2022px;line-height:1.7";
  let _0xe1de00 = document["createElement"]("strong");
  _0xe1de00["textContent"] = _0x569b08;
  let _0x57b8b5 = document["createElement"]("p");
  return (
    (_0x57b8b5["textContent"] = _0x16cf3a),
    _0x4eb11c["append"](_0xe1de00, _0x57b8b5),
    _0x15b969["ui"]["dialog"](_0x569b08, _0x4eb11c, {
      width: 0x1e0,
      modal: !0x1,
      report: "summary",
      buttons: [
        {
          label: "前往导出",
          primary: !0x0,
          run: (_0x31d923) => {
            (_0x31d923["close"](),
              Promise["resolve"](_0x15b969["command"]("bom.show"))["catch"]((
                _0x48e71b,
              ) => _0x15b969["ui"]["message"](_0x48e71b["message"], !0x0)));
          },
        },
        { label: "关闭", run: (_0x58fa39) => _0x58fa39["close"]() },
      ],
    })
  );
}
function u() {
  return !0x1;
}
async function h(
  _0xb7c46e,
  {
    kind: _0x412121 = null,
    format: _0x4b911a,
    formats: _0x27fc86 = null,
    name: _0x4e6078,
    generate: _0x1868fb,
    legacy: _0x1f385f,
  },
) {
  let _0x3d4be4 = window["desktop"];
  if (!_0x3d4be4?.["beginReportExport"]) {
    if (!_0x1f385f) throw Error("当前桌面版本不支持报告导出");
    return _0x1f385f(await _0x1868fb());
  }
  let _0x1483cf = await _0x3d4be4["beginReportExport"]({
    projectId: _0xb7c46e["licenseProjectId"],
    snapshot: _0xb7c46e,
    name: _0x4e6078,
    ...(_0x4b911a ? { format: _0x4b911a } : {}),
    ...(_0x412121 ? { kind: _0x412121 } : {}),
    ...(_0x27fc86 ? { formats: _0x27fc86 } : {}),
  });
  if (_0x1483cf?.["bundleOnly"])
    return (window["dispatchEvent"](new Event("workbench-report-bundle")), null);
  if (_0x1483cf?.["canceled"]) return null;
  if (!_0x1483cf?.["id"]) throw Error("报告导出响应无效");
  try {
    let _0x566516 = await _0x1868fb();
    return await _0x3d4be4["finishReportExport"]({ id: _0x1483cf["id"], ..._0x566516 });
  } catch (_0x3b0fe0) {
    try {
      await _0x3d4be4["failReportExport"]?.({ id: _0x1483cf["id"] });
    } catch (_0x47b8f1) {
      console["error"](_0x47b8f1);
    }
    throw _0x3b0fe0;
  }
}
export { w as a, x as b, m as c, u as d, h as e };
