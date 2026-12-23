import {
  A as chunk_womnmx6q_A,
  B as chunk_womnmx6q_B,
  Wb as chunk_womnmx6q_Wb,
  Za as chunk_womnmx6q_Za,
  b as chunk_womnmx6q_b,
  c as chunk_womnmx6q_c,
  d as chunk_womnmx6q_d,
  db as chunk_womnmx6q_db,
  e as chunk_womnmx6q_e,
  f as chunk_womnmx6q_f,
  g as chunk_womnmx6q_g,
  h as chunk_womnmx6q_h,
  jb as chunk_womnmx6q_jb,
  kb as chunk_womnmx6q_kb,
  lb as chunk_womnmx6q_lb,
  ma as chunk_womnmx6q_ma,
  mb as chunk_womnmx6q_mb,
  q as chunk_womnmx6q_q,
  r as chunk_womnmx6q_r,
  s as chunk_womnmx6q_s,
  t as chunk_womnmx6q_t,
  u as chunk_womnmx6q_u,
  x as chunk_womnmx6q_x,
} from "./chunk-WOMNMX6Q.js";
import * as THREE from "three";
var value1 = 0.1,
  value2 = 0.05,
  fn1 = (arg1) => Math.round(arg1 * 100) / 100;
function export_i(arg2, arg3, arg4, arg5, arg6, arg7) {
  let local1 = Math.max(0, -arg4.bounds.min[2]);
  if (!(arg7 > 0 && local1 > 0 && arg5 > 0 && arg6 > 0))
    return {
      intervals: [],
      reason: "槽深、平板或螺钉头尺寸无效",
    };
  let local2 = chunk_womnmx6q_r(arg2, arg3, 0.5),
    local3 = Math.ceil(arg7 / value1),
    local4 = Array.from(
      {
        length: local3,
      },
      (arg8, arg9) => fn1((arg9 + 1) * value1),
    ).find(
      (arg10) =>
        arg10 < arg7 && chunk_womnmx6q_r(arg2, arg3, arg10) >= arg5 - value2,
    );
  if (!Number.isFinite(local4))
    return {
      intervals: [],
      reason: "目标实际槽腔从未扩到 OB 板宽 " + arg5 + " mm",
      mouthWidthMm: local2,
    };
  if (local2 !== null && arg5 <= local2 + value2)
    return {
      intervals: [],
      reason: "OB 板宽不足以在目标槽唇背面形成承压跨越",
      mouthWidthMm: local2,
      lipDepthMm: local4,
    };
  let local5 = local4 + arg6,
    local6 = arg7 - local1;
  if (local5 > local6 + value2)
    return {
      intervals: [],
      reason:
        "槽唇背面深度 " +
        fn1(local4) +
        " mm + 板厚 " +
        arg6 +
        " mm + 头高 " +
        fn1(local1) +
        " mm 超出实际槽深 " +
        fn1(arg7) +
        " mm",
      mouthWidthMm: local2,
      lipDepthMm: local4,
    };
  let local7 = Array.from(
      {
        length: Math.max(2, Math.ceil(local1 / value1)),
      },
      (arg11, arg12) =>
        -local1 +
        ((arg12 + 0.5) * local1) / Math.max(2, Math.ceil(local1 / value1)),
    ),
    local8 = Array.from(
      {
        length: Math.max(2, Math.ceil(arg6 / value1)),
      },
      (arg13, arg14) =>
        ((arg14 + 0.5) * arg6) / Math.max(2, Math.ceil(arg6 / value1)),
    ),
    local9 = [];
  for (let local11 = local5; local11 <= local6 + 0.000001; local11 += value1) {
    let local12 = true;
    for (let local13 of local7) {
      let local14 = chunk_womnmx6q_s(arg4, local13),
        local15 = chunk_womnmx6q_r(arg2, arg3, local11 - local13);
      if (
        local14 === null ||
        local15 === null ||
        local15 + value2 < 2 * local14
      ) {
        local12 = false;
        break;
      }
    }
    if (local12) {
      for (let local16 of local8) {
        let local17 = chunk_womnmx6q_r(arg2, arg3, local11 - local16);
        if (local17 === null || local17 + value2 < arg5) {
          local12 = false;
          break;
        }
      }
      local12 && local9.push(fn1(local11));
    }
  }
  let local10 = [];
  for (let local18 of local9) {
    let local19 = local10.at(-1);
    local19 && local18 - local19[1] <= value1 + 0.00001
      ? (local19[1] = local18)
      : local10.push([local18, local18]);
  }
  return {
    intervals: local10,
    preferredMm: local10[0]?.[0] ?? null,
    lipDepthMm: fn1(local4),
    mouthWidthMm: local2,
    headHeightMm: local1,
    plateWidthMm: arg5,
    plateThicknessMm: arg6,
    reason: local10.length
      ? null
      : "实际半圆头各高度截面或平板与槽腔相撞，无可证明的有限落座位置",
  };
}
import * as THREE_2 from "three";
import * as THREE_3 from "three";
var value3 = 0.05,
  fn2 = (arg15) => new THREE_3.Vector3(...arg15),
  fn3 = (arg16) =>
    new THREE_3.Matrix4().compose(
      fn2(arg16.position),
      new THREE_3.Quaternion(...arg16.quaternion),
      new THREE_3.Vector3(...(arg16.scale || [1, 1, 1])),
    ),
  fn4 = (arg17, arg18) => {
    let local20 = arg17.definitions[arg18.componentId];
    if (!local20?.bounds) return null;
    let local21 = fn3(arg18);
    return (
      local20.kind === "profile" &&
        local21.multiply(
          new THREE_3.Matrix4().makeScale(
            1,
            1,
            arg18.length / local20.meshData.baseLength,
          ),
        ),
      new THREE_3.Box3(
        fn2(local20.bounds.min),
        fn2(local20.bounds.max),
      ).applyMatrix4(local21)
    );
  },
  fn5 = (arg19, arg20, arg21) => Math.max(arg20, Math.min(arg21, arg19));
function fn6(arg22, arg23, arg24, arg25) {
  let local22 = arg23.clone().sub(arg22),
    local23 = arg25.clone().sub(arg24),
    local24 = arg22.clone().sub(arg24),
    local25 = local22.dot(local22),
    local26 = local22.dot(local23),
    local27 = local23.dot(local23),
    local28 = local22.dot(local24),
    local29 = local23.dot(local24),
    local30 = local25 * local27 - local26 * local26,
    local31 =
      local30 < 1e-10
        ? 0
        : fn5((local26 * local29 - local27 * local28) / local30, 0, 1),
    local32 = fn5((local26 * local31 + local29) / local27, 0, 1);
  return (
    (local31 = fn5((local26 * local32 - local28) / local25, 0, 1)),
    (local32 = fn5((local26 * local31 + local29) / local27, 0, 1)),
    arg22
      .clone()
      .addScaledVector(local22, local31)
      .distanceTo(arg24.clone().addScaledVector(local23, local32))
  );
}
function fn7(arg26, arg27, arg28, arg29) {
  let local33 = (arg27.hardware || []).find((arg30) => arg30.role === "screw");
  if (!local33) return [];
  let local34 = arg29.get(local33.entityId),
    local35 = arg26.definitions[local34?.componentId];
  if (!local34 || !local35?.bounds) return [];
  let local36 =
      arg27.kind === "counterbore-tap"
        ? arg28.fasteners?.[local33.sku]?.length
        : arg27.specification?.screwLengthMm,
    local37 =
      arg27.kind === "counterbore-tap"
        ? arg28.fasteners?.[local33.sku]?.diameter
        : arg27.specification?.screwDiameterMm;
  if (!(local36 > 0 && local37 > 0)) return [];
  let local38 = fn3(local34),
    fn59 = (arg31) => new THREE_3.Vector3(0, 0, arg31).applyMatrix4(local38),
    local39 = Math.max(local35.bounds.size[0], local35.bounds.size[1]) / 2;
  return [
    {
      recordId: arg27.id,
      entityId: local34.id,
      kind: "shaft",
      a: fn59(0.1),
      b: fn59(local36),
      radius: local37 / 2,
    },
    {
      recordId: arg27.id,
      entityId: local34.id,
      kind: "head",
      a: fn59(local35.bounds.min[2]),
      b: fn59(0),
      radius: local39,
    },
  ];
}
function export_j(arg32, arg33, arg34, arg35 = null) {
  let local40 = new Map(arg32.entities.map((arg36) => [arg36.id, arg36])),
    local41 = arg33.memberConnectionIds.map((arg37) =>
      arg32.connections.find((arg38) => arg38.id === arg37),
    );
  if (local41.some((arg39) => !arg39))
    return {
      state: "invalid",
      reason: "全牙螺杆节点成员缺失",
    };
  let local42 = local41.map((arg40) => {
      let local52 = local40.get(arg40.srcEntityId),
        local53 = arg40.srcAnchor.localPoint,
        local54 = (arg40.srcAnchor.end ? local52.length : 0) + local53[2];
      return new THREE_3.Vector3(local53[0], local53[1], local54)
        .applyQuaternion(new THREE_3.Quaternion(...local52.quaternion))
        .add(fn2(local52.position));
    }),
    local43 = local42[1].clone().sub(local42[0]).normalize(),
    local44 = local41.find((arg41) => arg41.id === arg33.primaryConnectionId),
    local45 = local44?.specifiedHardware?.[0],
    local46 = local45?.lengthMm,
    local47 = local45?.thread === "M6" ? 6 : local45?.thread === "M8" ? 8 : 0;
  if (
    !local47 ||
    !Number.isFinite(local46) ||
    local46 <= 0 ||
    !Number.isFinite(local43.x)
  )
    return {
      state: "invalid",
      reason: "全牙螺杆轴线或规格无效",
    };
  let local48 = local42[0].clone().add(local42[1]).multiplyScalar(0.5),
    local49 = {
      a: local48.clone().addScaledVector(local43, -local46 / 2),
      b: local48.clone().addScaledVector(local43, local46 / 2),
      radius: local47 / 2,
    };
  for (let local55 of arg32.connections.filter(
    (arg42) => arg42.purpose !== "machining-plan",
  ))
    for (let local56 of fn7(arg32, local55, arg34, local40))
      if (
        fn6(local49.a, local49.b, local56.a, local56.b) <
        local49.radius + local56.radius - value3
      )
        return {
          state: "invalid",
          reason: "全牙螺杆与既有安装螺钉实体相交",
          obstacleId: local56.entityId,
        };
  let local50 = new Set(arg33.profileIds);
  for (let local57 of arg32.entities.filter(
    (arg43) =>
      arg32.definitions[arg43.componentId]?.kind === "profile" &&
      !local50.has(arg43.id),
  )) {
    let local58 = fn11(arg32, local57);
    try {
      if (fn12(local49, local58))
        return {
          state: "invalid",
          reason: "全牙螺杆与第四根型材实体相交",
          obstacleId: local57.id,
        };
    } finally {
      for (let local59 of local58)
        (local59.geometry.dispose(), local59.material.dispose());
    }
  }
  let local51 = new THREE_3.Box3()
    .setFromPoints([local49.a, local49.b])
    .expandByScalar(local49.radius);
  for (let local60 of arg32.entities.filter(
    (arg44) =>
      arg44.type === "component" &&
      arg32.definitions[arg44.componentId]?.kind !== "profile",
  )) {
    let local61 = arg32.definitions[local60.componentId];
    if (!local61?.bounds)
      return {
        state: "needs-review",
        reason: "其他实体配件缺少可核验外形，螺杆干涉未知",
        obstacleId: local60.id,
      };
    if (
      local51.intersectsBox(
        new THREE_3.Box3(
          fn2(local61.bounds.min),
          fn2(local61.bounds.max),
        ).applyMatrix4(fn3(local60)),
      )
    )
      return {
        state: "needs-review",
        reason: "全牙螺杆接近其他实体配件，需核实实际外形",
        obstacleId: local60.id,
      };
  }
  for (let local62 of arg32.entities.filter(
    (arg45) => arg45.type === "panel" || arg45.type === "face",
  )) {
    let local63 =
      local62.type === "panel"
        ? new THREE_3.Box3(new THREE_3.Vector3(), fn2(local62.size))
        : new THREE_3.Box3()
            .setFromPoints(
              local62.polygon.map(
                ([arg46, arg47]) => new THREE_3.Vector3(arg46, arg47, 0),
              ),
            )
            .expandByPoint(new THREE_3.Vector3(0, 0, local62.depth));
    if (local51.intersectsBox(local63.applyMatrix4(fn3(local62))))
      return {
        state: "needs-review",
        reason: "全牙螺杆接近板件占用空间，需核实实际外形",
        obstacleId: local62.id,
      };
  }
  for (let local64 of arg35?.instances || []) {
    if (local64.assemblyNodeId === arg33.id) continue;
    let local65 = arg35.definitions[local64.componentId];
    if (!local65?.bounds)
      return {
        state: "needs-review",
        reason: "邻近计划五金缺少可核验外形，螺杆干涉未知",
        obstacleId: local64.id,
      };
    if (local64.role === "screw" || local64.role === "stud") {
      let local66 = arg32.connections
          .find((arg48) => arg48.id === local64.connectionId)
          ?.specifiedHardware?.find((arg49) => arg49.role === "screw"),
        local67 = fn3(local64),
        fn60 = (arg50) =>
          new THREE_3.Vector3(0, 0, arg50).applyMatrix4(local67),
        local68 =
          Number(
            (local66?.thread || local65.thread)?.match(/^M(\d+)/)?.[1] || 0,
          ) / 2,
        local69 = local66?.lengthMm || local65.lengthMm;
      if (!(local68 > 0 && local69 > 0))
        return {
          state: "needs-review",
          reason: "邻梁计划螺钉缺少可核验螺纹尺寸，螺杆干涉未知",
          obstacleId: local64.id,
        };
      if (
        fn6(local49.a, local49.b, fn60(0), fn60(local69)) <
        local49.radius + local68 - value3
      )
        return {
          state: "invalid",
          reason: "全牙螺杆与邻梁计划螺钉实体相交",
          obstacleId: local64.id,
        };
    } else {
      if (
        local64.role === "clip" &&
        local51.intersectsBox(
          new THREE_3.Box3(
            fn2(local65.bounds.min),
            fn2(local65.bounds.max),
          ).applyMatrix4(fn3(local64)),
        )
      )
        return {
          state: "needs-review",
          reason: "全牙螺杆与邻梁弹性扣件包络接近，需核实实物",
          obstacleId: local64.id,
        };
    }
  }
  return {
    state: "valid",
    reason: "已检查现有型材与可建模五金",
  };
}
function fn8(arg51) {
  let local70 = arg51.b.clone().sub(arg51.a).normalize(),
    local71 = new THREE_3.Vector3(1, 0, 0);
  (Math.abs(local70.dot(local71)) > 0.9 && local71.set(0, 1, 0),
    local71.addScaledVector(local70, -local71.dot(local70)).normalize());
  let local72 = new THREE_3.Vector3()
      .crossVectors(local70, local71)
      .normalize(),
    local73 = 24,
    local74 = arg51.radius / Math.cos(Math.PI / local73),
    local75 = [],
    local76 = [],
    local77 = [local70];
  for (let local78 = 0; local78 < local73; local78++) {
    let local79 = (2 * Math.PI * local78) / local73,
      local80 = local71
        .clone()
        .multiplyScalar(Math.cos(local79))
        .addScaledVector(local72, Math.sin(local79));
    local75.push(
      arg51.a.clone().addScaledVector(local80, local74),
      arg51.b.clone().addScaledVector(local80, local74),
    );
    let local81 = local79 + Math.PI / local73;
    local76.push(
      local71
        .clone()
        .multiplyScalar(Math.cos(local81))
        .addScaledVector(local72, Math.sin(local81)),
    );
  }
  for (let local82 = 0; local82 < local73; local82++)
    local77.push(
      local75[2 * ((local82 + 1) % local73)]
        .clone()
        .sub(local75[2 * local82])
        .normalize(),
    );
  return {
    vertices: local75,
    faceNormals: [local70, ...local76],
    edges: local77,
  };
}
function fn9(arg52, arg53, arg54) {
  for (let local83 of arg54) {
    if (local83.lengthSq() < 1e-12) continue;
    local83.normalize();
    let local84 = 1 / 0,
      local85 = -1 / 0,
      local86 = 1 / 0,
      local87 = -1 / 0;
    for (let local88 of arg52) {
      let local89 = local88.dot(local83);
      ((local84 = Math.min(local84, local89)),
        (local85 = Math.max(local85, local89)));
    }
    for (let local90 of arg53) {
      let local91 = local90.dot(local83);
      ((local86 = Math.min(local86, local91)),
        (local87 = Math.max(local87, local91)));
    }
    if (local85 < local86 - value3 || local87 < local84 - value3) return true;
  }
  return false;
}
function fn10(arg55, arg56) {
  let local92 = [...arg55.faceNormals, ...arg56.faceNormals];
  for (let local93 of arg55.edges)
    for (let local94 of arg56.edges)
      local92.push(new THREE_3.Vector3().crossVectors(local93, local94));
  return !fn9(arg55.vertices, arg56.vertices, local92);
}
function fn11(arg57, arg58) {
  let local95 = arg57.definitions[arg58.componentId],
    local96 = local95?.meshData;
  if (!local96?.parts?.length) return [];
  let local97 = fn3(arg58),
    local98 = arg58.length / local96.baseLength;
  return local96.parts.map((arg59) => {
    let local99 = new THREE_3.BufferGeometry(),
      local100 = new Float32Array(arg59.positions);
    for (let local102 = 2; local102 < local100.length; local102 += 3)
      local100[local102] *= local98;
    (local99.setAttribute("position", new THREE_3.BufferAttribute(local100, 3)),
      local99.setIndex(arg59.indices),
      local99.computeBoundingSphere());
    let local101 = new THREE_3.Mesh(
      local99,
      new THREE_3.MeshBasicMaterial({
        side: THREE_3.DoubleSide,
      }),
    );
    return (
      (local101.matrixAutoUpdate = false),
      local101.matrix.copy(local97),
      local101.matrixWorld.copy(local97),
      local101
    );
  });
}
function fn12(arg60, arg61) {
  let local103 = arg60.b.clone().sub(arg60.a);
  if (local103.length() < 0.000001) return false;
  let local104 = fn8(arg60),
    local105 = new THREE_3.Triangle(),
    local106 = new THREE_3.Vector3(),
    local107 = new THREE_3.Box3()
      .setFromPoints([arg60.a, arg60.b])
      .expandByScalar(arg60.radius);
  for (let local108 of arg61) {
    let local109 = local108.geometry,
      local110 = local109.getAttribute("position"),
      local111 = local109.getIndex(),
      local112 = local111 ? local111.count / 3 : local110.count / 3;
    for (let local113 = 0; local113 < local112; local113++) {
      let local114 = local111 ? local111.getX(local113 * 3) : local113 * 3,
        local115 = local111
          ? local111.getX(local113 * 3 + 1)
          : local113 * 3 + 1,
        local116 = local111
          ? local111.getX(local113 * 3 + 2)
          : local113 * 3 + 2;
      if (
        (local105.a
          .fromBufferAttribute(local110, local114)
          .applyMatrix4(local108.matrixWorld),
        local105.b
          .fromBufferAttribute(local110, local115)
          .applyMatrix4(local108.matrixWorld),
        local105.c
          .fromBufferAttribute(local110, local116)
          .applyMatrix4(local108.matrixWorld),
        !new THREE_3.Box3()
          .setFromPoints([local105.a, local105.b, local105.c])
          .intersectsBox(local107))
      )
        continue;
      let local117 = [local105.a, local105.b, local105.c],
        local118 = local105.getNormal(new THREE_3.Vector3()),
        local119 = [
          local105.b.clone().sub(local105.a),
          local105.c.clone().sub(local105.b),
          local105.a.clone().sub(local105.c),
        ],
        local120 = [...local104.faceNormals, local118];
      for (let local121 of local104.edges)
        for (let local122 of local119)
          local120.push(new THREE_3.Vector3().crossVectors(local121, local122));
      if (!fn9(local104.vertices, local117, local120)) return true;
    }
  }
  for (let local123 of [0.25, 0.5, 0.75]) {
    local106.copy(arg60.a).addScaledVector(local103, local123);
    let local124 = new THREE_3.Raycaster(
        local106,
        new THREE_3.Vector3(0.371, 0.557, 0.743).normalize(),
        0.00001,
        1000000,
      ),
      local125 = arg61
        .flatMap((arg62) =>
          local124.intersectObject(arg62, false).map((arg63) => arg63.distance),
        )
        .sort((arg64, arg65) => arg64 - arg65);
    if (
      local125.filter(
        (arg66, arg67) => arg67 === 0 || arg66 - local125[arg67 - 1] > 0.0001,
      ).length %
        2 ===
      1
    )
      return true;
  }
  return false;
}
function export_k(arg68, arg69, arg70) {
  let local126 = new Map(arg68.entities.map((arg71) => [arg71.id, arg71])),
    local127 = arg69.flatMap((arg72) => fn7(arg68, arg72, arg70, local126)),
    local128 = [],
    fn61 = (arg73) => {
      local128.length < 1000 && local128.push(arg73);
    };
  for (let local133 = 0; local133 < local127.length; local133++)
    for (let local134 = local133 + 1; local134 < local127.length; local134++) {
      let local135 = local127[local133],
        local136 = local127[local134];
      local135.recordId !== local136.recordId &&
        new THREE_3.Box3()
          .setFromPoints([local135.a, local135.b])
          .expandByScalar(local135.radius)
          .intersectsBox(
            new THREE_3.Box3()
              .setFromPoints([local136.a, local136.b])
              .expandByScalar(local136.radius),
          ) &&
        fn10(fn8(local135), fn8(local136)) &&
        fn61({
          reason: "相邻连接螺钉实体相交",
          connectionIds: [local135.recordId, local136.recordId],
        });
    }
  let local129 = arg68.entities.filter(
      (arg74) => arg68.definitions[arg74.componentId]?.kind === "profile",
    ),
    local130 = new Set(local127.map((arg75) => arg75.entityId)),
    local131 = arg68.entities.filter(
      (arg76) =>
        arg76.type === "component" &&
        arg68.definitions[arg76.componentId]?.kind !== "profile" &&
        !local130.has(arg76.id),
    ),
    local132 = new Map();
  try {
    for (let local137 of local127) {
      let local138 = arg69.find((arg77) => arg77.id === local137.recordId);
      for (let local140 of local129)
        local140.id === local138.srcEntityId ||
          local140.id === local138.dstEntityId ||
          (local132.has(local140.id) ||
            local132.set(local140.id, fn11(arg68, local140)),
          fn12(local137, local132.get(local140.id)) &&
            fn61({
              reason: "连接螺钉与第三根型材实体相交",
              connectionIds: [local138.id],
              obstacleId: local140.id,
            }));
      let local139 = new THREE_3.Box3()
        .setFromPoints([local137.a, local137.b])
        .expandByScalar(local137.radius);
      for (let local141 of local131) {
        if (
          local138.connectorEntityIds.includes(local141.id) ||
          local141.id === local137.entityId
        )
          continue;
        let local142 = arg68.definitions[local141.componentId]?.bounds;
        if (!local142) continue;
        let local143 = new THREE_3.Box3(
          fn2(local142.min),
          fn2(local142.max),
        ).applyMatrix4(fn3(local141));
        local139.intersectsBox(local143) &&
          fn61({
            severity: "needs-review",
            reason: "连接螺钉与其他零件包络相交，需核实真实外形",
            connectionIds: [local138.id],
            obstacleId: local141.id,
          });
      }
      for (let local144 of arg68.entities.filter(
        (arg78) => arg78.type === "panel",
      )) {
        let local145 = new THREE_3.Box3(
          new THREE_3.Vector3(),
          fn2(local144.size),
        ).applyMatrix4(fn3(local144));
        local139.intersectsBox(local145) &&
          fn61({
            reason: "连接螺钉与板件占用空间相交",
            connectionIds: [local138.id],
            obstacleId: local144.id,
          });
      }
    }
    for (let local146 of arg69.filter(
      (arg79) => arg79.kind === "spring-clip",
    )) {
      let local147 = local146.hardware?.find(
          (arg80) => arg80.role === "clip",
        )?.entityId,
        local148 = local126.get(local147),
        local149 = local148 && fn4(arg68, local148);
      if (local149)
        for (let local150 of arg68.entities) {
          if (
            local150.id === local146.srcEntityId ||
            local150.id === local146.dstEntityId ||
            local146.connectorEntityIds.includes(local150.id)
          )
            continue;
          let local151 = fn4(arg68, local150);
          local151 &&
            local149.intersectsBox(local151) &&
            fn61({
              severity: "needs-review",
              reason: "OB 卷耳近似包络与第三杆或其他零件重合，需核实实物轮廓",
              connectionIds: [local146.id],
              obstacleId: local150.id,
            });
        }
    }
    return local128.length
      ? {
          state: local128.some((arg81) => arg81.severity !== "needs-review")
            ? "invalid"
            : "needs-review",
          reason: local128[0].reason,
          connectionIds: [
            ...new Set(local128.flatMap((arg82) => arg82.connectionIds)),
          ],
          issues: local128,
        }
      : {
          state: "valid",
          reason: "实际螺钉与其他型材、螺钉无穿插",
          issues: [],
        };
  } finally {
    for (let local152 of local132.values())
      for (let local153 of local152)
        (local153.geometry.dispose(), local153.material.dispose());
  }
}
function fn13(arg83, arg84, arg85, arg86, arg87 = new Set()) {
  let local154 = {
      a: fn2(arg84),
      b: fn2(arg85),
      radius: arg86,
    },
    local155 = new THREE_3.Box3()
      .setFromPoints([local154.a, local154.b])
      .expandByScalar(arg86);
  for (let local156 of arg83.entities) {
    if (arg87.has(local156.id)) continue;
    let local157 = arg83.definitions[local156.componentId];
    if (local157?.kind === "profile") {
      let local158 = fn11(arg83, local156);
      try {
        if (fn12(local154, local158))
          return {
            state: "blocked",
            reason: "扳手直线通道被其他型材实体阻挡",
            obstacleId: local156.id,
          };
      } finally {
        for (let local159 of local158)
          (local159.geometry.dispose(), local159.material.dispose());
      }
    } else {
      if (local156.type === "component" && local157?.bounds) {
        if (
          local155.intersectsBox(
            new THREE_3.Box3(
              fn2(local157.bounds.min),
              fn2(local157.bounds.max),
            ).applyMatrix4(fn3(local156)),
          )
        )
          return {
            state: "needs-review",
            reason: "扳手通道接近其它零件，需要核实实际轮廓",
            obstacleId: local156.id,
          };
      } else {
        if (
          local156.type === "panel" &&
          local155.intersectsBox(
            new THREE_3.Box3(
              new THREE_3.Vector3(),
              fn2(local156.size),
            ).applyMatrix4(fn3(local156)),
          )
        )
          return {
            state: "blocked",
            reason: "扳手通道被板件阻挡",
            obstacleId: local156.id,
          };
      }
    }
  }
  return {
    state: "passed",
  };
}
var fn14 = (arg88) => new THREE_2.Vector3(...arg88),
  fn15 = (arg89) =>
    new THREE_2.Matrix4().compose(
      fn14(arg89.position),
      new THREE_2.Quaternion(...arg89.quaternion),
      new THREE_2.Vector3(...(arg89.scale || [1, 1, 1])),
    ),
  fn16 = (arg90, arg91) =>
    fn14(arg91)
      .applyQuaternion(new THREE_2.Quaternion(...arg90.quaternion))
      .add(fn14(arg90.position));
