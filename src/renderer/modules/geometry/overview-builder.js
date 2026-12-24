// 模块：overview-builder
// 职责：场景概览视图的合批网格/轮廓线构建、重建与释放
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";

export function buildOverviewGroup(arg55) {
  let local17 = new THREE.Group(),
    local18 = new Map(),
    local19 = new Map(),
    local20 = new Map(),
    fn159 = (arg56) => {
      let local21 = arg56.clone(false);
      (local21.matrix.copy(arg56.matrixWorld),
        (local21.matrixAutoUpdate = false),
        (local21.castShadow = false),
        (local21.onBeforeRender = arg56.onBeforeRender),
        local17.add(local21));
    };
  (arg55.updateMatrixWorld(true),
    arg55.traverseVisible((arg57) => {
      if (arg57.userData.displayEdge) {
        if (
          arg57.userData.silhouette ||
          !arg57.visible ||
          !arg57.isLineSegments2
        )
          return;
        let local23 = arg57.material,
          local24 = JSON.stringify([
            local23.color.getHex(),
            local23.linewidth,
            local23.opacity,
            local23.transparent,
            local23.depthTest,
            local23.depthWrite,
            arg57.renderOrder,
          ]);
        (local20.has(local24) || local20.set(local24, []),
          local20.get(local24).push(arg57));
        return;
      }
      if (!arg57.geometry || !arg57.material) return;
      let local22 = arg57.material;
      if (
        arg57.isMesh &&
        !arg57.isInstancedMesh &&
        local22.isMeshStandardMaterial &&
        !local22.transparent &&
        !local22.vertexColors &&
        !local22.clippingPlanes &&
        arg57.onBeforeRender === THREE.Object3D.prototype.onBeforeRender &&
        arg57.matrixWorld.determinant() > 0
      ) {
        let local25 = [
            [12, 13, 14].map((arg58) =>
              Math.floor(arg57.matrixWorld.elements[arg58] / 4000),
            ),
            local22.color.toArray(),
            local22.emissive.toArray(),
            local22.emissiveIntensity,
            local22.roughness,
            local22.metalness,
            local22.side,
            local22.opacity,
            local22.depthTest,
            local22.depthWrite,
            local22.polygonOffset,
            local22.polygonOffsetFactor,
            local22.polygonOffsetUnits,
            arg57.renderOrder,
          ],
          local26 = arg57.geometry.attributes,
          local27 =
            local22.map &&
            local22.userData.textureHash &&
            local26.uv &&
            local26.position.count <= 24000 &&
            Object.keys(local26).sort().join(",") === "normal,position,uv";
        if (local22.map && !local27) {
          fn159(arg57);
          return;
        }
        let local28 = local22.map,
          local29 = local28 ? local19 : local18,
          local30 = JSON.stringify(
            local28
              ? [
                  local25,
                  local22.userData.textureHash,
                  local28.repeat.toArray(),
                  local28.offset.toArray(),
                  local28.center.toArray(),
                  local28.rotation,
                  local28.wrapS,
                  local28.wrapT,
                  local28.flipY,
                  !!arg57.geometry.index,
                ]
              : [local25, arg57.geometry.id],
          );
        (local29.has(local30) || local29.set(local30, []),
          local29.get(local30).push(arg57));
        return;
      }
      fn159(arg57);
    }));
  for (let local31 of local18.values()) {
    if (local31.length === 1) {
      fn159(local31[0]);
      continue;
    }
    let local32 = local31[0],
      local33 = new THREE.InstancedMesh(
        local32.geometry,
        local32.material,
        local31.length,
      );
    ((local33.renderOrder = local32.renderOrder),
      local31.forEach((arg59, arg60) =>
        local33.setMatrixAt(arg60, arg59.matrixWorld),
      ),
      (local33.instanceMatrix.needsUpdate = true),
      local33.computeBoundingSphere(),
      local17.add(local33));
  }
  for (let local34 of local19.values()) {
    if (local34.length === 1) {
      fn159(local34[0]);
      continue;
    }
    let local35 = local34.map((arg61) =>
        arg61.geometry.clone().applyMatrix4(arg61.matrixWorld),
      ),
      local36 = mergeGeometries(local35);
    for (let local38 of local35) local38.dispose();
    if (!local36) {
      for (let local39 of local34) fn159(local39);
      continue;
    }
    let local37 = new THREE.Mesh(local36, local34[0].material);
    ((local37.renderOrder = local34[0].renderOrder),
      (local37.userData.overviewOwnedGeometry = true),
      local17.add(local37));
  }
  for (let local40 of local20.values()) {
    let local41 = [];
    for (let local43 of local40) {
      let local44 = local43.geometry.getAttribute("instanceStart"),
        local45 = local43.geometry.getAttribute("instanceEnd"),
        local46 = new THREE.Vector3(),
        local47 = new THREE.Vector3();
      for (let local48 = 0; local48 < local44.count; local48++)
        (local46
          .fromBufferAttribute(local44, local48)
          .applyMatrix4(local43.matrixWorld),
          local47
            .fromBufferAttribute(local45, local48)
            .applyMatrix4(local43.matrixWorld),
          local41.push(...local46.toArray(), ...local47.toArray()));
    }
    let local42 = new LineSegments2(
      new LineSegmentsGeometry().setPositions(local41),
      local40[0].material.clone(),
    );
    ((local42.renderOrder = local40[0].renderOrder),
      (local42.userData.overviewOwnedGeometry = true),
      (local42.userData.overviewOwnedMaterial = true),
      local17.add(local42));
  }
  return local17;
}
export function rebuildOverviewSilhouette(arg62, arg63) {
  for (let local50 of [...arg62.children])
    local50.userData.overviewSilhouette &&
      (local50.geometry.dispose(),
      local50.material.dispose(),
      arg62.remove(local50));
  let local49 = new Map();
  for (let local51 of arg63.children)
    local51.visible &&
      local51.traverse((arg64) => {
        if (!arg64.userData.silhouette || !arg64.visible) return;
        let local52 = arg64.material,
          local53 = JSON.stringify([
            local52.color.getHex(),
            local52.linewidth,
            local52.opacity,
            local52.transparent,
            local52.depthTest,
            local52.depthWrite,
            arg64.renderOrder,
          ]);
        local49.has(local53) ||
          local49.set(local53, {
            material: local52,
            renderOrder: arg64.renderOrder,
            positions: [],
          });
        let local54 = local49.get(local53).positions,
          local55 = arg64.geometry.getAttribute("instanceStart"),
          local56 = arg64.geometry.getAttribute("instanceEnd"),
          local57 = new THREE.Vector3(),
          local58 = new THREE.Vector3();
        for (let local59 = 0; local59 < arg64.geometry.instanceCount; local59++)
          (local57
            .fromBufferAttribute(local55, local59)
            .applyMatrix4(arg64.matrixWorld),
            local58
              .fromBufferAttribute(local56, local59)
              .applyMatrix4(arg64.matrixWorld),
            local54.push(...local57.toArray(), ...local58.toArray()));
      });
  for (let {
    material: local60,
    renderOrder: local61,
    positions: local62,
  } of local49.values()) {
    if (!local62.length) continue;
    let local63 = new LineSegments2(
      new LineSegmentsGeometry().setPositions(local62),
      local60.clone(),
    );
    ((local63.renderOrder = local61),
      (local63.userData.overviewSilhouette = true),
      (local63.userData.overviewOwnedGeometry = true),
      (local63.userData.overviewOwnedMaterial = true),
      arg62.add(local63));
  }
}
export function disposeOverviewGroup(arg65) {
  for (let local64 of arg65.children)
    (local64.isInstancedMesh && local64.dispose(),
      local64.userData.overviewOwnedGeometry && local64.geometry.dispose(),
      local64.userData.overviewOwnedMaterial && local64.material.dispose());
  arg65.removeFromParent();
}
