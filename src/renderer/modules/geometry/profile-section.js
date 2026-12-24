// 模块：profile-section
// 职责：型材截面与包围盒 helper
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  i as geometryCore_i,
  u as geometryCore_u,
  v as geometryCore_v,
} from "./geometry-core.js";
import * as THREE from "three";
var getDefinitionBounds = (arg1) => arg1?.bounds || arg1?.meshData?.bounds,
  axisUnitVector = (arg2) => new THREE.Vector3().setComponent(arg2, 1),
  toWorldPoint = (arg3, arg4) =>
    arg4
      .applyQuaternion(new THREE.Quaternion(...arg3.quaternion))
      .add(new THREE.Vector3(...arg3.position)),
  contactGraphCache = new WeakMap();
function collectLinkedProfiles(arg5, arg6) {
  let local1 = contactGraphCache.get(arg5);
  if (!local1) {
    local1 = new Map();
    let local4 = arg5.entities.filter(
      (arg7) =>
        !arg7.hidden && arg5.definitions[arg7.componentId]?.kind === "profile",
    );
    for (let local5 of local4) local1.set(local5.id, new Set());
    for (let local6 = 0; local6 < local4.length; local6++)
      for (let local7 = local6 + 1; local7 < local4.length; local7++) {
        let local8 = local4[local6],
          local9 = local4[local7],
          local10 = arg5.definitions[local8.componentId],
          local11 = arg5.definitions[local9.componentId];
        [0, 1].some(
          (arg8) =>
            geometryCore_u(local8, local10, local9, local11, arg8, 0)?.state ===
              "valid" ||
            geometryCore_u(local9, local11, local8, local10, arg8, 0)?.state ===
              "valid",
        ) &&
          (local1.get(local8.id).add(local9.id),
          local1.get(local9.id).add(local8.id));
      }
    contactGraphCache.set(arg5, local1);
  }
  let local2 = new Set([arg6]),
    local3 = [[arg6, 0]];
  for (let [local12, local13] of local3)
    if (local13 !== 2) {
      for (let local14 of local1.get(local12) || [])
        local2.has(local14) ||
          (local2.add(local14), local3.push([local14, local13 + 1]));
    }
  return local2;
}
function collectProfileEndFaces(arg9, arg10) {
  let local15 = getDefinitionBounds(arg10),
    local16 = [];
  for (let local18 of [0, 1]) {
    let local19 = local18 ? arg9.length : 0,
      local20 = axisUnitVector(2)
        .multiplyScalar(local18 ? 1 : -1)
        .applyQuaternion(new THREE.Quaternion(...arg9.quaternion)),
      local21 = [];
    for (let local22 of [local15.min[0], local15.max[0]])
      for (let local23 of [local15.min[1], local15.max[1]])
        local21.push(
          toWorldPoint(arg9, new THREE.Vector3(local22, local23, local19)),
        );
    local16.push({
      axis: 2,
      sign: local18 ? 1 : -1,
      end: local18,
      normal: local20,
      corners: local21,
      point: toWorldPoint(
        arg9,
        new THREE.Vector3(
          (local15.min[0] + local15.max[0]) / 2,
          (local15.min[1] + local15.max[1]) / 2,
          local19,
        ),
      ),
    });
  }
  let local17 = geometryCore_i(arg10).planes;
  for (let local24 of [0, 1])
    for (let local25 of [-1, 1]) {
      if (!local17[local24 + ":" + local25]) continue;
      let local26 = local25 > 0 ? local15.max[local24] : local15.min[local24],
        local27 = 1 - local24,
        local28 = axisUnitVector(local24)
          .multiplyScalar(local25)
          .applyQuaternion(new THREE.Quaternion(...arg9.quaternion)),
        local29 = [];
      for (let local31 of [local15.min[local27], local15.max[local27]])
        for (let local32 of [0, arg9.length]) {
          let local33 = new THREE.Vector3()
            .setComponent(local24, local26)
            .setComponent(local27, local31)
            .setZ(local32);
          local29.push(toWorldPoint(arg9, local33));
        }
      let local30 = new THREE.Vector3(0, 0, arg9.length / 2)
        .setComponent(local24, local26)
        .setComponent(
          local27,
          (local15.min[local27] + local15.max[local27]) / 2,
        );
      local16.push({
        axis: local24,
        sign: local25,
        end: null,
        normal: local28,
        corners: local29,
        point: toWorldPoint(arg9, local30),
      });
    }
  return local16;
}
function distanceToEndFace(arg11, arg12) {
  let local34 = arg12.corners[0],
    local35 = arg12.corners[1].clone().sub(local34),
    local36 = arg12.corners[2].clone().sub(local34),
    local37 = arg11.clone().sub(local34),
    local38 = local35.lengthSq()
      ? local37.dot(local35) / local35.lengthSq()
      : 0,
    local39 = local36.lengthSq()
      ? local37.dot(local36) / local36.lengthSq()
      : 0;
  return local34
    .clone()
    .addScaledVector(local35, THREE.MathUtils.clamp(local38, 0, 1))
    .addScaledVector(local36, THREE.MathUtils.clamp(local39, 0, 1))
    .distanceTo(arg11);
}
function findCoplanarJoint(
  doc,
  {
    source: source_2,
    ends: ends_2 = [0, 1],
    axis: preferredAxis = null,
    referenceId: referenceId_2 = null,
    referencePoint: referencePoint_2 = null,
    linkSeedId: linkSeedId_2 = null,
    previousTargetId: previousTargetId_2 = null,
    excludeIds: excludeIds_2 = [],
    tolerance: tolerance_2 = 5,
  } = {},
) {
  let local40 = doc.definitions[source_2?.componentId],
    local41 = getDefinitionBounds(local40);
  if (
    local40?.kind !== "profile" ||
    !local41 ||
    !Number.isFinite(source_2.length)
  )
    return null;
  let local42 = collectProfileEndFaces(source_2, local40).filter(
      (arg23) => arg23.axis === 2 && ends_2.includes(arg23.end),
    ),
    local43 = new Set([...excludeIds_2, source_2.id]),
    local44 = linkSeedId_2
      ? collectLinkedProfiles(doc, linkSeedId_2)
      : new Set(),
    local45 = [];
  for (let local46 of doc.entities) {
    let local47 = doc.definitions[local46.componentId],
      local48 = getDefinitionBounds(local47);
    if (!(
      local43.has(local46.id) ||
      local46.hidden ||
      local47?.kind !== "profile" ||
      !local48
    )) {
      for (let local49 of collectProfileEndFaces(local46, local47))
        for (let local50 of local42) {
          if (Math.abs(local50.normal.dot(local49.normal)) < 0.9999) continue;
          let local51 = local50.normal,
            local52 = local49.point.clone().sub(local50.point).dot(local51),
            local53 = local46.id === previousTargetId_2 ? 7 : tolerance_2;
          if (Math.abs(local52) > local53 + 0.000001) continue;
          let local54 = preferredAxis
              ? preferredAxis.clone().normalize()
              : local51.clone(),
            local55 = local51.dot(local54);
          if (Math.abs(local55) < 0.9999) continue;
          let local56 = local54.multiplyScalar(local52 / local55),
            local57 = local50.point.clone().add(local56),
            local58 = distanceToEndFace(local57, local49),
            local59 = Math.max(
              local41.max[0] - local41.min[0],
              local41.max[1] - local41.min[1],
              local48.max[0] - local48.min[0],
              local48.max[1] - local48.min[1],
            ),
            local60 = referencePoint_2?.isVector3
              ? referencePoint_2
              : referencePoint_2
                ? new THREE.Vector3(...referencePoint_2)
                : null,
            local61 =
              local46.id === referenceId_2 &&
              local60 &&
              Math.abs(
                local60.clone().sub(local49.point).dot(local49.normal),
              ) <= tolerance_2 &&
              distanceToEndFace(local60, local49) <= tolerance_2,
            local62 =
              local49.axis === 2 &&
              (local44.has(local46.id) || local61) &&
              !geometryCore_v(doc, local46, local47, local49.end, 0);
          (local58 > local59 + tolerance_2 && !local62) ||
            local45.push({
              kind: "coplanar",
              alignmentKind: "coplanar",
              sourceId: source_2.id,
              sourceEnd: local50.end,
              targetId: local46.id,
              targetFace: {
                axis: local49.axis,
                sign: local49.sign,
                end: local49.end,
              },
              position: new THREE.Vector3(...source_2.position).add(local56),
              delta: local56,
              activePoint: local57,
              planePoint: local49.point,
              normal: local49.normal,
              referenceCorners: local49.corners,
              activeCorners: local50.corners.map((arg24) => arg24.add(local56)),
              distanceMm: local52,
              remote: local62,
              score:
                Math.abs(local52) +
                (local46.id === referenceId_2 ? -2 : 0) +
                local58 * 0.001,
            });
        }
    }
  }
  return (
    local45.sort(
      (arg25, arg26) =>
        arg25.score - arg26.score ||
        arg25.targetId.localeCompare(arg26.targetId) ||
        arg25.sourceEnd - arg26.sourceEnd,
    )[0] || null
  );
}
export { findCoplanarJoint };
