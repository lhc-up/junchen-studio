// 模块：product-instance
// 职责：成品实例参数、散件约束与整体改尺寸
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { createEntityFingerprint as cloneUtils_createEntityFingerprint } from "../core/clone-utils.js";
function captureProductInstanceSpec(
  doc,
  { kind: spec_2, instanceId: arg3, origin: arg4, params: arg5, anchor: arg6 },
) {
  let members_2 = doc.entities.filter((arg7) => arg7.productId === arg3),
    connections_2 = doc.connections.filter((arg8) =>
      members_2.some(
        (arg9) =>
          arg8.profileIds?.includes(arg9.id) ||
          arg8.srcEntityId === arg9.id ||
          arg8.dstEntityId === arg9.id,
      ),
    ),
    nodes_2 = doc.assemblyNodes.filter((arg10) =>
      connections_2.some((arg11) =>
        arg10.memberConnectionIds.includes(arg11.id),
      ),
    );
  return (
    (arg6.productSpec = {
      kind: spec_2,
      version: 1,
      ...arg5,
      instanceId: arg3,
      origin: arg4,
      memberIds: members_2.map((arg12) => arg12.id),
      connectionIds: connections_2.map((arg13) => arg13.id),
      nodeIds: nodes_2.map((arg14) => arg14.id),
      anchorPosition: [...arg6.position],
      memberGeometry: Object.fromEntries(
        members_2.map((arg15) => [
          arg15.id,
          {
            position: [...arg15.position],
            fingerprint: cloneUtils_createEntityFingerprint(arg15),
          },
        ]),
      ),
      connectionGeometry: Object.fromEntries(
        connections_2.map((arg16) => [arg16.id, JSON.stringify(arg16)]),
      ),
    }),
    {
      members: members_2,
      connections: connections_2,
      nodes: nodes_2,
    }
  );
}
function resolveProductResizeContext(doc_2, entity_2, kind_2) {
  let member = doc_2.entities.find(
      (arg20) =>
        arg20.productId === entity_2?.productId &&
        arg20.productSpec?.kind === kind_2,
    ),
    productSpec_2 = member?.productSpec;
  if (
    !productSpec_2 ||
    productSpec_2.instanceId !== member.productId ||
    !productSpec_2.memberIds.includes(member.id)
  )
    throw Error("此成品尺寸参数与实例不匹配");
  let members_3 = doc_2.entities.filter(
      (arg21) => arg21.productId === productSpec_2.instanceId,
    ),
    delta_2 = member.position.map(
      (arg22, arg23) => arg22 - productSpec_2.anchorPosition[arg23],
    );
  if (
    members_3.length !== productSpec_2.memberIds.length ||
    members_3.some(
      (arg24) =>
        !productSpec_2.memberIds.includes(arg24.id) ||
        arg24.locked ||
        (arg24.hidden && !productSpec_2.baselineEntities?.[arg24.id]?.hidden) ||
        !productSpec_2.memberGeometry[arg24.id] ||
        arg24.position.some(
          (arg25, arg26) =>
            Math.abs(
              arg25 -
                productSpec_2.memberGeometry[arg24.id].position[arg26] -
                delta_2[arg26],
            ) > 0.001,
        ) ||
        cloneUtils_createEntityFingerprint(arg24) !==
          productSpec_2.memberGeometry[arg24.id].fingerprint,
    )
  )
    throw Error("成品散件已单独修改、隐藏或锁定，请先还原后再整体改尺寸");
  let local8 = doc_2.connections.filter((arg27) =>
    productSpec_2.connectionIds.includes(arg27.id),
  );
  if (
    local8.length !== productSpec_2.connectionIds.length ||
    local8.some(
      (arg28) =>
        JSON.stringify(arg28) !== productSpec_2.connectionGeometry[arg28.id],
    ) ||
    doc_2.assemblyNodes.filter((arg29) =>
      productSpec_2.nodeIds.includes(arg29.id),
    ).length !== productSpec_2.nodeIds.length
  )
    throw Error("成品连接加工记录已改动，请先还原后再整体改尺寸");
  let local9 = new Set(productSpec_2.memberIds),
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
    doc_2.connections.some(
      (arg34) => !productSpec_2.connectionIds.includes(arg34.id) && fn1(arg34),
    ) ||
    doc_2.assemblyNodes.some(
      (arg35) =>
        !productSpec_2.nodeIds.includes(arg35.id) &&
        arg35.profileIds?.some((arg36) => local9.has(arg36)),
    ) ||
    doc_2.entities.some(
      (arg37) =>
        !local9.has(arg37.id) &&
        ((arg37.connectionId &&
          productSpec_2.connectionIds.includes(arg37.connectionId)) ||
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
          (!productSpec_2.baselineEntities &&
            arg37.endpoints?.some((arg41) => local9.has(arg41.ref?.entityId)))),
    )
  )
    throw Error("其他散件或连接记录引用此成品，请先解除外部关联再改尺寸");
  let baseState_2 = {
    ...doc_2,
    entities: doc_2.entities.filter((arg42) => !local9.has(arg42.id)),
    connections: doc_2.connections.filter(
      (arg43) => !productSpec_2.connectionIds.includes(arg43.id),
    ),
    assemblyNodes: doc_2.assemblyNodes.filter(
      (arg44) => !productSpec_2.nodeIds.includes(arg44.id),
    ),
  };
  return {
    anchor: member,
    spec: productSpec_2,
    delta: delta_2,
    baseState: baseState_2,
  };
}
function mergeProductAssembly(baseState_3, assembly) {
  let definitions_2 = {
    ...baseState_3.definitions,
  };
  for (let [local12, local13] of Object.entries(assembly.definitions)) {
    let local14 = definitions_2[local12];
    if (local14 && local14.meshHash !== local13.meshHash)
      throw Error("成品组件定义与当前工程冲突：" + local12);
    definitions_2[local12] = local13;
  }
  return {
    ...baseState_3,
    definitions: definitions_2,
    entities: [...baseState_3.entities, ...assembly.entities],
    connections: [...baseState_3.connections, ...assembly.connections],
    assemblyNodes: [...baseState_3.assemblyNodes, ...assembly.assemblyNodes],
    assets: {
      ...baseState_3.assets,
      ...assembly.assets,
    },
  };
}
var BASIC_FRAME_KIND = "basic-profile-frame",
  BASIC_FRAME_DEFAULTS = Object.freeze({
    width: 1200,
    depth: 600,
    height: 800,
  }),
  pickSquareProfileDefinition = (catalogItems) => {
    let squareProfiles = catalogItems.filter(
      (arg48) =>
        arg48.kind === "profile" &&
        arg48.mesh &&
        Math.abs(arg48.bounds.size[0] - arg48.bounds.size[1]) < 0.000001,
    );
    return (
      squareProfiles.find(
        (arg49) => arg49.abstractId === "PROF30-PUBLIC-3030L",
      ) ||
      squareProfiles.find((arg50) => arg50.abstractId === "PROF30-3030L") ||
      squareProfiles[0]
    );
  };
