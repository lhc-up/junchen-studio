// 模块：machining-accessories
// 职责：加工配件数据（全牙螺杆、配套型材、螺钉规格）
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { j as hardwareGeometry_j } from "../features/hardware-geometry.js";
import {
  ab as geometryCore_ab,
  db as geometryCore_db,
  eb as geometryCore_eb,
  ma as geometryCore_ma,
  na as geometryCore_na,
  oa as geometryCore_oa,
  qa as geometryCore_qa,
} from "../geometry/geometry-core.js";
import * as THREE from "three";
var toVector3 = (arg1) => new THREE.Vector3(...arg1),
  isActiveMachiningPlanConnection = (arg2, arg3) =>
    arg3.purpose === "machining-plan" &&
    arg2.entities.some(
      (arg4) => arg4.id === arg3.srcEntityId && !arg4.hidden,
    ) &&
    arg2.entities.some(
      (arg5) => arg5.id === arg3.dstEntityId && !arg5.hidden,
    ) &&
    !arg3.connectorEntityIds?.length;
function listSpecifiedHardwareRequirements(doc) {
  let local1 = new Map();
  for (let local2 of doc.connections || [])
    if (isActiveMachiningPlanConnection(doc, local2))
      for (let local3 of local2.specifiedHardware || []) {
        if (
          !["screw", "clip"].includes(local3.role) ||
          !Number.isInteger(local3.quantity) ||
          local3.quantity <= 0
        )
          continue;
        let local4 = [
          local3.role,
          local3.standard,
          local3.thread,
          local3.lengthMm,
          local3.sku,
        ].join("|");
        (local1.has(local4) ||
          local1.set(local4, {
            role: local3.role,
            standard: local3.standard || "",
            thread: local3.thread || "",
            lengthMm: local3.lengthMm || null,
            sku: local3.sku || "",
            quantity: 0,
          }),
          (local1.get(local4).quantity += local3.quantity));
      }
  return [...local1.values()];
}
async function normalizeOpposedStudSpecifications(doc_2, context, catalog) {
  let local5 = doc_2.connections.slice(),
    local6 = new Map(local5.map((arg10, arg11) => [arg10.id, arg11])),
    local7 = {
      ...doc_2,
      connections: local5,
      entities: doc_2.entities.map((arg12) =>
        arg12.hidden
          ? {
              ...arg12,
              hidden: false,
            }
          : arg12,
      ),
    },
    local8 = 0;
  for (let local9 of doc_2.assemblyNodes) {
    if (local9.kind !== "opposed-stud") continue;
    let local10 = local6.get(local9.primaryConnectionId),
      local11 = local5[local10],
      local12 = local11?.specifiedHardware?.[0];
    if (
      local11?.specification?.series !== "2020" ||
      local12?.thread !== "M6" ||
      local12.lengthMm !== 50 ||
      local12.sku ||
      local12.catalogId ||
      geometryCore_eb(local7, local11, context).state !== "valid"
    )
      continue;
    local5[local10] = {
      ...local11,
      specifiedHardware: [
        {
          ...local12,
          lengthMm: geometryCore_ab("2020"),
        },
      ],
    };
    let local13 = await planMachiningAccessories(local7, context, catalog);
    local13.instances.some(
      (arg13) => arg13.id === "planned:" + local9.id + ":stud",
    ) && hardwareGeometry_j(local7, local9, context, local13).state === "valid"
      ? local8++
      : (local5[local10] = local11);
  }
  return (local8 && (doc_2.connections = local5), local8);
}
function findFastenerCatalogId(arg14, arg15, arg16) {
  let fn4 = (arg17, arg18) =>
    arg18?.standard?.replace(/\s+/g, " ").trim() === arg14.standard &&
    arg18.size_code === arg14.thread &&
    arg18.length === arg14.lengthMm &&
    arg16?.items?.some(
      (arg19) =>
        arg19.sku === arg17 && arg19.mesh && arg19.category === "FSNR_SCREW",
    );
  if (
    arg14.catalogId &&
    fn4(arg14.sku, arg15?.fasteners?.[arg14.sku]) &&
    arg16.items.some(
      (arg20) => arg20.id === arg14.catalogId && arg20.sku === arg14.sku,
    )
  )
    return arg14.catalogId;
  let local14 = Object.entries(arg15?.fasteners || {}).find(([arg21, arg22]) =>
    fn4(arg21, arg22),
  )?.[0];
  return (
    arg16?.items?.find(
      (arg23) =>
        arg23.sku === local14 && arg23.mesh && arg23.category === "FSNR_SCREW",
    )?.id || null
  );
}
async function planMachiningAccessories(arg24, arg25, arg26) {
  let local15 = [],
    local16 = {},
    local17 = [],
    local18 = new Map(arg24.entities.map((arg27) => [arg27.id, arg27]));
  for (let local19 of arg24.connections || []) {
    if (local19.purpose !== "machining-plan") continue;
    if (local19.kind === "opposed-stud") {
      let local41 = (arg24.assemblyNodes || []).find(
        (arg28) => arg28.id === local19.assemblyNodeId,
      );
      if (local41?.primaryConnectionId !== local19.id) continue;
      let local42 = local41.memberConnectionIds.map((arg29) =>
          (arg24.connections || []).find((arg30) => arg30.id === arg29),
        ),
        local43 = geometryCore_eb(arg24, local19, arg25);
      if (local43.state !== "valid") {
        local17.push({
          recordId: local19.id,
          reason: local43.reason,
        });
        continue;
      }
      if (local41.profileIds.some((arg31) => local18.get(arg31)?.hidden))
        continue;
      let local44 = local42.map((arg32) => {
          let local51 = local18.get(arg32.srcEntityId),
            local52 = new THREE.Quaternion(...local51.quaternion),
            local53 = arg32.srcAnchor.localPoint;
          return toVector3([
            local53[0],
            local53[1],
            (arg32.srcAnchor.end ? local51.length : 0) + local53[2],
          ])
            .applyQuaternion(local52)
            .add(toVector3(local51.position));
        }),
        local45 = local19.specifiedHardware[0],
        local46 = local45.lengthMm,
        local47 = local44[1].clone().sub(local44[0]).normalize();
      if (!Number.isFinite(local47.x)) {
        local17.push({
          recordId: local19.id,
          reason: "全牙螺杆共轴位置无效",
        });
        continue;
      }
      let local48 = geometryCore_na(local45.thread, local46),
        local49 = local44[0].clone().add(local44[1]).multiplyScalar(0.5),
        local50 = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          local47,
        );
      ((local16[local48.id] = local48),
        local15.push({
          id: "planned:" + local41.id + ":stud",
          type: "component",
          componentId: local48.id,
          position: local49.addScaledVector(local47, -local46 / 2).toArray(),
          quaternion: local50.toArray(),
          connectionId: local19.id,
          assemblyNodeId: local41.id,
          role: "stud",
          illustrative: false,
          hidden: false,
        }));
      continue;
    }
    let local20 = local18.get(local19.srcEntityId),
      local21 = local18.get(local19.dstEntityId);
    if (
      !local20 ||
      !local21 ||
      !arg24.definitions[local20.componentId] ||
      !arg24.definitions[local21.componentId]
    ) {
      local17.push({
        recordId: local19.id,
        reason: "加工配套型材引用缺失",
      });
      continue;
    }
    if (local20.hidden || local21.hidden || local19.connectorEntityIds?.length)
      continue;
    let local22 = geometryCore_db(arg24, local19, arg25);
    if (local22.state !== "valid") {
      local17.push({
        recordId: local19.id,
        reason: local22.reason,
      });
      continue;
    }
    let local23 = local19.machining?.find(
        (arg33) => arg33.geometryEffect === "cut",
      ),
      local24 = local19.specifiedHardware?.find(
        (arg34) => arg34.role === "screw",
      );
    if (
      !local23 ||
      !local24 ||
      !["DIN 912", "ISO 7380-1"].includes(local24.standard) ||
      !["M6", "M8"].includes(local24.thread) ||
      !Number.isFinite(local24.lengthMm)
    ) {
      local17.push({
        recordId: local19.id,
        reason: "加工配套螺钉规格或定位孔缺失",
      });
      continue;
    }
    let local25 = new THREE.Quaternion(...local20.quaternion),
      local26 = new THREE.Quaternion(...local21.quaternion),
      local27 = toVector3([
        local19.srcAnchor.localPoint[0],
        local19.srcAnchor.localPoint[1],
        (local19.srcAnchor.end ? local20.length : 0) +
          local19.srcAnchor.localPoint[2],
      ])
        .applyQuaternion(local25)
        .add(toVector3(local20.position)),
      local28 = new THREE.Vector3(
        0,
        0,
        local19.srcAnchor.end ? -1 : 1,
      ).applyQuaternion(local25),
      local29 = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        local28,
      ),
      local30,
      local31 = findFastenerCatalogId(local24, arg25, arg26);
    if (local31)
      try {
        let local54 = await arg26.load(local31);
        if (
          Math.abs(local54.bounds.max[2] - local24.lengthMm) > 0.05 ||
          local54.bounds.min[2] >= 0
        )
          throw Error("目录螺钉头下基准与长度不符");
        local30 = local54;
      } catch (local55) {
        local17.push({
          recordId: local19.id,
          reason: "目录螺钉网格不可用，改用标准参数模型：" + local55.message,
        });
      }
    (local30 ||
      (local30 = geometryCore_qa(
        local24.standard,
        local24.thread,
        local24.lengthMm,
      )),
      (local16[local30.id] = local30));
    let local32 =
        local19.kind === "counterbore-tap"
          ? toVector3(local23.localOrigin)
              .addScaledVector(
                toVector3(local23.localAxis),
                local23.parameters?.secondDepth || 0,
              )
              .applyQuaternion(local26)
              .add(toVector3(local21.position))
          : local27,
      local33 =
        local19.kind === "counterbore-tap"
          ? new THREE.Quaternion().setFromUnitVectors(
              new THREE.Vector3(0, 0, 1),
              toVector3(local23.localAxis).applyQuaternion(local26),
            )
          : local29;
    if (
      (local15.push({
        id: "planned:" + local19.id + ":screw",
        type: "component",
        componentId: local30.id,
        position: local32.toArray(),
        quaternion: local33.toArray(),
        connectionId: local19.id,
        role: "screw",
        illustrative: local19.kind === "spring-clip",
        hidden: false,
      }),
      local19.kind !== "spring-clip")
    )
      continue;
    let local34 = local19.specifiedHardware.find(
        (arg35) => arg35.role === "clip",
      ),
      local35 = Object.keys(geometryCore_ma).find(
        (arg36) => geometryCore_ma[arg36].springSku === local34?.sku,
      );
    if (!local35) {
      local17.push({
        recordId: local19.id,
        reason: "弹性扣件规格缺失",
      });
      continue;
    }
    let local36 = geometryCore_oa(local35),
      local37 = new THREE.Vector3(0, 0, 1).applyQuaternion(local26),
      local38 = local28,
      local39 = local38.clone().cross(local37).normalize();
    local37.copy(local39).cross(local38).normalize();
    let local40 = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(local37, local39, local38),
    );
    ((local16[local36.id] = local36),
      local15.push({
        id: "planned:" + local19.id + ":clip",
        type: "component",
        componentId: local36.id,
        position: local27.toArray(),
        quaternion: local40.toArray(),
        connectionId: local19.id,
        role: "clip",
        illustrative: true,
        hidden: false,
      }));
  }
  return {
    instances: local15,
    definitions: local16,
    issues: local17,
  };
}
export {
  listSpecifiedHardwareRequirements,
  normalizeOpposedStudSpecifications,
  planMachiningAccessories,
};
