// 模块：project-container
// 职责：YJL 工程容器编解码（AES-GCM、deflate、预览 PNG）
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { buildClosedProfileBaseMesh as profileMachiningMesh_buildClosedProfileBaseMesh } from "../geometry/profile-machining-mesh.js";
import { planMachiningAccessories as machiningAccessories_planMachiningAccessories } from "../machining/machining-accessories.js";
import {
  c as hardwareGeometry_c,
  e as hardwareGeometry_e,
  i as hardwareGeometry_i,
  j as hardwareGeometry_j,
  k as hardwareGeometry_k,
  l as hardwareGeometry_l,
  m as hardwareGeometry_m,
  n as hardwareGeometry_n,
  o as hardwareGeometry_o,
  p as hardwareGeometry_p,
  q as hardwareGeometry_q,
  r as hardwareGeometry_r,
} from "./hardware-geometry.js";
import {
  $a as geometryCore_$a,
  A as geometryCore_A,
  B as geometryCore_B,
  Hb as geometryCore_Hb,
  O as geometryCore_O,
  P as geometryCore_P,
  V as geometryCore_V,
  W as geometryCore_W,
  Wb as geometryCore_Wb,
  _a as geometryCore__a,
  ab as geometryCore_ab,
  bb as geometryCore_bb,
  cb as geometryCore_cb,
  db as geometryCore_db,
  i as geometryCore_i,
  kb as geometryCore_kb,
  lb as geometryCore_lb,
  ma as geometryCore_ma,
  mb as geometryCore_mb,
  oa as geometryCore_oa,
  pa as geometryCore_pa,
  q as geometryCore_q,
  t as geometryCore_t,
  ta as geometryCore_ta,
  u as geometryCore_u,
  y as geometryCore_y,
  z as geometryCore_z,
} from "../geometry/geometry-core.js";
import {
  deflateSync as fflate_deflateSync,
  inflateSync as fflate_inflateSync,
} from "fflate";
var value2 = 150 * 1024 * 1024,
  value3 = new TextEncoder().encode("YUJING\r\n"),
  value4 = new TextEncoder(),
  value5 = new TextDecoder("utf-8", {
    fatal: true,
  }),
  value6 = Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]);
function fn1(arg1) {
  if (!arg1) return null;
  let local1 = arg1 instanceof Uint8Array ? arg1 : new Uint8Array(arg1);
  if (
    local1.length < 45 ||
    local1.length > 1024 * 1024 ||
    !value6.every((arg2, arg3) => local1[arg3] === arg2) ||
    new DataView(local1.buffer, local1.byteOffset, local1.byteLength).getUint32(
      8,
    ) !== 13 ||
    String.fromCharCode(...local1.subarray(12, 16)) !== "IHDR"
  )
    throw Error("工程预览 PNG 无效或超过 1 MB");
  let local2 = new DataView(
      local1.buffer,
      local1.byteOffset,
      local1.byteLength,
    ),
    local3 = local2.getUint32(16),
    local4 = local2.getUint32(20);
  if (!local3 || !local4 || local3 > 512 || local4 > 512)
    throw Error("工程预览尺寸须在 1—512 像素");
  return local1;
}
async function fn2() {
  return crypto.subtle.importKey(
    "raw",
    await crypto.subtle.digest(
      "SHA-256",
      value4.encode("Yujing workbench project container v1"),
    ),
    {
      name: "AES-GCM",
    },
    false,
    ["encrypt", "decrypt"],
  );
}
async function export_c(arg4, { preview: arg5 } = {}) {
  let local5 = value4.encode(arg4);
  if (!local5.length || local5.length > value2)
    throw Error("工程文件为空或超过150 MB");
  let local6 = fn1(arg5),
    local7 = new Uint8Array(local6 ? 29 + local6.length : 25);
  (local7.set(value3),
    (local7[8] = local6 ? 2 : 1),
    new DataView(local7.buffer).setUint32(9, local5.length, true),
    crypto.getRandomValues(local7.subarray(13, 25)),
    local6 &&
      (new DataView(local7.buffer).setUint32(25, local6.length, true),
      local7.set(local6, 29)));
  let local8 = new Uint8Array(
      await crypto.subtle.encrypt(
        {
          name: "AES-GCM",
          iv: local7.subarray(13, 25),
          additionalData: local7,
        },
        await fn2(),
        fflate_deflateSync(local5),
      ),
    ),
    local9 = new Uint8Array(local7.length + local8.length);
  if (local9.length > value2) throw Error("编码后的工程超过150 MB");
  return (local9.set(local7), local9.set(local8, local7.length), local9);
}
async function export_d(arg6) {
  if (typeof arg6 == "string") {
    if (value4.encode(arg6).length > value2) throw Error("工程文件超过150 MB");
    return arg6.replace(/^\uFEFF/, "");
  }
  let local10 = arg6 instanceof Uint8Array ? arg6 : new Uint8Array(arg6);
  if (!local10.length || local10.length > value2)
    throw Error("工程文件为空或超过150 MB");
  if (
    new TextDecoder()
      .decode(local10.subarray(0, 128))
      .replace(/^\uFEFF/, "")
      .trimStart()
      .startsWith("{")
  )
    return value5.decode(local10).replace(/^\uFEFF/, "");
  if (
    local10.length < 41 ||
    !value3.every((arg7, arg8) => local10[arg8] === arg7)
  )
    throw Error("不是有效的 峻晨木业 工程");
  if (![1, 2].includes(local10[8])) throw Error("不支持的 峻晨木业 版本");
  let local11 = new DataView(
    local10.buffer,
    local10.byteOffset,
    local10.byteLength,
  ).getUint32(9, true);
  if (!local11 || local11 > value2) throw Error("工程解压尺寸无效");
  let local12 = 25;
  if (local10[8] === 2) {
    if (local10.length < 90) throw Error("工程预览区域不完整");
    let local13 = new DataView(
      local10.buffer,
      local10.byteOffset,
      local10.byteLength,
    ).getUint32(25, true);
    if (local13 > 1024 * 1024 || 29 + local13 + 16 > local10.length)
      throw Error("工程预览区域长度无效");
    (fn1(local10.subarray(29, 29 + local13)), (local12 = 29 + local13));
  }
  try {
    let local14 = new Uint8Array(
      await crypto.subtle.decrypt(
        {
          name: "AES-GCM",
          iv: local10.subarray(13, 25),
          additionalData: local10.subarray(0, local12),
        },
        await fn2(),
        local10.subarray(local12),
      ),
    );
    return value5.decode(
      fflate_inflateSync(local14, {
        out: new Uint8Array(local11),
      }),
    );
  } catch {
    throw Error("工程完整性校验失败或文件已损坏");
  }
}
import * as THREE from "three";
import * as THREE_2 from "three";
function export_b(arg9, arg10, arg11, arg12, { definitionFor: arg13 } = {}) {
  let local15 = arg13?.(arg11) || arg10.definitions[arg11.componentId],
    local16 = arg13?.(arg12) || arg10.definitions[arg12.componentId];
  if (local15?.kind !== "profile" || local16?.kind !== "profile" || !arg9)
    return null;
  let fn24 = (arg14, arg15) => {
      let local19 = profileMachiningMesh_buildClosedProfileBaseMesh(
          arg15.meshData,
          arg14.length,
          arg15,
        ),
        local20 = new THREE_2.Quaternion(...arg14.quaternion),
        local21 = new THREE_2.Vector3(...arg14.position),
        local22 = new THREE_2.Vector3();
      for (let local25 = 0; local25 < local19.vertices.length; local25 += 3)
        (local22
          .set(
            local19.vertices[local25],
            local19.vertices[local25 + 1],
            local19.vertices[local25 + 2],
          )
          .applyQuaternion(local20)
          .add(local21),
          (local19.vertices[local25] = local22.x),
          (local19.vertices[local25 + 1] = local22.y),
          (local19.vertices[local25 + 2] = local22.z));
      let local23 = new arg9.Manifold(
          new arg9.Mesh({
            numProp: 3,
            vertProperties: new Float32Array(local19.vertices),
            triVerts: new Uint32Array(local19.triangles),
          }),
        ),
        local24 = hardwareGeometry_c(arg14.endSlices);
      if (local24 && typeof local23.trimByPlane == "function") {
        let local26 = arg15.bounds || arg15.meshData?.bounds;
        for (let local27 of ["start", "end"]) {
          if (!local24[local27]) continue;
          let local28 = hardwareGeometry_e(
            local26,
            arg14.length,
            local27,
            local24[local27],
          );
          if (!local28) continue;
          let local29 = local28.normal
              .clone()
              .applyQuaternion(local20)
              .normalize(),
            local30 = local28.normal
              .clone()
              .multiplyScalar(-local28.constant)
              .applyQuaternion(local20)
              .add(local21),
            local31 = local29.dot(local30),
            local32 = local23.trimByPlane(
              [local29.x, local29.y, local29.z],
              local31,
            );
          (local23.delete(), (local23 = local32));
        }
      }
      return local23;
    },
    local17 = null,
    local18 = null;
  try {
    if (
      ((local17 = fn24(arg11, local15)),
      (local18 = fn24(arg12, local16)),
      local17.status() !== "NoError" || local18.status() !== "NoError")
    )
      return null;
    let local33 = local17.intersect(local18);
    try {
      return local33.status() === "NoError" ? local33.volume() : null;
    } finally {
      local33.delete();
    }
  } finally {
    (local17?.delete(), local18?.delete());
  }
}
import * as THREE_3 from "three";
var value7 = [30, 60, 120],
  fn3 = (arg16) => new THREE_3.Vector3(...arg16),
  fn4 = (arg17) => new THREE_3.Quaternion(...arg17.quaternion);
function fn5(arg18, arg19) {
  if (arg18?.kind !== "profile") return null;
  let local34 = arg19?.profiles?.[arg18?.abstractId]?.profileGroup;
  if (local34 === "T20M") return "2020";
  if (local34 === "T30M") return "3030";
  if (local34 === "T40M") return "4040";
  let local35 = arg18.bounds?.size
      ?.slice(0, 2)
      ?.sort((arg20, arg21) => arg20 - arg21),
    local36 = String(arg18.abstractId || "");
  for (let local37 of [20, 30, 40])
    if (
      new RegExp(
        "^PROF" +
          local37 +
          "-|\\b" +
          local37 +
          "(?:" +
          local37 +
          "|" +
          local37 * 2 +
          "|" +
          local37 * 3 +
          "|" +
          local37 * 4 +
          ")\\b",
        "i",
      ).test(local36) &&
      local35 &&
      Math.abs(local35[0] - local37) < 0.2
    )
      return "" + local37 + local37;
  if (local35) {
    for (let local38 of [20, 30, 40])
      if (
        Math.abs(local35[0] - local38) < 0.2 &&
        Math.abs(local35[1] - local38) < 0.2
      )
        return "" + local38 + local38;
  }
  return null;
}
function fn6(arg22, arg23) {
  let local39 = geometryCore_i(arg23),
    local40 = fn4(arg22),
    local41 = fn3(arg22.position),
    local42 = arg23.bounds || arg23.meshData?.bounds,
    local43 = [];
  for (let local44 of [0, 1])
    for (let local45 of [-1, 1]) {
      let local46 = local39[local44 + ":" + local45];
      if (!local46?.length) continue;
      let local47 = local45 > 0 ? local42.max[local44] : local42.min[local44],
        local48 = new THREE_3.Vector3(
          local44 === 0 ? local45 : 0,
          local44 === 1 ? local45 : 0,
          0,
        )
          .applyQuaternion(local40)
          .normalize();
      for (let local49 of local46) {
        let local50 = new THREE_3.Vector3(
          local44 === 0 ? local47 : local49.center,
          local44 === 1 ? local47 : local49.center,
          0,
        );
        local43.push({
          normal: local48,
          start: local50.applyQuaternion(local40).add(local41),
          key: local44 + ":" + local45 + ":" + Math.round(local49.center * 10),
        });
      }
    }
  return local43;
}
function fn7(arg24, arg25, arg26) {
  let local51 = arg24?.connectionRecipes,
    local52 = new Set(arg26 || []),
    local53 = arg25.entities.filter(
      (arg27) =>
        local52.has(arg27.id) &&
        !arg27.hidden &&
        !arg27.locked &&
        arg25.definitions[arg27.componentId]?.kind === "profile" &&
        Number.isFinite(arg27.length) &&
        arg27.length >= 40,
    ),
    local54 = (arg25.connections || []).filter(
      (arg28) => arg28.kind === "angle-bracket",
    ),
    local55 = new Set(
      local54.map((arg29) => arg29.specification?.slotKey).filter(Boolean),
    ),
    local56 = [],
    local57 = [],
    local58 = [],
    local59 = new Set(),
    local60 = local53.map((arg30) => {
      let local61 = arg25.definitions[arg30.componentId],
        local62 = new THREE_3.Vector3(0, 0, 1)
          .applyQuaternion(fn4(arg30))
          .normalize();
      return {
        e: arg30,
        def: local61,
        series: fn5(local61, local51),
        axisZ: local62,
        slots: fn6(arg30, local61),
      };
    });
  for (let local63 = 0; local63 < local60.length; local63++)
    for (let local64 = local63 + 1; local64 < local60.length; local64++) {
      let local65 = local60[local63],
        local66 = local60[local64],
        local67 = local65.axisZ.dot(local66.axisZ),
        local68 = 1 - local67 * local67;
      if (local68 < 0.04 || Math.abs(local67) < 0.05) continue;
      if (!local65.series || local65.series !== local66.series) {
        local58.push({
          pair: [
            local65.e.partNumber || local65.e.name,
            local66.e.partNumber || local66.e.name,
          ],
          reason: "两根斜交型材不是同系列（20/30/40）",
        });
        continue;
      }
      let local69 = new THREE_3.Vector3()
        .crossVectors(local65.axisZ, local66.axisZ)
        .normalize();
      for (let local70 of local65.slots)
        if (!(Math.abs(local70.normal.dot(local69)) > 0.08))
          for (let local71 of local66.slots) {
            if (Math.abs(local71.normal.dot(local69)) > 0.08) continue;
            let local72 = local71.start.clone().sub(local70.start),
              local73 =
                (local72.dot(local65.axisZ) -
                  local72.dot(local66.axisZ) * local67) /
                local68,
              local74 =
                (local72.dot(local65.axisZ) * local67 -
                  local72.dot(local66.axisZ)) /
                local68;
            if (
              local73 < -25 ||
              local73 > local65.e.length + 25 ||
              local74 < -25 ||
              local74 > local66.e.length + 25
            )
              continue;
            let local75 = local70.start
                .clone()
                .addScaledVector(local65.axisZ, local73),
              local76 = local71.start
                .clone()
                .addScaledVector(local66.axisZ, local74);
            if (local75.distanceTo(local76) > 2.5) continue;
            let local77 = local75.clone().add(local76).multiplyScalar(0.5),
              local78 = local65.axisZ
                .clone()
                .multiplyScalar(
                  local71.normal.dot(local65.axisZ) >= 0 ? 1 : -1,
                ),
              local79 = local66.axisZ
                .clone()
                .multiplyScalar(
                  local70.normal.dot(local66.axisZ) >= 0 ? 1 : -1,
                );
            if (
              local78.dot(local71.normal) <= 0.15 ||
              local79.dot(local70.normal) <= 0.15
            )
              continue;
            let local80 =
                (Math.acos(
                  THREE_3.MathUtils.clamp(local78.dot(local79), -1, 1),
                ) *
                  180) /
                Math.PI,
              local81 = value7.find(
                (arg31) => Math.abs(local80 - arg31) <= 6.5,
              );
            if (!local81) continue;
            let local82 =
                local78.dot(local65.axisZ) > 0
                  ? local65.e.length - local73
                  : local73,
              local83 =
                local79.dot(local66.axisZ) > 0
                  ? local66.e.length - local74
                  : local74,
              local84 = local65.series + "-" + local81,
              local85 = geometryCore_V[local84];
            if (
              !local85 ||
              local82 < local85.armMm * 0.72 ||
              local83 < local85.armMm * 0.72
            )
              continue;
            let local86 = local78.clone().add(local79).normalize(),
              local87 = local77.clone().addScaledVector(local86, 14),
              local88 = local77
                .clone()
                .addScaledVector(local78, local85.armMm - 2)
                .addScaledVector(local70.normal, local85.thicknessMm * 0.5),
              local89 = local77
                .clone()
                .addScaledVector(local79, local85.armMm - 2)
                .addScaledVector(local71.normal, local85.thicknessMm * 0.5),
              fn25 = (arg32, arg33) => {
                let local95 = arg33
                    .clone()
                    .sub(fn3(arg32.e.position))
                    .applyQuaternion(fn4(arg32.e).invert()),
                  local96 = arg32.def.bounds || arg32.def.meshData?.bounds;
                return (
                  local95.x > local96.min[0] + 0.5 &&
                  local95.x < local96.max[0] - 0.5 &&
                  local95.y > local96.min[1] + 0.5 &&
                  local95.y < local96.max[1] - 0.5 &&
                  local95.z > 0.5 &&
                  local95.z < arg32.e.length - 0.5
                );
              };
            if (
              fn25(local65, local87) ||
              fn25(local66, local87) ||
              local60.some(
                (arg34) =>
                  arg34 !== local65 &&
                  arg34 !== local66 &&
                  (fn25(arg34, local88) ||
                    fn25(arg34, local89) ||
                    fn25(arg34, local87)),
              )
            )
              continue;
            let local90 =
              "angle-bracket|" +
              [local65.e.id, local66.e.id].sort().join(":") +
              "|" +
              local81 +
              "|" +
              Math.round(local77.x) +
              ":" +
              Math.round(local77.y) +
              ":" +
              Math.round(local77.z);
            if (local59.has(local90)) continue;
            if ((local59.add(local90), local55.has(local90))) {
              local57.push({
                slotKey: local90,
                code: local84,
                srcEntityId: local65.e.id,
                dstEntityId: local66.e.id,
              });
              continue;
            }
            let local91 = local78.clone().normalize(),
              local92 = local70.normal.clone().normalize(),
              local93 = local91.clone().cross(local92).normalize(),
              local94 = new THREE_3.Quaternion().setFromRotationMatrix(
                new THREE_3.Matrix4().makeBasis(local93, local91, local92),
              );
            local56.push({
              slotKey: local90,
              code: local84,
              angleDeg: local81,
              series: local65.series,
              srcEntityId: local65.e.id,
              dstEntityId: local66.e.id,
              position: local77
                .toArray()
                .map((arg35) => Math.round(arg35 * 10000) / 10000),
              quaternion: local94.toArray(),
              label:
                (local65.e.partNumber || local65.e.name) +
                " × " +
                (local66.e.partNumber || local66.e.name) +
                " · " +
                local84 +
                "（" +
                local81 +
                "°）",
            });
          }
    }
  return {
    kind: "angle-bracket",
    _state: arg25,
    installable: local56,
    existing: local57,
    skipped: local58,
  };
}
async function fn8(arg36, arg37, { canCommit: arg38 = () => true } = {}) {
  if (!arg37 || arg37.kind !== "angle-bracket")
    throw Error("无效的角度角码安装方案");
  if (!arg37.installable.length)
    return {
      installed: 0,
      skipped: arg37.skipped,
    };
  let local97 = new Map();
  for (let local99 of new Set(arg37.installable.map((arg39) => arg39.code)))
    local97.set(local99, await geometryCore_W(local99));
  if (!arg38())
    return {
      installed: 0,
      skipped: arg37.skipped,
    };
  let local98 = [];
  return (
    arg36.doc.transact(
      "批量安装 " + arg37.installable.length + " 套角度角码",
      (arg40) => {
        for (let local100 of arg37.installable) {
          let local101 = local97.get(local100.code);
          arg40.definitions[local101.id] ||
            (arg40.definitions[local101.id] = structuredClone(local101));
          let local102 = crypto.randomUUID(),
            local103 = geometryCore_Wb("component", {
              componentId: local101.id,
              name: local101.name,
              position: local100.position,
              quaternion: local100.quaternion,
              connectionId: local102,
              connectionRole: "angle-bracket",
            });
          (arg40.entities.push(local103),
            local98.push(local103.id),
            arg40.connections.push({
              id: local102,
              kind: "angle-bracket",
              purpose: "installed",
              srcEntityId: local100.srcEntityId,
              dstEntityId: local100.dstEntityId,
              profileIds: [local100.srcEntityId, local100.dstEntityId],
              connectorEntityIds: [local103.id],
              specification: {
                code: local100.code,
                angleDeg: local100.angleDeg,
                series: local100.series,
                slotKey: local100.slotKey,
              },
            }));
        }
      },
    ),
    {
      installed: local98.length,
      skipped: arg37.skipped,
      entityIds: local98,
    }
  );
}
var value8 = 0.001,
  fn9 = (arg41) => new THREE.Vector3(...arg41),
  fn10 = (arg42, arg43) =>
    fn9(arg43)
      .applyQuaternion(new THREE.Quaternion(...arg42.quaternion))
      .add(fn9(arg42.position)),
  fn11 = (arg44, arg45) =>
    fn9(arg45).applyQuaternion(new THREE.Quaternion(...arg44.quaternion)),
  fn12 = (arg46, arg47, arg48) => [
    arg47.localPoint[0],
    arg47.localPoint[1],
    (arg48 ? arg46.length : 0) + arg47.localPoint[2],
  ],
  fn13 = (arg49) =>
    !arg49?.srcAnchor || !arg49?.dstAnchor
      ? null
      : [
          arg49.srcEntityId,
          arg49.srcAnchor.end,
          arg49.srcAnchor.holeKey,
          arg49.dstEntityId,
          arg49.dstAnchor.slotKey,
        ].join("|"),
  fn14 = (arg50) =>
    arg50
      ? arg50.srcAnchor
        ? [
            [
              arg50.srcEntityId,
              arg50.srcAnchor.end,
              arg50.srcAnchor.holeKey,
            ].join("|"),
          ]
        : Array.isArray(arg50.machining) &&
            arg50.machining.some((arg51) => arg51?.kind === "tapAnnotation")
          ? arg50.machining
              .filter((arg52) => arg52?.kind === "tapAnnotation")
              .map((arg53) =>
                [
                  arg53.ownerEntityId,
                  arg53.end === "B" ? 1 : 0,
                  arg53.holeKey,
                ].join("|"),
              )
          : (arg50.kind === "floor-mount" || arg50.kind === "end-cap") &&
              arg50.hostEntityId &&
              (arg50.end === 0 || arg50.end === 1) &&
              arg50.holeKey
            ? [[arg50.hostEntityId, arg50.end, arg50.holeKey].join("|")]
            : []
      : [],
  fn15 = (arg54) =>
    ({
      "-1,0,0": "A",
      "0,-1,0": "B",
      "1,0,0": "C",
      "0,1,0": "D",
    })[arg54?.join(",")] || "?";
