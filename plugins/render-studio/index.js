import "../../dist/chunks/chunk-IKMDM3HU.js";
import * as _0x1c775b from "three";
import { OrbitControls as _0xa0a90 } from "three/addons/controls/OrbitControls.js";
import { GLTFExporter as _0x2579b2 } from "three/addons/exporters/GLTFExporter.js";
import * as _0x24b998 from "three";
var Le = Object["freeze"]([
  { id: "keep", label: "保持模型原色" },
  {
    id: "anodized-silver",
    label: "阳极氧化银（喷砂）",
    color: "#dfe3e8",
    metalness: 0.9,
    roughness: 0.28,
  },
  { id: "brushed-silver", label: "拉丝银", color: "#e6eaee", metalness: 0.94, roughness: 0.2 },
  { id: "matte-black", label: "磨砂黑阳极", color: "#22262b", metalness: 0.84, roughness: 0.32 },
  { id: "gunmetal", label: "枪灰阳极", color: "#535a63", metalness: 0.88, roughness: 0.26 },
  { id: "champagne", label: "香槟金阳极", color: "#d4c3a3", metalness: 0.9, roughness: 0.25 },
  { id: "cream-white", label: "奶白烤漆", color: "#f1eee8", metalness: 0.08, roughness: 0.32 },
]);
import * as _0x27b78f from "three";
import { BufferGeometry as _0x3e5750 } from "three";
import { Box3 as _0x4d70c2 } from "three";
import { Box3 as _0x57033e } from "three";
import { Box3 as _0x333808, Matrix4 as _0x1884d7 } from "three";
import { Box3 as _0x35e868 } from "three";
import { BufferAttribute as _0xcb2c2a } from "three";
import {
  BufferAttribute as _0x515609,
  FrontSide as _0x718654,
  Ray as _0x56aa0d,
  Vector3 as _0x53c215,
  Matrix4 as _0x2d3e6b,
} from "three";
import { Vector3 as _0x1364f1, Matrix4 as _0x56b439, Line3 as _0x4981fd } from "three";
import { Vector3 as _0x2753b1 } from "three";
import {
  Triangle as _0xee0834,
  Vector3 as _0x3756a3,
  Vector2 as _0x9a156,
  Line3 as _0x12194d,
  Plane as _0x16dcb7,
} from "three";
import {
  Vector3 as _0x21a057,
  Vector2 as _0x45f287,
  Plane as _0x5cd17f,
  Line3 as _0x4a6c58,
} from "three";
import { Vector3 as _0x294c11 } from "three";
import {
  Vector3 as _0x1494d1,
  Vector2 as _0x1466c0,
  Triangle as _0x2bf35f,
  DoubleSide as _0x4e25f1,
  BackSide as _0x1073ab,
  REVISION as _0x137369,
} from "three";
import "three";
import { Box3 as _0x561470, Matrix4 as _0x2db642 } from "three";
import { Matrix4 as _0x14a8a5, Vector3 as _0x263f08 } from "three";
import { Box3 as _0x483fc6, Matrix4 as _0x1e8cc7 } from "three";
import { Matrix4 as _0x481e5c, Vector3 as _0x495b97 } from "three";
import {
  DataTexture as _0x2d9e1e,
  FloatType as _0x206e39,
  UnsignedIntType as _0x11ee68,
  RGBAFormat as _0x6f0ee,
  RGIntegerFormat as _0x43481f,
  NearestFilter as _0x1208fb,
  BufferAttribute as _0x22a97b,
} from "three";
import {
  DataTexture as _0x351954,
  FloatType as _0x11dc0e,
  IntType as _0x3eb25a,
  UnsignedIntType as _0x34a1d5,
  ByteType as _0x1be248,
  UnsignedByteType as _0x4c81c7,
  ShortType as _0x16631a,
  UnsignedShortType as _0x2a2eb1,
  RedFormat as _0x589bc6,
  RGFormat as _0x21a167,
  RGBAFormat as _0x34ebe0,
  RedIntegerFormat as _0xfd382a,
  RGIntegerFormat as _0x2df9a3,
  RGBAIntegerFormat as _0x2d00ae,
  NearestFilter as _0x5b813a,
} from "three";
import {
  BufferAttribute as _0x47e80b,
  BufferGeometry as _0x31ffa4,
  Mesh as _0x10f90a,
  MeshBasicMaterial as _0x562fce,
} from "three";
import { BufferAttribute as _0x5609da, BufferGeometry as _0x4b97f0 } from "three";
import { BufferAttribute as _0x64cb82 } from "three";
import { BufferAttribute as _0x168fd0 } from "three";
import { BufferGeometry as _0x379273 } from "three";
import { Matrix4 as _0x31bb4e } from "three";
import {
  BufferGeometry as _0x10e904,
  Matrix3 as _0x2d99a0,
  Matrix4 as _0x5d0600,
  Vector3 as _0x3feb31,
  Vector4 as _0x49fc06,
} from "three";
import {
  PerspectiveCamera as _0x2638d9,
  Scene as _0x163e49,
  Vector2 as _0x8084bb,
  Clock as _0x8925c7,
  NormalBlending as _0x22f024,
  NoBlending as _0x2b72df,
  AdditiveBlending as _0x2a57f1,
} from "three";
import {
  RGBAFormat as _0x5a7d61,
  FloatType as _0x25b16a,
  Color as _0x552d13,
  Vector2 as _0x3a1ba7,
  WebGLRenderTarget as _0x2caeb4,
  NoBlending as _0x2b1bf1,
  NormalBlending as _0x1b4679,
  Vector4 as _0xf65520,
  NearestFilter as _0x35b5dc,
} from "three";
import { FullScreenQuad as _0x5a8a7a } from "three/addons/postprocessing/Pass.js";
import { NoBlending as _0x5b74d0 } from "three";
import { ShaderMaterial as _0x395cd5 } from "three";
import {
  FloatType as _0x59e5f9,
  NearestFilter as _0x1c91a0,
  NoBlending as _0x16e9fd,
  RGBAFormat as _0x472f77,
  Vector2 as _0x3029af,
  WebGLRenderTarget as _0x37381c,
} from "three";
import { FullScreenQuad as _0xe5fb28 } from "three/addons/postprocessing/Pass.js";
import {
  ClampToEdgeWrapping as _0x2f3695,
  HalfFloatType as _0x4da7df,
  Matrix4 as _0x16d263,
  Vector2 as _0x2badcb,
} from "three";
import { PerspectiveCamera as _0x4fb504 } from "three";
import {
  DataTexture as _0x3ae64f,
  RedFormat as _0x42a197,
  LinearFilter as _0x4629c6,
  DataUtils as _0x25cfcd,
  HalfFloatType as _0x5bbf02,
  Source as _0x47c752,
  RepeatWrapping as _0x289938,
  RGBAFormat as _0x309573,
  FloatType as _0x39d25b,
  ClampToEdgeWrapping as _0xde56bd,
} from "three";
import { DataUtils as _0x1787e5 } from "three";
import {
  DataTexture as _0x536a0a,
  RGBAFormat as _0x3e206f,
  ClampToEdgeWrapping as _0x1378fa,
  FloatType as _0x18090f,
  Vector3 as _0x463961,
  Quaternion as _0x462b7e,
  Matrix4 as _0x3eb547,
  NearestFilter as _0x46d90e,
} from "three";
import {
  DataArrayTexture as _0xba64b6,
  FloatType as _0x258f70,
  RGBAFormat as _0x2b5ba7,
} from "three";
import {
  DataTexture as _0x4c1807,
  RGBAFormat as _0x3b7539,
  ClampToEdgeWrapping as _0xc80c63,
  FloatType as _0xf9e3fc,
  FrontSide as _0x634d1f,
  BackSide as _0x29e2a2,
  DoubleSide as _0x3bd9fb,
  NearestFilter as _0x3de9c0,
} from "three";
import {
  WebGLArrayRenderTarget as _0x4f7bb3,
  RGBAFormat as _0x480c37,
  UnsignedByteType as _0x454994,
  Color as _0x51a708,
  RepeatWrapping as _0xecdcf1,
  LinearFilter as _0x2edf45,
  NoToneMapping as _0x2855b2,
  ShaderMaterial as _0x347efd,
} from "three";
import { FullScreenQuad as _0x41a817 } from "three/addons/postprocessing/Pass.js";
import {
  DataTexture as _0x337f19,
  FloatType as _0x649fa8,
  NearestFilter as _0xbb71f,
  RGBAFormat as _0x37cb85,
} from "three";
import {
  DataTexture as _0x866830,
  FloatType as _0x6babcb,
  NearestFilter as _0x46cb7e,
  RGBAFormat as _0x1fff80,
  RGFormat as _0x438ef9,
  RedFormat as _0x329084,
} from "three";
import { FullScreenQuad as _0xb55ff7 } from "three/addons/postprocessing/Pass.js";
import { Color as _0x39ea4f, Vector3 as _0x1a4cef } from "three";
import {
  ClampToEdgeWrapping as _0x2e54af,
  Color as _0x451c2a,
  DataTexture as _0x34a380,
  EquirectangularReflectionMapping as _0x543a14,
  LinearFilter as _0x4aaf58,
  RepeatWrapping as _0x1b3469,
  RGBAFormat as _0x33d668,
  Spherical as _0x351c2f,
  Vector2 as _0x487452,
  FloatType as _0x35fac0,
} from "three";
import { ShaderMaterial as _0x2c3afb } from "three";
import {
  DataTexture as _0x397e92,
  DataUtils as _0x3b5fe4,
  EquirectangularReflectionMapping as _0x1001de,
  FloatType as _0x259a34,
  HalfFloatType as _0x30ca7b,
  LinearFilter as _0x1654ed,
  LinearMipMapLinearFilter as _0x3a6dcf,
  RGBAFormat as _0x49f8d4,
  RepeatWrapping as _0x19f6d9,
  ShaderMaterial as _0x2c3587,
  WebGLRenderTarget as _0x3b0b21,
} from "three";
import { FullScreenQuad as _0x54e12d } from "three/addons/postprocessing/Pass.js";
import { Camera as _0x594f68 } from "three";
import { SpotLight as _0x29c2b6 } from "three";
import { RectAreaLight as _0x10ba1e } from "three";
import {
  WebGLRenderTarget as _0x321e9e,
  RGBAFormat as _0x3c5034,
  HalfFloatType as _0x26b3bc,
  PMREMGenerator as _0x5641f6,
  DataTexture as _0x5cd6b5,
  EquirectangularReflectionMapping as _0x1b0a2f,
  FloatType as _0x10cf80,
  DataUtils as _0x26f19e,
} from "three";
import { FullScreenQuad as _0x3462c5 } from "three/addons/postprocessing/Pass.js";
import { NoBlending as _0x1e6a18 } from "three";
import { Color as _0x1a1fb6, MeshStandardMaterial as _0x8c2832 } from "three";
var tt = Object["defineProperty"],
  rt = (_0x2e7966, _0x16f841) => {
    for (var _0x2e2e26 in _0x16f841)
      tt(_0x2e7966, _0x2e2e26, { get: _0x16f841[_0x2e2e26], enumerable: !0x0 });
  },
  Xt = Math["pow"](0x2, -0x18),
  it = Symbol("SKIP_GENERATION"),
  Kt = {
    strategy: 0x0,
    maxDepth: 0x28,
    maxLeafSize: 0xa,
    useSharedArrayBuffer: !0x1,
    setBoundingBox: !0x0,
    onProgress: null,
    indirect: !0x1,
    verbose: !0x0,
    range: null,
    [it]: !0x1,
  },
  st = 0x20,
  Qt = new Array(st)
    ["fill"]()
    ["map"](() => ({
      count: 0x0,
      bounds: new Float32Array(0x6),
      rightCacheBounds: new Float32Array(0x6),
      leftCacheBounds: new Float32Array(0x6),
      candidate: 0x0,
    })),
  Zt = new Float32Array(0x6),
  Jt = Math["pow"](0x2, 0x20),
  Ee = class {
    constructor(_0xc06218) {
      ((this["_getNewPrimitive"] = _0xc06218), (this["_primitives"] = []));
    }
    ["getPrimitive"]() {
      let _0x45a047 = this["_primitives"];
      return _0x45a047["length"] === 0x0 ? this["_getNewPrimitive"]() : _0x45a047["pop"]();
    }
    ["releasePrimitive"](_0x49f7d8) {
      this["_primitives"]["push"](_0x49f7d8);
    }
  },
  ot = class {
    constructor() {
      ((this["float32Array"] = null), (this["uint16Array"] = null), (this["uint32Array"] = null));
      let _0x19aa3b = [],
        _0x301aed = null;
      ((this["setBuffer"] = (_0x2c01d8) => {
        (_0x301aed && _0x19aa3b["push"](_0x301aed),
          (_0x301aed = _0x2c01d8),
          (this["float32Array"] = new Float32Array(_0x2c01d8)),
          (this["uint16Array"] = new Uint16Array(_0x2c01d8)),
          (this["uint32Array"] = new Uint32Array(_0x2c01d8)));
      }),
        (this["clearBuffer"] = () => {
          ((_0x301aed = null),
            (this["float32Array"] = null),
            (this["uint16Array"] = null),
            (this["uint32Array"] = null),
            _0x19aa3b["length"] !== 0x0 && this["setBuffer"](_0x19aa3b["pop"]()));
        }));
    }
  },
  qe = new ot(),
  tr = new Ee(() => new _0x57033e()),
  ir = new qe["constructor"](),
  sr = new qe["constructor"](),
  nr = new Ee(() => new _0x333808()),
  or = new _0x333808(),
  lr = new _0x333808(),
  cr = new _0x333808(),
  ur = new _0x333808(),
  dr = new _0x4d70c2(),
  fr = new Float32Array(0x6),
  K = class {
    constructor() {
      ((this["min"] = 0x1 / 0x0), (this["max"] = -0x1 / 0x0));
    }
    ["setFromPointsField"](_0x4e1a03, _0x4cb335) {
      let _0x5ac150 = 0x1 / 0x0,
        _0x3a2313 = -0x1 / 0x0;
      for (
        let _0x43c870 = 0x0, _0xe1e546 = _0x4e1a03["length"];
        _0x43c870 < _0xe1e546;
        _0x43c870++
      ) {
        let _0x52fc34 = _0x4e1a03[_0x43c870][_0x4cb335];
        ((_0x5ac150 = _0x52fc34 < _0x5ac150 ? _0x52fc34 : _0x5ac150),
          (_0x3a2313 = _0x52fc34 > _0x3a2313 ? _0x52fc34 : _0x3a2313));
      }
      ((this["min"] = _0x5ac150), (this["max"] = _0x3a2313));
    }
    ["setFromPoints"](_0x212877, _0x1c7924) {
      let _0x2a797c = 0x1 / 0x0,
        _0x53c4ef = -0x1 / 0x0;
      for (
        let _0x5ace92 = 0x0, _0x5dd787 = _0x1c7924["length"];
        _0x5ace92 < _0x5dd787;
        _0x5ace92++
      ) {
        let _0x428c49 = _0x1c7924[_0x5ace92],
          _0x372939 = _0x212877["dot"](_0x428c49);
        ((_0x2a797c = _0x372939 < _0x2a797c ? _0x372939 : _0x2a797c),
          (_0x53c4ef = _0x372939 > _0x53c4ef ? _0x372939 : _0x53c4ef));
      }
      ((this["min"] = _0x2a797c), (this["max"] = _0x53c4ef));
    }
    ["isSeparated"](_0x5e7944) {
      return this["min"] > _0x5e7944["max"] || _0x5e7944["min"] > this["max"];
    }
  };
K["prototype"]["setFromBox"] = (function () {
  let _0xcb29bc = new _0x2753b1();
  return function (_0x5f0dc5, _0x4bc77e) {
    let _0x4c3ca9 = _0x4bc77e["min"],
      _0x3b510d = _0x4bc77e["max"],
      _0x553883 = 0x1 / 0x0,
      _0x2e2e17 = -0x1 / 0x0;
    for (let _0x59a32d = 0x0; _0x59a32d <= 0x1; _0x59a32d++)
      for (let _0x4bb633 = 0x0; _0x4bb633 <= 0x1; _0x4bb633++)
        for (let _0x7e9999 = 0x0; _0x7e9999 <= 0x1; _0x7e9999++) {
          ((_0xcb29bc["x"] = _0x4c3ca9["x"] * _0x59a32d + _0x3b510d["x"] * (0x1 - _0x59a32d)),
            (_0xcb29bc["y"] = _0x4c3ca9["y"] * _0x4bb633 + _0x3b510d["y"] * (0x1 - _0x4bb633)),
            (_0xcb29bc["z"] = _0x4c3ca9["z"] * _0x7e9999 + _0x3b510d["z"] * (0x1 - _0x7e9999)));
          let _0x3ec0fe = _0x5f0dc5["dot"](_0xcb29bc);
          ((_0x553883 = Math["min"](_0x3ec0fe, _0x553883)),
            (_0x2e2e17 = Math["max"](_0x3ec0fe, _0x2e2e17)));
        }
    ((this["min"] = _0x553883), (this["max"] = _0x2e2e17));
  };
})();
var gt = (function () {
    let _0x5415e9 = new _0x21a057(),
      _0x15597c = new _0x21a057(),
      _0x590965 = new _0x21a057();
    return function (_0xe30f16, _0x294a8a, _0xca3373) {
      let _0x1bb9e3 = _0xe30f16["start"],
        _0x2b4af6 = _0x5415e9,
        _0xe78c5a = _0x294a8a["start"],
        _0x3958a7 = _0x15597c;
      (_0x590965["subVectors"](_0x1bb9e3, _0xe78c5a),
        _0x5415e9["subVectors"](_0xe30f16["end"], _0xe30f16["start"]),
        _0x15597c["subVectors"](_0x294a8a["end"], _0x294a8a["start"]));
      let _0xc7119 = _0x590965["dot"](_0x3958a7),
        _0x2c9b39 = _0x3958a7["dot"](_0x2b4af6),
        _0x479040 = _0x3958a7["dot"](_0x3958a7),
        _0x59e4f5 = _0x590965["dot"](_0x2b4af6),
        _0x3fc217 = _0x2b4af6["dot"](_0x2b4af6) * _0x479040 - _0x2c9b39 * _0x2c9b39,
        _0x4435be,
        _0x3c6b22;
      (_0x3fc217 !== 0x0
        ? (_0x4435be = (_0xc7119 * _0x2c9b39 - _0x59e4f5 * _0x479040) / _0x3fc217)
        : (_0x4435be = 0x0),
        (_0x3c6b22 = (_0xc7119 + _0x4435be * _0x2c9b39) / _0x479040),
        (_0xca3373["x"] = _0x4435be),
        (_0xca3373["y"] = _0x3c6b22));
    };
  })(),
  Ae = (function () {
    let _0x4cdbd8 = new _0x45f287(),
      _0x2d6e5c = new _0x21a057(),
      _0x2085ef = new _0x21a057();
    return function (_0x3dadb0, _0x37120c, _0x2596c9, _0x3eaf68) {
      gt(_0x3dadb0, _0x37120c, _0x4cdbd8);
      let _0x4544da = _0x4cdbd8["x"],
        _0x31a2ee = _0x4cdbd8["y"];
      if (_0x4544da >= 0x0 && _0x4544da <= 0x1 && _0x31a2ee >= 0x0 && _0x31a2ee <= 0x1) {
        (_0x3dadb0["at"](_0x4544da, _0x2596c9), _0x37120c["at"](_0x31a2ee, _0x3eaf68));
        return;
      } else {
        if (_0x4544da >= 0x0 && _0x4544da <= 0x1) {
          (_0x31a2ee < 0x0 ? _0x37120c["at"](0x0, _0x3eaf68) : _0x37120c["at"](0x1, _0x3eaf68),
            _0x3dadb0["closestPointToPoint"](_0x3eaf68, !0x0, _0x2596c9));
          return;
        } else {
          if (_0x31a2ee >= 0x0 && _0x31a2ee <= 0x1) {
            (_0x4544da < 0x0 ? _0x3dadb0["at"](0x0, _0x2596c9) : _0x3dadb0["at"](0x1, _0x2596c9),
              _0x37120c["closestPointToPoint"](_0x2596c9, !0x0, _0x3eaf68));
            return;
          } else {
            let _0x241c16;
            _0x4544da < 0x0 ? (_0x241c16 = _0x3dadb0["start"]) : (_0x241c16 = _0x3dadb0["end"]);
            let _0x15cca6;
            _0x31a2ee < 0x0 ? (_0x15cca6 = _0x37120c["start"]) : (_0x15cca6 = _0x37120c["end"]);
            let _0x4d9618 = _0x2d6e5c,
              _0x51a967 = _0x2085ef;
            if (
              (_0x3dadb0["closestPointToPoint"](_0x15cca6, !0x0, _0x2d6e5c),
              _0x37120c["closestPointToPoint"](_0x241c16, !0x0, _0x2085ef),
              _0x4d9618["distanceToSquared"](_0x15cca6) <=
                _0x51a967["distanceToSquared"](_0x241c16))
            ) {
              (_0x2596c9["copy"](_0x4d9618), _0x3eaf68["copy"](_0x15cca6));
              return;
            } else {
              (_0x2596c9["copy"](_0x241c16), _0x3eaf68["copy"](_0x51a967));
              return;
            }
          }
        }
      }
    };
  })(),
  vt = (function () {
    let _0x5b139d = new _0x21a057(),
      _0x2effd4 = new _0x21a057(),
      _0x57f731 = new _0x5cd17f(),
      _0x29c47c = new _0x4a6c58();
    return function (_0x1ce377, _0xfb9c85) {
      let { radius: _0x4c5633, center: _0x46621d } = _0x1ce377,
        { a: _0x2570a4, b: _0x29080d, c: _0x1866e8 } = _0xfb9c85;
      if (
        ((_0x29c47c["start"] = _0x2570a4),
        (_0x29c47c["end"] = _0x29080d),
        _0x29c47c["closestPointToPoint"](_0x46621d, !0x0, _0x5b139d)["distanceTo"](_0x46621d) <=
          _0x4c5633 ||
          ((_0x29c47c["start"] = _0x2570a4),
          (_0x29c47c["end"] = _0x1866e8),
          _0x29c47c["closestPointToPoint"](_0x46621d, !0x0, _0x5b139d)["distanceTo"](_0x46621d) <=
            _0x4c5633) ||
          ((_0x29c47c["start"] = _0x29080d),
          (_0x29c47c["end"] = _0x1866e8),
          _0x29c47c["closestPointToPoint"](_0x46621d, !0x0, _0x5b139d)["distanceTo"](_0x46621d) <=
            _0x4c5633))
      )
        return !0x0;
      let _0x3c5e4d = _0xfb9c85["getPlane"](_0x57f731);
      if (Math["abs"](_0x3c5e4d["distanceToPoint"](_0x46621d)) <= _0x4c5633) {
        let _0x4d9560 = _0x3c5e4d["projectPoint"](_0x46621d, _0x2effd4);
        if (_0xfb9c85["containsPoint"](_0x4d9560)) return !0x0;
      }
      return !0x1;
    };
  })(),
  xt = ["x", "y", "z"],
  X = 1e-15,
  Ve = X * X;
