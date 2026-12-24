// 内置插件：render-studio · 效果图渲染工作室 v1.0.0
// 职责：面向铝型材家具的照片级 GPU 路径追踪渲染工作室，内置 3 套棚景与 5 种画幅导出。
// 依赖：无；API 契约见 docs/plugin-api.md

import "../../modules/core/internal-export-helper.js";
import * as THREE from "three";
import { OrbitControls as three_OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFExporter as three_GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import * as THREE_2 from "three";
var value1 = Object.freeze([
  {
    id: "keep",
    label: "保持模型原色",
  },
  {
    id: "anodized-silver",
    label: "阳极氧化银（喷砂）",
    color: "#dfe3e8",
    metalness: 0.9,
    roughness: 0.28,
  },
  {
    id: "brushed-silver",
    label: "拉丝银",
    color: "#e6eaee",
    metalness: 0.94,
    roughness: 0.2,
  },
  {
    id: "matte-black",
    label: "磨砂黑阳极",
    color: "#22262b",
    metalness: 0.84,
    roughness: 0.32,
  },
  {
    id: "gunmetal",
    label: "枪灰阳极",
    color: "#535a63",
    metalness: 0.88,
    roughness: 0.26,
  },
  {
    id: "champagne",
    label: "香槟金阳极",
    color: "#d4c3a3",
    metalness: 0.9,
    roughness: 0.25,
  },
  {
    id: "cream-white",
    label: "奶白烤漆",
    color: "#f1eee8",
    metalness: 0.08,
    roughness: 0.32,
  },
]);
import * as THREE_3 from "three";
import { BufferGeometry as three_BufferGeometry } from "three";
import { Box3 as three_Box3 } from "three";
import { Box3 as three_Box3_2 } from "three";
import { Box3 as three_Box3_3, Matrix4 as three_Matrix4 } from "three";
import { Box3 as three_Box3_4 } from "three";
import { BufferAttribute as three_BufferAttribute } from "three";
import {
  BufferAttribute as three_BufferAttribute_2,
  FrontSide as three_FrontSide,
  Ray as three_Ray,
  Vector3 as three_Vector3,
  Matrix4 as three_Matrix4_2,
} from "three";
import {
  Vector3 as three_Vector3_2,
  Matrix4 as three_Matrix4_3,
  Line3 as three_Line3,
} from "three";
import { Vector3 as three_Vector3_3 } from "three";
import {
  Triangle as three_Triangle,
  Vector3 as three_Vector3_4,
  Vector2 as three_Vector2,
  Line3 as three_Line3_2,
  Plane as three_Plane,
} from "three";
import {
  Vector3 as three_Vector3_5,
  Vector2 as three_Vector2_2,
  Plane as three_Plane_2,
  Line3 as three_Line3_3,
} from "three";
import { Vector3 as three_Vector3_6 } from "three";
import {
  Vector3 as three_Vector3_7,
  Vector2 as three_Vector2_3,
  Triangle as three_Triangle_2,
  DoubleSide as three_DoubleSide,
  BackSide as three_BackSide,
  REVISION as three_REVISION,
} from "three";
import "three";
import { Box3 as three_Box3_5, Matrix4 as three_Matrix4_4 } from "three";
import { Matrix4 as three_Matrix4_5, Vector3 as three_Vector3_8 } from "three";
import { Box3 as three_Box3_6, Matrix4 as three_Matrix4_6 } from "three";
import { Matrix4 as three_Matrix4_7, Vector3 as three_Vector3_9 } from "three";
import {
  DataTexture as three_DataTexture,
  FloatType as three_FloatType,
  UnsignedIntType as three_UnsignedIntType,
  RGBAFormat as three_RGBAFormat,
  RGIntegerFormat as three_RGIntegerFormat,
  NearestFilter as three_NearestFilter,
  BufferAttribute as three_BufferAttribute_3,
} from "three";
import {
  DataTexture as three_DataTexture_2,
  FloatType as three_FloatType_2,
  IntType as three_IntType,
  UnsignedIntType as three_UnsignedIntType_2,
  ByteType as three_ByteType,
  UnsignedByteType as three_UnsignedByteType,
  ShortType as three_ShortType,
  UnsignedShortType as three_UnsignedShortType,
  RedFormat as three_RedFormat,
  RGFormat as three_RGFormat,
  RGBAFormat as three_RGBAFormat_2,
  RedIntegerFormat as three_RedIntegerFormat,
  RGIntegerFormat as three_RGIntegerFormat_2,
  RGBAIntegerFormat as three_RGBAIntegerFormat,
  NearestFilter as three_NearestFilter_2,
} from "three";
import {
  BufferAttribute as three_BufferAttribute_4,
  BufferGeometry as three_BufferGeometry_2,
  Mesh as three_Mesh,
  MeshBasicMaterial as three_MeshBasicMaterial,
} from "three";
import {
  BufferAttribute as three_BufferAttribute_5,
  BufferGeometry as three_BufferGeometry_3,
} from "three";
import { BufferAttribute as three_BufferAttribute_6 } from "three";
import { BufferAttribute as three_BufferAttribute_7 } from "three";
import { BufferGeometry as three_BufferGeometry_4 } from "three";
import { Matrix4 as three_Matrix4_8 } from "three";
import {
  BufferGeometry as three_BufferGeometry_5,
  Matrix3 as three_Matrix3,
  Matrix4 as three_Matrix4_9,
  Vector3 as three_Vector3_10,
  Vector4 as three_Vector4,
} from "three";
import {
  PerspectiveCamera as three_PerspectiveCamera,
  Scene as three_Scene,
  Vector2 as three_Vector2_4,
  Clock as three_Clock,
  NormalBlending as three_NormalBlending,
  NoBlending as three_NoBlending,
  AdditiveBlending as three_AdditiveBlending,
} from "three";
import {
  RGBAFormat as three_RGBAFormat_3,
  FloatType as three_FloatType_3,
  Color as three_Color,
  Vector2 as three_Vector2_5,
  WebGLRenderTarget as three_WebGLRenderTarget,
  NoBlending as three_NoBlending_2,
  NormalBlending as three_NormalBlending_2,
  Vector4 as three_Vector4_2,
  NearestFilter as three_NearestFilter_3,
} from "three";
import { FullScreenQuad as three_FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { NoBlending as three_NoBlending_3 } from "three";
import { ShaderMaterial as three_ShaderMaterial } from "three";
import {
  FloatType as three_FloatType_4,
  NearestFilter as three_NearestFilter_4,
  NoBlending as three_NoBlending_4,
  RGBAFormat as three_RGBAFormat_4,
  Vector2 as three_Vector2_6,
  WebGLRenderTarget as three_WebGLRenderTarget_2,
} from "three";
import { FullScreenQuad as three_FullScreenQuad_2 } from "three/addons/postprocessing/Pass.js";
import {
  ClampToEdgeWrapping as three_ClampToEdgeWrapping,
  HalfFloatType as three_HalfFloatType,
  Matrix4 as three_Matrix4_10,
  Vector2 as three_Vector2_7,
} from "three";
import { PerspectiveCamera as three_PerspectiveCamera_2 } from "three";
import {
  DataTexture as three_DataTexture_3,
  RedFormat as three_RedFormat_2,
  LinearFilter as three_LinearFilter,
  DataUtils as three_DataUtils,
  HalfFloatType as three_HalfFloatType_2,
  Source as three_Source,
  RepeatWrapping as three_RepeatWrapping,
  RGBAFormat as three_RGBAFormat_5,
  FloatType as three_FloatType_5,
  ClampToEdgeWrapping as three_ClampToEdgeWrapping_2,
} from "three";
import { DataUtils as three_DataUtils_2 } from "three";
import {
  DataTexture as three_DataTexture_4,
  RGBAFormat as three_RGBAFormat_6,
  ClampToEdgeWrapping as three_ClampToEdgeWrapping_3,
  FloatType as three_FloatType_6,
  Vector3 as three_Vector3_11,
  Quaternion as three_Quaternion,
  Matrix4 as three_Matrix4_11,
  NearestFilter as three_NearestFilter_5,
} from "three";
import {
  DataArrayTexture as three_DataArrayTexture,
  FloatType as three_FloatType_7,
  RGBAFormat as three_RGBAFormat_7,
} from "three";
import {
  DataTexture as three_DataTexture_5,
  RGBAFormat as three_RGBAFormat_8,
  ClampToEdgeWrapping as three_ClampToEdgeWrapping_4,
  FloatType as three_FloatType_8,
  FrontSide as three_FrontSide_2,
  BackSide as three_BackSide_2,
  DoubleSide as three_DoubleSide_2,
  NearestFilter as three_NearestFilter_6,
} from "three";
import {
  WebGLArrayRenderTarget as three_WebGLArrayRenderTarget,
  RGBAFormat as three_RGBAFormat_9,
  UnsignedByteType as three_UnsignedByteType_2,
  Color as three_Color_2,
  RepeatWrapping as three_RepeatWrapping_2,
  LinearFilter as three_LinearFilter_2,
  NoToneMapping as three_NoToneMapping,
  ShaderMaterial as three_ShaderMaterial_2,
} from "three";
import { FullScreenQuad as three_FullScreenQuad_3 } from "three/addons/postprocessing/Pass.js";
import {
  DataTexture as three_DataTexture_6,
  FloatType as three_FloatType_9,
  NearestFilter as three_NearestFilter_7,
  RGBAFormat as three_RGBAFormat_10,
} from "three";
import {
  DataTexture as three_DataTexture_7,
  FloatType as three_FloatType_10,
  NearestFilter as three_NearestFilter_8,
  RGBAFormat as three_RGBAFormat_11,
  RGFormat as three_RGFormat_2,
  RedFormat as three_RedFormat_3,
} from "three";
import { FullScreenQuad as three_FullScreenQuad_4 } from "three/addons/postprocessing/Pass.js";
import { Color as three_Color_3, Vector3 as three_Vector3_12 } from "three";
import {
  ClampToEdgeWrapping as three_ClampToEdgeWrapping_5,
  Color as three_Color_4,
  DataTexture as three_DataTexture_8,
  EquirectangularReflectionMapping as three_EquirectangularReflectionMapping,
  LinearFilter as three_LinearFilter_3,
  RepeatWrapping as three_RepeatWrapping_3,
  RGBAFormat as three_RGBAFormat_12,
  Spherical as three_Spherical,
  Vector2 as three_Vector2_8,
  FloatType as three_FloatType_11,
} from "three";
import { ShaderMaterial as three_ShaderMaterial_3 } from "three";
import {
  DataTexture as three_DataTexture_9,
  DataUtils as three_DataUtils_3,
  EquirectangularReflectionMapping as three_EquirectangularReflectionMapping_2,
  FloatType as three_FloatType_12,
  HalfFloatType as three_HalfFloatType_3,
  LinearFilter as three_LinearFilter_4,
  LinearMipMapLinearFilter as three_LinearMipMapLinearFilter,
  RGBAFormat as three_RGBAFormat_13,
  RepeatWrapping as three_RepeatWrapping_4,
  ShaderMaterial as three_ShaderMaterial_4,
  WebGLRenderTarget as three_WebGLRenderTarget_3,
} from "three";
import { FullScreenQuad as three_FullScreenQuad_5 } from "three/addons/postprocessing/Pass.js";
import { Camera as three_Camera } from "three";
import { SpotLight as three_SpotLight } from "three";
import { RectAreaLight as three_RectAreaLight } from "three";
import {
  WebGLRenderTarget as three_WebGLRenderTarget_4,
  RGBAFormat as three_RGBAFormat_14,
  HalfFloatType as three_HalfFloatType_4,
  PMREMGenerator as three_PMREMGenerator,
  DataTexture as three_DataTexture_10,
  EquirectangularReflectionMapping as three_EquirectangularReflectionMapping_3,
  FloatType as three_FloatType_13,
  DataUtils as three_DataUtils_4,
} from "three";
import { FullScreenQuad as three_FullScreenQuad_6 } from "three/addons/postprocessing/Pass.js";
import { NoBlending as three_NoBlending_5 } from "three";
import {
  Color as three_Color_5,
  MeshStandardMaterial as three_MeshStandardMaterial,
} from "three";
var value2 = Object.defineProperty,
  fn1 = (arg1, arg2) => {
    for (var local1 in arg2)
      value2(arg1, local1, {
        get: arg2[local1],
        enumerable: true,
      });
  },
  value3 = Math.pow(2, -24),
  value4 = Symbol("SKIP_GENERATION"),
  value5 = {
    strategy: 0,
    maxDepth: 40,
    maxLeafSize: 10,
    useSharedArrayBuffer: false,
    setBoundingBox: true,
    onProgress: null,
    indirect: false,
    verbose: true,
    range: null,
    [value4]: false,
  },
  value6 = 32,
  value7 = new Array(value6).fill().map(() => ({
    count: 0,
    bounds: new Float32Array(6),
    rightCacheBounds: new Float32Array(6),
    leftCacheBounds: new Float32Array(6),
    candidate: 0,
  })),
  value8 = new Float32Array(6),
  value9 = Math.pow(2, 32),
  Class1 = class {
    constructor(arg3) {
      ((this._getNewPrimitive = arg3), (this._primitives = []));
    }
    ["getPrimitive"]() {
      let local2 = this._primitives;
      return local2.length === 0 ? this._getNewPrimitive() : local2.pop();
    }
    ["releasePrimitive"](arg4) {
      this._primitives.push(arg4);
    }
  },
  Class2 = class {
    constructor() {
      ((this.float32Array = null),
        (this.uint16Array = null),
        (this.uint32Array = null));
      let local3 = [],
        local4 = null;
      ((this.setBuffer = (arg5) => {
        (local4 && local3.push(local4),
          (local4 = arg5),
          (this.float32Array = new Float32Array(arg5)),
          (this.uint16Array = new Uint16Array(arg5)),
          (this.uint32Array = new Uint32Array(arg5)));
      }),
        (this.clearBuffer = () => {
          ((local4 = null),
            (this.float32Array = null),
            (this.uint16Array = null),
            (this.uint32Array = null),
            local3.length !== 0 && this.setBuffer(local3.pop()));
        }));
    }
  },
  value10 = new Class2(),
  value11 = new Class1(() => new three_Box3_2()),
  value12 = new value10.constructor(),
  value13 = new value10.constructor(),
  value14 = new Class1(() => new three_Box3_3()),
  value15 = new three_Box3_3(),
  value16 = new three_Box3_3(),
  value17 = new three_Box3_3(),
  value18 = new three_Box3_3(),
  value19 = new three_Box3(),
  value20 = new Float32Array(6),
  Class3 = class {
    constructor() {
      ((this.min = 1 / 0), (this.max = -1 / 0));
    }
    ["setFromPointsField"](arg6, arg7) {
      let local5 = 1 / 0,
        local6 = -1 / 0;
      for (let local7 = 0, local8 = arg6.length; local7 < local8; local7++) {
        let local9 = arg6[local7][arg7];
        ((local5 = local9 < local5 ? local9 : local5),
          (local6 = local9 > local6 ? local9 : local6));
      }
      ((this.min = local5), (this.max = local6));
    }
    ["setFromPoints"](arg8, arg9) {
      let local10 = 1 / 0,
        local11 = -1 / 0;
      for (
        let local12 = 0, local13 = arg9.length;
        local12 < local13;
        local12++
      ) {
        let local14 = arg9[local12],
          local15 = arg8.dot(local14);
        ((local10 = local15 < local10 ? local15 : local10),
          (local11 = local15 > local11 ? local15 : local11));
      }
      ((this.min = local10), (this.max = local11));
    }
    ["isSeparated"](arg10) {
      return this.min > arg10.max || arg10.min > this.max;
    }
  };
Class3.prototype.setFromBox = (function () {
  let local16 = new three_Vector3_3();
  return function (arg11, arg12) {
    let local17 = arg12.min,
      local18 = arg12.max,
      local19 = 1 / 0,
      local20 = -1 / 0;
    for (let local21 = 0; local21 <= 1; local21++)
      for (let local22 = 0; local22 <= 1; local22++)
        for (let local23 = 0; local23 <= 1; local23++) {
          ((local16.x = local17.x * local21 + local18.x * (1 - local21)),
            (local16.y = local17.y * local22 + local18.y * (1 - local22)),
            (local16.z = local17.z * local23 + local18.z * (1 - local23)));
          let local24 = arg11.dot(local16);
          ((local19 = Math.min(local24, local19)),
            (local20 = Math.max(local24, local20)));
        }
    ((this.min = local19), (this.max = local20));
  };
})();
var value21 = (function () {
    let local25 = new three_Vector3_5(),
      local26 = new three_Vector3_5(),
      local27 = new three_Vector3_5();
    return function (arg13, arg14, arg15) {
      let local28 = arg13.start,
        local29 = local25,
        local30 = arg14.start,
        local31 = local26;
      (local27.subVectors(local28, local30),
        local25.subVectors(arg13.end, arg13.start),
        local26.subVectors(arg14.end, arg14.start));
      let local32 = local27.dot(local31),
        local33 = local31.dot(local29),
        local34 = local31.dot(local31),
        local35 = local27.dot(local29),
        local36 = local29.dot(local29) * local34 - local33 * local33,
        local37,
        local38;
      (local36 !== 0
        ? (local37 = (local32 * local33 - local35 * local34) / local36)
        : (local37 = 0),
        (local38 = (local32 + local37 * local33) / local34),
        (arg15.x = local37),
        (arg15.y = local38));
    };
  })(),
  value22 = (function () {
    let local39 = new three_Vector2_2(),
      local40 = new three_Vector3_5(),
      local41 = new three_Vector3_5();
    return function (arg16, arg17, arg18, arg19) {
      value21(arg16, arg17, local39);
      let local42 = local39.x,
        local43 = local39.y;
      if (local42 >= 0 && local42 <= 1 && local43 >= 0 && local43 <= 1) {
        (arg16.at(local42, arg18), arg17.at(local43, arg19));
        return;
      } else {
        if (local42 >= 0 && local42 <= 1) {
          (local43 < 0 ? arg17.at(0, arg19) : arg17.at(1, arg19),
            arg16.closestPointToPoint(arg19, true, arg18));
          return;
        } else {
          if (local43 >= 0 && local43 <= 1) {
            (local42 < 0 ? arg16.at(0, arg18) : arg16.at(1, arg18),
              arg17.closestPointToPoint(arg18, true, arg19));
            return;
          } else {
            let local44;
            local42 < 0 ? (local44 = arg16.start) : (local44 = arg16.end);
            let local45;
            local43 < 0 ? (local45 = arg17.start) : (local45 = arg17.end);
            let local46 = local40,
              local47 = local41;
            if (
              (arg16.closestPointToPoint(local45, true, local40),
              arg17.closestPointToPoint(local44, true, local41),
              local46.distanceToSquared(local45) <=
                local47.distanceToSquared(local44))
            ) {
              (arg18.copy(local46), arg19.copy(local45));
              return;
            } else {
              (arg18.copy(local44), arg19.copy(local47));
              return;
            }
          }
        }
      }
    };
  })(),
  value23 = (function () {
    let local48 = new three_Vector3_5(),
      local49 = new three_Vector3_5(),
      local50 = new three_Plane_2(),
      local51 = new three_Line3_3();
    return function (arg20, arg21) {
      let { radius: local52, center: local53 } = arg20,
        { a: local54, b: local55, c: local56 } = arg21;
      if (
        ((local51.start = local54),
        (local51.end = local55),
        local51
          .closestPointToPoint(local53, true, local48)
          .distanceTo(local53) <= local52 ||
          ((local51.start = local54),
          (local51.end = local56),
          local51
            .closestPointToPoint(local53, true, local48)
            .distanceTo(local53) <= local52) ||
          ((local51.start = local55),
          (local51.end = local56),
          local51
            .closestPointToPoint(local53, true, local48)
            .distanceTo(local53) <= local52))
      )
        return true;
      let local57 = arg21.getPlane(local50);
      if (Math.abs(local57.distanceToPoint(local53)) <= local52) {
        let local58 = local57.projectPoint(local53, local49);
        if (arg21.containsPoint(local58)) return true;
      }
      return false;
    };
  })(),
  value24 = ["x", "y", "z"],
  value25 = 1e-15,
  value26 = value25 * value25;
function fn2(arg22) {
  return Math.abs(arg22) < value25;
}
var Class4 = class extends three_Triangle {
  constructor(...arg23) {
    (super(...arg23),
      (this.isExtendedTriangle = true),
      (this.satAxes = new Array(4).fill().map(() => new three_Vector3_4())),
      (this.satBounds = new Array(4).fill().map(() => new Class3())),
      (this.points = [this.a, this.b, this.c]),
      (this.plane = new three_Plane()),
      (this.isDegenerateIntoSegment = false),
      (this.isDegenerateIntoPoint = false),
      (this.degenerateSegment = new three_Line3_2()),
      (this.needsUpdate = true));
  }
  ["intersectsSphere"](arg24) {
    return value23(arg24, this);
  }
  ["update"]() {
    let local59 = this.a,
      local60 = this.b,
      local61 = this.c,
      local62 = this.points,
      local63 = this.satAxes,
      local64 = this.satBounds,
      local65 = local63[0],
      local66 = local64[0];
    (this.getNormal(local65), local66.setFromPoints(local65, local62));
    let local67 = local63[1],
      local68 = local64[1];
    (local67.subVectors(local59, local60),
      local68.setFromPoints(local67, local62));
    let local69 = local63[2],
      local70 = local64[2];
    (local69.subVectors(local60, local61),
      local70.setFromPoints(local69, local62));
    let local71 = local63[3],
      local72 = local64[3];
    (local71.subVectors(local61, local59),
      local72.setFromPoints(local71, local62));
    let local73 = local67.length(),
      local74 = local69.length(),
      local75 = local71.length();
    ((this.isDegenerateIntoPoint = false),
      (this.isDegenerateIntoSegment = false),
      local73 < value25
        ? local74 < value25 || local75 < value25
          ? (this.isDegenerateIntoPoint = true)
          : ((this.isDegenerateIntoSegment = true),
            this.degenerateSegment.start.copy(local59),
            this.degenerateSegment.end.copy(local61))
        : local74 < value25
          ? local75 < value25
            ? (this.isDegenerateIntoPoint = true)
            : ((this.isDegenerateIntoSegment = true),
              this.degenerateSegment.start.copy(local60),
              this.degenerateSegment.end.copy(local59))
          : local75 < value25 &&
            ((this.isDegenerateIntoSegment = true),
            this.degenerateSegment.start.copy(local61),
            this.degenerateSegment.end.copy(local60)),
      this.plane.setFromNormalAndCoplanarPoint(local65, local59),
      (this.needsUpdate = false));
  }
};
((Class4.prototype.closestPointToSegment = (function () {
  let local76 = new three_Vector3_4(),
    local77 = new three_Vector3_4(),
    local78 = new three_Line3_2();
  return function (arg25, arg26 = null, arg27 = null) {
    let { start: local79, end: local80 } = arg25,
      local81 = this.points,
      local82,
      local83 = 1 / 0;
    for (let local84 = 0; local84 < 3; local84++) {
      let local85 = (local84 + 1) % 3;
      (local78.start.copy(local81[local84]),
        local78.end.copy(local81[local85]),
        value22(local78, arg25, local76, local77),
        (local82 = local76.distanceToSquared(local77)),
        local82 < local83 &&
          ((local83 = local82),
          arg26 && arg26.copy(local76),
          arg27 && arg27.copy(local77)));
    }
    return (
      this.closestPointToPoint(local79, local76),
      (local82 = local79.distanceToSquared(local76)),
      local82 < local83 &&
        ((local83 = local82),
        arg26 && arg26.copy(local76),
        arg27 && arg27.copy(local79)),
      this.closestPointToPoint(local80, local76),
      (local82 = local80.distanceToSquared(local76)),
      local82 < local83 &&
        ((local83 = local82),
        arg26 && arg26.copy(local76),
        arg27 && arg27.copy(local80)),
      Math.sqrt(local83)
    );
  };
})()),
  (Class4.prototype.intersectsTriangle = (function () {
    let local86 = new Class4(),
      local87 = new Class3(),
      local88 = new Class3(),
      local89 = new three_Vector3_4(),
      local90 = new three_Vector3_4(),
      local91 = new three_Vector3_4(),
      local92 = new three_Vector3_4(),
      local93 = new three_Line3_2(),
      local94 = new three_Line3_2(),
      local95 = new three_Vector3_4(),
      local96 = new three_Vector2(),
      local97 = new three_Vector2();
    function fn12(arg28, arg29, arg30, arg31) {
      let local98 = local89;
      !arg28.isDegenerateIntoPoint && !arg28.isDegenerateIntoSegment
        ? local98.copy(arg28.plane.normal)
        : local98.copy(arg29.plane.normal);
      let local99 = arg28.satBounds,
        local100 = arg28.satAxes;
      for (let local103 = 1; local103 < 4; local103++) {
        let local104 = local99[local103],
          local105 = local100[local103];
        if (
          (local87.setFromPoints(local105, arg29.points),
          local104.isSeparated(local87) ||
            (local92.copy(local98).cross(local105),
            local87.setFromPoints(local92, arg28.points),
            local88.setFromPoints(local92, arg29.points),
            local87.isSeparated(local88)))
        )
          return false;
      }
      let local101 = arg29.satBounds,
        local102 = arg29.satAxes;
      for (let local106 = 1; local106 < 4; local106++) {
        let local107 = local101[local106],
          local108 = local102[local106];
        if (
          (local87.setFromPoints(local108, arg28.points),
          local107.isSeparated(local87) ||
            (local92.crossVectors(local98, local108),
            local87.setFromPoints(local92, arg28.points),
            local88.setFromPoints(local92, arg29.points),
            local87.isSeparated(local88)))
        )
          return false;
      }
      return (
        arg30 &&
          (arg31 ||
            console.warn(
              "ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.",
            ),
          arg30.start.set(0, 0, 0),
          arg30.end.set(0, 0, 0)),
        true
      );
    }
    function fn13(
      arg32,
      arg33,
      arg34,
      arg35,
      arg36,
      arg37,
      arg38,
      arg39,
      arg40,
      arg41,
      arg42,
    ) {
      let local109 = arg38 / (arg38 - arg39);
      ((arg41.x = arg35 + (arg36 - arg35) * local109),
        arg42.start
          .subVectors(arg33, arg32)
          .multiplyScalar(local109)
          .add(arg32),
        (local109 = arg38 / (arg38 - arg40)),
        (arg41.y = arg35 + (arg37 - arg35) * local109),
        arg42.end.subVectors(arg34, arg32).multiplyScalar(local109).add(arg32));
    }
    function fn14(
      arg43,
      arg44,
      arg45,
      arg46,
      arg47,
      arg48,
      arg49,
      arg50,
      arg51,
      arg52,
      arg53,
    ) {
      if (arg47 > 0)
        fn13(
          arg43.c,
          arg43.a,
          arg43.b,
          arg46,
          arg44,
          arg45,
          arg51,
          arg49,
          arg50,
          arg52,
          arg53,
        );
      else {
        if (arg48 > 0)
          fn13(
            arg43.b,
            arg43.a,
            arg43.c,
            arg45,
            arg44,
            arg46,
            arg50,
            arg49,
            arg51,
            arg52,
            arg53,
          );
        else {
          if (arg50 * arg51 > 0 || arg49 != 0)
            fn13(
              arg43.a,
              arg43.b,
              arg43.c,
              arg44,
              arg45,
              arg46,
              arg49,
              arg50,
              arg51,
              arg52,
              arg53,
            );
          else {
            if (arg50 != 0)
              fn13(
                arg43.b,
                arg43.a,
                arg43.c,
                arg45,
                arg44,
                arg46,
                arg50,
                arg49,
                arg51,
                arg52,
                arg53,
              );
            else {
              if (arg51 != 0)
                fn13(
                  arg43.c,
                  arg43.a,
                  arg43.b,
                  arg46,
                  arg44,
                  arg45,
                  arg51,
                  arg49,
                  arg50,
                  arg52,
                  arg53,
                );
              else return true;
            }
          }
        }
      }
      return false;
    }
    function fn15(arg54, arg55, arg56, arg57) {
      let local110 = arg55.degenerateSegment,
        local111 = arg54.plane.distanceToPoint(local110.start),
        local112 = arg54.plane.distanceToPoint(local110.end);
      return fn2(local111)
        ? fn2(local112)
          ? fn12(arg54, arg55, arg56, arg57)
          : (arg56 &&
              (arg56.start.copy(local110.start),
              arg56.end.copy(local110.start)),
            arg54.containsPoint(local110.start))
        : fn2(local112)
          ? (arg56 &&
              (arg56.start.copy(local110.end), arg56.end.copy(local110.end)),
            arg54.containsPoint(local110.end))
          : arg54.plane.intersectLine(local110, local89) != null
            ? (arg56 && (arg56.start.copy(local89), arg56.end.copy(local89)),
              arg54.containsPoint(local89))
            : false;
    }
    function fn16(arg58, arg59, arg60) {
      let local113 = arg59.a;
      return fn2(arg58.plane.distanceToPoint(local113)) &&
        arg58.containsPoint(local113)
        ? (arg60 && (arg60.start.copy(local113), arg60.end.copy(local113)),
          true)
        : false;
    }
    function fn17(arg61, arg62, arg63) {
      let local114 = arg61.degenerateSegment,
        local115 = arg62.a;
      return (
        local114.closestPointToPoint(local115, true, local89),
        local115.distanceToSquared(local89) < value26
          ? (arg63 && (arg63.start.copy(local115), arg63.end.copy(local115)),
            true)
          : false
      );
    }
    function fn18(arg64, arg65, arg66, arg67) {
      if (arg64.isDegenerateIntoSegment) {
        if (arg65.isDegenerateIntoSegment) {
          let local116 = arg64.degenerateSegment,
            local117 = arg65.degenerateSegment,
            local118 = local90,
            local119 = local91;
          (local116.delta(local118), local117.delta(local119));
          let local120 = local89.subVectors(local117.start, local116.start),
            local121 = local118.x * local119.y - local118.y * local119.x;
          if (fn2(local121)) return false;
          let local122 =
              (local120.x * local119.y - local120.y * local119.x) / local121,
            local123 =
              -(local118.x * local120.y - local118.y * local120.x) / local121;
          if (local122 < 0 || local122 > 1 || local123 < 0 || local123 > 1)
            return false;
          let local124 = local116.start.z + local118.z * local122,
            local125 = local117.start.z + local119.z * local123;
          return fn2(local124 - local125)
            ? (arg66 &&
                (arg66.start
                  .copy(local116.start)
                  .addScaledVector(local118, local122),
                arg66.end
                  .copy(local116.start)
                  .addScaledVector(local118, local122)),
              true)
            : false;
        } else
          return arg65.isDegenerateIntoPoint
            ? fn17(arg64, arg65, arg66)
            : fn15(arg65, arg64, arg66, arg67);
      } else {
        if (arg64.isDegenerateIntoPoint)
          return arg65.isDegenerateIntoPoint
            ? arg65.a.distanceToSquared(arg64.a) < value26
              ? (arg66 && (arg66.start.copy(arg64.a), arg66.end.copy(arg64.a)),
                true)
              : false
            : arg65.isDegenerateIntoSegment
              ? fn17(arg65, arg64, arg66)
              : fn16(arg65, arg64, arg66);
        if (arg65.isDegenerateIntoPoint) return fn16(arg64, arg65, arg66);
        if (arg65.isDegenerateIntoSegment)
          return fn15(arg64, arg65, arg66, arg67);
      }
    }
    return function (arg68, arg69 = null, arg70 = false) {
      (this.needsUpdate && this.update(),
        arg68.isExtendedTriangle
          ? arg68.needsUpdate && arg68.update()
          : (local86.copy(arg68), local86.update(), (arg68 = local86)));
      let local126 = fn18(this, arg68, arg69, arg70);
      if (local126 !== void 0) return local126;
      let local127 = this.plane,
        local128 = arg68.plane,
        local129 = local128.distanceToPoint(this.a),
        local130 = local128.distanceToPoint(this.b),
        local131 = local128.distanceToPoint(this.c);
      (fn2(local129) && (local129 = 0),
        fn2(local130) && (local130 = 0),
        fn2(local131) && (local131 = 0));
      let local132 = local129 * local130,
        local133 = local129 * local131;
      if (local132 > 0 && local133 > 0) return false;
      let local134 = local127.distanceToPoint(arg68.a),
        local135 = local127.distanceToPoint(arg68.b),
        local136 = local127.distanceToPoint(arg68.c);
      (fn2(local134) && (local134 = 0),
        fn2(local135) && (local135 = 0),
        fn2(local136) && (local136 = 0));
      let local137 = local134 * local135,
        local138 = local134 * local136;
      if (local137 > 0 && local138 > 0) return false;
      (local90.copy(local127.normal), local91.copy(local128.normal));
      let local139 = local90.cross(local91),
        local140 = 0,
        local141 = Math.abs(local139.x),
        local142 = Math.abs(local139.y);
      (local142 > local141 && ((local141 = local142), (local140 = 1)),
        Math.abs(local139.z) > local141 && (local140 = 2));
      let local143 = value24[local140],
        local144 = this.a[local143],
        local145 = this.b[local143],
        local146 = this.c[local143],
        local147 = arg68.a[local143],
        local148 = arg68.b[local143],
        local149 = arg68.c[local143];
      if (
        fn14(
          this,
          local144,
          local145,
          local146,
          local132,
          local133,
          local129,
          local130,
          local131,
          local96,
          local93,
        )
      )
        return fn12(this, arg68, arg69, arg70);
      if (
        fn14(
          arg68,
          local147,
          local148,
          local149,
          local137,
          local138,
          local134,
          local135,
          local136,
          local97,
          local94,
        )
      )
        return fn12(this, arg68, arg69, arg70);
      if (local96.y < local96.x) {
        let local150 = local96.y;
        ((local96.y = local96.x),
          (local96.x = local150),
          local95.copy(local93.start),
          local93.start.copy(local93.end),
          local93.end.copy(local95));
      }
      if (local97.y < local97.x) {
        let local151 = local97.y;
        ((local97.y = local97.x),
          (local97.x = local151),
          local95.copy(local94.start),
          local94.start.copy(local94.end),
          local94.end.copy(local95));
      }
      return local96.y < local97.x || local97.y < local96.x
        ? false
        : (arg69 &&
            (local97.x > local96.x
              ? arg69.start.copy(local94.start)
              : arg69.start.copy(local93.start),
            local97.y < local96.y
              ? arg69.end.copy(local94.end)
              : arg69.end.copy(local93.end)),
          true);
    };
  })()),
  (Class4.prototype.distanceToPoint = (function () {
    let local152 = new three_Vector3_4();
    return function (arg71) {
      return (
        this.closestPointToPoint(arg71, local152),
        arg71.distanceTo(local152)
      );
    };
  })()),
  (Class4.prototype.distanceToTriangle = (function () {
    let local153 = new three_Vector3_4(),
      local154 = new three_Vector3_4(),
      local155 = ["a", "b", "c"],
      local156 = new three_Line3_2(),
      local157 = new three_Line3_2();
    return function (arg72, arg73 = null, arg74 = null) {
      let local158 = arg73 || arg74 ? local156 : null;
      if (this.intersectsTriangle(arg72, local158))
        return (
          (arg73 || arg74) &&
            (arg73 && local158.getCenter(arg73),
            arg74 && local158.getCenter(arg74)),
          0
        );
      let local159 = 1 / 0;
      for (let local160 = 0; local160 < 3; local160++) {
        let local161,
          local162 = local155[local160],
          local163 = arg72[local162];
        (this.closestPointToPoint(local163, local153),
          (local161 = local163.distanceToSquared(local153)),
          local161 < local159 &&
            ((local159 = local161),
            arg73 && arg73.copy(local153),
            arg74 && arg74.copy(local163)));
        let local164 = this[local162];
        (arg72.closestPointToPoint(local164, local153),
          (local161 = local164.distanceToSquared(local153)),
          local161 < local159 &&
            ((local159 = local161),
            arg73 && arg73.copy(local164),
            arg74 && arg74.copy(local153)));
      }
      for (let local165 = 0; local165 < 3; local165++) {
        let local166 = local155[local165],
          local167 = local155[(local165 + 1) % 3];
        local156.set(this[local166], this[local167]);
        for (let local168 = 0; local168 < 3; local168++) {
          let local169 = local155[local168],
            local170 = local155[(local168 + 1) % 3];
          (local157.set(arg72[local169], arg72[local170]),
            value22(local156, local157, local153, local154));
          let local171 = local153.distanceToSquared(local154);
          local171 < local159 &&
            ((local159 = local171),
            arg73 && arg73.copy(local153),
            arg74 && arg74.copy(local154));
        }
      }
      return Math.sqrt(local159);
    };
  })()));
var Class5 = class {
  constructor(arg75, arg76, arg77) {
    ((this.isOrientedBox = true),
      (this.min = new three_Vector3_2()),
      (this.max = new three_Vector3_2()),
      (this.matrix = new three_Matrix4_3()),
      (this.invMatrix = new three_Matrix4_3()),
      (this.points = new Array(8).fill().map(() => new three_Vector3_2())),
      (this.satAxes = new Array(3).fill().map(() => new three_Vector3_2())),
      (this.satBounds = new Array(3).fill().map(() => new Class3())),
      (this.alignedSatBounds = new Array(3).fill().map(() => new Class3())),
      (this.needsUpdate = false),
      arg75 && this.min.copy(arg75),
      arg76 && this.max.copy(arg76),
      arg77 && this.matrix.copy(arg77));
  }
  ["set"](arg78, arg79, arg80) {
    (this.min.copy(arg78),
      this.max.copy(arg79),
      this.matrix.copy(arg80),
      (this.needsUpdate = true));
  }
  ["copy"](arg81) {
    (this.min.copy(arg81.min),
      this.max.copy(arg81.max),
      this.matrix.copy(arg81.matrix),
      (this.needsUpdate = true));
  }
};
((Class5.prototype.update = (function () {
  return function () {
    let local172 = this.matrix,
      local173 = this.min,
      local174 = this.max,
      local175 = this.points;
    for (let local180 = 0; local180 <= 1; local180++)
      for (let local181 = 0; local181 <= 1; local181++)
        for (let local182 = 0; local182 <= 1; local182++) {
          let local183 = (1 * local180) | (2 * local181) | (4 * local182),
            local184 = local175[local183];
          ((local184.x = local180 ? local174.x : local173.x),
            (local184.y = local181 ? local174.y : local173.y),
            (local184.z = local182 ? local174.z : local173.z),
            local184.applyMatrix4(local172));
        }
    let local176 = this.satBounds,
      local177 = this.satAxes,
      local178 = local175[0];
    for (let local185 = 0; local185 < 3; local185++) {
      let local186 = local177[local185],
        local187 = local176[local185],
        local188 = 1 << local185,
        local189 = local175[local188];
      (local186.subVectors(local178, local189),
        local187.setFromPoints(local186, local175));
    }
    let local179 = this.alignedSatBounds;
    (local179[0].setFromPointsField(local175, "x"),
      local179[1].setFromPointsField(local175, "y"),
      local179[2].setFromPointsField(local175, "z"),
      this.invMatrix.copy(this.matrix).invert(),
      (this.needsUpdate = false));
  };
})()),
  (Class5.prototype.intersectsBox = (function () {
    let local190 = new Class3();
    return function (arg82) {
      this.needsUpdate && this.update();
      let local191 = arg82.min,
        local192 = arg82.max,
        local193 = this.satBounds,
        local194 = this.satAxes,
        local195 = this.alignedSatBounds;
      if (
        ((local190.min = local191.x),
        (local190.max = local192.x),
        local195[0].isSeparated(local190) ||
          ((local190.min = local191.y),
          (local190.max = local192.y),
          local195[1].isSeparated(local190)) ||
          ((local190.min = local191.z),
          (local190.max = local192.z),
          local195[2].isSeparated(local190)))
      )
        return false;
      for (let local196 = 0; local196 < 3; local196++) {
        let local197 = local194[local196],
          local198 = local193[local196];
        if (
          (local190.setFromBox(local197, arg82), local198.isSeparated(local190))
        )
          return false;
      }
      return true;
    };
  })()),
  (Class5.prototype.intersectsTriangle = (function () {
    let local199 = new Class4(),
      local200 = new Array(3),
      local201 = new Class3(),
      local202 = new Class3(),
      local203 = new three_Vector3_2();
    return function (arg83) {
      (this.needsUpdate && this.update(),
        arg83.isExtendedTriangle
          ? arg83.needsUpdate && arg83.update()
          : (local199.copy(arg83), local199.update(), (arg83 = local199)));
      let local204 = this.satBounds,
        local205 = this.satAxes;
      ((local200[0] = arg83.a),
        (local200[1] = arg83.b),
        (local200[2] = arg83.c));
      for (let local209 = 0; local209 < 3; local209++) {
        let local210 = local204[local209],
          local211 = local205[local209];
        if (
          (local201.setFromPoints(local211, local200),
          local210.isSeparated(local201))
        )
          return false;
      }
      let local206 = arg83.satBounds,
        local207 = arg83.satAxes,
        local208 = this.points;
      for (let local212 = 0; local212 < 3; local212++) {
        let local213 = local206[local212],
          local214 = local207[local212];
        if (
          (local201.setFromPoints(local214, local208),
          local213.isSeparated(local201))
        )
          return false;
      }
      for (let local215 = 0; local215 < 3; local215++) {
        let local216 = local205[local215];
        for (let local217 = 0; local217 < 4; local217++) {
          let local218 = local207[local217];
          if (
            (local203.crossVectors(local216, local218),
            local201.setFromPoints(local203, local200),
            local202.setFromPoints(local203, local208),
            local201.isSeparated(local202))
          )
            return false;
        }
      }
      return true;
    };
  })()),
  (Class5.prototype.closestPointToPoint = (function () {
    return function (arg84, arg85) {
      return (
        this.needsUpdate && this.update(),
        arg85
          .copy(arg84)
          .applyMatrix4(this.invMatrix)
          .clamp(this.min, this.max)
          .applyMatrix4(this.matrix),
        arg85
      );
    };
  })()),
  (Class5.prototype.distanceToPoint = (function () {
    let local219 = new three_Vector3_2();
    return function (arg86) {
      return (
        this.closestPointToPoint(arg86, local219),
        arg86.distanceTo(local219)
      );
    };
  })()),
  (Class5.prototype.distanceToBox = (function () {
    let local220 = ["x", "y", "z"],
      local221 = new Array(12).fill().map(() => new three_Line3()),
      local222 = new Array(12).fill().map(() => new three_Line3()),
      local223 = new three_Vector3_2(),
      local224 = new three_Vector3_2();
    return function (arg87, arg88 = 0, arg89 = null, arg90 = null) {
      if ((this.needsUpdate && this.update(), this.intersectsBox(arg87)))
        return (
          (arg89 || arg90) &&
            (arg87.getCenter(local224),
            this.closestPointToPoint(local224, local223),
            arg87.closestPointToPoint(local223, local224),
            arg89 && arg89.copy(local223),
            arg90 && arg90.copy(local224)),
          0
        );
      let local225 = arg88 * arg88,
        local226 = arg87.min,
        local227 = arg87.max,
        local228 = this.points,
        local229 = 1 / 0;
      for (let local231 = 0; local231 < 8; local231++) {
        let local232 = local228[local231];
        local224.copy(local232).clamp(local226, local227);
        let local233 = local232.distanceToSquared(local224);
        if (
          local233 < local229 &&
          ((local229 = local233),
          arg89 && arg89.copy(local232),
          arg90 && arg90.copy(local224),
          local233 < local225)
        )
          return Math.sqrt(local233);
      }
      let local230 = 0;
      for (let local234 = 0; local234 < 3; local234++)
        for (let local235 = 0; local235 <= 1; local235++)
          for (let local236 = 0; local236 <= 1; local236++) {
            let local237 = (local234 + 1) % 3,
              local238 = (local234 + 2) % 3,
              local239 = (local235 << local237) | (local236 << local238),
              local240 =
                (1 << local234) |
                (local235 << local237) |
                (local236 << local238),
              local241 = local228[local239],
              local242 = local228[local240];
            local221[local230].set(local241, local242);
            let local243 = local220[local234],
              local244 = local220[local237],
              local245 = local220[local238],
              local246 = local222[local230],
              local247 = local246.start,
              local248 = local246.end;
            ((local247[local243] = local226[local243]),
              (local247[local244] = local235
                ? local226[local244]
                : local227[local244]),
              (local247[local245] = local236
                ? local226[local245]
                : local227[local244]),
              (local248[local243] = local227[local243]),
              (local248[local244] = local235
                ? local226[local244]
                : local227[local244]),
              (local248[local245] = local236
                ? local226[local245]
                : local227[local244]),
              local230++);
          }
      for (let local249 = 0; local249 <= 1; local249++)
        for (let local250 = 0; local250 <= 1; local250++)
          for (let local251 = 0; local251 <= 1; local251++) {
            ((local224.x = local249 ? local227.x : local226.x),
              (local224.y = local250 ? local227.y : local226.y),
              (local224.z = local251 ? local227.z : local226.z),
              this.closestPointToPoint(local224, local223));
            let local252 = local224.distanceToSquared(local223);
            if (
              local252 < local229 &&
              ((local229 = local252),
              arg89 && arg89.copy(local223),
              arg90 && arg90.copy(local224),
              local252 < local225)
            )
              return Math.sqrt(local252);
          }
      for (let local253 = 0; local253 < 12; local253++) {
        let local254 = local221[local253];
        for (let local255 = 0; local255 < 12; local255++) {
          let local256 = local222[local255];
          value22(local254, local256, local223, local224);
          let local257 = local223.distanceToSquared(local224);
          if (
            local257 < local229 &&
            ((local229 = local257),
            arg89 && arg89.copy(local223),
            arg90 && arg90.copy(local224),
            local257 < local225)
          )
            return Math.sqrt(local257);
        }
      }
      return Math.sqrt(local229);
    };
  })()));
var Class6 = class extends Class1 {
    constructor() {
      super(() => new Class4());
    }
  },
  value27 = new Class6(),
  value28 = new three_Vector3_6(),
  value29 = new three_Vector3_6(),
  value30 = parseInt(three_REVISION) >= 169,
  value31 = parseInt(three_REVISION) <= 161,
  value32 = new three_Vector3_7(),
  value33 = new three_Vector3_7(),
  value34 = new three_Vector3_7(),
  value35 = new three_Vector2_3(),
  value36 = new three_Vector2_3(),
  value37 = new three_Vector2_3(),
  value38 = new three_Vector3_7(),
  value39 = new three_Vector3_7(),
  value40 = new three_Vector3_7(),
  value41 = new three_Vector3_7(),
  value42 = new three_Box3_5(),
  value43 = new Class4(),
  value44 = new Class4(),
  value45 = new three_Matrix4_4(),
  value46 = new Class5(),
  value47 = new Class5(),
  value48 = new three_Matrix4_5(),
  value49 = new Class5(),
  value50 = new Class5(),
  value51 = new three_Vector3_8(),
  value52 = new three_Vector3_8(),
  value53 = new three_Vector3_8(),
  value54 = new three_Vector3_8(),
  value55 = new three_Box3_6(),
  value56 = new Class4(),
  value57 = new Class4(),
  value58 = new three_Matrix4_6(),
  value59 = new Class5(),
  value60 = new Class5(),
  value61 = new three_Matrix4_7(),
  value62 = new Class5(),
  value63 = new Class5(),
  value64 = new three_Vector3_9(),
  value65 = new three_Vector3_9(),
  value66 = new three_Vector3_9(),
  value67 = new three_Vector3_9(),
  value68 = new Class5(),
  value69 = new three_Ray(),
  value70 = new three_Vector3(),
  value71 = new three_Matrix4_2(),
  value72 = new three_Vector3(),
  value73 = {};
fn1(value73, {
  bvh_distance_functions: () => value75,
  bvh_ray_functions: () => value76,
  bvh_struct_definitions: () => value77,
  common_functions: () => value74,
});
var value74 =
    "\n\n// A stack of uint32 indices can can store the indices for\n// a perfectly balanced tree with a depth up to 31. Lower stack\n// depth gets higher performance.\n//\n// However not all trees are balanced. Best value to set this to\n// is the trees max depth.\n#ifndef BVH_STACK_DEPTH\n#define BVH_STACK_DEPTH 60\n#endif\n\n#ifndef INFINITY\n#define INFINITY 1e20\n#endif\n\n// Utilities\nuvec4 uTexelFetch1D( usampler2D tex, uint index ) {\n\n\tuint width = uint( textureSize( tex, 0 ).x );\n\tuvec2 uv;\n\tuv.x = index % width;\n\tuv.y = index / width;\n\n\treturn texelFetch( tex, ivec2( uv ), 0 );\n\n}\n\nivec4 iTexelFetch1D( isampler2D tex, uint index ) {\n\n\tuint width = uint( textureSize( tex, 0 ).x );\n\tuvec2 uv;\n\tuv.x = index % width;\n\tuv.y = index / width;\n\n\treturn texelFetch( tex, ivec2( uv ), 0 );\n\n}\n\nvec4 texelFetch1D( sampler2D tex, uint index ) {\n\n\tuint width = uint( textureSize( tex, 0 ).x );\n\tuvec2 uv;\n\tuv.x = index % width;\n\tuv.y = index / width;\n\n\treturn texelFetch( tex, ivec2( uv ), 0 );\n\n}\n\nvec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {\n\n\treturn\n\t\tbarycoord.x * texelFetch1D( tex, faceIndices.x ) +\n\t\tbarycoord.y * texelFetch1D( tex, faceIndices.y ) +\n\t\tbarycoord.z * texelFetch1D( tex, faceIndices.z );\n\n}\n\nvoid ndcToCameraRay(\n\tvec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,\n\tout vec3 rayOrigin, out vec3 rayDirection\n) {\n\n\t// get camera look direction and near plane for camera clipping\n\tvec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );\n\tvec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );\n\tfloat near = abs( nearVector.z / nearVector.w );\n\n\t// get the camera direction and position from camera matrices\n\tvec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );\n\tdirection /= direction.w;\n\tdirection = cameraWorld * direction - origin;\n\n\t// slide the origin along the ray until it sits at the near clip plane position\n\torigin.xyz += direction.xyz * near / dot( direction, lookDirection );\n\n\trayOrigin = origin.xyz;\n\trayDirection = direction.xyz;\n\n}\n",
  value75 =
    "\n\nfloat dot2( vec3 v ) {\n\n\treturn dot( v, v );\n\n}\n\n// https://www.shadertoy.com/view/ttfGWl\nvec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {\n\n    vec3 v10 = v1 - v0;\n    vec3 v21 = v2 - v1;\n    vec3 v02 = v0 - v2;\n\n\tvec3 p0 = p - v0;\n\tvec3 p1 = p - v1;\n\tvec3 p2 = p - v2;\n\n    vec3 nor = cross( v10, v02 );\n\n    // method 2, in barycentric space\n    vec3  q = cross( nor, p0 );\n    float d = 1.0 / dot2( nor );\n    float u = d * dot( q, v02 );\n    float v = d * dot( q, v10 );\n    float w = 1.0 - u - v;\n\n\tif( u < 0.0 ) {\n\n\t\tw = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );\n\t\tu = 0.0;\n\t\tv = 1.0 - w;\n\n\t} else if( v < 0.0 ) {\n\n\t\tu = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );\n\t\tv = 0.0;\n\t\tw = 1.0 - u;\n\n\t} else if( w < 0.0 ) {\n\n\t\tv = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );\n\t\tw = 0.0;\n\t\tu = 1.0 - v;\n\n\t}\n\n\tbarycoord = vec3( u, v, w );\n    return u * v1 + v * v2 + w * v0;\n\n}\n\nfloat distanceToTriangles(\n\t// geometry info and triangle range\n\tsampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,\n\n\t// point and cut off range\n\tvec3 point, float closestDistanceSquared,\n\n\t// outputs\n\tinout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint\n) {\n\n\tbool found = false;\n\tvec3 localBarycoord;\n\tfor ( uint i = offset, l = offset + count; i < l; i ++ ) {\n\n\t\tuvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;\n\t\tvec3 a = texelFetch1D( positionAttr, indices.x ).rgb;\n\t\tvec3 b = texelFetch1D( positionAttr, indices.y ).rgb;\n\t\tvec3 c = texelFetch1D( positionAttr, indices.z ).rgb;\n\n\t\t// get the closest point and barycoord\n\t\tvec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );\n\t\tvec3 delta = point - closestPoint;\n\t\tfloat sqDist = dot2( delta );\n\t\tif ( sqDist < closestDistanceSquared ) {\n\n\t\t\t// set the output results\n\t\t\tclosestDistanceSquared = sqDist;\n\t\t\tfaceIndices = uvec4( indices.xyz, i );\n\t\t\tfaceNormal = normalize( cross( a - b, b - c ) );\n\t\t\tbarycoord = localBarycoord;\n\t\t\toutPoint = closestPoint;\n\t\t\tside = sign( dot( faceNormal, delta ) );\n\n\t\t}\n\n\t}\n\n\treturn closestDistanceSquared;\n\n}\n\nfloat distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {\n\n\tvec3 clampedPoint = clamp( point, boundsMin, boundsMax );\n\tvec3 delta = point - clampedPoint;\n\treturn dot( delta, delta );\n\n}\n\nfloat distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {\n\n\tuint cni2 = currNodeIndex * 2u;\n\tvec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;\n\tvec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;\n\treturn distanceSqToBounds( point, boundsMin, boundsMax );\n\n}\n\n// use a macro to hide the fact that we need to expand the struct into separate fields\n#define\tbvhClosestPointToPoint(\t\tbvh,\t\tpoint, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint\t)\t_bvhClosestPointToPoint(\t\tbvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,\t\tpoint, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint\t)\n\nfloat _bvhClosestPointToPoint(\n\t// bvh info\n\tsampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,\n\n\t// point to check\n\tvec3 point, float maxDistance,\n\n\t// output variables\n\tinout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,\n\tinout float side, inout vec3 outPoint\n ) {\n\n\t// stack needs to be twice as long as the deepest tree we expect because\n\t// we push both the left and right child onto the stack every traversal\n\tint pointer = 0;\n\tuint stack[ BVH_STACK_DEPTH ];\n\tstack[ 0 ] = 0u;\n\n\tfloat closestDistanceSquared = maxDistance * maxDistance;\n\tbool found = false;\n\twhile ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {\n\n\t\tuint currNodeIndex = stack[ pointer ];\n\t\tpointer --;\n\n\t\t// check if we intersect the current bounds\n\t\tfloat boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );\n\t\tif ( boundsHitDistance > closestDistanceSquared ) {\n\n\t\t\tcontinue;\n\n\t\t}\n\n\t\tuvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;\n\t\tbool isLeaf = bool( boundsInfo.x & 0xffff0000u );\n\t\tif ( isLeaf ) {\n\n\t\t\tuint count = boundsInfo.x & 0x0000ffffu;\n\t\t\tuint offset = boundsInfo.y;\n\t\t\tclosestDistanceSquared = distanceToTriangles(\n\t\t\t\tbvh_position, bvh_index, offset, count, point, closestDistanceSquared,\n\n\t\t\t\t// outputs\n\t\t\t\tfaceIndices, faceNormal, barycoord, side, outPoint\n\t\t\t);\n\n\t\t} else {\n\n\t\t\tuint leftIndex = currNodeIndex + 1u;\n\t\t\tuint splitAxis = boundsInfo.x & 0x0000ffffu;\n\t\t\tuint rightIndex = currNodeIndex + boundsInfo.y;\n\t\t\tbool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;\n\t\t\tuint c1 = leftToRight ? leftIndex : rightIndex;\n\t\t\tuint c2 = leftToRight ? rightIndex : leftIndex;\n\n\t\t\t// set c2 in the stack so we traverse it later. We need to keep track of a pointer in\n\t\t\t// the stack while we traverse. The second pointer added is the one that will be\n\t\t\t// traversed first\n\t\t\tpointer ++;\n\t\t\tstack[ pointer ] = c2;\n\t\t\tpointer ++;\n\t\t\tstack[ pointer ] = c1;\n\n\t\t}\n\n\t}\n\n\treturn sqrt( closestDistanceSquared );\n\n}\n",
  value76 =
    "\n\n#ifndef TRI_INTERSECT_EPSILON\n#define TRI_INTERSECT_EPSILON 1e-5\n#endif\n\n// Raycasting\nbool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {\n\n\t// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/\n\t// https://tavianator.com/2011/ray_box.html\n\tvec3 invDir = 1.0 / rayDirection;\n\n\t// find intersection distances for each plane\n\tvec3 tMinPlane = invDir * ( boundsMin - rayOrigin );\n\tvec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );\n\n\t// get the min and max distances from each intersection\n\tvec3 tMinHit = min( tMaxPlane, tMinPlane );\n\tvec3 tMaxHit = max( tMaxPlane, tMinPlane );\n\n\t// get the furthest hit distance\n\tvec2 t = max( tMinHit.xx, tMinHit.yz );\n\tfloat t0 = max( t.x, t.y );\n\n\t// get the minimum hit distance\n\tt = min( tMaxHit.xx, tMaxHit.yz );\n\tfloat t1 = min( t.x, t.y );\n\n\t// set distance to 0.0 if the ray starts inside the box\n\tdist = max( t0, 0.0 );\n\n\treturn t1 >= dist;\n\n}\n\nbool intersectsTriangle(\n\tvec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,\n\tout vec3 barycoord, out vec3 norm, out float dist, out float side\n) {\n\n\t// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d\n\tvec3 edge1 = b - a;\n\tvec3 edge2 = c - a;\n\tnorm = cross( edge1, edge2 );\n\n\tfloat det = - dot( rayDirection, norm );\n\tfloat invdet = 1.0 / det;\n\n\tvec3 AO = rayOrigin - a;\n\tvec3 DAO = cross( AO, rayDirection );\n\n\tvec4 uvt;\n\tuvt.x = dot( edge2, DAO ) * invdet;\n\tuvt.y = - dot( edge1, DAO ) * invdet;\n\tuvt.z = dot( AO, norm ) * invdet;\n\tuvt.w = 1.0 - uvt.x - uvt.y;\n\n\t// set the hit information\n\tbarycoord = uvt.wxy; // arranged in A, B, C order\n\tdist = uvt.z;\n\tside = sign( det );\n\tnorm = side * normalize( norm );\n\n\t// add an epsilon to avoid misses between triangles\n\tuvt += vec4( TRI_INTERSECT_EPSILON );\n\n\treturn all( greaterThanEqual( uvt, vec4( 0.0 ) ) );\n\n}\n\nbool intersectTriangles(\n\t// geometry info and triangle range\n\tsampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,\n\n\t// ray\n\tvec3 rayOrigin, vec3 rayDirection,\n\n\t// outputs\n\tinout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,\n\tinout float side, inout float dist\n) {\n\n\tbool found = false;\n\tvec3 localBarycoord, localNormal;\n\tfloat localDist, localSide;\n\tfor ( uint i = offset, l = offset + count; i < l; i ++ ) {\n\n\t\tuvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;\n\t\tvec3 a = texelFetch1D( positionAttr, indices.x ).rgb;\n\t\tvec3 b = texelFetch1D( positionAttr, indices.y ).rgb;\n\t\tvec3 c = texelFetch1D( positionAttr, indices.z ).rgb;\n\n\t\tif (\n\t\t\tintersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )\n\t\t\t&& localDist < minDistance\n\t\t) {\n\n\t\t\tfound = true;\n\t\t\tminDistance = localDist;\n\n\t\t\tfaceIndices = uvec4( indices.xyz, i );\n\t\t\tfaceNormal = localNormal;\n\n\t\t\tside = localSide;\n\t\t\tbarycoord = localBarycoord;\n\t\t\tdist = localDist;\n\n\t\t}\n\n\t}\n\n\treturn found;\n\n}\n\nbool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {\n\n\tuint cni2 = currNodeIndex * 2u;\n\tvec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;\n\tvec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;\n\treturn intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );\n\n}\n\n// use a macro to hide the fact that we need to expand the struct into separate fields\n#define\tbvhIntersectFirstHit(\t\tbvh,\t\trayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist\t)\t_bvhIntersectFirstHit(\t\tbvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,\t\trayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist\t)\n\nbool _bvhIntersectFirstHit(\n\t// bvh info\n\tsampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,\n\n\t// ray\n\tvec3 rayOrigin, vec3 rayDirection,\n\n\t// output variables split into separate variables due to output precision\n\tinout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,\n\tinout float side, inout float dist\n) {\n\n\t// stack needs to be twice as long as the deepest tree we expect because\n\t// we push both the left and right child onto the stack every traversal\n\tint pointer = 0;\n\tuint stack[ BVH_STACK_DEPTH ];\n\tstack[ 0 ] = 0u;\n\n\tfloat triangleDistance = INFINITY;\n\tbool found = false;\n\twhile ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {\n\n\t\tuint currNodeIndex = stack[ pointer ];\n\t\tpointer --;\n\n\t\t// check if we intersect the current bounds\n\t\tfloat boundsHitDistance;\n\t\tif (\n\t\t\t! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )\n\t\t\t|| boundsHitDistance > triangleDistance\n\t\t) {\n\n\t\t\tcontinue;\n\n\t\t}\n\n\t\tuvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;\n\t\tbool isLeaf = bool( boundsInfo.x & 0xffff0000u );\n\n\t\tif ( isLeaf ) {\n\n\t\t\tuint count = boundsInfo.x & 0x0000ffffu;\n\t\t\tuint offset = boundsInfo.y;\n\n\t\t\tfound = intersectTriangles(\n\t\t\t\tbvh_position, bvh_index, offset, count,\n\t\t\t\trayOrigin, rayDirection, triangleDistance,\n\t\t\t\tfaceIndices, faceNormal, barycoord, side, dist\n\t\t\t) || found;\n\n\t\t} else {\n\n\t\t\tuint leftIndex = currNodeIndex + 1u;\n\t\t\tuint splitAxis = boundsInfo.x & 0x0000ffffu;\n\t\t\tuint rightIndex = currNodeIndex + boundsInfo.y;\n\n\t\t\tbool leftToRight = rayDirection[ splitAxis ] >= 0.0;\n\t\t\tuint c1 = leftToRight ? leftIndex : rightIndex;\n\t\t\tuint c2 = leftToRight ? rightIndex : leftIndex;\n\n\t\t\t// set c2 in the stack so we traverse it later. We need to keep track of a pointer in\n\t\t\t// the stack while we traverse. The second pointer added is the one that will be\n\t\t\t// traversed first\n\t\t\tpointer ++;\n\t\t\tstack[ pointer ] = c2;\n\n\t\t\tpointer ++;\n\t\t\tstack[ pointer ] = c1;\n\n\t\t}\n\n\t}\n\n\treturn found;\n\n}\n",
  value77 =
    "\nstruct BVH {\n\n\tusampler2D index;\n\tsampler2D position;\n\n\tsampler2D bvhBounds;\n\tusampler2D bvhContents;\n\n};\n",
  value78 = "\n\t" + value74 + "\n\t" + value76 + "\n",
  value79 = new three_Vector3_10(),
  value80 = new three_Vector3_10(),
  value81 = new three_Vector3_10(),
  value82 = new three_Vector4(),
  value83 = new three_Vector3_10(),
  value84 = new three_Vector3_10(),
  value85 = new three_Vector4(),
  value86 = new three_Vector4(),
  value87 = new three_Matrix4_9(),
  value88 = new three_Matrix4_9();
function fn3(arg91 = 1) {
  let local258 = "uint";
  return (
    arg91 > 1 && (local258 = "uvec" + arg91),
    "\n\t\t" +
      local258 +
      " sobolReverseBits( " +
      local258 +
      " x ) {\n\n\t\t\tx = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );\n\t\t\tx = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );\n\t\t\tx = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );\n\t\t\tx = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );\n\t\t\treturn ( ( x >> 16 ) | ( x << 16 ) );\n\n\t\t}\n\n\t\t" +
      local258 +
      " sobolHashCombine( uint seed, " +
      local258 +
      " v ) {\n\n\t\t\treturn seed ^ ( v + " +
      local258 +
      "( ( seed << 6 ) + ( seed >> 2 ) ) );\n\n\t\t}\n\n\t\t" +
      local258 +
      " sobolLaineKarrasPermutation( " +
      local258 +
      " x, " +
      local258 +
      " seed ) {\n\n\t\t\tx += seed;\n\t\t\tx ^= x * 0x6c50b47cu;\n\t\t\tx ^= x * 0xb82f1e52u;\n\t\t\tx ^= x * 0xc7afe638u;\n\t\t\tx ^= x * 0x8d22f6e6u;\n\t\t\treturn x;\n\n\t\t}\n\n\t\t" +
      local258 +
      " nestedUniformScrambleBase2( " +
      local258 +
      " x, " +
      local258 +
      " seed ) {\n\n\t\t\tx = sobolLaineKarrasPermutation( x, seed );\n\t\t\tx = sobolReverseBits( x );\n\t\t\treturn x;\n\n\t\t}\n\t"
  );
}
function fn4(arg92 = 1) {
  let local259 = "uint",
    local260 = "float",
    local261 = "",
    local262 = ".r",
    local263 = "1u";
  return (
    arg92 > 1 &&
      ((local259 = "uvec" + arg92),
      (local260 = "vec" + arg92),
      (local261 = arg92 + ""),
      arg92 === 2
        ? ((local262 = ".rg"), (local263 = "uvec2( 1u, 2u )"))
        : arg92 === 3
          ? ((local262 = ".rgb"), (local263 = "uvec3( 1u, 2u, 3u )"))
          : ((local262 = ""), (local263 = "uvec4( 1u, 2u, 3u, 4u )"))),
    "\n\n\t\t" +
      local260 +
      " sobol" +
      local261 +
      "( int effect ) {\n\n\t\t\tuint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );\n\t\t\tuint index = sobolPathIndex;\n\n\t\t\tuint shuffle_seed = sobolHashCombine( seed, 0u );\n\t\t\tuint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );\n\t\t\t" +
      local260 +
      " sobol_pt = sobolGetTexturePoint( shuffled_index )" +
      local262 +
      ";\n\t\t\t" +
      local259 +
      " result = " +
      local259 +
      "( sobol_pt * 16777216.0 );\n\n\t\t\t" +
      local259 +
      " seed2 = sobolHashCombine( seed, " +
      local263 +
      " );\n\t\t\tresult = nestedUniformScrambleBase2( result, seed2 );\n\n\t\t\treturn SOBOL_FACTOR * " +
      local260 +
      "( result >> 8 );\n\n\t\t}\n\t"
  );
}
var value89 =
    "\n\n\t// Utils\n\tconst float SOBOL_FACTOR = 1.0 / 16777216.0;\n\tconst uint SOBOL_MAX_POINTS = 256u * 256u;\n\n\t" +
    fn3(1) +
    "\n\t" +
    fn3(2) +
    "\n\t" +
    fn3(3) +
    "\n\t" +
    fn3(4) +
    "\n\n\tuint sobolHash( uint x ) {\n\n\t\t// finalizer from murmurhash3\n\t\tx ^= x >> 16;\n\t\tx *= 0x85ebca6bu;\n\t\tx ^= x >> 13;\n\t\tx *= 0xc2b2ae35u;\n\t\tx ^= x >> 16;\n\t\treturn x;\n\n\t}\n\n",
  value90 =
    "\n\n\t// Seeds\n\tuniform sampler2D sobolTexture;\n\tuint sobolPixelIndex = 0u;\n\tuint sobolPathIndex = 0u;\n\tuint sobolBounceIndex = 0u;\n\n\tuint sobolGetSeed( uint bounce, uint effect ) {\n\n\t\treturn sobolHash(\n\t\t\tsobolHashCombine(\n\t\t\t\tsobolHashCombine(\n\t\t\t\t\tsobolHash( bounce ),\n\t\t\t\t\tsobolPixelIndex\n\t\t\t\t),\n\t\t\t\teffect\n\t\t\t)\n\t\t);\n\n\t}\n\n\tvec4 sobolGetTexturePoint( uint index ) {\n\n\t\tif ( index >= SOBOL_MAX_POINTS ) {\n\n\t\t\tindex = index % SOBOL_MAX_POINTS;\n\n\t\t}\n\n\t\tuvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );\n\t\tuint y = index / dim.x;\n\t\tuint x = index - y * dim.x;\n\t\tvec2 uv = vec2( x, y ) / vec2( dim );\n\t\treturn texture( sobolTexture, uv );\n\n\t}\n\n\t" +
    fn4(1) +
    "\n\t" +
    fn4(2) +
    "\n\t" +
    fn4(3) +
    "\n\t" +
    fn4(4) +
    "\n\n",
  value91 = new three_Vector3_11(),
  value92 = new three_Vector3_11(),
  value93 = new three_Matrix4_11(),
  value94 = new three_Quaternion(),
  value95 = new three_Vector3_11(),
  value96 = new three_Vector3_11(),
  value97 = new three_Vector3_11(0, 1, 0),
  value98 = 47,
  value99 = value98 * 4,
  value100 = new three_Color_2(),
  value101 = new three_Color(),
  value102 = new three_Vector2_8(),
  value103 = new three_Vector2_8(),
  value104 = new three_Spherical(),
  value105 = new three_Color_4(),
  value106 = new three_Vector3_12(),
  value107 = new three_Vector2_4(),
  value108 = Object.freeze([
    {
      id: "3:4",
      label: "3:4 竖图（小红书/提案）",
      w: 3,
      h: 4,
    },
    {
      id: "16:9",
      label: "16:9 横图（宽屏展示）",
      w: 16,
      h: 9,
    },
    {
      id: "4:3",
      label: "4:3 经典（画册/方案）",
      w: 4,
      h: 3,
    },
    {
      id: "1:1",
      label: "1:1 方图（闲鱼/淘宝主图）",
      w: 1,
      h: 1,
    },
    {
      id: "9:16",
      label: "9:16 手机全屏竖图",
      w: 9,
      h: 16,
    },
  ]),
  value109 = Object.freeze([
    {
      id: "1080p",
      label: "高清 1080P",
      longEdge: 1440,
    },
    {
      id: "2k",
      label: "超清 2K",
      longEdge: 2048,
    },
    {
      id: "4k",
      label: "极致 4K",
      longEdge: 3200,
    },
  ]),
  value110 = Object.freeze([
    {
      id: "retro-warm",
      name: "奶油原木客厅",
      desc: "浅原木人字拼地板 + 奶油白哑光墙 + 顶面建筑梁与落地纱帘柔光",
      bgColor: "#dfd3c3",
      defaultWarmth: 3800,
      defaultExposure: 1.02,
    },
    {
      id: "minimal-cement",
      name: "微水泥暖光灯带厅",
      desc: "无缝暖灰微水泥地面/墙面 + 悬浮原木层板 3000K 隐藏暖光灯带 + 落地纱帘",
      bgColor: "#d9d4cb",
      defaultWarmth: 4200,
      defaultExposure: 1.02,
    },
    {
      id: "white-ecommerce",
      name: "纯白弧面无影棚",
      desc: "一体弯曲纯白商业无影棚 + 柔和三点棚灯，零接缝适合淘宝/闲鱼主图",
      bgColor: "#f5f6f8",
      defaultWarmth: 5400,
      defaultExposure: 1,
    },
  ]),
  value111 = "yj-render-studio-style";
function fn5() {
  if (document.getElementById(value111)) return;
  let local264 = document.createElement("style");
  ((local264.id = value111),
    (local264.textContent =
      '\n    .yj-rs-overlay {\n      position: fixed;\n      inset: 0;\n      z-index: 9200;\n      display: flex;\n      flex-direction: column;\n      background: #14171c;\n      color: #f3f5f8;\n      font-family: var(--yj-font-sans, "Microsoft YaHei UI", "Segoe UI", sans-serif);\n      user-select: none;\n    }\n    .yj-rs-topbar {\n      height: 50px;\n      flex: 0 0 50px;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      padding: 0 16px;\n      background: #1b1f26;\n      border-bottom: 1px solid rgba(255,255,255,0.08);\n      gap: 12px;\n    }\n    .yj-rs-title {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      font-size: 14px;\n      font-weight: 600;\n    }\n    .yj-rs-badge {\n      font-size: 11px;\n      font-weight: 500;\n      padding: 2px 9px;\n      border-radius: 999px;\n      background: rgba(29, 108, 224, 0.22);\n      color: #82b6ff;\n      border: 1px solid rgba(29, 108, 224, 0.45);\n    }\n    .yj-rs-view-tabs {\n      display: flex;\n      gap: 4px;\n      background: rgba(255,255,255,0.06);\n      padding: 3px;\n      border-radius: 7px;\n    }\n    .yj-rs-view-tab {\n      border: 0;\n      background: transparent;\n      color: #cbd5e1;\n      font-size: 12px;\n      padding: 4px 12px;\n      border-radius: 5px;\n      cursor: pointer;\n    }\n    .yj-rs-view-tab.active {\n      background: #1d6ce0;\n      color: #ffffff;\n      font-weight: 600;\n    }\n    .yj-rs-view-tab:disabled { opacity: 0.4; cursor: not-allowed; }\n    .yj-rs-status {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      font-size: 12px;\n      color: #c5cbd4;\n      font-variant-numeric: tabular-nums;\n    }\n    .yj-rs-close {\n      background: rgba(255,255,255,0.08);\n      color: #f3f5f8;\n      border: 1px solid rgba(255,255,255,0.14);\n      border-radius: 6px;\n      padding: 6px 14px;\n      font-size: 12px;\n      cursor: pointer;\n    }\n    .yj-rs-close:hover { background: rgba(255,255,255,0.16); }\n    .yj-rs-body {\n      flex: 1;\n      min-height: 0;\n      display: flex;\n    }\n    .yj-rs-stage {\n      flex: 1;\n      min-width: 0;\n      position: relative;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: 20px;\n      background: radial-gradient(circle at center, #222730 0%, #14171c 75%);\n      overflow: hidden;\n    }\n    .yj-rs-frame {\n      position: relative;\n      box-shadow: 0 22px 64px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.14);\n      border-radius: 4px;\n      overflow: hidden;\n      background: #101216;\n    }\n    .yj-rs-frame canvas {\n      display: block;\n      width: 100%;\n      height: 100%;\n    }\n    .yj-rs-result-img {\n      position: absolute;\n      inset: 0;\n      width: 100%;\n      height: 100%;\n      object-fit: contain;\n      background: #101216;\n      z-index: 4;\n    }\n    .yj-rs-result-img[hidden] { display: none; }\n    .yj-rs-hint {\n      position: absolute;\n      left: 16px;\n      bottom: 12px;\n      font-size: 11px;\n      color: rgba(255,255,255,0.62);\n      background: rgba(16, 18, 22, 0.72);\n      padding: 4px 10px;\n      border-radius: 999px;\n      pointer-events: none;\n    }\n    .yj-rs-live-pill {\n      position: absolute;\n      right: 16px;\n      top: 14px;\n      z-index: 8;\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      padding: 6px 12px;\n      border-radius: 999px;\n      background: rgba(18, 22, 28, 0.82);\n      border: 1px solid rgba(130, 182, 255, 0.35);\n      color: #e2e8f0;\n      font-size: 12px;\n      pointer-events: none;\n      backdrop-filter: blur(6px);\n    }\n    .yj-rs-live-pill[hidden] { display: none; }\n    .yj-rs-live-dot {\n      width: 8px;\n      height: 8px;\n      border-radius: 50%;\n      background: #55a4ff;\n      box-shadow: 0 0 8px #55a4ff;\n    }\n    .yj-rs-busy-mask {\n      position: absolute;\n      inset: 0;\n      background: rgba(14, 17, 22, 0.76);\n      backdrop-filter: blur(4px);\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      gap: 12px;\n      z-index: 12;\n    }\n    .yj-rs-busy-mask[hidden] { display: none; }\n    .yj-rs-progress-track {\n      width: 240px;\n      height: 8px;\n      border-radius: 999px;\n      background: rgba(255,255,255,0.12);\n      overflow: hidden;\n    }\n    .yj-rs-progress-fill {\n      height: 100%;\n      width: 0%;\n      background: linear-gradient(90deg, #1d6ce0, #55a4ff);\n      transition: width 180ms ease;\n    }\n    .yj-rs-sidebar {\n      width: 348px;\n      flex: 0 0 348px;\n      background: var(--yj-surface-panel, #f8fafc);\n      color: var(--yj-ink-primary, #1f2937);\n      border-left: 1px solid var(--yj-border, #d8dfe8);\n      overflow-y: auto;\n      padding: 14px;\n      display: flex;\n      flex-direction: column;\n      gap: 12px;\n    }\n    .yj-rs-card {\n      background: var(--yj-surface-card, #ffffff);\n      border: 1px solid var(--yj-border, #e2e8f0);\n      border-radius: 8px;\n      padding: 12px;\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n    }\n    .yj-rs-card h3 {\n      margin: 0;\n      font-size: 12px;\n      font-weight: 700;\n      color: #334155;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n    }\n    .yj-rs-seg { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }\n    .yj-rs-seg-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }\n    .yj-rs-btn {\n      appearance: none;\n      border: 1px solid #cbd5e1;\n      background: #ffffff;\n      color: #334155;\n      border-radius: 6px;\n      padding: 6px 8px;\n      font-size: 12px;\n      cursor: pointer;\n      transition: all 120ms ease;\n    }\n    .yj-rs-btn:hover { border-color: #1d6ce0; color: #1d6ce0; }\n    .yj-rs-btn.active {\n      background: #1d6ce0;\n      border-color: #1d6ce0;\n      color: #ffffff;\n      font-weight: 600;\n    }\n    .yj-rs-btn.primary {\n      background: #1d6ce0;\n      border-color: #1d6ce0;\n      color: #ffffff;\n      font-weight: 600;\n      padding: 10px 12px;\n      font-size: 13px;\n    }\n    .yj-rs-btn.primary:hover { background: #1659bd; }\n    .yj-rs-btn:disabled { opacity: 0.55; cursor: not-allowed; }\n    .yj-rs-studio-list { display: flex; flex-direction: column; gap: 6px; }\n    .yj-rs-studio-item {\n      text-align: left;\n      border: 1px solid #cbd5e1;\n      background: #ffffff;\n      border-radius: 7px;\n      padding: 8px 10px;\n      cursor: pointer;\n      display: flex;\n      align-items: flex-start;\n      gap: 9px;\n    }\n    .yj-rs-studio-item:hover { border-color: #1d6ce0; }\n    .yj-rs-studio-item.active {\n      border-color: #1d6ce0;\n      background: #eff6ff;\n      box-shadow: inset 0 0 0 1px #1d6ce0;\n    }\n    .yj-rs-swatch {\n      width: 24px;\n      height: 24px;\n      border-radius: 5px;\n      flex: 0 0 24px;\n      border: 1px solid rgba(0,0,0,0.16);\n      margin-top: 2px;\n    }\n    .yj-rs-studio-name { font-size: 12px; font-weight: 600; color: #0f172a; }\n    .yj-rs-studio-desc { font-size: 11px; color: #64748b; line-height: 1.35; margin-top: 2px; }\n    .yj-rs-field { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: #475569; }\n    .yj-rs-field-head { display: flex; justify-content: space-between; align-items: center; font-variant-numeric: tabular-nums; }\n    .yj-rs-field input[type="range"] { width: 100%; accent-color: #1d6ce0; margin: 0; }\n    .yj-rs-select {\n      width: 100%;\n      padding: 6px 8px;\n      border-radius: 6px;\n      border: 1px solid #cbd5e1;\n      background: #ffffff;\n      color: #0f172a;\n      font-size: 12px;\n    }\n    .yj-rs-check { display: flex; align-items: center; gap: 7px; font-size: 12px; color: #334155; cursor: pointer; }\n    .yj-rs-ratio-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }\n    .yj-rs-ratio-grid .yj-rs-btn:last-child:nth-child(odd) { grid-column: span 2; }\n  '),
    document.head.appendChild(local264));
}
function fn6(arg93) {
  if (
    !arg93 ||
    !arg93.visible ||
    !arg93.isMesh ||
    arg93.isLine ||
    arg93.isLineSegments ||
    arg93.isLineSegments2 ||
    arg93.isLine2
  )
    return false;
  let local265 = arg93.userData || {};
  if (
    local265.auxiliary ||
    local265.silhouette ||
    local265.isOutline ||
    local265.edgeOverlay ||
    local265.dimension ||
    local265.guide ||
    !arg93.geometry ||
    !arg93.geometry.attributes?.position ||
    arg93.geometry.attributes.position.count < 3
  )
    return false;
  let local266 = local265.profileSelectionOriginalMaterial || arg93.material,
    local267 = Array.isArray(local266) ? local266[0] : local266;
  return !(
    !local267 ||
    local267.isLineBasicMaterial ||
    local267.isLineDashedMaterial ||
    local267.wireframe
  );
}
function fn7(arg94) {
  return arg94?.color?.isColor
    ? "#" + arg94.color.getHexString().toLowerCase()
    : "#d8dce0";
}
function fn8(arg95, { matId: arg96, isProfile: arg97 }) {
  let local268 = fn7(arg95),
    local269 = Number.isFinite(arg95?.opacity) ? arg95.opacity : 1,
    local270 = !!arg95?.transparent || local269 < 0.98,
    local271 = arg97 ? "profile" : "part",
    local272 = String(arg96 || "default").replace(/\|/g, "_");
  return new THREE.MeshStandardMaterial({
    name:
      "yj|" +
      local271 +
      "|" +
      local272 +
      "|" +
      local268 +
      "|" +
      (local270 ? local269.toFixed(2) : "1.00"),
    color: arg95?.color ? arg95.color.clone() : new THREE.Color(local268),
    map: arg95?.map || null,
    metalness: arg97 ? 0.18 : Math.min(0.25, Number(arg95?.metalness) || 0.08),
    roughness: arg97 ? 0.36 : Number(arg95?.roughness) || 0.48,
    transparent: local270,
    opacity: local270 ? Math.max(0.18, local269) : 1,
    side: local270 ? THREE.DoubleSide : THREE.FrontSide,
  });
}
function fn9(arg98) {
  let local273 = arg98.document.read(),
    local274 = new Map(
      (local273.entities || []).map((arg99) => [arg99.id, arg99]),
    ),
    local275 = local273.definitions || {},
    local276 = arg98.viewport,
    local277 = new THREE.Group();
  local277.name = "render-studio-model";
  let local278 = new THREE.Matrix4()
      .makeRotationX(-Math.PI / 2)
      .multiply(new THREE.Matrix4().makeScale(0.001, 0.001, 0.001)),
    local279 = [],
    local280 = 0;
  local276.content.updateMatrixWorld(true);
  for (let [local284, local285] of local276.objects.entries()) {
    if (!local285 || !local285.visible || local285.userData?.auxiliary)
      continue;
    let local286 = local274.get(local284);
    if (local286?.hidden) continue;
    let local287 = local286?.componentId
        ? local275[local286.componentId]
        : null,
      local288 =
        local287?.kind === "profile" || local276.profileIds?.has(local284);
    local285.traverse((arg100) => {
      if (arg100?.isMesh && arg100.visible && arg100.userData?.ownedHalo) {
        let local298 = arg100.geometry.clone(),
          local299 = new THREE.Matrix4().multiplyMatrices(
            local278,
            arg100.matrixWorld,
          );
        local298.applyMatrix4(local299);
        let local300 = arg100.material.clone();
        local279.push(local298, local300);
        let local301 = new THREE.Mesh(local298, local300);
        ((local301.userData.skipGlbExport = true),
          (local301.raycast = () => {}),
          (local301.renderOrder = 4),
          local277.add(local301));
        return;
      }
      if (!fn6(arg100)) return;
      let local289 =
          arg100.userData?.profileSelectionOriginalMaterial || arg100.material,
        local290 =
          arg100.userData?.partIndex ?? arg100.parent?.userData?.partIndex ?? 0,
        local291 = local287?.meshData?.parts?.[local290]?.role || "",
        local292 = String(local290),
        local293 =
          arg100.userData?.materialId ||
          local286?.partMaterials?.[local292] ||
          local286?.materialId ||
          local287?.partMaterials?.[local292] ||
          local287?.materialId ||
          "";
      local287?.lightChannelSpec && local291 === "light-diffuser"
        ? (local293 =
            local287.lightChannelSpec.enabled !== false
              ? "light-emissive-" +
                Math.round(local287.lightChannelSpec.brightness ?? 85)
              : "plastic-clear")
        : local287?.lightChannelSpec &&
          local291 === "light-housing" &&
          (local293 =
            local287.lightChannelSpec.housingColor === "silver"
              ? "aluminum-natural"
              : "aluminum-black");
      let local294 = arg100.geometry.clone();
      local294.attributes.normal || local294.computeVertexNormals();
      let local295 = new THREE.Matrix4().multiplyMatrices(
        local278,
        arg100.matrixWorld,
      );
      (local294.applyMatrix4(local295),
        local294.computeBoundingBox(),
        local279.push(local294));
      let local296;
      Array.isArray(local289)
        ? (local296 = local289.map((arg101) => {
            let local302 = fn8(arg101, {
              matId: local293,
              isProfile: local288,
            });
            return (local279.push(local302), local302);
          }))
        : ((local296 = fn8(local289, {
            matId: local293,
            isProfile: local288,
          })),
          local279.push(local296));
      let local297 = new THREE.Mesh(local294, local296);
      (local277.add(local297), local280++);
    });
  }
  if (
    (local276.plannedContent &&
      local276.plannedContent.children?.length &&
      (local276.plannedContent.updateMatrixWorld(true),
      local276.plannedContent.traverse((arg102) => {
        if (!fn6(arg102)) return;
        let local303 = arg102.material,
          local304 = arg102.userData?.materialId || "steel-polished",
          local305 = arg102.geometry.clone();
        local305.attributes.normal || local305.computeVertexNormals();
        let local306 = new THREE.Matrix4().multiplyMatrices(
          local278,
          arg102.matrixWorld,
        );
        (local305.applyMatrix4(local306),
          local305.computeBoundingBox(),
          local279.push(local305));
        let local307 = Array.isArray(local303)
          ? local303.map((arg103) => {
              let local308 = fn8(arg103, {
                matId: local304,
                isProfile: false,
              });
              return (local279.push(local308), local308);
            })
          : (() => {
              let local309 = fn8(local303, {
                matId: local304,
                isProfile: false,
              });
              return (local279.push(local309), local309);
            })();
        (local277.add(new THREE.Mesh(local305, local307)), local280++);
      })),
    local280 === 0)
  )
    return null;
  let local281 = new THREE.Box3().setFromObject(local277),
    local282 = local281.getCenter(new THREE.Vector3()),
    local283 = local281.getSize(new THREE.Vector3());
  return (
    local277.position.set(-local282.x, -local281.min.y, -local282.z),
    local277.updateMatrixWorld(true),
    {
      group: local277,
      size: local283,
      async exportGlb() {
        let local310 = [];
        local277.traverse((arg104) => {
          arg104.userData?.skipGlbExport &&
            arg104.visible &&
            ((arg104.visible = false), local310.push(arg104));
        });
        let local311 = new three_GLTFExporter();
        try {
          return await new Promise((arg105, arg106) => {
            local311.parse(
              local277,
              (arg107) => arg105(new Uint8Array(arg107)),
              (arg108) => arg106(arg108),
              {
                binary: true,
                onlyVisible: true,
              },
            );
          });
        } finally {
          for (let local312 of local310) local312.visible = true;
        }
      },
      dispose() {
        for (let local313 of local279)
          try {
            local313.dispose?.();
          } catch {}
      },
    }
  );
}
function fn10(arg109, arg110, arg111) {
  let local314 = Math.max(0.4, arg110.x, arg110.z),
    local315 = Math.max(0.4, arg110.y),
    local316 = Math.sqrt(local314 * local314 + local315 * local315) * 0.56,
    local317 = THREE.MathUtils.degToRad(36),
    local318 = local316 / Math.tan(local317 / 2),
    local319 = local316 / (Math.tan(local317 / 2) * Math.max(0.55, arg111)),
    local320 = Math.max(local318, local319) * 1.18,
    local321 = new THREE.Vector3(0, local315 * 0.47, 0);
  return arg109 === "front"
    ? {
        pos: new THREE.Vector3(0, local315 * 0.48, local320),
        target: local321,
      }
    : arg109 === "low"
      ? {
          pos: new THREE.Vector3(
            local320 * 0.58,
            Math.max(0.28, local315 * 0.24),
            local320 * 0.82,
          ),
          target: new THREE.Vector3(0, local315 * 0.52, 0),
        }
      : arg109 === "high"
        ? {
            pos: new THREE.Vector3(
              local320 * 0.65,
              local315 * 0.95 + local320 * 0.45,
              local320 * 0.72,
            ),
            target: local321,
          }
        : {
            pos: new THREE.Vector3(
              local320 * 0.62,
              local315 * 0.56 + local320 * 0.14,
              local320 * 0.82,
            ),
            target: local321,
          };
}
async function fn11(arg112) {
  fn5();
  let local322 = fn9(arg112);
  if (!local322) {
    arg112.ui.message(
      "当前工程还没有可渲染的模型，请先绘制铝型材或板件。",
      true,
    );
    return;
  }
  let local323 = window.desktop?.renderStudioStatus
      ? await window.desktop.renderStudioStatus()
      : {
          available: false,
          reason: "请在桌面版工作台中使用 Cycles 照片级渲染",
        },
    local324 = {
      studioId: "retro-warm",
      samples: 64,
      warmth: 3800,
      lightIntensity: 1,
      rotationDeg: 18,
      exposure: 1.02,
      cabinetLight: false,
      aluminumFinish: "keep",
      aspectId: "3:4",
      resolutionId: "2k",
      dofEnabled: false,
      autoLiveRender: true,
      rendering: false,
      renderKind: null,
      viewTab: "3d",
      lastRender: null,
      cachedGlb: null,
    },
    local325 = document.createElement("div");
  ((local325.className = "yj-rs-overlay"),
    (local325.innerHTML =
      '\n    <div class="yj-rs-topbar">\n      <div class="yj-rs-title">\n        <span>峻晨木业 · Cycles 照片级渲染工作室</span>\n        <span class="yj-rs-badge">Blender Cycles + Intel OIDN 降噪</span>\n      </div>\n      <div class="yj-rs-view-tabs">\n        <button type="button" class="yj-rs-view-tab active" data-tab="3d">3D 构图机位</button>\n        <button type="button" class="yj-rs-view-tab" data-tab="photo" disabled>照片级成图</button>\n      </div>\n      <div class="yj-rs-status">\n        <span data-el="status-text">' +
      (local323.available
        ? "拖转左侧 3D 构图后，点击右侧「开始照片级渲染」"
        : local323.reason || "渲染引擎未就绪") +
      '</span>\n        <button type="button" class="yj-rs-close" data-el="close-btn">返回工作台 (Esc)</button>\n      </div>\n    </div>\n    <div class="yj-rs-body">\n      <div class="yj-rs-stage" data-el="stage">\n        <div class="yj-rs-frame" data-el="frame">\n          <img class="yj-rs-result-img" data-el="result-img" alt="照片级效果图" hidden />\n        </div>\n        <div class="yj-rs-live-pill" data-el="live-pill" hidden>\n          <span class="yj-rs-live-dot"></span>\n          <span data-el="live-text">正在实时光追刷新…</span>\n        </div>\n        <div class="yj-rs-hint">左键环绕 · 右键平移 · 滚轮缩放 · 停稳 0.4 秒自动实时光追成图</div>\n        <div class="yj-rs-busy-mask" data-el="busy-mask" hidden>\n          <div style="font-size:15px;font-weight:600" data-el="busy-title">正在进行 Cycles 照片级光追渲染…</div>\n          <div class="yj-rs-progress-track"><div class="yj-rs-progress-fill" data-el="busy-fill"></div></div>\n          <div style="font-size:12px;color:#cbd5e1;font-variant-numeric:tabular-nums" data-el="busy-sub">准备模型中…</div>\n          <button type="button" class="yj-rs-close" data-el="busy-cancel">取消渲染</button>\n        </div>\n      </div>\n      <aside class="yj-rs-sidebar">\n        <section class="yj-rs-card">\n          <h3><span>照片级渲染（零噪点）</span></h3>\n          <label class="yj-rs-check">\n            <input type="checkbox" checked data-input="autoLiveRender" />\n            <span>转动松手后自动实时光追刷新</span>\n          </label>\n          <div class="yj-rs-seg-3">\n            <button type="button" class="yj-rs-btn" data-samples="32">32 快速</button>\n            <button type="button" class="yj-rs-btn active" data-samples="64">64 标准</button>\n            <button type="button" class="yj-rs-btn" data-samples="128">128 极致</button>\n          </div>\n          <button type="button" class="yj-rs-btn primary" data-el="render-btn" ' +
      (local323.available ? "" : "disabled") +
      '>立即高清渲染当前视角</button>\n        </section>\n\n        <section class="yj-rs-card">\n          <h3><span>棚景空间</span><span style="font-weight:400;color:#64748b">实拍 2K HDRI + PBR</span></h3>\n          <div class="yj-rs-studio-list" data-el="studio-list"></div>\n        </section>\n\n        <section class="yj-rs-card">\n          <h3><span>灯光与氛围</span></h3>\n          <label class="yj-rs-field">\n            <div class="yj-rs-field-head"><span>色温（暖光 → 日光）</span><strong data-val="warmth">3200K</strong></div>\n            <input type="range" min="2700" max="6000" step="100" value="3200" data-input="warmth" />\n          </label>\n          <label class="yj-rs-field">\n            <div class="yj-rs-field-head"><span>灯光强度</span><strong data-val="lightIntensity">1.05x</strong></div>\n            <input type="range" min="0.5" max="1.8" step="0.05" value="1.05" data-input="lightIntensity" />\n          </label>\n          <label class="yj-rs-field">\n            <div class="yj-rs-field-head"><span>主光方向旋转</span><strong data-val="rotationDeg">18°</strong></div>\n            <input type="range" min="0" max="360" step="6" value="18" data-input="rotationDeg" />\n          </label>\n          <label class="yj-rs-field">\n            <div class="yj-rs-field-head"><span>画面曝光</span><strong data-val="exposure">1.04</strong></div>\n            <input type="range" min="0.65" max="1.5" step="0.02" value="1.04" data-input="exposure" />\n          </label>\n          <label class="yj-rs-check">\n            <input type="checkbox" data-input="cabinetLight" />\n            <span>开启柜顶暖光补光灯（封闭展示柜专用）</span>\n          </label>\n        </section>\n\n        <section class="yj-rs-card">\n          <h3><span>铝型材表面工艺</span></h3>\n          <select class="yj-rs-select" data-input="aluminumFinish"></select>\n        </section>\n\n        <section class="yj-rs-card">\n          <h3><span>画幅比例与机位</span></h3>\n          <div class="yj-rs-ratio-grid" data-el="ratio-grid"></div>\n          <div class="yj-rs-seg" style="margin-top:4px">\n            <button type="button" class="yj-rs-btn" data-cam="hero">45° 黄金角</button>\n            <button type="button" class="yj-rs-btn" data-cam="front">正视立面</button>\n            <button type="button" class="yj-rs-btn" data-cam="low">低角仰拍</button>\n            <button type="button" class="yj-rs-btn" data-cam="high">高角俯拍</button>\n          </div>\n          <label class="yj-rs-check">\n            <input type="checkbox" data-input="dofEnabled" />\n            <span>开启镜头景深虚化（焦外柔和）</span>\n          </label>\n        </section>\n\n        <section class="yj-rs-card">\n          <h3><span>分辨率与保存成图</span></h3>\n          <select class="yj-rs-select" data-input="resolutionId"></select>\n          <div class="yj-rs-seg">\n            <button type="button" class="yj-rs-btn primary" data-export="png" ' +
      (local323.available ? "" : "disabled") +
      '>导出 PNG 无损</button>\n            <button type="button" class="yj-rs-btn primary" data-export="jpg" ' +
      (local323.available ? "" : "disabled") +
      ">导出 JPG 分享</button>\n          </div>\n        </section>\n      </aside>\n    </div>\n  "),
    document.body.appendChild(local325));
  let fn19 = (arg113) => local325.querySelector(arg113),
    local326 = fn19('[data-el="stage"]'),
    local327 = fn19('[data-el="frame"]'),
    local328 = fn19('[data-el="result-img"]'),
    local329 = fn19('[data-el="status-text"]'),
    local330 = fn19('[data-el="busy-mask"]'),
    local331 = fn19('[data-el="busy-title"]'),
    local332 = fn19('[data-el="busy-fill"]'),
    local333 = fn19('[data-el="busy-sub"]'),
    local334 = fn19('[data-el="live-pill"]'),
    local335 = fn19('[data-el="live-text"]'),
    local336 = fn19('[data-el="render-btn"]'),
    local337 = fn19('[data-tab="3d"]'),
    local338 = fn19('[data-tab="photo"]'),
    local339 = fn19('[data-el="studio-list"]');
  for (let local358 of value110) {
    let local359 = document.createElement("button");
    ((local359.type = "button"),
      (local359.className =
        "yj-rs-studio-item" +
        (local358.id === local324.studioId ? " active" : "")),
      (local359.dataset.studio = local358.id),
      (local359.innerHTML =
        '\n      <span class="yj-rs-swatch" style="background:' +
        local358.bgColor +
        '"></span>\n      <span>\n        <div class="yj-rs-studio-name">' +
        local358.name +
        '</div>\n        <div class="yj-rs-studio-desc">' +
        local358.desc +
        "</div>\n      </span>\n    "),
      local339.appendChild(local359));
  }
  let local340 = fn19('[data-input="aluminumFinish"]');
  for (let local360 of value1) {
    let local361 = document.createElement("option");
    ((local361.value = local360.id),
      (local361.textContent = local360.label),
      local340.appendChild(local361));
  }
  let local341 = fn19('[data-el="ratio-grid"]');
  for (let local362 of value108) {
    let local363 = document.createElement("button");
    ((local363.type = "button"),
      (local363.className =
        "yj-rs-btn" + (local362.id === local324.aspectId ? " active" : "")),
      (local363.dataset.ratio = local362.id),
      (local363.textContent = local362.label),
      local341.appendChild(local363));
  }
  let local342 = fn19('[data-input="resolutionId"]');
  for (let local364 of value109) {
    let local365 = document.createElement("option");
    ((local365.value = local364.id),
      (local365.textContent = local364.label),
      local364.id === local324.resolutionId && (local365.selected = true),
      local342.appendChild(local365));
  }
  let local343 = new THREE.WebGLRenderer({
    antialias: true,
  });
  ((local343.toneMapping = THREE.ACESFilmicToneMapping),
    (local343.toneMappingExposure = 1.05),
    (local343.outputColorSpace = THREE.SRGBColorSpace),
    local327.appendChild(local343.domElement));
  let local344 = new THREE.Scene();
  ((local344.background = new THREE.Color("#e8dfd4")),
    local344.add(local322.group));
  let local345 = new THREE.MeshStandardMaterial({
      color: "#d7c3ab",
      roughness: 0.68,
      metalness: 0,
    }),
    local346 = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), local345);
  ((local346.rotation.x = -Math.PI / 2),
    (local346.position.y = -0.001),
    local344.add(local346));
  function fn20() {
    local324.studioId === "retro-warm"
      ? ((local344.background = new THREE.Color("#eae1d5")),
        local345.color.set("#cfa882"))
      : local324.studioId === "minimal-cement"
        ? ((local344.background = new THREE.Color("#e4e0d8")),
          local345.color.set("#d2cdc4"))
        : ((local344.background = new THREE.Color("#f4f5f7")),
          local345.color.set("#eceef2"));
  }
  fn20();
  let local347 = new THREE.HemisphereLight(16777215, 9081502, 1.35),
    local348 = new THREE.DirectionalLight(16774632, 1.6);
  local348.position.set(3, 5, 4);
  let local349 = new THREE.DirectionalLight(14412542, 0.7);
  (local349.position.set(-4, 3, -2),
    local344.add(local347, local348, local349));
  let local350 = new THREE.PerspectiveCamera(36, 3 / 4, 0.02, 100),
    local351 = new three_OrbitControls(local350, local343.domElement);
  ((local351.enableDamping = true),
    (local351.dampingFactor = 0.08),
    (local351.maxPolarAngle = Math.PI * 0.495),
    (local351.minDistance = 0.25),
    (local351.maxDistance = 25));
  let local352 = false,
    local353 = 0;
  function fn21() {
    let local366 =
      value108.find((arg114) => arg114.id === local324.aspectId) || value108[0];
    return local366.w / local366.h;
  }
  function fn22(arg115) {
    let local367 =
        value109.find((arg116) => arg116.id === arg115) || value109[1],
      local368 =
        value108.find((arg117) => arg117.id === local324.aspectId) ||
        value108[0],
      local369 = local368.w / local368.h,
      local370 =
        local369 >= 1
          ? local367.longEdge
          : Math.round(local367.longEdge * local369),
      local371 =
        local369 >= 1
          ? Math.round(local367.longEdge / local369)
          : local367.longEdge;
    return {
      width: local370,
      height: local371,
      res: local367,
      ratio: local368,
    };
  }
  function fn23(arg118) {
    ((local324.viewTab = arg118),
      local337.classList.toggle("active", arg118 === "3d"),
      local338.classList.toggle("active", arg118 === "photo"),
      (local328.hidden = arg118 !== "photo" || !local324.lastRender));
    let local372 = local325.querySelector(".yj-rs-hint");
    local372 &&
      (local372.textContent =
        arg118 === "photo"
          ? "当前为照片级成图 · 直接拖动或滚轮即可调整角度，松手自动光追刷新"
          : "左键环绕 · 右键平移 · 滚轮缩放 · 停稳 0.4 秒自动实时光追成图");
  }
  let local354 = 0,
    local355 = 0;
  function fn24() {
    (clearTimeout(local354),
      local324.rendering &&
        local324.renderKind === "live" &&
        window.desktop?.renderStudioCancel?.());
  }
  function fn25(arg119 = 420) {
    if (
      !local324.autoLiveRender ||
      !local323.available ||
      local352 ||
      (local324.rendering && local324.renderKind !== "live")
    )
      return;
    fn24();
    let local373 = ++local355;
    local354 = setTimeout(() => {
      local352 ||
        local373 !== local355 ||
        (local324.rendering && local324.renderKind !== "live") ||
        fn28({
          kind: "live",
          format: "png",
        });
    }, arg119);
  }
  (local328.addEventListener("pointerdown", (arg120) => {
    local324.viewTab === "photo" &&
      (fn24(),
      fn23("3d"),
      local343.domElement.dispatchEvent(
        new PointerEvent("pointerdown", arg120),
      ));
  }),
    local328.addEventListener(
      "wheel",
      (arg121) => {
        local324.viewTab === "photo" &&
          (fn24(),
          fn23("3d"),
          local343.domElement.dispatchEvent(new WheelEvent("wheel", arg121)),
          fn25(480));
      },
      {
        passive: false,
      },
    ),
    local351.addEventListener("start", () => {
      fn24();
    }),
    local351.addEventListener("end", () => {
      fn25(420);
    }),
    local343.domElement.addEventListener(
      "wheel",
      () => {
        fn25(520);
      },
      {
        passive: true,
      },
    ));
  function fn26(arg122) {
    let { pos: local374, target: local375 } = fn10(
      arg122,
      local322.size,
      fn21(),
    );
    (local350.position.copy(local374),
      local351.target.copy(local375),
      local351.update(),
      fn23("3d"),
      fn25(260));
  }
  function fn27() {
    if (local352) return;
    let local376 = local326.getBoundingClientRect(),
      local377 = Math.max(240, local376.width - 40),
      local378 = Math.max(240, local376.height - 40),
      local379 = fn21(),
      local380 = local377,
      local381 = local380 / local379;
    (local381 > local378 &&
      ((local381 = local378), (local380 = local381 * local379)),
      (local380 = Math.max(200, Math.floor(local380))),
      (local381 = Math.max(200, Math.floor(local381))),
      (local327.style.width = local380 + "px"),
      (local327.style.height = local381 + "px"),
      local343.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)),
      local343.setSize(local380, local381, false),
      (local350.aspect = local380 / local381),
      local350.updateProjectionMatrix());
  }
  let local356 = window.desktop?.onRenderStudioProgress
    ? window.desktop.onRenderStudioProgress((arg123) => {
        if (!local324.rendering || local352) return;
        let local382 = Math.max(0, Math.min(100, Number(arg123?.pct) || 0));
        local324.renderKind === "live"
          ? (local335.textContent =
              arg123?.message || "正在实时光追刷新… " + local382 + "%")
          : ((local332.style.width = local382 + "%"),
            (local333.textContent =
              arg123?.message || "正在渲染… " + local382 + "%"));
      })
    : () => {};
  async function fn28({
    kind: arg124 = "full",
    resId: arg125 = local324.resolutionId,
    format: arg126 = "png",
  } = {}) {
    if (!local323.available || local352) return null;
    if (local324.rendering) {
      if (local324.renderKind === "live" && arg124 !== "live")
        (fn24(), await new Promise((arg127) => setTimeout(arg127, 60)));
      else return null;
    }
    ((local324.rendering = true), (local324.renderKind = arg124));
    let local383 = arg124 === "live",
      local384 = arg124 === "export";
    local383 || (local336.disabled = true);
    let {
        width: local385,
        height: local386,
        res: local387,
        ratio: local388,
      } = fn22(arg125),
      local389 = local383
        ? 768
        : local384
          ? local387.longEdge
          : Math.min(1280, local387.longEdge),
      local390 = local388.w / local388.h,
      local391 = local390 >= 1 ? local389 : Math.round(local389 * local390),
      local392 = local390 >= 1 ? Math.round(local389 / local390) : local389,
      local393 = local383 ? 16 : local324.samples;
    local383
      ? ((local334.hidden = false),
        (local335.textContent = "正在实时光追刷新…"))
      : ((local330.hidden = false),
        (local331.textContent = local384
          ? "正在 Cycles 导出 " +
            local387.label +
            "（" +
            local385 +
            "×" +
            local386 +
            " " +
            arg126.toUpperCase() +
            "）…"
          : "正在 Cycles 高清渲染（" +
            local391 +
            "×" +
            local392 +
            " · " +
            local393 +
            " SPP）…"),
        (local332.style.width = "6%"),
        (local333.textContent = "正在打包 3D 铝型材模型…"));
    try {
      (local324.cachedGlb || (local324.cachedGlb = await local322.exportGlb()),
        local383 ||
          ((local332.style.width = "14%"),
          (local333.textContent = "正在启动 Blender Cycles + Intel OIDN…")));
      let local394 = await window.desktop.renderStudioRun(local324.cachedGlb, {
        studioId: local324.studioId,
        aluminumFinish: local324.aluminumFinish,
        width: local384 ? local385 : local391,
        height: local384 ? local386 : local392,
        samples: local393,
        warmth: local324.warmth,
        lightIntensity: local324.lightIntensity,
        rotationDeg: local324.rotationDeg,
        exposure: local324.exposure,
        cabinetLight: local324.cabinetLight,
        dofEnabled: local324.dofEnabled,
        fovDeg: 36,
        format: arg126,
        camera: {
          position: [
            local350.position.x,
            local350.position.y,
            local350.position.z,
          ],
          target: [local351.target.x, local351.target.y, local351.target.z],
        },
      });
      if (local352) return null;
      ((local324.lastRender = {
        ...local394,
        studioId: local324.studioId,
        aspectId: local324.aspectId,
        resId: arg125,
      }),
        (local328.src = "data:" + local394.mime + ";base64," + local394.base64),
        (local338.disabled = false),
        fn23("photo"));
      let local395 = (local394.elapsedMs / 1000).toFixed(1);
      return (
        (local329.textContent = local383
          ? "实时光追已更新 · " +
            local394.width +
            "×" +
            local394.height +
            " · " +
            local395 +
            "s（松手自动刷新）"
          : "Cycles 高清渲染完成 · " +
            local394.width +
            "×" +
            local394.height +
            " · " +
            local395 +
            "s（Intel OIDN 零噪点）"),
        local324.lastRender
      );
    } catch (local396) {
      if (!local352) {
        let local397 = local396?.message || String(local396);
        local397.includes("取消") ||
          ((local329.textContent = "渲染失败：" + local397),
          local383 || arg112.ui.message("Cycles 渲染失败：" + local397, true));
      }
      return null;
    } finally {
      ((local324.rendering = false),
        (local324.renderKind = null),
        (local336.disabled = !local323.available),
        (local330.hidden = true),
        (local334.hidden = true));
    }
  }
  (local337.addEventListener("click", () => {
    (fn24(), fn23("3d"));
  }),
    local338.addEventListener("click", () => {
      local324.lastRender && fn23("photo");
    }),
    fn19('[data-input="autoLiveRender"]').addEventListener(
      "change",
      (arg128) => {
        ((local324.autoLiveRender = arg128.target.checked),
          local324.autoLiveRender && fn25(250));
      },
    ),
    local325.querySelectorAll("[data-samples]").forEach((arg129) => {
      arg129.addEventListener("click", () => {
        ((local324.samples = Number(arg129.dataset.samples) || 64),
          local325
            .querySelectorAll("[data-samples]")
            .forEach((arg130) =>
              arg130.classList.toggle(
                "active",
                Number(arg130.dataset.samples) === local324.samples,
              ),
            ));
      });
    }),
    local336.addEventListener("click", () =>
      fn28({
        kind: "full",
        format: "png",
      }),
    ),
    fn19('[data-el="busy-cancel"]').addEventListener("click", () =>
      window.desktop?.renderStudioCancel?.(),
    ),
    local339.addEventListener("click", (arg131) => {
      let local398 = arg131.target.closest("[data-studio]");
      if (!local398) return;
      local324.studioId = local398.dataset.studio;
      let local399 = value110.find((arg132) => arg132.id === local324.studioId);
      (local399 &&
        ((local324.warmth = local399.defaultWarmth),
        (local324.exposure = local399.defaultExposure),
        (fn19('[data-input="warmth"]').value = String(local324.warmth)),
        (fn19('[data-val="warmth"]').textContent = local324.warmth + "K"),
        (fn19('[data-input="exposure"]').value = String(local324.exposure)),
        (fn19('[data-val="exposure"]').textContent =
          local324.exposure.toFixed(2))),
        local339
          .querySelectorAll("[data-studio]")
          .forEach((arg133) =>
            arg133.classList.toggle(
              "active",
              arg133.dataset.studio === local324.studioId,
            ),
          ),
        fn20(),
        fn25(220));
    }),
    fn19('[data-input="warmth"]').addEventListener("input", (arg134) => {
      ((local324.warmth = Number(arg134.target.value)),
        (fn19('[data-val="warmth"]').textContent = local324.warmth + "K"),
        fn25(450));
    }),
    fn19('[data-input="lightIntensity"]').addEventListener(
      "input",
      (arg135) => {
        ((local324.lightIntensity = Number(arg135.target.value)),
          (fn19('[data-val="lightIntensity"]').textContent =
            local324.lightIntensity.toFixed(2) + "x"),
          fn25(450));
      },
    ),
    fn19('[data-input="rotationDeg"]').addEventListener("input", (arg136) => {
      ((local324.rotationDeg = Number(arg136.target.value)),
        (fn19('[data-val="rotationDeg"]').textContent =
          local324.rotationDeg + "°"),
        fn25(450));
    }),
    fn19('[data-input="exposure"]').addEventListener("input", (arg137) => {
      ((local324.exposure = Number(arg137.target.value)),
        (fn19('[data-val="exposure"]').textContent =
          local324.exposure.toFixed(2)),
        fn25(450));
    }),
    fn19('[data-input="cabinetLight"]').addEventListener("change", (arg138) => {
      ((local324.cabinetLight = arg138.target.checked), fn25(220));
    }),
    local340.addEventListener("change", (arg139) => {
      ((local324.aluminumFinish = arg139.target.value), fn25(220));
    }),
    local341.addEventListener("click", (arg140) => {
      let local400 = arg140.target.closest("[data-ratio]");
      local400 &&
        ((local324.aspectId = local400.dataset.ratio),
        local341
          .querySelectorAll("[data-ratio]")
          .forEach((arg141) =>
            arg141.classList.toggle(
              "active",
              arg141.dataset.ratio === local324.aspectId,
            ),
          ),
        fn27(),
        fn23("3d"),
        fn25(280));
    }),
    local325.querySelectorAll("[data-cam]").forEach((arg142) => {
      arg142.addEventListener("click", () => fn26(arg142.dataset.cam));
    }),
    fn19('[data-input="dofEnabled"]').addEventListener("change", (arg143) => {
      ((local324.dofEnabled = arg143.target.checked), fn25(220));
    }),
    local342.addEventListener("change", (arg144) => {
      local324.resolutionId = arg144.target.value;
    }),
    local325.querySelectorAll("[data-export]").forEach((arg145) => {
      arg145.addEventListener("click", async () => {
        let local401 = arg145.dataset.export === "jpg" ? "jpg" : "png",
          local402 = await fn28({
            kind: "export",
            resId: local324.resolutionId,
            format: local401,
          });
        if (!local402 || local352) return;
        let local403 = new Date()
            .toISOString()
            .replace(/[:T]/g, "-")
            .slice(0, 16),
          local404 =
            "峻晨木业效果图_" +
            local324.studioId +
            "_" +
            local324.aspectId.replace(":", "x") +
            "_" +
            local324.resolutionId +
            "_" +
            local403 +
            "." +
            local401,
          local405 = await window.desktop.renderStudioSaveImage(
            local404,
            local402.base64,
            local401,
          );
        local405 && arg112.ui.message("高清效果图已保存：" + local405);
      });
    }),
    fn27(),
    fn26("hero"));
  let local357 = new ResizeObserver(() => fn27());
  local357.observe(local326);
  let fn29 = (arg146) => {
    arg146.key === "Escape" &&
      (arg146.preventDefault(), arg146.stopPropagation(), fn31());
  };
  window.addEventListener("keydown", fn29, true);
  function fn30() {
    local352 ||
      ((local353 = requestAnimationFrame(fn30)),
      local324.viewTab === "3d" &&
        (local351.update(), local343.render(local344, local350)));
  }
  fn30();
  function fn31() {
    local352 ||
      ((local352 = true),
      clearTimeout(local354),
      window.desktop?.renderStudioCancel?.(),
      local356(),
      cancelAnimationFrame(local353),
      local357.disconnect(),
      window.removeEventListener("keydown", fn29, true),
      local351.dispose(),
      local346.geometry.dispose(),
      local345.dispose(),
      local322.dispose(),
      local343.dispose(),
      local325.remove());
  }
  fn19('[data-el="close-btn"]').addEventListener("click", fn31);
}
function activate_2(arg147) {
  arg147.registerCommand({
    id: "render.studio",
    label: "效果图渲染",
    execute: () => fn11(arg147),
  });
}
export { activate_2 as activate };
