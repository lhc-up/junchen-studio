// 模块：profile-clearance
// 职责：型材端部净空/避让距离计算
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
var value1 = 0.001,
  fn1 = (arg1) => arg1?.bounds || arg1?.meshData?.bounds;
function export_a(arg2, arg3, arg4, arg5, arg6 = []) {
  let local1 = fn1(arg4);
  if (!local1 || !Number.isFinite(arg3?.length)) return 1 / 0;
  let local2 = new Set(arg6 || []),
    local3 = new THREE.Quaternion(...arg3.quaternion),
    local4 = new THREE.Vector3(...arg3.position),
    local5 = new THREE.Vector3(0, 0, arg5 ? 1 : -1).applyQuaternion(local3),
    local6 = arg5 ? arg3.length : 0,
    local7 = [];
  for (let local9 of [local1.min[0], local1.max[0]])
    for (let local10 of [local1.min[1], local1.max[1]])
      local7.push(
        new THREE.Vector3(local9, local10, local6)
          .applyQuaternion(local3)
          .add(local4),
      );
  let local8 = 1 / 0;
  for (let local11 of arg2.entities || []) {
    if (local11.id === arg3.id || local11.hidden || local2.has(local11.id))
      continue;
    let local12 = arg2.definitions?.[local11.componentId];
    if (local12?.kind !== "profile" || !Number.isFinite(local11.length))
      continue;
    let local13 = fn1(local12);
    if (!local13) continue;
    let local14 = new THREE.Quaternion(...local11.quaternion),
      local15 = local14.clone().invert(),
      local16 = new THREE.Vector3(...local11.position),
      local17 = local5.clone().applyQuaternion(local15),
      local18 = local7.map((arg7) =>
        arg7.clone().sub(local16).applyQuaternion(local15),
      ),
      local19 = [local13.min[0], local13.min[1], 0],
      local20 = [local13.max[0], local13.max[1], local11.length],
      local21 = -1 / 0,
      local22 = 1 / 0,
      local23 = true;
    for (let local24 = 0; local24 < 3 && local23; local24++) {
      let local25 = Math.min(
          ...local18.map((arg8) => arg8.getComponent(local24)),
        ),
        local26 = Math.max(
          ...local18.map((arg9) => arg9.getComponent(local24)),
        ),
        local27 = local17.getComponent(local24);
      if (Math.abs(local27) < 1e-9) {
        (local25 < local20[local24] - value1 &&
          local26 > local19[local24] + value1) ||
          (local23 = false);
        continue;
      }
      let local28 = (local19[local24] + value1 - local26) / local27,
        local29 = (local20[local24] - value1 - local25) / local27;
      (local28 > local29 && ([local28, local29] = [local29, local28]),
        (local21 = Math.max(local21, local28)),
        (local22 = Math.min(local22, local29)),
        local21 >= local22 && (local23 = false));
    }
    local23 &&
      (local21 < -value1 || (local8 = Math.min(local8, Math.max(0, local21))));
  }
  return local8;
}
export { export_a as a };
