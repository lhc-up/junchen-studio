import {
  a as _0x5493f9,
  b as _0x5e1a77,
  c as _0x234e7b,
  d as _0x427752,
  e as _0xdb5a0e,
  f as _0x21b8d6,
  g as _0x26283a,
  i as _0x3e482a,
} from "./chunk-R4YZWOVQ.js";
import { a as _0x34b564, b as _0x352150 } from "./chunk-ZHDFT73S.js";
import { m as _0x53c3e0 } from "./chunk-XMH4N5LU.js";
import "./chunk-EI7TSDDX.js";
import "./chunk-T7GLXWM6.js";
import "./chunk-WOMNMX6Q.js";
import "./chunk-EFCIVH6J.js";
import { A as _0x4dad57 } from "./chunk-GISH4TRA.js";
import "./chunk-FDZ32DBG.js";
import "./chunk-KMEMMADF.js";
import "./chunk-IKMDM3HU.js";
var c = (_0x892c01) => Math["round"](_0x892c01 * 0x2) / 0x2;
async function Je(
  _0x3a3fa5,
  { selectionIds: _0x3759c1 = [..._0x3a3fa5["doc"]["selection"]] } = {},
) {
  let _0x292bf6 = _0x3a3fa5["doc"]["state"],
    _0x329c39 = _0x3759c1["map"]((_0xb6063a) =>
      _0x292bf6["entities"]["find"]((_0x2fb3fb) => _0x2fb3fb["id"] === _0xb6063a),
    )["filter"]((_0x282283) => _0x282283 && !_0x282283["hidden"] && !_0x282283["locked"]),
    _0x4e2b48 = _0x329c39["filter"](
      (_0x1572af) => _0x4dad57(_0x1572af, _0x292bf6) && _0x1572af["type"] !== "component",
    ),
    _0x2130f4 = _0x329c39["filter"](
      (_0x3c3718) =>
        _0x3c3718["type"] === "component" &&
        _0x292bf6["definitions"][_0x3c3718["componentId"]]?.["kind"] === "profile",
    );
  if (!_0x4e2b48["length"])
    return (
      _0x3a3fa5["ui"]["message"](
        "请先框选至少\x201\x20块板材（可同时框选相邻或中间的铝型材，一键联动开灯槽+打穿线孔）",
        !0x0,
      ),
      null
    );
  let _0x3e0552 = _0x4e2b48["map"]((_0x470a82) => {
    let _0x485c24 = _0x427752(_0x470a82, _0x292bf6);
    if (!_0x485c24) return null;
    let _0x4540f3 = _0x485c24["thickness"] < 0xa,
      _0x19bb9b = _0x4540f3
        ? [{ id: "w-tl", kind: "corner-notch", corner: "tl", w: 0xf, h: 0xf }]
        : [];
    return {
      board: _0x470a82,
      frame: _0x485c24,
      slotEnabled: !_0x4540f3,
      slot: _0xdb5a0e(_0x485c24),
      wireHoles: _0x19bb9b,
    };
  })["filter"](Boolean);
  if (!_0x3e0552["length"])
    return (_0x3a3fa5["ui"]["message"]("所选板材尺寸或类型不支持开灯槽", !0x0), null);
  let _0x40bc46 = 0x0,
    _0x309d59 = _0x34b564(_0x3a3fa5["doc"], "light-channel") || {},
    _0x36cddd = {
      presetId: _0x309d59["presetId"] || "10x10",
      housingColor: _0x309d59["housingColor"] || "black",
      colorTemp: _0x309d59["colorTemp"] || "4000K",
      colorHex: _0x309d59["colorHex"] || "#ff9d42",
      brightness: _0x309d59["brightness"] ?? 0x55,
      enabled: _0x309d59["enabled"] !== !0x1,
      wireHoleDiameterMm: _0x309d59["wireHoleDiameterMm"] ?? 0x8,
    },
    _0x2a7b3d = [],
    _0x1aa0d7 = [],
    _0x27e73b = () => {
      let _0x383aab = new Map(
          _0x2a7b3d["map"]((_0xe9cbff) => [
            _0xe9cbff["profileId"] +
              ":" +
              _0xe9cbff["face"] +
              ":" +
              Math["round"](_0xe9cbff["z"] / 0xa),
            _0xe9cbff,
          ]),
        ),
        _0x30c3f7 = _0x26283a(
          _0x292bf6,
          _0x3e0552["filter"]((_0x2d3e43) => _0x2d3e43["slotEnabled"]),
          _0x2130f4["map"]((_0x48c047) => _0x48c047["id"]),
          { wireHoleDiameterMm: _0x36cddd["wireHoleDiameterMm"] },
        );
      ((_0x2a7b3d = _0x30c3f7["holes"]["map"]((_0x37283a) => {
        let _0x15e2cb =
            _0x37283a["profileId"] +
            ":" +
            _0x37283a["face"] +
            ":" +
            Math["round"](_0x37283a["z"] / 0xa),
          _0x56562d = _0x383aab["get"](_0x15e2cb);
        return _0x56562d
          ? {
              ..._0x37283a,
              z: _0x56562d["z"],
              offset: _0x56562d["offset"],
              diameter: _0x56562d["diameter"],
              face: _0x56562d["face"],
              enabled: _0x56562d["enabled"],
            }
          : { ..._0x37283a, enabled: !0x0 };
      })),
        (_0x1aa0d7 = _0x30c3f7["routes"]));
    };
  _0x27e73b();
  let _0x1b536a = _0x53c3e0("div", {
      class: "yj-dialog-fill\x20yj-fill-grid",
      style: "display:grid;grid-template-columns:1.1fr\x201fr;gap:14px;align-items:stretch;",
    }),
    _0x11eb07 = _0x53c3e0("div", {
      class: "yj-fill-col",
      style: "display:flex;flex-direction:column;gap:8px;min-width:0;",
    }),
    _0x514d92 = _0x53c3e0("div", {
      class: "yj-fill-col",
      style:
        "display:flex;flex-direction:column;gap:10px;max-height:70vh;overflow-y:auto;overflow-x:hidden;padding-right:6px;min-width:0;",
    }),
    _0x1b7a09 = _0x53c3e0("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" }),
    _0x1b8003 = _0x53c3e0("div", {
      class: "yj-fill-stage",
      style:
        "position:relative;border:1px\x20solid\x20var(--border,#cbd5e1);border-radius:8px;background:#f8fafc;overflow:hidden;user-select:none;",
    }),
    _0x4cbe70 = document["createElement"]("canvas");
  ((_0x4cbe70["width"] = 0x208),
    (_0x4cbe70["height"] = 0x17c),
    (_0x4cbe70["style"]["cssText"] = "width:100%;height:360px;display:block;cursor:grab;"));
  let _0x1c7d85 = _0x53c3e0("div", {
    class: "muted",
    style: "font-size:12px;",
    text: "提示：在画布上按住灯槽或橙色「过线小孔」可直接拖动调整位置；黄色虚线表示与铝型材穿线孔联动。",
  });
  (_0x1b8003["append"](_0x4cbe70), _0x11eb07["append"](_0x1b7a09, _0x1b8003, _0x1c7d85));
  let _0x25cfa5 = _0x53c3e0("select", { "aria-label": "灯槽规格" });
  for (let _0xd0d9a2 of _0x5493f9)
    _0x25cfa5["append"](_0x53c3e0("option", { value: _0xd0d9a2["id"], text: _0xd0d9a2["name"] }));
  let _0x4331c7 = _0x53c3e0("input", {
      type: "number",
      min: "4",
      max: "40",
      step: "0.5",
      value: "10",
    }),
    _0x3025f1 = _0x53c3e0("input", {
      type: "number",
      min: "2",
      max: "20",
      step: "0.5",
      value: "10",
    }),
    _0x15a067 = _0x53c3e0(
      "select",
      {},
      _0x53c3e0("option", { value: "x", text: "横向（沿板宽）" }),
      _0x53c3e0("option", { value: "y", text: "纵向（沿板高）" }),
    ),
    _0xb95a53 = _0x53c3e0(
      "select",
      {},
      _0x53c3e0("option", { value: "bottom", text: "底面开槽（向下照明）" }),
      _0x53c3e0("option", { value: "top", text: "顶面开槽（向上照明）" }),
    ),
    _0x199eca = _0x53c3e0("input", {
      type: "number",
      min: "5",
      max: "5000",
      step: "0.5",
      value: "60",
    }),
    _0x21473e = _0x53c3e0("input", {
      type: "number",
      min: "0",
      max: "5000",
      step: "0.5",
      value: "20",
    }),
    _0x2fe4ab = _0x53c3e0("input", {
      type: "number",
      min: "0",
      max: "5000",
      step: "0.5",
      value: "20",
    }),
    _0x1190c4 = _0x53c3e0(
      "select",
      {},
      _0x53c3e0("option", { value: "both", text: "两端出线（串联走线）" }),
      _0x53c3e0("option", { value: "start", text: "仅起点端出线" }),
      _0x53c3e0("option", { value: "end", text: "仅末端出线" }),
    ),
    _0x6efa74 = _0x53c3e0(
      "select",
      {},
      _0x53c3e0("option", { value: "black", text: "雅黑阳极铝槽" }),
      _0x53c3e0("option", { value: "silver", text: "本色银灰铝槽" }),
    ),
    _0xb60087 = _0x53c3e0("select", {});
  for (let _0x4e7ba9 of _0x5e1a77)
    _0xb60087["append"](_0x53c3e0("option", { value: _0x4e7ba9["id"], text: _0x4e7ba9["label"] }));
  _0xb60087["value"] = _0x36cddd["colorTemp"];
  let _0x4f907e = _0x53c3e0("input", {
      type: "color",
      value: _0x36cddd["colorHex"],
      style: "width:44px;height:28px;padding:0;border:none;",
    }),
    _0x1dd516 = _0x53c3e0("input", {
      type: "range",
      min: "10",
      max: "100",
      step: "5",
      value: String(_0x36cddd["brightness"]),
    }),
    _0x28a6af = _0x53c3e0("span", {
      text: _0x36cddd["brightness"] + "%",
      style: "font-size:12px;min-width:34px;",
    }),
    _0x78fb9e = _0x53c3e0("input", { type: "checkbox", checked: !0x0 }),
    _0x5b0734 = _0x53c3e0("input", {
      type: "number",
      min: "4",
      max: "20",
      step: "0.5",
      value: String(_0x36cddd["wireHoleDiameterMm"]),
    }),
    _0x9fda26 = _0x53c3e0("div", {
      style: "height:14px;border-radius:7px;border:1px\x20solid\x20#cbd5e1;transition:all\x20.15s;",
    }),
    _0x4ec194 = _0x53c3e0("input", { type: "checkbox", checked: !0x0 }),
    _0x2a0d01 = _0x53c3e0("div", { style: "display:flex;flex-direction:column;gap:6px;" }),
    _0x3b8173 = (_0x1cc9fa) => {
      let _0x39443d = _0x3e0552[_0x40bc46],
        _0x3ee89b = _0x39443d["wireHoles"]["findIndex"](
          (_0x273cb0) => _0x273cb0["kind"] === "corner-notch" && _0x273cb0["corner"] === _0x1cc9fa,
        );
      (_0x3ee89b >= 0x0
        ? _0x39443d["wireHoles"]["splice"](_0x3ee89b, 0x1)
        : _0x39443d["wireHoles"]["push"]({
            id: "w-" + _0x1cc9fa,
            kind: "corner-notch",
            corner: _0x1cc9fa,
            w: 0xf,
            h: 0xf,
          }),
        _0x8c0253());
    },
    _0x2ee627 = _0x53c3e0("div", {
      style: "display:grid;grid-template-columns:repeat(4,1fr);gap:5px;",
    }),
    _0x1a555a = {};
  for (let [_0x2e4511, _0xae607b] of [
    ["tl", "左上角缺口"],
    ["tr", "右上角缺口"],
    ["bl", "左下角缺口"],
    ["br", "右下角缺口"],
  ]) {
    let _0x4be11d = _0x53c3e0("button", {
      type: "button",
      text: _0xae607b,
      style:
        "font-size:11px;padding:4px\x202px;border-radius:6px;border:1px\x20solid\x20#cbd5e1;background:#f8fafc;color:#1e293b;cursor:pointer;",
      onclick: () => _0x3b8173(_0x2e4511),
    });
    ((_0x1a555a[_0x2e4511] = _0x4be11d), _0x2ee627["append"](_0x4be11d));
  }
  let _0x3586d8 = _0x53c3e0("button", {
      type: "button",
      text: "+\x20自由添加孔",
      style:
        "font-size:11px;padding:3px\x208px;border-radius:6px;border:1px\x20solid\x20#d97706;background:#fffbeb;color:#b45309;cursor:pointer;",
      onclick: () => {
        let _0x45d42a = _0x3e0552[_0x40bc46],
          { frame: _0x4f83a4 } = _0x45d42a;
        (_0x45d42a["wireHoles"]["push"]({
          id: "w" + Date["now"]()["toString"](0x24)["slice"](-0x3),
          x: c(_0x4f83a4["minX"] + _0x4f83a4["width"] / 0x2),
          y: c(_0x4f83a4["minY"] + _0x4f83a4["height"] / 0x2),
          diameter: 0xc,
        }),
          _0x8c0253());
      },
    }),
    _0xfa97c = _0x53c3e0("div", { style: "display:flex;flex-direction:column;gap:6px;" }),
    _0x57d364 = (_0x5d588c, _0x26f820) => (
      (_0x26f820["style"]["width"] = "100%"),
      (_0x26f820["style"]["boxSizing"] = "border-box"),
      _0x53c3e0(
        "label",
        { style: "display:flex;flex-direction:column;gap:3px;font-size:12px;min-width:0;" },
        _0x53c3e0("span", { class: "muted", text: _0x5d588c }),
        _0x26f820,
      )
    ),
    _0x6f22cc = (..._0x3e4d54) =>
      _0x53c3e0(
        "div",
        { style: "display:grid;grid-template-columns:1fr\x201fr;gap:8px;min-width:0;" },
        ..._0x3e4d54,
      ),
    _0x2b655e = _0x53c3e0("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" });
  for (let [_0x124ce1, _0x486dcb] of [
    [
      "靠前\x2050mm",
      (_0x3e617f) => {
        _0x3e617f["slot"]["offsetFromEdgeMm"] = 0x32;
      },
    ],
    [
      "居中",
      (_0x24b6ed) => {
        _0x24b6ed["slot"]["offsetFromEdgeMm"] = c(
          (_0x24b6ed["slot"]["axis"] === "x"
            ? _0x24b6ed["frame"]["height"]
            : _0x24b6ed["frame"]["width"]) / 0x2,
        );
      },
    ],
    [
      "靠后\x2050mm",
      (_0x584bcc) => {
        _0x584bcc["slot"]["offsetFromEdgeMm"] = Math["max"](
          0xf,
          c(
            (_0x584bcc["slot"]["axis"] === "x"
              ? _0x584bcc["frame"]["height"]
              : _0x584bcc["frame"]["width"]) - 0x32,
          ),
        );
      },
    ],
    [
      "通槽（两端到边）",
      (_0x4a24f3) => {
        ((_0x4a24f3["slot"]["startMarginMm"] = 0x0), (_0x4a24f3["slot"]["endMarginMm"] = 0x0));
      },
    ],
  ])
    _0x2b655e["append"](
      _0x53c3e0("button", {
        type: "button",
        text: _0x124ce1,
        style: "font-size:11px;padding:3px\x208px;",
        onclick: () => {
          (_0x486dcb(_0x3e0552[_0x40bc46]), _0xce83e6(), _0x27e73b(), _0x8c0253());
        },
      }),
    );
  (_0x514d92["append"](
    _0x53c3e0(
      "div",
      { style: "display:flex;justify-content:space-between;align-items:center;" },
      _0x53c3e0("strong", { text: "1.\x20灯槽尺寸与位置（当前板件）" }),
      _0x53c3e0(
        "label",
        { style: "display:flex;align-items:center;gap:4px;font-size:12px;" },
        _0x4ec194,
        "本板开灯槽",
      ),
    ),
    _0x6f22cc(_0x57d364("标准规格", _0x25cfa5), _0x57d364("开槽面", _0xb95a53)),
    _0x6f22cc(_0x57d364("槽宽\x20(mm)", _0x4331c7), _0x57d364("槽深\x20(mm)", _0x3025f1)),
    _0x6f22cc(_0x57d364("灯槽方向", _0x15a067), _0x57d364("距边距\x20(mm)", _0x199eca)),
    _0x6f22cc(_0x57d364("起点缩进\x20(mm)", _0x21473e), _0x57d364("末端缩进\x20(mm)", _0x2fe4ab)),
    _0x57d364("穿线出线端", _0x1190c4),
    _0x2b655e,
    _0x53c3e0("hr", {
      style: "border:none;border-top:1px\x20solid\x20var(--border,#e2e8f0);margin:2px\x200;",
    }),
    _0x53c3e0(
      "div",
      { style: "display:flex;justify-content:space-between;align-items:center;gap:8px;" },
      _0x53c3e0("strong", { text: "2.\x20背板\x20/\x20四角过线小孔（可画布拖拽）" }),
      _0x3586d8,
    ),
    _0x2ee627,
    _0x2a0d01,
    _0x53c3e0("hr", {
      style: "border:none;border-top:1px\x20solid\x20var(--border,#e2e8f0);margin:2px\x200;",
    }),
    _0x53c3e0("strong", { text: "3.\x20发光灯带与色温" }),
    _0x6f22cc(_0x57d364("铝槽颜色", _0x6efa74), _0x57d364("色温\x20/\x20光色", _0xb60087)),
    _0x53c3e0(
      "div",
      { style: "display:flex;align-items:center;gap:8px;" },
      _0x53c3e0(
        "label",
        { style: "display:flex;align-items:center;gap:4px;font-size:12px;" },
        _0x78fb9e,
        "开启发光",
      ),
      _0x4f907e,
      _0x53c3e0("span", { class: "muted", text: "亮度", style: "font-size:12px;" }),
      _0x1dd516,
      _0x28a6af,
    ),
    _0x9fda26,
    _0x53c3e0("hr", {
      style: "border:none;border-top:1px\x20solid\x20var(--border,#e2e8f0);margin:2px\x200;",
    }),
    _0x53c3e0(
      "div",
      { style: "display:flex;justify-content:space-between;align-items:center;gap:8px;" },
      _0x53c3e0("strong", { text: "4.\x20联动铝型材穿线孔" }),
      _0x53c3e0(
        "label",
        { style: "display:flex;align-items:center;gap:4px;font-size:12px;" },
        _0x53c3e0("span", { class: "muted", text: "孔径\x20Ø" }),
        _0x5b0734,
        _0x53c3e0("span", { text: "mm" }),
      ),
    ),
    _0xfa97c,
  ),
    _0x1b536a["append"](_0x11eb07, _0x514d92));
  let _0x4a99d8 = { scale: 0x1, ox: 0x0, oy: 0x0 },
    _0x1bfcc5 = () => {
      let _0x5dd1c8 = _0x4cbe70["getContext"]("2d"),
        _0xf64ddb = _0x3e0552[_0x40bc46],
        { frame: _0x42a7e0, slot: _0x2747b2 } = _0xf64ddb,
        _0x300cee = _0x21b8d6(_0x42a7e0, _0x2747b2),
        _0x9698fc = _0x4cbe70["width"],
        _0x2a8ec4 = _0x4cbe70["height"],
        _0x10a112 = 0x2e;
      _0x5dd1c8["clearRect"](0x0, 0x0, _0x9698fc, _0x2a8ec4);
      let _0x347827 = Math["min"](
          (_0x9698fc - _0x10a112 * 0x2) / Math["max"](0x1, _0x42a7e0["width"]),
          (_0x2a8ec4 - _0x10a112 * 0x2) / Math["max"](0x1, _0x42a7e0["height"]),
        ),
        _0x342f21 =
          (_0x9698fc - _0x42a7e0["width"] * _0x347827) / 0x2 - _0x42a7e0["minX"] * _0x347827,
        _0x2aa90f =
          (_0x2a8ec4 + _0x42a7e0["height"] * _0x347827) / 0x2 + _0x42a7e0["minY"] * _0x347827;
      _0x4a99d8 = { scale: _0x347827, ox: _0x342f21, oy: _0x2aa90f };
      let _0x198c95 = (_0x394cac) => _0x342f21 + _0x394cac * _0x347827,
        _0x1be5f8 = (_0x569ed6) => _0x2aa90f - _0x569ed6 * _0x347827;
      if (
        (_0x5dd1c8["save"](),
        _0x5dd1c8["beginPath"](),
        _0x42a7e0["polygon"]["forEach"](([_0x1959da, _0x867c4e], _0x41286c) => {
          _0x41286c === 0x0
            ? _0x5dd1c8["moveTo"](_0x198c95(_0x1959da), _0x1be5f8(_0x867c4e))
            : _0x5dd1c8["lineTo"](_0x198c95(_0x1959da), _0x1be5f8(_0x867c4e));
        }),
        _0x5dd1c8["closePath"](),
        (_0x5dd1c8["fillStyle"] = "#f3e3c6"),
        _0x5dd1c8["fill"](),
        (_0x5dd1c8["lineWidth"] = 1.8),
        (_0x5dd1c8["strokeStyle"] = "#334155"),
        _0x5dd1c8["stroke"](),
        (_0x5dd1c8["fillStyle"] = "#475569"),
        (_0x5dd1c8["font"] = "12px\x20sans-serif"),
        (_0x5dd1c8["textAlign"] = "center"),
        _0x5dd1c8["fillText"](
          "宽\x20" + _0x42a7e0["width"] + "\x20mm（板厚\x20" + _0x42a7e0["thickness"] + "\x20mm）",
          _0x198c95((_0x42a7e0["minX"] + _0x42a7e0["maxX"]) / 0x2),
          _0x1be5f8(_0x42a7e0["maxY"]) - 0xe,
        ),
        _0x5dd1c8["save"](),
        _0x5dd1c8["translate"](
          _0x198c95(_0x42a7e0["minX"]) - 0x10,
          _0x1be5f8((_0x42a7e0["minY"] + _0x42a7e0["maxY"]) / 0x2),
        ),
        _0x5dd1c8["rotate"](-Math["PI"] / 0x2),
        _0x5dd1c8["fillText"]("高\x20" + _0x42a7e0["height"] + "\x20mm", 0x0, 0x0),
        _0x5dd1c8["restore"](),
        _0xf64ddb["slotEnabled"])
      ) {
        let _0x528934 = _0x198c95(_0x300cee["cx"] - _0x300cee["w"] / 0x2),
          _0x20180 = _0x1be5f8(_0x300cee["cy"] + _0x300cee["h"] / 0x2),
          _0x534bba = Math["max"](0x4, _0x300cee["w"] * _0x347827),
          _0x371ab6 = Math["max"](0x4, _0x300cee["h"] * _0x347827),
          _0x48980e = _0x234e7b(_0x36cddd["colorTemp"], _0x36cddd["colorHex"]);
        if (
          ((_0x5dd1c8["fillStyle"] =
            _0x36cddd["housingColor"] === "silver" ? "#94a3b8" : "#1e293b"),
          _0x5dd1c8["fillRect"](_0x528934 - 1.5, _0x20180 - 1.5, _0x534bba + 0x3, _0x371ab6 + 0x3),
          _0x36cddd["enabled"]
            ? (_0x5dd1c8["save"](),
              (_0x5dd1c8["shadowColor"] = _0x48980e),
              (_0x5dd1c8["shadowBlur"] = 0xc * (_0x36cddd["brightness"] / 0x64)),
              (_0x5dd1c8["fillStyle"] = _0x48980e),
              _0x5dd1c8["fillRect"](_0x528934, _0x20180, _0x534bba, _0x371ab6),
              _0x5dd1c8["restore"]())
            : ((_0x5dd1c8["fillStyle"] = "#e2e8f0"),
              _0x5dd1c8["fillRect"](_0x528934, _0x20180, _0x534bba, _0x371ab6)),
          (_0x5dd1c8["strokeStyle"] = "#2563eb"),
          (_0x5dd1c8["lineWidth"] = 0x1),
          _0x5dd1c8["setLineDash"]([0x4, 0x3]),
          _0x2747b2["axis"] === "x")
        ) {
          let _0x5348f0 = _0x198c95(_0x300cee["cx"]);
          (_0x5dd1c8["beginPath"](),
            _0x5dd1c8["moveTo"](_0x5348f0, _0x1be5f8(_0x42a7e0["minY"])),
            _0x5dd1c8["lineTo"](_0x5348f0, _0x1be5f8(_0x300cee["cy"])),
            _0x5dd1c8["stroke"](),
            (_0x5dd1c8["fillStyle"] = "#1d4ed8"),
            (_0x5dd1c8["font"] = "bold\x2011px\x20sans-serif"),
            (_0x5dd1c8["textAlign"] = "left"),
            _0x5dd1c8["fillText"](
              _0x2747b2["offsetFromEdgeMm"] + "\x20mm",
              _0x5348f0 + 0x5,
              _0x1be5f8((_0x42a7e0["minY"] + _0x300cee["cy"]) / 0x2),
            ));
        } else {
          let _0x30fed5 = _0x1be5f8(_0x300cee["cy"]);
          (_0x5dd1c8["beginPath"](),
            _0x5dd1c8["moveTo"](_0x198c95(_0x42a7e0["minX"]), _0x30fed5),
            _0x5dd1c8["lineTo"](_0x198c95(_0x300cee["cx"]), _0x30fed5),
            _0x5dd1c8["stroke"](),
            (_0x5dd1c8["fillStyle"] = "#1d4ed8"),
            (_0x5dd1c8["font"] = "bold\x2011px\x20sans-serif"),
            (_0x5dd1c8["textAlign"] = "center"),
            _0x5dd1c8["fillText"](
              _0x2747b2["offsetFromEdgeMm"] + "\x20mm",
              _0x198c95((_0x42a7e0["minX"] + _0x300cee["cx"]) / 0x2),
              _0x30fed5 - 0x6,
            ));
        }
        let _0x16a0b5 = _0x1aa0d7["filter"](
          (_0x2a132b) => _0x2a132b["fromBoardId"] === _0x42a7e0["id"],
        );
        for (let _0x487dbe of ["start", "end"]) {
          if (_0x2747b2["wireExit"] !== "both" && _0x2747b2["wireExit"] !== _0x487dbe) continue;
          let _0x5ca53b = _0x487dbe === "start" ? _0x300cee["startPt"] : _0x300cee["endPt"],
            _0x4586fb = _0x487dbe === "start" ? _0x300cee["startDir"] : _0x300cee["endDir"],
            _0x15e447 = _0x198c95(_0x5ca53b[0x0]),
            _0x1776cf = _0x1be5f8(_0x5ca53b[0x1]),
            _0x19685c = _0x16a0b5["find"]((_0x518596) => _0x518596["endSide"] === _0x487dbe);
          (_0x5dd1c8["setLineDash"]([0x3, 0x3]),
            (_0x5dd1c8["strokeStyle"] = _0x19685c ? "#d97706" : "#94a3b8"),
            (_0x5dd1c8["lineWidth"] = 0x2),
            _0x5dd1c8["beginPath"](),
            _0x5dd1c8["moveTo"](_0x15e447, _0x1776cf),
            _0x5dd1c8["lineTo"](
              _0x15e447 + _0x4586fb[0x0] * 0x18,
              _0x1776cf - _0x4586fb[0x1] * 0x18,
            ),
            _0x5dd1c8["stroke"](),
            _0x5dd1c8["setLineDash"]([]),
            (_0x5dd1c8["fillStyle"] = _0x19685c ? "#f59e0b" : "#94a3b8"),
            _0x5dd1c8["beginPath"](),
            _0x5dd1c8["arc"](
              _0x15e447 + _0x4586fb[0x0] * 0x18,
              _0x1776cf - _0x4586fb[0x1] * 0x18,
              4.5,
              0x0,
              Math["PI"] * 0x2,
            ),
            _0x5dd1c8["fill"](),
            _0x19685c &&
              ((_0x5dd1c8["fillStyle"] = "#b45309"),
              (_0x5dd1c8["font"] = "bold\x2010px\x20sans-serif"),
              (_0x5dd1c8["textAlign"] = "center"),
              _0x5dd1c8["fillText"](
                "穿线→" + _0x19685c["profileName"],
                _0x15e447 + _0x4586fb[0x0] * 0x1a,
                _0x1776cf - _0x4586fb[0x1] * 0x1a - 0x8,
              )));
        }
      }
      for (let _0x10bc72 of _0xf64ddb["wireHoles"] || []) {
        if (_0x10bc72["kind"] === "corner-notch") {
          let _0x1e13d2 = _0x10bc72["w"] || 0xf,
            _0x4556a2 = _0x10bc72["h"] || 0xf,
            _0x2fd6c3 = _0x10bc72["corner"]["endsWith"]("l")
              ? _0x198c95(_0x42a7e0["minX"])
              : _0x198c95(_0x42a7e0["maxX"] - _0x1e13d2),
            _0x295957 = _0x10bc72["corner"]["startsWith"]("t")
              ? _0x1be5f8(_0x42a7e0["maxY"])
              : _0x1be5f8(_0x42a7e0["minY"] + _0x4556a2),
            _0x5c663f = Math["max"](0x8, _0x1e13d2 * _0x347827),
            _0x22e923 = Math["max"](0x8, _0x4556a2 * _0x347827);
          (_0x5dd1c8["setLineDash"]([0x4, 0x2]),
            (_0x5dd1c8["fillStyle"] = "#f8fafc"),
            _0x5dd1c8["fillRect"](_0x2fd6c3, _0x295957, _0x5c663f, _0x22e923),
            (_0x5dd1c8["fillStyle"] = "rgba(245,158,11,0.28)"),
            _0x5dd1c8["fillRect"](_0x2fd6c3, _0x295957, _0x5c663f, _0x22e923),
            (_0x5dd1c8["strokeStyle"] = "#d97706"),
            (_0x5dd1c8["lineWidth"] = 0x2),
            _0x5dd1c8["strokeRect"](_0x2fd6c3, _0x295957, _0x5c663f, _0x22e923),
            _0x5dd1c8["setLineDash"]([]),
            (_0x5dd1c8["fillStyle"] = "#b45309"),
            (_0x5dd1c8["font"] = "bold\x2010px\x20sans-serif"),
            (_0x5dd1c8["textAlign"] = "center"),
            _0x5dd1c8["fillText"](
              "缺口\x20" + _0x1e13d2 + "×" + _0x4556a2,
              _0x2fd6c3 + _0x5c663f / 0x2,
              _0x295957 + (_0x10bc72["corner"]["startsWith"]("t") ? -0x6 : _0x22e923 + 0xc),
            ));
          continue;
        }
        let _0x53b29b = _0x198c95(_0x10bc72["x"]),
          _0x30a331 = _0x1be5f8(_0x10bc72["y"]),
          _0xd7da3d = Math["max"](0x6, (_0x10bc72["diameter"] / 0x2) * _0x347827);
        (_0x5dd1c8["setLineDash"]([]),
          (_0x5dd1c8["fillStyle"] = "rgba(245,158,11,0.28)"),
          (_0x5dd1c8["strokeStyle"] = "#d97706"),
          (_0x5dd1c8["lineWidth"] = 0x2),
          _0x5dd1c8["beginPath"](),
          _0x5dd1c8["arc"](_0x53b29b, _0x30a331, _0xd7da3d, 0x0, Math["PI"] * 0x2),
          _0x5dd1c8["fill"](),
          _0x5dd1c8["stroke"](),
          (_0x5dd1c8["fillStyle"] = "#b45309"),
          (_0x5dd1c8["font"] = "bold\x2010px\x20sans-serif"),
          (_0x5dd1c8["textAlign"] = "center"),
          _0x5dd1c8["fillText"](
            "过线孔\x20Ø" + _0x10bc72["diameter"],
            _0x53b29b,
            _0x30a331 - _0xd7da3d - 0x5,
          ),
          _0x5dd1c8["setLineDash"]([0x3, 0x3]),
          (_0x5dd1c8["strokeStyle"] = "rgba(217,119,6,0.55)"),
          (_0x5dd1c8["lineWidth"] = 0x1),
          _0x5dd1c8["beginPath"](),
          _0x5dd1c8["moveTo"](_0x198c95(_0x42a7e0["minX"]), _0x30a331),
          _0x5dd1c8["lineTo"](_0x53b29b - _0xd7da3d, _0x30a331),
          _0x5dd1c8["moveTo"](_0x53b29b, _0x1be5f8(_0x42a7e0["minY"])),
          _0x5dd1c8["lineTo"](_0x53b29b, _0x30a331 + _0xd7da3d),
          _0x5dd1c8["stroke"]());
      }
      _0x5dd1c8["restore"]();
    },
    _0x784a3d = null;
  (_0x4cbe70["addEventListener"]("pointerdown", (_0x5e3848) => {
    let _0x86de7b = _0x4cbe70["getBoundingClientRect"](),
      _0x3df43f =
        (_0x5e3848["clientX"] - _0x86de7b["left"]) * (_0x4cbe70["width"] / _0x86de7b["width"]),
      _0x1d589c =
        (_0x5e3848["clientY"] - _0x86de7b["top"]) * (_0x4cbe70["height"] / _0x86de7b["height"]),
      _0x3ef365 = _0x3e0552[_0x40bc46];
    for (let _0x4d99fe = 0x0; _0x4d99fe < (_0x3ef365["wireHoles"] || [])["length"]; _0x4d99fe++) {
      let _0x53f174 = _0x3ef365["wireHoles"][_0x4d99fe];
      if (_0x53f174["kind"] === "corner-notch") continue;
      let _0x5eb121 = _0x4a99d8["ox"] + _0x53f174["x"] * _0x4a99d8["scale"],
        _0x298126 = _0x4a99d8["oy"] - _0x53f174["y"] * _0x4a99d8["scale"],
        _0x211eed = Math["max"](0xa, (_0x53f174["diameter"] / 0x2) * _0x4a99d8["scale"] + 0x6);
      if (Math["hypot"](_0x3df43f - _0x5eb121, _0x1d589c - _0x298126) <= _0x211eed) {
        ((_0x784a3d = { kind: "wireHole", index: _0x4d99fe }),
          _0x4cbe70["setPointerCapture"](_0x5e3848["pointerId"]),
          (_0x4cbe70["style"]["cursor"] = "grabbing"));
        return;
      }
    }
    if (_0x3ef365["slotEnabled"]) {
      let _0x17cc86 = _0x21b8d6(_0x3ef365["frame"], _0x3ef365["slot"]),
        _0x1155a5 = _0x4a99d8["ox"] + (_0x17cc86["cx"] - _0x17cc86["w"] / 0x2) * _0x4a99d8["scale"],
        _0x4bf76d = _0x4a99d8["ox"] + (_0x17cc86["cx"] + _0x17cc86["w"] / 0x2) * _0x4a99d8["scale"],
        _0x43e0e3 = _0x4a99d8["oy"] - (_0x17cc86["cy"] + _0x17cc86["h"] / 0x2) * _0x4a99d8["scale"],
        _0x1b395c = _0x4a99d8["oy"] - (_0x17cc86["cy"] - _0x17cc86["h"] / 0x2) * _0x4a99d8["scale"];
      _0x3df43f >= _0x1155a5 - 0xe &&
        _0x3df43f <= _0x4bf76d + 0xe &&
        _0x1d589c >= _0x43e0e3 - 0xe &&
        _0x1d589c <= _0x1b395c + 0xe &&
        ((_0x784a3d = { kind: "slot" }),
        _0x4cbe70["setPointerCapture"](_0x5e3848["pointerId"]),
        (_0x4cbe70["style"]["cursor"] = "grabbing"));
    }
  }),
    _0x4cbe70["addEventListener"]("pointermove", (_0x4a535a) => {
      if (!_0x784a3d) return;
      let _0x197020 = _0x4cbe70["getBoundingClientRect"](),
        _0x3f1545 =
          (_0x4a535a["clientX"] - _0x197020["left"]) * (_0x4cbe70["width"] / _0x197020["width"]),
        _0x5ad11e =
          (_0x4a535a["clientY"] - _0x197020["top"]) * (_0x4cbe70["height"] / _0x197020["height"]),
        _0x54907a = _0x3e0552[_0x40bc46],
        { frame: _0x3563c7, slot: _0x4fc995 } = _0x54907a,
        _0x33bf1f = (_0x3f1545 - _0x4a99d8["ox"]) / _0x4a99d8["scale"],
        _0x2d4ee9 = (_0x4a99d8["oy"] - _0x5ad11e) / _0x4a99d8["scale"];
      if (_0x784a3d["kind"] === "wireHole") {
        let _0x492449 = _0x54907a["wireHoles"][_0x784a3d["index"]];
        if (!_0x492449) return;
        let _0x497b90 = _0x492449["diameter"] / 0x2 + 0x2;
        ((_0x492449["x"] = c(
          Math["max"](
            _0x3563c7["minX"] + _0x497b90,
            Math["min"](_0x3563c7["maxX"] - _0x497b90, _0x33bf1f),
          ),
        )),
          (_0x492449["y"] = c(
            Math["max"](
              _0x3563c7["minY"] + _0x497b90,
              Math["min"](_0x3563c7["maxY"] - _0x497b90, _0x2d4ee9),
            ),
          )),
          _0x8c0253());
        return;
      }
      if (_0x4fc995["axis"] === "x") {
        let _0x2070df = c(_0x2d4ee9 - _0x3563c7["minY"]);
        _0x4fc995["offsetFromEdgeMm"] = Math["max"](
          _0x4fc995["grooveWidthMm"] / 0x2 + 0x5,
          Math["min"](_0x3563c7["height"] - _0x4fc995["grooveWidthMm"] / 0x2 - 0x5, _0x2070df),
        );
      } else {
        let _0x5cc49d = c(_0x33bf1f - _0x3563c7["minX"]);
        _0x4fc995["offsetFromEdgeMm"] = Math["max"](
          _0x4fc995["grooveWidthMm"] / 0x2 + 0x5,
          Math["min"](_0x3563c7["width"] - _0x4fc995["grooveWidthMm"] / 0x2 - 0x5, _0x5cc49d),
        );
      }
      ((_0x199eca["value"] = String(_0x4fc995["offsetFromEdgeMm"])), _0x27e73b(), _0x8c0253());
    }));
  let _0x5f08a7 = () => {
    ((_0x784a3d = null), (_0x4cbe70["style"]["cursor"] = "grab"));
  };
  (_0x4cbe70["addEventListener"]("pointerup", _0x5f08a7),
    _0x4cbe70["addEventListener"]("pointercancel", _0x5f08a7));
  let _0xce83e6 = () => {
      let _0x15451e = _0x3e0552[_0x40bc46],
        { slot: _0x1241c0 } = _0x15451e;
      ((_0x4ec194["checked"] = _0x15451e["slotEnabled"]),
        (_0x4331c7["value"] = String(_0x1241c0["grooveWidthMm"])),
        (_0x3025f1["value"] = String(_0x1241c0["grooveDepthMm"])),
        (_0x15a067["value"] = _0x1241c0["axis"]),
        (_0xb95a53["value"] = _0x1241c0["face"]),
        (_0x199eca["value"] = String(_0x1241c0["offsetFromEdgeMm"])),
        (_0x21473e["value"] = String(_0x1241c0["startMarginMm"])),
        (_0x2fe4ab["value"] = String(_0x1241c0["endMarginMm"])),
        (_0x1190c4["value"] = _0x1241c0["wireExit"]));
    },
    _0x3ebf6d = () => {
      _0x2a0d01["replaceChildren"]();
      let _0x18617c = _0x3e0552[_0x40bc46],
        { frame: _0x2b8043, wireHoles: _0x39bf5 } = _0x18617c;
      for (let [_0x1fff36, _0xf077c4] of Object["entries"](_0x1a555a)) {
        let _0x2a1baf = _0x39bf5["some"]((_0x240461) => _0x240461["corner"] === _0x1fff36);
        ((_0xf077c4["style"]["borderColor"] = _0x2a1baf ? "#d97706" : "#cbd5e1"),
          (_0xf077c4["style"]["background"] = _0x2a1baf ? "#fef3c7" : "#f8fafc"),
          (_0xf077c4["style"]["color"] = _0x2a1baf ? "#b45309" : "#1e293b"),
          (_0xf077c4["style"]["fontWeight"] = _0x2a1baf ? "600" : "500"));
      }
      if (!_0x39bf5["length"]) {
        _0x2a0d01["append"](
          _0x53c3e0("p", {
            class: "muted",
            style: "font-size:12px;margin:0;",
            text: "点击上方「左上角\x20/\x20右上角\x20/\x20左下角\x20/\x20右下角」快速开过线孔，开孔后可在画布直接拖动或改大小。",
          }),
        );
        return;
      }
      let _0x42c63d = { tl: "左上角缺口", tr: "右上角缺口", bl: "左下角缺口", br: "右下角缺口" };
      _0x39bf5["forEach"]((_0x305695, _0xabada2) => {
        let _0x1a22d4 = _0x53c3e0("button", {
          type: "button",
          text: "删除",
          style: "font-size:11px;padding:2px\x206px;",
          onclick: () => {
            (_0x39bf5["splice"](_0xabada2, 0x1), _0x8c0253());
          },
        });
        if (_0x305695["kind"] === "corner-notch") {
          let _0x3745e2 = _0x53c3e0("input", {
              type: "number",
              step: "1",
              min: "6",
              max: "120",
              value: String(_0x305695["w"] || 0xf),
              style: "width:54px;",
              onchange: () => {
                ((_0x305695["w"] = Math["max"](0x6, c(Number(_0x3745e2["value"]) || 0xf))),
                  _0x1bfcc5());
              },
            }),
            _0x18e781 = _0x53c3e0("input", {
              type: "number",
              step: "1",
              min: "6",
              max: "120",
              value: String(_0x305695["h"] || 0xf),
              style: "width:54px;",
              onchange: () => {
                ((_0x305695["h"] = Math["max"](0x6, c(Number(_0x18e781["value"]) || 0xf))),
                  _0x1bfcc5());
              },
            });
          _0x2a0d01["append"](
            _0x53c3e0(
              "div",
              {
                style:
                  "display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:5px\x208px;border:1px\x20solid\x20#fed7aa;border-radius:6px;background:#fffbeb;font-size:12px;",
              },
              _0x53c3e0("strong", { text: _0x42c63d[_0x305695["corner"]] || "角缺口" }),
              _0x53c3e0("span", { text: "宽" }),
              _0x3745e2,
              _0x53c3e0("span", { text: "×\x20高" }),
              _0x18e781,
              _0x53c3e0("span", { text: "mm" }),
              _0x1a22d4,
            ),
          );
          return;
        }
        let _0x3753bb = _0x53c3e0("input", {
            type: "number",
            step: "0.5",
            value: String(c(_0x305695["x"] - _0x2b8043["minX"])),
            style: "width:62px;",
            onchange: () => {
              ((_0x305695["x"] = c(_0x2b8043["minX"] + (Number(_0x3753bb["value"]) || 0x0))),
                _0x1bfcc5());
            },
          }),
          _0x9436f0 = _0x53c3e0("input", {
            type: "number",
            step: "0.5",
            value: String(c(_0x305695["y"] - _0x2b8043["minY"])),
            style: "width:62px;",
            onchange: () => {
              ((_0x305695["y"] = c(_0x2b8043["minY"] + (Number(_0x9436f0["value"]) || 0x0))),
                _0x1bfcc5());
            },
          }),
          _0x486f05 = _0x53c3e0("input", {
            type: "number",
            step: "0.5",
            min: "4",
            max: "80",
            value: String(_0x305695["diameter"]),
            style: "width:54px;",
            onchange: () => {
              ((_0x305695["diameter"] = Math["max"](0x4, c(Number(_0x486f05["value"]) || 0xc))),
                _0x1bfcc5());
            },
          });
        _0x2a0d01["append"](
          _0x53c3e0(
            "div",
            {
              style:
                "display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:5px\x208px;border:1px\x20solid\x20#fed7aa;border-radius:6px;background:#fffbeb;font-size:12px;",
            },
            _0x53c3e0("strong", { text: "圆孔" + (_0xabada2 + 0x1) }),
            _0x53c3e0("span", { text: "X=" }),
            _0x3753bb,
            _0x53c3e0("span", { text: "Y=" }),
            _0x9436f0,
            _0x53c3e0("span", { text: "Ø" }),
            _0x486f05,
            _0x1a22d4,
          ),
        );
      });
    },
    _0x4401c5 = () => {
      (_0x1b7a09["replaceChildren"](),
        _0x3e0552["forEach"]((_0x15c947, _0x445c05) => {
          let _0x593030 = _0x445c05 === _0x40bc46;
          _0x1b7a09["append"](
            _0x53c3e0("button", {
              type: "button",
              text:
                _0x15c947["frame"]["name"] +
                "（" +
                _0x15c947["frame"]["width"] +
                "×" +
                _0x15c947["frame"]["height"] +
                "）",
              style:
                "font-size:12px;padding:4px\x2010px;border-radius:6px;" +
                (_0x593030 ? "background:#2563eb;color:#fff;border-color:#2563eb;" : ""),
              onclick: () => {
                ((_0x40bc46 = _0x445c05), _0xce83e6(), _0x8c0253());
              },
            }),
          );
        }));
    },
    _0x36b28b = () => {
      let _0x24fd87 = _0x234e7b(_0x36cddd["colorTemp"], _0x36cddd["colorHex"]);
      ((_0x4f907e["hidden"] = _0x36cddd["colorTemp"] !== "custom"),
        (_0x28a6af["textContent"] = _0x36cddd["brightness"] + "%"),
        _0x36cddd["enabled"]
          ? ((_0x9fda26["style"]["background"] = _0x24fd87),
            (_0x9fda26["style"]["boxShadow"] =
              "0\x200\x20" +
              Math["round"]((0xe * _0x36cddd["brightness"]) / 0x64) +
              "px\x20" +
              _0x24fd87))
          : ((_0x9fda26["style"]["background"] = "#e2e8f0"),
            (_0x9fda26["style"]["boxShadow"] = "none")));
    },
    _0x580c08 = () => {
      if ((_0xfa97c["replaceChildren"](), !_0x2a7b3d["length"])) {
        _0xfa97c["append"](
          _0x53c3e0("p", {
            class: "muted",
            style: "font-size:12px;margin:0;",
            text: "暂未检测到灯槽出线端邻近的铝型材；如需联动打穿线孔，请同时框选灯槽两侧或中间的铝型材。",
          }),
        );
        return;
      }
      for (let _0x52b3e2 of _0x2a7b3d) {
        let _0x4c59a1 = _0x53c3e0("input", {
            type: "checkbox",
            checked: _0x52b3e2["enabled"] !== !0x1,
            onchange: () => {
              _0x52b3e2["enabled"] = _0x4c59a1["checked"];
            },
          }),
          _0x176879 = _0x53c3e0(
            "select",
            { style: "width:54px;" },
            ...["A", "B", "C", "D"]["map"]((_0xb5668a) =>
              _0x53c3e0("option", { value: _0xb5668a, text: _0xb5668a + "面" }),
            ),
          );
        ((_0x176879["value"] = _0x52b3e2["face"]),
          (_0x176879["onchange"] = () => {
            _0x52b3e2["face"] = _0x176879["value"];
          }));
        let _0x19bb2b = _0x53c3e0("input", {
          type: "number",
          step: "0.5",
          min: "5",
          max: String(Math["max"](0xa, _0x52b3e2["profileLength"] - 0x5)),
          value: String(_0x52b3e2["z"]),
          style: "width:68px;",
        });
        _0x19bb2b["onchange"] = () => {
          _0x52b3e2["z"] = c(Number(_0x19bb2b["value"]) || _0x52b3e2["z"]);
        };
        let _0x273e42 = _0x53c3e0("input", {
          type: "number",
          step: "0.5",
          min: "4",
          max: "20",
          value: String(_0x52b3e2["diameter"]),
          style: "width:54px;",
        });
        _0x273e42["onchange"] = () => {
          _0x52b3e2["diameter"] = c(Number(_0x273e42["value"]) || 0x8);
        };
        let _0x1f8df9 =
            _0x52b3e2["boardNames"]["length"] > 0x1
              ? "（串联\x20" + _0x52b3e2["boardNames"]["join"]("\x20↔\x20") + "）"
              : "（连\x20" + _0x52b3e2["boardNames"][0x0] + "）",
          _0x1d22d3 = _0x53c3e0(
            "div",
            {
              style:
                "display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px\x208px;border:1px\x20solid\x20#e2e8f0;border-radius:6px;background:#fff;font-size:12px;",
            },
            _0x4c59a1,
            _0x53c3e0("strong", { text: _0x52b3e2["partNumber"] }),
            _0x53c3e0("span", { class: "muted", text: _0x1f8df9 }),
            _0x176879,
            _0x53c3e0("span", { text: "Z=" }),
            _0x19bb2b,
            _0x53c3e0("span", { text: "Ø" }),
            _0x273e42,
          );
        _0xfa97c["append"](_0x1d22d3);
      }
    },
    _0x8c0253 = () => {
      (_0x4401c5(), _0x3ebf6d(), _0x36b28b(), _0x580c08(), _0x1bfcc5());
    };
  ((_0x4ec194["onchange"] = () => {
    ((_0x3e0552[_0x40bc46]["slotEnabled"] = _0x4ec194["checked"]), _0x27e73b(), _0x8c0253());
  }),
    (_0x25cfa5["onchange"] = () => {
      _0x36cddd["presetId"] = _0x25cfa5["value"];
      let _0x1c3643 = _0x5493f9["find"]((_0x324d06) => _0x324d06["id"] === _0x25cfa5["value"]);
      if (_0x1c3643 && _0x1c3643["id"] !== "custom") {
        for (let _0x268333 of _0x3e0552)
          ((_0x268333["slot"]["grooveWidthMm"] = _0x1c3643["widthMm"]),
            (_0x268333["slot"]["grooveDepthMm"] = Math["min"](
              _0x1c3643["depthMm"],
              Math["max"](0x2, _0x268333["frame"]["thickness"] - 0x2),
            )));
        (_0xce83e6(), _0x27e73b(), _0x8c0253());
      }
    }));
  let _0x4860a0 = (_0x4cb2e2, _0x154f8e) => {
    _0x4cb2e2["onchange"] = () => {
      (_0x154f8e(_0x3e0552[_0x40bc46]), _0x27e73b(), _0x8c0253());
    };
  };
  (_0x4860a0(_0x4331c7, (_0xad5b17) => {
    ((_0xad5b17["slot"]["grooveWidthMm"] = c(Number(_0x4331c7["value"]) || 0xa)),
      (_0x25cfa5["value"] = "custom"));
  }),
    _0x4860a0(_0x3025f1, (_0x52b130) => {
      ((_0x52b130["slot"]["grooveDepthMm"] = c(Number(_0x3025f1["value"]) || 0xa)),
        (_0x25cfa5["value"] = "custom"));
    }),
    _0x4860a0(_0x15a067, (_0x41e619) => {
      ((_0x41e619["slot"]["axis"] = _0x15a067["value"]),
        (_0x41e619["slot"]["offsetFromEdgeMm"] = c(
          (_0x41e619["slot"]["axis"] === "x"
            ? _0x41e619["frame"]["height"]
            : _0x41e619["frame"]["width"]) / 0x2,
        )),
        (_0x199eca["value"] = String(_0x41e619["slot"]["offsetFromEdgeMm"])));
    }),
    _0x4860a0(_0xb95a53, (_0x34d10b) => {
      _0x34d10b["slot"]["face"] = _0xb95a53["value"];
    }),
    _0x4860a0(_0x199eca, (_0x7074f9) => {
      _0x7074f9["slot"]["offsetFromEdgeMm"] = c(Number(_0x199eca["value"]) || 0x32);
    }),
    _0x4860a0(_0x21473e, (_0x5c58c2) => {
      _0x5c58c2["slot"]["startMarginMm"] = c(Number(_0x21473e["value"]) || 0x0);
    }),
    _0x4860a0(_0x2fe4ab, (_0x1d88d0) => {
      _0x1d88d0["slot"]["endMarginMm"] = c(Number(_0x2fe4ab["value"]) || 0x0);
    }),
    _0x4860a0(_0x1190c4, (_0x3139ff) => {
      _0x3139ff["slot"]["wireExit"] = _0x1190c4["value"];
    }),
    (_0x6efa74["onchange"] = () => {
      ((_0x36cddd["housingColor"] = _0x6efa74["value"]), _0x1bfcc5());
    }),
    (_0xb60087["onchange"] = () => {
      ((_0x36cddd["colorTemp"] = _0xb60087["value"]), _0x36b28b(), _0x1bfcc5());
    }),
    (_0x4f907e["oninput"] = () => {
      ((_0x36cddd["colorHex"] = _0x4f907e["value"]), _0x36b28b(), _0x1bfcc5());
    }),
    (_0x1dd516["oninput"] = () => {
      ((_0x36cddd["brightness"] = Number(_0x1dd516["value"]) || 0x55), _0x36b28b(), _0x1bfcc5());
    }),
    (_0x78fb9e["onchange"] = () => {
      ((_0x36cddd["enabled"] = _0x78fb9e["checked"]), _0x36b28b(), _0x1bfcc5());
    }),
    (_0x5b0734["onchange"] = () => {
      _0x36cddd["wireHoleDiameterMm"] = c(Number(_0x5b0734["value"]) || 0x8);
      for (let _0x325ade of _0x2a7b3d) _0x325ade["diameter"] = _0x36cddd["wireHoleDiameterMm"];
      _0x580c08();
    }),
    _0xce83e6(),
    _0x8c0253());
  let _0x110c2c = !0x1;
  return _0x3a3fa5["ui"]["dialog"](
    "灯槽与穿线联动系统（开灯槽\x20·\x20型材穿线孔\x20·\x20发光灯带）",
    _0x1b536a,
    {
      width: 0x3d4,
      buttons: [
        { label: "取消", run: (_0xa52a54) => _0xa52a54["close"]() },
        {
          label: "一键生成灯槽与穿线孔",
          primary: !0x0,
          run: async (_0x3a3d1d) => {
            if (_0x110c2c) return;
            _0x110c2c = !0x0;
            let _0x552468 = _0x3a3d1d["querySelector"](".dialog-buttons\x20.primary");
            _0x552468 &&
              ((_0x552468["disabled"] = !0x0), (_0x552468["textContent"] = "正在联动开槽与打孔…"));
            try {
              let _0x550815 = await _0x3e482a(_0x3a3fa5, {
                ..._0x36cddd,
                boards: _0x3e0552["map"]((_0x1236bd) => ({
                  boardId: _0x1236bd["board"]["id"],
                  slotEnabled: _0x1236bd["slotEnabled"],
                  slot: _0x1236bd["slot"],
                  wireHoles: _0x1236bd["wireHoles"],
                })),
                holes: _0x2a7b3d,
              });
              (_0x352150(_0x3a3fa5["doc"], "light-channel", _0x36cddd),
                _0x3a3fa5["ui"]["message"](
                  "灯槽联动完成：已处理\x20" +
                    _0x550815["boards"] +
                    "\x20块板件、生成\x20" +
                    _0x550815["channels"] +
                    "\x20条发光灯带、" +
                    (_0x550815["wireHoles"] || 0x0) +
                    "\x20个板面过线孔、" +
                    _0x550815["holes"] +
                    "\x20处铝型材穿线孔",
                ),
                _0x3a3d1d["close"]());
            } catch (_0x2da8fe) {
              _0x3a3fa5["ui"]["message"](
                "灯槽生成失败：" + (_0x2da8fe?.["message"] || _0x2da8fe),
                !0x0,
              );
            } finally {
              ((_0x110c2c = !0x1),
                _0x552468 &&
                  ((_0x552468["disabled"] = !0x1),
                  (_0x552468["textContent"] = "一键生成灯槽与穿线孔")));
            }
          },
        },
      ],
    },
  );
}
export { Je as openLightChannelDialog };
