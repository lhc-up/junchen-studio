// 内置插件：quote · 报价表生成器 v0.1.0
// 职责：沿用原六页报价界面；离线版在本机完成计算与 Excel 导出。
// 依赖：无；API 契约见 docs/plugin-api.md

import { computeProfileCatalogBom as profileCatalog_computeProfileCatalogBom } from "../../modules/features/profile-catalog.js";
import "../../modules/features/hardware-geometry.js";
import "../../modules/features/panel-geometry.js";
import "../../modules/materials/hardware-catalog.js";
import "../../modules/materials/product-templates.js";
import "../../modules/core/clone-utils.js";
import { m as appLogger_m } from "../../modules/core/app-logger.js";
import "../../modules/core/report-styles.js";
import "../../modules/core/dialog-utils.js";
import { I as geometryCore_I } from "../../modules/geometry/geometry-core.js";
import "../../modules/core/number-validation.js";
import "../../modules/materials/material-catalog.js";
import "../../modules/geometry/model-transforms.js";
import "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
var fn1 = (arg1) => Math.round(arg1 * 1000) / 1000,
  fn2 = (arg2) => [
    Math.max(...arg2.map((arg3) => arg3[0])) -
      Math.min(...arg2.map((arg4) => arg4[0])),
    Math.max(...arg2.map((arg5) => arg5[1])) -
      Math.min(...arg2.map((arg6) => arg6[1])),
  ],
  fn3 = (...arg7) => arg7.find((arg8) => arg8 && arg8 !== "—") || null,
  fn4 = (arg9, arg10, arg11) => ({
    sku: fn3(arg10?.code, arg9.code, arg11?.sku),
    kind: arg9.kind || null,
    series: fn3(
      arg9.accessorySeries,
      arg11?.cubeConnectorSeries,
      arg11?.sliderSeries,
      arg11?.shelfSupportSeries,
      arg11?.boardFastenerSeries,
    ),
    productCode: arg11?.cornerBracketProductCode || null,
    unit: arg9.unit || null,
    catalogKey: fn3(arg10?.catalogKey, arg9.catalogKey),
    sourceKey: arg9.sourceKey,
    sourceMemberId: arg10?.id || null,
  }),
  fn5 = (arg12) => {
    let local1 = String(arg12 || "").match(
      /(\d+(?:\.\d+)?)\s*[×xX]\s*(\d+(?:\.\d+)?)/,
    );
    if (!local1) return "";
    let local2 = "" + Number(local1[1]) + Number(local1[2]);
    return new Set([
      "2020",
      "2040",
      "3030",
      "3060",
      "3090",
      "4040",
      "4080",
      "6060",
      "8080",
    ]).has(local2)
      ? local2
      : "";
  },
  fn6 = (arg13, arg14) => {
    if (!arg14?.length) return arg13;
    let local3 = new Map(
      (arg13 || []).map((arg15) => [
        arg15.name,
        {
          ...arg15,
        },
      ]),
    );
    for (let local4 of arg14) {
      let local5 = Number(local4.quantity) || 0;
      if (!local4?.name || local5 <= 0) continue;
      let local6 = local3.get(local4.name);
      local6
        ? (local6.quantity += local5)
        : local3.set(local4.name, {
            name: local4.name,
            quantity: local5,
          });
    }
    return [...local3.values()];
  },
  fn7 = (arg16, arg17, arg18) => {
    let local7 = (arg16.machiningItems || []).filter(
      (arg19) =>
        arg19.memberId === arg17.id ||
        (arg16.members.length === 1 && !arg19.memberId),
    );
    if (local7.length) {
      let local12 = new Map(),
        fn12 = (arg20, arg21) => {
          arg21 > 0 && local12.set(arg20, (local12.get(arg20) || 0) + arg21);
        };
      for (let local13 of local7)
        local13.kind === "tapAnnotation"
          ? fn12("攻丝", 1)
          : local13.kind === "counterbore"
            ? fn12("沉头孔", 1)
            : local13.kind === "throughHole" || local13.kind === "accessHole"
              ? fn12("通孔", 1)
              : local13.kind === "crossBlind" && fn12("打孔", 1);
      return [...local12.entries()].map(([arg22, arg23]) => ({
        name: arg22,
        quantity: arg23 * arg18,
      }));
    }
    let local8 = String(arg16.machiningPlan || "");
    if (!local8) return [];
    let local9 = [];
    local8.includes("两端攻丝")
      ? local9.push({
          name: "攻丝",
          quantity: 2 * arg18,
        })
      : local8.includes("单端攻丝") &&
        local9.push({
          name: "攻丝",
          quantity: arg18,
        });
    let local10 = local8.match(/沉孔\s*(\d+)\s*孔/);
    local10 &&
      local9.push({
        name: "沉头孔",
        quantity: Number(local10[1]) * arg18,
      });
    let local11 = local8.match(/通孔\s*(\d+)\s*孔/);
    return (
      local11 &&
        local9.push({
          name: "通孔",
          quantity: Number(local11[1]) * arg18,
        }),
      local9
    );
  },
  fn8 = (arg24, arg25) => {
    let local14 = new Map();
    for (let local15 of arg24) {
      let local16 = JSON.stringify(arg25.map((arg26) => local15[arg26]));
      local14.has(local16) ||
        local14.set(local16, {
          ...local15,
          quantity: 0,
          sample_names: [],
          ...(local15.processes
            ? {
                processes: [],
              }
            : {}),
        });
      let local17 = local14.get(local16);
      ((local17.quantity += local15.quantity),
        local15.sample_names &&
          local17.sample_names.push(...local15.sample_names.slice(0, 3)),
        local15.processes?.length &&
          (local17.processes = fn6(local17.processes, local15.processes)));
    }
    return [...local14.values()].map((arg27) => ({
      ...arg27,
      sample_names: arg27.sample_names?.slice(0, 3),
    }));
  },
  fn9 = (arg28, arg29, arg30, arg31) => {
    if (arg28.parentId) {
      let local19 = arg31.get(arg28.id);
      return local19
        ? [...fn2(local19.polygon), local19.thickness]
        : Array.isArray(arg28.size) && arg28.size.length === 3
          ? arg28.size
          : null;
    }
    let local18 = (arg29.scale || [1, 1, 1]).map(Math.abs);
    return arg29.type === "panel"
      ? arg29.size?.map((arg32, arg33) => arg32 * local18[arg33])
      : arg29.type === "face" && arg29.polygon?.length
        ? [
            ...fn2(arg29.polygon).map((arg34, arg35) => arg34 * local18[arg35]),
            Math.abs(arg29.depth) * local18[2],
          ]
        : arg30?.kind === "board"
          ? arg30.bounds?.size?.map((arg36, arg37) => arg36 * local18[arg37])
          : null;
  };