function fn16(arg55, arg56, arg57, arg58, arg59) {
  let local104 = new THREE.Quaternion(...arg55.quaternion),
    local105 = new THREE.Quaternion(...arg56.quaternion),
    local106 = new THREE.Vector3(0, 0, arg57 ? 1 : -1).applyQuaternion(
      local104,
    ),
    local107 = fn11(arg56, arg59.localAxis),
    local108 = new THREE.Vector3(0, 0, 1).applyQuaternion(local104),
    local109 = new THREE.Vector3(0, 0, 1).applyQuaternion(local105);
  if (
    local106.dot(local107) > -0.999 ||
    Math.abs(local108.dot(local109)) > value8
  )
    return null;
  let local110 = fn10(arg55, fn12(arg55, arg58, arg57)),
    local111 = fn10(arg56, arg59.localPoint),
    local112 = local110.clone().sub(local111).dot(local109),
    local113 = local111.clone().addScaledVector(local109, local112);
  return local112 < -value8 ||
    local112 > arg56.length + value8 ||
    local110.distanceTo(local113) > value8
    ? null
    : {
        point: local110,
        along: local112,
      };
}
function fn17(arg60, arg61, arg62, arg63, arg64) {
  let local114 = fn16(arg60, arg61, arg62, arg63, arg64);
  if (!local114) throw Error("接头在安装前已移位");
  return local114.along;
}
var export_g = class {
  constructor(arg65) {
    this.app = arg65;
  }
  ["inspect"](arg66) {
    return this.app.viewport.setConnectionInspect(arg66);
  }
  async ["planMachining"](
    arg67,
    arg68,
    { allowMultiFace: arg69 = false } = {},
  ) {
    let local115 = this.app.connectionRecipes,
      local116 = new Set(arg68),
      local117 = arg67.entities.filter(
        (arg70) =>
          local116.has(arg70.id) &&
          !arg70.hidden &&
          !arg70.locked &&
          arg67.definitions[arg70.componentId]?.kind === "profile",
      ),
      local118 = [],
      local119 = [],
      local120 = [],
      local121 = new Map();
    if (!local115) throw Error("连接加工目录尚未加载");
    for (let local134 of arg67.connections || [])
      for (let local135 of fn14(local134)) local121.set(local135, local134);
    for (let local136 of arg67.entities.filter(
      (arg71) =>
        local116.has(arg71.id) &&
        arg71.locked &&
        arg67.definitions[arg71.componentId]?.kind === "profile",
    ))
      local119.push({
        srcId: local136.id,
        reason:
          (local136.partNumber || local136.name || local136.id) + " 已锁定",
      });
    if (local117.length < 2)
      return {
        purpose: "machining-plan",
        records: [],
        summary: [],
        skipped: [
          ...local119,
          {
            reason: "请框选至少两根可见、未锁定型材",
          },
        ],
        existing: local120,
        _state: arg67,
      };
    for (let local137 of local117)
      for (let local138 of local117) {
        if (local137.id === local138.id) continue;
        let local139 = arg67.definitions[local137.componentId],
          local140 = arg67.definitions[local138.componentId],
          local141 = local115.profiles[local139.abstractId],
          local142 = local115.profiles[local140.abstractId];
        for (let local143 of [0, 1]) {
          if (
            geometryCore_u(local137, local139, local138, local140, local143, 5)
              ?.state !== "valid"
          )
            continue;
          let local144 = geometryCore_$a(local141, local142);
          if (!local144) {
            local119.push({
              srcId: local137.id,
              dstId: local138.id,
              reason:
                (local137.partNumber || local137.name || local137.id) +
                " → " +
                (local138.partNumber || local138.name || local138.id) +
                "：缺少该实际型材的 2020 / 3030 / 4040 加工规格",
            });
            continue;
          }
          if (local137.length < 60 - value8) {
            local119.push({
              srcId: local137.id,
              dstId: local138.id,
              reason:
                (local137.partNumber || local137.name || local137.id) +
                "：长度不足 60 mm 攻丝标注深度",
            });
            continue;
          }
          if (!local141?.holes?.length || !local142?.slots?.length) {
            local119.push({
              srcId: local137.id,
              dstId: local138.id,
              reason: "该实际型材没有可核验的目录端孔或槽",
            });
            continue;
          }
          let local145 = false;
          for (let local146 of local141.holes.filter(
            (arg72) => arg72.connectable && arg72.profileAttachable,
          ))
            for (let local147 of local142.slots.filter(
              (arg73) => arg73.connectable && arg73.profileAttachable,
            )) {
              let local148 = geometryCore_cb(
                local137,
                local138,
                local143,
                local146,
                local147,
                local142,
              );
              if (!local148) continue;
              local145 = true;
              let local149 = [local137.id, local143, local146.key].join("|"),
                local150 = [
                  local137.id,
                  local143,
                  local146.key,
                  local138.id,
                  local147.key,
                ].join("|"),
                local151 = local121.get(local149);
              if (local151) {
                let local152 =
                  local151.purpose === "machining-plan" &&
                  fn13(local151) === local150
                    ? geometryCore_db(arg67, local151, local115)
                    : null;
                local152?.state === "valid" || local152?.replaceable
                  ? (local152.state === "valid" &&
                      local120.push({
                        key: local150,
                        srcId: local137.id,
                        dstId: local138.id,
                        recordId: local151.id,
                        reason: "该孔槽已生成有效加工记录",
                      }),
                    local118.push({
                      source: local137,
                      target: local138,
                      sourceDef: local139,
                      targetDef: local140,
                      src: local141,
                      dst: local142,
                      end: local143,
                      hole: local146,
                      slot: local147,
                      frame: local148,
                      spec: local144,
                      key: local150,
                      stationKey: local149,
                      existingRecord: local151,
                      replacingLegacy: local152.replaceable,
                    }))
                  : local119.push({
                      srcId: local137.id,
                      dstId: local138.id,
                      reason:
                        local152?.reason || "该源端孔已有其他连接或加工记录",
                    });
                continue;
              }
              local118.push({
                source: local137,
                target: local138,
                sourceDef: local139,
                targetDef: local140,
                src: local141,
                dst: local142,
                end: local143,
                hole: local146,
                slot: local147,
                frame: local148,
                spec: local144,
                key: local150,
                stationKey: local149,
              });
            }
          local145 ||
            local119.push({
              srcId: local137.id,
              dstId: local138.id,
              reason:
                (local137.partNumber || local137.name || local137.id) +
                "：接触成立，但真实端孔与可连接槽线未对准或无背侧入口",
            });
        }
      }
    let local122 = new Set(local118.map((arg74) => arg74.target.id));
    for (let local153 of arg67.connections || []) {
      if (
        !local153?.srcAnchor ||
        !local153?.dstAnchor ||
        local153.purpose !== "machining-plan" ||
        !local122.has(local153.dstEntityId) ||
        local116.has(local153.srcEntityId) ||
        geometryCore_db(arg67, local153, local115).state !== "valid"
      )
        continue;
      let local154 = arg67.entities.find(
          (arg75) => arg75.id === local153.srcEntityId,
        ),
        local155 = arg67.entities.find(
          (arg76) => arg76.id === local153.dstEntityId,
        ),
        local156 = arg67.definitions[local154.componentId],
        local157 = arg67.definitions[local155.componentId],
        local158 = local115.profiles[local156.abstractId],
        local159 = local115.profiles[local157.abstractId],
        local160 = local158.holes.find(
          (arg77) => arg77.key === local153.srcAnchor.holeKey,
        ),
        local161 = local159.slots.find(
          (arg78) => arg78.key === local153.dstAnchor.slotKey,
        ),
        local162 = geometryCore_cb(
          local154,
          local155,
          local153.srcAnchor.end,
          local160,
          local161,
          local159,
        );
      local162 &&
        local118.push({
          source: local154,
          target: local155,
          sourceDef: local156,
          targetDef: local157,
          src: local158,
          dst: local159,
          end: local153.srcAnchor.end,
          hole: local160,
          slot: local161,
          frame: local162,
          spec: geometryCore_$a(local158, local159),
          key: fn13(local153),
          stationKey: [local154.id, local153.srcAnchor.end, local160.key].join(
            "|",
          ),
          existingRecord: local153,
          contextOnly: true,
        });
    }
    local118.sort(
      (arg79, arg80) =>
        arg79.target.id.localeCompare(arg80.target.id) ||
        arg79.frame.station - arg80.frame.station ||
        Number(arg79.slot.faceIndex) - Number(arg80.slot.faceIndex) ||
        (arg79.source.partNumber || arg79.source.name || "").localeCompare(
          arg80.source.partNumber || arg80.source.name || "",
        ) ||
        arg79.hole.key.localeCompare(arg80.hole.key),
    );
    let local123 = [];
    for (let local163 of local118) {
      let local164 = local123.find(
        (arg81) =>
          arg81[0].target.id === local163.target.id &&
          Math.abs(arg81[0].frame.station - local163.frame.station) < value8,
      );
      (local164 || ((local164 = []), local123.push(local164)),
        local164.push(local163));
    }
    let local124 = new Map();
    for (let local165 of local122) {
      let local166 = new Map();
      for (let local167 of local123.filter(
        (arg82) => arg82[0].target.id === local165,
      )) {
        let local168 = local167.filter((arg83, arg84) =>
          local167.some(
            (arg85, arg86) =>
              arg86 !== arg84 &&
              arg85.source.id !== arg83.source.id &&
              fn9(arg83.slot.localAxis).dot(fn9(arg85.slot.localAxis)) < -0.999,
          ),
        );
        if (local168.length === 2) {
          for (let local170 of local168) {
            let local171 = geometryCore_q(
              local170.targetDef,
              local170.frame.farSlot,
            );
            if (
              local171 !== null &&
              local171 > 0 &&
              local171 <= local170.frame.throughDepthMm
            ) {
              let local172 = fn15(local170.frame.localAxis);
              local166.set(local172, (local166.get(local172) || 0) + 1);
            }
          }
          continue;
        }
        let local169 = new Set(
          local167
            .filter((arg87) => {
              if (arg87.existingRecord?.kind === "spring-clip") return false;
              let local173 = geometryCore_q(
                arg87.targetDef,
                arg87.frame.farSlot,
              );
              return (
                local173 !== null &&
                local173 > 0 &&
                local173 <= arg87.frame.throughDepthMm
              );
            })
            .map((arg88) => fn15(arg88.frame.localAxis)),
        );
        for (let local174 of local169)
          local166.set(local174, (local166.get(local174) || 0) + 1);
      }
      for (let local175 of local118.filter(
        (arg89) =>
          arg89.target.id === local165 &&
          arg89.existingRecord?.machining?.some(
            (arg90) => arg90.kind === "counterbore",
          ),
      ))
        local166.set(fn15(local175.frame.localAxis), 1 / 0);
      for (let local176 of arg67.entities.find((arg91) => arg91.id === local165)
        ?.manualMachining || [])
        local176.kind === "counterbore" && local166.set(local176.face, 1 / 0);
      local124.set(
        local165,
        [...local166].sort(
          (arg92, arg93) =>
            arg93[1] - arg92[1] || arg92[0].localeCompare(arg93[0]),
        )[0]?.[0],
      );
    }
    for (let local177 of local123)
      local177.sort(
        (arg94, arg95) =>
          +(fn15(arg95.frame.localAxis) === local124.get(arg95.target.id)) -
            +(fn15(arg94.frame.localAxis) === local124.get(arg94.target.id)) ||
          Number(arg94.slot.faceIndex) - Number(arg95.slot.faceIndex),
      );
    let local125 = [],
      local126 = [],
      local127 = new Set(),
      local128 = new Set(),
      fn26 = (arg96, arg97 = false) => {
        let local178 = new Set(),
          local179 = [
            ...new Map(
              arg96.map((arg98) => [arg98.slot.faceIndex, arg98]),
            ).values(),
          ],
          local180 =
            local179.length === 2 &&
            local179[0].source.id !== local179[1].source.id &&
            Math.abs(
              fn9(local179[0].slot.localAxis).dot(
                fn9(local179[1].slot.localAxis),
              ),
            ) < 0.01,
          local181 = new Map(
            arg96
              .filter((arg99) => arg99.existingRecord)
              .map((arg100) => [
                arg100.slot.faceIndex,
                arg100.existingRecord.kind,
              ]),
          ),
          local182 = null;
        if (local180) {
          let [local183, local184] = local179;
          local181.has(local183.slot.faceIndex) &&
          !local181.has(local184.slot.faceIndex)
            ? (local182 =
                local181.get(local183.slot.faceIndex) === "counterbore-tap"
                  ? local184.slot.faceIndex
                  : local183.slot.faceIndex)
            : local181.has(local184.slot.faceIndex) &&
                !local181.has(local183.slot.faceIndex)
              ? (local182 =
                  local181.get(local184.slot.faceIndex) === "counterbore-tap"
                    ? local183.slot.faceIndex
                    : local184.slot.faceIndex)
              : (local182 = local184.slot.faceIndex);
        }
        for (let local185 of arg96) {
          let {
            source: local186,
            target: local187,
            sourceDef: local188,
            targetDef: local189,
            src: local190,
            dst: local191,
            end: local192,
            hole: local193,
            slot: local194,
            frame: local195,
            spec: local196,
            key: local197,
            stationKey: local198,
          } = local185;
          if (
            (local185.existingRecord &&
              !local185.replacingLegacy &&
              (!arg97 || local185.existingRecord.kind === "spring-clip")) ||
            local128.has(local197)
          )
            continue;
          if ((local128.add(local197), local178.has(local198))) {
            local119.push({
              srcId: local186.id,
              dstId: local187.id,
              reason: "同一源端孔对应多个目标槽，需明确唯一加工面",
            });
            continue;
          }
          local178.add(local198);
          let local199 = local185.replacingLegacy
              ? "counterbore-tap"
              : arg97 || (local180 && local194.faceIndex === local182)
                ? "spring-clip"
                : "counterbore-tap",
            local200 = local195.farSlot,
            local201 =
              local199 === "counterbore-tap"
                ? geometryCore_q(local189, local200)
                : null;
          if (
            local199 === "counterbore-tap" &&
            (local201 === null ||
              local201 <= 0 ||
              local201 > local195.throughDepthMm)
          ) {
            local119.push({
              srcId: local186.id,
              dstId: local187.id,
              reason: "目标背侧真实槽底无法确定沉孔深度",
            });
            continue;
          }
          let local202 = geometryCore_bb(
              local196.key,
              local199,
              local115,
              this.app.catalog?.items || [],
              local195.throughDepthMm,
            ),
            local203 = {
              id: crypto.randomUUID(),
              ownerEntityId: local186.id,
              kind: "tapAnnotation",
              end: local192 ? "B" : "A",
              holeKey: local193.key,
              localXY: local193.localPoint.slice(0, 2),
              thread: local196.thread === "M6" ? "M6x1.0" : "M8x1.25",
              effectiveDepthMm: 60,
              provenance: "user-specification",
              geometryEffect: "none",
              sourceHash: geometryCore_A,
            },
            local204 =
              local199 === "counterbore-tap"
                ? {
                    id: crypto.randomUUID(),
                    ownerEntityId: local187.id,
                    kind: "counterbore",
                    recipeId: "user-" + local196.key,
                    localOrigin: local195.localOrigin,
                    localAxis: local195.localAxis,
                    parameters: {
                      diameter: local196.clearanceDiameterMm,
                      depth: local195.throughDepthMm,
                      secondDiameter: local196.counterboreDiameterMm,
                      secondDepth: local201,
                    },
                    provenance: "user-specification",
                    geometryEffect: "cut",
                    sourceHash: geometryCore_A,
                  }
                : {
                    id: crypto.randomUUID(),
                    ownerEntityId: local187.id,
                    kind: "accessHole",
                    recipeId: "user-access-hole",
                    localOrigin: local195.localOrigin,
                    localAxis: local195.localAxis,
                    parameters: {
                      diameter: geometryCore__a[local196.key].accessDiameterMm,
                      depth: local195.throughDepthMm,
                    },
                    accessDiameterMm:
                      geometryCore__a[local196.key].accessDiameterMm,
                    provenance: "jlcfa-process",
                    geometryEffect: "cut",
                    sourceHash: geometryCore_A,
                  },
            local205 = {
              id: crypto.randomUUID(),
              purpose: "machining-plan",
              kind: local199,
              srcEntityId: local186.id,
              dstEntityId: local187.id,
              srcAnchor: {
                end: local192,
                holeKey: local193.key,
                localPoint: local193.localPoint,
                localAxis: local193.localAxis,
              },
              dstAnchor: {
                slotKey: local194.key,
                faceKey: String(local194.faceIndex),
                localPoint: local194.localPoint,
                localNormal: local194.localAxis,
              },
              connectorEntityIds: [],
              hardware: [],
              specifiedHardware: local202,
              specification: {
                series: local196.key,
                provenance: "user-specification",
                farSlotKey: local200.key,
                throughDepthMm: local195.throughDepthMm,
                ...(local201 !== null
                  ? {
                      counterboreDepthMm: local201,
                    }
                  : {}),
              },
              machining: [local203, local204],
            },
            local206 = local185.existingRecord
              ? {
                  ...arg67,
                  connections: arg67.connections.filter(
                    (arg101) => arg101.id !== local185.existingRecord.id,
                  ),
                }
              : arg67,
            local207 = geometryCore_db(local206, local205, local115);
          if (local207.state !== "valid") {
            local119.push({
              srcId: local186.id,
              dstId: local187.id,
              reason: local207.reason,
            });
            continue;
          }
          (local125.push(local205),
            local185.existingRecord &&
              local127.add(local185.existingRecord.id));
        }
      };
    for (let local208 of local123) {
      let local209 = [];
      for (let local212 = 0; local212 < local208.length; local212++)
        for (
          let local213 = local212 + 1;
          local213 < local208.length;
          local213++
        )
          local208[local212].source.id !== local208[local213].source.id &&
            fn9(local208[local212].slot.localAxis).dot(
              fn9(local208[local213].slot.localAxis),
            ) < -0.999 &&
            local209.push([local208[local212], local208[local213]]);
      if (local209.length > 1) {
        local119.push({
          dstId: local208[0].target.id,
          reason: "同一站位存在多组对向梁，螺杆交叉干涉，需明确加工方案",
        });
        continue;
      }
      let local210 = new Set(local208.map((arg102) => arg102.key)),
        local211 = [];
      for (let local214 of local208) {
        for (let local215 of arg67.entities) {
          if (
            local215.id === local214.source.id ||
            local215.id === local214.target.id ||
            local215.hidden ||
            arg67.definitions[local215.componentId]?.kind !== "profile"
          )
            continue;
          let local216 = arg67.definitions[local215.componentId],
            local217 = local115.profiles[local216.abstractId];
          if (!(!local217 || !geometryCore_$a(local217, local214.dst))) {
            for (let local218 of [0, 1])
              if (
                geometryCore_u(
                  local215,
                  local216,
                  local214.target,
                  local214.targetDef,
                  local218,
                  5,
                )?.state === "valid"
              ) {
                for (let local219 of local217.holes.filter(
                  (arg103) => arg103.connectable && arg103.profileAttachable,
                ))
                  for (let local220 of local214.dst.slots.filter(
                    (arg104) =>
                      arg104.connectable &&
                      arg104.profileAttachable &&
                      fn9(arg104.localAxis).dot(fn9(local214.slot.localAxis)) <
                        -0.999,
                  )) {
                    let local221 = geometryCore_cb(
                        local215,
                        local214.target,
                        local218,
                        local219,
                        local220,
                        local214.dst,
                      ),
                      local222 = [
                        local215.id,
                        local218,
                        local219.key,
                        local214.target.id,
                        local220.key,
                      ].join("|");
                    if (
                      local221 &&
                      Math.abs(local221.station - local214.frame.station) <
                        value8 &&
                      !local210.has(local222)
                    ) {
                      let local223 = fn11(
                          local214.target,
                          local214.slot.localAxis,
                        ),
                        local224 = fn9(local221.worldPoint).sub(
                          fn9(local214.frame.worldPoint),
                        );
                      local224
                        .addScaledVector(local223, -local224.dot(local223))
                        .length() < value8 &&
                        local211.push(
                          local215.partNumber || local215.name || local215.id,
                        );
                    }
                  }
              }
          }
        }
        for (let local225 of arg67.connections || []) {
          if (
            local225.dstEntityId !== local214.target.id ||
            local225.srcEntityId === local214.source.id ||
            fn9(local225.dstAnchor?.localNormal || [0, 0, 0]).dot(
              fn9(local214.slot.localAxis),
            ) > -0.999 ||
            local210.has(fn13(local225))
          )
            continue;
          let local226 = local225.machining?.find(
            (arg105) =>
              arg105.ownerEntityId === local214.target.id && arg105.localOrigin,
          )?.localOrigin?.[2];
          Number.isFinite(local226) &&
            Math.abs(local226 - local214.frame.station) < value8 &&
            local211.push("既有连接 " + local225.id);
        }
      }
      if (local211.length) {
        local119.push({
          dstId: local208[0].target.id,
          reason:
            "同站对向共轴关联未形成完整三件节点（" +
            [...new Set(local211)].join("、") +
            "）；请选择两梁和立柱完整三件，已有实际安装件需先处理，不生成第二侧沉孔",
        });
        continue;
      }
      if (
        local209.length === 1 &&
        local209[0].every((arg106) => !arg106.contextOnly) &&
        local209[0][0].spec.key === local209[0][1].spec.key
      ) {
        let [local227, local228] = local209[0].sort(
            (arg107, arg108) =>
              Number(arg107.slot.faceIndex) - Number(arg108.slot.faceIndex) ||
              arg107.key.localeCompare(arg108.key),
          ),
          local229 = fn11(local227.target, local227.slot.localAxis),
          local230 = fn9(local227.frame.worldPoint).sub(
            fn9(local228.frame.worldPoint),
          ),
          local231 = [];
        for (let local236 of arg67.connections || []) {
          if (
            local236.dstEntityId !== local227.target.id ||
            [local227.source.id, local228.source.id].includes(
              local236.srcEntityId,
            ) ||
            local236.purpose === "machining-plan"
          )
            continue;
          let local237 = local236.machining?.find(
            (arg109) =>
              arg109.ownerEntityId === local227.target.id && arg109.localOrigin,
          )?.localOrigin?.[2];
          Number.isFinite(local237) &&
            Math.abs(local237 - local227.frame.station) < value8 &&
            !local236.hardware?.some(
              (arg110) =>
                arg110.role === "screw" &&
                arg67.entities.some((arg111) => arg111.id === arg110.entityId),
            ) &&
            local231.push(local236.id);
        }
        if (local231.length) {
          local119.push({
            dstId: local227.target.id,
            reason:
              "同站既有实际安装件缺少可核验螺钉实体（" +
              local231.join("、") +
              "），保留原件并阻断新加工",
          });
          continue;
        }
        if (
          local227.existingRecord?.kind === "opposed-stud" &&
          local228.existingRecord?.kind === "opposed-stud" &&
          local227.existingRecord.assemblyNodeId ===
            local228.existingRecord.assemblyNodeId
        ) {
          fn26(
            local208.filter(
              (arg112) => arg112 !== local227 && arg112 !== local228,
            ),
            true,
          );
          continue;
        }
        let local232 = [local227, local228].find((arg113) =>
            arg113.existingRecord?.machining?.some(
              (arg114) => arg114.kind === "counterbore",
            ),
          ),
          local233 = local232
            ? [local232]
            : [local227, local228].sort(
                (arg115, arg116) =>
                  +(
                    fn15(arg116.frame.localAxis) ===
                    local124.get(arg116.target.id)
                  ) -
                    +(
                      fn15(arg115.frame.localAxis) ===
                      local124.get(arg115.target.id)
                    ) ||
                  Number(arg115.slot.faceIndex) - Number(arg116.slot.faceIndex),
              ),
          local234 = [],
          local235 = false;
        for (let local238 of local233) {
          let local239 = local238 === local227 ? local228 : local227,
            local240 = geometryCore_q(
              local238.targetDef,
              local238.frame.farSlot,
            );
          if (
            local230
              .clone()
              .addScaledVector(local229, -local230.dot(local229))
              .length() >= value8 ||
            local240 === null ||
            local240 <= 0 ||
            local240 > local238.frame.throughDepthMm
          ) {
            local234.push(
              fn15(local238.frame.localAxis) + " 面背槽深度或轴线无效",
            );
            continue;
          }
          let local241 = crypto.randomUUID(),
            fn27 = (arg117, arg118) => {
              let {
                  source: local248,
                  target: local249,
                  end: local250,
                  hole: local251,
                  slot: local252,
                  frame: local253,
                  spec: local254,
                } = arg117,
                local255 = {
                  id: crypto.randomUUID(),
                  ownerEntityId: local248.id,
                  kind: "tapAnnotation",
                  end: local250 ? "B" : "A",
                  holeKey: local251.key,
                  localXY: local251.localPoint.slice(0, 2),
                  thread: local254.thread === "M6" ? "M6x1.0" : "M8x1.25",
                  effectiveDepthMm: 60,
                  provenance: "user-specification",
                  geometryEffect: "none",
                  sourceHash: geometryCore_A,
                },
                local256 = {
                  id: crypto.randomUUID(),
                  ownerEntityId: local249.id,
                  kind: "counterbore",
                  recipeId: "user-" + local254.key,
                  localOrigin: local253.localOrigin,
                  localAxis: local253.localAxis,
                  parameters: {
                    diameter: local254.clearanceDiameterMm,
                    depth: local253.throughDepthMm,
                    secondDiameter: local254.counterboreDiameterMm,
                    secondDepth: local240,
                  },
                  provenance: "user-specification",
                  geometryEffect: "cut",
                  sourceHash: geometryCore_A,
                };
              return {
                id: crypto.randomUUID(),
                purpose: "machining-plan",
                kind: "opposed-stud",
                assemblyNodeId: local241,
                srcEntityId: local248.id,
                dstEntityId: local249.id,
                srcAnchor: {
                  end: local250,
                  holeKey: local251.key,
                  localPoint: local251.localPoint,
                  localAxis: local251.localAxis,
                },
                dstAnchor: {
                  slotKey: local252.key,
                  faceKey: String(local252.faceIndex),
                  localPoint: local252.localPoint,
                  localNormal: local252.localAxis,
                },
                connectorEntityIds: [],
                hardware: [],
                specifiedHardware: arg118
                  ? [
                      {
                        role: "screw",
                        standard: "无头全牙紧定螺丝",
                        thread: local254.thread,
                        lengthMm: geometryCore_ab(local254.key),
                        quantity: 1,
                        provenance: "user-specification",
                      },
                    ]
                  : [],
                specification: {
                  series: local254.key,
                  provenance: "user-specification",
                  farSlotKey: local253.farSlot.key,
                  throughDepthMm: local253.throughDepthMm,
                  ...(arg118
                    ? {
                        counterboreDepthMm: local240,
                      }
                    : {}),
                },
                machining: arg118 ? [local255, local256] : [local255],
              };
            },
            local242 = fn27(local238, true),
            local243 = fn27(local239, false),
            local244 = {
              id: local241,
              kind: "opposed-stud",
              profileIds: [
                local238.source.id,
                local239.source.id,
                local238.target.id,
              ],
              memberConnectionIds: [local242.id, local243.id],
              primaryConnectionId: local242.id,
              status: "needs-review",
              steps: [
                {
                  order: 1,
                  action: "install-opposed-stud",
                  description:
                    "单侧沉孔插入用户指定全牙螺杆；拧入及最终装配顺序待实物确认",
                  entityIds: [
                    local238.source.id,
                    local239.source.id,
                    local238.target.id,
                  ],
                  requires: [],
                  status: "pending",
                },
              ],
            },
            local245 = {
              ...arg67,
              connections: [
                ...(arg67.connections || []).filter(
                  (arg119) =>
                    ![
                      local238.existingRecord?.id,
                      local239.existingRecord?.id,
                    ].includes(arg119.id),
                ),
                local242,
                local243,
              ],
              assemblyNodes: [
                ...(arg67.assemblyNodes || []).filter(
                  (arg120) =>
                    ![
                      local238.existingRecord?.assemblyNodeId,
                      local239.existingRecord?.assemblyNodeId,
                    ].includes(arg120.id),
                ),
                local244,
              ],
            },
            local246 = hardwareGeometry_j(local245, local244, local115);
          if (local246.state === "invalid") {
            local234.push(
              fn15(local238.frame.localAxis) +
                " 面既有实体干涉：" +
                local246.reason,
            );
            continue;
          }
          local246.state === "needs-review" &&
            (local244.steps[0].description +=
              "（提示：" + local246.reason + "）");
          let local247 = geometryCore_db(local245, local242, local115);
          if (local247.state === "valid") {
            (local125.push(local242, local243), local126.push(local244));
            for (let local257 of [local238, local239])
              local257.existingRecord &&
                local127.add(local257.existingRecord.id);
            (fn26(
              local208.filter(
                (arg121) => arg121 !== local238 && arg121 !== local239,
              ),
              true,
            ),
              (local235 = true));
            break;
          }
          local234.push(
            fn15(local238.frame.localAxis) +
              " 面节点未通过校验：" +
              local247.reason,
          );
        }
        local235 ||
          local119.push({
            dstId: local227.target.id,
            reason:
              "对向共轴两侧均不可作为单侧沉孔入口：" + local234.join("；"),
          });
        continue;
      }
      if (
        local209.length === 1 &&
        local209[0].some((arg122) => arg122.contextOnly)
      ) {
        local119.push({
          dstId: local208[0].target.id,
          reason: "对向共轴需同时选择两梁和立柱完整三件，不生成第二侧沉孔",
        });
        continue;
      }
      fn26(local208);
    }
    let local129 = [],
      local130 = new Set();
    for (let local258 of local122) {
      let local259 = arg67.entities.find((arg123) => arg123.id === local258),
        local260 = local125.filter(
          (arg124) =>
            arg124.dstEntityId === local258 &&
            arg124.machining.some((arg125) => arg125.kind === "counterbore"),
        ),
        local261 = (arg67.connections || []).filter(
          (arg126) =>
            arg126.dstEntityId === local258 &&
            !local127.has(arg126.id) &&
            arg126.machining?.some((arg127) => arg127.kind === "counterbore"),
        ),
        local262 = (local259.manualMachining || [])
          .filter((arg128) => arg128.kind === "counterbore")
          .map((arg129) => arg129.face),
        local263 = [
          ...new Set(
            [...local260, ...local261]
              .map((arg130) =>
                fn15(
                  arg130.machining.find(
                    (arg131) => arg131.kind === "counterbore",
                  ).localAxis,
                ),
              )
              .concat(local262),
          ),
        ];
      if (local263.length < 2) continue;
      let local264 =
        (local259.partNumber || local259.name || local259.id) +
        " 的沉头孔需从 " +
        local263.join("、") +
        " 面分别钻入：当前真实连接轴线及已有加工限定了这些入口，不能擅自移动孔位。";
      (local129.push({
        dstId: local258,
        faces: local263,
        reason: local264,
      }),
        arg69 ||
          (local130.add(local258),
          local119.push({
            dstId: local258,
            reason: local264 + "请明确接受多面加工或改接法后再生成。",
          })));
    }
    let local131 = local125.filter(
        (arg132) => !local130.has(arg132.dstEntityId),
      ),
      local132 = local126.filter((arg133) =>
        local131.some((arg134) => arg134.assemblyNodeId === arg133.id),
      ),
      local133 = [...local127].filter(
        (arg135) =>
          !local130.has(
            arg67.connections.find((arg136) => arg136.id === arg135)
              ?.dstEntityId,
          ),
      );
    if (local132.length) {
      let local265 = {
          ...arg67,
          connections: [
            ...(arg67.connections || []).filter(
              (arg137) => !local133.includes(arg137.id),
            ),
            ...local131,
          ],
          assemblyNodes: [
            ...(arg67.assemblyNodes || []).filter(
              (arg138) =>
                !arg138.memberConnectionIds.some((arg139) =>
                  local133.includes(arg139),
                ),
            ),
            ...local132,
          ],
        },
        local266 = await machiningAccessories_planMachiningAccessories(
          local265,
          local115,
          this.app.catalog || {
            items: [],
          },
        ),
        local267 = new Set(),
        local268 = new Set();
      for (let local269 of local132) {
        let local270 = hardwareGeometry_j(
          local265,
          local269,
          local115,
          local266,
        );
        if (local270.state === "invalid") {
          local268.add(local269.id);
          for (let local273 of local269.memberConnectionIds || [])
            local267.add(local273);
          let local271 = local131.find(
              (arg140) => arg140.id === local269.primaryConnectionId,
            ),
            local272 = arg67.entities.find(
              (arg141) => arg141.id === local271?.dstEntityId,
            );
          local119.push({
            dstId: local272?.id,
            reason:
              (local272?.partNumber || local272?.name || "对向节点") +
              "：" +
              local270.reason +
              "，已跳过该处对向螺杆（建议改用角码或内置槽角）",
          });
        }
      }
      local268.size &&
        ((local131 = local131.filter((arg142) => !local267.has(arg142.id))),
        (local132 = local132.filter((arg143) => !local268.has(arg143.id))));
    }
    return {
      purpose: "machining-plan",
      records: local131,
      nodes: local132,
      replaceIds: local133,
      summary: this.machiningSummary(arg67, local131),
      skipped: local119,
      faceWarnings: local129,
      allowMultiFace: arg69,
      existing: local120.filter(
        (arg144) => !local133.includes(arg144.recordId),
      ),
      _state: arg67,
    };
  }
  ["machiningSummary"](arg145, arg146) {
    let local274 = new Map();
    for (let local275 of arg146) {
      for (let local276 of local275.machining) {
        let local277 = arg145.entities.find(
            (arg147) => arg147.id === local276.ownerEntityId,
          ),
          local278 = local277.id;
        local274.has(local278) ||
          local274.set(local278, {
            ownerEntityId: local278,
            partNumber: local277.partNumber || local277.name || local278,
            holeCount: 0,
            tapCount: 0,
            operations: [],
            specifiedHardware: [],
          });
        let local279 = local274.get(local278);
        (local279.operations.push(local276),
          local276.kind === "tapAnnotation"
            ? local279.tapCount++
            : local279.holeCount++);
      }
      for (let local280 of local275.specifiedHardware)
        local274.get(local275.dstEntityId).specifiedHardware.push(local280);
    }
    return [...local274.values()].sort((arg148, arg149) =>
      arg148.partNumber.localeCompare(arg149.partNumber),
    );
  }
  async ["applyMachining"](arg150, { canCommit: arg151 = () => true } = {}) {
    if (
      arg150?.purpose !== "machining-plan" ||
      arg150._state !== this.app.doc.state
    )
      throw Error("模型已变化，请重新生成连接加工预览");
    if (
      !arg150.allowMultiFace &&
      arg150.faceWarnings?.some((arg152) =>
        arg150.records?.some((arg153) => arg153.dstEntityId === arg152.dstId),
      )
    )
      throw Error("多面沉孔尚未明确接受，请重新规划");
    let local281 = this.app.doc.state,
      local282 = arg150.existing || [],
      local283 = new Set(arg150.replaceIds || []),
      local284 = [],
      local285 = [...(arg150.records || [])],
      local286 = [...(arg150.nodes || [])],
      fn28 = () => ({
        ...local281,
        connections: [
          ...local281.connections.filter((arg154) => !local283.has(arg154.id)),
          ...local285,
        ],
        assemblyNodes: [
          ...(local281.assemblyNodes || []).filter(
            (arg155) =>
              !arg155.memberConnectionIds.some((arg156) =>
                local283.has(arg156),
              ),
          ),
          ...local286,
        ],
      }),
      local287 = fn28();
    for (let local292 of local285) {
      let local293 = geometryCore_db(
        local287,
        local292,
        this.app.connectionRecipes,
      );
      if (local293.state !== "valid")
        throw Error("加工预检失败：" + local293.reason);
    }
    let local288 = local287.assemblyNodes.filter(
      (arg157) =>
        arg157.kind === "opposed-stud" &&
        local285.some((arg158) => {
          let local294 = local287.connections.find(
              (arg159) => arg159.id === arg157.primaryConnectionId,
            ),
            local295 = local294?.machining?.find(
              (arg160) => arg160.kind === "counterbore",
            )?.localOrigin?.[2],
            local296 = arg158.machining?.find(
              (arg161) => arg161.geometryEffect === "cut",
            )?.localOrigin?.[2];
          return (
            local294?.dstEntityId === arg158.dstEntityId &&
            Number.isFinite(local295) &&
            Number.isFinite(local296) &&
            Math.abs(local295 - local296) < value8
          );
        }),
    );
    if (local288.length) {
      let local297 = new Set(),
        local298 = new Set();
      for (let local300 of local288) {
        let local301 = hardwareGeometry_j(
          local287,
          local300,
          this.app.connectionRecipes,
        );
        if (local301.state === "invalid") {
          local297.add(local300.id);
          for (let local304 of local300.memberConnectionIds || [])
            local298.add(local304);
          let local302 = local285.find(
              (arg162) => arg162.id === local300.primaryConnectionId,
            ),
            local303 = local281.entities.find(
              (arg163) => arg163.id === local302?.dstEntityId,
            );
          local284.push({
            dstId: local303?.id,
            reason:
              (local303?.partNumber || local303?.name || "对向节点") +
              "：全牙螺杆干涉已跳过（" +
              local301.reason +
              "）",
          });
        }
      }
      local297.size &&
        ((local285 = local285.filter((arg164) => !local298.has(arg164.id))),
        (local286 = local286.filter((arg165) => !local297.has(arg165.id))),
        (local287 = fn28()));
      let local299 = local288.filter((arg166) => !local297.has(arg166.id));
      if (local299.length) {
        if (!this.app.machining) throw Error("对向螺杆加工实体服务不可用");
        await this.app.machining.prepareState(local287);
        let local305 = new Set(
          local299.flatMap((arg167) => arg167.memberConnectionIds || []),
        );
        for (let local309 of local285.filter((arg168) =>
          local305.has(arg168.id),
        )) {
          let local310 = this.app.machining.previewIssueFor?.(
            local309,
            local287,
          );
          if (local310 || !this.app.machining.readyFor(local309, local287))
            throw Error("加工实体未生成：" + (local310 || local309.id));
        }
        let local306 = await machiningAccessories_planMachiningAccessories(
            local287,
            this.app.connectionRecipes,
            this.app.catalog || {
              items: [],
            },
          ),
          local307 = new Set(),
          local308 = new Set();
        for (let local311 of local299) {
          if (
            !local306.instances.some(
              (arg169) => arg169.id === "planned:" + local311.id + ":stud",
            )
          )
            throw Error(
              "全牙螺杆实体未生成：" +
                (local306.issues.find((arg170) =>
                  local311.memberConnectionIds.includes(arg170.recordId),
                )?.reason || local311.id),
            );
          let local312 = hardwareGeometry_j(
            local287,
            local311,
            this.app.connectionRecipes,
            local306,
          );
          if (local312.state === "invalid") {
            local307.add(local311.id);
            for (let local315 of local311.memberConnectionIds || [])
              local308.add(local315);
            let local313 = local285.find(
                (arg171) => arg171.id === local311.primaryConnectionId,
              ),
              local314 = local281.entities.find(
                (arg172) => arg172.id === local313?.dstEntityId,
              );
            local284.push({
              dstId: local314?.id,
              reason:
                (local314?.partNumber || local314?.name || "对向节点") +
                "：全牙螺杆与邻梁螺钉干涉已跳过（" +
                local312.reason +
                "）",
            });
          }
        }
        local307.size &&
          ((local285 = local285.filter((arg173) => !local308.has(arg173.id))),
          (local286 = local286.filter((arg174) => !local307.has(arg174.id))));
      }
    }
    if (!arg151()) throw Error("连接加工会话已关闭，未提交");
    if (this.app.doc.state !== local281)
      throw Error("模型已变化，请重新生成连接加工预览");
    let local289 = 0;
    local285.length &&
      this.app.doc.transact("一键生成连接加工图", (arg175) => {
        ((arg175.connections = arg175.connections.filter(
          (arg176) => !local283.has(arg176.id),
        )),
          (arg175.assemblyNodes = arg175.assemblyNodes.filter(
            (arg177) =>
              !arg177.memberConnectionIds.some((arg178) =>
                local283.has(arg178),
              ),
          )),
          arg175.connections.push(...local285),
          arg175.assemblyNodes.push(...local286),
          (local289 = geometryCore_Hb(arg175)));
      });
    let local290 = [
        ...local285.map((arg179) => arg179.id),
        ...local282.map((arg180) => arg180.recordId).filter(Boolean),
      ],
      local291 = {
        recordIds: local290,
        created: local285.length,
        existing: local282.length,
        notchedSlotBoards: local289,
        summary: this.machiningSummary(
          this.app.doc.state,
          local290
            .map((arg181) =>
              this.app.doc.state.connections.find(
                (arg182) => arg182.id === arg181,
              ),
            )
            .filter(Boolean),
        ),
        skipped: [...(arg150.skipped || []), ...local284],
        modelPreviewIssues: [],
      };
    if (local285.length && this.app.machining)
      try {
        await this.app.machining.prepareState(this.app.doc.state);
        for (let local316 of local285) {
          let local317 = this.app.machining.previewIssueFor?.(
            local316,
            this.app.doc.state,
          );
          local317 &&
            local291.modelPreviewIssues.push({
              recordId: local316.id,
              reason: local317,
            });
        }
        this.app.viewport?.sync();
      } catch (local318) {
        local291.modelPreviewIssues.push({
          reason: String(local318.message || local318),
        });
      }
    return local291;
  }
  ["hardwareOptions"](arg183, arg184) {
    if (arg183 === "internal-anchor")
      return {
        series: [],
        screws: [],
        inserts: [],
        methods: [],
      };
    if (arg183 === "mixed") {
      let local322 = new Set(
        this.app.doc.state.entities
          .filter((arg185) => arg184.includes(arg185.id))
          .map(
            (arg186) =>
              this.app.connectionRecipes.profiles[
                this.app.doc.state.definitions[arg186.componentId]?.abstractId
              ]?.profileGroup,
          ),
      );
      return {
        series: Object.entries(geometryCore_B)
          .filter(([arg187]) => local322.has(arg187))
          .map(([, arg188]) => {
            let local323 = geometryCore_ma[arg188.key],
              local324 = Object.entries(
                this.app.connectionRecipes.fasteners || {},
              )
                .filter(([, arg189]) => arg189.size_code === arg188.thread)
                .map(([arg190, arg191]) => {
                  let local326 = this.app.catalog.items.find(
                      (arg192) =>
                        arg192.sku === arg190 &&
                        arg192.mesh &&
                        [
                          "FSNR_SCREW",
                          "FSNR_HEX_SCREW",
                          "FASTENER_SCREW",
                        ].includes(arg192.category),
                    ),
                    local327 = local326?.bounds
                      ? Math.max(...local326.bounds.size.slice(0, 2))
                      : 1 / 0;
                  return local326 &&
                    local327 <= arg188.counterboreDiameterMm + value8
                    ? {
                        sku: arg190,
                        label:
                          arg191.standard +
                          " " +
                          arg191.size_code +
                          "×" +
                          arg191.length +
                          " · " +
                          arg190,
                        length: arg191.length,
                        headDiameter: local327,
                      }
                    : null;
                })
                .filter(Boolean)
                .sort(
                  (arg193, arg194) =>
                    arg193.length - arg194.length ||
                    arg193.sku.localeCompare(arg194.sku),
                ),
              local325 =
                arg188.key === "4040" &&
                local324.some((arg195) => arg195.sku === "0.63.D06912.08040")
                  ? "0.63.D06912.08040"
                  : null;
            return {
              key: arg188.key,
              label: arg188.key + " 系",
              accessDiameterMm: local323.accessDiameterMm,
              accessDiameterSource: local323.accessDiameterSource,
              springSku: local323.springSku,
              springDimensions: local323.springDimensions,
              screwSku: local323.screwSku,
              screwLabel: local323.screwLabel,
              screws: local324,
              defaultSku: local325,
              recommendedSku: local325,
            };
          }),
        methods: [],
      };
    }
    let local319 = this.app.connectionRecipes,
      local320 = new Set(arg184),
      local321 = new Set(
        this.app.doc.state.entities
          .filter((arg196) => local320.has(arg196.id))
          .map(
            (arg197) =>
              local319.profiles[
                this.app.doc.state.definitions[arg197.componentId]?.abstractId
              ]?.profileGroup,
          ),
      );
    return {
      series: Object.entries(geometryCore_B)
        .filter(([arg198]) => local321.has(arg198))
        .map(([arg199, arg200]) => {
          let local328 = Object.entries(local319.fasteners || {})
            .filter(([, arg201]) => arg201.size_code === arg200.thread)
            .map(([arg202, arg203]) => {
              let local330 = this.app.catalog.items.find(
                  (arg204) =>
                    arg204.sku === arg202 &&
                    arg204.mesh &&
                    ["FSNR_SCREW", "FSNR_HEX_SCREW", "FASTENER_SCREW"].includes(
                      arg204.category,
                    ),
                ),
                local331 = local330?.bounds
                  ? Math.max(local330.bounds.size[0], local330.bounds.size[1])
                  : 1 / 0;
              return local330 &&
                local331 <= arg200.counterboreDiameterMm + value8
                ? {
                    sku: arg202,
                    label:
                      arg203.standard +
                      " " +
                      arg203.size_code +
                      "×" +
                      arg203.length +
                      " · " +
                      arg202,
                    diameter: arg203.diameter,
                    length: arg203.length,
                    standard: arg203.standard,
                    headDiameter: local331,
                  }
                : null;
            })
            .filter(Boolean)
            .sort(
              (arg205, arg206) =>
                arg205.length - arg206.length ||
                arg205.sku.localeCompare(arg206.sku),
            );
          for (let local332 of local328) {
            let local333 = this.planInstall(
              this.app.doc.state,
              arg184,
              "counterbore-tap",
              {
                method: "direct",
                series: {
                  [arg200.key]: {
                    screwSku: local332.sku,
                    tapDepthMm: 60,
                  },
                },
              },
            );
            local332.installableCount = local333.installable.filter(
              (arg207) => arg207.series === arg200.key,
            ).length;
          }
          let local329 = local328
            .filter((arg208) => arg208.installableCount > 0)
            .sort(
              (arg209, arg210) =>
                arg210.installableCount - arg209.installableCount ||
                arg209.length - arg210.length ||
                arg209.sku.localeCompare(arg210.sku),
            )[0];
          return {
            ...arg200,
            label: arg200.key + " 系 · 用户指定 " + arg200.thread,
            provenance: "user-specification",
            screws: local328,
            recommendedSku: local329?.sku || null,
          };
        }),
      inserts: [],
      methods: [
        {
          value: "direct",
          label: "直接端面攻丝",
        },
      ],
    };
  }
  ["planInstall"](arg211, arg212, arg213, arg214 = {}) {
    if (arg213 === "slot-angle" || arg213 === "flat-plate")
      return geometryCore_y(
        this.app,
        arg211,
        arg212,
        arg213,
        arg214.shape || "L",
      );
    if (arg213 === "slider-connector")
      return hardwareGeometry_m(this.app, arg211, arg212);
    if (arg213 === "corner-bracket")
      return hardwareGeometry_o(this.app, arg211, arg212, arg214);
    if (arg213 === "angle-bracket")
      return fn7(this.app, arg211, arg212, arg214);
    if (arg213 === "mixed") return this.planMixed(arg211, arg212, arg214);
    let local334 = this.app.connectionRecipes,
      local335 = new Set(arg212),
      local336 = arg211.entities.filter(
        (arg215) =>
          local335.has(arg215.id) &&
          !arg215.hidden &&
          !arg215.locked &&
          arg211.definitions[arg215.componentId]?.kind === "profile",
      ),
      local337 = new Set((arg211.connections || []).map(fn13)),
      local338 = new Set((arg211.connections || []).flatMap(fn14)),
      local339 = [],
      local340 = [],
      local341 = [],
      local342 = new Set();
    if (!["internal-anchor", "counterbore-tap"].includes(arg213))
      throw Error("未知连接工艺");
    if (!local334) throw Error("真实连接件目录尚未加载");
    for (let local343 of arg211.entities.filter(
      (arg216) =>
        local335.has(arg216.id) &&
        arg216.locked &&
        arg211.definitions[arg216.componentId]?.kind === "profile",
    ))
      local340.push({
        srcId: local343.id,
        reason: "型材已锁定，未参加批量安装",
      });
    if (local336.length < 2)
      return {
        kind: arg213,
        options: arg214,
        installable: local339,
        skipped: [
          ...local340,
          {
            reason: "请框选至少两根未锁定的可见型材",
          },
        ],
        existing: local341,
        _state: arg211,
      };
    for (let local344 of local336)
      for (let local345 of local336) {
        if (local344.id === local345.id) continue;
        let local346 = arg211.definitions[local344.componentId],
          local347 = arg211.definitions[local345.componentId],
          local348 = local334.profiles[local346.abstractId],
          local349 = local334.profiles[local347.abstractId];
        for (let local350 of [0, 1]) {
          let local351 = geometryCore_u(
            local344,
            local346,
            local345,
            local347,
            local350,
            5,
          );
          if (local351?.state !== "valid") {
            local351 &&
              local340.push({
                srcId: local344.id,
                dstId: local345.id,
                reason: local351.reason,
              });
            continue;
          }
          if (!local348 || !local349) {
            local340.push({
              srcId: local344.id,
              dstId: local345.id,
              reason: "该实际接头的型材缺少真实目录孔槽",
            });
            continue;
          }
          if (
            !local348.holes.some(
              (arg217) => arg217.connectable && arg217.profileAttachable,
            ) ||
            !local349.slots.some(
              (arg218) => arg218.connectable && arg218.profileAttachable,
            )
          ) {
            local340.push({
              srcId: local344.id,
              dstId: local345.id,
              reason: "原目录将此孔或槽标为不可连接",
            });
            continue;
          }
          let local352 = false;
          for (let local353 of local348.holes.filter(
            (arg219) => arg219.connectable && arg219.profileAttachable,
          ))
            for (let local354 of local349.slots.filter(
              (arg220) => arg220.connectable && arg220.profileAttachable,
            )) {
              let local355 = fn16(
                local344,
                local345,
                local350,
                local353,
                local354,
              );
              if (!local355) continue;
              local352 = true;
              let local356 =
                  arg213 === "internal-anchor"
                    ? {
                        candidates: this.anchorCandidates(
                          local348,
                          local349,
                          local344,
                          local345,
                          local350,
                          local353,
                          local354,
                          local334,
                        ),
                      }
                    : this.tapCandidates(
                        local348,
                        local349,
                        local346,
                        local347,
                        local344,
                        local345,
                        local350,
                        local353,
                        local354,
                        local334,
                        arg214,
                        local355,
                      ),
                local357 = local356.candidates;
              if (!local357.length) {
                local340.push({
                  srcId: local344.id,
                  dstId: local345.id,
                  reason:
                    local356.reason || "端孔与目标槽无匹配内置锚栓 / 加工配方",
                });
                continue;
              }
              let local358 = local357[0],
                local359 = [
                  local344.id,
                  local350,
                  local353.key,
                  local345.id,
                  local354.key,
                ].join("|");
              if (local337.has(local359)) {
                local341.push({
                  key: local359,
                  srcId: local344.id,
                  dstId: local345.id,
                  reason: "该孔槽已安装",
                });
                continue;
              }
              let local360 = [local344.id, local350, local353.key].join("|");
              if (local338.has(local360)) {
                local340.push({
                  srcId: local344.id,
                  dstId: local345.id,
                  reason: "该源端孔已有安装件，请先移除旧连接",
                });
                continue;
              }
              local342.has(local359) ||
                (local342.add(local359),
                local338.add(local360),
                local339.push({
                  ...local358,
                  key: local359,
                  kind: arg213,
                  srcId: local344.id,
                  dstId: local345.id,
                  end: local350,
                  holeKey: local353.key,
                  slotKey: local354.key,
                  description:
                    (local344.partNumber || local344.name || local344.id) +
                    " → " +
                    (local345.partNumber || local345.name || local345.id) +
                    " · " +
                    local358.sku,
                }));
            }
          local352 ||
            local340.push({
              srcId: local344.id,
              dstId: local345.id,
              reason: "实际接触面成立，但目录端孔与可连接槽线未对准",
            });
        }
      }
    return (
      arg213 === "counterbore-tap" &&
        this.filterInterference(arg211, local339, local340),
      {
        kind: arg213,
        options: arg214,
        installable: local339,
        skipped: local340,
        existing: local341,
        _state: arg211,
      }
    );
  }
  ["filterInterference"](arg221, arg222, arg223) {
    let local361 = this.app.connectionRecipes,
      local362 = [],
      local363 = [],
      local364 = {
        ...arg221.definitions,
      },
      local365 = new Map(arg221.entities.map((arg224) => [arg224.id, arg224]));
    for (let local368 of [...arg222].sort((arg225, arg226) =>
      arg225.key.localeCompare(arg226.key),
    )) {
      let local369 = local365.get(local368.srcId),
        local370 = arg221.definitions[local369.componentId],
        local371 = local361.profiles[local370.abstractId]?.holes.find(
          (arg227) => arg227.key === local368.holeKey,
        ),
        local372 = this.app.catalog.items.find(
          (arg228) => arg228.id === local368.catalogId,
        );
      if (!local371 || !local372?.bounds) continue;
      let local373 = {
          id: "planned:" + local368.key,
          kind: "counterbore-tap",
          srcEntityId: local369.id,
          dstEntityId: local368.dstId,
          srcAnchor: {
            end: local368.end,
            localPoint: local371.localPoint,
          },
          placement: {
            localMatrix: local368.localMatrix,
          },
          connectorEntityIds: [],
          hardware: [],
          specification: {},
        },
        local374 = geometryCore_kb(local369, local373),
        local375 = new THREE.Vector3(),
        local376 = new THREE.Quaternion(),
        local377 = new THREE.Vector3();
      local374.decompose(local375, local376, local377);
      let local378 = {
        id: "planned-part:" + local368.key,
        type: "component",
        componentId: local372.id,
        position: local375.toArray(),
        quaternion: local376.toArray(),
      };
      ((local373.connectorEntityIds = [local378.id]),
        (local373.hardware = [
          {
            role: "screw",
            entityId: local378.id,
            sku: local372.sku,
          },
        ]),
        local362.push(local378),
        local363.push(local373),
        (local364[local372.id] = local372));
    }
    let local366 = {
        ...arg221,
        entities: [...arg221.entities, ...local362],
        definitions: local364,
      },
      local367 = [...(arg221.connections || []), ...local363];
    for (let local379 = 0; local379 < local363.length; local379++) {
      let local380 = hardwareGeometry_k(local366, local367, local361);
      if (local380.state !== "invalid") break;
      let local381 = local380.connectionIds.filter((arg229) =>
        arg229.startsWith("planned:"),
      );
      if (!local381.length) break;
      for (let local382 of local381) {
        let local383 = local382.slice(8),
          local384 = arg222.findIndex((arg230) => arg230.key === local383);
        if (local384 >= 0) {
          let [local386] = arg222.splice(local384, 1);
          arg223.push({
            srcId: local386.srcId,
            dstId: local386.dstId,
            reason: local380.reason + "；请改用混合连接规划或调整接头",
          });
        }
        let local385 = local367.findIndex((arg231) => arg231.id === local382);
        if (local385 >= 0) {
          let [local387] = local367.splice(local385, 1),
            local388 = local366.entities.findIndex(
              (arg232) => arg232.id === local387.connectorEntityIds[0],
            );
          local388 >= 0 && local366.entities.splice(local388, 1);
        }
      }
    }
  }
  async ["planMixed"](arg233, arg234, arg235 = {}) {
    let local389 = this.app.connectionRecipes,
      local390 = new Set(arg234),
      local391 = arg233.entities
        .filter(
          (arg236) =>
            local390.has(arg236.id) &&
            !arg236.hidden &&
            !arg236.locked &&
            arg233.definitions[arg236.componentId]?.kind === "profile",
        )
        .sort((arg237, arg238) => arg237.id.localeCompare(arg238.id)),
      local392 = new Set((arg233.connections || []).flatMap(fn14)),
      local393 = [],
      local394 = [],
      local395 = [];
    if (local391.length < 3)
      return {
        kind: "mixed",
        options: arg235,
        nodes: [],
        installable: [],
        skipped: [
          {
            reason: "混合连接需要同一局部节点的三根可见、未锁定型材",
          },
        ],
        existing: local395,
        _state: arg233,
      };
    for (let local400 of local391)
      for (let local401 of local391) {
        if (local400.id === local401.id) continue;
        let local402 = arg233.definitions[local400.componentId],
          local403 = arg233.definitions[local401.componentId],
          local404 = local389.profiles[local402.abstractId],
          local405 = local389.profiles[local403.abstractId];
        for (let local406 of [0, 1])
          if (
            geometryCore_u(local400, local402, local401, local403, local406, 5)
              ?.state === "valid"
          ) {
            if (!local404 || !local405) {
              local394.push({
                srcId: local400.id,
                dstId: local401.id,
                reason: "接触成立，但缺少源或目标型材的实际目录孔槽",
              });
              continue;
            }
            if (
              !local404.holes.some(
                (arg239) => arg239.connectable && arg239.profileAttachable,
              ) ||
              !local405.slots.some(
                (arg240) => arg240.connectable && arg240.profileAttachable,
              )
            ) {
              local394.push({
                srcId: local400.id,
                dstId: local401.id,
                reason: "实际接头孔槽在原目录中标为不可连接",
              });
              continue;
            }
            for (let local407 of local404.holes.filter(
              (arg241) => arg241.connectable && arg241.profileAttachable,
            ))
              for (let local408 of local405.slots.filter(
                (arg242) => arg242.connectable && arg242.profileAttachable,
              )) {
                let local409 = fn16(
                  local400,
                  local401,
                  local406,
                  local407,
                  local408,
                );
                if (!local409) continue;
                let local410 = [
                    local400.id,
                    local406,
                    local407.key,
                    local401.id,
                    local408.key,
                  ].join("|"),
                  local411 = [local400.id, local406, local407.key].join("|");
                if (local392.has(local411)) {
                  local395.push({
                    key: local410,
                    srcId: local400.id,
                    dstId: local401.id,
                    reason: "该源端孔已有实际安装件，混合规划不会自动替换",
                  });
                  continue;
                }
                let local412 = geometryCore_B[local404.profileGroup],
                  local413 = geometryCore_ma[local412?.key],
                  local414 = [];
                if (
                  local412 &&
                  local405.profileGroup === local404.profileGroup
                ) {
                  let local416 = Object.entries(local389.fasteners || {})
                      .filter(
                        ([, arg243]) => arg243.size_code === local412.thread,
                      )
                      .sort(
                        (arg244, arg245) =>
                          arg244[1].length - arg245[1].length ||
                          arg244[0].localeCompare(arg245[0]),
                      ),
                    local417 =
                      arg235.series?.[local412.key]?.screwSku ??
                      (local412.key === "4040" ? "0.63.D06912.08040" : null),
                    local418 = local417
                      ? local416.filter(([arg246]) => arg246 === local417)
                      : [];
                  for (let [local419] of local418) {
                    let local420 = this.tapCandidates(
                      local404,
                      local405,
                      local402,
                      local403,
                      local400,
                      local401,
                      local406,
                      local407,
                      local408,
                      local389,
                      {
                        method: "direct",
                        series: {
                          [local412.key]: {
                            screwSku: local419,
                            tapDepthMm: 60,
                          },
                        },
                      },
                      local409,
                    );
                    if (local420.candidates.length) {
                      local414.push(local420.candidates[0]);
                      break;
                    }
                  }
                }
                if (local414[0]) {
                  let local421 = local414[0],
                    local422 = local405.slots.find(
                      (arg247) => arg247.key === local421.farSlotKey,
                    ),
                    local423 = local389.fasteners[local421.sku],
                    local424 = geometryCore_B[local404.profileGroup];
                  local414[0] = {
                    ...local421,
                    hardware: [
                      {
                        role: "screw",
                        sku: local421.sku,
                        label:
                          local423.standard +
                          " " +
                          local423.size_code +
                          "×" +
                          local423.length +
                          " · " +
                          local421.sku,
                      },
                    ],
                    operations: [
                      {
                        kind: "tapAnnotation",
                        ownerEntityId: local400.id,
                        end: local406 ? "B" : "A",
                        holeKey: local407.key,
                        localXY: local407.localPoint.slice(0, 2),
                        thread: local424.thread === "M6" ? "M6x1.0" : "M8x1.25",
                        effectiveDepthMm: 60,
                      },
                      {
                        kind: "counterbore",
                        ownerEntityId: local401.id,
                        localOrigin: [
                          local422.localPoint[0],
                          local422.localPoint[1],
                          local409.along,
                        ],
                        localAxis: local422.localAxis.map((arg248) => -arg248),
                        parameters: {
                          diameter: local424.clearanceDiameterMm,
                          depth: local421.throughDepthMm,
                          secondDiameter: local424.counterboreDiameterMm,
                          secondDepth: local421.counterboreDepthMm,
                        },
                      },
                    ],
                  };
                }
                let local415 = local413
                  ? await this.springCandidate(
                      arg233,
                      local400,
                      local401,
                      local402,
                      local403,
                      local404,
                      local405,
                      local406,
                      local407,
                      local408,
                      local409,
                      arg235,
                    )
                  : {
                      state: "blocked",
                      reason: "该实际型材组无用户指定 OB 弹性扣件",
                    };
                local393.push({
                  key: local410,
                  holeStation: local411,
                  source: local400,
                  target: local401,
                  sourceDef: local402,
                  targetDef: local403,
                  src: local404,
                  dst: local405,
                  end: local406,
                  hole: local407,
                  slot: local408,
                  mating: local409,
                  point: local409.point,
                  direct: local414[0] || null,
                  spring: local415,
                  series: local412?.key || null,
                });
              }
          }
      }
    local393.sort((arg249, arg250) => arg249.key.localeCompare(arg250.key));
    let local396 = new Set(),
      local397 = [];
    for (let local425 of local393) {
      if (local396.has(local425.key)) continue;
      let local426 = [local425],
        local427 = [];
      for (local396.add(local425.key); local426.length;) {
        let local428 = local426.shift();
        local427.push(local428);
        for (let local429 of local393) {
          if (
            local396.has(local429.key) ||
            local429.target.id !== local428.target.id
          )
            continue;
          let local430 = Math.max(
            ...local428.targetDef.bounds.size.slice(0, 2),
            ...local429.targetDef.bounds.size.slice(0, 2),
          );
          local428.point.distanceTo(local429.point) > local430 * 1.6 ||
            (local396.add(local429.key), local426.push(local429));
        }
      }
      local397.push(
        local427.sort((arg251, arg252) => arg251.key.localeCompare(arg252.key)),
      );
    }
    let local398 = [],
      local399 = [];
    for (let local431 of local397) {
      let local432 = [
          ...new Set(
            local431.flatMap((arg253) => [arg253.source.id, arg253.target.id]),
          ),
        ].sort(),
        local433 =
          "mixed:" +
          local432.join(":") +
          ":" +
          local431.map((arg254) => arg254.key).join(";"),
        local434 = [];
      if (local431.length > 12) {
        local398.push({
          id: local433,
          profileIds: local432,
          candidates: [],
          selectedCandidateId: null,
          state: "blocked",
          steps: [],
          checks: [],
          issues: [
            {
              severity: "blocked",
              reason: "局部节点超过12个接头，无法安全枚举；请缩小选择范围",
            },
          ],
        });
        continue;
      }
      if (local431.length < 2) {
        local398.push({
          id: local433,
          profileIds: local432,
          candidates: [],
          selectedCandidateId: null,
          state: "blocked",
          steps: [],
          checks: [],
          issues: [
            {
              severity: "blocked",
              reason: "此处只找到单个接头，混合连接需要两个相邻接头",
            },
          ],
        });
        continue;
      }
      for (let local437 of local431) {
        let local438 = local431.map((arg255) =>
            arg255 === local437
              ? {
                  ...arg255.spring,
                  kind: "spring-clip",
                  srcId: arg255.source.id,
                  dstId: arg255.target.id,
                  end: arg255.end,
                  holeKey: arg255.hole.key,
                  slotKey: arg255.slot.key,
                  key: arg255.key,
                  series: arg255.series,
                  description:
                    (arg255.source.partNumber ||
                      arg255.source.name ||
                      arg255.source.id) +
                    " → " +
                    (arg255.target.partNumber ||
                      arg255.target.name ||
                      arg255.target.id) +
                    " · " +
                    (arg255.spring.sku || "弹性扣件"),
                }
              : {
                  ...arg255.direct,
                  kind: "counterbore-tap",
                  srcId: arg255.source.id,
                  dstId: arg255.target.id,
                  end: arg255.end,
                  holeKey: arg255.hole.key,
                  slotKey: arg255.slot.key,
                  key: arg255.key,
                  series: arg255.series,
                  description:
                    (arg255.source.partNumber ||
                      arg255.source.name ||
                      arg255.source.id) +
                    " → " +
                    (arg255.target.partNumber ||
                      arg255.target.name ||
                      arg255.target.id) +
                    " · " +
                    (arg255.direct?.sku || "沉孔螺钉"),
                },
          ),
          local439 = [];
        (local431.some((arg256) => !arg256.direct && arg256 !== local437) &&
          local439.push({
            severity: "needs-review",
            reason: "相邻沉孔侧尚未选择可装的真实目录螺钉规格/长度",
          }),
          local437.spring.state !== "installable" &&
            local439.push({
              severity:
                local437.spring.state === "needs-review"
                  ? "needs-review"
                  : "blocked",
              reason: local437.spring.reason,
            }),
          new Set(local431.map((arg257) => arg257.holeStation)).size !==
            local431.length &&
            local439.push({
              severity: "blocked",
              reason: "同一源端孔在节点内被两个连接占用",
            }));
        let local440 = [
            {
              order: 1,
              action: "premount-spring",
              description: "源梁端预装 OB 弹片与半圆头螺钉",
              entityIds: [local437.source.id],
              requires: [],
              status: local439.some((arg258) => arg258.severity === "blocked")
                ? "blocked"
                : "passed",
            },
            {
              order: 2,
              action: "slide-slot",
              description: "预装梁由目标槽开放端沿槽长直线滑入",
              entityIds: [local437.source.id, local437.target.id],
              requires: [1],
              status: "pending",
            },
            {
              order: 3,
              action: "tighten-through-access",
              description: "经目标侧扳手孔拧紧并退出工具",
              entityIds: [local437.source.id, local437.target.id],
              requires: [2],
              status: "pending",
            },
            {
              order: 4,
              action: "install-neighbor",
              description: "装入相邻梁及沉孔螺钉",
              entityIds: local431
                .filter((arg259) => arg259 !== local437)
                .map((arg260) => arg260.source.id),
              requires: [3],
              status: "pending",
            },
          ],
          local441 = [
            {
              code: "contact",
              label: "全部端孔与目标槽实际贴合",
              status: "passed",
            },
            {
              code: "spring-fit",
              label: "OB 源端与目标槽容纳",
              status:
                local437.spring.state === "installable"
                  ? "passed"
                  : local437.spring.state === "needs-review"
                    ? "pending"
                    : "blocked",
              reason: local437.spring.reason,
            },
          ],
          local442 = {
            id: local433 + ":spring:" + local437.key,
            connections: local438,
            steps: local440,
            checks: local441,
            issues: local439,
            state: local439.some((arg261) => arg261.severity === "blocked")
              ? "blocked"
              : local439.length
                ? "needs-review"
                : "installable",
          };
        if (local442.state === "installable") {
          let local443 = await this.preflightMixed(
            arg233,
            local433,
            local442,
            local431,
          );
          local443.state !== "valid"
            ? (local442.issues.push({
                severity:
                  local443.state === "needs-review"
                    ? "needs-review"
                    : "blocked",
                reason: local443.reason,
              }),
              local442.checks.push({
                code: "whole-assembly",
                label: "整节点实体干涉与装配顺序",
                status:
                  local443.state === "needs-review" ? "pending" : "blocked",
                reason: local443.reason,
              }),
              (local442.state =
                local443.state === "needs-review" ? "needs-review" : "blocked"))
            : (local442.checks.push({
                code: "whole-assembly",
                label: "整节点实体干涉与装配顺序",
                status: "passed",
              }),
              (local442.steps = local442.steps.map((arg262) => ({
                ...arg262,
                status: "passed",
              }))));
        }
        local434.push(local442);
      }
      local434.sort((arg263, arg264) => arg263.id.localeCompare(arg264.id));
      let local435 = local434.find(
          (arg265) => arg265.id === arg235.candidateIds?.[local433],
        ),
        local436 =
          local435 ||
          local434.find((arg266) => arg266.state === "installable") ||
          local434[0];
      if (
        (local398.push({
          id: local433,
          profileIds: local432,
          candidates: local434,
          selectedCandidateId: local436?.id || null,
          state: local436?.state || "blocked",
          steps: local436?.steps || [],
          checks: local436?.checks || [],
          issues: local436?.issues || [],
        }),
        local436?.state === "installable")
      ) {
        for (let local444 of local436.connections)
          local399.push({
            ...local444,
            assemblyNodeId: local433,
            candidateId: local436.id,
          });
      }
    }
    return {
      kind: "mixed",
      options: arg235,
      nodes: local398,
      installable: local399,
      skipped: local394,
      existing: local395,
      _state: arg233,
    };
  }
  async ["preflightMixed"](arg267, arg268, arg269, arg270) {
    let local445 = [...arg267.entities],
      local446 = {
        ...arg267.definitions,
      },
      local447 = [...(arg267.connections || [])],
      local448 = [];
    for (let local456 of arg269.connections) {
      let local457 = arg270.find((arg271) => arg271.key === local456.key),
        local458 = local457.source,
        local459 = local457.hole,
        local460 =
          local456.kind === "spring-clip"
            ? geometryCore_oa(local456.series)
            : this.app.catalog.items.find(
                (arg272) => arg272.id === local456.catalogId,
              ),
        local461 = "preview:" + local456.key;
      if (!local460)
        return {
          state: "invalid",
          reason: "候选缺少真实主连接件",
        };
      let local462 = {
          id: local461,
          kind: local456.kind,
          srcEntityId: local458.id,
          dstEntityId: local457.target.id,
          srcAnchor: {
            end: local456.end,
            localPoint: local459.localPoint,
          },
          dstAnchor: {
            slotKey: local457.slot.key,
          },
          placement: {
            localMatrix: local456.localMatrix,
          },
          connectorEntityIds: [],
          hardware: [],
          specification: {
            ...local456,
            springDimensions:
              geometryCore_ma[local456.series]?.springDimensions,
            clearanceDiameterMm:
              geometryCore_B[local457.src.profileGroup]?.clearanceDiameterMm,
            screwDiameterMm:
              geometryCore_B[local457.src.profileGroup]?.thread === "M6"
                ? 6
                : 8,
            screwLengthMm: local456.series === "2020" ? 20 : 30,
          },
        },
        fn29 = (arg273) => {
          let local464 = {
              ...local462,
              placement: {
                localMatrix: arg273,
              },
            },
            local465 = geometryCore_kb(local458, local464),
            local466 = new THREE.Vector3(),
            local467 = new THREE.Quaternion(),
            local468 = new THREE.Vector3();
          return (
            local465.decompose(local466, local467, local468),
            {
              position: local466.toArray(),
              quaternion: local467.toArray(),
            }
          );
        },
        local463 = {
          id: "preview-part:" + local456.key,
          type: "component",
          componentId: local460.id,
          ...fn29(local456.localMatrix),
        };
      if (
        (local445.push(local463),
        (local446[local460.id] = local460),
        local462.connectorEntityIds.push(local463.id),
        local456.kind === "spring-clip")
      ) {
        let local469 =
            local456.series === "2020"
              ? geometryCore_pa()
              : await this.app.catalog.load(local456.screwCatalogId),
          local470 = {
            id: "preview-screw:" + local456.key,
            type: "component",
            componentId: local469.id,
            ...fn29(local456.screwLocalMatrix),
          };
        (local445.push(local470),
          (local446[local469.id] = local469),
          local462.connectorEntityIds.push(local470.id),
          (local462.hardware = [
            {
              role: "clip",
              entityId: local463.id,
              sku: local460.sku,
            },
            {
              role: "screw",
              entityId: local470.id,
              sku: local469.sku,
            },
          ]),
          (local462.specification.farSlotKey = local456.farSlotKey),
          (local462.specification.accessDiameterMm =
            local456.accessDiameterMm));
      } else
        local462.hardware = [
          {
            role: "screw",
            entityId: local463.id,
            sku: local460.sku,
          },
        ];
      (local447.push(local462), local448.push(local462));
    }
    let local449 = {
        ...arg267,
        entities: local445,
        definitions: local446,
        connections: local447,
      },
      local450 = {
        id: arg268,
        profileIds: [
          ...new Set(
            arg270.flatMap((arg274) => [arg274.source.id, arg274.target.id]),
          ),
        ],
        memberConnectionIds: local448.map((arg275) => arg275.id),
        steps: arg269.steps,
      },
      local451 = hardwareGeometry_k(
        local449,
        local447,
        this.app.connectionRecipes,
      ),
      local452 = new Set(local448.map((arg276) => arg276.id)),
      local453 = local451.issues?.find((arg277) =>
        arg277.connectionIds.some((arg278) => local452.has(arg278)),
      );
    if (local453)
      return {
        state:
          local453.severity === "needs-review" ? "needs-review" : "invalid",
        reason: local453.reason,
      };
    let local454 = [
      ...new Map(
        arg270.map((arg279) => [arg279.source.id, arg279.source]),
      ).values(),
    ];
    for (let local471 = 0; local471 < local454.length; local471++)
      for (
        let local472 = local471 + 1;
        local472 < local454.length;
        local472++
      ) {
        let local473 = local454[local471],
          local474 = local454[local472],
          fn30 = (arg280) => {
            let local478 = local446[arg280.componentId],
              local479 = arg280.length / local478.meshData.baseLength;
            return new THREE.Box3(
              fn9(local478.bounds.min),
              fn9(local478.bounds.max),
            ).applyMatrix4(
              new THREE.Matrix4().compose(
                fn9(arg280.position),
                new THREE.Quaternion(...arg280.quaternion),
                new THREE.Vector3(1, 1, local479),
              ),
            );
          },
          local475 = fn30(local473),
          local476 = fn30(local474);
        if (!(
          Math.min(local475.max.x, local476.max.x) -
            Math.max(local475.min.x, local476.min.x) >
            value8 &&
          Math.min(local475.max.y, local476.max.y) -
            Math.max(local475.min.y, local476.min.y) >
            value8 &&
          Math.min(local475.max.z, local476.max.z) -
            Math.max(local475.min.z, local476.min.z) >
            value8
        ))
          continue;
        if (!this.app.machining)
          return {
            state: "needs-review",
            reason: "两待装梁包围盒相交，缺少精确实体干涉内核",
          };
        await this.app.machining.init();
        let local477 = export_b(
          this.app.machining.wasm,
          local449,
          local473,
          local474,
        );
        if (local477 === null)
          return {
            state: "needs-review",
            reason: "两待装梁重叠区域无法完成精确实体差集",
          };
        if (local477 > 0.01)
          return {
            state: "invalid",
            reason: "两待装梁实体相交 " + local477.toFixed(2) + " mm³",
          };
      }
    let local455 = hardwareGeometry_l(
      local449,
      local450,
      this.app.connectionRecipes,
    );
    return local455.state === "valid"
      ? local455
      : {
          state: local455.state === "needs-review" ? "needs-review" : "invalid",
          reason: local455.reason,
        };
  }
  async ["springCandidate"](
    arg281,
    arg282,
    arg283,
    arg284,
    arg285,
    arg286,
    arg287,
    arg288,
    arg289,
    arg290,
    arg291,
    arg292,
  ) {
    let local480 = geometryCore_B[arg286.profileGroup]?.key,
      local481 = geometryCore_ma[local480];
    if (!local481 || arg287.profileGroup !== arg286.profileGroup)
      return {
        state: "blocked",
        reason: "源/目标型材组与用户 OB 规格不一致",
      };
    let local482 = arg287.slots
      .filter(
        (arg293) =>
          arg293.connectable &&
          arg293.profileAttachable &&
          fn9(arg293.localAxis).dot(fn9(arg290.localAxis)) < -0.999,
      )
      .map((arg294) => {
        let local505 = fn9(arg290.localPoint).sub(fn9(arg294.localPoint)),
          local506 = fn9(arg294.localAxis).negate(),
          local507 = local505.dot(local506);
        return {
          item: arg294,
          depth: local507,
          offset: local505.addScaledVector(local506, -local507).length(),
        };
      })
      .filter((arg295) => arg295.depth > 0 && arg295.offset < value8)
      .sort((arg296, arg297) => arg296.depth - arg297.depth)[0];
    if (!local482)
      return {
        state: "blocked",
        reason: "目标型材没有可从背侧进入的同轴槽面",
      };
    let local483 = geometryCore_q(arg285, arg290),
      local484 = this.app.catalog.items.find(
        (arg298) => arg298.sku === local481.screwSku && arg298.mesh,
      ),
      local485 =
        local480 === "2020"
          ? geometryCore_pa()
          : local484
            ? await this.app.catalog.load(local484.id)
            : null;
    if (!local485)
      return {
        state: "blocked",
        reason: "用户 M8×30 半圆头螺钉缺少真实运行网格",
      };
    let local486 = Math.max(0, -local485.bounds.min[2]),
      local487 = Math.max(...local485.bounds.size.slice(0, 2));
    if (local483 === null || local483 + value8 < local486)
      return {
        state: "blocked",
        reason:
          "目标槽深 " +
          (local483?.toFixed(2) || "未知") +
          " mm，不能容纳半圆头高度 " +
          local486.toFixed(2) +
          " mm",
      };
    let local488 = hardwareGeometry_i(
      arg285,
      arg290,
      local485,
      local481.springDimensions.shortSpanMm,
      local481.springDimensions.plateThicknessMm,
      local483,
    );
    if (!local488.intervals.length)
      return {
        state: "blocked",
        reason:
          "该实际目标截面没有 OB 板与半圆头的可落座区：" + local488.reason,
      };
    if (
      arg291.along < local481.springDimensions.outerWidthMm / 2 - value8 ||
      arg291.along >
        arg283.length - local481.springDimensions.outerWidthMm / 2 + value8
    )
      return {
        state: "blocked",
        reason: "OB 弹片长向超出目标槽有限长度",
      };
    let local489 = Number(
        arg292.accessDiameters?.[local480] ?? local481.accessDiameterMm,
      ),
      local490 = local480 === "2020" ? 4 : 5;
    if (
      !Number.isFinite(local489) ||
      local489 < local490 / Math.cos(Math.PI / 6) + 0.3 ||
      local489 > 30
    )
      return {
        state: "blocked",
        reason: "扳手孔径须容纳内六角工具外接圆与必要间隙，且不超过 30 mm",
      };
    let local491 = new THREE.Quaternion(...arg282.quaternion),
      local492 = fn11(arg283, [0, 0, 1]),
      local493 = local492
        .applyQuaternion(local491.clone().invert())
        .normalize(),
      local494 = new THREE.Vector3(0, 0, arg288 ? -1 : 1),
      local495 = new THREE.Vector3()
        .crossVectors(local494, local493)
        .normalize();
    if (Math.abs(local493.dot(local494)) > 0.0001)
      return {
        state: "blocked",
        reason: "弹片长向未与目标直槽正交装配",
      };
    let local496 = local488.preferredMm,
      local497 = new THREE.Vector3(0, 0, arg288 ? 1 : -1),
      local498 = new THREE.Matrix4().makeBasis(local493, local495, local494);
    local498.setPosition(local497.multiplyScalar(local496));
    let local499 = local498.toArray(),
      local500 = geometryCore_t(
        arg284,
        arg286,
        arg289,
        local493.toArray(),
        local481.springDimensions,
      ),
      local501 = geometryCore_B[arg286.profileGroup],
      local502 = (local480 === "2020" ? 20 : 30) - local496;
    if (arg282.length < 60 - value8 || local502 <= value8)
      return {
        state: "blocked",
        reason: "源梁长度不足 60 mm 攻丝标注深度或螺钉有效进入长度不足",
      };
    let local503 = [];
    local500.state !== "passed" && local503.push(local500.reason);
    let local504 = local503.join("；") || null;
    return {
      state: local503.length ? "needs-review" : "installable",
      reason: local504,
      sku: local481.springSku,
      abstractId: geometryCore_oa(local480).abstractId,
      catalogId: geometryCore_oa(local480).id,
      screwSku: local481.screwSku,
      screwCatalogId: local485.id,
      screwAbstractId: local485.abstractId,
      placementCode: "OB",
      localMatrix: local499,
      screwLocalMatrix: local499,
      series: local480,
      farSlotKey: local482.item.key,
      throughDepthMm: local482.depth,
      grooveDepthMm: local483,
      seatOffsetMm: local496,
      seatIntervalsMm: local488.intervals,
      lipDepthMm: local488.lipDepthMm,
      headHeightMm: local486,
      headDiameterMm: local487,
      accessDiameterMm: local489,
      accessDiameterProvenance:
        arg292.accessDiameters?.[local480] === void 0
          ? "jlcfa-process"
          : "user-specification",
      engagementMm: local502,
      springDimensions: local481.springDimensions,
      hardware: [
        {
          role: "clip",
          sku: local481.springSku,
          label: "OB 弹性扣件",
        },
        {
          role: "screw",
          sku: local481.screwSku,
          label: local481.screwLabel,
        },
      ],
      operations: [
        {
          kind: "tapAnnotation",
          ownerEntityId: arg282.id,
        },
        {
          kind: "accessHole",
          ownerEntityId: arg283.id,
          localOrigin: [
            local482.item.localPoint[0],
            local482.item.localPoint[1],
            arg291.along,
          ],
          localAxis: local482.item.localAxis.map((arg299) => -arg299),
          parameters: {
            diameter: local489,
            depth: local482.depth,
          },
        },
      ],
    };
  }
  ["anchorCandidates"](
    arg300,
    arg301,
    arg302,
    arg303,
    arg304,
    arg305,
    arg306,
    arg307,
  ) {
    let local508 = [];
    for (let [local509, local510] of Object.entries(arg307.connectors)) {
      if (
        local510.profileGroup !== arg300.profileGroup ||
        local510.coreHoleSubgroup !==
          (arg305.coreHoleSubgroupOverride || arg300.coreHoleSubgroup) ||
        !arg307.compatibility.some(
          (arg308) =>
            arg308.abstractId === local510.abstractId &&
            arg308.srcGroup === arg300.profileGroup &&
            arg308.dstGroup === arg301.profileGroup &&
            arg308.dstSlotLetter === arg306.maytecType &&
            arg308.mountMethod === "CT_THREAD_TO_SLOT" &&
            arg308.crossBushing === local510.crossBushing,
        )
      )
        continue;
      let local511 = this.app.catalog.items.find(
          (arg309) =>
            arg309.id === local510.runtimeCatalogId &&
            arg309.mesh &&
            arg309.sku === local509 &&
            arg309.abstractId === local510.abstractId,
        ),
        local512 = arg307.bores[local510.boreRecipeIds?.[0]],
        local513 = local512?.normalized;
      if (!(
        !local511 ||
        !local512 ||
        local512.bore_type !== "CROSS_BLIND" ||
        ![
          local513?.diameterMm,
          local513?.depthMm,
          local513?.value2Mm,
          local513?.value3Mm,
          local513?.standoffMm,
        ].every(Number.isFinite) ||
        local512.value1 !== 4 ||
        arg302.length <
          local513.standoffMm +
            Math.max(local513.diameterMm, local513.value2Mm) / 2 +
            value8
      ))
        for (let local514 of local510.placements) {
          let local515 = geometryCore_lb(arg304, local514),
            local516 = geometryCore_mb(local515, local510.orientation),
            local517 = arg300.slots
              .filter(
                (arg310) =>
                  arg310.connectable &&
                  arg310.profileAttachable &&
                  arg310.crossBushing === local510.crossBushing &&
                  fn9(arg310.localAxis).dot(local516) > 0.999,
              )
              .sort(
                (arg311, arg312) =>
                  fn9(arg311.localPoint).distanceToSquared(
                    fn9(arg305.localPoint),
                  ) -
                  fn9(arg312.localPoint).distanceToSquared(
                    fn9(arg305.localPoint),
                  ),
              ),
            local518 = local517[0];
          !local518 ||
            fn9(local518.localPoint).distanceTo(fn9(arg305.localPoint)) >
              local510.crossBushing / 2 + value8 ||
            local508.push({
              sku: local509,
              abstractId: local510.abstractId,
              catalogId: local511.id,
              boreId: local512.uid,
              sideSlotKey: local518.key,
              placementCode: local514,
              localMatrix: local515,
            });
        }
    }
    return local508.sort(
      (arg313, arg314) =>
        arg313.sku.localeCompare(arg314.sku) ||
        Number(arg313.placementCode.slice(1)) -
          Number(arg314.placementCode.slice(1)),
    );
  }
  ["tapCandidates"](
    arg315,
    arg316,
    arg317,
    arg318,
    arg319,
    arg320,
    arg321,
    arg322,
    arg323,
    arg324,
    arg325,
    arg326,
  ) {
    let local519 = geometryCore_B[arg315.profileGroup];
    if (!local519 || arg316.profileGroup !== arg315.profileGroup)
      return {
        candidates: [],
        reason: "两根型材不属于同一已指定 2020 / 3030 / 4040 工艺系列",
      };
    if (arg325.method && arg325.method !== "direct")
      return {
        candidates: [],
        reason: "当前只支持用户指定的直接端面攻丝标注",
      };
    let local520 = arg325.series?.[local519.key],
      local521 = arg324.fasteners?.[local520?.screwSku],
      local522 = arg324.taps?.[local519.tapRecipeId];
    if (!local521)
      return {
        candidates: [],
        reason: local519.key + " 系尚未选择真实目录螺钉",
      };
    if (
      local521.size_code !== local519.thread ||
      !local522 ||
      local522.bore_type !== "END_TAP"
    )
      return {
        candidates: [],
        reason: "螺钉螺纹与用户指定 " + local519.thread + " 不匹配",
      };
    if (
      local520.tapDepthMm !== void 0 &&
      Number(local520.tapDepthMm) !== local519.tapDepthMm
    )
      return {
        candidates: [],
        reason: "攻丝标注有效深度须为用户指定 60 mm",
      };
    if (arg319.length < local519.tapDepthMm - value8)
      return {
        candidates: [],
        reason: "源型材长度 " + arg319.length + " mm，不足 60 mm 攻丝标注深度",
      };
    let local523 = this.app.catalog.items.find(
      (arg327) =>
        arg327.sku === local520.screwSku &&
        arg327.mesh &&
        ["FSNR_SCREW", "FSNR_HEX_SCREW", "FASTENER_SCREW"].includes(
          arg327.category,
        ),
    );
    if (!local523)
      return {
        candidates: [],
        reason: "所选螺钉没有真实目录零件网格",
      };
    let local524 = Math.max(local523.bounds.size[0], local523.bounds.size[1]);
    if (local524 > local519.counterboreDiameterMm + value8)
      return {
        candidates: [],
        reason:
          "真实螺钉头径 " +
          local524.toFixed(2) +
          " mm，大于指定沉孔 " +
          local519.counterboreDiameterMm +
          " mm",
      };
    let local525 = arg316.slots
      .filter(
        (arg328) =>
          arg328.connectable &&
          arg328.profileAttachable &&
          fn9(arg328.localAxis).dot(fn9(arg323.localAxis)) < -0.999,
      )
      .map((arg329) => {
        let local530 = fn9(arg329.localAxis).negate(),
          local531 = fn9(arg323.localPoint).sub(fn9(arg329.localPoint)),
          local532 = local531.dot(local530),
          local533 = local531.addScaledVector(local530, -local532).length();
        return {
          slot: arg329,
          depth: local532,
          sideOffset: local533,
        };
      })
      .filter((arg330) => arg330.depth > 0 && arg330.sideOffset < value8)
      .sort((arg331, arg332) => arg331.depth - arg332.depth)[0];
    if (!local525)
      return {
        candidates: [],
        reason: "目标型材没有与连接槽同轴的可进入背面槽",
      };
    let local526 = geometryCore_q(arg318, local525.slot),
      local527 = Math.max(0, -local523.bounds.min[2]);
    if (local526 === null || local526 < value8)
      return {
        candidates: [],
        reason: "目标背面槽底几何无法测量",
      };
    if (local526 + value8 < local527)
      return {
        candidates: [],
        reason:
          "真实螺钉头高 " +
          local527.toFixed(2) +
          " mm，超过槽深 " +
          local526.toFixed(2) +
          " mm",
      };
    let local528 = local521.length - (local525.depth - local526);
    if (local528 <= value8 || local528 > local519.tapDepthMm + value8)
      return {
        candidates: [],
        reason:
          "螺钉进入源端 " + local528.toFixed(2) + " mm，不在 0–60 mm 范围",
      };
    let local529 = geometryCore_lb(arg321 ? 0 : 1, "R0");
    return (
      (local529[14] = (arg321 ? 1 : -1) * (local525.depth - local526)),
      {
        candidates: [
          {
            sku: local520.screwSku,
            abstractId: local523.abstractId,
            catalogId: local523.id,
            placementCode: "R0",
            localMatrix: local529,
            farSlotKey: local525.slot.key,
            throughDepthMm: local525.depth,
            counterboreDepthMm: local526,
            tapDepthMm: local519.tapDepthMm,
            series: local519.key,
            engagementMm: local528,
          },
        ],
        reason: null,
      }
    );
  }
  async ["apply"](arg333, { canCommit: arg334 = () => true } = {}) {
    if (arg333.kind === "slot-angle" || arg333.kind === "flat-plate")
      return geometryCore_z(this.app, arg333, {
        canCommit: arg334,
      });
    if (arg333.kind === "slider-connector")
      return hardwareGeometry_n(this.app, arg333, {
        canCommit: arg334,
      });
    if (arg333.kind === "corner-bracket")
      return hardwareGeometry_p(this.app, arg333, {
        canCommit: arg334,
      });
    if (arg333.kind === "angle-bracket")
      return fn8(this.app, arg333, {
        canCommit: arg334,
      });
    if (arg333._state !== this.app.doc.state)
      throw Error("模型已变化，请重新预览批量安装");
    if (!arg333.installable.length)
      return {
        installed: 0,
        skipped: arg333.skipped,
      };
    let local534 = new Map();
    for (let local539 of new Set(
      arg333.installable.flatMap((arg335) =>
        [arg335.catalogId, arg335.screwCatalogId].filter(Boolean),
      ),
    ))
      local534.set(
        local539,
        local539.startsWith("user-ob-clip-")
          ? geometryCore_oa(local539.slice(13))
          : local539 === "user-iso7380-1-m6x20"
            ? geometryCore_pa()
            : await this.app.catalog.load(local539),
      );
    let local535 = [],
      local536 = [];
    for (let local540 of arg333.installable) {
      let local541 = this.app.doc.state.entities.find(
          (arg336) => arg336.id === local540.srcId,
        ),
        local542 = this.app.doc.state.entities.find(
          (arg337) => arg337.id === local540.dstId,
        ),
        local543 =
          this.app.connectionRecipes.profiles[
            this.app.doc.state.definitions[local541.componentId].abstractId
          ],
        local544 =
          this.app.connectionRecipes.profiles[
            this.app.doc.state.definitions[local542.componentId].abstractId
          ],
        local545 = local543.holes.find(
          (arg338) => arg338.key === local540.holeKey,
        ),
        local546 = local544.slots.find(
          (arg339) => arg339.key === local540.slotKey,
        ),
        local547 = local543.slots.find(
          (arg340) => arg340.key === local540.sideSlotKey,
        ),
        local548 = this.app.connectionRecipes.bores[local540.boreId],
        local549 = local534.get(local540.catalogId),
        local550 = crypto.randomUUID(),
        local551;
      if (local540.kind === "internal-anchor") {
        let local559 = local548.normalized;
        local551 = {
          id: local550,
          kind: local540.kind,
          srcEntityId: local541.id,
          dstEntityId: local542.id,
          srcAnchor: {
            end: local540.end,
            holeKey: local545.key,
            sideSlotKey: local547.key,
            localPoint: local545.localPoint,
            localAxis: local545.localAxis,
          },
          dstAnchor: {
            slotKey: local546.key,
            faceKey: String(local546.faceIndex),
            localPoint: local546.localPoint,
            localNormal: local546.localAxis,
          },
          catalog: {
            vendor: local549.vendor,
            abstractId: local549.abstractId,
            sku: local549.sku,
            sourceHash: local549.sourceHash,
          },
          placement: {
            code: local540.placementCode,
            localMatrix: local540.localMatrix,
          },
          connectorEntityIds: [],
          hardware: [],
          machining: [
            {
              id: crypto.randomUUID(),
              ownerEntityId: local541.id,
              recipeId: local548.uid,
              kind: "crossBlind",
              endAnchor: local540.end,
              localOrigin: [
                local547.localPoint[0],
                local547.localPoint[1],
                local540.end ? -local559.standoffMm : local559.standoffMm,
              ],
              localAxis: local547.localAxis.map((arg341) => -arg341),
              parameters: {
                diameter: local559.diameterMm,
                depth: local559.depthMm,
                secondDiameter: local559.value2Mm,
                secondDepth: local559.value3Mm,
              },
              sourceHash: this.app.connectionRecipes.sourceHash,
            },
          ],
        };
      } else {
        if (local540.kind === "spring-clip") {
          let local560 = geometryCore_ma[local540.series],
            local561 = local544.slots.find(
              (arg342) => arg342.key === local540.farSlotKey,
            ),
            local562 = local534.get(local540.screwCatalogId),
            local563 = geometryCore_B[local543.profileGroup];
          local551 = {
            id: local550,
            kind: "spring-clip",
            assemblyNodeId: local540.assemblyNodeId,
            srcEntityId: local541.id,
            dstEntityId: local542.id,
            srcAnchor: {
              end: local540.end,
              holeKey: local545.key,
              localPoint: local545.localPoint,
              localAxis: local545.localAxis,
            },
            dstAnchor: {
              slotKey: local546.key,
              faceKey: String(local546.faceIndex),
              localPoint: local546.localPoint,
              localNormal: local546.localAxis,
            },
            catalog: {
              vendor: local549.vendor,
              abstractId: local549.abstractId,
              sku: local549.sku,
              sourceHash: local549.sourceHash,
            },
            placement: {
              code: "OB",
              localMatrix: local540.localMatrix,
            },
            hardwarePlacement: {
              screwLocalMatrix: local540.screwLocalMatrix,
            },
            connectorEntityIds: [],
            hardware: [],
            specification: {
              series: local540.series,
              provenance: "user-specification",
              springSku: local560.springSku,
              screwSku: local560.screwSku,
              screwLengthMm: local540.series === "2020" ? 20 : 30,
              screwDiameterMm: local563.thread === "M6" ? 6 : 8,
              farSlotKey: local561.key,
              throughDepthMm: local540.throughDepthMm,
              grooveDepthMm: local540.grooveDepthMm,
              seatOffsetMm: local540.seatOffsetMm,
              seatIntervalsMm: local540.seatIntervalsMm,
              lipDepthMm: local540.lipDepthMm,
              headHeightMm: local540.headHeightMm,
              headDiameterMm: local540.headDiameterMm,
              accessDiameterMm: local540.accessDiameterMm,
              accessDiameterProvenance: local540.accessDiameterProvenance,
              engagementMm: local540.engagementMm,
              springDimensions: local560.springDimensions,
            },
            machining: [
              {
                id: crypto.randomUUID(),
                ownerEntityId: local541.id,
                kind: "tapAnnotation",
                end: local540.end ? "B" : "A",
                holeKey: local545.key,
                localXY: local545.localPoint.slice(0, 2),
                thread: local563.thread === "M6" ? "M6x1.0" : "M8x1.25",
                effectiveDepthMm: 60,
                provenance: "user-specification",
                geometryEffect: "none",
                sourceHash: geometryCore_A,
              },
              {
                id: crypto.randomUUID(),
                ownerEntityId: local542.id,
                kind: "accessHole",
                recipeId: "user-access-hole",
                localOrigin: [
                  local561.localPoint[0],
                  local561.localPoint[1],
                  fn17(local541, local542, local540.end, local545, local546),
                ],
                localAxis: local561.localAxis.map((arg343) => -arg343),
                parameters: {
                  diameter: local540.accessDiameterMm,
                  depth: local540.throughDepthMm,
                },
                accessDiameterMm: local540.accessDiameterMm,
                provenance: local540.accessDiameterProvenance,
                geometryEffect: "cut",
                sourceHash: geometryCore_A,
              },
            ],
          };
          let local564 = geometryCore_kb(local541, local551),
            local565 = new THREE.Vector3(),
            local566 = new THREE.Quaternion(),
            local567 = new THREE.Vector3();
          local564.decompose(local565, local566, local567);
          let local568 = geometryCore_Wb("component", {
              name: local549.name,
              componentId: local549.id,
              position: local565.toArray(),
              quaternion: local566.toArray(),
              connectionId: local550,
              connectionRole: "clip",
            }),
            local569 = new THREE.Matrix4()
              .compose(
                fn9(local541.position),
                new THREE.Quaternion(...local541.quaternion),
                new THREE.Vector3(1, 1, 1),
              )
              .multiply(
                new THREE.Matrix4().makeTranslation(
                  local545.localPoint[0],
                  local545.localPoint[1],
                  (local540.end ? local541.length : 0) + local545.localPoint[2],
                ),
              )
              .multiply(
                new THREE.Matrix4().fromArray(local540.screwLocalMatrix),
              ),
            local570 = new THREE.Vector3(),
            local571 = new THREE.Quaternion(),
            local572 = new THREE.Vector3();
          local569.decompose(local570, local571, local572);
          let local573 = geometryCore_Wb("component", {
            name: local562.name,
            componentId: local562.id,
            position: local570.toArray(),
            quaternion: local571.toArray(),
            connectionId: local550,
            connectionRole: "screw",
          });
          ((local551.connectorEntityIds = [local568.id, local573.id]),
            (local551.hardware = [
              {
                role: "clip",
                entityId: local568.id,
                sku: local549.sku,
                abstractId: local549.abstractId,
              },
              {
                role: "screw",
                entityId: local573.id,
                sku: local562.sku,
                abstractId: local562.abstractId,
              },
            ]),
            local535.push(local551),
            local536.push(local568, local573));
          continue;
        } else {
          let local574 = Object.values(geometryCore_B).find(
              (arg344) => arg344.key === local540.series,
            ),
            local575 = local544.slots.find(
              (arg345) => arg345.key === local540.farSlotKey,
            );
          local551 = {
            id: local550,
            kind: local540.kind,
            srcEntityId: local541.id,
            dstEntityId: local542.id,
            srcAnchor: {
              end: local540.end,
              holeKey: local545.key,
              localPoint: local545.localPoint,
              localAxis: local545.localAxis,
            },
            dstAnchor: {
              slotKey: local546.key,
              faceKey: String(local546.faceIndex),
              localPoint: local546.localPoint,
              localNormal: local546.localAxis,
            },
            catalog: {
              vendor: local549.vendor,
              abstractId: local549.abstractId,
              sku: local549.sku,
              sourceHash: local549.sourceHash,
            },
            placement: {
              code: local540.placementCode,
              localMatrix: local540.localMatrix,
            },
            connectorEntityIds: [],
            hardware: [],
            specification: {
              series: local574.key,
              provenance: "user-specification",
              clearanceDiameterMm: local574.clearanceDiameterMm,
              counterboreDiameterMm: local574.counterboreDiameterMm,
              thread: local574.thread,
              tapDepthMm: 60,
              farSlotKey: local575.key,
              throughDepthMm: local540.throughDepthMm,
              counterboreDepthMm: local540.counterboreDepthMm,
              engagementMm: local540.engagementMm,
            },
            machining: [
              {
                id: crypto.randomUUID(),
                ownerEntityId: local541.id,
                kind: "tapAnnotation",
                end: local540.end ? "B" : "A",
                holeKey: local545.key,
                localXY: local545.localPoint.slice(0, 2),
                thread: local574.thread === "M6" ? "M6x1.0" : "M8x1.25",
                effectiveDepthMm: 60,
                provenance: "user-specification",
                geometryEffect: "none",
                sourceHash: geometryCore_A,
              },
              {
                id: crypto.randomUUID(),
                ownerEntityId: local542.id,
                kind: "counterbore",
                recipeId: "user-" + local574.key,
                localOrigin: [
                  local575.localPoint[0],
                  local575.localPoint[1],
                  fn17(local541, local542, local540.end, local545, local546),
                ],
                localAxis: local575.localAxis.map((arg346) => -arg346),
                parameters: {
                  diameter: local574.clearanceDiameterMm,
                  depth: local540.throughDepthMm,
                  secondDiameter: local574.counterboreDiameterMm,
                  secondDepth: local540.counterboreDepthMm,
                },
                provenance: "user-specification",
                geometryEffect: "cut",
                sourceHash: geometryCore_A,
              },
            ],
          };
        }
      }
      local540.assemblyNodeId &&
        (local551.assemblyNodeId = local540.assemblyNodeId);
      let local552 = geometryCore_kb(local541, local551),
        local553 = new THREE.Vector3(),
        local554 = new THREE.Quaternion(),
        local555 = new THREE.Vector3();
      local552.decompose(local553, local554, local555);
      let local556 = geometryCore_Wb("component", {
        name: local549.name,
        componentId: local549.id,
        position: local553.toArray(),
        quaternion: local554.toArray(),
        connectionId: local550,
        connectionRole:
          local540.kind === "internal-anchor" ? "connector" : "screw",
      });
      ((local551.connectorEntityIds = [local556.id]),
        local540.kind === "counterbore-tap" &&
          (local551.hardware = [
            {
              role: "screw",
              entityId: local556.id,
              sku: local549.sku,
              abstractId: local549.abstractId,
            },
          ]));
      let local557 = {
          ...this.app.doc.state,
          entities: [...this.app.doc.state.entities, local556],
          connections: [...this.app.doc.state.connections, local551],
          definitions: {
            ...this.app.doc.state.definitions,
            [local549.id]: local549,
          },
        },
        local558 = hardwareGeometry_q(
          local557,
          local551,
          this.app.connectionRecipes,
        );
      if (local558.state !== "valid")
        throw Error("安装预检失败：" + local558.reason);
      (local535.push(local551), local536.push(local556));
    }
    let local537 =
        arg333.kind === "mixed"
          ? (arg333.nodes || [])
              .filter(
                (arg347) =>
                  arg347.state === "installable" &&
                  local535.some(
                    (arg348) => arg348.assemblyNodeId === arg347.id,
                  ),
              )
              .map((arg349) => ({
                id: arg349.id,
                profileIds: arg349.profileIds,
                memberConnectionIds: local535
                  .filter((arg350) => arg350.assemblyNodeId === arg349.id)
                  .map((arg351) => arg351.id),
                steps: arg349.steps,
                provenance: "mixed-user-ob:2026-10-26",
              }))
          : [],
      local538 = {
        ...this.app.doc.state,
        entities: [...this.app.doc.state.entities, ...local536],
        connections: [...this.app.doc.state.connections, ...local535],
        assemblyNodes: [
          ...(this.app.doc.state.assemblyNodes || []),
          ...local537,
        ],
        definitions: {
          ...this.app.doc.state.definitions,
          ...Object.fromEntries(
            [...local534.values()].map((arg352) => [arg352.id, arg352]),
          ),
        },
      };
    for (let local576 of local535) {
      let local577 = hardwareGeometry_r(
        local538,
        local576,
        this.app.connectionRecipes,
      );
      if (local577.state !== "valid")
        throw Error("整体装配预检失败：" + local577.reason);
    }
    if ((await this.app.machining.prepareState(local538), !arg334()))
      throw Error("连接件安装会话已关闭，未提交");
    if (arg333._state !== this.app.doc.state)
      throw Error(
        "模型在读取组件或生成加工网格期间发生变化，请重新预览批量安装",
      );
    return (
      this.app.doc.transact(
        arg333.kind === "internal-anchor"
          ? "批量安装内置锚栓"
          : arg333.kind === "mixed"
            ? "批量安装混合连接"
            : "批量安装沉孔螺钉与攻丝标注",
        (arg353) => {
          (Object.assign(arg353.definitions, local538.definitions),
            arg353.entities.push(...local536),
            arg353.connections.push(...local535),
            arg353.assemblyNodes.push(...local537));
        },
      ),
      {
        installed: local535.length,
        nodesInstalled: local537.length,
        skipped: arg333.skipped,
      }
    );
  }
};
import * as THREE_4 from "three";
var value9 = new THREE_4.Vector3(0, 0, 1),
  fn18 = (arg354, arg355) => {
    let local578 = arg354.map((arg356) => arg356.dot(arg355));
    return [Math.min(...local578), Math.max(...local578)];
  };
