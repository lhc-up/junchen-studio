// 模块：mesh-slicing
// 职责：网格按平面剖切与轮廓线提取
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { g as hardwareGeometry_g } from "../features/hardware-geometry.js";
import {
  classifyExtrudedTriangles as polygonExtrusion_classifyExtrudedTriangles,
  splitGeometryBySurfaceGroups as polygonExtrusion_splitGeometryBySurfaceGroups,
} from "./polygon-extrusion.js";
import { buildContourSolidGeometry as contourGeometry_buildContourSolidGeometry } from "./contour-geometry.js";
import { Z as geometryCore_Z, ia as geometryCore_ia } from "./geometry-core.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "./model-transforms.js";
import * as THREE from "three";
import { LineSegmentsGeometry as three_LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
function splitProfileEndFaceVertices(part, baseLength_2) {
  let { positions: local1, indices: local2, uvs: local3 } = part,
    local4 = new Map(),
    local5 = local1.slice(),
    local6 = local2.slice(),
    local7 = local3?.slice();
  for (let local8 = 0; local8 < local2.length; local8 += 3) {
    let local9 = local1[local2[local8] * 3 + 2];
    if (!(
      (local9 !== 0 && local9 !== baseLength_2) ||
      local1[local2[local8 + 1] * 3 + 2] !== local9 ||
      local1[local2[local8 + 2] * 3 + 2] !== local9
    ))
      for (let local10 = local8; local10 < local8 + 3; local10++) {
        let local11 = local2[local10];
        (local4.has(local11) ||
          (local4.set(local11, local5.length / 3),
          local5.push(local1[local11 * 3], local1[local11 * 3 + 1], local9),
          local7 && local7.push(local3[local11 * 2], local3[local11 * 2 + 1])),
          (local6[local10] = local4.get(local11)));
      }
  }
  return {
    ...part,
    positions: local5,
    indices: local6,
    uvs: local7,
  };
}
import * as THREE_2 from "three";
import { LineSegments2 as three_LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry as three_LineSegmentsGeometry_2 } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineMaterial as three_LineMaterial } from "three/addons/lines/LineMaterial.js";
var vertexKey = (positionAttribute, index_2) =>
  Math.round(positionAttribute.getX(index_2) * 1000000) +
  "," +
  Math.round(positionAttribute.getY(index_2) * 1000000) +
  "," +
  Math.round(positionAttribute.getZ(index_2) * 1000000);
