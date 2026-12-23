import { a as _0x5ed612 } from "./chunk-3EUUAQNR.js";
import { c as _0x12f093 } from "./chunk-R74JQXAC.js";
import {
  c as _0xaaffa4,
  e as _0x4e3448,
  i as _0x444c1c,
  j as _0x1e54bb,
  k as _0x272843,
  l as _0x5321c4,
  m as _0x30bcae,
  n as _0x928435,
  o as _0x530c5d,
  p as _0x55e99c,
  q as _0x2e8686,
  r as _0x1b3bbd,
} from "./chunk-MDXOG4FA.js";
import {
  $a as _0x55a18d,
  A as _0x447ca9,
  B as _0x2324b5,
  Hb as _0x3e80f7,
  O as _0x4859fe,
  P as _0x2abe98,
  V as _0x49565a,
  W as _0x17398a,
  Wb as _0x354e95,
  _a as _0x4735a7,
  ab as _0x5cfb47,
  bb as _0x4b4181,
  cb as _0x4d8b3b,
  db as _0xf6dd8b,
  i as _0x409155,
  kb as _0x4a13ab,
  lb as _0x25d05e,
  ma as _0x172a0c,
  mb as _0x259fd0,
  oa as _0x31ee00,
  pa as _0x1d5437,
  q as _0x3112ea,
  t as _0x31cfc6,
  ta as _0x511337,
  u as _0x509281,
  y as _0x25c906,
  z as _0x3a6426,
} from "./chunk-WOMNMX6Q.js";
import { deflateSync as _0x38cdee, inflateSync as _0x3dd96a } from "fflate";
var Ae = 0x96 * 0x400 * 0x400,
  ht = new TextEncoder()["encode"]("YUJING\x0d\x0a"),
  Ue = new TextEncoder(),
  mt = new TextDecoder("utf-8", { fatal: !0x0 }),
  vt = Uint8Array["from"]([0x89, 0x50, 0x4e, 0x47, 0xd, 0xa, 0x1a, 0xa]);
function gt(_0x5d1629) {
  if (!_0x5d1629) return null;
  let _0xc21a5a = _0x5d1629 instanceof Uint8Array ? _0x5d1629 : new Uint8Array(_0x5d1629);
  if (
    _0xc21a5a["length"] < 0x2d ||
    _0xc21a5a["length"] > 0x400 * 0x400 ||
    !vt["every"]((_0x10f2e9, _0xd50ce6) => _0xc21a5a[_0xd50ce6] === _0x10f2e9) ||
    new DataView(_0xc21a5a["buffer"], _0xc21a5a["byteOffset"], _0xc21a5a["byteLength"])[
      "getUint32"
    ](0x8) !== 0xd ||
    String["fromCharCode"](..._0xc21a5a["subarray"](0xc, 0x10)) !== "IHDR"
  )
    throw Error("工程预览\x20PNG\x20无效或超过\x201\x20MB");
  let _0x5b6f45 = new DataView(
      _0xc21a5a["buffer"],
      _0xc21a5a["byteOffset"],
      _0xc21a5a["byteLength"],
    ),
    _0x11f42e = _0x5b6f45["getUint32"](0x10),
    _0x33f402 = _0x5b6f45["getUint32"](0x14);
  if (!_0x11f42e || !_0x33f402 || _0x11f42e > 0x200 || _0x33f402 > 0x200)
    throw Error("工程预览尺寸须在\x201—512\x20像素");
  return _0xc21a5a;
}
async function yt() {
  return crypto["subtle"]["importKey"](
    "raw",
    await crypto["subtle"]["digest"](
      "SHA-256",
      Ue["encode"]("Yujing\x20workbench\x20project\x20container\x20v1"),
    ),
    { name: "AES-GCM" },
    !0x1,
    ["encrypt", "decrypt"],
  );
}
async function Kt(_0x4bbd99, { preview: _0x12d836 } = {}) {
  let _0x45ef1c = Ue["encode"](_0x4bbd99);
  if (!_0x45ef1c["length"] || _0x45ef1c["length"] > Ae) throw Error("工程文件为空或超过150\x20MB");
  let _0x5c7098 = gt(_0x12d836),
    _0x332972 = new Uint8Array(_0x5c7098 ? 0x1d + _0x5c7098["length"] : 0x19);
  (_0x332972["set"](ht),
    (_0x332972[0x8] = _0x5c7098 ? 0x2 : 0x1),
    new DataView(_0x332972["buffer"])["setUint32"](0x9, _0x45ef1c["length"], !0x0),
    crypto["getRandomValues"](_0x332972["subarray"](0xd, 0x19)),
    _0x5c7098 &&
      (new DataView(_0x332972["buffer"])["setUint32"](0x19, _0x5c7098["length"], !0x0),
      _0x332972["set"](_0x5c7098, 0x1d)));
  let _0x2e6384 = new Uint8Array(
      await crypto["subtle"]["encrypt"](
        { name: "AES-GCM", iv: _0x332972["subarray"](0xd, 0x19), additionalData: _0x332972 },
        await yt(),
        _0x38cdee(_0x45ef1c),
      ),
    ),
    _0x34e994 = new Uint8Array(_0x332972["length"] + _0x2e6384["length"]);
  if (_0x34e994["length"] > Ae) throw Error("编码后的工程超过150\x20MB");
  return (_0x34e994["set"](_0x332972), _0x34e994["set"](_0x2e6384, _0x332972["length"]), _0x34e994);
}
async function Vt(_0x5a6e7b) {
  if (typeof _0x5a6e7b == "string") {
    if (Ue["encode"](_0x5a6e7b)["length"] > Ae) throw Error("工程文件超过150\x20MB");
    return _0x5a6e7b["replace"](/^\uFEFF/, "");
  }
  let _0x4a66e4 = _0x5a6e7b instanceof Uint8Array ? _0x5a6e7b : new Uint8Array(_0x5a6e7b);
  if (!_0x4a66e4["length"] || _0x4a66e4["length"] > Ae) throw Error("工程文件为空或超过150\x20MB");
  if (
    new TextDecoder()
      ["decode"](_0x4a66e4["subarray"](0x0, 0x80))
      ["replace"](/^\uFEFF/, "")
      ["trimStart"]()
      ["startsWith"]("{")
  )
    return mt["decode"](_0x4a66e4)["replace"](/^\uFEFF/, "");
  if (
    _0x4a66e4["length"] < 0x29 ||
    !ht["every"]((_0x48fe33, _0x1f4018) => _0x4a66e4[_0x1f4018] === _0x48fe33)
  )
    throw Error("不是有效的\x20峻晨木业\x20工程");
  if (![0x1, 0x2]["includes"](_0x4a66e4[0x8])) throw Error("不支持的\x20峻晨木业\x20版本");
  let _0x449b66 = new DataView(
    _0x4a66e4["buffer"],
    _0x4a66e4["byteOffset"],
    _0x4a66e4["byteLength"],
  )["getUint32"](0x9, !0x0);
  if (!_0x449b66 || _0x449b66 > Ae) throw Error("工程解压尺寸无效");
  let _0x15f30a = 0x19;
  if (_0x4a66e4[0x8] === 0x2) {
    if (_0x4a66e4["length"] < 0x5a) throw Error("工程预览区域不完整");
    let _0x59f4b9 = new DataView(
      _0x4a66e4["buffer"],
      _0x4a66e4["byteOffset"],
      _0x4a66e4["byteLength"],
    )["getUint32"](0x19, !0x0);
    if (_0x59f4b9 > 0x400 * 0x400 || 0x1d + _0x59f4b9 + 0x10 > _0x4a66e4["length"])
      throw Error("工程预览区域长度无效");
    (gt(_0x4a66e4["subarray"](0x1d, 0x1d + _0x59f4b9)), (_0x15f30a = 0x1d + _0x59f4b9));
  }
  try {
    let _0x4b273e = new Uint8Array(
      await crypto["subtle"]["decrypt"](
        {
          name: "AES-GCM",
          iv: _0x4a66e4["subarray"](0xd, 0x19),
          additionalData: _0x4a66e4["subarray"](0x0, _0x15f30a),
        },
        await yt(),
        _0x4a66e4["subarray"](_0x15f30a),
      ),
    );
    return mt["decode"](_0x3dd96a(_0x4b273e, { out: new Uint8Array(_0x449b66) }));
  } catch {
    throw Error("工程完整性校验失败或文件已损坏");
  }
}
import * as _0x2b8ca0 from "three";
import * as _0x2a5070 from "three";
function bt(_0x148b66, _0x26d11b, _0x477b2e, _0x5c8bec, { definitionFor: _0x396d9e } = {}) {
  let _0x53466b = _0x396d9e?.(_0x477b2e) || _0x26d11b["definitions"][_0x477b2e["componentId"]],
    _0x51aedc = _0x396d9e?.(_0x5c8bec) || _0x26d11b["definitions"][_0x5c8bec["componentId"]];
  if (_0x53466b?.["kind"] !== "profile" || _0x51aedc?.["kind"] !== "profile" || !_0x148b66)
    return null;
  let _0x1f9ee3 = (_0x7fe2a0, _0x9ccdef) => {
      let _0x530c26 = _0x5ed612(_0x9ccdef["meshData"], _0x7fe2a0["length"], _0x9ccdef),
        _0x226b77 = new _0x2a5070["Quaternion"](..._0x7fe2a0["quaternion"]),
        _0x192bf8 = new _0x2a5070["Vector3"](..._0x7fe2a0["position"]),
        _0x4a0405 = new _0x2a5070["Vector3"]();
      for (let _0xcaaae2 = 0x0; _0xcaaae2 < _0x530c26["vertices"]["length"]; _0xcaaae2 += 0x3)
        (_0x4a0405["set"](
          _0x530c26["vertices"][_0xcaaae2],
          _0x530c26["vertices"][_0xcaaae2 + 0x1],
          _0x530c26["vertices"][_0xcaaae2 + 0x2],
        )
          ["applyQuaternion"](_0x226b77)
          ["add"](_0x192bf8),
          (_0x530c26["vertices"][_0xcaaae2] = _0x4a0405["x"]),
          (_0x530c26["vertices"][_0xcaaae2 + 0x1] = _0x4a0405["y"]),
          (_0x530c26["vertices"][_0xcaaae2 + 0x2] = _0x4a0405["z"]));
      let _0x40b8e6 = new _0x148b66["Manifold"](
          new _0x148b66["Mesh"]({
            numProp: 0x3,
            vertProperties: new Float32Array(_0x530c26["vertices"]),
            triVerts: new Uint32Array(_0x530c26["triangles"]),
          }),
        ),
        _0x43e93a = _0xaaffa4(_0x7fe2a0["endSlices"]);
      if (_0x43e93a && typeof _0x40b8e6["trimByPlane"] == "function") {
        let _0x4b79c2 = _0x9ccdef["bounds"] || _0x9ccdef["meshData"]?.["bounds"];
        for (let _0x455206 of ["start", "end"]) {
          if (!_0x43e93a[_0x455206]) continue;
          let _0x407667 = _0x4e3448(
            _0x4b79c2,
            _0x7fe2a0["length"],
            _0x455206,
            _0x43e93a[_0x455206],
          );
          if (!_0x407667) continue;
          let _0x148f9b = _0x407667["normal"]
              ["clone"]()
              ["applyQuaternion"](_0x226b77)
              ["normalize"](),
            _0x338884 = _0x407667["normal"]
              ["clone"]()
              ["multiplyScalar"](-_0x407667["constant"])
              ["applyQuaternion"](_0x226b77)
              ["add"](_0x192bf8),
            _0x317a34 = _0x148f9b["dot"](_0x338884),
            _0x33248a = _0x40b8e6["trimByPlane"](
              [_0x148f9b["x"], _0x148f9b["y"], _0x148f9b["z"]],
              _0x317a34,
            );
          (_0x40b8e6["delete"](), (_0x40b8e6 = _0x33248a));
        }
      }
      return _0x40b8e6;
    },
    _0xfb407c = null,
    _0x5a5623 = null;
  try {
    if (
      ((_0xfb407c = _0x1f9ee3(_0x477b2e, _0x53466b)),
      (_0x5a5623 = _0x1f9ee3(_0x5c8bec, _0x51aedc)),
      _0xfb407c["status"]() !== "NoError" || _0x5a5623["status"]() !== "NoError")
    )
      return null;
    let _0x380edc = _0xfb407c["intersect"](_0x5a5623);
    try {
      return _0x380edc["status"]() === "NoError" ? _0x380edc["volume"]() : null;
    } finally {
      _0x380edc["delete"]();
    }
  } finally {
    (_0xfb407c?.["delete"](), _0x5a5623?.["delete"]());
  }
}
import * as _0x37c385 from "three";
var Rt = [0x1e, 0x3c, 0x78],
  It = (_0x2f26ca) => new _0x37c385["Vector3"](..._0x2f26ca),
  Fe = (_0x38eb09) => new _0x37c385["Quaternion"](..._0x38eb09["quaternion"]);
function Nt(_0x491386, _0x12e00d) {
  if (_0x491386?.["kind"] !== "profile") return null;
  let _0x230a1c = _0x12e00d?.["profiles"]?.[_0x491386?.["abstractId"]]?.["profileGroup"];
  if (_0x230a1c === "T20M") return "2020";
  if (_0x230a1c === "T30M") return "3030";
  if (_0x230a1c === "T40M") return "4040";
  let _0x5dbeeb = _0x491386["bounds"]?.["size"]
      ?.["slice"](0x0, 0x2)
      ?.["sort"]((_0x58f822, _0x249862) => _0x58f822 - _0x249862),
    _0x2256c3 = String(_0x491386["abstractId"] || "");
  for (let _0x1aa20d of [0x14, 0x1e, 0x28])
    if (
      new RegExp(
        "^PROF" +
          _0x1aa20d +
          "-|\x5cb" +
          _0x1aa20d +
          "(?:" +
          _0x1aa20d +
          "|" +
          _0x1aa20d * 0x2 +
          "|" +
          _0x1aa20d * 0x3 +
          "|" +
          _0x1aa20d * 0x4 +
          ")\x5cb",
        "i",
      )["test"](_0x2256c3) &&
      _0x5dbeeb &&
      Math["abs"](_0x5dbeeb[0x0] - _0x1aa20d) < 0.2
    )
      return "" + _0x1aa20d + _0x1aa20d;
  if (_0x5dbeeb) {
    for (let _0x361c69 of [0x14, 0x1e, 0x28])
      if (
        Math["abs"](_0x5dbeeb[0x0] - _0x361c69) < 0.2 &&
        Math["abs"](_0x5dbeeb[0x1] - _0x361c69) < 0.2
      )
        return "" + _0x361c69 + _0x361c69;
  }
  return null;
}
function Ht(_0x33d76b, _0x592dad) {
  let _0x24ad93 = _0x409155(_0x592dad),
    _0x16a8bb = Fe(_0x33d76b),
    _0x440842 = It(_0x33d76b["position"]),
    _0xbcd366 = _0x592dad["bounds"] || _0x592dad["meshData"]?.["bounds"],
    _0x1db3d2 = [];
  for (let _0x10f51b of [0x0, 0x1])
    for (let _0x33f1f4 of [-0x1, 0x1]) {
      let _0x250cb4 = _0x24ad93[_0x10f51b + ":" + _0x33f1f4];
      if (!_0x250cb4?.["length"]) continue;
      let _0x491498 = _0x33f1f4 > 0x0 ? _0xbcd366["max"][_0x10f51b] : _0xbcd366["min"][_0x10f51b],
        _0x582318 = new _0x37c385["Vector3"](
          _0x10f51b === 0x0 ? _0x33f1f4 : 0x0,
          _0x10f51b === 0x1 ? _0x33f1f4 : 0x0,
          0x0,
        )
          ["applyQuaternion"](_0x16a8bb)
          ["normalize"]();
      for (let _0x29c003 of _0x250cb4) {
        let _0x5bfec8 = new _0x37c385["Vector3"](
          _0x10f51b === 0x0 ? _0x491498 : _0x29c003["center"],
          _0x10f51b === 0x1 ? _0x491498 : _0x29c003["center"],
          0x0,
        );
        _0x1db3d2["push"]({
          normal: _0x582318,
          start: _0x5bfec8["applyQuaternion"](_0x16a8bb)["add"](_0x440842),
          key: _0x10f51b + ":" + _0x33f1f4 + ":" + Math["round"](_0x29c003["center"] * 0xa),
        });
      }
    }
  return _0x1db3d2;
}
function wt(_0x56e28d, _0x436cef, _0x1d97b3) {
  let _0x4c5eca = _0x56e28d?.["connectionRecipes"],
    _0x54ad98 = new Set(_0x1d97b3 || []),
    _0x207e6f = _0x436cef["entities"]["filter"](
      (_0x31de04) =>
        _0x54ad98["has"](_0x31de04["id"]) &&
        !_0x31de04["hidden"] &&
        !_0x31de04["locked"] &&
        _0x436cef["definitions"][_0x31de04["componentId"]]?.["kind"] === "profile" &&
        Number["isFinite"](_0x31de04["length"]) &&
        _0x31de04["length"] >= 0x28,
    ),
    _0x7c9619 = (_0x436cef["connections"] || [])["filter"](
      (_0x333292) => _0x333292["kind"] === "angle-bracket",
    ),
    _0x45a551 = new Set(
      _0x7c9619["map"]((_0x3a2de5) => _0x3a2de5["specification"]?.["slotKey"])["filter"](Boolean),
    ),
    _0x33f884 = [],
    _0x4c06c0 = [],
    _0xadfcb8 = [],
    _0x732e02 = new Set(),
    _0x30f056 = _0x207e6f["map"]((_0x1d1bf6) => {
      let _0x1b0976 = _0x436cef["definitions"][_0x1d1bf6["componentId"]],
        _0xb3f611 = new _0x37c385["Vector3"](0x0, 0x0, 0x1)
          ["applyQuaternion"](Fe(_0x1d1bf6))
          ["normalize"]();
      return {
        e: _0x1d1bf6,
        def: _0x1b0976,
        series: Nt(_0x1b0976, _0x4c5eca),
        axisZ: _0xb3f611,
        slots: Ht(_0x1d1bf6, _0x1b0976),
      };
    });
  for (let _0x3034fd = 0x0; _0x3034fd < _0x30f056["length"]; _0x3034fd++)
    for (let _0x46b851 = _0x3034fd + 0x1; _0x46b851 < _0x30f056["length"]; _0x46b851++) {
      let _0x454c3e = _0x30f056[_0x3034fd],
        _0x5286d8 = _0x30f056[_0x46b851],
        _0x167f28 = _0x454c3e["axisZ"]["dot"](_0x5286d8["axisZ"]),
        _0x17078e = 0x1 - _0x167f28 * _0x167f28;
      if (_0x17078e < 0.04 || Math["abs"](_0x167f28) < 0.05) continue;
      if (!_0x454c3e["series"] || _0x454c3e["series"] !== _0x5286d8["series"]) {
        _0xadfcb8["push"]({
          pair: [
            _0x454c3e["e"]["partNumber"] || _0x454c3e["e"]["name"],
            _0x5286d8["e"]["partNumber"] || _0x5286d8["e"]["name"],
          ],
          reason: "两根斜交型材不是同系列（20/30/40）",
        });
        continue;
      }
      let _0x5b88fd = new _0x37c385["Vector3"]()
        ["crossVectors"](_0x454c3e["axisZ"], _0x5286d8["axisZ"])
        ["normalize"]();
      for (let _0x419b51 of _0x454c3e["slots"])
        if (!(Math["abs"](_0x419b51["normal"]["dot"](_0x5b88fd)) > 0.08))
          for (let _0x2d52f2 of _0x5286d8["slots"]) {
            if (Math["abs"](_0x2d52f2["normal"]["dot"](_0x5b88fd)) > 0.08) continue;
            let _0x4d65a5 = _0x2d52f2["start"]["clone"]()["sub"](_0x419b51["start"]),
              _0x239165 =
                (_0x4d65a5["dot"](_0x454c3e["axisZ"]) -
                  _0x4d65a5["dot"](_0x5286d8["axisZ"]) * _0x167f28) /
                _0x17078e,
              _0x38bd2b =
                (_0x4d65a5["dot"](_0x454c3e["axisZ"]) * _0x167f28 -
                  _0x4d65a5["dot"](_0x5286d8["axisZ"])) /
                _0x17078e;
            if (
              _0x239165 < -0x19 ||
              _0x239165 > _0x454c3e["e"]["length"] + 0x19 ||
              _0x38bd2b < -0x19 ||
              _0x38bd2b > _0x5286d8["e"]["length"] + 0x19
            )
              continue;
            let _0x3654a9 = _0x419b51["start"]
                ["clone"]()
                ["addScaledVector"](_0x454c3e["axisZ"], _0x239165),
              _0x41a6cc = _0x2d52f2["start"]
                ["clone"]()
                ["addScaledVector"](_0x5286d8["axisZ"], _0x38bd2b);
            if (_0x3654a9["distanceTo"](_0x41a6cc) > 2.5) continue;
            let _0x456c5c = _0x3654a9["clone"]()["add"](_0x41a6cc)["multiplyScalar"](0.5),
              _0x59af0 = _0x454c3e["axisZ"]
                ["clone"]()
                ["multiplyScalar"](
                  _0x2d52f2["normal"]["dot"](_0x454c3e["axisZ"]) >= 0x0 ? 0x1 : -0x1,
                ),
              _0xfe8ead = _0x5286d8["axisZ"]
                ["clone"]()
                ["multiplyScalar"](
                  _0x419b51["normal"]["dot"](_0x5286d8["axisZ"]) >= 0x0 ? 0x1 : -0x1,
                );
            if (
              _0x59af0["dot"](_0x2d52f2["normal"]) <= 0.15 ||
              _0xfe8ead["dot"](_0x419b51["normal"]) <= 0.15
            )
              continue;
            let _0x474082 =
                (Math["acos"](
                  _0x37c385["MathUtils"]["clamp"](_0x59af0["dot"](_0xfe8ead), -0x1, 0x1),
                ) *
                  0xb4) /
                Math["PI"],
              _0x4dc273 = Rt["find"]((_0x30fda5) => Math["abs"](_0x474082 - _0x30fda5) <= 6.5);
            if (!_0x4dc273) continue;
            let _0x57d578 =
                _0x59af0["dot"](_0x454c3e["axisZ"]) > 0x0
                  ? _0x454c3e["e"]["length"] - _0x239165
                  : _0x239165,
              _0x396f34 =
                _0xfe8ead["dot"](_0x5286d8["axisZ"]) > 0x0
                  ? _0x5286d8["e"]["length"] - _0x38bd2b
                  : _0x38bd2b,
              _0x24c548 = _0x454c3e["series"] + "-" + _0x4dc273,
              _0x11fb2e = _0x49565a[_0x24c548];
            if (
              !_0x11fb2e ||
              _0x57d578 < _0x11fb2e["armMm"] * 0.72 ||
              _0x396f34 < _0x11fb2e["armMm"] * 0.72
            )
              continue;
            let _0xec9cab = _0x59af0["clone"]()["add"](_0xfe8ead)["normalize"](),
              _0x183601 = _0x456c5c["clone"]()["addScaledVector"](_0xec9cab, 0xe),
              _0x4771d9 = _0x456c5c["clone"]()
                ["addScaledVector"](_0x59af0, _0x11fb2e["armMm"] - 0x2)
                ["addScaledVector"](_0x419b51["normal"], _0x11fb2e["thicknessMm"] * 0.5),
              _0x3094a1 = _0x456c5c["clone"]()
                ["addScaledVector"](_0xfe8ead, _0x11fb2e["armMm"] - 0x2)
                ["addScaledVector"](_0x2d52f2["normal"], _0x11fb2e["thicknessMm"] * 0.5),
              _0x362cbf = (_0x3c97fc, _0x539634) => {
                let _0x36288c = _0x539634["clone"]()
                    ["sub"](It(_0x3c97fc["e"]["position"]))
                    ["applyQuaternion"](Fe(_0x3c97fc["e"])["invert"]()),
                  _0x325f2e =
                    _0x3c97fc["def"]["bounds"] || _0x3c97fc["def"]["meshData"]?.["bounds"];
                return (
                  _0x36288c["x"] > _0x325f2e["min"][0x0] + 0.5 &&
                  _0x36288c["x"] < _0x325f2e["max"][0x0] - 0.5 &&
                  _0x36288c["y"] > _0x325f2e["min"][0x1] + 0.5 &&
                  _0x36288c["y"] < _0x325f2e["max"][0x1] - 0.5 &&
                  _0x36288c["z"] > 0.5 &&
                  _0x36288c["z"] < _0x3c97fc["e"]["length"] - 0.5
                );
              };
            if (
              _0x362cbf(_0x454c3e, _0x183601) ||
              _0x362cbf(_0x5286d8, _0x183601) ||
              _0x30f056["some"](
                (_0x2604b6) =>
                  _0x2604b6 !== _0x454c3e &&
                  _0x2604b6 !== _0x5286d8 &&
                  (_0x362cbf(_0x2604b6, _0x4771d9) ||
                    _0x362cbf(_0x2604b6, _0x3094a1) ||
                    _0x362cbf(_0x2604b6, _0x183601)),
              )
            )
              continue;
            let _0x180638 =
              "angle-bracket|" +
              [_0x454c3e["e"]["id"], _0x5286d8["e"]["id"]]["sort"]()["join"](":") +
              "|" +
              _0x4dc273 +
              "|" +
              Math["round"](_0x456c5c["x"]) +
              ":" +
              Math["round"](_0x456c5c["y"]) +
              ":" +
              Math["round"](_0x456c5c["z"]);
            if (_0x732e02["has"](_0x180638)) continue;
            if ((_0x732e02["add"](_0x180638), _0x45a551["has"](_0x180638))) {
              _0x4c06c0["push"]({
                slotKey: _0x180638,
                code: _0x24c548,
                srcEntityId: _0x454c3e["e"]["id"],
                dstEntityId: _0x5286d8["e"]["id"],
              });
              continue;
            }
            let _0x2fd201 = _0x59af0["clone"]()["normalize"](),
              _0x2e687b = _0x419b51["normal"]["clone"]()["normalize"](),
              _0x442a47 = _0x2fd201["clone"]()["cross"](_0x2e687b)["normalize"](),
              _0x40e475 = new _0x37c385["Quaternion"]()["setFromRotationMatrix"](
                new _0x37c385["Matrix4"]()["makeBasis"](_0x442a47, _0x2fd201, _0x2e687b),
              );
            _0x33f884["push"]({
              slotKey: _0x180638,
              code: _0x24c548,
              angleDeg: _0x4dc273,
              series: _0x454c3e["series"],
              srcEntityId: _0x454c3e["e"]["id"],
              dstEntityId: _0x5286d8["e"]["id"],
              position: _0x456c5c["toArray"]()["map"](
                (_0xddd785) => Math["round"](_0xddd785 * 0x2710) / 0x2710,
              ),
              quaternion: _0x40e475["toArray"](),
              label:
                (_0x454c3e["e"]["partNumber"] || _0x454c3e["e"]["name"]) +
                "\x20×\x20" +
                (_0x5286d8["e"]["partNumber"] || _0x5286d8["e"]["name"]) +
                "\x20·\x20" +
                _0x24c548 +
                "（" +
                _0x4dc273 +
                "°）",
            });
          }
    }
  return {
    kind: "angle-bracket",
    _state: _0x436cef,
    installable: _0x33f884,
    existing: _0x4c06c0,
    skipped: _0xadfcb8,
  };
}
async function kt(_0x187ecc, _0x29ff57, { canCommit: _0x344fec = () => !0x0 } = {}) {
  if (!_0x29ff57 || _0x29ff57["kind"] !== "angle-bracket") throw Error("无效的角度角码安装方案");
  if (!_0x29ff57["installable"]["length"]) return { installed: 0x0, skipped: _0x29ff57["skipped"] };
  let _0x2fdeba = new Map();
  for (let _0x3b0bd8 of new Set(_0x29ff57["installable"]["map"]((_0xc8ae12) => _0xc8ae12["code"])))
    _0x2fdeba["set"](_0x3b0bd8, await _0x17398a(_0x3b0bd8));
  if (!_0x344fec()) return { installed: 0x0, skipped: _0x29ff57["skipped"] };
  let _0x4cbe00 = [];
  return (
    _0x187ecc["doc"]["transact"](
      "批量安装\x20" + _0x29ff57["installable"]["length"] + "\x20套角度角码",
      (_0x10c4cd) => {
        for (let _0x401b31 of _0x29ff57["installable"]) {
          let _0x46311a = _0x2fdeba["get"](_0x401b31["code"]);
          _0x10c4cd["definitions"][_0x46311a["id"]] ||
            (_0x10c4cd["definitions"][_0x46311a["id"]] = structuredClone(_0x46311a));
          let _0x10eea2 = crypto["randomUUID"](),
            _0xfc44bf = _0x354e95("component", {
              componentId: _0x46311a["id"],
              name: _0x46311a["name"],
              position: _0x401b31["position"],
              quaternion: _0x401b31["quaternion"],
              connectionId: _0x10eea2,
              connectionRole: "angle-bracket",
            });
          (_0x10c4cd["entities"]["push"](_0xfc44bf),
            _0x4cbe00["push"](_0xfc44bf["id"]),
            _0x10c4cd["connections"]["push"]({
              id: _0x10eea2,
              kind: "angle-bracket",
              purpose: "installed",
              srcEntityId: _0x401b31["srcEntityId"],
              dstEntityId: _0x401b31["dstEntityId"],
              profileIds: [_0x401b31["srcEntityId"], _0x401b31["dstEntityId"]],
              connectorEntityIds: [_0xfc44bf["id"]],
              specification: {
                code: _0x401b31["code"],
                angleDeg: _0x401b31["angleDeg"],
                series: _0x401b31["series"],
                slotKey: _0x401b31["slotKey"],
              },
            }));
        }
      },
    ),
    { installed: _0x4cbe00["length"], skipped: _0x29ff57["skipped"], entityIds: _0x4cbe00 }
  );
}
var q = 0.001,
  B = (_0x21e401) => new _0x2b8ca0["Vector3"](..._0x21e401),
  Et = (_0x547389, _0x575d19) =>
    B(_0x575d19)
      ["applyQuaternion"](new _0x2b8ca0["Quaternion"](..._0x547389["quaternion"]))
      ["add"](B(_0x547389["position"])),
  Ce = (_0x13ebb4, _0x219410) =>
    B(_0x219410)["applyQuaternion"](new _0x2b8ca0["Quaternion"](..._0x13ebb4["quaternion"])),
  Pt = (_0x5ce51a, _0x271b12, _0x19420f) => [
    _0x271b12["localPoint"][0x0],
    _0x271b12["localPoint"][0x1],
    (_0x19420f ? _0x5ce51a["length"] : 0x0) + _0x271b12["localPoint"][0x2],
  ],
  Te = (_0x1e8788) =>
    !_0x1e8788?.["srcAnchor"] || !_0x1e8788?.["dstAnchor"]
      ? null
      : [
          _0x1e8788["srcEntityId"],
          _0x1e8788["srcAnchor"]["end"],
          _0x1e8788["srcAnchor"]["holeKey"],
          _0x1e8788["dstEntityId"],
          _0x1e8788["dstAnchor"]["slotKey"],
        ]["join"]("|"),
  je = (_0x217530) =>
    _0x217530
      ? _0x217530["srcAnchor"]
        ? [
            [
              _0x217530["srcEntityId"],
              _0x217530["srcAnchor"]["end"],
              _0x217530["srcAnchor"]["holeKey"],
            ]["join"]("|"),
          ]
        : Array["isArray"](_0x217530["machining"]) &&
            _0x217530["machining"]["some"]((_0x263a47) => _0x263a47?.["kind"] === "tapAnnotation")
          ? _0x217530["machining"]
              ["filter"]((_0x1a2e79) => _0x1a2e79?.["kind"] === "tapAnnotation")
              ["map"]((_0x149f4b) =>
                [
                  _0x149f4b["ownerEntityId"],
                  _0x149f4b["end"] === "B" ? 0x1 : 0x0,
                  _0x149f4b["holeKey"],
                ]["join"]("|"),
              )
          : (_0x217530["kind"] === "floor-mount" || _0x217530["kind"] === "end-cap") &&
              _0x217530["hostEntityId"] &&
              (_0x217530["end"] === 0x0 || _0x217530["end"] === 0x1) &&
              _0x217530["holeKey"]
            ? [[_0x217530["hostEntityId"], _0x217530["end"], _0x217530["holeKey"]]["join"]("|")]
            : []
      : [],
  re = (_0x15d9a1) =>
    ({ "-1,0,0": "A", "0,-1,0": "B", "1,0,0": "C", "0,1,0": "D" })[_0x15d9a1?.["join"](",")] || "?";
