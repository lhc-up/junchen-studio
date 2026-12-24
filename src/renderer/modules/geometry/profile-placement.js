// 模块：profile-placement
// 职责：型材放置、吸附与邻杆对齐
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { createEntityFingerprint as cloneUtils_createEntityFingerprint } from "../core/clone-utils.js";
import { e as dimensionGeometry_e } from "../machining/dimension-geometry.js";
import { m as appLogger_m } from "../core/app-logger.js";
import { findCoplanarJoint as profileSection_findCoplanarJoint } from "./profile-section.js";
import {
  Db as geometryCore_Db,
  Eb as geometryCore_Eb,
  Fb as geometryCore_Fb,
  Gb as geometryCore_Gb,
  Ib as geometryCore_Ib,
  O as geometryCore_O,
  P as geometryCore_P,
  gb as geometryCore_gb,
  hb as geometryCore_hb,
  i as geometryCore_i,
  ib as geometryCore_ib,
  ob as geometryCore_ob,
  pb as geometryCore_pb,
  qb as geometryCore_qb,
  sb as geometryCore_sb,
  u as geometryCore_u,
  ua as geometryCore_ua,
  ub as geometryCore_ub,
  vb as geometryCore_vb,
  xb as geometryCore_xb,
  yb as geometryCore_yb,
  zb as geometryCore_zb,
} from "./geometry-core.js";
import { formatMillimeterValue as numberValidation_formatMillimeterValue } from "../core/number-validation.js";
import {
  s as materialCatalog_s,
  t as materialCatalog_t,
  u as materialCatalog_u,
  w as materialCatalog_w,
} from "../materials/material-catalog.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "./model-transforms.js";
import * as THREE from "three";
import * as THREE_2 from "three";
import * as THREE_3 from "three";
var value1 = 0.0001,
  fn1 = (arg1) => arg1?.bounds || arg1?.meshData?.bounds,
  fn2 = (arg2) => [
    (arg2.min[0] + arg2.max[0]) / 2,
    (arg2.min[1] + arg2.max[1]) / 2,
  ],
  fn3 = (arg3) => new THREE_3.Vector3().setComponent(arg3, 1);
function fn4(arg4, arg5, arg6, arg7) {
  let local1 = fn1(arg5),
    local2 = new THREE_3.Vector3(...arg4.position),
    local3 = new THREE_3.Quaternion(...arg4.quaternion),
    local4 = [];
  for (let local5 of [local1.min[0], local1.max[0]])
    for (let local6 of [local1.min[1], local1.max[1]])
      for (let local7 of [0, arg4.length])
        local4.push(
          new THREE_3.Vector3(local5, local6, local7)
            .applyQuaternion(local3)
            .add(local2)
            .sub(arg6)
            .applyQuaternion(arg7),
        );
  return [0, 1, 2].map((arg8) => [
    Math.min(...local4.map((arg9) => arg9.getComponent(arg8))),
    Math.max(...local4.map((arg10) => arg10.getComponent(arg8))),
  ]);
}
function fn5(arg11, arg12) {
  let local8 = new THREE_3.Quaternion(...arg11.quaternion),
    local9 = new Set();
  for (let local10 = 0; local10 < 3; local10++) {
    let local11 = fn3(local10).applyQuaternion(local8).applyQuaternion(arg12),
      local12 = [0, 1, 2].find(
        (arg13) => Math.abs(local11.getComponent(arg13)) > 0.9999,
      );
    if (local12 === void 0 || local9.has(local12)) return false;
    local9.add(local12);
  }
  return true;
}
function fn6(arg14) {
  let local13 = [];
  for (let local14 of arg14.sort(
    (arg15, arg16) => arg15.start - arg16.start || arg15.end - arg16.end,
  )) {
    let local15 = local13.at(-1);
    local15 && local14.start <= local15.end + value1
      ? ((local15.end = Math.max(local15.end, local14.end)),
        local15.members.push(...local14.members))
      : local13.push({
          ...local14,
          members: [...local14.members],
        });
  }
  return local13;
}
function fn7(arg17, arg18, arg19, arg20) {
  let local16 = THREE_3.MathUtils.clamp(arg17, arg19, arg20),
    local17 = null;
  for (let local18 of arg18) {
    if (local16 <= local18.start + value1 || local16 >= local18.end - value1)
      continue;
    let local19 = [local18.start, local18.end].filter(
      (arg21) => arg21 >= arg19 - value1 && arg21 <= arg20 + value1,
    );
    if (!local19.length) return null;
    ((local16 = local19.sort(
      (arg22, arg23) => Math.abs(local16 - arg22) - Math.abs(local16 - arg23),
    )[0]),
      (local17 = local18));
  }
  return {
    value: local16,
    blocked: local17,
  };
}
function fn8(arg24, arg25, arg26, arg27, arg28, arg29) {
  let local20 = fn7(arg25, arg26, arg27, arg28),
    local21 = THREE_3.MathUtils.clamp(arg24, arg27, arg28);
  if (!local20) return null;
  if (local21 > local20.value + value1) {
    let local23 = arg26.find(
      (arg30) =>
        arg30.start >= local20.value - value1 &&
        arg30.start <= local21 + arg29 + value1,
    );
    if (local23)
      return {
        value: Math.min(local23.start, arg28),
        blocked: local23,
      };
  } else {
    if (local21 < local20.value - value1) {
      let local24 = [...arg26]
        .reverse()
        .find(
          (arg31) =>
            arg31.end <= local20.value + value1 &&
            arg31.end >= local21 - arg29 - value1,
        );
      if (local24)
        return {
          value: Math.max(local24.end, arg27),
          blocked: local24,
        };
    }
  }
  let local22 = fn7(local21, arg26, arg27, arg28);
  return local22
    ? {
        value: local22.value,
        blocked: local22.blocked || local20.blocked,
      }
    : null;
}
function fn9(
  arg32,
  {
    source: arg33,
    target: arg34,
    sourceEnd: arg36 = 0,
    requestedStation: arg35,
    previousStation: arg37 = null,
    excludeIds: arg38 = [],
    tolerance: arg39 = 5,
  } = {},
) {
  let local25 = arg32.definitions[arg33?.componentId],
    local26 = arg32.definitions[arg34?.componentId];
  if (
    local25?.kind !== "profile" ||
    local26?.kind !== "profile" ||
    !Number.isFinite(arg33?.length) ||
    !Number.isFinite(arg34?.length)
  )
    return null;
  let local27 = new THREE_3.Vector3(...arg34.position),
    local28 = new THREE_3.Quaternion(...arg34.quaternion),
    local29 = local28.clone().invert(),
    local30 = new THREE_3.Quaternion(...arg33.quaternion),
    local31 = fn1(local25),
    [local32, local33] = fn2(local31),
    local34 = new THREE_3.Vector3(local32, local33, arg36 ? arg33.length : 0)
      .applyQuaternion(local30)
      .add(new THREE_3.Vector3(...arg33.position))
      .clone()
      .sub(local27)
      .applyQuaternion(local29),
    local35 = local34.z,
    local36 = fn4(arg33, local25, local27, local29),
    local37 = local36[2][0] - local35,
    local38 = local36[2][1] - local35,
    local39 = -local37,
    local40 = arg34.length - local38;
  if (local39 > local40 + value1) return null;
  let local41 = Number.isFinite(arg35) ? arg35 : local35,
    local42 = new Set([...arg38, arg33.id, arg34.id]),
    local43 = [];
  for (let local57 of fn5(arg33, local29) ? arg32.entities : []) {
    let local58 = arg32.definitions[local57.componentId];
    if (
      local42.has(local57.id) ||
      local57.hidden ||
      local58?.kind !== "profile" ||
      !fn5(local57, local29)
    )
      continue;
    let local59 = fn4(local57, local58, local27, local29);
    if (
      [0, 1].some(
        (arg40) =>
          Math.min(local36[arg40][1], local59[arg40][1]) -
            Math.max(local36[arg40][0], local59[arg40][0]) <=
          value1,
      )
    )
      continue;
    let local60 = local59[2][0] - local38,
      local61 = local59[2][1] - local37;
    local60 < local40 - value1 &&
      local61 > local39 + value1 &&
      local43.push({
        start: local60,
        end: local61,
        members: [
          {
            id: local57.id,
          },
        ],
      });
  }
  let local44 = fn6(local43),
    local45 =
      arg37 === null
        ? fn7(local41, local44, local39, local40)
        : fn8(local41, arg37, local44, local39, local40, arg39);
  if (!local45)
    return {
      valid: false,
      sourceId: arg33.id,
      targetId: arg34.id,
      reason: "当前贴面轨道没有可放置位置",
      blocked: true,
      alignmentKind: "invalid",
      forbidden: local44,
    };
  let local46 = local45.value,
    local47 = null;
  if (!local45.blocked)
    for (let local62 of arg32.entities) {
      let local63 = arg32.definitions[local62.componentId];
      if (!(
        local42.has(local62.id) ||
        local62.hidden ||
        local63?.kind !== "profile"
      ))
        for (let local64 of [0, 1]) {
          if (
            geometryCore_u(local62, local63, arg34, local26, local64, arg39)
              ?.state !== "valid"
          )
            continue;
          let [local65, local66] = fn2(fn1(local63)),
            local67 = new THREE_3.Vector3(
              local65,
              local66,
              local64 ? local62.length : 0,
            )
              .applyQuaternion(new THREE_3.Quaternion(...local62.quaternion))
              .add(new THREE_3.Vector3(...local62.position))
              .sub(local27)
              .applyQuaternion(local29),
            local68 = local67.z;
          Math.abs(local68 - local46) > arg39 + value1 ||
            local68 < local39 - value1 ||
            local68 > local40 + value1 ||
            local44.some(
              (arg41) =>
                local68 > arg41.start + value1 && local68 < arg41.end - value1,
            ) ||
            ((!local47 ||
              Math.abs(local68 - local46) <
                Math.abs(local47.station - local46)) &&
              (local47 = {
                id: local62.id,
                end: local64,
                station: local68,
              }));
        }
    }
  let local48 = local47?.station ?? local46,
    local49 = new THREE_3.Vector3(...arg33.position).add(
      fn3(2)
        .applyQuaternion(local28)
        .multiplyScalar(local48 - local35),
    ),
    local50 = new THREE_3.Vector3(local34.x, local34.y, 0),
    fn21 = (arg42) =>
      local50.clone().setZ(arg42).applyQuaternion(local28).add(local27),
    local51 = local48 + local37,
    local52 = local48 + local38,
    local53 =
      local45.blocked &&
      arg32.entities.find(
        (arg43) => arg43.id === local45.blocked.members[0]?.id,
      ),
    local54 = local53 && arg32.definitions[local53.componentId],
    local55 = null,
    local56 = null;
  if (local53 && local54) {
    let local69 = fn21(local48),
      fn22 = (arg44) =>
        new THREE_3.Vector3(0, 0, arg44 ? local53.length : 0)
          .applyQuaternion(new THREE_3.Quaternion(...local53.quaternion))
          .add(new THREE_3.Vector3(...local53.position)),
      local70 = fn1(local26),
      fn23 = (arg45) => {
        let local72 = fn22(arg45).sub(local27).applyQuaternion(local29),
          local73 = new THREE_3.Quaternion(...local53.quaternion),
          local74 = fn3(2)
            .multiplyScalar(arg45 ? 1 : -1)
            .applyQuaternion(local73)
            .applyQuaternion(local29);
        if (local72.z < -value1 || local72.z > arg34.length + value1)
          return false;
        for (let local75 of [0, 1])
          for (let local76 of [-1, 1]) {
            let local77 = 1 - local75,
              local78 =
                local76 > 0 ? local70.max[local75] : local70.min[local75];
            if (
              Math.abs(local72.getComponent(local75) - local78) <= value1 &&
              local72.getComponent(local77) >= local70.min[local77] - value1 &&
              local72.getComponent(local77) <= local70.max[local77] + value1 &&
              local74.dot(fn3(local75).multiplyScalar(local76)) < -0.9999
            )
              return true;
          }
        return false;
      },
      local71 = [0, 1].filter(
        (arg46) =>
          geometryCore_u(local53, local54, arg34, local26, arg46, arg39)
            ?.state === "valid" || fn23(arg46),
      );
    local71.length
      ? (local55 = local71.sort(
          (arg47, arg48) =>
            fn22(arg47).distanceToSquared(local69) -
            fn22(arg48).distanceToSquared(local69),
        )[0])
      : (local56 = THREE_3.MathUtils.clamp(
          local69
            .clone()
            .sub(new THREE_3.Vector3(...local53.position))
            .dot(
              new THREE_3.Vector3(0, 0, 1).applyQuaternion(
                new THREE_3.Quaternion(...local53.quaternion),
              ),
            ),
          0,
          local53.length,
        ));
  }
  return {
    sourceId: arg33.id,
    targetId: arg34.id,
    position: local49,
    station: local48,
    footprint: {
      start: local51,
      end: local52,
      lo: local37,
      hi: local38,
    },
    midpoint: Math.abs(local48 - arg34.length / 2) < value1,
    alignmentKind: local45.blocked ? "blocked" : local47 ? "aligned" : null,
    neighborId: local45.blocked?.members[0]?.id || local47?.id || null,
    neighborEnd: local47?.end ?? local55,
    neighborStation: local56,
    blocked: !!local45.blocked,
    stopStation: local45.blocked ? local48 : null,
    reason: local45.blocked ? "已顶住邻杆" : local47 ? "与邻杆端面对齐" : null,
    distances: [
      {
        value: local51,
        a: fn21(0),
        b: fn21(local51),
      },
      {
        value: arg34.length - local52,
        a: fn21(local52),
        b: fn21(arg34.length),
      },
    ],
    forbidden: local44,
  };
}
var fn10 = (arg49) => new THREE_2.Vector3().setComponent(arg49, 1),
  fn11 = (arg50) => arg50.bounds || arg50.meshData?.bounds,
  fn12 = (arg51) =>
    new THREE_2.Vector3(
      (arg51.min[0] + arg51.max[0]) / 2,
      (arg51.min[1] + arg51.max[1]) / 2,
      0,
    ),
  fn13 = (arg52, arg53) => arg52 + ":" + arg53,
  fn14 = (arg54, arg55, arg56) =>
    arg54.clone().sub(arg55).applyQuaternion(arg56);
