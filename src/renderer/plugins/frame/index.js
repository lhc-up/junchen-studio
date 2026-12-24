// 内置插件：frame · 箱体框架 v0.1.0
// 职责：用本机真实方形型材创建十二根杆件的框架，一次事务撤销；连接件由用户另行放置。
// 依赖：profiles；API 契约见 docs/plugin-api.md

import { renderProjectPreview as projectPreview_renderProjectPreview } from "../../modules/features/project-preview.js";
import {
  captureProductInstanceSpec as productInstance_captureProductInstanceSpec,
  resolveProductResizeContext as productInstance_resolveProductResizeContext,
  mergeProductAssembly as productInstance_mergeProductAssembly,
  BASIC_FRAME_KIND as productInstance_BASIC_FRAME_KIND,
  BASIC_FRAME_DEFAULTS as productInstance_BASIC_FRAME_DEFAULTS,
  pickSquareProfileDefinition as productInstance_pickSquareProfileDefinition,
  buildBasicFrameProductState as productInstance_buildBasicFrameProductState,
  resizeBasicFrameProduct as productInstance_resizeBasicFrameProduct,
} from "../../modules/materials/product-instance.js";
import {
  a as projectContainer_a,
  c as projectContainer_c,
  d as projectContainer_d,
  e as projectContainer_e,
  g as projectContainer_g,
} from "../../modules/features/project-container.js";
import { findProfilePlacementCandidates as profilePlacementSolver_findProfilePlacementCandidates } from "../../modules/geometry/profile-placement-solver.js";
import "../../modules/geometry/profile-machining-mesh.js";
import "../../modules/machining/machining-accessories.js";
import "../../modules/geometry/mesh-slicing.js";
import { r as hardwareGeometry_r } from "../../modules/features/hardware-geometry.js";
import {
  e as profilePlacement_e,
  p as profilePlacement_p,
} from "../../modules/geometry/profile-placement.js";
import { PRODUCT_TEMPLATES as productTemplates_PRODUCT_TEMPLATES } from "../../modules/materials/product-templates.js";
import "../../modules/geometry/polygon-extrusion.js";
import "../../modules/geometry/contour-geometry.js";
import { createEntityFingerprint as cloneUtils_createEntityFingerprint } from "../../modules/core/clone-utils.js";
import {
  c as dimensionGeometry_c,
  e as dimensionGeometry_e,
} from "../../modules/machining/dimension-geometry.js";
import { m as appLogger_m } from "../../modules/core/app-logger.js";
import "../../modules/core/report-styles.js";
import "../../modules/core/dialog-utils.js";
import "../../modules/geometry/profile-section.js";
import {
  Ab as geometryCore_Ab,
  C as geometryCore_C,
  D as geometryCore_D,
  Db as geometryCore_Db,
  E as geometryCore_E,
  Eb as geometryCore_Eb,
  Fb as geometryCore_Fb,
  Gb as geometryCore_Gb,
  Ib as geometryCore_Ib,
  J as geometryCore_J,
  Jb as geometryCore_Jb,
  Kb as geometryCore_Kb,
  M as geometryCore_M,
  Mb as geometryCore_Mb,
  Nb as geometryCore_Nb,
  Ob as geometryCore_Ob,
  Pb as geometryCore_Pb,
  Qb as geometryCore_Qb,
  Rb as geometryCore_Rb,
  Sb as geometryCore_Sb,
  Ub as geometryCore_Ub,
  Vb as geometryCore_Vb,
  ia as geometryCore_ia,
  zb as geometryCore_zb,
} from "../../modules/geometry/geometry-core.js";
import "../../modules/core/number-validation.js";
import {
  e as materialCatalog_e,
  n as materialCatalog_n,
} from "../../modules/materials/material-catalog.js";
import "../../modules/geometry/model-transforms.js";
import { MARINE_PLYWOOD_TEXTURE_ASSET as materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET } from "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
var value1 = "double-drawer-marine-table",
  fn1 = (arg1, arg2) => Math.abs(arg1 - arg2) < 0.2;
function fn2(arg3, arg4) {
  let local1 = Number(arg3.width),
    local2 = Number(arg3.depth),
    local3 = Number(arg3.height);
  if (
    ![local1, local2, local3].every(
      (arg5) =>
        Number.isFinite(arg5) &&
        arg5 >= 0.5 &&
        arg5 <= 12000 &&
        Math.abs(arg5 * 2 - Math.round(arg5 * 2)) < 0.000001,
    )
  )
    throw Error(
      "桌子外长、外宽、含板高须为 0.5 mm 整数倍，且在 0.5–12000 mm 内",
    );
  if (
    local1 < 600 ||
    local1 > 2440 ||
    local2 < 400 ||
    local2 > 1220 ||
    local3 < 500
  )
    throw Error(
      "当前双抽屉桌使用单张 1220 × 2440 mm 台面；外长限 600–2440、外宽限 400–1220、含板高至少 500 mm",
    );
  if (local1 / 2 - 30 < 120 || local2 - 60 < 304)
    throw Error("抽屉侧纵梁净宽或安装深度不足");
  if (
    local1 - 60 > arg4.maxLength ||
    local2 - 60 > arg4.maxLength ||
    local3 - 48 > arg4.maxLength
  )
    throw Error("桌架杆件超过 3030 型材目录最大长度");
  let local4 = [500, 450, 400, 350, 300].find(
    (arg6) => arg6 + 4 <= local2 - 60,
  );
  if (!local4) throw Error("外宽不足以安装目录中的抽屉轨道");
  return {
    width: local1,
    depth: local2,
    height: local3,
    slideLength: local4,
  };
}
async function fn3(
  arg7,
  arg8,
  {
    origin: arg9 = [0, 0, 0],
    instanceId: arg10 = crypto.randomUUID(),
    baseState: arg11 = null,
  } = {},
) {
  let local5 =
    arg7.catalog
      .items()
      .find(
        (arg12) => arg12.abstractId === "PROF30-PUBLIC-3030L" && arg12.mesh,
      ) ||
    arg7.catalog
      .items()
      .find((arg13) => arg13.abstractId === "PROF30-3030L" && arg13.mesh);
  if (!local5) throw Error("目录缺少 3030L 型材");
  let local6 = await arg7.catalog.load(local5.id),
    local7 = fn2(arg8, local6),
    {
      width: local8,
      depth: local9,
      height: local10,
      slideLength: local11,
    } = local7;
  if (!fn1(local6.bounds.size[0], 30) || !fn1(local6.bounds.size[1], 30))
    throw Error("3030L 型材截面不是 30 × 30 mm");
  let local12 = await fetch("/assets/catalog/connection-recipes.json");
  if (!local12.ok) throw Error("连接加工配方加载失败");
  let local13 = await local12.json(),
    local14 = {
      name: "双抽屉海洋板桌",
      entities: [],
      connections: [],
      assemblyNodes: [],
      definitions: {},
      materials: {},
      assets: {},
    },
    local15 = [];
  local14.definitions[local6.id] = local6;
  let local16 = arg7.THREE,
    fn62 = (arg14) => arg14.map((arg15, arg16) => arg15 + arg9[arg16]),
    fn63 = (arg17, arg18, arg19) => {
      let local29 = new local16.Vector3(...fn62(arg17)),
        local30 = new local16.Vector3(...fn62(arg18)).clone().sub(local29),
        local31 = local30.length(),
        local32 = new local16.Quaternion().setFromUnitVectors(
          new local16.Vector3(0, 0, 1),
          local30.normalize(),
        ),
        local33 = new local16.Vector3(
          (local6.bounds.min[0] + local6.bounds.max[0]) / 2,
          (local6.bounds.min[1] + local6.bounds.max[1]) / 2,
          0,
        ),
        local34 = arg7.model.entity("component", {
          name: arg19,
          componentId: local6.id,
          position: local29.sub(local33.applyQuaternion(local32)).toArray(),
          quaternion: local32.toArray(),
          length: local31,
          productId: arg10,
        });
      return (local14.entities.push(local34), local15.push(local34), local34);
    };
  for (let local35 of [15, local8 - 15])
    for (let local36 of [15, local9 - 15])
      fn63([local35, local36, 0], [local35, local36, local10 - 48], "外立柱");
  for (let local37 of [15, local9 - 15])
    fn63(
      [30, local37, local10 - 33],
      [local8 - 30, local37, local10 - 33],
      "上横梁",
    );
  for (let local38 of [15, local8 - 15])
    fn63(
      [local38, 30, local10 - 33],
      [local38, local9 - 30, local10 - 33],
      "上纵梁",
    );
  let local17 = [15, local8 / 2, local8 - 15].map((arg20) =>
    fn63(
      [arg20, 30, local10 - 190],
      [arg20, local9 - 30, local10 - 190],
      "滑轨承托纵梁",
    ),
  );
  for (let local39 of [15, local9 - 15])
    fn63(
      [local8 / 2, local39, local10 - 205],
      [local8 / 2, local39, local10 - 48],
      "中隔短立柱",
    );
  for (let local40 of [15, local9 - 15])
    fn63(
      [30, local40, local10 - 220],
      [local8 - 30, local40, local10 - 220],
      "抽屉下横向补强梁",
    );
  for (let local41 of [15, local8 - 15])
    fn63([local41, 30, 15], [local41, local9 - 30, 15], "桌脚底部纵向补强梁");
  let local18 = {
      get state() {
        return local14;
      },
      transact(arg21, arg22) {
        arg22(local14);
      },
    },
    local19 = new Set(local15.map((arg23) => arg23.id)),
    local20 = geometryCore_C(local14, [], local13).filter(
      (arg24) =>
        arg24.series === "3030" &&
        fn1(arg24.center[2], local10 - 33 + arg9[2]) &&
        [15, local8 - 15].some((arg25) =>
          fn1(arg24.center[0], arg25 + arg9[0]),
        ) &&
        [15, local9 - 15].some((arg26) =>
          fn1(arg24.center[1], arg26 + arg9[1]),
        ) &&
        arg24.profileIds.every((arg27) => local19.has(arg27)),
    );
  if (local20.length !== 4)
    throw Error("上角三通候选应为 4 处，实际 " + local20.length);
  for (let local42 of local20) {
    let local43 = local42.profileIds.slice().sort().join(),
      local44 = geometryCore_C(local14, [], local13).find(
        (arg28) => arg28.profileIds.slice().sort().join() === local43,
      );
    if (!local44) throw Error("上角三通候选失效");
    geometryCore_D(local18, local44, geometryCore_E("3030"), local13);
  }
  let local21 = {
    kind: "aluminum-acrylic",
    version: 4,
    openingHeight: 160,
    openingDepth: Math.min(local11 + 40, local9 - 60),
    slideLength: local11,
    supportCount: 4,
  };
  for (let [local45, local46] of [
    [local17[0], local17[1]],
    [local17[1], local17[2]],
  ]) {
    let local47 = fn62([0, 30, local10 - 190]),
      local48 = geometryCore_Nb(local14, local45.id, local46.id, local47, {
        openingDepth: local21.openingDepth,
        openingHeight: local21.openingHeight,
      }),
      local49 = geometryCore_M({
        ...local21,
        openingWidth: local48.openingWidth,
        mountProfileSize: local48.mountProfileSize,
        railSetback: local48.railSetback,
      }),
      local50 = Object.values(local49.definitions)[0],
      local51 = geometryCore_Nb(local14, local45.id, local46.id, local47, {
        slideLength: local11,
        openingDepth: local21.openingDepth,
        openingHeight: local21.openingHeight,
        railSetback: local48.railSetback,
        mountingStations: geometryCore_Kb(local50),
      });
    ((local14.definitions[local50.id] = local50),
      local14.entities.push({
        ...local49.entities[0],
        position: local51.position,
        quaternion: local51.quaternion,
        mount: local51.mount,
        productId: arg10,
      }));
  }
  let local22 = geometryCore_Eb(local14, {
    profileIds: local15.slice(0, 8).map((arg29) => arg29.id),
  }).find(
    (arg30) =>
      arg30.axes.n[2] > 0.999 &&
      fn1(arg30.plane, local10 - 18 + arg9[2]) &&
      fn1(arg30.outer[1] - arg30.outer[0], local8) &&
      fn1(arg30.outer[3] - arg30.outer[2], local9),
  );
  if (!local22) throw Error("未找到桌面真实四边顶框");
  let local23 = {
      ...geometryCore_Gb(local14, local13, local22, "overlay"),
      width: local8,
      height: local9,
      thickness: 18,
      autoCuts: false,
      manualCuts: {},
      autoFasteners: {
        version: 1,
        enabled: true,
        counts: [1, 1, 1, 1],
      },
    },
    local24 = {
      doc: {
        get state() {
          return local14;
        },
        selection: new Set(),
      },
      catalog: {
        items: arg7.catalog.items(),
        load: (arg31) => arg7.catalog.load(arg31),
      },
      connectionRecipes: local13,
    },
    local25 = await profilePlacement_p(local24, local22, local23);
  if (local25.faces.length !== 1 || local25.kits.length !== 4)
    throw Error(
      "桌面或固定件数量异常：" +
        local25.faces.length +
        " 块、" +
        local25.kits.length +
        " 套",
    );
  for (let [local52, local53] of Object.entries(local25.definitions))
    local14.definitions[local53.id] = local53;
  for (let local54 of [...local25.faces, ...local25.kits])
    ((local54.productId = arg10), local14.entities.push(local54));
  ((local25.faces[0].materialId = "marine-plywood"),
    (local14.assets[materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET.hash] =
      materialAssets_MARINE_PLYWOOD_TEXTURE_ASSET));
  let local26 = local15.map((arg32) => arg32.id),
    local27 = await new projectContainer_g({
      connectionRecipes: local13,
    }).planMachining(local14, local26, {
      allowMultiFace: true,
    });
  if (local27.records.length !== 18)
    throw Error("桌架普通连接加工应为 18 处，实际 " + local27.records.length);
  (local14.connections.push(...local27.records),
    local14.assemblyNodes.push(...local27.nodes));
  for (let local55 of local14.entities) local55.productId = arg10;
  let local28 = local15[0];
  return (
    productInstance_captureProductInstanceSpec(local14, {
      kind: value1,
      instanceId: arg10,
      origin: arg9,
      params: local7,
      anchor: local28,
    }),
    {
      state: productInstance_mergeProductAssembly(
        arg11 || arg7.document.read(),
        local14,
      ),
      added: local14.entities,
      anchor: local28,
      instanceId: arg10,
      dims: local7,
    }
  );
}
async function fn4(arg33, arg34, arg35) {
  let local56 = arg33.document.read(),
    {
      spec: local57,
      delta: local58,
      baseState: local59,
    } = productInstance_resolveProductResizeContext(local56, arg34, value1),
    local60 = await fn3(arg33, arg35, {
      origin: local57.origin.map((arg36, arg37) => arg36 + local58[arg37]),
      instanceId: local57.instanceId,
      baseState: local59,
    });
  if (JSON.stringify(arg33.document.read()) !== JSON.stringify(local56))
    throw Error("工程已变化，请重新修改成品");
  return (
    arg33.document.transact("修改双抽屉海洋板桌尺寸", (arg38) =>
      Object.assign(arg38, local60.state),
    ),
    arg33.document.select([local60.anchor.id]),
    arg33.view.fit(),
    local60
  );
}
var value2 = "marine-cabinet-v1",
  fn5 = (arg39, arg40, arg41) =>
    Number.isFinite(arg39) &&
    arg39 >= arg40 &&
    arg39 <= arg41 &&
    Math.abs(arg39 * 2 - Math.round(arg39 * 2)) < 0.000001;
function fn6(arg42) {
  let local61 = Number(arg42.width),
    local62 = Number(arg42.height),
    local63 = Number(arg42.depth),
    local64 = Number(arg42.thickness),
    local65 = Number(arg42.backThickness),
    local66 = Number(arg42.dividerCount),
    local67 = Number(arg42.shelfCount);
  if (
    !fn5(local61, 200, 2440) ||
    !fn5(local62, 200, 2440) ||
    !fn5(local63, 100, 1220) ||
    !fn5(local64, 6, 36) ||
    !fn5(local65, 6, 36) ||
    !Number.isInteger(local66) ||
    local66 < 0 ||
    local66 > 8 ||
    !Number.isInteger(local67) ||
    local67 < 0 ||
    local67 > 12
  )
    throw Error("柜体尺寸、板厚或分仓数量无效");
  if (
    local61 <= 2 * local64 + 8 ||
    local62 <= 4 * local64 + 8 ||
    local63 <= local65 + 8
  )
    throw Error("柜体外包不足以容纳板厚与加工余量");
  let local68 = local61 - 2 * local64,
    local69 = local63 - local65,
    local70 = (local68 - local66 * local64) / (local66 + 1),
    local71 = 4,
    local72 = 4;
  if (local70 <= 2 * local72 + 2 * local71)
    throw Error("分仓净宽过小，无法加工榫卯");
  let local73 = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
    local74 = [
      [0, 0, 1],
      [0, -1, 0],
      [1, 0, 0],
    ],
    local75 = [
      [0, 0, 1],
      [0, 1, 0],
      [-1, 0, 0],
    ],
    local76 = [
      [1, 0, 0],
      [0, 0, 1],
      [0, -1, 0],
    ],
    local77 = [
      [0, 0, 1],
      [0, 1, 0],
      [1, 0, 0],
    ],
    local78 = [],
    fn64 = (arg43, arg44, arg45, arg46, arg47, arg48, arg49) =>
      local78.push({
        role: arg43,
        name: arg44,
        length: arg45,
        breadth: arg46,
        thickness: arg47,
        origin: arg48,
        axes: arg49,
      });
  (fn64(
    "left_side",
    "左侧板",
    local62,
    local63,
    local64,
    [0, local63, 0],
    local74,
  ),
    fn64(
      "right_side",
      "右侧板",
      local62,
      local63,
      local64,
      [local61, 0, 0],
      local75,
    ),
    fn64("bottom", "底板", local68, local69, local64, [local64, 0, 0], local73),
    fn64(
      "top",
      "顶板",
      local68,
      local63,
      local64,
      [local64, 0, local62 - local64],
      local73,
    ),
    fn64(
      "back",
      "背板",
      local68,
      local62 - local64,
      local65,
      [local64, local63, 0],
      local76,
    ));
  for (let local79 = 0; local79 < local66; local79++)
    fn64(
      "divider",
      "竖隔板" + (local79 + 1),
      local62 - 2 * local64,
      local69,
      local64,
      [local64 + (local79 + 1) * local70 + local79 * local64, 0, local64],
      local77,
    );
  if (local67) {
    let local80 = (local62 - 2 * local64 - local67 * local64) / (local67 + 1);
    if (local80 <= 2 * local72) throw Error("柜体高度不足以形成有效层板净空");
    for (let local81 = 0; local81 < local67; local81++)
      for (let local82 = 0; local82 <= local66; local82++)
        fn64(
          "shelf",
          local66
            ? "层板" + (local81 + 1) + "-仓" + (local82 + 1)
            : "中间层板" + (local81 + 1),
          local70,
          local69,
          local64,
          [
            local64 + local82 * (local70 + local64),
            0,
            local64 + local80 + local81 * (local64 + local80),
          ],
          local73,
        );
  }
  return local78;
}
function fn7(
  arg50,
  arg51,
  {
    origin: arg52 = [0, 0, 0],
    instanceId: arg53 = crypto.randomUUID(),
    baseState: arg54 = null,
    verifiedPreset: arg55 = false,
  } = {},
) {
  let local83 = fn6(arg51),
    local84 = {
      entities: [],
      connections: [],
      assemblyNodes: [],
      definitions: {},
      assets: {},
    },
    local85 = arg50.THREE;
  if (
    arg55 &&
    !Object.entries(productTemplates_PRODUCT_TEMPLATES.params).every(
      ([arg56, arg57]) => arg51[arg56] === arg57,
    )
  )
    throw Error("已验证柜体仅支持已核对的 800 × 720 × 350 mm 规格");
  for (let [local88, local89] of local83.entries()) {
    let local90 = local89.axes.map((arg58) => new local85.Vector3(...arg58)),
      local91 = local90[0].clone().cross(local90[1]).dot(local90[2]) < 0;
    local91 && local90[2].negate();
    let local92 = new local85.Matrix4().makeBasis(...local90),
      local93 = new local85.Quaternion().setFromRotationMatrix(local92),
      local94 = arg55
        ? productTemplates_PRODUCT_TEMPLATES.boards[local88]
        : null,
      local95 =
        local89.role +
        ":" +
        local83
          .slice(0, local88 + 1)
          .filter((arg59) => arg59.role === local89.role).length;
    if (
      local94 &&
      (local94.role !== local89.role ||
        local94.memberKey !== local95 ||
        JSON.stringify(local94.origin) !== JSON.stringify(local89.origin) ||
        local94.thickness !== local89.thickness)
    )
      throw Error("已验证柜体板件与插件基准失配");
    let local96 = arg50.model.entity("face", {
      name: local89.name,
      position: local89.origin.map((arg60, arg61) => arg60 + arg52[arg61]),
      quaternion: local93.toArray(),
      ...(local91
        ? {
            scale: [1, 1, -1],
          }
        : {}),
      polygon: local94
        ? structuredClone(local94.profile)
        : [
            [0, 0],
            [local89.length, 0],
            [local89.length, local89.breadth],
            [0, local89.breadth],
          ],
      holes: local94 ? structuredClone(local94.holes) : [],
      depth: local89.thickness,
      materialId: "marine-plywood",
      productId: arg53,
      cabinetBoard: {
        version: 1,
        role: local89.role,
        memberKey: local95,
        ...(local94
          ? {
              templateId: productTemplates_PRODUCT_TEMPLATES.id,
            }
          : {
              joineryStatus: "unverified",
            }),
      },
    });
    local84.entities.push(local96);
  }
  let local86 = local84.entities[0],
    local87 = {
      width: Number(arg51.width),
      height: Number(arg51.height),
      depth: Number(arg51.depth),
      thickness: Number(arg51.thickness),
      backThickness: Number(arg51.backThickness),
      dividerCount: Number(arg51.dividerCount),
      shelfCount: Number(arg51.shelfCount),
      ...(arg55
        ? {
            verifiedTemplateId: productTemplates_PRODUCT_TEMPLATES.id,
          }
        : {}),
    };
  return (
    productInstance_captureProductInstanceSpec(local84, {
      kind: value2,
      instanceId: arg53,
      origin: arg52,
      params: local87,
      anchor: local86,
    }),
    {
      state: productInstance_mergeProductAssembly(
        arg54 || arg50.document.read(),
        local84,
      ),
      anchor: local86,
      instanceId: arg53,
    }
  );
}
function fn8(arg62, arg63, arg64) {
  let local97 = arg62.document.read(),
    {
      spec: local98,
      delta: local99,
      baseState: local100,
    } = productInstance_resolveProductResizeContext(local97, arg63, value2),
    local101 = fn7(arg62, arg64, {
      origin: local98.origin.map((arg65, arg66) => arg65 + local99[arg66]),
      instanceId: local98.instanceId,
      baseState: local100,
    });
  if (JSON.stringify(arg62.document.read()) !== JSON.stringify(local97))
    throw Error("工程已变化，请重新修改成品");
  return (
    arg62.document.transact("修改海洋板柜体尺寸", (arg67) =>
      Object.assign(arg67, local101.state),
    ),
    arg62.document.select([local101.anchor.id]),
    arg62.view.fit(),
    local101
  );
}
import { zipSync as fflate_zipSync, strToU8 as fflate_strToU8 } from "fflate";
import * as THREE_2 from "three";
var value3 = "bound-source-geometry",
  value4 = ["x", "y", "z"],
  value5 = 0.00001,
  fn9 = (arg68) => new THREE_2.Vector3(...arg68),
  fn10 = (arg69) => new THREE_2.Quaternion(...arg69),
  fn11 = (arg70) => Math.round(arg70 * 1000000) / 1000000,
  fn12 = (arg71, arg72) =>
    fn9(arg72).applyQuaternion(fn10(arg71.quaternion)).add(fn9(arg71.position)),
  fn13 = (arg73, arg74) =>
    arg74
      .clone()
      .sub(fn9(arg73.position))
      .applyQuaternion(fn10(arg73.quaternion).invert()),
  fn14 = (arg75, arg76) => {
    let local102 = [];
    for (let local103 of [arg75.x, arg76.x])
      for (let local104 of [arg75.y, arg76.y])
        for (let local105 of [arg75.z, arg76.z])
          local102.push(new THREE_2.Vector3(local103, local104, local105));
    return local102;
  };
