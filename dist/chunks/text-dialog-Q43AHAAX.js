import {
  a as _0x52a2d1,
  b as _0x5141c5,
  d as _0x3747d7,
  e as _0x49c6d5,
} from "./chunk-XPCRW4QI.js";
import { m as _0x2da48a } from "./chunk-XMH4N5LU.js";
import "./chunk-EI7TSDDX.js";
import "./chunk-T7GLXWM6.js";
import { Wb as _0x3576b4 } from "./chunk-WOMNMX6Q.js";
import "./chunk-EFCIVH6J.js";
import "./chunk-GISH4TRA.js";
import "./chunk-FDZ32DBG.js";
import "./chunk-KMEMMADF.js";
import "./chunk-IKMDM3HU.js";
var j = [
  { id: "aluminum-white", label: "铝合金\x20·\x20白色喷涂（招牌常用）" },
  { id: "aluminum-black", label: "铝合金\x20·\x20黑色阳极" },
  { id: "aluminum-natural", label: "铝合金\x20·\x20本色" },
  { id: "steel-polished", label: "钢\x20·\x20拉丝金属" },
  { id: "acrylic-clear", label: "亚克力\x20·\x20透明" },
  { id: "marine-plywood-mp-wd-01", label: "海洋板\x20·\x20白桦\x20MP-WD-01" },
  { id: "marine-plywood-mp-wd-11", label: "海洋板\x20·\x20柚木\x20MP-WD-11" },
  { id: "marine-plywood-mp-wd-06", label: "海洋板\x20·\x20浅纹胡桃\x20MP-WD-06" },
  { id: "marine-plywood-mp-bk-01", label: "海洋板\x20·\x20玄墨黑\x20MP-BK-01" },
];
async function U(_0x280108, _0x1ebdb4 = null) {
  let _0xad2038 = _0x1ebdb4
      ? _0x280108["doc"]["state"]["definitions"][_0x1ebdb4["componentId"]]
      : null,
    _0x2d6240 = _0x3747d7(_0xad2038?.["textSpec"] || _0x5141c5),
    _0x58756e = _0x1ebdb4?.["materialId"] || "aluminum-white",
    _0x4f2453 = _0x2da48a("div", { class: "help" }),
    _0x7845a8 = _0x2da48a("form"),
    _0x2fb8ba = _0x2da48a("p", {
      class: "muted",
      text: "内置字体均采用\x20SIL\x20OFL\x201.1\x20协议，可免费商用；生成后可用右侧「材质\x20/\x20贴图」或油漆桶（G）赋予任意木纹、亚克力、金属或自定义颜色。",
    }),
    _0x2d78c8 = _0x2da48a("textarea", {
      rows: 0x3,
      required: "",
      placeholder: "输入需要生成的\x203D\x20文字（支持多行换行）",
      style:
        "width:100%;box-sizing:border-box;font-family:inherit;resize:vertical;padding:6px\x208px;",
    });
  _0x2d78c8["value"] = _0x2d6240["text"];
  let _0x22aad6 = _0x2da48a("select", { "aria-label": "免费商用字体" });
  for (let _0x395e52 of _0x52a2d1)
    _0x22aad6["append"](
      _0x2da48a("option", {
        value: _0x395e52["id"],
        text: _0x395e52["name"] + "\x20·\x20" + _0x395e52["tag"] + "（免费商用）",
      }),
    );
  _0x22aad6["value"] = _0x2d6240["fontId"];
  let _0x447618 = _0x2da48a("input", {
      type: "number",
      min: "10",
      max: "2000",
      step: "1",
      required: "",
      value: String(_0x2d6240["sizeMm"]),
    }),
    _0xf474b7 = _0x2da48a("input", {
      type: "number",
      min: "1",
      max: "300",
      step: "0.5",
      required: "",
      value: String(_0x2d6240["depthMm"]),
    }),
    _0x3114d5 = _0x2da48a("input", {
      type: "number",
      min: "0",
      max: "10",
      step: "0.5",
      required: "",
      value: String(_0x2d6240["bevelMm"]),
    }),
    _0x1f1709 = _0x2da48a("input", {
      type: "number",
      min: "-50",
      max: "200",
      step: "1",
      required: "",
      value: String(_0x2d6240["letterSpacingMm"]),
    }),
    _0x44158b = _0x2da48a("input", {
      type: "number",
      min: "0.9",
      max: "3",
      step: "0.05",
      required: "",
      value: String(_0x2d6240["lineHeight"]),
    }),
    _0x30f3f4 = _0x2da48a(
      "select",
      { "aria-label": "多行对齐" },
      _0x2da48a("option", { value: "center", text: "居中对齐" }),
      _0x2da48a("option", { value: "left", text: "左对齐" }),
      _0x2da48a("option", { value: "right", text: "右对齐" }),
    );
  _0x30f3f4["value"] = _0x2d6240["align"];
  let _0x42640d = _0x2da48a(
    "select",
    { "aria-label": "摆放朝向" },
    _0x2da48a("option", { value: "standing", text: "立放（广告牌\x20/\x20门头正面）" }),
    _0x2da48a("option", { value: "flat", text: "平放（桌面\x20/\x20台面顶面）" }),
  );
  _0x42640d["value"] = _0x2d6240["orientation"];
  let _0x3adf96 = _0x2da48a("select", { "aria-label": "初始材质" }),
    _0x2971d2 = _0x280108["materials"]?.["list"]?.() || [],
    _0x2a6888 = new Set();
  for (let _0x34d831 of j)
    (_0x3adf96["append"](_0x2da48a("option", { value: _0x34d831["id"], text: _0x34d831["label"] })),
      _0x2a6888["add"](_0x34d831["id"]));
  if (_0x58756e && !_0x2a6888["has"](_0x58756e)) {
    let _0x26d3d0 = _0x2971d2["find"]((_0x213d6e) => _0x213d6e["id"] === _0x58756e);
    _0x3adf96["append"](
      _0x2da48a("option", { value: _0x58756e, text: _0x26d3d0?.["name"] || _0x58756e }),
    );
  }
  _0x3adf96["value"] = _0x58756e;
  let _0x1bb24e = (_0x1c36b4, _0x250ef9) =>
      _0x2da48a("label", {}, _0x2da48a("span", { text: _0x1c36b4 }), _0x250ef9),
    _0x1c7ec1 = _0x2da48a("div", {
      style: "display:grid;grid-template-columns:1fr\x201fr;gap:8px\x2012px;margin-top:8px;",
    });
  (_0x1c7ec1["append"](
    _0x1bb24e("字高\x20(mm)", _0x447618),
    _0x1bb24e("厚度\x20(mm)", _0xf474b7),
    _0x1bb24e("边缘倒角\x20(mm)", _0x3114d5),
    _0x1bb24e("字间距\x20(mm)", _0x1f1709),
    _0x1bb24e("行距倍数", _0x44158b),
    _0x1bb24e("多行对齐", _0x30f3f4),
    _0x1bb24e("摆放朝向", _0x42640d),
    _0x1bb24e("初始材质", _0x3adf96),
  ),
    _0x7845a8["append"](
      _0x2da48a(
        "label",
        { style: "display:block;margin-bottom:8px;" },
        _0x2da48a("span", {
          text: "文字内容（支持回车换行）",
          style: "display:block;margin-bottom:4px;",
        }),
        _0x2d78c8,
      ),
      _0x2da48a(
        "label",
        { style: "display:block;margin-bottom:8px;" },
        _0x2da48a("span", {
          text: "字体（全部免费商用\x20·\x20SIL\x20OFL\x201.1）",
          style: "display:block;margin-bottom:4px;",
        }),
        _0x22aad6,
      ),
      _0x1c7ec1,
    ),
    _0x4f2453["append"](_0x2fb8ba, _0x7845a8));
  let _0x47e071 = !0x1,
    _0x1aa964 = _0x280108["ui"]["dialog"](
      _0x1ebdb4 ? "编辑\x203D\x20文字" : "生成\x203D\x20文字",
      _0x4f2453,
      {
        width: 0x208,
        buttons: [
          { label: "取消", run: (_0x337f65) => _0x337f65["close"]() },
          {
            label: _0x1ebdb4 ? "更新\x203D\x20文字" : "生成\x203D\x20文字",
            primary: !0x0,
            run: () => _0x7845a8["requestSubmit"](),
          },
        ],
      },
    ),
    _0x37fa9f = _0x1aa964["querySelector"](".dialog-buttons\x20.primary");
  return (
    (_0x7845a8["onsubmit"] = async (_0x2ae10d) => {
      if ((_0x2ae10d["preventDefault"](), _0x47e071 || !_0x7845a8["reportValidity"]())) return;
      if (!_0x2d78c8["value"]["trim"]()) {
        _0x2fb8ba["textContent"] = "请输入至少一个字符。";
        return;
      }
      ((_0x47e071 = !0x0),
        (_0x37fa9f["disabled"] = !0x0),
        (_0x37fa9f["textContent"] = "正在生成立体轮廓…"));
      try {
        let _0x44c506 = _0x3747d7({
            text: _0x2d78c8["value"],
            fontId: _0x22aad6["value"],
            sizeMm: Number(_0x447618["value"]),
            depthMm: Number(_0xf474b7["value"]),
            bevelMm: Number(_0x3114d5["value"]),
            letterSpacingMm: Number(_0x1f1709["value"]),
            lineHeight: Number(_0x44158b["value"]),
            align: _0x30f3f4["value"],
            orientation: _0x42640d["value"],
          }),
          _0x2c1d80 = await _0x49c6d5(_0x44c506),
          _0x22c3b9 = _0x3adf96["value"] || "aluminum-white";
        if (_0x1ebdb4)
          (_0x280108["doc"]["transact"]("编辑\x203D\x20文字", (_0x59e3ed) => {
            let _0x294760 = _0x59e3ed["entities"]["find"](
              (_0x33c79d) => _0x33c79d["id"] === _0x1ebdb4["id"],
            );
            if (!_0x294760) throw Error("该\x203D\x20文字已不存在");
            ((_0x59e3ed["definitions"][_0x2c1d80["id"]] = _0x2c1d80),
              (_0x294760["componentId"] = _0x2c1d80["id"]),
              (_0x294760["name"] = _0x2c1d80["name"]),
              (_0x294760["materialId"] = _0x22c3b9));
          }),
            _0x280108["doc"]["select"]([_0x1ebdb4["id"]]),
            _0x280108["ui"]["message"](
              "已更新\x203D\x20文字（" +
                _0x2c1d80["bounds"]["size"]
                  ["map"]((_0x502f95) => Math["round"](_0x502f95))
                  ["join"]("\x20×\x20") +
                "\x20mm）",
            ));
        else {
          let _0x47563a = _0x280108["viewport"]?.["controls"]?.["target"],
            _0x91f10b = Number["isFinite"](_0x47563a?.["x"]) ? Math["round"](_0x47563a["x"]) : 0x0,
            _0x70b433 = Number["isFinite"](_0x47563a?.["y"]) ? Math["round"](_0x47563a["y"]) : 0x0,
            _0x2b4b63 = Number["isFinite"](_0x47563a?.["z"])
              ? Math["max"](0x0, Math["round"](_0x47563a["z"]))
              : 0x0,
            _0x1fca78 = _0x3576b4("component", {
              componentId: _0x2c1d80["id"],
              name: _0x2c1d80["name"],
              position: [_0x91f10b, _0x70b433, _0x2b4b63],
              materialId: _0x22c3b9,
            });
          (_0x280108["doc"]["transact"]("生成\x203D\x20文字", (_0xed2fc1) => {
            ((_0xed2fc1["definitions"][_0x2c1d80["id"]] = _0x2c1d80),
              _0xed2fc1["entities"]["push"](_0x1fca78));
          }),
            _0x280108["doc"]["select"]([_0x1fca78["id"]]),
            _0x280108["ui"]["message"](
              "已生成\x203D\x20文字（" +
                _0x2c1d80["bounds"]["size"]
                  ["map"]((_0x57b8a3) => Math["round"](_0x57b8a3))
                  ["join"]("\x20×\x20") +
                "\x20mm），可按\x20M\x20移动或用材质面板/油漆桶(G)附材质",
            ));
        }
        _0x1aa964["close"]();
      } catch (_0x10fd03) {
        _0x2fb8ba["textContent"] = "生成失败：" + (_0x10fd03?.["message"] || _0x10fd03);
      } finally {
        ((_0x47e071 = !0x1),
          (_0x37fa9f["disabled"] = !0x1),
          (_0x37fa9f["textContent"] = _0x1ebdb4 ? "更新\x203D\x20文字" : "生成\x203D\x20文字"));
      }
    }),
    _0x1aa964
  );
}
export { U as openTextDialog };