function fn10(arg38, arg39 = "model") {
  if (!["model", "selection"].includes(arg39)) throw Error("报价扫描范围无效");
  let local20 = arg38.document.read(),
    local21 = new Set(arg38.document.selection());
  if (arg39 === "selection" && !local21.size)
    throw Error("当前没有选择对象，请先在模型里选中要报价的零件");
  let local22 = local20.entities.filter(
      (arg40) => !arg40.hidden && (arg39 === "model" || local21.has(arg40.id)),
    ),
    local23 = new Map(local22.map((arg41) => [arg41.id, arg41])),
    local24 = [...local23.keys()],
    local25 = profileCatalog_computeProfileCatalogBom(local20, {
      recipes: arg38.viewport.app.connectionRecipes,
      entityIds: local24,
    }),
    local26 = new Map();
  for (let local35 of local22) {
    let local36 = local20.definitions?.[local35.componentId];
    if (!(
      !local36?.drawerSpec ||
      !(
        local36.drawerSpec.productionRecipe ||
        local36.meshData?.parts?.some((arg42) => arg42.productionBoard)
      )
    )) {
      for (let local37 of geometryCore_I(local36, local35))
        local26.set(local37.id, local37);
    }
  }
  let local27 = [],
    local28 = [],
    local29 = [],
    local30 = new Set(),
    local31 = [];
  for (let local38 of local25.rows) {
    for (let local39 of local38.members) {
      let local40 = local38.sourceKey + ":" + local39.id;
      if (local30.has(local40)) continue;
      local30.add(local40);
      let local41 = local23.get(local39.parentId || local39.id);
      if (!local41) continue;
      let local42 = local38.memberQuantities.get(local39.id) || 0;
      if (local42 <= 0) continue;
      let local43 = local20.definitions?.[local41.componentId],
        local44 =
          local39.partNumber ||
          local41.partNumber ||
          local41.name ||
          local38.name,
        local45 =
          [
            local38.code && local38.code !== "—" ? local38.code : null,
            local38.material,
          ]
            .filter(Boolean)
            .join(" ") || "材质未确认";
      if ((local31.push(local44), local38.section === "profiles")) {
        let local46 =
            local39.lengthMm ||
            local39.length ||
            local41.length ||
            local38.lengthMm,
          local47 =
            local39.stockName ||
            local38.stockName ||
            local43?.bounds?.size?.slice(0, 2).map(fn1).join("×") ||
            "",
          local48 = [
            fn5(local47),
            local47,
            local39.material || local38.material,
          ]
            .filter(Boolean)
            .join(" "),
          local49 = fn7(local38, local39, local42);
        Number.isFinite(local46) && local46 > 0
          ? local27.push({
              material: local48 || local45,
              length: fn1(local46),
              section: local47,
              quantity: local42,
              sample_names: [local44],
              ...(local49.length
                ? {
                    processes: local49,
                  }
                : {}),
            })
          : local29.push({
              material: local45,
              definition: local44,
              length: 0,
              width: 0,
              height: 0,
              quantity: local42,
              is_hardware: false,
            });
      } else {
        if (local38.section === "boards") {
          let local50 = fn9(local39, local41, local43, local26);
          if (
            local50?.length === 3 &&
            local50.every((arg43) => Number.isFinite(arg43) && arg43 > 0)
          ) {
            let [local51, local52] = local50
              .slice(0, 2)
              .sort((arg44, arg45) => arg45 - arg44);
            local28.push({
              material: local38.material || local45,
              length: fn1(local51),
              width: fn1(local52),
              thickness: fn1(local50[2]),
              quantity: local42,
            });
          } else
            local29.push({
              material: local45,
              definition: local44,
              length: 0,
              width: 0,
              height: 0,
              quantity: local42,
              is_hardware: false,
            });
        } else {
          let local53 =
            local38.kind === "shaft-guard-rod" &&
            Number.isFinite(local38.lengthMm) &&
            local38.lengthMm > 0
              ? fn1(local38.lengthMm)
              : 0;
          local29.push({
            material: local38.material || local45,
            definition: local38.accessorySpec || local38.name || local44,
            length: local53,
            width: 0,
            height: 0,
            quantity: local42,
            is_hardware: true,
            ...fn4(local38, local39, local43),
          });
        }
      }
    }
    for (let local54 of local38.records) {
      let local55 = local38.sourceKey + ":" + local54.id;
      if (local30.has(local55)) continue;
      local30.add(local55);
      let local56 = local38.recordQuantities.get(local54.id) || 0;
      local56 <= 0 ||
        local29.push({
          material: local38.material || "材质未确认",
          definition: local38.accessorySpec || local38.name || "计划配件",
          length: 0,
          width: 0,
          height: 0,
          quantity: local56,
          is_hardware: true,
          ...fn4(local38, null, null),
          sourceMemberId: local54.id,
        });
    }
  }
  let local32 = fn8(local27, ["material", "length", "section"]),
    local33 = fn8(local28, ["material", "length", "width", "thickness"]),
    local34 = fn8(local29, [
      "material",
      "definition",
      "length",
      "width",
      "height",
      "is_hardware",
      "sku",
      "kind",
      "series",
      "productCode",
      "unit",
      "catalogKey",
      "sourceKey",
    ]),
    fn13 = (arg46) => arg46.reduce((arg47, arg48) => arg47 + arg48.quantity, 0);
  return {
    profiles: local32,
    boards: local33,
    unknown: local34,
    stats: {
      part_count: fn13(local32) + fn13(local33) + fn13(local34),
      profile_count: local32.length,
      board_count: local33.length,
      unknown_count: fn13(local34.filter((arg49) => !arg49.is_hardware)),
      hardware_count: fn13(local34.filter((arg50) => arg50.is_hardware)),
      empty_group_count: 0,
      skipped_count: 0,
    },
  };
}
var value1 = new Set([
    "ready",
    "saveQuote",
    "scanModel",
    "compute",
    "saveSettings",
    "restoreCatalog",
    "export",
    "pickFolder",
    "openPath",
  ]),
  value2 = null;
