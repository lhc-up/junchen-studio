// 内置插件：bom · 物料与下料清单 v0.1.0
// 职责：生成三类详细物料清单与推荐切割方案，导出独立 HTML 或 CSV；未知重量明确标注未提供。
// 依赖：无；API 契约见 docs/plugin-api.md

import {
  A as machiningPlan_A,
  e as machiningPlan_e,
  f as machiningPlan_f,
  g as machiningPlan_g,
  h as machiningPlan_h,
  i as machiningPlan_i,
  j as machiningPlan_j,
  k as machiningPlan_k,
  l as machiningPlan_l,
  m as machiningPlan_m,
  n as machiningPlan_n,
  o as machiningPlan_o,
  p as machiningPlan_p,
  q as machiningPlan_q,
  r as machiningPlan_r,
  t as machiningPlan_t,
  u as machiningPlan_u,
  v as machiningPlan_v,
  w as machiningPlan_w,
  x as machiningPlan_x,
  y as machiningPlan_y,
  z as machiningPlan_z,
} from "../../modules/machining/machining-plan.js";
import {
  reconcilePurchaseOverrides as machiningFeatures_reconcilePurchaseOverrides,
  buildPurchasePlan as machiningFeatures_buildPurchasePlan,
} from "../../modules/machining/machining-features.js";
import { computeProfileCatalogBom as profileCatalog_computeProfileCatalogBom } from "../../modules/features/profile-catalog.js";
import { collectAutoDimensionGroups as dimensionAnchors_collectAutoDimensionGroups } from "../../modules/ui/dimension-anchors.js";
import {
  listSpecifiedHardwareRequirements as machiningAccessories_listSpecifiedHardwareRequirements,
  planMachiningAccessories as machiningAccessories_planMachiningAccessories,
} from "../../modules/machining/machining-accessories.js";
import { MeshFactory as meshSlicing_MeshFactory } from "../../modules/geometry/mesh-slicing.js";
import { l as hardwareGeometry_l } from "../../modules/features/hardware-geometry.js";
import {
  canAccessReports as reportAccess_canAccessReports,
  canPreviewReports as reportAccess_canPreviewReports,
  showReportExportRequiredDialog as reportAccess_showReportExportRequiredDialog,
  notifyPaymentRequired as reportAccess_notifyPaymentRequired,
  runReportExport as reportAccess_runReportExport,
} from "../../modules/core/report-access.js";
import {
  readToolParameters as toolParameters_readToolParameters,
  writeToolParameters as toolParameters_writeToolParameters,
} from "../../modules/core/tool-parameters.js";
import {
  b as panelGeometry_b,
  c as panelGeometry_c,
  d as panelGeometry_d,
  e as panelGeometry_e,
  f as panelGeometry_f,
  g as panelGeometry_g,
  h as panelGeometry_h,
  i as panelGeometry_i,
  j as panelGeometry_j,
  k as panelGeometry_k,
  l as panelGeometry_l,
  m as panelGeometry_m,
} from "../../modules/features/panel-geometry.js";
import "../../modules/materials/hardware-catalog.js";
import "../../modules/materials/product-templates.js";
import "../../modules/geometry/polygon-extrusion.js";
import "../../modules/geometry/contour-geometry.js";
import "../../modules/core/clone-utils.js";
import { a as dimensionGeometry_a } from "../../modules/machining/dimension-geometry.js";
import { openNativeReportWindow as reportStyles_openNativeReportWindow } from "../../modules/core/report-styles.js";
import { enhanceDialogWindow as dialogUtils_enhanceDialogWindow } from "../../modules/core/dialog-utils.js";
import {
  O as geometryCore_O,
  ea as geometryCore_ea,
  fa as geometryCore_fa,
} from "../../modules/geometry/geometry-core.js";
import "../../modules/core/number-validation.js";
import "../../modules/materials/material-catalog.js";
import "../../modules/geometry/model-transforms.js";
import {
  BUILTIN_MATERIALS as materialAssets_BUILTIN_MATERIALS,
  getFlutedAcrylicAxis as materialAssets_getFlutedAcrylicAxis,
} from "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
var fn1 = (arg1) =>
    String(arg1 ?? "")
      .replace(/MAY-?CAD/gi, "")
      .replace(/ {2,}/g, " ")
      .trim(),
  fn2 = (arg2) =>
    String(arg2 ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;"),
  fn3 = (arg3) => arg3.section === "boards",
  fn4 = (arg4) => arg4.section === "profiles";
function fn5(arg5, arg6) {
  let local1 = structuredClone(arg5 || []),
    local2 = new Set(
      local1.map((arg7) => JSON.stringify([arg7.materialId, arg7.thickness])),
    );
  for (let { materialId: local3, thickness: local4 } of arg6) {
    let local5 = JSON.stringify([local3, local4]);
    local2.has(local5) ||
      (local1.push({
        materialId: local3,
        thickness: local4,
        ...(local3 === "acrylic-fluted"
          ? {
              grainAxis: "y",
            }
          : {}),
        stocks: [
          {
            width: 1220,
            height: 2440,
          },
        ],
      }),
      local2.add(local5));
  }
  for (let local6 of local1)
    local6.materialId === "acrylic-fluted" &&
      local6.grainAxis === void 0 &&
      (local6.grainAxis = "y");
  return local1;
}
function fn6(arg8) {
  let {
    edgeMargin: local7,
    partGap: local8,
    machining: local9,
    groups: local10,
    boardGrainOverrides: local11,
  } = arg8;
  return (
    (local11 === void 0 ||
      (local11 &&
        typeof local11 == "object" &&
        !Array.isArray(local11) &&
        Object.values(local11).every((arg9) =>
          ["x", "y", "none"].includes(arg9),
        ))) &&
    Number.isFinite(local7) &&
    local7 >= 0 &&
    Number.isFinite(local8) &&
    local8 >= 0 &&
    Number.isFinite(local9?.cutterDiameter) &&
    local9.cutterDiameter > 0 &&
    Number.isFinite(local9?.dogboneRadius) &&
    local9.dogboneRadius >= local9.cutterDiameter / 2 &&
    typeof local9.dogbone == "boolean" &&
    typeof local9.pocketDogbone == "boolean" &&
    Array.isArray(local10) &&
    local10.every(
      (arg10) =>
        typeof arg10.materialId == "string" &&
        Number.isFinite(arg10.thickness) &&
        arg10.thickness > 0 &&
        (arg10.materialId === "acrylic-fluted"
          ? arg10.grainAxis === void 0 || ["x", "y"].includes(arg10.grainAxis)
          : arg10.grainAxis === void 0 ||
            ["x", "y", "none"].includes(arg10.grainAxis)) &&
        Array.isArray(arg10.stocks) &&
        arg10.stocks.length > 0 &&
        arg10.stocks.every(
          (arg11) =>
            Number.isFinite(arg11.width) &&
            Number.isFinite(arg11.height) &&
            arg11.width > local7 * 2 &&
            arg11.height > local7 * 2,
        ),
    )
  );
}
function fn7(arg12) {
  let fn50 = (arg13, arg14, arg15) =>
    arg14?.parentId && arg14.id.includes(":wood:")
      ? String(arg13.position)
      : arg14?.partNumber ||
        "" + arg13.position + (arg15 === void 0 ? "" : "-" + (arg15 + 1));
  return arg12.rows.flatMap((arg16) =>
    arg16.members.length === arg16.quantity && arg16.members.length > 1
      ? arg16.members.map((arg17, arg18) => ({
          row: arg16,
          member: arg17,
          label: fn50(arg16, arg17, arg18),
          quantity: 1,
        }))
      : [
          {
            row: arg16,
            member:
              arg16.quantity === 1 && arg16.members.length === 1
                ? arg16.members[0]
                : null,
            label: fn50(
              arg16,
              arg16.quantity === 1 && arg16.members.length === 1
                ? arg16.members[0]
                : null,
            ),
            quantity: arg16.quantity,
          },
        ],
  );
}
function fn8(
  arg19,
  { landscape: arg20 = arg19.height > arg19.width, zoom: arg21 = 1 } = {},
) {
  let fn51 = (arg22, arg23 = []) =>
      arg22
        .map(([arg24, arg25], arg26) => {
          if (!arg26) return "M" + arg24 + " " + arg25;
          let [local14, local15] = arg22[arg26 - 1],
            local16 = arg23[arg26 - 1] || 0,
            local17 = Math.hypot(arg24 - local14, arg25 - local15);
          if (Math.abs(local16) < 1e-9 || local17 < 1e-9)
            return "L" + arg24 + " " + arg25;
          let local18 =
            (local17 * (1 + local16 * local16)) / (4 * Math.abs(local16));
          return (
            "A" +
            local18 +
            " " +
            local18 +
            " 0 " +
            (Math.abs(4 * Math.atan(local16)) > Math.PI ? 1 : 0) +
            " " +
            (local16 > 0 ? 1 : 0) +
            " " +
            arg24 +
            " " +
            arg25
          );
        })
        .join(" ") +
      (arg22.length
        ? (() => {
            let [local19, local20] = arg22[0],
              [local21, local22] = arg22.at(-1),
              local23 = arg23.at(-1) || 0,
              local24 = Math.hypot(local19 - local21, local20 - local22);
            if (Math.abs(local23) < 1e-9 || local24 < 1e-9) return " Z";
            let local25 =
              (local24 * (1 + local23 * local23)) / (4 * Math.abs(local23));
            return (
              " A" +
              local25 +
              " " +
              local25 +
              " 0 " +
              (Math.abs(4 * Math.atan(local23)) > Math.PI ? 1 : 0) +
              " " +
              (local23 > 0 ? 1 : 0) +
              " " +
              local19 +
              " " +
              local20 +
              " Z"
            );
          })()
        : ""),
    local12 = arg19.placements
      .map((arg27) => {
        let { board: local26 } = arg27,
          local27 = panelGeometry_f(arg27),
          {
            x: local28,
            y: local29,
            width: local30,
            height: local31,
          } = local27.bounds,
          local32 =
            '<path d="' +
            fn51(local27.polygon, local27.profileBulges) +
            '" fill="#eaf3fb" stroke="#39779a" stroke-width="2"/>',
          local33 = local27.holes
            .map(
              (arg28, arg29) =>
                '<path d="' +
                fn51(arg28, local27.holeBulges?.[arg29]) +
                '" fill="white" stroke="#39779a" stroke-width="2"/>',
            )
            .join(""),
          local34 = local27.operations
            .map((arg30) =>
              arg30.kind === "pocket"
                ? '<path d="' +
                  fn51(arg30.polygon, arg30.bulges) +
                  '" fill="none" stroke="#b2763c" stroke-width="2" stroke-dasharray="7 4"/>' +
                  (arg30.innerProfiles || [])
                    .map(
                      (arg31) =>
                        '<path d="' +
                        fn51(arg31) +
                        '" fill="none" stroke="#b2763c" stroke-width="2" stroke-dasharray="7 4"/>',
                    )
                    .join("")
                : arg30.kind === "drill"
                  ? '<circle cx="' +
                    arg30.center[0] +
                    '" cy="' +
                    arg30.center[1] +
                    '" r="' +
                    arg30.diameter / 2 +
                    '" fill="none" stroke="#ab4e4e" stroke-width="2"/>'
                  : "",
            )
            .join(""),
          local35 =
            arg27.rotation % 180
              ? local26.grainAxis === "x"
                ? "y"
                : local26.grainAxis === "y"
                  ? "x"
                  : null
              : local26.grainAxis,
          local36 = local28 + local30 / 2,
          local37 = local29 + local31 / 2,
          local38 = Math.min(80, local35 === "x" ? local30 : local31) / 2,
          local39 = ["x", "y"].includes(local35)
            ? '<line x1="' +
              (local36 - (local35 === "x" ? local38 : 0)) +
              '" y1="' +
              (local37 - (local35 === "y" ? local38 : 0)) +
              '" x2="' +
              (local36 + (local35 === "x" ? local38 : 0)) +
              '" y2="' +
              (local37 + (local35 === "y" ? local38 : 0)) +
              '" stroke="#b07937" stroke-width="3" marker-end="url(#grain-arrow)"/>'
            : "";
        return local32 + local33 + local34 + local39;
      })
      .join(""),
    local13 =
      arg19.grainAxis === "x"
        ? '<line x1="' +
          (arg19.edgeMargin + 20) +
          '" y1="' +
          (arg19.edgeMargin + 15) +
          '" x2="' +
          (arg19.edgeMargin + 100) +
          '" y2="' +
          (arg19.edgeMargin + 15) +
          '" stroke="#b07937" stroke-width="4" marker-end="url(#grain-arrow)"/>'
        : arg19.grainAxis === "y"
          ? '<line x1="' +
            (arg19.edgeMargin + 15) +
            '" y1="' +
            (arg19.edgeMargin + 20) +
            '" x2="' +
            (arg19.edgeMargin + 15) +
            '" y2="' +
            (arg19.edgeMargin + 100) +
            '" stroke="#b07937" stroke-width="4" marker-end="url(#grain-arrow)"/>'
          : "";
  return (
    '<svg style="height:' +
    arg21 * 100 +
    '%;max-width:none" viewBox="-20 -20 ' +
    (arg20 ? arg19.height + 40 : arg19.width + 40) +
    " " +
    (arg20 ? arg19.width + 40 : arg19.height + 40) +
    '" role="img" aria-label="' +
    fn2(arg19.id) +
    ' 真实板件排样"><defs><marker id="grain-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#b07937"/></marker></defs>' +
    (arg20
      ? '<g transform="translate(0 ' + arg19.width + ') rotate(-90)">'
      : "") +
    '<g transform="translate(0 ' +
    arg19.height +
    ') scale(1 -1)"><rect x="0" y="0" width="' +
    arg19.width +
    '" height="' +
    arg19.height +
    '" fill="#fff" stroke="#617e8b" stroke-width="3"/>' +
    local13 +
    local12 +
    "</g>" +
    (arg20 ? "</g>" : "") +
    "</svg>"
  );
}
var value1 =
    '.bom-dialog{border:1px solid #cfd4d9;background:#f4f5f6;color:#20242a;font:12px/1.4 "Segoe UI","Microsoft YaHei UI",sans-serif}.bom-dialog .bom-workbench *{box-sizing:border-box}.bom-dialog .bom-workbench{padding:0 12px 10px}.bom-dialog .bom-heading{display:flex;align-items:center;justify-content:space-between;height:38px}.bom-dialog .bom-heading h2{font-size:13px;margin:0}.bom-dialog .bom-heading [data-open-example]{margin-left:8px;padding:5px 10px;border:1px solid #cedae8;background:#fff}.bom-dialog .bom-local{color:#68717c;font-size:11px}.bom-dialog .bom-tabs{display:flex;border-bottom:1px solid #cbd0d5;gap:0;margin-bottom:9px}.bom-dialog .bom-tabs button,.bom-dialog .bom-filter button{font:inherit;border:0;background:transparent;color:#49535e;cursor:pointer}.bom-dialog .bom-tabs button{padding:8px 15px}.bom-dialog .bom-tabs button[aria-selected=true]{background:#fff;color:#1b5d97;box-shadow:inset 0 -2px #2874bb;font-weight:600}.bom-dialog .bom-panel[hidden]{display:none}.bom-dialog .bom-grid{display:grid;grid-template-columns:minmax(310px,45%) minmax(0,1fr);gap:9px}.bom-dialog .bom-card{background:#fff;border:1px solid #cfd4d9;min-width:0}.bom-dialog .bom-card h3{font-size:12px;margin:0;padding:9px 11px;border-bottom:1px solid #d7dbe0;background:#f4f5f6}.bom-dialog .bom-filter{display:flex;gap:1px;padding:6px 8px;background:#f7f8f9;border-bottom:1px solid #d7dbe0}.bom-dialog .bom-filter button{border:1px solid #d3d8de;padding:4px 7px}.bom-dialog .bom-filter button[aria-pressed=true]{background:#eaf3fb;color:#1b5d97}.bom-dialog .bom-list{max-height:390px;overflow:auto}.bom-dialog .bom-entry{width:100%;display:grid;grid-template-columns:minmax(0,1fr) 80px 46px;gap:7px;text-align:left;background:#fff;border:0;border-bottom:1px solid #e7e9ec;padding:8px 10px;cursor:pointer;font:inherit;color:inherit}.bom-dialog .bom-entry[aria-selected=true]{background:#e8f2fb;box-shadow:inset 2px 0 #2874bb}.bom-dialog .bom-entry strong,.bom-dialog .bom-entry small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bom-dialog .bom-entry small{color:#68717c;font-size:10px}.bom-dialog .bom-entry .bom-qty{text-align:right}.bom-dialog .bom-details{padding:11px}.bom-dialog .bom-details h4{font-size:13px;margin:0 0 4px}.bom-dialog .bom-details p{margin:4px 0;color:#58616b}.bom-dialog .bom-drawing{display:flex;align-items:center;justify-content:center;height:240px;border:1px solid #d7dbe0;background:#fff;margin:10px 0}.bom-dialog .bom-drawing svg,.bom-dialog .bom-drawing img{width:100%;height:100%;object-fit:contain}.bom-dialog .bom-notice{padding:8px;border-left:2px solid #cbd0d5;background:#f7f8f9;color:#58616b}.bom-dialog .bom-work-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.bom-dialog .bom-work-actions button{border:1px solid #b9c2cb;background:#fff;border-radius:2px;padding:5px 9px;color:#354a5c;cursor:pointer}.bom-dialog .bom-work-actions button:hover{background:#edf3f8}.bom-dialog .bom-action-status{min-height:16px;color:#356e55}.bom-dialog .bom-vip-table{border-collapse:collapse;width:100%;background:#fff}.bom-dialog .bom-vip-table th,.bom-dialog .bom-vip-table td{border:1px solid #d7dbe0;padding:8px;text-align:left}.bom-dialog .bom-vip-table th{background:#f7f8f9}.bom-dialog .bom-legacy{margin:8px 0;background:#fff;border:1px solid #cfd4d9}.bom-dialog .bom-legacy summary{cursor:pointer;padding:8px 10px;font-weight:600}.bom-dialog .bom-legacy .bom-scroll{border-top:1px solid #d7dbe0}@media(max-width:760px){.bom-dialog .bom-grid{grid-template-columns:1fr}.bom-dialog .bom-list{max-height:210px}}',
  value2 =
    ".bom-dialog .bom-board-controls{display:flex;flex-wrap:wrap;gap:7px;padding:9px 11px}.bom-dialog .bom-board-controls label{display:flex;flex-direction:column;gap:3px;font-size:11px;color:#58616b}.bom-dialog .bom-board-controls input{width:90px}.bom-dialog .bom-board-controls input,.bom-dialog .bom-board-controls select{font:inherit;border:1px solid #b9c2cb;padding:4px;background:#fff}.bom-dialog .bom-board-sheet{margin:0 11px 9px;display:flex;justify-content:center;height:270px;border:1px solid #d7dbe0;background:#fff}.bom-dialog .bom-board-sheet svg{height:100%;max-width:100%}.bom-dialog .bom-board-summary{padding:0 11px 8px;color:#58616b}.bom-dialog .bom-board-panel .bom-work-actions,.bom-dialog .bom-board-panel .bom-action-status{margin:0 11px 9px}",
  value3 =
    ".bom-dialog .bom-sheet-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:8px;margin:0 11px 9px;max-height:none;overflow:visible}.bom-dialog .bom-sheet-card{display:flex;flex-direction:column;gap:4px;min-width:0;padding:7px;border:1px solid #cbd5df;background:#fff;text-align:left;font:inherit;cursor:pointer}.bom-dialog .bom-sheet-card[aria-pressed=true]{border-color:#2874bb;box-shadow:inset 0 0 0 1px #2874bb;background:#f1f7fc}.bom-dialog .bom-sheet-card-preview{display:flex;align-items:center;justify-content:center;height:100px;overflow:hidden;background:#f7f9fa}.bom-dialog .bom-sheet-card-preview svg{height:100%;max-width:100%}.bom-dialog .bom-sheet-card strong,.bom-dialog .bom-sheet-card small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.bom-dialog .bom-sheet-card small{color:#58616b}.bom-dialog .bom-sheet-warning{display:block;color:#a45336;font-style:normal;font-size:11px}",
  value4 =
    ".bom-dialog .bom-hardware-photo{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}.bom-dialog .bom-drawing img.bom-accessory-image{width:320px;height:auto;max-height:280px;max-width:100%;object-fit:contain;filter:none}.bom-dialog .bom-drawing [data-hardware-fallback]{margin:auto}.bom-dialog .bom-hardware-photo-note{margin:12px 8px;color:#516a7b;text-align:center}",
  value5 =
    '<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none"><filter id="bom-product-linework" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feFlood flood-color="white" result="paper"/><feComposite in="SourceGraphic" in2="paper" operator="over" result="photo"/><feColorMatrix in="photo" type="saturate" values="0" result="gray"/><feGaussianBlur in="gray" stdDeviation="0.55" result="soft"/><feMorphology in="soft" operator="dilate" radius="1.35" result="light"/><feMorphology in="soft" operator="erode" radius="1.35" result="dark"/><feComposite in="dark" in2="light" operator="arithmetic" k2="1.7" k3="-1.7" k4="1" result="lines"/><feColorMatrix in="gray" type="matrix" values="0.2 0 0 0 0.8  0 0.2 0 0 0.8  0 0 0.2 0 0.8  0 0 0 0 1" result="faint"/><feBlend in="lines" in2="faint" mode="multiply"/></filter></svg>',
  value6 =
    ".bom-dialog .bom-restore-warning{margin:8px 11px;color:#a32222;background:#fff4f2;border-left-color:#a32222}.bom-dialog .bom-action-status[data-error=true]{color:#a32222;font-weight:600}.bom-dialog .bom-board-sheet{height:350px;overflow:auto;align-items:flex-start}.bom-dialog .bom-board-view-controls{display:flex;align-items:center;gap:5px;padding:5px 11px}.bom-dialog .bom-board-view-controls button{font:inherit;border:1px solid #b9c2cb;background:#fff;padding:4px 7px;cursor:pointer}.bom-dialog .bom-board-view-controls button:disabled{opacity:.45;cursor:default}.bom-dialog .bom-board-view-controls span{margin-left:auto;color:#68717c;font-size:10px}.bom-dialog .bom-placement-controls{border-top:1px solid #e7e9ec;border-bottom:1px solid #e7e9ec}.bom-dialog .bom-placement-controls select{max-width:260px}.bom-dialog .bom-coordinate-note{align-self:end;color:#68717c;font-size:10px;padding-bottom:5px}.bom-dialog .bom-actions{position:sticky;bottom:0;background:#f4f5f6;z-index:1}.bom-dialog .bom-list-head,.bom-dialog .bom-entry{display:grid;grid-template-columns:minmax(0,1fr) 42px 85px 52px;gap:7px;align-items:center}.bom-dialog .bom-list-head{padding:6px 10px;background:#f8f9fa;border-bottom:1px solid #d7dbe0;color:#58616b;font-size:10px}.bom-dialog .bom-list{max-height:450px}.bom-dialog .bom-drawing{height:350px;overflow:auto;align-items:flex-start;justify-content:center}.bom-dialog .bom-drawing img{height:auto;max-width:none;object-fit:initial}.bom-dialog .bom-page-controls{display:flex;align-items:center;gap:5px;margin:4px 0 7px}.bom-dialog .bom-page-controls button{font:inherit;border:1px solid #b9c2cb;background:#fff;padding:4px 7px;cursor:pointer}.bom-dialog .bom-page-controls button:disabled{opacity:.45;cursor:default}.bom-dialog .bom-page-controls span{margin:0 auto;color:#58616b}.bom-dialog .bom-row-details{border-top:1px solid #e7e9ec;color:#58616b;padding:5px 0}.bom-dialog .bom-row-details summary{cursor:pointer}.bom-dialog .bom-row-details p{max-height:90px;overflow:auto}.bom-dialog .bom-type{color:#58616b;font-size:10px}.bom-dialog .bom-unplaced li{margin:5px 0}.bom-dialog .bom-unplaced [data-unplaced]{display:block;padding:0;border:0;background:transparent;color:#b22626;text-align:left;text-decoration:underline;font:inherit;font-weight:600;cursor:pointer}.bom-dialog .bom-unplaced [data-unplaced]:hover{color:#8e1717}.bom-dialog .bom-unplaced li>span{display:block;color:#8e3333}";
function fn9(arg32, arg33 = {}) {
  let local40 = document.createElement("section");
  local40.className = "bom-workbench";
  let local41 = fn7(arg32),
    local42 = "all",
    local43 = 0,
    local44 = "list",
    local45 = null,
    local46 = 1,
    local47 = 1,
    local48 = true,
    local49 = {
      edgeMargin: 10,
      partGap: 15,
      groups: [],
      boardGrainOverrides: {},
      machining: {
        cutterDiameter: 6,
        dogboneRadius: 3,
        dogbone: true,
        pocketDogbone: false,
      },
    },
    local50 = null,
    local51 = [],
    local52 = "",
    local53 = "",
    local54 = false,
    local55 = 0,
    local56 = true,
    local57 = "",
    local58 = "",
    local59 = 0,
    local60 = 0,
    local61 = null,
    local62 = "",
    local63 = null,
    local64 = null,
    local65 = false,
    local66 = !arg33.boardSettingsRead,
    local67 = "",
    local68 = Promise.resolve(),
    fn52 = () => {
      if (!arg33.boardSettingsWrite || !local66 || !fn6(local49)) return;
      let local69 = {
        version: 1,
        stock: {
          edgeMargin: local49.edgeMargin,
          partGap: local49.partGap,
          machining: structuredClone(local49.machining),
          groups: local49.groups.map(({ grainAxis: arg34, ...arg35 }) =>
            arg35.materialId === "acrylic-fluted"
              ? {
                  ...structuredClone(arg35),
                  grainAxis: arg34,
                }
              : structuredClone(arg35),
          ),
        },
        view: {
          materialFilter: local57,
          thicknessFilter: local58,
          sheetZoom: local47,
          landscapeView: local48,
        },
      };
      local68 = local68
        .catch(() => {})
        .then(() => arg33.boardSettingsWrite(local69))
        .catch((arg36) => {
          ((local67 = "板材参数记忆失败：" + arg36.message), fn53());
        });
    },
    fn53 = () => {
      let local70 = local41
        .map((arg37, arg38) => ({
          ...arg37,
          index: arg38,
        }))
        .filter(
          (arg39) =>
            local42 === "all" ||
            (local42 === "metal" && fn4(arg39.row)) ||
            (local42 === "board" && fn3(arg39.row)),
        );
      local70.some((arg40) => arg40.index === local43) ||
        (local43 = local70[0]?.index ?? -1);
      let local71 = local41[local43],
        local72 = local71?.row,
        local73 = local72 && fn3(local72),
        local74 = local72 && fn4(local72),
        local75 =
          local70
            .map(
              (arg41) =>
                '<button class="bom-entry" data-row="' +
                arg41.index +
                '" aria-selected="' +
                (arg41.index === local43) +
                '"><span><strong>' +
                fn2(arg41.label) +
                " · " +
                fn2(fn1(arg41.row.name)) +
                "</strong><small>" +
                fn2(arg41.row.material) +
                " · " +
                fn2(arg41.row.status || arg41.row.note) +
                '</small></span><span class="bom-type">' +
                (fn4(arg41.row) ? "型材" : fn3(arg41.row) ? "板件" : "五金") +
                "</span><span>" +
                fn2(
                  arg41.row.lengthMm
                    ? arg41.row.lengthMm + " mm"
                    : arg41.row.areaMm2
                      ? Number((arg41.row.areaMm2 / 1000000).toFixed(3)) + " m²"
                      : "—",
                ) +
                '</span><span class="bom-qty">' +
                arg41.quantity +
                " " +
                fn2(arg41.row.unit) +
                "</span></button>",
            )
            .join("") || '<p class="bom-notice">当前工程没有此类构件。</p>',
        local76 = local72?.lengthMm
          ? local72.lengthMm + " mm"
          : local71?.member?.size?.join(" × ") || "尺寸见详细清单",
        local77 = "",
        local78 = null;
      if (local72) {
        try {
          let local85 = arg33.drawing?.(local71, local45);
          local85 && typeof local85 == "object"
            ? ((local78 = local85),
              (local45 = local85.index),
              (local77 =
                '<img alt="所选型材加工图第 ' +
                (local85.index + 1) +
                ' 页" style="width:' +
                local46 * 100 +
                '%;height:auto;max-width:none" src="' +
                local85.src +
                '">'))
            : (local77 = local85 || "");
        } catch (local86) {
          local77 = '<p class="bom-notice">' + fn2(local86.message) + "</p>";
        }
        local77 ||
          (local77 =
            '<p class="bom-notice">' +
            fn2(local76) +
            " · 当前行只有物料信息，尚无可核实的单件图纸。</p>");
      }
      let local79 = local78
          ? '<div class="bom-page-controls"><button data-page="-1" ' +
            (local78.index === 0 ? "disabled" : "") +
            ">上一页</button><span>第 " +
            (local78.index + 1) +
            " / " +
            local78.count +
            ' 页</span><button data-page="1" ' +
            (local78.index === local78.count - 1 ? "disabled" : "") +
            '>下一页</button><button data-zoom="-1" ' +
            (local46 <= 1 ? "disabled" : "") +
            '>缩小</button><button data-zoom="1" ' +
            (local46 >= 2 ? "disabled" : "") +
            '>放大</button><button data-action="metal-preview">查看完整图纸</button></div>'
          : "",
        local80 =
          local74 && local71.member && local78
            ? '<button data-action="metal-pdf">单根铝型材加工图 PDF</button>'
            : "",
        local81 = local74
          ? '<button data-action="metal-all-pdf">全部铝型材加工图 PDF</button>'
          : "",
        local82 =
          local73 && local71.member
            ? '<button data-board-single>单板排版</button><button data-action="board-dxf">导出单件 DXF</button><small>单件只校验本板；加工轮廓由当前参数准备，整板需全部通过预检。</small>'
            : "",
        local83 =
          '<div class="bom-work-actions">' +
          (local44 === "board"
            ? '<button data-action="board-preflight">整板预检</button><button data-action="board-sheet">导出整板 DXF</button>'
            : local80 + local81 + local82) +
          '</div><p class="bom-action-status" role="status"></p>';
      ((local40.innerHTML =
        '<div class="bom-heading"><h2>图纸与物料工作台</h2><button type="button" data-open-example>安装示例 3D</button></div><nav class="bom-tabs" aria-label="工作台页面"><button data-tab="list" aria-selected="' +
        (local44 === "list") +
        '">清单与图纸</button><button data-tab="board" aria-selected="' +
        (local44 === "board") +
        '">板材 CAD</button></nav><div class="bom-panel"><div class="bom-grid"><div class="bom-card"><h3>实际工程构件 · ' +
        local70.length +
        ' 行</h3><div class="bom-filter"><button data-filter="all" aria-pressed="' +
        (local42 === "all") +
        '">全部</button><button data-filter="metal" aria-pressed="' +
        (local42 === "metal") +
        '">型材</button><button data-filter="board" aria-pressed="' +
        (local42 === "board") +
        '">板件</button>' +
        (local42 === "metal"
          ? ""
          : "<button data-export-cad>导出全部板件 DXF（" +
            local70.filter((arg42) => fn3(arg42.row)).length +
            " 件；生产/参考分目录）</button>") +
        '</div><div class="bom-list-head"><span>编号 / 名称</span><span>类别</span><span>尺寸</span><span>数量</span></div><div class="bom-list">' +
        local75 +
        '</div></div><div class="bom-card"><h3>' +
        (local44 === "board" ? "板材 CAD" : "构件图纸预览") +
        '</h3><div class="bom-details">' +
        (local72
          ? "<h4>" +
            fn2(local71.label) +
            " · " +
            fn2(fn1(local72.name)) +
            "</h4><p>" +
            fn2(local72.material) +
            " · 数量 " +
            local71.quantity +
            " " +
            fn2(local72.unit) +
            '</p><div class="bom-drawing">' +
            local77 +
            "</div>" +
            local79 +
            '<details class="bom-row-details"><summary>加工与关联说明</summary><p>' +
            fn2(local72.note) +
            "</p></details>" +
            local83
          : "<p>请选择一行实际工程构件。</p>") +
        "</div></div></div></div>"),
        local40.insertAdjacentHTML("afterbegin", value5));
      let local84 = local40.querySelector("[data-hardware-image]");
      if (local84) {
        let fn54 = () => {
          local84.naturalWidth &&
            ((local84.hidden = false),
            local84.parentElement
              .querySelector("[data-hardware-fallback]")
              ?.remove());
        };
        ((local84.onload = fn54),
          (local84.onerror = () => {
            local84.hidden = true;
          }),
          local84.complete && fn54());
      }
      if (local44 === "board" && !local66)
        local40.querySelector(".bom-panel").innerHTML =
          '<p class="bom-notice">正在读取上次的板材参数…</p>';
      else {
        if (local44 === "board") {
          local65 ||
            ((local65 = true),
            Promise.resolve()
              .then(() => arg33.camProfileRead?.())
              .then((arg43) => {
                ((local64 = arg43 || null), fn53());
              })
              .catch(() => {
                ((local64 = null), fn53());
              }));
          let local87 = [];
          try {
            local87 = arg33.boardGroups(local61);
          } catch (local106) {
            local52 = local106.message;
          }
          if (!local52)
            try {
              local49.groups = fn5(local49.groups, local87);
            } catch (local107) {
              local52 = local107.message;
            }
          if (!local50 && !local52 && !local54) {
            let local108 = ++local55,
              local109 = local61,
              local110 = structuredClone(local49),
              local111 = local56;
            ((local54 = true),
              Promise.resolve()
                .then(() =>
                  local109
                    ? arg33.boardLayoutSingle(local109, local110)
                    : arg33.boardLayout(local110, local111),
                )
                .then((arg44) => {
                  if (local108 !== local55) return;
                  if (!arg44?.layout?.sheets || !arg44.layout.settings)
                    throw Error("排版准备结果无效");
                  ((local50 = arg44.layout),
                    (local51 = arg44.pendingMaterials || []),
                    (local53 = arg44.reason || ""));
                  let local112 = local50.settings.groups || [],
                    local113 = local49.groups.filter(
                      (arg45) =>
                        !local112.some(
                          (arg46) =>
                            arg46.materialId === arg45.materialId &&
                            arg46.thickness === arg45.thickness,
                        ),
                    );
                  ((local49 = {
                    ...local50.settings,
                    groups: [...local113, ...local112],
                    machining: local50.settings.machining || local49.machining,
                  }),
                    (local56 = false),
                    (local54 = false),
                    fn53());
                })
                .catch((arg47) => {
                  local108 === local55 &&
                    ((local54 = false), (local52 = arg47.message), fn53());
                }));
          }
          let local88 = local50?.sheets || [],
            local89 = new Map(
              local87
                .flatMap((arg48) => arg48.boards || [])
                .map((arg49) => [arg49.id, arg49.name]),
            ),
            local90 = [
              ...new Map(
                local87.map((arg50) => [arg50.materialId, arg50.material]),
              ).entries(),
            ],
            local91 = (local50?.unplaced || [])
              .map((arg51, arg52) => {
                let local114 = arg51.board || {},
                  local115 = local41.find(
                    (arg53) => arg53.member?.id === arg51.id,
                  ),
                  local116 = local114.partNumber || local115?.label || arg51.id,
                  local117 = fn1(
                    local114.name || local89.get(arg51.id) || arg51.id,
                  ),
                  local118 = local114.bounds,
                  local119 =
                    local118 &&
                    [local118.width, local118.height, local114.thickness].every(
                      Number.isFinite,
                    )
                      ? local118.width +
                        " × " +
                        local118.height +
                        " × " +
                        local114.thickness +
                        " mm"
                      : "尺寸待核实";
                return (
                  '<li><button type="button" data-unplaced="' +
                  arg52 +
                  '" title="定位板件 ' +
                  fn2(arg51.id) +
                  '">' +
                  fn2(local116) +
                  " · " +
                  fn2(local117) +
                  " · " +
                  fn2(local119) +
                  "</button><span>" +
                  fn2(fn1(arg51.reason.replaceAll(arg51.id, local117))) +
                  "</span></li>"
                );
              })
              .join("");
          local57 &&
            !local90.some(([arg54]) => arg54 === local57) &&
            (local57 = "");
          let local92 = [
            ...new Set(
              local49.groups
                .filter((arg55) => !local57 || arg55.materialId === local57)
                .map((arg56) => arg56.thickness),
            ),
          ];
          local58 && !local92.includes(Number(local58)) && (local58 = "");
          let local93 = local88
            .map((arg57, arg58) => ({
              sheet: arg57,
              index: arg58,
            }))
            .filter(
              ({ sheet: arg59 }) =>
                (!local57 || arg59.materialId === local57) &&
                (!local58 || arg59.thickness === Number(local58)),
            );
          local93.some(({ index: arg60 }) => arg60 === local59) ||
            (local59 = local93[0]?.index ?? 0);
          let local94 = local93.find(
              ({ index: arg61 }) => arg61 === local59,
            )?.sheet,
            local95 =
              local49.groups.find(
                (arg62) =>
                  arg62.materialId === (local94?.materialId || local57) &&
                  arg62.thickness === (local94?.thickness || Number(local58)),
              ) ||
              local49.groups.find(
                (arg63) =>
                  (!local57 || arg63.materialId === local57) &&
                  (!local58 || arg63.thickness === Number(local58)),
              );
          local94?.placements[local60] || (local60 = 0);
          let local96 = local94?.placements[local60],
            local97 =
              '<div class="bom-sheet-gallery" aria-label="全部已排原片">' +
              (local93
                .map(
                  ({ sheet: arg64, index: arg65 }) =>
                    '<button type="button" class="bom-sheet-card" data-sheet-card="' +
                    arg65 +
                    '" aria-pressed="' +
                    (arg65 === local59) +
                    '"><span class="bom-sheet-card-preview">' +
                    fn8(arg64, {
                      landscape: false,
                    }) +
                    "</span><strong>" +
                    fn2(fn1(arg64.material)) +
                    " · " +
                    arg64.thickness +
                    " mm</strong><small>" +
                    fn2(arg64.id) +
                    " · " +
                    arg64.width +
                    " × " +
                    arg64.height +
                    " mm · " +
                    arg64.placements.length +
                    " 块</small>" +
                    (arg64.placements.some(
                      (arg66) => arg66.board.missingFastenerHoles,
                    )
                      ? '<em class="bom-sheet-warning">固定件板孔未核实 · 仅轮廓排版</em>'
                      : "") +
                    "</button>",
                )
                .join("") ||
                '<p class="bom-notice">' +
                  (local54
                    ? "正在准备全部板件加工轮廓与原片排版…"
                    : "当前筛选没有已排原片；未排件仍列在下方。") +
                  "</p>") +
              "</div>",
            local98 =
              '<div class="bom-card bom-board-panel"><h3>' +
              (local61
                ? "单板排样 · " + fn2(fn1(local62))
                : "整板排样 · 实际板件与原片") +
              "</h3>" +
              (local61
                ? '<div class="bom-board-controls"><button type="button" data-single-clear>返回全部板件排版</button><span>单板排版只导出本板原片，不覆盖全工程排版。</span></div>'
                : "") +
              '<div class="bom-board-controls"><label>材质<select data-material><option value="">全部材质</option>' +
              local90
                .map(
                  ([arg67, arg68]) =>
                    '<option value="' +
                    fn2(arg67) +
                    '"' +
                    (arg67 === local57 ? " selected" : "") +
                    ">" +
                    fn2(arg68) +
                    "</option>",
                )
                .join("") +
              '</select></label><label>厚度 mm<select data-thickness><option value="">全部厚度</option>' +
              local92
                .map(
                  (arg69) =>
                    '<option value="' +
                    arg69 +
                    '"' +
                    (arg69 === Number(local58) ? " selected" : "") +
                    ">" +
                    arg69 +
                    "</option>",
                )
                .join("") +
              '</select></label><label>边距 mm<input data-stock="edgeMargin" type="number" min="0" value="' +
              local49.edgeMargin +
              '"></label><label>件间距 mm<input data-stock="partGap" type="number" min="0" value="' +
              local49.partGap +
              '"></label><label>刀径 mm<input data-machining="cutterDiameter" type="number" min="0.1" step="0.1" value="' +
              local49.machining.cutterDiameter +
              '"></label><label>小耳朵半径 mm<input data-machining="dogboneRadius" type="number" min="0.1" step="0.1" value="' +
              local49.machining.dogboneRadius +
              '"></label><label>轮廓小耳朵<input data-machining="dogbone" type="checkbox" ' +
              (local49.machining.dogbone ? "checked" : "") +
              '></label><label>盲槽清角<input data-machining="pocketDogbone" type="checkbox" ' +
              (local49.machining.pocketDogbone ? "checked" : "") +
              '></label></div><div class="bom-stock-list"><strong>本组原片尺寸</strong>' +
              (local95?.stocks || [])
                .map(
                  (arg70, arg71) =>
                    '<div class="bom-stock-size"><label>宽 mm<input data-stock-width="' +
                    arg71 +
                    '" type="number" min="1" value="' +
                    arg70.width +
                    '"></label><label>高 mm<input data-stock-height="' +
                    arg71 +
                    '" type="number" min="1" value="' +
                    arg70.height +
                    '"></label><button type="button" data-stock-remove="' +
                    arg71 +
                    '" ' +
                    (local95.stocks.length === 1 ? "disabled" : "") +
                    ">移除</button></div>",
                )
                .join("") +
              '<button type="button" data-stock-add>添加原片尺寸</button></div>' +
              local97 +
              '<div class="bom-board-controls"><label>当前原片<select data-sheet>' +
              local93
                .map(
                  ({ sheet: arg72, index: arg73 }) =>
                    '<option value="' +
                    arg73 +
                    '"' +
                    (arg73 === local59 ? " selected" : "") +
                    ">" +
                    fn2(arg72.id) +
                    " · " +
                    arg72.placements.length +
                    " 块</option>",
                )
                .join("") +
              "</select></label></div>" +
              (local53
                ? '<p class="bom-notice bom-restore-warning">' +
                  fn2(local53) +
                  " 已重新计算排版，请核对后保存。</p>"
                : "") +
              (local51.length
                ? '<div class="bom-notice bom-unplaced" role="status"><strong>待指定板材材质 ' +
                  local51.length +
                  " 块</strong><ul>" +
                  local51
                    .map(
                      (arg74) =>
                        "<li>" +
                        fn2(fn1(arg74.name || arg74.id)) +
                        " · 待指定板材材质；选中板件后在右栏贴海洋板、玻璃等实际材质</li>",
                    )
                    .join("") +
                  "</ul><span>这些板件尚未进入原片与 DXF；已赋材板件可继续排版。</span></div>"
                : "") +
              (local50?.unplaced?.length
                ? '<div class="bom-notice bom-unplaced" role="status"><strong>未排板件 ' +
                  local50.unplaced.length +
                  " 块</strong><ul>" +
                  local91 +
                  "</ul><span>可继续导出已排原片；未排件不包含在整板 DXF 中。</span></div>"
                : "") +
              (local52
                ? '<p class="bom-notice">' + fn2(local52) + "</p>"
                : local94
                  ? '<div class="bom-board-view-controls"><button data-sheet-fit>适合窗口</button><button data-sheet-zoom="1" ' +
                    (local47 >= 3 ? "disabled" : "") +
                    '>放大</button><button data-sheet-zoom="-1" ' +
                    (local47 <= 1 ? "disabled" : "") +
                    ">缩小</button><span>" +
                    (local48 && local94.height > local94.width
                      ? "横向查看原片，X/Y 坐标不变"
                      : "按原片方向查看") +
                    '</span></div><div class="bom-board-sheet">' +
                    fn8(local94, {
                      landscape: local48 && local94.height > local94.width,
                      zoom: local47,
                    }) +
                    '</div><div class="bom-board-controls bom-placement-controls"><label>调整板件<select data-placement>' +
                    local94.placements
                      .map(
                        ({ board: arg75 }, arg76) =>
                          '<option value="' +
                          arg76 +
                          '"' +
                          (arg76 === local60 ? " selected" : "") +
                          ">" +
                          fn2(fn1(arg75.name || arg75.id)) +
                          "</option>",
                      )
                      .join("") +
                    '</select></label><label>X mm<input data-pose="x" type="number" step="0.1" value="' +
                    local96.x +
                    '"></label><label>Y mm<input data-pose="y" type="number" step="0.1" value="' +
                    local96.y +
                    '"></label><label>旋转<select data-pose="rotation">' +
                    [0, 90, 180, 270]
                      .map(
                        (arg77) =>
                          '<option value="' +
                          arg77 +
                          '"' +
                          (arg77 === local96.rotation ? " selected" : "") +
                          ">" +
                          arg77 +
                          "°</option>",
                      )
                      .join("") +
                    '</select></label><span class="bom-coordinate-note">原点位于原片左下角；移动或旋转即重新校验边距、间距与纹向。</span></div><p class="bom-board-summary">' +
                    fn2(fn1(local94.material)) +
                    " · " +
                    local94.thickness +
                    " mm · " +
                    local94.width +
                    " × " +
                    local94.height +
                    " mm · " +
                    local94.placements.length +
                    " 块；原片纹向 " +
                    (local94.grainAxis === "x"
                      ? "沿宽"
                      : local94.grainAxis === "y"
                        ? "沿长"
                        : "未指定") +
                    "；边距 " +
                    local49.edgeMargin +
                    " mm，件间距 " +
                    local49.partGap +
                    " mm。排样与导出使用同一预检结果；" +
                    (local94.placements.some(
                      (arg78) => arg78.board.missingFastenerHoles,
                    )
                      ? "固定件板孔未核实，DXF 仅含已核实轮廓；NC 已阻断。"
                      : "DXF 与当前加工预览一致；NC 按已选机床配置和刀具生成，仍需实机校核。") +
                    "</p>"
                  : '<p class="bom-notice">本组没有已排原片；请查看未排板件或调整原片尺寸。</p>') +
              '<div class="bom-work-actions"><button data-action="board-save" ' +
              (local61 ? 'disabled title="单板预览不覆盖全工程排版"' : "") +
              '>保存排版</button><button data-action="board-preflight" ' +
              (local54 ? "disabled" : "") +
              '>整板预检</button><button data-action="board-sheet" ' +
              (local94 ? "" : "disabled") +
              ">导出当前原片 " +
              (local94?.placements.some(
                (arg79) => arg79.board.missingFastenerHoles,
              )
                ? "轮廓 DXF（未含固定件孔）"
                : "DXF") +
              '</button><button data-action="board-batch" ' +
              (local88.length ? "" : "disabled") +
              '>导出已排原片 DXF</button><button type="button" data-cam-import>导入机床配置 JSON</button><button data-action="board-nc" ' +
              (local88.some((arg80) =>
                ["marine-plywood", "wood-oak"].includes(arg80.materialId),
              ) && local64
                ? ""
                : 'disabled title="先导入机床配置并完成木板排版"') +
              '>导出木板 NC</button><span class="bom-cam-profile">' +
              (local64 ? fn2(local64.name) : "未导入机床配置；NC 不可导出") +
              '</span><small>NC 仅含海洋板和橡木板；玻璃、亚克力不送机床。</small></div><p class="bom-action-status" role="status"></p></div>',
            local99 = local87.flatMap((arg81) => arg81.boards || []),
            local100 =
              local99.find((arg82) => arg82.id === local63) || local99[0];
          local63 = local100?.id || null;
          let local101 =
              local49.boardGrainOverrides?.[local63] ??
              local100?.grainAxis ??
              "",
            local102 = local95?.materialId === "acrylic-fluted",
            local103 =
              '<div class="bom-board-controls"><label>本组原片' +
              (local102 ? "直纹" : "木纹") +
              "<select data-stock-grain>" +
              (local102
                ? ""
                : '<option value="" ' +
                  (local95?.grainAxis === void 0 ? "selected" : "") +
                  ">跟随板件（旧工程）</option>") +
              '<option value="x" ' +
              (local95?.grainAxis === "x" ? "selected" : "") +
              '>沿原片 X（宽，横纹）</option><option value="y" ' +
              (local95?.grainAxis === "y" ? "selected" : "") +
              ">沿原片 Y（长，竖纹）</option>" +
              (local102
                ? ""
                : '<option value="none" ' +
                  (local95?.grainAxis === "none" ? "selected" : "") +
                  ">无方向</option>") +
              "</select></label><label>指定板件<select data-grain-board>" +
              local99
                .map(
                  (arg83) =>
                    '<option value="' +
                    fn2(arg83.id) +
                    '" ' +
                    (arg83.id === local63 ? "selected" : "") +
                    ">" +
                    fn2(fn1(arg83.name || arg83.id)) +
                    "</option>",
                )
                .join("") +
              "</select></label><label>该板件" +
              (local102 ? "直纹" : "木纹") +
              "<select data-board-grain " +
              (local102 ? 'disabled title="直纹方向由材质确定"' : "") +
              ">" +
              (local102
                ? ""
                : '<option value="" ' +
                  (local101 === "" ? "selected" : "") +
                  '>未指定（可转90°）</option><option value="none" ' +
                  (local101 === "none" ? "selected" : "") +
                  ">明确无方向</option>") +
              '<option value="x" ' +
              (local101 === "x" ? "selected" : "") +
              '>沿板件 X（横纹）</option><option value="y" ' +
              (local101 === "y" ? "selected" : "") +
              ">沿板件 Y（竖纹）</option></select></label><span>" +
              (local102
                ? "直纹按板件局部 X/Y 判定；原片 X 是宽边、Y 是长边，横向查看仅旋转画面。设置会记忆，排版另需保存到工程。"
                : "木纹按排版后方向与原片核对；设置仅随本工程排版保存。") +
              "</span></div>";
          ((local40.querySelector(".bom-panel").innerHTML = local98
            .replace(
              '<div class="bom-stock-list">',
              local103 + '<div class="bom-stock-list">',
            )
            .replace(
              '<button data-action="board-save"',
              '<button type="button" data-board-recalculate ' +
                (local61 || local54 ? "disabled" : "") +
                ' title="重新计算预览；保存排版后才覆盖工程">重新排版</button><button data-action="board-save"',
            )),
            local67 &&
              local40
                .querySelector(".bom-board-panel")
                .insertAdjacentHTML(
                  "afterbegin",
                  '<p class="bom-notice bom-restore-warning">' +
                    fn2(local67) +
                    "</p>",
                ),
            local54 &&
              local40
                .querySelectorAll(".bom-board-panel [data-action]")
                .forEach((arg84) => (arg84.disabled = true)),
            local40.querySelectorAll("[data-unplaced]").forEach(
              (arg85) =>
                (arg85.onclick = async () => {
                  try {
                    await arg33.focusUnplaced?.(
                      local50.unplaced[Number(arg85.dataset.unplaced)],
                    );
                  } catch (local120) {
                    let local121 = local40.querySelector(".bom-action-status");
                    ((local121.textContent = local120.message),
                      (local121.dataset.error = "true"));
                  }
                }),
            ),
            local40
              .querySelector("[data-cam-import]")
              ?.addEventListener("click", async (arg86) => {
                let local122 = arg86.currentTarget;
                local122.disabled = true;
                try {
                  let local123 = await arg33.camProfileImport?.();
                  if (local123) {
                    ((local64 = local123), (local65 = true), fn53());
                    let local124 = local40.querySelector(".bom-action-status");
                    local124 &&
                      (local124.textContent =
                        "已导入机床配置：" +
                        local123.name +
                        "。NC 生成仍需实机校核。");
                  }
                } catch (local125) {
                  let local126 = local40.querySelector(".bom-action-status");
                  local126 &&
                    ((local126.textContent = local125.message),
                    (local126.dataset.error = "true"));
                } finally {
                  local122.isConnected && (local122.disabled = false);
                }
              }),
            local40
              .querySelector("[data-single-clear]")
              ?.addEventListener("click", () => {
                (local55++,
                  (local54 = false),
                  (local61 = null),
                  (local62 = ""),
                  (local50 = null),
                  (local52 = ""),
                  (local56 = true),
                  fn53());
              }));
          let fn55 = () => {
            (local55++,
              (local54 = false),
              (local50 = null),
              (local52 = ""),
              (local53 = ""),
              fn53());
          };
          local40
            .querySelector("[data-board-recalculate]")
            ?.addEventListener("click", () => {
              local61 || local54 || ((local56 = false), fn55());
            });
          let fn56 = (arg87) => {
            let local127 = structuredClone(local49);
            if ((arg87(local127), !fn6(local127))) {
              ((local67 =
                "板材参数无效；原片宽高必须大于两倍边距，小耳朵半径不能小于刀径一半"),
                fn53());
              return;
            }
            ((local49 = local127),
              (local56 = false),
              (local67 = ""),
              fn52(),
              fn55());
          };
          ((local40.querySelector("[data-stock-grain]").onchange = (arg88) => {
            if (!local95) return;
            let local128 = arg88.target.value;
            fn56((arg89) => {
              let local129 = arg89.groups.find(
                (arg90) =>
                  arg90.materialId === local95.materialId &&
                  arg90.thickness === local95.thickness,
              );
              local128
                ? (local129.grainAxis = local128)
                : delete local129.grainAxis;
            });
          }),
            (local40.querySelector("[data-grain-board]").onchange = (arg91) => {
              ((local63 = arg91.target.value), fn53());
            }),
            (local40.querySelector("[data-board-grain]").onchange = (arg92) => {
              local63 &&
                ((local49 = structuredClone(local49)),
                arg92.target.value
                  ? (local49.boardGrainOverrides[local63] = arg92.target.value)
                  : delete local49.boardGrainOverrides[local63],
                fn55());
            }));
          let fn57 = (arg93) =>
            arg93.groups.find(
              (arg94) =>
                arg94.materialId === local95.materialId &&
                arg94.thickness === local95.thickness,
            );
          (local40.querySelectorAll("[data-stock]").forEach(
            (arg95) =>
              (arg95.onchange = () =>
                fn56((arg96) => {
                  arg96[arg95.dataset.stock] = Number(arg95.value);
                })),
          ),
            local40.querySelectorAll("[data-machining]").forEach(
              (arg97) =>
                (arg97.onchange = () =>
                  fn56((arg98) => {
                    arg98.machining[arg97.dataset.machining] =
                      arg97.type === "checkbox"
                        ? arg97.checked
                        : Number(arg97.value);
                  })),
            ),
            local40
              .querySelectorAll("[data-stock-width],[data-stock-height]")
              .forEach(
                (arg99) =>
                  (arg99.onchange = () => {
                    local95 &&
                      fn56((arg100) => {
                        let local130 = Number(
                            arg99.dataset.stockWidth ??
                              arg99.dataset.stockHeight,
                          ),
                          local131 = arg99.hasAttribute("data-stock-width")
                            ? "width"
                            : "height";
                        fn57(arg100).stocks[local130][local131] = Number(
                          arg99.value,
                        );
                      });
                  }),
              ),
            (local40.querySelector("[data-stock-add]").onclick = () => {
              local95 &&
                fn56((arg101) =>
                  fn57(arg101).stocks.push({
                    width: 1220,
                    height: 2440,
                  }),
                );
            }),
            local40.querySelectorAll("[data-stock-remove]").forEach(
              (arg102) =>
                (arg102.onclick = () => {
                  local95.stocks.length > 1 &&
                    fn56((arg103) =>
                      fn57(arg103).stocks.splice(
                        Number(arg102.dataset.stockRemove),
                        1,
                      ),
                    );
                }),
            ),
            (local40.querySelector("[data-material]").onchange = (arg104) => {
              ((local57 = arg104.target.value), (local58 = ""), fn52(), fn53());
            }),
            (local40.querySelector("[data-thickness]").onchange = (arg105) => {
              ((local58 = arg105.target.value), fn52(), fn53());
            }),
            (local40.querySelector("[data-sheet]").onchange = (arg106) => {
              ((local59 = Number(arg106.target.value)), (local60 = 0), fn53());
            }),
            local40.querySelectorAll("[data-sheet-card]").forEach(
              (arg107) =>
                (arg107.onclick = () => {
                  ((local59 = Number(arg107.dataset.sheetCard)),
                    (local60 = 0),
                    (local47 = 1),
                    fn53());
                }),
            ));
          let local104 = local40.querySelector("[data-sheet-fit]");
          (local104 &&
            (local104.onclick = () => {
              ((local47 = 1), fn52(), fn53());
            }),
            local40.querySelectorAll("[data-sheet-zoom]").forEach(
              (arg108) =>
                (arg108.onclick = () => {
                  ((local47 = Math.max(
                    1,
                    Math.min(
                      3,
                      local47 + Number(arg108.dataset.sheetZoom) * 0.5,
                    ),
                  )),
                    fn52(),
                    fn53());
                }),
            ));
          let local105 = local40.querySelector("[data-placement]");
          (local105 &&
            (local105.onchange = (arg109) => {
              ((local60 = Number(arg109.target.value)), fn53());
            }),
            local40.querySelectorAll("[data-pose]").forEach(
              (arg110) =>
                (arg110.onchange = () => {
                  let local132 = Object.fromEntries(
                    [...local40.querySelectorAll("[data-pose]")].map(
                      (arg111) => [arg111.dataset.pose, Number(arg111.value)],
                    ),
                  );
                  try {
                    ((local50 = arg33.boardMove(
                      local50,
                      local59,
                      local60,
                      local132,
                    )),
                      fn53(),
                      (local40.querySelector(".bom-action-status").textContent =
                        "板件位置已校验并更新；预览与 DXF 使用同一排样。"));
                  } catch (local133) {
                    let local134 =
                        local50?.sheets[local59]?.placements[local60]?.board,
                      local135 = local134
                        ? local133.message.replace(
                            local134.id,
                            local134.name +
                              "（" +
                              local50.sheets[local59].id +
                              " 第 " +
                              (local60 + 1) +
                              " 件）",
                          )
                        : local133.message;
                    fn53();
                    let local136 = local40.querySelector(".bom-action-status");
                    ((local136.textContent = local135),
                      (local136.dataset.error = "true"));
                  }
                }),
            ));
        }
      }
      (local40.querySelectorAll("[data-tab]").forEach(
        (arg112) =>
          (arg112.onclick = () => {
            ((local44 = arg112.dataset.tab),
              local44 === "board"
                ? (local42 = "board")
                : local44 === "list" && (local42 = "all"),
              fn53());
          }),
      ),
        local40
          .querySelector("[data-open-example]")
          ?.addEventListener("click", () => arg33.openExample?.()),
        local40.querySelectorAll("[data-filter]").forEach(
          (arg113) =>
            (arg113.onclick = () => {
              ((local42 = arg113.dataset.filter), fn53());
            }),
        ),
        local40
          .querySelector("[data-export-cad]")
          ?.addEventListener("click", async (arg114) => {
            let local137 = arg114.currentTarget,
              local138 = local40.querySelector(".bom-action-status");
            try {
              ((local137.disabled = true),
                (local138.textContent = "正在生成当前范围的逐件 DXF…"),
                delete local138.dataset.error,
                (local138.textContent = await arg33.exportCadBatch("board")));
            } catch (local139) {
              ((local138.textContent = local139.message),
                (local138.dataset.error = "true"));
            } finally {
              local137.disabled = false;
            }
          }),
        local40
          .querySelector("[data-board-single]")
          ?.addEventListener("click", () => {
            local71?.member &&
              (local55++,
              (local54 = false),
              (local61 = local71.member.id),
              (local62 = local71.label + " · " + local71.row.name),
              (local50 = null),
              (local52 = ""),
              (local53 = ""),
              (local57 = ""),
              (local58 = ""),
              (local56 = false),
              (local44 = "board"),
              (local42 = "board"),
              fn53());
          }),
        local40.querySelectorAll("[data-row]").forEach(
          (arg115) =>
            (arg115.onclick = () => {
              ((local43 = Number(arg115.dataset.row)),
                (local45 = null),
                (local46 = 1),
                fn53());
            }),
        ),
        local40.querySelectorAll("[data-page]").forEach(
          (arg116) =>
            (arg116.onclick = () => {
              ((local45 += Number(arg116.dataset.page)), fn53());
            }),
        ),
        local40.querySelectorAll("[data-zoom]").forEach(
          (arg117) =>
            (arg117.onclick = () => {
              ((local46 = Math.max(
                1,
                Math.min(2, local46 + Number(arg117.dataset.zoom) * 0.5),
              )),
                fn53());
            }),
        ),
        local40.querySelectorAll("[data-action]").forEach(
          (arg118) =>
            (arg118.onclick = async () => {
              let local140 = local40.querySelector(".bom-action-status");
              try {
                if (
                  ((arg118.disabled = true),
                  (local140.textContent = "处理中…"),
                  delete local140.dataset.error,
                  local44 === "board" && local54)
                )
                  throw Error("加工排版准备中，请稍候");
                if (local44 === "board" && local52) throw Error(local52);
                local140.textContent =
                  (await arg33[arg118.dataset.action]?.(
                    local71,
                    local50,
                    local59,
                  )) || "已完成";
              } catch (local141) {
                ((local140.textContent = local141.message),
                  (local140.dataset.error = "true"));
              } finally {
                arg118.disabled = false;
              }
            }),
        ));
    };
  return (
    (local40.update = (arg119) => {
      (local55++,
        (local54 = false),
        (local50 = null),
        (local41 = fn7(arg119)),
        fn53());
    }),
    arg33.boardSettingsRead &&
      Promise.resolve()
        .then(() => arg33.boardSettingsRead())
        .then((arg120) => {
          if (arg120) {
            if (arg120.version !== 1 || !fn6(arg120.stock))
              throw Error("已保存板材参数无效");
            local49 = {
              ...local49,
              ...structuredClone(arg120.stock),
              groups: arg120.stock.groups.map(
                ({ grainAxis: arg121, ...arg122 }) =>
                  arg122.materialId === "acrylic-fluted"
                    ? {
                        ...structuredClone(arg122),
                        grainAxis: arg121,
                      }
                    : structuredClone(arg122),
              ),
              boardGrainOverrides: {},
            };
            let local142 = arg120.view || {};
            (typeof local142.materialFilter == "string" &&
              (local57 = local142.materialFilter),
              typeof local142.thicknessFilter == "string" &&
                (local58 = local142.thicknessFilter),
              Number.isFinite(local142.sheetZoom) &&
                local142.sheetZoom >= 1 &&
                local142.sheetZoom <= 3 &&
                (local47 = local142.sheetZoom),
              typeof local142.landscapeView == "boolean" &&
                (local48 = local142.landscapeView));
          }
        })
        .catch((arg123) => {
          local67 = "板材参数记忆读取失败：" + arg123.message;
        })
        .finally(() => {
          ((local66 = true), fn53());
        }),
    fn53(),
    local40
  );
}
import { zipSync as fflate_zipSync, strToU8 as fflate_strToU8 } from "fflate";
var fn10 = (arg124) =>
  !["line", "curve", "guide", "dimension"].includes(arg124.type);
function fn11(arg125) {
  let local143 = JSON.stringify([
      arg125.entities,
      arg125.connections,
      arg125.assemblyNodes,
      arg125.definitions,
      arg125.materials,
    ]),
    local144 = 2166136261;
  for (let local145 = 0; local145 < local143.length; local145++)
    local144 = Math.imul(local144 ^ local143.charCodeAt(local145), 16777619);
  return "2:" + (local144 >>> 0).toString(16) + ":" + local143.length;
}
function fn12(arg126, arg127 = []) {
  let local146 = new Map(arg126.map((arg128) => [arg128.id, arg128]));
  if (
    arg127.length &&
    (arg127.length !== arg126.length ||
      new Set(arg127).size !== arg126.length ||
      arg127.some((arg129) => !local146.has(arg129)))
  )
    throw Error("保存的步骤顺序与当前工程不符");
  let local147 = arg127.length ? [...arg127] : [],
    local148 = new Set(arg126.map((arg130) => arg130.id));
  if (!arg127.length)
    for (; local148.size;) {
      let local150 = arg126.find(
        (arg131) =>
          local148.has(arg131.id) &&
          arg131.dependsOn.every((arg132) => !local148.has(arg132)),
      );
      if (!local150) throw Error("安装步骤前置关系形成循环");
      (local147.push(local150.id), local148.delete(local150.id));
    }
  let local149 = new Map(local147.map((arg133, arg134) => [arg133, arg134]));
  for (let local151 of arg126)
    for (let local152 of local151.dependsOn)
      if (
        !local146.has(local152) ||
        local149.get(local152) >= local149.get(local151.id)
      )
        throw Error("安装步骤顺序违反前置关系：" + local151.title);
  return local147.map((arg135) => local146.get(arg135));
}
function fn13(
  arg136,
  { recipes: arg137, settings: arg138 = arg136.assemblyManual } = {},
) {
  let local153 = profileCatalog_computeProfileCatalogBom(arg136, {
      recipes: arg137,
    }),
    local154 = arg136.entities.filter(fn10),
    local155 = new Map(local154.map((arg139) => [arg139.id, arg139])),
    local156 = arg136.connections || [],
    local157 = [],
    local158 = new Map(),
    local159 = [],
    local160 = fn11(arg136),
    local161 = new Map(
      local153.rows
        .filter((arg140) => arg140.section === "profiles")
        .flatMap((arg141) =>
          arg141.members.map((arg142) => [
            arg142.id,
            arg142.lengthMm ?? arg142.length ?? arg141.lengthMm,
          ]),
        ),
    ),
    fn58 = (arg143) => {
      let local171 = local155.get(arg143),
        local172 = local161.get(arg143);
      return (
        "" +
        (local171?.partNumber || local171?.name || arg143) +
        (Number.isFinite(local172)
          ? " · " + Number(local172.toFixed(1)) + " mm"
          : "")
      );
    },
    local162 = new Map(
      local153.rows.flatMap((arg144) =>
        arg144.members
          .filter(
            (arg145) => arg145.parentId && Number.isInteger(arg145.partIndex),
          )
          .map((arg146) => [
            arg146.id,
            {
              ...arg146,
              section: arg144.section,
              position: arg144.position,
              lengthMm: arg146.lengthMm ?? arg146.length ?? arg144.lengthMm,
            },
          ]),
      ),
    ),
    fn59 = (arg147) => local155.has(arg147) || local162.has(arg147),
    fn60 = (
      arg148,
      arg149,
      arg150,
      arg151 = [],
      arg152 = [],
      arg153 = [],
      arg154 = "待校核",
      arg155 = [],
    ) => {
      let local173 = {
        id: arg148,
        title: arg149,
        note: arg150,
        entityIds: [...new Set(arg151.filter(fn59))],
        connectionIds: arg152,
        dependsOn: [...new Set(arg153)],
        focusEntityIds: arg151.filter(fn59),
        allocations: [],
        status: arg154,
        reasons: arg155,
      };
      return (
        local157.push(local173),
        local158.set(arg148, local173),
        local173
      );
    },
    local163 = new Map(
      local156.flatMap((arg156) =>
        [
          ...(arg156.connectorEntityIds || []),
          ...(arg156.hardware || []).map((arg157) => arg157.entityId),
        ]
          .filter(Boolean)
          .map((arg158) => [arg158, "connection:" + arg156.id]),
      ),
    ),
    local164 = new Set(
      local154
        .filter((arg159) => arg159.boardFastenerMount)
        .map((arg160) => arg160.id),
    ),
    local165 = new Map(),
    fn61 = (arg161) => [
      ...new Set(
        [
          arg161.hostEntityId,
          arg161.srcEntityId,
          arg161.dstEntityId,
          ...(arg161.profileIds || []),
        ].filter((arg162) => local155.has(arg162)),
      ),
    ],
    local166 = [...local156],
    local167 = null;
  for (; local166.length;) {
    let local174 = local167
      ? local166.findIndex((arg163) =>
          fn61(arg163).some((arg164) => local165.has(arg164)),
        )
      : 0;
    local174 < 0 && (local174 = 0);
    let local175 = local166[local174],
      local176 = local175.assemblyNodeId
        ? local166.findIndex(
            (arg165) =>
              arg165.assemblyNodeId === local175.assemblyNodeId &&
              arg165.kind === "spring-clip",
          )
        : -1;
    local176 >= 0 && (local174 = local176);
    let local177 = local166.splice(local174, 1)[0],
      local178 = fn61(local177),
      local179 = [
        ...(local177.connectorEntityIds || []),
        ...(local177.hardware || []).map((arg166) => arg166.entityId),
      ].filter((arg167) => local155.has(arg167)),
      local180 = local178.filter(
        (arg168) => !local165.has(arg168) && !local164.has(arg168),
      ),
      local181 = local177.purpose === "machining-plan" && !local179.length,
      local182 = local178.map((arg169) => local165.get(arg169)).filter(Boolean),
      local183 = (arg136.assemblyNodes || []).find(
        (arg170) => arg170.id === local177.assemblyNodeId,
      ),
      local184 = local183?.steps
        ?.map((arg171) => arg171.description)
        .filter(Boolean)
        .join("；"),
      local185 = (local177.specifiedHardware || []).filter(
        (arg172) => arg172.role === "screw",
      ),
      local186 =
        local181 &&
        local185.length > 0 &&
        local185.every(
          (arg173) =>
            /^M\d+(?:\.\d+)?$/.test(arg173.thread) &&
            Number.isFinite(arg173.lengthMm) &&
            arg173.lengthMm > 0 &&
            Number.isInteger(arg173.quantity) &&
            arg173.quantity > 0,
        ),
      local187 = fn60(
        "connection:" + local177.id,
        local186
          ? "安装连接螺钉"
          : local181
            ? "核对连接五金"
            : local177.kind === "end-cap"
              ? "安装端盖与宿主"
              : "连接 " + (local180.map(fn58).join("、") || "现有构件"),
        local186
          ? local185
              .map(
                (arg174) =>
                  arg174.thread +
                  "×" +
                  arg174.lengthMm +
                  " " +
                  arg174.quantity +
                  " 枚",
              )
              .join("；")
          : local184 ||
              (local181
                ? "连接五金规格或孔位资料不足，需核对。"
                : "当前步骤加入构件并显示真实连接零件的最终设计位置；装配动作与紧固顺序待校核。"),
        [...local178, ...local179],
        [local177.id],
        local182,
        local186 ? "" : local181 ? "待核对" : "待校核",
      );
    for (let local188 of local180) local165.set(local188, local187.id);
    local167 = local187.id;
  }
  for (let local189 of arg136.assemblyNodes || []) {
    let local190 = (local189.memberConnectionIds || [])
      .map((arg175) => "connection:" + arg175)
      .filter((arg176) => local158.has(arg176));
    if (
      local190.length < 2 ||
      !arg137 ||
      !local190.some(
        (arg177) =>
          local156.find((arg178) => "connection:" + arg178.id === arg177)
            ?.kind === "spring-clip",
      )
    )
      continue;
    let local191;
    try {
      local191 = hardwareGeometry_l(arg136, local189, arg137);
    } catch (local192) {
      local159.push(
        "节点 " + local189.id + " 路径检查失败：" + local192.message,
      );
      continue;
    }
    if (local191.state === "valid") {
      let local193 = local190.find(
        (arg179) =>
          local156.find((arg180) => "connection:" + arg180.id === arg179)
            ?.kind === "spring-clip",
      );
      for (let local194 of local190)
        if (local194 !== local193) {
          let local195 = local158.get(local194);
          (local195.dependsOn.push(local193),
            (local195.status = "路径已检查，实物待校核"),
            local195.reasons.push(local191.reason));
        }
    } else {
      for (let local196 of local190)
        local158.get(local196).reasons.push(local191.reason);
    }
  }
  for (let local197 of local154) {
    if (
      local165.has(local197.id) ||
      local163.has(local197.id) ||
      local164.has(local197.id)
    )
      continue;
    let local198 = local197.type === "panel" || local197.type === "face",
      local199 = arg136.definitions[local197.componentId],
      local200 = !!local199?.drawerSpec,
      local201 = fn60(
        "entity:" + local197.id,
        local200
          ? "放置复合抽屉 · " + local197.name
          : local198
            ? "放置板件 · " + local197.name
            : local197.partNumber
              ? "加入 " + fn58(local197.id) + " · " + local197.name
              : "放置 " + (local197.name || "零件"),
        local200
          ? "复合抽屉按工程 BOM 子件数量列示；内部装配顺序待校核。"
          : local198
            ? "板件按真实轮廓显示；若需先入槽，封闭框架前的次序须校核。"
            : "按设计坐标放置；安装方向和连接工法待校核。",
        [local197.id],
      );
    local165.set(local197.id, local201.id);
  }
  for (let local202 of local154) {
    let local203 = arg136.definitions[local202.componentId],
      local204 = local158.get(local165.get(local202.id));
    if (!local203?.drawerSpec || !local204) continue;
    let local205 = [...local162.values()].filter(
      (arg181) => arg181.parentId === local202.id,
    );
    if (!local205.length) continue;
    local204.id === "entity:" + local202.id &&
      ((local204.title = "核对抽屉配件与固定 · " + (local202.name || "抽屉")),
      (local204.note =
        "抽屉子件逐项列示；连接件、孔位、上紧次序与实物配合待校核。"));
    let local206 = local205.filter((arg182) => arg182.section === "profiles"),
      local207 = local205.filter((arg183) => arg183.role === "cube-kit");
    for (let local208 of local205) {
      let local209 = local208.partNumber || local208.role || local208.id,
        local210 = local208.lengthMm
          ? " · " + Number(local208.lengthMm.toFixed(1)) + " mm"
          : "",
        local211 = local208.role === "cube-kit",
        local212 = local208.section === "boards",
        local213 = local203.meshData.parts[local208.partIndex],
        local214 = local213?.side,
        local215 =
          local213?.role === "bottom"
            ? "下"
            : local213?.role === "front"
              ? "前"
              : local213?.role === "back"
                ? "后"
                : local213?.role === "side" && local214 === "left"
                  ? "左"
                  : local213?.role === "side" && local214 === "right"
                    ? "右"
                    : "",
        local216 =
          local212 && local215
            ? local206.filter((arg184) =>
                local203.meshData.parts[
                  arg184.partIndex
                ]?.positionLabel?.includes(local215),
              )
            : [],
        local217 = local216
          .map(
            (arg185) =>
              arg185.partNumber +
              " · " +
              Number(arg185.lengthMm.toFixed(1)) +
              " mm",
          )
          .join("、"),
        local218 = local211
          ? local206.map((arg186) => "entity:" + arg186.id)
          : local212
            ? [
                ...local216.map((arg187) => "entity:" + arg187.id),
                ...local207.map((arg188) => "entity:" + arg188.id),
              ]
            : [],
        local219 = fn60(
          "entity:" + local208.id,
          local211
            ? "安装抽屉三通 " + local209 + "（本体、3 螺钉、3 盖）"
            : local208.section === "profiles"
              ? "安装抽屉型材 " + local209 + local210
              : "放置抽屉板件 " + local209,
          local211
            ? "每套按真实本体、3 枚螺钉和 3 个装饰盖显示；当前仅为最终设计位置，装入路径、紧固顺序和实物配合待核对。"
            : local208.section === "profiles"
              ? "按真实子件网格和清单长度显示；端部孔、连接顺序待核对。"
              : "关联支撑杆：" +
                (local217 || "待核对") +
                "；按真实板件几何显示，榫卯、孔位与装入顺序待核对。",
          [local208.id],
          [],
          local218,
          local208.referenceOnly ? "参考，待校核" : "待校核",
        );
      (local212 &&
        ((local219.relatedMembers = local216.map((arg189) => ({
          id: arg189.id,
          partNumber: arg189.partNumber,
          lengthMm: arg189.lengthMm,
        }))),
        local219.focusEntityIds.push(...local216.map((arg190) => arg190.id))),
        local165.set(local208.id, local219.id),
        local204.dependsOn.push(local219.id));
    }
    local204.dependsOn = [...new Set(local204.dependsOn)];
  }
  for (let local220 of local154) {
    let local221 = local158.get("entity:" + local220.id);
    if (!local221) continue;
    let local222 = local220.boardSegment
        ? local155.get(local220.boardSegment.designId)
        : local220,
      local223 =
        local222?.boardSurface?.frame?.references?.map((arg191) => arg191.id) ||
        [],
      local224 = local220.mount || {};
    for (let local225 of [
      ...local223,
      local224.leftRailId,
      local224.rightRailId,
      ...(local224.frontPostIds || []),
    ]) {
      let local226 = local165.get(local225);
      local226 && local226 !== local221.id && local221.dependsOn.push(local226);
    }
  }
  for (let local227 of local154.filter((arg192) => arg192.boardFastenerMount)) {
    let local228 = local227.boardFastenerMount,
      local229 =
        local228.attachmentPartId ||
        local228.boardId ||
        local228.referenceProfileId,
      local230 = local158.get(
        local165.get(local229) || local165.get(local228.boardId),
      );
    local230
      ? (local230.entityIds.push(local227.id),
        local230.focusEntityIds.push(local227.id))
      : local159.push(
          (local227.name || local227.id) + " 的安装宿主未找到，已列为待安排",
        );
  }
  let local168 = new Map(),
    fn62 = (arg193, arg194, arg195, arg196) => {
      arg195 &&
        (arg193.allocations.push({
          position: arg194.position,
          name: arg194.name,
          code: arg194.code,
          photoKey: arg194.photoKey,
          material: arg194.material,
          unit: arg194.unit,
          quantity: arg195,
          status: arg194.status || "",
          kind: arg194.kind,
          section: arg194.section,
          memberId: arg196?.id || null,
          partNumber: arg196?.partNumber || null,
          lengthMm:
            arg196?.lengthMm ?? arg196?.length ?? arg194.lengthMm ?? null,
        }),
        local168.set(
          arg194.position,
          (local168.get(arg194.position) || 0) + arg195,
        ));
    };
  for (let local231 of local153.rows) {
    for (let [local232, local233] of local231.memberQuantities || []) {
      let local234 = local231.members.find((arg197) => arg197.id === local232),
        local235 = local234?.parentId || local232,
        local236 = local155.get(local235)?.boardFastenerMount,
        local237 =
          local165.get(local232) ||
          local163.get(local235) ||
          local165.get(local236?.attachmentPartId) ||
          local165.get(local236?.boardId) ||
          local165.get(local235),
        local238 = local158.get(local237);
      local238
        ? fn62(local238, local231, local233, local234)
        : local159.push(
            "位置 " + local231.position + " 的成员 " + local232 + " 未匹配步骤",
          );
    }
    for (let [local239, local240] of local231.recordQuantities || []) {
      let local241 = local158.get("connection:" + local239);
      local241
        ? fn62(local241, local231, local240)
        : local159.push(
            "位置 " + local231.position + " 的连接 " + local239 + " 未匹配步骤",
          );
    }
  }
  let local169 = fn60(
    "unassigned",
    "待安排物料",
    "下列数量来自物料清单，但工程未记录明确安装归属；请人工安排。",
    [],
    [],
    [],
    "待安排",
  );
  for (let local242 of local153.rows) {
    let local243 = local242.quantity - (local168.get(local242.position) || 0);
    if (local243 < 0)
      throw Error("位置 " + local242.position + " 的步骤用量超过物料清单");
    local243 &&
      (fn62(local169, local242, local243),
      local159.push(
        "位置 " +
          local242.position +
          "：" +
          local243 +
          " " +
          local242.unit +
          "待安排",
      ));
  }
  local169.allocations.length || (local157.pop(), local158.delete(local169.id));
  for (let local244 of local153.rows)
    if (local168.get(local244.position) !== local244.quantity)
      throw Error("位置 " + local244.position + " 的安装用量与物料清单不一致");
  let local170 = fn12(local157);
  if (arg138?.sourceSignature === local160) {
    local170 = fn12(local157, arg138.order);
    for (let local245 of local170) {
      let local246 = arg138.overrides?.[local245.id];
      local246 &&
        (local246.title !== void 0 && (local245.title = local246.title),
        local246.note !== void 0 && (local245.note = local246.note));
    }
  } else
    arg138 &&
      local159.unshift(
        "工程内容已变化，保存的步骤和文字需重新校核；当前显示重新生成的说明书。",
      );
  return {
    bom: local153,
    steps: local170,
    virtualMembers: [...local162.values()],
    issues: local159,
    sourceSignature: local160,
    stale: !!arg138 && arg138.sourceSignature !== local160,
  };
}
import * as THREE from "three";
var fn14 = (arg198) => {
  let local247 = [];
  return (
    arg198.traverse((arg199) => {
      arg199.isMesh &&
        !arg199.isLineSegments2 &&
        arg199.visible &&
        local247.push(arg199);
    }),
    local247
  );
};
function fn15(arg200) {
  let local248 = new THREE.Box3();
  for (let local249 of fn14(arg200))
    (local249.geometry.computeBoundingBox(),
      local248.union(
        local249.geometry.boundingBox
          .clone()
          .applyMatrix4(local249.matrixWorld),
      ));
  return local248;
}
function fn16(arg201, arg202) {
  let local250 = new THREE.Box3();
  for (let local251 of fn14(arg201))
    arg202.partIndices.includes(local251.userData.partIndex) &&
      local250.expandByObject(local251);
  return local250;
}
function fn17(arg203) {
  let local252 = new THREE.Box3();
  return (
    arg203.traverse((arg204) => {
      !arg204.isMesh ||
        arg204.isLineSegments2 ||
        (arg204.geometry.computeBoundingBox(),
        local252.union(
          arg204.geometry.boundingBox.clone().applyMatrix4(arg204.matrixWorld),
        ));
    }),
    local252
  );
}
function fn18(arg205, arg206, arg207, arg208) {
  let local253 = 1 / 0,
    local254 = -1 / 0,
    local255 = 1 / 0,
    local256 = -1 / 0;
  for (let local257 of arg205)
    for (let local258 of fn14(local257)) {
      let local259 = local258.geometry.boundingBox;
      for (let local260 = 0; local260 < 8; local260++) {
        let local261 = new THREE.Vector3(
            local260 & 1 ? local259.max.x : local259.min.x,
            local260 & 2 ? local259.max.y : local259.min.y,
            local260 & 4 ? local259.max.z : local259.min.z,
          )
            .applyMatrix4(local258.matrixWorld)
            .sub(arg208),
          local262 = local261.dot(arg206),
          local263 = local261.dot(arg207);
        ((local253 = Math.min(local253, local262)),
          (local254 = Math.max(local254, local262)),
          (local255 = Math.min(local255, local263)),
          (local256 = Math.max(local256, local263)));
      }
    }
  return {
    minX: local253,
    maxX: local254,
    minY: local255,
    maxY: local256,
  };
}
function fn19(
  arg209,
  arg210,
  {
    width: arg211,
    height: arg212,
    project: arg213,
    modelBounds: arg214 = {
      minX: arg211 * 0.2,
      maxX: arg211 * 0.8,
    },
  },
) {
  let local264 = "#245d8e",
    local265 = "#f8f7f4",
    local266 = [],
    local267 = new Set(),
    fn63 = (arg215, arg216, arg217) =>
      Math.max(arg216, Math.min(arg217, arg215));
  ((arg209.font = '13px "Microsoft YaHei",sans-serif'),
    (arg209.textBaseline = "middle"));
  let local268 = arg209.measureText("单位 mm").width + 12;
  (local266.push({
    x: arg211 - local268 - 10,
    y: 5,
    w: local268,
    h: 22,
  }),
    (arg209.fillStyle = local265),
    arg209.fillRect(arg211 - local268 - 10, 5, local268, 22),
    (arg209.fillStyle = local264),
    (arg209.textAlign = "center"),
    arg209.fillText("单位 mm", arg211 - local268 / 2 - 10, 16));
  for (let local269 of arg210) {
    let local270 = arg213(local269.a),
      local271 = local269.b ? arg213(local269.b) : local270,
      local272 = Number(local269.value.toFixed(1));
    if (![...local270, ...local271, local272].every(Number.isFinite)) continue;
    let local273 = [local270, local271]
        .map((arg218) => arg218.map((arg219) => Math.round(arg219)).join(","))
        .sort(),
      local274 = local273.join("|") + ":" + local272;
    if (local267.has(local274)) continue;
    local267.add(local274);
    let local275 = local269.overall
        ? local269.label + " " + local272
        : local269.kind === "level"
          ? "距底 " + local272
          : local269.label
            ? String(local269.label).replace(/\s*mm\b/gi, "")
            : String(local272),
      local276 = arg209.measureText(local275).width + 10,
      local277 = local271[0] - local270[0],
      local278 = local271[1] - local270[1],
      local279 = Math.hypot(local277, local278),
      local280 =
        local279 > 1 ? [-local278 / local279, local277 / local279] : [1, 0],
      local281 = [
        (local270[0] + local271[0]) / 2,
        (local270[1] + local271[1]) / 2,
      ];
    if (local269.overall && local279 < 20) continue;
    let local282 =
        (local281[0] - arg211 / 2) * local280[0] +
          (local281[1] - arg212 / 2) * local280[1] <
        0
          ? -1
          : 1,
      local283 = local269.offset
        ? arg213(local269.a.clone().add(local269.offset)).map(
            (arg220, arg221) => arg220 - local270[arg221],
          )
        : null,
      local284 = local269.overall
        ? local280.map((arg222) => arg222 * local282 * 26)
        : local283?.every(Number.isFinite) && Math.hypot(...local283) < 100
          ? local283
          : local280.map((arg223) => arg223 * 22),
      local285 = null;
    for (let local286 of [0, 16, -16, 32, -32, 48, -48, 64, -64]) {
      let local287 = local284[0] + local280[0] * local286,
        local288 = local284[1] + local280[1] * local286,
        local289 = [local270[0] + local287, local270[1] + local288],
        local290 = [local271[0] + local287, local271[1] + local288],
        local291 = (local289[0] + local290[0]) / 2,
        local292 = (local289[1] + local290[1]) / 2 - 12,
        local293 = {
          x: local291 - local276 / 2,
          y: local292 - 9,
          w: local276,
          h: 18,
        };
      if (!(
        local279 < local276 + 12 ||
        local293.x < 8 ||
        local293.y < 28 ||
        local293.x + local293.w > arg211 - 8 ||
        local293.y + local293.h > arg212 - 8 ||
        local266.some(
          (arg224) =>
            local293.x < arg224.x + arg224.w + 5 &&
            local293.x + local293.w + 5 > arg224.x &&
            local293.y < arg224.y + arg224.h + 4 &&
            local293.y + local293.h + 4 > arg224.y,
        )
      )) {
        local285 = {
          qa: local289,
          qb: local290,
          x: local291,
          y: local292,
          rect: local293,
        };
        break;
      }
    }
    if (!local285)
      for (let local294 of ["right", "left"]) {
        let local295 =
            local294 === "right" ? arg214.maxX + 38 : arg214.minX - 38,
          local296 = fn63(
            local295 + (local294 === "right" ? local276 / 2 : -local276 / 2),
            local276 / 2 + 12,
            arg211 - local276 / 2 - 12,
          );
        for (let local297 = 0; local297 < Math.ceil(arg212 / 22); local297++) {
          let local298 = fn63(
              local281[1] +
                (local297 % 2 ? -1 : 1) * Math.ceil(local297 / 2) * 22,
              42,
              arg212 - 18,
            ),
            local299 = {
              x: local296 - local276 / 2,
              y: local298 - 9,
              w: local276,
              h: 18,
            };
          if (!(
            local299.x < 8 ||
            local299.x + local299.w > arg211 - 8 ||
            local266.some(
              (arg225) =>
                local299.x < arg225.x + arg225.w + 5 &&
                local299.x + local299.w + 5 > arg225.x &&
                local299.y < arg225.y + arg225.h + 4 &&
                local299.y + local299.h + 4 > arg225.y,
            )
          )) {
            local285 = {
              qa: local270,
              qb: local271,
              x: local296,
              y: local298,
              rect: local299,
              callout: true,
            };
            break;
          }
        }
        if (local285) break;
      }
    if (local285) {
      (local266.push(local285.rect),
        (arg209.strokeStyle = local264),
        (arg209.lineWidth = 1),
        arg209.setLineDash(local269.overall ? [] : [5, 4]),
        arg209.beginPath(),
        local285.callout
          ? (arg209.moveTo(local270[0], local270[1]),
            arg209.lineTo(local271[0], local271[1]),
            arg209.moveTo(local281[0], local281[1]),
            arg209.lineTo(local285.x, local285.y))
          : (arg209.moveTo(local270[0], local270[1]),
            arg209.lineTo(local285.qa[0], local285.qa[1]),
            arg209.moveTo(local271[0], local271[1]),
            arg209.lineTo(local285.qb[0], local285.qb[1]),
            arg209.moveTo(local285.qa[0], local285.qa[1]),
            arg209.lineTo(local285.qb[0], local285.qb[1])));
      for (let local300 of local285.callout
        ? [local270, local271]
        : [local285.qa, local285.qb])
        (arg209.moveTo(
          local300[0] - local280[0] * 4,
          local300[1] - local280[1] * 4,
        ),
          arg209.lineTo(
            local300[0] + local280[0] * 4,
            local300[1] + local280[1] * 4,
          ));
      (arg209.stroke(),
        arg209.setLineDash([]),
        (arg209.fillStyle = local265),
        arg209.fillRect(
          local285.rect.x,
          local285.rect.y,
          local285.rect.w,
          local285.rect.h,
        ),
        (arg209.fillStyle = local264),
        (arg209.textAlign = "center"),
        arg209.fillText(local275, local285.x, local285.y));
    }
  }
}
var Class1 = class {
  constructor(arg226, arg227, arg228 = null) {
    ((this.state = arg226),
      (this.app = arg227),
      (this.geometry = new meshSlicing_MeshFactory({
        machining: arg227.machining,
        materials: arg227.materials,
      })),
      (this.scene = new THREE.Scene()),
      (this.scene.background = new THREE.Color(16777215)),
      (this.ambientLight = new THREE.HemisphereLight(16777215, 12239563, 2.5)),
      this.scene.add(this.ambientLight),
      (this.keyLight = new THREE.DirectionalLight(16777215, 2)),
      this.keyLight.position.set(-1, -2, 3),
      this.scene.add(this.keyLight),
      (this.reportMaterials = new Set()),
      (this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10000000)),
      this.camera.up.set(0, 0, 1),
      (this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        preserveDrawingBuffer: true,
      })),
      this.renderer.setPixelRatio(1),
      (this.objects = new Map()),
      (this.entities = new Map(
        arg226.entities.map((arg229) => [arg229.id, arg229]),
      )),
      (this.members = new Map()),
      (this.extraGeometry = new Set()),
      (this.extraMaterials = new Set()),
      (this.yaw = -0.75),
      (this.panX = 0),
      (this.panY = 0),
      (this.zoomScale = 1),
      (this.plannedIds = new Set()),
      (this.connectionIds = new Map()));
    let local301 = (
      arg228 ||
      profileCatalog_computeProfileCatalogBom(arg226, {
        recipes: arg227.connectionRecipes,
      })
    ).rows;
    this.profileIds = new Set(
      local301
        .filter((arg230) => arg230.section === "profiles")
        .flatMap((arg231) =>
          arg231.members
            .filter((arg232) => !arg232.parentId)
            .map((arg233) => arg233.id),
        ),
    );
    for (let local302 of local301)
      for (let local303 of local302.members || [])
        local303.parentId &&
          Number.isInteger(local303.partIndex) &&
          this.members.set(local303.id, {
            parentId: local303.parentId,
            partIndices: local303.partIndices || [local303.partIndex],
          });
    for (let local304 of arg226.entities)
      ["component", "panel", "face"].includes(local304.type) &&
        this.add(local304, arg226);
  }
  ["add"](arg234, arg235) {
    let local305 = this.geometry.create(arg234, arg235);
    (local305.traverse((arg236) => {
      if (arg236.isMesh && !arg236.isLineSegments2) {
        let local306 = arg236.material,
          local307 = this.transparentTint(
            arg234,
            arg235,
            arg236.userData.partIndex ?? 0,
            arg236.userData.surfaceId,
          ),
          local308 = local307?.opacity ?? 1,
          local309 = new THREE.MeshStandardMaterial({
            color:
              local307?.color ||
              (arg235.definitions[arg234.componentId]?.kind === "profile"
                ? 13028817
                : 14145232),
            opacity: local308,
            transparent: local308 < 1,
            depthWrite: local308 >= 1,
            metalness: local307?.metalness ?? 0.38,
            roughness: local307?.roughness ?? 0.6,
            side: THREE.DoubleSide,
            polygonOffset: true,
            polygonOffsetFactor: 1,
            polygonOffsetUnits: 1,
          });
        if (local306.map) {
          let local311 = arg235.definitions[arg234.componentId],
            local312 = local311?.resources
              ? {
                  ...arg235,
                  assets: {
                    ...local311.resources.assets,
                    ...arg235.assets,
                  },
                }
              : arg235;
          local306.userData.reportSourceUrl =
            this.app.materials?.assetUrl(
              local306.userData.textureHash,
              local312,
            ) || null;
        }
        ((arg236.userData.reportMaterial = local306),
          this.reportMaterials.add(local306),
          (this.reportTexturesReady = false),
          (arg236.material = local309),
          this.extraMaterials.add(local309));
        let local310 = new THREE.LineSegments(
          new THREE.EdgesGeometry(arg236.geometry, 32),
          new THREE.LineBasicMaterial({
            color: 4542811,
          }),
        );
        ((local310.userData.manualEdge = true),
          this.extraGeometry.add(local310.geometry),
          this.extraMaterials.add(local310.material),
          arg236.add(local310));
      } else
        (arg236.isLineSegments2 || arg236.isLine) &&
          !arg236.userData.manualEdge &&
          (arg236.visible = false);
    }),
      this.scene.add(local305),
      this.objects.set(arg234.id, local305));
  }
  async ["prepare"]({ sheetStyle: arg237 = false } = {}) {
    if (this.prepared)
      return (
        arg237 && (await this.prepareReportTextures()),
        this.plannedIssues
      );
    let local313 = await this.app.machining?.prepareState?.(this.state);
    if (this.disposed) throw Error("说明书视图已关闭");
    if (local313)
      for (let local316 of this.state.entities) {
        if (
          local316.type !== "component" ||
          !this.app.machining.definitionFor(local316, this.state)
        )
          continue;
        let local317 = this.objects.get(local316.id);
        local317 &&
          (local317.traverse((arg238) => {
            (arg238.userData.manualEdge &&
              (arg238.geometry.dispose(),
              this.extraGeometry.delete(arg238.geometry)),
              arg238.userData.reportMaterial &&
                (arg238.userData.reportMaterial.map?.dispose(),
                arg238.userData.reportMaterial.dispose(),
                this.reportMaterials.delete(arg238.userData.reportMaterial)));
          }),
          this.geometry.disposeObject(local317),
          this.scene.remove(local317),
          this.add(local316, this.state));
      }
    let local314 = await machiningAccessories_planMachiningAccessories(
      this.state,
      this.app.connectionRecipes,
      this.app.catalog || {
        items: [],
      },
    );
    if (this.disposed) throw Error("说明书视图已关闭");
    this.plannedIssues = local314.issues;
    let local315 = {
      ...this.state,
      definitions: {
        ...this.state.definitions,
        ...local314.definitions,
      },
    };
    for (let local318 of local314.instances)
      (this.entities.set(local318.id, local318),
        this.plannedIds.add(local318.id),
        this.add(local318, local315),
        this.connectionIds.has(local318.connectionId) ||
          this.connectionIds.set(local318.connectionId, []),
        this.connectionIds.get(local318.connectionId).push(local318.id));
    return (
      (this.prepared = true),
      arg237 && (await this.prepareReportTextures()),
      local314.issues
    );
  }
  async ["prepareReportTextures"]() {
    if (this.reportTexturesReady) return;
    let local319 = new Map();
    for (let local320 of this.reportMaterials) {
      if (!local320.map) continue;
      let local321 = local320.userData.reportSourceUrl;
      if (!local321) throw Error("报告贴图来源不可用");
      (local319.has(local321) || local319.set(local321, []),
        local319.get(local321).push(local320.map));
    }
    (await Promise.all(
      [...local319].map(async ([arg239, arg240]) => {
        let local322 = arg240
          .map((arg241) => arg241.image)
          .find((arg242) => arg242?.complete && arg242.naturalWidth > 0);
        if (
          (local322 || ((local322 = new Image()), (local322.src = arg239)),
          await local322.decode(),
          this.disposed)
        )
          throw Error("说明书视图已关闭");
        for (let local323 of arg240)
          ((local323.image = local322), (local323.needsUpdate = true));
      }),
    ),
      (this.reportTexturesReady = true));
  }
  ["rotate"]() {
    this.yaw += Math.PI / 8;
  }
  ["pan"](arg243, arg244) {
    Number.isFinite(arg243) &&
      Number.isFinite(arg244) &&
      ((this.panX += arg243), (this.panY += arg244));
  }
  ["zoom"](arg245) {
    Number.isFinite(arg245) &&
      arg245 > 0 &&
      (this.zoomScale = Math.max(0.15, Math.min(12, this.zoomScale * arg245)));
  }
  ["resetView"]() {
    ((this.yaw = -0.75),
      (this.panX = 0),
      (this.panY = 0),
      (this.zoomScale = 1));
  }
  ["measure"](arg246) {
    let local324 = new THREE.Box3(),
      local325 = [];
    this.scene.updateMatrixWorld(true);
    for (let local328 of new Set(arg246)) {
      let local329 = this.entities.get(local328),
        local330 = this.objects.get(local328);
      if (
        !local329 ||
        !local330 ||
        !["component", "panel", "face"].includes(local329.type)
      )
        continue;
      let local331 = fn17(local330);
      if (
        local331.isEmpty() ||
        (local324.union(local331), !["panel", "face"].includes(local329.type))
      )
        continue;
      let local332 = new THREE.Vector3(0, 0, 1).applyQuaternion(
        new THREE.Quaternion(...(local329.quaternion || [0, 0, 0, 1])),
      );
      Math.abs(local332.z) < 0.999 ||
        local325.push({
          lower: local331.min.z,
          upper: local331.max.z,
          bounds: local331,
          object: local330,
          id: local328,
          partNumber: local329.partNumber || null,
        });
    }
    if (local324.isEmpty()) return null;
    local325.sort((arg247, arg248) => arg247.lower - arg248.lower);
    let local326 = [];
    for (let local333 of local325) {
      let local334 = local326.at(-1);
      local334 &&
      Math.abs(local334.lower - local333.lower) <= 0.5 &&
      Math.abs(local334.upper - local333.upper) <= 0.5
        ? (local334.ids.push(local333.id), local334.parts.push(local333))
        : local326.push({
            lower: local333.lower,
            upper: local333.upper,
            ids: [local333.id],
            parts: [local333],
          });
    }
    let fn64 = (arg249, arg250) => {
        let local335 = Math.max(arg249.min.x, arg250.min.x),
          local336 = Math.min(arg249.max.x, arg250.max.x),
          local337 = Math.max(arg249.min.y, arg250.min.y),
          local338 = Math.min(arg249.max.y, arg250.max.y);
        return local336 - local335 > 0.5 && local338 - local337 > 0.5
          ? {
              min: {
                x: local335,
                y: local337,
              },
              max: {
                x: local336,
                y: local338,
              },
            }
          : null;
      },
      fn65 = (arg251, arg252, arg253) => {
        let { bounds: local339, object: local340 } = arg251;
        if (
          arg252 < local339.min.x ||
          arg252 > local339.max.x ||
          arg253 < local339.min.y ||
          arg253 > local339.max.y
        )
          return false;
        for (let local341 of [-1, 1]) {
          let local342 = new THREE.Vector3(
            arg252,
            arg253,
            local341 < 0 ? local339.max.z + 1 : local339.min.z - 1,
          );
          if (
            new THREE.Raycaster(
              local342,
              new THREE.Vector3(0, 0, local341),
              0,
              local339.max.z - local339.min.z + 2,
            )
              .intersectObject(local340, true)
              .some(
                (arg254) =>
                  arg254.object.isMesh && !arg254.object.isLineSegments2,
              )
          )
            return true;
        }
        return false;
      },
      local327 = [];
    for (let local343 = 0; local343 < local326.length; local343++)
      for (
        let local344 = local343 + 1;
        local344 < local326.length;
        local344++
      ) {
        let local345 = local326[local344].lower - local326[local343].upper;
        if (local345 < 0) continue;
        let local346 = null;
        for (let local347 of local326[local343].parts) {
          if (local346) break;
          for (let local348 of local326[local344].parts) {
            let local349 = fn64(local347.bounds, local348.bounds);
            if (local349)
              for (let local350 of [0.5, 0.25, 0.75]) {
                if (local346) break;
                for (let local351 of [0.5, 0.25, 0.75]) {
                  let local352 =
                      local349.min.x +
                      (local349.max.x - local349.min.x) * local350,
                    local353 =
                      local349.min.y +
                      (local349.max.y - local349.min.y) * local351;
                  if (
                    fn65(local347, local352, local353) &&
                    fn65(local348, local352, local353) &&
                    !local326
                      .slice(local343 + 1, local344)
                      .some((arg255) =>
                        arg255.parts.some((arg256) =>
                          fn65(arg256, local352, local353),
                        ),
                      )
                  ) {
                    local346 = {
                      x: local352,
                      y: local353,
                    };
                    break;
                  }
                }
              }
          }
        }
        local346 &&
          local327.push({
            from: local343 + 1,
            to: local344 + 1,
            mm: local345,
            x: local346.x,
            y: local346.y,
            lowerZ: local326[local343].upper,
            upperZ: local326[local344].lower,
          });
      }
    return {
      overall: local324.getSize(new THREE.Vector3()).toArray(),
      datumZ: local324.min.z,
      layers: local326,
      clearances: local327,
    };
  }
  ["transparentTint"](arg257, arg258, arg259 = 0, arg260 = null) {
    let local354 = this.app.materials?.idFor(arg257, arg258, arg259, arg260),
      local355 = local354 && this.app.materials?.get(local354, arg258),
      local356 = local355?.baseMaterialId || local354;
    return ["glass-clear", "acrylic-clear"].includes(local356)
      ? local355
      : null;
  }
  ["anchor"](arg261) {
    let local357 = this.entities.get(arg261.srcEntityId),
      local358 = arg261.srcAnchor;
    if (!local357 || !local358?.localPoint) return null;
    let local359 = new THREE.Vector3(...local358.localPoint);
    return (
      local358.end && (local359.z += local357.length || 0),
      local359
        .applyQuaternion(new THREE.Quaternion(...local357.quaternion))
        .add(new THREE.Vector3(...local357.position))
    );
  }
  ["render"](
    arg262,
    {
      width: arg263 = 1000,
      height: arg264 = 520,
      detail: arg265 = false,
      detailIds: arg266 = [],
      connectionIds: arg267 = [],
      explode: arg268 = false,
      explodeScale: arg269 = 0.035,
      labels: arg270 = {},
      highlightIds: arg271 = arg262,
      showDimensions: arg272 = false,
      selectedProfileId: arg273 = null,
      cameraView: arg274 = "iso",
      calloutIds: arg275 = [],
      dimensionSegments: arg276 = [],
      sheetStyle: arg277 = false,
    } = {},
  ) {
    if (this.disposed) throw Error("说明书视图已关闭");
    (this.scene.background.set(arg277 ? 16316404 : 16777215),
      (this.ambientLight.intensity = arg277 ? 1.4 : 2.5),
      (this.keyLight.intensity = arg277 ? 1.5 : 2));
    let local360 = new Set(arg262),
      local361 = new Set(arg271),
      local362 = new Map();
    for (let local388 of arg267)
      for (let local389 of this.connectionIds.get(local388) || [])
        local360.add(local389);
    for (let local390 of local360) {
      let local391 = this.members.get(local390);
      if (local391) {
        local362.has(local391.parentId) ||
          local362.set(local391.parentId, new Set());
        for (let local392 of local391.partIndices)
          local362.get(local391.parentId).add(local392);
      }
    }
    let local363 = [],
      local364 = [];
    for (let [local393, local394] of this.objects) {
      let local395 = local360.has(local393) || local362.has(local393);
      if (((local394.visible = local395), !local395)) continue;
      let local396 = local360.has(local393) ? null : local362.get(local393),
        local397 = ["panel", "face"].includes(
          this.entities.get(local393)?.type,
        );
      if (
        (local394.traverse((arg278) => {
          if (
            !(!arg278.isMesh || arg278.isLineSegments2) &&
            ((arg278.visible =
              !local396 || local396.has(arg278.userData.partIndex)),
            arg278.visible)
          ) {
            arg277 &&
              (local364.push([arg278, arg278.material]),
              (arg278.material =
                arg278.userData.reportMaterial || arg278.material));
            let local398 =
                local361.has(local393) ||
                [...local360].some(
                  (arg279) =>
                    this.members.get(arg279)?.parentId === local393 &&
                    local361.has(arg279),
                ),
              local399 = this.transparentTint(
                this.entities.get(local393),
                this.state,
                arg278.userData.partIndex ?? 0,
                arg278.userData.surfaceId,
              ),
              local400 = local393 === arg273 && this.profileIds.has(local393),
              local401 = local397
                ? local398
                  ? 15195339
                  : 14209474
                : local398
                  ? 14542571
                  : 13028817;
            arg277 ||
              arg278.material.color.set(
                local400 ? 14170932 : local399?.color || local401,
              );
            for (let local402 of arg278.children)
              local402.userData.manualEdge &&
                (local402.material.color.set(
                  local400
                    ? 10297374
                    : arg277
                      ? 8950158
                      : local398
                        ? 3555915
                        : 5858156,
                ),
                (local402.material.transparent = arg277),
                (local402.material.opacity = arg277 ? 0.6 : 1));
          }
        }),
        local396)
      ) {
        for (let local403 of local396)
          if (
            !fn14(local394).some(
              (arg280) => arg280.userData.partIndex === local403,
            )
          )
            throw Error(
              "清单子件 " + local393 + " 的实际网格部件 " + local403 + " 缺失",
            );
      }
      fn14(local394).length && local363.push(local394);
    }
    if (!local363.length)
      return (
        this.renderer.setSize(arg263, arg264),
        this.renderer.render(this.scene, this.camera),
        this.renderer.domElement.toDataURL("image/png")
      );
    this.scene.updateMatrixWorld(true);
    let local365 = new THREE.Box3();
    for (let local404 of local363) local365.union(fn15(local404));
    let local366 = new Map();
    if (arg268 && local363.length > 1) {
      let local405 = local365.getCenter(new THREE.Vector3()),
        local406 = Math.max(
          20,
          local365.getSize(new THREE.Vector3()).length() * arg269,
        );
      for (let [local407, local408] of local363.entries()) {
        local366.set(local408, local408.position.clone());
        let local409 = fn15(local408)
          .getCenter(new THREE.Vector3())
          .sub(local405);
        if (arg277) {
          let local410 = this.entities.get(local408.userData.entityId),
            local411 = this.state.definitions[local410?.componentId],
            local412 = ["panel", "face"].includes(local410?.type),
            local413 = local411?.kind === "profile";
          (local412
            ? (local409.z += Math.sign(local409.z || 1) * local406 * 0.8)
            : local413 ||
              ((local409.x += Math.cos(local407 * 2.39996) * local406 * 0.7),
              (local409.y += Math.sin(local407 * 2.39996) * local406 * 0.7)),
            local409.lengthSq() < 1e-8 &&
              local409.set(
                Math.cos(local407 * 2.39996),
                Math.sin(local407 * 2.39996),
                0.25,
              ),
            local408.position.addScaledVector(
              local409.normalize(),
              local406 * (local412 ? 1.35 : local413 ? 1 : 1.65),
            ));
        } else
          (local409.set(
            Math.sign(local409.x),
            Math.sign(local409.y),
            Math.sign(local409.z),
          ),
            local409.lengthSq() < 1e-8 && local409.set(1, 0, 0),
            local408.position.addScaledVector(local409.normalize(), local406));
      }
      (this.scene.updateMatrixWorld(true), (local365 = new THREE.Box3()));
      for (let local414 of local363) local365.union(fn15(local414));
    }
    let local367 = arg263 / arg264,
      local368 = [
        ...arg266,
        ...arg267.flatMap((arg281) => this.connectionIds.get(arg281) || []),
      ],
      local369 = local368
        .map(
          (arg282) =>
            this.objects.get(arg282) ||
            this.objects.get(this.members.get(arg282)?.parentId),
        )
        .filter((arg283) => arg283?.visible),
      local370 = arg267
        .map((arg284) =>
          this.anchor(
            (this.state.connections || []).find(
              (arg285) => arg285.id === arg284,
            ) || {},
          ),
        )
        .filter(Boolean),
      local371 = arg266
        .map((arg286) => {
          let local415 = this.members.get(arg286),
            local416 = this.objects.get(local415?.parentId);
          return local416?.visible
            ? fn14(local416).find((arg287) =>
                local415.partIndices.includes(arg287.userData.partIndex),
              )
            : null;
        })
        .find(Boolean),
      local372 = local365.getCenter(new THREE.Vector3()),
      local373,
      local374 = null;
    if (arg265) {
      local374 = local369.find(
        (arg288) =>
          this.plannedIds.has(arg288.userData.entityId) ||
          this.entities.get(arg288.userData.entityId)?.boardFastenerMount,
      );
      let local417 = local374 ? fn15(local374) : null;
      (local374
        ? (local372 = local417.getCenter(new THREE.Vector3()))
        : local370.length
          ? (local372 = local370[0])
          : local371
            ? (local372 = new THREE.Box3()
                .setFromObject(local371)
                .getCenter(new THREE.Vector3()))
            : local369.length &&
              (local372 = fn15(local369[0]).getCenter(new THREE.Vector3())),
        (local373 =
          local417 && !local417.isEmpty()
            ? Math.max(
                35,
                Math.min(
                  110,
                  local417.getSize(new THREE.Vector3()).length() * 1.7,
                ),
              )
            : 120));
    }
    let local375 = Math.max(
        local365.getSize(new THREE.Vector3()).length(),
        local373 || 50,
        50,
      ),
      local376 = new THREE.Vector3(
        Math.cos(this.yaw),
        Math.sin(this.yaw),
        0.78,
      ).normalize();
    (arg265 && local374
      ? (local376 = this.plannedIds.has(local374.userData.entityId)
          ? new THREE.Vector3(0, 0, -1)
              .applyQuaternion(local374.quaternion)
              .add(new THREE.Vector3(0.3, 0.2, 0.35))
              .normalize()
          : new THREE.Vector3(0.8, -0.7, -0.9).normalize())
      : arg274 === "front"
        ? local376.set(0, -1, 0)
        : arg274 === "left"
          ? local376.set(-1, 0, 0)
          : arg274 === "top" && local376.set(0, 0, 1),
      this.camera.up.set(0, 0, 1),
      arg274 === "top" && !arg265 && this.camera.up.set(0, 1, 0),
      this.camera.position
        .copy(local372)
        .addScaledVector(local376, local375 * 2),
      this.camera.lookAt(local372),
      this.camera.updateMatrixWorld(true));
    let local377 = new THREE.Vector3().setFromMatrixColumn(
        this.camera.matrixWorld,
        0,
      ),
      local378 = new THREE.Vector3().setFromMatrixColumn(
        this.camera.matrixWorld,
        1,
      );
    if (arg265) {
      if (local371 && !local374 && !local370.length) {
        let local418 = fn18([local371], local377, local378, local372);
        local373 =
          Math.max(
            local418.maxY - local418.minY,
            (local418.maxX - local418.minX) / local367,
            30,
          ) * 1.2;
      }
    } else {
      let local419 = fn18(local363, local377, local378, local372);
      (local372
        .addScaledVector(local377, (local419.minX + local419.maxX) / 2)
        .addScaledVector(local378, (local419.minY + local419.maxY) / 2),
        (local373 =
          Math.max(
            local419.maxY - local419.minY,
            (local419.maxX - local419.minX) / local367,
            20,
          ) * 1.2));
    }
    (arg265 ||
      ((local373 /= this.zoomScale),
      local372
        .addScaledVector(local377, (-this.panX * local373 * local367) / arg263)
        .addScaledVector(local378, (this.panY * local373) / arg264)),
      this.camera.position
        .copy(local372)
        .addScaledVector(local376, local375 * 2),
      this.camera.lookAt(local372),
      (this.camera.left = (-local373 * local367) / 2),
      (this.camera.right = (local373 * local367) / 2),
      (this.camera.top = local373 / 2),
      (this.camera.bottom = -local373 / 2),
      (this.camera.near = 0.1),
      (this.camera.far = Math.max(local375 * 6, 1000)),
      this.camera.updateProjectionMatrix(),
      this.renderer.setSize(arg263, arg264));
    let local379 = [],
      local380 = [],
      local381 = this.objects.get(
        this.members.get(arg266.find((arg289) => this.members.has(arg289)))
          ?.parentId,
      ),
      local382 = local374 || local381 || null,
      local383 = [...local361].some((arg290) => this.members.has(arg290));
    for (let local420 of local363)
      ((arg265 && local382 && local420 !== local382) ||
        (!arg265 &&
          local383 &&
          ["panel", "face"].includes(
            this.entities.get(local420.userData.entityId)?.type,
          ))) &&
        local420.traverse((arg291) => {
          if (!(!arg291.isMesh || arg291.isLineSegments2)) {
            for (let local421 of [
              arg291.material,
              ...arg291.children
                .filter((arg292) => arg292.userData.manualEdge)
                .map((arg293) => arg293.material),
            ])
              (local379.push([
                local421,
                local421.transparent,
                local421.opacity,
                local421.depthWrite,
                local421.visible,
              ]),
                (local421.transparent = true),
                (local421.opacity = local421 === arg291.material ? 0.16 : 0),
                (local421.depthWrite = false),
                (local421.visible = local421 === arg291.material),
                (local421.needsUpdate = true));
          }
        });
    (arg265 &&
      local374 &&
      local374.traverse((arg294) => {
        if (!(!arg294.isMesh || arg294.isLineSegments2)) {
          (local380.push([arg294.material, arg294.material.color.clone()]),
            arg294.material.color.set(3563409));
          for (let local422 of arg294.children)
            local422.userData.manualEdge &&
              (local380.push([
                local422.material,
                local422.material.color.clone(),
              ]),
              local422.material.color.set(1522278));
        }
      }),
      this.renderer.render(this.scene, this.camera));
    for (let [local423, local424] of local380) local423.color.copy(local424);
    for (let [local425, local426, local427, local428, local429] of local379)
      ((local425.transparent = local426),
        (local425.opacity = local427),
        (local425.depthWrite = local428),
        (local425.visible = local429),
        (local425.needsUpdate = true));
    for (let [local430, local431] of local364) local430.material = local431;
    let local384 = document.createElement("canvas");
    ((local384.width = arg263), (local384.height = arg264));
    let local385 = local384.getContext("2d");
    (local385.drawImage(this.renderer.domElement, 0, 0),
      (local385.font = '14px "Microsoft YaHei",sans-serif'));
    let local386 = [];
    for (let [local432, local433] of Object.entries(arg270)) {
      let local434 =
        this.objects.get(local432) ||
        this.objects.get(this.members.get(local432)?.parentId);
      if (!local434?.visible || !local360.has(local432)) continue;
      let local435 = this.members.get(local432),
        local436 = local435 ? fn16(local434, local435) : fn15(local434);
      if (local436.isEmpty()) continue;
      let local437 = local436
          .getCenter(new THREE.Vector3())
          .project(this.camera),
        local438 = ((local437.x + 1) * arg263) / 2,
        local439 = ((1 - local437.y) * arg264) / 2;
      if (
        local438 < 0 ||
        local438 > arg263 ||
        local439 < 0 ||
        local439 > arg264
      )
        continue;
      let local440 = String(local433),
        local441 = Math.max(30, local385.measureText(local440).width + 12),
        local442 = Math.max(
          local441 / 2 + 4,
          Math.min(
            arg263 - local441 / 2 - 4,
            local438 + (local386.length % 2 ? 58 : -58),
          ),
        ),
        local443 = Math.max(18, Math.min(arg264 - 18, local439 - 32));
      for (
        let local444 = 0;
        local444 < 10 &&
        local386.some(
          (arg295) =>
            Math.abs(arg295.x - local442) < (arg295.w + local441) / 2 + 5 &&
            Math.abs(arg295.y - local443) < 27,
        );
        local444++
      )
        local443 = Math.max(
          18,
          Math.min(
            arg264 - 18,
            local443 + (local444 % 2 ? 1 : -1) * (local444 + 1) * 25,
          ),
        );
      (local386.push({
        x: local442,
        y: local443,
        w: local441,
      }),
        (local385.strokeStyle = "#67737c"),
        (local385.fillStyle = "#26313a"),
        local385.beginPath(),
        local385.moveTo(local438, local439),
        local385.lineTo(local442, local443),
        local385.stroke(),
        (local385.fillStyle = "white"),
        local385.fillRect(local442 - local441 / 2, local443 - 12, local441, 24),
        local385.strokeRect(
          local442 - local441 / 2,
          local443 - 12,
          local441,
          24,
        ),
        (local385.fillStyle = "#26313a"),
        (local385.textAlign = "center"),
        (local385.textBaseline = "middle"),
        local385.fillText(local440, local442, local443));
    }
    if (arg277 && arg272 && !arg265 && !arg268) {
      let fn66 = (arg296, arg297, arg298) =>
          new THREE.Vector3(arg296, arg297, arg298),
        fn67 = (arg299) => {
          let local448 = arg299.clone().project(this.camera);
          return [
            ((local448.x + 1) * arg263) / 2,
            ((1 - local448.y) * arg264) / 2,
          ];
        },
        local445 = [
          {
            label: "外宽",
            a: fn66(local365.min.x, local365.min.y, local365.min.z),
            b: fn66(local365.max.x, local365.min.y, local365.min.z),
            value: local365.max.x - local365.min.x,
          },
          {
            label: "外深",
            a: fn66(local365.max.x, local365.min.y, local365.min.z),
            b: fn66(local365.max.x, local365.max.y, local365.min.z),
            value: local365.max.y - local365.min.y,
          },
          {
            label: "外高",
            a: fn66(local365.max.x, local365.max.y, local365.min.z),
            b: fn66(local365.max.x, local365.max.y, local365.max.z),
            value: local365.max.z - local365.min.z,
          },
        ].map((arg300) => ({
          ...arg300,
          overall: true,
        })),
        local446 = Array.from(
          {
            length: 8,
          },
          (arg301, arg302) =>
            fn67(
              fn66(
                arg302 & 1 ? local365.max.x : local365.min.x,
                arg302 & 2 ? local365.max.y : local365.min.y,
                arg302 & 4 ? local365.max.z : local365.min.z,
              ),
            ),
        ),
        local447 = {
          minX: Math.min(...local446.map((arg303) => arg303[0])),
          maxX: Math.max(...local446.map((arg304) => arg304[0])),
        };
      fn19(local385, [...local445, ...arg276], {
        width: arg263,
        height: arg264,
        project: fn67,
        modelBounds: local447,
      });
    }
    if (arg272 && !arg265 && !arg268 && !arg277) {
      let fn68 = (arg305, arg306, arg307) => {
          let local450 = new THREE.Vector3(arg305, arg306, arg307).project(
            this.camera,
          );
          return [
            ((local450.x + 1) * arg263) / 2,
            ((1 - local450.y) * arg264) / 2,
          ];
        },
        fn69 = (arg308) => Number(arg308.toFixed(1)),
        local449 = [
          [
            [local365.min.x, local365.min.y, local365.min.z],
            [local365.max.x, local365.min.y, local365.min.z],
            "外宽 " + fn69(local365.max.x - local365.min.x) + " mm",
          ],
          [
            [local365.max.x, local365.min.y, local365.min.z],
            [local365.max.x, local365.max.y, local365.min.z],
            "外深 " + fn69(local365.max.y - local365.min.y) + " mm",
          ],
          [
            [local365.max.x, local365.max.y, local365.min.z],
            [local365.max.x, local365.max.y, local365.max.z],
            "外高 " + fn69(local365.max.z - local365.min.z) + " mm",
          ],
        ];
      local385.font = '13px "Microsoft YaHei",sans-serif';
      for (let [local451, local452, local453] of local449) {
        let local454 = fn68(...local451),
          local455 = fn68(...local452),
          local456 = local455[0] - local454[0],
          local457 = local455[1] - local454[1],
          local458 = Math.hypot(local456, local457);
        if (local458 < 28) continue;
        let local459 = 15,
          local460 = -local457 / local458,
          local461 = local456 / local458,
          local462 = local454[0] + local460 * local459,
          local463 = local454[1] + local461 * local459,
          local464 = local455[0] + local460 * local459,
          local465 = local455[1] + local461 * local459;
        ((local385.strokeStyle = "#59636d"),
          (local385.fillStyle = "#26313a"),
          (local385.lineWidth = 1),
          local385.beginPath(),
          local385.moveTo(local454[0], local454[1]),
          local385.lineTo(local462 + local460 * 7, local463 + local461 * 7),
          local385.moveTo(local455[0], local455[1]),
          local385.lineTo(local464 + local460 * 7, local465 + local461 * 7),
          local385.moveTo(local462, local463),
          local385.lineTo(local464, local465),
          local385.stroke());
        let local466 = (local462 + local464) / 2,
          local467 = (local463 + local465) / 2,
          local468 = local385.measureText(local453).width + 8;
        ((local385.fillStyle = "#fff"),
          local385.fillRect(
            local466 - local468 / 2,
            local467 - 10,
            local468,
            20,
          ),
          (local385.fillStyle = "#26313a"),
          (local385.textAlign = "center"),
          (local385.textBaseline = "middle"),
          local385.fillText(local453, local466, local467));
      }
      for (let local469 of arg277 || arg276.length
        ? []
        : (this.measure(arg262)?.clearances || []).slice(0, 5)) {
        let local470 = fn68(local469.x, local469.y, local469.lowerZ),
          local471 = fn68(local469.x, local469.y, local469.upperZ),
          local472 = local471[0] - local470[0],
          local473 = local471[1] - local470[1],
          local474 = Math.hypot(local472, local473);
        if (local474 < 18) continue;
        let local475 = -local473 / local474,
          local476 = local472 / local474,
          local477 = 13,
          local478 = local470[0] + local475 * local477,
          local479 = local470[1] + local476 * local477,
          local480 = local471[0] + local475 * local477,
          local481 = local471[1] + local476 * local477,
          local482 =
            "净空 " +
            local469.from +
            "→" +
            local469.to +
            "  " +
            fn69(local469.mm) +
            " mm";
        ((local385.strokeStyle = "#65717c"),
          local385.beginPath(),
          local385.moveTo(local470[0], local470[1]),
          local385.lineTo(local478, local479),
          local385.moveTo(local471[0], local471[1]),
          local385.lineTo(local480, local481),
          local385.moveTo(local478, local479),
          local385.lineTo(local480, local481),
          local385.stroke());
        let local483 = (local478 + local480) / 2,
          local484 = (local479 + local481) / 2,
          local485 = local385.measureText(local482).width + 8;
        ((local385.fillStyle = "#fff"),
          local385.fillRect(
            local483 - local485 / 2,
            local484 - 10,
            local485,
            20,
          ),
          (local385.fillStyle = "#26313a"),
          (local385.textAlign = "center"),
          (local385.textBaseline = "middle"),
          local385.fillText(local482, local483, local484));
      }
    }
    if (
      ((this.lastCallouts = arg275
        .map((arg309) => {
          let local486 = this.members.get(arg309),
            local487 = this.objects.get(local486?.parentId || arg309);
          if (!local487?.visible) return null;
          let local488 = local486 ? fn16(local487, local486) : fn15(local487);
          if (local488.isEmpty()) return null;
          let local489 = local488
            .getCenter(new THREE.Vector3())
            .project(this.camera);
          return {
            id: arg309,
            x: (local489.x + 1) / 2,
            y: (1 - local489.y) / 2,
          };
        })
        .filter(Boolean)),
      arg276.length && !arg277)
    ) {
      let fn70 = (arg310) => {
        let local490 = arg310.clone().project(this.camera);
        return [
          ((local490.x + 1) * arg263) / 2,
          ((1 - local490.y) * arg264) / 2,
        ];
      };
      ((local385.font = arg277
        ? '600 17px "Microsoft YaHei",sans-serif'
        : '13px "Microsoft YaHei",sans-serif'),
        (local385.textBaseline = "middle"));
      for (let [local491, local492] of arg276.entries()) {
        let local493 = fn70(local492.a),
          local494 = local492.b ? fn70(local492.b) : local493;
        if (
          !local493.every(Number.isFinite) ||
          !local494.every(Number.isFinite) ||
          local493[0] < 0 ||
          local493[0] > arg263 ||
          local493[1] < 0 ||
          local493[1] > arg264 ||
          !Number.isFinite(local492.value)
        )
          continue;
        let local495 = Number(local492.value.toFixed(1)),
          local496 = arg277
            ? local492.label ||
              (local492.kind === "level"
                ? "距底 " + local495 + " mm"
                : local495 + " mm")
            : local492.kind === "level"
              ? "Z " + local495 + " mm"
              : "净空 " + local495 + " mm";
        if (arg277 && local492.kind === "net-segment" && local492.b) {
          let local502 = Math.hypot(
            local494[0] - local493[0],
            local494[1] - local493[1],
          );
          if (local502 < 20) continue;
          let local503 = local492.offset?.isVector3
              ? fn70(local492.a.clone().add(local492.offset)).map(
                  (arg311, arg312) => arg311 - local493[arg312],
                )
              : [
                  (28 * (local494[1] - local493[1])) / local502,
                  (-28 * (local494[0] - local493[0])) / local502,
                ],
            local504 = [local493[0] + local503[0], local493[1] + local503[1]],
            local505 = [local494[0] + local503[0], local494[1] + local503[1]];
          if (!local503.every(Number.isFinite)) continue;
          ((local385.strokeStyle = "#28679d"),
            (local385.lineWidth = 1.5),
            local385.setLineDash([]),
            local385.beginPath(),
            local385.moveTo(local493[0], local493[1]),
            local385.lineTo(local504[0], local504[1]),
            local385.moveTo(local494[0], local494[1]),
            local385.lineTo(local505[0], local505[1]),
            local385.stroke(),
            local385.setLineDash([7, 5]),
            local385.beginPath(),
            local385.moveTo(local504[0], local504[1]),
            local385.lineTo(local505[0], local505[1]),
            local385.stroke(),
            local385.setLineDash([]));
          let local506 = (local505[0] - local504[0]) / local502,
            local507 = (local505[1] - local504[1]) / local502;
          for (let [local511, local512] of [
            [local504, 1],
            [local505, -1],
          ])
            (local385.beginPath(),
              local385.moveTo(local511[0], local511[1]),
              local385.lineTo(
                local511[0] + local512 * local506 * 11 - local507 * 4,
                local511[1] + local512 * local507 * 11 + local506 * 4,
              ),
              local385.lineTo(
                local511[0] + local512 * local506 * 11 + local507 * 4,
                local511[1] + local512 * local507 * 11 - local506 * 4,
              ),
              local385.closePath(),
              (local385.fillStyle = "#28679d"),
              local385.fill());
          let local508 = (local504[0] + local505[0]) / 2,
            local509 = (local504[1] + local505[1]) / 2,
            local510 =
              Math.abs(local505[1] - local504[1]) >
              Math.abs(local505[0] - local504[0]) * 1.5;
          (local385.save(),
            local385.translate(local508, local509),
            local510 && local385.rotate(-Math.PI / 2),
            (local385.textAlign = "center"),
            (local385.lineWidth = 5),
            (local385.strokeStyle = "#f8f7f4"),
            local385.strokeText(local496, 0, -12),
            (local385.fillStyle = "#1e5f96"),
            local385.fillText(local496, 0, -12),
            local385.restore());
          continue;
        }
        let local497 = Math.max(
            78,
            Math.min(arg263 - 78, local493[0] + (local491 % 2 ? 26 : -26)),
          ),
          local498 = (local493[1] + local494[1]) / 2,
          local499 = "#1e5f96";
        ((local385.strokeStyle = local499),
          (local385.lineWidth = 1.4),
          local385.setLineDash(local492.kind === "level" ? [] : [6, 4]),
          local385.beginPath(),
          local385.moveTo(local493[0], local493[1]),
          local385.lineTo(local497, local493[1]),
          local492.b &&
            (local385.moveTo(local494[0], local494[1]),
            local385.lineTo(local497, local494[1]),
            local385.moveTo(local497, local493[1]),
            local385.lineTo(local497, local494[1])),
          local385.stroke(),
          local385.setLineDash([]));
        let local500 = Math.max(12, Math.min(arg264 - 12, local498)),
          local501 = Math.max(
            6,
            Math.min(
              arg263 - local385.measureText(local496).width - 6,
              local497 + 7,
            ),
          );
        ((local385.textAlign = "left"),
          (local385.lineWidth = 5),
          (local385.strokeStyle = arg277 ? "#f8f7f4" : "#fff"),
          local385.strokeText(local496, local501, local500),
          (local385.fillStyle = local499),
          local385.fillText(local496, local501, local500));
      }
    }
    let local387 = local384.toDataURL("image/png");
    for (let [local513, local514] of local366) local513.position.copy(local514);
    return local387;
  }
  ["dispose"]() {
    if (!this.disposed) {
      this.disposed = true;
      for (let local515 of this.objects.values())
        this.geometry.disposeObject(local515);
      for (let local516 of this.reportMaterials)
        (local516.map?.dispose(), local516.dispose());
      this.reportMaterials.clear();
      for (let local517 of this.geometry.cache.values())
        for (let local518 of local517)
          (local518.geometry.dispose(),
            local518.edges.dispose(),
            local518.topology?.dispose?.());
      for (let local519 of this.extraGeometry) local519.dispose();
      for (let local520 of this.extraMaterials) local520.dispose();
      (this.extraMaterials.clear(),
        this.renderer.dispose(),
        this.renderer.forceContextLoss(),
        this.scene.clear());
    }
  }
};
import * as THREE_2 from "three";
function fn20(arg313, arg314, arg315) {
  let local521 = new Map(arg313.entities.map((arg316) => [arg316.id, arg316])),
    local522 = new Map(
      arg314.virtualMembers.map((arg317) => [arg317.id, arg317.parentId]),
    ),
    local523 = new Map(
      (arg313.connections || []).map((arg318) => [arg318.id, arg318]),
    ),
    local524 = arg314.stale ? null : arg313.assemblyManual?.overrides,
    local525 = new Map(
      arg314.bom.rows.map((arg319) => [arg319.position, arg319.sourceKey]),
    ),
    local526 = new Map(
      arg315.rows.flatMap((arg320) =>
        (arg320.sourceRows || [arg320]).map((arg321) => [
          arg321.sourceKey,
          arg320.position,
        ]),
      ),
    ),
    local527 = [];
  for (let local528 of arg314.steps) {
    let local529 = local524?.[local528.id],
      local530 = local528.id.startsWith("entity:")
        ? local528.id.slice(7)
        : null,
      local531 = local521.get(local522.get(local530) || local530),
      local532 = arg313.definitions[local531?.componentId],
      local533 = local523.get(local528.connectionIds[0]),
      local534 = "components",
      local535 = "安装其余构件";
    local529?.title !== void 0 || local529?.note !== void 0
      ? ((local534 = local528.id), (local535 = local528.title))
      : local528.id === "unassigned"
        ? ((local534 = local528.id), (local535 = "核对未归入步骤的物料"))
        : local532?.drawerSpec
          ? ((local534 = local531.id), (local535 = "组装并安装抽屉"))
          : local531?.type === "panel" ||
              local531?.type === "face" ||
              local532?.kind === "board"
            ? ((local534 = "boards"), (local535 = "安装层板与板件"))
            : local533?.kind === "end-cap"
              ? ((local534 = "end-cap"), (local535 = "安装端盖"))
              : local533
                ? ((local534 = "frame"), (local535 = "组装型材框架"))
                : local532?.kind === "profile" &&
                  ((local534 = "profiles"), (local535 = "放置其余型材"));
    let local536 = local527.at(-1);
    local536?.phase !== local534 &&
      ((local536 = {
        phase: local534,
        title: local535.slice(0, 240),
        note: local529?.note?.slice(0, 2000) || "",
        items: new Map(),
      }),
      local527.push(local536));
    for (let local537 of local528.allocations) {
      let local538 = local526.get(local525.get(local537.position));
      if (!Number.isInteger(local538)) continue;
      let local539 = local538 + ":" + local537.unit,
        local540 = local536.items.get(local539);
      local536.items.set(local539, {
        position: local538,
        unit: local537.unit,
        quantity: (local540?.quantity || 0) + local537.quantity,
      });
    }
  }
  return local527.map(({ title: arg322, note: arg323, items: arg324 }) => ({
    title: arg322,
    note: arg323,
    items: [...arg324.values()].sort(
      (arg325, arg326) => arg325.position - arg326.position,
    ),
  }));
}
async function fn21(
  arg327,
  { doc: arg328, assets: arg329, state: arg330 = arg327.document.read() } = {},
) {
  let local541 = arg327.viewport.app,
    local542 = fn13(arg330, {
      recipes: local541.connectionRecipes,
    }),
    local543 =
      arg328 ||
      machiningFeatures_buildPurchasePlan(
        local542.bom,
        machiningFeatures_reconcilePurchaseOverrides(
          local542.bom,
          arg330.bomPurchase,
        ).purchase,
      ),
    local544 = new Class1(arg330, local541, local542.bom);
  try {
    await local544.prepare({
      sheetStyle: true,
    });
    let local545 = arg330.entities
      .filter(
        (arg331) =>
          ["component", "panel", "face"].includes(arg331.type) &&
          !arg331.hidden,
      )
      .map((arg332) => arg332.id);
    if (!local545.length) throw Error("当前工程没有可展示的实体");
    let local546 = local543.rows
        .filter((arg333) => Number.isInteger(arg333.position))
        .map((arg334) => ({
          position: arg334.position,
          section: arg334.section,
          ids: [
            ...(arg334.members || []).map((arg335) => arg335.id),
            ...(arg334.records || []).flatMap(
              (arg336) => local544.connectionIds.get(arg336.id) || [],
            ),
          ],
        })),
      local547 = (arg330.connections || []).map((arg337) => arg337.id),
      local548 = [...new Set(local546.flatMap((arg338) => arg338.ids))],
      fn71 = (arg339, arg340, arg341) => {
        let local554 = local544.render(local545, {
            sheetStyle: true,
            cameraView: arg340,
            highlightIds: [],
            connectionIds: local547,
            ...arg341,
          }),
          local555 = new Map(
            local544.lastCallouts
              .filter(
                (arg342) =>
                  arg342.x >= 0 &&
                  arg342.x <= 1 &&
                  arg342.y >= 0 &&
                  arg342.y <= 1,
              )
              .map((arg343) => [arg343.id, arg343]),
          ),
          local556 = local546.flatMap(
            ({ position: arg344, ids: arg345, section: arg346 }) => {
              if (arg339 === "assembly" && arg346 === "accessories") return [];
              let local557 = arg345
                .map((arg347) => local555.get(arg347))
                .find(Boolean);
              return local557
                ? [
                    {
                      position: arg344,
                      x: local557.x,
                      y: local557.y,
                    },
                  ]
                : [];
            },
          );
        return {
          kind: arg339,
          view: arg340,
          image: local554,
          callouts: local556,
        };
      },
      local549 = arg330.entities
        .filter(
          (arg348) =>
            !arg348.hidden &&
            arg330.definitions[arg348.componentId]?.kind === "profile" &&
            Number.isFinite(arg348.length),
        )
        .map((arg349) => ({
          entity: arg349,
          frame: geometryCore_O(arg349, arg330.definitions[arg349.componentId]),
        }))
        .filter((arg350) => Math.abs(arg350.frame.axis.z) > 0.999),
      local550 = local544.measure(local545),
      local551 = local550?.layers || [],
      fn72 = (arg351) => {
        if (!["front", "left"].includes(arg351) || !local549.length) return [];
        let local558 = arg351 === "front" ? "y" : "x",
          local559 = Math.min(
            ...local549.map((arg352) => arg352.frame.start[local558]),
          ),
          local560 = local549.filter(
            (arg353) => Math.abs(arg353.frame.start[local558] - local559) < 0.5,
          ),
          local561 = local560.flatMap(({ entity: arg354 }) =>
            dimensionGeometry_a(arg330, {
              selectedIds: [arg354.id],
              limit: 1 / 0,
            }).filter(
              (arg355) => arg355.kind === "net-segment" && arg355.value > 10,
            ),
          ),
          local562 = {
            ...arg330,
            entities: arg330.entities.filter(
              (arg356) =>
                !arg356.hidden &&
                arg330.definitions[arg356.componentId]?.kind === "profile",
            ),
          },
          local563 = local550?.datumZ || 0,
          local564 =
            arg351 === "front"
              ? [0, local559 - 10000, local563]
              : [local559 - 10000, 0, local563],
          local565 = dimensionAnchors_collectAutoDimensionGroups(local562, {
            cameraPosition: local564,
          }).flatMap((arg357) =>
            arg357.dimensions
              .filter(
                (arg358) => arg358.kind === "net-u" || arg358.kind === "net-v",
              )
              .map((arg359) => {
                let local569 = new THREE_2.Vector3(
                    ...arg359.endpoints[0].point,
                  ),
                  local570 = new THREE_2.Vector3(...arg359.endpoints[1].point);
                return {
                  kind: "net-segment",
                  a: local569,
                  b: local570,
                  value: local569.distanceTo(local570),
                  offset: new THREE_2.Vector3(...arg359.offset),
                };
              }),
          ),
          local566 = arg351 === "front" ? "x" : "y",
          local567 = new Set(),
          local568 = local561.filter((arg360) => {
            if (
              local565.some(
                (arg361) =>
                  Math.abs(arg361.a.z - arg361.b.z) > 10 &&
                  Math.abs(
                    Math.min(arg361.a.z, arg361.b.z) -
                      Math.min(arg360.a.z, arg360.b.z),
                  ) < 1 &&
                  Math.abs(
                    Math.max(arg361.a.z, arg361.b.z) -
                      Math.max(arg360.a.z, arg360.b.z),
                  ) < 1,
              )
            )
              return false;
            let local571 = [
              Math.min(arg360.a.z, arg360.b.z),
              Math.max(arg360.a.z, arg360.b.z),
            ]
              .map(Math.round)
              .join(":");
            return local567.has(local571)
              ? false
              : (local567.add(local571),
                Math.abs(arg360.a[local566] - arg360.b[local566]) < 1);
          });
        return local565.length || local568.length
          ? [...local565, ...local568]
          : local551.map((arg362) => ({
              kind: "level",
              value: arg362.upper - local563,
              a: new THREE_2.Vector3(
                (arg362.parts[0].bounds.min.x + arg362.parts[0].bounds.max.x) /
                  2,
                (arg362.parts[0].bounds.min.y + arg362.parts[0].bounds.max.y) /
                  2,
                arg362.upper,
              ),
            }));
      },
      local552 = await fn22(arg329?.images),
      fn73 = (arg363) =>
        Object.fromEntries(
          local543.rows
            .filter(
              (arg364) =>
                arg364.section === arg363 &&
                /^data:image\/png;base64,/.test(local552[arg364.position]),
            )
            .map((arg365) => [arg365.position, local552[arg365.position]]),
        ),
      local553 = {
        boardImages: fn73("boards"),
        profileImages: fn73("profiles"),
        steps: fn20(arg330, local542, local543),
        guide: machiningPlan_g(arg330, local543),
        pages: [
          fn71("exploded", "iso", {
            width: 1440,
            height: 930,
            explode: true,
            explodeScale: 0.12,
            calloutIds: local548,
          }),
          fn71("assembly", "iso", {
            width: 1440,
            height: 860,
            showDimensions: true,
            calloutIds: local548,
          }),
          ...["front", "left", "top"].map((arg366) =>
            fn71("assembly", arg366, {
              width: 1280,
              height: 800,
              showDimensions: true,
              dimensionSegments: fn72(arg366),
            }),
          ),
        ],
      };
    return {
      bom: local543,
      appendix: local553,
    };
  } finally {
    local544.dispose();
  }
}
async function fn22(arg367 = {}) {
  let local572 = await Promise.all(
    Object.entries(arg367).map(async ([arg368, arg369]) => {
      if (/^data:image\/(?:png|jpe?g|webp);base64,/i.test(arg369))
        return [arg368, arg369];
      try {
        let local573 = new URL(arg369, location.href);
        if (
          local573.origin !== location.origin ||
          !local573.pathname.startsWith("/assets/")
        )
          return null;
        let local574 = await fetch(local573, {
            redirect: "error",
          }),
          local575 = await local574.blob();
        return !local574.ok || !/^image\/(?:png|jpeg|webp)$/.test(local575.type)
          ? null
          : [
              arg368,
              await new Promise((arg370, arg371) => {
                let local576 = new FileReader();
                ((local576.onload = () => arg370(local576.result)),
                  (local576.onerror = arg371),
                  local576.readAsDataURL(local575));
              }),
            ];
      } catch {
        return null;
      }
    }),
  );
  return Object.fromEntries(local572.filter(Boolean));
}
async function fn23(arg372, arg373 = {}) {
  let local577 = arg373.state || arg372.document.read();
  if (!(await reportAccess_canPreviewReports(local577)))
    return reportAccess_showReportExportRequiredDialog(arg372, "安装示例");
  let local578 = window.desktop,
    local579 = local578?.openAssemblyExample
      ? null
      : window.open("about:blank", "_blank", "popup"),
    local580 = false,
    local581 = arg372.on("project-context", () => {
      ((local580 = true), local579?.close());
    });
  try {
    if (!local578?.openAssemblyExample && !local579)
      throw Error("请允许打开安装示例窗口");
    local579 &&
      ((local579.opener = null),
      (local579.document.title = "安装示例与物料清单"),
      (local579.document.body.textContent = "正在生成当前工程视图…"));
    let { bom: local582, appendix: local583 } = await fn21(arg372, {
        ...arg373,
        state: local577,
      }),
      local584 = arg373.assets || arg373.assetsFor?.(local582, local577),
      local585 = await fn22(local584?.images);
    if (local580 || local579?.closed) return null;
    let local586 = machiningPlan_r(local582, {
      appendix: local583,
      images: local585,
    });
    return (
      local578?.openAssemblyExample
        ? await local578.openAssemblyExample(local586, {
            projectId: local577.licenseProjectId,
            snapshot: local577,
          })
        : (local579.document.open(),
          local579.document.write(local586),
          local579.document.close()),
      {
        appendix: local583,
      }
    );
  } catch (local587) {
    return (local579?.close(), arg372.ui.message(local587.message, true), null);
  } finally {
    local581();
  }
}
var value7 = "/assets/hardware-originals/threaded-rod-reference.jpg",
  value8 = "/assets/hardware-originals/button-head-screw-reference.jpg",
  value9 = "/assets/hardware-originals/shaft-rod-reference.jpg",
  value10 = "/assets/hardware-originals/shaft-support-shf-reference.jpg",
  value11 = "/assets/hardware-originals/shaft-support-sk-reference.jpg",
  value12 = "/assets/hardware-originals/shaft-cross-clamp-dfv-reference.jpg",
  value13 = "/assets/hardware-originals/slot-angle-eu-reference.jpg",
  value14 = "/assets/hardware-originals/corner-bracket-eu-reference.jpg",
  value15 = "/assets/hardware-originals/t-nut-eu-reference.jpg",
  value16 = "/assets/hardware-originals/self-tapping-screw-m4.jpg",
  value17 = {
    2020: "/assets/hardware-originals/flat-plate-l-2020.jpg",
    3030: "/assets/hardware-originals/flat-plate-l-3030.jpg",
    4040: "/assets/hardware-originals/flat-plate-l-4040.jpg",
  },
  value18 = {
    t_bar_001: "/assets/hardware-originals/handle-001-reference.jpg",
    knob_101: "/assets/hardware-originals/handle-101-reference.jpg",
    plate_u_224: "/assets/hardware-originals/handle-224-reference.jpg",
  };
