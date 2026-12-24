// 入口：src/renderer/app-main.js
// 职责：应用装配与主界面控制（工作台外壳、命令/事务/选择、建模交互、视图与插件管理）。
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1）；模块台账见 docs/source-architecture.md。
// 注意：本文件为原应用单一闭包（约 2.6 万行），领域拆分计划见 docs/phase1-source-reconstruction-plan.md（Phase 2）。
// 引入的共享模块位于 ./modules/<domain>/*.js（按职责分组），插件位于 ./plugins/<id>/index.js。

import {
  resolveTextFontPreset as textGeometry_resolveTextFontPreset,
  buildText3DGeometry as textGeometry_buildText3DGeometry,
} from "./modules/ui/text-geometry.js";
import {
  LIGHT_COLOR_PRESETS as lightChannelSpecs_LIGHT_COLOR_PRESETS,
  buildLightChannelDeviceProfile as lightChannelSpecs_buildLightChannelDeviceProfile,
} from "./modules/materials/light-channel-specs.js";
import {
  openDrawerDialog as drawerDialogCore_openDrawerDialog,
  drawerPlacementTool as drawerDialogCore_drawerPlacementTool,
} from "./modules/ui/drawer-dialog-core.js";
import { reconcilePurchaseOverrides as machiningFeatures_reconcilePurchaseOverrides } from "./modules/machining/machining-features.js";
import {
  createDrawerReferenceProfiles as profileCatalog_createDrawerReferenceProfiles,
  computeProfileCatalogBom as profileCatalog_computeProfileCatalogBom,
} from "./modules/features/profile-catalog.js";
import { DisplaySettingsController as displaySettings_DisplaySettingsController } from "./modules/core/display-settings.js";
import {
  a as projectContainer_a,
  b as projectContainer_b,
  c as projectContainer_c,
  d as projectContainer_d,
  e as projectContainer_e,
  f as projectContainer_f,
  g as projectContainer_g,
} from "./modules/features/project-container.js";
import { findProfilePlacementCandidates as profilePlacementSolver_findProfilePlacementCandidates } from "./modules/geometry/profile-placement-solver.js";
import {
  buildClosedProfileBaseMesh as profileMachiningMesh_buildClosedProfileBaseMesh,
  ProfileMachiningMeshBuilder as profileMachiningMesh_ProfileMachiningMeshBuilder,
} from "./modules/geometry/profile-machining-mesh.js";
import {
  normalizeOpposedStudSpecifications as machiningAccessories_normalizeOpposedStudSpecifications,
  planMachiningAccessories as machiningAccessories_planMachiningAccessories,
} from "./modules/machining/machining-accessories.js";
import {
  splitProfileEndFaceVertices as meshSlicing_splitProfileEndFaceVertices,
  MeshFactory as meshSlicing_MeshFactory,
} from "./modules/geometry/mesh-slicing.js";
import {
  a as hardwareGeometry_a,
  b as hardwareGeometry_b,
  c as hardwareGeometry_c,
  d as hardwareGeometry_d,
  e as hardwareGeometry_e,
  f as hardwareGeometry_f,
  q as hardwareGeometry_q,
  r as hardwareGeometry_r,
  t as hardwareGeometry_t,
  u as hardwareGeometry_u,
} from "./modules/features/hardware-geometry.js";
import {
  a as geometryBake_a,
  e as geometryBake_e,
} from "./modules/geometry/geometry-bake.js";
import "./modules/core/project-identity.js";
import {
  readToolParameters as toolParameters_readToolParameters,
  writeToolParameters as toolParameters_writeToolParameters,
  bindToolParameterInputs as toolParameters_bindToolParameterInputs,
} from "./modules/core/tool-parameters.js";
import "./modules/features/panel-geometry.js";
import {
  a as hardwareCatalog_a,
  b as hardwareCatalog_b,
  c as hardwareCatalog_c,
  d as hardwareCatalog_d,
  e as hardwareCatalog_e,
  f as hardwareCatalog_f,
  g as hardwareCatalog_g,
  h as hardwareCatalog_h,
  i as hardwareCatalog_i,
  j as hardwareCatalog_j,
  k as hardwareCatalog_k,
} from "./modules/materials/hardware-catalog.js";
import {
  a as profilePlacement_a,
  b as profilePlacement_b,
  c as profilePlacement_c,
  d as profilePlacement_d,
  e as profilePlacement_e,
  f as profilePlacement_f,
  g as profilePlacement_g,
  h as profilePlacement_h,
  i as profilePlacement_i,
  j as profilePlacement_j,
  k as profilePlacement_k,
  l as profilePlacement_l,
  m as profilePlacement_m,
  n as profilePlacement_n,
  o as profilePlacement_o,
  p as profilePlacement_p,
  q as profilePlacement_q,
} from "./modules/geometry/profile-placement.js";
import "./modules/materials/product-templates.js";
import { buildExtrusionSegments as polygonExtrusion_buildExtrusionSegments } from "./modules/geometry/polygon-extrusion.js";
import "./modules/geometry/contour-geometry.js";
import "./modules/core/clone-utils.js";
import {
  b as dimensionGeometry_b,
  f as dimensionGeometry_f,
  g as dimensionGeometry_g,
  j as dimensionGeometry_j,
} from "./modules/machining/dimension-geometry.js";
import {
  a as appLogger_a,
  b as appLogger_b,
  c as appLogger_c,
  d as appLogger_d,
  e as appLogger_e,
  f as appLogger_f,
  g as appLogger_g,
  h as appLogger_h,
  i as appLogger_i,
  j as appLogger_j,
  k as appLogger_k,
  l as appLogger_l,
  m as appLogger_m,
  n as appLogger_n,
  o as appLogger_o,
} from "./modules/core/app-logger.js";
import "./modules/core/report-styles.js";
import { enhanceDialogWindow as dialogUtils_enhanceDialogWindow } from "./modules/core/dialog-utils.js";
import "./modules/geometry/profile-clearance.js";
import "./modules/geometry/profile-section.js";
import {
  $ as geometryCore_$,
  Aa as geometryCore_Aa,
  B as geometryCore_B,
  Ba as geometryCore_Ba,
  Bb as geometryCore_Bb,
  C as geometryCore_C,
  Ca as geometryCore_Ca,
  D as geometryCore_D,
  Da as geometryCore_Da,
  Db as geometryCore_Db,
  E as geometryCore_E,
  Ea as geometryCore_Ea,
  Eb as geometryCore_Eb,
  F as geometryCore_F,
  Fa as geometryCore_Fa,
  G as geometryCore_G,
  Ga as geometryCore_Ga,
  Gb as geometryCore_Gb,
  Ha as geometryCore_Ha,
  Ia as geometryCore_Ia,
  Ja as geometryCore_Ja,
  Ka as geometryCore_Ka,
  La as geometryCore_La,
  M as geometryCore_M,
  Ma as geometryCore_Ma,
  N as geometryCore_N,
  Na as geometryCore_Na,
  O as geometryCore_O,
  Oa as geometryCore_Oa,
  P as geometryCore_P,
  Pa as geometryCore_Pa,
  Qa as geometryCore_Qa,
  Qb as geometryCore_Qb,
  Ra as geometryCore_Ra,
  Rb as geometryCore_Rb,
  S as geometryCore_S,
  Sa as geometryCore_Sa,
  Sb as geometryCore_Sb,
  T as geometryCore_T,
  Ta as geometryCore_Ta,
  Tb as geometryCore_Tb,
  U as geometryCore_U,
  Va as geometryCore_Va,
  Vb as geometryCore_Vb,
  Wa as geometryCore_Wa,
  Wb as geometryCore_Wb,
  X as geometryCore_X,
  Xa as geometryCore_Xa,
  Y as geometryCore_Y,
  Ya as geometryCore_Ya,
  _ as geometryCore__,
  a as geometryCore_a,
  aa as geometryCore_aa,
  ba as geometryCore_ba,
  ca as geometryCore_ca,
  da as geometryCore_da,
  fb as geometryCore_fb,
  ha as geometryCore_ha,
  i as geometryCore_i,
  ia as geometryCore_ia,
  ja as geometryCore_ja,
  jb as geometryCore_jb,
  ka as geometryCore_ka,
  la as geometryCore_la,
  m as geometryCore_m,
  nb as geometryCore_nb,
  q as geometryCore_q,
  r as geometryCore_r,
  rb as geometryCore_rb,
  sb as geometryCore_sb,
  tb as geometryCore_tb,
  u as geometryCore_u,
  ua as geometryCore_ua,
  va as geometryCore_va,
  vb as geometryCore_vb,
  wa as geometryCore_wa,
  wb as geometryCore_wb,
  xa as geometryCore_xa,
  xb as geometryCore_xb,
  ya as geometryCore_ya,
  za as geometryCore_za,
  zb as geometryCore_zb,
} from "./modules/geometry/geometry-core.js";
import {
  formatMillimeterValue as numberValidation_formatMillimeterValue,
  parseLengthMm as numberValidation_parseLengthMm,
  parseOffsetMm as numberValidation_parseOffsetMm,
} from "./modules/core/number-validation.js";
import {
  d as materialCatalog_d,
  l as materialCatalog_l,
  m as materialCatalog_m,
  o as materialCatalog_o,
  p as materialCatalog_p,
  s as materialCatalog_s,
  u as materialCatalog_u,
  w as materialCatalog_w,
} from "./modules/materials/material-catalog.js";
import {
  buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix,
  decomposeTransformMatrix as modelTransforms_decomposeTransformMatrix,
  rotateEntityAroundPoint as modelTransforms_rotateEntityAroundPoint,
  quaternionFromAxisAndRoll as modelTransforms_quaternionFromAxisAndRoll,
  quarterTurnProfileOnAxis as modelTransforms_quarterTurnProfileOnAxis,
} from "./modules/geometry/model-transforms.js";
import {
  MARINE_PLYWOOD_TEXTURE_ASSET as materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET,
  BUILTIN_MATERIALS as materialAssets_BUILTIN_MATERIALS,
  resolvePartMaterialId as materialAssets_resolvePartMaterialId,
  MaterialManager as materialAssets_MaterialManager,
} from "./modules/materials/material-assets.js";
import "./modules/core/internal-export-helper.js";
import * as THREE_2 from "three";
var Class1 = class {
  constructor(arg1) {
    ((this.app = arg1),
      (this.loaded = new Map()),
      (this.commands = new Map()),
      (this.tools = new Map()),
      (this.panels = new Map()),
      (this.providers = new Map()),
      (this.contextActions = new Map()));
  }
  async ["load"](arg2, arg3) {
    if (this.loaded.has(arg2.id)) throw Error("重复插件 ID：" + arg2.id);
    if (arg2.apiVersion !== 1) throw Error("插件 API 版本不兼容：" + arg2.id);
    for (let local3 of arg2.requires || [])
      if (!this.loaded.has(local3)) throw Error("缺少依赖插件：" + local3);
    let local1 = [],
      fn157 = (arg4, arg5, arg6) => {
        if (arg4.has(arg5)) throw Error("重复注册：" + arg5);
        arg4.set(arg5, {
          ...arg6,
          owner: arg2.id,
        });
        let fn158 = () => arg4.delete(arg5);
        return (local1.push(fn158), fn158);
      },
      local2 = {
        version: 1,
        THREE: this.app.THREE,
        registerCommand: (arg7) => fn157(this.commands, arg7.id, arg7),
        registerTool: (arg8, arg9) =>
          fn157(this.tools, arg8, {
            factory: arg9,
          }),
        registerPanel: (arg10) => fn157(this.panels, arg10.id, arg10),
        registerContextAction: (arg11) =>
          fn157(this.contextActions, arg11.id, arg11),
        registerEntityType: (arg12, arg13) =>
          fn157(this.providers, arg12, {
            create: arg13,
          }),
        on: (arg14, arg15) => {
          let local4 = this.app.doc.on(arg14, arg15);
          return (local1.push(local4), local4);
        },
        document: {
          read: () => this.app.doc.snapshot(),
          transact: (arg16, arg17, arg18) => {
            if (this.app.boardMode?.active)
              throw Error("板材面添加模式中不能修改其他对象");
            return this.app.doc.transact(
              arg16,
              (arg19) => {
                if (arg17(arg19)?.then) throw Error("插件事务必须同步");
                for (let local5 of arg19.entities)
                  if (
                    ![
                      "component",
                      "line",
                      "panel",
                      "face",
                      "curve",
                      "guide",
                    ].includes(local5.type) &&
                    !this.providers.has(local5.type)
                  )
                    throw Error("缺少实体类型插件：" + local5.type);
              },
              arg18,
            );
          },
          selection: () => [...this.app.doc.selection],
          select: (arg20) => {
            if (this.app.boardMode?.active)
              throw Error("板材面添加模式中不能切换选择");
            return this.app.doc.select(arg20);
          },
        },
        tools: {
          activate: (arg21, arg22) => this.app.input.activate(arg21, arg22),
          kit: this.app.toolkit,
        },
        catalog: {
          items: () => structuredClone(this.app.catalog.items),
          current: () => this.app.activeDefinition,
          choose: (arg23) => this.app.library.open(arg23),
          load: (arg24) => this.app.catalog.load(arg24),
        },
        ui: {
          message: (arg25, arg26) => this.app.ui.message(arg25, arg26),
          form: (arg27) => this.app.ui.form(arg27),
          dialog: (arg28, arg29, arg30) =>
            this.app.ui.dialog(arg28, arg29, arg30),
          refresh: () => this.app.refreshUI(),
        },
        files: {
          exportText: (arg31, arg32) => this.app.exportText(arg31, arg32),
        },
        model: {
          entity: this.app.makeEntity,
        },
        view: {
          fit: () => this.app.viewport.fit(),
          standard: (arg33) => this.app.viewport.standard(arg33),
          style: () => this.app.viewport.style.snapshot(),
          setStyle: (arg34) => this.app.viewport.style.set(arg34),
        },
        viewport: this.app.viewport,
        materials: this.app.materials
          ? {
              list: () => this.app.materials.list(),
              get: (arg35) => this.app.materials.get(arg35),
              register: (arg36) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.register(arg36);
              },
              assign: (arg37, arg38, arg39 = null, arg40 = null) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.assign(arg37, arg38, arg39, arg40);
              },
              select: (arg41) => this.app.materials.select(arg41),
              current: () => this.app.materials.currentId,
              clear: (arg42, arg43 = null) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.clear(arg42, arg43);
              },
              importTexture: (arg44, arg45, arg46) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.importTexture(arg44, arg45, arg46);
              },
              attachTexture: (arg47, arg48, arg49) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.attachTexture(arg47, arg48, arg49);
              },
              assetUrl: (arg50) => this.app.materials.assetUrl(arg50),
            }
          : void 0,
      };
    try {
      let local6 = await arg3.activate(Object.freeze(local2));
      (typeof local6 == "function" && local1.push(local6),
        this.loaded.set(arg2.id, {
          manifest: arg2,
          disposers: local1,
        }));
    } catch (local7) {
      for (let local8 of local1.reverse()) local8();
      throw local7;
    }
    this.app.refreshUI?.();
  }
  ["unload"](arg51) {
    for (let local10 of this.loaded.values())
      if ((local10.manifest.requires || []).includes(arg51))
        throw Error("请先停用依赖插件：" + local10.manifest.name);
    let local9 = this.loaded.get(arg51);
    if (local9) {
      for (let [local11, local12] of this.providers)
        if (
          local12.owner === arg51 &&
          this.app.doc.state.entities.some((arg52) => arg52.type === local11)
        )
          throw Error("当前工程包含此插件的实体，请先关闭该工程");
      this.tools.get(this.app.input?.toolId)?.owner === arg51 &&
        this.app.input.activate("select");
      for (let local13 of local9.disposers.reverse())
        try {
          local13();
        } catch (local14) {
          console.error(local14);
        }
      (this.loaded.delete(arg51), this.app.refreshUI?.());
    }
  }
  async ["run"](arg53, arg54) {
    let local15 = this.commands.get(arg53);
    if (local15)
      try {
        if (this.app.boardMode?.active && arg53 !== "main.panel-slot")
          throw Error("板材面添加模式中只能添加板材");
        return await local15.execute(arg54);
      } catch (local16) {
        this.app.ui.message(local16.message, true);
      }
  }
};
import * as THREE_3 from "three";
import { mergeGeometries as three_mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { LineSegments2 as three_LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry as three_LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
function fn1(arg55) {
  let local17 = new THREE_3.Group(),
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
        arg57.onBeforeRender === THREE_3.Object3D.prototype.onBeforeRender &&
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
      local33 = new THREE_3.InstancedMesh(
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
      local36 = three_mergeGeometries(local35);
    for (let local38 of local35) local38.dispose();
    if (!local36) {
      for (let local39 of local34) fn159(local39);
      continue;
    }
    let local37 = new THREE_3.Mesh(local36, local34[0].material);
    ((local37.renderOrder = local34[0].renderOrder),
      (local37.userData.overviewOwnedGeometry = true),
      local17.add(local37));
  }
  for (let local40 of local20.values()) {
    let local41 = [];
    for (let local43 of local40) {
      let local44 = local43.geometry.getAttribute("instanceStart"),
        local45 = local43.geometry.getAttribute("instanceEnd"),
        local46 = new THREE_3.Vector3(),
        local47 = new THREE_3.Vector3();
      for (let local48 = 0; local48 < local44.count; local48++)
        (local46
          .fromBufferAttribute(local44, local48)
          .applyMatrix4(local43.matrixWorld),
          local47
            .fromBufferAttribute(local45, local48)
            .applyMatrix4(local43.matrixWorld),
          local41.push(...local46.toArray(), ...local47.toArray()));
    }
    let local42 = new three_LineSegments2(
      new three_LineSegmentsGeometry().setPositions(local41),
      local40[0].material.clone(),
    );
    ((local42.renderOrder = local40[0].renderOrder),
      (local42.userData.overviewOwnedGeometry = true),
      (local42.userData.overviewOwnedMaterial = true),
      local17.add(local42));
  }
  return local17;
}
function fn2(arg62, arg63) {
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
          local57 = new THREE_3.Vector3(),
          local58 = new THREE_3.Vector3();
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
    let local63 = new three_LineSegments2(
      new three_LineSegmentsGeometry().setPositions(local62),
      local60.clone(),
    );
    ((local63.renderOrder = local61),
      (local63.userData.overviewSilhouette = true),
      (local63.userData.overviewOwnedGeometry = true),
      (local63.userData.overviewOwnedMaterial = true),
      arg62.add(local63));
  }
}
function fn3(arg65) {
  for (let local64 of arg65.children)
    (local64.isInstancedMesh && local64.dispose(),
      local64.userData.overviewOwnedGeometry && local64.geometry.dispose(),
      local64.userData.overviewOwnedMaterial && local64.material.dispose());
  arg65.removeFromParent();
}
import * as THREE_4 from "three";
import { OrbitControls as three_OrbitControls } from "three/addons/controls/OrbitControls.js";
import * as THREE_5 from "three";
var Class2 = class {
  constructor(arg66) {
    ((this.view = arg66),
      (this.root = new THREE_5.Group()),
      arg66.scene.add(this.root),
      (this.arrows = []),
      (this.markers = []),
      (this.boardMarkers = []),
      (this.id = null));
  }
  ["clear"]() {
    for (let local65 of [...this.root.children])
      (local65.traverse((arg67) => {
        (arg67.geometry?.dispose(), arg67.material?.dispose());
      }),
        this.root.remove(local65));
    ((this.arrows = []), (this.markers = []), (this.boardMarkers = []));
  }
  ["rebuild"](arg68 = null) {
    this.clear();
    let local66 = this.view,
      local67 = [
        ...new Set([
          ...(this.id ? [this.id] : [...local66.app.doc.selection]),
          ...(this.hoverId ? [this.hoverId] : []),
        ]),
      ];
    for (let local68 of local67) {
      let local69 =
          arg68?.id === local68
            ? arg68
            : local66.app.doc.state.entities.find(
                (arg69) => arg69.id === local68,
              ),
        local70 =
          local69 && local66.app.doc.state.definitions[local69.componentId];
      if (!local69 || local69.hidden) continue;
      let local71 = local66.objects.get(local68);
      if (!local71?.visible) continue;
      if (local69.type === "panel" || local69.type === "face") {
        let local73 =
            local69.type === "panel"
              ? [
                  [0, 0],
                  [local69.size[0], 0],
                  [local69.size[0], local69.size[1]],
                  [0, local69.size[1]],
                ]
              : local69.polygon,
          local74 = local69.type === "panel" ? local69.size[2] : local69.depth,
          local75 = Math.abs(local74) > 1e-8 ? [0, local74] : [0],
          local76 = [];
        for (let local79 of local75)
          for (let [local80, local81] of local73)
            local76.push(local80, local81, local79);
        let local77 = new THREE_5.BufferGeometry();
        local77.setAttribute(
          "position",
          new THREE_5.Float32BufferAttribute(local76, 3),
        );
        let local78 = new THREE_5.Points(
          local77,
          new THREE_5.PointsMaterial({
            color: 1673807,
            size: 7,
            sizeAttenuation: false,
            depthTest: false,
            depthWrite: false,
          }),
        );
        ((local78.userData.boardOwner = local68),
          (local78.matrixAutoUpdate = false),
          (local78.frustumCulled = false),
          (local78.raycast = () => {}),
          (local78.renderOrder = 8),
          this.root.add(local78),
          this.boardMarkers.push(local78));
        continue;
      }
      if (local70?.shaftGuardSpec?.kind === "shaft" && this.id === local68) {
        let local82 = new THREE_5.Quaternion(
            ...(arg68?.id === local68
              ? local69.quaternion
              : local71.quaternion.toArray()),
          ).normalize(),
          local83 = new THREE_5.Vector3(
            ...(arg68?.id === local68
              ? local69.position
              : local71.position.toArray()),
          ),
          local84 = new THREE_5.Vector3(0, 0, 1).applyQuaternion(local82),
          local85 =
            arg68?.id === local68 && Number.isFinite(local69.length)
              ? local69.length
              : local70.shaftGuardSpec.lengthMm * (local71.scale?.z || 1),
          local86 = local83.clone().addScaledVector(local84, local85);
        for (let local87 of [0, 1]) {
          let local88 = new THREE_5.Group();
          (local88.position.copy(local87 ? local86 : local83),
            local88.quaternion.setFromUnitVectors(
              new THREE_5.Vector3(0, 1, 0),
              local84.clone().multiplyScalar(local87 ? 1 : -1),
            ),
            (local88.userData.profileOwner = local68),
            (local88.userData.profileOffset = local88.position
              .clone()
              .sub(local71?.position || local83)));
          let local89 = new THREE_5.MeshBasicMaterial({
              color: local87 ? 2260694 : 14845734,
              depthTest: false,
            }),
            local90 = new THREE_5.Mesh(
              new THREE_5.CylinderGeometry(3, 3, 28, 16),
              local89,
            );
          local90.position.y = 16;
          let local91 = new THREE_5.Mesh(
            new THREE_5.ConeGeometry(7, 14, 20),
            local89.clone(),
          );
          local91.position.y = 37;
          for (let local92 of [local90, local91])
            ((local92.userData.profileHandle = {
              id: local68,
              end: local87,
            }),
              (local92.renderOrder = 9),
              local88.add(local92));
          (this.root.add(local88), this.arrows.push(local88));
        }
        continue;
      }
      if (local70?.kind !== "profile") continue;
      arg68?.id !== local68 &&
        (local69 = {
          ...local69,
          position: local71.position.toArray(),
          quaternion: local71.quaternion.toArray(),
          length: local71.scale.z,
        });
      let local72 = geometryCore_O(local69, local70);
      for (let local93 of [0, 1]) {
        for (let local94 of geometryCore_P(local69, local70, local93)) {
          let local95 = new THREE_5.Mesh(
            new THREE_5.SphereGeometry(1, 10, 8),
            new THREE_5.MeshBasicMaterial({
              color: 1673807,
              depthTest: false,
            }),
          );
          (local95.position.copy(local94),
            (local95.userData.profileOwner = local68),
            (local95.userData.profileOffset = local94
              .clone()
              .sub(
                local71?.position || new THREE_5.Vector3(...local69.position),
              )),
            (local95.renderOrder = 8),
            (local95.raycast = () => {}),
            this.root.add(local95),
            this.markers.push(local95));
        }
        if (this.id === local68) {
          let local96 = new THREE_5.Group();
          (local96.position.copy(local93 ? local72.end : local72.start),
            local96.quaternion.setFromUnitVectors(
              new THREE_5.Vector3(0, 1, 0),
              local72.axis.clone().multiplyScalar(local93 ? 1 : -1),
            ),
            (local96.userData.profileOwner = local68),
            (local96.userData.profileOffset = local96.position
              .clone()
              .sub(
                local71?.position || new THREE_5.Vector3(...local69.position),
              )));
          let local97 = new THREE_5.MeshBasicMaterial({
              color: local93 ? 2260694 : 14845734,
              depthTest: false,
            }),
            local98 = new THREE_5.Mesh(
              new THREE_5.CylinderGeometry(3, 3, 28, 16),
              local97,
            );
          local98.position.y = 16;
          let local99 = new THREE_5.Mesh(
            new THREE_5.ConeGeometry(7, 14, 20),
            local97.clone(),
          );
          local99.position.y = 37;
          for (let local100 of [local98, local99])
            ((local100.userData.profileHandle = {
              id: local68,
              end: local93,
            }),
              (local100.renderOrder = 9),
              local96.add(local100));
          (this.root.add(local96), this.arrows.push(local96));
        }
      }
    }
    this.updateScale();
  }
  ["updatePositions"]() {
    for (let local101 of [...this.markers, ...this.arrows]) {
      let local102 = this.view.objects.get(local101.userData.profileOwner);
      local102 &&
        local101.position
          .copy(local102.position)
          .add(local101.userData.profileOffset);
    }
    for (let local103 of this.boardMarkers) {
      let local104 = this.view.objects.get(local103.userData.boardOwner);
      ((local103.visible = !!local104?.visible),
        local104 &&
          (local104.updateWorldMatrix(true, false),
          local103.matrix.copy(local104.matrixWorld)));
    }
  }
  ["updateScale"]() {
    let local105 = this.view,
      fn160 = (arg70) =>
        local105.camera.isPerspectiveCamera
          ? (2 *
              local105.camera.position.distanceTo(arg70) *
              Math.tan(THREE_5.MathUtils.degToRad(local105.camera.fov / 2))) /
            local105.el.clientHeight
          : (local105.camera.top - local105.camera.bottom) /
            local105.camera.zoom /
            local105.el.clientHeight;
    this.updatePositions();
    for (let local106 of this.arrows)
      local106.scale.setScalar(fn160(local106.position));
    for (let local107 of this.markers)
      local107.scale.setScalar(fn160(local107.position) * 3.5);
    this.root.updateMatrixWorld(true);
  }
  ["hit"](arg71, arg72) {
    return (
      this.updateScale(),
      this.view.setRay(arg71, arg72),
      this.view.ray.intersectObjects(this.arrows, true)[0]?.object.userData
        .profileHandle
    );
  }
};
import * as THREE_6 from "three";
var value1 = [
    {
      name: "x",
      dir: new THREE_6.Vector3(1, 0, 0),
      color: 15022389,
    },
    {
      name: "y",
      dir: new THREE_6.Vector3(0, 1, 0),
      color: 3066993,
    },
    {
      name: "z",
      dir: new THREE_6.Vector3(0, 0, 1),
      color: 2718207,
    },
  ],
  value2 = 16766464,
  Class3 = class {
    constructor(arg73) {
      ((this.view = arg73),
        (this.root = new THREE_6.Group()),
        (this.root.visible = false),
        (this.root.renderOrder = 950),
        (this.axisGroups = new Map()),
        (this.hitMeshes = []),
        (this.basePosition = new THREE_6.Vector3()),
        (this.dragOffset = new THREE_6.Vector3()),
        (this.hoverAxis = null),
        (this.activeAxis = null),
        this.#t(),
        arg73.scene.add(this.root));
    }
    #t() {
      let local108 = new THREE_6.MeshBasicMaterial({
          color: 16777215,
          depthTest: false,
          depthWrite: false,
        }),
        local109 = new THREE_6.Mesh(
          new THREE_6.SphereGeometry(5.5, 14, 10),
          local108,
        );
      ((local109.renderOrder = 952),
        (local109.raycast = () => {}),
        this.root.add(local109));
      for (let { name: local110, dir: local111, color: local112 } of value1) {
        let local113 = new THREE_6.Group();
        local113.quaternion.setFromUnitVectors(
          new THREE_6.Vector3(0, 1, 0),
          local111,
        );
        let local114 = new THREE_6.MeshBasicMaterial({
            color: local112,
            depthTest: false,
            depthWrite: false,
          }),
          local115 = new THREE_6.Mesh(
            new THREE_6.CylinderGeometry(2.6, 2.6, 54, 14),
            local114,
          );
        ((local115.position.y = 30),
          (local115.renderOrder = 951),
          (local115.raycast = () => {}));
        let local116 = new THREE_6.Mesh(
          new THREE_6.ConeGeometry(7.2, 18, 18),
          local114,
        );
        ((local116.position.y = 64),
          (local116.renderOrder = 951),
          (local116.raycast = () => {}));
        let local117 = new THREE_6.MeshBasicMaterial({
            color: local112,
            transparent: true,
            opacity: 0,
            depthTest: false,
            depthWrite: false,
          }),
          local118 = new THREE_6.Mesh(
            new THREE_6.CylinderGeometry(11, 11, 76, 10),
            local117,
          );
        ((local118.position.y = 40),
          (local118.userData.moveGizmoAxis = local110),
          (local118.renderOrder = 950),
          local113.add(local115, local116, local118),
          this.root.add(local113),
          this.axisGroups.set(local110, {
            group: local113,
            mat: local114,
            baseColor: local112,
            dir: local111.clone(),
          }),
          this.hitMeshes.push(local118));
      }
    }
    #n() {
      let local119 = this.view.app,
        local120 = local119.input?.toolId || "select";
      if (!["select", "move"].includes(local120) || local119.editingBoardId)
        return [];
      let local121 = [...local119.doc.selection];
      return local121.length
        ? local121.filter((arg74) => {
            let local122 = local119.doc.state.entities.find(
              (arg75) => arg75.id === arg74,
            );
            return !local122 || local122.hidden || local122.locked
              ? false
              : !!this.view.objects.get(arg74)?.visible;
          })
        : [];
    }
    ["rebuild"]() {
      let local123 = this.#n();
      if (!local123.length) {
        ((this.root.visible = false), this.dragOffset.set(0, 0, 0));
        return;
      }
      let local124 = new THREE_6.Box3();
      for (let local125 of local123) {
        let local126 = this.view.objects.get(local125);
        local126 && local124.expandByObject(local126);
      }
      if (local124.isEmpty()) {
        this.root.visible = false;
        return;
      }
      (local124.getCenter(this.basePosition),
        this.dragOffset.set(0, 0, 0),
        this.root.position.copy(this.basePosition),
        (this.root.visible = true),
        this.updateScale());
    }
    ["setDragOffset"](arg76) {
      (arg76 ? this.dragOffset.copy(arg76) : this.dragOffset.set(0, 0, 0),
        this.root.position.copy(this.basePosition).add(this.dragOffset),
        this.updateScale());
    }
    ["setHover"](arg77) {
      let local127 = arg77 || null;
      this.hoverAxis !== local127 && ((this.hoverAxis = local127), this.#e());
    }
    ["setActive"](arg78) {
      ((this.activeAxis = arg78 || null), this.#e());
    }
    #e() {
      let local128 = this.activeAxis || this.hoverAxis;
      for (let [local129, local130] of this.axisGroups)
        local130.mat.color.setHex(
          local128 === local129 ? value2 : local130.baseColor,
        );
    }
    ["updateScale"]() {
      if (!this.root.visible) return;
      let local131 = this.view,
        local132 = local131.el.clientHeight || 1,
        local133 = this.root.position,
        local134 = local131.camera.isPerspectiveCamera
          ? (2 *
              local131.camera.position.distanceTo(local133) *
              Math.tan(THREE_6.MathUtils.degToRad(local131.camera.fov / 2))) /
            local132
          : (local131.camera.top - local131.camera.bottom) /
            local131.camera.zoom /
            local132;
      (this.root.scale.setScalar(Math.max(0.0001, local134 * 1.05)),
        this.root.updateMatrixWorld(true));
    }
    ["hit"](arg79, arg80) {
      if (!this.root.visible) return null;
      (this.updateScale(), this.view.setRay(arg79, arg80));
      let local135 = this.view.ray.intersectObjects(this.hitMeshes, false)[0],
        local136 = local135?.object?.userData?.moveGizmoAxis;
      if (!local136) return null;
      let local137 = this.axisGroups.get(local136);
      return {
        axis: local136,
        dir: local137.dir.clone(),
        origin: this.basePosition.clone(),
        point: local135.point.clone(),
      };
    }
  };
import * as THREE_7 from "three";
import { LineSegments2 as three_LineSegments2_2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry as three_LineSegmentsGeometry_2 } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineMaterial as three_LineMaterial } from "three/addons/lines/LineMaterial.js";
var value3 = [
  ["x", new THREE_7.Vector3(1, 0, 0), 14172731],
  ["y", new THREE_7.Vector3(0, 1, 0), 2660942],
  ["z", new THREE_7.Vector3(0, 0, 1), 3235560],
];
function fn4(arg81, arg82, arg83, arg84 = -1 / 0, arg85 = 1 / 0) {
  let local138 = arg84,
    local139 = arg85;
  for (let local140 of arg81.planes) {
    let local141 = local140.distanceToPoint(arg82),
      local142 = local140.normal.dot(arg83);
    if (Math.abs(local142) < 1e-12) {
      if (local141 < 0) return null;
      continue;
    }
    let local143 = -local141 / local142;
    if (
      (local142 > 0
        ? (local138 = Math.max(local138, local143))
        : (local139 = Math.min(local139, local143)),
      local138 > local139)
    )
      return null;
  }
  return [
    arg82.clone().addScaledVector(arg83, local138),
    arg82.clone().addScaledVector(arg83, local139),
  ];
}
var Class4 = class {
  constructor(arg86) {
    ((this.view = arg86),
      (this.root = new THREE_7.Group()),
      (this.root.renderOrder = -2),
      (this.lines = []));
    for (let [local144, local145, local146] of value3) {
      let local147 = this.line(local146, false),
        local148 = this.line(local146, true);
      (this.root.add(local147, local148),
        this.lines.push({
          id: local144,
          direction: local145,
          positive: local147,
          negative: local148,
        }));
    }
    (arg86.scene.add(this.root), this.update());
  }
  ["line"](arg87, arg88) {
    let local149 = new three_LineSegmentsGeometry_2().setPositions([
        0, 0, 0, 1, 0, 0,
      ]),
      local150 = new three_LineMaterial({
        color: arg87,
        linewidth: 0.75,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        depthTest: true,
        dashed: arg88,
        dashSize: 7,
        gapSize: 5,
        alphaToCoverage: true,
      }),
      local151 = new three_LineSegments2_2(local149, local150);
    return (
      (local151.frustumCulled = false),
      (local151.raycast = () => {}),
      arg88 && local151.computeLineDistances(),
      local151
    );
  }
  ["update"]() {
    let local152 = this.view,
      local153 = new THREE_7.Matrix4().multiplyMatrices(
        local152.camera.projectionMatrix,
        local152.camera.matrixWorldInverse,
      ),
      local154 = new THREE_7.Frustum().setFromProjectionMatrix(local153),
      local155 = new THREE_7.Vector3();
    for (let local156 of this.lines)
      (this.set(
        local156.positive,
        fn4(local154, local155, local156.direction, 0, 1 / 0),
      ),
        this.set(
          local156.negative,
          fn4(local154, local155, local156.direction, -1 / 0, 0),
          true,
        ));
  }
  ["set"](arg89, arg90, arg91 = false) {
    if (((arg89.visible = !!arg90), !arg90)) return;
    let [local157, local158] = arg90;
    if (
      (arg89.geometry.setPositions([
        ...local157.toArray(),
        ...local158.toArray(),
      ]),
      arg89.geometry.computeBoundingSphere(),
      arg91)
    ) {
      arg89.computeLineDistances();
      let local159 = this.view.project(local157),
        local160 = this.view.project(local158),
        local161 = Math.hypot(local160.x - local159.x, local160.y - local159.y),
        local162 = local157.distanceTo(local158);
      arg89.material.dashScale = local162 > 0 ? local161 / local162 : 1;
    }
  }
};
import * as THREE_8 from "three";
var value4 = 0.000001,
  Class5 = class {
    constructor(arg92) {
      ((this.view = arg92), (this.gesture = null));
    }
    ["rayAt"](arg93, arg94, arg95) {
      let local163 = new THREE_8.Vector2(
        (arg94 / this.view.el.clientWidth) * 2 - 1,
        1 - (arg95 / this.view.el.clientHeight) * 2,
      );
      if (arg93.isPerspectiveCamera) {
        let local166 = arg93.position.clone(),
          local167 = new THREE_8.Vector3(local163.x, local163.y, 0.5).unproject(
            arg93,
          );
        return new THREE_8.Ray(local166, local167.sub(local166).normalize());
      }
      let local164 = new THREE_8.Vector3(local163.x, local163.y, -1).unproject(
          arg93,
        ),
        local165 = arg93.getWorldDirection(new THREE_8.Vector3());
      return new THREE_8.Ray(local164, local165);
    }
    ["begin"](arg96, arg97, arg98) {
      let local168 = this.view.camera;
      local168.updateMatrixWorld(true);
      let local169 = this.view.controls.target.clone(),
        local170 = this.view.hit(arg97, arg98),
        local171 = local170?.point?.clone() || local169.clone(),
        local172 = local168
          .getWorldDirection(new THREE_8.Vector3())
          .normalize();
      return (
        (this.gesture = {
          mode: arg96,
          x: arg97,
          y: arg98,
          startX: arg97,
          startY: arg98,
          camera: local168.clone(),
          position: local168.position.clone(),
          target: local169,
          anchor: local171,
          plane: new THREE_8.Plane().setFromNormalAndCoplanarPoint(
            local172,
            local171,
          ),
        }),
        this.gesture.camera.updateMatrixWorld(true),
        this.gesture
      );
    }
    ["rebase"](arg99, arg100, arg101) {
      return this.begin(arg99, arg100, arg101);
    }
    ["move"](arg102, arg103) {
      let local173 = this.gesture;
      return local173
        ? ((local173.x = arg102),
          (local173.y = arg103),
          local173.mode === "pan"
            ? this.pan(arg102, arg103)
            : this.orbit(arg102, arg103))
        : false;
    }
    ["pan"](arg104, arg105) {
      let local174 = this.gesture,
        local175 = this.rayAt(
          local174.camera,
          local174.startX,
          local174.startY,
        ).intersectPlane(local174.plane, new THREE_8.Vector3()),
        local176 = this.rayAt(local174.camera, arg104, arg105).intersectPlane(
          local174.plane,
          new THREE_8.Vector3(),
        );
      if (!local175 || !local176) return false;
      let local177 = local175.sub(local176);
      return (
        this.view.camera.position.copy(local174.position).add(local177),
        this.view.controls.target.copy(local174.target).add(local177),
        this.view.camera.updateMatrixWorld(true),
        true
      );
    }
    ["orbit"](arg106, arg107) {
      let local178 = this.gesture,
        local179 = local178.position.clone().sub(local178.target),
        local180 = local179.length(),
        local181 =
          ((Math.PI * 2) / Math.max(this.view.el.clientHeight, 1)) *
          (this.view.style?.settings.orbitSpeed ?? 0.35),
        local182 =
          Math.atan2(local179.y, local179.x) -
          (arg106 - local178.startX) * local181,
        local183 =
          Math.asin(
            THREE_8.MathUtils.clamp(
              local179.z / Math.max(local180, value4),
              -1,
              1,
            ),
          ) +
          (arg107 - local178.startY) * local181;
      local183 = THREE_8.MathUtils.clamp(
        local183,
        -Math.PI / 2 + value4,
        Math.PI / 2 - value4,
      );
      let local184 = Math.cos(local183) * local180;
      return (
        this.view.camera.position
          .copy(local178.target)
          .add(
            new THREE_8.Vector3(
              Math.cos(local182) * local184,
              Math.sin(local182) * local184,
              Math.sin(local183) * local180,
            ),
          ),
        this.view.camera.lookAt(local178.target),
        this.view.controls.target.copy(local178.target),
        this.view.camera.updateMatrixWorld(true),
        true
      );
    }
    ["end"]() {
      ((this.gesture = null), this.view.updateClipping?.(true));
    }
    ["zoom"](arg108, arg109, arg110) {
      if (!Number.isFinite(arg110) || arg110 === 0) return false;
      let local185 = this.view.camera,
        local186 = Math.exp(
          THREE_8.MathUtils.clamp(arg110, -600, 600) *
            0.0018 *
            (this.view.style?.settings.wheelZoomSpeed ?? 0.5),
        ),
        local187 = this.view.controls.target;
      local185.updateMatrixWorld(true);
      let local188 = local185.position.clone(),
        local189 = local187.clone(),
        local190 = local185.getWorldDirection(new THREE_8.Vector3()),
        local191 = this.view.hit(arg108, arg109),
        local192 = new THREE_8.Plane().setFromNormalAndCoplanarPoint(
          local190,
          local191?.point || local189,
        ),
        local193 = this.rayAt(local185, arg108, arg109).intersectPlane(
          local192,
          new THREE_8.Vector3(),
        );
      if (!local193) return false;
      if (local185.isOrthographicCamera) {
        let local194 = THREE_8.MathUtils.clamp(
          local185.zoom / local186,
          0.0001,
          100000,
        );
        if (local194 === local185.zoom) return false;
        ((local185.zoom = local194), local185.updateProjectionMatrix());
        let local195 = this.rayAt(local185, arg108, arg109).intersectPlane(
            local192,
            new THREE_8.Vector3(),
          ),
          local196 = local193.clone().sub(local195);
        (local185.position.copy(local188).add(local196),
          local187.copy(local189).add(local196));
      } else {
        let local197 = local188.distanceTo(local189),
          local198 = THREE_8.MathUtils.clamp(
            local197 * local186,
            this.view.controls.minDistance,
            this.view.controls.maxDistance,
          ),
          local199 = local198 / Math.max(local197, value4);
        if (Math.abs(local199 - 1) < 1e-9) return false;
        (local185.position
          .copy(local188)
          .sub(local193)
          .multiplyScalar(local199)
          .add(local193),
          local187
            .copy(local189)
            .sub(local193)
            .multiplyScalar(local199)
            .add(local193));
      }
      if (
        (local185.updateMatrixWorld(true),
        this.view.updateClipping?.(),
        (this.view.lastZoomTime = performance.now()),
        this.gesture)
      ) {
        let { mode: local200, x: local201, y: local202 } = this.gesture;
        this.begin(local200, local201, local202);
      }
      return true;
    }
  };
import * as THREE_9 from "three";
var Class6 = class extends THREE_9.Group {
  constructor(arg111) {
    (super(),
      (this.view = arg111),
      (this.renderOrder = -3),
      (this.step = 0),
      (this.helper = null),
      this.rebuild(50));
  }
  ["rebuild"](arg112) {
    let local203 = arg112 * 2000,
      local204 = this.helper,
      local205 = new THREE_9.GridHelper(local203, 2000, 7839406, 10336708);
    local205.rotation.x = Math.PI / 2;
    let local206 = Array.isArray(local205.material)
      ? local205.material
      : [local205.material];
    for (let local207 of local206)
      ((local207.transparent = true),
        (local207.opacity = 0.4),
        (local207.depthWrite = false),
        (local207.depthTest = true));
    if (
      ((local205.raycast = () => {}),
      (this.helper = local205),
      (this.step = arg112),
      this.add(local205),
      local204)
    ) {
      (this.remove(local204), local204.geometry.dispose());
      for (let local208 of Array.isArray(local204.material)
        ? local204.material
        : [local204.material])
        local208.dispose();
    }
  }
  ["update"]() {
    let local209 = this.view.style?.settings.gridSpacingMm ?? 50;
    local209 !== this.step && this.rebuild(local209);
  }
};
import * as THREE_10 from "three";
function fn5(arg113, arg114, arg115) {
  let local210 = [];
  for (let local211 = 0; local211 < arg113.length; local211++) {
    let local212 = arg113[local211],
      local213 = arg113[(local211 + 1) % arg113.length],
      local214 = arg115
        ? local212.z >= arg114 - 1e-9
        : local212.z <= arg114 + 1e-9,
      local215 = arg115
        ? local213.z >= arg114 - 1e-9
        : local213.z <= arg114 + 1e-9;
    if ((local214 && local210.push(local212), local214 !== local215)) {
      let local216 = (arg114 - local212.z) / (local213.z - local212.z);
      local210.push(local212.clone().lerp(local213, local216));
    }
  }
  return local210;
}
function fn6(arg116, arg117, arg118, arg119 = 4) {
  if (!Number.isFinite(arg118) || arg118 <= 0 || ![0, 1].includes(arg117))
    throw Error("型材端部带参数无效");
  let local217 = Math.min(arg119, arg118) / arg118,
    local218 = arg117 ? 1 - local217 : 0,
    local219 = arg117 ? 1 : local217,
    local220 = [];
  for (let local222 of arg116) {
    let local223 = local222.geometry || local222,
      local224 = local223.getAttribute("position"),
      local225 = local223.getIndex();
    if (!local224) continue;
    let local226 = local225 ? local225.count : local224.count;
    for (let local227 = 0; local227 < local226; local227 += 3) {
      let local228 = [0, 1, 2].map((arg120) =>
          new THREE_10.Vector3().fromBufferAttribute(
            local224,
            local225 ? local225.getX(local227 + arg120) : local227 + arg120,
          ),
        ),
        local229 = Math.min(...local228.map((arg121) => arg121.z)),
        local230 = Math.max(...local228.map((arg122) => arg122.z));
      if (
        local230 - local229 < 0.000001 ||
        local230 < local218 - 1e-9 ||
        local229 > local219 + 1e-9
      )
        continue;
      let local231 = fn5(local228, local218, true);
      local231 = fn5(local231, local219, false);
      for (let local232 = 1; local232 < local231.length - 1; local232++) {
        let local233 = local231[0],
          local234 = local231[local232],
          local235 = local231[local232 + 1];
        new THREE_10.Vector3()
          .crossVectors(
            local234.clone().sub(local233),
            local235.clone().sub(local233),
          )
          .lengthSq() > 1e-14 &&
          local220.push(
            ...local233.toArray(),
            ...local234.toArray(),
            ...local235.toArray(),
          );
      }
    }
  }
  let local221 = new THREE_10.BufferGeometry();
  return (
    local221.setAttribute(
      "position",
      new THREE_10.Float32BufferAttribute(local220, 3),
    ),
    local221.computeVertexNormals(),
    local221
  );
}
import * as THREE_11 from "three";
var value5 = 0.001,
  fn7 = (arg123, arg124, arg125) =>
    arg125?.(arg124) || arg123.definitions[arg124.componentId],
  fn8 = (arg126) => ({
    position: new THREE_11.Vector3(...arg126.position),
    rotation: new THREE_11.Quaternion(...arg126.quaternion),
  });
function fn9(arg127, arg128) {
  let local236 = arg128.bounds || arg128.meshData.bounds,
    { position: local237, rotation: local238 } = fn8(arg127),
    local239 = new THREE_11.Box3();
  for (let local240 of [local236.min[0], local236.max[0]])
    for (let local241 of [local236.min[1], local236.max[1]])
      for (let local242 of [0, arg127.length])
        local239.expandByPoint(
          new THREE_11.Vector3(local240, local241, local242)
            .applyQuaternion(local238)
            .add(local237),
        );
  return local239;
}
function fn10(arg129, arg130, arg131, arg132, arg133 = 0, arg134) {
  let local243 = arg134?.get(arg129);
  local243 ||
    ((local243 = profileMachiningMesh_buildClosedProfileBaseMesh(
      arg130.meshData,
      arg129.length,
      arg130,
    )),
    arg134?.set(arg129, local243));
  let { position: local244, rotation: local245 } = fn8(arg129),
    local246 = local243.vertices,
    local247 = local243.triangles,
    local248 = [];
  for (let local249 = 0; local249 < local247.length; local249 += 3) {
    let local250 = [];
    for (let local251 = 0; local251 < 3; local251++) {
      let local252 = local247[local249 + local251] * 3;
      local250.push(
        new THREE_11.Vector3(
          local246[local252],
          local246[local252 + 1],
          local246[local252 + 2],
        )
          .applyQuaternion(local245)
          .add(local244),
      );
    }
    local250.every(
      (arg135) =>
        Math.abs(arg135.clone().sub(arg131).dot(arg132) - arg133) < value5,
    ) && local248.push(local250);
  }
  return local248;
}
function fn11(arg136) {
  let local253 = 0;
  for (let local254 = 0; local254 < arg136.length; local254++) {
    let local255 = arg136[local254],
      local256 = arg136[(local254 + 1) % arg136.length];
    local253 += local255[0] * local256[1] - local255[1] * local256[0];
  }
  return local253 / 2;
}
function fn12(arg137, arg138) {
  let local257 = arg137,
    local258 = Math.sign(fn11(arg138));
  if (!local258) return 0;
  for (let local259 = 0; local259 < 3 && local257.length; local259++) {
    let local260 = arg138[local259],
      local261 = arg138[(local259 + 1) % 3],
      fn161 = (arg139) =>
        local258 *
        ((local261[0] - local260[0]) * (arg139[1] - local260[1]) -
          (local261[1] - local260[1]) * (arg139[0] - local260[0])),
      local262 = [];
    for (let local263 = 0; local263 < local257.length; local263++) {
      let local264 = local257[local263],
        local265 = local257[(local263 + 1) % local257.length],
        local266 = fn161(local264),
        local267 = fn161(local265);
      if (
        (local266 >= -1e-8 && local262.push(local264), local266 * local267 < 0)
      ) {
        let local268 = local266 / (local266 - local267);
        local262.push([
          local264[0] + (local265[0] - local264[0]) * local268,
          local264[1] + (local265[1] - local264[1]) * local268,
        ]);
      }
    }
    local257 = local262;
  }
  return local257.length < 3 ? 0 : Math.abs(fn11(local257));
}
function fn13(arg140, arg141, arg142, arg143, arg144, arg145) {
  let local269 = arg144.normal.clone(),
    local270 = arg144.point,
    local271 = local270.clone().addScaledVector(local269, -arg144.gap),
    local272 = fn10(arg140, arg141, local270, local269, 0, arg145),
    local273 = fn10(arg142, arg143, local271, local269, 0, arg145);
  if (!local272.length || !local273.length) return 0;
  let local274 = new THREE_11.Vector3(1, 0, 0);
  (Math.abs(local274.dot(local269)) > 0.9 && local274.set(0, 1, 0),
    local274.addScaledVector(local269, -local274.dot(local269)).normalize());
  let local275 = new THREE_11.Vector3()
      .crossVectors(local269, local274)
      .normalize(),
    fn162 = (arg146) =>
      arg146.map((arg147) => [arg147.dot(local274), arg147.dot(local275)]),
    local276 = local273.map(fn162);
  for (let local277 of local272) {
    let local278 = fn162(local277);
    for (let local279 of local276)
      if (fn12(local278, local279) > value5) return fn12(local278, local279);
  }
  return 0;
}
function fn14(
  arg148,
  arg149,
  arg150,
  {
    meshFor: arg151,
    overlapVolume: arg152,
    revision: arg154 = null,
    tolerance: arg155 = 5,
    meshCache: arg153,
  } = {},
) {
  if (arg149.id === arg150.id || arg149.hidden || arg150.hidden) return null;
  let local280 = fn7(arg148, arg149, arg151),
    local281 = fn7(arg148, arg150, arg151);
  if (local280?.kind !== "profile" || local281?.kind !== "profile") return null;
  let local282 = fn9(arg149, local280),
    local283 = fn9(arg150, local281);
  if (!local282.clone().expandByScalar(arg155).intersectsBox(local283))
    return null;
  let local284 = [arg149.id, arg150.id].sort(),
    local285 = {
      pairIds: local284,
      revision: arg154,
    },
    local286 = local282
      .clone()
      .intersect(local283)
      .getSize(new THREE_11.Vector3()),
    local287 = local286.x * local286.y * local286.z <= 0.01 ? 0 : null;
  if (local287 === null)
    try {
      local287 = arg152?.(arg149, arg150) ?? null;
    } catch {
      return {
        ...local285,
        kind: "unknown",
        reason: "实体相交检查未完成",
      };
    }
  if (Number.isFinite(local287) && local287 > 0.01)
    return {
      ...local285,
      kind: "penetration",
      point: local282
        .clone()
        .intersect(local283)
        .getCenter(new THREE_11.Vector3()),
      volumeMm3: local287,
      reason: "型材实体相交 " + local287.toFixed(2) + " mm³",
    };
  if (local287 === null)
    return {
      ...local285,
      kind: "unknown",
      reason: "实体相交检查未完成",
    };
  let local288 = [];
  for (let [local289, local290, local291, local292] of [
    [arg149, local280, arg150, local281],
    [arg150, local281, arg149, local280],
  ])
    for (let local293 of [0, 1]) {
      let local294 = geometryCore_u(
        local289,
        local290,
        local291,
        local292,
        local293,
        arg155,
      );
      if (
        !local294 ||
        local294.gap > arg155 + value5 ||
        fn13(local289, local290, local291, local292, local294, arg153) <= value5
      )
        continue;
      let local295 =
        local294.state === "valid" && local294.gap <= value5
          ? "touch"
          : local294.reason.startsWith("间隙")
            ? "gap"
            : "misaligned";
      local288.push({
        ...local285,
        sourceId: local289.id,
        end: local293,
        targetId: local291.id,
        kind: local295,
        point: local294.point,
        gapMm: local294.gap,
        normal: local294.normal,
        reason: local295 === "touch" ? "已贴合，未安装连接件" : local294.reason,
      });
    }
  return (
    local288.sort(
      (arg156, arg157) =>
        ({
          touch: 0,
          gap: 1,
          misaligned: 2,
        })[arg156.kind] -
          {
            touch: 0,
            gap: 1,
            misaligned: 2,
          }[arg157.kind] || arg156.gapMm - arg157.gapMm,
    ),
    local288.length ? local288[0] : null
  );
}
import * as THREE_12 from "three";
var value6 = {
  A: [1, 0, 0],
  B: [0, 1, 0],
  C: [-1, 0, 0],
  D: [0, -1, 0],
  start: [0, 0, -1],
  end: [0, 0, 1],
  iso: [1, -1, 0.7],
};
function fn15(
  arg158,
  arg159,
  arg160 = "A",
  arg161 = [],
  arg162 = 1,
  arg163 = 1,
) {
  if (!value6[arg160]) throw Error("未知型材预览视角");
  let local296 = arg159.bounds,
    local297 = (local296.min[0] + local296.max[0]) / 2,
    local298 = (local296.min[1] + local296.max[1]) / 2,
    local299 = Math.max(local296.size[0], local296.size[1]),
    local300 = arg160 === "start" || arg160 === "end",
    local301 =
      arg161.find((arg164) => arg164.kind !== "tapAnnotation") || arg161[0],
    local302 =
      local301?.kind === "tapAnnotation"
        ? local301.end === "A"
          ? 0
          : arg158.length
        : local301?.localOrigin?.[2],
    local303 = local300
      ? arg160 === "start"
        ? 0
        : arg158.length
      : arg162 > 1 && Number.isFinite(local302)
        ? local302
        : arg158.length / 2,
    local304 = new THREE_12.Vector3(...value6[arg160]).normalize(),
    local305 = local300
      ? new THREE_12.Vector3(0, 1, 0)
      : new THREE_12.Vector3(0, 0, 1),
    local306 = local305.clone().cross(local304).normalize(),
    local307 = local304.clone().cross(local306).normalize(),
    local308 = [local306, local307].map((arg165) => {
      let local312 = [];
      for (let local313 of [local296.min[0], local296.max[0]])
        for (let local314 of [local296.min[1], local296.max[1]])
          for (let local315 of [0, arg158.length])
            local312.push(
              new THREE_12.Vector3(local313, local314, local315).dot(arg165),
            );
      return Math.max(...local312) - Math.min(...local312);
    }),
    local309 =
      Math.max(local308[1], local308[0] / Math.max(arg163, 0.1)) * 1.15,
    local310 =
      (local299 * (arg160 === "iso" ? 2.5 : local300 ? 2.4 : 1.5)) /
      Math.max(arg163, 0.1),
    local311 =
      arg162 > 1 && !local300
        ? Math.min(local309, Math.max(160, local310))
        : Math.max(local309, local310);
  return {
    target: new THREE_12.Vector3(local297, local298, local303),
    direction: local304,
    span: Math.max(20, local311 / arg162),
    up: local305,
  };
}
var fn16 = (arg166) => {
    for (let local316 of [...arg166.children])
      (arg166.remove(local316),
        local316.traverse((arg167) => {
          (arg167.geometry?.dispose(), arg167.material?.dispose());
        }));
  },
  Class7 = class {
    constructor(arg168, arg169, arg170) {
      ((this.viewport = arg168),
        (this.container = arg169),
        (this.ownerId = arg170),
        (this.view = "iso"),
        (this.zoomFactor = 1),
        (this.operations = []),
        (this.scene = new THREE_12.Scene()),
        (this.scene.background = new THREE_12.Color("#e8f0f4")),
        (this.camera = new THREE_12.OrthographicCamera(
          -100,
          100,
          100,
          -100,
          0.1,
          1000000,
        )),
        (this.model = new THREE_12.Group()),
        (this.markers = new THREE_12.Group()),
        this.scene.add(
          this.model,
          this.markers,
          new THREE_12.HemisphereLight(16777215, 7637403, 2.4),
        ));
      let local317 = new THREE_12.DirectionalLight(16777215, 2);
      (local317.position.set(100, -150, 220),
        this.scene.add(local317),
        (this.renderer = new THREE_12.WebGLRenderer({
          antialias: true,
        })),
        this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2)),
        (this.renderer.outputColorSpace = THREE_12.SRGBColorSpace),
        this.renderer.domElement.setAttribute(
          "aria-label",
          "单根型材三维加工预览",
        ),
        this.renderer.domElement.addEventListener(
          "wheel",
          (this.onWheel = (arg171) => {
            (arg171.preventDefault(),
              arg171.stopPropagation(),
              this.zoom(arg171.deltaY < 0 ? 1.2 : 1 / 1.2));
          }),
          {
            passive: false,
          },
        ),
        arg169.append(this.renderer.domElement),
        (this.resizeObserver = new ResizeObserver(() => this.render())),
        this.resizeObserver.observe(arg169),
        this.update());
    }
    ["mount"](arg172, arg173) {
      (this.container !== arg172 &&
        (this.resizeObserver.unobserve(this.container),
        (this.container = arg172),
        arg172.append(this.renderer.domElement),
        this.resizeObserver.observe(arg172)),
        this.ownerId !== arg173 &&
          ((this.ownerId = arg173),
          (this.owner = null),
          (this.view = "iso"),
          (this.zoomFactor = 1),
          (this.operations = [])),
        this.update());
    }
    ["update"]() {
      let local318 = this.viewport.app.doc.state,
        local319 = local318.entities.find(
          (arg174) => arg174.id === this.ownerId,
        ),
        local320 = local318.definitions[local319?.componentId];
      if (
        !local319 ||
        local319.hidden ||
        local320?.kind !== "profile" ||
        this.viewport.app.doc.selection.size !== 1 ||
        !this.viewport.app.doc.selection.has(local319.id)
      ) {
        this.owner = null;
        for (let local325 of [...this.model.children])
          (this.model.remove(local325),
            this.viewport.geometry.disposeObject(local325));
        fn16(this.markers);
        return;
      }
      let local321 = {
          ...local319,
          position: [0, 0, 0],
          quaternion: [0, 0, 0, 1],
          scale: [1, 1, 1],
        },
        local322 = JSON.stringify(local321),
        local323 =
          this.viewport.app.machining?.definitionFor(local319, local318) ||
          null,
        local324 = JSON.stringify(local318.materials);
      if (
        this.owner?.id === local319.id &&
        this.ownerKey === local322 &&
        this.baseDefinition === local320 &&
        this.machinedDefinition === local323 &&
        this.materialsKey === local324
      ) {
        ((this.owner = local319), (this.definition = local320), this.render());
        return;
      }
      for (let local326 of [...this.model.children])
        (this.model.remove(local326),
          this.viewport.geometry.disposeObject(local326));
      (fn16(this.markers),
        (this.owner = local319),
        (this.definition = local320),
        (this.ownerKey = local322),
        (this.baseDefinition = local320),
        (this.machinedDefinition = local323),
        (this.materialsKey = local324),
        this.model.add(this.viewport.geometry.create(local321, local318)),
        this.drawOperations(),
        this.render());
    }
    ["setDraft"](arg175, arg176) {
      arg175 === this.ownerId &&
        ((this.operations = arg176), this.drawOperations(), this.render());
    }
    ["clearDraft"]() {
      ((this.operations = []), fn16(this.markers), this.render());
    }
    ["drawOperations"]() {
      if ((fn16(this.markers), !!this.owner))
        for (let local327 of this.operations) {
          if (local327.kind === "tapAnnotation") {
            let local333 = new THREE_12.Mesh(
              new THREE_12.SphereGeometry(2.3, 12, 8),
              new THREE_12.MeshBasicMaterial({
                color: "#ff9d2e",
                depthTest: false,
              }),
            );
            (local333.position.set(
              local327.localXY[0],
              local327.localXY[1],
              local327.end === "A" ? 0 : this.owner.length,
            ),
              (local333.renderOrder = 4),
              this.markers.add(local333));
            continue;
          }
          let local328 = new THREE_12.Vector3(...local327.localOrigin),
            local329 = new THREE_12.Vector3(...local327.localAxis),
            local330 = local328
              .clone()
              .addScaledVector(local329, local327.parameters.depth),
            local331 = local327.parameters.diameter / 2,
            fn163 = (arg177, arg178, arg179) => {
              let local334 = new THREE_12.RingGeometry(
                  Math.max(0.1, arg178 - 0.6),
                  arg178,
                  48,
                ),
                local335 = new THREE_12.Mesh(
                  local334,
                  new THREE_12.MeshBasicMaterial({
                    color: arg179,
                    side: THREE_12.DoubleSide,
                    depthTest: false,
                    depthWrite: false,
                  }),
                );
              (local335.position.copy(arg177),
                local335.quaternion.setFromUnitVectors(
                  new THREE_12.Vector3(0, 0, 1),
                  local329,
                ),
                (local335.renderOrder = 4),
                this.markers.add(local335));
            };
          (fn163(local328, local331, "#fa9934"),
            fn163(local330, local331, "#20a9aa"),
            local327.kind === "counterbore" &&
              fn163(
                local328,
                local327.parameters.secondDiameter / 2,
                "#ee6d39",
              ));
          let local332 = new THREE_12.Line(
            new THREE_12.BufferGeometry().setFromPoints([local328, local330]),
            new THREE_12.LineBasicMaterial({
              color: "#ed842b",
              depthTest: false,
            }),
          );
          ((local332.renderOrder = 4), this.markers.add(local332));
        }
    }
    ["setView"](arg180) {
      if (!value6[arg180]) throw Error("未知型材预览视角");
      ((this.view = arg180), (this.zoomFactor = 1), this.render());
    }
    ["zoom"](arg181) {
      if (!Number.isFinite(arg181) || arg181 <= 0)
        throw Error("预览缩放倍率无效");
      ((this.zoomFactor = Math.max(
        0.1,
        Math.min(1000000, this.zoomFactor * arg181),
      )),
        this.render());
    }
    ["render"]() {
      if (!this.owner || !this.container.isConnected) return;
      let local336 = this.container.clientWidth,
        local337 = this.container.clientHeight;
      if (local336 < 2 || local337 < 2) return;
      let local338 = local336 / local337,
        local339 = fn15(
          this.owner,
          this.definition,
          this.view,
          this.operations,
          this.zoomFactor,
          local338,
        ),
        local340 = local339.span / 2,
        local341 = Math.max(400, local339.span * 2);
      ((this.camera.left = -local340 * local338),
        (this.camera.right = local340 * local338),
        (this.camera.top = local340),
        (this.camera.bottom = -local340),
        (this.camera.near = 0.1),
        (this.camera.far =
          local341 +
          this.owner.length +
          Math.max(
            this.definition.bounds.size[0],
            this.definition.bounds.size[1],
          ) *
            4 +
          1000),
        this.camera.up.copy(local339.up),
        this.camera.position
          .copy(local339.target)
          .addScaledVector(local339.direction, local341),
        this.camera.lookAt(local339.target),
        this.camera.updateProjectionMatrix(),
        this.renderer.setSize(local336, local337, false),
        this.renderer.render(this.scene, this.camera));
    }
    ["dispose"]() {
      (this.resizeObserver.disconnect(),
        this.renderer.domElement.removeEventListener("wheel", this.onWheel));
      for (let local342 of [...this.model.children])
        (this.model.remove(local342),
          this.viewport.geometry.disposeObject(local342));
      (fn16(this.markers),
        this.renderer.dispose(),
        this.renderer.forceContextLoss(),
        this.renderer.domElement.remove());
    }
  };
import { LineSegments2 as three_LineSegments2_3 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry as three_LineSegmentsGeometry_3 } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineMaterial as three_LineMaterial_2 } from "three/addons/lines/LineMaterial.js";
var value7 = new THREE_4.Color("#20c8d6"),
  value8 = "#f28c28";
function fn17(arg182, arg183, arg184 = new WeakSet()) {
  if (arg182 === arg183) return true;
  if (
    !arg182 ||
    !arg183 ||
    typeof arg182 != "object" ||
    typeof arg183 != "object" ||
    Array.isArray(arg182) !== Array.isArray(arg183) ||
    (Array.isArray(arg182) && arg182.length !== arg183.length) ||
    (!Array.isArray(arg182) &&
      ![Object.prototype, null].includes(Object.getPrototypeOf(arg182))) ||
    (!Array.isArray(arg183) &&
      ![Object.prototype, null].includes(Object.getPrototypeOf(arg183))) ||
    arg184.has(arg182)
  )
    return false;
  let local343 = Object.keys(arg182),
    local344 = Object.keys(arg183);
  if (local343.length !== local344.length) return false;
  arg184.add(arg182);
  for (let local345 = 0; local345 < local343.length; local345++)
    if (
      local343[local345] !== local344[local345] ||
      !fn17(arg182[local343[local345]], arg183[local343[local345]], arg184)
    )
      return (arg184.delete(arg182), false);
  return (arg184.delete(arg182), true);
}
function fn18(arg185, arg186) {
  if (
    arg185.type !== "dimension" ||
    !fn17(arg185.quaternion, arg186.quaternion) ||
    !Array.isArray(arg185.endpoints) ||
    !Array.isArray(arg186.endpoints) ||
    arg185.endpoints.length !== arg186.endpoints.length
  )
    return arg186.endpoints;
  let local346 = arg185.position.map(
    (arg187, arg188) => arg186.position[arg188] - arg187,
  );
  return arg185.endpoints.every(
    (arg189, arg190) =>
      Array.isArray(arg189.point) &&
      Array.isArray(arg186.endpoints[arg190]?.point) &&
      arg189.point.length === 3 &&
      arg186.endpoints[arg190].point.length === 3 &&
      arg189.point.every(
        (arg191, arg192) =>
          Math.abs(
            arg186.endpoints[arg190].point[arg192] - arg191 - local346[arg192],
          ) < 1e-8,
      ),
  )
    ? arg186.endpoints.map((arg193, arg194) => ({
        ...arg193,
        point: arg185.endpoints[arg194].point,
      }))
    : arg186.endpoints;
}
function fn19(arg195, arg196) {
  if (["end-cap", "floor-mount"].includes(arg195.kind))
    return [arg195.hostEntityId];
  let local347 = new Set([arg195.srcEntityId, arg195.dstEntityId]);
  if (arg195.assemblyNodeId) {
    let local348 = (arg196.assemblyNodes || []).find(
      (arg197) => arg197.id === arg195.assemblyNodeId,
    );
    for (let local349 of local348?.profileIds || []) local347.add(local349);
  }
  return [...local347];
}
var value9 = Math.PI * 0.55,
  value10 = Math.PI * 0.5,
  value11 = 0.1;
function fn20(arg198, arg199, arg200, arg201) {
  let local350 = new THREE_4.Quaternion(...arg198.quaternion),
    local351,
    local352;
  if (arg200.hingeSide === "bottom" || arg200.hingeSide === "top") {
    let local353 = (arg200.hingeSide === "bottom" ? 1 : -1) * arg201 * value10;
    ((local351 = new THREE_4.Quaternion().setFromAxisAngle(
      new THREE_4.Vector3(1, 0, 0),
      local353,
    )),
      (local352 = new THREE_4.Vector3(
        0,
        arg199.min[1],
        arg200.hingeSide === "bottom" ? arg199.min[2] : arg199.max[2],
      )));
  } else {
    let local354 = (arg200.kind === "wood" ? arg198.woodDoorHinges : null)
        ? Math.PI * 0.5
        : value9,
      local355 = (arg200.hingeSide === "left" ? -1 : 1) * arg201 * local354;
    ((local351 = new THREE_4.Quaternion().setFromAxisAngle(
      new THREE_4.Vector3(0, 0, 1),
      local355,
    )),
      (local352 = new THREE_4.Vector3(
        arg200.hingeSide === "left" ? arg199.min[0] : arg199.max[0],
        arg199.min[1],
        0,
      )));
  }
  return {
    position: new THREE_4.Vector3(...arg198.position).add(
      local352
        .clone()
        .sub(local352.clone().applyQuaternion(local351))
        .applyQuaternion(local350),
    ),
    quaternion: local350.multiply(local351),
  };
}
function fn21(arg202, arg203, arg204, arg205) {
  let { position: local356, quaternion: local357 } = fn20(
    arg202,
    arg203,
    arg204,
    arg205,
  );
  return [
    [arg203.min[0], arg203.min[1]],
    [arg203.max[0], arg203.min[1]],
    [arg203.max[0], arg203.max[1]],
    [arg203.min[0], arg203.max[1]],
  ].map(([arg206, arg207]) =>
    new THREE_4.Vector3(arg206, arg207, 0)
      .applyQuaternion(local357)
      .add(local356),
  );
}
function fn22(arg208, arg209) {
  for (let local358 of [arg208, arg209])
    for (let local359 = 0; local359 < 4; local359++) {
      let local360 = local358[(local359 + 1) % 4]
          .clone()
          .sub(local358[local359]),
        local361 = new THREE_4.Vector2(-local360.y, local360.x).normalize(),
        fn164 = (arg210) => {
          let local364 = arg210.map(
            (arg211) => arg211.x * local361.x + arg211.y * local361.y,
          );
          return [Math.min(...local364), Math.max(...local364)];
        },
        local362 = fn164(arg208),
        local363 = fn164(arg209);
      if (
        Math.min(local362[1], local363[1]) -
          Math.max(local362[0], local363[0]) <=
        value11
      )
        return false;
    }
  return true;
}
function fn23(arg212, arg213, arg214, arg215, arg216, arg217) {
  if (arg215.hingeSide === "bottom" || arg215.hingeSide === "top") return false;
  let local365 = fn21(arg213, arg214, arg215, arg216),
    local366 = [
      arg213.position[2] + arg214.min[2],
      arg213.position[2] + arg214.max[2],
    ];
  for (let local367 of arg212.entities) {
    if (local367.id === arg213.id || local367.hidden) continue;
    let local368 = arg212.definitions[local367.componentId];
    if (local368) {
      if (local368.doorSpec) {
        let local369 = local368.bounds,
          local370 = [
            local367.position[2] + local369.min[2],
            local367.position[2] + local369.max[2],
          ];
        if (
          Math.min(local366[1], local370[1]) -
            Math.max(local366[0], local370[0]) >
            value11 &&
          fn22(
            local365,
            fn21(
              local367,
              local369,
              local368.doorSpec,
              arg217.get(local367.id) || 0,
            ),
          )
        )
          return true;
      } else {
        if (local368.kind === "profile" && Number.isFinite(local367.length)) {
          let local371 = fn9(local367, local368);
          if (
            Math.min(local366[1], local371.max.z) -
              Math.max(local366[0], local371.min.z) <=
            value11
          )
            continue;
          let local372 =
            Math.abs(
              new THREE_4.Vector3(0, 0, 1).applyQuaternion(
                new THREE_4.Quaternion(...local367.quaternion),
              ).z,
            ) > 0.999
              ? geometryCore_P(local367, local368, 0)
              : [
                  new THREE_4.Vector3(local371.min.x, local371.min.y, 0),
                  new THREE_4.Vector3(local371.max.x, local371.min.y, 0),
                  new THREE_4.Vector3(local371.max.x, local371.max.y, 0),
                  new THREE_4.Vector3(local371.min.x, local371.max.y, 0),
                ];
          if (fn22(local365, local372)) return true;
        }
      }
    }
  }
  return false;
}
function fn24(arg218, arg219, arg220, arg221) {
  if (!arg221?.idFor)
    return (
      !fn17(arg219.materials, arg220.materials) ||
      !fn17(arg219.assets, arg220.assets)
    );
  let local373 = arg220.definitions?.[arg218.componentId],
    local374 = new Set(),
    local375 = local373?.meshData?.parts?.length || 1;
  for (let local376 = 0; local376 < local375; local376++)
    local374.add(arg221.idFor(arg218, arg220, local376));
  for (let local377 of Object.keys(arg218.surfaceMaterials || {}))
    local374.add(arg221.idFor(arg218, arg220, 0, local377));
  for (let local378 of local374) {
    if (!local378) continue;
    let local379 =
        arg219.materials?.[local378] ??
        local373?.resources?.materials?.[local378],
      local380 =
        arg220.materials?.[local378] ??
        local373?.resources?.materials?.[local378];
    if (!fn17(local379, local380)) return true;
    let local381 = local379?.textureHash,
      local382 = local380?.textureHash;
    if (local381 || local382) {
      let local383 =
          arg219.assets?.[local381] ?? local373?.resources?.assets?.[local381],
        local384 =
          arg220.assets?.[local382] ?? local373?.resources?.assets?.[local382];
      if (!fn17(local383, local384)) return true;
    }
  }
  return false;
}
function fn25(arg222, arg223) {
  if (!arg222 || arg222.entities.length !== arg223.entities.length)
    return false;
  for (let local386 of new Set([
    ...Object.keys(arg222),
    ...Object.keys(arg223),
  ]))
    if (local386 !== "entities") {
      if (local386 === "definitions") {
        let local387 = arg222.definitions,
          local388 = arg223.definitions;
        if (Object.keys(local387).length !== Object.keys(local388).length)
          return false;
        for (let local389 of Object.keys(local387))
          if (
            !Object.hasOwn(local388, local389) ||
            !fn17(local387[local389], local388[local389])
          )
            return false;
      } else {
        if (!fn17(arg222[local386], arg223[local386])) return false;
      }
    }
  let local385 = false;
  for (let local390 = 0; local390 < arg222.entities.length; local390++) {
    let local391 = arg222.entities[local390],
      local392 = arg223.entities[local390];
    if (
      local391.id !== local392.id ||
      !fn17(local391, {
        ...local392,
        position: local391.position,
        quaternion: local391.quaternion,
        ...(local391.type === "dimension"
          ? {
              endpoints: fn18(local391, local392),
            }
          : {}),
      })
    )
      return false;
    (!fn17(local391.position, local392.position) ||
      !fn17(local391.quaternion, local392.quaternion)) &&
      (local385 = true);
  }
  return local385;
}
function fn26(arg224) {
  let local393 = arg224.userData.profileSelectionOriginalMaterial;
  return local393
    ? (arg224.material.dispose(),
      (arg224.material = local393),
      delete arg224.userData.profileSelectionOriginalMaterial,
      true)
    : false;
}
var Class8 = class {
  constructor(arg225, arg226) {
    ((this.app = arg225),
      (this.el = arg226),
      (this.geometry = new meshSlicing_MeshFactory(arg225)),
      (this.plannedGeometry = new meshSlicing_MeshFactory()),
      (this.scene = new THREE_4.Scene()),
      (this.scene.background = new THREE_4.Color("#729caf")),
      (this.camera = new THREE_4.PerspectiveCamera(38, 1, 0.1, 1000000)),
      this.camera.up.set(0, 0, 1),
      this.camera.position.set(1350, -1650, 1200),
      (this.renderer = new THREE_4.WebGLRenderer({
        antialias: true,
        preserveDrawingBuffer: true,
      })),
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2)),
      (this.renderer.transmissionResolutionScale = 0.5),
      (this.renderer.outputColorSpace = THREE_4.SRGBColorSpace),
      this.el.append(this.renderer.domElement),
      this.renderer.domElement.addEventListener(
        "wheel",
        () => {
          this.lastZoomTime = performance.now();
        },
        {
          passive: true,
        },
      ),
      (this.controls = new three_OrbitControls(this.camera, null)),
      this.controls.target.set(0, 0, 200),
      (this.controls.enableDamping = false),
      (this.controls.zoomToCursor = true),
      (this.controls.screenSpacePanning = true),
      (this.controls.minDistance = 5),
      (this.controls.maxDistance = 80000),
      this.renderer.domElement.addEventListener("contextmenu", (arg227) =>
        arg227.preventDefault(),
      ),
      this.controls.update(),
      this.scene.add(new THREE_4.HemisphereLight(16777215, 6518657, 2.3)));
    for (let [local394, local395, local396, local397] of [
      [1500, -1700, 2500, 3],
      [-1000, 1200, 1500, 1.8],
    ]) {
      let local398 = new THREE_4.DirectionalLight(16777215, local397);
      (local398.position.set(local394, local395, local396),
        this.scene.add(local398));
    }
    ((this.grid = new Class6(this)),
      this.scene.add(this.grid),
      (this.objects = new Map()),
      (this.drawerMotion = new Map()),
      (this.drawerMoving = new Set()),
      (this.doorMotion = new Map()),
      (this.doorMoving = new Set()),
      (this.profileIds = new Set()),
      (this.inspectConnections = false),
      (this.content = new THREE_4.Group()),
      (this.plannedContent = new THREE_4.Group()),
      (this.previewPlannedContent = new THREE_4.Group()),
      (this.preview = new THREE_4.Group()),
      (this.manualPreview = new THREE_4.Group()),
      (this.contactOverlay = new THREE_4.Group()),
      (this.geometryContactOverlay = new THREE_4.Group()),
      (this.previewContactOverlay = new THREE_4.Group()),
      (this.snapFeedbackOverlay = new THREE_4.Group()),
      (this.boardEditOverlay = new THREE_4.Group()),
      this.scene.add(
        this.content,
        this.plannedContent,
        this.previewPlannedContent,
        this.preview,
        this.manualPreview,
        this.contactOverlay,
        this.geometryContactOverlay,
        this.previewContactOverlay,
        this.snapFeedbackOverlay,
        this.boardEditOverlay,
      ),
      (this.ray = new THREE_4.Raycaster()),
      (this.ray.params.Line.threshold = 4),
      (this.selectionBoxes = []),
      (this.snapPoints = []),
      (this.contactDiagnosticGeneration = 0),
      (this.contactDiagnosticCache = new WeakMap()),
      (this.navigation = new Class5(this)),
      (this.inference = new profilePlacement_b(this)),
      (this.axes = new Class4(this)),
      (this.profileHandles = new Class2(this)),
      (this.moveGizmo = new Class3(this)),
      (this.dimensions = new dimensionGeometry_j(this)),
      new ResizeObserver(() => this.resize()).observe(arg226),
      this.resize(),
      arg225.doc.on("change", ({ label: arg228 }) => {
        let local399 = arg228 === "打开工程" || arg228 === "新建工程";
        (local399 &&
          (this.drawerMotion.clear(),
          this.drawerMoving.clear(),
          this.doorMotion.clear(),
          this.doorMoving.clear()),
          this.clearManualMachiningPreview(),
          !(
            (arg228 === "移动对象" || arg228 === "修正移动距离") &&
            this.syncPose()
          ) &&
            this.sync({
              reset: local399,
            }));
      }),
      arg225.doc.on("selection", () => {
        (this.clearManualMachiningPreview(),
          this.highlight(),
          this.manualProfilePreview?.update());
      }),
      (this.frames = 0),
      (this.lastPerf = performance.now()),
      (this.fps = 0),
      (this._renderVersion = 1),
      (this.requestRender = () => {
        this._renderVersion = (this._renderVersion || 0) + 1;
      }),
      this.el.addEventListener("pointermove", () => this.requestRender(), {
        passive: true,
      }),
      this.el.addEventListener("pointerdown", () => this.requestRender(), {
        passive: true,
      }),
      this.el.addEventListener("wheel", () => this.requestRender(), {
        passive: true,
      }));
    let fn165 = () => {
      ((this.frame = requestAnimationFrame(fn165)), this.controls.update());
      let local400 = !!(
          this.navigation.gesture ||
          performance.now() - (this.lastZoomTime ?? -1 / 0) < 180
        ),
        local401 = !!(
          this.drawerMoving.size ||
          this.doorMoving.size ||
          this.preview?.children?.length ||
          this.movePreview
        ),
        local402 = this.camera,
        local403 =
          local402.position.x.toFixed(3) +
          "," +
          local402.position.y.toFixed(3) +
          "," +
          local402.position.z.toFixed(3) +
          "|" +
          local402.quaternion.x.toFixed(4) +
          "," +
          local402.quaternion.y.toFixed(4) +
          "," +
          local402.quaternion.z.toFixed(4) +
          "," +
          local402.quaternion.w.toFixed(4) +
          "|" +
          local402.zoom.toFixed(4) +
          "|" +
          this.el.clientWidth +
          "x" +
          this.el.clientHeight +
          "|" +
          this._renderVersion +
          "|" +
          (local400 ? 1 : 0);
      if (!local401 && !local400 && local403 === this._lastFrameKey) {
        if ((this._idleFrames = (this._idleFrames || 0) + 1) > 2) return;
      } else ((this._lastFrameKey = local403), (this._idleFrames = 0));
      if (
        this.app.input?.toolId === "profile" &&
        !this.app.input.runtime.suspended &&
        !this.app.input.router.active
      ) {
        let local408 = [
          ...this.camera.position.toArray(),
          ...this.camera.quaternion.toArray(),
          this.camera.zoom,
        ].join(",");
        local408 !== this.profileCursorCameraKey &&
          ((this.profileCursorCameraKey = local408),
          this.profileCursorReady && this.app.input.update());
      } else this.profileCursorCameraKey = null;
      (this.updateDrawerMotion(),
        this.updateDoorMotion(),
        this.hasGuides && this.updateGuides(),
        this.grid.update(),
        this.updateClipping(),
        this.axes.update());
      let local404 = this.updateOverview(),
        local405 = this.objects.size >= 120,
        local406 = local400 && local405 ? 1 : Math.min(devicePixelRatio, 2);
      (this._appliedDpr !== local406 &&
        ((this._appliedDpr = local406), this.renderer.setPixelRatio(local406)),
        local400 ||
          (this.updateSilhouettes(),
          local404 &&
            this.overviewSilhouetteKey !== this.silhouetteKey &&
            (fn2(this.overview, this.content),
            (this.overviewSilhouetteKey = this.silhouetteKey))),
        this.profileHandles.updateScale(),
        this.moveGizmo?.updateScale(),
        this.dimensions.update(this.app.doc.state, {
          moving: local400,
        }),
        this.viewGizmo?.sync(),
        this.style?.beforeRender(),
        (this.drawerMoving.size || this.doorMoving.size) &&
          (this.renderer.shadowMap.needsUpdate = true),
        this.renderer.render(this.scene, this.camera),
        this.frames++);
      let local407 = performance.now();
      local407 - this.lastPerf > 1000 &&
        ((this.fps = Math.round(
          (this.frames * 1000) / (local407 - this.lastPerf),
        )),
        (this.frames = 0),
        (this.lastPerf = local407));
    };
    fn165();
  }
  ["resize"]() {
    let local409 = this.el.clientWidth,
      local410 = this.el.clientHeight;
    if (!(!local409 || !local410)) {
      if (
        (this.renderer.setSize(local409, local410),
        this.camera.isPerspectiveCamera)
      )
        this.camera.aspect = local409 / local410;
      else {
        let local411 = this.orthoSpan || 1200;
        ((this.camera.left = (-local411 * local409) / local410),
          (this.camera.right = (local411 * local409) / local410),
          (this.camera.top = local411),
          (this.camera.bottom = -local411));
      }
      this.camera.updateProjectionMatrix();
    }
  }
  ["sync"]({ reset: arg229 = false } = {}) {
    ((this.silhouetteDirty = true),
      (this.overviewDirty = true),
      this.renderer?.shadowMap && (this.renderer.shadowMap.needsUpdate = true),
      this.requestRender?.());
    let local412 = this.app.doc.state,
      local413 = arg229 ? null : this.renderedState,
      local414 = new Map(
        (local413?.entities || []).map((arg230) => [arg230.id, arg230]),
      ),
      local415 = new Set(local412.entities.map((arg231) => arg231.id));
    this.dynamicGuides = local412.entities.some(
      (arg232) => arg232.type === "guide" && !arg232.hidden,
    );
    let local416 =
        !local413 ||
        !fn17(local413.materials, local412.materials) ||
        !fn17(local413.assets, local412.assets),
      local417 = new Set();
    if (local413) {
      for (let local424 of new Set(
        [...local414.values(), ...local412.entities]
          .map((arg233) => arg233.componentId)
          .filter(Boolean),
      ))
        fn17(
          local413.definitions?.[local424],
          local412.definitions?.[local424],
        ) || local417.add(local424);
    }
    let local418 =
        !local413 || !fn17(local413.connections, local412.connections),
      local419 = new Set();
    if (local418) {
      for (let local425 of [
        ...(local413?.connections || []),
        ...(local412.connections || []),
      ])
        for (let local426 of [
          local425.hostEntityId,
          local425.srcEntityId,
          local425.dstEntityId,
          ...(local425.machining || []).map((arg234) => arg234.ownerEntityId),
        ])
          local426 && local419.add(local426);
    }
    let local420 = new Set(
      [...local414.keys()].filter((arg235) => !local415.has(arg235)),
    );
    (this.clearMovePreview(),
      this.clearProfileSnapFeedback(),
      this.clearConnectionInspect(),
      (this.renderedMachining ??= new Map()));
    for (let local427 of local412.entities) {
      let local428 = local414.get(local427.id),
        local429 = [
          "component",
          "panel",
          "line",
          "face",
          "curve",
          "guide",
        ].includes(local427.type),
        local430 =
          local427.type === "component"
            ? this.app.machining?.definitionFor(local427, local412)
            : null,
        local431 =
          !local428 ||
          !this.objects.has(local427.id) ||
          !local429 ||
          !fn17(local428, local427) ||
          local417.has(local427.componentId) ||
          (local416 &&
            fn24(local427, local413, local412, this.app.materials)) ||
          local419.has(local427.id) ||
          this.renderedMachining.get(local427.id) !== local430;
      local431 && local420.add(local427.id);
      let local432 = this.objects.get(local427.id);
      if (!local431) {
        (modelTransforms_buildEntityTransformMatrix(
          local427,
          local412,
        ).decompose(local432.position, local432.quaternion, local432.scale),
          (local432.visible = !local427.hidden));
        continue;
      }
      local432 &&
        (local432.traverse((arg236) => {
          arg236.isMesh && !arg236.isLineSegments2 && fn26(arg236);
        }),
        this.content.remove(local432),
        this.geometry.disposeObject(local432),
        this.objects.delete(local427.id));
      let local433;
      try {
        local429
          ? (local433 = this.geometry.create(local427, local412))
          : (local433 = this.app.host.providers
              .get(local427.type)
              ?.create(structuredClone(local427), local412));
      } catch (local434) {
        console.error(
          "[viewport.sync] 渲染实体失败:",
          local427.id,
          local427.name,
          local434,
        );
        continue;
      }
      local433 &&
        ((local433.userData.entityId = local427.id),
        this.objects.set(local427.id, local433),
        this.content.add(local433),
        this.renderedMachining.set(local427.id, local430));
    }
    for (let [local435, local436] of this.objects)
      local415.has(local435) ||
        (local436.traverse((arg237) => {
          arg237.isMesh && !arg237.isLineSegments2 && fn26(arg237);
        }),
        this.content.remove(local436),
        this.geometry.disposeObject(local436),
        this.objects.delete(local435),
        this.renderedMachining.delete(local435));
    this.renderPartCount = 0;
    for (let local437 of this.objects.values())
      local437.traverse((arg238) => {
        arg238.isMesh && !arg238.isLineSegments2 && this.renderPartCount++;
      });
    (this.syncDirectScrewVisibility(local412),
      (this.profileIds = new Set(
        local412.entities
          .filter(
            (arg239) =>
              arg239.type === "component" &&
              local412.definitions[arg239.componentId]?.kind === "profile",
          )
          .map((arg240) => arg240.id),
      )),
      (this.renderedState = local412),
      (this.hasGuides = (local412.entities || []).some(
        (arg241) => arg241.type === "guide" && !arg241.hidden,
      )),
      (this.silhouetteEntries = []));
    for (let [local438, local439] of this.objects)
      local439.traverse((arg242) => {
        arg242.userData?.silhouette &&
          this.silhouetteEntries.push([local438, local439, arg242]);
      });
    for (let local440 of this.drawerMotion.keys())
      this.objects.has(local440) ||
        (this.drawerMotion.delete(local440),
        this.drawerMoving.delete(local440));
    let local421 =
        local418 ||
        (local412.connections || []).some(
          (arg243) =>
            arg243.purpose === "machining-plan" &&
            fn19(arg243, local412).some((arg244) => local420.has(arg244)),
        ),
      local422 = new Map(),
      local423 = new Map(
        local412.entities.map((arg245) => [arg245.id, arg245]),
      );
    for (let local441 of new Set([...local414.keys(), ...local415])) {
      let local442 = local414.get(local441),
        local443 = local423.get(local441),
        local444 =
          local413?.definitions?.[local442?.componentId]?.kind === "profile",
        local445 =
          local412.definitions?.[local443?.componentId]?.kind === "profile";
      (!local444 && !local445) ||
        ((!local442 ||
          !local443 ||
          local442.componentId !== local443.componentId ||
          local417.has(local443.componentId) ||
          local419.has(local441) ||
          ["position", "quaternion", "scale", "length", "hidden"].some(
            (arg246) => !fn17(local442[arg246], local443[arg246]),
          )) &&
          local422.set(local441, null));
    }
    (this.updateDrawerMotion(performance.now(), true),
      this.updateDoorMotion?.(performance.now(), true),
      this.content.updateMatrixWorld(true),
      this.updateClipping(true),
      this.buildSnapPoints(),
      this.syncContacts(),
      local422.size ||
      (!this.contactDiagnostics && !this.contactDiagnosticPending)
        ? this.queueGeometryContacts(local422)
        : local418 &&
          this.contactDiagnostics &&
          this.renderGeometryContacts(this.contactDiagnostics.results),
      this.dimensions?.sync(local412),
      this.style?.applyObjects(),
      this.highlight(),
      this.boardEditBoundary(),
      this.style?.updateShadowBounds(),
      local421 &&
        ((local412.connections || []).some(
          (arg247) => arg247.purpose === "machining-plan",
        )
          ? ((this.plannedGeneration = (this.plannedGeneration || 0) + 1),
            this.syncPlannedHardware())
          : this.clearPlannedHardware()),
      this.manualProfilePreview?.update());
  }
  ["syncPose"]() {
    ((this.silhouetteDirty = true),
      (this.overviewDirty = true),
      this.renderer?.shadowMap && (this.renderer.shadowMap.needsUpdate = true),
      this.requestRender?.());
    let local446 = this.app.doc.state;
    if (
      !fn25(this.renderedState, local446) ||
      this.objects.size !==
        local446.entities.filter((arg248) => this.objects.has(arg248.id)).length
    )
      return false;
    let local447 = new Map(
        local446.entities.flatMap((arg249, arg250) => {
          let local452 = this.renderedState.entities[arg250];
          return fn17(arg249.position, local452.position) &&
            fn17(arg249.quaternion, local452.quaternion)
            ? []
            : [
                [
                  arg249.id,
                  fn17(arg249.quaternion, local452.quaternion)
                    ? new THREE_4.Vector3(...arg249.position).sub(
                        new THREE_4.Vector3(...local452.position),
                      )
                    : null,
                ],
              ];
        }),
      ),
      local448 = new Map(
        (local446.connections || []).map((arg251) => [arg251.id, arg251]),
      ),
      local449 = new Map(),
      local450 = false;
    for (let local453 of local446.connections || []) {
      if (local453.purpose !== "machining-plan") continue;
      let local454 = fn19(local453, local446),
        local455 = local454.filter((arg252) => local447.has(arg252));
      if (
        local455.length &&
        (local455.length !== local454.length ||
          !local447.get(local455[0]) ||
          local455.some(
            (arg253) =>
              !local447.get(arg253) ||
              local447
                .get(arg253)
                .distanceToSquared(local447.get(local455[0])) > 1e-8,
          ))
      ) {
        local450 = true;
        break;
      }
    }
    for (let local456 of this.plannedContent.children) {
      let local457 = local448.get(local456.userData.connectionId);
      if (!local457) {
        local450 = true;
        continue;
      }
      if (!local450) {
        let local458 = local447.get(fn19(local457, local446)[0]);
        local458 && local449.set(local456, local458);
      }
    }
    if (
      (this.clearMovePreview(),
      this.clearProfileSnapFeedback(),
      this.clearConnectionInspect(),
      local450)
    )
      this.plannedGeneration = (this.plannedGeneration || 0) + 1;
    else {
      for (let [local459, local460] of local449)
        local459.position.add(local460);
      this.plannedContent.updateMatrixWorld(true);
    }
    for (let local461 of local446.entities) {
      let local462 = this.objects.get(local461.id);
      local462 &&
        modelTransforms_buildEntityTransformMatrix(
          local461,
          local446,
        ).decompose(local462.position, local462.quaternion, local462.scale);
    }
    (this.syncDirectScrewVisibility(local446),
      (this.renderedState = local446),
      (this.hasGuides = (local446.entities || []).some(
        (arg254) => arg254.type === "guide" && !arg254.hidden,
      )),
      (this.silhouetteEntries = []));
    for (let [local463, local464] of this.objects)
      local464.traverse((arg255) => {
        arg255.userData?.silhouette &&
          this.silhouetteEntries.push([local463, local464, arg255]);
      });
    let local451 = new Map(
      [...local447].filter(([arg256]) => this.profileIds.has(arg256)),
    );
    return (
      this.updateDrawerMotion?.(performance.now(), true),
      this.updateDoorMotion?.(performance.now(), true),
      this.content.updateMatrixWorld(true),
      this.updateClipping(true),
      this.buildSnapPoints(),
      this.syncContacts(),
      local451.size && this.queueGeometryContacts(local451),
      this.dimensions?.sync(local446),
      this.boardEditBoundary(),
      this.style?.updateShadowBounds(),
      (local450 || !this.plannedContent.children.length) &&
        this.syncPlannedHardware(),
      true
    );
  }
  ["syncDirectScrewVisibility"](arg257) {
    for (let local465 of arg257.connections || []) {
      if (
        local465.kind !== "counterbore-tap" ||
        local465.purpose === "machining-plan"
      )
        continue;
      let local466 =
        hardwareGeometry_q(arg257, local465, this.app.connectionRecipes)
          .state === "valid";
      for (let local467 of local465.connectorEntityIds || []) {
        let local468 = this.objects.get(local467),
          local469 = arg257.entities.find((arg258) => arg258.id === local467);
        local468 &&
          local469?.connectionRole === "screw" &&
          (local468.visible = local466 && !local469.hidden);
      }
    }
  }
  ["queueGeometryContacts"](arg259) {
    let local470 = ++this.contactDiagnosticGeneration,
      local471 = new Set(arg259?.keys() || []),
      local472 = this.contactDiagnostics?.results || [];
    if (
      ((this.contactChangedIds = local471),
      (this.contactRetainedResults = local472.filter(
        (arg260) => !arg260.pairIds?.some((arg261) => local471.has(arg261)),
      )),
      (this.contactDiagnostics = null),
      (this.contactDiagnosticPending = true),
      arg259)
    ) {
      for (let local473 of [...this.geometryContactOverlay.children])
        local473.userData.contact?.pairIds?.some((arg262) =>
          arg259.has(arg262),
        ) &&
          (this.geometryContactOverlay.remove(local473),
          local473.geometry?.dispose(),
          local473.material?.dispose());
      (this.geometryContactOverlay.updateMatrixWorld(true),
        this.requestRender?.());
    } else this.clearGeometryContacts();
    (this.refreshInstantPenetrations?.(),
      requestAnimationFrame(() =>
        setTimeout(() => {
          local470 === this.contactDiagnosticGeneration &&
            this.refreshGeometryContacts(!!arg259);
        }, 0),
      ));
  }
  ["clearPlannedHardware"]() {
    this.plannedGeneration = (this.plannedGeneration || 0) + 1;
    for (let local474 of [...this.plannedContent.children])
      (this.plannedContent.remove(local474),
        this.geometry.disposeObject(local474));
  }
  ["clearPreviewPlannedHardware"]() {
    ((this.previewPlannedGeneration = (this.previewPlannedGeneration || 0) + 1),
      clearTimeout(this.previewPlannedTimer),
      (this.previewPlannedTimer = null));
    for (let local475 of [...(this.previewPlannedContent?.children || [])])
      (this.previewPlannedContent.remove(local475),
        this.plannedGeometry.disposeObject(local475));
  }
  ["queuePreviewPlannedHardware"](arg263, arg264, arg265) {
    if (
      (this.clearPreviewPlannedHardware(),
      !arg263.size || !this.previewPlannedContent)
    )
      return;
    let local476 = this.previewPlannedGeneration,
      local477 = this.app.doc.state,
      local478 = {
        ...local477,
        entities: local477.entities.map((arg266) =>
          arg264.has(arg266.id)
            ? {
                ...arg266,
                position: new THREE_4.Vector3(...arg266.position)
                  .add(arg265)
                  .toArray(),
              }
            : arg266,
        ),
        connections: local477.connections.map((arg267) =>
          arg263.has(arg267.id) && arg267.kind === "counterbore-tap"
            ? structuredClone(arg267)
            : arg267,
        ),
      };
    this.previewPlannedTimer = setTimeout(async () => {
      this.previewPlannedTimer = null;
      try {
        if (
          local476 !== this.previewPlannedGeneration ||
          local477 !== this.app.doc.state
        )
          return;
        geometryCore_nb(local477, local478);
        let local479 = await machiningAccessories_planMachiningAccessories(
          local478,
          this.app.connectionRecipes,
          this.app.catalog,
        );
        if (
          local476 !== this.previewPlannedGeneration ||
          local477 !== this.app.doc.state
        )
          return;
        for (let local480 of local479.instances.filter((arg268) =>
          arg263.has(arg268.connectionId),
        )) {
          let local481 = this.plannedGeometry.create(
            {
              ...local480,
              color: local480.role === "clip" ? "#b7c8d0" : "#98bba2",
            },
            {
              definitions: local479.definitions,
            },
          );
          ((local481.userData.previewPlannedHardware = true),
            this.previewPlannedContent.add(local481));
        }
        this.previewPlannedContent.updateMatrixWorld(true);
      } catch (local482) {
        local476 === this.previewPlannedGeneration &&
          console.error("移动预览加工配套显示失败", local482);
      }
    }, 80);
  }
  async ["syncPlannedHardware"]() {
    let local483 = this.app.doc.state,
      local484 = this.app.connectionRecipes,
      local485 = this.app.catalog,
      local486 = this.plannedGeneration;
    if (!(
      !local485 ||
      !(local483.connections || []).some(
        (arg269) => arg269.purpose === "machining-plan",
      )
    ))
      try {
        let local487 = await machiningAccessories_planMachiningAccessories(
          local483,
          local484,
          local485,
        );
        if (
          local486 !== this.plannedGeneration ||
          local483 !== this.app.doc.state
        )
          return;
        let local488 = [];
        for (let local489 of local487.instances) {
          let local490 = this.plannedGeometry.create(
            {
              ...local489,
              color: local489.role === "clip" ? "#b7c8d0" : "#98bba2",
            },
            {
              definitions: local487.definitions,
            },
          );
          ((local490.userData.plannedHardware = true),
            (local490.userData.connectionId = local489.connectionId),
            (local490.userData.illustrative = local489.illustrative),
            local488.push(local490));
        }
        this.clearPlannedHardware();
        for (let local491 of local488) this.plannedContent.add(local491);
        (this.plannedContent.updateMatrixWorld(true),
          this.movePreview &&
            this.previewMove(
              [...this.movePreview.ids],
              this.movePreview.delta,
            ));
      } catch (local492) {
        local486 === this.plannedGeneration &&
          (this.clearPlannedHardware(),
          console.error("连接加工配套显示失败", local492));
      }
  }
  ["syncContacts"]() {
    for (let local497 of [...this.contactOverlay.children])
      (this.contactOverlay.remove(local497),
        local497.geometry.dispose(),
        local497.material.dispose());
    let local493 = this.app.doc.state,
      local494 = new Map(
        local493.entities.map((arg270) => [arg270.id, arg270]),
      ),
      local495 = new Map(),
      fn166 = (arg271, arg272) =>
        new THREE_4.Vector3(
          arg272.localXY[0],
          arg272.localXY[1],
          arg272.end === "B" || arg272.end === "end" ? arg271.length : 0,
        )
          .applyQuaternion(new THREE_4.Quaternion(...arg271.quaternion))
          .add(new THREE_4.Vector3(...arg271.position));
    for (let local498 of local493.connections || []) {
      if (
        local498.kind === "floor-mount" &&
        local498.purpose === "placement-reference"
      )
        continue;
      let local499 = local494.get(
          ["end-cap", "floor-mount"].includes(local498.kind)
            ? local498.hostEntityId
            : local498.srcEntityId,
        ),
        local500 = ["end-cap", "floor-mount"].includes(local498.kind)
          ? local499
          : local494.get(local498.dstEntityId),
        local501 = local493.definitions[local499?.componentId];
      if (
        !local499 ||
        !local500 ||
        local499.hidden ||
        local500.hidden ||
        local501?.kind !== "profile" ||
        (local498.purpose !== "machining-plan" &&
          (!local498.connectorEntityIds?.length ||
            local498.connectorEntityIds.some(
              (arg273) => !local494.get(arg273),
            )))
      )
        continue;
      let local502 = this.app.installedConnectionStatus?.(
          local493,
          local498,
        ) || {
          state: "invalid",
          reason: "安装配方尚未加载",
        },
        local503 = (local498.machining || []).filter(
          (arg274) =>
            arg274.kind === "tapAnnotation" &&
            Array.isArray(arg274.localXY) &&
            arg274.localXY.length === 2,
        ),
        fn167 = (arg275, arg276) =>
          new THREE_4.Vector3(...arg275.position).add(
            new THREE_4.Vector3(
              0,
              0,
              arg276 ? arg275.length : 0,
            ).applyQuaternion(new THREE_4.Quaternion(...arg275.quaternion)),
          ),
        fn168 = () => {
          let local505 = local494.get(local498.connectorEntityIds?.[0]),
            local506 = local498.srcAnchor
              ? new THREE_4.Vector3().setFromMatrixPosition(
                  geometryCore_jb(local499, local498),
                )
              : local505
                ? new THREE_4.Vector3(...local505.position)
                : null,
            local507 = [];
          if (local506) {
            let fn170 = (arg277) => {
                if (
                  !arg277 ||
                  arg277.hidden ||
                  local493.definitions[arg277.componentId]?.kind !== "profile"
                )
                  return null;
                let local510 = fn167(arg277, 0).distanceTo(local506),
                  local511 = fn167(arg277, 1).distanceTo(local506),
                  local512 = local510 <= local511 ? 0 : 1,
                  local513 = Math.min(local510, local511),
                  local514 =
                    local493.definitions[arg277.componentId]?.bounds
                      ?.size?.[0] || 30;
                return local513 <= Math.max(local514 * 1.35, 36)
                  ? {
                      owner: arg277,
                      end: local512,
                      point: fn167(arg277, local512),
                      dist: local513,
                    }
                  : null;
              },
              local508 = fn170(local499),
              local509 = local500 !== local499 ? fn170(local500) : null;
            local508 && local509
              ? Math.abs(local508.dist - local509.dist) <= 4
                ? local507.push(local508, local509)
                : local507.push(
                    local509.dist < local508.dist ? local509 : local508,
                  )
              : local509
                ? local507.push(local509)
                : local508 && local507.push(local508);
          }
          return local507.length
            ? local507
            : local498.srcAnchor
              ? [
                  {
                    owner: local499,
                    end: local498.srcAnchor.end,
                    point: local506 || fn167(local499, local498.srcAnchor.end),
                  },
                ]
              : [];
        },
        fn169 = () => {
          let local515 = local494.get(local498.connectorEntityIds?.[0]),
            local516 = local515
              ? new THREE_4.Vector3(...local515.position)
              : null;
          if (!local516) return [];
          let local517 = [],
            local518 = [],
            fn171 = (arg278, arg279) => {
              let local519 = local493.definitions[arg278.componentId],
                local520 = local519?.bounds || local519?.meshData?.bounds,
                local521 = hardwareGeometry_c(arg278.endSlices)?.[
                  arg279 ? "end" : "start"
                ];
              if (!local521 || !local520) return fn167(arg278, arg279);
              let local522 = hardwareGeometry_e(
                local520,
                arg278.length,
                arg279 ? "end" : "start",
                local521,
              );
              if (!local522 || Math.abs(local522.normal.z) < 0.000001)
                return fn167(arg278, arg279);
              let local523 = (local520.min[0] + local520.max[0]) / 2,
                local524 = (local520.min[1] + local520.max[1]) / 2,
                local525 = Math.max(
                  0,
                  Math.min(
                    arg278.length,
                    -(
                      local522.normal.x * local523 +
                      local522.normal.y * local524 +
                      local522.constant
                    ) / local522.normal.z,
                  ),
                );
              return new THREE_4.Vector3(local523, local524, local525)
                .applyQuaternion(new THREE_4.Quaternion(...arg278.quaternion))
                .add(new THREE_4.Vector3(...arg278.position));
            };
          for (let local526 of [local499, local500]) {
            if (
              !local526 ||
              local526.hidden ||
              local493.definitions[local526.componentId]?.kind !== "profile"
            )
              continue;
            let local527 =
                local493.definitions[local526.componentId]?.bounds?.size?.[0] ||
                30,
              local528 = Math.max(local527 * 4.5, 150),
              local529 = hardwareGeometry_c(local526.endSlices),
              local530 = null;
            for (let local531 of [0, 1]) {
              let local532 = fn171(local526, local531),
                local533 = local532.distanceTo(local516),
                local534 = !!local529?.[local531 ? "end" : "start"];
              local533 <= local528 &&
                (!local530 ||
                  (local534 && !local530.hasSlice) ||
                  (local534 === local530.hasSlice &&
                    local533 < local530.dist)) &&
                (local530 = {
                  owner: local526,
                  end: local531,
                  point: local532,
                  dist: local533,
                  hasSlice: local534,
                });
            }
            local530 &&
              (local530.hasSlice ? local517 : local518).push(local530);
          }
          return local517.length
            ? local517
            : (local518.sort((arg280, arg281) => arg280.dist - arg281.dist),
              local518.length ? [local518[0]] : []);
        },
        local504 = ["end-cap", "floor-mount"].includes(local498.kind)
          ? [
              {
                owner: local499,
                end: local498.end,
                point: fn167(local499, local498.end),
              },
            ]
          : local498.kind === "angle-bracket"
            ? fn169()
            : ["slot-angle", "corner-bracket", "flat-plate"].includes(
                  local498.kind,
                )
              ? fn168()
              : local498.kind === "three-way-joint" || !local498.srcAnchor
                ? local503.map((arg282) => ({
                    owner: local494.get(arg282.ownerEntityId),
                    end: arg282.end === "B" || arg282.end === "end" ? 1 : 0,
                    operation: arg282,
                  }))
                : [
                    {
                      owner: local499,
                      end: local498.srcAnchor.end,
                      point: new THREE_4.Vector3().setFromMatrixPosition(
                        geometryCore_jb(local499, local498),
                      ),
                    },
                  ];
      for (let local535 of local504) {
        let local536 = local535.owner,
          local537 = local493.definitions[local536?.componentId];
        if (!local536 || local536.hidden || local537?.kind !== "profile")
          continue;
        let local538 = local536.id + ":" + local535.end,
          local539 = local535.point || fn166(local536, local535.operation);
        (local495.has(local538) ||
          local495.set(local538, {
            source: local536,
            def: local537,
            end: local535.end,
            point: local539,
            records: [],
          }),
          local495
            .get(local538)
            .records.some((arg283) => arg283.record.id === local498.id) ||
            local495.get(local538).records.push({
              record: local498,
              status: local502,
            }));
      }
      for (let local540 of local503) {
        let local541 = local494.get(local540.ownerEntityId);
        if (
          !local541 ||
          local541.hidden ||
          local493.definitions[local541.componentId]?.kind !== "profile"
        )
          continue;
        let local542 = fn166(local541, local540),
          local543 = new THREE_4.Points(
            new THREE_4.BufferGeometry().setFromPoints([local542]),
            new THREE_4.PointsMaterial({
              color: "#e99c37",
              size: 6,
              sizeAttenuation: false,
              depthTest: false,
              depthWrite: false,
            }),
          );
        ((local543.renderOrder = 8),
          (local543.userData.contact = {
            state: "annotation",
            reason:
              (local541.partNumber || local541.name || "型材") +
              " " +
              local540.end +
              " 端孔需攻丝 " +
              local540.thread +
              "，有效深 " +
              local540.effectiveDepthMm +
              " mm（工艺标注）",
            point: local542,
            connectionId: local498.id,
            sourceId: local541.id,
          }),
          this.contactOverlay.add(local543));
      }
    }
    let local496 = new Set();
    for (let {
      source: local544,
      def: local545,
      end: local546,
      point: local547,
      records: local548,
    } of local495.values()) {
      let local549 = local548.find((arg284) => arg284.status.state !== "valid"),
        local550 = local549 || local548[0],
        local551 = local550.status,
        local552 = local550.record,
        local553 = (() => {
          let local555 = hardwareGeometry_c(local544.endSlices)?.[
            local546 ? "end" : "start"
          ];
          if (!local555)
            return fn6(
              this.geometry.component(local545),
              local546,
              local544.length,
            );
          let local556 = local545.bounds || local545.meshData?.bounds,
            local557 = hardwareGeometry_e(
              local556,
              local544.length,
              local546 ? "end" : "start",
              local555,
            );
          if (!local557 || Math.abs(local557.normal.z) < 0.000001)
            return fn6(
              this.geometry.component(local545),
              local546,
              local544.length,
            );
          let fn172 = (arg285, arg286) =>
              -(
                local557.normal.x * arg285 +
                local557.normal.y * arg286 +
                local557.constant
              ) / local557.normal.z,
            local558 = 2.4,
            local559 = local546 ? -local558 : local558,
            local560 = [],
            local561 = [
              [local556.min[0], local556.min[1]],
              [local556.max[0], local556.min[1]],
              [local556.max[0], local556.max[1]],
              [local556.min[0], local556.max[1]],
            ];
          for (let local563 = 0; local563 < 4; local563++) {
            let [local564, local565] = local561[local563],
              [local566, local567] = local561[(local563 + 1) % 4],
              local568 =
                Math.max(
                  0,
                  Math.min(local544.length, fn172(local564, local565)),
                ) / local544.length,
              local569 =
                Math.max(
                  0,
                  Math.min(local544.length, fn172(local566, local567)),
                ) / local544.length,
              local570 =
                Math.max(
                  0,
                  Math.min(
                    local544.length,
                    fn172(local564, local565) + local559,
                  ),
                ) / local544.length,
              local571 =
                Math.max(
                  0,
                  Math.min(
                    local544.length,
                    fn172(local566, local567) + local559,
                  ),
                ) / local544.length;
            local560.push(
              local564,
              local565,
              local568,
              local566,
              local567,
              local569,
              local566,
              local567,
              local571,
              local564,
              local565,
              local568,
              local566,
              local567,
              local571,
              local564,
              local565,
              local570,
            );
          }
          let local562 = new THREE_4.BufferGeometry();
          return (
            local562.setAttribute(
              "position",
              new THREE_4.Float32BufferAttribute(local560, 3),
            ),
            local562
          );
        })();
      if (
        (local551.state === "valid" &&
          local496.add(local544.id + ":" + local546),
        !local553.getAttribute("position").count)
      ) {
        local553.dispose();
        continue;
      }
      let local554 = new THREE_4.Mesh(
        local553,
        new THREE_4.MeshBasicMaterial({
          color: local551.state === "valid" ? "#0000d9" : "#e04444",
          opacity: 0.82,
          transparent: true,
          side: THREE_4.DoubleSide,
          depthTest: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -3,
        }),
      );
      (local554.position.fromArray(local544.position),
        local554.quaternion.fromArray(local544.quaternion),
        local554.scale.set(1, 1, local544.length),
        (local554.renderOrder = 6),
        (local554.userData.contact = {
          ...local551,
          reason:
            local548.length > 1
              ? "同端已有 " +
                local548.length +
                " 处连接/加工；" +
                local551.reason
              : local551.reason,
          connectionId: local552.id,
          connectionIds: local548.map((arg287) => arg287.record.id),
          sourceId: local544.id,
          targetId: local552.dstEntityId,
          point: local547,
        }),
        this.contactOverlay.add(local554));
    }
    ((this.validConnectedEnds = local496),
      this.contactOverlay.updateMatrixWorld(true),
      this.requestRender?.(),
      this.contactDiagnostics?.results &&
        this.renderGeometryContacts(this.contactDiagnostics.results));
  }
  ["refreshInstantPenetrations"]() {
    let local572 = this.app.doc.state,
      local573 = local572.entities
        .filter(
          (arg288) =>
            !arg288.hidden &&
            local572.definitions[arg288.componentId]?.kind === "profile" &&
            Number.isFinite(arg288.length),
        )
        .map((arg289) => {
          let local576 = local572.definitions[arg289.componentId],
            local577 = local576.bounds || local576.meshData?.bounds,
            local578 = new THREE_4.Quaternion(...arg289.quaternion),
            local579 = new THREE_4.Vector3(...arg289.position),
            local580 = hardwareGeometry_c(arg289.endSlices),
            local581 = local580?.start
              ? hardwareGeometry_e(
                  local577,
                  arg289.length,
                  "start",
                  local580.start,
                )
              : null,
            local582 = local580?.end
              ? hardwareGeometry_e(local577, arg289.length, "end", local580.end)
              : null,
            fn174 = (arg290, arg291, arg292) => {
              let local585 = arg292 ? local582 : local581;
              return !local585 || Math.abs(local585.normal.z) < 0.000001
                ? arg292
                  ? arg289.length
                  : 0
                : -(
                    local585.normal.x * arg290 +
                    local585.normal.y * arg291 +
                    local585.constant
                  ) / local585.normal.z;
            },
            local583 = [];
          for (let local586 of [local577.min[0], local577.max[0]])
            for (let local587 of [local577.min[1], local577.max[1]]) {
              let local588 = Math.max(
                  0,
                  Math.min(arg289.length, fn174(local586, local587, false)),
                ),
                local589 = Math.max(
                  local588,
                  Math.min(arg289.length, fn174(local586, local587, true)),
                );
              local583.push(
                new THREE_4.Vector3(local586, local587, local588)
                  .applyQuaternion(local578)
                  .add(local579),
                new THREE_4.Vector3(local586, local587, local589)
                  .applyQuaternion(local578)
                  .add(local579),
              );
            }
          let local584 = new THREE_4.Box3().setFromPoints(local583);
          return {
            e: arg289,
            b: local577,
            q: local578,
            invQ: local578.clone().invert(),
            pos: local579,
            corners: local583,
            box: local584,
            sliced: !!local580,
          };
        }),
      local574 = new Set(),
      local575 = 0.5,
      fn173 = (arg293, arg294) => {
        let local590 = 1 / 0,
          local591 = -1 / 0,
          local592 = 1 / 0,
          local593 = -1 / 0,
          local594 = 1 / 0,
          local595 = -1 / 0;
        for (let local596 of arg293.corners) {
          let local597 = local596
            .clone()
            .sub(arg294.pos)
            .applyQuaternion(arg294.invQ);
          (local597.x < local590 && (local590 = local597.x),
            local597.x > local591 && (local591 = local597.x),
            local597.y < local592 && (local592 = local597.y),
            local597.y > local593 && (local593 = local597.y),
            local597.z < local594 && (local594 = local597.z),
            local597.z > local595 && (local595 = local597.z));
        }
        return (
          Math.min(local591, arg294.b.max[0]) -
            Math.max(local590, arg294.b.min[0]) >
            local575 &&
          Math.min(local593, arg294.b.max[1]) -
            Math.max(local592, arg294.b.min[1]) >
            local575 &&
          Math.min(local595, arg294.e.length) - Math.max(local594, 0) > local575
        );
      };
    for (let local598 = 0; local598 < local573.length; local598++)
      for (
        let local599 = local598 + 1;
        local599 < local573.length;
        local599++
      ) {
        let local600 = local573[local598],
          local601 = local573[local599];
        if (!local600.box.intersectsBox(local601.box)) continue;
        let local602 =
            Math.min(local600.box.max.x, local601.box.max.x) -
            Math.max(local600.box.min.x, local601.box.min.x),
          local603 =
            Math.min(local600.box.max.y, local601.box.max.y) -
            Math.max(local600.box.min.y, local601.box.min.y),
          local604 =
            Math.min(local600.box.max.z, local601.box.max.z) -
            Math.max(local600.box.min.z, local601.box.min.z);
        if (!(
          local602 <= local575 ||
          local603 <= local575 ||
          local604 <= local575
        )) {
          if (local600.sliced || local601.sliced) {
            let local605 = local600.corners.some((arg295) => {
                let local607 = arg295
                  .clone()
                  .sub(local601.pos)
                  .applyQuaternion(local601.invQ);
                return (
                  local607.x > local601.b.min[0] + local575 &&
                  local607.x < local601.b.max[0] - local575 &&
                  local607.y > local601.b.min[1] + local575 &&
                  local607.y < local601.b.max[1] - local575 &&
                  local607.z > local575 &&
                  local607.z < local601.e.length - local575
                );
              }),
              local606 = local601.corners.some((arg296) => {
                let local608 = arg296
                  .clone()
                  .sub(local600.pos)
                  .applyQuaternion(local600.invQ);
                return (
                  local608.x > local600.b.min[0] + local575 &&
                  local608.x < local600.b.max[0] - local575 &&
                  local608.y > local600.b.min[1] + local575 &&
                  local608.y < local600.b.max[1] - local575 &&
                  local608.z > local575 &&
                  local608.z < local600.e.length - local575
                );
              });
            (local605 || local606) &&
              (local574.add(local600.e.id), local574.add(local601.e.id));
            continue;
          }
          fn173(local600, local601) &&
            fn173(local601, local600) &&
            (local574.add(local600.e.id), local574.add(local601.e.id));
        }
      }
    ((this.penetratingProfileIds = local574), this.paintSelection?.());
  }
  ["clearGeometryContacts"]() {
    for (let local609 of [...this.geometryContactOverlay.children])
      (this.geometryContactOverlay.remove(local609),
        local609.geometry?.dispose(),
        local609.material?.dispose());
    this.penetratingProfileIds?.size &&
      (this.penetratingProfileIds.clear(), this.paintSelection?.());
  }
  async ["refreshGeometryContacts"](arg297 = false) {
    let local610 = this.app.doc.state,
      local611 = ++this.contactDiagnosticGeneration;
    arg297 || this.clearGeometryContacts();
    let local612 = this.contactDiagnosticCache.get(local610);
    if (local612) {
      ((this.contactDiagnostics = local612),
        (this.contactDiagnosticPending = false),
        this.renderGeometryContacts(local612.results));
      return;
    }
    let local613 = this.app.machining;
    if (!local613) {
      this.contactDiagnosticPending = false;
      return;
    }
    let local614 = local610.entities.filter(
        (arg298) =>
          !arg298.hidden &&
          local610.definitions[arg298.componentId]?.kind === "profile",
      ),
      local615 = [],
      local616 = local614
        .map((arg299, arg300) => ({
          entity: arg299,
          index: arg300,
          box: fn9(arg299, local610.definitions[arg299.componentId]),
        }))
        .sort((arg301, arg302) => arg301.box.min.x - arg302.box.min.x);
    for (let [local620, local621] of local616.entries()) {
      let local622 = local621.box.clone().expandByScalar(5);
      for (
        let local623 = local620 + 1;
        local623 < local616.length &&
        local616[local623].box.min.x <= local622.max.x;
        local623++
      ) {
        let local624 = local616[local623];
        local622.intersectsBox(local624.box) &&
          local615.push(
            local621.index < local624.index
              ? [local621.entity, local624.entity]
              : [local624.entity, local621.entity],
          );
      }
    }
    let local617 = this.contactChangedIds || new Set();
    local617.size &&
      local615.sort(
        (arg303, arg304) =>
          Number(arg304.some((arg305) => local617.has(arg305.id))) -
          Number(arg303.some((arg306) => local617.has(arg306.id))),
      );
    let local618 = performance.now(),
      local619 = [];
    if (!local615.length) {
      (this.clearGeometryContacts(),
        (this.contactDiagnostics = {
          results: local619,
          considered: 0,
          durationMs: 0,
        }),
        (this.contactDiagnosticPending = false));
      return;
    }
    try {
      if (
        (await local613.init(),
        await local613.prepareState(local610, {
          ownerIds: [
            ...new Set(
              local615.flatMap((arg307) => arg307.map((arg308) => arg308.id)),
            ),
          ],
        }),
        local611 !== this.contactDiagnosticGeneration)
      )
        return;
      let local625 = local613.operations(local610),
        local626 = new WeakMap(),
        fn175 = (arg309) => {
          if (!local625.has(arg309.id)) return null;
          let local630 = local613.definitionFor(arg309, local610);
          if (!local630) throw Error("加工网格尚未准备好");
          return local630;
        },
        local627 = new Map(
          local616.map((arg310) => [arg310.entity.id, arg310.box]),
        ),
        fn176 = (arg311, arg312) => {
          let local631 = local627.get(arg311.id),
            local632 = local627.get(arg312.id);
          if (local631 && local632) {
            let local633 =
                Math.min(local631.max.x, local632.max.x) -
                Math.max(local631.min.x, local632.min.x),
              local634 =
                Math.min(local631.max.y, local632.max.y) -
                Math.max(local631.min.y, local632.min.y),
              local635 =
                Math.min(local631.max.z, local632.max.z) -
                Math.max(local631.min.z, local632.min.z);
            if (local633 <= 0.25 || local634 <= 0.25 || local635 <= 0.25)
              return 0;
          }
          return projectContainer_b(local613.wasm, local610, arg311, arg312, {
            definitionFor: fn175,
          });
        },
        local628 = performance.now();
      for (let local636 = 0; local636 < local615.length; local636++) {
        let [local637, local638] = local615[local636],
          local639;
        try {
          local639 = fn14(local610, local637, local638, {
            meshFor: fn175,
            meshCache: local626,
            revision: local611,
            overlapVolume: fn176,
          });
        } catch {
          local639 = {
            pairIds: [local637.id, local638.id],
            kind: "unknown",
            reason: "实体接触检查未完成",
            revision: local611,
          };
        }
        if (
          (local639 && local619.push(local639),
          performance.now() - local628 > 14 || local636 === local615.length - 1)
        ) {
          let local640 = new Set(
              local619.map((arg313) => arg313.pairIds.join(":")),
            ),
            local641 = [
              ...(this.contactRetainedResults || []).filter(
                (arg314) => !local640.has(arg314.pairIds.join(":")),
              ),
              ...local619,
            ];
          if (
            ((this.contactDiagnostics = {
              results: local641,
              considered: local636 + 1,
              durationMs: performance.now() - local618,
            }),
            this.renderGeometryContacts(local641),
            local636 < local615.length - 1)
          ) {
            if (
              (await new Promise((arg315) => setTimeout(arg315, 0)),
              local611 !== this.contactDiagnosticGeneration)
            )
              return;
            local628 = performance.now();
          }
        }
      }
      let local629 = {
        results: local619,
        considered: local615.length,
        durationMs: performance.now() - local618,
      };
      (this.contactDiagnosticCache.set(local610, local629),
        local610 !== this.app.doc.state &&
          this.contactDiagnosticCache.set(this.app.doc.state, local629),
        (this.contactDiagnostics = local629),
        (this.contactDiagnosticPending = false),
        (this.contactRetainedResults = null),
        this.renderGeometryContacts(local619));
    } catch (local642) {
      local611 === this.contactDiagnosticGeneration &&
        ((this.contactDiagnosticPending = false),
        console.error("型材接触诊断失败", local642));
    }
  }
  ["renderGeometryContacts"](arg316) {
    this.clearGeometryContacts();
    let local643 = this.app.doc.state,
      local644 = new Map(
        local643.entities.map((arg317) => [arg317.id, arg317]),
      ),
      local645 = new Set(
        (local643.connections || [])
          .filter(
            (arg318) =>
              arg318.connectorEntityIds?.length ||
              arg318.purpose === "machining-plan",
          )
          .map((arg319) =>
            [arg319.srcEntityId, arg319.dstEntityId].sort().join(":"),
          ),
      ),
      local646 = new Set();
    for (let local648 of arg316) {
      if (
        !["touch", "gap", "penetration", "misaligned"].includes(
          local648.kind,
        ) ||
        (local648.kind !== "penetration" &&
          (local645.has(local648.pairIds.join(":")) ||
            this.validConnectedEnds?.has(
              local648.sourceId + ":" + local648.end,
            )))
      )
        continue;
      if (local648.kind === "penetration") {
        let local654 = local644.get(local648.pairIds[0]),
          local655 = local644.get(local648.pairIds[1]);
        if (!local654 || !local655) continue;
        (local646.add(local654.id), local646.add(local655.id));
        let local656 = fn9(
          local654,
          local643.definitions[local654.componentId],
        ).intersect(fn9(local655, local643.definitions[local655.componentId]));
        if (local656.isEmpty()) continue;
        let local657 = new THREE_4.Box3Helper(local656, 14697540);
        ((local657.material.depthTest = false),
          (local657.renderOrder = 10),
          (local657.userData.contact = {
            state: "penetration",
            reason: local648.reason,
            point: local648.point?.clone(),
            pairIds: local648.pairIds,
          }),
          this.geometryContactOverlay.add(local657));
        continue;
      }
      let local649 = local644.get(local648.sourceId),
        local650 = local643.definitions[local649?.componentId];
      if (!local649 || !local650) continue;
      let local651 = fn6(
        this.geometry.component(local650),
        local648.end,
        local649.length,
        1.5,
      );
      if (!local651.getAttribute("position").count) {
        local651.dispose();
        continue;
      }
      let local652 =
          local648.kind === "touch"
            ? "#f5c542"
            : local648.kind === "gap"
              ? "#e04444"
              : "#e88b30",
        local653 = new THREE_4.Mesh(
          local651,
          new THREE_4.MeshBasicMaterial({
            color: local652,
            opacity: local648.kind === "touch" ? 0.82 : 0.76,
            transparent: true,
            side: THREE_4.DoubleSide,
            depthTest: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2,
          }),
        );
      (local653.position.fromArray(local649.position),
        local653.quaternion.fromArray(local649.quaternion),
        local653.scale.set(1, 1, local649.length),
        (local653.renderOrder = 6),
        (local653.userData.contact = {
          state: local648.kind,
          reason: local648.reason,
          point: local648.point?.clone(),
          pairIds: local648.pairIds,
          sourceId: local648.sourceId,
          targetId: local648.targetId,
        }),
        this.geometryContactOverlay.add(local653));
    }
    let local647 = local643.entities.filter(
      (arg320) =>
        !arg320.hidden &&
        local643.definitions[arg320.componentId]?.kind === "profile" &&
        Number.isFinite(arg320.length),
    );
    for (let local658 of local647) {
      let local659 = hardwareGeometry_c(local658.endSlices);
      if (!local659) continue;
      let local660 = local643.definitions[local658.componentId],
        local661 = local660.bounds || local660.meshData?.bounds,
        local662 = new THREE_4.Quaternion(...local658.quaternion),
        local663 = new THREE_4.Vector3(...local658.position);
      for (let local664 of [0, 1]) {
        let local665 = local659[local664 ? "end" : "start"];
        if (
          !local665 ||
          this.validConnectedEnds?.has(local658.id + ":" + local664)
        )
          continue;
        let local666 = hardwareGeometry_e(
          local661,
          local658.length,
          local664 ? "end" : "start",
          local665,
        );
        if (!local666 || Math.abs(local666.normal.z) < 0.000001) continue;
        let fn177 = (arg321, arg322) =>
            -(
              local666.normal.x * arg321 +
              local666.normal.y * arg322 +
              local666.constant
            ) / local666.normal.z,
          local667 = (local661.min[0] + local661.max[0]) / 2,
          local668 = (local661.min[1] + local661.max[1]) / 2,
          local669 = fn177(local667, local668),
          local670 = new THREE_4.Vector3(local667, local668, local669)
            .applyQuaternion(local662)
            .add(local663);
        if (
          !local647.some((arg323) => {
            if (arg323.id === local658.id) return false;
            let local677 = local643.definitions[arg323.componentId]?.bounds;
            if (!local677) return false;
            let local678 = local670
              .clone()
              .sub(new THREE_4.Vector3(...arg323.position))
              .applyQuaternion(
                new THREE_4.Quaternion(...arg323.quaternion).invert(),
              );
            return (
              local678.x >= local677.min[0] - 3 &&
              local678.x <= local677.max[0] + 3 &&
              local678.y >= local677.min[1] - 3 &&
              local678.y <= local677.max[1] + 3 &&
              local678.z >= -3 &&
              local678.z <= arg323.length + 3
            );
          })
        )
          continue;
        let local671 = 2.4,
          local672 = local664 ? -local671 : local671,
          local673 = [],
          local674 = [
            [local661.min[0], local661.min[1]],
            [local661.max[0], local661.min[1]],
            [local661.max[0], local661.max[1]],
            [local661.min[0], local661.max[1]],
          ];
        for (let local679 = 0; local679 < 4; local679++) {
          let [local680, local681] = local674[local679],
            [local682, local683] = local674[(local679 + 1) % 4],
            local684 =
              Math.max(
                0,
                Math.min(local658.length, fn177(local680, local681)),
              ) / local658.length,
            local685 =
              Math.max(
                0,
                Math.min(local658.length, fn177(local682, local683)),
              ) / local658.length,
            local686 =
              Math.max(
                0,
                Math.min(local658.length, fn177(local680, local681) + local672),
              ) / local658.length,
            local687 =
              Math.max(
                0,
                Math.min(local658.length, fn177(local682, local683) + local672),
              ) / local658.length;
          local673.push(
            local680,
            local681,
            local684,
            local682,
            local683,
            local685,
            local682,
            local683,
            local687,
            local680,
            local681,
            local684,
            local682,
            local683,
            local687,
            local680,
            local681,
            local686,
          );
        }
        let local675 = new THREE_4.BufferGeometry();
        local675.setAttribute(
          "position",
          new THREE_4.Float32BufferAttribute(local673, 3),
        );
        let local676 = new THREE_4.Mesh(
          local675,
          new THREE_4.MeshBasicMaterial({
            color: "#f5c542",
            opacity: 0.84,
            transparent: true,
            side: THREE_4.DoubleSide,
            depthTest: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2,
          }),
        );
        (local676.position.fromArray(local658.position),
          local676.quaternion.fromArray(local658.quaternion),
          local676.scale.set(1, 1, local658.length),
          (local676.renderOrder = 6),
          (local676.userData.contact = {
            state: "touch",
            reason: "斜切端面已贴合型材，可安装角度角码连接件",
            point: local670,
            sourceId: local658.id,
          }),
          this.geometryContactOverlay.add(local676));
      }
    }
    ((this.penetratingProfileIds = local646),
      this.paintSelection?.(),
      this.geometryContactOverlay.updateMatrixWorld(true),
      this.requestRender?.(),
      this.movePreview &&
        this.previewMove([...this.movePreview.ids], this.movePreview.delta));
  }
  ["clearPreviewContacts"]() {
    for (let local688 of [...this.previewContactOverlay.children])
      (this.previewContactOverlay.remove(local688),
        local688.geometry?.dispose(),
        local688.material?.dispose());
  }
  ["queuePreviewContacts"](arg324, arg325) {
    let local689 = arg324.filter(
      (arg326) => arg325.definitions[arg326.componentId]?.kind === "profile",
    );
    if (!local689.length) {
      ((this.previewContactGeneration =
        (this.previewContactGeneration || 0) + 1),
        (this.pendingPreviewContacts = null),
        this.clearPreviewContacts());
      return;
    }
    ((this.pendingPreviewContacts = {
      profiles: local689.map((arg327) => ({
        ...arg327,
        position: [...arg327.position],
        quaternion: [...arg327.quaternion],
      })),
      state: arg325,
      token: (this.previewContactGeneration || 0) + 1,
    }),
      (this.previewContactGeneration = this.pendingPreviewContacts.token),
      this.clearPreviewContacts(),
      !this.previewContactTimer &&
        (this.previewContactTimer = setTimeout(() => {
          ((this.previewContactTimer = null),
            this.computePreviewContacts(this.pendingPreviewContacts));
        }, 80)));
  }
  async ["computePreviewContacts"](arg328) {
    if (!arg328 || !this.app.machining) return;
    let { state: local690, profiles: local691, token: local692 } = arg328,
      local693 = this.app.doc.state,
      local694 = new Set(local691.map((arg329) => arg329.id)),
      local695 = local693.entities.filter(
        (arg330) =>
          !arg330.hidden &&
          !local694.has(arg330.id) &&
          local693.definitions[arg330.componentId]?.kind === "profile",
      ),
      local696 = [];
    for (let local703 of local691) {
      let local704 = local690.definitions[local703.componentId];
      if (!local704) continue;
      let local705 = fn9(local703, local704).expandByScalar(5);
      for (let local706 of local695)
        local705.intersectsBox(
          fn9(local706, local693.definitions[local706.componentId]),
        ) && local696.push([local703, local706]);
    }
    if (!local696.length) {
      local692 === this.previewContactGeneration && this.clearPreviewContacts();
      return;
    }
    let local697 = new Set(local691.map((arg331) => arg331.id)),
      local698 = {
        ...local690,
        entities: [
          ...local690.entities.filter((arg332) => !local697.has(arg332.id)),
          ...local691,
        ],
      },
      local699 = this.app.machining;
    try {
      if (
        (await local699.init(),
        local692 !== this.previewContactGeneration ||
          local693 !== this.app.doc.state)
      )
        return;
      await local699.prepareState(local698, {
        ownerIds: [
          ...new Set(
            local696.flatMap((arg333) => arg333.map((arg334) => arg334.id)),
          ),
        ],
      });
    } catch {
      return;
    }
    if (
      local692 !== this.previewContactGeneration ||
      local693 !== this.app.doc.state
    )
      return;
    let local700 = local699.operations(local698),
      local701 = new WeakMap(),
      fn178 = (arg335) => {
        if (!local700.has(arg335.id)) return null;
        let local707 = local699.definitionFor(arg335, local698);
        if (!local707) throw Error("加工网格尚未准备好");
        return local707;
      },
      local702 = [];
    for (let [local708, local709] of local696)
      try {
        let local710 = fn14(local698, local708, local709, {
          meshFor: fn178,
          meshCache: local701,
          revision: local692,
          overlapVolume: (arg336, arg337) =>
            projectContainer_b(local699.wasm, local698, arg336, arg337, {
              definitionFor: fn178,
            }),
        });
        local710 && local702.push(local710);
      } catch {}
    if (!(
      local692 !== this.previewContactGeneration ||
      local693 !== this.app.doc.state
    )) {
      this.clearPreviewContacts();
      for (let local711 of local702) {
        if (!["touch", "gap", "penetration"].includes(local711.kind)) continue;
        let local712 = local691.find((arg338) =>
          local711.pairIds.includes(arg338.id),
        );
        if (!local712) continue;
        if (local711.kind === "penetration") {
          let local717 = local695.find((arg339) =>
            local711.pairIds.includes(arg339.id),
          );
          if (!local717) continue;
          let local718 = fn9(
            local712,
            local690.definitions[local712.componentId],
          ).intersect(
            fn9(local717, local693.definitions[local717.componentId]),
          );
          if (local718.isEmpty()) continue;
          let local719 = new THREE_4.Box3Helper(local718, 14697540);
          ((local719.material.depthTest = false),
            (local719.renderOrder = 16),
            (local719.userData.contact = {
              state: "penetration",
              reason: local711.reason,
              point: local711.point,
            }),
            this.previewContactOverlay.add(local719));
          continue;
        }
        let local713 =
            local691.find((arg340) => arg340.id === local711.sourceId) ||
            local695.find((arg341) => arg341.id === local711.sourceId),
          local714 = local713 && local690.definitions[local713.componentId];
        if (!local714) continue;
        let local715 = fn6(
          this.geometry.component(local714),
          local711.end,
          local713.length,
          1.5,
        );
        if (!local715.getAttribute("position").count) {
          local715.dispose();
          continue;
        }
        let local716 = new THREE_4.Mesh(
          local715,
          new THREE_4.MeshBasicMaterial({
            color: local711.kind === "touch" ? "#f5c542" : "#e04444",
            transparent: true,
            opacity: 0.85,
            side: THREE_4.DoubleSide,
            depthTest: false,
            depthWrite: false,
          }),
        );
        (local716.position.fromArray(local713.position),
          local716.quaternion.fromArray(local713.quaternion),
          local716.scale.set(1, 1, local713.length),
          (local716.renderOrder = 16),
          (local716.userData.contact = {
            state: local711.kind,
            reason: local711.reason,
            point: local711.point,
          }),
          this.previewContactOverlay.add(local716));
      }
      (this.previewContactOverlay.updateMatrixWorld(true),
        this.pendingPreviewContacts?.token !== local692 &&
          !this.previewContactTimer &&
          (this.previewContactTimer = setTimeout(() => {
            ((this.previewContactTimer = null),
              this.computePreviewContacts(this.pendingPreviewContacts));
          }, 80)));
    }
  }
  ["contactAt"](arg342, arg343) {
    return (
      this.setRay(arg342, arg343),
      this.ray
        .intersectObjects(
          [
            ...this.contactOverlay.children,
            ...this.geometryContactOverlay.children,
            ...this.previewContactOverlay.children,
          ],
          true,
        )
        .filter((arg344) => arg344.object.userData.contact)
        .sort(
          (arg345, arg346) =>
            (({
              penetration: 0,
              gap: 1,
              invalid: 2,
              valid: 3,
              touch: 4,
            })[arg345.object.userData.contact.state] ?? 5) -
              ({
                penetration: 0,
                gap: 1,
                invalid: 2,
                valid: 3,
                touch: 4,
              }[arg346.object.userData.contact.state] ?? 5) ||
            arg345.distance - arg346.distance,
        )[0]?.object.userData.contact || null
    );
  }
  ["previewMove"](arg347, arg348) {
    this.movePreview = {
      ids: new Set(arg347),
      delta: arg348.clone(),
    };
    let local720 = new Set(arg347),
      local721 = new Map(
        (this.app.doc.state.connections || []).map((arg349) => [
          arg349.id,
          arg349,
        ]),
      ),
      local722 = new Set();
    for (let local723 of local721.values()) {
      if (local723.purpose !== "machining-plan") continue;
      let local724 = fn19(local723, this.app.doc.state);
      local724.some((arg350) => local720.has(arg350)) &&
        !local724.every((arg351) => local720.has(arg351)) &&
        local722.add(local723.id);
    }
    for (let local725 of [
      this.contactOverlay,
      this.geometryContactOverlay,
      this.plannedContent,
    ])
      for (let local726 of local725.children) {
        let local727 = local726.userData.contact,
          local728 = local721.get(
            local727?.connectionId || local726.userData.connectionId,
          ),
          local729 =
            local727?.pairIds ||
            (local728
              ? local728.purpose === "machining-plan"
                ? fn19(local728, this.app.doc.state)
                : [local728.srcEntityId, local728.dstEntityId]
              : null),
          local730 = local729
            ? local729.every((arg352) => local720.has(arg352))
            : local720.has(local727?.sourceId),
          local731 = local729
            ? local729.some((arg353) => local720.has(arg353))
            : local730;
        local726.userData.movePreviewOriginal ||
          (local726.userData.movePreviewOriginal = {
            position: local726.position.clone(),
            box: local726.type === "Box3Helper" ? local726.box.clone() : null,
            point: local727?.point?.clone(),
            visible: local726.visible,
          });
        let local732 = local726.userData.movePreviewOriginal;
        ((local726.visible = local732.visible && (!local731 || local730)),
          local732.box
            ? (local726.box.copy(local732.box),
              local730 && local726.box.translate(arg348))
            : (local726.position.copy(local732.position),
              local730 && local726.position.add(arg348)),
          local732.point &&
            (local727.point.copy(local732.point),
            local730 && local727.point.add(arg348)));
      }
    for (let local733 of [
      this.contactOverlay,
      this.geometryContactOverlay,
      this.plannedContent,
    ])
      local733.updateMatrixWorld(true);
    this.queuePreviewPlannedHardware?.(local722, local720, arg348);
    for (let local734 of this.selectionBoxes) local734.update();
    this.profileHandles && (this.profileHandles.root.visible = false);
  }
  ["clearMovePreview"]() {
    ((this.movePreview = null), this.clearPreviewPlannedHardware?.());
    for (let local735 of [
      this.contactOverlay,
      this.geometryContactOverlay,
      this.plannedContent,
    ])
      for (let local736 of local735.children) {
        let local737 = local736.userData.movePreviewOriginal;
        local737 &&
          (local737.box
            ? local736.box.copy(local737.box)
            : local736.position.copy(local737.position),
          (local736.visible = local737.visible),
          local737.point &&
            local736.userData.contact.point.copy(local737.point),
          delete local736.userData.movePreviewOriginal);
      }
    for (let local738 of [
      this.contactOverlay,
      this.geometryContactOverlay,
      this.plannedContent,
    ])
      local738.updateMatrixWorld(true);
    this.profileHandles && (this.profileHandles.root.visible = true);
  }
  ["highlight"]() {
    ((this.silhouetteDirty = true),
      this.requestRender?.(),
      this.clearConnectionInspect(),
      this.paintSelection?.());
    for (let local740 of this.selectionBoxes)
      (this.scene.remove(local740),
        local740.geometry.dispose(),
        local740.material.dispose());
    this.selectionBoxes = [];
    let local739 = [
      ...new Set([
        ...this.app.doc.selection,
        ...(this.drawerPickRailId ? [this.drawerPickRailId] : []),
        ...(this.boardPickRailIds || []),
      ]),
    ];
    if (local739.length > 24) {
      let local741 = new THREE_4.Box3();
      for (let local742 of local739) {
        let local743 = this.objects.get(local742);
        local743?.visible &&
          !local743.userData.auxiliary &&
          local741.expandByObject(local743);
      }
      if (!local741.isEmpty()) {
        let local744 = new THREE_4.Box3Helper(local741, 2457829);
        ((local744.material.depthTest = false),
          (local744.renderOrder = 3),
          this.scene.add(local744),
          this.selectionBoxes.push(local744));
      }
    } else
      for (let local745 of local739) {
        let local746 = this.objects.get(local745);
        if (local746?.visible && !local746.userData.auxiliary) {
          let local747 = new THREE_4.BoxHelper(
            local746,
            this.boardPickRailIds?.has(local745)
              ? 1478601
              : local745 === this.drawerPickRailId
                ? 15902250
                : this.profileIds.has(local745)
                  ? value8
                  : 2457829,
          );
          ((local747.material.depthTest = false),
            (local747.renderOrder = 3),
            this.scene.add(local747),
            this.selectionBoxes.push(local747));
        }
      }
    (this.profileHandles?.rebuild(),
      this.moveGizmo?.rebuild(),
      this.applyConnectionInspect());
  }
  ["boardEditBoundary"]() {
    for (let local755 of [...this.boardEditOverlay.children])
      (this.boardEditOverlay.remove(local755),
        local755.geometry.dispose(),
        local755.material.dispose());
    let local748 = this.app.editingBoardId,
      local749 = this.app.doc.state.entities.find(
        (arg354) => arg354.id === local748,
      );
    if (!local749 || !["face", "panel"].includes(local749.type)) return;
    let local750 =
        local749.type === "panel"
          ? {
              polygon: [
                [0, 0],
                [local749.size[0], 0],
                [local749.size[0], local749.size[1]],
                [0, local749.size[1]],
              ],
              depth: local749.size[2],
            }
          : local749,
      local751 = modelTransforms_buildEntityTransformMatrix(
        local749,
        this.app.doc.state,
      ),
      local752 = [];
    for (let local756 of polygonExtrusion_buildExtrusionSegments(local750))
      local752.push(
        new THREE_4.Vector3(...local756.a).applyMatrix4(local751),
        new THREE_4.Vector3(...local756.b).applyMatrix4(local751),
      );
    let local753 = new THREE_4.LineSegments(
      new THREE_4.BufferGeometry().setFromPoints(local752),
      new THREE_4.LineDashedMaterial({
        color: "#2766de",
        dashSize: 10,
        gapSize: 6,
        depthTest: false,
        depthWrite: false,
      }),
    );
    (local753.computeLineDistances(),
      (local753.renderOrder = 15),
      this.boardEditOverlay.add(local753));
    let local754 = this.app.boardEditContour;
    if (local754?.boardId === local748) {
      let local757 = local754.end ? local750.depth : 0,
        local758 = local754.ring.flatMap((arg355, arg356) => [
          new THREE_4.Vector3(...arg355, local757).applyMatrix4(local751),
          new THREE_4.Vector3(
            ...local754.ring[(arg356 + 1) % local754.ring.length],
            local757,
          ).applyMatrix4(local751),
        ]),
        local759 = new THREE_4.LineSegments(
          new THREE_4.BufferGeometry().setFromPoints(local758),
          new THREE_4.LineBasicMaterial({
            color: "#ec9a20",
            depthTest: false,
            depthWrite: false,
          }),
        );
      if (
        ((local759.renderOrder = 16),
        this.boardEditOverlay.add(local759),
        local754.contained)
      ) {
        let local760 = new THREE_4.ShapeGeometry(
          new THREE_4.Shape(
            local754.ring.map(
              ([arg357, arg358]) => new THREE_4.Vector2(arg357, arg358),
            ),
          ),
        );
        local760.translate(0, 0, local757 + (local754.end ? 0.02 : -0.02));
        let local761 = new THREE_4.Mesh(
          local760,
          new THREE_4.MeshBasicMaterial({
            color: "#ec9a20",
            transparent: true,
            opacity: 0.24,
            depthTest: false,
            depthWrite: false,
            side: THREE_4.DoubleSide,
          }),
        );
        (local761.applyMatrix4(local751),
          (local761.raycast = () => {}),
          (local761.renderOrder = 15),
          this.boardEditOverlay.add(local761));
      }
    }
  }
  ["setBoardEdit"](arg359 = null) {
    ((this.app.editingBoardId = arg359),
      this.boardEditBoundary(),
      this.highlight());
  }
  ["setConnectionInspect"](arg360) {
    return (
      (this.inspectConnections = !!arg360),
      (this.clipBounds = null),
      (this.silhouetteDirty = true),
      this.clearConnectionInspect(),
      this.applyConnectionInspect(),
      this.inspectConnections
    );
  }
  ["clearConnectionInspect"]() {
    for (let local762 of this.objects.values())
      (local762.userData.inspectOriginalVisible !== void 0 &&
        ((local762.visible = local762.userData.inspectOriginalVisible),
        delete local762.userData.inspectOriginalVisible,
        (this.clipBounds = null)),
        local762.traverse((arg361) => {
          arg361.userData.inspectOriginalMaterial &&
            (arg361.material.dispose(),
            (arg361.material = arg361.userData.inspectOriginalMaterial),
            delete arg361.userData.inspectOriginalMaterial);
        }));
  }
  ["applyConnectionInspect"]() {
    if (!this.inspectConnections) return;
    let local763 = new Set(),
      local764 = new Set();
    for (let local765 of this.app.doc.state.connections || []) {
      (local763.add(local765.srcEntityId),
        local763.add(local765.dstEntityId),
        local765.hostEntityId && local763.add(local765.hostEntityId));
      for (let local766 of local765.connectorEntityIds) local764.add(local766);
    }
    for (let [local767, local768] of this.objects)
      (!local763.has(local767) && !local764.has(local767)) ||
        (local764.has(local767) &&
          ((local768.userData.inspectOriginalVisible = local768.visible),
          (local768.visible = true),
          (this.clipBounds = null)),
        local768.traverse((arg362) => {
          if (!arg362.material || arg362.userData.inspectOriginalMaterial)
            return;
          ((arg362.userData.inspectOriginalMaterial = arg362.material),
            (arg362.material = arg362.material.clone()));
          let local769 = arg362.material;
          (local763.has(local767)
            ? ((local769.transparent = true),
              (local769.opacity =
                arg362.isMesh && !arg362.isLineSegments2 ? 0.22 : 0.12),
              (local769.depthWrite = false))
            : arg362.isMesh && !arg362.isLineSegments2
              ? (local769.color?.set("#2fe078"),
                local769.emissive?.set("#0b582c"),
                (local769.emissiveIntensity = 0.4),
                (local769.transparent = false),
                (local769.opacity = 1),
                (local769.depthWrite = true))
              : local769.color?.set("#145d35"),
            (local769.needsUpdate = true));
        }));
  }
  ["paintSelection"]() {
    this.overviewDirty = true;
    let local770 = this.style?.settings.edges !== false;
    for (let [local771, local772] of this.objects) {
      let local773 =
          local771 === this.drawerPickRailId ||
          this.boardPickRailIds?.has(local771),
        local774 = this.app.doc.selection.has(local771) || local773,
        local775 = this.profileIds.has(local771),
        local776 = local775 && this.penetratingProfileIds?.has(local771);
      (local772.traverse((arg363) => {
        if (arg363.isMesh && !arg363.isLineSegments2 && arg363.material.color) {
          if (local775) {
            local776 || local774
              ? (arg363.userData.profileSelectionOriginalMaterial ||
                  ((arg363.userData.sourceColor ??=
                    arg363.material.color.clone()),
                  (arg363.userData.profileSelectionOriginalMaterial =
                    arg363.material),
                  (arg363.material = arg363.material.clone()),
                  (arg363.material.map = null),
                  (arg363.material.metalness = 0),
                  (arg363.material.roughness = 0.8),
                  (arg363.material.opacity = 1),
                  (arg363.material.transparent = false),
                  (arg363.material.needsUpdate = true)),
                local776
                  ? arg363.material.color.set("#ef4444")
                  : arg363.material.color.copy(
                      local773 ? new THREE_4.Color("#f2a62a") : value7,
                    ),
                arg363.material.emissive &&
                  (arg363.material.emissive.set(
                    local776 ? "#b91c1c" : local773 ? "#8f4d00" : "#087b85",
                  ),
                  (arg363.material.emissiveIntensity = local776 ? 0.28 : 0.2)))
              : fn26(arg363);
            return;
          }
          ((arg363.userData.sourceColor ??= arg363.material.color.clone()),
            arg363.material.color.copy(arg363.userData.sourceColor),
            local774 &&
              arg363.material.color.lerp(new THREE_4.Color("#1676ef"), 0.24),
            local774 &&
              this.app.drawerPartSelection?.entityId === local771 &&
              arg363.userData.partIndex ===
                this.app.drawerPartSelection.partIndex &&
              arg363.material.color.set("#f2a62a"),
            arg363.material.emissive &&
              (arg363.material.emissive.set(local774 ? "#083777" : "#000000"),
              (arg363.material.emissiveIntensity = local774 ? 0.1 : 0)));
        } else
          arg363.userData.displayEdge &&
            arg363.material.color &&
            (arg363.material.color.set(
              local776
                ? "#991b1b"
                : local774
                  ? local773
                    ? "#f2a62a"
                    : local775
                      ? value8
                      : "#5989e8"
                  : this.style?.settings.edgeColor || "#202020",
            ),
            (arg363.material.linewidth =
              (arg363.userData.edgeWidth || 1.05) *
              (local776 || local774 ? 1.35 : 1)),
            arg363.userData.silhouette
              ? local774 && local775
                ? (arg363.last = [])
                : local770 || (arg363.visible = false)
              : (arg363.visible = local770 || (local774 && local775)));
      }),
        local772.traverse((arg364) => {
          if (!arg364.material || Array.isArray(arg364.material)) return;
          let local777 = arg364.material,
            local778 = (arg364.userData.boardBaseVisual ??= {
              opacity: local777.opacity,
              transparent: local777.transparent,
              depthWrite: local777.depthWrite,
            });
          ((local777.opacity = local778.opacity),
            (local777.transparent = local778.transparent),
            (local777.depthWrite = local778.depthWrite),
            this.app.editingBoardId &&
              local771 !== this.app.editingBoardId &&
              ((local777.opacity = Math.min(
                local777.opacity,
                arg364.isMesh && !arg364.isLineSegments2 ? 0.18 : 0.12,
              )),
              (local777.transparent = true),
              (local777.depthWrite = false)),
            (local777.needsUpdate = true));
        }));
    }
  }
  ["setProfileHandles"](arg365) {
    ((this.profileHandles.id = arg365), this.profileHandles.rebuild());
  }
  ["handleAt"](arg366, arg367) {
    return this.profileHandles.hit(arg366, arg367);
  }
  ["moveGizmoAt"](arg368, arg369) {
    return this.moveGizmo?.hit(arg368, arg369) || null;
  }
  ["setMoveGizmoHover"](arg370) {
    this.moveGizmo?.setHover(arg370);
  }
  ["setSnapHover"](arg371) {
    this.profileHandles.hoverId !== arg371 &&
      ((this.profileHandles.hoverId = arg371), this.profileHandles.rebuild());
  }
  ["clearProfileSnapFeedback"]() {
    (this.dimensions?.setSnapFeedback(null), (this.snapFeedbackKey = null));
    for (let local779 of [...this.snapFeedbackOverlay.children])
      (this.snapFeedbackOverlay.remove(local779),
        this.geometry.disposeObject(local779));
  }
  ["showProfileSnapFeedback"](arg372) {
    if (
      (this.dimensions.setSnapFeedback(arg372 || null),
      arg372?.kind === "end-side-start")
    ) {
      let local792 =
        "end-side:" +
        arg372.id +
        ":" +
        arg372.targetEnd +
        ":" +
        arg372.anchor
          .toArray()
          .map((arg373) => arg373.toFixed(2))
          .join(":");
      if (local792 === this.snapFeedbackKey) return;
      for (let local795 of [...this.snapFeedbackOverlay.children])
        (this.snapFeedbackOverlay.remove(local795),
          this.geometry.disposeObject(local795));
      this.snapFeedbackKey = local792;
      let local793 = new THREE_4.Points(
        new THREE_4.BufferGeometry().setFromPoints([
          arg372.anchor,
          arg372.point,
        ]),
        new THREE_4.PointsMaterial({
          color: "#16a45b",
          size: 8,
          sizeAttenuation: false,
          depthTest: false,
          depthWrite: false,
        }),
      );
      ((local793.userData.ownedGeometry = true),
        (local793.userData.snapFeedback = {
          state: "end-side-start",
          targetId: arg372.id,
        }),
        (local793.renderOrder = 20),
        this.snapFeedbackOverlay.add(local793));
      let local794 = new THREE_4.Line(
        new THREE_4.BufferGeometry().setFromPoints([
          arg372.anchor,
          arg372.point,
        ]),
        new THREE_4.LineDashedMaterial({
          color: "#16894b",
          dashSize: 3,
          gapSize: 2,
          depthTest: false,
          depthWrite: false,
        }),
      );
      (local794.computeLineDistances(),
        (local794.userData.ownedGeometry = true),
        (local794.renderOrder = 19),
        this.snapFeedbackOverlay.add(local794));
      return;
    }
    if (arg372?.kind === "coplanar") {
      let local796 =
        "coplanar:" +
        arg372.targetId +
        ":" +
        arg372.sourceEnd +
        ":" +
        arg372.activePoint
          .toArray()
          .map((arg374) => arg374.toFixed(2))
          .join(":");
      if (local796 === this.snapFeedbackKey) return;
      for (let local801 of [...this.snapFeedbackOverlay.children])
        (this.snapFeedbackOverlay.remove(local801),
          this.geometry.disposeObject(local801));
      this.snapFeedbackKey = local796;
      let local797 = [];
      for (let local802 of [arg372.referenceCorners, arg372.activeCorners])
        for (let [local803, local804] of [
          [0, 1],
          [1, 3],
          [3, 2],
          [2, 0],
        ])
          local797.push(local802[local803], local802[local804]);
      let local798 = new THREE_4.LineSegments(
        new THREE_4.BufferGeometry().setFromPoints(local797),
        new THREE_4.LineBasicMaterial({
          color: "#16894b",
          transparent: true,
          opacity: 0.9,
          depthTest: false,
          depthWrite: false,
        }),
      );
      ((local798.userData.ownedGeometry = true),
        (local798.userData.snapFeedback = {
          state: "coplanar",
          targetId: arg372.targetId,
        }),
        (local798.renderOrder = 19),
        this.snapFeedbackOverlay.add(local798));
      let local799 = new THREE_4.Line(
        new THREE_4.BufferGeometry().setFromPoints([
          arg372.activePoint,
          arg372.planePoint,
        ]),
        new THREE_4.LineDashedMaterial({
          color: "#16894b",
          dashSize: 8,
          gapSize: 5,
          transparent: true,
          opacity: 0.75,
          depthTest: false,
          depthWrite: false,
        }),
      );
      (local799.computeLineDistances(),
        (local799.userData.ownedGeometry = true),
        (local799.renderOrder = 18),
        this.snapFeedbackOverlay.add(local799));
      let local800 = new THREE_4.Points(
        new THREE_4.BufferGeometry().setFromPoints([
          arg372.activePoint,
          arg372.planePoint,
        ]),
        new THREE_4.PointsMaterial({
          color: "#16a45b",
          size: 8,
          sizeAttenuation: false,
          depthTest: false,
          depthWrite: false,
        }),
      );
      ((local800.userData.ownedGeometry = true),
        (local800.renderOrder = 20),
        this.snapFeedbackOverlay.add(local800));
      return;
    }
    let local780 = arg372?.neighborId,
      local781 = this.app.doc.state.entities.find(
        (arg375) => arg375.id === local780,
      ),
      local782 =
        local781 && this.app.doc.state.definitions[local781.componentId],
      local783 =
        local781 && local782?.kind === "profile"
          ? local781.id +
            ":" +
            (arg372.neighborEnd ??
              arg372.neighborStation?.toFixed(2) ??
              "near") +
            ":" +
            arg372.alignmentKind
          : null;
    if (local783 === this.snapFeedbackKey) return;
    for (let local805 of [...this.snapFeedbackOverlay.children])
      (this.snapFeedbackOverlay.remove(local805),
        this.geometry.disposeObject(local805));
    if (((this.snapFeedbackKey = local783), !local783)) return;
    let local784 = local782.bounds || local782.meshData.bounds,
      local785 = Math.max(
        local784.max[0] - local784.min[0],
        local784.max[1] - local784.min[1],
      ),
      local786 = Math.min(local781.length, Math.max(10, local785 * 1.25)),
      local787 = arg372.neighborEnd,
      local788 =
        local787 == null
          ? THREE_4.MathUtils.clamp(
              (arg372.neighborStation ?? 0) - local786 / 2,
              0,
              local781.length - local786,
            )
          : local787
            ? local781.length - local786
            : 0,
      local789 = new THREE_4.Vector3(...local781.position).add(
        new THREE_4.Vector3(0, 0, local788).applyQuaternion(
          new THREE_4.Quaternion(...local781.quaternion),
        ),
      ),
      local790 = {
        ...local781,
        id: "snap-feedback-neighbor",
        position: local789.toArray(),
        length: local786,
      },
      local791 = this.geometry.create(local790, this.app.doc.state, {
        applyMachining: false,
      });
    ((local791.userData.snapFeedback = {
      state: arg372.alignmentKind,
      neighborId: local780,
    }),
      local791.traverse((arg376) => {
        arg376.isMesh
          ? (arg376.material?.dispose?.(),
            (arg376.material = new THREE_4.MeshBasicMaterial({
              color: "#ff8b18",
              transparent: true,
              opacity: 0.38,
              side: THREE_4.DoubleSide,
              depthTest: false,
              depthWrite: false,
            })),
            (arg376.renderOrder = 19))
          : arg376.isLineSegments2 &&
            ((arg376.material = arg376.material.clone()),
            arg376.material.color.set("#e66400"),
            (arg376.material.transparent = true),
            (arg376.material.opacity = 0.96),
            (arg376.material.depthTest = false),
            (arg376.renderOrder = 20));
      }),
      this.snapFeedbackOverlay.add(local791));
  }
  ["toggleDoor"](arg377) {
    let local806 = this.app.doc.state,
      local807 = local806.entities.find((arg378) => arg378.id === arg377);
    if (
      !local806.definitions[local807?.componentId]?.doorSpec ||
      !this.objects.has(arg377)
    )
      return false;
    let local808 = performance.now();
    this.updateDoorMotion(local808);
    let local809 = this.doorMotion.get(arg377),
      local810 = local809?.value || 0;
    this.doorMotion.set(arg377, {
      from: local810,
      value: local810,
      target: local810,
      requested: !local809?.requested,
      started: local808,
    });
    let local811 = local806.entities.filter(
        (arg379) =>
          this.objects.has(arg379.id) &&
          local806.definitions[arg379.componentId]?.doorSpec,
      ),
      local812 = new Map(
        [...this.doorMotion].map(([arg380, arg381]) => [arg380, arg381.value]),
      ),
      local813 = local811.filter(
        (arg382) => this.doorMotion.get(arg382.id)?.requested,
      ),
      fn179 = (arg383) => {
        let local816 = new Map(local812);
        for (let local817 of local813) local816.set(local817.id, arg383);
        return local813.some((arg384) => {
          let local818 = local806.definitions[arg384.componentId];
          return fn23(
            local806,
            arg384,
            local818.bounds,
            local818.doorSpec,
            arg383,
            local816,
          );
        });
      },
      local814 = 0,
      local815 = 1;
    for (let local819 = 1; local819 <= 99; local819++)
      if (fn179(local819 / 99)) {
        local815 = local819 / 99;
        break;
      } else local814 = local819 / 99;
    if (local814 < 1)
      for (let local820 = 0; local820 < 10; local820++) {
        let local821 = (local814 + local815) / 2;
        fn179(local821) ? (local815 = local821) : (local814 = local821);
      }
    for (let local822 of local811) {
      let local823 = this.doorMotion.get(local822.id);
      local823 &&
        ((local823.from = local823.value),
        (local823.target = local823.requested ? local814 : 0),
        (local823.started = local808),
        Math.abs(local823.target - local823.value) > 0.0001 &&
          this.doorMoving.add(local822.id));
    }
    return true;
  }
  ["updateDoorMotion"](arg385 = performance.now(), arg386 = false) {
    if (!this.doorMoving.size && !arg386) return;
    let local824 = false;
    for (let local825 of arg386 ? this.doorMotion.keys() : this.doorMoving) {
      let local826 = this.doorMotion.get(local825),
        local827 = this.objects.get(local825),
        local828 = this.app.doc.state.entities.find(
          (arg387) => arg387.id === local825,
        ),
        local829 =
          this.app.doc.state.definitions[local828?.componentId]?.doorSpec;
      if (!local827 || !local829) {
        (this.doorMotion.delete(local825), this.doorMoving.delete(local825));
        continue;
      }
      let local830 = Math.min(1, (arg385 - local826.started) / 450),
        local831 = local830 * local830 * (3 - 2 * local830),
        local832 = local826.from + (local826.target - local826.from) * local831,
        local833 = this.app.doc.state.definitions[local828.componentId].bounds,
        local834 = this.app.doc.state,
        local835 = local832;
      if (!arg386 && Math.abs(local835 - local826.value) > 0.00001) {
        let local839 = new Map(
            [...this.doorMotion].map(([arg388, arg389]) => [
              arg388,
              arg389.value,
            ]),
          ),
          local840 = Math.ceil(
            (Math.abs(local835 - local826.value) * value9) / (Math.PI / 180),
          );
        for (let local841 = 1; local841 <= local840; local841++) {
          let local842 =
            local826.value +
            ((local832 - local826.value) * local841) / local840;
          if (!fn23(local834, local828, local833, local829, local842, local839))
            continue;
          let local843 =
              local826.value +
              ((local832 - local826.value) * (local841 - 1)) / local840,
            local844 = local842;
          for (let local845 = 0; local845 < 10; local845++) {
            let local846 = (local843 + local844) / 2;
            fn23(local834, local828, local833, local829, local846, local839)
              ? (local844 = local846)
              : (local843 = local846);
          }
          local835 = local843;
          break;
        }
      }
      if (
        (local830 === 1 &&
          Math.abs(local835 - local826.target) < 0.0001 &&
          this.doorMoving.delete(local825),
        !arg386 &&
          Math.abs(local835 - local826.value) < 0.000001 &&
          local827.userData.doorMotionApplied === local835)
      )
        continue;
      local826.value = local835;
      let local836 = fn20(local828, local833, local829, local835);
      (local827.quaternion.copy(local836.quaternion),
        local827.position.copy(local836.position),
        local827.updateMatrixWorld(true),
        (local827.userData.doorMotionApplied = local835),
        (local824 = true));
      let local837 = new THREE_4.Matrix4().compose(
          new THREE_4.Vector3(...local828.position),
          new THREE_4.Quaternion(...local828.quaternion),
          new THREE_4.Vector3(1, 1, 1),
        ),
        local838 = new THREE_4.Matrix4()
          .compose(
            local836.position,
            local836.quaternion,
            new THREE_4.Vector3(1, 1, 1),
          )
          .multiply(local837.invert());
      for (let local847 of local834.entities)
        if (local847.doorHandleMount?.doorId === local825) {
          let local848 = this.objects.get(local847.id);
          if (!local848) continue;
          let local849 = new THREE_4.Matrix4().compose(
            new THREE_4.Vector3(...local847.position),
            new THREE_4.Quaternion(...local847.quaternion),
            new THREE_4.Vector3(1, 1, 1),
          );
          (new THREE_4.Matrix4()
            .multiplyMatrices(local838, local849)
            .decompose(local848.position, local848.quaternion, local848.scale),
            local848.updateMatrixWorld(true));
        } else {
          if (local847.doorLatchMount?.doorId === local825) {
            let local850 = this.objects.get(local847.id);
            if (!local850) continue;
            let local851 = new THREE_4.Matrix4().compose(
                new THREE_4.Vector3(...local847.position),
                new THREE_4.Quaternion(...local847.quaternion),
                new THREE_4.Vector3(1, 1, 1),
              ),
              local852 = local851
                .clone()
                .invert()
                .multiply(local838)
                .multiply(local851);
            for (let local853 of local850.children)
              (local853.userData.partRole === "latch-body" ||
                local853.userData.partRole === "latch-body-fasteners") &&
                local852.decompose(
                  local853.position,
                  local853.quaternion,
                  local853.scale,
                );
            local850.updateMatrixWorld(true);
          } else {
            if (local847.doorHingeMount?.doorId === local825) {
              let local854 = this.objects.get(local847.id);
              if (!local854) continue;
              let local855 =
                  local834.definitions[local847.componentId]?.aluminumHingeSpec,
                local856 = local855
                  ? -Math.max(
                      local855.thicknessMm * 0.75,
                      local855.barrelDia / 2 + 0.25,
                    )
                  : -4,
                local857 =
                  local829.hingeSide === "top" ||
                  local829.hingeSide === "bottom",
                local858 =
                  local829.hingeSide === "right" ||
                  local829.hingeSide === "bottom"
                    ? "neg"
                    : "pos",
                local859 = (local857 ? value10 : value9) * local835,
                local860 = (local858 === "pos" ? -1 : 1) * local859,
                local861 = new THREE_4.Matrix4()
                  .makeTranslation(0, local856, 0)
                  .multiply(new THREE_4.Matrix4().makeRotationZ(local860))
                  .multiply(
                    new THREE_4.Matrix4().makeTranslation(0, -local856, 0),
                  );
              for (let local862 of local854.children)
                (local862.userData.partRole === "hinge-leaf-" + local858 ||
                  local862.userData.partRole ===
                    "hinge-fasteners-" + local858) &&
                  local861.decompose(
                    local862.position,
                    local862.quaternion,
                    local862.scale,
                  );
              local854.updateMatrixWorld(true);
            } else {
              if (local847.woodHingeMount?.doorId === local825) {
                let local863 = this.objects.get(local847.id);
                if (!local863) continue;
                let local864 = new THREE_4.Matrix4().compose(
                    new THREE_4.Vector3(...local847.position),
                    new THREE_4.Quaternion(...local847.quaternion),
                    new THREE_4.Vector3(1, 1, 1),
                  ),
                  local865 = local864
                    .clone()
                    .invert()
                    .multiply(local838)
                    .multiply(local864),
                  local866 =
                    local834.definitions[local847.componentId]
                      ?.woodCupHingeSpec;
                for (let local867 of local863.children)
                  if (
                    local867.userData.partRole === "wood-hinge-cup" ||
                    local867.userData.partRole === "wood-hinge-cup-screws"
                  )
                    local865.decompose(
                      local867.position,
                      local867.quaternion,
                      local867.scale,
                    );
                  else {
                    if (
                      local867.userData.partRole === "wood-hinge-link" &&
                      local866?.pivotBase &&
                      local866?.pivotCup
                    ) {
                      let [local868, local869] = local866.pivotBase,
                        [local870, local871] = local866.pivotCup,
                        local872 = new THREE_4.Vector3(
                          local870,
                          local871,
                          0,
                        ).applyMatrix4(local865),
                        local873 = local872.x - local868,
                        local874 = local872.y - local869,
                        local875 = Math.max(1, Math.hypot(local873, local874));
                      (local867.position.set(local868, local869, 0),
                        local867.quaternion.setFromAxisAngle(
                          new THREE_4.Vector3(0, 0, 1),
                          Math.atan2(local874, local873),
                        ),
                        local867.scale.set(local875, 1, 1));
                    }
                  }
                local863.updateMatrixWorld(true);
              }
            }
          }
        }
    }
    if (local824) {
      ((this.silhouetteDirty = true), this.updateClipping(true));
      for (let local876 of this.selectionBoxes) local876.update?.();
    }
  }
  ["toggleDrawer"](arg390) {
    let local877 = this.app.doc.state,
      local878 = local877.entities.find((arg391) => arg391.id === arg390),
      local879 = local878?.railMount
        ? local878
        : local877.entities.find(
            (arg392) =>
              arg392.railMount?.movingGroupMembers?.includes(arg390) &&
              geometryCore_U(local877, arg392).installed,
          );
    if (local879) {
      let local887 = geometryCore_U(local877, local879);
      if (!local887.installed) return false;
      let local888 = new Set(
          local887.mount.movingGroupMembers || [local887.mount.movingHostId],
        ),
        local889 = local877.entities.filter(
          (arg393) =>
            arg393.railMount?.movingGroupMembers?.some((arg394) =>
              local888.has(arg394),
            ) && geometryCore_U(local877, arg393).installed,
        ),
        local890 = performance.now();
      this.updateDrawerMotion(local890);
      let local891 = this.drawerMotion.get(local879.id),
        local892 = local891?.value || 0,
        local893 = local891?.target === 1 ? 0 : 1;
      for (let local894 of local889) {
        let local895 = this.drawerMotion.get(local894.id);
        (this.drawerMotion.set(local894.id, {
          from: local895?.value ?? local892,
          value: local895?.value ?? local892,
          target: local893,
          started: local890,
        }),
          this.drawerMoving.add(local894.id));
      }
      return true;
    }
    let local880 = this.objects.get(arg390)?.userData.drawerTravel;
    if (!Number.isFinite(local880) || local880 <= 0) return false;
    let local881 = local878,
      local882 = local877.definitions[local881?.componentId]?.drawerSpec;
    if (
      local882?.kind === "aluminum-acrylic" &&
      local882.version >= 4 &&
      !geometryCore_Qb(local877, local881).installed
    )
      return false;
    let local883 = performance.now();
    this.updateDrawerMotion(local883);
    let local884 = this.drawerMotion.get(arg390),
      local885 = local884?.value || 0,
      local886 = local884?.target === 1 ? 0 : 1;
    return (
      this.drawerMotion.set(arg390, {
        from: local885,
        value: local885,
        target: local886,
        started: local883,
      }),
      this.drawerMoving.add(arg390),
      true
    );
  }
  ["updateDrawerMotion"](arg395 = performance.now(), arg396 = false) {
    if (!this.drawerMoving.size && !arg396) return;
    let local896 = false,
      local897 = new Map();
    for (let local898 of arg396
      ? this.drawerMotion.keys()
      : this.drawerMoving) {
      let local899 = this.drawerMotion.get(local898),
        local900 = this.objects.get(local898),
        local901 = local900?.userData.drawerTravel,
        local902 = this.app.doc.state,
        local903 = local902.entities.find((arg397) => arg397.id === local898),
        local904 = local902.definitions[local903?.componentId]?.drawerSpec,
        local905 = !!local903?.railMount;
      if (
        !local900 ||
        !Number.isFinite(local901) ||
        (local905 && !geometryCore_U(local902, local903).installed) ||
        (local904?.kind === "aluminum-acrylic" &&
          local904.version >= 4 &&
          !geometryCore_Qb(local902, local903).installed)
      ) {
        if (
          (this.drawerMotion.delete(local898),
          this.drawerMoving.delete(local898),
          local900)
        ) {
          for (let local910 of local900.children) local910.position.y = 0;
        }
        continue;
      }
      let local906 = Math.min(1, (arg395 - local899.started) / 450),
        local907 = local906 * local906 * (3 - 2 * local906),
        local908 = local899.from + (local899.target - local899.from) * local907;
      if (
        (local906 === 1 && this.drawerMoving.delete(local898),
        !arg396 &&
          local908 === local899.value &&
          local900.userData.drawerMotionApplied === local908)
      )
        continue;
      local899.value = local908;
      for (let local911 of local900.children) {
        let local912 = local911.userData.drawerStage;
        local911.position.y =
          local908 === 0
            ? 0
            : local912 === "intermediate"
              ? -local901 * local908 * 0.5
              : local912 === "drawer"
                ? -local901 * local908
                : 0;
      }
      let local909 = this.objects.get(local898);
      if (!local905) {
        let local913 = new THREE_4.Vector3(
          0,
          -local901 * local908,
          0,
        ).applyQuaternion(new THREE_4.Quaternion(...local903.quaternion));
        for (let local914 of local902.entities)
          if (
            local914.drawerHandleMount?.drawerId === local898 &&
            !local914.hidden
          ) {
            let local915 = this.objects.get(local914.id);
            local915 &&
              (local915.position.fromArray(local914.position).add(local913),
              local915.updateMatrixWorld(true));
          }
      }
      if (local905) {
        let local916 = new THREE_4.Vector3(
          0,
          -local901 * local908,
          0,
        ).applyQuaternion(new THREE_4.Quaternion(...local903.quaternion));
        for (let local917 of local903.railMount.movingGroupMembers || [
          local903.railMount.movingHostId,
        ])
          local897.set(local917, local916);
      }
      (local900.updateMatrixWorld(true),
        (local900.userData.drawerMotionApplied = local908),
        (local896 = true));
    }
    if (local897.size)
      for (let local918 of this.app.doc.state.entities) {
        let local919 = local897.get(local918.id);
        if (!local919 || local918.railMount || local918.hidden) continue;
        let local920 = this.objects.get(local918.id);
        local920 &&
          (local920.position.fromArray(local918.position).add(local919),
          local920.updateMatrixWorld(true));
      }
    if (local896) {
      ((this.silhouetteDirty = true), this.updateClipping(true));
      for (let local921 of this.selectionBoxes) local921.update?.();
      this.profileHandles?.updatePositions();
    }
  }
  ["updateOverview"]() {
    let local922 =
      (this.renderPartCount ?? this.objects.size) >= 260 &&
      !this.drawerMoving.size &&
      !this.doorMoving.size &&
      !this.app.editingBoardId &&
      !this.style?.settings.shadows;
    return (
      local922
        ? ((!this.overview || this.overviewDirty) &&
            (this.overview && fn3(this.overview),
            (this.content.visible = true),
            (this.overview = fn1(this.content)),
            this.scene.add(this.overview),
            (this.overviewDirty = false),
            (this.overviewSilhouetteKey = null)),
          (this.overview.visible = true),
          (this.content.visible = false),
          (this.contactOverlay.visible =
            this.geometryContactOverlay.visible =
            this.plannedContent.visible =
              true))
        : (this.overview?.visible || (this.overview && this.overviewDirty)) &&
          (this.overviewDirty
            ? (fn3(this.overview), (this.overview = null))
            : (this.overview.visible = false),
          (this.content.visible = true),
          (this.contactOverlay.visible =
            this.geometryContactOverlay.visible =
            this.plannedContent.visible =
              true),
          (this.silhouetteDirty = true)),
      local922
    );
  }
  ["updateSilhouettes"]() {
    let local923 = this.style?.settings.edges !== false,
      local924 = [
        ...this.camera.position.toArray(),
        ...this.camera.quaternion.toArray(),
        this.camera.isOrthographicCamera,
        this.camera.zoom,
        local923,
        [...this.app.doc.selection].join("|"),
      ].join(",");
    if (!this.silhouetteDirty && this.silhouetteKey === local924) return;
    ((this.silhouetteKey = local924), (this.silhouetteDirty = false));
    let local925 = this.silhouetteEntries;
    if (!local925?.length) return;
    let local926 = new THREE_4.Frustum().setFromProjectionMatrix(
      new THREE_4.Matrix4().multiplyMatrices(
        this.camera.projectionMatrix,
        this.camera.matrixWorldInverse,
      ),
    );
    for (let local927 = 0; local927 < local925.length; local927++) {
      let [local928, local929, local930] = local925[local927];
      if (!local929.visible) {
        local930.visible = false;
        continue;
      }
      (local923 ||
        (this.profileIds.has(local928) &&
          this.app.doc.selection.has(local928))) &&
      local926.intersectsObject(local930)
        ? local930.updateFor(this.camera, local930.parent)
        : (local930.visible = false);
    }
  }
  ["updateClipping"](arg398 = false) {
    let local931 = [
        ...this.camera.position.toArray(),
        ...this.camera.quaternion.toArray(),
        this.objects.size,
      ],
      local932 = this.clipState;
    if (
      !arg398 &&
      this.clipBounds &&
      local931.every(
        (arg399, arg400) =>
          Math.abs(arg399 - (local932?.[arg400] ?? 1 / 0)) < 1e-8,
      )
    )
      return;
    this.clipState = local931;
    let local933 = this.clipBounds;
    if (
      arg398 ||
      !local933 ||
      this.dynamicGuides ||
      local932?.[7] !== local931[7]
    ) {
      local933 = new THREE_4.Box3();
      for (let local941 of this.objects.values())
        local941.visible &&
          !local941.userData.auxiliary &&
          local933.expandByObject(local941);
      this.clipBounds = local933;
    }
    if (local933.isEmpty()) {
      ((this.camera.near = 1),
        (this.camera.far = 1000000),
        this.camera.updateProjectionMatrix());
      return;
    }
    let local934 = this.camera.getWorldDirection(new THREE_4.Vector3()),
      local935 = [];
    for (let local942 of [local933.min.x, local933.max.x])
      for (let local943 of [local933.min.y, local933.max.y])
        for (let local944 of [local933.min.z, local933.max.z])
          local935.push(
            new THREE_4.Vector3(local942, local943, local944)
              .sub(this.camera.position)
              .dot(local934),
          );
    let local936 = this.camera.position.distanceTo(this.controls.target),
      local937 = local935.filter((arg401) => arg401 > 0),
      local938 = Math.max(
        1000,
        local936 * 2,
        ...local937.map((arg402) => arg402 * 2),
      ),
      local939 =
        local936 > 150
          ? Math.max(2, Math.min(local936 * 0.03, local938 / 2500))
          : Math.max(0.5, local936 * 0.02),
      local940 =
        local937.length === local935.length
          ? Math.max(local939, Math.min(...local937, local936) * 0.2)
          : local939;
    (Math.abs(this.camera.near - local940) / local940 > 0.02 ||
      Math.abs(this.camera.far - local938) / local938 > 0.02) &&
      ((this.camera.near = local940),
      (this.camera.far = local938),
      this.camera.updateProjectionMatrix());
  }
  ["renderCapabilities"]() {
    let local945 = this.renderer.getContext();
    return {
      antialias: !!local945.getContextAttributes()?.antialias,
      samples: local945.getParameter(local945.SAMPLES),
      pixelRatio: this.renderer.getPixelRatio(),
      drawingBuffer: [
        local945.drawingBufferWidth,
        local945.drawingBufferHeight,
      ],
    };
  }
  ["previewProfileEdit"](arg403) {
    let local946 = this.objects.get(arg403.id);
    local946 &&
      (local946.position.fromArray(arg403.position),
      (local946.scale.z = arg403.length),
      local946.updateMatrixWorld(true),
      (this.clipBounds = null),
      this.highlight(),
      this.profileHandles.rebuild(arg403),
      this.style?.updateShadowBounds());
  }
  ["project"](arg404) {
    let local947 = arg404.clone().project(this.camera);
    return {
      x: ((local947.x + 1) * this.el.clientWidth) / 2,
      y: ((1 - local947.y) * this.el.clientHeight) / 2,
      z: local947.z,
    };
  }
  ["setRay"](arg405, arg406) {
    this.ray.setFromCamera(
      new THREE_4.Vector2(
        (arg405 / this.el.clientWidth) * 2 - 1,
        1 - (arg406 / this.el.clientHeight) * 2,
      ),
      this.camera,
    );
  }
  ["hit"](arg407, arg408, arg409 = []) {
    return (
      this.setRay(arg407, arg408),
      this.ray
        .intersectObjects(
          [...this.objects.entries()]
            .filter(
              ([arg410, arg411]) =>
                arg411.visible &&
                !arg409.includes(arg410) &&
                (!this.app.editingBoardId ||
                  arg410 === this.app.editingBoardId),
            )
            .map(([, arg412]) => arg412),
          true,
        )
        .find((arg413) => arg413.object.userData.entityId)
    );
  }
  ["point"](arg414, arg415, arg416) {
    return this.inference.resolve(arg414, arg415, arg416);
  }
  ["updateGuides"]() {
    this.camera.updateMatrixWorld(true);
    let local948 = this.camera.isOrthographicCamera
        ? (this.camera.top - this.camera.bottom) / this.camera.zoom
        : 2 *
          this.camera.position.distanceTo(this.controls.target) *
          Math.tan(THREE_4.MathUtils.degToRad(this.camera.fov / 2)),
      local949 = new THREE_4.Frustum().setFromProjectionMatrix(
        new THREE_4.Matrix4().multiplyMatrices(
          this.camera.projectionMatrix,
          this.camera.matrixWorldInverse,
        ),
      );
    for (let local950 of this.app.doc.state.entities) {
      if (local950.type !== "guide" || local950.hidden) continue;
      let local951 = this.objects.get(local950.id),
        local952 = local951?.children[0];
      if (!local952) continue;
      let local953 = local952.geometry.getAttribute("position");
      if (local950.direction) {
        let local954 = modelTransforms_buildEntityTransformMatrix(
            local950,
            this.app.doc.state,
          ),
          local955 = new THREE_4.Vector3().applyMatrix4(local954),
          local956 = new THREE_4.Vector3(
            ...local950.direction,
          ).transformDirection(local954),
          local957 = fn4(local949, local955, local956);
        if (((local951.visible = !!local957), !local957)) continue;
        let local958 = local954.clone().invert();
        for (let local959 = 0; local959 < 2; local959++)
          local953.setXYZ(
            local959,
            ...local957[local959].applyMatrix4(local958).toArray(),
          );
        ((local952.material.dashSize = local948 / 100),
          (local952.material.gapSize = local948 / 140));
      } else {
        let local960 = (local948 / this.el.clientHeight) * 5;
        for (let local961 = 0; local961 < 3; local961++) {
          let local962 = new THREE_4.Vector3().setComponent(local961, local960);
          (local953.setXYZ(
            local961 * 2,
            ...local962.clone().negate().toArray(),
          ),
            local953.setXYZ(local961 * 2 + 1, ...local962.toArray()));
        }
      }
      ((local953.needsUpdate = true),
        local952.geometry.computeBoundingSphere(),
        local952.geometry.computeBoundingBox(),
        local952.computeLineDistances());
    }
  }
  ["buildSnapPoints"]() {
    this.snapPoints = [];
    for (let local963 of this.app.doc.state.entities) {
      if (local963.hidden) continue;
      let local964 = this.objects.get(local963.id);
      if (!local964) continue;
      let fn180 = (arg417, arg418) =>
        this.snapPoints.push({
          point: arg417.applyMatrix4(local964.matrixWorld),
          label: arg418,
          id: local963.id,
        });
      if (local963.type === "line") {
        (fn180(new THREE_4.Vector3(), "端点"),
          fn180(new THREE_4.Vector3(...local963.end), "端点"),
          fn180(
            new THREE_4.Vector3(...local963.end).multiplyScalar(0.5),
            "中点",
          ));
        continue;
      }
      if (local963.type === "component") {
        let local965 = this.app.doc.state.definitions[local963.componentId],
          local966 = local965.bounds || local965.meshData.bounds;
        if (!local966) continue;
        let local967 =
          local965.kind === "profile"
            ? [0, 1]
            : [local966.min[2], local966.max[2]];
        for (let local968 of local967)
          if (
            (fn180(
              new THREE_4.Vector3(0, 0, local968),
              local965.kind === "profile" ? "轴线端点" : "基准点",
            ),
            local965.kind === "profile")
          ) {
            for (let [local969, local970] of geometryCore_P(
              local963,
              local965,
              local968,
            ).entries())
              this.snapPoints.push({
                point: local970,
                label: "断面角点",
                id: local963.id,
                end: local968,
                corner: local969,
              });
          } else {
            for (let local971 of [local966.min[0], local966.max[0]])
              for (let local972 of [local966.min[1], local966.max[1]])
                fn180(
                  new THREE_4.Vector3(local971, local972, local968),
                  "包围盒角点",
                );
          }
        if (
          (local965.kind !== "profile" &&
            fn180(
              new THREE_4.Vector3(0, 0, (local967[0] + local967[1]) / 2),
              "中点",
            ),
          local965.kind === "profile")
        ) {
          let local973 = geometryCore_i(local965);
          for (let local974 of [0, 1])
            for (let local975 of [-1, 1]) {
              if (!local973.planes[local974 + ":" + local975]) continue;
              let local976 = 1 - local974,
                local977 = local973[local974 + ":" + local975],
                local978 = local977.length
                  ? local977.map((arg419) => arg419.center)
                  : [(local966.min[local976] + local966.max[local976]) / 2];
              for (let local979 of local978) {
                let local980 = new THREE_4.Vector3(
                  (local966.min[0] + local966.max[0]) / 2,
                  (local966.min[1] + local966.max[1]) / 2,
                  0.5,
                );
                (local980.setComponent(
                  local974,
                  local975 > 0
                    ? local966.max[local974]
                    : local966.min[local974],
                ),
                  local980.setComponent(local976, local979),
                  this.snapPoints.push({
                    point: local980.applyMatrix4(local964.matrixWorld),
                    normal: new THREE_4.Vector3()
                      .setComponent(local974, local975)
                      .transformDirection(local964.matrixWorld),
                    label:
                      "型材面中点 " + (local963.length / 2).toFixed(1) + " mm",
                    kind: "profile-midpoint",
                    id: local963.id,
                    marker: true,
                    faceAxis: local974,
                    faceSign: local975,
                  }));
              }
            }
        }
      }
      if (local963.type === "panel") {
        for (let local981 of [0, local963.size[0]])
          for (let local982 of [0, local963.size[1]])
            for (let local983 of [0, local963.size[2]])
              fn180(new THREE_4.Vector3(local981, local982, local983), "角点");
      }
      if (local963.type === "face") {
        for (let local984 of Math.abs(local963.depth) > 1e-8
          ? [0, local963.depth]
          : [0])
          for (
            let local985 = 0;
            local985 < local963.polygon.length;
            local985++
          ) {
            let local986 = local963.polygon[local985],
              local987 =
                local963.polygon[(local985 + 1) % local963.polygon.length];
            (fn180(new THREE_4.Vector3(...local986, local984), "轮廓端点"),
              fn180(
                new THREE_4.Vector3(
                  (local986[0] + local987[0]) / 2,
                  (local986[1] + local987[1]) / 2,
                  local984,
                ),
                "轮廓中点",
              ));
          }
      }
      if (local963.type === "face") {
        for (let local988 of local963.holes || [])
          for (let local989 of Math.abs(local963.depth) > 1e-8
            ? [0, local963.depth]
            : [0])
            for (let local990 of local988)
              fn180(new THREE_4.Vector3(...local990, local989), "孔轮廓端点");
      }
      if (local963.type === "curve") {
        for (let [local991, local992] of local963.points.entries())
          fn180(
            new THREE_4.Vector3(...local992),
            local991 === 0 || local991 === local963.points.length - 1
              ? "曲线端点"
              : "曲线节点",
          );
      }
      local963.type === "guide" &&
        !local963.direction &&
        fn180(new THREE_4.Vector3(), "参考点");
    }
    this.inference.rebuild(this.snapPoints);
  }
  ["clearManualMachiningPreview"]() {
    for (let local993 of [...this.manualPreview.children])
      (this.manualPreview.remove(local993),
        local993.traverse((arg420) => {
          (arg420.geometry?.dispose(),
            arg420.material?.map?.dispose(),
            arg420.material?.dispose());
        }));
    this.manualProfilePreview?.clearDraft();
  }
  ["mountManualProfilePreview"](arg421) {
    let local994 = [...this.app.doc.selection];
    if (local994.length !== 1 || !this.profileIds.has(local994[0]))
      throw Error("请选择一根型材查看单杆加工预览");
    let local995 =
      this.manualProfilePreview || new Class7(this, arg421, local994[0]);
    return (
      (this.manualProfilePreview = local995),
      (local995.container !== arg421 || local995.ownerId !== local994[0]) &&
        local995.mount(arg421, local994[0]),
      () => {
        this.manualProfilePreview === local995 &&
          local995.container === arg421 &&
          (local995.dispose(), (this.manualProfilePreview = null));
      }
    );
  }
  ["setManualProfilePreviewView"](arg422) {
    this.manualProfilePreview?.setView(arg422);
  }
  ["zoomManualProfilePreview"](arg423) {
    this.manualProfilePreview?.zoom(arg423);
  }
  ["previewManualMachining"](arg424, arg425) {
    this.clearManualMachiningPreview();
    let local996 = this.app.doc.state,
      local997 = local996.entities.find((arg426) => arg426.id === arg424),
      local998 = local996.definitions[local997?.componentId];
    if (
      !local997 ||
      local997.hidden ||
      local998?.kind !== "profile" ||
      !local998.bounds
    )
      return false;
    let local999 = new THREE_4.Quaternion(...local997.quaternion),
      fn181 = (arg427) =>
        new THREE_4.Vector3(...arg427)
          .applyQuaternion(local999)
          .add(new THREE_4.Vector3(...local997.position));
    if (!arg425 || typeof arg425 != "object") return false;
    let local1000 = Array.isArray(arg425) ? arg425 : [arg425],
      { operations: local1001, issues: local1002 } = hardwareGeometry_u(
        {
          ...local997,
          manualMachining: local1000.map((arg428, arg429) => ({
            ...arg428,
            id: arg428.id || "preview-" + arg429,
          })),
        },
        local998,
        this.app.connectionRecipes,
      );
    if (local1002.length || local1001.length !== local1000.length) return false;
    this.manualProfilePreview?.setDraft(arg424, local1001);
    for (let local1003 of local1001) {
      if (local1003.kind === "tapAnnotation") {
        let local1011 = fn181([
            local1003.localXY[0],
            local1003.localXY[1],
            local1003.end === "A" ? 0 : local997.length,
          ]),
          local1012 = new THREE_4.Mesh(
            new THREE_4.SphereGeometry(2.4, 12, 8),
            new THREE_4.MeshBasicMaterial({
              color: "#ffb347",
              depthTest: false,
            }),
          );
        (local1012.position.copy(local1011),
          (local1012.renderOrder = 9),
          this.manualPreview.add(local1012));
        continue;
      }
      let local1004 = fn181(local1003.localOrigin),
        local1005 = new THREE_4.Vector3(...local1003.localAxis).applyQuaternion(
          local999,
        ),
        local1006 = local1003.parameters.depth,
        local1007 = local1004.clone().addScaledVector(local1005, local1006),
        local1008 = local1003.parameters.diameter,
        fn182 = (arg430, arg431, arg432) => {
          let local1013 = new THREE_4.RingGeometry(
              Math.max(0.1, arg431 - 0.7),
              arg431,
              48,
            ),
            local1014 = new THREE_4.Mesh(
              local1013,
              new THREE_4.MeshBasicMaterial({
                color: arg432,
                side: THREE_4.DoubleSide,
                depthTest: false,
                depthWrite: false,
              }),
            );
          (local1014.position.copy(arg430),
            local1014.quaternion.setFromUnitVectors(
              new THREE_4.Vector3(0, 0, 1),
              local1005,
            ),
            (local1014.renderOrder = 8),
            this.manualPreview.add(local1014));
        };
      (fn182(local1004, local1008 / 2, 16757575),
        fn182(local1007, local1008 / 2, 4510921));
      let local1009 = new THREE_4.Line(
        new THREE_4.BufferGeometry().setFromPoints([local1004, local1007]),
        new THREE_4.LineBasicMaterial({
          color: 16757575,
          depthTest: false,
          depthWrite: false,
        }),
      );
      ((local1009.renderOrder = 8), this.manualPreview.add(local1009));
      let local1010 = new THREE_4.Mesh(
        new THREE_4.CylinderGeometry(
          local1008 / 2,
          local1008 / 2,
          local1006,
          32,
          1,
          true,
        ),
        new THREE_4.MeshBasicMaterial({
          color: 16760163,
          transparent: true,
          opacity: 0.18,
          side: THREE_4.DoubleSide,
          depthWrite: false,
        }),
      );
      (local1010.position.copy(local1004).add(local1007).multiplyScalar(0.5),
        local1010.quaternion.setFromUnitVectors(
          new THREE_4.Vector3(0, 1, 0),
          local1005,
        ),
        (local1010.renderOrder = 7),
        this.manualPreview.add(local1010),
        local1003.kind === "counterbore" &&
          fn182(local1004, local1003.parameters.secondDiameter / 2, 15891773));
    }
    return true;
  }
  ["clearPreview"](arg433 = false) {
    ((this.previewProfileEntity = null),
      (this.previewProfileDefinition = null),
      arg433 ||
        ((this.previewContactGeneration =
          (this.previewContactGeneration || 0) + 1),
        (this.pendingPreviewContacts = null),
        clearTimeout(this.previewContactTimer),
        (this.previewContactTimer = null),
        this.clearPreviewContacts()));
    for (let local1015 of [...this.preview.children])
      (this.preview.remove(local1015),
        local1015.traverse((arg434) => {
          ((!local1015.userData.sharedGeometry ||
            arg434.userData.textureGeometry ||
            arg434.userData.silhouette) &&
            arg434.geometry?.dispose(),
            arg434.material?.map?.dispose(),
            arg434.material?.dispose());
        }));
  }
  ["previewEntities"](arg435, arg436) {
    this.clearPreview(true);
    for (let local1016 of arg435) {
      if (
        !["component", "panel", "line", "face", "curve", "guide"].includes(
          local1016.type,
        )
      )
        continue;
      let local1017 = this.geometry.create(local1016, arg436);
      ((local1017.userData.sharedGeometry = local1016.type === "component"),
        local1017.traverse((arg437) => {
          arg437.material &&
            (arg437.material.color?.set("#5989e8"),
            (arg437.material.transparent = true),
            (arg437.material.opacity = 0.65),
            (arg437.material.depthWrite = false));
        }),
        this.preview.add(local1017));
    }
    this.queuePreviewContacts(arg435, arg436);
  }
  ["previewComponent"](arg438, arg439, arg440 = null, arg441 = null) {
    this.clearPreview(true);
    let local1018 = arg438.kind === "profile",
      local1019 = local1018 && arg440 ? arg439.distanceTo(arg440) : void 0;
    if (local1018 && (!local1019 || local1019 < 0.1)) {
      this.clearPreviewContacts();
      return;
    }
    let local1020 =
        arg441 ||
        (local1018
          ? new THREE_4.Quaternion().setFromUnitVectors(
              new THREE_4.Vector3(0, 0, 1),
              arg440.clone().sub(arg439).normalize(),
            )
          : new THREE_4.Quaternion()),
      local1021 = {
        id: "preview",
        type: "component",
        componentId: arg438.id,
        position: arg439.toArray(),
        quaternion: local1020.toArray(),
        length: local1019,
        color: "#edcc75",
      },
      local1022 = this.geometry.create(
        local1021,
        {
          definitions: {
            [arg438.id]: arg438,
          },
        },
        {
          applyMachining: false,
        },
      );
    ((local1022.userData.sharedGeometry = true),
      local1022.traverse((arg442) => {
        arg442.material &&
          ((arg442.material.transparent = true),
          (arg442.material.opacity = arg442.isMesh ? 0.6 : 0.3),
          (arg442.material.depthWrite = false));
      }),
      this.preview.add(local1022),
      local1018 &&
        ((this.previewProfileEntity = {
          ...local1021,
          length: numberValidation_parseLengthMm(local1019, {
            max: Math.min(arg438.maxLength || 1000000, 1000000),
          }),
        }),
        (this.previewProfileDefinition = arg438),
        this.queuePreviewContacts([this.previewProfileEntity], {
          ...this.app.doc.state,
          definitions: {
            ...this.app.doc.state.definitions,
            [arg438.id]: arg438,
          },
        })));
  }
  ["previewLine"](
    arg443,
    arg444,
    arg445 = 16767613,
    {
      preserve: arg446 = false,
      dashed: arg447 = false,
      append: arg448 = false,
    } = {},
  ) {
    if (!arg446) this.clearPreview();
    else {
      if (!arg448) {
        for (let local1024 of [...this.preview.children].filter(
          (arg449) => arg449.userData.previewGuide,
        ))
          (this.preview.remove(local1024),
            local1024.geometry.dispose(),
            local1024.material.dispose());
      }
    }
    let local1023;
    if (arg447) {
      let local1025 = new three_LineSegmentsGeometry_3().setPositions([
          ...arg443.toArray(),
          ...arg444.toArray(),
        ]),
        local1026 = new three_LineMaterial_2({
          color: arg445,
          linewidth: 2.4,
          dashed: true,
          dashSize: 10,
          gapSize: 6,
          depthTest: false,
          depthWrite: false,
        });
      ((local1023 = new three_LineSegments2_3(local1025, local1026)),
        local1023.computeLineDistances());
      let local1027 = arg443.clone(),
        local1028 = arg444.clone(),
        local1029 = local1023.onBeforeRender?.bind(local1023),
        fn183 = () => {
          let local1030 = this.project(local1027),
            local1031 = this.project(local1028),
            local1032 = local1027.distanceTo(local1028);
          local1026.dashScale =
            local1032 > 1e-9
              ? Math.max(
                  0.000001,
                  Math.hypot(
                    local1031.x - local1030.x,
                    local1031.y - local1030.y,
                  ) / local1032,
                )
              : 1;
        };
      ((local1023.onBeforeRender = (...arg450) => {
        (local1029?.(...arg450), fn183());
      }),
        fn183());
    } else
      local1023 = new THREE_4.Line(
        new THREE_4.BufferGeometry().setFromPoints([arg443, arg444]),
        new THREE_4.LineBasicMaterial({
          color: arg445,
          depthTest: false,
        }),
      );
    ((local1023.userData.previewGuide = true),
      (local1023.raycast = () => {}),
      (local1023.renderOrder = 5),
      this.preview.add(local1023));
  }
  ["previewBox"](arg451, arg452, arg453 = 30) {
    this.clearPreview();
    let local1033 = arg451.distanceTo(arg452);
    if (local1033 < 0.01) return;
    let local1034 = new THREE_4.Mesh(
      new THREE_4.BoxGeometry(arg453, arg453, local1033),
      new THREE_4.MeshBasicMaterial({
        color: 16764531,
        wireframe: true,
        depthTest: false,
      }),
    );
    (local1034.position.copy(arg451).lerp(arg452, 0.5),
      local1034.quaternion.setFromUnitVectors(
        new THREE_4.Vector3(0, 0, 1),
        arg452.clone().sub(arg451).normalize(),
      ),
      this.preview.add(local1034));
  }
  ["fit"](arg454 = false, arg455 = null) {
    let local1035 =
      arg454 && this.app.doc.selection.size
        ? [...this.app.doc.selection]
            .map((arg456) => this.objects.get(arg456))
            .filter((arg457) => arg457 && !arg457.userData.auxiliary)
        : [...this.objects.values()].filter(
            (arg458) => arg458.visible && !arg458.userData.auxiliary,
          );
    if (arg455 !== null && local1035.length === 1) {
      let local1037 = [];
      (local1035[0].traverse((arg459) => {
        arg459.isMesh &&
          arg459.visible &&
          arg459.userData.partIndex === arg455 &&
          local1037.push(arg459);
      }),
        local1037.length && (local1035 = local1037));
    }
    let local1036 = new THREE_4.Box3();
    if (
      (local1035.forEach((arg460) => local1036.expandByObject(arg460)),
      local1036.isEmpty())
    )
      (this.controls.target.set(0, 0, 0),
        this.camera.position.set(1350, -1650, 1200));
    else {
      let local1038 = local1036.getSize(new THREE_4.Vector3()).length(),
        local1039 = local1036.getCenter(new THREE_4.Vector3()),
        local1040 = this.camera.position
          .clone()
          .sub(this.controls.target)
          .normalize();
      (this.controls.target.copy(local1039),
        this.camera.position
          .copy(local1039)
          .addScaledVector(local1040, Math.max(local1038 * 1.6, 100)),
        this.camera.isOrthographicCamera &&
          ((this.orthoSpan = Math.max(local1038 * 0.65, 100)),
          (this.camera.zoom = 1),
          this.resize()));
    }
    this.controls.update();
  }
  ["standard"](arg461) {
    let local1041 = {
        iso: [1, -1, 0.8],
        top: [0, -0.0001, 1],
        bottom: [0, 0.0001, -1],
        front: [0, -1, 0],
        back: [0, 1, 0],
        left: [-1, 0, 0],
        right: [1, 0, 0],
      },
      local1042 = new THREE_4.Vector3(
        ...(local1041[arg461] || local1041.iso),
      ).normalize(),
      local1043 = this.camera.position.distanceTo(this.controls.target);
    (this.camera.position
      .copy(this.controls.target)
      .addScaledVector(local1042, local1043),
      this.controls.update());
  }
  ["projection"]() {
    let local1044 = this.camera,
      local1045 = this.el.clientWidth / this.el.clientHeight,
      local1046;
    return (
      local1044.isPerspectiveCamera
        ? ((this.orthoSpan =
            local1044.position.distanceTo(this.controls.target) *
            Math.tan(THREE_4.MathUtils.degToRad(local1044.fov / 2))),
          (local1046 = new THREE_4.OrthographicCamera(
            -this.orthoSpan * local1045,
            this.orthoSpan * local1045,
            this.orthoSpan,
            -this.orthoSpan,
            0.1,
            1000000,
          )))
        : (local1046 = new THREE_4.PerspectiveCamera(
            38,
            local1045,
            0.1,
            1000000,
          )),
      local1046.position.copy(local1044.position),
      local1046.quaternion.copy(local1044.quaternion),
      local1046.up.set(0, 0, 1),
      (this.camera = local1046),
      (this.controls.object = local1046),
      this.controls.update(),
      this.resize(),
      this.updateClipping(true),
      local1046.isPerspectiveCamera ? "透视图" : "平行投影"
    );
  }
};
import * as THREE_13 from "three";
var Class9 = class {
  constructor(arg462) {
    ((this.app = arg462),
      (this.active = null),
      (this.id = null),
      (this.serial = 0),
      (this.suspended = false));
  }
  ["activate"](arg463, arg464, arg465 = {}) {
    this.deactivate("switch");
    let local1047 = arg464.factory(this.app, arg465);
    if (!local1047 || typeof local1047 != "object")
      throw Error("工具工厂没有返回工具对象：" + arg463);
    ((this.id = arg463), (this.active = local1047), this.serial++);
    try {
      return (
        local1047.activate?.({
          reason: "select",
          serial: this.serial,
        }),
        local1047.start?.(),
        local1047
      );
    } catch (local1048) {
      try {
        local1047.cancel?.({
          reason: "activation-error",
        });
      } finally {
        ((this.id = null), (this.active = null), (this.suspended = false));
      }
      throw local1048;
    }
  }
  ["deactivate"](arg466 = "switch") {
    let local1049 = this.active;
    if (local1049)
      try {
        (local1049.deactivate?.({
          reason: arg466,
        }),
          local1049.cancel?.({
            reason: arg466,
          }));
      } finally {
        ((this.active = null), (this.id = null), (this.suspended = false));
      }
  }
  ["cancel"](arg467 = "escape") {
    let local1050 = this.active;
    local1050 && (local1050.onCancel?.(arg467), this.deactivate(arg467));
  }
  ["suspend"](arg468 = "navigation") {
    !this.active ||
      this.suspended ||
      ((this.suspended = true),
      this.active.suspend?.({
        reason: arg468,
      }));
  }
  ["resume"](arg469 = "navigation") {
    !this.active ||
      !this.suspended ||
      ((this.suspended = false),
      this.active.resume?.({
        reason: arg469,
      }));
  }
  ["invoke"](arg470, ...arg471) {
    if (!this.suspended) return this.active?.[arg470]?.(...arg471);
  }
};
function fn27(arg472, arg473 = {}) {
  let local1051 = arg472.toolId,
    local1052 =
      arg472.router?.active?.kind === "navigation"
        ? arg472.router.active.mode
        : arg472.navigationMode;
  return local1052
    ? local1052 === "pan"
      ? arg472.router?.active
        ? "ClosedHand"
        : "pan"
      : "orbit"
    : local1051 === "profile" && arg472.tool?.connectionBlocked
      ? "no_move"
      : local1051 === "select"
        ? arg473.ctrlKey && arg473.shiftKey
          ? "selectsubtract"
          : arg473.ctrlKey
            ? "selectadd"
            : arg473.shiftKey
              ? "selectinvert"
              : "select"
        : local1051 === "move"
          ? arg472.app.doc.selection.size
            ? arg473.ctrlKey
              ? "movecopy"
              : "move"
            : "no_move"
          : local1051 === "profile-stretch"
            ? arg472.tool?.selectionTarget
              ? "pushpull"
              : "pushpullno"
            : local1051 === "measure"
              ? arg472.tool?.measureStage === "选择终点"
                ? "measure-end"
                : "measure-start"
              : {
                  profile: "pushpull",
                  rotate: "rotate",
                  line: "line",
                  panel: "rectangle",
                  measure: "measure",
                  part: "move",
                  paint: "paint",
                }[local1051] || "select";
}
function fn28(arg474, arg475 = {}) {
  let local1053 = fn27(arg474, arg475),
    local1054 = local1053.startsWith("select")
      ? "2 2"
      : local1053 === "paint"
        ? "20 20"
        : "12 12",
    local1055 = arg474.app.viewport.renderer.domElement;
  ((local1055.style.cursor =
    'url("/assets/cursors/' +
    local1053 +
    '.svg") ' +
    local1054 +
    ", crosshair"),
    (local1055.dataset.cursor = local1053));
}
import * as THREE_14 from "three";
var value12 = 1e-8,
  fn29 = (arg476, arg477) =>
    arg476[0] >= arg477.minX - value12 &&
    arg476[0] <= arg477.maxX + value12 &&
    arg476[1] >= arg477.minY - value12 &&
    arg476[1] <= arg477.maxY + value12,
  fn30 = (arg478, arg479, arg480) =>
    (arg479[0] - arg478[0]) * (arg480[1] - arg478[1]) -
    (arg479[1] - arg478[1]) * (arg480[0] - arg478[0]);
function fn31(arg481, arg482, arg483, arg484) {
  let local1056 = fn30(arg481, arg482, arg483),
    local1057 = fn30(arg481, arg482, arg484),
    local1058 = fn30(arg483, arg484, arg481),
    local1059 = fn30(arg483, arg484, arg482);
  return (
    Math.min(local1056, local1057) <= value12 &&
    Math.max(local1056, local1057) >= -value12 &&
    Math.min(local1058, local1059) <= value12 &&
    Math.max(local1058, local1059) >= -value12 &&
    Math.max(Math.min(arg481[0], arg482[0]), Math.min(arg483[0], arg484[0])) <=
      Math.min(Math.max(arg481[0], arg482[0]), Math.max(arg483[0], arg484[0])) +
        value12 &&
    Math.max(Math.min(arg481[1], arg482[1]), Math.min(arg483[1], arg484[1])) <=
      Math.min(Math.max(arg481[1], arg482[1]), Math.max(arg483[1], arg484[1])) +
        value12
  );
}
function fn32(arg485, arg486) {
  let local1060 = false;
  for (
    let local1061 = 0, local1062 = arg486.length - 1;
    local1061 < arg486.length;
    local1062 = local1061++
  ) {
    let local1063 = arg486[local1062],
      local1064 = arg486[local1061];
    if (
      Math.abs(fn30(local1063, local1064, arg485)) < value12 &&
      arg485[0] >= Math.min(local1063[0], local1064[0]) - value12 &&
      arg485[0] <= Math.max(local1063[0], local1064[0]) + value12 &&
      arg485[1] >= Math.min(local1063[1], local1064[1]) - value12 &&
      arg485[1] <= Math.max(local1063[1], local1064[1]) + value12
    )
      return true;
    local1063[1] > arg485[1] != local1064[1] > arg485[1] &&
      arg485[0] <
        ((local1064[0] - local1063[0]) * (arg485[1] - local1063[1])) /
          (local1064[1] - local1063[1]) +
          local1063[0] &&
      (local1060 = !local1060);
  }
  return local1060;
}
function fn33(arg487, arg488) {
  if (arg487.some((arg489) => fn29(arg489, arg488))) return true;
  let local1065 = [
    [arg488.minX, arg488.minY],
    [arg488.maxX, arg488.minY],
    [arg488.maxX, arg488.maxY],
    [arg488.minX, arg488.maxY],
  ];
  if (arg487.length >= 3 && local1065.some((arg490) => fn32(arg490, arg487)))
    return true;
  for (let local1066 = 0; local1066 < arg487.length; local1066++)
    for (let local1067 = 0; local1067 < 4; local1067++)
      if (
        fn31(
          arg487[local1066],
          arg487[(local1066 + 1) % arg487.length],
          local1065[local1067],
          local1065[(local1067 + 1) % 4],
        )
      )
        return true;
  return false;
}
function fn34(arg491, arg492) {
  let local1068 = [];
  for (let local1069 = 0; local1069 < arg491.length; local1069++) {
    let local1070 = arg491[local1069],
      local1071 = arg491[(local1069 + 1) % arg491.length],
      local1072 = arg492(local1070),
      local1073 = arg492(local1071);
    (local1072 >= 0 && local1068.push(local1070),
      ((local1072 < 0 && local1073 > 0) || (local1072 > 0 && local1073 < 0)) &&
        local1068.push(
          local1070
            .clone()
            .lerp(local1071, local1072 / (local1072 - local1073)),
        ));
  }
  return local1068;
}
function fn35(arg493) {
  let local1074 = arg493;
  for (let local1075 of [
    (arg494) => arg494.w - value12,
    (arg495) => arg495.w + arg495.z,
    (arg496) => arg496.w - arg496.z,
  ]) {
    if (!local1074.length) break;
    local1074 = fn34(local1074, local1075);
  }
  return local1074;
}
function fn36(arg497, arg498, arg499) {
  return [
    ((arg497.x / arg497.w + 1) * arg498) / 2,
    ((1 - arg497.y / arg497.w) * arg499) / 2,
  ];
}
function fn37(arg500, arg501, arg502, arg503, arg504) {
  let local1076 = fn35(arg500);
  if (!local1076.length)
    return {
      visible: false,
      selected: false,
    };
  let local1077 = local1076.map((arg505) => fn36(arg505, arg503, arg504));
  return {
    visible: true,
    selected: arg502
      ? fn33(local1077, arg501)
      : local1077.every((arg506) => fn29(arg506, arg501)),
  };
}
function fn38(arg507, arg508, arg509, arg510, arg511, arg512) {
  let local1078 = new THREE_14.Box3().setFromObject(arg507);
  if (local1078.isEmpty()) return false;
  let local1079 = [];
  for (let local1082 of [local1078.min.x, local1078.max.x])
    for (let local1083 of [local1078.min.y, local1078.max.y])
      for (let local1084 of [local1078.min.z, local1078.max.z])
        local1079.push(
          new THREE_14.Vector4(local1082, local1083, local1084, 1).applyMatrix4(
            arg508,
          ),
        );
  if (
    local1079.some(
      (arg513) => arg513.w <= value12 || Math.abs(arg513.z) > arg513.w,
    )
  )
    return null;
  let local1080 = local1079.map((arg514) => fn36(arg514, arg511, arg512)),
    local1081 = {
      minX: Math.min(...local1080.map((arg515) => arg515[0])),
      maxX: Math.max(...local1080.map((arg516) => arg516[0])),
      minY: Math.min(...local1080.map((arg517) => arg517[1])),
      maxY: Math.max(...local1080.map((arg518) => arg518[1])),
    };
  return local1081.maxX < arg509.minX ||
    local1081.minX > arg509.maxX ||
    local1081.maxY < arg509.minY ||
    local1081.minY > arg509.maxY
    ? false
    : local1081.minX >= arg509.minX &&
        local1081.maxX <= arg509.maxX &&
        local1081.minY >= arg509.minY &&
        local1081.maxY <= arg509.maxY
      ? true
      : null;
}
function fn39(arg519, arg520, arg521, arg522, arg523, arg524) {
  if (!arg519.visible || !arg523 || !arg524) return false;
  let local1085 = [],
    fn184 = (arg525) => {
      if (arg525.visible) {
        !arg525.userData.displayEdge &&
          !arg525.userData.silhouette &&
          !arg525.userData.auxiliary &&
          arg525.geometry?.getAttribute("position") &&
          (arg525.isMesh || arg525.isLine || arg525.isLineSegments) &&
          local1085.push(arg525);
        for (let local1091 of arg525.children) fn184(local1091);
      }
    };
  if ((fn184(arg519), !local1085.length)) return false;
  (arg520.updateMatrixWorld(true), arg519.updateWorldMatrix(true, true));
  let local1086 = new THREE_14.Matrix4().multiplyMatrices(
      arg520.projectionMatrix,
      arg520.matrixWorldInverse,
    ),
    local1087 = fn38(arg519, local1086, arg521, arg522, arg523, arg524);
  if (local1087 !== null) return local1087;
  let local1088 = false,
    local1089 = true,
    local1090 = false;
  for (let local1092 of local1085) {
    if ((arg522 && local1090) || (!arg522 && !local1089)) break;
    let local1093 = local1092.geometry.getAttribute("position");
    if (!local1093) continue;
    let local1094 = new THREE_14.Matrix4().multiplyMatrices(
        local1086,
        local1092.matrixWorld,
      ),
      local1095 = local1092.geometry.index,
      fn185 = (arg526) =>
        new THREE_14.Vector4(
          local1093.getX(arg526),
          local1093.getY(arg526),
          local1093.getZ(arg526),
          1,
        ).applyMatrix4(local1094),
      local1096 = local1095 ? local1095.count : local1093.count,
      fn186 = (arg527) => (local1095 ? local1095.getX(arg527) : arg527),
      local1097 = local1092.isMesh ? 3 : local1092.isLineSegments ? 2 : 1;
    if (local1092.isMesh || local1092.isLineSegments)
      for (
        let local1098 = 0;
        local1098 + local1097 - 1 < local1096;
        local1098 += local1097
      ) {
        let local1099 = Array.from(
            {
              length: local1097,
            },
            (arg528, arg529) => fn185(fn186(local1098 + arg529)),
          ),
          local1100 = fn37(local1099, arg521, arg522, arg523, arg524);
        if (
          local1100.visible &&
          ((local1088 = true),
          (local1090 ||= local1100.selected),
          (local1089 &&= local1100.selected),
          (arg522 && local1090) || (!arg522 && !local1089))
        )
          break;
      }
    else
      for (let local1101 = 0; local1101 + 1 < local1096; local1101++) {
        let local1102 = fn37(
          [fn185(fn186(local1101)), fn185(fn186(local1101 + 1))],
          arg521,
          arg522,
          arg523,
          arg524,
        );
        if (
          local1102.visible &&
          ((local1088 = true),
          (local1090 ||= local1102.selected),
          (local1089 &&= local1102.selected),
          (arg522 && local1090) || (!arg522 && !local1089))
        )
          break;
      }
  }
  return local1088 && (arg522 ? local1090 : local1089);
}
var value13 = {
  ArrowRight: [1, 0, 0],
  ArrowLeft: [0, 1, 0],
  ArrowUp: [0, 0, 1],
  ArrowDown: [0, 0, 1],
};
function fn40(arg530, arg531) {
  if (!Object.hasOwn(value13, arg530)) return;
  let local1103 = value13[arg530];
  return local1103 && JSON.stringify(arg531) === JSON.stringify(local1103)
    ? null
    : local1103;
}
function fn41(arg532, arg533 = document) {
  let local1104 = arg532.target;
  return !!(
    arg532.isComposing ||
    local1104?.isContentEditable ||
    local1104?.closest?.(
      "dialog[open],input,textarea,select,[contenteditable]",
    ) ||
    arg533.querySelector("dialog:modal")
  );
}
var Class10 = class {
  constructor(arg534) {
    ((this.app = arg534),
      (this.runtime = new Class9(arg534)),
      (this.axis = null),
      (this.hover = null),
      (this.snap = true),
      (this.pointer = {
        x: 0,
        y: 0,
      }),
      (this.navigationMode = null));
    let local1105 = arg534.viewport.renderer.domElement;
    ((this.router = new dimensionGeometry_b(
      this,
      local1105,
      arg534.viewport.navigation,
    )),
      (local1105.tabIndex = 0),
      local1105.addEventListener("pointerdown", () =>
        local1105.focus({
          preventScroll: true,
        }),
      ),
      local1105.addEventListener("contextmenu", (arg535) => {
        if ((arg535.preventDefault(), arg534.boardMode?.active)) return;
        let local1106 = this.router.coords(arg535);
        ((this.pointer = local1106), arg534.ui.contextMenu(arg535, local1106));
      }),
      local1105.addEventListener("dblclick", (arg536) => {
        if (arg534.boardMode?.active) return;
        let local1107 = this.router.coords(arg536),
          local1108 = arg534.viewport.hit(local1107.x, local1107.y),
          local1109 = arg534.doc.state.entities.find(
            (arg537) => arg537.id === local1108?.object.userData.entityId,
          );
        if (arg534.editingBoardId) {
          let local1110 = arg534.editingBoardId;
          ((arg534.boardEditContour = null),
            arg534.viewport.setBoardEdit(null),
            arg534.doc.select([local1110]),
            arg534.ui.message(
              arg534.editingGroup ? "已返回组内编辑" : "已退出板件编辑",
            ));
          return;
        }
        if (local1109?.groupId && arg534.editingGroup !== local1109.groupId) {
          ((arg534.editingGroup = local1109.groupId),
            arg534.doc.select([local1109.id]),
            arg534.ui.message("正在编辑组；双击板件进入板内，Esc 退出"));
          return;
        }
        if (
          local1109 &&
          (local1109.type === "panel" ||
            (local1109.type === "face" && Math.abs(local1109.depth) > 1e-8))
        ) {
          (this.activate("select"),
            arg534.viewport.setBoardEdit(local1109.id),
            arg534.doc.select([local1109.id]),
            arg534.ui.message(
              "正在编辑板件；L 画线、R 画矩形、P 推拉，Esc 退出",
            ));
          return;
        }
        ((arg534.editingGroup = local1109?.groupId || null),
          arg534.doc.select(
            local1109 && arg534.editingGroup ? [local1109.id] : [],
          ),
          arg534.ui.message(
            arg534.editingGroup ? "正在编辑组；Esc 退出组编辑" : "已退出组编辑",
          ));
      }),
      window.addEventListener("keydown", (arg538) => {
        fn41(arg538) ||
          (this.router.modifierChanged(arg538),
          fn28(this, arg538),
          arg538.key === "Escape" &&
            this.router.active &&
            this.router.abort({}, "escape"),
          this.router.active?.kind || this.key(arg538));
      }),
      window.addEventListener("keyup", (arg539) => {
        if (fn41(arg539)) {
          arg539.key === "Shift" &&
            this.shiftAxis &&
            (this.clearAxis(), fn28(this, arg539));
          return;
        }
        (this.router.modifierChanged(arg539),
          fn28(this, arg539),
          !this.router.active?.kind &&
            arg539.key === "Shift" &&
            this.shiftAxis &&
            (this.clearAxis(), this.update(arg539)));
      }),
      window.addEventListener("blur", () => {
        (this.router.abort({}, "blur"),
          (this.down = null),
          this.clearAxis(),
          this.runtime.cancel("blur"),
          arg534.boardMode?.active
            ? arg534.boardMode.exit()
            : arg534.host.tools.has("select") && this.activate("select"),
          arg534.viewport.sync());
      }),
      arg534.doc.on("selection", () => {
        let local1111 = this.tool?.selectionTarget;
        local1111 &&
          (arg534.doc.selection.size !== 1 ||
            !arg534.doc.selection.has(local1111)) &&
          this.activate("select");
      }));
  }
  get ["tool"]() {
    return this.runtime.active;
  }
  get ["toolId"]() {
    return this.runtime.id;
  }
  ["clearAxis"]() {
    ((this.axis = null),
      (this.shiftAxis = false),
      this.app.viewport.inference.clearLock());
  }
  ["activate"](arg540, arg541 = {}) {
    if (this.app.boardMode?.active && arg540 !== "board-surface")
      throw Error("请先退出板材面添加模式");
    if (
      this.app.editingBoardId &&
      !["select", "line", "rectangle", "face.pushpull"].includes(arg540)
    )
      throw Error("正在编辑板件；L 画线、R 画矩形、P 推拉，Esc 退出");
    let local1112 = this.app.host.tools.get(arg540);
    if (!local1112) throw Error("工具未注册：" + arg540);
    ((this.navigationMode = null),
      this.app.ui.closeContext?.(),
      this.app.viewport.setSnapHover(null),
      this.app.viewport.clearPreview(),
      this.app.viewport.clearProfileSnapFeedback(),
      this.clearAxis(),
      (this.app.ui.measure.value = ""),
      arg540 === "profile" && (this.app.viewport.profileCursorReady = false));
    let local1113 = this.runtime.activate(arg540, local1112, arg541);
    return (
      this.app.viewport.dimensions?.updateHitTesting(),
      this.app.ui.toolChanged(arg540, local1113.hint || ""),
      fn28(this),
      local1113
    );
  }
  ["setNavigationMode"](arg542) {
    if (!["pan", "orbit"].includes(arg542))
      throw Error("未知导航工具：" + arg542);
    ((this.navigationMode = arg542),
      this.app.viewport.dimensions?.updateHitTesting(),
      fn28(this),
      this.app.ui.toolChanged(
        arg542,
        arg542 === "pan"
          ? "拖动鼠标平移视图 · Esc 返回选择"
          : "拖动鼠标环绕观察 · Esc 返回选择",
      ));
  }
  ["point"]() {
    if (this.tool?.isMeasureMode) {
      let local1119 = this.tool.resolvePoint();
      return ((this.hover = local1119), local1119);
    }
    let { x: local1114, y: local1115 } = this.pointer,
      local1116 = this.tool?.base || null,
      local1117 = !!this.tool?.pointerAxis,
      local1118 = this.app.viewport.point(local1114, local1115, {
        base: local1116,
        axis: this.tool?.inferenceAxis || this.axis,
        plane: this.tool?.plane || null,
        fallbackPlane: !!this.tool?.freeDirection,
        noAutoAxis: !!this.tool?.noAutoAxis,
        exclude: this.tool?.exclude || [],
        snap: this.snap && (!local1117 || !!local1116),
        preferFace: this.tool?.preferFace && !local1116,
        softAxis: this.tool?.softAxis || null,
        pointerAxis: local1117,
      });
    return ((this.hover = local1118), local1118);
  }
  ["update"](arg543 = {}) {
    fn28(this, arg543);
    let local1120 = this.point();
    try {
      this.runtime
        .invoke("move", local1120, arg543)
        ?.catch?.((arg544) => this.app.ui.message(arg544.message, true));
    } catch (local1122) {
      this.app.ui.message(local1122.message, true);
    }
    (this.app.viewport.showProfileSnapFeedback(this.tool?.snapFeedback || null),
      fn28(this, arg543),
      this.app.viewport.setSnapHover(
        this.toolId === "select" ? null : local1120.id || null,
      ));
    let local1121 =
      this.toolId === "select"
        ? this.app.viewport.contactAt(this.pointer.x, this.pointer.y)
        : null;
    this.app.ui.snap(
      local1121
        ? {
            point: local1121.point,
            label: local1121.reason,
          }
        : this.tool?.faceSnap || local1120,
      this.axis,
    );
  }
  ["toolDown"](arg545, arg546) {
    (this.app.ui.closeContext?.(), (this.down = arg545));
    try {
      this.runtime
        .invoke("down", this.point(), arg546)
        ?.catch?.((arg547) => this.app.ui.message(arg547.message, true));
    } catch (local1123) {
      this.app.ui.message(local1123.message, true);
    }
  }
  ["toolMove"](arg548, arg549) {
    ((this.pointer = arg548),
      this.toolId === "profile" &&
        (this.app.viewport.profileCursorReady = true),
      this.update(arg549));
  }
  ["hoverMove"](arg550, arg551) {
    ((this.pointer = arg550),
      this.toolId === "profile" &&
        (this.app.viewport.profileCursorReady = true),
      this.router.active || this.update(arg551));
  }
  ["toolUp"](arg552, arg553) {
    if (this.ignoreUp) {
      ((this.ignoreUp = false), (this.down = null));
      return;
    }
    let local1124 = this.down
      ? Math.hypot(arg552.x - this.down.x, arg552.y - this.down.y)
      : 0;
    try {
      this.runtime
        .invoke("up", this.point(), arg553, local1124, this.down)
        ?.catch?.((arg554) => this.app.ui.message(arg554.message, true));
    } catch (local1125) {
      this.app.ui.message(local1125.message, true);
    }
    (this.app.viewport.showProfileSnapFeedback(this.tool?.snapFeedback || null),
      (this.down = null),
      fn28(this, arg553));
  }
  ["navigationStart"](arg555) {
    (fn28(this),
      this.runtime.suspend("navigation"),
      this.app.viewport.dimensions?.updateHitTesting(),
      this.app.viewport.clearProfileSnapFeedback(),
      this.app.viewport.setSnapHover(null),
      this.app.ui.hideSelectionRect(),
      this.app.ui.toolChanged(
        arg555,
        arg555 === "pan" ? "正在平移视图" : "正在环绕观察",
      ));
  }
  ["navigationChanged"](arg556) {
    (fn28(this),
      this.app.ui.toolChanged(
        arg556,
        arg556 === "pan" ? "正在平移视图" : "正在环绕观察",
      ));
  }
  ["navigationEnd"](arg557, arg558) {
    (fn28(this, arg558),
      this.runtime.resume("navigation"),
      this.app.viewport.dimensions?.updateHitTesting(),
      this.tool &&
        this.app.ui.toolChanged(
          this.navigationMode || this.toolId,
          this.navigationMode
            ? this.navigationMode === "pan"
              ? "拖动鼠标平移视图"
              : "拖动鼠标环绕观察"
            : this.tool.hint || "",
        ),
      this.navigationMode || ((this.pointer = arg557), this.update(arg558)));
  }
  ["gestureAborted"](arg559) {
    ((this.down = null),
      this.app.ui.hideSelectionRect(),
      arg559 === "navigation"
        ? this.runtime.resume("navigation")
        : this.tool?.gestureAborted?.());
  }
  ["key"](arg560) {
    if (fn41(arg560)) return;
    let local1126 = appLogger_j(arg560);
    if (this.app.boardMode?.active) {
      arg560.key === "Escape"
        ? (arg560.preventDefault(), this.app.boardMode.exit())
        : local1126 === "save" || local1126 === "save-as"
          ? (arg560.preventDefault(), this.app.command(local1126))
          : arg560.preventDefault();
      return;
    }
    if (arg560.key === "Escape") {
      (this.down && (this.ignoreUp = true),
        (this.down = null),
        this.app.ui.closeContext?.(),
        this.app.library.close());
      let local1128 = this.app.editingBoardId;
      ((this.app.boardEditContour = null),
        this.app.viewport.setBoardEdit(null),
        local1128 || (this.app.editingGroup = null),
        local1128 && this.app.doc.select([local1128]),
        this.activate("select"));
      return;
    }
    if (local1126) {
      (arg560.preventDefault(), this.app.command(local1126));
      return;
    }
    if (arg560.key === "Control") {
      try {
        this.tool?.key?.(arg560);
      } catch (local1129) {
        (arg560.preventDefault(), this.app.ui.message(local1129.message, true));
      }
      return;
    }
    if (arg560.ctrlKey || arg560.metaKey || arg560.altKey) {
      (arg560.ctrlKey || arg560.metaKey) &&
        ["s", "o", "n"].includes(arg560.key.toLowerCase()) &&
        arg560.preventDefault();
      return;
    }
    if (this.tool?.key)
      try {
        if (this.tool.key(arg560)) return;
      } catch (local1130) {
        (arg560.preventDefault(), this.app.ui.message(local1130.message, true));
        return;
      }
    if (
      arg560.key === "Enter" &&
      this.tool?.value &&
      this.tool.defaultValue !== void 0
    ) {
      (arg560.preventDefault(), this.value(this.tool.defaultValue));
      return;
    }
    let local1127 = fn40(arg560.key, this.axis);
    if (local1127 !== void 0) {
      (arg560.preventDefault(),
        (this.axis = local1127),
        this.app.viewport.inference.lock(this.axis),
        this.update(arg560));
      return;
    }
    if (arg560.key === "Shift" && this.tool?.base && !this.axis) {
      if (this.tool?.isMeasureMode && !this.hover?.validMeasureTarget) return;
      let local1131 =
        this.hover?.axis ||
        this.hover?.point.clone().sub(this.tool.base).normalize().toArray();
      local1131 && ((this.axis = local1131), (this.shiftAxis = true));
      return;
    }
    if (/^[0-9.\-]$/.test(arg560.key) && this.tool?.value) {
      let local1132 = this.app.ui.measure;
      (local1132.focus(),
        (local1132.value = arg560.key),
        arg560.preventDefault());
    }
  }
  ["value"](arg561) {
    try {
      (this.runtime
        .invoke("value", arg561)
        ?.catch?.((arg562) => this.app.ui.message(arg562.message, true)),
        this.app.ui.measure.blur());
    } catch (local1133) {
      this.app.ui.message(local1133.message, true);
    }
  }
};
function fn42(arg563, arg564, arg565 = null) {
  let local1134 = arg563.clone().sub(arg564);
  return arg565
    ? arg565.clone().multiplyScalar(local1134.dot(arg565))
    : local1134;
}
function fn43(arg566) {
  let local1135 = null,
    local1136 = null,
    local1137 = null,
    local1138 = null,
    fn187 = (arg567, arg568, arg569) => {
      let local1139 = arg567.origin.clone().sub(arg568),
        local1140 = arg567.direction.dot(arg569),
        local1141 = 1 - local1140 * local1140;
      return Math.abs(local1141) < 0.000001
        ? null
        : (arg569.dot(local1139) -
            local1140 * arg567.direction.dot(local1139)) /
            local1141;
    },
    fn188 = () => {
      if (local1136) {
        for (let local1142 of local1136.entries) {
          let local1143 = arg566.viewport.objects.get(local1142.id);
          local1143 &&
            (local1143.position.fromArray(local1142.objPos),
            local1143.updateMatrixWorld(true));
        }
        (arg566.viewport.clearMovePreview(),
          arg566.viewport.moveGizmo?.setActive(null),
          arg566.viewport.moveGizmo?.setDragOffset(null),
          arg566.viewport.clearPreview(),
          (arg566.input.tool.faceSnap = null),
          (arg566.input.tool.snapFeedback = null));
      }
    },
    fn189 = () => {
      (fn188(), (local1136 = null));
    },
    fn190 = (arg570, arg571) => {
      arg566.viewport.setRay(arg570.x, arg570.y);
      let local1144 =
        (arg571?.id ||
          [
            "section",
            "endpoint",
            "midpoint",
            "vertex",
            "edge",
            "face",
            "soft-axis",
          ].includes(arg571?.kind)) &&
        arg571?.point
          ? arg571.point.clone()
          : arg566.viewport.ray.ray.intersectPlane(
              local1135.plane,
              new THREE_13.Vector3(),
            ) || local1135.grab.clone();
      return local1135.grab
        .clone()
        .add(fn42(local1144, local1135.grab, local1135.axis));
    },
    fn191 = (arg572, arg573) => {
      let local1145 = fn190(arg572, arg573);
      if (!local1135.activeSource || !arg566.input.snap)
        return (
          (local1135.coplanarTargetId = null),
          (local1135.preventCommit = false),
          (arg566.input.tool.faceSnap = null),
          (arg566.input.tool.snapFeedback = null),
          local1145
        );
      let local1146 = local1145.clone().sub(local1135.grab),
        local1147 = profilePlacement_c(
          arg566.doc.state,
          local1135.activeSource,
          local1146,
          {
            grab: local1135.grab,
            reference: arg573,
            excludeIds: local1135.ids,
            tolerance:
              arg566.viewport.style?.settings.profileSnapDistance ?? 10,
            axisLock: arg566.input.axis,
            faceSlide: false,
            previousCoplanarTargetId: local1135.coplanarTargetId,
          },
        );
      ((local1135.coplanarTargetId =
        local1147.feedback?.kind === "coplanar"
          ? local1147.feedback.targetId
          : null),
        (local1135.preventCommit = !!local1147.preventCommit),
        (arg566.input.tool.snapFeedback = local1147.feedback || null));
      let local1148 = local1147.delta.clone();
      if (
        !arg573 ||
        ["plane", "grid", "axis", "soft-axis"].includes(arg573.kind)
      ) {
        let local1149 = local1135.activeSource.position;
        for (let local1150 = 0; local1150 < 3; local1150++)
          (arg566.input.axis && Math.abs(arg566.input.axis[local1150]) < 0.5) ||
            (local1147.reason &&
              (local1147.kind === "midpoint" ||
                local1147.kind === "coplanar" ||
                local1147.kind === "aligned" ||
                Math.abs(
                  local1148.getComponent(local1150) -
                    local1146.getComponent(local1150),
                ) > 0.0001)) ||
            local1148.setComponent(
              local1150,
              Math.round(
                (local1149[local1150] + local1148.getComponent(local1150)) * 2,
              ) /
                2 -
                local1149[local1150],
            );
      }
      return (
        (arg566.input.tool.faceSnap = local1147.reason
          ? {
              point:
                local1147.snapPoint || local1135.grab.clone().add(local1148),
              label: local1147.reason,
              marker: !!local1147.snapPoint,
            }
          : null),
        local1135.grab.clone().add(local1148)
      );
    },
    fn192 = () => {
      ((local1135 = null),
        (arg566.input.tool.faceSnap = null),
        (arg566.input.tool.snapFeedback = null),
        arg566.viewport.clearPreview(),
        arg566.ui.hideSelectionRect());
    },
    fn193 = (arg574, arg575) => {
      let local1151 = fn191(arg574, arg575);
      ((local1135.point = local1151),
        (local1135.preview = profilePlacement_g(
          arg566,
          local1135.clipboard,
          local1151,
          local1135.preview,
        )),
        arg566.viewport.previewLine(
          local1135.grab,
          local1151,
          profilePlacement_a(local1151.clone().sub(local1135.grab)),
          {
            preserve: true,
            dashed: true,
          },
        ),
        arg566.ui.setMeasure(local1151.distanceTo(local1135.grab).toFixed(1)));
    };
  return {
    hint: "单击选择 · Shift 多选 · 拖动框选 · Ctrl 拖动复制 · Tab 快速换向 · 双击进入组",
    get base() {
      return local1135?.grab || null;
    },
    get exclude() {
      return local1135?.ids || [];
    },
    get softAxis() {
      return local1135?.active && !arg566.input.axis && arg566.input.snap
        ? local1135.softAxis
        : (local1135 && (local1135.softAxis.axis = null), null);
    },
    key(arg576) {
      if (arg576.key !== "Tab" || local1135?.active) return false;
      let local1152 = [...arg566.doc.selection]
        .map((arg577) =>
          arg566.doc.state.entities.find((arg578) => arg578.id === arg577),
        )
        .filter((arg579) => arg579 && !arg579.locked && !arg579.hidden);
      if (!local1152.length) return false;
      let local1153 = local1152.filter(
        (arg580) =>
          arg566.doc.state.definitions[arg580.componentId]?.kind === "profile",
      );
      if (local1153.length) {
        arg576.preventDefault();
        let local1154 = new Set(local1153.map((arg581) => arg581.id));
        return (
          arg566.doc.transact("型材截面旋转 90°", (arg582) => {
            for (let local1155 of arg582.entities.filter((arg583) =>
              local1154.has(arg583.id),
            ))
              Object.assign(
                local1155,
                modelTransforms_quarterTurnProfileOnAxis(
                  local1155,
                  arg582.definitions[local1155.componentId],
                ),
              );
          }),
          arg566.ui.message(
            "已翻转 " + local1153.length + " 根型材截面 90°（Tab）",
          ),
          true
        );
      }
      if (
        local1152.length === 1 &&
        (local1152[0].type === "panel" || local1152[0].type === "face")
      ) {
        arg576.preventDefault();
        let local1156 = local1152[0],
          local1157 = new THREE_13.Quaternion(...local1156.quaternion),
          local1158 = [
            {
              label: "平放",
              q: new THREE_13.Quaternion(),
            },
            {
              label: "前后立",
              q: new THREE_13.Quaternion().setFromEuler(
                new THREE_13.Euler(Math.PI / 2, 0, 0, "XYZ"),
              ),
            },
            {
              label: "左右立",
              q: new THREE_13.Quaternion().setFromEuler(
                new THREE_13.Euler(Math.PI / 2, 0, Math.PI / 2, "XYZ"),
              ),
            },
          ],
          local1159 = 0,
          local1160 = -1;
        for (let local1164 = 0; local1164 < local1158.length; local1164++) {
          let local1165 = Math.abs(local1157.dot(local1158[local1164].q));
          local1165 > local1160 &&
            ((local1160 = local1165), (local1159 = local1164));
        }
        let local1161 =
            local1158[
              (local1159 + (arg576.shiftKey ? local1158.length - 1 : 1)) %
                local1158.length
            ],
          local1162 = arg566.viewport.objects.get(local1156.id),
          local1163 = (() => {
            if (local1162) {
              let local1166 = new THREE_13.Box3().setFromObject(local1162);
              if (!local1166.isEmpty())
                return local1166.getCenter(new THREE_13.Vector3());
            }
            return new THREE_13.Vector3(...local1156.position);
          })();
        return (
          arg566.doc.transact("切换板材朝向：" + local1161.label, (arg584) => {
            let local1167 = arg584.entities.find(
              (arg585) => arg585.id === local1156.id,
            );
            if (!local1167) return;
            let local1168 = local1161.q
              .clone()
              .multiply(
                new THREE_13.Quaternion(...local1167.quaternion).invert(),
              );
            Object.assign(
              local1167,
              modelTransforms_rotateEntityAroundPoint(
                local1167,
                local1168,
                local1163,
              ),
            );
          }),
          arg566.ui.message("板材已切换为：" + local1161.label + "（Tab）"),
          true
        );
      }
      return false;
    },
    down(arg586, arg587) {
      local1137 = null;
      let local1169 = arg566.input.pointer;
      if (
        !arg587.ctrlKey &&
        !arg587.shiftKey &&
        !arg587.altKey &&
        !arg566.editingBoardId
      ) {
        let local1176 = arg566.viewport.moveGizmoAt(local1169.x, local1169.y);
        if (local1176) {
          let local1177 = [...arg566.doc.selection].filter((arg588) => {
            let local1178 = arg566.doc.state.entities.find(
              (arg589) => arg589.id === arg588,
            );
            return (
              local1178 &&
              !local1178.locked &&
              !local1178.hidden &&
              arg566.viewport.objects.get(arg588)?.visible
            );
          });
          if (local1177.length) {
            arg566.viewport.setRay(local1169.x, local1169.y);
            let local1179 = fn187(
              arg566.viewport.ray.ray,
              local1176.origin,
              local1176.dir,
            );
            if (local1179 !== null) {
              let local1180 = local1177.map((arg590) => {
                  let local1182 = arg566.doc.state.entities.find(
                      (arg591) => arg591.id === arg590,
                    ),
                    local1183 = arg566.viewport.objects.get(arg590);
                  return {
                    id: arg590,
                    basePosition: [...local1182.position],
                    baseEndpoints: local1182.endpoints?.map((arg592) => [
                      ...arg592.point,
                    ]),
                    objPos: local1183.position.toArray(),
                  };
                }),
                local1181 =
                  local1177
                    .map((arg593) =>
                      arg566.doc.state.entities.find(
                        (arg594) => arg594.id === arg593,
                      ),
                    )
                    .find(
                      (arg595) =>
                        arg595 &&
                        arg566.doc.state.definitions[arg595.componentId]
                          ?.kind === "profile",
                    ) || null;
              ((local1136 = {
                axis: local1176.axis,
                dir: local1176.dir,
                origin: local1176.origin,
                startT: local1179,
                ids: local1177,
                entries: local1180,
                activeSource: local1181,
                coplanarTargetId: null,
                stateRef: arg566.doc.state,
                distance: 0,
                lastApplied: null,
                lastPreviewTime: 0,
              }),
                arg566.viewport.moveGizmo?.setActive(local1176.axis),
                arg566.ui.hideSelectionRect());
              return;
            }
          }
        }
      }
      if (!arg587.ctrlKey || arg587.shiftKey) return;
      let local1170 = arg566.viewport.hit(local1169.x, local1169.y),
        local1171 = local1170?.object.userData.entityId;
      if (
        !local1171 ||
        !arg566.doc.selection.has(local1171) ||
        !arg566.doc.selection.size
      )
        return;
      let local1172 = [...arg566.doc.selection],
        local1173 = local1172.map((arg596) =>
          arg566.doc.state.entities.find((arg597) => arg597.id === arg596),
        );
      if (local1173.some((arg598) => !arg598 || arg598.locked || arg598.hidden))
        return;
      let local1174 = local1170.point.clone(),
        local1175 = new THREE_13.Plane().setFromNormalAndCoplanarPoint(
          arg566.viewport.camera.getWorldDirection(new THREE_13.Vector3()),
          local1174,
        );
      local1135 = {
        start: {
          ...local1169,
        },
        grab: local1174,
        plane: local1175,
        axis: arg566.input.axis
          ? new THREE_13.Vector3(...arg566.input.axis).normalize()
          : null,
        ids: local1172,
        stateRef: arg566.doc.state,
        active: false,
        point: local1174,
        activeSource:
          local1173.find(
            (arg599) =>
              arg599.id === local1171 &&
              arg566.doc.state.definitions[arg599.componentId]?.kind ===
                "profile",
          ) || null,
        softAxis: {
          axis: null,
        },
      };
    },
    up(arg600, arg601, arg602, arg603) {
      if (local1136) {
        let local1188 = local1136;
        if (arg566.doc.state !== local1188.stateRef) {
          fn189();
          return;
        }
        let local1189 = local1188.distance;
        if ((fn188(), (local1136 = null), Math.abs(local1189) >= 0.0001)) {
          let local1190 = local1188.dir.clone().multiplyScalar(local1189);
          (arg566.doc.transactEntities("移动对象", (arg604) => {
            for (let local1191 of local1188.entries) {
              let local1192 = arg604.entities.find(
                (arg605) => arg605.id === local1191.id,
              );
              local1192 &&
                ((local1192.position = new THREE_13.Vector3(
                  ...local1191.basePosition,
                )
                  .add(local1190)
                  .toArray()),
                local1191.baseEndpoints &&
                  local1192.endpoints.forEach(
                    (arg606, arg607) =>
                      (arg606.point = new THREE_13.Vector3(
                        ...local1191.baseEndpoints[arg607],
                      )
                        .add(local1190)
                        .toArray()),
                  ));
            }
          }),
            (local1138 = {
              entries: local1188.entries,
              dir: local1188.dir.clone(),
              sign: local1189 < 0 ? -1 : 1,
              axis: local1188.axis,
              stateRef: arg566.doc.state,
              ids: local1188.ids,
            }),
            arg566.ui.setMeasure(local1189.toFixed(1)),
            arg566.ui.message(
              "已沿 " +
                local1188.axis.toUpperCase() +
                " 轴移动 " +
                (local1189 > 0 ? "+" : "") +
                local1189.toFixed(1) +
                " mm（可直接输入数值回车微调）",
            ));
        } else
          ((local1138 = {
            entries: local1188.entries,
            dir: local1188.dir.clone(),
            sign: 1,
            axis: local1188.axis,
            stateRef: arg566.doc.state,
            ids: local1188.ids,
          }),
            arg566.ui.setMeasure(""),
            arg566.ui.message(
              "已锁定 " +
                local1188.axis.toUpperCase() +
                " 轴，直接输入移动距离（mm）回车即可精确移动",
            ));
        return;
      }
      if (local1135?.active) {
        if (arg566.doc.state !== local1135.stateRef)
          throw (fn192(), Error("工程已变化，请重新拖动复制"));
        if (
          ((local1135.point = fn191(arg566.input.pointer, arg600)),
          local1135.preventCommit)
        )
          throw Error(
            arg566.input.tool.faceSnap?.label || "当前贴面轨道没有可放置位置",
          );
        if (local1135.point.distanceTo(local1135.grab) < 0.000001) {
          fn192();
          return;
        }
        let local1193 = local1135.clipboard,
          local1194 = profilePlacement_f(local1193, local1135.point),
          local1195 = local1135.point.clone().sub(local1135.grab).normalize(),
          local1196 = local1194.entities.map((arg608, arg609) => ({
            id: arg608.id,
            basePosition: [...local1193.entities[arg609].position],
            baseEndpoints: local1193.entities[arg609].endpoints?.map(
              (arg610) => [...arg610.point],
            ),
          }));
        (profilePlacement_h(arg566, local1193, local1194, "Ctrl 拖动复制"),
          arg566.doc.select(local1194.entities.map((arg611) => arg611.id)),
          (local1137 = {
            entries: local1196,
            direction: local1195,
            stateRef: arg566.doc.state,
            ids: local1194.entities.map((arg612) => arg612.id),
          }),
          fn192());
        return;
      }
      local1135 = null;
      let { x: local1184, y: local1185 } = arg566.input.pointer,
        local1186 = [];
      if (arg602 > 5 && arg603) {
        let local1197 = {
            minX: Math.min(arg603.x, local1184),
            maxX: Math.max(arg603.x, local1184),
            minY: Math.min(arg603.y, local1185),
            maxY: Math.max(arg603.y, local1185),
          },
          local1198 = local1184 < arg603.x;
        for (let [local1199, local1200] of arg566.viewport.objects)
          local1200.visible &&
            fn39(
              local1200,
              arg566.viewport.camera,
              local1197,
              local1198,
              arg566.viewport.el.clientWidth,
              arg566.viewport.el.clientHeight,
            ) &&
            local1186.push(local1199);
      } else {
        let local1201 = arg566.viewport.hit(local1184, local1185);
        if (((arg566.drawerPartSelection = null), local1201)) {
          local1186 = [local1201.object.userData.entityId];
          let local1202 = local1201.object.userData.partIndex,
            local1203 = arg566.doc.state.entities.find(
              (arg613) => arg613.id === local1186[0],
            ),
            local1204 =
              arg566.doc.state.definitions?.[local1203?.componentId]?.meshData
                ?.parts?.[local1202];
          (local1204?.role === "reference-profile" &&
            (arg566.drawerPartSelection = {
              entityId: local1186[0],
              partIndex: local1202,
            }),
            (local1204?.role !== "reference-profile" ||
              arg566.doc.state.entities.some((arg614) =>
                arg614.railMount?.movingGroupMembers?.includes(local1186[0]),
              )) &&
              !arg601.shiftKey &&
              !arg601.ctrlKey &&
              !arg601.metaKey &&
              !arg601.altKey &&
              !arg566.editingGroup &&
              !arg566.editingBoardId &&
              (arg566.viewport.toggleDoor?.(local1186[0]) ||
                arg566.viewport.toggleDrawer?.(local1186[0])));
        }
      }
      if (arg566.editingGroup)
        local1186 = local1186.filter(
          (arg615) =>
            arg566.doc.state.entities.find((arg616) => arg616.id === arg615)
              ?.groupId === arg566.editingGroup,
        );
      else {
        let local1205 = new Set(
          arg566.doc.state.entities
            .filter((arg617) => local1186.includes(arg617.id) && arg617.groupId)
            .map((arg618) => arg618.groupId),
        );
        local1186 = [
          ...new Set([
            ...local1186,
            ...arg566.doc.state.entities
              .filter(
                (arg619) => !arg619.hidden && local1205.has(arg619.groupId),
              )
              .map((arg620) => arg620.id),
          ]),
        ];
      }
      arg566.editingBoardId &&
        (local1186 = local1186.filter(
          (arg621) => arg621 === arg566.editingBoardId,
        ));
      let local1187 = new Set(
        arg601.shiftKey || arg601.ctrlKey ? [...arg566.doc.selection] : [],
      );
      for (let local1206 of local1186)
        (arg601.ctrlKey && arg601.shiftKey) ||
        (arg601.shiftKey && local1187.has(local1206))
          ? local1187.delete(local1206)
          : local1187.add(local1206);
      (arg566.doc.select([...local1187]),
        arg566.drawerPartSelection &&
          local1187.has(arg566.drawerPartSelection.entityId) &&
          globalThis.document
            ?.querySelector("[data-drawer-selected-profile]")
            ?.scrollIntoView({
              block: "nearest",
            }),
        arg566.ui.hideSelectionRect());
    },
    move(arg622, arg623) {
      if (local1136 && arg566.input.down) {
        if (arg566.doc.state !== local1136.stateRef) {
          fn189();
          return;
        }
        let local1207 = arg566.input.pointer;
        arg566.viewport.setRay(local1207.x, local1207.y);
        let local1208 = fn187(
          arg566.viewport.ray.ray,
          local1136.origin,
          local1136.dir,
        );
        if (local1208 !== null) {
          let local1209 = local1208 - local1136.startT,
            local1210;
          if (local1136.activeSource && arg566.input.snap && !arg623.altKey) {
            let local1213 = local1136.dir.clone().multiplyScalar(local1209),
              local1214 =
                arg566.viewport.style?.settings.profileSnapDistance ?? 10,
              local1215 = profilePlacement_c(
                arg566.doc.state,
                local1136.activeSource,
                local1213,
                {
                  excludeIds: local1136.ids,
                  tolerance: local1214,
                  axisLock: local1136.dir.toArray(),
                  faceSlide: false,
                  previousCoplanarTargetId: local1136.coplanarTargetId,
                },
              );
            ((local1136.coplanarTargetId =
              local1215.feedback?.kind === "coplanar"
                ? local1215.feedback.targetId
                : null),
              (arg566.input.tool.snapFeedback = local1215.feedback || null));
            let local1216 = local1215.delta.dot(local1136.dir);
            if (
              !!local1215.reason &&
              !local1215.preventCommit &&
              (local1215.kind === "midpoint" ||
                local1215.kind === "coplanar" ||
                local1215.kind === "aligned" ||
                Math.abs(local1216 - local1209) > 0.0001)
            )
              ((local1210 = local1216),
                (arg566.input.tool.faceSnap = {
                  point:
                    local1215.snapPoint ||
                    local1136.origin
                      .clone()
                      .addScaledVector(local1136.dir, local1210),
                  label: local1215.reason,
                  marker: !!local1215.snapPoint,
                }));
            else {
              arg566.input.tool.faceSnap = local1215.reason
                ? {
                    point:
                      local1215.snapPoint ||
                      local1136.origin
                        .clone()
                        .addScaledVector(local1136.dir, local1209),
                    label: local1215.reason,
                    marker: !!local1215.snapPoint,
                  }
                : null;
              let local1217 = new THREE_13.Vector3(
                ...local1136.activeSource.position,
              ).dot(local1136.dir);
              local1210 =
                Math.round((local1217 + local1209) * 2) / 2 - local1217;
            }
          } else {
            ((arg566.input.tool.faceSnap = null),
              (arg566.input.tool.snapFeedback = null));
            let local1218 = local1136.entries[0]
              ? new THREE_13.Vector3(...local1136.entries[0].basePosition).dot(
                  local1136.dir,
                )
              : 0;
            local1210 = arg623.altKey
              ? Math.round(local1209 * 10) / 10
              : Math.round((local1218 + local1209) * 2) / 2 - local1218;
          }
          if (
            local1136.lastApplied !== null &&
            Math.abs(local1210 - local1136.lastApplied) < 0.000001
          )
            return;
          ((local1136.distance = local1210),
            (local1136.lastApplied = local1210));
          let local1211 = local1136.dir.clone().multiplyScalar(local1210);
          for (let local1219 of local1136.entries) {
            let local1220 = arg566.viewport.objects.get(local1219.id);
            local1220 &&
              (local1220.position.fromArray(local1219.objPos).add(local1211),
              local1220.updateMatrixWorld(true));
          }
          arg566.viewport.moveGizmo?.setDragOffset(local1211);
          for (let local1221 of arg566.viewport.selectionBoxes || [])
            local1221.update();
          let local1212 = performance.now();
          (local1212 - local1136.lastPreviewTime >= 40 &&
            ((local1136.lastPreviewTime = local1212),
            arg566.viewport.previewMove(local1136.ids, local1211),
            arg566.viewport.previewLine(
              local1136.origin,
              local1136.origin.clone().add(local1211),
              profilePlacement_a(local1211),
              {
                preserve: false,
                dashed: true,
              },
            )),
            arg566.ui.setMeasure(local1210.toFixed(1)));
        }
        return;
      }
      if (local1135 && arg566.input.down) {
        if (arg566.doc.state !== local1135.stateRef) {
          fn192();
          return;
        }
        let local1222 = arg566.input.pointer;
        if (
          (!local1135.active &&
            Math.hypot(
              local1222.x - local1135.start.x,
              local1222.y - local1135.start.y,
            ) > 5 &&
            ((local1135.active = true),
            (local1135.clipboard = profilePlacement_e(
              arg566.doc.state,
              local1135.ids,
              local1135.grab.toArray(),
            )),
            arg566.ui.hideSelectionRect()),
          local1135.active)
        ) {
          fn193(local1222, arg622);
          return;
        }
      }
      if (!arg566.input.down) {
        let local1223 = arg566.input.pointer,
          local1224 = arg566.viewport.moveGizmoAt(local1223.x, local1223.y);
        arg566.viewport.setMoveGizmoHover(local1224?.axis || null);
        return;
      }
      arg566.input.down &&
        arg623.buttons & 1 &&
        arg566.ui.selectionRect(arg566.input.down, arg566.input.pointer);
    },
    value(arg624) {
      let local1225 = String(arg624 || "").trim(),
        local1226 = /^[+-]/.test(local1225);
      if (local1136 && arg566.doc.state === local1136.stateRef) {
        let local1229 = local1136,
          local1230 = numberValidation_parseOffsetMm(local1225),
          local1231 = local1229.distance < -0.0001 ? -1 : 1,
          local1232 = local1226 ? local1230 : local1230 * local1231,
          local1233 = local1229.dir.clone().multiplyScalar(local1232);
        (fn188(),
          (local1136 = null),
          arg566.doc.transactEntities("移动对象", (arg625) => {
            for (let local1234 of local1229.entries) {
              let local1235 = arg625.entities.find(
                (arg626) => arg626.id === local1234.id,
              );
              if (!local1235) throw Error("移动对象已不存在");
              ((local1235.position = new THREE_13.Vector3(
                ...local1234.basePosition,
              )
                .add(local1233)
                .toArray()),
                local1234.baseEndpoints &&
                  local1235.endpoints.forEach(
                    (arg627, arg628) =>
                      (arg627.point = new THREE_13.Vector3(
                        ...local1234.baseEndpoints[arg628],
                      )
                        .add(local1233)
                        .toArray()),
                  ));
            }
          }),
          (local1138 = {
            entries: local1229.entries,
            dir: local1229.dir.clone(),
            sign: local1232 < 0 ? -1 : 1,
            axis: local1229.axis,
            stateRef: arg566.doc.state,
            ids: local1229.ids,
          }),
          arg566.ui.setMeasure(local1232.toFixed(1)),
          arg566.ui.message(
            "已沿 " +
              local1229.axis.toUpperCase() +
              " 轴移动 " +
              (local1232 > 0 ? "+" : "") +
              local1232.toFixed(1) +
              " mm",
          ));
        return;
      }
      if (
        local1138 &&
        arg566.doc.state === local1138.stateRef &&
        !local1138.ids.some((arg629) => !arg566.doc.selection.has(arg629)) &&
        arg566.doc.selection.size === local1138.ids.length
      ) {
        let local1236 = numberValidation_parseOffsetMm(local1225),
          local1237 = local1226 ? local1236 : local1236 * (local1138.sign || 1),
          local1238 = local1138.dir.clone().multiplyScalar(local1237);
        (arg566.doc.transactEntities("修正移动距离", (arg630) => {
          for (let local1239 of local1138.entries) {
            let local1240 = arg630.entities.find(
              (arg631) => arg631.id === local1239.id,
            );
            if (!local1240) throw Error("移动对象已不存在");
            ((local1240.position = new THREE_13.Vector3(
              ...local1239.basePosition,
            )
              .add(local1238)
              .toArray()),
              local1239.baseEndpoints &&
                local1240.endpoints.forEach(
                  (arg632, arg633) =>
                    (arg632.point = new THREE_13.Vector3(
                      ...local1239.baseEndpoints[arg633],
                    )
                      .add(local1238)
                      .toArray()),
                ));
          }
        }),
          (local1138.stateRef = arg566.doc.state),
          arg566.ui.setMeasure(local1237.toFixed(1)),
          arg566.ui.message(
            "已沿 " +
              (local1138.axis || "").toUpperCase() +
              " 轴移动到 " +
              (local1237 > 0 ? "+" : "") +
              local1237.toFixed(1) +
              " mm",
          ));
        return;
      }
      if (
        !local1137 ||
        arg566.doc.state !== local1137.stateRef ||
        local1137.ids.some((arg634) => !arg566.doc.selection.has(arg634)) ||
        arg566.doc.selection.size !== local1137.ids.length
      )
        throw (
          (local1137 = null),
          Error("请先拖动坐标轴或 Ctrl 拖动复制，再输入精确距离")
        );
      let local1227 = numberValidation_parseOffsetMm(arg624),
        local1228 = local1137.direction.clone().multiplyScalar(local1227);
      (arg566.doc.transactEntities("修正复制距离", (arg635) => {
        for (let local1241 of local1137.entries) {
          let local1242 = arg635.entities.find(
            (arg636) => arg636.id === local1241.id,
          );
          if (!local1242) throw Error("复制对象已不存在");
          ((local1242.position = new THREE_13.Vector3(...local1241.basePosition)
            .add(local1228)
            .toArray()),
            local1241.baseEndpoints &&
              local1242.endpoints.forEach(
                (arg637, arg638) =>
                  (arg637.point = new THREE_13.Vector3(
                    ...local1241.baseEndpoints[arg638],
                  )
                    .add(local1228)
                    .toArray()),
              ));
        }
      }),
        (local1137.stateRef = arg566.doc.state),
        arg566.ui.setMeasure(local1227.toFixed(1)));
    },
    gestureAborted() {
      (fn192(), fn189());
    },
    cancel() {
      (fn192(), fn189(), (local1137 = null), (local1138 = null));
    },
  };
}
function fn44(arg639) {
  let local1243 = document.querySelector("#app"),
    local1244 = document.activeElement;
  local1243.inert = true;
  let local1245 = appLogger_m("section", {
      id: "recent-projects",
      "aria-label": "最近工程",
    }),
    local1246 = appLogger_m("p", {
      class: "recent-status",
      role: "status",
      text: "正在读取最近工程…",
    }),
    local1247 = appLogger_m("div", {
      class: "recent-grid",
    }),
    fn194 = () => {
      for (let local1258 of local1245.querySelectorAll("img[data-object-url]"))
        URL.revokeObjectURL(local1258.dataset.objectUrl);
      (local1245.remove(),
        (local1243.inert = false),
        arg639.doc?.state?.name &&
          (document.title =
            arg639.doc.state.name +
            (arg639.projectExtension || ".YJL") +
            (arg639.doc.dirty ? " *" : "") +
            " · " +
            (document.documentElement.dataset.workbenchTitle ||
              "峻晨木业Studio")),
        local1244?.isConnected && local1244.focus());
    },
    fn195 = async (arg640, arg641 = {}) => {
      (await arg639.command(arg640, arg641)) && fn194();
    },
    fn196 = async () => {
      (await arg639.command("new")) && fn194();
    },
    local1248 = appLogger_m(
      "div",
      {
        class: "recent-brand",
      },
      appLogger_m("img", {
        class: "recent-brand-logo",
        src: "/assets/icons/junchen-studio.png",
        alt: "峻晨木业",
      }),
      appLogger_m("span", {
        class: "recent-brand-name",
        text: "峻晨木业",
      }),
    ),
    local1249 = appLogger_m("button", {
      type: "button",
      class: "recent-nav-item is-active",
      text: "最近工程",
    }),
    local1250 = appLogger_m("button", {
      type: "button",
      class: "recent-nav-item recent-account",
      text: "个人中心",
      onclick: async () => {
        await arg639.command("account");
      },
    }),
    local1251 = appLogger_m(
      "nav",
      {
        class: "recent-nav",
        "aria-label": "启动导航",
      },
      local1249,
      local1250,
    ),
    local1252 = document.documentElement?.dataset?.workbenchTitle?.includes(
      "本地测试",
    )
      ? "本地测试版 · mm"
      : "峻晨木业Studio · mm",
    local1253 = appLogger_m(
      "aside",
      {
        class: "recent-rail",
      },
      local1248,
      local1251,
      appLogger_m("div", {
        class: "recent-rail-spacer",
      }),
      appLogger_m(
        "div",
        {
          class: "recent-rail-footer",
        },
        appLogger_m("span", {
          class: "recent-version-text",
          text: local1252,
        }),
      ),
    ),
    local1254 = appLogger_m("button", {
      type: "button",
      class: "recent-new",
      text: "新建工程",
      onclick: fn196,
    }),
    local1255 = appLogger_m("button", {
      type: "button",
      class: "recent-open",
      text: "打开文件",
      onclick: () => fn195("open"),
    }),
    local1256 = appLogger_m(
      "header",
      {
        class: "recent-header",
      },
      appLogger_m("h1", {
        text: "最近工程",
      }),
      appLogger_m(
        "div",
        {
          class: "recent-actions",
        },
        local1254,
        local1255,
      ),
    ),
    local1257 = appLogger_m(
      "div",
      {
        class: "recent-content",
      },
      local1256,
      local1246,
      local1247,
    );
  (local1245.append(
    appLogger_m(
      "div",
      {
        class: "recent-shell",
      },
      local1253,
      local1257,
    ),
  ),
    document.body.append(local1245),
    document.querySelector("#recent-boot")?.remove(),
    local1254.focus());
  let fn197 = async () => {
    local1246.textContent = "正在读取最近工程…";
    let local1259 = appLogger_m("img", {
        src: "/assets/examples/basic-frame.png",
        alt: "方形框架真实模型预览",
        onerror: (arg642) => {
          ((arg642.target.onerror = null),
            (arg642.target.src =
              "/assets/tool-icons/precision/component-project.svg"));
        },
      }),
      local1260 = appLogger_m(
        "button",
        {
          type: "button",
          class: "recent-card recent-sample",
          title: "本地示例 · 方形框架",
          "aria-label": "打开方形框架示例，12 根可编辑型材",
          onclick: () => fn195("open-example"),
        },
        appLogger_m(
          "span",
          {
            class: "recent-media",
          },
          local1259,
        ),
        appLogger_m(
          "span",
          {
            class: "recent-card-body",
          },
          appLogger_m("span", {
            class: "recent-card-name",
            text: "方形框架示例",
          }),
          appLogger_m("span", {
            class: "recent-card-date",
            text: "示例 · 12 根可编辑型材",
          }),
        ),
      ),
      local1261 = Array.from(
        {
          length: 5,
        },
        () =>
          appLogger_m("span", {
            class: "recent-empty-slot",
            "aria-hidden": "true",
          }),
      );
    local1247.replaceChildren(local1260, ...local1261);
    try {
      let local1262 = await window.desktop.recentProjects();
      if (
        !local1245.isConnected ||
        ((local1246.textContent = ""), !local1262.length)
      )
        return;
      local1247.replaceChildren(local1260);
      for (let local1263 of local1262) {
        let local1264 = appLogger_m(
            "span",
            {
              class: "recent-media",
            },
            appLogger_m("img", {
              class: "recent-placeholder",
              src: "/assets/tool-icons/precision/component-project.svg",
              alt: "",
            }),
          ),
          local1265 = new Date(local1263.usedAt).toLocaleString("zh-CN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          }),
          local1266 = appLogger_m(
            "button",
            {
              type: "button",
              class: "recent-card",
              title:
                local1263.directory +
                "\\" +
                local1263.name +
                local1263.extension,
              "aria-label":
                "打开 " + local1263.name + "，上次打开 " + local1265,
              onclick: () =>
                fn195("open", {
                  recentId: local1263.id,
                }),
            },
            local1264,
            appLogger_m(
              "span",
              {
                class: "recent-card-body",
              },
              appLogger_m("span", {
                class: "recent-card-name",
                text: local1263.name,
              }),
              appLogger_m("span", {
                class: "recent-card-date",
                text: local1265,
              }),
            ),
          );
        (local1247.append(local1266),
          window.desktop
            .recentProjectThumbnail(local1263.id)
            .then((arg643) => {
              if (!local1266.isConnected || !arg643?.bytes) return;
              let local1267 = URL.createObjectURL(
                  new Blob([arg643.bytes], {
                    type: "image/png",
                  }),
                ),
                local1268 = appLogger_m("img", {
                  src: local1267,
                  alt: "",
                  loading: "lazy",
                  "data-object-url": local1267,
                });
              local1264.replaceChildren(local1268);
            })
            .catch(() => {}));
      }
      local1247.append(
        ...local1261.slice(0, Math.max(0, 5 - local1262.length)),
      );
    } catch (local1269) {
      local1246.replaceChildren(
        document.createTextNode("最近工程读取失败：" + local1269.message + " "),
        appLogger_m("button", {
          type: "button",
          text: "重试",
          onclick: fn197,
        }),
      );
    }
  };
  return (fn197(), fn194);
}
var value14 = [
  {
    id: "木作",
    short: "木作",
    title: "木作（海洋板 15 色）",
    bg:
      'url("data:' +
      materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.mime +
      ";base64," +
      materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.data +
      '") center / cover',
  },
  {
    id: "铝型材",
    short: "铝材",
    title: "铝型材材质",
    bg: "linear-gradient(135deg,#e2e8f0 0%,#94a3b8 55%,#cbd5e1 100%)",
  },
  {
    id: "亚克力",
    short: "亚克",
    title: "亚克力材质（透明 / 长虹 / 彩色）",
    bg: "repeating-linear-gradient(90deg,#e0f2fe 0 3px,#93c5fd 4px,#fff 5px,#e0f2fe 6px)",
  },
  {
    id: "玻璃",
    short: "玻璃",
    title: "玻璃材质",
    bg: "linear-gradient(135deg,#e0f7fa 0%,#bae6fd 50%,#f0f9ff 100%)",
  },
  {
    id: "颜色",
    short: "颜色",
    title: "自定义颜色与不透明度",
    bg: "conic-gradient(#ef4444,#f59e0b,#10b981,#3b82f6,#8b5cf6,#ef4444)",
  },
  {
    id: "其他 / 自定义",
    short: "自定",
    title: "其他 / 自定义材质",
    bg: "linear-gradient(135deg,#f1f5f9 0%,#cbd5e1 100%)",
  },
];
function fn45(arg644) {
  let local1270 = document.querySelector("#material-rail"),
    local1271 = document.querySelector("#material-drawer");
  if (!local1270 || !local1271) return null;
  let local1272 = false,
    local1273 = false,
    local1274 = "木作",
    local1275 = new Set(),
    fn198 = () => {
      for (let local1280 of local1275)
        try {
          local1280(local1274);
        } catch {}
    },
    fn199 = (arg645) => {
      ((local1272 = !!arg645),
        local1272 && local1273 && fn200(false),
        (local1271.hidden = !local1272),
        local1270.classList.toggle("is-drawer-open", local1272),
        local1277.setAttribute("aria-expanded", String(local1272)),
        fn201());
    },
    local1276 = appLogger_m(
      "button",
      {
        type: "button",
        class: "material-rail-restore",
        title: "展开左侧快捷材质栏",
        "aria-label": "展开左侧快捷材质栏",
        hidden: "",
        onclick: () => fn200(false),
      },
      appLogger_m("span", {
        text: "材",
      }),
      appLogger_m("span", {
        class: "material-rail-restore-arrow",
        text: "›",
      }),
    );
  document.querySelector("#viewport")?.append(local1276);
  let fn200 = (arg646) => {
      ((local1273 = !!arg646),
        local1273 && fn199(false),
        (local1270.hidden = local1273),
        (local1276.hidden = !local1273),
        arg644.viewport?.resize?.());
    },
    local1277 = appLogger_m(
      "button",
      {
        type: "button",
        class: "material-rail-toggle",
        title: "展开 / 收起材质库",
        "aria-label": "展开或收起材质库",
        "aria-expanded": "false",
        onclick: () => fn199(!local1272),
      },
      appLogger_m("span", {
        class: "material-rail-glyph",
        text: "材",
      }),
      appLogger_m("span", {
        class: "material-rail-label",
        text: "材质",
      }),
    ),
    local1278 = appLogger_m("div", {
      class: "material-rail-swatches",
      role: "group",
      "aria-label": "材质大类快捷入口",
    }),
    local1279 = appLogger_m("button", {
      type: "button",
      class: "material-rail-minimize",
      title: "最小化隐藏材质栏",
      "aria-label": "最小化隐藏材质栏",
      text: "‹",
      onclick: () => fn200(true),
    }),
    fn201 = () => {
      local1278.replaceChildren();
      for (let local1281 of value14) {
        let local1282 = appLogger_m("span", {
            class: "material-rail-chip",
            style:
              "background:" +
              local1281.bg +
              ";width:22px;height:18px;border-radius:3px;border:1px solid rgba(15,23,42,.16);display:block;margin:0 auto 2px;",
          }),
          local1283 = appLogger_m("span", {
            text: local1281.short,
            style:
              "display:block;font-size:10px;line-height:1.1;color:inherit;",
          }),
          local1284 = local1272 && local1274 === local1281.id,
          local1285 = appLogger_m(
            "button",
            {
              type: "button",
              class: "material-rail-swatch" + (local1284 ? " active" : ""),
              style:
                "display:flex;flex-direction:column;align-items:center;justify-content:center;width:36px;height:40px;padding:3px 2px;gap:1px;",
              title: local1281.title,
              "aria-label": local1281.title,
              "aria-pressed": String(local1284),
              onclick: () => {
                if (local1272 && local1274 === local1281.id) {
                  fn199(false);
                  return;
                }
                ((local1274 = local1281.id), fn199(true), fn198());
              },
            },
            local1282,
            local1283,
          );
        local1278.append(local1285);
      }
    };
  return (
    local1270.replaceChildren(local1277, local1278, local1279),
    document.addEventListener("pointerdown", (arg647) => {
      local1272 &&
        (local1271.contains(arg647.target) ||
          local1270.contains(arg647.target) ||
          (arg644.input?.toolId === "paint" &&
            arg647.target?.closest?.("#viewport")) ||
          fn199(false));
    }),
    fn201(),
    {
      open: (arg648) => {
        (arg648 && ((local1274 = arg648), fn198()), fn199(true));
      },
      close: () => fn199(false),
      toggle: () => fn199(!local1272),
      isOpen: () => local1272,
      activeCategory: () => local1274,
      setCategory: (arg649) => {
        ((local1274 = arg649), fn198(), fn201());
      },
      onCategory: (arg650) => (
        local1275.add(arg650),
        () => local1275.delete(arg650)
      ),
      refresh: fn201,
    }
  );
}
import * as THREE_15 from "three";
function fn46(arg651) {
  let local1286 = new THREE_15.Vector3(1.1, -1.2, 2.2);
  try {
    let local1287 = geometryCore_i(arg651),
      fn202 = (arg652, arg653) => {
        let local1291 = arg652 + ":" + arg653;
        return local1287.planes[local1291] && local1287[local1291].length === 0
          ? 1
          : 0;
      },
      local1288 = [
        [1, -1],
        [1, 1],
        [-1, -1],
        [-1, 1],
      ],
      [local1289, local1290] = local1288.reduce((arg654, arg655) =>
        fn202(0, arg655[0]) + fn202(1, arg655[1]) >
        fn202(0, arg654[0]) + fn202(1, arg654[1])
          ? arg655
          : arg654,
      );
    ((local1286.x *= local1289),
      (local1286.y = Math.abs(local1286.y) * local1290));
  } catch {}
  return local1286;
}
var value15, value16;
function fn47(
  arg656,
  {
    materialsByPart: arg657 = [],
    presentation: arg658 = null,
    hardwareHeight: arg659 = 384,
    slideDetail: arg660 = false,
  } = {},
) {
  let local1292 = arg656?.meshData;
  if (!local1292?.parts?.length) throw Error("组件模型尚未加载");
  value15 ||
    ((value16 = document.createElement("canvas")),
    (value15 = new THREE_15.WebGLRenderer({
      canvas: value16,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })));
  let local1293 = value16,
    local1294 = value15,
    local1295 = new THREE_15.Scene(),
    local1296 = new THREE_15.Group(),
    local1297 = [],
    local1298 = [],
    local1299 = arg658 === "hardware",
    local1300 = local1299 && arg656.endCapSpec?.material !== "acrylic",
    local1301 = arg658 === "profile-natural",
    local1302 =
      local1299 && local1292.parts.some((arg661) => arg661.role === "slide"),
    local1303 = local1299 && arg656.hardwareOrientation === "head-up";
  try {
    (local1294.setSize(local1299 ? 512 : 144, local1299 ? arg659 : 144, false),
      local1294.setPixelRatio(1),
      local1294.setClearColor(
        local1299 ? 15331572 : 16777215,
        local1299 ? 1 : 0,
      ),
      (local1294.outputColorSpace = THREE_15.SRGBColorSpace),
      local1294.setScissorTest(false),
      local1294.setViewport(
        0,
        0,
        local1299 ? 512 : 144,
        local1299 ? arg659 : 144,
      ));
    for (let [local1314, local1315] of local1292.parts.entries()) {
      let local1316 =
          arg656.kind === "profile" &&
          local1315.normals?.length !== local1315.positions.length
            ? meshSlicing_splitProfileEndFaceVertices(
                local1315,
                local1292.baseLength,
              )
            : local1315,
        local1317 = new THREE_15.BufferGeometry();
      (local1317.setAttribute(
        "position",
        new THREE_15.Float32BufferAttribute(local1316.positions, 3),
      ),
        local1317.setIndex(local1316.indices),
        local1317.computeVertexNormals());
      let local1318 = local1314 === 0,
        local1319 =
          arg656.partMaterials?.[String(local1314)] || arg656.materialId,
        local1320 =
          arg657[local1314] ||
          (arg656.localFloorSpec?.type === "foot" &&
          local1319 === "steel-polished"
            ? materialAssets_BUILTIN_MATERIALS["local-floor-foot-silver"]
            : arg656.resources?.materials?.[local1319] ||
              materialAssets_BUILTIN_MATERIALS[local1319]),
        local1321 =
          arg658 === "board" &&
          (local1319 === "marine-plywood" ||
            local1320?.id === "marine-plywood" ||
            local1320?.baseMaterialId === "marine-plywood"),
        local1322 = local1300
          ? /rubber|plastic/i.test(local1316.material || "")
            ? {
                color: "#4c5660",
                metalness: 0.05,
                roughness: 0.82,
                opacity: 1,
              }
            : {
                color: "#aab4bb",
                metalness: 0.18,
                roughness: 0.76,
                opacity: 1,
              }
          : local1301
            ? {
                color: "#c8c8c8",
                metalness: 0.52,
                roughness: 0.4,
                opacity: 1,
              }
            : arg658 === "profile"
              ? {
                  color: "#56636d",
                  metalness: 0.32,
                  roughness: 0.58,
                  opacity: 1,
                }
              : local1321
                ? {
                    color:
                      local1320?.color && !/^#f{6}$/i.test(local1320.color)
                        ? local1320.color
                        : "#b88e61",
                    metalness: 0,
                    roughness: 0.88,
                    opacity: 1,
                  }
                : local1320,
        local1323 = new THREE_15.MeshStandardMaterial({
          color: local1322?.color ?? (local1318 ? 12109518 : 6911360),
          metalness: local1322?.metalness ?? (local1318 ? 0.65 : 0.72),
          roughness: local1322?.roughness ?? (local1318 ? 0.34 : 0.3),
          opacity: local1322?.opacity ?? 1,
          transparent: (local1322?.opacity ?? 1) < 1,
          side: THREE_15.DoubleSide,
        }),
        local1324 = new THREE_15.Mesh(local1317, local1323);
      ((local1324.userData.drawerStage = local1316.drawerStage),
        local1296.add(local1324),
        local1297.push(local1317),
        local1298.push(local1323));
    }
    if (
      ((arg656.localFloorSku || local1303) && (local1296.rotation.x = Math.PI),
      local1302)
    ) {
      for (let local1325 of local1296.children)
        ((local1325.position.y = arg660
          ? 0
          : {
              cabinet: 0,
              intermediate: 35,
              drawer: 70,
            }[local1325.userData.drawerStage] || 0),
          (local1325.position.z =
            (arg660 &&
              {
                cabinet: 0,
                intermediate: 55,
                drawer: 110,
              }[local1325.userData.drawerStage]) ||
            0));
    }
    (local1295.add(local1296),
      local1295.add(
        new THREE_15.AmbientLight(16777215, local1299 ? 0.95 : 1.25),
      ));
    let local1304 = new THREE_15.DirectionalLight(
      16777215,
      local1299 ? 2.7 : 2.4,
    );
    (local1304.position.set(5, -7, 9), local1295.add(local1304));
    let local1305 = new THREE_15.DirectionalLight(
      local1301 ? 16777215 : 12970239,
      local1299 ? 1.35 : 1.1,
    );
    (local1305.position.set(-6, 4, 5), local1295.add(local1305));
    let local1306 = new THREE_15.Box3().setFromObject(local1296),
      local1307 = local1306.getSize(new THREE_15.Vector3()),
      local1308 = local1306.getCenter(new THREE_15.Vector3()),
      local1309 = Math.max(local1307.x, local1307.y, local1307.z, 1),
      local1310 = local1299 ? 512 / arg659 : 1,
      local1311 = local1302
        ? arg660
          ? 100
          : (local1309 / (2 * local1310)) * 1.18
        : local1309 * (local1299 ? 0.67 : 0.82),
      local1312 = new THREE_15.OrthographicCamera(
        -local1311 * local1310,
        local1311 * local1310,
        local1311,
        -local1311,
        0.01,
        local1309 * 12,
      ),
      local1313 = (
        arg658 === "profile"
          ? fn46(arg656)
          : local1302
            ? new THREE_15.Vector3(2.5, -0.65, 1.3)
            : new THREE_15.Vector3(1.3, -1.6, 1.2)
      ).normalize();
    return (
      local1312.up.set(0, 0, 1),
      arg660 && (local1308.y = local1292.parts[0].nominalLength * 0.58),
      local1312.position
        .copy(local1308)
        .addScaledVector(local1313, local1309 * 3),
      local1312.lookAt(local1308),
      local1312.updateProjectionMatrix(),
      local1294.render(local1295, local1312),
      local1293.toDataURL("image/png")
    );
  } finally {
    for (let local1326 of local1297) local1326.dispose();
    for (let local1327 of local1298) local1327.dispose();
  }
}
var fn48 = (arg662, arg663) =>
  arg663 === "slider"
    ? arg662.kind === "slider-connector"
    : arg663 === "corner"
      ? arg662.kind === "corner-bracket"
      : arg663 === "angle-bracket"
        ? arg662.kind === "angle-bracket"
        : arg663 === "slot-angle"
          ? arg662.kind === "slot-angle"
          : arg663 === "flat-plate"
            ? arg662.kind === "flat-plate"
            : arg663 === "machining"
              ? arg662.purpose === "machining-plan" &&
                arg662.kind !== "three-way-joint"
              : false;
function fn49(arg664, arg665 = [], arg666 = false) {
  if (arg666)
    return new Set(
      arg664.entities
        .filter(
          (arg667) =>
            arg664.definitions[arg667.componentId]?.kind === "profile",
        )
        .map((arg668) => arg668.id),
    );
  let local1328 = new Set(arg665),
    local1329 = new Set(
      arg664.entities
        .filter(
          (arg669) =>
            local1328.has(arg669.id) &&
            arg664.definitions[arg669.componentId]?.kind === "profile",
        )
        .map((arg670) => arg670.id),
    );
  for (let local1330 of arg664.connections || [])
    if (
      (local1330.connectorEntityIds || []).some((arg671) =>
        local1328.has(arg671),
      )
    ) {
      for (let local1331 of local1330.profileIds || [
        local1330.srcEntityId,
        local1330.dstEntityId,
      ])
        local1329.add(local1331);
    }
  return local1329;
}
function fn50(
  arg672,
  arg673,
  arg674 = [],
  { wholeProject: arg675 = false } = {},
) {
  if (
    ![
      "slider",
      "corner",
      "angle-bracket",
      "slot-angle",
      "flat-plate",
      "machining",
    ].includes(arg673)
  )
    throw Error("未知自动连接方式");
  let local1332 = fn49(arg672, arg674, arg675),
    local1333 = new Map(
      (arg672.assemblyNodes || []).map((arg676) => [arg676.id, arg676]),
    ),
    local1334 = (arg672.connections || []).filter((arg677) =>
      fn48(arg677, arg673),
    ),
    local1335 = local1334.filter((arg678) =>
      (arg678.profileIds || [arg678.srcEntityId, arg678.dstEntityId]).every(
        (arg679) => local1332.has(arg679),
      ),
    ),
    local1336 = new Set(local1335.map((arg680) => arg680.id)),
    local1337 = [];
  !local1332.size &&
    !arg675 &&
    local1337.push("请先选择接头两侧型材，或显式选择整个工程");
  for (let local1341 of local1335)
    if (local1341.assemblyNodeId) {
      let local1342 = local1333.get(local1341.assemblyNodeId);
      if (!local1342) throw Error("连接所属装配节点缺失");
      if (
        local1342.kind === "opposed-stud" &&
        !local1342.profileIds.every((arg681) => local1332.has(arg681))
      )
        (local1336.delete(local1341.id),
          local1337.push("对向共轴连接需要同时选择完整三根型材"));
      else
        for (let local1343 of local1342.memberConnectionIds) {
          let local1344 = arg672.connections.find(
            (arg682) => arg682.id === local1343,
          );
          if (!local1344 || !fn48(local1344, arg673))
            throw Error("装配节点混有其他连接方式，无法部分移除");
          local1336.add(local1343);
        }
    }
  for (let local1345 of local1333.values())
    if (
      local1345.memberConnectionIds.some((arg683) => local1336.has(arg683)) &&
      !local1345.memberConnectionIds.every((arg684) => local1336.has(arg684))
    )
      throw Error("选中范围只包含装配节点的一部分，请选中完整节点");
  let local1338 = local1334.filter((arg685) => local1336.has(arg685.id)),
    local1339 = new Set(),
    local1340 = new Map(arg672.entities.map((arg686) => [arg686.id, arg686]));
  for (let local1346 of local1338) {
    for (let local1347 of local1346.profileIds || [
      local1346.srcEntityId,
      local1346.dstEntityId,
    ])
      if (local1340.get(local1347)?.locked)
        throw Error("相关型材已锁定，请先解锁");
    for (let local1348 of local1346.connectorEntityIds || []) {
      let local1349 = local1340.get(local1348);
      if (
        !local1349 ||
        local1349.connectionId !== local1346.id ||
        local1339.has(local1348)
      )
        throw Error("连接零件归属不完整，无法安全移除");
      if (local1349.locked) throw Error("连接零件已锁定，请先解锁");
      local1339.add(local1348);
    }
    if (
      arg672.entities.some(
        (arg687) =>
          arg687.connectionId === local1346.id && !local1339.has(arg687.id),
      )
    )
      throw Error("连接记录存在未登记的所属零件，无法安全移除");
  }
  return {
    method: arg673,
    source: arg672,
    recordIds: [...local1336],
    ownedEntityIds: [...local1339],
    nodeIds: [...local1333.values()]
      .filter((arg688) =>
        arg688.memberConnectionIds.every((arg689) => local1336.has(arg689)),
      )
      .map((arg690) => arg690.id),
    profiles: [...local1332],
    issues: local1337,
  };
}
function fn51(arg691, arg692) {
  if (arg691.state !== arg692.source)
    throw Error("工程已变化，请重新核对自动连接范围");
  if (arg692.issues.length) throw Error(arg692.issues.join("；"));
  if (!arg692.recordIds.length) return 0;
  let local1350 = new Set(arg692.recordIds),
    local1351 = new Set(arg692.ownedEntityIds),
    local1352 = new Set(arg692.nodeIds);
  return (
    arg691.transact(
      arg692.method === "slider"
        ? "关闭滑块自动连接"
        : arg692.method === "corner"
          ? "关闭角码自动连接"
          : arg692.method === "slot-angle"
            ? "关闭内置角槽连接"
            : arg692.method === "flat-plate"
              ? "关闭外置连接板连接"
              : "关闭打孔攻丝自动连接",
      (arg693) => {
        ((arg693.connections = arg693.connections.filter(
          (arg694) => !local1350.has(arg694.id),
        )),
          (arg693.entities = dimensionGeometry_g(
            arg693.entities.filter((arg695) => !local1351.has(arg695.id)),
            local1351,
          )),
          (arg693.assemblyNodes = arg693.assemblyNodes.filter(
            (arg696) => !local1352.has(arg696.id),
          )));
      },
    ),
    local1350.size
  );
}
var Class11 = class {
  constructor(arg697) {
    ((this.app = arg697),
      (this.el = document.querySelector("#library")),
      (this.category = "PROFILE"),
      (this.group = null),
      (this.query = ""),
      (this.chooseGeneration = 0),
      (this.thumbnailCache = new Map()),
      (this.thumbnailPending = new Map()),
      (this.dragState = {}),
      (this.autoScope = "selection"),
      arg697.doc.on("selection", () => {
        !this.el.hidden &&
          this.category === "FASTENERS" &&
          this.renderAutoCards();
      }));
  }
  ["open"](arg698 = "PROFILE", { freeDirection: arg699 = false } = {}) {
    if (this.app.boardMode?.active) throw Error("请先退出板材面添加模式");
    (this.chooseGeneration++,
      (this.category = arg698),
      (this.freeDirection = arg699),
      (this.group =
        arg698 === "PROFILE"
          ? this.app.catalog.items.find(
              (arg700) =>
                arg700.id === this.app.doc.state.projectSelections?.profileId,
            )?.groupId ||
            this.app.catalog.items.find(
              (arg701) => arg701.abstractId === "PROF30-PUBLIC-3030L",
            )?.groupId ||
            this.app.catalog.items.find(
              (arg702) => arg702.abstractId === "PROF30-3030L",
            )?.groupId
          : null),
      (this.endCapSeries = null),
      (this.query = ""),
      arg698 === "FASTENERS" && (this.autoScope = "selection"),
      (this.el.hidden = false),
      this.render());
  }
  ["close"]() {
    (this.chooseGeneration++,
      (this.el.hidden = true),
      this.dragCleanup?.(),
      (this.dragCleanup = null),
      appLogger_k());
  }
  ["render"]() {
    let local1353 = this.el;
    (this.dragCleanup?.(),
      local1353.replaceChildren(),
      local1353.classList.toggle(
        "auto-connector-library",
        this.category === "FASTENERS",
      ));
    let local1354 = [
        ["PROFILE", "铝型材"],
        ["ACCESSORY", "配件"],
        ["CONNECTOR", "连接件"],
        ["END_CAP", "端盖"],
        ["CORNER_PIECE", "三通"],
        ["FLOOR", "脚杯 / 轮子"],
        ["FASTENERS", "自动连接件"],
        ["ALL", "全部目录"],
      ],
      local1355 = appLogger_m(
        "div",
        {
          class: "library-title",
        },
        appLogger_m("span", {
          text:
            this.category === "FASTENERS"
              ? "自动连接件"
              : "选择组件 — 本机组件库",
        }),
        appLogger_m("button", {
          text: "关闭",
          onclick: () => this.close(),
        }),
      );
    if (
      (local1353.append(local1355),
      (this.dragCleanup = dialogUtils_enhanceDialogWindow(
        local1353,
        local1355,
        {
          remember: this.dragState,
        },
      )),
      this.category === "FASTENERS")
    ) {
      ((this.autoCards = appLogger_m("div", {
        class: "auto-connector-content",
      })),
        local1353.append(this.autoCards),
        this.renderAutoCards());
      return;
    }
    let local1356 = appLogger_m("select", {
      "aria-label": "组件类别",
      onchange: (arg703) => {
        ((this.category = arg703.target.value),
          (this.group = null),
          (this.endCapSeries = null),
          this.render());
      },
    });
    for (let [local1358, local1359] of local1354)
      local1356.append(
        appLogger_m("option", {
          value: local1358,
          text: local1359,
        }),
      );
    local1356.value = this.category;
    let local1357 = appLogger_m("input", {
      placeholder: "搜索型号 / 名称 / 货号",
      value: this.query,
      "aria-label": "搜索组件",
      oninput: (arg704) => {
        ((this.query = arg704.target.value),
          (this.group = null),
          (this.endCapSeries = null),
          this.renderItems());
      },
    });
    (local1353.append(
      appLogger_m(
        "div",
        {
          class: "library-filters",
        },
        local1356,
        local1357,
      ),
    ),
      (this.tabs = appLogger_m("div", {
        class: "library-tabs",
      })),
      (this.cards = appLogger_m("div", {
        class: "library-items",
      })),
      (this.info = appLogger_m("div", {
        class: "library-info",
        hidden: "",
      })),
      local1353.append(this.tabs, this.cards, this.info),
      this.renderItems());
  }
  ["renderAutoCards"]() {
    if (!this.autoCards?.isConnected || this.category !== "FASTENERS") return;
    let local1360 = this.app.doc.state,
      local1361 = this.autoScope === "project",
      local1362 = fn49(local1360, [...this.app.doc.selection], local1361),
      local1363 = this.autoCards;
    local1363.replaceChildren();
    let local1364 = appLogger_m(
      "select",
      {
        "aria-label": "自动连接件作用范围",
        onchange: (arg705) => {
          ((this.autoScope = arg705.target.value), this.renderAutoCards());
        },
      },
      appLogger_m("option", {
        value: "selection",
        text: "所选型材之间的接头",
      }),
      appLogger_m("option", {
        value: "project",
        text: "整个工程（显式选择）",
      }),
    );
    ((local1364.value = this.autoScope),
      local1363.append(
        appLogger_m(
          "label",
          {
            class: "auto-connector-scope",
          },
          appLogger_m("span", {
            text: "作用范围",
          }),
          local1364,
        ),
        appLogger_m("p", {
          class: "muted",
          text:
            (local1361 ? "整个工程" : "当前选择") +
            " · " +
            local1362.size +
            " 根型材",
        }),
      ));
    let local1365 = [
      [
        "machining",
        "打孔攻丝连接",
        "/assets/auto-connector-machining.webp",
        "connection.machining.generate",
        "条加工记录",
      ],
      [
        "slider",
        "滑块连接",
        "/assets/auto-connector-slider.webp",
        "connection.install.slider-connector",
        "套滑块",
      ],
      [
        "corner",
        "角码一键装配",
        "/assets/auto-connector-corner.webp",
        "connection.install.corner-bracket",
        "套角码",
      ],
      [
        "angle-bracket",
        "角度角码（30°/60°/120°）",
        "/assets/auto-connector-angle-bracket.webp",
        "connection.install.angle-bracket",
        "套角度角码",
      ],
      [
        "slot-angle",
        "内置角槽",
        "/assets/auto-connector-angle.webp",
        "connection.install.slot-angle",
        "套角槽",
      ],
      [
        "flat-plate",
        "外置连接板",
        "/assets/auto-connector-plate.webp",
        "connection.install.flat-plate",
        "套连接板",
      ],
    ];
    for (let [
      local1366,
      local1367,
      local1368,
      local1369,
      local1370,
    ] of local1365) {
      let local1371 = null,
        local1372 = "";
      try {
        local1371 = fn50(local1360, local1366, [...this.app.doc.selection], {
          wholeProject: local1361,
        });
      } catch (local1380) {
        local1372 = local1380.message;
      }
      let local1373 = local1371?.recordIds.length || 0,
        local1374 = [...local1362],
        local1375 = [
          local1373 ? "已安装 " + local1373 + " " + local1370 : "",
          local1372 || local1371?.issues.join("；"),
        ]
          .filter(Boolean)
          .join("；"),
        local1376 = appLogger_m(
          "div",
          {
            class: "auto-connector-card-copy",
          },
          appLogger_m("strong", {
            text: local1367,
          }),
        ),
        local1377 = appLogger_m(
          "section",
          {
            class: "auto-connector-card",
          },
          appLogger_m("img", {
            src: local1368,
            alt: local1367,
          }),
          local1376,
        );
      local1375 &&
        local1376.append(
          appLogger_m("small", {
            text: local1375,
          }),
        );
      let local1378 = appLogger_m("div", {
          class: "auto-connector-actions",
        }),
        local1379 = appLogger_m("button", {
          type: "button",
          class: "auto-connector-on",
          text: local1373 ? "补装" : "开启并生成",
          onclick: () =>
            this.app.command(local1369, {
              selectionIds: local1374,
            }),
        });
      if (
        ((local1379.disabled = local1374.length < 2),
        local1378.append(local1379),
        local1373)
      ) {
        let local1381 = appLogger_m("button", {
          type: "button",
          class: "auto-connector-off",
          text: "移除 " + local1373 + " " + local1370,
          onclick: () => {
            try {
              (fn51(this.app.doc, local1371),
                this.app.ui.message(
                  "已移除 " + local1373 + " " + local1370 + "；撤销可恢复",
                ));
            } catch (local1382) {
              this.app.ui.message(local1382.message, true);
            }
            this.renderAutoCards();
          },
        });
        ((local1381.disabled = !!local1372 || !!local1371?.issues.length),
          local1378.append(local1381));
      }
      (local1377.append(local1378),
        appLogger_l(local1377, "auto-connector." + local1366, {
          delayMs: 480,
          placement: "auto",
        }),
        local1363.append(local1377));
    }
  }
  ["renderItems"]() {
    let local1383 = new Set([
        "T10I",
        "T15I",
        "T16M",
        "1 IN.",
        "1.5 IN.",
        "16 MM",
      ]),
      local1384 = this.app.catalog.items
        .filter(
          (arg706) =>
            arg706.category !== "SLOT_COVER" &&
            !(
              this.category === "PROFILE" &&
              (local1383.has(arg706.groupId) || local1383.has(arg706.groupName))
            ) &&
            (!["FLOOR"].includes(arg706.category) ||
              arg706.programmatic === "local-floor-product") &&
            (arg706.category !== "ACCESSORY" || !!arg706.programmatic) &&
            arg706.shelfSupportFace !== "reverse" &&
            (arg706.mesh || arg706.programmatic) &&
            (this.category === "ALL" ||
              (this.category === "FASTENERS"
                ? arg706.category.startsWith("FSNR") ||
                  arg706.category.startsWith("FASTENER")
                : this.category === "CORNER_PIECE"
                  ? !!arg706.cubeConnectorSeries
                  : arg706.category === this.category)),
        )
        .map((arg707) => {
          if (arg707.programmatic === "local-floor-product")
            return {
              ...arg707,
              groupId: arg707.localFloorSku.startsWith("FOOT-")
                ? "local-foot"
                : "local-caster",
              groupName: arg707.localFloorSku.startsWith("FOOT-")
                ? "脚杯"
                : "轮子",
              groupOrder: arg707.localFloorSku.startsWith("FOOT-") ? 1 : 2,
            };
          if (
            this.category !== "END_CAP" ||
            arg707.category !== "END_CAP" ||
            arg707.programmatic
          )
            return arg707;
          let local1389 = /,\s*AL(?:,|$)/i.test(arg707.name);
          return {
            ...arg707,
            groupId: local1389 ? "END-CAP-aluminum" : "END-CAP-plastic",
            groupName: local1389 ? "铝合金" : "塑料免攻丝",
            groupOrder: local1389 ? 3 : 1,
            subgroup: arg707.groupName,
          };
        }),
      local1385 = this.query.trim().toLowerCase();
    if (this.category === "END_CAP")
      return this.renderEndCapItems(local1384, local1385);
    local1384 = local1384.filter((arg708) =>
      [arg708.name, arg708.sku, arg708.abstractId, arg708.groupName].some(
        (arg709) => String(arg709).toLowerCase().includes(local1385),
      ),
    );
    let local1386 = [
      ...new Map(
        local1384.map((arg710) => [
          arg710.groupId,
          {
            id: arg710.groupId,
            name: arg710.groupName,
            order: arg710.groupOrder,
          },
        ]),
      ).values(),
    ].sort((arg711, arg712) => arg711.order - arg712.order);
    (local1386.some((arg713) => arg713.id === this.group) ||
      (this.group = local1386[0]?.id),
      this.tabs.replaceChildren());
    for (let local1390 of local1386)
      this.tabs.append(
        appLogger_m("button", {
          text: local1390.name,
          class: this.group === local1390.id ? "active" : "",
          onclick: () => {
            ((this.group = local1390.id), this.renderItems());
          },
        }),
      );
    this.cards.replaceChildren();
    let local1387 = local1384.filter((arg714) => arg714.groupId === this.group),
      local1388 = null;
    if (this.category === "CONNECTOR") {
      for (let [local1391, local1392, local1393] of [
        [
          "内置角槽一键装配",
          "connection.install.slot-angle",
          "/assets/auto-connector-angle.webp",
        ],
        [
          "外置 L / T / 十字连接板一键装配",
          "connection.install.flat-plate",
          "/assets/auto-connector-plate.webp",
        ],
      ])
        (!local1385 || local1391.toLowerCase().includes(local1385)) &&
          this.cards.append(
            appLogger_m(
              "button",
              {
                class: "component-card",
                type: "button",
                onclick: () =>
                  this.app.command(local1392, {
                    selectionIds: [...this.app.doc.selection],
                  }),
              },
              appLogger_m("img", {
                src: local1393,
                alt: "",
              }),
              appLogger_m("span", {
                text: local1391,
              }),
            ),
          );
    }
    for (let local1394 of local1387) {
      local1394.subgroup &&
        local1394.subgroup !== local1388 &&
        (this.cards.append(
          appLogger_m("div", {
            class: "subgroup-label",
            text: local1394.subgroup,
          }),
        ),
        (local1388 = local1394.subgroup));
      let local1395 = appLogger_m("button", {
        class: "component-card",
        "data-cube-connector-series": local1394.cubeConnectorSeries,
        "data-shelf-support-series": local1394.shelfSupportSeries,
        title: local1394.name + " · " + local1394.sku,
        onclick: (arg715) =>
          this.choose(local1394, {
            freeDirection: this.freeDirection || arg715.ctrlKey,
          }),
        onmouseenter: () => {
          this.info.textContent =
            local1394.name +
            "  |  " +
            local1394.sku +
            "  |  " +
            (local1394.endCapSpec
              ? local1394.endCapSpec.width +
                "×" +
                local1394.endCapSpec.height +
                " mm · " +
                local1394.endCapSpec.holes.length +
                " 孔 · " +
                (local1394.endCapSpec.material === "plastic"
                  ? "插柱免攻丝"
                  : "Ø" +
                    local1394.endCapSpec.holeDiameter +
                    " mm · " +
                    local1394.endCapSpec.fastener) +
                " · 点击端面箭头安装"
              : local1394.shelfSupportSeries
                ? "沿槽宽 20 mm、含舌总长 25 mm · Ø5.2 贯孔 · M4 机米 + M5 自攻 · Tab 正反装；反装薄板须另配短螺钉 · 每件计 1 套"
                : local1394.cubeConnectorSeries
                  ? "三根正交型材端面攻丝 · 点击交点安装"
                  : local1394.programmatic
                    ? local1394.boardFastenerSeries
                      ? "板面 L 固定件"
                      : local1394.sliderSeries === "2020"
                        ? "四件套"
                        : "五件套"
                    : "源显示网格 · 手动装配") +
            (local1394.kind === "profile"
              ? " · 最大长度 " + local1394.maxLength + " mm"
              : "");
        },
      });
      local1394.programmatic === "local-floor-product" &&
        local1395.addEventListener("mouseenter", () => {
          this.info.textContent =
            local1394.name +
            " · " +
            local1394.sku +
            " · 每次放置 1 只，点击真实型材端面箭头安装；原图规格可查看";
        });
      let local1396 = local1394.localFloorSku?.startsWith("FOOT-")
          ? local1394.referenceImage
          : null,
        local1397 =
          local1396 ||
          (local1394.cubeConnectorSeries === "2020"
            ? "/assets/hardware-illustrations/drawer-cube-2020.png"
            : local1394.shelfSupportSeries
              ? "/assets/hardware-illustrations/drawer-shelf-support-" +
                local1394.shelfSupportSeries +
                ".png"
              : local1394.sliderSeries
                ? "/assets/hardware-illustrations/slider-kit-" +
                  local1394.sliderSeries +
                  ".png"
                : null);
      if (local1394.mesh) {
        let local1398 = appLogger_m("img", {
          src: "/assets/cad-illustrations/" + local1394.id + ".png",
          alt: local1394.name + " CAD 模型图",
          loading: "lazy",
          onerror: (arg716) => {
            if (((arg716.target.onerror = null), local1394.image)) {
              arg716.target.src = "/" + local1394.image;
              return;
            }
            this.thumbnail(local1394)
              .then((arg717) => {
                local1395.isConnected &&
                  this.cards.contains(local1395) &&
                  (arg716.target.src = arg717);
              })
              .catch(() => {});
          },
        });
        local1395.append(local1398);
      } else {
        if (local1397)
          local1395.append(
            appLogger_m("img", {
              src: local1397,
              alt: local1394.name + " 外观参考图",
              loading: "lazy",
            }),
          );
        else {
          if (local1394.programmatic) {
            let local1399 = appLogger_m("img", {
              alt: local1394.name + " 模型缩略图",
            });
            local1395.append(local1399);
            let fn203 = () => {
              this.thumbnail(local1394)
                .then((arg718) => {
                  local1395.isConnected &&
                    this.cards.contains(local1395) &&
                    (local1399.src = arg718);
                })
                .catch(() => {
                  if (!local1395.isConnected || !this.cards.contains(local1395))
                    return;
                  let local1400 = appLogger_m("span", {
                    class: "component-thumbnail-retry",
                    text: "重试预览",
                    role: "button",
                    tabindex: "0",
                    onclick: (arg719) => {
                      (arg719.stopPropagation(),
                        local1400.remove(),
                        local1395.prepend(local1399),
                        this.thumbnailPending.delete(local1394.id),
                        fn203());
                    },
                  });
                  (local1399.remove(), local1395.prepend(local1400));
                });
            };
            ((local1399.onerror = fn203),
              (local1399.src =
                "/assets/cad-illustrations/" + local1394.id + ".png"));
          }
        }
      }
      if (
        (local1395.append(
          appLogger_m("span", {
            text: local1394.name,
          }),
        ),
        this.cards.append(local1395),
        local1394.referenceImage || local1394.image)
      ) {
        let fn204 = () => {
          this.info.querySelector("[data-corner-reference]")?.remove();
          let local1401 = appLogger_m("button", {
            type: "button",
            "data-corner-reference": "",
            text: local1396
              ? "查看脚杯外观图"
              : local1394.programmatic === "local-floor-product"
                ? "查看商品原图与规格"
                : "查看商品原图与套装规格",
            onclick: () => this.showReference(local1394),
          });
          this.info.append(local1401);
        };
        (local1395.addEventListener("mouseenter", fn204),
          local1395.addEventListener("focus", () => {
            ((this.info.textContent =
              local1394.name +
              " · " +
              local1394.sku +
              " · " +
              (local1396 ? "脚杯外观参考" : "商品原图含尺寸与配件")),
              fn204());
          }));
      }
    }
    !local1387.length &&
      !this.cards.children.length &&
      this.cards.append(
        appLogger_m("p", {
          text: "此分类没有匹配条目。",
        }),
      );
  }
  ["renderEndCapItems"](arg720, arg721) {
    let local1402 = [
      ...new Map(
        arg720.map((arg722) => [
          arg722.groupId,
          {
            id: arg722.groupId,
            name: arg722.groupName,
            order: arg722.groupOrder,
          },
        ]),
      ).values(),
    ].sort((arg723, arg724) => arg723.order - arg724.order);
    (local1402.some((arg725) => arg725.id === this.group) ||
      (this.group = local1402[0]?.id),
      this.tabs.replaceChildren());
    for (let local1404 of local1402)
      this.tabs.append(
        appLogger_m("button", {
          text: local1404.name,
          class: this.group === local1404.id ? "active" : "",
          onclick: () => {
            ((this.group = local1404.id),
              (this.endCapSeries = null),
              this.renderItems());
          },
        }),
      );
    let fn205 = (arg726) => {
        if (arg726.programmatic) return arg726.endCapSpec.series.slice(0, 2);
        if (arg726.abstractId?.startsWith("CAP80")) return "80";
        let local1405 = arg726.subgroup || "";
        return local1405 === "1 IN."
          ? "1 IN."
          : local1405 === "1.5 IN."
            ? "1.5 IN."
            : local1405 === "Special"
              ? "Special"
              : local1405 === "E-trunking"
                ? "E-trunking"
                : local1405.match(/^(\d+) MM$/)?.[1] || "Special";
      },
      fn206 = (arg727) =>
        /^\d+$/.test(arg727)
          ? arg727 + " 系列"
          : arg727 === "Special"
            ? "特殊端盖"
            : arg727 === "E-trunking"
              ? "线槽端盖"
              : arg727;
    this.cards.replaceChildren();
    let fn207 = (arg728) =>
      [
        arg728.name,
        arg728.sku,
        arg728.abstractId,
        arg728.groupName,
        arg728.subgroup,
        fn205(arg728),
        fn206(fn205(arg728)),
      ].some((arg729) => String(arg729).toLowerCase().includes(arg721));
    if (
      arg721 &&
      !arg720.some((arg730) => arg730.groupId === this.group && fn207(arg730))
    ) {
      let local1406 = arg720.find(fn207);
      if (local1406 && local1406.groupId !== this.group) {
        ((this.group = local1406.groupId), this.renderItems());
        return;
      }
    }
    let local1403 = arg720.filter(
      (arg731) => arg731.groupId === this.group && (!arg721 || fn207(arg731)),
    );
    if (!this.endCapSeries) {
      let local1407 = [...new Set(local1403.map(fn205))].sort(
        (arg732, arg733) => {
          let local1408 = parseFloat(arg732),
            local1409 = parseFloat(arg733);
          return Number.isFinite(local1408) && Number.isFinite(local1409)
            ? local1408 - local1409
            : Number.isFinite(local1408)
              ? -1
              : Number.isFinite(local1409)
                ? 1
                : arg732.localeCompare(arg733);
        },
      );
      (this.cards.append(
        appLogger_m("div", {
          class: "end-cap-path",
          text:
            (local1402.find((arg734) => arg734.id === this.group)?.name ||
              "端盖") + " · 选择系列",
        }),
      ),
        local1407.length ||
          this.cards.append(
            appLogger_m("p", {
              text: "没有匹配的端盖型号。",
            }),
          ));
      for (let local1410 of local1407) {
        let local1411 = local1403.filter(
          (arg735) => fn205(arg735) === local1410,
        ).length;
        this.cards.append(
          appLogger_m(
            "button",
            {
              type: "button",
              class: "end-cap-series-card",
              "data-end-cap-series": local1410,
              onclick: () => {
                ((this.endCapSeries = local1410), this.renderItems());
              },
            },
            appLogger_m("strong", {
              text: fn206(local1410),
            }),
            appLogger_m("span", {
              text: local1411 + " 个型号 / 颜色",
            }),
          ),
        );
      }
      return;
    }
    (this.cards.append(
      appLogger_m(
        "div",
        {
          class: "end-cap-path",
        },
        appLogger_m("button", {
          type: "button",
          "data-end-cap-back": "",
          text: "← 返回系列",
          onclick: () => {
            ((this.endCapSeries = null), this.renderItems());
          },
        }),
        appLogger_m("span", {
          text:
            (local1402.find((arg736) => arg736.id === this.group)?.name ||
              "端盖") +
            " › " +
            fn206(this.endCapSeries),
        }),
      ),
    ),
      this.renderEndCapCards(
        local1403.filter((arg737) => fn205(arg737) === this.endCapSeries),
      ));
  }
  ["renderEndCapCards"](arg738) {
    if (!arg738.length) {
      this.cards.append(
        appLogger_m("p", {
          text: "此系列没有匹配条目。",
        }),
      );
      return;
    }
    let fn208 = (arg739) =>
        arg739.endCapSpec?.series ||
        /CAP\d+\D+(\d{4})/.exec(arg739.abstractId)?.[1] ||
        "其它型号",
      local1412 = null;
    for (let local1413 of arg738.sort((arg740, arg741) =>
      fn208(arg740).localeCompare(fn208(arg741)),
    )) {
      let local1414 = fn208(local1413);
      local1414 !== local1412 &&
        (this.cards.append(
          appLogger_m("div", {
            class: "subgroup-label",
            text: local1414,
          }),
        ),
        (local1412 = local1414));
      let local1415 = appLogger_m("button", {
        type: "button",
        class: "component-card",
        title: local1413.name + " · " + local1413.sku,
        onclick: () => this.choose(local1413),
        onmouseenter: () => {
          this.info.textContent =
            local1413.name +
            " | " +
            local1413.sku +
            " · 点击选择后在真实端面箭头安装";
        },
      });
      if (local1413.image)
        local1415.append(
          appLogger_m("img", {
            src: "/" + local1413.image,
            alt: local1413.name,
            loading: "lazy",
          }),
        );
      else {
        let local1416 = appLogger_m("img", {
          alt: local1413.name + " 模型缩略图",
        });
        (local1415.append(local1416),
          this.thumbnail(local1413)
            .then((arg742) => {
              local1415.isConnected && (local1416.src = arg742);
            })
            .catch(() => {
              local1415.isConnected && (local1416.alt = "预览不可用");
            }));
      }
      (local1415.append(
        appLogger_m("span", {
          text: local1413.name,
        }),
      ),
        this.cards.append(local1415));
    }
  }
  ["showReference"](arg743) {
    if (!arg743.referenceImage && !arg743.image) return;
    let local1417 = document.createElement("dialog");
    local1417.className = "corner-reference-dialog";
    let local1418 = appLogger_m("img", {
        src: arg743.referenceImage || "/" + arg743.image,
        alt: arg743.name + " 商品原图",
      }),
      local1419 = appLogger_m("button", {
        type: "button",
        text: "关闭",
        onclick: () => local1417.close(),
      });
    (local1417.append(local1418, local1419),
      local1417.addEventListener("keydown", (arg744) => {
        arg744.key === "Escape" &&
          (arg744.preventDefault(),
          arg744.stopPropagation(),
          local1417.requestClose());
      }),
      (local1417.onclose = () => local1417.remove()),
      document.body.append(local1417),
      local1417.show());
  }
  ["thumbnail"](arg745) {
    if (this.thumbnailPending.has(arg745.id))
      return this.thumbnailPending.get(arg745.id);
    let local1420 = this.app.catalog
      .load(arg745.id)
      .then((arg746) => {
        let local1421 = arg746.id + ":" + arg746.meshHash;
        return (
          this.thumbnailCache.has(local1421) ||
            this.thumbnailCache.set(
              local1421,
              fn47(arg746, {
                presentation:
                  arg746.kind === "profile" ? "profile" : "hardware",
              }),
            ),
          this.thumbnailCache.get(local1421)
        );
      })
      .finally(() => this.thumbnailPending.delete(arg745.id));
    return (this.thumbnailPending.set(arg745.id, local1420), local1420);
  }
  async ["choose"](arg747, { freeDirection: arg748 = false } = {}) {
    let local1422 = (this.chooseGeneration = (this.chooseGeneration || 0) + 1);
    if (!arg747.mesh && !arg747.programmatic) {
      this.app.ui.message("此型号保留为目录记录，几何转换尚未通过，不能放置。");
      return;
    }
    try {
      if (arg747.programmatic === "rail-accessory") {
        (this.close(),
          this.app.input.activate("rail-accessory", {
            length: arg747.railLength,
          }));
        return;
      }
      let local1423 = await this.app.catalog.load(arg747.id);
      if (local1422 !== this.chooseGeneration) return;
      if (local1423.category === "FLOOR" || local1423.sku === "1.44.003020") {
        let local1424 = ["1.45.81200.046", "1.45.81400.065"].includes(
            local1423.sku,
          )
            ? this.app.catalog.items.find(
                (arg749) => arg749.sku === "1.45.81000.M12M14",
              )
            : null,
          local1425 = local1424
            ? await this.app.catalog.load(local1424.id)
            : null;
        if (local1422 !== this.chooseGeneration) return;
        (this.close(),
          this.app.input.activate("floor", {
            definition: local1423,
            studDefinition: local1425,
          }));
        return;
      }
      if ((this.close(), local1423.category === "END_CAP")) {
        this.app.input.activate("end-cap", {
          definition: local1423,
        });
        return;
      }
      if (local1423.cubeConnectorSeries) {
        this.app.input.activate("three-way", {
          series: local1423.cubeConnectorSeries,
        });
        return;
      }
      (local1423.kind === "profile" &&
        this.app.doc.state.projectSelections?.profileId !== local1423.id &&
        this.app.doc.transact("选择工程型材", (arg750) => {
          ((arg750.projectSelections ??= {}),
            (arg750.projectSelections.profileId = local1423.id));
        }),
        (this.app.activeDefinition = local1423),
        this.app.input.activate(
          local1423.shelfSupportSeries
            ? "shelf-support"
            : local1423.kind === "profile"
              ? "profile"
              : "part",
          {
            definition: local1423,
            freeDirection: local1423.kind === "profile" && arg748,
          },
        ));
    } catch (local1426) {
      (local1422 === this.chooseGeneration ||
        local1422 + 1 === this.chooseGeneration) &&
        this.app.ui.message(local1426.message, true);
    }
  }
};
import * as THREE_16 from "three";
var value17 = [
    ["inset", "内嵌"],
    ["half", "半盖"],
    ["full", "全盖"],
  ],
  value18 = [
    ["wood", "海洋板"],
    ["acrylic", "铝框 · 透明亚克力"],
    ["wire-mesh", "铝框 · 金属网格"],
  ],
  fn52 = (arg751, arg752) => {
    let local1427 = appLogger_m("select", {
      name: arg751,
    });
    for (let [local1428, local1429] of arg752)
      local1427.append(
        appLogger_m("option", {
          value: local1428,
          text: local1429,
        }),
      );
    return local1427;
  },
  fn53 = (arg753, arg754) =>
    appLogger_m(
      "label",
      {},
      appLogger_m("span", {
        text: arg753,
      }),
      arg754,
    );
function fn54(arg755) {
  (arg755.input.activate("door"),
    arg755.ui.message(
      "门工具已开启：点击柜架开口中的“＋”标记，设置门扇并预览。Esc 退出。",
    ));
}
function fn55(arg756) {
  let local1430 = arg756.viewport,
    local1431 = appLogger_m("div", {
      class: "door-opening-markers",
    });
  local1430.el.append(local1431);
  let local1432 = "http://www.w3.org/2000/svg",
    local1433 = document.createElementNS(local1432, "svg");
  ((local1433.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;"),
    local1431.append(local1433));
  let local1434 = appLogger_m("div", {
    style: "position:absolute;inset:0;pointer-events:none;",
  });
  local1431.append(local1434);
  let local1435 = [],
    local1436 = [],
    local1437 = [],
    local1438 = [],
    local1439 = null,
    local1440 = "",
    local1441 = 0,
    local1442 = null,
    local1443 = 0,
    local1444 = true,
    fn209 = (arg757) =>
      arg756.doc.state.entities.some(
        (arg758) => arg758.mount?.apertureId === arg757.id,
      ),
    fn210 = (arg759) => {
      let local1445 = new THREE_16.Vector3(...arg759.center),
        local1446 = local1430.project(local1445);
      if (
        new THREE_16.Vector3(...arg759.axes.n).dot(
          local1430.camera.position.clone().sub(local1445).normalize(),
        ) < 0.25 ||
        local1446.z < -1 ||
        local1446.z > 1 ||
        local1446.x < 0 ||
        local1446.y < 0 ||
        local1446.x > local1430.el.clientWidth ||
        local1446.y > local1430.el.clientHeight
      )
        return null;
      let local1447 = local1430.hit(local1446.x, local1446.y),
        local1448 = local1430.camera.position.distanceTo(local1445);
      return local1447 &&
        local1447.distance + 2 < local1448 &&
        !arg759.profileIds.includes(local1447.object.userData.entityId)
        ? null
        : local1446;
    },
    fn211 = (arg760) => {
      let local1449 = new THREE_16.Vector3(...arg760.position),
        local1450 = new THREE_16.Vector3(...arg760.axes.u),
        local1451 = new THREE_16.Vector3(...arg760.axes.v),
        local1452 = arg760.openingWidth,
        local1453 = arg760.openingHeight;
      return [
        local1449.clone(),
        local1449.clone().addScaledVector(local1450, local1452),
        local1449
          .clone()
          .addScaledVector(local1450, local1452)
          .addScaledVector(local1451, local1453),
        local1449.clone().addScaledVector(local1451, local1453),
      ];
    },
    fn212 = () => {
      let local1454 = [
        ...local1430.camera.position.toArray(),
        ...local1430.camera.quaternion.toArray(),
      ].join(",");
      if (
        (local1454 !== local1440 && (local1444 = true),
        local1439 === arg756.doc.state && local1454 === local1440 && !local1444)
      ) {
        local1441 = requestAnimationFrame(fn212);
        return;
      }
      if (
        ((local1440 = local1454),
        local1439 !== arg756.doc.state || performance.now() - local1443 > 120)
      ) {
        ((local1439 = arg756.doc.state),
          (local1443 = performance.now()),
          (local1444 = false),
          (local1435 = profilePlacementSolver_findProfilePlacementCandidates(
            local1439,
            {
              cameraPosition: local1430.camera.position.toArray(),
            },
          ).filter((arg761) => !fn209(arg761))));
        let local1455 = local1435
            .filter((arg762) => Math.abs(arg762.axes.n[1]) > 0.5)
            .map((arg763) => arg763.center[1]),
          local1456 = local1455.length
            ? (Math.min(...local1455) + Math.max(...local1455)) / 2
            : 0,
          local1457 = local1455.length
            ? Math.max(...local1455) - Math.min(...local1455)
            : 0;
        (local1433.replaceChildren(),
          local1434.replaceChildren(),
          (local1437 = []),
          (local1438 = []),
          (local1436 = []));
        for (let local1458 of local1435) {
          let local1459 = Math.abs(local1458.axes.n[0]) > 0.5,
            local1460 =
              !local1459 && local1457 > 80 && local1458.center[1] > local1456,
            local1461 = local1459
              ? {
                  stroke: "#059669",
                  fill: "rgba(5,150,105,0.06)",
                  hoverFill: "rgba(5,150,105,0.18)",
                  text: "#047857",
                  dash: "6 4",
                }
              : local1460
                ? {
                    stroke: "#ea580c",
                    fill: "rgba(234,88,12,0.04)",
                    hoverFill: "rgba(234,88,12,0.14)",
                    text: "#c2410c",
                    dash: "5 5",
                  }
                : {
                    stroke: "#2563eb",
                    fill: "rgba(37,99,235,0.08)",
                    hoverFill: "rgba(37,99,235,0.20)",
                    text: "#1d4ed8",
                    dash: "7 4",
                  };
          local1436.push(local1461);
          let local1462 = document.createElementNS(local1432, "polygon");
          (local1462.setAttribute("fill", local1461.fill),
            local1462.setAttribute("stroke", local1461.stroke),
            local1462.setAttribute("stroke-width", local1460 ? "1.4" : "2"),
            local1462.setAttribute("stroke-dasharray", local1461.dash),
            (local1462.style.pointerEvents = "auto"),
            (local1462.style.cursor = "pointer"),
            local1462.addEventListener("pointerenter", () =>
              local1462.setAttribute("fill", local1461.hoverFill),
            ),
            local1462.addEventListener("pointerleave", () =>
              local1462.setAttribute("fill", local1461.fill),
            ),
            local1462.addEventListener("click", () => fn214(local1458)),
            local1433.append(local1462),
            local1437.push(local1462));
          let local1463 = appLogger_m(
            "button",
            {
              type: "button",
              class: "door-opening-marker",
              style:
                "pointer-events:auto;background:rgba(255,255,255,0.82);border:1px dashed " +
                local1461.stroke +
                ";color:" +
                local1461.text +
                ";padding:2px 6px;min-width:0;box-shadow:none;",
              "aria-label":
                "配置门洞 " +
                local1458.openingWidth +
                "×" +
                local1458.openingHeight +
                " 毫米",
              "data-aperture-id": local1458.id,
              onclick: () => fn214(local1458),
            },
            appLogger_m("span", {
              text: "＋",
            }),
            appLogger_m("small", {
              text: local1458.openingWidth + "×" + local1458.openingHeight,
            }),
          );
          (local1463.addEventListener("pointerenter", () =>
            local1462.setAttribute("fill", local1461.hoverFill),
          ),
            local1463.addEventListener("pointerleave", () =>
              local1462.setAttribute("fill", local1461.fill),
            ),
            local1434.append(local1463),
            local1438.push(local1463));
        }
      }
      for (let local1464 = 0; local1464 < local1435.length; local1464++) {
        let local1465 = local1435[local1464],
          local1466 = local1438[local1464],
          local1467 = local1437[local1464],
          local1468 = fn210(local1465),
          local1469 = !local1468 || !!local1442;
        if (((local1466.hidden = local1469), local1469)) {
          local1467.setAttribute("display", "none");
          continue;
        }
        ((local1466.style.left = local1468.x + "px"),
          (local1466.style.top = local1468.y + "px"));
        let local1470 = fn211(local1465).map((arg764) =>
          local1430.project(arg764),
        );
        local1470.every(
          (arg765) =>
            Number.isFinite(arg765.x) &&
            Number.isFinite(arg765.y) &&
            arg765.z >= -1 &&
            arg765.z <= 1,
        )
          ? (local1467.removeAttribute("display"),
            local1467.setAttribute(
              "points",
              local1470
                .map(
                  (arg766) => arg766.x.toFixed(1) + "," + arg766.y.toFixed(1),
                )
                .join(" "),
            ))
          : local1467.setAttribute("display", "none");
      }
      local1441 = requestAnimationFrame(fn212);
    },
    fn213 = (arg767, arg768) => {
      local1430.setRay(arg767, arg768);
      let local1471 = local1430.ray.ray;
      return local1435
        .map((arg769) => {
          let local1472 = new THREE_16.Vector3(...arg769.axes.n),
            local1473 = new THREE_16.Vector3(...arg769.position),
            local1474 = local1471.intersectPlane(
              new THREE_16.Plane().setFromNormalAndCoplanarPoint(
                local1472,
                local1473,
              ),
              new THREE_16.Vector3(),
            );
          if (!local1474) return null;
          let local1475 = local1471.origin.distanceTo(local1474),
            local1476 = local1474.clone().sub(local1473),
            local1477 = local1476.dot(new THREE_16.Vector3(...arg769.axes.u)),
            local1478 = local1476.dot(new THREE_16.Vector3(...arg769.axes.v));
          return local1477 < 0 ||
            local1477 > arg769.openingWidth ||
            local1478 < 0 ||
            local1478 > arg769.openingHeight
            ? null
            : fn210(arg769)
              ? {
                  opening: arg769,
                  distance: local1475,
                }
              : null;
        })
        .filter(Boolean)
        .sort((arg770, arg771) => arg770.distance - arg771.distance)[0]
        ?.opening;
    },
    fn214 = (arg772) => {
      if (local1442 || fn209(arg772)) return;
      let local1479 = arg756.doc.state,
        local1480 = appLogger_m("form", {
          class: "door-config-form",
        }),
        local1481 = appLogger_m("p", {
          class: "board-surface-status error",
          hidden: "",
        }),
        local1482 = appLogger_m("p", {
          class: "board-surface-status",
        }),
        local1483 = appLogger_m("div", {
          class: "door-leaf-options",
        }),
        local1484 = appLogger_m("input", {
          name: "count",
          type: "number",
          value: 1,
          min: 1,
          max: 20,
          step: 1,
          required: "",
        }),
        local1485 = appLogger_m("input", {
          name: "leafHeight",
          type: "number",
          min: 50,
          max: 3000,
          step: "0.5",
          placeholder: "默认充满门洞",
        }),
        local1486 = appLogger_m("input", {
          name: "gap",
          type: "number",
          value: 2,
          min: 1,
          max: 10,
          step: "0.5",
          required: "",
        }),
        local1487 = appLogger_m("input", {
          name: "reveal",
          type: "number",
          value: 2,
          min: 1,
          max: 10,
          step: "0.5",
          required: "",
        }),
        local1488 = geometryCore_aa(local1479, arg772),
        local1489 =
          local1488 === "2020"
            ? [["2020", "2020（与框架匹配）"]]
            : local1488 === "3030"
              ? [["3030", "3030（与框架匹配）"]]
              : [
                  ["2020", "2020"],
                  ["3030", "3030"],
                ],
        local1490 = fn52("material", value18),
        local1491 = fn52("series", local1489),
        local1492 = fn52("joinery", [
          ["cup-screw", "杯头钻攻"],
          ["three-way", "三通连接"],
        ]),
        local1493 = fn52("mount-all", value17),
        local1494 = fn52("scope", [
          ["one", "本格"],
          ["row", "同排柜口"],
        ]),
        local1495 = fn52("woodHingeMode", [
          ["cup", "杯状暗铰链（20型材不锈钢 · 需开Ø35铰杯孔）"],
          ["aluminum", "外装铝合页（同系列铝合页 · 门侧配M4自攻螺丝，免开孔）"],
        ]),
        local1496 = appLogger_m("input", {
          name: "hingeCount",
          type: "number",
          value: geometryCore_$(arg772.openingHeight),
          min: 0,
          max: 12,
          step: 1,
          required: "",
        }),
        local1497 = fn52("hingeColor", [
          ["silver", "银色铝合页"],
          ["black", "黑色铝合页"],
        ]),
        local1498 = appLogger_m("input", {
          name: "thickness",
          type: "number",
          value: 18,
          min: 6,
          max: 40,
          step: "0.5",
          required: "",
        }),
        local1499 = appLogger_m("input", {
          name: "infillThickness",
          type: "number",
          value: 5,
          min: 2,
          max: 6,
          step: "0.5",
          required: "",
        });
      local1480.append(
        appLogger_m("p", {
          class: "door-opening-summary",
          text:
            "门洞净空 " +
            arg772.openingWidth +
            " × " +
            arg772.openingHeight +
            " mm" +
            (local1488 ? " · " + local1488 + " 框架" : "") +
            " · 先预览，再确认安装。",
        }),
        fn53("布置范围", local1494),
        fn53("门扇总数", local1484),
        fn53("门扇实际高度（mm，留空则充满门洞）", local1485),
        fn53("门体材料", local1490),
        fn53("木门合页方式", local1495),
        fn53("铝框/合页规格", local1491),
        fn53("铝框连接", local1492),
        fn53("合页数量", local1496),
        fn53("合页颜色", local1497),
        fn53("海洋板厚度（mm）", local1498),
        fn53("亚克力填芯厚度（mm）", local1499),
        fn53("门扇间缝（mm）", local1486),
        fn53("边缘门缝（mm）", local1487),
        fn53("安装方式", local1493),
      );
      let local1500 = arg772.bottomDatum === "post-ends",
        local1501 = appLogger_m(
          "details",
          {
            class: "door-edge-options",
          },
          appLogger_m("summary", {
            text: "单独调整四边安装方式",
          }),
        );
      for (let local1505 of ["left", "right", "top", "bottom"]) {
        let local1506 = fn52("mount-" + local1505, value17);
        (local1500 &&
          local1505 === "bottom" &&
          ((local1506.value = "inset"),
          (local1506.disabled = true),
          (local1506.title = "三边开口以下立柱端点为基准，底边只能内嵌")),
          local1501.append(
            fn53(
              {
                left: "左侧安装",
                right: "右侧安装",
                top: "上侧安装",
                bottom: "下侧安装",
              }[local1505],
              local1506,
            ),
          ));
      }
      (local1500 &&
        local1501.append(
          appLogger_m("p", {
            class: "muted",
            text: "三边开口的底边以内立柱端点为基准，固定使用内嵌。",
          }),
        ),
        local1480.append(local1501),
        local1480.append(
          local1483,
          local1482,
          local1481,
          appLogger_m(
            "div",
            {
              class: "dialog-buttons",
            },
            appLogger_m("button", {
              type: "button",
              text: "取消",
              onclick: () => local1442.close(),
            }),
            appLogger_m("button", {
              type: "submit",
              class: "primary",
              text: "确认安装门体",
            }),
          ),
        ),
        (local1442 = arg756.ui.dialog("门 · 开口配置与预览", local1480, {
          width: 560,
        })));
      let fn215 = (arg773 = true) => {
          if (arg756.doc.state !== local1479)
            throw Error("工程已变化，请重新选择门洞");
          if (fn209(arg772)) throw Error("这个门洞已经安装门体");
          if (!local1480.checkValidity()) throw Error("请检查门体参数");
          let local1507 = Object.fromEntries(new FormData(local1480)),
            local1508 = local1507.material === "wood" ? "wood" : "aluminum",
            local1509 =
              local1508 === "wood" && local1507.woodHingeMode === "aluminum",
            local1510 = {
              kind: local1508,
              series: local1507.series,
              joinery: local1507.joinery,
              infill:
                local1507.material === "wood" ? void 0 : local1507.material,
              thickness: Number(local1507.thickness),
              infillThickness:
                local1507.material === "acrylic"
                  ? Number(local1507.infillThickness)
                  : void 0,
              count: Number(local1507.count),
              leafHeight:
                local1507.leafHeight === ""
                  ? void 0
                  : Number(local1507.leafHeight),
              mounts: Object.fromEntries(
                ["left", "right", "top", "bottom"].map((arg774) => [
                  arg774,
                  local1508 === "aluminum" ||
                  local1509 ||
                  (arg774 === "bottom" && local1500)
                    ? "inset"
                    : local1507["mount-" + arg774] || "inset",
                ]),
              ),
              gap: Number(local1507.gap),
              reveal: Number(local1507.reveal),
            };
          arg773 &&
            (local1510.hingeSides = Array.from(
              {
                length: local1510.count,
              },
              (arg775, arg776) => local1507["hinge-" + arg776],
            ));
          let local1511 =
            local1507.scope === "row"
              ? projectContainer_f(local1435, arg772, local1510)
              : projectContainer_e(arg772, local1510);
          if (
            local1507.scope === "row" &&
            local1511.layout.apertureIds.length < 2
          )
            throw Error("当前没有可连布的同排空门洞，请选择“本格”");
          if (
            local1511.layout.apertureIds?.some((arg777) =>
              arg756.doc.state.entities.some(
                (arg778) => arg778.mount?.apertureId === arg777,
              ),
            )
          )
            throw Error("同排柜口已有门体，请逐格配置其余门洞");
          return local1511;
        },
        local1502 = new Set(),
        fn216 = () => {
          let local1512 = [...local1483.querySelectorAll("select")].map(
              (arg779) => arg779.value,
            ),
            local1513 = Math.min(20, Math.max(1, Number(local1484.value) || 1)),
            local1514 = [];
          try {
            local1514 = fn215(false).layout.leaves.map(
              (arg780) => arg780.hingeSide,
            );
          } catch {}
          local1483.replaceChildren();
          for (let local1515 = 0; local1515 < local1513; local1515++) {
            let local1516 = fn52("hinge-" + local1515, [
              ["left", "左开"],
              ["right", "右开"],
              ["bottom", "下翻"],
              ["top", "上翻"],
            ]);
            ((local1516.value =
              local1502.has(local1515) && local1512[local1515]
                ? local1512[local1515]
                : local1514[local1515] ||
                  (local1515 < local1513 / 2 ? "left" : "right")),
              local1516.addEventListener("change", () =>
                local1502.add(local1515),
              ),
              local1483.append(
                fn53("第 " + (local1515 + 1) + " 扇开向", local1516),
              ));
          }
        },
        fn217 = () => {
          let local1517 = local1490.value !== "wood",
            local1518 = !local1517 && local1495.value === "aluminum",
            local1519 = local1517 || local1518;
          ((local1495.closest("label").hidden = local1517),
            (local1491.closest("label").hidden = !local1517 && !local1518),
            (local1492.closest("label").hidden = !local1517),
            (local1496.closest("label").hidden = false),
            (local1497.closest("label").hidden = !local1517 && !local1518),
            (local1498.closest("label").hidden = local1517),
            (local1499.closest("label").hidden = local1490.value !== "acrylic"),
            (local1493.disabled = local1519),
            (local1493.title = local1517
              ? "铝型材柜门仅支持内嵌安装"
              : local1518
                ? "外装铝合页需与型材前脸齐平，仅支持内嵌安装"
                : ""),
            local1519 && (local1493.value = "inset"));
          for (let local1521 of ["left", "right", "top", "bottom"]) {
            let local1522 = local1480.elements["mount-" + local1521];
            local1519
              ? ((local1522.value = "inset"),
                (local1522.disabled = true),
                (local1522.title = local1493.title))
              : (local1500 && local1521 === "bottom") ||
                ((local1522.disabled = false), (local1522.title = ""));
          }
          let local1520 = local1491.value === "3030" ? 8 : 6;
          ((local1499.max = String(local1520)),
            Number(local1499.value) > local1520 &&
              (local1499.value = String(local1520)));
          try {
            let local1523 = fn215();
            local1430.previewEntities(local1523.entities, {
              ...local1479,
              definitions: {
                ...local1479.definitions,
                ...local1523.definitions,
              },
            });
            let local1524 = ["left", "right", "top", "bottom"].filter(
                (arg781) =>
                  local1523.entities.some(
                    (arg782) =>
                      arg782.mount.mounts[arg781] !==
                      local1480.elements["mount-" + arg781].value,
                  ),
              ),
              local1525 = geometryCore_X(Number(local1498.value) || 18);
            return (
              (local1482.textContent =
                (local1523.layout.previewOnly ? "仅预览布局" : "可安装") +
                " " +
                local1523.entities.length +
                " 扇" +
                (local1523.layout.apertureIds
                  ? "，覆盖 " + local1523.layout.apertureIds.length + " 格"
                  : "") +
                "；单扇尺寸：" +
                local1523.layout.leaves
                  .map((arg783) => arg783.width + "×" + arg783.height)
                  .join("、") +
                " mm。蓝色模型为门体预览。" +
                (local1517
                  ? "铝框门已锁定为内嵌安装。"
                  : local1518
                    ? "外装铝合页已锁定内嵌，" +
                      (Number(local1498.value) || 18) +
                      "mm 门板侧自动配 M4×" +
                      local1525 +
                      " 自攻螺丝（免开铰杯孔）。"
                    : "") +
                (local1524.length
                  ? "共享边自动改为半盖：" +
                    local1524
                      .map(
                        (arg784) =>
                          ({
                            left: "左",
                            right: "右",
                            top: "上",
                            bottom: "下",
                          })[arg784],
                      )
                      .join("、") +
                    "。"
                  : "") +
                (local1523.layout.note || "")),
              (local1480.querySelector("button[type=submit]").textContent =
                local1523.layout.previewOnly
                  ? "保存门体排布预览"
                  : "确认安装门体"),
              (local1481.hidden = true),
              local1523
            );
          } catch (local1526) {
            return (
              local1430.clearPreview(),
              (local1482.textContent = "当前参数无法安装，请调整后重试。"),
              (local1481.textContent = local1526.message),
              (local1481.hidden = false),
              null
            );
          }
        };
      (local1484.addEventListener("change", () => {
        (fn216(), fn217());
      }),
        local1494.addEventListener("change", () => {
          (local1494.value === "row" &&
            Number(local1484.value) < 2 &&
            (local1484.value = 2),
            fn216(),
            fn217());
        }),
        local1493.addEventListener("change", () => {
          for (let local1527 of ["left", "right", "top", "bottom"])
            (local1527 !== "bottom" || !local1500) &&
              (local1480.elements["mount-" + local1527].value =
                local1493.value);
          fn217();
        }),
        local1480.addEventListener("input", () => fn217()),
        local1480.addEventListener("change", () => fn217()),
        (local1480.onsubmit = (arg785) => {
          arg785.preventDefault();
          let local1528 = fn217();
          if (local1528)
            try {
              let local1529 = Math.max(
                  0,
                  Math.min(12, Math.round(Number(local1496.value) || 0)),
                ),
                local1530 = local1497.value,
                local1531 =
                  local1490.value === "wood" && local1495.value === "aluminum",
                local1532 = local1488 || local1491.value || "3030",
                local1533 = geometryCore_X(Number(local1498.value) || 18);
              arg756.doc.transact("安装门体", (arg786) => {
                if (
                  arg756.doc.state !== local1479 ||
                  arg786.entities.some((arg787) =>
                    local1528.entities.some(
                      (arg788) =>
                        arg788.mount.apertureId === arg787.mount?.apertureId,
                    ),
                  )
                )
                  throw Error("门洞已变化，请重新选择");
                for (let [local1535, local1536] of Object.entries(
                  local1528.definitions,
                )) {
                  let local1537 = arg786.definitions[local1535];
                  if (local1537 && local1537.meshHash !== local1536.meshHash)
                    throw Error("门组件定义冲突");
                  arg786.definitions[local1535] = local1536;
                }
                if (
                  (arg786.entities.push(...local1528.entities), local1529 > 0)
                ) {
                  for (let local1538 of local1528.entities)
                    local1490.value === "wood"
                      ? local1531
                        ? geometryCore_ca(arg786, local1538, {
                            count: local1529,
                            color: local1530,
                            series: local1532,
                          })
                        : geometryCore__(arg786, local1538, {
                            count: local1529,
                          })
                      : geometryCore_ba(arg786, local1538, {
                          count: local1529,
                          color: local1530,
                        });
                }
              });
              let local1534 = Object.fromEntries(new FormData(local1480));
              (toolParameters_writeToolParameters(
                "door-create",
                Object.fromEntries(
                  [
                    "scope",
                    "count",
                    "material",
                    "woodHingeMode",
                    "series",
                    "joinery",
                    "hingeCount",
                    "hingeColor",
                    "thickness",
                    "infillThickness",
                    "gap",
                    "reveal",
                    "mount-all",
                    "mount-left",
                    "mount-right",
                    "mount-top",
                    "mount-bottom",
                  ]
                    .filter((arg789) => local1534[arg789] !== void 0)
                    .map((arg790) => [arg790, local1534[arg790]]),
                ),
              ).catch((arg791) =>
                console.warn("保存门工具参数失败：" + arg791.message),
              ),
                local1442.close(),
                arg756.doc.select(
                  local1528.entities.map((arg792) => arg792.id),
                ),
                arg756.ui.message(
                  "已保存 " +
                    local1528.entities.length +
                    " 扇门体" +
                    (local1529 > 0
                      ? local1490.value === "wood"
                        ? local1531
                          ? "并自动安装 " +
                            local1529 +
                            " 只/扇 " +
                            local1532 +
                            " 外装铝合页（门侧配 M4×" +
                            local1533 +
                            " 自攻螺丝，免开铰杯孔）"
                          : "并自动配 " +
                            local1529 +
                            " 套/扇 20型材不锈钢铰链（已开Ø35铰杯孔）"
                        : "并自动安装 " + local1529 + " 个/扇同系列铝合页"
                      : "") +
                    "；点击门体可预览开合。",
                ));
            } catch (local1539) {
              ((local1481.textContent = local1539.message),
                (local1481.hidden = false));
            }
        }),
        local1442.addEventListener("close", () => {
          ((local1442 = null), local1430.clearPreview());
        }),
        fn216(),
        fn217());
      let local1503 = local1442,
        local1504 = false;
      (local1480.addEventListener("input", () => (local1504 = true)),
        local1480.addEventListener("change", () => (local1504 = true)),
        toolParameters_readToolParameters("door-create").then((arg793) => {
          if (!(
            !arg793 ||
            local1442 !== local1503 ||
            local1504 ||
            arg756.doc.state !== local1479
          )) {
            for (let local1540 of [
              "scope",
              "material",
              "woodHingeMode",
              "series",
              "joinery",
              "mount-all",
              "mount-left",
              "mount-right",
              "mount-top",
              "mount-bottom",
            ]) {
              let local1541 = local1480.elements[local1540],
                local1542 = arg793[local1540];
              local1541?.options &&
                Array.from(local1541.options).some(
                  (arg794) => arg794.value === local1542,
                ) &&
                !(local1540 === "mount-bottom" && local1500) &&
                (local1541.value = local1542);
            }
            for (let [local1543, local1544, local1545] of [
              ["count", 1, 20],
              ["thickness", 6, 40],
              ["infillThickness", 2, 8],
              ["gap", 1, 10],
              ["reveal", 1, 10],
            ]) {
              let local1546 = Number(arg793[local1543]),
                local1547 = local1480.elements[local1543];
              arg793[local1543] !== void 0 &&
                Number.isFinite(local1546) &&
                local1546 >= local1544 &&
                local1546 <= local1545 &&
                local1546 * 2 === Math.round(local1546 * 2) &&
                !(
                  local1543 === "count" &&
                  (!Number.isInteger(local1546) ||
                    local1546 * 50 > arg772.openingWidth)
                ) &&
                (local1547.value = String(local1546));
            }
            (local1494.value === "row" &&
              !local1435.some(
                (arg795) =>
                  arg795.id !== arg772.id &&
                  arg795.profileIds.some((arg796) =>
                    arg772.profileIds.includes(arg796),
                  ),
              ) &&
              (local1494.value = "one"),
              local1494.value === "row" &&
                Number(local1484.value) < 2 &&
                (local1484.value = "2"),
              local1500 && (local1480.elements["mount-bottom"].value = "inset"),
              fn216(),
              fn217());
          }
        }));
    };
  return (
    fn212(),
    {
      hint: "门 · 点击开口中的＋标记配置门扇；可在相邻开口继续安装",
      up() {
        let local1548 = fn213(arg756.input.pointer.x, arg756.input.pointer.y);
        local1548
          ? fn214(local1548)
          : arg756.ui.message("请点击可见柜架开口内的＋标记。", true);
      },
      cancel() {
        (cancelAnimationFrame(local1441),
          local1442?.close(),
          local1431.remove(),
          local1430.clearPreview());
      },
    }
  );
}
import * as THREE_17 from "three";
var value19 = {};
function fn56(arg797, { series: arg798 = "" } = {}) {
  let local1549 = arg797.viewport.el,
    local1550 = appLogger_m("div", {
      class: "three-way-layer",
      "data-three-way-layer": "",
    }),
    local1551 = appLogger_m("p", {
      class: "three-way-status",
      "data-three-way-status": "",
    }),
    local1552 = appLogger_m("select", {
      "aria-label": "三通规格",
      "data-three-way-series": "",
    });
  for (let [local1566, local1567] of [
    ["", "自动匹配全部规格"],
    ["2020", "2020 · M6×16"],
    ["3030", "3030 · M8×16"],
    ["4040", "4040 · M8×20"],
  ])
    local1552.append(
      appLogger_m("option", {
        value: local1566,
        text: local1567,
      }),
    );
  local1552.value = arg798;
  let local1553 = appLogger_m(
      "select",
      {
        "aria-label": "三通安装方式",
        "data-three-way-mode": "",
      },
      appLogger_m("option", {
        value: "continuous",
        text: "连续安装",
      }),
      appLogger_m("option", {
        value: "single",
        text: "安装一次后退出",
      }),
    ),
    local1554 = appLogger_m("button", {
      type: "button",
      "data-three-way-catalog": "",
      text: "三通型号",
      onclick: () => {
        (arg797.viewport.clearPreview(), arg797.library.open("CORNER_PIECE"));
      },
    }),
    local1555 = appLogger_m("button", {
      type: "button",
      "data-three-way-exit": "",
      text: "关闭",
      onclick: () => arg797.input.activate("select"),
    }),
    local1556 = appLogger_m(
      "header",
      {},
      appLogger_m("span", {
        text: "三通安装",
      }),
      local1555,
    ),
    local1557 = appLogger_m(
      "div",
      {
        class: "floating-window-body",
      },
      appLogger_m(
        "label",
        {
          class: "floating-field",
        },
        appLogger_m("span", {
          text: "三通规格",
        }),
        local1552,
      ),
      appLogger_m(
        "label",
        {
          class: "floating-field",
        },
        appLogger_m("span", {
          text: "安装模式",
        }),
        local1553,
      ),
      local1551,
    ),
    local1558 = appLogger_m(
      "div",
      {
        class: "floating-window-footer dialog-buttons",
      },
      local1554,
    ),
    local1559 = appLogger_m(
      "section",
      {
        class: "floating-tool-window three-way-controls",
        "aria-label": "三通安装",
        "data-three-way-controls": "",
      },
      local1556,
      local1557,
      local1558,
    ),
    local1560 = [],
    local1561 = [],
    local1562 = false,
    local1563 = null;
  function fn218() {
    if (!local1562) {
      arg797.viewport.clearPreview();
      try {
        ((local1560 = geometryCore_C(
          arg797.doc.state,
          [],
          arg797.connectionRecipes,
        ).filter(
          (arg799) => !local1552.value || arg799.series === local1552.value,
        )),
          (local1551.textContent = local1560.length
            ? local1560.length + " 处可安装 · 点击交点"
            : "当前工程没有可安装的三通交点"));
      } catch (local1568) {
        ((local1560 = []),
          (local1551.textContent = local1568.message),
          arg797.ui.message(local1568.message, true));
      }
      (local1550.replaceChildren(),
        (local1561 = local1560.map((arg800) => {
          let local1569 = "安装 " + arg800.series + " 三通，三根型材端面攻丝",
            local1570 = appLogger_m(
              "button",
              {
                type: "button",
                class: "three-way-marker",
                "data-three-way-marker": "",
                "data-three-way-series": arg800.series,
                "aria-label": local1569,
                title: local1569,
                onmouseenter: () => {
                  if (!arg800.position || !arg800.quaternion) return;
                  let local1571 = geometryCore_E(arg800.series),
                    local1572 = {
                      id: "three-way-preview",
                      type: "component",
                      componentId: local1571.id,
                      name: local1571.name,
                      position: arg800.position,
                      quaternion: arg800.quaternion,
                      hidden: false,
                      locked: false,
                    };
                  arg797.viewport.previewEntities([local1572], {
                    ...arg797.doc.state,
                    definitions: {
                      ...arg797.doc.state.definitions,
                      [local1571.id]: local1571,
                    },
                    entities: [...arg797.doc.state.entities, local1572],
                  });
                },
                onmouseleave: () => arg797.viewport.clearPreview(),
                onclick: (arg801) => {
                  arg801?.stopPropagation();
                  try {
                    arg797.viewport.clearPreview();
                    let local1573 = geometryCore_D(
                      arg797.doc,
                      arg800,
                      geometryCore_E(arg800.series),
                      arg797.connectionRecipes,
                    );
                    (arg797.doc.select([local1573]),
                      arg797.ui.message(
                        "已安装 " +
                          arg800.series +
                          " 三通，三根端面攻丝；可撤销。",
                      ),
                      local1553.value === "single" &&
                        arg797.input.activate("select"));
                  } catch (local1574) {
                    arg797.ui.message(local1574.message, true);
                  }
                },
              },
              appLogger_m("span", {
                text: "+",
              }),
            );
          return (
            local1550.append(local1570),
            {
              candidate: arg800,
              button: local1570,
            }
          );
        })),
        fn219());
    }
  }
  function fn219() {
    for (let { candidate: local1575, button: local1576 } of local1561) {
      let local1577 = arg797.viewport.project(
        new THREE_17.Vector3(...local1575.center),
      );
      ((local1576.style.left = local1577.x + "px"),
        (local1576.style.top = local1577.y + "px"),
        (local1576.hidden =
          local1577.z < -1 ||
          local1577.z > 1 ||
          local1577.x < 0 ||
          local1577.y < 0 ||
          local1577.x > local1549.clientWidth ||
          local1577.y > local1549.clientHeight));
    }
  }
  local1552.addEventListener("change", fn218);
  let local1564 = arg797.doc.on("change", fn218),
    local1565;
  return {
    hint: "三通 · 点击交点安装；可连续安装，Esc 退出",
    reposition: fn219,
    activate() {
      (arg797.library.close(),
        local1549.append(local1550),
        (document.body || local1549).append(local1559),
        typeof innerWidth == "number" &&
          typeof addEventListener == "function" &&
          (local1563 = dialogUtils_enhanceDialogWindow(local1559, local1556, {
            remember: value19,
          })),
        arg797.viewport.controls.addEventListener("change", fn219),
        (local1565 = new ResizeObserver(fn219)),
        local1565.observe(local1549),
        fn218());
    },
    cancel() {
      ((local1562 = true),
        local1564(),
        local1563?.(),
        (local1563 = null),
        arg797.viewport.controls.removeEventListener("change", fn219),
        local1565?.disconnect(),
        arg797.viewport.clearPreview(),
        local1550.remove(),
        local1559.remove());
    },
  };
}
import * as THREE_18 from "three";
import * as THREE_19 from "three";
var value20 = new WeakMap();
function fn57(arg802, arg803) {
  let local1578 = [];
  for (let local1579 of arg802.objects.values())
    local1579.visible &&
      local1579.traverse((arg804) => {
        arg804.isMesh && arg804.userData.entityId && local1578.push(arg804);
      });
  return local1578;
}
function fn58(arg805, arg806) {
  let local1580 = value20.get(arg805);
  if (
    (local1580 || ((local1580 = {}), value20.set(arg805, local1580)),
    local1580[arg806])
  )
    return local1580[arg806];
  let local1581 = [],
    local1582 = arg806 ? 1 : 0,
    local1583 = new THREE_19.Vector3(),
    local1584 = new THREE_19.Vector3(),
    local1585 = new THREE_19.Vector3();
  return (
    arg805.traverse((arg807) => {
      if (!arg807.isMesh || !arg807.userData.entityId) return;
      let local1586 = arg807.geometry,
        local1587 = local1586?.getAttribute("position"),
        local1588 = local1586?.getIndex();
      if (!local1587) return;
      let local1589 = local1588 ? local1588.count : local1587.count;
      for (let local1590 = 0; local1590 < local1589; local1590 += 3)
        (local1583.fromBufferAttribute(
          local1587,
          local1588 ? local1588.getX(local1590) : local1590,
        ),
          local1584.fromBufferAttribute(
            local1587,
            local1588 ? local1588.getX(local1590 + 1) : local1590 + 1,
          ),
          local1585.fromBufferAttribute(
            local1587,
            local1588 ? local1588.getX(local1590 + 2) : local1590 + 2,
          ),
          !(
            Math.max(
              Math.abs(local1583.z - local1582),
              Math.abs(local1584.z - local1582),
              Math.abs(local1585.z - local1582),
            ) > 0.0001 ||
            Math.abs(
              (local1584.x - local1583.x) * (local1585.y - local1583.y) -
                (local1584.y - local1583.y) * (local1585.x - local1583.x),
            ) < 0.0001
          ) &&
            local1581.push({
              child: arg807,
              point: new THREE_19.Vector3()
                .addVectors(local1583, local1584)
                .add(local1585)
                .multiplyScalar(1 / 3),
            }));
    }),
    local1581.sort(
      (arg808, arg809) =>
        Math.atan2(arg808.point.y, arg808.point.x) -
        Math.atan2(arg809.point.y, arg809.point.x),
    ),
    (local1580[arg806] =
      local1581.length <= 24
        ? local1581
        : Array.from(
            {
              length: 24,
            },
            (arg810, arg811) =>
              local1581[Math.floor((arg811 * local1581.length) / 24)],
          )),
    local1580[arg806]
  );
}
function fn59(arg812, arg813, arg814) {
  let local1591 = arg813.entities.find(
      (arg815) => arg815.id === arg814.hostEntityId,
    ),
    local1592 = arg812.objects?.get(local1591?.id);
  if (!local1591 || !local1592?.visible) return false;
  let local1593 = new THREE_19.Vector3(...arg814.center),
    local1594 = new THREE_19.Vector3(0, 0, arg814.end ? 1 : -1).applyQuaternion(
      new THREE_19.Quaternion(...local1591.quaternion),
    );
  if (
    new THREE_19.Vector3()
      .subVectors(arg812.camera.position, local1593)
      .dot(local1594) <
    Math.max(0.01, arg812.camera.position.distanceTo(local1593) * 0.015)
  )
    return false;
  local1592.updateMatrixWorld(true);
  let local1595 = fn57(arg812, arg813);
  for (let { child: local1596, point: local1597 } of fn58(
    local1592,
    arg814.end,
  )) {
    let local1598 = local1597.clone().applyMatrix4(local1596.matrixWorld),
      local1599 = arg812.project(local1598);
    if (
      local1599.z < -1 ||
      local1599.z > 1 ||
      local1599.x < 0 ||
      local1599.y < 0 ||
      local1599.x > arg812.el.clientWidth ||
      local1599.y > arg812.el.clientHeight
    )
      continue;
    arg812.setRay(local1599.x, local1599.y);
    let local1600 = arg812.ray.intersectObjects(local1595, false)[0];
    if (
      !local1600?.object.isMesh ||
      !local1600.face ||
      local1600.object.userData.entityId !== local1591.id ||
      local1600.point.distanceTo(local1598) > 0.35
    )
      continue;
    if (
      local1600.face.normal
        .clone()
        .applyNormalMatrix(
          new THREE_19.Matrix3().getNormalMatrix(local1600.object.matrixWorld),
        )
        .normalize()
        .dot(local1594) > 0.92
    )
      return true;
  }
  return false;
}
function fn60(arg816, { definition: arg817 } = {}) {
  let local1601 = arg816.viewport.el,
    local1602 = appLogger_m("div", {
      class: "end-cap-layer",
      "data-end-cap-layer": "",
    }),
    local1603 = appLogger_m("span", {
      class: "three-way-status",
    }),
    local1604 = appLogger_m(
      "select",
      {
        "aria-label": "端盖安装方式",
      },
      appLogger_m("option", {
        value: "continuous",
        text: "连续安装",
      }),
      appLogger_m("option", {
        value: "single",
        text: "安装一次后退出",
      }),
    ),
    local1605 = arg817?.endCapSpec,
    local1606 =
      local1605?.material === "acrylic"
        ? appLogger_m("input", {
            type: "number",
            min: "1",
            max: "20",
            step: "0.5",
            value: local1605.thicknessMm,
            "aria-label": "亚克力厚度 mm",
            title: "图纸未标厚度；默认 3 mm，可调整",
          })
        : null,
    local1607 = appLogger_m(
      "div",
      {
        class: "three-way-controls",
      },
      appLogger_m("strong", {
        text: local1605 ? arg817.name + " 安装" : "端盖安装",
      }),
      ...(local1606
        ? [appLogger_m("label", {}, "厚度 mm（图纸未标，默认 3） ", local1606)]
        : []),
      local1604,
      local1603,
      appLogger_m("button", {
        type: "button",
        text: "退出",
        onclick: () => arg816.input.activate("select"),
      }),
    ),
    local1608 = [],
    local1609 = [],
    local1610 = false,
    local1611;
  function fn220() {
    return local1606
      ? geometryCore_ja(
          local1605.material,
          local1605.series,
          local1605.color,
          Number(local1606.value),
        )
      : arg817;
  }
  function fn221() {
    if (!local1610) {
      (arg816.viewport.clearPreview(),
        local1602.replaceChildren(),
        (local1609 = []));
      try {
        let local1613 = fn220();
        ((local1608 = geometryCore_ka(
          arg816.doc.state,
          local1613,
          arg816.connectionRecipes,
        )),
          (local1603.textContent = local1608.length
            ? local1608.length + " 个可安装端面 · 点击箭头"
            : local1613.endCapSpec
              ? local1613.endCapSpec.fastener &&
                Number(local1613.endCapSpec.fastener.split("×")[1]) <=
                  local1613.endCapSpec.thicknessMm
                ? "板厚不小于螺丝长度，无法有效攻丝安装"
                : local1613.endCapSpec.material === "aluminum" &&
                    ["4545", "5050"].includes(local1613.endCapSpec.series)
                  ? "M12×25 端攻丝与真实中心孔未核实，不能安装"
                  : "当前工程无匹配且未遮挡的真实孔位端面"
              : "原目录型号无匹配截面与插柱安装基准，不能自动安装"));
        for (let local1614 of local1608) {
          let local1615 =
              "安装 " +
              local1613.name +
              " · " +
              (local1614.end ? "末端" : "起点端"),
            local1616 = appLogger_m(
              "button",
              {
                type: "button",
                class: "end-cap-marker",
                "data-end-cap-marker": "",
                "aria-label": local1615,
                title: local1615,
                onmouseenter: () => {
                  let local1617 = {
                    id: "end-cap-preview",
                    type: "component",
                    componentId: local1613.id,
                    name: local1613.name,
                    position: local1614.position,
                    quaternion: local1614.quaternion,
                    hidden: false,
                    locked: false,
                  };
                  arg816.viewport.previewEntities([local1617], {
                    ...arg816.doc.state,
                    definitions: {
                      ...arg816.doc.state.definitions,
                      [local1613.id]: local1613,
                    },
                    entities: [...arg816.doc.state.entities, local1617],
                  });
                },
                onmouseleave: () => arg816.viewport.clearPreview(),
                onclick: (arg818) => {
                  if (
                    (arg818.stopPropagation(),
                    !fn59(arg816.viewport, arg816.doc.state, local1614))
                  ) {
                    arg816.ui.message("请从无遮挡的真实型材端面安装", true);
                    return;
                  }
                  try {
                    arg816.viewport.clearPreview();
                    let local1618 = geometryCore_la(
                      arg816.doc,
                      local1614,
                      fn220(),
                      arg816.connectionRecipes,
                    );
                    (arg816.doc.select([local1618]),
                      arg816.ui.message(
                        "已安装 " + local1613.name + "；可撤销。",
                      ),
                      local1604.value === "single" &&
                        arg816.input.activate("select"));
                  } catch (local1619) {
                    arg816.ui.message(local1619.message, true);
                  }
                },
              },
              appLogger_m("span", {
                text: "➜",
              }),
            );
          (local1602.append(local1616),
            local1609.push({
              candidate: local1614,
              button: local1616,
            }));
        }
        fn222();
      } catch (local1620) {
        ((local1603.textContent = local1620.message),
          arg816.ui.message(local1620.message, true));
      }
    }
  }
  function fn222() {
    let local1621 = [];
    for (let { candidate: local1628, button: local1629 } of local1609) {
      let local1630 = arg816.viewport.project(
        new THREE_18.Vector3(...local1628.center),
      );
      ((local1629.style.left = local1630.x + "px"),
        (local1629.style.top = local1630.y + "px"),
        (local1629.hidden =
          local1630.z < -1 ||
          local1630.z > 1 ||
          local1630.x < 0 ||
          local1630.y < 0 ||
          local1630.x > local1601.clientWidth ||
          local1630.y > local1601.clientHeight ||
          !fn59(arg816.viewport, arg816.doc.state, local1628)),
        local1629.hidden || local1621.push(local1630));
    }
    let local1622 = local1607.offsetWidth,
      local1623 = local1607.offsetHeight,
      local1624 = local1601.clientWidth,
      local1625 = local1601.clientHeight,
      local1626 = [
        [12, 28],
        [local1624 - local1622 - 12, 28],
        [12, local1625 - local1623 - 12],
        [local1624 - local1622 - 12, local1625 - local1623 - 12],
      ],
      local1627 = local1626
        .map(([arg819, arg820]) => ({
          x: arg819,
          y: arg820,
          hits: local1621.filter(
            (arg821) =>
              arg821.x > arg819 - 24 &&
              arg821.x < arg819 + local1622 + 24 &&
              arg821.y > arg820 - 24 &&
              arg821.y < arg820 + local1623 + 24,
          ).length,
        }))
        .sort((arg822, arg823) => arg822.hits - arg823.hits)[0];
    local1627 &&
      ((local1607.style.left = local1627.x + "px"),
      (local1607.style.top = local1627.y + "px"));
  }
  local1606?.addEventListener("change", fn221);
  let local1612 = arg816.doc.on("change", fn221);
  return (
    toolParameters_bindToolParameterInputs(
      "end-cap",
      {
        thickness: local1606,
        mode: local1604,
      },
      {
        scope: arg817?.id || "default",
        active: () => !local1610,
        onRestore: fn221,
      },
    ),
    {
      hint: "端盖 · 点击端面箭头安装；Esc 退出",
      reposition: fn222,
      activate() {
        (arg816.library.close(),
          local1601.append(local1602, local1607),
          arg816.viewport.controls.addEventListener("change", fn222),
          (local1611 = new ResizeObserver(fn222)),
          local1611.observe(local1601),
          fn221());
      },
      cancel() {
        ((local1610 = true),
          local1612(),
          arg816.viewport.controls.removeEventListener("change", fn222),
          local1611?.disconnect(),
          arg816.viewport.clearPreview(),
          local1602.remove(),
          local1607.remove());
      },
    }
  );
}
import * as THREE_20 from "three";
function fn61(arg824, { definition: arg825, studDefinition: arg826 = null }) {
  let local1631 = arg824.viewport.el,
    local1632 = appLogger_m("div", {
      class: "end-cap-layer",
      "data-floor-layer": "",
    }),
    local1633 = appLogger_m("span", {
      class: "three-way-status",
    }),
    local1634 = geometryCore_Va(arg825),
    local1635 = ["threaded-stem", "center-thread"].includes(local1634.mount)
      ? appLogger_m("input", {
          type: "number",
          min: "5",
          max: String(local1634.stemLengthMm),
          step: "1",
          placeholder: "输入深度",
          "aria-label": "用户指定啮合深度 mm",
        })
      : null,
    local1636 = appLogger_m("input", {
      type: "checkbox",
      "aria-label": "型材自动扣除脚杯高度",
    }),
    local1637 = appLogger_m("span", {
      text: "扣除高度（保持总高）",
    }),
    local1638 = appLogger_m(
      "label",
      {
        style:
          "display:inline-flex;align-items:center;gap:4px;cursor:pointer;white-space:nowrap",
        title: "勾选后安装时铝型材自动缩短脚杯/脚轮外露高度，使成品总高不变",
      },
      local1636,
      local1637,
    ),
    local1639 = appLogger_m(
      "select",
      {
        "aria-label": "放置方式",
      },
      appLogger_m("option", {
        value: "continuous",
        text: "连续放置",
      }),
      appLogger_m("option", {
        value: "single",
        text: "放置一次后退出",
      }),
    ),
    local1640 = appLogger_m(
      "div",
      {
        class: "three-way-controls",
      },
      appLogger_m("strong", {
        text: arg825.name + " · 端面定位",
      }),
      ...(local1634.version === 2
        ? [
            appLogger_m("span", {
              text:
                local1634.thread +
                " 单端攻丝深 60 mm · 实际旋入 " +
                Math.min(50, local1634.usableStemMm) +
                " mm",
            }),
          ]
        : []),
      ...(local1635
        ? [appLogger_m("label", {}, "啮合深度 mm（须按工艺指定） ", local1635)]
        : []),
      local1638,
      local1639,
      local1633,
      appLogger_m("button", {
        type: "button",
        text: "退出",
        onclick: () => arg824.input.activate("select"),
      }),
    ),
    local1641 = [],
    local1642 = false,
    local1643;
  function fn223() {
    return local1635?.value ? Number(local1635.value) : null;
  }
  function fn224() {
    if (local1642) return;
    (arg824.viewport.clearPreview(),
      local1632.replaceChildren(),
      (local1641 = []));
    let local1645 = geometryCore_Xa(
        arg824.doc.state,
        arg825,
        arg824.connectionRecipes,
        fn223(),
      ),
      local1646 =
        arg824.doc.state.connections?.filter(
          (arg827) => arg827.kind === "floor-mount",
        ).length || 0,
      local1647 = local1645.length ? geometryCore_Wa(arg825, local1645[0]) : 0;
    ((local1637.textContent =
      local1647 > 0
        ? "扣除高度 " + local1647 + " mm（保持总高）"
        : "扣除高度（保持总高）"),
      (local1633.textContent =
        local1634.version === 2
          ? local1645.filter((arg828) => arg828.canTap).length +
            " 个可装端面，" +
            local1645.filter((arg829) => !arg829.canTap).length +
            " 个待核实；" +
            (!local1645.length && local1646
              ? "当前已有 " +
                local1646 +
                " 处脚杯/脚轮安装；如需更换，请先删除旧件。"
              : "端面箭头可预览")
          : local1645.length
            ? local1645.length + " 个向下端面 · 悬停预览，点击定位"
            : "没有适配的向下型材端面"));
    for (let local1648 of local1645) {
      let local1649 = geometryCore_Wa(arg825, local1648),
        local1650 =
          arg825.name +
          " · " +
          local1648.reason +
          (local1636.checked && local1649 > 0
            ? " · 将扣减型材 " + local1649 + " mm"
            : ""),
        local1651 = appLogger_m(
          "button",
          {
            type: "button",
            class: "end-cap-marker",
            "data-floor-marker": "",
            "aria-label": local1650,
            title: local1650,
            onmouseenter: () => {
              let local1652 =
                  local1636.checked && local1649 > 0
                    ? new THREE_20.Vector3(0, 0, 1)
                        .applyQuaternion(
                          new THREE_20.Quaternion(...local1648.quaternion),
                        )
                        .multiplyScalar(-local1649)
                    : new THREE_20.Vector3(),
                local1653 = new THREE_20.Vector3(...local1648.position)
                  .add(local1652)
                  .toArray(),
                local1654 = local1648.studPosition
                  ? new THREE_20.Vector3(...local1648.studPosition)
                      .add(local1652)
                      .toArray()
                  : null,
                local1655 = {
                  id: "floor-preview",
                  type: "component",
                  componentId: arg825.id,
                  name: arg825.name,
                  position: local1653,
                  quaternion: local1648.quaternion,
                  hidden: false,
                  locked: false,
                },
                local1656 =
                  local1648.canTap &&
                  local1634.mount === "center-thread" &&
                  arg826
                    ? {
                        id: "floor-stud-preview",
                        type: "component",
                        componentId: arg826.id,
                        name: arg826.name,
                        position: local1654,
                        quaternion: local1648.studQuaternion,
                        hidden: false,
                        locked: false,
                      }
                    : null,
                local1657 = local1656 ? [local1655, local1656] : [local1655];
              arg824.viewport.previewEntities(local1657, {
                ...arg824.doc.state,
                definitions: {
                  ...arg824.doc.state.definitions,
                  [arg825.id]: arg825,
                  ...(local1656
                    ? {
                        [arg826.id]: arg826,
                      }
                    : {}),
                },
                entities: [...arg824.doc.state.entities, ...local1657],
              });
            },
            onmouseleave: () => arg824.viewport.clearPreview(),
            onclick: (arg830) => {
              if (
                (arg830.stopPropagation(),
                !fn59(arg824.viewport, arg824.doc.state, local1648))
              ) {
                arg824.ui.message("请从无遮挡的真实型材端面安装", true);
                return;
              }
              if (local1634.version === 2 && !local1648.canTap) {
                arg824.ui.message(local1648.reason, true);
                return;
              }
              if (
                local1648.fit &&
                !local1648.canTap &&
                (local1634.mount === "threaded-stem" || fn223() != null)
              ) {
                arg824.ui.message(
                  "请先输入 5–25 mm 啮合深度，再生成 " +
                    local1634.thread +
                    " 端面攻丝",
                  true,
                );
                return;
              }
              try {
                arg824.viewport.clearPreview();
                let local1658 = local1636.checked,
                  local1659 = geometryCore_Ya(
                    arg824.doc,
                    local1648,
                    arg825,
                    arg824.connectionRecipes,
                    fn223(),
                    arg826,
                    {
                      deductHeight: local1658,
                    },
                  );
                arg824.doc.select([local1659]);
                let local1660 =
                  local1658 && local1649 > 0
                    ? "；型材已自动扣减 " + local1649 + " mm（保持总高）"
                    : "";
                (arg824.ui.message(
                  local1648.canTap
                    ? "已安装" +
                        arg825.name +
                        "，" +
                        local1634.thread +
                        " 单端攻丝 " +
                        (local1634.version === 2 ? 60 : fn223()) +
                        " mm、实际旋入 " +
                        (local1634.version === 2
                          ? local1648.engagementMm
                          : fn223()) +
                        " mm" +
                        local1660 +
                        "；可撤销。"
                    : "已将" +
                        arg825.name +
                        "定位在端面" +
                        local1660 +
                        "；未生成攻丝，需核实转接件。",
                ),
                  local1639.value === "single" &&
                    arg824.input.activate("select"));
              } catch (local1661) {
                arg824.ui.message(local1661.message, true);
              }
            },
          },
          appLogger_m("span", {
            text: "➜",
          }),
        );
      (local1632.append(local1651),
        local1641.push({
          candidate: local1648,
          button: local1651,
        }));
    }
    fn225();
  }
  function fn225() {
    let local1662 = [];
    for (let { candidate: local1669, button: local1670 } of local1641) {
      let local1671 = arg824.viewport.project(
        new THREE_20.Vector3(...local1669.center),
      );
      ((local1670.style.left = local1671.x + "px"),
        (local1670.style.top = local1671.y + "px"),
        (local1670.hidden =
          local1671.z < -1 ||
          local1671.z > 1 ||
          local1671.x < 0 ||
          local1671.y < 0 ||
          local1671.x > local1631.clientWidth ||
          local1671.y > local1631.clientHeight ||
          !fn59(arg824.viewport, arg824.doc.state, local1669)),
        local1670.hidden || local1662.push(local1671));
    }
    let local1663 = local1640.offsetWidth,
      local1664 = local1640.offsetHeight,
      local1665 = local1631.clientWidth,
      local1666 = local1631.clientHeight,
      local1667 = [
        [12, 28],
        [local1665 - local1663 - 12, 28],
        [12, local1666 - local1664 - 12],
        [local1665 - local1663 - 12, local1666 - local1664 - 12],
      ],
      local1668 = local1667
        .map(([arg831, arg832]) => ({
          x: arg831,
          y: arg832,
          hits: local1662.filter(
            (arg833) =>
              arg833.x > arg831 - 24 &&
              arg833.x < arg831 + local1663 + 24 &&
              arg833.y > arg832 - 24 &&
              arg833.y < local1664 + arg832 + 24,
          ).length,
        }))
        .sort((arg834, arg835) => arg834.hits - arg835.hits)[0];
    local1668 &&
      ((local1640.style.left = local1668.x + "px"),
      (local1640.style.top = local1668.y + "px"));
  }
  (local1635?.addEventListener("input", fn224),
    local1636.addEventListener("change", fn224));
  let local1644 = arg824.doc.on("change", fn224);
  return (
    toolParameters_bindToolParameterInputs(
      "floor",
      {
        depth: local1635,
        mode: local1639,
        deduct: local1636,
      },
      {
        scope: arg825.id,
        active: () => !local1642,
        onRestore: fn224,
      },
    ),
    {
      hint:
        local1634.version === 2
          ? "脚杯 / 轮子 · 点击适配型材端面箭头安装；Esc 退出"
          : "地脚/脚轮 · 点击向下端面箭头定位；Esc 退出",
      reposition: fn225,
      activate() {
        (arg824.library.close(),
          local1631.append(local1632, local1640),
          arg824.viewport.controls.addEventListener("change", fn225),
          (local1643 = new ResizeObserver(fn225)),
          local1643.observe(local1631),
          fn224());
      },
      cancel() {
        ((local1642 = true),
          local1644(),
          arg824.viewport.controls.removeEventListener("change", fn225),
          local1643?.disconnect(),
          arg824.viewport.clearPreview(),
          local1632.remove(),
          local1640.remove());
      },
    }
  );
}
import * as THREE_21 from "three";
import {
  Matrix4 as three_Matrix4,
  Quaternion as three_Quaternion,
  Vector3 as three_Vector3,
} from "three";
var value21 = 0.05,
  fn62 = (arg836, arg837) =>
    arg836?.length === arg837 && arg836.every(Number.isFinite),
  fn63 = (arg838, arg839) => [
    [0, 0],
    [arg838, 0],
    [arg838, arg839],
    [0, arg839],
  ];
function fn64(arg840, arg841) {
  let local1672 = arg840.scale || [1, 1, 1];
  if (
    !fn62(arg840.position, 3) ||
    !fn62(arg840.quaternion, 4) ||
    Math.abs(Math.hypot(...arg840.quaternion) - 1) > 0.000001 ||
    !fn62(local1672, 3) ||
    local1672.some((arg842) => Math.abs(arg842) < 0.000001)
  )
    throw Error("板件或光轴的变换无效");
  return modelTransforms_buildEntityTransformMatrix(arg840, arg841);
}
function fn65(arg843, arg844, arg845, arg846 = 32) {
  let local1673 = arg845 / 2,
    local1674 = [];
  for (let local1675 = 0; local1675 < arg846; local1675++) {
    let local1676 = (-2 * Math.PI * local1675) / arg846;
    local1674.push([
      Math.round((arg843 + local1673 * Math.cos(local1676)) * 10000) / 10000,
      Math.round((arg844 + local1673 * Math.sin(local1676)) * 10000) / 10000,
    ]);
  }
  return local1674;
}
function fn66(
  arg847,
  arg848,
  arg849,
  arg850 = null,
  {
    pointsPerRod: arg851 = 2,
    endMarginMm: arg852 = 30,
    shortDiameter: arg853 = null,
    offsetSign: arg854 = 1,
    cutHoles: arg855 = true,
  } = {},
) {
  if (![2, 3].includes(arg851) || !Number.isFinite(arg852) || arg852 < 0)
    throw Error("每根轴选择 2 或 3 个点，并输入非负端部余量");
  if (!arg849 || (arg850 && arg849 === arg850)) throw Error("请选择有效的光轴");
  let fn226 = (arg856) =>
      arg847.entities.find(
        (arg857) => arg857.id === arg856 && !arg857.hidden && !arg857.locked,
      ),
    local1677 = fn226(arg848),
    local1678 = arg847.definitions[local1677?.componentId],
    local1679 =
      local1677?.type === "component" && local1678?.kind === "board"
        ? local1678.pegboard
        : null;
  if (!local1677 || !(["face", "panel"].includes(local1677.type) || local1679))
    throw Error("请选择可编辑的面板或洞洞板");
  let local1680 = local1679
      ? [local1679.width, local1679.height, local1679.thickness]
      : local1677.size,
    local1681 =
      local1677.type === "face"
        ? local1677.polygon
        : local1680 && fn63(local1680[0], local1680[1]),
    local1682 = local1677.type === "face" ? local1677.depth : local1680?.[2];
  if (
    !Number.isFinite(local1682) ||
    !local1682 ||
    local1681?.length < 3 ||
    !local1681?.every((arg858) => fn62(arg858, 2)) ||
    (local1677.type !== "face" && local1680.some((arg859) => arg859 <= 0))
  )
    throw Error("板件须有有效的外轮廓和板厚");
  let local1683 = fn64(local1677, arg847),
    local1684 = local1683.clone().invert(),
    local1685 = [0, 1, 2].map((arg860) =>
      new three_Vector3().setFromMatrixColumn(local1683, arg860).length(),
    ),
    local1686 = (
      local1679
        ? materialCatalog_l(materialCatalog_o(local1679))
        : materialCatalog_m(local1677)?.holes || []
    ).filter((arg861) => arg861.shape !== "slot"),
    local1687 =
      local1686.length > 0 &&
      (local1679
        ? local1679.holeShape !== "slot"
        : local1677.pegboard?.holeShape !== "slot"),
    local1688 = (arg850 ? [arg849, arg850] : [arg849]).map((arg862) => {
      let local1721 = fn226(arg862),
        local1722 = arg847.definitions[local1721?.componentId],
        local1723 = local1722?.shaftGuardSpec;
      if (
        local1721?.type !== "component" ||
        local1723?.kind !== "shaft" ||
        local1721.scale?.some((arg863) => Math.abs(arg863 - 1) > 0.000001)
      )
        throw Error("请选择未缩放的光轴");
      geometryCore_Aa(local1722);
      let local1724 = fn64(local1721, arg847),
        local1725 = new three_Vector3()
          .applyMatrix4(local1724)
          .applyMatrix4(local1684),
        local1726 = new three_Vector3(0, 0, local1723.lengthMm)
          .applyMatrix4(local1724)
          .applyMatrix4(local1684);
      return {
        id: arg862,
        start: local1725,
        end: local1726,
        diameter: local1723.diameter,
      };
    }),
    local1689 = local1688[0].diameter,
    local1690 = local1689 / 2;
  if (local1688.some((arg864) => arg864.diameter !== local1689))
    throw Error("请选择直径相同的光轴");
  let local1691 = geometryCore_Ea(local1689);
  if (!local1691.length)
    throw Error("Ø" + local1689 + " 光轴暂无匹配的十字固定夹规格");
  let local1692 = arg853 && local1691.includes(arg853) ? arg853 : null;
  if (!local1692) {
    if (local1687) {
      let local1727 = Math.max(...local1686.map((arg865) => arg865.diameter));
      local1692 =
        [...local1691].reverse().find((arg866) => arg866 <= local1727 + 0.5) ||
        local1691[0];
    } else
      local1692 = local1691.includes(8)
        ? 8
        : local1691.includes(local1689)
          ? local1689
          : local1691[0];
  }
  let local1693 = geometryCore_Ca(local1689, local1692)[0];
  if (!local1693)
    throw Error(
      "十字固定夹没有 Ø" + local1689 + " × Ø" + local1692 + " 的规格",
    );
  let local1694 = geometryCore_xa[local1692] || geometryCore_wa[local1692];
  if (!local1694) throw Error("不支持生成 Ø" + local1692 + " 短穿轴");
  let local1695 = geometryCore_za(local1693),
    local1696 =
      Math.abs((local1688[0].end.x - local1688[0].start.x) * local1685[0]) >
      Math.abs((local1688[0].end.y - local1688[0].start.y) * local1685[1])
        ? 0
        : 1,
    local1697 = 1 - local1696;
  for (let { start: local1728, end: local1729 } of local1688) {
    let local1730 =
        Math.abs(
          local1729.getComponent(local1696) - local1728.getComponent(local1696),
        ) * local1685[local1696],
      local1731 = Math.hypot(
        (local1729.getComponent(local1697) -
          local1728.getComponent(local1697)) *
          local1685[local1697],
        (local1729.z - local1728.z) * local1685[2],
      );
    if (
      local1730 <= value21 ||
      local1731 > Math.min(value21, local1730 * 0.0001)
    )
      throw Error("光轴须平行于板面的横向或纵向轴");
  }
  let local1698 = local1688.flatMap(({ start: arg867, end: arg868 }) => [
      arg867,
      arg868,
    ]),
    local1699 = Math.min(0, local1682),
    local1700 = Math.max(0, local1682),
    local1701 = local1698.every(
      (arg869) => (local1699 - arg869.z) * local1685[2] >= local1690 - 0.000001,
    ),
    local1702 = local1698.every(
      (arg870) => (arg870.z - local1700) * local1685[2] >= local1690 - 0.000001,
    );
  if (!local1701 && !local1702)
    throw Error("光轴须在板件同一侧，并与板件保持无交叠");
  let local1703 = local1701 ? local1699 : local1700,
    local1704 = local1701 ? local1700 : local1699,
    local1705 = local1701 ? -1 : 1,
    local1706 = Math.max(
      0,
      ...local1698.map(
        (arg871) => Math.abs(arg871.z - local1703) * local1685[2] - local1690,
      ),
    ),
    local1707 = local1688.map(({ start: arg872, end: arg873 }) =>
      [arg872.getComponent(local1696), arg873.getComponent(local1696)].sort(
        (arg874, arg875) => arg874 - arg875,
      ),
    ),
    local1708 = local1681.map((arg876) => arg876[local1696]),
    local1709 = arg852 / local1685[local1696],
    local1710 =
      Math.max(
        Math.min(...local1708),
        ...local1707.map((arg877) => arg877[0]),
      ) + local1709,
    local1711 =
      Math.min(
        Math.max(...local1708),
        ...local1707.map((arg878) => arg878[1]),
      ) - local1709;
  if ((local1711 - local1710) * local1685[local1696] <= value21)
    throw Error("板件与光轴的共同覆盖长度不足，请调小两端净距");
  let local1712 = new three_Vector3(0, 0, local1705)
      .transformDirection(local1683)
      .normalize(),
    local1713 = new three_Vector3()
      .setComponent(local1696, 1)
      .transformDirection(local1683)
      .normalize(),
    local1714 = new three_Vector3()
      .setComponent(local1697, 1)
      .transformDirection(local1683)
      .normalize(),
    local1715 = Math.round((local1692 + 0.5) * 100) / 100,
    local1716 = [],
    local1717 = [],
    local1718 = [],
    local1719 = {
      [local1695.id]: local1695,
    },
    local1720 = 0;
  for (let local1732 of local1688) {
    let local1733 = Math.min(
        local1732.start.getComponent(local1696),
        local1732.end.getComponent(local1696),
      ),
      local1734 = Math.max(
        local1732.start.getComponent(local1696),
        local1732.end.getComponent(local1696),
      ),
      local1735 = local1732.start.getComponent(local1697),
      local1736 = local1693.axisSpacingMm / local1685[local1697],
      local1737 = (local1715 / 2 + 0.5) / local1685[local1697],
      local1738 = [arg854 < 0 ? -1 : 1, arg854 < 0 ? 1 : -1],
      local1739 = local1738[0],
      fn227 = (arg879) => {
        let local1747 = local1735 + arg879 * local1736,
          local1748 =
            arg851 === 2
              ? [local1710, local1711]
              : [local1710, (local1710 + local1711) / 2, local1711];
        for (let local1749 of local1748)
          for (let local1750 of [0, -local1737, local1737]) {
            let local1751 =
              local1696 === 0
                ? [local1749, local1747 + local1750]
                : [local1747 + local1750, local1749];
            if (!materialCatalog_d(local1751, local1681)) return false;
          }
        return true;
      },
      local1740 = local1738.filter(fn227);
    local1740.length && (local1739 = local1740[0]);
    let local1741 = local1714.clone().multiplyScalar(local1739),
      local1742,
      local1743,
      local1744;
    local1689 <= local1692
      ? ((local1744 = local1741.clone()),
        (local1742 = local1713.clone()),
        (local1743 = local1744.clone().cross(local1742).normalize()))
      : ((local1744 = local1741.clone().negate()),
        (local1742 = local1713.clone().cross(local1744).normalize()),
        (local1743 = local1744.clone().cross(local1742).normalize()));
    let local1745 = new three_Quaternion()
        .setFromRotationMatrix(
          new three_Matrix4().makeBasis(local1742, local1743, local1744),
        )
        .toArray(),
      local1746 = new three_Quaternion()
        .setFromUnitVectors(new three_Vector3(0, 0, 1), local1712)
        .toArray();
    for (let local1752 = 0; local1752 < arg851; local1752++) {
      let local1753 =
          local1710 + ((local1711 - local1710) * local1752) / (arg851 - 1),
        local1754 = local1735 + local1739 * local1736,
        local1755 = false;
      if (local1687) {
        let local1780 = null,
          local1781 = 1 / 0;
        for (let local1782 of local1686) {
          let local1783 = local1782.center[local1696],
            local1784 = local1782.center[local1697];
          if (
            local1783 < local1733 + local1693.bodySideMm / 2 ||
            local1783 > local1734 - local1693.bodySideMm / 2
          )
            continue;
          let local1785 =
              Math.abs(local1784 - local1754) * local1685[local1697],
            local1786 =
              Math.abs(local1783 - local1753) * local1685[local1696] +
              local1785 * 2;
          local1786 < local1781 &&
            ((local1781 = local1786), (local1780 = local1782));
        }
        if (local1780) {
          let local1787 = local1780.center[local1696],
            local1788 = local1780.center[local1697];
          (Math.abs(local1787 - local1753) * local1685[local1696] <=
            Math.max(
              40,
              ((local1711 - local1710) * local1685[local1696]) / 2,
            ) && (local1753 = local1787),
            Math.abs(local1788 - local1754) * local1685[local1697] <=
              Math.max(2, (local1780.diameter - local1692) / 2 + 2.5) &&
              local1780.diameter + 0.5 >= local1692 &&
              (local1755 = true));
        }
      }
      let local1756 =
        local1696 === 0 ? [local1753, local1754] : [local1754, local1753];
      if (!materialCatalog_d(local1756, local1681))
        throw Error("固定点超出板件范围，请调整两端净距或切换偏移方向");
      let local1757 = new three_Vector3();
      (local1757.setComponent(local1696, local1753),
        local1757.setComponent(local1697, local1735),
        local1757.setZ(local1732.start.z));
      let local1758 = local1757.clone().applyMatrix4(local1683),
        local1759 = local1758
          .clone()
          .addScaledVector(local1741, local1693.axisSpacingMm),
        local1760 = new three_Vector3(local1756[0], local1756[1], local1703),
        local1761 = new three_Vector3(local1756[0], local1756[1], local1704),
        local1762 = local1760.applyMatrix4(local1683),
        local1763 = local1761.applyMatrix4(local1683),
        [local1764, local1765] =
          local1689 <= local1692
            ? [local1758, local1759]
            : [local1759, local1758],
        local1766 = local1764
          .clone()
          .add(local1765)
          .multiplyScalar(0.5)
          .addScaledVector(
            local1744,
            local1693.bodyWidthMm / 2 -
              local1693.firstBoreStationMm -
              local1693.axisSpacingMm / 2,
          ),
        local1767 = local1763
          .clone()
          .addScaledVector(local1712, -local1693.bodySideMm / 2),
        [local1768, local1769] =
          local1689 <= local1692
            ? [
                local1767
                  .clone()
                  .addScaledVector(local1741, -local1693.axisSpacingMm),
                local1767,
              ]
            : [
                local1767,
                local1767
                  .clone()
                  .addScaledVector(local1741, -local1693.axisSpacingMm),
              ],
        local1770 = local1768
          .clone()
          .add(local1769)
          .multiplyScalar(0.5)
          .addScaledVector(
            local1744,
            local1693.bodyWidthMm / 2 -
              local1693.firstBoreStationMm -
              local1693.axisSpacingMm / 2,
          ),
        local1771 = local1763
          .clone()
          .addScaledVector(local1712, -(local1693.bodySideMm + 2)),
        local1772 = local1759
          .clone()
          .addScaledVector(local1712, local1693.bodySideMm / 2 + 2),
        local1773 = Math.max(
          local1693.bodySideMm * 2,
          Math.round(local1772.distanceTo(local1771) * 2) / 2,
        ),
        local1774 = geometryCore_Ba(local1694, local1773);
      ((local1719[local1774.id] = local1774), local1720++);
      let local1775 = crypto.randomUUID(),
        local1776 = "光轴十字穿板固定 #" + local1720,
        local1777 = geometryCore_Wb("component", {
          componentId: local1695.id,
          name: "前十字固定夹 " + local1693.sku,
          groupId: local1775,
          groupName: local1776,
          position: local1766.toArray(),
          quaternion: local1745,
        }),
        local1778 = geometryCore_Wb("component", {
          componentId: local1774.id,
          name: "穿板短光轴 Ø" + local1692 + "×" + local1773,
          groupId: local1775,
          groupName: local1776,
          position: local1771.toArray(),
          quaternion: local1746,
        }),
        local1779 = geometryCore_Wb("component", {
          componentId: local1695.id,
          name: "后十字固定夹 " + local1693.sku,
          groupId: local1775,
          groupName: local1776,
          position: local1770.toArray(),
          quaternion: local1745,
        });
      (local1717.push(local1777, local1778, local1779),
        local1716.push({
          rodPoint: local1758.toArray(),
          boardPoint: local1762.toArray(),
          localXY: local1756,
          usesExistingHole: local1755,
          shortLengthMm: local1773,
        }),
        local1718.push({
          x: Math.round(local1756[0] * 100) / 100,
          y: Math.round(local1756[1] * 100) / 100,
          diameter: local1715,
          shortDiameter: local1692,
          usesExistingHole: local1755,
          groupId: local1775,
        }));
    }
  }
  return {
    points: local1716,
    parts: local1717,
    definitions: local1719,
    gapMm: local1706,
    normal: local1712.toArray(),
    diameter: local1689,
    shortDiameter: local1692,
    clampSku: local1693.sku,
    drillDiameter: local1715,
    drills: local1718,
    boardId: arg848,
    isRoundPegboard: local1687,
    cutHoles: arg855,
    reference: true,
  };
}
async function fn67(arg880, arg881, arg882, arg883 = null, arg884 = {}) {
  let local1789 = fn66(arg880.state, arg881, arg882, arg883, arg884),
    local1790 = local1789.cutHoles
      ? local1789.drills.filter((arg885) => !arg885.usesExistingHole)
      : [],
    local1791 = null;
  if (local1790.length) {
    let local1792 = arg880.state.entities.find(
        (arg886) => arg886.id === arg881,
      ),
      local1793 =
        local1792?.type === "component"
          ? arg880.state.definitions[local1792.componentId]
          : null;
    if (local1793?.pegboard) {
      let local1794 = [
        ...(Array.isArray(local1793.pegboard.extraHoles)
          ? local1793.pegboard.extraHoles
          : []),
      ];
      for (let local1795 of local1790)
        local1794.some(
          (arg887) =>
            Math.hypot(arg887.x - local1795.x, arg887.y - local1795.y) < 0.5,
        ) ||
          local1794.push({
            x: local1795.x,
            y: local1795.y,
            diameter: local1795.diameter,
          });
      local1791 = await materialCatalog_p({
        ...local1793.pegboard,
        extraHoles: local1794,
      });
    }
  }
  return (
    arg880.transact("安装光轴前后十字固定夹与穿板短轴", (arg888) => {
      for (let [local1796, local1797] of Object.entries(local1789.definitions))
        arg888.definitions[local1796]
          ? geometryCore_Aa(arg888.definitions[local1796])
          : (arg888.definitions[local1796] = local1797);
      if ((arg888.entities.push(...local1789.parts), local1790.length)) {
        let local1798 = arg888.entities.findIndex(
          (arg889) => arg889.id === arg881,
        );
        if (local1798 >= 0) {
          let local1799 = arg888.entities[local1798],
            local1800 = [
              ...(Array.isArray(local1799.shaftMountHoles)
                ? local1799.shaftMountHoles
                : []),
              ...local1790,
            ];
          if (local1791)
            ((arg888.definitions[local1791.id] = local1791),
              (local1799.componentId = local1791.id),
              (local1799.shaftMountHoles = local1800));
          else {
            if (local1799.type === "panel") {
              let [local1801, local1802, local1803] = local1799.size,
                local1804 = local1790.map((arg890) =>
                  fn65(arg890.x, arg890.y, arg890.diameter),
                );
              ((arg888.entities[local1798] = {
                ...local1799,
                type: "face",
                polygon: [
                  [0, 0],
                  [local1801, 0],
                  [local1801, local1802],
                  [0, local1802],
                ],
                depth: local1803,
                holes: local1804,
                shaftMountHoles: local1800,
              }),
                delete arg888.entities[local1798].size);
            } else {
              if (local1799.type === "face") {
                let local1805 = Array.isArray(local1799.holes)
                  ? [...local1799.holes]
                  : [];
                for (let local1806 of local1790)
                  local1805.push(
                    fn65(local1806.x, local1806.y, local1806.diameter),
                  );
                ((local1799.holes = local1805),
                  (local1799.shaftMountHoles = local1800));
              }
            }
          }
        }
      }
    }),
    local1789
  );
}
function fn68(arg891) {
  if (!Array.isArray(arg891) || !arg891.length) return null;
  let local1807 = 0,
    local1808 = 0;
  for (let local1809 of arg891)
    ((local1807 += local1809[0]), (local1808 += local1809[1]));
  return [local1807 / arg891.length, local1808 / arg891.length];
}
function fn69(arg892, arg893, arg894, arg895) {
  let local1810 = arg894 / 2;
  if (!materialCatalog_d([arg892, arg893], arg895)) return false;
  for (let local1811 = 0; local1811 < 8; local1811++) {
    let local1812 = (local1811 * Math.PI) / 4;
    if (
      !materialCatalog_d(
        [
          arg892 + Math.cos(local1812) * local1810,
          arg893 + Math.sin(local1812) * local1810,
        ],
        arg895,
      )
    )
      return false;
  }
  for (let local1813 = 0; local1813 < arg895.length; local1813++) {
    let local1814 = arg895[local1813],
      local1815 = arg895[(local1813 + 1) % arg895.length],
      local1816 = local1815[0] - local1814[0],
      local1817 = local1815[1] - local1814[1],
      local1818 = local1816 * local1816 + local1817 * local1817,
      local1819 =
        local1818 > 1e-9
          ? Math.max(
              0,
              Math.min(
                1,
                ((arg892 - local1814[0]) * local1816 +
                  (arg893 - local1814[1]) * local1817) /
                  local1818,
              ),
            )
          : 0;
    if (
      Math.hypot(
        arg892 - (local1814[0] + local1819 * local1816),
        arg893 - (local1814[1] + local1819 * local1817),
      ) <=
      local1810 + 0.15
    )
      return false;
  }
  return true;
}
function fn70(arg896, arg897) {
  let local1820 = arg896.entities.find((arg898) => arg898.id === arg897);
  if (!local1820 || local1820.hidden) return [];
  let local1821 = (
      local1820.type === "component"
        ? arg896.definitions[local1820.componentId]
        : null
    )?.pegboard,
    local1822,
    local1823,
    local1824;
  if (local1821)
    ((local1822 = [
      [0, 0],
      [local1821.width, 0],
      [local1821.width, local1821.height],
      [0, local1821.height],
    ]),
      (local1823 = 0),
      (local1824 = local1821.thickness));
  else {
    if (
      local1820.type === "panel" &&
      Array.isArray(local1820.size) &&
      local1820.size.length === 3
    )
      ((local1822 = [
        [0, 0],
        [local1820.size[0], 0],
        [local1820.size[0], local1820.size[1]],
        [0, local1820.size[1]],
      ]),
        (local1823 = 0),
        (local1824 = local1820.size[2]));
    else {
      if (
        local1820.type === "face" &&
        Array.isArray(local1820.polygon) &&
        local1820.polygon.length >= 3
      ) {
        local1822 = local1820.polygon;
        let local1830 = Number(local1820.depth) || 0;
        ((local1823 = Math.min(0, local1830)),
          (local1824 = Math.max(0, local1830)));
      } else return [];
    }
  }
  let local1825, local1826;
  try {
    ((local1825 = fn64(local1820, arg896)),
      (local1826 = local1825.clone().invert()));
  } catch {
    return [];
  }
  let local1827 = [];
  for (let local1831 of local1820.holes || []) {
    let local1832 = fn68(local1831);
    local1832 && local1827.push(local1832);
  }
  for (let local1833 of local1821?.extraHoles || [])
    local1827.push([local1833.x, local1833.y]);
  let local1828 = (local1823 + local1824) / 2,
    local1829 = [];
  for (let local1834 of arg896.entities) {
    if (local1834.hidden || local1834.type !== "component") continue;
    let local1835 = arg896.definitions[local1834.componentId],
      local1836 = local1835?.shaftGuardSpec;
    if (
      local1836?.kind !== "shaft" ||
      !Number.isFinite(local1836.diameter) ||
      !Number.isFinite(local1836.lengthMm)
    )
      continue;
    let local1837;
    try {
      local1837 = fn64(local1834, arg896);
    } catch {
      continue;
    }
    let local1838 = new three_Vector3(0, 0, 0).applyMatrix4(local1837),
      local1839 = new three_Vector3(0, 0, local1836.lengthMm).applyMatrix4(
        local1837,
      ),
      local1840 = local1838.applyMatrix4(local1826),
      local1841 = local1839.applyMatrix4(local1826),
      local1842 = local1841.z - local1840.z;
    if (Math.abs(local1842) < 0.0001) continue;
    let local1843 = Math.min(local1840.z, local1841.z),
      local1844 = Math.max(local1840.z, local1841.z);
    if (local1843 > local1824 + 0.5 || local1844 < local1823 - 0.5) continue;
    let local1845 = (local1828 - local1840.z) / local1842;
    if (local1845 < -0.05 || local1845 > 1.05) continue;
    let local1846 =
        Math.round(
          (local1840.x + local1845 * (local1841.x - local1840.x)) * 1000,
        ) / 1000,
      local1847 =
        Math.round(
          (local1840.y + local1845 * (local1841.y - local1840.y)) * 1000,
        ) / 1000,
      local1848 = Math.round((local1836.diameter + 1) * 100) / 100;
    if (!fn69(local1846, local1847, local1848, local1822)) continue;
    let local1849 = local1827.some(
      ([arg899, arg900]) =>
        Math.hypot(arg899 - local1846, arg900 - local1847) < 1,
    );
    local1829.push({
      shaftId: local1834.id,
      shaftName:
        local1834.partNumber ||
        local1834.name ||
        "Ø" + local1836.diameter + "光轴",
      shaftDiameter: local1836.diameter,
      holeDiameter: local1848,
      x: local1846,
      y: local1847,
      alreadyCut: local1849,
    });
  }
  return local1829;
}
async function fn71(arg901, arg902) {
  let local1850 = arg901.state.entities.find((arg903) => arg903.id === arg902);
  if (!local1850) throw Error("未找到目标板件");
  if (local1850.locked) throw Error("目标板件已锁定，请先解锁");
  let local1851 = fn70(arg901.state, arg902),
    local1852 = local1851.filter((arg904) => !arg904.alreadyCut);
  if (!local1851.length) throw Error("未检测到穿过该板件的光轴");
  if (!local1852.length)
    return {
      addedCount: 0,
      skippedCount: local1851.length,
      holes: [],
    };
  let local1853 =
      local1850.type === "component"
        ? arg901.state.definitions[local1850.componentId]
        : null,
    local1854 = null;
  if (local1853?.pegboard) {
    let local1855 = [
      ...(Array.isArray(local1853.pegboard.extraHoles)
        ? local1853.pegboard.extraHoles
        : []),
    ];
    for (let local1856 of local1852)
      local1855.some(
        (arg905) =>
          Math.hypot(arg905.x - local1856.x, arg905.y - local1856.y) < 1,
      ) ||
        local1855.push({
          x: local1856.x,
          y: local1856.y,
          diameter: local1856.holeDiameter,
        });
    local1854 = await materialCatalog_p({
      ...local1853.pegboard,
      extraHoles: local1855,
    });
  }
  return (
    arg901.transact("按穿板光轴开孔", (arg906) => {
      let local1857 = arg906.entities.findIndex(
        (arg907) => arg907.id === arg902,
      );
      if (local1857 < 0) return;
      let local1858 = arg906.entities[local1857],
        local1859 = [
          ...(Array.isArray(local1858.shaftMountHoles)
            ? local1858.shaftMountHoles
            : []),
          ...local1852.map((arg908) => ({
            x: arg908.x,
            y: arg908.y,
            diameter: arg908.holeDiameter,
            shaftId: arg908.shaftId,
          })),
        ];
      if (local1854)
        ((arg906.definitions[local1854.id] = local1854),
          (local1858.componentId = local1854.id),
          (local1858.shaftMountHoles = local1859));
      else {
        if (local1858.type === "panel") {
          let [local1860, local1861, local1862] = local1858.size,
            local1863 = local1852.map((arg909) =>
              fn65(arg909.x, arg909.y, arg909.holeDiameter),
            );
          ((arg906.entities[local1857] = {
            ...local1858,
            type: "face",
            polygon: [
              [0, 0],
              [local1860, 0],
              [local1860, local1861],
              [0, local1861],
            ],
            depth: local1862,
            holes: local1863,
            shaftMountHoles: local1859,
          }),
            delete arg906.entities[local1857].size);
        } else {
          if (local1858.type === "face") {
            let local1864 = Array.isArray(local1858.holes)
              ? [...local1858.holes]
              : [];
            for (let local1865 of local1852)
              local1864.push(
                fn65(local1865.x, local1865.y, local1865.holeDiameter),
              );
            ((local1858.holes = local1864),
              (local1858.shaftMountHoles = local1859));
          }
        }
      }
    }),
    {
      addedCount: local1852.length,
      skippedCount: local1851.length - local1852.length,
      holes: local1852,
    }
  );
}
function fn72(arg910, arg911, arg912 = "both") {
  let local1866 = arg910.state,
    local1867 = local1866.entities.find((arg913) => arg913.id === arg911);
  if (!local1867) throw Error("未找到目标板件");
  if (local1867.locked) throw Error("目标板件已锁定，请先解锁");
  let local1868 = fn70(local1866, arg911);
  if (!local1868.length) throw Error("未检测到穿过该板件的光轴");
  let local1869 = (
      local1867.type === "component"
        ? local1866.definitions[local1867.componentId]
        : null
    )?.pegboard,
    local1870,
    local1871,
    local1872;
  if (local1869)
    ((local1870 = 0),
      (local1871 = local1869.thickness),
      (local1872 = [
        [0, 0],
        [local1869.width, 0],
        [local1869.width, local1869.height],
        [0, local1869.height],
      ]));
  else {
    if (local1867.type === "panel")
      ((local1870 = 0),
        (local1871 = local1867.size[2]),
        (local1872 = [
          [0, 0],
          [local1867.size[0], 0],
          [local1867.size[0], local1867.size[1]],
          [0, local1867.size[1]],
        ]));
    else {
      if (local1867.type === "face") {
        let local1880 = Number(local1867.depth) || 0;
        ((local1870 = Math.min(0, local1880)),
          (local1871 = Math.max(0, local1880)),
          (local1872 = local1867.polygon));
      } else throw Error("当前对象不支持添加上下固定夹");
    }
  }
  let local1873 = local1872.map((arg914) => arg914[0]),
    local1874 = (Math.min(...local1873) + Math.max(...local1873)) / 2,
    local1875 = fn64(local1867, local1866),
    local1876 = new three_Vector3(0, 0, 1)
      .transformDirection(local1875)
      .normalize(),
    local1877 = local1866.entities.filter(
      (arg915) =>
        !arg915.hidden &&
        local1866.definitions[arg915.componentId]?.shaftGuardSpec?.kind ===
          "cross-clamp",
    ),
    local1878 = {},
    local1879 = [];
  for (let local1881 of local1868) {
    let local1882 = geometryCore_Ca(
      local1881.shaftDiameter,
      local1881.shaftDiameter,
    )[0];
    if (!local1882)
      throw Error(
        "缺少 Ø" +
          local1881.shaftDiameter +
          "×Ø" +
          local1881.shaftDiameter +
          " 同径光轴固定夹规格",
      );
    let local1883 = geometryCore_za(local1882);
    local1878[local1883.id] = local1883;
    let local1884 = local1866.entities.find(
        (arg916) => arg916.id === local1881.shaftId,
      ),
      local1885 = fn64(local1884, local1866),
      local1886 = new three_Vector3(0, 0, 1)
        .transformDirection(local1885)
        .normalize(),
      local1887 =
        local1886.dot(local1876) >= 0
          ? local1886.clone()
          : local1886.clone().negate(),
      local1888 = new three_Vector3(
        local1881.x,
        local1881.y,
        local1871,
      ).applyMatrix4(local1875),
      local1889 = new three_Vector3(
        local1881.x,
        local1881.y,
        local1870,
      ).applyMatrix4(local1875),
      local1890 = local1881.x > local1874 ? -1 : 1,
      local1891 = new three_Vector3(local1890, 0, 0)
        .transformDirection(local1875)
        .normalize(),
      local1892 = local1891
        .clone()
        .addScaledVector(local1887, -local1891.dot(local1887));
    if (local1892.lengthSq() < 0.0001) {
      let local1899 = new three_Vector3(0, 1, 0)
        .transformDirection(local1875)
        .normalize();
      local1892 = local1899
        .clone()
        .addScaledVector(local1887, -local1899.dot(local1887));
    }
    local1892.normalize();
    let local1893 = local1887.clone(),
      local1894 = local1892.clone().cross(local1893).normalize(),
      local1895 = new three_Quaternion()
        .setFromRotationMatrix(
          new three_Matrix4().makeBasis(local1893, local1894, local1892),
        )
        .toArray(),
      local1896 = local1882.firstBoreStationMm - local1882.bodyWidthMm / 2,
      local1897 = local1882.bodySideMm / 2,
      local1898 =
        arg912 === "top"
          ? [["上", local1888, 1]]
          : arg912 === "bottom"
            ? [["下", local1889, -1]]
            : [
                ["上", local1888, 1],
                ["下", local1889, -1],
              ];
    for (let [local1900, local1901, local1902] of local1898) {
      let local1903 = local1901
        .clone()
        .addScaledVector(local1887, local1902 * local1897)
        .clone()
        .addScaledVector(local1892, -local1896);
      local1877.some(
        (arg917) =>
          new three_Vector3(...arg917.position).distanceTo(local1903) < 3,
      ) ||
        local1879.some(
          (arg918) =>
            new three_Vector3(...arg918.position).distanceTo(local1903) < 3,
        ) ||
        local1879.push(
          geometryCore_Wb("component", {
            componentId: local1883.id,
            name: local1883.name + "（" + local1900 + "）",
            position: local1903.toArray(),
            quaternion: local1895,
          }),
        );
    }
  }
  return local1879.length
    ? (arg910.transact("添加板材上下光轴固定夹", (arg919) => {
        for (let [local1904, local1905] of Object.entries(local1878))
          arg919.definitions[local1904] ||
            (arg919.definitions[local1904] = local1905);
        arg919.entities.push(...local1879);
      }),
      {
        addedCount: local1879.length,
      })
    : {
        addedCount: 0,
      };
}
var value22 = {
  shf: {
    title: "对面围挡",
    subtitle: "SHF · 内侧槽面",
    image: "hardware-originals/shaft-support-shf-reference.jpg",
  },
  sk: {
    title: "跨梁安装",
    subtitle: "SK · 立式轴座",
    image: "hardware-originals/shaft-support-sk-reference.jpg",
  },
  cross: {
    title: "90°十字固定夹",
    subtitle: "单轴衍生 / 双轴匹配",
    image: "hardware-originals/shaft-cross-clamp-dfv-reference.jpg",
    hint: "点一根光轴直接装夹具并衍生垂直光轴，或点两根垂直光轴；也可点已有空孔十字夹具底座添加光轴。",
  },
  pegboard: {
    title: "洞洞板固定",
    subtitle: "管夹固定 + 板面打孔",
    hint: "点洞洞板或普通板件，再选 1 根或 2 根平行光轴即可安装固定管夹并记录板面打孔位。",
  },
};
function fn73(arg920, arg921, arg922, arg923) {
  let local1906 = new THREE_21.Vector3().fromArray(arg921),
    local1907 = new THREE_21.Vector3().fromArray(arg922).normalize(),
    local1908 = Math.min(Math.max(60, arg923), 260),
    local1909 = local1906.clone().addScaledVector(local1907, local1908);
  arg920.previewLine(local1906, local1909, 2450411, {
    preserve: true,
    append: true,
  });
  let local1910 =
      Math.abs(local1907.z) < 0.9
        ? new THREE_21.Vector3(0, 0, 1)
        : new THREE_21.Vector3(1, 0, 0),
    local1911 = local1907.clone().cross(local1910).normalize(),
    local1912 = local1907.clone().cross(local1911).normalize(),
    local1913 = local1909.clone().addScaledVector(local1907, -18);
  for (let local1914 of [
    local1911,
    local1911.clone().negate(),
    local1912,
    local1912.clone().negate(),
  ])
    arg920.previewLine(
      local1909,
      local1913.clone().addScaledVector(local1914, 7),
      2450411,
      {
        preserve: true,
        append: true,
      },
    );
}
var value23 = {};
function fn74(arg924) {
  let local1915 = arg924.viewport,
    local1916 = arg924.doc,
    local1917 = "shf",
    local1918 = new Map(
      Object.entries(value22).map(
        ([arg925, { title: arg926, subtitle: arg927, image: arg928 }]) => [
          arg925,
          appLogger_m(
            "button",
            {
              type: "button",
              class: "shaft-guard-card",
              "aria-pressed": String(arg925 === local1917),
              "data-shaft-guard-scene": arg925,
              onclick: () => {
                arg925 !== local1917 && ((local1917 = arg925), fn260());
              },
            },
            arg928
              ? appLogger_m("img", {
                  src: "./assets/" + arg928,
                  alt: "",
                })
              : appLogger_m("span", {
                  class: "shaft-guard-symbol shaft-guard-symbol-" + arg925,
                  "aria-hidden": "true",
                }),
            appLogger_m(
              "span",
              {},
              appLogger_m("strong", {
                text: arg926,
              }),
              appLogger_m("small", {
                text: arg927,
              }),
            ),
          ),
        ],
      ),
    ),
    local1919 = appLogger_m("select", {
      "aria-label": "光轴直径",
      "data-shaft-guard-diameter": "",
    }),
    local1920 = appLogger_m("input", {
      type: "number",
      min: 1,
      max: 50,
      step: 1,
      value: 1,
      "data-shaft-guard-count": "",
    }),
    local1921 = appLogger_m(
      "select",
      {
        "aria-label": "排布方式",
        "data-shaft-guard-layout": "",
      },
      appLogger_m("option", {
        value: "from-start",
        text: "从选点开始",
      }),
      appLogger_m("option", {
        value: "centered",
        text: "以选点为中心",
      }),
      appLogger_m("option", {
        value: "between-margins",
        text: "在共同槽长内均布",
      }),
    ),
    local1922 = appLogger_m("input", {
      type: "number",
      min: 0.01,
      step: "any",
      value: 60,
      "data-shaft-guard-spacing": "",
    }),
    local1923 = appLogger_m("input", {
      type: "number",
      min: 0,
      step: "any",
      value: 0,
      "data-shaft-guard-start-margin": "",
    }),
    local1924 = appLogger_m("input", {
      type: "number",
      min: 0,
      step: "any",
      value: 0,
      "data-shaft-guard-end-margin": "",
    }),
    local1925 = appLogger_m("input", {
      type: "number",
      min: 0,
      step: "any",
      value: 0,
      "data-shaft-guard-start-extension": "",
    }),
    local1926 = appLogger_m("input", {
      type: "number",
      min: 0,
      step: "any",
      value: 0,
      "data-shaft-guard-end-extension": "",
    }),
    local1927 = appLogger_m("label", {}, "轴距 mm ", local1922),
    local1928 = appLogger_m("label", {}, "起端附加净距 mm ", local1923),
    local1929 = appLogger_m("label", {}, "末端附加净距 mm ", local1924),
    local1930 = appLogger_m("label", {}, "首端伸出 mm ", local1925),
    local1931 = appLogger_m("label", {}, "末端伸出 mm ", local1926),
    local1932 = appLogger_m("input", {
      type: "number",
      min: 0,
      step: "any",
      "aria-label": "距第一根型材起点 mm",
      "data-shaft-guard-station": "",
    }),
    local1933 = appLogger_m("label", {}, "选点距第一根型材起点 mm ", local1932),
    local1934 = appLogger_m(
      "div",
      {
        class: "shaft-guard-settings",
      },
      appLogger_m(
        "div",
        {
          class: "shaft-guard-fields",
        },
        appLogger_m("label", {}, "光轴直径 ", local1919),
        appLogger_m("label", {}, "光轴数量 ", local1920),
        local1930,
        local1931,
      ),
      appLogger_m(
        "details",
        {},
        appLogger_m("summary", {
          text: "排布与间距参数",
        }),
        appLogger_m(
          "div",
          {
            class: "shaft-guard-fields",
          },
          appLogger_m("label", {}, "排布方式 ", local1921),
          local1927,
          local1933,
          local1928,
          local1929,
        ),
      ),
    ),
    local1935 = appLogger_m("select", {
      "data-shaft-cross-dia": "",
    }),
    local1936 = appLogger_m("input", {
      type: "number",
      min: 20,
      max: 6000,
      step: 0.5,
      value: 400,
      "data-shaft-cross-length": "",
    }),
    local1937 = appLogger_m("input", {
      type: "checkbox",
      checked: true,
      "data-shaft-cross-gen": "",
    }),
    local1938 = appLogger_m("input", {
      type: "checkbox",
      "data-shaft-cross-center": "",
    }),
    local1939 = appLogger_m("button", {
      type: "button",
      text: "换侧 (Tab)",
      onclick: () => {
        ((local1969 = (local1969 + 1) % 4), fn255());
      },
    }),
    local1940 = appLogger_m("button", {
      type: "button",
      text: "反方向 (F)",
      onclick: () => {
        ((local1970 *= -1), fn255());
      },
    }),
    local1941 = appLogger_m("label", {}, "第二轴直径 ", local1935),
    local1942 = appLogger_m(
      "label",
      {
        class: "shaft-guard-middle",
      },
      local1937,
      "同时生成垂直光轴",
    ),
    local1943 = appLogger_m("label", {}, "新光轴长度 mm ", local1936),
    local1944 = appLogger_m(
      "label",
      {
        class: "shaft-guard-middle",
      },
      local1938,
      "光轴居中穿过夹具",
    ),
    local1945 = appLogger_m(
      "div",
      {
        class: "shaft-guard-fields",
      },
      local1939,
      local1940,
    ),
    local1946 = appLogger_m(
      "div",
      {
        class: "shaft-guard-settings",
      },
      appLogger_m(
        "div",
        {
          class: "shaft-guard-fields",
        },
        local1941,
        local1943,
      ),
      local1942,
      local1944,
      local1945,
    ),
    local1947 = appLogger_m(
      "select",
      {
        "data-shaft-board-points": "",
      },
      appLogger_m("option", {
        value: 2,
        text: "2",
      }),
      appLogger_m("option", {
        value: 3,
        text: "3",
      }),
    ),
    local1948 = appLogger_m("input", {
      type: "number",
      min: 0,
      step: "any",
      value: 30,
      "data-shaft-board-end-margin": "",
    }),
    local1949 = appLogger_m(
      "select",
      {
        "data-shaft-board-short-dia": "",
      },
      appLogger_m("option", {
        value: "",
        text: "自动匹配",
      }),
      appLogger_m("option", {
        value: 8,
        text: "Ø8 短穿轴",
      }),
      appLogger_m("option", {
        value: 10,
        text: "Ø10 短穿轴",
      }),
      appLogger_m("option", {
        value: 12,
        text: "Ø12 短穿轴",
      }),
    ),
    local1950 = appLogger_m("button", {
      type: "button",
      text: "翻转朝向（向上/向下）(Tab)",
      onclick: () => {
        ((local1971 *= -1), fn255());
      },
    }),
    local1951 = appLogger_m("input", {
      type: "checkbox",
      checked: true,
      "data-shaft-board-drills": "",
    }),
    local1952 = appLogger_m(
      "div",
      {
        class: "shaft-guard-settings",
      },
      appLogger_m(
        "div",
        {
          class: "shaft-guard-fields",
        },
        appLogger_m("label", {}, "每根轴固定点数 ", local1947),
        appLogger_m("label", {}, "两端净距 mm ", local1948),
        appLogger_m("label", {}, "穿板短光轴 ", local1949),
        local1950,
      ),
      appLogger_m(
        "label",
        {
          class: "shaft-guard-middle",
        },
        local1951,
        "非圆孔板自动按短光轴开孔（每个点独立可移动）",
      ),
    ),
    local1953 = appLogger_m("input", {
      type: "checkbox",
      "data-shaft-add-middle": "",
    }),
    local1954 = appLogger_m(
      "label",
      {
        class: "shaft-guard-middle",
      },
      local1953,
      "添加中间轴座（支持 3 根及以上型材任意顺序点选）",
    ),
    local1955 = appLogger_m("button", {
      type: "button",
      class: "primary",
      text: "安装",
      "data-shaft-finish": "",
      onclick: () => fn257(),
    }),
    local1956 = appLogger_m("p", {
      class: "shaft-guard-status",
      role: "status",
      "data-shaft-guard-status": "",
    }),
    local1957 = appLogger_m("button", {
      type: "button",
      text: "重选",
      onclick: () => fn238(),
    }),
    local1958 = appLogger_m(
      "header",
      {},
      appLogger_m("span", {
        text: "光轴",
      }),
      appLogger_m("button", {
        type: "button",
        text: "关闭",
        onclick: () => arg924.input.activate("select"),
      }),
    ),
    local1959 = appLogger_m(
      "div",
      {
        class: "floating-window-body",
      },
      appLogger_m(
        "div",
        {
          class: "shaft-guard-scenes",
        },
        ...local1918.values(),
      ),
      local1934,
      local1954,
      local1946,
      local1952,
      local1956,
    ),
    local1960 = appLogger_m(
      "div",
      {
        class: "floating-window-footer dialog-buttons",
      },
      local1957,
      local1955,
    ),
    local1961 = appLogger_m(
      "section",
      {
        class: "floating-tool-window shaft-guard-controls",
        "aria-label": "光轴",
        "data-shaft-guard-controls": "",
      },
      local1958,
      local1959,
      local1960,
    ),
    local1962 = null,
    local1963 = null,
    local1964 = null,
    local1965 = null,
    local1966 = null,
    local1967 = null,
    local1968 = null,
    local1969 = 0,
    local1970 = 1,
    local1971 = 1,
    local1972 = [],
    local1973 = null,
    local1974 = false,
    local1975 = null,
    local1976 = false,
    fn228 = () => local1917 === "sk",
    fn229 = () => local1917 === "cross",
    fn230 = () => local1917 === "pegboard",
    fn231 = () => fn228() && local1953.checked,
    fn232 = () => fn229() || fn230(),
    fn233 = () =>
      value22[local1917].hint ??
      (fn228() ? "点第一根型材的安装槽面" : "点第一根型材的内侧槽面"),
    fn234 = (arg929) => {
      local1956.textContent !== arg929 && (local1956.textContent = arg929);
    },
    fn235 = () => {
      (local1973 !== null && local1915.clearPreview(),
        (local1973 = null),
        (local1974 = false));
    },
    fn236 = (arg930) => {
      let local1978 = local1916.state.entities.find(
        (arg931) => arg931.id === arg930,
      );
      return local1978?.partNumber || local1978?.name || "构件";
    },
    fn237 = () =>
      fn230()
        ? "已选 " +
          fn236(local1963.entityId) +
          " · 可直接点「安装」固定单根轴，或再点第二根平行 Ø" +
          local1963.def.shaftGuardSpec.diameter +
          " 光轴"
        : fn229()
          ? "已选 " +
            fn236(local1963.entityId) +
            " · 沿轴移动定夹具位置（Tab 换侧 / F 反向），或点另一根垂直光轴"
          : "已选 " +
            fn236(local1963.entityId) +
            " · " +
            (fn228() ? "点第二根型材上同向、共面的槽面" : "点对面的型材");
  function fn238() {
    ((local1963 = local1964 = local1965 = local1966 = local1967 = null),
      (local1968 = null),
      (local1972 = []),
      (local1957.disabled = true),
      (local1955.hidden = true),
      (local1955.textContent = "安装"),
      fn259(),
      (local1977.faceSnap = null),
      fn235(),
      fn234(fn233()));
  }
  function fn239() {
    let { x: local1979, y: local1980 } = arg924.input.pointer,
      local1981 = geometryCore_m(local1915, local1979, local1980).find(
        (arg932) => !arg932.nearMiss,
      );
    return (
      local1981 &&
      geometryCore_ya(
        local1916.state,
        arg924.connectionRecipes,
        local1981.id,
        local1981.point,
        local1981.normal,
      )
    );
  }
  function fn240() {
    let { x: local1982, y: local1983 } = arg924.input.pointer,
      local1984 = local1915.hit(local1982, local1983),
      local1985 = local1984?.object.userData.entityId,
      local1986 = local1916.state.entities.find(
        (arg933) => arg933.id === local1985,
      );
    return local1986 && !local1986.hidden && !local1986.locked
      ? {
          entityId: local1985,
          point: local1984.point,
          part: local1986,
          def: local1916.state.definitions[local1986.componentId],
        }
      : null;
  }
  function fn241() {
    let local1987 = fn240();
    return local1987?.def?.shaftGuardSpec?.kind === "shaft" ? local1987 : null;
  }
  function fn242() {
    let local1988 = fn240();
    return local1988?.def?.shaftGuardSpec?.kind === "cross-clamp"
      ? local1988
      : null;
  }
  function fn243() {
    let local1989 = fn240();
    return local1989 &&
      (["face", "panel"].includes(local1989.part.type) ||
        (local1989.def?.kind === "board" && local1989.def?.pegboard))
      ? local1989
      : null;
  }
  function fn244(arg934, arg935) {
    let local1990 = new THREE_21.Quaternion(
        ...arg934.part.quaternion,
      ).normalize(),
      local1991 = new THREE_21.Quaternion(
        ...arg935.part.quaternion,
      ).normalize(),
      local1992 = new THREE_21.Vector3(0, 0, 1).applyQuaternion(local1990),
      local1993 = new THREE_21.Vector3(0, 0, 1).applyQuaternion(local1991);
    return Math.abs(local1992.dot(local1993)) > 0.995;
  }
  function fn245(arg936) {
    let local1994 = local1916.state.entities.find(
        (arg937) => arg937.id === arg936?.entityId,
      ),
      local1995 = local1916.state.definitions[local1994?.componentId],
      local1996 = local1995?.bounds || local1995?.meshData?.bounds,
      local1997 = geometryCore_xa[Number(local1919.value)];
    if (!local1996 || !local1997) return 0;
    let local1998 = Math.max(
      Math.abs(local1996.min[0]),
      Math.abs(local1996.max[0]),
      Math.abs(local1996.min[1]),
      Math.abs(local1996.max[1]),
    );
    return Math.max(0, Math.round((local1998 - local1997.depth / 2) * 2) / 2);
  }
  function fn246(arg938, arg939) {
    let local1999 = arg938.part,
      local2000 = new THREE_21.Quaternion(...local1999.quaternion).normalize(),
      local2001 = new THREE_21.Vector3(...local1999.position),
      local2002 = new THREE_21.Vector3(0, 0, 1).applyQuaternion(local2000),
      local2003 = arg939.clone().sub(local2001).dot(local2002);
    return Math.round(local2003 * 2) / 2;
  }
  function fn247() {
    if (fn232()) return fn241();
    if (fn228()) {
      let local2010 = fn239();
      return local2010
        ? {
            entityId: local2010.entityId,
            pick: local2010,
          }
        : null;
    }
    let { x: local2004, y: local2005 } = arg924.input.pointer,
      local2006 = local1915.hit(local2004, local2005),
      local2007 = local2006?.object.userData.entityId,
      local2008 = local1916.state.entities.find(
        (arg940) => arg940.id === local2007,
      );
    if (
      !local2008 ||
      local2008.hidden ||
      local2008.locked ||
      local1916.state.definitions[local2008.componentId]?.kind !== "profile"
    )
      return null;
    let local2009 = local2006.face?.normal
      .clone()
      .applyNormalMatrix(
        new THREE_21.Matrix3().getNormalMatrix(local2006.object.matrixWorld),
      )
      .normalize();
    return {
      entityId: local2007,
      pick: local2009
        ? geometryCore_ya(
            local1916.state,
            arg924.connectionRecipes,
            local2007,
            local2006.point,
            local2009,
          )
        : null,
    };
  }
  function fn248(arg941, arg942, arg943) {
    let local2011 = [arg941, arg942, ...arg943];
    if (local2011.length < 3)
      return {
        origin: arg941,
        end: arg942,
        intermediates: arg943,
      };
    let local2012 = local1916.state.entities.find(
      (arg944) => arg944.id === arg941.entityId,
    );
    if (!local2012)
      return {
        origin: arg941,
        end: arg942,
        intermediates: arg943,
      };
    let local2013 = new THREE_21.Vector3(0, 0, 1)
        .applyQuaternion(new THREE_21.Quaternion(...local2012.quaternion))
        .normalize(),
      local2014 = arg942.point.clone().sub(arg941.point),
      local2015 = local2014.addScaledVector(
        local2013,
        -local2014.dot(local2013),
      );
    if (local2015.lengthSq() < 0.000001)
      return {
        origin: arg941,
        end: arg942,
        intermediates: arg943,
      };
    local2015.normalize();
    let local2016 = [...local2011].sort(
        (arg945, arg946) =>
          arg945.point.dot(local2015) - arg946.point.dot(local2015),
      ),
      local2017 = local2016[0],
      local2018 = local2016[local2016.length - 1],
      local2019 = local2016.slice(1, -1),
      local2020 = local1916.state.entities.find(
        (arg947) => arg947.id === local2017.entityId,
      ),
      local2021 = arg941.station;
    if (local2017.entityId !== arg941.entityId && local2020) {
      let local2022 = new THREE_21.Vector3(0, 0, 1)
          .applyQuaternion(new THREE_21.Quaternion(...local2020.quaternion))
          .normalize(),
        local2023 = arg941.point
          .clone()
          .addScaledVector(local2013, arg941.station - arg941.station),
        local2024 = local2017.point
          .clone()
          .addScaledVector(local2022, -local2017.station);
      local2021 = local2023.sub(local2024).dot(local2022);
    }
    return {
      origin: {
        ...local2017,
        station: local2021,
      },
      end: local2018,
      intermediates: local2019,
    };
  }
  function fn249(arg948) {
    let fn262 = (arg949, arg950) => {
        if (!arg949.value.trim() || !arg949.checkValidity())
          throw Error("请输入有效的" + arg950);
        return arg949.valueAsNumber;
      },
      local2025 = {
        mode: local1917,
        diameter: Number(local1919.value),
        count: fn262(local1920, "光轴数量（1～50）"),
        layout: local1921.value,
      },
      local2026 = {
        ...local1963,
        station:
          local2025.layout === "between-margins"
            ? local1963.station
            : fn262(local1932, "起点距离"),
      };
    if (
      (local2025.layout === "between-margins"
        ? ((local2025.startMarginMm = fn262(local1923, "起端附加净距")),
          (local2025.endMarginMm = fn262(local1924, "末端附加净距")))
        : local2025.count > 1 &&
          (local2025.spacingMm = fn262(local1922, "轴距")),
      fn228())
    ) {
      if (
        ((local2025.startExtensionMm = fn262(local1925, "首端伸出量")),
        (local2025.endExtensionMm = fn262(local1926, "末端伸出量")),
        fn231())
      ) {
        let local2028 = fn248(local2026, arg948.pick, local1972);
        return (
          (local2025.intermediateSlots = local2028.intermediates),
          {
            origin: local2028.origin,
            end: local2028.end,
            options: local2025,
            result: geometryCore_Na(
              local1916.state,
              arg924.connectionRecipes,
              local2028.origin,
              local2028.end,
              local2025,
            ),
          }
        );
      }
      return {
        origin: local2026,
        end: arg948.pick,
        options: local2025,
        result: geometryCore_Na(
          local1916.state,
          arg924.connectionRecipes,
          local2026,
          arg948.pick,
          local2025,
        ),
      };
    }
    if (arg948.pick)
      try {
        return {
          origin: local2026,
          end: arg948.pick,
          options: local2025,
          result: geometryCore_Na(
            local1916.state,
            arg924.connectionRecipes,
            local2026,
            arg948.pick,
            local2025,
          ),
        };
      } catch {}
    let local2027 = {
      entityId: arg948.entityId,
    };
    return {
      origin: local2026,
      end: local2027,
      options: local2025,
      result: geometryCore_Na(
        local1916.state,
        arg924.connectionRecipes,
        local2026,
        local2027,
        local2025,
      ),
    };
  }
  function fn250(arg951) {
    let local2029 = geometryCore_Ea(arg951),
      local2030 = Number(local1935.value);
    (local1935.replaceChildren(
      ...local2029.map((arg952) =>
        appLogger_m("option", {
          value: arg952,
          text: "Ø" + arg952 + " mm",
        }),
      ),
    ),
      (local1935.value = String(
        local2029.includes(local2030)
          ? local2030
          : local2029.includes(arg951)
            ? arg951
            : local2029[0],
      )));
  }
  function fn251() {
    if (!local1967) return false;
    let local2031 = [
      "base",
      local1967.entityId,
      local1936.value,
      local1970,
      local1938.checked,
    ].join("|");
    if (local2031 === local1973) return local1974;
    (fn235(), (local1973 = local2031));
    try {
      let local2032 = geometryCore_Ha(local1916.state, local1967.entityId, {
          rodLengthMm: local1936.valueAsNumber,
          branchSign: local1970,
          centered: local1938.checked,
        }),
        local2033 = local1916.state;
      return (
        local1915.previewEntities(local2032.parts, {
          ...local2033,
          definitions: {
            ...local2033.definitions,
            ...local2032.definitions,
          },
          entities: [...local2033.entities, ...local2032.parts],
        }),
        fn73(
          local1915,
          local2032.arrow.origin,
          local2032.arrow.direction,
          local2032.arrow.lengthMm,
        ),
        (local1955.hidden = false),
        (local1955.disabled = false),
        (local1955.textContent = "生成 Ø" + local2032.diameter + " 光轴"),
        fn234(
          local2032.spec.sku +
            " 空孔就绪 · 输入长度后点「生成光轴」或按 Enter（F 切换方向）",
        ),
        (local1974 = true)
      );
    } catch (local2034) {
      return ((local1955.hidden = true), fn234(local2034.message), false);
    }
  }
  function fn252() {
    if (!local1963) return false;
    let local2035 = local1968 ?? local1963.def.shaftGuardSpec.lengthMm / 2,
      local2036 = [
        "single",
        local1963.entityId,
        local2035,
        local1935.value,
        local1969,
        local1970,
        local1937.checked,
        local1936.value,
        local1938.checked,
      ].join("|");
    if (local2036 === local1973) return local1974;
    (fn235(), (local1973 = local2036));
    try {
      let local2037 = geometryCore_Fa(local1916.state, local1963.entityId, {
          stationMm: local2035,
          secondDiameter: Number(local1935.value),
          sideIndex: local1969,
          branchSign: local1970,
          generateRod: local1937.checked,
          rodLengthMm: local1936.valueAsNumber,
          centered: local1938.checked,
        }),
        local2038 = local1916.state;
      return (
        local1915.previewEntities(local2037.parts, {
          ...local2038,
          definitions: {
            ...local2038.definitions,
            ...local2037.definitions,
          },
          entities: [...local2038.entities, ...local2037.parts],
        }),
        fn73(
          local1915,
          local2037.arrow.origin,
          local2037.arrow.direction,
          local2037.arrow.lengthMm,
        ),
        (local1955.hidden = false),
        (local1955.disabled = false),
        (local1955.textContent = local1937.checked
          ? "安装夹具与光轴"
          : "仅安装十字夹具"),
        fn234(
          local2037.spec.sku +
            " · 沿轴 " +
            numberValidation_formatMillimeterValue(local2037.stationMm) +
            " mm" +
            (local1937.checked
              ? " · 衍生 Ø" +
                local2037.secondDiameter +
                " × " +
                numberValidation_formatMillimeterValue(
                  local2037.arrow.lengthMm,
                ) +
                " mm"
              : " · 仅底座") +
            " · Tab 换侧 / F 反向 / Enter 安装",
        ),
        (local1974 = true)
      );
    } catch (local2039) {
      return ((local1955.hidden = true), fn234(local2039.message), false);
    }
  }
  function fn253(arg953) {
    if (!local1948.value.trim() || !local1948.checkValidity())
      throw Error("请输入有效的两端净距");
    let local2040 = fn66(
        local1916.state,
        local1964.entityId,
        local1963.entityId,
        arg953?.entityId || null,
        {
          pointsPerRod: Number(local1947.value),
          endMarginMm: local1948.valueAsNumber,
          shortDiameter: local1949.value ? Number(local1949.value) : null,
          offsetSign: local1971,
          cutHoles: local1951.checked,
        },
      ),
      local2041 = local1916.state;
    local1915.previewEntities(local2040.parts, {
      ...local2041,
      definitions: {
        ...local2041.definitions,
        ...local2040.definitions,
      },
      entities: [...local2041.entities, ...local2040.parts],
    });
    let local2042 = new THREE_21.Vector3().fromArray(local2040.normal),
      local2043 = new THREE_21.Vector3(1, 0, 0);
    (Math.abs(local2042.dot(local2043)) > 0.9 && local2043.set(0, 1, 0),
      local2043
        .addScaledVector(local2042, -local2042.dot(local2043))
        .normalize()
        .multiplyScalar(5));
    let local2044 = local2042.clone().cross(local2043);
    for (let {
      boardPoint: local2049,
      usesExistingHole: local2050,
    } of local2040.points) {
      if (local2050) continue;
      let local2051 = new THREE_21.Vector3().fromArray(local2049);
      for (let local2052 of [local2043, local2044])
        local1915.previewLine(
          local2051.clone().sub(local2052),
          local2051.clone().add(local2052),
          14984486,
          {
            preserve: true,
            append: true,
          },
        );
    }
    let local2045 = local2040.drills.filter(
        (arg954) => !arg954.usesExistingHole,
      ).length,
      local2046 = local2040.drills.length - local2045,
      local2047 = local2045
        ? local1951.checked
          ? " · 将在板面自动开 " +
            local2045 +
            " 个 Ø" +
            local2040.drillDiameter +
            " mm 通孔"
          : " · " + local2045 + " 处穿板位"
        : "",
      local2048 = local2046 ? " · " + local2046 + " 处直穿已有圆孔" : "";
    ((local1955.hidden = false),
      (local1955.disabled = false),
      (local1955.textContent =
        "安装 " + local2040.points.length + " 组前后十字固定"),
      fn234(
        local2040.points.length +
          " 组 " +
          local2040.clampSku +
          " 前后夹紧 + Ø" +
          local2040.shortDiameter +
          " 短轴" +
          local2048 +
          local2047 +
          " · 每点独立可移动",
      ));
  }
  function fn254(arg955) {
    if (fn229() && local1967) return fn251();
    if (fn229() && (!arg955 || arg955.entityId === local1963.entityId))
      return fn252();
    if (fn230()) {
      let local2054 =
          arg955 && arg955.entityId !== local1963.entityId
            ? arg955.entityId
            : null,
        local2055 = [
          "board",
          local1964.entityId,
          local1963.entityId,
          local2054 || "",
          local1947.value,
          local1948.value,
          local1949.value,
          local1971,
          local1951.checked,
        ].join("|");
      if (local2055 === local1973) return local1974;
      (fn235(), (local1973 = local2055));
      try {
        return (fn253(local2054 ? arg955 : null), (local1974 = true));
      } catch (local2056) {
        return ((local1955.hidden = true), fn234(local2056.message), false);
      }
    }
    if (!arg955 || arg955.entityId === local1963.entityId)
      return (fn235(), fn234(fn237()), false);
    let local2053 = [
      arg955.entityId,
      arg955.pick?.slotKey,
      local1932.value,
      local1917,
      local1919.value,
      local1920.value,
      local1921.value,
      local1922.value,
      local1923.value,
      local1924.value,
      local1925.value,
      local1926.value,
      local1968,
      local1935.value,
      local1969,
      ...local1972.flatMap(({ entityId: arg956, slotKey: arg957 }) => [
        arg956,
        arg957,
      ]),
    ].join("|");
    if (local2053 === local1973) return local1974;
    (fn235(), (local1973 = local2053));
    try {
      let local2057 = local1916.state,
        local2058 = fn229();
      if (local2058 && fn244(local1963, arg955)) {
        let local2066 = geometryCore_Ja(
          local2057,
          local1963.entityId,
          arg955.entityId,
          {
            stationMm: local1968 ?? local1963.def.shaftGuardSpec.lengthMm / 2,
            secondDiameter: Number(local1935.value),
            sideSign: local1969 % 2 === 0 ? 1 : -1,
          },
        );
        return (
          local1915.previewEntities(local2066.parts, {
            ...local2057,
            definitions: {
              ...local2057.definitions,
              ...local2066.definitions,
            },
            entities: [...local2057.entities, ...local2066.parts],
          }),
          (local1955.hidden = true),
          fn234(
            "平行双轴跨接 · Ø" +
              local2066.secondDiameter +
              " × " +
              numberValidation_formatMillimeterValue(local2066.rodLengthMm) +
              " mm + " +
              local2066.clampCount +
              " 个 " +
              local2066.spec.sku +
              "（Tab 换前/后侧）· 单击安装",
          ),
          (local1974 = true)
        );
      }
      let { result: local2059, options: local2060 } = local2058
        ? {
            result: geometryCore_Da(
              local2057,
              local1963.entityId,
              arg955.entityId,
            ),
          }
        : fn249(arg955);
      if (
        (local1915.previewEntities(local2059.parts, {
          ...local2057,
          definitions: {
            ...local2057.definitions,
            ...local2059.definitions,
          },
          entities: [...local2057.entities, ...local2059.parts],
        }),
        local2058)
      ) {
        let {
          sku: local2067,
          diameters: local2068,
          axisSpacingMm: local2069,
        } = local2059.spec;
        return (
          (local1955.hidden = true),
          fn234(
            local2067 +
              " · Ø" +
              local2068.join(" × Ø") +
              " · 轴线层差 " +
              numberValidation_formatMillimeterValue(local2069) +
              " mm · 单击安装双轴夹具",
          ),
          (local1974 = true)
        );
      }
      let local2061 =
          local2060.count > 1
            ? " · 轴距 " +
              numberValidation_formatMillimeterValue(local2059.spacingMm) +
              " mm"
            : "",
        local2062 = [
          ...new Set(
            local2059.mounting.map(
              ({ thread: arg958, lengthMm: arg959 }) =>
                "M" + arg958 + "×" + arg959,
            ),
          ),
        ].join(" / "),
        { sku: local2063 } = (fn228() ? geometryCore_xa : geometryCore_wa)[
          local2060.diameter
        ],
        local2064 = fn231()
          ? local1966
            ? " · 继续点其他型材增减轴座，或点「安装」"
            : " · 单击确定另一根型材"
          : " · 单击安装",
        local2065 =
          local1966 && fn231()
            ? " · 每根 " +
              local2059.mounting.length +
              " 个轴座（共 " +
              local2059.mounting.length +
              " 根型材）"
            : "";
      return (
        fn234(
          fn236(local1963.entityId) +
            " → " +
            fn236(arg955.entityId) +
            " · " +
            local2063 +
            " · 螺钉 " +
            local2062 +
            " · " +
            local2060.count +
            " 根" +
            local2061 +
            " · 参考下料 " +
            numberValidation_formatMillimeterValue(local2059.lengthMm) +
            " mm/根" +
            local2065 +
            local2064,
        ),
        (local1974 = true)
      );
    } catch (local2070) {
      return (fn234(local2070.message), false);
    }
  }
  let fn255 = () => {
    if (fn229() && local1967) {
      (fn251(), (local1955.disabled = !local1974));
      return;
    }
    (local1963 && fn254(local1966 ?? local1965),
      (local1955.disabled = !local1974));
  };
  function fn256(arg960) {
    if (
      !arg960 ||
      arg960.entityId === local1963.entityId ||
      arg960.entityId === local1966.entityId
    )
      return;
    let local2071 = local1972,
      local2072 = local2071.find(
        (arg961) => arg961.entityId === arg960.entityId,
      );
    if (
      ((local1972 =
        local2072?.slotKey === arg960.slotKey
          ? local2071.filter((arg962) => arg962 !== local2072)
          : [...local2071.filter((arg963) => arg963 !== local2072), arg960]),
      fn255(),
      !local1974)
    ) {
      let local2073 = local1956.textContent;
      ((local1972 = local2071), fn255(), fn234(local2073));
    }
  }
  function fn257() {
    if (fn229() && local1967) {
      try {
        local1976 = true;
        let local2074 = geometryCore_Ia(local1916, local1967.entityId, {
          rodLengthMm: local1936.valueAsNumber,
          branchSign: local1970,
          centered: local1938.checked,
        });
        (local1916.select(local2074.parts.map((arg964) => arg964.id)),
          fn238(),
          arg924.ui.message(
            "已从 " +
              local2074.spec.sku +
              " 生成 Ø" +
              local2074.diameter +
              " × " +
              numberValidation_formatMillimeterValue(local2074.arrow.lengthMm) +
              " mm 光轴。",
          ));
      } catch (local2075) {
        (fn234(local2075.message), arg924.ui.message(local2075.message, true));
      } finally {
        local1976 = false;
      }
      return;
    }
    if (
      fn229() &&
      local1963 &&
      (!local1966 || local1966.entityId === local1963.entityId)
    ) {
      try {
        local1976 = true;
        let local2076 = geometryCore_Ga(local1916, local1963.entityId, {
          stationMm: local1968 ?? local1963.def.shaftGuardSpec.lengthMm / 2,
          secondDiameter: Number(local1935.value),
          sideIndex: local1969,
          branchSign: local1970,
          generateRod: local1937.checked,
          rodLengthMm: local1936.valueAsNumber,
          centered: local1938.checked,
        });
        (local1916.select(local2076.parts.map((arg965) => arg965.id)),
          fn238(),
          arg924.ui.message(
            local2076.parts.length > 1
              ? "已安装 " +
                  local2076.spec.sku +
                  " 并生成 Ø" +
                  local2076.secondDiameter +
                  " × " +
                  numberValidation_formatMillimeterValue(
                    local2076.arrow.lengthMm,
                  ) +
                  " mm 垂直光轴。"
              : "已安装 " +
                  local2076.spec.sku +
                  " 十字固定夹底座，可随时点击该底座衍生垂直光轴。",
          ));
      } catch (local2077) {
        (fn234(local2077.message), arg924.ui.message(local2077.message, true));
      } finally {
        local1976 = false;
      }
      return;
    }
    if (fn230() && local1964 && local1963) {
      (async () => {
        try {
          ((local1976 = true),
            (local1955.disabled = true),
            fn234("正在生成前后十字固定夹与穿板孔位…"));
          let local2078 = await fn67(
            local1916,
            local1964.entityId,
            local1963.entityId,
            local1966?.entityId || null,
            {
              pointsPerRod: Number(local1947.value),
              endMarginMm: local1948.valueAsNumber,
              shortDiameter: local1949.value ? Number(local1949.value) : null,
              offsetSign: local1971,
              cutHoles: local1951.checked,
            },
          );
          local1916.select(
            local2078.parts.slice(0, 3).map((arg966) => arg966.id),
          );
          let local2079 = local2078.drills.filter(
            (arg967) => !arg967.usesExistingHole,
          ).length;
          (fn238(),
            arg924.ui.message(
              "已安装 " +
                local2078.points.length +
                " 组 " +
                local2078.clampSku +
                " 前后十字固定夹 + Ø" +
                local2078.shortDiameter +
                " 短轴（每个固定点可单独移动）" +
                (local2079 && local1951.checked
                  ? "，并在板面切出 " +
                    local2079 +
                    " 个 Ø" +
                    local2078.drillDiameter +
                    " mm 穿板孔"
                  : "") +
                "。",
            ));
        } catch (local2080) {
          (fn234(local2080.message),
            arg924.ui.message(local2080.message, true));
        } finally {
          local1976 = false;
        }
      })();
      return;
    }
    fn258(local1966);
  }
  function fn258(arg968) {
    if (arg968)
      try {
        local1976 = true;
        let local2081, local2082;
        if (fn229())
          fn244(local1963, arg968)
            ? ((local2081 = geometryCore_Ka(
                local1916,
                local1963.entityId,
                arg968.entityId,
                {
                  stationMm:
                    local1968 ?? local1963.def.shaftGuardSpec.lengthMm / 2,
                  secondDiameter: Number(local1935.value),
                  sideSign: local1969 % 2 === 0 ? 1 : -1,
                },
              )),
              (local2082 =
                "已跨接生成 Ø" +
                local2081.secondDiameter +
                " × " +
                numberValidation_formatMillimeterValue(local2081.rodLengthMm) +
                " mm 垂直光轴与 " +
                local2081.clampCount +
                " 个 " +
                local2081.spec.sku +
                " 十字固定夹。"))
            : ((local2081 = geometryCore_Ma(
                local1916,
                local1963.entityId,
                arg968.entityId,
              )),
              (local2082 = "已添加 " + local2081.spec.sku + " 十字固定夹。"));
        else {
          let {
            origin: local2083,
            end: local2084,
            options: local2085,
          } = fn249(arg968);
          ((local2081 = geometryCore_Oa(
            local1916,
            arg924.connectionRecipes,
            local2083,
            local2084,
            local2085,
          )),
            (local2082 =
              "已安装 " +
              (fn228() ? "SK" : "SHF") +
              local1919.value +
              " 光轴 " +
              local2085.count +
              " 根，每根配 " +
              local2081.mounting.length +
              " 个轴座，参考下料 " +
              numberValidation_formatMillimeterValue(local2081.lengthMm) +
              " mm/根。"));
        }
        (local1916.select(local2081.parts.map((arg969) => arg969.id)),
          fn238(),
          arg924.ui.message(local2082));
      } catch (local2086) {
        (fn234(local2086.message), arg924.ui.message(local2086.message, true));
      } finally {
        local1976 = false;
      }
  }
  function fn259() {
    let local2087 = local1921.value === "between-margins";
    ((local1933.hidden = !local1963 || local2087 || fn232()),
      (local1927.hidden = local2087 || !(local1920.valueAsNumber > 1)),
      (local1928.hidden = local1929.hidden = !local2087),
      (local1930.hidden = local1931.hidden = !fn228()));
    let local2088 = fn229() && (!!local1963 || !!local1967);
    ((local1946.hidden = !local2088),
      (local1941.hidden = !!local1967),
      (local1942.hidden = !!local1967),
      (local1939.hidden = !!local1967),
      (local1943.hidden = !local1967 && !local1937.checked),
      (local1944.hidden = !local1967 && !local1937.checked));
  }
  function fn260() {
    for (let [local2090, local2091] of local1918)
      local2091.setAttribute("aria-pressed", String(local2090 === local1917));
    ((local1934.hidden = fn232()),
      (local1954.hidden = !fn228()),
      (local1952.hidden = !fn230()),
      (local1946.hidden = true));
    let local2089 = local1919.value;
    if (!local1934.hidden) {
      let local2092 = fn228() ? geometryCore_xa : geometryCore_wa,
        local2093 = geometryCore_va
          .map((arg970) => local2092[arg970])
          .filter(Boolean);
      (local1919.replaceChildren(
        ...local2093.map(({ sku: arg971, diameter: arg972 }) =>
          appLogger_m("option", {
            value: arg972,
            text: arg971 + " · Ø" + arg972,
          }),
        ),
      ),
        local2092[local2089] && geometryCore_va.includes(Number(local2089))
          ? (local1919.value = local2089)
          : local2092[8] && (local1919.value = "8"));
    }
    fn238();
  }
  for (let local2094 of [
    local1932,
    local1922,
    local1925,
    local1926,
    local1923,
    local1924,
  ])
    local2094.addEventListener("input", fn255);
  (local1920.addEventListener("input", () => {
    (fn259(), fn255());
  }),
    local1921.addEventListener("change", () => {
      (fn259(), fn255());
    }),
    local1947.addEventListener("change", fn255),
    local1948.addEventListener("input", fn255),
    local1949.addEventListener("change", fn255),
    local1951.addEventListener("change", fn255),
    local1935.addEventListener("change", fn255),
    local1936.addEventListener("input", fn255),
    local1937.addEventListener("change", () => {
      (fn259(), fn255());
    }),
    local1938.addEventListener("change", fn255),
    local1919.addEventListener("change", fn255),
    local1953.addEventListener("change", fn238));
  let fn261 = (arg973) => {
    if (arg973.key === "Escape") {
      (arg973.preventDefault(),
        arg973.stopPropagation(),
        arg924.input.activate("select"));
      return;
    }
    if (fn230() && local1964 && local1963) {
      if (arg973.key === "Tab") {
        (arg973.preventDefault(),
          arg973.stopPropagation(),
          (local1971 *= -1),
          fn255());
        return;
      }
      if (arg973.key === "Enter" && local1974 && !local1955.hidden) {
        (arg973.preventDefault(), arg973.stopPropagation(), fn257());
        return;
      }
    }
    if (fn229() && (local1963 || local1967)) {
      if (arg973.key === "Tab" && local1963 && !local1967) {
        (arg973.preventDefault(),
          arg973.stopPropagation(),
          (local1969 = (local1969 + 1) % 4),
          fn255());
        return;
      }
      if (
        (arg973.key === "f" || arg973.key === "F") &&
        document.activeElement?.tagName !== "INPUT"
      ) {
        (arg973.preventDefault(),
          arg973.stopPropagation(),
          (local1970 *= -1),
          fn255());
        return;
      }
      if (arg973.key === "Enter" && local1974 && !local1955.hidden) {
        (arg973.preventDefault(), arg973.stopPropagation(), fn257());
        return;
      }
    }
  };
  local1961.addEventListener("keydown", fn261);
  let local1977 = {
    preferFace: true,
    hint: "光轴 · 选择安装场景，按提示定位 · Esc 退出",
    activate() {
      (arg924.library.close(),
        (document.body || local1915.el).append(local1961),
        typeof innerWidth == "number" &&
          typeof addEventListener == "function" &&
          (local1962 = dialogUtils_enhanceDialogWindow(local1961, local1958, {
            remember: value23,
          })),
        fn260(),
        window.addEventListener("keydown", fn261),
        (local1975 = local1916.on("change", () => {
          !local1976 && (local1963 || local1964 || local1967) && fn238();
        })));
    },
    move() {
      if (local1966 && fn231()) {
        let local2096 = fn239(),
          local2097 =
            local2096 &&
            local2096.entityId !== local1963.entityId &&
            local2096.entityId !== local1966.entityId;
        local1977.faceSnap = local2097
          ? {
              point: local2096.point,
              label: fn236(local2096.entityId) + " · 添加/移除轴座",
              marker: true,
            }
          : null;
        return;
      }
      if (local1967 || local1966) return;
      if (local1963) {
        if (fn229()) {
          let local2098 = fn241();
          if (local2098 && local2098.entityId === local1963.entityId) {
            ((local1968 = fn246(local1963, local2098.point)),
              (local1965 = null),
              fn252(),
              (local1977.faceSnap = {
                point: local2098.point,
                label:
                  "沿轴 " +
                  numberValidation_formatMillimeterValue(local1968) +
                  " mm · 单击定位",
                marker: true,
              }));
            return;
          }
          if (local2098 && local2098.entityId !== local1963.entityId) {
            ((local1965 = local2098),
              fn244(local1963, local2098) &&
                (local1968 = fn246(local1963, local2098.point)),
              (local1977.faceSnap = {
                point: local2098.point,
                label:
                  fn236(local2098.entityId) +
                  " · " +
                  (fn244(local1963, local2098)
                    ? "跨接垂直光轴"
                    : "双轴十字夹具"),
                marker: true,
              }),
              fn254(local1965));
            return;
          }
          ((local1965 = null), (local1977.faceSnap = null), fn252());
          return;
        }
        ((local1965 = fn247()), fn254(local1965));
        return;
      }
      if (fn229()) {
        let local2099 = fn241() || fn242(),
          local2100 = local2099?.def?.shaftGuardSpec?.kind === "cross-clamp";
        local1977.faceSnap = local2099
          ? {
              point: local2099.point,
              label:
                fn236(local2099.entityId) +
                " · " +
                (local2100 ? "点空孔底座衍生光轴" : "选择光轴"),
              marker: true,
            }
          : null;
        return;
      }
      let local2095 =
        fn230() && !local1964 ? fn243() : fn232() ? fn241() : fn239();
      local1977.faceSnap = local2095
        ? {
            point: local2095.point,
            label:
              fn236(local2095.entityId) +
              " · " +
              (fn230() && !local1964
                ? "选择板件"
                : fn232()
                  ? "选择光轴"
                  : "光轴起点"),
            marker: true,
          }
        : null;
    },
    up(arg974, arg975, arg976) {
      if (!(arg976 > 5) && !local1967) {
        if (local1966) {
          fn231() && fn256(fn239());
          return;
        }
        if (fn230() && !local1964) {
          if (((local1964 = fn243()), !local1964)) {
            fn234(fn233());
            return;
          }
          ((local1957.disabled = false),
            (local1977.faceSnap = null),
            fn234("已选 " + fn236(local1964.entityId) + " · 点第一根光轴"));
          return;
        }
        if (!local1963) {
          if (fn229()) {
            let local2102 = fn242();
            if (local2102) {
              ((local1967 = local2102),
                (local1957.disabled = false),
                fn259(),
                (local1977.faceSnap = null),
                fn251());
              return;
            }
          }
          let local2101 = fn232() ? fn241() : fn239();
          if (!local2101) {
            fn234(
              local1964
                ? "已选 " + fn236(local1964.entityId) + " · 点第一根光轴"
                : fn233(),
            );
            return;
          }
          if (
            ((local1963 = local2101), (local1957.disabled = false), fn229())
          ) {
            ((local1968 = fn246(local2101, local2101.point)),
              fn250(local2101.def.shaftGuardSpec.diameter),
              fn259(),
              (local1977.faceSnap = null),
              fn252());
            return;
          }
          if (
            (fn259(),
            !fn232() &&
              ((local1932.value = String(Number(local2101.station.toFixed(3)))),
              fn228()))
          ) {
            let local2103 = fn245(local2101);
            ((local1925.value = String(local2103)),
              (local1926.value = String(local2103)));
          }
          if (((local1977.faceSnap = null), fn230())) {
            fn254(null);
            return;
          }
          fn234(fn237());
          return;
        }
        if (fn229()) {
          let local2104 = fn241();
          if (local2104 && local2104.entityId !== local1963.entityId) {
            fn258(local2104);
            return;
          }
          if (local2104 && local2104.entityId === local1963.entityId) {
            ((local1968 = fn246(local1963, local2104.point)),
              (local1966 = local1963),
              fn252());
            return;
          }
          return;
        }
        if (
          ((local1965 = fn247()),
          fn235(),
          !local1965 || local1965.entityId === local1963.entityId)
        ) {
          if (fn230()) {
            fn254(null);
            return;
          }
          fn234(fn237());
          return;
        }
        if (fn230()) {
          fn254(local1965) && (local1966 = local1965);
          return;
        }
        if (fn231()) {
          fn254(local1965) &&
            ((local1966 = local1965),
            fn235(),
            (local1955.hidden = false),
            fn255());
          return;
        }
        fn258(local1965);
      }
    },
    suspend() {
      ((local1965 = null),
        (local1977.faceSnap = null),
        !local1966 && !local1967 && !(fn229() && local1963) && fn235());
    },
    cancel() {
      (window.removeEventListener("keydown", fn261),
        local1975?.(),
        local1962?.(),
        (local1962 = null),
        fn238(),
        local1961.remove());
    },
  };
  return local1977;
}
import * as THREE_22 from "three";
function fn75(arg977, { definition: arg978 }) {
  let local2105 = geometryCore_F[arg978?.shelfSupportSeries];
  if (!local2105) throw Error("层板托型号无效");
  let local2106 = arg978.shelfSupportFace || "front",
    local2107 = null,
    local2108 = null,
    local2109 = {
      [local2106]: arg978,
    },
    fn263 = () =>
      (local2109[local2106] ??= geometryCore_G(
        arg978.shelfSupportSeries,
        local2106,
      )),
    local2110 = new THREE_22.Vector3(0, 0, 1);
  function fn264() {
    let { x: local2112, y: local2113 } = arg977.input.pointer;
    for (let local2114 of geometryCore_m(
      arg977.viewport,
      local2112,
      local2113,
    )) {
      let local2115 = local2114.entity,
        local2116 = local2114.definition,
        local2117 = local2116.bounds || local2116.meshData?.bounds,
        local2118 = new THREE_22.Quaternion(...local2115.quaternion),
        local2119 = local2110.clone().applyQuaternion(local2118).normalize();
      if (
        local2115.locked ||
        !local2117 ||
        arg977.connectionRecipes?.profiles?.[local2116.abstractId]
          ?.profileGroup !==
          "T" + arg978.shelfSupportSeries.slice(0, 2) + "M"
      )
        continue;
      let local2120 = local2114.normal
        .clone()
        .applyQuaternion(local2118.clone().invert());
      if (
        local2114.nearMiss ||
        Math.abs(local2120.z) > 0.0001 ||
        Math.max(Math.abs(local2120.x), Math.abs(local2120.y)) < 1 - 0.0001
      )
        continue;
      let local2121 = Math.abs(local2120.x) > Math.abs(local2120.y) ? 0 : 1,
        local2122 = Math.sign(local2120.getComponent(local2121)),
        local2123 = geometryCore_i(local2116)[local2121 + ":" + local2122];
      if (
        !local2123?.length ||
        !local2122 ||
        local2115.length < local2105.width
      )
        continue;
      let local2124 = local2114.point
          .clone()
          .sub(new THREE_22.Vector3(...local2115.position))
          .applyQuaternion(local2118.clone().invert()),
        local2125 = 1 - local2121,
        local2126 = local2123.reduce((arg979, arg980) =>
          Math.abs(arg980.center - local2124.getComponent(local2125)) <
          Math.abs(arg979.center - local2124.getComponent(local2125))
            ? arg980
            : arg979,
        );
      if (
        local2124.z < local2105.width / 2 - 0.0001 ||
        local2124.z > local2115.length - local2105.width / 2 + 0.0001
      )
        continue;
      let local2127 = [0, 0, 0],
        local2128 = [0, 0, 0];
      ((local2127[local2121] =
        local2122 > 0 ? local2117.max[local2121] : local2117.min[local2121]),
        (local2127[local2125] = local2126.center),
        (local2128[local2121] = local2122));
      let local2129 = {
          key:
            "shelf:" +
            local2121 +
            ":" +
            local2122 +
            ":" +
            local2126.center.toFixed(3),
          localPoint: local2127,
          localAxis: local2128,
        },
        local2130 = geometryCore_q(local2116, local2129),
        local2131 = geometryCore_r(
          local2116,
          local2129,
          local2105.shoulderDepth + 0.2,
        ),
        local2132 = geometryCore_r(
          local2116,
          local2129,
          local2105.tongueDepth - 0.2,
        );
      if (
        local2126.width + 0.001 < local2105.neckHeight ||
        local2130 === null ||
        local2130 + 0.001 < local2105.tongueDepth ||
        local2131 === null ||
        local2131 + 0.001 < local2105.headHeight ||
        local2132 === null ||
        local2132 + 0.001 < local2105.headHeight
      )
        continue;
      (local2124.setComponent(
        local2121,
        local2122 > 0 ? local2117.max[local2121] : local2117.min[local2121],
      ),
        local2124.setComponent(local2125, local2126.center));
      let local2133 = local2124
          .applyQuaternion(local2118)
          .add(new THREE_22.Vector3(...local2115.position)),
        local2134 = local2114.normal.clone().normalize(),
        local2135 = new THREE_22.Vector3()
          .crossVectors(local2119, local2134)
          .normalize(),
        local2136 = new THREE_22.Quaternion().setFromRotationMatrix(
          new THREE_22.Matrix4().makeBasis(local2119, local2134, local2135),
        ),
        local2137 =
          local2106 === "front"
            ? local2105.frontSupportOffsetMm
            : local2105.reverseSupportOffsetMm;
      return {
        position: local2133.addScaledVector(local2135, local2137),
        quaternion: local2136,
        host: local2115,
        mode: local2106,
        slot: local2126,
      };
    }
    return null;
  }
  let local2111 = {
    preferFace: true,
    hint: "层板托 · 指向同系列型材真实槽面定点放置；Tab 切换正反装；Esc 退出",
    move(arg981) {
      if (((local2107 = arg981), (local2108 = fn264()), !local2108)) {
        (arg977.viewport.clearPreview(), (local2111.faceSnap = null));
        return;
      }
      ((local2111.faceSnap = {
        point: local2108.position,
        label:
          arg978.shelfSupportSeries +
          " 层板托 · " +
          (local2106 === "front" ? "正装" : "反装") +
          "槽位",
        marker: true,
      }),
        arg977.viewport.previewComponent(
          fn263(),
          local2108.position,
          null,
          local2108.quaternion,
        ));
    },
    key(arg982) {
      return arg982.key !== "Tab"
        ? false
        : (arg982.preventDefault(),
          (local2106 = local2106 === "front" ? "reverse" : "front"),
          local2107 && local2111.move(local2107),
          true);
    },
    up(arg983) {
      if ((local2111.move(arg983), !local2108))
        throw Error("请指向同系列型材的真实槽面放置层板托");
      let local2138 = fn263(),
        local2139 = geometryCore_Wb("component", {
          name: local2138.name,
          componentId: local2138.id,
          position: local2108.position.toArray(),
          quaternion: local2108.quaternion.toArray(),
          groupId: arg977.editingGroup,
          shelfSupportPlacement: {
            version: 1,
            profileId: local2108.host.id,
            mode: local2106,
          },
        });
      (arg977.doc.transact("放置层板托", (arg984) => {
        let local2140 = arg984.definitions[local2138.id];
        if (local2140 && local2140.meshHash !== local2138.meshHash)
          throw Error("层板托模型版本冲突");
        ((arg984.definitions[local2138.id] = local2138),
          arg984.entities.push(local2139));
      }),
        arg977.doc.select([local2139.id]),
        arg977.viewport.clearPreview(),
        arg977.ui.message(
          "已放置 " +
            arg978.shelfSupportSeries +
            " 层板托（" +
            (local2106 === "front" ? "正装" : "反装") +
            "）；可继续点击槽面放置。" +
            (local2106 === "reverse"
              ? "反装薄板请另配短于 " +
                (local2105.bodyThickness +
                  local2105.reverseFlushBoardThickness -
                  1) +
                " mm 的 M5 自攻螺钉。"
              : ""),
        ));
    },
    cancel() {
      arg977.viewport.clearPreview();
    },
  };
  return local2111;
}
function fn76(arg985, { length: arg986 }) {
  let local2141 = arg985.doc.state,
    local2142 = arg985.viewport.el,
    local2143 = appLogger_m("div", {
      class: "end-cap-layer",
      "data-rail-slot-layer": "",
    }),
    local2144 = null,
    local2145 = null,
    local2146 = [],
    local2147,
    fn265 = () => {
      for (let { button: local2149, point: local2150 } of local2146) {
        let local2151 = arg985.viewport.project(local2150);
        ((local2149.style.left = local2151.x + "px"),
          (local2149.style.top = local2151.y + "px"),
          (local2149.hidden =
            local2151.z < -1 ||
            local2151.z > 1 ||
            local2151.x < 0 ||
            local2151.y < 0 ||
            local2151.x > local2142.clientWidth ||
            local2151.y > local2142.clientHeight));
      }
    },
    fn266 = (arg987) => {
      ((local2144 = {
        id: local2145.id,
        point: local2145.points[arg987].toArray(),
        selection: {
          front: arg987,
          slotAxis: local2145.slotAxis,
          slotSign: local2145.slotSign,
          slotCenter: local2145.slotCenter,
        },
      }),
        (local2146 = []),
        local2143.replaceChildren(),
        (arg985.input.tool.faceSnap = null),
        arg985.ui.message(
          "已选固定槽及" +
            (arg987 === "start" ? "起点" : "末端") +
            "抽拉方向；请点击移动组件、型材或板件。",
        ));
    };
  function fn267(arg988) {
    if (
      (arg988 &&
        [arg988.id, arg988.slotAxis, arg988.slotSign, arg988.slotCenter].join(
          ":",
        )) ===
      (local2145 &&
        [
          local2145.id,
          local2145.slotAxis,
          local2145.slotSign,
          local2145.slotCenter,
        ].join(":"))
    ) {
      fn265();
      return;
    }
    if (
      ((local2145 = arg988),
      (local2146 = []),
      local2143.replaceChildren(),
      !!arg988)
    ) {
      for (let local2152 of ["start", "end"]) {
        let local2153 = arg988.points[local2152],
          local2154 =
            arg986 +
            " mm 滑轨 · " +
            (local2152 === "start" ? "起点" : "末端") +
            "为抽拉前端 · 点击安装方向箭头",
          local2155 = appLogger_m(
            "button",
            {
              type: "button",
              class: "end-cap-marker",
              "data-rail-slot-marker": local2152,
              "aria-label": local2154,
              title: local2154,
              onclick: (arg989) => {
                (arg989.stopPropagation(), fn266(local2152));
              },
            },
            appLogger_m("span", {
              text: "➜",
            }),
          );
        (local2143.append(local2155),
          local2146.push({
            button: local2155,
            point: local2153,
          }));
      }
      fn265();
    }
  }
  let local2148 = {
    hint:
      arg986 +
      " mm 单根滑轨 · 指向固定纵梁槽面并点端向箭头，再点击移动件；Esc 退出",
    reposition: fn265,
    activate() {
      (arg985.library.close(),
        local2142.append(local2143),
        arg985.viewport.controls.addEventListener("change", fn265),
        (local2147 = new ResizeObserver(fn265)),
        local2147.observe(local2142),
        arg985.ui.message(
          "指向固定纵梁的侧面、上面或下面槽口，再点起点或末端方向箭头。",
        ));
    },
    move() {
      if (local2144) return;
      let { x: local2156, y: local2157 } = arg985.input.pointer;
      for (let local2158 of geometryCore_m(
        arg985.viewport,
        local2156,
        local2157,
      ))
        if (!local2158.nearMiss)
          try {
            let local2159 = geometryCore_T(
              local2141,
              local2158.id,
              local2158.point,
              local2158.normal,
              arg986,
            );
            (fn267(local2159),
              (local2148.faceSnap = {
                point: local2159.points.start,
                label: "滑轨固定槽 · 点击方向箭头",
                marker: true,
              }));
            return;
          } catch {}
      (fn267(null), (local2148.faceSnap = null));
    },
    up(arg990) {
      if (arg985.doc.state !== local2141)
        throw Error("工程已变化，请重新安装滑轨");
      if (!local2144) throw Error("请先点击固定纵梁槽口上的起点或末端方向箭头");
      let local2160 = arg985.viewport.hit?.(
          arg985.input.pointer.x,
          arg985.input.pointer.y,
        ),
        local2161 = local2160?.object?.userData?.entityId || arg990.id;
      if (!local2161) throw Error("请点击移动组件、型材或板件");
      let local2162 = geometryCore_S(
          local2141,
          local2144.id,
          local2161,
          local2144.point,
          arg986,
          local2144.selection,
        ),
        local2163 = local2162.definition,
        local2164 = geometryCore_Wb("component", {
          name: local2163.name,
          componentId: local2163.id,
          position: local2162.position,
          quaternion: local2162.quaternion,
          railMount: local2162.mount,
        });
      (arg985.doc.transact("安装抽屉滑轨", (arg991) => {
        if (arg985.doc.state !== local2141)
          throw Error("工程已变化，请重新安装滑轨");
        let local2165 = arg991.definitions[local2163.id];
        if (local2165 && local2165.meshHash !== local2163.meshHash)
          throw Error("滑轨定义冲突");
        ((arg991.definitions[local2163.id] = local2163),
          arg991.entities.push(local2164));
      }),
        arg985.doc.select([local2164.id]),
        arg985.input.activate("select"),
        arg985.ui.message(
          "已将 " +
            arg986 +
            " mm 单根滑轨固定到所选槽位并绑定移动件；点击滑轨或移动件可抽拉。",
        ));
    },
    cancel() {
      (local2147?.disconnect(),
        arg985.viewport.controls.removeEventListener("change", fn265),
        local2143.remove(),
        arg985.viewport.clearPreview());
    },
  };
  return local2148;
}
import * as THREE_23 from "three";
var value24 = [
    0, 15, 22.5, 30, 45, 60, 67.5, 75, 90, 105, 112.5, 120, 135, 150, 157.5,
    165, 180, -165, -157.5, -150, -135, -120, -112.5, -105, -90, -75, -67.5,
    -60, -45, -30, -22.5, -15,
  ],
  value25 = [
    {
      id: "xz",
      label: "XZ 正面",
      u: new THREE_23.Vector3(1, 0, 0),
      v: new THREE_23.Vector3(0, 0, 1),
      n: new THREE_23.Vector3(0, -1, 0),
    },
    {
      id: "yz",
      label: "YZ 侧面",
      u: new THREE_23.Vector3(0, 1, 0),
      v: new THREE_23.Vector3(0, 0, 1),
      n: new THREE_23.Vector3(1, 0, 0),
    },
    {
      id: "xy",
      label: "XY 水平",
      u: new THREE_23.Vector3(1, 0, 0),
      v: new THREE_23.Vector3(0, 1, 0),
      n: new THREE_23.Vector3(0, 0, 1),
    },
  ];
function fn77(arg992, arg993 = {}, ...arg994) {
  let local2166 = document.createElement(arg992);
  for (let [local2167, local2168] of Object.entries(arg993))
    local2167 === "text"
      ? (local2166.textContent = local2168)
      : local2167 === "onclick"
        ? (local2166.onclick = local2168)
        : local2168 != null &&
          local2166.setAttribute(local2167, String(local2168));
  for (let local2169 of arg994)
    local2169 != null && local2166.append(local2169);
  return local2166;
}
function fn78(arg995) {
  let local2170 = arg995.doc.state,
    local2171 = arg995.activeProfileId;
  if (local2171 && local2170.definitions[local2171]?.kind === "profile")
    return local2170.definitions[local2171];
  let local2172 = Object.values(local2170.definitions || {}).find(
    (arg996) => arg996?.kind === "profile",
  );
  return (
    local2172 ||
    arg995.catalog?.items?.find(
      (arg997) =>
        arg997.kind === "profile" && /30x30.*4F/i.test(arg997.name || ""),
    ) ||
    arg995.catalog?.items?.find((arg998) => arg998.kind === "profile") ||
    null
  );
}
function fn79(arg999, arg1000) {
  let local2173 = arg999.clone().normalize(),
    local2174 = arg1000.clone().normalize();
  Math.abs(local2173.dot(local2174)) > 0.99 &&
    (local2174 =
      Math.abs(local2173.z) < 0.9
        ? new THREE_23.Vector3(0, 0, 1)
        : new THREE_23.Vector3(1, 0, 0));
  let local2175 = new THREE_23.Vector3()
    .crossVectors(local2174, local2173)
    .normalize();
  return (
    (local2174 = new THREE_23.Vector3()
      .crossVectors(local2173, local2175)
      .normalize()),
    new THREE_23.Quaternion().setFromRotationMatrix(
      new THREE_23.Matrix4().makeBasis(local2175, local2174, local2173),
    )
  );
}
function fn80(arg1001, arg1002, arg1003) {
  let local2176 = arg1001.viewport.hit(arg1002, arg1003);
  if (!local2176) return null;
  let local2177 = arg1001.doc.state.entities.find(
      (arg1004) => arg1004.id === local2176.object.userData.entityId,
    ),
    local2178 =
      local2177 && arg1001.doc.state.definitions[local2177.componentId];
  if (!local2177 || local2178?.kind !== "profile" || !local2176.face?.normal)
    return null;
  let local2179 = local2178.bounds || local2178.meshData?.bounds;
  if (!local2179) return null;
  let local2180 = new THREE_23.Quaternion(...local2177.quaternion),
    local2181 = local2180.clone().invert(),
    local2182 = new THREE_23.Vector3(...local2177.position),
    local2183 = new THREE_23.Matrix3().getNormalMatrix(
      local2176.object.matrixWorld,
    ),
    local2184 = local2176.face.normal
      .clone()
      .applyMatrix3(local2183)
      .normalize()
      .clone()
      .applyQuaternion(local2181);
  if (Math.abs(local2184.z) > 0.7) return null;
  let local2185 = local2176.point
      .clone()
      .sub(local2182)
      .applyQuaternion(local2181),
    local2186 = (local2179.min[0] + local2179.max[0]) / 2,
    local2187 = (local2179.min[1] + local2179.max[1]) / 2,
    local2188 = Math.max(
      5,
      Math.min(
        local2177.length - 5,
        numberValidation_parseLengthMm(local2185.z),
      ),
    ),
    local2189,
    local2190,
    local2191;
  if (Math.abs(local2184.x) >= Math.abs(local2184.y)) {
    let local2198 = local2184.x >= 0 ? 1 : -1;
    ((local2189 = new THREE_23.Vector3(
      local2198 > 0 ? local2179.max[0] : local2179.min[0],
      local2187,
      local2188,
    )),
      (local2190 = new THREE_23.Vector3(local2198, 0, 0)),
      (local2191 = local2179.max[1] - local2179.min[1]));
  } else {
    let local2199 = local2184.y >= 0 ? 1 : -1;
    ((local2189 = new THREE_23.Vector3(
      local2186,
      local2199 > 0 ? local2179.max[1] : local2179.min[1],
      local2188,
    )),
      (local2190 = new THREE_23.Vector3(0, local2199, 0)),
      (local2191 = local2179.max[0] - local2179.min[0]));
  }
  let local2192 = local2189.applyQuaternion(local2180).add(local2182),
    local2193 = local2190.applyQuaternion(local2180).normalize(),
    local2194 = new THREE_23.Vector3(0, 0, 1)
      .applyQuaternion(local2180)
      .normalize(),
    local2195 = new THREE_23.Vector3()
      .crossVectors(local2194, local2193)
      .normalize(),
    local2196 = 0,
    local2197 = -1;
  for (let local2200 = 0; local2200 < value25.length; local2200++) {
    let local2201 = Math.abs(local2195.dot(value25[local2200].n));
    local2201 > local2197 && ((local2197 = local2201), (local2196 = local2200));
  }
  return {
    entity: local2177,
    def: local2178,
    point: local2192,
    normal: local2193,
    hostAxis: local2194,
    planeIdx: local2196,
    sectionWidth: local2191,
  };
}
function fn81(arg1005, arg1006, arg1007, arg1008, arg1009) {
  let local2202 = new THREE_23.Ray(
      arg1006.clone().addScaledVector(arg1007, 2),
      arg1007.clone().normalize(),
    ),
    local2203 = null;
  for (let local2204 of arg1005.entities) {
    if (
      local2204.id === arg1008 ||
      local2204.hidden ||
      local2204.type !== "component"
    )
      continue;
    let local2205 = arg1005.definitions[local2204.componentId];
    if (local2205?.kind !== "profile" || !Number.isFinite(local2204.length))
      continue;
    let local2206 = local2205.bounds || local2205.meshData?.bounds;
    if (!local2206) continue;
    let local2207 = new THREE_23.Quaternion(...local2204.quaternion),
      local2208 = local2207.clone().invert(),
      local2209 = new THREE_23.Vector3(...local2204.position),
      local2210 = local2202.origin
        .clone()
        .sub(local2209)
        .applyQuaternion(local2208),
      local2211 = local2202.direction
        .clone()
        .applyQuaternion(local2208)
        .normalize(),
      local2212 = new THREE_23.Ray(local2210, local2211),
      local2213 = new THREE_23.Box3(
        new THREE_23.Vector3(local2206.min[0], local2206.min[1], 0),
        new THREE_23.Vector3(
          local2206.max[0],
          local2206.max[1],
          local2204.length,
        ),
      ),
      local2214 = local2212.intersectBox(local2213, new THREE_23.Vector3());
    if (!local2214) continue;
    let local2215 = local2210.distanceTo(local2214) + 2;
    if (local2215 < 15 || local2215 > 6000) continue;
    let local2216 = Math.abs(local2214.x - local2206.min[0]),
      local2217 = Math.abs(local2214.x - local2206.max[0]),
      local2218 = Math.abs(local2214.y - local2206.min[1]),
      local2219 = Math.abs(local2214.y - local2206.max[1]),
      local2220 = Math.min(local2216, local2217, local2218, local2219);
    if (local2220 > 1.5) continue;
    let local2221;
    local2220 === local2216
      ? (local2221 = new THREE_23.Vector3(-1, 0, 0))
      : local2220 === local2217
        ? (local2221 = new THREE_23.Vector3(1, 0, 0))
        : local2220 === local2218
          ? (local2221 = new THREE_23.Vector3(0, -1, 0))
          : (local2221 = new THREE_23.Vector3(0, 1, 0));
    let local2222 = local2214.clone().applyQuaternion(local2207).add(local2209),
      local2223 = local2221.applyQuaternion(local2207).normalize(),
      local2224 = new THREE_23.Vector3(0, 0, 1)
        .applyQuaternion(local2207)
        .normalize();
    (!local2203 || local2215 < local2203.dist) &&
      (local2203 = {
        entity: local2204,
        def: local2205,
        point: local2222,
        normal: local2223,
        hostAxis: local2224,
        dist: local2215,
      });
  }
  return local2203;
}
function fn82(arg1010, arg1011, arg1012, arg1013, arg1014) {
  let local2225 = arg1011.clone().normalize(),
    local2226 = arg1012.clone().normalize(),
    local2227 = new THREE_23.Vector3()
      .crossVectors(local2225, local2226)
      .normalize(),
    local2228 = new THREE_23.Quaternion().setFromRotationMatrix(
      new THREE_23.Matrix4().makeBasis(local2226, local2227, local2225),
    ),
    local2229 = new THREE_23.BoxGeometry(
      Math.max(18, arg1013 * 0.95),
      Math.max(18, arg1013 * 0.95),
      3.2,
    ),
    local2230 = new THREE_23.MeshBasicMaterial({
      color: arg1014,
      transparent: true,
      opacity: 0.65,
      depthTest: false,
    }),
    local2231 = new THREE_23.Mesh(local2229, local2230);
  (local2231.position.copy(arg1010).addScaledVector(local2225, 1.8),
    local2231.quaternion.copy(local2228),
    (local2231.userData.ownedGeometry = true),
    (local2231.renderOrder = 28));
  let local2232 = new THREE_23.LineSegments(
    new THREE_23.EdgesGeometry(local2229),
    new THREE_23.LineBasicMaterial({
      color: arg1014,
      depthTest: false,
    }),
  );
  (local2232.position.copy(local2231.position),
    local2232.quaternion.copy(local2228),
    (local2232.userData.ownedGeometry = true),
    (local2232.renderOrder = 29));
  let local2233 = new THREE_23.Group();
  return (local2233.add(local2231, local2232), local2233);
}
function fn83(arg1015, arg1016, arg1017, arg1018, arg1019) {
  let local2234 = arg1016.clone().normalize(),
    local2235 = arg1017.clone().normalize(),
    local2236 = Math.max(-1, Math.min(1, local2234.dot(local2235))),
    local2237 = Math.acos(local2236);
  if (local2237 < 0.05 || local2237 > Math.PI - 0.05) return null;
  let local2238 = new THREE_23.Vector3().crossVectors(local2234, local2235);
  if (local2238.lengthSq() < 1e-8) return null;
  local2238.normalize();
  let local2239 = 20,
    local2240 = [];
  for (let local2245 = 0; local2245 <= local2239; local2245++) {
    let local2246 = local2237 * (local2245 / local2239),
      local2247 = local2234
        .clone()
        .applyAxisAngle(local2238, local2246)
        .multiplyScalar(arg1018)
        .add(arg1015);
    local2240.push(local2247);
  }
  let local2241 = new THREE_23.Line(
    new THREE_23.BufferGeometry().setFromPoints(local2240),
    new THREE_23.LineBasicMaterial({
      color: arg1019,
      depthTest: false,
    }),
  );
  ((local2241.userData.ownedGeometry = true), (local2241.renderOrder = 29));
  let local2242 = local2234.clone().applyAxisAngle(local2238, local2237 / 2),
    local2243 = arg1015.clone().addScaledVector(local2242, arg1018 + 16),
    local2244 = Math.round(((local2237 * 180) / Math.PI) * 10) / 10;
  return {
    line: local2241,
    labelPt: local2243,
    deg: local2244,
  };
}
function fn84({
  profileDef: arg1020,
  pStart: arg1021,
  dir: arg1022,
  centerSpan: arg1023,
  planeNormal: arg1024,
  startFaceNormal: arg1025,
  endFaceNormal: arg1026,
  autoMiter: arg1027 = true,
}) {
  let local2248 = arg1022.clone().normalize(),
    local2249 = fn79(local2248, arg1024).toArray(),
    local2250 = arg1020.bounds || arg1020.meshData?.bounds,
    local2251 = null,
    local2252 = 0,
    local2253 = 0;
  if (arg1027 && local2250) {
    let local2259 = {};
    if (arg1025) {
      let local2261 = hardwareGeometry_f(local2249, "start", arg1025);
      local2261 &&
        local2261.angle >= 1 &&
        local2261.angle <= 62 &&
        (local2259.start = local2261);
    }
    if (arg1026) {
      let local2262 = hardwareGeometry_f(local2249, "end", arg1026);
      local2262 &&
        local2262.angle >= 1 &&
        local2262.angle <= 62 &&
        (local2259.end = local2262);
    }
    let local2260 = hardwareGeometry_c(local2259);
    if (local2260) {
      let local2263 = local2260.start
          ? hardwareGeometry_d(local2250, local2260.start)
          : 0,
        local2264 = local2260.end
          ? hardwareGeometry_d(local2250, local2260.end)
          : 0,
        local2265 = numberValidation_parseLengthMm(
          Math.max(20, arg1023 + local2263 / 2 + local2264 / 2),
        );
      local2263 + local2264 < local2265 - 2 &&
        ((local2251 = local2260),
        (local2252 = local2263 / 2),
        (local2253 = local2264 / 2));
    }
  }
  let local2254 = arg1025 ? 0.05 : 0,
    local2255 = arg1026 ? 0.05 : 0,
    local2256 = arg1021
      .clone()
      .addScaledVector(local2248, -Math.max(0, local2252 - local2254)),
    local2257 = Math.max(
      20,
      arg1023 + local2252 + local2253 - local2254 - local2255,
    ),
    local2258 = arg1026
      ? Math.max(20, Math.floor(local2257 * 2) / 2)
      : numberValidation_parseLengthMm(local2257);
  return {
    ent: geometryCore_Wb("component", {
      componentId: arg1020.id,
      name: arg1020.name || "铝型材",
      position: local2256
        .toArray()
        .map((arg1028) => Math.round(arg1028 * 10000) / 10000),
      quaternion: local2249,
      length: local2258,
      ...(local2251
        ? {
            endSlices: local2251,
          }
        : {}),
    }),
    halfStart: local2252,
    halfEnd: local2253,
    endPt: arg1021.clone().addScaledVector(local2248, arg1023),
  };
}
function fn85(arg1029, arg1030 = {}) {
  let local2266 = arg1029.viewport,
    local2267 = arg1030.definition || fn78(arg1029),
    local2268 = 2,
    local2269 = true,
    local2270 = true,
    local2271 = null,
    local2272 = null,
    local2273 = null,
    local2274 = null,
    local2275 = 45,
    local2276 = 400,
    local2277 = null,
    local2278 = fn77("div", {
      style:
        "position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,0.95);border:1px solid #cbd5e1;box-shadow:0 6px 20px rgba(15,23,42,0.12);font-size:12px;color:#0f172a;pointer-events:auto;",
    }),
    fn268 = (arg1031 = "rgba(29,108,224,0.92)") =>
      fn77("div", {
        style:
          "position:absolute;z-index:29;pointer-events:none;display:none;padding:2px 7px;border-radius:6px;background:" +
          arg1031 +
          ";color:#ffffff;font-size:11.5px;font-weight:600;white-space:nowrap;box-shadow:0 2px 8px rgba(15,23,42,0.2);font-variant-numeric:tabular-nums;",
      }),
    local2279 = fn268("rgba(29,108,224,0.92)"),
    local2280 = fn268("rgba(234,88,12,0.92)"),
    local2281 = fn268("rgba(22,163,74,0.92)"),
    fn269 = (arg1032) =>
      "padding:4px 8px;border-radius:6px;border:1px solid " +
      (arg1032 ? "#1d6ce0" : "#cbd5e1") +
      ";background:" +
      (arg1032 ? "#eff6ff" : "#ffffff") +
      ";color:" +
      (arg1032 ? "#1d4ed8" : "#334155") +
      ";font-size:12px;font-weight:" +
      (arg1032 ? "600" : "500") +
      ";cursor:pointer;white-space:nowrap;",
    local2282 = {};
  for (let [local2288, local2289] of value25.entries()) {
    let local2290 = fn77("button", {
      type: "button",
      text: local2289.label,
      onclick: () => {
        ((local2268 = local2288), fn270(), fn273());
      },
    });
    ((local2282[local2288] = local2290), local2278.append(local2290));
  }
  local2278.append(
    fn77("span", {
      style: "width:1px;height:18px;background:#e2e8f0;margin:0 2px;",
    }),
  );
  let local2283 = fn77("input", {
      type: "number",
      min: "-180",
      max: "180",
      step: "0.5",
      value: String(local2275),
      style:
        "width:56px;padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;text-align:right;font-variant-numeric:tabular-nums;",
    }),
    local2284 = fn77("input", {
      type: "number",
      min: "20",
      max: "6000",
      step: "0.5",
      value: String(local2276),
      style:
        "width:64px;padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;text-align:right;font-variant-numeric:tabular-nums;",
    });
  for (let local2291 of [local2283, local2284])
    local2291.addEventListener("pointerdown", (arg1033) =>
      arg1033.stopPropagation(),
    );
  (local2283.addEventListener("input", () => {
    let local2292 = Number(local2283.value);
    Number.isFinite(local2292) &&
      ((local2273 = Math.round(local2292 * 10) / 10),
      (local2275 = local2273),
      fn273());
  }),
    local2283.addEventListener("keydown", (arg1034) => {
      arg1034.key === "Enter" &&
        (arg1034.preventDefault(), local2272 && fn274());
    }),
    local2284.addEventListener("input", () => {
      let local2293 = Number(local2284.value);
      Number.isFinite(local2293) &&
        local2293 >= 20 &&
        ((local2274 = numberValidation_parseLengthMm(local2293)),
        (local2276 = local2274),
        fn273());
    }),
    local2284.addEventListener("keydown", (arg1035) => {
      arg1035.key === "Enter" &&
        (arg1035.preventDefault(), local2272 && fn274());
    }));
  let local2285 = fn77("button", {
      type: "button",
      text: "角度吸附",
      onclick: () => {
        ((local2269 = !local2269), fn270());
      },
    }),
    local2286 = fn77("button", {
      type: "button",
      text: "自动斜切",
      onclick: () => {
        ((local2270 = !local2270), fn270(), fn273());
      },
    }),
    local2287 = fn77("button", {
      type: "button",
      text: local2267?.name || "选型材",
      style: fn269(false),
      onclick: () => {
        arg1029.library?.open("PROFILE", {
          onSelect: (arg1036) => {
            ((local2267 = arg1036),
              (arg1029.activeProfileId = arg1036.id),
              (local2287.textContent = arg1036.name || "铝型材"),
              fn273());
          },
        });
      },
    });
  local2278.append(
    fn77("span", {
      text: "角度",
      style: "color:#475569;",
    }),
    local2283,
    fn77("span", {
      text: "°",
      style: "color:#64748b;",
    }),
    fn77("span", {
      text: "长",
      style: "color:#475569;margin-left:2px;",
    }),
    local2284,
    fn77("span", {
      text: "mm",
      style: "color:#64748b;",
    }),
    local2285,
    local2286,
    local2287,
  );
  let fn270 = () => {
    for (let [local2294, local2295] of Object.entries(local2282))
      local2295.style.cssText = fn269(Number(local2294) === local2268);
    ((local2285.style.cssText = fn269(local2269)),
      (local2286.style.cssText = fn269(local2270)));
  };
  (fn270(), local2266.el.append(local2278, local2279, local2280, local2281));
  let fn271 = (arg1037, arg1038, arg1039) => {
      let local2296 = local2266.project(arg1038);
      ((arg1037.style.left = Math.round(local2296.x + 10) + "px"),
        (arg1037.style.top = Math.round(local2296.y - 22) + "px"),
        (arg1037.textContent = arg1039),
        (arg1037.style.display = "block"));
    },
    fn272 = () => {
      if (!local2272 || !local2267) return null;
      let local2297 = value25[local2268],
        local2298 = (local2275 * Math.PI) / 180,
        local2299 = local2297.u
          .clone()
          .multiplyScalar(Math.cos(local2298))
          .addScaledVector(local2297.v, Math.sin(local2298))
          .normalize(),
        local2300 = fn81(
          arg1029.doc.state,
          local2272.point,
          local2299,
          local2272.entity?.id,
          local2297.n,
        ),
        local2301 = local2276,
        local2302 = null;
      return (
        local2300 &&
        local2274 === null &&
        (Math.abs(local2300.dist - local2276) <=
          Math.max(45, local2300.dist * 0.18) ||
          local2277?.entity?.id === local2300.entity.id)
          ? ((local2301 = local2300.dist), (local2302 = local2300))
          : local2300 &&
            local2274 !== null &&
            Math.abs(local2300.dist - local2274) <= 15 &&
            (local2302 = local2300),
        {
          ...fn84({
            profileDef: local2267,
            pStart: local2272.point,
            dir: local2299,
            centerSpan: local2301,
            planeNormal: local2297.n,
            startFaceNormal: local2272.normal,
            endFaceNormal: local2302?.normal || null,
            autoMiter: local2270,
          }),
          dir: local2299,
          endHit: local2302,
          span: local2301,
        }
      );
    },
    fn273 = () => {
      if (
        (local2266.clearPreview(),
        (local2279.style.display = "none"),
        (local2280.style.display = "none"),
        (local2281.style.display = "none"),
        !local2272)
      ) {
        if (local2271) {
          let local2312 = local2271.sectionWidth || 30;
          local2266.preview.add(
            fn82(
              local2271.point,
              local2271.normal,
              local2271.hostAxis,
              local2312,
              "#0ea5e9",
            ),
          );
          let local2313 = value25[local2268],
            local2314 = (local2275 * Math.PI) / 180,
            local2315 = local2313.u
              .clone()
              .multiplyScalar(Math.cos(local2314))
              .addScaledVector(local2313.v, Math.sin(local2314))
              .normalize(),
            local2316 = fn81(
              arg1029.doc.state,
              local2271.point,
              local2315,
              local2271.entity?.id,
              local2313.n,
            );
          (local2316 &&
            local2266.preview.add(
              fn82(
                local2316.point,
                local2316.normal,
                local2316.hostAxis,
                local2312,
                "#16a34a",
              ),
            ),
            fn271(local2279, local2271.point, "槽心吸附 · " + local2313.label),
            local2266.requestRender?.());
        }
        return;
      }
      let local2303 = fn272();
      if (!local2303) return;
      let {
          ent: local2304,
          dir: local2305,
          endPt: local2306,
          endHit: local2307,
        } = local2303,
        local2308 = {
          ...arg1029.doc.state,
          definitions: {
            ...arg1029.doc.state.definitions,
            [local2267.id]: local2267,
          },
        };
      try {
        let local2317 = local2266.geometry.create(local2304, local2308, {
          applyMachining: false,
        });
        (local2317.position.fromArray(local2304.position),
          local2317.quaternion.fromArray(local2304.quaternion),
          local2317.scale.set(1, 1, local2304.length),
          local2266.preview.add(local2317));
      } catch {}
      local2266.previewLine(local2272.point, local2306, "#1d6ce0", {
        preserve: true,
        dashed: true,
      });
      let local2309 = local2272.sectionWidth || 30;
      if (
        (local2272.normal &&
          local2272.hostAxis &&
          local2266.preview.add(
            fn82(
              local2272.point,
              local2272.normal,
              local2272.hostAxis,
              local2309,
              "#0ea5e9",
            ),
          ),
        local2307?.normal &&
          local2307?.hostAxis &&
          local2266.preview.add(
            fn82(
              local2307.point,
              local2307.normal,
              local2307.hostAxis,
              local2309,
              "#16a34a",
            ),
          ),
        local2272.hostAxis)
      ) {
        let local2318 = local2272.hostAxis.clone();
        local2318.dot(local2305) < 0 && local2318.negate();
        let local2319 = fn83(
          local2272.point,
          local2318,
          local2305,
          42,
          "#ea580c",
        );
        local2319 &&
          (local2266.preview.add(local2319.line),
          fn271(local2280, local2319.labelPt, local2319.deg + "°"));
      }
      if (local2307?.hostAxis) {
        let local2320 = local2307.hostAxis.clone(),
          local2321 = local2305.clone().negate();
        local2320.dot(local2321) < 0 && local2320.negate();
        let local2322 = fn83(
          local2307.point,
          local2320,
          local2321,
          42,
          "#16a34a",
        );
        local2322 &&
          (local2266.preview.add(local2322.line),
          fn271(local2281, local2322.labelPt, local2322.deg + "°"));
      }
      let local2310 = local2272.point
          .clone()
          .add(local2306)
          .multiplyScalar(0.5),
        local2311 = local2304.endSlices
          ? " · 斜切" +
            (local2304.endSlices.start
              ? " 起" + local2304.endSlices.start.angle + "°"
              : "") +
            (local2304.endSlices.end
              ? " 终" + local2304.endSlices.end.angle + "°"
              : "")
          : "";
      (fn271(
        local2279,
        local2310,
        local2275.toFixed(1) +
          "° · 总长 " +
          local2304.length +
          " mm" +
          local2311,
      ),
        document.activeElement !== local2283 &&
          (local2283.value = String(Math.round(local2275 * 10) / 10)),
        document.activeElement !== local2284 &&
          (local2284.value = String(local2304.length)),
        local2266.requestRender?.());
    },
    fn274 = () => {
      let local2323 = fn272();
      if (!local2323) return;
      let { ent: local2324 } = local2323;
      (arg1029.doc.transact(
        "绘制斜角铝型材 " + local2275.toFixed(1) + "°",
        (arg1040) => {
          (arg1040.definitions[local2267.id] ||
            (arg1040.definitions[local2267.id] = structuredClone(local2267)),
            arg1040.entities.push(local2324));
        },
      ),
        arg1029.doc.select([local2324.id]),
        arg1029.ui.message(
          "已放置斜角铝型材（" +
            local2275.toFixed(1) +
            "°，下料总长 " +
            local2324.length +
            " mm" +
            (local2324.endSlices ? "，两端已自动斜切贴合" : "") +
            "）。",
        ),
        (local2272 = null),
        (local2277 = null),
        (local2273 = null),
        (local2274 = null),
        fn273());
    },
    fn275 = (arg1041, arg1042, arg1043) => {
      local2266.setRay(arg1041, arg1042);
      let local2325 = value25[local2268],
        local2326 = new THREE_23.Plane().setFromNormalAndCoplanarPoint(
          local2325.n,
          arg1043,
        );
      return local2266.ray.ray.intersectPlane(
        local2326,
        new THREE_23.Vector3(),
      );
    },
    fn276 = (arg1044) => {
      arg1044.target?.tagName !== "INPUT" &&
        arg1044.key === "Tab" &&
        (arg1044.preventDefault(),
        (local2268 = (local2268 + 1) % value25.length),
        fn270(),
        fn273());
    };
  return (
    window.addEventListener("keydown", fn276),
    {
      hint: "斜角铝型材：悬停型材侧面自动槽心吸附 → 拖动自动算角度与两端贴合斜切 · Tab 切平面 · Esc 退出",
      async start() {
        if (!local2267 && arg1029.catalog?.loadItem) {
          let local2327 =
            arg1029.catalog.items?.find(
              (arg1045) =>
                arg1045.kind === "profile" &&
                /30x30.*4F/i.test(arg1045.name || ""),
            ) ||
            arg1029.catalog.items?.find(
              (arg1046) => arg1046.kind === "profile",
            );
          local2327 &&
            ((local2267 = await arg1029.catalog.loadItem(local2327.id)),
            (local2287.textContent = local2267.name || "铝型材"));
        }
      },
      move(arg1047) {
        let local2328 = arg1029.input.pointer.x,
          local2329 = arg1029.input.pointer.y;
        if (!local2272) {
          let local2337 = fn80(arg1029, local2328, local2329);
          ((local2271 = local2337),
            local2337 &&
              local2337.planeIdx !== local2268 &&
              ((local2268 = local2337.planeIdx), fn270()),
            fn273());
          return;
        }
        let local2330 = fn80(arg1029, local2328, local2329);
        local2277 =
          local2330 && local2330.entity.id !== local2272.entity?.id
            ? local2330
            : null;
        let local2331 = local2277
          ? local2277.point
          : fn275(local2328, local2329, local2272.point) || arg1047.point;
        if (!local2331) return;
        let local2332 = value25[local2268],
          local2333 = local2331.clone().sub(local2272.point),
          local2334 = local2333.dot(local2332.u),
          local2335 = local2333.dot(local2332.v),
          local2336 = Math.hypot(local2334, local2335);
        if (!(local2336 < 5)) {
          if (
            (local2274 === null &&
              (local2276 = numberValidation_parseLengthMm(
                Math.max(20, local2336),
              )),
            local2273 === null)
          ) {
            let local2338 = (Math.atan2(local2335, local2334) * 180) / Math.PI;
            if (local2269) {
              for (let local2339 of value24)
                if (Math.abs(local2338 - local2339) <= 3) {
                  local2338 = local2339;
                  break;
                }
            }
            local2275 = Math.round(local2338 * 10) / 10;
          }
          fn273();
        }
      },
      up(arg1048) {
        if (!local2267) {
          arg1029.ui.message("请先在组件库选择一款铝型材", true);
          return;
        }
        if (!local2272) {
          let local2340 = fn80(
            arg1029,
            arg1029.input.pointer.x,
            arg1029.input.pointer.y,
          );
          (local2340
            ? ((local2272 = local2340),
              (local2268 = local2340.planeIdx),
              fn270())
            : (local2272 = {
                point: arg1048.point.clone(),
                normal: null,
                hostAxis: null,
                entity: null,
                sectionWidth: 30,
              }),
            (local2273 = null),
            (local2274 = null),
            fn273());
          return;
        }
        fn274();
      },
      value(arg1049) {
        let local2341 = String(arg1049 || "").trim();
        if (!local2341 || !local2272) return false;
        let local2342 = local2341.match(
          /^(-?\d+(?:\.\d+)?)\s*[,@]\s*(-?\d+(?:\.\d+)?)°?$/,
        );
        if (local2342)
          return (
            (local2274 = numberValidation_parseLengthMm(
              Math.max(20, Number(local2342[1])),
            )),
            (local2276 = local2274),
            (local2275 = Math.round(Number(local2342[2]) * 10) / 10),
            (local2273 = local2275),
            fn274(),
            true
          );
        let local2343 = local2341.match(/^(-?\d+(?:\.\d+)?)\s*°$/);
        if (local2343)
          return (
            (local2275 = Math.round(Number(local2343[1]) * 10) / 10),
            (local2273 = local2275),
            fn273(),
            true
          );
        let local2344 = Number(local2341);
        return Number.isFinite(local2344) && local2344 >= 20
          ? ((local2274 = numberValidation_parseLengthMm(local2344)),
            (local2276 = local2274),
            fn274(),
            true)
          : false;
      },
      cancel() {
        (window.removeEventListener("keydown", fn276),
          local2278.remove(),
          local2279.remove(),
          local2280.remove(),
          local2281.remove(),
          local2266.clearPreview());
      },
    }
  );
}
import * as THREE_24 from "three";
function fn86(arg1050, arg1051 = {}, ...arg1052) {
  let local2345 = document.createElement(arg1050);
  for (let [local2346, local2347] of Object.entries(arg1051))
    local2346 === "text"
      ? (local2345.textContent = local2347)
      : local2346 === "onclick"
        ? (local2345.onclick = local2347)
        : local2347 != null &&
          local2345.setAttribute(local2346, String(local2347));
  for (let local2348 of arg1052)
    local2348 != null && local2345.append(local2348);
  return local2345;
}
function fn87(arg1053, arg1054, arg1055) {
  let local2349 = arg1053.definitions[arg1054.componentId];
  if (local2349?.kind !== "profile") return null;
  let local2350 = geometryCore_O(arg1054, local2349),
    local2351 = arg1055 === "end" ? local2350.end : local2350.start,
    local2352 = local2350.axis
      .clone()
      .multiplyScalar(arg1055 === "end" ? -1 : 1)
      .normalize(),
    local2353 = Math.max(
      local2349.bounds?.size?.[0] || 30,
      local2349.bounds?.size?.[1] || 30,
      20,
    ),
    local2354 = null;
  for (let local2355 of arg1053.entities) {
    if (
      local2355.id === arg1054.id ||
      local2355.hidden ||
      local2355.type !== "component"
    )
      continue;
    let local2356 = arg1053.definitions[local2355.componentId];
    if (local2356?.kind !== "profile") continue;
    let local2357 = geometryCore_O(local2355, local2356),
      local2358 = Math.max(
        local2356.bounds?.size?.[0] || 30,
        local2356.bounds?.size?.[1] || 30,
        20,
      ),
      local2359 = Math.max(local2353, local2358) * 1.35 + 8;
    for (let local2360 of ["start", "end"]) {
      let local2361 = local2360 === "end" ? local2357.end : local2357.start,
        local2362 = local2351.distanceTo(local2361);
      if (local2362 > local2359) continue;
      let local2363 = local2357.axis
          .clone()
          .multiplyScalar(local2360 === "end" ? -1 : 1)
          .normalize(),
        local2364 = Math.max(-1, Math.min(1, local2352.dot(local2363))),
        local2365 = (Math.acos(local2364) * 180) / Math.PI;
      if (local2365 < 25 || local2365 > 165) continue;
      let local2366 = local2352.clone().sub(local2363);
      if (local2366.lengthSq() < 0.000001) continue;
      local2366.normalize();
      let local2367 = hardwareGeometry_f(
          arg1054.quaternion,
          arg1055,
          local2366,
        ),
        local2368 = hardwareGeometry_f(
          local2355.quaternion,
          local2360,
          local2366,
        );
      if (!local2367 || !local2368) continue;
      let local2369 = local2362;
      (!local2354 || local2369 < local2354.score) &&
        (local2354 = {
          score: local2369,
          partner: local2355,
          partnerEnd: local2360,
          sliceA: local2367,
          sliceB: local2368,
          meetingAngleDeg: Math.round(local2365 * 10) / 10,
        });
    }
  }
  return local2354;
}
function fn88(arg1056, arg1057, arg1058, arg1059, arg1060) {
  let local2370 = arg1057.bounds || arg1057.meshData?.bounds,
    local2371 = hardwareGeometry_e(local2370, arg1056.length, arg1058, arg1059);
  if (!local2371) return null;
  let local2372 = local2370.max[0] - local2370.min[0],
    local2373 = local2370.max[1] - local2370.min[1],
    local2374 = Math.max(local2372, local2373) * 0.65,
    local2375 = (local2370.min[0] + local2370.max[0]) / 2,
    local2376 = (local2370.min[1] + local2370.max[1]) / 2,
    local2377 =
      arg1058 === "end"
        ? arg1056.length - hardwareGeometry_d(local2370, arg1059) / 2
        : hardwareGeometry_d(local2370, arg1059) / 2,
    local2378 = local2371.projectPoint(
      new THREE_24.Vector3(local2375, local2376, local2377),
      new THREE_24.Vector3(),
    ),
    local2379 = local2371.normal.clone().normalize(),
    local2380 =
      Math.abs(local2379.x) < 0.9
        ? new THREE_24.Vector3(1, 0, 0)
        : new THREE_24.Vector3(0, 1, 0),
    local2381 = new THREE_24.Vector3()
      .crossVectors(local2379, local2380)
      .normalize()
      .multiplyScalar(local2374),
    local2382 = new THREE_24.Vector3()
      .crossVectors(local2379, local2381)
      .normalize()
      .multiplyScalar(local2374),
    local2383 = [
      local2378.clone().sub(local2381).sub(local2382),
      local2378.clone().add(local2381).sub(local2382),
      local2378.clone().add(local2381).add(local2382),
      local2378.clone().sub(local2381).add(local2382),
    ],
    local2384 = new THREE_24.Quaternion(...arg1056.quaternion),
    local2385 = new THREE_24.Vector3(...arg1056.position),
    local2386 = local2383.map((arg1061) =>
      arg1061.applyQuaternion(local2384).add(local2385),
    ),
    local2387 = new THREE_24.BufferGeometry(),
    local2388 = new Float32Array([
      ...local2386[0].toArray(),
      ...local2386[1].toArray(),
      ...local2386[2].toArray(),
      ...local2386[0].toArray(),
      ...local2386[2].toArray(),
      ...local2386[3].toArray(),
    ]);
  (local2387.setAttribute(
    "position",
    new THREE_24.BufferAttribute(local2388, 3),
  ),
    local2387.computeVertexNormals());
  let local2389 = new THREE_24.MeshBasicMaterial({
      color: arg1060,
      transparent: true,
      opacity: 0.36,
      side: THREE_24.DoubleSide,
      depthTest: false,
    }),
    local2390 = new THREE_24.Mesh(local2387, local2389);
  ((local2390.userData.ownedGeometry = true), (local2390.renderOrder = 25));
  let local2391 = [...local2386, local2386[0]],
    local2392 = new THREE_24.Line(
      new THREE_24.BufferGeometry().setFromPoints(local2391),
      new THREE_24.LineBasicMaterial({
        color: arg1060,
        depthTest: false,
      }),
    );
  ((local2392.userData.ownedGeometry = true), (local2392.renderOrder = 26));
  let local2393 = new THREE_24.Group();
  return (local2393.add(local2390, local2392), local2393);
}
function fn89(arg1062) {
  let local2394 = arg1062.viewport,
    local2395 = "auto",
    local2396 = 45,
    local2397 = 0,
    local2398 = null,
    local2399 = fn86("div", {
      style:
        "position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,0.95);border:1px solid #cbd5e1;box-shadow:0 6px 20px rgba(15,23,42,0.12);font-size:12px;color:#0f172a;pointer-events:auto;",
    }),
    local2400 = fn86("div", {
      style:
        "position:absolute;z-index:29;pointer-events:none;display:none;padding:3px 8px;border-radius:6px;background:rgba(15,23,42,0.86);color:#ffffff;font-size:11.5px;font-weight:600;white-space:nowrap;box-shadow:0 2px 8px rgba(15,23,42,0.2);font-variant-numeric:tabular-nums;",
    }),
    fn277 = (arg1063) =>
      "padding:4px 8px;border-radius:6px;border:1px solid " +
      (arg1063 ? "#1d6ce0" : "#cbd5e1") +
      ";background:" +
      (arg1063 ? "#eff6ff" : "#ffffff") +
      ";color:" +
      (arg1063 ? "#1d4ed8" : "#334155") +
      ";font-size:12px;font-weight:" +
      (arg1063 ? "600" : "500") +
      ";cursor:pointer;",
    local2401 = {};
  for (let [local2405, local2406] of [
    ["auto", "拐角自动对切"],
    ["single", "单根切角"],
    ["reset", "还原 90°"],
  ]) {
    let local2407 = fn86("button", {
      type: "button",
      text: local2406,
      onclick: () => {
        ((local2395 = local2405), fn278(), fn280());
      },
    });
    ((local2401[local2405] = local2407), local2399.append(local2407));
  }
  local2399.append(
    fn86("span", {
      style: "width:1px;height:18px;background:#e2e8f0;margin:0 2px;",
    }),
  );
  let local2402 = {};
  for (let local2408 of hardwareGeometry_a) {
    let local2409 = fn86("button", {
      type: "button",
      text: local2408 + "°",
      onclick: () => {
        ((local2396 = local2408),
          local2395 === "reset" && (local2395 = "single"),
          (local2403.value = String(local2408)),
          fn278(),
          fn280());
      },
    });
    ((local2402[local2408] = local2409), local2399.append(local2409));
  }
  let local2403 = fn86("input", {
    type: "number",
    min: "1",
    max: "60",
    step: "0.5",
    value: String(local2396),
    style:
      "width:54px;padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1;font-size:12px;text-align:right;font-variant-numeric:tabular-nums;",
  });
  (local2403.addEventListener("input", () => {
    let local2410 = Number(local2403.value);
    Number.isFinite(local2410) &&
      local2410 >= 1 &&
      local2410 <= 60 &&
      ((local2396 = Math.round(local2410 * 10) / 10),
      local2395 === "reset" && (local2395 = "single"),
      fn278(),
      fn280());
  }),
    local2403.addEventListener("pointerdown", (arg1064) =>
      arg1064.stopPropagation(),
    ));
  let local2404 = fn86("button", {
    type: "button",
    text: "方向 Tab",
    style: fn277(false),
    onclick: () => {
      ((local2397 = (local2397 + 1) % 4), fn280());
    },
  });
  local2399.append(
    local2403,
    fn86("span", {
      text: "°",
      style: "color:#64748b;",
    }),
    local2404,
  );
  let fn278 = () => {
    for (let [local2411, local2412] of Object.entries(local2401))
      local2412.style.cssText = fn277(local2395 === local2411);
    for (let [local2413, local2414] of Object.entries(local2402))
      local2414.style.cssText = fn277(
        local2395 !== "reset" && Math.abs(local2396 - Number(local2413)) < 0.05,
      );
  };
  (fn278(), local2394.el.append(local2399, local2400));
  let fn279 = (arg1065, arg1066) => {
      let local2415 = local2394.hit(arg1065, arg1066);
      if (!local2415) return null;
      let local2416 = local2415.object.userData.entityId,
        local2417 = arg1062.doc.state.entities.find(
          (arg1067) => arg1067.id === local2416,
        ),
        local2418 =
          local2417 && arg1062.doc.state.definitions[local2417.componentId];
      if (!local2417 || local2418?.kind !== "profile" || local2417.locked)
        return null;
      let local2419 = geometryCore_O(local2417, local2418),
        local2420 = local2415.point
          .clone()
          .sub(new THREE_24.Vector3(...local2417.position))
          .applyQuaternion(
            new THREE_24.Quaternion(...local2417.quaternion).invert(),
          ),
        local2421 = local2420.z >= local2417.length / 2 ? "end" : "start",
        local2422 = Math.abs(local2420.x),
        local2423 = Math.abs(local2420.y),
        local2424 = 0;
      local2422 >= local2423
        ? (local2424 = local2420.x >= 0 ? 0 : 2)
        : (local2424 = local2420.y >= 0 ? 1 : 3);
      let local2425 = (local2424 + local2397) % 4,
        local2426 =
          local2395 === "auto"
            ? fn87(arg1062.doc.state, local2417, local2421)
            : null;
      return {
        entity: local2417,
        def: local2418,
        endName: local2421,
        orient: local2425,
        pair: local2426,
        worldPt: local2421 === "end" ? local2419.end : local2419.start,
      };
    },
    fn280 = () => {
      if ((local2394.clearPreview(), !local2398)) {
        local2400.style.display = "none";
        return;
      }
      let {
          entity: local2427,
          def: local2428,
          endName: local2429,
          orient: local2430,
          pair: local2431,
          worldPt: local2432,
        } = local2398,
        local2433 = local2394.project(local2432);
      if (
        ((local2400.style.left = Math.round(local2433.x + 14) + "px"),
        (local2400.style.top = Math.round(local2433.y - 26) + "px"),
        (local2400.style.display = "block"),
        local2395 === "reset")
      ) {
        ((local2400.textContent =
          (local2429 === "end" ? "终点" : "起点") + " · 还原 90° 直切"),
          (local2400.style.background = "rgba(220,38,38,0.9)"));
        let local2436 = fn88(
          local2427,
          local2428,
          local2429,
          {
            angle: 0.5,
            orient: 0,
          },
          "#ef4444",
        );
        (local2436 && local2394.preview.add(local2436),
          local2394.requestRender?.());
        return;
      }
      if (local2431) {
        ((local2400.textContent =
          "自动对切 · " +
          local2431.meetingAngleDeg +
          "° 拐角（两根各 " +
          local2431.sliceA.angle +
          "°）"),
          (local2400.style.background = "rgba(22,163,74,0.92)"));
        let local2437 = fn88(
            local2427,
            local2428,
            local2429,
            local2431.sliceA,
            "#16a34a",
          ),
          local2438 = fn88(
            local2431.partner,
            arg1062.doc.state.definitions[local2431.partner.componentId],
            local2431.partnerEnd,
            local2431.sliceB,
            "#16a34a",
          );
        (local2437 && local2394.preview.add(local2437),
          local2438 && local2394.preview.add(local2438),
          local2394.requestRender?.());
        return;
      }
      let local2434 = {
        angle: local2396,
        orient: local2430,
      };
      ((local2400.textContent =
        (local2429 === "end" ? "终点" : "起点") +
        " " +
        local2396 +
        "° 斜切 · " +
        hardwareGeometry_b[local2430]),
        (local2400.style.background = "rgba(29,108,224,0.92)"));
      let local2435 = fn88(
        local2427,
        local2428,
        local2429,
        local2434,
        "#2563eb",
      );
      (local2435 && local2394.preview.add(local2435),
        local2394.requestRender?.());
    },
    fn281 = (arg1068, arg1069, arg1070, arg1071) => {
      let local2439 = arg1068.entities.find(
        (arg1072) => arg1072.id === arg1069,
      );
      if (!local2439 || local2439.locked) throw Error("型材已锁定");
      let local2440 = arg1068.definitions[local2439.componentId],
        local2441 = {
          ...(local2439.endSlices || {}),
        };
      if (!arg1071) delete local2441[arg1070];
      else {
        local2441[arg1070] = {
          angle: arg1071.angle,
          orient: arg1071.orient,
        };
        let local2443 = local2440?.bounds || local2440?.meshData?.bounds,
          local2444 = local2441.start
            ? hardwareGeometry_d(local2443, local2441.start)
            : 0,
          local2445 = local2441.end
            ? hardwareGeometry_d(local2443, local2441.end)
            : 0;
        if (local2444 + local2445 >= local2439.length - 1)
          throw Error(
            "型材长度 " + local2439.length + " mm 不足以容纳两端斜切深度",
          );
      }
      let local2442 = hardwareGeometry_c(local2441);
      local2442
        ? (local2439.endSlices = local2442)
        : delete local2439.endSlices;
    },
    fn282 = (arg1073) => {
      arg1073.target?.tagName !== "INPUT" &&
        (arg1073.key === "Tab" || arg1073.key === "r" || arg1073.key === "R") &&
        (arg1073.preventDefault(), (local2397 = (local2397 + 1) % 4), fn280());
    };
  return (
    window.addEventListener("keydown", fn282),
    {
      hint: "角切割：悬停型材端面点击切割 · 拐角自动识别双边对切 · Tab 切换方向 · Esc 退出",
      move(arg1074, arg1075) {
        let local2446 = arg1062.input.pointer.x,
          local2447 = arg1062.input.pointer.y;
        ((local2398 = fn279(local2446, local2447)), fn280());
      },
      up() {
        if (!local2398) return;
        let {
          entity: local2448,
          endName: local2449,
          orient: local2450,
          pair: local2451,
        } = local2398;
        if (local2395 === "reset")
          (arg1062.doc.transact("还原型材直切", (arg1076) =>
            fn281(arg1076, local2448.id, local2449, null),
          ),
            arg1062.ui.message("已还原为 90° 直切。"));
        else {
          if (local2451)
            (arg1062.doc.transact(
              "拐角自动对切 " + local2451.sliceA.angle + "°",
              (arg1077) => {
                (fn281(arg1077, local2448.id, local2449, local2451.sliceA),
                  fn281(
                    arg1077,
                    local2451.partner.id,
                    local2451.partnerEnd,
                    local2451.sliceB,
                  ));
              },
            ),
              arg1062.ui.message(
                "已自动对切拐角两根型材（" +
                  local2451.meetingAngleDeg +
                  "° 夹角，各切 " +
                  local2451.sliceA.angle +
                  "°）。",
              ));
          else {
            let local2452 = {
              angle: local2396,
              orient: local2450,
            };
            (arg1062.doc.transact("端面 " + local2396 + "° 斜切", (arg1078) =>
              fn281(arg1078, local2448.id, local2449, local2452),
            ),
              arg1062.ui.message(
                "已完成" +
                  (local2449 === "end" ? "终点" : "起点") +
                  " " +
                  local2396 +
                  "° 斜切。",
              ));
          }
        }
        ((local2398 = fn279(arg1062.input.pointer.x, arg1062.input.pointer.y)),
          fn280());
      },
      cancel() {
        (window.removeEventListener("keydown", fn282),
          local2399.remove(),
          local2400.remove(),
          local2394.clearPreview());
      },
    }
  );
}
var value26 = "aluprofile.dock-modules.v1",
  value27 = {
    props: "属性",
    tree: "模型结构",
    materials: "材质 / 贴图",
  },
  Class12 = class {
    constructor(arg1079) {
      this.app = arg1079;
      try {
        let local2453 = JSON.parse(localStorage.getItem(value26));
        this.state =
          local2453 && typeof local2453 == "object" && !Array.isArray(local2453)
            ? Object.fromEntries(
                Object.keys(value27).map((arg1080) => [
                  arg1080,
                  {
                    closed: local2453[arg1080]?.closed === true,
                    collapsed: local2453[arg1080]?.collapsed === true,
                  },
                ]),
              )
            : {};
      } catch {
        this.state = {};
      }
    }
    ["save"]() {
      localStorage.setItem(value26, JSON.stringify(this.state));
    }
    ["section"](arg1081) {
      return arg1081 === "props"
        ? document.querySelector("#sidebar .props")
        : arg1081 === "tree"
          ? document.querySelector("#sidebar .scene-tree")
          : document.querySelector(
              '#plugin-panels [data-dock-module="materials"]',
            );
    }
    ["apply"]() {
      for (let local2455 of Object.keys(value27)) {
        let local2456 = this.section(local2455);
        if (!local2456) continue;
        ((local2456.dataset.dockModule = local2455),
          (local2456.hidden = !!this.state[local2455]?.closed),
          local2456.classList.toggle(
            "dock-collapsed",
            !!this.state[local2455]?.collapsed,
          ));
        let local2457 = local2456.querySelector(":scope > h2");
        if (local2457 && !local2457.querySelector(".dock-actions")) {
          let local2459 = appLogger_m(
            "span",
            {
              class: "dock-actions",
            },
            appLogger_m("button", {
              type: "button",
              "aria-label": "折叠" + value27[local2455],
              onclick: () => this.toggle(local2455, "collapsed"),
              text: "−",
            }),
            appLogger_m("button", {
              type: "button",
              "aria-label": "关闭" + value27[local2455],
              onclick: () => this.toggle(local2455, "closed"),
              text: "×",
            }),
          );
          local2457.append(local2459);
        }
        let local2458 = local2457?.querySelector(".dock-actions button");
        local2458 &&
          ((local2458.textContent = this.state[local2455]?.collapsed
            ? "+"
            : "−"),
          local2458.setAttribute(
            "aria-label",
            (this.state[local2455]?.collapsed ? "展开" : "折叠") +
              value27[local2455],
          ));
      }
      let local2454 = document.querySelector("#sidebar");
      local2454.classList.toggle(
        "sidebar-empty",
        !local2454.classList.contains("board-mode-active") &&
          ![...local2454.querySelectorAll(".dock")].some(
            (arg1082) => !arg1082.hidden,
          ),
      );
    }
    ["toggle"](arg1083, arg1084) {
      if (value27[arg1083]) {
        if (arg1083 === "materials" && this.app.materialRail) {
          (this.app.materialRail.toggle(), this.app.ui.menus());
          return;
        }
        ((this.state[arg1083] = {
          ...this.state[arg1083],
          [arg1084]: !this.state[arg1083]?.[arg1084],
        }),
          this.save(),
          arg1083 === "props" &&
            !this.app.boardMode?.active &&
            (this.app.viewport.clearPreview(),
            (this.app.viewport.dimensions.boardPreview = null),
            this.app.renderInspector?.()),
          this.apply(),
          this.app.ui.menus());
      }
    }
    ["open"](arg1085) {
      if (value27[arg1085]) {
        if (arg1085 === "materials" && this.app.materialRail) {
          (this.app.materialRail.open(), this.app.ui.menus());
          return;
        }
        ((this.state[arg1085] = {
          closed: false,
          collapsed: false,
        }),
          this.save(),
          arg1085 === "props" && this.app.renderInspector?.(),
          this.apply(),
          this.app.ui.menus());
      }
    }
    ["restore"]() {
      ((this.state = {}),
        this.save(),
        this.app.renderInspector?.(),
        this.apply(),
        this.app.ui.menus());
    }
    ["label"](arg1086) {
      return (this.state[arg1086]?.closed ? "☐" : "☑") + " " + value27[arg1086];
    }
  };
import * as THREE_25 from "three";
var value28 = new WeakMap(),
  value29 = new WeakMap(),
  value30 = {
    A: "A · +X 面",
    B: "B · +Y 面",
    C: "C · −X 面",
    D: "D · −Y 面",
  },
  fn90 = (arg1087) => (arg1087 === "" ? NaN : Number(arg1087)),
  fn91 = (arg1088) =>
    Number(arg1088)
      .toFixed(2)
      .replace(/\.00$/, "")
      .replace(/(\.\d)0$/, "$1"),
  fn92 = (arg1089) =>
    ({
      throughHole: "通孔",
      counterbore: "柱形沉孔",
      tapAnnotation: "端面攻丝",
    })[arg1089] || arg1089,
  value31 = "yujing-manual-machining-last-v1",
  value32 = {},
  value33 = Promise.resolve();
async function fn93() {
  if (window.desktop?.readManualSettings) {
    let local2460 = await Promise.all(
      ["throughHole", "counterbore", "tapAnnotation"].map((arg1090) =>
        window.desktop.readManualSettings(arg1090),
      ),
    );
    value32 = Object.fromEntries(
      local2460.map((arg1091, arg1092) => [
        ["throughHole", "counterbore", "tapAnnotation"][arg1092],
        arg1091 || {},
      ]),
    );
  } else
    try {
      let local2461 = JSON.parse(localStorage.getItem(value31) || "{}");
      value32 =
        local2461 && typeof local2461 == "object" && !Array.isArray(local2461)
          ? local2461
          : {};
    } catch {
      value32 = {};
    }
}
var fn94 = (arg1093) => value32[arg1093] || {},
  fn95 = (arg1094) => {
    let local2462 =
        arg1094.kind === "tapAnnotation"
          ? ["end", "localXY", "thread", "effectiveDepthMm"]
          : arg1094.kind === "counterbore"
            ? ["face", "z", "offset"]
            : ["face", "z", "offset", "diameter"],
      local2463 = Object.fromEntries(
        local2462.map((arg1095) => [arg1095, arg1094[arg1095]]),
      );
    return (
      (value32[arg1094.kind] = local2463),
      (value33 = value33
        .catch(() => {})
        .then(() =>
          window.desktop?.writeManualSettings
            ? window.desktop.writeManualSettings(arg1094.kind, local2463)
            : localStorage.setItem(value31, JSON.stringify(value32)),
        )),
      value33
    );
  };
function fn96(arg1096, arg1097) {
  let local2464 = value28.get(arg1096);
  return (
    local2464?.ownerId !== arg1097 &&
      (arg1096.viewport.clearManualMachiningPreview?.(),
      (local2464 = {
        ownerId: arg1097,
        editingId: null,
        draft: null,
        ends: "start",
        previewView: "iso",
      }),
      value28.set(arg1096, local2464)),
    local2464
  );
}
function fn97(arg1098) {
  (value29.get(arg1098)?.(),
    value29.delete(arg1098),
    value28.has(arg1098) && arg1098.viewport.clearManualMachiningPreview?.(),
    value28.delete(arg1098));
}
function fn98(arg1099, arg1100, arg1101) {
  let local2465 = fn96(arg1099, arg1100.id),
    local2466 = appLogger_m("section", {
      class: "manual-machining-panel",
    }),
    local2467 = appLogger_m("div"),
    local2468 = appLogger_m("div");
  local2466.addEventListener("keydown", (arg1102) => {
    arg1102.key === "Escape" &&
      local2465.draft &&
      (arg1102.preventDefault(),
      arg1102.stopPropagation(),
      (local2465.draft = null),
      (local2465.editingId = null),
      arg1099.viewport.clearManualMachiningPreview?.(),
      fn292());
  });
  let local2469 = appLogger_m("div", {
      class: "manual-profile-preview",
      "aria-label": "单根型材孔位预览",
    }),
    local2470 = appLogger_m("p", {
      class: "muted",
      role: "status",
    }),
    local2471 = appLogger_m("select", {
      "aria-label": "单根预览视角",
    });
  for (let [local2474, local2475] of [
    ["iso", "轴测"],
    ...Object.entries(value30).map(([arg1103, arg1104]) => [arg1103, arg1104]),
    ["start", "起点端"],
    ["end", "末端"],
  ])
    local2471.append(
      appLogger_m("option", {
        value: local2474,
        text: local2475,
      }),
    );
  ((local2471.value = local2465.previewView),
    local2471.addEventListener("change", () => {
      local2465.previewView = local2471.value;
      try {
        arg1099.viewport.setManualProfilePreviewView(local2471.value);
      } catch (local2476) {
        local2470.textContent = "预览视角失败：" + local2476.message;
      }
    }));
  let fn283 = (arg1105) => {
    try {
      arg1099.viewport.zoomManualProfilePreview(arg1105);
    } catch (local2477) {
      local2470.textContent = "预览缩放失败：" + local2477.message;
    }
  };
  (local2466.append(
    appLogger_m("h3", {
      text: "单根型材加工",
    }),
    appLogger_m("p", {
      class: "muted",
      text:
        (arg1100.partNumber || arg1100.name) +
        " · 长 " +
        fn91(arg1100.length) +
        " mm。侧面字母跟随型材；Z 从起点端计，横偏以各侧面中线为 0。",
    }),
    local2469,
    appLogger_m(
      "div",
      {
        class: "manual-profile-controls",
      },
      local2471,
      appLogger_m("button", {
        text: "−",
        title: "缩小单根预览",
        onclick: () => fn283(0.8),
      }),
      appLogger_m("button", {
        text: "＋",
        title: "放大单根预览",
        onclick: () => fn283(1.25),
      }),
    ),
    local2470,
    local2467,
    local2468,
  ),
    (local2466.activatePreview = () => {
      try {
        let local2478 = arg1099.viewport.mountManualProfilePreview(local2469);
        (typeof local2478 == "function" && value29.set(arg1099, local2478),
          local2465.previewView !== "iso" &&
            arg1099.viewport.manualProfilePreview?.view !==
              local2465.previewView &&
            arg1099.viewport.setManualProfilePreviewView(
              local2465.previewView,
            ));
      } catch (local2479) {
        ((local2470.textContent = "单根预览失败：" + local2479.message),
          arg1099.ui.message(local2470.textContent, true));
      }
    }));
  let local2472 = arg1099.connectionRecipes?.profiles?.[arg1101.abstractId],
    local2473 = (local2472?.holes || []).filter(
      (arg1106) =>
        arg1106.connectable &&
        arg1106.profileAttachable &&
        Array.isArray(arg1106.localPoint),
    ),
    fn284 = (arg1107) =>
      arg1107 === "tapAnnotation"
        ? {
            id: crypto.randomUUID(),
            kind: arg1107,
            end: "start",
            localXY: local2473[0]?.localPoint.slice(0, 2) || [NaN, NaN],
            thread:
              geometryCore_B[local2472?.profileGroup]?.thread === "M6"
                ? "M6x1.0"
                : geometryCore_B[local2472?.profileGroup]?.thread === "M8"
                  ? "M8x1.25"
                  : "",
            effectiveDepthMm: 60,
            ...fn94(arg1107),
          }
        : {
            id: crypto.randomUUID(),
            kind: arg1107,
            face: "A",
            z: NaN,
            offset: 0,
            ...(arg1107 === "counterbore"
              ? {
                  autoSpecification: true,
                }
              : {
                  diameter: NaN,
                }),
            ...fn94(arg1107),
          },
    fn285 = () =>
      arg1099.doc.state.entities.find((arg1108) => arg1108.id === arg1100.id)
        ?.manualMachining || [],
    fn286 = () => {
      let local2480 = fn285().filter(
          (arg1109) => arg1109.id !== local2465.editingId,
        ),
        local2481 = local2465.draft;
      return local2481
        ? [
            ...local2480,
            ...(local2481.kind === "tapAnnotation" && local2465.ends === "both"
              ? [
                  {
                    ...local2481,
                    end: "start",
                  },
                  {
                    ...local2481,
                    id: (local2465.secondId ??= crypto.randomUUID()),
                    end: "end",
                  },
                ]
              : [
                  {
                    ...local2481,
                    end:
                      local2481.kind === "tapAnnotation"
                        ? local2465.ends
                        : local2481.end,
                  },
                ]),
          ]
        : local2480;
    },
    fn287 = (arg1110) => {
      let local2482 = local2465.draft;
      if (!local2482) return;
      let local2483 = fn286(),
        local2484 = {
          ...arg1100,
          manualMachining: local2483,
        },
        local2485 = hardwareGeometry_u(
          local2484,
          arg1101,
          arg1099.connectionRecipes,
        ),
        local2486 = {
          ...arg1099.doc.state,
          entities: arg1099.doc.state.entities.map((arg1111) =>
            arg1111.id === arg1100.id ? local2484 : arg1111,
          ),
        },
        local2487 = new Set(
          local2483
            .filter(
              (arg1112) =>
                arg1112.id === local2482.id ||
                arg1112.id === local2465.secondId,
            )
            .map((arg1113) => arg1113.id),
        ),
        local2488 =
          arg1099.machining?.collect(local2486, {
            ownerIds: [arg1100.id],
          }).issues || local2485.issues,
        local2489 = local2485.operations.filter((arg1114) =>
          local2487.has(arg1114.id),
        );
      return (
        (arg1110.textContent = local2488.length
          ? local2488.map((arg1115) => arg1115.reason).join("；")
          : local2489.length
            ? local2489
                .map((arg1116) =>
                  arg1116.kind === "tapAnnotation"
                    ? (arg1116.end === "A" ? "起点端" : "末端") +
                      " " +
                      arg1116.thread +
                      "，有效深 " +
                      fn91(arg1116.effectiveDepthMm) +
                      " mm"
                    : value30[local2482.face] +
                      "入口 (" +
                      arg1116.localOrigin.map(fn91).join(", ") +
                      ")，孔轴 [" +
                      arg1116.localAxis.join(", ") +
                      "]，贯穿 " +
                      fn91(arg1116.parameters.depth) +
                      " mm" +
                      (arg1116.kind === "counterbore"
                        ? "；通孔 Ø" +
                          fn91(arg1116.parameters.diameter) +
                          "，沉孔 Ø" +
                          fn91(arg1116.parameters.secondDiameter) +
                          " 深 " +
                          fn91(arg1116.parameters.secondDepth)
                        : ""),
                )
                .join("；")
            : "输入尺寸后预览孔位"),
        arg1110.classList.toggle("error", local2488.length > 0),
        local2488.length
          ? arg1099.viewport.clearManualMachiningPreview?.()
          : arg1099.viewport.previewManualMachining?.(
              arg1100.id,
              local2482.kind === "tapAnnotation" && local2465.ends === "both"
                ? [
                    {
                      ...local2482,
                      end: "start",
                    },
                    {
                      ...local2482,
                      id: local2465.secondId,
                      end: "end",
                    },
                  ]
                : local2482.kind === "tapAnnotation"
                  ? {
                      ...local2482,
                      end: local2465.ends,
                    }
                  : local2482,
            ),
        !local2488.length && local2489.length > 0
      );
    },
    fn288 = (arg1117, arg1118) => (
      arg1118.hasAttribute("aria-label") ||
        arg1118.setAttribute("aria-label", arg1117),
      appLogger_m(
        "label",
        {
          class: "property-row",
        },
        appLogger_m("span", {
          text: arg1117,
        }),
        arg1118,
      )
    ),
    fn289 = (arg1119, arg1120, arg1121) => {
      let local2490 = appLogger_m("select", {});
      for (let [local2491, local2492] of arg1119)
        local2490.append(
          appLogger_m("option", {
            value: local2491,
            text: local2492,
          }),
        );
      return (
        (local2490.value = arg1120),
        local2490.addEventListener("change", () => arg1121(local2490.value)),
        local2490
      );
    },
    fn290 = (arg1122, arg1123, arg1124 = "any") => {
      let local2493 = local2465.draft[arg1123],
        local2494 = appLogger_m("input", {
          type: "number",
          step: arg1124,
          value: Number.isFinite(local2493) ? String(local2493) : "",
          "aria-label": arg1122,
        });
      return (
        local2494.addEventListener("input", () => {
          let local2495 = fn90(local2494.value);
          ((local2465.draft[arg1123] =
            Number.isFinite(local2495) &&
            !["diameter", "counterboreDiameter"].includes(arg1123)
              ? Math.round(local2495 * 2) / 2
              : local2495),
            fn287(local2468.querySelector(".manual-machining-status")));
        }),
        fn288(arg1122, local2494)
      );
    },
    fn291 = () => {
      local2467.replaceChildren();
      let local2496 = fn285();
      local2496.length ||
        local2467.append(
          appLogger_m("p", {
            class: "muted",
            text: "尚无手动加工。",
          }),
        );
      for (let local2497 of local2496) {
        let local2498 =
            local2497.kind === "tapAnnotation"
              ? (local2497.end === "start" ? "起点端" : "末端") +
                " · " +
                local2497.thread +
                " 深 " +
                fn91(local2497.effectiveDepthMm) +
                " mm"
              : (value30[local2497.face] || local2497.face) +
                " · 距起点 " +
                fn91(local2497.z) +
                " mm · 横偏 " +
                fn91(local2497.offset) +
                " mm · Ø" +
                fn91(
                  local2497.autoSpecification
                    ? hardwareGeometry_t(
                        arg1101,
                        local2472,
                        local2497.face,
                        local2497.offset,
                      )?.diameter
                    : local2497.diameter,
                ),
          local2499 = appLogger_m(
            "div",
            {
              class: "manual-machining-item",
            },
            appLogger_m("span", {
              text: fn92(local2497.kind) + " · " + local2498,
            }),
          );
        (local2499.append(
          appLogger_m("button", {
            text: "编辑",
            onclick: () => {
              ((local2465.editingId = local2497.id),
                (local2465.draft = structuredClone(local2497)),
                (local2465.ends = local2497.end || "start"),
                (local2465.secondId = null),
                fn292());
            },
          }),
          appLogger_m("button", {
            text: "删除",
            onclick: () => {
              try {
                ((local2465.editingId = null),
                  (local2465.draft = null),
                  arg1099.viewport.clearManualMachiningPreview?.(),
                  arg1099.doc.transact("删除手动加工", (arg1125) => {
                    let local2500 = arg1125.entities.find(
                      (arg1126) => arg1126.id === arg1100.id,
                    );
                    if (!local2500 || local2500.locked)
                      throw Error("型材不可编辑");
                    local2500.manualMachining = (
                      local2500.manualMachining || []
                    ).filter((arg1127) => arg1127.id !== local2497.id);
                  }));
              } catch (local2501) {
                arg1099.ui.message(local2501.message, true);
              }
            },
          }),
        ),
          local2467.append(local2499));
      }
    },
    fn292 = () => {
      if ((local2468.replaceChildren(), !local2465.draft)) {
        local2468.append(
          appLogger_m(
            "div",
            {
              class: "manual-machining-actions",
            },
            ...[
              ["throughHole", "添加通孔"],
              ["counterbore", "添加沉孔"],
              ["tapAnnotation", "端面攻丝"],
            ].map(([arg1128, arg1129]) =>
              appLogger_m("button", {
                text: arg1129,
                onclick: () => {
                  ((local2465.editingId = null),
                    (local2465.draft = fn284(arg1128)),
                    (local2465.ends = local2465.draft.end || "start"),
                    (local2465.secondId = null),
                    fn292());
                },
              }),
            ),
          ),
        );
        return;
      }
      let local2502 = local2465.draft,
        local2503 = appLogger_m("p", {
          class: "manual-machining-status",
          role: "status",
        }),
        local2504 = appLogger_m("div");
      if (
        (local2504.append(
          appLogger_m("strong", {
            text: local2465.editingId
              ? "修改" + fn92(local2502.kind)
              : "添加" + fn92(local2502.kind),
          }),
        ),
        local2502.kind === "tapAnnotation")
      ) {
        local2504.append(
          fn288(
            "加工端",
            fn289(
              [
                ["start", "起点端"],
                ["end", "末端"],
                ["both", "两端"],
              ],
              local2465.ends,
              (arg1130) => {
                ((local2465.ends = arg1130), fn287(local2503));
              },
            ),
          ),
        );
        let local2505 = appLogger_m("input", {
            type: "number",
            step: "any",
            value: Number.isFinite(local2502.localXY?.[0])
              ? String(local2502.localXY[0])
              : "",
            "aria-label": "端面局部 X",
          }),
          local2506 = appLogger_m("input", {
            type: "number",
            step: "any",
            value: Number.isFinite(local2502.localXY?.[1])
              ? String(local2502.localXY[1])
              : "",
            "aria-label": "端面局部 Y",
          });
        if (local2473.length) {
          let local2507 = local2473.find(
            (arg1131) =>
              arg1131.localPoint[0] === local2502.localXY?.[0] &&
              arg1131.localPoint[1] === local2502.localXY?.[1],
          );
          local2504.append(
            fn288(
              "端面孔位",
              fn289(
                [
                  ["custom", "自定义坐标"],
                  ...local2473.map((arg1132, arg1133) => [
                    arg1132.key,
                    arg1133 +
                      1 +
                      " · X " +
                      fn91(arg1132.localPoint[0]) +
                      " Y " +
                      fn91(arg1132.localPoint[1]),
                  ]),
                ],
                local2507?.key || "custom",
                (arg1134) => {
                  if (arg1134 === "custom") {
                    delete local2502.holeKey;
                    return;
                  }
                  let local2508 = local2473.find(
                    (arg1135) => arg1135.key === arg1134,
                  );
                  ((local2502.localXY = local2508.localPoint.slice(0, 2)),
                    (local2502.holeKey = local2508.key),
                    (local2505.value = String(local2502.localXY[0])),
                    (local2506.value = String(local2502.localXY[1])),
                    fn287(local2503));
                },
              ),
            ),
          );
        } else
          local2504.append(
            appLogger_m("p", {
              class: "muted",
              text: "该型材没有可信的端面芯孔，请输入局部 X/Y。",
            }),
          );
        for (let [local2509, local2510] of [
          [local2505, 0],
          [local2506, 1],
        ])
          local2509.addEventListener("input", () => {
            let local2511 = fn90(local2509.value);
            ((local2502.localXY[local2510] = Number.isFinite(local2511)
              ? Math.round(local2511 * 2) / 2
              : local2511),
              delete local2502.holeKey,
              fn287(local2503));
          });
        local2504.append(
          fn288("局部 X mm", local2505),
          fn288("局部 Y mm", local2506),
          fn288(
            "攻丝规格",
            fn289(
              [
                ["M6x1.0", "M6×1.0"],
                ["M8x1.25", "M8×1.25"],
              ],
              local2502.thread,
              (arg1136) => {
                ((local2502.thread = arg1136), fn287(local2503));
              },
            ),
          ),
          fn290("有效深 mm", "effectiveDepthMm"),
        );
      } else
        (local2504.append(
          fn288(
            "侧面",
            fn289(Object.entries(value30), local2502.face, (arg1137) => {
              ((local2502.face = arg1137), fn287(local2503));
            }),
          ),
          fn290("距起点 mm", "z"),
          fn290("横偏 mm", "offset"),
        ),
          local2502.kind === "throughHole" &&
            local2504.append(fn290("通孔 Ø mm", "diameter")),
          local2502.kind === "counterbore" &&
            !local2502.autoSpecification &&
            local2504.append(
              fn290("通孔 Ø mm", "diameter"),
              fn290("沉孔 Ø mm", "counterboreDiameter"),
              fn290("沉孔深 mm", "counterboreDepth"),
              appLogger_m("button", {
                text: "改用自动规格",
                onclick: () => {
                  ((local2502.autoSpecification = true),
                    delete local2502.diameter,
                    delete local2502.counterboreDiameter,
                    delete local2502.counterboreDepth,
                    fn292());
                },
              }),
            ));
      (local2504.append(
        local2503,
        appLogger_m(
          "div",
          {
            class: "manual-machining-actions",
          },
          appLogger_m("button", {
            text: "取消",
            onclick: () => {
              ((local2465.draft = null),
                (local2465.editingId = null),
                arg1099.viewport.clearManualMachiningPreview?.(),
                fn292());
            },
          }),
          appLogger_m("button", {
            text: local2465.editingId ? "保存修改" : "应用加工",
            class: "primary",
            onclick: () => {
              if (!fn287(local2503)) return;
              let local2512 = fn286(),
                local2513 = local2465.draft,
                local2514 = local2465.editingId;
              ((local2465.draft = null),
                (local2465.editingId = null),
                arg1099.viewport.clearManualMachiningPreview?.());
              try {
                (arg1099.doc.transact(
                  local2514 ? "修改手动加工" : "添加手动加工",
                  (arg1138) => {
                    let local2515 = arg1138.entities.find(
                      (arg1139) => arg1139.id === arg1100.id,
                    );
                    if (!local2515 || local2515.locked)
                      throw Error("型材不可编辑");
                    local2515.manualMachining = local2512;
                  },
                ),
                  fn95({
                    ...local2513,
                    end: local2465.ends,
                  }).catch((arg1140) =>
                    arg1099.ui.message(
                      "手动加工输入记忆保存失败：" + arg1140.message,
                      true,
                    ),
                  ));
              } catch (local2516) {
                ((local2465.draft = local2513),
                  (local2465.editingId = local2514),
                  arg1099.ui.message(local2516.message, true),
                  fn292());
              }
            },
          }),
        ),
      ),
        local2468.append(local2504),
        fn287(local2503));
    };
  return (
    fn291(),
    fn292(),
    local2466.append(
      appLogger_m("button", {
        class: "wide",
        text: "查看本根型材加工图",
        onclick: async () => {
          try {
            let { openConnectionDrawingPreview: local2517 } =
              await import("./modules/ui/connection-drawings.js");
            await local2517(arg1099, {
              ownerIds: [arg1100.id],
            });
          } catch (local2518) {
            arg1099.ui.message(local2518.message, true);
          }
        },
      }),
    ),
    local2466
  );
}
import * as THREE_26 from "three";
function fn99(arg1141, arg1142, arg1143) {
  let local2519 = arg1142.boardSurface,
    local2520 = new THREE_26.Vector3(...materialCatalog_u(arg1142).position),
    local2521 = new THREE_26.Quaternion(...arg1142.quaternion),
    fn293 = (arg1144, arg1145) =>
      arg1141.viewport.previewLine(
        arg1144.applyQuaternion(local2521).add(local2520),
        arg1145.applyQuaternion(local2521).add(local2520),
        14984486,
        {
          preserve: true,
          dashed: true,
          append: true,
        },
      );
  (fn293(new THREE_26.Vector3(), new THREE_26.Vector3(local2519.width, 0, 0)),
    fn293(new THREE_26.Vector3(), new THREE_26.Vector3(0, local2519.height, 0)),
    arg1141.ui.setMeasure(
      numberValidation_formatMillimeterValue(local2519.width) +
        " × " +
        numberValidation_formatMillimeterValue(local2519.height) +
        " × " +
        numberValidation_formatMillimeterValue(local2519.thickness) +
        " mm · " +
        arg1143 +
        " 块",
    ));
}
function fn100(arg1146, arg1147, arg1148) {
  let local2522 = arg1148.boardSurface
    ? arg1148
    : arg1146.doc.state.entities.find(
        (arg1149) => arg1149.id === arg1148.boardSegment?.designId,
      );
  if (!local2522) return;
  let local2523 = local2522.boardSurface.segmentCount || 1,
    local2524 = materialCatalog_s(arg1148, local2522),
    local2525 = arg1146.doc.state.entities.some(
      (arg1150) =>
        (arg1150.id === local2522.id ||
          arg1150.boardSegment?.designId === local2522.id ||
          arg1150.boardFastenerMount?.boardId === local2522.id) &&
        (arg1150.locked || arg1150.hidden),
    );
  local2523 > 1 &&
    arg1147.append(
      appLogger_m("p", {
        class: "muted",
        text: "尺寸和切角修改、复制及删除作用整个板面；固定件设置仅作用当前块。分板拼缝需另设支承。",
      }),
    );
  let local2526 = appLogger_m("div", {
      class: "board-inspector-fields",
    }),
    local2527 = appLogger_m("p", {
      class: "board-surface-status",
      text: "调整参数后点击应用，整板尺寸和当前板块固定件同步更新。",
    }),
    local2528 = appLogger_m("button", {
      class: "wide primary",
      text: "应用整个板面与当前块固定件",
    });
  arg1147.append(local2526, local2527, local2528);
  let local2529 = 0,
    local2530 = true,
    local2531 = profilePlacement_n(
      local2526,
      profilePlacement_k({
        ...local2522.boardSurface,
        autoFasteners: geometryCore_vb(arg1146.doc.state, local2522, arg1148),
      }),
      {
        cardsFirst: false,
        modeDefaults: (arg1151) =>
          geometryCore_Gb(
            arg1146.doc.state,
            arg1146.connectionRecipes,
            local2522.boardSurface.frame,
            arg1151,
          ),
        onChange: (arg1152, arg1153) => {
          let local2532 = ++local2529;
          if (
            ((local2530 = false),
            (local2528.disabled = true),
            arg1146.viewport.clearPreview(),
            (arg1146.viewport.dimensions.boardPreview = null),
            !arg1153)
          ) {
            ((local2527.textContent = "请填写有效尺寸和完整切角"),
              local2527.classList.add("error"));
            return;
          }
          try {
            let local2533 = profilePlacement_m(arg1146, local2522, arg1152),
              local2534 = profilePlacement_l(
                arg1146,
                local2533.frame,
                local2533.params,
                {
                  existing: local2522,
                  selectedPartKey: local2524,
                },
              );
            materialCatalog_w(local2534)
              .then((arg1154) => {
                if (local2532 !== local2529 || !local2526.isConnected) return;
                let local2535 =
                    profilePlacement_o(
                      arg1146.doc.state,
                      local2522,
                      local2533.params,
                      local2524,
                    ) && arg1154.faces.length === local2523,
                  local2536 = local2535
                    ? arg1146.doc.state.entities.filter(
                        (arg1155) =>
                          arg1155.boardFastenerMount?.boardId === local2522.id,
                      ).length
                    : 0,
                  local2537 = {
                    ...arg1146.doc.state,
                    entities: [
                      ...arg1146.doc.state.entities.filter(
                        (arg1156) =>
                          arg1156.id !== local2522.id &&
                          arg1156.boardSegment?.designId !== local2522.id,
                      ),
                      ...arg1154.faces,
                    ],
                  },
                  local2538 = local2535
                    ? []
                    : geometryCore_xb(local2537, arg1154.faces[0]);
                (arg1146.viewport.previewEntities(
                  arg1154.faces,
                  arg1146.doc.state,
                ),
                  (arg1146.viewport.dimensions.boardPreview = local2534),
                  fn99(arg1146, local2534, arg1154.faces.length),
                  (local2530 = true),
                  (local2528.disabled = local2525),
                  local2527.classList.remove("error"),
                  (local2527.textContent = local2535
                    ? "预览 " +
                      arg1154.faces.length +
                      " 块 · 保持原有 " +
                      local2536 +
                      " 套平铺固定件原位不动" +
                      (arg1154.faces.length > 1 ? "；拼缝需另设支承" : "")
                    : "预览 " +
                      arg1154.faces.length +
                      " 块 · " +
                      profilePlacement_j(local2534) +
                      " · 当前块可放 " +
                      local2538.filter(
                        (arg1157) => arg1157.partKey === local2524,
                      ).length +
                      " " +
                      (arg1152.fastenerType === "slot-strip" ? "根" : "套") +
                      (arg1154.faces.length > 1 ? "；拼缝需另设支承" : "")));
              })
              .catch((arg1158) => {
                local2532 === local2529 &&
                  local2526.isConnected &&
                  ((local2530 = false),
                  (local2528.disabled = true),
                  arg1146.viewport.clearPreview(),
                  (arg1146.viewport.dimensions.boardPreview = null),
                  (local2527.textContent = arg1158.message),
                  local2527.classList.add("error"));
              });
          } catch (local2539) {
            ((local2530 = false),
              (local2528.disabled = true),
              (local2527.textContent = local2539.message),
              local2527.classList.add("error"));
          }
        },
      },
    );
  ((local2528.disabled = local2525),
    (local2528.onclick = async () => {
      try {
        if (!local2530 || local2525)
          throw Error("板面含锁定或隐藏成员，请先解除后再修改");
        local2528.disabled = true;
        let local2540 = local2529,
          local2541 = profilePlacement_m(arg1146, local2522, local2531.params),
          local2542 = await profilePlacement_p(
            arg1146,
            local2541.frame,
            local2541.params,
            {
              existing: local2522,
              selectedPartKey: local2524,
            },
          );
        if (
          local2540 !== local2529 ||
          !local2526.isConnected ||
          local2526.closest(".props")?.hidden ||
          local2526.closest(".props")?.classList.contains("dock-collapsed")
        )
          throw Error("参数已变化，请重新应用");
        let local2543 = profilePlacement_q(arg1146, local2542, {
          existing: local2522,
        });
        (arg1146.viewport.clearPreview(),
          (arg1146.viewport.dimensions.boardPreview = null),
          arg1146.doc.select([local2543]),
          arg1146.ui.message(
            "已更新整个板面 " +
              local2542.faces.length +
              " 块，连接件 " +
              local2542.kits.length +
              " " +
              (local2531.params.fastenerType === "slot-strip" ? "根" : "套") +
              (local2542.warnings?.length
                ? "；" + local2542.warnings.join("；")
                : ""),
          ));
      } catch (local2544) {
        ((local2527.textContent = local2544.message),
          local2527.classList.add("error"));
      } finally {
        local2528.disabled = !local2530 || local2525;
      }
    }),
    arg1146.boardMode?.active ||
      (arg1146.viewport.clearPreview(), fn99(arg1146, local2522, local2523)));
}
import * as THREE_27 from "three";
var fn101 = (arg1159) => new THREE_27.Vector3(...arg1159),
  value34 = {
    slot: "插槽内嵌（适配时无需连接件）",
    inset: "内嵌 · 槽内层板托",
    overlay: "平铺 · 板面 L 固定件",
  };
function fn102(arg1160, arg1161) {
  if (
    !["face", "panel"].includes(arg1160.type) ||
    arg1160.boardSurface ||
    arg1160.boardSegment
  )
    throw Error("请选择一块独立自绘板件");
  let local2545 = arg1160.scale || [1, 1, 1];
  if (local2545.some((arg1162) => !Number.isFinite(arg1162) || arg1162 <= 0))
    throw Error("板件存在反向或无效缩放，暂不能自动配置连接件");
  let local2546 =
      arg1160.type === "panel"
        ? [
            [0, 0],
            [arg1160.size[0], 0],
            [arg1160.size[0], arg1160.size[1]],
            [0, arg1160.size[1]],
          ]
        : arg1160.polygon,
    local2547 = arg1160.type === "panel" ? [] : arg1160.holes || [],
    local2548 = arg1160.type === "panel" ? arg1160.size[2] : arg1160.depth;
  if (
    !Array.isArray(local2546) ||
    local2546.length < 3 ||
    !Number.isFinite(local2548) ||
    Math.abs(local2548) < 0.001
  )
    throw Error("原板需要有效轮廓和厚度");
  let local2549 = new THREE_27.Quaternion(...arg1160.quaternion),
    local2550 = fn101(arg1160.position),
    local2551 = fn101(arg1161.axes.u),
    local2552 = fn101(arg1161.axes.v),
    local2553 = fn101(arg1161.axes.n),
    fn294 = (arg1163, arg1164 = 0) =>
      new THREE_27.Vector3(
        arg1163[0] * local2545[0],
        arg1163[1] * local2545[1],
        arg1164 * local2545[2],
      )
        .applyQuaternion(local2549)
        .add(local2550),
    fn295 = (arg1165) => arg1165.map((arg1166) => fn294(arg1166)),
    local2554 = [
      ...fn295(local2546),
      ...fn295(local2546).map((arg1167) =>
        arg1167
          .clone()
          .add(
            new THREE_27.Vector3(
              0,
              0,
              local2548 * local2545[2],
            ).applyQuaternion(local2549),
          ),
      ),
    ],
    local2555 = local2554.map((arg1168) => arg1168.dot(local2551)),
    local2556 = local2554.map((arg1169) => arg1169.dot(local2552)),
    local2557 = local2554.map((arg1170) => arg1170.dot(local2553)),
    local2558 = Math.min(...local2555),
    local2559 = Math.max(...local2555),
    local2560 = Math.min(...local2556),
    local2561 = Math.max(...local2556),
    local2562 = Math.min(...local2557),
    local2563 = Math.max(...local2557),
    local2564 = new THREE_27.Vector3(0, 0, 1).applyQuaternion(local2549);
  if (Math.abs(local2564.dot(local2553)) < 0.999)
    throw Error("板面与所选框架不平行");
  let fn296 = (arg1171) =>
      fn295(arg1171).map((arg1172) => [
        arg1172.dot(local2551) - local2558,
        arg1172.dot(local2552) - local2560,
      ]),
    local2565 = new THREE_27.Matrix4().makeBasis(
      local2551,
      local2552,
      local2553,
    ),
    local2566 = {
      position: local2551
        .clone()
        .multiplyScalar(local2558)
        .addScaledVector(local2552, local2560)
        .addScaledVector(local2553, local2562)
        .toArray(),
      quaternion: new THREE_27.Quaternion()
        .setFromRotationMatrix(local2565)
        .toArray(),
    };
  return {
    polygon: fn296(local2546),
    holes: local2547.map(fn296),
    width: local2559 - local2558,
    height: local2561 - local2560,
    thickness: local2563 - local2562,
    boardFrameRect: [local2558, local2560],
    bounds: [local2558, local2559, local2560, local2561],
    centerN: (local2562 + local2563) / 2,
    pose: local2566,
  };
}
function fn103(arg1173, arg1174) {
  let local2567 = fn101(arg1174.position),
    local2568 = new THREE_27.Vector3(0, 0, 1).applyQuaternion(
      new THREE_27.Quaternion(...arg1174.quaternion),
    ),
    local2569 = local2567.addScaledVector(local2568, 1000).toArray(),
    local2570 = [];
  for (let local2571 of geometryCore_Eb(arg1173, {
    cameraPosition: local2569,
  })) {
    let local2572;
    try {
      local2572 = fn102(arg1174, local2571);
    } catch {
      continue;
    }
    let [local2573, local2574, local2575, local2576] = local2572.bounds,
      [local2577, local2578, local2579, local2580] = local2571.outer,
      local2581 =
        Math.max(
          0,
          Math.min(local2574, local2578) - Math.max(local2573, local2577),
        ) *
        Math.max(
          0,
          Math.min(local2576, local2580) - Math.max(local2575, local2579),
        ),
      local2582 =
        local2581 /
        Math.max(
          1,
          Math.min(
            (local2574 - local2573) * (local2576 - local2575),
            (local2578 - local2577) * (local2580 - local2579),
          ),
        ),
      local2583 = Math.abs(local2572.centerN - local2571.normalCenter);
    local2582 < 0.7 ||
      local2583 > Math.max(80, local2572.thickness + 40) ||
      local2570.push({
        frame: local2571,
        geometry: local2572,
        score:
          local2583 +
          Math.abs(local2574 - local2573 - (local2578 - local2577)) * 0.02 +
          Math.abs(local2576 - local2575 - (local2580 - local2579)) * 0.02,
      });
  }
  return local2570.sort((arg1175, arg1176) => arg1175.score - arg1176.score);
}
function fn104(arg1177, arg1178, arg1179, arg1180, arg1181, arg1182 = "front") {
  let local2584 = fn102(arg1178, arg1179),
    local2585 = geometryCore_Gb(
      arg1177.doc.state,
      arg1177.connectionRecipes,
      arg1179,
      arg1180,
      {
        boardCenter: local2584.centerN,
        boardBottom: local2584.centerN - local2584.thickness / 2,
        supportFace: arg1182,
      },
    ),
    local2586 = {
      ...local2585,
      mode: arg1180,
      frame: structuredClone(arg1179),
      fastenerType:
        arg1180 === "slot"
          ? "slot-strip"
          : arg1180 === "inset"
            ? "shelf-support"
            : "board-fastener",
      width: local2584.width,
      height: local2584.height,
      thickness: local2584.thickness,
      boardFrameRect: local2584.boardFrameRect,
      supportFace: arg1182,
      pieceFasteners: {
        whole: structuredClone(arg1181),
      },
      cuts: {
        corners: {
          bl: null,
          br: null,
          tr: null,
          tl: null,
        },
        holes: [],
      },
    },
    local2587 = {
      ...arg1178,
      type: "face",
      position: local2584.pose.position,
      quaternion: local2584.pose.quaternion,
      scale: [1, 1, 1],
      polygon: local2584.polygon,
      holes: local2584.holes,
      depth: local2584.thickness,
      boardSurface: local2586,
    };
  return (delete local2587.boardMount, local2587);
}
function fn105(arg1183, arg1184) {
  let local2588 = new THREE_27.Quaternion(...arg1183.quaternion).invert(),
    local2589 = arg1183.scale || [1, 1, 1],
    local2590 = fn101(arg1184.position)
      .sub(fn101(arg1183.position))
      .applyQuaternion(local2588)
      .divide(fn101(local2589)),
    local2591 = local2588
      .multiply(new THREE_27.Quaternion(...arg1184.quaternion))
      .normalize();
  return {
    position: local2590.toArray(),
    quaternion: local2591.toArray(),
  };
}
async function fn106(
  arg1185,
  arg1186,
  arg1187,
  arg1188,
  arg1189,
  arg1190 = "front",
) {
  let local2592 = arg1185.doc.state,
    local2593 = [...arg1185.doc.selection].join("|"),
    local2594 = local2592.entities.filter(
      (arg1191) => arg1191.boardFastenerMount?.boardId === arg1186.id,
    );
  if (
    arg1186.locked ||
    arg1186.hidden ||
    local2594.some((arg1192) => arg1192.locked || arg1192.hidden)
  )
    throw Error("请先解除原板或已安装配件的锁定及隐藏");
  if (!geometryCore_Db(local2592, arg1187))
    throw Error("所选框架已变化，请重新选取");
  let local2595 = fn104(arg1185, arg1186, arg1187, arg1188, arg1189, arg1190),
    local2596 = {
      ...local2592,
      entities: local2592.entities.map((arg1193) =>
        arg1193.id === arg1186.id ? local2595 : arg1193,
      ),
    },
    local2597 = geometryCore_xb(local2596, local2595),
    local2598 = {};
  if (
    !local2597.length &&
    ((arg1189.enabled && arg1189.counts.some(Boolean)) ||
      (arg1188 === "slot" && !geometryCore_tb(local2595)))
  )
    throw Error(
      "当前板件与所选框架没有有效的槽内嵌入或连接件：" +
        local2597.warnings.join("；"),
    );
  for (let local2601 of local2597) {
    if (local2601.kind === "slot-strip") {
      let local2603 = local2601.code + ":" + local2601.lengthMm;
      local2598[local2603] ??= await geometryCore_ua(
        local2601.code,
        local2601.lengthMm,
      );
      continue;
    }
    if (local2598[local2601.series]) continue;
    let local2602 = arg1185.catalog.items.find((arg1194) =>
      local2601.kind === "shelf-support"
        ? arg1194.shelfSupportSeries === local2601.series &&
          (arg1194.shelfSupportFace || "front") === (arg1190 || "front")
        : arg1194.boardFastenerSeries === local2601.series,
    );
    if (!local2602) throw Error(local2601.series + " 板件连接件模型未找到");
    local2598[local2601.series] = await arg1185.catalog.load(local2602.id);
  }
  if (
    arg1185.doc.state !== local2592 ||
    [...arg1185.doc.selection].join("|") !== local2593
  )
    throw Error("工程或选择已变化，请重新配置原板配件");
  let local2599 = geometryCore_zb(local2596, local2595, local2598, local2594);
  for (let local2604 of local2599)
    ((local2604.boardFastenerMount.localPose = fn105(arg1186, {
      position: local2604.position,
      quaternion: local2604.quaternion,
    })),
      (local2604.boardFastenerMount.attachmentPartId = arg1186.id));
  let local2600 = {
    version: 1,
    mode: arg1188,
    frame: structuredClone(arg1187),
    slotEdges: structuredClone(local2595.boardSurface.slotEdges),
    slotPlane: local2595.boardSurface.slotPlane,
    thickness: local2595.boardSurface.thickness,
    width: local2595.boardSurface.width,
    height: local2595.boardSurface.height,
    boardFrameRect: local2595.boardSurface.boardFrameRect,
    shapeStamp: geometryCore_rb(arg1186),
    supportFace: arg1190,
    settings: structuredClone(local2595.boardSurface.pieceFasteners.whole),
  };
  return {
    source: local2592,
    selection: local2593,
    boardId: arg1186.id,
    boardMount: local2600,
    kits: local2599,
    definitions: local2598,
    warnings: local2599.warnings,
  };
}
function fn107(arg1195, arg1196) {
  if (
    arg1195.doc.state !== arg1196.source ||
    [...arg1195.doc.selection].join("|") !== arg1196.selection
  )
    throw Error("工程或选择已变化，请重新配置原板配件");
  return (
    arg1195.doc.transact("原位配置板件连接件", (arg1197) => {
      let local2605 = arg1197.entities.find(
        (arg1198) => arg1198.id === arg1196.boardId,
      );
      if (!local2605 || local2605.locked || local2605.hidden)
        throw Error("原板已变化或已锁定");
      arg1197.entities = arg1197.entities.filter(
        (arg1199) => arg1199.boardFastenerMount?.boardId !== arg1196.boardId,
      );
      for (let local2606 of Object.values(arg1196.definitions)) {
        let local2607 = arg1197.definitions[local2606.id];
        if (local2607 && local2607.meshHash !== local2606.meshHash)
          throw Error("连接件模型版本冲突");
        arg1197.definitions[local2606.id] = local2606;
      }
      ((local2605.boardMount = structuredClone(arg1196.boardMount)),
        arg1197.entities.push(...arg1196.kits));
    }),
    arg1196.kits.length
  );
}
var value35 = new Map();
function fn108(arg1200, arg1201, arg1202) {
  let local2608 = arg1200.doc.state.entities.filter(
      (arg1203) => arg1203.boardFastenerMount?.boardId === arg1202.id,
    ),
    local2609 = appLogger_m("button", {
      type: "button",
      class: "wide",
      text: "详细配置板材连接件",
    }),
    local2610 = appLogger_m("button", {
      type: "button",
      class: "wide primary",
      text: "一键添加板材连接件",
    });
  ((local2609.disabled = local2610.disabled =
    arg1202.locked ||
    arg1202.hidden ||
    local2608.some((arg1204) => arg1204.locked || arg1204.hidden)),
    arg1201.append(
      appLogger_m("p", {
        class: "muted",
        text: arg1202.boardMount
          ? value34[arg1202.boardMount.mode] +
            " · 已放置 " +
            local2608.length +
            " 件；一键再次执行会更新原安装。"
          : "选择当前板后一键匹配真实框架和连接件；多种有效装法时再选择。",
      }),
      local2610,
      local2609,
    ));
  let local2611 = value35.get(arg1202.id);
  if (local2611?.reasons.length) {
    let local2612 = appLogger_m(
        "details",
        {},
        appLogger_m("summary", {
          text: local2611.label,
        }),
        appLogger_m("ul"),
      ),
      local2613 = new Map();
    for (let local2614 of local2611.reasons)
      local2613.set(local2614, (local2613.get(local2614) || 0) + 1);
    for (let [local2615, local2616] of local2613)
      local2612.querySelector("ul").append(
        appLogger_m("li", {
          text:
            local2616 > 1 ? local2615 + "（" + local2616 + " 处）" : local2615,
        }),
      );
    arg1201.append(local2612);
  }
  let fn297 = (arg1205, arg1206, arg1207, arg1208 = false) => {
    (value35.set(arg1202.id, {
      label: arg1205,
      reasons: arg1206,
    }),
      arg1200.renderInspector?.(),
      arg1200.ui.message(arg1207, arg1208));
  };
  if (arg1202.boardMount) {
    let local2617 = appLogger_m("button", {
      type: "button",
      class: "wide",
      text: "移除当前板自动连接件",
    });
    ((local2617.disabled = local2609.disabled),
      (local2617.onclick = () => {
        try {
          (arg1200.doc.transact("移除原位板连接件", (arg1209) => {
            let local2618 = arg1209.entities.find(
              (arg1210) => arg1210.id === arg1202.id,
            );
            if (
              !local2618 ||
              local2618.locked ||
              local2618.hidden ||
              arg1209.entities.some(
                (arg1211) =>
                  arg1211.boardFastenerMount?.boardId === arg1202.id &&
                  (arg1211.locked || arg1211.hidden),
              )
            )
              throw Error("请先解除原板及配件的锁定和隐藏");
            (delete local2618.boardMount,
              (arg1209.entities = arg1209.entities.filter(
                (arg1212) => arg1212.boardFastenerMount?.boardId !== arg1202.id,
              )));
          }),
            arg1200.ui.message("已移除原位板自动连接件；原板几何保持"));
        } catch (local2619) {
          arg1200.ui.message(local2619.message, true);
        }
      }),
      arg1201.append(local2617));
  }
  ((local2610.onclick = async () => {
    let local2620 = arg1200.doc.state,
      local2621 = [...arg1200.doc.selection].join("|"),
      local2622 = local2609.disabled;
    local2610.disabled = local2609.disabled = true;
    try {
      let local2623 = fn103(local2620, arg1202),
        local2624 = [],
        local2625 = new Set(),
        local2626 = arg1202.boardMount,
        local2627 = null;
      for (let { frame: local2631 } of local2623) {
        let local2632 =
            local2626?.frame.profileIds.join("|") ===
            local2631.profileIds.join("|"),
          local2633 = [
            ...(local2632
              ? [
                  [
                    local2626.mode,
                    local2626.supportFace || "front",
                    structuredClone(local2626.settings),
                    true,
                  ],
                ]
              : []),
            [
              "slot",
              "front",
              {
                version: 1,
                enabled: false,
                counts: [0, 0, 0, 0],
              },
            ],
            ["inset", "front", geometryCore_sb()],
            ["inset", "reverse", geometryCore_sb()],
            ["overlay", "front", geometryCore_sb()],
          ];
        for (let [local2634, local2635, local2636, local2637] of local2633)
          try {
            let local2638 = fn104(
                arg1200,
                arg1202,
                local2631,
                local2634,
                local2636,
                local2635,
              ),
              local2639 = {
                ...local2620,
                entities: local2620.entities.map((arg1213) =>
                  arg1213.id === arg1202.id ? local2638 : arg1213,
                ),
              },
              local2640 = geometryCore_xb(local2639, local2638);
            if (
              !local2640.length &&
              !(local2634 === "slot" && geometryCore_tb(local2638))
            ) {
              for (let local2643 of local2640.warnings)
                local2625.add(local2643);
              continue;
            }
            let local2641 = JSON.stringify([
                local2631.profileIds,
                local2634,
                local2635,
                local2640.map((arg1214) => [
                  arg1214.edge,
                  arg1214.index,
                  arg1214.kind,
                  arg1214.code,
                  arg1214.lengthMm,
                  arg1214.referenceProfileId,
                  arg1214.position.map(
                    (arg1215) => Math.round(arg1215 * 1000) / 1000,
                  ),
                ]),
              ]),
              local2642 = {
                frame: local2631,
                mode: local2634,
                face: local2635,
                settings: local2636,
                placements: local2640,
                signature: local2641,
                warnings: local2640.warnings,
              };
            (local2637 && (local2627 = local2642),
              local2624.some((arg1216) => arg1216.signature === local2641) ||
                local2624.push(local2642));
          } catch (local2644) {
            local2625.add(local2644.message);
          }
      }
      if (
        arg1200.doc.state !== local2620 ||
        [...arg1200.doc.selection].join("|") !== local2621
      )
        throw Error("工程或选择已变化，请重新一键配置");
      if (!local2624.length)
        throw Error(
          "当前板没有可确认的一键安装方案" +
            (local2625.size
              ? "：" + [...local2625].slice(0, 5).join("；")
              : ""),
        );
      if (local2624.length > 1 && !local2627) {
        (local2609.onclick(local2624[0]),
          arg1200.ui.message(
            "找到 " +
              local2624.length +
              " 种有效安装方案，请选择实际框架与安装方式",
          ));
        return;
      }
      let local2628 = local2627 || local2624[0],
        local2629 = await fn106(
          arg1200,
          arg1202,
          local2628.frame,
          local2628.mode,
          local2628.settings,
          local2628.face,
        ),
        local2630 = fn107(arg1200, local2629);
      fn297(
        "展开未安装原因",
        local2629.warnings,
        "已一键安装 " +
          local2630 +
          " " +
          (local2630 === 0
            ? " 件连接件（板件已直接嵌入槽内）"
            : local2628.mode === "slot"
              ? " 根承板条"
              : " 套连接件") +
          (local2629.warnings.length
            ? " · " + local2629.warnings.length + " 条原因见右侧详情"
            : ""),
      );
    } catch (local2645) {
      fn297(
        "展开未安装原因",
        [local2645.message],
        "板材连接件未安装 · 原因见右侧详情",
        true,
      );
    } finally {
      local2610.disabled = local2609.disabled = local2622;
    }
  }),
    (local2609.onclick = (arg1217) => {
      let local2646 = arg1217?.frame ? arg1217 : null,
        local2647 = arg1200.doc.state,
        local2648 = [...arg1200.doc.selection].join("|"),
        local2649 = fn103(local2647, arg1202),
        local2650 = appLogger_m("dialog", {
          class: "board-mount-dialog",
        }),
        local2651 = appLogger_m("header", {
          text: "为当前板配置连接件",
        }),
        local2652 = appLogger_m("p", {
          class: "muted",
          text: local2646
            ? "存在多种有效安装方案，请核对框架和安装方式后应用；原板几何保持。"
            : "仅安装真实匹配的配件；原板身份、轮廓、孔、材质和位置保持。",
        }),
        local2653 = appLogger_m("select", {
          "aria-label": "承接框架",
        }),
        local2654 = appLogger_m("select", {
          "aria-label": "板件安装方式",
        }),
        local2655 = appLogger_m("select", {
          "aria-label": "层板托安装面",
        }),
        local2656 = appLogger_m("input", {
          type: "checkbox",
        }),
        local2657 = Array.from(
          {
            length: 4,
          },
          () =>
            appLogger_m("input", {
              type: "number",
              min: "0",
              max: "20",
              step: "1",
            }),
        ),
        local2658 = appLogger_m("p", {
          class: "board-surface-status",
        }),
        local2659 = appLogger_m("button", {
          type: "button",
          text: "取消",
        }),
        local2660 = appLogger_m("button", {
          type: "button",
          class: "primary",
          text: "应用原位配件",
        });
      for (let [local2667, local2668] of local2649.entries())
        local2653.append(
          appLogger_m("option", {
            value: String(local2667),
            text:
              "框架 " +
              (local2667 + 1) +
              " · " +
              numberValidation_formatMillimeterValue(
                local2668.frame.outer[1] - local2668.frame.outer[0],
              ) +
              " × " +
              numberValidation_formatMillimeterValue(
                local2668.frame.outer[3] - local2668.frame.outer[2],
              ) +
              " mm · " +
              local2668.frame.profileIds
                .map((arg1218) => arg1218.slice(0, 6))
                .join("/"),
          }),
        );
      for (let [local2669, local2670] of Object.entries(value34))
        local2654.append(
          appLogger_m("option", {
            value: local2669,
            text: local2670,
          }),
        );
      for (let [local2671, local2672] of [
        ["front", "正装"],
        ["reverse", "反装"],
      ])
        local2655.append(
          appLogger_m("option", {
            value: local2671,
            text: local2672,
          }),
        );
      let local2661 = arg1202.boardMount,
        local2662 = local2646 || local2661,
        local2663 = local2662
          ? local2649.findIndex(
              (arg1219) =>
                arg1219.frame.profileIds.join("|") ===
                local2662.frame.profileIds.join("|"),
            )
          : -1;
      (local2663 >= 0 && (local2653.value = String(local2663)),
        (local2654.value = local2662?.mode || "slot"),
        (local2655.value =
          local2662?.face || local2662?.supportFace || "front"),
        (local2656.checked =
          local2662?.settings?.enabled ?? local2654.value !== "slot"),
        local2657.forEach(
          (arg1220, arg1221) =>
            (arg1220.value = String(
              local2662?.settings?.counts?.[arg1221] ??
                (local2654.value === "slot" ? 0 : 1),
            )),
        ));
      let fn298 = () => {
          try {
            if (
              arg1200.doc.state !== local2647 ||
              [...arg1200.doc.selection].join("|") !== local2648
            )
              throw Error("工程或选择已变化，请重新配置原板配件");
            if (!local2649.length)
              throw Error("当前板件附近没有可确认的四边型材框架");
            let local2673 = local2649[Number(local2653.value)]?.frame;
            if (!local2673) throw Error("请选择承接框架");
            let local2674 = local2654.value,
              local2675 = local2674 === "slot" ? 1 : 20;
            for (let local2680 of local2657)
              if (
                ((local2680.max = String(local2675)),
                !Number.isInteger(Number(local2680.value)) ||
                  Number(local2680.value) < 0 ||
                  Number(local2680.value) > local2675)
              )
                throw Error(
                  local2674 === "slot"
                    ? "承板条每边最多一根"
                    : "每边连接件数量须为 0–20",
                );
            let local2676 = {
                version: 1,
                enabled: local2656.checked,
                counts: local2657.map((arg1222) => Number(arg1222.value)),
              },
              local2677 = fn104(
                arg1200,
                arg1202,
                local2673,
                local2674,
                local2676,
                local2655.value,
              ),
              local2678 = {
                ...arg1200.doc.state,
                entities: arg1200.doc.state.entities.map((arg1223) =>
                  arg1223.id === arg1202.id ? local2677 : arg1223,
                ),
              },
              local2679 = geometryCore_xb(local2678, local2677);
            (local2658.classList.toggle("error", !!local2679.warnings.length),
              (local2658.textContent =
                local2674 === "slot" &&
                !local2679.length &&
                geometryCore_tb(local2677)
                  ? "板件四边直接嵌入型材槽内，无需连接件"
                  : "可放置 " +
                    local2679.length +
                    " " +
                    (local2674 === "slot" ? "根" : "套") +
                    (local2679.warnings.length
                      ? "；" + local2679.warnings.join("；")
                      : "")),
              (local2660.disabled =
                !local2679.length &&
                ((!!local2676.enabled && local2676.counts.some(Boolean)) ||
                  (local2674 === "slot" && !geometryCore_tb(local2677)))));
          } catch (local2681) {
            (local2658.classList.add("error"),
              (local2658.textContent = local2681.message),
              (local2660.disabled = true));
          }
        },
        local2664 = appLogger_m("div", {
          class: "board-surface-fields",
        });
      for (let [local2682, local2683] of ["下", "右", "上", "左"].entries())
        local2664.append(
          appLogger_m(
            "label",
            {},
            appLogger_m("span", {
              text: local2683 + "边数量",
            }),
            local2657[local2682],
          ),
        );
      local2650.append(
        local2651,
        local2652,
        appLogger_m(
          "label",
          {},
          appLogger_m("span", {
            text: "真实框架",
          }),
          local2653,
        ),
        appLogger_m(
          "label",
          {},
          appLogger_m("span", {
            text: "安装方式",
          }),
          local2654,
        ),
        appLogger_m(
          "label",
          {},
          appLogger_m("span", {
            text: "层板托安装面",
          }),
          local2655,
        ),
        appLogger_m(
          "label",
          {
            class: "board-surface-check",
          },
          local2656,
          appLogger_m("span", {
            text: "自动配置连接件",
          }),
        ),
        local2664,
        local2658,
        appLogger_m(
          "div",
          {
            class: "dialog-buttons",
          },
          local2659,
          local2660,
        ),
      );
      let local2665 = [
        local2653,
        local2654,
        local2655,
        local2656,
        ...local2657,
      ];
      for (let local2684 of local2665)
        local2684.addEventListener("change", fn298);
      for (let local2685 of local2657)
        local2685.addEventListener("input", fn298);
      (local2654.addEventListener("change", () => {
        local2655.closest("label").hidden = local2654.value !== "inset";
      }),
        (local2655.closest("label").hidden = local2654.value !== "inset"),
        (local2659.onclick = () => local2650.close()),
        (local2660.onclick = async () => {
          try {
            if (
              ((local2660.disabled = true),
              arg1200.doc.state !== local2647 ||
                [...arg1200.doc.selection].join("|") !== local2648)
            )
              throw Error("工程或选择已变化，请重新配置原板配件");
            let local2686 = local2649[Number(local2653.value)]?.frame,
              local2687 = {
                version: 1,
                enabled: local2656.checked,
                counts: local2657.map((arg1224) => Number(arg1224.value)),
              },
              local2688 = await fn106(
                arg1200,
                arg1202,
                local2686,
                local2654.value,
                local2687,
                local2655.value,
              ),
              local2689 = fn107(arg1200, local2688);
            (local2650.close(),
              fn297(
                "展开未安装原因",
                local2688.warnings,
                "已在原板安装 " +
                  local2689 +
                  " " +
                  (local2689 === 0
                    ? " 件连接件（板件已直接嵌入槽内）"
                    : local2654.value === "slot"
                      ? " 根承板条"
                      : " 套连接件") +
                  (local2688.warnings.length
                    ? " · " + local2688.warnings.length + " 条原因见右侧详情"
                    : ""),
              ));
          } catch (local2690) {
            (local2658.classList.add("error"),
              (local2658.textContent = local2690.message),
              (local2660.disabled = false));
          }
        }),
        (local2650.onclose = () => {
          (local2666(), local2650.remove());
        }),
        local2650.addEventListener("keydown", (arg1225) => {
          arg1225.key === "Escape" &&
            (arg1225.preventDefault(),
            arg1225.stopPropagation(),
            local2650.requestClose());
        }),
        document.body.append(local2650),
        local2650.show());
      let local2666 = dialogUtils_enhanceDialogWindow(local2650, local2651);
      fn298();
    }));
}
var value36 = {
    x: "前后横梁",
    y: "左右纵梁",
    z: "四角立柱",
  },
  value37 = {
    x: ["前下横梁", "后下横梁", "前上横梁", "后上横梁"],
    y: ["左下纵梁", "右下纵梁", "左上纵梁", "右上纵梁"],
    z: ["左前立柱", "左后立柱", "右前立柱", "右后立柱"],
  },
  fn109 = (arg1226) => Number(arg1226.toFixed(1));
function fn110(arg1227, arg1228, arg1229) {
  let local2691 = arg1227.definitions[arg1228?.componentId],
    local2692 = local2691?.meshData?.parts?.[arg1229];
  if (local2692?.role !== "reference-profile") return null;
  let local2693 = profileCatalog_createDrawerReferenceProfiles(
    local2691,
    arg1228,
    arg1227,
  ).find((arg1230) => arg1230.partIndex === arg1229);
  return local2693
    ? {
        member: local2693,
        part: local2692,
      }
    : null;
}
function fn111(arg1231, arg1232, arg1233) {
  let local2694 =
    arg1231.drawerPartSelection?.entityId === arg1232.id
      ? fn110(arg1231.doc.state, arg1232, arg1231.drawerPartSelection.partIndex)
      : null;
  if (!local2694) return null;
  let { member: local2695, part: local2696 } = local2694;
  return arg1233(
    "div",
    {
      class: "drawer-profile-selected",
      "data-drawer-selected-profile": "",
    },
    arg1233("strong", {
      text: [
        local2695.partNumber,
        local2696.profileNumber,
        local2696.positionLabel,
      ]
        .filter(Boolean)
        .join(" · "),
    }),
    arg1233("span", {
      text:
        local2695.stockName +
        " · 下料 " +
        fn109(local2695.lengthMm) +
        " mm · 数量 1 根 · " +
        local2695.material,
    }),
    arg1233("span", {
      text:
        "A/B 两端攻丝 " +
        (local2696.tapThread || local2695.tapThread) +
        " · 深度" +
        (local2696.tapDepthStatus || "待核实") +
        "（工艺标注）",
    }),
  );
}
function fn112(arg1234, arg1235, arg1236, arg1237) {
  let local2697 = profileCatalog_createDrawerReferenceProfiles(
    arg1236,
    arg1235,
    arg1234.doc.state,
  );
  if (!local2697.length) return null;
  let local2698 =
      arg1234.drawerPartSelection?.entityId === arg1235.id
        ? arg1234.drawerPartSelection.partIndex
        : null,
    local2699 = arg1237(
      "div",
      {
        class: "drawer-profile-panel",
        "data-drawer-profiles": "",
      },
      arg1237("div", {
        class: "prop-name",
        text: "抽屉型材 · " + local2697.length + " 根（逐根列示）",
      }),
      arg1237("p", {
        class: "muted",
        text: "同一组抽屉的分件明细；物料汇总只计一次。点击行可定位场景中的型材。",
      }),
    );
  for (let local2700 of ["x", "y", "z"]) {
    let local2701 = local2697.filter(
      (arg1238) => arg1236.meshData.parts[arg1238.partIndex].axis === local2700,
    );
    if (!local2701.length) continue;
    let local2702 = arg1237(
      "details",
      {
        class: "drawer-profile-group",
        "data-drawer-profile-axis": local2700,
      },
      arg1237("summary", {
        text: value36[local2700] + " · " + local2701.length + " 根",
      }),
    );
    local2701.some((arg1239) => arg1239.partIndex === local2698) &&
      (local2702.open = true);
    for (let local2703 of local2701) {
      let local2704 = arg1236.meshData.parts[local2703.partIndex],
        local2705 =
          local2704.positionLabel ||
          value37[local2700]?.[local2701.indexOf(local2703)] ||
          value36[local2700] + " " + (local2701.indexOf(local2703) + 1),
        local2706 = local2704.tapThread || local2703.tapThread,
        local2707 = arg1237(
          "button",
          {
            type: "button",
            class:
              "drawer-profile-row" +
              (local2698 === local2703.partIndex ? " active" : ""),
            "data-drawer-profile-index": local2703.partIndex,
            onclick: () => {
              ((arg1234.drawerPartSelection = {
                entityId: arg1235.id,
                partIndex: local2703.partIndex,
              }),
                arg1234.doc.select([arg1235.id]),
                arg1234.viewport.paintSelection());
            },
          },
          arg1237("strong", {
            text: [local2703.partNumber, local2704.profileNumber, local2705]
              .filter(Boolean)
              .join(" · "),
          }),
          arg1237("span", {
            text:
              local2703.stockName +
              " · " +
              fn109(local2703.lengthMm) +
              " mm · 数量 1 根",
          }),
          arg1237("span", {
            text:
              "材质 " +
              local2703.material +
              " · " +
              (local2704.tappedEnds === 2 ? "A/B 两端" : "端部") +
              "攻丝 " +
              local2706 +
              (local2704.tapEffectiveDepthMm
                ? "，有效深 " + fn109(local2704.tapEffectiveDepthMm) + " mm"
                : local2704.tapDepthStatus
                  ? "，深度" + local2704.tapDepthStatus
                  : "") +
              "（工艺标注）",
          }),
        );
      local2702.append(local2707);
    }
    local2699.append(local2702);
  }
  return local2699;
}
var value38 = "http://www.w3.org/2000/svg";
function fn113(arg1240, arg1241 = {}, arg1242 = null) {
  let local2708 = document.createElementNS(value38, arg1240);
  for (let [local2709, local2710] of Object.entries(arg1241))
    local2708.setAttribute(local2709, String(local2710));
  return (arg1242 !== null && (local2708.textContent = arg1242), local2708);
}
function fn114(
  arg1243,
  arg1244,
  arg1245,
  arg1246,
  {
    fontSize: arg1247 = 10,
    fill: arg1248 = "#1d4ed8",
    weight: arg1249 = "600",
    anchor: arg1250 = "middle",
  } = {},
) {
  let local2711 = arg1247 * 0.62,
    local2712 = 3,
    local2713 = 1.5,
    local2714 = arg1246.length * local2711 + local2712 * 2,
    local2715 = arg1247 + local2713 * 2,
    local2716 =
      arg1250 === "middle"
        ? arg1244 - local2714 / 2
        : arg1250 === "end"
          ? arg1244 - local2714
          : arg1244;
  (arg1243.append(
    fn113("rect", {
      x: local2716.toFixed(1),
      y: (arg1245 - local2715 + local2713 + 1).toFixed(1),
      width: local2714.toFixed(1),
      height: local2715.toFixed(1),
      rx: "2.5",
      fill: "#ffffff",
      "fill-opacity": "0.92",
    }),
  ),
    arg1243.append(
      fn113(
        "text",
        {
          x: arg1244.toFixed(1),
          y: arg1245.toFixed(1),
          "text-anchor": arg1250,
          "font-size": String(arg1247),
          "font-weight": arg1249,
          fill: arg1248,
        },
        arg1246,
      ),
    ));
}
function fn115(
  arg1251,
  arg1252,
  arg1253,
  arg1254,
  arg1255,
  arg1256,
  arg1257,
  arg1258,
  { large: arg1259 = false, activeHoleId: arg1260 = null } = {},
) {
  let local2717 = arg1259 ? 640 : 280,
    local2718 = arg1259 ? 360 : 178,
    local2719 = arg1259 ? 62 : 44,
    local2720 = arg1259 ? 54 : 34,
    local2721 = arg1259 ? 40 : 30,
    local2722 = arg1259 ? 40 : 28,
    local2723 = local2717 - local2719 - local2720,
    local2724 = local2718 - local2721 - local2722,
    local2725 = Math.min(local2723 / arg1253, local2724 / arg1254),
    local2726 = arg1259 ? 140 : 76,
    local2727 = Math.min(
      local2723,
      Math.max(arg1259 ? 180 : 90, arg1253 * local2725),
    ),
    local2728 = Math.min(local2724, Math.max(local2726, arg1254 * local2725)),
    local2729 = local2719 + (local2723 - local2727) / 2,
    local2730 = local2721 + (local2724 - local2728) / 2,
    local2731 = local2727 / arg1253,
    local2732 = local2728 / arg1254,
    fn299 = (arg1261) => local2729 + (arg1261 - arg1255) * local2731,
    fn300 = (arg1262) =>
      local2730 + local2728 - (arg1262 - arg1257) * local2732,
    fn301 = (arg1263) =>
      numberValidation_formatMillimeterValue(Math.round(arg1263 * 10) / 10),
    local2733 = arg1259 ? 13 : 10,
    local2734 = arg1259 ? 13 : 10.5,
    local2735 = arg1259 ? 13 : 10.5,
    local2736 = fn113("svg", {
      viewBox: "0 0 " + local2717 + " " + local2718,
      "data-board-hole-preview": "",
      style: "width:100%;height:auto;display:block;",
    });
  (local2736.append(
    fn113("polygon", {
      points: arg1251
        .map(
          ([arg1264, arg1265]) =>
            fn299(arg1264).toFixed(2) + "," + fn300(arg1265).toFixed(2),
        )
        .join(" "),
      fill: "#ffffff",
      stroke: "#334155",
      "stroke-width": arg1259 ? "1.8" : "1.4",
    }),
  ),
    fn114(
      local2736,
      local2729 + local2727 / 2,
      local2730 + local2728 + (arg1259 ? 24 : 18),
      fn301(arg1253) + " mm",
      {
        fontSize: local2735,
        fill: "#334155",
        weight: "600",
      },
    ),
    fn114(
      local2736,
      local2729 - (arg1259 ? 10 : 6),
      local2730 + local2728 / 2 + 3,
      "" + fn301(arg1254),
      {
        fontSize: local2735,
        fill: "#334155",
        weight: "600",
        anchor: "end",
      },
    ));
  let local2737 = {
      stroke: "#2563eb",
      "stroke-width": arg1259 ? "1.4" : "1.05",
      "stroke-dasharray": arg1259 ? "5 3" : "3.5 2.5",
    },
    local2738 = arg1252[0],
    local2739 = fn299(local2738.x),
    local2740 = fn300(local2738.y),
    local2741 = local2738.x - arg1255;
  local2741 > 0.5 &&
    (local2736.append(
      fn113("line", {
        x1: local2729.toFixed(1),
        y1: local2740.toFixed(1),
        x2: local2739.toFixed(1),
        y2: local2740.toFixed(1),
        ...local2737,
      }),
    ),
    local2739 - local2729 < (arg1259 ? 44 : 28)
      ? fn114(
          local2736,
          local2729 - (arg1259 ? 6 : 4),
          local2740 + 3,
          fn301(local2741),
          {
            fontSize: local2733,
            fill: "#1d4ed8",
            anchor: "end",
          },
        )
      : fn114(
          local2736,
          (local2729 + local2739) / 2,
          local2740 - (arg1259 ? 6 : 5),
          fn301(local2741),
          {
            fontSize: local2733,
            fill: "#1d4ed8",
          },
        ));
  let local2742 = arg1258 - local2738.y;
  local2742 > 0.5 &&
    (local2736.append(
      fn113("line", {
        x1: local2739.toFixed(1),
        y1: local2730.toFixed(1),
        x2: local2739.toFixed(1),
        y2: local2740.toFixed(1),
        ...local2737,
      }),
    ),
    fn114(
      local2736,
      local2739 + (arg1259 ? 8 : 6),
      (local2730 + local2740) / 2 + 3,
      fn301(local2742),
      {
        fontSize: local2733,
        fill: "#1d4ed8",
        anchor: "start",
      },
    ));
  let local2743 = local2738.y - arg1257;
  local2743 > 0.5 &&
    (local2736.append(
      fn113("line", {
        x1: local2739.toFixed(1),
        y1: (local2730 + local2728).toFixed(1),
        x2: local2739.toFixed(1),
        y2: local2740.toFixed(1),
        ...local2737,
      }),
    ),
    fn114(
      local2736,
      local2739 + (arg1259 ? 8 : 6),
      (local2730 + local2728 + local2740) / 2 + 3,
      fn301(local2743),
      {
        fontSize: local2733,
        fill: "#1d4ed8",
        anchor: "start",
      },
    ));
  let local2744 = new Set(),
    local2745 = new Set();
  for (let local2748 of arg1252) {
    let local2749 = arg1252
      .filter(
        (arg1266) =>
          arg1266 !== local2748 &&
          Math.abs(arg1266.y - local2748.y) < 1.5 &&
          arg1266.x > local2748.x + 0.5,
      )
      .sort((arg1267, arg1268) => arg1267.x - arg1268.x)[0];
    if (local2749) {
      let local2751 =
        "r:" +
        Math.round(local2748.x) +
        ":" +
        Math.round(local2749.x) +
        ":" +
        Math.round(local2748.y);
      if (!local2744.has(local2751)) {
        local2744.add(local2751);
        let local2752 = fn299(local2748.x),
          local2753 = fn300(local2748.y),
          local2754 = fn299(local2749.x),
          local2755 = fn300(local2749.y);
        (local2736.append(
          fn113("line", {
            x1: local2752.toFixed(1),
            y1: local2753.toFixed(1),
            x2: local2754.toFixed(1),
            y2: local2755.toFixed(1),
            ...local2737,
          }),
        ),
          fn114(
            local2736,
            (local2752 + local2754) / 2,
            local2753 - (arg1259 ? 7 : 5),
            fn301(local2749.x - local2748.x),
            {
              fontSize: local2733,
              fill: "#1d4ed8",
            },
          ));
      }
    }
    let local2750 = arg1252
      .filter(
        (arg1269) =>
          arg1269 !== local2748 &&
          Math.abs(arg1269.x - local2748.x) < 1.5 &&
          arg1269.y > local2748.y + 0.5,
      )
      .sort((arg1270, arg1271) => arg1270.y - arg1271.y)[0];
    if (local2750) {
      let local2756 =
        "c:" +
        Math.round(local2748.x) +
        ":" +
        Math.round(local2748.y) +
        ":" +
        Math.round(local2750.y);
      if (!local2745.has(local2756)) {
        local2745.add(local2756);
        let local2757 = fn299(local2748.x),
          local2758 = fn300(local2748.y),
          local2759 = fn299(local2750.x),
          local2760 = fn300(local2750.y);
        (local2736.append(
          fn113("line", {
            x1: local2757.toFixed(1),
            y1: local2758.toFixed(1),
            x2: local2759.toFixed(1),
            y2: local2760.toFixed(1),
            ...local2737,
          }),
        ),
          fn114(
            local2736,
            local2757 + (arg1259 ? 8 : 6),
            (local2758 + local2760) / 2 + 3,
            fn301(local2750.y - local2748.y),
            {
              fontSize: local2733,
              fill: "#1d4ed8",
              anchor: "start",
            },
          ));
      }
    }
  }
  let local2746 = arg1252[arg1252.length - 1],
    local2747 = arg1256 - local2746.x;
  if (arg1252.length >= 2 && local2747 > 0.5) {
    let local2761 = fn299(local2746.x),
      local2762 = fn300(local2746.y);
    (local2736.append(
      fn113("line", {
        x1: local2761.toFixed(1),
        y1: local2762.toFixed(1),
        x2: (local2729 + local2727).toFixed(1),
        y2: local2762.toFixed(1),
        ...local2737,
      }),
    ),
      local2729 + local2727 - local2761 < (arg1259 ? 44 : 28)
        ? fn114(
            local2736,
            local2729 + local2727 + (arg1259 ? 6 : 4),
            local2762 + 3,
            fn301(local2747),
            {
              fontSize: local2733,
              fill: "#1d4ed8",
              anchor: "start",
            },
          )
        : fn114(
            local2736,
            (local2761 + local2729 + local2727) / 2,
            local2762 - (arg1259 ? 6 : 5),
            fn301(local2747),
            {
              fontSize: local2733,
              fill: "#1d4ed8",
            },
          ));
  }
  for (let local2763 of arg1252) {
    let local2764 = fn299(local2763.x),
      local2765 = fn300(local2763.y),
      local2766 = Math.max(
        arg1259 ? 7 : 4.5,
        Math.min(
          arg1259 ? 16 : 9,
          (local2763.diameter / 2) * Math.min(local2731, local2732),
        ),
      ),
      local2767 = arg1260 && local2763.id === arg1260,
      local2768 =
        arg1259 && local2763.draggable
          ? local2763.edge % 2 === 0
            ? "ew-resize"
            : "ns-resize"
          : void 0;
    (local2736.append(
      fn113("circle", {
        cx: local2764.toFixed(2),
        cy: local2765.toFixed(2),
        r: (local2767 ? local2766 + 1.5 : local2766).toFixed(2),
        fill: local2767 ? "#fef3c7" : local2763.cut ? "#dbeafe" : "#eff6ff",
        stroke: local2767 ? "#d97706" : local2763.cut ? "#1d4ed8" : "#2563eb",
        "stroke-width": local2767 ? "2.6" : arg1259 ? "1.8" : "1.3",
        ...(local2763.cut
          ? {}
          : {
              "stroke-dasharray": "3 2",
            }),
        ...(local2763.draggable && arg1259
          ? {
              "data-hole-id": local2763.id,
              style: "cursor:" + local2768,
            }
          : {}),
      }),
    ),
      local2736.append(
        fn113("line", {
          x1: (local2764 - local2766 - 3).toFixed(1),
          y1: local2765.toFixed(1),
          x2: (local2764 + local2766 + 3).toFixed(1),
          y2: local2765.toFixed(1),
          stroke: "#93c5fd",
          "stroke-width": "0.8",
          "pointer-events": "none",
        }),
      ),
      local2736.append(
        fn113("line", {
          x1: local2764.toFixed(1),
          y1: (local2765 - local2766 - 3).toFixed(1),
          x2: local2764.toFixed(1),
          y2: (local2765 + local2766 + 3).toFixed(1),
          stroke: "#93c5fd",
          "stroke-width": "0.8",
          "pointer-events": "none",
        }),
      ));
    let local2769 = local2730 - (arg1259 ? 10 : 8);
    (local2736.append(
      fn113("line", {
        x1: local2764.toFixed(1),
        y1: (local2765 - local2766).toFixed(1),
        x2: local2764.toFixed(1),
        y2: (local2769 + 3).toFixed(1),
        stroke: "#93c5fd",
        "stroke-width": "0.8",
        "stroke-dasharray": "2 2",
        "pointer-events": "none",
      }),
    ),
      fn114(local2736, local2764, local2769, "Ø" + fn301(local2763.diameter), {
        fontSize: local2734,
        fill: "#1e40af",
        weight: "700",
      }));
  }
  return (
    (local2736._coords = {
      vw: local2717,
      vh: local2718,
      ox: local2729,
      oy: local2730,
      drawW: local2727,
      drawH: local2728,
      sx: local2731,
      sy: local2732,
      minX: arg1255,
      maxX: arg1256,
      minY: arg1257,
      maxY: arg1258,
    }),
    local2736
  );
}
function fn116(arg1272, arg1273, arg1274 = 5.5, arg1275 = 24) {
  let local2770 = arg1274 / 2,
    local2771 = [];
  for (let local2772 = 0; local2772 < arg1275; local2772++) {
    let local2773 = (-local2772 / arg1275) * Math.PI * 2;
    local2771.push([
      Math.round((arg1272 + local2770 * Math.cos(local2773)) * 10000) / 10000,
      Math.round((arg1273 + local2770 * Math.sin(local2773)) * 10000) / 10000,
    ]);
  }
  return local2771;
}
function fn117(arg1276, arg1277, arg1278 = []) {
  let local2774 = arg1276.doc.state,
    local2775 = (
      arg1277.type === "component"
        ? local2774.definitions[arg1277.componentId]
        : null
    )?.pegboard,
    local2776;
  if (local2775)
    local2776 = [
      [0, 0],
      [local2775.width, 0],
      [local2775.width, local2775.height],
      [0, local2775.height],
    ];
  else {
    if (arg1277.type === "panel" && Array.isArray(arg1277.size))
      local2776 = [
        [0, 0],
        [arg1277.size[0], 0],
        [arg1277.size[0], arg1277.size[1]],
        [0, arg1277.size[1]],
      ];
    else {
      if (
        arg1277.type === "face" &&
        Array.isArray(arg1277.polygon) &&
        arg1277.polygon.length >= 3
      )
        local2776 = arg1277.polygon;
      else return null;
    }
  }
  let local2777 = local2776.map((arg1279) => arg1279[0]),
    local2778 = local2776.map((arg1280) => arg1280[1]),
    local2779 = Math.min(...local2777),
    local2780 = Math.max(...local2777),
    local2781 = Math.min(...local2778),
    local2782 = Math.max(...local2778),
    local2783 = local2780 - local2779,
    local2784 = local2782 - local2781;
  if (local2783 <= 0.001 || local2784 <= 0.001) return null;
  let local2785 = [],
    local2786 = Array.isArray(arg1277.shaftMountHoles)
      ? arg1277.shaftMountHoles
      : [];
  for (let local2793 of arg1277.holes || []) {
    if (!Array.isArray(local2793) || local2793.length < 6) continue;
    let local2794 = 0,
      local2795 = 0,
      local2796 = 1 / 0,
      local2797 = -1 / 0,
      local2798 = 1 / 0,
      local2799 = -1 / 0;
    for (let local2803 of local2793)
      ((local2794 += local2803[0]),
        (local2795 += local2803[1]),
        local2803[0] < local2796 && (local2796 = local2803[0]),
        local2803[0] > local2797 && (local2797 = local2803[0]),
        local2803[1] < local2798 && (local2798 = local2803[1]),
        local2803[1] > local2799 && (local2799 = local2803[1]));
    let local2800 = local2794 / local2793.length,
      local2801 = local2795 / local2793.length,
      local2802 =
        local2786.find(
          (arg1281) =>
            Math.hypot(arg1281.x - local2800, arg1281.y - local2801) < 1.2,
        )?.diameter ??
        Math.round(((local2797 - local2796 + local2799 - local2798) / 2) * 10) /
          10;
    local2785.push({
      x: local2800,
      y: local2801,
      diameter: local2802,
      cut: true,
    });
  }
  for (let local2804 of arg1278)
    local2785.some(
      (arg1282) =>
        Math.hypot(arg1282.x - local2804.x, arg1282.y - local2804.y) < 1,
    ) ||
      local2785.push({
        x: local2804.x,
        y: local2804.y,
        diameter: local2804.holeDiameter,
        cut: false,
      });
  if (!local2785.length) return null;
  local2785.sort(
    (arg1283, arg1284) => arg1283.x - arg1284.x || arg1283.y - arg1284.y,
  );
  let fn302 = (arg1285) =>
      numberValidation_formatMillimeterValue(Math.round(arg1285 * 10) / 10),
    local2787 = arg1277.boardSurface
      ? arg1277
      : arg1277.boardSegment
        ? local2774.entities.find(
            (arg1286) => arg1286.id === arg1277.boardSegment.designId,
          )
        : null,
    local2788 = arg1277.boardSegment?.rect ||
      local2787?.boardSurface?.segmentRect || [0, 0],
    local2789 =
      local2787 && !arg1277.locked
        ? local2774.entities.filter(
            (arg1287) =>
              !arg1287.locked &&
              arg1287.boardFastenerMount?.boardId === local2787.id &&
              arg1287.boardFastenerMount?.attachmentPartId === arg1277.id &&
              arg1287.boardFastenerMount?.kind === "acrylic-screw",
          )
        : [],
    local2790 = fn115(
      local2776,
      local2785,
      local2783,
      local2784,
      local2779,
      local2780,
      local2781,
      local2782,
      {
        large: false,
      },
    ),
    fn303 = () => {
      let local2805 = appLogger_m("div", {
          style:
            "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.55);display:flex;align-items:center;justify-content:center;padding:24px;",
          onclick: (arg1288) => {
            arg1288.target === local2805 && local2805.remove();
          },
        }),
        local2806 = appLogger_m("div", {
          style:
            "background:#ffffff;border-radius:10px;padding:16px;width:min(760px,94vw);box-shadow:0 20px 50px rgba(0,0,0,0.28);",
        }),
        local2807 = appLogger_m(
          "div",
          {
            style:
              "display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;",
          },
          appLogger_m("strong", {
            text:
              "板材开孔尺寸图（" +
              fn302(local2783) +
              " × " +
              fn302(local2784) +
              " mm）",
          }),
          appLogger_m("button", {
            type: "button",
            style:
              "height:28px;padding:0 12px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;cursor:pointer;",
            text: "关闭",
            onclick: () => local2805.remove(),
          }),
        );
      if (!local2789.length) {
        let local2818 = fn115(
          local2776,
          local2785,
          local2783,
          local2784,
          local2779,
          local2780,
          local2781,
          local2782,
          {
            large: true,
          },
        );
        (local2806.append(local2807, local2818),
          local2805.append(local2806),
          document.body.append(local2805));
        return;
      }
      let local2808 = [
          "下边（仅横向调节）",
          "右边（仅竖向调节）",
          "上边（仅横向调节）",
          "左边（仅竖向调节）",
        ],
        local2809 = local2785.map((arg1289, arg1290) => {
          let local2819 = local2789.find(
            (arg1291) =>
              Math.hypot(
                arg1291.boardFastenerMount.localPose.position[0] -
                  local2788[0] -
                  arg1289.x,
                arg1291.boardFastenerMount.localPose.position[1] -
                  local2788[1] -
                  arg1289.y,
              ) < 1.5,
          );
          return local2819
            ? {
                ...arg1289,
                id: local2819.id,
                edge: local2819.boardFastenerMount.edge,
                draggable: true,
                origX: arg1289.x,
                origY: arg1289.y,
              }
            : {
                ...arg1289,
                id: "fixed-" + arg1290,
                draggable: false,
              };
        }),
        local2810 = local2809.find((arg1292) => arg1292.draggable)?.id || null,
        local2811 = null,
        local2812 = false,
        local2813 = appLogger_m("div", {
          style: "user-select:none;touch-action:none;",
        }),
        local2814 = appLogger_m("div", {
          style:
            "display:flex;align-items:center;gap:10px;margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;flex-wrap:wrap;",
        }),
        local2815 = appLogger_m("span", {
          style: "font-size:12px;color:#334155;font-weight:600;",
        }),
        local2816 = appLogger_m("input", {
          type: "number",
          step: "0.5",
          style:
            "width:96px;height:30px;padding:0 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:12.5px;",
        }),
        local2817 = appLogger_m("button", {
          type: "button",
          style:
            "margin-left:auto;height:32px;padding:0 16px;border:1px solid #2563eb;border-radius:6px;background:#2563eb;color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",
          text: "应用孔位",
        });
      local2817.disabled = true;
      let fn304 = (arg1293, arg1294) => {
          let local2820 = Math.round(arg1294 * 2) / 2;
          return arg1293.edge % 2 === 0
            ? Math.max(local2779 + 10, Math.min(local2780 - 10, local2820))
            : Math.max(local2781 + 10, Math.min(local2782 - 10, local2820));
        },
        fn305 = () => {
          let local2821 = local2809.find(
            (arg1295) => arg1295.id === local2810 && arg1295.draggable,
          );
          if (!local2821) {
            ((local2815.textContent = "拖动任意孔沿铝型材槽微调位置"),
              (local2816.style.display = "none"));
            return;
          }
          local2816.style.display = "";
          let local2822 = local2821.edge % 2 === 0;
          ((local2815.textContent =
            local2808[local2821.edge] +
            " · " +
            (local2822 ? "距左边 mm" : "距下边 mm")),
            (local2816.value = fn302(
              local2822 ? local2821.x - local2779 : local2821.y - local2781,
            )),
            (local2817.disabled = !local2812));
        },
        fn306 = () => {
          let local2823 = [...local2809].sort(
              (arg1296, arg1297) =>
                arg1296.x - arg1297.x || arg1296.y - arg1297.y,
            ),
            local2824 = fn115(
              local2776,
              local2823,
              local2783,
              local2784,
              local2779,
              local2780,
              local2781,
              local2782,
              {
                large: true,
                activeHoleId: local2810,
              },
            );
          (local2813.replaceChildren(local2824), fn305());
        };
      (local2816.addEventListener("input", () => {
        let local2825 = local2809.find(
            (arg1298) => arg1298.id === local2810 && arg1298.draggable,
          ),
          local2826 = Number(local2816.value);
        !local2825 ||
          !Number.isFinite(local2826) ||
          (local2825.edge % 2 === 0
            ? (local2825.x = fn304(local2825, local2779 + local2826))
            : (local2825.y = fn304(local2825, local2781 + local2826)),
          (local2812 = true),
          fn306());
      }),
        local2813.addEventListener("pointerdown", (arg1299) => {
          let local2827 = arg1299.target?.getAttribute?.("data-hole-id");
          if (!local2827) return;
          let local2828 = local2809.find(
            (arg1300) => arg1300.id === local2827 && arg1300.draggable,
          );
          local2828 &&
            ((local2810 = local2828.id),
            (local2811 = local2828),
            local2813.setPointerCapture(arg1299.pointerId),
            fn306());
        }),
        local2813.addEventListener("pointermove", (arg1301) => {
          if (!local2811) return;
          let local2829 = local2813.querySelector("svg"),
            local2830 = local2829?._coords;
          if (!local2830) return;
          let local2831 = local2829.getBoundingClientRect(),
            local2832 =
              ((arg1301.clientX - local2831.left) / local2831.width) *
              local2830.vw,
            local2833 =
              ((arg1301.clientY - local2831.top) / local2831.height) *
              local2830.vh;
          if (local2811.edge % 2 === 0) {
            let local2834 = fn304(
              local2811,
              local2830.minX + (local2832 - local2830.ox) / local2830.sx,
            );
            local2834 !== local2811.x &&
              ((local2811.x = local2834), (local2812 = true), fn306());
          } else {
            let local2835 = fn304(
              local2811,
              local2830.minY +
                (local2830.oy + local2830.drawH - local2833) / local2830.sy,
            );
            local2835 !== local2811.y &&
              ((local2811.y = local2835), (local2812 = true), fn306());
          }
        }));
      let fn307 = () => {
        local2811 = null;
      };
      (local2813.addEventListener("pointerup", fn307),
        local2813.addEventListener("pointercancel", fn307),
        (local2817.onclick = () => {
          try {
            (arg1276.doc.transact("调整亚克力平铺孔位", (arg1302) => {
              let local2836 = arg1302.entities.find(
                  (arg1303) => arg1303.id === local2787.id,
                ),
                local2837 = arg1302.entities.find(
                  (arg1304) => arg1304.id === arg1277.id,
                );
              if (!local2836 || !local2837) throw Error("板件已不存在");
              let local2838 = materialCatalog_u(local2836);
              for (let local2845 of local2809) {
                if (!local2845.draggable) continue;
                let local2846 = arg1302.entities.find(
                  (arg1305) => arg1305.id === local2845.id,
                );
                if (!local2846?.boardFastenerMount?.localPose) continue;
                local2846.boardFastenerMount.localPose.position = [
                  Math.round((local2845.x + local2788[0]) * 10000) / 10000,
                  Math.round((local2845.y + local2788[1]) * 10000) / 10000,
                  local2846.boardFastenerMount.localPose.position[2] || 0,
                ];
                let local2847 = geometryCore_wb(
                  local2838,
                  local2846.boardFastenerMount.localPose,
                );
                ((local2846.position = local2847.position),
                  (local2846.quaternion = local2847.quaternion));
              }
              let local2839 = arg1302.entities.filter(
                  (arg1306) =>
                    arg1306.boardFastenerMount?.boardId === local2836.id &&
                    arg1306.boardFastenerMount?.kind === "acrylic-screw",
                ),
                local2840 = local2836.boardSurface.acrylicScrewHoles || [],
                fn308 = (arg1307) => {
                  if (!Array.isArray(arg1307) || arg1307.length < 6)
                    return false;
                  let local2848 = 0,
                    local2849 = 0;
                  for (let local2852 of arg1307)
                    ((local2848 += local2852[0]), (local2849 += local2852[1]));
                  let local2850 = local2848 / arg1307.length + local2788[0],
                    local2851 = local2849 / arg1307.length + local2788[1];
                  return local2840.some((arg1308) => {
                    let local2853 = 0,
                      local2854 = 0;
                    for (let local2855 of arg1308)
                      ((local2853 += local2855[0]),
                        (local2854 += local2855[1]));
                    return (
                      Math.hypot(
                        local2853 / arg1308.length - local2850,
                        local2854 / arg1308.length - local2851,
                      ) < 1.5
                    );
                  });
                },
                local2841 = local2839.filter(
                  (arg1309) =>
                    arg1309.boardFastenerMount.attachmentPartId ===
                    local2837.id,
                ),
                local2842 = (local2837.holes || []).filter(
                  (arg1310) => !fn308(arg1310),
                ),
                local2843 = local2841.map((arg1311) =>
                  fn116(
                    arg1311.boardFastenerMount.localPose.position[0] -
                      local2788[0],
                    arg1311.boardFastenerMount.localPose.position[1] -
                      local2788[1],
                    arg1311.boardFastenerMount.holeDiameterMm || 5.5,
                  ),
                );
              local2837.holes = [...local2842, ...local2843];
              let local2844 = local2839.map((arg1312) =>
                fn116(
                  arg1312.boardFastenerMount.localPose.position[0],
                  arg1312.boardFastenerMount.localPose.position[1],
                  arg1312.boardFastenerMount.holeDiameterMm || 5.5,
                ),
              );
              if (
                ((local2836.boardSurface.acrylicScrewHoles = local2844),
                local2836.boardSurface.sourceDesign)
              ) {
                let local2856 = (
                  local2836.boardSurface.sourceDesign.holes || []
                ).filter(
                  (arg1313) =>
                    !local2840.some(
                      (arg1314) =>
                        JSON.stringify(arg1314) === JSON.stringify(arg1313),
                    ),
                );
                local2836.boardSurface.sourceDesign.holes = [
                  ...local2856,
                  ...local2844,
                ];
              }
            }),
              local2805.remove(),
              arg1276.ui.message("已更新亚克力平铺孔位与对应螺丝/T型螺母位置"));
          } catch (local2857) {
            arg1276.ui.message(local2857.message, true);
          }
        }),
        local2814.append(local2815, local2816, local2817),
        local2806.append(local2807, local2813, local2814),
        local2805.append(local2806),
        document.body.append(local2805),
        fn306());
    },
    local2791 = appLogger_m(
      "div",
      {
        style:
          "margin-top:6px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;overflow:hidden;cursor:zoom-in;",
        title: local2789.length
          ? "点击放大并沿铝型材槽拖动调节孔位"
          : "点击放大查看开孔尺寸图",
        onclick: fn303,
      },
      local2790,
    );
  local2789.length &&
    local2791.append(
      appLogger_m("button", {
        type: "button",
        class: "wide",
        style:
          "margin:6px;width:calc(100% - 12px);border-color:#93c5fd;background:#eff6ff;color:#1d4ed8;",
        text: "调节孔位（沿铝型材槽）",
        onclick: (arg1315) => {
          (arg1315.stopPropagation(), fn303());
        },
      }),
    );
  let local2792 = local2785.map((arg1316, arg1317) =>
    appLogger_m(
      "div",
      {
        style:
          "display:flex;justify-content:space-between;font-size:11px;color:#334155;padding:2px 6px;border-top:1px solid #e2e8f0;background:#ffffff;",
      },
      appLogger_m("span", {
        text: "孔" + (arg1317 + 1) + " · Ø" + fn302(arg1316.diameter),
      }),
      appLogger_m("span", {
        text:
          "左 " +
          fn302(arg1316.x - local2779) +
          " · 下 " +
          fn302(arg1316.y - local2781) +
          " mm",
      }),
    ),
  );
  if (local2785.length >= 2) {
    let local2858 = Math.hypot(
      local2785[1].x - local2785[0].x,
      local2785[1].y - local2785[0].y,
    );
    local2792.push(
      appLogger_m(
        "div",
        {
          style:
            "display:flex;justify-content:space-between;font-size:11px;color:#1d4ed8;font-weight:600;padding:2px 6px;border-top:1px solid #e2e8f0;background:#eff6ff;",
        },
        appLogger_m("span", {
          text: "相邻孔距",
        }),
        appLogger_m("span", {
          text: fn302(local2858) + " mm",
        }),
      ),
    );
  }
  return (local2791.append(...local2792), local2791);
}
var value39 = null,
  value40 = {
    boards: false,
    faces: false,
  };
function fn118(arg1318, arg1319) {
  return arg1318.type === "dimension"
    ? null
    : arg1318.type === "panel" ||
        (arg1318.type === "face" &&
          (arg1318.boardSurface ||
            arg1318.boardSegment ||
            arg1318.boardMount ||
            arg1318.productionRole === "board")) ||
        (arg1318.type === "component" &&
          arg1319[arg1318.componentId]?.kind === "board")
      ? "boards"
      : arg1318.type === "face"
        ? "faces"
        : arg1318.type === "component" &&
            arg1319[arg1318.componentId]?.kind !== "profile"
          ? null
          : "main";
}
function fn119(arg1320, arg1321) {
  if (String(arg1321).trim() === "") throw Error("请输入型材长度");
  let local2859 = arg1320.doc.state,
    local2860 = local2859.entities.filter(
      (arg1322) =>
        arg1320.doc.selection.has(arg1322.id) &&
        arg1322.type === "component" &&
        local2859.definitions[arg1322.componentId]?.kind === "profile",
    );
  if (local2860.length < 2) throw Error("请至少选择两根型材");
  let local2861 = local2860.filter((arg1323) => !arg1323.locked),
    local2862 = local2860.length - local2861.length,
    local2863 = new Map(
      local2861.map((arg1324) => [
        arg1324.id,
        numberValidation_parseLengthMm(arg1321, {
          max: Math.min(
            local2859.definitions[arg1324.componentId].maxLength || 1000000,
            1000000,
          ),
        }),
      ]),
    );
  return (
    local2861.length &&
      (arg1320.input.activate("select"),
      arg1320.doc.transactEntities("批量修改型材长度", (arg1325) => {
        for (let local2864 of arg1325.entities)
          local2863.has(local2864.id) &&
            (local2864.length = local2863.get(local2864.id));
      })),
    {
      updated: local2861.length,
      skipped: local2862,
      length: local2861.length ? local2863.get(local2861[0].id) : null,
    }
  );
}
function fn120(arg1326) {
  let local2865 = arg1326.doc.state.entities,
    local2866 = local2865.filter((arg1327) =>
      arg1326.doc.selection.has(arg1327.id),
    );
  (arg1326.boardMode?.active ||
    (arg1326.viewport.dimensions.boardPreview = null),
    (document.querySelector("#part-count").textContent =
      local2865.length + " 个对象"));
  let local2867 = document.querySelector("#project-title");
  ((local2867.textContent =
    arg1326.doc.state.name +
    (arg1326.projectExtension || ".YJL") +
    (arg1326.doc.dirty ? " *" : "")),
    (document.title =
      (document.querySelector("#recent-projects")
        ? "最近工程"
        : document.querySelector("#recent-boot")
          ? document.documentElement.classList.contains("opening-project")
            ? "正在打开工程"
            : "最近工程"
          : local2867.textContent) +
      " · " +
      (document.documentElement.dataset.workbenchTitle || "峻晨木业Studio")),
    (document.querySelector("#empty-help").hidden = local2865.length > 0));
  let local2868 = document.querySelector("#inspector"),
    local2869 = [...arg1326.doc.selection].join("\0"),
    local2870 =
      value39 &&
      local2868.contains(value39) &&
      local2868.dataset.selectionKey === local2869;
  local2870 ||
    (local2868.replaceChildren(), (local2868.dataset.selectionKey = local2869));
  let local2871 =
    !arg1326.docks?.state.props?.closed &&
    !arg1326.docks?.state.props?.collapsed;
  if ((local2871 || fn97(arg1326), local2871 && !local2870)) {
    (local2866.length !== 1 ||
      arg1326.doc.state.definitions[local2866[0]?.componentId]?.kind !==
        "profile") &&
      fn97(arg1326);
    let fn310 = (arg1328, arg1329) => {
      try {
        (arg1326.input.activate("select"),
          arg1326.doc.transactEntities(arg1328, (arg1330) => {
            for (let local2879 of arg1330.entities.filter((arg1331) =>
              arg1326.doc.selection.has(arg1331.id),
            ))
              arg1329(local2879);
          }));
      } catch (local2880) {
        (arg1326.ui.message(local2880.message, true), fn120(arg1326));
      }
    };
    if (!local2866.length)
      local2868.append(
        appLogger_m("p", {
          class: "muted",
          text: "选择对象查看尺寸、位置和旋转。",
        }),
      );
    else {
      if (local2866.length === 1) {
        let local2881 = local2866[0],
          local2882 = arg1326.doc.state.definitions[local2881.componentId];
        (local2868.append(
          appLogger_m("div", {
            class: "prop-name",
            text: geometryCore_a(local2881),
          }),
        ),
          local2882 &&
            local2868.append(
              appLogger_m("div", {
                class: "muted",
                text: [
                  local2882.sku,
                  local2882.groupName || (local2882.reusable ? "自建组件" : ""),
                ]
                  .filter(Boolean)
                  .join(" · "),
              }),
            ),
          local2882?.doorSpec?.version === 2 &&
            local2881.mount?.leafCount === 1 &&
            projectContainer_a(arg1326.doc.state, local2881).installed &&
            arg1326.host.commands.has("frame.column-height") &&
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                "data-cabinet-column-height": "",
                text: "修改此列高度",
                onclick: () =>
                  arg1326.command("frame.column-height", {
                    entityId: local2881.id,
                  }),
              }),
            ));
        let local2883 = fn111(arg1326, local2881, appLogger_m);
        if (
          (local2883 && local2868.append(local2883),
          local2882?.lightChannelSpec)
        ) {
          let local2884 = local2882.lightChannelSpec,
            fn312 = (arg1332, arg1333) => {
              try {
                let local2888 =
                  lightChannelSpecs_buildLightChannelDeviceProfile({
                    ...local2884,
                    ...arg1332,
                  });
                arg1326.doc.transact(arg1333 || "调整灯带光效", (arg1334) => {
                  let local2889 = arg1334.entities.find(
                    (arg1335) => arg1335.id === local2881.id,
                  );
                  if (!local2889 || local2889.locked)
                    throw Error("灯槽已锁定或不存在");
                  ((arg1334.definitions[local2888.id] = local2888),
                    (local2889.componentId = local2888.id),
                    (local2889.name = local2888.name));
                });
              } catch (local2890) {
                arg1326.ui.message(local2890.message, true);
              }
            };
          local2868.append(
            appLogger_m("p", {
              class: "board-surface-note",
              text:
                "嵌入式灯槽 " +
                local2884.grooveWidthMm +
                "×" +
                local2884.grooveDepthMm +
                " mm · 长 " +
                Math.round(local2884.lengthMm) +
                " mm · " +
                (local2884.housingColor === "silver"
                  ? "银色铝槽"
                  : "雅黑铝槽") +
                " · " +
                (local2884.enabled !== false
                  ? "亮灯 " +
                    local2884.colorTemp +
                    " (" +
                    local2884.brightness +
                    "%)"
                  : "已关灯"),
            }),
          );
          let local2885 = appLogger_m(
            "select",
            {
              "aria-label": "灯带色温",
            },
            ...lightChannelSpecs_LIGHT_COLOR_PRESETS.map((arg1336) =>
              appLogger_m("option", {
                value: arg1336.id,
                text: arg1336.label,
              }),
            ),
          );
          ((local2885.value = local2884.colorTemp || "4000K"),
            (local2885.onchange = () =>
              fn312(
                {
                  colorTemp: local2885.value,
                },
                "调整灯带色温",
              )));
          let local2886 = appLogger_m("input", {
              type: "color",
              value: local2884.colorHex || "#fff0d6",
              onchange: () =>
                fn312(
                  {
                    colorTemp: "custom",
                    colorHex: local2886.value,
                  },
                  "自定义灯带颜色",
                ),
            }),
            local2887 = appLogger_m("input", {
              type: "range",
              min: "10",
              max: "100",
              step: "5",
              value: String(local2884.brightness ?? 85),
              onchange: () =>
                fn312(
                  {
                    brightness: Number(local2887.value),
                  },
                  "调整灯带亮度",
                ),
            });
          local2868.append(
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "色温 / 光色",
              }),
              local2885,
            ),
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "自定义 RGB",
              }),
              local2886,
            ),
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "亮度 (" + (local2884.brightness ?? 85) + "%)",
              }),
              local2887,
            ),
            appLogger_m("button", {
              class: "wide",
              text: local2884.enabled !== false ? "关闭灯光" : "开启灯光",
              onclick: () =>
                fn312(
                  {
                    enabled: local2884.enabled === false,
                  },
                  local2884.enabled !== false ? "关闭灯带" : "开启灯带",
                ),
            }),
            appLogger_m("button", {
              class: "wide",
              text:
                local2884.housingColor === "silver"
                  ? "切换为雅黑铝槽"
                  : "切换为银色铝槽",
              onclick: () =>
                fn312(
                  {
                    housingColor:
                      local2884.housingColor === "silver" ? "black" : "silver",
                  },
                  "切换灯槽颜色",
                ),
            }),
          );
        }
        if (local2882?.textSpec) {
          let local2891 = local2882.textSpec,
            local2892 = textGeometry_resolveTextFontPreset(local2891.fontId),
            local2893 = local2882.bounds?.size || [0, 0, 0];
          (local2868.append(
            appLogger_m("p", {
              class: "board-surface-note",
              text:
                local2892.name +
                "（" +
                local2892.license +
                "） · 字高 " +
                local2891.sizeMm +
                " mm · 厚 " +
                local2891.depthMm +
                " mm · 倒角 " +
                local2891.bevelMm +
                " mm · " +
                (local2891.orientation === "flat" ? "平放" : "立放"),
            }),
          ),
            local2868.append(
              appLogger_m("p", {
                class: "muted",
                text:
                  "外包尺寸：" +
                  local2893.map((arg1337) => Math.round(arg1337)).join(" × ") +
                  " mm · 支持直接用材质面板或油漆桶(G)赋予木纹/亚克力/金属/色卡材质",
              }),
            ),
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                "data-text3d-edit": "",
                text: "编辑 3D 文字内容 / 字体 / 尺寸…",
                onclick: () =>
                  arg1326.command("text3d.create", {
                    entity: local2881,
                  }),
              }),
            ),
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                "data-text3d-flip": "",
                text:
                  local2891.orientation === "flat"
                    ? "一键改为立放（广告牌正面）"
                    : "一键改为平放（桌面/顶面）",
                onclick: async () => {
                  try {
                    let local2894 = {
                        ...local2891,
                        orientation:
                          local2891.orientation === "flat"
                            ? "standing"
                            : "flat",
                      },
                      local2895 =
                        await textGeometry_buildText3DGeometry(local2894);
                    (arg1326.doc.transact("切换 3D 文字朝向", (arg1338) => {
                      let local2896 = arg1338.entities.find(
                        (arg1339) => arg1339.id === local2881.id,
                      );
                      if (!local2896 || local2896.locked)
                        throw Error("3D 文字已锁定或不存在");
                      ((arg1338.definitions[local2895.id] = local2895),
                        (local2896.componentId = local2895.id));
                    }),
                      arg1326.ui.message(
                        local2894.orientation === "flat"
                          ? "已切换为平放"
                          : "已切换为立放",
                      ));
                  } catch (local2897) {
                    arg1326.ui.message(local2897.message, true);
                  }
                },
              }),
            ),
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                "data-text3d-material": "",
                text: "打开材质面板赋予材质 / 颜色",
                onclick: () => arg1326.command("material.panel"),
              }),
            ));
        }
        if (local2882?.doorSpec) {
          let local2898 = projectContainer_a(arg1326.doc.state, local2881),
            local2899 = local2882.doorSpec,
            local2900 = appLogger_m("button", {
              class: "wide",
              "data-door-toggle": "",
              text: "预览开合",
              onclick: () => arg1326.viewport.toggleDoor(local2881.id),
            }),
            local2901 = local2899.kind !== "wood",
            local2902 = !local2901 && !local2898.installed,
            local2903 = local2898.installed
              ? local2899.version === 2
                ? " · 已绑定门洞"
                : " · 已绑定两根前立柱"
              : local2901
                ? ""
                : " · " + local2898.reason;
          if (
            (local2868.append(
              appLogger_m("p", {
                class: local2902
                  ? "board-surface-status error"
                  : "board-surface-note",
                text:
                  (local2899.kind === "wood"
                    ? "海洋板"
                    : "铝框 " + local2899.series) +
                  "门 · " +
                  ({
                    left: "左开",
                    right: "右开",
                    bottom: "下翻",
                    top: "上翻",
                  }[local2899.hingeSide] || "左开") +
                  " · " +
                  (local2899.version === 2 ? "门板" : "开口") +
                  " " +
                  (local2899.version === 2
                    ? local2899.leafWidth
                    : local2899.openingWidth) +
                  " × " +
                  (local2899.version === 2
                    ? local2899.leafHeight
                    : local2899.openingHeight) +
                  " mm" +
                  local2903,
              }),
              local2900,
            ),
            local2899.kind === "wood")
          ) {
            let local2904 = hardwareCatalog_f(local2882),
              local2905 =
                hardwareCatalog_g(arg1326.doc.state, local2881.id)
                  ?.doorHandleMount || null,
              local2906 = local2905?.styleId || "none",
              local2907 = local2905?.color || "silver",
              local2908 = hardwareCatalog_h(local2904, local2899.hingeSide),
              local2909 = local2905?.orientation || local2908.orientation,
              local2910 = hardwareCatalog_a[local2906] || null,
              local2911 = appLogger_m("select", {
                "aria-label": "拉手孔距",
                "data-door-handle-pitch": "",
              });
            for (let local2923 of local2910?.pitches || [224])
              local2911.append(
                appLogger_m("option", {
                  value: String(local2923),
                  text: local2923 + " mm",
                }),
              );
            (local2905?.holePitchMm &&
              (local2911.value = String(local2905.holePitchMm)),
              (local2911.disabled =
                local2881.locked ||
                !local2910 ||
                local2910.pitches.length <= 1));
            let local2912 = appLogger_m(
              "select",
              {
                "aria-label": "安装方向",
                "data-door-handle-orient": "",
              },
              appLogger_m("option", {
                value: "vertical",
                text: "竖装",
              }),
              appLogger_m("option", {
                value: "horizontal",
                text: "横装",
              }),
            );
            ((local2912.value = local2909),
              (local2912.disabled =
                local2881.locked || !local2910 || local2910.holeCount <= 1));
            let local2913 = appLogger_m("input", {
                type: "number",
                step: "0.5",
                min: "12",
                max: local2904
                  ? String(Math.round(local2904.height - 12))
                  : "2500",
                value: numberValidation_formatMillimeterValue(
                  local2905?.topOffsetMm ?? local2908.topOffsetMm,
                ),
              }),
              local2914 = appLogger_m("input", {
                type: "number",
                step: "0.5",
                value: numberValidation_formatMillimeterValue(
                  local2905?.horizontalOffsetMm ?? local2908.horizontalOffsetMm,
                ),
              }),
              local2915 = appLogger_m("input", {
                type: "number",
                step: "0.5",
                min: "2",
                max: "20",
                value: numberValidation_formatMillimeterValue(
                  local2905?.holeDiameterMm ?? 5,
                ),
              });
            local2913.disabled =
              local2914.disabled =
              local2915.disabled =
                local2881.locked || !local2910;
            let fn313 = ({
              styleId: arg1340 = local2906,
              color: arg1341 = local2907,
              orientation: arg1342 = local2912.value,
              resetPitch: arg1343 = false,
            } = {}) => {
              let local2924 = hardwareCatalog_a[arg1340],
                local2925 =
                  arg1343 && local2924
                    ? local2924.defaultPitchMm
                    : Number(local2911.value || local2924?.defaultPitchMm || 0);
              try {
                (arg1326.input.activate("select"),
                  hardwareCatalog_j(arg1326.doc, local2881.id, {
                    styleId: arg1340,
                    color: arg1341,
                    orientation: arg1342,
                    holePitchMm: local2925,
                    topOffsetMm: local2905
                      ? Number(local2913.value)
                      : local2908.topOffsetMm,
                    horizontalOffsetMm: local2905
                      ? Number(local2914.value)
                      : local2908.horizontalOffsetMm,
                    holeDiameterMm: Number(local2915.value),
                  }));
              } catch (local2926) {
                (arg1326.ui.message(local2926.message, true), fn120(arg1326));
              }
            };
            ((local2911.onchange = () => fn313()),
              (local2912.onchange = () =>
                fn313({
                  orientation: local2912.value,
                })));
            for (let local2927 of [local2913, local2914, local2915])
              ((local2927.onchange = () => fn313()),
                (local2927.onkeydown = (arg1344) => {
                  arg1344.key === "Enter" &&
                    (arg1344.preventDefault(), fn313());
                }));
            let local2916 = appLogger_m("div", {
                style:
                  "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 8px;",
              }),
              local2917 = [
                {
                  id: "none",
                  name: "无拉手",
                  photo: null,
                },
                ...Object.values(hardwareCatalog_a).map((arg1345) => ({
                  id: arg1345.id,
                  name: arg1345.name.replace(/拉手$/, ""),
                  photo: arg1345.photo,
                })),
              ];
            for (let local2928 of local2917) {
              let local2929 = local2906 === local2928.id,
                local2930 = appLogger_m("button", {
                  type: "button",
                  "data-door-handle-card": local2928.id,
                  style:
                    "display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border-radius:6px;cursor:pointer;background:" +
                    (local2929 ? "#eff6ff" : "#ffffff") +
                    ";border:" +
                    (local2929 ? "2px solid #2563eb" : "1px solid #cbd5e1") +
                    ";color:#0f172a;text-align:center;",
                  onclick: () =>
                    fn313({
                      styleId: local2928.id,
                      color: local2907,
                      resetPitch: local2928.id !== local2906,
                    }),
                });
              ((local2930.disabled = local2881.locked),
                local2928.photo
                  ? local2930.append(
                      appLogger_m("img", {
                        src: local2928.photo,
                        alt: local2928.name,
                        style:
                          "width:100%;height:56px;object-fit:contain;border-radius:4px;background:#ffffff;display:block;",
                      }),
                    )
                  : local2930.append(
                      appLogger_m("div", {
                        style:
                          "width:100%;height:56px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#f8fafc;color:#94a3b8;font-size:18px;",
                        text: "—",
                      }),
                    ),
                local2930.append(
                  appLogger_m("span", {
                    style:
                      "font-size:11px;line-height:1.2;font-weight:" +
                      (local2929 ? "600" : "500") +
                      ";color:" +
                      (local2929 ? "#1d4ed8" : "#334155") +
                      ";",
                    text: local2928.name,
                  }),
                ),
                local2916.append(local2930));
            }
            if (
              (local2868.append(
                appLogger_m("div", {
                  style:
                    "font-size:12px;font-weight:600;color:#334155;margin-top:6px;",
                  text: "木门拉手",
                }),
                local2916,
              ),
              local2910)
            ) {
              let local2931 = appLogger_m("div", {
                style:
                  "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;",
              });
              for (let local2932 of Object.values(hardwareCatalog_b)) {
                let local2933 = local2907 === local2932.id,
                  local2934 = appLogger_m("button", {
                    type: "button",
                    "data-door-handle-color": local2932.id,
                    style:
                      "display:flex;align-items:center;justify-content:center;gap:6px;height:28px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:" +
                      (local2933 ? "600" : "500") +
                      ";background:" +
                      (local2933 ? "#eff6ff" : "#ffffff") +
                      ";border:" +
                      (local2933
                        ? "1.5px solid #2563eb"
                        : "1px solid #cbd5e1") +
                      ";color:" +
                      (local2933 ? "#1d4ed8" : "#1e293b") +
                      ";",
                    onclick: () =>
                      fn313({
                        styleId: local2906,
                        color: local2932.id,
                      }),
                  });
                ((local2934.disabled = local2881.locked),
                  local2934.append(
                    appLogger_m("span", {
                      style:
                        "width:12px;height:12px;border-radius:50%;background:" +
                        local2932.swatch +
                        ";border:1px solid #94a3b8;display:inline-block;",
                    }),
                    appLogger_m("span", {
                      text: local2932.label,
                    }),
                  ),
                  local2931.append(local2934));
              }
              (local2868.append(local2931),
                local2910.holeCount > 1 &&
                  local2868.append(
                    appLogger_m(
                      "label",
                      {
                        class: "property-row",
                      },
                      appLogger_m("span", {
                        text: "安装方向",
                      }),
                      local2912,
                    ),
                  ),
                local2910.pitches.length > 1 &&
                  local2868.append(
                    appLogger_m(
                      "label",
                      {
                        class: "property-row",
                      },
                      appLogger_m("span", {
                        text: "拉手孔距",
                      }),
                      local2911,
                    ),
                  ),
                local2868.append(
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "距顶边距 mm",
                    }),
                    local2913,
                  ),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "水平偏移 mm",
                    }),
                    local2914,
                  ),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "打孔直径 mm",
                    }),
                    local2915,
                  ),
                ));
            }
            let local2918 = local2881.woodDoorHinges || null,
              local2919 =
                local2881.mount?.mounts?.[local2899.hingeSide || "left"] ||
                "half",
              local2920 = appLogger_m(
                "select",
                {
                  "aria-label": "20型材木门铰链类型",
                },
                appLogger_m("option", {
                  value: "full",
                  text: "直弯 · 全盖（无需转接片）",
                }),
                appLogger_m("option", {
                  value: "half",
                  text: "中弯 · 半盖（无需转接片）",
                }),
                appLogger_m("option", {
                  value: "inset",
                  text: "大弯 · 内嵌（含60×39×19转接片）",
                }),
              );
            local2920.value =
              local2918?.bend ||
              (["full", "half", "inset"].includes(local2919)
                ? local2919
                : "half");
            let local2921 = appLogger_m("input", {
                type: "number",
                min: "0",
                max: "12",
                step: "1",
                "aria-label": "木门铰链套数",
                value: String(
                  local2918?.count ??
                    geometryCore_$(
                      local2899.version === 2
                        ? local2899.leafHeight
                        : local2899.openingHeight,
                    ),
                ),
              }),
              local2922 = appLogger_m("button", {
                type: "button",
                class: "wide",
                text: local2918
                  ? "更新木门铰链（当前 " + local2918.count + " 套）"
                  : "添加 20型材不锈钢木门铰链",
                onclick: () => {
                  try {
                    arg1326.doc.transact("配置木门20型材铰链", (arg1346) => {
                      let local2936 = arg1346.entities.find(
                        (arg1347) => arg1347.id === local2881.id,
                      );
                      if (!local2936 || local2936.locked)
                        throw Error("门体已锁定");
                      geometryCore__(arg1346, local2936, {
                        count: Number(local2921.value),
                        bend: local2920.value,
                      });
                    });
                    let local2935 =
                      {
                        full: "直弯（全盖）",
                        half: "中弯（半盖）",
                        inset: "大弯（内嵌+转接片）",
                      }[local2920.value] || local2920.value;
                    arg1326.ui.message(
                      Number(local2921.value) > 0
                        ? "已配置 " +
                            local2921.value +
                            " 套 20型材" +
                            local2935 +
                            "铰链并自动开 Ø35×11.5 mm 铰杯孔"
                        : "已移除木门铰链及铰杯孔",
                    );
                  } catch (local2937) {
                    arg1326.ui.message(local2937.message, true);
                  }
                },
              });
            if (
              ((local2922.disabled = local2881.locked),
              local2868.append(
                appLogger_m("div", {
                  style:
                    "font-size:12px;font-weight:600;color:#334155;margin-top:8px;",
                  text: "20型材不锈钢木门铰链（含 Ø35 铰杯孔）",
                }),
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "铰链弯型",
                  }),
                  local2920,
                ),
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "铰链套数",
                  }),
                  local2921,
                ),
                local2922,
              ),
              local2918 &&
                local2868.append(
                  appLogger_m("p", {
                    class: "muted",
                    text:
                      "已开 " +
                      local2918.count +
                      " 个 Ø35×11.5 mm 背面铰杯孔（孔心距边 22.5 mm，螺丝孔距 48 mm），已同步至板件 CAD 图纸。",
                  }),
                ),
              local2904 && (local2905 || local2918))
            ) {
              let local2938 = local2905
                  ? hardwareCatalog_i(local2904, local2905).map((arg1348) => ({
                      ...arg1348,
                      cut: true,
                    }))
                  : [],
                local2939 = geometryCore_Y(local2881, local2882).map(
                  (arg1349) => ({
                    cx: arg1349.cx,
                    cy: arg1349.cy,
                    diameter: arg1349.diameter,
                    cut: true,
                  }),
                ),
                local2940 = [...local2938, ...local2939];
              if (local2940.length) {
                let local2941 = [
                    [0, 0],
                    [local2904.width, 0],
                    [local2904.width, local2904.height],
                    [0, local2904.height],
                  ],
                  local2942 = fn115(
                    local2941,
                    local2940,
                    local2904.width,
                    local2904.height,
                    0,
                    local2904.width,
                    0,
                    local2904.height,
                    {
                      large: false,
                    },
                  );
                local2868.append(
                  appLogger_m(
                    "div",
                    {
                      style:
                        "margin-top:6px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;overflow:hidden;",
                    },
                    local2942,
                  ),
                );
              }
            }
          } else {
            if (local2899.kind === "aluminum") {
              let local2943 = arg1326.doc.state.entities.filter(
                  (arg1350) => arg1350.doorHingeMount?.doorId === local2881.id,
                ),
                local2944 = arg1326.doc.state.entities.filter(
                  (arg1351) => arg1351.doorLatchMount?.doorId === local2881.id,
                ),
                local2945 = appLogger_m("input", {
                  type: "number",
                  min: "0",
                  max: "12",
                  step: "1",
                  "aria-label": "铝合页数量",
                  value: String(
                    local2943[0]?.doorHingeMount?.count ??
                      geometryCore_$(
                        local2899.version === 2
                          ? local2899.leafHeight
                          : local2899.openingHeight,
                      ),
                  ),
                }),
                local2946 = appLogger_m(
                  "select",
                  {
                    "aria-label": "铝合页颜色",
                  },
                  appLogger_m("option", {
                    value: "silver",
                    text: "银色",
                  }),
                  appLogger_m("option", {
                    value: "black",
                    text: "黑色",
                  }),
                );
              local2946.value = local2943[0]?.doorHingeMount?.color || "silver";
              let local2947 = appLogger_m("button", {
                type: "button",
                class: "wide",
                text: local2943.length
                  ? "更新 " +
                    local2899.series +
                    " 铝合页（当前 " +
                    local2943.length +
                    " 个）"
                  : "添加 " + local2899.series + " 铝合页",
                onclick: () => {
                  try {
                    (arg1326.doc.transact("配置铝框门合页", (arg1352) => {
                      let local2952 = arg1352.entities.find(
                        (arg1353) => arg1353.id === local2881.id,
                      );
                      if (!local2952 || local2952.locked)
                        throw Error("门体已锁定");
                      geometryCore_ba(arg1352, local2952, {
                        count: Number(local2945.value),
                        color: local2946.value,
                      });
                    }),
                      arg1326.ui.message(
                        "已为铝框门安装 " +
                          local2945.value +
                          " 个 " +
                          local2899.series +
                          " 铝合页",
                      ));
                  } catch (local2953) {
                    arg1326.ui.message(local2953.message, true);
                  }
                },
              });
              ((local2947.disabled = local2881.locked),
                local2868.append(
                  appLogger_m("div", {
                    style:
                      "font-size:12px;font-weight:600;color:#334155;margin-top:8px;",
                    text: local2899.series + " 铝合页（参数化）",
                  }),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "合页数量",
                    }),
                    local2945,
                  ),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "合页颜色",
                    }),
                    local2946,
                  ),
                  local2947,
                ));
              let local2948 = appLogger_m("input", {
                  type: "number",
                  min: "0",
                  max: "8",
                  step: "1",
                  "aria-label": "飞机插销数量",
                  value: String(local2944.length || 1),
                }),
                local2949 = appLogger_m(
                  "select",
                  {
                    "aria-label": "飞机插销位置",
                  },
                  appLogger_m("option", {
                    value: "center",
                    text: "开合侧 · 居中（单个）",
                  }),
                  appLogger_m("option", {
                    value: "top",
                    text: "开合侧 · 靠上（单个）",
                  }),
                  appLogger_m("option", {
                    value: "bottom",
                    text: "开合侧 · 靠下（单个）",
                  }),
                );
              local2949.value = ["center", "top", "bottom"].includes(
                local2944[0]?.doorLatchMount?.placement,
              )
                ? local2944[0].doorLatchMount.placement
                : "center";
              let local2950 = appLogger_m(
                "select",
                {
                  "aria-label": "飞机插销颜色",
                },
                appLogger_m("option", {
                  value: "silver",
                  text: "银色",
                }),
                appLogger_m("option", {
                  value: "black",
                  text: "黑色",
                }),
                appLogger_m("option", {
                  value: "white",
                  text: "白色",
                }),
              );
              local2950.value = local2944[0]?.doorLatchMount?.color || "silver";
              let local2951 = appLogger_m("button", {
                type: "button",
                class: "wide",
                text: local2944.length
                  ? "更新飞机插销（当前 " + local2944.length + " 个）"
                  : "一键添加飞机插销",
                onclick: () => {
                  try {
                    let local2954 = Math.max(
                      0,
                      Math.min(8, Math.round(Number(local2948.value) || 0)),
                    );
                    (arg1326.doc.transact("配置飞机插销", (arg1354) => {
                      let local2955 = arg1354.entities.find(
                        (arg1355) => arg1355.id === local2881.id,
                      );
                      if (!local2955 || local2955.locked)
                        throw Error("门体已锁定");
                      geometryCore_da(arg1354, local2955, {
                        count: local2954,
                        placement: local2949.value,
                        color: local2950.value,
                      });
                    }),
                      arg1326.ui.message(
                        local2954 > 0
                          ? "已为铝框门安装 " +
                              local2954 +
                              " 个飞机插销" +
                              (local2954 >= 2 ? "（沿开合侧均匀排布）" : "")
                          : "已移除门上飞机插销",
                      ));
                  } catch (local2956) {
                    arg1326.ui.message(local2956.message, true);
                  }
                },
              });
              if (
                ((local2951.disabled = local2881.locked),
                local2868.append(
                  appLogger_m("div", {
                    style:
                      "font-size:12px;font-weight:600;color:#334155;margin-top:10px;",
                    text: "铝合金飞机插销（支持多个）",
                  }),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "插销数量",
                    }),
                    local2948,
                  ),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "单个位置",
                    }),
                    local2949,
                  ),
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "插销颜色",
                    }),
                    local2950,
                  ),
                  local2951,
                ),
                local2944.length)
              ) {
                let local2957 = appLogger_m("button", {
                  type: "button",
                  class: "wide",
                  text: "移除飞机插销",
                  onclick: () => {
                    (arg1326.doc.transact("移除飞机插销", (arg1356) => {
                      arg1356.entities = arg1356.entities.filter(
                        (arg1357) =>
                          arg1357.doorLatchMount?.doorId !== local2881.id,
                      );
                    }),
                      arg1326.ui.message("已移除门上飞机插销"));
                  },
                });
                ((local2957.disabled = local2881.locked),
                  local2868.append(local2957));
              }
            }
          }
        }
        if (local2882?.drawerSpec?.kind === "aluminum-acrylic") {
          let local2958 = geometryCore_Qb(arg1326.doc.state, local2881);
          (local2868.append(
            appLogger_m("p", {
              class: local2958.installed
                ? "board-surface-note"
                : "board-surface-status error",
              text: local2958.installed
                ? "已绑定两根真实 " +
                  local2882.drawerSpec.mountProfileSize +
                  local2882.drawerSpec.mountProfileSize +
                  " 侧纵梁 · 宿主几何有效"
                : "未固定到柜体：" + local2958.reason,
            }),
          ),
            local2958.installed &&
              local2868.append(
                appLogger_m("p", {
                  class: "muted",
                  text: local2958.status,
                }),
              ),
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                "data-drawer-rebind": "",
                text: local2958.installed
                  ? "重新选择侧纵梁"
                  : "选择侧纵梁并绑定安装",
                onclick: async () => {
                  try {
                    let { rebindDrawer: local2960 } =
                      await import("./modules/ui/drawer-dialog.js");
                    local2960(arg1326, local2881);
                  } catch (local2961) {
                    arg1326.ui.message(local2961.message, true);
                  }
                },
              }),
            ),
            local2882.drawerSpec.version === 4 &&
              local2868.append(
                appLogger_m("button", {
                  class: "wide",
                  "data-drawer-front-edit": "",
                  text: "修改独立抽面宽高 / 四边伸出",
                  onclick: async () => {
                    try {
                      let { editDrawerFront: local2962 } =
                        await import("./modules/ui/drawer-dialog.js");
                      local2962(arg1326, local2881);
                    } catch (local2963) {
                      arg1326.ui.message(local2963.message, true);
                    }
                  },
                }),
              ),
            local2882.drawerSpec.version >= 3 &&
              local2868.append(
                appLogger_m("button", {
                  class: "wide",
                  "data-drawer-support-count": "",
                  text: "修改层板托数量",
                  onclick: async () => {
                    try {
                      let { editDrawerSupportCount: local2964 } =
                        await import("./modules/ui/drawer-dialog.js");
                      await local2964(arg1326, local2881);
                    } catch (local2965) {
                      arg1326.ui.message(local2965.message, true);
                    }
                  },
                }),
              ));
          let local2959 = fn112(arg1326, local2881, local2882, appLogger_m);
          local2959 && local2868.append(local2959);
        }
        if (
          local2882?.drawerSpec?.kind === "wood" &&
          local2882.drawerSpec.version >= 4
        ) {
          let local2966 = local2882.drawerSpec,
            local2967 = Number(
              local2966.boardThickness ??
                local2882.woodSpec?.boardThickness ??
                18,
            ),
            local2968 = Number.isFinite(local2966.boxMarginTop)
              ? local2966.boxMarginTop
              : 10,
            local2969 = Number.isFinite(local2966.boxMarginBottom)
              ? local2966.boxMarginBottom
              : 10,
            fn314 = (arg1358, arg1359) => {
              try {
                (arg1326.input.activate("select"),
                  arg1326.doc.transact(arg1359, (arg1360) => {
                    let local2970 = arg1360.entities.find(
                      (arg1361) => arg1361.id === local2881.id,
                    );
                    if (!local2970 || local2970.locked)
                      throw Error("对象已锁定");
                    let local2971 = {
                        ...arg1360.definitions[local2970.componentId]
                          .drawerSpec,
                        ...arg1358,
                      },
                      local2972 = geometryCore_M(local2971),
                      local2973 = Object.values(local2972.definitions)[0];
                    ((arg1360.definitions[local2973.id] = local2973),
                      (local2970.componentId = local2973.id),
                      (local2970.name = local2973.name));
                  }));
              } catch (local2974) {
                (arg1326.ui.message(local2974.message, true), fn120(arg1326));
              }
            };
          for (let [local2975, local2976, local2977, local2978, local2979] of [
            ["海洋板厚度 mm", "boardThickness", local2967, 9, 36],
            ["抽面高出侧板 mm", "boxMarginTop", local2968, 0, 120],
            ["底板距下沿 mm", "boxMarginBottom", local2969, 0, 120],
          ]) {
            let local2980 = appLogger_m("input", {
              type: "number",
              step: "0.5",
              min: String(local2978),
              max: String(local2979),
              value: numberValidation_formatMillimeterValue(local2977),
            });
            local2980.disabled = local2881.locked;
            let fn315 = () => {
              let local2981 =
                Math.round(
                  Math.max(
                    local2978,
                    Math.min(local2979, Number(local2980.value) || 0),
                  ) * 2,
                ) / 2;
              local2981 !== local2977 &&
                fn314(
                  {
                    [local2976]: local2981,
                  },
                  "修改" + local2975,
                );
            };
            ((local2980.onchange = fn315),
              (local2980.onkeydown = (arg1362) => {
                arg1362.key === "Enter" && (arg1362.preventDefault(), fn315());
              }),
              local2868.append(
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: local2975,
                  }),
                  local2980,
                ),
              ));
          }
        }
        if (
          local2882?.drawerSpec?.kind === "wood" ||
          local2882?.drawerSpec?.kind === "aluminum-acrylic"
        ) {
          let local2982 = local2882.drawerSpec.kind === "aluminum-acrylic",
            local2983 = local2982 ? null : hardwareCatalog_c(local2882),
            local2984 =
              hardwareCatalog_d(arg1326.doc.state, local2881.id)
                ?.drawerHandleMount || null,
            local2985 = local2984?.styleId || "none",
            local2986 = local2984?.color || "silver",
            local2987 = hardwareCatalog_a[local2985] || null,
            local2988 = appLogger_m("select", {
              "aria-label": "拉手孔距",
              "data-drawer-handle-pitch": "",
            });
          for (let local2996 of local2987?.pitches || [224])
            local2988.append(
              appLogger_m("option", {
                value: String(local2996),
                text: local2996 + " mm",
              }),
            );
          (local2984?.holePitchMm &&
            (local2988.value = String(local2984.holePitchMm)),
            (local2988.disabled =
              local2881.locked || !local2987 || local2987.pitches.length <= 1));
          let local2989 = local2982
              ? 10
              : local2983
                ? Math.round((local2983.height / 2) * 2) / 2
                : 60,
            local2990 = appLogger_m("input", {
              type: "number",
              step: "0.5",
              min: local2982 ? "8" : "12",
              max: local2983
                ? String(Math.round(local2983.height - 12))
                : "500",
              value: numberValidation_formatMillimeterValue(
                local2984?.topOffsetMm ?? local2989,
              ),
            }),
            local2991 = appLogger_m("input", {
              type: "number",
              step: "0.5",
              value: numberValidation_formatMillimeterValue(
                local2984?.horizontalOffsetMm ?? 0,
              ),
            }),
            local2992 = appLogger_m("input", {
              type: "number",
              step: "0.5",
              min: "2",
              max: "20",
              value: numberValidation_formatMillimeterValue(
                local2984?.holeDiameterMm ?? 5,
              ),
            });
          local2990.disabled =
            local2991.disabled =
            local2992.disabled =
              local2881.locked || !local2987;
          let fn316 = ({
            styleId: arg1363 = local2985,
            color: arg1364 = local2986,
            resetPitch: arg1365 = false,
          } = {}) => {
            let local2997 = hardwareCatalog_a[arg1363],
              local2998 =
                arg1365 && local2997
                  ? local2997.defaultPitchMm
                  : Number(local2988.value || local2997?.defaultPitchMm || 0);
            try {
              (arg1326.input.activate("select"),
                hardwareCatalog_k(arg1326.doc, local2881.id, {
                  styleId: arg1363,
                  color: arg1364,
                  holePitchMm: local2998,
                  topOffsetMm: Number(local2990.value),
                  horizontalOffsetMm: Number(local2991.value),
                  holeDiameterMm: Number(local2992.value),
                }));
            } catch (local2999) {
              (arg1326.ui.message(local2999.message, true), fn120(arg1326));
            }
          };
          local2988.onchange = () => fn316();
          for (let local3000 of [local2990, local2991, local2992])
            ((local3000.onchange = () => fn316()),
              (local3000.onkeydown = (arg1366) => {
                arg1366.key === "Enter" && (arg1366.preventDefault(), fn316());
              }));
          let local2993 = appLogger_m("div", {
              style:
                "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 8px;",
            }),
            local2994 = local2982
              ? Object.values(hardwareCatalog_a).filter(
                  (arg1367) => arg1367.id === "plate_u_224",
                )
              : Object.values(hardwareCatalog_a),
            local2995 = [
              {
                id: "none",
                name: "无拉手",
                photo: null,
              },
              ...local2994.map((arg1368) => ({
                id: arg1368.id,
                name: arg1368.name.replace(/拉手$/, ""),
                photo: arg1368.photo,
              })),
            ];
          for (let local3001 of local2995) {
            let local3002 = local2985 === local3001.id,
              local3003 = appLogger_m("button", {
                type: "button",
                "data-drawer-handle-card": local3001.id,
                style:
                  "display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border-radius:6px;cursor:pointer;background:" +
                  (local3002 ? "#eff6ff" : "#ffffff") +
                  ";border:" +
                  (local3002 ? "2px solid #2563eb" : "1px solid #cbd5e1") +
                  ";color:#0f172a;text-align:center;",
                onclick: () =>
                  fn316({
                    styleId: local3001.id,
                    color: local2986,
                    resetPitch: local3001.id !== local2985,
                  }),
              });
            ((local3003.disabled = local2881.locked),
              local3001.photo
                ? local3003.append(
                    appLogger_m("img", {
                      src: local3001.photo,
                      alt: local3001.name,
                      style:
                        "width:100%;height:56px;object-fit:contain;border-radius:4px;background:#ffffff;display:block;",
                    }),
                  )
                : local3003.append(
                    appLogger_m("div", {
                      style:
                        "width:100%;height:56px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#f8fafc;color:#94a3b8;font-size:18px;",
                      text: "—",
                    }),
                  ),
              local3003.append(
                appLogger_m("span", {
                  style:
                    "font-size:11px;line-height:1.2;font-weight:" +
                    (local3002 ? "600" : "500") +
                    ";color:" +
                    (local3002 ? "#1d4ed8" : "#334155") +
                    ";",
                  text: local3001.name,
                }),
              ),
              local2993.append(local3003));
          }
          if (
            (local2868.append(
              appLogger_m("div", {
                style:
                  "font-size:12px;font-weight:600;color:#334155;margin-top:6px;",
                text: "抽屉拉手",
              }),
              local2993,
            ),
            local2987)
          ) {
            let local3004 = appLogger_m("div", {
              style:
                "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;",
            });
            for (let local3005 of Object.values(hardwareCatalog_b)) {
              let local3006 = local2986 === local3005.id,
                local3007 = appLogger_m("button", {
                  type: "button",
                  "data-drawer-handle-color": local3005.id,
                  style:
                    "display:flex;align-items:center;justify-content:center;gap:6px;height:28px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:" +
                    (local3006 ? "600" : "500") +
                    ";background:" +
                    (local3006 ? "#eff6ff" : "#ffffff") +
                    ";border:" +
                    (local3006 ? "1.5px solid #2563eb" : "1px solid #cbd5e1") +
                    ";color:" +
                    (local3006 ? "#1d4ed8" : "#1e293b") +
                    ";",
                  onclick: () =>
                    fn316({
                      styleId: local2985,
                      color: local3005.id,
                    }),
                });
              ((local3007.disabled = local2881.locked),
                local3007.append(
                  appLogger_m("span", {
                    style:
                      "width:12px;height:12px;border-radius:50%;background:" +
                      local3005.swatch +
                      ";border:1px solid #94a3b8;display:inline-block;",
                  }),
                  appLogger_m("span", {
                    text: local3005.label,
                  }),
                ),
                local3004.append(local3007));
            }
            if (
              (local2868.append(local3004),
              local2987.pitches.length > 1 &&
                local2868.append(
                  appLogger_m(
                    "label",
                    {
                      class: "property-row",
                    },
                    appLogger_m("span", {
                      text: "拉手孔距",
                    }),
                    local2988,
                  ),
                ),
              local2868.append(
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "距顶边距 mm",
                  }),
                  local2990,
                ),
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "水平偏移 mm",
                  }),
                  local2991,
                ),
                ...(local2982
                  ? []
                  : [
                      appLogger_m(
                        "label",
                        {
                          class: "property-row",
                        },
                        appLogger_m("span", {
                          text: "打孔直径 mm",
                        }),
                        local2992,
                      ),
                    ]),
              ),
              local2983 && local2984)
            ) {
              let local3008 = hardwareCatalog_e(local2983, local2984).map(
                  (arg1369) => ({
                    ...arg1369,
                    cut: true,
                  }),
                ),
                local3009 = [
                  [0, 0],
                  [local2983.width, 0],
                  [local2983.width, local2983.height],
                  [0, local2983.height],
                ],
                local3010 = fn115(
                  local3009,
                  local3008,
                  local2983.width,
                  local2983.height,
                  0,
                  local2983.width,
                  0,
                  local2983.height,
                  {
                    large: false,
                  },
                );
              local2868.append(
                appLogger_m(
                  "div",
                  {
                    style:
                      "margin-top:6px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;overflow:hidden;",
                  },
                  local3010,
                ),
              );
            }
          }
        }
        let fn311 = (
          arg1370,
          arg1371,
          arg1372,
          { step: arg1374 = "0.5", read: arg1373 } = {},
        ) => {
          let local3011 = appLogger_m("input", {
              type: "number",
              step: arg1374,
              value: arg1371,
            }),
            fn317 = () => {
              if (arg1373 && local3011.value === String(arg1371)) return;
              let local3012 = Number(local3011.value);
              if (!Number.isFinite(local3012)) return;
              let local3013 = arg1370.endsWith("mm")
                ? Math.round(local3012 * 2) / 2
                : Number(local3012.toFixed(1));
              if (!arg1373) {
                fn310("修改" + arg1370, (arg1375) => {
                  if (arg1375.locked) throw Error("对象已锁定");
                  arg1372(arg1375, local3013);
                });
                return;
              }
              try {
                ((value39 = local3011),
                  arg1326.input.activate("select"),
                  arg1326.doc.transactEntities("修改" + arg1370, (arg1376) => {
                    let local3014 = arg1376.entities.find(
                      (arg1377) => arg1377.id === local2881.id,
                    );
                    if (local3014.locked) throw Error("对象已锁定");
                    arg1372(local3014, local3013);
                  }));
              } catch (local3015) {
                arg1326.ui.message(local3015.message, true);
              } finally {
                value39 = null;
                let local3016 = arg1326.doc.state.entities.find(
                  (arg1378) => arg1378.id === local2881.id,
                );
                local3016 &&
                  local3011.isConnected &&
                  ((local3011.value = numberValidation_formatMillimeterValue(
                    arg1373(local3016),
                  )),
                  (arg1371 = local3011.value));
              }
            };
          ((local3011.onchange = fn317),
            arg1373 &&
              (local3011.onkeydown = (arg1379) => {
                arg1379.key === "Enter" && (arg1379.preventDefault(), fn317());
              }),
            local2868.append(
              appLogger_m(
                "label",
                {
                  class: "property-row",
                },
                appLogger_m("span", {
                  text: arg1370,
                }),
                local3011,
              ),
            ));
        };
        if (local2881.type === "dimension") {
          let local3017 = dimensionGeometry_f(local2881, arg1326.doc.state);
          (local2868.append(
            appLogger_m(
              "div",
              {
                class: "property-row",
              },
              appLogger_m("span", {
                text: "实测距离",
              }),
              appLogger_m("strong", {
                text: local3017.broken
                  ? "引用失效"
                  : numberValidation_formatMillimeterValue(local3017.distance) +
                    " mm",
              }),
            ),
          ),
            local2868.append(
              appLogger_m("p", {
                class: "muted",
                text: "标注值只改显示文字，不改变模型几何或绑定端点。拖动图中数字可沿世界 X/Y/Z 轴移动尺寸线。",
              }),
            ));
          let local3018 = appLogger_m("input", {
              type: "number",
              min: "0.5",
              max: "1000000",
              step: "0.5",
              value: numberValidation_formatMillimeterValue(
                local2881.displayValueMm ?? local3017.distance,
              ),
              "aria-label": "标注值 mm",
            }),
            fn318 = () => {
              if (local3018.value.trim() === "")
                return arg1326.ui.message("请输入标注值", true);
              let local3020 = Number(local3018.value);
              if (
                !Number.isFinite(local3020) ||
                local3020 <= 0 ||
                local3020 > 1000000
              )
                return arg1326.ui.message(
                  "标注值须大于 0 且不超过 1000000 mm",
                  true,
                );
              try {
                let local3021 = numberValidation_parseLengthMm(local3020);
                (arg1326.doc.transactEntities("修改标注值", (arg1380) => {
                  let local3022 = arg1380.entities.find(
                    (arg1381) => arg1381.id === local2881.id,
                  );
                  if (local3022.locked) throw Error("尺寸标注已锁定");
                  local3022.displayValueMm = local3021;
                }),
                  (local3018.value =
                    numberValidation_formatMillimeterValue(local3021)));
              } catch (local3023) {
                arg1326.ui.message(local3023.message, true);
              }
            };
          ((local3018.disabled = local2881.locked),
            local3018.addEventListener("change", fn318),
            local3018.addEventListener("keydown", (arg1382) => {
              arg1382.key === "Enter" && (arg1382.preventDefault(), fn318());
            }),
            local2868.append(
              appLogger_m(
                "label",
                {
                  class: "property-row dimension-value-row",
                },
                appLogger_m("span", {
                  text: "标注值 mm",
                }),
                local3018,
              ),
            ));
          let local3019 = appLogger_m("button", {
            class: "wide",
            text: "恢复实测值",
            onclick: () => {
              try {
                arg1326.doc.transactEntities("恢复尺寸实测值", (arg1383) => {
                  let local3024 = arg1383.entities.find(
                    (arg1384) => arg1384.id === local2881.id,
                  );
                  if (local3024.locked) throw Error("尺寸标注已锁定");
                  delete local3024.displayValueMm;
                });
              } catch (local3025) {
                arg1326.ui.message(local3025.message, true);
              }
            },
          });
          ((local3019.disabled =
            local2881.locked || local2881.displayValueMm === void 0),
            local2868.append(local3019),
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                text: "删除标注",
                onclick: () => arg1326.command("delete"),
              }),
            ));
        } else {
          if (
            (local2881.length !== void 0 &&
              fn311(
                "长度 mm",
                numberValidation_formatMillimeterValue(local2881.length),
                (arg1385, arg1386) => {
                  if (local2882?.kind === "profile")
                    arg1385.length = numberValidation_parseLengthMm(arg1386, {
                      max: Math.min(local2882.maxLength || 1000000, 1000000),
                    });
                  else {
                    if (arg1386 > (local2882?.maxLength || 1000000))
                      throw Error("超过型材最大长度");
                    arg1385.length = arg1386;
                  }
                },
              ),
            local2882?.kind === "profile")
          ) {
            let local3026 = geometryCore_N(
              geometryCore_O(local2881, local2882).axis,
            );
            local2868.append(
              appLogger_m(
                "div",
                {
                  class: "property-row",
                },
                appLogger_m("span", {
                  text: "型材方向",
                }),
                appLogger_m("strong", {
                  text: local3026 || "自由方向",
                }),
              ),
            );
            let local3027 = new THREE_25.Vector3(0, 0, 1).applyQuaternion(
                new THREE_25.Quaternion(...local2881.quaternion),
              ),
              fn319 = (arg1387) =>
                new THREE_25.Vector3(...arg1387.position).addScaledVector(
                  new THREE_25.Vector3(0, 0, 1).applyQuaternion(
                    new THREE_25.Quaternion(...arg1387.quaternion),
                  ),
                  (Number(arg1387.length) || 0) / 2,
                ),
              fn320 = (arg1388, arg1389) => {
                let local3029 = modelTransforms_quaternionFromAxisAndRoll(
                  new THREE_25.Vector3(...arg1389),
                )
                  .clone()
                  .multiply(
                    new THREE_25.Quaternion(...arg1388.quaternion).invert(),
                  );
                Object.assign(
                  arg1388,
                  modelTransforms_rotateEntityAroundPoint(
                    arg1388,
                    local3029,
                    fn319(arg1388),
                  ),
                );
              },
              local3028 = appLogger_m("div", {
                style:
                  "display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:6px 0 8px;",
              }),
              fn321 = (arg1390, arg1391, arg1392, arg1393 = false) => {
                let local3030 = appLogger_m("button", {
                  type: "button",
                  text: arg1390,
                  title: arg1391,
                  style:
                    "padding:5px 2px;font-size:11px;border-radius:6px;cursor:pointer;border:1px solid " +
                    (arg1393 ? "#2563eb" : "#cbd5e1") +
                    ";background:" +
                    (arg1393 ? "#eff6ff" : "#f8fafc") +
                    ";color:" +
                    (arg1393 ? "#1d4ed8" : "#1e293b") +
                    ";font-weight:" +
                    (arg1393 ? "600" : "500") +
                    ";",
                  onclick: () => {
                    local2881.locked ||
                      fn310(arg1391, (arg1394) => {
                        let local3031 =
                          arg1326.doc.state.definitions[arg1394.componentId];
                        local3031?.kind === "profile" &&
                          arg1392(arg1394, local3031);
                      });
                  },
                });
                ((local3030.disabled = local2881.locked),
                  local3028.append(local3030));
              };
            (fn321(
              "横/竖(Tab)",
              "型材截面旋转 90°",
              (arg1395, arg1396) =>
                Object.assign(
                  arg1395,
                  modelTransforms_quarterTurnProfileOnAxis(arg1395, arg1396),
                ),
              false,
            ),
              fn321(
                "水平 X",
                "型材转向水平 X 轴",
                (arg1397) => fn320(arg1397, [1, 0, 0]),
                Math.abs(local3027.x) > 0.9,
              ),
              fn321(
                "水平 Y",
                "型材转向水平 Y 轴",
                (arg1398) => fn320(arg1398, [0, 1, 0]),
                Math.abs(local3027.y) > 0.9,
              ),
              fn321(
                "竖直 Z",
                "型材转向竖直 Z 轴",
                (arg1399) => fn320(arg1399, [0, 0, 1]),
                Math.abs(local3027.z) > 0.9,
              ),
              local2868.append(local3028));
          }
          if (local2882?.shaftGuardSpec?.kind === "shaft") {
            let local3032 = local2882.shaftGuardSpec.diameter,
              local3033 = geometryCore_Pa(arg1326.doc.state, local2881.id),
              local3034 = local3033.shaftIds.length > 1,
              local3035 = appLogger_m(
                "select",
                {
                  "aria-label": "光轴直径",
                  "data-shaft-inspector-diameter": "",
                },
                ...geometryCore_va.map((arg1400) =>
                  appLogger_m("option", {
                    value: String(arg1400),
                    text: "Ø" + arg1400 + " mm",
                  }),
                ),
              );
            (geometryCore_va.includes(local3032) &&
              (local3035.value = String(local3032)),
              (local3035.disabled = local2881.locked || local3034),
              (local3035.onchange = () => {
                let local3039 = Number(local3035.value);
                if (local3039 !== local3032)
                  try {
                    arg1326.input.activate("select");
                    let local3040 = geometryCore_Qa(
                      arg1326.doc,
                      [local2881.id],
                      local3039,
                    );
                    arg1326.ui.message(
                      "光轴已改为 Ø" +
                        local3040.diameter +
                        " mm" +
                        (local3040.updatedSupports
                          ? "，已同步更新 " +
                            local3040.updatedSupports +
                            " 个轴座"
                          : ""),
                    );
                  } catch (local3041) {
                    (arg1326.ui.message(local3041.message, true),
                      fn120(arg1326));
                  }
              }));
            let local3036 = appLogger_m(
                "select",
                {
                  "aria-label": "光轴伸缩基准",
                },
                appLogger_m("option", {
                  value: "center",
                  text: "两端对称延伸",
                }),
                appLogger_m("option", {
                  value: "start",
                  text: "首端固定（改末端）",
                }),
                appLogger_m("option", {
                  value: "end",
                  text: "末端固定（改首端）",
                }),
              ),
              local3037 = appLogger_m("input", {
                type: "number",
                step: "0.5",
                min: "10",
                max: "1000000",
                value: numberValidation_formatMillimeterValue(
                  local2882.shaftGuardSpec.lengthMm,
                ),
              });
            ((local3037.disabled = local2881.locked),
              (local3036.disabled = local2881.locked));
            let fn322 = () => {
              let local3042 = Number(local3037.value);
              if (!Number.isFinite(local3042) || local3042 < 10)
                return arg1326.ui.message("光轴长度须不小于 10 mm", true);
              try {
                arg1326.input.activate("select");
                let local3043 = geometryCore_La(
                  arg1326.doc,
                  local2881.id,
                  local3042,
                  local3036.value,
                );
                arg1326.ui.message(
                  "光轴 Ø" +
                    local3043.diameter +
                    " 长度已调为 " +
                    numberValidation_formatMillimeterValue(local3043.lengthMm) +
                    " mm",
                );
              } catch (local3044) {
                (arg1326.ui.message(local3044.message, true), fn120(arg1326));
              }
            };
            ((local3037.onchange = fn322),
              (local3037.onkeydown = (arg1401) => {
                arg1401.key === "Enter" && (arg1401.preventDefault(), fn322());
              }),
              local2868.append(
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "光轴直径",
                  }),
                  local3035,
                ),
              ),
              local3034 &&
                local2868.append(
                  appLogger_m("p", {
                    class: "muted",
                    text:
                      "已通过十字夹与另外 " +
                      (local3033.shaftIds.length - 1) +
                      " 根光轴联动组合，单选一根不可改径，请全选整组光轴后再修改。",
                  }),
                  appLogger_m("button", {
                    class: "wide",
                    "data-shaft-select-linked-group": "",
                    text:
                      "一键全选联动光轴组（共 " +
                      local3033.shaftIds.length +
                      " 根）",
                    onclick: () => arg1326.doc.select(local3033.shaftIds),
                  }),
                ));
            let local3038 = appLogger_m("button", {
              class: "wide",
              text: "推拉伸缩光轴（P）",
              onclick: () => arg1326.command("profile.stretch"),
            });
            ((local3038.disabled = local2881.locked),
              local2868.append(
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "光轴长度 mm",
                  }),
                  local3037,
                ),
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "伸缩基准",
                  }),
                  local3036,
                ),
                local3038,
              ));
          }
          if (local2882?.shaftGuardSpec?.kind === "cross-clamp") {
            let local3045 = appLogger_m("button", {
              class: "wide",
              "data-cross-clamp-rotate": "",
              text: "绕光轴旋转朝向 90°",
              onclick: () => {
                try {
                  (arg1326.input.activate("select"),
                    arg1326.doc.transactEntities(
                      "旋转光轴固定夹朝向",
                      (arg1402) => {
                        let local3055 = arg1402.entities.find(
                          (arg1403) => arg1403.id === local2881.id,
                        );
                        if (!local3055 || local3055.locked)
                          throw Error("固定夹已锁定");
                        let local3056 = local2882.shaftGuardSpec,
                          local3057 = new THREE_25.Quaternion(
                            ...local3055.quaternion,
                          ).normalize(),
                          local3058 = new THREE_25.Vector3(
                            1,
                            0,
                            0,
                          ).applyQuaternion(local3057),
                          local3059 = new THREE_25.Vector3(
                            0,
                            0,
                            1,
                          ).applyQuaternion(local3057),
                          local3060 =
                            local3056.firstBoreStationMm -
                            local3056.bodyWidthMm / 2,
                          local3061 = new THREE_25.Vector3(
                            ...local3055.position,
                          ).addScaledVector(local3059, local3060),
                          local3062 =
                            new THREE_25.Quaternion().setFromAxisAngle(
                              local3058,
                              Math.PI / 2,
                            );
                        Object.assign(
                          local3055,
                          modelTransforms_rotateEntityAroundPoint(
                            local3055,
                            local3062,
                            local3061,
                          ),
                        );
                      },
                    ));
                } catch (local3063) {
                  arg1326.ui.message(local3063.message, true);
                }
              },
            });
            ((local3045.disabled = local2881.locked),
              local2868.append(local3045));
            let local3046 = curAxis.clone().normalize(),
              local3047 =
                Math.abs(local3046.y) <= Math.abs(local3046.x) &&
                Math.abs(local3046.y) <= Math.abs(local3046.z)
                  ? {
                      label: "XZ 倾角 °",
                      u: new THREE_25.Vector3(1, 0, 0),
                      v: new THREE_25.Vector3(0, 0, 1),
                      n: new THREE_25.Vector3(0, -1, 0),
                    }
                  : Math.abs(local3046.x) <= Math.abs(local3046.z)
                    ? {
                        label: "YZ 倾角 °",
                        u: new THREE_25.Vector3(0, 1, 0),
                        v: new THREE_25.Vector3(0, 0, 1),
                        n: new THREE_25.Vector3(1, 0, 0),
                      }
                    : {
                        label: "XY 倾角 °",
                        u: new THREE_25.Vector3(1, 0, 0),
                        v: new THREE_25.Vector3(0, 1, 0),
                        n: new THREE_25.Vector3(0, 0, 1),
                      },
              local3048 =
                Math.round(
                  ((Math.atan2(
                    local3046.dot(local3047.v),
                    local3046.dot(local3047.u),
                  ) *
                    180) /
                    Math.PI) *
                    10,
                ) / 10,
              local3049 = appLogger_m("input", {
                type: "number",
                step: "0.5",
                min: "-180",
                max: "180",
                value: String(local3048),
              });
            local3049.disabled = local2881.locked;
            let fn323 = () => {
              let local3064 = Number(local3049.value);
              if (
                !Number.isFinite(local3064) ||
                Math.abs(local3064 - local3048) < 0.05
              )
                return;
              let local3065 = ((local3064 - local3048) * Math.PI) / 180,
                local3066 = new THREE_25.Quaternion().setFromAxisAngle(
                  local3047.n,
                  -local3065,
                );
              fn310("调整型材倾角 " + local3064 + "°", (arg1404) => {
                if (arg1404.locked) throw Error("对象已锁定");
                Object.assign(
                  arg1404,
                  modelTransforms_rotateEntityAroundPoint(
                    arg1404,
                    local3066,
                    new THREE_25.Vector3(...arg1404.position),
                  ),
                );
              });
            };
            ((local3049.onchange = fn323),
              (local3049.onkeydown = (arg1405) => {
                arg1405.key === "Enter" && (arg1405.preventDefault(), fn323());
              }),
              local2868.append(
                appLogger_m(
                  "label",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: local3047.label,
                  }),
                  local3049,
                ),
              ));
            let local3050 = hardwareGeometry_c(local2881.endSlices) || {},
              local3051 = appLogger_m("div", {
                style:
                  "margin:6px 0;padding:8px;border:1px solid #cbd5e1;border-radius:7px;background:#f8fafc;display:flex;flex-direction:column;gap:6px;",
              }),
              local3052 = local3050.start
                ? hardwareGeometry_d(local2882.bounds, local3050.start)
                : 0,
              local3053 = local3050.end
                ? hardwareGeometry_d(local2882.bounds, local3050.end)
                : 0,
              local3054 = Math.max(
                0,
                Math.round((local2881.length - local3052 - local3053) * 10) /
                  10,
              );
            local3051.append(
              appLogger_m(
                "div",
                {
                  style:
                    "display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;color:#0f172a;",
                },
                appLogger_m("span", {
                  text: "端面斜切",
                }),
                appLogger_m("span", {
                  style: "font-size:11px;font-weight:500;color:#1d4ed8;",
                  text:
                    local3050.start || local3050.end
                      ? "短边 " + local3054 + " mm"
                      : "直切 90°",
                }),
              ),
            );
            let fn324 = (arg1406, arg1407, arg1408) => {
              fn310(
                "修改" + (arg1406 === "start" ? "起点" : "终点") + "斜切",
                (arg1409) => {
                  if (arg1409.locked) throw Error("对象已锁定");
                  let local3067 = {
                    ...(arg1409.endSlices || {}),
                  };
                  if (!arg1407 || arg1407 < 0.5) delete local3067[arg1406];
                  else {
                    local3067[arg1406] = {
                      angle:
                        Math.round(Math.min(60, Math.max(0.5, arg1407)) * 10) /
                        10,
                      orient: arg1408,
                    };
                    let local3069 = local3067.start
                        ? hardwareGeometry_d(local2882.bounds, local3067.start)
                        : 0,
                      local3070 = local3067.end
                        ? hardwareGeometry_d(local2882.bounds, local3067.end)
                        : 0;
                    if (local3069 + local3070 >= arg1409.length - 1)
                      throw Error(
                        "型材长度 " +
                          arg1409.length +
                          " mm 不足以容纳两端斜切深度",
                      );
                  }
                  let local3068 = hardwareGeometry_c(local3067);
                  local3068
                    ? (arg1409.endSlices = local3068)
                    : delete arg1409.endSlices;
                },
              );
            };
            for (let [local3071, local3072] of [
              ["start", "起点 L"],
              ["end", "终点 R"],
            ]) {
              let local3073 = local3050[local3071] || null,
                local3074 = appLogger_m("input", {
                  type: "number",
                  min: "0",
                  max: "60",
                  step: "0.5",
                  value: local3073 ? String(local3073.angle) : "0",
                  style: "width:52px;text-align:right;",
                }),
                local3075 = appLogger_m("select", {
                  style: "flex:1;min-width:0;font-size:11.5px;",
                });
              (hardwareGeometry_b.forEach((arg1410, arg1411) =>
                local3075.append(
                  appLogger_m("option", {
                    value: String(arg1411),
                    text: arg1410,
                  }),
                ),
              ),
                (local3075.value = String(local3073?.orient ?? 0)),
                (local3074.disabled = local3075.disabled = local2881.locked));
              let fn325 = () =>
                fn324(
                  local3071,
                  Number(local3074.value) || 0,
                  Number(local3075.value) || 0,
                );
              ((local3074.onchange = fn325),
                (local3074.onkeydown = (arg1412) => {
                  arg1412.key === "Enter" &&
                    (arg1412.preventDefault(), fn325());
                }),
                (local3075.onchange = () => {
                  (Number(local3074.value) || 0) >= 0.5 && fn325();
                }),
                local3051.append(
                  appLogger_m(
                    "div",
                    {
                      style: "display:flex;align-items:center;gap:5px;",
                    },
                    appLogger_m("span", {
                      style:
                        "font-size:11.5px;color:#334155;width:40px;flex-shrink:0;",
                      text: local3072,
                    }),
                    local3074,
                    appLogger_m("span", {
                      style: "font-size:11px;color:#64748b;",
                      text: "°",
                    }),
                    local3075,
                  ),
                ));
            }
            local2868.append(local3051);
          }
          if (local2882?.kind === "profile") {
            let local3076 = fn98(arg1326, local2881, local2882);
            (local2868.append(local3076), local3076.activatePreview());
          }
          if (local2881.connectionId) {
            let local3077 = (arg1326.doc.state.connections || []).find(
              (arg1413) => arg1413.id === local2881.connectionId,
            );
            if (
              local3077 &&
              [
                "slider-connector",
                "corner-bracket",
                "slot-angle",
                "flat-plate",
              ].includes(local3077.kind) &&
              arg1326.connectionInstaller
            ) {
              let local3078 = [
                  ...new Set(
                    (
                      local3077.profileIds || [
                        local3077.srcEntityId,
                        local3077.dstEntityId,
                      ]
                    ).filter(Boolean),
                  ),
                ],
                local3079 = [
                  {
                    kind: "slider-connector",
                    label: "滑块连接",
                    opts: {},
                  },
                  {
                    kind: "corner-bracket",
                    label: "角码",
                    opts: {
                      includeInner: false,
                    },
                  },
                  {
                    kind: "slot-angle",
                    label: "内置角槽",
                    opts: {},
                  },
                  {
                    kind: "flat-plate",
                    label: "外置连接板",
                    opts: {
                      shape: "auto",
                    },
                  },
                ],
                local3080 = appLogger_m("div", {
                  style: "font-size:11.5px;color:#64748b;margin-top:4px;",
                }),
                local3081 = appLogger_m("div", {
                  style:
                    "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0;",
                }),
                fn326 = async (arg1414) => {
                  if (arg1414.kind === local3077.kind) return;
                  let local3083 = arg1326.doc.state,
                    local3084 = local3077.assemblyNodeId
                      ? (local3083.assemblyNodes || []).find(
                          (arg1415) => arg1415.id === local3077.assemblyNodeId,
                        )
                      : null,
                    local3085 = new Set(
                      local3084
                        ? local3084.memberConnectionIds
                        : [local3077.id],
                    ),
                    local3086 = (local3083.connections || []).filter(
                      (arg1416) => local3085.has(arg1416.id),
                    ),
                    local3087 = new Set(
                      local3086.flatMap(
                        (arg1417) => arg1417.connectorEntityIds || [],
                      ),
                    );
                  for (let local3088 of local3078)
                    if (
                      local3083.entities.find(
                        (arg1418) => arg1418.id === local3088,
                      )?.locked
                    ) {
                      arg1326.ui.message("相关型材已锁定，请先解锁", true);
                      return;
                    }
                  for (let local3089 of local3087)
                    if (
                      local3083.entities.find(
                        (arg1419) => arg1419.id === local3089,
                      )?.locked
                    ) {
                      arg1326.ui.message("当前连接件已锁定，请先解锁", true);
                      return;
                    }
                  ((local3080.textContent =
                    "正在检查是否可替换为" + arg1414.label + "…"),
                    local3081
                      .querySelectorAll("button")
                      .forEach((arg1420) => (arg1420.disabled = true)));
                  try {
                    let local3090 = {
                        ...local3083,
                        entities: local3083.entities.filter(
                          (arg1421) => !local3087.has(arg1421.id),
                        ),
                        connections: (local3083.connections || []).filter(
                          (arg1422) => !local3085.has(arg1422.id),
                        ),
                        assemblyNodes: (local3083.assemblyNodes || []).filter(
                          (arg1423) => arg1423.id !== local3084?.id,
                        ),
                      },
                      local3091 = await arg1326.connectionInstaller.planInstall(
                        local3090,
                        local3078,
                        arg1414.kind,
                        arg1414.opts,
                      );
                    if (!local3091?.installable?.length) {
                      let local3095 =
                        local3091?.skipped?.[0]?.reason ||
                        "当前接头不满足该连接件的安装条件";
                      throw Error(local3095);
                    }
                    let local3092 = new Set(
                      (arg1326.doc.state.connections || []).map(
                        (arg1424) => arg1424.id,
                      ),
                    );
                    arg1326.doc.transact(
                      "移除原连接件（准备替换为" + arg1414.label + "）",
                      (arg1425) => {
                        ((arg1425.connections = arg1425.connections.filter(
                          (arg1426) => !local3085.has(arg1426.id),
                        )),
                          (arg1425.entities = dimensionGeometry_g(
                            arg1425.entities.filter(
                              (arg1427) => !local3087.has(arg1427.id),
                            ),
                            local3087,
                          )),
                          local3084 &&
                            (arg1425.assemblyNodes =
                              arg1425.assemblyNodes.filter(
                                (arg1428) => arg1428.id !== local3084.id,
                              )));
                      },
                    );
                    let local3093 =
                      await arg1326.connectionInstaller.planInstall(
                        arg1326.doc.state,
                        local3078,
                        arg1414.kind,
                        arg1414.opts,
                      );
                    await arg1326.connectionInstaller.apply(local3093);
                    let local3094 = (arg1326.doc.state.connections || []).find(
                      (arg1429) =>
                        !local3092.has(arg1429.id) &&
                        arg1429.kind === arg1414.kind,
                    )?.connectorEntityIds?.[0];
                    (local3094 && arg1326.doc.select([local3094]),
                      arg1326.ui.message(
                        "已将此接头连接件替换为「" + arg1414.label + "」",
                      ));
                  } catch (local3096) {
                    ((local3080.textContent = ""),
                      local3081
                        .querySelectorAll("button")
                        .forEach(
                          (arg1430) => (arg1430.disabled = local2881.locked),
                        ),
                      arg1326.ui.message(
                        "无法替换为" + arg1414.label + "：" + local3096.message,
                        true,
                      ));
                  }
                };
              for (let local3097 of local3079) {
                let local3098 = local3077.kind === local3097.kind,
                  local3099 = appLogger_m("button", {
                    type: "button",
                    "data-replace-connector": local3097.kind,
                    style:
                      "height:32px;padding:0 8px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:" +
                      (local3098 ? "600" : "500") +
                      ";background:" +
                      (local3098 ? "#eff6ff" : "#ffffff") +
                      ";border:" +
                      (local3098
                        ? "1.5px solid #2563eb"
                        : "1px solid #cbd5e1") +
                      ";color:" +
                      (local3098 ? "#1d4ed8" : "#1e293b") +
                      ";",
                    text: local3098
                      ? local3097.label + "（当前）"
                      : local3097.label,
                    onclick: () => fn326(local3097),
                  });
                ((local3099.disabled = local2881.locked || local3098),
                  local3081.append(local3099));
              }
              let local3082 = appLogger_m("button", {
                type: "button",
                class: "wide",
                style: "color:#b91c1c;border-color:#fecaca;background:#fff;",
                text: "移除此接头连接件",
                onclick: () => {
                  try {
                    let local3100 = arg1326.doc.state,
                      local3101 = local3077.assemblyNodeId
                        ? (local3100.assemblyNodes || []).find(
                            (arg1431) =>
                              arg1431.id === local3077.assemblyNodeId,
                          )
                        : null,
                      local3102 = new Set(
                        local3101
                          ? local3101.memberConnectionIds
                          : [local3077.id],
                      ),
                      local3103 = new Set(
                        (local3100.connections || [])
                          .filter((arg1432) => local3102.has(arg1432.id))
                          .flatMap(
                            (arg1433) => arg1433.connectorEntityIds || [],
                          ),
                      );
                    (arg1326.doc.transact("移除单个接头连接件", (arg1434) => {
                      ((arg1434.connections = arg1434.connections.filter(
                        (arg1435) => !local3102.has(arg1435.id),
                      )),
                        (arg1434.entities = dimensionGeometry_g(
                          arg1434.entities.filter(
                            (arg1436) => !local3103.has(arg1436.id),
                          ),
                          local3103,
                        )),
                        local3101 &&
                          (arg1434.assemblyNodes = arg1434.assemblyNodes.filter(
                            (arg1437) => arg1437.id !== local3101.id,
                          )));
                    }),
                      arg1326.doc.select([]),
                      arg1326.ui.message("已移除此接头连接件"));
                  } catch (local3104) {
                    arg1326.ui.message(local3104.message, true);
                  }
                },
              });
              ((local3082.disabled = local2881.locked),
                local2868.append(
                  appLogger_m("div", {
                    style:
                      "font-size:12px;font-weight:600;color:#334155;margin-top:8px;",
                    text: "更换此接头连接件",
                  }),
                  local3081,
                  local3082,
                  local3080,
                ));
            }
          }
          if (
            (local2882?.cubeConnectorSeries &&
              local2868.append(
                appLogger_m("button", {
                  class: "wide",
                  "data-three-way-drawing": "",
                  text: "查看三通工厂加工图",
                  onclick: async () => {
                    try {
                      let local3105 = (arg1326.doc.state.connections || [])
                        .filter((arg1438) =>
                          arg1438.connectorEntityIds?.includes(local2881.id),
                        )
                        .map((arg1439) => arg1439.id);
                      if (!local3105.length)
                        throw Error("此三通尚无端攻丝加工记录");
                      let { openConnectionDrawingPreview: local3106 } =
                        await import("./modules/ui/connection-drawings.js");
                      await local3106(arg1326, {
                        recordIds: local3105,
                      });
                    } catch (local3107) {
                      arg1326.ui.message(local3107.message, true);
                    }
                  },
                }),
              ),
            local2881.type === "face")
          ) {
            if (local2881.boardSurface || local2881.boardSegment)
              fn100(arg1326, local2868, local2881);
            else {
              let local3108 = geometryCore_Rb(local2881);
              if (
                (local2868.append(
                  appLogger_m("div", {
                    class: "muted",
                    text:
                      "轮廓顶点 " +
                      local2881.polygon.length +
                      " · " +
                      (Math.abs(local2881.depth) < 1e-8
                        ? "平面"
                        : "法向拉伸块体"),
                  }),
                ),
                local3108)
              ) {
                for (let [local3109, local3110] of ["长", "宽", "厚"].entries())
                  fn311(
                    local3110 + " mm",
                    numberValidation_formatMillimeterValue(
                      local3108[local3109],
                    ),
                    (arg1440, arg1441) =>
                      geometryCore_Sb(arg1440, local3109, arg1441),
                    {
                      read: (arg1442) => geometryCore_Rb(arg1442)[local3109],
                    },
                  );
              } else
                (local2868.append(
                  appLogger_m("p", {
                    class: "muted",
                    text: "异形或开孔轮廓请使用板件轮廓工具修改长宽。",
                  }),
                ),
                  fn311(
                    "深度 mm",
                    numberValidation_formatMillimeterValue(
                      local2881.depth * Math.abs(local2881.scale?.[2] ?? 1),
                    ),
                    (arg1443, arg1444) =>
                      (arg1443.depth =
                        arg1444 / Math.abs(arg1443.scale?.[2] ?? 1)),
                  ));
              fn108(arg1326, local2868, local2881);
            }
          }
          if (local2881.type === "panel") {
            for (let [local3111, local3112] of ["长", "宽", "厚"].entries())
              fn311(
                local3112 + " mm",
                numberValidation_formatMillimeterValue(
                  local2881.size[local3111] *
                    Math.abs(local2881.scale?.[local3111] ?? 1),
                ),
                (arg1445, arg1446) => {
                  if (arg1446 <= 0 || arg1446 > 1000000)
                    throw Error("板件尺寸须大于 0 且不超过 1000000 mm");
                  arg1445.size[local3111] =
                    arg1446 / Math.abs(arg1445.scale?.[local3111] ?? 1);
                },
                {
                  read: (arg1447) =>
                    arg1447.size[local3111] *
                    Math.abs(arg1447.scale?.[local3111] ?? 1),
                },
              );
            fn108(arg1326, local2868, local2881);
          }
          if (
            local2881.type === "face" ||
            local2881.type === "panel" ||
            local2882?.pegboard
          ) {
            let local3113 = fn70(arg1326.doc.state, local2881.id);
            if (local3113.filter((arg1448) => !arg1448.alreadyCut).length) {
              let local3115 = appLogger_m("button", {
                class: "wide primary",
                "data-board-cut-shaft-holes": "",
                text: "按光轴一键开孔",
                onclick: async () => {
                  try {
                    arg1326.input.activate("select");
                    let local3116 = await fn71(arg1326.doc, local2881.id);
                    arg1326.ui.message(
                      local3116.addedCount
                        ? "已开出 " +
                            local3116.addedCount +
                            " 个穿板光轴孔，已同步至 CAD 加工工作台"
                        : "孔位已存在",
                    );
                  } catch (local3117) {
                    arg1326.ui.message(local3117.message, true);
                  }
                },
              });
              ((local3115.disabled = local2881.locked),
                local2868.append(local3115));
            }
            if (local3113.length) {
              let fn327 = (arg1449, arg1450) => {
                let local3118 = appLogger_m("button", {
                  type: "button",
                  class: "wide",
                  style: "flex:1;margin-top:0;",
                  text: arg1449,
                  onclick: () => {
                    try {
                      arg1326.input.activate("select");
                      let local3119 = fn72(arg1326.doc, local2881.id, arg1450);
                      arg1326.ui.message(
                        local3119.addedCount
                          ? "已在板材" +
                              (arg1450 === "top" ? "上方" : "下方") +
                              "添加 " +
                              local3119.addedCount +
                              " 个光轴固定夹"
                          : "板材" +
                              (arg1450 === "top" ? "上方" : "下方") +
                              "固定夹已存在",
                      );
                    } catch (local3120) {
                      arg1326.ui.message(local3120.message, true);
                    }
                  },
                });
                return ((local3118.disabled = local2881.locked), local3118);
              };
              local2868.append(
                appLogger_m(
                  "div",
                  {
                    style: "display:flex;gap:6px;margin-top:6px;",
                  },
                  fn327("上方添加固定夹", "top"),
                  fn327("下方添加固定夹", "bottom"),
                ),
              );
            }
            if (
              local2881.pegboard ||
              (Array.isArray(local2881.holes) && local2881.holes.length)
            ) {
              let local3121 = appLogger_m("button", {
                type: "button",
                class: "wide",
                "data-board-clear-holes": "",
                text: "清除洞洞",
                onclick: () => {
                  try {
                    (arg1326.input.activate("select"),
                      arg1326.doc.transact("清除板件洞洞", (arg1451) => {
                        let local3122 = arg1451.entities.find(
                          (arg1452) => arg1452.id === local2881.id,
                        );
                        if (!local3122 || local3122.locked)
                          throw Error("板件已锁定");
                        (delete local3122.pegboard,
                          Array.isArray(local3122.holes) &&
                            (local3122.holes = []),
                          delete local3122.shaftMountHoles);
                      }),
                      arg1326.ui.message("已清除板件洞洞"));
                  } catch (local3123) {
                    arg1326.ui.message(local3123.message, true);
                  }
                },
              });
              ((local3121.disabled = local2881.locked),
                local2868.append(local3121));
            }
            let local3114 = fn117(arg1326, local2881, local3113);
            local3114 && local2868.append(local3114);
          }
          for (let [local3124, local3125] of ["X", "Y", "Z"].entries())
            fn311(
              local3125 + " mm",
              numberValidation_formatMillimeterValue(
                local2881.position[local3124],
              ),
              (arg1453, arg1454) => (arg1453.position[local3124] = arg1454),
            );
          if (local2881.type === "panel" || local2881.type === "face") {
            let fn328 = (arg1455) => {
                let local3127 = arg1326.viewport.objects.get(arg1455.id);
                if (local3127) {
                  let local3128 = new THREE_25.Box3().setFromObject(local3127);
                  if (!local3128.isEmpty())
                    return local3128.getCenter(new THREE_25.Vector3());
                }
                return new THREE_25.Vector3(...arg1455.position);
              },
              fn329 = (arg1456, arg1457) => {
                if (local2881.locked) return;
                let local3129 = fn328(local2881);
                fn310(arg1456, (arg1458) => {
                  let local3130 = arg1457
                    .clone()
                    .multiply(
                      new THREE_25.Quaternion(...arg1458.quaternion).invert(),
                    );
                  Object.assign(
                    arg1458,
                    modelTransforms_rotateEntityAroundPoint(
                      arg1458,
                      local3130,
                      local3129,
                    ),
                  );
                });
              },
              local3126 = appLogger_m("div", {
                style:
                  "display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:8px 0;",
              }),
              fn330 = (arg1459, arg1460, arg1461) => {
                let local3131 = appLogger_m("button", {
                  type: "button",
                  text: arg1459,
                  title: arg1460,
                  style:
                    "padding:5px 2px;font-size:11px;border-radius:6px;cursor:pointer;border:1px solid #cbd5e1;background:#f8fafc;color:#1e293b;font-weight:500;",
                  onclick: arg1461,
                });
                ((local3131.disabled = local2881.locked),
                  local3126.append(local3131));
              };
            (fn330("平放", "板材水平平放", () =>
              fn329("板材平放", new THREE_25.Quaternion()),
            ),
              fn330("前后立", "板材前后竖立", () =>
                fn329(
                  "板材前后立",
                  new THREE_25.Quaternion().setFromEuler(
                    new THREE_25.Euler(Math.PI / 2, 0, 0, "XYZ"),
                  ),
                ),
              ),
              fn330("左右立", "板材左右竖立", () =>
                fn329(
                  "板材左右立",
                  new THREE_25.Quaternion().setFromEuler(
                    new THREE_25.Euler(Math.PI / 2, 0, Math.PI / 2, "XYZ"),
                  ),
                ),
              ),
              fn330("转 90°", "板材绕竖直轴旋转 90°", () => {
                if (local2881.locked) return;
                let local3132 = fn328(local2881),
                  local3133 = new THREE_25.Quaternion().setFromAxisAngle(
                    new THREE_25.Vector3(0, 0, 1),
                    Math.PI / 2,
                  );
                fn310("板材旋转 90°", (arg1462) =>
                  Object.assign(
                    arg1462,
                    modelTransforms_rotateEntityAroundPoint(
                      arg1462,
                      local3133,
                      local3132,
                    ),
                  ),
                );
              }),
              local2868.append(
                appLogger_m(
                  "div",
                  {
                    class: "property-row",
                  },
                  appLogger_m("span", {
                    text: "快速换向",
                  }),
                  appLogger_m("span", {
                    class: "muted",
                    style: "font-size:11px",
                    text: "Tab 也可快速切换",
                  }),
                ),
                local3126,
              ));
          }
          {
            let local3134 = new THREE_25.Euler().setFromQuaternion(
              new THREE_25.Quaternion(...local2881.quaternion),
              "XYZ",
            );
            for (let [local3135, local3136] of ["X", "Y", "Z"].entries())
              fn311(
                "绕" + local3136 + " °",
                Number(
                  THREE_25.MathUtils.radToDeg(
                    local3134.toArray()[local3135],
                  ).toFixed(1),
                ),
                (arg1463, arg1464) => {
                  let local3137 = new THREE_25.Euler().setFromQuaternion(
                    new THREE_25.Quaternion(...arg1463.quaternion),
                    "XYZ",
                  );
                  local3137[local3136.toLowerCase()] =
                    THREE_25.MathUtils.degToRad(arg1464);
                  let local3138 = new THREE_25.Quaternion().setFromEuler(
                      local3137,
                    ),
                    local3139 = local3138
                      .clone()
                      .multiply(
                        new THREE_25.Quaternion(...arg1463.quaternion).invert(),
                      );
                  Object.assign(
                    arg1463,
                    modelTransforms_rotateEntityAroundPoint(
                      arg1463,
                      local3139,
                      new THREE_25.Vector3(...arg1463.position),
                    ),
                  );
                },
                {
                  step: "0.1",
                },
              );
          }
        }
      } else {
        let local3140 = local2866.filter(
            (arg1465) =>
              arg1326.doc.state.definitions[arg1465.componentId]?.kind ===
              "profile",
          ),
          local3141 = local3140.length,
          local3142 = local2866.filter(
            (arg1466) =>
              arg1326.doc.state.definitions[arg1466.componentId]?.shaftGuardSpec
                ?.kind === "shaft",
          ),
          local3143 = local3142.length;
        if (
          (local2868.append(
            appLogger_m("p", {
              text:
                "已选择 " +
                local2866.length +
                " 个对象" +
                (local3141 ? "，其中型材 " + local3141 + " 根" : "") +
                (local3143 ? "，其中光轴 " + local3143 + " 根" : ""),
            }),
          ),
          arg1326.host.commands.has("frame.resize-cabinet-selection") &&
            local2868.append(
              appLogger_m("button", {
                class: "wide",
                "data-cabinet-resize-selection": "",
                text: "整体调整柜体尺寸与分格",
                onclick: () =>
                  arg1326.command("frame.resize-cabinet-selection"),
              }),
            ),
          local3141 >= 2)
        ) {
          let local3144 = local3140.filter((arg1467) => arg1467.locked).length,
            local3145 = local3140.every(
              (arg1468) => arg1468.length === local3140[0].length,
            ),
            local3146 = appLogger_m("input", {
              type: "number",
              step: "0.5",
              min: "0.5",
              value: local3145
                ? numberValidation_formatMillimeterValue(local3140[0].length)
                : "",
              placeholder: local3145 ? "" : "多种长度",
              "aria-label": "所选型材统一长度 mm",
            });
          local3146.disabled = local3144 === local3141;
          let fn331 = () => {
            try {
              let local3148 = fn119(arg1326, local3146.value);
              arg1326.ui.message(
                local3148.updated
                  ? "已统一 " +
                      local3148.updated +
                      " 根型材为 " +
                      numberValidation_formatMillimeterValue(local3148.length) +
                      " mm" +
                      (local3148.skipped
                        ? "，跳过 " + local3148.skipped + " 根锁定型材"
                        : "")
                  : "未修改，跳过 " + local3148.skipped + " 根锁定型材",
              );
            } catch (local3149) {
              arg1326.ui.message(local3149.message, true);
            }
          };
          local3146.addEventListener("keydown", (arg1469) => {
            arg1469.key === "Enter" && (arg1469.preventDefault(), fn331());
          });
          let local3147 = appLogger_m("button", {
            class: "wide",
            text: "应用统一长度",
            onclick: fn331,
          });
          ((local3147.disabled = local3144 === local3141),
            local2868.append(
              appLogger_m(
                "label",
                {
                  class: "property-row",
                },
                appLogger_m("span", {
                  text: "长度 mm",
                }),
                local3146,
              ),
              local3147,
              appLogger_m("p", {
                class: "muted",
                text:
                  "输入目标总长度；" +
                  (local3144 === local3141
                    ? "已锁定 " + local3144 + " 根，无法批量修改"
                    : local3144
                      ? "跳过 " + local3144 + " 根锁定型材"
                      : "所选型材均可编辑") +
                  "，其他类型对象不变。",
              }),
              appLogger_m("button", {
                class: "wide",
                text: "一键生成所选连接加工图",
                onclick: () => arg1326.command("connection.machining.generate"),
              }),
            ));
        }
        if (local3143 >= 1) {
          let local3150 = local3142.map((arg1470) => arg1470.id),
            local3151 = new Set(local3150),
            local3152 = local3142.filter((arg1471) => arg1471.locked).length,
            local3153 = geometryCore_Pa(
              arg1326.doc.state,
              local3150,
            ).shaftIds.filter((arg1472) => !local3151.has(arg1472)),
            local3154 = local3142.map(
              (arg1473) =>
                arg1326.doc.state.definitions[arg1473.componentId]
                  .shaftGuardSpec.diameter,
            ),
            local3155 = local3154.every((arg1474) => arg1474 === local3154[0]),
            local3156 = appLogger_m(
              "select",
              {
                "aria-label": "光轴直径",
                "data-shaft-batch-diameter": "",
              },
              ...geometryCore_va.map((arg1475) =>
                appLogger_m("option", {
                  value: String(arg1475),
                  text: "Ø" + arg1475 + " mm",
                }),
              ),
            );
          (local3155 &&
            geometryCore_va.includes(local3154[0]) &&
            (local3156.value = String(local3154[0])),
            (local3156.disabled = local3152 > 0 || local3153.length > 0));
          let local3157 = appLogger_m("button", {
            class: "wide",
            "data-shaft-batch-diameter-apply": "",
            text:
              local3143 === 1
                ? "修改光轴及连接件直径"
                : "统一修改光轴及连接件直径",
            onclick: () => {
              try {
                arg1326.input.activate("select");
                let local3162 = geometryCore_Qa(
                  arg1326.doc,
                  local3150,
                  Number(local3156.value),
                );
                arg1326.ui.message(
                  "已将 " +
                    local3162.updatedShafts +
                    " 根光轴改为 Ø" +
                    local3162.diameter +
                    " mm（同步更新 " +
                    local3162.updatedSupports +
                    " 个轴座、" +
                    local3162.updatedClamps +
                    " 个十字固定夹）",
                );
              } catch (local3163) {
                arg1326.ui.message(local3163.message, true);
              }
            },
          });
          ((local3157.disabled = local3152 > 0 || local3153.length > 0),
            local2868.append(
              appLogger_m(
                "label",
                {
                  class: "property-row",
                },
                appLogger_m("span", {
                  text: "光轴直径",
                }),
                local3156,
              ),
              local3157,
            ),
            local3153.length &&
              local2868.append(
                appLogger_m("p", {
                  class: "muted",
                  text:
                    "所选光轴所在联动组还差 " +
                    local3153.length +
                    " 根未选中，需全选整组后才可统一改径。",
                }),
                appLogger_m("button", {
                  class: "wide",
                  "data-shaft-complete-linked-group": "",
                  text: "补全选中联动光轴组（+" + local3153.length + " 根）",
                  onclick: () =>
                    arg1326.doc.select([
                      ...new Set([
                        ...local2866.map((arg1476) => arg1476.id),
                        ...local3153,
                      ]),
                    ]),
                }),
              ));
          let local3158 = local3142.map(
              (arg1477) =>
                arg1326.doc.state.definitions[arg1477.componentId]
                  .shaftGuardSpec.lengthMm,
            ),
            local3159 = local3158.every((arg1478) => arg1478 === local3158[0]),
            local3160 = appLogger_m("input", {
              type: "number",
              step: "0.5",
              min: "10",
              max: "1000000",
              value: local3159
                ? numberValidation_formatMillimeterValue(local3158[0])
                : "",
              placeholder: local3159 ? "" : "多种长度",
              "aria-label": "所选光轴长度 mm",
            });
          local3160.disabled = local3152 === local3143;
          let fn332 = () => {
            try {
              arg1326.input.activate("select");
              let local3164 = geometryCore_Ra(
                arg1326.doc,
                local3150,
                local3160.value,
                "center",
              );
              arg1326.ui.message(
                "已将 " +
                  local3164.updated +
                  " 根光轴长度调为 " +
                  numberValidation_formatMillimeterValue(local3164.lengthMm) +
                  " mm",
              );
            } catch (local3165) {
              arg1326.ui.message(local3165.message, true);
            }
          };
          local3160.addEventListener("keydown", (arg1479) => {
            arg1479.key === "Enter" && (arg1479.preventDefault(), fn332());
          });
          let local3161 = appLogger_m("button", {
            class: "wide",
            text: local3143 === 1 ? "修改光轴长度" : "应用统一光轴长度",
            onclick: fn332,
          });
          ((local3161.disabled = local3152 === local3143),
            local2868.append(
              appLogger_m(
                "label",
                {
                  class: "property-row",
                },
                appLogger_m("span", {
                  text: "光轴长度 mm",
                }),
                local3160,
              ),
              local3161,
            ));
        }
      }
    }
    if (local2866.length)
      for (let [local3166, local3167] of [
        ["locked", "锁定对象"],
        ["hidden", "隐藏对象"],
      ]) {
        let local3168 = appLogger_m("input", {
          type: "checkbox",
          onchange: (arg1480) => {
            if (local3166 === "hidden" && arg1480.target.checked) {
              arg1326.command("hide-selected");
              return;
            }
            fn310(
              local3167,
              (arg1481) => (arg1481[local3166] = arg1480.target.checked),
            );
          },
        });
        ((local3168.checked = local2866.every((arg1482) => arg1482[local3166])),
          local2868.append(
            appLogger_m(
              "label",
              {
                style: "display:block;margin-top:6px",
              },
              local3168,
              document.createTextNode(" " + local3167),
            ),
          ));
      }
  }
  let local2872 = document.querySelector("#object-tree");
  local2872.replaceChildren();
  let local2873 = new Map(),
    local2874 = new Map(
      local2865.map((arg1483) => [
        arg1483.id,
        fn118(arg1483, arg1326.doc.state.definitions),
      ]),
    ),
    local2875 = local2865.filter(
      (arg1484) => local2874.get(arg1484.id) === "boards",
    ),
    local2876 = local2865.filter(
      (arg1485) => local2874.get(arg1485.id) === "faces",
    ),
    fn309 = (arg1486, arg1487, arg1488) => {
      let local3169 = appLogger_m(
        "details",
        {
          class: "tree-group",
          "data-tree-group": arg1487,
        },
        appLogger_m("summary", {
          text: arg1486 + " · " + arg1488,
        }),
      );
      return (
        (local3169.open = value40[arg1487]),
        (local3169.ontoggle = () => (value40[arg1487] = local3169.open)),
        local2872.append(local3169),
        local3169
      );
    },
    local2877 = local2875.length
      ? fn309("板材面", "boards", local2875.length)
      : null,
    local2878 = local2876.length
      ? fn309("矩形面", "faces", local2876.length)
      : null;
  for (let local3170 of local2865) {
    let local3171 = local2874.get(local3170.id);
    if (local3171 === null) continue;
    let local3172 =
      local3171 === "boards"
        ? local2877
        : local3171 === "faces"
          ? local2878
          : local2872;
    if (local3170.groupId && local3170.groupId !== local2873.get(local3172)) {
      let local3174 = local3170.groupId;
      (local3172.append(
        appLogger_m("button", {
          text: "组 · " + (local3170.groupName || local3174.slice(0, 8)),
          onclick: () =>
            arg1326.doc.select(
              local2865
                .filter((arg1489) => arg1489.groupId === local3174)
                .map((arg1490) => arg1490.id),
            ),
        }),
      ),
        local2873.set(local3172, local3174));
    }
    let local3173 = appLogger_m(
      "button",
      {
        title: geometryCore_a(local3170),
        class: arg1326.doc.selection.has(local3170.id) ? "active" : "",
        onclick: () => arg1326.doc.select([local3170.id]),
      },
      appLogger_n(
        local3170.type === "component"
          ? "extrude"
          : local3170.type === "panel"
            ? "panel_rectangular"
            : "polyline",
      ),
      appLogger_m("span", {
        style: "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis",
        text:
          (local3170.hidden ? "[隐藏] " : "") +
          (local3170.locked ? "[锁定] " : "") +
          (local3170.partNumber ? local3170.partNumber + " · " : "") +
          local3170.name,
      }),
      appLogger_m("strong", {
        style: "flex-shrink:0;font-weight:normal;margin-left:auto",
        text:
          local3170.length !== void 0
            ? numberValidation_formatMillimeterValue(local3170.length) + " mm"
            : "",
      }),
    );
    (local3170.groupId && (local3173.style.paddingLeft = "18px"),
      local3172.append(local3173));
  }
}
import * as THREE_28 from "three";
function fn121(arg1491, arg1492) {
  let local3175 = arg1492?.[arg1491?.componentId];
  return (
    arg1491?.type === "component" &&
    !!(local3175?.doorSpec || local3175?.drawerSpec) &&
    Array.isArray(local3175.meshData?.parts) &&
    local3175.meshData.parts.length > 0
  );
}
function fn122(arg1493) {
  let local3176 = [1 / 0, 1 / 0, 1 / 0],
    local3177 = [-1 / 0, -1 / 0, -1 / 0];
  for (let local3178 = 0; local3178 < arg1493.positions.length; local3178 += 3)
    for (let local3179 = 0; local3179 < 3; local3179++) {
      let local3180 = arg1493.positions[local3178 + local3179];
      ((local3176[local3179] = Math.min(local3176[local3179], local3180)),
        (local3177[local3179] = Math.max(local3177[local3179], local3180)));
    }
  return {
    min: local3176,
    max: local3177,
    size: local3177.map((arg1494, arg1495) => arg1494 - local3176[arg1495]),
  };
}
function fn123(arg1496, arg1497, arg1498) {
  if (arg1496.role?.startsWith("door-cube-")) {
    for (
      let local3181 = arg1497;
      local3181 >= 0 && arg1498[local3181].role?.startsWith("door-cube-");
      local3181--
    )
      if (arg1498[local3181].role === "door-cube-body")
        return "corner:" + local3181;
  }
  if (arg1496.connectorSeries) {
    for (
      let local3182 = arg1497;
      local3182 >= 0 &&
      arg1498[local3182].connectorSeries === arg1496.connectorSeries;
      local3182--
    )
      if (arg1498[local3182].role === "cube-body")
        return "connector:" + local3182;
  }
  return arg1496.side &&
    ["slide", "rail-screw", "rail-t-nut", "rail-adapter"].includes(arg1496.role)
    ? "rail:" + arg1496.side + ":" + (arg1496.drawerStage || "fixed")
    : null;
}
function fn124(arg1499, arg1500, arg1501) {
  return (
    arg1499.partMaterials?.[String(arg1501)] ||
    arg1499.materialId ||
    arg1500.partMaterials?.[String(arg1501)] ||
    arg1500.materialId
  );
}
function fn125(arg1502, arg1503) {
  let local3183 = arg1502.resources?.materials?.[arg1503];
  if (!local3183) return null;
  let local3184 = arg1502.resources.assets?.[local3183.textureHash];
  return {
    materials: {
      [arg1503]: structuredClone(local3183),
    },
    assets: local3184
      ? {
          [local3183.textureHash]: structuredClone(local3184),
        }
      : {},
  };
}
function fn126(arg1504, arg1505, { partMatrices: arg1506 = new Map() } = {}) {
  let local3185 = new Set(arg1505),
    local3186 = arg1504.state.entities.filter(
      (arg1507) =>
        local3185.has(arg1507.id) && fn121(arg1507, arg1504.state.definitions),
    );
  if (!local3186.length) return [];
  for (let local3190 of local3186)
    if (local3190.locked || local3190.hidden)
      throw Error("所选门或抽屉已锁定或隐藏");
  let local3187 = local3186.map((arg1508) => {
      let local3191 = arg1504.state.definitions[arg1508.componentId];
      geometryCore_ia(local3191.meshData);
      let local3192 = modelTransforms_buildEntityTransformMatrix(
          arg1508,
          arg1504.state,
        ),
        local3193 = arg1506.get(arg1508.id);
      if (local3193 && local3193.length !== local3191.meshData.parts.length)
        throw Error("门或抽屉可见零件与定义不一致，请重新选择");
      let local3194 = new Map(),
        local3195 = local3191.meshData.parts.map((arg1509, arg1510) => {
          let local3196 = fn122(arg1509),
            local3197 = {
              format: "alu-display-mesh",
              version: 1,
              units: "mm",
              axis: "Z",
              bounds: local3196,
              parts: [structuredClone(arg1509)],
            },
            local3198 = local3193
              ? new THREE_28.Matrix4().fromArray(local3193[arg1510])
              : local3192,
            local3199 = modelTransforms_decomposeTransformMatrix(local3198);
          if (!local3199) throw Error("当前零件包含斜切变换，无法无损解组");
          let local3200 = "exploded-" + crypto.randomUUID(),
            local3201 = crypto.randomUUID(),
            local3202 = typeof arg1509.role == "string" ? arg1509.role : "part",
            local3203 = typeof arg1509.side == "string" ? arg1509.side : null,
            local3204 = fn123(arg1509, arg1510, local3191.meshData.parts);
          local3204 &&
            !local3194.has(local3204) &&
            local3194.set(local3204, crypto.randomUUID());
          let local3205 = fn124(arg1508, local3191, arg1510),
            local3206 = fn125(local3191, local3205),
            local3207 = materialAssets_resolvePartMaterialId(
              arg1508,
              local3191,
              arg1510,
            ),
            local3208 =
              arg1509.productionBoard ||
              arg1509.pluginBoard ||
              ["acrylic", "marine-plywood"].includes(arg1509.material),
            local3209 = local3208
              ? "P-" + local3201.slice(0, 8).toUpperCase()
              : null,
            local3210 = arg1509.cutSize,
            local3211 =
              local3208 && Array.isArray(local3210)
                ? (arg1509.material === "acrylic" ? "亚克力" : "板材") +
                  " " +
                  local3210[2] +
                  "mm " +
                  local3210[0] +
                  "×" +
                  local3210[1] +
                  " · " +
                  local3209
                : (arg1508.name || local3191.name) +
                  " · " +
                  local3202 +
                  " " +
                  (arg1510 + 1);
          return {
            definition: {
              id: local3200,
              kind: "part",
              name: local3211,
              status: "display-mesh",
              manufacturing: "reference-only",
              meshHash: local3200,
              bounds: local3196,
              meshData: local3197,
              ...(local3205
                ? {
                    partMaterials: {
                      0: local3205,
                    },
                  }
                : {}),
              ...(local3206
                ? {
                    resources: local3206,
                  }
                : {}),
            },
            entity: {
              id: local3201,
              type: "component",
              componentId: local3200,
              name: local3211,
              ...(local3209
                ? {
                    partNumber: local3209,
                  }
                : {}),
              ...(arg1508.partMaterials?.[String(arg1510)] || arg1508.materialId
                ? {
                    materialId: local3207,
                  }
                : {}),
              ...local3199,
              hidden: false,
              locked: false,
              ...(arg1508.color
                ? {
                    color: arg1508.color,
                  }
                : {}),
              ...(local3204
                ? {
                    groupId: local3194.get(local3204),
                    groupName: "子装配",
                  }
                : {}),
              sourceAssemblyPart: {
                version: 1,
                kind: local3191.doorSpec ? "door" : "drawer",
                sourceEntityId: arg1508.id,
                sourceComponentId: arg1508.componentId,
                sourceSku: local3191.sku,
                partIndex: arg1510,
                role: local3202,
                ...(local3208
                  ? {
                      initialName: local3211,
                    }
                  : {}),
                ...(local3207
                  ? {
                      productionMaterialId: local3207,
                    }
                  : {}),
                ...(arg1509.profileSourceId
                  ? {
                      profileSourceId: arg1509.profileSourceId,
                    }
                  : {}),
                ...(local3203
                  ? {
                      side: local3203,
                    }
                  : {}),
                ...(arg1509.drawerStage
                  ? {
                      drawerStage: arg1509.drawerStage,
                    }
                  : {}),
              },
            },
          };
        });
      return {
        source: arg1508,
        parts: local3195,
      };
    }),
    local3188 = new Set(local3186.map((arg1511) => arg1511.id)),
    local3189 = local3187.flatMap((arg1512) => arg1512.parts);
  return (
    arg1504.transact("拆分门或抽屉", (arg1513) => {
      let local3212 = geometryCore_fb(arg1513, local3188);
      arg1513.entities = dimensionGeometry_g(
        arg1513.entities.filter((arg1514) => !local3212.has(arg1514.id)),
        local3212,
      );
      for (let local3213 of arg1513.entities)
        local3185.has(local3213.id) &&
          (delete local3213.groupId, delete local3213.groupName);
      for (let { definition: local3214, entity: local3215 } of local3189)
        ((arg1513.definitions[local3214.id] = local3214),
          arg1513.entities.push(local3215));
    }),
    arg1504.select(
      [...local3185]
        .filter(
          (arg1515) =>
            !local3188.has(arg1515) &&
            arg1504.state.entities.some((arg1516) => arg1516.id === arg1515),
        )
        .concat(local3189.map((arg1517) => arg1517.entity.id)),
    ),
    local3189.map((arg1518) => arg1518.entity)
  );
}
var Class13 = class {
  constructor({
    read: arg1519,
    write: arg1520,
    error: arg1521,
    setIntervalFn: arg1522 = (arg1524, arg1525) =>
      setInterval(arg1524, arg1525),
    clearIntervalFn: arg1523 = (arg1526) => clearInterval(arg1526),
  }) {
    (Object.assign(this, {
      read: arg1519,
      write: arg1520,
      error: arg1521,
      setIntervalFn: arg1522,
      clearIntervalFn: arg1523,
    }),
      (this.last = null),
      (this.busy = false));
  }
  ["configure"]({
    autosaveEnabled: arg1527 = true,
    autosaveMinutes: arg1528 = 30,
  } = {}) {
    (this.clearIntervalFn(this.timer),
      (this.timer = null),
      arg1527 &&
        (this.timer = this.setIntervalFn(
          () => this.tick(),
          Math.max(1, Math.min(1440, arg1528)) * 60000,
        )));
  }
  ["reset"]() {
    ((this.last = null), this.configure(this.settings));
  }
  async ["tick"]() {
    if (this.busy) return;
    let local3216 = this.read();
    if (!(!local3216 || local3216 === this.last)) {
      this.busy = true;
      try {
        (await this.write(local3216), (this.last = local3216));
      } catch (local3217) {
        this.error(local3217);
      } finally {
        this.busy = false;
      }
    }
  }
  ["set"](arg1529) {
    ((this.settings = arg1529), this.configure(arg1529));
  }
};
import * as THREE_29 from "three";
var value41 = new THREE_29.Matrix4().set(
    1,
    0,
    0,
    0,
    0,
    0,
    -1,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    0,
    1,
  ),
  value42 = value41.clone().invert(),
  fn127 = (arg1530) => Number.isFinite(arg1530),
  fn128 = (arg1531) =>
    String(arg1531 || "外部工程").replace(/\.(scene|skp)$/i, ""),
  fn129 = () => crypto.randomUUID(),
  fn130 = (arg1532) => Math.round(arg1532 * 1000000) / 1000000,
  fn131 = (arg1533, arg1534) => ({
    format: arg1533.format,
    sourceHash: arg1533.sha256,
    sourceId: arg1534.id ?? null,
    sourceUid: arg1534.uid ?? null,
    sourceHierarchy: arg1534.hierarchy ?? [],
    sourceDefinition: arg1534.sourceDefinition ?? null,
  });
function fn132(arg1535) {
  if (
    !Array.isArray(arg1535) ||
    arg1535.length !== 16 ||
    arg1535.some((arg1536) => !fn127(arg1536))
  )
    throw Error("内嵌 JSON 位姿矩阵无效");
  let local3218 = value41
      .clone()
      .multiply(new THREE_29.Matrix4().fromArray(arg1535))
      .multiply(value42),
    local3219 = new THREE_29.Vector3(),
    local3220 = new THREE_29.Quaternion(),
    local3221 = new THREE_29.Vector3();
  if (
    (local3218.decompose(local3219, local3220, local3221),
    local3221
      .toArray()
      .some(
        (arg1537) =>
          !fn127(arg1537) ||
          Math.abs(arg1537) < 0.000001 ||
          Math.abs(arg1537) > 10000,
      ))
  )
    throw Error("内嵌 JSON 缩放无效");
  return {
    position: local3219.toArray(),
    quaternion: local3220.toArray(),
    scale: local3221.toArray(),
  };
}
function fn133(arg1538, arg1539, arg1540, arg1541 = 1, arg1542 = null) {
  if (!/^#[0-9a-f]{6}$/i.test(arg1540 || "")) return null;
  let local3222 =
    "import-" +
    arg1539 +
    "-" +
    arg1540.slice(1).toLowerCase() +
    "-" +
    Math.round(arg1541 * 1000) +
    (arg1542 ? "-" + arg1542.slice(0, 12) : "");
  return (
    (arg1538.materials[local3222] ??= {
      id: local3222,
      name: arg1542
        ? "源贴图 " + arg1542.slice(0, 8)
        : "源材质 " + arg1540.toUpperCase(),
      color: arg1540,
      opacity: Math.max(0.02, Math.min(1, arg1541)),
      metalness: 0.1,
      roughness: 0.7,
      ...(arg1542
        ? {
            textureHash: arg1542,
            textureScale: 1,
          }
        : {}),
    }),
    local3222
  );
}
function fn134(arg1543, arg1544) {
  let local3223 = String(arg1543.rotation || "")
    .split(",")
    .map(Number);
  if (local3223.length !== 16 || local3223.some((arg1545) => !fn127(arg1545)))
    throw Error("源旋转矩阵无效");
  let local3224 = new THREE_29.Matrix4().set(...local3223);
  if (!arg1544) {
    let local3230 = arg1543.positionCm || [0, 0, 0];
    if (local3230.length !== 3 || local3230.some((arg1546) => !fn127(arg1546)))
      throw Error("源位置无效");
    ((local3224.elements[12] += local3230[0]),
      (local3224.elements[13] += local3230[1]),
      (local3224.elements[14] += local3230[2]));
  }
  let local3225 = local3224.determinant();
  if (Math.abs(local3225 - 1) > 0.0001)
    throw Error("源矩阵含镜像或非刚性缩放，无法作为参数型材导入");
  let local3226 = value41
      .clone()
      .multiply(local3224)
      .multiply(arg1544 ? new THREE_29.Matrix4() : value42),
    local3227 = new THREE_29.Vector3(),
    local3228 = new THREE_29.Quaternion(),
    local3229 = new THREE_29.Vector3();
  if (
    (local3226.decompose(local3227, local3228, local3229),
    local3229.toArray().some((arg1547) => Math.abs(arg1547 - 1) > 0.0001))
  )
    throw Error("源矩阵缩放不受支持");
  return {
    position: local3227.multiplyScalar(10).toArray().map(fn130),
    quaternion: local3228.toArray().map(fn130),
  };
}
var fn135 = (arg1548) => {
  let local3231 = String(arg1548.color || "");
  return /^#[0-9a-f]{8}$/i.test(local3231)
    ? {
        color: local3231.slice(0, 7),
        opacity: parseInt(local3231.slice(7), 16) / 255,
      }
    : null;
};
function fn136(arg1549, arg1550) {
  let local3232 = arg1550.panelSpecs?.[arg1549.uid]?.thicknessMm;
  if (!fn127(local3232) || local3232 <= 0)
    throw Error("板材厚度无法从源目录组核实");
  return local3232;
}
function fn137(arg1551) {
  return {
    name: fn128(arg1551),
    entities: [],
    connections: [],
    assemblyNodes: [],
    definitions: {},
    materials: {},
    assets: {},
  };
}
function fn138(arg1552, arg1553) {
  if (!arg1552.entities.length)
    throw Error(
      "源文件没有可导入的实体；" +
        arg1553.issues
          .map((arg1554) => arg1554.reason)
          .slice(0, 3)
          .join("；"),
    );
  arg1552.sourceImport = arg1553;
  let local3233 = JSON.stringify({
      format: "aluproject",
      version: 2,
      units: "mm",
      coordinateSystem: "right-handed-z-up",
      ...arg1552,
    }),
    local3234 = new geometryCore_Vb();
  local3234.load(local3233);
  for (let local3235 of Object.values(local3234.state.definitions))
    geometryCore_ia(local3235.meshData);
  return {
    candidate: local3234,
    report: arg1553,
  };
}
async function fn139(arg1555, arg1556, arg1557) {
  let local3236 = fn137(arg1557),
    local3237 = {
      format: arg1555.format,
      sourceHash: arg1555.sha256,
      version: arg1555.version,
      sourceCount: arg1555.objects?.length || 0,
      jsonEntityCount: arg1555.jsonEntities?.length || 0,
      jsonDuplicateCount: 0,
      jsonAssemblyCoveredCount: 0,
      jsonPlacedCount: 0,
      jsonUnplacedCount: 0,
      sourceMachiningCount: 0,
      unconvertedMachiningCount: 0,
      importedCount: 0,
      parametricProfiles: 0,
      genericParts: 0,
      panels: 0,
      sourceConnectionCount: arg1555.connections?.length || 0,
      certifiedConnections: 0,
      issues: [...(arg1555.embeddedIssues || [])],
    };
  if (arg1555.version !== 14 || !Array.isArray(arg1555.objects))
    throw Error("外部工程场景版本或对象表无效");
  let local3238 = new Map(
      (arg1556?.items || [])
        .filter((arg1558) => arg1558.mesh)
        .map((arg1559) => [arg1559.abstractId, arg1559]),
    ),
    local3239 = new Map(
      (arg1556?.items || []).map((arg1560) => [arg1560.abstractId, arg1560]),
    ),
    local3240 = new Map();
  for (let local3245 of arg1556?.items || [])
    local3245.mesh &&
      (local3240.has(local3245.sku) || local3240.set(local3245.sku, []),
      local3240.get(local3245.sku).push(local3245));
  let local3241 = new Map(
      arg1555.objects.map((arg1561) => [String(arg1561.id), arg1561]),
    ),
    local3242 = new Map();
  for (let local3246 of arg1555.jsonEntities || []) {
    let local3247 = local3241.get(String(local3246.id));
    local3247 &&
      local3239.get(local3247.uid)?.sku === local3246.template &&
      local3242.set(String(local3246.id), local3246);
  }
  let local3243 = new Set();
  async function fn333(arg1562) {
    let local3248 = arg1555.embeddedMeshes?.[arg1562];
    if (!local3248) return null;
    let local3249 =
      "import-maycad-" +
      arg1562.replace(/[^a-z0-9_-]/gi, "_") +
      "-" +
      arg1555.sha256.slice(0, 10);
    if (!local3236.definitions[local3249]) {
      let local3250 = local3248.meshData;
      (geometryCore_ia(local3250),
        (local3236.definitions[local3249] = {
          id: local3249,
          kind: "part",
          category: "IMPORTED",
          name: local3248.name,
          sku: local3248.visualSku || "",
          sourceHash: "maycad-catalog:" + local3248.sourceCatalogHash,
          meshHash: await fn140(local3250),
          bounds: local3250.bounds,
          meshData: local3250,
          sourceImport: {
            sourceUid: arg1562,
            nonparametric: true,
            ignoredEmptyPieces: local3248.emptyPiecesIgnored,
          },
        }));
    }
    return local3236.definitions[local3249];
  }
  for (let local3251 of arg1555.objects)
    try {
      let local3252 = {
        id: fn129(),
        name: local3251.name || local3251.type || "外部对象",
        type: "component",
        hidden: false,
        locked: false,
        sourceRef: {
          ...fn131(arg1555, local3251),
          parent: local3251.parent || null,
          bomExclude: !!local3251.bomExclude,
          comment: local3251.comment || "",
          accessories: local3251.accessories || null,
        },
      };
      (arg1555.accessorySubcomponents?.[local3251.uid] &&
        (local3252.sourceRef.sourceSubcomponents =
          arg1555.accessorySubcomponents[local3251.uid]),
        (local3251.sliceTop ||
          local3251.sliceBottom ||
          local3251.holeSlotCount) &&
          (local3252.sourceRef.sourceOperations = {
            sliceTop: local3251.sliceTop || null,
            sliceBottom: local3251.sliceBottom || null,
            holeSlots: local3251.holeSlots || [],
          }));
      let local3253 =
        local3242.get(String(local3251.id))?.data?.machining || [];
      if (local3253.length) {
        ((local3252.sourceRef.sourceMachining = local3253),
          (local3237.sourceMachiningCount += local3253.length));
        let local3254 = local3253.filter(
          (arg1563) =>
            Array.isArray(arg1563.matrix) && arg1563.matrix.length === 16,
        );
        local3254.length &&
          ((local3237.unconvertedMachiningCount += local3254.length),
          local3237.issues.push({
            sourceId: local3251.id,
            uid: local3251.uid,
            reason:
              "源工艺 " +
              local3254.length +
              " 项尚未生成本机真实孔/切面，原始参数已保留在对象来源中",
          }));
      }
      if (
        (local3251.group && (local3252.groupName = local3251.group),
        local3251.type === "Profile")
      ) {
        let local3255 = local3238.get(local3251.uid),
          local3256 = local3255 ? null : await fn333(local3251.uid);
        if (!local3255 && !local3256)
          throw Error("目录无真实网格：" + (local3251.uid || "无UID"));
        let local3257 = Number(local3251.heightCm) * 10;
        if (
          !fn127(local3257) ||
          local3257 <= 0 ||
          Math.abs(local3257 * 2 - Math.round(local3257 * 2)) > 0.00001
        )
          throw Error("源长度不能无损映射 0.5 mm 参数型材");
        local3255 &&
          !local3236.definitions[local3255.id] &&
          (local3236.definitions[local3255.id] = await arg1556.load(
            local3255.id,
          ));
        let local3258 = fn134(local3251, false),
          local3259 = fn135(local3251);
        if (
          (Object.assign(local3252, local3258, {
            componentId: local3255?.id || local3256.id,
          }),
          local3255)
        )
          ((local3252.length = local3257), local3237.parametricProfiles++);
        else {
          let local3260 = local3256.bounds.size[2];
          if (!fn127(local3260) || local3260 <= 0)
            throw Error("源通用网格纵向尺寸无效");
          ((local3252.scale = [1, 1, local3257 / local3260]),
            local3237.genericParts++,
            local3237.issues.push({
              sourceId: local3251.id,
              uid: local3251.uid,
              reason:
                "源截面与标准目录尺寸不一致，按真实网格恢复为通用组件；不能使用参数槽/孔吸附",
            }));
        }
        ((local3251.sliceTop ||
          local3251.sliceBottom ||
          local3251.holeSlotCount) &&
          local3237.issues.push({
            sourceId: local3251.id,
            uid: local3251.uid,
            reason: "源型材存在斜切或孔附件；本次仅恢复直杆主体，工艺待核对",
          }),
          local3259 &&
            (local3252.materialId = fn133(
              local3236,
              "maycad",
              local3259.color,
              local3259.opacity,
            )),
          local3236.entities.push(local3252));
      } else {
        if (local3251.type === "Panel") {
          let local3261 = local3251.contourCm;
          if (
            !Array.isArray(local3261) ||
            local3261.length < 3 ||
            local3261.some(
              (arg1564) =>
                arg1564.length !== 3 ||
                arg1564.some((arg1565) => !fn127(arg1565)),
            )
          )
            throw Error("板材轮廓无效");
          let local3262 = fn136(local3251, arg1555),
            local3263 = fn134(local3251, true),
            local3264 = fn135(local3251),
            local3265 = new THREE_29.Vector3(0, 0, 1).applyQuaternion(
              new THREE_29.Quaternion(...local3263.quaternion),
            ),
            local3266 = (arg1555.connections || []).filter(
              (arg1566) =>
                String(arg1566.srcId) === String(local3251.id) ||
                String(arg1566.dstId) === String(local3251.id),
            ),
            local3267 = [
              ...new Set(
                local3266.flatMap((arg1567) =>
                  [
                    ...String(arg1567.data || "").matchAll(
                      /CT_PANEL_(FACE|EDGE)_TO_SLOT/g,
                    ),
                  ].map((arg1568) => arg1568[1]),
                ),
              ),
            ];
          if (local3267.length === 1 && local3267[0] === "FACE") {
            let local3268 = (local3251.pseudoNormals || [])
                .filter(
                  (arg1569) => arg1569.length === 3 && arg1569.every(fn127),
                )
                .map((arg1570) => new THREE_29.Vector3(...arg1570).normalize()),
              local3269 = local3268[0]
                ?.clone()
                .negate()
                .transformDirection(value41);
            !local3269 ||
            local3268.some((arg1571) => arg1571.dot(local3268[0]) < 0.999) ||
            Math.abs(local3265.dot(local3269)) < 0.999
              ? (local3237.issues.push({
                  sourceId: local3251.id,
                  uid: local3251.uid,
                  reason: "面连接板法向不唯一；板厚按中面放置，需核对",
                }),
                (local3263.position = local3263.position.map(
                  (arg1572, arg1573) =>
                    fn130(
                      arg1572 -
                        (local3265.getComponent(arg1573) * local3262) / 2,
                    ),
                )))
              : ((local3262 *= Math.sign(local3265.dot(local3269))),
                (local3252.sourceRef.panelThicknessMode = "single-sided-face"));
          } else
            (local3267.length > 1 &&
              local3237.issues.push({
                sourceId: local3251.id,
                uid: local3251.uid,
                reason: "板同时存在面/边连接；厚度按中面放置，需核对",
              }),
              (local3263.position = local3263.position.map((arg1574, arg1575) =>
                fn130(
                  arg1574 - (local3265.getComponent(arg1575) * local3262) / 2,
                ),
              )),
              (local3252.sourceRef.panelThicknessMode = "centered"));
          (Object.assign(local3252, local3263, {
            type: "face",
            polygon: local3261.map((arg1576) => [
              fn130(arg1576[0] * 10),
              fn130(arg1576[1] * 10),
            ]),
            holes: [],
            depth: local3262,
          }),
            delete local3252.componentId,
            local3264 &&
              (local3252.materialId = fn133(
                local3236,
                "maycad",
                local3264.color,
                local3264.opacity,
              )),
            local3236.entities.push(local3252),
            local3237.panels++);
        } else {
          let local3270 = local3238.get(local3251.uid),
            local3271 = local3270 ? null : await fn333(local3251.uid);
          if (!local3270 && !local3271)
            throw Error("目录无真实网格：" + (local3251.uid || "无UID"));
          local3270 &&
            !local3236.definitions[local3270.id] &&
            (local3236.definitions[local3270.id] = await arg1556.load(
              local3270.id,
            ));
          let local3272 = local3242.get(String(local3251.id));
          if (!local3272?.matrix?.length)
            throw Error("附件依附位姿缺失，不能按 XML 原点放置");
          (Object.assign(local3252, fn132(local3272.matrix), {
            componentId: local3270?.id || local3271.id,
          }),
            (local3252.sourceRef.worldPoseSource = "embedded-json"));
          let local3273 = fn135(local3251);
          (local3273 &&
            (local3252.materialId = fn133(
              local3236,
              "maycad",
              local3273.color,
              local3273.opacity,
            )),
            local3236.entities.push(local3252),
            local3237.genericParts++,
            local3271?.sourceImport?.ignoredEmptyPieces &&
              local3237.issues.push({
                sourceId: local3251.id,
                uid: local3251.uid,
                reason:
                  "源目录有 " +
                  local3271.sourceImport.ignoredEmptyPieces +
                  " 个完全空的子件，真实非空网格已恢复",
              }));
        }
      }
      local3243.add(String(local3251.id));
    } catch (local3274) {
      local3237.issues.push({
        sourceId: local3251.id ?? null,
        uid: local3251.uid ?? null,
        reason: local3274.message,
      });
    }
  let local3244 = (arg1555.connections || [])
    .map((arg1577) => arg1577.data || "")
    .join("|");
  for (let [local3275, local3276] of (arg1555.jsonEntities || []).entries()) {
    let local3277 = local3241.get(String(local3276.id)),
      local3278 = local3277 && local3239.get(local3277.uid)?.sku;
    if (
      local3278 &&
      local3278 === local3276.template &&
      local3243.has(String(local3276.id))
    ) {
      local3237.jsonDuplicateCount++;
      continue;
    }
    if (
      local3277?.type === "SlotAccessory" &&
      local3243.has(String(local3276.id)) &&
      arg1555.accessorySubcomponents?.[local3277.uid]?.includes(
        local3276.template,
      )
    ) {
      local3237.jsonAssemblyCoveredCount++;
      continue;
    }
    try {
      let local3279 = local3240.get(local3276.template) || [];
      if (
        (local3279.length > 1 &&
          (local3279 = local3279.filter((arg1578) =>
            local3244.includes(arg1578.abstractId),
          )),
        local3279.length !== 1)
      )
        throw Error(
          local3279.length
            ? "同 SKU 对应多个目录定义，源连接无法唯一识别"
            : "内嵌 JSON 模板没有唯一真实网格",
        );
      let local3280 = local3279[0],
        local3281 = fn132(local3276.matrix);
      local3236.definitions[local3280.id] ||
        (local3236.definitions[local3280.id] = await arg1556.load(
          local3280.id,
        ));
      let local3282 = {
        id: fn129(),
        type: "component",
        name: local3280.name,
        componentId: local3280.id,
        ...local3281,
        hidden: false,
        locked: false,
        sourceRef: {
          format: "maycad-json-generated",
          sourceHash: arg1555.sha256,
          sourceId: local3276.id,
          sourceJsonIndex: local3275,
          template: local3276.template,
          ...(local3276.data
            ? {
                sourceData: local3276.data,
              }
            : {}),
        },
      };
      (local3236.entities.push(local3282),
        local3237.genericParts++,
        local3237.jsonPlacedCount++);
    } catch (local3283) {
      (local3237.jsonUnplacedCount++,
        local3237.issues.push({
          sourceId: "JSON:" + local3275 + " / " + local3276.id,
          uid: local3276.template,
          reason: local3283.message,
        }));
    }
  }
  return (
    (local3237.importedCount = local3236.entities.length),
    local3237.sourceConnectionCount &&
      local3237.issues.push({
        reason:
          local3237.sourceConnectionCount +
          " 条外部连接仅记录来源，未认证为本机安装/孔加工",
      }),
    (local3237.sourceConnections = arg1555.connections || []),
    fn138(local3236, local3237)
  );
}
async function fn140(arg1579) {
  let local3284 = new TextEncoder().encode(JSON.stringify(arg1579));
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", local3284))]
    .map((arg1580) => arg1580.toString(16).padStart(2, "0"))
    .join("");
}
async function fn141(arg1581, arg1582) {
  if (
    !Array.isArray(arg1581.objects) ||
    !["SketchUp 2022 C API"].includes(arg1581.version) ||
    ![0, 1].includes(arg1581.loadStatus)
  )
    throw Error("SKP 解析结果版本或加载状态无效");
  let local3285 = fn137(arg1582),
    local3286 = {
      format: "skp",
      sourceHash: arg1581.sha256,
      version: arg1581.version,
      loadStatus: arg1581.loadStatus,
      sourceCount: arg1581.objects.length,
      importedCount: 0,
      parametricProfiles: 0,
      genericParts: 0,
      panels: 0,
      textureCount: Object.keys(arg1581.assets || {}).length,
      certifiedConnections: 0,
      rootCounts: arg1581.rootCounts,
      issues: [...(arg1581.issues || [])],
    };
  for (let [local3287, local3288] of Object.entries(arg1581.assets || {})) {
    if (
      !/^[a-f0-9]{64}$/.test(local3287) ||
      local3288.hash !== local3287 ||
      local3288.mime !== "image/png" ||
      typeof local3288.data != "string" ||
      local3288.size <= 0 ||
      local3288.size > 20 * 1024 * 1024
    )
      throw Error("SKP 贴图资源结构无效");
    local3285.assets[local3287] = {
      ...local3288,
      name: "SKP 贴图 " + local3287.slice(0, 8),
    };
  }
  for (let [local3289, local3290] of arg1581.objects.entries())
    try {
      if (
        !Array.isArray(local3290.parts) ||
        !local3290.parts.length ||
        !Array.isArray(local3290.positionMm) ||
        local3290.positionMm.length !== 3 ||
        local3290.positionMm.some((arg1583) => !fn127(arg1583))
      )
        throw Error("组件网格或位置缺失");
      let local3291 = [],
        local3292 = {},
        local3293 = new THREE_29.Box3();
      for (let local3298 of local3290.parts) {
        let local3299 = {
          positions: local3298.positions,
          indices: local3298.indices,
        };
        (Array.isArray(local3298.uvs) &&
          local3298.uvs.length === (local3298.positions.length / 3) * 2 &&
          (local3299.uvs = local3298.uvs),
          local3291.push(local3299));
        for (
          let local3301 = 0;
          local3301 < local3299.positions.length;
          local3301 += 3
        )
          local3293.expandByPoint(
            new THREE_29.Vector3(
              ...local3299.positions.slice(local3301, local3301 + 3),
            ),
          );
        if (local3298.textureHash && !local3285.assets[local3298.textureHash])
          throw Error("SKP 面材质引用了缺失贴图");
        let local3300 = fn133(
          local3285,
          "skp",
          local3298.color,
          local3298.opacity ?? 1,
          local3298.textureHash,
        );
        local3300 && (local3292[String(local3291.length - 1)] = local3300);
      }
      if (local3293.isEmpty()) throw Error("组件网格为空");
      let local3294 = {
          min: local3293.min.toArray(),
          max: local3293.max.toArray(),
          size: local3293.getSize(new THREE_29.Vector3()).toArray(),
        },
        local3295 = {
          format: "alu-display-mesh",
          version: 1,
          units: "mm",
          axis: "Z",
          bounds: local3294,
          parts: local3291,
        };
      geometryCore_ia(local3295);
      let local3296 =
          "import-skp-" + local3289 + "-" + arg1581.sha256.slice(0, 12),
        local3297 = await fn140(local3295);
      ((local3285.definitions[local3296] = {
        id: local3296,
        kind: "part",
        category: "IMPORTED",
        name: local3290.name || "SKP组件 " + (local3289 + 1),
        sku: "",
        sourceHash: "skp:" + arg1581.sha256,
        meshHash: local3297,
        bounds: local3294,
        meshData: local3295,
        partMaterials: local3292,
        sourceImport: {
          hierarchy: local3290.hierarchy || [],
          sourceDefinition: local3290.sourceDefinition || null,
        },
      }),
        local3285.entities.push({
          id: fn129(),
          type: "component",
          name: local3290.name || "SKP组件 " + (local3289 + 1),
          componentId: local3296,
          position: local3290.positionMm,
          quaternion: [0, 0, 0, 1],
          hidden: !!local3290.hidden,
          locked: false,
          sourceRef: fn131(arg1581, local3290),
          groupName: local3290.hierarchy?.slice(0, -1).join(" / ") || void 0,
        }),
        local3286.genericParts++);
    } catch (local3302) {
      local3286.issues.push({
        sourceId: local3289,
        sourceHierarchy: local3290.hierarchy || [],
        reason: local3302.message,
      });
    }
  return (
    (local3286.importedCount = local3285.entities.length),
    arg1581.loadStatus === 1 &&
      local3286.issues.push({
        reason:
          "源 SKP 使用较新的保存版本；本机 2022 C API 已成功读取，请核对外观",
      }),
    fn138(local3285, local3286)
  );
}
async function fn142(arg1584, arg1585, arg1586) {
  if (!arg1584 || !/^([a-f0-9]{64})$/i.test(arg1584.sha256 || ""))
    throw Error("外部源文件校验信息缺失");
  if (arg1584.format === "maycad-scene")
    return fn139(arg1584, arg1585, arg1586);
  if (arg1584.format === "skp") return fn141(arg1584, arg1586);
  throw Error("不支持的外部工程格式");
}
async function fn143(arg1587) {
  ((arg1587.projectEpoch = (arg1587.projectEpoch || 0) + 1),
    arg1587.doc.emit("project-context", {
      epoch: arg1587.projectEpoch,
      projectId: arg1587.doc.state.licenseProjectId || null,
    }),
    arg1587.input.activate("select"),
    arg1587.library.close(),
    (arg1587.editingGroup = null),
    (arg1587.boardEditContour = null),
    (arg1587.drawerPartSelection = null),
    arg1587.viewport.setBoardEdit(null));
  let local3303 = arg1587.doc.state.projectSelections || {},
    local3304 =
      arg1587.catalog.items.find(
        (arg1588) =>
          arg1588.abstractId === "PROF30-PUBLIC-3030L" && arg1588.mesh,
      ) ||
      arg1587.catalog.items.find(
        (arg1589) => arg1589.abstractId === "PROF30-3030L" && arg1589.mesh,
      ) ||
      arg1587.catalog.items.find(
        (arg1590) => arg1590.kind === "profile" && arg1590.mesh,
      ),
    local3305 =
      arg1587.doc.state.definitions[local3303.profileId]?.kind === "profile"
        ? arg1587.doc.state.definitions[local3303.profileId]
        : arg1587.catalog.items.find(
            (arg1591) =>
              arg1591.id === local3303.profileId &&
              arg1591.kind === "profile" &&
              arg1591.mesh,
          );
  ((arg1587.activeDefinition = local3305
    ? local3305.meshData
      ? local3305
      : await arg1587.catalog.load(local3305.id)
    : local3304
      ? await arg1587.catalog.load(local3304.id)
      : null),
    (arg1587.materials.pendingMaterial = null));
  let local3306 = local3303.materialId;
  ((arg1587.materials.currentId =
    local3306 &&
    (materialAssets_BUILTIN_MATERIALS[local3306] ||
      arg1587.doc.state.materials?.[local3306])
      ? local3306
      : null),
    arg1587.doc.emit("material-current", arg1587.materials.currentId || ""));
}
appLogger_a();
var value43 = {
    THREE: THREE_2,
    doc: new geometryCore_Vb(),
    catalog: new geometryCore_ha(),
    toolkit: geometryBake_e,
    makeEntity: geometryCore_Wb,
    editingGroup: null,
    editingBoardId: null,
    boardEditContour: null,
    gridStep: 5,
  },
  value44 = document.querySelector("#recent-boot"),
  fn144 = (arg1592) => {
    value44?.isConnected &&
      (value44.querySelector(".recent-status").textContent =
        "工作台启动失败：" +
        (arg1592?.message || String(arg1592)) +
        "。请关闭窗口后重试。");
  };
(window.addEventListener("error", (arg1593) =>
  fn144(arg1593.error || arg1593.message),
),
  window.addEventListener("unhandledrejection", (arg1594) =>
    fn144(arg1594.reason),
  ));
var value45 = value43.doc.transact.bind(value43.doc);
value43.doc.transact = (...arg1595) => {
  if (value43.boardMode?.active && !value43.boardMode.committing)
    throw Error("板材面添加模式中只能生成或更新板材面");
  return value45(...arg1595);
};
var value46 = value43.doc.transactEntities.bind(value43.doc);
((value43.doc.transactEntities = (...arg1596) => {
  if (value43.boardMode?.active && !value43.boardMode.committing)
    throw Error("板材面添加模式中只能生成或更新板材面");
  return value46(...arg1596);
}),
  (value43.machining = new profileMachiningMesh_ProfileMachiningMeshBuilder(
    value43,
  )),
  (value43.connectionInstaller = new projectContainer_g(value43)),
  (value43.installedConnectionStatus = (arg1597, arg1598) => {
    let local3307 = hardwareGeometry_r(
      arg1597,
      arg1598,
      value43.connectionRecipes,
    );
    return local3307.state === "valid" &&
      arg1598.purpose !== "machining-plan" &&
      !value43.machining.readyFor(arg1598, arg1597)
      ? {
          state: "invalid",
          reason: "孔加工实体生成中",
        }
      : local3307;
  }),
  (value43.materials = new materialAssets_MaterialManager(value43)),
  (value43.ui = new appLogger_o(value43)),
  (value43.docks = new Class12(value43)),
  (value43.host = new Class1(value43)),
  (value43.viewport = new Class8(value43, document.querySelector("#viewport"))),
  value43.ui.viewGizmo &&
    ((value43.viewport.viewGizmo = value43.ui.viewGizmo),
    value43.ui.viewGizmo.sync()),
  (value43.input = new Class10(value43)),
  (value43.library = new Class11(value43)),
  (value43.materialRail = fn45(value43)));
try {
  let local3308 = window.desktop
    ? await window.desktop.readShortcuts()
    : JSON.parse(localStorage.getItem("alu-shortcuts-v1") || "null");
  appLogger_g(local3308 || appLogger_e());
} catch (local3309) {
  (value43.ui.message(
    "快捷键设置读取失败，已使用默认值：" + local3309.message,
    true,
  ),
    appLogger_g(appLogger_e()));
}
try {
  await fn93();
} catch (local3310) {
  value43.ui.message(
    "手动加工输入记忆读取失败，已使用默认值：" + local3310.message,
    true,
  );
}
(window.desktop?.onShortcutsChanged((arg1599) => {
  try {
    (appLogger_g(arg1599), value43.refreshUI());
  } catch (local3311) {
    value43.ui.message("其他窗口的快捷键设置无效：" + local3311.message, true);
  }
}),
  (value43.viewport.style = new displaySettings_DisplaySettingsController(
    value43.viewport,
  )),
  await value43.viewport.style.load(),
  value43.host.tools.set("select", {
    owner: "kernel",
    factory: fn43,
  }),
  value43.host.tools.set("paste", {
    owner: "kernel",
    factory: profilePlacement_i,
  }),
  value43.host.tools.set("drawer", {
    owner: "kernel",
    factory: drawerDialogCore_drawerPlacementTool,
  }),
  value43.host.tools.set("door", {
    owner: "kernel",
    factory: fn55,
  }),
  value43.host.tools.set("three-way", {
    owner: "kernel",
    factory: fn56,
  }),
  value43.host.tools.set("end-cap", {
    owner: "kernel",
    factory: fn60,
  }),
  value43.host.tools.set("floor", {
    owner: "kernel",
    factory: fn61,
  }),
  value43.host.tools.set("shaft-guard", {
    owner: "kernel",
    factory: fn74,
  }),
  value43.host.tools.set("shelf-support", {
    owner: "kernel",
    factory: fn75,
  }),
  value43.host.tools.set("rail-accessory", {
    owner: "kernel",
    factory: fn76,
  }),
  value43.host.tools.set("angle-profile", {
    owner: "kernel",
    factory: fn85,
  }),
  value43.host.tools.set("angle-slice", {
    owner: "kernel",
    factory: fn89,
  }),
  (value43.renderInspector = () => fn120(value43)),
  (value43.refreshUI = () => {
    (value43.ui.menus(),
      window.desktop?.accountMe &&
        document.querySelector("#menubar").append(
          appLogger_m("button", {
            class: "account-entry",
            text: "个人中心",
            onclick: () => value43.command("account"),
          }),
        ),
      value43.ui.toolbars(),
      fn120(value43));
    let local3312 = document.querySelector("#plugin-panels");
    local3312.replaceChildren();
    for (let local3313 of value43.host.panels.values()) {
      let local3314 = appLogger_m("div", {
          class: "plugin-panel",
        }),
        local3315 = appLogger_m(
          "section",
          {
            class: "dock",
            "data-dock-module": local3313.id,
          },
          appLogger_m("h2", {
            text: local3313.title,
          }),
          local3314,
        );
      local3312.append(local3315);
      try {
        local3313.render(local3314);
      } catch (local3316) {
        local3314.textContent = "面板加载失败：" + local3316.message;
      }
    }
    (value43.docks.apply(), value43.materialRail?.refresh());
  }));
function fn145(arg1600, arg1601, arg1602 = "application/octet-stream") {
  let local3317 = URL.createObjectURL(
    new Blob([arg1601], {
      type: arg1602,
    }),
  );
  (appLogger_m("a", {
    href: local3317,
    download: arg1600,
  }).click(),
    setTimeout(() => URL.revokeObjectURL(local3317), 2000));
}
value43.exportText = async (arg1603, arg1604) =>
  window.desktop
    ? window.desktop.exportText(arg1603, arg1604)
    : fn145(arg1603, arg1604, "text/plain;charset=utf-8");
async function fn146(arg1605) {
  if (!arg1605?.external) return;
  let local3318 = value43.doc.state,
    local3319 = arg1605.path?.split(/[\\/]/).pop() || "外部工程",
    { candidate: local3320, report: local3321 } = await fn142(
      arg1605.external,
      value43.catalog,
      local3319,
    );
  ((local3321.sourcePath = arg1605.path || null),
    (local3320.state.sourceImport = local3321));
  let local3322 =
      local3321.format === "maycad-scene" ? "铝型材工程" : "SketchUp",
    local3323 = appLogger_m(
      "div",
      {},
      appLogger_m("p", {
        text:
          local3319 +
          " · " +
          local3322 +
          "。已恢复 " +
          local3321.importedCount +
          " 个对象：可编辑长度的型材 " +
          local3321.parametricProfiles +
          " 根、板件 " +
          local3321.panels +
          " 件、保留原网格的普通组件 " +
          local3321.genericParts +
          " 件。",
      }),
      appLogger_m("p", {
        text:
          "" +
          (local3321.jsonPlacedCount
            ? "另恢复已定位的配件五金 " + local3321.jsonPlacedCount + " 件。"
            : "") +
          (local3321.jsonUnplacedCount
            ? "有 " +
              local3321.jsonUnplacedCount +
              " 件配件无法确认位置，未放入画布。"
            : "") +
          (local3321.unconvertedMachiningCount
            ? "有 " +
              local3321.unconvertedMachiningCount +
              " 项源孔或切面尚未转成可编辑加工。"
            : "") +
          (local3321.sourceConnectionCount
            ? "源连接 " +
              local3321.sourceConnectionCount +
              " 条仅保留记录，尚未作为本机安装连接。"
            : "") +
          "保存时将另存为 .YJL，不覆盖来源文件。" +
          (value43.doc.dirty ? "当前工程尚未保存，导入会替换当前画布。" : ""),
      }),
    );
  if (local3321.issues.length) {
    let local3324 = appLogger_m("ul");
    for (let local3325 of local3321.issues.slice(0, 40))
      local3324.append(
        appLogger_m("li", {
          text:
            (local3325.sourceId ??
              local3325.sourceHierarchy?.join("/") ??
              "来源") +
            " " +
            (local3325.uid || "") +
            "：" +
            local3325.reason,
        }),
      );
    local3323.append(
      appLogger_m(
        "details",
        {},
        appLogger_m("summary", {
          text:
            "查看 " +
            local3321.issues.length +
            " 项待核对明细" +
            (local3321.issues.length > 40
              ? "（显示前 40 项，完整收据保存在工程中）"
              : ""),
        }),
        local3324,
      ),
    );
  }
  if (
    !(await new Promise((arg1606) => {
      let local3326 = false;
      value43.ui
        .dialog("导入外部工程 · 校验结果", local3323, {
          width: 760,
          buttons: [
            {
              label: "取消",
              run: (arg1607) => arg1607.close(),
            },
            {
              label: "导入此工程",
              primary: true,
              run: (arg1608) => {
                ((local3326 = true), arg1608.close());
              },
            },
          ],
        })
        .addEventListener("close", () => arg1606(local3326));
    }))
  )
    return false;
  if (value43.doc.state !== local3318)
    throw Error("等待导入时当前工程已变化，请重新导入");
  return (await fn151())
    ? (value43.input.activate("select"),
      value43.doc.load(local3320.serialize()),
      await fn143(value43),
      (value43.doc.dirty = true),
      await window.desktop?.acceptProject(null),
      window.desktop?.dirty(true),
      value43.autosave.reset(),
      value43.viewport.fit(),
      fn120(value43),
      value43.ui.message(
        "已导入 " +
          local3321.importedCount +
          " 个对象；" +
          local3321.issues.length +
          " 项见工程来源收据，请另存为 .YJL",
      ),
      true)
    : false;
}
async function fn147(arg1609, arg1610 = false) {
  return new Promise((arg1611) => {
    let local3327 = appLogger_m("input", {
      type: "file",
      accept: arg1609,
    });
    ((local3327.onchange = async () =>
      arg1611(
        arg1610
          ? new Uint8Array(await local3327.files[0].arrayBuffer())
          : await local3327.files[0].text(),
      )),
      (local3327.oncancel = () => arg1611(null)),
      local3327.click());
  });
}
var value47 = null;
async function fn148(arg1612) {
  if (!window.desktop)
    return {
      preview: null,
      warning: null,
    };
  try {
    let { renderProductThumbnail: local3328 } =
        await import("./modules/features/product-thumbnail.js"),
      local3329 = await local3328(JSON.parse(arg1612), value43, {
        width: 384,
        height: 384,
        view: "iso",
        circle: true,
      }),
      local3330 = Uint8Array.from(
        atob(local3329.slice(local3329.indexOf(",") + 1)),
        (arg1613) => arg1613.charCodeAt(0),
      );
    if (local3330.length > 1024 * 1024) throw Error("预览图超过 1 MB");
    return {
      preview: local3330,
      warning: null,
    };
  } catch (local3331) {
    return {
      preview: null,
      warning: "文件预览生成失败：" + local3331.message,
    };
  }
}
function fn149(arg1614) {
  if (!arg1614.bomPurchase?.overrides?.length) return null;
  let local3332 = profileCatalog_computeProfileCatalogBom(arg1614, {
    recipes: value43.connectionRecipes,
  });
  return machiningFeatures_reconcilePurchaseOverrides(
    local3332,
    arg1614.bomPurchase,
  );
}
async function fn150(arg1615 = false) {
  let local3333 = fn149(value43.doc.state);
  local3333?.changed &&
    value43.doc.transact("同步当前模型采购设置", (arg1616) => {
      arg1616.bomPurchase = local3333.purchase;
    });
  let local3334 = value43.doc.serialize(),
    local3335 = await fn148(local3334),
    local3336 = crypto.randomUUID(),
    local3337 = JSON.stringify({
      ...JSON.parse(local3334),
      licenseProjectId: local3336,
    }),
    local3338,
    local3339;
  try {
    ((local3338 = await projectContainer_c(local3334, {
      preview: local3335.preview,
    })),
      (local3339 = await projectContainer_c(local3337, {
        preview: local3335.preview,
      })));
  } catch (local3342) {
    if (!local3335.preview) throw local3342;
    ((local3338 = await projectContainer_c(local3334)),
      (local3339 = await projectContainer_c(local3337)),
      (local3335.warning = "文件预览未写入：" + local3342.message));
  }
  let local3340;
  if (
    (window.desktop
      ? (local3340 = await (
          arg1615 ? window.desktop.saveProjectAs : window.desktop.saveProject
        )(local3338, value43.doc.state.name, {
          id: local3336,
          bytes: local3339,
        }))
      : (fn145(value43.doc.state.name + ".YJL", local3338),
        (local3340 = {
          path: value43.doc.state.name,
          licenseProjectId: null,
        })),
    !local3340)
  )
    return false;
  let local3341 = value43.doc.serialize() === local3334;
  return (
    (value43.doc.state.name = local3340.path
      .split(/[\\/]/)
      .pop()
      .replace(/\.(aluproject|yujing|yjl)$/i, "")),
    (value43.projectExtension = ".YJL"),
    local3340.licenseProjectId &&
      value43.doc.forkLicenseProject(local3340.licenseProjectId),
    local3341 && (value43.doc.dirty = false),
    window.desktop?.dirty(value43.doc.dirty),
    fn120(value43),
    value43.ui.message(
      local3335.warning ? "工程已保存，但" + local3335.warning : "工程已保存",
      !!local3335.warning,
    ),
    local3341 && !value43.doc.dirty
  );
}
async function fn151() {
  if (!value43.doc.dirty) return true;
  let local3343 = value43.doc.state,
    local3344 = window.desktop?.confirmProjectReplace
      ? await window.desktop.confirmProjectReplace()
      : confirm("当前工程尚未保存。保存后打开另一工程？")
        ? "save"
        : "cancel";
  if (value43.doc.state !== local3343)
    throw Error("确认期间当前工程已变化，请重新打开");
  return local3344 === "discard" || (local3344 === "save" && (await fn150()));
}
function fn152() {
  let local3345 = appLogger_h(),
    local3346 = appLogger_m("p", {
      class: "muted",
      text: "点击按键框，再按新的组合键；同一命令可清除或恢复默认。",
    }),
    local3347 = appLogger_m("div", {
      class: "shortcut-settings",
    }),
    fn334 = () => {
      local3347.replaceChildren();
      for (let local3348 of appLogger_d) {
        let local3349 = appLogger_m("input", {
          type: "text",
          readonly: "",
          "aria-label": local3348.label + "快捷键",
        });
        ((local3349.value =
          (local3345.bindings[local3348.id] || []).join(" / ") || "未设置"),
          local3349.addEventListener("keydown", (arg1617) => {
            (arg1617.preventDefault(), arg1617.stopPropagation());
            let local3351 = appLogger_i(arg1617);
            if (!local3351) {
              local3346.textContent =
                "该按键用于系统、文本输入或尺寸输入，请换一个组合";
              return;
            }
            try {
              let local3352 = structuredClone(local3345);
              ((local3352.bindings[local3348.id] = [local3351]),
                (local3345 = appLogger_f(local3352)),
                (local3346.textContent =
                  "“" +
                  local3348.label +
                  "”已设为 " +
                  local3351 +
                  "，保存后生效"),
                fn334());
            } catch (local3353) {
              local3346.textContent = local3353.message;
            }
          }));
        let local3350 = appLogger_m("button", {
          type: "button",
          text: "清除",
          onclick: () => {
            ((local3345.bindings[local3348.id] = []),
              (local3346.textContent =
                "已清除“" + local3348.label + "”的快捷键，保存后生效"),
              fn334());
          },
        });
        local3347.append(
          appLogger_m(
            "div",
            {
              class: "property-row",
            },
            appLogger_m("span", {
              text: local3348.label,
            }),
            local3349,
            local3350,
          ),
        );
      }
    };
  (fn334(),
    value43.ui.dialog(
      "快捷键设置",
      appLogger_m(
        "div",
        {
          class: "help",
        },
        local3346,
        local3347,
      ),
      {
        width: 650,
        buttons: [
          {
            label: "恢复默认",
            run: () => {
              ((local3345 = appLogger_e()),
                (local3346.textContent = "已恢复默认组合，保存后生效"),
                fn334());
            },
          },
          {
            label: "取消",
            run: (arg1618) => arg1618.close(),
          },
          {
            label: "保存设置",
            primary: true,
            run: async (arg1619) => {
              try {
                let local3354 = appLogger_f(local3345);
                (window.desktop
                  ? await window.desktop.writeShortcuts(local3354)
                  : localStorage.setItem(
                      "alu-shortcuts-v1",
                      JSON.stringify(local3354),
                    ),
                  appLogger_g(local3354),
                  arg1619.close(),
                  value43.refreshUI(),
                  value43.ui.message("快捷键设置已保存"));
              } catch (local3355) {
                local3346.textContent = "保存失败：" + local3355.message;
              }
            },
          },
        ],
      },
    ));
}
((value43.autosave = new Class13({
  read: () => (value43.doc.dirty ? value43.doc.serialize() : null),
  write: async (arg1620) => {
    let local3356 = await fn148(arg1620),
      local3357;
    try {
      local3357 = await projectContainer_c(arg1620, {
        preview: local3356.preview,
      });
    } catch (local3358) {
      if (!local3356.preview) throw local3358;
      ((local3357 = await projectContainer_c(arg1620)),
        (local3356.warning = "文件预览未写入：" + local3358.message));
    }
    if (window.desktop) await window.desktop.autosave(local3357);
    else {
      let local3359 = "";
      for (let local3360 of local3357)
        local3359 += String.fromCharCode(local3360);
      localStorage.setItem("alu-recovery-yujing", btoa(local3359));
    }
    local3356.warning &&
      value43.ui.message("自动保存成功，但" + local3356.warning, true);
  },
  error: (arg1621) =>
    value43.ui.message("自动保存失败：" + arg1621.message, true),
})),
  value43.autosave.set(value43.viewport.style.settings),
  value43.doc.on("change", () => {
    window.desktop?.dirty(value43.doc.dirty);
  }),
  value43.doc.on("change", () => {
    let local3361 = value43.doc.state;
    value43.machining
      .prepareState(local3361)
      .then((arg1622) => {
        arg1622 && value43.doc.state === local3361 && value43.viewport.sync();
      })
      .catch((arg1623) =>
        value43.ui.message("连接孔加工失败：" + arg1623.message, true),
      );
  }),
  value43.doc.on("selection", () => {
    if (
      value43.editingBoardId &&
      [...value43.doc.selection].some(
        (arg1624) => arg1624 !== value43.editingBoardId,
      )
    ) {
      value43.doc.select([value43.editingBoardId]);
      return;
    }
    fn120(value43);
  }));
function fn153(arg1625, arg1626) {
  value43.input.activate("select");
  let local3362 = [...value43.doc.selection];
  value43.doc.transactEntities(arg1625, (arg1627) => {
    for (let local3363 of arg1627.entities.filter((arg1628) =>
      local3362.includes(arg1628.id),
    ))
      local3363.locked || arg1626(local3363, arg1627);
  });
}
var value48 = false,
  value49 = null,
  value50 = null;
value43.command = async (arg1629, arg1630 = {}) => {
  let local3364 = arg1629 === "open" || arg1629 === "recover";
  if (local3364 && value48) {
    value49 = {
      id: arg1629,
      options: arg1630,
    };
    return;
  }
  local3364 && (value48 = true);
  let local3365 = null;
  try {
    if (
      value43.boardMode?.active &&
      ![
        "main.panel-slot",
        "navigation.pan",
        "navigation.orbit",
        "fit",
        "projection",
        "save",
        "save-as",
      ].includes(arg1629) &&
      !arg1629.startsWith("view.") &&
      !arg1629.startsWith("layout.")
    ) {
      value43.ui.message(
        "板材面添加模式中只能添加板材；按 Esc 或“退出模式”返回",
        true,
      );
      return;
    }
    if (
      value43.editingBoardId &&
      ![
        "select",
        "line",
        "rectangle",
        "pushpull",
        "undo",
        "redo",
        "save",
        "save-as",
        "fit",
        "projection",
        "navigation.pan",
        "navigation.orbit",
      ].includes(arg1629) &&
      !arg1629.startsWith("view.") &&
      !arg1629.startsWith("layout.")
    ) {
      value43.ui.message(
        "正在编辑板件；L 画线、R 画矩形、P 推拉，Esc 退出",
        true,
      );
      return;
    }
    if (arg1629 === "layout.restore" || arg1629.startsWith("layout.toggle.")) {
      arg1629 === "layout.restore"
        ? value43.docks.restore()
        : value43.docks.toggle(arg1629.slice(14), "closed");
      return;
    }
    if (arg1629 === "shortcut.settings") return fn152();
    if (arg1629 === "material.panel") {
      (value43.docks.open("materials"),
        value43.ui.message("材质面板已在右侧展开"));
      return;
    }
    if (arg1629 === "open-example") {
      let local3366 = value43.doc.state,
        {
          buildBasicFrame: local3367,
          BASIC_FRAME_DEFAULTS: local3368,
          basicFrameExampleProfile: local3369,
        } = await import("./modules/materials/basic-frame.js"),
        local3370 = local3369(value43.catalog.items);
      if (!local3370) throw Error("本地目录缺少可用的方形型材");
      let local3371 = new geometryCore_Vb();
      ((local3371.state.name = "方形框架示例"),
        (local3371.state.licenseProjectId = crypto.randomUUID()));
      let local3372 = await local3367(
        {
          THREE: THREE_2,
          catalog: {
            load: (arg1631) => value43.catalog.load(arg1631),
          },
          tools: {
            kit: geometryBake_e,
          },
          model: {
            entity: geometryCore_Wb,
          },
        },
        {
          profile: local3370.id,
          ...local3368,
        },
        {
          baseState: local3371.snapshot(),
        },
      );
      if (
        (local3371.transact("载入方形框架示例", (arg1632) =>
          Object.assign(arg1632, local3372.state),
        ),
        value43.doc.state !== local3366)
      )
        throw Error("示例准备期间当前工程已变化，请重试");
      return (await fn151())
        ? (value43.input.activate("select"),
          value43.doc.loadValidated(local3371),
          (value43.projectExtension = ".YJL"),
          await fn143(value43),
          await window.desktop?.acceptProject(null),
          window.desktop?.dirty(value43.doc.dirty),
          value43.autosave.reset(),
          value43.viewport.fit(),
          fn120(value43),
          value50?.(),
          (value50 = null),
          true)
        : false;
    }
    if (
      (arg1629 === "profile-library" || arg1629 === "component-library") &&
      arg1630.freeDirection
    ) {
      value43.library.open("PROFILE", {
        freeDirection: true,
      });
      return;
    }
    if (value43.host.commands.has(arg1629))
      return await value43.host.run(arg1629, arg1630);
    if (arg1629 === "drawer.create")
      return await drawerDialogCore_openDrawerDialog(value43);
    if (arg1629 === "main.door" || arg1629 === "door.create")
      return await fn54(value43);
    if (arg1629 === "text3d.create") {
      let { openTextDialog: local3373 } =
        await import("./modules/ui/text-dialog.js");
      return await local3373(value43, arg1630?.entity || null);
    }
    if (arg1629 === "light-channel.open") {
      let { openLightChannelDialog: local3374 } =
        await import("./modules/ui/light-channel-dialog.js");
      return await local3374(value43, arg1630);
    }
    if (arg1629 === "wardrobe.open") {
      let { openWardrobeDialog: local3375 } =
        await import("./modules/ui/wardrobe-dialog.js");
      return await local3375(value43, arg1630);
    }
    if (arg1629 === "main.angle-profile")
      return value43.input.activate("angle-profile", arg1630);
    if (arg1629 === "main.angle-slice")
      return value43.input.activate("angle-slice", arg1630);
    if (arg1629 === "app.logs") return appLogger_b(value43, appLogger_m);
    if (arg1629 === "three-way.install")
      return value43.input.activate("three-way", arg1630);
    if (arg1629 === "shaft-guard.install")
      return value43.input.activate("shaft-guard");
    if (
      arg1629 === "connection.install.internal-anchor" ||
      arg1629 === "connection.install.counterbore-tap" ||
      arg1629 === "connection.install.mixed" ||
      arg1629 === "connection.install.slider-connector" ||
      arg1629 === "connection.install.corner-bracket" ||
      arg1629 === "connection.install.angle-bracket" ||
      arg1629 === "connection.install.slot-angle" ||
      arg1629 === "connection.install.flat-plate"
    ) {
      let { openConnectionInstallDialog: local3376 } =
        await import("./modules/ui/connection-install-dialog.js");
      return local3376(value43, arg1629.slice(19), arg1630);
    }
    if (arg1629 === "connection.machining.generate") {
      let { openConnectionMachiningDialog: local3377 } =
        await import("./modules/ui/connection-install-dialog.js");
      return local3377(value43, arg1630);
    }
    if (arg1629 === "select") return value43.input.activate("select");
    if (arg1629 === "navigation.pan")
      return value43.input.setNavigationMode("pan");
    if (arg1629 === "navigation.orbit")
      return value43.input.setNavigationMode("orbit");
    if (arg1629 === "undo" || arg1629 === "redo") {
      ((value43.boardEditContour = null),
        value43.viewport.boardEditBoundary(),
        ["three-way", "end-cap", "floor"].includes(value43.input.toolId) ||
          value43.input.activate("select"),
        value43.doc[arg1629]());
      return;
    }
    if (arg1629 === "save" || arg1629 === "save-as")
      return await fn150(arg1629 === "save-as");
    if (arg1629 === "import.external") {
      if (!window.desktop) throw Error("外部工程导入需要桌面版");
      return fn146(await window.desktop.importExternal());
    }
    if (
      arg1629 === "export.step" ||
      arg1629 === "export.maycad" ||
      arg1629 === "export.skp"
    ) {
      let {
          exportStep: local3378,
          exportMaycadScene: local3379,
          collectSceneMeshes: local3380,
        } = await import("./modules/machining/export-cad.js"),
        local3381 = value43.doc.state.name || "未命名";
      if (arg1629 === "export.step") {
        let local3384 = local3378(value43.doc.state),
          local3385 = window.desktop
            ? await window.desktop.exportCad({
                format: "step",
                name: local3381,
                text: local3384,
              })
            : (fn145(
                local3381 + ".step",
                local3384,
                "text/plain;charset=utf-8",
              ),
              local3381 + ".step");
        local3385 && value43.ui.message("已导出 STEP 模型：" + local3385);
        return;
      }
      if (arg1629 === "export.maycad") {
        let local3386 = local3379(value43.doc.state),
          local3387 = window.desktop
            ? await window.desktop.exportCad({
                format: "scene",
                name: local3381,
                text: local3386,
              })
            : (fn145(
                local3381 + ".scene",
                local3386,
                "application/xml;charset=utf-8",
              ),
              local3381 + ".scene");
        local3387 && value43.ui.message("已导出 MayCAD 工程：" + local3387);
        return;
      }
      if (!window.desktop) throw Error("导出 SKP 需要桌面版");
      let local3382 = local3380(value43.doc.state);
      value43.ui.message("正在生成 SketchUp (.skp) 文件…");
      let local3383 = await window.desktop.exportCad({
        format: "skp",
        name: local3381,
        meshes: local3382,
      });
      local3383 && value43.ui.message("已导出 SketchUp 模型：" + local3383);
      return;
    }
    if (arg1629 === "open" || arg1629 === "recover") {
      let local3388,
        local3389,
        local3390 = null,
        local3391 = value43.doc.state;
      if (arg1629 === "recover") {
        if (window.desktop) local3388 = await window.desktop.recovery();
        else {
          let local3398 = localStorage.getItem("alu-recovery-yujing");
          local3388 = local3398
            ? Uint8Array.from(atob(local3398), (arg1633) =>
                arg1633.charCodeAt(0),
              )
            : localStorage.getItem("alu-recovery");
        }
      } else {
        let local3399 = arg1630.catalogItemId
          ? await window.desktop.catalogOpen(arg1630.catalogItemId)
          : arg1630.recentId
            ? await window.desktop.openRecentProject(arg1630.recentId)
            : window.desktop
              ? await window.desktop.openProject(arg1630.path)
              : await fn147(".YJL,.yujing,.aluproject", true);
        if (local3399?.alreadyOpen) return false;
        if (local3399?.external) {
          await fn146(local3399);
          return;
        }
        if (
          (local3399?.path &&
            !arg1630.catalogItemId &&
            (local3365 = local3399.path),
          arg1630.catalogItemId)
        ) {
          if (
            !(local3399?.bytes instanceof Uint8Array) ||
            typeof local3399.nonce != "string" ||
            local3399.sha256 !== arg1630.catalogExpectedSha256
          )
            throw Error("成品版本已变化，请刷新成品库");
          ((local3390 = local3399),
            (arg1630 = {
              ...arg1630,
              catalogName: local3399.name,
              catalogSha256: local3399.sha256,
            }));
        }
        ((local3388 = local3399?.bytes || local3399?.data || local3399),
          (local3389 = local3399?.path));
      }
      if (!local3388) {
        arg1629 === "recover" && value43.ui.message("没有自动保存副本");
        return;
      }
      local3388 = await projectContainer_d(local3388);
      let local3392 = new geometryCore_Vb(),
        local3393 = 0,
        local3394 = [];
      try {
        local3393 = local3392.load(local3388);
      } catch (local3400) {
        if (
          /不支持的工程格式|Unexpected token|JSON/i.test(
            String(local3400?.message || ""),
          )
        )
          throw local3400;
        ((local3393 = local3392.load(local3388, {
          recover: true,
        })),
          (local3394 = [...(local3392.recoveryWarnings || [])]));
      }
      try {
        local3393 += await geometryCore_Tb(local3392);
      } catch (local3401) {
        local3394.push({
          entityId: null,
          name: "板材面兼容",
          reason:
            "部分板材面未自动取整，已按原样保留（" + local3401.message + "）",
        });
      }
      let local3395 = null;
      if (arg1630.catalogName) {
        local3392.state.licenseProjectId = crypto.randomUUID();
        try {
          if (!value43.prepareSourceGeometryForUpload)
            throw Error("成品参数插件不可用");
          let local3402 = value43.prepareSourceGeometryForUpload(
            local3392.state,
            value43.connectionRecipes,
            {
              sourceHash: arg1630.catalogSha256,
              sourceId: arg1630.catalogItemId,
            },
          );
          JSON.stringify(local3402) !== JSON.stringify(local3392.state) &&
            ((local3392.state = local3402), (local3392.dirty = true));
        } catch (local3403) {
          local3395 = local3403.message;
        }
      }
      for (let local3404 of Object.values(local3392.state.definitions))
        geometryCore_ia(local3404.meshData);
      for (let local3405 of local3392.state.entities)
        if (
          !["component", "line", "panel", "face", "curve", "guide"].includes(
            local3405.type,
          ) &&
          !value43.host.providers.has(local3405.type)
        )
          throw Error("请先启用实体插件：" + local3405.type);
      let local3396 = local3390
        ? 0
        : await machiningAccessories_normalizeOpposedStudSpecifications(
            local3392.state,
            value43.connectionRecipes,
            value43.catalog,
          );
      local3396 && ((local3392.dirty = true), (local3393 += local3396));
      let local3397 = fn149(local3392.state);
      if (
        (local3397?.changed &&
          ((local3392.state.bomPurchase = local3397.purchase),
          (local3392.dirty = true),
          local3393++),
        value43.doc.state !== local3391)
      )
        throw Error("打开期间当前工程已变化，请重新打开");
      if (!(await fn151())) return;
      if (
        (value43.input.activate("select"),
        value43.doc.loadValidated(local3392),
        (local3389 || local3390) &&
          (value43.doc.state.name =
            arg1630.catalogName ||
            local3389
              .split(/[\\/]/)
              .pop()
              .replace(/\.(aluproject|yujing|yjl)$/i, "")),
        (value43.projectExtension =
          (local3389 && local3389.match(/\.(aluproject|yujing|yjl)$/i)?.[0]) ||
          ".YJL"),
        await fn143(value43),
        await window.desktop?.acceptProject(local3389 || null),
        local3390 && (await window.desktop.catalogAccepted(local3390.nonce)),
        window.desktop?.dirty(value43.doc.dirty),
        value43.autosave.reset(),
        value43.viewport.fit(),
        fn120(value43),
        value50?.(),
        (value50 = null),
        local3395 &&
          value43.ui.message(
            "成品已打开，整体参数暂不可用：" + local3395,
            true,
          ),
        local3394.length)
      ) {
        let local3406 = appLogger_m("ul");
        for (let local3409 of local3394)
          local3406.append(
            appLogger_m("li", {
              text: local3409.name + "：" + local3409.reason,
            }),
          );
        let local3407 = appLogger_m(
            "div",
            {
              class: "help",
            },
            appLogger_m("p", {
              text:
                "工程已容错打开，以下 " +
                local3394.length +
                " 项存在参数异常（已保留 3D 实体，方便你直接修改或删除）：",
            }),
            local3406,
          ),
          local3408 = local3394
            .map((arg1634) => arg1634.entityId)
            .filter(
              (arg1635) =>
                arg1635 &&
                value43.doc.state.entities.some(
                  (arg1636) => arg1636.id === arg1635,
                ),
            );
        value43.ui.dialog("工程已打开 · 请核对以下异常项", local3407, {
          width: 560,
          buttons: [
            ...(local3408.length
              ? [
                  {
                    label: "选中这 " + local3408.length + " 个异常对象",
                    primary: true,
                    run: (arg1637) => {
                      (value43.doc.select(local3408),
                        value43.viewport.fit(),
                        arg1637.close());
                    },
                  },
                ]
              : []),
            {
              label: "知道了",
              primary: !local3408.length,
              run: (arg1638) => arg1638.close(),
            },
          ],
        });
      } else
        local3393 &&
          value43.ui.message(
            "已兼容转换 " + local3393 + " 项工程数据；可另存为新版工程",
          );
      return true;
    }
    if (arg1629 === "new")
      return value43.doc.dirty &&
        !confirm("新建空白工程？当前内容仍可通过撤销恢复。")
        ? false
        : (value43.input.activate("select"),
          value43.doc.transact("新建工程", (arg1639) => {
            ((arg1639.name = "未命名"),
              (arg1639.licenseProjectId = crypto.randomUUID()),
              (arg1639.entities = []),
              (arg1639.connections = []),
              (arg1639.assemblyNodes = []),
              (arg1639.definitions = {}),
              (arg1639.materials = {}),
              (arg1639.assets = {}),
              (arg1639.sourceImport = null),
              delete arg1639.nextPartNumber,
              delete arg1639.frameDefaults,
              delete arg1639.projectSelections,
              delete arg1639.bomSettings,
              delete arg1639.bomPurchase,
              delete arg1639.boardLayout,
              delete arg1639.assemblyManual,
              delete arg1639.hiddenBatches);
          }),
          (value43.projectExtension = ".YJL"),
          await fn143(value43),
          await window.desktop?.acceptProject(null),
          value43.autosave.reset(),
          fn120(value43),
          true);
    if (arg1629 === "select-all") {
      value43.doc.select(
        value43.doc.state.entities
          .filter((arg1640) => !arg1640.hidden)
          .map((arg1641) => arg1641.id),
      );
      return;
    }
    if (arg1629 === "delete") {
      (value43.input.activate("select"),
        value43.doc.transact("删除对象", (arg1642) => {
          let local3410 = new Set(
            arg1642.entities
              .filter(
                (arg1643) =>
                  value43.doc.selection.has(arg1643.id) && !arg1643.locked,
              )
              .map((arg1644) => arg1644.id),
          );
          for (let local3411 of arg1642.entities) {
            let local3412 =
              local3411.doorHingeMount?.doorId ||
              local3411.doorLatchMount?.doorId ||
              local3411.woodHingeMount?.doorId ||
              local3411.doorHandleMount?.doorId ||
              local3411.drawerHandleMount?.drawerId;
            local3412 &&
              local3410.has(local3412) &&
              !local3411.locked &&
              local3410.add(local3411.id);
          }
          if (local3410.size) {
            let local3413 = geometryCore_Bb(
              arg1642,
              geometryCore_fb(arg1642, local3410),
            );
            arg1642.entities = dimensionGeometry_g(
              arg1642.entities.filter((arg1645) => !local3413.has(arg1645.id)),
              local3413,
            );
          }
        }));
      return;
    }
    if (arg1629 === "hide-selected") {
      value43.input.activate("select");
      let local3414 = value43.doc.state,
        local3415 = new Set(value43.doc.selection);
      if (!value43.editingGroup) {
        let local3419 = new Set(
          local3414.entities
            .filter((arg1646) => local3415.has(arg1646.id) && arg1646.groupId)
            .map((arg1647) => arg1647.groupId),
        );
        for (let local3420 of local3414.entities)
          local3419.has(local3420.groupId) && local3415.add(local3420.id);
      }
      let local3416 = new Set(
        local3414.entities
          .filter((arg1648) => local3415.has(arg1648.id))
          .map((arg1649) =>
            arg1649.boardSurface || arg1649.boardMount
              ? arg1649.id
              : arg1649.boardSegment?.designId,
          )
          .filter(Boolean),
      );
      for (let local3421 of local3414.entities) {
        ((local3416.has(local3421.id) &&
          (local3421.boardSurface || local3421.boardMount)) ||
          local3416.has(local3421.boardSegment?.designId) ||
          local3416.has(local3421.boardFastenerMount?.boardId)) &&
          local3415.add(local3421.id);
        let local3422 =
          local3421.doorHingeMount?.doorId ||
          local3421.doorLatchMount?.doorId ||
          local3421.woodHingeMount?.doorId ||
          local3421.doorHandleMount?.doorId ||
          local3421.drawerHandleMount?.drawerId;
        local3422 && local3415.has(local3422) && local3415.add(local3421.id);
      }
      for (let local3423 of local3414.entities)
        local3423.type === "dimension" &&
          !local3423.hidden &&
          !local3423.locked &&
          (local3423.endpoints || [])
            .map((arg1650) => arg1650?.ref?.entityId)
            .filter(Boolean)
            .some((arg1651) => local3415.has(arg1651)) &&
          local3415.add(local3423.id);
      let local3417 = local3414.entities.filter(
        (arg1652) =>
          local3415.has(arg1652.id) && !arg1652.locked && !arg1652.hidden,
      );
      if (!local3417.length) return;
      let local3418 = new Set(local3417.map((arg1653) => arg1653.id));
      (value43.doc.transact("隐藏选中模型", (arg1654) => {
        for (let local3426 of arg1654.entities)
          local3418.has(local3426.id) && (local3426.hidden = true);
        let local3424 = [...(arg1654.hiddenBatches || []), [...local3418]],
          local3425 = local3424.reduce(
            (arg1655, arg1656) => arg1655 + arg1656.length,
            0,
          );
        for (; local3424.length > 1000 || local3425 > 20000;)
          local3425 -= local3424.shift().length;
        arg1654.hiddenBatches = local3424;
      }),
        value43.doc.select([]),
        (value43.drawerPartSelection = null));
      return;
    }
    if (arg1629 === "show-last") {
      if (
        (value43.input.activate("select"),
        !value43.doc.state.hiddenBatches?.length)
      ) {
        value43.ui.message("没有可恢复的隐藏批次；可使用“显示全部模型”");
        return;
      }
      let local3427 = 0;
      (value43.doc.transact("显示最后隐藏", (arg1657) => {
        for (; arg1657.hiddenBatches?.length;) {
          let local3428 = arg1657.hiddenBatches.pop(),
            local3429 = new Set(local3428),
            local3430 = arg1657.entities.filter(
              (arg1658) => local3429.has(arg1658.id) && arg1658.hidden,
            );
          if (local3430.length) {
            for (let local3431 of local3430) local3431.hidden = false;
            local3427 = local3430.length;
            break;
          }
        }
        arg1657.hiddenBatches?.length || delete arg1657.hiddenBatches;
      }),
        value43.doc.select([]),
        (value43.drawerPartSelection = null),
        local3427 || value43.ui.message("没有仍处于隐藏状态的批次"));
      return;
    }
    if (arg1629 === "show-all") {
      if (
        (value43.input.activate("select"),
        !value43.doc.state.entities.some((arg1659) => arg1659.hidden) &&
          !value43.doc.state.hiddenBatches?.length)
      )
        return;
      (value43.doc.transact("显示全部模型", (arg1660) => {
        for (let local3432 of arg1660.entities) local3432.hidden = false;
        delete arg1660.hiddenBatches;
      }),
        value43.doc.select([]),
        (value43.drawerPartSelection = null));
      return;
    }
    if (arg1629 === "copy" || arg1629 === "cut") {
      let local3433 = [...value43.doc.selection];
      ((value47 = profilePlacement_e(
        value43.doc.state,
        local3433,
        profilePlacement_d(value43.doc.state, local3433, value43.viewport),
      )),
        arg1629 === "cut"
          ? await value43.command("delete")
          : value43.ui.message(
              "已复制 " + value47.entities.length + " 个对象",
            ));
      return;
    }
    if (arg1629 === "paste") {
      value47?.entities.length &&
        value43.input.activate("paste", {
          clipboard: value47,
        });
      return;
    }
    if (arg1629 === "group" || arg1629 === "ungroup") {
      let local3434 = value43.doc.state.entities.filter((arg1661) =>
        value43.doc.selection.has(arg1661.id),
      );
      if (local3434.some((arg1662) => arg1662.locked || arg1662.hidden))
        throw Error("所选对象包含锁定或隐藏成员，请先解除");
      if (arg1629 === "group" && local3434.length < 2)
        throw Error("请先选择至少两个对象");
      let local3435 =
        arg1629 === "ungroup"
          ? local3434.filter((arg1663) =>
              fn121(arg1663, value43.doc.state.definitions),
            )
          : [];
      if (
        arg1629 === "ungroup" &&
        !local3434.some((arg1664) => arg1664.groupId) &&
        !local3435.length
      )
        throw Error("所选对象没有组");
      if (arg1629 === "group") {
        let local3436 = crypto.randomUUID();
        (fn153("创建组", (arg1665) => {
          ((arg1665.groupId = local3436), (arg1665.groupName = "组"));
        }),
          value43.ui.message("已将 " + local3434.length + " 个对象编组"));
      } else {
        if (local3435.length) {
          (value43.input.activate("select"),
            value43.viewport.updateDoorMotion(performance.now()),
            value43.viewport.updateDrawerMotion(performance.now()));
          let local3437 = new Map();
          for (let local3439 of local3435) {
            let local3440 = value43.viewport.objects.get(local3439.id),
              local3441 =
                value43.doc.state.definitions[local3439.componentId].meshData
                  .parts;
            if (!local3440) throw Error("门或抽屉当前未显示，请重新选择");
            local3440.updateMatrixWorld(true);
            let local3442 = Array(local3441.length);
            if (
              (local3440.traverse((arg1666) => {
                arg1666.isMesh &&
                  Number.isInteger(arg1666.userData.partIndex) &&
                  (local3442[arg1666.userData.partIndex] =
                    arg1666.matrixWorld.toArray());
              }),
              local3442.some((arg1667) => !arg1667) ||
                local3442.filter(Boolean).length !== local3441.length)
            )
              throw Error("门或抽屉可见零件不完整，请重新选择");
            local3437.set(local3439.id, local3442);
          }
          let local3438 = fn126(
            value43.doc,
            local3434.map((arg1668) => arg1668.id),
            {
              partMatrices: local3437,
            },
          );
          ((value43.editingGroup = null),
            (value43.drawerPartSelection = null),
            value43.ui.message(
              "已将 " +
                local3435.length +
                " 个门或抽屉拆成 " +
                local3438.length +
                " 个独立零件；可撤销",
            ));
        } else
          (fn153("解除组", (arg1669) => {
            (delete arg1669.groupId, delete arg1669.groupName);
          }),
            value43.ui.message("已解组"));
      }
      return;
    }
    if (arg1629 === "fit") {
      value43.viewport.fit();
      return;
    }
    if (arg1629.startsWith("view.")) {
      value43.viewport.standard(arg1629.slice(5));
      return;
    }
    if (arg1629 === "projection") {
      ((document.querySelector("#projection").textContent =
        value43.viewport.projection()),
        value43.input.tool?.reposition?.());
      return;
    }
    if (arg1629 === "grid") {
      value43.viewport.style.set({
        grid: !value43.viewport.grid.visible,
      });
      return;
    }
    if (arg1629 === "snaps") {
      ((value43.input.snap = !value43.input.snap),
        value43.ui.message(
          "捕捉" + (value43.input.snap ? "已开启" : "已关闭"),
        ));
      return;
    }
    if (arg1629 === "units") {
      value43.ui.message("当前工程统一使用毫米（mm）");
      return;
    }
    if (arg1629 === "plugins") return await fn155();
    if (arg1629 === "account") return await fn156();
    if (arg1629 === "plugin-folder") {
      window.desktop
        ? await window.desktop.openPluginFolder()
        : value43.ui.message("请使用桌面版打开插件目录");
      return;
    }
    if (arg1629 === "component.export") {
      let local3443 = value43.doc.state,
        local3444 = local3443.entities.find(
          (arg1670) =>
            value43.doc.selection.has(arg1670.id) &&
            arg1670.type === "component",
        ),
        local3445 = local3444
          ? local3443.definitions[local3444.componentId]
          : value43.activeDefinition;
      if (local3444) {
        let local3447 = value43.machining.collect(local3443, {
          ownerIds: [local3444.id],
        });
        if (local3447.issues.length)
          throw Error(
            local3447.issues.map((arg1671) => arg1671.reason).join("；"),
          );
        if (
          (await value43.machining.prepareState(local3443, {
            ownerIds: [local3444.id],
          }),
          value43.doc.state !== local3443)
        )
          throw Error("工程已变化，请重新导出组件");
        let local3448 = local3447.operations;
        if (
          local3448.length ||
          (local3444.scale || [1, 1, 1]).some((arg1672) => arg1672 !== 1) ||
          local3444.partMaterials ||
          local3444.surfaceMaterials ||
          local3444.materialId
        ) {
          if (
            ((local3445 = (
              await geometryBake_a(
                value43,
                [local3444],
                local3443,
                local3444.name,
                {
                  reusable: true,
                },
              )
            ).definition),
            value43.doc.state !== local3443)
          )
            throw Error("工程已变化，请重新导出组件");
          local3448.length &&
            ((local3445.sourceProfile = {
              sku: local3443.definitions[local3444.componentId].sku,
              partNumber: local3444.partNumber,
            }),
            (local3445.machiningOperations = structuredClone(local3448)));
        }
      }
      if (!local3445) throw Error("先选择一个组件");
      let local3446 = await geometryCore_Sa(local3445);
      if (value43.doc.state !== local3443)
        throw Error("工程已变化，请重新导出组件");
      window.desktop
        ? await window.desktop.exportBytes(
            local3445.sku.replace(/[\\/:*?"<>|]/g, "_") + ".alupart",
            local3446,
          )
        : fn145(local3445.id + ".alupart", local3446);
      return;
    }
    if (arg1629 === "component.import") {
      let local3449;
      if (
        (window.desktop
          ? (local3449 = (await window.desktop.readComponent())?.bytes)
          : (local3449 = await fn147(".alupart", true)),
        !local3449)
      )
        return;
      let local3450 = await geometryCore_Ta(local3449),
        local3451 = value43.doc.state.definitions[local3450.id];
      if (local3451 && local3451.meshHash !== local3450.meshHash)
        throw Error("同 ID 组件几何版本冲突，请使用新的组件 ID");
      ((value43.activeDefinition = local3450),
        value43.input.activate(
          local3450.shelfSupportSeries
            ? "shelf-support"
            : local3450.kind === "profile"
              ? "profile"
              : "part",
          {
            definition: local3450,
          },
        ),
        value43.ui.message("组件已载入，请点击放置"));
      return;
    }
    if (arg1629 === "help") {
      let local3452 = appLogger_m("div", {
        class: "help",
      });
      for (let local3453 of [
        "视图：按住中键环绕；Shift＋中键平移；滚轮围绕鼠标缩放。",
        "搭建：选择铝型材 → 点击起点 → 自然沿红、绿、蓝轴绘制；按住 Ctrl 选工具或型号可自由方向绘制。",
        "方向：鼠标自然推断 X/Y/Z（含向上、向下）；→ 红轴 X，← 绿轴 Y，↑ 蓝轴 Z，↓ 解除；Shift 临时保持方向。",
        "编辑：P 型材断面推拉，M 对点移动；Q 旋转选中对象；箭头键选择旋转轴，中心→基准→目标，或输入角度。W 固定绕 X 轴上下旋转。",
        "自由方向可生成任意朝向直型材；斜切切面工具尚未开放。",
        "移动：先选择对象，再点基准点和目标点；确认时按住 Ctrl 复制。",
        "选择：Shift 多选；从左向右框选包含对象，反向框选相交对象；双击进入组。",
        "尺寸：T两点测量，Tab切换参考点/平行参考线；D 选择两个端点后拉出尺寸线，第三次点击确认；Enter接受默认位置。",
        "绘图：线/手绘、四种圆弧、矩形/旋转矩形/圆/正多边形均在下拉菜单；开放弧不会自动填弦，真实闭合边界才成面。P推拉，F等距偏移，橡皮擦按语义边擦除。",
        "变换：S绿色把手缩放，Ctrl中心、Shift等比；标准型材只沿长轴缩放。翻转工具可按X/Y/Z镜像，Ctrl复制。G油漆桶点面/零件，Alt吸管，Tab整个对象。",
        "组件：选择块体→创建组件，项目组件可重复放置；.alupart包含分件材质、贴图与UV。",
        "工程：Ctrl+S 保存，Ctrl+O 打开，Ctrl+Z 撤销，Ctrl+Y 重做，Shift+Z 全图。",
        "组件库：保留原始分类、缩略图和转换网格；配件可对可推导平面吸附并手动调整。",
        "插件：工具 → 插件管理，可加载、停用插件和执行扩展命令。",
      ])
        local3452.append(
          appLogger_m("p", {
            text: local3453,
          }),
        );
      value43.ui.dialog("操作说明", local3452, {
        width: 720,
      });
      return;
    }
    if (arg1629 === "about") {
      value43.ui.dialog(
        "当前能力",
        appLogger_m("div", {
          class: "help",
          text: "峻晨木业Studio · 本地桌面版。支持抓取式平移、围绕光标滚轮缩放、临时导航恢复、屏幕像素边线、视角轮廓和视锥三轴。默认3030型材沿红、绿、蓝三轴搭建，Ctrl 选型材可自由方向绘制；Q可旋转，右键可改方向与截面朝向。支持截图红框全部工具族：线/手绘、四类弧、四类形状、推拉、偏移、移动、旋转、缩放、翻转、卷尺与油漆桶。支持真实内环孔与开放壳，标准型材缩放只改长度。支持配件平面吸附与Tab转向、毫米贴图、三步尺寸、鼠标粘贴、峻晨木业工程和可配置周期恢复副本。RBZ支持可信纯Ruby编辑子集；真实斜切切面工具尚未开放。保留真实源网格、工程保存和插件 API。",
        }),
      );
      return;
    }
    value43.ui.message("当前插件未提供此命令：" + arg1629);
  } catch (local3454) {
    let local3455 = appLogger_c(local3454);
    if (arg1629 === "save" || arg1629 === "save-as")
      return (
        value43.ui.message(
          (arg1629 === "save-as" ? "另存为失败" : "保存失败") +
            "：" +
            local3455,
          true,
        ),
        console.error(local3454),
        false
      );
    if (arg1629 === "open" && arg1630.catalogItemId) throw Error(local3455);
    if (arg1629 === "open" && arg1630.recentId)
      value43.ui.dialog(
        "无法打开最近工程",
        appLogger_m("p", {
          text: local3455,
        }),
      );
    else {
      if (arg1629 === "open" && arg1630.path) {
        let local3456 = arg1630.path.split(/[\\\\/]/).pop();
        value43.ui.dialog(
          "无法打开工程",
          appLogger_m(
            "div",
            {},
            appLogger_m("strong", {
              text: local3456,
            }),
            appLogger_m("p", {
              text: local3455,
            }),
          ),
        );
      } else value43.ui.message(local3455, true);
    }
    console.error(local3454);
  } finally {
    if (
      (local3365 &&
        (await window.desktop?.cancelProjectOpen(local3365).catch(() => {})),
      local3364)
    ) {
      value48 = false;
      let local3457 = value49;
      ((value49 = null),
        local3457 &&
          queueMicrotask(
            () => void value43.command(local3457.id, local3457.options),
          ));
    }
  }
};
var value51 = new Set(
  JSON.parse(localStorage.getItem("alu-disabled-plugins") || "[]"),
);
async function fn154() {
  let local3458 = await (await fetch("/api/plugins")).json();
  value43.pluginManifests = local3458.sort(
    (arg1673, arg1674) => (arg1673.order ?? 100) - (arg1674.order ?? 100),
  );
  for (let local3459 of value43.pluginManifests)
    if (!(
      local3459.error ||
      value51.has(local3459.id) ||
      value43.host.loaded.has(local3459.id)
    ))
      try {
        (await value43.host.load(
          local3459,
          await import(/* webpackIgnore: true */ local3459.url + "?v=" + Date.now()),
        ),
          (local3459.runtimeError = null));
      } catch (local3460) {
        ((local3459.runtimeError = local3460.message),
          console.error("Plugin", local3459.id, local3460));
      }
}
async function fn155() {
  let local3461 = appLogger_m("div", {
      class: "plugin-manager-list",
    }),
    fn335 = () => {
      local3461.replaceChildren();
      for (let local3463 of value43.pluginManifests) {
        let local3464 = value43.host.loaded.has(local3463.id),
          local3465 = local3463.runtimeError || local3463.error || "",
          local3466 = appLogger_m("input", {
            type: "checkbox",
            class: "plugin-card-toggle",
            "aria-label": local3463.name,
            onchange: async (arg1675) => {
              try {
                (arg1675.target.checked
                  ? (await value43.host.load(
                      local3463,
                      await import(/* webpackIgnore: true */ local3463.url + "?v=" + Date.now()),
                    ),
                    value51.delete(local3463.id))
                  : (value43.host.unload(local3463.id),
                    value51.add(local3463.id)),
                  localStorage.setItem(
                    "alu-disabled-plugins",
                    JSON.stringify([...value51]),
                  ));
              } catch (local3472) {
                value43.ui.message(local3472.message, true);
              }
              fn335();
            },
          });
        local3466.checked = local3464;
        let local3467 = appLogger_m(
            "label",
            {
              class: "plugin-card-title",
            },
            local3466,
            appLogger_m("strong", {
              text: local3463.name,
            }),
            ...(local3463.version
              ? [
                  appLogger_m("span", {
                    class: "plugin-card-ver",
                    text: "v" + local3463.version,
                  }),
                ]
              : []),
          ),
          local3468 = local3465
            ? "加载异常"
            : local3464
              ? local3463.kind === "builtin"
                ? "内置插件"
                : "本地插件"
              : "已停用",
          local3469 =
            "plugin-card-badge" +
            (local3465
              ? " is-error"
              : local3464
                ? local3463.kind === "builtin"
                  ? " is-builtin"
                  : " is-local"
                : " is-off"),
          local3470 = appLogger_m(
            "div",
            {
              class: "plugin-card-head",
            },
            local3467,
            appLogger_m("span", {
              class: local3469,
              text: local3468,
            }),
          ),
          local3471 = appLogger_m(
            "section",
            {
              class:
                "plugin-card" +
                (local3464 ? "" : " is-disabled") +
                (local3465 ? " has-error" : ""),
            },
            local3470,
          );
        if (
          (local3463.description &&
            local3471.append(
              appLogger_m("p", {
                class: "plugin-card-desc",
                text: local3463.description,
              }),
            ),
          local3465 &&
            local3471.append(
              appLogger_m("p", {
                class: "plugin-card-error",
                text: local3465,
              }),
            ),
          local3464)
        ) {
          let local3473 = [...value43.host.commands.values()].filter(
            (arg1676) => arg1676.owner === local3463.id,
          );
          if (local3473.length) {
            let local3474 = appLogger_m("div", {
              class: "plugin-card-actions",
            });
            for (let local3475 of local3473)
              local3474.append(
                appLogger_m("button", {
                  type: "button",
                  class: "plugin-cmd-btn",
                  text: local3475.label,
                  onclick: () => {
                    (local3462.close(), value43.host.run(local3475.id));
                  },
                }),
              );
            local3471.append(local3474);
          }
        }
        local3461.append(local3471);
      }
    },
    local3462 = value43.ui.dialog("插件管理 — API 1", local3461, {
      width: 760,
      buttons: [
        {
          label: "安装本地插件…",
          run: async () => {
            if (!window.desktop)
              return value43.ui.message("桌面版支持从文件夹安装插件");
            try {
              let local3476 = await window.desktop.installPlugin();
              local3476 &&
                (await fn154(),
                fn335(),
                value43.ui.message("插件已加载：" + local3476));
            } catch (local3477) {
              value43.ui.message(local3477.message, true);
            }
          },
        },
        {
          label: "打开插件目录",
          run: () => value43.command("plugin-folder"),
        },
        {
          label: "重新扫描",
          run: async () => {
            (await fn154(), fn335());
          },
        },
        {
          label: "关闭",
          run: (arg1677) => arg1677.close(),
        },
      ],
    });
  fn335();
}
async function fn156() {
  let local3478 = await window.desktop.accountMe();
  if (!local3478) return;
  let local3479 = String(local3478.username || "本");
  let avatarText = /^1[3-9]\d{9}$/.test(local3479)
    ? local3479.slice(-2)
    : local3479.slice(0, 1).toUpperCase() || "本";
  let sheet = appLogger_m(
    "div",
    {
      class: "acct-sheet",
    },
    appLogger_m(
      "div",
      {
        class: "acct-hero",
      },
      appLogger_m("div", {
        class: "acct-avatar",
        text: avatarText,
      }),
      appLogger_m(
        "div",
        {
          class: "acct-identity",
        },
        appLogger_m(
          "div",
          {
            class: "acct-name-row",
          },
          appLogger_m("strong", {
            class: "acct-name",
            text: local3478.username || "本地用户",
          }),
          appLogger_m("span", {
            class: "acct-tag",
            text: "本地离线模式",
          }),
        ),
        appLogger_m("div", {
          class: "acct-meta",
          text: "账号仅保存在本机 · 不联网验证 · 数据仅在本机",
        }),
      ),
    ),
    appLogger_m(
      "div",
      {
        class: "acct-grid is-two",
      },
      appLogger_m(
        "div",
        {
          class: "acct-card",
        },
        appLogger_m("span", {
          class: "acct-metric-label",
          text: "导出权益",
        }),
        appLogger_m("strong", {
          class: "acct-metric-value",
          text: "不限次",
        }),
        appLogger_m("span", {
          class: "acct-metric-sub",
          text: "加工图、DXF、报价表与物料清单本地直出",
        }),
      ),
      appLogger_m(
        "div",
        {
          class: "acct-card",
        },
        appLogger_m("span", {
          class: "acct-metric-label",
          text: "工程隐私",
        }),
        appLogger_m("strong", {
          class: "acct-metric-value",
          text: "纯本地",
        }),
        appLogger_m("span", {
          class: "acct-metric-sub",
          text: "不上传工程文件，不产生在线扣点",
        }),
      ),
    ),
    appLogger_m(
      "div",
      {
        class: "acct-section-row",
      },
      appLogger_m(
        "div",
        {
          class: "acct-section-copy",
        },
        appLogger_m("strong", {
          text: "账号状态",
        }),
        appLogger_m("span", {
          class: "acct-update-text",
          text: "已登录 · 本地账号",
        }),
      ),
    ),
  );
  return value43.ui.dialog("个人中心", sheet, {
    width: 520,
    buttons: [
      {
        label: "退出登录",
        run: async (arg1678) => {
          if (
            value43.doc?.dirty &&
            !confirm("退出前会保存自动恢复副本。继续退出登录？")
          )
            return;
          await window.desktop.accountLogout();
          arg1678.close();
        },
      },
      {
        label: "关闭",
        primary: true,
        run: (arg1679) => arg1679.close(),
      },
    ],
  });
}
window.addEventListener(
  "workbench-report-bundle",
  () => void value43.command("bom.show"),
);
(value43.ui.menus(),
  (window.aluErrors = []),
  window.addEventListener("error", (arg1680) => {
    (window.aluErrors.push(arg1680.message),
      value43.ui.message(
        "操作错误：" + appLogger_c(arg1680.error || arg1680.message),
        true,
      ));
  }),
  window.addEventListener("unhandledrejection", (arg1681) => {
    let local3480 = arg1681.reason?.message || String(arg1681.reason);
    (window.aluErrors.push(local3480),
      value43.ui.message(appLogger_c(arg1681.reason || local3480), true),
      console.error(arg1681.reason));
  }),
  await value43.catalog.init());
var value52 = await fetch("/assets/catalog/connection-recipes.json");
if (value52.ok) {
  value43.connectionRecipes = await value52.json();
  for (let local3481 of value43.catalog.items)
    local3481.connectionPorts &&
      (value43.connectionRecipes.profiles[local3481.abstractId] =
        local3481.connectionPorts);
}
var value53 =
  value43.catalog.items.find(
    (arg1682) => arg1682.abstractId === "PROF30-PUBLIC-3030L" && arg1682.mesh,
  ) ||
  value43.catalog.items.find(
    (arg1683) => arg1683.abstractId === "PROF30-3030L" && arg1683.mesh,
  ) ||
  value43.catalog.items.find(
    (arg1684) => arg1684.kind === "profile" && arg1684.mesh,
  );
(value53 && (value43.activeDefinition = await value43.catalog.load(value53.id)),
  await fn154(),
  value43.refreshUI(),
  value43.input.activate("select"));
if (window.desktop) {
  (window.desktop.onOpenProject((arg1685) =>
    value43.command("open", {
      path: arg1685,
    }),
  ),
    window.desktop.onSaveBeforeClose(async () => {
      try {
        return await fn150();
      } catch (local3483) {
        return (
          value43.ui.message("保存失败：" + local3483.message, true),
          false
        );
      }
    }));
  let local3482 = await window.desktop.startupProject();
  !local3482 ||
  !(await value43.command(
    "open",
    typeof local3482 == "string"
      ? {
          path: local3482,
        }
      : local3482,
  ))
    ? (value50 = fn44(value43))
    : (value44?.remove(),
      (document.querySelector("#app").inert = false),
      fn120(value43));
} else (value44?.remove(), (document.querySelector("#app").inert = false));
window.desktop &&
  setTimeout(() => {
    value43.warmCatalogPreviews?.();
  }, 1500);