function fn11(arg51) {
  if (value2?.open) return (value2.focus(), value2);
  let local57 = arg51.viewport.app,
    local58 = appLogger_m("iframe", {
      class: "quote-iframe",
      title: "铝型材报价表六页工作区",
    }),
    local59 = appLogger_m("p", {
      class: "quote-login-message",
      role: "status",
    }),
    local60 = appLogger_m(
      "div",
      {
        class: "quote-workspace",
      },
      local58,
      local59,
    ),
    local61 = arg51.ui.dialog("报价表生成器", local60, {
      width: 1220,
      modal: false,
    });
  ((value2 = local61),
    local61.classList.add("quote-dialog"),
    (local61.dataset.modal = "false"));
  let local62 = false,
    local63 = false,
    local64 = 0,
    local65 = 0,
    local66 = 0,
    local67 = Promise.resolve(),
    fn14 = (arg52) => {
      ((local63 = false),
        local64++,
        local65++,
        (local58.hidden = true),
        local58.removeAttribute("src"),
        (local59.hidden = false),
        (local59.textContent = arg52 || "报价服务暂不可用"));
    },
    fn15 = (arg53) => {
      ((local63 = true),
        local64++,
        (local59.hidden = true),
        (local59.textContent = ""),
        (local58.hidden = false),
        (local58.src = "/assets/quote/dialog.html"));
    },
    fn16 = (arg54, arg55) => {
      !local62 &&
        local63 &&
        arg54 &&
        local58.contentWindow &&
        local58.contentWindow.postMessage(
          {
            channel: "quote-host",
            method: arg54,
            payload: arg55,
          },
          location.origin,
        );
    },
    fn17 = (arg56) => {
      if (
        local62 ||
        !local63 ||
        arg56.origin !== location.origin ||
        arg56.source !== local58.contentWindow ||
        arg56.data?.channel !== "quote-ui" ||
        !value1.has(arg56.data.cmd)
      )
        return;
      let { cmd: local69, payload: local70 } = arg56.data,
        local71 = local64,
        local72 = local57.projectEpoch || 0,
        local73 = local69 === "compute" ? ++local65 : null,
        local74 = local69 === "scanModel" ? ++local66 : null,
        local75 = local57.doc.state,
        local76 =
          local69 === "scanModel" && local70 === "selection"
            ? JSON.stringify(arg51.document.selection())
            : null,
        fn18 = async () => {
          if (!(
            local62 ||
            !local63 ||
            local71 !== local64 ||
            local72 !== (local57.projectEpoch || 0)
          ))
            try {
              if (
                local69 === "saveQuote" &&
                local70?.sourceProjectId !== local57.doc.state.licenseProjectId
              )
                throw Error("报价草稿来源工程已变化，请重新打开报价");
              let local77 =
                  local69 === "scanModel" ? fn10(arg51, local70) : null,
                local78 = await window.desktop.quoteAction(
                  local69,
                  local70,
                  local77,
                );
              if (
                local62 ||
                !local63 ||
                local71 !== local64 ||
                local72 !== (local57.projectEpoch || 0) ||
                (local73 !== null && local73 !== local65) ||
                (local74 !== null && local74 !== local66)
              )
                return;
              if (
                local69 === "scanModel" &&
                (local57.doc.state !== local75 ||
                  (local76 !== null &&
                    local76 !== JSON.stringify(arg51.document.selection())))
              ) {
                fn16("bridgeError", {
                  message: "模型或选集已变化，请重新扫描报价",
                });
                return;
              }
              fn16(
                local78.method,
                local69 === "ready" && local78.method === "loadSettings"
                  ? {
                      ...local78.payload,
                      sourceProjectId: local57.doc.state.licenseProjectId,
                    }
                  : local78.payload,
              );
            } catch (local79) {
              if (
                local62 ||
                local71 !== local64 ||
                local72 !== (local57.projectEpoch || 0)
              )
                return;
              fn16("bridgeError", {
                message: local79.message,
              });
            }
        };
      local69 === "saveQuote" ? (local67 = local67.then(fn18, fn18)) : fn18();
    };
  addEventListener("message", fn17);
  let local68 = arg51.on("project-context", () => {
    local61.open && local61.close();
  });
  (local61.addEventListener("close", () => {
    ((local62 = true),
      local64++,
      local66++,
      value2 === local61 && (value2 = null),
      removeEventListener("message", fn17),
      local68(),
      local58.removeAttribute("src"));
  }),
    fn15(null));
  return local61;
}
function activate_2(arg57) {
  arg57.registerCommand({
    id: "quote.open",
    label: "报价表生成器",
    execute: () => fn11(arg57),
  });
}
export { activate_2 as activate };