function V(_0x1e2a6b) {
  return Math["abs"](_0x1e2a6b) < X;
}
var $ = class extends _0xee0834 {
  constructor(..._0x272f07) {
    (super(..._0x272f07),
      (this["isExtendedTriangle"] = !0x0),
      (this["satAxes"] = new Array(0x4)["fill"]()["map"](() => new _0x3756a3())),
      (this["satBounds"] = new Array(0x4)["fill"]()["map"](() => new K())),
      (this["points"] = [this["a"], this["b"], this["c"]]),
      (this["plane"] = new _0x16dcb7()),
      (this["isDegenerateIntoSegment"] = !0x1),
      (this["isDegenerateIntoPoint"] = !0x1),
      (this["degenerateSegment"] = new _0x12194d()),
      (this["needsUpdate"] = !0x0));
  }
  ["intersectsSphere"](_0x1c195e) {
    return vt(_0x1c195e, this);
  }
  ["update"]() {
    let _0x180cb5 = this["a"],
      _0x142d7d = this["b"],
      _0x28fb0a = this["c"],
      _0x3f47f9 = this["points"],
      _0x5ad5fd = this["satAxes"],
      _0x4f602b = this["satBounds"],
      _0x7a2901 = _0x5ad5fd[0x0],
      _0x578aaa = _0x4f602b[0x0];
    (this["getNormal"](_0x7a2901), _0x578aaa["setFromPoints"](_0x7a2901, _0x3f47f9));
    let _0x4c19aa = _0x5ad5fd[0x1],
      _0x4e3ff9 = _0x4f602b[0x1];
    (_0x4c19aa["subVectors"](_0x180cb5, _0x142d7d),
      _0x4e3ff9["setFromPoints"](_0x4c19aa, _0x3f47f9));
    let _0x546490 = _0x5ad5fd[0x2],
      _0x53f545 = _0x4f602b[0x2];
    (_0x546490["subVectors"](_0x142d7d, _0x28fb0a),
      _0x53f545["setFromPoints"](_0x546490, _0x3f47f9));
    let _0x33f296 = _0x5ad5fd[0x3],
      _0x20503b = _0x4f602b[0x3];
    (_0x33f296["subVectors"](_0x28fb0a, _0x180cb5),
      _0x20503b["setFromPoints"](_0x33f296, _0x3f47f9));
    let _0x21b1fc = _0x4c19aa["length"](),
      _0x257357 = _0x546490["length"](),
      _0x177b84 = _0x33f296["length"]();
    ((this["isDegenerateIntoPoint"] = !0x1),
      (this["isDegenerateIntoSegment"] = !0x1),
      _0x21b1fc < X
        ? _0x257357 < X || _0x177b84 < X
          ? (this["isDegenerateIntoPoint"] = !0x0)
          : ((this["isDegenerateIntoSegment"] = !0x0),
            this["degenerateSegment"]["start"]["copy"](_0x180cb5),
            this["degenerateSegment"]["end"]["copy"](_0x28fb0a))
        : _0x257357 < X
          ? _0x177b84 < X
            ? (this["isDegenerateIntoPoint"] = !0x0)
            : ((this["isDegenerateIntoSegment"] = !0x0),
              this["degenerateSegment"]["start"]["copy"](_0x142d7d),
              this["degenerateSegment"]["end"]["copy"](_0x180cb5))
          : _0x177b84 < X &&
            ((this["isDegenerateIntoSegment"] = !0x0),
            this["degenerateSegment"]["start"]["copy"](_0x28fb0a),
            this["degenerateSegment"]["end"]["copy"](_0x142d7d)),
      this["plane"]["setFromNormalAndCoplanarPoint"](_0x7a2901, _0x180cb5),
      (this["needsUpdate"] = !0x1));
  }
};
(($["prototype"]["closestPointToSegment"] = (function () {
  let _0x9a0c6 = new _0x3756a3(),
    _0x17d97f = new _0x3756a3(),
    _0x93681c = new _0x12194d();
  return function (_0x47f6aa, _0x4a928c = null, _0x2ec3fa = null) {
    let { start: _0x5d2877, end: _0x3501ff } = _0x47f6aa,
      _0x48fbe8 = this["points"],
      _0x47287e,
      _0x37dabf = 0x1 / 0x0;
    for (let _0x5016a4 = 0x0; _0x5016a4 < 0x3; _0x5016a4++) {
      let _0x33cd63 = (_0x5016a4 + 0x1) % 0x3;
      (_0x93681c["start"]["copy"](_0x48fbe8[_0x5016a4]),
        _0x93681c["end"]["copy"](_0x48fbe8[_0x33cd63]),
        Ae(_0x93681c, _0x47f6aa, _0x9a0c6, _0x17d97f),
        (_0x47287e = _0x9a0c6["distanceToSquared"](_0x17d97f)),
        _0x47287e < _0x37dabf &&
          ((_0x37dabf = _0x47287e),
          _0x4a928c && _0x4a928c["copy"](_0x9a0c6),
          _0x2ec3fa && _0x2ec3fa["copy"](_0x17d97f)));
    }
    return (
      this["closestPointToPoint"](_0x5d2877, _0x9a0c6),
      (_0x47287e = _0x5d2877["distanceToSquared"](_0x9a0c6)),
      _0x47287e < _0x37dabf &&
        ((_0x37dabf = _0x47287e),
        _0x4a928c && _0x4a928c["copy"](_0x9a0c6),
        _0x2ec3fa && _0x2ec3fa["copy"](_0x5d2877)),
      this["closestPointToPoint"](_0x3501ff, _0x9a0c6),
      (_0x47287e = _0x3501ff["distanceToSquared"](_0x9a0c6)),
      _0x47287e < _0x37dabf &&
        ((_0x37dabf = _0x47287e),
        _0x4a928c && _0x4a928c["copy"](_0x9a0c6),
        _0x2ec3fa && _0x2ec3fa["copy"](_0x3501ff)),
      Math["sqrt"](_0x37dabf)
    );
  };
})()),
  ($["prototype"]["intersectsTriangle"] = (function () {
    let _0x4a0d8c = new $(),
      _0x5854aa = new K(),
      _0x2d56ef = new K(),
      _0x190f75 = new _0x3756a3(),
      _0x240e41 = new _0x3756a3(),
      _0x503849 = new _0x3756a3(),
      _0xd8aa84 = new _0x3756a3(),
      _0x2e5c65 = new _0x12194d(),
      _0x4549ba = new _0x12194d(),
      _0x196973 = new _0x3756a3(),
      _0x356500 = new _0x9a156(),
      _0xddb35a = new _0x9a156();
    function _0x53fd3f(_0x3a6641, _0xfc9be4, _0x330e40, _0x14cf99) {
      let _0x2a990d = _0x190f75;
      !_0x3a6641["isDegenerateIntoPoint"] && !_0x3a6641["isDegenerateIntoSegment"]
        ? _0x2a990d["copy"](_0x3a6641["plane"]["normal"])
        : _0x2a990d["copy"](_0xfc9be4["plane"]["normal"]);
      let _0x8cf48e = _0x3a6641["satBounds"],
        _0x66a2e6 = _0x3a6641["satAxes"];
      for (let _0x5776df = 0x1; _0x5776df < 0x4; _0x5776df++) {
        let _0x2043c9 = _0x8cf48e[_0x5776df],
          _0x17cb5c = _0x66a2e6[_0x5776df];
        if (
          (_0x5854aa["setFromPoints"](_0x17cb5c, _0xfc9be4["points"]),
          _0x2043c9["isSeparated"](_0x5854aa) ||
            (_0xd8aa84["copy"](_0x2a990d)["cross"](_0x17cb5c),
            _0x5854aa["setFromPoints"](_0xd8aa84, _0x3a6641["points"]),
            _0x2d56ef["setFromPoints"](_0xd8aa84, _0xfc9be4["points"]),
            _0x5854aa["isSeparated"](_0x2d56ef)))
        )
          return !0x1;
      }
      let _0x594958 = _0xfc9be4["satBounds"],
        _0x5ae2db = _0xfc9be4["satAxes"];
      for (let _0x352a8a = 0x1; _0x352a8a < 0x4; _0x352a8a++) {
        let _0x4e9780 = _0x594958[_0x352a8a],
          _0x1c9a41 = _0x5ae2db[_0x352a8a];
        if (
          (_0x5854aa["setFromPoints"](_0x1c9a41, _0x3a6641["points"]),
          _0x4e9780["isSeparated"](_0x5854aa) ||
            (_0xd8aa84["crossVectors"](_0x2a990d, _0x1c9a41),
            _0x5854aa["setFromPoints"](_0xd8aa84, _0x3a6641["points"]),
            _0x2d56ef["setFromPoints"](_0xd8aa84, _0xfc9be4["points"]),
            _0x5854aa["isSeparated"](_0x2d56ef)))
        )
          return !0x1;
      }
      return (
        _0x330e40 &&
          (_0x14cf99 ||
            console["warn"](
              "ExtendedTriangle.intersectsTriangle:\x20Triangles\x20are\x20coplanar\x20which\x20does\x20not\x20support\x20an\x20output\x20edge.\x20Setting\x20edge\x20to\x200,\x200,\x200.",
            ),
          _0x330e40["start"]["set"](0x0, 0x0, 0x0),
          _0x330e40["end"]["set"](0x0, 0x0, 0x0)),
        !0x0
      );
    }
    function _0x16cec4(
      _0xb29386,
      _0x26472a,
      _0x219ce7,
      _0x2880ff,
      _0x2d14c9,
      _0x106ebe,
      _0x5ad45f,
      _0x4a4d1e,
      _0x59d85c,
      _0x2bd1cd,
      _0x18cbd2,
    ) {
      let _0x23229a = _0x5ad45f / (_0x5ad45f - _0x4a4d1e);
      ((_0x2bd1cd["x"] = _0x2880ff + (_0x2d14c9 - _0x2880ff) * _0x23229a),
        _0x18cbd2["start"]
          ["subVectors"](_0x26472a, _0xb29386)
          ["multiplyScalar"](_0x23229a)
          ["add"](_0xb29386),
        (_0x23229a = _0x5ad45f / (_0x5ad45f - _0x59d85c)),
        (_0x2bd1cd["y"] = _0x2880ff + (_0x106ebe - _0x2880ff) * _0x23229a),
        _0x18cbd2["end"]
          ["subVectors"](_0x219ce7, _0xb29386)
          ["multiplyScalar"](_0x23229a)
          ["add"](_0xb29386));
    }
    function _0xdfc0f4(
      _0x29dfc2,
      _0x86d6a0,
      _0x22faed,
      _0x4dbe4b,
      _0x4888dd,
      _0x193530,
      _0x4c9e42,
      _0x3cf683,
      _0x46b9c2,
      _0xd55257,
      _0x1ad97f,
    ) {
      if (_0x4888dd > 0x0)
        _0x16cec4(
          _0x29dfc2["c"],
          _0x29dfc2["a"],
          _0x29dfc2["b"],
          _0x4dbe4b,
          _0x86d6a0,
          _0x22faed,
          _0x46b9c2,
          _0x4c9e42,
          _0x3cf683,
          _0xd55257,
          _0x1ad97f,
        );
      else {
        if (_0x193530 > 0x0)
          _0x16cec4(
            _0x29dfc2["b"],
            _0x29dfc2["a"],
            _0x29dfc2["c"],
            _0x22faed,
            _0x86d6a0,
            _0x4dbe4b,
            _0x3cf683,
            _0x4c9e42,
            _0x46b9c2,
            _0xd55257,
            _0x1ad97f,
          );
        else {
          if (_0x3cf683 * _0x46b9c2 > 0x0 || _0x4c9e42 != 0x0)
            _0x16cec4(
              _0x29dfc2["a"],
              _0x29dfc2["b"],
              _0x29dfc2["c"],
              _0x86d6a0,
              _0x22faed,
              _0x4dbe4b,
              _0x4c9e42,
              _0x3cf683,
              _0x46b9c2,
              _0xd55257,
              _0x1ad97f,
            );
          else {
            if (_0x3cf683 != 0x0)
              _0x16cec4(
                _0x29dfc2["b"],
                _0x29dfc2["a"],
                _0x29dfc2["c"],
                _0x22faed,
                _0x86d6a0,
                _0x4dbe4b,
                _0x3cf683,
                _0x4c9e42,
                _0x46b9c2,
                _0xd55257,
                _0x1ad97f,
              );
            else {
              if (_0x46b9c2 != 0x0)
                _0x16cec4(
                  _0x29dfc2["c"],
                  _0x29dfc2["a"],
                  _0x29dfc2["b"],
                  _0x4dbe4b,
                  _0x86d6a0,
                  _0x22faed,
                  _0x46b9c2,
                  _0x4c9e42,
                  _0x3cf683,
                  _0xd55257,
                  _0x1ad97f,
                );
              else return !0x0;
            }
          }
        }
      }
      return !0x1;
    }
    function _0x39a0e8(_0x4fbfbb, _0x1c3677, _0x4113a9, _0x5394ef) {
      let _0x1a5110 = _0x1c3677["degenerateSegment"],
        _0x36d10a = _0x4fbfbb["plane"]["distanceToPoint"](_0x1a5110["start"]),
        _0x23d5f7 = _0x4fbfbb["plane"]["distanceToPoint"](_0x1a5110["end"]);
      return V(_0x36d10a)
        ? V(_0x23d5f7)
          ? _0x53fd3f(_0x4fbfbb, _0x1c3677, _0x4113a9, _0x5394ef)
          : (_0x4113a9 &&
              (_0x4113a9["start"]["copy"](_0x1a5110["start"]),
              _0x4113a9["end"]["copy"](_0x1a5110["start"])),
            _0x4fbfbb["containsPoint"](_0x1a5110["start"]))
        : V(_0x23d5f7)
          ? (_0x4113a9 &&
              (_0x4113a9["start"]["copy"](_0x1a5110["end"]),
              _0x4113a9["end"]["copy"](_0x1a5110["end"])),
            _0x4fbfbb["containsPoint"](_0x1a5110["end"]))
          : _0x4fbfbb["plane"]["intersectLine"](_0x1a5110, _0x190f75) != null
            ? (_0x4113a9 &&
                (_0x4113a9["start"]["copy"](_0x190f75), _0x4113a9["end"]["copy"](_0x190f75)),
              _0x4fbfbb["containsPoint"](_0x190f75))
            : !0x1;
    }
    function _0x3ace7e(_0x4584c8, _0x27991a, _0x2baef0) {
      let _0x38cccc = _0x27991a["a"];
      return V(_0x4584c8["plane"]["distanceToPoint"](_0x38cccc)) &&
        _0x4584c8["containsPoint"](_0x38cccc)
        ? (_0x2baef0 &&
            (_0x2baef0["start"]["copy"](_0x38cccc), _0x2baef0["end"]["copy"](_0x38cccc)),
          !0x0)
        : !0x1;
    }
    function _0x2fbf56(_0x2d4a0f, _0x504a5c, _0x2f7192) {
      let _0x2957cb = _0x2d4a0f["degenerateSegment"],
        _0x3cf972 = _0x504a5c["a"];
      return (
        _0x2957cb["closestPointToPoint"](_0x3cf972, !0x0, _0x190f75),
        _0x3cf972["distanceToSquared"](_0x190f75) < Ve
          ? (_0x2f7192 &&
              (_0x2f7192["start"]["copy"](_0x3cf972), _0x2f7192["end"]["copy"](_0x3cf972)),
            !0x0)
          : !0x1
      );
    }
    function _0x544608(_0x39912f, _0x210f6c, _0x460689, _0x4525c5) {
      if (_0x39912f["isDegenerateIntoSegment"]) {
        if (_0x210f6c["isDegenerateIntoSegment"]) {
          let _0x21d9a3 = _0x39912f["degenerateSegment"],
            _0x425445 = _0x210f6c["degenerateSegment"],
            _0x303e5f = _0x240e41,
            _0xe70140 = _0x503849;
          (_0x21d9a3["delta"](_0x303e5f), _0x425445["delta"](_0xe70140));
          let _0x428067 = _0x190f75["subVectors"](_0x425445["start"], _0x21d9a3["start"]),
            _0x1c86c7 = _0x303e5f["x"] * _0xe70140["y"] - _0x303e5f["y"] * _0xe70140["x"];
          if (V(_0x1c86c7)) return !0x1;
          let _0x41929d =
              (_0x428067["x"] * _0xe70140["y"] - _0x428067["y"] * _0xe70140["x"]) / _0x1c86c7,
            _0x1b9391 =
              -(_0x303e5f["x"] * _0x428067["y"] - _0x303e5f["y"] * _0x428067["x"]) / _0x1c86c7;
          if (_0x41929d < 0x0 || _0x41929d > 0x1 || _0x1b9391 < 0x0 || _0x1b9391 > 0x1) return !0x1;
          let _0x5276af = _0x21d9a3["start"]["z"] + _0x303e5f["z"] * _0x41929d,
            _0x3a5bf6 = _0x425445["start"]["z"] + _0xe70140["z"] * _0x1b9391;
          return V(_0x5276af - _0x3a5bf6)
            ? (_0x460689 &&
                (_0x460689["start"]
                  ["copy"](_0x21d9a3["start"])
                  ["addScaledVector"](_0x303e5f, _0x41929d),
                _0x460689["end"]
                  ["copy"](_0x21d9a3["start"])
                  ["addScaledVector"](_0x303e5f, _0x41929d)),
              !0x0)
            : !0x1;
        } else
          return _0x210f6c["isDegenerateIntoPoint"]
            ? _0x2fbf56(_0x39912f, _0x210f6c, _0x460689)
            : _0x39a0e8(_0x210f6c, _0x39912f, _0x460689, _0x4525c5);
      } else {
        if (_0x39912f["isDegenerateIntoPoint"])
          return _0x210f6c["isDegenerateIntoPoint"]
            ? _0x210f6c["a"]["distanceToSquared"](_0x39912f["a"]) < Ve
              ? (_0x460689 &&
                  (_0x460689["start"]["copy"](_0x39912f["a"]),
                  _0x460689["end"]["copy"](_0x39912f["a"])),
                !0x0)
              : !0x1
            : _0x210f6c["isDegenerateIntoSegment"]
              ? _0x2fbf56(_0x210f6c, _0x39912f, _0x460689)
              : _0x3ace7e(_0x210f6c, _0x39912f, _0x460689);
        if (_0x210f6c["isDegenerateIntoPoint"]) return _0x3ace7e(_0x39912f, _0x210f6c, _0x460689);
        if (_0x210f6c["isDegenerateIntoSegment"])
          return _0x39a0e8(_0x39912f, _0x210f6c, _0x460689, _0x4525c5);
      }
    }
    return function (_0x4cafd5, _0x499c6b = null, _0x555b4d = !0x1) {
      (this["needsUpdate"] && this["update"](),
        _0x4cafd5["isExtendedTriangle"]
          ? _0x4cafd5["needsUpdate"] && _0x4cafd5["update"]()
          : (_0x4a0d8c["copy"](_0x4cafd5), _0x4a0d8c["update"](), (_0x4cafd5 = _0x4a0d8c)));
      let _0x29f4e3 = _0x544608(this, _0x4cafd5, _0x499c6b, _0x555b4d);
      if (_0x29f4e3 !== void 0x0) return _0x29f4e3;
      let _0x3219d8 = this["plane"],
        _0x1ebe47 = _0x4cafd5["plane"],
        _0x3e9702 = _0x1ebe47["distanceToPoint"](this["a"]),
        _0x172add = _0x1ebe47["distanceToPoint"](this["b"]),
        _0x108af5 = _0x1ebe47["distanceToPoint"](this["c"]);
      (V(_0x3e9702) && (_0x3e9702 = 0x0),
        V(_0x172add) && (_0x172add = 0x0),
        V(_0x108af5) && (_0x108af5 = 0x0));
      let _0x1cb77c = _0x3e9702 * _0x172add,
        _0x280996 = _0x3e9702 * _0x108af5;
      if (_0x1cb77c > 0x0 && _0x280996 > 0x0) return !0x1;
      let _0x46cc03 = _0x3219d8["distanceToPoint"](_0x4cafd5["a"]),
        _0x23f33a = _0x3219d8["distanceToPoint"](_0x4cafd5["b"]),
        _0x1f4665 = _0x3219d8["distanceToPoint"](_0x4cafd5["c"]);
      (V(_0x46cc03) && (_0x46cc03 = 0x0),
        V(_0x23f33a) && (_0x23f33a = 0x0),
        V(_0x1f4665) && (_0x1f4665 = 0x0));
      let _0x3fd8dd = _0x46cc03 * _0x23f33a,
        _0x22dd8b = _0x46cc03 * _0x1f4665;
      if (_0x3fd8dd > 0x0 && _0x22dd8b > 0x0) return !0x1;
      (_0x240e41["copy"](_0x3219d8["normal"]), _0x503849["copy"](_0x1ebe47["normal"]));
      let _0x3a96f6 = _0x240e41["cross"](_0x503849),
        _0xff34b3 = 0x0,
        _0x43177f = Math["abs"](_0x3a96f6["x"]),
        _0x4bd4e6 = Math["abs"](_0x3a96f6["y"]);
      (_0x4bd4e6 > _0x43177f && ((_0x43177f = _0x4bd4e6), (_0xff34b3 = 0x1)),
        Math["abs"](_0x3a96f6["z"]) > _0x43177f && (_0xff34b3 = 0x2));
      let _0x2541a9 = xt[_0xff34b3],
        _0x504c1b = this["a"][_0x2541a9],
        _0x5f466e = this["b"][_0x2541a9],
        _0x31b368 = this["c"][_0x2541a9],
        _0x28af73 = _0x4cafd5["a"][_0x2541a9],
        _0x2ab363 = _0x4cafd5["b"][_0x2541a9],
        _0x5ec612 = _0x4cafd5["c"][_0x2541a9];
      if (
        _0xdfc0f4(
          this,
          _0x504c1b,
          _0x5f466e,
          _0x31b368,
          _0x1cb77c,
          _0x280996,
          _0x3e9702,
          _0x172add,
          _0x108af5,
          _0x356500,
          _0x2e5c65,
        )
      )
        return _0x53fd3f(this, _0x4cafd5, _0x499c6b, _0x555b4d);
      if (
        _0xdfc0f4(
          _0x4cafd5,
          _0x28af73,
          _0x2ab363,
          _0x5ec612,
          _0x3fd8dd,
          _0x22dd8b,
          _0x46cc03,
          _0x23f33a,
          _0x1f4665,
          _0xddb35a,
          _0x4549ba,
        )
      )
        return _0x53fd3f(this, _0x4cafd5, _0x499c6b, _0x555b4d);
      if (_0x356500["y"] < _0x356500["x"]) {
        let _0x4e9558 = _0x356500["y"];
        ((_0x356500["y"] = _0x356500["x"]),
          (_0x356500["x"] = _0x4e9558),
          _0x196973["copy"](_0x2e5c65["start"]),
          _0x2e5c65["start"]["copy"](_0x2e5c65["end"]),
          _0x2e5c65["end"]["copy"](_0x196973));
      }
      if (_0xddb35a["y"] < _0xddb35a["x"]) {
        let _0x43c0a9 = _0xddb35a["y"];
        ((_0xddb35a["y"] = _0xddb35a["x"]),
          (_0xddb35a["x"] = _0x43c0a9),
          _0x196973["copy"](_0x4549ba["start"]),
          _0x4549ba["start"]["copy"](_0x4549ba["end"]),
          _0x4549ba["end"]["copy"](_0x196973));
      }
      return _0x356500["y"] < _0xddb35a["x"] || _0xddb35a["y"] < _0x356500["x"]
        ? !0x1
        : (_0x499c6b &&
            (_0xddb35a["x"] > _0x356500["x"]
              ? _0x499c6b["start"]["copy"](_0x4549ba["start"])
              : _0x499c6b["start"]["copy"](_0x2e5c65["start"]),
            _0xddb35a["y"] < _0x356500["y"]
              ? _0x499c6b["end"]["copy"](_0x4549ba["end"])
              : _0x499c6b["end"]["copy"](_0x2e5c65["end"])),
          !0x0);
    };
  })()),
  ($["prototype"]["distanceToPoint"] = (function () {
    let _0x491003 = new _0x3756a3();
    return function (_0x94b9e2) {
      return (
        this["closestPointToPoint"](_0x94b9e2, _0x491003),
        _0x94b9e2["distanceTo"](_0x491003)
      );
    };
  })()),
  ($["prototype"]["distanceToTriangle"] = (function () {
    let _0x17bb4d = new _0x3756a3(),
      _0x47e5dc = new _0x3756a3(),
      _0x831b59 = ["a", "b", "c"],
      _0x2b2536 = new _0x12194d(),
      _0x13a6e5 = new _0x12194d();
    return function (_0x5dba19, _0x1e48f0 = null, _0x5e7b1f = null) {
      let _0x55ed64 = _0x1e48f0 || _0x5e7b1f ? _0x2b2536 : null;
      if (this["intersectsTriangle"](_0x5dba19, _0x55ed64))
        return (
          (_0x1e48f0 || _0x5e7b1f) &&
            (_0x1e48f0 && _0x55ed64["getCenter"](_0x1e48f0),
            _0x5e7b1f && _0x55ed64["getCenter"](_0x5e7b1f)),
          0x0
        );
      let _0x1b6af9 = 0x1 / 0x0;
      for (let _0x285236 = 0x0; _0x285236 < 0x3; _0x285236++) {
        let _0x2e2191,
          _0x1ffaa4 = _0x831b59[_0x285236],
          _0x5ba8a4 = _0x5dba19[_0x1ffaa4];
        (this["closestPointToPoint"](_0x5ba8a4, _0x17bb4d),
          (_0x2e2191 = _0x5ba8a4["distanceToSquared"](_0x17bb4d)),
          _0x2e2191 < _0x1b6af9 &&
            ((_0x1b6af9 = _0x2e2191),
            _0x1e48f0 && _0x1e48f0["copy"](_0x17bb4d),
            _0x5e7b1f && _0x5e7b1f["copy"](_0x5ba8a4)));
        let _0x1be013 = this[_0x1ffaa4];
        (_0x5dba19["closestPointToPoint"](_0x1be013, _0x17bb4d),
          (_0x2e2191 = _0x1be013["distanceToSquared"](_0x17bb4d)),
          _0x2e2191 < _0x1b6af9 &&
            ((_0x1b6af9 = _0x2e2191),
            _0x1e48f0 && _0x1e48f0["copy"](_0x1be013),
            _0x5e7b1f && _0x5e7b1f["copy"](_0x17bb4d)));
      }
      for (let _0x492681 = 0x0; _0x492681 < 0x3; _0x492681++) {
        let _0x152f65 = _0x831b59[_0x492681],
          _0x7e9b19 = _0x831b59[(_0x492681 + 0x1) % 0x3];
        _0x2b2536["set"](this[_0x152f65], this[_0x7e9b19]);
        for (let _0x4d0497 = 0x0; _0x4d0497 < 0x3; _0x4d0497++) {
          let _0x22628d = _0x831b59[_0x4d0497],
            _0x4d4b87 = _0x831b59[(_0x4d0497 + 0x1) % 0x3];
          (_0x13a6e5["set"](_0x5dba19[_0x22628d], _0x5dba19[_0x4d4b87]),
            Ae(_0x2b2536, _0x13a6e5, _0x17bb4d, _0x47e5dc));
          let _0x554161 = _0x17bb4d["distanceToSquared"](_0x47e5dc);
          _0x554161 < _0x1b6af9 &&
            ((_0x1b6af9 = _0x554161),
            _0x1e48f0 && _0x1e48f0["copy"](_0x17bb4d),
            _0x5e7b1f && _0x5e7b1f["copy"](_0x47e5dc));
        }
      }
      return Math["sqrt"](_0x1b6af9);
    };
  })()));
