// 模块：model-transforms
// 职责：模型变换矩阵、缩放/旋转与包围盒校验
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
function export_a(
  arg1,
  arg2 = {
    definitions: {},
  },
) {
  let local1 = new THREE.Vector3(...(arg1.scale || [1, 1, 1]));
  return (
    arg1.type === "component" &&
      arg2.definitions?.[arg1.componentId]?.kind === "profile" &&
      (local1.z *= arg1.length),
    new THREE.Matrix4().compose(
      new THREE.Vector3(...arg1.position),
      new THREE.Quaternion(...arg1.quaternion),
      local1,
    )
  );
}
function export_b(arg3) {
  let local2 = new THREE.Vector3(),
    local3 = new THREE.Quaternion(),
    local4 = new THREE.Vector3();
  arg3.decompose(local2, local3, local4);
  let local5 = arg3.elements,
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
function export_c(arg10, arg11, arg12 = new THREE.Quaternion()) {
  let local7 = new THREE.Matrix4().makeRotationFromQuaternion(arg12),
    local8 = local7.clone().invert();
  return new THREE.Matrix4()
    .makeTranslation(...arg10.toArray())
    .multiply(local7)
    .multiply(new THREE.Matrix4().makeScale(...arg11))
    .multiply(local8)
    .multiply(
      new THREE.Matrix4().makeTranslation(...arg10.clone().negate().toArray()),
    );
}
function export_d(arg13, arg14) {
  let local9 = new THREE.Quaternion(...arg13.quaternion),
    local10 = new THREE.Vector3(1, 0, 0)
      .applyQuaternion(local9)
      .transformDirection(arg14),
    local11 = new THREE.Vector3(0, 1, 0)
      .applyQuaternion(local9)
      .transformDirection(arg14),
    local12 = new THREE.Vector3().crossVectors(local10, local11).normalize(),
    local13 = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(local10, local11, local12),
    );
  return {
    ...structuredClone(arg13),
    position: new THREE.Vector3(0, 0, arg13.length)
      .applyQuaternion(local9)
      .add(new THREE.Vector3(...arg13.position))
      .applyMatrix4(arg14)
      .toArray(),
    quaternion: local13.toArray(),
  };
}
function export_e(arg15, arg16, arg17 = new THREE.Vector3()) {
  let local14 = structuredClone(arg15);
  if (
    ((local14.position = new THREE.Vector3(...arg15.position)
      .sub(arg17)
      .applyQuaternion(arg16)
      .add(arg17)
      .toArray()),
    (local14.quaternion = arg16
      .clone()
      .multiply(new THREE.Quaternion(...arg15.quaternion))
      .normalize()
      .toArray()),
    local14.type === "dimension")
  ) {
    for (let local15 of local14.endpoints)
      local15.ref ||
        (local15.point = new THREE.Vector3(...local15.point)
          .sub(arg17)
          .applyQuaternion(arg16)
          .add(arg17)
          .toArray());
    local14.offset = new THREE.Vector3(...(local14.offset || [0, 0, 40]))
      .applyQuaternion(arg16)
      .toArray();
  }
  return local14;
}
function export_f(arg18, arg19 = 0) {
  return new THREE.Quaternion()
    .setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(...arg18).normalize(),
    )
    .multiply(
      new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 0, 1),
        (arg19 * Math.PI) / 180,
      ),
    )
    .normalize();
}
function export_g(arg20, arg21, arg22) {
  let local16 = arg21?.bounds;
  if (!local16?.min || !local16?.max) throw Error("型材截面外形无效");
  let local17 = new THREE.Vector3(
      (local16.min[0] + local16.max[0]) / 2,
      (local16.min[1] + local16.max[1]) / 2,
      0,
    ),
    local18 = new THREE.Quaternion(...arg20.quaternion),
    local19 = arg22.clone().normalize();
  if (local18.angleTo(local19) < 1e-10) return arg20;
  let local20 = new THREE.Vector3(...arg20.position).add(
    local17.clone().applyQuaternion(local18),
  );
  return {
    ...arg20,
    position: local20.sub(local17.applyQuaternion(local19)).toArray(),
    quaternion: local19.toArray(),
  };
}
function export_h(arg23, arg24, arg25 = 1) {
  let local21 = new THREE.Quaternion(...arg23.quaternion).multiply(
    new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 0, 1),
      (arg25 * Math.PI) / 2,
    ),
  );
  return export_g(arg23, arg24, local21);
}
function export_i(arg26, arg27, arg28) {
  let local22 = arg26.clone().addScaledVector(arg28, -arg26.dot(arg28)),
    local23 = arg27.clone().addScaledVector(arg28, -arg27.dot(arg28));
  return local22.lengthSq() < 1e-10 || local23.lengthSq() < 1e-10
    ? 0
    : Math.atan2(
        arg28.dot(local22.clone().cross(local23)),
        local22.dot(local23),
      );
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
  export_f as f,
  export_g as g,
  export_h as h,
  export_i as i,
};