function _e(_0x84cd26, _0x20b85e, _0x43fd11, _0x5a4eff, _0x573efc) {
  let _0x2a0977 = new _0x2b8ca0["Quaternion"](..._0x84cd26["quaternion"]),
    _0x59cd3e = new _0x2b8ca0["Quaternion"](..._0x20b85e["quaternion"]),
    _0x49efe0 = new _0x2b8ca0["Vector3"](0x0, 0x0, _0x43fd11 ? 0x1 : -0x1)["applyQuaternion"](
      _0x2a0977,
    ),
    _0x5555ff = Ce(_0x20b85e, _0x573efc["localAxis"]),
    _0x5645f9 = new _0x2b8ca0["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x2a0977),
    _0x1dbf3b = new _0x2b8ca0["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x59cd3e);
  if (_0x49efe0["dot"](_0x5555ff) > -0.999 || Math["abs"](_0x5645f9["dot"](_0x1dbf3b)) > q)
    return null;
  let _0x2fd0ea = Et(_0x84cd26, Pt(_0x84cd26, _0x5a4eff, _0x43fd11)),
    _0x1544b7 = Et(_0x20b85e, _0x573efc["localPoint"]),
    _0x55c9a7 = _0x2fd0ea["clone"]()["sub"](_0x1544b7)["dot"](_0x1dbf3b),
    _0x42b5d3 = _0x1544b7["clone"]()["addScaledVector"](_0x1dbf3b, _0x55c9a7);
  return _0x55c9a7 < -q ||
    _0x55c9a7 > _0x20b85e["length"] + q ||
    _0x2fd0ea["distanceTo"](_0x42b5d3) > q
    ? null
    : { point: _0x2fd0ea, along: _0x55c9a7 };
}
function xt(_0x13e4c3, _0x15fb82, _0x53e1d0, _0x460633, _0x265794) {
  let _0x369d2d = _e(_0x13e4c3, _0x15fb82, _0x53e1d0, _0x460633, _0x265794);
  if (!_0x369d2d) throw Error("接头在安装前已移位");
  return _0x369d2d["along"];
}
var Mt = class {
  constructor(_0x142c7d) {
    this["app"] = _0x142c7d;
  }
  ["inspect"](_0x5cbf93) {
    return this["app"]["viewport"]["setConnectionInspect"](_0x5cbf93);
  }
  async ["planMachining"](_0x5b9f63, _0x2607e8, { allowMultiFace: _0x3293ea = !0x1 } = {}) {
    let _0x152e61 = this["app"]["connectionRecipes"],
      _0x22e982 = new Set(_0x2607e8),
      _0x473bcf = _0x5b9f63["entities"]["filter"](
        (_0x184b7c) =>
          _0x22e982["has"](_0x184b7c["id"]) &&
          !_0x184b7c["hidden"] &&
          !_0x184b7c["locked"] &&
          _0x5b9f63["definitions"][_0x184b7c["componentId"]]?.["kind"] === "profile",
      ),
      _0x4ccb95 = [],
      _0x557790 = [],
      _0x4f86db = [],
      _0xd4510b = new Map();
    if (!_0x152e61) throw Error("连接加工目录尚未加载");
    for (let _0x4000d6 of _0x5b9f63["connections"] || [])
      for (let _0xa45328 of je(_0x4000d6)) _0xd4510b["set"](_0xa45328, _0x4000d6);
    for (let _0x577e01 of _0x5b9f63["entities"]["filter"](
      (_0x52c120) =>
        _0x22e982["has"](_0x52c120["id"]) &&
        _0x52c120["locked"] &&
        _0x5b9f63["definitions"][_0x52c120["componentId"]]?.["kind"] === "profile",
    ))
      _0x557790["push"]({
        srcId: _0x577e01["id"],
        reason: (_0x577e01["partNumber"] || _0x577e01["name"] || _0x577e01["id"]) + "\x20已锁定",
      });
    if (_0x473bcf["length"] < 0x2)
      return {
        purpose: "machining-plan",
        records: [],
        summary: [],
        skipped: [..._0x557790, { reason: "请框选至少两根可见、未锁定型材" }],
        existing: _0x4f86db,
        _state: _0x5b9f63,
      };
    for (let _0x12e16a of _0x473bcf)
      for (let _0x58cd89 of _0x473bcf) {
        if (_0x12e16a["id"] === _0x58cd89["id"]) continue;
        let _0xf472aa = _0x5b9f63["definitions"][_0x12e16a["componentId"]],
          _0x5a0fb9 = _0x5b9f63["definitions"][_0x58cd89["componentId"]],
          _0x136d06 = _0x152e61["profiles"][_0xf472aa["abstractId"]],
          _0x599742 = _0x152e61["profiles"][_0x5a0fb9["abstractId"]];
        for (let _0x9a63aa of [0x0, 0x1]) {
          if (
            _0x509281(_0x12e16a, _0xf472aa, _0x58cd89, _0x5a0fb9, _0x9a63aa, 0x5)?.["state"] !==
            "valid"
          )
            continue;
          let _0x92a7b1 = _0x55a18d(_0x136d06, _0x599742);
          if (!_0x92a7b1) {
            _0x557790["push"]({
              srcId: _0x12e16a["id"],
              dstId: _0x58cd89["id"],
              reason:
                (_0x12e16a["partNumber"] || _0x12e16a["name"] || _0x12e16a["id"]) +
                "\x20→\x20" +
                (_0x58cd89["partNumber"] || _0x58cd89["name"] || _0x58cd89["id"]) +
                "：缺少该实际型材的\x202020\x20/\x203030\x20/\x204040\x20加工规格",
            });
            continue;
          }
          if (_0x12e16a["length"] < 0x3c - q) {
            _0x557790["push"]({
              srcId: _0x12e16a["id"],
              dstId: _0x58cd89["id"],
              reason:
                (_0x12e16a["partNumber"] || _0x12e16a["name"] || _0x12e16a["id"]) +
                "：长度不足\x2060\x20mm\x20攻丝标注深度",
            });
            continue;
          }
          if (!_0x136d06?.["holes"]?.["length"] || !_0x599742?.["slots"]?.["length"]) {
            _0x557790["push"]({
              srcId: _0x12e16a["id"],
              dstId: _0x58cd89["id"],
              reason: "该实际型材没有可核验的目录端孔或槽",
            });
            continue;
          }
          let _0x55c6b3 = !0x1;
          for (let _0x20f108 of _0x136d06["holes"]["filter"](
            (_0x160afd) => _0x160afd["connectable"] && _0x160afd["profileAttachable"],
          ))
            for (let _0x152fc6 of _0x599742["slots"]["filter"](
              (_0x42fcd3) => _0x42fcd3["connectable"] && _0x42fcd3["profileAttachable"],
            )) {
              let _0x4ca22d = _0x4d8b3b(
                _0x12e16a,
                _0x58cd89,
                _0x9a63aa,
                _0x20f108,
                _0x152fc6,
                _0x599742,
              );
              if (!_0x4ca22d) continue;
              _0x55c6b3 = !0x0;
              let _0x4186fe = [_0x12e16a["id"], _0x9a63aa, _0x20f108["key"]]["join"]("|"),
                _0x4a6868 = [
                  _0x12e16a["id"],
                  _0x9a63aa,
                  _0x20f108["key"],
                  _0x58cd89["id"],
                  _0x152fc6["key"],
                ]["join"]("|"),
                _0x1a0797 = _0xd4510b["get"](_0x4186fe);
              if (_0x1a0797) {
                let _0x4f1f0f =
                  _0x1a0797["purpose"] === "machining-plan" && Te(_0x1a0797) === _0x4a6868
                    ? _0xf6dd8b(_0x5b9f63, _0x1a0797, _0x152e61)
                    : null;
                _0x4f1f0f?.["state"] === "valid" || _0x4f1f0f?.["replaceable"]
                  ? (_0x4f1f0f["state"] === "valid" &&
                      _0x4f86db["push"]({
                        key: _0x4a6868,
                        srcId: _0x12e16a["id"],
                        dstId: _0x58cd89["id"],
                        recordId: _0x1a0797["id"],
                        reason: "该孔槽已生成有效加工记录",
                      }),
                    _0x4ccb95["push"]({
                      source: _0x12e16a,
                      target: _0x58cd89,
                      sourceDef: _0xf472aa,
                      targetDef: _0x5a0fb9,
                      src: _0x136d06,
                      dst: _0x599742,
                      end: _0x9a63aa,
                      hole: _0x20f108,
                      slot: _0x152fc6,
                      frame: _0x4ca22d,
                      spec: _0x92a7b1,
                      key: _0x4a6868,
                      stationKey: _0x4186fe,
                      existingRecord: _0x1a0797,
                      replacingLegacy: _0x4f1f0f["replaceable"],
                    }))
                  : _0x557790["push"]({
                      srcId: _0x12e16a["id"],
                      dstId: _0x58cd89["id"],
                      reason: _0x4f1f0f?.["reason"] || "该源端孔已有其他连接或加工记录",
                    });
                continue;
              }
              _0x4ccb95["push"]({
                source: _0x12e16a,
                target: _0x58cd89,
                sourceDef: _0xf472aa,
                targetDef: _0x5a0fb9,
                src: _0x136d06,
                dst: _0x599742,
                end: _0x9a63aa,
                hole: _0x20f108,
                slot: _0x152fc6,
                frame: _0x4ca22d,
                spec: _0x92a7b1,
                key: _0x4a6868,
                stationKey: _0x4186fe,
              });
            }
          _0x55c6b3 ||
            _0x557790["push"]({
              srcId: _0x12e16a["id"],
              dstId: _0x58cd89["id"],
              reason:
                (_0x12e16a["partNumber"] || _0x12e16a["name"] || _0x12e16a["id"]) +
                "：接触成立，但真实端孔与可连接槽线未对准或无背侧入口",
            });
        }
      }
    let _0x49ccc6 = new Set(_0x4ccb95["map"]((_0x20c7a4) => _0x20c7a4["target"]["id"]));
    for (let _0x1422d4 of _0x5b9f63["connections"] || []) {
      if (
        !_0x1422d4?.["srcAnchor"] ||
        !_0x1422d4?.["dstAnchor"] ||
        _0x1422d4["purpose"] !== "machining-plan" ||
        !_0x49ccc6["has"](_0x1422d4["dstEntityId"]) ||
        _0x22e982["has"](_0x1422d4["srcEntityId"]) ||
        _0xf6dd8b(_0x5b9f63, _0x1422d4, _0x152e61)["state"] !== "valid"
      )
        continue;
      let _0xed83b2 = _0x5b9f63["entities"]["find"](
          (_0x49ece7) => _0x49ece7["id"] === _0x1422d4["srcEntityId"],
        ),
        _0x1c5bb4 = _0x5b9f63["entities"]["find"](
          (_0x4a2fae) => _0x4a2fae["id"] === _0x1422d4["dstEntityId"],
        ),
        _0x6dec9f = _0x5b9f63["definitions"][_0xed83b2["componentId"]],
        _0x32c415 = _0x5b9f63["definitions"][_0x1c5bb4["componentId"]],
        _0x2dbc70 = _0x152e61["profiles"][_0x6dec9f["abstractId"]],
        _0x31adc4 = _0x152e61["profiles"][_0x32c415["abstractId"]],
        _0x4400cb = _0x2dbc70["holes"]["find"](
          (_0x5e8edc) => _0x5e8edc["key"] === _0x1422d4["srcAnchor"]["holeKey"],
        ),
        _0x340c6b = _0x31adc4["slots"]["find"](
          (_0x4c2faf) => _0x4c2faf["key"] === _0x1422d4["dstAnchor"]["slotKey"],
        ),
        _0x2917d5 = _0x4d8b3b(
          _0xed83b2,
          _0x1c5bb4,
          _0x1422d4["srcAnchor"]["end"],
          _0x4400cb,
          _0x340c6b,
          _0x31adc4,
        );
      _0x2917d5 &&
        _0x4ccb95["push"]({
          source: _0xed83b2,
          target: _0x1c5bb4,
          sourceDef: _0x6dec9f,
          targetDef: _0x32c415,
          src: _0x2dbc70,
          dst: _0x31adc4,
          end: _0x1422d4["srcAnchor"]["end"],
          hole: _0x4400cb,
          slot: _0x340c6b,
          frame: _0x2917d5,
          spec: _0x55a18d(_0x2dbc70, _0x31adc4),
          key: Te(_0x1422d4),
          stationKey: [_0xed83b2["id"], _0x1422d4["srcAnchor"]["end"], _0x4400cb["key"]]["join"](
            "|",
          ),
          existingRecord: _0x1422d4,
          contextOnly: !0x0,
        });
    }
    _0x4ccb95["sort"](
      (_0x525c05, _0x3ada92) =>
        _0x525c05["target"]["id"]["localeCompare"](_0x3ada92["target"]["id"]) ||
        _0x525c05["frame"]["station"] - _0x3ada92["frame"]["station"] ||
        Number(_0x525c05["slot"]["faceIndex"]) - Number(_0x3ada92["slot"]["faceIndex"]) ||
        (_0x525c05["source"]["partNumber"] || _0x525c05["source"]["name"] || "")["localeCompare"](
          _0x3ada92["source"]["partNumber"] || _0x3ada92["source"]["name"] || "",
        ) ||
        _0x525c05["hole"]["key"]["localeCompare"](_0x3ada92["hole"]["key"]),
    );
    let _0xe793b9 = [];
    for (let _0x3f5937 of _0x4ccb95) {
      let _0x21a00a = _0xe793b9["find"](
        (_0x244d75) =>
          _0x244d75[0x0]["target"]["id"] === _0x3f5937["target"]["id"] &&
          Math["abs"](_0x244d75[0x0]["frame"]["station"] - _0x3f5937["frame"]["station"]) < q,
      );
      (_0x21a00a || ((_0x21a00a = []), _0xe793b9["push"](_0x21a00a)), _0x21a00a["push"](_0x3f5937));
    }
    let _0x47d55e = new Map();
    for (let _0x5a3fe2 of _0x49ccc6) {
      let _0x312a26 = new Map();
      for (let _0x2f4343 of _0xe793b9["filter"](
        (_0x2695d1) => _0x2695d1[0x0]["target"]["id"] === _0x5a3fe2,
      )) {
        let _0x497587 = _0x2f4343["filter"]((_0x15c64b, _0x1a2103) =>
          _0x2f4343["some"](
            (_0x29d2ff, _0x48d2d2) =>
              _0x48d2d2 !== _0x1a2103 &&
              _0x29d2ff["source"]["id"] !== _0x15c64b["source"]["id"] &&
              B(_0x15c64b["slot"]["localAxis"])["dot"](B(_0x29d2ff["slot"]["localAxis"])) < -0.999,
          ),
        );
        if (_0x497587["length"] === 0x2) {
          for (let _0x5caaac of _0x497587) {
            let _0xf61b2f = _0x3112ea(_0x5caaac["targetDef"], _0x5caaac["frame"]["farSlot"]);
            if (
              _0xf61b2f !== null &&
              _0xf61b2f > 0x0 &&
              _0xf61b2f <= _0x5caaac["frame"]["throughDepthMm"]
            ) {
              let _0x25e67b = re(_0x5caaac["frame"]["localAxis"]);
              _0x312a26["set"](_0x25e67b, (_0x312a26["get"](_0x25e67b) || 0x0) + 0x1);
            }
          }
          continue;
        }
        let _0x7ca2f7 = new Set(
          _0x2f4343["filter"]((_0x336aa2) => {
            if (_0x336aa2["existingRecord"]?.["kind"] === "spring-clip") return !0x1;
            let _0xb724ed = _0x3112ea(_0x336aa2["targetDef"], _0x336aa2["frame"]["farSlot"]);
            return (
              _0xb724ed !== null &&
              _0xb724ed > 0x0 &&
              _0xb724ed <= _0x336aa2["frame"]["throughDepthMm"]
            );
          })["map"]((_0xe935ed) => re(_0xe935ed["frame"]["localAxis"])),
        );
        for (let _0x3a8f1f of _0x7ca2f7)
          _0x312a26["set"](_0x3a8f1f, (_0x312a26["get"](_0x3a8f1f) || 0x0) + 0x1);
      }
      for (let _0x55a5ee of _0x4ccb95["filter"](
        (_0x1510ab) =>
          _0x1510ab["target"]["id"] === _0x5a3fe2 &&
          _0x1510ab["existingRecord"]?.["machining"]?.["some"](
            (_0x4da420) => _0x4da420["kind"] === "counterbore",
          ),
      ))
        _0x312a26["set"](re(_0x55a5ee["frame"]["localAxis"]), 0x1 / 0x0);
      for (let _0x2456df of _0x5b9f63["entities"]["find"](
        (_0x2c721d) => _0x2c721d["id"] === _0x5a3fe2,
      )?.["manualMachining"] || [])
        _0x2456df["kind"] === "counterbore" && _0x312a26["set"](_0x2456df["face"], 0x1 / 0x0);
      _0x47d55e["set"](
        _0x5a3fe2,
        [..._0x312a26]["sort"](
          (_0x8018a0, _0x3c9c31) =>
            _0x3c9c31[0x1] - _0x8018a0[0x1] || _0x8018a0[0x0]["localeCompare"](_0x3c9c31[0x0]),
        )[0x0]?.[0x0],
      );
    }
    for (let _0x4ecbcc of _0xe793b9)
      _0x4ecbcc["sort"](
        (_0x8e7ad4, _0x5d9f69) =>
          +(re(_0x5d9f69["frame"]["localAxis"]) === _0x47d55e["get"](_0x5d9f69["target"]["id"])) -
            +(
              re(_0x8e7ad4["frame"]["localAxis"]) === _0x47d55e["get"](_0x8e7ad4["target"]["id"])
            ) || Number(_0x8e7ad4["slot"]["faceIndex"]) - Number(_0x5d9f69["slot"]["faceIndex"]),
      );
    let _0x1f557d = [],
      _0x2f7545 = [],
      _0x55e922 = new Set(),
      _0x59a90d = new Set(),
      _0x4c6a0b = (_0x24b94f, _0x4d8786 = !0x1) => {
        let _0x328707 = new Set(),
          _0x1d2fc7 = [
            ...new Map(
              _0x24b94f["map"]((_0x251c1f) => [_0x251c1f["slot"]["faceIndex"], _0x251c1f]),
            )["values"](),
          ],
          _0x417c4f =
            _0x1d2fc7["length"] === 0x2 &&
            _0x1d2fc7[0x0]["source"]["id"] !== _0x1d2fc7[0x1]["source"]["id"] &&
            Math["abs"](
              B(_0x1d2fc7[0x0]["slot"]["localAxis"])["dot"](B(_0x1d2fc7[0x1]["slot"]["localAxis"])),
            ) < 0.01,
          _0x9e1dab = new Map(
            _0x24b94f["filter"]((_0x121939) => _0x121939["existingRecord"])["map"]((_0x1f5eed) => [
              _0x1f5eed["slot"]["faceIndex"],
              _0x1f5eed["existingRecord"]["kind"],
            ]),
          ),
          _0x197a4e = null;
        if (_0x417c4f) {
          let [_0x1a5d11, _0x1a4218] = _0x1d2fc7;
          _0x9e1dab["has"](_0x1a5d11["slot"]["faceIndex"]) &&
          !_0x9e1dab["has"](_0x1a4218["slot"]["faceIndex"])
            ? (_0x197a4e =
                _0x9e1dab["get"](_0x1a5d11["slot"]["faceIndex"]) === "counterbore-tap"
                  ? _0x1a4218["slot"]["faceIndex"]
                  : _0x1a5d11["slot"]["faceIndex"])
            : _0x9e1dab["has"](_0x1a4218["slot"]["faceIndex"]) &&
                !_0x9e1dab["has"](_0x1a5d11["slot"]["faceIndex"])
              ? (_0x197a4e =
                  _0x9e1dab["get"](_0x1a4218["slot"]["faceIndex"]) === "counterbore-tap"
                    ? _0x1a5d11["slot"]["faceIndex"]
                    : _0x1a4218["slot"]["faceIndex"])
              : (_0x197a4e = _0x1a4218["slot"]["faceIndex"]);
        }
        for (let _0x481ed1 of _0x24b94f) {
          let {
            source: _0x232329,
            target: _0x26494e,
            sourceDef: _0x1da598,
            targetDef: _0x4171e6,
            src: _0x41ea6a,
            dst: _0x4fad33,
            end: _0xe1bfcf,
            hole: _0x1d2f9f,
            slot: _0x5a0487,
            frame: _0x4ef71e,
            spec: _0xef0e7c,
            key: _0xbb230f,
            stationKey: _0x21801b,
          } = _0x481ed1;
          if (
            (_0x481ed1["existingRecord"] &&
              !_0x481ed1["replacingLegacy"] &&
              (!_0x4d8786 || _0x481ed1["existingRecord"]["kind"] === "spring-clip")) ||
            _0x59a90d["has"](_0xbb230f)
          )
            continue;
          if ((_0x59a90d["add"](_0xbb230f), _0x328707["has"](_0x21801b))) {
            _0x557790["push"]({
              srcId: _0x232329["id"],
              dstId: _0x26494e["id"],
              reason: "同一源端孔对应多个目标槽，需明确唯一加工面",
            });
            continue;
          }
          _0x328707["add"](_0x21801b);
          let _0x34b481 = _0x481ed1["replacingLegacy"]
              ? "counterbore-tap"
              : _0x4d8786 || (_0x417c4f && _0x5a0487["faceIndex"] === _0x197a4e)
                ? "spring-clip"
                : "counterbore-tap",
            _0x472df3 = _0x4ef71e["farSlot"],
            _0x386fd9 = _0x34b481 === "counterbore-tap" ? _0x3112ea(_0x4171e6, _0x472df3) : null;
          if (
            _0x34b481 === "counterbore-tap" &&
            (_0x386fd9 === null || _0x386fd9 <= 0x0 || _0x386fd9 > _0x4ef71e["throughDepthMm"])
          ) {
            _0x557790["push"]({
              srcId: _0x232329["id"],
              dstId: _0x26494e["id"],
              reason: "目标背侧真实槽底无法确定沉孔深度",
            });
            continue;
          }
          let _0x111e56 = _0x4b4181(
              _0xef0e7c["key"],
              _0x34b481,
              _0x152e61,
              this["app"]["catalog"]?.["items"] || [],
              _0x4ef71e["throughDepthMm"],
            ),
            _0x1f70ea = {
              id: crypto["randomUUID"](),
              ownerEntityId: _0x232329["id"],
              kind: "tapAnnotation",
              end: _0xe1bfcf ? "B" : "A",
              holeKey: _0x1d2f9f["key"],
              localXY: _0x1d2f9f["localPoint"]["slice"](0x0, 0x2),
              thread: _0xef0e7c["thread"] === "M6" ? "M6x1.0" : "M8x1.25",
              effectiveDepthMm: 0x3c,
              provenance: "user-specification",
              geometryEffect: "none",
              sourceHash: _0x447ca9,
            },
            _0x121e61 =
              _0x34b481 === "counterbore-tap"
                ? {
                    id: crypto["randomUUID"](),
                    ownerEntityId: _0x26494e["id"],
                    kind: "counterbore",
                    recipeId: "user-" + _0xef0e7c["key"],
                    localOrigin: _0x4ef71e["localOrigin"],
                    localAxis: _0x4ef71e["localAxis"],
                    parameters: {
                      diameter: _0xef0e7c["clearanceDiameterMm"],
                      depth: _0x4ef71e["throughDepthMm"],
                      secondDiameter: _0xef0e7c["counterboreDiameterMm"],
                      secondDepth: _0x386fd9,
                    },
                    provenance: "user-specification",
                    geometryEffect: "cut",
                    sourceHash: _0x447ca9,
                  }
                : {
                    id: crypto["randomUUID"](),
                    ownerEntityId: _0x26494e["id"],
                    kind: "accessHole",
                    recipeId: "user-access-hole",
                    localOrigin: _0x4ef71e["localOrigin"],
                    localAxis: _0x4ef71e["localAxis"],
                    parameters: {
                      diameter: _0x4735a7[_0xef0e7c["key"]]["accessDiameterMm"],
                      depth: _0x4ef71e["throughDepthMm"],
                    },
                    accessDiameterMm: _0x4735a7[_0xef0e7c["key"]]["accessDiameterMm"],
                    provenance: "jlcfa-process",
                    geometryEffect: "cut",
                    sourceHash: _0x447ca9,
                  },
            _0xdf191d = {
              id: crypto["randomUUID"](),
              purpose: "machining-plan",
              kind: _0x34b481,
              srcEntityId: _0x232329["id"],
              dstEntityId: _0x26494e["id"],
              srcAnchor: {
                end: _0xe1bfcf,
                holeKey: _0x1d2f9f["key"],
                localPoint: _0x1d2f9f["localPoint"],
                localAxis: _0x1d2f9f["localAxis"],
              },
              dstAnchor: {
                slotKey: _0x5a0487["key"],
                faceKey: String(_0x5a0487["faceIndex"]),
                localPoint: _0x5a0487["localPoint"],
                localNormal: _0x5a0487["localAxis"],
              },
              connectorEntityIds: [],
              hardware: [],
              specifiedHardware: _0x111e56,
              specification: {
                series: _0xef0e7c["key"],
                provenance: "user-specification",
                farSlotKey: _0x472df3["key"],
                throughDepthMm: _0x4ef71e["throughDepthMm"],
                ...(_0x386fd9 !== null ? { counterboreDepthMm: _0x386fd9 } : {}),
              },
              machining: [_0x1f70ea, _0x121e61],
            },
            _0x1c2925 = _0x481ed1["existingRecord"]
              ? {
                  ..._0x5b9f63,
                  connections: _0x5b9f63["connections"]["filter"](
                    (_0x320bfb) => _0x320bfb["id"] !== _0x481ed1["existingRecord"]["id"],
                  ),
                }
              : _0x5b9f63,
            _0x42eff7 = _0xf6dd8b(_0x1c2925, _0xdf191d, _0x152e61);
          if (_0x42eff7["state"] !== "valid") {
            _0x557790["push"]({
              srcId: _0x232329["id"],
              dstId: _0x26494e["id"],
              reason: _0x42eff7["reason"],
            });
            continue;
          }
          (_0x1f557d["push"](_0xdf191d),
            _0x481ed1["existingRecord"] && _0x55e922["add"](_0x481ed1["existingRecord"]["id"]));
        }
      };
    for (let _0x176cb3 of _0xe793b9) {
      let _0x20f06f = [];
      for (let _0x2ffd8b = 0x0; _0x2ffd8b < _0x176cb3["length"]; _0x2ffd8b++)
        for (let _0x4233dc = _0x2ffd8b + 0x1; _0x4233dc < _0x176cb3["length"]; _0x4233dc++)
          _0x176cb3[_0x2ffd8b]["source"]["id"] !== _0x176cb3[_0x4233dc]["source"]["id"] &&
            B(_0x176cb3[_0x2ffd8b]["slot"]["localAxis"])["dot"](
              B(_0x176cb3[_0x4233dc]["slot"]["localAxis"]),
            ) < -0.999 &&
            _0x20f06f["push"]([_0x176cb3[_0x2ffd8b], _0x176cb3[_0x4233dc]]);
      if (_0x20f06f["length"] > 0x1) {
        _0x557790["push"]({
          dstId: _0x176cb3[0x0]["target"]["id"],
          reason: "同一站位存在多组对向梁，螺杆交叉干涉，需明确加工方案",
        });
        continue;
      }
      let _0x87a9b5 = new Set(_0x176cb3["map"]((_0x53616d) => _0x53616d["key"])),
        _0x5ebe39 = [];
      for (let _0x3d480c of _0x176cb3) {
        for (let _0x4a39a3 of _0x5b9f63["entities"]) {
          if (
            _0x4a39a3["id"] === _0x3d480c["source"]["id"] ||
            _0x4a39a3["id"] === _0x3d480c["target"]["id"] ||
            _0x4a39a3["hidden"] ||
            _0x5b9f63["definitions"][_0x4a39a3["componentId"]]?.["kind"] !== "profile"
          )
            continue;
          let _0x177e5c = _0x5b9f63["definitions"][_0x4a39a3["componentId"]],
            _0x2a76d1 = _0x152e61["profiles"][_0x177e5c["abstractId"]];
          if (!(!_0x2a76d1 || !_0x55a18d(_0x2a76d1, _0x3d480c["dst"]))) {
            for (let _0x34857a of [0x0, 0x1])
              if (
                _0x509281(
                  _0x4a39a3,
                  _0x177e5c,
                  _0x3d480c["target"],
                  _0x3d480c["targetDef"],
                  _0x34857a,
                  0x5,
                )?.["state"] === "valid"
              ) {
                for (let _0x5a547d of _0x2a76d1["holes"]["filter"](
                  (_0x402860) => _0x402860["connectable"] && _0x402860["profileAttachable"],
                ))
                  for (let _0x15e4c1 of _0x3d480c["dst"]["slots"]["filter"](
                    (_0x3ef060) =>
                      _0x3ef060["connectable"] &&
                      _0x3ef060["profileAttachable"] &&
                      B(_0x3ef060["localAxis"])["dot"](B(_0x3d480c["slot"]["localAxis"])) < -0.999,
                  )) {
                    let _0x29d67d = _0x4d8b3b(
                        _0x4a39a3,
                        _0x3d480c["target"],
                        _0x34857a,
                        _0x5a547d,
                        _0x15e4c1,
                        _0x3d480c["dst"],
                      ),
                      _0x3ab1c4 = [
                        _0x4a39a3["id"],
                        _0x34857a,
                        _0x5a547d["key"],
                        _0x3d480c["target"]["id"],
                        _0x15e4c1["key"],
                      ]["join"]("|");
                    if (
                      _0x29d67d &&
                      Math["abs"](_0x29d67d["station"] - _0x3d480c["frame"]["station"]) < q &&
                      !_0x87a9b5["has"](_0x3ab1c4)
                    ) {
                      let _0x442e05 = Ce(_0x3d480c["target"], _0x3d480c["slot"]["localAxis"]),
                        _0x28aef5 = B(_0x29d67d["worldPoint"])["sub"](
                          B(_0x3d480c["frame"]["worldPoint"]),
                        );
                      _0x28aef5["addScaledVector"](_0x442e05, -_0x28aef5["dot"](_0x442e05))[
                        "length"
                      ]() < q &&
                        _0x5ebe39["push"](
                          _0x4a39a3["partNumber"] || _0x4a39a3["name"] || _0x4a39a3["id"],
                        );
                    }
                  }
              }
          }
        }
        for (let _0x1aa928 of _0x5b9f63["connections"] || []) {
          if (
            _0x1aa928["dstEntityId"] !== _0x3d480c["target"]["id"] ||
            _0x1aa928["srcEntityId"] === _0x3d480c["source"]["id"] ||
            B(_0x1aa928["dstAnchor"]?.["localNormal"] || [0x0, 0x0, 0x0])["dot"](
              B(_0x3d480c["slot"]["localAxis"]),
            ) > -0.999 ||
            _0x87a9b5["has"](Te(_0x1aa928))
          )
            continue;
          let _0x5dc5a1 = _0x1aa928["machining"]?.["find"](
            (_0x38d57a) =>
              _0x38d57a["ownerEntityId"] === _0x3d480c["target"]["id"] && _0x38d57a["localOrigin"],
          )?.["localOrigin"]?.[0x2];
          Number["isFinite"](_0x5dc5a1) &&
            Math["abs"](_0x5dc5a1 - _0x3d480c["frame"]["station"]) < q &&
            _0x5ebe39["push"]("既有连接\x20" + _0x1aa928["id"]);
        }
      }
      if (_0x5ebe39["length"]) {
        _0x557790["push"]({
          dstId: _0x176cb3[0x0]["target"]["id"],
          reason:
            "同站对向共轴关联未形成完整三件节点（" +
            [...new Set(_0x5ebe39)]["join"]("、") +
            "）；请选择两梁和立柱完整三件，已有实际安装件需先处理，不生成第二侧沉孔",
        });
        continue;
      }
      if (
        _0x20f06f["length"] === 0x1 &&
        _0x20f06f[0x0]["every"]((_0xcb3623) => !_0xcb3623["contextOnly"]) &&
        _0x20f06f[0x0][0x0]["spec"]["key"] === _0x20f06f[0x0][0x1]["spec"]["key"]
      ) {
        let [_0x532a2b, _0x50e779] = _0x20f06f[0x0]["sort"](
            (_0x59853e, _0x3947c0) =>
              Number(_0x59853e["slot"]["faceIndex"]) - Number(_0x3947c0["slot"]["faceIndex"]) ||
              _0x59853e["key"]["localeCompare"](_0x3947c0["key"]),
          ),
          _0x5c3743 = Ce(_0x532a2b["target"], _0x532a2b["slot"]["localAxis"]),
          _0x44221c = B(_0x532a2b["frame"]["worldPoint"])["sub"](
            B(_0x50e779["frame"]["worldPoint"]),
          ),
          _0x38a9bd = [];
        for (let _0xca619d of _0x5b9f63["connections"] || []) {
          if (
            _0xca619d["dstEntityId"] !== _0x532a2b["target"]["id"] ||
            [_0x532a2b["source"]["id"], _0x50e779["source"]["id"]]["includes"](
              _0xca619d["srcEntityId"],
            ) ||
            _0xca619d["purpose"] === "machining-plan"
          )
            continue;
          let _0x1703f7 = _0xca619d["machining"]?.["find"](
            (_0xbcc4f1) =>
              _0xbcc4f1["ownerEntityId"] === _0x532a2b["target"]["id"] && _0xbcc4f1["localOrigin"],
          )?.["localOrigin"]?.[0x2];
          Number["isFinite"](_0x1703f7) &&
            Math["abs"](_0x1703f7 - _0x532a2b["frame"]["station"]) < q &&
            !_0xca619d["hardware"]?.["some"](
              (_0x3f3614) =>
                _0x3f3614["role"] === "screw" &&
                _0x5b9f63["entities"]["some"](
                  (_0x495168) => _0x495168["id"] === _0x3f3614["entityId"],
                ),
            ) &&
            _0x38a9bd["push"](_0xca619d["id"]);
        }
        if (_0x38a9bd["length"]) {
          _0x557790["push"]({
            dstId: _0x532a2b["target"]["id"],
            reason:
              "同站既有实际安装件缺少可核验螺钉实体（" +
              _0x38a9bd["join"]("、") +
              "），保留原件并阻断新加工",
          });
          continue;
        }
        if (
          _0x532a2b["existingRecord"]?.["kind"] === "opposed-stud" &&
          _0x50e779["existingRecord"]?.["kind"] === "opposed-stud" &&
          _0x532a2b["existingRecord"]["assemblyNodeId"] ===
            _0x50e779["existingRecord"]["assemblyNodeId"]
        ) {
          _0x4c6a0b(
            _0x176cb3["filter"]((_0x204436) => _0x204436 !== _0x532a2b && _0x204436 !== _0x50e779),
            !0x0,
          );
          continue;
        }
        let _0x43092e = [_0x532a2b, _0x50e779]["find"]((_0x540c8e) =>
            _0x540c8e["existingRecord"]?.["machining"]?.["some"](
              (_0x1036af) => _0x1036af["kind"] === "counterbore",
            ),
          ),
          _0x110d42 = _0x43092e
            ? [_0x43092e]
            : [_0x532a2b, _0x50e779]["sort"](
                (_0x240018, _0x436973) =>
                  +(
                    re(_0x436973["frame"]["localAxis"]) ===
                    _0x47d55e["get"](_0x436973["target"]["id"])
                  ) -
                    +(
                      re(_0x240018["frame"]["localAxis"]) ===
                      _0x47d55e["get"](_0x240018["target"]["id"])
                    ) ||
                  Number(_0x240018["slot"]["faceIndex"]) - Number(_0x436973["slot"]["faceIndex"]),
              ),
          _0x34dcf7 = [],
          _0x544a38 = !0x1;
        for (let _0x29d0e1 of _0x110d42) {
          let _0x30dd62 = _0x29d0e1 === _0x532a2b ? _0x50e779 : _0x532a2b,
            _0x1e4140 = _0x3112ea(_0x29d0e1["targetDef"], _0x29d0e1["frame"]["farSlot"]);
          if (
            _0x44221c["clone"]()
              ["addScaledVector"](_0x5c3743, -_0x44221c["dot"](_0x5c3743))
              ["length"]() >= q ||
            _0x1e4140 === null ||
            _0x1e4140 <= 0x0 ||
            _0x1e4140 > _0x29d0e1["frame"]["throughDepthMm"]
          ) {
            _0x34dcf7["push"](re(_0x29d0e1["frame"]["localAxis"]) + "\x20面背槽深度或轴线无效");
            continue;
          }
          let _0x56df97 = crypto["randomUUID"](),
            _0x256c5c = (_0x232704, _0x27d861) => {
              let {
                  source: _0x5133c2,
                  target: _0x38d2f8,
                  end: _0x47a8ce,
                  hole: _0x2e0a84,
                  slot: _0x533a5b,
                  frame: _0x180635,
                  spec: _0x4177fd,
                } = _0x232704,
                _0x3f9246 = {
                  id: crypto["randomUUID"](),
                  ownerEntityId: _0x5133c2["id"],
                  kind: "tapAnnotation",
                  end: _0x47a8ce ? "B" : "A",
                  holeKey: _0x2e0a84["key"],
                  localXY: _0x2e0a84["localPoint"]["slice"](0x0, 0x2),
                  thread: _0x4177fd["thread"] === "M6" ? "M6x1.0" : "M8x1.25",
                  effectiveDepthMm: 0x3c,
                  provenance: "user-specification",
                  geometryEffect: "none",
                  sourceHash: _0x447ca9,
                },
                _0x21a9e9 = {
                  id: crypto["randomUUID"](),
                  ownerEntityId: _0x38d2f8["id"],
                  kind: "counterbore",
                  recipeId: "user-" + _0x4177fd["key"],
                  localOrigin: _0x180635["localOrigin"],
                  localAxis: _0x180635["localAxis"],
                  parameters: {
                    diameter: _0x4177fd["clearanceDiameterMm"],
                    depth: _0x180635["throughDepthMm"],
                    secondDiameter: _0x4177fd["counterboreDiameterMm"],
                    secondDepth: _0x1e4140,
                  },
                  provenance: "user-specification",
                  geometryEffect: "cut",
                  sourceHash: _0x447ca9,
                };
              return {
                id: crypto["randomUUID"](),
                purpose: "machining-plan",
                kind: "opposed-stud",
                assemblyNodeId: _0x56df97,
                srcEntityId: _0x5133c2["id"],
                dstEntityId: _0x38d2f8["id"],
                srcAnchor: {
                  end: _0x47a8ce,
                  holeKey: _0x2e0a84["key"],
                  localPoint: _0x2e0a84["localPoint"],
                  localAxis: _0x2e0a84["localAxis"],
                },
                dstAnchor: {
                  slotKey: _0x533a5b["key"],
                  faceKey: String(_0x533a5b["faceIndex"]),
                  localPoint: _0x533a5b["localPoint"],
                  localNormal: _0x533a5b["localAxis"],
                },
                connectorEntityIds: [],
                hardware: [],
                specifiedHardware: _0x27d861
                  ? [
                      {
                        role: "screw",
                        standard: "无头全牙紧定螺丝",
                        thread: _0x4177fd["thread"],
                        lengthMm: _0x5cfb47(_0x4177fd["key"]),
                        quantity: 0x1,
                        provenance: "user-specification",
                      },
                    ]
                  : [],
                specification: {
                  series: _0x4177fd["key"],
                  provenance: "user-specification",
                  farSlotKey: _0x180635["farSlot"]["key"],
                  throughDepthMm: _0x180635["throughDepthMm"],
                  ...(_0x27d861 ? { counterboreDepthMm: _0x1e4140 } : {}),
                },
                machining: _0x27d861 ? [_0x3f9246, _0x21a9e9] : [_0x3f9246],
              };
            },
            _0x2c2651 = _0x256c5c(_0x29d0e1, !0x0),
            _0xc66528 = _0x256c5c(_0x30dd62, !0x1),
            _0x3f9ac9 = {
              id: _0x56df97,
              kind: "opposed-stud",
              profileIds: [
                _0x29d0e1["source"]["id"],
                _0x30dd62["source"]["id"],
                _0x29d0e1["target"]["id"],
              ],
              memberConnectionIds: [_0x2c2651["id"], _0xc66528["id"]],
              primaryConnectionId: _0x2c2651["id"],
              status: "needs-review",
              steps: [
                {
                  order: 0x1,
                  action: "install-opposed-stud",
                  description: "单侧沉孔插入用户指定全牙螺杆；拧入及最终装配顺序待实物确认",
                  entityIds: [
                    _0x29d0e1["source"]["id"],
                    _0x30dd62["source"]["id"],
                    _0x29d0e1["target"]["id"],
                  ],
                  requires: [],
                  status: "pending",
                },
              ],
            },
            _0x4572b2 = {
              ..._0x5b9f63,
              connections: [
                ...(_0x5b9f63["connections"] || [])["filter"](
                  (_0x455253) =>
                    ![_0x29d0e1["existingRecord"]?.["id"], _0x30dd62["existingRecord"]?.["id"]][
                      "includes"
                    ](_0x455253["id"]),
                ),
                _0x2c2651,
                _0xc66528,
              ],
              assemblyNodes: [
                ...(_0x5b9f63["assemblyNodes"] || [])["filter"](
                  (_0x2b75b6) =>
                    ![
                      _0x29d0e1["existingRecord"]?.["assemblyNodeId"],
                      _0x30dd62["existingRecord"]?.["assemblyNodeId"],
                    ]["includes"](_0x2b75b6["id"]),
                ),
                _0x3f9ac9,
              ],
            },
            _0x2e89af = _0x1e54bb(_0x4572b2, _0x3f9ac9, _0x152e61);
          if (_0x2e89af["state"] === "invalid") {
            _0x34dcf7["push"](
              re(_0x29d0e1["frame"]["localAxis"]) + "\x20面既有实体干涉：" + _0x2e89af["reason"],
            );
            continue;
          }
          _0x2e89af["state"] === "needs-review" &&
            (_0x3f9ac9["steps"][0x0]["description"] += "（提示：" + _0x2e89af["reason"] + "）");
          let _0x29a1e3 = _0xf6dd8b(_0x4572b2, _0x2c2651, _0x152e61);
          if (_0x29a1e3["state"] === "valid") {
            (_0x1f557d["push"](_0x2c2651, _0xc66528), _0x2f7545["push"](_0x3f9ac9));
            for (let _0x19ea52 of [_0x29d0e1, _0x30dd62])
              _0x19ea52["existingRecord"] && _0x55e922["add"](_0x19ea52["existingRecord"]["id"]);
            (_0x4c6a0b(
              _0x176cb3["filter"](
                (_0xae3dac) => _0xae3dac !== _0x29d0e1 && _0xae3dac !== _0x30dd62,
              ),
              !0x0,
            ),
              (_0x544a38 = !0x0));
            break;
          }
          _0x34dcf7["push"](
            re(_0x29d0e1["frame"]["localAxis"]) + "\x20面节点未通过校验：" + _0x29a1e3["reason"],
          );
        }
        _0x544a38 ||
          _0x557790["push"]({
            dstId: _0x532a2b["target"]["id"],
            reason: "对向共轴两侧均不可作为单侧沉孔入口：" + _0x34dcf7["join"]("；"),
          });
        continue;
      }
      if (
        _0x20f06f["length"] === 0x1 &&
        _0x20f06f[0x0]["some"]((_0x23e67a) => _0x23e67a["contextOnly"])
      ) {
        _0x557790["push"]({
          dstId: _0x176cb3[0x0]["target"]["id"],
          reason: "对向共轴需同时选择两梁和立柱完整三件，不生成第二侧沉孔",
        });
        continue;
      }
      _0x4c6a0b(_0x176cb3);
    }
    let _0x10d7a2 = [],
      _0xd56cd = new Set();
    for (let _0x232efd of _0x49ccc6) {
      let _0x3732d3 = _0x5b9f63["entities"]["find"]((_0x29f448) => _0x29f448["id"] === _0x232efd),
        _0x4e6788 = _0x1f557d["filter"](
          (_0x5543b0) =>
            _0x5543b0["dstEntityId"] === _0x232efd &&
            _0x5543b0["machining"]["some"]((_0x31d39c) => _0x31d39c["kind"] === "counterbore"),
        ),
        _0x2f0ee6 = (_0x5b9f63["connections"] || [])["filter"](
          (_0x158144) =>
            _0x158144["dstEntityId"] === _0x232efd &&
            !_0x55e922["has"](_0x158144["id"]) &&
            _0x158144["machining"]?.["some"]((_0x4e6907) => _0x4e6907["kind"] === "counterbore"),
        ),
        _0x54a133 = (_0x3732d3["manualMachining"] || [])
          ["filter"]((_0x30e16f) => _0x30e16f["kind"] === "counterbore")
          ["map"]((_0x3d1fb1) => _0x3d1fb1["face"]),
        _0x39c142 = [
          ...new Set(
            [..._0x4e6788, ..._0x2f0ee6]
              ["map"]((_0x27926f) =>
                re(
                  _0x27926f["machining"]["find"](
                    (_0x4110c9) => _0x4110c9["kind"] === "counterbore",
                  )["localAxis"],
                ),
              )
              ["concat"](_0x54a133),
          ),
        ];
      if (_0x39c142["length"] < 0x2) continue;
      let _0x12d41f =
        (_0x3732d3["partNumber"] || _0x3732d3["name"] || _0x3732d3["id"]) +
        "\x20的沉头孔需从\x20" +
        _0x39c142["join"]("、") +
        "\x20面分别钻入：当前真实连接轴线及已有加工限定了这些入口，不能擅自移动孔位。";
      (_0x10d7a2["push"]({ dstId: _0x232efd, faces: _0x39c142, reason: _0x12d41f }),
        _0x3293ea ||
          (_0xd56cd["add"](_0x232efd),
          _0x557790["push"]({
            dstId: _0x232efd,
            reason: _0x12d41f + "请明确接受多面加工或改接法后再生成。",
          })));
    }
    let _0x36fcb5 = _0x1f557d["filter"]((_0x4a2b6c) => !_0xd56cd["has"](_0x4a2b6c["dstEntityId"])),
      _0x2f5b10 = _0x2f7545["filter"]((_0x575b3c) =>
        _0x36fcb5["some"]((_0x36ba7a) => _0x36ba7a["assemblyNodeId"] === _0x575b3c["id"]),
      ),
      _0x1774e3 = [..._0x55e922]["filter"](
        (_0x32c087) =>
          !_0xd56cd["has"](
            _0x5b9f63["connections"]["find"]((_0x1994f2) => _0x1994f2["id"] === _0x32c087)?.[
              "dstEntityId"
            ],
          ),
      );
    if (_0x2f5b10["length"]) {
      let _0x12d754 = {
          ..._0x5b9f63,
          connections: [
            ...(_0x5b9f63["connections"] || [])["filter"](
              (_0x19b424) => !_0x1774e3["includes"](_0x19b424["id"]),
            ),
            ..._0x36fcb5,
          ],
          assemblyNodes: [
            ...(_0x5b9f63["assemblyNodes"] || [])["filter"](
              (_0x1b7333) =>
                !_0x1b7333["memberConnectionIds"]["some"]((_0x11b4f9) =>
                  _0x1774e3["includes"](_0x11b4f9),
                ),
            ),
            ..._0x2f5b10,
          ],
        },
        _0x3fa5a2 = await _0x12f093(_0x12d754, _0x152e61, this["app"]["catalog"] || { items: [] }),
        _0xb497a0 = new Set(),
        _0x2a868e = new Set();
      for (let _0x3004cb of _0x2f5b10) {
        let _0x350a9a = _0x1e54bb(_0x12d754, _0x3004cb, _0x152e61, _0x3fa5a2);
        if (_0x350a9a["state"] === "invalid") {
          _0x2a868e["add"](_0x3004cb["id"]);
          for (let _0x248a02 of _0x3004cb["memberConnectionIds"] || []) _0xb497a0["add"](_0x248a02);
          let _0x53dd1c = _0x36fcb5["find"](
              (_0x7ce093) => _0x7ce093["id"] === _0x3004cb["primaryConnectionId"],
            ),
            _0x23525e = _0x5b9f63["entities"]["find"](
              (_0x5b920b) => _0x5b920b["id"] === _0x53dd1c?.["dstEntityId"],
            );
          _0x557790["push"]({
            dstId: _0x23525e?.["id"],
            reason:
              (_0x23525e?.["partNumber"] || _0x23525e?.["name"] || "对向节点") +
              "：" +
              _0x350a9a["reason"] +
              "，已跳过该处对向螺杆（建议改用角码或内置槽角）",
          });
        }
      }
      _0x2a868e["size"] &&
        ((_0x36fcb5 = _0x36fcb5["filter"]((_0x1f5468) => !_0xb497a0["has"](_0x1f5468["id"]))),
        (_0x2f5b10 = _0x2f5b10["filter"]((_0x89747e) => !_0x2a868e["has"](_0x89747e["id"]))));
    }
    return {
      purpose: "machining-plan",
      records: _0x36fcb5,
      nodes: _0x2f5b10,
      replaceIds: _0x1774e3,
      summary: this["machiningSummary"](_0x5b9f63, _0x36fcb5),
      skipped: _0x557790,
      faceWarnings: _0x10d7a2,
      allowMultiFace: _0x3293ea,
      existing: _0x4f86db["filter"]((_0x265231) => !_0x1774e3["includes"](_0x265231["recordId"])),
      _state: _0x5b9f63,
    };
  }
  ["machiningSummary"](_0x252621, _0x268fe8) {
    let _0x12951e = new Map();
    for (let _0x9fd6d of _0x268fe8) {
      for (let _0x5ef220 of _0x9fd6d["machining"]) {
        let _0x4d9949 = _0x252621["entities"]["find"](
            (_0x30969f) => _0x30969f["id"] === _0x5ef220["ownerEntityId"],
          ),
          _0x16ff22 = _0x4d9949["id"];
        _0x12951e["has"](_0x16ff22) ||
          _0x12951e["set"](_0x16ff22, {
            ownerEntityId: _0x16ff22,
            partNumber: _0x4d9949["partNumber"] || _0x4d9949["name"] || _0x16ff22,
            holeCount: 0x0,
            tapCount: 0x0,
            operations: [],
            specifiedHardware: [],
          });
        let _0x2aa549 = _0x12951e["get"](_0x16ff22);
        (_0x2aa549["operations"]["push"](_0x5ef220),
          _0x5ef220["kind"] === "tapAnnotation"
            ? _0x2aa549["tapCount"]++
            : _0x2aa549["holeCount"]++);
      }
      for (let _0x2ac09e of _0x9fd6d["specifiedHardware"])
        _0x12951e["get"](_0x9fd6d["dstEntityId"])["specifiedHardware"]["push"](_0x2ac09e);
    }
    return [..._0x12951e["values"]()]["sort"]((_0x226e66, _0x2b9a41) =>
      _0x226e66["partNumber"]["localeCompare"](_0x2b9a41["partNumber"]),
    );
  }
  async ["applyMachining"](_0x5a8386, { canCommit: _0x389e52 = () => !0x0 } = {}) {
    if (
      _0x5a8386?.["purpose"] !== "machining-plan" ||
      _0x5a8386["_state"] !== this["app"]["doc"]["state"]
    )
      throw Error("模型已变化，请重新生成连接加工预览");
    if (
      !_0x5a8386["allowMultiFace"] &&
      _0x5a8386["faceWarnings"]?.["some"]((_0x51ac0f) =>
        _0x5a8386["records"]?.["some"](
          (_0x18173c) => _0x18173c["dstEntityId"] === _0x51ac0f["dstId"],
        ),
      )
    )
      throw Error("多面沉孔尚未明确接受，请重新规划");
    let _0xe00335 = this["app"]["doc"]["state"],
      _0x54bd0e = _0x5a8386["existing"] || [],
      _0x27d917 = new Set(_0x5a8386["replaceIds"] || []),
      _0x32afa3 = [],
      _0x375b2c = [...(_0x5a8386["records"] || [])],
      _0x23afe1 = [...(_0x5a8386["nodes"] || [])],
      _0x364e7a = () => ({
        ..._0xe00335,
        connections: [
          ..._0xe00335["connections"]["filter"]((_0x2b4d80) => !_0x27d917["has"](_0x2b4d80["id"])),
          ..._0x375b2c,
        ],
        assemblyNodes: [
          ...(_0xe00335["assemblyNodes"] || [])["filter"](
            (_0xc867c4) =>
              !_0xc867c4["memberConnectionIds"]["some"]((_0x234f85) => _0x27d917["has"](_0x234f85)),
          ),
          ..._0x23afe1,
        ],
      }),
      _0x923d81 = _0x364e7a();
    for (let _0x3e6ad6 of _0x375b2c) {
      let _0x24ea3a = _0xf6dd8b(_0x923d81, _0x3e6ad6, this["app"]["connectionRecipes"]);
      if (_0x24ea3a["state"] !== "valid") throw Error("加工预检失败：" + _0x24ea3a["reason"]);
    }
    let _0xa3503f = _0x923d81["assemblyNodes"]["filter"](
      (_0x369b13) =>
        _0x369b13["kind"] === "opposed-stud" &&
        _0x375b2c["some"]((_0x58112b) => {
          let _0x4a46ae = _0x923d81["connections"]["find"](
              (_0x28ea7) => _0x28ea7["id"] === _0x369b13["primaryConnectionId"],
            ),
            _0x170375 = _0x4a46ae?.["machining"]?.["find"](
              (_0x41d0b6) => _0x41d0b6["kind"] === "counterbore",
            )?.["localOrigin"]?.[0x2],
            _0x4509b3 = _0x58112b["machining"]?.["find"](
              (_0x3736ae) => _0x3736ae["geometryEffect"] === "cut",
            )?.["localOrigin"]?.[0x2];
          return (
            _0x4a46ae?.["dstEntityId"] === _0x58112b["dstEntityId"] &&
            Number["isFinite"](_0x170375) &&
            Number["isFinite"](_0x4509b3) &&
            Math["abs"](_0x170375 - _0x4509b3) < q
          );
        }),
    );
    if (_0xa3503f["length"]) {
      let _0x3fdd85 = new Set(),
        _0x34732b = new Set();
      for (let _0x34a667 of _0xa3503f) {
        let _0x4544ab = _0x1e54bb(_0x923d81, _0x34a667, this["app"]["connectionRecipes"]);
        if (_0x4544ab["state"] === "invalid") {
          _0x3fdd85["add"](_0x34a667["id"]);
          for (let _0x1e1574 of _0x34a667["memberConnectionIds"] || []) _0x34732b["add"](_0x1e1574);
          let _0x43b24d = _0x375b2c["find"](
              (_0x4de769) => _0x4de769["id"] === _0x34a667["primaryConnectionId"],
            ),
            _0x46f167 = _0xe00335["entities"]["find"](
              (_0x3c450d) => _0x3c450d["id"] === _0x43b24d?.["dstEntityId"],
            );
          _0x32afa3["push"]({
            dstId: _0x46f167?.["id"],
            reason:
              (_0x46f167?.["partNumber"] || _0x46f167?.["name"] || "对向节点") +
              "：全牙螺杆干涉已跳过（" +
              _0x4544ab["reason"] +
              "）",
          });
        }
      }
      _0x3fdd85["size"] &&
        ((_0x375b2c = _0x375b2c["filter"]((_0x11b0c1) => !_0x34732b["has"](_0x11b0c1["id"]))),
        (_0x23afe1 = _0x23afe1["filter"]((_0xd2044d) => !_0x3fdd85["has"](_0xd2044d["id"]))),
        (_0x923d81 = _0x364e7a()));
      let _0x5ca4a6 = _0xa3503f["filter"]((_0x112176) => !_0x3fdd85["has"](_0x112176["id"]));
      if (_0x5ca4a6["length"]) {
        if (!this["app"]["machining"]) throw Error("对向螺杆加工实体服务不可用");
        await this["app"]["machining"]["prepareState"](_0x923d81);
        let _0x6d6efb = new Set(
          _0x5ca4a6["flatMap"]((_0x49105e) => _0x49105e["memberConnectionIds"] || []),
        );
        for (let _0x274f0f of _0x375b2c["filter"]((_0x4c2eae) =>
          _0x6d6efb["has"](_0x4c2eae["id"]),
        )) {
          let _0x4f0d82 = this["app"]["machining"]["previewIssueFor"]?.(_0x274f0f, _0x923d81);
          if (_0x4f0d82 || !this["app"]["machining"]["readyFor"](_0x274f0f, _0x923d81))
            throw Error("加工实体未生成：" + (_0x4f0d82 || _0x274f0f["id"]));
        }
        let _0x57f9ca = await _0x12f093(
            _0x923d81,
            this["app"]["connectionRecipes"],
            this["app"]["catalog"] || { items: [] },
          ),
          _0x4089dc = new Set(),
          _0xa8c506 = new Set();
        for (let _0x59f9cf of _0x5ca4a6) {
          if (
            !_0x57f9ca["instances"]["some"](
              (_0x57530f) => _0x57530f["id"] === "planned:" + _0x59f9cf["id"] + ":stud",
            )
          )
            throw Error(
              "全牙螺杆实体未生成：" +
                (_0x57f9ca["issues"]["find"]((_0x4a0f50) =>
                  _0x59f9cf["memberConnectionIds"]["includes"](_0x4a0f50["recordId"]),
                )?.["reason"] || _0x59f9cf["id"]),
            );
          let _0x3ffd32 = _0x1e54bb(
            _0x923d81,
            _0x59f9cf,
            this["app"]["connectionRecipes"],
            _0x57f9ca,
          );
          if (_0x3ffd32["state"] === "invalid") {
            _0x4089dc["add"](_0x59f9cf["id"]);
            for (let _0x967362 of _0x59f9cf["memberConnectionIds"] || [])
              _0xa8c506["add"](_0x967362);
            let _0x448b11 = _0x375b2c["find"](
                (_0x32dcfa) => _0x32dcfa["id"] === _0x59f9cf["primaryConnectionId"],
              ),
              _0x4f6f09 = _0xe00335["entities"]["find"](
                (_0x35bc68) => _0x35bc68["id"] === _0x448b11?.["dstEntityId"],
              );
            _0x32afa3["push"]({
              dstId: _0x4f6f09?.["id"],
              reason:
                (_0x4f6f09?.["partNumber"] || _0x4f6f09?.["name"] || "对向节点") +
                "：全牙螺杆与邻梁螺钉干涉已跳过（" +
                _0x3ffd32["reason"] +
                "）",
            });
          }
        }
        _0x4089dc["size"] &&
          ((_0x375b2c = _0x375b2c["filter"]((_0x61c908) => !_0xa8c506["has"](_0x61c908["id"]))),
          (_0x23afe1 = _0x23afe1["filter"]((_0x4f4561) => !_0x4089dc["has"](_0x4f4561["id"]))));
      }
    }
    if (!_0x389e52()) throw Error("连接加工会话已关闭，未提交");
    if (this["app"]["doc"]["state"] !== _0xe00335)
      throw Error("模型已变化，请重新生成连接加工预览");
    let _0x4e393b = 0x0;
    _0x375b2c["length"] &&
      this["app"]["doc"]["transact"]("一键生成连接加工图", (_0x4494c9) => {
        ((_0x4494c9["connections"] = _0x4494c9["connections"]["filter"](
          (_0x1be388) => !_0x27d917["has"](_0x1be388["id"]),
        )),
          (_0x4494c9["assemblyNodes"] = _0x4494c9["assemblyNodes"]["filter"](
            (_0x2af3ad) =>
              !_0x2af3ad["memberConnectionIds"]["some"]((_0x3726d2) => _0x27d917["has"](_0x3726d2)),
          )),
          _0x4494c9["connections"]["push"](..._0x375b2c),
          _0x4494c9["assemblyNodes"]["push"](..._0x23afe1),
          (_0x4e393b = _0x3e80f7(_0x4494c9)));
      });
    let _0x59401c = [
        ..._0x375b2c["map"]((_0x1d73a7) => _0x1d73a7["id"]),
        ..._0x54bd0e["map"]((_0x17f656) => _0x17f656["recordId"])["filter"](Boolean),
      ],
      _0x32d13b = {
        recordIds: _0x59401c,
        created: _0x375b2c["length"],
        existing: _0x54bd0e["length"],
        notchedSlotBoards: _0x4e393b,
        summary: this["machiningSummary"](
          this["app"]["doc"]["state"],
          _0x59401c["map"]((_0x506f2f) =>
            this["app"]["doc"]["state"]["connections"]["find"](
              (_0x50c921) => _0x50c921["id"] === _0x506f2f,
            ),
          )["filter"](Boolean),
        ),
        skipped: [...(_0x5a8386["skipped"] || []), ..._0x32afa3],
        modelPreviewIssues: [],
      };
    if (_0x375b2c["length"] && this["app"]["machining"])
      try {
        await this["app"]["machining"]["prepareState"](this["app"]["doc"]["state"]);
        for (let _0x4ac1e5 of _0x375b2c) {
          let _0x4692c5 = this["app"]["machining"]["previewIssueFor"]?.(
            _0x4ac1e5,
            this["app"]["doc"]["state"],
          );
          _0x4692c5 &&
            _0x32d13b["modelPreviewIssues"]["push"]({
              recordId: _0x4ac1e5["id"],
              reason: _0x4692c5,
            });
        }
        this["app"]["viewport"]?.["sync"]();
      } catch (_0x4a180b) {
        _0x32d13b["modelPreviewIssues"]["push"]({
          reason: String(_0x4a180b["message"] || _0x4a180b),
        });
      }
    return _0x32d13b;
  }
  ["hardwareOptions"](_0x282b43, _0x1e3d6f) {
    if (_0x282b43 === "internal-anchor")
      return { series: [], screws: [], inserts: [], methods: [] };
    if (_0x282b43 === "mixed") {
      let _0x342152 = new Set(
        this["app"]["doc"]["state"]["entities"]
          ["filter"]((_0x341301) => _0x1e3d6f["includes"](_0x341301["id"]))
          ["map"](
            (_0x2f76ac) =>
              this["app"]["connectionRecipes"]["profiles"][
                this["app"]["doc"]["state"]["definitions"][_0x2f76ac["componentId"]]?.["abstractId"]
              ]?.["profileGroup"],
          ),
      );
      return {
        series: Object["entries"](_0x2324b5)
          ["filter"](([_0x495452]) => _0x342152["has"](_0x495452))
          ["map"](([, _0xd4fcf9]) => {
            let _0x17e6cf = _0x172a0c[_0xd4fcf9["key"]],
              _0x23f452 = Object["entries"](this["app"]["connectionRecipes"]["fasteners"] || {})
                ["filter"](([, _0x443180]) => _0x443180["size_code"] === _0xd4fcf9["thread"])
                ["map"](([_0xf87fd2, _0x19fdf5]) => {
                  let _0x525074 = this["app"]["catalog"]["items"]["find"](
                      (_0x168763) =>
                        _0x168763["sku"] === _0xf87fd2 &&
                        _0x168763["mesh"] &&
                        ["FSNR_SCREW", "FSNR_HEX_SCREW", "FASTENER_SCREW"]["includes"](
                          _0x168763["category"],
                        ),
                    ),
                    _0x5bd248 = _0x525074?.["bounds"]
                      ? Math["max"](..._0x525074["bounds"]["size"]["slice"](0x0, 0x2))
                      : 0x1 / 0x0;
                  return _0x525074 && _0x5bd248 <= _0xd4fcf9["counterboreDiameterMm"] + q
                    ? {
                        sku: _0xf87fd2,
                        label:
                          _0x19fdf5["standard"] +
                          "\x20" +
                          _0x19fdf5["size_code"] +
                          "×" +
                          _0x19fdf5["length"] +
                          "\x20·\x20" +
                          _0xf87fd2,
                        length: _0x19fdf5["length"],
                        headDiameter: _0x5bd248,
                      }
                    : null;
                })
                ["filter"](Boolean)
                ["sort"](
                  (_0xa3e9a6, _0x17aecc) =>
                    _0xa3e9a6["length"] - _0x17aecc["length"] ||
                    _0xa3e9a6["sku"]["localeCompare"](_0x17aecc["sku"]),
                ),
              _0x1ac4ba =
                _0xd4fcf9["key"] === "4040" &&
                _0x23f452["some"]((_0xfce37a) => _0xfce37a["sku"] === "0.63.D06912.08040")
                  ? "0.63.D06912.08040"
                  : null;
            return {
              key: _0xd4fcf9["key"],
              label: _0xd4fcf9["key"] + "\x20系",
              accessDiameterMm: _0x17e6cf["accessDiameterMm"],
              accessDiameterSource: _0x17e6cf["accessDiameterSource"],
              springSku: _0x17e6cf["springSku"],
              springDimensions: _0x17e6cf["springDimensions"],
              screwSku: _0x17e6cf["screwSku"],
              screwLabel: _0x17e6cf["screwLabel"],
              screws: _0x23f452,
              defaultSku: _0x1ac4ba,
              recommendedSku: _0x1ac4ba,
            };
          }),
        methods: [],
      };
    }
    let _0x537640 = this["app"]["connectionRecipes"],
      _0x19c28e = new Set(_0x1e3d6f),
      _0x421c17 = new Set(
        this["app"]["doc"]["state"]["entities"]
          ["filter"]((_0x59a487) => _0x19c28e["has"](_0x59a487["id"]))
          ["map"](
            (_0x21a82e) =>
              _0x537640["profiles"][
                this["app"]["doc"]["state"]["definitions"][_0x21a82e["componentId"]]?.["abstractId"]
              ]?.["profileGroup"],
          ),
      );
    return {
      series: Object["entries"](_0x2324b5)
        ["filter"](([_0x1b79a2]) => _0x421c17["has"](_0x1b79a2))
        ["map"](([_0x36ef3f, _0x40296a]) => {
          let _0x2192dc = Object["entries"](_0x537640["fasteners"] || {})
            ["filter"](([, _0x10afb5]) => _0x10afb5["size_code"] === _0x40296a["thread"])
            ["map"](([_0x426c9b, _0x4b8159]) => {
              let _0x1e3ca1 = this["app"]["catalog"]["items"]["find"](
                  (_0x451068) =>
                    _0x451068["sku"] === _0x426c9b &&
                    _0x451068["mesh"] &&
                    ["FSNR_SCREW", "FSNR_HEX_SCREW", "FASTENER_SCREW"]["includes"](
                      _0x451068["category"],
                    ),
                ),
                _0x1624c2 = _0x1e3ca1?.["bounds"]
                  ? Math["max"](_0x1e3ca1["bounds"]["size"][0x0], _0x1e3ca1["bounds"]["size"][0x1])
                  : 0x1 / 0x0;
              return _0x1e3ca1 && _0x1624c2 <= _0x40296a["counterboreDiameterMm"] + q
                ? {
                    sku: _0x426c9b,
                    label:
                      _0x4b8159["standard"] +
                      "\x20" +
                      _0x4b8159["size_code"] +
                      "×" +
                      _0x4b8159["length"] +
                      "\x20·\x20" +
                      _0x426c9b,
                    diameter: _0x4b8159["diameter"],
                    length: _0x4b8159["length"],
                    standard: _0x4b8159["standard"],
                    headDiameter: _0x1624c2,
                  }
                : null;
            })
            ["filter"](Boolean)
            ["sort"](
              (_0x1e42fb, _0x513c77) =>
                _0x1e42fb["length"] - _0x513c77["length"] ||
                _0x1e42fb["sku"]["localeCompare"](_0x513c77["sku"]),
            );
          for (let _0x4863c6 of _0x2192dc) {
            let _0x86a176 = this["planInstall"](
              this["app"]["doc"]["state"],
              _0x1e3d6f,
              "counterbore-tap",
              {
                method: "direct",
                series: { [_0x40296a["key"]]: { screwSku: _0x4863c6["sku"], tapDepthMm: 0x3c } },
              },
            );
            _0x4863c6["installableCount"] = _0x86a176["installable"]["filter"](
              (_0x3b582d) => _0x3b582d["series"] === _0x40296a["key"],
            )["length"];
          }
          let _0x177008 = _0x2192dc["filter"]((_0x1fb5ef) => _0x1fb5ef["installableCount"] > 0x0)[
            "sort"
          ](
            (_0x4542ba, _0x10b676) =>
              _0x10b676["installableCount"] - _0x4542ba["installableCount"] ||
              _0x4542ba["length"] - _0x10b676["length"] ||
              _0x4542ba["sku"]["localeCompare"](_0x10b676["sku"]),
          )[0x0];
          return {
            ..._0x40296a,
            label: _0x40296a["key"] + "\x20系\x20·\x20用户指定\x20" + _0x40296a["thread"],
            provenance: "user-specification",
            screws: _0x2192dc,
            recommendedSku: _0x177008?.["sku"] || null,
          };
        }),
      inserts: [],
      methods: [{ value: "direct", label: "直接端面攻丝" }],
    };
  }
  ["planInstall"](_0x3d5793, _0x668244, _0x5df80e, _0x1d2e36 = {}) {
    if (_0x5df80e === "slot-angle" || _0x5df80e === "flat-plate")
      return _0x25c906(this["app"], _0x3d5793, _0x668244, _0x5df80e, _0x1d2e36["shape"] || "L");
    if (_0x5df80e === "slider-connector") return _0x30bcae(this["app"], _0x3d5793, _0x668244);
    if (_0x5df80e === "corner-bracket")
      return _0x530c5d(this["app"], _0x3d5793, _0x668244, _0x1d2e36);
    if (_0x5df80e === "angle-bracket") return wt(this["app"], _0x3d5793, _0x668244, _0x1d2e36);
    if (_0x5df80e === "mixed") return this["planMixed"](_0x3d5793, _0x668244, _0x1d2e36);
    let _0x226c2c = this["app"]["connectionRecipes"],
      _0x1ec999 = new Set(_0x668244),
      _0x2c51ce = _0x3d5793["entities"]["filter"](
        (_0x16f95f) =>
          _0x1ec999["has"](_0x16f95f["id"]) &&
          !_0x16f95f["hidden"] &&
          !_0x16f95f["locked"] &&
          _0x3d5793["definitions"][_0x16f95f["componentId"]]?.["kind"] === "profile",
      ),
      _0x5af38d = new Set((_0x3d5793["connections"] || [])["map"](Te)),
      _0x4a950c = new Set((_0x3d5793["connections"] || [])["flatMap"](je)),
      _0x127c3f = [],
      _0x2f14e0 = [],
      _0x44f031 = [],
      _0x2fb0d1 = new Set();
    if (!["internal-anchor", "counterbore-tap"]["includes"](_0x5df80e)) throw Error("未知连接工艺");
    if (!_0x226c2c) throw Error("真实连接件目录尚未加载");
    for (let _0x18a911 of _0x3d5793["entities"]["filter"](
      (_0x1d2ff5) =>
        _0x1ec999["has"](_0x1d2ff5["id"]) &&
        _0x1d2ff5["locked"] &&
        _0x3d5793["definitions"][_0x1d2ff5["componentId"]]?.["kind"] === "profile",
    ))
      _0x2f14e0["push"]({ srcId: _0x18a911["id"], reason: "型材已锁定，未参加批量安装" });
    if (_0x2c51ce["length"] < 0x2)
      return {
        kind: _0x5df80e,
        options: _0x1d2e36,
        installable: _0x127c3f,
        skipped: [..._0x2f14e0, { reason: "请框选至少两根未锁定的可见型材" }],
        existing: _0x44f031,
        _state: _0x3d5793,
      };
    for (let _0x59314a of _0x2c51ce)
      for (let _0x2b075d of _0x2c51ce) {
        if (_0x59314a["id"] === _0x2b075d["id"]) continue;
        let _0x8ef761 = _0x3d5793["definitions"][_0x59314a["componentId"]],
          _0x529faa = _0x3d5793["definitions"][_0x2b075d["componentId"]],
          _0x457cfe = _0x226c2c["profiles"][_0x8ef761["abstractId"]],
          _0x201310 = _0x226c2c["profiles"][_0x529faa["abstractId"]];
        for (let _0x3b24f3 of [0x0, 0x1]) {
          let _0x38e7bc = _0x509281(_0x59314a, _0x8ef761, _0x2b075d, _0x529faa, _0x3b24f3, 0x5);
          if (_0x38e7bc?.["state"] !== "valid") {
            _0x38e7bc &&
              _0x2f14e0["push"]({
                srcId: _0x59314a["id"],
                dstId: _0x2b075d["id"],
                reason: _0x38e7bc["reason"],
              });
            continue;
          }
          if (!_0x457cfe || !_0x201310) {
            _0x2f14e0["push"]({
              srcId: _0x59314a["id"],
              dstId: _0x2b075d["id"],
              reason: "该实际接头的型材缺少真实目录孔槽",
            });
            continue;
          }
          if (
            !_0x457cfe["holes"]["some"](
              (_0x245c33) => _0x245c33["connectable"] && _0x245c33["profileAttachable"],
            ) ||
            !_0x201310["slots"]["some"](
              (_0x1e05fe) => _0x1e05fe["connectable"] && _0x1e05fe["profileAttachable"],
            )
          ) {
            _0x2f14e0["push"]({
              srcId: _0x59314a["id"],
              dstId: _0x2b075d["id"],
              reason: "原目录将此孔或槽标为不可连接",
            });
            continue;
          }
          let _0x53c4e6 = !0x1;
          for (let _0x491723 of _0x457cfe["holes"]["filter"](
            (_0x3d82f7) => _0x3d82f7["connectable"] && _0x3d82f7["profileAttachable"],
          ))
            for (let _0x3a41ce of _0x201310["slots"]["filter"](
              (_0xe34e42) => _0xe34e42["connectable"] && _0xe34e42["profileAttachable"],
            )) {
              let _0x4a3517 = _e(_0x59314a, _0x2b075d, _0x3b24f3, _0x491723, _0x3a41ce);
              if (!_0x4a3517) continue;
              _0x53c4e6 = !0x0;
              let _0x5fa783 =
                  _0x5df80e === "internal-anchor"
                    ? {
                        candidates: this["anchorCandidates"](
                          _0x457cfe,
                          _0x201310,
                          _0x59314a,
                          _0x2b075d,
                          _0x3b24f3,
                          _0x491723,
                          _0x3a41ce,
                          _0x226c2c,
                        ),
                      }
                    : this["tapCandidates"](
                        _0x457cfe,
                        _0x201310,
                        _0x8ef761,
                        _0x529faa,
                        _0x59314a,
                        _0x2b075d,
                        _0x3b24f3,
                        _0x491723,
                        _0x3a41ce,
                        _0x226c2c,
                        _0x1d2e36,
                        _0x4a3517,
                      ),
                _0x3742d1 = _0x5fa783["candidates"];
              if (!_0x3742d1["length"]) {
                _0x2f14e0["push"]({
                  srcId: _0x59314a["id"],
                  dstId: _0x2b075d["id"],
                  reason: _0x5fa783["reason"] || "端孔与目标槽无匹配内置锚栓\x20/\x20加工配方",
                });
                continue;
              }
              let _0x13224e = _0x3742d1[0x0],
                _0x2caade = [
                  _0x59314a["id"],
                  _0x3b24f3,
                  _0x491723["key"],
                  _0x2b075d["id"],
                  _0x3a41ce["key"],
                ]["join"]("|");
              if (_0x5af38d["has"](_0x2caade)) {
                _0x44f031["push"]({
                  key: _0x2caade,
                  srcId: _0x59314a["id"],
                  dstId: _0x2b075d["id"],
                  reason: "该孔槽已安装",
                });
                continue;
              }
              let _0x4a6327 = [_0x59314a["id"], _0x3b24f3, _0x491723["key"]]["join"]("|");
              if (_0x4a950c["has"](_0x4a6327)) {
                _0x2f14e0["push"]({
                  srcId: _0x59314a["id"],
                  dstId: _0x2b075d["id"],
                  reason: "该源端孔已有安装件，请先移除旧连接",
                });
                continue;
              }
              _0x2fb0d1["has"](_0x2caade) ||
                (_0x2fb0d1["add"](_0x2caade),
                _0x4a950c["add"](_0x4a6327),
                _0x127c3f["push"]({
                  ..._0x13224e,
                  key: _0x2caade,
                  kind: _0x5df80e,
                  srcId: _0x59314a["id"],
                  dstId: _0x2b075d["id"],
                  end: _0x3b24f3,
                  holeKey: _0x491723["key"],
                  slotKey: _0x3a41ce["key"],
                  description:
                    (_0x59314a["partNumber"] || _0x59314a["name"] || _0x59314a["id"]) +
                    "\x20→\x20" +
                    (_0x2b075d["partNumber"] || _0x2b075d["name"] || _0x2b075d["id"]) +
                    "\x20·\x20" +
                    _0x13224e["sku"],
                }));
            }
          _0x53c4e6 ||
            _0x2f14e0["push"]({
              srcId: _0x59314a["id"],
              dstId: _0x2b075d["id"],
              reason: "实际接触面成立，但目录端孔与可连接槽线未对准",
            });
        }
      }
    return (
      _0x5df80e === "counterbore-tap" &&
        this["filterInterference"](_0x3d5793, _0x127c3f, _0x2f14e0),
      {
        kind: _0x5df80e,
        options: _0x1d2e36,
        installable: _0x127c3f,
        skipped: _0x2f14e0,
        existing: _0x44f031,
        _state: _0x3d5793,
      }
    );
  }
  ["filterInterference"](_0x41afb2, _0x189a21, _0x4a8ede) {
    let _0x5703b9 = this["app"]["connectionRecipes"],
      _0x21332f = [],
      _0x450e19 = [],
      _0x4dfd6d = { ..._0x41afb2["definitions"] },
      _0x1b0ff9 = new Map(
        _0x41afb2["entities"]["map"]((_0x1371e2) => [_0x1371e2["id"], _0x1371e2]),
      );
    for (let _0x3d8c1b of [..._0x189a21]["sort"]((_0x4592e2, _0x5e6e36) =>
      _0x4592e2["key"]["localeCompare"](_0x5e6e36["key"]),
    )) {
      let _0xb2d797 = _0x1b0ff9["get"](_0x3d8c1b["srcId"]),
        _0xe23561 = _0x41afb2["definitions"][_0xb2d797["componentId"]],
        _0x103bcc = _0x5703b9["profiles"][_0xe23561["abstractId"]]?.["holes"]["find"](
          (_0x57ba51) => _0x57ba51["key"] === _0x3d8c1b["holeKey"],
        ),
        _0x52d0b8 = this["app"]["catalog"]["items"]["find"](
          (_0x34d617) => _0x34d617["id"] === _0x3d8c1b["catalogId"],
        );
      if (!_0x103bcc || !_0x52d0b8?.["bounds"]) continue;
      let _0x149968 = {
          id: "planned:" + _0x3d8c1b["key"],
          kind: "counterbore-tap",
          srcEntityId: _0xb2d797["id"],
          dstEntityId: _0x3d8c1b["dstId"],
          srcAnchor: { end: _0x3d8c1b["end"], localPoint: _0x103bcc["localPoint"] },
          placement: { localMatrix: _0x3d8c1b["localMatrix"] },
          connectorEntityIds: [],
          hardware: [],
          specification: {},
        },
        _0x42de13 = _0x4a13ab(_0xb2d797, _0x149968),
        _0x24e67a = new _0x2b8ca0["Vector3"](),
        _0x38c3b4 = new _0x2b8ca0["Quaternion"](),
        _0x51b0ec = new _0x2b8ca0["Vector3"]();
      _0x42de13["decompose"](_0x24e67a, _0x38c3b4, _0x51b0ec);
      let _0x5eaa0a = {
        id: "planned-part:" + _0x3d8c1b["key"],
        type: "component",
        componentId: _0x52d0b8["id"],
        position: _0x24e67a["toArray"](),
        quaternion: _0x38c3b4["toArray"](),
      };
      ((_0x149968["connectorEntityIds"] = [_0x5eaa0a["id"]]),
        (_0x149968["hardware"] = [
          { role: "screw", entityId: _0x5eaa0a["id"], sku: _0x52d0b8["sku"] },
        ]),
        _0x21332f["push"](_0x5eaa0a),
        _0x450e19["push"](_0x149968),
        (_0x4dfd6d[_0x52d0b8["id"]] = _0x52d0b8));
    }
    let _0x479723 = {
        ..._0x41afb2,
        entities: [..._0x41afb2["entities"], ..._0x21332f],
        definitions: _0x4dfd6d,
      },
      _0x27d134 = [...(_0x41afb2["connections"] || []), ..._0x450e19];
    for (let _0x11a194 = 0x0; _0x11a194 < _0x450e19["length"]; _0x11a194++) {
      let _0x4f4e79 = _0x272843(_0x479723, _0x27d134, _0x5703b9);
      if (_0x4f4e79["state"] !== "invalid") break;
      let _0x41c1a0 = _0x4f4e79["connectionIds"]["filter"]((_0x470f25) =>
        _0x470f25["startsWith"]("planned:"),
      );
      if (!_0x41c1a0["length"]) break;
      for (let _0x30f633 of _0x41c1a0) {
        let _0xc32232 = _0x30f633["slice"](0x8),
          _0x2ada48 = _0x189a21["findIndex"]((_0x3951dd) => _0x3951dd["key"] === _0xc32232);
        if (_0x2ada48 >= 0x0) {
          let [_0x4e4ff0] = _0x189a21["splice"](_0x2ada48, 0x1);
          _0x4a8ede["push"]({
            srcId: _0x4e4ff0["srcId"],
            dstId: _0x4e4ff0["dstId"],
            reason: _0x4f4e79["reason"] + "；请改用混合连接规划或调整接头",
          });
        }
        let _0x3deb5b = _0x27d134["findIndex"]((_0x465b2b) => _0x465b2b["id"] === _0x30f633);
        if (_0x3deb5b >= 0x0) {
          let [_0x5cc009] = _0x27d134["splice"](_0x3deb5b, 0x1),
            _0x2c7759 = _0x479723["entities"]["findIndex"](
              (_0x3d52c1) => _0x3d52c1["id"] === _0x5cc009["connectorEntityIds"][0x0],
            );
          _0x2c7759 >= 0x0 && _0x479723["entities"]["splice"](_0x2c7759, 0x1);
        }
      }
    }
  }
  async ["planMixed"](_0xc80ea, _0x52c41e, _0x35917a = {}) {
    let _0x3716d4 = this["app"]["connectionRecipes"],
      _0x8d9c2a = new Set(_0x52c41e),
      _0x5e927e = _0xc80ea["entities"]
        ["filter"](
          (_0x1b1335) =>
            _0x8d9c2a["has"](_0x1b1335["id"]) &&
            !_0x1b1335["hidden"] &&
            !_0x1b1335["locked"] &&
            _0xc80ea["definitions"][_0x1b1335["componentId"]]?.["kind"] === "profile",
        )
        ["sort"]((_0x35eb18, _0x354c03) => _0x35eb18["id"]["localeCompare"](_0x354c03["id"])),
      _0x4da80f = new Set((_0xc80ea["connections"] || [])["flatMap"](je)),
      _0x35c55d = [],
      _0x56faf5 = [],
      _0x5847d8 = [];
    if (_0x5e927e["length"] < 0x3)
      return {
        kind: "mixed",
        options: _0x35917a,
        nodes: [],
        installable: [],
        skipped: [{ reason: "混合连接需要同一局部节点的三根可见、未锁定型材" }],
        existing: _0x5847d8,
        _state: _0xc80ea,
      };
    for (let _0x3c879b of _0x5e927e)
      for (let _0x659e38 of _0x5e927e) {
        if (_0x3c879b["id"] === _0x659e38["id"]) continue;
        let _0x8d68b8 = _0xc80ea["definitions"][_0x3c879b["componentId"]],
          _0x2629c1 = _0xc80ea["definitions"][_0x659e38["componentId"]],
          _0x288c65 = _0x3716d4["profiles"][_0x8d68b8["abstractId"]],
          _0x1dafd4 = _0x3716d4["profiles"][_0x2629c1["abstractId"]];
        for (let _0x25ed1b of [0x0, 0x1])
          if (
            _0x509281(_0x3c879b, _0x8d68b8, _0x659e38, _0x2629c1, _0x25ed1b, 0x5)?.["state"] ===
            "valid"
          ) {
            if (!_0x288c65 || !_0x1dafd4) {
              _0x56faf5["push"]({
                srcId: _0x3c879b["id"],
                dstId: _0x659e38["id"],
                reason: "接触成立，但缺少源或目标型材的实际目录孔槽",
              });
              continue;
            }
            if (
              !_0x288c65["holes"]["some"](
                (_0x53115b) => _0x53115b["connectable"] && _0x53115b["profileAttachable"],
              ) ||
              !_0x1dafd4["slots"]["some"](
                (_0x117fd7) => _0x117fd7["connectable"] && _0x117fd7["profileAttachable"],
              )
            ) {
              _0x56faf5["push"]({
                srcId: _0x3c879b["id"],
                dstId: _0x659e38["id"],
                reason: "实际接头孔槽在原目录中标为不可连接",
              });
              continue;
            }
            for (let _0x16458f of _0x288c65["holes"]["filter"](
              (_0x508c9e) => _0x508c9e["connectable"] && _0x508c9e["profileAttachable"],
            ))
              for (let _0x9cae44 of _0x1dafd4["slots"]["filter"](
                (_0x41cf4e) => _0x41cf4e["connectable"] && _0x41cf4e["profileAttachable"],
              )) {
                let _0x5a0bc7 = _e(_0x3c879b, _0x659e38, _0x25ed1b, _0x16458f, _0x9cae44);
                if (!_0x5a0bc7) continue;
                let _0x20a84f = [
                    _0x3c879b["id"],
                    _0x25ed1b,
                    _0x16458f["key"],
                    _0x659e38["id"],
                    _0x9cae44["key"],
                  ]["join"]("|"),
                  _0x3c9463 = [_0x3c879b["id"], _0x25ed1b, _0x16458f["key"]]["join"]("|");
                if (_0x4da80f["has"](_0x3c9463)) {
                  _0x5847d8["push"]({
                    key: _0x20a84f,
                    srcId: _0x3c879b["id"],
                    dstId: _0x659e38["id"],
                    reason: "该源端孔已有实际安装件，混合规划不会自动替换",
                  });
                  continue;
                }
                let _0x5ee86f = _0x2324b5[_0x288c65["profileGroup"]],
                  _0x354b0e = _0x172a0c[_0x5ee86f?.["key"]],
                  _0x44db9b = [];
                if (_0x5ee86f && _0x1dafd4["profileGroup"] === _0x288c65["profileGroup"]) {
                  let _0x20eaaa = Object["entries"](_0x3716d4["fasteners"] || {})
                      ["filter"](([, _0x700c02]) => _0x700c02["size_code"] === _0x5ee86f["thread"])
                      ["sort"](
                        (_0x406e3f, _0x22ed45) =>
                          _0x406e3f[0x1]["length"] - _0x22ed45[0x1]["length"] ||
                          _0x406e3f[0x0]["localeCompare"](_0x22ed45[0x0]),
                      ),
                    _0x40f5d6 =
                      _0x35917a["series"]?.[_0x5ee86f["key"]]?.["screwSku"] ??
                      (_0x5ee86f["key"] === "4040" ? "0.63.D06912.08040" : null),
                    _0x2331e6 = _0x40f5d6
                      ? _0x20eaaa["filter"](([_0x566762]) => _0x566762 === _0x40f5d6)
                      : [];
                  for (let [_0x178dc9] of _0x2331e6) {
                    let _0x261834 = this["tapCandidates"](
                      _0x288c65,
                      _0x1dafd4,
                      _0x8d68b8,
                      _0x2629c1,
                      _0x3c879b,
                      _0x659e38,
                      _0x25ed1b,
                      _0x16458f,
                      _0x9cae44,
                      _0x3716d4,
                      {
                        method: "direct",
                        series: { [_0x5ee86f["key"]]: { screwSku: _0x178dc9, tapDepthMm: 0x3c } },
                      },
                      _0x5a0bc7,
                    );
                    if (_0x261834["candidates"]["length"]) {
                      _0x44db9b["push"](_0x261834["candidates"][0x0]);
                      break;
                    }
                  }
                }
                if (_0x44db9b[0x0]) {
                  let _0x42a593 = _0x44db9b[0x0],
                    _0x3733d4 = _0x1dafd4["slots"]["find"](
                      (_0x143441) => _0x143441["key"] === _0x42a593["farSlotKey"],
                    ),
                    _0x205bf6 = _0x3716d4["fasteners"][_0x42a593["sku"]],
                    _0x25848d = _0x2324b5[_0x288c65["profileGroup"]];
                  _0x44db9b[0x0] = {
                    ..._0x42a593,
                    hardware: [
                      {
                        role: "screw",
                        sku: _0x42a593["sku"],
                        label:
                          _0x205bf6["standard"] +
                          "\x20" +
                          _0x205bf6["size_code"] +
                          "×" +
                          _0x205bf6["length"] +
                          "\x20·\x20" +
                          _0x42a593["sku"],
                      },
                    ],
                    operations: [
                      {
                        kind: "tapAnnotation",
                        ownerEntityId: _0x3c879b["id"],
                        end: _0x25ed1b ? "B" : "A",
                        holeKey: _0x16458f["key"],
                        localXY: _0x16458f["localPoint"]["slice"](0x0, 0x2),
                        thread: _0x25848d["thread"] === "M6" ? "M6x1.0" : "M8x1.25",
                        effectiveDepthMm: 0x3c,
                      },
                      {
                        kind: "counterbore",
                        ownerEntityId: _0x659e38["id"],
                        localOrigin: [
                          _0x3733d4["localPoint"][0x0],
                          _0x3733d4["localPoint"][0x1],
                          _0x5a0bc7["along"],
                        ],
                        localAxis: _0x3733d4["localAxis"]["map"]((_0xef8e3e) => -_0xef8e3e),
                        parameters: {
                          diameter: _0x25848d["clearanceDiameterMm"],
                          depth: _0x42a593["throughDepthMm"],
                          secondDiameter: _0x25848d["counterboreDiameterMm"],
                          secondDepth: _0x42a593["counterboreDepthMm"],
                        },
                      },
                    ],
                  };
                }
                let _0x499ace = _0x354b0e
                  ? await this["springCandidate"](
                      _0xc80ea,
                      _0x3c879b,
                      _0x659e38,
                      _0x8d68b8,
                      _0x2629c1,
                      _0x288c65,
                      _0x1dafd4,
                      _0x25ed1b,
                      _0x16458f,
                      _0x9cae44,
                      _0x5a0bc7,
                      _0x35917a,
                    )
                  : { state: "blocked", reason: "该实际型材组无用户指定\x20OB\x20弹性扣件" };
                _0x35c55d["push"]({
                  key: _0x20a84f,
                  holeStation: _0x3c9463,
                  source: _0x3c879b,
                  target: _0x659e38,
                  sourceDef: _0x8d68b8,
                  targetDef: _0x2629c1,
                  src: _0x288c65,
                  dst: _0x1dafd4,
                  end: _0x25ed1b,
                  hole: _0x16458f,
                  slot: _0x9cae44,
                  mating: _0x5a0bc7,
                  point: _0x5a0bc7["point"],
                  direct: _0x44db9b[0x0] || null,
                  spring: _0x499ace,
                  series: _0x5ee86f?.["key"] || null,
                });
              }
          }
      }
    _0x35c55d["sort"]((_0x13aee2, _0x3c6a19) =>
      _0x13aee2["key"]["localeCompare"](_0x3c6a19["key"]),
    );
    let _0x3f486d = new Set(),
      _0x5c438c = [];
    for (let _0x1bda93 of _0x35c55d) {
      if (_0x3f486d["has"](_0x1bda93["key"])) continue;
      let _0x403deb = [_0x1bda93],
        _0x14b9e9 = [];
      for (_0x3f486d["add"](_0x1bda93["key"]); _0x403deb["length"];) {
        let _0x4f7934 = _0x403deb["shift"]();
        _0x14b9e9["push"](_0x4f7934);
        for (let _0x1fa5fd of _0x35c55d) {
          if (
            _0x3f486d["has"](_0x1fa5fd["key"]) ||
            _0x1fa5fd["target"]["id"] !== _0x4f7934["target"]["id"]
          )
            continue;
          let _0x3d9964 = Math["max"](
            ..._0x4f7934["targetDef"]["bounds"]["size"]["slice"](0x0, 0x2),
            ..._0x1fa5fd["targetDef"]["bounds"]["size"]["slice"](0x0, 0x2),
          );
          _0x4f7934["point"]["distanceTo"](_0x1fa5fd["point"]) > _0x3d9964 * 1.6 ||
            (_0x3f486d["add"](_0x1fa5fd["key"]), _0x403deb["push"](_0x1fa5fd));
        }
      }
      _0x5c438c["push"](
        _0x14b9e9["sort"]((_0x551839, _0x2e151c) =>
          _0x551839["key"]["localeCompare"](_0x2e151c["key"]),
        ),
      );
    }
    let _0x2ed70f = [],
      _0x40ef5c = [];
    for (let _0x2e8885 of _0x5c438c) {
      let _0x1142d3 = [
          ...new Set(
            _0x2e8885["flatMap"]((_0x2fb7f3) => [
              _0x2fb7f3["source"]["id"],
              _0x2fb7f3["target"]["id"],
            ]),
          ),
        ]["sort"](),
        _0x7d044a =
          "mixed:" +
          _0x1142d3["join"](":") +
          ":" +
          _0x2e8885["map"]((_0x4f74c3) => _0x4f74c3["key"])["join"](";"),
        _0x57fbc7 = [];
      if (_0x2e8885["length"] > 0xc) {
        _0x2ed70f["push"]({
          id: _0x7d044a,
          profileIds: _0x1142d3,
          candidates: [],
          selectedCandidateId: null,
          state: "blocked",
          steps: [],
          checks: [],
          issues: [
            { severity: "blocked", reason: "局部节点超过12个接头，无法安全枚举；请缩小选择范围" },
          ],
        });
        continue;
      }
      if (_0x2e8885["length"] < 0x2) {
        _0x2ed70f["push"]({
          id: _0x7d044a,
          profileIds: _0x1142d3,
          candidates: [],
          selectedCandidateId: null,
          state: "blocked",
          steps: [],
          checks: [],
          issues: [{ severity: "blocked", reason: "此处只找到单个接头，混合连接需要两个相邻接头" }],
        });
        continue;
      }
      for (let _0x41cf9e of _0x2e8885) {
        let _0x2cbc7e = _0x2e8885["map"]((_0x4b42f7) =>
            _0x4b42f7 === _0x41cf9e
              ? {
                  ..._0x4b42f7["spring"],
                  kind: "spring-clip",
                  srcId: _0x4b42f7["source"]["id"],
                  dstId: _0x4b42f7["target"]["id"],
                  end: _0x4b42f7["end"],
                  holeKey: _0x4b42f7["hole"]["key"],
                  slotKey: _0x4b42f7["slot"]["key"],
                  key: _0x4b42f7["key"],
                  series: _0x4b42f7["series"],
                  description:
                    (_0x4b42f7["source"]["partNumber"] ||
                      _0x4b42f7["source"]["name"] ||
                      _0x4b42f7["source"]["id"]) +
                    "\x20→\x20" +
                    (_0x4b42f7["target"]["partNumber"] ||
                      _0x4b42f7["target"]["name"] ||
                      _0x4b42f7["target"]["id"]) +
                    "\x20·\x20" +
                    (_0x4b42f7["spring"]["sku"] || "弹性扣件"),
                }
              : {
                  ..._0x4b42f7["direct"],
                  kind: "counterbore-tap",
                  srcId: _0x4b42f7["source"]["id"],
                  dstId: _0x4b42f7["target"]["id"],
                  end: _0x4b42f7["end"],
                  holeKey: _0x4b42f7["hole"]["key"],
                  slotKey: _0x4b42f7["slot"]["key"],
                  key: _0x4b42f7["key"],
                  series: _0x4b42f7["series"],
                  description:
                    (_0x4b42f7["source"]["partNumber"] ||
                      _0x4b42f7["source"]["name"] ||
                      _0x4b42f7["source"]["id"]) +
                    "\x20→\x20" +
                    (_0x4b42f7["target"]["partNumber"] ||
                      _0x4b42f7["target"]["name"] ||
                      _0x4b42f7["target"]["id"]) +
                    "\x20·\x20" +
                    (_0x4b42f7["direct"]?.["sku"] || "沉孔螺钉"),
                },
          ),
          _0x268ee3 = [];
        (_0x2e8885["some"]((_0x460cb9) => !_0x460cb9["direct"] && _0x460cb9 !== _0x41cf9e) &&
          _0x268ee3["push"]({
            severity: "needs-review",
            reason: "相邻沉孔侧尚未选择可装的真实目录螺钉规格/长度",
          }),
          _0x41cf9e["spring"]["state"] !== "installable" &&
            _0x268ee3["push"]({
              severity:
                _0x41cf9e["spring"]["state"] === "needs-review" ? "needs-review" : "blocked",
              reason: _0x41cf9e["spring"]["reason"],
            }),
          new Set(_0x2e8885["map"]((_0x129a24) => _0x129a24["holeStation"]))["size"] !==
            _0x2e8885["length"] &&
            _0x268ee3["push"]({ severity: "blocked", reason: "同一源端孔在节点内被两个连接占用" }));
        let _0x24f479 = [
            {
              order: 0x1,
              action: "premount-spring",
              description: "源梁端预装\x20OB\x20弹片与半圆头螺钉",
              entityIds: [_0x41cf9e["source"]["id"]],
              requires: [],
              status: _0x268ee3["some"]((_0x185895) => _0x185895["severity"] === "blocked")
                ? "blocked"
                : "passed",
            },
            {
              order: 0x2,
              action: "slide-slot",
              description: "预装梁由目标槽开放端沿槽长直线滑入",
              entityIds: [_0x41cf9e["source"]["id"], _0x41cf9e["target"]["id"]],
              requires: [0x1],
              status: "pending",
            },
            {
              order: 0x3,
              action: "tighten-through-access",
              description: "经目标侧扳手孔拧紧并退出工具",
              entityIds: [_0x41cf9e["source"]["id"], _0x41cf9e["target"]["id"]],
              requires: [0x2],
              status: "pending",
            },
            {
              order: 0x4,
              action: "install-neighbor",
              description: "装入相邻梁及沉孔螺钉",
              entityIds: _0x2e8885["filter"]((_0x1d3c6f) => _0x1d3c6f !== _0x41cf9e)["map"](
                (_0x13e837) => _0x13e837["source"]["id"],
              ),
              requires: [0x3],
              status: "pending",
            },
          ],
          _0x1d0cc9 = [
            { code: "contact", label: "全部端孔与目标槽实际贴合", status: "passed" },
            {
              code: "spring-fit",
              label: "OB\x20源端与目标槽容纳",
              status:
                _0x41cf9e["spring"]["state"] === "installable"
                  ? "passed"
                  : _0x41cf9e["spring"]["state"] === "needs-review"
                    ? "pending"
                    : "blocked",
              reason: _0x41cf9e["spring"]["reason"],
            },
          ],
          _0x2bbf12 = {
            id: _0x7d044a + ":spring:" + _0x41cf9e["key"],
            connections: _0x2cbc7e,
            steps: _0x24f479,
            checks: _0x1d0cc9,
            issues: _0x268ee3,
            state: _0x268ee3["some"]((_0x32f2a9) => _0x32f2a9["severity"] === "blocked")
              ? "blocked"
              : _0x268ee3["length"]
                ? "needs-review"
                : "installable",
          };
        if (_0x2bbf12["state"] === "installable") {
          let _0x2c8b39 = await this["preflightMixed"](_0xc80ea, _0x7d044a, _0x2bbf12, _0x2e8885);
          _0x2c8b39["state"] !== "valid"
            ? (_0x2bbf12["issues"]["push"]({
                severity: _0x2c8b39["state"] === "needs-review" ? "needs-review" : "blocked",
                reason: _0x2c8b39["reason"],
              }),
              _0x2bbf12["checks"]["push"]({
                code: "whole-assembly",
                label: "整节点实体干涉与装配顺序",
                status: _0x2c8b39["state"] === "needs-review" ? "pending" : "blocked",
                reason: _0x2c8b39["reason"],
              }),
              (_0x2bbf12["state"] =
                _0x2c8b39["state"] === "needs-review" ? "needs-review" : "blocked"))
            : (_0x2bbf12["checks"]["push"]({
                code: "whole-assembly",
                label: "整节点实体干涉与装配顺序",
                status: "passed",
              }),
              (_0x2bbf12["steps"] = _0x2bbf12["steps"]["map"]((_0x4e3577) => ({
                ..._0x4e3577,
                status: "passed",
              }))));
        }
        _0x57fbc7["push"](_0x2bbf12);
      }
      _0x57fbc7["sort"]((_0x1eb6e7, _0x54ad92) =>
        _0x1eb6e7["id"]["localeCompare"](_0x54ad92["id"]),
      );
      let _0x16a34b = _0x57fbc7["find"](
          (_0x10d1b2) => _0x10d1b2["id"] === _0x35917a["candidateIds"]?.[_0x7d044a],
        ),
        _0x3cc871 =
          _0x16a34b ||
          _0x57fbc7["find"]((_0x4463ba) => _0x4463ba["state"] === "installable") ||
          _0x57fbc7[0x0];
      if (
        (_0x2ed70f["push"]({
          id: _0x7d044a,
          profileIds: _0x1142d3,
          candidates: _0x57fbc7,
          selectedCandidateId: _0x3cc871?.["id"] || null,
          state: _0x3cc871?.["state"] || "blocked",
          steps: _0x3cc871?.["steps"] || [],
          checks: _0x3cc871?.["checks"] || [],
          issues: _0x3cc871?.["issues"] || [],
        }),
        _0x3cc871?.["state"] === "installable")
      ) {
        for (let _0x488678 of _0x3cc871["connections"])
          _0x40ef5c["push"]({
            ..._0x488678,
            assemblyNodeId: _0x7d044a,
            candidateId: _0x3cc871["id"],
          });
      }
    }
    return {
      kind: "mixed",
      options: _0x35917a,
      nodes: _0x2ed70f,
      installable: _0x40ef5c,
      skipped: _0x56faf5,
      existing: _0x5847d8,
      _state: _0xc80ea,
    };
  }
  async ["preflightMixed"](_0x237773, _0x5243c5, _0x3df35e, _0x25d8a5) {
    let _0x5f6a90 = [..._0x237773["entities"]],
      _0x1ef5aa = { ..._0x237773["definitions"] },
      _0x3b8013 = [...(_0x237773["connections"] || [])],
      _0x53c8bf = [];
    for (let _0x271c3c of _0x3df35e["connections"]) {
      let _0x35beaa = _0x25d8a5["find"]((_0x27f7ac) => _0x27f7ac["key"] === _0x271c3c["key"]),
        _0x2556e0 = _0x35beaa["source"],
        _0x240b6a = _0x35beaa["hole"],
        _0x1ac16d =
          _0x271c3c["kind"] === "spring-clip"
            ? _0x31ee00(_0x271c3c["series"])
            : this["app"]["catalog"]["items"]["find"](
                (_0x76ddc5) => _0x76ddc5["id"] === _0x271c3c["catalogId"],
              ),
        _0x208d4a = "preview:" + _0x271c3c["key"];
      if (!_0x1ac16d) return { state: "invalid", reason: "候选缺少真实主连接件" };
      let _0x403a39 = {
          id: _0x208d4a,
          kind: _0x271c3c["kind"],
          srcEntityId: _0x2556e0["id"],
          dstEntityId: _0x35beaa["target"]["id"],
          srcAnchor: { end: _0x271c3c["end"], localPoint: _0x240b6a["localPoint"] },
          dstAnchor: { slotKey: _0x35beaa["slot"]["key"] },
          placement: { localMatrix: _0x271c3c["localMatrix"] },
          connectorEntityIds: [],
          hardware: [],
          specification: {
            ..._0x271c3c,
            springDimensions: _0x172a0c[_0x271c3c["series"]]?.["springDimensions"],
            clearanceDiameterMm:
              _0x2324b5[_0x35beaa["src"]["profileGroup"]]?.["clearanceDiameterMm"],
            screwDiameterMm:
              _0x2324b5[_0x35beaa["src"]["profileGroup"]]?.["thread"] === "M6" ? 0x6 : 0x8,
            screwLengthMm: _0x271c3c["series"] === "2020" ? 0x14 : 0x1e,
          },
        },
        _0x490cdb = (_0x4a7324) => {
          let _0x230dcf = { ..._0x403a39, placement: { localMatrix: _0x4a7324 } },
            _0x346a1b = _0x4a13ab(_0x2556e0, _0x230dcf),
            _0x5e7a9e = new _0x2b8ca0["Vector3"](),
            _0x355344 = new _0x2b8ca0["Quaternion"](),
            _0x220b64 = new _0x2b8ca0["Vector3"]();
          return (
            _0x346a1b["decompose"](_0x5e7a9e, _0x355344, _0x220b64),
            { position: _0x5e7a9e["toArray"](), quaternion: _0x355344["toArray"]() }
          );
        },
        _0x28b379 = {
          id: "preview-part:" + _0x271c3c["key"],
          type: "component",
          componentId: _0x1ac16d["id"],
          ..._0x490cdb(_0x271c3c["localMatrix"]),
        };
      if (
        (_0x5f6a90["push"](_0x28b379),
        (_0x1ef5aa[_0x1ac16d["id"]] = _0x1ac16d),
        _0x403a39["connectorEntityIds"]["push"](_0x28b379["id"]),
        _0x271c3c["kind"] === "spring-clip")
      ) {
        let _0x30b544 =
            _0x271c3c["series"] === "2020"
              ? _0x1d5437()
              : await this["app"]["catalog"]["load"](_0x271c3c["screwCatalogId"]),
          _0x584987 = {
            id: "preview-screw:" + _0x271c3c["key"],
            type: "component",
            componentId: _0x30b544["id"],
            ..._0x490cdb(_0x271c3c["screwLocalMatrix"]),
          };
        (_0x5f6a90["push"](_0x584987),
          (_0x1ef5aa[_0x30b544["id"]] = _0x30b544),
          _0x403a39["connectorEntityIds"]["push"](_0x584987["id"]),
          (_0x403a39["hardware"] = [
            { role: "clip", entityId: _0x28b379["id"], sku: _0x1ac16d["sku"] },
            { role: "screw", entityId: _0x584987["id"], sku: _0x30b544["sku"] },
          ]),
          (_0x403a39["specification"]["farSlotKey"] = _0x271c3c["farSlotKey"]),
          (_0x403a39["specification"]["accessDiameterMm"] = _0x271c3c["accessDiameterMm"]));
      } else
        _0x403a39["hardware"] = [
          { role: "screw", entityId: _0x28b379["id"], sku: _0x1ac16d["sku"] },
        ];
      (_0x3b8013["push"](_0x403a39), _0x53c8bf["push"](_0x403a39));
    }
    let _0x4a62ed = {
        ..._0x237773,
        entities: _0x5f6a90,
        definitions: _0x1ef5aa,
        connections: _0x3b8013,
      },
      _0x154f23 = {
        id: _0x5243c5,
        profileIds: [
          ...new Set(
            _0x25d8a5["flatMap"]((_0xdc095e) => [
              _0xdc095e["source"]["id"],
              _0xdc095e["target"]["id"],
            ]),
          ),
        ],
        memberConnectionIds: _0x53c8bf["map"]((_0x3e7429) => _0x3e7429["id"]),
        steps: _0x3df35e["steps"],
      },
      _0x2e063d = _0x272843(_0x4a62ed, _0x3b8013, this["app"]["connectionRecipes"]),
      _0x2c6367 = new Set(_0x53c8bf["map"]((_0xe02edc) => _0xe02edc["id"])),
      _0xf6ced4 = _0x2e063d["issues"]?.["find"]((_0x19df47) =>
        _0x19df47["connectionIds"]["some"]((_0x3b13e4) => _0x2c6367["has"](_0x3b13e4)),
      );
    if (_0xf6ced4)
      return {
        state: _0xf6ced4["severity"] === "needs-review" ? "needs-review" : "invalid",
        reason: _0xf6ced4["reason"],
      };
    let _0x3840f1 = [
      ...new Map(_0x25d8a5["map"]((_0x1699e0) => [_0x1699e0["source"]["id"], _0x1699e0["source"]]))[
        "values"
      ](),
    ];
    for (let _0x3e12cd = 0x0; _0x3e12cd < _0x3840f1["length"]; _0x3e12cd++)
      for (let _0x3baf19 = _0x3e12cd + 0x1; _0x3baf19 < _0x3840f1["length"]; _0x3baf19++) {
        let _0x56c14a = _0x3840f1[_0x3e12cd],
          _0x346c82 = _0x3840f1[_0x3baf19],
          _0x5ca338 = (_0x5e7993) => {
            let _0x1c4119 = _0x1ef5aa[_0x5e7993["componentId"]],
              _0x4e8d2b = _0x5e7993["length"] / _0x1c4119["meshData"]["baseLength"];
            return new _0x2b8ca0["Box3"](
              B(_0x1c4119["bounds"]["min"]),
              B(_0x1c4119["bounds"]["max"]),
            )["applyMatrix4"](
              new _0x2b8ca0["Matrix4"]()["compose"](
                B(_0x5e7993["position"]),
                new _0x2b8ca0["Quaternion"](..._0x5e7993["quaternion"]),
                new _0x2b8ca0["Vector3"](0x1, 0x1, _0x4e8d2b),
              ),
            );
          },
          _0x364018 = _0x5ca338(_0x56c14a),
          _0x2aceca = _0x5ca338(_0x346c82);
        if (!(
          Math["min"](_0x364018["max"]["x"], _0x2aceca["max"]["x"]) -
            Math["max"](_0x364018["min"]["x"], _0x2aceca["min"]["x"]) >
            q &&
          Math["min"](_0x364018["max"]["y"], _0x2aceca["max"]["y"]) -
            Math["max"](_0x364018["min"]["y"], _0x2aceca["min"]["y"]) >
            q &&
          Math["min"](_0x364018["max"]["z"], _0x2aceca["max"]["z"]) -
            Math["max"](_0x364018["min"]["z"], _0x2aceca["min"]["z"]) >
            q
        ))
          continue;
        if (!this["app"]["machining"])
          return { state: "needs-review", reason: "两待装梁包围盒相交，缺少精确实体干涉内核" };
        await this["app"]["machining"]["init"]();
        let _0x2d4c8a = bt(this["app"]["machining"]["wasm"], _0x4a62ed, _0x56c14a, _0x346c82);
        if (_0x2d4c8a === null)
          return { state: "needs-review", reason: "两待装梁重叠区域无法完成精确实体差集" };
        if (_0x2d4c8a > 0.01)
          return {
            state: "invalid",
            reason: "两待装梁实体相交\x20" + _0x2d4c8a["toFixed"](0x2) + "\x20mm³",
          };
      }
    let _0x14a295 = _0x5321c4(_0x4a62ed, _0x154f23, this["app"]["connectionRecipes"]);
    return _0x14a295["state"] === "valid"
      ? _0x14a295
      : {
          state: _0x14a295["state"] === "needs-review" ? "needs-review" : "invalid",
          reason: _0x14a295["reason"],
        };
  }
  async ["springCandidate"](
    _0x1c11e4,
    _0x28ffd9,
    _0x475a89,
    _0x1d39b3,
    _0xdfcb8b,
    _0x5b9db4,
    _0x1df0e0,
    _0xe80bab,
    _0x20acf3,
    _0x2f233c,
    _0x67f272,
    _0x2f0f80,
  ) {
    let _0x3128b6 = _0x2324b5[_0x5b9db4["profileGroup"]]?.["key"],
      _0xa72f90 = _0x172a0c[_0x3128b6];
    if (!_0xa72f90 || _0x1df0e0["profileGroup"] !== _0x5b9db4["profileGroup"])
      return { state: "blocked", reason: "源/目标型材组与用户\x20OB\x20规格不一致" };
    let _0x23562f = _0x1df0e0["slots"]
      ["filter"](
        (_0x1a9305) =>
          _0x1a9305["connectable"] &&
          _0x1a9305["profileAttachable"] &&
          B(_0x1a9305["localAxis"])["dot"](B(_0x2f233c["localAxis"])) < -0.999,
      )
      ["map"]((_0x5be236) => {
        let _0xe33d90 = B(_0x2f233c["localPoint"])["sub"](B(_0x5be236["localPoint"])),
          _0x483dd0 = B(_0x5be236["localAxis"])["negate"](),
          _0x1fae96 = _0xe33d90["dot"](_0x483dd0);
        return {
          item: _0x5be236,
          depth: _0x1fae96,
          offset: _0xe33d90["addScaledVector"](_0x483dd0, -_0x1fae96)["length"](),
        };
      })
      ["filter"]((_0x522ea7) => _0x522ea7["depth"] > 0x0 && _0x522ea7["offset"] < q)
      ["sort"]((_0x4b5a87, _0x769a7a) => _0x4b5a87["depth"] - _0x769a7a["depth"])[0x0];
    if (!_0x23562f) return { state: "blocked", reason: "目标型材没有可从背侧进入的同轴槽面" };
    let _0x177aa1 = _0x3112ea(_0xdfcb8b, _0x2f233c),
      _0x9e0e9a = this["app"]["catalog"]["items"]["find"](
        (_0x452692) => _0x452692["sku"] === _0xa72f90["screwSku"] && _0x452692["mesh"],
      ),
      _0x51606a =
        _0x3128b6 === "2020"
          ? _0x1d5437()
          : _0x9e0e9a
            ? await this["app"]["catalog"]["load"](_0x9e0e9a["id"])
            : null;
    if (!_0x51606a)
      return { state: "blocked", reason: "用户\x20M8×30\x20半圆头螺钉缺少真实运行网格" };
    let _0x213a9f = Math["max"](0x0, -_0x51606a["bounds"]["min"][0x2]),
      _0x275a48 = Math["max"](..._0x51606a["bounds"]["size"]["slice"](0x0, 0x2));
    if (_0x177aa1 === null || _0x177aa1 + q < _0x213a9f)
      return {
        state: "blocked",
        reason:
          "目标槽深\x20" +
          (_0x177aa1?.["toFixed"](0x2) || "未知") +
          "\x20mm，不能容纳半圆头高度\x20" +
          _0x213a9f["toFixed"](0x2) +
          "\x20mm",
      };
    let _0x23b884 = _0x444c1c(
      _0xdfcb8b,
      _0x2f233c,
      _0x51606a,
      _0xa72f90["springDimensions"]["shortSpanMm"],
      _0xa72f90["springDimensions"]["plateThicknessMm"],
      _0x177aa1,
    );
    if (!_0x23b884["intervals"]["length"])
      return {
        state: "blocked",
        reason: "该实际目标截面没有\x20OB\x20板与半圆头的可落座区：" + _0x23b884["reason"],
      };
    if (
      _0x67f272["along"] < _0xa72f90["springDimensions"]["outerWidthMm"] / 0x2 - q ||
      _0x67f272["along"] >
        _0x475a89["length"] - _0xa72f90["springDimensions"]["outerWidthMm"] / 0x2 + q
    )
      return { state: "blocked", reason: "OB\x20弹片长向超出目标槽有限长度" };
    let _0x166bda = Number(
        _0x2f0f80["accessDiameters"]?.[_0x3128b6] ?? _0xa72f90["accessDiameterMm"],
      ),
      _0x21736a = _0x3128b6 === "2020" ? 0x4 : 0x5;
    if (
      !Number["isFinite"](_0x166bda) ||
      _0x166bda < _0x21736a / Math["cos"](Math["PI"] / 0x6) + 0.3 ||
      _0x166bda > 0x1e
    )
      return {
        state: "blocked",
        reason: "扳手孔径须容纳内六角工具外接圆与必要间隙，且不超过\x2030\x20mm",
      };
    let _0x15004a = new _0x2b8ca0["Quaternion"](..._0x28ffd9["quaternion"]),
      _0x25b10e = Ce(_0x475a89, [0x0, 0x0, 0x1]),
      _0x422ca6 = _0x25b10e["applyQuaternion"](_0x15004a["clone"]()["invert"]())["normalize"](),
      _0xf3dd8a = new _0x2b8ca0["Vector3"](0x0, 0x0, _0xe80bab ? -0x1 : 0x1),
      _0x235ecb = new _0x2b8ca0["Vector3"]()["crossVectors"](_0xf3dd8a, _0x422ca6)["normalize"]();
    if (Math["abs"](_0x422ca6["dot"](_0xf3dd8a)) > 0.0001)
      return { state: "blocked", reason: "弹片长向未与目标直槽正交装配" };
    let _0x359b72 = _0x23b884["preferredMm"],
      _0x45ea9d = new _0x2b8ca0["Vector3"](0x0, 0x0, _0xe80bab ? 0x1 : -0x1),
      _0x458b1c = new _0x2b8ca0["Matrix4"]()["makeBasis"](_0x422ca6, _0x235ecb, _0xf3dd8a);
    _0x458b1c["setPosition"](_0x45ea9d["multiplyScalar"](_0x359b72));
    let _0x431091 = _0x458b1c["toArray"](),
      _0x1adb19 = _0x31cfc6(
        _0x1d39b3,
        _0x5b9db4,
        _0x20acf3,
        _0x422ca6["toArray"](),
        _0xa72f90["springDimensions"],
      ),
      _0x536b6e = _0x2324b5[_0x5b9db4["profileGroup"]],
      _0xf1e688 = (_0x3128b6 === "2020" ? 0x14 : 0x1e) - _0x359b72;
    if (_0x28ffd9["length"] < 0x3c - q || _0xf1e688 <= q)
      return {
        state: "blocked",
        reason: "源梁长度不足\x2060\x20mm\x20攻丝标注深度或螺钉有效进入长度不足",
      };
    let _0x1105b3 = [];
    _0x1adb19["state"] !== "passed" && _0x1105b3["push"](_0x1adb19["reason"]);
    let _0x52180f = _0x1105b3["join"]("；") || null;
    return {
      state: _0x1105b3["length"] ? "needs-review" : "installable",
      reason: _0x52180f,
      sku: _0xa72f90["springSku"],
      abstractId: _0x31ee00(_0x3128b6)["abstractId"],
      catalogId: _0x31ee00(_0x3128b6)["id"],
      screwSku: _0xa72f90["screwSku"],
      screwCatalogId: _0x51606a["id"],
      screwAbstractId: _0x51606a["abstractId"],
      placementCode: "OB",
      localMatrix: _0x431091,
      screwLocalMatrix: _0x431091,
      series: _0x3128b6,
      farSlotKey: _0x23562f["item"]["key"],
      throughDepthMm: _0x23562f["depth"],
      grooveDepthMm: _0x177aa1,
      seatOffsetMm: _0x359b72,
      seatIntervalsMm: _0x23b884["intervals"],
      lipDepthMm: _0x23b884["lipDepthMm"],
      headHeightMm: _0x213a9f,
      headDiameterMm: _0x275a48,
      accessDiameterMm: _0x166bda,
      accessDiameterProvenance:
        _0x2f0f80["accessDiameters"]?.[_0x3128b6] === void 0x0
          ? "jlcfa-process"
          : "user-specification",
      engagementMm: _0xf1e688,
      springDimensions: _0xa72f90["springDimensions"],
      hardware: [
        { role: "clip", sku: _0xa72f90["springSku"], label: "OB\x20弹性扣件" },
        { role: "screw", sku: _0xa72f90["screwSku"], label: _0xa72f90["screwLabel"] },
      ],
      operations: [
        { kind: "tapAnnotation", ownerEntityId: _0x28ffd9["id"] },
        {
          kind: "accessHole",
          ownerEntityId: _0x475a89["id"],
          localOrigin: [
            _0x23562f["item"]["localPoint"][0x0],
            _0x23562f["item"]["localPoint"][0x1],
            _0x67f272["along"],
          ],
          localAxis: _0x23562f["item"]["localAxis"]["map"]((_0x139baf) => -_0x139baf),
          parameters: { diameter: _0x166bda, depth: _0x23562f["depth"] },
        },
      ],
    };
  }
  ["anchorCandidates"](
    _0x36ae8a,
    _0x1354a6,
    _0x11c78c,
    _0x303822,
    _0x4e5464,
    _0x3ad336,
    _0x7ee921,
    _0x5bf90f,
  ) {
    let _0x4fb239 = [];
    for (let [_0x5282cc, _0x28a75c] of Object["entries"](_0x5bf90f["connectors"])) {
      if (
        _0x28a75c["profileGroup"] !== _0x36ae8a["profileGroup"] ||
        _0x28a75c["coreHoleSubgroup"] !==
          (_0x3ad336["coreHoleSubgroupOverride"] || _0x36ae8a["coreHoleSubgroup"]) ||
        !_0x5bf90f["compatibility"]["some"](
          (_0x5b3c50) =>
            _0x5b3c50["abstractId"] === _0x28a75c["abstractId"] &&
            _0x5b3c50["srcGroup"] === _0x36ae8a["profileGroup"] &&
            _0x5b3c50["dstGroup"] === _0x1354a6["profileGroup"] &&
            _0x5b3c50["dstSlotLetter"] === _0x7ee921["maytecType"] &&
            _0x5b3c50["mountMethod"] === "CT_THREAD_TO_SLOT" &&
            _0x5b3c50["crossBushing"] === _0x28a75c["crossBushing"],
        )
      )
        continue;
      let _0x25402a = this["app"]["catalog"]["items"]["find"](
          (_0x5d72db) =>
            _0x5d72db["id"] === _0x28a75c["runtimeCatalogId"] &&
            _0x5d72db["mesh"] &&
            _0x5d72db["sku"] === _0x5282cc &&
            _0x5d72db["abstractId"] === _0x28a75c["abstractId"],
        ),
        _0x4d7ead = _0x5bf90f["bores"][_0x28a75c["boreRecipeIds"]?.[0x0]],
        _0x31b12e = _0x4d7ead?.["normalized"];
      if (!(
        !_0x25402a ||
        !_0x4d7ead ||
        _0x4d7ead["bore_type"] !== "CROSS_BLIND" ||
        ![
          _0x31b12e?.["diameterMm"],
          _0x31b12e?.["depthMm"],
          _0x31b12e?.["value2Mm"],
          _0x31b12e?.["value3Mm"],
          _0x31b12e?.["standoffMm"],
        ]["every"](Number["isFinite"]) ||
        _0x4d7ead["value1"] !== 0x4 ||
        _0x11c78c["length"] <
          _0x31b12e["standoffMm"] +
            Math["max"](_0x31b12e["diameterMm"], _0x31b12e["value2Mm"]) / 0x2 +
            q
      ))
        for (let _0x53929f of _0x28a75c["placements"]) {
          let _0x8f48ab = _0x25d05e(_0x4e5464, _0x53929f),
            _0x5d4026 = _0x259fd0(_0x8f48ab, _0x28a75c["orientation"]),
            _0x39150d = _0x36ae8a["slots"]
              ["filter"](
                (_0x13244d) =>
                  _0x13244d["connectable"] &&
                  _0x13244d["profileAttachable"] &&
                  _0x13244d["crossBushing"] === _0x28a75c["crossBushing"] &&
                  B(_0x13244d["localAxis"])["dot"](_0x5d4026) > 0.999,
              )
              ["sort"](
                (_0x53e8b4, _0x48e327) =>
                  B(_0x53e8b4["localPoint"])["distanceToSquared"](B(_0x3ad336["localPoint"])) -
                  B(_0x48e327["localPoint"])["distanceToSquared"](B(_0x3ad336["localPoint"])),
              ),
            _0x31a3d8 = _0x39150d[0x0];
          !_0x31a3d8 ||
            B(_0x31a3d8["localPoint"])["distanceTo"](B(_0x3ad336["localPoint"])) >
              _0x28a75c["crossBushing"] / 0x2 + q ||
            _0x4fb239["push"]({
              sku: _0x5282cc,
              abstractId: _0x28a75c["abstractId"],
              catalogId: _0x25402a["id"],
              boreId: _0x4d7ead["uid"],
              sideSlotKey: _0x31a3d8["key"],
              placementCode: _0x53929f,
              localMatrix: _0x8f48ab,
            });
        }
    }
    return _0x4fb239["sort"](
      (_0x27aeed, _0xe97962) =>
        _0x27aeed["sku"]["localeCompare"](_0xe97962["sku"]) ||
        Number(_0x27aeed["placementCode"]["slice"](0x1)) -
          Number(_0xe97962["placementCode"]["slice"](0x1)),
    );
  }
  ["tapCandidates"](
    _0x1b4e89,
    _0x451d40,
    _0x31dca,
    _0x3e986a,
    _0x54883b,
    _0xa0cfee,
    _0x2cf815,
    _0xa719bc,
    _0x2d2627,
    _0x20a9ea,
    _0x3f3b43,
    _0x21f66a,
  ) {
    let _0x2de8bf = _0x2324b5[_0x1b4e89["profileGroup"]];
    if (!_0x2de8bf || _0x451d40["profileGroup"] !== _0x1b4e89["profileGroup"])
      return {
        candidates: [],
        reason: "两根型材不属于同一已指定\x202020\x20/\x203030\x20/\x204040\x20工艺系列",
      };
    if (_0x3f3b43["method"] && _0x3f3b43["method"] !== "direct")
      return { candidates: [], reason: "当前只支持用户指定的直接端面攻丝标注" };
    let _0x4f7692 = _0x3f3b43["series"]?.[_0x2de8bf["key"]],
      _0x68a197 = _0x20a9ea["fasteners"]?.[_0x4f7692?.["screwSku"]],
      _0x2b445e = _0x20a9ea["taps"]?.[_0x2de8bf["tapRecipeId"]];
    if (!_0x68a197)
      return { candidates: [], reason: _0x2de8bf["key"] + "\x20系尚未选择真实目录螺钉" };
    if (
      _0x68a197["size_code"] !== _0x2de8bf["thread"] ||
      !_0x2b445e ||
      _0x2b445e["bore_type"] !== "END_TAP"
    )
      return {
        candidates: [],
        reason: "螺钉螺纹与用户指定\x20" + _0x2de8bf["thread"] + "\x20不匹配",
      };
    if (
      _0x4f7692["tapDepthMm"] !== void 0x0 &&
      Number(_0x4f7692["tapDepthMm"]) !== _0x2de8bf["tapDepthMm"]
    )
      return { candidates: [], reason: "攻丝标注有效深度须为用户指定\x2060\x20mm" };
    if (_0x54883b["length"] < _0x2de8bf["tapDepthMm"] - q)
      return {
        candidates: [],
        reason: "源型材长度\x20" + _0x54883b["length"] + "\x20mm，不足\x2060\x20mm\x20攻丝标注深度",
      };
    let _0x30ec5b = this["app"]["catalog"]["items"]["find"](
      (_0x5c13fc) =>
        _0x5c13fc["sku"] === _0x4f7692["screwSku"] &&
        _0x5c13fc["mesh"] &&
        ["FSNR_SCREW", "FSNR_HEX_SCREW", "FASTENER_SCREW"]["includes"](_0x5c13fc["category"]),
    );
    if (!_0x30ec5b) return { candidates: [], reason: "所选螺钉没有真实目录零件网格" };
    let _0x2c073a = Math["max"](_0x30ec5b["bounds"]["size"][0x0], _0x30ec5b["bounds"]["size"][0x1]);
    if (_0x2c073a > _0x2de8bf["counterboreDiameterMm"] + q)
      return {
        candidates: [],
        reason:
          "真实螺钉头径\x20" +
          _0x2c073a["toFixed"](0x2) +
          "\x20mm，大于指定沉孔\x20" +
          _0x2de8bf["counterboreDiameterMm"] +
          "\x20mm",
      };
    let _0x2de61b = _0x451d40["slots"]
      ["filter"](
        (_0x140024) =>
          _0x140024["connectable"] &&
          _0x140024["profileAttachable"] &&
          B(_0x140024["localAxis"])["dot"](B(_0x2d2627["localAxis"])) < -0.999,
      )
      ["map"]((_0x415740) => {
        let _0x564158 = B(_0x415740["localAxis"])["negate"](),
          _0x22a4da = B(_0x2d2627["localPoint"])["sub"](B(_0x415740["localPoint"])),
          _0x25928d = _0x22a4da["dot"](_0x564158),
          _0x2b5500 = _0x22a4da["addScaledVector"](_0x564158, -_0x25928d)["length"]();
        return { slot: _0x415740, depth: _0x25928d, sideOffset: _0x2b5500 };
      })
      ["filter"]((_0x46edac) => _0x46edac["depth"] > 0x0 && _0x46edac["sideOffset"] < q)
      ["sort"]((_0x11e37e, _0x2400dd) => _0x11e37e["depth"] - _0x2400dd["depth"])[0x0];
    if (!_0x2de61b) return { candidates: [], reason: "目标型材没有与连接槽同轴的可进入背面槽" };
    let _0x251ec0 = _0x3112ea(_0x3e986a, _0x2de61b["slot"]),
      _0x43c5cb = Math["max"](0x0, -_0x30ec5b["bounds"]["min"][0x2]);
    if (_0x251ec0 === null || _0x251ec0 < q)
      return { candidates: [], reason: "目标背面槽底几何无法测量" };
    if (_0x251ec0 + q < _0x43c5cb)
      return {
        candidates: [],
        reason:
          "真实螺钉头高\x20" +
          _0x43c5cb["toFixed"](0x2) +
          "\x20mm，超过槽深\x20" +
          _0x251ec0["toFixed"](0x2) +
          "\x20mm",
      };
    let _0x26cd35 = _0x68a197["length"] - (_0x2de61b["depth"] - _0x251ec0);
    if (_0x26cd35 <= q || _0x26cd35 > _0x2de8bf["tapDepthMm"] + q)
      return {
        candidates: [],
        reason:
          "螺钉进入源端\x20" + _0x26cd35["toFixed"](0x2) + "\x20mm，不在\x200–60\x20mm\x20范围",
      };
    let _0x2c6394 = _0x25d05e(_0x2cf815 ? 0x0 : 0x1, "R0");
    return (
      (_0x2c6394[0xe] = (_0x2cf815 ? 0x1 : -0x1) * (_0x2de61b["depth"] - _0x251ec0)),
      {
        candidates: [
          {
            sku: _0x4f7692["screwSku"],
            abstractId: _0x30ec5b["abstractId"],
            catalogId: _0x30ec5b["id"],
            placementCode: "R0",
            localMatrix: _0x2c6394,
            farSlotKey: _0x2de61b["slot"]["key"],
            throughDepthMm: _0x2de61b["depth"],
            counterboreDepthMm: _0x251ec0,
            tapDepthMm: _0x2de8bf["tapDepthMm"],
            series: _0x2de8bf["key"],
            engagementMm: _0x26cd35,
          },
        ],
        reason: null,
      }
    );
  }
  async ["apply"](_0xda70dc, { canCommit: _0x54f662 = () => !0x0 } = {}) {
    if (_0xda70dc["kind"] === "slot-angle" || _0xda70dc["kind"] === "flat-plate")
      return _0x3a6426(this["app"], _0xda70dc, { canCommit: _0x54f662 });
    if (_0xda70dc["kind"] === "slider-connector")
      return _0x928435(this["app"], _0xda70dc, { canCommit: _0x54f662 });
    if (_0xda70dc["kind"] === "corner-bracket")
      return _0x55e99c(this["app"], _0xda70dc, { canCommit: _0x54f662 });
    if (_0xda70dc["kind"] === "angle-bracket")
      return kt(this["app"], _0xda70dc, { canCommit: _0x54f662 });
    if (_0xda70dc["_state"] !== this["app"]["doc"]["state"])
      throw Error("模型已变化，请重新预览批量安装");
    if (!_0xda70dc["installable"]["length"])
      return { installed: 0x0, skipped: _0xda70dc["skipped"] };
    let _0x630718 = new Map();
    for (let _0x53b630 of new Set(
      _0xda70dc["installable"]["flatMap"]((_0x2a086d) =>
        [_0x2a086d["catalogId"], _0x2a086d["screwCatalogId"]]["filter"](Boolean),
      ),
    ))
      _0x630718["set"](
        _0x53b630,
        _0x53b630["startsWith"]("user-ob-clip-")
          ? _0x31ee00(_0x53b630["slice"](0xd))
          : _0x53b630 === "user-iso7380-1-m6x20"
            ? _0x1d5437()
            : await this["app"]["catalog"]["load"](_0x53b630),
      );
    let _0x572f3c = [],
      _0x328dab = [];
    for (let _0x459d3d of _0xda70dc["installable"]) {
      let _0x41342c = this["app"]["doc"]["state"]["entities"]["find"](
          (_0x3071ef) => _0x3071ef["id"] === _0x459d3d["srcId"],
        ),
        _0x5e94ec = this["app"]["doc"]["state"]["entities"]["find"](
          (_0x269143) => _0x269143["id"] === _0x459d3d["dstId"],
        ),
        _0x446307 =
          this["app"]["connectionRecipes"]["profiles"][
            this["app"]["doc"]["state"]["definitions"][_0x41342c["componentId"]]["abstractId"]
          ],
        _0x2b87b5 =
          this["app"]["connectionRecipes"]["profiles"][
            this["app"]["doc"]["state"]["definitions"][_0x5e94ec["componentId"]]["abstractId"]
          ],
        _0xf55d2e = _0x446307["holes"]["find"](
          (_0xc10bcd) => _0xc10bcd["key"] === _0x459d3d["holeKey"],
        ),
        _0x883427 = _0x2b87b5["slots"]["find"](
          (_0x108f78) => _0x108f78["key"] === _0x459d3d["slotKey"],
        ),
        _0x3c3881 = _0x446307["slots"]["find"](
          (_0x10a96e) => _0x10a96e["key"] === _0x459d3d["sideSlotKey"],
        ),
        _0x27275b = this["app"]["connectionRecipes"]["bores"][_0x459d3d["boreId"]],
        _0x2bb556 = _0x630718["get"](_0x459d3d["catalogId"]),
        _0x1009e2 = crypto["randomUUID"](),
        _0x12a9e0;
      if (_0x459d3d["kind"] === "internal-anchor") {
        let _0x5ad600 = _0x27275b["normalized"];
        _0x12a9e0 = {
          id: _0x1009e2,
          kind: _0x459d3d["kind"],
          srcEntityId: _0x41342c["id"],
          dstEntityId: _0x5e94ec["id"],
          srcAnchor: {
            end: _0x459d3d["end"],
            holeKey: _0xf55d2e["key"],
            sideSlotKey: _0x3c3881["key"],
            localPoint: _0xf55d2e["localPoint"],
            localAxis: _0xf55d2e["localAxis"],
          },
          dstAnchor: {
            slotKey: _0x883427["key"],
            faceKey: String(_0x883427["faceIndex"]),
            localPoint: _0x883427["localPoint"],
            localNormal: _0x883427["localAxis"],
          },
          catalog: {
            vendor: _0x2bb556["vendor"],
            abstractId: _0x2bb556["abstractId"],
            sku: _0x2bb556["sku"],
            sourceHash: _0x2bb556["sourceHash"],
          },
          placement: { code: _0x459d3d["placementCode"], localMatrix: _0x459d3d["localMatrix"] },
          connectorEntityIds: [],
          hardware: [],
          machining: [
            {
              id: crypto["randomUUID"](),
              ownerEntityId: _0x41342c["id"],
              recipeId: _0x27275b["uid"],
              kind: "crossBlind",
              endAnchor: _0x459d3d["end"],
              localOrigin: [
                _0x3c3881["localPoint"][0x0],
                _0x3c3881["localPoint"][0x1],
                _0x459d3d["end"] ? -_0x5ad600["standoffMm"] : _0x5ad600["standoffMm"],
              ],
              localAxis: _0x3c3881["localAxis"]["map"]((_0x2c6e2e) => -_0x2c6e2e),
              parameters: {
                diameter: _0x5ad600["diameterMm"],
                depth: _0x5ad600["depthMm"],
                secondDiameter: _0x5ad600["value2Mm"],
                secondDepth: _0x5ad600["value3Mm"],
              },
              sourceHash: this["app"]["connectionRecipes"]["sourceHash"],
            },
          ],
        };
      } else {
        if (_0x459d3d["kind"] === "spring-clip") {
          let _0x28bc39 = _0x172a0c[_0x459d3d["series"]],
            _0x29c794 = _0x2b87b5["slots"]["find"](
              (_0x20d952) => _0x20d952["key"] === _0x459d3d["farSlotKey"],
            ),
            _0x238321 = _0x630718["get"](_0x459d3d["screwCatalogId"]),
            _0x44f62a = _0x2324b5[_0x446307["profileGroup"]];
          _0x12a9e0 = {
            id: _0x1009e2,
            kind: "spring-clip",
            assemblyNodeId: _0x459d3d["assemblyNodeId"],
            srcEntityId: _0x41342c["id"],
            dstEntityId: _0x5e94ec["id"],
            srcAnchor: {
              end: _0x459d3d["end"],
              holeKey: _0xf55d2e["key"],
              localPoint: _0xf55d2e["localPoint"],
              localAxis: _0xf55d2e["localAxis"],
            },
            dstAnchor: {
              slotKey: _0x883427["key"],
              faceKey: String(_0x883427["faceIndex"]),
              localPoint: _0x883427["localPoint"],
              localNormal: _0x883427["localAxis"],
            },
            catalog: {
              vendor: _0x2bb556["vendor"],
              abstractId: _0x2bb556["abstractId"],
              sku: _0x2bb556["sku"],
              sourceHash: _0x2bb556["sourceHash"],
            },
            placement: { code: "OB", localMatrix: _0x459d3d["localMatrix"] },
            hardwarePlacement: { screwLocalMatrix: _0x459d3d["screwLocalMatrix"] },
            connectorEntityIds: [],
            hardware: [],
            specification: {
              series: _0x459d3d["series"],
              provenance: "user-specification",
              springSku: _0x28bc39["springSku"],
              screwSku: _0x28bc39["screwSku"],
              screwLengthMm: _0x459d3d["series"] === "2020" ? 0x14 : 0x1e,
              screwDiameterMm: _0x44f62a["thread"] === "M6" ? 0x6 : 0x8,
              farSlotKey: _0x29c794["key"],
              throughDepthMm: _0x459d3d["throughDepthMm"],
              grooveDepthMm: _0x459d3d["grooveDepthMm"],
              seatOffsetMm: _0x459d3d["seatOffsetMm"],
              seatIntervalsMm: _0x459d3d["seatIntervalsMm"],
              lipDepthMm: _0x459d3d["lipDepthMm"],
              headHeightMm: _0x459d3d["headHeightMm"],
              headDiameterMm: _0x459d3d["headDiameterMm"],
              accessDiameterMm: _0x459d3d["accessDiameterMm"],
              accessDiameterProvenance: _0x459d3d["accessDiameterProvenance"],
              engagementMm: _0x459d3d["engagementMm"],
              springDimensions: _0x28bc39["springDimensions"],
            },
            machining: [
              {
                id: crypto["randomUUID"](),
                ownerEntityId: _0x41342c["id"],
                kind: "tapAnnotation",
                end: _0x459d3d["end"] ? "B" : "A",
                holeKey: _0xf55d2e["key"],
                localXY: _0xf55d2e["localPoint"]["slice"](0x0, 0x2),
                thread: _0x44f62a["thread"] === "M6" ? "M6x1.0" : "M8x1.25",
                effectiveDepthMm: 0x3c,
                provenance: "user-specification",
                geometryEffect: "none",
                sourceHash: _0x447ca9,
              },
              {
                id: crypto["randomUUID"](),
                ownerEntityId: _0x5e94ec["id"],
                kind: "accessHole",
                recipeId: "user-access-hole",
                localOrigin: [
                  _0x29c794["localPoint"][0x0],
                  _0x29c794["localPoint"][0x1],
                  xt(_0x41342c, _0x5e94ec, _0x459d3d["end"], _0xf55d2e, _0x883427),
                ],
                localAxis: _0x29c794["localAxis"]["map"]((_0x3696c4) => -_0x3696c4),
                parameters: {
                  diameter: _0x459d3d["accessDiameterMm"],
                  depth: _0x459d3d["throughDepthMm"],
                },
                accessDiameterMm: _0x459d3d["accessDiameterMm"],
                provenance: _0x459d3d["accessDiameterProvenance"],
                geometryEffect: "cut",
                sourceHash: _0x447ca9,
              },
            ],
          };
          let _0x298bf9 = _0x4a13ab(_0x41342c, _0x12a9e0),
            _0x1c360f = new _0x2b8ca0["Vector3"](),
            _0x5767b0 = new _0x2b8ca0["Quaternion"](),
            _0x28c0e6 = new _0x2b8ca0["Vector3"]();
          _0x298bf9["decompose"](_0x1c360f, _0x5767b0, _0x28c0e6);
          let _0x2ebd3d = _0x354e95("component", {
              name: _0x2bb556["name"],
              componentId: _0x2bb556["id"],
              position: _0x1c360f["toArray"](),
              quaternion: _0x5767b0["toArray"](),
              connectionId: _0x1009e2,
              connectionRole: "clip",
            }),
            _0x5ed31c = new _0x2b8ca0["Matrix4"]()
              ["compose"](
                B(_0x41342c["position"]),
                new _0x2b8ca0["Quaternion"](..._0x41342c["quaternion"]),
                new _0x2b8ca0["Vector3"](0x1, 0x1, 0x1),
              )
              ["multiply"](
                new _0x2b8ca0["Matrix4"]()["makeTranslation"](
                  _0xf55d2e["localPoint"][0x0],
                  _0xf55d2e["localPoint"][0x1],
                  (_0x459d3d["end"] ? _0x41342c["length"] : 0x0) + _0xf55d2e["localPoint"][0x2],
                ),
              )
              ["multiply"](new _0x2b8ca0["Matrix4"]()["fromArray"](_0x459d3d["screwLocalMatrix"])),
            _0x50d156 = new _0x2b8ca0["Vector3"](),
            _0x188f14 = new _0x2b8ca0["Quaternion"](),
            _0x5b0841 = new _0x2b8ca0["Vector3"]();
          _0x5ed31c["decompose"](_0x50d156, _0x188f14, _0x5b0841);
          let _0x2732d5 = _0x354e95("component", {
            name: _0x238321["name"],
            componentId: _0x238321["id"],
            position: _0x50d156["toArray"](),
            quaternion: _0x188f14["toArray"](),
            connectionId: _0x1009e2,
            connectionRole: "screw",
          });
          ((_0x12a9e0["connectorEntityIds"] = [_0x2ebd3d["id"], _0x2732d5["id"]]),
            (_0x12a9e0["hardware"] = [
              {
                role: "clip",
                entityId: _0x2ebd3d["id"],
                sku: _0x2bb556["sku"],
                abstractId: _0x2bb556["abstractId"],
              },
              {
                role: "screw",
                entityId: _0x2732d5["id"],
                sku: _0x238321["sku"],
                abstractId: _0x238321["abstractId"],
              },
            ]),
            _0x572f3c["push"](_0x12a9e0),
            _0x328dab["push"](_0x2ebd3d, _0x2732d5));
          continue;
        } else {
          let _0x2044d9 = Object["values"](_0x2324b5)["find"](
              (_0x3307fc) => _0x3307fc["key"] === _0x459d3d["series"],
            ),
            _0x44d652 = _0x2b87b5["slots"]["find"](
              (_0x398f05) => _0x398f05["key"] === _0x459d3d["farSlotKey"],
            );
          _0x12a9e0 = {
            id: _0x1009e2,
            kind: _0x459d3d["kind"],
            srcEntityId: _0x41342c["id"],
            dstEntityId: _0x5e94ec["id"],
            srcAnchor: {
              end: _0x459d3d["end"],
              holeKey: _0xf55d2e["key"],
              localPoint: _0xf55d2e["localPoint"],
              localAxis: _0xf55d2e["localAxis"],
            },
            dstAnchor: {
              slotKey: _0x883427["key"],
              faceKey: String(_0x883427["faceIndex"]),
              localPoint: _0x883427["localPoint"],
              localNormal: _0x883427["localAxis"],
            },
            catalog: {
              vendor: _0x2bb556["vendor"],
              abstractId: _0x2bb556["abstractId"],
              sku: _0x2bb556["sku"],
              sourceHash: _0x2bb556["sourceHash"],
            },
            placement: { code: _0x459d3d["placementCode"], localMatrix: _0x459d3d["localMatrix"] },
            connectorEntityIds: [],
            hardware: [],
            specification: {
              series: _0x2044d9["key"],
              provenance: "user-specification",
              clearanceDiameterMm: _0x2044d9["clearanceDiameterMm"],
              counterboreDiameterMm: _0x2044d9["counterboreDiameterMm"],
              thread: _0x2044d9["thread"],
              tapDepthMm: 0x3c,
              farSlotKey: _0x44d652["key"],
              throughDepthMm: _0x459d3d["throughDepthMm"],
              counterboreDepthMm: _0x459d3d["counterboreDepthMm"],
              engagementMm: _0x459d3d["engagementMm"],
            },
            machining: [
              {
                id: crypto["randomUUID"](),
                ownerEntityId: _0x41342c["id"],
                kind: "tapAnnotation",
                end: _0x459d3d["end"] ? "B" : "A",
                holeKey: _0xf55d2e["key"],
                localXY: _0xf55d2e["localPoint"]["slice"](0x0, 0x2),
                thread: _0x2044d9["thread"] === "M6" ? "M6x1.0" : "M8x1.25",
                effectiveDepthMm: 0x3c,
                provenance: "user-specification",
                geometryEffect: "none",
                sourceHash: _0x447ca9,
              },
              {
                id: crypto["randomUUID"](),
                ownerEntityId: _0x5e94ec["id"],
                kind: "counterbore",
                recipeId: "user-" + _0x2044d9["key"],
                localOrigin: [
                  _0x44d652["localPoint"][0x0],
                  _0x44d652["localPoint"][0x1],
                  xt(_0x41342c, _0x5e94ec, _0x459d3d["end"], _0xf55d2e, _0x883427),
                ],
                localAxis: _0x44d652["localAxis"]["map"]((_0xae26ef) => -_0xae26ef),
                parameters: {
                  diameter: _0x2044d9["clearanceDiameterMm"],
                  depth: _0x459d3d["throughDepthMm"],
                  secondDiameter: _0x2044d9["counterboreDiameterMm"],
                  secondDepth: _0x459d3d["counterboreDepthMm"],
                },
                provenance: "user-specification",
                geometryEffect: "cut",
                sourceHash: _0x447ca9,
              },
            ],
          };
        }
      }
      _0x459d3d["assemblyNodeId"] && (_0x12a9e0["assemblyNodeId"] = _0x459d3d["assemblyNodeId"]);
      let _0xb9201d = _0x4a13ab(_0x41342c, _0x12a9e0),
        _0x350075 = new _0x2b8ca0["Vector3"](),
        _0x5e2e39 = new _0x2b8ca0["Quaternion"](),
        _0x17b970 = new _0x2b8ca0["Vector3"]();
      _0xb9201d["decompose"](_0x350075, _0x5e2e39, _0x17b970);
      let _0x2ae05d = _0x354e95("component", {
        name: _0x2bb556["name"],
        componentId: _0x2bb556["id"],
        position: _0x350075["toArray"](),
        quaternion: _0x5e2e39["toArray"](),
        connectionId: _0x1009e2,
        connectionRole: _0x459d3d["kind"] === "internal-anchor" ? "connector" : "screw",
      });
      ((_0x12a9e0["connectorEntityIds"] = [_0x2ae05d["id"]]),
        _0x459d3d["kind"] === "counterbore-tap" &&
          (_0x12a9e0["hardware"] = [
            {
              role: "screw",
              entityId: _0x2ae05d["id"],
              sku: _0x2bb556["sku"],
              abstractId: _0x2bb556["abstractId"],
            },
          ]));
      let _0x1b5f3f = {
          ...this["app"]["doc"]["state"],
          entities: [...this["app"]["doc"]["state"]["entities"], _0x2ae05d],
          connections: [...this["app"]["doc"]["state"]["connections"], _0x12a9e0],
          definitions: {
            ...this["app"]["doc"]["state"]["definitions"],
            [_0x2bb556["id"]]: _0x2bb556,
          },
        },
        _0x223d23 = _0x2e8686(_0x1b5f3f, _0x12a9e0, this["app"]["connectionRecipes"]);
      if (_0x223d23["state"] !== "valid") throw Error("安装预检失败：" + _0x223d23["reason"]);
      (_0x572f3c["push"](_0x12a9e0), _0x328dab["push"](_0x2ae05d));
    }
    let _0x27cfd6 =
        _0xda70dc["kind"] === "mixed"
          ? (_0xda70dc["nodes"] || [])
              ["filter"](
                (_0x25fc5f) =>
                  _0x25fc5f["state"] === "installable" &&
                  _0x572f3c["some"]((_0x11d890) => _0x11d890["assemblyNodeId"] === _0x25fc5f["id"]),
              )
              ["map"]((_0x3d94ce) => ({
                id: _0x3d94ce["id"],
                profileIds: _0x3d94ce["profileIds"],
                memberConnectionIds: _0x572f3c["filter"](
                  (_0x47b6a1) => _0x47b6a1["assemblyNodeId"] === _0x3d94ce["id"],
                )["map"]((_0x570137) => _0x570137["id"]),
                steps: _0x3d94ce["steps"],
                provenance: "mixed-user-ob:2026-10-26",
              }))
          : [],
      _0x4425a3 = {
        ...this["app"]["doc"]["state"],
        entities: [...this["app"]["doc"]["state"]["entities"], ..._0x328dab],
        connections: [...this["app"]["doc"]["state"]["connections"], ..._0x572f3c],
        assemblyNodes: [...(this["app"]["doc"]["state"]["assemblyNodes"] || []), ..._0x27cfd6],
        definitions: {
          ...this["app"]["doc"]["state"]["definitions"],
          ...Object["fromEntries"](
            [..._0x630718["values"]()]["map"]((_0x886c58) => [_0x886c58["id"], _0x886c58]),
          ),
        },
      };
    for (let _0xa7a426 of _0x572f3c) {
      let _0x50feb0 = _0x1b3bbd(_0x4425a3, _0xa7a426, this["app"]["connectionRecipes"]);
      if (_0x50feb0["state"] !== "valid") throw Error("整体装配预检失败：" + _0x50feb0["reason"]);
    }
    if ((await this["app"]["machining"]["prepareState"](_0x4425a3), !_0x54f662()))
      throw Error("连接件安装会话已关闭，未提交");
    if (_0xda70dc["_state"] !== this["app"]["doc"]["state"])
      throw Error("模型在读取组件或生成加工网格期间发生变化，请重新预览批量安装");
    return (
      this["app"]["doc"]["transact"](
        _0xda70dc["kind"] === "internal-anchor"
          ? "批量安装内置锚栓"
          : _0xda70dc["kind"] === "mixed"
            ? "批量安装混合连接"
            : "批量安装沉孔螺钉与攻丝标注",
        (_0x1750ea) => {
          (Object["assign"](_0x1750ea["definitions"], _0x4425a3["definitions"]),
            _0x1750ea["entities"]["push"](..._0x328dab),
            _0x1750ea["connections"]["push"](..._0x572f3c),
            _0x1750ea["assemblyNodes"]["push"](..._0x27cfd6));
        },
      ),
      {
        installed: _0x572f3c["length"],
        nodesInstalled: _0x27cfd6["length"],
        skipped: _0xda70dc["skipped"],
      }
    );
  }
};
import * as _0x9dbe4f from "three";
var De = new _0x9dbe4f["Vector3"](0x0, 0x0, 0x1),
  ge = (_0x682b47, _0x3818f7) => {
    let _0x4d7b7f = _0x682b47["map"]((_0x88a85d) => _0x88a85d["dot"](_0x3818f7));
    return [Math["min"](..._0x4d7b7f), Math["max"](..._0x4d7b7f)];
  };
function At(_0x57b513, _0x3a9244) {
  let _0x4718b6 = _0x57b513["entities"]["find"]((_0x1ab23a) => _0x1ab23a["id"] === _0x3a9244),
    _0x3c94e9 = _0x57b513["definitions"][_0x4718b6?.["componentId"]],
    _0x5e9267 = Number(String(_0x3c94e9?.["abstractId"] || "")["match"](/^PROF(20|30|40)-/)?.[0x1]),
    _0x43c5ca = _0x3c94e9?.["bounds"] || _0x3c94e9?.["meshData"]?.["bounds"];
  if (
    !_0x4718b6 ||
    _0x4718b6["hidden"] ||
    _0x4718b6["type"] !== "component" ||
    _0x3c94e9?.["kind"] !== "profile" ||
    !_0x5e9267 ||
    !_0x43c5ca ||
    Math["abs"](_0x43c5ca["size"][0x0] - _0x5e9267) > 0.15 ||
    Math["abs"](_0x43c5ca["size"][0x1] - _0x5e9267) > 0.15
  )
    throw Error("请选择可见的\x202020、3030\x20或\x204040\x20方形立柱");
  let _0x3854e6 = _0x4859fe(_0x4718b6, _0x3c94e9);
  if (Math["abs"](_0x3854e6["axis"]["dot"](De)) < 0.999) throw Error("柜门须选择两根竖直立柱");
  return {
    entity: _0x4718b6,
    frame: _0x3854e6,
    corners: [
      ..._0x2abe98(_0x4718b6, _0x3c94e9, 0x0, _0x3854e6),
      ..._0x2abe98(_0x4718b6, _0x3c94e9, 0x1, _0x3854e6),
    ],
  };
}
function Tt(_0x33779d, _0x58c711, _0x243f3, _0xf98a6f, _0xe588a3, _0x1e90e7 = 0x0) {
  if (_0x58c711 === _0x243f3) throw Error("请选择两根不同的前立柱");
  let _0x26b061 = At(_0x33779d, _0x58c711),
    _0x4ac34d = At(_0x33779d, _0x243f3),
    _0x1d1819 = new _0x9dbe4f["Vector3"](..._0xf98a6f);
  if (!_0x1d1819["toArray"]()["every"](Number["isFinite"])) throw Error("门体放置点无效");
  let _0x46ab34 = _0x4ac34d["frame"]["start"]
    ["clone"]()
    ["add"](_0x4ac34d["frame"]["end"])
    ["sub"](_0x26b061["frame"]["start"])
    ["sub"](_0x26b061["frame"]["end"])
    ["setZ"](0x0)
    ["normalize"]();
  if (_0x46ab34["lengthSq"]() < 0.99) throw Error("两根立柱须分居门洞左右两侧");
  let _0x21f363 = De["clone"]()["cross"](_0x46ab34),
    _0x4d554c = ge(_0x26b061["corners"], _0x21f363),
    _0x3e804b = (_0x4d554c[0x0] + _0x4d554c[0x1]) / 0x2;
  _0x1d1819["dot"](_0x21f363) > _0x3e804b && (_0x46ab34["negate"](), _0x21f363["negate"]());
  let [_0x2ff1d0, _0x6c2e1b] =
      _0x26b061["frame"]["start"]["dot"](_0x46ab34) < _0x4ac34d["frame"]["start"]["dot"](_0x46ab34)
        ? [_0x26b061, _0x4ac34d]
        : [_0x4ac34d, _0x26b061],
    _0x29ad23 = ge(_0x2ff1d0["corners"], _0x46ab34),
    _0x5741f1 = ge(_0x6c2e1b["corners"], _0x46ab34),
    _0x4ca174 = _0x5741f1[0x0] - _0x29ad23[0x1];
  for (let _0x3a6d6a of [_0x2ff1d0, _0x6c2e1b]) {
    let _0x448436 = new _0x9dbe4f["Vector3"](0x1, 0x0, 0x0)["applyQuaternion"](
        _0x3a6d6a["frame"]["q"],
      ),
      _0x335d36 = new _0x9dbe4f["Vector3"](0x0, 0x1, 0x0)["applyQuaternion"](
        _0x3a6d6a["frame"]["q"],
      );
    if (
      Math["max"](
        Math["abs"](_0x448436["dot"](_0x46ab34)),
        Math["abs"](_0x335d36["dot"](_0x46ab34)),
      ) < 0.999 ||
      Math["max"](
        Math["abs"](_0x448436["dot"](_0x21f363)),
        Math["abs"](_0x335d36["dot"](_0x21f363)),
      ) < 0.999
    )
      throw Error("两根立柱的截面槽面须与门洞宽向和前脸对齐");
  }
  if (_0x4ca174 < 0x96 || _0x4ca174 > 0x7d0)
    throw Error("两根立柱之间的净宽不在\x20150—2000\x20mm\x20范围内");
  let _0x48d316 = ge(_0x2ff1d0["corners"], _0x21f363),
    _0x435be2 = ge(_0x6c2e1b["corners"], _0x21f363);
  if (Math["abs"](_0x48d316[0x0] - _0x435be2[0x0]) > 0.5) throw Error("两根立柱的柜前外脸不齐");
  let _0x5dd706 = ge(_0x2ff1d0["corners"], De),
    _0x2d3486 = ge(_0x6c2e1b["corners"], De),
    _0x9d3f94 = Math["round"](_0x1d1819["z"] * 0x2) / 0x2;
  if (
    _0x9d3f94 < Math["max"](_0x5dd706[0x0], _0x2d3486[0x0]) - 0.5 ||
    _0x9d3f94 + _0xe588a3 > Math["min"](_0x5dd706[0x1], _0x2d3486[0x1]) + 0.5
  )
    throw Error("所设门洞高度超出两根立柱共同覆盖范围");
  let _0x35e89f = _0x46ab34["clone"]()
      ["multiplyScalar"](_0x29ad23[0x1])
      ["addScaledVector"](_0x21f363, _0x48d316[0x0] + _0x1e90e7)
      ["setZ"](_0x9d3f94),
    _0x4ac48b = new _0x9dbe4f["Quaternion"]()["setFromRotationMatrix"](
      new _0x9dbe4f["Matrix4"]()["makeBasis"](_0x46ab34, _0x21f363, De),
    );
  return {
    openingWidth: Math["round"](_0x4ca174 * 0x2) / 0x2,
    position: _0x35e89f["toArray"](),
    quaternion: _0x4ac48b["toArray"](),
    mount: {
      leftPostId: _0x2ff1d0["entity"]["id"],
      rightPostId: _0x6c2e1b["entity"]["id"],
      bottomZ: _0x9d3f94,
      front: "clicked-face",
    },
  };
}
function hn(_0x5181e8, _0x3719f7) {
  let _0x558ea3 = _0x5181e8["definitions"][_0x3719f7?.["componentId"]]?.["doorSpec"],
    _0x3bf18f = _0x3719f7?.["mount"];
  if (_0x558ea3?.["version"] === 0x2) {
    if (
      _0x3bf18f?.["version"] !== 0x2 ||
      !_0x3bf18f["apertureId"] ||
      !Array["isArray"](_0x3bf18f["profileIds"]) ||
      _0x3bf18f["profileIds"]["length"] !== 0x4 ||
      !Array["isArray"](_0x3bf18f["sourceTransforms"]) ||
      _0x3bf18f["sourceTransforms"]["length"] !== 0x4 ||
      !Array["isArray"](_0x3bf18f["doorPosition"]) ||
      !Array["isArray"](_0x3bf18f["doorQuaternion"]) ||
      (_0x3bf18f["bottomDatum"] === "post-ends") != (_0x3bf18f["profileIds"][0x0] === null) ||
      (_0x3bf18f["bottomDatum"] === "post-ends" && _0x3bf18f["mounts"]?.["bottom"] !== "inset") ||
      _0x3bf18f["profileIds"]
        ["slice"](0x1)
        ["some"]((_0x40dad3) => typeof _0x40dad3 != "string" || !_0x40dad3)
    )
      return { installed: !0x1, reason: "门洞绑定数据缺失" };
    if (
      new _0x9dbe4f["Vector3"](..._0x3719f7["position"])["distanceTo"](
        new _0x9dbe4f["Vector3"](..._0x3bf18f["doorPosition"]),
      ) > 0.5 ||
      new _0x9dbe4f["Quaternion"](..._0x3719f7["quaternion"])["angleTo"](
        new _0x9dbe4f["Quaternion"](..._0x3bf18f["doorQuaternion"]),
      ) > 0.001
    )
      return { installed: !0x1, reason: "门体位置已变化，请重新放置门体" };
    for (let _0x3ac4f2 = 0x0; _0x3ac4f2 < 0x4; _0x3ac4f2++) {
      if (_0x3ac4f2 === 0x0 && _0x3bf18f["bottomDatum"] === "post-ends") continue;
      let _0xf8f6a7 = _0x5181e8["entities"]["find"](
        (_0x3eba26) => _0x3eba26["id"] === _0x3bf18f["profileIds"][_0x3ac4f2],
      );
      if (!_0xf8f6a7 || _0xf8f6a7["hidden"])
        return { installed: !0x1, reason: "门洞边框已删除或隐藏，请重新放置门体" };
    }
    return {
      installed: !0x0,
      previewOnly: !!_0x3bf18f["previewOnly"],
      reason: _0x3bf18f["previewOnly"]
        ? "超过双扇且无中立柱，中间门扇合页缺少固定宿主，仅供排布预览"
        : "",
    };
  }
  if (!_0x558ea3 || !_0x3bf18f?.["leftPostId"] || !_0x3bf18f?.["rightPostId"])
    return { installed: !0x1, reason: "缺少两根前立柱绑定" };
  try {
    let _0x8e22f0 =
        _0x558ea3["kind"] === "wood"
          ? _0x558ea3["thickness"] / 0x2
          : Number(_0x558ea3["series"]["slice"](0x0, 0x2)),
      _0x25e628 = new _0x9dbe4f["Quaternion"](..._0x3719f7["quaternion"]),
      _0xa0c660 = new _0x9dbe4f["Vector3"](..._0x3719f7["position"])["addScaledVector"](
        new _0x9dbe4f["Vector3"](0x0, 0x1, 0x0)["applyQuaternion"](_0x25e628),
        -_0x8e22f0,
      ),
      _0x443f88 = Tt(
        _0x5181e8,
        _0x3bf18f["leftPostId"],
        _0x3bf18f["rightPostId"],
        _0xa0c660["toArray"](),
        _0x558ea3["openingHeight"],
        _0x8e22f0,
      ),
      _0x2ecc93 = new _0x9dbe4f["Vector3"](..._0x443f88["position"])["distanceTo"](
        new _0x9dbe4f["Vector3"](..._0x3719f7["position"]),
      ),
      _0x457ae7 = new _0x9dbe4f["Quaternion"](..._0x443f88["quaternion"])["angleTo"](_0x25e628);
    return _0x443f88["openingWidth"] !== _0x558ea3["openingWidth"] ||
      _0x2ecc93 > 0.5 ||
      _0x457ae7 > 0.001
      ? { installed: !0x1, reason: "柜架或门体位置已变化，请重新放置门体" }
      : { installed: !0x0, reason: "" };
  } catch (_0xc9d81c) {
    return { installed: !0x1, reason: _0xc9d81c["message"] };
  }
}
import * as _0x4e61da from "three";
var ye = (_0x2c89dc) => Math["round"](_0x2c89dc * 0x2),
  se = (_0x12b5da) => _0x12b5da / 0x2,
  Ct = ["full", "half", "inset"],
  ve = (_0x18558c) => new _0x4e61da["Vector3"](..._0x18558c);
function Ot(_0x45ef78, _0x130ec9) {
  let {
      kind: _0x308ae5,
      series: _0x51991e,
      infill: _0x299a8d,
      thickness: _0x1584be,
      infillThickness: _0x1dadb1,
      joinery: _0x37e288,
    } = _0x130ec9 || {},
    _0x408a65 = Number(_0x130ec9?.["count"] ?? 0x1),
    _0x4e0f39 = Number(_0x130ec9?.["gap"] ?? 0x2),
    _0x503bc2 = Number(_0x130ec9?.["reveal"] ?? 0x2),
    _0x487179 = Number(_0x130ec9?.["outwardOffset"] ?? 0x0),
    _0x2a9ba0 = {
      left: "inset",
      right: "inset",
      top: "inset",
      bottom: "inset",
      ..._0x130ec9?.["mounts"],
    };
  if (
    !_0x45ef78?.["id"] ||
    !Array["isArray"](_0x45ef78["inner"]) ||
    _0x45ef78["inner"]["length"] !== 0x4 ||
    !Array["isArray"](_0x45ef78["outer"]) ||
    _0x45ef78["outer"]["length"] !== 0x4 ||
    !_0x45ef78["axes"] ||
    !Array["isArray"](_0x45ef78["position"]) ||
    !Array["isArray"](_0x45ef78["profileIds"]) ||
    _0x45ef78["profileIds"]["length"] !== 0x4
  )
    throw Error("门洞数据无效");
  if (!Number["isInteger"](_0x408a65) || _0x408a65 < 0x1 || _0x408a65 > 0x14)
    throw Error("门扇数量须为\x201—20");
  if (
    ![_0x4e0f39, _0x503bc2, _0x487179]["every"](Number["isFinite"]) ||
    _0x4e0f39 < 0x0 ||
    _0x4e0f39 > 0x14 ||
    _0x503bc2 < 0x0 ||
    _0x503bc2 > 0x14 ||
    _0x487179 < 0x0 ||
    _0x487179 > 0x64 ||
    [_0x4e0f39, _0x503bc2, _0x487179]["some"](
      (_0x1ed7d5) => _0x1ed7d5 * 0x2 !== Math["round"](_0x1ed7d5 * 0x2),
    )
  )
    throw Error("门缝、外边留缝和外移量须为\x200.5\x20mm\x20精度");
  if (Object["values"](_0x2a9ba0)["some"]((_0x47e5a4) => !Ct["includes"](_0x47e5a4)))
    throw Error("门扇盖合方式无效");
  if (_0x308ae5 === "aluminum") {
    for (let _0x30271a of ["left", "right", "top", "bottom"]) _0x2a9ba0[_0x30271a] = "inset";
  }
  if (_0x45ef78["bottomDatum"] === "post-ends" && _0x2a9ba0["bottom"] !== "inset")
    throw Error("无底横梁门洞的下边只能内嵌留缝");
  for (let _0x247b18 of ["left", "right", "top", "bottom"])
    _0x45ef78["sharedSides"]?.[_0x247b18] &&
      _0x2a9ba0[_0x247b18] === "full" &&
      (_0x2a9ba0[_0x247b18] = "half");
  let _0x254756 = ve(_0x45ef78["axes"]["u"]),
    _0x570c7a = ve(_0x45ef78["axes"]["v"]),
    _0x2073a5 = ve(_0x45ef78["axes"]["n"]);
  if (
    [_0x254756, _0x570c7a, _0x2073a5]["some"](
      (_0x57cf14) => Math["abs"](_0x57cf14["length"]() - 0x1) > 0.00001,
    ) ||
    Math["abs"](_0x254756["dot"](_0x570c7a)) > 0.00001 ||
    Math["abs"](_0x254756["dot"](_0x2073a5)) > 0.00001 ||
    Math["abs"](_0x570c7a["dot"](_0x2073a5)) > 0.00001 ||
    _0x254756["clone"]()["cross"](_0x570c7a)["dot"](_0x2073a5) < 0.999
  )
    throw Error("门洞方向无效");
  let _0x4cb29c = _0x45ef78["inner"]["map"](ye),
    _0x195ea5 = _0x45ef78["outer"]["map"](ye),
    _0x44444c = ye(_0x4e0f39),
    _0x5fa66 = ye(_0x503bc2),
    _0x47c725 = _0x45ef78["borderWidths"] || {},
    _0xa18c69 = (_0x534321, _0x1225d6, _0x53cf4d, _0x30d621) => {
      if (_0x2a9ba0[_0x534321] === "inset") return _0x1225d6 + _0x30d621 * _0x5fa66;
      if (_0x2a9ba0[_0x534321] === "full") return _0x53cf4d + _0x30d621 * _0x5fa66;
      let _0x1f354d = _0x47c725[_0x534321];
      if (!Number["isFinite"](_0x1f354d) || _0x1f354d < 0x0) throw Error("半盖需要实测边框宽度");
      let _0x5184e4 =
        ye(_0x1f354d) - (_0x45ef78["sharedSides"]?.[_0x534321] ? _0x44444c : _0x5fa66);
      return (
        _0x1225d6 -
        _0x30d621 *
          (_0x30d621 > 0x0 ? Math["ceil"](_0x5184e4 / 0x2) : Math["floor"](_0x5184e4 / 0x2))
      );
    },
    _0x43eecb = _0xa18c69("left", _0x4cb29c[0x0], _0x195ea5[0x0], 0x1),
    _0x4f2454 = _0xa18c69("right", _0x4cb29c[0x1], _0x195ea5[0x1], -0x1),
    _0x22b67e = _0xa18c69("bottom", _0x4cb29c[0x2], _0x195ea5[0x2], 0x1),
    _0x2e4f75 = _0xa18c69("top", _0x4cb29c[0x3], _0x195ea5[0x3], -0x1),
    _0x2fad8e = _0x130ec9?.["leafHeight"];
  if (
    _0x2fad8e !== void 0x0 &&
    (!Number["isFinite"](_0x2fad8e) || _0x2fad8e * 0x2 !== Math["round"](_0x2fad8e * 0x2))
  )
    throw Error("门扇高度须为\x200.5\x20mm\x20精度");
  let _0x259b94 = _0x2fad8e === void 0x0 ? _0x22b67e : _0x2e4f75 - ye(_0x2fad8e);
  if (![_0x43eecb, _0x4f2454, _0x259b94, _0x2e4f75]["every"](Number["isInteger"]))
    throw Error("半盖与门缝组合不在\x200.5\x20mm\x20网格上");
  let _0x5d5ae0 = _0x4f2454 - _0x43eecb,
    _0x1bba90 = _0x2e4f75 - _0x259b94,
    _0x3c08b2 = _0x5d5ae0 - (_0x408a65 - 0x1) * _0x44444c;
  if (
    _0x5d5ae0 <= 0x0 ||
    _0x1bba90 < 0x64 ||
    _0x259b94 < _0x22b67e ||
    _0x3c08b2 < _0x408a65 * 0x32 * 0x2
  )
    throw Error("门扇尺寸不足或高度超出门洞，请减少扇数或调整盖合/门缝");
  let _0x3df417 = Array(_0x408a65)["fill"](Math["floor"](_0x3c08b2 / _0x408a65));
  for (
    let _0x56a62c = _0x3c08b2 % _0x408a65, _0x3828d3 = 0x0;
    _0x56a62c > 0x0;
    _0x56a62c--, _0x3828d3++
  )
    _0x3df417[
      Math["floor"]((_0x408a65 - 0x1) / 0x2) +
        (_0x3828d3 % 0x2 ? Math["ceil"](_0x3828d3 / 0x2) : -Math["floor"](_0x3828d3 / 0x2))
    ]++;
  let _0x2c2ed1 =
    _0x130ec9["hingeSides"] ||
    Array["from"]({ length: _0x408a65 }, (_0x36c4e1, _0x9a2d25) =>
      _0x9a2d25 < _0x408a65 / 0x2 ? "left" : "right",
    );
  if (
    !Array["isArray"](_0x2c2ed1) ||
    _0x2c2ed1["length"] !== _0x408a65 ||
    _0x2c2ed1["some"]((_0x5141cb) => !["left", "right", "bottom", "top"]["includes"](_0x5141cb))
  )
    throw Error("每扇开门方向无效");
  let _0x40a8ce = _0x2c2ed1["map"](
      (_0x4e73a9, _0x122197) =>
        _0x408a65 > 0x1 &&
        (_0x4e73a9 === "left"
          ? _0x122197 > 0x0
          : _0x4e73a9 === "right"
            ? _0x122197 < _0x408a65 - 0x1
            : !0x1),
    ),
    _0x5bad10 = _0x40a8ce["some"](Boolean),
    _0x10ae25 = _0x5bad10 ? "门扇合页位于扇间缝且无固定立柱，仅供排布与开合预览。" : "",
    _0x3977b8 = new _0x4e61da["Quaternion"]()["setFromRotationMatrix"](
      new _0x4e61da["Matrix4"]()["makeBasis"](
        _0x254756,
        _0x2073a5["clone"]()["negate"](),
        _0x570c7a,
      ),
    ),
    _0x5ec9ee = ve(_0x45ef78["position"]),
    _0x18c833 = {},
    _0x55c7b6 = [],
    _0x313ff1 = [],
    _0x25e735 = _0x43eecb;
  for (let _0x2d9446 = 0x0; _0x2d9446 < _0x408a65; _0x2d9446++) {
    let _0x42285d = se(_0x3df417[_0x2d9446]),
      _0x56b01c = se(_0x1bba90),
      _0x18c31f = _0x2c2ed1[_0x2d9446],
      _0x52b8e4 = _0x511337({
        version: 0x2,
        kind: _0x308ae5,
        series: _0x51991e,
        infill: _0x299a8d,
        thickness: _0x1584be,
        infillThickness: _0x1dadb1,
        joinery: _0x37e288,
        hingeSide: _0x18c31f,
        leafWidth: _0x42285d,
        leafHeight: _0x56b01c,
      });
    Object["assign"](_0x18c833, _0x52b8e4["definitions"]);
    let _0x43f354 = _0x52b8e4["definitions"][_0x52b8e4["entities"][0x0]["componentId"]],
      _0x390b9b = Object["values"](_0x2a9ba0)["some"]((_0x2d5fb8) => _0x2d5fb8 !== "inset"),
      _0x2d4a7d = _0x390b9b ? _0x43f354["bounds"]["max"][0x1] : _0x43f354["bounds"]["min"][0x1],
      _0x21c8c8 = _0x5ec9ee["clone"]()
        ["addScaledVector"](_0x254756, se(_0x25e735 - _0x4cb29c[0x0]))
        ["addScaledVector"](_0x570c7a, se(_0x259b94 - _0x4cb29c[0x2]))
        ["addScaledVector"](_0x2073a5, _0x487179 + _0x2d4a7d)
        ["toArray"](),
      _0x34d8fd = new _0x4e61da["Matrix4"]()["compose"](
        ve(_0x21c8c8),
        _0x3977b8,
        new _0x4e61da["Vector3"](0x1, 0x1, 0x1),
      ),
      _0xeab507 = [];
    for (let _0xc46684 of [_0x43f354["bounds"]["min"][0x0], _0x43f354["bounds"]["max"][0x0]])
      for (let _0x21d677 of [_0x43f354["bounds"]["min"][0x1], _0x43f354["bounds"]["max"][0x1]])
        for (let _0x205ea9 of [_0x43f354["bounds"]["min"][0x2], _0x43f354["bounds"]["max"][0x2]])
          _0xeab507["push"](
            new _0x4e61da["Vector3"](_0xc46684, _0x21d677, _0x205ea9)["applyMatrix4"](_0x34d8fd),
          );
    let _0x8df08a = (_0x50cc1d) => {
        let _0x19452e = _0xeab507["map"]((_0x5caeb4) => _0x5caeb4["dot"](_0x50cc1d));
        return [Math["min"](..._0x19452e), Math["max"](..._0x19452e)];
      },
      _0x12d442 = { u: _0x8df08a(_0x254756), v: _0x8df08a(_0x570c7a), n: _0x8df08a(_0x2073a5) },
      _0x5eaf60 = (_0x3d2fb1, _0x2c376f) =>
        Math["min"](_0x3d2fb1[0x1], _0x2c376f[0x1]) - Math["max"](_0x3d2fb1[0x0], _0x2c376f[0x0]),
      _0x471d7a = _0x45ef78["obstacles"]?.["find"](
        (_0x4dead6) =>
          _0x5eaf60(_0x12d442["u"], _0x4dead6["u"]) > 0.1 &&
          _0x5eaf60(_0x12d442["v"], _0x4dead6["v"]) > 0.1 &&
          _0x5eaf60(_0x12d442["n"], _0x4dead6["n"]) > 0.1,
      );
    if (_0x471d7a)
      throw Error(
        "门扇与内退型材\x20" + _0x471d7a["id"] + "\x20实际占位相交；请调整门厚或型材位置",
      );
    let _0x52bc2a = {
      version: 0x2,
      apertureId: _0x45ef78["id"],
      profileIds: [..._0x45ef78["profileIds"]],
      sourceTransforms: _0x45ef78["sourceTransforms"]?.["map"]((_0x2d6fb9) =>
        _0x2d6fb9 ? structuredClone(_0x2d6fb9) : null,
      ),
      ...(_0x45ef78["bottomDatum"] ? { bottomDatum: _0x45ef78["bottomDatum"] } : {}),
      openingInner: [..._0x45ef78["inner"]],
      openingOuter: [..._0x45ef78["outer"]],
      frontPlane: _0x45ef78["plane"],
      axes: _0x45ef78["axes"],
      mounts: { ..._0x2a9ba0 },
      gap: _0x4e0f39,
      reveal: _0x503bc2,
      outwardOffset: _0x487179,
      leafIndex: _0x2d9446,
      leafCount: _0x408a65,
      previewOnly: _0x40a8ce[_0x2d9446],
      doorPosition: [..._0x21c8c8],
      doorQuaternion: _0x3977b8["toArray"](),
    };
    (_0x55c7b6["push"]({
      ..._0x52b8e4["entities"][0x0],
      position: _0x21c8c8,
      quaternion: _0x3977b8["toArray"](),
      mount: _0x52bc2a,
    }),
      _0x313ff1["push"]({
        index: _0x2d9446,
        left: se(_0x25e735),
        right: se(_0x25e735 + _0x3df417[_0x2d9446]),
        width: _0x42285d,
        height: _0x56b01c,
        hingeSide: _0x18c31f,
      }),
      (_0x25e735 += _0x3df417[_0x2d9446] + _0x44444c));
  }
  return {
    entities: _0x55c7b6,
    definitions: _0x18c833,
    dimensions: { width: se(_0x5d5ae0), height: se(_0x1bba90), gap: _0x4e0f39, count: _0x408a65 },
    layout: {
      apertureId: _0x45ef78["id"],
      left: se(_0x43eecb),
      right: se(_0x4f2454),
      bottom: se(_0x259b94),
      top: se(_0x2e4f75),
      leaves: _0x313ff1,
      previewOnly: _0x5bad10,
      note: _0x10ae25,
    },
  };
}
function bn(_0x2ccd34, _0x1a4d1c, _0x1438e6) {
  if (!Array["isArray"](_0x2ccd34) || !_0x2ccd34["length"]) throw Error("没有可排布的门洞");
  let _0x266e85 = _0x2ccd34["find"](
    (_0x360daf) =>
      _0x360daf["id"] === (typeof _0x1a4d1c == "string" ? _0x1a4d1c : _0x1a4d1c?.["id"]),
  );
  if (!_0x266e85) throw Error("所选门洞不在当前候选中");
  let _0x606411 = (_0x38eaf5) =>
      _0x38eaf5 !== _0x266e85 &&
      Math["abs"](_0x38eaf5["plane"] - _0x266e85["plane"]) <= 0.5 &&
      ["u", "v", "n"]["every"]((_0x1a1427) =>
        _0x38eaf5["axes"]?.[_0x1a1427]?.["every"](
          (_0x38d6f9, _0x251e3e) =>
            Math["abs"](_0x38d6f9 - _0x266e85["axes"][_0x1a1427][_0x251e3e]) < 0.001,
        ),
      ) &&
      Math["abs"](_0x38eaf5["inner"][0x2] - _0x266e85["inner"][0x2]) <= 0.5 &&
      Math["abs"](_0x38eaf5["inner"][0x3] - _0x266e85["inner"][0x3]) <= 0.5,
    _0x53d349 = [_0x266e85],
    _0x26865f = new Set([_0x266e85["id"]]);
  for (let [_0x768f2d, _0xaa7b0] of [
    ["left", "unshift"],
    ["right", "push"],
  ]) {
    let _0x11c196 = _0x266e85;
    for (;;) {
      let _0x1daf1f = _0x768f2d === "left" ? 0x3 : 0x1,
        _0x20b687 = _0x768f2d === "left" ? 0x1 : 0x3,
        _0x18863c = _0x2ccd34["find"](
          (_0x12924f) =>
            !_0x26865f["has"](_0x12924f["id"]) &&
            _0x606411(_0x12924f) &&
            _0x11c196["profileIds"][_0x1daf1f] === _0x12924f["profileIds"][_0x20b687] &&
            ((_0x768f2d === "left" && _0x12924f["inner"][0x1] < _0x11c196["inner"][0x0]) ||
              (_0x768f2d === "right" && _0x12924f["inner"][0x0] > _0x11c196["inner"][0x1])),
        );
      if (!_0x18863c) break;
      (_0x53d349[_0xaa7b0](_0x18863c), _0x26865f["add"](_0x18863c["id"]), (_0x11c196 = _0x18863c));
    }
  }
  let _0x54f87a = Number(_0x1438e6?.["count"] ?? 0x1);
  if (!Number["isInteger"](_0x54f87a) || _0x54f87a < _0x53d349["length"] || _0x54f87a > 0x14)
    throw Error(
      "同排\x20" +
        _0x53d349["length"] +
        "\x20格至少需要\x20" +
        _0x53d349["length"] +
        "\x20扇，最多\x2020\x20扇",
    );
  let _0x2e2217 = _0x53d349["map"]((_0x931930) => ye(_0x931930["openingWidth"])),
    _0x3b680b = _0x2e2217["reduce"]((_0x433373, _0x2a0fe8) => _0x433373 + _0x2a0fe8, 0x0),
    _0x19259c = _0x54f87a - _0x53d349["length"],
    _0x29f060 = _0x2e2217["map"]((_0x5eb8ac) => (_0x19259c * _0x5eb8ac) / _0x3b680b),
    _0x360eb9 = _0x29f060["map"]((_0x10eddf) => 0x1 + Math["floor"](_0x10eddf));
  for (
    let _0x27a3c7 =
      _0x54f87a - _0x360eb9["reduce"]((_0x519fb5, _0x49fc74) => _0x519fb5 + _0x49fc74, 0x0);
    _0x27a3c7 > 0x0;
    _0x27a3c7--
  ) {
    let _0x13ef4e = _0x29f060["map"]((_0x1ffa58, _0x58230e) => ({
      i: _0x58230e,
      remainder: _0x1ffa58 - Math["floor"](_0x1ffa58),
      width: _0x2e2217[_0x58230e],
    }))
      ["filter"](
        (_0x287123) => _0x360eb9[_0x287123["i"]] === 0x1 + Math["floor"](_0x29f060[_0x287123["i"]]),
      )
      ["sort"](
        (_0x52b5c5, _0x887819) =>
          _0x887819["remainder"] - _0x52b5c5["remainder"] ||
          _0x887819["width"] - _0x52b5c5["width"] ||
          _0x52b5c5["i"] - _0x887819["i"],
      )[0x0]["i"];
    _0x360eb9[_0x13ef4e]++;
  }
  if (
    _0x1438e6?.["hingeSides"] &&
    (!Array["isArray"](_0x1438e6["hingeSides"]) || _0x1438e6["hingeSides"]["length"] !== _0x54f87a)
  )
    throw Error("每扇开门方向数量与总扇数不符");
  let _0x44c146 = [],
    _0x42c0d9 = {},
    _0x184b04 = [],
    _0x31d75a = [],
    _0x44b951 = 0x0;
  for (let _0xcecd81 = 0x0; _0xcecd81 < _0x53d349["length"]; _0xcecd81++) {
    let _0x3b176d = _0x53d349[_0xcecd81],
      _0x7c28c9 = {
        ..._0x3b176d["sharedSides"],
        left: _0xcecd81 > 0x0 || _0x3b176d["sharedSides"]?.["left"],
        right: _0xcecd81 < _0x53d349["length"] - 0x1 || _0x3b176d["sharedSides"]?.["right"],
      },
      _0x4cc83d = Ot(
        { ..._0x3b176d, sharedSides: _0x7c28c9 },
        {
          ..._0x1438e6,
          count: _0x360eb9[_0xcecd81],
          hingeSides: _0x1438e6?.["hingeSides"]?.["slice"](
            _0x44b951,
            _0x44b951 + _0x360eb9[_0xcecd81],
          ),
        },
      );
    (_0x44c146["push"](..._0x4cc83d["entities"]),
      Object["assign"](_0x42c0d9, _0x4cc83d["definitions"]),
      _0x184b04["push"]({ ..._0x4cc83d["layout"], count: _0x360eb9[_0xcecd81] }),
      _0x31d75a["push"](
        ..._0x4cc83d["layout"]["leaves"]["map"]((_0x1a297c) => ({
          ..._0x1a297c,
          apertureId: _0x3b176d["id"],
        })),
      ),
      (_0x44b951 += _0x360eb9[_0xcecd81]));
  }
  let _0x4b927c = [
    ...new Set(_0x184b04["map"]((_0x4b616c) => _0x4b616c["note"])["filter"](Boolean)),
  ];
  return {
    entities: _0x44c146,
    definitions: _0x42c0d9,
    dimensions: { count: _0x54f87a, bays: _0x53d349["length"], gap: _0x1438e6?.["gap"] ?? 0x2 },
    layout: {
      apertureIds: _0x53d349["map"]((_0x1baa6e) => _0x1baa6e["id"]),
      bays: _0x184b04,
      leaves: _0x31d75a,
      previewOnly: _0x184b04["some"]((_0x3492c7) => _0x3492c7["previewOnly"]),
      note: _0x4b927c["join"]("\x20"),
    },
  };
}
export { hn as a, bt as b, Kt as c, Vt as d, Ot as e, bn as f, Mt as g };