var U = class {
  constructor(_0x45c8f5, _0x4a4704, _0x143497) {
    ((this["isOrientedBox"] = !0x0),
      (this["min"] = new _0x1364f1()),
      (this["max"] = new _0x1364f1()),
      (this["matrix"] = new _0x56b439()),
      (this["invMatrix"] = new _0x56b439()),
      (this["points"] = new Array(0x8)["fill"]()["map"](() => new _0x1364f1())),
      (this["satAxes"] = new Array(0x3)["fill"]()["map"](() => new _0x1364f1())),
      (this["satBounds"] = new Array(0x3)["fill"]()["map"](() => new K())),
      (this["alignedSatBounds"] = new Array(0x3)["fill"]()["map"](() => new K())),
      (this["needsUpdate"] = !0x1),
      _0x45c8f5 && this["min"]["copy"](_0x45c8f5),
      _0x4a4704 && this["max"]["copy"](_0x4a4704),
      _0x143497 && this["matrix"]["copy"](_0x143497));
  }
  ["set"](_0xd6ccb4, _0xc7814c, _0x3d61f8) {
    (this["min"]["copy"](_0xd6ccb4),
      this["max"]["copy"](_0xc7814c),
      this["matrix"]["copy"](_0x3d61f8),
      (this["needsUpdate"] = !0x0));
  }
  ["copy"](_0x2b3abd) {
    (this["min"]["copy"](_0x2b3abd["min"]),
      this["max"]["copy"](_0x2b3abd["max"]),
      this["matrix"]["copy"](_0x2b3abd["matrix"]),
      (this["needsUpdate"] = !0x0));
  }
};
((U["prototype"]["update"] = (function () {
  return function () {
    let _0x2678bc = this["matrix"],
      _0xd7a5e = this["min"],
      _0xa39814 = this["max"],
      _0x49f9b5 = this["points"];
    for (let _0x14d9ab = 0x0; _0x14d9ab <= 0x1; _0x14d9ab++)
      for (let _0x4309d4 = 0x0; _0x4309d4 <= 0x1; _0x4309d4++)
        for (let _0x455722 = 0x0; _0x455722 <= 0x1; _0x455722++) {
          let _0x3f86d7 = (0x1 * _0x14d9ab) | (0x2 * _0x4309d4) | (0x4 * _0x455722),
            _0x344b65 = _0x49f9b5[_0x3f86d7];
          ((_0x344b65["x"] = _0x14d9ab ? _0xa39814["x"] : _0xd7a5e["x"]),
            (_0x344b65["y"] = _0x4309d4 ? _0xa39814["y"] : _0xd7a5e["y"]),
            (_0x344b65["z"] = _0x455722 ? _0xa39814["z"] : _0xd7a5e["z"]),
            _0x344b65["applyMatrix4"](_0x2678bc));
        }
    let _0x202925 = this["satBounds"],
      _0xe73638 = this["satAxes"],
      _0x55d078 = _0x49f9b5[0x0];
    for (let _0x4b3169 = 0x0; _0x4b3169 < 0x3; _0x4b3169++) {
      let _0x151bfb = _0xe73638[_0x4b3169],
        _0x683734 = _0x202925[_0x4b3169],
        _0xe3ac82 = 0x1 << _0x4b3169,
        _0x4e2a42 = _0x49f9b5[_0xe3ac82];
      (_0x151bfb["subVectors"](_0x55d078, _0x4e2a42),
        _0x683734["setFromPoints"](_0x151bfb, _0x49f9b5));
    }
    let _0x44cad5 = this["alignedSatBounds"];
    (_0x44cad5[0x0]["setFromPointsField"](_0x49f9b5, "x"),
      _0x44cad5[0x1]["setFromPointsField"](_0x49f9b5, "y"),
      _0x44cad5[0x2]["setFromPointsField"](_0x49f9b5, "z"),
      this["invMatrix"]["copy"](this["matrix"])["invert"](),
      (this["needsUpdate"] = !0x1));
  };
})()),
  (U["prototype"]["intersectsBox"] = (function () {
    let _0x57851b = new K();
    return function (_0x4033b8) {
      this["needsUpdate"] && this["update"]();
      let _0x4f808a = _0x4033b8["min"],
        _0x3d504b = _0x4033b8["max"],
        _0x4f31c6 = this["satBounds"],
        _0x136317 = this["satAxes"],
        _0x3a1790 = this["alignedSatBounds"];
      if (
        ((_0x57851b["min"] = _0x4f808a["x"]),
        (_0x57851b["max"] = _0x3d504b["x"]),
        _0x3a1790[0x0]["isSeparated"](_0x57851b) ||
          ((_0x57851b["min"] = _0x4f808a["y"]),
          (_0x57851b["max"] = _0x3d504b["y"]),
          _0x3a1790[0x1]["isSeparated"](_0x57851b)) ||
          ((_0x57851b["min"] = _0x4f808a["z"]),
          (_0x57851b["max"] = _0x3d504b["z"]),
          _0x3a1790[0x2]["isSeparated"](_0x57851b)))
      )
        return !0x1;
      for (let _0x3c4d41 = 0x0; _0x3c4d41 < 0x3; _0x3c4d41++) {
        let _0x343be2 = _0x136317[_0x3c4d41],
          _0x54eea9 = _0x4f31c6[_0x3c4d41];
        if ((_0x57851b["setFromBox"](_0x343be2, _0x4033b8), _0x54eea9["isSeparated"](_0x57851b)))
          return !0x1;
      }
      return !0x0;
    };
  })()),
  (U["prototype"]["intersectsTriangle"] = (function () {
    let _0x9f294d = new $(),
      _0x3a411a = new Array(0x3),
      _0x494d37 = new K(),
      _0x1845e1 = new K(),
      _0x44e0ad = new _0x1364f1();
    return function (_0x9053e7) {
      (this["needsUpdate"] && this["update"](),
        _0x9053e7["isExtendedTriangle"]
          ? _0x9053e7["needsUpdate"] && _0x9053e7["update"]()
          : (_0x9f294d["copy"](_0x9053e7), _0x9f294d["update"](), (_0x9053e7 = _0x9f294d)));
      let _0x2b0f16 = this["satBounds"],
        _0x4c18c1 = this["satAxes"];
      ((_0x3a411a[0x0] = _0x9053e7["a"]),
        (_0x3a411a[0x1] = _0x9053e7["b"]),
        (_0x3a411a[0x2] = _0x9053e7["c"]));
      for (let _0x2b8027 = 0x0; _0x2b8027 < 0x3; _0x2b8027++) {
        let _0xaf07f7 = _0x2b0f16[_0x2b8027],
          _0x34aaca = _0x4c18c1[_0x2b8027];
        if ((_0x494d37["setFromPoints"](_0x34aaca, _0x3a411a), _0xaf07f7["isSeparated"](_0x494d37)))
          return !0x1;
      }
      let _0x2dbaad = _0x9053e7["satBounds"],
        _0x2fb220 = _0x9053e7["satAxes"],
        _0x978f1c = this["points"];
      for (let _0x3ec799 = 0x0; _0x3ec799 < 0x3; _0x3ec799++) {
        let _0x3968fb = _0x2dbaad[_0x3ec799],
          _0x2f28c9 = _0x2fb220[_0x3ec799];
        if ((_0x494d37["setFromPoints"](_0x2f28c9, _0x978f1c), _0x3968fb["isSeparated"](_0x494d37)))
          return !0x1;
      }
      for (let _0x56d66c = 0x0; _0x56d66c < 0x3; _0x56d66c++) {
        let _0x524ed2 = _0x4c18c1[_0x56d66c];
        for (let _0x341531 = 0x0; _0x341531 < 0x4; _0x341531++) {
          let _0x370d37 = _0x2fb220[_0x341531];
          if (
            (_0x44e0ad["crossVectors"](_0x524ed2, _0x370d37),
            _0x494d37["setFromPoints"](_0x44e0ad, _0x3a411a),
            _0x1845e1["setFromPoints"](_0x44e0ad, _0x978f1c),
            _0x494d37["isSeparated"](_0x1845e1))
          )
            return !0x1;
        }
      }
      return !0x0;
    };
  })()),
  (U["prototype"]["closestPointToPoint"] = (function () {
    return function (_0x2d24f2, _0x55b985) {
      return (
        this["needsUpdate"] && this["update"](),
        _0x55b985["copy"](_0x2d24f2)
          ["applyMatrix4"](this["invMatrix"])
          ["clamp"](this["min"], this["max"])
          ["applyMatrix4"](this["matrix"]),
        _0x55b985
      );
    };
  })()),
  (U["prototype"]["distanceToPoint"] = (function () {
    let _0x2fe873 = new _0x1364f1();
    return function (_0x543557) {
      return (
        this["closestPointToPoint"](_0x543557, _0x2fe873),
        _0x543557["distanceTo"](_0x2fe873)
      );
    };
  })()),
  (U["prototype"]["distanceToBox"] = (function () {
    let _0x1dc58a = ["x", "y", "z"],
      _0x91aed5 = new Array(0xc)["fill"]()["map"](() => new _0x4981fd()),
      _0x26ed41 = new Array(0xc)["fill"]()["map"](() => new _0x4981fd()),
      _0x4a0e2c = new _0x1364f1(),
      _0x5181e8 = new _0x1364f1();
    return function (_0xfa9dad, _0x3ea787 = 0x0, _0x1874e2 = null, _0x4c4c19 = null) {
      if ((this["needsUpdate"] && this["update"](), this["intersectsBox"](_0xfa9dad)))
        return (
          (_0x1874e2 || _0x4c4c19) &&
            (_0xfa9dad["getCenter"](_0x5181e8),
            this["closestPointToPoint"](_0x5181e8, _0x4a0e2c),
            _0xfa9dad["closestPointToPoint"](_0x4a0e2c, _0x5181e8),
            _0x1874e2 && _0x1874e2["copy"](_0x4a0e2c),
            _0x4c4c19 && _0x4c4c19["copy"](_0x5181e8)),
          0x0
        );
      let _0x4fc7ab = _0x3ea787 * _0x3ea787,
        _0x50bd31 = _0xfa9dad["min"],
        _0x1f469b = _0xfa9dad["max"],
        _0x26d294 = this["points"],
        _0x9f21c3 = 0x1 / 0x0;
      for (let _0x5e55d2 = 0x0; _0x5e55d2 < 0x8; _0x5e55d2++) {
        let _0x2ecbd8 = _0x26d294[_0x5e55d2];
        _0x5181e8["copy"](_0x2ecbd8)["clamp"](_0x50bd31, _0x1f469b);
        let _0x3d75b5 = _0x2ecbd8["distanceToSquared"](_0x5181e8);
        if (
          _0x3d75b5 < _0x9f21c3 &&
          ((_0x9f21c3 = _0x3d75b5),
          _0x1874e2 && _0x1874e2["copy"](_0x2ecbd8),
          _0x4c4c19 && _0x4c4c19["copy"](_0x5181e8),
          _0x3d75b5 < _0x4fc7ab)
        )
          return Math["sqrt"](_0x3d75b5);
      }
      let _0x442b45 = 0x0;
      for (let _0x501ab4 = 0x0; _0x501ab4 < 0x3; _0x501ab4++)
        for (let _0x44f1c3 = 0x0; _0x44f1c3 <= 0x1; _0x44f1c3++)
          for (let _0x5d0ecc = 0x0; _0x5d0ecc <= 0x1; _0x5d0ecc++) {
            let _0x22efec = (_0x501ab4 + 0x1) % 0x3,
              _0xcd5e93 = (_0x501ab4 + 0x2) % 0x3,
              _0x402d4f = (_0x44f1c3 << _0x22efec) | (_0x5d0ecc << _0xcd5e93),
              _0x356b68 = (0x1 << _0x501ab4) | (_0x44f1c3 << _0x22efec) | (_0x5d0ecc << _0xcd5e93),
              _0x3a0ea0 = _0x26d294[_0x402d4f],
              _0x580edf = _0x26d294[_0x356b68];
            _0x91aed5[_0x442b45]["set"](_0x3a0ea0, _0x580edf);
            let _0x154554 = _0x1dc58a[_0x501ab4],
              _0x246cde = _0x1dc58a[_0x22efec],
              _0x1305fb = _0x1dc58a[_0xcd5e93],
              _0x42f71e = _0x26ed41[_0x442b45],
              _0x5d6c0a = _0x42f71e["start"],
              _0x578c85 = _0x42f71e["end"];
            ((_0x5d6c0a[_0x154554] = _0x50bd31[_0x154554]),
              (_0x5d6c0a[_0x246cde] = _0x44f1c3 ? _0x50bd31[_0x246cde] : _0x1f469b[_0x246cde]),
              (_0x5d6c0a[_0x1305fb] = _0x5d0ecc ? _0x50bd31[_0x1305fb] : _0x1f469b[_0x246cde]),
              (_0x578c85[_0x154554] = _0x1f469b[_0x154554]),
              (_0x578c85[_0x246cde] = _0x44f1c3 ? _0x50bd31[_0x246cde] : _0x1f469b[_0x246cde]),
              (_0x578c85[_0x1305fb] = _0x5d0ecc ? _0x50bd31[_0x1305fb] : _0x1f469b[_0x246cde]),
              _0x442b45++);
          }
      for (let _0x67cf4b = 0x0; _0x67cf4b <= 0x1; _0x67cf4b++)
        for (let _0x21e405 = 0x0; _0x21e405 <= 0x1; _0x21e405++)
          for (let _0x5df631 = 0x0; _0x5df631 <= 0x1; _0x5df631++) {
            ((_0x5181e8["x"] = _0x67cf4b ? _0x1f469b["x"] : _0x50bd31["x"]),
              (_0x5181e8["y"] = _0x21e405 ? _0x1f469b["y"] : _0x50bd31["y"]),
              (_0x5181e8["z"] = _0x5df631 ? _0x1f469b["z"] : _0x50bd31["z"]),
              this["closestPointToPoint"](_0x5181e8, _0x4a0e2c));
            let _0x1a09b7 = _0x5181e8["distanceToSquared"](_0x4a0e2c);
            if (
              _0x1a09b7 < _0x9f21c3 &&
              ((_0x9f21c3 = _0x1a09b7),
              _0x1874e2 && _0x1874e2["copy"](_0x4a0e2c),
              _0x4c4c19 && _0x4c4c19["copy"](_0x5181e8),
              _0x1a09b7 < _0x4fc7ab)
            )
              return Math["sqrt"](_0x1a09b7);
          }
      for (let _0x30133b = 0x0; _0x30133b < 0xc; _0x30133b++) {
        let _0x5a4c0e = _0x91aed5[_0x30133b];
        for (let _0x569da8 = 0x0; _0x569da8 < 0xc; _0x569da8++) {
          let _0x36335e = _0x26ed41[_0x569da8];
          Ae(_0x5a4c0e, _0x36335e, _0x4a0e2c, _0x5181e8);
          let _0x36a0f1 = _0x4a0e2c["distanceToSquared"](_0x5181e8);
          if (
            _0x36a0f1 < _0x9f21c3 &&
            ((_0x9f21c3 = _0x36a0f1),
            _0x1874e2 && _0x1874e2["copy"](_0x4a0e2c),
            _0x4c4c19 && _0x4c4c19["copy"](_0x5181e8),
            _0x36a0f1 < _0x4fc7ab)
          )
            return Math["sqrt"](_0x36a0f1);
        }
      }
      return Math["sqrt"](_0x9f21c3);
    };
  })()));
var yt = class extends Ee {
    constructor() {
      super(() => new $());
    }
  },
  Mr = new yt(),
  Ir = new _0x294c11(),
  Pr = new _0x294c11(),
  Fr = parseInt(_0x137369) >= 0xa9,
  Dr = parseInt(_0x137369) <= 0xa1,
  Br = new _0x1494d1(),
  kr = new _0x1494d1(),
  Hr = new _0x1494d1(),
  zr = new _0x1466c0(),
  Or = new _0x1466c0(),
  Nr = new _0x1466c0(),
  Lr = new _0x1494d1(),
  Ur = new _0x1494d1(),
  Wr = new _0x1494d1(),
  Gr = new _0x1494d1(),
  Xr = new _0x561470(),
  Kr = new $(),
  Qr = new $(),
  Zr = new _0x2db642(),
  Jr = new U(),
  ea = new U(),
  ra = new _0x14a8a5(),
  aa = new U(),
  ia = new U(),
  sa = new _0x263f08(),
  na = new _0x263f08(),
  oa = new _0x263f08(),
  la = new _0x263f08(),
  ua = new _0x483fc6(),
  da = new $(),
  fa = new $(),
  ha = new _0x1e8cc7(),
  ma = new U(),
  pa = new U(),
  va = new _0x481e5c(),
  xa = new U(),
  ya = new U(),
  ba = new _0x495b97(),
  wa = new _0x495b97(),
  Ta = new _0x495b97(),
  Sa = new _0x495b97(),
  Ma = new U(),
  Ra = new _0x56aa0d(),
  Ia = new _0x53c215(),
  Pa = new _0x2d3e6b(),
  Ea = new _0x53c215(),
  It = {};
