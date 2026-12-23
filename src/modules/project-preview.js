// 模块：project-preview
// 职责：工程缩略图场景渲染
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { b as profileMachiningMesh_b } from "./profile-machining-mesh.js";
import { b as meshSlicing_b } from "./mesh-slicing.js";
import { g as materialAssets_g } from "./material-assets.js";
import * as THREE from "three";
var fn1 = async (arg1) => {
  let local1 = new Image();
  return ((local1.src = arg1), await local1.decode(), local1);
};
async function export_a(
  arg2,
  arg3,
  {
    width: arg4 = 640,
    height: arg5 = 400,
    view: arg6 = "iso",
    circle: arg7 = false,
    transparent: arg8 = false,
  } = {},
) {
  let local2 = arg2.entities.filter(
    (arg9) =>
      !arg9.hidden && ["component", "panel", "face"].includes(arg9.type),
  );
  if (!local2.length) throw Error("工程没有可显示的实体");
  let local3 = new profileMachiningMesh_b({
    connectionRecipes: arg3.connectionRecipes,
  });
  local3.wasm = arg3.machining?.wasm || null;
  try {
    await local3.prepareState(arg2);
  } catch {}
  let local4 = document.createElement("canvas"),
    local5 = new THREE.WebGLRenderer({
      canvas: local4,
      antialias: true,
      alpha: arg7 || arg8,
      preserveDrawingBuffer: true,
    }),
    local6 = new materialAssets_g({
      doc: {
        state: arg2,
      },
      ui: {
        message: () => {},
      },
    }),
    local7 = new meshSlicing_b({
      machining: local3,
      materials: local6,
    }),
    local8 = new THREE.Scene(),
    local9 = [],
    local10 = new Map();
  try {
    (local5.setPixelRatio(1),
      local5.setSize(arg4, arg5, false),
      (local5.outputColorSpace = THREE.SRGBColorSpace),
      (local8.background = arg7 || arg8 ? null : new THREE.Color("#e7edf3")),
      local8.add(new THREE.HemisphereLight(16777215, 12175575, 0.9)));
    let local11 = new THREE.DirectionalLight(16777215, 1.25);
    (local11.position.set(-1, -2, 3), local8.add(local11));
    let local12 = new THREE.DirectionalLight(14478591, 0.5);
    (local12.position.set(2, 1, 2), local8.add(local12));
    for (let local24 of local2) {
      let local25;
      try {
        local25 = local7.create(local24, arg2);
      } catch {
        continue;
      }
      if (local25) {
        ((local25.userData.entityId = local24.id),
          local9.push(local25),
          local8.add(local25));
        for (let local26 of local25.children)
          local26.traverse((arg10) => {
            (arg10.isLine || arg10.isLineSegments || arg10.isLineSegments2) &&
              (arg10.visible = false);
          });
      }
    }
    for (let local27 of local9)
      local27.traverse((arg11) => {
        if (
          !arg11.isMesh ||
          !arg11.material?.map ||
          (arg11.material.map.isDataTexture && arg11.material.map.image?.data)
        )
          return;
        let local28 = arg11.material.userData?.textureHash,
          local29 =
            arg2.definitions?.[
              arg2.entities.find(
                (arg12) => arg12.id === local27.userData.entityId,
              )?.componentId
            ],
          local30 = local29?.resources
            ? {
                ...arg2,
                assets: {
                  ...local29.resources.assets,
                  ...arg2.assets,
                },
              }
            : arg2,
          local31 = local28 && local6.assetUrl(local28, local30);
        local31 &&
          (local10.has(local31) ||
            local10.set(
              local31,
              fn1(local31).catch(() => null),
            ),
          (arg11.userData.productTextureUrl = local31));
      });
    await Promise.all(
      [...local10].map(async ([arg13, arg14]) =>
        local10.set(arg13, await arg14),
      ),
    );
    for (let local32 of local9)
      local32.traverse((arg15) => {
        let local33 = arg15.userData.productTextureUrl;
        if (!local33) return;
        let local34 = local10.get(local33);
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
    local8.updateMatrixWorld(true);
    let local13 = new THREE.Box3();
    for (let local37 of local9)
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
          (arg6 === "side"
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
        Math.max(local20, (local19 * arg5) / arg4, 1) * (arg7 ? Math.SQRT2 : 1);
    if (
      ((local17.left = (-local21 * arg4) / arg5),
      (local17.right = (local21 * arg4) / arg5),
      (local17.top = local21),
      (local17.bottom = -local21),
      local17.updateProjectionMatrix(),
      local5.render(local8, local17),
      !arg7)
    )
      return local4.toDataURL("image/png");
    let local22 = document.createElement("canvas");
    ((local22.width = arg4), (local22.height = arg5));
    let local23 = local22.getContext("2d");
    return (
      local23.beginPath(),
      local23.arc(
        arg4 / 2,
        arg5 / 2,
        Math.min(arg4, arg5) / 2 - 1,
        0,
        Math.PI * 2,
      ),
      (local23.fillStyle = "#e5f0f8"),
      local23.fill(),
      local23.clip(),
      local23.drawImage(local4, 0, 0),
      local22.toDataURL("image/png")
    );
  } finally {
    for (let local38 of local9) local7.disposeObject(local38);
    for (let local39 of local7.cache.values())
      for (let local40 of local39)
        (local40.geometry.dispose(),
          local40.edges.dispose(),
          local40.topology?.dispose?.());
    (local7.cache.clear(),
      local3.cache.clear(),
      local5.dispose(),
      local5.forceContextLoss(),
      local8.clear());
  }
}
export { export_a as a };
