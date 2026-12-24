// 模块：polygon-extrusion
// 职责：带孔多边形挤出表面与边线生成
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { createContourFromPoints as contourGeometry_createContourFromPoints } from "./contour-geometry.js";
import { Wb as geometryCore_Wb } from "./geometry-core.js";
import { a as materialCatalog_a } from "../materials/material-catalog.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "./model-transforms.js";
import * as THREE from "three";
function collectExtrusionLoops(extrusion) {
  return [
    {
      id: "outer",
      points: extrusion.polygon,
    },
    ...(extrusion.holes || []).map((hole, holeIndex) => ({
      id: "hole:" + holeIndex,
      points: hole,
    })),
  ];
}
function buildExtrusionSegments(extrusion_2) {
  let local1 = [],
    local2 = extrusion_2.depth;
  for (let local3 of collectExtrusionLoops(extrusion_2))
    for (let local4 = 0; local4 < local3.points.length; local4++) {
      let local5 = local3.points[local4],
        local6 = local3.points[(local4 + 1) % local3.points.length],
        local7 = local3.id + ":" + local4,
        local8 =
          local3.id +
          ":" +
          ((local4 + local3.points.length - 1) % local3.points.length);
      (local1.push({
        id: local7 + ":base",
        a: [...local5, 0],
        b: [...local6, 0],
        surfaces: Math.abs(local2) < 1e-8 ? ["cap"] : ["base", local7],
      }),
        Math.abs(local2) > 1e-8 &&
          local1.push(
            {
              id: local7 + ":cap",
              a: [...local5, local2],
              b: [...local6, local2],
              surfaces: ["cap", local7],
            },
            {
              id: local7 + ":vertical",
              a: [...local5, 0],
              b: [...local5, local2],
              surfaces: [local8, local7],
            },
          ));
    }
  return local1;
}
function classifyExtrudedTriangles(profile, geometry_2) {
  let local9 = geometry_2.getAttribute("position"),
    local10 =
      geometry_2.index?.array ||
      Array.from(
        {
          length: local9.count,
        },
        (arg7, arg8) => arg8,
      ),
    local11 = collectExtrusionLoops(profile).flatMap((arg9) =>
      arg9.points.map((arg10, arg11) => ({
        id: arg9.id + ":" + arg11,
        a: arg10,
        b: arg9.points[(arg11 + 1) % arg9.points.length],
      })),
    ),
    local12 = Math.max(0.00001, Math.abs(profile.depth) * 2e-7),
    local13 = [];
  for (let local14 = 0; local14 < local10.length; local14 += 3) {
    let local15 = Array.from(local10.slice(local14, local14 + 3), (arg12) =>
      new THREE.Vector3().fromBufferAttribute(local9, arg12),
    );
    if (
      Math.abs(profile.depth) < 1e-8 ||
      local15.every((arg13) => Math.abs(arg13.z - profile.depth) < local12)
    ) {
      local13.push("cap");
      continue;
    }
    if (local15.every((arg14) => Math.abs(arg14.z) < local12)) {
      local13.push("base");
      continue;
    }
    let local16;
    for (let local17 of local11) {
      let local18 = local17.b[0] - local17.a[0],
        local19 = local17.b[1] - local17.a[1],
        local20 = Math.hypot(local18, local19),
        local21 = local15.reduce(
          (arg15, arg16) =>
            arg15 +
            Math.abs(
              local18 * (arg16.y - local17.a[1]) -
                local19 * (arg16.x - local17.a[0]),
            ) /
              local20,
          0,
        );
      (!local16 || local21 < local16.distance) &&
        (local16 = {
          id: local17.id,
          distance: local21,
        });
    }
    local13.push(local16.id);
  }
  return local13;
}
function splitGeometryBySurfaceGroups(geometry_3, surfaceIds) {
  let local22 = geometry_3.index ? geometry_3.toNonIndexed() : geometry_3,
    local23 = new Map();
  for (let local25 = 0; local25 < surfaceIds.length; local25++)
    (local23.has(surfaceIds[local25]) || local23.set(surfaceIds[local25], []),
      local23
        .get(surfaceIds[local25])
        .push(local25 * 3, local25 * 3 + 1, local25 * 3 + 2));
  let local24 = [];
  for (let [local26, local27] of local23) {
    let local28 = new THREE.BufferGeometry();
    for (let [local29, local30] of Object.entries(local22.attributes)) {
      let local31 = [];
      for (let local32 of local27)
        for (let local33 = 0; local33 < local30.itemSize; local33++)
          local31.push(local30.array[local32 * local30.itemSize + local33]);
      local28.setAttribute(
        local29,
        new THREE.Float32BufferAttribute(local31, local30.itemSize),
      );
    }
    (local28.computeBoundingBox(),
      local28.computeBoundingSphere(),
      local24.push({
        id: local26,
        geometry: local28,
      }));
  }
  return (local22 !== geometry_3 && local22.dispose(), local24);
}
function buildOpenShellFaces(shape, parentMatrix) {
  let local34 = modelTransforms_buildEntityTransformMatrix(shape, parentMatrix),
    local35 = new THREE.Matrix3().getNormalMatrix(local34),
    local36 = [],
    fn2 = (arg21, arg22, arg23, arg24) => {
      let local38 = arg21.map((arg25) =>
          new THREE.Vector3(...arg25).applyMatrix4(local34),
        ),
        local39 = arg24.clone().applyNormalMatrix(local35),
        local40 = contourGeometry_createContourFromPoints(local38);
      new THREE.Vector3(0, 0, 1)
        .applyQuaternion(new THREE.Quaternion(...local40.quaternion))
        .dot(local39) < 0 && local38.reverse();
      let local41 = contourGeometry_createContourFromPoints(local38),
        local42 = geometryCore_Wb("face", {
          ...local41,
          name: "开放壳 / " + shape.name,
          groupId: shape.groupId,
          openShell: true,
          materialId: shape.surfaceMaterials?.[arg23] || shape.materialId,
          color: shape.color,
        }),
        local43 = modelTransforms_buildEntityTransformMatrix(
          local42,
          parentMatrix,
        ),
        local44 = local43.clone().invert();
      local42.holes = arg22.map((arg26) =>
        arg26.map((arg27) => {
          let local46 = new THREE.Vector3(...arg27)
            .applyMatrix4(local34)
            .applyMatrix4(local44);
          return [local46.x, local46.y];
        }),
      );
      let local45 = new THREE.Matrix4().makeScale(
        ...(shape.scale || [1, 1, 1]).map(Math.abs),
      );
      (shape.textureMatrix &&
        local45.multiply(new THREE.Matrix4().fromArray(shape.textureMatrix)),
        (local42.textureMatrix = local45
          .multiply(local34.clone().invert())
          .multiply(local43)
          .toArray()),
        local36.push({
          id: arg23,
          entity: local42,
        }));
    },
    local37 = shape.depth < 0 ? -1 : 1;
  for (let [local47, local48, local49] of [
    ["base", 0, -local37],
    ["cap", shape.depth, local37],
  ])
    fn2(
      shape.polygon.map((arg28) => [...arg28, local48]),
      (shape.holes || []).map((arg29) =>
        arg29.map((arg30) => [...arg30, local48]),
      ),
      local47,
      new THREE.Vector3(0, 0, local49),
    );
  for (let local50 of collectExtrusionLoops(shape))
    for (let local51 = 0; local51 < local50.points.length; local51++) {
      let local52 = local50.points[local51],
        local53 = local50.points[(local51 + 1) % local50.points.length],
        local54 =
          Math.sign(materialCatalog_a(local50.points)) *
          (local50.id === "outer" ? 1 : -1),
        local55 = new THREE.Vector3(
          (local53[1] - local52[1]) * local54,
          -(local53[0] - local52[0]) * local54,
          0,
        );
      fn2(
        [
          [...local52, 0],
          [...local53, 0],
          [...local53, shape.depth],
          [...local52, shape.depth],
        ],
        [],
        local50.id + ":" + local51,
        local55,
      );
    }
  return local36;
}
export {
  buildExtrusionSegments,
  classifyExtrudedTriangles,
  splitGeometryBySurfaceGroups,
  buildOpenShellFaces,
};
