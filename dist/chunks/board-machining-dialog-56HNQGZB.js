import { m as _0x4550b1 } from "./chunk-XMH4N5LU.js";
import "./chunk-EI7TSDDX.js";
import "./chunk-T7GLXWM6.js";
import { a as _0x1137c0 } from "./chunk-EFCIVH6J.js";
import {
  A as _0x464651,
  C as _0x1c08b0,
  D as _0x4b4d32,
  E as _0x492d74,
  F as _0x2a687b,
  G as _0x14c187,
  H as _0x4cc678,
  J as _0x4284d9,
  x as _0xefc42a,
  y as _0x437683,
  z as _0x24445d,
} from "./chunk-GISH4TRA.js";
import "./chunk-IKMDM3HU.js";
var me = "http://www.w3.org/2000/svg",
  y = (_0x82bb59, _0x53411b = {}, _0x5f0d09 = null) => {
    let _0x557f58 = document["createElementNS"](me, _0x82bb59);
    for (let [_0x510c82, _0x3f4c31] of Object["entries"](_0x53411b))
      _0x3f4c31 != null && _0x557f58["setAttribute"](_0x510c82, String(_0x3f4c31));
    return (_0x5f0d09 !== null && (_0x557f58["textContent"] = _0x5f0d09), _0x557f58);
  },
  w = (_0x47dee7) => _0x1137c0(Math["round"](_0x47dee7 * 0xa) / 0xa),
  fe = ["左下", "右下", "右上", "左上"],
  he = {
    select: "M5\x203l14\x208-6\x201.6L9.5\x2019z",
    circle: "M12\x204a8\x208\x200\x201\x200\x200\x2016a8\x208\x200\x201\x200\x200-16z",
    rect: "M4\x206h16v12H4z",
    slot: "M8\x208h8a4\x204\x200\x200\x201\x200\x208H8a4\x204\x200\x200\x201\x200-8z",
    arch: "M5\x2020V12a7\x207\x200\x200\x201\x2014\x200v8z",
    groove: "M3\x2010h18M3\x2014h18M6\x2010v4M18\x2010v4",
    outline:
      "M4\x2011V9a5\x205\x200\x200\x201\x205-5h6a5\x205\x200\x200\x201\x205\x205v6a5\x205\x200\x200\x201-5\x205H9a5\x205\x200\x200\x201-5-5v-2",
  },
  xe = {
    circle: { w: 0x23, h: 0x23 },
    rect: { w: 0x64, h: 0x32, r: 0x0 },
    slot: { w: 0x3c, h: 0xc },
    arch: { w: 0x3c, h: 0x50 },
  };
