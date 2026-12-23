import { g as _0x221b71 } from "./chunk-MDXOG4FA.js";
import { b as _0x3760b3, c as _0x44d74b } from "./chunk-HSJ6MCDX.js";
import { b as _0x52930d } from "./chunk-X7UXPP6E.js";
import { Z as _0x26776d, ia as _0x2f4de1 } from "./chunk-WOMNMX6Q.js";
import { a as _0x2755fc } from "./chunk-FDZ32DBG.js";
import * as _0x37536d from "three";
import { LineSegmentsGeometry as _0x28f000 } from "three/addons/lines/LineSegmentsGeometry.js";
function W(_0x20bcd4, _0x13ed3c) {
  let { positions: _0x173ac7, indices: _0xb79d5a, uvs: _0x8fa53e } = _0x20bcd4,
    _0x5da2dd = new Map(),
    _0x324cb4 = _0x173ac7["slice"](),
    _0x4104f4 = _0xb79d5a["slice"](),
    _0xf4830a = _0x8fa53e?.["slice"]();
  for (let _0x16559e = 0x0; _0x16559e < _0xb79d5a["length"]; _0x16559e += 0x3) {
    let _0x18fb10 = _0x173ac7[_0xb79d5a[_0x16559e] * 0x3 + 0x2];
    if (!(
      (_0x18fb10 !== 0x0 && _0x18fb10 !== _0x13ed3c) ||
      _0x173ac7[_0xb79d5a[_0x16559e + 0x1] * 0x3 + 0x2] !== _0x18fb10 ||
      _0x173ac7[_0xb79d5a[_0x16559e + 0x2] * 0x3 + 0x2] !== _0x18fb10
    ))
      for (let _0x5b512b = _0x16559e; _0x5b512b < _0x16559e + 0x3; _0x5b512b++) {
        let _0x303a3f = _0xb79d5a[_0x5b512b];
        (_0x5da2dd["has"](_0x303a3f) ||
          (_0x5da2dd["set"](_0x303a3f, _0x324cb4["length"] / 0x3),
          _0x324cb4["push"](
            _0x173ac7[_0x303a3f * 0x3],
            _0x173ac7[_0x303a3f * 0x3 + 0x1],
            _0x18fb10,
          ),
          _0xf4830a &&
            _0xf4830a["push"](_0x8fa53e[_0x303a3f * 0x2], _0x8fa53e[_0x303a3f * 0x2 + 0x1])),
          (_0x4104f4[_0x5b512b] = _0x5da2dd["get"](_0x303a3f)));
      }
  }
  return { ..._0x20bcd4, positions: _0x324cb4, indices: _0x4104f4, uvs: _0xf4830a };
}
import * as _0x4b336c from "three";
import { LineSegments2 as _0x2edd1c } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry as _0x1bbfb2 } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineMaterial as _0x2f5daf } from "three/addons/lines/LineMaterial.js";
var _ = (_0x4d7df0, _0x306519) =>
  Math["round"](_0x4d7df0["getX"](_0x306519) * 0xf4240) +
  "," +
  Math["round"](_0x4d7df0["getY"](_0x306519) * 0xf4240) +
  "," +
  Math["round"](_0x4d7df0["getZ"](_0x306519) * 0xf4240);