rt(It, {
  bvh_distance_functions: () => Pt,
  bvh_ray_functions: () => Ke,
  bvh_struct_definitions: () => Et,
  common_functions: () => Xe,
});
var Xe =
    "\x0a\x0a//\x20A\x20stack\x20of\x20uint32\x20indices\x20can\x20can\x20store\x20the\x20indices\x20for\x0a//\x20a\x20perfectly\x20balanced\x20tree\x20with\x20a\x20depth\x20up\x20to\x2031.\x20Lower\x20stack\x0a//\x20depth\x20gets\x20higher\x20performance.\x0a//\x0a//\x20However\x20not\x20all\x20trees\x20are\x20balanced.\x20Best\x20value\x20to\x20set\x20this\x20to\x0a//\x20is\x20the\x20trees\x20max\x20depth.\x0a#ifndef\x20BVH_STACK_DEPTH\x0a#define\x20BVH_STACK_DEPTH\x2060\x0a#endif\x0a\x0a#ifndef\x20INFINITY\x0a#define\x20INFINITY\x201e20\x0a#endif\x0a\x0a//\x20Utilities\x0auvec4\x20uTexelFetch1D(\x20usampler2D\x20tex,\x20uint\x20index\x20)\x20{\x0a\x0a\x09uint\x20width\x20=\x20uint(\x20textureSize(\x20tex,\x200\x20).x\x20);\x0a\x09uvec2\x20uv;\x0a\x09uv.x\x20=\x20index\x20%\x20width;\x0a\x09uv.y\x20=\x20index\x20/\x20width;\x0a\x0a\x09return\x20texelFetch(\x20tex,\x20ivec2(\x20uv\x20),\x200\x20);\x0a\x0a}\x0a\x0aivec4\x20iTexelFetch1D(\x20isampler2D\x20tex,\x20uint\x20index\x20)\x20{\x0a\x0a\x09uint\x20width\x20=\x20uint(\x20textureSize(\x20tex,\x200\x20).x\x20);\x0a\x09uvec2\x20uv;\x0a\x09uv.x\x20=\x20index\x20%\x20width;\x0a\x09uv.y\x20=\x20index\x20/\x20width;\x0a\x0a\x09return\x20texelFetch(\x20tex,\x20ivec2(\x20uv\x20),\x200\x20);\x0a\x0a}\x0a\x0avec4\x20texelFetch1D(\x20sampler2D\x20tex,\x20uint\x20index\x20)\x20{\x0a\x0a\x09uint\x20width\x20=\x20uint(\x20textureSize(\x20tex,\x200\x20).x\x20);\x0a\x09uvec2\x20uv;\x0a\x09uv.x\x20=\x20index\x20%\x20width;\x0a\x09uv.y\x20=\x20index\x20/\x20width;\x0a\x0a\x09return\x20texelFetch(\x20tex,\x20ivec2(\x20uv\x20),\x200\x20);\x0a\x0a}\x0a\x0avec4\x20textureSampleBarycoord(\x20sampler2D\x20tex,\x20vec3\x20barycoord,\x20uvec3\x20faceIndices\x20)\x20{\x0a\x0a\x09return\x0a\x09\x09barycoord.x\x20*\x20texelFetch1D(\x20tex,\x20faceIndices.x\x20)\x20+\x0a\x09\x09barycoord.y\x20*\x20texelFetch1D(\x20tex,\x20faceIndices.y\x20)\x20+\x0a\x09\x09barycoord.z\x20*\x20texelFetch1D(\x20tex,\x20faceIndices.z\x20);\x0a\x0a}\x0a\x0avoid\x20ndcToCameraRay(\x0a\x09vec2\x20coord,\x20mat4\x20cameraWorld,\x20mat4\x20invProjectionMatrix,\x0a\x09out\x20vec3\x20rayOrigin,\x20out\x20vec3\x20rayDirection\x0a)\x20{\x0a\x0a\x09//\x20get\x20camera\x20look\x20direction\x20and\x20near\x20plane\x20for\x20camera\x20clipping\x0a\x09vec4\x20lookDirection\x20=\x20cameraWorld\x20*\x20vec4(\x200.0,\x200.0,\x20-\x201.0,\x200.0\x20);\x0a\x09vec4\x20nearVector\x20=\x20invProjectionMatrix\x20*\x20vec4(\x200.0,\x200.0,\x20-\x201.0,\x201.0\x20);\x0a\x09float\x20near\x20=\x20abs(\x20nearVector.z\x20/\x20nearVector.w\x20);\x0a\x0a\x09//\x20get\x20the\x20camera\x20direction\x20and\x20position\x20from\x20camera\x20matrices\x0a\x09vec4\x20origin\x20=\x20cameraWorld\x20*\x20vec4(\x200.0,\x200.0,\x200.0,\x201.0\x20);\x0a\x09vec4\x20direction\x20=\x20invProjectionMatrix\x20*\x20vec4(\x20coord,\x200.5,\x201.0\x20);\x0a\x09direction\x20/=\x20direction.w;\x0a\x09direction\x20=\x20cameraWorld\x20*\x20direction\x20-\x20origin;\x0a\x0a\x09//\x20slide\x20the\x20origin\x20along\x20the\x20ray\x20until\x20it\x20sits\x20at\x20the\x20near\x20clip\x20plane\x20position\x0a\x09origin.xyz\x20+=\x20direction.xyz\x20*\x20near\x20/\x20dot(\x20direction,\x20lookDirection\x20);\x0a\x0a\x09rayOrigin\x20=\x20origin.xyz;\x0a\x09rayDirection\x20=\x20direction.xyz;\x0a\x0a}\x0a",
  Pt =
    "\x0a\x0afloat\x20dot2(\x20vec3\x20v\x20)\x20{\x0a\x0a\x09return\x20dot(\x20v,\x20v\x20);\x0a\x0a}\x0a\x0a//\x20https://www.shadertoy.com/view/ttfGWl\x0avec3\x20closestPointToTriangle(\x20vec3\x20p,\x20vec3\x20v0,\x20vec3\x20v1,\x20vec3\x20v2,\x20out\x20vec3\x20barycoord\x20)\x20{\x0a\x0a\x20\x20\x20\x20vec3\x20v10\x20=\x20v1\x20-\x20v0;\x0a\x20\x20\x20\x20vec3\x20v21\x20=\x20v2\x20-\x20v1;\x0a\x20\x20\x20\x20vec3\x20v02\x20=\x20v0\x20-\x20v2;\x0a\x0a\x09vec3\x20p0\x20=\x20p\x20-\x20v0;\x0a\x09vec3\x20p1\x20=\x20p\x20-\x20v1;\x0a\x09vec3\x20p2\x20=\x20p\x20-\x20v2;\x0a\x0a\x20\x20\x20\x20vec3\x20nor\x20=\x20cross(\x20v10,\x20v02\x20);\x0a\x0a\x20\x20\x20\x20//\x20method\x202,\x20in\x20barycentric\x20space\x0a\x20\x20\x20\x20vec3\x20\x20q\x20=\x20cross(\x20nor,\x20p0\x20);\x0a\x20\x20\x20\x20float\x20d\x20=\x201.0\x20/\x20dot2(\x20nor\x20);\x0a\x20\x20\x20\x20float\x20u\x20=\x20d\x20*\x20dot(\x20q,\x20v02\x20);\x0a\x20\x20\x20\x20float\x20v\x20=\x20d\x20*\x20dot(\x20q,\x20v10\x20);\x0a\x20\x20\x20\x20float\x20w\x20=\x201.0\x20-\x20u\x20-\x20v;\x0a\x0a\x09if(\x20u\x20<\x200.0\x20)\x20{\x0a\x0a\x09\x09w\x20=\x20clamp(\x20dot(\x20p2,\x20v02\x20)\x20/\x20dot2(\x20v02\x20),\x200.0,\x201.0\x20);\x0a\x09\x09u\x20=\x200.0;\x0a\x09\x09v\x20=\x201.0\x20-\x20w;\x0a\x0a\x09}\x20else\x20if(\x20v\x20<\x200.0\x20)\x20{\x0a\x0a\x09\x09u\x20=\x20clamp(\x20dot(\x20p0,\x20v10\x20)\x20/\x20dot2(\x20v10\x20),\x200.0,\x201.0\x20);\x0a\x09\x09v\x20=\x200.0;\x0a\x09\x09w\x20=\x201.0\x20-\x20u;\x0a\x0a\x09}\x20else\x20if(\x20w\x20<\x200.0\x20)\x20{\x0a\x0a\x09\x09v\x20=\x20clamp(\x20dot(\x20p1,\x20v21\x20)\x20/\x20dot2(\x20v21\x20),\x200.0,\x201.0\x20);\x0a\x09\x09w\x20=\x200.0;\x0a\x09\x09u\x20=\x201.0\x20-\x20v;\x0a\x0a\x09}\x0a\x0a\x09barycoord\x20=\x20vec3(\x20u,\x20v,\x20w\x20);\x0a\x20\x20\x20\x20return\x20u\x20*\x20v1\x20+\x20v\x20*\x20v2\x20+\x20w\x20*\x20v0;\x0a\x0a}\x0a\x0afloat\x20distanceToTriangles(\x0a\x09//\x20geometry\x20info\x20and\x20triangle\x20range\x0a\x09sampler2D\x20positionAttr,\x20usampler2D\x20indexAttr,\x20uint\x20offset,\x20uint\x20count,\x0a\x0a\x09//\x20point\x20and\x20cut\x20off\x20range\x0a\x09vec3\x20point,\x20float\x20closestDistanceSquared,\x0a\x0a\x09//\x20outputs\x0a\x09inout\x20uvec4\x20faceIndices,\x20inout\x20vec3\x20faceNormal,\x20inout\x20vec3\x20barycoord,\x20inout\x20float\x20side,\x20inout\x20vec3\x20outPoint\x0a)\x20{\x0a\x0a\x09bool\x20found\x20=\x20false;\x0a\x09vec3\x20localBarycoord;\x0a\x09for\x20(\x20uint\x20i\x20=\x20offset,\x20l\x20=\x20offset\x20+\x20count;\x20i\x20<\x20l;\x20i\x20++\x20)\x20{\x0a\x0a\x09\x09uvec3\x20indices\x20=\x20uTexelFetch1D(\x20indexAttr,\x20i\x20).xyz;\x0a\x09\x09vec3\x20a\x20=\x20texelFetch1D(\x20positionAttr,\x20indices.x\x20).rgb;\x0a\x09\x09vec3\x20b\x20=\x20texelFetch1D(\x20positionAttr,\x20indices.y\x20).rgb;\x0a\x09\x09vec3\x20c\x20=\x20texelFetch1D(\x20positionAttr,\x20indices.z\x20).rgb;\x0a\x0a\x09\x09//\x20get\x20the\x20closest\x20point\x20and\x20barycoord\x0a\x09\x09vec3\x20closestPoint\x20=\x20closestPointToTriangle(\x20point,\x20a,\x20b,\x20c,\x20localBarycoord\x20);\x0a\x09\x09vec3\x20delta\x20=\x20point\x20-\x20closestPoint;\x0a\x09\x09float\x20sqDist\x20=\x20dot2(\x20delta\x20);\x0a\x09\x09if\x20(\x20sqDist\x20<\x20closestDistanceSquared\x20)\x20{\x0a\x0a\x09\x09\x09//\x20set\x20the\x20output\x20results\x0a\x09\x09\x09closestDistanceSquared\x20=\x20sqDist;\x0a\x09\x09\x09faceIndices\x20=\x20uvec4(\x20indices.xyz,\x20i\x20);\x0a\x09\x09\x09faceNormal\x20=\x20normalize(\x20cross(\x20a\x20-\x20b,\x20b\x20-\x20c\x20)\x20);\x0a\x09\x09\x09barycoord\x20=\x20localBarycoord;\x0a\x09\x09\x09outPoint\x20=\x20closestPoint;\x0a\x09\x09\x09side\x20=\x20sign(\x20dot(\x20faceNormal,\x20delta\x20)\x20);\x0a\x0a\x09\x09}\x0a\x0a\x09}\x0a\x0a\x09return\x20closestDistanceSquared;\x0a\x0a}\x0a\x0afloat\x20distanceSqToBounds(\x20vec3\x20point,\x20vec3\x20boundsMin,\x20vec3\x20boundsMax\x20)\x20{\x0a\x0a\x09vec3\x20clampedPoint\x20=\x20clamp(\x20point,\x20boundsMin,\x20boundsMax\x20);\x0a\x09vec3\x20delta\x20=\x20point\x20-\x20clampedPoint;\x0a\x09return\x20dot(\x20delta,\x20delta\x20);\x0a\x0a}\x0a\x0afloat\x20distanceSqToBVHNodeBoundsPoint(\x20vec3\x20point,\x20sampler2D\x20bvhBounds,\x20uint\x20currNodeIndex\x20)\x20{\x0a\x0a\x09uint\x20cni2\x20=\x20currNodeIndex\x20*\x202u;\x0a\x09vec3\x20boundsMin\x20=\x20texelFetch1D(\x20bvhBounds,\x20cni2\x20).xyz;\x0a\x09vec3\x20boundsMax\x20=\x20texelFetch1D(\x20bvhBounds,\x20cni2\x20+\x201u\x20).xyz;\x0a\x09return\x20distanceSqToBounds(\x20point,\x20boundsMin,\x20boundsMax\x20);\x0a\x0a}\x0a\x0a//\x20use\x20a\x20macro\x20to\x20hide\x20the\x20fact\x20that\x20we\x20need\x20to\x20expand\x20the\x20struct\x20into\x20separate\x20fields\x0a#define\x09bvhClosestPointToPoint(\x09\x09bvh,\x09\x09point,\x20maxDistance,\x20faceIndices,\x20faceNormal,\x20barycoord,\x20side,\x20outPoint\x09)\x09_bvhClosestPointToPoint(\x09\x09bvh.position,\x20bvh.index,\x20bvh.bvhBounds,\x20bvh.bvhContents,\x09\x09point,\x20maxDistance,\x20faceIndices,\x20faceNormal,\x20barycoord,\x20side,\x20outPoint\x09)\x0a\x0afloat\x20_bvhClosestPointToPoint(\x0a\x09//\x20bvh\x20info\x0a\x09sampler2D\x20bvh_position,\x20usampler2D\x20bvh_index,\x20sampler2D\x20bvh_bvhBounds,\x20usampler2D\x20bvh_bvhContents,\x0a\x0a\x09//\x20point\x20to\x20check\x0a\x09vec3\x20point,\x20float\x20maxDistance,\x0a\x0a\x09//\x20output\x20variables\x0a\x09inout\x20uvec4\x20faceIndices,\x20inout\x20vec3\x20faceNormal,\x20inout\x20vec3\x20barycoord,\x0a\x09inout\x20float\x20side,\x20inout\x20vec3\x20outPoint\x0a\x20)\x20{\x0a\x0a\x09//\x20stack\x20needs\x20to\x20be\x20twice\x20as\x20long\x20as\x20the\x20deepest\x20tree\x20we\x20expect\x20because\x0a\x09//\x20we\x20push\x20both\x20the\x20left\x20and\x20right\x20child\x20onto\x20the\x20stack\x20every\x20traversal\x0a\x09int\x20pointer\x20=\x200;\x0a\x09uint\x20stack[\x20BVH_STACK_DEPTH\x20];\x0a\x09stack[\x200\x20]\x20=\x200u;\x0a\x0a\x09float\x20closestDistanceSquared\x20=\x20maxDistance\x20*\x20maxDistance;\x0a\x09bool\x20found\x20=\x20false;\x0a\x09while\x20(\x20pointer\x20>\x20-\x201\x20&&\x20pointer\x20<\x20BVH_STACK_DEPTH\x20)\x20{\x0a\x0a\x09\x09uint\x20currNodeIndex\x20=\x20stack[\x20pointer\x20];\x0a\x09\x09pointer\x20--;\x0a\x0a\x09\x09//\x20check\x20if\x20we\x20intersect\x20the\x20current\x20bounds\x0a\x09\x09float\x20boundsHitDistance\x20=\x20distanceSqToBVHNodeBoundsPoint(\x20point,\x20bvh_bvhBounds,\x20currNodeIndex\x20);\x0a\x09\x09if\x20(\x20boundsHitDistance\x20>\x20closestDistanceSquared\x20)\x20{\x0a\x0a\x09\x09\x09continue;\x0a\x0a\x09\x09}\x0a\x0a\x09\x09uvec2\x20boundsInfo\x20=\x20uTexelFetch1D(\x20bvh_bvhContents,\x20currNodeIndex\x20).xy;\x0a\x09\x09bool\x20isLeaf\x20=\x20bool(\x20boundsInfo.x\x20&\x200xffff0000u\x20);\x0a\x09\x09if\x20(\x20isLeaf\x20)\x20{\x0a\x0a\x09\x09\x09uint\x20count\x20=\x20boundsInfo.x\x20&\x200x0000ffffu;\x0a\x09\x09\x09uint\x20offset\x20=\x20boundsInfo.y;\x0a\x09\x09\x09closestDistanceSquared\x20=\x20distanceToTriangles(\x0a\x09\x09\x09\x09bvh_position,\x20bvh_index,\x20offset,\x20count,\x20point,\x20closestDistanceSquared,\x0a\x0a\x09\x09\x09\x09//\x20outputs\x0a\x09\x09\x09\x09faceIndices,\x20faceNormal,\x20barycoord,\x20side,\x20outPoint\x0a\x09\x09\x09);\x0a\x0a\x09\x09}\x20else\x20{\x0a\x0a\x09\x09\x09uint\x20leftIndex\x20=\x20currNodeIndex\x20+\x201u;\x0a\x09\x09\x09uint\x20splitAxis\x20=\x20boundsInfo.x\x20&\x200x0000ffffu;\x0a\x09\x09\x09uint\x20rightIndex\x20=\x20currNodeIndex\x20+\x20boundsInfo.y;\x0a\x09\x09\x09bool\x20leftToRight\x20=\x20distanceSqToBVHNodeBoundsPoint(\x20point,\x20bvh_bvhBounds,\x20leftIndex\x20)\x20<\x20distanceSqToBVHNodeBoundsPoint(\x20point,\x20bvh_bvhBounds,\x20rightIndex\x20);//rayDirection[\x20splitAxis\x20]\x20>=\x200.0;\x0a\x09\x09\x09uint\x20c1\x20=\x20leftToRight\x20?\x20leftIndex\x20:\x20rightIndex;\x0a\x09\x09\x09uint\x20c2\x20=\x20leftToRight\x20?\x20rightIndex\x20:\x20leftIndex;\x0a\x0a\x09\x09\x09//\x20set\x20c2\x20in\x20the\x20stack\x20so\x20we\x20traverse\x20it\x20later.\x20We\x20need\x20to\x20keep\x20track\x20of\x20a\x20pointer\x20in\x0a\x09\x09\x09//\x20the\x20stack\x20while\x20we\x20traverse.\x20The\x20second\x20pointer\x20added\x20is\x20the\x20one\x20that\x20will\x20be\x0a\x09\x09\x09//\x20traversed\x20first\x0a\x09\x09\x09pointer\x20++;\x0a\x09\x09\x09stack[\x20pointer\x20]\x20=\x20c2;\x0a\x09\x09\x09pointer\x20++;\x0a\x09\x09\x09stack[\x20pointer\x20]\x20=\x20c1;\x0a\x0a\x09\x09}\x0a\x0a\x09}\x0a\x0a\x09return\x20sqrt(\x20closestDistanceSquared\x20);\x0a\x0a}\x0a",
  Ke =
    "\x0a\x0a#ifndef\x20TRI_INTERSECT_EPSILON\x0a#define\x20TRI_INTERSECT_EPSILON\x201e-5\x0a#endif\x0a\x0a//\x20Raycasting\x0abool\x20intersectsBounds(\x20vec3\x20rayOrigin,\x20vec3\x20rayDirection,\x20vec3\x20boundsMin,\x20vec3\x20boundsMax,\x20out\x20float\x20dist\x20)\x20{\x0a\x0a\x09//\x20https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/\x0a\x09//\x20https://tavianator.com/2011/ray_box.html\x0a\x09vec3\x20invDir\x20=\x201.0\x20/\x20rayDirection;\x0a\x0a\x09//\x20find\x20intersection\x20distances\x20for\x20each\x20plane\x0a\x09vec3\x20tMinPlane\x20=\x20invDir\x20*\x20(\x20boundsMin\x20-\x20rayOrigin\x20);\x0a\x09vec3\x20tMaxPlane\x20=\x20invDir\x20*\x20(\x20boundsMax\x20-\x20rayOrigin\x20);\x0a\x0a\x09//\x20get\x20the\x20min\x20and\x20max\x20distances\x20from\x20each\x20intersection\x0a\x09vec3\x20tMinHit\x20=\x20min(\x20tMaxPlane,\x20tMinPlane\x20);\x0a\x09vec3\x20tMaxHit\x20=\x20max(\x20tMaxPlane,\x20tMinPlane\x20);\x0a\x0a\x09//\x20get\x20the\x20furthest\x20hit\x20distance\x0a\x09vec2\x20t\x20=\x20max(\x20tMinHit.xx,\x20tMinHit.yz\x20);\x0a\x09float\x20t0\x20=\x20max(\x20t.x,\x20t.y\x20);\x0a\x0a\x09//\x20get\x20the\x20minimum\x20hit\x20distance\x0a\x09t\x20=\x20min(\x20tMaxHit.xx,\x20tMaxHit.yz\x20);\x0a\x09float\x20t1\x20=\x20min(\x20t.x,\x20t.y\x20);\x0a\x0a\x09//\x20set\x20distance\x20to\x200.0\x20if\x20the\x20ray\x20starts\x20inside\x20the\x20box\x0a\x09dist\x20=\x20max(\x20t0,\x200.0\x20);\x0a\x0a\x09return\x20t1\x20>=\x20dist;\x0a\x0a}\x0a\x0abool\x20intersectsTriangle(\x0a\x09vec3\x20rayOrigin,\x20vec3\x20rayDirection,\x20vec3\x20a,\x20vec3\x20b,\x20vec3\x20c,\x0a\x09out\x20vec3\x20barycoord,\x20out\x20vec3\x20norm,\x20out\x20float\x20dist,\x20out\x20float\x20side\x0a)\x20{\x0a\x0a\x09//\x20https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d\x0a\x09vec3\x20edge1\x20=\x20b\x20-\x20a;\x0a\x09vec3\x20edge2\x20=\x20c\x20-\x20a;\x0a\x09norm\x20=\x20cross(\x20edge1,\x20edge2\x20);\x0a\x0a\x09float\x20det\x20=\x20-\x20dot(\x20rayDirection,\x20norm\x20);\x0a\x09float\x20invdet\x20=\x201.0\x20/\x20det;\x0a\x0a\x09vec3\x20AO\x20=\x20rayOrigin\x20-\x20a;\x0a\x09vec3\x20DAO\x20=\x20cross(\x20AO,\x20rayDirection\x20);\x0a\x0a\x09vec4\x20uvt;\x0a\x09uvt.x\x20=\x20dot(\x20edge2,\x20DAO\x20)\x20*\x20invdet;\x0a\x09uvt.y\x20=\x20-\x20dot(\x20edge1,\x20DAO\x20)\x20*\x20invdet;\x0a\x09uvt.z\x20=\x20dot(\x20AO,\x20norm\x20)\x20*\x20invdet;\x0a\x09uvt.w\x20=\x201.0\x20-\x20uvt.x\x20-\x20uvt.y;\x0a\x0a\x09//\x20set\x20the\x20hit\x20information\x0a\x09barycoord\x20=\x20uvt.wxy;\x20//\x20arranged\x20in\x20A,\x20B,\x20C\x20order\x0a\x09dist\x20=\x20uvt.z;\x0a\x09side\x20=\x20sign(\x20det\x20);\x0a\x09norm\x20=\x20side\x20*\x20normalize(\x20norm\x20);\x0a\x0a\x09//\x20add\x20an\x20epsilon\x20to\x20avoid\x20misses\x20between\x20triangles\x0a\x09uvt\x20+=\x20vec4(\x20TRI_INTERSECT_EPSILON\x20);\x0a\x0a\x09return\x20all(\x20greaterThanEqual(\x20uvt,\x20vec4(\x200.0\x20)\x20)\x20);\x0a\x0a}\x0a\x0abool\x20intersectTriangles(\x0a\x09//\x20geometry\x20info\x20and\x20triangle\x20range\x0a\x09sampler2D\x20positionAttr,\x20usampler2D\x20indexAttr,\x20uint\x20offset,\x20uint\x20count,\x0a\x0a\x09//\x20ray\x0a\x09vec3\x20rayOrigin,\x20vec3\x20rayDirection,\x0a\x0a\x09//\x20outputs\x0a\x09inout\x20float\x20minDistance,\x20inout\x20uvec4\x20faceIndices,\x20inout\x20vec3\x20faceNormal,\x20inout\x20vec3\x20barycoord,\x0a\x09inout\x20float\x20side,\x20inout\x20float\x20dist\x0a)\x20{\x0a\x0a\x09bool\x20found\x20=\x20false;\x0a\x09vec3\x20localBarycoord,\x20localNormal;\x0a\x09float\x20localDist,\x20localSide;\x0a\x09for\x20(\x20uint\x20i\x20=\x20offset,\x20l\x20=\x20offset\x20+\x20count;\x20i\x20<\x20l;\x20i\x20++\x20)\x20{\x0a\x0a\x09\x09uvec3\x20indices\x20=\x20uTexelFetch1D(\x20indexAttr,\x20i\x20).xyz;\x0a\x09\x09vec3\x20a\x20=\x20texelFetch1D(\x20positionAttr,\x20indices.x\x20).rgb;\x0a\x09\x09vec3\x20b\x20=\x20texelFetch1D(\x20positionAttr,\x20indices.y\x20).rgb;\x0a\x09\x09vec3\x20c\x20=\x20texelFetch1D(\x20positionAttr,\x20indices.z\x20).rgb;\x0a\x0a\x09\x09if\x20(\x0a\x09\x09\x09intersectsTriangle(\x20rayOrigin,\x20rayDirection,\x20a,\x20b,\x20c,\x20localBarycoord,\x20localNormal,\x20localDist,\x20localSide\x20)\x0a\x09\x09\x09&&\x20localDist\x20<\x20minDistance\x0a\x09\x09)\x20{\x0a\x0a\x09\x09\x09found\x20=\x20true;\x0a\x09\x09\x09minDistance\x20=\x20localDist;\x0a\x0a\x09\x09\x09faceIndices\x20=\x20uvec4(\x20indices.xyz,\x20i\x20);\x0a\x09\x09\x09faceNormal\x20=\x20localNormal;\x0a\x0a\x09\x09\x09side\x20=\x20localSide;\x0a\x09\x09\x09barycoord\x20=\x20localBarycoord;\x0a\x09\x09\x09dist\x20=\x20localDist;\x0a\x0a\x09\x09}\x0a\x0a\x09}\x0a\x0a\x09return\x20found;\x0a\x0a}\x0a\x0abool\x20intersectsBVHNodeBounds(\x20vec3\x20rayOrigin,\x20vec3\x20rayDirection,\x20sampler2D\x20bvhBounds,\x20uint\x20currNodeIndex,\x20out\x20float\x20dist\x20)\x20{\x0a\x0a\x09uint\x20cni2\x20=\x20currNodeIndex\x20*\x202u;\x0a\x09vec3\x20boundsMin\x20=\x20texelFetch1D(\x20bvhBounds,\x20cni2\x20).xyz;\x0a\x09vec3\x20boundsMax\x20=\x20texelFetch1D(\x20bvhBounds,\x20cni2\x20+\x201u\x20).xyz;\x0a\x09return\x20intersectsBounds(\x20rayOrigin,\x20rayDirection,\x20boundsMin,\x20boundsMax,\x20dist\x20);\x0a\x0a}\x0a\x0a//\x20use\x20a\x20macro\x20to\x20hide\x20the\x20fact\x20that\x20we\x20need\x20to\x20expand\x20the\x20struct\x20into\x20separate\x20fields\x0a#define\x09bvhIntersectFirstHit(\x09\x09bvh,\x09\x09rayOrigin,\x20rayDirection,\x20faceIndices,\x20faceNormal,\x20barycoord,\x20side,\x20dist\x09)\x09_bvhIntersectFirstHit(\x09\x09bvh.position,\x20bvh.index,\x20bvh.bvhBounds,\x20bvh.bvhContents,\x09\x09rayOrigin,\x20rayDirection,\x20faceIndices,\x20faceNormal,\x20barycoord,\x20side,\x20dist\x09)\x0a\x0abool\x20_bvhIntersectFirstHit(\x0a\x09//\x20bvh\x20info\x0a\x09sampler2D\x20bvh_position,\x20usampler2D\x20bvh_index,\x20sampler2D\x20bvh_bvhBounds,\x20usampler2D\x20bvh_bvhContents,\x0a\x0a\x09//\x20ray\x0a\x09vec3\x20rayOrigin,\x20vec3\x20rayDirection,\x0a\x0a\x09//\x20output\x20variables\x20split\x20into\x20separate\x20variables\x20due\x20to\x20output\x20precision\x0a\x09inout\x20uvec4\x20faceIndices,\x20inout\x20vec3\x20faceNormal,\x20inout\x20vec3\x20barycoord,\x0a\x09inout\x20float\x20side,\x20inout\x20float\x20dist\x0a)\x20{\x0a\x0a\x09//\x20stack\x20needs\x20to\x20be\x20twice\x20as\x20long\x20as\x20the\x20deepest\x20tree\x20we\x20expect\x20because\x0a\x09//\x20we\x20push\x20both\x20the\x20left\x20and\x20right\x20child\x20onto\x20the\x20stack\x20every\x20traversal\x0a\x09int\x20pointer\x20=\x200;\x0a\x09uint\x20stack[\x20BVH_STACK_DEPTH\x20];\x0a\x09stack[\x200\x20]\x20=\x200u;\x0a\x0a\x09float\x20triangleDistance\x20=\x20INFINITY;\x0a\x09bool\x20found\x20=\x20false;\x0a\x09while\x20(\x20pointer\x20>\x20-\x201\x20&&\x20pointer\x20<\x20BVH_STACK_DEPTH\x20)\x20{\x0a\x0a\x09\x09uint\x20currNodeIndex\x20=\x20stack[\x20pointer\x20];\x0a\x09\x09pointer\x20--;\x0a\x0a\x09\x09//\x20check\x20if\x20we\x20intersect\x20the\x20current\x20bounds\x0a\x09\x09float\x20boundsHitDistance;\x0a\x09\x09if\x20(\x0a\x09\x09\x09!\x20intersectsBVHNodeBounds(\x20rayOrigin,\x20rayDirection,\x20bvh_bvhBounds,\x20currNodeIndex,\x20boundsHitDistance\x20)\x0a\x09\x09\x09||\x20boundsHitDistance\x20>\x20triangleDistance\x0a\x09\x09)\x20{\x0a\x0a\x09\x09\x09continue;\x0a\x0a\x09\x09}\x0a\x0a\x09\x09uvec2\x20boundsInfo\x20=\x20uTexelFetch1D(\x20bvh_bvhContents,\x20currNodeIndex\x20).xy;\x0a\x09\x09bool\x20isLeaf\x20=\x20bool(\x20boundsInfo.x\x20&\x200xffff0000u\x20);\x0a\x0a\x09\x09if\x20(\x20isLeaf\x20)\x20{\x0a\x0a\x09\x09\x09uint\x20count\x20=\x20boundsInfo.x\x20&\x200x0000ffffu;\x0a\x09\x09\x09uint\x20offset\x20=\x20boundsInfo.y;\x0a\x0a\x09\x09\x09found\x20=\x20intersectTriangles(\x0a\x09\x09\x09\x09bvh_position,\x20bvh_index,\x20offset,\x20count,\x0a\x09\x09\x09\x09rayOrigin,\x20rayDirection,\x20triangleDistance,\x0a\x09\x09\x09\x09faceIndices,\x20faceNormal,\x20barycoord,\x20side,\x20dist\x0a\x09\x09\x09)\x20||\x20found;\x0a\x0a\x09\x09}\x20else\x20{\x0a\x0a\x09\x09\x09uint\x20leftIndex\x20=\x20currNodeIndex\x20+\x201u;\x0a\x09\x09\x09uint\x20splitAxis\x20=\x20boundsInfo.x\x20&\x200x0000ffffu;\x0a\x09\x09\x09uint\x20rightIndex\x20=\x20currNodeIndex\x20+\x20boundsInfo.y;\x0a\x0a\x09\x09\x09bool\x20leftToRight\x20=\x20rayDirection[\x20splitAxis\x20]\x20>=\x200.0;\x0a\x09\x09\x09uint\x20c1\x20=\x20leftToRight\x20?\x20leftIndex\x20:\x20rightIndex;\x0a\x09\x09\x09uint\x20c2\x20=\x20leftToRight\x20?\x20rightIndex\x20:\x20leftIndex;\x0a\x0a\x09\x09\x09//\x20set\x20c2\x20in\x20the\x20stack\x20so\x20we\x20traverse\x20it\x20later.\x20We\x20need\x20to\x20keep\x20track\x20of\x20a\x20pointer\x20in\x0a\x09\x09\x09//\x20the\x20stack\x20while\x20we\x20traverse.\x20The\x20second\x20pointer\x20added\x20is\x20the\x20one\x20that\x20will\x20be\x0a\x09\x09\x09//\x20traversed\x20first\x0a\x09\x09\x09pointer\x20++;\x0a\x09\x09\x09stack[\x20pointer\x20]\x20=\x20c2;\x0a\x0a\x09\x09\x09pointer\x20++;\x0a\x09\x09\x09stack[\x20pointer\x20]\x20=\x20c1;\x0a\x0a\x09\x09}\x0a\x0a\x09}\x0a\x0a\x09return\x20found;\x0a\x0a}\x0a",
  Et =
    "\x0astruct\x20BVH\x20{\x0a\x0a\x09usampler2D\x20index;\x0a\x09sampler2D\x20position;\x0a\x0a\x09sampler2D\x20bvhBounds;\x0a\x09usampler2D\x20bvhContents;\x0a\x0a};\x0a",
  Ja = "\x0a\x09" + Xe + "\x0a\x09" + Ke + "\x0a",
  yi = new _0x3feb31(),
  bi = new _0x3feb31(),
  wi = new _0x3feb31(),
  Ti = new _0x49fc06(),
  Si = new _0x3feb31(),
  Mi = new _0x3feb31(),
  Ri = new _0x49fc06(),
  Ii = new _0x49fc06(),
  Pi = new _0x5d0600(),
  Ei = new _0x5d0600();