function fn19(arg357, arg358) {
  let local579 = arg357.entities.find((arg359) => arg359.id === arg358),
    local580 = arg357.definitions[local579?.componentId],
    local581 = Number(
      String(local580?.abstractId || "").match(/^PROF(20|30|40)-/)?.[1],
    ),
    local582 = local580?.bounds || local580?.meshData?.bounds;
  if (
    !local579 ||
    local579.hidden ||
    local579.type !== "component" ||
    local580?.kind !== "profile" ||
    !local581 ||
    !local582 ||
    Math.abs(local582.size[0] - local581) > 0.15 ||
    Math.abs(local582.size[1] - local581) > 0.15
  )
    throw Error("请选择可见的 2020、3030 或 4040 方形立柱");
  let local583 = geometryCore_O(local579, local580);
  if (Math.abs(local583.axis.dot(value9)) < 0.999)
    throw Error("柜门须选择两根竖直立柱");
  return {
    entity: local579,
    frame: local583,
    corners: [
      ...geometryCore_P(local579, local580, 0, local583),
      ...geometryCore_P(local579, local580, 1, local583),
    ],
  };
}
function fn20(arg360, arg361, arg362, arg363, arg364, arg365 = 0) {
  if (arg361 === arg362) throw Error("请选择两根不同的前立柱");
  let local584 = fn19(arg360, arg361),
    local585 = fn19(arg360, arg362),
    local586 = new THREE_4.Vector3(...arg363);
  if (!local586.toArray().every(Number.isFinite)) throw Error("门体放置点无效");
  let local587 = local585.frame.start
    .clone()
    .add(local585.frame.end)
    .sub(local584.frame.start)
    .sub(local584.frame.end)
    .setZ(0)
    .normalize();
  if (local587.lengthSq() < 0.99) throw Error("两根立柱须分居门洞左右两侧");
  let local588 = value9.clone().cross(local587),
    local589 = fn18(local584.corners, local588),
    local590 = (local589[0] + local589[1]) / 2;
  local586.dot(local588) > local590 && (local587.negate(), local588.negate());
  let [local591, local592] =
      local584.frame.start.dot(local587) < local585.frame.start.dot(local587)
        ? [local584, local585]
        : [local585, local584],
    local593 = fn18(local591.corners, local587),
    local594 = fn18(local592.corners, local587),
    local595 = local594[0] - local593[1];
  for (let local603 of [local591, local592]) {
    let local604 = new THREE_4.Vector3(1, 0, 0).applyQuaternion(
        local603.frame.q,
      ),
      local605 = new THREE_4.Vector3(0, 1, 0).applyQuaternion(local603.frame.q);
    if (
      Math.max(
        Math.abs(local604.dot(local587)),
        Math.abs(local605.dot(local587)),
      ) < 0.999 ||
      Math.max(
        Math.abs(local604.dot(local588)),
        Math.abs(local605.dot(local588)),
      ) < 0.999
    )
      throw Error("两根立柱的截面槽面须与门洞宽向和前脸对齐");
  }
  if (local595 < 150 || local595 > 2000)
    throw Error("两根立柱之间的净宽不在 150—2000 mm 范围内");
  let local596 = fn18(local591.corners, local588),
    local597 = fn18(local592.corners, local588);
  if (Math.abs(local596[0] - local597[0]) > 0.5)
    throw Error("两根立柱的柜前外脸不齐");
  let local598 = fn18(local591.corners, value9),
    local599 = fn18(local592.corners, value9),
    local600 = Math.round(local586.z * 2) / 2;
  if (
    local600 < Math.max(local598[0], local599[0]) - 0.5 ||
    local600 + arg364 > Math.min(local598[1], local599[1]) + 0.5
  )
    throw Error("所设门洞高度超出两根立柱共同覆盖范围");
  let local601 = local587
      .clone()
      .multiplyScalar(local593[1])
      .addScaledVector(local588, local596[0] + arg365)
      .setZ(local600),
    local602 = new THREE_4.Quaternion().setFromRotationMatrix(
      new THREE_4.Matrix4().makeBasis(local587, local588, value9),
    );
  return {
    openingWidth: Math.round(local595 * 2) / 2,
    position: local601.toArray(),
    quaternion: local602.toArray(),
    mount: {
      leftPostId: local591.entity.id,
      rightPostId: local592.entity.id,
      bottomZ: local600,
      front: "clicked-face",
    },
  };
}
function export_a(arg366, arg367) {
  let local606 = arg366.definitions[arg367?.componentId]?.doorSpec,
    local607 = arg367?.mount;
  if (local606?.version === 2) {
    if (
      local607?.version !== 2 ||
      !local607.apertureId ||
      !Array.isArray(local607.profileIds) ||
      local607.profileIds.length !== 4 ||
      !Array.isArray(local607.sourceTransforms) ||
      local607.sourceTransforms.length !== 4 ||
      !Array.isArray(local607.doorPosition) ||
      !Array.isArray(local607.doorQuaternion) ||
      (local607.bottomDatum === "post-ends") !=
        (local607.profileIds[0] === null) ||
      (local607.bottomDatum === "post-ends" &&
        local607.mounts?.bottom !== "inset") ||
      local607.profileIds
        .slice(1)
        .some((arg368) => typeof arg368 != "string" || !arg368)
    )
      return {
        installed: false,
        reason: "门洞绑定数据缺失",
      };
    if (
      new THREE_4.Vector3(...arg367.position).distanceTo(
        new THREE_4.Vector3(...local607.doorPosition),
      ) > 0.5 ||
      new THREE_4.Quaternion(...arg367.quaternion).angleTo(
        new THREE_4.Quaternion(...local607.doorQuaternion),
      ) > 0.001
    )
      return {
        installed: false,
        reason: "门体位置已变化，请重新放置门体",
      };
    for (let local608 = 0; local608 < 4; local608++) {
      if (local608 === 0 && local607.bottomDatum === "post-ends") continue;
      let local609 = arg366.entities.find(
        (arg369) => arg369.id === local607.profileIds[local608],
      );
      if (!local609 || local609.hidden)
        return {
          installed: false,
          reason: "门洞边框已删除或隐藏，请重新放置门体",
        };
    }
    return {
      installed: true,
      previewOnly: !!local607.previewOnly,
      reason: local607.previewOnly
        ? "超过双扇且无中立柱，中间门扇合页缺少固定宿主，仅供排布预览"
        : "",
    };
  }
  if (!local606 || !local607?.leftPostId || !local607?.rightPostId)
    return {
      installed: false,
      reason: "缺少两根前立柱绑定",
    };
  try {
    let local610 =
        local606.kind === "wood"
          ? local606.thickness / 2
          : Number(local606.series.slice(0, 2)),
      local611 = new THREE_4.Quaternion(...arg367.quaternion),
      local612 = new THREE_4.Vector3(...arg367.position).addScaledVector(
        new THREE_4.Vector3(0, 1, 0).applyQuaternion(local611),
        -local610,
      ),
      local613 = fn20(
        arg366,
        local607.leftPostId,
        local607.rightPostId,
        local612.toArray(),
        local606.openingHeight,
        local610,
      ),
      local614 = new THREE_4.Vector3(...local613.position).distanceTo(
        new THREE_4.Vector3(...arg367.position),
      ),
      local615 = new THREE_4.Quaternion(...local613.quaternion).angleTo(
        local611,
      );
    return local613.openingWidth !== local606.openingWidth ||
      local614 > 0.5 ||
      local615 > 0.001
      ? {
          installed: false,
          reason: "柜架或门体位置已变化，请重新放置门体",
        }
      : {
          installed: true,
          reason: "",
        };
  } catch (local616) {
    return {
      installed: false,
      reason: local616.message,
    };
  }
}
import * as THREE_5 from "three";
var fn21 = (arg370) => Math.round(arg370 * 2),
  fn22 = (arg371) => arg371 / 2,
  value10 = ["full", "half", "inset"],
  fn23 = (arg372) => new THREE_5.Vector3(...arg372);