function fn17(arg92, arg93) {
  if (arg92.type === "panel")
    return new THREE_2.Box3(
      new THREE_2.Vector3(),
      fn14(arg92.size),
    ).applyMatrix4(fn15(arg92));
  if (!arg93?.bounds) return null;
  let local160 = fn15(arg92);
  return (
    arg93.kind === "profile" &&
      local160.multiply(
        new THREE_2.Matrix4().makeScale(
          1,
          1,
          arg92.length / arg93.meshData.baseLength,
        ),
      ),
    new THREE_2.Box3(
      fn14(arg93.bounds.min),
      fn14(arg93.bounds.max),
    ).applyMatrix4(local160)
  );
}
function fn18(arg94, arg95) {
  return (
    arg94.min.x < arg95.max.x - 0.05 &&
    arg94.max.x > arg95.min.x + 0.05 &&
    arg94.min.y < arg95.max.y - 0.05 &&
    arg94.max.y > arg95.min.y + 0.05 &&
    arg94.min.z < arg95.max.z - 0.05 &&
    arg94.max.z > arg95.min.z + 0.05
  );
}
function export_l(arg96, arg97, arg98) {
  let local161 = new Map(arg96.entities.map((arg99) => [arg99.id, arg99])),
    local162 = arg97.memberConnectionIds.map((arg100) =>
      (arg96.connections || []).find((arg101) => arg101.id === arg100),
    ),
    local163 = local162.find((arg102) => arg102?.kind === "spring-clip");
  if (local162.some((arg103) => !arg103) || !local163 || local162.length < 2)
    return {
      state: "invalid",
      reason: "混合装配节点缺少弹性扣件或相邻连接",
    };
  let local164 = local161.get(local163.srcEntityId),
    local165 = local161.get(local163.dstEntityId),
    local166 = arg96.definitions[local164?.componentId],
    local167 = arg96.definitions[local165?.componentId],
    local168 = arg98.profiles[local167?.abstractId],
    local169 = local168?.slots.find(
      (arg104) => arg104.key === local163.specification?.farSlotKey,
    ),
    local170 = local168?.slots.find(
      (arg105) => arg105.key === local163.dstAnchor.slotKey,
    );
  if (
    !local164 ||
    !local165 ||
    !local166 ||
    !local167 ||
    !local169 ||
    !local170
  )
    return {
      state: "invalid",
      reason: "装配路径的型材或目标槽已缺失",
    };
  let local171 = new Set(local162.map((arg106) => arg106.srcEntityId));
  for (let local190 of arg96.connections || [])
    if (
      !arg97.memberConnectionIds.includes(local190.id) &&
      (local171.has(local190.srcEntityId) || local171.has(local190.dstEntityId))
    )
      return {
        state: "needs-review",
        reason: "待滑入梁还连着节点外已装关系，不能假定可拆开滑动",
      };
  let local172 = fn16(local164, [
      local163.srcAnchor.localPoint[0],
      local163.srcAnchor.localPoint[1],
      (local163.srcAnchor.end ? local164.length : 0) +
        local163.srcAnchor.localPoint[2],
    ]),
    local173 = fn14([0, 0, 1]).applyQuaternion(
      new THREE_2.Quaternion(...local165.quaternion),
    ),
    local174 = fn16(local165, local170.localPoint),
    local175 = local172.clone().sub(local174).dot(local173),
    local176 = local163.specification.springDimensions.outerWidthMm / 2;
  if (local175 < local176 || local175 > local165.length - local176)
    return {
      state: "invalid",
      reason: "OB 弹片接头靠近槽端，无法保持有限槽内支承",
    };
  let local177 = new Set(
      local162
        .filter((arg107) => arg107 !== local163)
        .flatMap((arg108) => [
          arg108.srcEntityId,
          ...arg108.connectorEntityIds,
        ]),
    ),
    local178 = new Set([
      local164.id,
      local165.id,
      ...local163.connectorEntityIds,
      ...local177,
    ]),
    local179 = arg96.entities.filter((arg109) => !local178.has(arg109.id)),
    local180 = [
      local164,
      ...local163.connectorEntityIds
        .map((arg110) => local161.get(arg110))
        .filter(Boolean),
    ],
    local181 = local180.map((arg111) =>
      fn17(arg111, arg96.definitions[arg111.componentId]),
    );
  if (local181.some((arg112) => !arg112))
    return {
      state: "invalid",
      reason: "预装梁或紧固件没有可检查的实体包围盒",
    };
  let local182 = null,
    local183 = null;
  for (let [local191, local192] of [
    ["A", -local176],
    ["B", local165.length + local176],
  ]) {
    let local193 = Math.abs(local192 - local175);
    if (Math.ceil(local193 / Math.max(5, Math.min(20, local176))) > 256) {
      local182 = "目标槽路径过长，超过有限扫掠检查上限";
      continue;
    }
    let local194 = local173.clone().multiplyScalar(local192 - local175),
      local195 = local181.map((arg113) =>
        arg113.clone().union(arg113.clone().translate(local194)),
      ),
      local196 = false;
    for (let local197 of local179) {
      let local198 = fn17(local197, arg96.definitions[local197.componentId]);
      if (local198 && local195.some((arg114) => fn18(arg114, local198))) {
        ((local196 = true),
          (local182 =
            "从 " +
            local191 +
            " 端滑入时，预装梁或紧固件的连续扫掠包络与 " +
            (local197.partNumber || local197.name || local197.id) +
            " 重合，需核实实际通道"));
        break;
      }
    }
    if (!local196) {
      local183 = local191;
      break;
    }
  }
  if (!local183)
    return {
      state: "needs-review",
      reason: local182 || "目标槽两端均无可证明的直线滑入路径",
    };
  let local184 = local175,
    local185 = fn16(local165, [
      local169.localPoint[0],
      local169.localPoint[1],
      local184,
    ]).addScaledVector(
      fn14(local169.localAxis).applyQuaternion(
        new THREE_2.Quaternion(...local165.quaternion),
      ),
      30,
    ),
    local186 = fn16(local165, [
      local170.localPoint[0],
      local170.localPoint[1],
      local184,
    ]),
    local187 =
      (local163.specification.screwDiameterMm === 6 ? 4 : 5) / Math.sqrt(3) +
      0.1,
    local188 = fn13(
      arg96,
      local185.toArray(),
      local186.toArray(),
      local187,
      local178,
    );
  if (local188.state !== "passed")
    return {
      state: local188.state === "blocked" ? "invalid" : "needs-review",
      reason: local188.reason,
      obstacleId: local188.obstacleId,
      entryEnd: local183,
    };
  let local189 = local162.filter((arg115) => arg115 !== local163);
  for (let [local199, local200] of local189.entries()) {
    let local201 = local161.get(local200.srcEntityId),
      local202 = local161.get(local200.dstEntityId),
      local203 =
        arg98.profiles[arg96.definitions[local202?.componentId]?.abstractId],
      local204 = local203?.slots.find(
        (arg116) => arg116.key === local200.specification?.farSlotKey,
      ),
      local205 = local203?.slots.find(
        (arg117) => arg117.key === local200.dstAnchor?.slotKey,
      );
    if (!local201 || !local202 || !local204 || !local205)
      return {
        state: "invalid",
        reason: "后装梁缺少端孔、接收槽或背侧工具入口",
      };
    let local206 = new Set(
        local189
          .slice(local199 + 1)
          .flatMap((arg118) => [
            arg118.srcEntityId,
            ...arg118.connectorEntityIds,
          ]),
      ),
      local207 = new Set([
        local202.id,
        local201.id,
        ...local200.connectorEntityIds,
        ...local206,
      ]),
      local208 = fn17(local201, arg96.definitions[local201.componentId]);
    if (!local208)
      return {
        state: "invalid",
        reason: "后装梁没有可检查的实体包围盒",
      };
    let local209 = fn14([
        0,
        0,
        local200.srcAnchor.end ? -1 : 1,
      ]).applyQuaternion(new THREE_2.Quaternion(...local201.quaternion)),
      local210 = local209.multiplyScalar(
        local201.length +
          Math.max(
            ...arg96.definitions[local201.componentId].bounds.size.slice(0, 2),
          ),
      ),
      local211 = local208.clone().union(local208.clone().translate(local210));
    for (let local235 of arg96.entities) {
      if (local207.has(local235.id)) continue;
      let local236 = fn17(local235, arg96.definitions[local235.componentId]);
      if (local236 && fn18(local211, local236))
        return {
          state: "needs-review",
          reason:
            "后装梁 " +
            (local201.partNumber || local201.name || local201.id) +
            " 的有限轴向入位包络与 " +
            (local235.partNumber || local235.name || local235.id) +
            " 重合，需核实装配顺序",
          obstacleId: local235.id,
        };
    }
    let local212 = local161.get(
        local200.hardware?.find((arg119) => arg119.role === "screw")?.entityId,
      ),
      local213 = arg96.definitions[local212?.componentId],
      local214 =
        arg98.fasteners?.[
          local200.hardware?.find((arg120) => arg120.role === "screw")?.sku
        ]?.length,
      local215 = Math.max(0, -(local213?.bounds?.min?.[2] ?? 0)),
      local216 = local213?.bounds
        ? Math.max(...local213.bounds.size.slice(0, 2)) / 2
        : 0;
    if (!local212 || !(local214 > 0 && local216 > 0))
      return {
        state: "needs-review",
        reason: "后装螺钉缺少真实实体头部与长度，无法验证插入扫掠",
      };
    let local217 = fn16(local201, [
        local200.srcAnchor.localPoint[0],
        local200.srcAnchor.localPoint[1],
        (local200.srcAnchor.end ? local201.length : 0) +
          local200.srcAnchor.localPoint[2],
      ]),
      local218 = fn14([0, 0, 1]).applyQuaternion(
        new THREE_2.Quaternion(...local202.quaternion),
      ),
      local219 = fn16(local202, local205.localPoint),
      local220 = local217.clone().sub(local219).dot(local218),
      local221 = fn16(local202, [
        local204.localPoint[0],
        local204.localPoint[1],
        local220,
      ]),
      local222 = fn16(local202, [
        local205.localPoint[0],
        local205.localPoint[1],
        local220,
      ]),
      local223 = fn14([0, 0, 1]).applyQuaternion(
        new THREE_2.Quaternion(...local212.quaternion),
      ),
      local224 = fn14(local204.localAxis).applyQuaternion(
        new THREE_2.Quaternion(...local202.quaternion),
      ),
      local225 = fn14(local212.position),
      local226 = local225.clone().addScaledVector(local223, local214),
      local227 = local226.clone().sub(local221).dot(local223) + 0.1,
      local228 = Math.max(30, local227 + local215),
      local229 = local221.clone().addScaledVector(local224, local228),
      local230 = (local200.specification?.clearanceDiameterMm || 0) / 2;
    if (local224.dot(local223) > -0.999 || local227 <= 0)
      return {
        state: "needs-review",
        reason: "后装螺钉轴线与背侧真实入口不一致",
      };
    if (!(local230 > 0))
      return {
        state: "needs-review",
        reason: "后装螺钉缺少可验证的工具或通孔直径",
      };
    let local231 = fn13(
      arg96,
      local229.toArray(),
      local222.toArray(),
      local230,
      local207,
    );
    if (local231.state !== "passed")
      return {
        state: local231.state === "blocked" ? "invalid" : "needs-review",
        reason: "后装螺钉背侧工具通道：" + local231.reason,
        obstacleId: local231.obstacleId,
      };
    let local232 = local225.clone().addScaledVector(local223, -local227),
      local233 = local232.clone().addScaledVector(local223, -local215),
      local234 = fn13(
        arg96,
        local233.toArray(),
        local225.toArray(),
        local216,
        local207,
      );
    if (local234.state !== "passed")
      return {
        state: "needs-review",
        reason:
          "后装螺钉真实头径的有限插入扫掠与其它实体接近：" + local234.reason,
        obstacleId: local234.obstacleId,
      };
  }
  return {
    state: "valid",
    reason: "按先装弹扣、先紧后装邻梁顺序，滑入与扳手直线通道通过",
    entryEnd: local183,
    localZ: local184,
  };
}
import * as THREE_4 from "three";
var fn19 = (arg121) => new THREE_4.Vector3(...arg121),
  fn20 = (arg122) => new THREE_4.Quaternion(...arg122.quaternion),
  fn21 = (arg123, arg124) =>
    fn19(arg124).applyQuaternion(fn20(arg123)).add(fn19(arg123.position)),
  fn22 = (arg125) => ({
    state: "invalid",
    reason: arg125,
  }),
  fn23 = (arg126, arg127) =>
    Object.keys(chunk_womnmx6q_b).find(
      (arg128) =>
        arg127?.profiles?.[arg126?.abstractId]?.profileGroup ===
        "T" + arg128.slice(0, 2) + "M",
    ),
  fn24 = (arg129, arg130, arg131 = 0.05) => Math.abs(arg129 - arg130) <= arg131;