function be(_0x4eb3dc = 0x1) {
  let _0x28f049 = "uint";
  return (
    _0x4eb3dc > 0x1 && (_0x28f049 = "uvec" + _0x4eb3dc),
    "\x0a\x09\x09" +
      _0x28f049 +
      "\x20sobolReverseBits(\x20" +
      _0x28f049 +
      "\x20x\x20)\x20{\x0a\x0a\x09\x09\x09x\x20=\x20(\x20(\x20(\x20x\x20&\x200xaaaaaaaau\x20)\x20>>\x201\x20)\x20|\x20(\x20(\x20x\x20&\x200x55555555u\x20)\x20<<\x201\x20)\x20);\x0a\x09\x09\x09x\x20=\x20(\x20(\x20(\x20x\x20&\x200xccccccccu\x20)\x20>>\x202\x20)\x20|\x20(\x20(\x20x\x20&\x200x33333333u\x20)\x20<<\x202\x20)\x20);\x0a\x09\x09\x09x\x20=\x20(\x20(\x20(\x20x\x20&\x200xf0f0f0f0u\x20)\x20>>\x204\x20)\x20|\x20(\x20(\x20x\x20&\x200x0f0f0f0fu\x20)\x20<<\x204\x20)\x20);\x0a\x09\x09\x09x\x20=\x20(\x20(\x20(\x20x\x20&\x200xff00ff00u\x20)\x20>>\x208\x20)\x20|\x20(\x20(\x20x\x20&\x200x00ff00ffu\x20)\x20<<\x208\x20)\x20);\x0a\x09\x09\x09return\x20(\x20(\x20x\x20>>\x2016\x20)\x20|\x20(\x20x\x20<<\x2016\x20)\x20);\x0a\x0a\x09\x09}\x0a\x0a\x09\x09" +
      _0x28f049 +
      "\x20sobolHashCombine(\x20uint\x20seed,\x20" +
      _0x28f049 +
      "\x20v\x20)\x20{\x0a\x0a\x09\x09\x09return\x20seed\x20^\x20(\x20v\x20+\x20" +
      _0x28f049 +
      "(\x20(\x20seed\x20<<\x206\x20)\x20+\x20(\x20seed\x20>>\x202\x20)\x20)\x20);\x0a\x0a\x09\x09}\x0a\x0a\x09\x09" +
      _0x28f049 +
      "\x20sobolLaineKarrasPermutation(\x20" +
      _0x28f049 +
      "\x20x,\x20" +
      _0x28f049 +
      "\x20seed\x20)\x20{\x0a\x0a\x09\x09\x09x\x20+=\x20seed;\x0a\x09\x09\x09x\x20^=\x20x\x20*\x200x6c50b47cu;\x0a\x09\x09\x09x\x20^=\x20x\x20*\x200xb82f1e52u;\x0a\x09\x09\x09x\x20^=\x20x\x20*\x200xc7afe638u;\x0a\x09\x09\x09x\x20^=\x20x\x20*\x200x8d22f6e6u;\x0a\x09\x09\x09return\x20x;\x0a\x0a\x09\x09}\x0a\x0a\x09\x09" +
      _0x28f049 +
      "\x20nestedUniformScrambleBase2(\x20" +
      _0x28f049 +
      "\x20x,\x20" +
      _0x28f049 +
      "\x20seed\x20)\x20{\x0a\x0a\x09\x09\x09x\x20=\x20sobolLaineKarrasPermutation(\x20x,\x20seed\x20);\x0a\x09\x09\x09x\x20=\x20sobolReverseBits(\x20x\x20);\x0a\x09\x09\x09return\x20x;\x0a\x0a\x09\x09}\x0a\x09"
  );
}
function we(_0x597ad3 = 0x1) {
  let _0x24ba92 = "uint",
    _0x21bbca = "float",
    _0x4cfa55 = "",
    _0x41ad5f = ".r",
    _0x2303b9 = "1u";
  return (
    _0x597ad3 > 0x1 &&
      ((_0x24ba92 = "uvec" + _0x597ad3),
      (_0x21bbca = "vec" + _0x597ad3),
      (_0x4cfa55 = _0x597ad3 + ""),
      _0x597ad3 === 0x2
        ? ((_0x41ad5f = ".rg"), (_0x2303b9 = "uvec2(\x201u,\x202u\x20)"))
        : _0x597ad3 === 0x3
          ? ((_0x41ad5f = ".rgb"), (_0x2303b9 = "uvec3(\x201u,\x202u,\x203u\x20)"))
          : ((_0x41ad5f = ""), (_0x2303b9 = "uvec4(\x201u,\x202u,\x203u,\x204u\x20)"))),
    "\x0a\x0a\x09\x09" +
      _0x21bbca +
      "\x20sobol" +
      _0x4cfa55 +
      "(\x20int\x20effect\x20)\x20{\x0a\x0a\x09\x09\x09uint\x20seed\x20=\x20sobolGetSeed(\x20sobolBounceIndex,\x20uint(\x20effect\x20)\x20);\x0a\x09\x09\x09uint\x20index\x20=\x20sobolPathIndex;\x0a\x0a\x09\x09\x09uint\x20shuffle_seed\x20=\x20sobolHashCombine(\x20seed,\x200u\x20);\x0a\x09\x09\x09uint\x20shuffled_index\x20=\x20nestedUniformScrambleBase2(\x20sobolReverseBits(\x20index\x20),\x20shuffle_seed\x20);\x0a\x09\x09\x09" +
      _0x21bbca +
      "\x20sobol_pt\x20=\x20sobolGetTexturePoint(\x20shuffled_index\x20)" +
      _0x41ad5f +
      ";\x0a\x09\x09\x09" +
      _0x24ba92 +
      "\x20result\x20=\x20" +
      _0x24ba92 +
      "(\x20sobol_pt\x20*\x2016777216.0\x20);\x0a\x0a\x09\x09\x09" +
      _0x24ba92 +
      "\x20seed2\x20=\x20sobolHashCombine(\x20seed,\x20" +
      _0x2303b9 +
      "\x20);\x0a\x09\x09\x09result\x20=\x20nestedUniformScrambleBase2(\x20result,\x20seed2\x20);\x0a\x0a\x09\x09\x09return\x20SOBOL_FACTOR\x20*\x20" +
      _0x21bbca +
      "(\x20result\x20>>\x208\x20);\x0a\x0a\x09\x09}\x0a\x09"
  );
}
var ns =
    "\x0a\x0a\x09//\x20Utils\x0a\x09const\x20float\x20SOBOL_FACTOR\x20=\x201.0\x20/\x2016777216.0;\x0a\x09const\x20uint\x20SOBOL_MAX_POINTS\x20=\x20256u\x20*\x20256u;\x0a\x0a\x09" +
    be(0x1) +
    "\x0a\x09" +
    be(0x2) +
    "\x0a\x09" +
    be(0x3) +
    "\x0a\x09" +
    be(0x4) +
    "\x0a\x0a\x09uint\x20sobolHash(\x20uint\x20x\x20)\x20{\x0a\x0a\x09\x09//\x20finalizer\x20from\x20murmurhash3\x0a\x09\x09x\x20^=\x20x\x20>>\x2016;\x0a\x09\x09x\x20*=\x200x85ebca6bu;\x0a\x09\x09x\x20^=\x20x\x20>>\x2013;\x0a\x09\x09x\x20*=\x200xc2b2ae35u;\x0a\x09\x09x\x20^=\x20x\x20>>\x2016;\x0a\x09\x09return\x20x;\x0a\x0a\x09}\x0a\x0a",
  os =
    "\x0a\x0a\x09//\x20Seeds\x0a\x09uniform\x20sampler2D\x20sobolTexture;\x0a\x09uint\x20sobolPixelIndex\x20=\x200u;\x0a\x09uint\x20sobolPathIndex\x20=\x200u;\x0a\x09uint\x20sobolBounceIndex\x20=\x200u;\x0a\x0a\x09uint\x20sobolGetSeed(\x20uint\x20bounce,\x20uint\x20effect\x20)\x20{\x0a\x0a\x09\x09return\x20sobolHash(\x0a\x09\x09\x09sobolHashCombine(\x0a\x09\x09\x09\x09sobolHashCombine(\x0a\x09\x09\x09\x09\x09sobolHash(\x20bounce\x20),\x0a\x09\x09\x09\x09\x09sobolPixelIndex\x0a\x09\x09\x09\x09),\x0a\x09\x09\x09\x09effect\x0a\x09\x09\x09)\x0a\x09\x09);\x0a\x0a\x09}\x0a\x0a\x09vec4\x20sobolGetTexturePoint(\x20uint\x20index\x20)\x20{\x0a\x0a\x09\x09if\x20(\x20index\x20>=\x20SOBOL_MAX_POINTS\x20)\x20{\x0a\x0a\x09\x09\x09index\x20=\x20index\x20%\x20SOBOL_MAX_POINTS;\x0a\x0a\x09\x09}\x0a\x0a\x09\x09uvec2\x20dim\x20=\x20uvec2(\x20textureSize(\x20sobolTexture,\x200\x20).xy\x20);\x0a\x09\x09uint\x20y\x20=\x20index\x20/\x20dim.x;\x0a\x09\x09uint\x20x\x20=\x20index\x20-\x20y\x20*\x20dim.x;\x0a\x09\x09vec2\x20uv\x20=\x20vec2(\x20x,\x20y\x20)\x20/\x20vec2(\x20dim\x20);\x0a\x09\x09return\x20texture(\x20sobolTexture,\x20uv\x20);\x0a\x0a\x09}\x0a\x0a\x09" +
    we(0x1) +
    "\x0a\x09" +
    we(0x2) +
    "\x0a\x09" +
    we(0x3) +
    "\x0a\x09" +
    we(0x4) +
    "\x0a\x0a",
  Bs = new _0x463961(),
  ks = new _0x463961(),
  Hs = new _0x3eb547(),
  zs = new _0x462b7e(),
  Os = new _0x463961(),
  Ns = new _0x463961(),
  Ls = new _0x463961(0x0, 0x1, 0x0),
  Dt = 0x2f,
  en = Dt * 0x4,
  fn = new _0x51a708(),
  Rn = new _0x552d13(),
  On = new _0x487452(),
  Nn = new _0x487452(),
  Ln = new _0x351c2f(),
  Un = new _0x451c2a(),
  Wn = new _0x1a4cef(),
  so = new _0x8084bb(),
  ce = Object["freeze"]([
    { id: "3:4", label: "3:4\x20竖图（小红书/提案）", w: 0x3, h: 0x4 },
    { id: "16:9", label: "16:9\x20横图（宽屏展示）", w: 0x10, h: 0x9 },
    { id: "4:3", label: "4:3\x20经典（画册/方案）", w: 0x4, h: 0x3 },
    { id: "1:1", label: "1:1\x20方图（闲鱼/淘宝主图）", w: 0x1, h: 0x1 },
    { id: "9:16", label: "9:16\x20手机全屏竖图", w: 0x9, h: 0x10 },
  ]),
  Me = Object["freeze"]([
    { id: "1080p", label: "高清\x201080P", longEdge: 0x5a0 },
    { id: "2k", label: "超清\x202K", longEdge: 0x800 },
    { id: "4k", label: "极致\x204K", longEdge: 0xc80 },
  ]),
  Fe = Object["freeze"]([
    {
      id: "retro-warm",
      name: "奶油原木客厅",
      desc: "浅原木人字拼地板\x20+\x20奶油白哑光墙\x20+\x20顶面建筑梁与落地纱帘柔光",
      bgColor: "#dfd3c3",
      defaultWarmth: 0xed8,
      defaultExposure: 1.02,
    },
    {
      id: "minimal-cement",
      name: "微水泥暖光灯带厅",
      desc: "无缝暖灰微水泥地面/墙面\x20+\x20悬浮原木层板\x203000K\x20隐藏暖光灯带\x20+\x20落地纱帘",
      bgColor: "#d9d4cb",
      defaultWarmth: 0x1068,
      defaultExposure: 1.02,
    },
    {
      id: "white-ecommerce",
      name: "纯白弧面无影棚",
      desc: "一体弯曲纯白商业无影棚\x20+\x20柔和三点棚灯，零接缝适合淘宝/闲鱼主图",
      bgColor: "#f5f6f8",
      defaultWarmth: 0x1518,
      defaultExposure: 0x1,
    },
  ]),
  Je = "yj-render-studio-style";
