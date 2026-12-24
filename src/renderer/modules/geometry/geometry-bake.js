// 模块：geometry-bake
// 职责：几何烘焙：型材加工结果烘焙为实体网格
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  a as profilePlacement_a,
  c as profilePlacement_c,
  e as profilePlacement_e,
  f as profilePlacement_f,
  g as profilePlacement_g,
  h as profilePlacement_h,
} from "./profile-placement.js";
import { e as dimensionGeometry_e } from "../machining/dimension-geometry.js";
import { computeProfileEndClearance as profileClearance_computeProfileEndClearance } from "./profile-clearance.js";
import { findCoplanarJoint as profileSection_findCoplanarJoint } from "./profile-section.js";
import {
  P as geometryCore_P,
  Ua as geometryCore_Ua,
  Wb as geometryCore_Wb,
  b as geometryCore_b,
  gb as geometryCore_gb,
  hb as geometryCore_hb,
  i as geometryCore_i,
  ib as geometryCore_ib,
  j as geometryCore_j,
  k as geometryCore_k,
  l as geometryCore_l,
  m as geometryCore_m,
  n as geometryCore_n,
  o as geometryCore_o,
  v as geometryCore_v,
} from "./geometry-core.js";
import {
  parseLengthMm as numberValidation_parseLengthMm,
  normalizeLengthMm as numberValidation_normalizeLengthMm,
  parseOffsetMm as numberValidation_parseOffsetMm,
} from "../core/number-validation.js";
import {
  buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix,
  rotateEntityAroundPoint as modelTransforms_rotateEntityAroundPoint,
  signedAngleAroundAxis as modelTransforms_signedAngleAroundAxis,
} from "./model-transforms.js";
import { normalizeMaterialDefinition as materialAssets_normalizeMaterialDefinition } from "../materials/material-assets.js";
import { defineEnumerableGetters as internalExportHelper_defineEnumerableGetters } from "../core/internal-export-helper.js";
import * as THREE from "three";
function fn1(arg1, arg2, arg3) {
  let local1 = arg1.getAttribute("uv");
  if (!local1) return null;
  let local2 = Array.from(local1.array);
  if (!arg3) return local2;
  let local3 = arg1.getAttribute("position"),
    local4 =
      arg1.index?.array ||
      Array.from(
        {
          length: local3.count,
        },
        (arg4, arg5) => arg5,
      ),
    local5 = new THREE.Matrix3().setFromMatrix4(arg3);
  for (let local6 = 0; local6 < local4.length; local6 += 3) {
    let [local7, local8, local9] = Array.from(local4.slice(local6, local6 + 3)),
      fn22 = (arg6) =>
        new THREE.Vector3()
          .fromBufferAttribute(local3, arg6)
          .applyMatrix4(arg2),
      local10 = fn22(local8).sub(fn22(local7)),
      local11 = fn22(local9).sub(fn22(local7)),
      local12 = local1.getX(local8) - local1.getX(local7),
      local13 = local1.getX(local9) - local1.getX(local7),
      local14 = local1.getY(local8) - local1.getY(local7),
      local15 = local1.getY(local9) - local1.getY(local7),
      local16 = local12 * local15 - local13 * local14;
    if (Math.abs(local16) < 1e-12) continue;
    let local17 = local10
        .clone()
        .multiplyScalar(local15)
        .addScaledVector(local11, -local14)
        .multiplyScalar(1 / local16),
      local18 = local11
        .clone()
        .multiplyScalar(local12)
        .addScaledVector(local10, -local13)
        .multiplyScalar(1 / local16),
      local19 =
        local17.clone().applyMatrix3(local5).length() / local17.length(),
      local20 =
        local18.clone().applyMatrix3(local5).length() / local18.length();
    for (let local21 of [local7, local8, local9])
      ((local2[local21 * 2] = local1.getX(local21) * local19),
        (local2[local21 * 2 + 1] = local1.getY(local21) * local20));
  }
  return local2;
}
async function export_a(
  arg7,
  arg8,
  arg9,
  arg10,
  { matrix: arg11 = null, reusable: arg12 = false } = {},
) {
  if (
    !arg8.length ||
    arg8.some(
      (arg13) =>
        arg13.locked ||
        arg13.hidden ||
        !["face", "panel", "component"].includes(arg13.type),
    )
  )
    throw Error(
      "烘焙仅支持未锁定的面、块体、面板和组件；不包含线、参考线或尺寸",
    );
  let local22 = arg8
      .filter(
        (arg14) => arg9.definitions[arg14.componentId]?.kind === "profile",
      )
      .map((arg15) => arg15.id),
    local23 = [];
  if (local22.length) {
    if (!arg7.machining) throw Error("型材加工服务未就绪，拒绝烘焙原型材");
    let local30 = arg7.machining.collect(arg9, {
      ownerIds: local22,
    });
    if (local30.issues.length)
      throw Error("型材加工记录失效，拒绝烘焙：" + local30.issues[0].reason);
    ((local23 = local30.operations),
      await arg7.machining.prepareState(arg9, {
        ownerIds: local22,
      }));
    for (let local31 of local22) {
      let local32 = arg8.find((arg16) => arg16.id === local31);
      if (
        local30.operations.some(
          (arg17) =>
            arg17.ownerEntityId === local31 && arg17.geometryEffect === "cut",
        ) &&
        !arg7.machining.definitionFor(local32, arg9)
      )
        throw Error(
          (local32.partNumber || local32.name || local31) +
            " 模型孔预览未完成，拒绝烘焙原型材",
        );
    }
  }
  let local24 = arg8.map((arg18) => arg7.viewport.geometry.create(arg18, arg9)),
    local25 = [],
    local26 = {},
    local27 = {
      materials: {},
      assets: {},
    },
    local28 = new THREE.Box3(),
    local29 = crypto.randomUUID();
  try {
    for (let [local37, local38] of local24.entries()) {
      local38.updateMatrixWorld(true);
      let local39 = 0;
      local38.traverse((arg19) => {
        if (
          !arg19.isMesh ||
          arg19.isLineSegments2 ||
          arg19.userData.displayEdge
        )
          return;
        let local40 = arg19.geometry,
          local41 = local40.getAttribute("position"),
          local42 = local40.getAttribute("normal"),
          local43 = arg11
            ? arg11.clone().multiply(arg19.matrixWorld)
            : arg19.matrixWorld,
          local44 = new THREE.Matrix3().getNormalMatrix(local43),
          local45 = [],
          local46 = [];
        for (let local53 = 0; local53 < local41.count; local53++) {
          let local54 = new THREE.Vector3()
            .fromBufferAttribute(local41, local53)
            .applyMatrix4(local43);
          (local28.expandByPoint(local54),
            local45.push(...local54.toArray()),
            local42 &&
              local46.push(
                ...new THREE.Vector3()
                  .fromBufferAttribute(local42, local53)
                  .applyNormalMatrix(local44)
                  .toArray(),
              ));
        }
        let local47 = arg8[local37],
          local48 = arg9.definitions[local47.componentId],
          local49 =
            (arg19.userData.surfaceId &&
              local47.surfaceMaterials?.[arg19.userData.surfaceId]) ||
            local47.partMaterials?.[String(local39)] ||
            local47.materialId ||
            local48?.partMaterials?.[String(local39)] ||
            local48?.materialId,
          local50 =
            local49 && arg7.materials
              ? arg7.materials.get(local49, {
                  ...arg9,
                  materials: {
                    ...local48?.resources?.materials,
                    ...arg9.materials,
                  },
                })
              : materialAssets_normalizeMaterialDefinition({
                  id: "custom-" + local29 + "-" + local25.length,
                  name: arg10 + " / " + (local25.length + 1),
                  color: "#" + arg19.material.color.getHexString(),
                  opacity: arg19.material.opacity,
                  metalness: arg19.material.metalness,
                  roughness: arg19.material.roughness,
                });
        if (((local27.materials[local50.id] = local50), local50.textureHash)) {
          let local55 =
            arg9.assets?.[local50.textureHash] ||
            local48?.resources?.assets?.[local50.textureHash];
          if (!local55) throw Error("组件贴图资产缺失");
          local27.assets[local50.textureHash] = structuredClone(local55);
        }
        local26[String(local25.length)] = local50.id;
        let local51 = local40.index
          ? Array.from(local40.index.array)
          : Array.from(
              {
                length: local41.count,
              },
              (arg20, arg21) => arg21,
            );
        if (local43.determinant() < 0) {
          for (let local56 = 0; local56 < local51.length; local56 += 3)
            [local51[local56 + 1], local51[local56 + 2]] = [
              local51[local56 + 2],
              local51[local56 + 1],
            ];
        }
        let local52 = fn1(local40, arg19.matrixWorld, arg11);
        (local25.push({
          positions: local45,
          normals: local46,
          ...(local52
            ? {
                uvs: local52,
              }
            : {}),
          indices: local51,
        }),
          local39++);
      });
    }
    if (local28.isEmpty()) throw Error("选中对象没有可转换的几何");
    let local33 = local28.min.clone();
    for (let local57 of local25)
      for (let local58 = 0; local58 < local57.positions.length; local58 += 3)
        ((local57.positions[local58] -= local33.x),
          (local57.positions[local58 + 1] -= local33.y),
          (local57.positions[local58 + 2] -= local33.z));
    let local34 = local28.getSize(new THREE.Vector3()).toArray(),
      local35 = {
        format: "alu-display-mesh",
        version: 1,
        units: "mm",
        axis: "Z",
        bounds: {
          min: [0, 0, 0],
          max: local34,
          size: local34,
        },
        parts: local25,
      },
      local36 = [
        ...new Uint8Array(
          await crypto.subtle.digest(
            "SHA-256",
            new TextEncoder().encode(JSON.stringify(local35)),
          ),
        ),
      ]
        .map((arg22) => arg22.toString(16).padStart(2, "0"))
        .join("");
    return {
      definition: {
        id: local29,
        name: arg10,
        sku: arg10,
        kind: "part",
        reusable: arg12,
        bounds: local35.bounds,
        meshData: local35,
        meshHash: local36,
        partMaterials: local26,
        resources: local27,
        ...(local23.length
          ? {
              machiningOperations: structuredClone(local23),
            }
          : {}),
      },
      anchor: local33,
    };
  } finally {
    for (let local59 of local24) arg7.viewport.geometry.disposeObject(local59);
  }
}
async function export_b(arg23, arg24) {
  let local60 = [...arg23.doc.selection],
    local61 = arg23.doc.snapshot(),
    local62 = local61.entities.filter((arg25) => local60.includes(arg25.id));
  if (((arg24 = String(arg24 || "").trim()), !arg24))
    throw Error("请输入组件名称");
  let local63 = arg23.doc.serialize(),
    { definition: local64, anchor: local65 } = await export_a(
      arg23,
      local62,
      local61,
      arg24,
      {
        reusable: true,
      },
    ),
    local66 = geometryCore_Wb("component", {
      name: arg24,
      componentId: local64.id,
      position: local65.toArray(),
    });
  if (
    arg23.doc.serialize() !== local63 ||
    [...arg23.doc.selection].join("|") !== local60.join("|")
  )
    throw Error("创建组件期间工程或选择已更改，请重新执行");
  return (
    arg23.doc.transact("创建组件 " + arg24, (arg26) => {
      for (let local67 of arg26.entities)
        if (local67.type === "dimension") {
          for (let local68 of local67.endpoints)
            if (local60.includes(local68.ref?.entityId)) {
              let local69 = dimensionGeometry_e(local68, local61).point;
              ((local68.point = local69.toArray()),
                (local68.ref = {
                  entityId: local66.id,
                  local: local69.sub(local65).toArray(),
                }));
            }
        }
      ((arg26.entities = arg26.entities.filter(
        (arg27) => !local60.includes(arg27.id),
      )),
        (arg26.definitions[local64.id] = local64),
        Object.assign(
          arg26.materials,
          structuredClone(local64.resources.materials),
        ),
        Object.assign(arg26.assets, structuredClone(local64.resources.assets)),
        arg26.entities.push(local66));
    }),
    arg23.doc.select([local66.id]),
    local64
  );
}
var export_e = {};
internalExportHelper_defineEnumerableGetters(export_e, {
  cardinalDirection: () => fn13,
  constrainProfileEnd: () => fn14,
  drawTool: () => fn19,
  lengthValue: () => export_c,
  placeTool: () => fn20,
  profileLengthValue: () => fn12,
  signedDistanceValue: () => export_d,
  snapEntitiesToProfileBoundaries: () => fn11,
  transformTool: () => fn21,
});
import * as THREE_2 from "three";
import * as THREE_3 from "three";
var Class1 = class {
  constructor(arg28, arg29) {
    ((this.view = arg28),
      (this.definition = arg29),
      (this.object = null),
      (this.corner = null),
      (this.markers = []),
      (this.pairMarkers = []),
      (this.targetMarkers = []));
  }
  ["corners"]() {
    let local70 = this.definition.bounds || this.definition.meshData.bounds;
    return [
      [local70.min[0], local70.min[1]],
      [local70.max[0], local70.min[1]],
      [local70.max[0], local70.max[1]],
      [local70.min[0], local70.max[1]],
    ].map(([arg30, arg31]) => new THREE_3.Vector3(arg30, arg31, 0));
  }
  ["chooseCorner"](arg32, arg33) {
    if (this.corner !== null) return;
    if (!this.view.project) {
      this.corner = 0;
      return;
    }
    let local71 = this.corners().map((arg34, arg35) => ({
      index: arg35,
      screen: this.view.project(arg34.applyQuaternion(arg33).add(arg32)),
    }));
    (local71.sort(
      (arg36, arg37) =>
        arg36.screen.x - arg37.screen.x ||
        arg37.screen.y - arg36.screen.y ||
        arg36.index - arg37.index,
    ),
      (this.corner = local71
        .slice(0, 2)
        .sort(
          (arg38, arg39) =>
            arg39.screen.y - arg38.screen.y ||
            arg38.screen.x - arg39.screen.x ||
            arg38.index - arg39.index,
        )[0].index));
  }
  ["originAt"](arg40, arg41) {
    return (
      this.chooseCorner(arg40, arg41),
      arg40.clone().sub(this.corners()[this.corner].applyQuaternion(arg41))
    );
  }
  ["show"](arg42, arg43, arg44 = "none", arg45 = null, arg46 = false) {
    if (!this.object) {
      let local72 = this.definition;
      ((this.object = this.view.geometry.create(
        {
          id: "section-cursor",
          type: "component",
          componentId: local72.id,
          length: 0.5,
          position: [0, 0, 0],
          quaternion: [0, 0, 0, 1],
        },
        {
          definitions: {
            [local72.id]: local72,
          },
        },
        {
          applyMachining: false,
        },
      )),
        this.object.traverse((arg47) => {
          (arg47.userData.displayEdge &&
            ((arg47.visible = true),
            (arg47.material.depthTest = false),
            (arg47.renderOrder = 21)),
            arg47.isMesh &&
              !arg47.isLineSegments2 &&
              ((arg47.material.transparent = true),
              (arg47.material.opacity = 0.94),
              (arg47.material.depthTest = false),
              (arg47.material.depthWrite = false),
              (arg47.renderOrder = 20)));
        }),
        this.view.scene.add(this.object));
    }
    if (
      (arg45
        ? this.object.quaternion.copy(arg45)
        : this.object.quaternion.setFromUnitVectors(
            new THREE_3.Vector3(0, 0, 1),
            arg43.clone().normalize(),
          ),
      arg46 && this.chooseCorner(arg42, this.object.quaternion),
      this.object.position.copy(
        arg46 ? arg42 : this.originAt(arg42, this.object.quaternion),
      ),
      this.object.traverse((arg48) => {
        (arg48.isMesh &&
          !arg48.isLineSegments2 &&
          arg48.material.color.set(
            arg44 === "invalid"
              ? "#c51f2e"
              : arg44 === "valid"
                ? "#0058db"
                : "#24465c",
          ),
          arg48.userData.displayEdge &&
            arg48.material.color.set(
              arg44 === "invalid"
                ? "#7a0f19"
                : arg44 === "valid"
                  ? "#003b91"
                  : "#132b39",
            ));
      }),
      this.object.updateMatrixWorld(true),
      !(typeof document > "u" || !this.view.el))
    ) {
      if (!this.markers.length)
        for (let local73 = 0; local73 < 4; local73++) {
          let local74 = document.createElement("span");
          ((local74.className = "profile-corner-marker"),
            this.view.el.append(local74),
            this.markers.push(local74));
        }
      this.corners().forEach((arg49, arg50) => {
        let local75 = this.view.project(
            arg49
              .applyQuaternion(this.object.quaternion)
              .add(this.object.position),
          ),
          local76 = this.markers[arg50];
        ((local76.style.left = local75.x + "px"),
          (local76.style.top = local75.y + "px"),
          local76.classList.toggle("grabbed", arg50 === this.corner));
      });
    }
  }
  ["showPair"](arg51) {
    for (let local77 of this.pairMarkers) local77.remove();
    if (((this.pairMarkers = []), !(typeof document > "u" || !this.view.el)))
      for (let local78 of arg51 || []) {
        let local79 = document.createElement("span"),
          local80 = this.view.project(local78);
        ((local79.className = "profile-pair-marker"),
          (local79.style.left = local80.x + "px"),
          (local79.style.top = local80.y + "px"),
          this.view.el.append(local79),
          this.pairMarkers.push(local79));
      }
  }
  ["showTarget"](arg52) {
    if (!(typeof document > "u" || !this.view.el)) {
      for (; this.targetMarkers.length > (arg52?.length || 0);)
        this.targetMarkers.pop().remove();
      for (let local81 = 0; local81 < (arg52?.length || 0); local81++) {
        let local82 = this.targetMarkers[local81];
        local82 ||
          ((local82 = document.createElement("span")),
          (local82.className = "profile-target-corner-marker"),
          this.view.el.append(local82),
          this.targetMarkers.push(local82));
        let local83 = this.view.project(arg52[local81]);
        ((local82.style.left = local83.x + "px"),
          (local82.style.top = local83.y + "px"));
      }
    }
  }
  ["clear"](arg53 = true) {
    this.object &&
      (this.view.scene.remove(this.object),
      this.view.geometry.disposeObject(this.object),
      (this.object = null));
    for (let local84 of [
      ...this.markers,
      ...this.pairMarkers,
      ...this.targetMarkers,
    ])
      local84.remove();
    ((this.markers = []),
      (this.pairMarkers = []),
      (this.targetMarkers = []),
      arg53 && (this.corner = null));
  }
};
import * as THREE_4 from "three";
var value1 = new WeakMap(),
  fn2 = (arg54) => new THREE_4.Vector3().setComponent(arg54, 1);