function fn25(arg132, arg133, arg134, arg135, arg136) {
  let local237 = arg132.definitions[arg134.componentId],
    local238 = arg132.definitions[arg135.componentId],
    local239 = fn23(local237, arg133);
  if (
    [arg134, arg135].some((arg137) =>
      arg137.scale?.some(
        (arg138) => !Number.isFinite(arg138) || Math.abs(arg138 - 1) > 0.000001,
      ),
    )
  )
    return {
      rows: [],
      reason: "型材存在非单位缩放，槽位和零件几何无法核验",
    };
  if (!local239 || fn23(local238, arg133) !== local239)
    return {
      rows: [],
      reason: "源型材与目标型材不是同系列 2020 / 3030 / 4040",
    };
  let local240 = chunk_womnmx6q_b[local239],
    local241 = arg133?.profiles[local237.abstractId],
    local242 = arg133?.profiles[local238.abstractId];
  if (!local241 || !local242)
    return {
      rows: [],
      reason: "当前型材缺少可核验的真实目录槽",
    };
  let local243 = chunk_womnmx6q_u(
    arg134,
    local237,
    arg135,
    local238,
    arg136,
    5,
  );
  if (local243?.state !== "valid" || local243.gap > 0.001)
    return {
      rows: [],
      reason: local243?.reason || "型材端面未贴合目标槽面",
    };
  let local244 = fn19([0, 0, 1]).applyQuaternion(fn20(arg135)),
    local245 = fn19([0, 0, arg136 ? 1 : -1]).applyQuaternion(fn20(arg134)),
    local246 = [];
  for (let local247 of local241.slots.filter(
    (arg139) => arg139.connectable && arg139.profileAttachable,
  )) {
    let local248 = fn19(local247.localAxis).applyQuaternion(fn20(arg134));
    if (Math.abs(local248.dot(local244)) < 0.999) continue;
    let local249 = fn19(local247.localPoint)
        .addScaledVector(fn19(local247.localAxis), -local240.boreDepth)
        .toArray(),
      local250 = fn21(arg134, [
        local249[0],
        local249[1],
        arg136 ? arg134.length : 0,
      ]),
      local251 = local242.slots
        .filter(
          (arg140) =>
            arg140.connectable &&
            arg140.profileAttachable &&
            fn19(arg140.localAxis).applyQuaternion(fn20(arg135)).dot(local245) <
              -0.999,
        )
        .find((arg141) => {
          let local258 = fn21(arg135, arg141.localPoint),
            local259 = local250.clone().sub(local258).dot(local244),
            local260 = local250
              .clone()
              .sub(local258)
              .addScaledVector(local244, -local259);
          return (
            local259 >= -0.05 &&
            local259 <= arg135.length + 0.05 &&
            local260.length() < 0.05
          );
        });
    if (!local251) continue;
    let local252 = chunk_womnmx6q_c(local239),
      local253 = fn19(local247.localAxis).negate(),
      local254 = fn19([0, 0, arg136 ? 1 : -1]),
      local255 = local253.clone().cross(local254),
      local256 = new THREE_4.Matrix4().makeBasis(local255, local253, local254);
    local256.setPosition(0, 0, 0);
    let local257 = local250
      .clone()
      .sub(fn21(arg135, local251.localPoint))
      .dot(local244);
    local257 < -0.05 ||
      local257 > arg135.length + 0.05 ||
      local246.push({
        series: local239,
        sourceSlot: local247,
        targetSlot: local251,
        localPoint: local249,
        station: local257,
        ...local252,
        localMatrix: local256.toArray(),
        end: arg136,
      });
  }
  return local246.length !== 2 ||
    fn19(local246[0].sourceSlot.localAxis).dot(
      fn19(local246[1].sourceSlot.localAxis),
    ) > -0.999
    ? {
        rows: [],
        reason: "源型材没有对应目标长轴的对向双槽",
      }
    : local246[0].targetSlot.key !== local246[1].targetSlot.key ||
        Math.abs(local246[0].station - local246[1].station) < 0.05
      ? {
          rows: [],
          reason: "两套连接件未落在目标同一有限槽的不同站位",
        }
      : {
          rows: local246,
          reason: "",
        };
}
function fn26(arg142, arg143, arg144, arg145 = true) {
  let local261 = arg142.entities.find(
      (arg146) => arg146.id === arg143.srcEntityId,
    ),
    local262 = arg142.entities.find(
      (arg147) => arg147.id === arg143.dstEntityId,
    ),
    local263 = arg142.entities.find(
      (arg148) => arg148.id === arg143.connectorEntityIds?.[0],
    );
  if (
    !local261 ||
    !local262 ||
    !local263 ||
    arg143.connectorEntityIds.length !== 1
  )
    return fn22("滑块套装或型材缺失");
  let local264 = arg142.definitions[local263.componentId],
    local265 = arg143.specification?.series;
  if (
    !chunk_womnmx6q_b[local265] ||
    !local264?.id?.startsWith("user-slider-kit-" + local265 + "-g") ||
    local264.meshData?.parts?.length !== (local265 === "2020" ? 4 : 5) ||
    local264.meshHash !== "slider-v2-" + chunk_womnmx6q_d(local264.meshData) ||
    local263.connectionId !== arg143.id ||
    local263.connectionRole !== "slider-kit"
  )
    return fn22("滑块套装定义或安装归属失配");
  let local266 = fn25(arg142, arg144, local261, local262, arg143.srcAnchor.end),
    local267 = local266.rows.find(
      (arg149) =>
        arg149.sourceSlot.key === arg143.srcAnchor.slotKey &&
        arg149.targetSlot.key === arg143.dstAnchor.slotKey,
    );
  if (!local267) return fn22(local266.reason || "滑块槽位或几何条件失配");
  let local268 = arg143.specification.policy === "reference-placement-v1",
    local269 = arg143.srcAnchor.localPoint;
  if (
    (arg143.specification.policy && !local268) ||
    !Array.isArray(local269) ||
    local269.length !== 3 ||
    local269.some((arg150) => !Number.isFinite(arg150)) ||
    arg143.srcAnchor.holeKey ||
    arg143.dstAnchor.localPoint.some(
      (arg151, arg152) => !fn24(arg151, local267.targetSlot.localPoint[arg152]),
    ) ||
    arg143.machining?.length ||
    arg143.placement.localMatrix.some(
      (arg153, arg154) => !fn24(arg153, local267.localMatrix[arg154], 0.0001),
    )
  )
    return fn22("保存的滑块锚点或参考姿态无效");
  let local270 = fn19(local269).sub(fn19(local267.sourceSlot.localPoint)),
    local271 = fn19(local267.sourceSlot.localAxis),
    local272 = local270
      .clone()
      .addScaledVector(local271, -local270.dot(local271)),
    local273 = fn21(local261, [
      local269[0],
      local269[1],
      (local267.end ? local261.length : 0) + local269[2],
    ]),
    local274 = fn19([0, 0, 1]).applyQuaternion(fn20(local262)),
    local275 = fn21(local262, local267.targetSlot.localPoint),
    local276 = local273.clone().sub(local275).dot(local274),
    local277 = local273
      .clone()
      .sub(local275)
      .addScaledVector(local274, -local276);
  if (
    local272.length() > 0.05 ||
    Math.abs(local269[2]) > 0.05 ||
    local277.length() > 0.05 ||
    local276 < -0.05 ||
    local276 > local262.length + 0.05 ||
    (local268 && fn19(local269).distanceTo(fn19(local267.localPoint)) > 0.05)
  )
    return fn22("保存的滑块锚点不在真实槽线");
  let local278 = new THREE_4.Matrix4()
      .compose(
        fn19(local261.position),
        fn20(local261),
        new THREE_4.Vector3(1, 1, 1),
      )
      .multiply(
        new THREE_4.Matrix4().makeTranslation(
          local269[0],
          local269[1],
          (local267.end ? local261.length : 0) + local269[2],
        ),
      )
      .multiply(new THREE_4.Matrix4().fromArray(local267.localMatrix)),
    local279 = new THREE_4.Vector3(),
    local280 = new THREE_4.Quaternion(),
    local281 = new THREE_4.Vector3();
  if (
    (local278.decompose(local279, local280, local281),
    local279.distanceTo(fn19(local263.position)) > 0.05 ||
      1 - Math.abs(local280.dot(fn20(local263))) > 0.00001 ||
      local263.scale?.some((arg155) => Math.abs(arg155 - 1) > 0.00001))
  )
    return fn22("滑块套装姿态与源侧槽失配");
  let local282 = arg142.connections.filter(
    (arg156) =>
      arg156.kind === "slider-connector" &&
      arg156.srcEntityId === local261.id &&
      arg156.dstEntityId === local262.id &&
      arg156.srcAnchor.end === arg143.srcAnchor.end,
  );
  if (
    local282.length !== 2 ||
    new Set(local282.map((arg157) => arg157.srcAnchor.slotKey)).size !== 2
  )
    return fn22("同一接头未完整安装两套滑块");
  if (arg145) {
    let local283 = local282.find((arg158) => arg158.id !== arg143.id),
      local284 = fn26(arg142, local283, arg144, false);
    if (local284.state !== "valid")
      return fn22("同接头另一套失配：" + local284.reason);
  }
  return arg142.connections.some(
    (arg159) =>
      arg159.id !== arg143.id &&
      arg159.kind === "slider-connector" &&
      arg159.srcEntityId === local261.id &&
      arg159.srcAnchor.end === arg143.srcAnchor.end &&
      arg159.srcAnchor.slotKey === arg143.srcAnchor.slotKey &&
      arg159.dstEntityId === local262.id &&
      arg159.dstAnchor.slotKey === arg143.dstAnchor.slotKey,
  )
    ? fn22("同一源槽和目标槽被重复登记")
    : {
        state: "valid",
        reason: "参考装配已定位；以实际发货型材和配件为准",
      };
}
function export_m(arg160, arg161, arg162) {
  let local285 = new Set(arg162),
    local286 = arg161.entities.filter(
      (arg163) =>
        local285.has(arg163.id) &&
        !arg163.hidden &&
        !arg163.locked &&
        arg161.definitions[arg163.componentId]?.kind === "profile",
    ),
    local287 = [],
    local288 = [],
    local289 = [],
    local290 = new Set();
  if (local286.length < 2)
    return {
      kind: "slider-connector",
      installable: local287,
      skipped: [
        {
          reason: "请至少选择两根未锁定的可见型材",
        },
      ],
      existing: local289,
      _state: arg161,
    };
  for (let local291 of local286)
    for (let local292 of local286)
      if (local291.id !== local292.id)
        for (let local293 of [0, 1]) {
          let local294 = fn25(
            arg161,
            arg160.connectionRecipes,
            local291,
            local292,
            local293,
          );
          if (!local294.rows.length) {
            chunk_womnmx6q_u(
              local291,
              arg161.definitions[local291.componentId],
              local292,
              arg161.definitions[local292.componentId],
              local293,
              5,
            )?.state === "valid" &&
              local288.push({
                srcId: local291.id,
                dstId: local292.id,
                reason: local294.reason,
              });
            continue;
          }
          let local295 = local291.id + "|" + local293,
            local296 = (arg161.connections || []).filter(
              (arg164) =>
                arg164.srcEntityId === local291.id &&
                arg164.srcAnchor?.end === local293,
            ),
            local297 = local296.filter(
              (arg165) =>
                arg165.kind === "slider-connector" &&
                arg165.dstEntityId === local292.id,
            );
          if (
            local297.length === 2 &&
            local297.every(
              (arg166) =>
                fn26(arg161, arg166, arg160.connectionRecipes).state ===
                "valid",
            )
          ) {
            local289.push({
              srcId: local291.id,
              dstId: local292.id,
              reason: "该连接端已有两套有效滑块",
            });
            continue;
          }
          if (local296.length || local290.has(local295)) {
            local288.push({
              srcId: local291.id,
              dstId: local292.id,
              reason: "该源端已有连接件占用或安装计划，请先处理旧连接",
            });
            continue;
          }
          (local290.add(local295),
            local287.push({
              srcId: local291.id,
              dstId: local292.id,
              end: local293,
              series: local294.rows[0].series,
              rows: local294.rows,
              description:
                (local291.partNumber || local291.name || local291.id) +
                " → " +
                (local292.partNumber || local292.name || local292.id) +
                " · 2 套 " +
                local294.rows[0].series +
                " 滑块",
            }));
        }
  return {
    kind: "slider-connector",
    installable: local287,
    skipped: local288,
    existing: local289,
    _state: arg161,
  };
}
async function export_n(
  arg167,
  arg168,
  { canCommit: arg169 = () => true } = {},
) {
  if (arg168._state !== arg167.doc.state)
    throw Error("模型已变化，请重新核对滑块安装");
  let local298 = arg167.doc.state,
    local299 = [],
    local300 = [],
    local301 = {};
  for (let local303 of arg168.installable) {
    let local304 = local298.entities.find(
        (arg170) => arg170.id === local303.srcId,
      ),
      local305 = local298.entities.find(
        (arg171) => arg171.id === local303.dstId,
      ),
      local306 = fn25(
        local298,
        arg167.connectionRecipes,
        local304,
        local305,
        local303.end,
      );
    if (
      local306.rows.length !== 2 ||
      local306.rows.some(
        (arg172, arg173) =>
          arg172.sourceSlot.key !== local303.rows[arg173].sourceSlot.key ||
          arg172.targetSlot.key !== local303.rows[arg173].targetSlot.key,
      )
    )
      throw Error("安装位置已失配");
    for (let local307 of local306.rows) {
      let local308 = await chunk_womnmx6q_e(local303.series, {
        grubExtensionMm: local307.grubExtensionMm,
        nutStartMm: local307.nutStartMm,
      });
      local301[local308.id] = local308;
      let local309 = crypto.randomUUID(),
        local310 = {
          id: local309,
          kind: "slider-connector",
          srcEntityId: local304.id,
          dstEntityId: local305.id,
          srcAnchor: {
            end: local303.end,
            slotKey: local307.sourceSlot.key,
            localPoint: local307.localPoint,
            localAxis: [0, 0, local303.end ? 1 : -1],
          },
          dstAnchor: {
            slotKey: local307.targetSlot.key,
            faceKey: String(local307.targetSlot.faceIndex),
            localPoint: local307.targetSlot.localPoint,
            localNormal: local307.targetSlot.localAxis,
          },
          catalog: {
            vendor: local308.vendor,
            abstractId: local308.abstractId,
            sku: local308.sku,
            sourceHash: local308.sourceHash,
          },
          placement: {
            code: "SLIDER",
            localMatrix: local307.localMatrix,
          },
          connectorEntityIds: [],
          hardware: [],
          specification: {
            policy: "reference-placement-v1",
            series: local303.series,
            stationMm: local307.station,
            visualAssumptions: local308.visualAssumptions,
          },
          machining: [],
        },
        local311 = new THREE_4.Matrix4()
          .compose(
            fn19(local304.position),
            fn20(local304),
            new THREE_4.Vector3(1, 1, 1),
          )
          .multiply(
            new THREE_4.Matrix4().makeTranslation(
              local307.localPoint[0],
              local307.localPoint[1],
              local303.end ? local304.length : 0,
            ),
          )
          .multiply(new THREE_4.Matrix4().fromArray(local307.localMatrix)),
        local312 = new THREE_4.Vector3(),
        local313 = new THREE_4.Quaternion(),
        local314 = new THREE_4.Vector3();
      local311.decompose(local312, local313, local314);
      let local315 = chunk_womnmx6q_Wb("component", {
        name: local308.name,
        componentId: local308.id,
        position: local312.toArray(),
        quaternion: local313.toArray(),
        connectionId: local309,
        connectionRole: "slider-kit",
      });
      (local310.connectorEntityIds.push(local315.id),
        local299.push(local310),
        local300.push(local315));
    }
  }
  let local302 = {
    ...local298,
    entities: [...local298.entities, ...local300],
    connections: [...local298.connections, ...local299],
    definitions: {
      ...local298.definitions,
      ...local301,
    },
  };
  for (let local316 of local299) {
    let local317 = fn26(local302, local316, arg167.connectionRecipes);
    if (local317.state !== "valid")
      throw Error("滑块预检失败：" + local317.reason);
  }
  if (!arg169()) throw Error("滑块安装会话已关闭，未提交");
  if (arg168._state !== arg167.doc.state) throw Error("模型在安装期间发生变化");
  return (
    arg167.doc.transact("批量安装滑块连接件", (arg174) => {
      (Object.assign(arg174.definitions, local301),
        arg174.entities.push(...local300),
        arg174.connections.push(...local299));
    }),
    {
      installed: local299.length,
      skipped: arg168.skipped,
    }
  );
}
import * as THREE_5 from "three";
var fn27 = (arg175) => new THREE_5.Vector3(...arg175),
  fn28 = (arg176) => new THREE_5.Quaternion(...arg176.quaternion),
  fn29 = (arg177, arg178) =>
    fn27(arg178).applyQuaternion(fn28(arg177)).add(fn27(arg177.position)),
  fn30 = (arg179, arg180, arg181 = 0.05) => Math.abs(arg179 - arg180) <= arg181,
  fn31 = (arg182) => ({
    state: "invalid",
    reason: arg182,
  }),
  fn32 = (arg183, arg184) => {
    if (arg183?.kind !== "profile") return null;
    let local318 = arg184?.profiles?.[arg183?.abstractId]?.profileGroup;
    if (local318 === "T20M") return "2020";
    if (local318 === "T30M") return "3030";
    if (local318 === "T40M") return "4040";
    let local319 = arg183.bounds?.size
        ?.slice(0, 2)
        ?.sort((arg185, arg186) => arg185 - arg186),
      local320 = String(arg183.abstractId || "");
    for (let local321 of [20, 30, 40])
      if (
        new RegExp(
          "^PROF" +
            local321 +
            "-|\\b" +
            local321 +
            "(?:" +
            local321 +
            "|" +
            local321 * 2 +
            "|" +
            local321 * 3 +
            "|" +
            local321 * 4 +
            ")\\b",
          "i",
        ).test(local320) &&
        local319 &&
        fn30(local319[0], local321, 0.15) &&
        [1, 2, 3, 4].some((arg187) => fn30(local319[1], local321 * arg187, 0.2))
      )
        return "" + local321 + local321;
    return null;
  },
  fn33 = (arg188) =>
    Object.keys(chunk_womnmx6q_f).find(
      (arg189) => chunk_womnmx6q_f[arg189].profileSeries === arg188,
    ),
  fn34 = (arg190, arg191, arg192, arg193) =>
    arg190 + "|" + arg191.key + "|" + arg192.key + "|" + arg193,
  fn35 = (arg194, arg195, arg196, arg197, arg198, arg199) =>
    "inner|" +
    arg194 +
    "|" +
    arg195 +
    "|" +
    arg196.key +
    "|" +
    arg197.key +
    "|" +
    arg198 +
    "|" +
    Math.round(arg199 * 100) / 100,
  fn36 = (arg200, arg201) => {
    let local322 = new THREE_5.Matrix4()
        .compose(
          fn27(arg200.position),
          fn28(arg200),
          new THREE_5.Vector3(1, 1, 1),
        )
        .multiply(
          new THREE_5.Matrix4().makeTranslation(
            arg201.localPoint[0],
            arg201.localPoint[1],
            (arg201.end ? arg200.length : 0) + arg201.localPoint[2],
          ),
        )
        .multiply(new THREE_5.Matrix4().fromArray(arg201.localMatrix)),
      local323 = new THREE_5.Vector3(),
      local324 = new THREE_5.Quaternion(),
      local325 = new THREE_5.Vector3();
    return (
      local322.decompose(local323, local324, local325),
      {
        position: local323.toArray(),
        quaternion: local324.toArray(),
      }
    );
  },
  fn37 = (arg202) =>
    new THREE_5.Matrix4().compose(
      fn27(arg202.position),
      fn28(arg202),
      new THREE_5.Vector3(...(arg202.scale || [1, 1, 1])),
    );