async function buildBasicFrameProductState(
  app,
  params_2,
  {
    origin: origin_2 = [0, 0, 0],
    instanceId: instanceId_2 = crypto.randomUUID(),
    baseState: baseState_4 = null,
  } = {},
) {
  let definition = await app.catalog.load(params_2.profile),
    width_2 = app.tools.kit.profileLengthValue(params_2.width),
    depth_2 = app.tools.kit.profileLengthValue(params_2.depth),
    height_2 = app.tools.kit.profileLengthValue(params_2.height),
    sectionSize = definition.bounds.size[0];
  if (Math.abs(definition.bounds.size[1] - sectionSize) > 0.000001)
    throw Error("方形框架需要方形截面型材");
  if (Math.min(width_2, depth_2, height_2) <= sectionSize * 3)
    throw Error("框架尺寸必须大于型材截面尺寸的三倍");
  if (
    Math.max(width_2 - 2 * sectionSize, depth_2 - 2 * sectionSize, height_2) >
    definition.maxLength
  )
    throw Error("杆件超出目录中的最大长度");
  let local21 = {
      entities: [],
      connections: [],
      assemblyNodes: [],
      definitions: {
        [definition.id]: definition,
      },
      assets: {},
    },
    local22 = app.THREE,
    fn2 = (arg56) => arg56.map((arg57, arg58) => arg57 + origin_2[arg58]),
    fn3 = (arg59, arg60, arg61) => {
      let local24 = new local22.Vector3(...fn2(arg59)),
        local25 = new local22.Vector3(...fn2(arg60)),
        local26 = local24.distanceTo(local25),
        local27 = new local22.Quaternion().setFromUnitVectors(
          new local22.Vector3(0, 0, 1),
          local25.clone().sub(local24).normalize(),
        ),
        local28 = new local22.Vector3(
          (definition.bounds.min[0] + definition.bounds.max[0]) / 2,
          (definition.bounds.min[1] + definition.bounds.max[1]) / 2,
          0,
        );
      local21.entities.push(
        app.model.entity("component", {
          name: arg61,
          componentId: definition.id,
          position: local24.sub(local28.applyQuaternion(local27)).toArray(),
          quaternion: local27.toArray(),
          length: local26,
          productId: instanceId_2,
        }),
      );
    };
  for (let local29 of [sectionSize / 2, width_2 - sectionSize / 2])
    for (let local30 of [sectionSize / 2, depth_2 - sectionSize / 2])
      fn3([local29, local30, 0], [local29, local30, height_2], "立柱");
  for (let local31 of [sectionSize / 2, height_2 - sectionSize / 2]) {
    for (let local32 of [sectionSize / 2, depth_2 - sectionSize / 2])
      fn3(
        [sectionSize, local32, local31],
        [width_2 - sectionSize, local32, local31],
        "横梁",
      );
    for (let local33 of [sectionSize / 2, width_2 - sectionSize / 2])
      fn3(
        [local33, sectionSize, local31],
        [local33, depth_2 - sectionSize, local31],
        "纵梁",
      );
  }
  let local23 = local21.entities[0];
  return (
    captureProductInstanceSpec(local21, {
      kind: BASIC_FRAME_KIND,
      instanceId: instanceId_2,
      origin: origin_2,
      params: {
        profile: definition.id,
        width: width_2,
        depth: depth_2,
        height: height_2,
      },
      anchor: local23,
    }),
    {
      state: mergeProductAssembly(baseState_4 || app.document.read(), local21),
      anchor: local23,
      instanceId: instanceId_2,
    }
  );
}
async function resizeBasicFrameProduct(app_2, entity_3, nextParams) {
  let local34 = app_2.document.read(),
    {
      spec: local35,
      delta: local36,
      baseState: local37,
    } = resolveProductResizeContext(local34, entity_3, BASIC_FRAME_KIND),
    local38 = await buildBasicFrameProductState(app_2, nextParams, {
      origin: local35.origin.map((arg65, arg66) => arg65 + local36[arg66]),
      instanceId: local35.instanceId,
      baseState: local37,
    });
  if (JSON.stringify(app_2.document.read()) !== JSON.stringify(local34))
    throw Error("工程已变化，请重新修改成品");
  return (
    app_2.document.transact("修改方形框架尺寸", (arg67) =>
      Object.assign(arg67, local38.state),
    ),
    app_2.document.select([local38.anchor.id]),
    app_2.view.fit(),
    local38
  );
}
export {
  captureProductInstanceSpec,
  resolveProductResizeContext,
  mergeProductAssembly,
  BASIC_FRAME_KIND,
  BASIC_FRAME_DEFAULTS,
  pickSquareProfileDefinition,
  buildBasicFrameProductState,
  resizeBasicFrameProduct,
};