function fn15(arg77, arg78) {
  if (
    !arg78?.bounds?.min ||
    !arg78?.bounds?.max ||
    !Number.isFinite(arg77.length) ||
    arg77.length <= 0 ||
    arg77.scale?.some((arg79) => Math.abs(arg79 - 1) > value5)
  )
    throw Error("成品含无法建立正交参数的型材");
  let local106 = new THREE_2.Box3();
  for (let local109 of fn14(
    fn9([arg78.bounds.min[0], arg78.bounds.min[1], 0]),
    fn9([arg78.bounds.max[0], arg78.bounds.max[1], arg77.length]),
  ))
    local106.expandByPoint(fn12(arg77, local109.toArray()));
  let local107 = new THREE_2.Vector3(0, 0, 1)
      .applyQuaternion(fn10(arg77.quaternion))
      .normalize(),
    local108 = value4.findIndex(
      (arg80, arg81) => Math.abs(local107.getComponent(arg81)) > 0.99999,
    );
  if (local108 < 0) throw Error("成品包含斜向型材，不能按正交站位整体调整");
  for (let local110 of [
    [1, 0, 0],
    [0, 1, 0],
  ]) {
    let local111 = fn9(local110).applyQuaternion(fn10(arg77.quaternion));
    if (
      !value4.some(
        (arg82, arg83) => Math.abs(local111.getComponent(arg83)) > 0.99999,
      )
    )
      throw Error("型材截面已绕轴旋转，不能按正交站位整体调整");
  }
  return {
    box: local106,
    axis: local108,
  };
}
function fn16(arg84) {
  let local112 = [];
  for (let local113 of [arg84.polygon, ...(arg84.holes || [])])
    for (let local114 of local113) local112.push(fn12(arg84, [...local114, 0]));
  return local112;
}
function fn17(arg85, arg86, arg87) {
  let local115 = [];
  for (let [local119, local120] of arg87.sort(
    (arg88, arg89) => arg88[0] - arg89[0],
  ))
    !local115.length || local119 - local115.at(-1)[1] > 0.15
      ? local115.push([local119, local120])
      : (local115.at(-1)[1] = Math.max(local115.at(-1)[1], local120));
  let local116 = [],
    local117 = [],
    local118 = arg85;
  for (let [local121, local122] of local115) {
    if (local121 > local118 + 0.15) {
      let local123 = {
        kind: "gap",
        from: local118,
        to: local121,
        index: local117.length,
      };
      (local116.push(local123), local117.push(local121 - local118));
    }
    (local116.push({
      kind: "fixed",
      from: local121,
      to: local122,
    }),
      (local118 = local122));
  }
  if (
    (arg86 > local118 + 0.15 &&
      (local116.push({
        kind: "gap",
        from: local118,
        to: arg86,
        index: local117.length,
      }),
      local117.push(arg86 - local118)),
    !local117.length)
  )
    throw Error("成品骨架没有可调整的净跨站位");
  return {
    min: arg85,
    max: arg86,
    segments: local116,
    gaps: local117,
    currentGaps: [...local117],
  };
}
var fn18 = (arg90) => Math.round(arg90 * 2) / 2;
function fn19(arg91, arg92) {
  let local124 = arg92.definitions[arg91.componentId];
  if (arg91.type === "component" && local124?.kind === "profile")
    return "profile";
  if (arg91.type === "face" && !arg91.boardSegment && !arg91.boardMount) {
    if (!arg91.boardSurface) return "face";
    let local125 = arg91.boardSurface;
    if (
      !local125.sourceDesign &&
      !local125.userCutouts?.length &&
      !local125.sheet &&
      local125.fastenerType !== "slot-strip" &&
      !arg91.pegboard
    )
      return "board";
  }
  return arg91.type === "panel" &&
    !arg91.boardMount &&
    !arg91.boardSegment &&
    !arg91.pegboard &&
    (!arg91.scale || arg91.scale.every((arg93) => Math.abs(arg93 - 1) < value5))
    ? "panel"
    : arg91.boardFastenerMount && arg91.boardFastenerMount.kind !== "slot-strip"
      ? "board-fastener"
      : local124?.drawerSpec?.version === 4 &&
          (arg91.mount?.leftRailId || local124.drawerSpec.kind === "wood")
        ? "drawer"
        : arg91.drawerHandleMount?.drawerId
          ? "drawer-handle"
          : arg91.doorHandleMount?.doorId
            ? "door-handle"
            : local124?.doorSpec?.version === 2 && arg91.mount?.version === 2
              ? "door"
              : arg91.type === "component" &&
                  local124?.kind === "part" &&
                  !arg91.mount &&
                  !arg91.boardFastenerMount &&
                  !arg91.boardSurface &&
                  !arg91.boardMount &&
                  !arg91.boardSegment &&
                  !arg91.pegboard &&
                  (!arg91.scale ||
                    arg91.scale.every((arg94) => Math.abs(arg94 - 1) < value5))
                ? "rigid-part"
                : null;
}
function fn20(arg95, arg96, arg97) {
  let local126 = arg96.boardSurface,
    local127 = local126.basePose,
    fn65 = (arg98) => {
      let local130 = geometryCore_Eb(arg95, arg98),
        local131 =
          local126.mode === "overlay" || local126.frame?.edgeProfileIds
            ? geometryCore_Fb(arg95, arg98)
            : [],
        local132 = new Map();
      for (let local133 of [...local130, ...local131]) {
        let local134 =
          [...local133.profileIds].sort().join("|") +
          "|" +
          local133.axes.n.map((arg99) => Math.round(arg99 * 1000)).join(",");
        local132.has(local134) || local132.set(local134, local133);
      }
      return [...local132.values()];
    };
  if (!geometryCore_Db(arg95, local126.frame)) {
    let local135 = fn9(arg96.position)
        .addScaledVector(fn9(local126.frame.axes.n), 10000)
        .toArray(),
      local136 = fn65({
        profileIds: local126.frame.references.map((arg100) => arg100.id),
        cameraPosition: local135,
      });
    for (let local137 of local136)
      if (
        ["u", "v", "n"].every((arg101) =>
          local137.axes[arg101].every(
            (arg102, arg103) =>
              Math.abs(arg102 - local126.frame.axes[arg101][arg103]) < 0.001,
          ),
        )
      )
        try {
          let local138 = geometryCore_Gb(arg95, arg97, local137, local126.mode),
            local139 = {
              ...arg96,
              hidden: false,
              boardSurface: {
                ...local126,
                basePose: {
                  position: [...arg96.position],
                  quaternion: [...arg96.quaternion],
                },
              },
            },
            local140 = geometryCore_Ib(
              arg95,
              local137,
              {
                ...local126,
                slotEdges: local138.slotEdges,
                slotPlane: local138.slotPlane,
                slotReference: local138.slotReference,
              },
              {
                existing: local139,
              },
            );
          if (
            fn9(local140.position).distanceTo(fn9(arg96.position)) < 0.05 &&
            fn10(local140.quaternion).angleTo(fn10(arg96.quaternion)) < 0.005
          )
            return {
              ...arg96,
              boardSurface: local140.boardSurface,
            };
        } catch {}
    throw Error(
      (arg96.name || "板件") +
        "（" +
        arg96.id +
        "）的四边框架引用已变化，当前板面无法与型材几何核对",
    );
  }
  if (
    !local127 ||
    (fn9(arg96.position).distanceTo(fn9(local127.position)) < 0.05 &&
      fn10(arg96.quaternion).angleTo(fn10(local127.quaternion)) < 0.005)
  )
    return arg96;
  let local128 = new THREE_2.Vector3(0, 0, 1).applyQuaternion(
      fn10(arg96.quaternion),
    ),
    local129 = fn65({
      cameraPosition: fn9(arg96.position)
        .addScaledVector(local128, 10000)
        .toArray(),
    });
  for (let local141 of local129)
    if (!(
      fn9(local141.axes.n).dot(local128) < 0.999 ||
      Math.abs(local141.plane - fn9(arg96.position).dot(local128)) >
        local126.thickness + 25
    ))
      try {
        let local142 = geometryCore_Gb(arg95, arg97, local141, local126.mode),
          local143 = geometryCore_Ib(arg95, local141, {
            ...local126,
            slotEdges: local142.slotEdges,
            slotPlane: local142.slotPlane,
            slotReference: local142.slotReference,
          });
        if (
          fn9(local143.position).distanceTo(fn9(arg96.position)) < 0.05 &&
          fn10(local143.quaternion).angleTo(fn10(arg96.quaternion)) < 0.005
        )
          return {
            ...arg96,
            boardSurface: local143.boardSurface,
          };
      } catch {}
  return {
    ...arg96,
    boardSurface: {
      ...local126,
      basePose: {
        position: [...arg96.position],
        quaternion: [...arg96.quaternion],
      },
    },
  };
}
function fn21(arg104, arg105, arg106, arg107, arg108) {
  let local144 = arg105.boardSurface,
    local145 = structuredClone(local144.frame),
    { u: local146, v: local147, n: local148 } = local145.axes,
    fn66 = (arg109, arg110) =>
      fn11(
        arg106(fn9(arg109).multiplyScalar(arg110).toArray()).dot(fn9(arg109)),
      );
  for (let local155 of ["inner", "outer"])
    local145[local155] = local145[local155].map((arg111, arg112) =>
      fn66(arg112 < 2 ? local146 : local147, arg111),
    );
  for (let local156 of ["plane", "normalCenter"])
    local145[local156] = fn66(local148, local145[local156]);
  local145.references = local145.references.map((arg113) => {
    let {
      id: local157,
      componentId: local158,
      position: local159,
      quaternion: local160,
      length: local161,
    } = arg107.get(arg113.id);
    return {
      id: local157,
      componentId: local158,
      position: [...local159],
      quaternion: [...local160],
      length: local161,
    };
  });
  let { mode: local149 } = local144,
    local150 = geometryCore_Gb(arg104, arg108, local145, local149),
    local151 =
      local149 === "overlay" ? local144.frame.outer : local144.frame.inner,
    local152 = local149 === "overlay" ? local145.outer : local145.inner,
    local153 = fn11(
      local144.width +
        (local152[1] - local152[0]) -
        (local151[1] - local151[0]),
    ),
    local154 = fn11(
      local144.height +
        (local152[3] - local152[2]) -
        (local151[3] - local151[2]),
    );
  return geometryCore_Ib(
    arg104,
    local145,
    {
      ...local144,
      width: local153,
      height: local154,
      slotEdges: local150.slotEdges,
      slotPlane: local150.slotPlane,
      slotReference: local150.slotReference,
    },
    {
      existing: {
        ...arg105,
        hidden: false,
      },
    },
  );
}
function fn22(arg114, arg115, arg116, arg117, arg118) {
  let local162 = arg117.get(arg115.id),
    local163 = arg114.entities.filter(
      (arg119) => arg119.boardFastenerMount?.boardId === arg115.id,
    );
  if (
    (Object.assign(local162, fn21(arg114, arg115, arg116, arg117, arg118), {
      hidden: arg115.hidden,
    }),
    !local163.length)
  )
    return;
  let local164 = {},
    local165 = local162.boardSurface?.fastenerType === "shelf-support";
  for (let local166 of Object.values(arg114.definitions))
    (local166.slotStripSpec &&
      (local164[
        local166.slotStripSpec.code + ":" + local166.slotStripSpec.lengthMm
      ] = local166),
      local166.acrylicOverlaySpec &&
        (local164[
          "acrylic:" +
            local166.acrylicOverlaySpec.series +
            ":" +
            local166.acrylicOverlaySpec.thicknessMm
        ] = local166),
      local165
        ? local166.shelfSupportSeries &&
          (local166.shelfSupportFace || "front") ===
            (local162.boardSurface.supportFace || "front") &&
          (local164[local166.shelfSupportSeries] = local166)
        : local166.boardFastenerSeries &&
          (local164[local166.boardFastenerSeries] = local166));
  try {
    let local167 = geometryCore_zb(arg114, local162, local164, local163);
    for (let local168 of local167)
      arg117.has(local168.id) &&
        Object.assign(arg117.get(local168.id), local168);
  } catch {}
}
function fn23(arg120, arg121, arg122, arg123, arg124) {
  let local169 = arg121.definitions[arg122.componentId],
    local170 = local169.drawerSpec,
    local171 = fn10(arg122.quaternion),
    local172 = new THREE_2.Vector3(1, 0, 0).applyQuaternion(local171),
    local173 = new THREE_2.Vector3(0, 1, 0).applyQuaternion(local171),
    local174 = new THREE_2.Vector3(0, 0, 1).applyQuaternion(local171),
    local175 = fn9(arg122.position),
    local176 = local175
      .clone()
      .addScaledVector(local172, local170.openingWidth),
    local177 = local175
      .clone()
      .addScaledVector(local173, local170.openingDepth),
    local178 = local175
      .clone()
      .addScaledVector(local174, local170.openingHeight),
    local179 = arg123(local175.toArray()),
    local180 = arg123(local176.toArray()),
    local181 = arg123(local177.toArray()),
    local182 = arg123(local178.toArray()),
    local183 = Math.max(
      120,
      fn18(local180.clone().sub(local179).dot(local172)),
    ),
    local184 = Math.max(
      304,
      fn18(local181.clone().sub(local179).dot(local173)),
    ),
    local185 = Math.max(50, fn18(local182.clone().sub(local179).dot(local174))),
    local186 = Math.max(300, fn18(local184 - 20)),
    local187 = [...geometryCore_J]
      .reverse()
      .find(
        (arg125) => arg125 + 4 <= local184 + 0.15 && arg125 <= local186 + 0.15,
      );
  if (!local187)
    throw Error(
      arg122.name +
        " 调整后深度 " +
        local184 +
        " mm 无法匹配 300 mm 及以上标准滑轨",
    );
  let local188 = {
    ...local170,
    openingWidth: local183,
    openingHeight: local185,
    openingDepth: local184,
    boxDepth: local186,
    slideLength: local187,
  };
  delete local188.productionRecipe;
  let local189 = geometryCore_M(local188),
    local190 = Object.values(local189.definitions)[0],
    local191 = geometryCore_Pb(local169, local190, arg122.partMaterials);
  return (
    (arg120.definitions[local190.id] = local190),
    {
      componentId: local190.id,
      position: local179.toArray().map(fn18),
      quaternion: [...arg122.quaternion],
      ...(local191
        ? {
            partMaterials: local191,
          }
        : {}),
      ...(arg122.name === local169.name
        ? {
            name: local190.name,
          }
        : {}),
      ...(arg122.drawer
        ? {
            drawer: {
              ...arg122.drawer,
              slideLength: local190.drawerSpec.slideLength,
            },
          }
        : {}),
    }
  );
}
function fn24(arg126, arg127, arg128, arg129, arg130, arg131) {
  let local192 = arg127.definitions[arg128.componentId],
    local193 = local192.drawerSpec;
  if (local193.kind === "wood" && !arg128.mount?.leftRailId)
    return fn23(arg126, arg127, arg128, arg131, arg130);
  let {
      leftRailId: local194,
      rightRailId: local195,
      front: local196,
      datum: local197 = "rail-end",
    } = arg128.mount,
    fn67 = (arg132) =>
      geometryCore_Mb(arg132, local194, local195, {
        front: local196,
        datum: local197,
      }),
    local198 = fn67(arg127),
    local199 = fn67(arg126),
    local200 = fn18(
      local193.openingDepth + local199.frameDepth - local198.frameDepth,
    ),
    local201 = new THREE_2.Vector3(1, 0, 0).applyQuaternion(
      fn10(arg128.quaternion),
    ),
    local202 = fn9(arg128.position),
    local203 = profilePlacementSolver_findProfilePlacementCandidates(
      arg127,
    ).filter(
      (arg133) =>
        Math.abs(arg133.openingWidth - local193.openingWidth) < 0.15 &&
        Math.abs(arg133.openingHeight - local193.openingHeight) < 0.15 &&
        Math.abs(fn9(arg133.axes.u).dot(local201)) > 0.999 &&
        Math.abs(local202.dot(fn9(arg133.axes.u)) - arg133.inner[0]) < 0.5 &&
        Math.abs(local202.z - arg133.inner[2]) < 30 &&
        Math.abs(local202.dot(fn9(arg133.axes.n)) - arg133.plane) < 200,
    ),
    local204 = local193.openingHeight;
  if (local203.length === 1) {
    let local209 = new Set(arg129),
      local210 = profilePlacementSolver_findProfilePlacementCandidates({
        ...arg126,
        entities: arg126.entities.filter((arg134) => local209.has(arg134.id)),
      }).find(
        (arg135) =>
          arg135.id === local203[0].id &&
          arg135.axes.n.every(
            (arg136, arg137) =>
              Math.abs(arg136 - local203[0].axes.n[arg137]) < 0.001,
          ),
      );
    if (!local210) throw Error(arg128.name + " 的上下开口边界在调整后无法核对");
    local204 = local210.openingHeight;
  } else
    arg130.push(
      arg128.name + " 的双轨未提供唯一上下开口见证，抽屉净高保持原规格",
    );
  let local205 =
      local193.kind === "aluminum-acrylic" &&
      local193.version === 4 &&
      local197 === "front-face" &&
      local193.boxDepth === local193.openingDepth - 20 &&
      arg128.drawer?.slideSelection !== "manual"
        ? geometryCore_Ob(arg126, local199, {
            ...local193,
            openingHeight: local204,
            ...(local193.sideClearance === void 0
              ? {
                  sideClearance: 12.7,
                }
              : {}),
          })
        : null,
    local206 = local205
      ? Object.values(local205.resolved.definitions)[0]
      : Object.values(
          geometryCore_M({
            ...local193,
            ...(local193.kind === "aluminum-acrylic" &&
            local193.version === 4 &&
            local193.sideClearance === void 0
              ? {
                  sideClearance: 12.7,
                }
              : {}),
            openingWidth: local199.openingWidth,
            openingHeight: local204,
            openingDepth: local200,
            mountProfileSize: local199.mountProfileSize,
            railSetback: local199.railSetback,
          }).definitions,
        )[0],
    local207 =
      local205?.mount ||
      geometryCore_Mb(arg126, local194, local195, {
        front: local196,
        datum: local197,
        slideLength: local193.slideLength,
        openingDepth: local200,
        openingHeight: local204,
        railSetback: local199.railSetback,
        mountingStations: geometryCore_Kb(local206),
      }),
    local208 = geometryCore_Pb(local192, local206, arg128.partMaterials);
  if (local208 === null)
    throw Error(arg128.name + " 的分件材质无法匹配新滑轨，已停止调整");
  return (
    (arg126.definitions[local206.id] = local206),
    {
      componentId: local206.id,
      position: local207.position,
      quaternion: local207.quaternion,
      mount: local207.mount,
      ...(local208
        ? {
            partMaterials: local208,
          }
        : {}),
      ...(arg128.name === local192.name
        ? {
            name: local206.name,
          }
        : {}),
      ...(arg128.drawer
        ? {
            drawer: {
              ...arg128.drawer,
              slideLength: local206.drawerSpec.slideLength,
            },
          }
        : {}),
    }
  );
}
function fn25(arg138, arg139, arg140, arg141, arg142) {
  let local211 = new Map();
  for (let local212 of arg140) {
    let local213 = local212.mount,
      local214 = fn9(local213.axes.n),
      local215 = local214.toArray().join(",");
    local211.has(local215) ||
      local211.set(
        local215,
        profilePlacementSolver_findProfilePlacementCandidates(arg138, {
          cameraPosition: local214.multiplyScalar(1000000).toArray(),
        }),
      );
    let local216 = local211
      .get(local215)
      .find(
        (arg143) =>
          arg143.id === local213.apertureId &&
          arg143.axes.n.every(
            (arg144, arg145) =>
              Math.abs(arg144 - local213.axes.n[arg145]) < value5,
          ) &&
          arg143.profileIds.every(
            (arg146, arg147) => arg146 === local213.profileIds[arg147],
          ),
      );
    if (!local216) throw Error("调整后无法在原型材上保持门洞");
    let local217 = arg140
      .filter(
        (arg148) =>
          arg148.mount.apertureId === local213.apertureId &&
          arg148.mount.profileIds.every(
            (arg149, arg150) => arg149 === local213.profileIds[arg150],
          ),
      )
      .sort(
        (arg151, arg152) => arg151.mount.leafIndex - arg152.mount.leafIndex,
      );
    if (local217.length !== local213.leafCount)
      throw Error("原门洞缺少门扇，无法保持门缝");
    if (local212 !== local217[0]) continue;
    let local218 = arg139.definitions[local212.componentId].doorSpec,
      local219 = {
        ...local218,
        ...local213,
        count: local213.leafCount,
        hingeSides: local217.map(
          (arg153) => arg139.definitions[arg153.componentId].doorSpec.hingeSide,
        ),
      };
    delete local219.leafHeight;
    let local220 = fn9(local212.position).dot(fn9(local213.axes.v)),
      local221 =
        local213.mounts.bottom === "inset"
          ? local213.openingInner[2] + local213.reveal
          : local213.openingOuter[2] + local213.reveal;
    if (local213.mounts.bottom !== "half" && local220 > local221 + 0.25) {
      let local223 = fn9(local212.position).addScaledVector(
        fn9(local213.axes.v),
        local218.leafHeight,
      );
      local219.leafHeight = fn18(
        arg141(local223.toArray())
          .sub(arg141(local212.position))
          .dot(fn9(local213.axes.v)),
      );
    }
    let local222 = projectContainer_e(local216, local219);
    Object.assign(arg138.definitions, local222.definitions);
    for (let [local224, local225] of local217.entries()) {
      let {
          componentId: local226,
          position: local227,
          quaternion: local228,
          mount: local229,
        } = local222.entities[local224],
        local230 = arg142.get(local225.id);
      Object.assign(local230, {
        componentId: local226,
        position: local227,
        quaternion: local228,
        mount: local229,
      });
      for (let local231 of arg138.entities.filter(
        (arg154) => arg154.doorHandleMount?.doorId === local225.id,
      )) {
        let local232 = (
          arg138.definitions[local226]?.meshData?.parts || []
        ).find((arg155) => arg155.role === "door-leaf");
        if (!local232?.positions?.length) continue;
        let local233 = 1 / 0,
          local234 = -1 / 0,
          local235 = 1 / 0,
          local236 = 1 / 0,
          local237 = -1 / 0;
        for (
          let local238 = 0;
          local238 < local232.positions.length;
          local238 += 3
        ) {
          let local239 = local232.positions[local238],
            local240 = local232.positions[local238 + 1],
            local241 = local232.positions[local238 + 2];
          (local239 < local233 && (local233 = local239),
            local239 > local234 && (local234 = local239),
            local240 < local235 && (local235 = local240),
            local241 < local236 && (local236 = local241),
            local241 > local237 && (local237 = local241));
        }
        if (Number.isFinite(local233)) {
          let local242 = local231.doorHandleMount,
            local243 = new THREE_2.Vector3(
              (local233 + local234) / 2 + (local242.horizontalOffsetMm || 0),
              local235,
              local237 - (local242.topOffsetMm ?? (local237 - local236) / 2),
            );
          ((local231.position = local243
            .applyQuaternion(fn10(local230.quaternion))
            .add(fn9(local230.position))
            .toArray()
            .map(fn11)),
            (local231.quaternion = [...local230.quaternion]));
        }
      }
    }
  }
}
function fn26(arg156, arg157, arg158) {
  if (!arg157.length) {
    if (arg156) throw Error("内部尺寸与外包尺寸互相冲突");
    return new Map();
  }
  let local244 = arg157.reduce((arg159, arg160) => arg159 + arg158[arg160], 0),
    local245 = arg157.map((arg161) => ({
      index: arg161,
      ideal: arg156 * (arg158[arg161] / local244),
    })),
    local246 = new Map(
      local245.map((arg162) => [arg162.index, Math.trunc(arg162.ideal)]),
    ),
    local247 =
      arg156 -
      [...local246.values()].reduce((arg163, arg164) => arg163 + arg164, 0);
  local245.sort(
    (arg165, arg166) =>
      Math.abs(arg166.ideal - Math.trunc(arg166.ideal)) -
        Math.abs(arg165.ideal - Math.trunc(arg165.ideal)) ||
      arg165.index - arg166.index,
  );
  for (
    let local248 = 0;
    local247 !== 0;
    local248 = (local248 + 1) % local245.length
  ) {
    let local249 = Math.sign(local247);
    (local246.set(
      local245[local248].index,
      local246.get(local245[local248].index) + local249,
    ),
      (local247 -= local249));
  }
  return local246;
}
function fn27(arg167, arg168, arg169, arg170, arg171 = []) {
  let local250 = arg167.currentGaps,
    local251 = local250.map(
      (arg172, arg173) => arg169[arg170 + "Gap" + arg173],
    ),
    local252 = [];
  for (let local263 of arg171)
    if (local263.axis === arg170 && local263.gapIndex !== void 0) {
      if (
        !Number.isInteger(local263.gapIndex) ||
        local263.gapIndex < 0 ||
        local263.gapIndex >= local250.length
      )
        throw Error("锁定的净跨站位不存在");
      ((local251[local263.gapIndex] =
        local263.value === void 0
          ? local250[local263.gapIndex]
          : local263.value),
        local252.push(local263.gapIndex));
    }
  for (let local264 = 0; local264 < local251.length; local264++)
    local251[local264] !== void 0 &&
      Math.abs(Number(local251[local264]) - local250[local264]) > 0.24 &&
      !local252.includes(local264) &&
      local252.push(local264);
  let local253 = arg167.segments
      .filter((arg174) => arg174.kind === "fixed")
      .reduce((arg175, arg176) => arg175 + arg176.to - arg176.from, 0),
    local254 = arg168 - local253,
    local255 = local250.reduce((arg177, arg178) => arg177 + arg178, 0),
    local256 = local250.map(() => 0),
    local257 = new Set(local252);
  for (let local265 of local252)
    local256[local265] = Math.round(
      (Number(local251[local265]) - local250[local265]) * 2,
    );
  let local258 = arg171
    .filter((arg179) => arg179.axis === arg170 && arg179.from !== void 0)
    .sort(
      (arg180, arg181) => arg180.to - arg180.from - (arg181.to - arg181.from),
    );
  for (let local266 of local258) {
    let local267 = Number(local266.from),
      local268 = Number(local266.to),
      local269 = Number(local266.value ?? local268 - local267);
    if (
      !Number.isFinite(local267) ||
      !Number.isFinite(local268) ||
      !Number.isFinite(local269) ||
      local268 - local267 <= 1 ||
      local269 <= 1
    )
      throw Error("锁定的开口区间无效");
    let local270 = arg167.min,
      local271 = 0,
      local272 = [];
    for (let local277 of arg167.segments) {
      let local278 =
          local277.kind === "gap"
            ? local250[local277.index]
            : local277.to - local277.from,
        local279 = local270 + local278,
        local280 = Math.max(
          0,
          Math.min(local279, local268) - Math.max(local270, local267),
        );
      if (
        ((local271 += local280),
        local277.kind === "gap" && local280 >= local278 - 0.001)
      )
        local272.push(local277.index);
      else {
        if (
          local277.kind === "gap" &&
          local280 > 0.001 &&
          !local257.has(local277.index)
        )
          throw Error("锁定开口边界落在可伸缩净跨内部，请选型材边界");
      }
      local270 = local279;
    }
    if (Math.abs(local271 - (local268 - local267)) > 0.01)
      throw Error("锁定开口超出成品骨架");
    let local273 = local272.reduce(
        (arg182, arg183) => arg182 + local256[arg183],
        0,
      ),
      local274 = Math.round((local269 - (local268 - local267)) * 2) - local273,
      local275 = local272.filter((arg184) => !local257.has(arg184)),
      local276 = fn26(local274, local275, local250);
    for (let [local281, local282] of local276) local256[local281] += local282;
    for (let local283 of local272) local257.add(local283);
  }
  let local259 =
      Math.round((local254 - local255) * 2) -
      local256.reduce((arg185, arg186) => arg185 + arg186, 0),
    local260 = local250
      .map((arg187, arg188) => arg188)
      .filter((arg189) => !local257.has(arg189)),
    local261 = fn26(local259, local260, local250),
    local262 = local250.map(
      (arg190, arg191) =>
        arg190 + (local256[arg191] + (local261.get(arg191) || 0)) / 2,
    );
  if (
    local262.some((arg192) => !Number.isFinite(arg192) || arg192 <= 1) ||
    Math.abs(
      local262.reduce((arg193, arg194) => arg193 + arg194, 0) - local254,
    ) > 0.001
  )
    throw Error(
      "锁定净跨与外包尺寸冲突，或内部净跨不足，无法保持型材截面及板件间隙",
    );
  for (let local284 of local258) {
    let local285 = arg167.min,
      local286 = 0;
    for (let local287 of arg167.segments) {
      let local288 =
          local287.kind === "gap"
            ? local250[local287.index]
            : local287.to - local287.from,
        local289 = local285 + local288,
        local290 = Math.max(
          0,
          Math.min(local289, local284.to) - Math.max(local285, local284.from),
        );
      ((local286 +=
        local290 *
        (local287.kind === "gap" ? local262[local287.index] / local288 : 1)),
        (local285 = local289));
    }
    if (
      Math.abs(
        local286 - Number(local284.value ?? local284.to - local284.from),
      ) > 0.01
    )
      throw Error("多个锁定开口区间互相冲突，无法保持实际净尺寸");
  }
  return local262;
}
function fn28(arg195, arg196, arg197) {
  if (arg197 <= arg195.min) return arg197;
  let local291 = arg195.min;
  for (let local292 of arg195.segments) {
    let local293 =
      local292.kind === "gap"
        ? arg196[local292.index]
        : local292.to - local292.from;
    if (arg197 <= local292.to + value5)
      return (
        local291 +
        ((arg197 - local292.from) * local293) / (local292.to - local292.from)
      );
    local291 += local293;
  }
  return local291 + arg197 - arg195.max;
}
function fn29(arg198, arg199, arg200) {
  return (arg201, arg202 = false) =>
    new THREE_2.Vector3(
      ...arg201.map((arg203, arg204) =>
        fn11(
          fn28(
            arg198.axes[value4[arg204]],
            arg199[value4[arg204]],
            arg203 - (arg202 && arg204 === 0 ? arg198.boardOffsetX : 0),
          ) +
            arg200[arg204] +
            (arg202 && arg204 === 0 ? arg198.boardOffsetX : 0),
        ),
      ),
    );
}
function fn30(arg205, arg206) {
  let local294 = new Set(arg205.memberIds);
  ((arg205.memberGeometry = Object.fromEntries(
    arg206.entities
      .filter((arg207) => local294.has(arg207.id))
      .map((arg208) => [
        arg208.id,
        {
          position: [...arg208.position],
          fingerprint: cloneUtils_createEntityFingerprint(arg208),
        },
      ]),
  )),
    (arg205.connectionGeometry = Object.fromEntries(
      arg206.connections
        .filter((arg209) => arg205.connectionIds.includes(arg209.id))
        .map((arg210) => [arg210.id, JSON.stringify(arg210)]),
    )));
  let local295 = arg206.entities.find(
    (arg211) => arg211.id === arg205.memberIds[0],
  );
  arg205.anchorPosition = [...local295.position];
}
function fn31(
  arg212,
  {
    sourceHash: arg213 = null,
    sourceId: arg214 = null,
    recipes: arg215 = null,
  } = {},
) {
  if (arg212.entities.some((arg216) => arg216.productSpec)) return null;
  let local296 = arg212.entities.filter(
      (arg217) => arg217.type !== "dimension",
    ),
    local297 = new Map(
      local296.map((arg218) => [arg218.id, fn19(arg218, arg212)]),
    ),
    local298 = local296.filter((arg219) => !local297.get(arg219.id));
  if (local298.length)
    throw Error(
      "这些构件暂不能随框架调整：" +
        local298
          .slice(0, 4)
          .map(
            (arg220) => (arg220.name || arg220.type) + "（" + arg220.id + "）",
          )
          .join("、"),
    );
  let local299 = arg212.entities.filter(
      (arg221) => local297.get(arg221.id) === "profile",
    ),
    local300 = arg212.entities.filter((arg222) => arg222.type === "face");
  if (local299.length < 4) throw Error("型材不足，无法建立正交骨架站位");
  for (let local316 of local296) {
    let local317 = local297.get(local316.id);
    if (
      (local317 === "board" &&
        (local316.boardSurface = fn20(arg212, local316, arg215).boardSurface),
      local317 === "board-fastener" &&
        local297.get(local316.boardFastenerMount.boardId) !== "board")
    )
      throw Error(local316.name + " 的所属板材不能随框架调整");
    if (local317 === "door" && !projectContainer_a(arg212, local316).installed)
      throw Error(local316.name + " 的门洞绑定已变化");
    if (local317 === "drawer" && !geometryCore_Qb(arg212, local316).installed)
      throw Error(local316.name + " 的滑轨绑定已变化");
  }
  let local301 = local299.map((arg223) => ({
      entity: arg223,
      ...fn15(arg223, arg212.definitions[arg223.componentId]),
    })),
    local302 = new THREE_2.Box3();
  for (let local318 of local301) local302.union(local318.box);
  let local303 = value4.map((arg224, arg225) =>
      local301
        .filter((arg226) => arg226.axis !== arg225)
        .map((arg227) => [
          arg227.box.min.getComponent(arg225),
          arg227.box.max.getComponent(arg225),
        ]),
    ),
    local304 = Object.fromEntries(
      value4.map((arg228, arg229) => [
        arg228,
        fn17(
          local302.min.getComponent(arg229),
          local302.max.getComponent(arg229),
          local303[arg229],
        ),
      ]),
    ),
    local305 = local300
      .filter((arg230) => !arg230.hidden && !arg230.boardSurface)
      .flatMap(fn16),
    local306 = local305.length
      ? Math.round(
          Math.min(...local305.map((arg231) => arg231.x)) - local302.min.x,
        )
      : 0,
    local307 = local306 > local302.max.x - local302.min.x + 100 ? local306 : 0;
  if (
    local305.some(
      (arg232) =>
        arg232.x - local307 < local302.min.x - 2 ||
        arg232.x - local307 > local302.max.x + 2 ||
        arg232.y < local302.min.y - 2 ||
        arg232.y > local302.max.y + 2 ||
        arg232.z < local302.min.z - 2 ||
        arg232.z > local302.max.z + 2,
    )
  )
    throw Error("板件展示位置无法与型材骨架对应，请先核对成品来源");
  let local308 = local296.map((arg233) => arg233.id),
    local309 = new Set(local308),
    local310 = arg212.connections.map((arg234) => arg234.id),
    local311 = (arg212.assemblyNodes || []).map((arg235) => arg235.id);
  if (
    arg212.connections.some(
      (arg236) =>
        ![
          arg236.srcEntityId,
          arg236.dstEntityId,
          ...(arg236.profileIds || []),
          ...(arg236.connectorEntityIds || []),
        ]
          .filter(Boolean)
          .every((arg237) => local309.has(arg237)),
    )
  )
    throw Error("成品连接引用超出当前骨架");
  let local312 = arg215
      ? arg212.connections.filter(
          (arg238) =>
            hardwareGeometry_r(arg212, arg238, arg215).state !== "valid",
        ).length
      : 0,
    local313 = crypto.randomUUID(),
    local314 = {
      kind: value3,
      version: 1,
      instanceId: local313,
      sourceHash: arg213,
      sourceId: arg214,
      memberIds: local308,
      connectionIds: local310,
      nodeIds: local311,
      boardOffsetX: local307,
      axes: local304,
      width: local302.max.x - local302.min.x,
      depth: local302.max.y - local302.min.y,
      height: local302.max.z - local302.min.z,
      translation: [0, 0, 0],
      baselineInvalidCount: local312,
      baselineEntities: Object.fromEntries(
        local296.map((arg239) => [
          arg239.id,
          structuredClone(
            local297.get(arg239.id) === "board"
              ? fn20(arg212, arg239, arg215)
              : arg239,
          ),
        ]),
      ),
      baselineConnections: Object.fromEntries(
        arg212.connections.map((arg240) => [
          arg240.id,
          structuredClone(arg240),
        ]),
      ),
      parameterSummary:
        local299.length + " 根型材 · " + local300.length + " 块板件",
    },
    local315 =
      local299.find((arg241) => !arg241.hidden && !arg241.locked) ||
      local299[0];
  local308[0] !== local315.id &&
    (local308.splice(local308.indexOf(local315.id), 1),
    local308.unshift(local315.id));
  for (let local319 of local296) local319.productId = local313;
  return ((local315.productSpec = local314), fn30(local314, arg212), local314);
}
function fn32(
  arg242,
  arg243,
  { sourceHash: arg244 = null, sourceId: arg245 = null } = {},
) {
  let local320 = structuredClone(arg242),
    local321 = local320.entities.filter(
      (arg246) => arg246.type !== "dimension",
    );
  if (!local321.length) throw Error("当前工程没有可上传的成品构件");
  let local322 = local321.filter((arg247) => arg247.productSpec);
  for (let local329 of local322)
    if (
      ![
        "basic-profile-frame",
        "marine-cabinet-v1",
        "double-drawer-marine-table",
        value3,
      ].includes(local329.productSpec.kind)
    )
      throw Error(
        (local329.name || local329.id) +
          " 使用未知成品参数格式，无法确认尺寸可改",
      );
  let local323 = local322.map((arg248) => ({
      name: arg248.name || arg248.id,
      memberIds: arg248.productSpec.memberIds,
    })),
    fn68 = () => {
      let local330 = new Set();
      for (let local331 of local323) {
        let local332 = new Set(
          local331.memberIds.map(
            (arg249) =>
              local320.entities.find((arg250) => arg250.id === arg249)
                ?.productId,
          ),
        );
        if (
          local332.size !== 1 ||
          local332.has(void 0) ||
          local330.has([...local332][0])
        )
          throw Error(local331.name + " 与另一成品的原有成员归属无法保持");
        local330.add([...local332][0]);
      }
    };
  if (local322.length) {
    if (
      local321.every(
        (arg251) =>
          arg251.productId &&
          local322.some((arg252) => arg252.productId === arg251.productId),
      )
    )
      try {
        for (let local334 of local322)
          productInstance_resolveProductResizeContext(
            local320,
            local334,
            local334.productSpec.kind,
          );
        return local320;
      } catch {}
    for (let local335 of local322)
      if (!["basic-profile-frame", value3].includes(local335.productSpec.kind))
        throw Error(
          (local335.name || local335.id) +
            " 的原成品参数无法与新增散件无损合并",
        );
    let local333 = local322
      .filter(
        (arg253) =>
          arg253.productSpec.kind === value3 &&
          arg253.productSpec.lockedGaps?.length,
      )
      .map((arg254) => ({
        id: arg254.id,
        spec: arg254.productSpec,
      }));
    for (let local336 of local321)
      (delete local336.productId, delete local336.productSpec);
    local320.__sourceGeometryOldLocks = local333;
  }
  let local324 = local321.filter(
      (arg255) => local320.definitions[arg255.componentId]?.kind === "profile",
    ),
    local325 = new Map(
      local324.map((arg256) => [
        arg256.id,
        fn15(arg256, local320.definitions[arg256.componentId]).box,
      ]),
    ),
    local326 = new Map(local324.map((arg257) => [arg257.id, arg257.id])),
    fn69 = (arg258) => {
      for (; local326.get(arg258) !== arg258;) arg258 = local326.get(arg258);
      return arg258;
    },
    fn70 = (arg259, arg260) => {
      let local337 = fn69(arg259),
        local338 = fn69(arg260);
      local337 !== local338 && local326.set(local338, local337);
    };
  for (let local339 = 0; local339 < local324.length; local339++)
    for (let local340 = local339 + 1; local340 < local324.length; local340++) {
      let local341 = local325.get(local324[local339].id),
        local342 = local325.get(local324[local340].id);
      value4.reduce(
        (arg261, arg262) =>
          arg261 +
          Math.max(
            0,
            local341.min[arg262] - local342.max[arg262],
            local342.min[arg262] - local341.max[arg262],
          ) **
            2,
        0,
      ) < 1 && fn70(local324[local339].id, local324[local340].id);
    }
  let fn71 = (arg263) =>
    [
      arg263.srcEntityId,
      arg263.dstEntityId,
      arg263.hostEntityId,
      arg263.postEntityId,
      ...(arg263.profileIds || []),
      ...(arg263.connectorEntityIds || []),
      ...(arg263.machining || []).map((arg264) => arg264.ownerEntityId),
      ...(arg263.hardware || []).map((arg265) => arg265.entityId),
    ].filter(Boolean);
  for (let local343 of local320.connections) {
    let local344 = fn71(local343).filter((arg266) => local326.has(arg266));
    for (let local345 of local344.slice(1)) fn70(local344[0], local345);
  }
  let local327 = new Map();
  for (let local346 of local324) {
    let local347 = fn69(local346.id);
    (local327.has(local347) || local327.set(local347, new Set()),
      local327.get(local347).add(local346.id));
  }
  if (local327.size <= 1)
    return (
      fn31(local320, {
        sourceHash: arg244,
        sourceId: arg245,
        recipes: arg243,
      }),
      fn33(local320),
      fn68(),
      geometryCore_Ub(local320),
      local320
    );
  let local328 = new Map(
    [...local327].flatMap(([arg267, arg268]) =>
      [...arg268].map((arg269) => [arg269, arg267]),
    ),
  );
  for (let local348 of local321.filter((arg270) => !local326.has(arg270.id))) {
    let local349 = [
      ...new Set(
        [
          local348.boardFastenerMount?.referenceProfileId,
          ...(local348.boardSurface?.frame?.references?.map(
            (arg271) => arg271.id,
          ) || []),
          ...(local348.mount?.profileIds || []),
          local348.mount?.leftRailId,
          local348.mount?.rightRailId,
          ...local320.connections
            .filter((arg272) => fn71(arg272).includes(local348.id))
            .flatMap(fn71),
        ]
          .filter((arg273) => local328.has(arg273))
          .map((arg274) => local328.get(arg274)),
      ),
    ];
    if (local349.length > 1)
      throw Error((local348.name || local348.id) + " 同时连接多个独立成品");
    let local350 = local349[0];
    if (!local350) {
      let local351 = [...local327]
        .filter(([, arg275]) => {
          let local352 = new THREE_2.Box3();
          for (let local353 of arg275) local352.union(local325.get(local353));
          return local352
            .expandByScalar(100)
            .containsPoint(fn9(local348.position));
        })
        .map(([arg276]) => arg276);
      if (local351.length !== 1)
        throw Error((local348.name || local348.id) + " 无法确定所属成品");
      local350 = local351[0];
    }
    (local327.get(local350).add(local348.id),
      local328.set(local348.id, local350));
  }
  for (let [local354, local355] of local327) {
    let local356 = local320.connections.filter((arg277) =>
      fn71(arg277).some((arg278) => local355.has(arg278)),
    );
    if (
      local356.some((arg279) =>
        fn71(arg279).some(
          (arg280) =>
            local320.entities.some((arg281) => arg281.id === arg280) &&
            !local355.has(arg280),
        ),
      )
    )
      throw Error("独立成品之间存在跨组连接，无法安全拆分参数");
    let local357 = new Set(local356.map((arg282) => arg282.id)),
      local358 = local320.assemblyNodes.filter((arg283) =>
        arg283.memberConnectionIds?.some((arg284) => local357.has(arg284)),
      );
    if (
      local358.some((arg285) =>
        arg285.memberConnectionIds.some((arg286) => !local357.has(arg286)),
      )
    )
      throw Error("独立成品之间共用装配节点，无法安全拆分参数");
    let local359 = {
      ...local320,
      entities: local320.entities.filter((arg287) => local355.has(arg287.id)),
      connections: local356,
      assemblyNodes: local358,
    };
    fn31(local359, {
      sourceHash: arg244,
      sourceId: arg245,
      recipes: arg243,
    });
    let local360 = new Map(
      local359.entities.map((arg288) => [arg288.id, arg288]),
    );
    local320.entities = local320.entities.map(
      (arg289) => local360.get(arg289.id) || arg289,
    );
  }
  return (fn33(local320), fn68(), geometryCore_Ub(local320), local320);
}
function fn33(arg290) {
  for (let {
    id: local361,
    spec: local362,
  } of arg290.__sourceGeometryOldLocks || []) {
    let local363 =
      arg290.entities.find((arg291) => arg291.id === local361)?.productSpec ||
      arg290.entities.find(
        (arg292) =>
          arg292.productId ===
            arg290.entities.find((arg293) => arg293.id === local361)
              ?.productId && arg292.productSpec,
      )?.productSpec;
    if (
      !local363 ||
      local363.kind !== value3 ||
      value4.some(
        (arg294) =>
          JSON.stringify(local363.axes[arg294].currentGaps) !==
          JSON.stringify(local362.axes[arg294].currentGaps),
      )
    )
      throw Error("原成品锁定净跨与新增散件无法无损合并");
    local363.lockedGaps = structuredClone(local362.lockedGaps);
  }
  delete arg290.__sourceGeometryOldLocks;
}
function fn34(arg295) {
  if (arg295?.kind !== value3) return [];
  let local364 = [
    {
      name: "width",
      label: "外长",
      value: fn11(arg295.width),
      min: 100,
      max: 12000,
      step: 0.5,
    },
    {
      name: "depth",
      label: "外宽",
      value: fn11(arg295.depth),
      min: 100,
      max: 12000,
      step: 0.5,
    },
    {
      name: "height",
      label: "外高",
      value: fn11(arg295.height),
      min: 100,
      max: 12000,
      step: 0.5,
    },
  ];
  for (let [local365, local366, local367] of [
    ["x", "x", "内格宽"],
    ["y", "y", "内格深"],
    ["z", "z", "层间净高"],
  ])
    arg295.axes[local365].currentGaps.forEach((arg296, arg297) => {
      arg296 > 10 &&
        arg295.axes[local365].currentGaps.length > 1 &&
        local364.push({
          name: local366 + "Gap" + arg297,
          label: local367 + " " + (arg297 + 1),
          value: fn11(arg296),
          min: 1,
          max: 12000,
          step: 0.5,
        });
    });
  return local364;
}
function fn35(arg298, arg299, arg300) {
  let local368 = arg299?.mount;
  if (
    local368?.version !== 2 ||
    local368.leafCount !== 1 ||
    local368.bottomDatum ||
    !projectContainer_a(arg298, arg299).installed
  )
    throw Error("请选择一扇绑定完整四边门洞的高柜门");
  let local369 = fn9(local368.axes.u),
    local370 = value4.findIndex(
      (arg301, arg302) => Math.abs(local369.getComponent(arg302)) > 0.99999,
    );
  if (local370 < 0 || local370 === 2 || local368.axes.v[2] < 0.99999)
    throw Error("柜体须沿水平坐标轴布置");
  let [local371, local372, local373, local374] = local368.openingOuter,
    [local375, local376] = local368.openingInner,
    local377 = arg298.entities
      .filter(
        (arg303) =>
          !arg303.hidden &&
          arg298.definitions[arg303.componentId]?.kind === "profile",
      )
      .map((arg304) => {
        let { box: local392, axis: local393 } = fn15(
            arg304,
            arg298.definitions[arg304.componentId],
          ),
          local394 = [
            local392.min.dot(local369),
            local392.max.dot(local369),
          ].sort((arg305, arg306) => arg305 - arg306);
        return {
          entity: arg304,
          box: local392,
          direction: local393,
          min: local394[0],
          max: local394[1],
        };
      }),
    fn72 = (arg307, arg308) => Math.abs(arg307 - arg308) < 0.02,
    fn73 = (arg309) =>
      arg309.min >= local371 - 0.02 &&
      arg309.max <= local372 + 0.02 &&
      arg309.box.min.z >= local373 - 0.02 &&
      arg309.box.max.z <= local374 + 0.02,
    local378 = local377.filter(
      (arg310) =>
        arg310.direction === 2 &&
        ((fn72(arg310.min, local371) && fn72(arg310.max, local375)) ||
          (fn72(arg310.max, local372) && fn72(arg310.min, local376))) &&
        fn72(arg310.box.min.z, local373) &&
        arg310.box.max.z >= local374 - 0.02,
    );
  if (
    local378.length !== 4 ||
    local378.filter((arg311) => fn72(arg311.box.max.z, local374)).length < 2
  )
    throw Error("此柜门围住的是一个门洞，未找到同底且支撑整列的四根立柱");
  let local379 = 1 - local370,
    local380 = new THREE_2.Box3();
  for (let local395 of local378) local380.union(local395.box);
  let fn74 = ({ box: arg312 }) =>
      arg312.min.getComponent(local379) >=
        local380.min.getComponent(local379) - 0.02 &&
      arg312.max.getComponent(local379) <=
        local380.max.getComponent(local379) + 0.02,
    local381 = local377.filter(
      (arg313) =>
        arg313.direction === local370 &&
        fn73(arg313) &&
        fn74(arg313) &&
        arg313.max > local375 + 0.02 &&
        arg313.min < local376 - 0.02,
    ),
    local382 = local381.map(({ box: arg314 }) => [arg314.min.z, arg314.max.z]),
    local383 = local377.filter(
      (arg315) =>
        fn73(arg315) &&
        fn74(arg315) &&
        arg315.direction === local379 &&
        local382.some(
          ([arg316, arg317]) =>
            fn72(arg315.box.min.z, arg316) && fn72(arg315.box.max.z, arg317),
        ),
    ),
    local384 = new Set(
      [...local381, ...local383, ...local378].map((arg318) => arg318.entity.id),
    );
  if (!local368.profileIds.every((arg319) => local384.has(arg319)))
    throw Error("未找到与门洞共用的柜列边框");
  let local385 = arg298.entities
      .filter((arg320) => fn19(arg320, arg298) === "board")
      .map((arg321) => fn20(arg298, arg321, arg300)),
    fn75 = (arg322) =>
      arg322.boardSurface.frame.references.map((arg323) => arg323.id),
    local386 = local385.filter((arg324) =>
      fn75(arg324).every((arg325) => local384.has(arg325)),
    ),
    local387 = new Set(local386.map((arg326) => arg326.id)),
    local388 = new Set(
      local385.filter((arg327) => !local387.has(arg327.id)).flatMap(fn75),
    );
  for (let local396 of arg298.entities.filter(
    (arg328) =>
      arg328.id !== arg299.id &&
      arg298.definitions[arg328.componentId]?.doorSpec,
  ))
    for (let local397 of local396.mount?.profileIds || [])
      local388.add(local397);
  let local389 = local377.filter(
      (arg329) =>
        !local384.has(arg329.entity.id) && arg329.direction === local370,
    ),
    fn76 = (arg330, arg331) =>
      fn72(arg330.max, arg331.min) || fn72(arg330.min, arg331.max);
  for (let local398 of local378)
    local389.some((arg332) => fn76(arg332, local398)) &&
      local388.add(local398.entity.id);
  for (let local399 of local383)
    local389.some(
      (arg333) =>
        fn76(arg333, local399) &&
        fn72(arg333.box.min.z, local399.box.min.z) &&
        fn72(arg333.box.max.z, local399.box.max.z),
    ) && local388.add(local399.entity.id);
  let local390 = local378.filter((arg334) => local388.has(arg334.entity.id)),
    local391 = local390.length
      ? Math.min(...local390.map((arg335) => arg335.box.max.z - local373))
      : 12000;
  return {
    height: fn11(local374 - local373),
    limit: fn11(local391),
    bottom: local373,
    band: fn17(local373, local374, local382),
    profiles: local377,
    parts: [...local381, ...local383, ...local378],
    rightBoards: local386,
    shared: local388,
  };
}
function fn36(arg336, arg337, arg338) {
  let local400 = arg336.document.read(),
    local401 = arg336.viewport.app.connectionRecipes;
  if (
    local400.entities.find(
      (arg339) =>
        arg339.productId === arg337.productId &&
        arg339.productSpec?.kind === value3,
    )?.productSpec?.lockedGaps?.length
  )
    throw Error("此柜体有锁定净尺寸，请先在整体尺寸面板解除锁定再调整单列高度");
  let local402 = fn35(local400, arg337, local401);
  if (
    !Number.isFinite(arg338) ||
    arg338 < 100 ||
    arg338 > local402.limit + 0.001 ||
    Math.abs(arg338 - fn18(arg338)) > 0.001
  )
    throw Error(
      "柜列高度须在 100–" + local402.limit + " mm 内，以 0.5 mm 递增",
    );
  if (Math.abs(arg338 - local402.height) < 0.001) return;
  let local403 = fn27(local402.band, arg338, {}, "z"),
    local404 = new Set(local402.parts.map((arg340) => arg340.entity.id)),
    local405 = local402.profiles.filter(
      (arg341) =>
        !local404.has(arg341.entity.id) ||
        local402.shared.has(arg341.entity.id),
    ),
    fn77 = (arg342, arg343) =>
      ["x", "y"].every(
        (arg344) =>
          Math.min(arg342.max[arg344], arg343.max[arg344]) -
            Math.max(arg342.min[arg344], arg343.min[arg344]) >
          0.15,
      ),
    local406 = local402.band.segments;
  for (let local407 = 1; local407 < local406.length - 1; local407++) {
    let local408 = local406[local407];
    if (
      local408.kind !== "fixed" ||
      local406[local407 - 1].kind !== "gap" ||
      local406[local407 + 1].kind !== "gap"
    )
      continue;
    let local409 = fn28(local402.band, local403, local408.from),
      local410 = local408.to - local408.from,
      local411 = local402.parts.filter(
        (arg345) =>
          arg345.direction !== 2 &&
          Math.abs(arg345.box.min.z - local408.from) < 0.02,
      ),
      local412 = local405.filter(
        (arg346) =>
          arg346.direction !== 2 &&
          local411.some((arg347) => fn77(arg347.box, arg346.box)),
      ),
      fn79 = (arg348) =>
        local412.every(
          (arg349) =>
            Math.min(arg348 + local410, arg349.box.max.z) -
              Math.max(arg348, arg349.box.min.z) <
              0.15 ||
            (Math.abs(arg348 - arg349.box.min.z) < 0.01 &&
              Math.abs(arg348 + local410 - arg349.box.max.z) < 0.01 &&
              local411.some(
                (arg350) =>
                  arg350.entity.id === arg349.entity.id ||
                  arg350.entity.columnBeamSourceId === arg349.entity.id,
              )),
        );
    if (fn79(local409)) continue;
    let local413 = local406[local407 - 1].index,
      local414 = local406[local407 + 1].index,
      local415 = local412
        .flatMap((arg351) => [
          fn18(arg351.box.min.z - local410 - local409),
          fn18(arg351.box.max.z - local409),
        ])
        .sort((arg352, arg353) => Math.abs(arg352) - Math.abs(arg353))
        .find(
          (arg354) =>
            local403[local413] + arg354 > 1 &&
            local403[local414] - arg354 > 1 &&
            fn79(local409 + arg354),
        );
    local415 !== void 0 &&
      ((local403[local413] += local415), (local403[local414] -= local415));
  }
  let fn78 = (arg355) =>
    fn9([arg355[0], arg355[1], fn11(fn28(local402.band, local403, arg355[2]))]);
  (arg336.document.transact(
    "调整柜门所在柜列高度",
    (arg356) => {
      let local416 = new Map(
          arg356.entities.map((arg357) => [arg357.id, arg357]),
        ),
        local417 = new Map(),
        local418 = new Set(),
        local419 = local402.parts.flatMap(
          ({ entity: arg358, box: arg359, direction: arg360 }) => {
            if (arg360 === 2 && local402.shared.has(arg358.id)) return [];
            let local425 = fn78([0, 0, arg359.min.z]).z - arg359.min.z,
              local426 = arg360 === 2 ? 0 : local425,
              local427 = {
                ...arg358,
                position: arg358.position.map((arg361, arg362) =>
                  arg362 === 2 ? fn11(arg361 + local426) : arg361,
                ),
              };
            if (arg360 === 2) {
              let local428 =
                fn78([0, 0, arg359.max.z]).z - fn78([0, 0, arg359.min.z]).z;
              (fn12(arg358, [0, 0, arg358.length]).z < arg358.position[2] &&
                (local427.position[2] = fn11(
                  arg358.position[2] + local428 - arg358.length,
                )),
                (local427.length = fn18(local428)));
            }
            return Math.abs(local426) > 0.001 ||
              local427.length !== arg358.length
              ? [
                  {
                    entity: arg358,
                    next: local427,
                    direction: arg360,
                  },
                ]
              : [];
          },
        ),
        local420 = new Set(local419.map((arg363) => arg363.entity.id)),
        local421 = local402.profiles.filter(
          ({ entity: arg364 }) =>
            !local420.has(arg364.id) || local402.shared.has(arg364.id),
        ),
        fn80 = (arg365, arg366) =>
          arg365.min.distanceTo(arg366.min) < 0.01 &&
          arg365.max.distanceTo(arg366.max) < 0.01;
      for (let {
        entity: local429,
        next: local430,
        direction: local431,
      } of local419) {
        if (local429.locked) throw Error(local429.name + " 已锁定");
        if (
          local429.manualMachining?.length ||
          arg356.connections.some((arg367) =>
            [
              arg367.srcEntityId,
              arg367.dstEntityId,
              ...(arg367.profileIds || []),
              ...(arg367.connectorEntityIds || []),
              ...(arg367.machining || []).map((arg368) => arg368.ownerEntityId),
            ].includes(local429.id),
          )
        )
          throw Error(local429.name + " 带有连接或加工记录，需先核对新孔位");
        let { box: local432 } = fn15(
            local430,
            arg356.definitions[local430.componentId],
          ),
          local433 = local421.find(
            (arg369) =>
              local431 !== 2 &&
              arg369.entity.componentId === local429.componentId &&
              fn80(arg369.box, local432),
          ),
          local434 = local402.shared.has(local429.id),
          local435 = local429.id;
        if (local433 && (local434 || local429.columnBeamSourceId))
          ((local435 = local433.entity.id),
            local434 ||
              ((arg356.entities = arg356.entities.filter(
                (arg370) => arg370.id !== local429.id,
              )),
              local416.delete(local429.id)));
        else {
          let local436 = local421.find((arg371) => {
            let local437 = local432
              .clone()
              .intersect(arg371.box)
              .getSize(new THREE_2.Vector3());
            return Math.min(...local437.toArray()) > 0.15;
          });
          if (local436)
            throw Error(
              "距底 " +
                fn18(local432.min.z - local402.bottom) +
                " mm 的型材与距底 " +
                fn18(local436.box.min.z - local402.bottom) +
                " mm 的邻列型材相交，请调整目标高度",
            );
          if (local434) {
            local435 = crypto.randomUUID();
            let local438 = {
              ...local430,
              id: local435,
              columnBeamSourceId: local429.id,
            };
            (delete local438.partNumber,
              delete local438.productSpec,
              arg356.entities.push(local438),
              local416.set(local435, local438));
          } else Object.assign(local416.get(local435), local430);
          local421.push({
            entity: local416.get(local435),
            box: local432,
            direction: local431,
          });
        }
        (local418.add(local429.id),
          local435 !== local429.id && local417.set(local429.id, local435));
      }
      let fn81 = (arg372) => local417.get(arg372) || arg372;
      for (let local439 of local402.rightBoards) {
        if (local439.locked) throw Error(local439.name + " 已锁定");
        let local440 = structuredClone(local439.boardSurface.frame);
        ((local440.profileIds = local440.profileIds.map(fn81)),
          (local440.references = local440.references.map((arg373) => ({
            ...arg373,
            id: fn81(arg373.id),
          }))),
          local440.edgeProfileIds &&
            (local440.edgeProfileIds = local440.edgeProfileIds.map((arg374) =>
              arg374.map(fn81),
            )),
          fn22(
            arg356,
            {
              ...local439,
              boardSurface: {
                ...local439.boardSurface,
                frame: local440,
              },
            },
            fn78,
            local416,
            local401,
          ));
      }
      let local422 = arg337.mount.profileIds.map(fn81),
        local423 = {
          ...arg337.mount,
          profileIds: local422,
          apertureId: [...local422].sort().join("|"),
        };
      if (
        (fn25(
          arg356,
          local400,
          [
            {
              ...arg337,
              mount: local423,
            },
          ],
          fn78,
          local416,
        ),
        !projectContainer_a(arg356, local416.get(arg337.id)).installed)
      )
        throw Error("门扇无法保持原有门洞绑定");
      for (let local441 of local400.entities)
        if (
          !(
            local441.id === arg337.id ||
            arg356.definitions[local441.componentId]?.kind === "profile"
          ) &&
          local441.mount?.leftRailId &&
          [local441.mount.leftRailId, local441.mount.rightRailId].some(
            (arg375) => local418.has(arg375) && !local402.shared.has(arg375),
          )
        )
          throw Error("此列还有已安装抽屉，请先确认抽屉和滑轨的位置");
      let local424 = local416.get(
        local400.entities.find(
          (arg376) =>
            arg376.productId === arg337.productId && arg376.productSpec,
        )?.id,
      );
      if (local424?.productSpec?.kind === value3) {
        let {
          sourceHash: local442,
          sourceId: local443,
          instanceId: local444,
          connectionIds: local445,
          nodeIds: local446,
        } = local424.productSpec;
        delete local424.productSpec;
        let local447 = {
          ...arg356,
          entities: arg356.entities.filter(
            (arg377) => arg377.productId === local444,
          ),
          connections: arg356.connections.filter((arg378) =>
            local445.includes(arg378.id),
          ),
          assemblyNodes: arg356.assemblyNodes.filter((arg379) =>
            local446.includes(arg379.id),
          ),
        };
        for (let local449 of local447.entities) delete local449.productId;
        fn31(local447, {
          sourceHash: local442,
          sourceId: local443,
          recipes: local401,
        });
        let local448 = new Map(
          local447.entities.map((arg380) => [arg380.id, arg380]),
        );
        arg356.entities = arg356.entities.map(
          (arg381) => local448.get(arg381.id) || arg381,
        );
      }
    },
    {
      reconcile: false,
    },
  ),
    arg336.document.select([arg337.id]),
    arg336.view.fit());
}
function fn37(arg382, arg383, arg384) {
  let local450 = arg382.document.read(),
    { spec: local451, delta: local452 } =
      productInstance_resolveProductResizeContext(local450, arg383, value3),
    local453 = local451.translation.map(
      (arg385, arg386) => arg385 + local452[arg386],
    ),
    local454 = {
      x: Number(arg384.width),
      y: Number(arg384.depth),
      z: Number(arg384.height),
    },
    local455 = arg382.viewport.app.connectionRecipes,
    local456 = new Map(
      local450.connections
        .filter((arg387) => local451.connectionIds.includes(arg387.id))
        .map((arg388) => [
          arg388.id,
          hardwareGeometry_r(local450, arg388, local455),
        ]),
    );
  if (
    Object.values(local454).some(
      (arg389) =>
        !Number.isFinite(arg389) ||
        arg389 <= 0 ||
        arg389 > 12000 ||
        Math.abs(arg389 * 2 - Math.round(arg389 * 2)) > 0.001,
    )
  )
    throw Error("外包尺寸须为有效的 0.5 mm 倍数");
  let local457 =
    arg384.locks === void 0 ? local451.lockedGaps || [] : arg384.locks;
  if (
    !Array.isArray(local457) ||
    local457.some(
      (arg390) =>
        !arg390 ||
        !value4.includes(arg390.axis) ||
        (arg390.gapIndex === void 0 &&
          !(
            Number.isFinite(Number(arg390.from)) &&
            Number.isFinite(Number(arg390.to))
          )) ||
        (arg390.gapIndex !== void 0 && !Number.isInteger(arg390.gapIndex)) ||
        (arg390.value !== void 0 &&
          (!Number.isFinite(Number(arg390.value)) ||
            Number(arg390.value) <= 1 ||
            Math.abs(
              Number(arg390.value) * 2 - Math.round(Number(arg390.value) * 2),
            ) > 0.001)),
    )
  )
    throw Error("锁定的净跨参数无效");
  let local458 = local457.map((arg391) =>
      arg391.from === void 0 || arg384.locks === void 0
        ? arg391
        : {
            ...arg391,
            from: Number(arg391.from) - local453[value4.indexOf(arg391.axis)],
            to: Number(arg391.to) - local453[value4.indexOf(arg391.axis)],
          },
    ),
    local459 = Object.fromEntries(
      value4.map((arg392) => [
        arg392,
        fn27(local451.axes[arg392], local454[arg392], arg384, arg392, local458),
      ]),
    ),
    local460 = fn29(local451, local459, local453),
    local461 = local451.baselineEntities,
    local462 = local451.baselineConnections,
    local463 = {
      ...local450,
      entities: Object.values(local461),
    },
    local464 = new Map(
      local463.entities.map((arg393) => [arg393.id, fn19(arg393, local450)]),
    ),
    local465 = value4.map((arg394) => {
      let local467 = local451.axes[arg394],
        local468 = local467.min,
        local469 = local467.segments.map((arg395, arg396) => {
          let local470 = local468;
          return (
            (local468 +=
              arg395.kind === "gap"
                ? local467.currentGaps[arg395.index]
                : arg395.to - arg395.from),
            {
              from: local470,
              to: local468,
              kind: "gap",
              index: arg396,
            }
          );
        });
      return {
        min: local467.min,
        max: local468,
        segments: local469,
        gaps: local467.segments.map((arg397) => arg397.to - arg397.from),
      };
    }),
    fn82 = (arg398, arg399) =>
      new THREE_2.Vector3(
        ...arg398.map((arg400, arg401) => {
          let local471 = value4[arg401],
            local472 = arg399 && arg401 === 0 ? local451.boardOffsetX : 0,
            local473 = arg400 - local453[arg401] - local472,
            local474 = local465[arg401];
          return fn11(
            fn28(
              local451.axes[local471],
              local459[local471],
              fn28(local474, local474.gaps, local473),
            ) +
              local453[arg401] +
              local472,
          );
        }),
      ),
    local466 = [];
  (arg382.document.transact(
    "调整成品外包与内部分格尺寸",
    (arg402) => {
      let local475 = new Map(
        arg402.entities.map((arg403) => [arg403.id, arg403]),
      );
      for (let local478 of local451.memberIds) {
        let local479 = local475.get(local478),
          local480 = local461[local478];
        if (!local479 || !local480) throw Error("成品构件已缺失");
        let local481 = local464.get(local478);
        if (local481 === "profile") {
          let local482 = local460(local480.position),
            local483 = new THREE_2.Vector3(0, 0, 1)
              .applyQuaternion(fn10(local480.quaternion))
              .normalize(),
            local484 = local460(
              fn12(local480, [0, 0, local480.length]).toArray(),
            ),
            local485 = local484.clone().sub(local482),
            local486 = local485.dot(local483);
          if (
            local486 <= 1 ||
            local485.clone().addScaledVector(local483, -local486).length() >
              0.001
          )
            throw Error("型材站位变换偏离原有正交轴");
          let local487 = arg402.definitions[local479.componentId].maxLength;
          if (local487 && fn18(local486) > local487)
            throw Error(local479.name + " 超过型材最大长度");
          ((local479.position = local482.toArray()),
            (local479.length = fn18(local486)));
          for (let local488 of local479.manualMachining || []) {
            let local489 = local480.manualMachining?.find(
              (arg404) => arg404.id === local488.id,
            );
            Number.isFinite(local489?.z) &&
              (local488.z = fn18(
                fn13(
                  local479,
                  local460(fn12(local480, [0, 0, local489.z]).toArray()),
                ).z,
              ));
          }
        } else {
          if (local481 === "rigid-part")
            local479.position = local460(local480.position).toArray();
          else {
            if (local481 === "panel") {
              let local490 = local460(local480.position),
                local491 = {
                  position: local490.toArray(),
                  quaternion: local480.quaternion,
                },
                fn83 = (arg405, arg406) => {
                  let local494 = fn13(
                    local491,
                    local460(fn12(local480, arg405).toArray()),
                  );
                  if (
                    value4.some(
                      (arg407, arg408) =>
                        Math.abs(
                          local494.getComponent(arg408) -
                            (arg408 === arg406
                              ? local494.getComponent(arg406)
                              : 0),
                        ) > 0.001,
                    )
                  )
                    throw Error(
                      (local480.name || local480.id) +
                        " 的面板不沿正交骨架，无法保持板厚",
                    );
                  return fn18(local494.getComponent(arg406));
                },
                local492 = fn83([local480.size[0], 0, 0], 0),
                local493 = fn83([0, local480.size[1], 0], 1);
              if (local492 <= 0 || local493 <= 0)
                throw Error(
                  (local480.name || local480.id) + " 的面板尺寸已无效",
                );
              ((local479.position = local490.toArray()),
                (local479.size = [local492, local493, local480.size[2]]));
            } else {
              if (local481 === "face") {
                let local495 = local460(local480.position, true),
                  local496 = {
                    position: local495.toArray(),
                    quaternion: local480.quaternion,
                  },
                  fn84 = (arg409) =>
                    arg409.map((arg410) => {
                      let local498 = fn12(local480, [...arg410, 0]),
                        local499 = fn13(
                          local496,
                          local460(local498.toArray(), true),
                        );
                      if (Math.abs(local499.z) > 0.001)
                        throw Error("板面厚度方向被错误拉伸");
                      return [fn11(local499.x), fn11(local499.y)];
                    });
                ((local479.position = local495.toArray().map(fn18)),
                  (local479.polygon = fn84(local480.polygon)),
                  (local479.holes = (local480.holes || []).map(fn84)),
                  (local479.depth = local480.depth));
                let local497 = geometryCore_Rb(local479);
                if (local497) {
                  for (let local500 = 0; local500 < 3; local500++)
                    Math.abs(local497[local500] - fn18(local497[local500])) >
                      0.000001 &&
                      geometryCore_Sb(
                        local479,
                        local500,
                        fn18(local497[local500]),
                      );
                }
                if (
                  (materialCatalog_e(local479.polygon, local479.holes),
                  local480.pegboard)
                ) {
                  let local501 = local479.polygon.map((arg411) => arg411[0]),
                    local502 = local479.polygon.map((arg412) => arg412[1]);
                  local479.pegboard = materialCatalog_n({
                    ...local480.pegboard,
                    width: fn11(Math.max(...local501) - Math.min(...local501)),
                    height: fn11(Math.max(...local502) - Math.min(...local502)),
                  });
                }
              }
            }
          }
        }
      }
      for (let local503 of local463.entities.filter(
        (arg413) => local464.get(arg413.id) === "board",
      ))
        fn22(arg402, local503, local460, local475, local455);
      for (let local504 of local463.entities.filter(
        (arg414) => local464.get(arg414.id) === "drawer",
      )) {
        let local505 = local475.get(local504.id),
          local506 =
            local463.definitions[local504.componentId]?.drawerSpec?.kind;
        if (
          (Object.assign(
            local505,
            fn24(
              arg402,
              local463,
              local504,
              local451.memberIds,
              local466,
              local460,
            ),
          ),
          local506 === "aluminum-acrylic")
        ) {
          let local507 = geometryCore_Qb(arg402, local505);
          if (!local507.installed)
            throw Error(
              local505.name + " 无法保持滑轨安装：" + local507.reason,
            );
        }
        for (let local508 of arg402.entities.filter(
          (arg415) => arg415.drawerHandleMount?.drawerId === local504.id,
        )) {
          let local509 =
              arg402.definitions[local505.componentId]?.meshData?.parts || [],
            local510 =
              local506 === "wood"
                ? local509.filter((arg416) => arg416.role === "cover")
                : local509.filter(
                    (arg417) =>
                      arg417.drawerStage === "drawer" &&
                      (arg417.role === "front-frame" ||
                        arg417.role === "front-infill" ||
                        arg417.role === "reference-profile"),
                  );
          if (!local510.length) continue;
          let local511 = 1 / 0,
            local512 = -1 / 0,
            local513 = 1 / 0,
            local514 = 1 / 0,
            local515 = -1 / 0;
          for (let local516 of local510)
            for (
              let local517 = 0;
              local517 < (local516.positions || []).length;
              local517 += 3
            ) {
              let local518 = local516.positions[local517],
                local519 = local516.positions[local517 + 1],
                local520 = local516.positions[local517 + 2];
              (local518 < local511 && (local511 = local518),
                local518 > local512 && (local512 = local518),
                local519 < local513 && (local513 = local519),
                local520 < local514 && (local514 = local520),
                local520 > local515 && (local515 = local520));
            }
          if (Number.isFinite(local511)) {
            let local521 = local508.drawerHandleMount,
              local522 = new THREE_2.Vector3(
                (local511 + local512) / 2 + (local521.horizontalOffsetMm || 0),
                local513,
                local515 -
                  (local521.topOffsetMm ??
                    (local506 === "wood" ? (local515 - local514) / 2 : 10)),
              );
            ((local508.position = local522
              .applyQuaternion(fn10(local505.quaternion))
              .add(fn9(local505.position))
              .toArray()
              .map(fn11)),
              (local508.quaternion = [...local505.quaternion]));
          }
        }
      }
      fn25(
        arg402,
        local463,
        local463.entities.filter(
          (arg418) => local464.get(arg418.id) === "door",
        ),
        local460,
        local475,
      );
      for (let local523 of arg402.entities.filter(
        (arg419) => arg419.type === "dimension",
      ))
        local523.endpoints = local523.endpoints.map((arg420) => {
          let local524 = local475.get(arg420.ref?.entityId);
          if (
            !local524 ||
            !local464.has(local524.id) ||
            !["profile", "face", "board", "panel"].includes(
              local464.get(local524.id),
            )
          )
            return arg420;
          let local525 = dimensionGeometry_e(arg420, local450);
          if (local525.broken) return arg420;
          let local526 = fn82(
            local525.point.toArray(),
            local464.get(local524.id) === "face",
          );
          return {
            ...arg420,
            point: local526.toArray(),
            ref: {
              ...arg420.ref,
              local: dimensionGeometry_c(local524, arg402, local526).toArray(),
            },
          };
        });
      for (let local527 of arg402.connections.filter((arg421) =>
        local451.connectionIds.includes(arg421.id),
      )) {
        let local528 = local462[local527.id];
        if (!local528) throw Error("连接加工基线缺失");
        local527.machining = local528.machining.map((arg422) => {
          if (!arg422.localOrigin) return structuredClone(arg422);
          let local529 = local461[arg422.ownerEntityId],
            local530 = local475.get(arg422.ownerEntityId),
            local531 = fn12(local529, arg422.localOrigin),
            local532 = local460(local531.toArray()),
            local533 = fn13(local530, local532);
          return {
            ...structuredClone(arg422),
            localOrigin: local533.toArray().map(fn11),
          };
        });
      }
      let local476 = local475.get(local451.memberIds[0]),
        local477 = structuredClone(local451);
      ((local477.width = local454.x),
        (local477.depth = local454.y),
        (local477.height = local454.z),
        (local477.translation = local453),
        (local477.resizeNotes = local466),
        (local477.lockedGaps = local458.map((arg423) => {
          if (arg423.gapIndex !== void 0)
            return {
              axis: arg423.axis,
              gapIndex: arg423.gapIndex,
              value: local459[arg423.axis][arg423.gapIndex],
            };
          let local534 = value4.indexOf(arg423.axis),
            fn85 = (arg424) =>
              fn28(
                local451.axes[arg423.axis],
                local459[arg423.axis],
                fn28(local465[local534], local465[local534].gaps, arg424),
              );
          return {
            axis: arg423.axis,
            from: fn85(arg423.from),
            to: fn85(arg423.to),
            value: Number(arg423.value ?? arg423.to - arg423.from),
          };
        })));
      for (let local535 of value4)
        local477.axes[local535].currentGaps = local459[local535];
      ((local476.productSpec = local477), fn30(local477, arg402));
      for (let local536 of arg402.connections.filter((arg425) =>
        local477.connectionIds.includes(arg425.id),
      )) {
        let local537 = hardwareGeometry_r(
          arg402,
          local536,
          arg382.viewport.app.connectionRecipes,
        );
        if (
          local456.get(local536.id)?.state === "valid" &&
          local537.state !== "valid"
        )
          throw Error("原本有效的连接在新尺寸下失配：" + local537.reason);
      }
    },
    {
      reconcile: false,
    },
  ),
    arg382.document.select([local451.memberIds[0]]),
    arg382.view.fit());
}
function fn38(arg426, arg427, arg428) {
  if (!Array.isArray(arg427) || !arg427.length) throw Error("请框选完整柜体");
  let local538 = new Set(arg427),
    local539 = arg426.entities.filter((arg429) => arg429.type !== "dimension"),
    local540 = new Map(local539.map((arg430) => [arg430.id, arg430])),
    fn86 = (arg431) =>
      [
        arg431.srcEntityId,
        arg431.dstEntityId,
        arg431.hostEntityId,
        arg431.postEntityId,
        ...(arg431.profileIds || []),
        ...(arg431.connectorEntityIds || []),
        ...(arg431.machining || []).map((arg432) => arg432.ownerEntityId),
        ...(arg431.hardware || []).map((arg433) => arg433.entityId),
      ].filter((arg434) => arg434 && local540.has(arg434));
  for (let local548 of arg426.connections) {
    let local549 = fn86(local548);
    if (local549.some((arg435) => local538.has(arg435))) {
      for (let local550 of local549)
        local540.get(local550)?.hidden && local538.add(local550);
    }
  }
  let local541 = arg426.entities.find(
    (arg436) =>
      arg436.productSpec?.kind === value3 &&
      local539.some(
        (arg437) =>
          local538.has(arg437.id) && arg437.productId === arg436.productId,
      ),
  );
  if (local541) {
    for (let local551 of local541.productSpec.memberIds)
      local540.get(local551)?.hidden && local538.add(local551);
  }
  let local542 = local539.filter((arg438) => local538.has(arg438.id));
  if (
    arg426.connections.some(
      (arg439) =>
        fn86(arg439).some((arg440) => local538.has(arg440)) &&
        fn86(arg439).some((arg441) => !local538.has(arg441)),
    ) ||
    arg426.entities.some(
      (arg442) =>
        !local538.has(arg442.id) &&
        arg442.mount?.profileIds?.some((arg443) => local538.has(arg443)),
    )
  )
    throw Error("框选范围遗漏了连接、门洞或加工记录所依赖的构件");
  let local543 = structuredClone(arg426),
    local544,
    local545,
    local546 = [0, 0, 0],
    local547 = local541
      ? local541.productSpec.memberIds.filter((arg444) => local540.has(arg444))
      : [];
  if (
    local541 &&
    local547.length === local541.productSpec.memberIds.length &&
    local542.length === local541.productSpec.memberIds.length &&
    local542.every((arg445) =>
      local541.productSpec.memberIds.includes(arg445.id),
    )
  ) {
    ((local544 = local541.productSpec), (local545 = local541.id));
    let local552 = productInstance_resolveProductResizeContext(
      arg426,
      local541,
      value3,
    );
    local546 = local544.translation.map(
      (arg446, arg447) => arg446 + local552.delta[arg447],
    );
  } else {
    if (local541 && !local547.every((arg448) => local538.has(arg448)))
      throw Error("请框选此成品的全部构件");
    let local553 = local542.find(
        (arg449) => arg449.productSpec?.kind === "basic-profile-frame",
      )?.productSpec,
      local554 = local553
        ? local553.memberIds.filter((arg450) => local540.has(arg450))
        : [];
    if (
      !local541 &&
      (local542.some(
        (arg451) =>
          (arg451.productSpec &&
            arg451.productSpec.kind !== "basic-profile-frame") ||
          (arg451.productId && arg451.productId !== local553?.instanceId),
      ) ||
        (local553 && !local554.every((arg452) => local538.has(arg452))))
    )
      throw Error("请框选完整的基础型材框架及附加柜体构件");
    let local555 = arg426.connections.filter((arg453) =>
      fn86(arg453).some((arg454) => local538.has(arg454)),
    );
    if (
      local555.some((arg455) =>
        fn86(arg455).some((arg456) => !local538.has(arg456)),
      )
    )
      throw Error("框选范围遗漏了连接或加工记录所依赖的构件");
    let local556 = new Set(local555.map((arg457) => arg457.id)),
      local557 = (arg426.assemblyNodes || []).filter((arg458) =>
        arg458.memberConnectionIds?.some((arg459) => local556.has(arg459)),
      );
    if (
      local557.some(
        (arg460) =>
          arg460.memberConnectionIds.some((arg461) => !local556.has(arg461)) ||
          arg460.profileIds?.some((arg462) => !local538.has(arg462)),
      )
    )
      throw Error("框选范围遗漏了装配节点所依赖的构件");
    let local558 = {
      ...local543,
      entities: local543.entities.filter((arg463) => local538.has(arg463.id)),
      connections: local555,
      assemblyNodes: local557,
    };
    if (local553 || local541) {
      for (let local560 of local558.entities)
        (local553 &&
          local560.productId === local553.instanceId &&
          delete local560.productId,
          local553 &&
            local560.productSpec?.kind === "basic-profile-frame" &&
            delete local560.productSpec,
          local541 &&
            local560.productId === local541.productId &&
            delete local560.productId,
          local541 &&
            local560.productSpec?.kind === value3 &&
            delete local560.productSpec);
    }
    if (
      ((local544 = fn31(local558, {
        recipes: arg428,
      })),
      !local544)
    )
      throw Error("当前构件不能建立整体尺寸参数");
    let local559 = new Map(
      local558.entities.map((arg464) => [arg464.id, arg464]),
    );
    ((local543.entities = local543.entities.map(
      (arg465) => local559.get(arg465.id) || arg465,
    )),
      (local545 = local544.memberIds[0]),
      productInstance_resolveProductResizeContext(
        local543,
        local543.entities.find((arg466) => arg466.id === local545),
        value3,
      ));
  }
  return {
    state: local543,
    spec: local544,
    fields: fn34(local544),
    anchorId: local545,
    openings: fn39(local543, local544.memberIds),
    translation: local546,
  };
}
function fn39(arg467, arg468) {
  let local561 = new Set(arg468),
    local562 = {
      ...arg467,
      entities: arg467.entities.filter((arg469) => local561.has(arg469.id)),
    },
    local563 = new THREE_2.Box3();
  for (let local567 of local562.entities)
    arg467.definitions[local567.componentId]?.kind === "profile" &&
      local563.union(
        fn15(local567, arg467.definitions[local567.componentId]).box,
      );
  let local564 = local563.getCenter(new THREE_2.Vector3()),
    local565 = local563.getSize(new THREE_2.Vector3()).length() + 10000,
    local566 = new Map();
  for (let local568 of [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
  ]) {
    let local569 = local564
      .clone()
      .addScaledVector(fn9(local568), local565)
      .toArray();
    for (let local570 of profilePlacementSolver_findProfilePlacementCandidates(
      local562,
      {
        cameraPosition: local569,
      },
    ))
      local566.set(
        local570.id +
          ":" +
          local570.axes.n.map((arg470) => Math.round(arg470)).join(","),
        local570,
      );
  }
  return [...local566.values()].flatMap((arg471, arg472) => {
    let local571 = value4.find(
      (arg473) =>
        arg473 !== "z" &&
        Math.abs(arg471.axes.u[value4.indexOf(arg473)]) > 0.99999,
    );
    if (!local571) return [];
    let local572 = arg471.axes.u[value4.indexOf(local571)],
      [local573, local574] = [
        arg471.inner[0] * local572,
        arg471.inner[1] * local572,
      ].sort((arg474, arg475) => arg474 - arg475),
      local575 = {
        openingId: arg471.id,
        profileIds: arg471.profileIds,
        center: arg471.center,
        normal: arg471.axes.n,
      },
      local576 =
        arg471.id +
        ":" +
        arg471.axes.n.map((arg476) => Math.round(arg476)).join(",");
    return [
      {
        ...local575,
        key: local576 + ":width",
        axis: local571,
        from: local573,
        to: local574,
        value: fn11(local574 - local573),
        label: "开口 " + (arg472 + 1) + " 净宽",
      },
      {
        ...local575,
        key: local576 + ":height",
        axis: "z",
        from: arg471.inner[2],
        to: arg471.inner[3],
        value: arg471.openingHeight,
        label: "开口 " + (arg472 + 1) + " 净高",
      },
    ];
  });
}
function fn40(arg477, arg478, arg479, arg480) {
  let local577 = fn38(arg477, arg478, arg480),
    local578 = local577.state,
    local579 = local578.entities.find(
      (arg481) => arg481.id === local577.anchorId,
    );
  (fn37(
    {
      document: {
        read: () => local578,
        transact: (arg482, arg483) => arg483(local578),
        select: () => {},
      },
      viewport: {
        app: {
          connectionRecipes: arg480,
        },
      },
      view: {
        fit: () => {},
      },
    },
    local579,
    arg479,
  ),
    geometryCore_Ub(local578),
    geometryCore_Jb(local578),
    geometryCore_Ab(local578));
  let local580 = local578.entities.find(
    (arg484) => arg484.id === local577.anchorId,
  ).productSpec;
  return {
    state: local578,
    spec: local580,
    openings: fn39(local578, local580.memberIds),
    notes: local580.resizeNotes || [],
    translation: local580.translation,
  };
}
var fn41 = (arg485) =>
    [...arg485].map((arg486) => arg486.toString(16).padStart(2, "0")).join(""),
  fn42 = async (arg487) =>
    fn41(new Uint8Array(await crypto.subtle.digest("SHA-256", arg487))),
  fn43 = (arg488) => {
    if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(arg488))
      throw Error("当前视口未生成有效 PNG");
    return Uint8Array.from(atob(arg488.slice(22)), (arg489) =>
      arg489.charCodeAt(0),
    );
  },
  fn44 = (arg490) => {
    let local581 = "";
    for (let local582 = 0; local582 < arg490.length; local582 += 8192)
      local581 += String.fromCharCode(
        ...arg490.subarray(local582, local582 + 8192),
      );
    return "data:image/png;base64," + btoa(local581);
  },
  value6 = new Map(),
  value7 = Promise.resolve();