function D(_0x376fd1) {
  let _0x151771 = _0x376fd1["attributes"]["position"],
    _0x48547c =
      _0x376fd1["index"]?.["array"] ||
      Array["from"]({ length: _0x151771["count"] }, (_0x596642, _0x16cfb0) => _0x16cfb0),
    _0x3091db = new Map(),
    _0x2611df = new Map(),
    _0x4f0cf8 = [];
  for (let _0x3e54db = 0x0; _0x3e54db < _0x48547c["length"]; _0x3e54db += 0x3) {
    let _0x15d786 = [];
    for (let _0x9f1c45 = 0x0; _0x9f1c45 < 0x3; _0x9f1c45++) {
      let _0xed8237 = _0x48547c[_0x3e54db + _0x9f1c45],
        _0x160328 = _(_0x151771, _0xed8237);
      (_0x3091db["has"](_0x160328) || _0x3091db["set"](_0x160328, _0xed8237),
        _0x15d786["push"](_0x3091db["get"](_0x160328)));
    }
    let _0x35eca5 = new _0x4b336c["Vector3"]()["fromBufferAttribute"](
        _0x151771,
        _0x48547c[_0x3e54db],
      ),
      _0x2c3419 = new _0x4b336c["Vector3"]()["fromBufferAttribute"](
        _0x151771,
        _0x48547c[_0x3e54db + 0x1],
      ),
      _0x4d10ed = new _0x4b336c["Vector3"]()["fromBufferAttribute"](
        _0x151771,
        _0x48547c[_0x3e54db + 0x2],
      ),
      _0x47ad95 = _0x2c3419["clone"]()
        ["sub"](_0x35eca5)
        ["cross"](_0x4d10ed["clone"]()["sub"](_0x35eca5));
    if (_0x47ad95["lengthSq"]() < 1e-20) continue;
    _0x47ad95["normalize"]();
    let _0x10ec25 =
      _0x4f0cf8["push"]({
        normal: _0x47ad95,
        center: _0x35eca5["clone"]()
          ["add"](_0x2c3419)
          ["add"](_0x4d10ed)
          ["multiplyScalar"](0x1 / 0x3),
      }) - 0x1;
    for (let [_0x34f8e3, _0x7df6f8] of [
      [_0x15d786[0x0], _0x15d786[0x1]],
      [_0x15d786[0x1], _0x15d786[0x2]],
      [_0x15d786[0x2], _0x15d786[0x0]],
    ]) {
      let _0x482626 =
          _0x34f8e3 < _0x7df6f8 ? _0x34f8e3 + ":" + _0x7df6f8 : _0x7df6f8 + ":" + _0x34f8e3,
        _0x2a668c = _0x2611df["get"](_0x482626) || { a: _0x34f8e3, b: _0x7df6f8, faces: [] };
      (_0x2a668c["faces"]["push"](_0x10ec25), _0x2611df["set"](_0x482626, _0x2a668c));
    }
  }
  let _0x2f43b1 = [..._0x2611df["values"]()]["filter"]((_0x15289f) => {
      if (_0x15289f["faces"]["length"] !== 0x2) return !0x1;
      let [_0x1f4d0e, _0x590ec6] = _0x15289f["faces"]["map"]((_0x250562) => _0x4f0cf8[_0x250562]);
      return (
        _0x1f4d0e["normal"]["dot"](_0x590ec6["normal"]) < 0x1 - 1e-12 ||
        Math["abs"](
          _0x1f4d0e["normal"]["dot"](_0x590ec6["center"]["clone"]()["sub"](_0x1f4d0e["center"])),
        ) > 1e-8
      );
    }),
    _0xec5ddd = new Map(),
    _0x225f54 = [];
  for (let _0x389645 of _0x2f43b1)
    _0x389645["faces"] = _0x389645["faces"]["map"](
      (_0xacce2a) => (
        _0xec5ddd["has"](_0xacce2a) ||
          (_0xec5ddd["set"](_0xacce2a, _0x225f54["length"]),
          _0x225f54["push"](_0x4f0cf8[_0xacce2a])),
        _0xec5ddd["get"](_0xacce2a)
      ),
    );
  return { faces: _0x225f54, edges: _0x2f43b1, position: _0x151771 };
}
function v(
  _0x4eba14,
  { color: _0x7ade29 = 0x202020, width: _0x159ade = 1.05, opacity: _0x2a7bdc = 0x1 } = {},
) {
  let _0x57b812 = new _0x2f5daf({
      color: _0x7ade29,
      linewidth: _0x159ade,
      transparent: _0x2a7bdc < 0x1,
      opacity: _0x2a7bdc,
      depthTest: !0x0,
      depthWrite: !0x1,
      alphaToCoverage: !0x0,
    }),
    _0x52aeba = new _0x2edd1c(_0x4eba14, _0x57b812);
  return (
    (_0x52aeba["userData"]["displayEdge"] = !0x0),
    (_0x52aeba["userData"]["edgeWidth"] = _0x159ade),
    (_0x52aeba["raycast"] = () => {}),
    _0x52aeba
  );
}
var A = class extends _0x2edd1c {
  constructor(_0x3bca2f, _0x4971ac = null) {
    (super(
      new _0x1bbfb2()["setPositions"](new Float32Array(0x6)),
      new _0x2f5daf({
        color: 0x202020,
        linewidth: 1.55,
        depthTest: !0x0,
        depthWrite: !0x1,
        alphaToCoverage: !0x0,
      }),
    ),
      (this["topology"] = typeof _0x3bca2f == "function" ? null : _0x3bca2f),
      (this["topologyFactory"] = this["topology"] ? null : _0x3bca2f),
      (this["userData"]["displayEdge"] = !0x0),
      (this["userData"]["edgeWidth"] = 1.55),
      (this["userData"]["silhouette"] = !0x0),
      (this["visible"] = !0x1),
      (this["frustumCulled"] = !0x1),
      (this["raycast"] = () => {}),
      (this["last"] = []),
      (this["capacity"] = 0x1),
      (this["positions"] = this["geometry"]["getAttribute"]("instanceStart")["data"]["array"]),
      this["geometry"]
        ["getAttribute"]("instanceStart")
        ["data"]["setUsage"](_0x4b336c["DynamicDrawUsage"]),
      (this["geometry"]["boundingBox"] =
        _0x4971ac?.["clone"]() ||
        new _0x4b336c["Box3"]()["setFromBufferAttribute"](_0x3bca2f["position"])),
      (this["geometry"]["boundingSphere"] = this["geometry"]["boundingBox"]["getBoundingSphere"](
        new _0x4b336c["Sphere"](),
      )),
      (this["facing"] = this["topology"]
        ? new Uint8Array(this["topology"]["faces"]["length"])
        : null),
      (this["segmentCount"] = 0x0));
  }
  ["updateFor"](_0x359245, _0x3b3fb3) {
    this["topology"] ||
      ((this["topology"] = this["topologyFactory"]()),
      (this["topologyFactory"] = null),
      (this["facing"] = new Uint8Array(this["topology"]["faces"]["length"])));
    let _0xaa674 = new _0x4b336c["Matrix4"]()["copy"](_0x3b3fb3["matrixWorld"])["invert"](),
      _0x452733 = !!_0x359245["isOrthographicCamera"],
      _0x422f61 = _0x452733 ? null : _0x359245["position"]["clone"]()["applyMatrix4"](_0xaa674),
      _0x14bf03 = _0x452733
        ? _0x359245["getWorldDirection"](new _0x4b336c["Vector3"]())["transformDirection"](_0xaa674)
        : null,
      _0x6e7710 = _0x452733
        ? [0x1, _0x14bf03["x"], _0x14bf03["y"], _0x14bf03["z"]]
        : [0x0, _0x422f61["x"], _0x422f61["y"], _0x422f61["z"]];
    if (
      _0x6e7710["every"](
        (_0x1a2c24, _0x415cd4) =>
          Math["abs"](_0x1a2c24 - (this["last"][_0x415cd4] ?? 0x1 / 0x0)) < 1e-10,
      )
    ) {
      this["visible"] = this["segmentCount"] > 0x0;
      return;
    }
    this["last"] = _0x6e7710;
    let _0x12442d = this["topology"]["faces"],
      _0x1bba65 = this["facing"];
    for (let _0x5358dd = 0x0; _0x5358dd < _0x12442d["length"]; _0x5358dd++) {
      let _0x4ac169 = _0x12442d[_0x5358dd],
        _0x36fe33 = _0x4ac169["normal"],
        _0x4883ba = _0x4ac169["center"];
      _0x1bba65[_0x5358dd] = _0x452733
        ? _0x36fe33["x"] * _0x14bf03["x"] +
            _0x36fe33["y"] * _0x14bf03["y"] +
            _0x36fe33["z"] * _0x14bf03["z"] <
          0x0
        : _0x36fe33["x"] * (_0x422f61["x"] - _0x4883ba["x"]) +
            _0x36fe33["y"] * (_0x422f61["y"] - _0x4883ba["y"]) +
            _0x36fe33["z"] * (_0x422f61["z"] - _0x4883ba["z"]) >
          0x0;
    }
    let _0x425ced = 0x0;
    for (let _0x2027a4 of this["topology"]["edges"])
      _0x1bba65[_0x2027a4["faces"][0x0]] !== _0x1bba65[_0x2027a4["faces"][0x1]] && _0x425ced++;
    if (_0x425ced > this["capacity"]) {
      ((this["capacity"] = Math["max"](_0x425ced, this["capacity"] * 0x2)),
        (this["positions"] = new Float32Array(this["capacity"] * 0x6)));
      let _0x466747 = new _0x4b336c["InstancedInterleavedBuffer"](this["positions"], 0x6, 0x1);
      (_0x466747["setUsage"](_0x4b336c["DynamicDrawUsage"]),
        this["geometry"]["dispose"](),
        this["geometry"]["setAttribute"](
          "instanceStart",
          new _0x4b336c["InterleavedBufferAttribute"](_0x466747, 0x3, 0x0),
        ),
        this["geometry"]["setAttribute"](
          "instanceEnd",
          new _0x4b336c["InterleavedBufferAttribute"](_0x466747, 0x3, 0x3),
        ));
    }
    let _0x6fd98e = this["topology"]["position"],
      _0x16ed7d = 0x0;
    for (let _0x3749ff of this["topology"]["edges"])
      if (_0x1bba65[_0x3749ff["faces"][0x0]] !== _0x1bba65[_0x3749ff["faces"][0x1]]) {
        for (let _0x514965 of [_0x3749ff["a"], _0x3749ff["b"]])
          ((this["positions"][_0x16ed7d++] = _0x6fd98e["getX"](_0x514965)),
            (this["positions"][_0x16ed7d++] = _0x6fd98e["getY"](_0x514965)),
            (this["positions"][_0x16ed7d++] = _0x6fd98e["getZ"](_0x514965)));
      }
    if (
      ((this["segmentCount"] = _0x425ced),
      (this["geometry"]["instanceCount"] = _0x425ced),
      (this["visible"] = _0x425ced > 0x0),
      _0x425ced)
    ) {
      let _0x3c5dbb = this["geometry"]["getAttribute"]("instanceStart")["data"];
      (_0x3c5dbb["clearUpdateRanges"](),
        _0x3c5dbb["addUpdateRange"](0x0, _0x425ced * 0x6),
        (_0x3c5dbb["needsUpdate"] = !0x0));
    }
  }
};
function K(_0x3c9ca9, _0x306b7f = 0x23) {
  let _0x8ebb44 = _0x3c9ca9["index"] ? _0x3c9ca9["toNonIndexed"]() : _0x3c9ca9["clone"](),
    _0x3426f8 = _0x8ebb44["getAttribute"]("position"),
    _0xdc713b = _0x3426f8["count"],
    _0x556c84 = Math["floor"](_0xdc713b / 0x3),
    _0x5b7477 = new Array(_0x556c84),
    _0x14ef68 = new Map(),
    _0x1c7e5c = new _0x37536d["Vector3"](),
    _0x4f0f16 = new _0x37536d["Vector3"](),
    _0x3b52b9 = new _0x37536d["Vector3"](),
    _0x3439fe = new _0x37536d["Vector3"](),
    _0x5bcb35 = new _0x37536d["Vector3"](),
    _0x3285b4 = (_0x20bb83) =>
      Math["round"](_0x3426f8["getX"](_0x20bb83) * 0x2710) +
      "," +
      Math["round"](_0x3426f8["getY"](_0x20bb83) * 0x2710) +
      "," +
      Math["round"](_0x3426f8["getZ"](_0x20bb83) * 0x2710);
  for (let _0x20d8bd = 0x0; _0x20d8bd < _0x556c84; _0x20d8bd++) {
    let _0x1521f9 = _0x20d8bd * 0x3,
      _0x1401a0 = _0x1521f9 + 0x1,
      _0x4b4930 = _0x1521f9 + 0x2;
    (_0x1c7e5c["fromBufferAttribute"](_0x3426f8, _0x1521f9),
      _0x4f0f16["fromBufferAttribute"](_0x3426f8, _0x1401a0),
      _0x3b52b9["fromBufferAttribute"](_0x3426f8, _0x4b4930),
      _0x3439fe["subVectors"](_0x4f0f16, _0x1c7e5c),
      _0x5bcb35["subVectors"](_0x3b52b9, _0x1c7e5c));
    let _0x3c0d07 = new _0x37536d["Vector3"]()["crossVectors"](_0x3439fe, _0x5bcb35);
    (_0x3c0d07["lengthSq"]() > 1e-16 ? _0x3c0d07["normalize"]() : _0x3c0d07["set"](0x0, 0x0, 0x1),
      (_0x5b7477[_0x20d8bd] = _0x3c0d07));
    for (let _0x2c944f of [_0x1521f9, _0x1401a0, _0x4b4930]) {
      let _0x516fb6 = _0x3285b4(_0x2c944f),
        _0x4eb610 = _0x14ef68["get"](_0x516fb6);
      (_0x4eb610 || ((_0x4eb610 = []), _0x14ef68["set"](_0x516fb6, _0x4eb610)),
        _0x4eb610["push"](_0x20d8bd));
    }
  }
  let _0x1d0a85 = Math["cos"](_0x37536d["MathUtils"]["degToRad"](_0x306b7f)),
    _0x31f3fa = new Float32Array(_0xdc713b * 0x3),
    _0x59041d = new _0x37536d["Vector3"]();
  for (let _0x497983 = 0x0; _0x497983 < _0x556c84; _0x497983++) {
    let _0x3e7b30 = _0x5b7477[_0x497983];
    for (let _0x1828c7 = 0x0; _0x1828c7 < 0x3; _0x1828c7++) {
      let _0x137dfb = _0x497983 * 0x3 + _0x1828c7,
        _0x1be68d = _0x14ef68["get"](_0x3285b4(_0x137dfb));
      _0x59041d["set"](0x0, 0x0, 0x0);
      for (let _0x4f4497 of _0x1be68d)
        _0x5b7477[_0x4f4497]["dot"](_0x3e7b30) >= _0x1d0a85 &&
          _0x59041d["add"](_0x5b7477[_0x4f4497]);
      (_0x59041d["lengthSq"]() > 1e-16 ? _0x59041d["normalize"]() : _0x59041d["copy"](_0x3e7b30),
        (_0x31f3fa[_0x137dfb * 0x3] = _0x59041d["x"]),
        (_0x31f3fa[_0x137dfb * 0x3 + 0x1] = _0x59041d["y"]),
        (_0x31f3fa[_0x137dfb * 0x3 + 0x2] = _0x59041d["z"]));
    }
  }
  return (
    _0x8ebb44["setAttribute"]("normal", new _0x37536d["BufferAttribute"](_0x31f3fa, 0x3)),
    _0x8ebb44["computeBoundingBox"](),
    _0x8ebb44["computeBoundingSphere"](),
    _0x3c9ca9["dispose"](),
    _0x8ebb44
  );
}
var C = null;
function Q() {
  if (C) return C;
  if (typeof document > "u") return null;
  let _0x7ed680 = document["createElement"]("canvas");
  ((_0x7ed680["width"] = 0x80), (_0x7ed680["height"] = 0x80));
  let _0xbab1f = _0x7ed680["getContext"]("2d"),
    _0xb285b4 = _0xbab1f["createLinearGradient"](0x0, 0x0, 0x0, 0x80);
  (_0xb285b4["addColorStop"](0x0, "rgba(255,255,255,0.92)"),
    _0xb285b4["addColorStop"](0.22, "rgba(255,255,255,0.48)"),
    _0xb285b4["addColorStop"](0.58, "rgba(255,255,255,0.16)"),
    _0xb285b4["addColorStop"](0x1, "rgba(255,255,255,0.0)"),
    (_0xbab1f["fillStyle"] = _0xb285b4),
    _0xbab1f["fillRect"](0x0, 0x0, 0x80, 0x80),
    (_0xbab1f["globalCompositeOperation"] = "destination-in"));
  let _0x1aee10 = _0xbab1f["createLinearGradient"](0x0, 0x0, 0x80, 0x0);
  (_0x1aee10["addColorStop"](0x0, "rgba(255,255,255,0.0)"),
    _0x1aee10["addColorStop"](0.12, "rgba(255,255,255,1.0)"),
    _0x1aee10["addColorStop"](0.88, "rgba(255,255,255,1.0)"),
    _0x1aee10["addColorStop"](0x1, "rgba(255,255,255,0.0)"),
    (_0xbab1f["fillStyle"] = _0x1aee10),
    _0xbab1f["fillRect"](0x0, 0x0, 0x80, 0x80));
  let _0x4b9c64 = new _0x37536d["CanvasTexture"](_0x7ed680);
  return (
    (_0x4b9c64["colorSpace"] = _0x37536d["SRGBColorSpace"]),
    (_0x4b9c64["needsUpdate"] = !0x0),
    (C = _0x4b9c64),
    _0x4b9c64
  );
}
function B(_0x2ecd72) {
  let _0x46ae72 = new _0x37536d["EdgesGeometry"](_0x2ecd72, 0x23),
    _0x468f73 = new _0x28f000()["fromEdgesGeometry"](_0x46ae72);
  return (
    _0x46ae72["dispose"](),
    _0x468f73["computeBoundingBox"](),
    _0x468f73["computeBoundingSphere"](),
    _0x468f73
  );
}
function j(_0x5f5587, _0x3b45ba = 0x1, _0x1005da = [0x1, 0x1, 0x1], _0x4b56f3 = null) {
  let _0x4c698a = _0x5f5587["index"] ? _0x5f5587["toNonIndexed"]() : _0x5f5587["clone"](),
    _0x5d619d = _0x4c698a["getAttribute"]("position"),
    _0x4018e2 = new Float32Array(_0x5d619d["count"] * 0x2),
    _0x135dfc = new _0x37536d["Vector3"](),
    _0x13be25 = new _0x37536d["Vector3"](),
    _0x3096ae = new _0x37536d["Vector3"](),
    _0x103c86 = _0x4b56f3 ? new _0x37536d["Matrix4"]()["fromArray"](_0x4b56f3) : null,
    _0x35a222 = new _0x37536d["Vector3"](..._0x1005da["map"](Math["abs"]));
  for (let _0x3c42e4 = 0x0; _0x3c42e4 < _0x5d619d["count"]; _0x3c42e4 += 0x3) {
    (_0x135dfc["fromBufferAttribute"](_0x5d619d, _0x3c42e4),
      _0x13be25["fromBufferAttribute"](_0x5d619d, _0x3c42e4 + 0x1),
      _0x3096ae["fromBufferAttribute"](_0x5d619d, _0x3c42e4 + 0x2));
    for (let _0x1f6f8a of [_0x135dfc, _0x13be25, _0x3096ae])
      ((_0x1f6f8a["z"] *= _0x3b45ba),
        _0x103c86 && _0x1f6f8a["applyMatrix4"](_0x103c86),
        _0x1f6f8a["multiply"](_0x35a222));
    let _0x3498ed = _0x13be25["clone"]()
        ["sub"](_0x135dfc)
        ["cross"](_0x3096ae["clone"]()["sub"](_0x135dfc)),
      _0x1b1eaf = [
        Math["abs"](_0x3498ed["x"]),
        Math["abs"](_0x3498ed["y"]),
        Math["abs"](_0x3498ed["z"]),
      ]["indexOf"](
        Math["max"](
          Math["abs"](_0x3498ed["x"]),
          Math["abs"](_0x3498ed["y"]),
          Math["abs"](_0x3498ed["z"]),
        ),
      );
    for (let _0x308a43 = 0x0; _0x308a43 < 0x3; _0x308a43++) {
      let _0x35ed7b = [_0x135dfc, _0x13be25, _0x3096ae][_0x308a43];
      ((_0x4018e2[(_0x3c42e4 + _0x308a43) * 0x2] =
        _0x1b1eaf === 0x0 ? _0x35ed7b["y"] : _0x35ed7b["x"]),
        (_0x4018e2[(_0x3c42e4 + _0x308a43) * 0x2 + 0x1] =
          _0x1b1eaf === 0x2 ? _0x35ed7b["y"] : _0x35ed7b["z"]));
    }
  }
  return (
    _0x4c698a["setAttribute"]("uv", new _0x37536d["BufferAttribute"](_0x4018e2, 0x2)),
    _0x4c698a
  );
}
function ee(_0x3b8a50, _0x1f8b29) {
  let _0x123404 = _0x3b8a50["index"] ? _0x3b8a50["toNonIndexed"]() : _0x3b8a50["clone"](),
    _0x51a605 = _0x123404["getAttribute"]("position"),
    _0x53a77f = _0x123404["getAttribute"]("uv"),
    _0x4f4b0f = new _0x37536d["Vector3"](..._0x1f8b29["map"](Math["abs"]));
  if (!_0x53a77f) return _0x123404;
  for (let _0x2247f9 = 0x0; _0x2247f9 < _0x51a605["count"]; _0x2247f9 += 0x3) {
    let _0x1ce339 = new _0x37536d["Vector3"]()["fromBufferAttribute"](_0x51a605, _0x2247f9),
      _0x441d69 = new _0x37536d["Vector3"]()
        ["fromBufferAttribute"](_0x51a605, _0x2247f9 + 0x1)
        ["sub"](_0x1ce339),
      _0x5a073f = new _0x37536d["Vector3"]()
        ["fromBufferAttribute"](_0x51a605, _0x2247f9 + 0x2)
        ["sub"](_0x1ce339),
      _0x3909a2 = _0x53a77f["getX"](_0x2247f9 + 0x1) - _0x53a77f["getX"](_0x2247f9),
      _0xb76125 = _0x53a77f["getX"](_0x2247f9 + 0x2) - _0x53a77f["getX"](_0x2247f9),
      _0x599b2d = _0x53a77f["getY"](_0x2247f9 + 0x1) - _0x53a77f["getY"](_0x2247f9),
      _0x4a99ad = _0x53a77f["getY"](_0x2247f9 + 0x2) - _0x53a77f["getY"](_0x2247f9),
      _0x3d8899 = _0x3909a2 * _0x4a99ad - _0xb76125 * _0x599b2d;
    if (Math["abs"](_0x3d8899) < 1e-12) continue;
    let _0x1f15c0 = _0x441d69["clone"]()
        ["multiplyScalar"](_0x4a99ad)
        ["addScaledVector"](_0x5a073f, -_0x599b2d)
        ["multiplyScalar"](0x1 / _0x3d8899),
      _0x2f819e = _0x5a073f["clone"]()
        ["multiplyScalar"](_0x3909a2)
        ["addScaledVector"](_0x441d69, -_0xb76125)
        ["multiplyScalar"](0x1 / _0x3d8899),
      _0x49e908 = _0x1f15c0["clone"]()["multiply"](_0x4f4b0f)["length"]() / _0x1f15c0["length"](),
      _0x539ca7 = _0x2f819e["clone"]()["multiply"](_0x4f4b0f)["length"]() / _0x2f819e["length"]();
    for (let _0x3cdaa9 = 0x0; _0x3cdaa9 < 0x3; _0x3cdaa9++)
      _0x53a77f["setXY"](
        _0x2247f9 + _0x3cdaa9,
        _0x53a77f["getX"](_0x2247f9 + _0x3cdaa9) * _0x49e908,
        _0x53a77f["getY"](_0x2247f9 + _0x3cdaa9) * _0x539ca7,
      );
  }
  return ((_0x53a77f["needsUpdate"] = !0x0), _0x123404);
}
var Z = class {
  constructor(_0x12b13a = null) {
    ((this["app"] = _0x12b13a), (this["cache"] = new Map()));
  }
  ["component"](_0x552242) {
    let _0x4d3b4d = _0x552242["id"] + ":" + _0x552242["meshHash"];
    if (this["cache"]["has"](_0x4d3b4d)) return this["cache"]["get"](_0x4d3b4d);
    let _0x5c7b5a = _0x2f4de1(_0x552242["meshData"]),
      _0xa0b234 = [];
    for (let _0x5853a3 of _0x5c7b5a["parts"]) {
      let _0x2f03da =
          _0x552242["kind"] === "profile" &&
          _0x5853a3["normals"]?.["length"] !== _0x5853a3["positions"]["length"]
            ? W(_0x5853a3, _0x5c7b5a["baseLength"])
            : _0x5853a3,
        _0x102548 = new _0x37536d["BufferGeometry"](),
        _0x5881f0 = new Float32Array(_0x2f03da["positions"]);
      if (_0x552242["kind"] === "profile") {
        if (!Number["isFinite"](_0x5c7b5a["baseLength"]) || _0x5c7b5a["baseLength"] <= 0x0)
          throw Error("型材基准长度无效");
        for (let _0x4bf4f2 = 0x2; _0x4bf4f2 < _0x5881f0["length"]; _0x4bf4f2 += 0x3)
          _0x5881f0[_0x4bf4f2] /= _0x5c7b5a["baseLength"];
      }
      (_0x102548["setAttribute"]("position", new _0x37536d["BufferAttribute"](_0x5881f0, 0x3)),
        _0x102548["setIndex"](_0x2f03da["indices"]));
      let _0xbc7081 = _0x102548;
      if (_0x2f03da["normals"]?.["length"] === _0x2f03da["positions"]["length"]) {
        let _0x5922c2 = new Float32Array(_0x2f03da["normals"]);
        if (_0x552242["kind"] === "profile") {
          for (let _0x38c9dd = 0x2; _0x38c9dd < _0x5922c2["length"]; _0x38c9dd += 0x3)
            _0x5922c2[_0x38c9dd] *= _0x5c7b5a["baseLength"];
        }
        (_0x102548["setAttribute"]("normal", new _0x37536d["BufferAttribute"](_0x5922c2, 0x3)),
          _0x102548["normalizeNormals"]());
      } else
        _0x2f03da["role"] === "cube-body" ||
        _0x2f03da["role"] === "cube-cap" ||
        _0x2f03da["role"]?.["startsWith"]("angle-bracket") ||
        _0x2f03da["role"] === "corner-bracket" ||
        _0x552242["pegboard"]
          ? (_0xbc7081 = K(_0x102548, 0x23))
          : _0x102548["computeVertexNormals"]();
      (_0xbc7081["computeBoundingBox"](),
        _0xbc7081["computeBoundingSphere"](),
        _0x2f03da["uvs"] &&
          _0xbc7081 === _0x102548 &&
          _0xbc7081["setAttribute"](
            "uv",
            new _0x37536d["Float32BufferAttribute"](_0x2f03da["uvs"], 0x2),
          ));
      let _0x1f6205 = B(_0xbc7081);
      _0xa0b234["push"]({
        geometry: _0xbc7081,
        edges: _0x1f6205,
        drawerStage: _0x2f03da["drawerStage"],
      });
    }
    return (this["cache"]["set"](_0x4d3b4d, _0xa0b234), _0xa0b234);
  }
  ["create"](_0x3216c6, _0x736c60, { applyMachining: _0x129ce8 = !0x0 } = {}) {
    let _0x4b4f2f = new _0x37536d["Group"]();
    if (
      ((_0x4b4f2f["userData"]["entityId"] = _0x3216c6["id"]), _0x3216c6["type"] === "component")
    ) {
      let _0x192d7d = _0x736c60["definitions"][_0x3216c6["componentId"]],
        _0x52f395 = _0x129ce8
          ? this["app"]?.["machining"]?.["definitionFor"](_0x3216c6, _0x736c60)
          : null,
        _0x516ea2 = this["component"](_0x52f395 || _0x192d7d);
      (_0x192d7d["drawerSpec"] || _0x192d7d["railAccessorySpec"]) &&
        (_0x4b4f2f["userData"]["drawerTravel"] = _0x192d7d["drawerTravel"]);
      for (let [_0x46950a, _0x5502ab] of _0x516ea2["entries"]()) {
        let _0x473507 = _0x192d7d["meshData"]?.["parts"]?.[_0x46950a]?.["role"] || null,
          _0xf7f52c = _0x192d7d["lightChannelSpec"],
          _0x391769;
        if (_0xf7f52c && _0x473507 === "light-diffuser") {
          let _0x4c2686 = _0xf7f52c["enabled"] !== !0x1,
            _0x4dafef =
              Math["max"](0x0, Math["min"](0x64, Number(_0xf7f52c["brightness"] ?? 0x55))) / 0x64,
            _0xa15a6a = _0xf7f52c["colorHex"] || "#fff0d6";
          _0x391769 = new _0x37536d["MeshStandardMaterial"]({
            color: _0x4c2686 ? _0xa15a6a : "#f2f4f7",
            emissive: _0x4c2686 ? new _0x37536d["Color"](_0xa15a6a) : new _0x37536d["Color"](0x0),
            emissiveIntensity: _0x4c2686 ? 1.2 + _0x4dafef * 2.4 : 0x0,
            roughness: 0.18,
            metalness: 0x0,
            side: _0x37536d["DoubleSide"],
          });
        } else {
          if (_0xf7f52c && _0x473507 === "light-housing") {
            let _0x57b5ee = _0xf7f52c["housingColor"] === "silver";
            _0x391769 = new _0x37536d["MeshStandardMaterial"]({
              color: _0x57b5ee ? "#d5dbe0" : "#23262b",
              metalness: 0.65,
              roughness: 0.35,
              side: _0x37536d["DoubleSide"],
            });
          } else
            _0x391769 = this["app"]?.["materials"]?.["threeMaterial"]
              ? this["app"]["materials"]["threeMaterial"](_0x3216c6, _0x736c60, _0x46950a)
              : new _0x37536d["MeshStandardMaterial"]({
                  color: _0x3216c6["color"] || "#e6e6e2",
                  metalness: 0.12,
                  roughness: 0.75,
                  side: _0x37536d["DoubleSide"],
                  polygonOffset: !0x0,
                  polygonOffsetFactor: 0x1,
                  polygonOffsetUnits: 0x1,
                });
        }
        let _0x5034c0 = _0x5502ab["geometry"],
          _0x2cd215 = _0x5502ab["edges"];
        if (
          _0x192d7d?.["kind"] === "profile" &&
          _0x3216c6["endSlices"] &&
          Number["isFinite"](_0x3216c6["length"]) &&
          _0x3216c6["length"] > 0x1
        ) {
          let _0x3dbbbd = _0x221b71(
            _0x5502ab["geometry"],
            _0x192d7d["bounds"] || _0x192d7d["meshData"]?.["bounds"],
            _0x3216c6["length"],
            _0x3216c6["endSlices"],
          );
          _0x3dbbbd &&
            ((_0x5034c0 = _0x3dbbbd),
            (_0x2cd215 = B(_0x3dbbbd)),
            (_0x4b4f2f["userData"]["ownedGeometry"] = !0x0));
        } else {
          if (
            _0x3216c6["doorPanelMachining"]?.["partIndex"] === _0x46950a &&
            _0x3216c6["doorPanelMachining"]?.["meshPart"]?.["positions"]?.["length"]
          ) {
            let _0x26435a = _0x3216c6["doorPanelMachining"]["meshPart"],
              _0x26aa29 = new _0x37536d["BufferGeometry"]();
            (_0x26aa29["setAttribute"](
              "position",
              new _0x37536d["BufferAttribute"](new Float32Array(_0x26435a["positions"]), 0x3),
            ),
              _0x26aa29["setIndex"](_0x26435a["indices"]));
            let _0x1e90aa = _0x26aa29["toNonIndexed"]();
            (_0x26aa29["dispose"](), _0x1e90aa["computeVertexNormals"]());
            let _0x96fc16 = _0x1e90aa["getAttribute"]("position"),
              _0x2cf050 = _0x1e90aa["getAttribute"]("normal"),
              _0x539bf8 = new Float32Array(_0x96fc16["count"] * 0x2);
            for (let _0x121856 = 0x0; _0x121856 < _0x96fc16["count"]; _0x121856++) {
              let _0x40929d = Math["abs"](_0x2cf050["getX"](_0x121856)),
                _0x1e2a36 = Math["abs"](_0x2cf050["getY"](_0x121856)),
                _0x146d0e = Math["abs"](_0x2cf050["getZ"](_0x121856)),
                _0x34aa65 = _0x96fc16["getX"](_0x121856),
                _0x568afc = _0x96fc16["getY"](_0x121856),
                _0x331ea5 = _0x96fc16["getZ"](_0x121856);
              _0x1e2a36 >= _0x40929d && _0x1e2a36 >= _0x146d0e
                ? ((_0x539bf8[_0x121856 * 0x2] = _0x34aa65),
                  (_0x539bf8[_0x121856 * 0x2 + 0x1] = _0x331ea5))
                : _0x40929d >= _0x146d0e
                  ? ((_0x539bf8[_0x121856 * 0x2] = _0x568afc),
                    (_0x539bf8[_0x121856 * 0x2 + 0x1] = _0x331ea5))
                  : ((_0x539bf8[_0x121856 * 0x2] = _0x34aa65),
                    (_0x539bf8[_0x121856 * 0x2 + 0x1] = _0x568afc));
            }
            (_0x1e90aa["setAttribute"]("uv", new _0x37536d["BufferAttribute"](_0x539bf8, 0x2)),
              _0x1e90aa["computeBoundingBox"](),
              _0x1e90aa["computeBoundingSphere"](),
              (_0x5034c0 = _0x1e90aa),
              (_0x2cd215 = B(_0x1e90aa)),
              (_0x4b4f2f["userData"]["ownedGeometry"] = !0x0));
          } else {
            if (
              _0x192d7d?.["doorSpec"]?.["kind"] === "wood" &&
              _0x46950a === 0x0 &&
              _0x3216c6["woodDoorHinges"]?.["stations"]?.["length"]
            ) {
              let _0x4729ab = _0x26776d(_0x192d7d, _0x3216c6);
              _0x4729ab &&
                ((_0x5034c0 = _0x4729ab),
                (_0x2cd215 = B(_0x4729ab)),
                (_0x4b4f2f["userData"]["ownedGeometry"] = !0x0));
            }
          }
        }
        let _0x1fd72c = new _0x37536d["Mesh"](_0x5034c0, _0x391769);
        ((_0x1fd72c["userData"]["entityId"] = _0x3216c6["id"]),
          (_0x1fd72c["userData"]["partIndex"] = _0x46950a));
        let _0x7a47d7 =
          _0x192d7d["drawerSpec"] ||
          _0x192d7d["railAccessorySpec"] ||
          _0x192d7d["aluminumHingeSpec"] ||
          _0x192d7d["aircraftLatchSpec"] ||
          _0x192d7d["woodCupHingeSpec"]
            ? new _0x37536d["Group"]()
            : _0x4b4f2f;
        if (_0x7a47d7 !== _0x4b4f2f) {
          if (
            ((_0x7a47d7["userData"]["drawerStage"] = _0x5502ab["drawerStage"]),
            (_0x7a47d7["userData"]["partRole"] =
              _0x192d7d["meshData"]?.["parts"]?.[_0x46950a]?.["role"] || null),
            _0x7a47d7["userData"]["partRole"] === "wood-hinge-link" &&
              _0x192d7d["woodCupHingeSpec"]?.["pivotBase"] &&
              _0x192d7d["woodCupHingeSpec"]?.["pivotCup"])
          ) {
            let [_0x3457ff, _0x42c007] = _0x192d7d["woodCupHingeSpec"]["pivotBase"],
              [_0x7f136b, _0x4cc25e] = _0x192d7d["woodCupHingeSpec"]["pivotCup"];
            (_0x7a47d7["position"]["set"](_0x3457ff, _0x42c007, 0x0),
              _0x7a47d7["rotation"]["set"](
                0x0,
                0x0,
                Math["atan2"](_0x4cc25e - _0x42c007, _0x7f136b - _0x3457ff),
              ),
              _0x7a47d7["scale"]["set"](
                Math["max"](0x1, Math["hypot"](_0x7f136b - _0x3457ff, _0x4cc25e - _0x42c007)),
                0x1,
                0x1,
              ));
          }
          _0x4b4f2f["add"](_0x7a47d7);
        }
        _0x7a47d7["add"](
          _0x1fd72c,
          v(_0x2cd215),
          new A(
            () =>
              _0x5034c0 === _0x5502ab["geometry"]
                ? (_0x5502ab["topology"] ??= D(_0x5502ab["geometry"]))
                : D(_0x5034c0),
            _0x5034c0["boundingBox"],
          ),
        );
      }
      if (_0x192d7d["lightChannelSpec"] && _0x192d7d["lightChannelSpec"]["enabled"] !== !0x1) {
        let _0x364db0 = _0x192d7d["lightChannelSpec"],
          _0x133dc2 =
            Math["max"](0x0, Math["min"](0x64, Number(_0x364db0["brightness"] ?? 0x55))) / 0x64,
          _0x4c80c7 = _0x364db0["colorHex"] || "#fff0d6",
          _0x22ad86 = Math["max"](0x14, Number(_0x364db0["lengthMm"]) || 0x12c),
          _0x3272a8 = Math["max"](0x2, Math["min"](0x4, Math["ceil"](_0x22ad86 / 0x168))),
          _0x3ad9a2 = (9.5 * _0x133dc2) / _0x3272a8;
        for (let _0x306aaf = 0x0; _0x306aaf < _0x3272a8; _0x306aaf++) {
          let _0x5d9713 =
              -_0x22ad86 * 0.36 +
              (_0x3272a8 > 0x1 ? (_0x22ad86 * 0.72 * _0x306aaf) / (_0x3272a8 - 0x1) : 0x0),
            _0x3eadbd = new _0x37536d["PointLight"](_0x4c80c7, _0x3ad9a2, 0x2f8, 0.5);
          (_0x3eadbd["position"]["set"](_0x5d9713, 0x0, -0x1a),
            (_0x3eadbd["userData"]["auxiliary"] = !0x0),
            _0x4b4f2f["add"](_0x3eadbd));
        }
        let _0x25a345 = new _0x37536d["PlaneGeometry"](
            _0x22ad86 - 0x2,
            Math["max"](0x12, (Number(_0x364db0["grooveWidthMm"]) || 0xa) * 2.6),
          ),
          _0x3519b6 = new _0x37536d["MeshBasicMaterial"]({
            color: _0x4c80c7,
            transparent: !0x0,
            opacity: 0.22 + _0x133dc2 * 0.26,
            depthWrite: !0x1,
            side: _0x37536d["DoubleSide"],
            blending: _0x37536d["AdditiveBlending"],
          }),
          _0x34cb33 = new _0x37536d["Mesh"](_0x25a345, _0x3519b6);
        (_0x34cb33["position"]["set"](0x0, 0x0, -1.8),
          (_0x34cb33["raycast"] = () => {}),
          (_0x34cb33["userData"]["auxiliary"] = !0x0),
          (_0x34cb33["userData"]["ownedHalo"] = !0x0),
          _0x4b4f2f["add"](_0x34cb33));
        let _0x15ae1e = 0xdc,
          _0x48ce39 = _0x22ad86 + 0x24,
          _0x287fd4 = Q();
        for (let _0x458ca4 of [-0x16, 0x0, 0x16]) {
          let _0x3078a5 = new _0x37536d["PlaneGeometry"](_0x48ce39, _0x15ae1e);
          (_0x3078a5["rotateX"](Math["PI"] / 0x2),
            _0x3078a5["translate"](0x0, 0x0, -_0x15ae1e / 0x2),
            _0x3078a5["rotateX"](_0x37536d["MathUtils"]["degToRad"](_0x458ca4)));
          let _0x3bb9b7 = new _0x37536d["MeshBasicMaterial"]({
              color: _0x4c80c7,
              map: _0x287fd4,
              transparent: !0x0,
              opacity: (_0x458ca4 === 0x0 ? 0.34 : 0.2) * _0x133dc2,
              depthWrite: !0x1,
              side: _0x37536d["DoubleSide"],
              blending: _0x37536d["AdditiveBlending"],
            }),
            _0x5c2d90 = new _0x37536d["Mesh"](_0x3078a5, _0x3bb9b7);
          (_0x5c2d90["position"]["set"](0x0, 0x0, -1.5),
            (_0x5c2d90["raycast"] = () => {}),
            (_0x5c2d90["renderOrder"] = 0x4),
            (_0x5c2d90["userData"]["auxiliary"] = !0x0),
            (_0x5c2d90["userData"]["ownedHalo"] = !0x0),
            _0x4b4f2f["add"](_0x5c2d90));
        }
      }
      _0x4b4f2f["traverse"]((_0x42f78c) => {
        _0x42f78c["isMesh"] &&
          !_0x42f78c["isLineSegments2"] &&
          _0x42f78c["material"]["map"] &&
          (_0x42f78c["geometry"]["getAttribute"]("uv")
            ? _0x3216c6["scale"]?.["some"](
                (_0x53b666) => Math["abs"](Math["abs"](_0x53b666) - 0x1) > 1e-9,
              ) &&
              ((_0x42f78c["geometry"] = ee(_0x42f78c["geometry"], _0x3216c6["scale"])),
              (_0x42f78c["userData"]["textureGeometry"] = !0x0))
            : ((_0x42f78c["geometry"] = j(
                _0x42f78c["geometry"],
                _0x192d7d["kind"] === "profile" ? _0x3216c6["length"] : 0x1,
                _0x3216c6["scale"],
              )),
              (_0x42f78c["userData"]["textureGeometry"] = !0x0)));
      });
    } else {
      if (_0x3216c6["type"] === "panel" || _0x3216c6["type"] === "face") {
        let _0x59b30e =
            _0x3216c6["type"] === "panel"
              ? {
                  type: "face",
                  polygon: [
                    [0x0, 0x0],
                    [_0x3216c6["size"][0x0], 0x0],
                    [_0x3216c6["size"][0x0], _0x3216c6["size"][0x1]],
                    [0x0, _0x3216c6["size"][0x1]],
                  ],
                  depth: _0x3216c6["size"][0x2],
                  pegboard: _0x3216c6["pegboard"],
                }
              : _0x3216c6,
          _0x2c0eb7 =
            _0x3216c6["type"] === "panel" && !_0x3216c6["pegboard"]
              ? new _0x37536d["BoxGeometry"](..._0x3216c6["size"])["translate"](
                  _0x3216c6["size"][0x0] / 0x2,
                  _0x3216c6["size"][0x1] / 0x2,
                  _0x3216c6["size"][0x2] / 0x2,
                )
              : _0x52930d(_0x59b30e),
          _0x2b9951 = _0x3760b3(_0x59b30e, _0x2c0eb7),
          _0x357d62 = Object["keys"](_0x3216c6["surfaceMaterials"] || {})["length"]
            ? _0x44d74b(_0x2c0eb7, _0x2b9951)
            : [{ geometry: _0x2c0eb7, id: null }];
        for (let [_0x4e53e0, _0x1a8696] of _0x357d62["entries"]()) {
          let _0x39b766 = this["app"]?.["materials"]?.["threeMaterial"]
              ? this["app"]["materials"]["threeMaterial"](
                  _0x3216c6,
                  _0x736c60,
                  _0x4e53e0,
                  _0x1a8696["id"],
                )
              : new _0x37536d["MeshStandardMaterial"]({
                  color: _0x3216c6["color"] || "#ded8c3",
                  side: _0x37536d["DoubleSide"],
                }),
            _0x41b13a = new _0x37536d["Mesh"](_0x1a8696["geometry"], _0x39b766);
          (Object["assign"](_0x41b13a["userData"], {
            entityId: _0x3216c6["id"],
            surfaceId: _0x1a8696["id"],
            surfaceIds: _0x1a8696["id"] ? null : _0x2b9951,
          }),
            _0x4b4f2f["add"](_0x41b13a),
            _0x39b766["map"] &&
              ((_0x41b13a["geometry"] = j(
                _0x1a8696["geometry"],
                0x1,
                _0x3216c6["scale"],
                _0x3216c6["textureMatrix"],
              )),
              (_0x41b13a["userData"]["textureGeometry"] = !0x0),
              _0x1a8696["geometry"] !== _0x2c0eb7 && _0x1a8696["geometry"]["dispose"]()));
        }
        let _0x299c40 = B(_0x2c0eb7);
        (_0x4b4f2f["add"](v(_0x299c40), new A(() => D(_0x2c0eb7), _0x299c40["boundingBox"])),
          (_0x4b4f2f["userData"]["ownedGeometry"] = !0x0),
          (_0x357d62[0x0]["geometry"] !== _0x2c0eb7 ||
            _0x4b4f2f["children"][0x0]["geometry"] !== _0x2c0eb7) &&
            _0x2c0eb7["dispose"]());
      } else {
        if (_0x3216c6["type"] === "line" || _0x3216c6["type"] === "curve") {
          let _0x3ee32b =
            _0x3216c6["type"] === "curve"
              ? _0x3216c6["points"]["map"]((_0x3e49d0) => new _0x37536d["Vector3"](..._0x3e49d0))
              : [new _0x37536d["Vector3"](), new _0x37536d["Vector3"](..._0x3216c6["end"])];
          _0x3216c6["closed"] && _0x3ee32b["push"](_0x3ee32b[0x0]["clone"]());
          let _0x4e8be9 = new _0x37536d["BufferGeometry"]()["setFromPoints"](_0x3ee32b),
            _0x5ddb85 = new _0x37536d["Line"](
              _0x4e8be9,
              new _0x37536d["LineBasicMaterial"]({ color: _0x3216c6["color"] || "#182f40" }),
            );
          ((_0x5ddb85["userData"]["entityId"] = _0x3216c6["id"]),
            _0x4b4f2f["add"](_0x5ddb85),
            (_0x4b4f2f["userData"]["ownedGeometry"] = !0x0));
        } else {
          if (_0x3216c6["type"] === "guide") {
            let _0x1f0584 = new _0x37536d["BufferGeometry"]()["setFromPoints"](
                _0x3216c6["direction"]
                  ? [
                      new _0x37536d["Vector3"](-0x1, 0x0, 0x0),
                      new _0x37536d["Vector3"](0x1, 0x0, 0x0),
                    ]
                  : [
                      new _0x37536d["Vector3"](-0x1, 0x0, 0x0),
                      new _0x37536d["Vector3"](0x1, 0x0, 0x0),
                      new _0x37536d["Vector3"](0x0, -0x1, 0x0),
                      new _0x37536d["Vector3"](0x0, 0x1, 0x0),
                      new _0x37536d["Vector3"](0x0, 0x0, -0x1),
                      new _0x37536d["Vector3"](0x0, 0x0, 0x1),
                    ],
              ),
              _0x2d2c9d = _0x3216c6["direction"]
                ? new _0x37536d["Line"](
                    _0x1f0584,
                    new _0x37536d["LineDashedMaterial"]({
                      color: 0x3385a5,
                      dashSize: 0x6,
                      gapSize: 0x4,
                    }),
                  )
                : new _0x37536d["LineSegments"](
                    _0x1f0584,
                    new _0x37536d["LineBasicMaterial"]({ color: 0x3385a5 }),
                  );
            ((_0x2d2c9d["userData"]["entityId"] = _0x3216c6["id"]),
              (_0x2d2c9d["userData"]["guideLine"] = !0x0),
              _0x2d2c9d["computeLineDistances"](),
              _0x4b4f2f["add"](_0x2d2c9d),
              (_0x4b4f2f["userData"]["ownedGeometry"] = !0x0),
              (_0x4b4f2f["userData"]["auxiliary"] = !0x0));
          }
        }
      }
    }
    return (
      _0x2755fc(_0x3216c6, _0x736c60)["decompose"](
        _0x4b4f2f["position"],
        _0x4b4f2f["quaternion"],
        _0x4b4f2f["scale"],
      ),
      (_0x4b4f2f["visible"] = !_0x3216c6["hidden"]),
      _0x4b4f2f
    );
  }
  ["disposeObject"](_0x50383) {
    _0x50383["traverse"]((_0xc3e17e) => {
      (_0xc3e17e["material"] &&
        (_0xc3e17e["material"]["map"]?.["dispose"](), _0xc3e17e["material"]["dispose"]()),
        (_0x50383["userData"]["ownedGeometry"] ||
          _0xc3e17e["userData"]["textureGeometry"] ||
          _0xc3e17e["userData"]["silhouette"]) &&
          _0xc3e17e["geometry"] &&
          _0xc3e17e["geometry"]["dispose"]());
    });
  }
};
export { W as a, Z as b };