function fn3(arg55) {
  if (arg55?.category !== "END_CAP") return null;
  let local85 = arg55.bounds || arg55.meshData?.bounds;
  if (!local85) return null;
  let local86 = (local85.min[0] + local85.max[0]) / 2,
    local87 = (local85.min[1] + local85.max[1]) / 2;
  if (arg55.programmatic === "end-cap")
    return {
      normal: new THREE_4.Vector3(0, 0, -1),
      point: new THREE_4.Vector3(local86, local87, 0),
      area:
        (local85.max[0] - local85.min[0]) * (local85.max[1] - local85.min[1]),
    };
  let fn23 = (arg56) => {
      let local90 = 1 / 0,
        local91 = -1 / 0,
        local92 = 1 / 0,
        local93 = -1 / 0,
        local94 = false;
      for (let local95 of arg55.meshData?.parts || []) {
        let local96 = local95.positions;
        for (let local97 = 0; local97 < local96.length; local97 += 3)
          Math.abs(local96[local97 + 2] - arg56) < 0.25 &&
            ((local94 = true),
            local96[local97] < local90 && (local90 = local96[local97]),
            local96[local97] > local91 && (local91 = local96[local97]),
            local96[local97 + 1] < local92 && (local92 = local96[local97 + 1]),
            local96[local97 + 1] > local93 && (local93 = local96[local97 + 1]));
      }
      return local94 ? (local91 - local90) * (local93 - local92) : 0;
    },
    local88 = fn23(local85.max[2]) < fn23(local85.min[2]),
    local89 =
      local85.min[2] < 0 && local85.max[2] > 0
        ? 0
        : local88
          ? local85.max[2]
          : local85.min[2];
  return {
    normal: new THREE_4.Vector3(0, 0, local88 ? 1 : -1),
    point: new THREE_4.Vector3(local86, local87, local89),
    area: (local85.max[0] - local85.min[0]) * (local85.max[1] - local85.min[1]),
  };
}
function fn4(arg57) {
  if (value1.has(arg57)) return value1.get(arg57);
  let local98 = fn3(arg57);
  if (local98) {
    let local101 = [local98];
    return (value1.set(arg57, local101), local101);
  }
  let local99 = arg57.bounds || arg57.meshData.bounds,
    local100 = [];
  for (let local102 = 0; local102 < 3; local102++)
    for (let local103 of [-1, 1]) {
      let local104 =
          local103 < 0 ? local99.min[local102] : local99.max[local102],
        local105 = 0;
      for (let local106 of arg57.meshData.parts) {
        let local107 = local106.positions,
          local108 = local106.indices;
        for (let local109 = 0; local109 < local108.length; local109 += 3) {
          let local110 = local108
            .slice(local109, local109 + 3)
            .map(
              (arg58) =>
                new THREE_4.Vector3(
                  local107[arg58 * 3],
                  local107[arg58 * 3 + 1],
                  local107[arg58 * 3 + 2],
                ),
            );
          local110.every(
            (arg59) => Math.abs(arg59.getComponent(local102) - local104) < 0.03,
          ) &&
            (local105 +=
              local110[1]
                .clone()
                .sub(local110[0])
                .cross(local110[2].clone().sub(local110[0]))
                .length() / 2);
        }
      }
      if (local105 > 0.5) {
        let local111 = new THREE_4.Vector3()
          .fromArray(local99.min)
          .lerp(new THREE_4.Vector3().fromArray(local99.max), 0.5);
        (local111.setComponent(local102, local104),
          local100.push({
            normal: fn2(local102).multiplyScalar(local103),
            point: local111,
            area: local105,
          }));
      }
    }
  return (value1.set(arg57, local100), local100);
}
function fn5(arg60, arg61, arg62) {
  let local112 = arg60.clone().normalize(),
    local113 = arg61.clone().normalize(),
    local114 = new THREE_4.Quaternion().setFromUnitVectors(local112, local113);
  if (!arg62 || arg62.lengthSq() < 0.000001) return local114;
  let local115 = arg62.clone().addScaledVector(local113, -arg62.dot(local113));
  if (local115.lengthSq() < 0.000001) return local114;
  local115.normalize();
  let local116 = (
      Math.abs(local112.z) < 0.9
        ? new THREE_4.Vector3(0, 0, 1)
        : new THREE_4.Vector3(1, 0, 0)
    )
      .clone()
      .applyQuaternion(local114),
    local117 = local116.addScaledVector(local113, -local116.dot(local113));
  if (local117.lengthSq() < 0.000001) return local114;
  local117.normalize();
  let local118 = Math.atan2(
    local117.clone().cross(local115).dot(local113),
    THREE_4.MathUtils.clamp(local117.dot(local115), -1, 1),
  );
  return new THREE_4.Quaternion()
    .setFromAxisAngle(local113, local118)
    .multiply(local114);
}
function fn6(arg63, arg64) {
  let local119 = new THREE_4.Quaternion(...arg63.quaternion),
    local120 = new THREE_4.Vector3(...arg63.position),
    local121 = new THREE_4.Vector3(0, 0, 1)
      .applyQuaternion(local119)
      .normalize(),
    local122 = arg64.bounds || arg64.meshData?.bounds;
  if (!local122) return [];
  let local123 = geometryCore_i(arg64),
    local124 = [];
  for (let local125 = 0; local125 < 2; local125++)
    for (let local126 of [-1, 1]) {
      if (!local123.planes[local125 + ":" + local126]) continue;
      let local127 =
          local126 > 0 ? local122.max[local125] : local122.min[local125],
        local128 = fn2(local125)
          .multiplyScalar(local126)
          .applyQuaternion(local119)
          .normalize(),
        local129 = 1 - local125,
        local130 = local123[local125 + ":" + local126]?.length
          ? local123[local125 + ":" + local126]
          : [
              {
                center: (local122.min[local129] + local122.max[local129]) / 2,
              },
            ];
      for (let local131 of local130) {
        let local132 = new THREE_4.Vector3();
        (local132.setComponent(local125, local127),
          local132.setComponent(local129, local131.center),
          (local132.z = 0));
        let local133 = local132.applyQuaternion(local119).add(local120);
        local124.push({
          e: arg63,
          axisZ: local121,
          normal: local128,
          start: local133,
          length: arg63.length,
        });
      }
    }
  return local124;
}
function fn7(arg65, arg66, arg67, arg68 = 5, arg69 = 0) {
  let local134 = !!(arg66?.sliderSeries && geometryCore_b[arg66.sliderSeries]),
    local135 = arg66?.slotPlateSpec?.kind === "slot-angle",
    local136 = local134 || local135;
  if (!arg66?.cornerBracketProductCode && !local136 && fn4(arg66).length < 2)
    return null;
  if (!arg66?.cornerBracketProductCode && !local136) {
    let local144 = fn4(arg66),
      local145 = false;
    for (let local146 = 0; local146 < local144.length && !local145; local146++)
      for (let local147 = local146 + 1; local147 < local144.length; local147++)
        Math.abs(local144[local146].normal.dot(local144[local147].normal)) <
          0.05 && (local145 = true);
    if (!local145) return null;
  }
  let local137 = Math.max(arg68 * 7, 45),
    local138 = arg67.point,
    local139 = [];
  for (let local148 of arg65.entities) {
    let local149 = arg65.definitions[local148.componentId];
    if (
      local148.hidden ||
      local149?.kind !== "profile" ||
      !Number.isFinite(local148.length) ||
      local148.length < 10
    )
      continue;
    let local150 = new THREE_4.Quaternion(...local148.quaternion),
      local151 = new THREE_4.Vector3(...local148.position),
      local152 = new THREE_4.Vector3(0, 0, 1)
        .applyQuaternion(local150)
        .normalize(),
      local153 = local138.clone().sub(local151),
      local154 = THREE_4.MathUtils.clamp(
        local153.dot(local152),
        0,
        local148.length,
      ),
      local155 = local151.clone().addScaledVector(local152, local154),
      local156 = local149.bounds || local149.meshData?.bounds,
      local157 = local156
        ? Math.hypot(
            local156.max[0] - local156.min[0],
            local156.max[1] - local156.min[1],
          ) * 0.5
        : 25;
    local155.distanceTo(local138) <= local137 + local157 &&
      local139.push({
        e: local148,
        def: local149,
        axisZ: local152,
        slots: fn6(local148, local149),
      });
  }
  if (local139.length < 2) return null;
  let local140 = [],
    local141 = Math.min(arg66.cornerBracketSpec?.armMm || 20, 16);
  for (let local158 = 0; local158 < local139.length; local158++)
    for (let local159 = local158 + 1; local159 < local139.length; local159++) {
      let local160 = local139[local158],
        local161 = local139[local159];
      if (!(Math.abs(local160.axisZ.dot(local161.axisZ)) > 0.05)) {
        for (let local162 of local160.slots)
          if (!(Math.abs(local162.normal.dot(local161.axisZ)) < 0.98))
            for (let local163 of local161.slots) {
              if (Math.abs(local163.normal.dot(local160.axisZ)) < 0.98)
                continue;
              let local164 = local163.start
                  .clone()
                  .sub(local162.start)
                  .dot(local160.axisZ),
                local165 = local162.start
                  .clone()
                  .sub(local163.start)
                  .dot(local161.axisZ);
              if (
                local164 < -0.5 ||
                local164 > local160.e.length + 0.5 ||
                local165 < -0.5 ||
                local165 > local161.e.length + 0.5
              )
                continue;
              let local166 = local162.start
                  .clone()
                  .addScaledVector(local160.axisZ, local164),
                local167 = local163.start
                  .clone()
                  .addScaledVector(local161.axisZ, local165),
                local168 = local166.distanceTo(local167);
              if (local168 > 1) continue;
              let local169 = local166.clone().add(local167).multiplyScalar(0.5),
                local170 = local169.distanceTo(local138);
              if (local170 > local137) continue;
              let local171 = local163.normal.dot(local160.axisZ),
                local172 = local162.normal.dot(local161.axisZ),
                local173 =
                  local171 > 0 ? local160.e.length - local164 : local164,
                local174 =
                  local172 > 0 ? local161.e.length - local165 : local165;
              if (local173 < local141 * 0.5 || local174 < local141 * 0.5)
                continue;
              let local175,
                local176,
                local177,
                local178,
                local179 = "90° 内角双槽吸附 · Tab 切换方向";
              if (local134) {
                let local181 = geometryCore_b[arg66.sliderSeries].boreDepth,
                  local182 = local162.normal.clone().negate().normalize(),
                  local183 = local163.normal.clone().negate().normalize(),
                  local184 = local182.clone().cross(local183).normalize();
                ((local175 = new THREE_4.Quaternion().setFromRotationMatrix(
                  new THREE_4.Matrix4().makeBasis(local184, local182, local183),
                )),
                  (local177 = local169
                    .clone()
                    .addScaledVector(local182, local181)));
                let local185 = local163.normal.clone().negate().normalize(),
                  local186 = local162.normal.clone().negate().normalize(),
                  local187 = local185.clone().cross(local186).normalize();
                ((local176 = new THREE_4.Quaternion().setFromRotationMatrix(
                  new THREE_4.Matrix4().makeBasis(local187, local185, local186),
                )),
                  (local178 = local169
                    .clone()
                    .addScaledVector(local185, local181)),
                  (local179 = "滑块入槽吸附 · Tab 切换入槽方向"));
              } else {
                if (local135) {
                  let local188 = local163.normal.clone().normalize(),
                    local189 = local162.normal.clone().normalize(),
                    local190 = local188.clone().cross(local189).normalize();
                  local175 = new THREE_4.Quaternion().setFromRotationMatrix(
                    new THREE_4.Matrix4().makeBasis(
                      local190,
                      local188,
                      local189,
                    ),
                  );
                  let local191 = local189.clone(),
                    local192 = local188.clone(),
                    local193 = local191.clone().cross(local192).normalize();
                  ((local176 = new THREE_4.Quaternion().setFromRotationMatrix(
                    new THREE_4.Matrix4().makeBasis(
                      local193,
                      local191,
                      local192,
                    ),
                  )),
                    (local177 = local169.clone()),
                    (local178 = local169.clone()),
                    (local179 = "内置角槽入槽吸附 · Tab 切换方向"));
                } else {
                  let local194 = local163.normal.clone().normalize(),
                    local195 = local162.normal.clone().normalize(),
                    local196 = local194.clone().cross(local195).normalize();
                  local175 = new THREE_4.Quaternion().setFromRotationMatrix(
                    new THREE_4.Matrix4().makeBasis(
                      local196,
                      local194,
                      local195,
                    ),
                  );
                  let local197 = local195.clone(),
                    local198 = local194.clone(),
                    local199 = local197.clone().cross(local198).normalize();
                  if (
                    ((local176 = new THREE_4.Quaternion().setFromRotationMatrix(
                      new THREE_4.Matrix4().makeBasis(
                        local199,
                        local197,
                        local198,
                      ),
                    )),
                    (local177 = local169.clone()),
                    (local178 = local169.clone()),
                    !arg66.cornerBracketProductCode)
                  ) {
                    let local200 = arg66.bounds || arg66.meshData.bounds,
                      local201 = new THREE_4.Vector3(
                        (local200.min[0] + local200.max[0]) / 2,
                        local200.min[1],
                        local200.min[2],
                      );
                    ((local177 = local169
                      .clone()
                      .sub(local201.clone().applyQuaternion(local175))),
                      (local178 = local169
                        .clone()
                        .sub(local201.clone().applyQuaternion(local176))));
                  }
                }
              }
              let local180 =
                arg67.normal &&
                (local162.normal.dot(arg67.normal) > 0.7 ||
                  local163.normal.dot(arg67.normal) > 0.7)
                  ? -4
                  : 0;
              local140.push({
                point: local177,
                pointAlt: local178,
                contact: local169,
                normal: local162.normal,
                sourceNormal: new THREE_4.Vector3(0, 0, -1).applyQuaternion(
                  local175,
                ),
                quaternion: local175,
                quaternionAlt: local176,
                id: local160.e.id,
                gap: local170,
                score: local170 + local168 * 2 + local180,
                kind: "corner",
                label: local179,
              });
            }
      }
    }
  if (!local140.length) return null;
  local140.sort((arg70, arg71) => arg70.score - arg71.score);
  let local142 = [];
  for (let local202 of local140)
    local142.some(
      (arg72) =>
        arg72.contact.distanceTo(local202.contact) < 1 &&
        Math.abs(arg72.quaternion.dot(local202.quaternion)) > 0.99,
    ) || local142.push(local202);
  let local143 = local142[arg69 % local142.length];
  return local142.length === 1 && arg69 % 2 === 1
    ? {
        ...local143,
        point: local143.pointAlt,
        quaternion: local143.quaternionAlt,
      }
    : local143;
}
function fn8(arg73, arg74, arg75, arg76 = 5, arg77 = 0) {
  let local203 = arg74?.angleBracketSpec;
  if (!local203 || !Number.isFinite(local203.angleDeg)) return null;
  let local204 = local203.angleDeg,
    local205 = Math.max(arg76 * 8, 55),
    local206 = arg75.point,
    local207 = [];
  for (let local210 of arg73.entities) {
    let local211 = arg73.definitions[local210.componentId];
    if (
      local210.hidden ||
      local211?.kind !== "profile" ||
      !Number.isFinite(local210.length) ||
      local210.length < 10
    )
      continue;
    let local212 = new THREE_4.Quaternion(...local210.quaternion),
      local213 = new THREE_4.Vector3(...local210.position),
      local214 = new THREE_4.Vector3(0, 0, 1)
        .applyQuaternion(local212)
        .normalize(),
      local215 = local206.clone().sub(local213),
      local216 = THREE_4.MathUtils.clamp(
        local215.dot(local214),
        0,
        local210.length,
      ),
      local217 = local213.clone().addScaledVector(local214, local216),
      local218 = local211.bounds || local211.meshData?.bounds,
      local219 = local218
        ? Math.hypot(
            local218.max[0] - local218.min[0],
            local218.max[1] - local218.min[1],
          ) * 0.5
        : 25;
    local217.distanceTo(local206) <= local205 + local219 &&
      local207.push({
        e: local210,
        def: local211,
        axisZ: local214,
        slots: fn6(local210, local211),
      });
  }
  if (local207.length < 2) return null;
  let local208 = [];
  for (let local220 = 0; local220 < local207.length; local220++)
    for (let local221 = local220 + 1; local221 < local207.length; local221++) {
      let local222 = local207[local220],
        local223 = local207[local221],
        local224 = local222.axisZ.dot(local223.axisZ),
        local225 = 1 - local224 * local224;
      if (local225 < 0.04) continue;
      let local226 = new THREE_4.Vector3()
        .crossVectors(local222.axisZ, local223.axisZ)
        .normalize();
      for (let local227 of local222.slots)
        if (!(Math.abs(local227.normal.dot(local226)) > 0.08))
          for (let local228 of local223.slots) {
            if (Math.abs(local228.normal.dot(local226)) > 0.08) continue;
            let local229 = local228.start.clone().sub(local227.start),
              local230 =
                (local229.dot(local222.axisZ) -
                  local229.dot(local223.axisZ) * local224) /
                local225,
              local231 =
                (local229.dot(local222.axisZ) * local224 -
                  local229.dot(local223.axisZ)) /
                local225;
            if (
              local230 < -12 ||
              local230 > local222.e.length + 12 ||
              local231 < -12 ||
              local231 > local223.e.length + 12
            )
              continue;
            let local232 = local227.start
                .clone()
                .addScaledVector(local222.axisZ, local230),
              local233 = local228.start
                .clone()
                .addScaledVector(local223.axisZ, local231),
              local234 = local232.distanceTo(local233);
            if (local234 > 1.8) continue;
            let local235 = local232.clone().add(local233).multiplyScalar(0.5),
              local236 = local235.distanceTo(local206);
            if (local236 > local205) continue;
            let local237 = local222.axisZ
                .clone()
                .multiplyScalar(
                  local228.normal.dot(local222.axisZ) >= 0 ? 1 : -1,
                ),
              local238 = local223.axisZ
                .clone()
                .multiplyScalar(
                  local227.normal.dot(local223.axisZ) >= 0 ? 1 : -1,
                ),
              local239 =
                (Math.acos(
                  THREE_4.MathUtils.clamp(local237.dot(local238), -1, 1),
                ) *
                  180) /
                Math.PI;
            if (Math.abs(local239 - local204) > 8.5) continue;
            let local240 = local237.clone().normalize(),
              local241 = local227.normal.clone().normalize(),
              local242 = local240.clone().cross(local241).normalize(),
              local243 = new THREE_4.Quaternion().setFromRotationMatrix(
                new THREE_4.Matrix4().makeBasis(local242, local240, local241),
              ),
              local244 = local238.clone().normalize(),
              local245 = local228.normal.clone().normalize(),
              local246 = local244.clone().cross(local245).normalize(),
              local247 = new THREE_4.Quaternion().setFromRotationMatrix(
                new THREE_4.Matrix4().makeBasis(local246, local244, local245),
              );
            local208.push({
              point: local235.clone(),
              pointAlt: local235.clone(),
              contact: local235,
              normal: local227.normal,
              sourceNormal: new THREE_4.Vector3(0, 0, -1).applyQuaternion(
                local243,
              ),
              quaternion: local243,
              quaternionAlt: local247,
              id: local222.e.id,
              gap: local236,
              score:
                local236 + local234 * 2 + Math.abs(local239 - local204) * 0.4,
              kind: "corner",
              label: local204 + "° 角度角码双槽吸附 · Tab 翻转方向",
            });
          }
    }
  if (!local208.length) return null;
  local208.sort((arg78, arg79) => arg78.score - arg79.score);
  let local209 = local208[arg77 % local208.length];
  return local208.length === 1 && arg77 % 2 === 1
    ? {
        ...local209,
        point: local209.pointAlt,
        quaternion: local209.quaternionAlt,
      }
    : local209;
}
function fn9(arg80, arg81, arg82, arg83 = 5, arg84 = 0) {
  if (arg83 <= 0 || !arg82?.point) return null;
  let local248 = fn8(arg80, arg81, arg82, arg83, arg84);
  if (local248) return local248;
  let local249 = fn7(arg80, arg81, arg82, arg83, arg84);
  if (local249) return local249;
  let local250 = arg81.bounds || arg81.meshData.bounds,
    local251 = null;
  for (let local252 of arg80.entities) {
    let local253 = arg80.definitions[local252.componentId];
    if (
      local252.hidden ||
      local253?.kind !== "profile" ||
      (arg82.id && arg82.id !== local252.id)
    )
      continue;
    let local254 = new THREE_4.Quaternion(...local252.quaternion),
      local255 = local254.clone().invert(),
      local256 = new THREE_4.Vector3(...local252.position),
      local257 = arg82.point.clone().sub(local256).applyQuaternion(local255),
      local258 = local253.bounds || local253.meshData.bounds,
      local259 = new THREE_4.Vector3(0, 0, 1)
        .applyQuaternion(local254)
        .normalize(),
      local260 = new THREE_4.Vector3(1, 0, 0)
        .applyQuaternion(local254)
        .normalize();
    for (let local261 = 0; local261 < 3; local261++)
      for (let local262 of [-1, 1]) {
        let local263 =
            local261 === 2
              ? local262 > 0
                ? local252.length
                : 0
              : local262 > 0
                ? local258.max[local261]
                : local258.min[local261],
          local264 = Math.abs(local257.getComponent(local261) - local263),
          local265 = fn2(local261)
            .multiplyScalar(local262)
            .applyQuaternion(local254);
        if (
          local264 > arg83 + 0.000001 ||
          (arg82.normal && local265.dot(arg82.normal) < 0.7) ||
          [0, 1, 2].some(
            (arg85) =>
              arg85 !== local261 &&
              (local257.getComponent(arg85) <
                (arg85 === 2 ? 0 : local258.min[arg85]) - arg83 ||
                local257.getComponent(arg85) >
                  (arg85 === 2 ? local252.length : local258.max[arg85]) +
                    arg83),
          )
        )
          continue;
        let local266 = local257.clone().setComponent(local261, local263);
        if (local261 === 2)
          ((local266.x = (local258.min[0] + local258.max[0]) / 2),
            (local266.y = (local258.min[1] + local258.max[1]) / 2));
        else {
          let local267 = geometryCore_i(local253);
          if (!local267.planes[local261 + ":" + local262]) continue;
          let local268 = 1 - local261,
            local269 = local267[local261 + ":" + local262];
          local269.length &&
            local266.setComponent(
              local268,
              local269.reduce((arg86, arg87) =>
                Math.abs(arg87.center - local257.getComponent(local268)) <
                Math.abs(arg86.center - local257.getComponent(local268))
                  ? arg87
                  : arg86,
              ).center,
            );
        }
        for (let local270 of fn4(arg81)) {
          let local271 =
              local261 === 2 && arg81.category === "END_CAP"
                ? local254
                    .clone()
                    .multiply(
                      local270.normal.z * local262 > 0
                        ? new THREE_4.Quaternion().setFromAxisAngle(
                            new THREE_4.Vector3(1, 0, 0),
                            Math.PI,
                          )
                        : new THREE_4.Quaternion(),
                    )
                : fn5(
                    local270.normal,
                    local265.clone().negate(),
                    local261 === 2 ? local260 : local259,
                  ),
            local272 = local271.angleTo(new THREE_4.Quaternion());
          local271.premultiply(
            new THREE_4.Quaternion().setFromAxisAngle(
              local265,
              (arg84 * Math.PI) / 2,
            ),
          );
          let local273 = [];
          for (let local278 of [local250.min[0], local250.max[0]])
            for (let local279 of [local250.min[1], local250.max[1]])
              for (let local280 of [local250.min[2], local250.max[2]])
                local273.push(
                  new THREE_4.Vector3(local278, local279, local280)
                    .sub(local270.point)
                    .applyQuaternion(local271)
                    .applyQuaternion(local255),
                );
          let local274 = local266.clone();
          if (local261 !== 2) {
            let local281 = Math.min(...local273.map((arg88) => arg88.z)),
              local282 = Math.max(...local273.map((arg89) => arg89.z));
            if (local282 - local281 > local252.length + 0.000001) continue;
            local274.z = THREE_4.MathUtils.clamp(
              local274.z,
              -local281,
              local252.length - local282,
            );
          }
          let local275 = local274.applyQuaternion(local254).add(local256),
            local276 = local275
              .clone()
              .sub(local270.point.clone().applyQuaternion(local271)),
            local277 = local264 + local272 * 0.05 - local270.area * 1e-7;
          (!local251 || local277 < local251.score) &&
            (local251 = {
              point: local276,
              contact: local275,
              normal: local265,
              sourceNormal: local270.normal.clone().applyQuaternion(local271),
              quaternion: local271,
              id: local252.id,
              gap: local264,
              score: local277,
              kind: "face",
              label:
                (local261 === 2 ? "端面" : "外侧面 / 槽中心") +
                " · 配件平面吸附 · Tab 旋转 90°",
            });
        }
      }
  }
  return local251;
}
function fn10(arg90, arg91, arg92) {
  let local283 = new THREE_2.Box3(),
    local284 = arg92 || new THREE_2.Vector3();
  if (
    arg91.type === "panel" &&
    Array.isArray(arg91.size) &&
    arg91.size.length === 3
  ) {
    let local285 = modelTransforms_buildEntityTransformMatrix(arg91, arg90);
    for (let local286 of [0, arg91.size[0]])
      for (let local287 of [0, arg91.size[1]])
        for (let local288 of [0, arg91.size[2]])
          local283.expandByPoint(
            new THREE_2.Vector3(local286, local287, local288)
              .applyMatrix4(local285)
              .add(local284),
          );
    return local283;
  }
  if (
    arg91.type === "face" &&
    Array.isArray(arg91.polygon) &&
    arg91.polygon.length >= 3
  ) {
    let local289 = modelTransforms_buildEntityTransformMatrix(arg91, arg90),
      local290 = Number(arg91.depth) || 0,
      local291 = Math.abs(local290) > 1e-8 ? [0, local290] : [0];
    for (let [local292, local293] of arg91.polygon)
      for (let local294 of local291)
        local283.expandByPoint(
          new THREE_2.Vector3(local292, local293, local294)
            .applyMatrix4(local289)
            .add(local284),
        );
    return local283;
  }
  if (arg91.type === "component") {
    let local295 = arg90.definitions?.[arg91.componentId];
    if (local295?.kind === "profile" && Number.isFinite(arg91.length)) {
      for (let local297 of [0, 1])
        for (let local298 of geometryCore_P(arg91, local295, local297))
          local283.expandByPoint(local298.clone().add(local284));
      return local283;
    }
    let local296 = local295?.bounds || local295?.meshData?.bounds;
    if (local296) {
      let local299 = modelTransforms_buildEntityTransformMatrix(arg91, arg90);
      for (let local300 of [local296.min[0], local296.max[0]])
        for (let local301 of [local296.min[1], local296.max[1]])
          for (let local302 of [local296.min[2], local296.max[2]])
            local283.expandByPoint(
              new THREE_2.Vector3(local300, local301, local302)
                .applyMatrix4(local299)
                .add(local284),
            );
      return local283;
    }
  }
  return null;
}
function fn11(
  arg93,
  arg94,
  arg95,
  { excludeIds: arg96 = [], tolerance: arg97 = 6, axisLock: arg98 = null } = {},
) {
  let local303 = new THREE_2.Box3(),
    local304 = false;
  for (let local312 of arg94 || []) {
    let local313 = fn10(arg93, local312, arg95);
    local313 &&
      !local313.isEmpty() &&
      (local303.union(local313), (local304 = true));
  }
  if (!local304) return null;
  let local305 = new Set(arg96),
    local306 = Math.max(arg97 || 5, 6),
    local307 = 35,
    local308 = [null, null, null];
  for (let local314 of arg93.entities || []) {
    if (
      local314.hidden ||
      local305.has(local314.id) ||
      local314.type !== "component" ||
      arg93.definitions?.[local314.componentId]?.kind !== "profile" ||
      !Number.isFinite(local314.length)
    )
      continue;
    let local315 = fn10(arg93, local314, null);
    if (!(!local315 || local315.isEmpty()))
      for (let local316 = 0; local316 < 3; local316++) {
        if (arg98 && Math.abs(arg98[local316]) < 0.5) continue;
        let local317 = (local316 + 1) % 3,
          local318 = (local316 + 2) % 3,
          local319 =
            Math.min(
              local303.max.getComponent(local317),
              local315.max.getComponent(local317),
            ) -
            Math.max(
              local303.min.getComponent(local317),
              local315.min.getComponent(local317),
            ),
          local320 =
            Math.min(
              local303.max.getComponent(local318),
              local315.max.getComponent(local318),
            ) -
            Math.max(
              local303.min.getComponent(local318),
              local315.min.getComponent(local318),
            );
        if (local319 < -local307 || local320 < -local307) continue;
        let local321 = local303.min.getComponent(local316),
          local322 = local303.max.getComponent(local316),
          local323 = local315.min.getComponent(local316),
          local324 = local315.max.getComponent(local316),
          local325 = [
            {
              shift: local323 - local322,
              coord: local323,
            },
            {
              shift: local324 - local321,
              coord: local324,
            },
            {
              shift: local323 - local321,
              coord: local323,
            },
            {
              shift: local324 - local322,
              coord: local324,
            },
          ];
        for (let local326 of local325) {
          let local327 = Math.abs(local326.shift);
          if (
            local327 <= local306 &&
            (!local308[local316] || local327 < local308[local316].dist)
          ) {
            let local328 = new THREE_2.Vector3();
            (local328.setComponent(local316, local326.coord),
              local328.setComponent(
                local317,
                (Math.max(
                  local303.min.getComponent(local317),
                  local315.min.getComponent(local317),
                ) +
                  Math.min(
                    local303.max.getComponent(local317),
                    local315.max.getComponent(local317),
                  )) /
                  2,
              ),
              local328.setComponent(
                local318,
                (Math.max(
                  local303.min.getComponent(local318),
                  local315.min.getComponent(local318),
                ) +
                  Math.min(
                    local303.max.getComponent(local318),
                    local315.max.getComponent(local318),
                  )) /
                  2,
              ),
              (local308[local316] = {
                shift: local326.shift,
                dist: local327,
                contact: local328,
              }));
          }
        }
      }
  }
  let local309 = arg95.clone(),
    local310 = null,
    local311 = false;
  for (let local329 = 0; local329 < 3; local329++)
    local308[local329] &&
      (local309.setComponent(
        local329,
        local309.getComponent(local329) + local308[local329].shift,
      ),
      local310 || (local310 = local308[local329].contact),
      (local311 = true));
  return local311
    ? {
        delta: local309,
        snapPoint: local310,
        snappedAxes: local308.map(Boolean),
        reason: "吸附型材边界",
      }
    : null;
}
function export_c(arg99) {
  let local330 = Number(String(arg99).trim().replace(/mm$/i, ""));
  if (!Number.isFinite(local330) || local330 <= 0 || local330 > 1000000)
    throw Error("请输入有效的毫米长度");
  return local330;
}
function fn12(arg100, arg101 = 1000000) {
  return numberValidation_normalizeLengthMm(arg100, {
    max: arg101,
  });
}
function export_d(arg102) {
  return numberValidation_parseOffsetMm(arg102);
}
function fn13(arg103, arg104 = null) {
  if (arg104) {
    let local334 = new THREE_2.Vector3(...arg104);
    if (local334.lengthSq()) return local334.normalize();
  }
  let local331 = arg103.toArray(),
    local332 = local331.reduce(
      (arg105, arg106, arg107) =>
        Math.abs(arg106) > Math.abs(local331[arg105]) ? arg107 : arg105,
      0,
    ),
    local333 = new THREE_2.Vector3();
  return (
    local333.setComponent(local332, Math.sign(local331[local332]) || 1),
    local333
  );
}
function fn14(arg108, arg109, arg110 = null) {
  let local335 = arg109.clone().sub(arg108),
    local336 = fn13(local335, arg110),
    local337 = arg110
      ? local335.dot(local336)
      : Math.abs(local335.getComponent(local336.x ? 0 : local336.y ? 1 : 2));
  return {
    point: arg108.clone().addScaledVector(local336, local337),
    direction: local336.multiplyScalar(local337 < 0 ? -1 : 1),
  };
}
function fn15(arg111, arg112) {
  let local338 = arg112.input.axis
    ? new THREE_2.Vector3(...arg112.input.axis).normalize()
    : null;
  if (local338) {
    if (arg111.last && arg111.base) {
      let local340 = arg111.last.clone().sub(arg111.base).dot(local338);
      if (Math.abs(local340) > 0.0001)
        return local338.multiplyScalar(Math.sign(local340));
    } else {
      if (arg111.direction) {
        let local341 = arg111.direction.dot(local338);
        if (Math.abs(local341) > 0.0001)
          return local338.multiplyScalar(Math.sign(local341));
      }
    }
    return local338;
  }
  let local339 =
    arg111.direction ||
    arg111.startConnection?.normal ||
    arg111.last?.clone().sub(arg111.base).normalize();
  if (!local339 || local339.length() < 0.1) throw Error("先用鼠标指定方向");
  return local339.normalize();
}
function fn16(arg113, arg114, arg115) {
  return arg113.base
    .clone()
    .addScaledVector(arg113.direction || fn15(arg113, arg115), arg114);
}
function fn17(arg116, arg117, arg118) {
  return arg116.base.clone().addScaledVector(fn15(arg116, arg118), arg117);
}
function fn18(arg119, arg120) {
  let local342 = arg119.viewport,
    local343 = arg119.input?.pointer;
  if (!local342?.project || !local342?.setRay || !local342?.camera || !local343)
    return null;
  let local344 = local342.project(arg120);
  if (!local344) return null;
  let local345 = local343.x - local344.x,
    local346 = local343.y - local344.y,
    local347 = Math.hypot(local345, local346);
  if (local347 < 10) return null;
  let fn24 = (arg121) => {
      let local353 = local342.project(
        arg120.clone().addScaledVector(arg121, 100),
      );
      if (!local353) return 0;
      let local354 = local353.x - local344.x,
        local355 = local353.y - local344.y,
        local356 = Math.hypot(local354, local355);
      return local356 < 4
        ? 0
        : Math.abs(
            (local345 * local354 + local346 * local355) / (local347 * local356),
          );
    },
    local348 = fn24(new THREE_2.Vector3(0, 0, 1));
  if (local348 < 0.82) return null;
  let local349 = fn24(new THREE_2.Vector3(1, 0, 0)),
    local350 = fn24(new THREE_2.Vector3(0, 1, 0));
  if (local348 <= Math.max(local349, local350) + 0.06) return null;
  let local351 = local342.camera.getWorldDirection(new THREE_2.Vector3());
  ((local351.z = 0),
    local351.lengthSq() < 0.000001
      ? local351.set(1, 0, 0)
      : local351.normalize(),
    local342.setRay(local343.x, local343.y));
  let local352 = local342.ray.ray.intersectPlane(
    new THREE_2.Plane().setFromNormalAndCoplanarPoint(local351, arg120),
    new THREE_2.Vector3(),
  );
  return !local352 || !Number.isFinite(local352.z)
    ? null
    : new THREE_2.Vector3(arg120.x, arg120.y, local352.z);
}
function fn19(
  arg122,
  {
    mode: arg123 = "line",
    definition: arg124 = null,
    freeDirection: arg125 = false,
  } = {},
) {
  let local357 =
      arg123 === "profile" ? new Class1(arg122.viewport, arg124) : null,
    local358 = {
      axis: null,
    },
    local359 = 0,
    local360 = null,
    fn25 = (arg126) =>
      local359 % 4
        ? arg126
            .clone()
            .multiply(
              new THREE_2.Quaternion().setFromAxisAngle(
                new THREE_2.Vector3(0, 0, 1),
                ((local359 % 4) * Math.PI) / 2,
              ),
            )
        : arg126,
    local361 = {
      base: null,
      last: null,
      freeDirection: arg125,
      preferFace: arg123 === "profile",
      hint:
        arg123 === "profile"
          ? arg125
            ? "自由方向 · 点击起点和终点 · Tab 切换横/竖放；可输入长度"
            : "点击型材面或起点 → 沿三轴延伸 · Tab 切换横/竖放；末端进入吸附距离时贴合目标面"
          : "点击第一个点，再点击第二个点；可直接输入尺寸",
      key(arg127) {
        return arg123 !== "profile" || arg127.key !== "Tab"
          ? false
          : (arg127.preventDefault(),
            (local359 = (local359 + (arg127.shiftKey ? 3 : 1)) % 4),
            local360 && local361.move(local360),
            arg122.ui.message?.("已切换型材截面朝向（" + local359 * 90 + "°）"),
            true);
      },
      get inferenceAxis() {
        return (
          !arg125 &&
          local361.base &&
          (local361.startContact && arg122.input.axis
            ? arg122.input.axis
            : local361.startConnection?.normal.toArray())
        );
      },
      get softAxis() {
        return arg123 === "profile" &&
          !arg125 &&
          local361.base &&
          !local361.startConnection &&
          !arg122.input.axis
          ? local358
          : null;
      },
      get plane() {
        return arg123 === "profile" &&
          arg125 &&
          local361.base &&
          !arg122.input.axis
          ? new THREE_2.Plane().setFromNormalAndCoplanarPoint(
              arg122.viewport.camera.getWorldDirection(new THREE_2.Vector3()),
              local361.base,
            )
          : null;
      },
      up(arg128) {
        if (local361.base && arg128.invalidConstraint)
          throw Error(arg128.label);
        if (!local361.base) {
          if ((local361.move(arg128), local361.preventCommit))
            throw Error(local361.faceSnap?.label || "当前连接位置不可放置");
          let local363 = local361.hoverJoint || fn27(arg128);
          if (
            arg123 === "profile" &&
            arg122.input.snap &&
            arg128.id &&
            arg122.doc.state.definitions[
              arg122.doc.state.entities.find(
                (arg129) => arg129.id === arg128.id,
              )?.componentId
            ]?.kind === "profile" &&
            !local363
          )
            throw Error("此面没有可匹配的平面或槽位，请选择其他连接面");
          let local364 = local363?.kind === "end-side-start";
          ((local361.base = (local363?.point || arg128.point).clone()),
            (local361.anchorIsOrigin = !!local363),
            (local361.freeCornerJoint = arg125 || !local364 ? null : local363),
            (local361.startConnection = arg125 || local364 ? null : local363),
            (local361.startContact =
              local363?.faceAxis === 2
                ? {
                    joint: local363,
                    targetId: local363.id,
                    targetEnd:
                      local363.targetEnd ?? (local363.faceSign > 0 ? 1 : 0),
                  }
                : null),
            (local361.direction =
              arg125 || local364 ? null : local363?.normal.clone()),
            (local361.profileQuaternion = arg125
              ? null
              : local363?.quaternion.clone()),
            (local361.faceSnap = null),
            (local361.snapFeedback = null),
            (local361.coplanarTargetId = null),
            (local361.targetCorners = []),
            local357?.showTarget([]),
            (local358.axis = null));
          return;
        }
        let local362 =
          arg123 === "profile" ? fn29(arg128.point, arg128) : arg128.point;
        if (local361.preventCommit)
          throw Error(
            local361.faceSnap?.label || "此端面沿所选方向无法形成接触",
          );
        fn31(local362);
      },
      move(arg130) {
        local360 = arg130;
        let local365 = local361.base ? null : fn28(arg130);
        ((local361.hoverJoint = local365),
          (local361.connectionBlocked =
            arg123 === "profile" &&
            !local361.base &&
            arg122.input.snap &&
            !!arg130.id &&
            arg122.doc.state.definitions[
              arg122.doc.state.entities.find(
                (arg131) => arg131.id === arg130.id,
              )?.componentId
            ]?.kind === "profile" &&
            !local365),
          local361.connectionBlocked && (arg130.label = "此处无匹配连接面"));
        let local366 =
          local361.base && arg123 === "profile"
            ? fn29(arg130.point, arg130)
            : (local365?.point || arg130.point).clone();
        if (((local361.last = local366), local357)) {
          local361.base ||
            ((local361.faceSnap = local365),
            local365 &&
            local365.kind === "face" &&
            local365.faceAxis !== 2 &&
            arg124
              ? ((arg122.viewport.previewProfileDefinition = arg124),
                (arg122.viewport.previewProfileEntity = {
                  id: "preview-hover",
                  type: "component",
                  componentId: arg124.id,
                  position: local365.point.toArray(),
                  quaternion: fn25(local365.quaternion).toArray(),
                  length: 10,
                }))
              : arg122.viewport.previewProfileEntity?.id === "preview-hover" &&
                ((arg122.viewport.previewProfileEntity = null),
                (arg122.viewport.previewProfileDefinition = null)));
          let local367 = local361.base
            ? fn30(local361.previewBase || local361.base, local366)
            : null;
          local367 &&
            !local361.preventCommit &&
            (local361.faceSnap = {
              point: local367.point,
              label: local367.reason,
            });
          let local368 = local365?.quaternion
            ? fn25(local365.quaternion)
            : fn25(new THREE_2.Quaternion());
          (local357.show(
            local366,
            local361.direction ||
              local365?.normal ||
              new THREE_2.Vector3(0, 0, 1),
            local361.connectionBlocked ||
              local361.preventCommit ||
              local367?.state === "invalid"
              ? "invalid"
              : local365 || local367?.state === "valid"
                ? "valid"
                : "none",
            local361.profileQuaternion || local368,
            !!local361.base || !!local365,
          ),
            local357.showTarget(local361.base ? [] : local361.targetCorners),
            local357.showPair(local365?.cornerPairs));
        }
        local361.base &&
          (arg123 === "profile"
            ? arg122.viewport.previewComponent(
                arg124,
                local361.previewBase || local361.base,
                local366,
                local361.profileQuaternion,
              )
            : arg122.viewport.previewLine(local361.base, local366),
          arg122.ui.setMeasure(local361.base.distanceTo(local366).toFixed(2)));
      },
      value(arg132) {
        if (!local361.base) throw Error("请先选择起点");
        if (arg123 === "panel" && arg132.includes(",")) {
          let [local369, local370] = arg132.split(",").map(export_c);
          fn31(
            local361.base
              .clone()
              .add(new THREE_2.Vector3(local369, local370, 0)),
          );
        } else {
          if (arg123 === "profile") {
            let local371 = fn12(arg132, arg124?.maxLength || 1000000),
              local372 = fn29(fn16(local361, local371, arg122), {
                kind: "numeric",
                length: local371,
              });
            if (local361.preventCommit)
              throw Error(
                local361.faceSnap?.label || "此端面沿所选方向无法形成接触",
              );
            fn31(local372);
          } else fn31(fn16(local361, export_c(arg132), arg122));
        }
      },
      cancel() {
        ((local361.coplanarTargetId = null),
          (local361.snapFeedback = null),
          arg122.viewport.clearProfileSnapFeedback(),
          arg122.viewport.clearPreview(),
          local357?.clear());
      },
      deactivate() {
        ((local361.coplanarTargetId = null),
          (local361.snapFeedback = null),
          arg122.viewport.clearProfileSnapFeedback(),
          local357?.clear());
      },
      suspend() {
        ((local361.snapFeedback = null),
          arg122.viewport.clearProfileSnapFeedback(),
          local357?.clear(false));
      },
    };
  function fn26(arg133) {
    let local373 = local361.startContact,
      local374 = arg122.doc.state.entities.find(
        (arg134) => arg134.id === local373.targetId,
      ),
      local375 = arg122.doc.state.definitions[local374?.componentId];
    if (!local374 || local374.hidden || local375?.kind !== "profile")
      return null;
    let local376 = new THREE_2.Quaternion(...local374.quaternion),
      local377 = new THREE_2.Vector3(
        0,
        0,
        local373.targetEnd ? 1 : -1,
      ).applyQuaternion(local376),
      local378 = arg133.dot(local377);
    if (local378 > 0.9999) {
      let local383 = new THREE_2.Vector3(
        0,
        0,
        local373.targetEnd ? local374.length : 0,
      )
        .applyQuaternion(local376)
        .add(new THREE_2.Vector3(...local374.position));
      return geometryCore_j(
        local374,
        local375,
        arg124,
        local383,
        local377,
        arg133,
      );
    }
    if (Math.abs(local378) > 0.0001) return null;
    let local379 = arg133.clone().applyQuaternion(local376.clone().invert()),
      local380 =
        Math.abs(local379.x) > 0.9999
          ? 0
          : Math.abs(local379.y) > 0.9999
            ? 1
            : -1;
    if (local380 < 0) return null;
    let local381 = local375.bounds || local375.meshData?.bounds;
    if (!local381) return null;
    let local382 = new THREE_2.Vector3(
      0,
      0,
      local373.targetEnd ? local374.length : 0,
    );
    return (
      local382.setComponent(
        local380,
        local379.getComponent(local380) > 0
          ? local381.min[local380]
          : local381.max[local380],
      ),
      local382.setComponent(
        1 - local380,
        (local381.min[1 - local380] + local381.max[1 - local380]) / 2,
      ),
      geometryCore_k(
        local374,
        local375,
        arg124,
        local382
          .applyQuaternion(local376)
          .add(new THREE_2.Vector3(...local374.position)),
        arg133,
      )
    );
  }
  function fn27(arg135) {
    if (arg123 !== "profile" || !arg122.input.snap)
      return ((local361.targetCornerTargetId = null), null);
    let local384 = arg122.input.axis
      ? new THREE_2.Vector3(...arg122.input.axis)
      : null;
    if (arg135?.kind === "profile-midpoint" && arg135.id && arg135.normal) {
      local361.targetCornerTargetId = null;
      let local386 = arg122.doc.state.entities.find(
          (arg136) => arg136.id === arg135.id,
        ),
        local387 = arg122.doc.state.definitions[local386?.componentId];
      if (local387?.kind === "profile")
        return geometryCore_j(
          local386,
          local387,
          arg124,
          arg135.point,
          arg135.normal,
          local384,
          arg122.viewport.style?.settings.profileSnapDistance ?? 10,
        );
    }
    if (arg125) local361.targetCorners = [];
    else {
      let local388 = local384 || new THREE_2.Vector3(0, 0, 1),
        local389 = new THREE_2.Quaternion().setFromUnitVectors(
          new THREE_2.Vector3(0, 0, 1),
          local388.clone().normalize(),
        ),
        local390 = arg122.viewport.style?.settings.profileSnapDistance ?? 10,
        local391 = local389.clone(),
        local392 = local357.originAt(arg135.point, local391),
        local393 = geometryCore_l(
          arg122.viewport,
          arg124,
          local392,
          local391,
          local357.corner,
          local388,
          arg122.input.pointer.x,
          arg122.input.pointer.y,
          local390,
        );
      if (
        (local393.targetId !== local361.targetCornerTargetId &&
          ((local357.corner = null),
          (local361.targetCornerTargetId = local393.targetId),
          (local392 = local357.originAt(arg135.point, local391)),
          (local393 = geometryCore_l(
            arg122.viewport,
            arg124,
            local392,
            local391,
            local357.corner,
            local388,
            arg122.input.pointer.x,
            arg122.input.pointer.y,
            local390,
          ))),
        (local361.targetCorners = local393.targetCorners),
        local393.joint)
      )
        return local393.joint;
      for (let local394 = 1; local394 < 4; local394++)
        if (
          ((local391 = local389
            .clone()
            .multiply(
              new THREE_2.Quaternion().setFromAxisAngle(
                new THREE_2.Vector3(0, 0, 1),
                (local394 * Math.PI) / 2,
              ),
            )),
          (local392 = local357.originAt(arg135.point, local391)),
          (local393 = geometryCore_l(
            arg122.viewport,
            arg124,
            local392,
            local391,
            local357.corner,
            local388,
            arg122.input.pointer.x,
            arg122.input.pointer.y,
            local390,
          )),
          local393.joint)
        )
          return (
            (local361.targetCorners = local393.targetCorners),
            local393.joint
          );
    }
    let local385 = geometryCore_n(
      arg122.viewport,
      arg124,
      arg122.input.pointer.x,
      arg122.input.pointer.y,
      local384,
    );
    if (local385) return local385;
    if (!arg125 && arg135?.point) {
      let local395 = (local384 || new THREE_2.Vector3(0, 0, 1))
          .clone()
          .normalize(),
        local396 = new THREE_2.Quaternion().setFromUnitVectors(
          new THREE_2.Vector3(0, 0, 1),
          local395,
        ),
        local397 = arg122.viewport.style?.settings.profileSnapDistance ?? 10,
        local398 = arg124.bounds || arg124.meshData?.bounds;
      if (local398) {
        let local399 = null;
        for (let local400 of arg122.doc.state.entities) {
          if (local400.hidden || !Number.isFinite(local400.length)) continue;
          let local401 = arg122.doc.state.definitions[local400.componentId];
          if (local401?.kind !== "profile") continue;
          let local402 = local401.bounds || local401.meshData?.bounds;
          if (!local402) continue;
          let local403 = new THREE_2.Quaternion(...local400.quaternion),
            local404 = new THREE_2.Vector3(0, 0, 1).applyQuaternion(local403);
          if (Math.abs(local404.dot(local395)) < 0.999) continue;
          let local405 = new THREE_2.Vector3(...local400.position),
            local406 = local403.clone().invert(),
            local407 =
              local404.dot(local395) > 0
                ? local403.clone()
                : local403
                    .clone()
                    .multiply(
                      new THREE_2.Quaternion().setFromAxisAngle(
                        new THREE_2.Vector3(1, 0, 0),
                        Math.PI,
                      ),
                    ),
            local408 = local357
              .originAt(arg135.point, local407)
              .clone()
              .sub(local405)
              .applyQuaternion(local406);
          if (local408.z < -local397 || local408.z > local400.length + local397)
            continue;
          let local409 = (local398.max[0] - local398.min[0]) / 2,
            local410 = (local398.max[1] - local398.min[1]) / 2,
            local411 = (local398.min[0] + local398.max[0]) / 2,
            local412 = (local398.min[1] + local398.max[1]) / 2,
            local413 = (local402.min[0] + local402.max[0]) / 2,
            local414 = (local402.min[1] + local402.max[1]) / 2,
            local415 = [
              {
                k: 0,
                sign: 1,
                targetX: local402.max[0] + local409 - local411,
                targetY: local414 - local412,
              },
              {
                k: 0,
                sign: -1,
                targetX: local402.min[0] - local409 - local411,
                targetY: local414 - local412,
              },
              {
                k: 1,
                sign: 1,
                targetX: local413 - local411,
                targetY: local402.max[1] + local410 - local412,
              },
              {
                k: 1,
                sign: -1,
                targetX: local413 - local411,
                targetY: local402.min[1] - local410 - local412,
              },
            ];
          for (let local416 of local415) {
            let local417 = local416.targetX - local408.x,
              local418 = local416.targetY - local408.y,
              local419 =
                local416.k === 0 ? Math.abs(local417) : Math.abs(local418),
              local420 =
                local416.k === 0 ? Math.abs(local418) : Math.abs(local417);
            if (
              local419 > local397 ||
              local420 > local397 + Math.max(local409, local410)
            )
              continue;
            let local421 = local408.clone();
            (local416.k === 0
              ? ((local421.x = local416.targetX),
                Math.abs(local418) <= local397
                  ? (local421.y = local416.targetY)
                  : (local421.y = Math.round(local421.y * 2) / 2))
              : ((local421.y = local416.targetY),
                Math.abs(local417) <= local397
                  ? (local421.x = local416.targetX)
                  : (local421.x = Math.round(local421.x * 2) / 2)),
              Math.abs(local421.z) <= local397
                ? (local421.z = 0)
                : Math.abs(local421.z - local400.length) <= local397
                  ? (local421.z = local400.length)
                  : (local421.z = Math.round(local421.z * 2) / 2));
            let local422 = local419 + local420 * 0.25;
            if (!local399 || local422 < local399.score) {
              let local423 = local421.applyQuaternion(local403).add(local405);
              local399 = {
                score: local422,
                point: local423,
                quaternion: local407,
                normal: local395.clone(),
                id: local400.id,
                kind: "parallel-side",
                label: "并排侧面贴合",
                marker: true,
              };
            }
          }
        }
        if (local399) return local399;
      }
    }
    return null;
  }
  function fn28(arg137) {
    ((local361.preventCommit = false),
      (local361.snapFeedback = null),
      (local361.targetCorners = []));
    let local424 = fn27(arg137);
    return local424
      ? local424.kind === "end-side-start"
        ? ((local361.snapFeedback = local424), local424)
        : (local424.faceAxis === 2 &&
            (local361.snapFeedback = {
              alignmentKind: "end",
              targetId: local424.id,
              neighborId: local424.id,
              neighborEnd: local424.faceSign > 0 ? 1 : 0,
            }),
          local424)
      : null;
  }
  function fn29(arg138, arg139 = null) {
    local361.preventCommit = false;
    let local425 = arg122.input.axis,
      local426 =
        local361.startContact?.joint.normal || local361.startConnection?.normal,
      local427 = local425 || local426?.toArray(),
      local428 =
        !local427 && !arg125 && arg139?.kind !== "numeric"
          ? fn18(arg122, local361.base)
          : null,
      local429 =
        arg139?.kind === "numeric"
          ? local361.base
              .clone()
              .addScaledVector(fn15(local361, arg122), arg139.length)
          : local428 || arg138,
      local430 = arg125
        ? {
            point: local429.clone(),
            direction: local429.clone().sub(local361.base).normalize(),
          }
        : fn14(local361.base, local429, local427);
    if (local361.startContact) {
      let local446 = fn26(local430.direction);
      if (!local446)
        return (
          (local361.preventCommit = true),
          (local361.faceSnap = {
            label: "此端面沿所选方向无法形成真实接触",
          }),
          (local361.previewBase = local361.base.clone()),
          local361.base.clone()
        );
      ((local361.startConnection = local446),
        (local361.base = local446.point.clone()),
        (local361.anchorIsOrigin = true),
        (local361.profileQuaternion = local446.quaternion.clone()));
      let local447 =
        arg139?.kind === "numeric"
          ? local361.base
              .clone()
              .addScaledVector(local430.direction, arg139.length)
          : arg138;
      local430 = fn14(local361.base, local447, local430.direction.toArray());
    } else
      local361.startConnection &&
        local430.direction.dot(local361.startConnection.normal) < 0 &&
        (local430.point.copy(local361.base),
        local430.direction.copy(local361.startConnection.normal));
    if (((local361.direction = local430.direction), local361.startContact)) {
      let local448 = local430.direction.toArray(),
        local449 = local448.findIndex((arg140) => Math.abs(arg140) > 0.9999),
        local450 = "" + (local448[local449] < 0 ? "-" : "+") + "XYZ"[local449];
      local361.axisLabel !== local450 &&
        ((local361.axisLabel = local450),
        arg122.ui.toolChanged?.(
          "profile",
          local361.hint + " · 当前 " + local450,
        ));
    }
    if (local430.direction.lengthSq() < 0.5)
      return (
        (local361.previewBase = local361.base.clone()),
        local361.base.clone()
      );
    let local431 =
        local361.freeCornerJoint &&
        local430.direction.dot(local361.freeCornerJoint.normal) > 0.9999
          ? local361.freeCornerJoint.quaternion
          : null,
      local432 =
        local361.startConnection?.quaternion ||
        local431 ||
        new THREE_2.Quaternion().setFromUnitVectors(
          new THREE_2.Vector3(0, 0, 1),
          local430.direction,
        ),
      local433 = fn25(local432),
      local434 = local361.anchorIsOrigin
        ? local361.base
        : local357.originAt(local361.base, local433),
      local435 = local434
        .clone()
        .addScaledVector(
          local430.direction,
          local361.base.distanceTo(local430.point),
        ),
      local436 =
        arg122.input.snap && !arg125 && arg139?.kind !== "numeric"
          ? geometryCore_o(
              arg122.viewport,
              arg124,
              local434,
              local435,
              arg122.viewport.style?.settings.profileSnapDistance ?? 10,
              !!local361.startConnection,
            )
          : null;
    (local436 &&
      local361.startConnection &&
      local436.quaternion.angleTo(local361.startConnection.quaternion) >
        0.00001 &&
      (local436 = null),
      (local361.previewBase = local436?.base || local434),
      (local361.profileQuaternion = local436?.quaternion || local433),
      (local361.faceSnap = local436),
      (local361.snapFeedback = null));
    let local437 = local436?.point || local435,
      local438 = null,
      local439 =
        local361.profileQuaternion ||
        new THREE_2.Quaternion().setFromUnitVectors(
          new THREE_2.Vector3(0, 0, 1),
          local430.direction,
        ),
      local440 = profileClearance_computeProfileEndClearance(
        arg122.doc.state,
        {
          id: "preview-draw",
          position: local361.previewBase.toArray(),
          quaternion: local439.toArray(),
          length: 0,
        },
        arg124,
        1,
        local361.startConnection ? [local361.startConnection.id] : [],
      ),
      local441 = false;
    if (
      (Number.isFinite(local440) &&
        local437.distanceTo(local361.previewBase) > local440 + 0.0001 &&
        ((local437 = local361.previewBase
          .clone()
          .addScaledVector(local430.direction, local440)),
        (local441 = true)),
      arg122.input.snap &&
        arg139?.kind !== "numeric" &&
        local437.distanceTo(local361.previewBase) > 0.1)
    ) {
      let local451 =
          local361.profileQuaternion ||
          new THREE_2.Quaternion().setFromUnitVectors(
            new THREE_2.Vector3(0, 0, 1),
            local430.direction,
          ),
        local452 = {
          id: "preview",
          type: "component",
          componentId: arg124.id,
          position: local361.previewBase.toArray(),
          quaternion: local451.toArray(),
          length: local437.distanceTo(local361.previewBase),
        },
        local453 = {
          ...arg122.doc.state,
          definitions: {
            ...arg122.doc.state.definitions,
            [arg124.id]: arg124,
          },
        };
      ((local438 = profileSection_findCoplanarJoint(local453, {
        source: local452,
        ends: [1],
        axis: local430.direction,
        referenceId: arg139?.id || local436?.id || null,
        referencePoint: arg139?.point || null,
        linkSeedId: local361.startConnection?.id || null,
        previousTargetId: local361.coplanarTargetId,
        excludeIds: local361.startConnection
          ? [local361.startConnection.id]
          : [],
        tolerance: arg122.viewport.style?.settings.profileSnapDistance ?? 10,
      })),
        local438 &&
        (!Number.isFinite(local440) ||
          local437
            .clone()
            .add(local438.delta)
            .distanceTo(local361.previewBase) <=
            local440 + 0.0001)
          ? (local437 = local437.clone().add(local438.delta))
          : (local438 = null));
    }
    let local442 = Math.min(arg124?.maxLength || 1000000, 1000000),
      local443 = local437.distanceTo(local361.previewBase);
    if (local443 < 0.1) return local437;
    let local444 = local441
        ? Math.min(local442, Math.round(local443 * 1000) / 1000)
        : numberValidation_parseLengthMm(local443, {
            max: local442,
          }),
      local445 = local361.previewBase
        .clone()
        .addScaledVector(local430.direction, local444);
    return !(local445.distanceTo(local437) <= 0.001) && (local436 || local438)
      ? ((local361.previewBase = local434),
        (local361.profileQuaternion = local433),
        (local361.faceSnap = null),
        (local361.snapFeedback = null),
        (local361.coplanarTargetId = null),
        local434.clone().addScaledVector(
          local430.direction,
          numberValidation_parseLengthMm(
            local361.base.distanceTo(local430.point),
            {
              max: local442,
            },
          ),
        ))
      : ((local361.coplanarTargetId = local438?.targetId || null),
        local441
          ? (local361.faceSnap = {
              point: local445,
              label: "端面齐平，已止停",
              marker: true,
            })
          : local438 &&
            ((local361.snapFeedback = local438),
            (local361.faceSnap = {
              point: local445,
              label: "端面齐平",
              marker: true,
            })),
        local445);
  }
  function fn30(arg141, arg142) {
    let local454 = arg141.distanceTo(arg142);
    if (local454 < 0.1)
      return {
        state: "invalid",
        point: arg142,
        reason: "长度过小",
      };
    let local455 =
      local361.profileQuaternion ||
      new THREE_2.Quaternion().setFromUnitVectors(
        new THREE_2.Vector3(0, 0, 1),
        arg142.clone().sub(arg141).normalize(),
      );
    if (
      fn15(local361, arg122).dot(
        new THREE_2.Vector3(0, 0, 1).applyQuaternion(local455),
      ) < 0.9999
    )
      return {
        state: "invalid",
        point: arg142,
        reason: "断面朝向与主轴不一致",
      };
    let local456 = {
        id: "preview",
        componentId: arg124.id,
        position: arg141.toArray(),
        quaternion: local455.toArray(),
        length: numberValidation_parseLengthMm(local454, {
          max: Math.min(arg124.maxLength || 1000000, 1000000),
        }),
      },
      local457 = arg122.viewport.style?.settings.profileSnapDistance ?? 10,
      local458 = geometryCore_v(
        arg122.doc.state,
        local456,
        arg124,
        1,
        local457,
      ),
      local459 = geometryCore_v(
        arg122.doc.state,
        local456,
        arg124,
        0,
        local457,
      );
    return local458?.state === "invalid"
      ? local458
      : local459?.state === "invalid"
        ? local459
        : local458;
  }
  function fn31(arg143) {
    arg123 === "profile" &&
      local361.previewBase &&
      (local361.base = local361.previewBase.clone());
    let local460 = local361.base.distanceTo(arg143);
    if (local460 < 0.1) throw Error("长度过小");
    let local461 =
      arg123 === "profile"
        ? numberValidation_parseLengthMm(local460, {
            max: Math.min(arg124?.maxLength || 1000000, 1000000),
          })
        : local460;
    if (arg123 === "measure") {
      (arg122.ui.message("测量距离：" + local461.toFixed(3) + " mm"),
        (local361.base = null));
      return;
    }
    let local462;
    if (arg123 === "profile") {
      if (local461 > (arg124.maxLength || 1000000))
        throw Error(
          "长度超过该型号目录中的最大长度 " + arg124.maxLength + " mm",
        );
      let local463 =
        local361.profileQuaternion?.clone() ||
        new THREE_2.Quaternion().setFromUnitVectors(
          new THREE_2.Vector3(0, 0, 1),
          arg143.clone().sub(local361.base).normalize(),
        );
      local462 = geometryCore_Wb("component", {
        name: arg124.name,
        componentId: arg124.id,
        length: local461,
        position: local361.base.toArray(),
        quaternion: local463.toArray(),
        groupId: arg122.editingGroup,
      });
    } else {
      if (arg123 === "panel") {
        let local464 = arg143.x - local361.base.x,
          local465 = arg143.y - local361.base.y;
        if (Math.abs(local464) < 0.1 || Math.abs(local465) < 0.1)
          throw Error("矩形面板需要有效的宽和深");
        local462 = geometryCore_Wb("panel", {
          name: "矩形面板",
          position: [
            Math.min(arg143.x, local361.base.x),
            Math.min(arg143.y, local361.base.y),
            local361.base.z,
          ],
          size: [Math.abs(local464), Math.abs(local465), 18],
          groupId: arg122.editingGroup,
        });
      } else
        local462 = geometryCore_Wb("line", {
          name: "线段",
          position: local361.base.toArray(),
          end: arg143.clone().sub(local361.base).toArray(),
          groupId: arg122.editingGroup,
        });
    }
    (arg122.doc.transact("绘制 " + local462.name, (arg144) => {
      (arg124 &&
        (geometryCore_Ua(arg144, arg124),
        (arg144.definitions[arg124.id] = structuredClone(arg124))),
        arg144.entities.push(local462));
    }),
      arg122.doc.select([local462.id]),
      arg122.viewport.clearPreview(),
      arg122.viewport.clearProfileSnapFeedback(),
      local357?.clear(),
      (local361.base = null),
      (local361.direction = null),
      (local361.faceSnap = null),
      (local361.snapFeedback = null),
      (local361.coplanarTargetId = null),
      (local361.startConnection = null),
      (local361.freeCornerJoint = null),
      (local361.startContact = null),
      (local361.axisLabel = null),
      (local361.previewBase = null),
      (local361.profileQuaternion = null),
      arg122.input.clearAxis());
  }
  return local361;
}
function fn20(arg145, { definition: arg146 }) {
  let local466 = null,
    local467 = null,
    local468 = 0,
    local469 = {
      preferFace: true,
      hint: "配件 90° 内角 / 槽面自动吸附 · Tab 切换 90° 朝向 · 单击放置；放置后可用 Q 旋转",
      move(arg147) {
        local467 = arg147;
        let local470 = arg145.input.snap
            ? geometryCore_m(
                arg145.viewport,
                arg145.input.pointer.x,
                arg145.input.pointer.y,
              )[0]
            : null,
          local471 = arg145.input.snap
            ? fn9(
                arg145.doc.state,
                arg146,
                local470 || arg147,
                arg145.viewport.style?.settings.profileSnapDistance ?? 10,
                local468,
              )
            : null;
        ((local469.faceSnap = local471),
          (local466 = {
            point: local471?.point || arg147.point,
            quaternion:
              local471?.quaternion ||
              new THREE_2.Quaternion().setFromAxisAngle(
                new THREE_2.Vector3(0, 0, 1),
                (local468 * Math.PI) / 2,
              ),
          }),
          arg145.viewport.previewComponent(
            arg146,
            local466.point,
            null,
            local466.quaternion,
          ));
      },
      key(arg148) {
        return arg148.key !== "Tab"
          ? false
          : (arg148.preventDefault(),
            (local468 = (local468 + (arg148.shiftKey ? 3 : 1)) % 4),
            local467 && local469.move(local467),
            true);
      },
      up(arg149) {
        local469.move(arg149);
        let local472 = geometryCore_Wb("component", {
          name: arg146.name,
          componentId: arg146.id,
          position: local466.point.toArray(),
          quaternion: local466.quaternion.toArray(),
          groupId: arg145.editingGroup,
        });
        (arg145.doc.transact("放置 " + local472.name, (arg150) => {
          (geometryCore_Ua(arg150, arg146),
            (arg150.definitions[arg146.id] = structuredClone(arg146)),
            arg150.entities.push(local472));
        }),
          arg145.doc.select([local472.id]));
      },
      cancel() {
        arg145.viewport.clearPreview();
      },
    };
  return local469;
}
function fn21(
  arg151,
  { mode: arg152 = "move", fixedAxis: arg153 = null } = {},
) {
  let fn32 = () =>
      new THREE_2.Vector3(...(arg151.input.axis || arg153 || [0, 0, 1])),
    local473 = [],
    local474 = new Set(),
    local475 = null,
    local476 = null,
    local477 = null,
    local478 = null,
    local479 = null,
    local480 = null,
    local481 = null,
    local482 = {
      axis: null,
    },
    local483 = {
      defaultValue: arg152 === "rotate" ? "90" : void 0,
      base: null,
      last: null,
      exclude: [],
      hint:
        arg152 === "move"
          ? "先选择对象，点击移动基准点，再点击目标；Ctrl 复制"
          : arg153
            ? "选择对象→中心→基准方向→目标；默认绕 X 轴，箭头键切换轴，输入角度或 Enter 转 90°"
            : "选择对象→中心→基准方向→目标；输入角度或Enter转90°；箭头键选择轴",
      get softAxis() {
        return arg152 === "move" &&
          local483.base &&
          !arg151.input.axis &&
          arg151.input.snap
          ? local482
          : ((local482.axis = null), null);
      },
      start() {
        ((local475 = null),
          (local476 = null),
          (local477 = null),
          (local479 = null),
          (local483.snapFeedback = null),
          (local482 = {
            axis: null,
          }),
          (local480 = arg151.doc.state),
          (local474 = new Set(
            arg151.doc.state.entities
              .filter(
                (arg154) =>
                  arg151.doc.selection.has(arg154.id) &&
                  !arg154.locked &&
                  !arg154.hidden,
              )
              .map((arg155) => arg155.id),
          )));
        let local484 = new Set(local474);
        for (let local485 of arg151.doc.state.connections || [])
          if (local484.has(local485.srcEntityId)) {
            for (let local486 of local485.connectorEntityIds)
              local484.add(local486);
          }
        ((local473 = arg151.doc.state.entities
          .filter((arg156) => local484.has(arg156.id))
          .map((arg157) => structuredClone(arg157))),
          (local478 =
            local473.find(
              (arg158) =>
                local474.has(arg158.id) &&
                arg151.doc.state.definitions[arg158.componentId]?.kind ===
                  "profile",
            ) || null),
          (local483.exclude = []),
          local473.length ||
            arg151.ui.message("请先选择可编辑对象，再使用工具"));
      },
      up(arg159, arg160 = {}) {
        if (!local473.length) return;
        if (!local483.base) {
          let local488 = arg152 === "move" ? fn33(arg159) : null;
          if (
            ((local483.base = (local488?.point || arg159.point).clone()),
            (local483.faceSnap = null),
            (local482 = {
              axis: null,
            }),
            (local483.duplicate = !!arg160.ctrlKey),
            (local483.exclude = local473.map((arg161) => arg161.id)),
            local488?.entity)
          )
            local478 = local488.entity;
          else {
            let local489 = arg151.viewport.hit?.(
                arg151.input.pointer?.x,
                arg151.input.pointer?.y,
              ),
              local490 = local473.find(
                (arg162) =>
                  arg162.id === local489?.object.userData.entityId &&
                  arg151.doc.state.definitions[arg162.componentId]?.kind ===
                    "profile",
              );
            local490 && (local478 = local490);
          }
          return;
        }
        let local487 =
          arg152 === "move" ? fn34(arg159.point, arg159) : fn37(arg159.point);
        if (local483.preventCommit)
          throw Error(local483.faceSnap?.label || "当前贴面轨道没有可放置位置");
        if (arg152 === "rotate" && !local483.reference) {
          if (local487.distanceTo(local483.base) < 0.001)
            throw Error("请选择离开旋转中心的基准方向");
          ((local483.reference = local487.clone().sub(local483.base)),
            (local481 = fn32()));
          return;
        }
        fn40(local487, local483.duplicate || arg160.ctrlKey);
      },
      move(arg163, arg164 = {}) {
        local483.base && arg164.ctrlKey && (local483.duplicate = true);
        let local491 = fn37(arg163.point);
        if (((local483.last = local491.clone()), !local483.base)) {
          if (arg152 === "move") {
            let local494 = fn33(arg163);
            local483.faceSnap = local494
              ? {
                  point: local494.point,
                  label: "断面角点",
                  marker: true,
                }
              : null;
          }
          return;
        }
        let local492 = arg152 === "move" ? fn34(local491, arg163) : local491,
          local493 = local492.clone().sub(local483.base);
        if (arg152 === "move") {
          if (local483.duplicate) {
            (fn35(),
              arg151.viewport.clearMovePreview?.(),
              (local476 ??= profilePlacement_e(arg151.doc.state, [
                ...local474,
              ])));
            let local495 = local476;
            ((local477 = profilePlacement_g(
              arg151,
              local495,
              new THREE_2.Vector3(...local495.anchor).add(local493),
              local477,
            )),
              arg151.viewport.highlight());
          } else {
            for (let local496 of local473)
              arg151.viewport.objects
                .get(local496.id)
                ?.position.fromArray(local496.position)
                .add(local493);
            arg151.viewport.previewMove
              ? arg151.viewport.previewMove(
                  local473.map((arg165) => arg165.id),
                  local493,
                )
              : arg151.viewport.highlight();
          }
          (arg151.viewport.previewLine(
            local483.base,
            local492,
            profilePlacement_a(local493),
            {
              preserve: !!local483.duplicate,
              dashed: true,
            },
          ),
            arg151.ui.setMeasure(local493.length().toFixed(1)));
        } else {
          let local497 = fn39(fn38(local492));
          for (let local498 of local473) {
            let local499 = modelTransforms_rotateEntityAroundPoint(
                local498,
                local497,
                local483.base,
              ),
              local500 = arg151.viewport.objects.get(local498.id);
            local500 &&
              (local500.position.fromArray(local499.position),
              local500.quaternion.fromArray(local499.quaternion));
          }
          (arg151.viewport.highlight(),
            arg151.viewport.previewLine(local483.base, local492, 2373962, {
              dashed: true,
            }),
            arg151.ui.setMeasure(fn38(local492).toFixed(1) + "°"));
        }
      },
      key(arg166) {
        return (
          arg166.key === "Control" &&
            local483.base &&
            ((local483.duplicate = true),
            local483.last &&
              local483.move(
                {
                  point: local483.last,
                },
                {
                  ctrlKey: true,
                },
              )),
          false
        );
      },
      value(arg167) {
        if (arg152 === "move" && !local483.base && local475) {
          fn36(export_d(arg167));
          return;
        }
        if (!local483.base) throw Error("请先点击基准点");
        if (arg152 === "move") {
          let local501 = fn17(local483, export_d(arg167), arg151),
            local502 = fn34(local501, {
              kind: "numeric",
            });
          if (
            local483.preventCommit ||
            (local483.snapFeedback?.blocked &&
              local502.distanceTo(local501) > 0.001)
          )
            throw Error(local483.faceSnap?.label || "当前连接位置不可放置");
          fn40(local502, local483.duplicate);
        } else {
          let local503 = Number(arg167.replace("°", ""));
          if (!Number.isFinite(local503)) throw Error("角度无效");
          fn40(local483.last || local483.base, local483.duplicate, local503);
        }
      },
      cancel() {
        if (local483.base && arg151.doc.state === local480) {
          fn35();
          for (let local504 of arg151.viewport.selectionBoxes || [])
            local504.update();
        }
        ((local475 = null),
          (local476 = null),
          (local477 = null),
          (local479 = null),
          (local483.snapFeedback = null),
          (local482 = {
            axis: null,
          }),
          (local483.base = null),
          (local483.reference = null),
          arg151.viewport.clearPreview(),
          arg151.viewport.clearProfileSnapFeedback?.(),
          arg151.viewport.clearMovePreview?.());
      },
      suspend() {
        (arg151.viewport.clearPreview(),
          arg151.viewport.clearProfileSnapFeedback(),
          arg151.viewport.clearMovePreview?.(),
          local483.duplicate && fn35());
      },
      resume() {
        local483.base &&
          local483.last &&
          local483.move({
            point: local483.last,
          });
      },
    };
  function fn33(arg168) {
    if (arg152 !== "move" || !arg151.input.snap || !local473.length)
      return null;
    let local505 = local473.filter(
      (arg169) =>
        local474.has(arg169.id) &&
        arg151.doc.state.definitions[arg169.componentId]?.kind === "profile",
    );
    if (!local505.length) return null;
    let local506 = arg151.viewport,
      local507 = arg151.input?.pointer,
      local508 =
        local506?.hit && local507
          ? local506.hit(local507.x, local507.y)?.object?.userData?.entityId
          : arg168?.id || null,
      local509 = local505.find((arg170) => arg170.id === local508) || null,
      local510 = local509 ? [local509] : local505;
    if (local506?.project && local507) {
      let local511 = null,
        local512 = 1 / 0;
      for (let local513 of local510) {
        let local514 = arg151.doc.state.definitions[local513.componentId];
        for (let local515 of [0, 1])
          for (let local516 of geometryCore_P(local513, local514, local515)) {
            let local517 = local506.project(local516);
            if (!local517) continue;
            let local518 = Math.hypot(
              local517.x - local507.x,
              local517.y - local507.y,
            );
            local518 < local512 &&
              ((local512 = local518),
              (local511 = {
                point: local516,
                entity: local513,
              }));
          }
      }
      return local511 && (local509 || local512 <= 28) ? local511 : null;
    }
    if (local509 && arg168?.point) {
      let local519 = arg151.doc.state.definitions[local509.componentId],
        local520 = null,
        local521 = 1 / 0;
      for (let local522 of [0, 1])
        for (let local523 of geometryCore_P(local509, local519, local522)) {
          let local524 = local523.distanceTo(arg168.point);
          local524 < local521 &&
            ((local521 = local524),
            (local520 = {
              point: local523,
              entity: local509,
            }));
        }
      return local520;
    }
    return null;
  }
  function fn34(arg171, arg172 = null) {
    if (arg151.input.axis) {
      let local528 = new THREE_2.Vector3(...arg151.input.axis).normalize();
      arg171 = local483.base
        .clone()
        .addScaledVector(
          local528,
          arg171.clone().sub(local483.base).dot(local528),
        );
    }
    if (!arg151.input.snap)
      return (
        (local479 = null),
        (local483.faceSnap = null),
        (local483.snapFeedback = null),
        (local483.preventCommit = false),
        arg171
      );
    if (!local478) {
      if (
        ((local479 = null),
        (local483.snapFeedback = null),
        (local483.preventCommit = false),
        arg172?.kind === "numeric")
      )
        return ((local483.faceSnap = null), arg171);
      let local529 = arg171.clone().sub(local483.base),
        local530 = fn11(arg151.doc.state, local473, local529, {
          excludeIds: local483.exclude,
          tolerance: arg151.viewport.style?.settings.profileSnapDistance ?? 10,
          axisLock: arg151.input.axis,
        }),
        local531 = local530 ? local530.delta.clone() : local529.clone(),
        local532 = local530?.snappedAxes || [false, false, false];
      if (
        (local530
          ? (local483.faceSnap = {
              point: local530.snapPoint || local483.base.clone().add(local531),
              label: local530.reason,
              marker: true,
            })
          : (local483.faceSnap = null),
        !arg172 || ["plane", "grid", "axis", "soft-axis"].includes(arg172.kind))
      ) {
        let local533 = local473[0]?.position
          ? new THREE_2.Vector3(...local473[0].position)
          : null;
        for (let local534 = 0; local534 < 3; local534++) {
          if (
            local532[local534] ||
            (arg151.input.axis && Math.abs(arg151.input.axis[local534]) < 0.5)
          )
            continue;
          let local535 = local533 ? local533.getComponent(local534) : 0,
            local536 =
              Math.round((local535 + local531.getComponent(local534)) * 2) / 2;
          local531.setComponent(local534, local536 - local535);
        }
      }
      return local483.base.clone().add(local531);
    }
    let local525 = arg171.clone().sub(local483.base),
      local526 = profilePlacement_c(arg151.doc.state, local478, local525, {
        grab: local483.base,
        reference: arg172,
        excludeIds: local483.exclude,
        tolerance: arg151.viewport.style?.settings.profileSnapDistance ?? 10,
        axisLock: arg151.input.axis,
        faceSlide: false,
        previousCoplanarTargetId: local479,
      });
    ((local479 =
      local526.feedback?.kind === "coplanar"
        ? local526.feedback.targetId
        : null),
      (local483.snapFeedback = local526.feedback || null),
      (local483.preventCommit = !!local526.preventCommit),
      (local483.faceSnap = local526.reason
        ? {
            point:
              local526.snapPoint || local483.base.clone().add(local526.delta),
            label: local526.reason,
            marker: !!local526.snapPoint,
          }
        : null));
    let local527 = local526.delta.clone();
    if (
      !arg172 ||
      ["plane", "grid", "axis", "soft-axis"].includes(arg172.kind)
    ) {
      let local537 = local478?.position;
      for (let local538 = 0; local538 < 3; local538++) {
        if (
          (arg151.input.axis && Math.abs(arg151.input.axis[local538]) < 0.5) ||
          (!!local526.reason &&
            (local526.kind === "midpoint" ||
              local526.kind === "coplanar" ||
              local526.kind === "aligned" ||
              Math.abs(
                local527.getComponent(local538) -
                  local525.getComponent(local538),
              ) > 0.0001))
        )
          continue;
        let local539 = local537 ? local537[local538] : 0;
        local527.setComponent(
          local538,
          Math.round((local539 + local527.getComponent(local538)) * 2) / 2 -
            local539,
        );
      }
    }
    return local483.base.clone().add(local527);
  }
  function fn35() {
    for (let local540 of local473) {
      let local541 = arg151.viewport.objects.get(local540.id);
      local541 &&
        (local541.position.fromArray(local540.position),
        local541.quaternion.fromArray(local540.quaternion),
        local541.updateMatrixWorld?.(true));
    }
  }
  function fn36(arg173) {
    if (
      arg151.doc.state !== local475.stateRef ||
      local475.ids.length !== arg151.doc.selection.size ||
      local475.ids.some((arg174) => !arg151.doc.selection.has(arg174))
    )
      throw ((local475 = null), Error("对象已变化，请重新移动"));
    let local542 = local475.direction.clone().multiplyScalar(arg173);
    (arg151.doc.transactEntities("修正移动距离", (arg175) => {
      for (let local543 of local475.entries) {
        let local544 = arg175.entities.find(
          (arg176) => arg176.id === local543.id,
        );
        if (!local544) throw Error("移动对象已不存在");
        ((local544.position = new THREE_2.Vector3(...local543.position)
          .add(local542)
          .toArray()),
          local543.endpoints &&
            local544.endpoints.forEach(
              (arg177, arg178) =>
                (arg177.point = new THREE_2.Vector3(
                  ...local543.endpoints[arg178],
                )
                  .add(local542)
                  .toArray()),
            ));
      }
    }),
      (local475.stateRef = arg151.doc.state),
      (local480 = arg151.doc.state),
      (local473 = arg151.doc.state.entities
        .filter((arg179) => local474.has(arg179.id))
        .map((arg180) => structuredClone(arg180))),
      arg151.ui.setMeasure(arg173.toFixed(1)));
  }
  function fn37(arg181) {
    if (
      arg152 !== "rotate" ||
      !local483.base ||
      !arg151.viewport.setRay ||
      !arg151.input.pointer
    )
      return arg181;
    let local545 = fn32();
    return (
      local483.reference &&
        local481 &&
        local481.angleTo(local545) > 0.000001 &&
        (local483.reference.projectOnPlane(local545),
        local483.reference.lengthSq() < 1e-8 &&
          ((local483.reference = null),
          arg151.ui.message("旋转轴已改变，请重新选基准方向或输入角度")),
        (local481 = local545)),
      arg151.viewport.setRay(arg151.input.pointer.x, arg151.input.pointer.y),
      arg151.viewport.ray.ray.intersectPlane(
        new THREE_2.Plane().setFromNormalAndCoplanarPoint(
          local545,
          local483.base,
        ),
        new THREE_2.Vector3(),
      ) || arg181
    );
  }
  function fn38(arg182) {
    return local483.reference
      ? THREE_2.MathUtils.radToDeg(
          modelTransforms_signedAngleAroundAxis(
            local483.reference,
            arg182.clone().sub(local483.base),
            fn32(),
          ),
        )
      : 0;
  }
  function fn39(arg183) {
    return new THREE_2.Quaternion().setFromAxisAngle(
      fn32(),
      THREE_2.MathUtils.degToRad(arg183),
    );
  }
  function fn40(arg184, arg185, arg186) {
    let local546 = arg184.clone().sub(local483.base),
      local547 = new THREE_2.Quaternion().setFromAxisAngle(
        fn32(),
        THREE_2.MathUtils.degToRad(arg186 ?? fn38(arg184)),
      ),
      local548 = [];
    if (((local475 = null), arg152 === "move" && arg185)) {
      let local556 = profilePlacement_e(arg151.doc.state, [...local474]),
        local557 = profilePlacement_f(
          local556,
          new THREE_2.Vector3(...local556.anchor).add(local546),
        );
      (profilePlacement_h(arg151, local556, local557, "复制对象"),
        local548.push(...local557.entities.map((arg187) => arg187.id)),
        (local548.length !== arg151.doc.selection.size ||
          local548.some((arg188) => !arg151.doc.selection.has(arg188))) &&
          arg151.doc.select(local548),
        local546.lengthSq() > 1e-12 &&
          (local475 = {
            stateRef: arg151.doc.state,
            ids: local548,
            entries: local557.entities.map((arg189, arg190) => ({
              id: arg189.id,
              position: [...local556.entities[arg190].position],
              endpoints: local556.entities[arg190].endpoints?.map((arg191) => [
                ...arg191.point,
              ]),
            })),
            direction: local546.clone().normalize(),
          }),
        (local483.base = null),
        (local483.reference = null),
        (local483.duplicate = false),
        (local483.snapFeedback = null),
        (local476 = null),
        (local477 = null),
        (local479 = null),
        (local482 = {
          axis: null,
        }),
        arg151.viewport.clearPreview(),
        (local480 = arg151.doc.state),
        (local473 = arg151.doc.state.entities
          .filter((arg192) => local548.includes(arg192.id))
          .map((arg193) => structuredClone(arg193))),
        (local474 = new Set(local548)),
        (local483.exclude = []),
        arg151.input.clearAxis());
      return;
    }
    let local549 = new Map(),
      local550 = new Set(local474);
    if (arg185) {
      for (let local558 of geometryCore_gb(arg151.doc.state, local473))
        for (let local559 of local558.connectorEntityIds)
          local550.add(local559);
    }
    let local551 = arg185
        ? local473.filter((arg194) => local550.has(arg194.id))
        : local473,
      local552 = new Map(
        arg185
          ? local551.map((arg195) => [arg195.id, crypto.randomUUID()])
          : [],
      ),
      local553 = arg185
        ? geometryCore_hb(geometryCore_gb(arg151.doc.state, local551), local552)
        : [],
      local554 = arg185
        ? geometryCore_ib(arg151.doc.state.assemblyNodes, local553, local552)
        : [],
      local555 = new Map(
        local553.map(({ sourceId: arg196, record: arg197 }) => [
          arg196,
          arg197.id,
        ]),
      );
    (arg151.doc[arg185 ? "transact" : "transactEntities"](
      arg185 ? "复制对象" : arg152 === "move" ? "移动对象" : "旋转对象",
      (arg198) => {
        for (let local560 of local551) {
          let local561 = structuredClone(local560);
          if (
            (arg185 &&
              ((local561.id = local552.get(local560.id)),
              local561.groupId &&
                (local549.has(local561.groupId) ||
                  local549.set(local561.groupId, crypto.randomUUID()),
                (local561.groupId = local549.get(local561.groupId)))),
            arg152 === "move")
          )
            ((local561.position = new THREE_2.Vector3(...local560.position)
              .add(local546)
              .toArray()),
              local561.endpoints &&
                local561.endpoints.forEach(
                  (arg199) =>
                    (arg199.point = new THREE_2.Vector3(...arg199.point)
                      .add(local546)
                      .toArray()),
                ));
          else {
            let local562 = local561.id,
              local563 = local561.groupId;
            Object.assign(
              local561,
              modelTransforms_rotateEntityAroundPoint(
                local560,
                local547,
                local483.base,
              ),
              {
                id: local562,
                groupId: local563,
              },
            );
          }
          (arg185 &&
            local561.connectionId &&
            (local555.has(local561.connectionId)
              ? (local561.connectionId = local555.get(local561.connectionId))
              : (delete local561.connectionId, delete local561.connectionRole)),
            arg185
              ? arg198.entities.push(local561)
              : Object.assign(
                  arg198.entities.find((arg200) => arg200.id === local560.id),
                  local561,
                ),
            local548.push(local561.id));
        }
        arg185 &&
          (arg198.connections.push(
            ...local553.map(({ record: arg201 }) => arg201),
          ),
          arg198.assemblyNodes.push(...local554));
      },
    ),
      (local548.length !== arg151.doc.selection.size ||
        local548.some((arg202) => !arg151.doc.selection.has(arg202))) &&
        arg151.doc.select(local548),
      arg152 === "move" &&
        local546.lengthSq() > 1e-12 &&
        (local475 = {
          stateRef: arg151.doc.state,
          ids: local548,
          entries: local551.map((arg203) => ({
            id: arg185 ? local552.get(arg203.id) : arg203.id,
            position: [...arg203.position],
            endpoints: arg203.endpoints?.map((arg204) => [...arg204.point]),
          })),
          direction: local546.clone().normalize(),
        }),
      (local483.base = null),
      (local483.reference = null),
      (local483.duplicate = false),
      (local483.snapFeedback = null),
      (local476 = null),
      (local479 = null),
      (local482 = {
        axis: null,
      }),
      arg151.viewport.clearPreview(),
      (local480 = arg151.doc.state),
      (local473 = arg151.doc.state.entities
        .filter((arg205) => local548.includes(arg205.id))
        .map((arg206) => structuredClone(arg206))),
      (local474 = new Set(local548)),
      (local483.exclude = []),
      arg151.input.clearAxis());
  }
  return local483;
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
};