async function fn45(arg491) {
  let local583 = await window.desktop.catalogThumbnail(arg491.id);
  if (
    !local583?.bytes ||
    !["image/png", "image/jpeg", "image/webp"].includes(local583.mimeType)
  )
    throw Error("商品缩略图不可用");
  let local584 = await createImageBitmap(
    new Blob([local583.bytes], {
      type: local583.mimeType,
    }),
  );
  try {
    let local585 = Math.min(
        1,
        1200 / Math.max(local584.width, local584.height),
      ),
      local586 = document.createElement("canvas");
    return (
      (local586.width = Math.max(1, Math.round(local584.width * local585))),
      (local586.height = Math.max(1, Math.round(local584.height * local585))),
      local586
        .getContext("2d")
        .drawImage(local584, 0, 0, local586.width, local586.height),
      local586.toDataURL("image/png")
    );
  } finally {
    local584.close();
  }
}
var fn46 = (arg492) =>
  String(arg492 || "未命名成品")
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")
    .replace(/[. ]+$/g, "")
    .slice(0, 64) || "未命名成品";
async function fn47(arg493, arg494) {
  if (!arg494?.id || !arg494.sha256 || !window.desktop?.catalogPreview)
    throw Error("成品预览不可用");
  let local587 = await window.desktop.catalogPreview(arg494.id);
  if (
    local587?.sha256 !== arg494.sha256 ||
    !(local587.bytes instanceof Uint8Array)
  )
    throw Error("成品预览与当前目录版本不符，请刷新目录");
  let local588 = await projectContainer_d(local587.bytes),
    local589 = new geometryCore_Vb();
  local589.load(local588);
  let local590 = local589.snapshot();
  for (let local591 of Object.values(local590.definitions))
    local591?.meshData && geometryCore_ia(local591.meshData);
  return {
    src: await projectPreview_renderProjectPreview(
      local590,
      arg493.viewport.app,
      {
        width: 1600,
        height: 1000,
      },
    ),
    sha256: arg494.sha256,
    name: local587.name,
  };
}
function fn48(arg495, arg496) {
  let local592 = arg496.id + ":" + arg496.sha256;
  if (value6.has(local592)) return value6.get(local592);
  let local593 = value7
    .then(async () => {
      let local594 = await window.desktop.catalogPreviewImage(arg496.id);
      return local594?.sha256 === arg496.sha256 &&
        local594.bytes instanceof Uint8Array
        ? {
            src: fn44(local594.bytes),
            sha256: arg496.sha256,
          }
        : arg496.hasThumbnail
          ? {
              src: await fn45(arg496),
              sha256: arg496.sha256,
            }
          : null;
    })
    .finally(() => value6.delete(local592));
  return (
    value6.set(local592, local593),
    (value7 = local593.catch(() => {})),
    local593
  );
}
function fn49(arg497, arg498) {
  let local595 = arg498.id + ":" + arg498.sha256 + ":full";
  if (value6.has(local595)) return value6.get(local595);
  let local596 = (async () => {
    let local597 = await window.desktop.catalogPreviewImage(arg498.id);
    if (
      local597?.sha256 === arg498.sha256 &&
      local597.bytes instanceof Uint8Array
    )
      return {
        src: fn44(local597.bytes),
        sha256: arg498.sha256,
      };
    let local598 = await fn47(arg497, arg498);
    return (
      await window.desktop.catalogSavePreviewImage(
        arg498.id,
        arg498.sha256,
        fn43(local598.src),
      ),
      local598
    );
  })().finally(() => value6.delete(local595));
  return (
    value6.set(local595, local596),
    (value7 = local596.catch(() => {})),
    local596
  );
}
async function fn50(arg499) {
  if (!(!window.desktop?.catalogList || !window.desktop?.catalogPreviewImage))
    try {
      let { items: local599 = [] } = await window.desktop.catalogList({
        q: "",
        category: "",
      });
      for (let local600 of local599.filter((arg500) => arg500.hasThumbnail))
        try {
          await fn48(
            {
              viewport: {
                app: arg499,
              },
            },
            local600,
          );
        } catch (local601) {
          console.warn("成品预览后台准备失败：" + local601.message);
        }
    } catch (local602) {
      console.warn("本地成品库后台读取失败：" + local602.message);
    }
}
async function fn51(arg501) {
  if (!window.desktop?.exportBytes) throw Error("导出分享文件需要桌面工作台");
  let local603 = arg501.viewport.app,
    local604 = local603.doc.serialize(),
    local605 = fn46(local603.doc.state.name),
    local606 = await projectContainer_c(local604),
    local607 = JSON.parse(local604),
    local608 = fn43(
      await projectPreview_renderProjectPreview(local607, local603, {
        width: 1200,
        height: 750,
      }),
    ),
    local609 = {
      format: "yujing-local-product-share",
      version: 1,
      source: "当前工程（含未保存改动）",
      project: local605 + ".YJL",
      thumbnail: local605 + ".png",
      projectSha256: await fn42(local606),
      thumbnailSha256: await fn42(local608),
    };
  if (local603.doc.serialize() !== local604)
    throw Error("工程在导出分享文件时发生变化，请重试");
  let local610 = fflate_zipSync(
      {
        [local609.project]: local606,
        [local609.thumbnail]: local608,
        "manifest.json": fflate_strToU8(JSON.stringify(local609, null, 2)),
      },
      {
        level: 6,
      },
    ),
    local611 = await window.desktop.exportBytes(
      local605 + "-分享文件.zip",
      local610,
    );
  return local611
    ? "已导出本地分享文件；包含当前工程的未保存改动：" + local611
    : "已取消导出";
}
async function fn52(arg502, arg503 = projectPreview_renderProjectPreview) {
  let local612 = arg502.viewport.app,
    local613 = local612.doc.serialize(),
    local614 = fn32(JSON.parse(local613), local612.connectionRecipes),
    local615 = new geometryCore_Vb();
  local615.load(JSON.stringify(local614));
  for (let local617 of Object.values(local615.state.definitions))
    local617?.meshData && geometryCore_ia(local617.meshData);
  let local616 = fn43(
    await arg503(local615.snapshot(), local612, {
      width: 480,
      height: 300,
    }),
  );
  if (local612.doc.serialize() !== local613)
    throw Error("工程在准备上传时发生变化，请重试");
  return projectContainer_c(local615.serialize(), {
    preview: local616,
  });
}
async function fn53(
  arg504,
  arg505,
  arg506 = projectPreview_renderProjectPreview,
) {
  let local618 = await fn52(arg504, arg506);
  return window.desktop.catalogUpload({
    ...arg505,
    bytes: local618,
  });
}
var value8 = [
    ["table", "双抽屉海洋板桌", "3030 桌架 · 双抽屉 · 18 mm 海洋板台面"],
    ["basic", "方形框架", "12 根独立型材 · 宽 / 深 / 高可调"],
  ],
  fn54 = (arg507) => arg507.id + ":" + arg507.sha256;