function we(_0x2486a7) {
  let _0x1b4438 = [..._0x2486a7["doc"]["selection"]];
  if (_0x1b4438["length"] !== 0x1) return null;
  let _0x424349 = _0x2486a7["doc"]["state"]["entities"]["find"](
    (_0xd62d16) => _0xd62d16["id"] === _0x1b4438[0x0],
  );
  return _0x464651(_0x424349, _0x2486a7["doc"]["state"]) ? _0x424349 : null;
}
function ve(_0x3eeb93, _0x45eeb5) {
  if (!_0x464651(_0x45eeb5, _0x3eeb93["doc"]["state"]))
    throw Error("请先选中一块板件（木板、亚克力或带门板/亚克力的柜门）");
  if (_0x45eeb5["locked"]) throw Error("板件已锁定，请先解锁");
  let _0x425f01 = _0x1c08b0(_0x45eeb5, _0x3eeb93["doc"]["state"]),
    _0x21afea = _0x24445d(_0x45eeb5, _0x3eeb93["doc"]["state"]),
    _0x4c2ca3 = _0x425f01["polygon"]["map"]((_0x34a893) => _0x34a893[0x0]),
    _0x3d7dea = _0x425f01["polygon"]["map"]((_0x35405d) => _0x35405d[0x1]),
    _0x1e1740 = {
      minX: Math["min"](..._0x4c2ca3),
      minY: Math["min"](..._0x3d7dea),
      maxX: Math["max"](..._0x4c2ca3),
      maxY: Math["max"](..._0x3d7dea),
    };
  ((_0x1e1740["w"] = _0x1e1740["maxX"] - _0x1e1740["minX"]),
    (_0x1e1740["h"] = _0x1e1740["maxY"] - _0x1e1740["minY"]));
  let _0x4efd83 = _0x4b4d32(_0x45eeb5, _0x3eeb93["doc"]["state"]);
  ((_0x4efd83["outline"] = {
    kind: "base",
    radii: [0x0, 0x0, 0x0, 0x0],
    archRise: Math["round"](Math["min"](_0x1e1740["w"] / 0x4, _0x1e1740["h"] / 0x3)),
    ..._0x4efd83["outline"],
  }),
    (_0x4efd83["outline"]["radii"] = [0x0, 0x1, 0x2, 0x3]["map"](
      (_0x303a94) => Number(_0x4efd83["outline"]["radii"]?.[_0x303a94]) || 0x0,
    )));
  let _0x5be512 = _0x4efd83["features"][0x0]?.["id"] || null,
    _0x269563 = _0x5be512 ? "feature" : "outline",
    _0x27b7f0 = "select",
    _0x1b8cdc = 0x1,
    _0x20c85c = [0x0, 0x0],
    _0x558a6d = null,
    _0x15173d = [],
    _0x59b75f = 0x0,
    _0x57f7c4 = null,
    _0x383fd6 = !0x1,
    _0x1a22ab = [],
    _0x24d40f = () => {
      (_0x1a22ab["push"](JSON["stringify"](_0x4efd83)),
        _0x1a22ab["length"] > 0x50 && _0x1a22ab["shift"]());
    },
    _0x2e59a0 = _0x4efd83["features"]["reduce"](
      (_0x837abc, _0x1d253d) =>
        Math["max"](_0x837abc, Number(String(_0x1d253d["id"])["replace"](/\D/g, "")) || 0x0),
      0x0,
    ),
    _0x4a30e8 = () => "F" + ++_0x2e59a0,
    _0x15ba81 = () =>
      _0x4efd83["features"]["find"]((_0x132515) => _0x132515["id"] === _0x5be512) || null,
    _0x56362a = _0x4550b1("div", { class: "bm-root", tabindex: "0" }),
    _0x385381 = _0x4550b1("div", { class: "bm-head" }),
    _0x43a36e = _0x4550b1("div", { class: "bm-seg", role: "group", "aria-label": "板材类型" }),
    _0x18e7a0 = _0x4550b1("span", {
      class: "bm-chip",
      text:
        w(_0x1e1740["w"]) + "\x20×\x20" + w(_0x1e1740["h"]) + "\x20×\x20" + w(_0x21afea) + "\x20mm",
    });
  _0x385381["append"](_0x43a36e, _0x18e7a0);
  let _0x4b4830 = _0x4550b1("div", { class: "bm-rail", role: "toolbar", "aria-label": "加工工具" }),
    _0x3f3812 = _0x4550b1("div", { class: "bm-stage" }),
    _0x10026c = y("svg", { class: "bm-canvas" }),
    _0x2a76c7 = _0x4550b1("div", { class: "bm-coord" });
  _0x3f3812["append"](_0x10026c, _0x2a76c7);
  let _0x40ce2d = _0x4550b1("div", { class: "bm-side" }),
    _0x32791d = _0x4550b1("div", { class: "bm-foot" }),
    _0x55a710 = _0x4550b1("span", { class: "bm-status" }),
    _0x3a9e1d = _0x4550b1("button", { type: "button", class: "bm-btn", text: "重置加工" }),
    _0x2ddd7a = _0x4550b1("button", { type: "button", class: "bm-btn", text: "取消" }),
    _0x1811ad = _0x3eeb93["doc"]["state"]["entities"]["filter"]((_0x52fc00) => {
      if (
        _0x52fc00["id"] === _0x45eeb5["id"] ||
        _0x52fc00["locked"] ||
        !_0x464651(_0x52fc00, _0x3eeb93["doc"]["state"])
      )
        return !0x1;
      try {
        let _0x4521c8 = _0x1c08b0(_0x52fc00, _0x3eeb93["doc"]["state"]),
          _0x1d0ccb = _0x4521c8["polygon"]["map"]((_0x52fa90) => _0x52fa90[0x0]),
          _0x328ebd = _0x4521c8["polygon"]["map"]((_0x2ca623) => _0x2ca623[0x1]),
          _0x4b861c = Math["max"](..._0x1d0ccb) - Math["min"](..._0x1d0ccb),
          _0x485460 = Math["max"](..._0x328ebd) - Math["min"](..._0x328ebd);
        return (
          Math["abs"](_0x4b861c - _0x1e1740["w"]) <= 0x1 &&
          Math["abs"](_0x485460 - _0x1e1740["h"]) <= 0x1
        );
      } catch {
        return !0x1;
      }
    }),
    _0xc74278 = _0x1811ad["length"]
      ? _0x4550b1("button", {
          type: "button",
          class: "bm-btn",
          text: "同步同尺寸\x20(" + (_0x1811ad["length"] + 0x1) + "块)",
          title:
            "将当前加工一键复制到全部\x20" +
            (_0x1811ad["length"] + 0x1) +
            "\x20块\x20" +
            w(_0x1e1740["w"]) +
            "×" +
            w(_0x1e1740["h"]) +
            "\x20mm\x20同尺寸板件/门板",
        })
      : null,
    _0x4ee7fa = _0x4550b1("button", {
      type: "button",
      class: "bm-btn\x20primary",
      text: "应用到板件",
    });
  _0x32791d["append"](
    _0x55a710,
    _0x3a9e1d,
    _0x2ddd7a,
    ...(_0xc74278 ? [_0xc74278] : []),
    _0x4ee7fa,
  );
  let _0x4615d5 = _0x4550b1("div", { class: "bm-body" }, _0x4b4830, _0x3f3812, _0x40ce2d);
  _0x56362a["append"](_0x385381, _0x4615d5, _0x32791d);
  let _0x1cc3b4 = _0x3eeb93["ui"]["dialog"]("板件加工", _0x56362a, { width: 0x460 });
  _0x1cc3b4["classList"]["add"]("bm-dialog");
  let _0x23a32a = () => {
    _0x383fd6 ||
      ((_0x383fd6 = !0x0), _0x3eeb93["viewport"]["clearPreview"]?.(), _0x1cc3b4["close"]());
  };
  (_0x1cc3b4["addEventListener"]("close", () => {
    ((_0x383fd6 = !0x0), _0x3eeb93["viewport"]["clearPreview"]?.());
  }),
    (_0x2ddd7a["onclick"] = _0x23a32a),
    (_0x3a9e1d["onclick"] = () => {
      (!_0x4efd83["features"]["length"] &&
        (_0x4efd83["outline"]["kind"] || "base") === "base" &&
        !_0x4efd83["outline"]["radii"]["some"]((_0x3a928e) => _0x3a928e > 0x0)) ||
        (_0x24d40f(),
        (_0x4efd83["features"] = []),
        (_0x4efd83["outline"] = {
          kind: "base",
          radii: [0x0, 0x0, 0x0, 0x0],
          archRise: Math["round"](Math["min"](_0x1e1740["w"] / 0x4, _0x1e1740["h"] / 0x3)),
        }),
        (_0x5be512 = null),
        (_0x269563 = "outline"),
        _0x2168f7());
    }));
  let _0x170569 = [
      ["select", "选择\x20/\x20移动\x20\x20V"],
      ["circle", "圆孔\x20\x20C"],
      ["rect", "方孔\x20\x20R"],
      ["slot", "腰圆孔\x20\x20S"],
      ["arch", "拱形孔\x20\x20A"],
      ["groove", "铣槽\x20\x20G（仅木板）"],
      ["outline", "板件外形\x20/\x20四角\x20R\x20边"],
    ],
    _0x18b8d9 = new Map();
  for (let [_0x3de873, _0x57f6ce] of _0x170569) {
    let _0x506bd2 = _0x4550b1("button", {
        type: "button",
        class: "bm-tool",
        title: _0x57f6ce,
        "aria-label": _0x57f6ce,
        "data-bm-tool": _0x3de873,
        onclick: () => {
          if (_0x3de873 === "outline") {
            ((_0x269563 = "outline"), _0xc629de("select"), _0x2809b1(), _0x3f122d());
            return;
          }
          _0xc629de(_0x3de873);
        },
      }),
      _0x449e92 = y("svg", {
        viewBox: "0\x200\x2024\x2024",
        width: 0x14,
        height: 0x14,
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.7,
        "stroke-linejoin": "round",
        "stroke-linecap": "round",
      });
    (_0x449e92["append"](y("path", { d: he[_0x3de873] })),
      _0x506bd2["append"](_0x449e92),
      _0x4b4830["append"](_0x506bd2),
      _0x18b8d9["set"](_0x3de873, _0x506bd2));
  }
  function _0xc629de(_0x346e90) {
    if (_0x346e90 === "groove" && _0x4efd83["material"] === "acrylic") {
      _0x522e47("亚克力板不能铣槽");
      return;
    }
    _0x27b7f0 = _0x346e90;
    for (let [_0x13bf05, _0xc46994] of _0x18b8d9)
      _0xc46994["classList"]["toggle"](
        "active",
        _0x13bf05 === _0x27b7f0 ||
          (_0x13bf05 === "outline" && _0x269563 === "outline" && _0x27b7f0 === "select"),
      );
    _0x10026c["style"]["cursor"] = _0x27b7f0 === "select" ? "default" : "crosshair";
  }
  function _0x31e63a() {
    _0x43a36e["replaceChildren"]();
    for (let [_0xa0b55e, _0x46f7eb] of [
      ["wood", "木板"],
      ["acrylic", "亚克力"],
    ])
      _0x43a36e["append"](
        _0x4550b1("button", {
          type: "button",
          class: _0x4efd83["material"] === _0xa0b55e ? "active" : "",
          text: _0x46f7eb,
          onclick: () => {
            if (_0xa0b55e !== _0x4efd83["material"]) {
              if (
                _0xa0b55e === "acrylic" &&
                _0x4efd83["features"]["some"]((_0x329024) => _0x329024["depth"] != null)
              ) {
                _0x522e47("有铣槽，先改为通孔或删除");
                return;
              }
              (_0x24d40f(),
                (_0x4efd83["material"] = _0xa0b55e),
                _0xa0b55e === "acrylic" && _0x27b7f0 === "groove" && _0xc629de("select"),
                _0x2168f7());
            }
          },
        }),
      );
    _0x18b8d9["get"]("groove")["disabled"] = _0x4efd83["material"] === "acrylic";
  }
  let _0x5a6386 = () => {
      let _0x4afcfb = _0x3f3812["getBoundingClientRect"](),
        _0x2f42c1 = Math["max"](0x140, _0x4afcfb["width"]),
        _0x3d0e2f = Math["max"](0x12c, _0x4afcfb["height"]),
        _0x4db91e = 0x38,
        _0x586f88 = Math["min"](
          (_0x2f42c1 - _0x4db91e * 0x2) / _0x1e1740["w"],
          (_0x3d0e2f - _0x4db91e * 0x2) / _0x1e1740["h"],
        ),
        _0x13d6a6 = _0x586f88 * _0x1b8cdc,
        _0x930fed = (_0x2f42c1 - _0x1e1740["w"] * _0x13d6a6) / 0x2 + _0x20c85c[0x0],
        _0x4ba3f5 = (_0x3d0e2f - _0x1e1740["h"] * _0x13d6a6) / 0x2 + _0x20c85c[0x1];
      return { W: _0x2f42c1, H: _0x3d0e2f, s: _0x13d6a6, ox: _0x930fed, oy: _0x4ba3f5 };
    },
    _0xf52a1e = (_0x3f61d4, _0x412a7e, _0xcbc986) => [
      _0xcbc986["ox"] + (_0x3f61d4 - _0x1e1740["minX"]) * _0xcbc986["s"],
      _0xcbc986["oy"] + (_0x1e1740["maxY"] - _0x412a7e) * _0xcbc986["s"],
    ],
    _0x4ed582 = (_0x5f2a18, _0x1fd55a, _0x509ac2) => [
      _0x1e1740["minX"] + (_0x5f2a18 - _0x509ac2["ox"]) / _0x509ac2["s"],
      _0x1e1740["maxY"] - (_0x1fd55a - _0x509ac2["oy"]) / _0x509ac2["s"],
    ],
    _0x115018 = (_0x30330c, _0x3abce2) =>
      _0x30330c["map"]((_0x525475, _0x4b3ffb) => {
        let [_0x4a210c, _0x31e808] = _0xf52a1e(_0x525475[0x0], _0x525475[0x1], _0x3abce2);
        return (
          "" + (_0x4b3ffb ? "L" : "M") + _0x4a210c["toFixed"](0x2) + "," + _0x31e808["toFixed"](0x2)
        );
      })["join"]("") + "Z",
    _0x3b2628 = (_0x4e6a49) => [
      _0x4e6a49["x"] - _0x1e1740["minX"],
      _0x4e6a49["y"] - _0x1e1740["minY"],
    ];
  function _0x3f122d() {
    let _0x472711 = _0x5a6386();
    (_0x10026c["setAttribute"]("viewBox", "0\x200\x20" + _0x472711["W"] + "\x20" + _0x472711["H"]),
      _0x10026c["setAttribute"]("width", _0x472711["W"]),
      _0x10026c["setAttribute"]("height", _0x472711["H"]),
      _0x10026c["replaceChildren"]());
    let _0xd5312e = y("defs"),
      _0x6b4518 = y("pattern", {
        id: "bm-hatch",
        width: 0x6,
        height: 0x6,
        patternUnits: "userSpaceOnUse",
        patternTransform: "rotate(45)",
      });
    (_0x6b4518["append"](
      y("rect", { width: 0x6, height: 0x6, fill: "rgba(37,99,235,.10)" }),
      y("line", {
        x1: 0x0,
        y1: 0x0,
        x2: 0x0,
        y2: 0x6,
        stroke: "rgba(37,99,235,.45)",
        "stroke-width": 1.2,
      }),
    ),
      _0xd5312e["append"](_0x6b4518),
      _0x10026c["append"](_0xd5312e));
    let _0x3eec65 = y("g", { class: "bm-grid" }),
      _0x13d641 =
        [0x5, 0xa, 0x14, 0x32, 0x64, 0xc8, 0x1f4]["find"](
          (_0x3660c1) => _0x3660c1 * _0x472711["s"] >= 0x12,
        ) || 0x3e8,
      [_0x38fde3, _0x118451] = _0x4ed582(0x0, 0x0, _0x472711),
      [_0x2d2ffe, _0x5d80f1] = _0x4ed582(_0x472711["W"], _0x472711["H"], _0x472711);
    for (
      let _0x58b405 = Math["ceil"](_0x38fde3 / _0x13d641) * _0x13d641;
      _0x58b405 <= _0x2d2ffe;
      _0x58b405 += _0x13d641
    ) {
      let [_0x3e6d81] = _0xf52a1e(_0x58b405, 0x0, _0x472711);
      _0x3eec65["append"](
        y("line", {
          x1: _0x3e6d81,
          y1: 0x0,
          x2: _0x3e6d81,
          y2: _0x472711["H"],
          class: Math["round"](_0x58b405 / _0x13d641) % 0x5 === 0x0 ? "major" : "",
        }),
      );
    }
    for (
      let _0x380641 = Math["ceil"](_0x5d80f1 / _0x13d641) * _0x13d641;
      _0x380641 <= _0x118451;
      _0x380641 += _0x13d641
    ) {
      let [, _0x33447e] = _0xf52a1e(0x0, _0x380641, _0x472711);
      _0x3eec65["append"](
        y("line", {
          x1: 0x0,
          y1: _0x33447e,
          x2: _0x472711["W"],
          y2: _0x33447e,
          class: Math["round"](_0x380641 / _0x13d641) % 0x5 === 0x0 ? "major" : "",
        }),
      );
    }
    _0x10026c["append"](_0x3eec65);
    let _0x432c44;
    try {
      _0x432c44 = _0x2a687b(_0x425f01["polygon"], _0x4efd83["outline"]);
    } catch {
      _0x432c44 = _0x425f01["polygon"];
    }
    let _0x5e6e3f =
      _0x115018(_0x432c44, _0x472711) +
      _0x425f01["holes"]["map"]((_0x2463f3) => _0x115018(_0x2463f3, _0x472711))["join"]("");
    (_0x10026c["append"](
      y("path", {
        d: _0x5e6e3f,
        class: "bm-board\x20" + _0x4efd83["material"],
        "fill-rule": "evenodd",
      }),
    ),
      ((_0x4efd83["outline"]["kind"] || "base") !== "base" ||
        _0x4efd83["outline"]["radii"]["some"]((_0x55e560) => _0x55e560 > 0x0)) &&
        _0x10026c["append"](
          y("path", { d: _0x115018(_0x425f01["polygon"], _0x472711), class: "bm-board-ghost" }),
        ),
      _0x4efd83["outline"]["kind"] !== "ellipse" &&
        [
          [_0x1e1740["minX"], _0x1e1740["minY"], 0xe, -0xe],
          [_0x1e1740["maxX"], _0x1e1740["minY"], -0xe, -0xe],
          [_0x1e1740["maxX"], _0x1e1740["maxY"], -0xe, 0xe],
          [_0x1e1740["minX"], _0x1e1740["maxY"], 0xe, 0xe],
        ]["forEach"](([_0x423f43, _0x2988e8, _0x5de53e, _0x491954], _0x2c69b5) => {
          let _0x3aab58 = Number(_0x4efd83["outline"]["radii"][_0x2c69b5]) || 0x0;
          if (_0x3aab58 <= 0x0 || (_0x4efd83["outline"]["kind"] === "arch-top" && _0x2c69b5 >= 0x2))
            return;
          let [_0x20f3ee, _0x49cbad] = _0xf52a1e(_0x423f43, _0x2988e8, _0x472711);
          _0x10026c["append"](
            y(
              "text",
              { x: _0x20f3ee + _0x5de53e, y: _0x49cbad + _0x491954 + 0x4, class: "bm-tag" },
              "R" + w(_0x3aab58),
            ),
          );
        }));
    let [_0x213477, _0x390a07] = _0xf52a1e(
        _0x1e1740["minX"] + _0x1e1740["w"] / 0x2,
        _0x1e1740["minY"],
        _0x472711,
      ),
      [, _0x2ea8ff] = _0xf52a1e(0x0, _0x1e1740["maxY"], _0x472711),
      [_0x24c250, _0x36354e] = _0xf52a1e(
        _0x1e1740["minX"],
        _0x1e1740["minY"] + _0x1e1740["h"] / 0x2,
        _0x472711,
      ),
      [_0xeee640] = _0xf52a1e(_0x1e1740["maxX"], 0x0, _0x472711);
    (_0x10026c["append"](
      y("line", { x1: _0x213477, y1: _0x390a07, x2: _0x213477, y2: _0x2ea8ff, class: "bm-center" }),
      y("line", { x1: _0x24c250, y1: _0x36354e, x2: _0xeee640, y2: _0x36354e, class: "bm-center" }),
    ),
      _0x4efd83["features"]["forEach"]((_0x3a2188) => {
        let _0x4bf554;
        try {
          _0x4bf554 = _0x492d74(_0x3a2188);
        } catch {
          return;
        }
        let _0x8c886a = _0x3a2188["depth"] != null,
          _0x3d6ab9 = _0x3a2188["id"] === _0x5be512,
          _0x32a1d4 = y("g", {
            class:
              "bm-feature" + (_0x8c886a ? "\x20pocket" : "") + (_0x3d6ab9 ? "\x20selected" : ""),
            "data-id": _0x3a2188["id"],
          });
        _0x32a1d4["append"](
          y("path", {
            d: _0x115018(_0x4bf554, _0x472711),
            fill: _0x8c886a ? "url(#bm-hatch)" : void 0x0,
          }),
        );
        let [_0x371435, _0x311690] = _0xf52a1e(_0x3a2188["x"], _0x3a2188["y"], _0x472711);
        _0x32a1d4["append"](y("circle", { cx: _0x371435, cy: _0x311690, r: 2.2, class: "bm-dot" }));
        let _0x152693 = _0x8c886a
          ? "深" + w(_0x3a2188["depth"])
          : _0x3a2188["type"] === "circle"
            ? "Ø" + w(_0x3a2188["w"])
            : w(_0x3a2188["w"]) + "×" + w(_0x3a2188["h"]);
        (_0x152693 &&
          Math["min"](_0x3a2188["w"], _0x3a2188["h"] || _0x3a2188["w"]) * _0x472711["s"] > 0x1c &&
          _0x32a1d4["append"](
            y("text", { x: _0x371435, y: _0x311690 - 0x6, class: "bm-tag" }, _0x152693),
          ),
          _0x10026c["append"](_0x32a1d4));
      }));
    let _0x4a3e13 = _0x15ba81();
    if (_0x4a3e13) {
      let _0x17f155 = ((Number(_0x4a3e13["rotation"]) || 0x0) * Math["PI"]) / 0xb4,
        _0x45f5f6 = Math["cos"](_0x17f155),
        _0x1809ca = Math["sin"](_0x17f155),
        _0x1cf6b5 = (_0x2df380, _0x3cf9b5) => [
          _0x4a3e13["x"] + _0x2df380 * _0x45f5f6 - _0x3cf9b5 * _0x1809ca,
          _0x4a3e13["y"] + _0x2df380 * _0x1809ca + _0x3cf9b5 * _0x45f5f6,
        ],
        _0x25ec79 =
          _0x4a3e13["type"] === "circle"
            ? [
                {
                  kind: "radius",
                  pt: _0x1cf6b5(_0x4a3e13["w"] / 0x2, 0x0),
                  cursor: "ew-resize",
                  tip: "拖动改直径",
                },
              ]
            : [
                {
                  kind: "width",
                  pt: _0x1cf6b5(_0x4a3e13["w"] / 0x2, 0x0),
                  cursor: "ew-resize",
                  tip: "拖动改宽度",
                },
                {
                  kind: "height",
                  pt: _0x1cf6b5(0x0, _0x4a3e13["h"] / 0x2),
                  cursor: "ns-resize",
                  tip: "拖动改高度",
                },
                {
                  kind: "corner",
                  pt: _0x1cf6b5(_0x4a3e13["w"] / 0x2, _0x4a3e13["h"] / 0x2),
                  cursor: "nesw-resize",
                  tip: "拖动改宽高",
                },
              ];
      for (let _0x1c41a3 of _0x25ec79) {
        let [_0x1d4b1f, _0xe73be] = _0xf52a1e(
            _0x1c41a3["pt"][0x0],
            _0x1c41a3["pt"][0x1],
            _0x472711,
          ),
          _0x124d32 = y("rect", {
            x: _0x1d4b1f - 0x5,
            y: _0xe73be - 0x5,
            width: 0xa,
            height: 0xa,
            rx: 0x2,
            class: "bm-handle",
            "data-handle": _0x1c41a3["kind"],
            style: "cursor:" + _0x1c41a3["cursor"],
          });
        (_0x124d32["append"](y("title", {}, _0x1c41a3["tip"])), _0x10026c["append"](_0x124d32));
      }
    }
    for (let _0xf6f9f6 of _0x15173d)
      if (_0xf6f9f6["axis"] === "x") {
        let [_0x2467f6] = _0xf52a1e(_0xf6f9f6["value"], 0x0, _0x472711);
        _0x10026c["append"](
          y("line", {
            x1: _0x2467f6,
            y1: 0x0,
            x2: _0x2467f6,
            y2: _0x472711["H"],
            class: "bm-guide",
          }),
        );
      } else {
        let [, _0x3d7ce8] = _0xf52a1e(0x0, _0xf6f9f6["value"], _0x472711);
        _0x10026c["append"](
          y("line", {
            x1: 0x0,
            y1: _0x3d7ce8,
            x2: _0x472711["W"],
            y2: _0x3d7ce8,
            class: "bm-guide",
          }),
        );
      }
    _0x7b0f85(_0x472711);
  }
  function _0xbfe1c1(_0x45924b, _0x3e7e8c, _0x2a6f7d, _0x7e0b64, _0x5cb14f = !0x1) {
    let _0x5baa66 = _0x2a6f7d["length"] * 6.6 + 0xc,
      _0x4f8692 = 0x12,
      _0x1ddd73 = y("g", {
        class: "bm-dim-label" + (_0x7e0b64 ? "\x20editable" : ""),
        transform:
          "translate(" + _0x45924b + "," + _0x3e7e8c + ")" + (_0x5cb14f ? "\x20rotate(-90)" : ""),
      });
    (_0x1ddd73["append"](
      y("rect", {
        x: -_0x5baa66 / 0x2,
        y: -_0x4f8692 / 0x2,
        width: _0x5baa66,
        height: _0x4f8692,
        rx: 0x4,
      }),
      y("text", { x: 0x0, y: 0x4 }, _0x2a6f7d),
    ),
      _0x7e0b64 &&
        (_0x1ddd73["addEventListener"]("pointerdown", (_0xf7031e) => {
          (_0xf7031e["stopPropagation"](),
            _0xf7031e["preventDefault"](),
            _0x131865(_0x45924b, _0x3e7e8c, _0x2a6f7d, _0x7e0b64));
        }),
        _0x1ddd73["append"](y("title", {}, "点击输入距离"))),
      _0x10026c["append"](_0x1ddd73));
  }
  function _0x389bc8(_0x2f7733, _0x5761de, _0x134cc0, _0x1d2518, _0x204e7b) {
    _0x10026c["append"](
      y("line", {
        x1: _0x2f7733[0x0],
        y1: _0x2f7733[0x1],
        x2: _0x5761de[0x0],
        y2: _0x5761de[0x1],
        class: "bm-dim",
      }),
    );
    for (let _0x11ab28 of [_0x2f7733, _0x5761de])
      _0x10026c["append"](
        y("line", {
          x1: _0x11ab28[0x0] - (_0x2f7733[0x1] === _0x5761de[0x1] ? 0x0 : 0x4),
          y1: _0x11ab28[0x1] - (_0x2f7733[0x1] === _0x5761de[0x1] ? 0x4 : 0x0),
          x2: _0x11ab28[0x0] + (_0x2f7733[0x1] === _0x5761de[0x1] ? 0x0 : 0x4),
          y2: _0x11ab28[0x1] + (_0x2f7733[0x1] === _0x5761de[0x1] ? 0x4 : 0x0),
          class: "bm-dim-tick",
        }),
      );
    let _0x24ac8c = Math["hypot"](_0x5761de[0x0] - _0x2f7733[0x0], _0x5761de[0x1] - _0x2f7733[0x1]);
    (_0x24ac8c < 0x4 && !_0x204e7b) ||
      _0xbfe1c1(
        (_0x2f7733[0x0] + _0x5761de[0x0]) / 0x2,
        (_0x2f7733[0x1] + _0x5761de[0x1]) / 0x2,
        _0x1d2518,
        _0x204e7b,
        _0x2f7733[0x0] === _0x5761de[0x0] && _0x24ac8c > 0x3c,
      );
  }
  function _0x7b0f85(_0x214a1c) {
    let _0x26da3e = _0x15ba81();
    if (!_0x26da3e) {
      let [_0x284d76, _0x27280a] = _0xf52a1e(_0x1e1740["minX"], _0x1e1740["minY"], _0x214a1c),
        [_0x77d2ae, _0x3003c1] = _0xf52a1e(_0x1e1740["maxX"], _0x1e1740["maxY"], _0x214a1c);
      (_0x389bc8(
        [_0x284d76, _0x27280a + 0x1a],
        [_0x77d2ae, _0x27280a + 0x1a],
        _0x214a1c,
        w(_0x1e1740["w"]),
      ),
        _0x389bc8(
          [_0x284d76 - 0x1a, _0x3003c1],
          [_0x284d76 - 0x1a, _0x27280a],
          _0x214a1c,
          w(_0x1e1740["h"]),
        ));
      return;
    }
    let _0x572def;
    try {
      _0x572def = _0x492d74(_0x26da3e);
    } catch {
      return;
    }
    let _0x2ba832 = _0x572def["map"]((_0x410322) => _0x410322[0x0]),
      _0x573501 = _0x572def["map"]((_0x274cd9) => _0x274cd9[0x1]),
      _0x471e92 = {
        minX: Math["min"](..._0x2ba832),
        maxX: Math["max"](..._0x2ba832),
        minY: Math["min"](..._0x573501),
        maxY: Math["max"](..._0x573501),
      },
      [_0x39cb08, _0x329033] = _0xf52a1e(_0x26da3e["x"], _0x26da3e["y"], _0x214a1c),
      _0x31c05d = (_0x1b1831, _0x153439) => {
        (_0x24d40f(),
          (_0x26da3e[_0x1b1831] = _0x4284d9(_0x26da3e[_0x1b1831] + _0x153439)),
          _0x2168f7());
      },
      _0x41ec3c = _0x471e92["minX"] - _0x1e1740["minX"],
      _0x309f68 = _0x1e1740["maxX"] - _0x471e92["maxX"],
      _0x3452f3 = _0x471e92["minY"] - _0x1e1740["minY"],
      _0xa756f = _0x1e1740["maxY"] - _0x471e92["maxY"],
      [_0x5a30ae] = _0xf52a1e(_0x1e1740["minX"], 0x0, _0x214a1c),
      [_0xa78078] = _0xf52a1e(_0x471e92["minX"], 0x0, _0x214a1c),
      [_0x10b0bf] = _0xf52a1e(_0x471e92["maxX"], 0x0, _0x214a1c),
      [_0x5437ee] = _0xf52a1e(_0x1e1740["maxX"], 0x0, _0x214a1c),
      [, _0xbb8aa9] = _0xf52a1e(0x0, _0x1e1740["minY"], _0x214a1c),
      [, _0x5feb6e] = _0xf52a1e(0x0, _0x471e92["minY"], _0x214a1c),
      [, _0x5cf690] = _0xf52a1e(0x0, _0x471e92["maxY"], _0x214a1c),
      [, _0x35d9bc] = _0xf52a1e(0x0, _0x1e1740["maxY"], _0x214a1c),
      _0x1c9d11 = null,
      _0x20a7d5 = null,
      _0x14e0b0 = null,
      _0x484084 = null;
    for (let _0x3466b1 of _0x4efd83["features"]) {
      if (_0x3466b1["id"] === _0x26da3e["id"]) continue;
      let _0x4dfcc2;
      try {
        _0x4dfcc2 = _0x492d74(_0x3466b1);
      } catch {
        continue;
      }
      let _0x5e3ba8 = _0x4dfcc2["map"]((_0xdd4fca) => _0xdd4fca[0x0]),
        _0x2ca037 = _0x4dfcc2["map"]((_0x556588) => _0x556588[0x1]),
        _0x3303d7 = {
          minX: Math["min"](..._0x5e3ba8),
          maxX: Math["max"](..._0x5e3ba8),
          minY: Math["min"](..._0x2ca037),
          maxY: Math["max"](..._0x2ca037),
        },
        _0x57d165 =
          Math["min"](_0x471e92["maxX"], _0x3303d7["maxX"]) -
            Math["max"](_0x471e92["minX"], _0x3303d7["minX"]) >
          -0x1,
        _0x54a173 =
          Math["min"](_0x471e92["maxY"], _0x3303d7["maxY"]) -
            Math["max"](_0x471e92["minY"], _0x3303d7["minY"]) >
          -0x1;
      if (_0x54a173 && _0x3303d7["maxX"] <= _0x471e92["minX"] + 0.1) {
        let _0x1875cc = _0x471e92["minX"] - _0x3303d7["maxX"];
        (!_0x1c9d11 || _0x1875cc < _0x1c9d11["gap"]) &&
          (_0x1c9d11 = { gap: _0x1875cc, edge: _0x3303d7["maxX"] });
      }
      if (_0x54a173 && _0x3303d7["minX"] >= _0x471e92["maxX"] - 0.1) {
        let _0x3b4ea7 = _0x3303d7["minX"] - _0x471e92["maxX"];
        (!_0x20a7d5 || _0x3b4ea7 < _0x20a7d5["gap"]) &&
          (_0x20a7d5 = { gap: _0x3b4ea7, edge: _0x3303d7["minX"] });
      }
      if (_0x57d165 && _0x3303d7["maxY"] <= _0x471e92["minY"] + 0.1) {
        let _0x3ae82d = _0x471e92["minY"] - _0x3303d7["maxY"];
        (!_0x14e0b0 || _0x3ae82d < _0x14e0b0["gap"]) &&
          (_0x14e0b0 = { gap: _0x3ae82d, edge: _0x3303d7["maxY"] });
      }
      if (_0x57d165 && _0x3303d7["minY"] >= _0x471e92["maxY"] - 0.1) {
        let _0x379490 = _0x3303d7["minY"] - _0x471e92["maxY"];
        (!_0x484084 || _0x379490 < _0x484084["gap"]) &&
          (_0x484084 = { gap: _0x379490, edge: _0x3303d7["minY"] });
      }
    }
    if (_0x1c9d11) {
      let [_0x494ee6] = _0xf52a1e(_0x1c9d11["edge"], 0x0, _0x214a1c);
      _0x389bc8(
        [_0x494ee6, _0x329033],
        [_0xa78078, _0x329033],
        _0x214a1c,
        w(_0x1c9d11["gap"]),
        (_0x59c841) => _0x31c05d("x", _0x59c841 - _0x1c9d11["gap"]),
      );
    } else
      _0x389bc8(
        [_0x5a30ae, _0x329033],
        [_0xa78078, _0x329033],
        _0x214a1c,
        w(_0x41ec3c),
        (_0xbfc32c) => _0x31c05d("x", _0xbfc32c - _0x41ec3c),
      );
    if (_0x20a7d5) {
      let [_0x3cb8e0] = _0xf52a1e(_0x20a7d5["edge"], 0x0, _0x214a1c);
      _0x389bc8(
        [_0x10b0bf, _0x329033],
        [_0x3cb8e0, _0x329033],
        _0x214a1c,
        w(_0x20a7d5["gap"]),
        (_0x251088) => _0x31c05d("x", _0x20a7d5["gap"] - _0x251088),
      );
    } else
      _0x389bc8(
        [_0x10b0bf, _0x329033],
        [_0x5437ee, _0x329033],
        _0x214a1c,
        w(_0x309f68),
        (_0x20e494) => _0x31c05d("x", _0x309f68 - _0x20e494),
      );
    if (_0x14e0b0) {
      let [, _0x241f17] = _0xf52a1e(0x0, _0x14e0b0["edge"], _0x214a1c);
      _0x389bc8(
        [_0x39cb08, _0x241f17],
        [_0x39cb08, _0x5feb6e],
        _0x214a1c,
        w(_0x14e0b0["gap"]),
        (_0x1b107f) => _0x31c05d("y", _0x1b107f - _0x14e0b0["gap"]),
      );
    } else
      _0x389bc8(
        [_0x39cb08, _0xbb8aa9],
        [_0x39cb08, _0x5feb6e],
        _0x214a1c,
        w(_0x3452f3),
        (_0x9fed55) => _0x31c05d("y", _0x9fed55 - _0x3452f3),
      );
    if (_0x484084) {
      let [, _0x4d7103] = _0xf52a1e(0x0, _0x484084["edge"], _0x214a1c);
      _0x389bc8(
        [_0x39cb08, _0x5cf690],
        [_0x39cb08, _0x4d7103],
        _0x214a1c,
        w(_0x484084["gap"]),
        (_0x1ebe97) => _0x31c05d("y", _0x484084["gap"] - _0x1ebe97),
      );
    } else
      _0x389bc8(
        [_0x39cb08, _0x5cf690],
        [_0x39cb08, _0x35d9bc],
        _0x214a1c,
        w(_0xa756f),
        (_0x5d6fa5) => _0x31c05d("y", _0xa756f - _0x5d6fa5),
      );
  }
  function _0x131865(_0xbddcf5, _0x5c4d6c, _0x4aefb5, _0x1535fb) {
    _0x3f3812["querySelector"](".bm-inline")?.["remove"]();
    let _0x1563eb = _0x4550b1("input", {
      type: "number",
      step: "0.5",
      class: "bm-inline",
      value: _0x4aefb5,
    });
    ((_0x1563eb["style"]["left"] = _0xbddcf5 - 0x26 + "px"),
      (_0x1563eb["style"]["top"] = _0x5c4d6c - 0xe + "px"));
    let _0x34f1b6 = !0x1,
      _0x46c861 = (_0x283b31) => {
        if (_0x34f1b6) return;
        _0x34f1b6 = !0x0;
        let _0x3d4c53 = Number(_0x1563eb["value"]);
        (_0x1563eb["parentNode"] && _0x1563eb["remove"](),
          _0x283b31 && Number["isFinite"](_0x3d4c53) && _0x3d4c53 >= 0x0 && _0x1535fb(_0x3d4c53),
          _0x56362a["focus"]());
      };
    (_0x1563eb["addEventListener"]("keydown", (_0x2e51db) => {
      (_0x2e51db["stopPropagation"](),
        _0x2e51db["key"] === "Enter" && _0x46c861(!0x0),
        _0x2e51db["key"] === "Escape" && _0x46c861(!0x1));
    }),
      _0x1563eb["addEventListener"]("blur", () => _0x46c861(!0x0)),
      _0x3f3812["append"](_0x1563eb),
      _0x1563eb["focus"](),
      _0x1563eb["select"]());
  }
  let _0x2b75d7 = (_0x10654d) => {
      let _0x58289b = _0x4efd83["features"]["filter"]((_0x5475ad) => _0x5475ad["depth"] != null),
        _0x361188 = _0x4efd83["features"]["filter"]((_0x306276) => _0x306276["depth"] == null);
      return _0x10654d["depth"] != null
        ? "G" + (_0x58289b["indexOf"](_0x10654d) + 0x1)
        : "H" + (_0x361188["indexOf"](_0x10654d) + 0x1);
    },
    _0x245053 = (_0x296dbf) =>
      (_0x296dbf["type"] === "circle"
        ? "Ø" + w(_0x296dbf["w"])
        : w(_0x296dbf["w"]) + "×" + w(_0x296dbf["h"])) +
      (_0x296dbf["depth"] != null ? "\x20深" + w(_0x296dbf["depth"]) : "");
  function _0x30754f() {
    for (let _0x2266b3 of _0x4efd83["features"]) {
      let _0x32f91f = _0x40ce2d["querySelector"](
        ".bm-list-row[data-id=\x22" + _0x2266b3["id"] + "\x22]\x20.bm-list-size",
      );
      _0x32f91f && (_0x32f91f["textContent"] = _0x245053(_0x2266b3));
    }
  }
  function _0x3cf59e(
    _0x4d25d7,
    _0x31ff3d,
    _0x250ce5,
    {
      min: _0x17fe97 = 0x0,
      step: _0x4b6de0 = "0.5",
      disabled: _0x4b44d2 = !0x1,
      syncInputs: _0x277398 = null,
    } = {},
  ) {
    let _0x2e5274 = _0x4550b1("input", {
      type: "number",
      step: _0x4b6de0,
      min: String(_0x17fe97),
      value: w(_0x31ff3d),
    });
    _0x2e5274["disabled"] = _0x4b44d2;
    let _0x30f708 = !0x1,
      _0x52d879 = () => {
        let _0x381dd1 = _0x2e5274["value"]["trim"]();
        if (_0x381dd1 === "" || _0x381dd1 === "-") return;
        let _0x2e18f6 = Number(_0x381dd1);
        !Number["isFinite"](_0x2e18f6) ||
          _0x2e18f6 < _0x17fe97 ||
          (_0x30f708 || (_0x24d40f(), (_0x30f708 = !0x0)),
          _0x250ce5(_0x2e18f6),
          _0x277398 && _0x277398(_0x2e18f6),
          _0x3f122d(),
          _0x30754f(),
          _0x58f8eb());
      };
    return (
      _0x2e5274["addEventListener"]("input", _0x52d879),
      _0x2e5274["addEventListener"]("change", () => {
        (_0x52d879(), (_0x30f708 = !0x1));
      }),
      _0x2e5274["addEventListener"]("keydown", (_0x3e20c8) => {
        (_0x3e20c8["stopPropagation"](),
          _0x3e20c8["key"] === "Enter" &&
            (_0x3e20c8["preventDefault"](), _0x52d879(), (_0x30f708 = !0x1), _0x2e5274["blur"]()));
      }),
      {
        wrap: _0x4550b1(
          "label",
          { class: "bm-field" },
          _0x4550b1("span", { text: _0x4d25d7 }),
          _0x2e5274,
        ),
        input: _0x2e5274,
      }
    );
  }
  function _0x105323(_0x310b07, _0x2010e9, _0x34f9f6, { disabled: _0x14b032 = [] } = {}) {
    let _0x229711 = _0x4550b1("div", { class: "bm-seg" });
    for (let [_0x41d1d3, _0x5398e7] of _0x310b07) {
      let _0x2e3443 = _0x4550b1("button", {
        type: "button",
        class: _0x41d1d3 === _0x2010e9 ? "active" : "",
        text: _0x5398e7,
        onclick: () => {
          _0x41d1d3 !== _0x2010e9 && _0x34f9f6(_0x41d1d3);
        },
      });
      ((_0x2e3443["disabled"] = _0x14b032["includes"](_0x41d1d3)), _0x229711["append"](_0x2e3443));
    }
    return _0x229711;
  }
  function _0x2809b1() {
    _0x40ce2d["replaceChildren"]();
    let _0x26223d = _0x105323(
      [
        ["outline", "外形\x20/\x20四角R"],
        ["feature", "孔槽属性"],
      ],
      _0x269563,
      (_0x2862b) => {
        ((_0x269563 = _0x2862b), _0x2809b1(), _0xc629de(_0x27b7f0));
      },
    );
    if ((_0x40ce2d["append"](_0x26223d), _0x269563 === "outline")) {
      if (
        (_0x40ce2d["append"](
          _0x4550b1("div", { class: "bm-side-title", text: "板件外形与四角\x20R\x20边" }),
        ),
        _0x40ce2d["append"](
          _0x105323(
            Object["entries"](_0x437683),
            _0x4efd83["outline"]["kind"] || "base",
            (_0x3e33f7) => {
              (_0x24d40f(), (_0x4efd83["outline"]["kind"] = _0x3e33f7), _0x2168f7());
            },
          ),
        ),
        _0x4efd83["outline"]["kind"] !== "ellipse")
      ) {
        let _0x474915 = _0x4550b1("div", { class: "bm-grid2" }),
          _0x5e743d =
            _0x4efd83["outline"]["kind"] === "arch-top" ? [0x0, 0x1] : [0x0, 0x1, 0x2, 0x3],
          _0xe9acb = new Map();
        for (let _0x425b76 of _0x5e743d) {
          let _0x45db19 = _0x3cf59e(
            fe[_0x425b76] + "\x20R",
            _0x4efd83["outline"]["radii"][_0x425b76],
            (_0x4dd41b) => {
              _0x4efd83["outline"]["radii"][_0x425b76] = _0x4284d9(_0x4dd41b);
            },
          );
          (_0xe9acb["set"](_0x425b76, _0x45db19["input"]), _0x474915["append"](_0x45db19["wrap"]));
        }
        let _0x31ff61 = _0x5e743d["every"](
            (_0x41b1b9) =>
              _0x4efd83["outline"]["radii"][_0x41b1b9] ===
              _0x4efd83["outline"]["radii"][_0x5e743d[0x0]],
          )
            ? _0x4efd83["outline"]["radii"][_0x5e743d[0x0]]
            : 0x0,
          _0x44102e = _0x3cf59e("四角统一\x20R", _0x31ff61, (_0x3d774d) => {
            let _0x5f09f0 = _0x4284d9(_0x3d774d);
            for (let _0x59217a of _0x5e743d) {
              _0x4efd83["outline"]["radii"][_0x59217a] = _0x5f09f0;
              let _0x52f7e7 = _0xe9acb["get"](_0x59217a);
              _0x52f7e7 && (_0x52f7e7["value"] = w(_0x5f09f0));
            }
          });
        if ((_0x474915["append"](_0x44102e["wrap"]), _0x4efd83["outline"]["kind"] === "arch-top")) {
          let _0x203b91 = _0x3cf59e("拱高\x20mm", _0x4efd83["outline"]["archRise"], (_0x135f59) => {
            _0x4efd83["outline"]["archRise"] = _0x4284d9(
              Math["min"](_0x135f59, _0x1e1740["h"] - 0x1),
            );
          });
          _0x474915["append"](_0x203b91["wrap"]);
        }
        _0x40ce2d["append"](_0x474915);
      }
    } else {
      let _0x403169 = _0x15ba81();
      if (_0x403169) {
        let _0x521013 = _0x403169["depth"] != null;
        _0x40ce2d["append"](
          _0x4550b1("div", {
            class: "bm-side-title",
            text: _0xefc42a[_0x403169["type"]]["label"] + "\x20·\x20" + _0x2b75d7(_0x403169),
          }),
        );
        let [_0x56039e, _0x1fd874] = _0x3b2628(_0x403169),
          _0x276cc1 = _0x4550b1("div", { class: "bm-grid2" });
        (_0x276cc1["append"](
          _0x3cf59e(
            "X\x20中心",
            _0x56039e,
            (_0xa37888) => {
              _0x403169["x"] = _0x4284d9(_0x1e1740["minX"] + _0xa37888);
            },
            { min: -0x186a0 },
          )["wrap"],
          _0x3cf59e(
            "Y\x20中心",
            _0x1fd874,
            (_0x4bff3a) => {
              _0x403169["y"] = _0x4284d9(_0x1e1740["minY"] + _0x4bff3a);
            },
            { min: -0x186a0 },
          )["wrap"],
          _0x3cf59e(
            _0x403169["type"] === "circle" ? "直径" : "宽",
            _0x403169["w"],
            (_0x215660) => {
              ((_0x403169["w"] = Math["max"](0x1, _0x4284d9(_0x215660))),
                _0x403169["type"] === "circle" && (_0x403169["h"] = _0x403169["w"]));
            },
            { min: 0x1 },
          )["wrap"],
        ),
          _0x403169["type"] !== "circle" &&
            _0x276cc1["append"](
              _0x3cf59e(
                "高",
                _0x403169["h"],
                (_0x1bb12a) => {
                  _0x403169["h"] = Math["max"](0x1, _0x4284d9(_0x1bb12a));
                },
                { min: 0x1 },
              )["wrap"],
            ),
          _0x403169["type"] === "rect" &&
            _0x276cc1["append"](
              _0x3cf59e("圆角\x20R", _0x403169["r"] || 0x0, (_0x2c18ef) => {
                _0x403169["r"] = _0x4284d9(_0x2c18ef);
              })["wrap"],
            ),
          _0x403169["type"] !== "circle" &&
            _0x276cc1["append"](
              _0x3cf59e(
                "旋转\x20°",
                _0x403169["rotation"] || 0x0,
                (_0x300510) => {
                  _0x403169["rotation"] = ((Math["round"](_0x300510) % 0x168) + 0x168) % 0x168;
                },
                { min: -0x168, step: "1" },
              )["wrap"],
            ),
          _0x40ce2d["append"](_0x276cc1),
          _0x40ce2d["append"](
            _0x4550b1("div", { class: "bm-label", text: "加工方式" }),
            _0x105323(
              [
                ["through", "通孔"],
                ["pocket", "铣槽"],
              ],
              _0x521013 ? "pocket" : "through",
              (_0x30b53b) => {
                (_0x24d40f(),
                  _0x30b53b === "pocket"
                    ? (_0x403169["depth"] = Math["min"](
                        0x8,
                        Math["max"](0x1, Math["floor"](_0x21afea / 0x2)),
                      ))
                    : delete _0x403169["depth"],
                  _0x2168f7());
              },
              { disabled: _0x4efd83["material"] === "acrylic" ? ["pocket"] : [] },
            ),
          ),
          _0x521013 &&
            _0x40ce2d["append"](
              _0x4550b1(
                "div",
                { class: "bm-grid2" },
                _0x3cf59e(
                  "铣槽深度",
                  _0x403169["depth"],
                  (_0x5458e6) => {
                    _0x403169["depth"] = Math["max"](0.5, Math["round"](_0x5458e6 * 0xa) / 0xa);
                  },
                  { min: 0.5, step: "0.5" },
                )["wrap"],
              ),
            ));
        let _0x49e13f = _0x4550b1("div", { class: "bm-row" });
        _0x49e13f["append"](
          _0x4550b1("button", {
            type: "button",
            class: "bm-btn",
            text: "水平居中",
            onclick: () => {
              (_0x24d40f(),
                (_0x403169["x"] = _0x4284d9(_0x1e1740["minX"] + _0x1e1740["w"] / 0x2)),
                _0x2168f7());
            },
          }),
          _0x4550b1("button", {
            type: "button",
            class: "bm-btn",
            text: "垂直居中",
            onclick: () => {
              (_0x24d40f(),
                (_0x403169["y"] = _0x4284d9(_0x1e1740["minY"] + _0x1e1740["h"] / 0x2)),
                _0x2168f7());
            },
          }),
        );
        let _0x43a4f2 = _0x4550b1("div", { class: "bm-row" });
        (_0x43a4f2["append"](
          _0x4550b1("button", {
            type: "button",
            class: "bm-btn",
            text: "复制",
            title: "Ctrl+D",
            onclick: _0x51b3a5,
          }),
          _0x4550b1("button", {
            type: "button",
            class: "bm-btn\x20danger",
            text: "删除",
            title: "Delete",
            onclick: () => _0x3c98a7(_0x403169["id"]),
          }),
        ),
          _0x40ce2d["append"](_0x49e13f, _0x43a4f2));
      } else
        _0x40ce2d["append"](
          _0x4550b1("div", {
            class: "bm-empty",
            text: "点击左侧圆孔\x20/\x20方孔\x20/\x20铣槽后在板面点选添加，或点选下方清单项。",
          }),
        );
    }
    let _0x4f4bdb = _0x4550b1("div", { class: "bm-list" });
    if (_0x4efd83["features"]["length"]) {
      _0x4f4bdb["append"](
        _0x4550b1("div", {
          class: "bm-label",
          text: "加工清单\x20·\x20" + _0x4efd83["features"]["length"],
        }),
      );
      for (let _0x32e5bc of _0x4efd83["features"]) {
        let _0x1dc0bf = _0x4550b1("div", {
            class: "bm-list-row" + (_0x32e5bc["id"] === _0x5be512 ? "\x20active" : ""),
            "data-id": _0x32e5bc["id"],
          }),
          _0x35dd7e = _0x4550b1(
            "button",
            {
              type: "button",
              class: "bm-list-pick",
              onclick: () => {
                ((_0x5be512 = _0x32e5bc["id"]), (_0x269563 = "feature"), _0x2168f7(!0x1));
              },
            },
            _0x4550b1("span", { class: "bm-list-id", text: _0x2b75d7(_0x32e5bc) }),
            _0x4550b1("span", { text: _0xefc42a[_0x32e5bc["type"]]["label"] }),
            _0x4550b1("span", { class: "bm-list-size", text: _0x245053(_0x32e5bc) }),
          ),
          _0x505668 = _0x4550b1("button", {
            type: "button",
            class: "bm-list-del",
            title: "删除此项",
            "aria-label": "删除",
            text: "×",
            onclick: (_0x586fdc) => {
              (_0x586fdc["stopPropagation"](), _0x3c98a7(_0x32e5bc["id"]));
            },
          });
        (_0x1dc0bf["append"](_0x35dd7e, _0x505668), _0x4f4bdb["append"](_0x1dc0bf));
      }
    }
    _0x40ce2d["append"](_0x4f4bdb);
  }
  function _0x10a6ec(_0xf97120, _0x424b46, _0x2c18d7) {
    let _0x53750c = _0xf97120 === "groove",
      _0x520c26 = _0x53750c
        ? {
            type: "rect",
            w: Math["min"](0xc8, Math["round"](_0x1e1740["w"] * 0.6)),
            h: 0xa,
            r: 0x0,
            depth: Math["min"](0x8, Math["max"](0x1, Math["floor"](_0x21afea / 0x2))),
          }
        : { type: _0xf97120, ...xe[_0xf97120] },
      _0x5b3c0d = {
        id: _0x4a30e8(),
        x: _0x4284d9(_0x424b46),
        y: _0x4284d9(_0x2c18d7),
        rotation: 0x0,
        ..._0x520c26,
      };
    (_0x24d40f(),
      _0x4efd83["features"]["push"](_0x5b3c0d),
      (_0x5be512 = _0x5b3c0d["id"]),
      (_0x269563 = "feature"),
      _0xc629de("select"),
      _0x2168f7());
  }
  function _0x51b3a5() {
    let _0x4a6370 = _0x15ba81();
    if (!_0x4a6370) return;
    _0x24d40f();
    let _0x3ac91d = {
      ...structuredClone(_0x4a6370),
      id: _0x4a30e8(),
      x: _0x4284d9(_0x4a6370["x"] + Math["max"](0xa, _0x4a6370["w"] + 0xa)),
    };
    (_0x4efd83["features"]["push"](_0x3ac91d),
      (_0x5be512 = _0x3ac91d["id"]),
      (_0x269563 = "feature"),
      _0x2168f7());
  }
  function _0x3c98a7(_0x3690d1) {
    let _0x1de7a8 = _0x4efd83["features"]["findIndex"](
      (_0x651c5c) => _0x651c5c["id"] === _0x3690d1,
    );
    _0x1de7a8 < 0x0 ||
      (_0x24d40f(),
      _0x4efd83["features"]["splice"](_0x1de7a8, 0x1),
      _0x5be512 === _0x3690d1 &&
        ((_0x5be512 =
          _0x4efd83["features"][Math["min"](_0x1de7a8, _0x4efd83["features"]["length"] - 0x1)]?.[
            "id"
          ] || null),
        _0x5be512 || (_0x269563 = "outline")),
      _0x2168f7());
  }
  function _0x23b7b4() {
    _0x5be512 && _0x3c98a7(_0x5be512);
  }
  function _0x58f9da() {
    let _0x48c3d8 = _0x1a22ab["pop"]();
    if (!_0x48c3d8) return;
    let _0x42e982 = JSON["parse"](_0x48c3d8);
    (Object["assign"](_0x4efd83, _0x42e982),
      _0x4efd83["features"]["some"]((_0x1b42c9) => _0x1b42c9["id"] === _0x5be512) ||
        (_0x5be512 = null),
      _0x2168f7());
  }
  function _0x17c660(_0xb79a83, _0x1eebe4, _0x1a058e, _0x5f1bfa) {
    let _0xc00c25 = 0x6 / _0x5f1bfa["s"];
    _0x15173d = [];
    let _0x2fec15 = [
        _0x1e1740["minX"] + _0x1e1740["w"] / 0x2,
        ..._0x4efd83["features"]
          ["filter"]((_0x4ec119) => _0x4ec119 !== _0xb79a83)
          ["map"]((_0x4d4bb9) => _0x4d4bb9["x"]),
      ],
      _0x5afac6 = [
        _0x1e1740["minY"] + _0x1e1740["h"] / 0x2,
        ..._0x4efd83["features"]
          ["filter"]((_0x27e1fc) => _0x27e1fc !== _0xb79a83)
          ["map"]((_0x18730d) => _0x18730d["y"]),
      ],
      _0x3026c0 = _0x4284d9(_0x1eebe4),
      _0x34cdb5 = _0x4284d9(_0x1a058e),
      _0x5034c4 = _0x2fec15["find"]((_0x41c847) => Math["abs"](_0x41c847 - _0x1eebe4) <= _0xc00c25);
    _0x5034c4 !== void 0x0 &&
      ((_0x3026c0 = _0x5034c4), _0x15173d["push"]({ axis: "x", value: _0x5034c4 }));
    let _0x5323a2 = _0x5afac6["find"](
      (_0x3c2b07) => Math["abs"](_0x3c2b07 - _0x1a058e) <= _0xc00c25,
    );
    return (
      _0x5323a2 !== void 0x0 &&
        ((_0x34cdb5 = _0x5323a2), _0x15173d["push"]({ axis: "y", value: _0x5323a2 })),
      [_0x3026c0, _0x34cdb5]
    );
  }
  function _0x95ba97(_0x4deee0) {
    let _0x27f748 = _0x4deee0["closest"]?.(".bm-feature");
    return _0x27f748
      ? _0x4efd83["features"]["find"]((_0x4ac1d1) => _0x4ac1d1["id"] === _0x27f748["dataset"]["id"])
      : null;
  }
  (_0x10026c["addEventListener"]("pointerdown", (_0x5308d2) => {
    (_0x56362a["focus"](), _0x3f3812["querySelector"](".bm-inline")?.["remove"]());
    let _0x23eb20 = _0x5a6386(),
      _0xa31ef3 = _0x10026c["getBoundingClientRect"](),
      _0x2b6f2b = _0x5308d2["clientX"] - _0xa31ef3["left"],
      _0x43566d = _0x5308d2["clientY"] - _0xa31ef3["top"],
      [_0x48c357, _0x3b8e25] = _0x4ed582(_0x2b6f2b, _0x43566d, _0x23eb20);
    if (
      _0x5308d2["button"] === 0x1 ||
      _0x5308d2["button"] === 0x2 ||
      (_0x5308d2["button"] === 0x0 && _0x5308d2["altKey"])
    ) {
      ((_0x558a6d = {
        kind: "pan",
        sx: _0x5308d2["clientX"],
        sy: _0x5308d2["clientY"],
        pan: [..._0x20c85c],
      }),
        _0x10026c["setPointerCapture"](_0x5308d2["pointerId"]),
        _0x5308d2["preventDefault"]());
      return;
    }
    let _0x3c835b = _0x5308d2["target"]?.["dataset"]?.["handle"];
    if (_0x3c835b && _0x15ba81()) {
      let _0x3bf0ff = _0x15ba81();
      (_0x24d40f(),
        (_0x558a6d = { kind: "resize", handle: _0x3c835b, f: _0x3bf0ff, moved: !0x1 }),
        _0x10026c["setPointerCapture"](_0x5308d2["pointerId"]),
        _0x5308d2["preventDefault"]());
      return;
    }
    let _0x266674 = _0x95ba97(_0x5308d2["target"]);
    if (_0x266674 && _0x27b7f0 === "select") {
      ((_0x5be512 = _0x266674["id"]),
        (_0x269563 = "feature"),
        _0x24d40f(),
        (_0x558a6d = {
          kind: "move",
          f: _0x266674,
          dx: _0x266674["x"] - _0x48c357,
          dy: _0x266674["y"] - _0x3b8e25,
          moved: !0x1,
        }),
        _0x10026c["setPointerCapture"](_0x5308d2["pointerId"]),
        _0x2168f7(!0x1));
      return;
    }
    if (_0x27b7f0 !== "select") {
      _0x10a6ec(_0x27b7f0, _0x48c357, _0x3b8e25);
      return;
    }
    ((_0x5be512 = null), (_0x269563 = "outline"), _0x2168f7(!0x1));
  }),
    _0x10026c["addEventListener"]("pointermove", (_0x44cc89) => {
      let _0x182be5 = _0x5a6386(),
        _0xc1bc57 = _0x10026c["getBoundingClientRect"](),
        _0x3c5eed = _0x44cc89["clientX"] - _0xc1bc57["left"],
        _0x2a4e1e = _0x44cc89["clientY"] - _0xc1bc57["top"],
        [_0x5417e0, _0x48e99e] = _0x4ed582(_0x3c5eed, _0x2a4e1e, _0x182be5);
      if (
        ((_0x2a76c7["textContent"] =
          "X\x20" +
          w(_0x5417e0 - _0x1e1740["minX"]) +
          "\x20\x20\x20Y\x20" +
          w(_0x48e99e - _0x1e1740["minY"])),
        !_0x558a6d)
      )
        return;
      if (_0x558a6d["kind"] === "pan") {
        ((_0x20c85c = [
          _0x558a6d["pan"][0x0] + _0x44cc89["clientX"] - _0x558a6d["sx"],
          _0x558a6d["pan"][0x1] + _0x44cc89["clientY"] - _0x558a6d["sy"],
        ]),
          _0x3f122d());
        return;
      }
      if (_0x558a6d["kind"] === "resize") {
        let _0x2917e9 = _0x558a6d["f"],
          _0x5e6ada = (-(Number(_0x2917e9["rotation"]) || 0x0) * Math["PI"]) / 0xb4,
          _0x1f710a = Math["cos"](_0x5e6ada),
          _0x5d391d = Math["sin"](_0x5e6ada),
          _0xcf1e02 = _0x5417e0 - _0x2917e9["x"],
          _0x308ce0 = _0x48e99e - _0x2917e9["y"],
          _0x57e88d = _0xcf1e02 * _0x1f710a - _0x308ce0 * _0x5d391d,
          _0x260c8c = _0xcf1e02 * _0x5d391d + _0x308ce0 * _0x1f710a;
        if (_0x558a6d["handle"] === "radius") {
          let _0xc02f62 = Math["max"](0x2, _0x4284d9(Math["hypot"](_0xcf1e02, _0x308ce0) * 0x2));
          _0xc02f62 !== _0x2917e9["w"] &&
            ((_0x2917e9["w"] = _0xc02f62),
            (_0x2917e9["h"] = _0xc02f62),
            (_0x558a6d["moved"] = !0x0),
            _0x3f122d(),
            _0x30754f());
        } else {
          if (_0x558a6d["handle"] === "width" || _0x558a6d["handle"] === "corner") {
            let _0x476bea = Math["max"](0x4, _0x4284d9(Math["abs"](_0x57e88d) * 0x2));
            _0x476bea !== _0x2917e9["w"] &&
              ((_0x2917e9["w"] = _0x476bea), (_0x558a6d["moved"] = !0x0));
          }
          if (_0x558a6d["handle"] === "height" || _0x558a6d["handle"] === "corner") {
            let _0x5dea7f = Math["max"](0x4, _0x4284d9(Math["abs"](_0x260c8c) * 0x2));
            _0x5dea7f !== _0x2917e9["h"] &&
              ((_0x2917e9["h"] = _0x5dea7f), (_0x558a6d["moved"] = !0x0));
          }
          _0x558a6d["moved"] && (_0x3f122d(), _0x30754f());
        }
        return;
      }
      let [_0x27e540, _0x184f00] = _0x17c660(
        _0x558a6d["f"],
        _0x5417e0 + _0x558a6d["dx"],
        _0x48e99e + _0x558a6d["dy"],
        _0x182be5,
      );
      (_0x27e540 !== _0x558a6d["f"]["x"] || _0x184f00 !== _0x558a6d["f"]["y"]) &&
        ((_0x558a6d["f"]["x"] = _0x27e540),
        (_0x558a6d["f"]["y"] = _0x184f00),
        (_0x558a6d["moved"] = !0x0),
        _0x3f122d());
    }));
  let _0x17a28b = () => {
    if (!_0x558a6d) return;
    let _0x26caf0 =
      (_0x558a6d["kind"] === "move" || _0x558a6d["kind"] === "resize") && _0x558a6d["moved"];
    ((_0x558a6d["kind"] === "move" || _0x558a6d["kind"] === "resize") &&
      !_0x558a6d["moved"] &&
      _0x1a22ab["pop"](),
      (_0x558a6d = null),
      (_0x15173d = []),
      _0x26caf0 ? _0x2168f7() : _0x3f122d());
  };
  (_0x10026c["addEventListener"]("pointerup", _0x17a28b),
    _0x10026c["addEventListener"]("pointercancel", _0x17a28b),
    _0x10026c["addEventListener"]("contextmenu", (_0x3a98a8) => _0x3a98a8["preventDefault"]()),
    _0x10026c["addEventListener"](
      "wheel",
      (_0xbe2ae6) => {
        _0xbe2ae6["preventDefault"]();
        let _0x52f143 = _0x5a6386(),
          _0x5a764d = _0x10026c["getBoundingClientRect"](),
          _0xa1e8f2 = _0xbe2ae6["clientX"] - _0x5a764d["left"],
          _0x10661f = _0xbe2ae6["clientY"] - _0x5a764d["top"],
          [_0x1bc8e6, _0x237ef0] = _0x4ed582(_0xa1e8f2, _0x10661f, _0x52f143);
        _0x1b8cdc = Math["max"](
          0.4,
          Math["min"](0x28, _0x1b8cdc * (_0xbe2ae6["deltaY"] < 0x0 ? 1.15 : 0x1 / 1.15)),
        );
        let _0x29c1b2 = _0x5a6386(),
          [_0x104e65, _0x5de5df] = _0xf52a1e(_0x1bc8e6, _0x237ef0, _0x29c1b2);
        ((_0x20c85c = [
          _0x20c85c[0x0] + _0xa1e8f2 - _0x104e65,
          _0x20c85c[0x1] + _0x10661f - _0x5de5df,
        ]),
          _0x3f122d());
      },
      { passive: !0x1 },
    ),
    _0x10026c["addEventListener"]("dblclick", (_0x38cc4f) => {
      _0x95ba97(_0x38cc4f["target"]) || ((_0x1b8cdc = 0x1), (_0x20c85c = [0x0, 0x0]), _0x3f122d());
    }),
    _0x56362a["addEventListener"]("keydown", (_0x33d700) => {
      if (_0x33d700["target"]["tagName"] === "INPUT") return;
      let _0x439610 = _0x15ba81(),
        _0x5b31bf = _0x33d700["key"]["toLowerCase"]();
      if ((_0x33d700["ctrlKey"] || _0x33d700["metaKey"]) && _0x5b31bf === "z") {
        (_0x33d700["preventDefault"](), _0x58f9da());
        return;
      }
      if ((_0x33d700["ctrlKey"] || _0x33d700["metaKey"]) && _0x5b31bf === "d") {
        (_0x33d700["preventDefault"](), _0x51b3a5());
        return;
      }
      if (_0x33d700["key"] === "Delete" || _0x33d700["key"] === "Backspace") {
        _0x439610 && (_0x33d700["preventDefault"](), _0x23b7b4());
        return;
      }
      if (_0x33d700["key"] === "Escape") {
        _0x27b7f0 !== "select"
          ? (_0xc629de("select"), _0x33d700["preventDefault"](), _0x33d700["stopPropagation"]())
          : _0x439610 &&
            ((_0x5be512 = null),
            (_0x269563 = "outline"),
            _0x2168f7(!0x1),
            _0x33d700["preventDefault"](),
            _0x33d700["stopPropagation"]());
        return;
      }
      if (_0x439610 && _0x33d700["key"]["startsWith"]("Arrow")) {
        _0x33d700["preventDefault"]();
        let _0x5dee17 = _0x33d700["shiftKey"] ? 0xa : 0x1;
        (_0x24d40f(),
          _0x33d700["key"] === "ArrowLeft" && (_0x439610["x"] -= _0x5dee17),
          _0x33d700["key"] === "ArrowRight" && (_0x439610["x"] += _0x5dee17),
          _0x33d700["key"] === "ArrowUp" && (_0x439610["y"] += _0x5dee17),
          _0x33d700["key"] === "ArrowDown" && (_0x439610["y"] -= _0x5dee17),
          _0x2168f7());
        return;
      }
      let _0xa68d2d = { v: "select", c: "circle", r: "rect", s: "slot", a: "arch", g: "groove" };
      !_0x33d700["ctrlKey"] &&
        !_0x33d700["metaKey"] &&
        _0xa68d2d[_0x5b31bf] &&
        (_0x33d700["preventDefault"](), _0xc629de(_0xa68d2d[_0x5b31bf]));
    }));
  function _0x522e47(_0x1e6402, _0xe3e167 = !0x0) {
    ((_0x55a710["textContent"] = _0x1e6402), _0x55a710["classList"]["toggle"]("error", _0xe3e167));
  }
  function _0x58f8eb() {
    let _0x4b9cb2 = ++_0x59b75f;
    ((_0x4ee7fa["disabled"] = !0x0),
      _0xc74278 && (_0xc74278["disabled"] = !0x0),
      (_0x57f7c4 = null),
      setTimeout(async () => {
        if (!(_0x4b9cb2 !== _0x59b75f || _0x383fd6))
          try {
            let { entity: _0x2a0816 } = await _0x14c187(
              _0x45eeb5,
              structuredClone(_0x4efd83),
              _0x3eeb93["doc"]["state"],
            );
            if (_0x4b9cb2 !== _0x59b75f || _0x383fd6) return;
            ((_0x57f7c4 = structuredClone(_0x4efd83)),
              (_0x4ee7fa["disabled"] = !0x1),
              _0xc74278 && (_0xc74278["disabled"] = !0x1));
            let _0x43f2e0 = _0x4efd83["features"]["filter"](
                (_0x516000) => _0x516000["depth"] == null,
              )["length"],
              _0x48e920 = _0x4efd83["features"]["length"] - _0x43f2e0,
              _0x8b2fb8 = _0x4efd83["outline"]["radii"]["filter"]((_0xa0b76) => _0xa0b76 > 0x0)[
                "length"
              ],
              _0xebe75 =
                _0x4efd83["outline"]["kind"] === "ellipse"
                  ? "\x20·\x20椭圆外形"
                  : _0x4efd83["outline"]["kind"] === "arch-top"
                    ? "\x20·\x20拱形顶"
                    : _0x8b2fb8
                      ? "\x20·\x20R角\x20" + _0x8b2fb8 + "\x20处"
                      : "";
            (_0x522e47("通孔\x20" + _0x43f2e0 + "\x20·\x20铣槽\x20" + _0x48e920 + _0xebe75, !0x1),
              _0x3eeb93["viewport"]["previewEntities"]?.([_0x2a0816], _0x3eeb93["doc"]["state"]));
          } catch (_0x34d37d) {
            _0x4b9cb2 === _0x59b75f &&
              (_0x522e47(_0x34d37d["message"]), _0x3eeb93["viewport"]["clearPreview"]?.());
          }
      }, 0x78));
  }
  ((_0x4ee7fa["onclick"] = async () => {
    if (_0x57f7c4) {
      ((_0x4ee7fa["disabled"] = !0x0), _0xc74278 && (_0xc74278["disabled"] = !0x0));
      try {
        (await _0x4cc678(_0x3eeb93["doc"], _0x45eeb5["id"], _0x57f7c4),
          _0x3eeb93["doc"]["select"]([_0x45eeb5["id"]]),
          _0x3eeb93["ui"]["message"]("板件加工已应用，清单与加工图纸同步更新"),
          _0x23a32a());
      } catch (_0x1dcda2) {
        (_0x522e47(_0x1dcda2["message"]),
          (_0x4ee7fa["disabled"] = !0x1),
          _0xc74278 && (_0xc74278["disabled"] = !0x1));
      }
    }
  }),
    _0xc74278 &&
      (_0xc74278["onclick"] = async () => {
        if (_0x57f7c4) {
          ((_0x4ee7fa["disabled"] = !0x0), (_0xc74278["disabled"] = !0x0));
          try {
            let _0x1940c7 = _0x3eeb93["doc"]["state"],
              _0x92f829 = [_0x45eeb5, ..._0x1811ad],
              _0x54b9af = [];
            for (let _0x15bbfd of _0x92f829) {
              let _0x2337fd = structuredClone(_0x57f7c4),
                { entity: _0x1aec77 } = await _0x14c187(_0x15bbfd, _0x2337fd, _0x1940c7);
              _0x54b9af["push"]({ id: _0x15bbfd["id"], next: _0x1aec77 });
            }
            if (_0x3eeb93["doc"]["state"] !== _0x1940c7) throw Error("工程已变化，请重新同步");
            (_0x3eeb93["doc"]["transact"](
              "批量同步板件加工（" + _0x54b9af["length"] + "\x20块）",
              (_0x385ee2) => {
                for (let { id: _0x2ef815, next: _0x10e199 } of _0x54b9af) {
                  let _0x22f7cc = _0x385ee2["entities"]["findIndex"](
                    (_0x32864e) => _0x32864e["id"] === _0x2ef815,
                  );
                  _0x22f7cc >= 0x0 && (_0x385ee2["entities"][_0x22f7cc] = _0x10e199);
                }
              },
            ),
              _0x3eeb93["doc"]["select"](_0x54b9af["map"]((_0x544c27) => _0x544c27["id"])),
              _0x3eeb93["ui"]["message"](
                "已将当前加工同步到全部\x20" + _0x54b9af["length"] + "\x20块同尺寸板件",
              ),
              _0x23a32a());
          } catch (_0x1af288) {
            (_0x522e47(_0x1af288["message"]),
              (_0x4ee7fa["disabled"] = !0x1),
              (_0xc74278["disabled"] = !0x1));
          }
        }
      }));
  function _0x2168f7(_0x105148 = !0x0) {
    (_0x31e63a(), _0x2809b1(), _0x3f122d(), _0xc629de(_0x27b7f0), _0x105148 && _0x58f8eb());
  }
  return (
    _0xc629de("select"),
    requestAnimationFrame(() => {
      (_0x2168f7(), _0x56362a["focus"]());
    }),
    new ResizeObserver(() => {
      _0x383fd6 || _0x3f122d();
    })["observe"](_0x3f3812),
    _0x1cc3b4
  );
}
export { ve as openBoardMachiningDialog, we as selectedMachinableBoard };
