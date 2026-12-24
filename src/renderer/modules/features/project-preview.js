// 模块：project-preview
// 职责：工程缩略图场景渲染
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { ProfileMachiningMeshBuilder as profileMachiningMesh_ProfileMachiningMeshBuilder } from "../geometry/profile-machining-mesh.js";
import { MeshFactory as meshSlicing_MeshFactory } from "../geometry/mesh-slicing.js";
import { MaterialManager as materialAssets_MaterialManager } from "../materials/material-assets.js";
import * as THREE from "three";
var loadImageElement = async (url) => {
  let local1 = new Image();
  return ((local1.src = url), await local1.decode(), local1);
};
async function renderProjectPreview(
  doc_2,
  context,
  {
    width: width_2 = 640,
    height: height_2 = 400,
    view: view_2 = "iso",
    circle: circle_2 = false,
    transparent: transparent_2 = false,
  } = {},
) {
  let visibleEntities = doc_2.entities.filter(
    (arg9) =>
      !arg9.hidden && ["component", "panel", "face"].includes(arg9.type),
  );
  if (!visibleEntities.length) throw Error("工程没有可显示的实体");
  let profileMachiningMesh =
    new profileMachiningMesh_ProfileMachiningMeshBuilder({
      connectionRecipes: context.connectionRecipes,
    });
  profileMachiningMesh.wasm = context.machining?.wasm || null;
  try {
    await profileMachiningMesh.prepareState(doc_2);
  } catch {}
  let canvas_2 = document.createElement("canvas"),
    renderer = new THREE.WebGLRenderer({
      canvas: canvas_2,
      antialias: true,
      alpha: circle_2 || transparent_2,
      preserveDrawingBuffer: true,
    }),
    materials_2 = new materialAssets_MaterialManager({
      doc: {
        state: doc_2,
      },
      ui: {
        message: () => {},
      },
    }),
    meshSlicing = new meshSlicing_MeshFactory({
      machining: profileMachiningMesh,
      materials: materials_2,
    }),
    scene = new THREE.Scene(),
    objects = [],
    work = new Map();
  try {
    (renderer.setPixelRatio(1),
      renderer.setSize(width_2, height_2, false),
      (renderer.outputColorSpace = THREE.SRGBColorSpace),
      (scene.background =
        circle_2 || transparent_2 ? null : new THREE.Color("#e7edf3")),
      scene.add(new THREE.HemisphereLight(16777215, 12175575, 0.9)));
    let local11 = new THREE.DirectionalLight(16777215, 1.25);
    (local11.position.set(-1, -2, 3), scene.add(local11));
    let local12 = new THREE.DirectionalLight(14478591, 0.5);
    (local12.position.set(2, 1, 2), scene.add(local12));
    for (let local24 of visibleEntities) {
      let local25;
      try {
        local25 = meshSlicing.create(local24, doc_2);
      } catch {
        continue;
      }
      if (local25) {
        ((local25.userData.entityId = local24.id),
          objects.push(local25),
          scene.add(local25));
        for (let local26 of local25.children)
          local26.traverse((arg10) => {
            (arg10.isLine || arg10.isLineSegments || arg10.isLineSegments2) &&
              (arg10.visible = false);
          });
      }
    }
    for (let local27 of objects)
      local27.traverse((arg11) => {
        if (
          !arg11.isMesh ||
          !arg11.material?.map ||
          (arg11.material.map.isDataTexture && arg11.material.map.image?.data)
        )
          return;
        let local28 = arg11.material.userData?.textureHash,
          local29 =
            doc_2.definitions?.[
              doc_2.entities.find(
                (arg12) => arg12.id === local27.userData.entityId,
              )?.componentId
            ],
          local30 = local29?.resources
            ? {
                ...doc_2,
                assets: {
                  ...local29.resources.assets,
                  ...doc_2.assets,
                },
              }
            : doc_2,
          local31 = local28 && materials_2.assetUrl(local28, local30);
        local31 &&
          (work.has(local31) ||
            work.set(
              local31,
              loadImageElement(local31).catch(() => null),
            ),
          (arg11.userData.productTextureUrl = local31));
      });
    await Promise.all(
      [...work].map(async ([arg13, arg14]) => work.set(arg13, await arg14)),
    );
    for (let local32 of objects)
      local32.traverse((arg15) => {
        let local33 = arg15.userData.productTextureUrl;
        if (!local33) return;
        let local34 = work.get(local33);
        if (!local34) return;
        let local35 = arg15.material.map,
          local36 = new THREE.Texture(local34);
        ((local36.wrapS = local35.wrapS),
          (local36.wrapT = local35.wrapT),
          local36.repeat.copy(local35.repeat),
          local36.center.copy(local35.center),
          (local36.rotation = local35.rotation),
          (local36.colorSpace = local35.colorSpace),
          (local36.flipY = local35.flipY),
          (local36.needsUpdate = true),
          local35.dispose(),
          (arg15.material.map = local36),
          (arg15.material.needsUpdate = true));
      });
    scene.updateMatrixWorld(true);
    let local13 = new THREE.Box3();
    for (let local37 of objects)
      local13.union(new THREE.Box3().setFromObject(local37));
    if (local13.isEmpty()) throw Error("工程模型没有可渲染的几何");
    let local14 = local13.getCenter(new THREE.Vector3()),
      local15 = local13.getSize(new THREE.Vector3()),
      local16 = Math.max(local15.length(), 1),
      local17 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, local16 * 20);
    (local17.up.set(0, 0, 1),
      local17.position
        .copy(local14)
        .add(
          (view_2 === "side"
            ? new THREE.Vector3(0, -1, 0)
            : new THREE.Vector3(1.25, -1.6, 1.05).normalize()
          ).multiplyScalar(local16 * 2.5),
        ),
      local17.lookAt(local14),
      local17.updateMatrixWorld(true));
    let local18 = local13.clone().applyMatrix4(local17.matrixWorldInverse),
      local19 =
        Math.max(Math.abs(local18.min.x), Math.abs(local18.max.x)) * 1.15,
      local20 =
        Math.max(Math.abs(local18.min.y), Math.abs(local18.max.y)) * 1.15,
      local21 =
        Math.max(local20, (local19 * height_2) / width_2, 1) *
        (circle_2 ? Math.SQRT2 : 1);
    if (
      ((local17.left = (-local21 * width_2) / height_2),
      (local17.right = (local21 * width_2) / height_2),
      (local17.top = local21),
      (local17.bottom = -local21),
      local17.updateProjectionMatrix(),
      renderer.render(scene, local17),
      !circle_2)
    )
      return canvas_2.toDataURL("image/png");
    let local22 = document.createElement("canvas");
    ((local22.width = width_2), (local22.height = height_2));
    let local23 = local22.getContext("2d");
    return (
      local23.beginPath(),
      local23.arc(
        width_2 / 2,
        height_2 / 2,
        Math.min(width_2, height_2) / 2 - 1,
        0,
        Math.PI * 2,
      ),
      (local23.fillStyle = "#e5f0f8"),
      local23.fill(),
      local23.clip(),
      local23.drawImage(canvas_2, 0, 0),
      local22.toDataURL("image/png")
    );
  } finally {
    for (let local38 of objects) meshSlicing.disposeObject(local38);
    for (let local39 of meshSlicing.cache.values())
      for (let local40 of local39)
        (local40.geometry.dispose(),
          local40.edges.dispose(),
          local40.topology?.dispose?.());
    (meshSlicing.cache.clear(),
      profileMachiningMesh.cache.clear(),
      renderer.dispose(),
      renderer.forceContextLoss(),
      scene.clear());
  }
}
export { renderProjectPreview };