function Lt() {
  if (document["getElementById"](Je)) return;
  let _0x3038e6 = document["createElement"]("style");
  ((_0x3038e6["id"] = Je),
    (_0x3038e6["textContent"] =
      "\x0a\x20\x20\x20\x20.yj-rs-overlay\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20fixed;\x0a\x20\x20\x20\x20\x20\x20inset:\x200;\x0a\x20\x20\x20\x20\x20\x20z-index:\x209200;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20flex-direction:\x20column;\x0a\x20\x20\x20\x20\x20\x20background:\x20#14171c;\x0a\x20\x20\x20\x20\x20\x20color:\x20#f3f5f8;\x0a\x20\x20\x20\x20\x20\x20font-family:\x20var(--yj-font-sans,\x20\x22Microsoft\x20YaHei\x20UI\x22,\x20\x22Segoe\x20UI\x22,\x20sans-serif);\x0a\x20\x20\x20\x20\x20\x20user-select:\x20none;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-topbar\x20{\x0a\x20\x20\x20\x20\x20\x20height:\x2050px;\x0a\x20\x20\x20\x20\x20\x20flex:\x200\x200\x2050px;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20justify-content:\x20space-between;\x0a\x20\x20\x20\x20\x20\x20padding:\x200\x2016px;\x0a\x20\x20\x20\x20\x20\x20background:\x20#1b1f26;\x0a\x20\x20\x20\x20\x20\x20border-bottom:\x201px\x20solid\x20rgba(255,255,255,0.08);\x0a\x20\x20\x20\x20\x20\x20gap:\x2012px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-title\x20{\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20gap:\x2010px;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2014px;\x0a\x20\x20\x20\x20\x20\x20font-weight:\x20600;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-badge\x20{\x0a\x20\x20\x20\x20\x20\x20font-size:\x2011px;\x0a\x20\x20\x20\x20\x20\x20font-weight:\x20500;\x0a\x20\x20\x20\x20\x20\x20padding:\x202px\x209px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x20999px;\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(29,\x20108,\x20224,\x200.22);\x0a\x20\x20\x20\x20\x20\x20color:\x20#82b6ff;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(29,\x20108,\x20224,\x200.45);\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-view-tabs\x20{\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20gap:\x204px;\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(255,255,255,0.06);\x0a\x20\x20\x20\x20\x20\x20padding:\x203px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x207px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-view-tab\x20{\x0a\x20\x20\x20\x20\x20\x20border:\x200;\x0a\x20\x20\x20\x20\x20\x20background:\x20transparent;\x0a\x20\x20\x20\x20\x20\x20color:\x20#cbd5e1;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20\x20\x20padding:\x204px\x2012px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x205px;\x0a\x20\x20\x20\x20\x20\x20cursor:\x20pointer;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-view-tab.active\x20{\x0a\x20\x20\x20\x20\x20\x20background:\x20#1d6ce0;\x0a\x20\x20\x20\x20\x20\x20color:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20font-weight:\x20600;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-view-tab:disabled\x20{\x20opacity:\x200.4;\x20cursor:\x20not-allowed;\x20}\x0a\x20\x20\x20\x20.yj-rs-status\x20{\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20gap:\x2010px;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20\x20\x20color:\x20#c5cbd4;\x0a\x20\x20\x20\x20\x20\x20font-variant-numeric:\x20tabular-nums;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-close\x20{\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(255,255,255,0.08);\x0a\x20\x20\x20\x20\x20\x20color:\x20#f3f5f8;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,255,255,0.14);\x0a\x20\x20\x20\x20\x20\x20border-radius:\x206px;\x0a\x20\x20\x20\x20\x20\x20padding:\x206px\x2014px;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20\x20\x20cursor:\x20pointer;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-close:hover\x20{\x20background:\x20rgba(255,255,255,0.16);\x20}\x0a\x20\x20\x20\x20.yj-rs-body\x20{\x0a\x20\x20\x20\x20\x20\x20flex:\x201;\x0a\x20\x20\x20\x20\x20\x20min-height:\x200;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-stage\x20{\x0a\x20\x20\x20\x20\x20\x20flex:\x201;\x0a\x20\x20\x20\x20\x20\x20min-width:\x200;\x0a\x20\x20\x20\x20\x20\x20position:\x20relative;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20justify-content:\x20center;\x0a\x20\x20\x20\x20\x20\x20padding:\x2020px;\x0a\x20\x20\x20\x20\x20\x20background:\x20radial-gradient(circle\x20at\x20center,\x20#222730\x200%,\x20#14171c\x2075%);\x0a\x20\x20\x20\x20\x20\x20overflow:\x20hidden;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-frame\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20relative;\x0a\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2022px\x2064px\x20rgba(0,\x200,\x200,\x200.65),\x200\x200\x200\x201px\x20rgba(255,255,255,0.14);\x0a\x20\x20\x20\x20\x20\x20border-radius:\x204px;\x0a\x20\x20\x20\x20\x20\x20overflow:\x20hidden;\x0a\x20\x20\x20\x20\x20\x20background:\x20#101216;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-frame\x20canvas\x20{\x0a\x20\x20\x20\x20\x20\x20display:\x20block;\x0a\x20\x20\x20\x20\x20\x20width:\x20100%;\x0a\x20\x20\x20\x20\x20\x20height:\x20100%;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-result-img\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20absolute;\x0a\x20\x20\x20\x20\x20\x20inset:\x200;\x0a\x20\x20\x20\x20\x20\x20width:\x20100%;\x0a\x20\x20\x20\x20\x20\x20height:\x20100%;\x0a\x20\x20\x20\x20\x20\x20object-fit:\x20contain;\x0a\x20\x20\x20\x20\x20\x20background:\x20#101216;\x0a\x20\x20\x20\x20\x20\x20z-index:\x204;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-result-img[hidden]\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20.yj-rs-hint\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20absolute;\x0a\x20\x20\x20\x20\x20\x20left:\x2016px;\x0a\x20\x20\x20\x20\x20\x20bottom:\x2012px;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2011px;\x0a\x20\x20\x20\x20\x20\x20color:\x20rgba(255,255,255,0.62);\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(16,\x2018,\x2022,\x200.72);\x0a\x20\x20\x20\x20\x20\x20padding:\x204px\x2010px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x20999px;\x0a\x20\x20\x20\x20\x20\x20pointer-events:\x20none;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-live-pill\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20absolute;\x0a\x20\x20\x20\x20\x20\x20right:\x2016px;\x0a\x20\x20\x20\x20\x20\x20top:\x2014px;\x0a\x20\x20\x20\x20\x20\x20z-index:\x208;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20gap:\x208px;\x0a\x20\x20\x20\x20\x20\x20padding:\x206px\x2012px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x20999px;\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(18,\x2022,\x2028,\x200.82);\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(130,\x20182,\x20255,\x200.35);\x0a\x20\x20\x20\x20\x20\x20color:\x20#e2e8f0;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20\x20\x20pointer-events:\x20none;\x0a\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(6px);\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-live-pill[hidden]\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20.yj-rs-live-dot\x20{\x0a\x20\x20\x20\x20\x20\x20width:\x208px;\x0a\x20\x20\x20\x20\x20\x20height:\x208px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x2050%;\x0a\x20\x20\x20\x20\x20\x20background:\x20#55a4ff;\x0a\x20\x20\x20\x20\x20\x20box-shadow:\x200\x200\x208px\x20#55a4ff;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-busy-mask\x20{\x0a\x20\x20\x20\x20\x20\x20position:\x20absolute;\x0a\x20\x20\x20\x20\x20\x20inset:\x200;\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(14,\x2017,\x2022,\x200.76);\x0a\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(4px);\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20flex-direction:\x20column;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20justify-content:\x20center;\x0a\x20\x20\x20\x20\x20\x20gap:\x2012px;\x0a\x20\x20\x20\x20\x20\x20z-index:\x2012;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-busy-mask[hidden]\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20.yj-rs-progress-track\x20{\x0a\x20\x20\x20\x20\x20\x20width:\x20240px;\x0a\x20\x20\x20\x20\x20\x20height:\x208px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x20999px;\x0a\x20\x20\x20\x20\x20\x20background:\x20rgba(255,255,255,0.12);\x0a\x20\x20\x20\x20\x20\x20overflow:\x20hidden;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-progress-fill\x20{\x0a\x20\x20\x20\x20\x20\x20height:\x20100%;\x0a\x20\x20\x20\x20\x20\x20width:\x200%;\x0a\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(90deg,\x20#1d6ce0,\x20#55a4ff);\x0a\x20\x20\x20\x20\x20\x20transition:\x20width\x20180ms\x20ease;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-sidebar\x20{\x0a\x20\x20\x20\x20\x20\x20width:\x20348px;\x0a\x20\x20\x20\x20\x20\x20flex:\x200\x200\x20348px;\x0a\x20\x20\x20\x20\x20\x20background:\x20var(--yj-surface-panel,\x20#f8fafc);\x0a\x20\x20\x20\x20\x20\x20color:\x20var(--yj-ink-primary,\x20#1f2937);\x0a\x20\x20\x20\x20\x20\x20border-left:\x201px\x20solid\x20var(--yj-border,\x20#d8dfe8);\x0a\x20\x20\x20\x20\x20\x20overflow-y:\x20auto;\x0a\x20\x20\x20\x20\x20\x20padding:\x2014px;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20flex-direction:\x20column;\x0a\x20\x20\x20\x20\x20\x20gap:\x2012px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-card\x20{\x0a\x20\x20\x20\x20\x20\x20background:\x20var(--yj-surface-card,\x20#ffffff);\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20var(--yj-border,\x20#e2e8f0);\x0a\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x0a\x20\x20\x20\x20\x20\x20padding:\x2012px;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20flex-direction:\x20column;\x0a\x20\x20\x20\x20\x20\x20gap:\x2010px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-card\x20h3\x20{\x0a\x20\x20\x20\x20\x20\x20margin:\x200;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20\x20\x20font-weight:\x20700;\x0a\x20\x20\x20\x20\x20\x20color:\x20#334155;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20center;\x0a\x20\x20\x20\x20\x20\x20justify-content:\x20space-between;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-seg\x20{\x20display:\x20grid;\x20grid-template-columns:\x201fr\x201fr;\x20gap:\x206px;\x20}\x0a\x20\x20\x20\x20.yj-rs-seg-3\x20{\x20display:\x20grid;\x20grid-template-columns:\x20repeat(3,\x201fr);\x20gap:\x206px;\x20}\x0a\x20\x20\x20\x20.yj-rs-btn\x20{\x0a\x20\x20\x20\x20\x20\x20appearance:\x20none;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#cbd5e1;\x0a\x20\x20\x20\x20\x20\x20background:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20color:\x20#334155;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x206px;\x0a\x20\x20\x20\x20\x20\x20padding:\x206px\x208px;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20\x20\x20cursor:\x20pointer;\x0a\x20\x20\x20\x20\x20\x20transition:\x20all\x20120ms\x20ease;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-btn:hover\x20{\x20border-color:\x20#1d6ce0;\x20color:\x20#1d6ce0;\x20}\x0a\x20\x20\x20\x20.yj-rs-btn.active\x20{\x0a\x20\x20\x20\x20\x20\x20background:\x20#1d6ce0;\x0a\x20\x20\x20\x20\x20\x20border-color:\x20#1d6ce0;\x0a\x20\x20\x20\x20\x20\x20color:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20font-weight:\x20600;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-btn.primary\x20{\x0a\x20\x20\x20\x20\x20\x20background:\x20#1d6ce0;\x0a\x20\x20\x20\x20\x20\x20border-color:\x20#1d6ce0;\x0a\x20\x20\x20\x20\x20\x20color:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20font-weight:\x20600;\x0a\x20\x20\x20\x20\x20\x20padding:\x2010px\x2012px;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2013px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-btn.primary:hover\x20{\x20background:\x20#1659bd;\x20}\x0a\x20\x20\x20\x20.yj-rs-btn:disabled\x20{\x20opacity:\x200.55;\x20cursor:\x20not-allowed;\x20}\x0a\x20\x20\x20\x20.yj-rs-studio-list\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x206px;\x20}\x0a\x20\x20\x20\x20.yj-rs-studio-item\x20{\x0a\x20\x20\x20\x20\x20\x20text-align:\x20left;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#cbd5e1;\x0a\x20\x20\x20\x20\x20\x20background:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x207px;\x0a\x20\x20\x20\x20\x20\x20padding:\x208px\x2010px;\x0a\x20\x20\x20\x20\x20\x20cursor:\x20pointer;\x0a\x20\x20\x20\x20\x20\x20display:\x20flex;\x0a\x20\x20\x20\x20\x20\x20align-items:\x20flex-start;\x0a\x20\x20\x20\x20\x20\x20gap:\x209px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-studio-item:hover\x20{\x20border-color:\x20#1d6ce0;\x20}\x0a\x20\x20\x20\x20.yj-rs-studio-item.active\x20{\x0a\x20\x20\x20\x20\x20\x20border-color:\x20#1d6ce0;\x0a\x20\x20\x20\x20\x20\x20background:\x20#eff6ff;\x0a\x20\x20\x20\x20\x20\x20box-shadow:\x20inset\x200\x200\x200\x201px\x20#1d6ce0;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-swatch\x20{\x0a\x20\x20\x20\x20\x20\x20width:\x2024px;\x0a\x20\x20\x20\x20\x20\x20height:\x2024px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x205px;\x0a\x20\x20\x20\x20\x20\x20flex:\x200\x200\x2024px;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(0,0,0,0.16);\x0a\x20\x20\x20\x20\x20\x20margin-top:\x202px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-studio-name\x20{\x20font-size:\x2012px;\x20font-weight:\x20600;\x20color:\x20#0f172a;\x20}\x0a\x20\x20\x20\x20.yj-rs-studio-desc\x20{\x20font-size:\x2011px;\x20color:\x20#64748b;\x20line-height:\x201.35;\x20margin-top:\x202px;\x20}\x0a\x20\x20\x20\x20.yj-rs-field\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20font-size:\x2012px;\x20color:\x20#475569;\x20}\x0a\x20\x20\x20\x20.yj-rs-field-head\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20font-variant-numeric:\x20tabular-nums;\x20}\x0a\x20\x20\x20\x20.yj-rs-field\x20input[type=\x22range\x22]\x20{\x20width:\x20100%;\x20accent-color:\x20#1d6ce0;\x20margin:\x200;\x20}\x0a\x20\x20\x20\x20.yj-rs-select\x20{\x0a\x20\x20\x20\x20\x20\x20width:\x20100%;\x0a\x20\x20\x20\x20\x20\x20padding:\x206px\x208px;\x0a\x20\x20\x20\x20\x20\x20border-radius:\x206px;\x0a\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20#cbd5e1;\x0a\x20\x20\x20\x20\x20\x20background:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20color:\x20#0f172a;\x0a\x20\x20\x20\x20\x20\x20font-size:\x2012px;\x0a\x20\x20\x20\x20}\x0a\x20\x20\x20\x20.yj-rs-check\x20{\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x207px;\x20font-size:\x2012px;\x20color:\x20#334155;\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20.yj-rs-ratio-grid\x20{\x20display:\x20grid;\x20grid-template-columns:\x20repeat(2,\x201fr);\x20gap:\x206px;\x20}\x0a\x20\x20\x20\x20.yj-rs-ratio-grid\x20.yj-rs-btn:last-child:nth-child(odd)\x20{\x20grid-column:\x20span\x202;\x20}\x0a\x20\x20"),
    document["head"]["appendChild"](_0x3038e6));
}
function et(_0x1c54f7) {
  if (
    !_0x1c54f7 ||
    !_0x1c54f7["visible"] ||
    !_0x1c54f7["isMesh"] ||
    _0x1c54f7["isLine"] ||
    _0x1c54f7["isLineSegments"] ||
    _0x1c54f7["isLineSegments2"] ||
    _0x1c54f7["isLine2"]
  )
    return !0x1;
  let _0x127e87 = _0x1c54f7["userData"] || {};
  if (
    _0x127e87["auxiliary"] ||
    _0x127e87["silhouette"] ||
    _0x127e87["isOutline"] ||
    _0x127e87["edgeOverlay"] ||
    _0x127e87["dimension"] ||
    _0x127e87["guide"] ||
    !_0x1c54f7["geometry"] ||
    !_0x1c54f7["geometry"]["attributes"]?.["position"] ||
    _0x1c54f7["geometry"]["attributes"]["position"]["count"] < 0x3
  )
    return !0x1;
  let _0x36d4b4 = _0x127e87["profileSelectionOriginalMaterial"] || _0x1c54f7["material"],
    _0x3a398b = Array["isArray"](_0x36d4b4) ? _0x36d4b4[0x0] : _0x36d4b4;
  return !(
    !_0x3a398b ||
    _0x3a398b["isLineBasicMaterial"] ||
    _0x3a398b["isLineDashedMaterial"] ||
    _0x3a398b["wireframe"]
  );
}
function Ut(_0x2ad322) {
  return _0x2ad322?.["color"]?.["isColor"]
    ? "#" + _0x2ad322["color"]["getHexString"]()["toLowerCase"]()
    : "#d8dce0";
}
function Re(_0x1f04f6, { matId: _0x255cad, isProfile: _0x1d99ae }) {
  let _0x58a9af = Ut(_0x1f04f6),
    _0x292670 = Number["isFinite"](_0x1f04f6?.["opacity"]) ? _0x1f04f6["opacity"] : 0x1,
    _0x336131 = !!_0x1f04f6?.["transparent"] || _0x292670 < 0.98,
    _0x594335 = _0x1d99ae ? "profile" : "part",
    _0x267b32 = String(_0x255cad || "default")["replace"](/\|/g, "_");
  return new _0x1c775b["MeshStandardMaterial"]({
    name:
      "yj|" +
      _0x594335 +
      "|" +
      _0x267b32 +
      "|" +
      _0x58a9af +
      "|" +
      (_0x336131 ? _0x292670["toFixed"](0x2) : "1.00"),
    color: _0x1f04f6?.["color"] ? _0x1f04f6["color"]["clone"]() : new _0x1c775b["Color"](_0x58a9af),
    map: _0x1f04f6?.["map"] || null,
    metalness: _0x1d99ae ? 0.18 : Math["min"](0.25, Number(_0x1f04f6?.["metalness"]) || 0.08),
    roughness: _0x1d99ae ? 0.36 : Number(_0x1f04f6?.["roughness"]) || 0.48,
    transparent: _0x336131,
    opacity: _0x336131 ? Math["max"](0.18, _0x292670) : 0x1,
    side: _0x336131 ? _0x1c775b["DoubleSide"] : _0x1c775b["FrontSide"],
  });
}
function Wt(_0x4306a5) {
  let _0x555993 = _0x4306a5["document"]["read"](),
    _0x5e724c = new Map(
      (_0x555993["entities"] || [])["map"]((_0x1cad6b) => [_0x1cad6b["id"], _0x1cad6b]),
    ),
    _0x28845b = _0x555993["definitions"] || {},
    _0x8985ae = _0x4306a5["viewport"],
    _0x492cd8 = new _0x1c775b["Group"]();
  _0x492cd8["name"] = "render-studio-model";
  let _0x24f7c9 = new _0x1c775b["Matrix4"]()
      ["makeRotationX"](-Math["PI"] / 0x2)
      ["multiply"](new _0x1c775b["Matrix4"]()["makeScale"](0.001, 0.001, 0.001)),
    _0x3eefc6 = [],
    _0x3dce54 = 0x0;
  _0x8985ae["content"]["updateMatrixWorld"](!0x0);
  for (let [_0x2e7dad, _0x4c9b6c] of _0x8985ae["objects"]["entries"]()) {
    if (!_0x4c9b6c || !_0x4c9b6c["visible"] || _0x4c9b6c["userData"]?.["auxiliary"]) continue;
    let _0x482933 = _0x5e724c["get"](_0x2e7dad);
    if (_0x482933?.["hidden"]) continue;
    let _0x477b0a = _0x482933?.["componentId"] ? _0x28845b[_0x482933["componentId"]] : null,
      _0xab9a45 = _0x477b0a?.["kind"] === "profile" || _0x8985ae["profileIds"]?.["has"](_0x2e7dad);
    _0x4c9b6c["traverse"]((_0x3beabf) => {
      if (_0x3beabf?.["isMesh"] && _0x3beabf["visible"] && _0x3beabf["userData"]?.["ownedHalo"]) {
        let _0x206871 = _0x3beabf["geometry"]["clone"](),
          _0x59f23d = new _0x1c775b["Matrix4"]()["multiplyMatrices"](
            _0x24f7c9,
            _0x3beabf["matrixWorld"],
          );
        _0x206871["applyMatrix4"](_0x59f23d);
        let _0x44e6c9 = _0x3beabf["material"]["clone"]();
        _0x3eefc6["push"](_0x206871, _0x44e6c9);
        let _0x569058 = new _0x1c775b["Mesh"](_0x206871, _0x44e6c9);
        ((_0x569058["userData"]["skipGlbExport"] = !0x0),
          (_0x569058["raycast"] = () => {}),
          (_0x569058["renderOrder"] = 0x4),
          _0x492cd8["add"](_0x569058));
        return;
      }
      if (!et(_0x3beabf)) return;
      let _0x2f2574 =
          _0x3beabf["userData"]?.["profileSelectionOriginalMaterial"] || _0x3beabf["material"],
        _0x5b92b7 =
          _0x3beabf["userData"]?.["partIndex"] ??
          _0x3beabf["parent"]?.["userData"]?.["partIndex"] ??
          0x0,
        _0x31e02a = _0x477b0a?.["meshData"]?.["parts"]?.[_0x5b92b7]?.["role"] || "",
        _0x4817d0 = String(_0x5b92b7),
        _0x5c17bf =
          _0x3beabf["userData"]?.["materialId"] ||
          _0x482933?.["partMaterials"]?.[_0x4817d0] ||
          _0x482933?.["materialId"] ||
          _0x477b0a?.["partMaterials"]?.[_0x4817d0] ||
          _0x477b0a?.["materialId"] ||
          "";
      _0x477b0a?.["lightChannelSpec"] && _0x31e02a === "light-diffuser"
        ? (_0x5c17bf =
            _0x477b0a["lightChannelSpec"]["enabled"] !== !0x1
              ? "light-emissive-" +
                Math["round"](_0x477b0a["lightChannelSpec"]["brightness"] ?? 0x55)
              : "plastic-clear")
        : _0x477b0a?.["lightChannelSpec"] &&
          _0x31e02a === "light-housing" &&
          (_0x5c17bf =
            _0x477b0a["lightChannelSpec"]["housingColor"] === "silver"
              ? "aluminum-natural"
              : "aluminum-black");
      let _0x50583d = _0x3beabf["geometry"]["clone"]();
      _0x50583d["attributes"]["normal"] || _0x50583d["computeVertexNormals"]();
      let _0x5dd142 = new _0x1c775b["Matrix4"]()["multiplyMatrices"](
        _0x24f7c9,
        _0x3beabf["matrixWorld"],
      );
      (_0x50583d["applyMatrix4"](_0x5dd142),
        _0x50583d["computeBoundingBox"](),
        _0x3eefc6["push"](_0x50583d));
      let _0xa4ee88;
      Array["isArray"](_0x2f2574)
        ? (_0xa4ee88 = _0x2f2574["map"]((_0x27c9e5) => {
            let _0x28e9d6 = Re(_0x27c9e5, { matId: _0x5c17bf, isProfile: _0xab9a45 });
            return (_0x3eefc6["push"](_0x28e9d6), _0x28e9d6);
          }))
        : ((_0xa4ee88 = Re(_0x2f2574, { matId: _0x5c17bf, isProfile: _0xab9a45 })),
          _0x3eefc6["push"](_0xa4ee88));
      let _0x33db22 = new _0x1c775b["Mesh"](_0x50583d, _0xa4ee88);
      (_0x492cd8["add"](_0x33db22), _0x3dce54++);
    });
  }
  if (
    (_0x8985ae["plannedContent"] &&
      _0x8985ae["plannedContent"]["children"]?.["length"] &&
      (_0x8985ae["plannedContent"]["updateMatrixWorld"](!0x0),
      _0x8985ae["plannedContent"]["traverse"]((_0xcbe510) => {
        if (!et(_0xcbe510)) return;
        let _0x213028 = _0xcbe510["material"],
          _0x384b2e = _0xcbe510["userData"]?.["materialId"] || "steel-polished",
          _0x958feb = _0xcbe510["geometry"]["clone"]();
        _0x958feb["attributes"]["normal"] || _0x958feb["computeVertexNormals"]();
        let _0x150fe6 = new _0x1c775b["Matrix4"]()["multiplyMatrices"](
          _0x24f7c9,
          _0xcbe510["matrixWorld"],
        );
        (_0x958feb["applyMatrix4"](_0x150fe6),
          _0x958feb["computeBoundingBox"](),
          _0x3eefc6["push"](_0x958feb));
        let _0x4ccb77 = Array["isArray"](_0x213028)
          ? _0x213028["map"]((_0x5385dd) => {
              let _0x297942 = Re(_0x5385dd, { matId: _0x384b2e, isProfile: !0x1 });
              return (_0x3eefc6["push"](_0x297942), _0x297942);
            })
          : (() => {
              let _0x2ed282 = Re(_0x213028, { matId: _0x384b2e, isProfile: !0x1 });
              return (_0x3eefc6["push"](_0x2ed282), _0x2ed282);
            })();
        (_0x492cd8["add"](new _0x1c775b["Mesh"](_0x958feb, _0x4ccb77)), _0x3dce54++);
      })),
    _0x3dce54 === 0x0)
  )
    return null;
  let _0x154bc9 = new _0x1c775b["Box3"]()["setFromObject"](_0x492cd8),
    _0x1743bf = _0x154bc9["getCenter"](new _0x1c775b["Vector3"]()),
    _0xe4a444 = _0x154bc9["getSize"](new _0x1c775b["Vector3"]());
  return (
    _0x492cd8["position"]["set"](-_0x1743bf["x"], -_0x154bc9["min"]["y"], -_0x1743bf["z"]),
    _0x492cd8["updateMatrixWorld"](!0x0),
    {
      group: _0x492cd8,
      size: _0xe4a444,
      async exportGlb() {
        let _0x2f7f7c = [];
        _0x492cd8["traverse"]((_0x2052e7) => {
          _0x2052e7["userData"]?.["skipGlbExport"] &&
            _0x2052e7["visible"] &&
            ((_0x2052e7["visible"] = !0x1), _0x2f7f7c["push"](_0x2052e7));
        });
        let _0x7a6ba0 = new _0x2579b2();
        try {
          return await new Promise((_0xd2cce7, _0x5622a9) => {
            _0x7a6ba0["parse"](
              _0x492cd8,
              (_0x4f9c02) => _0xd2cce7(new Uint8Array(_0x4f9c02)),
              (_0x361211) => _0x5622a9(_0x361211),
              { binary: !0x0, onlyVisible: !0x0 },
            );
          });
        } finally {
          for (let _0x401820 of _0x2f7f7c) _0x401820["visible"] = !0x0;
        }
      },
      dispose() {
        for (let _0xb002f2 of _0x3eefc6)
          try {
            _0xb002f2["dispose"]?.();
          } catch {}
      },
    }
  );
}
function Gt(_0x425614, _0x18349d, _0xf5c34b) {
  let _0x5c515e = Math["max"](0.4, _0x18349d["x"], _0x18349d["z"]),
    _0x364a63 = Math["max"](0.4, _0x18349d["y"]),
    _0x430856 = Math["sqrt"](_0x5c515e * _0x5c515e + _0x364a63 * _0x364a63) * 0.56,
    _0x22a939 = _0x1c775b["MathUtils"]["degToRad"](0x24),
    _0x45066d = _0x430856 / Math["tan"](_0x22a939 / 0x2),
    _0x5da5c9 = _0x430856 / (Math["tan"](_0x22a939 / 0x2) * Math["max"](0.55, _0xf5c34b)),
    _0x142f16 = Math["max"](_0x45066d, _0x5da5c9) * 1.18,
    _0x131934 = new _0x1c775b["Vector3"](0x0, _0x364a63 * 0.47, 0x0);
  return _0x425614 === "front"
    ? { pos: new _0x1c775b["Vector3"](0x0, _0x364a63 * 0.48, _0x142f16), target: _0x131934 }
    : _0x425614 === "low"
      ? {
          pos: new _0x1c775b["Vector3"](
            _0x142f16 * 0.58,
            Math["max"](0.28, _0x364a63 * 0.24),
            _0x142f16 * 0.82,
          ),
          target: new _0x1c775b["Vector3"](0x0, _0x364a63 * 0.52, 0x0),
        }
      : _0x425614 === "high"
        ? {
            pos: new _0x1c775b["Vector3"](
              _0x142f16 * 0.65,
              _0x364a63 * 0.95 + _0x142f16 * 0.45,
              _0x142f16 * 0.72,
            ),
            target: _0x131934,
          }
        : {
            pos: new _0x1c775b["Vector3"](
              _0x142f16 * 0.62,
              _0x364a63 * 0.56 + _0x142f16 * 0.14,
              _0x142f16 * 0.82,
            ),
            target: _0x131934,
          };
}
async function Vt(_0x3ae44b) {
  Lt();
  let _0x1b37c8 = Wt(_0x3ae44b);
  if (!_0x1b37c8) {
    _0x3ae44b["ui"]["message"]("当前工程还没有可渲染的模型，请先绘制铝型材或板件。", !0x0);
    return;
  }
  let _0x2afdbe = window["desktop"]?.["renderStudioStatus"]
      ? await window["desktop"]["renderStudioStatus"]()
      : { available: !0x1, reason: "请在桌面版工作台中使用\x20Cycles\x20照片级渲染" },
    _0x1d550c = {
      studioId: "retro-warm",
      samples: 0x40,
      warmth: 0xed8,
      lightIntensity: 0x1,
      rotationDeg: 0x12,
      exposure: 1.02,
      cabinetLight: !0x1,
      aluminumFinish: "keep",
      aspectId: "3:4",
      resolutionId: "2k",
      dofEnabled: !0x1,
      autoLiveRender: !0x0,
      rendering: !0x1,
      renderKind: null,
      viewTab: "3d",
      lastRender: null,
      cachedGlb: null,
    },
    _0x2193c5 = document["createElement"]("div");
  ((_0x2193c5["className"] = "yj-rs-overlay"),
    (_0x2193c5["innerHTML"] =
      "\x0a\x20\x20\x20\x20<div\x20class=\x22yj-rs-topbar\x22>\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-title\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<span>峻晨木业\x20·\x20Cycles\x20照片级渲染工作室</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22yj-rs-badge\x22>Blender\x20Cycles\x20+\x20Intel\x20OIDN\x20降噪</span>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-view-tabs\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-view-tab\x20active\x22\x20data-tab=\x223d\x22>3D\x20构图机位</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-view-tab\x22\x20data-tab=\x22photo\x22\x20disabled>照片级成图</button>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-status\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<span\x20data-el=\x22status-text\x22>" +
      (_0x2afdbe["available"]
        ? "拖转左侧\x203D\x20构图后，点击右侧「开始照片级渲染」"
        : _0x2afdbe["reason"] || "渲染引擎未就绪") +
      "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-close\x22\x20data-el=\x22close-btn\x22>返回工作台\x20(Esc)</button>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20<div\x20class=\x22yj-rs-body\x22>\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-stage\x22\x20data-el=\x22stage\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-frame\x22\x20data-el=\x22frame\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<img\x20class=\x22yj-rs-result-img\x22\x20data-el=\x22result-img\x22\x20alt=\x22照片级效果图\x22\x20hidden\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-live-pill\x22\x20data-el=\x22live-pill\x22\x20hidden>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22yj-rs-live-dot\x22></span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20data-el=\x22live-text\x22>正在实时光追刷新…</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-hint\x22>左键环绕\x20·\x20右键平移\x20·\x20滚轮缩放\x20·\x20停稳\x200.4\x20秒自动实时光追成图</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-busy-mask\x22\x20data-el=\x22busy-mask\x22\x20hidden>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:15px;font-weight:600\x22\x20data-el=\x22busy-title\x22>正在进行\x20Cycles\x20照片级光追渲染…</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-progress-track\x22><div\x20class=\x22yj-rs-progress-fill\x22\x20data-el=\x22busy-fill\x22></div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22font-size:12px;color:#cbd5e1;font-variant-numeric:tabular-nums\x22\x20data-el=\x22busy-sub\x22>准备模型中…</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-close\x22\x20data-el=\x22busy-cancel\x22>取消渲染</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20<aside\x20class=\x22yj-rs-sidebar\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22yj-rs-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3><span>照片级渲染（零噪点）</span></h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-check\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20checked\x20data-input=\x22autoLiveRender\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span>转动松手后自动实时光追刷新</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-seg-3\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x22\x20data-samples=\x2232\x22>32\x20快速</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x20active\x22\x20data-samples=\x2264\x22>64\x20标准</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x22\x20data-samples=\x22128\x22>128\x20极致</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x20primary\x22\x20data-el=\x22render-btn\x22\x20" +
      (_0x2afdbe["available"] ? "" : "disabled") +
      ">立即高清渲染当前视角</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22yj-rs-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3><span>棚景空间</span><span\x20style=\x22font-weight:400;color:#64748b\x22>实拍\x202K\x20HDRI\x20+\x20PBR</span></h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-studio-list\x22\x20data-el=\x22studio-list\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22yj-rs-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3><span>灯光与氛围</span></h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-field\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-field-head\x22><span>色温（暖光\x20→\x20日光）</span><strong\x20data-val=\x22warmth\x22>3200K</strong></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22range\x22\x20min=\x222700\x22\x20max=\x226000\x22\x20step=\x22100\x22\x20value=\x223200\x22\x20data-input=\x22warmth\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-field\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-field-head\x22><span>灯光强度</span><strong\x20data-val=\x22lightIntensity\x22>1.05x</strong></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22range\x22\x20min=\x220.5\x22\x20max=\x221.8\x22\x20step=\x220.05\x22\x20value=\x221.05\x22\x20data-input=\x22lightIntensity\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-field\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-field-head\x22><span>主光方向旋转</span><strong\x20data-val=\x22rotationDeg\x22>18°</strong></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22range\x22\x20min=\x220\x22\x20max=\x22360\x22\x20step=\x226\x22\x20value=\x2218\x22\x20data-input=\x22rotationDeg\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-field\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-field-head\x22><span>画面曝光</span><strong\x20data-val=\x22exposure\x22>1.04</strong></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22range\x22\x20min=\x220.65\x22\x20max=\x221.5\x22\x20step=\x220.02\x22\x20value=\x221.04\x22\x20data-input=\x22exposure\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-check\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20data-input=\x22cabinetLight\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span>开启柜顶暖光补光灯（封闭展示柜专用）</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22yj-rs-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3><span>铝型材表面工艺</span></h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20class=\x22yj-rs-select\x22\x20data-input=\x22aluminumFinish\x22></select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22yj-rs-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3><span>画幅比例与机位</span></h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-ratio-grid\x22\x20data-el=\x22ratio-grid\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-seg\x22\x20style=\x22margin-top:4px\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x22\x20data-cam=\x22hero\x22>45°\x20黄金角</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x22\x20data-cam=\x22front\x22>正视立面</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x22\x20data-cam=\x22low\x22>低角仰拍</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x22\x20data-cam=\x22high\x22>高角俯拍</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22yj-rs-check\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20data-input=\x22dofEnabled\x22\x20/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span>开启镜头景深虚化（焦外柔和）</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22yj-rs-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3><span>分辨率与保存成图</span></h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20class=\x22yj-rs-select\x22\x20data-input=\x22resolutionId\x22></select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-seg\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x20primary\x22\x20data-export=\x22png\x22\x20" +
      (_0x2afdbe["available"] ? "" : "disabled") +
      ">导出\x20PNG\x20无损</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20class=\x22yj-rs-btn\x20primary\x22\x20data-export=\x22jpg\x22\x20" +
      (_0x2afdbe["available"] ? "" : "disabled") +
      ">导出\x20JPG\x20分享</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>\x0a\x20\x20\x20\x20\x20\x20</aside>\x0a\x20\x20\x20\x20</div>\x0a\x20\x20"),
    document["body"]["appendChild"](_0x2193c5));
  let _0x55c92c = (_0xc6e55b) => _0x2193c5["querySelector"](_0xc6e55b),
    _0x5fd154 = _0x55c92c("[data-el=\x22stage\x22]"),
    _0x10635a = _0x55c92c("[data-el=\x22frame\x22]"),
    _0x661a05 = _0x55c92c("[data-el=\x22result-img\x22]"),
    _0x3892c1 = _0x55c92c("[data-el=\x22status-text\x22]"),
    _0x4694c8 = _0x55c92c("[data-el=\x22busy-mask\x22]"),
    _0xe8e592 = _0x55c92c("[data-el=\x22busy-title\x22]"),
    _0x258e3b = _0x55c92c("[data-el=\x22busy-fill\x22]"),
    _0x16606a = _0x55c92c("[data-el=\x22busy-sub\x22]"),
    _0x1e5334 = _0x55c92c("[data-el=\x22live-pill\x22]"),
    _0x2bb0f2 = _0x55c92c("[data-el=\x22live-text\x22]"),
    _0x3f987d = _0x55c92c("[data-el=\x22render-btn\x22]"),
    _0x113004 = _0x55c92c("[data-tab=\x223d\x22]"),
    _0xe9c2d9 = _0x55c92c("[data-tab=\x22photo\x22]"),
    _0x1aef79 = _0x55c92c("[data-el=\x22studio-list\x22]");
  for (let _0x4e0cb1 of Fe) {
    let _0x5679dd = document["createElement"]("button");
    ((_0x5679dd["type"] = "button"),
      (_0x5679dd["className"] =
        "yj-rs-studio-item" + (_0x4e0cb1["id"] === _0x1d550c["studioId"] ? "\x20active" : "")),
      (_0x5679dd["dataset"]["studio"] = _0x4e0cb1["id"]),
      (_0x5679dd["innerHTML"] =
        "\x0a\x20\x20\x20\x20\x20\x20<span\x20class=\x22yj-rs-swatch\x22\x20style=\x22background:" +
        _0x4e0cb1["bgColor"] +
        "\x22></span>\x0a\x20\x20\x20\x20\x20\x20<span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-studio-name\x22>" +
        _0x4e0cb1["name"] +
        "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22yj-rs-studio-desc\x22>" +
        _0x4e0cb1["desc"] +
        "</div>\x0a\x20\x20\x20\x20\x20\x20</span>\x0a\x20\x20\x20\x20"),
      _0x1aef79["appendChild"](_0x5679dd));
  }
  let _0x5e4a36 = _0x55c92c("[data-input=\x22aluminumFinish\x22]");
  for (let _0x4b2a9d of Le) {
    let _0x390fc8 = document["createElement"]("option");
    ((_0x390fc8["value"] = _0x4b2a9d["id"]),
      (_0x390fc8["textContent"] = _0x4b2a9d["label"]),
      _0x5e4a36["appendChild"](_0x390fc8));
  }
  let _0x59e66d = _0x55c92c("[data-el=\x22ratio-grid\x22]");
  for (let _0x5ecc4a of ce) {
    let _0x1f31c5 = document["createElement"]("button");
    ((_0x1f31c5["type"] = "button"),
      (_0x1f31c5["className"] =
        "yj-rs-btn" + (_0x5ecc4a["id"] === _0x1d550c["aspectId"] ? "\x20active" : "")),
      (_0x1f31c5["dataset"]["ratio"] = _0x5ecc4a["id"]),
      (_0x1f31c5["textContent"] = _0x5ecc4a["label"]),
      _0x59e66d["appendChild"](_0x1f31c5));
  }
  let _0x4b2486 = _0x55c92c("[data-input=\x22resolutionId\x22]");
  for (let _0x63334b of Me) {
    let _0x2584b8 = document["createElement"]("option");
    ((_0x2584b8["value"] = _0x63334b["id"]),
      (_0x2584b8["textContent"] = _0x63334b["label"]),
      _0x63334b["id"] === _0x1d550c["resolutionId"] && (_0x2584b8["selected"] = !0x0),
      _0x4b2486["appendChild"](_0x2584b8));
  }
  let _0x38f29f = new _0x1c775b["WebGLRenderer"]({ antialias: !0x0 });
  ((_0x38f29f["toneMapping"] = _0x1c775b["ACESFilmicToneMapping"]),
    (_0x38f29f["toneMappingExposure"] = 1.05),
    (_0x38f29f["outputColorSpace"] = _0x1c775b["SRGBColorSpace"]),
    _0x10635a["appendChild"](_0x38f29f["domElement"]));
  let _0x532417 = new _0x1c775b["Scene"]();
  ((_0x532417["background"] = new _0x1c775b["Color"]("#e8dfd4")),
    _0x532417["add"](_0x1b37c8["group"]));
  let _0x20b955 = new _0x1c775b["MeshStandardMaterial"]({
      color: "#d7c3ab",
      roughness: 0.68,
      metalness: 0x0,
    }),
    _0x146630 = new _0x1c775b["Mesh"](new _0x1c775b["PlaneGeometry"](0xe, 0xe), _0x20b955);
  ((_0x146630["rotation"]["x"] = -Math["PI"] / 0x2),
    (_0x146630["position"]["y"] = -0.001),
    _0x532417["add"](_0x146630));
  function _0x3d9140() {
    _0x1d550c["studioId"] === "retro-warm"
      ? ((_0x532417["background"] = new _0x1c775b["Color"]("#eae1d5")),
        _0x20b955["color"]["set"]("#cfa882"))
      : _0x1d550c["studioId"] === "minimal-cement"
        ? ((_0x532417["background"] = new _0x1c775b["Color"]("#e4e0d8")),
          _0x20b955["color"]["set"]("#d2cdc4"))
        : ((_0x532417["background"] = new _0x1c775b["Color"]("#f4f5f7")),
          _0x20b955["color"]["set"]("#eceef2"));
  }
  _0x3d9140();
  let _0x13d29f = new _0x1c775b["HemisphereLight"](0xffffff, 0x8a929e, 1.35),
    _0x49d6e5 = new _0x1c775b["DirectionalLight"](0xfff5e8, 1.6);
  _0x49d6e5["position"]["set"](0x3, 0x5, 0x4);
  let _0x242d36 = new _0x1c775b["DirectionalLight"](0xdbeafe, 0.7);
  (_0x242d36["position"]["set"](-0x4, 0x3, -0x2),
    _0x532417["add"](_0x13d29f, _0x49d6e5, _0x242d36));
  let _0x69a2ad = new _0x1c775b["PerspectiveCamera"](0x24, 0x3 / 0x4, 0.02, 0x64),
    _0x1b314a = new _0xa0a90(_0x69a2ad, _0x38f29f["domElement"]);
  ((_0x1b314a["enableDamping"] = !0x0),
    (_0x1b314a["dampingFactor"] = 0.08),
    (_0x1b314a["maxPolarAngle"] = Math["PI"] * 0.495),
    (_0x1b314a["minDistance"] = 0.25),
    (_0x1b314a["maxDistance"] = 0x19));
  let _0x3676da = !0x1,
    _0x23dcc3 = 0x0;
  function _0x4a5bf8() {
    let _0x549780 = ce["find"]((_0x378741) => _0x378741["id"] === _0x1d550c["aspectId"]) || ce[0x0];
    return _0x549780["w"] / _0x549780["h"];
  }
  function _0x488768(_0x2b2fcc) {
    let _0x154588 = Me["find"]((_0x305c33) => _0x305c33["id"] === _0x2b2fcc) || Me[0x1],
      _0x4b6bb3 = ce["find"]((_0xea0a36) => _0xea0a36["id"] === _0x1d550c["aspectId"]) || ce[0x0],
      _0x539ba1 = _0x4b6bb3["w"] / _0x4b6bb3["h"],
      _0x501e0 =
        _0x539ba1 >= 0x1 ? _0x154588["longEdge"] : Math["round"](_0x154588["longEdge"] * _0x539ba1),
      _0x83a6d3 =
        _0x539ba1 >= 0x1 ? Math["round"](_0x154588["longEdge"] / _0x539ba1) : _0x154588["longEdge"];
    return { width: _0x501e0, height: _0x83a6d3, res: _0x154588, ratio: _0x4b6bb3 };
  }
  function _0x5de120(_0x3eb3d1) {
    ((_0x1d550c["viewTab"] = _0x3eb3d1),
      _0x113004["classList"]["toggle"]("active", _0x3eb3d1 === "3d"),
      _0xe9c2d9["classList"]["toggle"]("active", _0x3eb3d1 === "photo"),
      (_0x661a05["hidden"] = _0x3eb3d1 !== "photo" || !_0x1d550c["lastRender"]));
    let _0x5d9e6d = _0x2193c5["querySelector"](".yj-rs-hint");
    _0x5d9e6d &&
      (_0x5d9e6d["textContent"] =
        _0x3eb3d1 === "photo"
          ? "当前为照片级成图\x20·\x20直接拖动或滚轮即可调整角度，松手自动光追刷新"
          : "左键环绕\x20·\x20右键平移\x20·\x20滚轮缩放\x20·\x20停稳\x200.4\x20秒自动实时光追成图");
  }
  let _0x1f9a0e = 0x0,
    _0xf2959c = 0x0;
  function _0x5b24c6() {
    (clearTimeout(_0x1f9a0e),
      _0x1d550c["rendering"] &&
        _0x1d550c["renderKind"] === "live" &&
        window["desktop"]?.["renderStudioCancel"]?.());
  }
  function _0x161159(_0x54eca3 = 0x1a4) {
    if (
      !_0x1d550c["autoLiveRender"] ||
      !_0x2afdbe["available"] ||
      _0x3676da ||
      (_0x1d550c["rendering"] && _0x1d550c["renderKind"] !== "live")
    )
      return;
    _0x5b24c6();
    let _0x30a5ae = ++_0xf2959c;
    _0x1f9a0e = setTimeout(() => {
      _0x3676da ||
        _0x30a5ae !== _0xf2959c ||
        (_0x1d550c["rendering"] && _0x1d550c["renderKind"] !== "live") ||
        _0x3f208b({ kind: "live", format: "png" });
    }, _0x54eca3);
  }
  (_0x661a05["addEventListener"]("pointerdown", (_0x381854) => {
    _0x1d550c["viewTab"] === "photo" &&
      (_0x5b24c6(),
      _0x5de120("3d"),
      _0x38f29f["domElement"]["dispatchEvent"](new PointerEvent("pointerdown", _0x381854)));
  }),
    _0x661a05["addEventListener"](
      "wheel",
      (_0x4a5ef8) => {
        _0x1d550c["viewTab"] === "photo" &&
          (_0x5b24c6(),
          _0x5de120("3d"),
          _0x38f29f["domElement"]["dispatchEvent"](new WheelEvent("wheel", _0x4a5ef8)),
          _0x161159(0x1e0));
      },
      { passive: !0x1 },
    ),
    _0x1b314a["addEventListener"]("start", () => {
      _0x5b24c6();
    }),
    _0x1b314a["addEventListener"]("end", () => {
      _0x161159(0x1a4);
    }),
    _0x38f29f["domElement"]["addEventListener"](
      "wheel",
      () => {
        _0x161159(0x208);
      },
      { passive: !0x0 },
    ));
  function _0x4bff04(_0x4cef34) {
    let { pos: _0x2a75ab, target: _0x9d2a68 } = Gt(_0x4cef34, _0x1b37c8["size"], _0x4a5bf8());
    (_0x69a2ad["position"]["copy"](_0x2a75ab),
      _0x1b314a["target"]["copy"](_0x9d2a68),
      _0x1b314a["update"](),
      _0x5de120("3d"),
      _0x161159(0x104));
  }
  function _0x10fdee() {
    if (_0x3676da) return;
    let _0x4dd718 = _0x5fd154["getBoundingClientRect"](),
      _0x305597 = Math["max"](0xf0, _0x4dd718["width"] - 0x28),
      _0x2d00e9 = Math["max"](0xf0, _0x4dd718["height"] - 0x28),
      _0x271c9f = _0x4a5bf8(),
      _0x1a464c = _0x305597,
      _0x23778c = _0x1a464c / _0x271c9f;
    (_0x23778c > _0x2d00e9 && ((_0x23778c = _0x2d00e9), (_0x1a464c = _0x23778c * _0x271c9f)),
      (_0x1a464c = Math["max"](0xc8, Math["floor"](_0x1a464c))),
      (_0x23778c = Math["max"](0xc8, Math["floor"](_0x23778c))),
      (_0x10635a["style"]["width"] = _0x1a464c + "px"),
      (_0x10635a["style"]["height"] = _0x23778c + "px"),
      _0x38f29f["setPixelRatio"](Math["min"](window["devicePixelRatio"] || 0x1, 0x2)),
      _0x38f29f["setSize"](_0x1a464c, _0x23778c, !0x1),
      (_0x69a2ad["aspect"] = _0x1a464c / _0x23778c),
      _0x69a2ad["updateProjectionMatrix"]());
  }
  let _0x4f5573 = window["desktop"]?.["onRenderStudioProgress"]
    ? window["desktop"]["onRenderStudioProgress"]((_0x5075b5) => {
        if (!_0x1d550c["rendering"] || _0x3676da) return;
        let _0xf5b826 = Math["max"](0x0, Math["min"](0x64, Number(_0x5075b5?.["pct"]) || 0x0));
        _0x1d550c["renderKind"] === "live"
          ? (_0x2bb0f2["textContent"] =
              _0x5075b5?.["message"] || "正在实时光追刷新…\x20" + _0xf5b826 + "%")
          : ((_0x258e3b["style"]["width"] = _0xf5b826 + "%"),
            (_0x16606a["textContent"] =
              _0x5075b5?.["message"] || "正在渲染…\x20" + _0xf5b826 + "%"));
      })
    : () => {};
  async function _0x3f208b({
    kind: _0x43c8fa = "full",
    resId: _0x422ccb = _0x1d550c["resolutionId"],
    format: _0x4f8c2f = "png",
  } = {}) {
    if (!_0x2afdbe["available"] || _0x3676da) return null;
    if (_0x1d550c["rendering"]) {
      if (_0x1d550c["renderKind"] === "live" && _0x43c8fa !== "live")
        (_0x5b24c6(), await new Promise((_0x479474) => setTimeout(_0x479474, 0x3c)));
      else return null;
    }
    ((_0x1d550c["rendering"] = !0x0), (_0x1d550c["renderKind"] = _0x43c8fa));
    let _0x1fadf4 = _0x43c8fa === "live",
      _0x3bc702 = _0x43c8fa === "export";
    _0x1fadf4 || (_0x3f987d["disabled"] = !0x0);
    let {
        width: _0x4729fc,
        height: _0x18abd9,
        res: _0x4e5fe0,
        ratio: _0x11fc50,
      } = _0x488768(_0x422ccb),
      _0xaaf4b3 = _0x1fadf4
        ? 0x300
        : _0x3bc702
          ? _0x4e5fe0["longEdge"]
          : Math["min"](0x500, _0x4e5fe0["longEdge"]),
      _0x165aec = _0x11fc50["w"] / _0x11fc50["h"],
      _0x1df713 = _0x165aec >= 0x1 ? _0xaaf4b3 : Math["round"](_0xaaf4b3 * _0x165aec),
      _0x5e6081 = _0x165aec >= 0x1 ? Math["round"](_0xaaf4b3 / _0x165aec) : _0xaaf4b3,
      _0x434fb8 = _0x1fadf4 ? 0x10 : _0x1d550c["samples"];
    _0x1fadf4
      ? ((_0x1e5334["hidden"] = !0x1), (_0x2bb0f2["textContent"] = "正在实时光追刷新…"))
      : ((_0x4694c8["hidden"] = !0x1),
        (_0xe8e592["textContent"] = _0x3bc702
          ? "正在\x20Cycles\x20导出\x20" +
            _0x4e5fe0["label"] +
            "（" +
            _0x4729fc +
            "×" +
            _0x18abd9 +
            "\x20" +
            _0x4f8c2f["toUpperCase"]() +
            "）…"
          : "正在\x20Cycles\x20高清渲染（" +
            _0x1df713 +
            "×" +
            _0x5e6081 +
            "\x20·\x20" +
            _0x434fb8 +
            "\x20SPP）…"),
        (_0x258e3b["style"]["width"] = "6%"),
        (_0x16606a["textContent"] = "正在打包\x203D\x20铝型材模型…"));
    try {
      (_0x1d550c["cachedGlb"] || (_0x1d550c["cachedGlb"] = await _0x1b37c8["exportGlb"]()),
        _0x1fadf4 ||
          ((_0x258e3b["style"]["width"] = "14%"),
          (_0x16606a["textContent"] = "正在启动\x20Blender\x20Cycles\x20+\x20Intel\x20OIDN…")));
      let _0x56c1ef = await window["desktop"]["renderStudioRun"](_0x1d550c["cachedGlb"], {
        studioId: _0x1d550c["studioId"],
        aluminumFinish: _0x1d550c["aluminumFinish"],
        width: _0x3bc702 ? _0x4729fc : _0x1df713,
        height: _0x3bc702 ? _0x18abd9 : _0x5e6081,
        samples: _0x434fb8,
        warmth: _0x1d550c["warmth"],
        lightIntensity: _0x1d550c["lightIntensity"],
        rotationDeg: _0x1d550c["rotationDeg"],
        exposure: _0x1d550c["exposure"],
        cabinetLight: _0x1d550c["cabinetLight"],
        dofEnabled: _0x1d550c["dofEnabled"],
        fovDeg: 0x24,
        format: _0x4f8c2f,
        camera: {
          position: [
            _0x69a2ad["position"]["x"],
            _0x69a2ad["position"]["y"],
            _0x69a2ad["position"]["z"],
          ],
          target: [_0x1b314a["target"]["x"], _0x1b314a["target"]["y"], _0x1b314a["target"]["z"]],
        },
      });
      if (_0x3676da) return null;
      ((_0x1d550c["lastRender"] = {
        ..._0x56c1ef,
        studioId: _0x1d550c["studioId"],
        aspectId: _0x1d550c["aspectId"],
        resId: _0x422ccb,
      }),
        (_0x661a05["src"] = "data:" + _0x56c1ef["mime"] + ";base64," + _0x56c1ef["base64"]),
        (_0xe9c2d9["disabled"] = !0x1),
        _0x5de120("photo"));
      let _0x3b6470 = (_0x56c1ef["elapsedMs"] / 0x3e8)["toFixed"](0x1);
      return (
        (_0x3892c1["textContent"] = _0x1fadf4
          ? "实时光追已更新\x20·\x20" +
            _0x56c1ef["width"] +
            "×" +
            _0x56c1ef["height"] +
            "\x20·\x20" +
            _0x3b6470 +
            "s（松手自动刷新）"
          : "Cycles\x20高清渲染完成\x20·\x20" +
            _0x56c1ef["width"] +
            "×" +
            _0x56c1ef["height"] +
            "\x20·\x20" +
            _0x3b6470 +
            "s（Intel\x20OIDN\x20零噪点）"),
        _0x1d550c["lastRender"]
      );
    } catch (_0x181f73) {
      if (!_0x3676da) {
        let _0x36478b = _0x181f73?.["message"] || String(_0x181f73);
        _0x36478b["includes"]("取消") ||
          ((_0x3892c1["textContent"] = "渲染失败：" + _0x36478b),
          _0x1fadf4 || _0x3ae44b["ui"]["message"]("Cycles\x20渲染失败：" + _0x36478b, !0x0));
      }
      return null;
    } finally {
      ((_0x1d550c["rendering"] = !0x1),
        (_0x1d550c["renderKind"] = null),
        (_0x3f987d["disabled"] = !_0x2afdbe["available"]),
        (_0x4694c8["hidden"] = !0x0),
        (_0x1e5334["hidden"] = !0x0));
    }
  }
  (_0x113004["addEventListener"]("click", () => {
    (_0x5b24c6(), _0x5de120("3d"));
  }),
    _0xe9c2d9["addEventListener"]("click", () => {
      _0x1d550c["lastRender"] && _0x5de120("photo");
    }),
    _0x55c92c("[data-input=\x22autoLiveRender\x22]")["addEventListener"]("change", (_0x2ea517) => {
      ((_0x1d550c["autoLiveRender"] = _0x2ea517["target"]["checked"]),
        _0x1d550c["autoLiveRender"] && _0x161159(0xfa));
    }),
    _0x2193c5["querySelectorAll"]("[data-samples]")["forEach"]((_0x369b4d) => {
      _0x369b4d["addEventListener"]("click", () => {
        ((_0x1d550c["samples"] = Number(_0x369b4d["dataset"]["samples"]) || 0x40),
          _0x2193c5["querySelectorAll"]("[data-samples]")["forEach"]((_0x2fe978) =>
            _0x2fe978["classList"]["toggle"](
              "active",
              Number(_0x2fe978["dataset"]["samples"]) === _0x1d550c["samples"],
            ),
          ));
      });
    }),
    _0x3f987d["addEventListener"]("click", () => _0x3f208b({ kind: "full", format: "png" })),
    _0x55c92c("[data-el=\x22busy-cancel\x22]")["addEventListener"]("click", () =>
      window["desktop"]?.["renderStudioCancel"]?.(),
    ),
    _0x1aef79["addEventListener"]("click", (_0x271da9) => {
      let _0x6a034 = _0x271da9["target"]["closest"]("[data-studio]");
      if (!_0x6a034) return;
      _0x1d550c["studioId"] = _0x6a034["dataset"]["studio"];
      let _0x38694f = Fe["find"]((_0x347c8b) => _0x347c8b["id"] === _0x1d550c["studioId"]);
      (_0x38694f &&
        ((_0x1d550c["warmth"] = _0x38694f["defaultWarmth"]),
        (_0x1d550c["exposure"] = _0x38694f["defaultExposure"]),
        (_0x55c92c("[data-input=\x22warmth\x22]")["value"] = String(_0x1d550c["warmth"])),
        (_0x55c92c("[data-val=\x22warmth\x22]")["textContent"] = _0x1d550c["warmth"] + "K"),
        (_0x55c92c("[data-input=\x22exposure\x22]")["value"] = String(_0x1d550c["exposure"])),
        (_0x55c92c("[data-val=\x22exposure\x22]")["textContent"] =
          _0x1d550c["exposure"]["toFixed"](0x2))),
        _0x1aef79["querySelectorAll"]("[data-studio]")["forEach"]((_0x49d4fa) =>
          _0x49d4fa["classList"]["toggle"](
            "active",
            _0x49d4fa["dataset"]["studio"] === _0x1d550c["studioId"],
          ),
        ),
        _0x3d9140(),
        _0x161159(0xdc));
    }),
    _0x55c92c("[data-input=\x22warmth\x22]")["addEventListener"]("input", (_0x345814) => {
      ((_0x1d550c["warmth"] = Number(_0x345814["target"]["value"])),
        (_0x55c92c("[data-val=\x22warmth\x22]")["textContent"] = _0x1d550c["warmth"] + "K"),
        _0x161159(0x1c2));
    }),
    _0x55c92c("[data-input=\x22lightIntensity\x22]")["addEventListener"]("input", (_0x3ddbb9) => {
      ((_0x1d550c["lightIntensity"] = Number(_0x3ddbb9["target"]["value"])),
        (_0x55c92c("[data-val=\x22lightIntensity\x22]")["textContent"] =
          _0x1d550c["lightIntensity"]["toFixed"](0x2) + "x"),
        _0x161159(0x1c2));
    }),
    _0x55c92c("[data-input=\x22rotationDeg\x22]")["addEventListener"]("input", (_0xfbff41) => {
      ((_0x1d550c["rotationDeg"] = Number(_0xfbff41["target"]["value"])),
        (_0x55c92c("[data-val=\x22rotationDeg\x22]")["textContent"] =
          _0x1d550c["rotationDeg"] + "°"),
        _0x161159(0x1c2));
    }),
    _0x55c92c("[data-input=\x22exposure\x22]")["addEventListener"]("input", (_0x15aa26) => {
      ((_0x1d550c["exposure"] = Number(_0x15aa26["target"]["value"])),
        (_0x55c92c("[data-val=\x22exposure\x22]")["textContent"] =
          _0x1d550c["exposure"]["toFixed"](0x2)),
        _0x161159(0x1c2));
    }),
    _0x55c92c("[data-input=\x22cabinetLight\x22]")["addEventListener"]("change", (_0x12ff81) => {
      ((_0x1d550c["cabinetLight"] = _0x12ff81["target"]["checked"]), _0x161159(0xdc));
    }),
    _0x5e4a36["addEventListener"]("change", (_0x5aa165) => {
      ((_0x1d550c["aluminumFinish"] = _0x5aa165["target"]["value"]), _0x161159(0xdc));
    }),
    _0x59e66d["addEventListener"]("click", (_0x524619) => {
      let _0x3d84b9 = _0x524619["target"]["closest"]("[data-ratio]");
      _0x3d84b9 &&
        ((_0x1d550c["aspectId"] = _0x3d84b9["dataset"]["ratio"]),
        _0x59e66d["querySelectorAll"]("[data-ratio]")["forEach"]((_0x5dbe59) =>
          _0x5dbe59["classList"]["toggle"](
            "active",
            _0x5dbe59["dataset"]["ratio"] === _0x1d550c["aspectId"],
          ),
        ),
        _0x10fdee(),
        _0x5de120("3d"),
        _0x161159(0x118));
    }),
    _0x2193c5["querySelectorAll"]("[data-cam]")["forEach"]((_0xf78a90) => {
      _0xf78a90["addEventListener"]("click", () => _0x4bff04(_0xf78a90["dataset"]["cam"]));
    }),
    _0x55c92c("[data-input=\x22dofEnabled\x22]")["addEventListener"]("change", (_0x345525) => {
      ((_0x1d550c["dofEnabled"] = _0x345525["target"]["checked"]), _0x161159(0xdc));
    }),
    _0x4b2486["addEventListener"]("change", (_0x176daf) => {
      _0x1d550c["resolutionId"] = _0x176daf["target"]["value"];
    }),
    _0x2193c5["querySelectorAll"]("[data-export]")["forEach"]((_0x512ed8) => {
      _0x512ed8["addEventListener"]("click", async () => {
        let _0x12bd3c = _0x512ed8["dataset"]["export"] === "jpg" ? "jpg" : "png",
          _0x177b36 = await _0x3f208b({
            kind: "export",
            resId: _0x1d550c["resolutionId"],
            format: _0x12bd3c,
          });
        if (!_0x177b36 || _0x3676da) return;
        let _0x3ffd43 = new Date()["toISOString"]()["replace"](/[:T]/g, "-")["slice"](0x0, 0x10),
          _0x84aa59 =
            "峻晨木业效果图_" +
            _0x1d550c["studioId"] +
            "_" +
            _0x1d550c["aspectId"]["replace"](":", "x") +
            "_" +
            _0x1d550c["resolutionId"] +
            "_" +
            _0x3ffd43 +
            "." +
            _0x12bd3c,
          _0x18a004 = await window["desktop"]["renderStudioSaveImage"](
            _0x84aa59,
            _0x177b36["base64"],
            _0x12bd3c,
          );
        _0x18a004 && _0x3ae44b["ui"]["message"]("高清效果图已保存：" + _0x18a004);
      });
    }),
    _0x10fdee(),
    _0x4bff04("hero"));
  let _0x311ed5 = new ResizeObserver(() => _0x10fdee());
  _0x311ed5["observe"](_0x5fd154);
  let _0x331abe = (_0x162ffc) => {
    _0x162ffc["key"] === "Escape" &&
      (_0x162ffc["preventDefault"](), _0x162ffc["stopPropagation"](), _0xc316d());
  };
  window["addEventListener"]("keydown", _0x331abe, !0x0);
  function _0x547012() {
    _0x3676da ||
      ((_0x23dcc3 = requestAnimationFrame(_0x547012)),
      _0x1d550c["viewTab"] === "3d" &&
        (_0x1b314a["update"](), _0x38f29f["render"](_0x532417, _0x69a2ad)));
  }
  _0x547012();
  function _0xc316d() {
    _0x3676da ||
      ((_0x3676da = !0x0),
      clearTimeout(_0x1f9a0e),
      window["desktop"]?.["renderStudioCancel"]?.(),
      _0x4f5573(),
      cancelAnimationFrame(_0x23dcc3),
      _0x311ed5["disconnect"](),
      window["removeEventListener"]("keydown", _0x331abe, !0x0),
      _0x1b314a["dispose"](),
      _0x146630["geometry"]["dispose"](),
      _0x20b955["dispose"](),
      _0x1b37c8["dispose"](),
      _0x38f29f["dispose"](),
      _0x2193c5["remove"]());
  }
  _0x55c92c("[data-el=\x22close-btn\x22]")["addEventListener"]("click", _0xc316d);
}
function Vo(_0x5a8516) {
  _0x5a8516["registerCommand"]({
    id: "render.studio",
    label: "效果图渲染",
    execute: () => Vt(_0x5a8516),
  });
}
export { Vo as activate };
