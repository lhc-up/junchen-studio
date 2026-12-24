// 模块：profile-clearance
// 职责：型材端部净空/避让距离计算
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
var CLEARANCE_EPSILON = 0.001,
  getDefinitionBounds = (arg1) => arg1?.bounds || arg1?.meshData?.bounds;
function computeProfileEndClearance(
  doc,
  profileEntity,
  definition,
  toPositiveEnd,
  excludeIds = [],
) {
  let bounds_2 = getDefinitionBounds(definition);
  if (!bounds_2 || !Number.isFinite(profileEntity?.length)) return 1 / 0;
  let excludeSet = new Set(excludeIds || []),
    entityQuaternion = new THREE.Quaternion(...profileEntity.quaternion),
    entityPosition = new THREE.Vector3(...profileEntity.position),
    worldAxis = new THREE.Vector3(0, 0, toPositiveEnd ? 1 : -1).applyQuaternion(
      entityQuaternion,
    ),
    endOffset = toPositiveEnd ? profileEntity.length : 0,
    endCorners = [];
  for (let local9 of [bounds_2.min[0], bounds_2.max[0]])
    for (let local10 of [bounds_2.min[1], bounds_2.max[1]])
      endCorners.push(
        new THREE.Vector3(local9, local10, endOffset)
          .applyQuaternion(entityQuaternion)
          .add(entityPosition),
      );
  let bestDistance = 1 / 0;
  for (let otherEntity of doc.entities || []) {
    if (
      otherEntity.id === profileEntity.id ||
      otherEntity.hidden ||
      excludeSet.has(otherEntity.id)
    )
      continue;
    let otherDefinition = doc.definitions?.[otherEntity.componentId];
    if (
      otherDefinition?.kind !== "profile" ||
      !Number.isFinite(otherEntity.length)
    )
      continue;
    let otherBounds = getDefinitionBounds(otherDefinition);
    if (!otherBounds) continue;
    let local14 = new THREE.Quaternion(...otherEntity.quaternion),
      local15 = local14.clone().invert(),
      otherPosition = new THREE.Vector3(...otherEntity.position),
      otherInverseQuaternion = worldAxis.clone().applyQuaternion(local15),
      otherAxis = endCorners.map((arg7) =>
        arg7.clone().sub(otherPosition).applyQuaternion(local15),
      ),
      endCornersInOther = [otherBounds.min[0], otherBounds.min[1], 0],
      otherCorners = [
        otherBounds.max[0],
        otherBounds.max[1],
        otherEntity.length,
      ],
      otherWorldCorners = -1 / 0,
      local22 = 1 / 0,
      overlapsOther = true;
    for (let local24 = 0; local24 < 3 && overlapsOther; local24++) {
      let local25 = Math.min(
          ...otherAxis.map((arg8) => arg8.getComponent(local24)),
        ),
        local26 = Math.max(
          ...otherAxis.map((arg9) => arg9.getComponent(local24)),
        ),
        local27 = otherInverseQuaternion.getComponent(local24);
      if (Math.abs(local27) < 1e-9) {
        (local25 < otherCorners[local24] - CLEARANCE_EPSILON &&
          local26 > endCornersInOther[local24] + CLEARANCE_EPSILON) ||
          (overlapsOther = false);
        continue;
      }
      let local28 =
          (endCornersInOther[local24] + CLEARANCE_EPSILON - local26) / local27,
        local29 =
          (otherCorners[local24] - CLEARANCE_EPSILON - local25) / local27;
      (local28 > local29 && ([local28, local29] = [local29, local28]),
        (otherWorldCorners = Math.max(otherWorldCorners, local28)),
        (local22 = Math.min(local22, local29)),
        otherWorldCorners >= local22 && (overlapsOther = false));
    }
    overlapsOther &&
      (otherWorldCorners < -CLEARANCE_EPSILON ||
        (bestDistance = Math.min(
          bestDistance,
          Math.max(0, otherWorldCorners),
        )));
  }
  return bestDistance;
}
export { computeProfileEndClearance };
