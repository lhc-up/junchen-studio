// 模块：model-transforms
// 职责：模型变换矩阵、缩放/旋转与包围盒校验
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
function buildEntityTransformMatrix(
  entity,
  doc = {
    definitions: {},
  },
) {
  let local1 = new THREE.Vector3(...(entity.scale || [1, 1, 1]));
  return (
    entity.type === "component" &&
      doc.definitions?.[entity.componentId]?.kind === "profile" &&
      (local1.z *= entity.length),
    new THREE.Matrix4().compose(
      new THREE.Vector3(...entity.position),
      new THREE.Quaternion(...entity.quaternion),
      local1,
    )
  );
}
function decomposeTransformMatrix(matrix) {
  let local2 = new THREE.Vector3(),
    local3 = new THREE.Quaternion(),
    local4 = new THREE.Vector3();
  matrix.decompose(local2, local3, local4);
  let local5 = matrix.elements,
    local6 = [
      new THREE.Vector3(local5[0], local5[1], local5[2]),
      new THREE.Vector3(local5[4], local5[5], local5[6]),
      new THREE.Vector3(local5[8], local5[9], local5[10]),
    ];
  if (local6.some((arg4) => arg4.length() < 1e-9)) throw Error("缩放不能为零");
  if (
    local6.some((arg5, arg6) =>
      local6.some(
        (arg7, arg8) =>
          arg8 > arg6 &&
          Math.abs(arg5.dot(arg7)) / (arg5.length() * arg7.length()) > 1e-8,
      ),
    )
  )
    return null;
  if (
    local4
      .toArray()
      .some(
        (arg9) =>
          !Number.isFinite(arg9) ||
          Math.abs(arg9) < 0.000001 ||
          Math.abs(arg9) > 10000,
      )
  )
    throw Error("缩放倍率须有限且绝对值在0.000001至10000之间");
  return {
    position: local2.toArray(),
    quaternion: local3.toArray(),
    scale: local4.toArray(),
  };
}
function buildPointScaleMatrix(
  point_2,
  scale_2,
  quaternion_2 = new THREE.Quaternion(),
) {
  let local7 = new THREE.Matrix4().makeRotationFromQuaternion(quaternion_2),
    local8 = local7.clone().invert();
  return new THREE.Matrix4()
    .makeTranslation(...point_2.toArray())
    .multiply(local7)
    .multiply(new THREE.Matrix4().makeScale(...scale_2))
    .multiply(local8)
    .multiply(
      new THREE.Matrix4().makeTranslation(
        ...point_2.clone().negate().toArray(),
      ),
    );
}
function orientEntityToMatrix(entity_2, basisMatrix) {
  let local9 = new THREE.Quaternion(...entity_2.quaternion),
    local10 = new THREE.Vector3(1, 0, 0)
      .applyQuaternion(local9)
      .transformDirection(basisMatrix),
    local11 = new THREE.Vector3(0, 1, 0)
      .applyQuaternion(local9)
      .transformDirection(basisMatrix),
    local12 = new THREE.Vector3().crossVectors(local10, local11).normalize(),
    local13 = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(local10, local11, local12),
    );
  return {
    ...structuredClone(entity_2),
    position: new THREE.Vector3(0, 0, entity_2.length)
      .applyQuaternion(local9)
      .add(new THREE.Vector3(...entity_2.position))
      .applyMatrix4(basisMatrix)
      .toArray(),
    quaternion: local13.toArray(),
  };
}
function rotateEntityAroundPoint(
  entity_3,
  rotation,
  pivot = new THREE.Vector3(),
) {
  let local14 = structuredClone(entity_3);
  if (
    ((local14.position = new THREE.Vector3(...entity_3.position)
      .sub(pivot)
      .applyQuaternion(rotation)
      .add(pivot)
      .toArray()),
    (local14.quaternion = rotation
      .clone()
      .multiply(new THREE.Quaternion(...entity_3.quaternion))
      .normalize()
      .toArray()),
    local14.type === "dimension")
  ) {
    for (let local15 of local14.endpoints)
      local15.ref ||
        (local15.point = new THREE.Vector3(...local15.point)
          .sub(pivot)
          .applyQuaternion(rotation)
          .add(pivot)
          .toArray());
    local14.offset = new THREE.Vector3(...(local14.offset || [0, 0, 40]))
      .applyQuaternion(rotation)
      .toArray();
  }
  return local14;
}
function quaternionFromAxisAndRoll(axis, rollDegrees = 0) {
  return new THREE.Quaternion()
    .setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(...axis).normalize(),
    )
    .multiply(
      new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 0, 1),
        (rollDegrees * Math.PI) / 180,
      ),
    )
    .normalize();
}
function orientProfileToAxis(entity_4, definition, axis_2) {
  let local16 = definition?.bounds;
  if (!local16?.min || !local16?.max) throw Error("型材截面外形无效");
  let local17 = new THREE.Vector3(
      (local16.min[0] + local16.max[0]) / 2,
      (local16.min[1] + local16.max[1]) / 2,
      0,
    ),
    local18 = new THREE.Quaternion(...entity_4.quaternion),
    local19 = axis_2.clone().normalize();
  if (local18.angleTo(local19) < 1e-10) return entity_4;
  let local20 = new THREE.Vector3(...entity_4.position).add(
    local17.clone().applyQuaternion(local18),
  );
  return {
    ...entity_4,
    position: local20.sub(local17.applyQuaternion(local19)).toArray(),
    quaternion: local19.toArray(),
  };
}
function quarterTurnProfileOnAxis(entity_5, definition_2, turns = 1) {
  let local21 = new THREE.Quaternion(...entity_5.quaternion).multiply(
    new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 0, 1),
      (turns * Math.PI) / 2,
    ),
  );
  return orientProfileToAxis(entity_5, definition_2, local21);
}
function signedAngleAroundAxis(fromVector, toVector, axis_3) {
  let local22 = fromVector
      .clone()
      .addScaledVector(axis_3, -fromVector.dot(axis_3)),
    local23 = toVector.clone().addScaledVector(axis_3, -toVector.dot(axis_3));
  return local22.lengthSq() < 1e-10 || local23.lengthSq() < 1e-10
    ? 0
    : Math.atan2(
        axis_3.dot(local22.clone().cross(local23)),
        local22.dot(local23),
      );
}
export {
  buildEntityTransformMatrix,
  decomposeTransformMatrix,
  buildPointScaleMatrix,
  orientEntityToMatrix,
  rotateEntityAroundPoint,
  quaternionFromAxisAndRoll,
  orientProfileToAxis,
  quarterTurnProfileOnAxis,
  signedAngleAroundAxis,
};