function fn24(arg374, arg375, arg376, arg377 = {}, arg378 = {}) {
  let local588 =
    /(?:screw|nut)$/.test(arg374.kind || "") ||
    (arg374.kind === "planned" && /螺丝|螺钉|螺母/.test(arg374.name || ""));
  if (arg374.kind === "drawer-handle") {
    let local592 = String(arg374.code || "");
    return {
      src: local592.includes("HANDLE-101")
        ? value18.knob_101
        : local592.includes("HANDLE-224")
          ? value18.plate_u_224
          : value18.t_bar_001,
      note: "拉手款式外观参考图；颜色、孔距与数量以本行清单为准",
      original: true,
    };
  }
  if (arg374.kind === "shaft-guard-rod")
    return {
      src: value9,
      note: "光轴外观参考图；直径和下料长度以本行清单为准",
      original: true,
    };
  if (arg374.kind === "shaft-guard-support")
    return {
      src: String(arg374.code).startsWith("SK") ? value11 : value10,
      note: "光轴支撑座外观参考图；型号和孔径以本行清单为准",
      original: true,
    };
  if (arg374.kind === "shaft-guard-cross-clamp")
    return {
      src: value12,
      note: "光轴十字固定夹实物参考图；孔径、外方与孔距以本行规格为准",
      original: true,
    };
  if (
    arg374.kind === "spring-clip-kit" ||
    (arg374.kind === "planned" && /^弹性扣件(?:\s|$)/.test(arg374.name || ""))
  ) {
    let local593 =
        (arg374.name || "") +
        " " +
        (arg374.code || "") +
        " " +
        (arg374.accessorySpec || ""),
      local594 = local593.match(/OB(20|30|40)/i)?.[1],
      local595 =
        arg374.accessorySeries ||
        local593.match(/(2020|3030|4040)/)?.[1] ||
        (local594 ? local594.repeat(2) : "3030");
    return {
      src: "/assets/hardware-originals/spring-clip-kit-" + local595 + ".jpg",
      note: "欧标" + local595 + "弹性扣件套装示意图（含扣件与配套螺丝）",
      original: true,
    };
  }
  if (arg374.kind === "local-floor-product") {
    let local596 = geometryCore_fa[arg374.code],
      local597 = local596?.sourceImage;
    return local596?.type === "foot"
      ? {
          src: geometryCore_ea,
          note: "脚杯外观参考图；直径、螺纹和数量以本行清单为准",
          original: true,
        }
      : local597
        ? {
            src: "/assets/local-floor-products/" + local597 + ".jpg",
            note: "用户提供的单只商品原图；每放置 1 只按 1 件计数",
            original: true,
          }
        : null;
  }
  if (
    /HANDLE-6834|6834.*拉手/i.test(
      (arg374.code || "") + " " + (arg374.name || ""),
    )
  )
    return {
      src: "/assets/hardware-originals/handle-6834-reference.jpg",
      note: "6834 弯管拉手实物参考图",
      original: true,
    };
  if (arg374.kind === "aluminum-hinge-kit")
    return {
      src: "/assets/hardware-originals/aluminum-hinge-eu.jpg",
      note: "欧标外装铝合页实物白底参考图",
      original: true,
    };
  if (
    arg374.kind === "wood-hinge-self-tapping-screw" ||
    /自攻螺丝|自攻钉/i.test(
      (arg374.name || "") +
        " " +
        (arg374.code || "") +
        " " +
        (arg374.accessorySpec || ""),
    )
  )
    return {
      src: value16,
      note: "304不锈钢圆头内六角自攻螺丝白底参考图；规格与长度以本行清单为准",
      original: true,
    };
  if (/^(?:无头)?全牙(?:螺杆|紧定螺丝)(?:\s|$)/.test(arg374.name || ""))
    return {
      src: value7,
      note: "全牙螺杆外观参考图；直径和长度以本行清单为准",
      original: true,
    };
  if (
    /半圆头|(?:ISO|WN)[\s-]*7380/i.test(
      (arg374.name || "") + " " + (arg374.code || ""),
    )
  )
    return {
      src: value8,
      note: "半圆头内六角螺丝外观参考图；规格以本行清单为准",
      original: true,
    };
  if (["drawer-slide", "drawer-slide-pair"].includes(arg374.kind))
    return {
      src: "/assets/hardware-originals/side-mount-slide-reference.jpg",
      note: "用户提供的三节侧装滑轨外观照片；实际型号、长度及孔位以本行清单和模型为准",
      original: true,
    };
  if (["drawer-rail-screw", "rail-screw"].includes(arg374.kind))
    return {
      src: "/assets/hardware-illustrations/drawer-rail-screw-style-m8x12-reference.png",
      note: "用户原图为 M8×12 沉头款式；本行 M4 规格以清单为准",
      original: true,
    };
  if (
    arg374.kind === "end-cap-screw" ||
    /倒边内六角|USER-BEVELED-HEX/i.test(
      (arg374.code || "") + " " + (arg374.name || ""),
    )
  )
    return {
      src: "/assets/hardware-illustrations/drawer-rail-screw-style-m8x12-reference.png",
      note: "端盖倒边/沉头内六角螺丝外观参考图；规格以本行清单为准",
      original: true,
    };
  if (
    ["door-screw", "shaft-guard-screw"].includes(arg374.kind) ||
    (["planned", "component"].includes(arg374.kind) &&
      /DIN[\s-]*912|杯头|内六角螺丝/i.test(
        (arg374.code || "") + " " + (arg374.name || ""),
      ))
  )
    return {
      src: "/assets/hardware-illustrations/din912-style-m6x12-reference.png",
      note: "用户原图为 M6×12 杯头款式；本行规格以清单为准",
      original: true,
    };
  if (arg374.kind === "shaft-guard-nut")
    return {
      src: value15,
      note: "欧标 T 型螺母实物参考图；系列与螺纹以本行清单为准",
      original: true,
    };
  if (["drawer-threeway-kit", "cube-connector-kit"].includes(arg374.kind)) {
    if (arg374.code === "USER-CUBE-2020")
      return {
        src: "/assets/hardware-illustrations/drawer-cube-2020.png",
        note: "用户提供的白底商品渲染图，非实物拍摄；型号和数量以本行清单为准",
        original: true,
      };
    let local598 = String(arg374.code || "").match(/(?:3030|4040)$/)?.[0];
    if (local598)
      return {
        src: "/assets/cad-illustrations/cube-" + local598 + ".png",
        note:
          "欧标" + local598 + "三通连接件外观参考图；型号和数量以本行清单为准",
      };
  }
  if (["drawer-shelf-support-kit", "shelf-support-kit"].includes(arg374.kind)) {
    let local599 = String(arg374.code || "").match(/(?:2020|3030|4040)$/)?.[0];
    if (local599)
      return {
        src:
          "/assets/hardware-illustrations/drawer-shelf-support-" +
          local599 +
          ".png",
        note: "用户提供的层板托外观图；商家局部标注不作为本工程加工尺寸",
        original: true,
      };
  }
  if (arg374.kind === "slider-kit") {
    let local600 = String(arg374.code || "").match(/(?:2020|3030|4040)$/)?.[0];
    if (local600)
      return {
        src: "/assets/hardware-illustrations/slider-kit-" + local600 + ".png",
        note: "用户提供的滑块连接件套装外观图；规格和数量以本行清单为准",
        original: true,
      };
  }
  if (
    ["drawer-rail-t-nut", "rail-t-nut", "acrylic-overlay-nut"].includes(
      arg374.kind,
    )
  )
    return {
      src: value15,
      note: "欧标 T 型螺母实物参考图；系列与螺纹以本行清单为准",
      original: true,
    };
  if (
    arg374.kind === "angle-bracket-kit" ||
    /^angle-bracket:/i.test(arg374.photoKey || "") ||
    /^ANGLE-BRACKET-/i.test(arg374.code || "")
  ) {
    let local601 =
      String(arg374.photoKey || "").replace(/^angle-bracket:/i, "") ||
      String(arg374.code || "").replace(/^ANGLE-BRACKET-/i, "");
    if (local601)
      return {
        src: "/assets/angle-brackets/" + local601 + ".jpg",
        note:
          "欧标 " +
          local601 +
          " 角度角码套装实物参考图（含角件、内六角螺丝、螺母与垫片）",
        original: true,
      };
  }
  if (
    arg374.kind === "corner-bracket-kit" ||
    /^CORNER-(?:2028B|3030A|4040A)$/i.test(arg374.code || "") ||
    /角码/.test(arg374.name || "")
  ) {
    let local602 = String(arg374.code || "").replace(/^CORNER-/i, "");
    if (
      ["2028B", "3030A", "4040A"].includes(local602) ||
      /角码/.test(arg374.name || "")
    ) {
      let local603 =
        local602 === "4040A" ||
        /40/.test((arg374.code || "") + " " + (arg374.name || ""))
          ? "40通用"
          : local602 === "2028B" ||
              /20/.test((arg374.code || "") + " " + (arg374.name || ""))
            ? "20通用"
            : "30通用";
      return {
        src: value14,
        note:
          "欧标铝型材角码（" +
          local603 +
          "）外观参考图；规格与配套螺丝/T型螺母/垫片以本行清单为准",
        original: true,
      };
    }
  }
  let local589 = String(arg374.code || "").match(
    /^USER-CAP-(PLASTIC|ALUMINUM|ACRYLIC)-(2020|2040|3030|3060|4040|4080|4545|5050|6060|8080)(?:-([A-Z]+))?$/i,
  );
  if (local589) {
    let local604 = local589[1].toLowerCase(),
      local605 = local589[2],
      local606 =
        local604 === "acrylic"
          ? (local589[3] || "frosted").toLowerCase()
          : "standard";
    return {
      src:
        "/assets/cad-illustrations/user-end-cap-" +
        local604 +
        "-" +
        local605 +
        "-" +
        local606 +
        ".png",
      note:
        local605.slice(0, 2) + "通用端盖外观参考图；材质与型号以本行清单为准",
    };
  }
  if (
    /端盖/.test(arg374.name || "") ||
    /^CAP(?:20|30|40)/i.test(arg374.code || "")
  ) {
    let local607 = (arg374.code || "") + " " + (arg374.name || ""),
      local608 = /铝|AL\b/i.test(local607) ? "aluminum" : "plastic",
      local609 =
        local607.match(/(4080|4040|3060|3030|2040|2020)/)?.[1] ||
        (local607.includes("40")
          ? "4040"
          : local607.includes("20")
            ? "2020"
            : "3030"),
      local610 =
        local608 === "aluminum" && local609.startsWith("20")
          ? "3030"
          : local609;
    return {
      src:
        "/assets/cad-illustrations/user-end-cap-" +
        local608 +
        "-" +
        local610 +
        "-standard.png",
      note:
        local609.slice(0, 2) + "通用端盖外观参考图；材质与型号以本行清单为准",
    };
  }
  if (
    arg374.kind === "slot-plate-kit" &&
    /内置角槽|SLOT[-_]?ANGLE/i.test(
      (arg374.name || "") + " " + (arg374.code || ""),
    )
  )
    return {
      src: value13,
      note: "欧标内置角槽外观参考图；型号与配套机米螺丝以本行清单为准",
      original: true,
    };
  let local590 =
    (arg374.name || "") +
    " " +
    (arg374.code || "") +
    " " +
    (arg374.accessorySpec || "") +
    " " +
    (arg374.purchaseName || "") +
    " " +
    (arg374.purchaseSpec || "");
  if (
    (arg374.kind === "slot-plate-kit" &&
      /外置\s*L\s*连接板|FLAT-L/i.test(local590)) ||
    /(?:外置)?\s*L\s*型?连接板|\bL板\b/i.test(local590)
  ) {
    let local611 =
      arg374.accessorySeries ||
      local590.match(/(2020|3030|4040)/)?.[1] ||
      (local590.includes("40")
        ? "4040"
        : local590.includes("30")
          ? "3030"
          : "2020");
    return {
      src: value17[local611] || value17[2020],
      note:
        "欧标" +
        local611 +
        " L 型外置连接板白底参考图；规格与配套螺丝/T型螺母以本行清单为准",
      original: true,
    };
  }
  let local591 = arg374.photoKey || arg374.kind + ":" + arg374.code;
  if (arg377[local591])
    return {
      src: "/assets/hardware-illustrations/" + arg377[local591],
      note: local588 ? "" : arg378[local591] || "",
    };
  if (
    arg374.section === "accessories" ||
    arg374.manual ||
    arg374.kind === "manual"
  ) {
    if (/T\s*型?螺母|T母|滑块螺母|槽螺母|螺母/i.test(local590))
      return {
        src: value15,
        note: "欧标 T 型螺母参考图；具体系列与螺纹规格以本行清单为准",
        original: true,
      };
    if (/半圆头|(?:ISO|WN)[\s-]*7380/i.test(local590))
      return {
        src: value8,
        note: "半圆头内六角螺丝参考图；规格以本行清单为准",
        original: true,
      };
    if (/杯头|圆柱头|DIN[\s-]*912/i.test(local590))
      return {
        src: "/assets/hardware-illustrations/din912-style-m6x12-reference.png",
        note: "杯头内六角螺丝参考图；规格以本行清单为准",
        original: true,
      };
    if (/沉头|螺丝|螺钉/i.test(local590))
      return {
        src: "/assets/hardware-illustrations/drawer-rail-screw-style-m8x12-reference.png",
        note: "沉头内六角螺丝参考图；具体规格以本行清单为准",
        original: true,
      };
    if (/滑轨|导轨/i.test(local590))
      return {
        src: "/assets/hardware-originals/side-mount-slide-reference.jpg",
        note: "三节侧装滑轨参考图；长度与型号以本行清单为准",
        original: true,
      };
    if (/滑块/i.test(local590))
      return {
        src:
          "/assets/hardware-illustrations/slider-kit-" +
          (local590.match(/(2020|3030|4040)/)?.[1] || "2020") +
          ".png",
        note: "滑块连接件参考图",
        original: true,
      };
    if (/层板托/i.test(local590))
      return {
        src:
          "/assets/hardware-illustrations/drawer-shelf-support-" +
          (local590.match(/(2020|3030|4040)/)?.[1] || "2020") +
          ".png",
        note: "层板托参考图",
        original: true,
      };
    if (/内置角槽|角槽/i.test(local590))
      return {
        src: value13,
        note: "内置角槽参考图",
        original: true,
      };
    if (/拉手|把手/i.test(local590))
      return {
        src: value18.t_bar_001,
        note: "拉手参考图",
        original: true,
      };
    if (/脚杯|蹄脚/i.test(local590))
      return {
        src: geometryCore_ea,
        note: "脚杯参考图",
        original: true,
      };
  }
  return null;
}
var fn25 = (arg379) =>
    String(arg379 ?? "").replace(
      /[&<>"']/g,
      (arg380) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[arg380],
    ),
  fn26 = (arg381) =>
    String(arg381 || "工程")
      .replace(/[\\/:*?"<>|]/g, "_")
      .slice(0, 80),
  value19 =
    ':root{font-family:"Microsoft YaHei UI","Segoe UI",sans-serif;color:#242b32;background:#fff}.manual-page{max-width:1320px;margin:auto;background:#fff;font-size:14px;line-height:1.55}.manual-page *{box-sizing:border-box}.manual-top{display:flex;align-items:center;gap:24px;border-bottom:1px solid #d2d8df;padding:14px 20px}.manual-top h1{font-size:19px;font-weight:500;margin:0}.manual-top .manual-muted{color:#68717b}.manual-step-head{display:flex;align-items:center;justify-content:space-between;padding:20px;border-bottom:1px solid #d2d8df;gap:20px}.manual-step-head h2{font-size:20px;font-weight:500;margin:0}.manual-progress{color:#4d5964}.manual-image{display:block;width:100%;height:auto;max-height:52vh;object-fit:contain;background:#fff}.manual-main{border-bottom:1px solid #d2d8df;padding:6px 20px 15px}.manual-sub{display:grid;grid-template-columns:minmax(0,2fr) minmax(270px,1fr);gap:22px;border-bottom:1px solid #d2d8df;padding:18px 20px}.manual-sub img{width:100%;height:180px;object-fit:contain;border:1px solid #e1e5e9}.manual-sub h3{font-size:16px;font-weight:500;margin:0 0 8px}.manual-parts{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:9px}.manual-part{border:1px solid #e1e5e9;padding:8px;min-width:0}.manual-part img{width:100%;height:90px;object-fit:contain;border:0}.manual-part small,.manual-muted{color:#68717b}.manual-related{margin-top:7px;border-top:1px solid #d8dde2;padding-top:5px}.manual-related strong{font-size:12px;color:#4d5964}.manual-foot{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #d2d8df}.manual-foot button,.manual-edit button,.manual-toolbar button{font:inherit;border:1px solid #b6c0ca;background:#fff;border-radius:3px;padding:7px 13px;cursor:pointer}.manual-foot button.primary{background:#2868c9;color:white;border-color:#2868c9}.manual-measure{padding:8px 20px;border-bottom:1px solid #d2d8df;background:#f8fbfe;color:#344d64}.manual-measure strong,.manual-measure small{display:block}.manual-measure ul{margin:4px 0 0;padding-left:20px}.manual-warning{padding:10px 20px;color:#59636d;background:#f6f7f8}.manual-edit{display:grid;grid-template-columns:1fr 2fr;gap:10px;padding:12px 20px;border-bottom:1px solid #d2d8df}.manual-edit label{display:flex;flex-direction:column;gap:4px}.manual-edit input,.manual-edit textarea{font:inherit;border:1px solid #c8d0d8;padding:7px}.manual-edit textarea{min-height:60px;resize:vertical}.manual-toolbar{display:flex;flex-wrap:wrap;gap:8px;padding:10px 20px;border-bottom:1px solid #d2d8df}.manual-toolbar button:disabled,.manual-foot button:disabled{opacity:.4;cursor:default}.manual-dialog{width:min(1320px,96vw);max-height:94vh;padding:0;border:1px solid #c7cdd3}.manual-dialog .manual-page{max-height:92vh;overflow:auto}.manual-report .manual-sheet{break-after:page}.manual-report .manual-image{max-height:150mm}.manual-report .manual-sub img{height:45mm}.manual-report .manual-part img{height:25mm}@media(max-width:750px){.manual-sub,.manual-edit{grid-template-columns:1fr}.manual-step-head{align-items:flex-start;flex-direction:column}}@media print{@page{size:A4 landscape;margin:9mm}.manual-page{font-size:10pt}.manual-toolbar,.manual-edit,.manual-foot button{display:none!important}.manual-sheet[hidden]{display:block!important}.manual-sheet{break-after:page}.manual-image{max-height:145mm}.manual-sub img{height:42mm}.manual-part img{height:24mm}}',
  value20 =
    ".manual-dialog .manual-page{height:92vh;max-height:92vh;width:100%;display:grid;grid-template-rows:auto auto auto minmax(250px,1fr) 72px 130px auto auto;overflow:auto}.manual-dialog .manual-top{flex:none;padding:9px 16px;background:var(--ui-title-bg,#dcecf9);color:var(--ui-title-ink,#24517c)}.manual-dialog .manual-top button{font:inherit;border:0;background:white;padding:8px 12px;cursor:pointer;color:#56616c}.manual-dialog .manual-top button[aria-selected=true]{color:#2868c9;border-bottom:2px solid #2868c9}.manual-dialog .manual-step-head{flex:none;padding:10px 16px}.manual-dialog .manual-toolbar{flex:none;padding:5px 16px;justify-content:flex-end}.manual-dialog .manual-main{width:100%;min-width:0;min-height:0;position:relative;padding:0 16px;overflow:hidden}.manual-dialog .manual-main>.manual-image{width:100%;height:100%;max-height:none}.manual-dialog .manual-view-actions{position:absolute;z-index:2;right:26px;bottom:10px;display:flex;gap:6px}.manual-dialog .manual-view-actions button{font:inherit;border:1px solid #b6c0ca;background:white;padding:5px 9px;cursor:pointer}.manual-dialog .manual-inset{position:absolute;right:26px;top:12px;width:29%;max-width:310px;background:white;border:1px solid #d5dae0;padding:5px}.manual-dialog .manual-inset img{width:100%;height:150px;object-fit:contain}.manual-dialog .manual-inset span{display:block;text-align:center;color:#59636d}.manual-dialog .manual-measure{height:72px;overflow:auto;padding:5px 16px}.manual-dialog .manual-sub{height:130px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);padding:9px 16px;gap:18px;max-height:none;overflow:auto}.manual-dialog .manual-sub:has(.manual-related){max-height:none}.manual-dialog .manual-sub p{margin:4px 0}.manual-dialog .manual-parts{display:flex;gap:8px;overflow:auto}.manual-dialog .manual-part{min-width:165px;max-width:220px;height:66px;display:flex;align-items:flex-start;gap:7px;padding:5px}.manual-dialog .manual-part-compact{min-width:145px;max-width:195px;height:auto;min-height:46px;border:0;border-right:1px solid #d8dde2;padding:3px 8px}.manual-dialog .manual-part img{width:50px;height:50px;flex:none;filter:none}.manual-dialog .manual-part small{display:block}.manual-dialog .manual-foot{flex:none;padding:7px 16px}.manual-dialog .manual-warning{flex:none;padding:5px 16px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.manual-dialog .manual-edit{position:absolute;z-index:10;top:95px;right:18px;width:min(620px,85%);display:grid;background:white;border:1px solid #c7cdd3;box-shadow:0 8px 24px #0002;padding:14px}.manual-dialog .manual-edit[hidden]{display:none}.manual-dialog .manual-editor-actions{grid-column:1/-1;display:flex;gap:8px}.manual-dialog .manual-editor-actions button{white-space:nowrap}.manual-dialog .manual-part .manual-no-photo{width:50px;height:50px;border:1px solid #d8dde2;display:grid;place-items:center;color:#7a8490;font-size:11px;flex:none;text-align:center}@media(max-width:900px){.manual-dialog .manual-sub:has(.manual-related){max-height:180px}.manual-dialog .manual-inset{width:25%}.manual-dialog .manual-inset img{height:95px}.manual-dialog .manual-sub{max-height:110px}.manual-dialog .manual-top{gap:8px}.manual-dialog .manual-top h1{font-size:16px}}";
function fn27(arg382, arg383) {
  let local612 = arg383[arg382.position],
    local613 = arg382.section === "accessories",
    local614 = arg382.partNumber
      ? " · " +
        (arg382.section === "profiles"
          ? "杆号"
          : arg382.section === "boards"
            ? "板号"
            : "编号") +
        " " +
        arg382.partNumber
      : "",
    local615 = Number.isFinite(arg382.lengthMm)
      ? " · " + Number(arg382.lengthMm.toFixed(1)) + " mm"
      : "",
    local616 = machiningPlan_m(arg382),
    local617 = machiningPlan_k(arg382)
      ? local616.shortName + " " + local616.spec
      : local616.shortName,
    local618 = machiningPlan_l(arg382);
  return (
    '<div class="manual-part' +
    (local613 ? "" : " manual-part-compact") +
    '">' +
    (local613
      ? local612
        ? '<img src="' + local612.src + '" alt="商品参考图">'
        : '<span class="manual-no-photo">待补商品图</span>'
      : "") +
    "<div>" +
    fn25(local617) +
    " × " +
    arg382.quantity +
    " " +
    fn25(arg382.unit) +
    "<small>" +
    (arg382.partNumber
      ? fn25(
          (arg382.section === "profiles"
            ? "杆号"
            : arg382.section === "boards"
              ? "板号"
              : "编号") +
            " " +
            arg382.partNumber +
            local615,
        )
      : "清单 " + arg382.position + fn25(local615)) +
    (local612?.note ? " · " + fn25(local612.note) : "") +
    (local618 ? " · " + fn25(local618) : "") +
    "</small></div></div>"
  );
}
function fn28(arg384) {
  return arg384.relatedMembers?.length
    ? '<div class="manual-related"><strong>已装关联杆件（本步不重复计量）</strong><div class="manual-parts">' +
        arg384.relatedMembers
          .map(
            (arg385) =>
              '<div class="manual-part manual-part-compact">' +
              fn25(arg385.partNumber) +
              " · " +
              fn25(Number(arg385.lengthMm.toFixed(1))) +
              " mm</div>",
          )
          .join("") +
        "</div></div>"
    : "";
}
function fn29(arg386) {
  if (!arg386) return '<p class="manual-muted">当前步骤没有可测量的实体。</p>';
  let fn74 = (arg387) => Number(arg387.toFixed(1)),
    local619 = arg386.overall.map(fn74).join(" × "),
    local620 = arg386.clearances
      .map(
        (arg388) =>
          "<li>第 " +
          arg388.from +
          " 层上表面 → 第 " +
          arg388.to +
          " 层下表面：净空 " +
          fn74(arg388.mm) +
          " mm</li>",
      )
      .join("");
  return (
    '<div class="manual-measure"><strong>当前实体外尺寸 X × Y × Z：' +
    local619 +
    " mm</strong><small>高度基准 Z = " +
    fn74(arg386.datumZ) +
    " mm；" +
    arg386.layers.length +
    " 个可核实水平层面</small>" +
    (local620
      ? "<ul>" + local620 + "</ul>"
      : "<small>水平层间净空资料不足，未推算层距。</small>") +
    "</div>"
  );
}
function fn30(arg389) {
  let local621 = new Map();
  for (let local622 of arg389.allocations) {
    let local623 =
        local622.section === "profiles" && local622.memberId
          ? local622.memberId
          : local622.position,
      local624 = local621.get(local623);
    local624
      ? (local624.quantity += local622.quantity)
      : local621.set(local623, {
          ...local622,
        });
  }
  return [...local621.values()];
}
var value21 =
  ".manual-dialog{resize:both;overflow:hidden;min-width:720px;min-height:500px;width:min(1320px,96vw);height:min(860px,94vh);max-width:100vw;max-height:100vh}.manual-dialog .manual-page{height:calc(100% - 34px);max-height:none}.manual-dialog .manual-drag-handle{height:34px;display:flex;align-items:center;background:var(--ui-title-bg,#dcecf9);border-bottom:1px solid var(--ui-title-line,#b8d2e8);color:var(--ui-title-ink,#24517c);font-size:11px;padding:1px 12px;cursor:move;user-select:none}.manual-dialog .manual-drag-handle .window-actions{display:flex;gap:3px;margin-left:auto}.manual-dialog .manual-drag-handle button{min-height:28px;border:1px solid var(--ui-title-line,#b8d2e8);border-radius:4px;background:#fff;color:var(--ui-title-ink,#24517c);cursor:pointer}.manual-dialog .manual-main>.manual-image{cursor:grab;touch-action:none}.manual-dialog .manual-main>.manual-image:active{cursor:grabbing}";
function fn31(arg390, arg391, arg392 = {}, arg393 = {}) {
  let local625 = arg390.steps
      .map((arg394, arg395) => {
        let local627 = fn30(arg394),
          local628 = local627.slice(0, 4),
          local629 = local627.slice(4);
        return (
          '<section class="manual-sheet"><div class="manual-top"><h1>安装步骤</h1><span class="manual-muted">' +
          fn25(arg390.bom.meta.project || "工程") +
          '</span><span class="manual-progress">' +
          (arg395 + 1) +
          " / " +
          arg390.steps.length +
          '</span></div><div class="manual-step-head"><h2>第 ' +
          (arg395 + 1) +
          " 步 · " +
          fn25(arg394.title) +
          '</h2><span class="manual-muted">' +
          fn25(arg394.status) +
          '</span></div><div class="manual-main"><img class="manual-image" src="' +
          (arg391[arg395]?.main || "") +
          '" alt="当前工程真实几何图"></div>' +
          fn29(arg393[arg394.id]) +
          '<div class="manual-sub"><div><h3>连接局部</h3><img src="' +
          (arg391[arg395]?.detail || arg391[arg395]?.main || "") +
          '" alt="当前步骤真实几何局部"><p>' +
          fn25(arg394.note) +
          "</p>" +
          arg394.reasons
            .map((arg396) => '<p class="manual-muted">' + fn25(arg396) + "</p>")
            .join("") +
          '</div><div><h3>本步配件与物料</h3><div class="manual-parts">' +
          (local628.length
            ? local628.map((arg397) => fn27(arg397, arg392)).join("")
            : '<p class="manual-muted">本步无单独计数物料</p>') +
          "</div>" +
          fn28(arg394) +
          "</div></div></section>" +
          (local629.length
            ? '<section class="manual-sheet manual-continuation"><div class="manual-top"><h1>第 ' +
              (arg395 + 1) +
              ' 步 · 物料续页</h1><span class="manual-muted">' +
              fn25(arg394.title) +
              '</span></div><div class="manual-parts">' +
              local629.map((arg398) => fn27(arg398, arg392)).join("") +
              "</div></section>"
            : "")
        );
      })
      .join(""),
    local626 = arg390.bom.sections
      .map(
        (arg399) =>
          "<section><h3>" +
          fn25(arg399.title) +
          '</h3><div class="manual-parts">' +
          arg399.rows
            .map((arg400) =>
              fn27(
                {
                  kind: arg400.kind,
                  section: arg400.section,
                  code: arg400.code,
                  photoKey: arg400.photoKey,
                  name: arg400.name,
                  position: arg400.position,
                  quantity: arg400.quantity,
                  unit: arg400.unit,
                  lengthMm: arg400.lengthMm,
                  status: arg400.status,
                },
                arg392,
              ),
            )
            .join("") +
          "</div></section>",
      )
      .join("");
  return (
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    fn25(arg390.bom.meta.project || "工程") +
    " · 安装步骤</title><style>" +
    value19 +
    '.manual-report .manual-part img{filter:none}.manual-report .manual-part small{display:block}.manual-report .manual-continuation .manual-parts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:12px}.manual-report .manual-continuation .manual-part{break-inside:avoid}@media print{.manual-report .manual-image{max-height:96mm}.manual-report .manual-sub img{height:28mm}.manual-report .manual-part img{height:22mm}.manual-report .manual-top{padding:5px 8px}.manual-report .manual-step-head{padding:5px 8px}.manual-report .manual-main{padding:3px 8px}.manual-report .manual-sub{padding:5px 8px;gap:10px}.manual-report .manual-sub p{margin:3px 0}.manual-report .manual-warning{display:none}.manual-report .manual-sheet{break-inside:avoid}}}</style></head><body class="manual-report manual-page">' +
    value5 +
    '<nav class="manual-toolbar" aria-label="离线翻页"><button id="prev" type="button">上一步</button><span id="count"></span><button id="next" type="button">下一步</button><button onclick="print()" type="button">打印</button></nav><section class="manual-sheet"><div class="manual-top"><h1>安装步骤 · 零件总览</h1></div><div class="manual-main"><img class="manual-image" src="' +
    (arg391.overview || "") +
    '" alt="工程真实零件空间分离总览"><p class="manual-muted">空间分离仅用于识别零件，不代表插入路径。</p></div>' +
    fn29(arg393.overview) +
    '<div class="manual-sub"><div><h3>工程概况</h3><p>' +
    fn25(arg390.bom.meta.project || "工程") +
    " · " +
    arg390.steps.length +
    " 步</p><p>型材 " +
    arg390.bom.summary.profilePieces +
    " 支，配件五金 " +
    arg390.bom.summary.accessoryPieces +
    " 件/套，板件 " +
    arg390.bom.summary.boardPieces +
    " 块。</p></div><div><h3>待核对</h3>" +
    (arg390.issues.map((arg401) => "<p>" + fn25(arg401) + "</p>").join("") ||
      "<p>装配次序、扭矩与实物配合待校核。</p>") +
    '</div></div></section><section class="manual-sheet"><div class="manual-top"><h1>物料与五金清单</h1></div>' +
    local626 +
    "</section>" +
    local625 +
    "<script>let i=0;const sheets=[...document.querySelectorAll('.manual-sheet')],show=()=>{sheets.forEach((s,n)=>s.hidden=n!==i);count.textContent=(i+1)+' / '+sheets.length;prev.disabled=i===0;next.disabled=i===sheets.length-1};prev.onclick=()=>{i--;show()};next.onclick=()=>{i++;show()};show();</script></body></html>"
  );
}
async function fn32(arg402, arg403, arg404, arg405, arg406) {
  let local630 = {};
  for (let local631 of arg404.bom.sections[1].rows) {
    let local632 = fn24(local631, arg405, arg406, arg402, arg403);
    if (local632)
      try {
        let local633 = await fetch(local632.src);
        if (!local633.ok) continue;
        let local634 = await local633.blob(),
          local635 = await new Promise((arg407, arg408) => {
            let local636 = new FileReader();
            ((local636.onload = () => arg407(local636.result)),
              (local636.onerror = arg408),
              local636.readAsDataURL(local634));
          });
        local630[local631.position] = {
          src: local635,
          note: local632.note,
        };
      } catch {}
  }
  return local630;
}
function fn33(arg409, arg410 = {}, arg411 = {}, arg412 = null) {
  let local637 = arg409.viewport.app,
    local638 = arg409.document.read(),
    local639 = local637.connectionRecipes,
    local640 = fn13(local638, {
      recipes: local639,
    });
  if (!local640.steps.length) {
    arg409.ui.message("当前工程没有可编排的实体或连接，请先添加零件。");
    return;
  }
  let local641 = local640.steps,
    local642 = 0,
    local643;
  try {
    local643 = new Class1(local638, local637, local640.bom);
  } catch (local661) {
    arg409.ui.message("安装步骤图形初始化失败：" + local661.message, true);
    return;
  }
  let local644 = document.createElement("dialog");
  local644.className = "manual-dialog";
  let local645 = document.createElement("style");
  local645.textContent = value19 + value20 + value21;
  let local646 = document.createElement("div");
  ((local646.className = "manual-drag-handle"),
    (local646.textContent = "安装步骤 · 拖动窗口"));
  let local647 = document.createElement("button");
  ((local647.type = "button"),
    (local647.textContent = "关闭"),
    (local647.title = "关闭"),
    local647.setAttribute("aria-label", "关闭安装步骤"),
    local646.append(local647));
  let local648 = document.createElement("div");
  ((local648.className = "manual-page"),
    local644.append(local645, local646, local648));
  let fn75 = () => fn11(arg409.document.read()) !== local640.sourceSignature,
    local649 = Object.fromEntries(
      local640.bom.rows.flatMap((arg413) =>
        arg413.members.map((arg414) => [
          arg414.id,
          "" +
            (arg414.partNumber || "清单 " + arg413.position) +
            (arg413.section === "profiles" &&
            Number.isFinite(arg414.lengthMm ?? arg414.length)
              ? " · " +
                Number((arg414.lengthMm ?? arg414.length).toFixed(1)) +
                " mm"
              : ""),
        ]),
      ),
    ),
    fn76 = (arg415) => {
      let local662 = local641.indexOf(arg415),
        local663 = new Set(
          local641.slice(0, local662).flatMap((arg416) => arg416.entityIds),
        );
      return {
        all: [
          ...new Set(
            local641
              .slice(0, local662 + 1)
              .flatMap((arg417) => arg417.entityIds),
          ),
        ],
        newIds: arg415.entityIds.filter((arg418) => !local663.has(arg418)),
      };
    },
    fn77 = (arg419) =>
      Object.fromEntries(
        arg419.focusEntityIds
          .filter((arg420) => local649[arg420])
          .map((arg421) => [arg421, local649[arg421]]),
      ),
    fn78 = (arg422, arg423 = 1100, arg424 = 540) => {
      let { all: local664, newIds: local665 } = fn76(arg422);
      return local643.render(local664, {
        width: arg423,
        height: arg424,
        labels: fn77(arg422),
        highlightIds: local665,
        showDimensions: true,
        connectionIds: local641
          .slice(0, local641.indexOf(arg422) + 1)
          .flatMap((arg425) => arg425.connectionIds),
      });
    },
    fn79 = (arg426) =>
      local643.render(fn76(arg426).all, {
        width: 500,
        height: 280,
        detail: true,
        detailIds: arg426.focusEntityIds,
        connectionIds: arg426.connectionIds,
        labels: fn77(arg426),
      }),
    fn80 = (arg427) => local643.measure(fn76(arg427).all),
    local650 = {},
    local651 = false,
    local652 = false,
    local653 = fn32(
      arg410,
      arg411,
      local640,
      local638,
      local637.catalog?.items,
    ).then((arg428) => {
      if (((local650 = arg428), local644.open)) {
        let local666 = local648.querySelector(".manual-parts");
        local666 &&
          (local666.innerHTML =
            fn30(local641[local642])
              .map((arg429) => fn27(arg429, local650))
              .join("") || '<p class="manual-muted">本步无单独计数物料</p>');
      }
    });
  function fn81() {
    let local667 = local641[local642];
    if (!local667) return;
    let local668 = fn75(),
      local669 = fn78(local667),
      local670 = fn79(local667),
      local671 =
        fn30(local667)
          .map((arg430) => fn27(arg430, local650))
          .join("") || '<p class="manual-muted">本步无单独计数物料</p>';
    local648.innerHTML =
      value5 +
      '<div class="manual-top"><h1>安装步骤</h1><span class="manual-muted">' +
      fn25(local640.bom.meta.project || "工程") +
      '</span><button data-action="edit" aria-selected="' +
      local651 +
      '">步骤编辑</button><button data-action="preview" aria-selected="' +
      !local651 +
      '">安装预览</button><span class="manual-progress">' +
      (local642 + 1) +
      " / " +
      local641.length +
      '</span></div><div class="manual-step-head"><h2>第 ' +
      (local642 + 1) +
      " 步 · " +
      fn25(local667.title) +
      '</h2><span class="manual-muted">' +
      fn25(local667.status) +
      '</span></div><div class="manual-toolbar"><button data-action="example">安装示例</button><button data-action="html">导出离线 HTML</button><button data-action="pdf">导出 PDF</button></div><div class="manual-main"><div class="manual-view-actions"><button data-action="rotate">旋转视角</button><button data-action="reset">复位视角</button></div><img class="manual-image" src="' +
      local669 +
      '" alt="当前工程真实几何图"><div class="manual-inset"><span>连接局部 · 真实几何</span><img src="' +
      local670 +
      '" alt="当前真实几何局部"></div></div>' +
      fn29(fn80(local667)) +
      '<div class="manual-sub"><div><p>' +
      fn25(local667.note) +
      "</p>" +
      local667.reasons
        .map((arg431) => '<p class="manual-muted">' + fn25(arg431) + "</p>")
        .join("") +
      '</div><div><h3>本步配件</h3><div class="manual-parts">' +
      local671 +
      "</div>" +
      fn28(local667) +
      '</div></div><div class="manual-edit" ' +
      (local651 ? "" : "hidden") +
      '><label>步骤名称<input data-field="title" maxlength="2000" value="' +
      fn25(local667.title) +
      '"></label><label>本步说明<textarea data-field="note" maxlength="2000">' +
      fn25(local667.note) +
      '</textarea></label><div class="manual-editor-actions"><button data-action="up" ' +
      (local642 === 0 ? "disabled" : "") +
      '>步骤前移</button><button data-action="down" ' +
      (local642 === local641.length - 1 ? "disabled" : "") +
      '>步骤后移</button><button data-action="save">保存步骤与文字到工程</button></div></div><div class="manual-foot"><button data-action="prev" ' +
      (local642 === 0 ? "disabled" : "") +
      ">上一步</button><span>" +
      fn25(local667.title) +
      " · " +
      (local642 + 1) +
      " / " +
      local641.length +
      '</span><button class="primary" data-action="next" ' +
      (local642 === local641.length - 1 ? "disabled" : "") +
      '>下一步</button></div><div class="manual-warning" role="status">' +
      (local668
        ? "工程已变化，当前图和用量已过期；请关闭并重新打开安装步骤。"
        : local640.stale
          ? "工程内容与已保存安装步骤不一致；已重新生成，保存前请核对。"
          : local640.issues.length
            ? fn25(local640.issues.slice(0, 2).join("；"))
            : "") +
      "</div>";
  }
  function fn82() {
    if (!local656 || !local644.open) return;
    let local672 = local648.querySelector(".manual-main"),
      local673 = local672?.querySelector(":scope > .manual-image"),
      local674 = local672?.querySelector(".manual-inset img");
    local673 &&
      ((local673.src = fn78(
        local641[local642],
        Math.max(500, Math.round(local672.clientWidth * 1.5)),
        Math.max(320, Math.round(local672.clientHeight * 1.5)),
      )),
      local674 && (local674.src = fn79(local641[local642])));
  }
  function fn83() {
    let local675 = local648.querySelector("[data-field=title]").value,
      local676 = local648.querySelector("[data-field=note]").value;
    if (local675.length > 2000 || local676.length > 2000)
      throw Error("步骤文字过长");
    ((local641[local642].title !== local675 ||
      local641[local642].note !== local676) &&
      (local652 = true),
      (local641[local642].title = local675),
      (local641[local642].note = local676));
  }
  function fn84() {
    if (!local652) return;
    let local677 = Object.fromEntries(
      local641.map((arg432) => [
        arg432.id,
        {
          title: arg432.title,
          note: arg432.note,
        },
      ]),
    );
    (arg409.document.transact("保存安装步骤", (arg433) => {
      arg433.assemblyManual = {
        version: 1,
        sourceSignature: local640.sourceSignature,
        order: local641.map((arg434) => arg434.id),
        overrides: local677,
      };
    }),
      (local652 = false));
  }
  let local654 = false,
    local655 = false,
    fn85 = () => {
      local655 || ((local655 = true), local643.dispose());
    };
  function fn86() {
    (local656 && fn83(), fn75() || fn84(), local644.close());
  }
  local647.onclick = () => {
    try {
      fn86();
    } catch (local678) {
      arg409.ui.message(local678.message, true);
    }
  };
  async function fn87(arg435) {
    if (local654) throw Error("正在导出安装步骤");
    if (fn75()) throw Error("工程已变化，请重新打开安装步骤");
    (fn83(), (local654 = true));
    let local679,
      local680 = fn26(local638.name) + "-安装步骤." + arg435;
    try {
      return await reportAccess_runReportExport(local638, {
        format: arg435,
        name: local680,
        generate: async () => {
          if ((await local653, !local644.open)) throw Error("安装步骤已关闭");
          ((local679 = {
            yaw: local643.yaw,
            panX: local643.panX,
            panY: local643.panY,
            zoomScale: local643.zoomScale,
          }),
            local643.resetView());
          let local681 = [];
          for (let local684 of local641)
            if (
              (local681.push({
                main: fn78(local684, 1200, 680),
                detail: fn79(local684),
              }),
              await new Promise((arg436) => setTimeout(arg436, 0)),
              !local644.open)
            )
              throw Error("安装步骤已关闭");
          let local682 = local638.entities
              .filter((arg437) =>
                ["component", "panel", "face"].includes(arg437.type),
              )
              .map((arg438) => arg438.id),
            local683 = {
              overview: local643.measure(local682),
            };
          for (let local685 of local641) local683[local685.id] = fn80(local685);
          return (
            (local681.overview = local643.render(local682, {
              width: 1200,
              height: 700,
              explode: true,
              labels: local649,
            })),
            {
              html: fn31(
                {
                  ...local640,
                  steps: local641,
                },
                local681,
                local650,
                local683,
              ),
            }
          );
        },
        legacy: (arg439) =>
          arg435 === "pdf"
            ? (window.desktop?.exportDrawingPdf?.(local680, arg439.html) ??
              Promise.reject(Error("PDF 导出需要桌面工作台")))
            : (window.desktop?.exportManualHtml?.(local680, arg439.html) ??
              Promise.reject(Error("安装步骤 HTML 导出需要桌面工作台"))),
      });
    } finally {
      ((local654 = false),
        local644.open
          ? (local679 && Object.assign(local643, local679), fn82())
          : fn85());
    }
  }
  local648.addEventListener("click", async (arg440) => {
    let local686 = arg440.target.closest("[data-action]");
    if (!local686) return;
    let local687 = local686.dataset.action;
    try {
      if (local687 === "close") {
        fn86();
        return;
      }
      if (fn75()) throw Error("工程已变化，请重新打开安装步骤");
      if (local687 === "example") {
        (fn83(),
          fn84(),
          local644.close(),
          await fn23(arg409, {
            assetsFor: arg412,
          }));
        return;
      }
      if (local687 === "edit" || local687 === "preview") {
        (fn83(), (local651 = local687 === "edit"), fn81());
        return;
      }
      if (local687 === "rotate") {
        (fn83(), local643.rotate(), fn81());
        return;
      }
      if (local687 === "reset") {
        (fn83(), local643.resetView(), fn81(), fn82());
        return;
      }
      if (local687 === "prev" || local687 === "next") {
        (fn83(),
          (local642 += local687 === "next" ? 1 : -1),
          local643.resetView(),
          fn81(),
          fn82());
        return;
      }
      if (local687 === "up" || local687 === "down") {
        fn83();
        let local688 = local642 + (local687 === "up" ? -1 : 1),
          local689 = [...local641];
        (([local689[local642], local689[local688]] = [
          local689[local688],
          local689[local642],
        ]),
          fn12(
            local689,
            local689.map((arg441) => arg441.id),
          ),
          (local641 = local689),
          (local642 = local688),
          (local652 = true),
          fn81());
        return;
      }
      if (local687 === "save") {
        (fn83(), fn84(), fn81());
        return;
      }
      (local687 === "html" || local687 === "pdf") &&
        ((local686.disabled = true),
        await fn87(local687),
        local644.open && fn81());
    } catch (local690) {
      local644.open && arg409.ui.message(local690.message, true);
      let local691 = local648.querySelector("[role=status]");
      local691 && (local691.textContent = local690.message);
    } finally {
      local686.isConnected && (local686.disabled = false);
    }
  });
  let local656 = false,
    fn88 = () => {},
    local657 = new ResizeObserver(() => fn82());
  local657.observe(local644);
  let local658 = null;
  (local648.addEventListener("pointerdown", (arg442) => {
    arg442.target.matches(".manual-main > .manual-image") &&
      ((local658 = {
        x: arg442.clientX,
        y: arg442.clientY,
        pointerId: arg442.pointerId,
      }),
      local648.setPointerCapture(arg442.pointerId),
      arg442.preventDefault());
  }),
    local648.addEventListener("pointermove", (arg443) => {
      local658 &&
        (local643.pan(arg443.clientX - local658.x, arg443.clientY - local658.y),
        (local658.x = arg443.clientX),
        (local658.y = arg443.clientY),
        fn82());
    }),
    local648.addEventListener("pointerup", () => {
      local658 = null;
    }),
    local648.addEventListener("pointercancel", () => {
      local658 = null;
    }),
    local648.addEventListener(
      "wheel",
      (arg444) => {
        arg444.target.closest(".manual-main") &&
          (arg444.preventDefault(),
          local643.zoom(arg444.deltaY < 0 ? 1.15 : 1 / 1.15),
          fn82());
      },
      {
        passive: false,
      },
    ));
  let local659 = arg409.on("project-context", () => {
    local644.open && local644.close();
  });
  (local644.addEventListener("keydown", (arg445) => {
    arg445.key === "Escape" &&
      (arg445.preventDefault(),
      arg445.stopPropagation(),
      local644.requestClose());
  }),
    local644.addEventListener("cancel", (arg446) => {
      if (local656)
        try {
          (fn83(), fn75() || fn84());
        } catch (local692) {
          (arg446.preventDefault(), arg409.ui.message(local692.message, true));
        }
    }),
    local644.addEventListener("close", () => {
      (local659(),
        local657.disconnect(),
        fn88(),
        local654 || fn85(),
        local644.remove());
    }),
    (local644.dataset.modal = "false"));
  let local660 = reportStyles_openNativeReportWindow(local644, "安装步骤");
  return (
    local644.show(),
    local660 || (fn88 = dialogUtils_enhanceDialogWindow(local644, local646)),
    local643
      .prepare()
      .then(() => {
        local644.open && ((local656 = true), fn81(), fn82());
      })
      .catch((arg447) => {
        local644.open &&
          (arg409.ui.message(
            "安装步骤五金预览初始化失败：" + arg447.message,
            true,
          ),
          local644.close());
      }),
    local644
  );
}
import { zlibSync as fflate_zlibSync } from "fflate";
var value22 = {
    sourceHash:
      "97d5279fd15deadd836120f287abad9b07a9b8ddcf368e6aa6bc24d8373c0079",
    width: 32,
    height: 32,
    rgb: "38il4Mek4Mej4Mqp4Mqp3cSi3sSg3sSg3sSh3sSh3sak3sem3sen3sWm38ep38mp38Sk4cen4cmq4MSi38ak38Wg38Sh3sGa38Wi38ik3sah4Mej38ik3sWh38Si4Mim4Min4Mio4Min4Min38em38al4Min38ak3sOf3cCX3sWf4Mel38Wl38Sj38Wk38eo38Sk38Og38Wl4Mak4Mak38aj38ak3sSg38ek4Mim3sWe3sah3sWg3sWi4cel4smp3sin38en4Mip38ip38in4Mmp4Mip4MWl38Gb3sKa38Wg4Mej38Wi4Mem4ceo4Meo4Mam38an38am38el38Wj38Wl4Mim4cmo4Mim4cmo3sah38ej38ek4Mem4Mal4Mmp3seo38mp4Mmq4Mmr4cqs4Mqq38eo38al38al38Sf38Wh38el38Oh38Kg38Of4Mam38Kg3sCc3sKf4Mak38Wh4Mam4cin4cqp4cmn4cmp38aj4Mak4cim4sqq38em38en3sen38eo4Mmr4Mmq4Mmp3sel4Meo4sqv4Men3sGa38Wg4Mek38Kc38Cc37+a4Maj38Oh3r+Y3sCb4MSh4MWh38Wk38Sd4MWf4Mil4cik38Oc38Ka4Mek4sur38em38io3sen4cqq4Mmq4Mmq38io38ak4sqs48yy38Wj38CZ38Oc38Sg38Oe4MSi38Ke38Kd4MSh3sOh38Ke4Mai4MWi38Gd38Oe38Oe38Wj4Mej4Mek4cuq4sur4sqp4Mmn4Mmq3sen38ep3sen4Mip4Mmp38ak4cmp4cqs3sSg3sOd3sKb38Wh38ek4Mmo4Mek38Sf4Mei3sSe3sOc38aj38Sf38Cc3sOf3sWe4Mej4cqr4Mmo4syt4sut38eh4Mim38el38Wk38Wm3sSk3sWk38en38Sj38Of38Wl38ah3cSc3cWd38ag4Min4Mek38ej4sur4Mml3MSb3cWf3sSh38Sf38Sh38Wh4Mei4Maj4Mek4cqq4sur38ek3cOc3cGa3sWd4Mei4MWj4Man4cen4Meo38am38an38Wm3sWg38ah38ei38ag3sWe4cim4syr48yt38el3cah3cai3cWe38el4Mmn4Min4Mmo4Mel38ah4Mmp4Mmp3sWk3sCZ3sKZ3sSe38ej4MSh38Oh38Oh4Mam38Oh3sGe3sKg3sWi4Mim38ik38il38ik4Mqp4Mmo38el38ek3sek38im3sei38ag4Mmp4Mmp4cqq38Wg38ai3sWk3cal3cSi38Og38ag38Wh38aj38Ke38Cc37+a4MWk4MOh3b+Y3sCb3sSi4cmn38il4Mil4Mmn38in4Mmn38el3sej4Mil38in38il3sWe4Mil4cqq4cmo3cKe3sOf3sOg3cOg3sOe38Od38Kb3sWg3sSg38Od4MSg4MGc4MKe4MOg3sKg3sOe3sOg38am3sWl38Of3sWh4Mmp4Mmn3saj3sWi4cam4Mqp4Mmm4Mmn4Mmo4Min38em38al38el38aj3sWk3sSg3sKc3sCZ3sOc38Wg38aj4Mio4Maj38Od38ai38Sg3sOd3sSi4Miq38am4Mam38Wm38en4Mak38Wj4Mal4cin4cur4Mim4Mmo38mo4Mio38im4Mmp4cmp38ek3saj38Sh3sSe3sOc3sKb3sWe4Min38il38ai4cqp4Mil3cSc3sSf3sOh4Men4MWk38Oi3sOh38Wl4MWj38Si38Oi38Sj3sSi3sak38in38in38al38el4Min38em3sWg3sai38ej38ei3cSc3cSd38ah3sae4Mek4suq482t38ek3cWg3cWi3cCb4MOf4MWl3sCc3b6X3sOg4MSi38Kf38Kh38Cb3MCW3sWf38ek4Min38Wf3sag38ej38Wi3sah38ij38ej3sWf38ah38eh3sek38ij4cmo4Mmp38im38el38aj3sWk3sGd38Gb4MSi38Kf3sKc38Kf4MWi38Of4MWh38Od3sag38eh4Mek4Mim4Mmm3sWe3cOc3sWd3sei38ej3sWi38Wg4Mil38ik38im4Mmp4Min38im38em4cqq4Mil3sak4Maj38Oe38Oe38ai3sOf38Sg38Sg3sSg38Wh3sSe3cSc3sag38ej38ai38ek3sWg3cOc4Mil38ik38ej3sSh4Mem4sqq4Mmp38im38in38im38im4Mim4Mmo38ak3sWh3sah38ik4Mmn38ah3cOa3sWh3cWg3cSd3sSe3sOc3MOb3sWf3sah3cSb3sSf3sSf3sSc4Mik38ej3sah3cOg4MWj4Mam3sWl3sek38em4Mek3sWg38ej38el3sSh3sWg38ag4syt4suq3sai3cWf3sai3sWf3sah3cSc3cKa3sWc3sWg3cOe3cSe38Wh3sWd38Wf4Mil38ei38ej3cOg38Ge3sCZ28GZ4Mik38ek4cmp3sah3sWf3cSc3sWf3sai4cmn4cur38el3saj38ek38im38ei38ek3cWe3cSc3sWe3sah3cWf3sWi4Mel38ah38ik4Mmn4Mim38ej38Wi4MKd4MSe3cWe38ek38ei38il38ek3cOc38Wg38ik3sek38im38in3sek38ek3sim38mo38ik4Mik3sag3sah3cWe3sai3sSf38Wh38Wi3sOf38Sg38mn4Mmn38ij3sei3sOe3sWf3cSc3sWh38ai3sSe3sSg3cKc38ai38ik38ek38im4Mel3sak3saj3sai3sak38aj4Mek3cSd3MCV3cKZ3sSf3sSe4Maj4MWh38Oe3sGd4Mmn3saf38ej38aj38Sh3cOd3cSe38Wk4Mak3sSe3cGd3cGc4Mek4MWg38aj4cim4cim4Mil38Wf4MKa38Kc38Kf38ek3sWi38Oe4MKc38Sf4Mai4Mak38ak38aj38Wj38mo3sWg3sWg3sWi4MWj4Mal4sen38Wi38Of3cCX3b+X3sKe4Mag4MSc4MWi4Mim4Mmm38ej4MOd4cGY4cKc4MOh4Mak4cmp4cio4cWi4sak4cim38em38al38in4Mmp38in38al3saj38aj4Maj4sin4cel38ag38CY3b+W3sKa38Oc4cai4MWi4MWh4Min4Mmn38ek4MSf4cSf4sak4cWj4smp4smr38Wj4sqq48us4Mam3sak38em38il4Mmp38ak3sWg38ek4MWi4MOb4cmm4Mei4cil4MSf4Mek38Ka3sKZ4Mek38Wg4cej4cmn4Mio4Mmn4cem4sio4cim4Mal4sms4cen4cin4sys4smp4cin38aj3sWg38ej38el3sWg38ei4Mik4Mak4cWg4sil4Mik4sup4smo4sqn4MOc4Mek4Mik4cmm4cim38ag4Mmo4cqs4cmp4cio4Mio4cmq4cus4Man4sqs4cin4cem4smo4cin38ah3sWe3cSc3sWg38ej4Mik38ik4cel4sio4cmo4sup4cim4cmp4Maj4cim4cmm4sqp4Mmn4Mil4Mio4Mip38al38eo38en4cqr4Mmq4Mio4cqq4Mal4Mem4Mek38aj38ek3cOc3sWg38el38ek3sag38ai38Sd4sem4cqo38ak4cin4Mek3sKb38Kb4cmn4cqq4Mmo4cmp4Mmp38ip3sen38en4Mmp4Mmq4Miq4cqr4Mio38am4cel4MWj3cOf3sSh3cOc3sWg38ik38ek3cSe3cKa38Kc4caj3sSe3sOe38ak4Mah4Mej4cmn4cuq4cqq4sur4sur38mp38mp38ip38ip4Mmq4cqr4cqs4Mmp38en38en4sal4MOg3sSg3sWg3sWd38eg38ij38ek3cSe3MGY3sOe4MKe4MOd3sSf4Mil4cuq4Mmo48yv4sur4Mej4Mmp4Mqp3smp38io38eo38ip4Mir4Mmq4Miq3sam4Meo4suw4cio38aj38ak4Mai3sah4Mim4Mmm4Mil38ek4Mmo4Mek4MSi38Of3sWi38aj4Min4Mmo4cus38ei3sWe38Wj3cWj3sal38io38en4Mmr38ip4Mip38eo3sWj4cqs48yx4Men4Mal3sWi38Wi3sOf38el4Mmn4Mim38ej4Mmn38el38Wj38Wh",
  },
  value23 = 144,
  value24 = 144,
  value25 = 12,
  value26 = Uint32Array.from(
    {
      length: 256,
    },
    (arg448, arg449) => {
      let local693 = arg449;
      for (let local694 = 0; local694 < 8; local694++)
        local693 =
          local693 & 1 ? 3988292384 ^ (local693 >>> 1) : local693 >>> 1;
      return local693 >>> 0;
    },
  ),
  fn34 = (arg450) =>
    Uint8Array.from([
      (arg450 >>> 24) & 255,
      (arg450 >>> 16) & 255,
      (arg450 >>> 8) & 255,
      arg450 & 255,
    ]),
  fn35 = (arg451) => {
    let local695 = new Uint8Array(
        arg451.reduce((arg452, arg453) => arg452 + arg453.length, 0),
      ),
      local696 = 0;
    for (let local697 of arg451)
      (local695.set(local697, local696), (local696 += local697.length));
    return local695;
  },
  fn36 = (arg454) => {
    let local698 = 4294967295;
    for (let local699 of arg454)
      local698 = value26[(local698 ^ local699) & 255] ^ (local698 >>> 8);
    return (local698 ^ 4294967295) >>> 0;
  },
  fn37 = (arg455, arg456) => {
    let local700 = new TextEncoder().encode(arg455),
      local701 = fn35([local700, arg456]);
    return fn35([fn34(arg456.length), local701, fn34(fn36(local701))]);
  },
  fn38 = (arg457) => {
    let local702 = "";
    for (let local703 = 0; local703 < arg457.length; local703 += 32768)
      local702 += String.fromCharCode(
        ...arg457.subarray(local703, local703 + 32768),
      );
    return btoa(local702);
  },
  fn39 = (arg458) =>
    Uint8Array.from(atob(arg458), (arg459) => arg459.charCodeAt(0)),
  value27 = fn39(value22.rgb),
  value28 = new Map(),
  value29 = new WeakMap(),
  fn40 = (arg460) => {
    let local704 = fn35([
      fn34(value23),
      fn34(value24),
      Uint8Array.from([8, 6, 0, 0, 0]),
    ]);
    return (
      "data:image/png;base64," +
      fn38(
        fn35([
          Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]),
          fn37("IHDR", local704),
          fn37("IDAT", fflate_zlibSync(arg460)),
          fn37("IEND", new Uint8Array()),
        ]),
      )
    );
  },
  fn41 = (arg461, arg462) => {
    if (value28.has(arg461)) return value28.get(arg461);
    let local705 = arg462();
    return (
      value28.size >= 128 && value28.delete(value28.keys().next().value),
      value28.set(arg461, local705),
      local705
    );
  },
  fn42 = (arg463) => {
    let local706 = /^#([0-9a-f]{6})$/i.exec(String(arg463 || ""));
    return local706
      ? Uint8Array.from(
          [0, 2, 4].map((arg464) =>
            parseInt(local706[1].slice(arg464, arg464 + 2), 16),
          ),
        )
      : null;
  },
  fn43 = (arg465, arg466, arg467) => {
    let local707 = false;
    for (
      let local708 = 0, local709 = arg467.length - 1;
      local708 < arg467.length;
      local709 = local708++
    ) {
      let local710 = arg467[local708],
        local711 = arg467[local709];
      local710[1] > arg466 != local711[1] > arg466 &&
        arg465 <
          ((local711[0] - local710[0]) * (arg466 - local710[1])) /
            (local711[1] - local710[1]) +
            local710[0] &&
        (local707 = !local707);
    }
    return local707;
  };
function fn44(arg468) {
  let local712 = Array.from(
      {
        length: 144,
      },
      () => [],
    ),
    local713 = arg468.bounds.minX,
    local714 = arg468.bounds.minY,
    local715 = arg468.bounds.width,
    local716 = arg468.bounds.height,
    fn89 = (arg469, arg470, arg471) =>
      Math.max(0, Math.min(11, Math.floor(((arg469 - arg470) / arg471) * 12)));
  for (let local717 of arg468.holes || []) {
    let local718 = local717.map((arg472) => arg472[0]),
      local719 = local717.map((arg473) => arg473[1]);
    for (
      let local720 = fn89(Math.min(...local719), local714, local716);
      local720 <= fn89(Math.max(...local719), local714, local716);
      local720++
    )
      for (
        let local721 = fn89(Math.min(...local718), local713, local715);
        local721 <= fn89(Math.max(...local718), local713, local715);
        local721++
      )
        local712[local720 * 12 + local721].push(local717);
  }
  return (arg474, arg475) =>
    arg474 >= local713 &&
    arg474 <= local713 + local715 &&
    arg475 >= local714 &&
    arg475 <= local714 + local716 &&
    fn43(arg474, arg475, arg468.polygon) &&
    !local712[
      fn89(arg475, local714, local716) * 12 + fn89(arg474, local713, local715)
    ].some((arg476) => fn43(arg474, arg475, arg476));
}
function fn45(arg477, arg478) {
  let local722 = arg477.sourceRows?.length ? arg477.sourceRows : [arg477],
    local723 = local722.flatMap((arg479) => arg479.members || []),
    local724 = (arg478 || []).filter(
      (arg480) =>
        arg480.kind === "profile" &&
        arg480.mesh &&
        /^[a-f0-9]{24}$/i.test(arg480.id),
    ),
    local725 = local723.map((arg481) => arg481.profileSourceId).find(Boolean),
    local726 = local725
      ? local724.find((arg482) => arg482.id === local725)
      : local724.find(
          (arg483) => arg483.sku === (arg477.procurementCode || arg477.code),
        );
  return local726
    ? {
        src: "/assets/bom/profile-thumbnails/" + local726.id + ".png",
        note: "当前型材真实网格的端面缩略图；规格以本行清单为准",
      }
    : null;
}
function fn46(arg484, arg485) {
  let local727 = arg484.sourceRows?.length ? arg484.sourceRows : [arg484],
    local728 = local727.flatMap((arg486) => arg486.members || []),
    local729 = new Map(
      (arg485.entities || []).map((arg487) => [arg487.id, arg487]),
    ),
    local730 = local728
      .map((arg488) => {
        let local732 = arg485.definitions?.[arg488.profileSourceId];
        if (local732?.kind === "profile" && local732.meshData?.parts?.length)
          return {
            parts: local732.meshData.parts,
            key: local732.meshData,
          };
        let local733 = local729.get(arg488.parentId || arg488.id),
          local734 = arg485.definitions?.[local733?.componentId];
        if (local734?.kind === "profile" && local734.meshData?.parts?.length)
          return {
            parts: local734.meshData.parts,
            key: local734.meshData,
          };
        let local735 =
          local734?.meshData?.parts?.[
            arg488.partIndex ??
              (local733?.sourceAssemblyPart &&
              local734.meshData.parts.length === 1
                ? 0
                : -1)
          ];
        return local735?.profileSourceId &&
          (!arg488.profileSourceId ||
            local735.profileSourceId === arg488.profileSourceId)
          ? {
              parts: [local735],
              key: local735,
            }
          : null;
      })
      .find(Boolean);
  if (!local730) return null;
  if (value29.has(local730.key)) return value29.get(local730.key);
  let local731 = (() => {
    let local736 = local730.parts,
      local737 = 1 / 0,
      local738 = -1 / 0,
      local739 = 1 / 0,
      local740 = -1 / 0;
    for (let local747 of local736)
      for (
        let local748 = 0;
        local748 + 2 < (local747.positions?.length || 0);
        local748 += 3
      ) {
        let local749 = local747.positions[local748],
          local750 = local747.positions[local748 + 1];
        ((local737 = Math.min(local737, local749)),
          (local738 = Math.max(local738, local749)),
          (local739 = Math.min(local739, local750)),
          (local740 = Math.max(local740, local750)));
      }
    if (
      ![local737, local738, local739, local740].every(Number.isFinite) ||
      local738 - local737 < 0.01 ||
      local740 - local739 < 0.01
    )
      return null;
    let local741 = Math.min(
        (value23 - value25 * 2) / (local738 - local737),
        (value24 - value25 * 2) / (local740 - local739),
      ),
      local742 = (value23 - (local738 - local737) * local741) / 2,
      local743 = (value24 - (local740 - local739) * local741) / 2,
      local744 = new Uint8Array(value23 * value24),
      fn90 = (arg489, arg490) => [
        (arg489 - local737) * local741 + local742,
        (arg490 - local739) * local741 + local743,
      ];
    for (let local751 of local736) {
      let local752 = local751.positions || [],
        local753 = local751.indices || [];
      for (let local754 = 0; local754 + 2 < local753.length; local754 += 3) {
        let local755 = local753[local754] * 3,
          local756 = local753[local754 + 1] * 3,
          local757 = local753[local754 + 2] * 3;
        if (local757 + 1 >= local752.length) continue;
        let local758 = fn90(local752[local755], local752[local755 + 1]),
          local759 = fn90(local752[local756], local752[local756 + 1]),
          local760 = fn90(local752[local757], local752[local757 + 1]),
          local761 =
            (local759[0] - local758[0]) * (local760[1] - local758[1]) -
            (local759[1] - local758[1]) * (local760[0] - local758[0]);
        if (Math.abs(local761) < 0.01) continue;
        let local762 = Math.max(
            0,
            Math.floor(Math.min(local758[0], local759[0], local760[0])),
          ),
          local763 = Math.min(
            value23 - 1,
            Math.ceil(Math.max(local758[0], local759[0], local760[0])),
          ),
          local764 = Math.max(
            0,
            Math.floor(Math.min(local758[1], local759[1], local760[1])),
          ),
          local765 = Math.min(
            value24 - 1,
            Math.ceil(Math.max(local758[1], local759[1], local760[1])),
          );
        for (let local766 = local764; local766 <= local765; local766++)
          for (let local767 = local762; local767 <= local763; local767++) {
            let local768 = local767 + 0.5,
              local769 = local766 + 0.5,
              local770 =
                ((local759[0] - local758[0]) * (local769 - local758[1]) -
                  (local759[1] - local758[1]) * (local768 - local758[0])) /
                local761,
              local771 =
                ((local760[0] - local759[0]) * (local769 - local759[1]) -
                  (local760[1] - local759[1]) * (local768 - local759[0])) /
                local761,
              local772 =
                ((local758[0] - local760[0]) * (local769 - local760[1]) -
                  (local758[1] - local760[1]) * (local768 - local760[0])) /
                local761;
            local770 >= -0.00001 &&
              local771 >= -0.00001 &&
              local772 >= -0.00001 &&
              (local744[local766 * value23 + local767] = 1);
          }
      }
    }
    if (!local744.some(Boolean)) return null;
    let local745 = new Uint8Array((value23 * 4 + 1) * value24),
      local746 = value23 * 4 + 1;
    for (let local773 = 0; local773 < value24; local773++) {
      local745[local773 * local746] = 0;
      for (let local774 = 0; local774 < value23; local774++) {
        let local775 = local773 * value23 + local774,
          local776 = local773 * local746 + 1 + local774 * 4,
          local777 =
            local744[local775] &&
            (local774 === 0 ||
              local773 === 0 ||
              local774 === value23 - 1 ||
              local773 === value24 - 1 ||
              !local744[local775 - 1] ||
              !local744[local775 + 1] ||
              !local744[local775 - value23] ||
              !local744[local775 + value23]),
          local778 = local744[local775] ? (local777 ? 92 : 198) : 255;
        ((local745[local776] = local778),
          (local745[local776 + 1] = local778),
          (local745[local776 + 2] = local778),
          (local745[local776 + 3] = 255));
      }
    }
    return {
      src: fn40(local745),
      note: "按当前型材真实截面网格生成缩略图；规格以本行清单为准",
    };
  })();
  return (value29.set(local730.key, local731), local731);
}
function fn47(arg491, arg492, arg493) {
  let local779 = arg491.sourceRows?.length ? arg491.sourceRows : [arg491],
    local780 = local779.flatMap((arg494) =>
      (arg494.members || []).map((arg495) => arg495.id),
    ),
    local781 = local780.map((arg496) => arg492.get(arg496)).find(Boolean);
  if (
    (!local781?.polygon?.length || !local781.bounds) &&
    Array.isArray(arg491.boardSizeMm) &&
    arg491.boardSizeMm.length >= 2 &&
    arg491.boardSizeMm[0] > 0 &&
    arg491.boardSizeMm[1] > 0
  ) {
    let local791 = arg491.boardSizeMm[0],
      local792 = arg491.boardSizeMm[1],
      local793 = arg491.boardSizeMm[2] || 18,
      local794 = String(arg491.material || ""),
      local795 =
        arg493?.entities?.find((arg497) => local780.includes(arg497.id))
          ?.materialId ||
        (/亚克力|透明|长虹/.test(local794)
          ? "acrylic-clear"
          : "marine-plywood");
    local781 = {
      polygon: [
        [0, 0],
        [local791, 0],
        [local791, local792],
        [0, local792],
      ],
      bounds: {
        minX: 0,
        minY: 0,
        width: local791,
        height: local792,
      },
      holes: [],
      materialId: local795,
      thickness: local793,
    };
  }
  if (
    !local781?.polygon?.length ||
    !local781.bounds ||
    !Number.isFinite(local781.bounds.width) ||
    !Number.isFinite(local781.bounds.height) ||
    local781.bounds.width <= 0 ||
    local781.bounds.height <= 0
  )
    return null;
  let local782 =
      arg493.materials?.[local781.materialId] ||
      materialAssets_BUILTIN_MATERIALS[local781.materialId] ||
      {},
    local783 = local782.baseMaterialId || local781.baseMaterialId,
    local784 =
      local783 === "marine-plywood" || local781.materialId === "marine-plywood",
    local785 =
      materialAssets_getFlutedAcrylicAxis(local782) ||
      materialAssets_getFlutedAcrylicAxis({
        id: local781.materialId,
      }),
    local786 =
      fn42(local781.color) ||
      fn42(local782.color) ||
      fn42(local784 ? "#ffffff" : "#d9eef5") ||
      Uint8Array.from([217, 238, 245]),
    local787 =
      local783 === "acrylic-clear" ||
      local781.materialId === "acrylic-clear" ||
      local781.materialId === "acrylic" ||
      !!local785,
    local788 = Number.isFinite(local782.opacity)
      ? Math.max(0, Math.min(1, local782.opacity))
      : local787
        ? 0.42
        : 1,
    local789 = local781.thickness || arg491.boardSizeMm?.[2] || 12,
    local790 = JSON.stringify([
      local781.polygon,
      local781.holes,
      local781.bounds,
      local789,
      [...local786],
      local788,
      local784,
      local785,
    ]);
  return fn41(local790, () => {
    let local796 = fn44(local781),
      fn91 = (arg498) => {
        let local811 = arg498[0] - local781.bounds.minX,
          local812 = arg498[1] - local781.bounds.minY;
        return [local811 - 0.34 * local812, 0.12 * local811 + 0.58 * local812];
      },
      local797 = local781.polygon.map(fn91),
      local798 = Math.min(...local797.map((arg499) => arg499[0])),
      local799 = Math.max(...local797.map((arg500) => arg500[0])),
      local800 = Math.min(...local797.map((arg501) => arg501[1])),
      local801 = Math.max(...local797.map((arg502) => arg502[1])),
      local802 = Math.min(
        (value23 - 2 * value25) / (local799 - local798),
        (value24 - 2 * value25 - 8) / (local801 - local800),
      ),
      local803 = Math.max(5, Math.min(12, local789 * local802 * 0.7)),
      local804 = (value23 - (local799 - local798) * local802) / 2,
      local805 = (value24 - (local801 - local800) * local802 - local803) / 2,
      local806 = 0.58 + 0.34 * 0.12,
      local807 = new Uint8Array(value23 * value24),
      local808 = new Uint8Array(value23 * value24),
      fn92 = (arg503, arg504, arg505) => {
        let local813 = (arg503 + 0.5 - local804) / local802 + local798,
          local814 = (arg504 + 0.5 - local805 - arg505) / local802 + local800,
          local815 = (0.58 * local813 + 0.34 * local814) / local806,
          local816 = (-0.12 * local813 + local814) / local806;
        return [
          local815 + local781.bounds.minX,
          local816 + local781.bounds.minY,
          local815,
          local816,
        ];
      };
    for (let local817 = 0; local817 < value24; local817++)
      for (let local818 = 0; local818 < value23; local818++) {
        let local819 = local817 * value23 + local818,
          local820 = fn92(local818, local817, 0);
        if (
          ((local807[local819] = local796(local820[0], local820[1]) ? 1 : 0),
          !local807[local819])
        ) {
          let local821 = fn92(local818, local817, local803);
          local808[local819] = local796(local821[0], local821[1]) ? 1 : 0;
        }
      }
    let local809 = new Uint8Array((value23 * 4 + 1) * value24),
      local810 = value23 * 4 + 1;
    for (let local822 = 0; local822 < value24; local822++) {
      local809[local822 * local810] = 0;
      for (let local823 = 0; local823 < value23; local823++) {
        let local824 = local822 * value23 + local823,
          local825 = local822 * local810 + 1 + local823 * 4,
          local826 = local807[local824],
          local827 =
            local826 &&
            (local823 === 0 ||
              local822 === 0 ||
              local823 === value23 - 1 ||
              local822 === value24 - 1 ||
              !local807[local824 - 1] ||
              !local807[local824 + 1] ||
              !local807[local824 - value23] ||
              !local807[local824 + value23]),
          local828 = local826 ? fn92(local823, local822, 0) : null,
          local829 =
            local784 && local828
              ? ((Math.floor((local828[3] / local781.bounds.height) * 31) &
                  31) *
                  32 +
                  (Math.floor((local828[2] / local781.bounds.width) * 31) &
                    31)) *
                3
              : 0,
          local830 =
            local788 < 1 &&
            (Math.floor(local823 / 9) + Math.floor(local822 / 9)) % 2
              ? 241
              : 255,
          local831 =
            local785 && local828
              ? local785 === "x"
                ? local828[3]
                : local828[2]
              : 0,
          local832 = local785
            ? Math.max(
                7,
                (local785 === "x"
                  ? local781.bounds.height
                  : local781.bounds.width) / 24,
              )
            : 1,
          local833 =
            local785 && local826
              ? Math.pow(
                  Math.max(0, Math.cos((local831 / local832) * Math.PI * 2)),
                  2,
                )
              : 0;
        for (let local834 = 0; local834 < 3; local834++) {
          let local835 =
            local784 && local826
              ? (value27[local829 + local834] * local786[local834]) / 255
              : local785
                ? local786[local834] * (0.78 + 0.22 * local833)
                : local786[local834];
          local809[local825 + local834] = local826
            ? Math.round(
                local827
                  ? local835 * 0.68
                  : local835 * local788 + local830 * (1 - local788),
              )
            : local808[local824]
              ? Math.round(local786[local834] * 0.62)
              : 255;
        }
        local809[local825 + 3] = 255;
      }
    }
    return {
      src: fn40(local809),
      note: "按当前板件斜视轮廓、板厚和材质生成缩略图；加工孔位以图纸为准",
    };
  });
}
var fn48 = (arg506) =>
  String(arg506)
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")
    .replace(/\.dxf$/i, "")
    .slice(0, 176) + ".dxf";
function boardSheetDxfName_2(arg507) {
  if (
    !/^S\d{3,}$/.test(arg507?.id) ||
    arg507.id.length > 32 ||
    !Number.isFinite(arg507.thickness) ||
    arg507.thickness <= 0 ||
    typeof arg507.material != "string"
  )
    throw Error("原片命名信息无效");
  let local836 =
      arg507.material
        .replace(/^板材\s*·\s*/, "")
        .replace(/^亚克力\s*·\s*透明$/, "透明亚克力")
        .replace(/^亚克力\s*·\s*直纹透明.*$/, "直纹透明亚克力")
        .trim() || "板材",
    local837 = String(arg507.thickness),
    local838 = arg507.placements?.some(
      (arg508) => arg508.board.missingFastenerHoles,
    )
      ? "整板排版图-未含固定件孔"
      : "整板排版图";
  return fn48(
    arg507.id +
      "-" +
      local836.slice(
        0,
        176 - arg507.id.length - local837.length - local838.length - 3,
      ) +
      local837 +
      "mm" +
      local838,
  );
}
function fn49(arg509) {
  let local839 = new Set();
  return arg509.sheets.map((arg510) => {
    let local840 = boardSheetDxfName_2(arg510);
    if (local839.has(local840)) throw Error("原片 DXF 文件名重复：" + local840);
    return (
      local839.add(local840),
      {
        name: local840,
        data: panelGeometry_l(arg510),
      }
    );
  });
}
var value30 = {
    "drawer-threeway-kit:USER-CUBE-2020": "drawer-cube-2020.png",
    "cube-connector-kit:USER-CUBE-2020": "drawer-cube-2020.png",
    "drawer-shelf-support-kit:SHELF-SUPPORT-2020":
      "drawer-shelf-support-2020.png",
    "shelf-support-kit:SHELF-SUPPORT-2020": "drawer-shelf-support-2020.png",
    "shelf-support-kit:SHELF-SUPPORT-3030": "drawer-shelf-support-3030.png",
    "shelf-support-kit:SHELF-SUPPORT-4040": "drawer-shelf-support-4040.png",
    "drawer-rail-t-nut:T-NUT-M4-cabinet-30": "drawer-rail-t-nut-m4-30.png",
    "board-fastener-kit:BOARD-L-KIT-2020": "board-l-kit-2020.png",
    "board-fastener-kit:BOARD-L-KIT-3030": "board-l-kit-3030.png",
    "board-fastener-kit:BOARD-L-KIT-4040": "board-l-kit-4040.png",
    "slider-kit:SLIDER-KIT-3030": "slider-kit-3030.png",
    "slider-kit:SLIDER-KIT-4040": "slider-kit-4040.png",
  },
  value31 = {};
function rows_2(arg511) {
  let local841 = new Map();
  for (let local842 of arg511.entities) {
    if (["line", "curve", "guide", "dimension"].includes(local842.type))
      continue;
    let local843 = arg511.definitions[local842.componentId],
      local844 = (local842.scale || [1, 1, 1]).map(Math.abs),
      local845 = local842.length === void 0 ? "" : local842.length,
      local846 =
        local842.type === "face"
          ? [
              Math.max(...local842.polygon.map((arg512) => arg512[0])) -
                Math.min(...local842.polygon.map((arg513) => arg513[0])),
              Math.max(...local842.polygon.map((arg514) => arg514[1])) -
                Math.min(...local842.polygon.map((arg515) => arg515[1])),
              Math.abs(local842.depth),
            ]
          : null,
      local847 =
        local846 ||
        local842.size ||
        (local845 === "" ? local843?.bounds?.size : null),
      local848 = local847?.map((arg516, arg517) => arg516 * local844[arg517]),
      local849 =
        local842.type === "face"
          ? JSON.stringify({
              polygon: local842.polygon.map((arg518) =>
                arg518.map((arg519, arg520) => arg519 * local844[arg520]),
              ),
              holes: (local842.holes || []).map((arg521) =>
                arg521.map((arg522) =>
                  arg522.map((arg523, arg524) => arg523 * local844[arg524]),
                ),
              ),
            })
          : "",
      local850 = [
        local842.componentId || local842.type,
        local845,
        local848?.join("x"),
        local849,
      ].join("|");
    (local841.has(local850) ||
      local841.set(local850, {
        name: local843?.name || local842.name,
        sku: local843?.sku || "",
        length: local845,
        size:
          local848?.map((arg525) => Number(arg525.toFixed(1))).join(" × ") ||
          "",
        quantity: 0,
      }),
      local841.get(local850).quantity++);
  }
  return [
    ...local841.values(),
    ...machiningAccessories_listSpecifiedHardwareRequirements(arg511).map(
      (arg526) => ({
        name:
          arg526.role === "clip"
            ? "连接加工配套 · 弹性扣件 " + arg526.sku
            : "连接加工配套 · " +
              (arg526.standard === "无头全牙紧定螺丝"
                ? "全牙螺杆"
                : arg526.standard === "DIN 912"
                  ? "杯头螺丝 DIN 912"
                  : arg526.standard === "ISO 7380-1"
                    ? "半圆头螺丝 ISO 7380-1"
                    : "螺丝 " + arg526.standard) +
              " " +
              arg526.thread +
              "×" +
              arg526.lengthMm,
        sku: arg526.sku,
        length: arg526.role === "screw" ? arg526.lengthMm : "",
        size: "",
        quantity: arg526.quantity,
      }),
    ),
  ];
}
function selectedProductionBoard_2(arg527, arg528) {
  let local851 = panelGeometry_d(arg527),
    local852 =
      local851.boards.find((arg529) => arg529.id === arg528) ||
      local851.boards.find((arg530) => arg530.entityId === arg528);
  if (!local852)
    throw Error(
      [...local851.issues, ...local851.pendingMaterials].find(
        (arg531) => arg531.id === arg528 || arg531.entityId === arg528,
      )?.reason || "所选板件未通过生产预检",
    );
  return local852;
}
function boardBatchZip_2(arg532) {
  if (!arg532?.sheets?.length) throw Error("当前工程没有可导出的原片");
  return fflate_zipSync(
    Object.fromEntries([
      ...fn49(arg532).map(({ name: arg533, data: arg534 }) => [
        arg533,
        fflate_strToU8(arg534),
      ]),
      ...(arg532.unplaced?.length
        ? [
            [
              "未排板件.txt",
              fflate_strToU8(
                arg532.unplaced
                  .map(
                    (arg535) =>
                      (arg535.board?.partNumber || arg535.id) +
                      " " +
                      (arg535.board?.name || "") +
                      "：" +
                      arg535.reason.replaceAll(
                        arg535.id,
                        arg535.board?.partNumber || arg535.id,
                      ),
                  )
                  .join("\n"),
              ),
            ],
          ]
        : []),
    ]),
  );
}
function cadBatchZip_2(
  arg536,
  arg537,
  arg538,
  {
    recipes: arg539,
    installedConnectionStatus: arg540,
    preparedBoards: arg541 = [],
    allowEmpty: arg542 = false,
    includeZip: arg543 = true,
  } = {},
) {
  if (!["all", "metal", "board"].includes(arg538))
    throw Error("CAD 导出范围无效");
  arg538 !== "board" && machiningPlan_v(arg536);
  let local853 = arg537.rows.filter((arg544) =>
      arg538 === "all"
        ? ["profiles", "boards"].includes(arg544.section)
        : arg544.section === (arg538 === "metal" ? "profiles" : "boards"),
    ),
    local854 =
      arg538 === "board"
        ? null
        : machiningPlan_t(arg536, arg537, {
            recipes: arg539,
          }),
    local855 = new Map(
      (local854?.entries || []).map((arg545) => [arg545.member.id, arg545]),
    ),
    local856 = local853.some((arg546) => arg546.section === "boards")
      ? panelGeometry_d(arg536)
      : null,
    local857 = new Map(arg541.map((arg547) => [arg547.id, arg547])),
    local858 = new Map(
      (local856?.issues || []).map((arg548) => [arg548.id, arg548.reason]),
    ),
    local859 = {},
    local860 = [],
    local861 = [],
    local862 = new Set(),
    local863 = [],
    local864 = 0,
    local865 = 0,
    local866 = 0;
  for (let local869 of local853) {
    if (local869.members.length !== local869.quantity)
      throw Error("位置 " + local869.position + " 的逐件编号与数量不一致");
    for (let [local870, local871] of local869.members.entries()) {
      if (local862.has(local871.id))
        throw Error("型材或板件成员重复：" + local871.id);
      local862.add(local871.id);
      let local872 = local855.get(local871.id);
      if (local869.section === "profiles" && !local872?.includeDrawing) {
        if (!local872)
          throw Error("型材 " + local871.id + " 不在全工程收集结果中");
        (local872.status === "仅攻丝" ? local865++ : local866++,
          local872.pending &&
            local861.push(
              (local871.partNumber || local871.id) +
                "：抽屉参考型材攻丝有效深度及孔位未核实，未出图",
            ));
        let local882 =
            local869.procurementSpec ||
            local869.stockName ||
            local869.name ||
            "铝型材",
          local883 = Number.isFinite(local869.lengthMm)
            ? Number(local869.lengthMm.toFixed(1)) + " mm"
            : "—",
          local884 = local869.machiningPlan || local872.status || "无加工";
        local863.push([
          local869.position,
          local871.partNumber || local871.id,
          local882,
          local869.material || "铝本色",
          local883,
          local872.pending ? "仅攻丝（待核实，未出图）" : local872.status,
          local884,
          "无需加工图",
        ]);
        continue;
      }
      let local873 = String(
          local869.section === "boards"
            ? local856?.boards.find(
                (arg549) =>
                  arg549.id === local871.id || arg549.entityId === local871.id,
              )?.partNumber ||
                local871.partNumber ||
                local871.id
            : local871.partNumber || local871.id,
        ).replace(/[\\/:*?"<>|]/g, "_"),
        local874 =
          (local869.section === "profiles" ? "型材" : "板件") +
          "/" +
          String(local869.position).replace(/[\\/:*?"<>|]/g, "_") +
          "-" +
          (local870 + 1) +
          "-" +
          local873 +
          ".dxf",
        local875 =
          local869.kind === "drawer-profile"
            ? "抽屉参考型材攻丝有效深度及孔位未核实"
            : local858.get(local871.id);
      if (local869.section === "profiles" && !local875 && arg540) {
        for (let local885 of arg536.connections || [])
          if (
            local885.machining?.some(
              (arg550) => arg550.ownerEntityId === local871.id,
            )
          ) {
            let local886 = arg540(arg536, local885);
            if (local886.state !== "valid")
              throw Error(
                "连接加工 " +
                  local885.id +
                  " 已失效：" +
                  (local886.reason || "加工数据未就绪"),
              );
          }
      }
      let local876 =
        local869.section === "boards" && !local875
          ? local857.get(local871.id) ||
            selectedProductionBoard_2(arg536, local871.id)
          : null;
      if (
        local876?.cutting?.source === "verified-wood-drawer" &&
        !local876.preparedMachining
      )
        throw Error(
          "板件 " +
            (local871.partNumber || local871.id) +
            " 加工轮廓未准备，已停止批量 CAD 导出",
        );
      let local877 =
          local869.section === "profiles"
            ? local875
              ? machiningPlan_e(
                  machiningPlan_w(arg536, local869, local871.id),
                  {
                    referenceReason: local875,
                  },
                )
              : machiningPlan_e(local872.data)
            : local875
              ? panelGeometry_k(arg536, local871, local875)
              : panelGeometry_j(local876),
        local878 = !!local876?.missingFastenerHoles,
        local879 =
          (local875
            ? "待核对设计参考-不可投产"
            : local878
              ? "轮廓DXF-未含固定件孔"
              : "生产就绪") +
          "/" +
          local874;
      if (Object.hasOwn(local859, local879))
        throw Error("CAD 文件名重复：" + local879);
      let local880 =
          local869.section === "profiles"
            ? local869.procurementSpec ||
              local869.stockName ||
              local869.name ||
              "铝型材"
            : local869.name || "板件",
        local881 =
          local869.section === "profiles" && Number.isFinite(local869.lengthMm)
            ? Number(local869.lengthMm.toFixed(1)) + " mm"
            : Array.isArray(local869.boardSizeMm)
              ? local869.boardSizeMm
                  .map((arg551) => Number(arg551.toFixed(1)))
                  .join("×") + " mm"
              : "—";
      ((local859[local879] = fflate_strToU8(local877)),
        local863.push([
          local869.position,
          local871.partNumber || local871.id,
          local880,
          local869.material || "—",
          local881,
          local875
            ? "待核实设计参考"
            : local878
              ? "仅轮廓，固定件板孔未核实"
              : local872?.status === "仅攻丝"
                ? "仅攻丝加工图"
                : "有孔加工图",
          local869.machiningPlan || local872?.status || "详见DXF",
          local879,
        ]),
        (local875 || local878) &&
          local860.push(
            local874 +
              "：" +
              (local875 || "固定件板孔未核实，DXF 仅含已核实轮廓"),
          ),
        local864++);
    }
  }
  if (!local864 && !local865 && !local866 && !arg542)
    throw Error("当前范围没有可导出的型材或板件");
  let fn93 = (arg552) => String(arg552).replace(/[\r\n\t]/g, " ");
  ((local859["加工图目录.tsv"] = fflate_strToU8(
    [
      "清单位置\t零件号\t型号规格\t材质颜色\t下料长度\t加工状态\t加工说明\t文件路径",
      ...local863.map((arg553) => arg553.map(fn93).join("\t")),
    ].join("\n"),
  )),
    (local859["待核对清单.txt"] = fflate_strToU8(
      "模型成员 " +
        local863.length +
        " 件 = 图纸 " +
        local864 +
        " 件 + 未出图仅攻丝 " +
        local865 +
        " 件 + 无加工 " +
        local866 +
        " 件；生产就绪图纸 " +
        (local864 - local860.length) +
        " 件；设计参考图纸 " +
        local860.length +
        " 件；资料未齐未出图 " +
        local861.length +
        " 件。\n设计参考仅含已知几何，不可投产；孔位、攻丝或固定件加工需核实。\n\n" +
        ([...local860, ...local861].join("\n") || "无"),
    )));
  let local867 = new Set(),
    local868 = Object.entries(local859)
      .filter(([arg554]) => arg554.toLowerCase().endsWith(".dxf"))
      .map(([arg555, arg556]) => {
        let local887 = fn48(arg555.replaceAll("/", "-"));
        if (local867.has(local887)) {
          let local888 = local887.slice(0, -4),
            local889 = 2;
          for (; local867.has(fn48(local888 + "-" + local889));) local889++;
          local887 = fn48(local888 + "-" + local889);
        }
        return (
          local867.add(local887),
          {
            name: local887,
            data: arg556,
          }
        );
      });
  return {
    bytes: arg543 ? fflate_zipSync(local859) : null,
    cadFiles: local868,
    count: local864,
    pending: local860.length + local861.length,
    tapOnly: local865,
    noWork: local866,
    modelCount: local863.length,
  };
}
function listAssets_2(arg557, arg558, arg559, arg560, arg561) {
  let local890 = {},
    local891 = {},
    local892 = new Map();
  if (
    arg557.sections.some(
      (arg562) => arg562.key === "boards" && arg562.rows.length,
    )
  ) {
    let local893 = panelGeometry_d(arg558);
    for (let local894 of local893.boards) local892.set(local894.id, local894);
    for (let local895 of local893.boards)
      local892.has(local895.entityId) ||
        local892.set(local895.entityId, local895);
  }
  for (let local896 of arg557.sections)
    for (let local897 of local896.rows) {
      let local898 =
        local897.section === "profiles"
          ? fn45(local897, arg560) || fn46(local897, arg558)
          : local897.section === "boards"
            ? fn47(local897, local892, arg558)
            : local897.section === "accessories"
              ? fn24(local897, arg558, arg560, value30, value31)
              : null;
      local898 &&
        ((local890[local897.position] = local898.src),
        local898.note && (local891[local897.position] = local898.note));
    }
  return {
    images: local890,
    photoNotes: local891,
  };
}
function activate_2(arg563) {
  let fn94 = (arg564, arg565) =>
      listAssets_2(
        arg564,
        arg565,
        new Map(),
        arg563.viewport.app.catalog?.items,
        arg563.viewport.app.materials,
      ),
    local899 = false;
  (arg563.registerCommand({
    id: "manual.show",
    label: "安装步骤",
    execute: async () => (
      await reportAccess_canAccessReports(),
      (await reportAccess_canPreviewReports(arg563.document.read()))
        ? fn33(arg563, value30, value31, fn94)
        : reportAccess_showReportExportRequiredDialog(arg563, "安装步骤")
    ),
  }),
    arg563.registerCommand({
      id: "manual.example",
      label: "安装示例",
      execute: async () => (
        await reportAccess_canAccessReports(),
        fn23(arg563, {
          assetsFor: fn94,
        })
      ),
    }),
    arg563.registerCommand({
      id: "bom.show",
      label: "清单与图纸",
      execute: async () => {
        if (local899) return;
        local899 = true;
        let local900 = false,
          local901 = arg563.ui.dialog(
            "清单与图纸",
            document.createTextNode("正在验证报告权限并生成清单…"),
            {
              width: 360,
            },
          );
        local901.addEventListener("close", () => {
          local900 = true;
        });
        let local902 = arg563.on("project-context", () => {
          ((local900 = true), local901.open && local901.close());
        });
        try {
          let fn95 = function (arg566 = null) {
            if (fn109()) {
              fn110();
              return;
            }
            if (!fn111()) return;
            let local955 = !!arg566?.manualPurchase,
              local956 =
                arg566?.sourceRows ||
                local931?.rows.filter(
                  (arg567) => arg567.sourceKey === arg566?.sourceKey,
                ) ||
                [],
              local957 = local956[0],
              local958 = local903.bomPurchase || {
                version: 1,
                overrides: [],
                items: [],
              },
              local959 = local958.overrides.find(
                (arg568) => arg568.sourceKey === local957?.sourceKey,
              ),
              local960 = local955
                ? local958.items.find(
                    (arg569) => "manual:" + arg569.id === arg566.sourceKey,
                  )
                : local959,
              local961 = document.createElement("section");
            ((local961.className = "bom-purchase-dialog"),
              (local961.close = () => local961.remove()));
            let local962 = document.createElement("h2");
            local962.textContent = arg566
              ? "编辑采购 · " + arg566.position
              : "新增采购配件";
            let local963 = document.createElement("p");
            local963.textContent =
              arg566 && !local955
                ? "模型用量 " +
                  arg566.modelQuantity +
                  " " +
                  arg566.unit +
                  "；采购数量与规格单独保存，不更改模型或加工图。"
                : local955
                  ? "手填采购项不生成模型或安装步骤。"
                  : "新增手填采购项不生成模型或安装步骤。";
            let local964 = document.createElement("div");
            local964.className = "bom-purchase-grid";
            let local965 = {};
            for (let [local970, local971, local972, local973] of [
              [
                "name",
                "采购名称",
                local960?.name ??
                  arg566?.purchaseName ??
                  (arg566 ? machiningPlan_m(arg566).shortName : ""),
                "text",
              ],
              [
                "spec",
                "采购规格",
                local960?.spec ?? arg566?.purchaseSpec ?? "",
                "text",
              ],
              [
                "quantity",
                "采购数量",
                local955
                  ? (local960?.quantity ?? arg566?.quantity ?? 1)
                  : (arg566?.quantity ?? 1),
                "number",
              ],
              [
                "unit",
                "采购单位",
                local960?.unit ?? arg566?.unit ?? "个",
                "text",
              ],
              [
                "wallThicknessMm",
                "采购壁厚 mm（可选）",
                local960?.wallThicknessMm ?? "",
                "number",
              ],
              ["color", "采购颜色（可自填）", local960?.color ?? "", "text"],
              [
                "remark",
                "手填备注",
                local960?.remark ?? arg566?.remark ?? "",
                "text",
              ],
            ]) {
              let local974 = document.createElement("label");
              local974.textContent = local971;
              let local975 = document.createElement(
                local970 === "remark" ? "textarea" : "input",
              );
              (local970 !== "remark" && (local975.type = local973),
                (local975.value = local972),
                (local975.dataset.purchaseField = local970),
                (local975.maxLength =
                  local970 === "unit"
                    ? 40
                    : local970 === "remark"
                      ? 2000
                      : 500),
                local973 === "number" &&
                  ((local975.min =
                    local970 === "wallThicknessMm" ? "0.001" : "0"),
                  (local975.max =
                    local970 === "wallThicknessMm" ? "100" : "1000000"),
                  (local975.step = "any")),
                local970 === "wallThicknessMm" &&
                  local975.setAttribute("list", "bom-wall-thickness-choices"),
                local970 === "color" &&
                  local975.setAttribute("list", "bom-color-choices"),
                local974.append(local975),
                local964.append(local974),
                (local965[local970] = local975));
            }
            for (let [local976, local977] of [
              ["bom-wall-thickness-choices", ["1.5", "1.8", "2", "2.5", "3"]],
              ["bom-color-choices", ["银色", "黑色", "白色"]],
            ]) {
              let local978 = document.createElement("datalist");
              local978.id = local976;
              for (let local979 of local977) {
                let local980 = document.createElement("option");
                ((local980.value = local979), local978.append(local980));
              }
              local964.append(local978);
            }
            let local966 = document.createElement("div");
            local966.className = "dialog-buttons";
            let local967 = document.createElement("button");
            ((local967.type = "button"),
              (local967.textContent = "取消"),
              (local967.onclick = () => local961.close()));
            let local968 = document.createElement("button");
            ((local968.type = "button"),
              (local968.textContent = "保存采购设置"));
            let local969 = document.createElement("button");
            ((local969.type = "button"),
              (local969.textContent = local955
                ? "删除手填项"
                : "恢复模型采购量"));
            let fn117 = (arg570) => {
              (arg563.document.transact("修改采购清单", (arg571) => {
                arg571.bomPurchase = arg570;
              }),
                local961.close(),
                fn107());
            };
            ((local968.onclick = () => {
              try {
                fn98();
                let local981 = local965.name.value.trim(),
                  local982 = local965.spec.value.trim(),
                  local983 = Number(local965.quantity.value),
                  local984 = local965.unit.value.trim(),
                  local985 =
                    local965.wallThicknessMm.value === ""
                      ? void 0
                      : Number(local965.wallThicknessMm.value),
                  local986 = local965.color.value.trim();
                if (
                  !local981 ||
                  !local984 ||
                  !local965.quantity.value ||
                  !Number.isFinite(local983) ||
                  local983 < 0 ||
                  local983 > 1000000 ||
                  (local985 !== void 0 &&
                    (!Number.isFinite(local985) ||
                      local985 <= 0 ||
                      local985 > 100))
                )
                  throw Error("请填写名称、单位和有效采购数量；壁厚须为正数");
                let local987 = local965.remark.value.trim();
                if (local987.length > 2000) throw Error("备注最多 2000 字");
                let local988 = {
                    name: local981,
                    spec: local982,
                    quantity: local983,
                    unit: local984,
                    remark: local987,
                    ...(local985 === void 0
                      ? {}
                      : {
                          wallThicknessMm: local985,
                        }),
                    ...(local986
                      ? {
                          color: local986,
                        }
                      : {}),
                  },
                  local989 = structuredClone(local958);
                if (local955) {
                  let local990 = local989.items.findIndex(
                    (arg572) => arg572.id === local960.id,
                  );
                  local989.items[local990] = {
                    id: local960.id,
                    ...local988,
                  };
                } else {
                  if (local957) {
                    let local991 = 0;
                    for (let [local992, local993] of local956.entries()) {
                      let local994 =
                        local992 === local956.length - 1
                          ? local983 - local991
                          : Math.floor(
                              (local983 * local993.modelQuantity) /
                                arg566.modelQuantity,
                            );
                      local991 += local994;
                      let local995 = local989.overrides.findIndex(
                          (arg573) => arg573.sourceKey === local993.sourceKey,
                        ),
                        local996 = {
                          sourceKey: local993.sourceKey,
                          sourceSignature: local993.sourceSignature,
                          ...local988,
                          quantity: local994,
                        };
                      local995 < 0
                        ? local989.overrides.push(local996)
                        : (local989.overrides[local995] = local996);
                    }
                  } else
                    local989.items.push({
                      id: crypto.randomUUID(),
                      ...local988,
                    });
                }
                fn117(local989);
              } catch (local997) {
                arg563.ui.message(local997.message, true);
              }
            }),
              (local969.onclick = () => {
                try {
                  fn98();
                  let local998 = structuredClone(local958);
                  (local955
                    ? (local998.items = local998.items.filter(
                        (arg574) => arg574.id !== local960.id,
                      ))
                    : (local998.overrides = local998.overrides.filter(
                        (arg575) =>
                          !local956.some(
                            (arg576) => arg576.sourceKey === arg575.sourceKey,
                          ),
                      )),
                    fn117(local998));
                } catch (local999) {
                  arg563.ui.message(local999.message, true);
                }
              }),
              arg566 && local966.append(local969),
              local966.append(local967, local968),
              local961.append(local962, local963, local964, local966),
              local911.append(local961),
              local965.name.focus());
          };
          if (
            (window.desktop?.reportPreviewAccess ||
              (await reportAccess_canAccessReports()),
            local900)
          )
            return;
          let local903 = arg563.document.read(),
            local904 = arg563.viewport.app.connectionRecipes;
          try {
            if (local903.bomPurchase?.overrides?.length) {
              let local1000 = profileCatalog_computeProfileCatalogBom(
                  local903,
                  {
                    recipes: local904,
                  },
                ),
                local1001 = machiningFeatures_reconcilePurchaseOverrides(
                  local1000,
                  local903.bomPurchase,
                );
              local1001.changed &&
                (arg563.document.transact("同步当前模型采购设置", (arg577) => {
                  arg577.bomPurchase = structuredClone(local1001.purchase);
                }),
                (local903 = arg563.document.read()));
            }
          } catch {}
          let local905 = await reportAccess_canPreviewReports(local903),
            local906 = JSON.stringify(local903),
            local907 = null,
            local908 = false;
          if (
            local900 ||
            JSON.stringify(arg563.viewport.app.doc.state) !== local906
          )
            return;
          let local909 = local903.bomSettings || {},
            local910 = new Set(),
            local911 = document.createElement("dialog");
          ((local911.className = "bom-dialog"),
            (local911.style.cssText =
              "width:min(1320px,96vw);height:min(800px,94vh);max-width:96vw;max-height:94vh;min-width:620px;min-height:360px;padding:0;resize:both;overflow:hidden"));
          let local912 = document.createElement("style");
          ((local912.textContent =
            machiningPlan_n +
            machiningPlan_o +
            machiningPlan_p +
            machiningPlan_i +
            machiningPlan_j +
            value1 +
            value2 +
            value6 +
            value4 +
            '.bom-dialog:not(.bom-workbench-dialog){display:flex;flex-direction:column;border:1px solid #7f98ab;box-shadow:0 12px 36px #25374355}.bom-dialog:not([open]){display:none}.bom-dialog .bom-titlebar{flex:none;display:flex;align-items:center;gap:12px;padding:9px 14px;background:#233c54;color:white;cursor:move;user-select:none}.bom-dialog .bom-titlebar span{font-size:12px;color:#c8d7e4}.bom-dialog .bom-titlebar button{margin-left:auto;font-size:20px;color:var(--ui-title-ink,#24517c);background:transparent;border:0;cursor:pointer}.bom-dialog:not(.bom-workbench-dialog)>.bom-scroll{flex:1;min-height:0;max-height:none;overflow:auto}.bom-dialog .bom-actions,.bom-dialog .bom-error,.bom-dialog .bom-legacy{flex:none}.bom-dialog .bom-legacy .bom-scroll{max-height:40vh}.bom-dialog .bom-list-page td .purchase-choice{display:inline-flex;gap:3px;align-items:center;margin:2px 3px}.bom-dialog .bom-list-page td .purchase-choice select,.bom-dialog .bom-list-page td .purchase-choice input{width:70px;font:11px "Microsoft YaHei",sans-serif}.bom-dialog{font-family:"Microsoft YaHei","微软雅黑",Arial,sans-serif}.bom-dialog .bom-controls{display:flex;flex-wrap:wrap;gap:8px;padding:12px;background:#eaf0f4}.bom-dialog .bom-controls label{display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:145px}.bom-dialog .bom-controls input{font:inherit;padding:5px}.bom-dialog:not(.bom-workbench-dialog)>.bom-scroll{overflow:auto;background:#e9eef2}.bom-dialog .bom-actions{display:flex;gap:8px;justify-content:flex-end;padding:10px;border-top:1px solid #cbd8e1}.bom-dialog .bom-error{color:#a32222;padding:6px 12px;white-space:pre-wrap}.bom-workbench-dialog{width:min(1320px,96vw);max-height:94vh;overflow:auto;padding:0}.bom-dialog .bom-list-page{box-shadow:0 3px 15px #9cabb344}.bom-dialog .bom-legacy .bom-scroll{max-height:60vh}.bom-list-page [data-purchase-edit],.bom-list-page [data-purchase-add]{font:11px/1.4 "Microsoft YaHei",sans-serif;color:#1f3864;background:white;border:1px solid #b9c7d4;padding:2px 6px;cursor:pointer;margin-left:8px}.bom-purchase-dialog{min-width:min(580px,92vw);max-width:92vw;padding:18px;border:1px solid #b9c7d4;font:13px/1.6 "Microsoft YaHei",sans-serif}.bom-purchase-dialog h2{font-size:17px;color:#1f3864;margin:0 0 9px}.bom-purchase-dialog p{color:#63717c}.bom-purchase-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bom-purchase-grid label{display:flex;flex-direction:column;gap:3px}.bom-purchase-grid input{font:inherit;border:1px solid #bdc8d1;padding:6px}.bom-purchase-dialog .dialog-buttons{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.bom-purchase-dialog .dialog-buttons button{font:inherit;padding:6px 13px;cursor:pointer}@media print{.bom-list-page [data-purchase-edit],.bom-list-page [data-purchase-add]{display:none}}'),
            (local912.textContent += value3),
            (local912.textContent +=
              '.bom-dialog{font:13px/1.5 "Microsoft YaHei UI","Microsoft YaHei","Segoe UI",sans-serif;color:#24364b;background:#f4f7fb;border-color:#cedae8}.bom-dialog .bom-titlebar{background:var(--ui-title-bg,#dcecf9);color:var(--ui-title-ink,#24517c);border-bottom:1px solid var(--ui-title-line,#b8d2e8)}.bom-dialog .bom-titlebar span{font-size:12px;color:var(--ui-title-ink,#24517c)}.bom-dialog .bom-controls,.bom-dialog .bom-actions,.bom-dialog .bom-card h3,.bom-dialog .bom-filter,.bom-dialog .bom-list-head,.bom-dialog .bom-vip-table th{background:#eaf2fb;border-color:#cedae8}.bom-dialog:not(.bom-workbench-dialog)>.bom-scroll,.bom-dialog .bom-workbench{background:#f4f7fb}.bom-dialog .bom-card,.bom-dialog .bom-legacy,.bom-dialog .bom-entry{border-color:#cedae8;background:#fff}.bom-dialog .bom-heading h2,.bom-dialog .bom-card h3{font-size:16px;color:#356ba7}.bom-dialog .bom-tabs button[aria-selected=true],.bom-dialog .bom-filter button[aria-pressed=true],.bom-dialog .bom-entry[aria-selected=true]{color:#356ba7;background:#eaf2fb}.bom-dialog .bom-work-actions button,.bom-dialog .bom-filter button,.bom-dialog .bom-page-controls button,.bom-dialog .bom-board-view-controls button{min-height:32px;border-radius:4px;border-color:#cedae8;color:#24364b}.bom-dialog .bom-drawing img.bom-accessory-image[src*="/corner-brackets/"]{filter:none;width:auto;max-width:100%;max-height:100%;object-fit:contain}.bom-dialog .bom-work-actions{gap:8px}.bom-dialog .bom-controls input,.bom-dialog .bom-board-controls input,.bom-dialog .bom-board-controls select{min-height:32px;border-radius:4px;border-color:#cedae8}'),
            (local912.textContent +=
              ".bom-titlebar .bom-window-controls{display:flex;gap:3px;margin-left:auto}.bom-titlebar .bom-window-controls button{margin-left:0;min-width:30px;min-height:28px;border:1px solid var(--ui-title-line,#b8d2e8);border-radius:4px;font-size:18px}"),
            (local912.textContent +=
              ".bom-dialog>.bom-body{flex:1;min-height:0;overflow:auto;background:#f4f7fb}.bom-dialog>.bom-body>.bom-scroll{overflow:visible}.bom-dialog>.bom-body .bom-legacy .bom-scroll{max-height:none;overflow:visible}.bom-dialog.bom-workbench-active>.bom-body{display:none!important}.bom-dialog .list-wall .purchase-choice,.bom-dialog .list-color .purchase-choice{display:flex;flex-direction:column;align-items:stretch}.bom-dialog .list-wall .purchase-choice select,.bom-dialog .list-color .purchase-choice select,.bom-dialog .list-wall .purchase-choice input,.bom-dialog .list-color .purchase-choice input{width:100%;min-width:0}"),
            (local912.textContent +=
              ".bom-dialog [data-purchase-remark]{border:1px solid #cedae8;border-radius:4px;padding:6px;background:#fff;color:#25303d;outline-color:#4879ab}.bom-dialog .bom-list-page section:nth-of-type(2) .list-spec{width:18%}.bom-dialog .bom-list-page section:nth-of-type(2) .list-wall{width:10%}.bom-dialog .bom-legacy[hidden]{display:none!important}"),
            (local912.textContent +=
              ".bom-dialog.bom-workbench-active>.bom-scroll,.bom-dialog.bom-workbench-active>.bom-controls,.bom-dialog.bom-workbench-active>.bom-actions,.bom-dialog.bom-workbench-active>.bom-error,.bom-dialog.bom-workbench-active>.bom-legacy{display:none!important}.bom-dialog.bom-workbench-active>.bom-workbench-dialog{flex:1;min-height:0;width:100%;max-height:none;overflow:auto}.bom-dialog .bom-workbench-dialog[hidden]{display:none}.bom-purchase-dialog{position:absolute;z-index:12;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,calc(100% - 32px));max-height:calc(100% - 32px);overflow:auto;background:#fff;box-shadow:0 8px 30px #263c5a55}.bom-purchase-dialog input{min-height:32px}.bom-purchase-grid label:has(textarea){grid-column:1/-1}.bom-purchase-grid textarea{min-height:76px;width:100%;padding:6px;border:1px solid #bdc8d1;resize:vertical;font:inherit}"));
          let local913 = document.createElement("div");
          local913.className = "bom-titlebar";
          let local914 = document.createElement("strong");
          local914.textContent = "物料清单";
          let local915 = document.createElement("span");
          local915.textContent = "模型用量与采购设置";
          let local916 = document.createElement("div");
          local916.className = "bom-window-controls";
          let local917 = document.createElement("button"),
            local918 = document.createElement("button"),
            local919 = document.createElement("button");
          for (let local1002 of [local917, local918, local919])
            local1002.type = "button";
          ((local917.textContent = "−"),
            local917.setAttribute("aria-label", "收起物料清单"),
            (local917.title = "收起或展开"),
            (local918.textContent = "□"),
            local918.setAttribute("aria-label", "最大化物料清单"),
            (local918.title = "最大化或还原"),
            (local919.textContent = "×"),
            local919.setAttribute("aria-label", "关闭物料清单"),
            (local919.title = "关闭"));
          let local920 = false,
            local921 = "",
            fn96 = () => {};
          ((local917.onclick = () => {
            let local1003 = local911.classList.toggle("window-collapsed");
            ((local917.textContent = local1003 ? "+" : "−"),
              local917.setAttribute(
                "aria-label",
                local1003 ? "展开物料清单" : "收起物料清单",
              ));
          }),
            (local918.onclick = () => {
              local920
                ? ((local911.style.cssText = local921),
                  (local920 = false),
                  local918.setAttribute("aria-label", "最大化物料清单"),
                  (local918.title = "最大化或还原"),
                  (fn96 = dialogUtils_enhanceDialogWindow(local911, local913)))
                : (local911.classList.remove("window-collapsed"),
                  (local917.textContent = "−"),
                  local917.setAttribute("aria-label", "收起物料清单"),
                  (local921 = local911.style.cssText),
                  fn96(),
                  (local911.style.cssText +=
                    ";position:fixed;left:0;top:0;right:0;bottom:0;margin:0;width:100vw;height:100vh;max-width:100vw;max-height:100vh;resize:none"),
                  (local920 = true),
                  local918.setAttribute("aria-label", "还原物料清单"));
            }),
            (local919.onclick = () => {
              if (fn109()) {
                fn110();
                return;
              }
              fn111() && local911.close();
            }),
            local916.append(local917, local918, local919),
            local913.append(local914, local915, local916));
          let local922 = document.createElement("div");
          local922.className = "bom-controls";
          let local923 = {},
            local924 = new Date(),
            local925 =
              local924.getFullYear() +
              "-" +
              String(local924.getMonth() + 1).padStart(2, "0") +
              "-" +
              String(local924.getDate()).padStart(2, "0");
          for (let [local1004, local1005, local1006, local1007] of [
            ["project", "项目", "text", local903.name || ""],
            ["customer", "客户", "text", ""],
            ["designer", "设计师 / 单位", "text", ""],
            ["phone", "联系人 / 电话", "text", ""],
            ["date", "日期", "date", local925],
            ["stockLengthMm", "原料长 mm", "number", "6000"],
            ["kerfMm", "锯缝 mm", "number", "3.5"],
          ]) {
            let local1008 = document.createElement("label");
            local1008.textContent = local1005;
            let local1009 = document.createElement("input");
            ((local1009.type = local1006),
              (local1009.value = local909[local1004] ?? local1007),
              (local1009.dataset.bomField = local1004),
              local1006 === "number"
                ? ((local1009.step = "any"),
                  (local1009.min = local1004 === "kerfMm" ? "0" : "0.001"),
                  (local1009.max = "1000000"))
                : local1006 === "text" && (local1009.maxLength = 1000),
              local1009.addEventListener("input", () =>
                local910.add(local1004),
              ),
              local1008.append(local1009),
              local922.append(local1008),
              (local923[local1004] = local1009));
          }
          let local926 = document.createElement("p");
          ((local926.style.cssText = "margin:6px 12px;color:#516a7b"),
            (local926.textContent =
              "统计范围：打开清单时的整个工程快照，包含隐藏实体；修改工程后请重新打开清单。"));
          let local927 = document.createElement("div");
          ((local927.className = "bom-scroll"),
            (local927.dataset.bomPreview = ""));
          let local928 = document.createElement("div");
          local928.className = "bom-scroll";
          let local929 = document.createElement("div");
          ((local929.className = "bom-error"),
            local929.setAttribute("role", "alert"));
          let fn97 = () => {
              for (let [local1010, local1011] of Object.entries(local923))
                if (
                  !local1011.validity.valid ||
                  (local1011.type === "text" &&
                    local1011.value.length > 1000) ||
                  (local1011.type === "number" && !local1011.value)
                )
                  throw Error(
                    local1010 === "stockLengthMm"
                      ? "原料长必须在 0 到 1000000 mm 之间"
                      : local1010 === "kerfMm"
                        ? "锯缝必须在 0 到 1000000 mm 之间"
                        : "清单字段无效：" + local1010,
                  );
              return {
                metadata: {
                  project: local923.project.value,
                  customer: local923.customer.value,
                  designer: local923.designer.value,
                  phone: local923.phone.value,
                  date: local923.date.value,
                },
                stockLength: Number(local923.stockLengthMm.value),
                kerf: Number(local923.kerfMm.value),
              };
            },
            fn98 = () => {
              if (JSON.stringify(arg563.document.read()) !== local906)
                throw Error("工程已变化，请重新打开清单");
            },
            fn99 = () => {
              fn98();
              let local1012 = panelGeometry_d(local903);
              if (local1012.issues.length)
                throw Error(
                  "整板预检阻断：" +
                    local1012.issues
                      .map((arg578) => arg578.id + " " + arg578.reason)
                      .join("；"),
                );
              if (
                !local1012.boards.length &&
                !local1012.pendingMaterials.length
              )
                throw Error("当前工程没有可生产板件");
              return local1012;
            },
            fn100 = () => fn99().boards,
            fn101 = (arg579) =>
              String(arg579)
                .replace(/[\\/:*?"<>|]/g, "_")
                .slice(0, 80),
            local930 = {
              focusUnplaced: async (arg580) => {
                fn98();
                let local1013 =
                    arg580?.board?.entityId ||
                    arg580?.entityId ||
                    arg580?.board?.parentEntityId ||
                    arg580?.id,
                  local1014 = local903.entities.find(
                    (arg581) => arg581.id === local1013,
                  );
                if (!local1014)
                  throw Error("未排板件的模型实体已变化，请重新打开清单");
                (arg563.document.select([local1014.id]),
                  arg563.viewport.app.viewport.fit(
                    true,
                    arg580.board?.sourcePartIndex ?? null,
                  ),
                  !(
                    local911.classList.contains("report-native") &&
                    (await window.desktop?.showReportModel?.())
                  ) &&
                    (local911.classList.contains("window-collapsed") ||
                      local917.click()));
              },
              openExample: () => {
                if (fn111())
                  return (
                    fn102(),
                    local911.close(),
                    fn23(arg563, {
                      doc: local932,
                      assets: local934,
                      assetsFor: fn94,
                    })
                  );
              },
              drawing: (arg582, arg583) => {
                if (arg582.row.section === "accessories") {
                  let local1018 = fn24(
                    arg582.row,
                    local903,
                    arg563.viewport.app.catalog?.items,
                    value30,
                    value31,
                  );
                  return local1018
                    ? '<div class="bom-hardware-photo"><img class="bom-accessory-image" data-hardware-image alt="商品图" src="' +
                        local1018.src +
                        '" hidden><p class="bom-notice" data-hardware-fallback>待补商品图</p>' +
                        (local1018.note
                          ? '<p class="bom-hardware-photo-note">' +
                            local1018.note +
                            "</p>"
                          : "") +
                        "</div>"
                    : '<p class="bom-notice" data-hardware-fallback>待补商品图</p>';
                }
                if (!arg582.member) return "";
                if (arg582.row.section === "profiles") {
                  if (
                    !machiningPlan_u(local903, arg582.row, arg582.member.id, {
                      recipes: local904,
                    })
                  )
                    return '<p class="bom-notice">该型材无需独立加工图（无孔或仅攻丝），完整规格、长度与攻丝信息已收录在「全部铝型材加工图 PDF / DXF」清单明细中。</p>';
                  let local1019 = machiningPlan_x(
                      local903,
                      arg582.row,
                      arg582.member.id,
                      {
                        recipes: local904,
                      },
                    ),
                    local1020 = arg583 ?? local1019.initialPageIndex,
                    local1021 = machiningPlan_y(
                      local903,
                      arg582.row,
                      arg582.member.id,
                      local1020,
                      {
                        recipes: local904,
                      },
                    );
                  return {
                    src: "data:image/svg+xml," + encodeURIComponent(local1021),
                    count: local1019.count,
                    index: local1020,
                  };
                }
                if (arg582.row.section !== "boards") return "";
                let local1015 = selectedProductionBoard_2(
                    local903,
                    arg582.member.id,
                  ),
                  local1016 = [local1015.polygon, ...local1015.holes],
                  fn118 = (arg584) =>
                    arg584
                      .map(([arg585, arg586]) => arg585 + "," + arg586)
                      .join(" "),
                  local1017 = local1015.bounds;
                return (
                  '<svg viewBox="' +
                  (local1017.minX - 10) +
                  " " +
                  (local1017.minY - 10) +
                  " " +
                  (local1017.width + 20) +
                  " " +
                  (local1017.height + 20) +
                  '" role="img" aria-label="真实板件轮廓"><polygon points="' +
                  fn118(local1016[0]) +
                  '" fill="#eaf3fb" stroke="#39779a" stroke-width="1.5"/>' +
                  local1016
                    .slice(1)
                    .map(
                      (arg587) =>
                        '<polygon points="' +
                        arg587
                          .map(([arg588, arg589]) => arg588 + "," + arg589)
                          .join(" ") +
                        '" fill="white" stroke="#39779a" stroke-width="1.5"/>',
                    )
                    .join("") +
                  "</svg>"
                );
              },
              "metal-preview": async (arg590) => (
                fn98(),
                await machiningPlan_A(
                  arg563,
                  local903,
                  arg590.row,
                  arg590.member.id,
                  {
                    recipes: local904,
                  },
                ),
                "已打开型材加工图"
              ),
              "metal-pdf": async (arg591) =>
                (await machiningPlan_z(
                  arg563,
                  local903,
                  arg591.row,
                  arg591.member.id,
                  {
                    recipes: local904,
                    format: "pdf",
                  },
                ))
                  ? "单根铝型材 PDF 已导出"
                  : "已取消导出",
              "metal-dxf": async (arg592) =>
                (await machiningPlan_z(
                  arg563,
                  local903,
                  arg592.row,
                  arg592.member.id,
                  {
                    recipes: local904,
                    format: "dxf",
                  },
                ))
                  ? "单根铝型材 DXF 已导出"
                  : "已取消导出",
              "metal-all-pdf": async () => {
                fn98();
                let local1022 = machiningPlan_t(local903, local931, {
                  recipes: local904,
                });
                if (!local1022.entries.length)
                  throw Error("当前工程没有可导出的铝型材");
                let local1023 = arg563.viewport.app.installedConnectionStatus;
                if (!local1023) throw Error("连接加工状态检查尚未就绪");
                for (let local1025 of local1022.entries.filter(
                  (arg593) => arg593.includeDrawing,
                ))
                  for (let local1026 of local903.connections || [])
                    if (
                      local1026.machining?.some(
                        (arg594) =>
                          arg594.ownerEntityId === local1025.member.id,
                      )
                    ) {
                      let local1027 = local1023(local903, local1026);
                      if (local1027.state !== "valid")
                        throw Error(
                          "连接加工 " +
                            local1026.id +
                            " 已失效：" +
                            (local1027.reason || "加工数据未就绪"),
                        );
                    }
                let local1024 = fn101(
                  (local903.name || "工程") + "-全部铝型材加工图.pdf",
                );
                return (await reportAccess_runReportExport(local903, {
                  format: "pdf",
                  name: local1024,
                  generate: () => ({
                    html: machiningPlan_f(local1022.data),
                  }),
                  legacy: (arg595) =>
                    window.desktop?.exportDrawingPdf?.(
                      local1024,
                      arg595.html,
                    ) ?? Promise.reject(Error("PDF 导出需要桌面工作台")),
                }))
                  ? "全部铝型材加工图 PDF 已导出：共 " +
                      local1022.data.modelCount +
                      " 件型材（其中详细加工图 " +
                      local1022.data.drawingCount +
                      " 件，无孔/攻丝型材已全部收录清单明细）"
                  : "已取消导出";
              },
              "metal-all-dxf": async () => local930.exportCadBatch("metal"),
              exportCadBatch: async (arg596) => {
                fn98();
                let local1028 =
                    arg596 === "metal"
                      ? {
                          boards: [],
                          pendingMaterials: [],
                        }
                      : panelGeometry_d(local903),
                  local1029 = local1028.boards,
                  local1030 = local1029.length
                    ? await panelGeometry_c(
                        local1029,
                        local903.boardLayout?.settings || {},
                        window.desktop?.prepareBoardContours,
                      )
                    : [];
                fn98();
                let local1031 = fn101(
                    (local903.name || "工程") +
                      "-" +
                      (arg596 === "all"
                        ? "全部构件"
                        : arg596 === "metal"
                          ? "全部型材"
                          : "全部板件") +
                      "-CAD",
                  ),
                  local1032 = 0,
                  local1033 = 0;
                return (await reportAccess_runReportExport(local903, {
                  kind: "selection",
                  formats: ["dxf"],
                  name: local1031,
                  generate: () => {
                    let local1034 = cadBatchZip_2(local903, local931, arg596, {
                      recipes: local904,
                      installedConnectionStatus:
                        arg563.viewport.app.installedConnectionStatus,
                      preparedBoards: local1030,
                      includeZip: false,
                    });
                    return (
                      (local1032 = local1034.count),
                      (local1033 = local1034.pending),
                      {
                        cadFiles: local1034.cadFiles,
                      }
                    );
                  },
                }))
                  ? "已导出 " +
                      local1032 +
                      " 件 DXF；其中 " +
                      local1033 +
                      " 件为待核对参考，不能投产" +
                      (local1028.pendingMaterials.length
                        ? "；另有 " +
                          local1028.pendingMaterials.length +
                          " 块待指定材质，未包含在文件中"
                        : "")
                  : "已取消导出";
              },
              "board-dxf": async (arg597) => {
                fn98();
                let local1035 = selectedProductionBoard_2(
                    local903,
                    arg597.member.id,
                  ),
                  [local1036] = await panelGeometry_c(
                    [local1035],
                    local903.boardLayout?.settings || {},
                    window.desktop?.prepareBoardContours,
                  );
                fn98();
                let local1037 = local1036.missingFastenerHoles,
                  local1038 = fn101(
                    (local903.name || "工程") +
                      "-" +
                      (local1036.partNumber || local1036.id) +
                      "-" +
                      (local1037 ? "轮廓DXF-未含固定件孔" : "板件") +
                      ".dxf",
                  );
                return (await reportAccess_runReportExport(local903, {
                  format: "dxf",
                  name: local1038,
                  generate: () => ({
                    data: panelGeometry_j(local1036),
                  }),
                  legacy: (arg598) =>
                    arg563.files.exportText(local1038, arg598.data),
                }))
                  ? local1037
                    ? "轮廓 DXF 已导出；固定件板孔未含、不可按完整加工图投产"
                    : "单件板材 DXF 已导出"
                  : "已取消导出";
              },
              boardGroups: (arg599 = null) => {
                fn98();
                let local1039 = new Map();
                for (let local1040 of arg599
                  ? [selectedProductionBoard_2(local903, arg599)]
                  : fn100()) {
                  let local1041 = panelGeometry_b(
                      local1040.materialId,
                      local1040.baseMaterialId,
                    ),
                    local1042 = JSON.stringify([
                      local1041,
                      local1040.thickness,
                    ]);
                  (local1039.has(local1042) ||
                    local1039.set(local1042, {
                      materialId: local1041,
                      material:
                        local1041 === "acrylic-fluted"
                          ? "直纹透明亚克力"
                          : local1040.material,
                      thickness: local1040.thickness,
                      boards: [],
                    }),
                    local1039.get(local1042).boards.push({
                      id: local1040.id,
                      name: local1040.name,
                      grainAxis: local1040.grainAxis,
                    }));
                }
                return [...local1039.values()];
              },
              boardLayoutSingle: async (arg600, arg601) => {
                fn98();
                let local1043 = await panelGeometry_c(
                  [selectedProductionBoard_2(local903, arg600)],
                  arg601,
                  window.desktop?.prepareBoardContours,
                );
                return (
                  fn98(),
                  {
                    layout: await panelGeometry_e(
                      local1043,
                      arg601,
                      window.desktop?.nestPreparedBoards,
                    ),
                    reason: null,
                    pendingMaterials: [],
                  }
                );
              },
              boardLayout: async (arg602, arg603) => {
                arg603 &&
                  arg602.groups?.some(
                    (arg604) =>
                      arg604.materialId === "acrylic-fluted" &&
                      arg604.grainAxis !==
                        local903.boardLayout?.settings?.groups?.find(
                          (arg605) =>
                            arg605.materialId === arg604.materialId &&
                            arg605.thickness === arg604.thickness,
                        )?.grainAxis,
                  ) &&
                  (arg603 = false);
                let local1044 = fn99(),
                  local1045 = local1044.boards,
                  local1046 = local1044.pendingMaterials,
                  local1047 = arg603 ? local903.boardLayout?.settings : null,
                  fn119 = (arg606) =>
                    panelGeometry_c(
                      local1045,
                      arg606,
                      window.desktop?.prepareBoardContours,
                    ),
                  local1048 = await fn119(local1047 || arg602);
                if ((fn98(), arg603)) {
                  let local1049 = panelGeometry_i(local903, local1048);
                  if (local1049.layout)
                    return {
                      ...local1049,
                      pendingMaterials: local1046,
                    };
                  if (local1049.reason)
                    return (
                      local1047 && (local1048 = await fn119(arg602)),
                      fn98(),
                      {
                        layout: await panelGeometry_e(
                          local1048,
                          arg602,
                          window.desktop?.nestPreparedBoards,
                        ),
                        reason: local1045.reduce(
                          (arg607, arg608) =>
                            arg607.replaceAll(
                              arg608.id,
                              arg608.name || arg608.id,
                            ),
                          local1049.reason,
                        ),
                        pendingMaterials: local1046,
                      }
                    );
                }
                return {
                  layout: await panelGeometry_e(
                    local1048,
                    arg602,
                    window.desktop?.nestPreparedBoards,
                  ),
                  reason: null,
                  pendingMaterials: local1046,
                };
              },
              boardMove: (arg609, arg610, arg611, arg612) => (
                fn98(),
                panelGeometry_g(arg609, arg610, arg611, arg612)
              ),
              "board-save": (arg613, arg614) => {
                if (
                  (fn98(),
                  arg614 || fn100(),
                  !arg614?.sheets || !Array.isArray(arg614.unplaced))
                )
                  throw Error("当前工程没有可保存的排版");
                return (
                  arg563.document.transact("保存板材排版", (arg615) => {
                    arg615.boardLayout = panelGeometry_h(arg615, arg614);
                  }),
                  (local903 = arg563.document.read()),
                  (local906 = JSON.stringify(local903)),
                  fn108(),
                  "排版已写入当前工程" +
                    (arg614.unplaced.length
                      ? "；仍有 " + arg614.unplaced.length + " 块未排"
                      : "") +
                    "。请保存工程文件。"
                );
              },
              "board-preflight": (arg616, arg617) => {
                if (
                  (fn98(),
                  arg617 || fn100(),
                  !arg617?.sheets || !Array.isArray(arg617.unplaced))
                )
                  throw Error("当前工程没有排版结果");
                return (
                  "已排 " +
                  arg617.sheets.reduce(
                    (arg618, arg619) => arg618 + arg619.placements.length,
                    0,
                  ) +
                  " 块，" +
                  arg617.sheets.length +
                  " 张原片" +
                  (arg617.sheets
                    .flatMap((arg620) => arg620.placements)
                    .filter((arg621) => arg621.board.missingFastenerHoles)
                    .length
                    ? "；固定件板孔未核实 " +
                      arg617.sheets
                        .flatMap((arg622) => arg622.placements)
                        .filter((arg623) => arg623.board.missingFastenerHoles)
                        .length +
                      " 块，仅轮廓 DXF"
                    : "") +
                  (arg617.unplaced?.length
                    ? "；另有 " + arg617.unplaced.length + " 块未排，请查看列表"
                    : "") +
                  "。"
                );
              },
              "board-sheet": async (arg624, arg625, arg626) => {
                (fn98(), arg625 || fn100());
                let local1050 = arg625?.sheets[arg626];
                if (!local1050) throw Error("没有选中的原片");
                let local1051 = local1050.placements.some(
                    (arg627) => arg627.board.missingFastenerHoles,
                  ),
                  local1052 = boardSheetDxfName_2(local1050);
                return (await reportAccess_runReportExport(local903, {
                  format: "dxf",
                  name: local1052,
                  generate: () => ({
                    data: panelGeometry_l(local1050),
                  }),
                  legacy: (arg628) =>
                    arg563.files.exportText(local1052, arg628.data),
                }))
                  ? local1050.id +
                      " " +
                      (local1051
                        ? "轮廓 DXF 已导出，固定件板孔未含"
                        : "原片 DXF 已导出") +
                      (arg625.unplaced?.length
                        ? "；另有 " + arg625.unplaced.length + " 块未排"
                        : "")
                  : "已取消导出";
              },
              "board-batch": async (arg629, arg630) => {
                if ((fn98(), arg630 || fn100(), !arg630?.sheets?.length))
                  throw Error("没有已排原片可导出");
                let local1053 = fn101(
                  (local903.name || "工程") + "-原片轮廓DXF",
                );
                return (await reportAccess_runReportExport(local903, {
                  kind: "selection",
                  formats: ["dxf"],
                  name: local1053,
                  generate: () => ({
                    cadFiles: fn49(arg630),
                  }),
                }))
                  ? "已导出 " +
                      arg630.sheets.length +
                      " 张已排原片 DXF" +
                      (arg630.unplaced?.length
                        ? "；另有 " +
                          arg630.unplaced.length +
                          " 块未排，未包含在导出中"
                        : "")
                  : "已取消导出";
              },
              camProfileRead: () =>
                window.desktop?.readCamProfile?.() ?? Promise.resolve(null),
              boardSettingsRead: () =>
                toolParameters_readToolParameters("board-cad"),
              boardSettingsWrite: (arg631) =>
                toolParameters_writeToolParameters("board-cad", arg631),
              camProfileImport: () =>
                window.desktop?.importCamProfile?.() ??
                Promise.reject(Error("机床配置导入需要桌面工作台")),
              "board-nc": async (arg632, arg633) => {
                if ((fn98(), !arg633?.sheets?.length))
                  throw Error("没有已排原片可生成 NC");
                let local1054 = await window.desktop?.readCamProfile?.();
                if (!local1054?.hash)
                  throw Error("请先导入并确认机床配置 JSON");
                let local1055 = panelGeometry_m(arg633);
                if ((fn98(), !window.desktop?.exportBoardNc))
                  throw Error("木板 NC 导出需要桌面工作台");
                let local1056 = await window.desktop.exportBoardNc({
                  projectId: local903.licenseProjectId,
                  snapshot: local903,
                  preview: local1055,
                  profileHash: local1054.hash,
                  basename: fn101(local903.name || "工程"),
                });
                return local1056?.paymentRequired
                  ? (reportAccess_notifyPaymentRequired(
                      local903.licenseProjectId,
                      local1056,
                    ),
                    local1056.message || "导出失败")
                  : local1056?.canceled
                    ? "已取消导出"
                    : "已导出 " +
                      local1056.count +
                      " 份木板 NC · " +
                      (local1056.verificationState || "待机床校核");
              },
            },
            local931 = null,
            local932 = null,
            local933 = null,
            local934 = {
              images: {},
              photoNotes: {},
            },
            local935 = false,
            local936 = 0,
            local937 = new Map(),
            fn102 = () => (
              local935 ||
                ((local934 = listAssets_2(
                  local932,
                  local903,
                  local937,
                  arg563.viewport.app.catalog?.items,
                  arg563.viewport.app.materials,
                )),
                (local935 = true)),
              local934
            ),
            fn103 = () => (
              local933 ||
                ((local933 = fn9(local931, local930)),
                local938.insertBefore(local933, local939)),
              local933
            ),
            local938 = document.createElement("section");
          ((local938.className = "bom-workbench-dialog"),
            (local938.hidden = true));
          let local939 = document.createElement("div");
          local939.className = "bom-actions";
          let local940 = document.createElement("button");
          ((local940.type = "button"),
            (local940.textContent = "返回物料清单"),
            (local940.onclick = () => {
              ((local938.hidden = true),
                local911.classList.remove("bom-workbench-active"));
            }),
            local939.append(local940));
          let local941 = document.createElement("header");
          local941.textContent = "图纸与排版工作台";
          let local942 = document.createElement("button");
          ((local942.type = "button"),
            (local942.textContent = "关闭"),
            (local942.onclick = () => local940.click()),
            local941.append(local942),
            local938.append(local941, local939));
          let fn104 = () =>
              new Map(
                [
                  ...local927.querySelectorAll(".bom-list-page [data-bom-row]"),
                ].map((arg634) => [Number(arg634.dataset.bomRow), arg634]),
              ),
            fn105 = () => {
              if (typeof local927.querySelectorAll != "function") return;
              let local1057 = fn104();
              local932.rows.forEach((arg635, arg636) => {
                let local1059 = local1057.get(arg635.position),
                  local1060 = local1059?.querySelectorAll("td")[1];
                if (!local1060) return;
                let local1061 = document.createElement("button");
                ((local1061.type = "button"),
                  (local1061.dataset.purchaseEdit = String(arg636)),
                  (local1061.textContent = "编辑采购"),
                  (local1061.style.cssText =
                    'display:block;margin-top:3px;padding:0;border:0;background:none;color:#294f78;font:12px "Microsoft YaHei",sans-serif;text-align:left;cursor:pointer'),
                  (
                    local1060.querySelector(".list-item-name")?.parentElement ||
                    local1060
                  ).append(local1061));
                let local1062 = document.createElement("textarea");
                ((local1062.dataset.purchaseRemark = String(arg636)),
                  local1062.setAttribute(
                    "aria-label",
                    "位置 " + arg635.position + " 备注",
                  ),
                  (local1062.maxLength = 2000),
                  (local1062.value = arg635.remark || ""),
                  (local1062.style.cssText =
                    "flex:1;min-width:0;box-sizing:border-box;min-height:30px;height:30px;resize:vertical;font:inherit"),
                  (local1062.placeholder = "填写备注"));
                let local1063 = document.createElement("button");
                ((local1063.type = "button"),
                  (local1063.className = "purchase-remove-btn"),
                  (local1063.dataset.purchaseRemove = String(arg636)),
                  (local1063.textContent = "×"),
                  (local1063.title = "从清单中删除此项"),
                  local1063.setAttribute(
                    "aria-label",
                    "删除位置 " + arg635.position,
                  ));
                let local1064 = document.createElement("div");
                ((local1064.className = "purchase-remark-row"),
                  local1064.append(local1062, local1063));
                let local1065 = local1059.querySelector("td.list-note");
                if (
                  (local1065?.querySelector(".list-user-remark")?.remove(),
                  local1065?.prepend(local1064),
                  !(
                    arg635.section !== "profiles" &&
                    arg635.section !== "accessories"
                  ))
                )
                  for (let [
                    local1066,
                    local1067,
                    local1068,
                  ] of arg635.section === "profiles"
                    ? [
                        [
                          "wallThicknessMm",
                          "壁厚",
                          ["1.5", "1.8", "2", "2.5", "3"],
                        ],
                        ["color", "颜色", ["银色", "黑色", "白色"]],
                      ]
                    : [["color", "颜色", ["银色", "黑色", "白色"]]]) {
                    let local1069 = document.createElement("span");
                    local1069.className = "purchase-choice";
                    let local1070 = document.createElement("select");
                    (local1070.setAttribute("aria-label", local1067),
                      (local1070.dataset.purchaseChoice = local1066),
                      (local1070.dataset.purchaseRow = String(arg636)));
                    for (let [local1073, local1074] of [
                      ["", "选择"],
                      ...local1068.map((arg637) => [
                        arg637,
                        local1066 === "wallThicknessMm"
                          ? arg637 + " mm"
                          : arg637,
                      ]),
                      ["custom", "自定义"],
                    ])
                      local1070.append(new Option(local1074, local1073));
                    let local1071 =
                      arg635[local1066] == null
                        ? ""
                        : String(arg635[local1066]);
                    (local1071 &&
                      !local1068.includes(local1071) &&
                      (local1070.querySelector('[value="custom"]').textContent =
                        local1066 === "wallThicknessMm"
                          ? local1071
                          : "自定义：" + local1071),
                      (local1070.value = local1068.includes(local1071)
                        ? local1071
                        : local1071
                          ? "custom"
                          : ""));
                    let local1072 = document.createElement("input");
                    ((local1072.dataset.purchaseCustom = local1066),
                      (local1072.dataset.purchaseRow = String(arg636)),
                      local1072.setAttribute(
                        "aria-label",
                        "自定义" + local1067,
                      ),
                      (local1072.placeholder =
                        local1066 === "wallThicknessMm" ? "mm" : "颜色"),
                      (local1072.value =
                        local1070.value === "custom" ? local1071 : ""),
                      (local1072.hidden = true),
                      local1069.append(local1070, local1072),
                      local1059
                        .querySelector(
                          local1066 === "wallThicknessMm"
                            ? "td.list-wall"
                            : "td.list-color",
                        )
                        ?.replaceChildren(local1069));
                  }
              });
              let local1058 = local927.querySelector(
                ".bom-list-page [data-bom-section=accessories] h2",
              );
              if (local1058) {
                let local1075 = document.createElement("button");
                ((local1075.type = "button"),
                  (local1075.dataset.purchaseAdd = ""),
                  (local1075.textContent = "新增配件"),
                  local1058.append(local1075));
              }
              if (local932.removedCount > 0) {
                let local1076 = local927.querySelector(
                  ".bom-list-page .list-main-title",
                );
                if (local1076) {
                  let local1077 = document.createElement("button");
                  ((local1077.type = "button"),
                    (local1077.className = "purchase-restore-btn"),
                    (local1077.dataset.purchaseRestoreRemoved = ""),
                    (local1077.textContent =
                      "已删除 " + local932.removedCount + " 项 · 恢复全部"),
                    local1076.append(local1077));
                }
              }
            },
            fn106 = () => {
              try {
                ((local931 = profileCatalog_computeProfileCatalogBom(local903, {
                  recipes: local904,
                  ...fn97(),
                })),
                  (local932 = machiningFeatures_buildPurchasePlan(
                    local931,
                    local903.bomPurchase,
                  )),
                  (local950.hidden = !local905),
                  (local946.hidden = local905));
                for (let local1080 of local947) local1080.hidden = !local905;
                if (!local905) {
                  ((local934 = {
                    images: {},
                    photoNotes: {},
                  }),
                    (local935 = false),
                    local936++,
                    local927.replaceChildren());
                  let local1081 = document.createElement("section"),
                    local1082 = document.createElement("h1"),
                    local1083 = document.createElement("p"),
                    local1084 = document.createElement("dl");
                  ((local1081.className = "report-summary"),
                    (local1084.className = "report-counts"),
                    (local1082.textContent =
                      local932.meta.project || local903.name || "工程"),
                    (local1083.textContent = "清单摘要"));
                  for (let [local1085, local1086] of [
                    ["profiles", "型材"],
                    ["boards", "板材"],
                    ["accessories", "配件"],
                  ]) {
                    let local1087 = document.createElement("div"),
                      local1088 = document.createElement("dt"),
                      local1089 = document.createElement("dd"),
                      local1090 = document.createElement("small");
                    ((local1088.textContent = local1086),
                      (local1089.textContent = local932.rows.filter(
                        (arg638) => arg638.section === local1085,
                      ).length),
                      (local1090.textContent = "类"),
                      local1089.append(local1090),
                      local1087.append(local1088, local1089),
                      local1084.append(local1087));
                  }
                  (local1081.append(
                    local1082,
                    local1083,
                    local1084,
                    local944,
                    local948,
                  ),
                    local927.append(local1081),
                    local928.replaceChildren());
                  return;
                }
                (local948.parentElement !== local952 &&
                  local952.insertBefore(local948, local929),
                  (local934 = {
                    images: {},
                    photoNotes: {},
                  }),
                  (local935 = false));
                let local1078 = ++local936,
                  local1079 = local911.open ? fn102() : {};
                if (
                  ((local927.innerHTML =
                    value5 + machiningPlan_q(local932, local1079)),
                  fn105(),
                  (local928.innerHTML = machiningPlan_h(local931)),
                  local933 && local933.update(local931),
                  (local929.textContent = local932.purchaseIssues.join("；")),
                  !local911.open)
                ) {
                  let local1091 = local911.ownerDocument || document;
                  (
                    (local1091.defaultView || window).requestAnimationFrame ||
                    requestAnimationFrame
                  )(() =>
                    setTimeout(() => {
                      if (!(local1078 !== local936 || !local911.open))
                        try {
                          let local1092 = fn102(),
                            local1093 = fn104();
                          local932.rows.forEach((arg639) => {
                            let local1094 = local1092.images[arg639.position],
                              local1095 = local1093
                                .get(arg639.position)
                                ?.querySelector(".list-missing");
                            if (!local1094 || !local1095) return;
                            let local1096 = local1091.createElement("img");
                            ((local1096.className =
                              "list-thumb" +
                              (arg639.section === "accessories"
                                ? ""
                                : " list-geometry")),
                              (local1096.src = local1094),
                              (local1096.alt =
                                machiningPlan_m(arg639).shortName),
                              local1095.replaceWith(local1096));
                          });
                        } catch (local1097) {
                          local929.textContent = local1097.message;
                        }
                    }, 0),
                  );
                }
              } catch (local1098) {
                ((local931 = null),
                  local927.replaceChildren(),
                  (local929.textContent = local1098.message));
              }
            },
            fn107 = () => {
              ((local903 = arg563.document.read()),
                (local906 = JSON.stringify(local903)),
                fn106());
            },
            fn108 = () => {
              local905 &&
                ((local905 = false),
                (local945.textContent = ""),
                local911.classList.remove("bom-workbench-active"),
                (local938.hidden = true),
                local933?.remove(),
                (local933 = null),
                fn106());
            },
            fn109 = () =>
              JSON.stringify(arg563.viewport.app.doc.state) !== local906,
            fn110 = () => {
              ((local929.textContent = "工程已变化，请重新打开清单"),
                arg563.ui.message(local929.textContent, true));
            },
            fn111 = () => {
              if (!local910.size) return true;
              if (fn109()) return (fn110(), false);
              try {
                fn97();
                let local1099 = arg563.document.read().bomSettings || {},
                  local1100 = {
                    ...local1099,
                  };
                for (let local1102 of local910) {
                  let local1103 =
                    local923[local1102].type === "number"
                      ? Number(local923[local1102].value)
                      : local923[local1102].value;
                  local1103 === "" && local923[local1102].type !== "number"
                    ? delete local1100[local1102]
                    : (local1100[local1102] = local1103);
                }
                let local1101 =
                  JSON.stringify(local1100) !== JSON.stringify(local1099);
                return (
                  local1101 &&
                    arg563.document.transact("修改物料清单设置", (arg640) => {
                      Object.keys(local1100).length
                        ? (arg640.bomSettings = local1100)
                        : delete arg640.bomSettings;
                    }),
                  local910.clear(),
                  local1101 && fn107(),
                  true
                );
              } catch (local1104) {
                return (
                  (local929.textContent = local1104.message),
                  arg563.ui.message(local1104.message, true),
                  false
                );
              }
            },
            fn112 = (arg641) => {
              let local1105 = arg641.members?.[0],
                local1106 =
                  local1105?.profileSourceId || local1105?.componentId;
              return local1106
                ? "source:" + local1106
                : "catalog:" + arg641.code + ":" + arg641.stockName;
            };
          (local927.addEventListener("change", (arg642) => {
            let local1107 = arg642.target.closest("[data-purchase-remark]");
            if (!local1107) return;
            let local1108 =
              local932.rows[Number(local1107.dataset.purchaseRemark)];
            if (local1108)
              try {
                if ((fn98(), !fn111())) return;
                let local1109 = local1107.value.trim();
                if (local1109.length > 2000) throw Error("备注最多 2000 字");
                let local1110 = structuredClone(
                  local903.bomPurchase || {
                    version: 1,
                    overrides: [],
                    items: [],
                  },
                );
                if (local1108.manualPurchase) {
                  let local1111 = local1110.items.find(
                    (arg643) => "manual:" + arg643.id === local1108.sourceKey,
                  );
                  if (!local1111)
                    throw Error("手填采购项已变化，请重新打开清单");
                  local1111.remark = local1109;
                } else
                  for (let local1112 of local1108.sourceRows || [local1108]) {
                    if (local1112.purchaseStale)
                      throw Error("采购来源已变化，请先复核旧设置");
                    let local1113 = local1110.overrides.findIndex(
                        (arg644) => arg644.sourceKey === local1112.sourceKey,
                      ),
                      local1114 =
                        local1113 < 0 ? null : local1110.overrides[local1113];
                    if (
                      local1114 &&
                      local1114.sourceSignature !== local1112.sourceSignature
                    )
                      throw Error("采购来源已变化，请先复核旧设置");
                    let local1115 = local1114
                      ? {
                          ...local1114,
                          remark: local1109,
                        }
                      : {
                          sourceKey: local1112.sourceKey,
                          sourceSignature: local1112.sourceSignature,
                          name: machiningPlan_m(local1112).shortName,
                          spec: "",
                          quantity: local1112.quantity,
                          unit: local1112.unit,
                          remark: local1109,
                        };
                    local1113 < 0
                      ? local1110.overrides.push(local1115)
                      : (local1110.overrides[local1113] = local1115);
                  }
                (arg563.document.transact("修改采购备注", (arg645) => {
                  arg645.bomPurchase = local1110;
                }),
                  fn107());
              } catch (local1116) {
                arg563.ui.message(local1116.message, true);
              }
          }),
            local927.addEventListener("change", (arg646) => {
              let local1117 = arg646.target.closest(
                "[data-purchase-choice],[data-purchase-custom]",
              );
              if (!local1117) return;
              let local1118 =
                  local1117.dataset.purchaseChoice ||
                  local1117.dataset.purchaseCustom,
                local1119 =
                  local932.rows[Number(local1117.dataset.purchaseRow)],
                local1120 = local931?.rows.find(
                  (arg647) => arg647.sourceKey === local1119?.sourceKey,
                );
              if (
                !local1119 ||
                (local1119.section !== "profiles" &&
                  local1119.section !== "accessories")
              )
                return;
              let local1121 = local1117.closest(".purchase-choice"),
                local1122 = local1121.querySelector("select"),
                local1123 = local1121.querySelector("input");
              if (local1117 === local1122 && local1122.value === "custom") {
                ((local1123.hidden = false), local1123.focus());
                return;
              }
              let local1124 =
                local1122.value === "custom"
                  ? local1123.value.trim()
                  : local1122.value;
              try {
                if ((fn98(), !fn111())) return;
                if (
                  local1118 === "wallThicknessMm" &&
                  local1124 &&
                  (!Number.isFinite(Number(local1124)) ||
                    Number(local1124) <= 0 ||
                    Number(local1124) > 100)
                )
                  throw Error("壁厚须为 0 到 100 mm 之间的有效数值");
                if (local1118 === "color" && local1124.length > 100)
                  throw Error("颜色名称过长");
                let local1125 = structuredClone(
                  local903.bomPurchase || {
                    version: 1,
                    overrides: [],
                    items: [],
                  },
                );
                if (local1119.section === "accessories") {
                  if (local1119.manualPurchase) {
                    let local1127 = local1125.items.find(
                      (arg648) => "manual:" + arg648.id === local1119.sourceKey,
                    );
                    if (!local1127)
                      throw Error("手填采购项已变化，请重新打开清单");
                    local1124
                      ? (local1127.color = local1124)
                      : delete local1127.color;
                  } else {
                    if (local1119.purchaseStale)
                      throw Error("采购来源已变化，请先复核旧设置");
                    for (let local1128 of local1119.sourceRows || [local1120]) {
                      let local1129 = local1125.overrides.findIndex(
                          (arg649) => arg649.sourceKey === local1128?.sourceKey,
                        ),
                        local1130 =
                          local1129 < 0 ? null : local1125.overrides[local1129];
                      if (
                        !local1128 ||
                        (local1130 &&
                          local1130.sourceSignature !==
                            local1128.sourceSignature)
                      )
                        throw Error("采购来源已变化，请先复核旧设置");
                      let local1131 = local1130
                        ? {
                            ...local1130,
                          }
                        : {
                            sourceKey: local1128.sourceKey,
                            sourceSignature: local1128.sourceSignature,
                            name: machiningPlan_m(local1128).shortName,
                            spec: "",
                            quantity: local1128.quantity,
                            unit: local1128.unit,
                          };
                      (local1124
                        ? (local1131.color = local1124)
                        : delete local1131.color,
                        local1129 < 0
                          ? local1125.overrides.push(local1131)
                          : (local1125.overrides[local1129] = local1131));
                    }
                  }
                  (arg563.document.transact("修改配件采购颜色", (arg650) => {
                    arg650.bomPurchase = local1125;
                  }),
                    fn107());
                  return;
                }
                let local1126 = local931.rows.filter(
                  (arg651) =>
                    arg651.section === "profiles" &&
                    fn112(arg651) === fn112(local1120),
                );
                for (let local1132 of local1126) {
                  let local1133 = local1125.overrides.findIndex(
                      (arg652) => arg652.sourceKey === local1132.sourceKey,
                    ),
                    local1134 =
                      local1133 < 0 ||
                      local1125.overrides[local1133].sourceSignature !==
                        local1132.sourceSignature
                        ? {}
                        : local1125.overrides[local1133],
                    local1135 = {
                      name: machiningPlan_m(local1132).shortName,
                      spec: "",
                      quantity: local1132.quantity,
                      unit: local1132.unit,
                      ...local1134,
                      sourceKey: local1132.sourceKey,
                      sourceSignature: local1132.sourceSignature,
                    };
                  (local1124
                    ? (local1135[local1118] =
                        local1118 === "wallThicknessMm"
                          ? Number(local1124)
                          : local1124)
                    : delete local1135[local1118],
                    local1133 < 0
                      ? local1125.overrides.push(local1135)
                      : (local1125.overrides[local1133] = local1135));
                }
                (arg563.document.transact(
                  "同型号批量修改采购规格",
                  (arg653) => {
                    arg653.bomPurchase = local1125;
                  },
                ),
                  fn107(),
                  arg563.ui.message(
                    "已同步 " +
                      local1126.length +
                      " 行同型号铝型材的" +
                      (local1118 === "color" ? "颜色" : "壁厚") +
                      "采购设置",
                  ));
              } catch (local1136) {
                (arg563.ui.message(local1136.message, true), fn106());
              }
            }),
            local927.addEventListener("click", (arg654) => {
              let local1137 = arg654.target.closest("[data-purchase-edit]"),
                local1138 = arg654.target.closest("[data-purchase-add]"),
                local1139 = arg654.target.closest("[data-purchase-remove]"),
                local1140 = arg654.target.closest(
                  "[data-purchase-restore-removed]",
                );
              if (local1137) {
                fn95(local932.rows[Number(local1137.dataset.purchaseEdit)]);
                return;
              }
              if (local1138) {
                fn95();
                return;
              }
              if (local1139) {
                let local1141 =
                  local932.rows[Number(local1139.dataset.purchaseRemove)];
                if (!local1141) return;
                try {
                  if ((fn98(), !fn111())) return;
                  let local1142 = structuredClone(
                    local903.bomPurchase || {
                      version: 1,
                      overrides: [],
                      items: [],
                    },
                  );
                  if (local1141.manualPurchase)
                    local1142.items = local1142.items.filter(
                      (arg655) => "manual:" + arg655.id !== local1141.sourceKey,
                    );
                  else {
                    let local1143 = new Set(
                      Array.isArray(local1142.removedKeys)
                        ? local1142.removedKeys
                        : [],
                    );
                    for (let local1144 of local1141.sourceRows?.length
                      ? local1141.sourceRows
                      : [local1141])
                      local1144?.sourceKey &&
                        local1143.add(local1144.sourceKey);
                    local1142.removedKeys = [...local1143];
                  }
                  (arg563.document.transact("从物料清单删除项", (arg656) => {
                    arg656.bomPurchase = local1142;
                  }),
                    fn107());
                } catch (local1145) {
                  arg563.ui.message(local1145.message, true);
                }
                return;
              }
              if (local1140)
                try {
                  if ((fn98(), !fn111())) return;
                  let local1146 = structuredClone(
                    local903.bomPurchase || {
                      version: 1,
                      overrides: [],
                      items: [],
                    },
                  );
                  (delete local1146.removedKeys,
                    arg563.document.transact("恢复已删除清单项", (arg657) => {
                      local1146.overrides.length || local1146.items.length
                        ? (arg657.bomPurchase = local1146)
                        : delete arg657.bomPurchase;
                    }),
                    fn107());
                } catch (local1147) {
                  arg563.ui.message(local1147.message, true);
                }
            }));
          let local943 = document.createElement("div");
          local943.className = "bom-actions";
          let fn113 = (arg658) => {
            if (fn109()) {
              fn110();
              return;
            }
            !fn111() ||
              !local905 ||
              !local931 ||
              (fn103(),
              (local938.hidden = false),
              local911.classList.add("bom-workbench-active"),
              arg658 === "board"
                ? local933.querySelector('[data-tab="board"]')?.click()
                : arg658 === "metal" &&
                  (local933.querySelector('[data-tab="list"]')?.click(),
                  local933.querySelector('[data-filter="metal"]')?.click()));
          };
          local927.addEventListener("click", async (arg659) => {
            let local1148 = arg659.target.closest("[data-bom-directory]");
            if (!local1148) return;
            let local1149 = local1148.dataset.bomDirectory;
            if (local1149 === "manual" || local1149 === "example") {
              if (fn109()) {
                fn110();
                return;
              }
              if (!fn111()) return;
              try {
                if (
                  !(await reportAccess_canPreviewReports(
                    arg563.document.read(),
                  ))
                )
                  return reportAccess_showReportExportRequiredDialog(
                    arg563,
                    local1149 === "manual" ? "安装步骤" : "安装示例",
                  );
                (local1149 === "example" && fn102(),
                  local911.close(),
                  local1149 === "manual"
                    ? fn33(arg563, value30, value31, fn94)
                    : await fn23(arg563, {
                        doc: local932,
                        assets: local934,
                        assetsFor: fn94,
                      }));
              } catch (local1150) {
                arg563.ui.message(local1150.message, true);
              }
            } else
              local1149 === "cutting"
                ? ((local950.open = true),
                  local950.scrollIntoView({
                    block: "nearest",
                  }))
                : fn113(local1149 === "metal-all" ? "metal" : local1149);
          });
          let local944 = document.createElement("p");
          local944.setAttribute("role", "status");
          let local945 = document.createElement("span");
          ((local945.className = "bom-export-balance"),
            local945.setAttribute("role", "status"),
            local943.append(local945));
          let fn114 = () => {
            local944.textContent =
              "离线版：物料清单、加工图与 CAD 导出均在本地生成，不限次数。";
          };
          fn114();
          let fn115 = (arg660, arg661) => {
              let local1151 = document.createElement("button");
              return (
                (local1151.type = "button"),
                (local1151.textContent = arg660),
                (local1151.dataset.bomExport = arg661),
                local943.append(local1151),
                local1151
              );
            },
            local946 = fn115("导出物料清单", "unlock");
          local946.className = "report-primary";
          let fn116 = async (arg662) => {
            if (!local908) {
              if (fn109()) {
                fn110();
                return;
              }
              if ((fn106(), !(!local931 || !fn111()))) {
                local908 = true;
                for (let local1152 of [local946, ...local947])
                  local1152.disabled = true;
                try {
                  await arg662();
                } catch (local1153) {
                  (local911.open && (local929.textContent = local1153.message),
                    arg563.ui.message(local1153.message, true));
                } finally {
                  local908 = false;
                  for (let local1154 of [local946, ...local947])
                    local1154.disabled = false;
                }
              }
            }
          };
          local946.onclick = () =>
            fn116(async () => {
              if (!window.desktop?.unlockReport)
                throw Error("当前桌面版本不支持导出清单");
              let local1155 = await window.desktop.unlockReport({
                projectId: local903.licenseProjectId,
                snapshot: local903,
              });
              if (local911.open) {
                if (local1155?.paymentRequired) {
                  reportAccess_notifyPaymentRequired(
                    local903.licenseProjectId,
                    local1155,
                    local911.ownerDocument,
                  );
                  return;
                }
                if (!local1155?.canceled) {
                  if (local1155?.unlocked !== true)
                    throw Error("导出回执未确认，请重试");
                  (fn98(),
                    (local905 = true),
                    fn106(),
                    (local945.textContent = "正在读取剩余额度…"));
                  try {
                    let local1156 = await window.desktop.reportQuota(
                      local903.licenseProjectId,
                    );
                    local905 &&
                      (local945.textContent =
                        "剩余导出额度 " + local1156.remaining + " 点");
                  } catch {
                    local905 &&
                      (local945.textContent = "物料清单已就绪，可继续导出");
                  }
                  if (
                    ((local952.scrollTop = 0),
                    local911.classList.contains("report-native"))
                  ) {
                    let local1157 = local911.ownerDocument.defaultView;
                    local1157.resizeTo(
                      Math.max(local1157.outerWidth, 1260),
                      Math.max(local1157.outerHeight, 850),
                    );
                  }
                }
              }
            });
          let local947 = [["PDF", "pdf"]].map(([arg663, arg664]) => {
            let local1158 = fn115("下载 " + arg663 + " 清单", arg664);
            return (
              (local1158.onclick = () =>
                fn116(async () => {
                  if (!local905) return;
                  let local1159 =
                      fn101(local932.meta.project || "物料清单") +
                      "-物料清单." +
                      (arg664 === "excel" ? "xlsx" : arg664),
                    local1160 = await reportAccess_runReportExport(local903, {
                      kind: "bom",
                      format: arg664,
                      name: local1159,
                      generate: async () => {
                        fn98();
                        let local1161 = local903.entities.some(
                            (arg665) =>
                              ["component", "panel", "face"].includes(
                                arg665.type,
                              ) && !arg665.hidden,
                          ),
                          local1162 =
                            arg664 !== "excel" && local1161
                              ? (
                                  await fn21(arg563, {
                                    doc: local932,
                                    assets: fn102(),
                                    state: local903,
                                  })
                                ).appendix
                              : null;
                        return (
                          fn98(),
                          {
                            appendix: local1162,
                          }
                        );
                      },
                      paymentDocument: local911.ownerDocument,
                    });
                  local1160 && arg563.ui.message("已保存：" + local1160);
                })),
              local1158
            );
          });
          fn115("关闭", "close").onclick = () => {
            if (fn109()) {
              (local910.clear(), local911.close());
              return;
            }
            fn111() && local911.close();
          };
          let local948 = document.createElement("details");
          local948.className = "bom-legacy";
          let local949 = document.createElement("summary");
          ((local949.textContent = "清单设置 · 项目、客户、原料长与锯缝"),
            local948.append(local949, local922, local926));
          let local950 = document.createElement("details");
          ((local950.className = "bom-legacy"), (local950.hidden = !local905));
          let local951 = document.createElement("summary");
          ((local951.textContent = "汇总与切割方案 · 详细加工状态"),
            local950.append(local951, local928));
          let local952 = document.createElement("div");
          if (
            ((local952.className = "bom-body"),
            local952.append(local927, local948, local929, local950),
            local911.append(local912, local913, local952, local943, local938),
            fn106(),
            local900)
          )
            return;
          let local953 = arg563.on("project-context", () => {
            local911.open && local911.close();
          });
          (local911.addEventListener("keydown", (arg666) => {
            arg666.key === "Escape" &&
              (arg666.preventDefault(),
              arg666.stopPropagation(),
              local911.requestClose());
          }),
            local911.addEventListener("cancel", (arg667) => {
              if (fn109()) {
                (fn110(), local910.clear());
                return;
              }
              fn111() || arg667.preventDefault();
            }),
            (local911.onclose = () => {
              (local936++,
                local953(),
                fn96(),
                local938.remove(),
                local911.remove());
            }),
            local901.close(),
            (local911.dataset.modal = "false"));
          let local954 = reportStyles_openNativeReportWindow(
            local911,
            "清单与图纸",
            {
              compact: !local905,
            },
          );
          (local911.show(),
            local954 ||
              (fn96 = dialogUtils_enhanceDialogWindow(local911, local913)),
            !local905 &&
              window.desktop?.reportQuota &&
              window.desktop
                .reportQuota(local903.licenseProjectId)
                .then((arg668) => {
                  ((local907 = arg668),
                    local907.free &&
                      local907.whitelisted &&
                      (local946.textContent = "免费导出物料清单"),
                    fn114());
                })
                .catch(() => {}));
        } finally {
          (local902(), local901.open && local901.close(), (local899 = false));
        }
      },
    }));
}
export {
  activate_2 as activate,
  boardBatchZip_2 as boardBatchZip,
  boardSheetDxfName_2 as boardSheetDxfName,
  cadBatchZip_2 as cadBatchZip,
  listAssets_2 as listAssets,
  rows_2 as rows,
  selectedProductionBoard_2 as selectedProductionBoard,
};
