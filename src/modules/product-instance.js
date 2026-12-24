// 模块：product-instance
// 职责：成品实例参数、散件约束与整体改尺寸
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { createEntityFingerprint as cloneUtils_createEntityFingerprint } from "./clone-utils.js";
function export_a(
  arg1,
  { kind: arg2, instanceId: arg3, origin: arg4, params: arg5, anchor: arg6 },
) {
  let local1 = arg1.entities.filter((arg7) => arg7.productId === arg3),
    local2 = arg1.connections.filter((arg8) =>
      local1.some(
        (arg9) =>
          arg8.profileIds?.includes(arg9.id) ||
          arg8.srcEntityId === arg9.id ||
          arg8.dstEntityId === arg9.id,
      ),
    ),
    local3 = arg1.assemblyNodes.filter((arg10) =>
      local2.some((arg11) => arg10.memberConnectionIds.includes(arg11.id)),
    );
  return (
    (arg6.productSpec = {
      kind: arg2,
      version: 1,
      ...arg5,
      instanceId: arg3,
      origin: arg4,
      memberIds: local1.map((arg12) => arg12.id),
      connectionIds: local2.map((arg13) => arg13.id),
      nodeIds: local3.map((arg14) => arg14.id),
      anchorPosition: [...arg6.position],
      memberGeometry: Object.fromEntries(
        local1.map((arg15) => [
          arg15.id,
          {
            position: [...arg15.position],
            fingerprint: cloneUtils_createEntityFingerprint(arg15),
          },
        ]),
      ),
      connectionGeometry: Object.fromEntries(
        local2.map((arg16) => [arg16.id, JSON.stringify(arg16)]),
      ),
    }),
    {
      members: local1,
      connections: local2,
      nodes: local3,
    }
  );
}
function export_b(arg17, arg18, arg19) {
  let local4 = arg17.entities.find(
      (arg20) =>
        arg20.productId === arg18?.productId &&
        arg20.productSpec?.kind === arg19,
    ),
    local5 = local4?.productSpec;
  if (
    !local5 ||
    local5.instanceId !== local4.productId ||
    !local5.memberIds.includes(local4.id)
  )
    throw Error("此成品尺寸参数与实例不匹配");
  let local6 = arg17.entities.filter(
      (arg21) => arg21.productId === local5.instanceId,
    ),
    local7 = local4.position.map(
      (arg22, arg23) => arg22 - local5.anchorPosition[arg23],
    );
  if (
    local6.length !== local5.memberIds.length ||
    local6.some(
      (arg24) =>
        !local5.memberIds.includes(arg24.id) ||
        arg24.locked ||
        (arg24.hidden && !local5.baselineEntities?.[arg24.id]?.hidden) ||
        !local5.memberGeometry[arg24.id] ||
        arg24.position.some(
          (arg25, arg26) =>
            Math.abs(
              arg25 -
                local5.memberGeometry[arg24.id].position[arg26] -
                local7[arg26],
            ) > 0.001,
        ) ||
        cloneUtils_createEntityFingerprint(arg24) !==
          local5.memberGeometry[arg24.id].fingerprint,
    )
  )
    throw Error("成品散件已单独修改、隐藏或锁定，请先还原后再整体改尺寸");
  let local8 = arg17.connections.filter((arg27) =>
    local5.connectionIds.includes(arg27.id),
  );
  if (
    local8.length !== local5.connectionIds.length ||
    local8.some(
      (arg28) => JSON.stringify(arg28) !== local5.connectionGeometry[arg28.id],
    ) ||
    arg17.assemblyNodes.filter((arg29) => local5.nodeIds.includes(arg29.id))
      .length !== local5.nodeIds.length
  )
    throw Error("成品连接加工记录已改动，请先还原后再整体改尺寸");
  let local9 = new Set(local5.memberIds),
    fn1 = (arg30) =>
      [
        arg30.srcEntityId,
        arg30.dstEntityId,
        ...(arg30.profileIds || []),
        ...(arg30.connectorEntityIds || []),
        ...(arg30.machining || []).map((arg31) => arg31.ownerEntityId),
        ...(arg30.hardware || []).map((arg32) => arg32.entityId),
      ].some((arg33) => local9.has(arg33));
  if (
    arg17.connections.some(
      (arg34) => !local5.connectionIds.includes(arg34.id) && fn1(arg34),
    ) ||
    arg17.assemblyNodes.some(
      (arg35) =>
        !local5.nodeIds.includes(arg35.id) &&
        arg35.profileIds?.some((arg36) => local9.has(arg36)),
    ) ||
    arg17.entities.some(
      (arg37) =>
        !local9.has(arg37.id) &&
        ((arg37.connectionId &&
          local5.connectionIds.includes(arg37.connectionId)) ||
          (arg37.mount &&
            [
              arg37.mount.leftRailId,
              arg37.mount.rightRailId,
              ...(arg37.mount.frontPostIds || []),
            ].some((arg38) => local9.has(arg38))) ||
          (arg37.boardSegment && local9.has(arg37.boardSegment.designId)) ||
          (arg37.boardFastenerMount &&
            [
              arg37.boardFastenerMount.boardId,
              arg37.boardFastenerMount.referenceProfileId,
            ].some((arg39) => local9.has(arg39))) ||
          arg37.boardSurface?.frame?.references?.some((arg40) =>
            local9.has(arg40.id),
          ) ||
          (!local5.baselineEntities &&
            arg37.endpoints?.some((arg41) => local9.has(arg41.ref?.entityId)))),
    )
  )
    throw Error("其他散件或连接记录引用此成品，请先解除外部关联再改尺寸");
  let local10 = {
    ...arg17,
    entities: arg17.entities.filter((arg42) => !local9.has(arg42.id)),
    connections: arg17.connections.filter(
      (arg43) => !local5.connectionIds.includes(arg43.id),
    ),
    assemblyNodes: arg17.assemblyNodes.filter(
      (arg44) => !local5.nodeIds.includes(arg44.id),
    ),
  };
  return {
    anchor: local4,
    spec: local5,
    delta: local7,
    baseState: local10,
  };
}
function export_c(arg45, arg46) {
  let local11 = {
    ...arg45.definitions,
  };
  for (let [local12, local13] of Object.entries(arg46.definitions)) {
    let local14 = local11[local12];
    if (local14 && local14.meshHash !== local13.meshHash)
      throw Error("成品组件定义与当前工程冲突：" + local12);
    local11[local12] = local13;
  }
  return {
    ...arg45,
    definitions: local11,
    entities: [...arg45.entities, ...arg46.entities],
    connections: [...arg45.connections, ...arg46.connections],
    assemblyNodes: [...arg45.assemblyNodes, ...arg46.assemblyNodes],
    assets: {
      ...arg45.assets,
      ...arg46.assets,
    },
  };
}
var export_d = "basic-profile-frame",
  export_e = Object.freeze({
    width: 1200,
    depth: 600,
    height: 800,
  }),
  export_f = (arg47) => {
    let local15 = arg47.filter(
      (arg48) =>
        arg48.kind === "profile" &&
        arg48.mesh &&
        Math.abs(arg48.bounds.size[0] - arg48.bounds.size[1]) < 0.000001,
    );
    return (
      local15.find((arg49) => arg49.abstractId === "PROF30-PUBLIC-3030L") ||
      local15.find((arg50) => arg50.abstractId === "PROF30-3030L") ||
      local15[0]
    );
  };
