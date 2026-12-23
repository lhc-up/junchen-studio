import {
  a as _0x65d221,
  b as _0x1c513a,
  c as _0x3c0254,
  d as _0x36955c,
  e as _0x1f00af,
  f as _0x245e41,
  s as _0x351f00,
} from "./chunk-SKAYZLZD.js";
import { b as _0x10a1db } from "./chunk-G27R63UJ.js";
import { a as _0x5c0a57, b, c as _0x535225, e as _0x3e23d8 } from "./chunk-225QGUR3.js";
function N(_0x1c7208, _0x4e43e0 = {}) {
  return m(_0x1c513a(_0x1c7208, _0x4e43e0));
}
function m(_0x5790c6) {
  return _0x36955c(_0x3c0254(_0x5790c6));
}
async function L(_0x3edcad, { recordIds: _0x1c910b, ownerIds: _0x4a2032 } = {}) {
  let _0x2f6db8 = _0x3edcad["doc"]["state"];
  if (!_0x3edcad["installedConnectionStatus"]) throw Error("连接加工状态检查尚未就绪");
  if (_0x1c910b === void 0x0 && _0x4a2032 === void 0x0) {
    if (!_0x3edcad["machining"]) throw Error("连接件加工状态检查尚未就绪");
    await _0x3edcad["machining"]["prepareState"](_0x2f6db8);
  }
  if (_0x3edcad["doc"]["state"] !== _0x2f6db8) throw Error("工程已变化，请重新生成加工图");
  if (_0x4a2032 === void 0x0)
    for (let _0x3602bd of _0x65d221(_0x2f6db8, _0x1c910b)) {
      let _0x322f6a = _0x3edcad["installedConnectionStatus"](_0x2f6db8, _0x3602bd);
      if (_0x322f6a["state"] !== "valid")
        throw Error(
          "连接加工\x20" +
            _0x3602bd["id"] +
            "\x20已失效：" +
            (_0x322f6a["reason"] || "加工数据未就绪") +
            "；请修正后出图",
        );
    }
  return _0x1c513a(_0x2f6db8, {
    recordIds: _0x1c910b,
    ownerIds: _0x4a2032,
    recipes: _0x3edcad["connectionRecipes"],
  });
}
async function A(
  _0x45e75e,
  { recordIds: _0x10fcb7, ownerIds: _0x5930fd, format: _0x3a808 = "svg" } = {},
) {
  if (!["svg", "dxf", "pdf"]["includes"](_0x3a808)) throw Error("不支持的加工图格式");
  let _0x41b084 = _0x45e75e["doc"]["state"],
    _0xca115b =
      (_0x41b084["name"] || "连接件加工图")["replace"](/[\\/:*?"<>|]/g, "_")["slice"](0x0, 0x78) +
      (_0x5930fd !== void 0x0
        ? "-所选型材加工图"
        : _0x10fcb7 === void 0x0
          ? "-连接件加工图"
          : "-所选连接加工图") +
      "." +
      _0x3a808,
    _0x5c40cd = (_0x17a3c2) => {
      let _0x2277ef = URL["createObjectURL"](
          new Blob([_0x17a3c2], {
            type:
              _0x3a808 === "svg" ? "image/svg+xml;charset=utf-8" : "application/dxf;charset=utf-8",
          }),
        ),
        _0x32fa6b = document["createElement"]("a");
      return (
        (_0x32fa6b["href"] = _0x2277ef),
        (_0x32fa6b["download"] = _0xca115b),
        _0x32fa6b["click"](),
        setTimeout(() => URL["revokeObjectURL"](_0x2277ef), 0x7d0),
        _0xca115b
      );
    };
  return _0x3e23d8(_0x41b084, {
    format: _0x3a808,
    name: _0xca115b,
    generate: async () => {
      let _0x15bf96 = await L(_0x45e75e, { recordIds: _0x10fcb7, ownerIds: _0x5930fd });
      return (
        _0x3a808 === "pdf" &&
          _0x10fcb7 === void 0x0 &&
          _0x5930fd === void 0x0 &&
          (_0x15bf96["profileSummary"] = _0x351f00(
            _0x10a1db(_0x41b084, { recipes: _0x45e75e["connectionRecipes"] }),
          )),
        _0x3a808 === "pdf"
          ? { html: _0x245e41(_0x15bf96) }
          : {
              data: new TextEncoder()["encode"](
                _0x3a808 === "svg" ? m(_0x15bf96) : _0x1f00af(_0x15bf96),
              ),
            }
      );
    },
    legacy: (_0x5405a5) =>
      _0x3a808 === "pdf"
        ? (window["desktop"]?.["exportDrawingPdf"]?.(_0xca115b, _0x5405a5["html"]) ??
          Promise["reject"](Error("PDF\x20导出需要桌面工作台")))
        : (window["desktop"]?.["exportBytes"]?.(_0xca115b, _0x5405a5["data"]) ??
          _0x5c40cd(_0x5405a5["data"])),
  });
}
async function T(_0x425552, _0x4ec337) {
  if ((await _0x5c0a57(), !(await b(_0x425552["doc"]["state"]))))
    return _0x535225(
      _0x425552,
      "连接加工图",
      "请先导出当前工程报告，再查看完整图纸。可从连接加工入口直接导出\x20SVG、DXF\x20或\x20PDF。",
    );
  let _0x4caccf = _0x425552["projectEpoch"],
    _0x447ff0 = Array["isArray"](_0x4ec337) ? { recordIds: _0x4ec337 } : _0x4ec337 || {},
    _0x5a012d = await L(_0x425552, _0x447ff0);
  if (_0x425552["projectEpoch"] !== _0x4caccf) throw Error("工程已切换，请重新打开加工图");
  let _0x2684e5 = m(_0x5a012d),
    _0x408df0 = URL["createObjectURL"](
      new Blob([_0x2684e5], { type: "image/svg+xml;charset=utf-8" }),
    ),
    _0x5119f5 = document["createElement"]("div"),
    _0x4ffc22 = document["createElement"]("img"),
    _0x4fb689 = document["createElement"]("p");
  ((_0x4ffc22["src"] = _0x408df0),
    (_0x4ffc22["alt"] = _0x447ff0["ownerIds"] ? "所选型材加工图" : "所选连接加工图"),
    (_0x4ffc22["style"]["cssText"] = "display:block;width:100%;height:auto;background:#fff"),
    _0x5119f5["append"](_0x4ffc22, _0x4fb689));
  let _0x45403e = ["pdf"]["map"]((_0x72a210) => ({
    label: "导出\x20" + _0x72a210["toUpperCase"](),
    run: async () => {
      try {
        await A(_0x425552, { ..._0x447ff0, format: _0x72a210 });
      } catch (_0x446ca7) {
        _0x4fb689["textContent"] = "导出失败：" + _0x446ca7["message"];
      }
    },
  }));
  _0x45403e["push"]({ label: "关闭", run: (_0x2a98f4) => _0x2a98f4["close"]() });
  let _0x540c27 = _0x425552["ui"]["dialog"](
    _0x447ff0["ownerIds"] ? "所选型材加工图" : "所选连接加工图",
    _0x5119f5,
    { width: 0x460, buttons: _0x45403e, modal: !0x1, report: !0x0 },
  );
  _0x540c27["dataset"]["modal"] = "false";
  let _0x2d684d = _0x425552["doc"]["on"]("project-context", () => {
    _0x540c27["open"] && _0x540c27["close"]();
  });
  return (
    _0x540c27["addEventListener"]("close", () => {
      (_0x2d684d(), URL["revokeObjectURL"](_0x408df0));
    }),
    _0x540c27
  );
}
export { N as a, A as b, T as c };