function fn15(arg57, arg58, arg59, arg60) {
  let local79 = fn11(arg58),
    local80 = new THREE_2.Quaternion(...arg57.quaternion),
    local81 = fn12(local79),
    local82 = [];
  for (let local83 of [local79.min[0], local79.max[0]])
    for (let local84 of [local79.min[1], local79.max[1]])
      local82.push(
        new THREE_2.Vector3(local83 - local81.x, local84 - local81.y, 0)
          .applyQuaternion(local80)
          .applyQuaternion(arg60),
      );
  let fn24 = (arg61) =>
      Math.min(...local82.map((arg62) => arg62.getComponent(arg61))),
    fn25 = (arg63) =>
      Math.max(...local82.map((arg64) => arg64.getComponent(arg63)));
  return {
    sourceWorld: new THREE_2.Vector3(...arg57.position).add(
      new THREE_2.Vector3(
        local81.x,
        local81.y,
        arg59 ? arg57.length : 0,
      ).applyQuaternion(local80),
    ),
    lo: fn24,
    hi: fn25,
    sourceCenter: local81,
  };
}
function fn16(arg65, arg66, arg67, arg68, arg69, arg70) {
  let local85 = 1 - arg68,
    local86 = geometryCore_i(arg67)[fn13(arg68, arg69)] || [],
    local87 = new THREE_2.Quaternion(...arg65.quaternion),
    local88 = fn10(2).applyQuaternion(arg70.clone().invert()),
    local89 = local88.applyQuaternion(local87.clone().invert()),
    local90 =
      Math.abs(local89.x) > 0.9999
        ? 0
        : Math.abs(local89.y) > 0.9999
          ? 1
          : null;
  if (local90 === null)
    return local86.length
      ? []
      : [
          {
            value: null,
            slotIndex: -1,
            sourceSlotIndex: -1,
          },
        ];
  let local91 =
    geometryCore_i(arg66)[
      fn13(local90, Math.sign(local89.getComponent(local90)))
    ] || [];
  if (!local86.length || !local91.length)
    return [
      {
        value: null,
        slotIndex: -1,
        sourceSlotIndex: -1,
      },
    ];
  let local92 = fn12(fn11(arg66));
  return local86.flatMap((arg71, arg72) =>
    local91.map((arg73, arg74) => {
      let local93 = fn10(1 - local90)
        .multiplyScalar(arg73.center - local92.getComponent(1 - local90))
        .applyQuaternion(local87)
        .applyQuaternion(arg70)
        .getComponent(local85);
      return {
        value: arg71.center - local93,
        slotIndex: arg72,
        sourceSlotIndex: arg74,
      };
    }),
  );
}
function fn17(
  arg75,
  arg76,
  arg77,
  arg78,
  arg79,
  arg80,
  arg81,
  arg82,
  arg83,
  arg84,
  {
    tolerance: arg85,
    pin: arg86,
    axisLock: arg87,
    axisBaseDelta: arg88,
    midpoint: arg89,
    grab: arg90,
    reference: arg91,
    excluded: arg92,
    faceSlide: arg93,
  },
) {
  let local94 = new THREE_2.Quaternion(...arg76.quaternion),
    local95 = new THREE_2.Quaternion(...arg78.quaternion),
    local96 = local95.clone().invert(),
    local97 = new THREE_2.Vector3(...arg78.position),
    local98 = fn10(arg81).multiplyScalar(arg82).applyQuaternion(local95);
  if (
    fn10(2)
      .multiplyScalar(arg80 ? 1 : -1)
      .applyQuaternion(local94)
      .dot(local98) > -0.9999
  )
    return null;
  let local99 = fn11(arg79),
    local100 = fn15(arg76, arg77, arg80, local96),
    local101 = fn14(local100.sourceWorld.clone().add(arg84), local97, local96),
    local102 = local101.clone(),
    local103 = !!arg86;
  if (arg81 === 2) {
    local102.z = arg82 > 0 ? arg78.length : 0;
    for (let local111 of [0, 1]) {
      if (
        local100.hi(local111) - local100.lo(local111) >
        local99.max[local111] - local99.min[local111] + 0.00001
      )
        return null;
      local102.setComponent(
        local111,
        (local99.min[local111] +
          local99.max[local111] -
          local100.lo(local111) -
          local100.hi(local111)) /
          2,
      );
    }
  } else {
    let local112 = 1 - arg81,
      local113 = -local100.lo(2),
      local114 = arg78.length - local100.hi(2);
    if (
      local113 > local114 + 0.00001 ||
      local100.hi(local112) - local100.lo(local112) >
        local99.max[local112] - local99.min[local112] + 0.00001
    )
      return null;
    local102.setComponent(
      arg81,
      arg82 > 0 ? local99.max[arg81] : local99.min[arg81],
    );
    let local115 =
      arg83.value ??
      (local99.min[local112] +
        local99.max[local112] -
        local100.lo(local112) -
        local100.hi(local112)) /
        2;
    if (
      local115 + local100.lo(local112) < local99.min[local112] - 0.00001 ||
      local115 + local100.hi(local112) > local99.max[local112] + 0.00001
    )
      return null;
    (local102.setComponent(local112, local115),
      (local102.z = THREE_2.MathUtils.clamp(local101.z, local113, local114)));
    let local116 =
      arg91?.kind === "profile-midpoint" &&
      arg91.id === arg78.id &&
      arg91.faceAxis === arg81 &&
      arg91.faceSign === arg82;
    arg89 &&
      (Math.abs(local101.z - arg78.length / 2) <= arg85 || local116) &&
      arg78.length / 2 >= local113 &&
      arg78.length / 2 <= local114 &&
      (local102.z = arg78.length / 2);
  }
  let local104 = local102.clone().applyQuaternion(local95).add(local97),
    local105 = local104.clone().sub(local100.sourceWorld),
    local106 = local102.clone().sub(local101);
  if (arg87) {
    let local117 = new THREE_2.Vector3(...arg87).normalize(),
      local118 = local105.clone().sub(arg88);
    if (
      local117.lengthSq() < 0.99 ||
      local118.addScaledVector(local117, -local118.dot(local117)).length() >
        0.0001
    )
      return null;
  }
  let local107 = arg90 ? arg90.clone().add(arg84).distanceTo(local104) : 1 / 0;
  if (
    (!local103 && Math.abs(local106.getComponent(arg81)) > arg85 + 0.000001) ||
    (!local103 &&
      local106.length() > arg85 + 0.000001 &&
      !(arg91?.id === arg78.id && local107 <= arg85 + 0.000001))
  )
    return null;
  let local108 =
    arg81 !== 2 && arg93
      ? fn9(arg75, {
          source: {
            ...arg76,
            position: new THREE_2.Vector3(...arg76.position)
              .add(local105)
              .toArray(),
          },
          target: arg78,
          sourceEnd: arg80,
          requestedStation: local102.z,
          previousStation: arg86?.station ?? null,
          excludeIds: [...arg92],
          tolerance: arg85,
        })
      : null;
  if (local108?.valid === false)
    return {
      delta: new THREE_2.Vector3(),
      pin: arg86 || {
        targetId: arg78.id,
        faceAxis: arg81,
        sign: arg82,
        sourceEnd: arg80,
        slotIndex: arg83.slotIndex,
        sourceSlotIndex: arg83.sourceSlotIndex,
        station: local102.z,
      },
      snapPoint: local100.sourceWorld,
      feedback: local108,
      blocked: true,
      preventCommit: true,
      reason: local108.reason,
      kind: "invalid",
      targetId: arg78.id,
      score: 0,
      sourceEnd: arg80,
    };
  if (
    (local108 &&
      ((local105 = local108.position
        .clone()
        .sub(new THREE_2.Vector3(...arg76.position))),
      (local104 = local100.sourceWorld.clone().add(local105))),
    arg87)
  ) {
    let local119 = new THREE_2.Vector3(...arg87).normalize(),
      local120 = local105.clone().sub(arg88);
    if (
      local120.addScaledVector(local119, -local120.dot(local119)).length() >
      0.0001
    )
      return null;
  }
  let local109 = {
      targetId: arg78.id,
      faceAxis: arg81,
      sign: arg82,
      sourceEnd: arg80,
      slotIndex: arg83.slotIndex,
      sourceSlotIndex: arg83.sourceSlotIndex,
      station: local108?.station ?? local102.z,
    },
    local110 =
      local108?.midpoint ||
      (arg81 !== 2 && Math.abs(local102.z - arg78.length / 2) < 0.00001);
  return {
    delta: local105,
    pin: local109,
    snapPoint: local104,
    feedback: local108,
    blocked: !!local108?.blocked,
    neighborId: local108?.neighborId,
    reason:
      local108?.reason ||
      (local110
        ? "型材中点 " + Number((arg78.length / 2).toFixed(2)) + " mm · 中点吸附"
        : arg81 === 2
          ? "端面对齐"
          : arg83.slotIndex >= 0
            ? "槽中心贴合"
            : "型材面贴合"),
    kind: local108?.blocked
      ? "blocked"
      : local108?.alignmentKind === "aligned"
        ? "aligned"
        : local110
          ? "midpoint"
          : "face",
    targetId: arg78.id,
    score:
      Math.min(local106.length(), local107) +
      Math.abs(local106.getComponent(arg81)),
    sourceEnd: arg80,
  };
}
function export_c(
  arg94,
  arg95,
  arg96,
  {
    excludeIds: arg97 = [],
    tolerance: arg98 = 5,
    axisLock: arg99 = null,
    axisBaseDelta: arg100 = new THREE_2.Vector3(),
    pin: arg101 = null,
    faceSlide: arg102 = false,
    midpoint: arg103 = true,
    grab: arg104 = null,
    reference: arg105 = null,
    previousCoplanarTargetId: arg106 = null,
  } = {},
) {
  let local121 = arg99 ? new THREE_2.Vector3(...arg99).normalize() : null,
    local122 =
      local121?.lengthSq() > 0.99
        ? arg100
            .clone()
            .add(
              local121.multiplyScalar(arg96.clone().sub(arg100).dot(local121)),
            )
        : arg96.clone(),
    local123 = arg94.definitions[arg95?.componentId],
    local124 = {
      delta: local122,
      pin: null,
      snapPoint: null,
      reason: null,
      kind: null,
      targetId: null,
      conflict: !!(arg101 && arg99),
    };
  if (
    local123?.kind !== "profile" ||
    !Number.isFinite(arg95.length) ||
    !Number.isFinite(arg98) ||
    arg98 <= 0
  )
    return local124;
  let local125 = new Set([...arg97, arg95.id]),
    local126 = [],
    local127 = [];
  for (let local129 of arg94.entities) {
    let local130 = arg94.definitions[local129.componentId];
    if (
      local125.has(local129.id) ||
      local129.hidden ||
      local130?.kind !== "profile" ||
      !Number.isFinite(local129.length) ||
      (arg101 && local129.id !== arg101.targetId)
    )
      continue;
    let local131 = new THREE_2.Quaternion(...local129.quaternion).invert(),
      local132 = geometryCore_i(local130);
    for (let local133 of [0, 1])
      for (let local134 of [0, 1, 2])
        for (let local135 of [-1, 1]) {
          if (
            (arg101 &&
              (local133 !== arg101.sourceEnd ||
                local134 !== arg101.faceAxis ||
                local135 !== arg101.sign)) ||
            (local134 !== 2 && !local132.planes[fn13(local134, local135)])
          )
            continue;
          let local136 =
            local134 === 2
              ? [
                  {
                    value: null,
                    slotIndex: -1,
                    sourceSlotIndex: -1,
                  },
                ]
              : fn16(arg95, local123, local130, local134, local135, local131);
          for (let local137 of local136) {
            if (
              arg101 &&
              (local137.slotIndex !== arg101.slotIndex ||
                local137.sourceSlotIndex !== arg101.sourceSlotIndex)
            )
              continue;
            let local138 = fn17(
              arg94,
              arg95,
              local123,
              local129,
              local130,
              local133,
              local134,
              local135,
              local137,
              arg96,
              {
                tolerance: arg98,
                pin: arg101,
                axisLock: arg99,
                axisBaseDelta: arg100,
                midpoint: arg103,
                grab: arg104,
                reference: arg105,
                excluded: local125,
                faceSlide: arg102,
              },
            );
            local138 &&
              (local138.preventCommit ? local127 : local126).push(local138);
          }
        }
  }
  if (!local126.length) return local127[0] || fn26(local124);
  local126.sort(
    (arg107, arg108) =>
      arg107.score - arg108.score ||
      arg107.targetId.localeCompare(arg108.targetId) ||
      arg107.sourceEnd - arg108.sourceEnd,
  );
  let local128 = local126[0];
  return (arg102 || (local128.pin = null), fn26(local128));
  function fn26(arg109) {
    if (arg109.preventCommit || arg109.blocked || arg105?.kind === "numeric")
      return arg109;
    let local139 = {
        ...arg95,
        position: new THREE_2.Vector3(...arg95.position)
          .add(arg109.delta)
          .toArray(),
      },
      local140 =
        arg109.pin &&
        arg94.entities.find((arg110) => arg110.id === arg109.pin.targetId),
      local141 = local140
        ? new THREE_2.Vector3(0, 0, 1).applyQuaternion(
            new THREE_2.Quaternion(...local140.quaternion),
          )
        : null,
      local142 = profileSection_findCoplanarJoint(arg94, {
        source: local139,
        axis: arg99 ? new THREE_2.Vector3(...arg99) : local141,
        referenceId: arg105?.id,
        referencePoint: arg105?.point,
        linkSeedId: arg95.id,
        previousTargetId: arg106,
        excludeIds: [...local125, ...(local140 ? [local140.id] : [])],
        tolerance: arg98,
      });
    if (!local142) return arg109;
    if (local142.delta.lengthSq() < 1e-10)
      return {
        ...arg109,
        feedback: local142,
        reason: "端面齐平",
        kind: "coplanar",
        snapPoint: local142.activePoint,
      };
    let local143 = arg109.delta.clone().add(local142.delta);
    if (arg109.pin) {
      let local144 = arg94.definitions[local140.componentId],
        local145 = new THREE_2.Quaternion(...local140.quaternion).invert(),
        local146 = fn16(
          arg95,
          local123,
          local144,
          arg109.pin.faceAxis,
          arg109.pin.sign,
          local145,
        ).find(
          (arg111) =>
            arg111.slotIndex === arg109.pin.slotIndex &&
            arg111.sourceSlotIndex === arg109.pin.sourceSlotIndex,
        );
      if (!local146) return arg109;
      let local147 = fn17(
        arg94,
        arg95,
        local123,
        local140,
        local144,
        arg109.pin.sourceEnd,
        arg109.pin.faceAxis,
        arg109.pin.sign,
        local146,
        local143,
        {
          tolerance: arg98,
          pin: arg109.pin,
          axisLock: arg99,
          axisBaseDelta: arg100,
          midpoint: false,
          grab: arg104,
          reference: arg105,
          excluded: local125,
          faceSlide: arg102,
        },
      );
      return !local147 ||
        local147.preventCommit ||
        local147.delta.distanceTo(local143) > 0.0001
        ? arg109
        : {
            ...local147,
            feedback: local142,
            reason: "端面齐平",
            kind: "coplanar",
            snapPoint: local142.activePoint,
          };
    }
    return {
      ...arg109,
      delta: local143,
      feedback: local142,
      reason: "端面齐平",
      kind: "coplanar",
      snapPoint: local142.activePoint,
    };
  }
}
import * as THREE_4 from "three";
var value2 = Object.freeze({
    origin: 2,
    vertex: 0,
    intersection: 1,
    "profile-midpoint": 1,
    midpoint: 2,
    endpoint: 2,
    section: 2,
    edge: 3,
    face: 4,
    axis: 5,
    grid: 6,
    plane: 7,
  }),
  value3 = [
    {
      vector: [1, 0, 0],
      label: "红轴",
      color: "#d53a34",
    },
    {
      vector: [0, 1, 0],
      label: "绿轴",
      color: "#26934a",
    },
    {
      vector: [0, 0, 1],
      label: "蓝轴",
      color: "#315ee8",
    },
  ];