function fn38(arg203, arg204) {
  let local326 = arg203.definitions[arg204.componentId],
    local327,
    local328;
  if (local326?.kind === "profile")
    ((local327 = [local326.bounds.min[0], local326.bounds.min[1], 0]),
      (local328 = [
        local326.bounds.max[0],
        local326.bounds.max[1],
        arg204.length,
      ]));
  else {
    if (local326?.bounds)
      ((local327 = local326.bounds.min), (local328 = local326.bounds.max));
    else {
      if (arg204.type === "panel" && arg204.size?.length === 3)
        ((local327 = [0, 0, 0]), (local328 = arg204.size));
      else {
        if (arg204.type === "face" && arg204.polygon?.length)
          ((local327 = [
            Math.min(...arg204.polygon.map((arg205) => arg205[0])),
            Math.min(...arg204.polygon.map((arg206) => arg206[1])),
            0,
          ]),
            (local328 = [
              Math.max(...arg204.polygon.map((arg207) => arg207[0])),
              Math.max(...arg204.polygon.map((arg208) => arg208[1])),
              arg204.depth,
            ]));
        else return null;
      }
    }
  }
  return new THREE_5.Box3(fn27(local327), fn27(local328)).applyMatrix4(
    fn37(arg204),
  );
}
function fn39(arg209, arg210) {
  let local329 = chunk_womnmx6q_f[arg209],
    local330 = local329.widthMm / 2,
    local331 = local329.armMm,
    local332 = local329.baseThicknessMm,
    local333 = local329.sideThicknessMm,
    local334 = local329.threadMm / 2,
    local335 = local334 * 1.7,
    local336 = local329.displayWasherOuterMm / 2,
    local337 = local332 + 1.5 + local329.threadMm * 0.65,
    local338 = local332 + 1.5 - local329.boltLengthMm;
  return [
    [
      [-local330, 0, 0],
      [local330, local331, local332],
    ],
    [
      [-local330, 0, 0],
      [local330, local332, local331],
    ],
    [
      [-local330, local332, local332],
      [-local330 + local333, local331, local331],
    ],
    [
      [local330 - local333, local332, local332],
      [local330, local331, local331],
    ],
    [
      [-local335, local331 / 2 - local335, local338],
      [local335, local331 / 2 + local335, local337],
    ],
    [
      [-local335, local338, local331 / 2 - local335],
      [local335, local337, local331 / 2 + local335],
    ],
    [
      [-(local329.threadMm + 5) / 2, local331 / 2 - 4, -4.5],
      [(local329.threadMm + 5) / 2, local331 / 2 + 4, -1.5],
    ],
    [
      [-(local329.threadMm + 5) / 2, -4.5, local331 / 2 - 4],
      [(local329.threadMm + 5) / 2, -1.5, local331 / 2 + 4],
    ],
    [
      [-local336, local331 / 2 - local336, local332],
      [local336, local331 / 2 + local336, local332 + 1.5],
    ],
    [
      [-local336, local332, local331 / 2 - local336],
      [local336, local332 + 1.5, local331 / 2 + local336],
    ],
  ].map(([arg211, arg212]) =>
    new THREE_5.Box3(fn27(arg211), fn27(arg212)).applyMatrix4(arg210),
  );
}
var fn40 = (arg213, arg214) => fn39(arg214.code, fn37(fn36(arg213, arg214))),
  fn41 = (arg215, arg216) =>
    [0, 1, 2].every(
      (arg217) =>
        Math.min(
          arg215.max.getComponent(arg217),
          arg216.max.getComponent(arg217),
        ) -
          Math.max(
            arg215.min.getComponent(arg217),
            arg216.min.getComponent(arg217),
          ) >
        0.05,
    ),
  value4 = new WeakMap();