function fn55(arg508) {
  return new Promise((arg509) => {
    let local619 = "cloud",
      local620 = [],
      local621 = null,
      local622 = "",
      local623 = "",
      local624 = 0,
      local625 = null,
      local626 = false,
      local627 = false,
      local628 = 0,
      local629 = false,
      local630 = [["", "全部"]],
      local631 = new Map(),
      local632 = new Map(),
      local633 = new Map(),
      local634 = new Map(),
      local635 = new Map(),
      local636 = new Set(),
      local637 = new Map(),
      local638 = appLogger_m("div", {
        class: "product-catalog",
      }),
      local639 = appLogger_m("div", {
        class: "product-catalog-filters",
      }),
      local640 = appLogger_m("input", {
        type: "search",
        placeholder: "搜索成品",
        "aria-label": "搜索成品",
        maxLength: 100,
      }),
      local641 = appLogger_m("div", {
        class: "product-catalog-categories",
      }),
      local642 = appLogger_m("div", {
        class: "product-catalog-grid",
      }),
      local643 = appLogger_m("aside", {
        class: "product-catalog-detail",
      }),
      local644 = appLogger_m(
        "div",
        {
          class: "product-catalog-body",
        },
        local642,
        local643,
      ),
      local645 = appLogger_m("div", {
        class: "product-catalog-status",
        role: "status",
      }),
      local646 = arg508.ui.dialog("成品库", local638, {
        width: 1320,
        modal: false,
      });
    (local646.classList.add("product-catalog-dialog"),
      (local646.dataset.modal = "false"),
      (local646.dataset.loading = "true"));
    let local647 = local646.querySelector("header"),
      local648 = local647.querySelector(".window-actions"),
      local649 =
        local648?.querySelector("button:last-child") ||
        local647.lastElementChild,
      local650 = appLogger_m("button", {
        type: "button",
        class: "product-catalog-header-action",
        text: "本地模板",
        onclick: () => {
          ((local619 = local619 === "local" ? "cloud" : "local"),
            fn98(),
            local619 === "local" && fn97());
        },
      }),
      local651 = appLogger_m("button", {
        type: "button",
        class: "product-catalog-header-action",
        text: "导出分享文件",
        onclick: async () => {
          if (!local627) {
            ((local627 = true), (local651.disabled = true));
            try {
              arg508.ui.message(await fn51(arg508));
            } catch (local654) {
              arg508.ui.message(local654.message, true);
            } finally {
              ((local627 = false), (local651.disabled = false));
            }
          }
        },
      }),
      local652 = appLogger_m("button", {
        type: "button",
        class: "product-catalog-header-action",
        text: "发布到本地成品库",
        onclick: () => void fn88(),
      });
    (local647.insertBefore(local650, local648 || local649),
      local647.insertBefore(local651, local648 || local649),
      local647.insertBefore(local652, local648 || local649),
      (local649.textContent = "×"),
      local649.setAttribute("aria-label", "关闭成品库"),
      (local649.title = "关闭成品库"));
    let fn87 = (arg510, arg511 = false) => {
        ((local645.textContent = arg510),
          local645.classList.toggle("error", arg511));
      },
      fn88 = async () => {
        if (local627) return;
        let local655 = appLogger_m("input", {
            type: "text",
            required: "",
            maxLength: 100,
            value: arg508.viewport.app.doc.state.name || "",
          }),
          local656 = appLogger_m("input", {
            type: "text",
            required: "",
            maxLength: 50,
            placeholder: "例如：工作台",
          }),
          local657 = appLogger_m("textarea", {
            rows: 3,
            maxLength: 500,
            placeholder: "简要说明结构和适用尺寸",
          }),
          local658 = appLogger_m("button", {
            type: "submit",
            class: "primary",
            text: "确认发布",
          }),
          local659 = appLogger_m("p", {
            class: "product-catalog-upload-note",
            text: "发布前会验证工程并制作可修改尺寸的副本；当前工程不会切换。",
          }),
          local660 = appLogger_m(
            "form",
            {
              class: "product-catalog-upload-form",
            },
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "成品名称",
              }),
              local655,
            ),
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "分类",
              }),
              local656,
            ),
            appLogger_m(
              "label",
              {},
              appLogger_m("span", {
                text: "说明",
              }),
              local657,
            ),
            local659,
            appLogger_m(
              "div",
              {
                class: "dialog-buttons",
              },
              appLogger_m("button", {
                type: "button",
                text: "取消",
                onclick: () => local661.close(),
              }),
              local658,
            ),
          ),
          local661 = arg508.ui.dialog("发布到本地成品库", local660, {
            width: 520,
            modal: false,
          });
        local660.addEventListener("submit", async (arg512) => {
          if ((arg512.preventDefault(), !local627)) {
            ((local627 = true),
              (local658.disabled = true),
              (local659.textContent = "正在检查并上传工程…"));
            try {
              let local662 = await fn53(arg508, {
                name: local655.value.trim(),
                category: local656.value.trim(),
                description: local657.value.trim(),
              });
              if (!local662?.ok || !local662.product?.id)
                throw Error("本地成品库未确认发布成功");
              (local661.close(),
                fn87(
                  "已发布：" + (local662.product.name || local655.value.trim()),
                ),
                arg508.ui.message(
                  "已发布成品：" +
                    (local662.product.name || local655.value.trim()),
                ),
                (local623 = ""),
                (local622 = ""),
                local619 === "local" && (local619 = "cloud"),
                fn99());
            } catch (local663) {
              ((local659.textContent = "发布失败：" + local663.message),
                fn87(local659.textContent, true));
            } finally {
              ((local627 = false), (local658.disabled = false));
            }
          }
        });
      },
      fn89 = async (arg513, arg514 = false) => {
        if (
          !arg513 ||
          !window.desktop?.catalogReviews ||
          local634.get(arg513.id)?.loading
        )
          return;
        let local664 = local634.get(arg513.id) || {
          items: [],
        };
        (local634.set(arg513.id, {
          ...local664,
          loading: true,
          error: null,
        }),
          fn98());
        try {
          let local665 = await window.desktop.catalogReviews(
            arg513.id,
            arg514 ? local664.nextCursor : void 0,
          );
          if (local626) return;
          (local634.set(arg513.id, {
            ...local665,
            items: arg514
              ? [...local664.items, ...local665.items]
              : local665.items,
            loading: false,
            error: null,
            myRating: local664.myRating ?? null,
          }),
            fn98());
        } catch (local666) {
          if (local626) return;
          (local634.set(arg513.id, {
            ...local664,
            loading: false,
            error: local666.message,
          }),
            fn98());
        }
      },
      fn90 = async (arg515, arg516) => {
        try {
          let local667 = await window.desktop.catalogRate(arg515.id, arg516);
          if (!local667?.ok) throw Error("评分未被服务器确认");
          (local634.set(arg515.id, {
            ...local634.get(arg515.id),
            myRating: arg516,
            ratingAverage: local667.ratingAverage,
            ratingCount: local667.ratingCount,
          }),
            fn98());
        } catch (local668) {
          (fn87("评分失败：" + local668.message, true), fn98());
        }
      },
      fn91 = async (arg517, arg518) => {
        let local669 = arg518.value.trim();
        if (!(!local669 || local636.has(arg517.id))) {
          (local636.add(arg517.id), fn98());
          try {
            let local670 = await window.desktop.catalogComment(
              arg517.id,
              local669,
            );
            if (!local670?.ok || !local670.comment)
              throw Error("评论未被服务器确认");
            (local635.get(arg517.id) === arg518.value &&
              local635.delete(arg517.id),
              await fn89(arg517));
          } catch (local671) {
            (fn87("评论失败：" + local671.message, true), fn98());
          } finally {
            (local636.delete(arg517.id), fn98());
          }
        }
      },
      fn92 = async (arg519) => {
        if (!arg519) return;
        let local672 = fn54(arg519);
        if (!(local632.get(local672) === "loading" || local631.has(local672))) {
          (local632.set(local672, "loading"), fn98());
          try {
            let local673 = await fn48(arg508, arg519);
            if (local626) return;
            (local673?.src &&
              local633.get(local672) !== "ready" &&
              local631.set(local672, local673.src),
              local632.set(local672, local673?.src ? "ready" : "missing"),
              local673?.src && (local646.dataset.preview = "ready"),
              fn98());
          } catch (local674) {
            if (local626) return;
            (local632.set(local672, "error"),
              fn87("商品预览暂不可用：" + local674.message, true),
              fn98());
          }
        }
      },
      fn93 = async (arg520) => {
        if (!(local627 || !arg520)) {
          ((local627 = true), fn98(), fn87("正在下载并准备插入当前工程…"));
          try {
            if (!window.desktop?.catalogPreview)
              throw Error("当前版本不支持插入本地成品");
            let local675 = await window.desktop.catalogPreview(arg520.id),
              local676 =
                local675?.bytes instanceof Uint8Array
                  ? local675.bytes
                  : ArrayBuffer.isView(local675?.bytes)
                    ? new Uint8Array(
                        local675.bytes.buffer,
                        local675.bytes.byteOffset,
                        local675.bytes.byteLength,
                      )
                    : local675?.bytes instanceof ArrayBuffer
                      ? new Uint8Array(local675.bytes)
                      : null;
            if (local675?.sha256 !== arg520.sha256 || !local676)
              throw Error("成品文件校验未通过，请刷新目录后重试");
            let local677 = await projectContainer_d(local676),
              local678 = new geometryCore_Vb();
            local678.load(local677);
            let local679 = local678.state.entities
              .filter((arg521) => !arg521.hidden)
              .map((arg522) => arg522.id);
            if (!local679.length) throw Error("该成品工程没有可插入的模型");
            let local680 = profilePlacement_e(local678.state, local679);
            (arg508.viewport.app.input.activate("paste", {
              clipboard: local680,
            }),
              local646.open && local646.close(),
              arg508.ui.message(
                "已加载「" +
                  arg520.name +
                  "」：在画布单击即可放入当前工程，Esc 取消",
              ));
          } catch (local681) {
            let local682 = local681?.message || "成品插入失败";
            (local626 || fn87(local682, true),
              arg508.ui.message("插入成品失败：" + local682, true));
          } finally {
            ((local627 = false), local626 || fn98());
          }
        }
      },
      fn94 = async (arg523) => {
        if (
          !arg523 ||
          local633.get(fn54(arg523)) === "loading" ||
          local633.get(fn54(arg523)) === "ready"
        )
          return;
        let local683 = fn54(arg523);
        (local633.set(local683, "loading"), fn98());
        try {
          let local684 = await fn49(arg508, arg523);
          if (local626) return;
          (local631.set(local683, local684.src),
            local633.set(local683, "ready"),
            local621?.id === arg523.id && fn87(local628 + " 个公开成品"),
            fn98());
        } catch (local685) {
          if (local626) return;
          (local633.set(local683, "error"),
            local621?.id === arg523.id &&
              fn87("高清预览暂不可用：" + local685.message, true),
            fn98());
        }
      },
      fn95 = (arg524) => {
        let local686 = fn54(arg524),
          local687 = local631.get(local686);
        if (local687)
          return appLogger_m("img", {
            src: local687,
            alt: arg524.name + "真实模型预览",
            loading: "lazy",
          });
        let local688 = local632.get(local686) === "error",
          local689 = appLogger_m(
            "div",
            {
              class: "product-catalog-no-image",
            },
            appLogger_m("span", {
              text: local688
                ? "预览暂不可用"
                : arg524.hasThumbnail
                  ? "正在准备缩略图…"
                  : "暂无预览",
            }),
          );
        return (
          local688 &&
            local689.append(
              appLogger_m("button", {
                type: "button",
                text: "重试预览",
                onclick: (arg525) => {
                  (arg525.stopPropagation(),
                    local632.delete(local686),
                    fn92(arg524));
                },
              }),
            ),
          local689
        );
      },
      fn96 = () => {
        local641.replaceChildren();
        for (let [local690, local691] of local630) {
          let local692 = appLogger_m("button", {
            type: "button",
            class: local622 === local690 ? "active" : "",
            text: local691,
            "aria-pressed": String(local622 === local690),
            onclick: () => {
              ((local622 = local690), fn99());
            },
          });
          local641.append(local692);
        }
        (document.activeElement !== local640 &&
          local640.value !== local623 &&
          (local640.value = local623),
          (local639.hidden = local619 === "local"));
      },
      fn97 = async () => {
        if (local629 || local637.size === value8.length) return;
        local629 = true;
        let local693 = new geometryCore_Vb().snapshot(),
          local694 = productInstance_pickSquareProfileDefinition(
            arg508.catalog.items(),
          );
        (await Promise.all(
          value8.map(async ([arg526]) => {
            if (!local637.has(arg526)) {
              try {
                let local695 =
                  arg526 === "table"
                    ? await fn3(
                        arg508,
                        {
                          width: 1200,
                          depth: 500,
                          height: 800,
                        },
                        {
                          baseState: local693,
                        },
                      )
                    : local694
                      ? await productInstance_buildBasicFrameProductState(
                          arg508,
                          {
                            profile: local694.id,
                            ...productInstance_BASIC_FRAME_DEFAULTS,
                          },
                          {
                            baseState: local693,
                          },
                        )
                      : null;
                if (!local695) throw Error("目录缺少可用型材");
                if (local626) return;
                let local696 = await projectPreview_renderProjectPreview(
                  local695.state,
                  arg508.viewport.app,
                );
                local637.set(arg526, {
                  src: local696,
                });
              } catch (local697) {
                local637.set(arg526, {
                  error: local697.message,
                });
              }
              !local626 && local619 === "local" && fn98();
            }
          }),
        ),
          (local629 = false));
      },
      fn98 = () => {
        let local698 = local643.scrollTop,
          local699 =
            local643.contains(document.activeElement) &&
            document.activeElement?.matches("textarea");
        if (
          ((local650.textContent =
            local619 === "local" ? "本地成品" : "本地模板"),
          fn96(),
          local642.replaceChildren(),
          local643.replaceChildren(),
          local619 === "local")
        ) {
          ((local646.dataset.loading = "false"),
            fn87("本地模板直接在当前工程中生成。"));
          for (let [local700, local701, local702] of value8) {
            let local703 = local637.get(local700),
              local704 = local703?.src
                ? appLogger_m("img", {
                    src: local703.src,
                    alt: local701 + "真实模板预览",
                  })
                : appLogger_m("div", {
                    class: "product-catalog-local-image",
                    text: local703?.error
                      ? "预览暂不可用：" + local703.error
                      : "正在生成真实模板预览…",
                  });
            local642.append(
              appLogger_m(
                "button",
                {
                  type: "button",
                  class: "product-catalog-card product-catalog-local-card",
                  onclick: () => {
                    (arg509(local700), local646.close());
                  },
                },
                local704,
                appLogger_m("strong", {
                  text: local701,
                }),
                appLogger_m("small", {
                  text: local702,
                }),
              ),
            );
          }
          local643.append(
            appLogger_m("div", {
              class: "product-catalog-detail-empty",
              text: "选择左侧模板，在当前工程中设置尺寸并生成结构。",
            }),
          );
          return;
        }
        local646.dataset.loading === "true"
          ? local642.append(
              appLogger_m("p", {
                class: "product-catalog-empty",
                text: "正在读取本地成品…",
              }),
            )
          : local645.classList.contains("error") && !local620.length
            ? local642.append(
                appLogger_m(
                  "div",
                  {
                    class: "product-catalog-empty",
                  },
                  appLogger_m("p", {
                    text: local645.textContent,
                  }),
                  appLogger_m("button", {
                    type: "button",
                    text: "重试",
                    onclick: fn99,
                  }),
                ),
              )
            : local620.length ||
              local642.append(
                appLogger_m("p", {
                  class: "product-catalog-empty",
                  text: "没有符合条件的公开成品",
                }),
              );
        for (let local705 of local620) {
          let fn100 = () => {
              ((local621 = local705),
                (local643.scrollTop = 0),
                fn87(local628 + " 个公开成品"),
                fn98(),
                fn94(local705),
                fn89(local705));
            },
            local706 = local634.get(local705.id),
            local707 = local706?.ratingAverage ?? local705.ratingAverage,
            local708 = local706?.ratingCount ?? local705.ratingCount,
            local709 = appLogger_m(
              "div",
              {
                role: "button",
                tabindex: "0",
                class:
                  "product-catalog-card" +
                  (local621?.id === local705.id ? " selected" : ""),
                "aria-label": "预览 " + local705.name,
                onclick: fn100,
                onkeydown: (arg527) => {
                  arg527.target === local709 &&
                    (arg527.key === "Enter" || arg527.key === " ") &&
                    (arg527.preventDefault(), fn100());
                },
              },
              fn95(local705),
              appLogger_m(
                "div",
                {
                  class: "product-catalog-card-caption",
                },
                appLogger_m("strong", {
                  text: local705.name,
                }),
                appLogger_m("small", {
                  text: local705.category || "成品",
                }),
                appLogger_m("small", {
                  text:
                    (local707 == null
                      ? "暂无评分"
                      : Number(local707).toFixed(1) + " ★") +
                    " · " +
                    (local708 || 0) +
                    " 人评分",
                }),
              ),
            );
          local642.append(local709);
        }
        if (local621) {
          let local710 = local633.get(fn54(local621)),
            local711 = local634.get(local621.id),
            local712 = local711?.ratingAverage ?? local621.ratingAverage,
            local713 = local711?.ratingCount ?? local621.ratingCount;
          local643.append(
            appLogger_m("div", {
              class: "product-catalog-detail-kicker",
              text:
                local710 === "loading" ? "正在准备高清模型预览…" : "模型预览",
            }),
            appLogger_m(
              "div",
              {
                class: "product-catalog-detail-image",
              },
              fn95(local621),
            ),
            ...(local710 === "error"
              ? [
                  appLogger_m("button", {
                    type: "button",
                    class: "wide",
                    text: "重试高清预览",
                    onclick: () => fn94(local621),
                  }),
                ]
              : []),
            appLogger_m("h2", {
              text: local621.name,
            }),
            appLogger_m("p", {
              class: "product-catalog-detail-description",
              text: local621.description || local621.category || "成品工程",
            }),
            appLogger_m("p", {
              class: "product-catalog-detail-meta",
              text:
                "上传者：" +
                (local621.uploaderName || "未知") +
                " · " +
                [local621.category, local621.dimensions]
                  .filter(Boolean)
                  .join(" · "),
            }),
            appLogger_m("button", {
              type: "button",
              class: "product-catalog-open",
              text: local627 ? "请稍候…" : "插入当前工程",
              disabled: local627 ? "" : void 0,
              onclick: () => fn93(local621),
            }),
          );
          let local714 = appLogger_m("div", {
            class: "product-catalog-stars",
          });
          for (let local718 = 1; local718 <= 5; local718++)
            local714.append(
              appLogger_m("button", {
                type: "button",
                text: local718 <= Math.round(local712 || 0) ? "★" : "☆",
                "aria-label": "评 " + local718 + " 星",
                title: "评 " + local718 + " 星",
                onclick: () => void fn90(local621, local718),
              }),
            );
          let local715 = local711?.error
              ? [
                  appLogger_m("button", {
                    type: "button",
                    text: "加载失败：" + local711.error + "，点击重试",
                    onclick: () => void fn89(local621),
                  }),
                ]
              : local711?.loading
                ? [
                    appLogger_m("p", {
                      text: "正在读取评论…",
                    }),
                  ]
                : local711?.items?.length
                  ? local711.items.map((arg528) =>
                      appLogger_m(
                        "article",
                        {
                          class: "product-catalog-comment",
                        },
                        appLogger_m("strong", {
                          text: arg528.authorName || "用户",
                        }),
                        appLogger_m("time", {
                          text: arg528.createdAt
                            ? new Date(arg528.createdAt).toLocaleDateString(
                                "zh-CN",
                              )
                            : "",
                        }),
                        appLogger_m("p", {
                          text: arg528.text,
                        }),
                      ),
                    )
                  : [
                      appLogger_m("p", {
                        class: "product-catalog-review-empty",
                        text: "暂无评论",
                      }),
                    ],
            local716 = appLogger_m("textarea", {
              rows: 2,
              maxLength: 500,
              placeholder: "写下对这个成品的评论",
              "aria-label": "评论内容",
              oninput: () => local635.set(local621.id, local716.value),
            }),
            local717 = appLogger_m("button", {
              type: "button",
              text: local636.has(local621.id) ? "发布中…" : "发布评论",
              disabled: local636.has(local621.id) ? "" : void 0,
              onclick: () => void fn91(local621, local716),
            });
          ((local716.value = local635.get(local621.id) || ""),
            local643.append(
              appLogger_m(
                "section",
                {
                  class: "product-catalog-reviews",
                },
                appLogger_m("h3", {
                  text:
                    "评分 " +
                    (local712 == null ? "暂无" : Number(local712).toFixed(1)) +
                    " / 5 · " +
                    (local713 || 0) +
                    " 人",
                }),
                local714,
                appLogger_m("h3", {
                  text:
                    "评论 " +
                    (local711?.commentCount ?? local621.commentCount ?? 0),
                }),
                ...local715,
                ...(local711?.nextCursor
                  ? [
                      appLogger_m("button", {
                        type: "button",
                        class: "wide",
                        text: "加载更多评论",
                        disabled: local711.loading ? "" : void 0,
                        onclick: () => void fn89(local621, true),
                      }),
                    ]
                  : []),
                appLogger_m(
                  "div",
                  {
                    class: "product-catalog-comment-form",
                  },
                  local716,
                  local717,
                ),
              ),
            ));
        } else
          local643.append(
            appLogger_m("div", {
              class: "product-catalog-detail-empty",
              text: local620.length
                ? "选择左侧成品查看详情"
                : "公开成品会显示在这里",
            }),
          );
        ((local643.scrollTop = local698),
          local699 &&
            local621 &&
            local643
              .querySelector(".product-catalog-comment-form textarea")
              ?.focus({
                preventScroll: true,
              }));
      },
      fn99 = async () => {
        if (local619 === "local") return;
        let local719 = ++local624,
          local720 = !local623 && !local622;
        ((local646.dataset.loading = "true"),
          fn87("正在读取本地成品…"),
          fn98());
        try {
          let local721 = await window.desktop.catalogList({
            q: local623,
            category: local622,
          });
          if (
            local626 ||
            (local720 &&
              (local630 = [
                ["", "全部"],
                ...[
                  ...new Set(
                    (local721.items || [])
                      .map((arg529) => arg529.category)
                      .filter(Boolean),
                  ),
                ].map((arg530) => [arg530, arg530]),
              ]),
            local719 !== local624)
          )
            return;
          ((local620 = local721.items || []),
            (local628 = local721.total),
            (local621 =
              local620.find((arg531) => arg531.id === local621?.id) ||
              local620[0] ||
              null),
            (local646.dataset.loading = "false"),
            fn87(local628 + " 个公开成品"),
            fn98(),
            local621 && (fn94(local621), fn89(local621)));
          for (let local722 of local620)
            !local631.has(fn54(local722)) &&
              !local632.has(fn54(local722)) &&
              fn92(local722);
        } catch (local723) {
          if (local626 || local719 !== local624) return;
          ((local620 = []),
            (local621 = null),
            (local646.dataset.loading = "false"),
            fn87(local723.message, true),
            fn98());
        }
      };
    (local640.addEventListener("input", () => {
      ((local623 = local640.value),
        clearTimeout(local625),
        (local625 = setTimeout(fn99, 280)));
    }),
      local638.append(local639, local644, local645),
      local639.append(local640, local641));
    let local653 = arg508.on("project-context", () => {
      local646.open && local646.close();
    });
    (local646.addEventListener("close", () => {
      ((local626 = true), local653(), clearTimeout(local625), arg509(null));
    }),
      window.desktop?.catalogList
        ? fn99()
        : ((local646.dataset.loading = "false"),
          fn87("本地成品库不可用；可使用本地模板。", true),
          fn98()));
  });
}
var fn56 = (arg532) => Number(arg532).toFixed(1).replace(/\.0$/, ""),
  value9 = {
    x: 0,
    y: 1,
    z: 2,
  };