function export_a(arg112) {
  if (arg112.lengthSq() < 1e-10) return 2373962;
  let local148 = arg112.clone().normalize();
  for (let local149 = 0; local149 < 3; local149++)
    if (Math.abs(Math.abs(local148.getComponent(local149)) - 1) < 0.0001)
      return [13974068, 2528074, 3235560][local149];
  return 2373962;
}
var export_b = class {
  constructor(arg113) {
    ((this.view = arg113),
      (this.points = []),
      (this.locked = null),
      (this.last = null));
  }
  ["rebuild"](arg114) {
    this.points = arg114.map((arg115) => ({
      ...arg115,
      point: arg115.point.clone(),
      kind: arg115.kind || this.kind(arg115.label),
    }));
  }
  ["kind"](arg116 = "") {
    return arg116.includes("断面")
      ? "section"
      : arg116.includes("中点")
        ? "midpoint"
        : arg116.includes("端点")
          ? "endpoint"
          : (arg116.includes("角点") || arg116.includes("基准点"), "vertex");
  }
  ["lock"](arg117) {
    this.locked = arg117 ? new THREE_4.Vector3(...arg117).normalize() : null;
  }
  ["clearLock"]() {
    this.locked = null;
  }
  ["resolve"](
    arg118,
    arg119,
    {
      base: arg120 = null,
      axis: arg121 = null,
      exclude: arg122 = [],
      snap: arg123 = true,
      preferFace: arg124 = false,
      plane: arg125 = null,
      fallbackPlane: arg126 = false,
      noAutoAxis: arg127 = false,
      softAxis: arg128 = null,
      pointerAxis: arg129 = false,
    } = {},
  ) {
    let local150 = this.view,
      local151 = local150.hit(arg118, arg119, arg122),
      local152 = arg121
        ? new THREE_4.Vector3(...arg121).normalize()
        : this.locked?.clone(),
      local153 = null;
    if (arg125 && local152 && !arg126) {
      if (
        (local152.addScaledVector(arg125.normal, -local152.dot(arg125.normal)),
        local152.lengthSq() < 1e-12)
      )
        return this.remember({
          point: arg120?.clone() || arg125.coplanarPoint(new THREE_4.Vector3()),
          kind: "plane",
          invalidConstraint: true,
          label: "锁定轴垂直于绘图平面，请解除或选择平面内方向",
        });
      local152.normalize();
    }
    if (arg123) {
      let local155 = [];
      for (let local156 of [
        ...this.points,
        ...this.guideCandidates(arg118, arg119, arg126 ? null : arg125, arg122),
        {
          point: new THREE_4.Vector3(),
          kind: "origin",
          label: "原点 XYZ (0, 0, 0)",
        },
      ]) {
        if (
          (local150.app.editingBoardId &&
            local156.id !== local150.app.editingBoardId) ||
          arg122.includes(local156.id) ||
          (arg125 &&
            !arg126 &&
            Math.abs(arg125.distanceToPoint(local156.point)) > 0.00001) ||
          (local156.kind === "origin" &&
            local155.some((arg130) => arg130.point.lengthSq() < 1e-12))
        )
          continue;
        let local157 = local150.project(local156.point);
        if (local157.z < -1 || local157.z > 1) continue;
        let local158 = Math.hypot(local157.x - arg118, local157.y - arg119);
        if (!(local158 > 18)) {
          if (local156.kind === "profile-midpoint") {
            if (!local151 || local151.object.userData.entityId !== local156.id)
              continue;
            let local159 = local150.ray.ray.intersectPlane(
              new THREE_4.Plane().setFromNormalAndCoplanarPoint(
                local156.normal,
                local156.point,
              ),
              new THREE_4.Vector3(),
            );
            if (
              !local159 ||
              local159.distanceTo(local156.point) >
                (local150.style?.settings.profileSnapDistance ?? 10) + 0.000001
            )
              continue;
          }
          (local156.kind !== "origin" &&
            local151 &&
            !local150.app.doc.selection.has(local156.id) &&
            local156.point.distanceTo(local150.camera.position) >
              local151.point.distanceTo(local150.camera.position) + 30) ||
            local155.push({
              ...local156,
              pixels: local158,
              priority: value2[local156.kind] ?? 9,
            });
        }
      }
      (local155.sort(
        (arg131, arg132) =>
          arg131.priority - arg132.priority ||
          arg131.pixels - arg132.pixels ||
          arg131.point.distanceTo(local150.camera.position) -
            arg132.point.distanceTo(local150.camera.position),
      ),
        (local153 = local155[0] || null));
    }
    if ((local150.setRay(arg118, arg119), local152 && arg120)) {
      arg128 && (arg128.axis = null);
      let local160 = local152.toArray(),
        fn27 = () =>
          this.remember({
            point: arg120.clone(),
            axis: local160,
            kind: "axis",
            invalidConstraint: true,
            label: "当前视线沿约束轴，请换角度或输入长度",
          }),
        local161 = arg118,
        local162 = arg119;
      if (arg129) {
        let local166 = local150.project(arg120),
          local167 = local150.project(arg120.clone().add(local152)),
          local168 = local167.x - local166.x,
          local169 = local167.y - local166.y,
          local170 = local168 * local168 + local169 * local169;
        if (!Number.isFinite(local170) || local170 < 1e-8) return fn27();
        let local171 =
          ((arg118 - local166.x) * local168 +
            (arg119 - local166.y) * local169) /
          local170;
        ((local161 = local166.x + local171 * local168),
          (local162 = local166.y + local171 * local169),
          local150.setRay(local161, local162));
      }
      if (
        (arg129 || !local153) &&
        Math.abs(local150.ray.ray.direction.dot(local152)) > 0.999999
      )
        return fn27();
      let local163 = arg120.clone().addScaledVector(local152, -1000000000),
        local164 = arg120.clone().addScaledVector(local152, 1000000000),
        local165 = new THREE_4.Vector3();
      if (
        (local150.ray.ray.distanceSqToSegment(
          local163,
          local164,
          new THREE_4.Vector3(),
          local165,
        ),
        local153)
      ) {
        let local172 = local153.point.clone().sub(arg120).dot(local152),
          local173 = arg120.clone().addScaledVector(local152, local172);
        if (arg129) {
          let local174 = local165.clone().sub(arg120).dot(local152),
            local175 = local150.project(local173);
          (local174 * local172 <= 0 ||
            Math.hypot(local175.x - local161, local175.y - local162) > 14) &&
            (local153 = null);
        }
        local153 && local165.copy(local173);
      }
      return this.remember({
        point: local165,
        label: local153 ? "沿锁定方向参考 " + local153.label : "锁定方向",
        axis: local160,
        kind: "axis",
        reference: local153,
      });
    }
    if (
      local153 &&
      (!(arg124 && local151?.face) || local153.kind === "profile-midpoint")
    )
      return (
        arg128 && (arg128.axis = null),
        this.remember({
          ...local153,
          point: local153.point.clone(),
        })
      );
    if (arg128 && arg120 && arg123) {
      let local176 = this.resolveSoftAxis(arg118, arg119, arg120, arg128);
      if (local176) return this.remember(local176);
    }
    if (
      local151 &&
      (arg126 ||
        !arg125 ||
        Math.abs(arg125.distanceToPoint(local151.point)) < 0.00001)
    ) {
      let local177 = local151.face?.normal?.clone();
      return (
        local177 &&
          local177
            .applyNormalMatrix(
              new THREE_4.Matrix3().getNormalMatrix(
                local151.object.matrixWorld,
              ),
            )
            .normalize(),
        this.remember({
          point: local151.point.clone(),
          label: "面上",
          kind: "face",
          id: local151.object.userData.entityId,
          normal: local177,
        })
      );
    }
    let local154 = local150.ray.ray.intersectPlane(
      arg125 ||
        new THREE_4.Plane(new THREE_4.Vector3(0, 0, 1), -(arg120?.z || 0)),
      new THREE_4.Vector3(),
    );
    if (!local154 && arg125)
      return this.remember({
        point: arg120?.clone() || arg125.coplanarPoint(new THREE_4.Vector3()),
        kind: "plane",
        invalidConstraint: true,
        label: "当前视线平行绘图平面，请换角度或输入尺寸",
      });
    if (!local154) {
      let local178 = local150.camera.getWorldDirection(new THREE_4.Vector3());
      local154 = local150.ray.ray.intersectPlane(
        new THREE_4.Plane().setFromNormalAndCoplanarPoint(
          local178,
          arg120 || new THREE_4.Vector3(),
        ),
        new THREE_4.Vector3(),
      );
    }
    if (((local154 = local154 || new THREE_4.Vector3()), arg123)) {
      let local179 = local150.app.gridStep || 5;
      if (arg125) {
        let local180 = arg125.coplanarPoint(new THREE_4.Vector3()),
          local181 =
            Math.abs(arg125.normal.x) < 0.9
              ? new THREE_4.Vector3(1, 0, 0)
              : new THREE_4.Vector3(0, 1, 0);
        local181
          .addScaledVector(arg125.normal, -local181.dot(arg125.normal))
          .normalize();
        let local182 = new THREE_4.Vector3().crossVectors(
            arg125.normal,
            local181,
          ),
          local183 = local154.clone().sub(local180);
        local154
          .copy(local180)
          .addScaledVector(
            local181,
            Math.round(local183.dot(local181) / local179) * local179,
          )
          .addScaledVector(
            local182,
            Math.round(local183.dot(local182) / local179) * local179,
          );
      } else
        ((local154.x = Math.round(local154.x / local179) * local179),
          (local154.y = Math.round(local154.y / local179) * local179));
    }
    if (arg120 && arg123 && !arg128 && !arg127)
      for (let local184 of value3) {
        let local185 = new THREE_4.Vector3(...local184.vector);
        if (arg125) {
          if (
            (local185.addScaledVector(
              arg125.normal,
              -local185.dot(arg125.normal),
            ),
            local185.lengthSq() < 1e-12)
          )
            continue;
          local185.normalize();
        }
        let local186 = arg120
            .clone()
            .addScaledVector(
              local185,
              local154.clone().sub(arg120).dot(local185),
            ),
          local187 = local150.project(local186),
          local188 = local150.project(arg120);
        if (
          Math.hypot(local188.x - local187.x, local188.y - local187.y) > 20 &&
          Math.hypot(local187.x - arg118, local187.y - arg119) < 9
        )
          return this.remember({
            point: local186,
            label: local184.label,
            axis: local185.toArray(),
            kind: "axis",
            color: local184.color,
          });
      }
    return this.remember({
      point: local154,
      label: arg123 ? "网格" : "工作平面",
      kind: arg123 ? "grid" : "plane",
    });
  }
  ["remember"](arg133) {
    return ((this.last = arg133), arg133);
  }
  ["resolveSoftAxis"](arg134, arg135, arg136, arg137) {
    let local189 = this.view,
      local190 = local189.project(arg136);
    if (Math.hypot(arg134 - local190.x, arg135 - local190.y) < 3)
      return ((arg137.axis = null), null);
    let local191 = value3
        .map((arg138, arg139) => {
          let local196 = new THREE_4.Vector3(...arg138.vector),
            local197 = Math.max(
              100,
              Math.min(
                1000,
                local189.camera.position.distanceTo(arg136) * 0.25,
              ),
            ),
            local198 = local189.project(
              arg136.clone().addScaledVector(local196, local197),
            ),
            local199 = local198.x - local190.x,
            local200 = local198.y - local190.y,
            local201 = Math.hypot(local199, local200);
          return {
            entry: arg138,
            index: arg139,
            dir: local196,
            length: local201,
            perp:
              local201 > 8
                ? Math.abs(
                    (arg134 - local190.x) * local200 -
                      (arg135 - local190.y) * local199,
                  ) / local201
                : 1 / 0,
          };
        })
        .filter((arg140) => arg140.length > 8),
      local192 = local191.find(
        (arg141) => arg141.index === arg137.axis && arg141.perp <= 10,
      );
    if (!local192) {
      arg137.axis = null;
      let local202 = local191
        .filter((arg142) => arg142.perp <= 6)
        .sort((arg143, arg144) => arg143.perp - arg144.perp);
      local202.length &&
        (local202.length === 1 || local202[1].perp - local202[0].perp > 1) &&
        (local192 = local202[0]);
    }
    if (!local192) return null;
    arg137.axis = local192.index;
    let local193 = arg136.clone().addScaledVector(local192.dir, -1000000000),
      local194 = arg136.clone().addScaledVector(local192.dir, 1000000000),
      local195 = new THREE_4.Vector3();
    return (
      local189.ray.ray.distanceSqToSegment(
        local193,
        local194,
        new THREE_4.Vector3(),
        local195,
      ),
      {
        point: local195,
        axis: local192.dir.toArray(),
        kind: "soft-axis",
        label: local192.entry.label + " · 软吸附",
        color: local192.entry.color,
      }
    );
  }
  ["guideCandidates"](arg145, arg146, arg147, arg148) {
    let local203 = this.view,
      local204 = local203.app.doc.state;
    if (!local204) return [];
    local203.setRay(arg145, arg146);
    let local205 = [];
    for (let local206 of local204.entities) {
      if (
        local206.type !== "guide" ||
        !local206.direction ||
        local206.hidden ||
        arg148.includes(local206.id)
      )
        continue;
      let local207 = modelTransforms_buildEntityTransformMatrix(
          local206,
          local204,
        ),
        local208 = new THREE_4.Vector3().applyMatrix4(local207),
        local209 = new THREE_4.Vector3(
          ...local206.direction,
        ).transformDirection(local207),
        local210;
      if (arg147 && Math.abs(arg147.normal.dot(local209)) > 1e-9)
        local210 = local208
          .clone()
          .addScaledVector(
            local209,
            -arg147.distanceToPoint(local208) / arg147.normal.dot(local209),
          );
      else {
        if (arg147 && Math.abs(arg147.distanceToPoint(local208)) > 0.00001)
          continue;
        let local211 = local203.ray.ray,
          local212 = local211.origin.clone().sub(local208),
          local213 = local211.direction.dot(local209),
          local214 = local211.direction.dot(local212),
          local215 = local209.dot(local212),
          local216 = 1 - local213 * local213,
          local217 =
            local216 > 1e-12 ? (local213 * local215 - local214) / local216 : 0,
          local218 =
            local217 > 0
              ? (local215 - local213 * local214) / local216
              : local215;
        local210 = local208.clone().addScaledVector(local209, local218);
      }
      local205.push({
        point: local210,
        id: local206.id,
        kind: "edge",
        label: "参考线上",
      });
    }
    return local205;
  }
};
function export_d(arg149, arg150, arg151) {
  if (!arg151?.project) return null;
  let local219 = [];
  for (let local227 of arg149.entities.filter(
    (arg152) => arg150.includes(arg152.id) && !arg152.hidden,
  )) {
    let local228 = arg149.definitions[local227.componentId];
    if (local228?.kind === "profile")
      for (let local229 of [0, 1]) {
        let local230 = geometryCore_P(local227, local228, local229).map(
          (arg153) => ({
            world: arg153,
            screen: arg151.project(arg153),
          }),
        );
        local230.some(
          ({ screen: arg154 }) =>
            !Number.isFinite(arg154.x) ||
            !Number.isFinite(arg154.y) ||
            arg154.z < -1 ||
            arg154.z > 1,
        ) ||
          local219.push({
            corners: local230,
            centerX:
              local230.reduce((arg155, arg156) => arg155 + arg156.screen.x, 0) /
              4,
            centerY:
              local230.reduce((arg157, arg158) => arg157 + arg158.screen.y, 0) /
              4,
            id: local227.id,
            end: local229,
          });
      }
  }
  local219.sort(
    (arg159, arg160) =>
      arg160.centerY - arg159.centerY ||
      arg159.centerX - arg160.centerX ||
      arg159.id.localeCompare(arg160.id) ||
      arg159.end - arg160.end,
  );
  let local220 = local219[0]?.corners;
  if (!local220) return null;
  let local221 = local220.map((arg161) => arg161.screen.x),
    local222 = local220.map((arg162) => arg162.screen.y),
    local223 = Math.min(...local221),
    local224 = Math.max(...local221),
    local225 = Math.min(...local222),
    local226 = Math.max(...local222);
  return (
    local220.sort(
      (arg163, arg164) =>
        (arg163.screen.x - local223) / Math.max(local224 - local223, 1) +
          (local226 - arg163.screen.y) / Math.max(local226 - local225, 1) -
          ((arg164.screen.x - local223) / Math.max(local224 - local223, 1) +
            (local226 - arg164.screen.y) / Math.max(local226 - local225, 1)) ||
        arg163.screen.x - arg164.screen.x ||
        arg164.screen.y - arg163.screen.y,
    ),
    local220[0].world.toArray()
  );
}
function export_e(arg165, arg166, arg167 = null) {
  let local231 = new Set(arg166);
  for (let local238 of arg166) {
    let local239 = arg165.entities.find((arg168) => arg168.id === local238),
      local240 =
        local239?.boardSurface || local239?.boardMount
          ? local239.id
          : local239?.boardSegment?.designId;
    if (local240) {
      for (let local241 of arg165.entities)
        (local241.id === local240 ||
          local241.boardSegment?.designId === local240 ||
          (local241.boardFastenerMount?.boardId === local240 &&
            (!local239?.boardMount ||
              local239.boardMount.frame.profileIds.every((arg169) =>
                local231.has(arg169),
              )))) &&
          local231.add(local241.id);
    }
    for (let local242 of arg165.entities)
      (local242.drawerHandleMount?.drawerId === local238 ||
        local242.doorHandleMount?.doorId === local238) &&
        local231.add(local242.id);
  }
  for (let local243 of arg165.connections || [])
    if (
      (["end-cap", "floor-mount"].includes(local243.kind)
        ? local231.has(local243.hostEntityId)
        : local231.has(local243.srcEntityId) &&
          local231.has(local243.dstEntityId)) &&
      (!local243.profileIds ||
        local243.profileIds.every((arg170) => local231.has(arg170))) &&
      (local243.purpose === "machining-plan" ||
        local243.kind !== "spring-clip" ||
        (arg165.assemblyNodes || [])
          .find((arg171) => arg171.id === local243.assemblyNodeId)
          ?.profileIds.every((arg172) => local231.has(arg172)))
    ) {
      for (let local244 of local243.connectorEntityIds) local231.add(local244);
    }
  let local232 = arg165.entities
      .filter((arg173) => local231.has(arg173.id))
      .map((arg174) => structuredClone(arg174)),
    local233 = geometryCore_gb(arg165, local232),
    local234 = local232
      .filter((arg175) => arg175.type !== "dimension")
      .map((arg176) => arg176.position),
    local235 = local234.length
      ? [0, 1, 2].map((arg177) =>
          Math.min(...local234.map((arg178) => arg178[arg177])),
        )
      : local232[0]?.position || [0, 0, 0];
  for (let local245 of local232)
    if (local245.type === "dimension") {
      for (let local246 of local245.endpoints)
        local246.point = dimensionGeometry_e(local246, arg165).point.toArray();
    }
  let local236 = new Set(local233.map((arg179) => arg179.id)),
    local237 = (arg165.assemblyNodes || [])
      .filter((arg180) =>
        arg180.memberConnectionIds.every((arg181) => local236.has(arg181)),
      )
      .map((arg182) => structuredClone(arg182));
  return {
    entities: local232,
    connections: local233,
    assemblyNodes: local237,
    anchor:
      arg167 ||
      (local234.length
        ? local235
        : local232[0]?.endpoints?.[0]?.point || local235),
    definitions: Object.fromEntries(
      local232
        .filter((arg183) => arg183.componentId)
        .map((arg184) => [
          arg184.componentId,
          structuredClone(arg165.definitions[arg184.componentId]),
        ]),
    ),
    materials: structuredClone(arg165.materials || {}),
    assets: structuredClone(arg165.assets || {}),
  };
}
function export_f(arg185, arg186) {
  let local247 = new Map(
      arg185.entities.map((arg187) => [arg187.id, crypto.randomUUID()]),
    ),
    local248 = new Map(),
    local249 = new Map(),
    local250 = arg186.clone().sub(new THREE.Vector3(...arg185.anchor)),
    local251 = geometryCore_hb(arg185.connections, local247),
    local252 = geometryCore_ib(arg185.assemblyNodes, local251, local247),
    local253 = new Map(
      local251.map(({ sourceId: arg188, record: arg189 }) => [
        arg188,
        arg189.id,
      ]),
    ),
    local254 = new Map(
      (arg185.assemblyNodes || []).map((arg190) => [
        arg190.id,
        local252.find((arg191) =>
          arg190.memberConnectionIds.every((arg192) =>
            arg191.memberConnectionIds.includes(local253.get(arg192)),
          ),
        )?.id,
      ]),
    ),
    local255 = arg185.entities.map((arg193) => {
      let local258 = structuredClone(arg193);
      if (
        ((local258.id = local247.get(local258.id)),
        delete local258.partNumber,
        (local258.position = new THREE.Vector3(...local258.position)
          .add(local250)
          .toArray()),
        local258.groupId &&
          (local248.has(local258.groupId) ||
            local248.set(local258.groupId, crypto.randomUUID()),
          (local258.groupId = local248.get(local258.groupId))),
        local258.productId &&
          (local249.has(local258.productId) ||
            local249.set(local258.productId, crypto.randomUUID()),
          (local258.productId = local249.get(local258.productId))),
        local258.productSpec)
      ) {
        let local259 = local258.productSpec;
        local259.kind !== "bound-source-geometry" &&
        Array.isArray(local259.memberIds) &&
        local259.memberIds.every((arg194) => local247.has(arg194)) &&
        (local259.connectionIds || []).every((arg195) =>
          local253.has(arg195),
        ) &&
        (local259.nodeIds || []).every((arg196) => local254.get(arg196))
          ? ((local259.instanceId = local258.productId),
            (local259.memberIds = local259.memberIds.map((arg197) =>
              local247.get(arg197),
            )),
            (local259.connectionIds = (local259.connectionIds || []).map(
              (arg198) => local253.get(arg198),
            )),
            (local259.nodeIds = (local259.nodeIds || []).map((arg199) =>
              local254.get(arg199),
            )),
            Array.isArray(local259.origin) &&
              (local259.origin = local259.origin.map(
                (arg200, arg201) => arg200 + local250.getComponent(arg201),
              )),
            Array.isArray(local259.anchorPosition) &&
              (local259.anchorPosition = local259.anchorPosition.map(
                (arg202, arg203) => arg202 + local250.getComponent(arg203),
              )),
            local259.memberGeometry &&
              (local259.memberGeometry = Object.fromEntries(
                Object.entries(local259.memberGeometry).map(
                  ([arg204, arg205]) => [
                    local247.get(arg204),
                    {
                      ...arg205,
                      position: arg205.position.map(
                        (arg206, arg207) =>
                          arg206 + local250.getComponent(arg207),
                      ),
                    },
                  ],
                ),
              )),
            local259.connectionGeometry &&
              (local259.connectionGeometry = Object.fromEntries(
                Object.entries(local259.connectionGeometry).map(([arg208]) => [
                  local253.get(arg208),
                  JSON.stringify(
                    local251.find((arg209) => arg209.sourceId === arg208)
                      .record,
                  ),
                ]),
              )))
          : delete local258.productSpec;
      }
      if (
        (local258.connectionId &&
          (local253.has(local258.connectionId)
            ? (local258.connectionId = local253.get(local258.connectionId))
            : (delete local258.connectionId, delete local258.connectionRole)),
        local258.type === "dimension")
      ) {
        for (let local260 of local258.endpoints)
          ((local260.point = new THREE.Vector3(...local260.point)
            .add(local250)
            .toArray()),
            local260.ref &&
              (local247.has(local260.ref.entityId)
                ? (local260.ref.entityId = local247.get(local260.ref.entityId))
                : delete local260.ref));
      }
      if (local258.boardSurface) {
        let local261 = local258.boardSurface;
        (local261.designId && (local261.designId = local258.id),
          local261.sourceDesign &&
            (local261.sourceDesign.position = new THREE.Vector3(
              ...local261.sourceDesign.position,
            )
              .add(local250)
              .toArray()));
        let local262 = local261.frame;
        if (local262.references.every((arg210) => local247.has(arg210.id))) {
          ((local262.profileIds = local262.profileIds.map((arg211) =>
            local247.get(arg211),
          )),
            local262.edgeProfileIds &&
              (local262.edgeProfileIds = local262.edgeProfileIds.map((arg212) =>
                arg212.map((arg213) => local247.get(arg213)),
              )),
            (local262.references = local262.references.map((arg214) => ({
              ...arg214,
              id: local247.get(arg214.id),
              position: new THREE.Vector3(...arg214.position)
                .add(local250)
                .toArray(),
            }))));
          let local263 = local250.dot(new THREE.Vector3(...local262.axes.u)),
            local264 = local250.dot(new THREE.Vector3(...local262.axes.v)),
            local265 = local250.dot(new THREE.Vector3(...local262.axes.n));
          ((local262.outer = [
            local262.outer[0] + local263,
            local262.outer[1] + local263,
            local262.outer[2] + local264,
            local262.outer[3] + local264,
          ]),
            (local262.inner = [
              local262.inner[0] + local263,
              local262.inner[1] + local263,
              local262.inner[2] + local264,
              local262.inner[3] + local264,
            ]),
            (local262.plane += local265),
            (local262.normalCenter += local265),
            Number.isFinite(local261.slotPlane) &&
              (local261.slotPlane += local265));
          for (let local266 of local261.slotEdges || [])
            local266 &&
              Number.isFinite(local266.plane) &&
              (local266.plane += local265);
          local261.basePose &&
            (local261.basePose.position = new THREE.Vector3(
              ...local261.basePose.position,
            )
              .add(local250)
              .toArray());
        } else local262.edgeProfileIds && delete local258.boardSurface;
      }
      if (local258.boardMount) {
        let local267 = local258.boardMount,
          local268 = local267.frame;
        if (!local268.profileIds.every((arg215) => local247.has(arg215)))
          delete local258.boardMount;
        else {
          ((local268.profileIds = local268.profileIds.map((arg216) =>
            local247.get(arg216),
          )),
            local268.edgeProfileIds &&
              (local268.edgeProfileIds = local268.edgeProfileIds.map((arg217) =>
                arg217.map((arg218) => local247.get(arg218)),
              )),
            (local268.references = local268.references.map((arg219) => ({
              ...arg219,
              id: local247.get(arg219.id),
              position: new THREE.Vector3(...arg219.position)
                .add(local250)
                .toArray(),
            }))));
          let local269 = local250.dot(new THREE.Vector3(...local268.axes.u)),
            local270 = local250.dot(new THREE.Vector3(...local268.axes.v)),
            local271 = local250.dot(new THREE.Vector3(...local268.axes.n));
          ((local268.outer = [
            local268.outer[0] + local269,
            local268.outer[1] + local269,
            local268.outer[2] + local270,
            local268.outer[3] + local270,
          ]),
            (local268.inner = [
              local268.inner[0] + local269,
              local268.inner[1] + local269,
              local268.inner[2] + local270,
              local268.inner[3] + local270,
            ]),
            (local268.plane += local271),
            (local268.normalCenter += local271),
            (local267.boardFrameRect = [
              local267.boardFrameRect[0] + local269,
              local267.boardFrameRect[1] + local270,
            ]),
            Number.isFinite(local267.slotPlane) &&
              (local267.slotPlane += local271));
          for (let local272 of local267.slotEdges || [])
            local272 && (local272.plane += local271);
        }
      }
      if (
        (local258.boardSegment &&
          ((local258.boardSegment.designId = local247.get(
            local258.boardSegment.designId,
          )),
          (local258.boardSegment.masterBoardId = local247.get(
            local258.boardSegment.masterBoardId,
          ))),
        local258.mount)
      ) {
        let local273 = local258.mount;
        local247.has(local273.leftRailId) &&
        local247.has(local273.rightRailId) &&
        (local273.frontPostIds || []).every((arg220) => local247.has(arg220)) &&
        (local273.rearPostIds || []).every((arg221) => local247.has(arg221))
          ? ((local273.leftRailId = local247.get(local273.leftRailId)),
            (local273.rightRailId = local247.get(local273.rightRailId)),
            local273.frontPostIds &&
              (local273.frontPostIds = local273.frontPostIds.map((arg222) =>
                local247.get(arg222),
              )),
            local273.rearPostIds &&
              (local273.rearPostIds = local273.rearPostIds.map((arg223) =>
                local247.get(arg223),
              )))
          : delete local258.mount;
      }
      if (local258.boardFastenerMount) {
        let local274 = local258.boardFastenerMount;
        local247.has(local274.boardId)
          ? ((local274.boardId = local247.get(local274.boardId)),
            local274.designId && (local274.designId = local274.boardId),
            local274.attachmentPartId &&
              (local274.attachmentPartId =
                local247.get(local274.attachmentPartId) || local274.boardId),
            local247.has(local274.referenceProfileId) &&
              (local274.referenceProfileId = local247.get(
                local274.referenceProfileId,
              )))
          : delete local258.boardFastenerMount;
      }
      if (local258.drawerHandleMount) {
        let local275 = local258.drawerHandleMount;
        local247.has(local275.drawerId)
          ? (local275.drawerId = local247.get(local275.drawerId))
          : delete local258.drawerHandleMount;
      }
      if (local258.doorHandleMount) {
        let local276 = local258.doorHandleMount;
        local247.has(local276.doorId)
          ? (local276.doorId = local247.get(local276.doorId))
          : delete local258.doorHandleMount;
      }
      if (local258.pegboardFastenerMount) {
        let local277 = local258.pegboardFastenerMount;
        local247.has(local277.pegboardId)
          ? ((local277.pegboardId = local247.get(local277.pegboardId)),
            local247.has(local277.referenceProfileId) &&
              (local277.referenceProfileId = local247.get(
                local277.referenceProfileId,
              )))
          : delete local258.pegboardFastenerMount;
      }
      return local258;
    }),
    local256 = new Set(
      local255
        .filter((arg224) => arg224.boardSurface || arg224.boardMount)
        .map((arg225) => arg225.id),
    );
  for (let local278 of local255)
    local278.boardSegment &&
      !local256.has(local278.boardSegment.designId) &&
      delete local278.boardSegment;
  for (let local279 of local255)
    local279.boardFastenerMount &&
      !local256.has(local279.boardFastenerMount.boardId) &&
      delete local279.boardFastenerMount;
  for (let local280 of local255.filter((arg226) => arg226.productSpec)) {
    let local281 = local280.productSpec;
    for (let local282 of local255.filter(
      (arg227) => arg227.productId === local281.instanceId,
    ))
      local281.memberGeometry[local282.id].fingerprint =
        cloneUtils_createEntityFingerprint(local282);
  }
  let local257 = new Set(
    local255
      .filter((arg228) => arg228.productSpec)
      .map((arg229) => arg229.productId),
  );
  for (let local283 of local255)
    local283.productId &&
      !local257.has(local283.productId) &&
      delete local283.productId;
  return {
    entities: local255,
    connections: local251.map(({ record: arg230 }) => arg230),
    assemblyNodes: local252,
  };
}
function export_g(arg231, arg232, arg233, arg234 = null) {
  if (
    !arg234 ||
    arg234.source !== arg231.doc.state ||
    arg234.clipboard !== arg232 ||
    [...arg234.objects].some(
      (arg235) => arg235.parent !== arg231.viewport.preview,
    )
  ) {
    let local285 = export_f(arg232, arg233),
      local286 = arg231.doc.state,
      local287 = {
        ...local286,
        entities: [...local286.entities, ...local285.entities],
        connections: [...local286.connections, ...local285.connections],
        definitions: {
          ...local286.definitions,
          ...arg232.definitions,
        },
        materials: {
          ...local286.materials,
          ...arg232.materials,
        },
        assets: {
          ...local286.assets,
          ...arg232.assets,
        },
      };
    return (
      arg231.viewport.previewEntities(local285.entities, local287),
      {
        source: local286,
        clipboard: arg232,
        bundle: local285,
        state: local287,
        point: arg233.clone(),
        objects: arg231.viewport.preview.children.filter((arg236) =>
          local285.entities.some(
            (arg237) => arg237.id === arg236.userData.entityId,
          ),
        ),
      }
    );
  }
  let local284 = arg233.clone().sub(arg234.point);
  if (local284.lengthSq()) {
    for (let local288 of arg234.bundle.entities)
      if (
        ((local288.position = new THREE.Vector3(...local288.position)
          .add(local284)
          .toArray()),
        local288.type === "dimension")
      ) {
        for (let local289 of local288.endpoints)
          local289.point = new THREE.Vector3(...local289.point)
            .add(local284)
            .toArray();
      }
    for (let local290 of arg234.objects) local290.position.add(local284);
    (arg234.point.copy(arg233),
      arg231.viewport.queuePreviewContacts(
        arg234.bundle.entities,
        arg234.state,
      ));
  }
  return arg234;
}
function export_h(arg238, arg239, arg240, arg241 = "粘贴对象") {
  arg238.doc.transact(arg241, (arg242) => {
    for (let [local291, local292] of Object.entries(arg239.definitions)) {
      if (
        arg242.definitions[local291] &&
        arg242.definitions[local291].meshHash !== local292.meshHash
      )
        throw Error("复制的组件版本与工程冲突");
      arg242.definitions[local291] = structuredClone(local292);
    }
    for (let [local293, local294] of Object.entries(arg239.materials)) {
      if (
        arg242.materials[local293] &&
        JSON.stringify(arg242.materials[local293]) !== JSON.stringify(local294)
      )
        throw Error("复制的材质ID与工程冲突：" + local293);
      arg242.materials[local293] = structuredClone(local294);
    }
    (Object.assign(arg242.assets, structuredClone(arg239.assets)),
      arg242.entities.push(...arg240.entities),
      arg242.connections.push(...arg240.connections),
      arg242.assemblyNodes.push(...arg240.assemblyNodes));
  });
}
function export_i(arg243, { clipboard: arg244 }) {
  let local295 = new THREE.Vector3(...arg244.anchor),
    local296 = arg244.entities.filter(
      (arg245) => arg244.definitions[arg245.componentId]?.kind === "profile",
    ),
    local297 =
      local296
        .map((arg246) => ({
          entity: arg246,
          distance: Math.min(
            ...[0, 1].map((arg247) =>
              new THREE.Vector3(...arg244.anchor).distanceTo(
                arg247
                  ? geometryCore_O(
                      arg246,
                      arg244.definitions[arg246.componentId],
                    ).end
                  : geometryCore_O(
                      arg246,
                      arg244.definitions[arg246.componentId],
                    ).start,
              ),
            ),
          ),
        }))
        .sort(
          (arg248, arg249) =>
            arg248.distance - arg249.distance ||
            arg248.entity.id.localeCompare(arg249.entity.id),
        )[0]?.entity || null,
    local298 = arg243.input.point().point.clone(),
    local299 = null,
    local300 = null,
    local301 = local298.clone(),
    local302 = {
      hint: "粘贴对象跟随鼠标 · 单击放置 · Esc取消",
      noAutoAxis: true,
      get base() {
        return local301;
      },
      start() {
        local302.move({
          point: local298,
        });
      },
      move(arg250) {
        ((local298 = arg250.point.clone()),
          ["grid", "plane"].includes(arg250.kind) &&
            (arg243.viewport.setRay(
              arg243.input.pointer.x,
              arg243.input.pointer.y,
            ),
            (local298 =
              arg243.viewport.ray.ray.intersectPlane(
                new THREE.Plane().setFromNormalAndCoplanarPoint(
                  arg243.viewport.camera.getWorldDirection(new THREE.Vector3()),
                  local301,
                ),
                new THREE.Vector3(),
              ) || local298)));
        let local303 = {
          ...arg243.doc.state,
          definitions:
            local300?.source === arg243.doc.state
              ? local300.state.definitions
              : {
                  ...arg243.doc.state.definitions,
                  ...arg244.definitions,
                },
        };
        if (local297 && arg243.input.snap) {
          let local304 = local298.clone().sub(local295),
            local305 = export_c(local303, local297, local304, {
              grab: local295,
              reference: arg250,
              tolerance:
                arg243.viewport.style?.settings.profileSnapDistance ?? 10,
              axisLock: arg243.input.axis,
              axisBaseDelta: local301.clone().sub(local295),
              faceSlide: false,
              previousCoplanarTargetId: local299,
            });
          ((local299 =
            local305.feedback?.kind === "coplanar"
              ? local305.feedback.targetId
              : null),
            (local302.preventCommit = !!local305.preventCommit),
            (local302.snapFeedback = local305.feedback || null));
          let local306 = local305.delta.clone();
          if (
            !arg250 ||
            ["plane", "grid", "axis", "soft-axis"].includes(arg250.kind)
          )
            for (let local307 = 0; local307 < 3; local307++) {
              if (
                (arg243.input.axis &&
                  Math.abs(arg243.input.axis[local307]) < 0.5) ||
                (!!local305.reason &&
                  (local305.kind === "midpoint" ||
                    local305.kind === "coplanar" ||
                    local305.kind === "aligned" ||
                    Math.abs(
                      local306.getComponent(local307) -
                        local304.getComponent(local307),
                    ) > 0.0001))
              )
                continue;
              let local308 = local297.position[local307];
              local306.setComponent(
                local307,
                Math.round((local308 + local306.getComponent(local307)) * 2) /
                  2 -
                  local308,
              );
            }
          (local298.copy(local295).add(local306),
            (local302.faceSnap = local305.reason
              ? {
                  point: local305.snapPoint || local298.clone(),
                  label: local305.reason,
                  marker: !!local305.snapPoint,
                }
              : null));
        } else
          ((local299 = null),
            (local302.faceSnap = null),
            (local302.snapFeedback = null),
            (local302.preventCommit = false));
        ((local300 = export_g(arg243, arg244, local298, local300)),
          arg243.viewport.previewLine(
            local301,
            local298,
            export_a(local298.clone().sub(local301)),
            {
              preserve: true,
              dashed: true,
            },
          ),
          arg243.viewport.dimensions.setPastePreview(
            local300.bundle.entities.filter(
              (arg251) => arg251.type === "dimension",
            ),
          ));
      },
      up(arg252) {
        if ((local302.move(arg252), local302.preventCommit))
          throw Error(local302.faceSnap?.label || "当前连接位置不可放置");
        let local309 = export_f(arg244, local298);
        (export_h(arg243, arg244, local309),
          arg243.input.activate("select"),
          arg243.doc.select(local309.entities.map((arg253) => arg253.id)));
      },
      cancel() {
        ((local302.snapFeedback = null),
          arg243.viewport.clearPreview(),
          arg243.viewport.dimensions.setPastePreview([]));
      },
    };
  return local302;
}
import * as THREE_5 from "three";
var value4 = [
  ["slot", "插槽固定", "板边入槽"],
  ["inset", "内嵌固定", "与框面齐平"],
  ["overlay", "平铺固定", "覆盖框外表面"],
];
function fn18(arg254, arg255, arg256 = geometryCore_ob, arg257 = 24) {
  let local310 = arg256 / 2,
    local311 = [];
  for (let local312 = 0; local312 < arg257; local312++) {
    let local313 = (-local312 / arg257) * Math.PI * 2;
    local311.push([
      Math.round((arg254 + local310 * Math.cos(local313)) * 10000) / 10000,
      Math.round((arg255 + local310 * Math.sin(local313)) * 10000) / 10000,
    ]);
  }
  return local311;
}
var value5 = ["下", "右", "上", "左"];
function export_j(arg258) {
  let local314 = arg258.boardSurface;
  if (local314.mode !== "inset" || local314.fastenerType !== "shelf-support")
    return "";
  let local315 =
      (local314.basePose?.position || arg258.position).reduce(
        (arg259, arg260, arg261) =>
          arg259 + arg260 * local314.frame.axes.n[arg261],
        0,
      ) + local314.thickness,
    local316 = Number(
      numberValidation_formatMillimeterValue(local315 - local314.frame.plane),
    );
  return Math.abs(local316) < 0.05
    ? "板面与框架正面齐平"
    : "板面相对框架正面" +
        (local316 > 0 ? "突出" : "内退") +
        " " +
        Math.abs(local316) +
        " mm";
}
function export_k(arg262, { newBoard: arg263 = false } = {}) {
  let local317 =
    arg262.autoFasteners ||
    (arg263
      ? geometryCore_sb()
      : {
          version: 1,
          enabled: false,
          counts: [1, 1, 1, 1],
        });
  return {
    mode: arg262.mode,
    width: arg262.width,
    height: arg262.height,
    edgeOffsets: [...(arg262.edgeOffsets || [0, 0, 0, 0])],
    thickness: arg262.thickness,
    fastenerType:
      arg262.fastenerType ||
      (arg263 && arg262.mode === "inset"
        ? "shelf-support"
        : arg262.mode === "slot"
          ? "slot-strip"
          : "board-fastener"),
    supportFace: arg262.supportFace || "front",
    clearance: arg262.clearance,
    autoCuts: arg262.autoCuts,
    insertions: structuredClone(arg262.insertions),
    slotEdges: structuredClone(arg262.slotEdges || null),
    slotPlane: arg262.slotPlane,
    slotReference: arg262.slotReference,
    manualCuts: structuredClone(arg262.manualCuts || {}),
    ...(arg262.userCutouts?.length
      ? {
          userCutouts: structuredClone(arg262.userCutouts),
        }
      : {}),
    autoFasteners: {
      version: 1,
      enabled: local317.enabled,
      counts: [...local317.counts],
    },
  };
}
function fn19(arg264, arg265) {
  let local318 = Number(arg265);
  if (!Number.isFinite(local318) || local318 <= 0 || local318 > 1000)
    throw Error("四边缩边量须大于 0 mm");
  if (
    !Number.isFinite(arg264.width) ||
    !Number.isFinite(arg264.height) ||
    arg264.width <= 2 * local318 ||
    arg264.height <= 2 * local318
  )
    throw Error("四边缩边量超过当前板面尺寸");
  return {
    ...arg264,
    width: Math.round((arg264.width - 2 * local318) * 2) / 2,
    height: Math.round((arg264.height - 2 * local318) * 2) / 2,
    edgeOffsets: arg264.edgeOffsets.map(
      (arg266) => Math.round((arg266 - local318) * 2) / 2,
    ),
  };
}
function export_l(
  arg267,
  arg268,
  arg269,
  {
    existing: arg270 = null,
    selectedPartKey: arg271 = null,
    pieceSettings: arg272 = null,
  } = {},
) {
  let local319 = arg272
    ? structuredClone(arg272)
    : arg270
      ? structuredClone(
          arg270.boardSurface.pieceFasteners ||
            Object.fromEntries(
              arg267.doc.state.entities
                .filter(
                  (arg273) =>
                    arg273.id === arg270.id ||
                    arg273.boardSegment?.designId === arg270.id,
                )
                .map((arg274) => [
                  materialCatalog_s(arg274, arg270),
                  geometryCore_vb(arg267.doc.state, arg270, arg274),
                ]),
            ),
        )
      : null;
  local319 &&
    arg271 &&
    local319[arg271] &&
    (local319[arg271] = {
      version: 1,
      enabled: arg269.autoFasteners.enabled,
      counts: [...arg269.autoFasteners.counts],
    });
  let local320 = arg270 ? materialCatalog_u(arg270) : null;
  return (
    local320 &&
      arg268.profileIds.some(
        (arg275, arg276) =>
          arg275 !== arg270.boardSurface.frame.profileIds[arg276],
      ) &&
      ((local320 = structuredClone(local320)),
      (local320.boardSurface.basePose = {
        position: [...local320.position],
        quaternion: [...local320.quaternion],
      })),
    geometryCore_Ib(
      arg267.doc.state,
      arg268,
      {
        ...structuredClone(arg269),
        ...(local319
          ? {
              pieceFasteners: local319,
            }
          : {}),
      },
      {
        existing: local320,
      },
    )
  );
}
function export_m(arg277, arg278, arg279) {
  let local321 = materialCatalog_u(arg278),
    local322 = export_k(arg278.boardSurface),
    local323 = new THREE_5.Vector3(0, 0, 1).applyQuaternion(
      new THREE_5.Quaternion(...local321.quaternion),
    ),
    local324 = new THREE_5.Vector3(...local321.position)
      .addScaledVector(local323, 10000)
      .toArray(),
    local325 = [];
  for (let local326 of arg278.boardSurface.frame.edgeProfileIds
    ? geometryCore_Fb(arg277.doc.state, {
        cameraPosition: local324,
      })
    : geometryCore_Eb(arg277.doc.state, {
        cameraPosition: local324,
      })) {
    if (new THREE_5.Vector3(...local326.axes.n).dot(local323) < 0.999) continue;
    let local327 = new THREE_5.Vector3(...local321.position).dot(
        new THREE_5.Vector3(...local326.axes.n),
      ),
      local328,
      local329;
    try {
      local328 = geometryCore_Gb(
        arg277.doc.state,
        arg277.connectionRecipes,
        local326,
        local322.mode,
        {
          boardBottom: local327,
          boardCenter: local327 + local322.thickness / 2,
          supportFace: local322.supportFace,
        },
      );
      let local332 = {
        ...local322,
        slotEdges: local328.slotEdges,
        slotPlane: local328.slotPlane,
        slotReference: local328.slotReference,
        insertions: local328.insertions,
      };
      local329 = geometryCore_Ib(arg277.doc.state, local326, local332);
    } catch {
      continue;
    }
    let local330 = new THREE_5.Vector3(...local321.position).add(
        new THREE_5.Vector3(
          local322.width / 2,
          local322.height / 2,
          0,
        ).applyQuaternion(new THREE_5.Quaternion(...local321.quaternion)),
      ),
      local331 = new THREE_5.Vector3(...local329.position).add(
        new THREE_5.Vector3(
          local322.width / 2,
          local322.height / 2,
          0,
        ).applyQuaternion(new THREE_5.Quaternion(...local329.quaternion)),
      );
    local330.distanceTo(local331) > 0.75 ||
      Math.abs(
        new THREE_5.Quaternion(...local321.quaternion).dot(
          new THREE_5.Quaternion(...local329.quaternion),
        ),
      ) < 0.999 ||
      local325.push({
        frame: local326,
        params: {
          ...arg279,
          slotEdges: local328.slotEdges,
          slotPlane: local328.slotPlane,
          slotReference: local328.slotReference,
          insertions: local328.insertions,
        },
      });
  }
  if (local325.length !== 1)
    throw Error(
      local325.length
        ? "当前位置存在多个可匹配框架，请先确认板面宿主"
        : "当前板面没有唯一的真实四边支撑框架；请将副本放到对应框架后再修改或配置固定件",
    );
  return local325[0];
}
function export_n(
  arg280,
  arg281,
  {
    onChange: arg282 = () => {},
    onError: arg283 = () => {},
    showModes: arg284 = true,
    cardsFirst: arg285 = true,
    modeDefaults: arg286 = null,
  } = {},
) {
  let local333 = export_k(arg281),
    local334 = {
      valid: true,
    },
    local335 = null,
    fn28 = () => {
      local334.valid =
        Number.isFinite(local333.width) &&
        local333.width > 0 &&
        Number.isFinite(local333.height) &&
        local333.height > 0 &&
        Number.isFinite(local333.thickness) &&
        local333.thickness > 0 &&
        Number.isFinite(local333.clearance) &&
        local333.clearance >= 0 &&
        local333.edgeOffsets.every(
          (arg287) => Number.isFinite(arg287) && Math.abs(arg287) <= 100000,
        ) &&
        Object.values(local333.manualCuts).every(
          (arg288) =>
            !Object.keys(arg288).length ||
            (Number.isFinite(arg288.width) &&
              Number.isFinite(arg288.height) &&
              arg288.width > 0 &&
              arg288.height > 0),
        ) &&
        local333.autoFasteners.counts.every(
          (arg289) =>
            Number.isInteger(arg289) &&
            arg289 >= 0 &&
            arg289 <= (local333.fastenerType === "slot-strip" ? 1 : 20),
        );
      try {
        let local336 = materialCatalog_t(local333.width, local333.height);
        local335 &&
          (local335.textContent =
            "原板 1220 × 2440 mm · 预计 " +
            local336.count +
            " 块（" +
            local336.width +
            " × " +
            local336.height +
            " 排向）");
      } catch (local337) {
        ((local334.valid = false),
          local335 && (local335.textContent = local337.message));
      }
      arg282(local333, local334.valid);
    },
    fn29 = () => {
      arg280.replaceChildren();
      let local338 = null;
      if (arg284) {
        local338 = appLogger_m("div", {
          class: "board-surface-cards",
        });
        for (let [local348, local349, local350] of value4) {
          let local351 = appLogger_m(
            "button",
            {
              type: "button",
              class:
                "board-surface-card" +
                (local348 === local333.mode ? " active" : ""),
              onclick: () => {
                try {
                  if (arg286 && local348 !== local333.mode) {
                    let local352 = arg286(local348);
                    Object.assign(local333, local352, {
                      manualCuts: local333.manualCuts,
                      autoFasteners: structuredClone(local352.autoFasteners),
                    });
                  }
                  ((local333.mode = local348), fn29(), fn28());
                } catch (local353) {
                  arg283(local353);
                }
              },
            },
            appLogger_m("strong", {
              text: local349,
            }),
            appLogger_m("small", {
              text: local350,
            }),
          );
          local338.append(local351);
        }
        arg285 && arg280.append(local338);
      }
      let local339 = appLogger_m("div", {
        class: "board-surface-fields",
      });
      for (let [local354, local355] of [
        ["width", "宽度"],
        ["height", "高度"],
        ["thickness", "厚度"],
        ["clearance", "切角余量"],
      ]) {
        let local356 = appLogger_m("input", {
          type: "number",
          step: "0.5",
          min: local354 === "clearance" ? "0" : "0.5",
          value: numberValidation_formatMillimeterValue(local333[local354]),
          "aria-label": local355 + " mm",
        });
        ((local356.oninput = () => {
          ((local333[local354] =
            local356.value.trim() === ""
              ? NaN
              : Math.round(Number(local356.value) * 2) / 2),
            fn28());
        }),
          (local356.onchange = () => {
            Number.isFinite(local333[local354]) &&
              (local356.value = numberValidation_formatMillimeterValue(
                local333[local354],
              ));
          }),
          local339.append(
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: local355 + " mm",
              }),
              local356,
            ),
          ));
      }
      (arg280.append(local339), local338 && !arg285 && arg280.append(local338));
      let local340 = appLogger_m("input", {
          type: "number",
          min: "0.5",
          step: "0.5",
          value: "1",
          "aria-label": "四边各缩 mm",
        }),
        local341 = appLogger_m("button", {
          type: "button",
          class: "board-secondary-btn",
          text: "四边同时缩边",
          onclick: () => {
            try {
              (Object.assign(local333, fn19(local333, local340.value)),
                fn29(),
                fn28());
            } catch (local357) {
              arg283(local357);
            }
          },
        });
      arg280.append(
        appLogger_m(
          "div",
          {
            class: "board-surface-fields board-inset-row",
          },
          appLogger_m(
            "label",
            {},
            appLogger_m("span", {
              text: "四边各缩 mm",
            }),
            local340,
          ),
          local341,
        ),
      );
      let local342 = appLogger_m("p", {
        class: "board-surface-note",
      });
      local335 = local342;
      try {
        let local358 = materialCatalog_t(local333.width, local333.height);
        local342.textContent =
          "原板 1220 × 2440 mm · 预计 " +
          local358.count +
          " 块（" +
          local358.width +
          " × " +
          local358.height +
          " 排向）";
      } catch (local359) {
        local342.textContent = local359.message;
      }
      arg280.append(local342);
      let local343 = appLogger_m("input", {
        type: "checkbox",
      });
      ((local343.checked = local333.autoCuts),
        (local343.onchange = () => {
          ((local333.autoCuts = local343.checked), fn28());
        }),
        arg280.append(
          appLogger_m(
            "label",
            {
              class: "board-surface-check",
            },
            local343,
            appLogger_m("span", {
              text: "按立柱自动开缺（四角 / 边中段 / 内部孔），默认留 1 mm",
            }),
          ),
        ));
      let local344 = appLogger_m("div", {
        class: "board-cut-grid",
      });
      local344.append(
        appLogger_m("span", {}),
        appLogger_m("span", {
          class: "board-cut-head",
          text: "横切 mm",
        }),
        appLogger_m("span", {
          class: "board-cut-head",
          text: "纵切 mm",
        }),
      );
      for (let [local360, local361] of [
        ["bl", "左下"],
        ["br", "右下"],
        ["tr", "右上"],
        ["tl", "左上"],
      ]) {
        local344.append(
          appLogger_m("span", {
            class: "board-cut-name",
            text: local361,
          }),
        );
        for (let [local362, local363] of [
          ["width", "横"],
          ["height", "纵"],
        ]) {
          let local364 = appLogger_m("input", {
            type: "number",
            min: "0",
            step: "0.5",
            placeholder: "不切",
            "aria-label": "" + local361 + local363 + "切角 mm",
            value:
              local333.manualCuts[local360]?.[local362] === void 0
                ? ""
                : numberValidation_formatMillimeterValue(
                    local333.manualCuts[local360][local362],
                  ),
          });
          ((local364.oninput = () => {
            ((local333.manualCuts[local360] ??= {}),
              local364.value.trim() === ""
                ? delete local333.manualCuts[local360][local362]
                : (local333.manualCuts[local360][local362] =
                    Math.round(Number(local364.value) * 2) / 2),
              fn28());
          }),
            (local364.onchange = () => {
              local333.manualCuts[local360]?.[local362] !== void 0 &&
                (local364.value = numberValidation_formatMillimeterValue(
                  local333.manualCuts[local360][local362],
                ));
            }),
            local344.append(local364));
        }
      }
      if (
        (arg280.append(local344),
        local333.mode === "inset" && local333.fastenerType === "board-fastener")
      ) {
        let local365 = appLogger_m("button", {
          type: "button",
          text: "将旧 L 固定件转换为独立层板托",
          onclick: () => {
            ((local333.fastenerType = "shelf-support"), fn29(), fn28());
          },
        });
        arg280.append(
          appLogger_m("p", {
            class: "board-surface-note",
            text: "旧板面保留原 L 固定件；转换会在应用时按板托实际槽位重新安装。",
          }),
          local365,
        );
      }
      if (
        local333.mode === "slot" &&
        local333.fastenerType === "board-fastener"
      ) {
        let local366 = appLogger_m("button", {
          type: "button",
          text: "将旧 L 固定件转换为承板条",
          onclick: () => {
            let local367 = arg286?.("slot");
            if (!local367?.slotEdges)
              throw Error("缺少真实槽位，无法转换承板条");
            ((local333.fastenerType = "slot-strip"),
              (local333.slotEdges = local367.slotEdges),
              (local333.autoFasteners.counts =
                local333.autoFasteners.counts.map((arg290) =>
                  Math.min(arg290, 1),
                )),
              fn29(),
              fn28());
          },
        });
        arg280.append(
          appLogger_m("p", {
            class: "board-surface-note",
            text: "现有板面仍保留旧 L 件；转换后按真实槽型、板厚与板边长度重新安装承板条。",
          }),
          local366,
        );
      }
      if (local333.mode === "overlay") {
        let local368 = [
            {
              id: "board-fastener",
              title: "板面 L 固定件",
              desc: "背面角码托紧",
            },
            {
              id: "acrylic-screw",
              title: "亚克力平铺固定",
              desc: "打孔+半圆头+T螺母",
            },
          ],
          local369 =
            local333.fastenerType === "acrylic-screw"
              ? "acrylic-screw"
              : "board-fastener",
          local370 = appLogger_m("div", {
            class: "board-overlay-cards",
          });
        for (let local371 of local368) {
          let local372 = local369 === local371.id;
          local370.append(
            appLogger_m(
              "button",
              {
                type: "button",
                class: "board-surface-card" + (local372 ? " active" : ""),
                "data-overlay-method": local371.id,
                onclick: () => {
                  local369 !== local371.id &&
                    ((local333.fastenerType = local371.id),
                    local333.fastenerType === "acrylic-screw" &&
                    local333.thickness >= 15
                      ? (local333.thickness = 5)
                      : local333.fastenerType === "board-fastener" &&
                        local333.thickness <= 10 &&
                        (local333.thickness =
                          arg286?.("overlay")?.thickness ?? 18),
                    fn29(),
                    fn28());
                },
              },
              appLogger_m("strong", {
                text: local371.title,
              }),
              appLogger_m("small", {
                text: local371.desc,
              }),
            ),
          );
        }
        if (
          (arg280.append(
            appLogger_m(
              "div",
              {
                class: "board-section",
              },
              appLogger_m("div", {
                class: "board-section-label",
                text: "平铺固定方式",
              }),
              local370,
            ),
          ),
          local333.fastenerType === "acrylic-screw")
        ) {
          let local373 = geometryCore_pb("2020", local333.thickness),
            local374 = geometryCore_pb("3030", local333.thickness),
            local375 = geometryCore_pb("4040", local333.thickness);
          arg280.append(
            appLogger_m("p", {
              class: "board-surface-note",
              text:
                "通孔 Ø" +
                geometryCore_ob +
                " · 20型材配 M5×" +
                local373.screwLengthMm +
                "+20M5 · 30配 M5×" +
                local374.screwLengthMm +
                "+30M5 · 40配 M5×" +
                local375.screwLengthMm +
                "+40M5",
            }),
          );
        }
      }
      if (
        local333.mode === "inset" &&
        local333.fastenerType === "shelf-support"
      ) {
        let local376 = appLogger_m("select", {
          "aria-label": "层板托安装面",
        });
        for (let [local377, local378] of [
          ["front", "正装"],
          ["reverse", "反装"],
        ])
          local376.append(
            appLogger_m("option", {
              value: local377,
              text: local378,
            }),
          );
        ((local376.value = local333.supportFace),
          (local376.onchange = () => {
            let local379 = arg286?.("inset").thickness,
              local380 = {
                12: 3,
                18: 7,
                21: 11,
              }[local379];
            (local380 &&
              ((local333.supportFace === "front" &&
                local333.thickness === local379) ||
                (local333.supportFace === "reverse" &&
                  local333.thickness === local380)) &&
              (local333.thickness =
                local376.value === "reverse" ? local380 : local379),
              (local333.supportFace = local376.value),
              fn29(),
              fn28());
          }),
          arg280.append(
            appLogger_m(
              "label",
              {
                class: "board-surface-check",
              },
              appLogger_m("span", {
                text: "层板托安装面",
              }),
              local376,
            ),
          ));
      }
      let local345 = appLogger_m("input", {
        type: "checkbox",
      });
      local345.checked = local333.autoFasteners.enabled;
      let local346 = appLogger_m("strong", {
          text:
            "共 " +
            geometryCore_ub(local333.autoFasteners) +
            " " +
            (local333.fastenerType === "slot-strip" ? "根" : "套"),
        }),
        local347 = appLogger_m("div", {
          class: "board-count-grid",
        });
      ((local345.onchange = () => {
        ((local333.autoFasteners.enabled = local345.checked),
          (local346.textContent =
            "共 " +
            geometryCore_ub(local333.autoFasteners) +
            " " +
            (local333.fastenerType === "slot-strip" ? "根" : "套")),
          local347
            .querySelectorAll("input")
            .forEach((arg291) => (arg291.disabled = !local345.checked)),
          fn28());
      }),
        arg280.append(
          appLogger_m(
            "label",
            {
              class: "board-surface-check",
            },
            local345,
            appLogger_m("span", {
              text:
                local333.fastenerType === "slot-strip"
                  ? "自动配置承板卡槽条"
                  : local333.fastenerType === "shelf-support"
                    ? "自动配置独立层板托"
                    : local333.fastenerType === "acrylic-screw"
                      ? "自动配置亚克力螺丝+T螺母"
                      : "自动配置板面 L 固定件",
            }),
            local346,
          ),
        ));
      for (let local381 = 0; local381 < 4; local381++) {
        let local382 = appLogger_m("input", {
          type: "number",
          min: "0",
          max: local333.fastenerType === "slot-strip" ? "1" : "20",
          step: "1",
          value: local333.autoFasteners.counts[local381],
          "aria-label": value5[local381] + "边固定件套数",
        });
        ((local382.disabled = !local345.checked),
          (local382.oninput = () => {
            ((local333.autoFasteners.counts[local381] =
              local382.value.trim() === "" ? NaN : Number(local382.value)),
              (local346.textContent =
                "共 " +
                geometryCore_ub(local333.autoFasteners) +
                " " +
                (local333.fastenerType === "slot-strip" ? "根" : "套")),
              fn28());
          }),
          local347.append(
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: value5[local381] + "边",
              }),
              local382,
            ),
          ));
      }
      (arg280.append(local347),
        local333.fastenerType === "shelf-support" &&
          arg280.append(
            appLogger_m("button", {
              type: "button",
              class: "board-secondary-btn",
              text: "恢复层板托默认套数",
              onclick: () => {
                ((local333.autoFasteners = geometryCore_sb()), fn29(), fn28());
              },
            }),
          ),
        local333.slotReference &&
          arg280.append(
            appLogger_m("p", {
              class: "board-surface-note",
              text: "槽位为参考装配，实际安装请以发货型材及配件为准。",
            }),
          ));
    };
  return (
    fn29(),
    {
      params: local333,
      get valid() {
        return local334.valid;
      },
      refreshSheet() {
        let local383 = arg280.querySelector(".board-surface-note");
        if (local383)
          try {
            let local384 = materialCatalog_t(local333.width, local333.height);
            local383.textContent =
              "原板 1220 × 2440 mm · 预计 " + local384.count + " 块";
          } catch (local385) {
            local383.textContent = local385.message;
          }
      },
    }
  );
}
function export_o(arg292, arg293, arg294, arg295 = null) {
  if (
    !arg293 ||
    arg293.boardSurface?.mode !== "overlay" ||
    arg294?.mode !== "overlay"
  )
    return false;
  let local386 = arg293.boardSurface.frame;
  if (
    local386?.axes?.n &&
    Array.isArray(arg293.position) &&
    Array.isArray(arg293.quaternion)
  ) {
    let local392 = new THREE_5.Vector3(0, 0, 1).applyQuaternion(
        new THREE_5.Quaternion(...arg293.quaternion),
      ),
      local393 = new THREE_5.Vector3(...local386.axes.n);
    if (
      local392.dot(local393) < 0.999 ||
      (Number.isFinite(local386.plane) &&
        Math.abs(
          new THREE_5.Vector3(...arg293.position).dot(local393) -
            local386.plane,
        ) > 1)
    )
      return false;
  }
  if (
    !arg292.entities.filter(
      (arg296) => arg296.boardFastenerMount?.boardId === arg293.id,
    ).length
  )
    return false;
  let local387 = arg293.boardSurface.fastenerType || "board-fastener",
    local388 = arg294.fastenerType || "board-fastener";
  if (local387 !== local388) return false;
  let local389 = arg295 || materialCatalog_s(arg293, arg293),
    local390 =
      arg293.boardSurface.pieceFasteners?.[local389] ||
      geometryCore_vb(arg292, arg293, arg293),
    local391 = arg294.autoFasteners;
  return !local390 ||
    !local391 ||
    !!local390.enabled != !!local391.enabled ||
    !Array.isArray(local390.counts) ||
    !Array.isArray(local391.counts) ||
    local390.counts.length !== 4 ||
    local391.counts.length !== 4
    ? false
    : local390.counts.every(
        (arg297, arg298) => arg297 === local391.counts[arg298],
      );
}
function fn20(arg299, arg300, arg301, arg302) {
  let local394 = arg301[0],
    local395 = materialCatalog_u(local394),
    local396 = new THREE_5.Vector3(...local395.position),
    local397 = new THREE_5.Quaternion(...local395.quaternion).invert(),
    local398 = new Map(
      arg301.map((arg303) => [materialCatalog_s(arg303, local394), arg303]),
    ),
    local399 = {},
    local400 = [],
    local401 = [],
    local402 = arg300.boardSurface?.pieceFasteners;
  if (local402 && local394.boardSurface?.pieceFasteners) {
    for (let [local403, local404] of Object.entries(
      local394.boardSurface.pieceFasteners,
    ))
      local402[local403]?.skippedKeys &&
        (local404.skippedKeys = [...local402[local403].skippedKeys]);
  }
  for (let local405 of arg302) {
    if (local405.locked) throw Error("请先解除自动固定件锁定，再修改板材面");
    let local406 = arg299.definitions[local405.componentId];
    local406 && (local399[local406.id] = local406);
    let local407 = local405.boardFastenerMount,
      local408 = local407.partKey || "whole",
      local409 = local398.get(local408) || local394,
      local410 = new THREE_5.Vector3(...local405.position)
        .sub(local396)
        .applyQuaternion(local397),
      local411 = local397
        .clone()
        .multiply(new THREE_5.Quaternion(...local405.quaternion))
        .normalize(),
      local412 = {
        position: local410.toArray(),
        quaternion: local411.toArray(),
      };
    if (
      (local400.push({
        ...structuredClone(local405),
        boardFastenerMount: {
          ...structuredClone(local407),
          boardId: local394.id,
          designId: local394.id,
          partKey: materialCatalog_s(local409, local394),
          attachmentPartId: local409.id,
          localPose: local412,
        },
      }),
      local407.kind === "acrylic-screw")
    ) {
      let local413 = local407.holeDiameterMm || geometryCore_ob;
      local401.push({
        cx: local410.x,
        cy: local410.y,
        dia: local413,
        piece: local409,
      });
    }
  }
  if (local401.length) {
    let local414 = [];
    for (let local415 of local401) {
      let local416 = fn18(local415.cx, local415.cy, local415.dia);
      local414.push(local416);
      let local417 = local415.piece.boardSegment?.rect ||
        local394.boardSurface.segmentRect || [0, 0];
      local415.piece.holes = [
        ...(local415.piece.holes || []),
        fn18(
          local415.cx - local417[0],
          local415.cy - local417[1],
          local415.dia,
        ),
      ];
    }
    ((local394.boardSurface.acrylicScrewHoles = local414),
      local394.boardSurface.sourceDesign &&
        (local394.boardSurface.sourceDesign.holes = [
          ...(local394.boardSurface.sourceDesign.holes || []),
          ...local414,
        ]));
  }
  return {
    kits: Object.assign(local400, {
      warnings: [],
    }),
    definitions: local399,
  };
}
async function export_p(
  arg304,
  arg305,
  arg306,
  {
    existing: arg307 = null,
    selectedPartKey: arg308 = null,
    pieceSettings: arg309 = null,
  } = {},
) {
  let local418 = arg304.doc.state,
    local419 = [...arg304.doc.selection].join("|");
  if (!geometryCore_Db(local418, arg305)) throw Error("框架已变化，请重新选取");
  let local420 = arg307
    ? local418.entities.filter(
        (arg310) =>
          arg310.id === arg307.id ||
          arg310.boardSegment?.designId === arg307.id ||
          arg310.boardFastenerMount?.boardId === arg307.id,
      )
    : [];
  if (local420.some((arg311) => arg311.locked || arg311.hidden))
    throw Error("请先解除板块或自动固定件的锁定及隐藏，再修改整个板面");
  let local421 = export_l(arg304, arg305, arg306, {
      existing: arg307,
      selectedPartKey: arg308,
      pieceSettings: arg309,
    }),
    local422 = await materialCatalog_w(local421, {
      previous: local420,
    }),
    local423 = local422.faces,
    local424 = local423[0],
    local425 = {
      ...local418,
      entities: [
        ...local418.entities.filter(
          (arg312) => !local420.some((arg313) => arg313.id === arg312.id),
        ),
        ...local423,
      ],
    },
    local426 = arg307
      ? local418.entities.filter(
          (arg314) =>
            arg314.id === arg307.id ||
            arg314.boardSegment?.designId === arg307.id,
        )
      : [],
    local427 = arg307
      ? local420.filter(
          (arg315) => arg315.boardFastenerMount?.boardId === arg307.id,
        )
      : [];
  if (
    export_o(local418, arg307, arg306, arg308) &&
    local423.length === local426.length
  ) {
    if (
      arg304.doc.state !== local418 ||
      [...arg304.doc.selection].join("|") !== local419
    )
      throw Error("工程或选择已变化，请重新应用板材面参数");
    let local431 = fn20(local418, arg307, local423, local427);
    return {
      faces: local423,
      kits: local431.kits,
      definitions: local431.definitions,
      grid: local422.grid,
      whole: local421,
      source: local418,
      selection: local419,
      warnings: [],
      selectedPartKey: arg308,
      preservedOverlayFasteners: true,
    };
  }
  let local428 = {};
  !arg307 &&
    !arg309 &&
    arg306.fastenerType === "shelf-support" &&
    arg306.autoFasteners?.counts.every((arg316) => arg316 === 1) &&
    geometryCore_yb(local425, local424);
  let local429 = geometryCore_xb(local425, local424);
  if (
    arg306.fastenerType === "slot-strip" &&
    arg306.autoFasteners?.enabled &&
    arg306.autoFasteners.counts.some(Boolean) &&
    !local429.length
  )
    throw Error("没有可安装的承板条：" + local429.warnings.join("；"));
  for (let local432 of local429) {
    if (local432.kind === "slot-strip") {
      let local434 = local432.code + ":" + local432.lengthMm;
      local428[local434] ??= await geometryCore_ua(
        local432.code,
        local432.lengthMm,
      );
      continue;
    }
    if (local432.kind === "acrylic-screw") {
      let local435 = "acrylic:" + local432.series + ":" + local432.thicknessMm;
      local428[local435] ??= geometryCore_qb(
        local432.series,
        local432.thicknessMm,
      );
      continue;
    }
    if (local428[local432.series]) continue;
    let local433 = arg304.catalog.items.find((arg317) =>
      arg306.fastenerType === "shelf-support"
        ? arg317.shelfSupportSeries === local432.series &&
          (arg317.shelfSupportFace || "front") ===
            (arg306.supportFace || "front")
        : arg317.boardFastenerSeries === local432.series,
    );
    if (!local433) throw Error(local432.series + " 板面固定件模型未找到");
    local428[local432.series] = await arg304.catalog.load(local433.id);
  }
  if (
    arg304.doc.state !== local418 ||
    [...arg304.doc.selection].join("|") !== local419
  )
    throw Error("工程或选择已变化，请重新应用板材面参数");
  let local430 = geometryCore_zb(local425, local424, local428, local420);
  if (arg306.fastenerType === "acrylic-screw" && local429.length) {
    let local436 = [];
    for (let local437 of local429) {
      if (local437.kind !== "acrylic-screw" || !local437.holeCenter) continue;
      local436.push(
        fn18(
          local437.holeCenter[0],
          local437.holeCenter[1],
          local437.holeDiameterMm,
        ),
      );
      let local438 = local423.find(
        (arg318) => arg318.id === local437.attachmentPartId,
      );
      if (local438) {
        let local439 = local438.boardSegment?.rect ||
          local424.boardSurface.segmentRect || [0, 0];
        local438.holes = [
          ...(local438.holes || []),
          fn18(
            local437.holeCenter[0] - local439[0],
            local437.holeCenter[1] - local439[1],
            local437.holeDiameterMm,
          ),
        ];
      }
    }
    local436.length &&
      ((local424.boardSurface.acrylicScrewHoles = local436),
      local424.boardSurface.sourceDesign &&
        (local424.boardSurface.sourceDesign.holes = [
          ...(local424.boardSurface.sourceDesign.holes || []),
          ...local436,
        ]));
  }
  return {
    faces: local423,
    kits: local430,
    definitions: local428,
    grid: local422.grid,
    whole: local421,
    source: local418,
    selection: local419,
    warnings: local430.warnings,
    selectedPartKey: arg308,
  };
}
function export_q(arg319, arg320, { existing: arg321 = null } = {}) {
  if (
    arg319.doc.state !== arg320.source ||
    [...arg319.doc.selection].join("|") !== arg320.selection
  )
    throw Error("工程或选择已变化，请重新应用板材面参数");
  let local440 = arg321
    ? arg319.doc.state.entities.filter(
        (arg322) =>
          arg322.id === arg321.id ||
          arg322.boardSegment?.designId === arg321.id ||
          arg322.boardFastenerMount?.boardId === arg321.id,
      )
    : [];
  return (
    arg319.doc.transact(arg321 ? "修改板材面" : "添加板材面", (arg323) => {
      arg323.entities = arg323.entities.filter(
        (arg324) => !local440.some((arg325) => arg325.id === arg324.id),
      );
      for (let local441 of Object.values(arg320.definitions)) {
        let local442 = arg323.definitions[local441.id];
        if (local442 && local442.meshHash !== local441.meshHash)
          throw Error("板面固定件模型版本冲突");
        arg323.definitions[local441.id] = local441;
      }
      arg323.entities.push(...arg320.faces, ...arg320.kits);
    }),
    arg320.faces.find(
      (arg326) =>
        materialCatalog_s(arg326, arg320.faces[0]) === arg320.selectedPartKey,
    )?.id || arg320.faces[0].id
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
  export_j as j,
  export_k as k,
  export_l as l,
  export_m as m,
  export_n as n,
  export_o as o,
  export_p as p,
  export_q as q,
};