function fn2(arg5) {
  let local12 = arg5.attributes.position,
    local13 =
      arg5.index?.array ||
      Array.from(
        {
          length: local12.count,
        },
        (arg6, arg7) => arg7,
      ),
    local14 = new Map(),
    local15 = new Map(),
    local16 = [];
  for (let local20 = 0; local20 < local13.length; local20 += 3) {
    let local21 = [];
    for (let local27 = 0; local27 < 3; local27++) {
      let local28 = local13[local20 + local27],
        local29 = vertexKey(local12, local28);
      (local14.has(local29) || local14.set(local29, local28),
        local21.push(local14.get(local29)));
    }
    let local22 = new THREE_2.Vector3().fromBufferAttribute(
        local12,
        local13[local20],
      ),
      local23 = new THREE_2.Vector3().fromBufferAttribute(
        local12,
        local13[local20 + 1],
      ),
      local24 = new THREE_2.Vector3().fromBufferAttribute(
        local12,
        local13[local20 + 2],
      ),
      local25 = local23
        .clone()
        .sub(local22)
        .cross(local24.clone().sub(local22));
    if (local25.lengthSq() < 1e-20) continue;
    local25.normalize();
    let local26 =
      local16.push({
        normal: local25,
        center: local22
          .clone()
          .add(local23)
          .add(local24)
          .multiplyScalar(1 / 3),
      }) - 1;
    for (let [local30, local31] of [
      [local21[0], local21[1]],
      [local21[1], local21[2]],
      [local21[2], local21[0]],
    ]) {
      let local32 =
          local30 < local31 ? local30 + ":" + local31 : local31 + ":" + local30,
        local33 = local15.get(local32) || {
          a: local30,
          b: local31,
          faces: [],
        };
      (local33.faces.push(local26), local15.set(local32, local33));
    }
  }
  let local17 = [...local15.values()].filter((arg8) => {
      if (arg8.faces.length !== 2) return false;
      let [local34, local35] = arg8.faces.map((arg9) => local16[arg9]);
      return (
        local34.normal.dot(local35.normal) < 1 - 1e-12 ||
        Math.abs(
          local34.normal.dot(local35.center.clone().sub(local34.center)),
        ) > 1e-8
      );
    }),
    local18 = new Map(),
    local19 = [];
  for (let local36 of local17)
    local36.faces = local36.faces.map(
      (arg10) => (
        local18.has(arg10) ||
          (local18.set(arg10, local19.length), local19.push(local16[arg10])),
        local18.get(arg10)
      ),
    );
  return {
    faces: local19,
    edges: local17,
    position: local12,
  };
}
function fn3(
  arg11,
  { color: arg12 = 2105376, width: arg13 = 1.05, opacity: arg14 = 1 } = {},
) {
  let local37 = new three_LineMaterial({
      color: arg12,
      linewidth: arg13,
      transparent: arg14 < 1,
      opacity: arg14,
      depthTest: true,
      depthWrite: false,
      alphaToCoverage: true,
    }),
    local38 = new three_LineSegments2(arg11, local37);
  return (
    (local38.userData.displayEdge = true),
    (local38.userData.edgeWidth = arg13),
    (local38.raycast = () => {}),
    local38
  );
}
var Class1 = class extends three_LineSegments2 {
  constructor(arg15, arg16 = null) {
    (super(
      new three_LineSegmentsGeometry_2().setPositions(new Float32Array(6)),
      new three_LineMaterial({
        color: 2105376,
        linewidth: 1.55,
        depthTest: true,
        depthWrite: false,
        alphaToCoverage: true,
      }),
    ),
      (this.topology = typeof arg15 == "function" ? null : arg15),
      (this.topologyFactory = this.topology ? null : arg15),
      (this.userData.displayEdge = true),
      (this.userData.edgeWidth = 1.55),
      (this.userData.silhouette = true),
      (this.visible = false),
      (this.frustumCulled = false),
      (this.raycast = () => {}),
      (this.last = []),
      (this.capacity = 1),
      (this.positions = this.geometry.getAttribute("instanceStart").data.array),
      this.geometry
        .getAttribute("instanceStart")
        .data.setUsage(THREE_2.DynamicDrawUsage),
      (this.geometry.boundingBox =
        arg16?.clone() ||
        new THREE_2.Box3().setFromBufferAttribute(arg15.position)),
      (this.geometry.boundingSphere =
        this.geometry.boundingBox.getBoundingSphere(new THREE_2.Sphere())),
      (this.facing = this.topology
        ? new Uint8Array(this.topology.faces.length)
        : null),
      (this.segmentCount = 0));
  }
  ["updateFor"](arg17, arg18) {
    this.topology ||
      ((this.topology = this.topologyFactory()),
      (this.topologyFactory = null),
      (this.facing = new Uint8Array(this.topology.faces.length)));
    let local39 = new THREE_2.Matrix4().copy(arg18.matrixWorld).invert(),
      local40 = !!arg17.isOrthographicCamera,
      local41 = local40 ? null : arg17.position.clone().applyMatrix4(local39),
      local42 = local40
        ? arg17
            .getWorldDirection(new THREE_2.Vector3())
            .transformDirection(local39)
        : null,
      local43 = local40
        ? [1, local42.x, local42.y, local42.z]
        : [0, local41.x, local41.y, local41.z];
    if (
      local43.every(
        (arg19, arg20) => Math.abs(arg19 - (this.last[arg20] ?? 1 / 0)) < 1e-10,
      )
    ) {
      this.visible = this.segmentCount > 0;
      return;
    }
    this.last = local43;
    let local44 = this.topology.faces,
      local45 = this.facing;
    for (let local49 = 0; local49 < local44.length; local49++) {
      let local50 = local44[local49],
        local51 = local50.normal,
        local52 = local50.center;
      local45[local49] = local40
        ? local51.x * local42.x +
            local51.y * local42.y +
            local51.z * local42.z <
          0
        : local51.x * (local41.x - local52.x) +
            local51.y * (local41.y - local52.y) +
            local51.z * (local41.z - local52.z) >
          0;
    }
    let local46 = 0;
    for (let local53 of this.topology.edges)
      local45[local53.faces[0]] !== local45[local53.faces[1]] && local46++;
    if (local46 > this.capacity) {
      ((this.capacity = Math.max(local46, this.capacity * 2)),
        (this.positions = new Float32Array(this.capacity * 6)));
      let local54 = new THREE_2.InstancedInterleavedBuffer(
        this.positions,
        6,
        1,
      );
      (local54.setUsage(THREE_2.DynamicDrawUsage),
        this.geometry.dispose(),
        this.geometry.setAttribute(
          "instanceStart",
          new THREE_2.InterleavedBufferAttribute(local54, 3, 0),
        ),
        this.geometry.setAttribute(
          "instanceEnd",
          new THREE_2.InterleavedBufferAttribute(local54, 3, 3),
        ));
    }
    let local47 = this.topology.position,
      local48 = 0;
    for (let local55 of this.topology.edges)
      if (local45[local55.faces[0]] !== local45[local55.faces[1]]) {
        for (let local56 of [local55.a, local55.b])
          ((this.positions[local48++] = local47.getX(local56)),
            (this.positions[local48++] = local47.getY(local56)),
            (this.positions[local48++] = local47.getZ(local56)));
      }
    if (
      ((this.segmentCount = local46),
      (this.geometry.instanceCount = local46),
      (this.visible = local46 > 0),
      local46)
    ) {
      let local57 = this.geometry.getAttribute("instanceStart").data;
      (local57.clearUpdateRanges(),
        local57.addUpdateRange(0, local46 * 6),
        (local57.needsUpdate = true));
    }
  }
};
function fn4(arg21, arg22 = 35) {
  let local58 = arg21.index ? arg21.toNonIndexed() : arg21.clone(),
    local59 = local58.getAttribute("position"),
    local60 = local59.count,
    local61 = Math.floor(local60 / 3),
    local62 = new Array(local61),
    local63 = new Map(),
    local64 = new THREE.Vector3(),
    local65 = new THREE.Vector3(),
    local66 = new THREE.Vector3(),
    local67 = new THREE.Vector3(),
    local68 = new THREE.Vector3(),
    fn9 = (arg23) =>
      Math.round(local59.getX(arg23) * 10000) +
      "," +
      Math.round(local59.getY(arg23) * 10000) +
      "," +
      Math.round(local59.getZ(arg23) * 10000);
  for (let local72 = 0; local72 < local61; local72++) {
    let local73 = local72 * 3,
      local74 = local73 + 1,
      local75 = local73 + 2;
    (local64.fromBufferAttribute(local59, local73),
      local65.fromBufferAttribute(local59, local74),
      local66.fromBufferAttribute(local59, local75),
      local67.subVectors(local65, local64),
      local68.subVectors(local66, local64));
    let local76 = new THREE.Vector3().crossVectors(local67, local68);
    (local76.lengthSq() > 1e-16 ? local76.normalize() : local76.set(0, 0, 1),
      (local62[local72] = local76));
    for (let local77 of [local73, local74, local75]) {
      let local78 = fn9(local77),
        local79 = local63.get(local78);
      (local79 || ((local79 = []), local63.set(local78, local79)),
        local79.push(local72));
    }
  }
  let local69 = Math.cos(THREE.MathUtils.degToRad(arg22)),
    local70 = new Float32Array(local60 * 3),
    local71 = new THREE.Vector3();
  for (let local80 = 0; local80 < local61; local80++) {
    let local81 = local62[local80];
    for (let local82 = 0; local82 < 3; local82++) {
      let local83 = local80 * 3 + local82,
        local84 = local63.get(fn9(local83));
      local71.set(0, 0, 0);
      for (let local85 of local84)
        local62[local85].dot(local81) >= local69 &&
          local71.add(local62[local85]);
      (local71.lengthSq() > 1e-16 ? local71.normalize() : local71.copy(local81),
        (local70[local83 * 3] = local71.x),
        (local70[local83 * 3 + 1] = local71.y),
        (local70[local83 * 3 + 2] = local71.z));
    }
  }
  return (
    local58.setAttribute("normal", new THREE.BufferAttribute(local70, 3)),
    local58.computeBoundingBox(),
    local58.computeBoundingSphere(),
    arg21.dispose(),
    local58
  );
}
var value1 = null;
function fn5() {
  if (value1) return value1;
  if (typeof document > "u") return null;
  let local86 = document.createElement("canvas");
  ((local86.width = 128), (local86.height = 128));
  let local87 = local86.getContext("2d"),
    local88 = local87.createLinearGradient(0, 0, 0, 128);
  (local88.addColorStop(0, "rgba(255,255,255,0.92)"),
    local88.addColorStop(0.22, "rgba(255,255,255,0.48)"),
    local88.addColorStop(0.58, "rgba(255,255,255,0.16)"),
    local88.addColorStop(1, "rgba(255,255,255,0.0)"),
    (local87.fillStyle = local88),
    local87.fillRect(0, 0, 128, 128),
    (local87.globalCompositeOperation = "destination-in"));
  let local89 = local87.createLinearGradient(0, 0, 128, 0);
  (local89.addColorStop(0, "rgba(255,255,255,0.0)"),
    local89.addColorStop(0.12, "rgba(255,255,255,1.0)"),
    local89.addColorStop(0.88, "rgba(255,255,255,1.0)"),
    local89.addColorStop(1, "rgba(255,255,255,0.0)"),
    (local87.fillStyle = local89),
    local87.fillRect(0, 0, 128, 128));
  let local90 = new THREE.CanvasTexture(local86);
  return (
    (local90.colorSpace = THREE.SRGBColorSpace),
    (local90.needsUpdate = true),
    (value1 = local90),
    local90
  );
}
function fn6(arg24) {
  let local91 = new THREE.EdgesGeometry(arg24, 35),
    local92 = new three_LineSegmentsGeometry().fromEdgesGeometry(local91);
  return (
    local91.dispose(),
    local92.computeBoundingBox(),
    local92.computeBoundingSphere(),
    local92
  );
}
function fn7(arg25, arg26 = 1, arg27 = [1, 1, 1], arg28 = null) {
  let local93 = arg25.index ? arg25.toNonIndexed() : arg25.clone(),
    local94 = local93.getAttribute("position"),
    local95 = new Float32Array(local94.count * 2),
    local96 = new THREE.Vector3(),
    local97 = new THREE.Vector3(),
    local98 = new THREE.Vector3(),
    local99 = arg28 ? new THREE.Matrix4().fromArray(arg28) : null,
    local100 = new THREE.Vector3(...arg27.map(Math.abs));
  for (let local101 = 0; local101 < local94.count; local101 += 3) {
    (local96.fromBufferAttribute(local94, local101),
      local97.fromBufferAttribute(local94, local101 + 1),
      local98.fromBufferAttribute(local94, local101 + 2));
    for (let local104 of [local96, local97, local98])
      ((local104.z *= arg26),
        local99 && local104.applyMatrix4(local99),
        local104.multiply(local100));
    let local102 = local97
        .clone()
        .sub(local96)
        .cross(local98.clone().sub(local96)),
      local103 = [
        Math.abs(local102.x),
        Math.abs(local102.y),
        Math.abs(local102.z),
      ].indexOf(
        Math.max(
          Math.abs(local102.x),
          Math.abs(local102.y),
          Math.abs(local102.z),
        ),
      );
    for (let local105 = 0; local105 < 3; local105++) {
      let local106 = [local96, local97, local98][local105];
      ((local95[(local101 + local105) * 2] =
        local103 === 0 ? local106.y : local106.x),
        (local95[(local101 + local105) * 2 + 1] =
          local103 === 2 ? local106.y : local106.z));
    }
  }
  return (
    local93.setAttribute("uv", new THREE.BufferAttribute(local95, 2)),
    local93
  );
}
function fn8(arg29, arg30) {
  let local107 = arg29.index ? arg29.toNonIndexed() : arg29.clone(),
    local108 = local107.getAttribute("position"),
    local109 = local107.getAttribute("uv"),
    local110 = new THREE.Vector3(...arg30.map(Math.abs));
  if (!local109) return local107;
  for (let local111 = 0; local111 < local108.count; local111 += 3) {
    let local112 = new THREE.Vector3().fromBufferAttribute(local108, local111),
      local113 = new THREE.Vector3()
        .fromBufferAttribute(local108, local111 + 1)
        .sub(local112),
      local114 = new THREE.Vector3()
        .fromBufferAttribute(local108, local111 + 2)
        .sub(local112),
      local115 = local109.getX(local111 + 1) - local109.getX(local111),
      local116 = local109.getX(local111 + 2) - local109.getX(local111),
      local117 = local109.getY(local111 + 1) - local109.getY(local111),
      local118 = local109.getY(local111 + 2) - local109.getY(local111),
      local119 = local115 * local118 - local116 * local117;
    if (Math.abs(local119) < 1e-12) continue;
    let local120 = local113
        .clone()
        .multiplyScalar(local118)
        .addScaledVector(local114, -local117)
        .multiplyScalar(1 / local119),
      local121 = local114
        .clone()
        .multiplyScalar(local115)
        .addScaledVector(local113, -local116)
        .multiplyScalar(1 / local119),
      local122 =
        local120.clone().multiply(local110).length() / local120.length(),
      local123 =
        local121.clone().multiply(local110).length() / local121.length();
    for (let local124 = 0; local124 < 3; local124++)
      local109.setXY(
        local111 + local124,
        local109.getX(local111 + local124) * local122,
        local109.getY(local111 + local124) * local123,
      );
  }
  return ((local109.needsUpdate = true), local107);
}
var MeshFactory = class {
  constructor(app_2 = null) {
    ((this.app = app_2), (this.cache = new Map()));
  }
  ["component"](arg32) {
    let local125 = arg32.id + ":" + arg32.meshHash;
    if (this.cache.has(local125)) return this.cache.get(local125);
    let local126 = geometryCore_ia(arg32.meshData),
      local127 = [];
    for (let local128 of local126.parts) {
      let local129 =
          arg32.kind === "profile" &&
          local128.normals?.length !== local128.positions.length
            ? splitProfileEndFaceVertices(local128, local126.baseLength)
            : local128,
        local130 = new THREE.BufferGeometry(),
        local131 = new Float32Array(local129.positions);
      if (arg32.kind === "profile") {
        if (!Number.isFinite(local126.baseLength) || local126.baseLength <= 0)
          throw Error("型材基准长度无效");
        for (let local134 = 2; local134 < local131.length; local134 += 3)
          local131[local134] /= local126.baseLength;
      }
      (local130.setAttribute(
        "position",
        new THREE.BufferAttribute(local131, 3),
      ),
        local130.setIndex(local129.indices));
      let local132 = local130;
      if (local129.normals?.length === local129.positions.length) {
        let local135 = new Float32Array(local129.normals);
        if (arg32.kind === "profile") {
          for (let local136 = 2; local136 < local135.length; local136 += 3)
            local135[local136] *= local126.baseLength;
        }
        (local130.setAttribute(
          "normal",
          new THREE.BufferAttribute(local135, 3),
        ),
          local130.normalizeNormals());
      } else
        local129.role === "cube-body" ||
        local129.role === "cube-cap" ||
        local129.role?.startsWith("angle-bracket") ||
        local129.role === "corner-bracket" ||
        arg32.pegboard
          ? (local132 = fn4(local130, 35))
          : local130.computeVertexNormals();
      (local132.computeBoundingBox(),
        local132.computeBoundingSphere(),
        local129.uvs &&
          local132 === local130 &&
          local132.setAttribute(
            "uv",
            new THREE.Float32BufferAttribute(local129.uvs, 2),
          ));
      let local133 = fn6(local132);
      local127.push({
        geometry: local132,
        edges: local133,
        drawerStage: local129.drawerStage,
      });
    }
    return (this.cache.set(local125, local127), local127);
  }
  ["create"](arg33, arg34, { applyMachining: arg35 = true } = {}) {
    let local137 = new THREE.Group();
    if (((local137.userData.entityId = arg33.id), arg33.type === "component")) {
      let local138 = arg34.definitions[arg33.componentId],
        local139 = arg35
          ? this.app?.machining?.definitionFor(arg33, arg34)
          : null,
        local140 = this.component(local139 || local138);
      (local138.drawerSpec || local138.railAccessorySpec) &&
        (local137.userData.drawerTravel = local138.drawerTravel);
      for (let [local141, local142] of local140.entries()) {
        let local143 = local138.meshData?.parts?.[local141]?.role || null,
          local144 = local138.lightChannelSpec,
          local145;
        if (local144 && local143 === "light-diffuser") {
          let local150 = local144.enabled !== false,
            local151 =
              Math.max(0, Math.min(100, Number(local144.brightness ?? 85))) /
              100,
            local152 = local144.colorHex || "#fff0d6";
          local145 = new THREE.MeshStandardMaterial({
            color: local150 ? local152 : "#f2f4f7",
            emissive: local150 ? new THREE.Color(local152) : new THREE.Color(0),
            emissiveIntensity: local150 ? 1.2 + local151 * 2.4 : 0,
            roughness: 0.18,
            metalness: 0,
            side: THREE.DoubleSide,
          });
        } else {
          if (local144 && local143 === "light-housing") {
            let local153 = local144.housingColor === "silver";
            local145 = new THREE.MeshStandardMaterial({
              color: local153 ? "#d5dbe0" : "#23262b",
              metalness: 0.65,
              roughness: 0.35,
              side: THREE.DoubleSide,
            });
          } else
            local145 = this.app?.materials?.threeMaterial
              ? this.app.materials.threeMaterial(arg33, arg34, local141)
              : new THREE.MeshStandardMaterial({
                  color: arg33.color || "#e6e6e2",
                  metalness: 0.12,
                  roughness: 0.75,
                  side: THREE.DoubleSide,
                  polygonOffset: true,
                  polygonOffsetFactor: 1,
                  polygonOffsetUnits: 1,
                });
        }
        let local146 = local142.geometry,
          local147 = local142.edges;
        if (
          local138?.kind === "profile" &&
          arg33.endSlices &&
          Number.isFinite(arg33.length) &&
          arg33.length > 1
        ) {
          let local154 = hardwareGeometry_g(
            local142.geometry,
            local138.bounds || local138.meshData?.bounds,
            arg33.length,
            arg33.endSlices,
          );
          local154 &&
            ((local146 = local154),
            (local147 = fn6(local154)),
            (local137.userData.ownedGeometry = true));
        } else {
          if (
            arg33.doorPanelMachining?.partIndex === local141 &&
            arg33.doorPanelMachining?.meshPart?.positions?.length
          ) {
            let local155 = arg33.doorPanelMachining.meshPart,
              local156 = new THREE.BufferGeometry();
            (local156.setAttribute(
              "position",
              new THREE.BufferAttribute(
                new Float32Array(local155.positions),
                3,
              ),
            ),
              local156.setIndex(local155.indices));
            let local157 = local156.toNonIndexed();
            (local156.dispose(), local157.computeVertexNormals());
            let local158 = local157.getAttribute("position"),
              local159 = local157.getAttribute("normal"),
              local160 = new Float32Array(local158.count * 2);
            for (let local161 = 0; local161 < local158.count; local161++) {
              let local162 = Math.abs(local159.getX(local161)),
                local163 = Math.abs(local159.getY(local161)),
                local164 = Math.abs(local159.getZ(local161)),
                local165 = local158.getX(local161),
                local166 = local158.getY(local161),
                local167 = local158.getZ(local161);
              local163 >= local162 && local163 >= local164
                ? ((local160[local161 * 2] = local165),
                  (local160[local161 * 2 + 1] = local167))
                : local162 >= local164
                  ? ((local160[local161 * 2] = local166),
                    (local160[local161 * 2 + 1] = local167))
                  : ((local160[local161 * 2] = local165),
                    (local160[local161 * 2 + 1] = local166));
            }
            (local157.setAttribute(
              "uv",
              new THREE.BufferAttribute(local160, 2),
            ),
              local157.computeBoundingBox(),
              local157.computeBoundingSphere(),
              (local146 = local157),
              (local147 = fn6(local157)),
              (local137.userData.ownedGeometry = true));
          } else {
            if (
              local138?.doorSpec?.kind === "wood" &&
              local141 === 0 &&
              arg33.woodDoorHinges?.stations?.length
            ) {
              let local168 = geometryCore_Z(local138, arg33);
              local168 &&
                ((local146 = local168),
                (local147 = fn6(local168)),
                (local137.userData.ownedGeometry = true));
            }
          }
        }
        let local148 = new THREE.Mesh(local146, local145);
        ((local148.userData.entityId = arg33.id),
          (local148.userData.partIndex = local141));
        let local149 =
          local138.drawerSpec ||
          local138.railAccessorySpec ||
          local138.aluminumHingeSpec ||
          local138.aircraftLatchSpec ||
          local138.woodCupHingeSpec
            ? new THREE.Group()
            : local137;
        if (local149 !== local137) {
          if (
            ((local149.userData.drawerStage = local142.drawerStage),
            (local149.userData.partRole =
              local138.meshData?.parts?.[local141]?.role || null),
            local149.userData.partRole === "wood-hinge-link" &&
              local138.woodCupHingeSpec?.pivotBase &&
              local138.woodCupHingeSpec?.pivotCup)
          ) {
            let [local169, local170] = local138.woodCupHingeSpec.pivotBase,
              [local171, local172] = local138.woodCupHingeSpec.pivotCup;
            (local149.position.set(local169, local170, 0),
              local149.rotation.set(
                0,
                0,
                Math.atan2(local172 - local170, local171 - local169),
              ),
              local149.scale.set(
                Math.max(
                  1,
                  Math.hypot(local171 - local169, local172 - local170),
                ),
                1,
                1,
              ));
          }
          local137.add(local149);
        }
        local149.add(
          local148,
          fn3(local147),
          new Class1(
            () =>
              local146 === local142.geometry
                ? (local142.topology ??= fn2(local142.geometry))
                : fn2(local146),
            local146.boundingBox,
          ),
        );
      }
      if (
        local138.lightChannelSpec &&
        local138.lightChannelSpec.enabled !== false
      ) {
        let local173 = local138.lightChannelSpec,
          local174 =
            Math.max(0, Math.min(100, Number(local173.brightness ?? 85))) / 100,
          local175 = local173.colorHex || "#fff0d6",
          local176 = Math.max(20, Number(local173.lengthMm) || 300),
          local177 = Math.max(2, Math.min(4, Math.ceil(local176 / 360))),
          local178 = (9.5 * local174) / local177;
        for (let local185 = 0; local185 < local177; local185++) {
          let local186 =
              -local176 * 0.36 +
              (local177 > 1
                ? (local176 * 0.72 * local185) / (local177 - 1)
                : 0),
            local187 = new THREE.PointLight(local175, local178, 760, 0.5);
          (local187.position.set(local186, 0, -26),
            (local187.userData.auxiliary = true),
            local137.add(local187));
        }
        let local179 = new THREE.PlaneGeometry(
            local176 - 2,
            Math.max(18, (Number(local173.grooveWidthMm) || 10) * 2.6),
          ),
          local180 = new THREE.MeshBasicMaterial({
            color: local175,
            transparent: true,
            opacity: 0.22 + local174 * 0.26,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
          }),
          local181 = new THREE.Mesh(local179, local180);
        (local181.position.set(0, 0, -1.8),
          (local181.raycast = () => {}),
          (local181.userData.auxiliary = true),
          (local181.userData.ownedHalo = true),
          local137.add(local181));
        let local182 = 220,
          local183 = local176 + 36,
          local184 = fn5();
        for (let local188 of [-22, 0, 22]) {
          let local189 = new THREE.PlaneGeometry(local183, local182);
          (local189.rotateX(Math.PI / 2),
            local189.translate(0, 0, -local182 / 2),
            local189.rotateX(THREE.MathUtils.degToRad(local188)));
          let local190 = new THREE.MeshBasicMaterial({
              color: local175,
              map: local184,
              transparent: true,
              opacity: (local188 === 0 ? 0.34 : 0.2) * local174,
              depthWrite: false,
              side: THREE.DoubleSide,
              blending: THREE.AdditiveBlending,
            }),
            local191 = new THREE.Mesh(local189, local190);
          (local191.position.set(0, 0, -1.5),
            (local191.raycast = () => {}),
            (local191.renderOrder = 4),
            (local191.userData.auxiliary = true),
            (local191.userData.ownedHalo = true),
            local137.add(local191));
        }
      }
      local137.traverse((arg36) => {
        arg36.isMesh &&
          !arg36.isLineSegments2 &&
          arg36.material.map &&
          (arg36.geometry.getAttribute("uv")
            ? arg33.scale?.some(
                (arg37) => Math.abs(Math.abs(arg37) - 1) > 1e-9,
              ) &&
              ((arg36.geometry = fn8(arg36.geometry, arg33.scale)),
              (arg36.userData.textureGeometry = true))
            : ((arg36.geometry = fn7(
                arg36.geometry,
                local138.kind === "profile" ? arg33.length : 1,
                arg33.scale,
              )),
              (arg36.userData.textureGeometry = true)));
      });
    } else {
      if (arg33.type === "panel" || arg33.type === "face") {
        let local192 =
            arg33.type === "panel"
              ? {
                  type: "face",
                  polygon: [
                    [0, 0],
                    [arg33.size[0], 0],
                    [arg33.size[0], arg33.size[1]],
                    [0, arg33.size[1]],
                  ],
                  depth: arg33.size[2],
                  pegboard: arg33.pegboard,
                }
              : arg33,
          local193 =
            arg33.type === "panel" && !arg33.pegboard
              ? new THREE.BoxGeometry(...arg33.size).translate(
                  arg33.size[0] / 2,
                  arg33.size[1] / 2,
                  arg33.size[2] / 2,
                )
              : contourGeometry_buildContourSolidGeometry(local192),
          local194 = polygonExtrusion_classifyExtrudedTriangles(
            local192,
            local193,
          ),
          local195 = Object.keys(arg33.surfaceMaterials || {}).length
            ? polygonExtrusion_splitGeometryBySurfaceGroups(local193, local194)
            : [
                {
                  geometry: local193,
                  id: null,
                },
              ];
        for (let [local197, local198] of local195.entries()) {
          let local199 = this.app?.materials?.threeMaterial
              ? this.app.materials.threeMaterial(
                  arg33,
                  arg34,
                  local197,
                  local198.id,
                )
              : new THREE.MeshStandardMaterial({
                  color: arg33.color || "#ded8c3",
                  side: THREE.DoubleSide,
                }),
            local200 = new THREE.Mesh(local198.geometry, local199);
          (Object.assign(local200.userData, {
            entityId: arg33.id,
            surfaceId: local198.id,
            surfaceIds: local198.id ? null : local194,
          }),
            local137.add(local200),
            local199.map &&
              ((local200.geometry = fn7(
                local198.geometry,
                1,
                arg33.scale,
                arg33.textureMatrix,
              )),
              (local200.userData.textureGeometry = true),
              local198.geometry !== local193 && local198.geometry.dispose()));
        }
        let local196 = fn6(local193);
        (local137.add(
          fn3(local196),
          new Class1(() => fn2(local193), local196.boundingBox),
        ),
          (local137.userData.ownedGeometry = true),
          (local195[0].geometry !== local193 ||
            local137.children[0].geometry !== local193) &&
            local193.dispose());
      } else {
        if (arg33.type === "line" || arg33.type === "curve") {
          let local201 =
            arg33.type === "curve"
              ? arg33.points.map((arg38) => new THREE.Vector3(...arg38))
              : [new THREE.Vector3(), new THREE.Vector3(...arg33.end)];
          arg33.closed && local201.push(local201[0].clone());
          let local202 = new THREE.BufferGeometry().setFromPoints(local201),
            local203 = new THREE.Line(
              local202,
              new THREE.LineBasicMaterial({
                color: arg33.color || "#182f40",
              }),
            );
          ((local203.userData.entityId = arg33.id),
            local137.add(local203),
            (local137.userData.ownedGeometry = true));
        } else {
          if (arg33.type === "guide") {
            let local204 = new THREE.BufferGeometry().setFromPoints(
                arg33.direction
                  ? [new THREE.Vector3(-1, 0, 0), new THREE.Vector3(1, 0, 0)]
                  : [
                      new THREE.Vector3(-1, 0, 0),
                      new THREE.Vector3(1, 0, 0),
                      new THREE.Vector3(0, -1, 0),
                      new THREE.Vector3(0, 1, 0),
                      new THREE.Vector3(0, 0, -1),
                      new THREE.Vector3(0, 0, 1),
                    ],
              ),
              local205 = arg33.direction
                ? new THREE.Line(
                    local204,
                    new THREE.LineDashedMaterial({
                      color: 3376549,
                      dashSize: 6,
                      gapSize: 4,
                    }),
                  )
                : new THREE.LineSegments(
                    local204,
                    new THREE.LineBasicMaterial({
                      color: 3376549,
                    }),
                  );
            ((local205.userData.entityId = arg33.id),
              (local205.userData.guideLine = true),
              local205.computeLineDistances(),
              local137.add(local205),
              (local137.userData.ownedGeometry = true),
              (local137.userData.auxiliary = true));
          }
        }
      }
    }
    return (
      modelTransforms_buildEntityTransformMatrix(arg33, arg34).decompose(
        local137.position,
        local137.quaternion,
        local137.scale,
      ),
      (local137.visible = !arg33.hidden),
      local137
    );
  }
  ["disposeObject"](arg39) {
    arg39.traverse((arg40) => {
      (arg40.material &&
        (arg40.material.map?.dispose(), arg40.material.dispose()),
        (arg39.userData.ownedGeometry ||
          arg40.userData.textureGeometry ||
          arg40.userData.silhouette) &&
          arg40.geometry &&
          arg40.geometry.dispose());
    });
  }
};
export { splitProfileEndFaceVertices, MeshFactory };
