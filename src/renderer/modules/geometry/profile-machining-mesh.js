// 模块：profile-machining-mesh
// 职责：型材加工网格与钻孔封闭性校验
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  s as hardwareGeometry_s,
  v as hardwareGeometry_v,
} from "../features/hardware-geometry.js";
import {
  A as geometryCore_A,
  B as geometryCore_B,
  p as geometryCore_p,
} from "./geometry-core.js";
var nearEqual = (a, b) => Math.abs(a - b) < 0.00001,
  isValidDiameter = (value) =>
    Number.isFinite(value) && value > 0 && value <= 1000,
  isValidLength = (value_2) =>
    Number.isFinite(value_2) && value_2 > 0 && value_2 <= 1000000;
function buildClosedProfileBaseMesh(profile, targetLength, definition_2) {
  profile = geometryCore_p(profile, definition_2);
  let local1 = [],
    local2 = [],
    local3 = new Map(),
    local4 = targetLength / profile.baseLength;
  if (!isValidLength(profile.baseLength) || !isValidLength(targetLength))
    throw Error("型材加工基准长度无效");
  let fn6 = (arg8, arg9) => {
    let local7 = arg8[arg9 * 3],
      local8 = arg8[arg9 * 3 + 1],
      local9 = arg8[arg9 * 3 + 2] * local4,
      local10 = [local7, local8, local9]
        .map((arg10) => Math.round(arg10 * 1000000))
        .join(",");
    return (
      local3.has(local10) ||
        (local3.set(local10, local1.length / 3),
        local1.push(local7, local8, local9)),
      local3.get(local10)
    );
  };
  for (let local11 of profile.parts)
    for (let local12 = 0; local12 < local11.indices.length; local12 += 3) {
      let local13 = [0, 1, 2].map((arg11) =>
        fn6(local11.positions, local11.indices[local12 + arg11]),
      );
      new Set(local13).size === 3 && local2.push(...local13);
    }
  if (local1.length / 3 > 1000000 || local2.length / 3 > 2000000)
    throw Error("型材加工网格过大");
  let local5 = new Map(),
    local6 = 0;
  for (let local14 = 0; local14 < local2.length; local14 += 3) {
    let local15 = local2.slice(local14, local14 + 3),
      local16 = local1.slice(local15[0] * 3, local15[0] * 3 + 3),
      local17 = local1.slice(local15[1] * 3, local15[1] * 3 + 3),
      local18 = local1.slice(local15[2] * 3, local15[2] * 3 + 3);
    local6 +=
      (local16[0] * (local17[1] * local18[2] - local17[2] * local18[1]) +
        local16[1] * (local17[2] * local18[0] - local17[0] * local18[2]) +
        local16[2] * (local17[0] * local18[1] - local17[1] * local18[0])) /
      6;
    for (let local19 = 0; local19 < 3; local19++) {
      let local20 = local15[local19],
        local21 = local15[(local19 + 1) % 3],
        local22 =
          local20 < local21 ? local20 + "," + local21 : local21 + "," + local20;
      (local5.has(local22) || local5.set(local22, []),
        local5.get(local22).push(local20 < local21 ? 1 : -1));
    }
  }
  if (
    local6 <= 0 ||
    [...local5.values()].some(
      (arg12) => arg12.length !== 2 || arg12[0] === arg12[1],
    )
  )
    throw Error("原型材网格不封闭，拒绝钻孔");
  return {
    vertices: local1,
    triangles: local2,
  };
}
function validateMachiningFeature(feature, entity, definition) {
  let { parameters: local23 } = feature,
    local24 = feature.localAxis,
    local25 = feature.localOrigin,
    local26 =
      feature.provenance === "manual-specification"
        ? hardwareGeometry_s
        : ["user-specification", "jlcfa-process"].includes(feature.provenance)
          ? geometryCore_A
          : definition.sourceHash;
  if (
    feature.sourceHash !== local26 ||
    !Array.isArray(local24) ||
    local24.length !== 3 ||
    local24.some((arg16) => !Number.isFinite(arg16)) ||
    !nearEqual(Math.hypot(...local24), 1) ||
    !Array.isArray(local25) ||
    local25.length !== 3 ||
    local25.some((arg17) => !Number.isFinite(arg17))
  )
    throw Error("加工坐标或目录哈希无效");
  if (
    !isValidDiameter(local23.diameter) ||
    !isValidDiameter(local23.depth) ||
    local23.depth > Math.max(entity.length, 1000)
  )
    throw Error("加工孔径或深度超限");
  if (feature.kind === "crossBlind") {
    let local28 = definition.bores[feature.recipeId];
    if (
      local28?.bore_type !== "CROSS_BLIND" ||
      ![
        local23.diameter,
        local23.depth,
        local23.secondDiameter,
        local23.secondDepth,
      ].every(isValidDiameter) ||
      local23.secondDepth > local23.depth ||
      !nearEqual(local23.diameter, local28.normalized?.diameterMm) ||
      !nearEqual(local23.depth, local28.normalized?.depthMm) ||
      !nearEqual(local23.secondDiameter, local28.normalized?.value2Mm) ||
      !nearEqual(local23.secondDepth, local28.normalized?.value3Mm)
    )
      throw Error("横衬套阶梯孔参数与源配方不符");
  } else {
    if (feature.kind === "endTap") {
      let local29 = definition.taps[feature.recipeId];
      if (
        local29?.bore_type !== "END_TAP" ||
        !nearEqual(local23.diameter, local29.diameter) ||
        !nearEqual(local23.depth, local29.depth)
      )
        throw Error("端面攻丝底孔与源配方不符");
    } else {
      if (feature.kind === "counterbore") {
        let local30 = definition.counterbores[feature.recipeId],
          local31 = Object.values(geometryCore_B).find(
            (arg18) => "user-" + arg18.key === feature.recipeId,
          ),
          local32 =
            !isValidDiameter(local23.secondDiameter) ||
            !isValidDiameter(local23.secondDepth) ||
            local23.secondDepth > local23.depth,
          local33 =
            feature.provenance === "manual-specification"
              ? feature.recipeId !== "manual-counterbore"
              : feature.provenance === "user-specification"
                ? !local31 ||
                  !nearEqual(local23.diameter, local31.clearanceDiameterMm) ||
                  !nearEqual(
                    local23.secondDiameter,
                    local31.counterboreDiameterMm,
                  )
                : !local30 ||
                  !nearEqual(local23.diameter, local30.main_diameter) ||
                  !nearEqual(local23.secondDiameter, local30.second_diameter) ||
                  !nearEqual(local23.secondDepth, local30.second_depth);
        if (local32 || local33) throw Error("沉头阶梯孔参数与指定规格不符");
      } else {
        if (feature.kind === "throughHole") {
          if (
            feature.provenance !== "manual-specification" ||
            feature.recipeId !== "manual-throughHole" ||
            feature.geometryEffect !== "cut"
          )
            throw Error("手动通孔参数无效");
        } else {
          if (feature.kind === "accessHole") {
            if (
              !["user-specification", "jlcfa-process"].includes(
                feature.provenance,
              ) ||
              feature.geometryEffect !== "cut" ||
              !nearEqual(local23.diameter, feature.accessDiameterMm) ||
              feature.recipeId !== "user-access-hole" ||
              feature.sourceHash !== geometryCore_A
            )
              throw Error("扳手通孔参数与来源规格不符");
          } else throw Error("不支持的加工类型");
        }
      }
    }
  }
  let local27 = (feature.endAnchor ? entity.length : 0) + local25[2];
  if (
    local27 < -0.001 ||
    local27 > entity.length + 0.001 ||
    (feature.kind === "endTap" && local23.depth > entity.length + 0.001)
  )
    throw Error("型材改长后加工孔越出实体");
  return [local25[0], local25[1], local27];
}
function applyMachiningOperations(arg19, arg20, arg21, arg22, arg23) {
  let local34 = arg21.map((arg24) => Math.round(arg24));
  if (
    local34.reduce((arg25, arg26) => arg25 + Math.abs(arg26), 0) !== 1 ||
    arg21.some((arg27, arg28) => Math.abs(arg27 - local34[arg28]) > 0.0001)
  )
    throw Error("加工轴须对齐型材局部主轴");
  let local35 = 0.05,
    local36 = arg19.Manifold.cylinder(
      arg23 + local35,
      arg22 / 2,
      arg22 / 2,
      48,
    ),
    local37 =
      local34[0] === 1
        ? [0, 90, 0]
        : local34[0] === -1
          ? [0, -90, 0]
          : local34[1] === 1
            ? [-90, 0, 0]
            : local34[1] === -1
              ? [90, 0, 0]
              : local34[2] === -1
                ? [180, 0, 0]
                : [0, 0, 0],
    local38 = local36.rotate(...local37),
    local39 = local38.translate(
      ...arg20.map((arg29, arg30) => arg29 - arg21[arg30] * local35),
    );
  return (local36.delete(), local38.delete(), local39);
}
var ProfileMachiningMeshBuilder = class {
  constructor(app_2) {
    ((this.app = app_2),
      (this.wasm = null),
      (this.initializing = null),
      (this.cache = new Map()),
      (this.jobs = new WeakMap()),
      (this.previewIssues = new WeakMap()));
  }
  async ["init"]() {
    if (this.wasm) return;
    this.initializing ||
      (this.initializing = (async () => {
        let local41 = (await import("manifold-3d")).default,
          local42 = await local41(
            typeof window > "u"
              ? void 0
              : {
                  locateFile: () => "/vendor/manifold-3d/manifold.wasm",
                },
          );
        (local42.setup(), (this.wasm = local42));
      })());
    let local40 = this.initializing;
    try {
      await local40;
    } finally {
      this.initializing === local40 && (this.initializing = null);
    }
  }
  ["collect"](arg32, arg33 = {}) {
    return hardwareGeometry_v(arg32, this.app.connectionRecipes, arg33);
  }
  ["operations"](arg34) {
    if (this.jobs.has(arg34)) return this.jobs.get(arg34);
    let { byOwner: local43 } = hardwareGeometry_v(
        arg34,
        this.app.connectionRecipes,
      ),
      local44 = new Map();
    for (let [local45, local46] of local43) {
      let local47 = local46.filter((arg35) => arg35.geometryEffect !== "none");
      local47.length && local44.set(local45, local47);
    }
    return (this.jobs.set(arg34, local44), local44);
  }
  ["key"](arg36, arg37, arg38) {
    return JSON.stringify([
      arg37.meshHash,
      arg36.length,
      arg38.map((arg39) => [
        arg39.kind,
        arg39.recipeId,
        arg39.localOrigin,
        arg39.localAxis,
        arg39.parameters,
        arg39.endAnchor,
        arg39.sourceHash,
      ]),
    ]);
  }
  ["readyFor"](arg40, arg41) {
    for (let local48 of new Set(
      arg40.machining
        .filter((arg42) => arg42.geometryEffect !== "none")
        .map((arg43) => arg43.ownerEntityId),
    )) {
      let local49 = arg41.entities.find((arg44) => arg44.id === local48),
        local50 = arg41.definitions[local49?.componentId],
        local51 = this.operations(arg41).get(local48);
      if (
        local51?.length &&
        !this.cache.has(this.key(local49, local50, local51))
      )
        return false;
    }
    return true;
  }
  ["previewIssueFor"](arg45, arg46) {
    let local52 = this.previewIssues.get(arg46);
    for (let local53 of new Set(
      arg45.machining
        .filter((arg47) => arg47.geometryEffect !== "none")
        .map((arg48) => arg48.ownerEntityId),
    ))
      if (local52?.has(local53)) return local52.get(local53);
    return null;
  }
  ["definitionFor"](arg49, arg50) {
    let local54 = this.operations(arg50).get(arg49.id);
    return (
      (local54?.length &&
        this.cache.get(
          this.key(arg49, arg50.definitions[arg49.componentId], local54),
        )) ||
      null
    );
  }
  async ["prepareState"](arg51, { ownerIds: arg52 } = {}) {
    let local55 = this.operations(arg51);
    if (!local55.size) return false;
    let local56 = arg52 ? new Set(arg52) : null,
      local57 = new Map(arg51.entities.map((arg53) => [arg53.id, arg53])),
      local58 = [...local55].some(
        ([arg54, arg55]) =>
          (!local56 || local56.has(arg54)) &&
          !this.cache.has(
            this.key(
              local57.get(arg54),
              arg51.definitions[local57.get(arg54).componentId],
              arg55,
            ),
          ),
      );
    await this.init();
    let local59 = new Map(),
      local60 = new Set(
        (arg51.connections || [])
          .filter((arg56) => arg56.purpose !== "machining-plan")
          .flatMap(
            (arg57) =>
              arg57.machining
                ?.filter((arg58) => arg58.geometryEffect !== "none")
                .map((arg59) => arg59.ownerEntityId) || [],
          ),
      );
    for (let [local61, local62] of local55) {
      if (local56 && !local56.has(local61)) continue;
      let local63 = local57.get(local61),
        local64 = arg51.definitions[local63.componentId],
        local65 = this.key(local63, local64, local62);
      if (!this.cache.has(local65))
        try {
          this.cache.set(local65, this.cut(local64, local63, local62));
        } catch (local66) {
          if (local60.has(local61)) throw local66;
          local59.set(
            local61,
            "模型孔预览未完成：" + String(local66.message || local66),
          );
        }
    }
    return (this.previewIssues.set(arg51, local59), local58);
  }
  ["cut"](arg60, arg61, arg62) {
    if (arg62.length > 128) throw Error("单根型材加工孔数超限");
    let local67 = buildClosedProfileBaseMesh(
        arg60.meshData,
        arg61.length,
        arg60,
      ),
      { Manifold: local68, Mesh: local69 } = this.wasm,
      local70 = [];
    try {
      let local71 = new local68(
        new local69({
          numProp: 3,
          vertProperties: new Float32Array(local67.vertices),
          triVerts: new Uint32Array(local67.triangles),
        }),
      );
      if (
        (local70.push(local71),
        local71.status() !== "NoError" || local71.volume() <= 0)
      )
        throw Error("原型材不是可加工的封闭实体");
      let local72 = local71,
        local73 = local71.volume();
      for (let local78 of arg62) {
        let local79 = validateMachiningFeature(
            local78,
            arg61,
            this.app.connectionRecipes,
          ),
          local80 = local78.parameters,
          local81 = [[local80.diameter, local80.depth]];
        ["crossBlind", "counterbore"].includes(local78.kind) &&
          local81.push([local80.secondDiameter, local80.secondDepth]);
        for (let [local82, local83] of local81) {
          let local84 = applyMachiningOperations(
            this.wasm,
            local79,
            local78.localAxis,
            local82,
            local83,
          );
          local70.push(local84);
          let local85 = local72.subtract(local84);
          if (
            (local70.push(local85),
            local85.status() !== "NoError" ||
              !(local85.volume() > 0 && local85.volume() < local73 - 0.00001))
          )
            throw Error("加工孔未进入原型材：" + local78.recipeId);
          let local86 = local71.subtract(local84);
          if (
            (local70.push(local86),
            local86.status() !== "NoError" || local86.volume() <= 0)
          )
            throw Error("加工差集失败：" + local78.recipeId);
          local71 = local86;
        }
      }
      if (local71.volume() >= local73 - 0.00001)
        throw Error("加工总差集未切除型材");
      let local74 = local71.getMesh(),
        local75 = Array.from(
          local74.vertProperties.filter(
            (arg63, arg64) => arg64 % local74.numProp < 3,
          ),
        ),
        local76 = Array.from(local74.triVerts);
      if (local75.length / 3 > 3000000 || !local76.length)
        throw Error("加工结果网格无效");
      let local77 = {
        format: "alu-display-mesh",
        version: 1,
        units: "mm",
        axis: "Z",
        baseLength: arg61.length,
        parts: [
          {
            positions: local75,
            indices: local76,
          },
        ],
        bounds: arg60.bounds,
      };
      return {
        ...arg60,
        meshData: local77,
        meshHash: arg60.meshHash + ":machined:" + this.key(arg61, arg60, arg62),
        machined: true,
      };
    } finally {
      for (let local87 of local70) local87.delete();
    }
  }
};
export { buildClosedProfileBaseMesh, ProfileMachiningMeshBuilder };