function fn57(arg533) {
  let local724 = arg533.viewport.app,
    local725 = local724.doc.state,
    local726 = arg533.document.selection(),
    local727 = local724.connectionRecipes,
    local728 = fn38(local725, local726, local727),
    local729 = local728.state.entities.find(
      (arg534) =>
        arg534.mount?.apertureId &&
        local728.openings.some(
          (arg535) => arg535.openingId === arg534.mount.apertureId,
        ),
    ),
    local730 =
      local728.openings.find(
        (arg536) =>
          arg536.axis !== "z" &&
          (!local729 || arg536.openingId === local729.mount.apertureId),
      )?.axis || "x",
    local731 = [["width"], ["depth"], ["height"]],
    local732 = appLogger_m("form", {
      class: "cabinet-resize-form",
    }),
    local733 = appLogger_m("p", {
      class: "muted",
      text: "按当前骨架站位计算。未锁定的净空会按比例分配；锁定值固定在对应分格。",
    }),
    local734 = appLogger_m("div", {
      class: "cabinet-resize-dimensions",
    }),
    local735 = {},
    local736 = {};
  for (let [local748] of local731) {
    let local749 = local728.fields.find((arg537) => arg537.name === local748),
      local750 = appLogger_m("input", {
        type: "number",
        name: local748,
        value: fn56(local749.value),
        min: local749.min,
        max: local749.max,
        step: local749.step,
        required: "",
      });
    ((local735[local748] = local750),
      (local736[local748] = appLogger_m(
        "label",
        {},
        appLogger_m("span"),
        local750,
      )));
  }
  let fn101 = () => {
    for (let [local751, local752] of [
      ["width", "X"],
      ["depth", "Y"],
    ]) {
      let local753 =
        local752 +
        " 向" +
        ((local751 === "width" ? "x" : "y") === local730
          ? "柜体总长"
          : "前后总深") +
        "（mm）";
      ((local736[local751].firstElementChild.textContent = local753),
        local735[local751].setAttribute("aria-label", local753));
    }
    ((local736.height.firstElementChild.textContent = "总高度（mm）"),
      local735.height.setAttribute("aria-label", "总高度 mm"),
      local734.replaceChildren(
        local736[local730 === "x" ? "width" : "depth"],
        local736[local730 === "x" ? "depth" : "width"],
        local736.height,
      ));
  };
  fn101();
  let local737 = local729
    ? null
    : appLogger_m(
        "select",
        {
          "aria-label": "选择柜体总长方向",
        },
        appLogger_m("option", {
          value: "x",
          text: "X 向是柜体总长",
        }),
        appLogger_m("option", {
          value: "y",
          text: "Y 向是柜体总长",
        }),
      );
  local737 &&
    ((local737.value = local730),
    local737.addEventListener("change", () => {
      ((local730 = local737.value), fn101(), fn102());
    }));
  let local738 = appLogger_m("div", {
      class: "cabinet-resize-gaps",
    }),
    local739 = [];
  local728.openings.length
    ? local738.append(
        appLogger_m("strong", {
          text: "可识别开口净尺寸 · 勾选后锁定或输入目标值",
        }),
      )
    : local738.append(
        appLogger_m("p", {
          class: "muted",
          text: "当前骨架没有可识别的独立开口；仍可调整整体尺寸。",
        }),
      );
  let local740 = new Map();
  for (let local754 of local728.openings) {
    let local755 =
      local754.axis +
      ":" +
      local754.from.toFixed(3) +
      ":" +
      local754.to.toFixed(3);
    (local740.has(local755) ||
      local740.set(local755, {
        opening: local754,
        openings: [],
      }),
      local740.get(local755).openings.push(local754));
  }
  let local741 = [...local740.values()].sort(
    (arg538, arg539) =>
      arg538.opening.axis.localeCompare(arg539.opening.axis) ||
      arg538.opening.from - arg539.opening.from ||
      arg538.opening.to - arg539.opening.to,
  );
  for (let local756 of local741) {
    let { opening: local757, openings: local758 } = local756,
      local759 = local757.axis,
      local760 = local728.spec.axes[local759],
      local761 = local728.translation[value9[local759]],
      local762 = fn56(local757.from - local761 - local760.min),
      local763 = fn56(local757.to - local761 - local760.min),
      local764 =
        local759 === "z"
          ? "距底 " + local762 + "–" + local763 + " mm 净高"
          : local759.toUpperCase() +
            " 向 " +
            local762 +
            "–" +
            local763 +
            " mm 净宽",
      fn104 = (arg540, arg541) =>
        [
          ...new Set(
            local758.map((arg542) =>
              fn56(
                arg542.center[arg540] -
                  local728.translation[arg540] -
                  local728.spec.axes[arg541].min,
              ),
            ),
          ),
        ]
          .sort((arg543, arg544) => Number(arg543) - Number(arg544))
          .slice(0, 3)
          .join("、"),
      local765 =
        local759 === "z"
          ? "距 X/Y 起点中心 " +
            fn104(0, "x") +
            " / " +
            fn104(1, "y") +
            " mm" +
            (local758.length > 1 ? " · " + local758.length + " 处共用" : "")
          : "距底中心 " +
            fn104(2, "z") +
            " mm" +
            (local758.length > 1 ? " · " + local758.length + " 处共用" : ""),
      local766 = appLogger_m("input", {
        type: "checkbox",
        "aria-label": "锁定" + local764,
      }),
      local767 = local728.spec.lockedGaps?.find(
        (arg545) =>
          arg545.axis === local759 &&
          Math.abs(arg545.from - (local757.from - local761)) < 0.02 &&
          Math.abs(arg545.to - (local757.to - local761)) < 0.02,
      );
    local766.checked = !!local767;
    let local768 = appLogger_m("input", {
      type: "number",
      value: fn56(local767?.value ?? local757.value),
      min: "1.5",
      max: "12000",
      step: "0.5",
      "aria-label": local764 + " mm",
    });
    local768.disabled = !local766.checked;
    let local769 = appLogger_m("output", {
      text: "预计 " + fn56(local757.value) + " mm",
    });
    (local766.addEventListener("change", () => {
      ((local768.disabled = !local766.checked), fn102());
    }),
      local738.append(
        appLogger_m(
          "div",
          {
            class: "cabinet-resize-gap-row",
          },
          appLogger_m(
            "label",
            {},
            local766,
            appLogger_m(
              "span",
              {},
              appLogger_m("strong", {
                text: local764,
              }),
              appLogger_m("small", {
                text: local765,
                title: local758
                  .map((arg546) => arg546.center.map(fn56).join(", "))
                  .join(" / "),
              }),
            ),
          ),
          local768,
          local769,
        ),
      ),
      local739.push({
        opening: local757,
        openings: local758,
        locked: local766,
        value: local768,
        projected: local769,
      }));
  }
  let local742 = appLogger_m("p", {
      class: "board-surface-status",
      role: "status",
    }),
    local743 = appLogger_m("p", {
      class: "board-surface-note",
      hidden: "",
    });
  local732.append(
    local733,
    ...(local737
      ? [
          appLogger_m(
            "label",
            {
              class: "cabinet-resize-direction",
            },
            appLogger_m("span", {
              text: "总长方向",
            }),
            local737,
          ),
        ]
      : []),
    local734,
    local738,
    local742,
    local743,
  );
  let local744 = null,
    local745 = null,
    local746 = arg533.ui.dialog("整体调整柜体 · 尺寸预览", local732, {
      width: 680,
      buttons: [
        {
          label: "取消",
          run: (arg547) => arg547.close(),
        },
        {
          label: "应用整体尺寸",
          primary: true,
          run: () => local732.requestSubmit(),
        },
      ],
    }),
    local747 = local746.querySelector(".dialog-buttons .primary");
  local746.addEventListener("close", () => clearTimeout(local745));
  function fn102() {
    (clearTimeout(local745),
      (local744 = null),
      (local747.disabled = true),
      (local742.textContent = "正在计算尺寸与构件冲突…"),
      local742.classList.remove("error"),
      (local743.hidden = true),
      (local745 = setTimeout(fn103, 240)));
  }
  function fn103() {
    if (
      (clearTimeout(local745),
      (local745 = null),
      (local744 = null),
      !local732.checkValidity())
    ) {
      ((local747.disabled = true),
        (local742.textContent = "请输入有效的尺寸，精度为 0.5 mm。"),
        local742.classList.add("error"));
      return;
    }
    try {
      let local770 = Object.fromEntries(
        local731.map(([arg548]) => [arg548, Number(local735[arg548].value)]),
      );
      ((local770.locks = local739
        .filter((arg549) => arg549.locked.checked)
        .map((arg550) => ({
          axis: arg550.opening.axis,
          from: arg550.opening.from,
          to: arg550.opening.to,
          value: Number(arg550.value.value),
        }))),
        (local744 = fn40(local728.state, local726, local770, local727)));
      let local771 = local744.spec;
      ((local742.textContent =
        "可应用：总长 " +
        fn56(local730 === "x" ? local771.width : local771.depth) +
        " × 前后总深 " +
        fn56(local730 === "x" ? local771.depth : local771.width) +
        " × 高 " +
        fn56(local771.height) +
        " mm；" +
        (local771.parameterSummary || "构件已校验") +
        "。"),
        local742.classList.remove("error"),
        (local747.disabled = false),
        (local743.textContent = local744.notes?.join("；") || ""),
        (local743.hidden = !local743.textContent));
      let local772 = new Map(
        local744.openings.map((arg551) => [arg551.key, arg551]),
      );
      for (let local773 of local739) {
        let local774 = local773.openings
          .map((arg552) => local772.get(arg552.key))
          .find(Boolean);
        local773.projected.textContent = local774
          ? "预计 " + fn56(local774.value) + " mm"
          : "开口已变化";
      }
    } catch (local775) {
      ((local747.disabled = true),
        (local742.textContent = "无法应用：" + local775.message),
        local742.classList.add("error"));
    }
  }
  return (
    local732.addEventListener("input", fn102),
    local732.addEventListener("submit", (arg553) => {
      if ((arg553.preventDefault(), local744 || fn103(), !!local744))
        try {
          let local776 = arg533.document.selection();
          if (
            local724.doc.state !== local725 ||
            local726.length !== local776.length ||
            local726.some((arg554) => !local776.includes(arg554))
          )
            throw Error("工程或选择已变化，请重新框选柜体");
          if (local724.boardMode?.active) throw Error("请先退出板材面添加模式");
          (local724.doc.transact(
            "调整柜体整体与分格尺寸",
            (arg555) => Object.assign(arg555, local744.state),
            {
              reconcile: false,
            },
          ),
            arg533.document.select([local728.anchorId]),
            arg533.view.fit(),
            local746.close(),
            arg533.ui.message("已按预览尺寸更新柜体。"));
        } catch (local777) {
          ((local744 = null),
            (local747.disabled = true),
            (local742.textContent = "应用失败：" + local777.message),
            local742.classList.add("error"));
        }
    }),
    fn103(),
    local746
  );
}
var fn58 = (arg556) => [
    {
      name: "width",
      label: "外长",
      value: arg556.width,
      min: 600,
      max: 2440,
      step: 0.5,
    },
    {
      name: "depth",
      label: "外宽",
      value: arg556.depth,
      min: 400,
      max: 1220,
      step: 0.5,
    },
    {
      name: "height",
      label: "含板高",
      value: arg556.height,
      min: 500,
      max: 12000,
      step: 0.5,
    },
  ],
  fn59 = (arg557, arg558) => [
    {
      name: "profile",
      label: "型材",
      options: arg557.map((arg559) => ({
        value: arg559.id,
        label: arg559.name + " · " + arg559.sku,
      })),
      value: arg558.profile,
    },
    {
      name: "width",
      label: "宽度",
      value: arg558.width,
      min: 100,
      max: 12000,
    },
    {
      name: "depth",
      label: "深度",
      value: arg558.depth,
      min: 100,
      max: 12000,
    },
    {
      name: "height",
      label: "高度",
      value: arg558.height,
      min: 100,
      max: 12000,
    },
  ],
  fn60 = (arg560) => [
    {
      name: "width",
      label: "柜体总宽",
      value: arg560.width,
      min: 200,
      max: 2440,
      step: 0.5,
    },
    {
      name: "height",
      label: "柜体总高",
      value: arg560.height,
      min: 200,
      max: 2440,
      step: 0.5,
    },
    {
      name: "depth",
      label: "柜体总深",
      value: arg560.depth,
      min: 100,
      max: 1220,
      step: 0.5,
    },
    {
      name: "thickness",
      label: "主体板厚",
      value: arg560.thickness,
      min: 6,
      max: 36,
      step: 0.5,
    },
    {
      name: "backThickness",
      label: "背板厚度",
      value: arg560.backThickness,
      min: 6,
      max: 36,
      step: 0.5,
    },
    {
      name: "dividerCount",
      label: "竖隔板数",
      value: arg560.dividerCount,
      min: 0,
      max: 8,
      step: 1,
    },
    {
      name: "shelfCount",
      label: "层板层数",
      value: arg560.shelfCount,
      min: 0,
      max: 12,
      step: 1,
    },
  ],
  fn61 = (arg561) =>
    arg561.catalog
      .items()
      .filter(
        (arg562) =>
          arg562.kind === "profile" &&
          arg562.mesh &&
          Math.abs(arg562.bounds.size[0] - arg562.bounds.size[1]) < 0.000001 &&
          Math.abs(
            arg562.bounds.size[0] * 2 - Math.round(arg562.bounds.size[0] * 2),
          ) < 0.000001,
      );