function fn42(arg218, arg219) {
  if (
    arg218?.meshData?.format !== "alu-display-mesh" ||
    !Array.isArray(arg218.meshData.parts) ||
    !arg218.meshData.parts.length
  )
    return null;
  let local339 = fn37(arg219),
    local340 = [];
  for (let local341 of arg218.meshData.parts) {
    let local342 = local341.positions;
    if (!Array.isArray(local342) || !local342.length || local342.length % 3)
      return null;
    let local343 = Object.isFrozen(local342) ? value4.get(local342) : null;
    if (!local343) {
      let local344 = [1 / 0, 1 / 0, 1 / 0],
        local345 = [-1 / 0, -1 / 0, -1 / 0];
      for (let local346 = 0; local346 < local342.length; local346++) {
        let local347 = local342[local346],
          local348 = local346 % 3;
        if (!Number.isFinite(local347)) return null;
        ((local344[local348] = Math.min(local344[local348], local347)),
          (local345[local348] = Math.max(local345[local348], local347)));
      }
      ((local343 = new THREE_5.Box3(fn27(local344), fn27(local345))),
        Object.isFrozen(local342) && value4.set(local342, local343));
    }
    local340.push(local343.clone().applyMatrix4(local339));
  }
  return local340;
}
function fn43(arg220, arg221, arg222, arg223, arg224 = [], arg225 = new Set()) {
  let local349 = fn40(arg221, arg223);
  for (let local350 of arg220.entities) {
    if (
      local350.id === arg221.id ||
      local350.id === arg222.id ||
      arg225.has(local350.id)
    )
      continue;
    let local351 = arg220.definitions[local350.componentId],
      local352 = local351?.cornerBracketProductCode
        ? fn39(local351.cornerBracketProductCode, fn37(local350))
        : fn38(arg220, local350);
    if (!local352) {
      if (
        local350.type === "component" ||
        local350.type === "panel" ||
        local350.type === "face"
      )
        return (
          "第三实体 " +
          (local350.partNumber || local350.name || local350.id) +
          " 缺少可核验边界"
        );
      continue;
    }
    if (local351?.localFloorSku && !Array.isArray(local352)) {
      if (!local349.some((arg226) => fn41(arg226, local352))) continue;
      let local353 = fn42(local351, local350);
      if (
        local353 &&
        !local349.some((arg227) =>
          local353.some((arg228) => fn41(arg227, arg228)),
        )
      )
        continue;
    }
    if (
      local349.some((arg229) =>
        (Array.isArray(local352) ? local352 : [local352]).some((arg230) =>
          fn41(arg229, arg230),
        ),
      )
    )
      return (
        (local351?.cornerBracketProductCode ? "已有角码" : "第三实体") +
        " " +
        (local350.partNumber || local350.name || local350.id) +
        " 与角码占位相交"
      );
  }
  return arg224.some((arg231) =>
    local349.some((arg232) =>
      arg231.boxes.some((arg233) => fn41(arg232, arg233)),
    ),
  )
    ? "拟安装的另一套角码与此侧位相交"
    : "";
}
function fn44(arg234, arg235, arg236, arg237, arg238) {
  if (!arg236 || !arg237 || ![0, 1].includes(arg238))
    return {
      rows: [],
      reason: "角码连接型材或端面缺失",
    };
  let local354 = arg234.definitions[arg236.componentId],
    local355 = arg234.definitions[arg237.componentId],
    local356 = fn32(local354, arg235),
    local357 = fn33(local356),
    local358 = chunk_womnmx6q_f[local357];
  if (arg236.hidden || arg237.hidden || arg236.locked || arg237.locked)
    return {
      rows: [],
      reason: "型材被隐藏或锁定",
    };
  if (
    [arg236, arg237].some((arg239) =>
      arg239.scale?.some(
        (arg240) => !Number.isFinite(arg240) || Math.abs(arg240 - 1) > 0.000001,
      ),
    )
  )
    return {
      rows: [],
      reason: "型材存在非单位缩放，无法核验角码槽位",
    };
  if (!local356 || fn32(local355, arg235) !== local356 || !local358)
    return {
      rows: [],
      reason: "两根型材不是同系列（20 / 30 / 40 系列）",
    };
  if (
    !Number.isFinite(arg236.length) ||
    !Number.isFinite(arg237.length) ||
    arg236.length < local358.armMm - 0.05
  )
    return {
      rows: [],
      reason: "型材有限长度不足以容纳角码双臂",
    };
  let local359 = arg235?.profiles?.[local354.abstractId],
    local360 = arg235?.profiles?.[local355.abstractId];
  if (!local359?.slots?.length || !local360?.slots?.length)
    return {
      rows: [],
      reason: "型材缺少可核验的真实目录槽",
    };
  let local361 = chunk_womnmx6q_u(
    arg236,
    local354,
    arg237,
    local355,
    arg238,
    5,
  );
  if (local361?.state !== "valid" || local361.gap > 0.001)
    return {
      rows: [],
      reason: local361?.reason || "型材端面未贴合目标槽面",
    };
  let local362 = fn27([0, 0, 1]).applyQuaternion(fn28(arg236)),
    local363 = fn27([0, 0, 1]).applyQuaternion(fn28(arg237)),
    local364 = local362.clone().multiplyScalar(arg238 ? 1 : -1),
    local365 = local364.clone().negate();
  if (Math.abs(local362.dot(local363)) > 0.001)
    return {
      rows: [],
      reason: "型材长轴不是正交内直角",
    };
  let local366 = [];
  for (let local367 of local359.slots.filter(
    (arg241) => arg241.connectable && arg241.profileAttachable,
  )) {
    let local368 = fn27(local367.localAxis)
      .applyQuaternion(fn28(arg236))
      .normalize();
    if (
      Math.abs(local368.dot(local363)) < 0.9999 ||
      Math.abs(local368.dot(local365)) > 0.001
    )
      continue;
    let local369 = local365.clone().cross(local368).normalize(),
      local370 = fn29(arg236, [
        local367.localPoint[0],
        local367.localPoint[1],
        arg238 ? arg236.length : 0,
      ]);
    for (let local371 of local360.slots.filter(
      (arg242) => arg242.connectable && arg242.profileAttachable,
    )) {
      if (
        fn27(local371.localAxis)
          .applyQuaternion(fn28(arg237))
          .normalize()
          .dot(local365) < 0.9999
      )
        continue;
      let local372 = fn29(arg237, local371.localPoint),
        local373 = local370.clone().sub(local372).dot(local363);
      if (
        local370
          .clone()
          .sub(local372)
          .addScaledVector(local363, -local373)
          .length() > 0.05
      )
        continue;
      let local374 = local373 + local368.dot(local363) * local358.armMm;
      if (
        Math.min(local373, local374) < -0.05 ||
        Math.max(local373, local374) > arg237.length + 0.05
      )
        continue;
      let local375 = new THREE_5.Matrix4().makeBasis(
          local369,
          local365,
          local368,
        ),
        local376 = fn28(arg236)
          .invert()
          .multiply(new THREE_5.Quaternion().setFromRotationMatrix(local375)),
        local377 = new THREE_5.Matrix4()
          .makeRotationFromQuaternion(local376)
          .toArray(),
        local378 = [local367.localPoint[0], local367.localPoint[1], 0];
      local366.push({
        key: fn34(arg238, local367, local371, local357),
        side: "outer",
        code: local357,
        series: local356,
        end: arg238,
        sourceSlot: local367,
        targetSlot: local371,
        localPoint: local378,
        localMatrix: local377,
        origin: local370.toArray(),
        stationMm: local373,
        sourceScrewWorld: local370
          .clone()
          .addScaledVector(local365, local358.armMm / 2)
          .toArray(),
        targetScrewWorld: local370
          .clone()
          .addScaledVector(local368, local358.armMm / 2)
          .toArray(),
      });
    }
  }
  return {
    rows: local366,
    reason: local366.length ? "" : "真实槽线、内侧朝向或有限臂长不匹配",
  };
}
function fn45(arg243, arg244, arg245, arg246) {
  let local379 = arg243.definitions[arg245?.componentId],
    local380 = arg243.definitions[arg246?.componentId],
    local381 = fn32(local379, arg244),
    local382 = fn33(local381),
    local383 = chunk_womnmx6q_f[local382];
  if (
    !arg245 ||
    !arg246 ||
    arg245.id === arg246.id ||
    !local381 ||
    fn32(local380, arg244) !== local381 ||
    !local383 ||
    arg245.hidden ||
    arg246.hidden ||
    arg245.locked ||
    arg246.locked ||
    [arg245, arg246].some((arg247) =>
      arg247.scale?.some((arg248) => !fn30(arg248, 1, 0.000001)),
    )
  )
    return {
      rows: [],
      reason: "两根型材的系列、可见状态或缩放不适配内角",
    };
  let local384 = arg244?.profiles?.[local379.abstractId],
    local385 = arg244?.profiles?.[local380.abstractId];
  if (!local384?.slots?.length || !local385?.slots?.length)
    return {
      rows: [],
      reason: "内角两侧缺少可安装的真实槽",
    };
  let local386 = fn27([0, 0, 1]).applyQuaternion(fn28(arg245)),
    local387 = fn27([0, 0, 1]).applyQuaternion(fn28(arg246));
  if (Math.abs(local386.dot(local387)) > 0.001)
    return {
      rows: [],
      reason: "两根型材长轴不是正交",
    };
  let local388 = [],
    local389 = arg243.entities.filter(
      (arg249) =>
        arg249.id !== arg245.id &&
        arg249.id !== arg246.id &&
        arg243.definitions[arg249.componentId]?.kind === "profile" &&
        !arg249.hidden &&
        !arg249.locked,
    );
  for (let local390 of local389) {
    let local391 = arg243.definitions[local390.componentId],
      local392 = fn27([0, 0, 1]).applyQuaternion(fn28(local390));
    if (!(
      Math.abs(local392.dot(local386)) > 0.001 ||
      Math.abs(local392.dot(local387)) > 0.001
    )) {
      for (let local393 of [0, 1])
        for (let local394 of [0, 1]) {
          let local395 = chunk_womnmx6q_u(
              arg245,
              local379,
              local390,
              local391,
              local393,
              5,
            ),
            local396 = chunk_womnmx6q_u(
              arg246,
              local380,
              local390,
              local391,
              local394,
              5,
            );
          if (!(
            local395?.state !== "valid" ||
            local395.gap > 0.001 ||
            local396?.state !== "valid" ||
            local396.gap > 0.001
          ))
            for (let local397 of local384.slots.filter(
              (arg250) => arg250.connectable && arg250.profileAttachable,
            )) {
              let local398 = fn27(local397.localAxis)
                .applyQuaternion(fn28(arg245))
                .normalize();
              if (Math.abs(local398.dot(local387)) < 0.9999) continue;
              let local399 = fn29(arg245, [
                local397.localPoint[0],
                local397.localPoint[1],
                0,
              ]);
              for (let local400 of local385.slots.filter(
                (arg251) => arg251.connectable && arg251.profileAttachable,
              )) {
                let local401 = fn27(local400.localAxis)
                  .applyQuaternion(fn28(arg246))
                  .normalize();
                if (
                  Math.abs(local401.dot(local386)) < 0.9999 ||
                  Math.abs(local401.dot(local398)) > 0.001
                )
                  continue;
                let local402 = fn29(arg246, [
                    local400.localPoint[0],
                    local400.localPoint[1],
                    0,
                  ]),
                  local403 = local402.clone().sub(local399).dot(local386),
                  local404 = local399.clone().sub(local402).dot(local387),
                  local405 = local399
                    .clone()
                    .addScaledVector(local386, local403),
                  local406 = local402
                    .clone()
                    .addScaledVector(local387, local404);
                if (local405.distanceTo(local406) > 0.05) continue;
                let local407 =
                    local403 + local401.dot(local386) * local383.armMm,
                  local408 = local404 + local398.dot(local387) * local383.armMm;
                if (
                  Math.min(local403, local407) < -0.05 ||
                  Math.max(local403, local407) > arg245.length + 0.05 ||
                  Math.min(local404, local408) < -0.05 ||
                  Math.max(local404, local408) > arg246.length + 0.05
                )
                  continue;
                let local409 = local405
                    .clone()
                    .add(local406)
                    .multiplyScalar(0.5),
                  local410 = local401.clone().cross(local398).normalize(),
                  local411 = new THREE_5.Matrix4().makeBasis(
                    local410,
                    local401,
                    local398,
                  ),
                  local412 = fn28(arg245)
                    .invert()
                    .multiply(
                      new THREE_5.Quaternion().setFromRotationMatrix(local411),
                    ),
                  local413 = new THREE_5.Matrix4()
                    .makeRotationFromQuaternion(local412)
                    .toArray(),
                  local414 = [
                    local397.localPoint[0],
                    local397.localPoint[1],
                    local403 - (local393 ? arg245.length : 0),
                  ];
                local388.push({
                  key: fn35(
                    local393,
                    local394,
                    local397,
                    local400,
                    local382,
                    local403,
                  ),
                  side: "inner",
                  postId: local390.id,
                  code: local382,
                  series: local381,
                  end: local393,
                  targetEnd: local394,
                  sourceSlot: local397,
                  targetSlot: local400,
                  localPoint: local414,
                  localMatrix: local413,
                  origin: local409.toArray(),
                  stationMm: local404,
                  sourceScrewWorld: local409
                    .clone()
                    .addScaledVector(local401, local383.armMm / 2)
                    .toArray(),
                  targetScrewWorld: local409
                    .clone()
                    .addScaledVector(local398, local383.armMm / 2)
                    .toArray(),
                });
              }
            }
        }
    }
  }
  return {
    rows: local388,
    reason: local388.length
      ? ""
      : "未找到共同立柱节点、相交槽线或足够的内角臂长",
  };
}
function fn46(arg252, arg253, arg254) {
  let local415 = arg252.entities.find(
      (arg255) => arg255.id === arg253?.srcEntityId,
    ),
    local416 = arg252.entities.find(
      (arg256) => arg256.id === arg253?.dstEntityId,
    ),
    local417 = arg252.entities.find(
      (arg257) => arg257.id === arg253?.connectorEntityIds?.[0],
    );
  if (
    !local415 ||
    !local416 ||
    !local417 ||
    arg253.connectorEntityIds?.length !== 1
  )
    return fn31("角码套装或型材缺失");
  let local418 = arg252.definitions[local417.componentId];
  try {
    chunk_womnmx6q_g(local418);
  } catch {
    return fn31("角码套装定义失配");
  }
  if (
    arg253.kind !== "corner-bracket" ||
    arg253.purpose !== "placement-reference" ||
    arg253.hardware?.length !== 0 ||
    arg253.machining?.length !== 0 ||
    arg253.specifiedHardware?.length ||
    local417.connectionId !== arg253.id ||
    local417.connectionRole !== "corner-bracket-kit" ||
    arg253.specification?.policy !== "reference-placement-v1" ||
    arg253.specification?.code !== local418.cornerBracketProductCode ||
    arg253.specification?.series !== local418.cornerBracketSpec.profileSeries ||
    arg253.catalog?.vendor !== local418.vendor ||
    arg253.catalog?.sku !== local418.sku ||
    arg253.catalog?.abstractId !== local418.abstractId ||
    arg253.catalog?.sourceHash !== local418.sourceHash
  )
    return fn31("角码记录或安装归属无效");
  let local419 = arg253.specification?.side || "outer",
    local420 =
      local419 === "inner"
        ? fn45(arg252, arg254, local415, local416)
        : fn44(arg252, arg254, local415, local416, arg253.srcAnchor?.end),
    local421 = local420.rows.find(
      (arg258) =>
        arg258.key === arg253.specification?.key &&
        (!arg253.postEntityId || arg258.postId === arg253.postEntityId),
    );
  if (
    !["outer", "inner"].includes(local419) ||
    (local419 === "inner" && !arg253.postEntityId) ||
    (local419 === "outer" && arg253.postEntityId)
  )
    return fn31("角码内外侧归属无效");
  if (
    !local421 ||
    local421.sourceSlot.key !== arg253.srcAnchor?.slotKey ||
    local421.targetSlot.key !== arg253.dstAnchor?.slotKey ||
    local421.code !== local418.cornerBracketProductCode
  )
    return fn31(local420.reason || "角码槽位或几何条件失配");
  if (
    !Array.isArray(arg253.srcAnchor?.localPoint) ||
    arg253.srcAnchor.localPoint.length !== 3 ||
    arg253.srcAnchor.localPoint.some(
      (arg259, arg260) => !fn30(arg259, local421.localPoint[arg260], 0.0001),
    ) ||
    !Array.isArray(arg253.placement?.localMatrix) ||
    arg253.placement.localMatrix.length !== 16 ||
    arg253.placement.localMatrix.some(
      (arg261, arg262) => !fn30(arg261, local421.localMatrix[arg262], 0.0001),
    ) ||
    arg253.placement.code !== "CORNER_BRACKET" ||
    !fn30(arg253.specification.stationMm, local421.stationMm)
  )
    return fn31("角码锚点或局部姿态失配");
  let local422 = fn36(local415, local421);
  if (
    fn27(local417.position).distanceTo(fn27(local422.position)) > 0.05 ||
    1 -
      Math.abs(
        fn28(local417).dot(new THREE_5.Quaternion(...local422.quaternion)),
      ) >
      0.00001
  )
    return fn31("角码套装姿态失配");
  let local423 = fn43(
    arg252,
    local415,
    local416,
    local421,
    [],
    new Set([local417.id]),
  );
  return local423
    ? fn31(local423)
    : arg252.connections.some(
          (arg263) =>
            arg263.id !== arg253.id &&
            arg263.kind === "corner-bracket" &&
            arg263.srcEntityId === local415.id &&
            arg263.dstEntityId === local416.id &&
            arg263.specification?.key === local421.key,
        )
      ? fn31("同一侧位重复安装")
      : {
          state: "valid",
          reason:
            local421.code === "4040A"
              ? "参考装配已定位；4040A 须实物核对欧槽 8.2"
              : "参考装配已定位；以实际发货型材和配件为准",
        };
}
function export_o(
  arg264,
  arg265,
  arg266,
  { includeInner: arg267 = true } = {},
) {
  let local424 = new Set(arg266),
    local425 = arg265.entities.filter(
      (arg268) =>
        local424.has(arg268.id) &&
        !arg268.hidden &&
        !arg268.locked &&
        arg265.definitions[arg268.componentId]?.kind === "profile",
    ),
    local426 = [],
    local427 = [],
    local428 = [],
    local429 = new Set(),
    local430 = new Set(),
    local431 = [],
    local432 = [];
  if (local425.length < 2)
    return {
      kind: "corner-bracket",
      installable: local426,
      skipped: [
        {
          reason: "请至少选择两根未锁定的可见型材",
        },
      ],
      existing: local428,
      removeRecordIds: local432,
      includeInner: arg267,
      _state: arg265,
    };
  let local433 = new Set(local425.map((arg269) => arg269.id));
  if (!arg267) {
    for (let local434 of arg265.connections || [])
      if (
        local434.kind === "corner-bracket" &&
        local434.specification?.side === "inner" &&
        local433.has(local434.srcEntityId) &&
        local433.has(local434.dstEntityId)
      ) {
        let local435 = arg265.entities.find(
          (arg270) => arg270.id === local434.connectorEntityIds?.[0],
        );
        local434.connectorEntityIds?.length === 1 &&
        local435?.connectionId === local434.id &&
        local435.connectionRole === "corner-bracket-kit" &&
        !local435.locked
          ? local432.push(local434.id)
          : local427.push({
              srcId: local434.srcEntityId,
              dstId: local434.dstEntityId,
              reason: local435?.locked
                ? "内角配件已锁定，未自动移除"
                : "内角配件归属不完整，未自动移除，请先核对",
            });
      }
  }
  for (let local436 of local425)
    for (let local437 of local425)
      if (local436.id !== local437.id)
        for (let local438 of [0, 1]) {
          let local439 = fn44(
            arg265,
            arg264.connectionRecipes,
            local436,
            local437,
            local438,
          );
          if (!local439.rows.length) {
            chunk_womnmx6q_u(
              local436,
              arg265.definitions[local436.componentId],
              local437,
              arg265.definitions[local437.componentId],
              local438,
              5,
            )?.state === "valid" &&
              local427.push({
                srcId: local436.id,
                dstId: local437.id,
                reason: local439.reason,
              });
            continue;
          }
          for (let local440 of local439.rows) {
            let local441 =
              [local436.id, local437.id].sort().join("|") +
              "|" +
              local440.origin
                .map((arg271) => Math.round(arg271 * 20))
                .join(",") +
              "|" +
              local440.code;
            if (local430.has(local441)) continue;
            if (
              (arg265.connections || []).find(
                (arg272) =>
                  arg272.kind === "corner-bracket" &&
                  [arg272.srcEntityId, arg272.dstEntityId].sort().join("|") ===
                    [local436.id, local437.id].sort().join("|") &&
                  arg272.specification?.code === local440.code &&
                  arg265.entities
                    .find(
                      (arg273) => arg273.id === arg272.connectorEntityIds?.[0],
                    )
                    ?.position?.every((arg274, arg275) =>
                      fn30(arg274, local440.origin[arg275]),
                    ),
              )
            ) {
              local428.push({
                srcId: local436.id,
                dstId: local437.id,
                reason: "该物理角点已有角码",
              });
              continue;
            }
            let local442 = (arg265.connections || []).find(
              (arg276) =>
                arg276.kind === "corner-bracket" &&
                arg276.srcEntityId === local436.id &&
                arg276.dstEntityId === local437.id &&
                arg276.specification?.key === local440.key,
            );
            if (local442) {
              (fn46(arg265, local442, arg264.connectionRecipes).state ===
              "valid"
                ? local428
                : local427
              ).push({
                srcId: local436.id,
                dstId: local437.id,
                reason: "该侧位已有角码连接记录",
              });
              continue;
            }
            let local443 = local436.id + "|" + local437.id + "|" + local440.key;
            if (
              (arg265.connections || []).some(
                (arg277) =>
                  arg277.srcEntityId === local436.id &&
                  arg277.srcAnchor?.end === local438 &&
                  arg277.srcAnchor?.slotKey === local440.sourceSlot.key,
              ) ||
              local429.has(local443)
            ) {
              local427.push({
                srcId: local436.id,
                dstId: local437.id,
                reason: "该源端槽位已被连接件占用",
              });
              continue;
            }
            let local444 = fn43(arg265, local436, local437, local440, local431);
            if (local444) {
              local427.push({
                srcId: local436.id,
                dstId: local437.id,
                reason: local444,
              });
              continue;
            }
            (local429.add(local443),
              local430.add(local441),
              local431.push({
                boxes: fn40(local436, local440),
              }),
              local426.push({
                srcId: local436.id,
                dstId: local437.id,
                end: local438,
                code: local440.code,
                key: local440.key,
                description:
                  (local436.partNumber || local436.name || local436.id) +
                  " → " +
                  (local437.partNumber || local437.name || local437.id) +
                  " · 1 套 " +
                  local440.code +
                  " 角码",
              }));
          }
        }
  if (arg267) {
    for (let local445 of local425)
      for (let local446 of local425) {
        if (local445.id === local446.id) continue;
        let local447 = fn45(
          arg265,
          arg264.connectionRecipes,
          local445,
          local446,
        );
        for (let local448 of local447.rows) {
          let local449 =
            [local445.id, local446.id].sort().join("|") +
            "|" +
            local448.origin.map((arg278) => Math.round(arg278 * 20)).join(",") +
            "|" +
            local448.code;
          if (local430.has(local449)) continue;
          let local450 = (arg265.connections || []).find(
            (arg279) =>
              arg279.kind === "corner-bracket" &&
              arg279.srcEntityId === local445.id &&
              arg279.dstEntityId === local446.id &&
              arg279.specification?.key === local448.key &&
              arg279.postEntityId === local448.postId,
          );
          if (local450) {
            ((fn46(arg265, local450, arg264.connectionRecipes).state === "valid"
              ? local428
              : local427
            ).push({
              srcId: local445.id,
              dstId: local446.id,
              reason: "该内侧位已有角码连接记录",
            }),
              local430.add(local449));
            continue;
          }
          let local451 = fn43(arg265, local445, local446, local448, local431);
          if (local451) {
            local427.push({
              srcId: local445.id,
              dstId: local446.id,
              reason: local451,
            });
            continue;
          }
          (local430.add(local449),
            local431.push({
              boxes: fn40(local445, local448),
            }),
            local426.push({
              srcId: local445.id,
              dstId: local446.id,
              postId: local448.postId,
              side: "inner",
              end: local448.end,
              code: local448.code,
              key: local448.key,
              description:
                (local445.partNumber || local445.name || local445.id) +
                " 与 " +
                (local446.partNumber || local446.name || local446.id) +
                " · 内侧 1 套 " +
                local448.code +
                " 角码",
            }));
        }
      }
  }
  return {
    kind: "corner-bracket",
    installable: local426,
    skipped: local427,
    existing: local428,
    removeRecordIds: local432,
    includeInner: arg267,
    _state: arg265,
  };
}
async function export_p(
  arg280,
  arg281,
  { canCommit: arg282 = () => true } = {},
) {
  if (arg281._state !== arg280.doc.state)
    throw Error("模型已变化，请重新核对角码安装");
  let local452 = arg280.doc.state,
    local453 = [],
    local454 = [],
    local455 = {};
  for (let local459 of arg281.installable) {
    let local460 = local452.entities.find(
        (arg283) => arg283.id === local459.srcId,
      ),
      local461 = local452.entities.find(
        (arg284) => arg284.id === local459.dstId,
      ),
      local462 =
        local459.side === "inner"
          ? fn45(local452, arg280.connectionRecipes, local460, local461)
          : fn44(
              local452,
              arg280.connectionRecipes,
              local460,
              local461,
              local459.end,
            ),
      local463 = local462.rows.find(
        (arg285) =>
          arg285.key === local459.key &&
          (!local459.postId || arg285.postId === local459.postId),
      );
    if (!local463 || local463.code !== local459.code)
      throw Error("角码安装位置已失配");
    let local464 = await chunk_womnmx6q_h(local463.code);
    local455[local464.id] = local464;
    let local465 = crypto.randomUUID(),
      local466 = chunk_womnmx6q_Wb("component", {
        name: local464.name,
        componentId: local464.id,
        ...fn36(local460, local463),
        connectionId: local465,
        connectionRole: "corner-bracket-kit",
      }),
      local467 = {
        id: local465,
        kind: "corner-bracket",
        purpose: "placement-reference",
        srcEntityId: local460.id,
        dstEntityId: local461.id,
        ...(local463.side === "inner"
          ? {
              postEntityId: local463.postId,
            }
          : {}),
        srcAnchor: {
          end: local459.end,
          slotKey: local463.sourceSlot.key,
          localPoint: local463.localPoint,
          localAxis: local463.sourceSlot.localAxis,
        },
        dstAnchor: {
          slotKey: local463.targetSlot.key,
          faceKey: String(local463.targetSlot.faceIndex),
          localPoint: local463.targetSlot.localPoint,
          localNormal: local463.targetSlot.localAxis,
        },
        catalog: {
          vendor: local464.vendor,
          abstractId: local464.abstractId,
          sku: local464.sku,
          sourceHash: local464.sourceHash,
        },
        placement: {
          code: "CORNER_BRACKET",
          localMatrix: local463.localMatrix,
        },
        connectorEntityIds: [local466.id],
        hardware: [],
        machining: [],
        specification: {
          policy: "reference-placement-v1",
          side: local463.side,
          key: local463.key,
          code: local463.code,
          series: local463.series,
          stationMm: local463.stationMm,
          visualAssumptions: local464.visualAssumptions,
        },
      };
    (local453.push(local467), local454.push(local466));
  }
  let local456 = new Set(arg281.removeRecordIds || []),
    local457 = new Set(
      local452.connections
        .filter((arg286) => local456.has(arg286.id))
        .flatMap((arg287) => arg287.connectorEntityIds || []),
    ),
    local458 = {
      ...local452,
      entities: [
        ...local452.entities.filter((arg288) => !local457.has(arg288.id)),
        ...local454,
      ],
      connections: [
        ...local452.connections.filter((arg289) => !local456.has(arg289.id)),
        ...local453,
      ],
      definitions: {
        ...local452.definitions,
        ...local455,
      },
    };
  for (let local468 of local453) {
    let local469 = fn46(local458, local468, arg280.connectionRecipes);
    if (local469.state !== "valid")
      throw Error("角码预检失败：" + local469.reason);
  }
  if (!arg282()) throw Error("角码安装会话已关闭，未提交");
  if (arg281._state !== arg280.doc.state)
    throw Error("模型在角码安装期间发生变化");
  return (
    arg280.doc.transact("批量安装角码连接件", (arg290) => {
      (Object.assign(arg290.definitions, local455),
        (arg290.entities = arg290.entities.filter(
          (arg291) => !local457.has(arg291.id),
        )),
        (arg290.connections = arg290.connections.filter(
          (arg292) => !local456.has(arg292.id),
        )),
        arg290.entities.push(...local454),
        arg290.connections.push(...local453));
    }),
    {
      installed: local453.length,
      removed: local456.size,
      skipped: arg281.skipped,
    }
  );
}
var value5 = 0.001,
  fn47 = (arg293) => ({
    state: "invalid",
    reason: arg293,
  }),
  fn48 = (arg294) => new THREE.Vector3(...arg294),
  fn49 = (arg295, arg296, arg297 = value5) =>
    Number.isFinite(arg295) &&
    Number.isFinite(arg296) &&
    Math.abs(arg295 - arg296) <= arg297,
  fn50 = (arg298, arg299, arg300 = value5) =>
    Array.isArray(arg298) &&
    Array.isArray(arg299) &&
    arg298.length === arg299.length &&
    arg298.every((arg301, arg302) => fn49(arg301, arg299[arg302], arg300)),
  fn51 = (arg303, arg304) =>
    new THREE.Vector3(...arg304)
      .applyQuaternion(new THREE.Quaternion(...arg303.quaternion))
      .add(new THREE.Vector3(...arg303.position));