async function export_g(
  arg51,
  arg52,
  {
    origin: arg53 = [0, 0, 0],
    instanceId: arg54 = crypto.randomUUID(),
    baseState: arg55 = null,
  } = {},
) {
  let local16 = await arg51.catalog.load(arg52.profile),
    local17 = arg51.tools.kit.profileLengthValue(arg52.width),
    local18 = arg51.tools.kit.profileLengthValue(arg52.depth),
    local19 = arg51.tools.kit.profileLengthValue(arg52.height),
    local20 = local16.bounds.size[0];
  if (Math.abs(local16.bounds.size[1] - local20) > 0.000001)
    throw Error("方形框架需要方形截面型材");
  if (Math.min(local17, local18, local19) <= local20 * 3)
    throw Error("框架尺寸必须大于型材截面尺寸的三倍");
  if (
    Math.max(local17 - 2 * local20, local18 - 2 * local20, local19) >
    local16.maxLength
  )
    throw Error("杆件超出目录中的最大长度");
  let local21 = {
      entities: [],
      connections: [],
      assemblyNodes: [],
      definitions: {
        [local16.id]: local16,
      },
      assets: {},
    },
    local22 = arg51.THREE,
    fn2 = (arg56) => arg56.map((arg57, arg58) => arg57 + arg53[arg58]),
    fn3 = (arg59, arg60, arg61) => {
      let local24 = new local22.Vector3(...fn2(arg59)),
        local25 = new local22.Vector3(...fn2(arg60)),
        local26 = local24.distanceTo(local25),
        local27 = new local22.Quaternion().setFromUnitVectors(
          new local22.Vector3(0, 0, 1),
          local25.clone().sub(local24).normalize(),
        ),
        local28 = new local22.Vector3(
          (local16.bounds.min[0] + local16.bounds.max[0]) / 2,
          (local16.bounds.min[1] + local16.bounds.max[1]) / 2,
          0,
        );
      local21.entities.push(
        arg51.model.entity("component", {
          name: arg61,
          componentId: local16.id,
          position: local24.sub(local28.applyQuaternion(local27)).toArray(),
          quaternion: local27.toArray(),
          length: local26,
          productId: arg54,
        }),
      );
    };
  for (let local29 of [local20 / 2, local17 - local20 / 2])
    for (let local30 of [local20 / 2, local18 - local20 / 2])
      fn3([local29, local30, 0], [local29, local30, local19], "立柱");
  for (let local31 of [local20 / 2, local19 - local20 / 2]) {
    for (let local32 of [local20 / 2, local18 - local20 / 2])
      fn3(
        [local20, local32, local31],
        [local17 - local20, local32, local31],
        "横梁",
      );
    for (let local33 of [local20 / 2, local17 - local20 / 2])
      fn3(
        [local33, local20, local31],
        [local33, local18 - local20, local31],
        "纵梁",
      );
  }
  let local23 = local21.entities[0];
  return (
    export_a(local21, {
      kind: export_d,
      instanceId: arg54,
      origin: arg53,
      params: {
        profile: local16.id,
        width: local17,
        depth: local18,
        height: local19,
      },
      anchor: local23,
    }),
    {
      state: export_c(arg55 || arg51.document.read(), local21),
      anchor: local23,
      instanceId: arg54,
    }
  );
}
async function export_h(arg62, arg63, arg64) {
  let local34 = arg62.document.read(),
    {
      spec: local35,
      delta: local36,
      baseState: local37,
    } = export_b(local34, arg63, export_d),
    local38 = await export_g(arg62, arg64, {
      origin: local35.origin.map((arg65, arg66) => arg65 + local36[arg66]),
      instanceId: local35.instanceId,
      baseState: local37,
    });
  if (JSON.stringify(arg62.document.read()) !== JSON.stringify(local34))
    throw Error("工程已变化，请重新修改成品");
  return (
    arg62.document.transact("修改方形框架尺寸", (arg67) =>
      Object.assign(arg67, local38.state),
    ),
    arg62.document.select([local38.anchor.id]),
    arg62.view.fit(),
    local38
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
};
