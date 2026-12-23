import {
  A as _0x41b02d,
  e as _0x16b737,
  f as _0x212260,
  g as _0x4cdb67,
  h as _0x9fbae,
  i as _0x356195,
  j as _0x5a2f99,
  k as _0x3c19ca,
  l as _0xb20217,
  m as _0x5b5e43,
  n as _0x403ea1,
  o as _0x140d8b,
  p as _0x11f826,
  q as _0x3cba37,
  r as _0x1bab54,
  t as _0x3a3d6c,
  u as _0x7fbfef,
  v as _0x367365,
  w as _0x4604b2,
  x as _0x44af53,
  y as _0x39a949,
  z as _0x1ffe61,
} from "../../dist/chunks/chunk-SKAYZLZD.js";
import { a as _0x3a9330, b as _0x264b1e } from "../../dist/chunks/chunk-4NPYJAPW.js";
import { b as _0x22d1a5 } from "../../dist/chunks/chunk-G27R63UJ.js";
import { b as _0x3f0d8d } from "../../dist/chunks/chunk-G25HY3V5.js";
import { a as _0xb22ab0, c as _0x3df3ac } from "../../dist/chunks/chunk-R74JQXAC.js";
import { b as _0x1ef8b2 } from "../../dist/chunks/chunk-RLXRQZUU.js";
import { l as _0x34e37f } from "../../dist/chunks/chunk-MDXOG4FA.js";
import {
  a as _0xf2ae43,
  b as _0x3140bd,
  c as _0x3deb5b,
  d as _0x366b3e,
  e as _0x34f6e8,
} from "../../dist/chunks/chunk-225QGUR3.js";
import { a as _0x2efebb, b as _0x333fb6 } from "../../dist/chunks/chunk-54Q5WQFL.js";
import {
  b as _0x353b4c,
  c as _0x521ed9,
  d as _0x13438d,
  e as _0x336c31,
  f as _0x19803d,
  g as _0x420a58,
  h as _0x16dfbf,
  i as _0x4d1d21,
  j as _0x2442bc,
  k as _0x4643d2,
  l as _0x58cc00,
  m as _0x50f531,
} from "../../dist/chunks/chunk-7IOVTHGN.js";
import "../../dist/chunks/chunk-T6ASGOGU.js";
import "../../dist/chunks/chunk-U5YWWNPE.js";
import "../../dist/chunks/chunk-HSJ6MCDX.js";
import "../../dist/chunks/chunk-X7UXPP6E.js";
import "../../dist/chunks/chunk-XYOAIZ5Y.js";
import { a as _0x500e2e } from "../../dist/chunks/chunk-TTIPQKQA.js";
import { a as _0x7619d6 } from "../../dist/chunks/chunk-EI7TSDDX.js";
import { a as _0x174afe } from "../../dist/chunks/chunk-T7GLXWM6.js";
import {
  O as _0x4d2076,
  ea as _0x138b6a,
  fa as _0x4d445b,
} from "../../dist/chunks/chunk-WOMNMX6Q.js";
import "../../dist/chunks/chunk-EFCIVH6J.js";
import "../../dist/chunks/chunk-GISH4TRA.js";
import "../../dist/chunks/chunk-FDZ32DBG.js";
import { b as _0x5a7b0f, c as _0x53562a } from "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
var Ve = (_0x512511) =>
    String(_0x512511 ?? "")
      ["replace"](/MAY-?CAD/gi, "")
      ["replace"](/ {2,}/g, "\x20")
      ["trim"](),
  fe = (_0x316b35) =>
    String(_0x316b35 ?? "")
      ["replaceAll"]("&", "&amp;")
      ["replaceAll"]("<", "&lt;")
      ["replaceAll"](">", "&gt;")
      ["replaceAll"]("\x22", "&quot;")
      ["replaceAll"]("\x27", "&#39;"),
  It = (_0x504325) => _0x504325["section"] === "boards",
  _t = (_0x2d41a2) => _0x2d41a2["section"] === "profiles";
function yo(_0x27d8fb, _0x1ca182) {
  let _0x161526 = structuredClone(_0x27d8fb || []),
    _0x19ac47 = new Set(
      _0x161526["map"]((_0x5ae781) =>
        JSON["stringify"]([_0x5ae781["materialId"], _0x5ae781["thickness"]]),
      ),
    );
  for (let { materialId: _0x116201, thickness: _0x4b67b1 } of _0x1ca182) {
    let _0xda0440 = JSON["stringify"]([_0x116201, _0x4b67b1]);
    _0x19ac47["has"](_0xda0440) ||
      (_0x161526["push"]({
        materialId: _0x116201,
        thickness: _0x4b67b1,
        ...(_0x116201 === "acrylic-fluted" ? { grainAxis: "y" } : {}),
        stocks: [{ width: 0x4c4, height: 0x988 }],
      }),
      _0x19ac47["add"](_0xda0440));
  }
  for (let _0x461adf of _0x161526)
    _0x461adf["materialId"] === "acrylic-fluted" &&
      _0x461adf["grainAxis"] === void 0x0 &&
      (_0x461adf["grainAxis"] = "y");
  return _0x161526;
}
function Gt(_0x2a42db) {
  let {
    edgeMargin: _0x2fb867,
    partGap: _0x3c21f6,
    machining: _0x3d0a31,
    groups: _0x5af0b2,
    boardGrainOverrides: _0x190b30,
  } = _0x2a42db;
  return (
    (_0x190b30 === void 0x0 ||
      (_0x190b30 &&
        typeof _0x190b30 == "object" &&
        !Array["isArray"](_0x190b30) &&
        Object["values"](_0x190b30)["every"]((_0x479397) =>
          ["x", "y", "none"]["includes"](_0x479397),
        ))) &&
    Number["isFinite"](_0x2fb867) &&
    _0x2fb867 >= 0x0 &&
    Number["isFinite"](_0x3c21f6) &&
    _0x3c21f6 >= 0x0 &&
    Number["isFinite"](_0x3d0a31?.["cutterDiameter"]) &&
    _0x3d0a31["cutterDiameter"] > 0x0 &&
    Number["isFinite"](_0x3d0a31?.["dogboneRadius"]) &&
    _0x3d0a31["dogboneRadius"] >= _0x3d0a31["cutterDiameter"] / 0x2 &&
    typeof _0x3d0a31["dogbone"] == "boolean" &&
    typeof _0x3d0a31["pocketDogbone"] == "boolean" &&
    Array["isArray"](_0x5af0b2) &&
    _0x5af0b2["every"](
      (_0x30182c) =>
        typeof _0x30182c["materialId"] == "string" &&
        Number["isFinite"](_0x30182c["thickness"]) &&
        _0x30182c["thickness"] > 0x0 &&
        (_0x30182c["materialId"] === "acrylic-fluted"
          ? _0x30182c["grainAxis"] === void 0x0 || ["x", "y"]["includes"](_0x30182c["grainAxis"])
          : _0x30182c["grainAxis"] === void 0x0 ||
            ["x", "y", "none"]["includes"](_0x30182c["grainAxis"])) &&
        Array["isArray"](_0x30182c["stocks"]) &&
        _0x30182c["stocks"]["length"] > 0x0 &&
        _0x30182c["stocks"]["every"](
          (_0xfdcdc9) =>
            Number["isFinite"](_0xfdcdc9["width"]) &&
            Number["isFinite"](_0xfdcdc9["height"]) &&
            _0xfdcdc9["width"] > _0x2fb867 * 0x2 &&
            _0xfdcdc9["height"] > _0x2fb867 * 0x2,
        ),
    )
  );
}
function Ka(_0x48a37b) {
  let _0x5e7e7a = (_0x2b249f, _0x341513, _0x5b01c8) =>
    _0x341513?.["parentId"] && _0x341513["id"]["includes"](":wood:")
      ? String(_0x2b249f["position"])
      : _0x341513?.["partNumber"] ||
        "" + _0x2b249f["position"] + (_0x5b01c8 === void 0x0 ? "" : "-" + (_0x5b01c8 + 0x1));
  return _0x48a37b["rows"]["flatMap"]((_0x3c6d9d) =>
    _0x3c6d9d["members"]["length"] === _0x3c6d9d["quantity"] && _0x3c6d9d["members"]["length"] > 0x1
      ? _0x3c6d9d["members"]["map"]((_0xa8ea56, _0xbf8e3) => ({
          row: _0x3c6d9d,
          member: _0xa8ea56,
          label: _0x5e7e7a(_0x3c6d9d, _0xa8ea56, _0xbf8e3),
          quantity: 0x1,
        }))
      : [
          {
            row: _0x3c6d9d,
            member:
              _0x3c6d9d["quantity"] === 0x1 && _0x3c6d9d["members"]["length"] === 0x1
                ? _0x3c6d9d["members"][0x0]
                : null,
            label: _0x5e7e7a(
              _0x3c6d9d,
              _0x3c6d9d["quantity"] === 0x1 && _0x3c6d9d["members"]["length"] === 0x1
                ? _0x3c6d9d["members"][0x0]
                : null,
            ),
            quantity: _0x3c6d9d["quantity"],
          },
        ],
  );
}
function Xa(
  _0x1eba96,
  { landscape: _0x1472d4 = _0x1eba96["height"] > _0x1eba96["width"], zoom: _0x3e6559 = 0x1 } = {},
) {
  let _0x5c6dfc = (_0x1aabc6, _0xc97e43 = []) =>
      _0x1aabc6["map"](([_0x55494f, _0x167d03], _0x159ff8) => {
        if (!_0x159ff8) return "M" + _0x55494f + "\x20" + _0x167d03;
        let [_0x2376f1, _0x5ea574] = _0x1aabc6[_0x159ff8 - 0x1],
          _0x36f2d7 = _0xc97e43[_0x159ff8 - 0x1] || 0x0,
          _0xf4e4e8 = Math["hypot"](_0x55494f - _0x2376f1, _0x167d03 - _0x5ea574);
        if (Math["abs"](_0x36f2d7) < 1e-9 || _0xf4e4e8 < 1e-9)
          return "L" + _0x55494f + "\x20" + _0x167d03;
        let _0x53dc99 =
          (_0xf4e4e8 * (0x1 + _0x36f2d7 * _0x36f2d7)) / (0x4 * Math["abs"](_0x36f2d7));
        return (
          "A" +
          _0x53dc99 +
          "\x20" +
          _0x53dc99 +
          "\x200\x20" +
          (Math["abs"](0x4 * Math["atan"](_0x36f2d7)) > Math["PI"] ? 0x1 : 0x0) +
          "\x20" +
          (_0x36f2d7 > 0x0 ? 0x1 : 0x0) +
          "\x20" +
          _0x55494f +
          "\x20" +
          _0x167d03
        );
      })["join"]("\x20") +
      (_0x1aabc6["length"]
        ? (() => {
            let [_0x1a882e, _0x4eb35c] = _0x1aabc6[0x0],
              [_0x12ef05, _0x5fc6e6] = _0x1aabc6["at"](-0x1),
              _0x4914d3 = _0xc97e43["at"](-0x1) || 0x0,
              _0xdbc0d8 = Math["hypot"](_0x1a882e - _0x12ef05, _0x4eb35c - _0x5fc6e6);
            if (Math["abs"](_0x4914d3) < 1e-9 || _0xdbc0d8 < 1e-9) return "\x20Z";
            let _0x3c3634 =
              (_0xdbc0d8 * (0x1 + _0x4914d3 * _0x4914d3)) / (0x4 * Math["abs"](_0x4914d3));
            return (
              "\x20A" +
              _0x3c3634 +
              "\x20" +
              _0x3c3634 +
              "\x200\x20" +
              (Math["abs"](0x4 * Math["atan"](_0x4914d3)) > Math["PI"] ? 0x1 : 0x0) +
              "\x20" +
              (_0x4914d3 > 0x0 ? 0x1 : 0x0) +
              "\x20" +
              _0x1a882e +
              "\x20" +
              _0x4eb35c +
              "\x20Z"
            );
          })()
        : ""),
    _0x55b114 = _0x1eba96["placements"]
      ["map"]((_0x16a171) => {
        let { board: _0x3de80e } = _0x16a171,
          _0x50728f = _0x19803d(_0x16a171),
          { x: _0x52cf19, y: _0x29432e, width: _0xf018ef, height: _0x1b3763 } = _0x50728f["bounds"],
          _0xef9943 =
            "<path\x20d=\x22" +
            _0x5c6dfc(_0x50728f["polygon"], _0x50728f["profileBulges"]) +
            "\x22\x20fill=\x22#eaf3fb\x22\x20stroke=\x22#39779a\x22\x20stroke-width=\x222\x22/>",
          _0x381a7a = _0x50728f["holes"]
            ["map"](
              (_0x542e2f, _0x5c4558) =>
                "<path\x20d=\x22" +
                _0x5c6dfc(_0x542e2f, _0x50728f["holeBulges"]?.[_0x5c4558]) +
                "\x22\x20fill=\x22white\x22\x20stroke=\x22#39779a\x22\x20stroke-width=\x222\x22/>",
            )
            ["join"](""),
          _0x3c17bc = _0x50728f["operations"]
            ["map"]((_0x50cae1) =>
              _0x50cae1["kind"] === "pocket"
                ? "<path\x20d=\x22" +
                  _0x5c6dfc(_0x50cae1["polygon"], _0x50cae1["bulges"]) +
                  "\x22\x20fill=\x22none\x22\x20stroke=\x22#b2763c\x22\x20stroke-width=\x222\x22\x20stroke-dasharray=\x227\x204\x22/>" +
                  (_0x50cae1["innerProfiles"] || [])
                    ["map"](
                      (_0x1a57c7) =>
                        "<path\x20d=\x22" +
                        _0x5c6dfc(_0x1a57c7) +
                        "\x22\x20fill=\x22none\x22\x20stroke=\x22#b2763c\x22\x20stroke-width=\x222\x22\x20stroke-dasharray=\x227\x204\x22/>",
                    )
                    ["join"]("")
                : _0x50cae1["kind"] === "drill"
                  ? "<circle\x20cx=\x22" +
                    _0x50cae1["center"][0x0] +
                    "\x22\x20cy=\x22" +
                    _0x50cae1["center"][0x1] +
                    "\x22\x20r=\x22" +
                    _0x50cae1["diameter"] / 0x2 +
                    "\x22\x20fill=\x22none\x22\x20stroke=\x22#ab4e4e\x22\x20stroke-width=\x222\x22/>"
                  : "",
            )
            ["join"](""),
          _0x4d0172 =
            _0x16a171["rotation"] % 0xb4
              ? _0x3de80e["grainAxis"] === "x"
                ? "y"
                : _0x3de80e["grainAxis"] === "y"
                  ? "x"
                  : null
              : _0x3de80e["grainAxis"],
          _0x4fe56a = _0x52cf19 + _0xf018ef / 0x2,
          _0x2778ad = _0x29432e + _0x1b3763 / 0x2,
          _0x330a59 = Math["min"](0x50, _0x4d0172 === "x" ? _0xf018ef : _0x1b3763) / 0x2,
          _0xf1d314 = ["x", "y"]["includes"](_0x4d0172)
            ? "<line\x20x1=\x22" +
              (_0x4fe56a - (_0x4d0172 === "x" ? _0x330a59 : 0x0)) +
              "\x22\x20y1=\x22" +
              (_0x2778ad - (_0x4d0172 === "y" ? _0x330a59 : 0x0)) +
              "\x22\x20x2=\x22" +
              (_0x4fe56a + (_0x4d0172 === "x" ? _0x330a59 : 0x0)) +
              "\x22\x20y2=\x22" +
              (_0x2778ad + (_0x4d0172 === "y" ? _0x330a59 : 0x0)) +
              "\x22\x20stroke=\x22#b07937\x22\x20stroke-width=\x223\x22\x20marker-end=\x22url(#grain-arrow)\x22/>"
            : "";
        return _0xef9943 + _0x381a7a + _0x3c17bc + _0xf1d314;
      })
      ["join"](""),
    _0x38548d =
      _0x1eba96["grainAxis"] === "x"
        ? "<line\x20x1=\x22" +
          (_0x1eba96["edgeMargin"] + 0x14) +
          "\x22\x20y1=\x22" +
          (_0x1eba96["edgeMargin"] + 0xf) +
          "\x22\x20x2=\x22" +
          (_0x1eba96["edgeMargin"] + 0x64) +
          "\x22\x20y2=\x22" +
          (_0x1eba96["edgeMargin"] + 0xf) +
          "\x22\x20stroke=\x22#b07937\x22\x20stroke-width=\x224\x22\x20marker-end=\x22url(#grain-arrow)\x22/>"
        : _0x1eba96["grainAxis"] === "y"
          ? "<line\x20x1=\x22" +
            (_0x1eba96["edgeMargin"] + 0xf) +
            "\x22\x20y1=\x22" +
            (_0x1eba96["edgeMargin"] + 0x14) +
            "\x22\x20x2=\x22" +
            (_0x1eba96["edgeMargin"] + 0xf) +
            "\x22\x20y2=\x22" +
            (_0x1eba96["edgeMargin"] + 0x64) +
            "\x22\x20stroke=\x22#b07937\x22\x20stroke-width=\x224\x22\x20marker-end=\x22url(#grain-arrow)\x22/>"
          : "";
  return (
    "<svg\x20style=\x22height:" +
    _0x3e6559 * 0x64 +
    "%;max-width:none\x22\x20viewBox=\x22-20\x20-20\x20" +
    (_0x1472d4 ? _0x1eba96["height"] + 0x28 : _0x1eba96["width"] + 0x28) +
    "\x20" +
    (_0x1472d4 ? _0x1eba96["width"] + 0x28 : _0x1eba96["height"] + 0x28) +
    "\x22\x20role=\x22img\x22\x20aria-label=\x22" +
    fe(_0x1eba96["id"]) +
    "\x20真实板件排样\x22><defs><marker\x20id=\x22grain-arrow\x22\x20markerWidth=\x226\x22\x20markerHeight=\x226\x22\x20refX=\x225\x22\x20refY=\x223\x22\x20orient=\x22auto\x22><path\x20d=\x22M0\x200\x20L6\x203\x20L0\x206\x22\x20fill=\x22none\x22\x20stroke=\x22#b07937\x22/></marker></defs>" +
    (_0x1472d4
      ? "<g\x20transform=\x22translate(0\x20" + _0x1eba96["width"] + ")\x20rotate(-90)\x22>"
      : "") +
    "<g\x20transform=\x22translate(0\x20" +
    _0x1eba96["height"] +
    ")\x20scale(1\x20-1)\x22><rect\x20x=\x220\x22\x20y=\x220\x22\x20width=\x22" +
    _0x1eba96["width"] +
    "\x22\x20height=\x22" +
    _0x1eba96["height"] +
    "\x22\x20fill=\x22#fff\x22\x20stroke=\x22#617e8b\x22\x20stroke-width=\x223\x22/>" +
    _0x38548d +
    _0x55b114 +
    "</g>" +
    (_0x1472d4 ? "</g>" : "") +
    "</svg>"
  );
}
var Ua =
    ".bom-dialog{border:1px\x20solid\x20#cfd4d9;background:#f4f5f6;color:#20242a;font:12px/1.4\x20\x22Segoe\x20UI\x22,\x22Microsoft\x20YaHei\x20UI\x22,sans-serif}.bom-dialog\x20.bom-workbench\x20*{box-sizing:border-box}.bom-dialog\x20.bom-workbench{padding:0\x2012px\x2010px}.bom-dialog\x20.bom-heading{display:flex;align-items:center;justify-content:space-between;height:38px}.bom-dialog\x20.bom-heading\x20h2{font-size:13px;margin:0}.bom-dialog\x20.bom-heading\x20[data-open-example]{margin-left:8px;padding:5px\x2010px;border:1px\x20solid\x20#cedae8;background:#fff}.bom-dialog\x20.bom-local{color:#68717c;font-size:11px}.bom-dialog\x20.bom-tabs{display:flex;border-bottom:1px\x20solid\x20#cbd0d5;gap:0;margin-bottom:9px}.bom-dialog\x20.bom-tabs\x20button,.bom-dialog\x20.bom-filter\x20button{font:inherit;border:0;background:transparent;color:#49535e;cursor:pointer}.bom-dialog\x20.bom-tabs\x20button{padding:8px\x2015px}.bom-dialog\x20.bom-tabs\x20button[aria-selected=true]{background:#fff;color:#1b5d97;box-shadow:inset\x200\x20-2px\x20#2874bb;font-weight:600}.bom-dialog\x20.bom-panel[hidden]{display:none}.bom-dialog\x20.bom-grid{display:grid;grid-template-columns:minmax(310px,45%)\x20minmax(0,1fr);gap:9px}.bom-dialog\x20.bom-card{background:#fff;border:1px\x20solid\x20#cfd4d9;min-width:0}.bom-dialog\x20.bom-card\x20h3{font-size:12px;margin:0;padding:9px\x2011px;border-bottom:1px\x20solid\x20#d7dbe0;background:#f4f5f6}.bom-dialog\x20.bom-filter{display:flex;gap:1px;padding:6px\x208px;background:#f7f8f9;border-bottom:1px\x20solid\x20#d7dbe0}.bom-dialog\x20.bom-filter\x20button{border:1px\x20solid\x20#d3d8de;padding:4px\x207px}.bom-dialog\x20.bom-filter\x20button[aria-pressed=true]{background:#eaf3fb;color:#1b5d97}.bom-dialog\x20.bom-list{max-height:390px;overflow:auto}.bom-dialog\x20.bom-entry{width:100%;display:grid;grid-template-columns:minmax(0,1fr)\x2080px\x2046px;gap:7px;text-align:left;background:#fff;border:0;border-bottom:1px\x20solid\x20#e7e9ec;padding:8px\x2010px;cursor:pointer;font:inherit;color:inherit}.bom-dialog\x20.bom-entry[aria-selected=true]{background:#e8f2fb;box-shadow:inset\x202px\x200\x20#2874bb}.bom-dialog\x20.bom-entry\x20strong,.bom-dialog\x20.bom-entry\x20small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bom-dialog\x20.bom-entry\x20small{color:#68717c;font-size:10px}.bom-dialog\x20.bom-entry\x20.bom-qty{text-align:right}.bom-dialog\x20.bom-details{padding:11px}.bom-dialog\x20.bom-details\x20h4{font-size:13px;margin:0\x200\x204px}.bom-dialog\x20.bom-details\x20p{margin:4px\x200;color:#58616b}.bom-dialog\x20.bom-drawing{display:flex;align-items:center;justify-content:center;height:240px;border:1px\x20solid\x20#d7dbe0;background:#fff;margin:10px\x200}.bom-dialog\x20.bom-drawing\x20svg,.bom-dialog\x20.bom-drawing\x20img{width:100%;height:100%;object-fit:contain}.bom-dialog\x20.bom-notice{padding:8px;border-left:2px\x20solid\x20#cbd0d5;background:#f7f8f9;color:#58616b}.bom-dialog\x20.bom-work-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.bom-dialog\x20.bom-work-actions\x20button{border:1px\x20solid\x20#b9c2cb;background:#fff;border-radius:2px;padding:5px\x209px;color:#354a5c;cursor:pointer}.bom-dialog\x20.bom-work-actions\x20button:hover{background:#edf3f8}.bom-dialog\x20.bom-action-status{min-height:16px;color:#356e55}.bom-dialog\x20.bom-vip-table{border-collapse:collapse;width:100%;background:#fff}.bom-dialog\x20.bom-vip-table\x20th,.bom-dialog\x20.bom-vip-table\x20td{border:1px\x20solid\x20#d7dbe0;padding:8px;text-align:left}.bom-dialog\x20.bom-vip-table\x20th{background:#f7f8f9}.bom-dialog\x20.bom-legacy{margin:8px\x200;background:#fff;border:1px\x20solid\x20#cfd4d9}.bom-dialog\x20.bom-legacy\x20summary{cursor:pointer;padding:8px\x2010px;font-weight:600}.bom-dialog\x20.bom-legacy\x20.bom-scroll{border-top:1px\x20solid\x20#d7dbe0}@media(max-width:760px){.bom-dialog\x20.bom-grid{grid-template-columns:1fr}.bom-dialog\x20.bom-list{max-height:210px}}",
  _a =
    ".bom-dialog\x20.bom-board-controls{display:flex;flex-wrap:wrap;gap:7px;padding:9px\x2011px}.bom-dialog\x20.bom-board-controls\x20label{display:flex;flex-direction:column;gap:3px;font-size:11px;color:#58616b}.bom-dialog\x20.bom-board-controls\x20input{width:90px}.bom-dialog\x20.bom-board-controls\x20input,.bom-dialog\x20.bom-board-controls\x20select{font:inherit;border:1px\x20solid\x20#b9c2cb;padding:4px;background:#fff}.bom-dialog\x20.bom-board-sheet{margin:0\x2011px\x209px;display:flex;justify-content:center;height:270px;border:1px\x20solid\x20#d7dbe0;background:#fff}.bom-dialog\x20.bom-board-sheet\x20svg{height:100%;max-width:100%}.bom-dialog\x20.bom-board-summary{padding:0\x2011px\x208px;color:#58616b}.bom-dialog\x20.bom-board-panel\x20.bom-work-actions,.bom-dialog\x20.bom-board-panel\x20.bom-action-status{margin:0\x2011px\x209px}",
  Ga =
    ".bom-dialog\x20.bom-sheet-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:8px;margin:0\x2011px\x209px;max-height:none;overflow:visible}.bom-dialog\x20.bom-sheet-card{display:flex;flex-direction:column;gap:4px;min-width:0;padding:7px;border:1px\x20solid\x20#cbd5df;background:#fff;text-align:left;font:inherit;cursor:pointer}.bom-dialog\x20.bom-sheet-card[aria-pressed=true]{border-color:#2874bb;box-shadow:inset\x200\x200\x200\x201px\x20#2874bb;background:#f1f7fc}.bom-dialog\x20.bom-sheet-card-preview{display:flex;align-items:center;justify-content:center;height:100px;overflow:hidden;background:#f7f9fa}.bom-dialog\x20.bom-sheet-card-preview\x20svg{height:100%;max-width:100%}.bom-dialog\x20.bom-sheet-card\x20strong,.bom-dialog\x20.bom-sheet-card\x20small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.bom-dialog\x20.bom-sheet-card\x20small{color:#58616b}.bom-dialog\x20.bom-sheet-warning{display:block;color:#a45336;font-style:normal;font-size:11px}",
  Ya =
    ".bom-dialog\x20.bom-hardware-photo{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}.bom-dialog\x20.bom-drawing\x20img.bom-accessory-image{width:320px;height:auto;max-height:280px;max-width:100%;object-fit:contain;filter:none}.bom-dialog\x20.bom-drawing\x20[data-hardware-fallback]{margin:auto}.bom-dialog\x20.bom-hardware-photo-note{margin:12px\x208px;color:#516a7b;text-align:center}",
  rt =
    "<svg\x20aria-hidden=\x22true\x22\x20style=\x22position:absolute;width:0;height:0;overflow:hidden;pointer-events:none\x22><filter\x20id=\x22bom-product-linework\x22\x20x=\x220%\x22\x20y=\x220%\x22\x20width=\x22100%\x22\x20height=\x22100%\x22\x20color-interpolation-filters=\x22sRGB\x22><feFlood\x20flood-color=\x22white\x22\x20result=\x22paper\x22/><feComposite\x20in=\x22SourceGraphic\x22\x20in2=\x22paper\x22\x20operator=\x22over\x22\x20result=\x22photo\x22/><feColorMatrix\x20in=\x22photo\x22\x20type=\x22saturate\x22\x20values=\x220\x22\x20result=\x22gray\x22/><feGaussianBlur\x20in=\x22gray\x22\x20stdDeviation=\x220.55\x22\x20result=\x22soft\x22/><feMorphology\x20in=\x22soft\x22\x20operator=\x22dilate\x22\x20radius=\x221.35\x22\x20result=\x22light\x22/><feMorphology\x20in=\x22soft\x22\x20operator=\x22erode\x22\x20radius=\x221.35\x22\x20result=\x22dark\x22/><feComposite\x20in=\x22dark\x22\x20in2=\x22light\x22\x20operator=\x22arithmetic\x22\x20k2=\x221.7\x22\x20k3=\x22-1.7\x22\x20k4=\x221\x22\x20result=\x22lines\x22/><feColorMatrix\x20in=\x22gray\x22\x20type=\x22matrix\x22\x20values=\x220.2\x200\x200\x200\x200.8\x20\x200\x200.2\x200\x200\x200.8\x20\x200\x200\x200.2\x200\x200.8\x20\x200\x200\x200\x200\x201\x22\x20result=\x22faint\x22/><feBlend\x20in=\x22lines\x22\x20in2=\x22faint\x22\x20mode=\x22multiply\x22/></filter></svg>",
  Va =
    ".bom-dialog\x20.bom-restore-warning{margin:8px\x2011px;color:#a32222;background:#fff4f2;border-left-color:#a32222}.bom-dialog\x20.bom-action-status[data-error=true]{color:#a32222;font-weight:600}.bom-dialog\x20.bom-board-sheet{height:350px;overflow:auto;align-items:flex-start}.bom-dialog\x20.bom-board-view-controls{display:flex;align-items:center;gap:5px;padding:5px\x2011px}.bom-dialog\x20.bom-board-view-controls\x20button{font:inherit;border:1px\x20solid\x20#b9c2cb;background:#fff;padding:4px\x207px;cursor:pointer}.bom-dialog\x20.bom-board-view-controls\x20button:disabled{opacity:.45;cursor:default}.bom-dialog\x20.bom-board-view-controls\x20span{margin-left:auto;color:#68717c;font-size:10px}.bom-dialog\x20.bom-placement-controls{border-top:1px\x20solid\x20#e7e9ec;border-bottom:1px\x20solid\x20#e7e9ec}.bom-dialog\x20.bom-placement-controls\x20select{max-width:260px}.bom-dialog\x20.bom-coordinate-note{align-self:end;color:#68717c;font-size:10px;padding-bottom:5px}.bom-dialog\x20.bom-actions{position:sticky;bottom:0;background:#f4f5f6;z-index:1}.bom-dialog\x20.bom-list-head,.bom-dialog\x20.bom-entry{display:grid;grid-template-columns:minmax(0,1fr)\x2042px\x2085px\x2052px;gap:7px;align-items:center}.bom-dialog\x20.bom-list-head{padding:6px\x2010px;background:#f8f9fa;border-bottom:1px\x20solid\x20#d7dbe0;color:#58616b;font-size:10px}.bom-dialog\x20.bom-list{max-height:450px}.bom-dialog\x20.bom-drawing{height:350px;overflow:auto;align-items:flex-start;justify-content:center}.bom-dialog\x20.bom-drawing\x20img{height:auto;max-width:none;object-fit:initial}.bom-dialog\x20.bom-page-controls{display:flex;align-items:center;gap:5px;margin:4px\x200\x207px}.bom-dialog\x20.bom-page-controls\x20button{font:inherit;border:1px\x20solid\x20#b9c2cb;background:#fff;padding:4px\x207px;cursor:pointer}.bom-dialog\x20.bom-page-controls\x20button:disabled{opacity:.45;cursor:default}.bom-dialog\x20.bom-page-controls\x20span{margin:0\x20auto;color:#58616b}.bom-dialog\x20.bom-row-details{border-top:1px\x20solid\x20#e7e9ec;color:#58616b;padding:5px\x200}.bom-dialog\x20.bom-row-details\x20summary{cursor:pointer}.bom-dialog\x20.bom-row-details\x20p{max-height:90px;overflow:auto}.bom-dialog\x20.bom-type{color:#58616b;font-size:10px}.bom-dialog\x20.bom-unplaced\x20li{margin:5px\x200}.bom-dialog\x20.bom-unplaced\x20[data-unplaced]{display:block;padding:0;border:0;background:transparent;color:#b22626;text-align:left;text-decoration:underline;font:inherit;font-weight:600;cursor:pointer}.bom-dialog\x20.bom-unplaced\x20[data-unplaced]:hover{color:#8e1717}.bom-dialog\x20.bom-unplaced\x20li>span{display:block;color:#8e3333}";
function Za(_0x24108d, _0xe74693 = {}) {
  let _0xffad45 = document["createElement"]("section");
  _0xffad45["className"] = "bom-workbench";
  let _0x5a3307 = Ka(_0x24108d),
    _0x1612ff = "all",
    _0x5e5ce1 = 0x0,
    _0x395f7d = "list",
    _0xee4fa6 = null,
    _0x4b3fdb = 0x1,
    _0x28a001 = 0x1,
    _0x27a457 = !0x0,
    _0x154a5e = {
      edgeMargin: 0xa,
      partGap: 0xf,
      groups: [],
      boardGrainOverrides: {},
      machining: { cutterDiameter: 0x6, dogboneRadius: 0x3, dogbone: !0x0, pocketDogbone: !0x1 },
    },
    _0x1c0f0f = null,
    _0x2bca96 = [],
    _0x20f64e = "",
    _0x3db36f = "",
    _0x169f03 = !0x1,
    _0x21e262 = 0x0,
    _0x4e94bd = !0x0,
    _0x1987bb = "",
    _0x2cc9dc = "",
    _0x55c47b = 0x0,
    _0x56a938 = 0x0,
    _0x127c5e = null,
    _0x247bfc = "",
    _0x5ce15b = null,
    _0x3e3033 = null,
    _0x1ced77 = !0x1,
    _0x3c2718 = !_0xe74693["boardSettingsRead"],
    _0x59b5d0 = "",
    _0xe71d7e = Promise["resolve"](),
    _0x35f81e = () => {
      if (!_0xe74693["boardSettingsWrite"] || !_0x3c2718 || !Gt(_0x154a5e)) return;
      let _0x4199e8 = {
        version: 0x1,
        stock: {
          edgeMargin: _0x154a5e["edgeMargin"],
          partGap: _0x154a5e["partGap"],
          machining: structuredClone(_0x154a5e["machining"]),
          groups: _0x154a5e["groups"]["map"](({ grainAxis: _0x4347fc, ..._0x1a40d3 }) =>
            _0x1a40d3["materialId"] === "acrylic-fluted"
              ? { ...structuredClone(_0x1a40d3), grainAxis: _0x4347fc }
              : structuredClone(_0x1a40d3),
          ),
        },
        view: {
          materialFilter: _0x1987bb,
          thicknessFilter: _0x2cc9dc,
          sheetZoom: _0x28a001,
          landscapeView: _0x27a457,
        },
      };
      _0xe71d7e = _0xe71d7e["catch"](() => {})
        ["then"](() => _0xe74693["boardSettingsWrite"](_0x4199e8))
        ["catch"]((_0x521058) => {
          ((_0x59b5d0 = "板材参数记忆失败：" + _0x521058["message"]), _0x20d223());
        });
    },
    _0x20d223 = () => {
      let _0x5f2255 = _0x5a3307["map"]((_0x453b26, _0x47503f) => ({
        ..._0x453b26,
        index: _0x47503f,
      }))["filter"](
        (_0x3cfbbf) =>
          _0x1612ff === "all" ||
          (_0x1612ff === "metal" && _t(_0x3cfbbf["row"])) ||
          (_0x1612ff === "board" && It(_0x3cfbbf["row"])),
      );
      _0x5f2255["some"]((_0x4064de) => _0x4064de["index"] === _0x5e5ce1) ||
        (_0x5e5ce1 = _0x5f2255[0x0]?.["index"] ?? -0x1);
      let _0x455272 = _0x5a3307[_0x5e5ce1],
        _0x45b9b5 = _0x455272?.["row"],
        _0x2f18f6 = _0x45b9b5 && It(_0x45b9b5),
        _0x34a3f6 = _0x45b9b5 && _t(_0x45b9b5),
        _0x576ee0 =
          _0x5f2255["map"](
            (_0x4e3d68) =>
              "<button\x20class=\x22bom-entry\x22\x20data-row=\x22" +
              _0x4e3d68["index"] +
              "\x22\x20aria-selected=\x22" +
              (_0x4e3d68["index"] === _0x5e5ce1) +
              "\x22><span><strong>" +
              fe(_0x4e3d68["label"]) +
              "\x20·\x20" +
              fe(Ve(_0x4e3d68["row"]["name"])) +
              "</strong><small>" +
              fe(_0x4e3d68["row"]["material"]) +
              "\x20·\x20" +
              fe(_0x4e3d68["row"]["status"] || _0x4e3d68["row"]["note"]) +
              "</small></span><span\x20class=\x22bom-type\x22>" +
              (_t(_0x4e3d68["row"]) ? "型材" : It(_0x4e3d68["row"]) ? "板件" : "五金") +
              "</span><span>" +
              fe(
                _0x4e3d68["row"]["lengthMm"]
                  ? _0x4e3d68["row"]["lengthMm"] + "\x20mm"
                  : _0x4e3d68["row"]["areaMm2"]
                    ? Number((_0x4e3d68["row"]["areaMm2"] / 0xf4240)["toFixed"](0x3)) + "\x20m²"
                    : "—",
              ) +
              "</span><span\x20class=\x22bom-qty\x22>" +
              _0x4e3d68["quantity"] +
              "\x20" +
              fe(_0x4e3d68["row"]["unit"]) +
              "</span></button>",
          )["join"]("") || "<p\x20class=\x22bom-notice\x22>当前工程没有此类构件。</p>",
        _0x5071b3 = _0x45b9b5?.["lengthMm"]
          ? _0x45b9b5["lengthMm"] + "\x20mm"
          : _0x455272?.["member"]?.["size"]?.["join"]("\x20×\x20") || "尺寸见详细清单",
        _0x251bb5 = "",
        _0x102111 = null;
      if (_0x45b9b5) {
        try {
          let _0x12e8a0 = _0xe74693["drawing"]?.(_0x455272, _0xee4fa6);
          _0x12e8a0 && typeof _0x12e8a0 == "object"
            ? ((_0x102111 = _0x12e8a0),
              (_0xee4fa6 = _0x12e8a0["index"]),
              (_0x251bb5 =
                "<img\x20alt=\x22所选型材加工图第\x20" +
                (_0x12e8a0["index"] + 0x1) +
                "\x20页\x22\x20style=\x22width:" +
                _0x4b3fdb * 0x64 +
                "%;height:auto;max-width:none\x22\x20src=\x22" +
                _0x12e8a0["src"] +
                "\x22>"))
            : (_0x251bb5 = _0x12e8a0 || "");
        } catch (_0x1733e5) {
          _0x251bb5 = "<p\x20class=\x22bom-notice\x22>" + fe(_0x1733e5["message"]) + "</p>";
        }
        _0x251bb5 ||
          (_0x251bb5 =
            "<p\x20class=\x22bom-notice\x22>" +
            fe(_0x5071b3) +
            "\x20·\x20当前行只有物料信息，尚无可核实的单件图纸。</p>");
      }
      let _0x3c5b80 = _0x102111
          ? "<div\x20class=\x22bom-page-controls\x22><button\x20data-page=\x22-1\x22\x20" +
            (_0x102111["index"] === 0x0 ? "disabled" : "") +
            ">上一页</button><span>第\x20" +
            (_0x102111["index"] + 0x1) +
            "\x20/\x20" +
            _0x102111["count"] +
            "\x20页</span><button\x20data-page=\x221\x22\x20" +
            (_0x102111["index"] === _0x102111["count"] - 0x1 ? "disabled" : "") +
            ">下一页</button><button\x20data-zoom=\x22-1\x22\x20" +
            (_0x4b3fdb <= 0x1 ? "disabled" : "") +
            ">缩小</button><button\x20data-zoom=\x221\x22\x20" +
            (_0x4b3fdb >= 0x2 ? "disabled" : "") +
            ">放大</button><button\x20data-action=\x22metal-preview\x22>查看完整图纸</button></div>"
          : "",
        _0x239c73 =
          _0x34a3f6 && _0x455272["member"] && _0x102111
            ? "<button\x20data-action=\x22metal-pdf\x22>单根铝型材加工图\x20PDF</button>"
            : "",
        _0x142b42 = _0x34a3f6
          ? "<button\x20data-action=\x22metal-all-pdf\x22>全部铝型材加工图\x20PDF</button>"
          : "",
        _0xae4cf4 =
          _0x2f18f6 && _0x455272["member"]
            ? "<button\x20data-board-single>单板排版</button><button\x20data-action=\x22board-dxf\x22>导出单件\x20DXF</button><small>单件只校验本板；加工轮廓由当前参数准备，整板需全部通过预检。</small>"
            : "",
        _0x43ce6c =
          "<div\x20class=\x22bom-work-actions\x22>" +
          (_0x395f7d === "board"
            ? "<button\x20data-action=\x22board-preflight\x22>整板预检</button><button\x20data-action=\x22board-sheet\x22>导出整板\x20DXF</button>"
            : _0x239c73 + _0x142b42 + _0xae4cf4) +
          "</div><p\x20class=\x22bom-action-status\x22\x20role=\x22status\x22></p>";
      ((_0xffad45["innerHTML"] =
        "<div\x20class=\x22bom-heading\x22><h2>图纸与物料工作台</h2><button\x20type=\x22button\x22\x20data-open-example>安装示例\x203D</button></div><nav\x20class=\x22bom-tabs\x22\x20aria-label=\x22工作台页面\x22><button\x20data-tab=\x22list\x22\x20aria-selected=\x22" +
        (_0x395f7d === "list") +
        "\x22>清单与图纸</button><button\x20data-tab=\x22board\x22\x20aria-selected=\x22" +
        (_0x395f7d === "board") +
        "\x22>板材\x20CAD</button></nav><div\x20class=\x22bom-panel\x22><div\x20class=\x22bom-grid\x22><div\x20class=\x22bom-card\x22><h3>实际工程构件\x20·\x20" +
        _0x5f2255["length"] +
        "\x20行</h3><div\x20class=\x22bom-filter\x22><button\x20data-filter=\x22all\x22\x20aria-pressed=\x22" +
        (_0x1612ff === "all") +
        "\x22>全部</button><button\x20data-filter=\x22metal\x22\x20aria-pressed=\x22" +
        (_0x1612ff === "metal") +
        "\x22>型材</button><button\x20data-filter=\x22board\x22\x20aria-pressed=\x22" +
        (_0x1612ff === "board") +
        "\x22>板件</button>" +
        (_0x1612ff === "metal"
          ? ""
          : "<button\x20data-export-cad>导出全部板件\x20DXF（" +
            _0x5f2255["filter"]((_0x4ccffa) => It(_0x4ccffa["row"]))["length"] +
            "\x20件；生产/参考分目录）</button>") +
        "</div><div\x20class=\x22bom-list-head\x22><span>编号\x20/\x20名称</span><span>类别</span><span>尺寸</span><span>数量</span></div><div\x20class=\x22bom-list\x22>" +
        _0x576ee0 +
        "</div></div><div\x20class=\x22bom-card\x22><h3>" +
        (_0x395f7d === "board" ? "板材\x20CAD" : "构件图纸预览") +
        "</h3><div\x20class=\x22bom-details\x22>" +
        (_0x45b9b5
          ? "<h4>" +
            fe(_0x455272["label"]) +
            "\x20·\x20" +
            fe(Ve(_0x45b9b5["name"])) +
            "</h4><p>" +
            fe(_0x45b9b5["material"]) +
            "\x20·\x20数量\x20" +
            _0x455272["quantity"] +
            "\x20" +
            fe(_0x45b9b5["unit"]) +
            "</p><div\x20class=\x22bom-drawing\x22>" +
            _0x251bb5 +
            "</div>" +
            _0x3c5b80 +
            "<details\x20class=\x22bom-row-details\x22><summary>加工与关联说明</summary><p>" +
            fe(_0x45b9b5["note"]) +
            "</p></details>" +
            _0x43ce6c
          : "<p>请选择一行实际工程构件。</p>") +
        "</div></div></div></div>"),
        _0xffad45["insertAdjacentHTML"]("afterbegin", rt));
      let _0xfc34bc = _0xffad45["querySelector"]("[data-hardware-image]");
      if (_0xfc34bc) {
        let _0x191cb6 = () => {
          _0xfc34bc["naturalWidth"] &&
            ((_0xfc34bc["hidden"] = !0x1),
            _0xfc34bc["parentElement"]["querySelector"]("[data-hardware-fallback]")?.["remove"]());
        };
        ((_0xfc34bc["onload"] = _0x191cb6),
          (_0xfc34bc["onerror"] = () => {
            _0xfc34bc["hidden"] = !0x0;
          }),
          _0xfc34bc["complete"] && _0x191cb6());
      }
      if (_0x395f7d === "board" && !_0x3c2718)
        _0xffad45["querySelector"](".bom-panel")["innerHTML"] =
          "<p\x20class=\x22bom-notice\x22>正在读取上次的板材参数…</p>";
      else {
        if (_0x395f7d === "board") {
          _0x1ced77 ||
            ((_0x1ced77 = !0x0),
            Promise["resolve"]()
              ["then"](() => _0xe74693["camProfileRead"]?.())
              ["then"]((_0x1aa1ea) => {
                ((_0x3e3033 = _0x1aa1ea || null), _0x20d223());
              })
              ["catch"](() => {
                ((_0x3e3033 = null), _0x20d223());
              }));
          let _0x3079e1 = [];
          try {
            _0x3079e1 = _0xe74693["boardGroups"](_0x127c5e);
          } catch (_0x58b597) {
            _0x20f64e = _0x58b597["message"];
          }
          if (!_0x20f64e)
            try {
              _0x154a5e["groups"] = yo(_0x154a5e["groups"], _0x3079e1);
            } catch (_0x9b7450) {
              _0x20f64e = _0x9b7450["message"];
            }
          if (!_0x1c0f0f && !_0x20f64e && !_0x169f03) {
            let _0x575518 = ++_0x21e262,
              _0x1432a5 = _0x127c5e,
              _0x39550e = structuredClone(_0x154a5e),
              _0xca682d = _0x4e94bd;
            ((_0x169f03 = !0x0),
              Promise["resolve"]()
                ["then"](() =>
                  _0x1432a5
                    ? _0xe74693["boardLayoutSingle"](_0x1432a5, _0x39550e)
                    : _0xe74693["boardLayout"](_0x39550e, _0xca682d),
                )
                ["then"]((_0x6fb2bc) => {
                  if (_0x575518 !== _0x21e262) return;
                  if (!_0x6fb2bc?.["layout"]?.["sheets"] || !_0x6fb2bc["layout"]["settings"])
                    throw Error("排版准备结果无效");
                  ((_0x1c0f0f = _0x6fb2bc["layout"]),
                    (_0x2bca96 = _0x6fb2bc["pendingMaterials"] || []),
                    (_0x3db36f = _0x6fb2bc["reason"] || ""));
                  let _0x3e3f97 = _0x1c0f0f["settings"]["groups"] || [],
                    _0x1df604 = _0x154a5e["groups"]["filter"](
                      (_0x1e9857) =>
                        !_0x3e3f97["some"](
                          (_0x580a44) =>
                            _0x580a44["materialId"] === _0x1e9857["materialId"] &&
                            _0x580a44["thickness"] === _0x1e9857["thickness"],
                        ),
                    );
                  ((_0x154a5e = {
                    ..._0x1c0f0f["settings"],
                    groups: [..._0x1df604, ..._0x3e3f97],
                    machining: _0x1c0f0f["settings"]["machining"] || _0x154a5e["machining"],
                  }),
                    (_0x4e94bd = !0x1),
                    (_0x169f03 = !0x1),
                    _0x20d223());
                })
                ["catch"]((_0x5f4df3) => {
                  _0x575518 === _0x21e262 &&
                    ((_0x169f03 = !0x1), (_0x20f64e = _0x5f4df3["message"]), _0x20d223());
                }));
          }
          let _0x37ff50 = _0x1c0f0f?.["sheets"] || [],
            _0x38299c = new Map(
              _0x3079e1["flatMap"]((_0x128b57) => _0x128b57["boards"] || [])["map"]((_0x4c5ee7) => [
                _0x4c5ee7["id"],
                _0x4c5ee7["name"],
              ]),
            ),
            _0x57ef45 = [
              ...new Map(
                _0x3079e1["map"]((_0x4a0299) => [_0x4a0299["materialId"], _0x4a0299["material"]]),
              )["entries"](),
            ],
            _0x31914e = (_0x1c0f0f?.["unplaced"] || [])
              ["map"]((_0x27949c, _0x1d4194) => {
                let _0x5cc891 = _0x27949c["board"] || {},
                  _0x4a76c7 = _0x5a3307["find"](
                    (_0x533922) => _0x533922["member"]?.["id"] === _0x27949c["id"],
                  ),
                  _0xe7d947 = _0x5cc891["partNumber"] || _0x4a76c7?.["label"] || _0x27949c["id"],
                  _0x2c31da = Ve(
                    _0x5cc891["name"] || _0x38299c["get"](_0x27949c["id"]) || _0x27949c["id"],
                  ),
                  _0x244d4e = _0x5cc891["bounds"],
                  _0x4a2f6c =
                    _0x244d4e &&
                    [_0x244d4e["width"], _0x244d4e["height"], _0x5cc891["thickness"]]["every"](
                      Number["isFinite"],
                    )
                      ? _0x244d4e["width"] +
                        "\x20×\x20" +
                        _0x244d4e["height"] +
                        "\x20×\x20" +
                        _0x5cc891["thickness"] +
                        "\x20mm"
                      : "尺寸待核实";
                return (
                  "<li><button\x20type=\x22button\x22\x20data-unplaced=\x22" +
                  _0x1d4194 +
                  "\x22\x20title=\x22定位板件\x20" +
                  fe(_0x27949c["id"]) +
                  "\x22>" +
                  fe(_0xe7d947) +
                  "\x20·\x20" +
                  fe(_0x2c31da) +
                  "\x20·\x20" +
                  fe(_0x4a2f6c) +
                  "</button><span>" +
                  fe(Ve(_0x27949c["reason"]["replaceAll"](_0x27949c["id"], _0x2c31da))) +
                  "</span></li>"
                );
              })
              ["join"]("");
          _0x1987bb &&
            !_0x57ef45["some"](([_0xb71dac]) => _0xb71dac === _0x1987bb) &&
            (_0x1987bb = "");
          let _0x4b52dd = [
            ...new Set(
              _0x154a5e["groups"]
                ["filter"]((_0xd87627) => !_0x1987bb || _0xd87627["materialId"] === _0x1987bb)
                ["map"]((_0x2d9f38) => _0x2d9f38["thickness"]),
            ),
          ];
          _0x2cc9dc && !_0x4b52dd["includes"](Number(_0x2cc9dc)) && (_0x2cc9dc = "");
          let _0x205391 = _0x37ff50["map"]((_0xe79fc1, _0x8897ee) => ({
            sheet: _0xe79fc1,
            index: _0x8897ee,
          }))["filter"](
            ({ sheet: _0x13b17d }) =>
              (!_0x1987bb || _0x13b17d["materialId"] === _0x1987bb) &&
              (!_0x2cc9dc || _0x13b17d["thickness"] === Number(_0x2cc9dc)),
          );
          _0x205391["some"](({ index: _0x4e87d7 }) => _0x4e87d7 === _0x55c47b) ||
            (_0x55c47b = _0x205391[0x0]?.["index"] ?? 0x0);
          let _0x5e6f38 = _0x205391["find"](({ index: _0x4c127a }) => _0x4c127a === _0x55c47b)?.[
              "sheet"
            ],
            _0x3390d8 =
              _0x154a5e["groups"]["find"](
                (_0x5bfc15) =>
                  _0x5bfc15["materialId"] === (_0x5e6f38?.["materialId"] || _0x1987bb) &&
                  _0x5bfc15["thickness"] === (_0x5e6f38?.["thickness"] || Number(_0x2cc9dc)),
              ) ||
              _0x154a5e["groups"]["find"](
                (_0xe3cc1) =>
                  (!_0x1987bb || _0xe3cc1["materialId"] === _0x1987bb) &&
                  (!_0x2cc9dc || _0xe3cc1["thickness"] === Number(_0x2cc9dc)),
              );
          _0x5e6f38?.["placements"][_0x56a938] || (_0x56a938 = 0x0);
          let _0x1c9499 = _0x5e6f38?.["placements"][_0x56a938],
            _0x2dfc9f =
              "<div\x20class=\x22bom-sheet-gallery\x22\x20aria-label=\x22全部已排原片\x22>" +
              (_0x205391["map"](
                ({ sheet: _0x2cb923, index: _0x1a7660 }) =>
                  "<button\x20type=\x22button\x22\x20class=\x22bom-sheet-card\x22\x20data-sheet-card=\x22" +
                  _0x1a7660 +
                  "\x22\x20aria-pressed=\x22" +
                  (_0x1a7660 === _0x55c47b) +
                  "\x22><span\x20class=\x22bom-sheet-card-preview\x22>" +
                  Xa(_0x2cb923, { landscape: !0x1 }) +
                  "</span><strong>" +
                  fe(Ve(_0x2cb923["material"])) +
                  "\x20·\x20" +
                  _0x2cb923["thickness"] +
                  "\x20mm</strong><small>" +
                  fe(_0x2cb923["id"]) +
                  "\x20·\x20" +
                  _0x2cb923["width"] +
                  "\x20×\x20" +
                  _0x2cb923["height"] +
                  "\x20mm\x20·\x20" +
                  _0x2cb923["placements"]["length"] +
                  "\x20块</small>" +
                  (_0x2cb923["placements"]["some"](
                    (_0x1d74cb) => _0x1d74cb["board"]["missingFastenerHoles"],
                  )
                    ? "<em\x20class=\x22bom-sheet-warning\x22>固定件板孔未核实\x20·\x20仅轮廓排版</em>"
                    : "") +
                  "</button>",
              )["join"]("") ||
                "<p\x20class=\x22bom-notice\x22>" +
                  (_0x169f03
                    ? "正在准备全部板件加工轮廓与原片排版…"
                    : "当前筛选没有已排原片；未排件仍列在下方。") +
                  "</p>") +
              "</div>",
            _0xc4a214 =
              "<div\x20class=\x22bom-card\x20bom-board-panel\x22><h3>" +
              (_0x127c5e
                ? "单板排样\x20·\x20" + fe(Ve(_0x247bfc))
                : "整板排样\x20·\x20实际板件与原片") +
              "</h3>" +
              (_0x127c5e
                ? "<div\x20class=\x22bom-board-controls\x22><button\x20type=\x22button\x22\x20data-single-clear>返回全部板件排版</button><span>单板排版只导出本板原片，不覆盖全工程排版。</span></div>"
                : "") +
              "<div\x20class=\x22bom-board-controls\x22><label>材质<select\x20data-material><option\x20value=\x22\x22>全部材质</option>" +
              _0x57ef45["map"](
                ([_0xde7e3d, _0x4f0423]) =>
                  "<option\x20value=\x22" +
                  fe(_0xde7e3d) +
                  "\x22" +
                  (_0xde7e3d === _0x1987bb ? "\x20selected" : "") +
                  ">" +
                  fe(_0x4f0423) +
                  "</option>",
              )["join"]("") +
              "</select></label><label>厚度\x20mm<select\x20data-thickness><option\x20value=\x22\x22>全部厚度</option>" +
              _0x4b52dd["map"](
                (_0x47df57) =>
                  "<option\x20value=\x22" +
                  _0x47df57 +
                  "\x22" +
                  (_0x47df57 === Number(_0x2cc9dc) ? "\x20selected" : "") +
                  ">" +
                  _0x47df57 +
                  "</option>",
              )["join"]("") +
              "</select></label><label>边距\x20mm<input\x20data-stock=\x22edgeMargin\x22\x20type=\x22number\x22\x20min=\x220\x22\x20value=\x22" +
              _0x154a5e["edgeMargin"] +
              "\x22></label><label>件间距\x20mm<input\x20data-stock=\x22partGap\x22\x20type=\x22number\x22\x20min=\x220\x22\x20value=\x22" +
              _0x154a5e["partGap"] +
              "\x22></label><label>刀径\x20mm<input\x20data-machining=\x22cutterDiameter\x22\x20type=\x22number\x22\x20min=\x220.1\x22\x20step=\x220.1\x22\x20value=\x22" +
              _0x154a5e["machining"]["cutterDiameter"] +
              "\x22></label><label>小耳朵半径\x20mm<input\x20data-machining=\x22dogboneRadius\x22\x20type=\x22number\x22\x20min=\x220.1\x22\x20step=\x220.1\x22\x20value=\x22" +
              _0x154a5e["machining"]["dogboneRadius"] +
              "\x22></label><label>轮廓小耳朵<input\x20data-machining=\x22dogbone\x22\x20type=\x22checkbox\x22\x20" +
              (_0x154a5e["machining"]["dogbone"] ? "checked" : "") +
              "></label><label>盲槽清角<input\x20data-machining=\x22pocketDogbone\x22\x20type=\x22checkbox\x22\x20" +
              (_0x154a5e["machining"]["pocketDogbone"] ? "checked" : "") +
              "></label></div><div\x20class=\x22bom-stock-list\x22><strong>本组原片尺寸</strong>" +
              (_0x3390d8?.["stocks"] || [])
                ["map"](
                  (_0x10a8b1, _0x5f4631) =>
                    "<div\x20class=\x22bom-stock-size\x22><label>宽\x20mm<input\x20data-stock-width=\x22" +
                    _0x5f4631 +
                    "\x22\x20type=\x22number\x22\x20min=\x221\x22\x20value=\x22" +
                    _0x10a8b1["width"] +
                    "\x22></label><label>高\x20mm<input\x20data-stock-height=\x22" +
                    _0x5f4631 +
                    "\x22\x20type=\x22number\x22\x20min=\x221\x22\x20value=\x22" +
                    _0x10a8b1["height"] +
                    "\x22></label><button\x20type=\x22button\x22\x20data-stock-remove=\x22" +
                    _0x5f4631 +
                    "\x22\x20" +
                    (_0x3390d8["stocks"]["length"] === 0x1 ? "disabled" : "") +
                    ">移除</button></div>",
                )
                ["join"]("") +
              "<button\x20type=\x22button\x22\x20data-stock-add>添加原片尺寸</button></div>" +
              _0x2dfc9f +
              "<div\x20class=\x22bom-board-controls\x22><label>当前原片<select\x20data-sheet>" +
              _0x205391["map"](
                ({ sheet: _0x2b2bab, index: _0xe303d }) =>
                  "<option\x20value=\x22" +
                  _0xe303d +
                  "\x22" +
                  (_0xe303d === _0x55c47b ? "\x20selected" : "") +
                  ">" +
                  fe(_0x2b2bab["id"]) +
                  "\x20·\x20" +
                  _0x2b2bab["placements"]["length"] +
                  "\x20块</option>",
              )["join"]("") +
              "</select></label></div>" +
              (_0x3db36f
                ? "<p\x20class=\x22bom-notice\x20bom-restore-warning\x22>" +
                  fe(_0x3db36f) +
                  "\x20已重新计算排版，请核对后保存。</p>"
                : "") +
              (_0x2bca96["length"]
                ? "<div\x20class=\x22bom-notice\x20bom-unplaced\x22\x20role=\x22status\x22><strong>待指定板材材质\x20" +
                  _0x2bca96["length"] +
                  "\x20块</strong><ul>" +
                  _0x2bca96["map"](
                    (_0x58f701) =>
                      "<li>" +
                      fe(Ve(_0x58f701["name"] || _0x58f701["id"])) +
                      "\x20·\x20待指定板材材质；选中板件后在右栏贴海洋板、玻璃等实际材质</li>",
                  )["join"]("") +
                  "</ul><span>这些板件尚未进入原片与\x20DXF；已赋材板件可继续排版。</span></div>"
                : "") +
              (_0x1c0f0f?.["unplaced"]?.["length"]
                ? "<div\x20class=\x22bom-notice\x20bom-unplaced\x22\x20role=\x22status\x22><strong>未排板件\x20" +
                  _0x1c0f0f["unplaced"]["length"] +
                  "\x20块</strong><ul>" +
                  _0x31914e +
                  "</ul><span>可继续导出已排原片；未排件不包含在整板\x20DXF\x20中。</span></div>"
                : "") +
              (_0x20f64e
                ? "<p\x20class=\x22bom-notice\x22>" + fe(_0x20f64e) + "</p>"
                : _0x5e6f38
                  ? "<div\x20class=\x22bom-board-view-controls\x22><button\x20data-sheet-fit>适合窗口</button><button\x20data-sheet-zoom=\x221\x22\x20" +
                    (_0x28a001 >= 0x3 ? "disabled" : "") +
                    ">放大</button><button\x20data-sheet-zoom=\x22-1\x22\x20" +
                    (_0x28a001 <= 0x1 ? "disabled" : "") +
                    ">缩小</button><span>" +
                    (_0x27a457 && _0x5e6f38["height"] > _0x5e6f38["width"]
                      ? "横向查看原片，X/Y\x20坐标不变"
                      : "按原片方向查看") +
                    "</span></div><div\x20class=\x22bom-board-sheet\x22>" +
                    Xa(_0x5e6f38, {
                      landscape: _0x27a457 && _0x5e6f38["height"] > _0x5e6f38["width"],
                      zoom: _0x28a001,
                    }) +
                    "</div><div\x20class=\x22bom-board-controls\x20bom-placement-controls\x22><label>调整板件<select\x20data-placement>" +
                    _0x5e6f38["placements"]
                      ["map"](
                        ({ board: _0x4439a9 }, _0xf30a03) =>
                          "<option\x20value=\x22" +
                          _0xf30a03 +
                          "\x22" +
                          (_0xf30a03 === _0x56a938 ? "\x20selected" : "") +
                          ">" +
                          fe(Ve(_0x4439a9["name"] || _0x4439a9["id"])) +
                          "</option>",
                      )
                      ["join"]("") +
                    "</select></label><label>X\x20mm<input\x20data-pose=\x22x\x22\x20type=\x22number\x22\x20step=\x220.1\x22\x20value=\x22" +
                    _0x1c9499["x"] +
                    "\x22></label><label>Y\x20mm<input\x20data-pose=\x22y\x22\x20type=\x22number\x22\x20step=\x220.1\x22\x20value=\x22" +
                    _0x1c9499["y"] +
                    "\x22></label><label>旋转<select\x20data-pose=\x22rotation\x22>" +
                    [0x0, 0x5a, 0xb4, 0x10e]
                      ["map"](
                        (_0x3184e4) =>
                          "<option\x20value=\x22" +
                          _0x3184e4 +
                          "\x22" +
                          (_0x3184e4 === _0x1c9499["rotation"] ? "\x20selected" : "") +
                          ">" +
                          _0x3184e4 +
                          "°</option>",
                      )
                      ["join"]("") +
                    "</select></label><span\x20class=\x22bom-coordinate-note\x22>原点位于原片左下角；移动或旋转即重新校验边距、间距与纹向。</span></div><p\x20class=\x22bom-board-summary\x22>" +
                    fe(Ve(_0x5e6f38["material"])) +
                    "\x20·\x20" +
                    _0x5e6f38["thickness"] +
                    "\x20mm\x20·\x20" +
                    _0x5e6f38["width"] +
                    "\x20×\x20" +
                    _0x5e6f38["height"] +
                    "\x20mm\x20·\x20" +
                    _0x5e6f38["placements"]["length"] +
                    "\x20块；原片纹向\x20" +
                    (_0x5e6f38["grainAxis"] === "x"
                      ? "沿宽"
                      : _0x5e6f38["grainAxis"] === "y"
                        ? "沿长"
                        : "未指定") +
                    "；边距\x20" +
                    _0x154a5e["edgeMargin"] +
                    "\x20mm，件间距\x20" +
                    _0x154a5e["partGap"] +
                    "\x20mm。排样与导出使用同一预检结果；" +
                    (_0x5e6f38["placements"]["some"](
                      (_0x53d404) => _0x53d404["board"]["missingFastenerHoles"],
                    )
                      ? "固定件板孔未核实，DXF\x20仅含已核实轮廓；NC\x20已阻断。"
                      : "DXF\x20与当前加工预览一致；NC\x20按已选机床配置和刀具生成，仍需实机校核。") +
                    "</p>"
                  : "<p\x20class=\x22bom-notice\x22>本组没有已排原片；请查看未排板件或调整原片尺寸。</p>") +
              "<div\x20class=\x22bom-work-actions\x22><button\x20data-action=\x22board-save\x22\x20" +
              (_0x127c5e ? "disabled\x20title=\x22单板预览不覆盖全工程排版\x22" : "") +
              ">保存排版</button><button\x20data-action=\x22board-preflight\x22\x20" +
              (_0x169f03 ? "disabled" : "") +
              ">整板预检</button><button\x20data-action=\x22board-sheet\x22\x20" +
              (_0x5e6f38 ? "" : "disabled") +
              ">导出当前原片\x20" +
              (_0x5e6f38?.["placements"]["some"](
                (_0x2fd3b5) => _0x2fd3b5["board"]["missingFastenerHoles"],
              )
                ? "轮廓\x20DXF（未含固定件孔）"
                : "DXF") +
              "</button><button\x20data-action=\x22board-batch\x22\x20" +
              (_0x37ff50["length"] ? "" : "disabled") +
              ">导出已排原片\x20DXF</button><button\x20type=\x22button\x22\x20data-cam-import>导入机床配置\x20JSON</button><button\x20data-action=\x22board-nc\x22\x20" +
              (_0x37ff50["some"]((_0x297613) =>
                ["marine-plywood", "wood-oak"]["includes"](_0x297613["materialId"]),
              ) && _0x3e3033
                ? ""
                : "disabled\x20title=\x22先导入机床配置并完成木板排版\x22") +
              ">导出木板\x20NC</button><span\x20class=\x22bom-cam-profile\x22>" +
              (_0x3e3033 ? fe(_0x3e3033["name"]) : "未导入机床配置；NC\x20不可导出") +
              "</span><small>NC\x20仅含海洋板和橡木板；玻璃、亚克力不送机床。</small></div><p\x20class=\x22bom-action-status\x22\x20role=\x22status\x22></p></div>",
            _0x49eb6a = _0x3079e1["flatMap"]((_0x102666) => _0x102666["boards"] || []),
            _0x4c4bde =
              _0x49eb6a["find"]((_0x262868) => _0x262868["id"] === _0x5ce15b) || _0x49eb6a[0x0];
          _0x5ce15b = _0x4c4bde?.["id"] || null;
          let _0x1e959 =
              _0x154a5e["boardGrainOverrides"]?.[_0x5ce15b] ?? _0x4c4bde?.["grainAxis"] ?? "",
            _0x426a2a = _0x3390d8?.["materialId"] === "acrylic-fluted",
            _0x304411 =
              "<div\x20class=\x22bom-board-controls\x22><label>本组原片" +
              (_0x426a2a ? "直纹" : "木纹") +
              "<select\x20data-stock-grain>" +
              (_0x426a2a
                ? ""
                : "<option\x20value=\x22\x22\x20" +
                  (_0x3390d8?.["grainAxis"] === void 0x0 ? "selected" : "") +
                  ">跟随板件（旧工程）</option>") +
              "<option\x20value=\x22x\x22\x20" +
              (_0x3390d8?.["grainAxis"] === "x" ? "selected" : "") +
              ">沿原片\x20X（宽，横纹）</option><option\x20value=\x22y\x22\x20" +
              (_0x3390d8?.["grainAxis"] === "y" ? "selected" : "") +
              ">沿原片\x20Y（长，竖纹）</option>" +
              (_0x426a2a
                ? ""
                : "<option\x20value=\x22none\x22\x20" +
                  (_0x3390d8?.["grainAxis"] === "none" ? "selected" : "") +
                  ">无方向</option>") +
              "</select></label><label>指定板件<select\x20data-grain-board>" +
              _0x49eb6a["map"](
                (_0x1236c9) =>
                  "<option\x20value=\x22" +
                  fe(_0x1236c9["id"]) +
                  "\x22\x20" +
                  (_0x1236c9["id"] === _0x5ce15b ? "selected" : "") +
                  ">" +
                  fe(Ve(_0x1236c9["name"] || _0x1236c9["id"])) +
                  "</option>",
              )["join"]("") +
              "</select></label><label>该板件" +
              (_0x426a2a ? "直纹" : "木纹") +
              "<select\x20data-board-grain\x20" +
              (_0x426a2a ? "disabled\x20title=\x22直纹方向由材质确定\x22" : "") +
              ">" +
              (_0x426a2a
                ? ""
                : "<option\x20value=\x22\x22\x20" +
                  (_0x1e959 === "" ? "selected" : "") +
                  ">未指定（可转90°）</option><option\x20value=\x22none\x22\x20" +
                  (_0x1e959 === "none" ? "selected" : "") +
                  ">明确无方向</option>") +
              "<option\x20value=\x22x\x22\x20" +
              (_0x1e959 === "x" ? "selected" : "") +
              ">沿板件\x20X（横纹）</option><option\x20value=\x22y\x22\x20" +
              (_0x1e959 === "y" ? "selected" : "") +
              ">沿板件\x20Y（竖纹）</option></select></label><span>" +
              (_0x426a2a
                ? "直纹按板件局部\x20X/Y\x20判定；原片\x20X\x20是宽边、Y\x20是长边，横向查看仅旋转画面。设置会记忆，排版另需保存到工程。"
                : "木纹按排版后方向与原片核对；设置仅随本工程排版保存。") +
              "</span></div>";
          ((_0xffad45["querySelector"](".bom-panel")["innerHTML"] = _0xc4a214["replace"](
            "<div\x20class=\x22bom-stock-list\x22>",
            _0x304411 + "<div\x20class=\x22bom-stock-list\x22>",
          )["replace"](
            "<button\x20data-action=\x22board-save\x22",
            "<button\x20type=\x22button\x22\x20data-board-recalculate\x20" +
              (_0x127c5e || _0x169f03 ? "disabled" : "") +
              "\x20title=\x22重新计算预览；保存排版后才覆盖工程\x22>重新排版</button><button\x20data-action=\x22board-save\x22",
          )),
            _0x59b5d0 &&
              _0xffad45["querySelector"](".bom-board-panel")["insertAdjacentHTML"](
                "afterbegin",
                "<p\x20class=\x22bom-notice\x20bom-restore-warning\x22>" + fe(_0x59b5d0) + "</p>",
              ),
            _0x169f03 &&
              _0xffad45["querySelectorAll"](".bom-board-panel\x20[data-action]")["forEach"](
                (_0x1a80a2) => (_0x1a80a2["disabled"] = !0x0),
              ),
            _0xffad45["querySelectorAll"]("[data-unplaced]")["forEach"](
              (_0x375db6) =>
                (_0x375db6["onclick"] = async () => {
                  try {
                    await _0xe74693["focusUnplaced"]?.(
                      _0x1c0f0f["unplaced"][Number(_0x375db6["dataset"]["unplaced"])],
                    );
                  } catch (_0x3ccdaa) {
                    let _0x1fd6ec = _0xffad45["querySelector"](".bom-action-status");
                    ((_0x1fd6ec["textContent"] = _0x3ccdaa["message"]),
                      (_0x1fd6ec["dataset"]["error"] = "true"));
                  }
                }),
            ),
            _0xffad45["querySelector"]("[data-cam-import]")?.["addEventListener"](
              "click",
              async (_0x94d993) => {
                let _0x306ede = _0x94d993["currentTarget"];
                _0x306ede["disabled"] = !0x0;
                try {
                  let _0xa118fa = await _0xe74693["camProfileImport"]?.();
                  if (_0xa118fa) {
                    ((_0x3e3033 = _0xa118fa), (_0x1ced77 = !0x0), _0x20d223());
                    let _0x26a2e4 = _0xffad45["querySelector"](".bom-action-status");
                    _0x26a2e4 &&
                      (_0x26a2e4["textContent"] =
                        "已导入机床配置：" + _0xa118fa["name"] + "。NC\x20生成仍需实机校核。");
                  }
                } catch (_0x615fab) {
                  let _0x7ff968 = _0xffad45["querySelector"](".bom-action-status");
                  _0x7ff968 &&
                    ((_0x7ff968["textContent"] = _0x615fab["message"]),
                    (_0x7ff968["dataset"]["error"] = "true"));
                } finally {
                  _0x306ede["isConnected"] && (_0x306ede["disabled"] = !0x1);
                }
              },
            ),
            _0xffad45["querySelector"]("[data-single-clear]")?.["addEventListener"]("click", () => {
              (_0x21e262++,
                (_0x169f03 = !0x1),
                (_0x127c5e = null),
                (_0x247bfc = ""),
                (_0x1c0f0f = null),
                (_0x20f64e = ""),
                (_0x4e94bd = !0x0),
                _0x20d223());
            }));
          let _0x1b5842 = () => {
            (_0x21e262++,
              (_0x169f03 = !0x1),
              (_0x1c0f0f = null),
              (_0x20f64e = ""),
              (_0x3db36f = ""),
              _0x20d223());
          };
          _0xffad45["querySelector"]("[data-board-recalculate]")?.["addEventListener"](
            "click",
            () => {
              _0x127c5e || _0x169f03 || ((_0x4e94bd = !0x1), _0x1b5842());
            },
          );
          let _0x3f5789 = (_0x3f7025) => {
            let _0x1c8a55 = structuredClone(_0x154a5e);
            if ((_0x3f7025(_0x1c8a55), !Gt(_0x1c8a55))) {
              ((_0x59b5d0 = "板材参数无效；原片宽高必须大于两倍边距，小耳朵半径不能小于刀径一半"),
                _0x20d223());
              return;
            }
            ((_0x154a5e = _0x1c8a55),
              (_0x4e94bd = !0x1),
              (_0x59b5d0 = ""),
              _0x35f81e(),
              _0x1b5842());
          };
          ((_0xffad45["querySelector"]("[data-stock-grain]")["onchange"] = (_0x1ca2f1) => {
            if (!_0x3390d8) return;
            let _0x10bbf1 = _0x1ca2f1["target"]["value"];
            _0x3f5789((_0xd9312f) => {
              let _0x496f51 = _0xd9312f["groups"]["find"](
                (_0x45e9c0) =>
                  _0x45e9c0["materialId"] === _0x3390d8["materialId"] &&
                  _0x45e9c0["thickness"] === _0x3390d8["thickness"],
              );
              _0x10bbf1 ? (_0x496f51["grainAxis"] = _0x10bbf1) : delete _0x496f51["grainAxis"];
            });
          }),
            (_0xffad45["querySelector"]("[data-grain-board]")["onchange"] = (_0x23ef08) => {
              ((_0x5ce15b = _0x23ef08["target"]["value"]), _0x20d223());
            }),
            (_0xffad45["querySelector"]("[data-board-grain]")["onchange"] = (_0x255f77) => {
              _0x5ce15b &&
                ((_0x154a5e = structuredClone(_0x154a5e)),
                _0x255f77["target"]["value"]
                  ? (_0x154a5e["boardGrainOverrides"][_0x5ce15b] = _0x255f77["target"]["value"])
                  : delete _0x154a5e["boardGrainOverrides"][_0x5ce15b],
                _0x1b5842());
            }));
          let _0x2a5032 = (_0x2bd2a8) =>
            _0x2bd2a8["groups"]["find"](
              (_0x2b3faf) =>
                _0x2b3faf["materialId"] === _0x3390d8["materialId"] &&
                _0x2b3faf["thickness"] === _0x3390d8["thickness"],
            );
          (_0xffad45["querySelectorAll"]("[data-stock]")["forEach"](
            (_0x56f6df) =>
              (_0x56f6df["onchange"] = () =>
                _0x3f5789((_0x36120f) => {
                  _0x36120f[_0x56f6df["dataset"]["stock"]] = Number(_0x56f6df["value"]);
                })),
          ),
            _0xffad45["querySelectorAll"]("[data-machining]")["forEach"](
              (_0x56d60f) =>
                (_0x56d60f["onchange"] = () =>
                  _0x3f5789((_0x2073e0) => {
                    _0x2073e0["machining"][_0x56d60f["dataset"]["machining"]] =
                      _0x56d60f["type"] === "checkbox"
                        ? _0x56d60f["checked"]
                        : Number(_0x56d60f["value"]);
                  })),
            ),
            _0xffad45["querySelectorAll"]("[data-stock-width],[data-stock-height]")["forEach"](
              (_0x7309eb) =>
                (_0x7309eb["onchange"] = () => {
                  _0x3390d8 &&
                    _0x3f5789((_0x5960d7) => {
                      let _0x2044aa = Number(
                          _0x7309eb["dataset"]["stockWidth"] ?? _0x7309eb["dataset"]["stockHeight"],
                        ),
                        _0xd3dc34 = _0x7309eb["hasAttribute"]("data-stock-width")
                          ? "width"
                          : "height";
                      _0x2a5032(_0x5960d7)["stocks"][_0x2044aa][_0xd3dc34] = Number(
                        _0x7309eb["value"],
                      );
                    });
                }),
            ),
            (_0xffad45["querySelector"]("[data-stock-add]")["onclick"] = () => {
              _0x3390d8 &&
                _0x3f5789((_0x5f21ad) =>
                  _0x2a5032(_0x5f21ad)["stocks"]["push"]({ width: 0x4c4, height: 0x988 }),
                );
            }),
            _0xffad45["querySelectorAll"]("[data-stock-remove]")["forEach"](
              (_0x214469) =>
                (_0x214469["onclick"] = () => {
                  _0x3390d8["stocks"]["length"] > 0x1 &&
                    _0x3f5789((_0x49fbba) =>
                      _0x2a5032(_0x49fbba)["stocks"]["splice"](
                        Number(_0x214469["dataset"]["stockRemove"]),
                        0x1,
                      ),
                    );
                }),
            ),
            (_0xffad45["querySelector"]("[data-material]")["onchange"] = (_0x10133f) => {
              ((_0x1987bb = _0x10133f["target"]["value"]),
                (_0x2cc9dc = ""),
                _0x35f81e(),
                _0x20d223());
            }),
            (_0xffad45["querySelector"]("[data-thickness]")["onchange"] = (_0x2e47d0) => {
              ((_0x2cc9dc = _0x2e47d0["target"]["value"]), _0x35f81e(), _0x20d223());
            }),
            (_0xffad45["querySelector"]("[data-sheet]")["onchange"] = (_0x1567c5) => {
              ((_0x55c47b = Number(_0x1567c5["target"]["value"])), (_0x56a938 = 0x0), _0x20d223());
            }),
            _0xffad45["querySelectorAll"]("[data-sheet-card]")["forEach"](
              (_0x50fa2d) =>
                (_0x50fa2d["onclick"] = () => {
                  ((_0x55c47b = Number(_0x50fa2d["dataset"]["sheetCard"])),
                    (_0x56a938 = 0x0),
                    (_0x28a001 = 0x1),
                    _0x20d223());
                }),
            ));
          let _0x563a91 = _0xffad45["querySelector"]("[data-sheet-fit]");
          (_0x563a91 &&
            (_0x563a91["onclick"] = () => {
              ((_0x28a001 = 0x1), _0x35f81e(), _0x20d223());
            }),
            _0xffad45["querySelectorAll"]("[data-sheet-zoom]")["forEach"](
              (_0x2b6bc7) =>
                (_0x2b6bc7["onclick"] = () => {
                  ((_0x28a001 = Math["max"](
                    0x1,
                    Math["min"](0x3, _0x28a001 + Number(_0x2b6bc7["dataset"]["sheetZoom"]) * 0.5),
                  )),
                    _0x35f81e(),
                    _0x20d223());
                }),
            ));
          let _0x2dcb51 = _0xffad45["querySelector"]("[data-placement]");
          (_0x2dcb51 &&
            (_0x2dcb51["onchange"] = (_0x10b6c5) => {
              ((_0x56a938 = Number(_0x10b6c5["target"]["value"])), _0x20d223());
            }),
            _0xffad45["querySelectorAll"]("[data-pose]")["forEach"](
              (_0x402214) =>
                (_0x402214["onchange"] = () => {
                  let _0x9e859e = Object["fromEntries"](
                    [..._0xffad45["querySelectorAll"]("[data-pose]")]["map"]((_0xc0a538) => [
                      _0xc0a538["dataset"]["pose"],
                      Number(_0xc0a538["value"]),
                    ]),
                  );
                  try {
                    ((_0x1c0f0f = _0xe74693["boardMove"](
                      _0x1c0f0f,
                      _0x55c47b,
                      _0x56a938,
                      _0x9e859e,
                    )),
                      _0x20d223(),
                      (_0xffad45["querySelector"](".bom-action-status")["textContent"] =
                        "板件位置已校验并更新；预览与\x20DXF\x20使用同一排样。"));
                  } catch (_0x190063) {
                    let _0x2dd109 =
                        _0x1c0f0f?.["sheets"][_0x55c47b]?.["placements"][_0x56a938]?.["board"],
                      _0x285330 = _0x2dd109
                        ? _0x190063["message"]["replace"](
                            _0x2dd109["id"],
                            _0x2dd109["name"] +
                              "（" +
                              _0x1c0f0f["sheets"][_0x55c47b]["id"] +
                              "\x20第\x20" +
                              (_0x56a938 + 0x1) +
                              "\x20件）",
                          )
                        : _0x190063["message"];
                    _0x20d223();
                    let _0x12aca1 = _0xffad45["querySelector"](".bom-action-status");
                    ((_0x12aca1["textContent"] = _0x285330),
                      (_0x12aca1["dataset"]["error"] = "true"));
                  }
                }),
            ));
        }
      }
      (_0xffad45["querySelectorAll"]("[data-tab]")["forEach"](
        (_0x2019ea) =>
          (_0x2019ea["onclick"] = () => {
            ((_0x395f7d = _0x2019ea["dataset"]["tab"]),
              _0x395f7d === "board"
                ? (_0x1612ff = "board")
                : _0x395f7d === "list" && (_0x1612ff = "all"),
              _0x20d223());
          }),
      ),
        _0xffad45["querySelector"]("[data-open-example]")?.["addEventListener"]("click", () =>
          _0xe74693["openExample"]?.(),
        ),
        _0xffad45["querySelectorAll"]("[data-filter]")["forEach"](
          (_0x2c2bd6) =>
            (_0x2c2bd6["onclick"] = () => {
              ((_0x1612ff = _0x2c2bd6["dataset"]["filter"]), _0x20d223());
            }),
        ),
        _0xffad45["querySelector"]("[data-export-cad]")?.["addEventListener"](
          "click",
          async (_0x3aaf8d) => {
            let _0x2ec81c = _0x3aaf8d["currentTarget"],
              _0x2be75c = _0xffad45["querySelector"](".bom-action-status");
            try {
              ((_0x2ec81c["disabled"] = !0x0),
                (_0x2be75c["textContent"] = "正在生成当前范围的逐件\x20DXF…"),
                delete _0x2be75c["dataset"]["error"],
                (_0x2be75c["textContent"] = await _0xe74693["exportCadBatch"]("board")));
            } catch (_0x3f0a82) {
              ((_0x2be75c["textContent"] = _0x3f0a82["message"]),
                (_0x2be75c["dataset"]["error"] = "true"));
            } finally {
              _0x2ec81c["disabled"] = !0x1;
            }
          },
        ),
        _0xffad45["querySelector"]("[data-board-single]")?.["addEventListener"]("click", () => {
          _0x455272?.["member"] &&
            (_0x21e262++,
            (_0x169f03 = !0x1),
            (_0x127c5e = _0x455272["member"]["id"]),
            (_0x247bfc = _0x455272["label"] + "\x20·\x20" + _0x455272["row"]["name"]),
            (_0x1c0f0f = null),
            (_0x20f64e = ""),
            (_0x3db36f = ""),
            (_0x1987bb = ""),
            (_0x2cc9dc = ""),
            (_0x4e94bd = !0x1),
            (_0x395f7d = "board"),
            (_0x1612ff = "board"),
            _0x20d223());
        }),
        _0xffad45["querySelectorAll"]("[data-row]")["forEach"](
          (_0x4ef501) =>
            (_0x4ef501["onclick"] = () => {
              ((_0x5e5ce1 = Number(_0x4ef501["dataset"]["row"])),
                (_0xee4fa6 = null),
                (_0x4b3fdb = 0x1),
                _0x20d223());
            }),
        ),
        _0xffad45["querySelectorAll"]("[data-page]")["forEach"](
          (_0x4e0c55) =>
            (_0x4e0c55["onclick"] = () => {
              ((_0xee4fa6 += Number(_0x4e0c55["dataset"]["page"])), _0x20d223());
            }),
        ),
        _0xffad45["querySelectorAll"]("[data-zoom]")["forEach"](
          (_0x256fbb) =>
            (_0x256fbb["onclick"] = () => {
              ((_0x4b3fdb = Math["max"](
                0x1,
                Math["min"](0x2, _0x4b3fdb + Number(_0x256fbb["dataset"]["zoom"]) * 0.5),
              )),
                _0x20d223());
            }),
        ),
        _0xffad45["querySelectorAll"]("[data-action]")["forEach"](
          (_0x2a7089) =>
            (_0x2a7089["onclick"] = async () => {
              let _0x396c0d = _0xffad45["querySelector"](".bom-action-status");
              try {
                if (
                  ((_0x2a7089["disabled"] = !0x0),
                  (_0x396c0d["textContent"] = "处理中…"),
                  delete _0x396c0d["dataset"]["error"],
                  _0x395f7d === "board" && _0x169f03)
                )
                  throw Error("加工排版准备中，请稍候");
                if (_0x395f7d === "board" && _0x20f64e) throw Error(_0x20f64e);
                _0x396c0d["textContent"] =
                  (await _0xe74693[_0x2a7089["dataset"]["action"]]?.(
                    _0x455272,
                    _0x1c0f0f,
                    _0x55c47b,
                  )) || "已完成";
              } catch (_0xcd2d5c) {
                ((_0x396c0d["textContent"] = _0xcd2d5c["message"]),
                  (_0x396c0d["dataset"]["error"] = "true"));
              } finally {
                _0x2a7089["disabled"] = !0x1;
              }
            }),
        ));
    };
  return (
    (_0xffad45["update"] = (_0x5ae493) => {
      (_0x21e262++,
        (_0x169f03 = !0x1),
        (_0x1c0f0f = null),
        (_0x5a3307 = Ka(_0x5ae493)),
        _0x20d223());
    }),
    _0xe74693["boardSettingsRead"] &&
      Promise["resolve"]()
        ["then"](() => _0xe74693["boardSettingsRead"]())
        ["then"]((_0x30f07b) => {
          if (_0x30f07b) {
            if (_0x30f07b["version"] !== 0x1 || !Gt(_0x30f07b["stock"]))
              throw Error("已保存板材参数无效");
            _0x154a5e = {
              ..._0x154a5e,
              ...structuredClone(_0x30f07b["stock"]),
              groups: _0x30f07b["stock"]["groups"]["map"](
                ({ grainAxis: _0x55761b, ..._0x2f6edb }) =>
                  _0x2f6edb["materialId"] === "acrylic-fluted"
                    ? { ...structuredClone(_0x2f6edb), grainAxis: _0x55761b }
                    : structuredClone(_0x2f6edb),
              ),
              boardGrainOverrides: {},
            };
            let _0x391d2e = _0x30f07b["view"] || {};
            (typeof _0x391d2e["materialFilter"] == "string" &&
              (_0x1987bb = _0x391d2e["materialFilter"]),
              typeof _0x391d2e["thicknessFilter"] == "string" &&
                (_0x2cc9dc = _0x391d2e["thicknessFilter"]),
              Number["isFinite"](_0x391d2e["sheetZoom"]) &&
                _0x391d2e["sheetZoom"] >= 0x1 &&
                _0x391d2e["sheetZoom"] <= 0x3 &&
                (_0x28a001 = _0x391d2e["sheetZoom"]),
              typeof _0x391d2e["landscapeView"] == "boolean" &&
                (_0x27a457 = _0x391d2e["landscapeView"]));
          }
        })
        ["catch"]((_0x4e8a4d) => {
          _0x59b5d0 = "板材参数记忆读取失败：" + _0x4e8a4d["message"];
        })
        ["finally"](() => {
          ((_0x3c2718 = !0x0), _0x20d223());
        }),
    _0x20d223(),
    _0xffad45
  );
}
import { zipSync as _0x3ce966, strToU8 as _0x1e757f } from "fflate";
var wo = (_0x292f17) => !["line", "curve", "guide", "dimension"]["includes"](_0x292f17["type"]);
function Yt(_0x50fb87) {
  let _0x20203e = JSON["stringify"]([
      _0x50fb87["entities"],
      _0x50fb87["connections"],
      _0x50fb87["assemblyNodes"],
      _0x50fb87["definitions"],
      _0x50fb87["materials"],
    ]),
    _0x487d5d = 0x811c9dc5;
  for (let _0x593b8d = 0x0; _0x593b8d < _0x20203e["length"]; _0x593b8d++)
    _0x487d5d = Math["imul"](_0x487d5d ^ _0x20203e["charCodeAt"](_0x593b8d), 0x1000193);
  return "2:" + (_0x487d5d >>> 0x0)["toString"](0x10) + ":" + _0x20203e["length"];
}
function jt(_0x3461be, _0x3e57a3 = []) {
  let _0x3f445c = new Map(_0x3461be["map"]((_0x4732ff) => [_0x4732ff["id"], _0x4732ff]));
  if (
    _0x3e57a3["length"] &&
    (_0x3e57a3["length"] !== _0x3461be["length"] ||
      new Set(_0x3e57a3)["size"] !== _0x3461be["length"] ||
      _0x3e57a3["some"]((_0xa4cd1a) => !_0x3f445c["has"](_0xa4cd1a)))
  )
    throw Error("保存的步骤顺序与当前工程不符");
  let _0x3de7d6 = _0x3e57a3["length"] ? [..._0x3e57a3] : [],
    _0x527eab = new Set(_0x3461be["map"]((_0x2998d8) => _0x2998d8["id"]));
  if (!_0x3e57a3["length"])
    for (; _0x527eab["size"];) {
      let _0x1a1060 = _0x3461be["find"](
        (_0xb900c5) =>
          _0x527eab["has"](_0xb900c5["id"]) &&
          _0xb900c5["dependsOn"]["every"]((_0x58d34b) => !_0x527eab["has"](_0x58d34b)),
      );
      if (!_0x1a1060) throw Error("安装步骤前置关系形成循环");
      (_0x3de7d6["push"](_0x1a1060["id"]), _0x527eab["delete"](_0x1a1060["id"]));
    }
  let _0x2b8bdf = new Map(_0x3de7d6["map"]((_0x45a184, _0x472eeb) => [_0x45a184, _0x472eeb]));
  for (let _0xa56ee9 of _0x3461be)
    for (let _0x448e8d of _0xa56ee9["dependsOn"])
      if (
        !_0x3f445c["has"](_0x448e8d) ||
        _0x2b8bdf["get"](_0x448e8d) >= _0x2b8bdf["get"](_0xa56ee9["id"])
      )
        throw Error("安装步骤顺序违反前置关系：" + _0xa56ee9["title"]);
  return _0x3de7d6["map"]((_0x15db60) => _0x3f445c["get"](_0x15db60));
}
function Tt(
  _0x591d40,
  { recipes: _0x24b783, settings: _0x17d462 = _0x591d40["assemblyManual"] } = {},
) {
  let _0x3ef9e3 = _0x22d1a5(_0x591d40, { recipes: _0x24b783 }),
    _0x232cf4 = _0x591d40["entities"]["filter"](wo),
    _0x471b71 = new Map(_0x232cf4["map"]((_0x228c6b) => [_0x228c6b["id"], _0x228c6b])),
    _0xa21dba = _0x591d40["connections"] || [],
    _0x122dee = [],
    _0xa39bbc = new Map(),
    _0x296323 = [],
    _0xef59a2 = Yt(_0x591d40),
    _0x2fbd13 = new Map(
      _0x3ef9e3["rows"]
        ["filter"]((_0x5d2aa2) => _0x5d2aa2["section"] === "profiles")
        ["flatMap"]((_0x266c9d) =>
          _0x266c9d["members"]["map"]((_0x5d47eb) => [
            _0x5d47eb["id"],
            _0x5d47eb["lengthMm"] ?? _0x5d47eb["length"] ?? _0x266c9d["lengthMm"],
          ]),
        ),
    ),
    _0x43a6f9 = (_0x51e4b6) => {
      let _0x30ee39 = _0x471b71["get"](_0x51e4b6),
        _0x5a8736 = _0x2fbd13["get"](_0x51e4b6);
      return (
        "" +
        (_0x30ee39?.["partNumber"] || _0x30ee39?.["name"] || _0x51e4b6) +
        (Number["isFinite"](_0x5a8736)
          ? "\x20·\x20" + Number(_0x5a8736["toFixed"](0x1)) + "\x20mm"
          : "")
      );
    },
    _0x3ac17f = new Map(
      _0x3ef9e3["rows"]["flatMap"]((_0x1b6f29) =>
        _0x1b6f29["members"]
          ["filter"](
            (_0x136937) => _0x136937["parentId"] && Number["isInteger"](_0x136937["partIndex"]),
          )
          ["map"]((_0x5c70f4) => [
            _0x5c70f4["id"],
            {
              ..._0x5c70f4,
              section: _0x1b6f29["section"],
              position: _0x1b6f29["position"],
              lengthMm: _0x5c70f4["lengthMm"] ?? _0x5c70f4["length"] ?? _0x1b6f29["lengthMm"],
            },
          ]),
      ),
    ),
    _0x4cbcb8 = (_0x55b0ba) => _0x471b71["has"](_0x55b0ba) || _0x3ac17f["has"](_0x55b0ba),
    _0x1c225e = (
      _0x3f1075,
      _0x5032bd,
      _0x4ed812,
      _0x26e53b = [],
      _0x138bce = [],
      _0x266e03 = [],
      _0x2cc933 = "待校核",
      _0x431dcf = [],
    ) => {
      let _0x5d2b15 = {
        id: _0x3f1075,
        title: _0x5032bd,
        note: _0x4ed812,
        entityIds: [...new Set(_0x26e53b["filter"](_0x4cbcb8))],
        connectionIds: _0x138bce,
        dependsOn: [...new Set(_0x266e03)],
        focusEntityIds: _0x26e53b["filter"](_0x4cbcb8),
        allocations: [],
        status: _0x2cc933,
        reasons: _0x431dcf,
      };
      return (_0x122dee["push"](_0x5d2b15), _0xa39bbc["set"](_0x3f1075, _0x5d2b15), _0x5d2b15);
    },
    _0x63ffbb = new Map(
      _0xa21dba["flatMap"]((_0xbee7ae) =>
        [
          ...(_0xbee7ae["connectorEntityIds"] || []),
          ...(_0xbee7ae["hardware"] || [])["map"]((_0x44eca3) => _0x44eca3["entityId"]),
        ]
          ["filter"](Boolean)
          ["map"]((_0x304841) => [_0x304841, "connection:" + _0xbee7ae["id"]]),
      ),
    ),
    _0x4e3962 = new Set(
      _0x232cf4["filter"]((_0x393628) => _0x393628["boardFastenerMount"])["map"](
        (_0x531f4b) => _0x531f4b["id"],
      ),
    ),
    _0x2a8395 = new Map(),
    _0x15a83f = (_0x542fbd) => [
      ...new Set(
        [
          _0x542fbd["hostEntityId"],
          _0x542fbd["srcEntityId"],
          _0x542fbd["dstEntityId"],
          ...(_0x542fbd["profileIds"] || []),
        ]["filter"]((_0x262b93) => _0x471b71["has"](_0x262b93)),
      ),
    ],
    _0x1bea20 = [..._0xa21dba],
    _0x4841c3 = null;
  for (; _0x1bea20["length"];) {
    let _0x8edfc2 = _0x4841c3
      ? _0x1bea20["findIndex"]((_0x5c4c5e) =>
          _0x15a83f(_0x5c4c5e)["some"]((_0x233fa0) => _0x2a8395["has"](_0x233fa0)),
        )
      : 0x0;
    _0x8edfc2 < 0x0 && (_0x8edfc2 = 0x0);
    let _0x9c3bdc = _0x1bea20[_0x8edfc2],
      _0x14599b = _0x9c3bdc["assemblyNodeId"]
        ? _0x1bea20["findIndex"](
            (_0x467a32) =>
              _0x467a32["assemblyNodeId"] === _0x9c3bdc["assemblyNodeId"] &&
              _0x467a32["kind"] === "spring-clip",
          )
        : -0x1;
    _0x14599b >= 0x0 && (_0x8edfc2 = _0x14599b);
    let _0x24dafb = _0x1bea20["splice"](_0x8edfc2, 0x1)[0x0],
      _0x1e1ae8 = _0x15a83f(_0x24dafb),
      _0x4933ca = [
        ...(_0x24dafb["connectorEntityIds"] || []),
        ...(_0x24dafb["hardware"] || [])["map"]((_0x4de021) => _0x4de021["entityId"]),
      ]["filter"]((_0x35a709) => _0x471b71["has"](_0x35a709)),
      _0x8164 = _0x1e1ae8["filter"](
        (_0x4182cb) => !_0x2a8395["has"](_0x4182cb) && !_0x4e3962["has"](_0x4182cb),
      ),
      _0x425b78 = _0x24dafb["purpose"] === "machining-plan" && !_0x4933ca["length"],
      _0x4425b2 = _0x1e1ae8["map"]((_0x94bb97) => _0x2a8395["get"](_0x94bb97))["filter"](Boolean),
      _0x317d39 = (_0x591d40["assemblyNodes"] || [])["find"](
        (_0x4529a2) => _0x4529a2["id"] === _0x24dafb["assemblyNodeId"],
      ),
      _0x58ae29 = _0x317d39?.["steps"]
        ?.["map"]((_0x32389e) => _0x32389e["description"])
        ["filter"](Boolean)
        ["join"]("；"),
      _0x57dca3 = (_0x24dafb["specifiedHardware"] || [])["filter"](
        (_0x51d907) => _0x51d907["role"] === "screw",
      ),
      _0x4fc816 =
        _0x425b78 &&
        _0x57dca3["length"] > 0x0 &&
        _0x57dca3["every"](
          (_0xf8b359) =>
            /^M\d+(?:\.\d+)?$/["test"](_0xf8b359["thread"]) &&
            Number["isFinite"](_0xf8b359["lengthMm"]) &&
            _0xf8b359["lengthMm"] > 0x0 &&
            Number["isInteger"](_0xf8b359["quantity"]) &&
            _0xf8b359["quantity"] > 0x0,
        ),
      _0x1d8810 = _0x1c225e(
        "connection:" + _0x24dafb["id"],
        _0x4fc816
          ? "安装连接螺钉"
          : _0x425b78
            ? "核对连接五金"
            : _0x24dafb["kind"] === "end-cap"
              ? "安装端盖与宿主"
              : "连接\x20" + (_0x8164["map"](_0x43a6f9)["join"]("、") || "现有构件"),
        _0x4fc816
          ? _0x57dca3["map"](
              (_0x327c8d) =>
                _0x327c8d["thread"] +
                "×" +
                _0x327c8d["lengthMm"] +
                "\x20" +
                _0x327c8d["quantity"] +
                "\x20枚",
            )["join"]("；")
          : _0x58ae29 ||
              (_0x425b78
                ? "连接五金规格或孔位资料不足，需核对。"
                : "当前步骤加入构件并显示真实连接零件的最终设计位置；装配动作与紧固顺序待校核。"),
        [..._0x1e1ae8, ..._0x4933ca],
        [_0x24dafb["id"]],
        _0x4425b2,
        _0x4fc816 ? "" : _0x425b78 ? "待核对" : "待校核",
      );
    for (let _0x26faa5 of _0x8164) _0x2a8395["set"](_0x26faa5, _0x1d8810["id"]);
    _0x4841c3 = _0x1d8810["id"];
  }
  for (let _0x57b763 of _0x591d40["assemblyNodes"] || []) {
    let _0x54a5dc = (_0x57b763["memberConnectionIds"] || [])
      ["map"]((_0x179f18) => "connection:" + _0x179f18)
      ["filter"]((_0x59df5c) => _0xa39bbc["has"](_0x59df5c));
    if (
      _0x54a5dc["length"] < 0x2 ||
      !_0x24b783 ||
      !_0x54a5dc["some"](
        (_0x4f7d36) =>
          _0xa21dba["find"]((_0x43366f) => "connection:" + _0x43366f["id"] === _0x4f7d36)?.[
            "kind"
          ] === "spring-clip",
      )
    )
      continue;
    let _0x22dd6;
    try {
      _0x22dd6 = _0x34e37f(_0x591d40, _0x57b763, _0x24b783);
    } catch (_0x4c0ca4) {
      _0x296323["push"]("节点\x20" + _0x57b763["id"] + "\x20路径检查失败：" + _0x4c0ca4["message"]);
      continue;
    }
    if (_0x22dd6["state"] === "valid") {
      let _0x15eae6 = _0x54a5dc["find"](
        (_0x126847) =>
          _0xa21dba["find"]((_0x1787ba) => "connection:" + _0x1787ba["id"] === _0x126847)?.[
            "kind"
          ] === "spring-clip",
      );
      for (let _0x4780f1 of _0x54a5dc)
        if (_0x4780f1 !== _0x15eae6) {
          let _0x5f4095 = _0xa39bbc["get"](_0x4780f1);
          (_0x5f4095["dependsOn"]["push"](_0x15eae6),
            (_0x5f4095["status"] = "路径已检查，实物待校核"),
            _0x5f4095["reasons"]["push"](_0x22dd6["reason"]));
        }
    } else {
      for (let _0x393c2b of _0x54a5dc)
        _0xa39bbc["get"](_0x393c2b)["reasons"]["push"](_0x22dd6["reason"]);
    }
  }
  for (let _0x2cf71f of _0x232cf4) {
    if (
      _0x2a8395["has"](_0x2cf71f["id"]) ||
      _0x63ffbb["has"](_0x2cf71f["id"]) ||
      _0x4e3962["has"](_0x2cf71f["id"])
    )
      continue;
    let _0x941d56 = _0x2cf71f["type"] === "panel" || _0x2cf71f["type"] === "face",
      _0x3ae096 = _0x591d40["definitions"][_0x2cf71f["componentId"]],
      _0x1ee37c = !!_0x3ae096?.["drawerSpec"],
      _0x576f31 = _0x1c225e(
        "entity:" + _0x2cf71f["id"],
        _0x1ee37c
          ? "放置复合抽屉\x20·\x20" + _0x2cf71f["name"]
          : _0x941d56
            ? "放置板件\x20·\x20" + _0x2cf71f["name"]
            : _0x2cf71f["partNumber"]
              ? "加入\x20" + _0x43a6f9(_0x2cf71f["id"]) + "\x20·\x20" + _0x2cf71f["name"]
              : "放置\x20" + (_0x2cf71f["name"] || "零件"),
        _0x1ee37c
          ? "复合抽屉按工程\x20BOM\x20子件数量列示；内部装配顺序待校核。"
          : _0x941d56
            ? "板件按真实轮廓显示；若需先入槽，封闭框架前的次序须校核。"
            : "按设计坐标放置；安装方向和连接工法待校核。",
        [_0x2cf71f["id"]],
      );
    _0x2a8395["set"](_0x2cf71f["id"], _0x576f31["id"]);
  }
  for (let _0x5360a3 of _0x232cf4) {
    let _0x14e8fe = _0x591d40["definitions"][_0x5360a3["componentId"]],
      _0x23046c = _0xa39bbc["get"](_0x2a8395["get"](_0x5360a3["id"]));
    if (!_0x14e8fe?.["drawerSpec"] || !_0x23046c) continue;
    let _0x53b3e9 = [..._0x3ac17f["values"]()]["filter"](
      (_0xd378ba) => _0xd378ba["parentId"] === _0x5360a3["id"],
    );
    if (!_0x53b3e9["length"]) continue;
    _0x23046c["id"] === "entity:" + _0x5360a3["id"] &&
      ((_0x23046c["title"] = "核对抽屉配件与固定\x20·\x20" + (_0x5360a3["name"] || "抽屉")),
      (_0x23046c["note"] = "抽屉子件逐项列示；连接件、孔位、上紧次序与实物配合待校核。"));
    let _0x24410c = _0x53b3e9["filter"]((_0x41d496) => _0x41d496["section"] === "profiles"),
      _0x397cf3 = _0x53b3e9["filter"]((_0x4e507c) => _0x4e507c["role"] === "cube-kit");
    for (let _0x8810a7 of _0x53b3e9) {
      let _0xc72361 = _0x8810a7["partNumber"] || _0x8810a7["role"] || _0x8810a7["id"],
        _0x4221a6 = _0x8810a7["lengthMm"]
          ? "\x20·\x20" + Number(_0x8810a7["lengthMm"]["toFixed"](0x1)) + "\x20mm"
          : "",
        _0x9aa575 = _0x8810a7["role"] === "cube-kit",
        _0x23e872 = _0x8810a7["section"] === "boards",
        _0x48e833 = _0x14e8fe["meshData"]["parts"][_0x8810a7["partIndex"]],
        _0x1ef079 = _0x48e833?.["side"],
        _0x50fed0 =
          _0x48e833?.["role"] === "bottom"
            ? "下"
            : _0x48e833?.["role"] === "front"
              ? "前"
              : _0x48e833?.["role"] === "back"
                ? "后"
                : _0x48e833?.["role"] === "side" && _0x1ef079 === "left"
                  ? "左"
                  : _0x48e833?.["role"] === "side" && _0x1ef079 === "right"
                    ? "右"
                    : "",
        _0x43c716 =
          _0x23e872 && _0x50fed0
            ? _0x24410c["filter"]((_0x1da444) =>
                _0x14e8fe["meshData"]["parts"][_0x1da444["partIndex"]]?.["positionLabel"]?.[
                  "includes"
                ](_0x50fed0),
              )
            : [],
        _0x4360e2 = _0x43c716["map"](
          (_0x9ddb78) =>
            _0x9ddb78["partNumber"] +
            "\x20·\x20" +
            Number(_0x9ddb78["lengthMm"]["toFixed"](0x1)) +
            "\x20mm",
        )["join"]("、"),
        _0x1bae8f = _0x9aa575
          ? _0x24410c["map"]((_0x2ea5e4) => "entity:" + _0x2ea5e4["id"])
          : _0x23e872
            ? [
                ..._0x43c716["map"]((_0x3458fb) => "entity:" + _0x3458fb["id"]),
                ..._0x397cf3["map"]((_0x2002cd) => "entity:" + _0x2002cd["id"]),
              ]
            : [],
        _0x1c36b1 = _0x1c225e(
          "entity:" + _0x8810a7["id"],
          _0x9aa575
            ? "安装抽屉三通\x20" + _0xc72361 + "（本体、3\x20螺钉、3\x20盖）"
            : _0x8810a7["section"] === "profiles"
              ? "安装抽屉型材\x20" + _0xc72361 + _0x4221a6
              : "放置抽屉板件\x20" + _0xc72361,
          _0x9aa575
            ? "每套按真实本体、3\x20枚螺钉和\x203\x20个装饰盖显示；当前仅为最终设计位置，装入路径、紧固顺序和实物配合待核对。"
            : _0x8810a7["section"] === "profiles"
              ? "按真实子件网格和清单长度显示；端部孔、连接顺序待核对。"
              : "关联支撑杆：" +
                (_0x4360e2 || "待核对") +
                "；按真实板件几何显示，榫卯、孔位与装入顺序待核对。",
          [_0x8810a7["id"]],
          [],
          _0x1bae8f,
          _0x8810a7["referenceOnly"] ? "参考，待校核" : "待校核",
        );
      (_0x23e872 &&
        ((_0x1c36b1["relatedMembers"] = _0x43c716["map"]((_0x2a8895) => ({
          id: _0x2a8895["id"],
          partNumber: _0x2a8895["partNumber"],
          lengthMm: _0x2a8895["lengthMm"],
        }))),
        _0x1c36b1["focusEntityIds"]["push"](..._0x43c716["map"]((_0x3ea8b9) => _0x3ea8b9["id"]))),
        _0x2a8395["set"](_0x8810a7["id"], _0x1c36b1["id"]),
        _0x23046c["dependsOn"]["push"](_0x1c36b1["id"]));
    }
    _0x23046c["dependsOn"] = [...new Set(_0x23046c["dependsOn"])];
  }
  for (let _0x148810 of _0x232cf4) {
    let _0x2cb9c7 = _0xa39bbc["get"]("entity:" + _0x148810["id"]);
    if (!_0x2cb9c7) continue;
    let _0x4c6cd4 = _0x148810["boardSegment"]
        ? _0x471b71["get"](_0x148810["boardSegment"]["designId"])
        : _0x148810,
      _0x45fd93 =
        _0x4c6cd4?.["boardSurface"]?.["frame"]?.["references"]?.["map"](
          (_0xe7f41a) => _0xe7f41a["id"],
        ) || [],
      _0x431fcf = _0x148810["mount"] || {};
    for (let _0x2547a9 of [
      ..._0x45fd93,
      _0x431fcf["leftRailId"],
      _0x431fcf["rightRailId"],
      ...(_0x431fcf["frontPostIds"] || []),
    ]) {
      let _0x11c847 = _0x2a8395["get"](_0x2547a9);
      _0x11c847 && _0x11c847 !== _0x2cb9c7["id"] && _0x2cb9c7["dependsOn"]["push"](_0x11c847);
    }
  }
  for (let _0x4f22a9 of _0x232cf4["filter"]((_0x56dfd0) => _0x56dfd0["boardFastenerMount"])) {
    let _0x15033d = _0x4f22a9["boardFastenerMount"],
      _0x5a93ec =
        _0x15033d["attachmentPartId"] || _0x15033d["boardId"] || _0x15033d["referenceProfileId"],
      _0x326db4 = _0xa39bbc["get"](
        _0x2a8395["get"](_0x5a93ec) || _0x2a8395["get"](_0x15033d["boardId"]),
      );
    _0x326db4
      ? (_0x326db4["entityIds"]["push"](_0x4f22a9["id"]),
        _0x326db4["focusEntityIds"]["push"](_0x4f22a9["id"]))
      : _0x296323["push"](
          (_0x4f22a9["name"] || _0x4f22a9["id"]) + "\x20的安装宿主未找到，已列为待安排",
        );
  }
  let _0x4accb0 = new Map(),
    _0x579158 = (_0x2cb050, _0x4e00c2, _0xa95b6d, _0x562b44) => {
      _0xa95b6d &&
        (_0x2cb050["allocations"]["push"]({
          position: _0x4e00c2["position"],
          name: _0x4e00c2["name"],
          code: _0x4e00c2["code"],
          photoKey: _0x4e00c2["photoKey"],
          material: _0x4e00c2["material"],
          unit: _0x4e00c2["unit"],
          quantity: _0xa95b6d,
          status: _0x4e00c2["status"] || "",
          kind: _0x4e00c2["kind"],
          section: _0x4e00c2["section"],
          memberId: _0x562b44?.["id"] || null,
          partNumber: _0x562b44?.["partNumber"] || null,
          lengthMm:
            _0x562b44?.["lengthMm"] ?? _0x562b44?.["length"] ?? _0x4e00c2["lengthMm"] ?? null,
        }),
        _0x4accb0["set"](
          _0x4e00c2["position"],
          (_0x4accb0["get"](_0x4e00c2["position"]) || 0x0) + _0xa95b6d,
        ));
    };
  for (let _0x563749 of _0x3ef9e3["rows"]) {
    for (let [_0x33023f, _0x45af6f] of _0x563749["memberQuantities"] || []) {
      let _0x299f85 = _0x563749["members"]["find"]((_0x5cef9c) => _0x5cef9c["id"] === _0x33023f),
        _0x1d254c = _0x299f85?.["parentId"] || _0x33023f,
        _0x184df5 = _0x471b71["get"](_0x1d254c)?.["boardFastenerMount"],
        _0x23584f =
          _0x2a8395["get"](_0x33023f) ||
          _0x63ffbb["get"](_0x1d254c) ||
          _0x2a8395["get"](_0x184df5?.["attachmentPartId"]) ||
          _0x2a8395["get"](_0x184df5?.["boardId"]) ||
          _0x2a8395["get"](_0x1d254c),
        _0x5cf67e = _0xa39bbc["get"](_0x23584f);
      _0x5cf67e
        ? _0x579158(_0x5cf67e, _0x563749, _0x45af6f, _0x299f85)
        : _0x296323["push"](
            "位置\x20" + _0x563749["position"] + "\x20的成员\x20" + _0x33023f + "\x20未匹配步骤",
          );
    }
    for (let [_0xf81edc, _0x280200] of _0x563749["recordQuantities"] || []) {
      let _0x532e26 = _0xa39bbc["get"]("connection:" + _0xf81edc);
      _0x532e26
        ? _0x579158(_0x532e26, _0x563749, _0x280200)
        : _0x296323["push"](
            "位置\x20" + _0x563749["position"] + "\x20的连接\x20" + _0xf81edc + "\x20未匹配步骤",
          );
    }
  }
  let _0x47b301 = _0x1c225e(
    "unassigned",
    "待安排物料",
    "下列数量来自物料清单，但工程未记录明确安装归属；请人工安排。",
    [],
    [],
    [],
    "待安排",
  );
  for (let _0x299aeb of _0x3ef9e3["rows"]) {
    let _0xc5df29 = _0x299aeb["quantity"] - (_0x4accb0["get"](_0x299aeb["position"]) || 0x0);
    if (_0xc5df29 < 0x0)
      throw Error("位置\x20" + _0x299aeb["position"] + "\x20的步骤用量超过物料清单");
    _0xc5df29 &&
      (_0x579158(_0x47b301, _0x299aeb, _0xc5df29),
      _0x296323["push"](
        "位置\x20" +
          _0x299aeb["position"] +
          "：" +
          _0xc5df29 +
          "\x20" +
          _0x299aeb["unit"] +
          "待安排",
      ));
  }
  _0x47b301["allocations"]["length"] || (_0x122dee["pop"](), _0xa39bbc["delete"](_0x47b301["id"]));
  for (let _0x25e69b of _0x3ef9e3["rows"])
    if (_0x4accb0["get"](_0x25e69b["position"]) !== _0x25e69b["quantity"])
      throw Error("位置\x20" + _0x25e69b["position"] + "\x20的安装用量与物料清单不一致");
  let _0x3ac20e = jt(_0x122dee);
  if (_0x17d462?.["sourceSignature"] === _0xef59a2) {
    _0x3ac20e = jt(_0x122dee, _0x17d462["order"]);
    for (let _0x409c6c of _0x3ac20e) {
      let _0x176677 = _0x17d462["overrides"]?.[_0x409c6c["id"]];
      _0x176677 &&
        (_0x176677["title"] !== void 0x0 && (_0x409c6c["title"] = _0x176677["title"]),
        _0x176677["note"] !== void 0x0 && (_0x409c6c["note"] = _0x176677["note"]));
    }
  } else
    _0x17d462 &&
      _0x296323["unshift"](
        "工程内容已变化，保存的步骤和文字需重新校核；当前显示重新生成的说明书。",
      );
  return {
    bom: _0x3ef9e3,
    steps: _0x3ac20e,
    virtualMembers: [..._0x3ac17f["values"]()],
    issues: _0x296323,
    sourceSignature: _0xef59a2,
    stale: !!_0x17d462 && _0x17d462["sourceSignature"] !== _0xef59a2,
  };
}
import * as _0x1674da from "three";
var st = (_0x2d89da) => {
  let _0x976477 = [];
  return (
    _0x2d89da["traverse"]((_0x2d0766) => {
      _0x2d0766["isMesh"] &&
        !_0x2d0766["isLineSegments2"] &&
        _0x2d0766["visible"] &&
        _0x976477["push"](_0x2d0766);
    }),
    _0x976477
  );
};
function tt(_0x3214b9) {
  let _0x1302b4 = new _0x1674da["Box3"]();
  for (let _0x814345 of st(_0x3214b9))
    (_0x814345["geometry"]["computeBoundingBox"](),
      _0x1302b4["union"](
        _0x814345["geometry"]["boundingBox"]["clone"]()["applyMatrix4"](_0x814345["matrixWorld"]),
      ));
  return _0x1302b4;
}
function Ja(_0x4f0395, _0x55b215) {
  let _0x318470 = new _0x1674da["Box3"]();
  for (let _0x167dc4 of st(_0x4f0395))
    _0x55b215["partIndices"]["includes"](_0x167dc4["userData"]["partIndex"]) &&
      _0x318470["expandByObject"](_0x167dc4);
  return _0x318470;
}
function Mo(_0x5f58d8) {
  let _0x1e353a = new _0x1674da["Box3"]();
  return (
    _0x5f58d8["traverse"]((_0x1559a1) => {
      !_0x1559a1["isMesh"] ||
        _0x1559a1["isLineSegments2"] ||
        (_0x1559a1["geometry"]["computeBoundingBox"](),
        _0x1e353a["union"](
          _0x1559a1["geometry"]["boundingBox"]["clone"]()["applyMatrix4"](_0x1559a1["matrixWorld"]),
        ));
    }),
    _0x1e353a
  );
}
function Qa(_0x3688f8, _0x282ff1, _0x5b599a, _0x12e51f) {
  let _0x599676 = 0x1 / 0x0,
    _0x4381c5 = -0x1 / 0x0,
    _0x761560 = 0x1 / 0x0,
    _0xf7a552 = -0x1 / 0x0;
  for (let _0x3ed79b of _0x3688f8)
    for (let _0x5d26c0 of st(_0x3ed79b)) {
      let _0x1f169f = _0x5d26c0["geometry"]["boundingBox"];
      for (let _0x38ea5c = 0x0; _0x38ea5c < 0x8; _0x38ea5c++) {
        let _0x253ae0 = new _0x1674da["Vector3"](
            _0x38ea5c & 0x1 ? _0x1f169f["max"]["x"] : _0x1f169f["min"]["x"],
            _0x38ea5c & 0x2 ? _0x1f169f["max"]["y"] : _0x1f169f["min"]["y"],
            _0x38ea5c & 0x4 ? _0x1f169f["max"]["z"] : _0x1f169f["min"]["z"],
          )
            ["applyMatrix4"](_0x5d26c0["matrixWorld"])
            ["sub"](_0x12e51f),
          _0x13de34 = _0x253ae0["dot"](_0x282ff1),
          _0xa35841 = _0x253ae0["dot"](_0x5b599a);
        ((_0x599676 = Math["min"](_0x599676, _0x13de34)),
          (_0x4381c5 = Math["max"](_0x4381c5, _0x13de34)),
          (_0x761560 = Math["min"](_0x761560, _0xa35841)),
          (_0xf7a552 = Math["max"](_0xf7a552, _0xa35841)));
      }
    }
  return { minX: _0x599676, maxX: _0x4381c5, minY: _0x761560, maxY: _0xf7a552 };
}
function ko(
  _0xed879a,
  _0x2adf4a,
  {
    width: _0x5937b4,
    height: _0x6bf2b0,
    project: _0x57853c,
    modelBounds: _0x5cde97 = { minX: _0x5937b4 * 0.2, maxX: _0x5937b4 * 0.8 },
  },
) {
  let _0x2cf944 = "#245d8e",
    _0x3acc0b = "#f8f7f4",
    _0x5ec28b = [],
    _0x57d340 = new Set(),
    _0x346adc = (_0x1c181, _0xc198f9, _0xf35c3c) =>
      Math["max"](_0xc198f9, Math["min"](_0xf35c3c, _0x1c181));
  ((_0xed879a["font"] = "13px\x20\x22Microsoft\x20YaHei\x22,sans-serif"),
    (_0xed879a["textBaseline"] = "middle"));
  let _0xc3332c = _0xed879a["measureText"]("单位\x20mm")["width"] + 0xc;
  (_0x5ec28b["push"]({ x: _0x5937b4 - _0xc3332c - 0xa, y: 0x5, w: _0xc3332c, h: 0x16 }),
    (_0xed879a["fillStyle"] = _0x3acc0b),
    _0xed879a["fillRect"](_0x5937b4 - _0xc3332c - 0xa, 0x5, _0xc3332c, 0x16),
    (_0xed879a["fillStyle"] = _0x2cf944),
    (_0xed879a["textAlign"] = "center"),
    _0xed879a["fillText"]("单位\x20mm", _0x5937b4 - _0xc3332c / 0x2 - 0xa, 0x10));
  for (let _0x1dcc8d of _0x2adf4a) {
    let _0x411af7 = _0x57853c(_0x1dcc8d["a"]),
      _0x2cb8c5 = _0x1dcc8d["b"] ? _0x57853c(_0x1dcc8d["b"]) : _0x411af7,
      _0xc47871 = Number(_0x1dcc8d["value"]["toFixed"](0x1));
    if (![..._0x411af7, ..._0x2cb8c5, _0xc47871]["every"](Number["isFinite"])) continue;
    let _0xe3168c = [_0x411af7, _0x2cb8c5]
        ["map"]((_0x496e91) =>
          _0x496e91["map"]((_0x2d71a1) => Math["round"](_0x2d71a1))["join"](","),
        )
        ["sort"](),
      _0x26ec29 = _0xe3168c["join"]("|") + ":" + _0xc47871;
    if (_0x57d340["has"](_0x26ec29)) continue;
    _0x57d340["add"](_0x26ec29);
    let _0x385521 = _0x1dcc8d["overall"]
        ? _0x1dcc8d["label"] + "\x20" + _0xc47871
        : _0x1dcc8d["kind"] === "level"
          ? "距底\x20" + _0xc47871
          : _0x1dcc8d["label"]
            ? String(_0x1dcc8d["label"])["replace"](/\s*mm\b/gi, "")
            : String(_0xc47871),
      _0x27e259 = _0xed879a["measureText"](_0x385521)["width"] + 0xa,
      _0x47032d = _0x2cb8c5[0x0] - _0x411af7[0x0],
      _0x421535 = _0x2cb8c5[0x1] - _0x411af7[0x1],
      _0x597f3f = Math["hypot"](_0x47032d, _0x421535),
      _0x1ae71d = _0x597f3f > 0x1 ? [-_0x421535 / _0x597f3f, _0x47032d / _0x597f3f] : [0x1, 0x0],
      _0x32e798 = [
        (_0x411af7[0x0] + _0x2cb8c5[0x0]) / 0x2,
        (_0x411af7[0x1] + _0x2cb8c5[0x1]) / 0x2,
      ];
    if (_0x1dcc8d["overall"] && _0x597f3f < 0x14) continue;
    let _0x3f36a4 =
        (_0x32e798[0x0] - _0x5937b4 / 0x2) * _0x1ae71d[0x0] +
          (_0x32e798[0x1] - _0x6bf2b0 / 0x2) * _0x1ae71d[0x1] <
        0x0
          ? -0x1
          : 0x1,
      _0x576f11 = _0x1dcc8d["offset"]
        ? _0x57853c(_0x1dcc8d["a"]["clone"]()["add"](_0x1dcc8d["offset"]))["map"](
            (_0x36344e, _0x193336) => _0x36344e - _0x411af7[_0x193336],
          )
        : null,
      _0x7ef545 = _0x1dcc8d["overall"]
        ? _0x1ae71d["map"]((_0xf51e7b) => _0xf51e7b * _0x3f36a4 * 0x1a)
        : _0x576f11?.["every"](Number["isFinite"]) && Math["hypot"](..._0x576f11) < 0x64
          ? _0x576f11
          : _0x1ae71d["map"]((_0x198349) => _0x198349 * 0x16),
      _0x3813a9 = null;
    for (let _0x43d4ba of [0x0, 0x10, -0x10, 0x20, -0x20, 0x30, -0x30, 0x40, -0x40]) {
      let _0x3a813e = _0x7ef545[0x0] + _0x1ae71d[0x0] * _0x43d4ba,
        _0x5adad9 = _0x7ef545[0x1] + _0x1ae71d[0x1] * _0x43d4ba,
        _0x4f35d3 = [_0x411af7[0x0] + _0x3a813e, _0x411af7[0x1] + _0x5adad9],
        _0x2ee3b2 = [_0x2cb8c5[0x0] + _0x3a813e, _0x2cb8c5[0x1] + _0x5adad9],
        _0x463a27 = (_0x4f35d3[0x0] + _0x2ee3b2[0x0]) / 0x2,
        _0x1bdd3c = (_0x4f35d3[0x1] + _0x2ee3b2[0x1]) / 0x2 - 0xc,
        _0x1c8b93 = { x: _0x463a27 - _0x27e259 / 0x2, y: _0x1bdd3c - 0x9, w: _0x27e259, h: 0x12 };
      if (!(
        _0x597f3f < _0x27e259 + 0xc ||
        _0x1c8b93["x"] < 0x8 ||
        _0x1c8b93["y"] < 0x1c ||
        _0x1c8b93["x"] + _0x1c8b93["w"] > _0x5937b4 - 0x8 ||
        _0x1c8b93["y"] + _0x1c8b93["h"] > _0x6bf2b0 - 0x8 ||
        _0x5ec28b["some"](
          (_0x234ac4) =>
            _0x1c8b93["x"] < _0x234ac4["x"] + _0x234ac4["w"] + 0x5 &&
            _0x1c8b93["x"] + _0x1c8b93["w"] + 0x5 > _0x234ac4["x"] &&
            _0x1c8b93["y"] < _0x234ac4["y"] + _0x234ac4["h"] + 0x4 &&
            _0x1c8b93["y"] + _0x1c8b93["h"] + 0x4 > _0x234ac4["y"],
        )
      )) {
        _0x3813a9 = { qa: _0x4f35d3, qb: _0x2ee3b2, x: _0x463a27, y: _0x1bdd3c, rect: _0x1c8b93 };
        break;
      }
    }
    if (!_0x3813a9)
      for (let _0x301e67 of ["right", "left"]) {
        let _0x161f24 = _0x301e67 === "right" ? _0x5cde97["maxX"] + 0x26 : _0x5cde97["minX"] - 0x26,
          _0x5673d2 = _0x346adc(
            _0x161f24 + (_0x301e67 === "right" ? _0x27e259 / 0x2 : -_0x27e259 / 0x2),
            _0x27e259 / 0x2 + 0xc,
            _0x5937b4 - _0x27e259 / 0x2 - 0xc,
          );
        for (let _0x2bddce = 0x0; _0x2bddce < Math["ceil"](_0x6bf2b0 / 0x16); _0x2bddce++) {
          let _0x546e0b = _0x346adc(
              _0x32e798[0x1] +
                (_0x2bddce % 0x2 ? -0x1 : 0x1) * Math["ceil"](_0x2bddce / 0x2) * 0x16,
              0x2a,
              _0x6bf2b0 - 0x12,
            ),
            _0x285dba = {
              x: _0x5673d2 - _0x27e259 / 0x2,
              y: _0x546e0b - 0x9,
              w: _0x27e259,
              h: 0x12,
            };
          if (!(
            _0x285dba["x"] < 0x8 ||
            _0x285dba["x"] + _0x285dba["w"] > _0x5937b4 - 0x8 ||
            _0x5ec28b["some"](
              (_0x471e5a) =>
                _0x285dba["x"] < _0x471e5a["x"] + _0x471e5a["w"] + 0x5 &&
                _0x285dba["x"] + _0x285dba["w"] + 0x5 > _0x471e5a["x"] &&
                _0x285dba["y"] < _0x471e5a["y"] + _0x471e5a["h"] + 0x4 &&
                _0x285dba["y"] + _0x285dba["h"] + 0x4 > _0x471e5a["y"],
            )
          )) {
            _0x3813a9 = {
              qa: _0x411af7,
              qb: _0x2cb8c5,
              x: _0x5673d2,
              y: _0x546e0b,
              rect: _0x285dba,
              callout: !0x0,
            };
            break;
          }
        }
        if (_0x3813a9) break;
      }
    if (_0x3813a9) {
      (_0x5ec28b["push"](_0x3813a9["rect"]),
        (_0xed879a["strokeStyle"] = _0x2cf944),
        (_0xed879a["lineWidth"] = 0x1),
        _0xed879a["setLineDash"](_0x1dcc8d["overall"] ? [] : [0x5, 0x4]),
        _0xed879a["beginPath"](),
        _0x3813a9["callout"]
          ? (_0xed879a["moveTo"](_0x411af7[0x0], _0x411af7[0x1]),
            _0xed879a["lineTo"](_0x2cb8c5[0x0], _0x2cb8c5[0x1]),
            _0xed879a["moveTo"](_0x32e798[0x0], _0x32e798[0x1]),
            _0xed879a["lineTo"](_0x3813a9["x"], _0x3813a9["y"]))
          : (_0xed879a["moveTo"](_0x411af7[0x0], _0x411af7[0x1]),
            _0xed879a["lineTo"](_0x3813a9["qa"][0x0], _0x3813a9["qa"][0x1]),
            _0xed879a["moveTo"](_0x2cb8c5[0x0], _0x2cb8c5[0x1]),
            _0xed879a["lineTo"](_0x3813a9["qb"][0x0], _0x3813a9["qb"][0x1]),
            _0xed879a["moveTo"](_0x3813a9["qa"][0x0], _0x3813a9["qa"][0x1]),
            _0xed879a["lineTo"](_0x3813a9["qb"][0x0], _0x3813a9["qb"][0x1])));
      for (let _0x5ccdab of _0x3813a9["callout"]
        ? [_0x411af7, _0x2cb8c5]
        : [_0x3813a9["qa"], _0x3813a9["qb"]])
        (_0xed879a["moveTo"](
          _0x5ccdab[0x0] - _0x1ae71d[0x0] * 0x4,
          _0x5ccdab[0x1] - _0x1ae71d[0x1] * 0x4,
        ),
          _0xed879a["lineTo"](
            _0x5ccdab[0x0] + _0x1ae71d[0x0] * 0x4,
            _0x5ccdab[0x1] + _0x1ae71d[0x1] * 0x4,
          ));
      (_0xed879a["stroke"](),
        _0xed879a["setLineDash"]([]),
        (_0xed879a["fillStyle"] = _0x3acc0b),
        _0xed879a["fillRect"](
          _0x3813a9["rect"]["x"],
          _0x3813a9["rect"]["y"],
          _0x3813a9["rect"]["w"],
          _0x3813a9["rect"]["h"],
        ),
        (_0xed879a["fillStyle"] = _0x2cf944),
        (_0xed879a["textAlign"] = "center"),
        _0xed879a["fillText"](_0x385521, _0x3813a9["x"], _0x3813a9["y"]));
    }
  }
}
var lt = class {
  constructor(_0x5a6c3e, _0x5966de, _0x2838e4 = null) {
    ((this["state"] = _0x5a6c3e),
      (this["app"] = _0x5966de),
      (this["geometry"] = new _0x1ef8b2({
        machining: _0x5966de["machining"],
        materials: _0x5966de["materials"],
      })),
      (this["scene"] = new _0x1674da["Scene"]()),
      (this["scene"]["background"] = new _0x1674da["Color"](0xffffff)),
      (this["ambientLight"] = new _0x1674da["HemisphereLight"](0xffffff, 0xbac2cb, 2.5)),
      this["scene"]["add"](this["ambientLight"]),
      (this["keyLight"] = new _0x1674da["DirectionalLight"](0xffffff, 0x2)),
      this["keyLight"]["position"]["set"](-0x1, -0x2, 0x3),
      this["scene"]["add"](this["keyLight"]),
      (this["reportMaterials"] = new Set()),
      (this["camera"] = new _0x1674da["OrthographicCamera"](-0x1, 0x1, 0x1, -0x1, 0.1, 0x989680)),
      this["camera"]["up"]["set"](0x0, 0x0, 0x1),
      (this["renderer"] = new _0x1674da["WebGLRenderer"]({
        antialias: !0x0,
        preserveDrawingBuffer: !0x0,
      })),
      this["renderer"]["setPixelRatio"](0x1),
      (this["objects"] = new Map()),
      (this["entities"] = new Map(
        _0x5a6c3e["entities"]["map"]((_0x2fd8b2) => [_0x2fd8b2["id"], _0x2fd8b2]),
      )),
      (this["members"] = new Map()),
      (this["extraGeometry"] = new Set()),
      (this["extraMaterials"] = new Set()),
      (this["yaw"] = -0.75),
      (this["panX"] = 0x0),
      (this["panY"] = 0x0),
      (this["zoomScale"] = 0x1),
      (this["plannedIds"] = new Set()),
      (this["connectionIds"] = new Map()));
    let _0x24ba9c = (_0x2838e4 ||
      _0x22d1a5(_0x5a6c3e, { recipes: _0x5966de["connectionRecipes"] }))["rows"];
    this["profileIds"] = new Set(
      _0x24ba9c["filter"]((_0x5189ec) => _0x5189ec["section"] === "profiles")["flatMap"](
        (_0x212c4e) =>
          _0x212c4e["members"]
            ["filter"]((_0x2da23f) => !_0x2da23f["parentId"])
            ["map"]((_0x4b1820) => _0x4b1820["id"]),
      ),
    );
    for (let _0x14dfe6 of _0x24ba9c)
      for (let _0x2f3355 of _0x14dfe6["members"] || [])
        _0x2f3355["parentId"] &&
          Number["isInteger"](_0x2f3355["partIndex"]) &&
          this["members"]["set"](_0x2f3355["id"], {
            parentId: _0x2f3355["parentId"],
            partIndices: _0x2f3355["partIndices"] || [_0x2f3355["partIndex"]],
          });
    for (let _0x906524 of _0x5a6c3e["entities"])
      ["component", "panel", "face"]["includes"](_0x906524["type"]) &&
        this["add"](_0x906524, _0x5a6c3e);
  }
  ["add"](_0x34fd49, _0x350940) {
    let _0x31c1e4 = this["geometry"]["create"](_0x34fd49, _0x350940);
    (_0x31c1e4["traverse"]((_0x158477) => {
      if (_0x158477["isMesh"] && !_0x158477["isLineSegments2"]) {
        let _0x2304f2 = _0x158477["material"],
          _0x4a8bce = this["transparentTint"](
            _0x34fd49,
            _0x350940,
            _0x158477["userData"]["partIndex"] ?? 0x0,
            _0x158477["userData"]["surfaceId"],
          ),
          _0x20d621 = _0x4a8bce?.["opacity"] ?? 0x1,
          _0x5dad1d = new _0x1674da["MeshStandardMaterial"]({
            color:
              _0x4a8bce?.["color"] ||
              (_0x350940["definitions"][_0x34fd49["componentId"]]?.["kind"] === "profile"
                ? 0xc6cdd1
                : 0xd7d6d0),
            opacity: _0x20d621,
            transparent: _0x20d621 < 0x1,
            depthWrite: _0x20d621 >= 0x1,
            metalness: _0x4a8bce?.["metalness"] ?? 0.38,
            roughness: _0x4a8bce?.["roughness"] ?? 0.6,
            side: _0x1674da["DoubleSide"],
            polygonOffset: !0x0,
            polygonOffsetFactor: 0x1,
            polygonOffsetUnits: 0x1,
          });
        if (_0x2304f2["map"]) {
          let _0x3ec6f5 = _0x350940["definitions"][_0x34fd49["componentId"]],
            _0x4c8021 = _0x3ec6f5?.["resources"]
              ? {
                  ..._0x350940,
                  assets: { ..._0x3ec6f5["resources"]["assets"], ..._0x350940["assets"] },
                }
              : _0x350940;
          _0x2304f2["userData"]["reportSourceUrl"] =
            this["app"]["materials"]?.["assetUrl"](
              _0x2304f2["userData"]["textureHash"],
              _0x4c8021,
            ) || null;
        }
        ((_0x158477["userData"]["reportMaterial"] = _0x2304f2),
          this["reportMaterials"]["add"](_0x2304f2),
          (this["reportTexturesReady"] = !0x1),
          (_0x158477["material"] = _0x5dad1d),
          this["extraMaterials"]["add"](_0x5dad1d));
        let _0x3ed6b7 = new _0x1674da["LineSegments"](
          new _0x1674da["EdgesGeometry"](_0x158477["geometry"], 0x20),
          new _0x1674da["LineBasicMaterial"]({ color: 0x45515b }),
        );
        ((_0x3ed6b7["userData"]["manualEdge"] = !0x0),
          this["extraGeometry"]["add"](_0x3ed6b7["geometry"]),
          this["extraMaterials"]["add"](_0x3ed6b7["material"]),
          _0x158477["add"](_0x3ed6b7));
      } else
        (_0x158477["isLineSegments2"] || _0x158477["isLine"]) &&
          !_0x158477["userData"]["manualEdge"] &&
          (_0x158477["visible"] = !0x1);
    }),
      this["scene"]["add"](_0x31c1e4),
      this["objects"]["set"](_0x34fd49["id"], _0x31c1e4));
  }
  async ["prepare"]({ sheetStyle: _0x2855d7 = !0x1 } = {}) {
    if (this["prepared"])
      return (_0x2855d7 && (await this["prepareReportTextures"]()), this["plannedIssues"]);
    let _0x357ff0 = await this["app"]["machining"]?.["prepareState"]?.(this["state"]);
    if (this["disposed"]) throw Error("说明书视图已关闭");
    if (_0x357ff0)
      for (let _0x518654 of this["state"]["entities"]) {
        if (
          _0x518654["type"] !== "component" ||
          !this["app"]["machining"]["definitionFor"](_0x518654, this["state"])
        )
          continue;
        let _0x2d7e3b = this["objects"]["get"](_0x518654["id"]);
        _0x2d7e3b &&
          (_0x2d7e3b["traverse"]((_0x50c37f) => {
            (_0x50c37f["userData"]["manualEdge"] &&
              (_0x50c37f["geometry"]["dispose"](),
              this["extraGeometry"]["delete"](_0x50c37f["geometry"])),
              _0x50c37f["userData"]["reportMaterial"] &&
                (_0x50c37f["userData"]["reportMaterial"]["map"]?.["dispose"](),
                _0x50c37f["userData"]["reportMaterial"]["dispose"](),
                this["reportMaterials"]["delete"](_0x50c37f["userData"]["reportMaterial"])));
          }),
          this["geometry"]["disposeObject"](_0x2d7e3b),
          this["scene"]["remove"](_0x2d7e3b),
          this["add"](_0x518654, this["state"]));
      }
    let _0x1abf44 = await _0x3df3ac(
      this["state"],
      this["app"]["connectionRecipes"],
      this["app"]["catalog"] || { items: [] },
    );
    if (this["disposed"]) throw Error("说明书视图已关闭");
    this["plannedIssues"] = _0x1abf44["issues"];
    let _0x3977d4 = {
      ...this["state"],
      definitions: { ...this["state"]["definitions"], ..._0x1abf44["definitions"] },
    };
    for (let _0x168bf4 of _0x1abf44["instances"])
      (this["entities"]["set"](_0x168bf4["id"], _0x168bf4),
        this["plannedIds"]["add"](_0x168bf4["id"]),
        this["add"](_0x168bf4, _0x3977d4),
        this["connectionIds"]["has"](_0x168bf4["connectionId"]) ||
          this["connectionIds"]["set"](_0x168bf4["connectionId"], []),
        this["connectionIds"]["get"](_0x168bf4["connectionId"])["push"](_0x168bf4["id"]));
    return (
      (this["prepared"] = !0x0),
      _0x2855d7 && (await this["prepareReportTextures"]()),
      _0x1abf44["issues"]
    );
  }
  async ["prepareReportTextures"]() {
    if (this["reportTexturesReady"]) return;
    let _0xb2b6e4 = new Map();
    for (let _0x27b470 of this["reportMaterials"]) {
      if (!_0x27b470["map"]) continue;
      let _0x5636f0 = _0x27b470["userData"]["reportSourceUrl"];
      if (!_0x5636f0) throw Error("报告贴图来源不可用");
      (_0xb2b6e4["has"](_0x5636f0) || _0xb2b6e4["set"](_0x5636f0, []),
        _0xb2b6e4["get"](_0x5636f0)["push"](_0x27b470["map"]));
    }
    (await Promise["all"](
      [..._0xb2b6e4]["map"](async ([_0x4827fe, _0x3ec252]) => {
        let _0x5e506a = _0x3ec252["map"]((_0x4fab84) => _0x4fab84["image"])["find"](
          (_0x4122ab) => _0x4122ab?.["complete"] && _0x4122ab["naturalWidth"] > 0x0,
        );
        if (
          (_0x5e506a || ((_0x5e506a = new Image()), (_0x5e506a["src"] = _0x4827fe)),
          await _0x5e506a["decode"](),
          this["disposed"])
        )
          throw Error("说明书视图已关闭");
        for (let _0x54307c of _0x3ec252)
          ((_0x54307c["image"] = _0x5e506a), (_0x54307c["needsUpdate"] = !0x0));
      }),
    ),
      (this["reportTexturesReady"] = !0x0));
  }
  ["rotate"]() {
    this["yaw"] += Math["PI"] / 0x8;
  }
  ["pan"](_0x1e64ba, _0x1b9ffe) {
    Number["isFinite"](_0x1e64ba) &&
      Number["isFinite"](_0x1b9ffe) &&
      ((this["panX"] += _0x1e64ba), (this["panY"] += _0x1b9ffe));
  }
  ["zoom"](_0x45e1e2) {
    Number["isFinite"](_0x45e1e2) &&
      _0x45e1e2 > 0x0 &&
      (this["zoomScale"] = Math["max"](0.15, Math["min"](0xc, this["zoomScale"] * _0x45e1e2)));
  }
  ["resetView"]() {
    ((this["yaw"] = -0.75), (this["panX"] = 0x0), (this["panY"] = 0x0), (this["zoomScale"] = 0x1));
  }
  ["measure"](_0x1a3bdf) {
    let _0x3d85a8 = new _0x1674da["Box3"](),
      _0x25ca99 = [];
    this["scene"]["updateMatrixWorld"](!0x0);
    for (let _0x29c962 of new Set(_0x1a3bdf)) {
      let _0x1a993a = this["entities"]["get"](_0x29c962),
        _0xb442d3 = this["objects"]["get"](_0x29c962);
      if (
        !_0x1a993a ||
        !_0xb442d3 ||
        !["component", "panel", "face"]["includes"](_0x1a993a["type"])
      )
        continue;
      let _0x414abe = Mo(_0xb442d3);
      if (
        _0x414abe["isEmpty"]() ||
        (_0x3d85a8["union"](_0x414abe), !["panel", "face"]["includes"](_0x1a993a["type"]))
      )
        continue;
      let _0x466262 = new _0x1674da["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
        new _0x1674da["Quaternion"](...(_0x1a993a["quaternion"] || [0x0, 0x0, 0x0, 0x1])),
      );
      Math["abs"](_0x466262["z"]) < 0.999 ||
        _0x25ca99["push"]({
          lower: _0x414abe["min"]["z"],
          upper: _0x414abe["max"]["z"],
          bounds: _0x414abe,
          object: _0xb442d3,
          id: _0x29c962,
          partNumber: _0x1a993a["partNumber"] || null,
        });
    }
    if (_0x3d85a8["isEmpty"]()) return null;
    _0x25ca99["sort"]((_0x91f3c4, _0x5a60e9) => _0x91f3c4["lower"] - _0x5a60e9["lower"]);
    let _0xdb1816 = [];
    for (let _0xa1e1f7 of _0x25ca99) {
      let _0x286322 = _0xdb1816["at"](-0x1);
      _0x286322 &&
      Math["abs"](_0x286322["lower"] - _0xa1e1f7["lower"]) <= 0.5 &&
      Math["abs"](_0x286322["upper"] - _0xa1e1f7["upper"]) <= 0.5
        ? (_0x286322["ids"]["push"](_0xa1e1f7["id"]), _0x286322["parts"]["push"](_0xa1e1f7))
        : _0xdb1816["push"]({
            lower: _0xa1e1f7["lower"],
            upper: _0xa1e1f7["upper"],
            ids: [_0xa1e1f7["id"]],
            parts: [_0xa1e1f7],
          });
    }
    let _0x4f9d92 = (_0x5a72a7, _0x107669) => {
        let _0x21c67a = Math["max"](_0x5a72a7["min"]["x"], _0x107669["min"]["x"]),
          _0x5c40e5 = Math["min"](_0x5a72a7["max"]["x"], _0x107669["max"]["x"]),
          _0x456e5e = Math["max"](_0x5a72a7["min"]["y"], _0x107669["min"]["y"]),
          _0x2a4f5b = Math["min"](_0x5a72a7["max"]["y"], _0x107669["max"]["y"]);
        return _0x5c40e5 - _0x21c67a > 0.5 && _0x2a4f5b - _0x456e5e > 0.5
          ? { min: { x: _0x21c67a, y: _0x456e5e }, max: { x: _0x5c40e5, y: _0x2a4f5b } }
          : null;
      },
      _0x4a7617 = (_0x23140c, _0x55bc42, _0x4c9843) => {
        let { bounds: _0x10b3a7, object: _0x47a0e8 } = _0x23140c;
        if (
          _0x55bc42 < _0x10b3a7["min"]["x"] ||
          _0x55bc42 > _0x10b3a7["max"]["x"] ||
          _0x4c9843 < _0x10b3a7["min"]["y"] ||
          _0x4c9843 > _0x10b3a7["max"]["y"]
        )
          return !0x1;
        for (let _0x2dc0dd of [-0x1, 0x1]) {
          let _0x3cc9d7 = new _0x1674da["Vector3"](
            _0x55bc42,
            _0x4c9843,
            _0x2dc0dd < 0x0 ? _0x10b3a7["max"]["z"] + 0x1 : _0x10b3a7["min"]["z"] - 0x1,
          );
          if (
            new _0x1674da["Raycaster"](
              _0x3cc9d7,
              new _0x1674da["Vector3"](0x0, 0x0, _0x2dc0dd),
              0x0,
              _0x10b3a7["max"]["z"] - _0x10b3a7["min"]["z"] + 0x2,
            )
              ["intersectObject"](_0x47a0e8, !0x0)
              ["some"](
                (_0x1afecb) =>
                  _0x1afecb["object"]["isMesh"] && !_0x1afecb["object"]["isLineSegments2"],
              )
          )
            return !0x0;
        }
        return !0x1;
      },
      _0x58732d = [];
    for (let _0x530927 = 0x0; _0x530927 < _0xdb1816["length"]; _0x530927++)
      for (let _0x2a99d3 = _0x530927 + 0x1; _0x2a99d3 < _0xdb1816["length"]; _0x2a99d3++) {
        let _0x344a4a = _0xdb1816[_0x2a99d3]["lower"] - _0xdb1816[_0x530927]["upper"];
        if (_0x344a4a < 0x0) continue;
        let _0x3c9c13 = null;
        for (let _0x5e9773 of _0xdb1816[_0x530927]["parts"]) {
          if (_0x3c9c13) break;
          for (let _0x4ed879 of _0xdb1816[_0x2a99d3]["parts"]) {
            let _0x291ac0 = _0x4f9d92(_0x5e9773["bounds"], _0x4ed879["bounds"]);
            if (_0x291ac0)
              for (let _0x31671f of [0.5, 0.25, 0.75]) {
                if (_0x3c9c13) break;
                for (let _0x142dd0 of [0.5, 0.25, 0.75]) {
                  let _0x61c541 =
                      _0x291ac0["min"]["x"] +
                      (_0x291ac0["max"]["x"] - _0x291ac0["min"]["x"]) * _0x31671f,
                    _0x3f7320 =
                      _0x291ac0["min"]["y"] +
                      (_0x291ac0["max"]["y"] - _0x291ac0["min"]["y"]) * _0x142dd0;
                  if (
                    _0x4a7617(_0x5e9773, _0x61c541, _0x3f7320) &&
                    _0x4a7617(_0x4ed879, _0x61c541, _0x3f7320) &&
                    !_0xdb1816["slice"](_0x530927 + 0x1, _0x2a99d3)["some"]((_0x6faf6f) =>
                      _0x6faf6f["parts"]["some"]((_0x2678a9) =>
                        _0x4a7617(_0x2678a9, _0x61c541, _0x3f7320),
                      ),
                    )
                  ) {
                    _0x3c9c13 = { x: _0x61c541, y: _0x3f7320 };
                    break;
                  }
                }
              }
          }
        }
        _0x3c9c13 &&
          _0x58732d["push"]({
            from: _0x530927 + 0x1,
            to: _0x2a99d3 + 0x1,
            mm: _0x344a4a,
            x: _0x3c9c13["x"],
            y: _0x3c9c13["y"],
            lowerZ: _0xdb1816[_0x530927]["upper"],
            upperZ: _0xdb1816[_0x2a99d3]["lower"],
          });
      }
    return {
      overall: _0x3d85a8["getSize"](new _0x1674da["Vector3"]())["toArray"](),
      datumZ: _0x3d85a8["min"]["z"],
      layers: _0xdb1816,
      clearances: _0x58732d,
    };
  }
  ["transparentTint"](_0x4362d6, _0x3dd401, _0x115417 = 0x0, _0x10e976 = null) {
    let _0xc9b09c = this["app"]["materials"]?.["idFor"](_0x4362d6, _0x3dd401, _0x115417, _0x10e976),
      _0x22533c = _0xc9b09c && this["app"]["materials"]?.["get"](_0xc9b09c, _0x3dd401),
      _0x348dcb = _0x22533c?.["baseMaterialId"] || _0xc9b09c;
    return ["glass-clear", "acrylic-clear"]["includes"](_0x348dcb) ? _0x22533c : null;
  }
  ["anchor"](_0x18c340) {
    let _0x3dcf65 = this["entities"]["get"](_0x18c340["srcEntityId"]),
      _0x1002a0 = _0x18c340["srcAnchor"];
    if (!_0x3dcf65 || !_0x1002a0?.["localPoint"]) return null;
    let _0x47e6d6 = new _0x1674da["Vector3"](..._0x1002a0["localPoint"]);
    return (
      _0x1002a0["end"] && (_0x47e6d6["z"] += _0x3dcf65["length"] || 0x0),
      _0x47e6d6["applyQuaternion"](new _0x1674da["Quaternion"](..._0x3dcf65["quaternion"]))["add"](
        new _0x1674da["Vector3"](..._0x3dcf65["position"]),
      )
    );
  }
  ["render"](
    _0xf08c77,
    {
      width: _0x126d18 = 0x3e8,
      height: _0x2ca7ff = 0x208,
      detail: _0x43149f = !0x1,
      detailIds: _0x2f60c7 = [],
      connectionIds: _0x10f92a = [],
      explode: _0x3ae4 = !0x1,
      explodeScale: _0x4e7185 = 0.035,
      labels: _0x384bc6 = {},
      highlightIds: _0x202832 = _0xf08c77,
      showDimensions: _0x2760d2 = !0x1,
      selectedProfileId: _0x3f49da = null,
      cameraView: _0x4d466c = "iso",
      calloutIds: _0xa34d05 = [],
      dimensionSegments: _0x4e8a5f = [],
      sheetStyle: _0x149b2e = !0x1,
    } = {},
  ) {
    if (this["disposed"]) throw Error("说明书视图已关闭");
    (this["scene"]["background"]["set"](_0x149b2e ? 0xf8f7f4 : 0xffffff),
      (this["ambientLight"]["intensity"] = _0x149b2e ? 1.4 : 2.5),
      (this["keyLight"]["intensity"] = _0x149b2e ? 1.5 : 0x2));
    let _0x16c13c = new Set(_0xf08c77),
      _0x404d86 = new Set(_0x202832),
      _0x723987 = new Map();
    for (let _0x1b4370 of _0x10f92a)
      for (let _0x43438b of this["connectionIds"]["get"](_0x1b4370) || [])
        _0x16c13c["add"](_0x43438b);
    for (let _0x135f13 of _0x16c13c) {
      let _0x4767ab = this["members"]["get"](_0x135f13);
      if (_0x4767ab) {
        _0x723987["has"](_0x4767ab["parentId"]) ||
          _0x723987["set"](_0x4767ab["parentId"], new Set());
        for (let _0x39fdaa of _0x4767ab["partIndices"])
          _0x723987["get"](_0x4767ab["parentId"])["add"](_0x39fdaa);
      }
    }
    let _0x26964e = [],
      _0x4e8314 = [];
    for (let [_0x5847fd, _0x1958c4] of this["objects"]) {
      let _0x4f91f3 = _0x16c13c["has"](_0x5847fd) || _0x723987["has"](_0x5847fd);
      if (((_0x1958c4["visible"] = _0x4f91f3), !_0x4f91f3)) continue;
      let _0x35f806 = _0x16c13c["has"](_0x5847fd) ? null : _0x723987["get"](_0x5847fd),
        _0x3d857b = ["panel", "face"]["includes"](this["entities"]["get"](_0x5847fd)?.["type"]);
      if (
        (_0x1958c4["traverse"]((_0x1dee0b) => {
          if (
            !(!_0x1dee0b["isMesh"] || _0x1dee0b["isLineSegments2"]) &&
            ((_0x1dee0b["visible"] =
              !_0x35f806 || _0x35f806["has"](_0x1dee0b["userData"]["partIndex"])),
            _0x1dee0b["visible"])
          ) {
            _0x149b2e &&
              (_0x4e8314["push"]([_0x1dee0b, _0x1dee0b["material"]]),
              (_0x1dee0b["material"] =
                _0x1dee0b["userData"]["reportMaterial"] || _0x1dee0b["material"]));
            let _0x45d50c =
                _0x404d86["has"](_0x5847fd) ||
                [..._0x16c13c]["some"](
                  (_0x725c3c) =>
                    this["members"]["get"](_0x725c3c)?.["parentId"] === _0x5847fd &&
                    _0x404d86["has"](_0x725c3c),
                ),
              _0x4b3f10 = this["transparentTint"](
                this["entities"]["get"](_0x5847fd),
                this["state"],
                _0x1dee0b["userData"]["partIndex"] ?? 0x0,
                _0x1dee0b["userData"]["surfaceId"],
              ),
              _0x522db5 = _0x5847fd === _0x3f49da && this["profileIds"]["has"](_0x5847fd),
              _0x56fa7e = _0x3d857b
                ? _0x45d50c
                  ? 0xe7dccb
                  : 0xd8d1c2
                : _0x45d50c
                  ? 0xdde6eb
                  : 0xc6cdd1;
            _0x149b2e ||
              _0x1dee0b["material"]["color"]["set"](
                _0x522db5 ? 0xd83b34 : _0x4b3f10?.["color"] || _0x56fa7e,
              );
            for (let _0x199e81 of _0x1dee0b["children"])
              _0x199e81["userData"]["manualEdge"] &&
                (_0x199e81["material"]["color"]["set"](
                  _0x522db5 ? 0x9d201e : _0x149b2e ? 0x88918e : _0x45d50c ? 0x36424b : 0x59636c,
                ),
                (_0x199e81["material"]["transparent"] = _0x149b2e),
                (_0x199e81["material"]["opacity"] = _0x149b2e ? 0.6 : 0x1));
          }
        }),
        _0x35f806)
      ) {
        for (let _0xf95306 of _0x35f806)
          if (
            !st(_0x1958c4)["some"]((_0x1cd630) => _0x1cd630["userData"]["partIndex"] === _0xf95306)
          )
            throw Error(
              "清单子件\x20" + _0x5847fd + "\x20的实际网格部件\x20" + _0xf95306 + "\x20缺失",
            );
      }
      st(_0x1958c4)["length"] && _0x26964e["push"](_0x1958c4);
    }
    if (!_0x26964e["length"])
      return (
        this["renderer"]["setSize"](_0x126d18, _0x2ca7ff),
        this["renderer"]["render"](this["scene"], this["camera"]),
        this["renderer"]["domElement"]["toDataURL"]("image/png")
      );
    this["scene"]["updateMatrixWorld"](!0x0);
    let _0x423d9e = new _0x1674da["Box3"]();
    for (let _0x4fdddf of _0x26964e) _0x423d9e["union"](tt(_0x4fdddf));
    let _0xa6b18e = new Map();
    if (_0x3ae4 && _0x26964e["length"] > 0x1) {
      let _0x2b3c05 = _0x423d9e["getCenter"](new _0x1674da["Vector3"]()),
        _0x90003e = Math["max"](
          0x14,
          _0x423d9e["getSize"](new _0x1674da["Vector3"]())["length"]() * _0x4e7185,
        );
      for (let [_0x1fe352, _0x3e2d75] of _0x26964e["entries"]()) {
        _0xa6b18e["set"](_0x3e2d75, _0x3e2d75["position"]["clone"]());
        let _0x38bc86 = tt(_0x3e2d75)["getCenter"](new _0x1674da["Vector3"]())["sub"](_0x2b3c05);
        if (_0x149b2e) {
          let _0x2961ff = this["entities"]["get"](_0x3e2d75["userData"]["entityId"]),
            _0x2769e0 = this["state"]["definitions"][_0x2961ff?.["componentId"]],
            _0x2b023c = ["panel", "face"]["includes"](_0x2961ff?.["type"]),
            _0x22c87c = _0x2769e0?.["kind"] === "profile";
          (_0x2b023c
            ? (_0x38bc86["z"] += Math["sign"](_0x38bc86["z"] || 0x1) * _0x90003e * 0.8)
            : _0x22c87c ||
              ((_0x38bc86["x"] += Math["cos"](_0x1fe352 * 2.39996) * _0x90003e * 0.7),
              (_0x38bc86["y"] += Math["sin"](_0x1fe352 * 2.39996) * _0x90003e * 0.7)),
            _0x38bc86["lengthSq"]() < 1e-8 &&
              _0x38bc86["set"](
                Math["cos"](_0x1fe352 * 2.39996),
                Math["sin"](_0x1fe352 * 2.39996),
                0.25,
              ),
            _0x3e2d75["position"]["addScaledVector"](
              _0x38bc86["normalize"](),
              _0x90003e * (_0x2b023c ? 1.35 : _0x22c87c ? 0x1 : 1.65),
            ));
        } else
          (_0x38bc86["set"](
            Math["sign"](_0x38bc86["x"]),
            Math["sign"](_0x38bc86["y"]),
            Math["sign"](_0x38bc86["z"]),
          ),
            _0x38bc86["lengthSq"]() < 1e-8 && _0x38bc86["set"](0x1, 0x0, 0x0),
            _0x3e2d75["position"]["addScaledVector"](_0x38bc86["normalize"](), _0x90003e));
      }
      (this["scene"]["updateMatrixWorld"](!0x0), (_0x423d9e = new _0x1674da["Box3"]()));
      for (let _0x33e8d9 of _0x26964e) _0x423d9e["union"](tt(_0x33e8d9));
    }
    let _0x5251c9 = _0x126d18 / _0x2ca7ff,
      _0x321ad0 = [
        ..._0x2f60c7,
        ..._0x10f92a["flatMap"]((_0x5bf96d) => this["connectionIds"]["get"](_0x5bf96d) || []),
      ],
      _0x4b1a8f = _0x321ad0["map"](
        (_0x5d6f87) =>
          this["objects"]["get"](_0x5d6f87) ||
          this["objects"]["get"](this["members"]["get"](_0x5d6f87)?.["parentId"]),
      )["filter"]((_0x5d604b) => _0x5d604b?.["visible"]),
      _0x475343 = _0x10f92a["map"]((_0x22fb34) =>
        this["anchor"](
          (this["state"]["connections"] || [])["find"](
            (_0x5096d5) => _0x5096d5["id"] === _0x22fb34,
          ) || {},
        ),
      )["filter"](Boolean),
      _0x28e9e7 = _0x2f60c7["map"]((_0xa529d) => {
        let _0x1c3729 = this["members"]["get"](_0xa529d),
          _0x2dcc8e = this["objects"]["get"](_0x1c3729?.["parentId"]);
        return _0x2dcc8e?.["visible"]
          ? st(_0x2dcc8e)["find"]((_0xa74432) =>
              _0x1c3729["partIndices"]["includes"](_0xa74432["userData"]["partIndex"]),
            )
          : null;
      })["find"](Boolean),
      _0x3b3044 = _0x423d9e["getCenter"](new _0x1674da["Vector3"]()),
      _0x247a0c,
      _0x1e7429 = null;
    if (_0x43149f) {
      _0x1e7429 = _0x4b1a8f["find"](
        (_0x5d2557) =>
          this["plannedIds"]["has"](_0x5d2557["userData"]["entityId"]) ||
          this["entities"]["get"](_0x5d2557["userData"]["entityId"])?.["boardFastenerMount"],
      );
      let _0x18dbd3 = _0x1e7429 ? tt(_0x1e7429) : null;
      (_0x1e7429
        ? (_0x3b3044 = _0x18dbd3["getCenter"](new _0x1674da["Vector3"]()))
        : _0x475343["length"]
          ? (_0x3b3044 = _0x475343[0x0])
          : _0x28e9e7
            ? (_0x3b3044 = new _0x1674da["Box3"]()
                ["setFromObject"](_0x28e9e7)
                ["getCenter"](new _0x1674da["Vector3"]()))
            : _0x4b1a8f["length"] &&
              (_0x3b3044 = tt(_0x4b1a8f[0x0])["getCenter"](new _0x1674da["Vector3"]())),
        (_0x247a0c =
          _0x18dbd3 && !_0x18dbd3["isEmpty"]()
            ? Math["max"](
                0x23,
                Math["min"](
                  0x6e,
                  _0x18dbd3["getSize"](new _0x1674da["Vector3"]())["length"]() * 1.7,
                ),
              )
            : 0x78));
    }
    let _0x5d3d1a = Math["max"](
        _0x423d9e["getSize"](new _0x1674da["Vector3"]())["length"](),
        _0x247a0c || 0x32,
        0x32,
      ),
      _0x10a5ca = new _0x1674da["Vector3"](
        Math["cos"](this["yaw"]),
        Math["sin"](this["yaw"]),
        0.78,
      )["normalize"]();
    (_0x43149f && _0x1e7429
      ? (_0x10a5ca = this["plannedIds"]["has"](_0x1e7429["userData"]["entityId"])
          ? new _0x1674da["Vector3"](0x0, 0x0, -0x1)
              ["applyQuaternion"](_0x1e7429["quaternion"])
              ["add"](new _0x1674da["Vector3"](0.3, 0.2, 0.35))
              ["normalize"]()
          : new _0x1674da["Vector3"](0.8, -0.7, -0.9)["normalize"]())
      : _0x4d466c === "front"
        ? _0x10a5ca["set"](0x0, -0x1, 0x0)
        : _0x4d466c === "left"
          ? _0x10a5ca["set"](-0x1, 0x0, 0x0)
          : _0x4d466c === "top" && _0x10a5ca["set"](0x0, 0x0, 0x1),
      this["camera"]["up"]["set"](0x0, 0x0, 0x1),
      _0x4d466c === "top" && !_0x43149f && this["camera"]["up"]["set"](0x0, 0x1, 0x0),
      this["camera"]["position"]["copy"](_0x3b3044)["addScaledVector"](_0x10a5ca, _0x5d3d1a * 0x2),
      this["camera"]["lookAt"](_0x3b3044),
      this["camera"]["updateMatrixWorld"](!0x0));
    let _0x1d1b71 = new _0x1674da["Vector3"]()["setFromMatrixColumn"](
        this["camera"]["matrixWorld"],
        0x0,
      ),
      _0x5bfd38 = new _0x1674da["Vector3"]()["setFromMatrixColumn"](
        this["camera"]["matrixWorld"],
        0x1,
      );
    if (_0x43149f) {
      if (_0x28e9e7 && !_0x1e7429 && !_0x475343["length"]) {
        let _0x2adfd6 = Qa([_0x28e9e7], _0x1d1b71, _0x5bfd38, _0x3b3044);
        _0x247a0c =
          Math["max"](
            _0x2adfd6["maxY"] - _0x2adfd6["minY"],
            (_0x2adfd6["maxX"] - _0x2adfd6["minX"]) / _0x5251c9,
            0x1e,
          ) * 1.2;
      }
    } else {
      let _0x2652b4 = Qa(_0x26964e, _0x1d1b71, _0x5bfd38, _0x3b3044);
      (_0x3b3044["addScaledVector"](_0x1d1b71, (_0x2652b4["minX"] + _0x2652b4["maxX"]) / 0x2)[
        "addScaledVector"
      ](_0x5bfd38, (_0x2652b4["minY"] + _0x2652b4["maxY"]) / 0x2),
        (_0x247a0c =
          Math["max"](
            _0x2652b4["maxY"] - _0x2652b4["minY"],
            (_0x2652b4["maxX"] - _0x2652b4["minX"]) / _0x5251c9,
            0x14,
          ) * 1.2));
    }
    (_0x43149f ||
      ((_0x247a0c /= this["zoomScale"]),
      _0x3b3044["addScaledVector"](_0x1d1b71, (-this["panX"] * _0x247a0c * _0x5251c9) / _0x126d18)[
        "addScaledVector"
      ](_0x5bfd38, (this["panY"] * _0x247a0c) / _0x2ca7ff)),
      this["camera"]["position"]["copy"](_0x3b3044)["addScaledVector"](_0x10a5ca, _0x5d3d1a * 0x2),
      this["camera"]["lookAt"](_0x3b3044),
      (this["camera"]["left"] = (-_0x247a0c * _0x5251c9) / 0x2),
      (this["camera"]["right"] = (_0x247a0c * _0x5251c9) / 0x2),
      (this["camera"]["top"] = _0x247a0c / 0x2),
      (this["camera"]["bottom"] = -_0x247a0c / 0x2),
      (this["camera"]["near"] = 0.1),
      (this["camera"]["far"] = Math["max"](_0x5d3d1a * 0x6, 0x3e8)),
      this["camera"]["updateProjectionMatrix"](),
      this["renderer"]["setSize"](_0x126d18, _0x2ca7ff));
    let _0x45c095 = [],
      _0x59b3d3 = [],
      _0x3cfcec = this["objects"]["get"](
        this["members"]["get"](
          _0x2f60c7["find"]((_0x7e7bf4) => this["members"]["has"](_0x7e7bf4)),
        )?.["parentId"],
      ),
      _0x2c86d5 = _0x1e7429 || _0x3cfcec || null,
      _0x5f15c3 = [..._0x404d86]["some"]((_0x11df76) => this["members"]["has"](_0x11df76));
    for (let _0xfc98a3 of _0x26964e)
      ((_0x43149f && _0x2c86d5 && _0xfc98a3 !== _0x2c86d5) ||
        (!_0x43149f &&
          _0x5f15c3 &&
          ["panel", "face"]["includes"](
            this["entities"]["get"](_0xfc98a3["userData"]["entityId"])?.["type"],
          ))) &&
        _0xfc98a3["traverse"]((_0x486d4c) => {
          if (!(!_0x486d4c["isMesh"] || _0x486d4c["isLineSegments2"])) {
            for (let _0xb637a1 of [
              _0x486d4c["material"],
              ..._0x486d4c["children"]
                ["filter"]((_0x224b57) => _0x224b57["userData"]["manualEdge"])
                ["map"]((_0x5ec70a) => _0x5ec70a["material"]),
            ])
              (_0x45c095["push"]([
                _0xb637a1,
                _0xb637a1["transparent"],
                _0xb637a1["opacity"],
                _0xb637a1["depthWrite"],
                _0xb637a1["visible"],
              ]),
                (_0xb637a1["transparent"] = !0x0),
                (_0xb637a1["opacity"] = _0xb637a1 === _0x486d4c["material"] ? 0.16 : 0x0),
                (_0xb637a1["depthWrite"] = !0x1),
                (_0xb637a1["visible"] = _0xb637a1 === _0x486d4c["material"]),
                (_0xb637a1["needsUpdate"] = !0x0));
          }
        });
    (_0x43149f &&
      _0x1e7429 &&
      _0x1e7429["traverse"]((_0x2b2d3c) => {
        if (!(!_0x2b2d3c["isMesh"] || _0x2b2d3c["isLineSegments2"])) {
          (_0x59b3d3["push"]([_0x2b2d3c["material"], _0x2b2d3c["material"]["color"]["clone"]()]),
            _0x2b2d3c["material"]["color"]["set"](0x365f91));
          for (let _0xb8ef0f of _0x2b2d3c["children"])
            _0xb8ef0f["userData"]["manualEdge"] &&
              (_0x59b3d3["push"]([
                _0xb8ef0f["material"],
                _0xb8ef0f["material"]["color"]["clone"](),
              ]),
              _0xb8ef0f["material"]["color"]["set"](0x173a66));
        }
      }),
      this["renderer"]["render"](this["scene"], this["camera"]));
    for (let [_0x1d0ce1, _0x526c20] of _0x59b3d3) _0x1d0ce1["color"]["copy"](_0x526c20);
    for (let [_0x2be1b3, _0x46c145, _0xcfb6f1, _0x130267, _0x227373] of _0x45c095)
      ((_0x2be1b3["transparent"] = _0x46c145),
        (_0x2be1b3["opacity"] = _0xcfb6f1),
        (_0x2be1b3["depthWrite"] = _0x130267),
        (_0x2be1b3["visible"] = _0x227373),
        (_0x2be1b3["needsUpdate"] = !0x0));
    for (let [_0x4e6eac, _0x4f27b2] of _0x4e8314) _0x4e6eac["material"] = _0x4f27b2;
    let _0x31a4d8 = document["createElement"]("canvas");
    ((_0x31a4d8["width"] = _0x126d18), (_0x31a4d8["height"] = _0x2ca7ff));
    let _0x1c4b4c = _0x31a4d8["getContext"]("2d");
    (_0x1c4b4c["drawImage"](this["renderer"]["domElement"], 0x0, 0x0),
      (_0x1c4b4c["font"] = "14px\x20\x22Microsoft\x20YaHei\x22,sans-serif"));
    let _0x1a5237 = [];
    for (let [_0x3556ac, _0x326154] of Object["entries"](_0x384bc6)) {
      let _0x346839 =
        this["objects"]["get"](_0x3556ac) ||
        this["objects"]["get"](this["members"]["get"](_0x3556ac)?.["parentId"]);
      if (!_0x346839?.["visible"] || !_0x16c13c["has"](_0x3556ac)) continue;
      let _0x28662f = this["members"]["get"](_0x3556ac),
        _0x19ed56 = _0x28662f ? Ja(_0x346839, _0x28662f) : tt(_0x346839);
      if (_0x19ed56["isEmpty"]()) continue;
      let _0x3f1f25 = _0x19ed56["getCenter"](new _0x1674da["Vector3"]())["project"](this["camera"]),
        _0x5ce5ab = ((_0x3f1f25["x"] + 0x1) * _0x126d18) / 0x2,
        _0x3f0ff9 = ((0x1 - _0x3f1f25["y"]) * _0x2ca7ff) / 0x2;
      if (_0x5ce5ab < 0x0 || _0x5ce5ab > _0x126d18 || _0x3f0ff9 < 0x0 || _0x3f0ff9 > _0x2ca7ff)
        continue;
      let _0x5ba8f9 = String(_0x326154),
        _0x17c887 = Math["max"](0x1e, _0x1c4b4c["measureText"](_0x5ba8f9)["width"] + 0xc),
        _0x579c5a = Math["max"](
          _0x17c887 / 0x2 + 0x4,
          Math["min"](
            _0x126d18 - _0x17c887 / 0x2 - 0x4,
            _0x5ce5ab + (_0x1a5237["length"] % 0x2 ? 0x3a : -0x3a),
          ),
        ),
        _0x1351b2 = Math["max"](0x12, Math["min"](_0x2ca7ff - 0x12, _0x3f0ff9 - 0x20));
      for (
        let _0x19f626 = 0x0;
        _0x19f626 < 0xa &&
        _0x1a5237["some"](
          (_0x1e8f8f) =>
            Math["abs"](_0x1e8f8f["x"] - _0x579c5a) < (_0x1e8f8f["w"] + _0x17c887) / 0x2 + 0x5 &&
            Math["abs"](_0x1e8f8f["y"] - _0x1351b2) < 0x1b,
        );
        _0x19f626++
      )
        _0x1351b2 = Math["max"](
          0x12,
          Math["min"](
            _0x2ca7ff - 0x12,
            _0x1351b2 + (_0x19f626 % 0x2 ? 0x1 : -0x1) * (_0x19f626 + 0x1) * 0x19,
          ),
        );
      (_0x1a5237["push"]({ x: _0x579c5a, y: _0x1351b2, w: _0x17c887 }),
        (_0x1c4b4c["strokeStyle"] = "#67737c"),
        (_0x1c4b4c["fillStyle"] = "#26313a"),
        _0x1c4b4c["beginPath"](),
        _0x1c4b4c["moveTo"](_0x5ce5ab, _0x3f0ff9),
        _0x1c4b4c["lineTo"](_0x579c5a, _0x1351b2),
        _0x1c4b4c["stroke"](),
        (_0x1c4b4c["fillStyle"] = "white"),
        _0x1c4b4c["fillRect"](_0x579c5a - _0x17c887 / 0x2, _0x1351b2 - 0xc, _0x17c887, 0x18),
        _0x1c4b4c["strokeRect"](_0x579c5a - _0x17c887 / 0x2, _0x1351b2 - 0xc, _0x17c887, 0x18),
        (_0x1c4b4c["fillStyle"] = "#26313a"),
        (_0x1c4b4c["textAlign"] = "center"),
        (_0x1c4b4c["textBaseline"] = "middle"),
        _0x1c4b4c["fillText"](_0x5ba8f9, _0x579c5a, _0x1351b2));
    }
    if (_0x149b2e && _0x2760d2 && !_0x43149f && !_0x3ae4) {
      let _0x2f42ae = (_0x5e8985, _0x25fd43, _0x206c28) =>
          new _0x1674da["Vector3"](_0x5e8985, _0x25fd43, _0x206c28),
        _0x5223ed = (_0x229f0b) => {
          let _0x152e1e = _0x229f0b["clone"]()["project"](this["camera"]);
          return [
            ((_0x152e1e["x"] + 0x1) * _0x126d18) / 0x2,
            ((0x1 - _0x152e1e["y"]) * _0x2ca7ff) / 0x2,
          ];
        },
        _0x5ebbbc = [
          {
            label: "外宽",
            a: _0x2f42ae(_0x423d9e["min"]["x"], _0x423d9e["min"]["y"], _0x423d9e["min"]["z"]),
            b: _0x2f42ae(_0x423d9e["max"]["x"], _0x423d9e["min"]["y"], _0x423d9e["min"]["z"]),
            value: _0x423d9e["max"]["x"] - _0x423d9e["min"]["x"],
          },
          {
            label: "外深",
            a: _0x2f42ae(_0x423d9e["max"]["x"], _0x423d9e["min"]["y"], _0x423d9e["min"]["z"]),
            b: _0x2f42ae(_0x423d9e["max"]["x"], _0x423d9e["max"]["y"], _0x423d9e["min"]["z"]),
            value: _0x423d9e["max"]["y"] - _0x423d9e["min"]["y"],
          },
          {
            label: "外高",
            a: _0x2f42ae(_0x423d9e["max"]["x"], _0x423d9e["max"]["y"], _0x423d9e["min"]["z"]),
            b: _0x2f42ae(_0x423d9e["max"]["x"], _0x423d9e["max"]["y"], _0x423d9e["max"]["z"]),
            value: _0x423d9e["max"]["z"] - _0x423d9e["min"]["z"],
          },
        ]["map"]((_0x2aa882) => ({ ..._0x2aa882, overall: !0x0 })),
        _0x48aedb = Array["from"]({ length: 0x8 }, (_0x3576e6, _0xe54c9b) =>
          _0x5223ed(
            _0x2f42ae(
              _0xe54c9b & 0x1 ? _0x423d9e["max"]["x"] : _0x423d9e["min"]["x"],
              _0xe54c9b & 0x2 ? _0x423d9e["max"]["y"] : _0x423d9e["min"]["y"],
              _0xe54c9b & 0x4 ? _0x423d9e["max"]["z"] : _0x423d9e["min"]["z"],
            ),
          ),
        ),
        _0x267f38 = {
          minX: Math["min"](..._0x48aedb["map"]((_0x133cb4) => _0x133cb4[0x0])),
          maxX: Math["max"](..._0x48aedb["map"]((_0x35e21d) => _0x35e21d[0x0])),
        };
      ko(_0x1c4b4c, [..._0x5ebbbc, ..._0x4e8a5f], {
        width: _0x126d18,
        height: _0x2ca7ff,
        project: _0x5223ed,
        modelBounds: _0x267f38,
      });
    }
    if (_0x2760d2 && !_0x43149f && !_0x3ae4 && !_0x149b2e) {
      let _0x54dc50 = (_0x2d9648, _0x5a8ff9, _0x223b76) => {
          let _0x4553e1 = new _0x1674da["Vector3"](_0x2d9648, _0x5a8ff9, _0x223b76)["project"](
            this["camera"],
          );
          return [
            ((_0x4553e1["x"] + 0x1) * _0x126d18) / 0x2,
            ((0x1 - _0x4553e1["y"]) * _0x2ca7ff) / 0x2,
          ];
        },
        _0x5d4738 = (_0x38ad8b) => Number(_0x38ad8b["toFixed"](0x1)),
        _0x4034f9 = [
          [
            [_0x423d9e["min"]["x"], _0x423d9e["min"]["y"], _0x423d9e["min"]["z"]],
            [_0x423d9e["max"]["x"], _0x423d9e["min"]["y"], _0x423d9e["min"]["z"]],
            "外宽\x20" + _0x5d4738(_0x423d9e["max"]["x"] - _0x423d9e["min"]["x"]) + "\x20mm",
          ],
          [
            [_0x423d9e["max"]["x"], _0x423d9e["min"]["y"], _0x423d9e["min"]["z"]],
            [_0x423d9e["max"]["x"], _0x423d9e["max"]["y"], _0x423d9e["min"]["z"]],
            "外深\x20" + _0x5d4738(_0x423d9e["max"]["y"] - _0x423d9e["min"]["y"]) + "\x20mm",
          ],
          [
            [_0x423d9e["max"]["x"], _0x423d9e["max"]["y"], _0x423d9e["min"]["z"]],
            [_0x423d9e["max"]["x"], _0x423d9e["max"]["y"], _0x423d9e["max"]["z"]],
            "外高\x20" + _0x5d4738(_0x423d9e["max"]["z"] - _0x423d9e["min"]["z"]) + "\x20mm",
          ],
        ];
      _0x1c4b4c["font"] = "13px\x20\x22Microsoft\x20YaHei\x22,sans-serif";
      for (let [_0x69203d, _0x5d1e70, _0x29d076] of _0x4034f9) {
        let _0x5d4d01 = _0x54dc50(..._0x69203d),
          _0x59dead = _0x54dc50(..._0x5d1e70),
          _0x23e63f = _0x59dead[0x0] - _0x5d4d01[0x0],
          _0x33881b = _0x59dead[0x1] - _0x5d4d01[0x1],
          _0x534a1c = Math["hypot"](_0x23e63f, _0x33881b);
        if (_0x534a1c < 0x1c) continue;
        let _0x508f75 = 0xf,
          _0x3d4683 = -_0x33881b / _0x534a1c,
          _0x52b093 = _0x23e63f / _0x534a1c,
          _0x34f46b = _0x5d4d01[0x0] + _0x3d4683 * _0x508f75,
          _0x29f683 = _0x5d4d01[0x1] + _0x52b093 * _0x508f75,
          _0xf5896a = _0x59dead[0x0] + _0x3d4683 * _0x508f75,
          _0xc205da = _0x59dead[0x1] + _0x52b093 * _0x508f75;
        ((_0x1c4b4c["strokeStyle"] = "#59636d"),
          (_0x1c4b4c["fillStyle"] = "#26313a"),
          (_0x1c4b4c["lineWidth"] = 0x1),
          _0x1c4b4c["beginPath"](),
          _0x1c4b4c["moveTo"](_0x5d4d01[0x0], _0x5d4d01[0x1]),
          _0x1c4b4c["lineTo"](_0x34f46b + _0x3d4683 * 0x7, _0x29f683 + _0x52b093 * 0x7),
          _0x1c4b4c["moveTo"](_0x59dead[0x0], _0x59dead[0x1]),
          _0x1c4b4c["lineTo"](_0xf5896a + _0x3d4683 * 0x7, _0xc205da + _0x52b093 * 0x7),
          _0x1c4b4c["moveTo"](_0x34f46b, _0x29f683),
          _0x1c4b4c["lineTo"](_0xf5896a, _0xc205da),
          _0x1c4b4c["stroke"]());
        let _0x4d5ded = (_0x34f46b + _0xf5896a) / 0x2,
          _0x2f2d6b = (_0x29f683 + _0xc205da) / 0x2,
          _0x346484 = _0x1c4b4c["measureText"](_0x29d076)["width"] + 0x8;
        ((_0x1c4b4c["fillStyle"] = "#fff"),
          _0x1c4b4c["fillRect"](_0x4d5ded - _0x346484 / 0x2, _0x2f2d6b - 0xa, _0x346484, 0x14),
          (_0x1c4b4c["fillStyle"] = "#26313a"),
          (_0x1c4b4c["textAlign"] = "center"),
          (_0x1c4b4c["textBaseline"] = "middle"),
          _0x1c4b4c["fillText"](_0x29d076, _0x4d5ded, _0x2f2d6b));
      }
      for (let _0x348cea of _0x149b2e || _0x4e8a5f["length"]
        ? []
        : (this["measure"](_0xf08c77)?.["clearances"] || [])["slice"](0x0, 0x5)) {
        let _0x28b5d5 = _0x54dc50(_0x348cea["x"], _0x348cea["y"], _0x348cea["lowerZ"]),
          _0x360046 = _0x54dc50(_0x348cea["x"], _0x348cea["y"], _0x348cea["upperZ"]),
          _0x3ab8d1 = _0x360046[0x0] - _0x28b5d5[0x0],
          _0x3584b0 = _0x360046[0x1] - _0x28b5d5[0x1],
          _0x44c5eb = Math["hypot"](_0x3ab8d1, _0x3584b0);
        if (_0x44c5eb < 0x12) continue;
        let _0x37a820 = -_0x3584b0 / _0x44c5eb,
          _0x3d9d8d = _0x3ab8d1 / _0x44c5eb,
          _0x3db875 = 0xd,
          _0x2b42e1 = _0x28b5d5[0x0] + _0x37a820 * _0x3db875,
          _0x22e438 = _0x28b5d5[0x1] + _0x3d9d8d * _0x3db875,
          _0x17cc35 = _0x360046[0x0] + _0x37a820 * _0x3db875,
          _0x4008f6 = _0x360046[0x1] + _0x3d9d8d * _0x3db875,
          _0x5373e8 =
            "净空\x20" +
            _0x348cea["from"] +
            "→" +
            _0x348cea["to"] +
            "\x20\x20" +
            _0x5d4738(_0x348cea["mm"]) +
            "\x20mm";
        ((_0x1c4b4c["strokeStyle"] = "#65717c"),
          _0x1c4b4c["beginPath"](),
          _0x1c4b4c["moveTo"](_0x28b5d5[0x0], _0x28b5d5[0x1]),
          _0x1c4b4c["lineTo"](_0x2b42e1, _0x22e438),
          _0x1c4b4c["moveTo"](_0x360046[0x0], _0x360046[0x1]),
          _0x1c4b4c["lineTo"](_0x17cc35, _0x4008f6),
          _0x1c4b4c["moveTo"](_0x2b42e1, _0x22e438),
          _0x1c4b4c["lineTo"](_0x17cc35, _0x4008f6),
          _0x1c4b4c["stroke"]());
        let _0x10333b = (_0x2b42e1 + _0x17cc35) / 0x2,
          _0x11314b = (_0x22e438 + _0x4008f6) / 0x2,
          _0x20d9eb = _0x1c4b4c["measureText"](_0x5373e8)["width"] + 0x8;
        ((_0x1c4b4c["fillStyle"] = "#fff"),
          _0x1c4b4c["fillRect"](_0x10333b - _0x20d9eb / 0x2, _0x11314b - 0xa, _0x20d9eb, 0x14),
          (_0x1c4b4c["fillStyle"] = "#26313a"),
          (_0x1c4b4c["textAlign"] = "center"),
          (_0x1c4b4c["textBaseline"] = "middle"),
          _0x1c4b4c["fillText"](_0x5373e8, _0x10333b, _0x11314b));
      }
    }
    if (
      ((this["lastCallouts"] = _0xa34d05["map"]((_0x27e9bf) => {
        let _0x53d23e = this["members"]["get"](_0x27e9bf),
          _0x287287 = this["objects"]["get"](_0x53d23e?.["parentId"] || _0x27e9bf);
        if (!_0x287287?.["visible"]) return null;
        let _0x10a5fb = _0x53d23e ? Ja(_0x287287, _0x53d23e) : tt(_0x287287);
        if (_0x10a5fb["isEmpty"]()) return null;
        let _0xfb6c67 = _0x10a5fb["getCenter"](new _0x1674da["Vector3"]())["project"](
          this["camera"],
        );
        return { id: _0x27e9bf, x: (_0xfb6c67["x"] + 0x1) / 0x2, y: (0x1 - _0xfb6c67["y"]) / 0x2 };
      })["filter"](Boolean)),
      _0x4e8a5f["length"] && !_0x149b2e)
    ) {
      let _0x6fe490 = (_0x20b046) => {
        let _0x34c3dd = _0x20b046["clone"]()["project"](this["camera"]);
        return [
          ((_0x34c3dd["x"] + 0x1) * _0x126d18) / 0x2,
          ((0x1 - _0x34c3dd["y"]) * _0x2ca7ff) / 0x2,
        ];
      };
      ((_0x1c4b4c["font"] = _0x149b2e
        ? "600\x2017px\x20\x22Microsoft\x20YaHei\x22,sans-serif"
        : "13px\x20\x22Microsoft\x20YaHei\x22,sans-serif"),
        (_0x1c4b4c["textBaseline"] = "middle"));
      for (let [_0x5b42c9, _0x33ddcb] of _0x4e8a5f["entries"]()) {
        let _0x33f5d3 = _0x6fe490(_0x33ddcb["a"]),
          _0x3051d2 = _0x33ddcb["b"] ? _0x6fe490(_0x33ddcb["b"]) : _0x33f5d3;
        if (
          !_0x33f5d3["every"](Number["isFinite"]) ||
          !_0x3051d2["every"](Number["isFinite"]) ||
          _0x33f5d3[0x0] < 0x0 ||
          _0x33f5d3[0x0] > _0x126d18 ||
          _0x33f5d3[0x1] < 0x0 ||
          _0x33f5d3[0x1] > _0x2ca7ff ||
          !Number["isFinite"](_0x33ddcb["value"])
        )
          continue;
        let _0x3d221c = Number(_0x33ddcb["value"]["toFixed"](0x1)),
          _0x981794 = _0x149b2e
            ? _0x33ddcb["label"] ||
              (_0x33ddcb["kind"] === "level"
                ? "距底\x20" + _0x3d221c + "\x20mm"
                : _0x3d221c + "\x20mm")
            : _0x33ddcb["kind"] === "level"
              ? "Z\x20" + _0x3d221c + "\x20mm"
              : "净空\x20" + _0x3d221c + "\x20mm";
        if (_0x149b2e && _0x33ddcb["kind"] === "net-segment" && _0x33ddcb["b"]) {
          let _0x22b9d8 = Math["hypot"](
            _0x3051d2[0x0] - _0x33f5d3[0x0],
            _0x3051d2[0x1] - _0x33f5d3[0x1],
          );
          if (_0x22b9d8 < 0x14) continue;
          let _0x265aa0 = _0x33ddcb["offset"]?.["isVector3"]
              ? _0x6fe490(_0x33ddcb["a"]["clone"]()["add"](_0x33ddcb["offset"]))["map"](
                  (_0x3af26c, _0x23a419) => _0x3af26c - _0x33f5d3[_0x23a419],
                )
              : [
                  (0x1c * (_0x3051d2[0x1] - _0x33f5d3[0x1])) / _0x22b9d8,
                  (-0x1c * (_0x3051d2[0x0] - _0x33f5d3[0x0])) / _0x22b9d8,
                ],
            _0x39aa5a = [_0x33f5d3[0x0] + _0x265aa0[0x0], _0x33f5d3[0x1] + _0x265aa0[0x1]],
            _0x479cc6 = [_0x3051d2[0x0] + _0x265aa0[0x0], _0x3051d2[0x1] + _0x265aa0[0x1]];
          if (!_0x265aa0["every"](Number["isFinite"])) continue;
          ((_0x1c4b4c["strokeStyle"] = "#28679d"),
            (_0x1c4b4c["lineWidth"] = 1.5),
            _0x1c4b4c["setLineDash"]([]),
            _0x1c4b4c["beginPath"](),
            _0x1c4b4c["moveTo"](_0x33f5d3[0x0], _0x33f5d3[0x1]),
            _0x1c4b4c["lineTo"](_0x39aa5a[0x0], _0x39aa5a[0x1]),
            _0x1c4b4c["moveTo"](_0x3051d2[0x0], _0x3051d2[0x1]),
            _0x1c4b4c["lineTo"](_0x479cc6[0x0], _0x479cc6[0x1]),
            _0x1c4b4c["stroke"](),
            _0x1c4b4c["setLineDash"]([0x7, 0x5]),
            _0x1c4b4c["beginPath"](),
            _0x1c4b4c["moveTo"](_0x39aa5a[0x0], _0x39aa5a[0x1]),
            _0x1c4b4c["lineTo"](_0x479cc6[0x0], _0x479cc6[0x1]),
            _0x1c4b4c["stroke"](),
            _0x1c4b4c["setLineDash"]([]));
          let _0x30a968 = (_0x479cc6[0x0] - _0x39aa5a[0x0]) / _0x22b9d8,
            _0x5b540c = (_0x479cc6[0x1] - _0x39aa5a[0x1]) / _0x22b9d8;
          for (let [_0xbf462d, _0x482099] of [
            [_0x39aa5a, 0x1],
            [_0x479cc6, -0x1],
          ])
            (_0x1c4b4c["beginPath"](),
              _0x1c4b4c["moveTo"](_0xbf462d[0x0], _0xbf462d[0x1]),
              _0x1c4b4c["lineTo"](
                _0xbf462d[0x0] + _0x482099 * _0x30a968 * 0xb - _0x5b540c * 0x4,
                _0xbf462d[0x1] + _0x482099 * _0x5b540c * 0xb + _0x30a968 * 0x4,
              ),
              _0x1c4b4c["lineTo"](
                _0xbf462d[0x0] + _0x482099 * _0x30a968 * 0xb + _0x5b540c * 0x4,
                _0xbf462d[0x1] + _0x482099 * _0x5b540c * 0xb - _0x30a968 * 0x4,
              ),
              _0x1c4b4c["closePath"](),
              (_0x1c4b4c["fillStyle"] = "#28679d"),
              _0x1c4b4c["fill"]());
          let _0x62ae76 = (_0x39aa5a[0x0] + _0x479cc6[0x0]) / 0x2,
            _0x5c7a52 = (_0x39aa5a[0x1] + _0x479cc6[0x1]) / 0x2,
            _0x1ca780 =
              Math["abs"](_0x479cc6[0x1] - _0x39aa5a[0x1]) >
              Math["abs"](_0x479cc6[0x0] - _0x39aa5a[0x0]) * 1.5;
          (_0x1c4b4c["save"](),
            _0x1c4b4c["translate"](_0x62ae76, _0x5c7a52),
            _0x1ca780 && _0x1c4b4c["rotate"](-Math["PI"] / 0x2),
            (_0x1c4b4c["textAlign"] = "center"),
            (_0x1c4b4c["lineWidth"] = 0x5),
            (_0x1c4b4c["strokeStyle"] = "#f8f7f4"),
            _0x1c4b4c["strokeText"](_0x981794, 0x0, -0xc),
            (_0x1c4b4c["fillStyle"] = "#1e5f96"),
            _0x1c4b4c["fillText"](_0x981794, 0x0, -0xc),
            _0x1c4b4c["restore"]());
          continue;
        }
        let _0x5cfbdb = Math["max"](
            0x4e,
            Math["min"](_0x126d18 - 0x4e, _0x33f5d3[0x0] + (_0x5b42c9 % 0x2 ? 0x1a : -0x1a)),
          ),
          _0x195c5e = (_0x33f5d3[0x1] + _0x3051d2[0x1]) / 0x2,
          _0x5e975e = "#1e5f96";
        ((_0x1c4b4c["strokeStyle"] = _0x5e975e),
          (_0x1c4b4c["lineWidth"] = 1.4),
          _0x1c4b4c["setLineDash"](_0x33ddcb["kind"] === "level" ? [] : [0x6, 0x4]),
          _0x1c4b4c["beginPath"](),
          _0x1c4b4c["moveTo"](_0x33f5d3[0x0], _0x33f5d3[0x1]),
          _0x1c4b4c["lineTo"](_0x5cfbdb, _0x33f5d3[0x1]),
          _0x33ddcb["b"] &&
            (_0x1c4b4c["moveTo"](_0x3051d2[0x0], _0x3051d2[0x1]),
            _0x1c4b4c["lineTo"](_0x5cfbdb, _0x3051d2[0x1]),
            _0x1c4b4c["moveTo"](_0x5cfbdb, _0x33f5d3[0x1]),
            _0x1c4b4c["lineTo"](_0x5cfbdb, _0x3051d2[0x1])),
          _0x1c4b4c["stroke"](),
          _0x1c4b4c["setLineDash"]([]));
        let _0x38d9e6 = Math["max"](0xc, Math["min"](_0x2ca7ff - 0xc, _0x195c5e)),
          _0x26ea06 = Math["max"](
            0x6,
            Math["min"](
              _0x126d18 - _0x1c4b4c["measureText"](_0x981794)["width"] - 0x6,
              _0x5cfbdb + 0x7,
            ),
          );
        ((_0x1c4b4c["textAlign"] = "left"),
          (_0x1c4b4c["lineWidth"] = 0x5),
          (_0x1c4b4c["strokeStyle"] = _0x149b2e ? "#f8f7f4" : "#fff"),
          _0x1c4b4c["strokeText"](_0x981794, _0x26ea06, _0x38d9e6),
          (_0x1c4b4c["fillStyle"] = _0x5e975e),
          _0x1c4b4c["fillText"](_0x981794, _0x26ea06, _0x38d9e6));
      }
    }
    let _0x1c9982 = _0x31a4d8["toDataURL"]("image/png");
    for (let [_0x3c4262, _0x3722ef] of _0xa6b18e) _0x3c4262["position"]["copy"](_0x3722ef);
    return _0x1c9982;
  }
  ["dispose"]() {
    if (!this["disposed"]) {
      this["disposed"] = !0x0;
      for (let _0x1ef795 of this["objects"]["values"]())
        this["geometry"]["disposeObject"](_0x1ef795);
      for (let _0x1f454c of this["reportMaterials"])
        (_0x1f454c["map"]?.["dispose"](), _0x1f454c["dispose"]());
      this["reportMaterials"]["clear"]();
      for (let _0x2af25a of this["geometry"]["cache"]["values"]())
        for (let _0x40995d of _0x2af25a)
          (_0x40995d["geometry"]["dispose"](),
            _0x40995d["edges"]["dispose"](),
            _0x40995d["topology"]?.["dispose"]?.());
      for (let _0x44e0db of this["extraGeometry"]) _0x44e0db["dispose"]();
      for (let _0x3db4d2 of this["extraMaterials"]) _0x3db4d2["dispose"]();
      (this["extraMaterials"]["clear"](),
        this["renderer"]["dispose"](),
        this["renderer"]["forceContextLoss"](),
        this["scene"]["clear"]());
    }
  }
};
import * as _0x5a5e59 from "three";
function vo(_0x57ddc3, _0x3c235e, _0x10eb97) {
  let _0x22a13a = new Map(
      _0x57ddc3["entities"]["map"]((_0x54ff0c) => [_0x54ff0c["id"], _0x54ff0c]),
    ),
    _0x28f3d9 = new Map(
      _0x3c235e["virtualMembers"]["map"]((_0x3fb25d) => [_0x3fb25d["id"], _0x3fb25d["parentId"]]),
    ),
    _0x31d82e = new Map(
      (_0x57ddc3["connections"] || [])["map"]((_0x5a8944) => [_0x5a8944["id"], _0x5a8944]),
    ),
    _0x524889 = _0x3c235e["stale"] ? null : _0x57ddc3["assemblyManual"]?.["overrides"],
    _0x3bd0df = new Map(
      _0x3c235e["bom"]["rows"]["map"]((_0x2fd953) => [
        _0x2fd953["position"],
        _0x2fd953["sourceKey"],
      ]),
    ),
    _0xde1f0c = new Map(
      _0x10eb97["rows"]["flatMap"]((_0x3fed8c) =>
        (_0x3fed8c["sourceRows"] || [_0x3fed8c])["map"]((_0x1906bf) => [
          _0x1906bf["sourceKey"],
          _0x3fed8c["position"],
        ]),
      ),
    ),
    _0x22371a = [];
  for (let _0x1b3401 of _0x3c235e["steps"]) {
    let _0xc43c6f = _0x524889?.[_0x1b3401["id"]],
      _0x3d77fc = _0x1b3401["id"]["startsWith"]("entity:") ? _0x1b3401["id"]["slice"](0x7) : null,
      _0x18bf9d = _0x22a13a["get"](_0x28f3d9["get"](_0x3d77fc) || _0x3d77fc),
      _0x5c3546 = _0x57ddc3["definitions"][_0x18bf9d?.["componentId"]],
      _0x391a02 = _0x31d82e["get"](_0x1b3401["connectionIds"][0x0]),
      _0x56e72c = "components",
      _0x5abd2 = "安装其余构件";
    _0xc43c6f?.["title"] !== void 0x0 || _0xc43c6f?.["note"] !== void 0x0
      ? ((_0x56e72c = _0x1b3401["id"]), (_0x5abd2 = _0x1b3401["title"]))
      : _0x1b3401["id"] === "unassigned"
        ? ((_0x56e72c = _0x1b3401["id"]), (_0x5abd2 = "核对未归入步骤的物料"))
        : _0x5c3546?.["drawerSpec"]
          ? ((_0x56e72c = _0x18bf9d["id"]), (_0x5abd2 = "组装并安装抽屉"))
          : _0x18bf9d?.["type"] === "panel" ||
              _0x18bf9d?.["type"] === "face" ||
              _0x5c3546?.["kind"] === "board"
            ? ((_0x56e72c = "boards"), (_0x5abd2 = "安装层板与板件"))
            : _0x391a02?.["kind"] === "end-cap"
              ? ((_0x56e72c = "end-cap"), (_0x5abd2 = "安装端盖"))
              : _0x391a02
                ? ((_0x56e72c = "frame"), (_0x5abd2 = "组装型材框架"))
                : _0x5c3546?.["kind"] === "profile" &&
                  ((_0x56e72c = "profiles"), (_0x5abd2 = "放置其余型材"));
    let _0x177d4c = _0x22371a["at"](-0x1);
    _0x177d4c?.["phase"] !== _0x56e72c &&
      ((_0x177d4c = {
        phase: _0x56e72c,
        title: _0x5abd2["slice"](0x0, 0xf0),
        note: _0xc43c6f?.["note"]?.["slice"](0x0, 0x7d0) || "",
        items: new Map(),
      }),
      _0x22371a["push"](_0x177d4c));
    for (let _0x191d8b of _0x1b3401["allocations"]) {
      let _0x421b16 = _0xde1f0c["get"](_0x3bd0df["get"](_0x191d8b["position"]));
      if (!Number["isInteger"](_0x421b16)) continue;
      let _0x376507 = _0x421b16 + ":" + _0x191d8b["unit"],
        _0x152ff1 = _0x177d4c["items"]["get"](_0x376507);
      _0x177d4c["items"]["set"](_0x376507, {
        position: _0x421b16,
        unit: _0x191d8b["unit"],
        quantity: (_0x152ff1?.["quantity"] || 0x0) + _0x191d8b["quantity"],
      });
    }
  }
  return _0x22371a["map"](({ title: _0x1831d4, note: _0x2001a4, items: _0x196e7f }) => ({
    title: _0x1831d4,
    note: _0x2001a4,
    items: [..._0x196e7f["values"]()]["sort"](
      (_0x26021d, _0x1ce0cc) => _0x26021d["position"] - _0x1ce0cc["position"],
    ),
  }));
}
async function Vt(
  _0x3f376d,
  { doc: _0x56b336, assets: _0x1c685f, state: _0x2f94cf = _0x3f376d["document"]["read"]() } = {},
) {
  let _0x120be = _0x3f376d["viewport"]["app"],
    _0x1172a9 = Tt(_0x2f94cf, { recipes: _0x120be["connectionRecipes"] }),
    _0x985b0a =
      _0x56b336 ||
      _0x264b1e(
        _0x1172a9["bom"],
        _0x3a9330(_0x1172a9["bom"], _0x2f94cf["bomPurchase"])["purchase"],
      ),
    _0x2643e2 = new lt(_0x2f94cf, _0x120be, _0x1172a9["bom"]);
  try {
    await _0x2643e2["prepare"]({ sheetStyle: !0x0 });
    let _0x140c08 = _0x2f94cf["entities"]
      ["filter"](
        (_0x1a1a30) =>
          ["component", "panel", "face"]["includes"](_0x1a1a30["type"]) && !_0x1a1a30["hidden"],
      )
      ["map"]((_0x1a806b) => _0x1a806b["id"]);
    if (!_0x140c08["length"]) throw Error("当前工程没有可展示的实体");
    let _0x2cc279 = _0x985b0a["rows"]
        ["filter"]((_0x14963f) => Number["isInteger"](_0x14963f["position"]))
        ["map"]((_0x4a69fd) => ({
          position: _0x4a69fd["position"],
          section: _0x4a69fd["section"],
          ids: [
            ...(_0x4a69fd["members"] || [])["map"]((_0x2dc706) => _0x2dc706["id"]),
            ...(_0x4a69fd["records"] || [])["flatMap"](
              (_0x132bed) => _0x2643e2["connectionIds"]["get"](_0x132bed["id"]) || [],
            ),
          ],
        })),
      _0x17aa6a = (_0x2f94cf["connections"] || [])["map"]((_0x2f2f96) => _0x2f2f96["id"]),
      _0x13fd44 = [...new Set(_0x2cc279["flatMap"]((_0xdf661c) => _0xdf661c["ids"]))],
      _0x43f4b8 = (_0x531d6d, _0xe3f0ab, _0x103e60) => {
        let _0x3387e3 = _0x2643e2["render"](_0x140c08, {
            sheetStyle: !0x0,
            cameraView: _0xe3f0ab,
            highlightIds: [],
            connectionIds: _0x17aa6a,
            ..._0x103e60,
          }),
          _0x402d2b = new Map(
            _0x2643e2["lastCallouts"]
              ["filter"](
                (_0x18e0c0) =>
                  _0x18e0c0["x"] >= 0x0 &&
                  _0x18e0c0["x"] <= 0x1 &&
                  _0x18e0c0["y"] >= 0x0 &&
                  _0x18e0c0["y"] <= 0x1,
              )
              ["map"]((_0x5aa3ef) => [_0x5aa3ef["id"], _0x5aa3ef]),
          ),
          _0xc6e941 = _0x2cc279["flatMap"](
            ({ position: _0x1d9ea5, ids: _0x39f699, section: _0x5dcd4e }) => {
              if (_0x531d6d === "assembly" && _0x5dcd4e === "accessories") return [];
              let _0x58ae9b = _0x39f699["map"]((_0x162d0b) => _0x402d2b["get"](_0x162d0b))["find"](
                Boolean,
              );
              return _0x58ae9b
                ? [{ position: _0x1d9ea5, x: _0x58ae9b["x"], y: _0x58ae9b["y"] }]
                : [];
            },
          );
        return { kind: _0x531d6d, view: _0xe3f0ab, image: _0x3387e3, callouts: _0xc6e941 };
      },
      _0x436b89 = _0x2f94cf["entities"]
        ["filter"](
          (_0x286dc2) =>
            !_0x286dc2["hidden"] &&
            _0x2f94cf["definitions"][_0x286dc2["componentId"]]?.["kind"] === "profile" &&
            Number["isFinite"](_0x286dc2["length"]),
        )
        ["map"]((_0x427fea) => ({
          entity: _0x427fea,
          frame: _0x4d2076(_0x427fea, _0x2f94cf["definitions"][_0x427fea["componentId"]]),
        }))
        ["filter"]((_0x23cd55) => Math["abs"](_0x23cd55["frame"]["axis"]["z"]) > 0.999),
      _0x4a1158 = _0x2643e2["measure"](_0x140c08),
      _0x4f134c = _0x4a1158?.["layers"] || [],
      _0x26b5ca = (_0x219344) => {
        if (!["front", "left"]["includes"](_0x219344) || !_0x436b89["length"]) return [];
        let _0x350e4a = _0x219344 === "front" ? "y" : "x",
          _0x146b3c = Math["min"](
            ..._0x436b89["map"]((_0x69423f) => _0x69423f["frame"]["start"][_0x350e4a]),
          ),
          _0x43e2a5 = _0x436b89["filter"](
            (_0x1abfbe) => Math["abs"](_0x1abfbe["frame"]["start"][_0x350e4a] - _0x146b3c) < 0.5,
          ),
          _0x432bc2 = _0x43e2a5["flatMap"](({ entity: _0x272a44 }) =>
            _0x500e2e(_0x2f94cf, { selectedIds: [_0x272a44["id"]], limit: 0x1 / 0x0 })["filter"](
              (_0x2f9cd1) => _0x2f9cd1["kind"] === "net-segment" && _0x2f9cd1["value"] > 0xa,
            ),
          ),
          _0x59577d = {
            ..._0x2f94cf,
            entities: _0x2f94cf["entities"]["filter"](
              (_0x460869) =>
                !_0x460869["hidden"] &&
                _0x2f94cf["definitions"][_0x460869["componentId"]]?.["kind"] === "profile",
            ),
          },
          _0x363539 = _0x4a1158?.["datumZ"] || 0x0,
          _0x39b82d =
            _0x219344 === "front"
              ? [0x0, _0x146b3c - 0x2710, _0x363539]
              : [_0x146b3c - 0x2710, 0x0, _0x363539],
          _0x506b45 = _0x3f0d8d(_0x59577d, { cameraPosition: _0x39b82d })["flatMap"]((_0x2bd555) =>
            _0x2bd555["dimensions"]
              ["filter"](
                (_0x35be87) => _0x35be87["kind"] === "net-u" || _0x35be87["kind"] === "net-v",
              )
              ["map"]((_0x275323) => {
                let _0x3c3d22 = new _0x5a5e59["Vector3"](..._0x275323["endpoints"][0x0]["point"]),
                  _0x2a5646 = new _0x5a5e59["Vector3"](..._0x275323["endpoints"][0x1]["point"]);
                return {
                  kind: "net-segment",
                  a: _0x3c3d22,
                  b: _0x2a5646,
                  value: _0x3c3d22["distanceTo"](_0x2a5646),
                  offset: new _0x5a5e59["Vector3"](..._0x275323["offset"]),
                };
              }),
          ),
          _0x533886 = _0x219344 === "front" ? "x" : "y",
          _0x348458 = new Set(),
          _0x2386e8 = _0x432bc2["filter"]((_0x2d9a52) => {
            if (
              _0x506b45["some"](
                (_0x33b133) =>
                  Math["abs"](_0x33b133["a"]["z"] - _0x33b133["b"]["z"]) > 0xa &&
                  Math["abs"](
                    Math["min"](_0x33b133["a"]["z"], _0x33b133["b"]["z"]) -
                      Math["min"](_0x2d9a52["a"]["z"], _0x2d9a52["b"]["z"]),
                  ) < 0x1 &&
                  Math["abs"](
                    Math["max"](_0x33b133["a"]["z"], _0x33b133["b"]["z"]) -
                      Math["max"](_0x2d9a52["a"]["z"], _0x2d9a52["b"]["z"]),
                  ) < 0x1,
              )
            )
              return !0x1;
            let _0x46b7a3 = [
              Math["min"](_0x2d9a52["a"]["z"], _0x2d9a52["b"]["z"]),
              Math["max"](_0x2d9a52["a"]["z"], _0x2d9a52["b"]["z"]),
            ]
              ["map"](Math["round"])
              ["join"](":");
            return _0x348458["has"](_0x46b7a3)
              ? !0x1
              : (_0x348458["add"](_0x46b7a3),
                Math["abs"](_0x2d9a52["a"][_0x533886] - _0x2d9a52["b"][_0x533886]) < 0x1);
          });
        return _0x506b45["length"] || _0x2386e8["length"]
          ? [..._0x506b45, ..._0x2386e8]
          : _0x4f134c["map"]((_0x3438e1) => ({
              kind: "level",
              value: _0x3438e1["upper"] - _0x363539,
              a: new _0x5a5e59["Vector3"](
                (_0x3438e1["parts"][0x0]["bounds"]["min"]["x"] +
                  _0x3438e1["parts"][0x0]["bounds"]["max"]["x"]) /
                  0x2,
                (_0x3438e1["parts"][0x0]["bounds"]["min"]["y"] +
                  _0x3438e1["parts"][0x0]["bounds"]["max"]["y"]) /
                  0x2,
                _0x3438e1["upper"],
              ),
            }));
      },
      _0x2536d7 = await eo(_0x1c685f?.["images"]),
      _0x1f93d3 = (_0x3f74aa) =>
        Object["fromEntries"](
          _0x985b0a["rows"]
            ["filter"](
              (_0x270669) =>
                _0x270669["section"] === _0x3f74aa &&
                /^data:image\/png;base64,/["test"](_0x2536d7[_0x270669["position"]]),
            )
            ["map"]((_0x5ef0f7) => [_0x5ef0f7["position"], _0x2536d7[_0x5ef0f7["position"]]]),
        ),
      _0x4a59cb = {
        boardImages: _0x1f93d3("boards"),
        profileImages: _0x1f93d3("profiles"),
        steps: vo(_0x2f94cf, _0x1172a9, _0x985b0a),
        guide: _0x4cdb67(_0x2f94cf, _0x985b0a),
        pages: [
          _0x43f4b8("exploded", "iso", {
            width: 0x5a0,
            height: 0x3a2,
            explode: !0x0,
            explodeScale: 0.12,
            calloutIds: _0x13fd44,
          }),
          _0x43f4b8("assembly", "iso", {
            width: 0x5a0,
            height: 0x35c,
            showDimensions: !0x0,
            calloutIds: _0x13fd44,
          }),
          ...["front", "left", "top"]["map"]((_0x6a6a10) =>
            _0x43f4b8("assembly", _0x6a6a10, {
              width: 0x500,
              height: 0x320,
              showDimensions: !0x0,
              dimensionSegments: _0x26b5ca(_0x6a6a10),
            }),
          ),
        ],
      };
    return { bom: _0x985b0a, appendix: _0x4a59cb };
  } finally {
    _0x2643e2["dispose"]();
  }
}
async function eo(_0x206ad3 = {}) {
  let _0x13f29d = await Promise["all"](
    Object["entries"](_0x206ad3)["map"](async ([_0x55099c, _0x48804a]) => {
      if (/^data:image\/(?:png|jpe?g|webp);base64,/i["test"](_0x48804a))
        return [_0x55099c, _0x48804a];
      try {
        let _0x4d8c2e = new URL(_0x48804a, location["href"]);
        if (
          _0x4d8c2e["origin"] !== location["origin"] ||
          !_0x4d8c2e["pathname"]["startsWith"]("/assets/")
        )
          return null;
        let _0x500ddb = await fetch(_0x4d8c2e, { redirect: "error" }),
          _0xc2177c = await _0x500ddb["blob"]();
        return !_0x500ddb["ok"] || !/^image\/(?:png|jpeg|webp)$/["test"](_0xc2177c["type"])
          ? null
          : [
              _0x55099c,
              await new Promise((_0x11b45, _0x5ce4d5) => {
                let _0x35777e = new FileReader();
                ((_0x35777e["onload"] = () => _0x11b45(_0x35777e["result"])),
                  (_0x35777e["onerror"] = _0x5ce4d5),
                  _0x35777e["readAsDataURL"](_0xc2177c));
              }),
            ];
      } catch {
        return null;
      }
    }),
  );
  return Object["fromEntries"](_0x13f29d["filter"](Boolean));
}
async function ct(_0x4d910e, _0xfff2a4 = {}) {
  let _0x5a756 = _0xfff2a4["state"] || _0x4d910e["document"]["read"]();
  if (!(await _0x3140bd(_0x5a756))) return _0x3deb5b(_0x4d910e, "安装示例");
  let _0x501757 = window["desktop"],
    _0x29b633 = _0x501757?.["openAssemblyExample"]
      ? null
      : window["open"]("about:blank", "_blank", "popup"),
    _0x4997e0 = !0x1,
    _0x1c9ad6 = _0x4d910e["on"]("project-context", () => {
      ((_0x4997e0 = !0x0), _0x29b633?.["close"]());
    });
  try {
    if (!_0x501757?.["openAssemblyExample"] && !_0x29b633) throw Error("请允许打开安装示例窗口");
    _0x29b633 &&
      ((_0x29b633["opener"] = null),
      (_0x29b633["document"]["title"] = "安装示例与物料清单"),
      (_0x29b633["document"]["body"]["textContent"] = "正在生成当前工程视图…"));
    let { bom: _0x9035c1, appendix: _0x51ded2 } = await Vt(_0x4d910e, {
        ..._0xfff2a4,
        state: _0x5a756,
      }),
      _0x21463a = _0xfff2a4["assets"] || _0xfff2a4["assetsFor"]?.(_0x9035c1, _0x5a756),
      _0xecf2f7 = await eo(_0x21463a?.["images"]);
    if (_0x4997e0 || _0x29b633?.["closed"]) return null;
    let _0x42acd6 = _0x1bab54(_0x9035c1, { appendix: _0x51ded2, images: _0xecf2f7 });
    return (
      _0x501757?.["openAssemblyExample"]
        ? await _0x501757["openAssemblyExample"](_0x42acd6, {
            projectId: _0x5a756["licenseProjectId"],
            snapshot: _0x5a756,
          })
        : (_0x29b633["document"]["open"](),
          _0x29b633["document"]["write"](_0x42acd6),
          _0x29b633["document"]["close"]()),
      { appendix: _0x51ded2 }
    );
  } catch (_0xaaf250) {
    return (_0x29b633?.["close"](), _0x4d910e["ui"]["message"](_0xaaf250["message"], !0x0), null);
  } finally {
    _0x1c9ad6();
  }
}
var $o = "/assets/hardware-originals/threaded-rod-reference.jpg",
  to = "/assets/hardware-originals/button-head-screw-reference.jpg",
  So = "/assets/hardware-originals/shaft-rod-reference.jpg",
  Eo = "/assets/hardware-originals/shaft-support-shf-reference.jpg",
  Io = "/assets/hardware-originals/shaft-support-sk-reference.jpg",
  jo = "/assets/hardware-originals/shaft-cross-clamp-dfv-reference.jpg",
  ao = "/assets/hardware-originals/slot-angle-eu-reference.jpg",
  To = "/assets/hardware-originals/corner-bracket-eu-reference.jpg",
  Zt = "/assets/hardware-originals/t-nut-eu-reference.jpg",
  No = "/assets/hardware-originals/self-tapping-screw-m4.jpg",
  oo = {
    0x7e4: "/assets/hardware-originals/flat-plate-l-2020.jpg",
    0xbd6: "/assets/hardware-originals/flat-plate-l-3030.jpg",
    0xfc8: "/assets/hardware-originals/flat-plate-l-4040.jpg",
  },
  Nt = {
    t_bar_001: "/assets/hardware-originals/handle-001-reference.jpg",
    knob_101: "/assets/hardware-originals/handle-101-reference.jpg",
    plate_u_224: "/assets/hardware-originals/handle-224-reference.jpg",
  };
function ht(_0x55db9d, _0x49e51f, _0x1e7c3c, _0x5c568b = {}, _0xf386f = {}) {
  let _0x2545c5 =
    /(?:screw|nut)$/["test"](_0x55db9d["kind"] || "") ||
    (_0x55db9d["kind"] === "planned" && /螺丝|螺钉|螺母/["test"](_0x55db9d["name"] || ""));
  if (_0x55db9d["kind"] === "drawer-handle") {
    let _0xa1f656 = String(_0x55db9d["code"] || "");
    return {
      src: _0xa1f656["includes"]("HANDLE-101")
        ? Nt["knob_101"]
        : _0xa1f656["includes"]("HANDLE-224")
          ? Nt["plate_u_224"]
          : Nt["t_bar_001"],
      note: "拉手款式外观参考图；颜色、孔距与数量以本行清单为准",
      original: !0x0,
    };
  }
  if (_0x55db9d["kind"] === "shaft-guard-rod")
    return { src: So, note: "光轴外观参考图；直径和下料长度以本行清单为准", original: !0x0 };
  if (_0x55db9d["kind"] === "shaft-guard-support")
    return {
      src: String(_0x55db9d["code"])["startsWith"]("SK") ? Io : Eo,
      note: "光轴支撑座外观参考图；型号和孔径以本行清单为准",
      original: !0x0,
    };
  if (_0x55db9d["kind"] === "shaft-guard-cross-clamp")
    return {
      src: jo,
      note: "光轴十字固定夹实物参考图；孔径、外方与孔距以本行规格为准",
      original: !0x0,
    };
  if (
    _0x55db9d["kind"] === "spring-clip-kit" ||
    (_0x55db9d["kind"] === "planned" && /^弹性扣件(?:\s|$)/["test"](_0x55db9d["name"] || ""))
  ) {
    let _0x1e4b46 =
        (_0x55db9d["name"] || "") +
        "\x20" +
        (_0x55db9d["code"] || "") +
        "\x20" +
        (_0x55db9d["accessorySpec"] || ""),
      _0x2fcc94 = _0x1e4b46["match"](/OB(20|30|40)/i)?.[0x1],
      _0x2248a9 =
        _0x55db9d["accessorySeries"] ||
        _0x1e4b46["match"](/(2020|3030|4040)/)?.[0x1] ||
        (_0x2fcc94 ? _0x2fcc94["repeat"](0x2) : "3030");
    return {
      src: "/assets/hardware-originals/spring-clip-kit-" + _0x2248a9 + ".jpg",
      note: "欧标" + _0x2248a9 + "弹性扣件套装示意图（含扣件与配套螺丝）",
      original: !0x0,
    };
  }
  if (_0x55db9d["kind"] === "local-floor-product") {
    let _0x53f4c3 = _0x4d445b[_0x55db9d["code"]],
      _0x37ec48 = _0x53f4c3?.["sourceImage"];
    return _0x53f4c3?.["type"] === "foot"
      ? { src: _0x138b6a, note: "脚杯外观参考图；直径、螺纹和数量以本行清单为准", original: !0x0 }
      : _0x37ec48
        ? {
            src: "/assets/local-floor-products/" + _0x37ec48 + ".jpg",
            note: "用户提供的单只商品原图；每放置\x201\x20只按\x201\x20件计数",
            original: !0x0,
          }
        : null;
  }
  if (
    /HANDLE-6834|6834.*拉手/i["test"](
      (_0x55db9d["code"] || "") + "\x20" + (_0x55db9d["name"] || ""),
    )
  )
    return {
      src: "/assets/hardware-originals/handle-6834-reference.jpg",
      note: "6834\x20弯管拉手实物参考图",
      original: !0x0,
    };
  if (_0x55db9d["kind"] === "aluminum-hinge-kit")
    return {
      src: "/assets/hardware-originals/aluminum-hinge-eu.jpg",
      note: "欧标外装铝合页实物白底参考图",
      original: !0x0,
    };
  if (
    _0x55db9d["kind"] === "wood-hinge-self-tapping-screw" ||
    /自攻螺丝|自攻钉/i["test"](
      (_0x55db9d["name"] || "") +
        "\x20" +
        (_0x55db9d["code"] || "") +
        "\x20" +
        (_0x55db9d["accessorySpec"] || ""),
    )
  )
    return {
      src: No,
      note: "304不锈钢圆头内六角自攻螺丝白底参考图；规格与长度以本行清单为准",
      original: !0x0,
    };
  if (/^(?:无头)?全牙(?:螺杆|紧定螺丝)(?:\s|$)/["test"](_0x55db9d["name"] || ""))
    return { src: $o, note: "全牙螺杆外观参考图；直径和长度以本行清单为准", original: !0x0 };
  if (
    /半圆头|(?:ISO|WN)[\s-]*7380/i["test"](
      (_0x55db9d["name"] || "") + "\x20" + (_0x55db9d["code"] || ""),
    )
  )
    return { src: to, note: "半圆头内六角螺丝外观参考图；规格以本行清单为准", original: !0x0 };
  if (["drawer-slide", "drawer-slide-pair"]["includes"](_0x55db9d["kind"]))
    return {
      src: "/assets/hardware-originals/side-mount-slide-reference.jpg",
      note: "用户提供的三节侧装滑轨外观照片；实际型号、长度及孔位以本行清单和模型为准",
      original: !0x0,
    };
  if (["drawer-rail-screw", "rail-screw"]["includes"](_0x55db9d["kind"]))
    return {
      src: "/assets/hardware-illustrations/drawer-rail-screw-style-m8x12-reference.png",
      note: "用户原图为\x20M8×12\x20沉头款式；本行\x20M4\x20规格以清单为准",
      original: !0x0,
    };
  if (
    _0x55db9d["kind"] === "end-cap-screw" ||
    /倒边内六角|USER-BEVELED-HEX/i["test"](
      (_0x55db9d["code"] || "") + "\x20" + (_0x55db9d["name"] || ""),
    )
  )
    return {
      src: "/assets/hardware-illustrations/drawer-rail-screw-style-m8x12-reference.png",
      note: "端盖倒边/沉头内六角螺丝外观参考图；规格以本行清单为准",
      original: !0x0,
    };
  if (
    ["door-screw", "shaft-guard-screw"]["includes"](_0x55db9d["kind"]) ||
    (["planned", "component"]["includes"](_0x55db9d["kind"]) &&
      /DIN[\s-]*912|杯头|内六角螺丝/i["test"](
        (_0x55db9d["code"] || "") + "\x20" + (_0x55db9d["name"] || ""),
      ))
  )
    return {
      src: "/assets/hardware-illustrations/din912-style-m6x12-reference.png",
      note: "用户原图为\x20M6×12\x20杯头款式；本行规格以清单为准",
      original: !0x0,
    };
  if (_0x55db9d["kind"] === "shaft-guard-nut")
    return {
      src: Zt,
      note: "欧标\x20T\x20型螺母实物参考图；系列与螺纹以本行清单为准",
      original: !0x0,
    };
  if (["drawer-threeway-kit", "cube-connector-kit"]["includes"](_0x55db9d["kind"])) {
    if (_0x55db9d["code"] === "USER-CUBE-2020")
      return {
        src: "/assets/hardware-illustrations/drawer-cube-2020.png",
        note: "用户提供的白底商品渲染图，非实物拍摄；型号和数量以本行清单为准",
        original: !0x0,
      };
    let _0x285592 = String(_0x55db9d["code"] || "")["match"](/(?:3030|4040)$/)?.[0x0];
    if (_0x285592)
      return {
        src: "/assets/cad-illustrations/cube-" + _0x285592 + ".png",
        note: "欧标" + _0x285592 + "三通连接件外观参考图；型号和数量以本行清单为准",
      };
  }
  if (["drawer-shelf-support-kit", "shelf-support-kit"]["includes"](_0x55db9d["kind"])) {
    let _0x461ee8 = String(_0x55db9d["code"] || "")["match"](/(?:2020|3030|4040)$/)?.[0x0];
    if (_0x461ee8)
      return {
        src: "/assets/hardware-illustrations/drawer-shelf-support-" + _0x461ee8 + ".png",
        note: "用户提供的层板托外观图；商家局部标注不作为本工程加工尺寸",
        original: !0x0,
      };
  }
  if (_0x55db9d["kind"] === "slider-kit") {
    let _0x36ca08 = String(_0x55db9d["code"] || "")["match"](/(?:2020|3030|4040)$/)?.[0x0];
    if (_0x36ca08)
      return {
        src: "/assets/hardware-illustrations/slider-kit-" + _0x36ca08 + ".png",
        note: "用户提供的滑块连接件套装外观图；规格和数量以本行清单为准",
        original: !0x0,
      };
  }
  if (["drawer-rail-t-nut", "rail-t-nut", "acrylic-overlay-nut"]["includes"](_0x55db9d["kind"]))
    return {
      src: Zt,
      note: "欧标\x20T\x20型螺母实物参考图；系列与螺纹以本行清单为准",
      original: !0x0,
    };
  if (
    _0x55db9d["kind"] === "angle-bracket-kit" ||
    /^angle-bracket:/i["test"](_0x55db9d["photoKey"] || "") ||
    /^ANGLE-BRACKET-/i["test"](_0x55db9d["code"] || "")
  ) {
    let _0x302306 =
      String(_0x55db9d["photoKey"] || "")["replace"](/^angle-bracket:/i, "") ||
      String(_0x55db9d["code"] || "")["replace"](/^ANGLE-BRACKET-/i, "");
    if (_0x302306)
      return {
        src: "/assets/angle-brackets/" + _0x302306 + ".jpg",
        note:
          "欧标\x20" + _0x302306 + "\x20角度角码套装实物参考图（含角件、内六角螺丝、螺母与垫片）",
        original: !0x0,
      };
  }
  if (
    _0x55db9d["kind"] === "corner-bracket-kit" ||
    /^CORNER-(?:2028B|3030A|4040A)$/i["test"](_0x55db9d["code"] || "") ||
    /角码/["test"](_0x55db9d["name"] || "")
  ) {
    let _0x160e14 = String(_0x55db9d["code"] || "")["replace"](/^CORNER-/i, "");
    if (
      ["2028B", "3030A", "4040A"]["includes"](_0x160e14) ||
      /角码/["test"](_0x55db9d["name"] || "")
    ) {
      let _0x4c5537 =
        _0x160e14 === "4040A" ||
        /40/["test"]((_0x55db9d["code"] || "") + "\x20" + (_0x55db9d["name"] || ""))
          ? "40通用"
          : _0x160e14 === "2028B" ||
              /20/["test"]((_0x55db9d["code"] || "") + "\x20" + (_0x55db9d["name"] || ""))
            ? "20通用"
            : "30通用";
      return {
        src: To,
        note:
          "欧标铝型材角码（" +
          _0x4c5537 +
          "）外观参考图；规格与配套螺丝/T型螺母/垫片以本行清单为准",
        original: !0x0,
      };
    }
  }
  let _0x9bf9f2 = String(_0x55db9d["code"] || "")["match"](
    /^USER-CAP-(PLASTIC|ALUMINUM|ACRYLIC)-(2020|2040|3030|3060|4040|4080|4545|5050|6060|8080)(?:-([A-Z]+))?$/i,
  );
  if (_0x9bf9f2) {
    let _0x5c92e6 = _0x9bf9f2[0x1]["toLowerCase"](),
      _0xe9dad5 = _0x9bf9f2[0x2],
      _0x5320ba =
        _0x5c92e6 === "acrylic" ? (_0x9bf9f2[0x3] || "frosted")["toLowerCase"]() : "standard";
    return {
      src:
        "/assets/cad-illustrations/user-end-cap-" +
        _0x5c92e6 +
        "-" +
        _0xe9dad5 +
        "-" +
        _0x5320ba +
        ".png",
      note: _0xe9dad5["slice"](0x0, 0x2) + "通用端盖外观参考图；材质与型号以本行清单为准",
    };
  }
  if (
    /端盖/["test"](_0x55db9d["name"] || "") ||
    /^CAP(?:20|30|40)/i["test"](_0x55db9d["code"] || "")
  ) {
    let _0x1c0a37 = (_0x55db9d["code"] || "") + "\x20" + (_0x55db9d["name"] || ""),
      _0x39c9b0 = /铝|AL\b/i["test"](_0x1c0a37) ? "aluminum" : "plastic",
      _0x305f41 =
        _0x1c0a37["match"](/(4080|4040|3060|3030|2040|2020)/)?.[0x1] ||
        (_0x1c0a37["includes"]("40") ? "4040" : _0x1c0a37["includes"]("20") ? "2020" : "3030"),
      _0x1844d8 = _0x39c9b0 === "aluminum" && _0x305f41["startsWith"]("20") ? "3030" : _0x305f41;
    return {
      src:
        "/assets/cad-illustrations/user-end-cap-" + _0x39c9b0 + "-" + _0x1844d8 + "-standard.png",
      note: _0x305f41["slice"](0x0, 0x2) + "通用端盖外观参考图；材质与型号以本行清单为准",
    };
  }
  if (
    _0x55db9d["kind"] === "slot-plate-kit" &&
    /内置角槽|SLOT[-_]?ANGLE/i["test"](
      (_0x55db9d["name"] || "") + "\x20" + (_0x55db9d["code"] || ""),
    )
  )
    return {
      src: ao,
      note: "欧标内置角槽外观参考图；型号与配套机米螺丝以本行清单为准",
      original: !0x0,
    };
  let _0x3d635f =
    (_0x55db9d["name"] || "") +
    "\x20" +
    (_0x55db9d["code"] || "") +
    "\x20" +
    (_0x55db9d["accessorySpec"] || "") +
    "\x20" +
    (_0x55db9d["purchaseName"] || "") +
    "\x20" +
    (_0x55db9d["purchaseSpec"] || "");
  if (
    (_0x55db9d["kind"] === "slot-plate-kit" && /外置\s*L\s*连接板|FLAT-L/i["test"](_0x3d635f)) ||
    /(?:外置)?\s*L\s*型?连接板|\bL板\b/i["test"](_0x3d635f)
  ) {
    let _0x32566a =
      _0x55db9d["accessorySeries"] ||
      _0x3d635f["match"](/(2020|3030|4040)/)?.[0x1] ||
      (_0x3d635f["includes"]("40") ? "4040" : _0x3d635f["includes"]("30") ? "3030" : "2020");
    return {
      src: oo[_0x32566a] || oo[0x7e4],
      note:
        "欧标" +
        _0x32566a +
        "\x20L\x20型外置连接板白底参考图；规格与配套螺丝/T型螺母以本行清单为准",
      original: !0x0,
    };
  }
  let _0x3149d2 = _0x55db9d["photoKey"] || _0x55db9d["kind"] + ":" + _0x55db9d["code"];
  if (_0x5c568b[_0x3149d2])
    return {
      src: "/assets/hardware-illustrations/" + _0x5c568b[_0x3149d2],
      note: _0x2545c5 ? "" : _0xf386f[_0x3149d2] || "",
    };
  if (
    _0x55db9d["section"] === "accessories" ||
    _0x55db9d["manual"] ||
    _0x55db9d["kind"] === "manual"
  ) {
    if (/T\s*型?螺母|T母|滑块螺母|槽螺母|螺母/i["test"](_0x3d635f))
      return {
        src: Zt,
        note: "欧标\x20T\x20型螺母参考图；具体系列与螺纹规格以本行清单为准",
        original: !0x0,
      };
    if (/半圆头|(?:ISO|WN)[\s-]*7380/i["test"](_0x3d635f))
      return { src: to, note: "半圆头内六角螺丝参考图；规格以本行清单为准", original: !0x0 };
    if (/杯头|圆柱头|DIN[\s-]*912/i["test"](_0x3d635f))
      return {
        src: "/assets/hardware-illustrations/din912-style-m6x12-reference.png",
        note: "杯头内六角螺丝参考图；规格以本行清单为准",
        original: !0x0,
      };
    if (/沉头|螺丝|螺钉/i["test"](_0x3d635f))
      return {
        src: "/assets/hardware-illustrations/drawer-rail-screw-style-m8x12-reference.png",
        note: "沉头内六角螺丝参考图；具体规格以本行清单为准",
        original: !0x0,
      };
    if (/滑轨|导轨/i["test"](_0x3d635f))
      return {
        src: "/assets/hardware-originals/side-mount-slide-reference.jpg",
        note: "三节侧装滑轨参考图；长度与型号以本行清单为准",
        original: !0x0,
      };
    if (/滑块/i["test"](_0x3d635f))
      return {
        src:
          "/assets/hardware-illustrations/slider-kit-" +
          (_0x3d635f["match"](/(2020|3030|4040)/)?.[0x1] || "2020") +
          ".png",
        note: "滑块连接件参考图",
        original: !0x0,
      };
    if (/层板托/i["test"](_0x3d635f))
      return {
        src:
          "/assets/hardware-illustrations/drawer-shelf-support-" +
          (_0x3d635f["match"](/(2020|3030|4040)/)?.[0x1] || "2020") +
          ".png",
        note: "层板托参考图",
        original: !0x0,
      };
    if (/内置角槽|角槽/i["test"](_0x3d635f))
      return { src: ao, note: "内置角槽参考图", original: !0x0 };
    if (/拉手|把手/i["test"](_0x3d635f))
      return { src: Nt["t_bar_001"], note: "拉手参考图", original: !0x0 };
    if (/脚杯|蹄脚/i["test"](_0x3d635f))
      return { src: _0x138b6a, note: "脚杯参考图", original: !0x0 };
  }
  return null;
}
var ve = (_0x4b3b53) =>
    String(_0x4b3b53 ?? "")["replace"](
      /[&<>"']/g,
      (_0x3149c3) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&#39;" })[_0x3149c3],
    ),
  Ao = (_0x31f75b) =>
    String(_0x31f75b || "工程")
      ["replace"](/[\\/:*?"<>|]/g, "_")
      ["slice"](0x0, 0x50),
  no =
    ":root{font-family:\x22Microsoft\x20YaHei\x20UI\x22,\x22Segoe\x20UI\x22,sans-serif;color:#242b32;background:#fff}.manual-page{max-width:1320px;margin:auto;background:#fff;font-size:14px;line-height:1.55}.manual-page\x20*{box-sizing:border-box}.manual-top{display:flex;align-items:center;gap:24px;border-bottom:1px\x20solid\x20#d2d8df;padding:14px\x2020px}.manual-top\x20h1{font-size:19px;font-weight:500;margin:0}.manual-top\x20.manual-muted{color:#68717b}.manual-step-head{display:flex;align-items:center;justify-content:space-between;padding:20px;border-bottom:1px\x20solid\x20#d2d8df;gap:20px}.manual-step-head\x20h2{font-size:20px;font-weight:500;margin:0}.manual-progress{color:#4d5964}.manual-image{display:block;width:100%;height:auto;max-height:52vh;object-fit:contain;background:#fff}.manual-main{border-bottom:1px\x20solid\x20#d2d8df;padding:6px\x2020px\x2015px}.manual-sub{display:grid;grid-template-columns:minmax(0,2fr)\x20minmax(270px,1fr);gap:22px;border-bottom:1px\x20solid\x20#d2d8df;padding:18px\x2020px}.manual-sub\x20img{width:100%;height:180px;object-fit:contain;border:1px\x20solid\x20#e1e5e9}.manual-sub\x20h3{font-size:16px;font-weight:500;margin:0\x200\x208px}.manual-parts{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:9px}.manual-part{border:1px\x20solid\x20#e1e5e9;padding:8px;min-width:0}.manual-part\x20img{width:100%;height:90px;object-fit:contain;border:0}.manual-part\x20small,.manual-muted{color:#68717b}.manual-related{margin-top:7px;border-top:1px\x20solid\x20#d8dde2;padding-top:5px}.manual-related\x20strong{font-size:12px;color:#4d5964}.manual-foot{display:flex;align-items:center;justify-content:space-between;padding:16px\x2020px;border-bottom:1px\x20solid\x20#d2d8df}.manual-foot\x20button,.manual-edit\x20button,.manual-toolbar\x20button{font:inherit;border:1px\x20solid\x20#b6c0ca;background:#fff;border-radius:3px;padding:7px\x2013px;cursor:pointer}.manual-foot\x20button.primary{background:#2868c9;color:white;border-color:#2868c9}.manual-measure{padding:8px\x2020px;border-bottom:1px\x20solid\x20#d2d8df;background:#f8fbfe;color:#344d64}.manual-measure\x20strong,.manual-measure\x20small{display:block}.manual-measure\x20ul{margin:4px\x200\x200;padding-left:20px}.manual-warning{padding:10px\x2020px;color:#59636d;background:#f6f7f8}.manual-edit{display:grid;grid-template-columns:1fr\x202fr;gap:10px;padding:12px\x2020px;border-bottom:1px\x20solid\x20#d2d8df}.manual-edit\x20label{display:flex;flex-direction:column;gap:4px}.manual-edit\x20input,.manual-edit\x20textarea{font:inherit;border:1px\x20solid\x20#c8d0d8;padding:7px}.manual-edit\x20textarea{min-height:60px;resize:vertical}.manual-toolbar{display:flex;flex-wrap:wrap;gap:8px;padding:10px\x2020px;border-bottom:1px\x20solid\x20#d2d8df}.manual-toolbar\x20button:disabled,.manual-foot\x20button:disabled{opacity:.4;cursor:default}.manual-dialog{width:min(1320px,96vw);max-height:94vh;padding:0;border:1px\x20solid\x20#c7cdd3}.manual-dialog\x20.manual-page{max-height:92vh;overflow:auto}.manual-report\x20.manual-sheet{break-after:page}.manual-report\x20.manual-image{max-height:150mm}.manual-report\x20.manual-sub\x20img{height:45mm}.manual-report\x20.manual-part\x20img{height:25mm}@media(max-width:750px){.manual-sub,.manual-edit{grid-template-columns:1fr}.manual-step-head{align-items:flex-start;flex-direction:column}}@media\x20print{@page{size:A4\x20landscape;margin:9mm}.manual-page{font-size:10pt}.manual-toolbar,.manual-edit,.manual-foot\x20button{display:none!important}.manual-sheet[hidden]{display:block!important}.manual-sheet{break-after:page}.manual-image{max-height:145mm}.manual-sub\x20img{height:42mm}.manual-part\x20img{height:24mm}}",
  Co =
    ".manual-dialog\x20.manual-page{height:92vh;max-height:92vh;width:100%;display:grid;grid-template-rows:auto\x20auto\x20auto\x20minmax(250px,1fr)\x2072px\x20130px\x20auto\x20auto;overflow:auto}.manual-dialog\x20.manual-top{flex:none;padding:9px\x2016px;background:var(--ui-title-bg,#dcecf9);color:var(--ui-title-ink,#24517c)}.manual-dialog\x20.manual-top\x20button{font:inherit;border:0;background:white;padding:8px\x2012px;cursor:pointer;color:#56616c}.manual-dialog\x20.manual-top\x20button[aria-selected=true]{color:#2868c9;border-bottom:2px\x20solid\x20#2868c9}.manual-dialog\x20.manual-step-head{flex:none;padding:10px\x2016px}.manual-dialog\x20.manual-toolbar{flex:none;padding:5px\x2016px;justify-content:flex-end}.manual-dialog\x20.manual-main{width:100%;min-width:0;min-height:0;position:relative;padding:0\x2016px;overflow:hidden}.manual-dialog\x20.manual-main>.manual-image{width:100%;height:100%;max-height:none}.manual-dialog\x20.manual-view-actions{position:absolute;z-index:2;right:26px;bottom:10px;display:flex;gap:6px}.manual-dialog\x20.manual-view-actions\x20button{font:inherit;border:1px\x20solid\x20#b6c0ca;background:white;padding:5px\x209px;cursor:pointer}.manual-dialog\x20.manual-inset{position:absolute;right:26px;top:12px;width:29%;max-width:310px;background:white;border:1px\x20solid\x20#d5dae0;padding:5px}.manual-dialog\x20.manual-inset\x20img{width:100%;height:150px;object-fit:contain}.manual-dialog\x20.manual-inset\x20span{display:block;text-align:center;color:#59636d}.manual-dialog\x20.manual-measure{height:72px;overflow:auto;padding:5px\x2016px}.manual-dialog\x20.manual-sub{height:130px;display:grid;grid-template-columns:minmax(0,1.2fr)\x20minmax(0,1fr);padding:9px\x2016px;gap:18px;max-height:none;overflow:auto}.manual-dialog\x20.manual-sub:has(.manual-related){max-height:none}.manual-dialog\x20.manual-sub\x20p{margin:4px\x200}.manual-dialog\x20.manual-parts{display:flex;gap:8px;overflow:auto}.manual-dialog\x20.manual-part{min-width:165px;max-width:220px;height:66px;display:flex;align-items:flex-start;gap:7px;padding:5px}.manual-dialog\x20.manual-part-compact{min-width:145px;max-width:195px;height:auto;min-height:46px;border:0;border-right:1px\x20solid\x20#d8dde2;padding:3px\x208px}.manual-dialog\x20.manual-part\x20img{width:50px;height:50px;flex:none;filter:none}.manual-dialog\x20.manual-part\x20small{display:block}.manual-dialog\x20.manual-foot{flex:none;padding:7px\x2016px}.manual-dialog\x20.manual-warning{flex:none;padding:5px\x2016px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.manual-dialog\x20.manual-edit{position:absolute;z-index:10;top:95px;right:18px;width:min(620px,85%);display:grid;background:white;border:1px\x20solid\x20#c7cdd3;box-shadow:0\x208px\x2024px\x20#0002;padding:14px}.manual-dialog\x20.manual-edit[hidden]{display:none}.manual-dialog\x20.manual-editor-actions{grid-column:1/-1;display:flex;gap:8px}.manual-dialog\x20.manual-editor-actions\x20button{white-space:nowrap}.manual-dialog\x20.manual-part\x20.manual-no-photo{width:50px;height:50px;border:1px\x20solid\x20#d8dde2;display:grid;place-items:center;color:#7a8490;font-size:11px;flex:none;text-align:center}@media(max-width:900px){.manual-dialog\x20.manual-sub:has(.manual-related){max-height:180px}.manual-dialog\x20.manual-inset{width:25%}.manual-dialog\x20.manual-inset\x20img{height:95px}.manual-dialog\x20.manual-sub{max-height:110px}.manual-dialog\x20.manual-top{gap:8px}.manual-dialog\x20.manual-top\x20h1{font-size:16px}}";
function gt(_0x2bf5d4, _0x46b612) {
  let _0x5bde6c = _0x46b612[_0x2bf5d4["position"]],
    _0x5c3cc6 = _0x2bf5d4["section"] === "accessories",
    _0x28258b = _0x2bf5d4["partNumber"]
      ? "\x20·\x20" +
        (_0x2bf5d4["section"] === "profiles"
          ? "杆号"
          : _0x2bf5d4["section"] === "boards"
            ? "板号"
            : "编号") +
        "\x20" +
        _0x2bf5d4["partNumber"]
      : "",
    _0xd45939 = Number["isFinite"](_0x2bf5d4["lengthMm"])
      ? "\x20·\x20" + Number(_0x2bf5d4["lengthMm"]["toFixed"](0x1)) + "\x20mm"
      : "",
    _0x479e0f = _0x5b5e43(_0x2bf5d4),
    _0x3e91e3 = _0x3c19ca(_0x2bf5d4)
      ? _0x479e0f["shortName"] + "\x20" + _0x479e0f["spec"]
      : _0x479e0f["shortName"],
    _0x251f13 = _0xb20217(_0x2bf5d4);
  return (
    "<div\x20class=\x22manual-part" +
    (_0x5c3cc6 ? "" : "\x20manual-part-compact") +
    "\x22>" +
    (_0x5c3cc6
      ? _0x5bde6c
        ? "<img\x20src=\x22" + _0x5bde6c["src"] + "\x22\x20alt=\x22商品参考图\x22>"
        : "<span\x20class=\x22manual-no-photo\x22>待补商品图</span>"
      : "") +
    "<div>" +
    ve(_0x3e91e3) +
    "\x20×\x20" +
    _0x2bf5d4["quantity"] +
    "\x20" +
    ve(_0x2bf5d4["unit"]) +
    "<small>" +
    (_0x2bf5d4["partNumber"]
      ? ve(
          (_0x2bf5d4["section"] === "profiles"
            ? "杆号"
            : _0x2bf5d4["section"] === "boards"
              ? "板号"
              : "编号") +
            "\x20" +
            _0x2bf5d4["partNumber"] +
            _0xd45939,
        )
      : "清单\x20" + _0x2bf5d4["position"] + ve(_0xd45939)) +
    (_0x5bde6c?.["note"] ? "\x20·\x20" + ve(_0x5bde6c["note"]) : "") +
    (_0x251f13 ? "\x20·\x20" + ve(_0x251f13) : "") +
    "</small></div></div>"
  );
}
function io(_0x536bfd) {
  return _0x536bfd["relatedMembers"]?.["length"]
    ? "<div\x20class=\x22manual-related\x22><strong>已装关联杆件（本步不重复计量）</strong><div\x20class=\x22manual-parts\x22>" +
        _0x536bfd["relatedMembers"]
          ["map"](
            (_0x541bd8) =>
              "<div\x20class=\x22manual-part\x20manual-part-compact\x22>" +
              ve(_0x541bd8["partNumber"]) +
              "\x20·\x20" +
              ve(Number(_0x541bd8["lengthMm"]["toFixed"](0x1))) +
              "\x20mm</div>",
          )
          ["join"]("") +
        "</div></div>"
    : "";
}
function Jt(_0x82e121) {
  if (!_0x82e121) return "<p\x20class=\x22manual-muted\x22>当前步骤没有可测量的实体。</p>";
  let _0x4de6f4 = (_0x502b4e) => Number(_0x502b4e["toFixed"](0x1)),
    _0x4f3d79 = _0x82e121["overall"]["map"](_0x4de6f4)["join"]("\x20×\x20"),
    _0x27ca2e = _0x82e121["clearances"]
      ["map"](
        (_0x560aea) =>
          "<li>第\x20" +
          _0x560aea["from"] +
          "\x20层上表面\x20→\x20第\x20" +
          _0x560aea["to"] +
          "\x20层下表面：净空\x20" +
          _0x4de6f4(_0x560aea["mm"]) +
          "\x20mm</li>",
      )
      ["join"]("");
  return (
    "<div\x20class=\x22manual-measure\x22><strong>当前实体外尺寸\x20X\x20×\x20Y\x20×\x20Z：" +
    _0x4f3d79 +
    "\x20mm</strong><small>高度基准\x20Z\x20=\x20" +
    _0x4de6f4(_0x82e121["datumZ"]) +
    "\x20mm；" +
    _0x82e121["layers"]["length"] +
    "\x20个可核实水平层面</small>" +
    (_0x27ca2e
      ? "<ul>" + _0x27ca2e + "</ul>"
      : "<small>水平层间净空资料不足，未推算层距。</small>") +
    "</div>"
  );
}
function Qt(_0x4dd007) {
  let _0x4223c1 = new Map();
  for (let _0xfb8281 of _0x4dd007["allocations"]) {
    let _0x35e860 =
        _0xfb8281["section"] === "profiles" && _0xfb8281["memberId"]
          ? _0xfb8281["memberId"]
          : _0xfb8281["position"],
      _0x520b80 = _0x4223c1["get"](_0x35e860);
    _0x520b80
      ? (_0x520b80["quantity"] += _0xfb8281["quantity"])
      : _0x4223c1["set"](_0x35e860, { ..._0xfb8281 });
  }
  return [..._0x4223c1["values"]()];
}
var Wo =
  ".manual-dialog{resize:both;overflow:hidden;min-width:720px;min-height:500px;width:min(1320px,96vw);height:min(860px,94vh);max-width:100vw;max-height:100vh}.manual-dialog\x20.manual-page{height:calc(100%\x20-\x2034px);max-height:none}.manual-dialog\x20.manual-drag-handle{height:34px;display:flex;align-items:center;background:var(--ui-title-bg,#dcecf9);border-bottom:1px\x20solid\x20var(--ui-title-line,#b8d2e8);color:var(--ui-title-ink,#24517c);font-size:11px;padding:1px\x2012px;cursor:move;user-select:none}.manual-dialog\x20.manual-drag-handle\x20.window-actions{display:flex;gap:3px;margin-left:auto}.manual-dialog\x20.manual-drag-handle\x20button{min-height:28px;border:1px\x20solid\x20var(--ui-title-line,#b8d2e8);border-radius:4px;background:#fff;color:var(--ui-title-ink,#24517c);cursor:pointer}.manual-dialog\x20.manual-main>.manual-image{cursor:grab;touch-action:none}.manual-dialog\x20.manual-main>.manual-image:active{cursor:grabbing}";
function qo(_0x279b21, _0x345447, _0x234280 = {}, _0x390656 = {}) {
  let _0x2c5d61 = _0x279b21["steps"]
      ["map"]((_0x5bff4d, _0x2350b6) => {
        let _0x366a80 = Qt(_0x5bff4d),
          _0x4c217d = _0x366a80["slice"](0x0, 0x4),
          _0x102b87 = _0x366a80["slice"](0x4);
        return (
          "<section\x20class=\x22manual-sheet\x22><div\x20class=\x22manual-top\x22><h1>安装步骤</h1><span\x20class=\x22manual-muted\x22>" +
          ve(_0x279b21["bom"]["meta"]["project"] || "工程") +
          "</span><span\x20class=\x22manual-progress\x22>" +
          (_0x2350b6 + 0x1) +
          "\x20/\x20" +
          _0x279b21["steps"]["length"] +
          "</span></div><div\x20class=\x22manual-step-head\x22><h2>第\x20" +
          (_0x2350b6 + 0x1) +
          "\x20步\x20·\x20" +
          ve(_0x5bff4d["title"]) +
          "</h2><span\x20class=\x22manual-muted\x22>" +
          ve(_0x5bff4d["status"]) +
          "</span></div><div\x20class=\x22manual-main\x22><img\x20class=\x22manual-image\x22\x20src=\x22" +
          (_0x345447[_0x2350b6]?.["main"] || "") +
          "\x22\x20alt=\x22当前工程真实几何图\x22></div>" +
          Jt(_0x390656[_0x5bff4d["id"]]) +
          "<div\x20class=\x22manual-sub\x22><div><h3>连接局部</h3><img\x20src=\x22" +
          (_0x345447[_0x2350b6]?.["detail"] || _0x345447[_0x2350b6]?.["main"] || "") +
          "\x22\x20alt=\x22当前步骤真实几何局部\x22><p>" +
          ve(_0x5bff4d["note"]) +
          "</p>" +
          _0x5bff4d["reasons"]
            ["map"]((_0x530ed3) => "<p\x20class=\x22manual-muted\x22>" + ve(_0x530ed3) + "</p>")
            ["join"]("") +
          "</div><div><h3>本步配件与物料</h3><div\x20class=\x22manual-parts\x22>" +
          (_0x4c217d["length"]
            ? _0x4c217d["map"]((_0x31945e) => gt(_0x31945e, _0x234280))["join"]("")
            : "<p\x20class=\x22manual-muted\x22>本步无单独计数物料</p>") +
          "</div>" +
          io(_0x5bff4d) +
          "</div></div></section>" +
          (_0x102b87["length"]
            ? "<section\x20class=\x22manual-sheet\x20manual-continuation\x22><div\x20class=\x22manual-top\x22><h1>第\x20" +
              (_0x2350b6 + 0x1) +
              "\x20步\x20·\x20物料续页</h1><span\x20class=\x22manual-muted\x22>" +
              ve(_0x5bff4d["title"]) +
              "</span></div><div\x20class=\x22manual-parts\x22>" +
              _0x102b87["map"]((_0x40e241) => gt(_0x40e241, _0x234280))["join"]("") +
              "</div></section>"
            : "")
        );
      })
      ["join"](""),
    _0x2a9539 = _0x279b21["bom"]["sections"]
      ["map"](
        (_0x7b6a79) =>
          "<section><h3>" +
          ve(_0x7b6a79["title"]) +
          "</h3><div\x20class=\x22manual-parts\x22>" +
          _0x7b6a79["rows"]
            ["map"]((_0x3095b9) =>
              gt(
                {
                  kind: _0x3095b9["kind"],
                  section: _0x3095b9["section"],
                  code: _0x3095b9["code"],
                  photoKey: _0x3095b9["photoKey"],
                  name: _0x3095b9["name"],
                  position: _0x3095b9["position"],
                  quantity: _0x3095b9["quantity"],
                  unit: _0x3095b9["unit"],
                  lengthMm: _0x3095b9["lengthMm"],
                  status: _0x3095b9["status"],
                },
                _0x234280,
              ),
            )
            ["join"]("") +
          "</div></section>",
      )
      ["join"]("");
  return (
    "<!doctype\x20html><html\x20lang=\x22zh-CN\x22><head><meta\x20charset=\x22utf-8\x22><meta\x20name=\x22viewport\x22\x20content=\x22width=device-width,initial-scale=1\x22><title>" +
    ve(_0x279b21["bom"]["meta"]["project"] || "工程") +
    "\x20·\x20安装步骤</title><style>" +
    no +
    ".manual-report\x20.manual-part\x20img{filter:none}.manual-report\x20.manual-part\x20small{display:block}.manual-report\x20.manual-continuation\x20.manual-parts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:12px}.manual-report\x20.manual-continuation\x20.manual-part{break-inside:avoid}@media\x20print{.manual-report\x20.manual-image{max-height:96mm}.manual-report\x20.manual-sub\x20img{height:28mm}.manual-report\x20.manual-part\x20img{height:22mm}.manual-report\x20.manual-top{padding:5px\x208px}.manual-report\x20.manual-step-head{padding:5px\x208px}.manual-report\x20.manual-main{padding:3px\x208px}.manual-report\x20.manual-sub{padding:5px\x208px;gap:10px}.manual-report\x20.manual-sub\x20p{margin:3px\x200}.manual-report\x20.manual-warning{display:none}.manual-report\x20.manual-sheet{break-inside:avoid}}}</style></head><body\x20class=\x22manual-report\x20manual-page\x22>" +
    rt +
    "<nav\x20class=\x22manual-toolbar\x22\x20aria-label=\x22离线翻页\x22><button\x20id=\x22prev\x22\x20type=\x22button\x22>上一步</button><span\x20id=\x22count\x22></span><button\x20id=\x22next\x22\x20type=\x22button\x22>下一步</button><button\x20onclick=\x22print()\x22\x20type=\x22button\x22>打印</button></nav><section\x20class=\x22manual-sheet\x22><div\x20class=\x22manual-top\x22><h1>安装步骤\x20·\x20零件总览</h1></div><div\x20class=\x22manual-main\x22><img\x20class=\x22manual-image\x22\x20src=\x22" +
    (_0x345447["overview"] || "") +
    "\x22\x20alt=\x22工程真实零件空间分离总览\x22><p\x20class=\x22manual-muted\x22>空间分离仅用于识别零件，不代表插入路径。</p></div>" +
    Jt(_0x390656["overview"]) +
    "<div\x20class=\x22manual-sub\x22><div><h3>工程概况</h3><p>" +
    ve(_0x279b21["bom"]["meta"]["project"] || "工程") +
    "\x20·\x20" +
    _0x279b21["steps"]["length"] +
    "\x20步</p><p>型材\x20" +
    _0x279b21["bom"]["summary"]["profilePieces"] +
    "\x20支，配件五金\x20" +
    _0x279b21["bom"]["summary"]["accessoryPieces"] +
    "\x20件/套，板件\x20" +
    _0x279b21["bom"]["summary"]["boardPieces"] +
    "\x20块。</p></div><div><h3>待核对</h3>" +
    (_0x279b21["issues"]["map"]((_0x162343) => "<p>" + ve(_0x162343) + "</p>")["join"]("") ||
      "<p>装配次序、扭矩与实物配合待校核。</p>") +
    "</div></div></section><section\x20class=\x22manual-sheet\x22><div\x20class=\x22manual-top\x22><h1>物料与五金清单</h1></div>" +
    _0x2a9539 +
    "</section>" +
    _0x2c5d61 +
    "<script>let\x20i=0;const\x20sheets=[...document.querySelectorAll(\x27.manual-sheet\x27)],show=()=>{sheets.forEach((s,n)=>s.hidden=n!==i);count.textContent=(i+1)+\x27\x20/\x20\x27+sheets.length;prev.disabled=i===0;next.disabled=i===sheets.length-1};prev.onclick=()=>{i--;show()};next.onclick=()=>{i++;show()};show();</script></body></html>"
  );
}
async function Oo(_0x1b1e7a, _0x514b28, _0x6c6efc, _0x4cac4e, _0x30873e) {
  let _0x566d0a = {};
  for (let _0x1cf2c7 of _0x6c6efc["bom"]["sections"][0x1]["rows"]) {
    let _0x2b7a99 = ht(_0x1cf2c7, _0x4cac4e, _0x30873e, _0x1b1e7a, _0x514b28);
    if (_0x2b7a99)
      try {
        let _0x4dfd47 = await fetch(_0x2b7a99["src"]);
        if (!_0x4dfd47["ok"]) continue;
        let _0x16bd3d = await _0x4dfd47["blob"](),
          _0x100009 = await new Promise((_0x2b7697, _0x3707c4) => {
            let _0x6e1951 = new FileReader();
            ((_0x6e1951["onload"] = () => _0x2b7697(_0x6e1951["result"])),
              (_0x6e1951["onerror"] = _0x3707c4),
              _0x6e1951["readAsDataURL"](_0x16bd3d));
          });
        _0x566d0a[_0x1cf2c7["position"]] = { src: _0x100009, note: _0x2b7a99["note"] };
      } catch {}
  }
  return _0x566d0a;
}
function ea(_0x33bc84, _0x44802f = {}, _0x17ab96 = {}, _0x88198 = null) {
  let _0xd70c77 = _0x33bc84["viewport"]["app"],
    _0xe935ca = _0x33bc84["document"]["read"](),
    _0x299492 = _0xd70c77["connectionRecipes"],
    _0x367460 = Tt(_0xe935ca, { recipes: _0x299492 });
  if (!_0x367460["steps"]["length"]) {
    _0x33bc84["ui"]["message"]("当前工程没有可编排的实体或连接，请先添加零件。");
    return;
  }
  let _0xccf954 = _0x367460["steps"],
    _0x44bf7a = 0x0,
    _0x3be98f;
  try {
    _0x3be98f = new lt(_0xe935ca, _0xd70c77, _0x367460["bom"]);
  } catch (_0x4dbe96) {
    _0x33bc84["ui"]["message"]("安装步骤图形初始化失败：" + _0x4dbe96["message"], !0x0);
    return;
  }
  let _0x4fff98 = document["createElement"]("dialog");
  _0x4fff98["className"] = "manual-dialog";
  let _0x555998 = document["createElement"]("style");
  _0x555998["textContent"] = no + Co + Wo;
  let _0x3a0d77 = document["createElement"]("div");
  ((_0x3a0d77["className"] = "manual-drag-handle"),
    (_0x3a0d77["textContent"] = "安装步骤\x20·\x20拖动窗口"));
  let _0x147967 = document["createElement"]("button");
  ((_0x147967["type"] = "button"),
    (_0x147967["textContent"] = "关闭"),
    (_0x147967["title"] = "关闭"),
    _0x147967["setAttribute"]("aria-label", "关闭安装步骤"),
    _0x3a0d77["append"](_0x147967));
  let _0x4fb709 = document["createElement"]("div");
  ((_0x4fb709["className"] = "manual-page"), _0x4fff98["append"](_0x555998, _0x3a0d77, _0x4fb709));
  let _0x18ae15 = () => Yt(_0x33bc84["document"]["read"]()) !== _0x367460["sourceSignature"],
    _0x26b4f1 = Object["fromEntries"](
      _0x367460["bom"]["rows"]["flatMap"]((_0x2319a4) =>
        _0x2319a4["members"]["map"]((_0x10fbec) => [
          _0x10fbec["id"],
          "" +
            (_0x10fbec["partNumber"] || "清单\x20" + _0x2319a4["position"]) +
            (_0x2319a4["section"] === "profiles" &&
            Number["isFinite"](_0x10fbec["lengthMm"] ?? _0x10fbec["length"])
              ? "\x20·\x20" +
                Number((_0x10fbec["lengthMm"] ?? _0x10fbec["length"])["toFixed"](0x1)) +
                "\x20mm"
              : ""),
        ]),
      ),
    ),
    _0x1b4585 = (_0x3ed1a8) => {
      let _0x3dc700 = _0xccf954["indexOf"](_0x3ed1a8),
        _0x518816 = new Set(
          _0xccf954["slice"](0x0, _0x3dc700)["flatMap"]((_0x1bd0a6) => _0x1bd0a6["entityIds"]),
        );
      return {
        all: [
          ...new Set(
            _0xccf954["slice"](0x0, _0x3dc700 + 0x1)["flatMap"](
              (_0x23c3a2) => _0x23c3a2["entityIds"],
            ),
          ),
        ],
        newIds: _0x3ed1a8["entityIds"]["filter"]((_0x1ef159) => !_0x518816["has"](_0x1ef159)),
      };
    },
    _0x2e0f77 = (_0x2d3043) =>
      Object["fromEntries"](
        _0x2d3043["focusEntityIds"]
          ["filter"]((_0x229e95) => _0x26b4f1[_0x229e95])
          ["map"]((_0x210e2a) => [_0x210e2a, _0x26b4f1[_0x210e2a]]),
      ),
    _0x7274d1 = (_0x3bc8be, _0xf21be7 = 0x44c, _0x5d422f = 0x21c) => {
      let { all: _0x47c39f, newIds: _0x56ee0c } = _0x1b4585(_0x3bc8be);
      return _0x3be98f["render"](_0x47c39f, {
        width: _0xf21be7,
        height: _0x5d422f,
        labels: _0x2e0f77(_0x3bc8be),
        highlightIds: _0x56ee0c,
        showDimensions: !0x0,
        connectionIds: _0xccf954["slice"](0x0, _0xccf954["indexOf"](_0x3bc8be) + 0x1)["flatMap"](
          (_0x470f41) => _0x470f41["connectionIds"],
        ),
      });
    },
    _0x5220e9 = (_0x57257b) =>
      _0x3be98f["render"](_0x1b4585(_0x57257b)["all"], {
        width: 0x1f4,
        height: 0x118,
        detail: !0x0,
        detailIds: _0x57257b["focusEntityIds"],
        connectionIds: _0x57257b["connectionIds"],
        labels: _0x2e0f77(_0x57257b),
      }),
    _0x376cb8 = (_0x1f74d6) => _0x3be98f["measure"](_0x1b4585(_0x1f74d6)["all"]),
    _0x2bc4cd = {},
    _0x23807e = !0x1,
    _0x5af824 = !0x1,
    _0x41c46b = Oo(_0x44802f, _0x17ab96, _0x367460, _0xe935ca, _0xd70c77["catalog"]?.["items"])[
      "then"
    ]((_0x14494d) => {
      if (((_0x2bc4cd = _0x14494d), _0x4fff98["open"])) {
        let _0x22c4b1 = _0x4fb709["querySelector"](".manual-parts");
        _0x22c4b1 &&
          (_0x22c4b1["innerHTML"] =
            Qt(_0xccf954[_0x44bf7a])
              ["map"]((_0x187e9a) => gt(_0x187e9a, _0x2bc4cd))
              ["join"]("") || "<p\x20class=\x22manual-muted\x22>本步无单独计数物料</p>");
      }
    });
  function _0x19ae85() {
    let _0x2998f9 = _0xccf954[_0x44bf7a];
    if (!_0x2998f9) return;
    let _0x5f5a8d = _0x18ae15(),
      _0xd1ba8 = _0x7274d1(_0x2998f9),
      _0x5b7606 = _0x5220e9(_0x2998f9),
      _0x549842 =
        Qt(_0x2998f9)
          ["map"]((_0x120353) => gt(_0x120353, _0x2bc4cd))
          ["join"]("") || "<p\x20class=\x22manual-muted\x22>本步无单独计数物料</p>";
    _0x4fb709["innerHTML"] =
      rt +
      "<div\x20class=\x22manual-top\x22><h1>安装步骤</h1><span\x20class=\x22manual-muted\x22>" +
      ve(_0x367460["bom"]["meta"]["project"] || "工程") +
      "</span><button\x20data-action=\x22edit\x22\x20aria-selected=\x22" +
      _0x23807e +
      "\x22>步骤编辑</button><button\x20data-action=\x22preview\x22\x20aria-selected=\x22" +
      !_0x23807e +
      "\x22>安装预览</button><span\x20class=\x22manual-progress\x22>" +
      (_0x44bf7a + 0x1) +
      "\x20/\x20" +
      _0xccf954["length"] +
      "</span></div><div\x20class=\x22manual-step-head\x22><h2>第\x20" +
      (_0x44bf7a + 0x1) +
      "\x20步\x20·\x20" +
      ve(_0x2998f9["title"]) +
      "</h2><span\x20class=\x22manual-muted\x22>" +
      ve(_0x2998f9["status"]) +
      "</span></div><div\x20class=\x22manual-toolbar\x22><button\x20data-action=\x22example\x22>安装示例</button><button\x20data-action=\x22html\x22>导出离线\x20HTML</button><button\x20data-action=\x22pdf\x22>导出\x20PDF</button></div><div\x20class=\x22manual-main\x22><div\x20class=\x22manual-view-actions\x22><button\x20data-action=\x22rotate\x22>旋转视角</button><button\x20data-action=\x22reset\x22>复位视角</button></div><img\x20class=\x22manual-image\x22\x20src=\x22" +
      _0xd1ba8 +
      "\x22\x20alt=\x22当前工程真实几何图\x22><div\x20class=\x22manual-inset\x22><span>连接局部\x20·\x20真实几何</span><img\x20src=\x22" +
      _0x5b7606 +
      "\x22\x20alt=\x22当前真实几何局部\x22></div></div>" +
      Jt(_0x376cb8(_0x2998f9)) +
      "<div\x20class=\x22manual-sub\x22><div><p>" +
      ve(_0x2998f9["note"]) +
      "</p>" +
      _0x2998f9["reasons"]
        ["map"]((_0x21b799) => "<p\x20class=\x22manual-muted\x22>" + ve(_0x21b799) + "</p>")
        ["join"]("") +
      "</div><div><h3>本步配件</h3><div\x20class=\x22manual-parts\x22>" +
      _0x549842 +
      "</div>" +
      io(_0x2998f9) +
      "</div></div><div\x20class=\x22manual-edit\x22\x20" +
      (_0x23807e ? "" : "hidden") +
      "><label>步骤名称<input\x20data-field=\x22title\x22\x20maxlength=\x222000\x22\x20value=\x22" +
      ve(_0x2998f9["title"]) +
      "\x22></label><label>本步说明<textarea\x20data-field=\x22note\x22\x20maxlength=\x222000\x22>" +
      ve(_0x2998f9["note"]) +
      "</textarea></label><div\x20class=\x22manual-editor-actions\x22><button\x20data-action=\x22up\x22\x20" +
      (_0x44bf7a === 0x0 ? "disabled" : "") +
      ">步骤前移</button><button\x20data-action=\x22down\x22\x20" +
      (_0x44bf7a === _0xccf954["length"] - 0x1 ? "disabled" : "") +
      ">步骤后移</button><button\x20data-action=\x22save\x22>保存步骤与文字到工程</button></div></div><div\x20class=\x22manual-foot\x22><button\x20data-action=\x22prev\x22\x20" +
      (_0x44bf7a === 0x0 ? "disabled" : "") +
      ">上一步</button><span>" +
      ve(_0x2998f9["title"]) +
      "\x20·\x20" +
      (_0x44bf7a + 0x1) +
      "\x20/\x20" +
      _0xccf954["length"] +
      "</span><button\x20class=\x22primary\x22\x20data-action=\x22next\x22\x20" +
      (_0x44bf7a === _0xccf954["length"] - 0x1 ? "disabled" : "") +
      ">下一步</button></div><div\x20class=\x22manual-warning\x22\x20role=\x22status\x22>" +
      (_0x5f5a8d
        ? "工程已变化，当前图和用量已过期；请关闭并重新打开安装步骤。"
        : _0x367460["stale"]
          ? "工程内容与已保存安装步骤不一致；已重新生成，保存前请核对。"
          : _0x367460["issues"]["length"]
            ? ve(_0x367460["issues"]["slice"](0x0, 0x2)["join"]("；"))
            : "") +
      "</div>";
  }
  function _0x4c347c() {
    if (!_0x2a8572 || !_0x4fff98["open"]) return;
    let _0x185dfe = _0x4fb709["querySelector"](".manual-main"),
      _0x1099a6 = _0x185dfe?.["querySelector"](":scope\x20>\x20.manual-image"),
      _0x53808e = _0x185dfe?.["querySelector"](".manual-inset\x20img");
    _0x1099a6 &&
      ((_0x1099a6["src"] = _0x7274d1(
        _0xccf954[_0x44bf7a],
        Math["max"](0x1f4, Math["round"](_0x185dfe["clientWidth"] * 1.5)),
        Math["max"](0x140, Math["round"](_0x185dfe["clientHeight"] * 1.5)),
      )),
      _0x53808e && (_0x53808e["src"] = _0x5220e9(_0xccf954[_0x44bf7a])));
  }
  function _0x231860() {
    let _0x3729f1 = _0x4fb709["querySelector"]("[data-field=title]")["value"],
      _0x2bc034 = _0x4fb709["querySelector"]("[data-field=note]")["value"];
    if (_0x3729f1["length"] > 0x7d0 || _0x2bc034["length"] > 0x7d0) throw Error("步骤文字过长");
    ((_0xccf954[_0x44bf7a]["title"] !== _0x3729f1 || _0xccf954[_0x44bf7a]["note"] !== _0x2bc034) &&
      (_0x5af824 = !0x0),
      (_0xccf954[_0x44bf7a]["title"] = _0x3729f1),
      (_0xccf954[_0x44bf7a]["note"] = _0x2bc034));
  }
  function _0x2462f3() {
    if (!_0x5af824) return;
    let _0x359fa5 = Object["fromEntries"](
      _0xccf954["map"]((_0x4c561c) => [
        _0x4c561c["id"],
        { title: _0x4c561c["title"], note: _0x4c561c["note"] },
      ]),
    );
    (_0x33bc84["document"]["transact"]("保存安装步骤", (_0x2ab325) => {
      _0x2ab325["assemblyManual"] = {
        version: 0x1,
        sourceSignature: _0x367460["sourceSignature"],
        order: _0xccf954["map"]((_0x45940f) => _0x45940f["id"]),
        overrides: _0x359fa5,
      };
    }),
      (_0x5af824 = !0x1));
  }
  let _0x45b4cc = !0x1,
    _0x352c1e = !0x1,
    _0x58d9a0 = () => {
      _0x352c1e || ((_0x352c1e = !0x0), _0x3be98f["dispose"]());
    };
  function _0x153dff() {
    (_0x2a8572 && _0x231860(), _0x18ae15() || _0x2462f3(), _0x4fff98["close"]());
  }
  _0x147967["onclick"] = () => {
    try {
      _0x153dff();
    } catch (_0x11cfb9) {
      _0x33bc84["ui"]["message"](_0x11cfb9["message"], !0x0);
    }
  };
  async function _0xb9eb5c(_0x2b4736) {
    if (_0x45b4cc) throw Error("正在导出安装步骤");
    if (_0x18ae15()) throw Error("工程已变化，请重新打开安装步骤");
    (_0x231860(), (_0x45b4cc = !0x0));
    let _0x1e1d0d,
      _0x123cdb = Ao(_0xe935ca["name"]) + "-安装步骤." + _0x2b4736;
    try {
      return await _0x34f6e8(_0xe935ca, {
        format: _0x2b4736,
        name: _0x123cdb,
        generate: async () => {
          if ((await _0x41c46b, !_0x4fff98["open"])) throw Error("安装步骤已关闭");
          ((_0x1e1d0d = {
            yaw: _0x3be98f["yaw"],
            panX: _0x3be98f["panX"],
            panY: _0x3be98f["panY"],
            zoomScale: _0x3be98f["zoomScale"],
          }),
            _0x3be98f["resetView"]());
          let _0x4dd1b0 = [];
          for (let _0x1128d7 of _0xccf954)
            if (
              (_0x4dd1b0["push"]({
                main: _0x7274d1(_0x1128d7, 0x4b0, 0x2a8),
                detail: _0x5220e9(_0x1128d7),
              }),
              await new Promise((_0x296d99) => setTimeout(_0x296d99, 0x0)),
              !_0x4fff98["open"])
            )
              throw Error("安装步骤已关闭");
          let _0x220317 = _0xe935ca["entities"]
              ["filter"]((_0x3017c0) =>
                ["component", "panel", "face"]["includes"](_0x3017c0["type"]),
              )
              ["map"]((_0x4c9655) => _0x4c9655["id"]),
            _0x2ed2ef = { overview: _0x3be98f["measure"](_0x220317) };
          for (let _0x2c828c of _0xccf954) _0x2ed2ef[_0x2c828c["id"]] = _0x376cb8(_0x2c828c);
          return (
            (_0x4dd1b0["overview"] = _0x3be98f["render"](_0x220317, {
              width: 0x4b0,
              height: 0x2bc,
              explode: !0x0,
              labels: _0x26b4f1,
            })),
            { html: qo({ ..._0x367460, steps: _0xccf954 }, _0x4dd1b0, _0x2bc4cd, _0x2ed2ef) }
          );
        },
        legacy: (_0x4464b1) =>
          _0x2b4736 === "pdf"
            ? (window["desktop"]?.["exportDrawingPdf"]?.(_0x123cdb, _0x4464b1["html"]) ??
              Promise["reject"](Error("PDF\x20导出需要桌面工作台")))
            : (window["desktop"]?.["exportManualHtml"]?.(_0x123cdb, _0x4464b1["html"]) ??
              Promise["reject"](Error("安装步骤\x20HTML\x20导出需要桌面工作台"))),
      });
    } finally {
      ((_0x45b4cc = !0x1),
        _0x4fff98["open"]
          ? (_0x1e1d0d && Object["assign"](_0x3be98f, _0x1e1d0d), _0x4c347c())
          : _0x58d9a0());
    }
  }
  _0x4fb709["addEventListener"]("click", async (_0x50134c) => {
    let _0x5280bf = _0x50134c["target"]["closest"]("[data-action]");
    if (!_0x5280bf) return;
    let _0x14e958 = _0x5280bf["dataset"]["action"];
    try {
      if (_0x14e958 === "close") {
        _0x153dff();
        return;
      }
      if (_0x18ae15()) throw Error("工程已变化，请重新打开安装步骤");
      if (_0x14e958 === "example") {
        (_0x231860(),
          _0x2462f3(),
          _0x4fff98["close"](),
          await ct(_0x33bc84, { assetsFor: _0x88198 }));
        return;
      }
      if (_0x14e958 === "edit" || _0x14e958 === "preview") {
        (_0x231860(), (_0x23807e = _0x14e958 === "edit"), _0x19ae85());
        return;
      }
      if (_0x14e958 === "rotate") {
        (_0x231860(), _0x3be98f["rotate"](), _0x19ae85());
        return;
      }
      if (_0x14e958 === "reset") {
        (_0x231860(), _0x3be98f["resetView"](), _0x19ae85(), _0x4c347c());
        return;
      }
      if (_0x14e958 === "prev" || _0x14e958 === "next") {
        (_0x231860(),
          (_0x44bf7a += _0x14e958 === "next" ? 0x1 : -0x1),
          _0x3be98f["resetView"](),
          _0x19ae85(),
          _0x4c347c());
        return;
      }
      if (_0x14e958 === "up" || _0x14e958 === "down") {
        _0x231860();
        let _0x39a4ce = _0x44bf7a + (_0x14e958 === "up" ? -0x1 : 0x1),
          _0x4733ee = [..._0xccf954];
        (([_0x4733ee[_0x44bf7a], _0x4733ee[_0x39a4ce]] = [
          _0x4733ee[_0x39a4ce],
          _0x4733ee[_0x44bf7a],
        ]),
          jt(
            _0x4733ee,
            _0x4733ee["map"]((_0x5c378c) => _0x5c378c["id"]),
          ),
          (_0xccf954 = _0x4733ee),
          (_0x44bf7a = _0x39a4ce),
          (_0x5af824 = !0x0),
          _0x19ae85());
        return;
      }
      if (_0x14e958 === "save") {
        (_0x231860(), _0x2462f3(), _0x19ae85());
        return;
      }
      (_0x14e958 === "html" || _0x14e958 === "pdf") &&
        ((_0x5280bf["disabled"] = !0x0),
        await _0xb9eb5c(_0x14e958),
        _0x4fff98["open"] && _0x19ae85());
    } catch (_0x5f0963) {
      _0x4fff98["open"] && _0x33bc84["ui"]["message"](_0x5f0963["message"], !0x0);
      let _0x5578e8 = _0x4fb709["querySelector"]("[role=status]");
      _0x5578e8 && (_0x5578e8["textContent"] = _0x5f0963["message"]);
    } finally {
      _0x5280bf["isConnected"] && (_0x5280bf["disabled"] = !0x1);
    }
  });
  let _0x2a8572 = !0x1,
    _0x910495 = () => {},
    _0x170a99 = new ResizeObserver(() => _0x4c347c());
  _0x170a99["observe"](_0x4fff98);
  let _0xe84c89 = null;
  (_0x4fb709["addEventListener"]("pointerdown", (_0x4b7bbb) => {
    _0x4b7bbb["target"]["matches"](".manual-main\x20>\x20.manual-image") &&
      ((_0xe84c89 = {
        x: _0x4b7bbb["clientX"],
        y: _0x4b7bbb["clientY"],
        pointerId: _0x4b7bbb["pointerId"],
      }),
      _0x4fb709["setPointerCapture"](_0x4b7bbb["pointerId"]),
      _0x4b7bbb["preventDefault"]());
  }),
    _0x4fb709["addEventListener"]("pointermove", (_0x411a14) => {
      _0xe84c89 &&
        (_0x3be98f["pan"](
          _0x411a14["clientX"] - _0xe84c89["x"],
          _0x411a14["clientY"] - _0xe84c89["y"],
        ),
        (_0xe84c89["x"] = _0x411a14["clientX"]),
        (_0xe84c89["y"] = _0x411a14["clientY"]),
        _0x4c347c());
    }),
    _0x4fb709["addEventListener"]("pointerup", () => {
      _0xe84c89 = null;
    }),
    _0x4fb709["addEventListener"]("pointercancel", () => {
      _0xe84c89 = null;
    }),
    _0x4fb709["addEventListener"](
      "wheel",
      (_0x678667) => {
        _0x678667["target"]["closest"](".manual-main") &&
          (_0x678667["preventDefault"](),
          _0x3be98f["zoom"](_0x678667["deltaY"] < 0x0 ? 1.15 : 0x1 / 1.15),
          _0x4c347c());
      },
      { passive: !0x1 },
    ));
  let _0x1dea0c = _0x33bc84["on"]("project-context", () => {
    _0x4fff98["open"] && _0x4fff98["close"]();
  });
  (_0x4fff98["addEventListener"]("keydown", (_0x1791ce) => {
    _0x1791ce["key"] === "Escape" &&
      (_0x1791ce["preventDefault"](), _0x1791ce["stopPropagation"](), _0x4fff98["requestClose"]());
  }),
    _0x4fff98["addEventListener"]("cancel", (_0x3fcdc8) => {
      if (_0x2a8572)
        try {
          (_0x231860(), _0x18ae15() || _0x2462f3());
        } catch (_0x580ae6) {
          (_0x3fcdc8["preventDefault"](), _0x33bc84["ui"]["message"](_0x580ae6["message"], !0x0));
        }
    }),
    _0x4fff98["addEventListener"]("close", () => {
      (_0x1dea0c(),
        _0x170a99["disconnect"](),
        _0x910495(),
        _0x45b4cc || _0x58d9a0(),
        _0x4fff98["remove"]());
    }),
    (_0x4fff98["dataset"]["modal"] = "false"));
  let _0x2c2490 = _0x7619d6(_0x4fff98, "安装步骤");
  return (
    _0x4fff98["show"](),
    _0x2c2490 || (_0x910495 = _0x174afe(_0x4fff98, _0x3a0d77)),
    _0x3be98f["prepare"]()
      ["then"](() => {
        _0x4fff98["open"] && ((_0x2a8572 = !0x0), _0x19ae85(), _0x4c347c());
      })
      ["catch"]((_0x1d1af3) => {
        _0x4fff98["open"] &&
          (_0x33bc84["ui"]["message"]("安装步骤五金预览初始化失败：" + _0x1d1af3["message"], !0x0),
          _0x4fff98["close"]());
      }),
    _0x4fff98
  );
}
import { zlibSync as _0x357233 } from "fflate";
var ro = {
    sourceHash: "97d5279fd15deadd836120f287abad9b07a9b8ddcf368e6aa6bc24d8373c0079",
    width: 0x20,
    height: 0x20,
    rgb: "38il4Mek4Mej4Mqp4Mqp3cSi3sSg3sSg3sSh3sSh3sak3sem3sen3sWm38ep38mp38Sk4cen4cmq4MSi38ak38Wg38Sh3sGa38Wi38ik3sah4Mej38ik3sWh38Si4Mim4Min4Mio4Min4Min38em38al4Min38ak3sOf3cCX3sWf4Mel38Wl38Sj38Wk38eo38Sk38Og38Wl4Mak4Mak38aj38ak3sSg38ek4Mim3sWe3sah3sWg3sWi4cel4smp3sin38en4Mip38ip38in4Mmp4Mip4MWl38Gb3sKa38Wg4Mej38Wi4Mem4ceo4Meo4Mam38an38am38el38Wj38Wl4Mim4cmo4Mim4cmo3sah38ej38ek4Mem4Mal4Mmp3seo38mp4Mmq4Mmr4cqs4Mqq38eo38al38al38Sf38Wh38el38Oh38Kg38Of4Mam38Kg3sCc3sKf4Mak38Wh4Mam4cin4cqp4cmn4cmp38aj4Mak4cim4sqq38em38en3sen38eo4Mmr4Mmq4Mmp3sel4Meo4sqv4Men3sGa38Wg4Mek38Kc38Cc37+a4Maj38Oh3r+Y3sCb4MSh4MWh38Wk38Sd4MWf4Mil4cik38Oc38Ka4Mek4sur38em38io3sen4cqq4Mmq4Mmq38io38ak4sqs48yy38Wj38CZ38Oc38Sg38Oe4MSi38Ke38Kd4MSh3sOh38Ke4Mai4MWi38Gd38Oe38Oe38Wj4Mej4Mek4cuq4sur4sqp4Mmn4Mmq3sen38ep3sen4Mip4Mmp38ak4cmp4cqs3sSg3sOd3sKb38Wh38ek4Mmo4Mek38Sf4Mei3sSe3sOc38aj38Sf38Cc3sOf3sWe4Mej4cqr4Mmo4syt4sut38eh4Mim38el38Wk38Wm3sSk3sWk38en38Sj38Of38Wl38ah3cSc3cWd38ag4Min4Mek38ej4sur4Mml3MSb3cWf3sSh38Sf38Sh38Wh4Mei4Maj4Mek4cqq4sur38ek3cOc3cGa3sWd4Mei4MWj4Man4cen4Meo38am38an38Wm3sWg38ah38ei38ag3sWe4cim4syr48yt38el3cah3cai3cWe38el4Mmn4Min4Mmo4Mel38ah4Mmp4Mmp3sWk3sCZ3sKZ3sSe38ej4MSh38Oh38Oh4Mam38Oh3sGe3sKg3sWi4Mim38ik38il38ik4Mqp4Mmo38el38ek3sek38im3sei38ag4Mmp4Mmp4cqq38Wg38ai3sWk3cal3cSi38Og38ag38Wh38aj38Ke38Cc37+a4MWk4MOh3b+Y3sCb3sSi4cmn38il4Mil4Mmn38in4Mmn38el3sej4Mil38in38il3sWe4Mil4cqq4cmo3cKe3sOf3sOg3cOg3sOe38Od38Kb3sWg3sSg38Od4MSg4MGc4MKe4MOg3sKg3sOe3sOg38am3sWl38Of3sWh4Mmp4Mmn3saj3sWi4cam4Mqp4Mmm4Mmn4Mmo4Min38em38al38el38aj3sWk3sSg3sKc3sCZ3sOc38Wg38aj4Mio4Maj38Od38ai38Sg3sOd3sSi4Miq38am4Mam38Wm38en4Mak38Wj4Mal4cin4cur4Mim4Mmo38mo4Mio38im4Mmp4cmp38ek3saj38Sh3sSe3sOc3sKb3sWe4Min38il38ai4cqp4Mil3cSc3sSf3sOh4Men4MWk38Oi3sOh38Wl4MWj38Si38Oi38Sj3sSi3sak38in38in38al38el4Min38em3sWg3sai38ej38ei3cSc3cSd38ah3sae4Mek4suq482t38ek3cWg3cWi3cCb4MOf4MWl3sCc3b6X3sOg4MSi38Kf38Kh38Cb3MCW3sWf38ek4Min38Wf3sag38ej38Wi3sah38ij38ej3sWf38ah38eh3sek38ij4cmo4Mmp38im38el38aj3sWk3sGd38Gb4MSi38Kf3sKc38Kf4MWi38Of4MWh38Od3sag38eh4Mek4Mim4Mmm3sWe3cOc3sWd3sei38ej3sWi38Wg4Mil38ik38im4Mmp4Min38im38em4cqq4Mil3sak4Maj38Oe38Oe38ai3sOf38Sg38Sg3sSg38Wh3sSe3cSc3sag38ej38ai38ek3sWg3cOc4Mil38ik38ej3sSh4Mem4sqq4Mmp38im38in38im38im4Mim4Mmo38ak3sWh3sah38ik4Mmn38ah3cOa3sWh3cWg3cSd3sSe3sOc3MOb3sWf3sah3cSb3sSf3sSf3sSc4Mik38ej3sah3cOg4MWj4Mam3sWl3sek38em4Mek3sWg38ej38el3sSh3sWg38ag4syt4suq3sai3cWf3sai3sWf3sah3cSc3cKa3sWc3sWg3cOe3cSe38Wh3sWd38Wf4Mil38ei38ej3cOg38Ge3sCZ28GZ4Mik38ek4cmp3sah3sWf3cSc3sWf3sai4cmn4cur38el3saj38ek38im38ei38ek3cWe3cSc3sWe3sah3cWf3sWi4Mel38ah38ik4Mmn4Mim38ej38Wi4MKd4MSe3cWe38ek38ei38il38ek3cOc38Wg38ik3sek38im38in3sek38ek3sim38mo38ik4Mik3sag3sah3cWe3sai3sSf38Wh38Wi3sOf38Sg38mn4Mmn38ij3sei3sOe3sWf3cSc3sWh38ai3sSe3sSg3cKc38ai38ik38ek38im4Mel3sak3saj3sai3sak38aj4Mek3cSd3MCV3cKZ3sSf3sSe4Maj4MWh38Oe3sGd4Mmn3saf38ej38aj38Sh3cOd3cSe38Wk4Mak3sSe3cGd3cGc4Mek4MWg38aj4cim4cim4Mil38Wf4MKa38Kc38Kf38ek3sWi38Oe4MKc38Sf4Mai4Mak38ak38aj38Wj38mo3sWg3sWg3sWi4MWj4Mal4sen38Wi38Of3cCX3b+X3sKe4Mag4MSc4MWi4Mim4Mmm38ej4MOd4cGY4cKc4MOh4Mak4cmp4cio4cWi4sak4cim38em38al38in4Mmp38in38al3saj38aj4Maj4sin4cel38ag38CY3b+W3sKa38Oc4cai4MWi4MWh4Min4Mmn38ek4MSf4cSf4sak4cWj4smp4smr38Wj4sqq48us4Mam3sak38em38il4Mmp38ak3sWg38ek4MWi4MOb4cmm4Mei4cil4MSf4Mek38Ka3sKZ4Mek38Wg4cej4cmn4Mio4Mmn4cem4sio4cim4Mal4sms4cen4cin4sys4smp4cin38aj3sWg38ej38el3sWg38ei4Mik4Mak4cWg4sil4Mik4sup4smo4sqn4MOc4Mek4Mik4cmm4cim38ag4Mmo4cqs4cmp4cio4Mio4cmq4cus4Man4sqs4cin4cem4smo4cin38ah3sWe3cSc3sWg38ej4Mik38ik4cel4sio4cmo4sup4cim4cmp4Maj4cim4cmm4sqp4Mmn4Mil4Mio4Mip38al38eo38en4cqr4Mmq4Mio4cqq4Mal4Mem4Mek38aj38ek3cOc3sWg38el38ek3sag38ai38Sd4sem4cqo38ak4cin4Mek3sKb38Kb4cmn4cqq4Mmo4cmp4Mmp38ip3sen38en4Mmp4Mmq4Miq4cqr4Mio38am4cel4MWj3cOf3sSh3cOc3sWg38ik38ek3cSe3cKa38Kc4caj3sSe3sOe38ak4Mah4Mej4cmn4cuq4cqq4sur4sur38mp38mp38ip38ip4Mmq4cqr4cqs4Mmp38en38en4sal4MOg3sSg3sWg3sWd38eg38ij38ek3cSe3MGY3sOe4MKe4MOd3sSf4Mil4cuq4Mmo48yv4sur4Mej4Mmp4Mqp3smp38io38eo38ip4Mir4Mmq4Miq3sam4Meo4suw4cio38aj38ak4Mai3sah4Mim4Mmm4Mil38ek4Mmo4Mek4MSi38Of3sWi38aj4Min4Mmo4cus38ei3sWe38Wj3cWj3sal38io38en4Mmr38ip4Mip38eo3sWj4cqs48yx4Men4Mal3sWi38Wi3sOf38el4Mmn4Mim38ej4Mmn38el38Wj38Wh",
  },
  Se = 0x90,
  Le = 0x90,
  At = 0xc,
  Po = Uint32Array["from"]({ length: 0x100 }, (_0x3d86d1, _0x268fb6) => {
    let _0x210841 = _0x268fb6;
    for (let _0x116d28 = 0x0; _0x116d28 < 0x8; _0x116d28++)
      _0x210841 = _0x210841 & 0x1 ? 0xedb88320 ^ (_0x210841 >>> 0x1) : _0x210841 >>> 0x1;
    return _0x210841 >>> 0x0;
  }),
  Ct = (_0x5f42d4) =>
    Uint8Array["from"]([
      (_0x5f42d4 >>> 0x18) & 0xff,
      (_0x5f42d4 >>> 0x10) & 0xff,
      (_0x5f42d4 >>> 0x8) & 0xff,
      _0x5f42d4 & 0xff,
    ]),
  Wt = (_0x1002b7) => {
    let _0x5bb72a = new Uint8Array(
        _0x1002b7["reduce"]((_0x3820bd, _0x25ddcd) => _0x3820bd + _0x25ddcd["length"], 0x0),
      ),
      _0x3feff4 = 0x0;
    for (let _0x5c3507 of _0x1002b7)
      (_0x5bb72a["set"](_0x5c3507, _0x3feff4), (_0x3feff4 += _0x5c3507["length"]));
    return _0x5bb72a;
  },
  Lo = (_0x20985a) => {
    let _0x3146d6 = 0xffffffff;
    for (let _0x3953d3 of _0x20985a)
      _0x3146d6 = Po[(_0x3146d6 ^ _0x3953d3) & 0xff] ^ (_0x3146d6 >>> 0x8);
    return (_0x3146d6 ^ 0xffffffff) >>> 0x0;
  },
  ta = (_0x222e05, _0x1ec661) => {
    let _0x397543 = new TextEncoder()["encode"](_0x222e05),
      _0xe2aad5 = Wt([_0x397543, _0x1ec661]);
    return Wt([Ct(_0x1ec661["length"]), _0xe2aad5, Ct(Lo(_0xe2aad5))]);
  },
  Fo = (_0x2c34ec) => {
    let _0x360567 = "";
    for (let _0x586369 = 0x0; _0x586369 < _0x2c34ec["length"]; _0x586369 += 0x8000)
      _0x360567 += String["fromCharCode"](..._0x2c34ec["subarray"](_0x586369, _0x586369 + 0x8000));
    return btoa(_0x360567);
  },
  zo = (_0x560f8d) =>
    Uint8Array["from"](atob(_0x560f8d), (_0xa07b0e) => _0xa07b0e["charCodeAt"](0x0)),
  Ho = zo(ro["rgb"]),
  dt = new Map(),
  aa = new WeakMap(),
  lo = (_0x568300) => {
    let _0x3701ee = Wt([Ct(Se), Ct(Le), Uint8Array["from"]([0x8, 0x6, 0x0, 0x0, 0x0])]);
    return (
      "data:image/png;base64," +
      Fo(
        Wt([
          Uint8Array["from"]([0x89, 0x50, 0x4e, 0x47, 0xd, 0xa, 0x1a, 0xa]),
          ta("IHDR", _0x3701ee),
          ta("IDAT", _0x357233(_0x568300)),
          ta("IEND", new Uint8Array()),
        ]),
      )
    );
  },
  Bo = (_0x2a0ca1, _0x5b9c32) => {
    if (dt["has"](_0x2a0ca1)) return dt["get"](_0x2a0ca1);
    let _0x4aee4a = _0x5b9c32();
    return (
      dt["size"] >= 0x80 && dt["delete"](dt["keys"]()["next"]()["value"]),
      dt["set"](_0x2a0ca1, _0x4aee4a),
      _0x4aee4a
    );
  },
  oa = (_0x4ed0e4) => {
    let _0x5d4b1f = /^#([0-9a-f]{6})$/i["exec"](String(_0x4ed0e4 || ""));
    return _0x5d4b1f
      ? Uint8Array["from"](
          [0x0, 0x2, 0x4]["map"]((_0x140bca) =>
            parseInt(_0x5d4b1f[0x1]["slice"](_0x140bca, _0x140bca + 0x2), 0x10),
          ),
        )
      : null;
  },
  so = (_0x4b5e4f, _0x57dc3b, _0x30f21f) => {
    let _0x5cf47a = !0x1;
    for (
      let _0x544f90 = 0x0, _0x5a6607 = _0x30f21f["length"] - 0x1;
      _0x544f90 < _0x30f21f["length"];
      _0x5a6607 = _0x544f90++
    ) {
      let _0x5ccdf5 = _0x30f21f[_0x544f90],
        _0x4df376 = _0x30f21f[_0x5a6607];
      _0x5ccdf5[0x1] > _0x57dc3b != _0x4df376[0x1] > _0x57dc3b &&
        _0x4b5e4f <
          ((_0x4df376[0x0] - _0x5ccdf5[0x0]) * (_0x57dc3b - _0x5ccdf5[0x1])) /
            (_0x4df376[0x1] - _0x5ccdf5[0x1]) +
            _0x5ccdf5[0x0] &&
        (_0x5cf47a = !_0x5cf47a);
    }
    return _0x5cf47a;
  };
function Ko(_0x2bc3d7) {
  let _0x12176d = Array["from"]({ length: 0x90 }, () => []),
    _0x87c012 = _0x2bc3d7["bounds"]["minX"],
    _0x344164 = _0x2bc3d7["bounds"]["minY"],
    _0x1f6aa8 = _0x2bc3d7["bounds"]["width"],
    _0x12c0e5 = _0x2bc3d7["bounds"]["height"],
    _0x2a3c0b = (_0x2cbbb0, _0x55c1ba, _0x149191) =>
      Math["max"](
        0x0,
        Math["min"](0xb, Math["floor"](((_0x2cbbb0 - _0x55c1ba) / _0x149191) * 0xc)),
      );
  for (let _0x355482 of _0x2bc3d7["holes"] || []) {
    let _0x4cdb55 = _0x355482["map"]((_0x4b8113) => _0x4b8113[0x0]),
      _0xe8c27 = _0x355482["map"]((_0x1d0b1f) => _0x1d0b1f[0x1]);
    for (
      let _0x34ea41 = _0x2a3c0b(Math["min"](..._0xe8c27), _0x344164, _0x12c0e5);
      _0x34ea41 <= _0x2a3c0b(Math["max"](..._0xe8c27), _0x344164, _0x12c0e5);
      _0x34ea41++
    )
      for (
        let _0x2c06aa = _0x2a3c0b(Math["min"](..._0x4cdb55), _0x87c012, _0x1f6aa8);
        _0x2c06aa <= _0x2a3c0b(Math["max"](..._0x4cdb55), _0x87c012, _0x1f6aa8);
        _0x2c06aa++
      )
        _0x12176d[_0x34ea41 * 0xc + _0x2c06aa]["push"](_0x355482);
  }
  return (_0x41bc15, _0x140fb7) =>
    _0x41bc15 >= _0x87c012 &&
    _0x41bc15 <= _0x87c012 + _0x1f6aa8 &&
    _0x140fb7 >= _0x344164 &&
    _0x140fb7 <= _0x344164 + _0x12c0e5 &&
    so(_0x41bc15, _0x140fb7, _0x2bc3d7["polygon"]) &&
    !_0x12176d[
      _0x2a3c0b(_0x140fb7, _0x344164, _0x12c0e5) * 0xc + _0x2a3c0b(_0x41bc15, _0x87c012, _0x1f6aa8)
    ]["some"]((_0x4aca9f) => so(_0x41bc15, _0x140fb7, _0x4aca9f));
}
function co(_0x59bf9c, _0x4c351c) {
  let _0x163965 = _0x59bf9c["sourceRows"]?.["length"] ? _0x59bf9c["sourceRows"] : [_0x59bf9c],
    _0x2f35ed = _0x163965["flatMap"]((_0x52e4c8) => _0x52e4c8["members"] || []),
    _0x3cf5b9 = (_0x4c351c || [])["filter"](
      (_0x2145c7) =>
        _0x2145c7["kind"] === "profile" &&
        _0x2145c7["mesh"] &&
        /^[a-f0-9]{24}$/i["test"](_0x2145c7["id"]),
    ),
    _0x51dc5c = _0x2f35ed["map"]((_0x314b2a) => _0x314b2a["profileSourceId"])["find"](Boolean),
    _0x3a61c1 = _0x51dc5c
      ? _0x3cf5b9["find"]((_0x1ab839) => _0x1ab839["id"] === _0x51dc5c)
      : _0x3cf5b9["find"](
          (_0x4a94e5) => _0x4a94e5["sku"] === (_0x59bf9c["procurementCode"] || _0x59bf9c["code"]),
        );
  return _0x3a61c1
    ? {
        src: "/assets/bom/profile-thumbnails/" + _0x3a61c1["id"] + ".png",
        note: "当前型材真实网格的端面缩略图；规格以本行清单为准",
      }
    : null;
}
function mo(_0xba3cc2, _0x5f431e) {
  let _0x3cbbb7 = _0xba3cc2["sourceRows"]?.["length"] ? _0xba3cc2["sourceRows"] : [_0xba3cc2],
    _0x3463bb = _0x3cbbb7["flatMap"]((_0x540fdc) => _0x540fdc["members"] || []),
    _0x4f207e = new Map(
      (_0x5f431e["entities"] || [])["map"]((_0x5b7c22) => [_0x5b7c22["id"], _0x5b7c22]),
    ),
    _0x271ee8 = _0x3463bb["map"]((_0x4a4da7) => {
      let _0x2bf70e = _0x5f431e["definitions"]?.[_0x4a4da7["profileSourceId"]];
      if (_0x2bf70e?.["kind"] === "profile" && _0x2bf70e["meshData"]?.["parts"]?.["length"])
        return { parts: _0x2bf70e["meshData"]["parts"], key: _0x2bf70e["meshData"] };
      let _0x4b3715 = _0x4f207e["get"](_0x4a4da7["parentId"] || _0x4a4da7["id"]),
        _0x1e0661 = _0x5f431e["definitions"]?.[_0x4b3715?.["componentId"]];
      if (_0x1e0661?.["kind"] === "profile" && _0x1e0661["meshData"]?.["parts"]?.["length"])
        return { parts: _0x1e0661["meshData"]["parts"], key: _0x1e0661["meshData"] };
      let _0x48fd98 =
        _0x1e0661?.["meshData"]?.["parts"]?.[
          _0x4a4da7["partIndex"] ??
            (_0x4b3715?.["sourceAssemblyPart"] && _0x1e0661["meshData"]["parts"]["length"] === 0x1
              ? 0x0
              : -0x1)
        ];
      return _0x48fd98?.["profileSourceId"] &&
        (!_0x4a4da7["profileSourceId"] ||
          _0x48fd98["profileSourceId"] === _0x4a4da7["profileSourceId"])
        ? { parts: [_0x48fd98], key: _0x48fd98 }
        : null;
    })["find"](Boolean);
  if (!_0x271ee8) return null;
  if (aa["has"](_0x271ee8["key"])) return aa["get"](_0x271ee8["key"]);
  let _0x590d58 = (() => {
    let _0x87a7ba = _0x271ee8["parts"],
      _0x17f4cc = 0x1 / 0x0,
      _0x31d071 = -0x1 / 0x0,
      _0x3b9144 = 0x1 / 0x0,
      _0x30eb26 = -0x1 / 0x0;
    for (let _0x2b937c of _0x87a7ba)
      for (
        let _0x423b38 = 0x0;
        _0x423b38 + 0x2 < (_0x2b937c["positions"]?.["length"] || 0x0);
        _0x423b38 += 0x3
      ) {
        let _0x46190d = _0x2b937c["positions"][_0x423b38],
          _0x2cd74d = _0x2b937c["positions"][_0x423b38 + 0x1];
        ((_0x17f4cc = Math["min"](_0x17f4cc, _0x46190d)),
          (_0x31d071 = Math["max"](_0x31d071, _0x46190d)),
          (_0x3b9144 = Math["min"](_0x3b9144, _0x2cd74d)),
          (_0x30eb26 = Math["max"](_0x30eb26, _0x2cd74d)));
      }
    if (
      ![_0x17f4cc, _0x31d071, _0x3b9144, _0x30eb26]["every"](Number["isFinite"]) ||
      _0x31d071 - _0x17f4cc < 0.01 ||
      _0x30eb26 - _0x3b9144 < 0.01
    )
      return null;
    let _0x1f41d0 = Math["min"](
        (Se - At * 0x2) / (_0x31d071 - _0x17f4cc),
        (Le - At * 0x2) / (_0x30eb26 - _0x3b9144),
      ),
      _0x3b72b7 = (Se - (_0x31d071 - _0x17f4cc) * _0x1f41d0) / 0x2,
      _0x1dcea1 = (Le - (_0x30eb26 - _0x3b9144) * _0x1f41d0) / 0x2,
      _0x8495a = new Uint8Array(Se * Le),
      _0x5d5957 = (_0x400a9a, _0x5c03c2) => [
        (_0x400a9a - _0x17f4cc) * _0x1f41d0 + _0x3b72b7,
        (_0x5c03c2 - _0x3b9144) * _0x1f41d0 + _0x1dcea1,
      ];
    for (let _0x3f50d7 of _0x87a7ba) {
      let _0x34a9c2 = _0x3f50d7["positions"] || [],
        _0x313c21 = _0x3f50d7["indices"] || [];
      for (let _0x5205fa = 0x0; _0x5205fa + 0x2 < _0x313c21["length"]; _0x5205fa += 0x3) {
        let _0x4cb4da = _0x313c21[_0x5205fa] * 0x3,
          _0x57557f = _0x313c21[_0x5205fa + 0x1] * 0x3,
          _0x21d4a2 = _0x313c21[_0x5205fa + 0x2] * 0x3;
        if (_0x21d4a2 + 0x1 >= _0x34a9c2["length"]) continue;
        let _0x7fb665 = _0x5d5957(_0x34a9c2[_0x4cb4da], _0x34a9c2[_0x4cb4da + 0x1]),
          _0x1d2167 = _0x5d5957(_0x34a9c2[_0x57557f], _0x34a9c2[_0x57557f + 0x1]),
          _0x1bd9c6 = _0x5d5957(_0x34a9c2[_0x21d4a2], _0x34a9c2[_0x21d4a2 + 0x1]),
          _0x1fe493 =
            (_0x1d2167[0x0] - _0x7fb665[0x0]) * (_0x1bd9c6[0x1] - _0x7fb665[0x1]) -
            (_0x1d2167[0x1] - _0x7fb665[0x1]) * (_0x1bd9c6[0x0] - _0x7fb665[0x0]);
        if (Math["abs"](_0x1fe493) < 0.01) continue;
        let _0x21533b = Math["max"](
            0x0,
            Math["floor"](Math["min"](_0x7fb665[0x0], _0x1d2167[0x0], _0x1bd9c6[0x0])),
          ),
          _0x425167 = Math["min"](
            Se - 0x1,
            Math["ceil"](Math["max"](_0x7fb665[0x0], _0x1d2167[0x0], _0x1bd9c6[0x0])),
          ),
          _0x3aa076 = Math["max"](
            0x0,
            Math["floor"](Math["min"](_0x7fb665[0x1], _0x1d2167[0x1], _0x1bd9c6[0x1])),
          ),
          _0x23d437 = Math["min"](
            Le - 0x1,
            Math["ceil"](Math["max"](_0x7fb665[0x1], _0x1d2167[0x1], _0x1bd9c6[0x1])),
          );
        for (let _0x232d7c = _0x3aa076; _0x232d7c <= _0x23d437; _0x232d7c++)
          for (let _0x256b9f = _0x21533b; _0x256b9f <= _0x425167; _0x256b9f++) {
            let _0x162689 = _0x256b9f + 0.5,
              _0x580280 = _0x232d7c + 0.5,
              _0x574f09 =
                ((_0x1d2167[0x0] - _0x7fb665[0x0]) * (_0x580280 - _0x7fb665[0x1]) -
                  (_0x1d2167[0x1] - _0x7fb665[0x1]) * (_0x162689 - _0x7fb665[0x0])) /
                _0x1fe493,
              _0x40f72e =
                ((_0x1bd9c6[0x0] - _0x1d2167[0x0]) * (_0x580280 - _0x1d2167[0x1]) -
                  (_0x1bd9c6[0x1] - _0x1d2167[0x1]) * (_0x162689 - _0x1d2167[0x0])) /
                _0x1fe493,
              _0x323709 =
                ((_0x7fb665[0x0] - _0x1bd9c6[0x0]) * (_0x580280 - _0x1bd9c6[0x1]) -
                  (_0x7fb665[0x1] - _0x1bd9c6[0x1]) * (_0x162689 - _0x1bd9c6[0x0])) /
                _0x1fe493;
            _0x574f09 >= -0.00001 &&
              _0x40f72e >= -0.00001 &&
              _0x323709 >= -0.00001 &&
              (_0x8495a[_0x232d7c * Se + _0x256b9f] = 0x1);
          }
      }
    }
    if (!_0x8495a["some"](Boolean)) return null;
    let _0x4bb7d9 = new Uint8Array((Se * 0x4 + 0x1) * Le),
      _0x594743 = Se * 0x4 + 0x1;
    for (let _0x390221 = 0x0; _0x390221 < Le; _0x390221++) {
      _0x4bb7d9[_0x390221 * _0x594743] = 0x0;
      for (let _0x34e810 = 0x0; _0x34e810 < Se; _0x34e810++) {
        let _0x2b4a1a = _0x390221 * Se + _0x34e810,
          _0x21a3fa = _0x390221 * _0x594743 + 0x1 + _0x34e810 * 0x4,
          _0xb17447 =
            _0x8495a[_0x2b4a1a] &&
            (_0x34e810 === 0x0 ||
              _0x390221 === 0x0 ||
              _0x34e810 === Se - 0x1 ||
              _0x390221 === Le - 0x1 ||
              !_0x8495a[_0x2b4a1a - 0x1] ||
              !_0x8495a[_0x2b4a1a + 0x1] ||
              !_0x8495a[_0x2b4a1a - Se] ||
              !_0x8495a[_0x2b4a1a + Se]),
          _0x4ef520 = _0x8495a[_0x2b4a1a] ? (_0xb17447 ? 0x5c : 0xc6) : 0xff;
        ((_0x4bb7d9[_0x21a3fa] = _0x4ef520),
          (_0x4bb7d9[_0x21a3fa + 0x1] = _0x4ef520),
          (_0x4bb7d9[_0x21a3fa + 0x2] = _0x4ef520),
          (_0x4bb7d9[_0x21a3fa + 0x3] = 0xff));
      }
    }
    return { src: lo(_0x4bb7d9), note: "按当前型材真实截面网格生成缩略图；规格以本行清单为准" };
  })();
  return (aa["set"](_0x271ee8["key"], _0x590d58), _0x590d58);
}
function po(_0x402162, _0x4effeb, _0x5903b9) {
  let _0x174829 = _0x402162["sourceRows"]?.["length"] ? _0x402162["sourceRows"] : [_0x402162],
    _0x319fef = _0x174829["flatMap"]((_0x522da3) =>
      (_0x522da3["members"] || [])["map"]((_0x500d3c) => _0x500d3c["id"]),
    ),
    _0x20e309 = _0x319fef["map"]((_0x56b47f) => _0x4effeb["get"](_0x56b47f))["find"](Boolean);
  if (
    (!_0x20e309?.["polygon"]?.["length"] || !_0x20e309["bounds"]) &&
    Array["isArray"](_0x402162["boardSizeMm"]) &&
    _0x402162["boardSizeMm"]["length"] >= 0x2 &&
    _0x402162["boardSizeMm"][0x0] > 0x0 &&
    _0x402162["boardSizeMm"][0x1] > 0x0
  ) {
    let _0xcd85c1 = _0x402162["boardSizeMm"][0x0],
      _0x55aa1e = _0x402162["boardSizeMm"][0x1],
      _0x521745 = _0x402162["boardSizeMm"][0x2] || 0x12,
      _0x555437 = String(_0x402162["material"] || ""),
      _0x509b46 =
        _0x5903b9?.["entities"]?.["find"]((_0x213318) => _0x319fef["includes"](_0x213318["id"]))?.[
          "materialId"
        ] || (/亚克力|透明|长虹/["test"](_0x555437) ? "acrylic-clear" : "marine-plywood");
    _0x20e309 = {
      polygon: [
        [0x0, 0x0],
        [_0xcd85c1, 0x0],
        [_0xcd85c1, _0x55aa1e],
        [0x0, _0x55aa1e],
      ],
      bounds: { minX: 0x0, minY: 0x0, width: _0xcd85c1, height: _0x55aa1e },
      holes: [],
      materialId: _0x509b46,
      thickness: _0x521745,
    };
  }
  if (
    !_0x20e309?.["polygon"]?.["length"] ||
    !_0x20e309["bounds"] ||
    !Number["isFinite"](_0x20e309["bounds"]["width"]) ||
    !Number["isFinite"](_0x20e309["bounds"]["height"]) ||
    _0x20e309["bounds"]["width"] <= 0x0 ||
    _0x20e309["bounds"]["height"] <= 0x0
  )
    return null;
  let _0x5029ab =
      _0x5903b9["materials"]?.[_0x20e309["materialId"]] || _0x5a7b0f[_0x20e309["materialId"]] || {},
    _0x52778b = _0x5029ab["baseMaterialId"] || _0x20e309["baseMaterialId"],
    _0x8a3cd2 = _0x52778b === "marine-plywood" || _0x20e309["materialId"] === "marine-plywood",
    _0x21f92c = _0x53562a(_0x5029ab) || _0x53562a({ id: _0x20e309["materialId"] }),
    _0x2d9135 =
      oa(_0x20e309["color"]) ||
      oa(_0x5029ab["color"]) ||
      oa(_0x8a3cd2 ? "#ffffff" : "#d9eef5") ||
      Uint8Array["from"]([0xd9, 0xee, 0xf5]),
    _0x5932a7 =
      _0x52778b === "acrylic-clear" ||
      _0x20e309["materialId"] === "acrylic-clear" ||
      _0x20e309["materialId"] === "acrylic" ||
      !!_0x21f92c,
    _0x36b58b = Number["isFinite"](_0x5029ab["opacity"])
      ? Math["max"](0x0, Math["min"](0x1, _0x5029ab["opacity"]))
      : _0x5932a7
        ? 0.42
        : 0x1,
    _0x493bc3 = _0x20e309["thickness"] || _0x402162["boardSizeMm"]?.[0x2] || 0xc,
    _0x528c19 = JSON["stringify"]([
      _0x20e309["polygon"],
      _0x20e309["holes"],
      _0x20e309["bounds"],
      _0x493bc3,
      [..._0x2d9135],
      _0x36b58b,
      _0x8a3cd2,
      _0x21f92c,
    ]);
  return Bo(_0x528c19, () => {
    let _0x1df62e = Ko(_0x20e309),
      _0x1adb69 = (_0x215288) => {
        let _0x507051 = _0x215288[0x0] - _0x20e309["bounds"]["minX"],
          _0x5d90f3 = _0x215288[0x1] - _0x20e309["bounds"]["minY"];
        return [_0x507051 - 0.34 * _0x5d90f3, 0.12 * _0x507051 + 0.58 * _0x5d90f3];
      },
      _0xf97047 = _0x20e309["polygon"]["map"](_0x1adb69),
      _0x19668b = Math["min"](..._0xf97047["map"]((_0x444853) => _0x444853[0x0])),
      _0x590f1b = Math["max"](..._0xf97047["map"]((_0x20c4a1) => _0x20c4a1[0x0])),
      _0x1df7b0 = Math["min"](..._0xf97047["map"]((_0x189a3f) => _0x189a3f[0x1])),
      _0x280e81 = Math["max"](..._0xf97047["map"]((_0x28706d) => _0x28706d[0x1])),
      _0x571dbf = Math["min"](
        (Se - 0x2 * At) / (_0x590f1b - _0x19668b),
        (Le - 0x2 * At - 0x8) / (_0x280e81 - _0x1df7b0),
      ),
      _0x211a8e = Math["max"](0x5, Math["min"](0xc, _0x493bc3 * _0x571dbf * 0.7)),
      _0x2ff888 = (Se - (_0x590f1b - _0x19668b) * _0x571dbf) / 0x2,
      _0x581b2b = (Le - (_0x280e81 - _0x1df7b0) * _0x571dbf - _0x211a8e) / 0x2,
      _0x140de6 = 0.58 + 0.34 * 0.12,
      _0x3b519b = new Uint8Array(Se * Le),
      _0xd5f9cf = new Uint8Array(Se * Le),
      _0x2af49c = (_0x3a5051, _0x1726a6, _0x119cfd) => {
        let _0xf65ff9 = (_0x3a5051 + 0.5 - _0x2ff888) / _0x571dbf + _0x19668b,
          _0x2139ff = (_0x1726a6 + 0.5 - _0x581b2b - _0x119cfd) / _0x571dbf + _0x1df7b0,
          _0x59ca9d = (0.58 * _0xf65ff9 + 0.34 * _0x2139ff) / _0x140de6,
          _0x105540 = (-0.12 * _0xf65ff9 + _0x2139ff) / _0x140de6;
        return [
          _0x59ca9d + _0x20e309["bounds"]["minX"],
          _0x105540 + _0x20e309["bounds"]["minY"],
          _0x59ca9d,
          _0x105540,
        ];
      };
    for (let _0x37496f = 0x0; _0x37496f < Le; _0x37496f++)
      for (let _0x12380f = 0x0; _0x12380f < Se; _0x12380f++) {
        let _0x26eef9 = _0x37496f * Se + _0x12380f,
          _0x163b89 = _0x2af49c(_0x12380f, _0x37496f, 0x0);
        if (
          ((_0x3b519b[_0x26eef9] = _0x1df62e(_0x163b89[0x0], _0x163b89[0x1]) ? 0x1 : 0x0),
          !_0x3b519b[_0x26eef9])
        ) {
          let _0xdc1036 = _0x2af49c(_0x12380f, _0x37496f, _0x211a8e);
          _0xd5f9cf[_0x26eef9] = _0x1df62e(_0xdc1036[0x0], _0xdc1036[0x1]) ? 0x1 : 0x0;
        }
      }
    let _0x49bba9 = new Uint8Array((Se * 0x4 + 0x1) * Le),
      _0x4b6b96 = Se * 0x4 + 0x1;
    for (let _0x2d5373 = 0x0; _0x2d5373 < Le; _0x2d5373++) {
      _0x49bba9[_0x2d5373 * _0x4b6b96] = 0x0;
      for (let _0x44a14b = 0x0; _0x44a14b < Se; _0x44a14b++) {
        let _0x4fb56e = _0x2d5373 * Se + _0x44a14b,
          _0x532c8a = _0x2d5373 * _0x4b6b96 + 0x1 + _0x44a14b * 0x4,
          _0x13a06c = _0x3b519b[_0x4fb56e],
          _0x5a3b3f =
            _0x13a06c &&
            (_0x44a14b === 0x0 ||
              _0x2d5373 === 0x0 ||
              _0x44a14b === Se - 0x1 ||
              _0x2d5373 === Le - 0x1 ||
              !_0x3b519b[_0x4fb56e - 0x1] ||
              !_0x3b519b[_0x4fb56e + 0x1] ||
              !_0x3b519b[_0x4fb56e - Se] ||
              !_0x3b519b[_0x4fb56e + Se]),
          _0x44beac = _0x13a06c ? _0x2af49c(_0x44a14b, _0x2d5373, 0x0) : null,
          _0x5974d8 =
            _0x8a3cd2 && _0x44beac
              ? ((Math["floor"]((_0x44beac[0x3] / _0x20e309["bounds"]["height"]) * 0x1f) & 0x1f) *
                  0x20 +
                  (Math["floor"]((_0x44beac[0x2] / _0x20e309["bounds"]["width"]) * 0x1f) & 0x1f)) *
                0x3
              : 0x0,
          _0x515a05 =
            _0x36b58b < 0x1 &&
            (Math["floor"](_0x44a14b / 0x9) + Math["floor"](_0x2d5373 / 0x9)) % 0x2
              ? 0xf1
              : 0xff,
          _0x258dc6 =
            _0x21f92c && _0x44beac ? (_0x21f92c === "x" ? _0x44beac[0x3] : _0x44beac[0x2]) : 0x0,
          _0x8ba7b = _0x21f92c
            ? Math["max"](
                0x7,
                (_0x21f92c === "x" ? _0x20e309["bounds"]["height"] : _0x20e309["bounds"]["width"]) /
                  0x18,
              )
            : 0x1,
          _0x36d6ba =
            _0x21f92c && _0x13a06c
              ? Math["pow"](
                  Math["max"](0x0, Math["cos"]((_0x258dc6 / _0x8ba7b) * Math["PI"] * 0x2)),
                  0x2,
                )
              : 0x0;
        for (let _0x4e7653 = 0x0; _0x4e7653 < 0x3; _0x4e7653++) {
          let _0x2bcad4 =
            _0x8a3cd2 && _0x13a06c
              ? (Ho[_0x5974d8 + _0x4e7653] * _0x2d9135[_0x4e7653]) / 0xff
              : _0x21f92c
                ? _0x2d9135[_0x4e7653] * (0.78 + 0.22 * _0x36d6ba)
                : _0x2d9135[_0x4e7653];
          _0x49bba9[_0x532c8a + _0x4e7653] = _0x13a06c
            ? Math["round"](
                _0x5a3b3f
                  ? _0x2bcad4 * 0.68
                  : _0x2bcad4 * _0x36b58b + _0x515a05 * (0x1 - _0x36b58b),
              )
            : _0xd5f9cf[_0x4fb56e]
              ? Math["round"](_0x2d9135[_0x4e7653] * 0.62)
              : 0xff;
        }
        _0x49bba9[_0x532c8a + 0x3] = 0xff;
      }
    }
    return {
      src: lo(_0x49bba9),
      note: "按当前板件斜视轮廓、板厚和材质生成缩略图；加工孔位以图纸为准",
    };
  });
}
var qt = (_0x1c5b19) =>
  String(_0x1c5b19)
    ["replace"](/[\\/:*?"<>|\x00-\x1f]/g, "_")
    ["replace"](/\.dxf$/i, "")
    ["slice"](0x0, 0xb0) + ".dxf";
function bo(_0x94c157) {
  if (
    !/^S\d{3,}$/["test"](_0x94c157?.["id"]) ||
    _0x94c157["id"]["length"] > 0x20 ||
    !Number["isFinite"](_0x94c157["thickness"]) ||
    _0x94c157["thickness"] <= 0x0 ||
    typeof _0x94c157["material"] != "string"
  )
    throw Error("原片命名信息无效");
  let _0x6e030b =
      _0x94c157["material"]
        ["replace"](/^板材\s*·\s*/, "")
        ["replace"](/^亚克力\s*·\s*透明$/, "透明亚克力")
        ["replace"](/^亚克力\s*·\s*直纹透明.*$/, "直纹透明亚克力")
        ["trim"]() || "板材",
    _0x8a0e73 = String(_0x94c157["thickness"]),
    _0x5f39c8 = _0x94c157["placements"]?.["some"](
      (_0x267fa0) => _0x267fa0["board"]["missingFastenerHoles"],
    )
      ? "整板排版图-未含固定件孔"
      : "整板排版图";
  return qt(
    _0x94c157["id"] +
      "-" +
      _0x6e030b["slice"](
        0x0,
        0xb0 - _0x94c157["id"]["length"] - _0x8a0e73["length"] - _0x5f39c8["length"] - 0x3,
      ) +
      _0x8a0e73 +
      "mm" +
      _0x5f39c8,
  );
}
function ho(_0x534805) {
  let _0x12c335 = new Set();
  return _0x534805["sheets"]["map"]((_0x1830ec) => {
    let _0x5b101f = bo(_0x1830ec);
    if (_0x12c335["has"](_0x5b101f)) throw Error("原片\x20DXF\x20文件名重复：" + _0x5b101f);
    return (_0x12c335["add"](_0x5b101f), { name: _0x5b101f, data: _0x58cc00(_0x1830ec) });
  });
}
var Ot = {
    "drawer-threeway-kit:USER-CUBE-2020": "drawer-cube-2020.png",
    "cube-connector-kit:USER-CUBE-2020": "drawer-cube-2020.png",
    "drawer-shelf-support-kit:SHELF-SUPPORT-2020": "drawer-shelf-support-2020.png",
    "shelf-support-kit:SHELF-SUPPORT-2020": "drawer-shelf-support-2020.png",
    "shelf-support-kit:SHELF-SUPPORT-3030": "drawer-shelf-support-3030.png",
    "shelf-support-kit:SHELF-SUPPORT-4040": "drawer-shelf-support-4040.png",
    "drawer-rail-t-nut:T-NUT-M4-cabinet-30": "drawer-rail-t-nut-m4-30.png",
    "board-fastener-kit:BOARD-L-KIT-2020": "board-l-kit-2020.png",
    "board-fastener-kit:BOARD-L-KIT-3030": "board-l-kit-3030.png",
    "board-fastener-kit:BOARD-L-KIT-4040": "board-l-kit-4040.png",
    "slider-kit:SLIDER-KIT-3030": "slider-kit-3030.png",
    "slider-kit:SLIDER-KIT-4040": "slider-kit-4040.png",
  },
  Dt = {};
function Gn(_0x4ae55c) {
  let _0x1d3b95 = new Map();
  for (let _0xf3eca6 of _0x4ae55c["entities"]) {
    if (["line", "curve", "guide", "dimension"]["includes"](_0xf3eca6["type"])) continue;
    let _0x42ebe0 = _0x4ae55c["definitions"][_0xf3eca6["componentId"]],
      _0x1d87fb = (_0xf3eca6["scale"] || [0x1, 0x1, 0x1])["map"](Math["abs"]),
      _0x394d22 = _0xf3eca6["length"] === void 0x0 ? "" : _0xf3eca6["length"],
      _0x53d926 =
        _0xf3eca6["type"] === "face"
          ? [
              Math["max"](..._0xf3eca6["polygon"]["map"]((_0x4d54fa) => _0x4d54fa[0x0])) -
                Math["min"](..._0xf3eca6["polygon"]["map"]((_0x23eb3b) => _0x23eb3b[0x0])),
              Math["max"](..._0xf3eca6["polygon"]["map"]((_0x3fbeac) => _0x3fbeac[0x1])) -
                Math["min"](..._0xf3eca6["polygon"]["map"]((_0x386854) => _0x386854[0x1])),
              Math["abs"](_0xf3eca6["depth"]),
            ]
          : null,
      _0x34f08a =
        _0x53d926 ||
        _0xf3eca6["size"] ||
        (_0x394d22 === "" ? _0x42ebe0?.["bounds"]?.["size"] : null),
      _0x4abaae = _0x34f08a?.["map"]((_0x1cafa5, _0x2e95a7) => _0x1cafa5 * _0x1d87fb[_0x2e95a7]),
      _0x4b3952 =
        _0xf3eca6["type"] === "face"
          ? JSON["stringify"]({
              polygon: _0xf3eca6["polygon"]["map"]((_0x5579b7) =>
                _0x5579b7["map"]((_0x51cce7, _0x30f912) => _0x51cce7 * _0x1d87fb[_0x30f912]),
              ),
              holes: (_0xf3eca6["holes"] || [])["map"]((_0x2dd67c) =>
                _0x2dd67c["map"]((_0x16f14a) =>
                  _0x16f14a["map"]((_0x412092, _0x355b36) => _0x412092 * _0x1d87fb[_0x355b36]),
                ),
              ),
            })
          : "",
      _0x425f8a = [
        _0xf3eca6["componentId"] || _0xf3eca6["type"],
        _0x394d22,
        _0x4abaae?.["join"]("x"),
        _0x4b3952,
      ]["join"]("|");
    (_0x1d3b95["has"](_0x425f8a) ||
      _0x1d3b95["set"](_0x425f8a, {
        name: _0x42ebe0?.["name"] || _0xf3eca6["name"],
        sku: _0x42ebe0?.["sku"] || "",
        length: _0x394d22,
        size:
          _0x4abaae?.["map"]((_0x386f64) => Number(_0x386f64["toFixed"](0x1)))["join"](
            "\x20×\x20",
          ) || "",
        quantity: 0x0,
      }),
      _0x1d3b95["get"](_0x425f8a)["quantity"]++);
  }
  return [
    ..._0x1d3b95["values"](),
    ..._0xb22ab0(_0x4ae55c)["map"]((_0x3cf402) => ({
      name:
        _0x3cf402["role"] === "clip"
          ? "连接加工配套\x20·\x20弹性扣件\x20" + _0x3cf402["sku"]
          : "连接加工配套\x20·\x20" +
            (_0x3cf402["standard"] === "无头全牙紧定螺丝"
              ? "全牙螺杆"
              : _0x3cf402["standard"] === "DIN\x20912"
                ? "杯头螺丝\x20DIN\x20912"
                : _0x3cf402["standard"] === "ISO\x207380-1"
                  ? "半圆头螺丝\x20ISO\x207380-1"
                  : "螺丝\x20" + _0x3cf402["standard"]) +
            "\x20" +
            _0x3cf402["thread"] +
            "×" +
            _0x3cf402["lengthMm"],
      sku: _0x3cf402["sku"],
      length: _0x3cf402["role"] === "screw" ? _0x3cf402["lengthMm"] : "",
      size: "",
      quantity: _0x3cf402["quantity"],
    })),
  ];
}
function xt(_0x19c702, _0x392b3a) {
  let _0x53f11a = _0x13438d(_0x19c702),
    _0x47f1c1 =
      _0x53f11a["boards"]["find"]((_0x138d5a) => _0x138d5a["id"] === _0x392b3a) ||
      _0x53f11a["boards"]["find"]((_0x2aee09) => _0x2aee09["entityId"] === _0x392b3a);
  if (!_0x47f1c1)
    throw Error(
      [..._0x53f11a["issues"], ..._0x53f11a["pendingMaterials"]]["find"](
        (_0x3fcdfd) => _0x3fcdfd["id"] === _0x392b3a || _0x3fcdfd["entityId"] === _0x392b3a,
      )?.["reason"] || "所选板件未通过生产预检",
    );
  return _0x47f1c1;
}
function Yn(_0x48f5b6) {
  if (!_0x48f5b6?.["sheets"]?.["length"]) throw Error("当前工程没有可导出的原片");
  return _0x3ce966(
    Object["fromEntries"]([
      ...ho(_0x48f5b6)["map"](({ name: _0x1e37ac, data: _0x3f83db }) => [
        _0x1e37ac,
        _0x1e757f(_0x3f83db),
      ]),
      ...(_0x48f5b6["unplaced"]?.["length"]
        ? [
            [
              "未排板件.txt",
              _0x1e757f(
                _0x48f5b6["unplaced"]
                  ["map"](
                    (_0x5b936f) =>
                      (_0x5b936f["board"]?.["partNumber"] || _0x5b936f["id"]) +
                      "\x20" +
                      (_0x5b936f["board"]?.["name"] || "") +
                      "：" +
                      _0x5b936f["reason"]["replaceAll"](
                        _0x5b936f["id"],
                        _0x5b936f["board"]?.["partNumber"] || _0x5b936f["id"],
                      ),
                  )
                  ["join"]("\x0a"),
              ),
            ],
          ]
        : []),
    ]),
  );
}
function Xo(
  _0x18850e,
  _0x4b5145,
  _0x86b38b,
  {
    recipes: _0x1ae5a9,
    installedConnectionStatus: _0x352eb6,
    preparedBoards: _0x5e4136 = [],
    allowEmpty: _0x4aacad = !0x1,
    includeZip: _0x42fe31 = !0x0,
  } = {},
) {
  if (!["all", "metal", "board"]["includes"](_0x86b38b)) throw Error("CAD\x20导出范围无效");
  _0x86b38b !== "board" && _0x367365(_0x18850e);
  let _0x352800 = _0x4b5145["rows"]["filter"]((_0x13572c) =>
      _0x86b38b === "all"
        ? ["profiles", "boards"]["includes"](_0x13572c["section"])
        : _0x13572c["section"] === (_0x86b38b === "metal" ? "profiles" : "boards"),
    ),
    _0x21f328 =
      _0x86b38b === "board" ? null : _0x3a3d6c(_0x18850e, _0x4b5145, { recipes: _0x1ae5a9 }),
    _0x14a0eb = new Map(
      (_0x21f328?.["entries"] || [])["map"]((_0xb1bb86) => [_0xb1bb86["member"]["id"], _0xb1bb86]),
    ),
    _0x224975 = _0x352800["some"]((_0x47e4f9) => _0x47e4f9["section"] === "boards")
      ? _0x13438d(_0x18850e)
      : null,
    _0xef5be5 = new Map(_0x5e4136["map"]((_0x3b5f98) => [_0x3b5f98["id"], _0x3b5f98])),
    _0x57d7a1 = new Map(
      (_0x224975?.["issues"] || [])["map"]((_0x742528) => [_0x742528["id"], _0x742528["reason"]]),
    ),
    _0x15b166 = {},
    _0x55d828 = [],
    _0x502dad = [],
    _0x1303c4 = new Set(),
    _0x2dd3a7 = [],
    _0x1276a5 = 0x0,
    _0x159c24 = 0x0,
    _0x480688 = 0x0;
  for (let _0x4514a7 of _0x352800) {
    if (_0x4514a7["members"]["length"] !== _0x4514a7["quantity"])
      throw Error("位置\x20" + _0x4514a7["position"] + "\x20的逐件编号与数量不一致");
    for (let [_0x4fe3c9, _0x1900b2] of _0x4514a7["members"]["entries"]()) {
      if (_0x1303c4["has"](_0x1900b2["id"])) throw Error("型材或板件成员重复：" + _0x1900b2["id"]);
      _0x1303c4["add"](_0x1900b2["id"]);
      let _0x24b5d8 = _0x14a0eb["get"](_0x1900b2["id"]);
      if (_0x4514a7["section"] === "profiles" && !_0x24b5d8?.["includeDrawing"]) {
        if (!_0x24b5d8) throw Error("型材\x20" + _0x1900b2["id"] + "\x20不在全工程收集结果中");
        (_0x24b5d8["status"] === "仅攻丝" ? _0x159c24++ : _0x480688++,
          _0x24b5d8["pending"] &&
            _0x502dad["push"](
              (_0x1900b2["partNumber"] || _0x1900b2["id"]) +
                "：抽屉参考型材攻丝有效深度及孔位未核实，未出图",
            ));
        let _0x571d72 =
            _0x4514a7["procurementSpec"] || _0x4514a7["stockName"] || _0x4514a7["name"] || "铝型材",
          _0x67da53 = Number["isFinite"](_0x4514a7["lengthMm"])
            ? Number(_0x4514a7["lengthMm"]["toFixed"](0x1)) + "\x20mm"
            : "—",
          _0x374122 = _0x4514a7["machiningPlan"] || _0x24b5d8["status"] || "无加工";
        _0x2dd3a7["push"]([
          _0x4514a7["position"],
          _0x1900b2["partNumber"] || _0x1900b2["id"],
          _0x571d72,
          _0x4514a7["material"] || "铝本色",
          _0x67da53,
          _0x24b5d8["pending"] ? "仅攻丝（待核实，未出图）" : _0x24b5d8["status"],
          _0x374122,
          "无需加工图",
        ]);
        continue;
      }
      let _0x3fb8c6 = String(
          _0x4514a7["section"] === "boards"
            ? _0x224975?.["boards"]["find"](
                (_0xe1318c) =>
                  _0xe1318c["id"] === _0x1900b2["id"] || _0xe1318c["entityId"] === _0x1900b2["id"],
              )?.["partNumber"] ||
                _0x1900b2["partNumber"] ||
                _0x1900b2["id"]
            : _0x1900b2["partNumber"] || _0x1900b2["id"],
        )["replace"](/[\\/:*?"<>|]/g, "_"),
        _0x5a7467 =
          (_0x4514a7["section"] === "profiles" ? "型材" : "板件") +
          "/" +
          String(_0x4514a7["position"])["replace"](/[\\/:*?"<>|]/g, "_") +
          "-" +
          (_0x4fe3c9 + 0x1) +
          "-" +
          _0x3fb8c6 +
          ".dxf",
        _0x58aee6 =
          _0x4514a7["kind"] === "drawer-profile"
            ? "抽屉参考型材攻丝有效深度及孔位未核实"
            : _0x57d7a1["get"](_0x1900b2["id"]);
      if (_0x4514a7["section"] === "profiles" && !_0x58aee6 && _0x352eb6) {
        for (let _0xd408e5 of _0x18850e["connections"] || [])
          if (
            _0xd408e5["machining"]?.["some"](
              (_0x27e4fd) => _0x27e4fd["ownerEntityId"] === _0x1900b2["id"],
            )
          ) {
            let _0x49e808 = _0x352eb6(_0x18850e, _0xd408e5);
            if (_0x49e808["state"] !== "valid")
              throw Error(
                "连接加工\x20" +
                  _0xd408e5["id"] +
                  "\x20已失效：" +
                  (_0x49e808["reason"] || "加工数据未就绪"),
              );
          }
      }
      let _0x3b220e =
        _0x4514a7["section"] === "boards" && !_0x58aee6
          ? _0xef5be5["get"](_0x1900b2["id"]) || xt(_0x18850e, _0x1900b2["id"])
          : null;
      if (
        _0x3b220e?.["cutting"]?.["source"] === "verified-wood-drawer" &&
        !_0x3b220e["preparedMachining"]
      )
        throw Error(
          "板件\x20" +
            (_0x1900b2["partNumber"] || _0x1900b2["id"]) +
            "\x20加工轮廓未准备，已停止批量\x20CAD\x20导出",
        );
      let _0x2b6589 =
          _0x4514a7["section"] === "profiles"
            ? _0x58aee6
              ? _0x16b737(_0x4604b2(_0x18850e, _0x4514a7, _0x1900b2["id"]), {
                  referenceReason: _0x58aee6,
                })
              : _0x16b737(_0x24b5d8["data"])
            : _0x58aee6
              ? _0x4643d2(_0x18850e, _0x1900b2, _0x58aee6)
              : _0x2442bc(_0x3b220e),
        _0x2fedcd = !!_0x3b220e?.["missingFastenerHoles"],
        _0x1cbb28 =
          (_0x58aee6
            ? "待核对设计参考-不可投产"
            : _0x2fedcd
              ? "轮廓DXF-未含固定件孔"
              : "生产就绪") +
          "/" +
          _0x5a7467;
      if (Object["hasOwn"](_0x15b166, _0x1cbb28)) throw Error("CAD\x20文件名重复：" + _0x1cbb28);
      let _0x144a50 =
          _0x4514a7["section"] === "profiles"
            ? _0x4514a7["procurementSpec"] ||
              _0x4514a7["stockName"] ||
              _0x4514a7["name"] ||
              "铝型材"
            : _0x4514a7["name"] || "板件",
        _0x12e143 =
          _0x4514a7["section"] === "profiles" && Number["isFinite"](_0x4514a7["lengthMm"])
            ? Number(_0x4514a7["lengthMm"]["toFixed"](0x1)) + "\x20mm"
            : Array["isArray"](_0x4514a7["boardSizeMm"])
              ? _0x4514a7["boardSizeMm"]
                  ["map"]((_0x15302c) => Number(_0x15302c["toFixed"](0x1)))
                  ["join"]("×") + "\x20mm"
              : "—";
      ((_0x15b166[_0x1cbb28] = _0x1e757f(_0x2b6589)),
        _0x2dd3a7["push"]([
          _0x4514a7["position"],
          _0x1900b2["partNumber"] || _0x1900b2["id"],
          _0x144a50,
          _0x4514a7["material"] || "—",
          _0x12e143,
          _0x58aee6
            ? "待核实设计参考"
            : _0x2fedcd
              ? "仅轮廓，固定件板孔未核实"
              : _0x24b5d8?.["status"] === "仅攻丝"
                ? "仅攻丝加工图"
                : "有孔加工图",
          _0x4514a7["machiningPlan"] || _0x24b5d8?.["status"] || "详见DXF",
          _0x1cbb28,
        ]),
        (_0x58aee6 || _0x2fedcd) &&
          _0x55d828["push"](
            _0x5a7467 + "：" + (_0x58aee6 || "固定件板孔未核实，DXF\x20仅含已核实轮廓"),
          ),
        _0x1276a5++);
    }
  }
  if (!_0x1276a5 && !_0x159c24 && !_0x480688 && !_0x4aacad)
    throw Error("当前范围没有可导出的型材或板件");
  let _0x6b09d8 = (_0x1b914b) => String(_0x1b914b)["replace"](/[\r\n\t]/g, "\x20");
  ((_0x15b166["加工图目录.tsv"] = _0x1e757f(
    [
      "清单位置\x09零件号\x09型号规格\x09材质颜色\x09下料长度\x09加工状态\x09加工说明\x09文件路径",
      ..._0x2dd3a7["map"]((_0x4b6acb) => _0x4b6acb["map"](_0x6b09d8)["join"]("\x09")),
    ]["join"]("\x0a"),
  )),
    (_0x15b166["待核对清单.txt"] = _0x1e757f(
      "模型成员\x20" +
        _0x2dd3a7["length"] +
        "\x20件\x20=\x20图纸\x20" +
        _0x1276a5 +
        "\x20件\x20+\x20未出图仅攻丝\x20" +
        _0x159c24 +
        "\x20件\x20+\x20无加工\x20" +
        _0x480688 +
        "\x20件；生产就绪图纸\x20" +
        (_0x1276a5 - _0x55d828["length"]) +
        "\x20件；设计参考图纸\x20" +
        _0x55d828["length"] +
        "\x20件；资料未齐未出图\x20" +
        _0x502dad["length"] +
        "\x20件。\x0a设计参考仅含已知几何，不可投产；孔位、攻丝或固定件加工需核实。\x0a\x0a" +
        ([..._0x55d828, ..._0x502dad]["join"]("\x0a") || "无"),
    )));
  let _0x388c58 = new Set(),
    _0x525840 = Object["entries"](_0x15b166)
      ["filter"](([_0x2e2cd6]) => _0x2e2cd6["toLowerCase"]()["endsWith"](".dxf"))
      ["map"](([_0x560cd1, _0x3a793e]) => {
        let _0x231fdf = qt(_0x560cd1["replaceAll"]("/", "-"));
        if (_0x388c58["has"](_0x231fdf)) {
          let _0x2d69e6 = _0x231fdf["slice"](0x0, -0x4),
            _0x223641 = 0x2;
          for (; _0x388c58["has"](qt(_0x2d69e6 + "-" + _0x223641));) _0x223641++;
          _0x231fdf = qt(_0x2d69e6 + "-" + _0x223641);
        }
        return (_0x388c58["add"](_0x231fdf), { name: _0x231fdf, data: _0x3a793e });
      });
  return {
    bytes: _0x42fe31 ? _0x3ce966(_0x15b166) : null,
    cadFiles: _0x525840,
    count: _0x1276a5,
    pending: _0x55d828["length"] + _0x502dad["length"],
    tapOnly: _0x159c24,
    noWork: _0x480688,
    modelCount: _0x2dd3a7["length"],
  };
}
function uo(_0x52de69, _0x4a9aca, _0x2972d6, _0x3093de, _0x8c1528) {
  let _0x5efc40 = {},
    _0x5bcdf1 = {},
    _0x1306cf = new Map();
  if (
    _0x52de69["sections"]["some"](
      (_0x867a75) => _0x867a75["key"] === "boards" && _0x867a75["rows"]["length"],
    )
  ) {
    let _0x38ce0d = _0x13438d(_0x4a9aca);
    for (let _0x550d72 of _0x38ce0d["boards"]) _0x1306cf["set"](_0x550d72["id"], _0x550d72);
    for (let _0x4dfe35 of _0x38ce0d["boards"])
      _0x1306cf["has"](_0x4dfe35["entityId"]) || _0x1306cf["set"](_0x4dfe35["entityId"], _0x4dfe35);
  }
  for (let _0xd796c6 of _0x52de69["sections"])
    for (let _0x1b797f of _0xd796c6["rows"]) {
      let _0x420209 =
        _0x1b797f["section"] === "profiles"
          ? co(_0x1b797f, _0x3093de) || mo(_0x1b797f, _0x4a9aca)
          : _0x1b797f["section"] === "boards"
            ? po(_0x1b797f, _0x1306cf, _0x4a9aca)
            : _0x1b797f["section"] === "accessories"
              ? ht(_0x1b797f, _0x4a9aca, _0x3093de, Ot, Dt)
              : null;
      _0x420209 &&
        ((_0x5efc40[_0x1b797f["position"]] = _0x420209["src"]),
        _0x420209["note"] && (_0x5bcdf1[_0x1b797f["position"]] = _0x420209["note"]));
    }
  return { images: _0x5efc40, photoNotes: _0x5bcdf1 };
}
function Vn(_0x24c9f8) {
  let _0x4f2e98 = (_0x114fd8, _0x588654) =>
      uo(
        _0x114fd8,
        _0x588654,
        new Map(),
        _0x24c9f8["viewport"]["app"]["catalog"]?.["items"],
        _0x24c9f8["viewport"]["app"]["materials"],
      ),
    _0x5079b9 = !0x1;
  (_0x24c9f8["registerCommand"]({
    id: "manual.show",
    label: "安装步骤",
    execute: async () => (
      await _0xf2ae43(),
      (await _0x3140bd(_0x24c9f8["document"]["read"]()))
        ? ea(_0x24c9f8, Ot, Dt, _0x4f2e98)
        : _0x3deb5b(_0x24c9f8, "安装步骤")
    ),
  }),
    _0x24c9f8["registerCommand"]({
      id: "manual.example",
      label: "安装示例",
      execute: async () => (await _0xf2ae43(), ct(_0x24c9f8, { assetsFor: _0x4f2e98 })),
    }),
    _0x24c9f8["registerCommand"]({
      id: "bom.show",
      label: "清单与图纸",
      execute: async () => {
        if (_0x5079b9) return;
        _0x5079b9 = !0x0;
        let _0x3bf4ad = !0x1,
          _0x4d1f12 = _0x24c9f8["ui"]["dialog"](
            "清单与图纸",
            document["createTextNode"]("正在验证报告权限并生成清单…"),
            { width: 0x168 },
          );
        _0x4d1f12["addEventListener"]("close", () => {
          _0x3bf4ad = !0x0;
        });
        let _0x293f20 = _0x24c9f8["on"]("project-context", () => {
          ((_0x3bf4ad = !0x0), _0x4d1f12["open"] && _0x4d1f12["close"]());
        });
        try {
          let _0x252786 = function (_0x261a10 = null) {
            if (_0x201868()) {
              _0x1dc92f();
              return;
            }
            if (!_0x17b5b9()) return;
            let _0x2b5e5b = !!_0x261a10?.["manualPurchase"],
              _0x2e49a5 =
                _0x261a10?.["sourceRows"] ||
                _0x4c98a?.["rows"]["filter"](
                  (_0x5a74c7) => _0x5a74c7["sourceKey"] === _0x261a10?.["sourceKey"],
                ) ||
                [],
              _0x115ab0 = _0x2e49a5[0x0],
              _0x172e93 = _0x19450f["bomPurchase"] || { version: 0x1, overrides: [], items: [] },
              _0x2ccc34 = _0x172e93["overrides"]["find"](
                (_0xf20479) => _0xf20479["sourceKey"] === _0x115ab0?.["sourceKey"],
              ),
              _0x30fe76 = _0x2b5e5b
                ? _0x172e93["items"]["find"](
                    (_0x44656d) => "manual:" + _0x44656d["id"] === _0x261a10["sourceKey"],
                  )
                : _0x2ccc34,
              _0x103e66 = document["createElement"]("section");
            ((_0x103e66["className"] = "bom-purchase-dialog"),
              (_0x103e66["close"] = () => _0x103e66["remove"]()));
            let _0x19386e = document["createElement"]("h2");
            _0x19386e["textContent"] = _0x261a10
              ? "编辑采购\x20·\x20" + _0x261a10["position"]
              : "新增采购配件";
            let _0x3a2853 = document["createElement"]("p");
            _0x3a2853["textContent"] =
              _0x261a10 && !_0x2b5e5b
                ? "模型用量\x20" +
                  _0x261a10["modelQuantity"] +
                  "\x20" +
                  _0x261a10["unit"] +
                  "；采购数量与规格单独保存，不更改模型或加工图。"
                : _0x2b5e5b
                  ? "手填采购项不生成模型或安装步骤。"
                  : "新增手填采购项不生成模型或安装步骤。";
            let _0xcecd97 = document["createElement"]("div");
            _0xcecd97["className"] = "bom-purchase-grid";
            let _0x56602f = {};
            for (let [_0x541665, _0x419e28, _0x356e4e, _0x2e2a95] of [
              [
                "name",
                "采购名称",
                _0x30fe76?.["name"] ??
                  _0x261a10?.["purchaseName"] ??
                  (_0x261a10 ? _0x5b5e43(_0x261a10)["shortName"] : ""),
                "text",
              ],
              [
                "spec",
                "采购规格",
                _0x30fe76?.["spec"] ?? _0x261a10?.["purchaseSpec"] ?? "",
                "text",
              ],
              [
                "quantity",
                "采购数量",
                _0x2b5e5b
                  ? (_0x30fe76?.["quantity"] ?? _0x261a10?.["quantity"] ?? 0x1)
                  : (_0x261a10?.["quantity"] ?? 0x1),
                "number",
              ],
              ["unit", "采购单位", _0x30fe76?.["unit"] ?? _0x261a10?.["unit"] ?? "个", "text"],
              [
                "wallThicknessMm",
                "采购壁厚\x20mm（可选）",
                _0x30fe76?.["wallThicknessMm"] ?? "",
                "number",
              ],
              ["color", "采购颜色（可自填）", _0x30fe76?.["color"] ?? "", "text"],
              ["remark", "手填备注", _0x30fe76?.["remark"] ?? _0x261a10?.["remark"] ?? "", "text"],
            ]) {
              let _0xa189e6 = document["createElement"]("label");
              _0xa189e6["textContent"] = _0x419e28;
              let _0x38790c = document["createElement"](
                _0x541665 === "remark" ? "textarea" : "input",
              );
              (_0x541665 !== "remark" && (_0x38790c["type"] = _0x2e2a95),
                (_0x38790c["value"] = _0x356e4e),
                (_0x38790c["dataset"]["purchaseField"] = _0x541665),
                (_0x38790c["maxLength"] =
                  _0x541665 === "unit" ? 0x28 : _0x541665 === "remark" ? 0x7d0 : 0x1f4),
                _0x2e2a95 === "number" &&
                  ((_0x38790c["min"] = _0x541665 === "wallThicknessMm" ? "0.001" : "0"),
                  (_0x38790c["max"] = _0x541665 === "wallThicknessMm" ? "100" : "1000000"),
                  (_0x38790c["step"] = "any")),
                _0x541665 === "wallThicknessMm" &&
                  _0x38790c["setAttribute"]("list", "bom-wall-thickness-choices"),
                _0x541665 === "color" && _0x38790c["setAttribute"]("list", "bom-color-choices"),
                _0xa189e6["append"](_0x38790c),
                _0xcecd97["append"](_0xa189e6),
                (_0x56602f[_0x541665] = _0x38790c));
            }
            for (let [_0x1af398, _0x19ad66] of [
              ["bom-wall-thickness-choices", ["1.5", "1.8", "2", "2.5", "3"]],
              ["bom-color-choices", ["银色", "黑色", "白色"]],
            ]) {
              let _0x279353 = document["createElement"]("datalist");
              _0x279353["id"] = _0x1af398;
              for (let _0x1001eb of _0x19ad66) {
                let _0x24ae82 = document["createElement"]("option");
                ((_0x24ae82["value"] = _0x1001eb), _0x279353["append"](_0x24ae82));
              }
              _0xcecd97["append"](_0x279353);
            }
            let _0x59f42f = document["createElement"]("div");
            _0x59f42f["className"] = "dialog-buttons";
            let _0x53b120 = document["createElement"]("button");
            ((_0x53b120["type"] = "button"),
              (_0x53b120["textContent"] = "取消"),
              (_0x53b120["onclick"] = () => _0x103e66["close"]()));
            let _0x2bc507 = document["createElement"]("button");
            ((_0x2bc507["type"] = "button"), (_0x2bc507["textContent"] = "保存采购设置"));
            let _0x509720 = document["createElement"]("button");
            ((_0x509720["type"] = "button"),
              (_0x509720["textContent"] = _0x2b5e5b ? "删除手填项" : "恢复模型采购量"));
            let _0x392244 = (_0x4d65bd) => {
              (_0x24c9f8["document"]["transact"]("修改采购清单", (_0x29979f) => {
                _0x29979f["bomPurchase"] = _0x4d65bd;
              }),
                _0x103e66["close"](),
                _0x579dc6());
            };
            ((_0x2bc507["onclick"] = () => {
              try {
                _0x2d79db();
                let _0x4bc293 = _0x56602f["name"]["value"]["trim"](),
                  _0x44c96f = _0x56602f["spec"]["value"]["trim"](),
                  _0x1ea6c3 = Number(_0x56602f["quantity"]["value"]),
                  _0x4b992b = _0x56602f["unit"]["value"]["trim"](),
                  _0x2478d5 =
                    _0x56602f["wallThicknessMm"]["value"] === ""
                      ? void 0x0
                      : Number(_0x56602f["wallThicknessMm"]["value"]),
                  _0x1a426d = _0x56602f["color"]["value"]["trim"]();
                if (
                  !_0x4bc293 ||
                  !_0x4b992b ||
                  !_0x56602f["quantity"]["value"] ||
                  !Number["isFinite"](_0x1ea6c3) ||
                  _0x1ea6c3 < 0x0 ||
                  _0x1ea6c3 > 0xf4240 ||
                  (_0x2478d5 !== void 0x0 &&
                    (!Number["isFinite"](_0x2478d5) || _0x2478d5 <= 0x0 || _0x2478d5 > 0x64))
                )
                  throw Error("请填写名称、单位和有效采购数量；壁厚须为正数");
                let _0x56b57f = _0x56602f["remark"]["value"]["trim"]();
                if (_0x56b57f["length"] > 0x7d0) throw Error("备注最多\x202000\x20字");
                let _0x197ace = {
                    name: _0x4bc293,
                    spec: _0x44c96f,
                    quantity: _0x1ea6c3,
                    unit: _0x4b992b,
                    remark: _0x56b57f,
                    ...(_0x2478d5 === void 0x0 ? {} : { wallThicknessMm: _0x2478d5 }),
                    ...(_0x1a426d ? { color: _0x1a426d } : {}),
                  },
                  _0x54798f = structuredClone(_0x172e93);
                if (_0x2b5e5b) {
                  let _0x22f636 = _0x54798f["items"]["findIndex"](
                    (_0x2dab65) => _0x2dab65["id"] === _0x30fe76["id"],
                  );
                  _0x54798f["items"][_0x22f636] = { id: _0x30fe76["id"], ..._0x197ace };
                } else {
                  if (_0x115ab0) {
                    let _0x5f3bd9 = 0x0;
                    for (let [_0x1e449f, _0xa94cd5] of _0x2e49a5["entries"]()) {
                      let _0x47fde4 =
                        _0x1e449f === _0x2e49a5["length"] - 0x1
                          ? _0x1ea6c3 - _0x5f3bd9
                          : Math["floor"](
                              (_0x1ea6c3 * _0xa94cd5["modelQuantity"]) / _0x261a10["modelQuantity"],
                            );
                      _0x5f3bd9 += _0x47fde4;
                      let _0x53ea71 = _0x54798f["overrides"]["findIndex"](
                          (_0x875df4) => _0x875df4["sourceKey"] === _0xa94cd5["sourceKey"],
                        ),
                        _0x12095e = {
                          sourceKey: _0xa94cd5["sourceKey"],
                          sourceSignature: _0xa94cd5["sourceSignature"],
                          ..._0x197ace,
                          quantity: _0x47fde4,
                        };
                      _0x53ea71 < 0x0
                        ? _0x54798f["overrides"]["push"](_0x12095e)
                        : (_0x54798f["overrides"][_0x53ea71] = _0x12095e);
                    }
                  } else _0x54798f["items"]["push"]({ id: crypto["randomUUID"](), ..._0x197ace });
                }
                _0x392244(_0x54798f);
              } catch (_0x3453c0) {
                _0x24c9f8["ui"]["message"](_0x3453c0["message"], !0x0);
              }
            }),
              (_0x509720["onclick"] = () => {
                try {
                  _0x2d79db();
                  let _0x376acd = structuredClone(_0x172e93);
                  (_0x2b5e5b
                    ? (_0x376acd["items"] = _0x376acd["items"]["filter"](
                        (_0x490b95) => _0x490b95["id"] !== _0x30fe76["id"],
                      ))
                    : (_0x376acd["overrides"] = _0x376acd["overrides"]["filter"](
                        (_0x2ed87e) =>
                          !_0x2e49a5["some"](
                            (_0x2a78f2) => _0x2a78f2["sourceKey"] === _0x2ed87e["sourceKey"],
                          ),
                      )),
                    _0x392244(_0x376acd));
                } catch (_0x2f33aa) {
                  _0x24c9f8["ui"]["message"](_0x2f33aa["message"], !0x0);
                }
              }),
              _0x261a10 && _0x59f42f["append"](_0x509720),
              _0x59f42f["append"](_0x53b120, _0x2bc507),
              _0x103e66["append"](_0x19386e, _0x3a2853, _0xcecd97, _0x59f42f),
              _0x39bfb2["append"](_0x103e66),
              _0x56602f["name"]["focus"]());
          };
          if ((window["desktop"]?.["reportPreviewAccess"] || (await _0xf2ae43()), _0x3bf4ad))
            return;
          let _0x19450f = _0x24c9f8["document"]["read"](),
            _0x53459b = _0x24c9f8["viewport"]["app"]["connectionRecipes"];
          try {
            if (_0x19450f["bomPurchase"]?.["overrides"]?.["length"]) {
              let _0x48cbe1 = _0x22d1a5(_0x19450f, { recipes: _0x53459b }),
                _0x26bedb = _0x3a9330(_0x48cbe1, _0x19450f["bomPurchase"]);
              _0x26bedb["changed"] &&
                (_0x24c9f8["document"]["transact"]("同步当前模型采购设置", (_0xaf8e5b) => {
                  _0xaf8e5b["bomPurchase"] = structuredClone(_0x26bedb["purchase"]);
                }),
                (_0x19450f = _0x24c9f8["document"]["read"]()));
            }
          } catch {}
          let _0x105845 = await _0x3140bd(_0x19450f),
            _0x38692a = JSON["stringify"](_0x19450f),
            _0x292a4e = null,
            _0x2c3c2d = !0x1;
          if (
            _0x3bf4ad ||
            JSON["stringify"](_0x24c9f8["viewport"]["app"]["doc"]["state"]) !== _0x38692a
          )
            return;
          let _0x85eb3b = _0x19450f["bomSettings"] || {},
            _0x4cbc92 = new Set(),
            _0x39bfb2 = document["createElement"]("dialog");
          ((_0x39bfb2["className"] = "bom-dialog"),
            (_0x39bfb2["style"]["cssText"] =
              "width:min(1320px,96vw);height:min(800px,94vh);max-width:96vw;max-height:94vh;min-width:620px;min-height:360px;padding:0;resize:both;overflow:hidden"));
          let _0x1c5ec6 = document["createElement"]("style");
          ((_0x1c5ec6["textContent"] =
            _0x403ea1 +
            _0x140d8b +
            _0x11f826 +
            _0x356195 +
            _0x5a2f99 +
            Ua +
            _a +
            Va +
            Ya +
            ".bom-dialog:not(.bom-workbench-dialog){display:flex;flex-direction:column;border:1px\x20solid\x20#7f98ab;box-shadow:0\x2012px\x2036px\x20#25374355}.bom-dialog:not([open]){display:none}.bom-dialog\x20.bom-titlebar{flex:none;display:flex;align-items:center;gap:12px;padding:9px\x2014px;background:#233c54;color:white;cursor:move;user-select:none}.bom-dialog\x20.bom-titlebar\x20span{font-size:12px;color:#c8d7e4}.bom-dialog\x20.bom-titlebar\x20button{margin-left:auto;font-size:20px;color:var(--ui-title-ink,#24517c);background:transparent;border:0;cursor:pointer}.bom-dialog:not(.bom-workbench-dialog)>.bom-scroll{flex:1;min-height:0;max-height:none;overflow:auto}.bom-dialog\x20.bom-actions,.bom-dialog\x20.bom-error,.bom-dialog\x20.bom-legacy{flex:none}.bom-dialog\x20.bom-legacy\x20.bom-scroll{max-height:40vh}.bom-dialog\x20.bom-list-page\x20td\x20.purchase-choice{display:inline-flex;gap:3px;align-items:center;margin:2px\x203px}.bom-dialog\x20.bom-list-page\x20td\x20.purchase-choice\x20select,.bom-dialog\x20.bom-list-page\x20td\x20.purchase-choice\x20input{width:70px;font:11px\x20\x22Microsoft\x20YaHei\x22,sans-serif}.bom-dialog{font-family:\x22Microsoft\x20YaHei\x22,\x22微软雅黑\x22,Arial,sans-serif}.bom-dialog\x20.bom-controls{display:flex;flex-wrap:wrap;gap:8px;padding:12px;background:#eaf0f4}.bom-dialog\x20.bom-controls\x20label{display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:145px}.bom-dialog\x20.bom-controls\x20input{font:inherit;padding:5px}.bom-dialog:not(.bom-workbench-dialog)>.bom-scroll{overflow:auto;background:#e9eef2}.bom-dialog\x20.bom-actions{display:flex;gap:8px;justify-content:flex-end;padding:10px;border-top:1px\x20solid\x20#cbd8e1}.bom-dialog\x20.bom-error{color:#a32222;padding:6px\x2012px;white-space:pre-wrap}.bom-workbench-dialog{width:min(1320px,96vw);max-height:94vh;overflow:auto;padding:0}.bom-dialog\x20.bom-list-page{box-shadow:0\x203px\x2015px\x20#9cabb344}.bom-dialog\x20.bom-legacy\x20.bom-scroll{max-height:60vh}.bom-list-page\x20[data-purchase-edit],.bom-list-page\x20[data-purchase-add]{font:11px/1.4\x20\x22Microsoft\x20YaHei\x22,sans-serif;color:#1f3864;background:white;border:1px\x20solid\x20#b9c7d4;padding:2px\x206px;cursor:pointer;margin-left:8px}.bom-purchase-dialog{min-width:min(580px,92vw);max-width:92vw;padding:18px;border:1px\x20solid\x20#b9c7d4;font:13px/1.6\x20\x22Microsoft\x20YaHei\x22,sans-serif}.bom-purchase-dialog\x20h2{font-size:17px;color:#1f3864;margin:0\x200\x209px}.bom-purchase-dialog\x20p{color:#63717c}.bom-purchase-grid{display:grid;grid-template-columns:1fr\x201fr;gap:10px}.bom-purchase-grid\x20label{display:flex;flex-direction:column;gap:3px}.bom-purchase-grid\x20input{font:inherit;border:1px\x20solid\x20#bdc8d1;padding:6px}.bom-purchase-dialog\x20.dialog-buttons{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.bom-purchase-dialog\x20.dialog-buttons\x20button{font:inherit;padding:6px\x2013px;cursor:pointer}@media\x20print{.bom-list-page\x20[data-purchase-edit],.bom-list-page\x20[data-purchase-add]{display:none}}"),
            (_0x1c5ec6["textContent"] += Ga),
            (_0x1c5ec6["textContent"] +=
              ".bom-dialog{font:13px/1.5\x20\x22Microsoft\x20YaHei\x20UI\x22,\x22Microsoft\x20YaHei\x22,\x22Segoe\x20UI\x22,sans-serif;color:#24364b;background:#f4f7fb;border-color:#cedae8}.bom-dialog\x20.bom-titlebar{background:var(--ui-title-bg,#dcecf9);color:var(--ui-title-ink,#24517c);border-bottom:1px\x20solid\x20var(--ui-title-line,#b8d2e8)}.bom-dialog\x20.bom-titlebar\x20span{font-size:12px;color:var(--ui-title-ink,#24517c)}.bom-dialog\x20.bom-controls,.bom-dialog\x20.bom-actions,.bom-dialog\x20.bom-card\x20h3,.bom-dialog\x20.bom-filter,.bom-dialog\x20.bom-list-head,.bom-dialog\x20.bom-vip-table\x20th{background:#eaf2fb;border-color:#cedae8}.bom-dialog:not(.bom-workbench-dialog)>.bom-scroll,.bom-dialog\x20.bom-workbench{background:#f4f7fb}.bom-dialog\x20.bom-card,.bom-dialog\x20.bom-legacy,.bom-dialog\x20.bom-entry{border-color:#cedae8;background:#fff}.bom-dialog\x20.bom-heading\x20h2,.bom-dialog\x20.bom-card\x20h3{font-size:16px;color:#356ba7}.bom-dialog\x20.bom-tabs\x20button[aria-selected=true],.bom-dialog\x20.bom-filter\x20button[aria-pressed=true],.bom-dialog\x20.bom-entry[aria-selected=true]{color:#356ba7;background:#eaf2fb}.bom-dialog\x20.bom-work-actions\x20button,.bom-dialog\x20.bom-filter\x20button,.bom-dialog\x20.bom-page-controls\x20button,.bom-dialog\x20.bom-board-view-controls\x20button{min-height:32px;border-radius:4px;border-color:#cedae8;color:#24364b}.bom-dialog\x20.bom-drawing\x20img.bom-accessory-image[src*=\x22/corner-brackets/\x22]{filter:none;width:auto;max-width:100%;max-height:100%;object-fit:contain}.bom-dialog\x20.bom-work-actions{gap:8px}.bom-dialog\x20.bom-controls\x20input,.bom-dialog\x20.bom-board-controls\x20input,.bom-dialog\x20.bom-board-controls\x20select{min-height:32px;border-radius:4px;border-color:#cedae8}"),
            (_0x1c5ec6["textContent"] +=
              ".bom-titlebar\x20.bom-window-controls{display:flex;gap:3px;margin-left:auto}.bom-titlebar\x20.bom-window-controls\x20button{margin-left:0;min-width:30px;min-height:28px;border:1px\x20solid\x20var(--ui-title-line,#b8d2e8);border-radius:4px;font-size:18px}"),
            (_0x1c5ec6["textContent"] +=
              ".bom-dialog>.bom-body{flex:1;min-height:0;overflow:auto;background:#f4f7fb}.bom-dialog>.bom-body>.bom-scroll{overflow:visible}.bom-dialog>.bom-body\x20.bom-legacy\x20.bom-scroll{max-height:none;overflow:visible}.bom-dialog.bom-workbench-active>.bom-body{display:none!important}.bom-dialog\x20.list-wall\x20.purchase-choice,.bom-dialog\x20.list-color\x20.purchase-choice{display:flex;flex-direction:column;align-items:stretch}.bom-dialog\x20.list-wall\x20.purchase-choice\x20select,.bom-dialog\x20.list-color\x20.purchase-choice\x20select,.bom-dialog\x20.list-wall\x20.purchase-choice\x20input,.bom-dialog\x20.list-color\x20.purchase-choice\x20input{width:100%;min-width:0}"),
            (_0x1c5ec6["textContent"] +=
              ".bom-dialog\x20[data-purchase-remark]{border:1px\x20solid\x20#cedae8;border-radius:4px;padding:6px;background:#fff;color:#25303d;outline-color:#4879ab}.bom-dialog\x20.bom-list-page\x20section:nth-of-type(2)\x20.list-spec{width:18%}.bom-dialog\x20.bom-list-page\x20section:nth-of-type(2)\x20.list-wall{width:10%}.bom-dialog\x20.bom-legacy[hidden]{display:none!important}"),
            (_0x1c5ec6["textContent"] +=
              ".bom-dialog.bom-workbench-active>.bom-scroll,.bom-dialog.bom-workbench-active>.bom-controls,.bom-dialog.bom-workbench-active>.bom-actions,.bom-dialog.bom-workbench-active>.bom-error,.bom-dialog.bom-workbench-active>.bom-legacy{display:none!important}.bom-dialog.bom-workbench-active>.bom-workbench-dialog{flex:1;min-height:0;width:100%;max-height:none;overflow:auto}.bom-dialog\x20.bom-workbench-dialog[hidden]{display:none}.bom-purchase-dialog{position:absolute;z-index:12;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,calc(100%\x20-\x2032px));max-height:calc(100%\x20-\x2032px);overflow:auto;background:#fff;box-shadow:0\x208px\x2030px\x20#263c5a55}.bom-purchase-dialog\x20input{min-height:32px}.bom-purchase-grid\x20label:has(textarea){grid-column:1/-1}.bom-purchase-grid\x20textarea{min-height:76px;width:100%;padding:6px;border:1px\x20solid\x20#bdc8d1;resize:vertical;font:inherit}"));
          let _0x3825f2 = document["createElement"]("div");
          _0x3825f2["className"] = "bom-titlebar";
          let _0x5b74a5 = document["createElement"]("strong");
          _0x5b74a5["textContent"] = "物料清单";
          let _0x503129 = document["createElement"]("span");
          _0x503129["textContent"] = "模型用量与采购设置";
          let _0x516079 = document["createElement"]("div");
          _0x516079["className"] = "bom-window-controls";
          let _0x5932ab = document["createElement"]("button"),
            _0x1f0f65 = document["createElement"]("button"),
            _0x1b73d8 = document["createElement"]("button");
          for (let _0x4f1876 of [_0x5932ab, _0x1f0f65, _0x1b73d8]) _0x4f1876["type"] = "button";
          ((_0x5932ab["textContent"] = "−"),
            _0x5932ab["setAttribute"]("aria-label", "收起物料清单"),
            (_0x5932ab["title"] = "收起或展开"),
            (_0x1f0f65["textContent"] = "□"),
            _0x1f0f65["setAttribute"]("aria-label", "最大化物料清单"),
            (_0x1f0f65["title"] = "最大化或还原"),
            (_0x1b73d8["textContent"] = "×"),
            _0x1b73d8["setAttribute"]("aria-label", "关闭物料清单"),
            (_0x1b73d8["title"] = "关闭"));
          let _0x42ac92 = !0x1,
            _0x187501 = "",
            _0xa0c0d5 = () => {};
          ((_0x5932ab["onclick"] = () => {
            let _0x1d9dce = _0x39bfb2["classList"]["toggle"]("window-collapsed");
            ((_0x5932ab["textContent"] = _0x1d9dce ? "+" : "−"),
              _0x5932ab["setAttribute"]("aria-label", _0x1d9dce ? "展开物料清单" : "收起物料清单"));
          }),
            (_0x1f0f65["onclick"] = () => {
              _0x42ac92
                ? ((_0x39bfb2["style"]["cssText"] = _0x187501),
                  (_0x42ac92 = !0x1),
                  _0x1f0f65["setAttribute"]("aria-label", "最大化物料清单"),
                  (_0x1f0f65["title"] = "最大化或还原"),
                  (_0xa0c0d5 = _0x174afe(_0x39bfb2, _0x3825f2)))
                : (_0x39bfb2["classList"]["remove"]("window-collapsed"),
                  (_0x5932ab["textContent"] = "−"),
                  _0x5932ab["setAttribute"]("aria-label", "收起物料清单"),
                  (_0x187501 = _0x39bfb2["style"]["cssText"]),
                  _0xa0c0d5(),
                  (_0x39bfb2["style"]["cssText"] +=
                    ";position:fixed;left:0;top:0;right:0;bottom:0;margin:0;width:100vw;height:100vh;max-width:100vw;max-height:100vh;resize:none"),
                  (_0x42ac92 = !0x0),
                  _0x1f0f65["setAttribute"]("aria-label", "还原物料清单"));
            }),
            (_0x1b73d8["onclick"] = () => {
              if (_0x201868()) {
                _0x1dc92f();
                return;
              }
              _0x17b5b9() && _0x39bfb2["close"]();
            }),
            _0x516079["append"](_0x5932ab, _0x1f0f65, _0x1b73d8),
            _0x3825f2["append"](_0x5b74a5, _0x503129, _0x516079));
          let _0x108637 = document["createElement"]("div");
          _0x108637["className"] = "bom-controls";
          let _0x2d0220 = {},
            _0x58550f = new Date(),
            _0x57ee07 =
              _0x58550f["getFullYear"]() +
              "-" +
              String(_0x58550f["getMonth"]() + 0x1)["padStart"](0x2, "0") +
              "-" +
              String(_0x58550f["getDate"]())["padStart"](0x2, "0");
          for (let [_0x3c5ed3, _0x3c4f26, _0x457e5e, _0x108b7a] of [
            ["project", "项目", "text", _0x19450f["name"] || ""],
            ["customer", "客户", "text", ""],
            ["designer", "设计师\x20/\x20单位", "text", ""],
            ["phone", "联系人\x20/\x20电话", "text", ""],
            ["date", "日期", "date", _0x57ee07],
            ["stockLengthMm", "原料长\x20mm", "number", "6000"],
            ["kerfMm", "锯缝\x20mm", "number", "3.5"],
          ]) {
            let _0x5384fc = document["createElement"]("label");
            _0x5384fc["textContent"] = _0x3c4f26;
            let _0x839ab9 = document["createElement"]("input");
            ((_0x839ab9["type"] = _0x457e5e),
              (_0x839ab9["value"] = _0x85eb3b[_0x3c5ed3] ?? _0x108b7a),
              (_0x839ab9["dataset"]["bomField"] = _0x3c5ed3),
              _0x457e5e === "number"
                ? ((_0x839ab9["step"] = "any"),
                  (_0x839ab9["min"] = _0x3c5ed3 === "kerfMm" ? "0" : "0.001"),
                  (_0x839ab9["max"] = "1000000"))
                : _0x457e5e === "text" && (_0x839ab9["maxLength"] = 0x3e8),
              _0x839ab9["addEventListener"]("input", () => _0x4cbc92["add"](_0x3c5ed3)),
              _0x5384fc["append"](_0x839ab9),
              _0x108637["append"](_0x5384fc),
              (_0x2d0220[_0x3c5ed3] = _0x839ab9));
          }
          let _0x38aea1 = document["createElement"]("p");
          ((_0x38aea1["style"]["cssText"] = "margin:6px\x2012px;color:#516a7b"),
            (_0x38aea1["textContent"] =
              "统计范围：打开清单时的整个工程快照，包含隐藏实体；修改工程后请重新打开清单。"));
          let _0x11abf2 = document["createElement"]("div");
          ((_0x11abf2["className"] = "bom-scroll"), (_0x11abf2["dataset"]["bomPreview"] = ""));
          let _0x546dee = document["createElement"]("div");
          _0x546dee["className"] = "bom-scroll";
          let _0x123d83 = document["createElement"]("div");
          ((_0x123d83["className"] = "bom-error"), _0x123d83["setAttribute"]("role", "alert"));
          let _0x3e3662 = () => {
              for (let [_0x3f7ede, _0x24fb2d] of Object["entries"](_0x2d0220))
                if (
                  !_0x24fb2d["validity"]["valid"] ||
                  (_0x24fb2d["type"] === "text" && _0x24fb2d["value"]["length"] > 0x3e8) ||
                  (_0x24fb2d["type"] === "number" && !_0x24fb2d["value"])
                )
                  throw Error(
                    _0x3f7ede === "stockLengthMm"
                      ? "原料长必须在\x200\x20到\x201000000\x20mm\x20之间"
                      : _0x3f7ede === "kerfMm"
                        ? "锯缝必须在\x200\x20到\x201000000\x20mm\x20之间"
                        : "清单字段无效：" + _0x3f7ede,
                  );
              return {
                metadata: {
                  project: _0x2d0220["project"]["value"],
                  customer: _0x2d0220["customer"]["value"],
                  designer: _0x2d0220["designer"]["value"],
                  phone: _0x2d0220["phone"]["value"],
                  date: _0x2d0220["date"]["value"],
                },
                stockLength: Number(_0x2d0220["stockLengthMm"]["value"]),
                kerf: Number(_0x2d0220["kerfMm"]["value"]),
              };
            },
            _0x2d79db = () => {
              if (JSON["stringify"](_0x24c9f8["document"]["read"]()) !== _0x38692a)
                throw Error("工程已变化，请重新打开清单");
            },
            _0x132c6c = () => {
              _0x2d79db();
              let _0xc39a41 = _0x13438d(_0x19450f);
              if (_0xc39a41["issues"]["length"])
                throw Error(
                  "整板预检阻断：" +
                    _0xc39a41["issues"]
                      ["map"]((_0x2a5712) => _0x2a5712["id"] + "\x20" + _0x2a5712["reason"])
                      ["join"]("；"),
                );
              if (!_0xc39a41["boards"]["length"] && !_0xc39a41["pendingMaterials"]["length"])
                throw Error("当前工程没有可生产板件");
              return _0xc39a41;
            },
            _0x194ac0 = () => _0x132c6c()["boards"],
            _0x2760d8 = (_0x3d3b73) =>
              String(_0x3d3b73)
                ["replace"](/[\\/:*?"<>|]/g, "_")
                ["slice"](0x0, 0x50),
            _0x5434b4 = {
              focusUnplaced: async (_0x4e698f) => {
                _0x2d79db();
                let _0x35f872 =
                    _0x4e698f?.["board"]?.["entityId"] ||
                    _0x4e698f?.["entityId"] ||
                    _0x4e698f?.["board"]?.["parentEntityId"] ||
                    _0x4e698f?.["id"],
                  _0x59d0ff = _0x19450f["entities"]["find"](
                    (_0x183cd0) => _0x183cd0["id"] === _0x35f872,
                  );
                if (!_0x59d0ff) throw Error("未排板件的模型实体已变化，请重新打开清单");
                (_0x24c9f8["document"]["select"]([_0x59d0ff["id"]]),
                  _0x24c9f8["viewport"]["app"]["viewport"]["fit"](
                    !0x0,
                    _0x4e698f["board"]?.["sourcePartIndex"] ?? null,
                  ),
                  !(
                    _0x39bfb2["classList"]["contains"]("report-native") &&
                    (await window["desktop"]?.["showReportModel"]?.())
                  ) &&
                    (_0x39bfb2["classList"]["contains"]("window-collapsed") ||
                      _0x5932ab["click"]()));
              },
              openExample: () => {
                if (_0x17b5b9())
                  return (
                    _0x57e94b(),
                    _0x39bfb2["close"](),
                    ct(_0x24c9f8, { doc: _0x11a699, assets: _0x5ac99c, assetsFor: _0x4f2e98 })
                  );
              },
              drawing: (_0x4e1050, _0x524887) => {
                if (_0x4e1050["row"]["section"] === "accessories") {
                  let _0x41f4bf = ht(
                    _0x4e1050["row"],
                    _0x19450f,
                    _0x24c9f8["viewport"]["app"]["catalog"]?.["items"],
                    Ot,
                    Dt,
                  );
                  return _0x41f4bf
                    ? "<div\x20class=\x22bom-hardware-photo\x22><img\x20class=\x22bom-accessory-image\x22\x20data-hardware-image\x20alt=\x22商品图\x22\x20src=\x22" +
                        _0x41f4bf["src"] +
                        "\x22\x20hidden><p\x20class=\x22bom-notice\x22\x20data-hardware-fallback>待补商品图</p>" +
                        (_0x41f4bf["note"]
                          ? "<p\x20class=\x22bom-hardware-photo-note\x22>" +
                            _0x41f4bf["note"] +
                            "</p>"
                          : "") +
                        "</div>"
                    : "<p\x20class=\x22bom-notice\x22\x20data-hardware-fallback>待补商品图</p>";
                }
                if (!_0x4e1050["member"]) return "";
                if (_0x4e1050["row"]["section"] === "profiles") {
                  if (
                    !_0x7fbfef(_0x19450f, _0x4e1050["row"], _0x4e1050["member"]["id"], {
                      recipes: _0x53459b,
                    })
                  )
                    return "<p\x20class=\x22bom-notice\x22>该型材无需独立加工图（无孔或仅攻丝），完整规格、长度与攻丝信息已收录在「全部铝型材加工图\x20PDF\x20/\x20DXF」清单明细中。</p>";
                  let _0x52332b = _0x44af53(
                      _0x19450f,
                      _0x4e1050["row"],
                      _0x4e1050["member"]["id"],
                      { recipes: _0x53459b },
                    ),
                    _0x5603a9 = _0x524887 ?? _0x52332b["initialPageIndex"],
                    _0x13bfa0 = _0x39a949(
                      _0x19450f,
                      _0x4e1050["row"],
                      _0x4e1050["member"]["id"],
                      _0x5603a9,
                      { recipes: _0x53459b },
                    );
                  return {
                    src: "data:image/svg+xml," + encodeURIComponent(_0x13bfa0),
                    count: _0x52332b["count"],
                    index: _0x5603a9,
                  };
                }
                if (_0x4e1050["row"]["section"] !== "boards") return "";
                let _0x5bd60f = xt(_0x19450f, _0x4e1050["member"]["id"]),
                  _0x43d379 = [_0x5bd60f["polygon"], ..._0x5bd60f["holes"]],
                  _0x5c83ca = (_0x21de14) =>
                    _0x21de14["map"](([_0x3478d9, _0x5195b8]) => _0x3478d9 + "," + _0x5195b8)[
                      "join"
                    ]("\x20"),
                  _0x6ecfd4 = _0x5bd60f["bounds"];
                return (
                  "<svg\x20viewBox=\x22" +
                  (_0x6ecfd4["minX"] - 0xa) +
                  "\x20" +
                  (_0x6ecfd4["minY"] - 0xa) +
                  "\x20" +
                  (_0x6ecfd4["width"] + 0x14) +
                  "\x20" +
                  (_0x6ecfd4["height"] + 0x14) +
                  "\x22\x20role=\x22img\x22\x20aria-label=\x22真实板件轮廓\x22><polygon\x20points=\x22" +
                  _0x5c83ca(_0x43d379[0x0]) +
                  "\x22\x20fill=\x22#eaf3fb\x22\x20stroke=\x22#39779a\x22\x20stroke-width=\x221.5\x22/>" +
                  _0x43d379["slice"](0x1)
                    ["map"](
                      (_0x2c825c) =>
                        "<polygon\x20points=\x22" +
                        _0x2c825c["map"](([_0x21d481, _0x599f43]) => _0x21d481 + "," + _0x599f43)[
                          "join"
                        ]("\x20") +
                        "\x22\x20fill=\x22white\x22\x20stroke=\x22#39779a\x22\x20stroke-width=\x221.5\x22/>",
                    )
                    ["join"]("") +
                  "</svg>"
                );
              },
              "metal-preview": async (_0x47f846) => (
                _0x2d79db(),
                await _0x41b02d(_0x24c9f8, _0x19450f, _0x47f846["row"], _0x47f846["member"]["id"], {
                  recipes: _0x53459b,
                }),
                "已打开型材加工图"
              ),
              "metal-pdf": async (_0x110dab) =>
                (await _0x1ffe61(
                  _0x24c9f8,
                  _0x19450f,
                  _0x110dab["row"],
                  _0x110dab["member"]["id"],
                  { recipes: _0x53459b, format: "pdf" },
                ))
                  ? "单根铝型材\x20PDF\x20已导出"
                  : "已取消导出",
              "metal-dxf": async (_0x260175) =>
                (await _0x1ffe61(
                  _0x24c9f8,
                  _0x19450f,
                  _0x260175["row"],
                  _0x260175["member"]["id"],
                  { recipes: _0x53459b, format: "dxf" },
                ))
                  ? "单根铝型材\x20DXF\x20已导出"
                  : "已取消导出",
              "metal-all-pdf": async () => {
                _0x2d79db();
                let _0x5e2046 = _0x3a3d6c(_0x19450f, _0x4c98a, { recipes: _0x53459b });
                if (!_0x5e2046["entries"]["length"]) throw Error("当前工程没有可导出的铝型材");
                let _0xd90fcb = _0x24c9f8["viewport"]["app"]["installedConnectionStatus"];
                if (!_0xd90fcb) throw Error("连接加工状态检查尚未就绪");
                for (let _0x2b2cf8 of _0x5e2046["entries"]["filter"](
                  (_0x53e9b6) => _0x53e9b6["includeDrawing"],
                ))
                  for (let _0x3222c3 of _0x19450f["connections"] || [])
                    if (
                      _0x3222c3["machining"]?.["some"](
                        (_0x345371) => _0x345371["ownerEntityId"] === _0x2b2cf8["member"]["id"],
                      )
                    ) {
                      let _0xc3b887 = _0xd90fcb(_0x19450f, _0x3222c3);
                      if (_0xc3b887["state"] !== "valid")
                        throw Error(
                          "连接加工\x20" +
                            _0x3222c3["id"] +
                            "\x20已失效：" +
                            (_0xc3b887["reason"] || "加工数据未就绪"),
                        );
                    }
                let _0x291e49 = _0x2760d8((_0x19450f["name"] || "工程") + "-全部铝型材加工图.pdf");
                return (await _0x34f6e8(_0x19450f, {
                  format: "pdf",
                  name: _0x291e49,
                  generate: () => ({ html: _0x212260(_0x5e2046["data"]) }),
                  legacy: (_0xc6c7e1) =>
                    window["desktop"]?.["exportDrawingPdf"]?.(_0x291e49, _0xc6c7e1["html"]) ??
                    Promise["reject"](Error("PDF\x20导出需要桌面工作台")),
                }))
                  ? "全部铝型材加工图\x20PDF\x20已导出：共\x20" +
                      _0x5e2046["data"]["modelCount"] +
                      "\x20件型材（其中详细加工图\x20" +
                      _0x5e2046["data"]["drawingCount"] +
                      "\x20件，无孔/攻丝型材已全部收录清单明细）"
                  : "已取消导出";
              },
              "metal-all-dxf": async () => _0x5434b4["exportCadBatch"]("metal"),
              exportCadBatch: async (_0x27af60) => {
                _0x2d79db();
                let _0x494866 =
                    _0x27af60 === "metal"
                      ? { boards: [], pendingMaterials: [] }
                      : _0x13438d(_0x19450f),
                  _0x41841f = _0x494866["boards"],
                  _0x405c56 = _0x41841f["length"]
                    ? await _0x521ed9(
                        _0x41841f,
                        _0x19450f["boardLayout"]?.["settings"] || {},
                        window["desktop"]?.["prepareBoardContours"],
                      )
                    : [];
                _0x2d79db();
                let _0x3255c4 = _0x2760d8(
                    (_0x19450f["name"] || "工程") +
                      "-" +
                      (_0x27af60 === "all"
                        ? "全部构件"
                        : _0x27af60 === "metal"
                          ? "全部型材"
                          : "全部板件") +
                      "-CAD",
                  ),
                  _0x1659e3 = 0x0,
                  _0x42dd1c = 0x0;
                return (await _0x34f6e8(_0x19450f, {
                  kind: "selection",
                  formats: ["dxf"],
                  name: _0x3255c4,
                  generate: () => {
                    let _0x951792 = Xo(_0x19450f, _0x4c98a, _0x27af60, {
                      recipes: _0x53459b,
                      installedConnectionStatus:
                        _0x24c9f8["viewport"]["app"]["installedConnectionStatus"],
                      preparedBoards: _0x405c56,
                      includeZip: !0x1,
                    });
                    return (
                      (_0x1659e3 = _0x951792["count"]),
                      (_0x42dd1c = _0x951792["pending"]),
                      { cadFiles: _0x951792["cadFiles"] }
                    );
                  },
                }))
                  ? "已导出\x20" +
                      _0x1659e3 +
                      "\x20件\x20DXF；其中\x20" +
                      _0x42dd1c +
                      "\x20件为待核对参考，不能投产" +
                      (_0x494866["pendingMaterials"]["length"]
                        ? "；另有\x20" +
                          _0x494866["pendingMaterials"]["length"] +
                          "\x20块待指定材质，未包含在文件中"
                        : "")
                  : "已取消导出";
              },
              "board-dxf": async (_0x35f0e4) => {
                _0x2d79db();
                let _0x2d4877 = xt(_0x19450f, _0x35f0e4["member"]["id"]),
                  [_0x22ef24] = await _0x521ed9(
                    [_0x2d4877],
                    _0x19450f["boardLayout"]?.["settings"] || {},
                    window["desktop"]?.["prepareBoardContours"],
                  );
                _0x2d79db();
                let _0x2d4a34 = _0x22ef24["missingFastenerHoles"],
                  _0x43a2ff = _0x2760d8(
                    (_0x19450f["name"] || "工程") +
                      "-" +
                      (_0x22ef24["partNumber"] || _0x22ef24["id"]) +
                      "-" +
                      (_0x2d4a34 ? "轮廓DXF-未含固定件孔" : "板件") +
                      ".dxf",
                  );
                return (await _0x34f6e8(_0x19450f, {
                  format: "dxf",
                  name: _0x43a2ff,
                  generate: () => ({ data: _0x2442bc(_0x22ef24) }),
                  legacy: (_0x831888) =>
                    _0x24c9f8["files"]["exportText"](_0x43a2ff, _0x831888["data"]),
                }))
                  ? _0x2d4a34
                    ? "轮廓\x20DXF\x20已导出；固定件板孔未含、不可按完整加工图投产"
                    : "单件板材\x20DXF\x20已导出"
                  : "已取消导出";
              },
              boardGroups: (_0x325410 = null) => {
                _0x2d79db();
                let _0x5bdc96 = new Map();
                for (let _0x16628d of _0x325410 ? [xt(_0x19450f, _0x325410)] : _0x194ac0()) {
                  let _0xff6464 = _0x353b4c(_0x16628d["materialId"], _0x16628d["baseMaterialId"]),
                    _0xe6ca36 = JSON["stringify"]([_0xff6464, _0x16628d["thickness"]]);
                  (_0x5bdc96["has"](_0xe6ca36) ||
                    _0x5bdc96["set"](_0xe6ca36, {
                      materialId: _0xff6464,
                      material:
                        _0xff6464 === "acrylic-fluted" ? "直纹透明亚克力" : _0x16628d["material"],
                      thickness: _0x16628d["thickness"],
                      boards: [],
                    }),
                    _0x5bdc96["get"](_0xe6ca36)["boards"]["push"]({
                      id: _0x16628d["id"],
                      name: _0x16628d["name"],
                      grainAxis: _0x16628d["grainAxis"],
                    }));
                }
                return [..._0x5bdc96["values"]()];
              },
              boardLayoutSingle: async (_0x219d80, _0xb81659) => {
                _0x2d79db();
                let _0x5b32e0 = await _0x521ed9(
                  [xt(_0x19450f, _0x219d80)],
                  _0xb81659,
                  window["desktop"]?.["prepareBoardContours"],
                );
                return (
                  _0x2d79db(),
                  {
                    layout: await _0x336c31(
                      _0x5b32e0,
                      _0xb81659,
                      window["desktop"]?.["nestPreparedBoards"],
                    ),
                    reason: null,
                    pendingMaterials: [],
                  }
                );
              },
              boardLayout: async (_0x3bfd2a, _0x50f612) => {
                _0x50f612 &&
                  _0x3bfd2a["groups"]?.["some"](
                    (_0xa6d106) =>
                      _0xa6d106["materialId"] === "acrylic-fluted" &&
                      _0xa6d106["grainAxis"] !==
                        _0x19450f["boardLayout"]?.["settings"]?.["groups"]?.["find"](
                          (_0x414084) =>
                            _0x414084["materialId"] === _0xa6d106["materialId"] &&
                            _0x414084["thickness"] === _0xa6d106["thickness"],
                        )?.["grainAxis"],
                  ) &&
                  (_0x50f612 = !0x1);
                let _0x25113c = _0x132c6c(),
                  _0x9329d3 = _0x25113c["boards"],
                  _0x2d0621 = _0x25113c["pendingMaterials"],
                  _0x488d05 = _0x50f612 ? _0x19450f["boardLayout"]?.["settings"] : null,
                  _0x175fe0 = (_0x253d5e) =>
                    _0x521ed9(_0x9329d3, _0x253d5e, window["desktop"]?.["prepareBoardContours"]),
                  _0x55b2f1 = await _0x175fe0(_0x488d05 || _0x3bfd2a);
                if ((_0x2d79db(), _0x50f612)) {
                  let _0x6b308 = _0x4d1d21(_0x19450f, _0x55b2f1);
                  if (_0x6b308["layout"]) return { ..._0x6b308, pendingMaterials: _0x2d0621 };
                  if (_0x6b308["reason"])
                    return (
                      _0x488d05 && (_0x55b2f1 = await _0x175fe0(_0x3bfd2a)),
                      _0x2d79db(),
                      {
                        layout: await _0x336c31(
                          _0x55b2f1,
                          _0x3bfd2a,
                          window["desktop"]?.["nestPreparedBoards"],
                        ),
                        reason: _0x9329d3["reduce"](
                          (_0x4de78d, _0x3b9a0b) =>
                            _0x4de78d["replaceAll"](
                              _0x3b9a0b["id"],
                              _0x3b9a0b["name"] || _0x3b9a0b["id"],
                            ),
                          _0x6b308["reason"],
                        ),
                        pendingMaterials: _0x2d0621,
                      }
                    );
                }
                return {
                  layout: await _0x336c31(
                    _0x55b2f1,
                    _0x3bfd2a,
                    window["desktop"]?.["nestPreparedBoards"],
                  ),
                  reason: null,
                  pendingMaterials: _0x2d0621,
                };
              },
              boardMove: (_0x5ed33a, _0x41878a, _0xd69d8e, _0x5618bf) => (
                _0x2d79db(),
                _0x420a58(_0x5ed33a, _0x41878a, _0xd69d8e, _0x5618bf)
              ),
              "board-save": (_0x425d60, _0x3d0d06) => {
                if (
                  (_0x2d79db(),
                  _0x3d0d06 || _0x194ac0(),
                  !_0x3d0d06?.["sheets"] || !Array["isArray"](_0x3d0d06["unplaced"]))
                )
                  throw Error("当前工程没有可保存的排版");
                return (
                  _0x24c9f8["document"]["transact"]("保存板材排版", (_0x322360) => {
                    _0x322360["boardLayout"] = _0x16dfbf(_0x322360, _0x3d0d06);
                  }),
                  (_0x19450f = _0x24c9f8["document"]["read"]()),
                  (_0x38692a = JSON["stringify"](_0x19450f)),
                  _0x2cb262(),
                  "排版已写入当前工程" +
                    (_0x3d0d06["unplaced"]["length"]
                      ? "；仍有\x20" + _0x3d0d06["unplaced"]["length"] + "\x20块未排"
                      : "") +
                    "。请保存工程文件。"
                );
              },
              "board-preflight": (_0xeef899, _0x31dbaa) => {
                if (
                  (_0x2d79db(),
                  _0x31dbaa || _0x194ac0(),
                  !_0x31dbaa?.["sheets"] || !Array["isArray"](_0x31dbaa["unplaced"]))
                )
                  throw Error("当前工程没有排版结果");
                return (
                  "已排\x20" +
                  _0x31dbaa["sheets"]["reduce"](
                    (_0x2baa53, _0x531ec2) => _0x2baa53 + _0x531ec2["placements"]["length"],
                    0x0,
                  ) +
                  "\x20块，" +
                  _0x31dbaa["sheets"]["length"] +
                  "\x20张原片" +
                  (_0x31dbaa["sheets"]
                    ["flatMap"]((_0x2c1205) => _0x2c1205["placements"])
                    ["filter"]((_0x3de752) => _0x3de752["board"]["missingFastenerHoles"])["length"]
                    ? "；固定件板孔未核实\x20" +
                      _0x31dbaa["sheets"]
                        ["flatMap"]((_0x4733c4) => _0x4733c4["placements"])
                        ["filter"]((_0x459277) => _0x459277["board"]["missingFastenerHoles"])[
                        "length"
                      ] +
                      "\x20块，仅轮廓\x20DXF"
                    : "") +
                  (_0x31dbaa["unplaced"]?.["length"]
                    ? "；另有\x20" + _0x31dbaa["unplaced"]["length"] + "\x20块未排，请查看列表"
                    : "") +
                  "。"
                );
              },
              "board-sheet": async (_0x585329, _0x313cd2, _0x8bfb90) => {
                (_0x2d79db(), _0x313cd2 || _0x194ac0());
                let _0x5a77db = _0x313cd2?.["sheets"][_0x8bfb90];
                if (!_0x5a77db) throw Error("没有选中的原片");
                let _0x234751 = _0x5a77db["placements"]["some"](
                    (_0x4615fe) => _0x4615fe["board"]["missingFastenerHoles"],
                  ),
                  _0x3a7dc9 = bo(_0x5a77db);
                return (await _0x34f6e8(_0x19450f, {
                  format: "dxf",
                  name: _0x3a7dc9,
                  generate: () => ({ data: _0x58cc00(_0x5a77db) }),
                  legacy: (_0xc49a45) =>
                    _0x24c9f8["files"]["exportText"](_0x3a7dc9, _0xc49a45["data"]),
                }))
                  ? _0x5a77db["id"] +
                      "\x20" +
                      (_0x234751
                        ? "轮廓\x20DXF\x20已导出，固定件板孔未含"
                        : "原片\x20DXF\x20已导出") +
                      (_0x313cd2["unplaced"]?.["length"]
                        ? "；另有\x20" + _0x313cd2["unplaced"]["length"] + "\x20块未排"
                        : "")
                  : "已取消导出";
              },
              "board-batch": async (_0x2fc221, _0x12ebfb) => {
                if ((_0x2d79db(), _0x12ebfb || _0x194ac0(), !_0x12ebfb?.["sheets"]?.["length"]))
                  throw Error("没有已排原片可导出");
                let _0x2c8418 = _0x2760d8((_0x19450f["name"] || "工程") + "-原片轮廓DXF");
                return (await _0x34f6e8(_0x19450f, {
                  kind: "selection",
                  formats: ["dxf"],
                  name: _0x2c8418,
                  generate: () => ({ cadFiles: ho(_0x12ebfb) }),
                }))
                  ? "已导出\x20" +
                      _0x12ebfb["sheets"]["length"] +
                      "\x20张已排原片\x20DXF" +
                      (_0x12ebfb["unplaced"]?.["length"]
                        ? "；另有\x20" +
                          _0x12ebfb["unplaced"]["length"] +
                          "\x20块未排，未包含在导出中"
                        : "")
                  : "已取消导出";
              },
              camProfileRead: () =>
                window["desktop"]?.["readCamProfile"]?.() ?? Promise["resolve"](null),
              boardSettingsRead: () => _0x2efebb("board-cad"),
              boardSettingsWrite: (_0x5bc74a) => _0x333fb6("board-cad", _0x5bc74a),
              camProfileImport: () =>
                window["desktop"]?.["importCamProfile"]?.() ??
                Promise["reject"](Error("机床配置导入需要桌面工作台")),
              "board-nc": async (_0x482c53, _0x39a50a) => {
                if ((_0x2d79db(), !_0x39a50a?.["sheets"]?.["length"]))
                  throw Error("没有已排原片可生成\x20NC");
                let _0x529aa3 = await window["desktop"]?.["readCamProfile"]?.();
                if (!_0x529aa3?.["hash"]) throw Error("请先导入并确认机床配置\x20JSON");
                let _0x368513 = _0x50f531(_0x39a50a);
                if ((_0x2d79db(), !window["desktop"]?.["exportBoardNc"]))
                  throw Error("木板\x20NC\x20导出需要桌面工作台");
                let _0x5744f7 = await window["desktop"]["exportBoardNc"]({
                  projectId: _0x19450f["licenseProjectId"],
                  snapshot: _0x19450f,
                  preview: _0x368513,
                  profileHash: _0x529aa3["hash"],
                  basename: _0x2760d8(_0x19450f["name"] || "工程"),
                });
                return _0x5744f7?.["paymentRequired"]
                  ? (_0x366b3e(_0x19450f["licenseProjectId"], _0x5744f7),
                    _0x5744f7["message"] || "导出失败")
                  : _0x5744f7?.["canceled"]
                    ? "已取消导出"
                    : "已导出\x20" +
                      _0x5744f7["count"] +
                      "\x20份木板\x20NC\x20·\x20" +
                      (_0x5744f7["verificationState"] || "待机床校核");
              },
            },
            _0x4c98a = null,
            _0x11a699 = null,
            _0x5ea67d = null,
            _0x5ac99c = { images: {}, photoNotes: {} },
            _0xd796a8 = !0x1,
            _0xc52097 = 0x0,
            _0x56c1b6 = new Map(),
            _0x57e94b = () => (
              _0xd796a8 ||
                ((_0x5ac99c = uo(
                  _0x11a699,
                  _0x19450f,
                  _0x56c1b6,
                  _0x24c9f8["viewport"]["app"]["catalog"]?.["items"],
                  _0x24c9f8["viewport"]["app"]["materials"],
                )),
                (_0xd796a8 = !0x0)),
              _0x5ac99c
            ),
            _0x429899 = () => (
              _0x5ea67d ||
                ((_0x5ea67d = Za(_0x4c98a, _0x5434b4)),
                _0x330477["insertBefore"](_0x5ea67d, _0x41c043)),
              _0x5ea67d
            ),
            _0x330477 = document["createElement"]("section");
          ((_0x330477["className"] = "bom-workbench-dialog"), (_0x330477["hidden"] = !0x0));
          let _0x41c043 = document["createElement"]("div");
          _0x41c043["className"] = "bom-actions";
          let _0x3105dc = document["createElement"]("button");
          ((_0x3105dc["type"] = "button"),
            (_0x3105dc["textContent"] = "返回物料清单"),
            (_0x3105dc["onclick"] = () => {
              ((_0x330477["hidden"] = !0x0),
                _0x39bfb2["classList"]["remove"]("bom-workbench-active"));
            }),
            _0x41c043["append"](_0x3105dc));
          let _0x44511c = document["createElement"]("header");
          _0x44511c["textContent"] = "图纸与排版工作台";
          let _0x4b7c8c = document["createElement"]("button");
          ((_0x4b7c8c["type"] = "button"),
            (_0x4b7c8c["textContent"] = "关闭"),
            (_0x4b7c8c["onclick"] = () => _0x3105dc["click"]()),
            _0x44511c["append"](_0x4b7c8c),
            _0x330477["append"](_0x44511c, _0x41c043));
          let _0x9689f8 = () =>
              new Map(
                [..._0x11abf2["querySelectorAll"](".bom-list-page\x20[data-bom-row]")]["map"](
                  (_0x431ce8) => [Number(_0x431ce8["dataset"]["bomRow"]), _0x431ce8],
                ),
              ),
            _0x52fba2 = () => {
              if (typeof _0x11abf2["querySelectorAll"] != "function") return;
              let _0x455754 = _0x9689f8();
              _0x11a699["rows"]["forEach"]((_0x151d8a, _0x5f5b2b) => {
                let _0x216c84 = _0x455754["get"](_0x151d8a["position"]),
                  _0x56bfa3 = _0x216c84?.["querySelectorAll"]("td")[0x1];
                if (!_0x56bfa3) return;
                let _0x5bd2fd = document["createElement"]("button");
                ((_0x5bd2fd["type"] = "button"),
                  (_0x5bd2fd["dataset"]["purchaseEdit"] = String(_0x5f5b2b)),
                  (_0x5bd2fd["textContent"] = "编辑采购"),
                  (_0x5bd2fd["style"]["cssText"] =
                    "display:block;margin-top:3px;padding:0;border:0;background:none;color:#294f78;font:12px\x20\x22Microsoft\x20YaHei\x22,sans-serif;text-align:left;cursor:pointer"),
                  (_0x56bfa3["querySelector"](".list-item-name")?.["parentElement"] || _0x56bfa3)[
                    "append"
                  ](_0x5bd2fd));
                let _0x1cb414 = document["createElement"]("textarea");
                ((_0x1cb414["dataset"]["purchaseRemark"] = String(_0x5f5b2b)),
                  _0x1cb414["setAttribute"](
                    "aria-label",
                    "位置\x20" + _0x151d8a["position"] + "\x20备注",
                  ),
                  (_0x1cb414["maxLength"] = 0x7d0),
                  (_0x1cb414["value"] = _0x151d8a["remark"] || ""),
                  (_0x1cb414["style"]["cssText"] =
                    "flex:1;min-width:0;box-sizing:border-box;min-height:30px;height:30px;resize:vertical;font:inherit"),
                  (_0x1cb414["placeholder"] = "填写备注"));
                let _0xb674e2 = document["createElement"]("button");
                ((_0xb674e2["type"] = "button"),
                  (_0xb674e2["className"] = "purchase-remove-btn"),
                  (_0xb674e2["dataset"]["purchaseRemove"] = String(_0x5f5b2b)),
                  (_0xb674e2["textContent"] = "×"),
                  (_0xb674e2["title"] = "从清单中删除此项"),
                  _0xb674e2["setAttribute"]("aria-label", "删除位置\x20" + _0x151d8a["position"]));
                let _0x43638c = document["createElement"]("div");
                ((_0x43638c["className"] = "purchase-remark-row"),
                  _0x43638c["append"](_0x1cb414, _0xb674e2));
                let _0x424bb8 = _0x216c84["querySelector"]("td.list-note");
                if (
                  (_0x424bb8?.["querySelector"](".list-user-remark")?.["remove"](),
                  _0x424bb8?.["prepend"](_0x43638c),
                  !(_0x151d8a["section"] !== "profiles" && _0x151d8a["section"] !== "accessories"))
                )
                  for (let [_0x2d282f, _0x36dd7e, _0x3c5ba4] of _0x151d8a["section"] === "profiles"
                    ? [
                        ["wallThicknessMm", "壁厚", ["1.5", "1.8", "2", "2.5", "3"]],
                        ["color", "颜色", ["银色", "黑色", "白色"]],
                      ]
                    : [["color", "颜色", ["银色", "黑色", "白色"]]]) {
                    let _0x475a5 = document["createElement"]("span");
                    _0x475a5["className"] = "purchase-choice";
                    let _0x218987 = document["createElement"]("select");
                    (_0x218987["setAttribute"]("aria-label", _0x36dd7e),
                      (_0x218987["dataset"]["purchaseChoice"] = _0x2d282f),
                      (_0x218987["dataset"]["purchaseRow"] = String(_0x5f5b2b)));
                    for (let [_0x2c9e95, _0x588832] of [
                      ["", "选择"],
                      ..._0x3c5ba4["map"]((_0x54e121) => [
                        _0x54e121,
                        _0x2d282f === "wallThicknessMm" ? _0x54e121 + "\x20mm" : _0x54e121,
                      ]),
                      ["custom", "自定义"],
                    ])
                      _0x218987["append"](new Option(_0x588832, _0x2c9e95));
                    let _0x32ab21 =
                      _0x151d8a[_0x2d282f] == null ? "" : String(_0x151d8a[_0x2d282f]);
                    (_0x32ab21 &&
                      !_0x3c5ba4["includes"](_0x32ab21) &&
                      (_0x218987["querySelector"]("[value=\x22custom\x22]")["textContent"] =
                        _0x2d282f === "wallThicknessMm" ? _0x32ab21 : "自定义：" + _0x32ab21),
                      (_0x218987["value"] = _0x3c5ba4["includes"](_0x32ab21)
                        ? _0x32ab21
                        : _0x32ab21
                          ? "custom"
                          : ""));
                    let _0x327bd4 = document["createElement"]("input");
                    ((_0x327bd4["dataset"]["purchaseCustom"] = _0x2d282f),
                      (_0x327bd4["dataset"]["purchaseRow"] = String(_0x5f5b2b)),
                      _0x327bd4["setAttribute"]("aria-label", "自定义" + _0x36dd7e),
                      (_0x327bd4["placeholder"] = _0x2d282f === "wallThicknessMm" ? "mm" : "颜色"),
                      (_0x327bd4["value"] = _0x218987["value"] === "custom" ? _0x32ab21 : ""),
                      (_0x327bd4["hidden"] = !0x0),
                      _0x475a5["append"](_0x218987, _0x327bd4),
                      _0x216c84["querySelector"](
                        _0x2d282f === "wallThicknessMm" ? "td.list-wall" : "td.list-color",
                      )?.["replaceChildren"](_0x475a5));
                  }
              });
              let _0x3557e = _0x11abf2["querySelector"](
                ".bom-list-page\x20[data-bom-section=accessories]\x20h2",
              );
              if (_0x3557e) {
                let _0x1cc58b = document["createElement"]("button");
                ((_0x1cc58b["type"] = "button"),
                  (_0x1cc58b["dataset"]["purchaseAdd"] = ""),
                  (_0x1cc58b["textContent"] = "新增配件"),
                  _0x3557e["append"](_0x1cc58b));
              }
              if (_0x11a699["removedCount"] > 0x0) {
                let _0x51f76d = _0x11abf2["querySelector"](".bom-list-page\x20.list-main-title");
                if (_0x51f76d) {
                  let _0x3d26a = document["createElement"]("button");
                  ((_0x3d26a["type"] = "button"),
                    (_0x3d26a["className"] = "purchase-restore-btn"),
                    (_0x3d26a["dataset"]["purchaseRestoreRemoved"] = ""),
                    (_0x3d26a["textContent"] =
                      "已删除\x20" + _0x11a699["removedCount"] + "\x20项\x20·\x20恢复全部"),
                    _0x51f76d["append"](_0x3d26a));
                }
              }
            },
            _0x4aa185 = () => {
              try {
                ((_0x4c98a = _0x22d1a5(_0x19450f, { recipes: _0x53459b, ..._0x3e3662() })),
                  (_0x11a699 = _0x264b1e(_0x4c98a, _0x19450f["bomPurchase"])),
                  (_0x4e8bca["hidden"] = !_0x105845),
                  (_0xe25b2c["hidden"] = _0x105845));
                for (let _0x5c3323 of _0x51d724) _0x5c3323["hidden"] = !_0x105845;
                if (!_0x105845) {
                  ((_0x5ac99c = { images: {}, photoNotes: {} }),
                    (_0xd796a8 = !0x1),
                    _0xc52097++,
                    _0x11abf2["replaceChildren"]());
                  let _0x557820 = document["createElement"]("section"),
                    _0x12ab72 = document["createElement"]("h1"),
                    _0x5e795e = document["createElement"]("p"),
                    _0x3e8ba9 = document["createElement"]("dl");
                  ((_0x557820["className"] = "report-summary"),
                    (_0x3e8ba9["className"] = "report-counts"),
                    (_0x12ab72["textContent"] =
                      _0x11a699["meta"]["project"] || _0x19450f["name"] || "工程"),
                    (_0x5e795e["textContent"] = "清单摘要"));
                  for (let [_0x4c0ade, _0x54fb1f] of [
                    ["profiles", "型材"],
                    ["boards", "板材"],
                    ["accessories", "配件"],
                  ]) {
                    let _0x4a0906 = document["createElement"]("div"),
                      _0x1bd0bf = document["createElement"]("dt"),
                      _0x162ffd = document["createElement"]("dd"),
                      _0x32b2d6 = document["createElement"]("small");
                    ((_0x1bd0bf["textContent"] = _0x54fb1f),
                      (_0x162ffd["textContent"] = _0x11a699["rows"]["filter"](
                        (_0xf10649) => _0xf10649["section"] === _0x4c0ade,
                      )["length"]),
                      (_0x32b2d6["textContent"] = "类"),
                      _0x162ffd["append"](_0x32b2d6),
                      _0x4a0906["append"](_0x1bd0bf, _0x162ffd),
                      _0x3e8ba9["append"](_0x4a0906));
                  }
                  (_0x557820["append"](_0x12ab72, _0x5e795e, _0x3e8ba9, _0x6665c4, _0x40c418),
                    _0x11abf2["append"](_0x557820),
                    _0x546dee["replaceChildren"]());
                  return;
                }
                (_0x40c418["parentElement"] !== _0x33bc9b &&
                  _0x33bc9b["insertBefore"](_0x40c418, _0x123d83),
                  (_0x5ac99c = { images: {}, photoNotes: {} }),
                  (_0xd796a8 = !0x1));
                let _0x4758ce = ++_0xc52097,
                  _0x2a4976 = _0x39bfb2["open"] ? _0x57e94b() : {};
                if (
                  ((_0x11abf2["innerHTML"] = rt + _0x3cba37(_0x11a699, _0x2a4976)),
                  _0x52fba2(),
                  (_0x546dee["innerHTML"] = _0x9fbae(_0x4c98a)),
                  _0x5ea67d && _0x5ea67d["update"](_0x4c98a),
                  (_0x123d83["textContent"] = _0x11a699["purchaseIssues"]["join"]("；")),
                  !_0x39bfb2["open"])
                ) {
                  let _0x4bea20 = _0x39bfb2["ownerDocument"] || document;
                  (
                    (_0x4bea20["defaultView"] || window)["requestAnimationFrame"] ||
                    requestAnimationFrame
                  )(() =>
                    setTimeout(() => {
                      if (!(_0x4758ce !== _0xc52097 || !_0x39bfb2["open"]))
                        try {
                          let _0x406393 = _0x57e94b(),
                            _0x4c76d7 = _0x9689f8();
                          _0x11a699["rows"]["forEach"]((_0x550a34) => {
                            let _0x56833f = _0x406393["images"][_0x550a34["position"]],
                              _0x11f434 = _0x4c76d7["get"](_0x550a34["position"])?.[
                                "querySelector"
                              ](".list-missing");
                            if (!_0x56833f || !_0x11f434) return;
                            let _0x5cefc6 = _0x4bea20["createElement"]("img");
                            ((_0x5cefc6["className"] =
                              "list-thumb" +
                              (_0x550a34["section"] === "accessories" ? "" : "\x20list-geometry")),
                              (_0x5cefc6["src"] = _0x56833f),
                              (_0x5cefc6["alt"] = _0x5b5e43(_0x550a34)["shortName"]),
                              _0x11f434["replaceWith"](_0x5cefc6));
                          });
                        } catch (_0x3e1d23) {
                          _0x123d83["textContent"] = _0x3e1d23["message"];
                        }
                    }, 0x0),
                  );
                }
              } catch (_0x153103) {
                ((_0x4c98a = null),
                  _0x11abf2["replaceChildren"](),
                  (_0x123d83["textContent"] = _0x153103["message"]));
              }
            },
            _0x579dc6 = () => {
              ((_0x19450f = _0x24c9f8["document"]["read"]()),
                (_0x38692a = JSON["stringify"](_0x19450f)),
                _0x4aa185());
            },
            _0x2cb262 = () => {
              _0x105845 &&
                ((_0x105845 = !0x1),
                (_0x384be0["textContent"] = ""),
                _0x39bfb2["classList"]["remove"]("bom-workbench-active"),
                (_0x330477["hidden"] = !0x0),
                _0x5ea67d?.["remove"](),
                (_0x5ea67d = null),
                _0x4aa185());
            },
            _0x201868 = () =>
              JSON["stringify"](_0x24c9f8["viewport"]["app"]["doc"]["state"]) !== _0x38692a,
            _0x1dc92f = () => {
              ((_0x123d83["textContent"] = "工程已变化，请重新打开清单"),
                _0x24c9f8["ui"]["message"](_0x123d83["textContent"], !0x0));
            },
            _0x17b5b9 = () => {
              if (!_0x4cbc92["size"]) return !0x0;
              if (_0x201868()) return (_0x1dc92f(), !0x1);
              try {
                _0x3e3662();
                let _0x1bc996 = _0x24c9f8["document"]["read"]()["bomSettings"] || {},
                  _0x2d95aa = { ..._0x1bc996 };
                for (let _0x24e243 of _0x4cbc92) {
                  let _0x259f7d =
                    _0x2d0220[_0x24e243]["type"] === "number"
                      ? Number(_0x2d0220[_0x24e243]["value"])
                      : _0x2d0220[_0x24e243]["value"];
                  _0x259f7d === "" && _0x2d0220[_0x24e243]["type"] !== "number"
                    ? delete _0x2d95aa[_0x24e243]
                    : (_0x2d95aa[_0x24e243] = _0x259f7d);
                }
                let _0x909a56 = JSON["stringify"](_0x2d95aa) !== JSON["stringify"](_0x1bc996);
                return (
                  _0x909a56 &&
                    _0x24c9f8["document"]["transact"]("修改物料清单设置", (_0x4c9057) => {
                      Object["keys"](_0x2d95aa)["length"]
                        ? (_0x4c9057["bomSettings"] = _0x2d95aa)
                        : delete _0x4c9057["bomSettings"];
                    }),
                  _0x4cbc92["clear"](),
                  _0x909a56 && _0x579dc6(),
                  !0x0
                );
              } catch (_0x44ff67) {
                return (
                  (_0x123d83["textContent"] = _0x44ff67["message"]),
                  _0x24c9f8["ui"]["message"](_0x44ff67["message"], !0x0),
                  !0x1
                );
              }
            },
            _0xba2b2c = (_0x26b91c) => {
              let _0x40d8f9 = _0x26b91c["members"]?.[0x0],
                _0x2e23a7 = _0x40d8f9?.["profileSourceId"] || _0x40d8f9?.["componentId"];
              return _0x2e23a7
                ? "source:" + _0x2e23a7
                : "catalog:" + _0x26b91c["code"] + ":" + _0x26b91c["stockName"];
            };
          (_0x11abf2["addEventListener"]("change", (_0x31b097) => {
            let _0x34415d = _0x31b097["target"]["closest"]("[data-purchase-remark]");
            if (!_0x34415d) return;
            let _0x2f7003 = _0x11a699["rows"][Number(_0x34415d["dataset"]["purchaseRemark"])];
            if (_0x2f7003)
              try {
                if ((_0x2d79db(), !_0x17b5b9())) return;
                let _0x3c0369 = _0x34415d["value"]["trim"]();
                if (_0x3c0369["length"] > 0x7d0) throw Error("备注最多\x202000\x20字");
                let _0x547189 = structuredClone(
                  _0x19450f["bomPurchase"] || { version: 0x1, overrides: [], items: [] },
                );
                if (_0x2f7003["manualPurchase"]) {
                  let _0x1df839 = _0x547189["items"]["find"](
                    (_0x106db8) => "manual:" + _0x106db8["id"] === _0x2f7003["sourceKey"],
                  );
                  if (!_0x1df839) throw Error("手填采购项已变化，请重新打开清单");
                  _0x1df839["remark"] = _0x3c0369;
                } else
                  for (let _0x3e7d90 of _0x2f7003["sourceRows"] || [_0x2f7003]) {
                    if (_0x3e7d90["purchaseStale"]) throw Error("采购来源已变化，请先复核旧设置");
                    let _0x3dbbe5 = _0x547189["overrides"]["findIndex"](
                        (_0x26ba5b) => _0x26ba5b["sourceKey"] === _0x3e7d90["sourceKey"],
                      ),
                      _0x5c716f = _0x3dbbe5 < 0x0 ? null : _0x547189["overrides"][_0x3dbbe5];
                    if (_0x5c716f && _0x5c716f["sourceSignature"] !== _0x3e7d90["sourceSignature"])
                      throw Error("采购来源已变化，请先复核旧设置");
                    let _0x693f1 = _0x5c716f
                      ? { ..._0x5c716f, remark: _0x3c0369 }
                      : {
                          sourceKey: _0x3e7d90["sourceKey"],
                          sourceSignature: _0x3e7d90["sourceSignature"],
                          name: _0x5b5e43(_0x3e7d90)["shortName"],
                          spec: "",
                          quantity: _0x3e7d90["quantity"],
                          unit: _0x3e7d90["unit"],
                          remark: _0x3c0369,
                        };
                    _0x3dbbe5 < 0x0
                      ? _0x547189["overrides"]["push"](_0x693f1)
                      : (_0x547189["overrides"][_0x3dbbe5] = _0x693f1);
                  }
                (_0x24c9f8["document"]["transact"]("修改采购备注", (_0x5a778f) => {
                  _0x5a778f["bomPurchase"] = _0x547189;
                }),
                  _0x579dc6());
              } catch (_0x53082c) {
                _0x24c9f8["ui"]["message"](_0x53082c["message"], !0x0);
              }
          }),
            _0x11abf2["addEventListener"]("change", (_0x5a68ae) => {
              let _0x3b08a5 = _0x5a68ae["target"]["closest"](
                "[data-purchase-choice],[data-purchase-custom]",
              );
              if (!_0x3b08a5) return;
              let _0xf59e1d =
                  _0x3b08a5["dataset"]["purchaseChoice"] || _0x3b08a5["dataset"]["purchaseCustom"],
                _0x5da4de = _0x11a699["rows"][Number(_0x3b08a5["dataset"]["purchaseRow"])],
                _0x1b78a0 = _0x4c98a?.["rows"]["find"](
                  (_0x37b331) => _0x37b331["sourceKey"] === _0x5da4de?.["sourceKey"],
                );
              if (
                !_0x5da4de ||
                (_0x5da4de["section"] !== "profiles" && _0x5da4de["section"] !== "accessories")
              )
                return;
              let _0x44a09f = _0x3b08a5["closest"](".purchase-choice"),
                _0x23b30f = _0x44a09f["querySelector"]("select"),
                _0x2714d4 = _0x44a09f["querySelector"]("input");
              if (_0x3b08a5 === _0x23b30f && _0x23b30f["value"] === "custom") {
                ((_0x2714d4["hidden"] = !0x1), _0x2714d4["focus"]());
                return;
              }
              let _0xbcb7cd =
                _0x23b30f["value"] === "custom" ? _0x2714d4["value"]["trim"]() : _0x23b30f["value"];
              try {
                if ((_0x2d79db(), !_0x17b5b9())) return;
                if (
                  _0xf59e1d === "wallThicknessMm" &&
                  _0xbcb7cd &&
                  (!Number["isFinite"](Number(_0xbcb7cd)) ||
                    Number(_0xbcb7cd) <= 0x0 ||
                    Number(_0xbcb7cd) > 0x64)
                )
                  throw Error("壁厚须为\x200\x20到\x20100\x20mm\x20之间的有效数值");
                if (_0xf59e1d === "color" && _0xbcb7cd["length"] > 0x64)
                  throw Error("颜色名称过长");
                let _0x591549 = structuredClone(
                  _0x19450f["bomPurchase"] || { version: 0x1, overrides: [], items: [] },
                );
                if (_0x5da4de["section"] === "accessories") {
                  if (_0x5da4de["manualPurchase"]) {
                    let _0x20ab7f = _0x591549["items"]["find"](
                      (_0xf18bb) => "manual:" + _0xf18bb["id"] === _0x5da4de["sourceKey"],
                    );
                    if (!_0x20ab7f) throw Error("手填采购项已变化，请重新打开清单");
                    _0xbcb7cd ? (_0x20ab7f["color"] = _0xbcb7cd) : delete _0x20ab7f["color"];
                  } else {
                    if (_0x5da4de["purchaseStale"]) throw Error("采购来源已变化，请先复核旧设置");
                    for (let _0x8c1302 of _0x5da4de["sourceRows"] || [_0x1b78a0]) {
                      let _0x4f24ce = _0x591549["overrides"]["findIndex"](
                          (_0x440e32) => _0x440e32["sourceKey"] === _0x8c1302?.["sourceKey"],
                        ),
                        _0x51bd30 = _0x4f24ce < 0x0 ? null : _0x591549["overrides"][_0x4f24ce];
                      if (
                        !_0x8c1302 ||
                        (_0x51bd30 && _0x51bd30["sourceSignature"] !== _0x8c1302["sourceSignature"])
                      )
                        throw Error("采购来源已变化，请先复核旧设置");
                      let _0x28ceeb = _0x51bd30
                        ? { ..._0x51bd30 }
                        : {
                            sourceKey: _0x8c1302["sourceKey"],
                            sourceSignature: _0x8c1302["sourceSignature"],
                            name: _0x5b5e43(_0x8c1302)["shortName"],
                            spec: "",
                            quantity: _0x8c1302["quantity"],
                            unit: _0x8c1302["unit"],
                          };
                      (_0xbcb7cd ? (_0x28ceeb["color"] = _0xbcb7cd) : delete _0x28ceeb["color"],
                        _0x4f24ce < 0x0
                          ? _0x591549["overrides"]["push"](_0x28ceeb)
                          : (_0x591549["overrides"][_0x4f24ce] = _0x28ceeb));
                    }
                  }
                  (_0x24c9f8["document"]["transact"]("修改配件采购颜色", (_0x51e52b) => {
                    _0x51e52b["bomPurchase"] = _0x591549;
                  }),
                    _0x579dc6());
                  return;
                }
                let _0x8b36c0 = _0x4c98a["rows"]["filter"](
                  (_0x4a4c1c) =>
                    _0x4a4c1c["section"] === "profiles" &&
                    _0xba2b2c(_0x4a4c1c) === _0xba2b2c(_0x1b78a0),
                );
                for (let _0x4fc1fe of _0x8b36c0) {
                  let _0x44510a = _0x591549["overrides"]["findIndex"](
                      (_0xa499d6) => _0xa499d6["sourceKey"] === _0x4fc1fe["sourceKey"],
                    ),
                    _0x592a4d =
                      _0x44510a < 0x0 ||
                      _0x591549["overrides"][_0x44510a]["sourceSignature"] !==
                        _0x4fc1fe["sourceSignature"]
                        ? {}
                        : _0x591549["overrides"][_0x44510a],
                    _0x154e7e = {
                      name: _0x5b5e43(_0x4fc1fe)["shortName"],
                      spec: "",
                      quantity: _0x4fc1fe["quantity"],
                      unit: _0x4fc1fe["unit"],
                      ..._0x592a4d,
                      sourceKey: _0x4fc1fe["sourceKey"],
                      sourceSignature: _0x4fc1fe["sourceSignature"],
                    };
                  (_0xbcb7cd
                    ? (_0x154e7e[_0xf59e1d] =
                        _0xf59e1d === "wallThicknessMm" ? Number(_0xbcb7cd) : _0xbcb7cd)
                    : delete _0x154e7e[_0xf59e1d],
                    _0x44510a < 0x0
                      ? _0x591549["overrides"]["push"](_0x154e7e)
                      : (_0x591549["overrides"][_0x44510a] = _0x154e7e));
                }
                (_0x24c9f8["document"]["transact"]("同型号批量修改采购规格", (_0x1cf44f) => {
                  _0x1cf44f["bomPurchase"] = _0x591549;
                }),
                  _0x579dc6(),
                  _0x24c9f8["ui"]["message"](
                    "已同步\x20" +
                      _0x8b36c0["length"] +
                      "\x20行同型号铝型材的" +
                      (_0xf59e1d === "color" ? "颜色" : "壁厚") +
                      "采购设置",
                  ));
              } catch (_0xa6056b) {
                (_0x24c9f8["ui"]["message"](_0xa6056b["message"], !0x0), _0x4aa185());
              }
            }),
            _0x11abf2["addEventListener"]("click", (_0x4292c4) => {
              let _0x2598a6 = _0x4292c4["target"]["closest"]("[data-purchase-edit]"),
                _0x5b9613 = _0x4292c4["target"]["closest"]("[data-purchase-add]"),
                _0x54b460 = _0x4292c4["target"]["closest"]("[data-purchase-remove]"),
                _0x254037 = _0x4292c4["target"]["closest"]("[data-purchase-restore-removed]");
              if (_0x2598a6) {
                _0x252786(_0x11a699["rows"][Number(_0x2598a6["dataset"]["purchaseEdit"])]);
                return;
              }
              if (_0x5b9613) {
                _0x252786();
                return;
              }
              if (_0x54b460) {
                let _0x115ea3 = _0x11a699["rows"][Number(_0x54b460["dataset"]["purchaseRemove"])];
                if (!_0x115ea3) return;
                try {
                  if ((_0x2d79db(), !_0x17b5b9())) return;
                  let _0x4b19fd = structuredClone(
                    _0x19450f["bomPurchase"] || { version: 0x1, overrides: [], items: [] },
                  );
                  if (_0x115ea3["manualPurchase"])
                    _0x4b19fd["items"] = _0x4b19fd["items"]["filter"](
                      (_0x5e0e80) => "manual:" + _0x5e0e80["id"] !== _0x115ea3["sourceKey"],
                    );
                  else {
                    let _0x35303b = new Set(
                      Array["isArray"](_0x4b19fd["removedKeys"]) ? _0x4b19fd["removedKeys"] : [],
                    );
                    for (let _0x4dd8c3 of _0x115ea3["sourceRows"]?.["length"]
                      ? _0x115ea3["sourceRows"]
                      : [_0x115ea3])
                      _0x4dd8c3?.["sourceKey"] && _0x35303b["add"](_0x4dd8c3["sourceKey"]);
                    _0x4b19fd["removedKeys"] = [..._0x35303b];
                  }
                  (_0x24c9f8["document"]["transact"]("从物料清单删除项", (_0x13a0b2) => {
                    _0x13a0b2["bomPurchase"] = _0x4b19fd;
                  }),
                    _0x579dc6());
                } catch (_0x2be746) {
                  _0x24c9f8["ui"]["message"](_0x2be746["message"], !0x0);
                }
                return;
              }
              if (_0x254037)
                try {
                  if ((_0x2d79db(), !_0x17b5b9())) return;
                  let _0x49a711 = structuredClone(
                    _0x19450f["bomPurchase"] || { version: 0x1, overrides: [], items: [] },
                  );
                  (delete _0x49a711["removedKeys"],
                    _0x24c9f8["document"]["transact"]("恢复已删除清单项", (_0x105a20) => {
                      _0x49a711["overrides"]["length"] || _0x49a711["items"]["length"]
                        ? (_0x105a20["bomPurchase"] = _0x49a711)
                        : delete _0x105a20["bomPurchase"];
                    }),
                    _0x579dc6());
                } catch (_0x517557) {
                  _0x24c9f8["ui"]["message"](_0x517557["message"], !0x0);
                }
            }));
          let _0x166a77 = document["createElement"]("div");
          _0x166a77["className"] = "bom-actions";
          let _0x19bdc6 = (_0x52ecc8) => {
            if (_0x201868()) {
              _0x1dc92f();
              return;
            }
            !_0x17b5b9() ||
              !_0x105845 ||
              !_0x4c98a ||
              (_0x429899(),
              (_0x330477["hidden"] = !0x1),
              _0x39bfb2["classList"]["add"]("bom-workbench-active"),
              _0x52ecc8 === "board"
                ? _0x5ea67d["querySelector"]("[data-tab=\x22board\x22]")?.["click"]()
                : _0x52ecc8 === "metal" &&
                  (_0x5ea67d["querySelector"]("[data-tab=\x22list\x22]")?.["click"](),
                  _0x5ea67d["querySelector"]("[data-filter=\x22metal\x22]")?.["click"]()));
          };
          _0x11abf2["addEventListener"]("click", async (_0x5dc37b) => {
            let _0x5f0d0e = _0x5dc37b["target"]["closest"]("[data-bom-directory]");
            if (!_0x5f0d0e) return;
            let _0x53fdb1 = _0x5f0d0e["dataset"]["bomDirectory"];
            if (_0x53fdb1 === "manual" || _0x53fdb1 === "example") {
              if (_0x201868()) {
                _0x1dc92f();
                return;
              }
              if (!_0x17b5b9()) return;
              try {
                if (!(await _0x3140bd(_0x24c9f8["document"]["read"]())))
                  return _0x3deb5b(_0x24c9f8, _0x53fdb1 === "manual" ? "安装步骤" : "安装示例");
                (_0x53fdb1 === "example" && _0x57e94b(),
                  _0x39bfb2["close"](),
                  _0x53fdb1 === "manual"
                    ? ea(_0x24c9f8, Ot, Dt, _0x4f2e98)
                    : await ct(_0x24c9f8, {
                        doc: _0x11a699,
                        assets: _0x5ac99c,
                        assetsFor: _0x4f2e98,
                      }));
              } catch (_0x1b1ff8) {
                _0x24c9f8["ui"]["message"](_0x1b1ff8["message"], !0x0);
              }
            } else
              _0x53fdb1 === "cutting"
                ? ((_0x4e8bca["open"] = !0x0), _0x4e8bca["scrollIntoView"]({ block: "nearest" }))
                : _0x19bdc6(_0x53fdb1 === "metal-all" ? "metal" : _0x53fdb1);
          });
          let _0x6665c4 = document["createElement"]("p");
          _0x6665c4["setAttribute"]("role", "status");
          let _0x384be0 = document["createElement"]("span");
          ((_0x384be0["className"] = "bom-export-balance"),
            _0x384be0["setAttribute"]("role", "status"),
            _0x166a77["append"](_0x384be0));
          let _0x2a44c1 = () => {
            _0x6665c4["textContent"] = "离线版：物料清单、加工图与 CAD 导出均在本地生成，不限次数。";
          };
          _0x2a44c1();
          let _0x1b6cae = (_0x3d4c3d, _0x16cab2) => {
              let _0x2531dd = document["createElement"]("button");
              return (
                (_0x2531dd["type"] = "button"),
                (_0x2531dd["textContent"] = _0x3d4c3d),
                (_0x2531dd["dataset"]["bomExport"] = _0x16cab2),
                _0x166a77["append"](_0x2531dd),
                _0x2531dd
              );
            },
            _0xe25b2c = _0x1b6cae("导出物料清单", "unlock");
          _0xe25b2c["className"] = "report-primary";
          let _0x3a40e7 = async (_0x1a99a6) => {
            if (!_0x2c3c2d) {
              if (_0x201868()) {
                _0x1dc92f();
                return;
              }
              if ((_0x4aa185(), !(!_0x4c98a || !_0x17b5b9()))) {
                _0x2c3c2d = !0x0;
                for (let _0x4559c2 of [_0xe25b2c, ..._0x51d724]) _0x4559c2["disabled"] = !0x0;
                try {
                  await _0x1a99a6();
                } catch (_0x27c641) {
                  (_0x39bfb2["open"] && (_0x123d83["textContent"] = _0x27c641["message"]),
                    _0x24c9f8["ui"]["message"](_0x27c641["message"], !0x0));
                } finally {
                  _0x2c3c2d = !0x1;
                  for (let _0x31b62c of [_0xe25b2c, ..._0x51d724]) _0x31b62c["disabled"] = !0x1;
                }
              }
            }
          };
          _0xe25b2c["onclick"] = () =>
            _0x3a40e7(async () => {
              if (!window["desktop"]?.["unlockReport"]) throw Error("当前桌面版本不支持导出清单");
              let _0x18e46b = await window["desktop"]["unlockReport"]({
                projectId: _0x19450f["licenseProjectId"],
                snapshot: _0x19450f,
              });
              if (_0x39bfb2["open"]) {
                if (_0x18e46b?.["paymentRequired"]) {
                  _0x366b3e(_0x19450f["licenseProjectId"], _0x18e46b, _0x39bfb2["ownerDocument"]);
                  return;
                }
                if (!_0x18e46b?.["canceled"]) {
                  if (_0x18e46b?.["unlocked"] !== !0x0) throw Error("导出回执未确认，请重试");
                  (_0x2d79db(),
                    (_0x105845 = !0x0),
                    _0x4aa185(),
                    (_0x384be0["textContent"] = "正在读取剩余额度…"));
                  try {
                    let _0xf4802e = await window["desktop"]["reportQuota"](
                      _0x19450f["licenseProjectId"],
                    );
                    _0x105845 &&
                      (_0x384be0["textContent"] =
                        "剩余导出额度\x20" + _0xf4802e["remaining"] + "\x20点");
                  } catch {
                    _0x105845 &&
                      (_0x384be0["textContent"] = "物料清单已就绪，可继续导出");
                  }
                  if (
                    ((_0x33bc9b["scrollTop"] = 0x0),
                    _0x39bfb2["classList"]["contains"]("report-native"))
                  ) {
                    let _0x44bd56 = _0x39bfb2["ownerDocument"]["defaultView"];
                    _0x44bd56["resizeTo"](
                      Math["max"](_0x44bd56["outerWidth"], 0x4ec),
                      Math["max"](_0x44bd56["outerHeight"], 0x352),
                    );
                  }
                }
              }
            });
          let _0x51d724 = [["PDF", "pdf"]]["map"](([_0x37ce62, _0x130d98]) => {
            let _0x2f1303 = _0x1b6cae("下载\x20" + _0x37ce62 + "\x20清单", _0x130d98);
            return (
              (_0x2f1303["onclick"] = () =>
                _0x3a40e7(async () => {
                  if (!_0x105845) return;
                  let _0x1697ad =
                      _0x2760d8(_0x11a699["meta"]["project"] || "物料清单") +
                      "-物料清单." +
                      (_0x130d98 === "excel" ? "xlsx" : _0x130d98),
                    _0x736908 = await _0x34f6e8(_0x19450f, {
                      kind: "bom",
                      format: _0x130d98,
                      name: _0x1697ad,
                      generate: async () => {
                        _0x2d79db();
                        let _0x577952 = _0x19450f["entities"]["some"](
                            (_0x5b1801) =>
                              ["component", "panel", "face"]["includes"](_0x5b1801["type"]) &&
                              !_0x5b1801["hidden"],
                          ),
                          _0x5c64c4 =
                            _0x130d98 !== "excel" && _0x577952
                              ? (
                                  await Vt(_0x24c9f8, {
                                    doc: _0x11a699,
                                    assets: _0x57e94b(),
                                    state: _0x19450f,
                                  })
                                )["appendix"]
                              : null;
                        return (_0x2d79db(), { appendix: _0x5c64c4 });
                      },
                      paymentDocument: _0x39bfb2["ownerDocument"],
                    });
                  _0x736908 && _0x24c9f8["ui"]["message"]("已保存：" + _0x736908);
                })),
              _0x2f1303
            );
          });
          _0x1b6cae("关闭", "close")["onclick"] = () => {
            if (_0x201868()) {
              (_0x4cbc92["clear"](), _0x39bfb2["close"]());
              return;
            }
            _0x17b5b9() && _0x39bfb2["close"]();
          };
          let _0x40c418 = document["createElement"]("details");
          _0x40c418["className"] = "bom-legacy";
          let _0x5b4e54 = document["createElement"]("summary");
          ((_0x5b4e54["textContent"] = "清单设置\x20·\x20项目、客户、原料长与锯缝"),
            _0x40c418["append"](_0x5b4e54, _0x108637, _0x38aea1));
          let _0x4e8bca = document["createElement"]("details");
          ((_0x4e8bca["className"] = "bom-legacy"), (_0x4e8bca["hidden"] = !_0x105845));
          let _0x1a31d3 = document["createElement"]("summary");
          ((_0x1a31d3["textContent"] = "汇总与切割方案\x20·\x20详细加工状态"),
            _0x4e8bca["append"](_0x1a31d3, _0x546dee));
          let _0x33bc9b = document["createElement"]("div");
          if (
            ((_0x33bc9b["className"] = "bom-body"),
            _0x33bc9b["append"](_0x11abf2, _0x40c418, _0x123d83, _0x4e8bca),
            _0x39bfb2["append"](_0x1c5ec6, _0x3825f2, _0x33bc9b, _0x166a77, _0x330477),
            _0x4aa185(),
            _0x3bf4ad)
          )
            return;
          let _0x5496b6 = _0x24c9f8["on"]("project-context", () => {
            _0x39bfb2["open"] && _0x39bfb2["close"]();
          });
          (_0x39bfb2["addEventListener"]("keydown", (_0x4c3f8d) => {
            _0x4c3f8d["key"] === "Escape" &&
              (_0x4c3f8d["preventDefault"](),
              _0x4c3f8d["stopPropagation"](),
              _0x39bfb2["requestClose"]());
          }),
            _0x39bfb2["addEventListener"]("cancel", (_0x26fe46) => {
              if (_0x201868()) {
                (_0x1dc92f(), _0x4cbc92["clear"]());
                return;
              }
              _0x17b5b9() || _0x26fe46["preventDefault"]();
            }),
            (_0x39bfb2["onclose"] = () => {
              (_0xc52097++, _0x5496b6(), _0xa0c0d5(), _0x330477["remove"](), _0x39bfb2["remove"]());
            }),
            _0x4d1f12["close"](),
            (_0x39bfb2["dataset"]["modal"] = "false"));
          let _0x2c551f = _0x7619d6(_0x39bfb2, "清单与图纸", { compact: !_0x105845 });
          (_0x39bfb2["show"](),
            _0x2c551f || (_0xa0c0d5 = _0x174afe(_0x39bfb2, _0x3825f2)),
            !_0x105845 &&
              window["desktop"]?.["reportQuota"] &&
              window["desktop"]
                ["reportQuota"](_0x19450f["licenseProjectId"])
                ["then"]((_0x4b3a50) => {
                  ((_0x292a4e = _0x4b3a50),
                    _0x292a4e["free"] &&
                      _0x292a4e["whitelisted"] &&
                      (_0xe25b2c["textContent"] = "免费导出物料清单"),
                    _0x2a44c1());
                })
                ["catch"](() => {}));
        } finally {
          (_0x293f20(), _0x4d1f12["open"] && _0x4d1f12["close"](), (_0x5079b9 = !0x1));
        }
      },
    }));
}
export {
  Vn as activate,
  Yn as boardBatchZip,
  bo as boardSheetDxfName,
  Xo as cadBatchZip,
  uo as listAssets,
  Gn as rows,
  xt as selectedProductionBoard,
};