function export_q(arg305, arg306, arg307) {
  if (arg306?.kind === "slider-connector") return fn26(arg305, arg306, arg307);
  if (arg306?.kind === "corner-bracket") return fn46(arg305, arg306, arg307);
  if (arg306?.kind === "angle-bracket")
    return {
      state: "valid",
      reason: "角度角码已安装",
    };
  if (arg306?.kind === "slot-angle" || arg306?.kind === "flat-plate")
    return chunk_womnmx6q_x(arg305, arg306, arg307);
  if (
    !arg307 ||
    arg307.units !== "mm" ||
    arg307.coordinateSystem !== "right-handed-z-up"
  )
    return fn47("安装配方不可用");
  let local470 = new Map(arg305.entities.map((arg308) => [arg308.id, arg308])),
    local471 = local470.get(arg306.srcEntityId),
    local472 = local470.get(arg306.dstEntityId),
    local473 = arg305.definitions[local471?.componentId],
    local474 = arg305.definitions[local472?.componentId];
  if (!local471 || !local472 || !local473 || !local474)
    return fn47("连接型材已缺失");
  let local475 = arg307.profiles[local473.abstractId],
    local476 = arg307.profiles[local474.abstractId],
    local477 = arg307.connectors[arg306.catalog.sku];
  if (!local475 || !local476) return fn47("型材没有可核验的目录孔槽");
  if (arg306.kind === "internal-anchor") {
    if (
      !local477 ||
      local477.abstractId !== arg306.catalog.abstractId ||
      local477.sourceHash !== arg306.catalog.sourceHash ||
      arg307.sourceHash !== arg306.catalog.sourceHash
    )
      return fn47("安装件目录版本不匹配");
    if (local475.profileGroup !== local477.profileGroup)
      return fn47("源型材组与连接件不匹配");
  }
  let local478 = local475.holes.find(
      (arg309) => arg309.key === arg306.srcAnchor.holeKey,
    ),
    local479 = local476.slots.find(
      (arg310) => arg310.key === arg306.dstAnchor.slotKey,
    );
  if (
    !local478 ||
    !local479 ||
    !local478.connectable ||
    !local478.profileAttachable ||
    !local479.connectable ||
    !local479.profileAttachable ||
    !fn50(local478.localPoint, arg306.srcAnchor.localPoint) ||
    !fn50(local479.localPoint, arg306.dstAnchor.localPoint) ||
    !fn50(local479.localAxis, arg306.dstAnchor.localNormal)
  )
    return fn47("保存的孔槽锚点与目录不一致或不可连接");
  let local480 = new THREE.Quaternion(...local471.quaternion),
    local481 = new THREE.Quaternion(...local472.quaternion),
    local482 = new THREE.Vector3(
      0,
      0,
      arg306.srcAnchor.end ? 1 : -1,
    ).applyQuaternion(local480),
    local483 = new THREE.Vector3(...local479.localAxis).applyQuaternion(
      local481,
    );
  if (
    local482.dot(local483) > -0.999 ||
    Math.abs(
      new THREE.Vector3(0, 0, 1)
        .applyQuaternion(local480)
        .dot(new THREE.Vector3(0, 0, 1).applyQuaternion(local481)),
    ) > value5
  )
    return fn47("型材端面与目标槽方向不匹配");
  let local484 = fn51(local471, [
      local478.localPoint[0],
      local478.localPoint[1],
      (arg306.srcAnchor.end ? local471.length : 0) + local478.localPoint[2],
    ]),
    local485 = fn51(local472, local479.localPoint),
    local486 = new THREE.Vector3(0, 0, 1).applyQuaternion(local481),
    local487 = local484.clone().sub(local485).dot(local486),
    local488 = local485.clone().addScaledVector(local486, local487);
  if (
    local487 < -value5 ||
    local487 > local472.length + value5 ||
    local484.distanceTo(local488) > value5
  )
    return fn47("端孔与目标槽未实际贴合或超出有限槽长");
  let local489 = chunk_womnmx6q_u(
    local471,
    local473,
    local472,
    local474,
    arg306.srcAnchor.end,
    5,
  );
  if (local489?.state !== "valid" || local489.gap > value5)
    return fn47(local489?.reason || "接触面已失配");
  let local490 = arg306.connectorEntityIds.map((arg311) =>
    local470.get(arg311),
  );
  if (local490.some((arg312) => !arg312)) return fn47("已安装连接件缺失");
  if (
    local490.some((arg313) =>
      arg313.scale?.some(
        (arg314) => !Number.isFinite(arg314) || Math.abs(arg314 - 1) > 0.000001,
      ),
    )
  )
    return fn47("已安装件被单独缩放，实体姿态已失配");
  let local491 = local490.find((arg315) => {
    let local514 = arg305.definitions[arg315.componentId];
    return (
      local514?.sku === arg306.catalog.sku &&
      local514?.abstractId === arg306.catalog.abstractId &&
      local514?.sourceHash === arg306.catalog.sourceHash
    );
  });
  if (!local491) return fn47("真实连接件目录零件不匹配");
  let local492 = chunk_womnmx6q_kb(local471, arg306),
    local493 = new THREE.Vector3(),
    local494 = new THREE.Quaternion(),
    local495 = new THREE.Vector3();
  if (
    (local492.decompose(local493, local494, local495),
    local493.distanceTo(new THREE.Vector3(...local491.position)) > 0.05 ||
      1 - Math.abs(local494.dot(new THREE.Quaternion(...local491.quaternion))) >
        0.00001)
  )
    return fn47("已安装件姿态与源端孔失配");
  if (arg306.kind === "internal-anchor") {
    if (
      !arg307.compatibility.some(
        (arg316) =>
          arg316.abstractId === local477.abstractId &&
          arg316.srcGroup === local475.profileGroup &&
          arg316.dstGroup === local476.profileGroup &&
          arg316.mountMethod === "CT_THREAD_TO_SLOT" &&
          arg316.dstSlotLetter === local479.maytecType &&
          arg316.crossBushing === local477.crossBushing,
      )
    )
      return fn47("源孔和目标槽没有对应目录连接规则");
    let local515 = local475.slots.find(
        (arg317) => arg317.key === arg306.srcAnchor.sideSlotKey,
      ),
      local516 = arg307.bores[local477.boreRecipeIds[0]],
      local517 = local516?.normalized;
    if (
      (local478.coreHoleSubgroupOverride || local475.coreHoleSubgroup) !==
        local477.coreHoleSubgroup ||
      !local515 ||
      !local515.connectable ||
      !local515.profileAttachable ||
      local515.crossBushing !== local477.crossBushing ||
      !local516 ||
      local516.bore_type !== "CROSS_BLIND" ||
      !local517
    )
      return fn47("源芯孔、横衬套侧槽或加工配方不匹配");
    if (
      !local477.placements.includes(arg306.placement.code) ||
      !fn50(
        arg306.placement.localMatrix,
        chunk_womnmx6q_lb(arg306.srcAnchor.end, arg306.placement.code),
        0.0001,
      ) ||
      fn48(local515.localAxis).dot(
        chunk_womnmx6q_mb(arg306.placement.localMatrix, local477.orientation),
      ) < 0.999
    )
      return fn47("横衬套孔轴与真实连接件方向不一致");
    let local518 = local517.standoffMm,
      local519 = arg306.machining.find(
        (arg318) =>
          arg318.ownerEntityId === local471.id &&
          arg318.recipeId === local516.uid &&
          arg318.kind === "crossBlind",
      );
    return !local519 ||
      local519.sourceHash !== arg307.sourceHash ||
      !fn50(local519.localOrigin, [
        local515.localPoint[0],
        local515.localPoint[1],
        arg306.srcAnchor.end ? -local518 : local518,
      ]) ||
      !fn50(
        local519.localAxis,
        local515.localAxis.map((arg319) => -arg319),
      ) ||
      !fn49(local519.parameters?.diameter, local517.diameterMm) ||
      !fn49(local519.parameters?.depth, local517.depthMm) ||
      !fn49(local519.parameters?.secondDiameter, local517.value2Mm) ||
      !fn49(local519.parameters?.secondDepth, local517.value3Mm)
      ? fn47("横衬套孔加工记录与目录不一致")
      : local471.length <
          local518 +
            Math.max(local517.diameterMm, local517.value2Mm) / 2 +
            value5
        ? fn47("型材长度不足以容纳横衬套孔")
        : {
            state: "valid",
            reason: "已安装连接件 · 贴面、槽位与孔加工检查通过",
            point: local484,
          };
  }
  if (arg306.kind === "spring-clip") {
    let local520 = chunk_womnmx6q_B[local475.profileGroup],
      local521 = chunk_womnmx6q_ma[local520?.key],
      local522 = arg306.specification,
      local523 = arg306.hardware?.find((arg320) => arg320.role === "screw"),
      local524 = arg306.hardware?.find((arg321) => arg321.role === "clip"),
      local525 = local470.get(local523?.entityId),
      local526 = arg305.definitions[local525?.componentId];
    if (
      !local521 ||
      local476.profileGroup !== local475.profileGroup ||
      arg306.catalog.sku !== local521.springSku ||
      arg306.catalog.sourceHash !== "user-specification:2026-10-26" ||
      local524?.entityId !== local491.id ||
      local523?.sku !== local521.screwSku ||
      !local525 ||
      local526?.sku !== local521.screwSku ||
      local522?.series !== local520.key ||
      local522.provenance !== "user-specification" ||
      local522.springSku !== local521.springSku ||
      local522.screwSku !== local521.screwSku ||
      local522.screwLengthMm !== (local520.key === "2020" ? 20 : 30) ||
      local522.screwDiameterMm !== (local520.key === "2020" ? 6 : 8) ||
      local471.length < 60 - value5
    )
      return fn47("OB 弹片、半圆头螺钉或源型材规格失配");
    let local527 = chunk_womnmx6q_jb(local471, arg306).multiply(
        new THREE.Matrix4().fromArray(
          arg306.hardwarePlacement?.screwLocalMatrix || [],
        ),
      ),
      local528 = new THREE.Vector3(),
      local529 = new THREE.Quaternion(),
      local530 = new THREE.Vector3();
    if (
      (local527.decompose(local528, local529, local530),
      local528.distanceTo(fn48(local525.position)) > 0.05 ||
        1 -
          Math.abs(local529.dot(new THREE.Quaternion(...local525.quaternion))) >
          0.00001)
    )
      return fn47("半圆头螺钉已单独移位");
    let local531 = local476.slots.find(
        (arg322) => arg322.key === local522.farSlotKey,
      ),
      local532 = arg306.machining.find(
        (arg323) =>
          arg323.kind === "tapAnnotation" &&
          arg323.ownerEntityId === local471.id,
      ),
      local533 = arg306.machining.find(
        (arg324) =>
          arg324.kind === "accessHole" && arg324.ownerEntityId === local472.id,
      );
    if (
      !local531 ||
      !local531.connectable ||
      !local531.profileAttachable ||
      !local532 ||
      local532.geometryEffect !== "none" ||
      local532.holeKey !== local478.key ||
      local532.end !== (arg306.srcAnchor.end ? "B" : "A") ||
      !fn50(local532.localXY, local478.localPoint.slice(0, 2)) ||
      local532.thread !== (local520.thread === "M6" ? "M6x1.0" : "M8x1.25") ||
      local532.effectiveDepthMm !== 60 ||
      local532.sourceHash !== chunk_womnmx6q_A
    )
      return fn47("OB 源端攻丝图纸标注缺失");
    let local534 = fn48(local531.localAxis).negate(),
      local535 = fn48(local479.localPoint).sub(fn48(local531.localPoint)),
      local536 = local535.dot(local534),
      local537 = local535.addScaledVector(local534, -local536).length(),
      local538 = chunk_womnmx6q_q(local474, local479),
      local539 = Math.max(0, -local526.bounds.min[2]),
      local540 = Math.max(...local526.bounds.size.slice(0, 2));
    if (
      fn48(local531.localAxis).dot(fn48(local479.localAxis)) > -0.999 ||
      local537 > value5 ||
      local536 <= 0 ||
      local538 === null ||
      local538 + value5 < local539 ||
      local487 < local521.springDimensions.outerWidthMm / 2 - value5 ||
      local487 >
        local472.length - local521.springDimensions.outerWidthMm / 2 + value5
    )
      return fn47("目标有限槽、背侧工具入口或半圆头高度失配");
    if (
      !fn49(local522.throughDepthMm, local536) ||
      !fn49(local522.grooveDepthMm, local538) ||
      !fn49(local522.headHeightMm, local539) ||
      !fn49(local522.headDiameterMm, local540) ||
      !fn49(
        local522.engagementMm,
        local522.screwLengthMm - local522.seatOffsetMm,
      )
    )
      return fn47("OB 连接位置、螺钉进入量或槽深已变化");
    let local541 = export_i(
        local474,
        local479,
        local526,
        local521.springDimensions.shortSpanMm,
        local521.springDimensions.plateThicknessMm,
        local538,
      ),
      local542 =
        arg306.placement.localMatrix[14] * (arg306.srcAnchor.end ? 1 : -1);
    if (
      !fn49(local522.seatOffsetMm, local542) ||
      !local541.intervals.some(
        ([arg325, arg326]) =>
          local542 >= arg325 - value5 && local542 <= arg326 + value5,
      )
    )
      return fn47("OB 板与真实半圆头已偏离目标槽唇背面的可落座区");
    let local543 = fn48(arg306.placement.localMatrix.slice(0, 3)),
      local544 = chunk_womnmx6q_t(
        local473,
        local475,
        local478,
        local543.toArray(),
        local521.springDimensions,
      );
    return local544.state !== "passed"
      ? fn47(local544.reason)
      : !local533 ||
          local533.recipeId !== "user-access-hole" ||
          local533.sourceHash !== chunk_womnmx6q_A ||
          local533.geometryEffect !== "cut" ||
          !["jlcfa-process", "user-specification"].includes(
            local533.provenance,
          ) ||
          !fn50(local533.localOrigin, [
            local531.localPoint[0],
            local531.localPoint[1],
            local487,
          ]) ||
          !fn50(
            local533.localAxis,
            local531.localAxis.map((arg327) => -arg327),
          ) ||
          !fn49(local533.parameters?.diameter, local522.accessDiameterMm) ||
          !fn49(local533.parameters?.depth, local536) ||
          !fn49(local533.accessDiameterMm, local522.accessDiameterMm)
        ? fn47("实际扳手通孔记录与目标槽位置不符")
        : {
            state: "valid",
            reason: "OB 弹片与半圆头螺钉已布置，扳手孔已切；攻丝仅按图标注",
            point: local484,
          };
  }
  if (arg306.kind !== "counterbore-tap") return fn47("未知安装工艺");
  let local496 = chunk_womnmx6q_B[local475.profileGroup],
    local497 = arg306.specification,
    local498 = arg307.fasteners?.[arg306.catalog.sku];
  if (
    !local496 ||
    local476.profileGroup !== local475.profileGroup ||
    local497?.series !== local496.key ||
    local497.provenance !== "user-specification" ||
    local497.thread !== local496.thread ||
    local497.tapDepthMm !== 60 ||
    local497.clearanceDiameterMm !== local496.clearanceDiameterMm ||
    local497.counterboreDiameterMm !== local496.counterboreDiameterMm ||
    !local498 ||
    local498.size_code !== local496.thread ||
    local471.length < 60 - value5
  )
    return fn47("用户指定螺纹工艺与型材或真实螺钉不匹配");
  let local499 = local476.slots.find(
      (arg328) => arg328.key === local497.farSlotKey,
    ),
    local500 = arg306.machining.find(
      (arg329) =>
        arg329.kind === "tapAnnotation" && arg329.ownerEntityId === local471.id,
    ),
    local501 = arg306.machining.find(
      (arg330) =>
        arg330.kind === "counterbore" && arg330.ownerEntityId === local472.id,
    );
  if (
    !local499 ||
    !local499.connectable ||
    !local499.profileAttachable ||
    !local500 ||
    local500.geometryEffect !== "none" ||
    local500.provenance !== "user-specification" ||
    local500.sourceHash !== chunk_womnmx6q_A ||
    local500.end !== (arg306.srcAnchor.end ? "B" : "A") ||
    local500.holeKey !== local478.key ||
    !fn50(local500.localXY, local478.localPoint.slice(0, 2)) ||
    local500.thread !== (local496.thread === "M6" ? "M6x1.0" : "M8x1.25") ||
    local500.effectiveDepthMm !== 60
  )
    return fn47("端面攻丝标注缺失或与用户规格不符");
  let local502 = fn48(local499.localAxis).negate(),
    local503 = fn48(local479.localPoint).sub(fn48(local499.localPoint)),
    local504 = local503.dot(local502),
    local505 = local503.addScaledVector(local502, -local504).length(),
    local506 = chunk_womnmx6q_q(local474, local499),
    local507 = Math.max(
      ...arg305.definitions[local491.componentId].bounds.size.slice(0, 2),
    ),
    local508 = Math.max(
      0,
      -arg305.definitions[local491.componentId].bounds.min[2],
    ),
    local509 = local498.length - (local504 - local506);
  if (
    fn48(local499.localAxis).dot(fn48(local479.localAxis)) > -0.999 ||
    local505 > value5 ||
    local504 <= 0 ||
    local506 === null ||
    local506 < value5 ||
    local507 > local496.counterboreDiameterMm + value5 ||
    local508 > local506 + value5 ||
    local509 <= value5 ||
    local509 > 60 + value5
  )
    return fn47("背面槽、螺钉头或有效啮合长度失配");
  if (
    !fn49(local497.throughDepthMm, local504) ||
    !fn49(local497.counterboreDepthMm, local506) ||
    !fn49(local497.engagementMm, local509)
  )
    return fn47("目标通孔和槽深已变化");
  let local510 = new THREE.Matrix4(),
    local511 = new THREE.Vector3(0, 0, arg306.srcAnchor.end ? -1 : 1),
    local512 = new THREE.Vector3(1, 0, 0),
    local513 = local512.clone().cross(local511);
  return (
    local510.makeBasis(local512, local513.negate(), local511),
    (local510.elements[14] =
      (arg306.srcAnchor.end ? 1 : -1) * (local504 - local506)),
    fn50(arg306.placement.localMatrix, local510.elements, 0.0001)
      ? !local501 ||
        local501.recipeId !== "user-" + local496.key ||
        local501.provenance !== "user-specification" ||
        local501.geometryEffect !== "cut" ||
        local501.sourceHash !== chunk_womnmx6q_A ||
        !fn50(local501.localOrigin, [
          local499.localPoint[0],
          local499.localPoint[1],
          local487,
        ]) ||
        !fn50(
          local501.localAxis,
          local499.localAxis.map((arg331) => -arg331),
        ) ||
        !fn49(local501.parameters?.diameter, local496.clearanceDiameterMm) ||
        !fn49(local501.parameters?.depth, local504) ||
        !fn49(
          local501.parameters?.secondDiameter,
          local496.counterboreDiameterMm,
        ) ||
        !fn49(local501.parameters?.secondDepth, local506)
        ? fn47("目标真实沉孔加工记录不符")
        : {
            state: "valid",
            reason: "已布置真实螺钉 · 贴面与沉孔检查通过；攻丝按图标注",
            point: local484,
          }
      : fn47("螺钉相对端孔的姿态失配")
  );
}
var value6 = new WeakMap();
function export_r(arg332, arg333, arg334) {
  if (
    arg333?.kind === "floor-mount" &&
    arg333.purpose === "placement-reference"
  )
    return chunk_womnmx6q_Za(arg332, arg333, arg334);
  if (arg333?.purpose === "machining-plan")
    return chunk_womnmx6q_db(arg332, arg333, arg334);
  if (arg333?.kind === "slider-connector") return fn26(arg332, arg333, arg334);
  if (arg333?.kind === "corner-bracket") return fn46(arg332, arg333, arg334);
  if (arg333?.kind === "angle-bracket")
    return {
      state: "valid",
      reason: "角度角码已安装",
    };
  if (arg333?.kind === "slot-angle" || arg333?.kind === "flat-plate")
    return chunk_womnmx6q_x(arg332, arg333, arg334);
  let local545 = export_q(arg332, arg333, arg334);
  if (local545.state !== "valid") return local545;
  let local546 = arg333.assemblyNodeId
    ? (arg332.assemblyNodes || []).find(
        (arg335) => arg335.id === arg333.assemblyNodeId,
      )
    : null;
  if (arg333.assemblyNodeId && !local546) return fn47("所属装配节点缺失");
  if (local546)
    for (let local550 of local546.memberConnectionIds) {
      let local551 = (arg332.connections || []).find(
        (arg336) => arg336.id === local550,
      );
      if (!local551) return fn47("装配节点连接缺失");
      let local552 = export_q(arg332, local551, arg334);
      if (local552.state !== "valid")
        return fn47("同节点连接失配：" + local552.reason);
    }
  let local547 = value6.get(arg332),
    local548 = local547?.recipes === arg334 ? local547.result : null;
  local548 ||
    ((local548 = export_k(arg332, arg332.connections || [], arg334)),
    value6.set(arg332, {
      recipes: arg334,
      result: local548,
    }));
  let local549 = local548.issues?.find(
    (arg337) =>
      arg337.connectionIds.includes(arg333.id) ||
      local546?.memberConnectionIds.some((arg338) =>
        arg337.connectionIds.includes(arg338),
      ),
  );
  if (local549) return fn47(local549.reason);
  if (local546) {
    let local553 = export_l(arg332, local546, arg334);
    if (local553.state !== "valid") return fn47(local553.reason);
  }
  return local545;
}
import * as THREE_6 from "three";
var export_a = Object.freeze([15, 22.5, 30, 45, 60]),
  export_b = Object.freeze([
    "+X 侧留长",
    "+Y 侧留长",
    "-X 侧留长",
    "-Y 侧留长",
  ]);