function export_e(arg373, arg374) {
  let {
      kind: local617,
      series: local618,
      infill: local619,
      thickness: local620,
      infillThickness: local621,
      joinery: local622,
    } = arg374 || {},
    local623 = Number(arg374?.count ?? 1),
    local624 = Number(arg374?.gap ?? 2),
    local625 = Number(arg374?.reveal ?? 2),
    local626 = Number(arg374?.outwardOffset ?? 0),
    local627 = {
      left: "inset",
      right: "inset",
      top: "inset",
      bottom: "inset",
      ...arg374?.mounts,
    };
  if (
    !arg373?.id ||
    !Array.isArray(arg373.inner) ||
    arg373.inner.length !== 4 ||
    !Array.isArray(arg373.outer) ||
    arg373.outer.length !== 4 ||
    !arg373.axes ||
    !Array.isArray(arg373.position) ||
    !Array.isArray(arg373.profileIds) ||
    arg373.profileIds.length !== 4
  )
    throw Error("门洞数据无效");
  if (!Number.isInteger(local623) || local623 < 1 || local623 > 20)
    throw Error("门扇数量须为 1—20");
  if (
    ![local624, local625, local626].every(Number.isFinite) ||
    local624 < 0 ||
    local624 > 20 ||
    local625 < 0 ||
    local625 > 20 ||
    local626 < 0 ||
    local626 > 100 ||
    [local624, local625, local626].some(
      (arg375) => arg375 * 2 !== Math.round(arg375 * 2),
    )
  )
    throw Error("门缝、外边留缝和外移量须为 0.5 mm 精度");
  if (Object.values(local627).some((arg376) => !value10.includes(arg376)))
    throw Error("门扇盖合方式无效");
  if (local617 === "aluminum") {
    for (let local656 of ["left", "right", "top", "bottom"])
      local627[local656] = "inset";
  }
  if (arg373.bottomDatum === "post-ends" && local627.bottom !== "inset")
    throw Error("无底横梁门洞的下边只能内嵌留缝");
  for (let local657 of ["left", "right", "top", "bottom"])
    arg373.sharedSides?.[local657] &&
      local627[local657] === "full" &&
      (local627[local657] = "half");
  let local628 = fn23(arg373.axes.u),
    local629 = fn23(arg373.axes.v),
    local630 = fn23(arg373.axes.n);
  if (
    [local628, local629, local630].some(
      (arg377) => Math.abs(arg377.length() - 1) > 0.00001,
    ) ||
    Math.abs(local628.dot(local629)) > 0.00001 ||
    Math.abs(local628.dot(local630)) > 0.00001 ||
    Math.abs(local629.dot(local630)) > 0.00001 ||
    local628.clone().cross(local629).dot(local630) < 0.999
  )
    throw Error("门洞方向无效");
  let local631 = arg373.inner.map(fn21),
    local632 = arg373.outer.map(fn21),
    local633 = fn21(local624),
    local634 = fn21(local625),
    local635 = arg373.borderWidths || {},
    fn31 = (arg378, arg379, arg380, arg381) => {
      if (local627[arg378] === "inset") return arg379 + arg381 * local634;
      if (local627[arg378] === "full") return arg380 + arg381 * local634;
      let local658 = local635[arg378];
      if (!Number.isFinite(local658) || local658 < 0)
        throw Error("半盖需要实测边框宽度");
      let local659 =
        fn21(local658) - (arg373.sharedSides?.[arg378] ? local633 : local634);
      return (
        arg379 -
        arg381 *
          (arg381 > 0 ? Math.ceil(local659 / 2) : Math.floor(local659 / 2))
      );
    },
    local636 = fn31("left", local631[0], local632[0], 1),
    local637 = fn31("right", local631[1], local632[1], -1),
    local638 = fn31("bottom", local631[2], local632[2], 1),
    local639 = fn31("top", local631[3], local632[3], -1),
    local640 = arg374?.leafHeight;
  if (
    local640 !== void 0 &&
    (!Number.isFinite(local640) || local640 * 2 !== Math.round(local640 * 2))
  )
    throw Error("门扇高度须为 0.5 mm 精度");
  let local641 = local640 === void 0 ? local638 : local639 - fn21(local640);
  if (![local636, local637, local641, local639].every(Number.isInteger))
    throw Error("半盖与门缝组合不在 0.5 mm 网格上");
  let local642 = local637 - local636,
    local643 = local639 - local641,
    local644 = local642 - (local623 - 1) * local633;
  if (
    local642 <= 0 ||
    local643 < 100 ||
    local641 < local638 ||
    local644 < local623 * 50 * 2
  )
    throw Error("门扇尺寸不足或高度超出门洞，请减少扇数或调整盖合/门缝");
  let local645 = Array(local623).fill(Math.floor(local644 / local623));
  for (
    let local660 = local644 % local623, local661 = 0;
    local660 > 0;
    local660--, local661++
  )
    local645[
      Math.floor((local623 - 1) / 2) +
        (local661 % 2 ? Math.ceil(local661 / 2) : -Math.floor(local661 / 2))
    ]++;
  let local646 =
    arg374.hingeSides ||
    Array.from(
      {
        length: local623,
      },
      (arg382, arg383) => (arg383 < local623 / 2 ? "left" : "right"),
    );
  if (
    !Array.isArray(local646) ||
    local646.length !== local623 ||
    local646.some(
      (arg384) => !["left", "right", "bottom", "top"].includes(arg384),
    )
  )
    throw Error("每扇开门方向无效");
  let local647 = local646.map(
      (arg385, arg386) =>
        local623 > 1 &&
        (arg385 === "left"
          ? arg386 > 0
          : arg385 === "right"
            ? arg386 < local623 - 1
            : false),
    ),
    local648 = local647.some(Boolean),
    local649 = local648
      ? "门扇合页位于扇间缝且无固定立柱，仅供排布与开合预览。"
      : "",
    local650 = new THREE_5.Quaternion().setFromRotationMatrix(
      new THREE_5.Matrix4().makeBasis(
        local628,
        local630.clone().negate(),
        local629,
      ),
    ),
    local651 = fn23(arg373.position),
    local652 = {},
    local653 = [],
    local654 = [],
    local655 = local636;
  for (let local662 = 0; local662 < local623; local662++) {
    let local663 = fn22(local645[local662]),
      local664 = fn22(local643),
      local665 = local646[local662],
      local666 = geometryCore_ta({
        version: 2,
        kind: local617,
        series: local618,
        infill: local619,
        thickness: local620,
        infillThickness: local621,
        joinery: local622,
        hingeSide: local665,
        leafWidth: local663,
        leafHeight: local664,
      });
    Object.assign(local652, local666.definitions);
    let local667 = local666.definitions[local666.entities[0].componentId],
      local668 = Object.values(local627).some((arg387) => arg387 !== "inset"),
      local669 = local668 ? local667.bounds.max[1] : local667.bounds.min[1],
      local670 = local651
        .clone()
        .addScaledVector(local628, fn22(local655 - local631[0]))
        .addScaledVector(local629, fn22(local641 - local631[2]))
        .addScaledVector(local630, local626 + local669)
        .toArray(),
      local671 = new THREE_5.Matrix4().compose(
        fn23(local670),
        local650,
        new THREE_5.Vector3(1, 1, 1),
      ),
      local672 = [];
    for (let local676 of [local667.bounds.min[0], local667.bounds.max[0]])
      for (let local677 of [local667.bounds.min[1], local667.bounds.max[1]])
        for (let local678 of [local667.bounds.min[2], local667.bounds.max[2]])
          local672.push(
            new THREE_5.Vector3(local676, local677, local678).applyMatrix4(
              local671,
            ),
          );
    let fn32 = (arg388) => {
        let local679 = local672.map((arg389) => arg389.dot(arg388));
        return [Math.min(...local679), Math.max(...local679)];
      },
      local673 = {
        u: fn32(local628),
        v: fn32(local629),
        n: fn32(local630),
      },
      fn33 = (arg390, arg391) =>
        Math.min(arg390[1], arg391[1]) - Math.max(arg390[0], arg391[0]),
      local674 = arg373.obstacles?.find(
        (arg392) =>
          fn33(local673.u, arg392.u) > 0.1 &&
          fn33(local673.v, arg392.v) > 0.1 &&
          fn33(local673.n, arg392.n) > 0.1,
      );
    if (local674)
      throw Error(
        "门扇与内退型材 " + local674.id + " 实际占位相交；请调整门厚或型材位置",
      );
    let local675 = {
      version: 2,
      apertureId: arg373.id,
      profileIds: [...arg373.profileIds],
      sourceTransforms: arg373.sourceTransforms?.map((arg393) =>
        arg393 ? structuredClone(arg393) : null,
      ),
      ...(arg373.bottomDatum
        ? {
            bottomDatum: arg373.bottomDatum,
          }
        : {}),
      openingInner: [...arg373.inner],
      openingOuter: [...arg373.outer],
      frontPlane: arg373.plane,
      axes: arg373.axes,
      mounts: {
        ...local627,
      },
      gap: local624,
      reveal: local625,
      outwardOffset: local626,
      leafIndex: local662,
      leafCount: local623,
      previewOnly: local647[local662],
      doorPosition: [...local670],
      doorQuaternion: local650.toArray(),
    };
    (local653.push({
      ...local666.entities[0],
      position: local670,
      quaternion: local650.toArray(),
      mount: local675,
    }),
      local654.push({
        index: local662,
        left: fn22(local655),
        right: fn22(local655 + local645[local662]),
        width: local663,
        height: local664,
        hingeSide: local665,
      }),
      (local655 += local645[local662] + local633));
  }
  return {
    entities: local653,
    definitions: local652,
    dimensions: {
      width: fn22(local642),
      height: fn22(local643),
      gap: local624,
      count: local623,
    },
    layout: {
      apertureId: arg373.id,
      left: fn22(local636),
      right: fn22(local637),
      bottom: fn22(local641),
      top: fn22(local639),
      leaves: local654,
      previewOnly: local648,
      note: local649,
    },
  };
}
function export_f(arg394, arg395, arg396) {
  if (!Array.isArray(arg394) || !arg394.length) throw Error("没有可排布的门洞");
  let local680 = arg394.find(
    (arg397) => arg397.id === (typeof arg395 == "string" ? arg395 : arg395?.id),
  );
  if (!local680) throw Error("所选门洞不在当前候选中");
  let fn34 = (arg398) =>
      arg398 !== local680 &&
      Math.abs(arg398.plane - local680.plane) <= 0.5 &&
      ["u", "v", "n"].every((arg399) =>
        arg398.axes?.[arg399]?.every(
          (arg400, arg401) =>
            Math.abs(arg400 - local680.axes[arg399][arg401]) < 0.001,
        ),
      ) &&
      Math.abs(arg398.inner[2] - local680.inner[2]) <= 0.5 &&
      Math.abs(arg398.inner[3] - local680.inner[3]) <= 0.5,
    local681 = [local680],
    local682 = new Set([local680.id]);
  for (let [local695, local696] of [
    ["left", "unshift"],
    ["right", "push"],
  ]) {
    let local697 = local680;
    for (;;) {
      let local698 = local695 === "left" ? 3 : 1,
        local699 = local695 === "left" ? 1 : 3,
        local700 = arg394.find(
          (arg402) =>
            !local682.has(arg402.id) &&
            fn34(arg402) &&
            local697.profileIds[local698] === arg402.profileIds[local699] &&
            ((local695 === "left" && arg402.inner[1] < local697.inner[0]) ||
              (local695 === "right" && arg402.inner[0] > local697.inner[1])),
        );
      if (!local700) break;
      (local681[local696](local700),
        local682.add(local700.id),
        (local697 = local700));
    }
  }
  let local683 = Number(arg396?.count ?? 1);
  if (
    !Number.isInteger(local683) ||
    local683 < local681.length ||
    local683 > 20
  )
    throw Error(
      "同排 " +
        local681.length +
        " 格至少需要 " +
        local681.length +
        " 扇，最多 20 扇",
    );
  let local684 = local681.map((arg403) => fn21(arg403.openingWidth)),
    local685 = local684.reduce((arg404, arg405) => arg404 + arg405, 0),
    local686 = local683 - local681.length,
    local687 = local684.map((arg406) => (local686 * arg406) / local685),
    local688 = local687.map((arg407) => 1 + Math.floor(arg407));
  for (
    let local701 =
      local683 - local688.reduce((arg408, arg409) => arg408 + arg409, 0);
    local701 > 0;
    local701--
  ) {
    let local702 = local687
      .map((arg410, arg411) => ({
        i: arg411,
        remainder: arg410 - Math.floor(arg410),
        width: local684[arg411],
      }))
      .filter(
        (arg412) => local688[arg412.i] === 1 + Math.floor(local687[arg412.i]),
      )
      .sort(
        (arg413, arg414) =>
          arg414.remainder - arg413.remainder ||
          arg414.width - arg413.width ||
          arg413.i - arg414.i,
      )[0].i;
    local688[local702]++;
  }
  if (
    arg396?.hingeSides &&
    (!Array.isArray(arg396.hingeSides) || arg396.hingeSides.length !== local683)
  )
    throw Error("每扇开门方向数量与总扇数不符");
  let local689 = [],
    local690 = {},
    local691 = [],
    local692 = [],
    local693 = 0;
  for (let local703 = 0; local703 < local681.length; local703++) {
    let local704 = local681[local703],
      local705 = {
        ...local704.sharedSides,
        left: local703 > 0 || local704.sharedSides?.left,
        right: local703 < local681.length - 1 || local704.sharedSides?.right,
      },
      local706 = export_e(
        {
          ...local704,
          sharedSides: local705,
        },
        {
          ...arg396,
          count: local688[local703],
          hingeSides: arg396?.hingeSides?.slice(
            local693,
            local693 + local688[local703],
          ),
        },
      );
    (local689.push(...local706.entities),
      Object.assign(local690, local706.definitions),
      local691.push({
        ...local706.layout,
        count: local688[local703],
      }),
      local692.push(
        ...local706.layout.leaves.map((arg415) => ({
          ...arg415,
          apertureId: local704.id,
        })),
      ),
      (local693 += local688[local703]));
  }
  let local694 = [
    ...new Set(local691.map((arg416) => arg416.note).filter(Boolean)),
  ];
  return {
    entities: local689,
    definitions: local690,
    dimensions: {
      count: local683,
      bays: local681.length,
      gap: arg396?.gap ?? 2,
    },
    layout: {
      apertureIds: local681.map((arg417) => arg417.id),
      bays: local691,
      leaves: local692,
      previewOnly: local691.some((arg418) => arg418.previewOnly),
      note: local694.join(" "),
    },
  };
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
  export_f as f,
  export_g as g,
};