function activate_2(arg563) {
  ((arg563.viewport.app.warmCatalogPreviews = () => fn50(arg563.viewport.app)),
    (arg563.viewport.app.bindSourceGeometry = fn31),
    (arg563.viewport.app.prepareSourceGeometryForUpload = fn32),
    arg563.registerCommand({
      id: "frame.resize-cabinet-selection",
      label: "整体调整柜体尺寸",
      execute: () => fn57(arg563),
    }));
  let fn105 = (arg564) =>
      arg564.kind === value1
        ? fn58(arg564)
        : arg564.kind === productInstance_BASIC_FRAME_KIND
          ? fn59(fn61(arg563), arg564)
          : arg564.kind === value2
            ? fn60(arg564)
            : arg564.kind === value3
              ? fn34(arg564)
              : [],
    fn106 = async (arg565, arg566) => {
      let local778 = arg563.document
        .read()
        .entities.find(
          (arg567) =>
            arg567.productId === arg565.productId && arg567.productSpec,
        )?.productSpec;
      if (!local778) throw Error("成品参数已变化，请重新选择构件");
      if (local778.kind === value1)
        (await fn4(arg563, arg565, arg566),
          arg563.ui.message("已更新双抽屉海洋板桌尺寸与真实构件清单。"));
      else {
        if (local778.kind === productInstance_BASIC_FRAME_KIND)
          (await productInstance_resizeBasicFrameProduct(
            arg563,
            arg565,
            arg566,
          ),
            arg563.ui.message("已更新方形框架的 12 根独立型材。"));
        else {
          if (local778.kind === value2)
            (fn8(arg563, arg565, arg566),
              arg563.ui.message(
                "已更新柜体独立板件；榫卯生产图仍待插件对照。",
              ));
          else {
            if (local778.kind === value3)
              (fn37(arg563, arg565, arg566),
                arg563.ui.message("已更新外包尺寸及内部分格。"));
            else throw Error("此成品模板不支持尺寸调整");
          }
        }
      }
    };
  (arg563.registerCommand({
    id: "frame.resize",
    label: "修改成品参数",
    fields: fn105,
    execute: async ({ entityId: arg568, values: arg569 } = {}) => {
      let local779 = arg563.document.read(),
        local780 = local779.entities.find(
          (arg570) =>
            arg570.id === arg568 &&
            arg563.document.selection().includes(arg568),
        );
      if (!local780 || !arg569 || typeof arg569 != "object")
        throw Error("请重新选择成品中的散件");
      await fn106(local780, arg569);
    },
  }),
    arg563.registerCommand({
      id: "frame.edit",
      label: "成品参数更改",
      execute: async () => {
        let local781 = arg563.viewport.app.doc.state,
          local782 = arg563.document.read(),
          local783 = arg563.document.selection(),
          local784 = local782.entities.find(
            (arg571) => arg571.id === local783[0],
          );
        if (!local783.length || !local784 || local784.type === "dimension")
          throw Error("请先选择同一成品中的散件");
        let local785 = local784.productId
            ? local782
            : fn32(local782, arg563.viewport.app.connectionRecipes),
          local786 = local785.entities.find(
            (arg572) => arg572.id === local784.id,
          );
        if (
          !local786?.productId ||
          local783.some(
            (arg573) =>
              !local785.entities.some(
                (arg574) =>
                  arg574.id === arg573 &&
                  arg574.productId === local786.productId,
              ),
          )
        )
          throw Error("请先选择同一成品中的散件");
        let local787 = local785.entities.find(
          (arg575) =>
            arg575.productId === local786.productId && arg575.productSpec,
        );
        if (!local787) throw Error("所选散件没有可修改的成品参数");
        let local788 = local787.productSpec;
        if (!fn105(local788).length) throw Error("此成品模板不支持尺寸调整");
        let local789 = await arg563.ui.form({
          title: "成品参数更改（mm）",
          fields: fn105(local788),
        });
        if (local789) {
          if (
            arg563.viewport.app.doc.state !== local781 ||
            JSON.stringify(arg563.document.selection()) !==
              JSON.stringify(local783)
          )
            throw Error("工程或选择已变化，请重新打开成品参数");
          if (local785 === local782) await fn106(local784, local789);
          else {
            let local790 = fn40(
              local785,
              local787.productSpec.memberIds,
              local789,
              arg563.viewport.app.connectionRecipes,
            );
            (arg563.document.transact(
              "绑定并调整成品参数",
              (arg576) => Object.assign(arg576, local790.state),
              {
                reconcile: false,
              },
            ),
              arg563.document.select([local790.spec.memberIds[0]]),
              arg563.view.fit(),
              arg563.ui.message("已更新外包尺寸及内部分格。"));
          }
        }
      },
    }),
    arg563.registerCommand({
      id: "frame.column-height",
      label: "修改此列高度",
      execute: async ({ entityId: arg577 } = {}) => {
        let local791 = arg563.viewport.app,
          local792 = local791.doc.state,
          local793 = arg563.document.selection(),
          local794 = local792.entities.find(
            (arg578) => arg578.id === arg577 && local793.includes(arg578.id),
          ),
          { height: local795, limit: local796 } = fn35(
            local792,
            local794,
            local791.connectionRecipes,
          ),
          local797 = await arg563.ui.form({
            title: "修改此列高度",
            submit: "应用到此列",
            fields: [
              {
                name: "height",
                label: "目标高度（底部固定，最高 " + local796 + " mm）",
                value: local795,
                min: 100,
                max: local796,
              },
            ],
          });
        if (local797) {
          if (
            local791.doc.state !== local792 ||
            JSON.stringify(arg563.document.selection()) !==
              JSON.stringify(local793)
          )
            throw Error("工程或选择已变化，请重新选择柜门");
          (fn36(arg563, local794, Number(local797.height)),
            arg563.ui.message("已调整门扇、型材和层板所在柜列的高度。"));
        }
      },
    }),
    arg563.registerCommand({
      id: "frame.create",
      label: "成品",
      execute: async () => {
        let local798 = arg563.document.read(),
          local799 = await fn55(arg563);
        if (!local799) return;
        let local800 = fn61(arg563),
          local801 =
            local800.find(
              (arg579) => arg579.id === arg563.catalog.current()?.id,
            ) ||
            local800.find(
              (arg580) => arg580.abstractId === "PROF30-PUBLIC-3030L",
            ) ||
            local800.find((arg581) => arg581.abstractId === "PROF30-3030L") ||
            local800[0];
        if (local799 === "basic" && !local801)
          throw Error("没有可用的方形型材");
        let local802 = local798.frameDefaults?.[local799],
          local803 =
            local799 === "table"
              ? await arg563.ui.form({
                  title: "双抽屉海洋板桌 — 外包尺寸（mm）",
                  fields: fn58(
                    local802 || {
                      width: 1200,
                      depth: 500,
                      height: 800,
                    },
                  ),
                })
              : local799 === "cabinet-verified"
                ? productTemplates_PRODUCT_TEMPLATES.params
                : local799 === "cabinet"
                  ? await arg563.ui.form({
                      title: "海洋板柜体 — 外包尺寸（mm）",
                      fields: fn60(
                        local802 || {
                          width: 800,
                          height: 720,
                          depth: 350,
                          thickness: 18,
                          backThickness: 18,
                          dividerCount: 1,
                          shelfCount: 0,
                        },
                      ),
                    })
                  : await arg563.ui.form({
                      title: "方形框架 — 外包尺寸（mm）",
                      fields: fn59(local800, {
                        ...productInstance_BASIC_FRAME_DEFAULTS,
                        ...local802,
                        profile: local800.some(
                          (arg582) => arg582.id === local802?.profile,
                        )
                          ? local802.profile
                          : local801.id,
                      }),
                    });
        if (!local803) return;
        if (JSON.stringify(arg563.document.read()) !== JSON.stringify(local798))
          throw Error("工程已变化，请重新生成成品");
        let local804 =
          local799 === "table"
            ? await fn3(arg563, local803, {
                baseState: local798,
              })
            : local799.startsWith("cabinet")
              ? fn7(arg563, local803, {
                  baseState: local798,
                  verifiedPreset: local799 === "cabinet-verified",
                })
              : await productInstance_buildBasicFrameProductState(
                  arg563,
                  local803,
                  {
                    baseState: local798,
                  },
                );
        if (JSON.stringify(arg563.document.read()) !== JSON.stringify(local798))
          throw Error("工程已变化，请重新生成成品");
        (arg563.document.transact(
          local799 === "table"
            ? "创建双抽屉海洋板桌"
            : local799 === "cabinet-verified"
              ? "创建已核对海洋板柜体"
              : local799 === "cabinet"
                ? "创建海洋板柜体"
                : "创建方形框架",
          (arg583) => {
            if (
              (Object.assign(arg583, local804.state),
              local799 === "cabinet-verified")
            )
              return;
            let local805 = local804.anchor.productSpec;
            arg583.frameDefaults = {
              ...arg583.frameDefaults,
              [local799]:
                local799 === "basic"
                  ? {
                      profile: local805.profile,
                      width: local805.width,
                      depth: local805.depth,
                      height: local805.height,
                    }
                  : local799 === "cabinet"
                    ? {
                        width: local805.width,
                        depth: local805.depth,
                        height: local805.height,
                        thickness: local805.thickness,
                        backThickness: local805.backThickness,
                        dividerCount: local805.dividerCount,
                        shelfCount: local805.shelfCount,
                      }
                    : {
                        width: local805.width,
                        depth: local805.depth,
                        height: local805.height,
                      },
            };
          },
        ),
          arg563.document.select([local804.anchor.id]),
          arg563.view.fit(),
          arg563.ui.message(
            local799 === "table"
              ? "双抽屉海洋板桌已生成；选中任一散件可修改成品尺寸。"
              : local799 === "cabinet-verified"
                ? "已核对规格的完成板轮廓与榫卯通切已生成；修改尺寸后将转为待核对结构预览。"
                : local799 === "cabinet"
                  ? "柜体独立板件已生成；榫卯生产图待插件对照，选中板件可修改整体尺寸。"
                  : "已建立 12 根独立型材；连接件需另行选择并放置。",
          ));
      },
    }));
}
export { activate_2 as activate };