function fn52(arg339) {
  if (!arg339 || typeof arg339 != "object") return null;
  let local554 = Math.round(Number(arg339.angle) * 10) / 10;
  if (!Number.isFinite(local554) || local554 < 0.5 || local554 > 65)
    return null;
  let local555 = ((Math.round(Number(arg339.orient) || 0) % 4) + 4) % 4;
  return {
    angle: local554,
    orient: local555,
  };
}
function export_c(arg340) {
  if (!arg340 || typeof arg340 != "object") return null;
  let local556 = fn52(arg340.start),
    local557 = fn52(arg340.end);
  if (!local556 && !local557) return null;
  let local558 = {};
  return (
    local556 && (local558.start = local556),
    local557 && (local558.end = local557),
    local558
  );
}
function export_d(arg341, arg342) {
  let local559 = fn52(arg342);
  if (!local559 || !arg341) return 0;
  let local560 = arg341.max[0] - arg341.min[0] || 30,
    local561 = arg341.max[1] - arg341.min[1] || 30;
  return (
    (local559.orient % 2 === 0 ? local560 : local561) *
    Math.tan((local559.angle * Math.PI) / 180)
  );
}
function export_e(arg343, arg344, arg345, arg346) {
  let local562 = fn52(arg346);
  if (!local562 || !arg343 || !Number.isFinite(arg344) || arg344 <= 0)
    return null;
  let local563 = (local562.angle * Math.PI) / 180,
    local564 = Math.sin(local563),
    local565 = Math.cos(local563),
    [local566, local567] = arg343.min,
    [local568, local569] = arg343.max,
    local570 = arg345 === "end",
    local571 = local570 ? -1 : 1,
    local572 = local570 ? arg344 * local565 : 0;
  return local562.orient === 0
    ? new THREE_6.Plane(
        new THREE_6.Vector3(local564, 0, local571 * local565),
        local572 - local568 * local564,
      )
    : local562.orient === 1
      ? new THREE_6.Plane(
          new THREE_6.Vector3(0, local564, local571 * local565),
          local572 - local569 * local564,
        )
      : local562.orient === 2
        ? new THREE_6.Plane(
            new THREE_6.Vector3(-local564, 0, local571 * local565),
            local572 + local566 * local564,
          )
        : new THREE_6.Plane(
            new THREE_6.Vector3(0, -local564, local571 * local565),
            local572 + local567 * local564,
          );
}
function export_f(arg347, arg348, arg349) {
  let local573 = new THREE_6.Quaternion(...arg347).invert(),
    local574 = arg349.clone().normalize().applyQuaternion(local573),
    local575 = arg348 === "end" ? -1 : 1;
  local574.z * local575 < 0 && local574.negate();
  let local576 = Math.min(1, Math.max(0, Math.abs(local574.z))),
    local577 = Math.round(((Math.acos(local576) * 180) / Math.PI) * 10) / 10;
  if (!Number.isFinite(local577) || local577 < 1 || local577 > 65) return null;
  let local578 = Math.abs(local574.x),
    local579 = Math.abs(local574.y),
    local580 = 0;
  return (
    local578 >= local579
      ? (local580 = local574.x >= 0 ? 0 : 2)
      : (local580 = local574.y >= 0 ? 1 : 3),
    {
      angle: local577,
      orient: local580,
    }
  );
}
function fn53(arg350, arg351) {
  if (!arg350.length) return [];
  let local581 = arg351.normal.clone().normalize(),
    local582 =
      Math.abs(local581.x) < 0.9
        ? new THREE_6.Vector3(1, 0, 0)
        : new THREE_6.Vector3(0, 1, 0),
    local583 = new THREE_6.Vector3()
      .crossVectors(local581, local582)
      .normalize(),
    local584 = new THREE_6.Vector3()
      .crossVectors(local581, local583)
      .normalize(),
    local585 = local581.clone().multiplyScalar(-arg351.constant),
    fn62 = (arg352) =>
      Math.round(arg352.x * 100) +
      "," +
      Math.round(arg352.y * 100) +
      "," +
      Math.round(arg352.z * 100),
    local586 = new Map();
  for (let [local593, local594] of arg350) {
    let local595 = fn62(local593),
      local596 = fn62(local594);
    local595 !== local596 &&
      (local586.has(local595) || local586.set(local595, []),
      local586.get(local595).push({
        a: local593,
        b: local594,
        kb: local596,
        used: false,
      }));
  }
  let local587 = [];
  for (let [local597, local598] of local586)
    for (let local599 of local598) {
      if (local599.used) continue;
      local599.used = true;
      let local600 = [local599.a, local599.b],
        local601 = local599.kb,
        local602 = 0;
      for (; local601 !== local597 && local602++ < 2000;) {
        let local603 = local586.get(local601)?.find((arg353) => !arg353.used);
        if (!local603) break;
        ((local603.used = true),
          local600.push(local603.b),
          (local601 = local603.kb));
      }
      local601 === local597 &&
        local600.length >= 4 &&
        (local600.pop(), local587.push(local600));
    }
  if (!local587.length) return [];
  let fn63 = (arg354) => {
      let local604 = arg354.clone().sub(local585);
      return new THREE_6.Vector2(
        local604.dot(local583),
        local604.dot(local584),
      );
    },
    fn64 = (arg355) => {
      let local605 = 0;
      for (let local606 = 0; local606 < arg355.length; local606++) {
        let local607 = arg355[local606],
          local608 = arg355[(local606 + 1) % arg355.length];
        local605 += local607.x * local608.y - local608.x * local607.y;
      }
      return local605 / 2;
    },
    fn65 = (arg356, arg357) => {
      let local609 = false;
      for (
        let local610 = 0, local611 = arg357.length - 1;
        local610 < arg357.length;
        local611 = local610++
      ) {
        let local612 = arg357[local610].x,
          local613 = arg357[local610].y,
          local614 = arg357[local611].x,
          local615 = arg357[local611].y;
        local613 > arg356.y != local615 > arg356.y &&
          arg356.x <
            ((local614 - local612) * (arg356.y - local613)) /
              (local615 - local613 + 1e-12) +
              local612 &&
          (local609 = !local609);
      }
      return local609;
    },
    local588 = local587
      .map((arg358) => {
        let local616 = arg358.map(fn63);
        return {
          pts3: arg358,
          pts2: local616,
          area: fn64(local616),
          absArea: Math.abs(fn64(local616)),
        };
      })
      .filter((arg359) => arg359.absArea > 0.2)
      .sort((arg360, arg361) => arg361.absArea - arg360.absArea);
  if (!local588.length) return [];
  let local589 = local581.clone().negate(),
    local590 = [],
    local591 = [],
    local592 = new Set();
  for (let local617 = 0; local617 < local588.length; local617++) {
    if (local592.has(local617)) continue;
    let local618 = local588[local617];
    local592.add(local617);
    let local619 = [];
    for (let local626 = local617 + 1; local626 < local588.length; local626++)
      local592.has(local626) ||
        (fn65(local588[local626].pts2[0], local618.pts2) &&
          (local619.push(local588[local626]), local592.add(local626)));
    let local620 =
        local618.area > 0 ? local618.pts2 : [...local618.pts2].reverse(),
      local621 =
        local618.area > 0 ? local618.pts3 : [...local618.pts3].reverse(),
      local622 = local619.map((arg362) =>
        arg362.area < 0 ? arg362.pts2 : [...arg362.pts2].reverse(),
      ),
      local623 = local619.map((arg363) =>
        arg363.area < 0 ? arg363.pts3 : [...arg363.pts3].reverse(),
      ),
      local624 = [...local621, ...local623.flat()],
      local625 = [];
    try {
      local625 = THREE_6.ShapeUtils.triangulateShape(local620, local622);
    } catch {
      local625 = [];
    }
    for (let [local627, local628, local629] of local625) {
      let local630 = local624[local627],
        local631 = local624[local628],
        local632 = local624[local629];
      if (!local630 || !local631 || !local632) continue;
      let local633 = new THREE_6.Vector3()
          .subVectors(local631, local630)
          .cross(new THREE_6.Vector3().subVectors(local632, local630)),
        [local634, local635, local636] =
          local633.dot(local589) >= 0
            ? [local630, local631, local632]
            : [local630, local632, local631];
      (local590.push(
        local634.x,
        local634.y,
        local634.z,
        local635.x,
        local635.y,
        local635.z,
        local636.x,
        local636.y,
        local636.z,
      ),
        local591.push(
          local589.x,
          local589.y,
          local589.z,
          local589.x,
          local589.y,
          local589.z,
          local589.x,
          local589.y,
          local589.z,
        ));
    }
  }
  return {
    positions: local590,
    normals: local591,
  };
}
function fn54(arg364, arg365, arg366) {
  let local637 = [],
    local638 = [],
    local639 = [],
    local640 = [
      new THREE_6.Vector3(),
      new THREE_6.Vector3(),
      new THREE_6.Vector3(),
    ],
    local641 = [
      new THREE_6.Vector3(),
      new THREE_6.Vector3(),
      new THREE_6.Vector3(),
    ],
    local642 = [0, 0, 0],
    fn66 = (arg367, arg368) => {
      let local644 = local642[arg367] / (local642[arg367] - local642[arg368]);
      return {
        p: new THREE_6.Vector3().lerpVectors(
          local640[arg367],
          local640[arg368],
          local644,
        ),
        n: new THREE_6.Vector3()
          .lerpVectors(local641[arg367], local641[arg368], local644)
          .normalize(),
      };
    },
    fn67 = (arg369, arg370, arg371, arg372, arg373, arg374) => {
      (local637.push(
        arg369.x,
        arg369.y,
        arg369.z,
        arg371.x,
        arg371.y,
        arg371.z,
        arg373.x,
        arg373.y,
        arg373.z,
      ),
        local638.push(
          arg370.x,
          arg370.y,
          arg370.z,
          arg372.x,
          arg372.y,
          arg372.z,
          arg374.x,
          arg374.y,
          arg374.z,
        ));
    };
  for (let local645 = 0; local645 < arg364.length; local645 += 9) {
    for (let local648 = 0; local648 < 3; local648++)
      (local640[local648].set(
        arg364[local645 + local648 * 3],
        arg364[local645 + local648 * 3 + 1],
        arg364[local645 + local648 * 3 + 2],
      ),
        local641[local648].set(
          arg365[local645 + local648 * 3],
          arg365[local645 + local648 * 3 + 1],
          arg365[local645 + local648 * 3 + 2],
        ),
        (local642[local648] = arg366.distanceToPoint(local640[local648])));
    let local646 = [
        local642[0] >= -0.00001,
        local642[1] >= -0.00001,
        local642[2] >= -0.00001,
      ],
      local647 =
        (local646[0] ? 1 : 0) + (local646[1] ? 1 : 0) + (local646[2] ? 1 : 0);
    if (local647 !== 0) {
      if (local647 === 3) {
        fn67(
          local640[0],
          local641[0],
          local640[1],
          local641[1],
          local640[2],
          local641[2],
        );
        continue;
      }
      if (local647 === 1) {
        let local649 = local646[0] ? 0 : local646[1] ? 1 : 2,
          local650 = (local649 + 1) % 3,
          local651 = (local649 + 2) % 3,
          local652 = fn66(local649, local650),
          local653 = fn66(local649, local651);
        (fn67(
          local640[local649],
          local641[local649],
          local652.p,
          local652.n,
          local653.p,
          local653.n,
        ),
          local639.push([local652.p, local653.p]));
      } else {
        let local654 = local646[0] ? (local646[1] ? 2 : 1) : 0,
          local655 = (local654 + 1) % 3,
          local656 = (local654 + 2) % 3,
          local657 = fn66(local655, local654),
          local658 = fn66(local656, local654);
        (fn67(
          local640[local655],
          local641[local655],
          local640[local656],
          local641[local656],
          local658.p,
          local658.n,
        ),
          fn67(
            local640[local655],
            local641[local655],
            local658.p,
            local658.n,
            local657.p,
            local657.n,
          ),
          local639.push([local658.p, local657.p]));
      }
    }
  }
  let local643 = fn53(local639, arg366);
  if (local643 && local643.positions?.length) {
    for (let local659 = 0; local659 < local643.positions.length; local659++)
      local637.push(local643.positions[local659]);
    for (let local660 = 0; local660 < local643.normals.length; local660++)
      local638.push(local643.normals[local660]);
  }
  return {
    positions: local637,
    normals: local638,
  };
}
function export_g(arg375, arg376, arg377, arg378) {
  let local661 = export_c(arg378);
  if (!local661 || !arg376 || !Number.isFinite(arg377) || arg377 <= 1)
    return null;
  let local662 = local661.start ? export_d(arg376, local661.start) : 0,
    local663 = local661.end ? export_d(arg376, local661.end) : 0;
  if (local662 + local663 >= arg377 - 0.5) return null;
  let local664 = arg375.index ? arg375.toNonIndexed() : arg375.clone(),
    local665 = local664.getAttribute("position"),
    local666 = local664.getAttribute("normal"),
    local667 = new Array(local665.count * 3),
    local668 = new Array(local665.count * 3);
  for (let local672 = 0; local672 < local665.count; local672++)
    if (
      ((local667[local672 * 3] = local665.getX(local672)),
      (local667[local672 * 3 + 1] = local665.getY(local672)),
      (local667[local672 * 3 + 2] = local665.getZ(local672) * arg377),
      local666)
    ) {
      let local673 = local666.getX(local672),
        local674 = local666.getY(local672),
        local675 = local666.getZ(local672) / arg377,
        local676 = Math.hypot(local673, local674, local675) || 1;
      ((local668[local672 * 3] = local673 / local676),
        (local668[local672 * 3 + 1] = local674 / local676),
        (local668[local672 * 3 + 2] = local675 / local676));
    } else
      ((local668[local672 * 3] = 0),
        (local668[local672 * 3 + 1] = 0),
        (local668[local672 * 3 + 2] = 1));
  local664.dispose();
  for (let local677 of ["start", "end"]) {
    let local678 = local661[local677];
    if (!local678) continue;
    let local679 = export_e(arg376, arg377, local677, local678);
    if (!local679) continue;
    let local680 = fn54(local667, local668, local679);
    if (
      ((local667 = local680.positions),
      (local668 = local680.normals),
      !local667.length)
    )
      return null;
  }
  let local669 = new Float32Array(local667.length),
    local670 = new Float32Array(local668.length);
  for (let local681 = 0; local681 < local667.length; local681 += 3) {
    ((local669[local681] = local667[local681]),
      (local669[local681 + 1] = local667[local681 + 1]),
      (local669[local681 + 2] = local667[local681 + 2] / arg377));
    let local682 = local668[local681],
      local683 = local668[local681 + 1],
      local684 = local668[local681 + 2] * arg377,
      local685 = Math.hypot(local682, local683, local684) || 1;
    ((local670[local681] = local682 / local685),
      (local670[local681 + 1] = local683 / local685),
      (local670[local681 + 2] = local684 / local685));
  }
  let local671 = new THREE_6.BufferGeometry();
  return (
    local671.setAttribute("position", new THREE_6.BufferAttribute(local669, 3)),
    local671.setAttribute("normal", new THREE_6.BufferAttribute(local670, 3)),
    local671.computeBoundingBox(),
    local671.computeBoundingSphere(),
    local671
  );
}
function export_h(arg379) {
  let local686 = export_c(arg379);
  if (!local686) return "";
  let local687 = [];
  return (
    local686.start && local687.push("起点 " + local686.start.angle + "° 斜切"),
    local686.end && local687.push("终点 " + local686.end.angle + "° 斜切"),
    local687.join(" / ")
  );
}
var export_s = "manual-specification:2026-10-27",
  value7 = {
    A: [-1, 0, 0],
    B: [0, -1, 0],
    C: [1, 0, 0],
    D: [0, 1, 0],
  },
  fn55 = (arg380) => Number.isFinite(arg380) && arg380 > 0 && arg380 <= 1000,
  fn56 = (arg381) => Number.isFinite(arg381) && Math.abs(arg381) <= 1000000,
  fn57 = (arg382, arg383, arg384) => ({
    ownerEntityId: arg382.id,
    id: arg383.id,
    partNumber: arg382.partNumber || arg382.name || arg382.id,
    reason: arg384,
  });
