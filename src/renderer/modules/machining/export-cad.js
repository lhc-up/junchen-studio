// 模块：export-cad
// 职责：CAD 导出：场景网格收集、STEP 与 MAYCAD Scene 导出
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { buildContourSolidGeometry as contourGeometry_buildContourSolidGeometry } from "../geometry/contour-geometry.js";
import "../materials/material-catalog.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "../geometry/model-transforms.js";
import "../core/internal-export-helper.js";
import * as THREE from "three";
var fn1 = (arg1) => {
    if (!Number.isFinite(arg1) || Math.abs(arg1) < 1e-9) return "0.";
    let local1 = arg1.toFixed(9).replace(/0+$/, "");
    return (local1 === "-0." && (local1 = "0."), local1);
  },
  fn2 = (arg2, arg3 = "Part") =>
    String(arg2 || "")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/'/g, "''")
      .replace(/\s+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 80) || arg3,
  fn3 = (arg4) =>
    String(arg4 ?? "").replace(
      /[&<>"']/g,
      (arg5) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[arg5],
    );
function collectSceneMeshes_2(arg6) {
  let local2 = [],
    local3 = new THREE.Vector3();
  for (let local4 of arg6.entities || []) {
    if (local4.hidden || !["component", "panel", "face"].includes(local4.type))
      continue;
    let local5 = modelTransforms_buildEntityTransformMatrix(local4, arg6),
      local6 = local5.determinant() < 0,
      local7 = local4.partNumber
        ? local4.partNumber + "_" + (local4.name || local4.type)
        : local4.name || local4.type,
      local8 =
        local4.color ||
        (local4.type === "component"
          ? arg6.definitions[local4.componentId]?.color
          : "#cbd5e1") ||
        "#cbd5e1";
    if (local4.type === "component") {
      let local9 = arg6.definitions[local4.componentId],
        local10 = local9?.meshData;
      if (!local10?.parts?.length) continue;
      let local11 = local9.kind === "profile",
        local12 = (local11 && local10.baseLength) || 1,
        local13 = [],
        local14 = [],
        local15 = 0;
      for (let local16 of local10.parts) {
        let local17 = local16.positions,
          local18 = local16.indices;
        if (!local17?.length || !local18?.length) continue;
        let local19 = Math.floor(local17.length / 3);
        for (let local20 = 0; local20 < local19; local20++)
          (local3
            .set(
              local17[local20 * 3],
              local17[local20 * 3 + 1],
              local11
                ? local17[local20 * 3 + 2] / local12
                : local17[local20 * 3 + 2],
            )
            .applyMatrix4(local5),
            local13.push(local3.x, local3.y, local3.z));
        for (let local21 = 0; local21 < local18.length; local21 += 3)
          local6
            ? local14.push(
                local15 + local18[local21],
                local15 + local18[local21 + 2],
                local15 + local18[local21 + 1],
              )
            : local14.push(
                local15 + local18[local21],
                local15 + local18[local21 + 1],
                local15 + local18[local21 + 2],
              );
        local15 += local19;
      }
      local14.length &&
        local2.push({
          name: local7,
          color: local8,
          positions: local13,
          indices: local14,
        });
    } else {
      let local22 =
          local4.type === "panel"
            ? {
                type: "face",
                polygon: [
                  [0, 0],
                  [local4.size[0], 0],
                  [local4.size[0], local4.size[1]],
                  [0, local4.size[1]],
                ],
                depth: local4.size[2],
                pegboard: local4.pegboard,
              }
            : local4,
        local23;
      try {
        local23 = contourGeometry_buildContourSolidGeometry(local22);
      } catch {
        continue;
      }
      try {
        let local24 = local23.getAttribute("position"),
          local25 = local23.getIndex(),
          local26 = [],
          local27 = [];
        for (let local28 = 0; local28 < local24.count; local28++)
          (local3.fromBufferAttribute(local24, local28).applyMatrix4(local5),
            local26.push(local3.x, local3.y, local3.z));
        if (local25) {
          for (let local29 = 0; local29 < local25.count; local29 += 3)
            local6
              ? local27.push(
                  local25.getX(local29),
                  local25.getX(local29 + 2),
                  local25.getX(local29 + 1),
                )
              : local27.push(
                  local25.getX(local29),
                  local25.getX(local29 + 1),
                  local25.getX(local29 + 2),
                );
        } else {
          for (let local30 = 0; local30 < local24.count; local30 += 3)
            local6
              ? local27.push(local30, local30 + 2, local30 + 1)
              : local27.push(local30, local30 + 1, local30 + 2);
        }
        local27.length &&
          local2.push({
            name: local7,
            color: local8,
            positions: local26,
            indices: local27,
          });
      } finally {
        local23.dispose();
      }
    }
  }
  return local2;
}
function exportStep_2(arg7) {
  let local31 = collectSceneMeshes_2(arg7);
  if (!local31.length) throw Error("当前工程没有可导出的 3D 实体");
  let local32 = [],
    local33 = 1,
    fn8 = (arg8) => {
      let local61 = local33++;
      return (local32.push("#" + local61 + "=" + arg8 + ";"), local61);
    },
    local34 = fn2(arg7.name, "Junchen_Assembly"),
    local35 = new Date().toISOString().slice(0, 19),
    local36 = [
      "ISO-10303-21;",
      "HEADER;",
      "FILE_DESCRIPTION(('Junchen Studio CAD Export'),'2;1');",
      "FILE_NAME('" +
        local34 +
        ".step','" +
        local35 +
        "',('Junchen'),('Junchen Studio'),'Junchen Studio STEP Exporter 1.0','Junchen Studio','');",
      "FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));",
      "ENDSEC;",
      "DATA;",
    ],
    local37 = fn8(
      "APPLICATION_CONTEXT('core data for automotive mechanical design processes')",
    );
  fn8(
    "APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#" +
      local37 +
      ")",
  );
  let local38 = fn8("PRODUCT_CONTEXT('',#" + local37 + ",'mechanical')"),
    local39 = fn8(
      "PRODUCT_DEFINITION_CONTEXT('part definition',#" + local37 + ",'design')",
    ),
    local40 = fn8("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),
    local41 = fn8("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),
    local42 = fn8("(NAMED_UNIT(*)SOLID_ANGLE_UNIT()SI_UNIT($,.STERADIAN.))"),
    local43 = fn8(
      "UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-05),#" +
        local40 +
        ",'distance_accuracy_value','confusion accuracy')",
    ),
    local44 = fn8(
      "(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#" +
        local43 +
        "))GLOBAL_UNIT_ASSIGNED_CONTEXT((#" +
        local40 +
        ",#" +
        local41 +
        ",#" +
        local42 +
        "))REPRESENTATION_CONTEXT('Context3D','3D Context with UNIT and UNCERTAINTY'))",
    ),
    local45 = fn8("CARTESIAN_POINT('',(0.,0.,0.))"),
    local46 = fn8("DIRECTION('',(0.,0.,1.))"),
    local47 = fn8("DIRECTION('',(1.,0.,0.))"),
    local48 = fn8(
      "AXIS2_PLACEMENT_3D('',#" +
        local45 +
        ",#" +
        local46 +
        ",#" +
        local47 +
        ")",
    ),
    local49 = [],
    local50 = new THREE.Vector3(),
    local51 = new THREE.Vector3(),
    local52 = new THREE.Vector3(),
    local53 = new THREE.Vector3(),
    local54 = new THREE.Vector3(),
    local55 = new THREE.Vector3();
  for (let local62 = 0; local62 < local31.length; local62++) {
    let local63 = local31[local62],
      local64 = local63.positions,
      local65 = local63.indices,
      local66 = new Map(),
      local67 = [],
      local68 = [],
      local69 = [],
      local70 = Math.floor(local64.length / 3);
    for (let local73 = 0; local73 < local70; local73++) {
      let local74 = local64[local73 * 3],
        local75 = local64[local73 * 3 + 1],
        local76 = local64[local73 * 3 + 2],
        local77 =
          Math.round(local74 * 10000) +
          "," +
          Math.round(local75 * 10000) +
          "," +
          Math.round(local76 * 10000),
        local78 = local66.get(local77);
      if (!local78) {
        let local79 = fn8(
          "CARTESIAN_POINT('',(" +
            fn1(local74) +
            "," +
            fn1(local75) +
            "," +
            fn1(local76) +
            "))",
        );
        ((local78 = {
          vid: fn8("VERTEX_POINT('',#" + local79 + ")"),
          ptId: local79,
          coord: [local74, local75, local76],
        }),
          local66.set(local77, local78));
      }
      (local67.push(local78.vid),
        local68.push(local78.ptId),
        local69.push(local78.coord));
    }
    let local71 = new Map(),
      fn9 = (arg9, arg10) => {
        let local80 = local67[arg9],
          local81 = local67[arg10];
        if (local80 === local81) return null;
        let local82 = local80 < local81,
          local83 = local82 ? local80 + ":" + local81 : local81 + ":" + local80,
          local84 = local71.get(local83);
        if (!local84) {
          let local85 = local82 ? arg9 : arg10,
            local86 = local82 ? arg10 : arg9,
            local87 = local69[local85],
            local88 = local69[local86],
            local89 = local88[0] - local87[0],
            local90 = local88[1] - local87[1],
            local91 = local88[2] - local87[2],
            local92 = Math.hypot(local89, local90, local91);
          if (local92 < 1e-9) return null;
          let local93 = fn8(
              "DIRECTION('',(" +
                fn1(local89 / local92) +
                "," +
                fn1(local90 / local92) +
                "," +
                fn1(local91 / local92) +
                "))",
            ),
            local94 = fn8("VECTOR('',#" + local93 + ",1.)"),
            local95 = fn8(
              "LINE('',#" + local68[local85] + ",#" + local94 + ")",
            );
          ((local84 = fn8(
            "EDGE_CURVE('',#" +
              (local82 ? local80 : local81) +
              ",#" +
              (local82 ? local81 : local80) +
              ",#" +
              local95 +
              ",.T.)",
          )),
            local71.set(local83, local84));
        }
        return fn8(
          "ORIENTED_EDGE('',*,*,#" +
            local84 +
            "," +
            (local82 ? ".T." : ".F.") +
            ")",
        );
      },
      local72 = [];
    for (let local96 = 0; local96 < local65.length; local96 += 3) {
      let local97 = local65[local96],
        local98 = local65[local96 + 1],
        local99 = local65[local96 + 2],
        local100 = local69[local97],
        local101 = local69[local98],
        local102 = local69[local99];
      (local50.set(local100[0], local100[1], local100[2]),
        local51.set(local101[0], local101[1], local101[2]),
        local52.set(local102[0], local102[1], local102[2]),
        local53.subVectors(local51, local50),
        local54.subVectors(local52, local50),
        local55.crossVectors(local53, local54));
      let local103 = local55.length();
      if (local103 < 1e-10) continue;
      local55.divideScalar(local103);
      let local104 = fn9(local97, local98),
        local105 = fn9(local98, local99),
        local106 = fn9(local99, local97);
      if (!local104 || !local105 || !local106) continue;
      let local107 = local53.clone().normalize(),
        local108 = fn8(
          "DIRECTION('',(" +
            fn1(local55.x) +
            "," +
            fn1(local55.y) +
            "," +
            fn1(local55.z) +
            "))",
        ),
        local109 = fn8(
          "DIRECTION('',(" +
            fn1(local107.x) +
            "," +
            fn1(local107.y) +
            "," +
            fn1(local107.z) +
            "))",
        ),
        local110 = fn8(
          "AXIS2_PLACEMENT_3D('',#" +
            local68[local97] +
            ",#" +
            local108 +
            ",#" +
            local109 +
            ")",
        ),
        local111 = fn8("PLANE('',#" + local110 + ")"),
        local112 = fn8(
          "EDGE_LOOP('',(#" +
            local104 +
            ",#" +
            local105 +
            ",#" +
            local106 +
            "))",
        ),
        local113 = fn8("FACE_OUTER_BOUND('',#" + local112 + ",.T.)");
      local72.push(
        fn8("ADVANCED_FACE('',(#" + local113 + "),#" + local111 + ",.T.)"),
      );
    }
    if (local72.length) {
      let local114 = fn8(
        "CLOSED_SHELL('',(" +
          local72.map((arg11) => "#" + arg11).join(",") +
          "))",
      );
      local49.push(
        fn8(
          "MANIFOLD_SOLID_BREP('" +
            fn2(local63.name, "Part_" + (local62 + 1)) +
            "',#" +
            local114 +
            ")",
        ),
      );
    }
  }
  if (!local49.length) throw Error("未生成有效的 STEP 几何面");
  let local56 = fn8(
    "PRODUCT('" + local34 + "','" + local34 + "','',(#" + local38 + "))",
  );
  fn8("PRODUCT_RELATED_PRODUCT_CATEGORY('part','',(#" + local56 + "))");
  let local57 = fn8("PRODUCT_DEFINITION_FORMATION('','',#" + local56 + ")"),
    local58 = fn8(
      "PRODUCT_DEFINITION('design','',#" + local57 + ",#" + local39 + ")",
    ),
    local59 = fn8("PRODUCT_DEFINITION_SHAPE('','',#" + local58 + ")"),
    local60 = fn8(
      "ADVANCED_BREP_SHAPE_REPRESENTATION('" +
        local34 +
        "',(#" +
        local48 +
        "," +
        local49.map((arg12) => "#" + arg12).join(",") +
        "),#" +
        local44 +
        ")",
    );
  return (
    fn8("SHAPE_DEFINITION_REPRESENTATION(#" + local59 + ",#" + local60 + ")"),
    [...local36, ...local32, "ENDSEC;", "END-ISO-10303-21;", ""].join("\n")
  );
}
var value1 = new THREE.Matrix4().set(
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
  value2 = value1.clone().invert(),
  fn4 = (arg13) => {
    if (!Number.isFinite(arg13) || Math.abs(arg13) < 1e-7) return "0.0";
    let local115 = String(Number(arg13.toFixed(6)));
    return local115.includes(".") ||
      local115.includes("e") ||
      local115.includes("E")
      ? local115
      : local115 + ".0";
  },
  fn5 = (arg14) => {
    let local116 = arg14.elements;
    return [
      local116[0],
      local116[4],
      local116[8],
      local116[12],
      local116[1],
      local116[5],
      local116[9],
      local116[13],
      local116[2],
      local116[6],
      local116[10],
      local116[14],
      0,
      0,
      0,
      1,
    ]
      .map(fn4)
      .join(",");
  };
function fn6(arg15) {
  let local117 = String(arg15?.abstractId || "")
    .trim()
    .replace(/-PUBLIC-/gi, "-");
  if (/^PROF\d+-/i.test(local117) && !/JLCFA|CUSTOM/i.test(local117))
    return local117;
  let local118 = Math.round(Number(arg15?.bounds?.size?.[0] || 0)),
    local119 = Math.round(Number(arg15?.bounds?.size?.[1] || 0)),
    local120 = Math.min(local118, local119),
    local121 = Math.max(local118, local119);
  return local120 === 20 && local121 === 20
    ? "PROF20-2020"
    : local120 === 20 && local121 === 40
      ? "PROF20-2040"
      : local120 === 30 && local121 === 30
        ? "PROF30-3030L"
        : local120 === 30 && local121 === 60
          ? "PROF30-3060L"
          : local120 === 40 && local121 === 40
            ? "PROF40-4040L"
            : local120 === 40 && local121 === 80
              ? "PROF40-4080L"
              : local120 === 80 && local121 === 80
                ? "PROF40-8080L"
                : "PROF30-3030L";
}
function fn7(arg16, arg17) {
  let local122 = arg16.materialId
      ? arg17.materials?.[arg16.materialId]?.color
      : null,
    local123 = String(arg16.color || local122 || "").trim();
  return /^#[0-9a-f]{6}$/i.test(local123)
    ? "<cust_color>" + local123.toLowerCase() + "ff</cust_color>"
    : "";
}
function exportMaycadScene_2(arg18) {
  let local124 = [],
    local125 = 1;
  for (let local127 of arg18.entities || [])
    if (!(
      local127.hidden || !["component", "panel", "face"].includes(local127.type)
    )) {
      if (local127.type === "component") {
        let local128 = arg18.definitions[local127.componentId];
        if (!local128 || local128.kind !== "profile") continue;
        let local129 = local125++,
          local130 = fn6(local128),
          local131 = local127.position || [0, 0, 0],
          local132 = new THREE.Quaternion(
            ...(local127.quaternion || [0, 0, 0, 1]),
          ).normalize(),
          local133 = new THREE.Matrix4().compose(
            new THREE.Vector3(
              local131[0] / 10,
              local131[1] / 10,
              local131[2] / 10,
            ),
            local132,
            new THREE.Vector3(1, 1, 1),
          ),
          local134 = value2.clone().multiply(local133).multiply(value1),
          local135 = fn5(local134),
          local136 = fn4(
            Number(local127.length || local128.bounds?.size?.[2] || 100) / 10,
          ),
          local137 = fn4(Number(local128.bounds?.size?.[0] || 30) / 10),
          local138 = fn4(Number(local128.bounds?.size?.[1] || 30) / 10),
          local139 = fn7(local127, arg18);
        local124.push(
          "<object><height>" +
            local136 +
            "</height><width>" +
            local137 +
            "</width><length>" +
            local138 +
            "</length><radius_cover_thickness>0.3</radius_cover_thickness><type>Profile</type><id>" +
            local129 +
            "</id><name>Profile(" +
            local129 +
            ")</name><rotation>" +
            local135 +
            "</rotation><position><Vector3d><x>0.0</x><y>0.0</y><z>0.0</z></Vector3d></position><profile>" +
            fn3(local130) +
            "</profile>" +
            local139 +
            "<bom_exclude>0</bom_exclude><black_finish>0</black_finish><is_anchored>0</is_anchored><is_conveyor_part>0</is_conveyor_part></object>",
        );
      } else {
        let local140 =
          local127.type === "panel"
            ? [
                [0, 0],
                [local127.size[0], 0],
                [local127.size[0], local127.size[1]],
                [0, local127.size[1]],
              ]
            : local127.polygon || [];
        if (local140.length < 3) continue;
        let local141 = local125++,
          local142 =
            local127.type === "panel"
              ? Number(local127.size?.[2] || 4)
              : Number(local127.depth || 4),
          local143 = local127.position || [0, 0, 0],
          local144 = new THREE.Quaternion(
            ...(local127.quaternion || [0, 0, 0, 1]),
          ).normalize(),
          local145 = new THREE.Vector3(0, 0, 1).applyQuaternion(local144),
          local146 = new THREE.Vector3(
            (local143[0] + (local145.x * local142) / 2) / 10,
            (local143[1] + (local145.y * local142) / 2) / 10,
            (local143[2] + (local145.z * local142) / 2) / 10,
          ),
          local147 = new THREE.Matrix4().compose(
            local146,
            local144,
            new THREE.Vector3(1, 1, 1),
          ),
          local148 = value2.clone().multiply(local147),
          local149 = fn5(local148),
          local150 = local140
            .map(
              ([arg19, arg20]) =>
                "<Vector3d><x>" +
                fn4(arg19 / 10) +
                "</x><y>" +
                fn4(arg20 / 10) +
                "</y><z>0.0</z></Vector3d>",
            )
            .join(""),
          local151 = fn7(local127, arg18);
        local124.push(
          "<object><points_count>" +
            local140.length +
            "</points_count><contour>" +
            local150 +
            "</contour><expanded_points_count>" +
            local140.length +
            "</expanded_points_count><expanded_contour>" +
            local150 +
            "</expanded_contour><pseudo_slots_count>0</pseudo_slots_count><pseudo_slot_list></pseudo_slot_list><pseudo_holes_count>0</pseudo_holes_count><pseudo_hole_list></pseudo_hole_list><custom_mount>0</custom_mount><framed_panel>0</framed_panel><fastener_screw_type>FHSCS</fastener_screw_type><fastener_nut_type>ECO_T_NUT</fastener_nut_type><fastener_step>50.0</fastener_step><fastener_end_offset>6.0</fastener_end_offset><type>Panel</type><id>" +
            local141 +
            "</id><name>Panel(" +
            local141 +
            ")</name><rotation>" +
            local149 +
            "</rotation><position><Vector3d><x>0.0</x><y>0.0</y><z>0.0</z></Vector3d></position><profile>PANL_POLY-4.0MM-CL-EU</profile>" +
            local151 +
            "<bom_exclude>0</bom_exclude><black_finish>0</black_finish><is_anchored>0</is_anchored><is_conveyor_part>0</is_conveyor_part></object>",
        );
      }
    }
  if (!local124.length) throw Error("当前工程没有可导出的型材或板件");
  let local126 = fn3(arg18.name || "");
  return (
    '<?xml version="1.0" encoding="UTF-8" ?>\n<scene><version>14</version><software_branch_uid>win_maytec_maycad_64</software_branch_uid><software_version>11.200.00</software_version><isparamsample>0</isparamsample><software_computer_id>963355978840</software_computer_id><software_session_id>1735908474581</software_session_id><settings_market>0</settings_market><settings_vendor_idx>1</settings_vendor_idx><settings_currency>0</settings_currency><settings_bom_lang>0</settings_bom_lang><vendors>MAYTEC</vendors><metric>1</metric><enable_parallels>1</enable_parallels><objects>' +
    local124.join("") +
    "</objects>\n<connection_data></connection_data>\n<variable_manager></variable_manager><AuthorName><![CDATA[]]></AuthorName><AuthorLastName><![CDATA[]]></AuthorLastName><AuthorEmail><![CDATA[]]></AuthorEmail><AuthorCompany><![CDATA[]]></AuthorCompany><AuthorUUID><![CDATA[{72a69d7e-6691-41a9-ac0b-7eb3b67f9aed}]]></AuthorUUID><design_title><![CDATA[" +
    local126 +
    "]]></design_title><design_description><![CDATA[]]></design_description><revision_level><![CDATA[]]></revision_level><approved_by><![CDATA[]]></approved_by></scene>\n"
  );
}
export {
  collectSceneMeshes_2 as collectSceneMeshes,
  exportMaycadScene_2 as exportMaycadScene,
  exportStep_2 as exportStep,
};