function fn58(arg385, arg386, arg387, arg388) {
  let local688 = (arg385.min[0] + arg385.max[0]) / 2,
    local689 = (arg385.min[1] + arg385.max[1]) / 2;
  switch (arg386) {
    case "A":
      return [arg385.max[0], local689 + arg387, arg388];
    case "B":
      return [local688 - arg387, arg385.max[1], arg388];
    case "C":
      return [arg385.min[0], local689 - arg387, arg388];
    case "D":
      return [local688 + arg387, arg385.min[1], arg388];
    default:
      return null;
  }
}
function export_t(arg389, arg390, arg391, arg392) {
  let local690 = chunk_womnmx6q_B[arg390?.profileGroup],
    local691 = value7[arg391];
  if (!local690 || !local691 || !Number.isFinite(arg392)) return null;
  let local692 = arg389?.bounds,
    local693 = local692 && fn58(local692, arg391, arg392, 0);
  if (!local693) return null;
  let local694 = (arg390.slots || []).find(
    (arg393) =>
      arg393.connectable &&
      arg393.profileAttachable &&
      arg393.localAxis.every(
        (arg394, arg395) => Math.abs(arg394 + local691[arg395]) < 0.001,
      ) &&
      Math.hypot(
        arg393.localPoint[0] - local693[0],
        arg393.localPoint[1] - local693[1],
      ) < 0.001,
  );
  if (!local694) return null;
  let local695 = chunk_womnmx6q_q(arg389, local694);
  return Number.isFinite(local695) && local695 > 0
    ? {
        diameter: local690.clearanceDiameterMm,
        counterboreDiameter: local690.counterboreDiameterMm,
        counterboreDepth: local695,
      }
    : null;
}
function export_u(arg396, arg397, arg398) {
  let local696 = [],
    local697 = [],
    local698 = arg396.manualMachining || [];
  if (!Array.isArray(local698))
    return {
      operations: local696,
      issues: [
        {
          ownerEntityId: arg396.id,
          partNumber: arg396.partNumber || arg396.name || arg396.id,
          reason: "手动加工条目结构无效",
        },
      ],
    };
  if (!local698.length)
    return {
      operations: local696,
      issues: local697,
    };
  if (arg397?.kind !== "profile" || !arg397.bounds)
    return {
      operations: local696,
      issues: [
        {
          ownerEntityId: arg396.id,
          partNumber: arg396.partNumber || arg396.name || arg396.id,
          reason: "手动加工只适用于有真实截面的型材",
        },
      ],
    };
  let local699 = arg397.bounds,
    local700 = arg398?.profiles?.[arg397.abstractId],
    local701 = chunk_womnmx6q_B[local700?.profileGroup];
  for (let local702 of local698)
    if (["throughHole", "counterbore"].includes(local702.kind)) {
      let local703 = fn58(local699, local702.face, local702.offset, local702.z),
        local704 = value7[local702.face],
        local705 = ["A", "C"].includes(local702.face)
          ? local699.max[0] - local699.min[0]
          : local699.max[1] - local699.min[1],
        local706 =
          local702.kind === "counterbore" && local702.autoSpecification
            ? export_t(arg397, local700, local702.face, local702.offset)
            : local702;
      if (!local706) {
        local697.push(
          fn57(
            arg396,
            local702,
            "所选侧面与横偏没有可核实的真实型材槽，无法计算沉孔规格",
          ),
        );
        continue;
      }
      if (
        !local703 ||
        !fn56(local702.offset) ||
        !fn56(local702.z) ||
        local702.z < 0 ||
        local702.z > arg396.length ||
        !fn55(local706.diameter) ||
        !fn55(local705) ||
        (local702.kind === "counterbore" &&
          (!fn55(local706.counterboreDiameter) ||
            local706.counterboreDiameter <= local706.diameter ||
            !fn55(local706.counterboreDepth) ||
            local706.counterboreDepth > local705))
      ) {
        local697.push(
          fn57(
            arg396,
            local702,
            "手动孔坐标、孔径或沉孔深度无效；检查型材改长后的 z 位置",
          ),
        );
        continue;
      }
      let local707 = ["A", "C"].includes(local702.face)
          ? [local699.min[1], local699.max[1]]
          : [local699.min[0], local699.max[0]],
        local708 = ["A", "C"].includes(local702.face)
          ? local703[1]
          : local703[0],
        local709 =
          (local702.kind === "counterbore"
            ? local706.counterboreDiameter
            : local706.diameter) / 2;
      if (
        local702.z < local709 - 0.001 ||
        local702.z > arg396.length - local709 + 0.001 ||
        local708 < local707[0] + local709 - 0.001 ||
        local708 > local707[1] - local709 + 0.001
      ) {
        local697.push(
          fn57(
            arg396,
            local702,
            "完整孔口越出型材有限侧面；检查横偏、距端距离与型材长度",
          ),
        );
        continue;
      }
      local696.push({
        id: local702.id,
        ownerEntityId: arg396.id,
        kind: local702.kind,
        recipeId: "manual-" + local702.kind,
        face: local702.face,
        offset: local702.offset,
        z: local702.z,
        localOrigin: local703,
        localAxis: local704,
        parameters: {
          diameter: local706.diameter,
          depth: local705,
          ...(local702.kind === "counterbore"
            ? {
                secondDiameter: local706.counterboreDiameter,
                secondDepth: local706.counterboreDepth,
              }
            : {}),
        },
        provenance: "manual-specification",
        geometryEffect: "cut",
        sourceHash: export_s,
      });
    } else {
      if (local702.kind === "tapAnnotation") {
        let local710 =
            local702.thread ||
            (local701
              ? local701.thread === "M6"
                ? "M6x1.0"
                : "M8x1.25"
              : null),
          local711 = local702.effectiveDepthMm ?? 60,
          local712 = local702.localXY,
          local713 = local702.holeKey
            ? local700?.holes?.find((arg399) => arg399.key === local702.holeKey)
            : null;
        if (
          !["start", "end"].includes(local702.end) ||
          !Array.isArray(local712) ||
          local712.length !== 2 ||
          local712.some((arg400) => !fn56(arg400)) ||
          local712[0] < local699.min[0] - 0.001 ||
          local712[0] > local699.max[0] + 0.001 ||
          local712[1] < local699.min[1] - 0.001 ||
          local712[1] > local699.max[1] + 0.001 ||
          !["M6x1.0", "M8x1.25"].includes(local710) ||
          !fn55(local711) ||
          local711 > arg396.length ||
          (local702.holeKey &&
            (!local713 ||
              Math.hypot(
                local712[0] - local713.localPoint[0],
                local712[1] - local713.localPoint[1],
              ) > 0.001))
        ) {
          local697.push(
            fn57(
              arg396,
              local702,
              "端面攻丝位置、螺纹或有效深度无效；检查型材长度",
            ),
          );
          continue;
        }
        local696.push({
          id: local702.id,
          ownerEntityId: arg396.id,
          kind: "tapAnnotation",
          end: local702.end === "start" ? "A" : "B",
          localXY: [...local712],
          ...(local702.holeKey
            ? {
                holeKey: local702.holeKey,
              }
            : {}),
          thread: local710,
          effectiveDepthMm: local711,
          provenance: "manual-specification",
          geometryEffect: "none",
          sourceHash: export_s,
        });
      } else local697.push(fn57(arg396, local702, "未知手动加工类型"));
    }
  return {
    operations: local696,
    issues: local697,
  };
}
function export_v(
  arg401,
  arg402,
  { ownerIds: arg403, recordIds: arg404 } = {},
) {
  let local714 = arg404 ? new Set(arg404) : null,
    local715 = arg403
      ? new Set(arg403)
      : local714
        ? new Set(
            (arg401.connections || [])
              .filter((arg405) => local714.has(arg405.id))
              .flatMap((arg406) =>
                ["end-cap", "floor-mount"].includes(arg406.kind)
                  ? [arg406.hostEntityId]
                  : arg406.profileIds || [
                      arg406.srcEntityId,
                      arg406.dstEntityId,
                    ],
              ),
          )
        : null,
    local716 = new Map(),
    local717 = [],
    local718 = new Set(),
    local719 = new Map(),
    local720 = new Map(),
    local721 = new Map(),
    local722 = new Map(arg401.entities.map((arg407) => [arg407.id, arg407])),
    fn68 = (arg408) => Math.round(arg408 * 100000) / 100000,
    fn69 = (arg409) =>
      arg409.localOrigin.map((arg410, arg411) =>
        arg411 === 2 && arg409.endAnchor
          ? arg410 + local722.get(arg409.ownerEntityId).length
          : arg410,
      ),
    fn70 = (arg412) => {
      if (!["throughHole", "accessHole", "counterbore"].includes(arg412.kind))
        return null;
      let local723 = local722.get(arg412.ownerEntityId),
        local724 = arg401.definitions[local723?.componentId]?.bounds,
        local725 = arg412.parameters,
        local726 = arg412.localAxis,
        local727 = fn69(arg412);
      if (
        !local724 ||
        !local725 ||
        !Array.isArray(local726) ||
        !Array.isArray(local727)
      )
        return null;
      let local728 = local726.findIndex((arg413) => Math.abs(arg413) > 0.999);
      if (
        local728 < 0 ||
        local726.some(
          (arg414, arg415) => arg415 !== local728 && Math.abs(arg414) > 0.0001,
        )
      )
        return null;
      let local729 = local727[local728] + local726[local728] * local725.depth,
        local730 = Math.min(local727[local728], local729),
        local731 = Math.max(local727[local728], local729);
      return Math.abs(local730 - local724.min[local728]) > 0.001 ||
        Math.abs(local731 - local724.max[local728]) > 0.001
        ? null
        : JSON.stringify([
            local728,
            ...local727
              .filter((arg416, arg417) => arg417 !== local728)
              .map(fn68),
            fn68(local730),
            fn68(local731),
          ]);
    },
    fn71 = (arg418) => {
      let local732 = arg418.ownerEntityId;
      if (local715 && !local715.has(local732)) return;
      (local716.has(local732) ||
        (local716.set(local732, []),
        local719.set(local732, new Map()),
        local720.set(local732, new Map())),
        local721.has(local732) || local721.set(local732, new Map()));
      let local733 = fn70(arg418),
        local734 = local733 && local721.get(local732).get(local733);
      if (
        local734 &&
        Math.abs(local734.diameter - arg418.parameters.diameter) > 0.00001
      ) {
        (local717.push({
          ownerEntityId: local732,
          reason: "同轴贯穿孔存在不同孔径规格",
        }),
          local718.add(local732));
        return;
      }
      if (
        local734 &&
        ["throughHole", "accessHole"].includes(local734.operation.kind) &&
        ["throughHole", "accessHole"].includes(arg418.kind)
      ) {
        local734.operation.sources.push({
          origin: arg418.origin,
          sourceId: arg418.sourceId,
        });
        return;
      }
      let local735 =
          arg418.kind === "tapAnnotation"
            ? ["tap", arg418.end, arg418.localXY]
            : ["cut", fn69(arg418), arg418.localAxis],
        local736 = JSON.stringify(local735),
        local737 = ["throughHole", "accessHole"].includes(arg418.kind)
          ? "throughHole"
          : arg418.kind,
        local738 = JSON.stringify([
          local737,
          local735,
          arg418.parameters,
          arg418.thread,
          arg418.effectiveDepthMm,
        ]),
        local739 = local720.get(local732).get(local736);
      if (local739 && local739 !== local738) {
        (local717.push({
          ownerEntityId: local732,
          reason: "同一加工位置存在不同孔径、螺纹或深度规格",
        }),
          local718.add(local732));
        return;
      }
      if (
        (local720.get(local732).set(local736, local738),
        local719.get(local732).has(local738))
      ) {
        local719.get(local732).get(local738).sources.push({
          origin: arg418.origin,
          sourceId: arg418.sourceId,
        });
        return;
      }
      let local740 = {
        ...arg418,
        sources: [
          {
            origin: arg418.origin,
            sourceId: arg418.sourceId,
          },
        ],
      };
      (local719.get(local732).set(local738, local740),
        local716.get(local732).push(local740),
        local733 &&
          !local734 &&
          local721.get(local732).set(local733, {
            diameter: arg418.parameters.diameter,
            operation: local740,
          }));
    };
  for (let local741 of arg401.entities) {
    if (
      !local741.manualMachining?.length ||
      (local715 && !local715.has(local741.id))
    )
      continue;
    let local742 = export_u(
      local741,
      arg401.definitions[local741.componentId],
      arg402,
    );
    (local717.push(...local742.issues),
      local742.issues.length && local718.add(local741.id));
    for (let local743 of local742.operations)
      fn71({
        ...local743,
        origin: "manual",
        sourceId: local743.id,
        operationKey: local741.id + ":" + local743.id,
      });
  }
  for (let local744 of arg401.connections || []) {
    let local745 = ["end-cap", "floor-mount"].includes(local744.kind)
      ? [local744.hostEntityId]
      : local744.profileIds || [local744.srcEntityId, local744.dstEntityId];
    if (local715 && !local745.some((arg419) => local715.has(arg419))) continue;
    let local746 = export_r(arg401, local744, arg402);
    if (local746.state !== "valid") {
      (local715 || local714) &&
        local717.push({
          recordId: local744.id,
          ownerEntityIds: local745,
          reason: local746.reason,
        });
      continue;
    }
    for (let local747 of local744.machining || [])
      fn71({
        ...local747,
        origin: "connection",
        sourceId: local744.id,
        operationKey: local747.ownerEntityId + ":" + local747.id,
      });
  }
  for (let local748 of local718) local716.delete(local748);
  for (let local749 of local716.values())
    local749.sort((arg420, arg421) => arg420.id.localeCompare(arg421.id));
  return {
    operations: [...local716.values()].flat(),
    byOwner: local716,
    issues: local717,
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
  export_r as r,
  export_s as s,
  export_t as t,
  export_u as u,
  export_v as v,
};
