// 内置插件：modeling · 基础建模工具 v0.1.0
// 职责：基础绘图、圆弧、偏移、擦边、缩放、翻转、卷尺和材质桶，共用捕捉与撤销。
// 依赖：无；API 契约见 docs/plugin-api.md

import {
  a as geometryBake_a,
  b as geometryBake_b,
  c as geometryBake_c,
  d as geometryBake_d,
} from "../../modules/geometry/geometry-bake.js";
import {
  readProjectMemo as projectIdentity_readProjectMemo,
  writeProjectMemo as projectIdentity_writeProjectMemo,
} from "../../modules/core/project-identity.js";
import { runReportExport as reportAccess_runReportExport } from "../../modules/core/report-access.js";
import {
  readToolParameters as toolParameters_readToolParameters,
  writeToolParameters as toolParameters_writeToolParameters,
} from "../../modules/core/tool-parameters.js";
import {
  d as panelGeometry_d,
  j as panelGeometry_j,
} from "../../modules/features/panel-geometry.js";
import "../../modules/materials/hardware-catalog.js";
import {
  j as profilePlacement_j,
  k as profilePlacement_k,
  l as profilePlacement_l,
  n as profilePlacement_n,
  p as profilePlacement_p,
  q as profilePlacement_q,
} from "../../modules/geometry/profile-placement.js";
import "../../modules/materials/product-templates.js";
import {
  buildExtrusionSegments as polygonExtrusion_buildExtrusionSegments,
  buildOpenShellFaces as polygonExtrusion_buildOpenShellFaces,
} from "../../modules/geometry/polygon-extrusion.js";
import {
  createContourFromPoints as contourGeometry_createContourFromPoints,
  pushPullContourFace as contourGeometry_pushPullContourFace,
  pushBoardSideEdge as contourGeometry_pushBoardSideEdge,
} from "../../modules/geometry/contour-geometry.js";
import "../../modules/core/clone-utils.js";
import { e as dimensionGeometry_e } from "../../modules/machining/dimension-geometry.js";
import { m as appLogger_m } from "../../modules/core/app-logger.js";
import "../../modules/core/report-styles.js";
import "../../modules/core/dialog-utils.js";
import "../../modules/geometry/profile-clearance.js";
import "../../modules/geometry/profile-section.js";
import {
  Cb as geometryCore_Cb,
  Eb as geometryCore_Eb,
  Fb as geometryCore_Fb,
  Gb as geometryCore_Gb,
  Ib as geometryCore_Ib,
  P as geometryCore_P,
  Wb as geometryCore_Wb,
  fb as geometryCore_fb,
  sb as geometryCore_sb,
  tb as geometryCore_tb,
  vb as geometryCore_vb,
  xb as geometryCore_xb,
  yb as geometryCore_yb,
} from "../../modules/geometry/geometry-core.js";
import {
  formatMillimeterValue as numberValidation_formatMillimeterValue,
  parseLengthMm as numberValidation_parseLengthMm,
} from "../../modules/core/number-validation.js";
import {
  a as materialCatalog_a,
  f as materialCatalog_f,
  g as materialCatalog_g,
  h as materialCatalog_h,
  i as materialCatalog_i,
  j as materialCatalog_j,
  k as materialCatalog_k,
  l as materialCatalog_l,
  m as materialCatalog_m,
  n as materialCatalog_n,
  p as materialCatalog_p,
  q as materialCatalog_q,
  r as materialCatalog_r,
  s as materialCatalog_s,
  u as materialCatalog_u,
  v as materialCatalog_v,
  w as materialCatalog_w,
} from "../../modules/materials/material-catalog.js";
import {
  buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix,
  decomposeTransformMatrix as modelTransforms_decomposeTransformMatrix,
  buildPointScaleMatrix as modelTransforms_buildPointScaleMatrix,
  orientEntityToMatrix as modelTransforms_orientEntityToMatrix,
} from "../../modules/geometry/model-transforms.js";
import { normalizeMaterialDefinition as materialAssets_normalizeMaterialDefinition } from "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
import * as THREE_2 from "three";
import * as THREE_3 from "three";
function fn1(arg1, arg2) {
  let local1 = arg1.entities.find((arg3) => arg3.id === arg2);
  if (!local1 || !["line", "curve"].includes(local1.type)) return null;
  let local2 = arg1.entities
      .filter(
        (arg4) =>
          ["line", "curve"].includes(arg4.type) &&
          !arg4.hidden &&
          !arg4.locked &&
          arg4.groupId === local1.groupId,
      )
      .map((arg5) => {
        let local8 = modelTransforms_buildEntityTransformMatrix(arg5, arg1),
          local9 = (
            arg5.type === "line" ? [[0, 0, 0], arg5.end] : arg5.points
          ).map((arg6) => new THREE_3.Vector3(...arg6).applyMatrix4(local8));
        return {
          id: arg5.id,
          points: local9,
        };
      }),
    local3 = local2.find((arg7) => arg7.id === arg2),
    fn49 = (arg8, arg9) => arg8.distanceToSquared(arg9) < 1e-8,
    local4 = 2000,
    fn50 = (arg10, arg11, arg12, arg13) => {
      if (
        --local4 < 0 ||
        arg13.reduce((arg14, arg15) => arg14 + arg15.points.length - 1, 0) +
          local3.points.length >
          512
      )
        return null;
      if (arg13.length && fn49(arg10, arg11)) return arg13;
      for (let local10 of local2) {
        if (arg12.has(local10.id)) continue;
        let local11;
        if (fn49(local10.points[0], arg10)) local11 = local10.points;
        else {
          if (fn49(local10.points.at(-1), arg10))
            local11 = [...local10.points].reverse();
          else continue;
        }
        let local12 = fn50(
          local11.at(-1),
          arg11,
          new Set([...arg12, local10.id]),
          [
            ...arg13,
            {
              ...local10,
              points: local11,
            },
          ],
        );
        if (local12) return local12;
      }
      return null;
    },
    local5 = fn50(
      local3.points.at(-1),
      local3.points[0],
      new Set([local3.id]),
      [],
    );
  if (!local5) return null;
  let local6 = [local3, ...local5],
    local7 = local6.flatMap((arg16) => arg16.points.slice(0, -1));
  try {
    let local13 = geometryCore_Wb("face", {
      ...contourGeometry_createContourFromPoints(local7),
      name: "闭合边界面",
      groupId: local1.groupId,
    });
    return (
      (arg1.entities = arg1.entities.filter(
        (arg17) => !local6.some((arg18) => arg18.id === arg17.id),
      )),
      arg1.entities.push(local13),
      local13
    );
  } catch {
    return null;
  }
}
var fn2 = (arg19) => new THREE_2.Vector3(...arg19);
function fn3(arg20, arg21) {
  let local14 = new THREE_2.Plane().setFromNormalAndCoplanarPoint(
      (arg20.input.axis
        ? fn2(arg20.input.axis)
        : arg21.normal?.clone() || fn2([0, 0, 1])
      ).normalize(),
      arg21.point,
    ),
    local15 = new THREE_2.Quaternion().setFromUnitVectors(
      fn2([0, 0, 1]),
      local14.normal,
    );
  return (
    arg20.input.clearAxis(),
    {
      plane: local14,
      q: local15,
      origin: arg21.point.clone(),
    }
  );
}
function fn4(arg22, arg23, arg24) {
  return geometryCore_Wb("curve", {
    name: "圆弧",
    points: arg23.map((arg25) => [...arg25, 0]),
    position: arg24.origin.toArray(),
    quaternion: arg24.q.toArray(),
    groupId: arg22.editingGroup,
  });
}
function fn5(arg26, arg27, arg28) {
  let local16 = arg27;
  (arg26.doc.transact(arg28, (arg29) => {
    (arg29.entities.push(arg27), (local16 = fn1(arg29, arg27.id) || arg27));
  }),
    arg26.doc.select([local16.id]),
    arg26.viewport.clearPreview());
}
function fn6(arg30, { mode: arg31 = "arc.center" } = {}) {
  let local17 = [],
    local18 = null,
    local19 = null,
    local20 = 24,
    local21 = {
      base: null,
      plane: null,
      preferFace: true,
      hint:
        arg31 === "arc.center" || arg31 === "arc.sector"
          ? "圆心→起点→终点；输入有符号角度；Tab切换长弧"
          : "起点→" +
            (arg31 === "arc.two" ? "终点→弧高；输入弧高" : "经过点→终点"),
      long: false,
      up(arg32) {
        if (arg32.invalidConstraint) throw Error(arg32.label);
        local18 ||
          ((local18 = fn3(arg30, arg32)), (local21.plane = local18.plane));
        let local22 = fn51(arg32.point);
        if (local17.length < 2) {
          (local17.push(local22), (local21.base = arg32.point.clone()));
          return;
        }
        fn54(fn53(local22));
      },
      move(arg33) {
        if (((local19 = fn51(arg33.point)), !(local17.length < 2)))
          try {
            arg30.viewport.previewEntities([fn53(local19)], arg30.doc.state);
          } catch {
            arg30.viewport.clearPreview();
          }
      },
      key(arg34) {
        return arg34.key !== "Tab"
          ? false
          : (arg34.preventDefault(),
            (local21.long = !local21.long),
            local19 &&
              local17.length === 2 &&
              local21.move({
                point: fn52(local19),
              }),
            true);
      },
      value(arg35) {
        let local23 = arg35.split(/[,，]/),
          local24 = Number(local23[0]);
        if (!Number.isFinite(local24)) throw Error("请输入有效角度或弧高");
        if (
          local23[1] &&
          ((local20 = Number(local23[1])),
          !Number.isInteger(local20) || local20 < 3 || local20 > 256)
        )
          throw Error("分段数须为3至256");
        if (local17.length !== 2) throw Error("请先指定前两个点");
        fn54(fn53(local19 || local17[1], local24));
      },
      cancel() {
        arg30.viewport.clearPreview();
      },
    };
  function fn51(arg36) {
    if (!local18) return [0, 0];
    let local25 = arg36
      .clone()
      .sub(local18.origin)
      .applyQuaternion(local18.q.clone().invert());
    return [local25.x, local25.y];
  }
  function fn52(arg37) {
    return fn2([...arg37, 0])
      .applyQuaternion(local18.q)
      .add(local18.origin);
  }
  function fn53(arg38, arg39) {
    let local26;
    if (arg31 === "arc.center" || arg31 === "arc.sector") {
      let local28 = arg39;
      if (local28 === void 0 && local21.long) {
        let local29 =
          Math.atan2(arg38[1] - local17[0][1], arg38[0] - local17[0][0]) -
          Math.atan2(
            local17[1][1] - local17[0][1],
            local17[1][0] - local17[0][0],
          );
        local28 = THREE_2.MathUtils.radToDeg(
          local29 > 0 ? local29 - 2 * Math.PI : local29,
        );
      }
      local26 = materialCatalog_f(
        local17[0],
        local17[1],
        arg38,
        local28,
        local20,
      );
    } else {
      if (arg31 === "arc.three")
        local26 = materialCatalog_g(local17[0], local17[1], arg38, local20);
      else {
        let local30 = local17[0],
          local31 = local17[1],
          local32 = local31[0] - local30[0],
          local33 = local31[1] - local30[1],
          local34 =
            arg39 ??
            ((arg38[0] - (local30[0] + local31[0]) / 2) * -local33 +
              (arg38[1] - (local30[1] + local31[1]) / 2) * local32) /
              Math.hypot(local32, local33);
        local26 = materialCatalog_h(local30, local31, local34, local20);
      }
    }
    if (arg31 === "arc.sector")
      return geometryCore_Wb("face", {
        ...contourGeometry_createContourFromPoints([
          fn52(local17[0]),
          ...local26.points.map(fn52),
        ]),
        name: "扇形面",
        groupId: arg30.editingGroup,
      });
    let local27 = fn4(arg30, local26.points, local18);
    return (
      (local27.arc = {
        mode: arg31,
        segments: local20,
        center: local26.center,
        radius: local26.radius,
        sweep: local26.sweep,
      }),
      local27
    );
  }
  function fn54(arg40) {
    (fn5(arg30, arg40, "绘制" + arg40.name),
      (local17 = []),
      (local18 = null),
      (local21.base = local21.plane = null),
      arg30.input.clearAxis());
  }
  return local21;
}
function fn7(arg41, { mode: arg42 = "polygon" } = {}) {
  let local35 = [],
    local36 = null,
    local37 = null,
    local38 = 6,
    local39 = {
      base: null,
      plane: null,
      preferFace: true,
      hint:
        arg42 === "rotated-rectangle"
          ? "第一角点→基线终点→宽度；输入宽度"
          : "圆心→半径；输入半径,边数（3至256）",
      up(arg43) {
        if (arg43.invalidConstraint) throw Error(arg43.label);
        if (!local36) {
          ((local36 = fn3(arg41, arg43)),
            (local39.plane = local36.plane),
            local35.push([0, 0]),
            (local39.base = arg43.point.clone()));
          return;
        }
        let local40 = fn55(arg43.point);
        if (arg42 === "rotated-rectangle" && local35.length === 1) {
          if (Math.hypot(...local40) < 0.001) throw Error("基线过短");
          (local35.push(local40), (local39.base = arg43.point.clone()));
          return;
        }
        fn57(fn56(local40));
      },
      move(arg44) {
        if (local36) {
          if (
            ((local37 = fn55(arg44.point)),
            arg42 === "rotated-rectangle" && local35.length < 2)
          ) {
            arg41.viewport.previewLine(local36.origin, arg44.point);
            return;
          }
          try {
            arg41.viewport.previewEntities([fn56(local37)], arg41.doc.state);
          } catch {
            arg41.viewport.clearPreview();
          }
        }
      },
      value(arg45) {
        if (!local36) throw Error("请先点击起点");
        let local41 = arg45.split(/[,，]/),
          local42 = Number(local41[0]);
        if (!Number.isFinite(local42) || Math.abs(local42) < 0.001)
          throw Error("尺寸无效");
        if (arg42 === "polygon")
          ((local38 = Number(local41[1] || local38)),
            fn57(fn56(local37 || [1, 0], local42)));
        else {
          if (local35.length < 2) throw Error("请先指定基线");
          fn57(fn56(local37 || local35[1], local42));
        }
      },
      cancel() {
        arg41.viewport.clearPreview();
      },
    };
  function fn55(arg46) {
    let local43 = arg46
      .clone()
      .sub(local36.origin)
      .applyQuaternion(local36.q.clone().invert());
    return [local43.x, local43.y];
  }
  function fn56(arg47, arg48) {
    let local44;
    if (arg42 === "polygon")
      local44 = materialCatalog_i(
        [0, 0],
        arg48 ?? Math.hypot(...arg47),
        local38,
        Math.atan2(arg47[1], arg47[0]),
      );
    else {
      let [local45, local46] = local35,
        local47 = local46[0] - local45[0],
        local48 = local46[1] - local45[1],
        local49 =
          arg48 ??
          ((arg47[0] - local46[0]) * -local48 +
            (arg47[1] - local46[1]) * local47) /
            Math.hypot(local47, local48);
      local44 = materialCatalog_j(local45, local46, local49);
    }
    return geometryCore_Wb("face", {
      ...contourGeometry_createContourFromPoints(
        local44.map((arg49) =>
          fn2([...arg49, 0])
            .applyQuaternion(local36.q)
            .add(local36.origin),
        ),
      ),
      name: arg42 === "polygon" ? local38 + "边形面" : "旋转矩形面",
      groupId: arg41.editingGroup,
    });
  }
  function fn57(arg50) {
    (fn5(arg41, arg50, "绘制" + arg50.name),
      (local35 = []),
      (local36 = null),
      (local39.base = local39.plane = null));
  }
  return local39;
}
function fn8(arg51) {
  let local50 = null,
    local51 = [],
    local52 = false,
    local53 = null,
    local54 = {
      base: null,
      plane: null,
      preferFace: true,
      hint: "按住鼠标自由绘线，松开提交；靠近起点闭合成面",
      down(arg52) {
        ((local50 = fn3(arg51, arg52)),
          (local54.plane = local50.plane),
          (local51 = [arg52.point.clone()]),
          (local53 = arg51.viewport.project(arg52.point)),
          (local54.base = arg52.point.clone()),
          (local52 = true));
      },
      move(arg53, arg54) {
        if (!local52 || !(arg54.buttons & 1)) return;
        let local55 = arg51.viewport.project(arg53.point);
        if (!(Math.hypot(local55.x - local53.x, local55.y - local53.y) < 3)) {
          if (local51.length >= 512) {
            arg51.ui.message("单笔最多512个采样点，请松开后继续", true);
            return;
          }
          ((local53 = local55),
            local51.push(arg53.point.clone()),
            arg51.viewport.previewEntities([fn58(false)], arg51.doc.state));
        }
      },
      up(arg55) {
        if (!local52) return;
        if (((local52 = false), local51.length < 2)) {
          fn59();
          return;
        }
        let local56 = arg51.viewport.project(local51[0]),
          local57 = arg51.viewport.project(arg55.point),
          local58 =
            local51.length > 3 &&
            Math.hypot(local56.x - local57.x, local56.y - local57.y) < 12;
        !local58 &&
          local51.at(-1).distanceTo(arg55.point) > 0.001 &&
          local51.length < 512 &&
          local51.push(arg55.point.clone());
        let local59;
        if (local58) {
          local51.at(-1).distanceTo(local51[0]) < 0.00001 && local51.pop();
          try {
            local59 = fn58(true);
          } catch (local60) {
            ((local59 = fn58(false)),
              arg51.ui.message(local60.message + "；已保留手绘线", true));
          }
        } else local59 = fn58(false);
        (fn5(arg51, local59, "手绘轮廓"), fn59());
      },
      suspend() {
        (local52 && local51.length >= 2 && fn5(arg51, fn58(false), "手绘线段"),
          (local52 = false),
          fn59());
      },
      cancel() {
        ((local52 = false), fn59());
      },
    };
  function fn58(arg56) {
    return arg56
      ? geometryCore_Wb("face", {
          ...contourGeometry_createContourFromPoints(local51),
          name: "手绘轮廓面",
          groupId: arg51.editingGroup,
        })
      : geometryCore_Wb("curve", {
          name: "手绘线",
          points: local51.map((arg57) =>
            arg57
              .clone()
              .sub(local50.origin)
              .applyQuaternion(local50.q.clone().invert())
              .toArray(),
          ),
          position: local50.origin.toArray(),
          quaternion: local50.q.toArray(),
          groupId: arg51.editingGroup,
        });
  }
  function fn59() {
    ((local51 = []),
      (local50 = null),
      (local54.base = local54.plane = null),
      arg51.viewport.clearPreview());
  }
  return local54;
}
function fn9(arg58) {
  let local61 = null,
    local62 = null,
    local63 = 0,
    local64 = null,
    local65 = {
      base: null,
      plane: null,
      preferFace: true,
      hint: "点击未拉伸平面边界→向内/外偏移；输入正值向内、负值向外（mm）",
      up(arg59) {
        if (arg59.invalidConstraint) throw Error(arg59.label);
        if (!local61) {
          let local66 = arg58.doc.state.entities.find(
            (arg60) => arg60.id === arg59.id,
          );
          if (
            local66?.type !== "face" ||
            Math.abs(local66.depth) > 0.0001 ||
            local66.locked ||
            local66.hidden
          )
            throw Error("请选择未拉伸且未锁定的平面");
          if (local66.holes?.length)
            throw Error("请先选择单环平面；已有内环请擦除分界后再偏移");
          ((local61 = structuredClone(local66)),
            (local62 = arg59.point
              .clone()
              .applyMatrix4(
                modelTransforms_buildEntityTransformMatrix(
                  local66,
                  arg58.doc.state,
                ).invert(),
              )));
          let local67 = local66.scale || [1, 1, 1],
            local68 = local66.polygon.map((arg61) => [
              arg61[0] * local67[0],
              arg61[1] * local67[1],
            ]),
            local69 = [local62.x * local67[0], local62.y * local67[1]],
            local70 = local68.reduce(
              (arg62, arg63, arg64) =>
                arg62 +
                arg63[0] * local68[(arg64 + 1) % local68.length][1] -
                arg63[1] * local68[(arg64 + 1) % local68.length][0],
              0,
            );
          ((local64 = local68
            .map((arg65, arg66) => {
              let local71 = local68[(arg66 + 1) % local68.length],
                local72 = local71[0] - arg65[0],
                local73 = local71[1] - arg65[1],
                local74 = Math.max(
                  0,
                  Math.min(
                    1,
                    ((local69[0] - arg65[0]) * local72 +
                      (local69[1] - arg65[1]) * local73) /
                      (local72 * local72 + local73 * local73),
                  ),
                );
              return {
                a: arg65,
                b: local71,
                sign: Math.sign(local70),
                distance: Math.hypot(
                  local69[0] - arg65[0] - local74 * local72,
                  local69[1] - arg65[1] - local74 * local73,
                ),
              };
            })
            .sort((arg67, arg68) => arg67.distance - arg68.distance)[0]),
            (local65.base = arg59.point.clone()),
            (local65.plane = new THREE_2.Plane().setFromNormalAndCoplanarPoint(
              fn2([0, 0, 1]).applyQuaternion(
                new THREE_2.Quaternion(...local66.quaternion),
              ),
              arg59.point,
            )));
          return;
        }
        fn61(local63);
      },
      move(arg69) {
        if (!local61) return;
        let local75 = arg69.point
            .clone()
            .applyMatrix4(
              modelTransforms_buildEntityTransformMatrix(
                local61,
                arg58.doc.state,
              ).invert(),
            ),
          local76 = local61.scale || [1, 1, 1],
          local77 = local64.b[0] - local64.a[0],
          local78 = local64.b[1] - local64.a[1];
        local63 =
          (((local75.x * local76[0] - local64.a[0]) * -local78 +
            (local75.y * local76[1] - local64.a[1]) * local77) /
            Math.hypot(local77, local78)) *
          local64.sign;
        try {
          let local79 = fn60(local63);
          arg58.viewport.previewEntities(local79, arg58.doc.state);
          let local80 = arg58.viewport.objects.get(local61.id);
          (local80 && (local80.visible = false),
            arg58.ui.setMeasure(local63.toFixed(3)));
        } catch (local81) {
          (arg58.viewport.clearPreview(),
            fn62(),
            arg58.ui.message(local81.message, true));
        }
      },
      value(arg70) {
        fn61(Number(arg70));
      },
      cancel() {
        (arg58.viewport.clearPreview(), fn62());
      },
    };
  function fn60(arg71) {
    if (!local61 || !Number.isFinite(arg71))
      throw Error("请先选择平面并输入偏移距离");
    let local82 = local61.scale || [1, 1, 1],
      local83 = materialCatalog_k(
        local61.polygon.map((arg72) => [
          arg72[0] * local82[0],
          arg72[1] * local82[1],
        ]),
        arg71,
      ).map((arg73) => [arg73[0] / local82[0], arg73[1] / local82[1]]),
      local84 = structuredClone(local61),
      local85 = structuredClone(local61);
    return (
      (local85.id = crypto.randomUUID()),
      (local85.name = "偏移内面"),
      arg71 > 0
        ? ((local84.holes = [local83]), (local85.polygon = local83))
        : ((local84.id = crypto.randomUUID()),
          (local84.polygon = local83),
          (local84.holes = [local61.polygon]),
          (local85.id = local61.id)),
      [local84, local85]
    );
  }
  function fn61(arg74) {
    let local86 = fn60(arg74);
    (arg58.doc.transact("等距偏移并分割平面", (arg75) => {
      ((arg75.entities = arg75.entities.filter(
        (arg76) => arg76.id !== local61.id,
      )),
        arg75.entities.push(...local86));
    }),
      arg58.doc.select(local86.map((arg77) => arg77.id)),
      fn62(),
      arg58.viewport.clearPreview(),
      (local61 = null),
      (local65.base = local65.plane = null));
  }
  function fn62() {
    let local87 = arg58.viewport.objects.get(local61?.id);
    local87 && (local87.visible = !local61.hidden);
  }
  function fn63(arg78, arg79) {
    let local88 = false;
    for (
      let local89 = 0, local90 = arg79.length - 1;
      local89 < arg79.length;
      local90 = local89++
    )
      arg79[local89][1] > arg78.y != arg79[local90][1] > arg78.y &&
        arg78.x <
          ((arg79[local90][0] - arg79[local89][0]) *
            (arg78.y - arg79[local89][1])) /
            (arg79[local90][1] - arg79[local89][1]) +
            arg79[local89][0] &&
        (local88 = !local88);
    return local88;
  }
  return local65;
}
import * as THREE_4 from "three";
import * as THREE_5 from "three";
async function fn10(
  arg80,
  arg81,
  arg82,
  {
    copy: arg83 = false,
    label: arg84 = "变换对象",
    guard: arg85 = () => true,
  } = {},
) {
  let local91 = arg80.doc.snapshot(),
    local92 = arg80.doc.serialize(),
    local93 = local91.entities.filter((arg86) => arg81.includes(arg86.id));
  if (!local93.length || local93.some((arg87) => arg87.locked || arg87.hidden))
    throw Error("请选择未锁定的可见对象");
  let local94 = new Set(
    (local91.connections || [])
      .filter((arg88) => arg88.purpose !== "machining-plan")
      .flatMap((arg89) => [
        arg89.srcEntityId,
        arg89.dstEntityId,
        ...arg89.connectorEntityIds,
      ]),
  );
  if (local93.some((arg90) => local94.has(arg90.id)))
    throw Error("已安装接头不支持缩放或镜像；请先移除所属连接件");
  if (
    arg82.determinant() < 0 &&
    local93.some((arg91) => arg91.manualMachining?.length)
  )
    throw Error("带手动孔位的型材暂不支持镜像；请先移除或重建手动加工标注");
  let local95 = [],
    local96 = [],
    local97 = new Map(),
    local98 = new Map();
  for (let local99 of local93) {
    let local100 = structuredClone(local99),
      local101 = false,
      local102 = false,
      local103 = local91.definitions[local99.componentId]?.kind === "profile";
    if (local99.type === "dimension") {
      for (let local104 of local100.endpoints)
        local104.ref ||
          (local104.point = new THREE_5.Vector3(...local104.point)
            .applyMatrix4(arg82)
            .toArray());
      local100.offset = new THREE_5.Vector3(...(local100.offset || [0, 0, 40]))
        .applyMatrix3(new THREE_5.Matrix3().setFromMatrix4(arg82))
        .toArray();
    } else {
      if (local103) {
        let local105 = modelTransforms_buildEntityTransformMatrix(
            local99,
            local91,
          ),
          local106 = new THREE_5.Vector3()
            .setFromMatrixColumn(local105, 0)
            .applyMatrix3(new THREE_5.Matrix3().setFromMatrix4(arg82)),
          local107 = new THREE_5.Vector3()
            .setFromMatrixColumn(local105, 1)
            .applyMatrix3(new THREE_5.Matrix3().setFromMatrix4(arg82)),
          local108 = new THREE_5.Vector3()
            .setFromMatrixColumn(local105, 2)
            .applyMatrix3(new THREE_5.Matrix3().setFromMatrix4(arg82));
        if (
          Math.abs(local106.length() - 1) > 1e-7 ||
          Math.abs(local107.length() - 1) > 1e-7 ||
          Math.abs(local106.dot(local107)) > 1e-7 ||
          Math.abs(local106.dot(local108)) / local108.length() > 1e-7 ||
          Math.abs(local107.dot(local108)) / local108.length() > 1e-7
        )
          throw Error("标准型材仅能沿自身长度轴缩放；请先创建自定义组件");
        if (arg82.determinant() < 0)
          ((local100 = modelTransforms_orientEntityToMatrix(local99, arg82)),
            (local102 = true));
        else {
          let local109 = modelTransforms_decomposeTransformMatrix(
            arg82.clone().multiply(local105),
          );
          if (!local109) throw Error("标准型材不能剪切");
          ((local100.position = local109.position),
            (local100.quaternion = local109.quaternion));
        }
        ((local100.length = numberValidation_parseLengthMm(local108.length(), {
          max: local91.definitions[local99.componentId].maxLength || 1000000,
        })),
          delete local100.scale);
      } else {
        let local110 = modelTransforms_decomposeTransformMatrix(
          arg82
            .clone()
            .multiply(
              modelTransforms_buildEntityTransformMatrix(local99, local91),
            ),
        );
        if (local110) Object.assign(local100, local110);
        else {
          let local111 = await geometryBake_a(
            arg80,
            [local99],
            local91,
            local99.name,
            {
              matrix: arg82,
            },
          );
          (local96.push(local111.definition),
            (local100 = {
              ...local100,
              type: "component",
              componentId: local111.definition.id,
              position: local111.anchor.toArray(),
              quaternion: [0, 0, 0, 1],
              scale: [1, 1, 1],
            }));
          for (let local112 of [
            "polygon",
            "holes",
            "depth",
            "size",
            "materialId",
            "partMaterials",
            "surfaceMaterials",
            "textureMatrix",
          ])
            delete local100[local112];
          local101 = true;
        }
      }
    }
    (arg83 &&
      ((local100.id = crypto.randomUUID()),
      local100.groupId &&
        (local98.has(local100.groupId) ||
          local98.set(local100.groupId, crypto.randomUUID()),
        (local100.groupId = local98.get(local100.groupId)))),
      local97.set(local99.id, {
        out: local100,
        baked: local101,
        reversed: local102,
      }),
      local95.push(local100));
  }
  if (!arg85()) throw Error("已取消变换");
  if (arg80.doc.serialize() !== local92)
    throw Error("变换期间工程已更改，请重试");
  return (
    arg80.doc.transact(arg84, (arg92) => {
      for (let local113 of local96)
        ((arg92.definitions[local113.id] = local113),
          Object.assign(arg92.materials, local113.resources.materials),
          Object.assign(arg92.assets, local113.resources.assets));
      for (let local114 of local95)
        arg83
          ? arg92.entities.push(local114)
          : (arg92.entities[
              arg92.entities.findIndex((arg93) => arg93.id === local114.id)
            ] = local114);
      for (let local115 of arg92.entities.filter(
        (arg94) =>
          arg94.type === "dimension" &&
          (!arg83 || local95.some((arg95) => arg95.id === arg94.id)),
      ))
        for (let local116 of local115.endpoints) {
          let local117 = local97.get(local116.ref?.entityId);
          if (!local117) continue;
          let local118 =
            local91.entities.find(
              (arg96) =>
                arg96.id ===
                (arg83
                  ? local93.find(
                      (arg97) => local97.get(arg97.id)?.out.id === local115.id,
                    )?.id
                  : local115.id),
            )?.endpoints?.[local115.endpoints.indexOf(local116)] || local116;
          if (local117.baked) {
            let local119 = dimensionGeometry_e(
              local118,
              local91,
            ).point.applyMatrix4(arg82);
            local116.ref = {
              entityId: local117.out.id,
              local: local119
                .applyMatrix4(
                  modelTransforms_buildEntityTransformMatrix(
                    local117.out,
                    arg92,
                  ).invert(),
                )
                .toArray(),
            };
          } else
            ((local116.ref.entityId = local117.out.id),
              local117.reversed &&
                (local116.ref.local &&
                  (local116.ref.local[2] = 1 - local116.ref.local[2]),
                local116.ref.end !== void 0 &&
                  (local116.ref.end = 1 - local116.ref.end)));
        }
    }),
    arg80.doc.select(local95.map((arg98) => arg98.id)),
    local95
  );
}
import * as THREE_6 from "three";
function fn11(arg99, arg100) {
  return arg99.type === "face"
    ? polygonExtrusion_buildExtrusionSegments(arg99)
    : arg99.type === "line"
      ? [
          {
            id: "0",
            a: [0, 0, 0],
            b: arg99.end,
          },
        ]
      : arg99.type === "curve"
        ? arg99.points.slice(1).map((arg101, arg102) => ({
            id: String(arg102),
            a: arg99.points[arg102],
            b: arg101,
          }))
        : [];
}
function fn12(arg103, arg104, arg105, arg106 = 10) {
  let local120 = arg103.doc.state,
    local121 = arg103.viewport.hit(arg104, arg105),
    local122 = arg103.viewport.ray.ray,
    local123 = null;
  for (let local124 of local120.entities) {
    if (
      local124.hidden ||
      local124.locked ||
      (arg103.editingGroup && local124.groupId !== arg103.editingGroup)
    )
      continue;
    let local125 = fn11(local124, local120);
    if (!local125.length) continue;
    let local126 = modelTransforms_buildEntityTransformMatrix(
      local124,
      local120,
    );
    for (let local127 of local125) {
      let local128 = new THREE_6.Vector3(...local127.a).applyMatrix4(local126),
        local129 = new THREE_6.Vector3(...local127.b).applyMatrix4(local126),
        local130 = arg103.viewport.project(local128),
        local131 = arg103.viewport.project(local129),
        local132 = local131.x - local130.x,
        local133 = local131.y - local130.y,
        local134 = Math.max(
          0,
          Math.min(
            1,
            ((arg104 - local130.x) * local132 +
              (arg105 - local130.y) * local133) /
              (local132 * local132 + local133 * local133 || 1),
          ),
        ),
        local135 = Math.hypot(
          arg104 - local130.x - local132 * local134,
          arg105 - local130.y - local133 * local134,
        ),
        local136 = local128.clone().lerp(local129, local134);
      if (
        local135 > arg106 ||
        local136.clone().project(arg103.viewport.camera).z > 1
      )
        continue;
      let local137 = arg103.viewport.project(local136);
      arg103.viewport.setRay(local137.x, local137.y);
      let local138 = arg103.viewport.hit(local137.x, local137.y);
      (local138 &&
        local138.distance +
          Math.max(
            0.1,
            local136.distanceTo(arg103.viewport.camera.position) * 0.00001,
          ) <
          arg103.viewport.ray.ray.origin.distanceTo(local136)) ||
        ((!local123 || local135 < local123.distance) &&
          (local123 = {
            entity: local124,
            edge: local127,
            a: local128,
            b: local129,
            point: local136,
            distance: local135,
          }));
    }
  }
  return (arg103.viewport.setRay(arg104, arg105), local123);
}
var fn13 = (arg107, arg108) => arg107.distanceToSquared(arg108) < 1e-7;
function fn14(arg109, arg110) {
  let local139 = new Set(),
    local140 = new Map();
  for (let local141 of arg110)
    (local140.has(local141.entity.id) ||
      local140.set(local141.entity.id, {
        ...local141,
        edgeIds: new Set(),
      }),
      local140.get(local141.entity.id).edgeIds.add(local141.edge.id));
  for (let local142 of local140.values()) {
    let local143 = arg109.entities.find(
      (arg111) => arg111.id === local142.entity.id,
    );
    if (
      !local143 ||
      local143.locked ||
      local143.hidden ||
      local139.has(local143.id)
    )
      continue;
    if (local143.groupId && !local142.editingGroup) {
      for (let local148 of arg109.entities)
        local148.groupId === local143.groupId &&
          !local148.locked &&
          local139.add(local148.id);
      continue;
    }
    if (local143.type === "component" || local143.type === "guide") {
      local139.add(local143.id);
      continue;
    }
    if (local143.type === "line") {
      local139.add(local143.id);
      continue;
    }
    if (local143.type === "curve") {
      let local149 = [],
        local150 = [local143.points[0]];
      for (let local151 = 0; local151 < local143.points.length - 1; local151++)
        local142.edgeIds.has(String(local151))
          ? (local150.length >= 2 && local149.push(local150),
            (local150 = [local143.points[local151 + 1]]))
          : local150.push(local143.points[local151 + 1]);
      (local150.length >= 2 && local149.push(local150),
        local139.add(local143.id));
      for (let local152 of local149)
        arg109.entities.push(
          geometryCore_Wb("curve", {
            ...structuredClone(local143),
            id: crypto.randomUUID(),
            points: local152,
          }),
        );
      continue;
    }
    if (local143.type !== "face") continue;
    let local144 = modelTransforms_buildEntityTransformMatrix(local143, arg109),
      fn64 = (arg112) => new THREE_6.Vector3(...arg112).applyMatrix4(local144),
      local145 = polygonExtrusion_buildExtrusionSegments(local143).filter(
        (arg113) => local142.edgeIds.has(arg113.id),
      ),
      local146 = local145[0];
    if (!local146) continue;
    let local147 = false;
    for (let local153 of arg109.entities.filter(
      (arg114) =>
        arg114.type === "face" &&
        Math.abs(arg114.depth) < 1e-8 &&
        !arg114.locked &&
        !arg114.hidden &&
        arg114.groupId === local143.groupId &&
        !local139.has(arg114.id),
    )) {
      let local154 = modelTransforms_buildEntityTransformMatrix(
        local153,
        arg109,
      );
      for (
        let local155 = 0;
        local155 < (local153.holes || []).length;
        local155++
      ) {
        let local156 = local153.holes[local155].map((arg115) =>
            new THREE_6.Vector3(...arg115, 0).applyMatrix4(local154),
          ),
          local157 = arg109.entities.find(
            (arg116) =>
              arg116.id !== local153.id &&
              arg116.type === "face" &&
              !arg116.locked &&
              !arg116.hidden &&
              arg116.groupId === local143.groupId &&
              Math.abs(arg116.depth) < 1e-8 &&
              arg116.polygon.length === local156.length &&
              arg116.polygon.every((arg117) =>
                local156.some((arg118) =>
                  fn13(
                    arg118,
                    new THREE_6.Vector3(...arg117, 0).applyMatrix4(
                      modelTransforms_buildEntityTransformMatrix(
                        arg116,
                        arg109,
                      ),
                    ),
                  ),
                ),
              ),
          );
        if (!local157 || ![local157.id, local153.id].includes(local143.id))
          continue;
        let local158 = fn64(local146.a),
          local159 = fn64(local146.b);
        if (
          !local156.some(
            (arg119, arg120) =>
              (fn13(arg119, local158) &&
                fn13(local156[(arg120 + 1) % local156.length], local159)) ||
              (fn13(arg119, local159) &&
                fn13(local156[(arg120 + 1) % local156.length], local158)),
          )
        )
          continue;
        let local160 = local154.clone().invert(),
          local161 = (local157.holes || []).map((arg121) =>
            arg121.map((arg122) => {
              let local162 = new THREE_6.Vector3(...arg122, 0)
                .applyMatrix4(
                  modelTransforms_buildEntityTransformMatrix(local157, arg109),
                )
                .applyMatrix4(local160);
              return [local162.x, local162.y];
            }),
          );
        (local153.holes.splice(local155, 1, ...local161),
          local139.add(local157.id),
          (local147 = true));
        break;
      }
      if (local147) break;
    }
    if (!local147) {
      if ((local139.add(local143.id), Math.abs(local143.depth) > 1e-8)) {
        for (let local163 of polygonExtrusion_buildOpenShellFaces(
          local143,
          arg109,
        ))
          local145.some((arg123) => arg123.surfaces.includes(local163.id)) ||
            arg109.entities.push(local163.entity);
      } else {
        for (let local164 of polygonExtrusion_buildExtrusionSegments(local143))
          if (!local142.edgeIds.has(local164.id)) {
            let local165 = fn64(local164.a),
              local166 = fn64(local164.b);
            arg109.entities.push(
              geometryCore_Wb("line", {
                name: "保留轮廓边",
                position: local165.toArray(),
                end: local166.sub(local165).toArray(),
                groupId: local143.groupId,
                color: local143.color,
              }),
            );
          }
      }
    }
  }
  return (
    geometryCore_fb(arg109, local139),
    (arg109.entities = arg109.entities.filter(
      (arg124) =>
        !local139.has(arg124.id) &&
        !(
          arg124.type === "dimension" &&
          arg124.endpoints.some((arg125) => local139.has(arg125.ref?.entityId))
        ),
    )),
    local139
  );
}
import * as THREE_7 from "three";
var value1 = 14,
  value2 = 12,
  value3 = 18,
  value4 = 0.0001,
  value5 = new WeakMap(),
  fn15 = (arg126, arg127, arg128) =>
    arg127
      .clone()
      .sub(arg126)
      .addScaledVector(arg128, -arg127.clone().sub(arg126).dot(arg128))
      .length() <= value4;
function fn16(arg129, arg130 = null, arg131 = null) {
  let local167 = arg129.viewport,
    { x: local168, y: local169 } = arg129.input.pointer,
    local170 =
      arg129.input.axis &&
      new THREE_7.Vector3(...arg129.input.axis).normalize(),
    local171 = local167.hit(local168, local169),
    local172 = local171?.object.userData.entityId,
    local173 = new Map(
      arg129.doc.state.entities.map((arg132) => [arg132.id, arg132]),
    ),
    local174 = local173.get(local172),
    fn65 = (arg133) =>
      arg133 &&
      !arg133.hidden &&
      (!arg129.editingGroup || arg133.groupId === arg129.editingGroup) &&
      (!arg129.editingBoardId || arg133.id === arg129.editingBoardId),
    local175 = [],
    local176 = fn12(arg129, local168, local169, value2);
  local176 &&
    fn65(local176.entity) &&
    local175.push({
      a: local176.a,
      b: local176.b,
      id: local176.entity.id,
      semantic: true,
    });
  let local177 = [
      ...local167.camera.position.toArray(),
      ...local167.camera.quaternion.toArray(),
      local167.camera.zoom,
      local167.camera.projectionMatrix.elements.join(","),
    ].join(","),
    local178 = [...(local167.objects || [])].filter(([arg134, arg135]) => {
      let local183 = local173.get(arg134);
      if (!arg135.visible || !fn65(local183)) return false;
      if (arg134 === local172) return true;
      let local184 = arg135.matrixWorld.elements.join(","),
        local185 = value5.get(arg135);
      if (
        ((!local185 ||
          local185.key !== local184 ||
          local185.state !== arg129.doc.state) &&
          ((local185 = {
            key: local184,
            state: arg129.doc.state,
            box: new THREE_7.Box3().setFromObject(arg135),
          }),
          value5.set(arg135, local185)),
        local185.cameraKey !== local177)
      ) {
        let local186 = local185.box,
          local187 = 1 / 0,
          local188 = 1 / 0,
          local189 = -1 / 0,
          local190 = -1 / 0,
          local191 = false;
        if (!local186.isEmpty()) {
          for (let local192 of [local186.min.x, local186.max.x])
            for (let local193 of [local186.min.y, local186.max.y])
              for (let local194 of [local186.min.z, local186.max.z]) {
                let local195 = local167.project(
                  new THREE_7.Vector3(local192, local193, local194),
                );
                ((local191 ||= local195.z > -1 && local195.z < 1),
                  (local187 = Math.min(local187, local195.x)),
                  (local189 = Math.max(local189, local195.x)),
                  (local188 = Math.min(local188, local195.y)),
                  (local190 = Math.max(local190, local195.y)));
              }
        }
        Object.assign(local185, {
          cameraKey: local177,
          minX: local187,
          minY: local188,
          maxX: local189,
          maxY: local190,
          visible: local191,
        });
      }
      return (
        local185.visible &&
        local168 >= local185.minX - value2 &&
        local168 <= local185.maxX + value2 &&
        local169 >= local185.minY - value2 &&
        local169 <= local185.maxY + value2
      );
    });
  for (let [local196, local197] of local178)
    local197?.traverse((arg136) => {
      if (
        !arg136.visible ||
        (!arg136.userData.displayEdge && !arg136.userData.silhouette)
      )
        return;
      arg136.parent.updateMatrixWorld(true);
      let local198 = arg136.userData.silhouette
        ? arg136.positions
        : arg136.geometry.getAttribute("instanceStart")?.data.array;
      if (!local198) return;
      let local199 = arg136.userData.silhouette
        ? arg136.segmentCount
        : arg136.geometry.instanceCount;
      for (let local200 = 0; local200 < local199; local200++) {
        let local201 = local200 * 6,
          local202 = new THREE_7.Vector3(
            ...local198.slice(local201, local201 + 3),
          ).applyMatrix4(arg136.parent.matrixWorld),
          local203 = new THREE_7.Vector3(
            ...local198.slice(local201 + 3, local201 + 6),
          ).applyMatrix4(arg136.parent.matrixWorld);
        local175.push({
          a: local202,
          b: local203,
          id: local196,
        });
      }
    });
  let fn66 = (arg137, arg138, arg139) => {
      let local204 = local167.project(arg137),
        local205 = local167.hit(local204.x, local204.y),
        local206 = arg137.distanceTo(local167.camera.position);
      if (!local205) return true;
      let local207 =
        local206 - local205.point.distanceTo(local167.camera.position);
      if (local207 <= Math.max(0.1, local206 * 0.00001)) return true;
      let local208 = local173.get(arg138),
        local209 = arg129.doc.state.definitions?.[local208?.componentId],
        local210 = local209?.bounds || local209?.meshData?.bounds;
      return (
        arg139 === "datum" &&
        local205.object?.userData.entityId === arg138 &&
        local210 &&
        local207 <=
          Math.min(
            local210.max[0] - local210.min[0],
            local210.max[1] - local210.min[1],
          ) *
            0.2
      );
    },
    local179 = null,
    fn67 = (arg140, arg141, arg142, arg143, arg144, arg145) => {
      if (
        arg144 >
          (arg142 === "轴与边交点" && !local170
            ? 5
            : arg141 === "edge"
              ? value2
              : arg141 === "datum"
                ? 8
                : value1) ||
        (local179 &&
          (arg145 > local179.rank ||
            (arg145 === local179.rank && arg144 > local179.pixels + 0.25)))
      )
        return;
      let local211 = local167.project(arg140);
      if (
        local211.z <= -1 ||
        local211.z >= 1 ||
        (local170 && arg130 && !fn15(arg130, arg140, local170)) ||
        !fn66(arg140, arg143, arg141)
      )
        return;
      let local212 = arg140.distanceTo(local167.camera.position);
      (!local179 ||
        arg145 < local179.rank ||
        (arg145 === local179.rank &&
          (arg144 < local179.pixels - 0.25 ||
            (Math.abs(arg144 - local179.pixels) <= 0.25 &&
              local212 < local179.depth)))) &&
        (local179 = {
          point: arg140.clone(),
          kind: arg141,
          label: arg142,
          id: arg143,
          marker: true,
          pixels: arg144,
          rank: arg145,
          depth: local212,
        });
    };
  for (let [local213] of local178) {
    let local214 = local173.get(local213),
      local215 = arg129.doc.state.definitions?.[local214.componentId];
    if (!(local215?.kind !== "profile" || !Number.isFinite(local214.length))) {
      for (let local216 of [0, 1])
        for (let local217 of geometryCore_P(local214, local215, local216)) {
          let local218 = local167.project(local217);
          fn67(
            local217,
            "datum",
            "型材外包控制角（名义尺寸）",
            local213,
            Math.hypot(local218.x - local168, local218.y - local169),
            -1,
          );
        }
    }
  }
  for (let local219 of local175) {
    let local220 = local167.project(local219.a),
      local221 = local167.project(local219.b),
      local222 = local221.x - local220.x,
      local223 = local221.y - local220.y,
      local224 = local222 * local222 + local223 * local223;
    if (local224 < 1e-8) continue;
    let local225 = Math.max(
      0,
      Math.min(
        1,
        ((local168 - local220.x) * local222 +
          (local169 - local220.y) * local223) /
          local224,
      ),
    );
    if (
      Math.hypot(
        local168 - local220.x - local225 * local222,
        local169 - local220.y - local225 * local223,
      ) > value1
    )
      continue;
    local167.setRay(local168, local169);
    let local226 = new THREE_7.Vector3();
    if (
      (local167.ray.ray.distanceSqToSegment(
        local219.a,
        local219.b,
        new THREE_7.Vector3(),
        local226,
      ),
      arg130)
    )
      for (let local228 of local170
        ? [local170]
        : [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1],
          ].map((arg146) => new THREE_7.Vector3(...arg146))) {
        let local229 = local219.b.clone().sub(local219.a),
          local230 = local219.a.clone().sub(arg130),
          local231 = local229.dot(local228),
          local232 = local229.lengthSq() - local231 * local231;
        if (local232 > 1e-10) {
          let local233 =
            (local231 * local230.dot(local228) - local230.dot(local229)) /
            local232;
          if (local233 >= -1e-8 && local233 <= 1 + 1e-8) {
            let local234 = local219.a
                .clone()
                .addScaledVector(local229, local233),
              local235 = local167.project(local234);
            fn15(arg130, local234, local228) &&
              fn67(
                local234,
                "edge",
                "轴与边交点",
                local219.id,
                Math.hypot(local235.x - local168, local235.y - local169),
                local170 ? 0 : 0.5,
              );
          }
        } else {
          if (fn15(arg130, local219.a, local228)) {
            let local236 = local167.project(local226);
            fn67(
              local226,
              "edge",
              "边上",
              local219.id,
              Math.hypot(local236.x - local168, local236.y - local169),
              local170 ? 0 : 1,
            );
          }
        }
      }
    if (local170 && arg130) continue;
    if (local219.semantic)
      for (let [local237, local238, local239] of [
        [local219.a, "endpoint", "端点"],
        [local219.b, "endpoint", "端点"],
        [local219.a.clone().lerp(local219.b, 0.5), "midpoint", "中点"],
      ]) {
        let local240 = local167.project(local237);
        fn67(
          local237,
          local238,
          local239,
          local219.id,
          Math.hypot(local240.x - local168, local240.y - local169),
          0,
        );
      }
    let local227 = local167.project(local226);
    fn67(
      local226,
      "edge",
      "边上",
      local219.id,
      Math.hypot(local227.x - local168, local227.y - local169),
      1,
    );
  }
  if (
    arg131 &&
    ["endpoint", "midpoint", "datum"].includes(arg131.kind) &&
    fn65(local173.get(arg131.id)) &&
    (!local170 || !arg130 || fn15(arg130, arg131.point, local170)) &&
    (!local179 || local179.rank >= arg131.rank)
  ) {
    let local241 = local167.project(arg131.point),
      local242 = Math.hypot(local241.x - local168, local241.y - local169);
    if (
      local242 <= value3 &&
      local241.z > -1 &&
      local241.z < 1 &&
      (!local179 ||
        local179.rank > arg131.rank ||
        local179.pixels + 2 >= local242) &&
      fn66(arg131.point, arg131.id, arg131.kind)
    )
      return arg131;
  }
  if (local179) return local179;
  if (!fn65(local174) || !local171?.face) return null;
  if (!local170 || !arg130)
    return {
      point: local171.point.clone(),
      kind: "face",
      label: "面上",
      id: local172,
      normal: local171.face.normal?.clone(),
      marker: true,
    };
  let local180 = new THREE_7.Raycaster(),
    local181 = null;
  for (let local243 of [1, -1]) {
    local180.ray.set(arg130, local170.clone().multiplyScalar(local243));
    let local244 = local180.intersectObject(local171.object, false)[0];
    local244 &&
      (!local181 ||
        local244.point.distanceTo(arg130) < local181.distanceTo(arg130)) &&
      (local181 = local244.point);
  }
  if (!local181) return null;
  let local182 = local167.project(local181);
  return Math.hypot(local182.x - local168, local182.y - local169) <= value1
    ? {
        point: local181,
        kind: "face",
        label: "轴与面交点",
        id: local172,
        marker: true,
      }
    : null;
}
function fn17(arg147, arg148) {
  if (arg148.clone().sub(arg147).lengthSq() < 1e-12) return 555907;
  for (let local245 = 0; local245 < 3; local245++) {
    let local246 = new THREE_7.Vector3().setComponent(local245, 1);
    if (fn15(arg147, arg148, local246))
      return [13974068, 2528074, 3235560][local245];
  }
  return 555907;
}
var fn18 = (arg149) => new THREE_4.Vector3(...arg149);
function fn19(arg150) {
  let local247 = [],
    local248 = false,
    local249 = {
      hint: "点击或按住拖扫擦边；组件/组外按整体擦除；Esc取消本次拖扫",
      down() {
        ((local248 = true), (local247 = []), fn68());
      },
      move(arg151, arg152) {
        local248 && arg152.buttons & 1 && fn68();
      },
      up() {
        local248 &&
          (fn68(),
          (local248 = false),
          local247.length &&
            arg150.doc.transact("擦除图元/边", (arg153) =>
              fn14(arg153, local247),
            ),
          (local247 = []),
          arg150.viewport.clearPreview());
      },
      cancel() {
        ((local248 = false), (local247 = []), arg150.viewport.clearPreview());
      },
    };
  function fn68() {
    let { x: local250, y: local251 } = arg150.input.pointer,
      local252 = fn12(arg150, local250, local251);
    if (!local252) {
      let local253 = arg150.viewport.hit(local250, local251),
        local254 = arg150.doc.state.entities.find(
          (arg154) => arg154.id === local253?.object.userData.entityId,
        );
      local254 &&
        !local254.locked &&
        !local254.hidden &&
        ["component", "guide"].includes(local254.type) &&
        (local252 = {
          entity: local254,
          edge: {
            id: "whole",
          },
        });
    }
    !local252 ||
      local247.some(
        (arg155) =>
          arg155.entity.id === local252.entity.id &&
          arg155.edge.id === local252.edge.id,
      ) ||
      (local247.push({
        ...local252,
        editingGroup: arg150.editingGroup,
      }),
      local252.a && arg150.viewport.previewLine(local252.a, local252.b));
  }
  return local249;
}
function fn20(arg156) {
  let local255 = [],
    local256 = null,
    local257 = [],
    local258 = null,
    local259 = null,
    local260 = new THREE_4.Quaternion(),
    local261 = [1, 1, 1],
    local262 = false,
    local263 = false,
    local264 = false,
    local265 = {
      base: null,
      exclude: [],
      get inferenceAxis() {
        return local258?.axis !== null && local258
          ? new THREE_4.Vector3()
              .setComponent(local258.axis, 1)
              .applyQuaternion(local260)
              .toArray()
          : null;
      },
      hint: "选择对象→点击包围框角点/轴柄→拖动或输入倍率；Shift等比，Ctrl以中心缩放",
      start() {
        if (
          ((local255 = arg156.doc.state.entities
            .filter(
              (arg157) =>
                arg156.doc.selection.has(arg157.id) &&
                !arg157.hidden &&
                !arg157.locked,
            )
            .map((arg158) => structuredClone(arg158))),
          !local255.length)
        )
          throw Error("请先选择需要缩放的对象");
        if (
          local255.some(
            (arg159) =>
              arg156.doc.state.definitions[arg159.componentId]?.pegboard,
          )
        )
          throw Error("洞洞板请修改宽、高、厚度等参数，不支持直接缩放");
        let local266 =
          local255.length === 1 &&
          arg156.doc.state.definitions[local255[0].componentId]?.kind ===
            "profile";
        if (((local256 = new THREE_4.Box3()), local266)) {
          local260 = new THREE_4.Quaternion(...local255[0].quaternion);
          let local267 = local255[0],
            local268 = fn18(local267.position),
            local269 = fn18([0, 0, local267.length])
              .applyQuaternion(local260)
              .add(local268);
          local257 = [
            {
              point: local268,
              opposite: local269,
              axis: 2,
            },
            {
              point: local269,
              opposite: local268,
              axis: 2,
            },
          ];
        } else {
          for (let local271 of local255)
            local256.expandByObject(arg156.viewport.objects.get(local271.id));
          let local270 = local256.getCenter(new THREE_4.Vector3());
          for (let local272 of [local256.min.x, local256.max.x])
            for (let local273 of [local256.min.y, local256.max.y])
              for (let local274 of [local256.min.z, local256.max.z])
                local257.push({
                  point: fn18([local272, local273, local274]),
                  opposite: local256.min
                    .clone()
                    .add(local256.max)
                    .sub(fn18([local272, local273, local274])),
                  axis: null,
                });
          for (let local275 = 0; local275 < 3; local275++)
            for (let local276 of [
              local256.min.getComponent(local275),
              local256.max.getComponent(local275),
            ]) {
              let local277 = local270.clone().setComponent(local275, local276),
                local278 = local270
                  .clone()
                  .setComponent(
                    local275,
                    local256.min.getComponent(local275) +
                      local256.max.getComponent(local275) -
                      local276,
                  );
              local277.distanceTo(local278) > 0.001 &&
                local257.push({
                  point: local277,
                  opposite: local278,
                  axis: local275,
                });
            }
        }
        fn69();
      },
      up(arg160, arg161) {
        if (arg160.invalidConstraint) throw Error(arg160.label);
        if (!local258) {
          let { x: local279, y: local280 } = arg156.input.pointer;
          if (
            ((local258 = local257
              .map((arg162) => ({
                ...arg162,
                distance: Math.hypot(
                  arg156.viewport.project(arg162.point).x - local279,
                  arg156.viewport.project(arg162.point).y - local280,
                ),
              }))
              .sort((arg163, arg164) => arg163.distance - arg164.distance)[0]),
            local258.distance > 18)
          )
            throw ((local258 = null), Error("请点击可见的绿色缩放柄"));
          ((local259 = arg161.ctrlKey
            ? local258.point.clone().add(local258.opposite).multiplyScalar(0.5)
            : local258.opposite.clone()),
            (local265.base = local258.point.clone()),
            local258.axis === null &&
              (local265.plane =
                new THREE_4.Plane().setFromNormalAndCoplanarPoint(
                  arg156.viewport.camera.getWorldDirection(
                    new THREE_4.Vector3(),
                  ),
                  local258.point,
                )),
            (local265.exclude = local255.map((arg165) => arg165.id)));
          return;
        }
        return fn71(local261);
      },
      move(arg166, arg167) {
        if (!local258) return;
        local259 = arg167.ctrlKey
          ? local258.point.clone().add(local258.opposite).multiplyScalar(0.5)
          : local258.opposite.clone();
        let local281 = local260.clone().invert(),
          local282 = local258.point
            .clone()
            .sub(local259)
            .applyQuaternion(local281),
          local283 = arg166.point
            .clone()
            .sub(local259)
            .applyQuaternion(local281);
        if (local258.axis === null || arg167.shiftKey) {
          let local284 = local283.dot(local282) / local282.lengthSq();
          local261 = [local284, local284, local284];
        } else
          ((local261 = [1, 1, 1]),
            (local261[local258.axis] =
              local283.getComponent(local258.axis) /
              local282.getComponent(local258.axis)));
        fn70(local261);
      },
      value(arg168) {
        if (!local258) throw Error("请先点击缩放柄");
        let local285 = arg168.split(/[,，]/).map(Number);
        if (
          local285.some(
            (arg169) => !Number.isFinite(arg169) || Math.abs(arg169) < 0.000001,
          ) ||
          ![1, 3].includes(local285.length)
        )
          throw Error("请输入非零倍率或X,Y,Z倍率");
        return (
          (local261 =
            local285.length === 3
              ? local285
              : local258.axis === null
                ? [local285[0], local285[0], local285[0]]
                : [1, 1, 1].map((arg170, arg171) =>
                    arg171 === local258.axis ? local285[0] : arg170,
                  )),
          fn71(local261)
        );
      },
      cancel() {
        ((local264 = true),
          arg156.viewport.clearPreview(),
          arg156.viewport.sync());
      },
    };
  function fn69() {
    arg156.viewport.clearPreview();
    for (let local286 of local257) {
      let local287 =
          arg156.viewport.camera.position.distanceTo(local286.point) * 0.006,
        local288 = new THREE_4.Mesh(
          new THREE_4.BoxGeometry(local287, local287, local287),
          new THREE_4.MeshBasicMaterial({
            color: 4438107,
            depthTest: false,
          }),
        );
      (local288.position.copy(local286.point),
        (local288.renderOrder = 99),
        arg156.viewport.preview.add(local288));
    }
  }
  function fn70(arg172) {
    try {
      if (
        arg172.some(
          (arg173) => !Number.isFinite(arg173) || Math.abs(arg173) < 0.000001,
        )
      )
        throw Error("倍率不能为零");
      let local289 = modelTransforms_buildPointScaleMatrix(
        local259,
        arg172,
        local260,
      );
      arg156.viewport.clearPreview();
      for (let local290 of local255) {
        let local291;
        if (
          arg156.doc.state.definitions[local290.componentId]?.kind === "profile"
        ) {
          if (arg172[0] !== 1 || arg172[1] !== 1 || arg172[2] <= 0)
            throw Error("标准型材仅支持正向长度缩放");
          local291 = arg156.viewport.geometry.create(
            {
              ...local290,
              position: fn18(local290.position)
                .applyMatrix4(local289)
                .toArray(),
              length: local290.length * arg172[2],
            },
            arg156.doc.state,
          );
        } else
          ((local291 = arg156.viewport.geometry.create(
            local290,
            arg156.doc.state,
          )),
            local291.updateMatrix(),
            local291.matrix.premultiply(local289),
            (local291.matrixAutoUpdate = false));
        ((local291.userData.sharedGeometry = local290.type === "component"),
          local291.traverse((arg174) => {
            arg174.material &&
              ((arg174.material.transparent = true),
              (arg174.material.opacity = 0.65),
              (arg174.material.depthWrite = false));
          }),
          arg156.viewport.preview.add(local291),
          (arg156.viewport.objects.get(local290.id).visible = false));
      }
      arg156.ui.setMeasure(arg172.map((arg175) => arg175.toFixed(3)).join(","));
    } catch (local292) {
      arg156.viewport.clearPreview();
      for (let local293 of local255)
        arg156.viewport.objects.get(local293.id).visible = true;
      arg156.ui.message(local292.message, true);
    }
  }
  async function fn71(arg176) {
    if (!local263) {
      local263 = true;
      try {
        (await fn10(
          arg156,
          local255.map((arg177) => arg177.id),
          modelTransforms_buildPointScaleMatrix(local259, arg176, local260),
          {
            label: "缩放对象",
            guard: () => !local264,
          },
        ),
          arg156.viewport.clearPreview(),
          (local258 = null),
          (local265.base = null),
          arg156.input.activate("scale"));
      } finally {
        local263 = false;
      }
    }
  }
  return local265;
}
function fn21(arg178) {
  let local294 = [],
    local295 = null,
    local296 = 0,
    local297 = false,
    local298 = false,
    local299 = {
      hint: "选择对象→点击镜像平面；右/左/上箭头选X/Y/Z，Tab换轴，Ctrl单击复制；可输入X/Y/Z",
      start() {
        if (
          ((local294 = arg178.doc.state.entities
            .filter(
              (arg179) =>
                arg178.doc.selection.has(arg179.id) &&
                !arg179.locked &&
                !arg179.hidden,
            )
            .map((arg180) => arg180.id)),
          !local294.length)
        )
          throw Error("请先选择要翻转的对象");
        let local300 = new THREE_4.Box3();
        for (let local301 of local294)
          local300.expandByObject(arg178.viewport.objects.get(local301));
        ((local295 = local300.getCenter(new THREE_4.Vector3())), fn72());
      },
      up(arg181, arg182) {
        return fn73(arg182.ctrlKey);
      },
      key(arg183) {
        let local302 = {
          ArrowRight: 0,
          ArrowLeft: 1,
          ArrowUp: 2,
        };
        return arg183.key === "Tab" || arg183.key in local302
          ? (arg183.preventDefault(),
            (local296 = local302[arg183.key] ?? (local296 + 1) % 3),
            fn72(),
            true)
          : false;
      },
      value(arg184) {
        let local303 = ["x", "y", "z"].indexOf(arg184.toLowerCase().trim());
        if (local303 < 0) throw Error("请输入X、Y或Z");
        return ((local296 = local303), fn73(false));
      },
      cancel() {
        arg178.viewport.clearPreview();
      },
    };
  function fn72() {
    let local304 = fn18([0, 0, 0]).setComponent(local296, 1),
      local305 = new THREE_4.Mesh(
        new THREE_4.PlaneGeometry(250, 250),
        new THREE_4.MeshBasicMaterial({
          color: [14245459, 5092717, 5541344][local296],
          opacity: 0.24,
          transparent: true,
          side: THREE_4.DoubleSide,
          depthWrite: false,
        }),
      );
    (local305.quaternion.setFromUnitVectors(fn18([0, 0, 1]), local304),
      local305.position.copy(local295),
      arg178.viewport.clearPreview(),
      arg178.viewport.preview.add(local305));
  }
  async function fn73(arg185) {
    if (!local298) {
      local298 = true;
      try {
        let local306 = [1, 1, 1];
        ((local306[local296] = -1),
          await fn10(
            arg178,
            local294,
            modelTransforms_buildPointScaleMatrix(local295, local306),
            {
              copy: arg185,
              label: arg185 ? "镜像复制" : "翻转对象",
            },
          ),
          arg178.viewport.clearPreview(),
          arg178.input.activate("flip"));
      } finally {
        local298 = false;
      }
    }
  }
  return local299;
}
function fn22(arg186) {
  let local307 = null,
    local308 = null,
    local309 = "measure",
    local310 = null,
    local311 = null,
    local312 = {
      measure: "测距",
      point: "参考点",
      line: "平行参考线",
    },
    fn74 = (arg187 = false) => {
      ((local307 = local308 = local310 = local311 = null),
        (local313.base = local313.plane = null),
        (local313.faceSnap = null),
        arg186.viewport.clearPreview(),
        arg187 || arg186.viewport.dimensions?.setTapePreview(null),
        arg186.input.clearAxis());
    },
    fn75 = (arg188) => {
      if (arg188.invalidConstraint) throw Error(arg188.label);
      if (local309 !== "line" || !local307) return arg188.point.clone();
      if (!local310 || !local313.plane)
        throw Error("请选择真实有限边作为参考线");
      let local314 = arg188.point.clone().sub(local307),
        local315 = local314.addScaledVector(local310, -local314.dot(local310));
      if (arg186.input.axis) {
        let local316 = new THREE_4.Vector3(...arg186.input.axis).normalize();
        if (
          local315
            .clone()
            .addScaledVector(local316, -local315.dot(local316))
            .length() > 0.0001
        )
          throw Error("锁定轴与参考边垂直偏移冲突");
      }
      return local307.clone().add(local315);
    },
    fn76 = (arg189) =>
      arg189 ? (arg189[0] ? "红轴 X" : arg189[1] ? "绿轴 Y" : "蓝轴 Z") : "",
    fn77 = (arg190) => {
      if (!local307 || !arg186.input.axis || !arg190) return arg190;
      let local317 = new THREE_4.Vector3(...arg186.input.axis).normalize();
      return local307
        .clone()
        .addScaledVector(local317, arg190.clone().sub(local307).dot(local317));
    },
    fn78 = () => {
      if (
        !local307 ||
        !arg186.input.axis ||
        !arg186.viewport.setRay ||
        !arg186.input.pointer
      )
        return null;
      arg186.viewport.setRay(arg186.input.pointer.x, arg186.input.pointer.y);
      let local318 = arg186.viewport.ray.ray,
        local319 = new THREE_4.Vector3(...arg186.input.axis).normalize(),
        local320 = arg186.viewport.camera.getWorldDirection(
          new THREE_4.Vector3(),
        ),
        local321 = local320
          .clone()
          .addScaledVector(local319, -local320.dot(local319));
      if (local321.lengthSq() < 0.000001) return null;
      let local322 = local318.intersectPlane(
        new THREE_4.Plane().setFromNormalAndCoplanarPoint(
          local321.normalize(),
          local307,
        ),
        new THREE_4.Vector3(),
      );
      return local322 ? fn77(local322) : null;
    },
    fn79 = (arg191) => {
      if (local309 === "measure") {
        let local323 = arg191.validMeasureTarget ? arg191 : null;
        if (!local307) {
          local313.faceSnap = local323 || {
            point: arg191.point,
            label: "请选择可见的真实边或面",
            marker: false,
          };
          return;
        }
        let local324 = arg186.input.axis,
          local325 = local323 ? fn77(local323.point) : local324 ? fn78() : null,
          local326 = local324 ? fn76(local324) + "锁定" : "";
        ((local313.faceSnap = local325
          ? {
              point: local325,
              label:
                [local326, local323?.label].filter(Boolean).join(" · ") ||
                "测距终点",
              marker: true,
            }
          : {
              point: local307,
              label: "请选择可见的真实边或面",
              marker: false,
            }),
          (local308 = local325),
          arg186.viewport.dimensions?.setTapePreview({
            a: local307,
            b: local325 || local307,
            color: fn17(local307, local325 || local307),
            live: true,
          }),
          arg186.ui.setMeasure(
            local325 ? local307.distanceTo(local325).toFixed(3) : "",
          ));
        return;
      }
      if (local307)
        try {
          let local327 = fn75(arg191);
          ((local308 = local327),
            arg186.viewport.previewLine(local307, local327),
            arg186.ui.setMeasure(local307.distanceTo(local327).toFixed(3)),
            (local313.faceSnap = {
              point: local327,
              label:
                local309 === "line"
                  ? "垂直于参考边的偏移"
                  : arg191.label || "测量点",
              marker: true,
            }));
        } catch (local328) {
          ((local308 = null),
            arg186.viewport.clearPreview(),
            (local313.faceSnap = {
              point: local307,
              label: local328.message,
            }));
        }
    },
    local313 = {
      base: null,
      hint: "卷尺（草图大师风格）：点选起终点测距；→/←/↑ 或 X/Y/Z 锁轴投影；输数字回车打参考点；Tab 切参考线",
      get isMeasureMode() {
        return local309 === "measure";
      },
      resolvePoint() {
        let local329 = arg186.input.axis;
        local307 && local329 && (arg186.input.axis = null);
        let local330;
        try {
          local330 = fn16(arg186, local307, local311);
        } finally {
          local307 && local329 && (arg186.input.axis = local329);
        }
        if (((local311 = local330), local330)) {
          let local331 =
            local307 && local329 ? fn77(local330.point) : local330.point;
          return {
            ...local330,
            point: local331,
            validMeasureTarget: true,
          };
        }
        if (local307 && local329) {
          let local332 = fn78();
          if (local332)
            return {
              point: local332,
              kind: "axis",
              label: fn76(local329) + "锁定",
              marker: true,
              validMeasureTarget: true,
            };
        }
        return {
          point: local307?.clone() || new THREE_4.Vector3(),
          kind: "invalid",
          label: "请选择可见的真实边或面",
          marker: false,
        };
      },
      get measureStage() {
        return local307 ? "选择终点" : "选择起点";
      },
      key(arg192) {
        if (arg192.key === "Tab")
          return (
            arg192.preventDefault(),
            (local309 = ["measure", "point", "line"][
              (["measure", "point", "line"].indexOf(local309) + 1) % 3
            ]),
            fn74(),
            arg186.ui.message("卷尺：" + local312[local309] + "，请选择起点"),
            true
          );
        let local333 = {
          x: [1, 0, 0],
          y: [0, 1, 0],
          z: [0, 0, 1],
          arrowright: [1, 0, 0],
          arrowleft: [0, 1, 0],
          arrowup: [0, 0, 1],
          arrowdown: [0, 0, 1],
        }[arg192.key.toLowerCase()];
        return local333
          ? (arg192.preventDefault(),
            (arg186.input.axis =
              JSON.stringify(arg186.input.axis) === JSON.stringify(local333)
                ? null
                : local333),
            arg186.viewport.inference?.lock?.(arg186.input.axis),
            arg186.ui.message(
              arg186.input.axis
                ? "测距已锁定" + fn76(arg186.input.axis) + "（再按一次取消）"
                : "已取消方向锁定",
            ),
            fn79(local313.resolvePoint()),
            true)
          : false;
      },
      up(arg193) {
        if (local309 === "measure") {
          let local335 = arg193.validMeasureTarget ? arg193 : null;
          if (!local307) {
            if (!local335) throw Error("请选择可见的真实边或面");
            (arg186.ui.setMeasure(""),
              (local307 = local335.point.clone()),
              (local313.base = local307),
              arg186.viewport.dimensions?.setTapePreview({
                a: local307,
                b: local307,
                color: fn17(local307, local307),
                live: true,
              }),
              arg186.ui.message(
                "卷尺：测距，选择终点（→/←/↑ 或 X/Y/Z 锁轴投影）",
              ));
            return;
          }
          let local336 = local335
            ? fn77(local335.point)
            : arg186.input.axis
              ? fn78()
              : null;
          if (!local336) throw Error("请选择可见的真实边或面");
          if (local336.distanceTo(local307) < 0.00001)
            throw Error("终点必须与起点不同");
          fn80(local336);
          return;
        }
        if (arg193.invalidConstraint)
          throw ((local308 = null), Error(arg193.label));
        if (!local307) {
          if (
            ((local307 = arg193.point.clone()),
            (local313.base = local307),
            local309 === "line")
          ) {
            let local337 = fn12(
              arg186,
              arg186.input.pointer.x,
              arg186.input.pointer.y,
            );
            if (!local337)
              throw (fn74(), Error("请选择真实有限边作为平行参考线"));
            ((local307 = local337.point.clone()),
              (local313.base = local307),
              (local310 = local337.b.clone().sub(local337.a).normalize()));
            let local338 = arg186.input.axis
              ? new THREE_4.Vector3(...arg186.input.axis)
              : arg193.normal?.clone() ||
                arg186.viewport.camera.getWorldDirection(new THREE_4.Vector3());
            (local338.addScaledVector(local310, -local338.dot(local310)),
              local338.lengthSq() < 1e-8 &&
                ((local338 = new THREE_4.Vector3(0, 0, 1)),
                local338.addScaledVector(local310, -local338.dot(local310))),
              local338.lengthSq() < 1e-8 &&
                ((local338 = new THREE_4.Vector3(0, 1, 0)),
                local338.addScaledVector(local310, -local338.dot(local310))),
              (local313.plane =
                new THREE_4.Plane().setFromNormalAndCoplanarPoint(
                  local338.normalize(),
                  local307,
                )),
              arg186.input.clearAxis());
          }
          arg186.ui.message(
            "卷尺：" + local312[local309] + "，请选择终点或偏移",
          );
          return;
        }
        let local334 = fn75(arg193);
        if (local309 === "line" && local334.distanceTo(local307) < 0.00001)
          throw Error("请沿参考边的垂直方向指定偏移");
        fn80(local334);
      },
      move: fn79,
      value(arg194) {
        let local339 = Number(arg194);
        if (
          !local307 ||
          !Number.isFinite(local339) ||
          !local308 ||
          local308.distanceTo(local307) < 0.001
        )
          throw Error("请先选择起点并指示方向");
        let local340 = local307
          .clone()
          .addScaledVector(
            local308.clone().sub(local307).normalize(),
            local339,
          );
        if (local309 === "measure") {
          let local341 = geometryCore_Wb("guide", {
            name: "参考点",
            position: local340.toArray(),
            direction: null,
          });
          (arg186.doc.transact("创建参考点", (arg195) =>
            arg195.entities.push(local341),
          ),
            arg186.doc.select([local341.id]),
            arg186.ui.message("已在 " + local339 + " mm 处创建参考点"),
            fn74(true));
          return;
        }
        fn80(local340);
      },
      suspend() {
        local309 !== "measure" && arg186.viewport.clearPreview();
      },
      resume() {
        local307 && fn79(arg186.input.point());
      },
      cancel: () => fn74(),
      deactivate: () => fn74(),
    };
  function fn80(arg196) {
    if (local309 === "measure")
      (arg186.viewport.dimensions?.setTapePreview({
        a: local307.clone(),
        b: arg196.clone(),
        color: fn17(local307, arg196),
        live: false,
      }),
        arg186.ui.setMeasure(local307.distanceTo(arg196).toFixed(3)),
        arg186.ui.message(
          "测量距离：" + local307.distanceTo(arg196).toFixed(3) + " mm",
        ),
        fn74(true));
    else {
      let local342 = geometryCore_Wb("guide", {
        name: local309 === "point" ? "参考点" : "平行参考线",
        position: arg196.toArray(),
        direction: local309 === "point" ? null : local310.toArray(),
      });
      (arg186.doc.transact("创建" + local342.name, (arg197) =>
        arg197.entities.push(local342),
      ),
        arg186.doc.select([local342.id]),
        fn74());
    }
  }
  return local313;
}
function fn23(arg198) {
  let local343 = true;
  return {
    hint: "选择材质后可连续点击对象上色（Esc 退出）；Alt吸管取样，Tab切换面/整个对象",
    preferFace: true,
    key(arg199) {
      return arg199.key !== "Tab"
        ? false
        : (arg199.preventDefault(),
          (local343 = !local343),
          arg198.ui.message(
            local343 ? "应用到整个对象" : "应用到当前面/组件零件",
          ),
          true);
    },
    up(arg200, arg201) {
      let local344 = arg198.viewport.hit(
          arg198.input.pointer.x,
          arg198.input.pointer.y,
        ),
        local345 = arg198.doc.state.entities.find(
          (arg202) => arg202.id === local344?.object.userData.entityId,
        );
      if (
        !local345 ||
        local345.locked ||
        local345.hidden ||
        !local344.object.isMesh
      )
        throw Error("请选择未锁定的可见面");
      let local346 =
          local344.object.userData.surfaceId ||
          local344.object.userData.surfaceIds?.[local344.faceIndex],
        local347 = local344.object.userData.partIndex ?? 0;
      if (arg201.altKey) {
        let local352 = arg198.materials.idFor(
            local345,
            arg198.doc.state,
            local347,
            local346,
          ),
          local353 = arg198.doc.state.definitions[local345.componentId],
          local354 =
            local352 &&
            arg198.materials.get(local352, {
              ...arg198.doc.state,
              materials: {
                ...local353?.resources?.materials,
                ...arg198.doc.state.materials,
              },
            });
        if (local354)
          arg198.materials.list().some((arg203) => arg203.id === local352) ||
            (arg198.materials.pendingMaterial = local354);
        else {
          let local355 = local344.object.material;
          ((local352 = "sample-" + crypto.randomUUID()),
            (arg198.materials.pendingMaterial =
              materialAssets_normalizeMaterialDefinition({
                id: local352,
                name: "吸取的对象颜色",
                color: "#" + local355.color.getHexString(),
                opacity: local355.opacity,
                metalness: local355.metalness,
                roughness: local355.roughness,
              })));
        }
        (arg198.materials.select(local352),
          arg198.ui.message("已吸取：" + (local354?.name || "对象颜色")));
        return;
      }
      let local348 = arg198.materials.currentId;
      if (!local348) throw Error("请先在材质/贴图面板选择材质");
      let local349 = arg198.doc.state.definitions[local345.componentId],
        local350 = arg198.materials.get(local348).baseMaterialId || local348,
        local351 = local349?.meshData?.parts?.[local347];
      if (
        (local349?.doorSpec || local349?.drawerSpec) &&
        local351?.material === "acrylic"
      ) {
        arg198.materials.assign([local345.id], local348, local347);
        return;
      }
      if (
        (local350 === "acrylic-clear" ||
          local350 === "glass-clear" ||
          local350 === "acrylic-fluted-x" ||
          local350 === "acrylic-fluted-y") &&
        (local349?.doorSpec || local349?.drawerSpec)
      )
        throw Error("请选择门或抽屉的内嵌亚克力板");
      arg198.materials.assign(
        [local345.id],
        local348,
        local343 ? null : local345.type === "component" ? local347 : null,
        local343
          ? null
          : ["face", "panel"].includes(local345.type)
            ? local346
            : null,
      );
    },
    cancel() {},
  };
}
import * as THREE_8 from "three";
function fn24(arg204, arg205) {
  let local356 =
      arg205.type === "panel"
        ? [
            [
              [0, 0],
              [arg205.size[0], 0],
              [arg205.size[0], arg205.size[1]],
              [0, arg205.size[1]],
            ],
          ]
        : [arg205.polygon, ...(arg205.holes || [])],
    local357 = arg204,
    local358 = 0.00001;
  for (let local359 of local356)
    for (let local360 = 0; local360 < local359.length; local360++) {
      let local361 = local359[local360],
        local362 = local359[(local360 + 1) % local359.length],
        local363 = local362[0] - local361[0],
        local364 = local362[1] - local361[1],
        local365 = Math.max(
          0,
          Math.min(
            1,
            ((arg204[0] - local361[0]) * local363 +
              (arg204[1] - local361[1]) * local364) /
              (local363 * local363 + local364 * local364),
          ),
        ),
        local366 = [
          local361[0] + local365 * local363,
          local361[1] + local365 * local364,
        ],
        local367 = Math.hypot(arg204[0] - local366[0], arg204[1] - local366[1]);
      local367 < local358 && ((local358 = local367), (local357 = local366));
    }
  return local357;
}
function fn25(
  arg206,
  { boardId: arg207, ring: arg208, end: arg209, deltaMm: arg210 },
) {
  let local368 = arg206.entities.find((arg211) => arg211.id === arg207);
  if (
    !local368 ||
    !["face", "panel"].includes(local368.type) ||
    local368.locked ||
    local368.hidden
  )
    throw Error("请选择未锁定的板件子面");
  if (
    !Array.isArray(arg208) ||
    arg208.length < 3 ||
    ![0, 1].includes(arg209) ||
    !Number.isFinite(arg210) ||
    arg210 >= 0
  )
    throw Error("切口轮廓或向内推拉方向无效");
  let local369 =
    (local368.type === "panel" ? local368.size[2] : Math.abs(local368.depth)) *
    Math.abs(local368.scale?.[2] ?? 1);
  if (!Number.isFinite(local369) || local369 <= 0) throw Error("板件厚度无效");
  if (-arg210 < local369 - 0.01)
    throw Error("当前仅支持推穿板件；浅槽尚未实现");
  let local370 = local368.boardSurface
    ? local368
    : local368.boardSegment
      ? arg206.entities.find(
          (arg212) => arg212.id === local368.boardSegment.designId,
        )
      : null;
  if (local368.boardSegment && !local370) throw Error("板材分块缺少整板设计");
  let local371 = local368.boardSegment?.rect ||
      local368.boardSurface?.segmentRect || [0, 0],
    local372 = arg208
      .map((arg213) => fn24(arg213, local368))
      .map(([arg214, arg215]) => [arg214 + local371[0], arg215 + local371[1]]);
  return {
    piece: local368,
    master: local370,
    masterRing: local372,
  };
}
async function fn26(arg216, arg217) {
  let {
    piece: local373,
    master: local374,
    masterRing: local375,
  } = fn25(arg216, arg217);
  if (local374) {
    let local378 = profilePlacement_k(local374.boardSurface);
    ((local378.userCutouts = [...(local378.userCutouts || []), local375]),
      (local378.pieceFasteners = structuredClone(
        local374.boardSurface.pieceFasteners,
      )));
    let local379 = geometryCore_Ib(
      arg216,
      local374.boardSurface.frame,
      local378,
      {
        existing: materialCatalog_u(local374),
      },
    );
    return {
      faces: (
        await materialCatalog_w(local379, {
          previous: arg216.entities.filter(
            (arg218) =>
              arg218.id === local374.id ||
              arg218.boardSegment?.designId === local374.id,
          ),
        })
      ).faces,
      boardId: local373.id,
    };
  }
  let local376 =
      local373.type === "panel"
        ? {
            ...local373,
            type: "face",
            polygon: [
              [0, 0],
              [local373.size[0], 0],
              [local373.size[0], local373.size[1]],
              [0, local373.size[1]],
            ],
            holes: [],
            depth: local373.size[2],
          }
        : local373,
    local377 = await materialCatalog_v(local376, local375);
  return (
    delete local377.size,
    {
      faces: [local377],
      boardId: local373.id,
    }
  );
}
async function fn27(arg219, arg220) {
  let local380 = arg219.doc.state,
    {
      piece: local381,
      master: local382,
      masterRing: local383,
    } = fn25(local380, arg220),
    fn81 = () => {
      if (arg219.doc.state !== local380)
        throw Error("工程已变化，请重新推拉切口");
      if (
        arg219.editingBoardId !== void 0 &&
        (arg219.editingBoardId !== arg220.boardId ||
          arg219.boardEditContour?.boardId !== arg220.boardId ||
          arg219.boardEditContour.end !== arg220.end ||
          JSON.stringify(arg219.boardEditContour.ring) !==
            JSON.stringify(arg220.ring))
      )
        throw Error("板件子面编辑已取消");
    };
  if (local382) {
    let local385 = profilePlacement_k({
      ...local382.boardSurface,
      autoFasteners: geometryCore_vb(local380, local382, local381),
    });
    local385.userCutouts = [...(local385.userCutouts || []), local383];
    let local386 = await profilePlacement_p(
      arg219,
      local382.boardSurface.frame,
      local385,
      {
        existing: local382,
        selectedPartKey: materialCatalog_s(local381, local382),
      },
    );
    return (
      fn81(),
      {
        boardId: profilePlacement_q(arg219, local386, {
          existing: local382,
        }),
        faces: local386.faces,
      }
    );
  }
  let local384 = await fn26(local380, arg220);
  return (
    fn81(),
    arg219.doc.transact("推穿板件切口", (arg221) => {
      let local387 = arg221.entities.findIndex(
        (arg222) => arg222.id === local381.id,
      );
      if (local387 < 0) throw Error("板件已删除");
      arg221.entities[local387] = local384.faces[0];
    }),
    local384
  );
}
function fn28(arg223, arg224) {
  let local388 = arg223.input.axis
    ? new THREE_8.Vector3(...arg223.input.axis)
    : arg224.normal?.clone() || new THREE_8.Vector3(0, 0, 1);
  return new THREE_8.Plane().setFromNormalAndCoplanarPoint(
    local388.normalize(),
    arg224.point,
  );
}
function fn29(arg225) {
  let local389 = arg225.clone().normalize();
  if (Math.abs(local389.z) > 0.999)
    return new THREE_8.Quaternion().setFromUnitVectors(
      new THREE_8.Vector3(0, 0, 1),
      local389,
    );
  let local390 = new THREE_8.Vector3(0, 0, 1)
      .clone()
      .cross(local389)
      .normalize(),
    local391 = local389.clone().cross(local390).normalize();
  return new THREE_8.Quaternion().setFromRotationMatrix(
    new THREE_8.Matrix4().makeBasis(local390, local391, local389),
  );
}
function fn30(arg226, arg227, arg228 = null) {
  let local392 = arg226.doc.state.entities.find(
    (arg229) => arg229.id === arg226.editingBoardId,
  );
  if (!local392) return arg227;
  let local393 =
      local392.type === "panel"
        ? [
            [0, 0],
            [local392.size[0], 0],
            [local392.size[0], local392.size[1]],
            [0, local392.size[1]],
          ]
        : local392.polygon,
    local394 = modelTransforms_buildEntityTransformMatrix(
      local392,
      arg226.doc.state,
    ),
    local395 = local392.type === "panel" ? local392.size[2] : local392.depth,
    local396 = arg226.input.pointer,
    local397 = arg227.point.clone().applyMatrix4(local394.clone().invert()),
    local398 =
      arg228 === null && arg227.id === local392.id
        ? [Math.abs(local397.z - local395) < Math.abs(local397.z) ? 1 : 0]
        : arg228 === null
          ? [0, 1]
          : [arg228],
    local399 = null;
  for (let local400 of local398)
    for (let local401 = 0; local401 < local393.length; local401++) {
      let local402 = local393[local401],
        local403 = local393[(local401 + 1) % local393.length],
        local404 = local400 ? local395 : 0,
        local405 = arg226.viewport.project(
          new THREE_8.Vector3(...local402, local404).applyMatrix4(local394),
        ),
        local406 = arg226.viewport.project(
          new THREE_8.Vector3(...local403, local404).applyMatrix4(local394),
        ),
        local407 = local406.x - local405.x,
        local408 = local406.y - local405.y,
        local409 = Math.max(
          0,
          Math.min(
            1,
            ((local396.x - local405.x) * local407 +
              (local396.y - local405.y) * local408) /
              (local407 * local407 + local408 * local408 || 1),
          ),
        ),
        local410 = Math.hypot(
          local396.x - local405.x - local409 * local407,
          local396.y - local405.y - local409 * local408,
        );
      local410 <= 12 &&
        (!local399 || local410 < local399.distance) &&
        (local399 = {
          distance: local410,
          point: new THREE_8.Vector3(
            local402[0] + (local403[0] - local402[0]) * local409,
            local402[1] + (local403[1] - local402[1]) * local409,
            local404,
          ).applyMatrix4(local394),
        });
    }
  return local399
    ? {
        ...arg227,
        point: local399.point,
        id: local392.id,
      }
    : arg227;
}
function fn31(arg230, arg231, arg232) {
  return geometryCore_Wb("face", {
    name: arg231,
    ...contourGeometry_createContourFromPoints(arg230),
    groupId: arg232.editingGroup,
  });
}
function fn32(arg233, arg234, arg235) {
  (arg233.doc.transact(arg235, (arg236) => arg236.entities.push(arg234)),
    arg233.doc.select([arg234.id]),
    arg233.viewport.clearPreview());
}
function fn33(arg237, { mode: arg238 = "rectangle" } = {}) {
  let local411 = null,
    local412 = null,
    local413 = null,
    local414 = 48,
    local415 = null,
    local416 = null,
    fn82 = (arg239) =>
      Math.abs(arg239.x) > 0.9
        ? "YZ 竖面（红轴法向）"
        : Math.abs(arg239.y) > 0.9
          ? "XZ 竖面（绿轴法向）"
          : "XY 水平面（蓝轴法向）",
    local417 = {
      base: null,
      plane: null,
      preferFace: true,
      hint:
        arg238 === "circle"
          ? "点击圆心→指定半径；→/←/↑ 切换绘制平面"
          : arg237.editingBoardId
            ? "沿板边点击矩形两角；完成后按 P 点击矩形并向板内推穿"
            : "点击矩形角点→对角点（点型材竖面自动贴面竖画，→/←/↑ 切换平面，输入 宽,高）",
      key(arg240) {
        if (arg237.editingBoardId) return false;
        let local418 = {
          ArrowRight: [1, 0, 0],
          ArrowLeft: [0, 1, 0],
          ArrowUp: [0, 0, 1],
          ArrowDown: [0, 0, 1],
        }[arg240.key];
        if (!local418) return false;
        arg240.preventDefault();
        let local419 = new THREE_8.Vector3(...local418);
        return (
          (local416 =
            local416 && Math.abs(local416.dot(local419)) > 0.999
              ? null
              : local419),
          local411 &&
            local416 &&
            ((local417.plane =
              new THREE_8.Plane().setFromNormalAndCoplanarPoint(
                local416,
                local411,
              )),
            (local412 = fn29(local416)),
            local413 &&
              local417.move({
                point: local413,
              })),
          arg237.ui.message(
            local416
              ? "绘制平面已切换：" + fn82(local416)
              : "已恢复自动贴面绘制",
          ),
          true
        );
      },
      up(arg241) {
        if (
          (arg237.editingBoardId &&
            !arg241.numeric &&
            (arg241 = fn30(arg237, arg241, local415)),
          arg241.invalidConstraint)
        )
          throw Error(arg241.label);
        if (!local411) {
          if (arg237.editingBoardId) {
            let local422 = arg237.doc.state.entities.find(
                (arg242) => arg242.id === arg237.editingBoardId,
              ),
              local423 = modelTransforms_buildEntityTransformMatrix(
                local422,
                arg237.doc.state,
              ),
              local424 = arg241.point
                .clone()
                .applyMatrix4(local423.clone().invert()),
              local425 =
                local422.type === "panel" ? local422.size[2] : local422.depth;
            if (
              arg241.id !== local422.id &&
              !arg237.viewport.hit(
                arg237.input.pointer.x,
                arg237.input.pointer.y,
              )
            )
              throw Error("请在当前板件的顶面或底面起笔");
            if (
              ((local415 =
                Math.abs(local424.z - local425) < Math.abs(local424.z) ? 1 : 0),
              Math.abs(local424.z - (local415 ? local425 : 0)) > 0.01)
            )
              throw Error("请在板件的顶面或底面起笔");
            let local426 = new THREE_8.Vector3(
              0,
              0,
              local415 ? 1 : -1,
            ).applyQuaternion(new THREE_8.Quaternion(...local422.quaternion));
            ((local417.plane =
              new THREE_8.Plane().setFromNormalAndCoplanarPoint(
                local426,
                arg241.point,
              )),
              (arg237.boardEditContour = null),
              arg237.viewport.boardEditBoundary(),
              (local412 = new THREE_8.Quaternion(...local422.quaternion)));
          } else {
            let local427 = local416
              ? local416.clone()
              : fn28(arg237, arg241).normal;
            ((local417.plane =
              new THREE_8.Plane().setFromNormalAndCoplanarPoint(
                local427,
                arg241.point,
              )),
              (local412 = fn29(local427)));
          }
          ((local411 = arg241.point.clone()),
            (local417.base = local411),
            arg237.input.clearAxis());
          return;
        }
        let local420 = local417.plane
            ? local417.plane.projectPoint(arg241.point, new THREE_8.Vector3())
            : arg241.point,
          local421 = fn83(local420);
        if (arg237.editingBoardId) {
          let local428 = arg237.doc.state.entities.find(
              (arg243) => arg243.id === arg237.editingBoardId,
            ),
            local429 = modelTransforms_buildEntityTransformMatrix(
              local428,
              arg237.doc.state,
            ).invert(),
            local430 = modelTransforms_buildEntityTransformMatrix(
              local421,
              arg237.doc.state,
            ),
            local431 = local421.polygon.map(([arg244, arg245]) => {
              let local432 = new THREE_8.Vector3(arg244, arg245, 0)
                .applyMatrix4(local430)
                .applyMatrix4(local429);
              return [local432.x, local432.y];
            });
          ((arg237.boardEditContour = {
            boardId: local428.id,
            ring: local431,
            end: local415,
          }),
            arg237.viewport.clearPreview(),
            arg237.viewport.boardEditBoundary(),
            arg237.ui.message("已画出板内子面；按 P 点击橙色矩形，向板内推穿"));
        } else fn32(arg237, local421, "绘制" + local421.name);
        fn84();
      },
      move(arg246) {
        if (
          (arg237.editingBoardId && (arg246 = fn30(arg237, arg246, local415)),
          (local413 = arg246.point.clone()),
          !local411)
        )
          return;
        let local433 = local417.plane
          ? local417.plane.projectPoint(arg246.point, new THREE_8.Vector3())
          : arg246.point;
        try {
          let local434 = fn83(local433);
          arg237.viewport.previewEntities([local434], arg237.doc.state);
        } catch {
          arg237.viewport.clearPreview();
        }
      },
      value(arg247) {
        if (!local411) throw Error("请先点击起点");
        let local435;
        if (arg238 === "circle") {
          let local436 = arg247.split(/[,，]/);
          if (
            ((local414 = Number(local436[1] || local414)),
            !Number.isInteger(local414) || local414 < 3 || local414 > 256)
          )
            throw Error("圆分段数须为3至256");
          local435 = local411
            .clone()
            .add(
              new THREE_8.Vector3(
                geometryBake_c(local436[0]),
                0,
                0,
              ).applyQuaternion(local412),
            );
        } else {
          let local437 = arg247.split(/[,，]/);
          if (local437.length !== 2) throw Error("请输入宽,高，例如200,100");
          local435 = local411
            .clone()
            .add(
              new THREE_8.Vector3(
                geometryBake_c(local437[0]),
                geometryBake_c(local437[1]),
                0,
              ).applyQuaternion(local412),
            );
        }
        local417.up({
          point: local435,
          numeric: true,
        });
      },
      cancel() {
        arg237.viewport.clearPreview();
      },
    };
  function fn83(arg248) {
    let local438 = arg248
        .clone()
        .sub(local411)
        .applyQuaternion(local412.clone().invert()),
      local439;
    if (arg238 === "circle") {
      let local440 = Math.hypot(local438.x, local438.y);
      if (local440 < 0.001) throw Error("圆半径过小");
      local439 = Array.from(
        {
          length: local414,
        },
        (arg249, arg250) =>
          new THREE_8.Vector3(
            local440 * Math.cos((arg250 * Math.PI * 2) / local414),
            local440 * Math.sin((arg250 * Math.PI * 2) / local414),
            0,
          ),
      );
    } else {
      if (Math.abs(local438.x) < 0.001 || Math.abs(local438.y) < 0.001)
        throw Error("矩形宽高必须有效");
      ((local439 = [
        [0, 0],
        [local438.x, 0],
        [local438.x, local438.y],
        [0, local438.y],
      ].map((arg251) => new THREE_8.Vector3(...arg251, 0))),
        local438.x * local438.y < 0 &&
          (local439 = [local439[0], local439[3], local439[2], local439[1]]));
    }
    return fn31(
      local439.map((arg252) => arg252.applyQuaternion(local412).add(local411)),
      arg238 === "circle" ? "圆形面（" + local414 + "段）" : "矩形面",
      arg237,
    );
  }
  function fn84() {
    ((local411 = null),
      (local417.base = null),
      (local417.plane = null),
      (local412 = null),
      (local413 = null),
      (local415 = null),
      (local416 = null),
      arg237.input.clearAxis());
  }
  return local417;
}
function fn34(arg253) {
  let local441 = [],
    local442 = [],
    local443 = null,
    local444 = null,
    local445 = null,
    local446 = {
      base: null,
      plane: null,
      preferFace: true,
      hint: arg253.editingBoardId
        ? "沿板面逐点画线；点击起点或 Enter 闭合子面，再按 P 推穿"
        : "连续点选绘制直线；点击起点或Enter闭合成面；Esc结束，保留已画线段",
      up(arg254) {
        if (
          (arg253.editingBoardId &&
            !arg254.numeric &&
            (arg254 = fn30(arg253, arg254, local445)),
          arg254.invalidConstraint)
        )
          throw Error(arg254.label);
        if (arg253.editingBoardId) {
          let local450 = arg253.doc.state.entities.find(
            (arg255) => arg255.id === arg253.editingBoardId,
          );
          if (!local450) throw Error("当前板件已删除");
          let local451 = modelTransforms_buildEntityTransformMatrix(
              local450,
              arg253.doc.state,
            ),
            local452 = arg254.point
              .clone()
              .applyMatrix4(local451.clone().invert()),
            local453 =
              local450.type === "panel" ? local450.size[2] : local450.depth;
          if (local441.length)
            Math.abs(local452.z - (local445 ? local453 : 0)) > 0.01 &&
              (arg254 = {
                ...arg254,
                point: local446.plane.projectPoint(
                  arg254.point,
                  new THREE_8.Vector3(),
                ),
              });
          else {
            if (arg254.id !== local450.id)
              throw Error("请在当前板件的顶面或底面起笔");
            if (
              ((local445 =
                Math.abs(local452.z - local453) < Math.abs(local452.z) ? 1 : 0),
              Math.abs(local452.z - (local445 ? local453 : 0)) > 0.01)
            )
              throw Error("请在板件的顶面或底面起笔");
            ((local446.plane =
              new THREE_8.Plane().setFromNormalAndCoplanarPoint(
                new THREE_8.Vector3(0, 0, local445 ? 1 : -1).applyQuaternion(
                  new THREE_8.Quaternion(...local450.quaternion),
                ),
                arg254.point,
              )),
              (arg253.boardEditContour = null),
              arg253.viewport.boardEditBoundary());
          }
        }
        if (!local441.length) {
          ((local441 = [arg254.point.clone()]),
            (local446.base = local441[0]),
            arg253.editingBoardId || (local446.plane = fn28(arg253, arg254)),
            arg253.input.clearAxis());
          return;
        }
        if (
          local441.length >= 3 &&
          arg254.point.distanceTo(local441[0]) < 0.001
        ) {
          fn87();
          return;
        }
        let local447 = local441.at(-1);
        if (local447.distanceTo(arg254.point) < 0.001)
          throw Error("线段长度过小");
        if (arg253.editingBoardId) {
          if (
            (local441.push(arg254.point.clone()),
            (local446.base = local441.at(-1)),
            local441.length >= 3 && fn86() !== void 0)
          ) {
            fn87();
            return;
          }
          fn85();
          return;
        }
        let local448 = geometryCore_Wb("line", {
            name: "轮廓线",
            position: local447.toArray(),
            end: arg254.point.clone().sub(local447).toArray(),
            groupId: arg253.editingGroup,
          }),
          local449 = null;
        if (
          (arg253.doc.transact("绘制线段", (arg256) => {
            (arg256.entities.push(local448),
              (local449 = fn1(arg256, local448.id)));
          }),
          local449)
        ) {
          (arg253.doc.select([local449.id]),
            (local441 = []),
            (local442 = []),
            (local446.base = local446.plane = null),
            arg253.viewport.clearPreview());
          return;
        }
        (local442.push(local448.id),
          local441.push(arg254.point.clone()),
          (local446.base = local441.at(-1)),
          arg253.viewport.clearPreview());
      },
      move(arg257) {
        if (
          (arg253.editingBoardId && (arg257 = fn30(arg253, arg257, local445)),
          (local443 = arg257.point.clone()),
          local441.length)
        ) {
          if (
            ((local444 = arg257.axis
              ? new THREE_8.Vector3(...arg257.axis)
              : arg257.point.clone().sub(local441.at(-1))),
            arg253.editingBoardId)
          ) {
            fn85(arg257.point);
            return;
          }
          arg253.viewport.previewLine(local441.at(-1), arg257.point);
        }
      },
      key(arg258) {
        return arg258.key !== "Enter"
          ? false
          : (arg258.preventDefault(), fn87(), true);
      },
      value(arg259) {
        if (!local446.base) throw Error("请先点击起点");
        let local454 =
          local444?.clone() || local443?.clone().sub(local446.base);
        if (!local454 || local454.length() < 0.1) throw Error("请先指定方向");
        local446.up({
          point: local446.base
            .clone()
            .addScaledVector(local454.normalize(), geometryBake_c(arg259)),
        });
      },
      cancel() {
        arg253.viewport.clearPreview();
      },
    };
  function fn85(arg260 = null) {
    arg253.viewport.clearPreview();
    for (let local455 = 1; local455 < local441.length; local455++)
      arg253.viewport.previewLine(
        local441[local455 - 1],
        local441[local455],
        15505952,
        {
          preserve: true,
          append: true,
        },
      );
    arg260 &&
      arg253.viewport.previewLine(
        local441.at(-1),
        local446.plane.projectPoint(arg260, new THREE_8.Vector3()),
        15505952,
        {
          preserve: true,
          append: true,
        },
      );
  }
  function fn86() {
    let local456 = arg253.doc.state.entities.find(
      (arg261) => arg261.id === arg253.editingBoardId,
    );
    if (!local456 || local441.length < 3) return;
    let local457 =
        local456.type === "panel"
          ? [
              [0, 0],
              [local456.size[0], 0],
              [local456.size[0], local456.size[1]],
              [0, local456.size[1]],
            ]
          : local456.polygon,
      local458 = modelTransforms_buildEntityTransformMatrix(
        local456,
        arg253.doc.state,
      ),
      local459 = local458.clone().invert(),
      fn88 = (arg262) => {
        let local462 = arg262.clone().applyMatrix4(local459);
        return local457.flatMap((arg263, arg264) => {
          let local463 = local457[(arg264 + 1) % local457.length],
            local464 = local463[0] - arg263[0],
            local465 = local463[1] - arg263[1],
            local466 =
              ((local462.x - arg263[0]) * local464 +
                (local462.y - arg263[1]) * local465) /
              (local464 * local464 + local465 * local465);
          return local466 >= -0.001 &&
            local466 <= 1.001 &&
            Math.abs(
              (local462.x - arg263[0]) * local465 -
                (local462.y - arg263[1]) * local464,
            ) /
              Math.hypot(local464, local465) <
              0.05
            ? [arg264]
            : [];
        });
      },
      local460 = fn88(local441[0]),
      local461 = fn88(local441.at(-1));
    for (let local467 of local460)
      for (let local468 of local461) {
        if (local467 === local468) return null;
        if ((local467 + 1) % local457.length === local468)
          return new THREE_8.Vector3(
            ...local457[local468],
            local445
              ? local456.type === "panel"
                ? local456.size[2]
                : local456.depth
              : 0,
          ).applyMatrix4(local458);
        if ((local468 + 1) % local457.length === local467)
          return new THREE_8.Vector3(
            ...local457[local467],
            local445
              ? local456.type === "panel"
                ? local456.size[2]
                : local456.depth
              : 0,
          ).applyMatrix4(local458);
      }
  }
  function fn87() {
    if (local441.length < 3) throw Error("至少三个点才能闭合");
    if (
      local442.some(
        (arg265) =>
          !arg253.doc.state.entities.some((arg266) => arg266.id === arg265),
      )
    )
      throw Error("轮廓线已更改，请重新开始绘图");
    let local469 = arg253.editingBoardId ? fn86() : void 0,
      local470 = fn31(
        local469 ? [...local441, local469] : local441,
        "轮廓面",
        arg253,
      );
    if (arg253.editingBoardId) {
      let local471 = arg253.doc.state.entities.find(
        (arg267) => arg267.id === arg253.editingBoardId,
      );
      if (!local471) throw Error("当前板件已删除");
      let local472 = modelTransforms_buildEntityTransformMatrix(
          local471,
          arg253.doc.state,
        ).invert(),
        local473 = modelTransforms_buildEntityTransformMatrix(
          local470,
          arg253.doc.state,
        ),
        local474 = local470.polygon.map(([arg268, arg269]) => {
          let local475 = new THREE_8.Vector3(arg268, arg269, 0)
            .applyMatrix4(local473)
            .applyMatrix4(local472);
          return [local475.x, local475.y];
        });
      ((arg253.boardEditContour = {
        boardId: local471.id,
        ring: local474,
        end: local445,
        contained: true,
      }),
        arg253.viewport.boardEditBoundary(),
        arg253.ui.message("已闭合板内子面；按 P 点击橙色区域，向板内推穿"));
    } else
      (arg253.doc.transact("闭合轮廓成面", (arg270) => {
        ((arg270.entities = arg270.entities.filter(
          (arg271) => !local442.includes(arg271.id),
        )),
          arg270.entities.push(local470));
      }),
        arg253.doc.select([local470.id]));
    ((local441 = []),
      (local442 = []),
      (local446.base = local446.plane = null),
      (local445 = null),
      arg253.viewport.clearPreview(),
      arg253.input.clearAxis());
  }
  return local446;
}
function fn35(arg272) {
  let local476 = null,
    local477 = null,
    local478 = null,
    local479 = 1,
    local480 = false,
    local481 = null,
    local482 = null,
    local483 = null,
    local484 = 0,
    local485 = arg272.doc.state.entities.filter((arg273) =>
      arg272.doc.selection.has(arg273.id),
    );
  local485.length === 1 &&
    ["face", "panel"].includes(local485[0].type) &&
    (!arg272.editingGroup || local485[0].groupId === arg272.editingGroup) &&
    (local476 = structuredClone(local485[0]));
  function fn89(arg274, arg275, arg276) {
    let local487 = modelTransforms_buildEntityTransformMatrix(
        arg274,
        arg272.doc.state,
      ),
      local488 = local487.clone().invert(),
      local489 = arg275.clone().applyMatrix4(local488),
      local490 = new THREE_8.Vector3(0, 0, 1).applyNormalMatrix(
        new THREE_8.Matrix3().getNormalMatrix(local487),
      );
    if (
      Math.abs(arg276.dot(local490)) > 0.2 ||
      local489.z < Math.min(0, arg274.depth) - 0.15 ||
      local489.z > Math.max(0, arg274.depth) + 0.15
    )
      throw Error("请选择板件真实外侧面");
    let local491 = arg276
        .clone()
        .applyNormalMatrix(new THREE_8.Matrix3().getNormalMatrix(local488)),
      local492 = arg274.polygon,
      local493 = Math.sign(materialCatalog_a(local492)),
      local494 = null;
    for (let local495 = 0; local495 < local492.length; local495++) {
      let local496 = local492[local495],
        local497 = local492[(local495 + 1) % local492.length],
        local498 = local497[0] - local496[0],
        local499 = local497[1] - local496[1],
        local500 = Math.hypot(local498, local499);
      if (local500 < 0.000001) continue;
      let local501 = new THREE_8.Vector3(
        (local493 * local499) / local500,
        (-local493 * local498) / local500,
        0,
      );
      if (local501.dot(local491) < 0.98) continue;
      let local502 =
          ((local489.x - local496[0]) * local498 +
            (local489.y - local496[1]) * local499) /
          (local500 * local500),
        local503 =
          Math.abs(
            (local489.x - local496[0]) * local499 -
              (local489.y - local496[1]) * local498,
          ) / local500;
      local502 < -0.01 ||
        local502 > 1.01 ||
        local503 > 0.15 ||
        ((!local494 || local503 < local494.distance) &&
          (local494 = {
            index: local495,
            outward: local501.toArray(),
            distance: local503,
          }));
    }
    if (!local494)
      throw Error("请选择板件真实外侧面；内孔和切角边不能作为整板外边");
    return local494;
  }
  function fn90(arg277) {
    let local504 = modelTransforms_buildEntityTransformMatrix(
        local476,
        arg272.doc.state,
      ).invert(),
      local505 = local477
        .clone()
        .multiplyScalar(arg277)
        .applyMatrix3(new THREE_8.Matrix3().setFromMatrix4(local504));
    return [local505.x, local505.y];
  }
  function fn91(arg278, arg279) {
    let local506 = arg278.boardSurface,
      local507 =
        arg272.doc.state.entities.find(
          (arg280) =>
            (arg280.id === arg278.id ||
              arg280.boardSegment?.designId === arg278.id) &&
            materialCatalog_s(arg280, arg278) === local483,
        ) || arg278,
      local508 = profilePlacement_k({
        ...local506,
        autoFasteners: geometryCore_vb(arg272.doc.state, arg278, local507),
      }),
      [local509, local510] = local482.outward,
      local511 =
        Math.abs(local509) > 0.999
          ? "x"
          : Math.abs(local510) > 0.999
            ? "y"
            : null;
    if (!local511) throw Error("切角斜边不能通过整板宽高侧推，请改用轮廓编辑");
    let local512 = local476.polygon[local482.index],
      local513 =
        local476.polygon[(local482.index + 1) % local476.polygon.length],
      local514 = local506.width,
      local515 = local506.height,
      local516,
      local517;
    if (local511 === "x") {
      let local518 = local509 > 0,
        local519 = local518 ? local514 : 0;
      if (
        Math.abs(local512[0] - local519) > 0.05 ||
        Math.abs(local513[0] - local519) > 0.05
      )
        throw Error("所选侧面不是板件外主边，不能调整整板宽高");
      ((local516 = local518 ? 1 : 3),
        (local517 = arg279[0] * Math.sign(local509)),
        (local508.width += local517));
    } else {
      let local520 = local510 > 0,
        local521 = local520 ? local515 : 0;
      if (
        Math.abs(local512[1] - local521) > 0.05 ||
        Math.abs(local513[1] - local521) > 0.05
      )
        throw Error("所选侧面不是板件外主边，不能调整整板宽高");
      ((local516 = local520 ? 2 : 0),
        (local517 = arg279[1] * Math.sign(local510)),
        (local508.height += local517));
    }
    if (
      ((local508.edgeOffsets[local516] += local517),
      local508.userCutouts &&
        (local516 === 3 || local516 === 0) &&
        (local508.userCutouts = local508.userCutouts.map((arg281) =>
          arg281.map(([arg282, arg283]) => [
            arg282 + (local516 === 3 ? local517 : 0),
            arg283 + (local516 === 0 ? local517 : 0),
          ]),
        )),
      (local511 === "x" ? local508.width : local508.height) <= 0.01)
    )
      throw Error("侧推越过对边，板材尺寸须大于零");
    return local508;
  }
  let local486 = {
      base: null,
      exclude: [],
      pointerAxis: true,
      hint: arg272.boardEditContour
        ? "点击橙色矩形→向板内推穿；可输入穿透深度 mm；浅槽暂不支持"
        : arg272.editingBoardId
          ? "点击板件顶/底面调整整板厚度，或点击外侧面调整边界"
          : "点击轮廓面或块体顶/底/外侧面→沿法线移动→单击；输入推拉增量；Esc取消",
      get inferenceAxis() {
        return local486.base && local477.toArray();
      },
      up(arg284) {
        if (!local480) {
          if (!local486.base) {
            let local522 =
              arg272.doc.state.entities.find(
                (arg285) => arg285.id === arg284.id,
              ) || (arg284.id ? null : local476);
            if (
              !["face", "panel"].includes(local522?.type) ||
              (arg272.editingGroup &&
                local522.groupId !== arg272.editingGroup) ||
              (arg272.editingBoardId && local522.id !== arg272.editingBoardId)
            )
              throw Error("请选择当前组内的轮廓面或板件");
            let local523 =
              local522.type === "panel"
                ? {
                    ...structuredClone(local522),
                    type: "face",
                    polygon: [
                      [0, 0],
                      [local522.size[0], 0],
                      [local522.size[0], local522.size[1]],
                      [0, local522.size[1]],
                    ],
                    depth: local522.size[2],
                  }
                : local522;
            ((local476 = structuredClone(local523)),
              contourGeometry_pushPullContourFace(local476, 0));
            let local524 = new THREE_8.Quaternion(...local476.quaternion),
              local525 = arg284.point
                .clone()
                .applyMatrix4(
                  modelTransforms_buildEntityTransformMatrix(
                    local476,
                    arg272.doc.state,
                  ).invert(),
                );
            if (
              ((local481 =
                arg272.boardEditContour?.boardId === local522.id
                  ? arg272.boardEditContour
                  : null),
              (local477 = new THREE_8.Vector3(0, 0, 1).applyQuaternion(
                local524,
              )),
              arg284.normal &&
                Math.abs(arg284.normal.dot(local477)) < 0.8 &&
                !local481)
            ) {
              let local526 = local522.boardSurface
                ? local522
                : local522.boardSegment
                  ? arg272.doc.state.entities.find(
                      (arg286) => arg286.id === local522.boardSegment.designId,
                    )
                  : null;
              if (local522.boardSegment && !local526)
                throw Error("板面设计已更改");
              ((local483 = local526
                ? materialCatalog_s(local522, local526)
                : null),
                local526 &&
                  (local476 = structuredClone(materialCatalog_u(local526))),
                (local482 = fn89(
                  local476,
                  arg284.point,
                  arg284.normal.clone().normalize(),
                )),
                (local477 = arg284.normal.clone().normalize()),
                (local486.base = arg284.point.clone()),
                (local486.exclude = local526
                  ? arg272.doc.state.entities
                      .filter(
                        (arg287) =>
                          arg287.id === local526.id ||
                          arg287.boardSegment?.designId === local526.id,
                      )
                      .map((arg288) => arg288.id)
                  : [local522.id]));
              return;
            }
            if (local481) {
              if (
                !fn92([local525.x, local525.y], local481.ring) ||
                Math.abs(local525.z - (local481.end ? local476.depth : 0)) > 0.1
              )
                throw Error("请点击橙色矩形的内部");
              local479 = local481.end;
            } else
              local479 =
                Math.abs(local476.depth) > 1e-8 &&
                Math.abs(local525.z) < Math.abs(local525.z - local476.depth)
                  ? 0
                  : 1;
            if (
              arg284.normal &&
              Math.abs(arg284.normal.dot(local477)) < 0.999 &&
              !local481
            )
              throw Error("请选择顶面、底面或真实外侧面");
            (local477.multiplyScalar(
              (local479 ? 1 : -1) *
                (local476.depth < 0 ? -1 : 1) *
                Math.sign(local476.scale?.[2] ?? 1),
            ),
              (local486.base = arg284.point.clone()),
              (local486.exclude = [local522.id]));
            return;
          }
          if (arg284.invalidConstraint) throw Error(arg284.label);
          return fn93(arg284.point.clone().sub(local486.base).dot(local477));
        }
      },
      async move(arg289) {
        if (!local486.base) return;
        let local527 = arg289.point.clone().sub(local486.base).dot(local477),
          local528 = local476.boardSegment?.designId || local476.id,
          fn94 = () =>
            arg272.doc.state.entities.filter(
              (arg290) =>
                arg290.id === local528 ||
                arg290.boardSegment?.designId === local528,
            ),
          fn95 = (arg291) => {
            for (let local529 of fn94()) {
              let local530 = arg272.viewport.objects?.get(local529.id);
              local530 && (local530.visible = arg291 && !local529.hidden);
            }
          };
        if (local481) {
          let local531 = ++local484,
            local532 =
              Math.abs(local476.depth) * Math.abs(local476.scale?.[2] ?? 1);
          if (-local527 < local532 - 0.01) {
            (arg272.viewport.clearPreview(),
              fn95(true),
              arg272.ui.setMeasure(
                Math.max(0, -local527).toFixed(3) +
                  " / " +
                  local532.toFixed(3) +
                  " mm",
              ));
            return;
          }
          try {
            let local533 = await fn26(arg272.doc.state, {
              ...local481,
              deltaMm: local527,
            });
            if (local531 !== local484 || arg272.input.tool !== local486) return;
            (arg272.viewport.previewEntities(local533.faces, arg272.doc.state),
              fn95(false));
          } catch (local534) {
            local531 === local484 &&
              (arg272.viewport.clearPreview(),
              fn95(true),
              arg272.ui.message(local534.message, true));
          }
        } else
          try {
            if (
              ((local478 = local482
                ? contourGeometry_pushBoardSideEdge(
                    local476,
                    local482.index,
                    fn90(local527),
                  )
                : contourGeometry_pushPullContourFace(
                    local476,
                    local527,
                    local479,
                  )),
              arg272.viewport.previewEntities([local478], arg272.doc.state),
              local482)
            )
              fn95(false);
            else {
              let local535 = arg272.viewport.objects?.get(local476.id);
              local535 && (local535.visible = false);
            }
          } catch (local536) {
            (arg272.viewport.clearPreview(),
              fn95(true),
              arg272.ui.setMeasure(local536.message));
            return;
          }
        arg272.ui.setMeasure(local527.toFixed(3));
      },
      value(arg292) {
        if (!local476) throw Error("请先选中轮廓面或块体");
        return fn93(
          local481 ? -Math.abs(geometryBake_d(arg292)) : geometryBake_d(arg292),
        );
      },
      cancel() {
        if ((local484++, arg272.viewport.clearPreview(), local476)) {
          let local537 = local476.boardSegment?.designId || local476.id;
          for (let local538 of arg272.doc.state.entities.filter(
            (arg293) =>
              arg293.id === local537 ||
              arg293.boardSegment?.designId === local537,
          )) {
            let local539 = arg272.viewport.objects?.get(local538.id);
            local539 && (local539.visible = !local538.hidden);
          }
        }
      },
    },
    fn92 = (arg294, arg295) => {
      let local540 = false;
      for (
        let local541 = 0, local542 = arg295.length - 1;
        local541 < arg295.length;
        local542 = local541++
      ) {
        let local543 = arg295[local541],
          local544 = arg295[local542];
        local543[1] > arg294[1] != local544[1] > arg294[1] &&
          arg294[0] <
            ((local544[0] - local543[0]) * (arg294[1] - local543[1])) /
              (local544[1] - local543[1]) +
              local543[0] &&
          (local540 = !local540);
      }
      return local540;
    };
  async function fn93(arg296) {
    if (local480) return;
    let local545 = local482 ? fn90(arg296) : null,
      local546 = local481
        ? null
        : local482
          ? contourGeometry_pushBoardSideEdge(
              local476,
              local482.index,
              local545,
            )
          : contourGeometry_pushPullContourFace(local476, arg296, local479),
      local547 = arg272.doc.state.entities.find(
        (arg297) => arg297.id === local476.id,
      );
    if (!local547 || local547.locked || local547.hidden)
      throw Error("推拉对象已更改或锁定");
    local480 = true;
    try {
      if (local481) {
        let local549 = await fn27(arg272, {
          ...local481,
          deltaMm: arg296,
        });
        if (arg272.input.tool !== local486) throw Error("推拉已取消");
        ((arg272.boardEditContour = null),
          arg272.viewport.boardEditBoundary(),
          arg272.doc.select([local549.boardId]));
      } else {
        if (local482 && local547.boardSurface) {
          let local550 = fn91(local547, local545),
            local551 = await profilePlacement_p(
              arg272,
              local547.boardSurface.frame,
              local550,
              {
                existing: local547,
                selectedPartKey: local483,
              },
            );
          if (arg272.input.tool !== local486) throw Error("推拉已取消");
          profilePlacement_q(arg272, local551, {
            existing: local547,
          });
        } else {
          if (local482)
            arg272.doc.transact("板材侧面推拉", (arg298) => {
              let local552 = arg298.entities.find(
                (arg299) => arg299.id === local546.id,
              );
              if (!local552 || local552.locked || local552.hidden)
                throw Error("推拉对象已更改或锁定");
              let local553 = arg298.entities.filter(
                (arg300) => arg300.boardFastenerMount?.boardId === local552.id,
              );
              if (local553.some((arg301) => arg301.locked || arg301.hidden))
                throw Error("板材安装件已锁定或隐藏，请先解除后再修改轮廓");
              if (
                (Object.assign(local552, local546),
                delete local552.size,
                local552.boardMount)
              ) {
                delete local552.boardMount;
                let local554 = new Set(local553.map((arg302) => arg302.id));
                arg298.entities = arg298.entities.filter(
                  (arg303) => !local554.has(arg303.id),
                );
              }
            });
          else {
            if (local547.boardSurface || local547.boardSegment) {
              let local555 = local547.boardSurface
                ? local547
                : arg272.doc.state.entities.find(
                    (arg304) => arg304.id === local547.boardSegment.designId,
                  );
              if (!local555) throw Error("板面设计已更改");
              let local556 = materialCatalog_u(local555),
                local557 = contourGeometry_pushPullContourFace(
                  local556,
                  arg296,
                  local479,
                ),
                local558 = profilePlacement_k({
                  ...local555.boardSurface,
                  autoFasteners: geometryCore_vb(
                    arg272.doc.state,
                    local555,
                    local547,
                  ),
                });
              if (
                ((local558.thickness = local557.depth), local558.thickness <= 0)
              )
                throw Error("板厚须大于 0 mm");
              let local559 = await profilePlacement_p(
                arg272,
                local555.boardSurface.frame,
                local558,
                {
                  existing: local555,
                  selectedPartKey: materialCatalog_s(local547, local555),
                },
              );
              if (arg272.input.tool !== local486) throw Error("推拉已取消");
              let local560 = new THREE_8.Vector3(...local557.position).sub(
                new THREE_8.Vector3(...local559.whole.position),
              );
              for (let local562 of [...local559.faces, ...local559.kits])
                local562.position = new THREE_8.Vector3(...local562.position)
                  .add(local560)
                  .toArray();
              let local561 = local559.faces[0].boardSurface?.sourceDesign;
              (local561 &&
                (local561.position = new THREE_8.Vector3(...local561.position)
                  .add(local560)
                  .toArray()),
                profilePlacement_q(arg272, local559, {
                  existing: local555,
                }));
            } else
              arg272.doc.transact("轮廓法向推拉", (arg305) => {
                let local563 = arg305.entities.find(
                  (arg306) => arg306.id === local546.id,
                );
                if (!local563 || local563.locked)
                  throw Error("推拉对象已更改或锁定");
                (Object.assign(local563, local546), delete local563.size);
              });
          }
        }
      }
      ((local476 = structuredClone(
        arg272.doc.state.entities.find((arg307) => arg307.id === local476.id),
      )),
        (local486.base = null),
        (local486.exclude = []),
        (local478 = null),
        (local481 = null),
        (local482 = null),
        (local483 = null),
        (local479 = 1),
        local484++,
        arg272.viewport.clearPreview());
      let local548 = arg272.viewport.objects?.get(local476.id);
      (local548 && (local548.visible = !local476.hidden),
        arg272.input.clearAxis());
    } finally {
      local480 = false;
    }
  }
  return local486;
}
var fn36 = (arg308) => String(Number(arg308.toFixed(12))),
  fn37 = (arg309) =>
    String(arg309).replace(
      /[&<>"']/g,
      (arg310) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[arg310],
    ),
  fn38 = (arg311, arg312) => arg311 + "\n" + arg312 + "\n";
function fn39(arg313) {
  let local564 = materialCatalog_n(arg313.pegboard),
    local565 = local564.holeMode === "blind" ? "BLIND_HOLES" : "THROUGH_HOLES",
    local566 = [
      "0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1015\n9\n$INSUNITS\n70\n4\n9\n$HANDSEED\n5\nFFFFFF\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n5\n1\n100\nAcDbSymbolTable\n70\n3\n",
    ];
  for (let [local573, [local574, local575]] of [
    ["BOARD_OUTLINE", 7],
    [local565, 1],
    ["NOTES", 4],
  ].entries())
    local566.push(
      "0\nLAYER\n5\n" +
        (local573 + 2) +
        "\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n2\n" +
        local574 +
        "\n70\n0\n62\n" +
        local575 +
        "\n6\nCONTINUOUS\n",
    );
  local566.push("0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n");
  let local567 = 5,
    fn96 = (arg314, arg315, arg316, arg317) =>
      local566.push(
        "0\n" +
          arg314 +
          "\n5\n" +
          (local567++).toString(16).toUpperCase() +
          "\n100\nAcDbEntity\n8\n" +
          arg315 +
          "\n100\n" +
          arg316 +
          "\n" +
          arg317,
      ),
    local568 = "90\n4\n70\n1\n";
  for (let [local576, local577] of [
    [0, 0],
    [local564.width, 0],
    [local564.width, local564.height],
    [0, local564.height],
  ])
    local568 += fn38(10, fn36(local576)) + fn38(20, fn36(local577));
  fn96("LWPOLYLINE", "BOARD_OUTLINE", "AcDbPolyline", local568);
  let local569 = materialCatalog_l(local564),
    local570 = local564.version === 2,
    local571 = local564.holeShape === "slot";
  for (let {
    center: [local581, local582],
    diameter: local578,
    shape: local579,
    slotLength: local580,
  } of local569)
    if (local579 === "slot") {
      let local583 = local578 / 2,
        local584 = (local580 - local578) / 2,
        local585 =
          "90\n4\n70\n1\n" +
          fn38(10, fn36(local581 + local583)) +
          fn38(20, fn36(local582 + local584)) +
          fn38(42, 1) +
          fn38(10, fn36(local581 - local583)) +
          fn38(20, fn36(local582 + local584)) +
          fn38(10, fn36(local581 - local583)) +
          fn38(20, fn36(local582 - local584)) +
          fn38(42, 1) +
          fn38(10, fn36(local581 + local583)) +
          fn38(20, fn36(local582 - local584));
      fn96("LWPOLYLINE", local565, "AcDbPolyline", local585);
    } else
      fn96(
        "CIRCLE",
        local565,
        "AcDbCircle",
        fn38(10, fn36(local581)) +
          fn38(20, fn36(local582)) +
          fn38(30, 0) +
          fn38(40, fn36(local578 / 2)),
      );
  let local572 =
    "PEGBOARD " +
    fn36(local564.width) +
    "x" +
    fn36(local564.height) +
    "x" +
    fn36(local564.thickness) +
    " mm; " +
    (local564.holeMode === "through" ? "THROUGH" : "BLIND") +
    " " +
    (local571
      ? "SLOT " + fn36(local564.holeDiameter) + "x" + fn36(local564.slotLength)
      : "DIA " +
        fn36(local564.holeDiameter) +
        (local570 ? " / " + fn36(local564.smallHoleDiameter) : "")) +
    " DEPTH " +
    fn36(local564.holeDepth) +
    "; COUNT " +
    local569.length +
    "; MATERIAL " +
    local564.material.toUpperCase() +
    "; ORIGIN LOWER_LEFT; ENTRY +Z; CUT -Z; " +
    (local570 ? "GRID " : "") +
    "PITCH " +
    fn36(local564.pitchX) +
    "x" +
    fn36(local564.pitchY) +
    (local570
      ? "; LARGE HOLE PITCH " +
        fn36(2 * local564.pitchX) +
        "x" +
        fn36(2 * local564.pitchY)
      : "");
  return (
    fn96(
      "TEXT",
      "NOTES",
      "AcDbText",
      fn38(10, 0) +
        fn38(20, fn36(-Math.max(12, local564.height * 0.06))) +
        fn38(30, 0) +
        fn38(40, fn36(Math.max(5, Math.min(12, local564.height * 0.03)))) +
        fn38(1, local572),
    ),
    local566.push("0\nENDSEC\n0\nEOF\n"),
    local566.join("")
  );
}
function fn40(arg318) {
  let local586 = materialCatalog_n(arg318.pegboard),
    local587 = fn37(arg318.name || "洞洞板"),
    local588 = materialCatalog_l(local586),
    local589 = local586.version === 2,
    local590 = local586.holeShape === "slot",
    local591 = local588.map(
      (
        {
          center: [arg322, arg323],
          diameter: arg319,
          shape: arg320,
          slotLength: arg321,
        },
        arg324,
      ) =>
        "<tr><td>" +
        (arg324 + 1) +
        "</td><td>" +
        fn36(arg322) +
        "</td><td>" +
        fn36(arg323) +
        "</td><td>" +
        (arg320 === "slot" ? fn36(arg319) + "×" + fn36(arg321) : fn36(arg319)) +
        "</td><td>" +
        (local586.holeMode === "through" ? "通孔" : "盲孔") +
        (arg320 === "slot" ? "（跑道槽）" : "") +
        "</td><td>" +
        fn36(local586.holeDepth) +
        "</td></tr>",
    ),
    local592 = [];
  for (let local604 = 0; local604 < local591.length; local604 += 22)
    local592.push(
      '<section class="sheet hole-page"><h2>' +
        local587 +
        " · 孔位表</h2><p>第 " +
        (Math.floor(local604 / 22) + 2) +
        " / " +
        (Math.ceil(local591.length / 22) + 1) +
        " 页 · " +
        local586.width +
        " × " +
        local586.height +
        " × " +
        local586.thickness +
        " mm · 全部坐标为板件局部坐标，左下角为 (0, 0)，入口在 +Z 正面，沿 −Z 加工；单位 mm。</p><table><thead><tr><th>孔号</th><th>X 中心</th><th>Y 中心</th><th>孔径 / 槽尺寸</th><th>孔型</th><th>深度</th></tr></thead><tbody>" +
        local591.slice(local604, local604 + 22).join("") +
        "</tbody></table></section>",
    );
  let local593 = local588
      .map(
        ({
          center: [arg328, arg329],
          diameter: arg325,
          shape: arg326,
          slotLength: arg327,
        }) =>
          arg326 === "slot"
            ? '<rect x="' +
              fn36(arg328 - arg325 / 2) +
              '" y="' +
              fn36(local586.height - arg329 - arg327 / 2) +
              '" width="' +
              fn36(arg325) +
              '" height="' +
              fn36(arg327) +
              '" rx="' +
              fn36(arg325 / 2) +
              '" ry="' +
              fn36(arg325 / 2) +
              '"/>'
            : '<circle cx="' +
              fn36(arg328) +
              '" cy="' +
              fn36(local586.height - arg329) +
              '" r="' +
              fn36(arg325 / 2) +
              '"/>',
      )
      .join(""),
    local594 = Math.min(1, 700 / local586.width, 450 / local586.height),
    local595 = Math.max(260, local586.width * local594),
    local596 = Math.max(180, local586.height * local594),
    [local597, local598] = local588[0].center,
    [local599, local600] = local588.at(-1).center,
    local601 = local589
      ? local588.filter((arg330) => arg330.diameter === local586.holeDiameter)
          .length
      : local588.length,
    local602 = local590
      ? "宜家跑道槽 " +
        fn36(local586.holeDiameter) +
        " × " +
        fn36(local586.slotLength) +
        " mm"
      : local589
        ? "Ø" +
          fn36(local586.holeDiameter) +
          " × " +
          local601 +
          " 孔、Ø" +
          fn36(local586.smallHoleDiameter) +
          " × " +
          (local588.length - local601) +
          " 孔"
        : "Ø" + fn36(local586.holeDiameter),
    local603 =
      "<p>X / Y " +
      (local589 ? "阵列网格距" : "孔中心距") +
      "：" +
      fn36(local586.pitchX) +
      " / " +
      fn36(local586.pitchY) +
      " mm</p>" +
      (local589
        ? "<p>X / Y 大孔中心距：" +
          fn36(2 * local586.pitchX) +
          " / " +
          fn36(2 * local586.pitchY) +
          " mm</p>"
        : "");
  return (
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>' +
    local587 +
    " 加工图</title><style>@page{size:A4 landscape;margin:11mm}*{box-sizing:border-box}body{font:12px/1.45 Arial,'Microsoft YaHei',sans-serif;color:#162c3a;margin:0}.sheet{break-after:page}.sheet:last-child{break-after:auto}h1{font-size:19px;margin:0 0 8px}h2{font-size:15px;margin:0 0 8px}p{margin:4px 0 8px}.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0 12px}.meta div{border:1px solid #aec0ca;padding:6px}.meta strong{display:block;color:#476477;font-size:10px}.drawing{display:flex;gap:18px;align-items:flex-start}.drawing svg{max-width:100%;height:auto;border:1px solid #9eb4c1;background:#f7fafb}.notes{width:200px;flex:none}.notes p{padding:6px;border-left:3px solid #2e6b95;background:#eef5f8}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #bac9d1;padding:3px 5px;text-align:right}th:first-child,td:first-child{text-align:center}thead{background:#e9f1f5}tr{break-inside:avoid}</style></head><body><section class=\"sheet\"><h1>" +
    local587 +
    " · 洞洞板加工图</h1><p>第 1 / " +
    (local592.length + 1) +
    ' 页</p><div class="meta"><div><strong>外包尺寸 W × H × T</strong>' +
    fn36(local586.width) +
    " × " +
    fn36(local586.height) +
    " × " +
    fn36(local586.thickness) +
    " mm</div><div><strong>材料</strong>" +
    fn37(materialCatalog_r(local586.material)) +
    "</div><div><strong>孔阵</strong>" +
    local586.countX +
    " × " +
    local586.countY +
    " = " +
    local588.length +
    " 孔</div><div><strong>孔径 / 孔深</strong>" +
    local602 +
    " / " +
    fn36(local586.holeDepth) +
    " mm · " +
    (local586.holeMode === "through" ? "通孔" : "盲孔") +
    '</div></div><div class="drawing"><svg width="' +
    (local595 + 36) +
    '" height="' +
    (local596 + 36) +
    '" viewBox="-18 -18 ' +
    fn36(local586.width + 36) +
    " " +
    fn36(local586.height + 36) +
    '" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="' +
    fn36(local586.width) +
    '" height="' +
    fn36(local586.height) +
    '" fill="#f0f5f7" stroke="#142f40" stroke-width="1"/><g fill="#fff" stroke="#1d5e89" stroke-width=".6">' +
    local593 +
    '</g><g fill="none" stroke="#e0851b" stroke-width=".6" stroke-dasharray="3 2">' +
    (local586.countX > 1
      ? '<line x1="' +
        fn36(local597) +
        '" y1="' +
        fn36(local586.height - local598) +
        '" x2="' +
        fn36(local597 + local586.pitchX) +
        '" y2="' +
        fn36(local586.height - local598) +
        '"/>'
      : "") +
    (local586.countY > 1
      ? '<line x1="' +
        fn36(local597) +
        '" y1="' +
        fn36(local586.height - local598) +
        '" x2="' +
        fn36(local597) +
        '" y2="' +
        fn36(local586.height - local598 - local586.pitchY) +
        '"/>'
      : "") +
    '</g></svg><div class="notes"><p>局部坐标原点：板件左下角。孔从 +Z 正面往 −Z 加工。</p>' +
    local603 +
    "<p>X / Y 首孔中心边距：" +
    fn36(local597) +
    " / " +
    fn36(local598) +
    " mm</p><p>X / Y 末孔中心边距：" +
    fn36(local586.width - local599) +
    " / " +
    fn36(local586.height - local600) +
    " mm</p><p>孔型：" +
    (local586.holeMode === "through"
      ? "通孔，贯穿 " + fn36(local586.thickness) + " mm"
      : "盲孔，孔底保留 " +
        fn36(local586.thickness - local586.holeDepth) +
        " mm") +
    "</p></div></div></section>" +
    local592.join("") +
    "</body></html>"
  );
}
var value6 = Object.freeze([
    {
      id: "wood-32",
      title: "32mm 家具圆孔",
      desc: "Ø6 · 32×32",
      holeShape: "circle",
      holeDiameter: 6,
      pitchX: 32,
      pitchY: 32,
      edgeMargin: 16,
    },
    {
      id: "std-25",
      title: "25mm 通用圆孔",
      desc: "Ø6 · 25×25",
      holeShape: "circle",
      holeDiameter: 6,
      pitchX: 25,
      pitchY: 25,
      edgeMargin: 15,
    },
    {
      id: "ikea-skadis",
      title: "宜家跑道孔",
      desc: "5×15 · 40×20",
      holeShape: "slot",
      staggered: true,
      holeDiameter: 5,
      slotLength: 15,
      pitchX: 40,
      pitchY: 20,
      edgeMargin: 15,
    },
    {
      id: "heavy-38",
      title: "38mm 工具墙",
      desc: "Ø8 · 38×38",
      holeShape: "circle",
      holeDiameter: 8,
      pitchX: 38,
      pitchY: 38,
      edgeMargin: 18,
    },
  ]),
  value7 = {
    standardId: "wood-32",
    material: "wood",
    holeShape: "circle",
    width: 600,
    height: 400,
    thickness: 12,
    holeDiameter: 6,
    slotLength: 15,
    countX: 16,
    countY: 10,
    edgeMargin: 15,
    pitchX: 32,
    pitchY: 32,
    offsetX: 0,
    offsetY: 0,
    excludeCols: "",
    excludeRows: "",
    autoCenter: true,
    holeMode: "through",
    holeDepth: 6,
  },
  value8 = "pegboard-dialog-v4",
  value9 = numberValidation_formatMillimeterValue;
function fn41(arg331, arg332, arg333, arg334) {
  let local605 = Math.max(0, arg331 - 2 * arg332 - arg334);
  return Math.max(1, Math.floor(local605 / Math.max(1, arg333)) + 1);
}
async function fn42(
  arg335,
  arg336,
  arg337,
  { fixedBoard: arg338 = false, resolveTarget: arg339 = null } = {},
) {
  let local606 = arg335.viewport?.app?.doc,
    local607 = projectIdentity_readProjectMemo(local606, value8) || {};
  return new Promise((arg340) => {
    let local608 = arg339 ? arg339() : null,
      local609 = local608 ? !!local608.fixedBoard : arg338,
      local610 = local608 ? local608.initial : arg336,
      local611 = local608?.entity?.id || null,
      local612 = {
        ...value7,
        ...local607,
        ...(local610 || {}),
      },
      local613 = ["metal", "wood", "acrylic"].includes(local612.material)
        ? local612.material
        : "wood",
      local614 = local612.holeShape === "slot" ? "slot" : "circle",
      local615 = local612.autoCenter !== false,
      local616 =
        local612.holeMode === "blind" ? local612.holeDepth : value7.holeDepth,
      local617 = false,
      local618 = false,
      local619 = new AbortController(),
      local620 = appLogger_m("div", {
        class: "yj-dialog-fill",
        style:
          "display:flex;flex-direction:column;gap:10px;width:100%;box-sizing:border-box;font-family:var(--yj-font-sans,sans-serif);",
      }),
      local621 = appLogger_m("div", {
        style:
          "padding:7px 10px;border-radius:8px;background:var(--yj-accent-soft,#eff6ff);border:1px solid #bfdbfe;color:#1e40af;font-size:12px;",
        text: "已选中画布板件，将在原位开通孔；板件外形、厚度、材质、编号与配件保持原样。",
      });
    local621.hidden = !local609;
    let local622 = appLogger_m("div", {
        class: "yj-fill-grid",
        style:
          "display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:14px;align-items:stretch;width:100%;box-sizing:border-box;",
      }),
      local623 = appLogger_m("div", {
        class: "yj-fill-col",
        style: "display:flex;flex-direction:column;gap:8px;min-width:0;",
      }),
      local624 = appLogger_m("div", {
        class: "yj-fill-stage",
        style:
          "border:1px solid var(--yj-border,#cbd5e1);border-radius:10px;background:#ffffff;padding:12px;display:flex;align-items:center;justify-content:center;min-height:320px;box-sizing:border-box;",
      }),
      local625 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    (local625.setAttribute("class", "pegboard-preview"),
      local625.setAttribute("role", "img"),
      local625.setAttribute("aria-label", "实时孔阵 CAD 预览"),
      (local625.style.cssText = "width:100%;height:100%;display:block;"),
      local624.append(local625));
    let local626 = appLogger_m("div", {
        style:
          "padding:8px 10px;border-radius:8px;background:var(--yj-bg-subtle,#f8fafc);border:1px solid var(--yj-border,#e2e8f0);font-size:12px;font-variant-numeric:tabular-nums;color:var(--yj-text-muted,#334155);line-height:1.5;flex-shrink:0;",
      }),
      local627 = appLogger_m("p", {
        class: "pegboard-status",
        style:
          "margin:0;font-size:12px;color:var(--yj-text-muted,#64748b);flex-shrink:0;",
      });
    local623.append(local624, local626, local627);
    let local628 = appLogger_m("div", {
        class: "yj-fill-col",
        style:
          "display:flex;flex-direction:column;gap:10px;min-width:0;overflow-y:auto;overflow-x:hidden;padding-right:4px;box-sizing:border-box;",
      }),
      fn97 = (arg341, arg342, arg343 = "") => {
        let local652 = appLogger_m("div", {
          style:
            "display:flex;align-items:center;justify-content:space-between;gap:8px;",
        });
        (local652.append(
          appLogger_m(
            "div",
            {
              style:
                "font-size:12px;font-weight:600;color:var(--yj-text,#0f172a);display:flex;align-items:center;gap:6px;",
            },
            appLogger_m("span", {
              style:
                "width:3px;height:12px;border-radius:2px;background:var(--yj-accent,#1d6ce0);display:inline-block;",
            }),
            appLogger_m("span", {
              text: arg341,
            }),
          ),
        ),
          arg343 &&
            local652.append(
              appLogger_m("span", {
                style:
                  "font-size:11px;padding:2px 7px;border-radius:999px;background:var(--yj-accent-soft,#eff6ff);color:var(--yj-accent,#1d6ce0);font-weight:600;",
                text: arg343,
              }),
            ));
        let local653 = appLogger_m("div", {
          style:
            "display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px solid var(--yj-border,#e2e8f0);border-radius:10px;background:var(--yj-bg-surface,#fff);box-sizing:border-box;",
        });
        return (
          local653.append(
            local652,
            ...(Array.isArray(arg342) ? arg342 : [arg342]),
          ),
          local653
        );
      },
      fn98 = (arg344, arg345, arg346 = "") => {
        let local654 = appLogger_m("div", {
          style:
            "display:flex;align-items:center;border:1px solid var(--yj-border,#cbd5e1);border-radius:7px;background:var(--yj-bg-subtle,#f8fafc);overflow:hidden;",
        });
        return (
          (arg345.style.cssText =
            "flex:1;min-width:0;border:none;background:transparent;padding:6px 8px;font-size:12px;font-variant-numeric:tabular-nums;outline:none;"),
          local654.append(arg345),
          arg346 &&
            local654.append(
              appLogger_m("span", {
                style:
                  "padding:0 8px 0 2px;font-size:11px;color:var(--yj-text-muted,#64748b);flex-shrink:0;",
                text: arg346,
              }),
            ),
          appLogger_m(
            "label",
            {
              style:
                "display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--yj-text-muted,#475569);min-width:0;",
            },
            appLogger_m("span", {
              text: arg344,
            }),
            local654,
          )
        );
      },
      fn99 = (arg347, arg348, arg349 = "0.5") =>
        appLogger_m("input", {
          type: "number",
          step: arg349,
          value: value9(arg348),
          "data-pegboard-field": arg347,
        }),
      fn100 = (arg350, arg351, arg352) =>
        appLogger_m("input", {
          type: "text",
          value: Array.isArray(arg351)
            ? arg351.join(",")
            : String(arg351 || ""),
          placeholder: arg352,
          "data-pegboard-field": arg350,
        }),
      local629 = {
        width: fn99("width", local612.width),
        height: fn99("height", local612.height),
        thickness: fn99("thickness", local612.thickness),
        holeDiameter: fn99("holeDiameter", local612.holeDiameter),
        slotLength: fn99("slotLength", local612.slotLength ?? 15),
        countX: fn99(
          "countX",
          local612.countX ??
            fn41(
              local612.width,
              local612.edgeMargin ?? 15,
              local612.pitchX ?? 32,
              local612.holeDiameter ?? 6,
            ),
          "1",
        ),
        countY: fn99(
          "countY",
          local612.countY ??
            fn41(
              local612.height,
              local612.edgeMargin ?? 15,
              local612.pitchY ?? 32,
              local612.holeDiameter ?? 6,
            ),
          "1",
        ),
        edgeMargin: fn99("edgeMargin", local612.edgeMargin ?? 15, "1"),
        pitchX: fn99("pitchX", local612.pitchX ?? 32, "1"),
        pitchY: fn99("pitchY", local612.pitchY ?? 32, "1"),
        offsetX: fn99("offsetX", local612.offsetX ?? 0, "1"),
        offsetY: fn99("offsetY", local612.offsetY ?? 0, "1"),
        excludeCols: fn100("excludeCols", local612.excludeCols, "例如 2,4"),
        excludeRows: fn100("excludeRows", local612.excludeRows, "例如 1,3"),
        holeDepth: fn99("holeDepth", local612.holeDepth ?? 6),
      },
      local630 = appLogger_m("div", {
        style:
          "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;",
      }),
      local631 = new Map();
    for (let [local655, local656] of [
      ["wood", "海洋板木质"],
      ["metal", "金属洞洞板"],
      ["acrylic", "亚克力透明"],
    ]) {
      let local657 = appLogger_m("button", {
        type: "button",
        text: local656,
        "data-pegboard-card": local655,
        style:
          "padding:6px 4px;font-size:12px;border-radius:7px;border:1px solid var(--yj-border,#cbd5e1);background:var(--yj-bg-surface,#fff);cursor:pointer;",
      });
      ((local657.onclick = () => {
        ((local613 = local655),
          local609 ||
            (local655 === "metal"
              ? (local629.thickness.value = "2")
              : local655 === "acrylic"
                ? (local629.thickness.value = "5")
                : Number(local629.thickness.value) <= 5 &&
                  (local629.thickness.value = "12")),
          fn103());
      }),
        local631.set(local655, local657),
        local630.append(local657));
    }
    let local632 = appLogger_m("div", {
      style:
        "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;",
    });
    for (let local658 of value6)
      local632.append(
        appLogger_m(
          "button",
          {
            type: "button",
            style:
              "display:flex;align-items:center;justify-content:space-between;gap:4px;padding:6px 8px;border-radius:7px;border:1px solid var(--yj-border,#cbd5e1);background:var(--yj-bg-subtle,#f8fafc);cursor:pointer;font-size:11.5px;",
            onclick: () => {
              ((local614 = local658.holeShape),
                (local629.holeDiameter.value = value9(local658.holeDiameter)),
                local658.slotLength &&
                  (local629.slotLength.value = value9(local658.slotLength)),
                (local629.pitchX.value = value9(local658.pitchX)),
                (local629.pitchY.value = value9(local658.pitchY)),
                (local629.edgeMargin.value = value9(local658.edgeMargin)));
              let local659 = local609
                  ? Number(local610.width)
                  : Number(local629.width.value) || 600,
                local660 = local609
                  ? Number(local610.height)
                  : Number(local629.height.value) || 400;
              ((local629.countX.value = String(
                fn41(
                  local659,
                  local658.edgeMargin,
                  local658.pitchX,
                  local658.holeDiameter,
                ),
              )),
                (local629.countY.value = String(
                  fn41(
                    local660,
                    local658.edgeMargin,
                    local658.pitchY,
                    local658.slotLength || local658.holeDiameter,
                  ),
                )),
                (local629.offsetX.value = "0"),
                (local629.offsetY.value = "0"),
                fn103());
            },
          },
          appLogger_m("strong", {
            style: "color:var(--yj-text,#0f172a);",
            text: local658.title,
          }),
          appLogger_m("span", {
            style: "font-size:10.5px;color:var(--yj-text-muted,#64748b);",
            text: local658.desc,
          }),
        ),
      );
    let local633 = appLogger_m("div", {
      style:
        "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;",
    });
    local633.append(
      fn98("板宽 W", local629.width, "mm"),
      fn98("板高 H", local629.height, "mm"),
      fn98("板厚 T", local629.thickness, "mm"),
    );
    let local634 = appLogger_m("div", {
        style:
          "display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:7px;background:var(--yj-bg-subtle,#f1f5f9);border:1px solid var(--yj-border,#dbe3ee);",
      }),
      local635 = appLogger_m("button", {
        type: "button",
        text: "圆孔阵列",
        style:
          "padding:5px;font-size:11.5px;font-weight:600;border-radius:5px;border:none;cursor:pointer;",
      }),
      local636 = appLogger_m("button", {
        type: "button",
        text: "宜家跑道槽孔",
        style:
          "padding:5px;font-size:11.5px;font-weight:600;border-radius:5px;border:none;cursor:pointer;",
      });
    ((local635.onclick = () => {
      ((local614 = "circle"), fn103());
    }),
      (local636.onclick = () => {
        ((local614 = "slot"), fn103());
      }),
      local634.append(local635, local636));
    let local637 = appLogger_m("div", {
        style:
          "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;",
      }),
      local638 = fn98("孔径 / 槽宽", local629.holeDiameter, "mm"),
      local639 = fn98("跑道槽长", local629.slotLength, "mm"),
      local640 = appLogger_m(
        "select",
        {
          "data-pegboard-field": "holeMode",
          style:
            "width:100%;padding:6px 8px;border:1px solid var(--yj-border,#cbd5e1);border-radius:7px;font-size:12px;background:var(--yj-bg-subtle,#f8fafc);",
        },
        appLogger_m("option", {
          value: "through",
          text: "通孔贯穿",
        }),
        appLogger_m("option", {
          value: "blind",
          text: "盲孔",
        }),
      );
    local640.value = local609 ? "through" : local612.holeMode;
    let local641 = fn98("盲孔深", local629.holeDepth, "mm");
    local637.append(
      local638,
      local639,
      appLogger_m(
        "label",
        {
          style:
            "display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--yj-text-muted,#475569);",
        },
        appLogger_m("span", {
          text: "孔型",
        }),
        local640,
      ),
      local641,
    );
    let local642 = appLogger_m("div", {
      style:
        "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;",
    });
    local642.append(
      fn98("列数", local629.countX, "列"),
      fn98("行数", local629.countY, "行"),
      fn98("边缘净距", local629.edgeMargin, "mm"),
      fn98("横向中心距", local629.pitchX, "mm"),
      fn98("纵向中心距", local629.pitchY, "mm"),
      fn98("整体左右移动（局部 X）", local629.offsetX, "mm"),
      fn98("整体上下移动（局部 Y）", local629.offsetY, "mm"),
      fn98("排除列（X- 到 X+）", local629.excludeCols, ""),
      fn98("排除行（Y- 到 Y+）", local629.excludeRows, ""),
    );
    let local643 = appLogger_m("button", {
        type: "button",
        text: "按当前孔距自动填满板面",
        style:
          "padding:5px 8px;font-size:11.5px;border-radius:6px;border:1px solid var(--yj-border,#cbd5e1);background:var(--yj-bg-subtle,#f8fafc);color:var(--yj-accent,#1d6ce0);cursor:pointer;font-weight:500;",
        onclick: () => {
          let local661 = local609
              ? Number(local610.width)
              : Number(local629.width.value) || 600,
            local662 = local609
              ? Number(local610.height)
              : Number(local629.height.value) || 400,
            local663 = Number(local629.edgeMargin.value) || 0,
            local664 = Number(local629.pitchX.value) || 32,
            local665 = Number(local629.pitchY.value) || 32,
            local666 = Number(local629.holeDiameter.value) || 6,
            local667 =
              local614 === "slot"
                ? Number(local629.slotLength.value) || 15
                : local666;
          ((local629.countX.value = String(
            fn41(local661, local663, local664, local666),
          )),
            (local629.countY.value = String(
              fn41(local662, local663, local665, local667),
            )),
            fn103());
        },
      }),
      local644 = appLogger_m("input", {
        type: "checkbox",
        style:
          "width:16px;height:16px;accent-color:var(--yj-accent,#1d6ce0);cursor:pointer;",
      });
    ((local644.checked = local615),
      (local644.onchange = () => {
        ((local615 = local644.checked), fn103());
      }));
    let local645 = appLogger_m(
      "label",
      {
        style:
          "display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border-radius:8px;background:var(--yj-accent-soft,#eff6ff);border:1px solid #bfdbfe;cursor:pointer;",
      },
      appLogger_m(
        "div",
        {
          style: "display:flex;flex-direction:column;gap:2px;",
        },
        appLogger_m("strong", {
          style: "font-size:12px;color:#1e3a8a;",
          text: "阵列自动居中",
        }),
        appLogger_m("small", {
          style: "font-size:11px;color:#475569;",
          text: "关闭后从左下角边缘净距起排，配合局部 X/Y 自由定位",
        }),
      ),
      local644,
    );
    (local628.append(
      fn97("板材材质与尺寸", [local630, local633, local634, local637]),
      fn97("行业标准一键填入（点击后仍可自由改行列数）", local632),
      fn97("数量、间距与位置", [local642, local643, local645], "最多 2500 个"),
    ),
      local622.append(local623, local628));
    let local646 = appLogger_m("button", {
        type: "button",
        "data-pegboard-clear": "",
        text: "清除洞洞",
        onclick: () => {
          let local668 = local608?.entity;
          if (!(!local606 || !local668)) {
            if (local668.locked)
              return arg335.ui.message("板件已锁定，请先解锁", true);
            (local606.transact("清除洞洞板孔阵", (arg353) => {
              let local669 = arg353.entities.find(
                (arg354) => arg354.id === local668.id,
              );
              local669 &&
                (delete local669.pegboard,
                Array.isArray(local669.holes) &&
                  local669.holes.length &&
                  (local669.holes = []),
                Array.isArray(local669.shaftMountHoles) &&
                  delete local669.shaftMountHoles);
            }),
              arg335.ui.message("已清除板件洞洞"),
              (local618 = true),
              local648.close(),
              arg340(true));
          }
        },
      }),
      local647 = appLogger_m("button", {
        type: "button",
        class: "primary",
        "data-pegboard-generate": "",
        text: local610 ? "更新洞洞板" : "生成并放置",
      });
    ((local646.hidden = !(
      local609 &&
      (local608?.entity?.pegboard || local608?.entity?.holes?.length)
    )),
      local620.append(
        local621,
        local622,
        appLogger_m(
          "div",
          {
            class: "pegboard-actions dialog-buttons",
            style: "flex-shrink:0;",
          },
          local646,
          local647,
        ),
      ));
    let local648 = arg335.ui.dialog(
        local610 ? "修改洞洞板" : "智能洞洞板设计",
        local620,
        {
          width: 940,
        },
      ),
      local649 = local648.querySelector("header > span"),
      fn101 = () =>
        materialCatalog_n({
          version: 4,
          gridMode: "explicit",
          material: local613,
          holeShape: local614,
          staggered: local614 === "slot",
          holeMode: local640.value,
          width: local609
            ? local610.width
            : numberValidation_parseLengthMm(local629.width.value),
          height: local609
            ? local610.height
            : numberValidation_parseLengthMm(local629.height.value),
          thickness: local609
            ? local610.thickness
            : numberValidation_parseLengthMm(local629.thickness.value),
          holeDiameter: numberValidation_parseLengthMm(
            local629.holeDiameter.value,
          ),
          ...(local614 === "slot"
            ? {
                slotLength: numberValidation_parseLengthMm(
                  local629.slotLength.value,
                ),
              }
            : {}),
          countX: Math.trunc(Number(local629.countX.value)),
          countY: Math.trunc(Number(local629.countY.value)),
          edgeMargin:
            Math.round(
              Math.max(0, Number(local629.edgeMargin.value) || 0) * 2,
            ) / 2,
          pitchX: numberValidation_parseLengthMm(local629.pitchX.value),
          pitchY: numberValidation_parseLengthMm(local629.pitchY.value),
          offsetX: Math.round((Number(local629.offsetX.value) || 0) * 2) / 2,
          offsetY: Math.round((Number(local629.offsetY.value) || 0) * 2) / 2,
          excludeCols: local629.excludeCols.value,
          excludeRows: local629.excludeRows.value,
          autoCenter: local615,
          holeDepth: local609
            ? local610.thickness
            : numberValidation_parseLengthMm(local629.holeDepth.value),
        }),
      fn102 = () => {
        projectIdentity_writeProjectMemo(local606, value8, {
          material: local613,
          holeShape: local614,
          autoCenter: local615,
          width: Number(local629.width.value) || 600,
          height: Number(local629.height.value) || 400,
          thickness: Number(local629.thickness.value) || 12,
          holeDiameter: Number(local629.holeDiameter.value) || 6,
          slotLength: Number(local629.slotLength.value) || 15,
          countX: Math.trunc(Number(local629.countX.value)) || 10,
          countY: Math.trunc(Number(local629.countY.value)) || 6,
          edgeMargin: Number(local629.edgeMargin.value) || 0,
          pitchX: Number(local629.pitchX.value) || 32,
          pitchY: Number(local629.pitchY.value) || 32,
          offsetX: Number(local629.offsetX.value) || 0,
          offsetY: Number(local629.offsetY.value) || 0,
          excludeCols: local629.excludeCols.value,
          excludeRows: local629.excludeRows.value,
          holeMode: local640.value,
          holeDepth: Number(local629.holeDepth.value) || 6,
        });
      },
      fn103 = () => {
        for (let [local670, local671] of local631.entries()) {
          let local672 = local613 === local670;
          ((local671.style.borderColor = local672
            ? "var(--yj-accent,#1d6ce0)"
            : "var(--yj-border,#cbd5e1)"),
            (local671.style.background = local672
              ? "var(--yj-accent-soft,#eff6ff)"
              : "var(--yj-bg-surface,#fff)"),
            (local671.style.color = local672
              ? "var(--yj-accent,#1d6ce0)"
              : "var(--yj-text,#1e293b)"),
            (local671.style.fontWeight = local672 ? "600" : "400"),
            (local671.disabled = local617 || local609));
        }
        ((local635.style.background =
          local614 === "circle" ? "#ffffff" : "transparent"),
          (local635.style.color =
            local614 === "circle"
              ? "var(--yj-accent,#1d6ce0)"
              : "var(--yj-text-muted,#475569)"),
          (local636.style.background =
            local614 === "slot" ? "#ffffff" : "transparent"),
          (local636.style.color =
            local614 === "slot"
              ? "var(--yj-accent,#1d6ce0)"
              : "var(--yj-text-muted,#475569)"),
          (local639.style.display = local614 === "slot" ? "" : "none"),
          (local641.style.display = local640.value === "blind" ? "" : "none"));
        for (let [local673, local674] of Object.entries(local629))
          local674.disabled =
            local617 ||
            (local609 &&
              ["width", "height", "thickness", "holeDepth"].includes(local673));
        ((local640.disabled = local617 || local609),
          local640.value === "through" &&
            (local629.holeDepth.value = local629.thickness.value));
        try {
          let local675 = fn101(),
            local676 = materialCatalog_l(local675),
            [local677, local678] = local676[0].center,
            local679 = {
              wood: "#f3e6d3",
              metal: "#eef2f6",
              acrylic: "#e8f4fb",
            },
            local680 = {
              wood: "#a67c52",
              metal: "#475569",
              acrylic: "#38bdf8",
            },
            local681 = local679[local613] || "#f8fafc",
            local682 = local680[local613] || "#475569";
          local626.innerHTML =
            "<strong>实际生成 " +
            local676.length +
            " 孔</strong>（" +
            local675.countX +
            " 列 × " +
            local675.countY +
            " 行" +
            (local675.excludeCols.length || local675.excludeRows.length
              ? " · 已排除指定行列"
              : "") +
            "）<br>中心距 X " +
            value9(local675.pitchX) +
            " / Y " +
            value9(local675.pitchY) +
            " mm · 边缘净距 ≥ " +
            value9(local675.edgeMargin) +
            " mm · " +
            (local675.autoCenter ? "自动居中" : "左下偏移排布");
          let local683 = local676
              .map(
                ({
                  center: [arg358, arg359],
                  diameter: arg355,
                  shape: arg356,
                  slotLength: arg357,
                }) =>
                  arg356 === "slot"
                    ? '<rect x="' +
                      (arg358 - arg355 / 2) +
                      '" y="' +
                      (local675.height - arg359 - arg357 / 2) +
                      '" width="' +
                      arg355 +
                      '" height="' +
                      arg357 +
                      '" rx="' +
                      arg355 / 2 +
                      '" ry="' +
                      arg355 / 2 +
                      '" fill="#ffffff" stroke="#334155" stroke-width="' +
                      Math.max(0.6, local675.width * 0.0014) +
                      '"/>'
                    : '<circle cx="' +
                      arg358 +
                      '" cy="' +
                      (local675.height - arg359) +
                      '" r="' +
                      arg355 / 2 +
                      '" fill="#ffffff" stroke="#334155" stroke-width="' +
                      Math.max(0.6, local675.width * 0.0014) +
                      '"/>',
              )
              .join(""),
            local684 = Math.max(
              24,
              Math.max(local675.width, local675.height) * 0.08,
            ),
            local685 = Math.max(
              10,
              Math.max(local675.width, local675.height) * 0.03,
            ),
            local686 =
              local675.countX > 1
                ? '<line x1="' +
                  local677 +
                  '" y1="' +
                  (local675.height - local678) +
                  '" x2="' +
                  (local677 + local675.pitchX) +
                  '" y2="' +
                  (local675.height - local678) +
                  '" stroke="#1d6ce0" stroke-width="' +
                  Math.max(1, local675.width * 0.0025) +
                  '" stroke-dasharray="' +
                  local685 * 0.35 +
                  " " +
                  local685 * 0.2 +
                  '"/>'
                : "";
          (local625.setAttribute(
            "viewBox",
            -local684 +
              " " +
              -local684 +
              " " +
              (local675.width + local684 * 2) +
              " " +
              (local675.height + local684 * 2),
          ),
            (local625.innerHTML =
              '\n          <rect x="0" y="0" width="' +
              local675.width +
              '" height="' +
              local675.height +
              '" rx="2" fill="' +
              local681 +
              '" stroke="' +
              local682 +
              '" stroke-width="' +
              Math.max(1.2, local675.width * 0.0025) +
              '"/>\n          <g>' +
              local683 +
              "</g>\n          " +
              local686 +
              '\n          <text x="' +
              local675.width / 2 +
              '" y="' +
              -local684 * 0.35 +
              '" text-anchor="middle" fill="#334155" font-size="' +
              local685 +
              '" font-weight="600">' +
              value9(local675.width) +
              " × " +
              value9(local675.height) +
              " × " +
              value9(local675.thickness) +
              " mm</text>\n        "),
            (local627.textContent =
              "预览已实时同步（当前工程内自动记住参数，新建工程恢复默认）。"),
            local627.classList.remove("error"),
            (local647.disabled = local617),
            fn102());
        } catch (local687) {
          ((local626.textContent = "孔位超出范围或参数无效"),
            local625.replaceChildren(),
            (local627.textContent = local687.message),
            local627.classList.add("error"),
            (local647.disabled = true));
        }
      },
      fn104 = () => {
        if (!arg339 || local617 || local618) return;
        let local688 = arg339(),
          local689 = local688?.entity?.id || null;
        if (
          ((local608 = local688),
          (local609 = local688 ? !!local688.fixedBoard : false),
          (local610 = local688 ? local688.initial : null),
          (local621.hidden = !local609),
          (local646.hidden = !(
            local609 &&
            (local688?.entity?.pegboard || local688?.entity?.holes?.length)
          )),
          local649 &&
            (local649.textContent = local688 ? "修改洞洞板" : "智能洞洞板设计"),
          (local647.textContent = local688 ? "更新洞洞板" : "生成并放置"),
          local688 && local689 !== local611)
        ) {
          let local690 = local688.initial || {};
          (local690.width !== void 0 &&
            (local629.width.value = value9(local690.width)),
            local690.height !== void 0 &&
              (local629.height.value = value9(local690.height)),
            local690.thickness !== void 0 &&
              (local629.thickness.value = value9(local690.thickness)),
            local690.material && (local613 = local690.material),
            local690.holeShape &&
              (local614 = local690.holeShape === "slot" ? "slot" : "circle"),
            local690.countX !== void 0 &&
              (local629.countX.value = String(local690.countX)),
            local690.countY !== void 0 &&
              (local629.countY.value = String(local690.countY)),
            local690.pitchX !== void 0 &&
              (local629.pitchX.value = value9(local690.pitchX)),
            local690.pitchY !== void 0 &&
              (local629.pitchY.value = value9(local690.pitchY)),
            local690.edgeMargin !== void 0 &&
              (local629.edgeMargin.value = value9(local690.edgeMargin)),
            local690.holeDiameter !== void 0 &&
              (local629.holeDiameter.value = value9(local690.holeDiameter)),
            local690.slotLength !== void 0 &&
              (local629.slotLength.value = value9(local690.slotLength)),
            local690.offsetX !== void 0 &&
              (local629.offsetX.value = value9(local690.offsetX)),
            local690.offsetY !== void 0 &&
              (local629.offsetY.value = value9(local690.offsetY)),
            local690.excludeCols !== void 0 &&
              (local629.excludeCols.value = Array.isArray(local690.excludeCols)
                ? local690.excludeCols.join(",")
                : String(local690.excludeCols)),
            local690.excludeRows !== void 0 &&
              (local629.excludeRows.value = Array.isArray(local690.excludeRows)
                ? local690.excludeRows.join(",")
                : String(local690.excludeRows)),
            local690.autoCenter !== void 0 &&
              ((local615 = !!local690.autoCenter),
              (local644.checked = local615)),
            local688.fixedBoard
              ? (local640.value = "through")
              : local690.holeMode && (local640.value = local690.holeMode));
        }
        ((local611 = local689), fn103());
      },
      local650 =
        arg339 && local606?.on ? local606.on("selection", fn104) : null,
      local651 = arg339 && local606?.on ? local606.on("change", fn104) : null;
    local640.onchange = () => {
      (local640.value === "blind" && (local629.holeDepth.value = local616),
        fn103());
    };
    for (let [local691, local692] of Object.entries(local629))
      local692.oninput = () => {
        (local691 === "holeDepth" &&
          local640.value === "blind" &&
          (local616 = local692.value),
          fn103());
      };
    ((local647.onclick = async () => {
      if (local617) return;
      let local693;
      try {
        local693 = fn101();
      } catch (local694) {
        ((local627.textContent = local694.message),
          local627.classList.add("error"));
        return;
      }
      ((local617 = true),
        fn103(),
        (local647.disabled = true),
        (local627.textContent = "正在生成真实洞洞板实体…"),
        local627.classList.remove("error"),
        await new Promise(requestAnimationFrame));
      try {
        (await arg337(local693, local619.signal, local608),
          local619.signal.aborted ||
            (fn102(), (local618 = true), local648.close(), arg340(true)));
      } catch (local695) {
        local619.signal.aborted ||
          ((local617 = false),
          fn103(),
          (local627.textContent = local695.message),
          local627.classList.add("error"));
      }
    }),
      local648.addEventListener("close", () => {
        (local650?.(),
          local651?.(),
          local619.abort(),
          local618 || arg340(false));
      }),
      fn103());
  });
}
function fn43(arg360, arg361) {
  return arg361.length < 2
    ? []
    : arg360.filter((arg362) => {
        let local696 =
          arg362.edgeProfileIds || arg362.profileIds.map((arg363) => [arg363]);
        return (
          arg361.every((arg364) =>
            local696.some((arg365) => arg365.includes(arg364)),
          ) &&
          ((local696[0].includes(arg361[0]) &&
            local696[2].includes(arg361[1])) ||
            (local696[2].includes(arg361[0]) &&
              local696[0].includes(arg361[1])) ||
            (local696[1].includes(arg361[0]) &&
              local696[3].includes(arg361[1])) ||
            (local696[3].includes(arg361[0]) &&
              local696[1].includes(arg361[1])))
        );
      });
}
function fn44(arg366, { controller: arg367 }) {
  return {
    hint: "板材面：先点第一根边界梁，再点同层平行对边；有多个框时点侧边补充。Esc 退出。",
    up(arg368, arg369, arg370) {
      if (arg370 >= 8) return;
      let local697 = arg366.input.pointer,
        local698 = arg366.viewport.hit(local697.x, local697.y),
        local699 = local698?.object?.userData?.entityId,
        local700 = arg366.doc.state.entities.find(
          (arg371) => arg371.id === local699,
        ),
        local701 = arg366.doc.state.definitions[local700?.componentId];
      if (!local700 || local700.hidden || local701?.kind !== "profile")
        throw Error("请点击可见的真实框架型材");
      return arg367.selectRail(local699);
    },
    move() {
      arg367.hover?.(arg366.input.pointer);
    },
    gestureAborted() {
      arg367.clearHover?.();
    },
    cancel() {
      arg367.clearHover?.();
    },
    suspend() {
      arg367.clearHover?.();
    },
    deactivate() {
      arg367.clearHover?.();
    },
  };
}
import * as THREE_9 from "three";
var fn45 = (arg372) => new THREE_9.Vector3(...arg372);
function fn46(arg373, arg374, arg375 = arg374.warnings) {
  if (arg375.length) return "；" + [...new Set(arg375)].join("；");
  if (arg374.length) return "";
  if (geometryCore_tb(arg373)) return "；板边直接入槽，无需连接件";
  let local702 = Object.values(arg373.boardSurface.pieceFasteners);
  return local702.every((arg376) => !arg376.enabled)
    ? "；自动配置未开启"
    : local702.every(
          (arg377) =>
            !arg377.enabled || arg377.counts.every((arg378) => arg378 === 0),
        )
      ? "；已启用的边位套数均为 0"
      : "";
}
function fn47(arg379, arg380) {
  arg379.viewport.clearPreview();
  let local703 = fn45(arg380.axes.u),
    local704 = fn45(arg380.axes.v),
    local705 = fn45(arg380.axes.n),
    [local706, local707, local708, local709] = arg380.inner,
    local710 = [
      [local706, local708],
      [local707, local708],
      [local707, local709],
      [local706, local709],
    ].map(([arg381, arg382]) =>
      local703
        .clone()
        .multiplyScalar(arg381)
        .addScaledVector(local704, arg382)
        .addScaledVector(local705, arg380.plane),
    );
  for (let local711 = 0; local711 < 4; local711++)
    arg379.viewport.previewLine(
      local710[local711],
      local710[(local711 + 1) % 4],
      1478601,
      {
        preserve: true,
        dashed: true,
        append: true,
      },
    );
}
function fn48(arg383) {
  if (arg383.boardMode?.active) {
    arg383.boardMode.exit();
    return;
  }
  let local712 =
      arg383.doc.selection.size === 1
        ? arg383.doc.state.entities.find((arg384) =>
            arg383.doc.selection.has(arg384.id),
          )
        : null,
    local713 = local712?.boardSurface
      ? local712
      : local712?.boardSegment
        ? arg383.doc.state.entities.find(
            (arg385) => arg385.id === local712.boardSegment.designId,
          )
        : null;
  if (local713?.locked || local713?.hidden)
    throw Error("请先解除板材面的锁定或隐藏，再修改参数");
  let local714 = document.querySelector("#sidebar"),
    local715 = appLogger_m(
      "section",
      {
        class: "dock board-surface-panel",
      },
      appLogger_m("h2", {
        text: "板材面 · 添加模式",
      }),
    ),
    local716 = appLogger_m("div", {
      class: "board-surface-body",
    });
  (local715.append(local716),
    local714.prepend(local715),
    local714.classList.add("board-mode-active"));
  let local717 = local713 ? materialCatalog_s(local712, local713) : null,
    local718 = local713
      ? geometryCore_vb(arg383.doc.state, local713, local712)
      : null,
    local719 = {
      active: true,
      frame: local713?.boardSurface.frame || null,
      mode: local713?.boardSurface.mode || "slot",
      params: local713
        ? profilePlacement_k({
            ...local713.boardSurface,
            autoFasteners: local718,
          })
        : null,
      materialId: local713?.materialId || "",
      existing: local713,
      selectedPartKey: local717,
      draftPieceFasteners: local713?.boardSurface.pieceFasteners
        ? structuredClone(local713.boardSurface.pieceFasteners)
        : null,
      editedPieceKeys: new Set(),
      preview: null,
      preparing: false,
      committing: false,
      token: 0,
      railIds: [],
      railState: arg383.doc.state,
      candidates: [],
      stepMessage: local713
        ? "修改原板材面参数。"
        : "第 1 步：点击第一根真实边界梁。",
      userModeChanged: false,
      materialTouched: false,
    },
    local720 = local713
      ? Promise.resolve(null)
      : toolParameters_readToolParameters("board-face"),
    local721 = null,
    fn105 = () => {
      local719.active &&
        ((local719.active = false),
        local719.token++,
        local722(),
        local723(),
        (arg383.viewport.boardPickRailIds = null),
        arg383.viewport.highlight?.(),
        (arg383.boardMode = null),
        local715.remove(),
        local714.classList.remove("board-mode-active"),
        arg383.viewport.clearPreview(),
        (arg383.viewport.dimensions.boardPreview = null),
        arg383.ui.hideSelectionRect(),
        arg383.input.activate("select"));
    };
  local719.exit = fn105;
  let fn106 = (arg386, arg387 = false) => {
      let local724 = local716.querySelector(".board-surface-status");
      local724 &&
        ((local724.textContent = arg386),
        local724.classList.toggle("error", arg387));
    },
    fn107 = () => {
      (local719.token++,
        (local719.railIds = []),
        (local719.candidates = []),
        (local719.frameCandidates = null),
        (local719.railState = arg383.doc.state),
        (local719.preview = null),
        (arg383.viewport.boardPickRailIds = null),
        arg383.viewport.highlight?.(),
        arg383.viewport.clearPreview(),
        (arg383.viewport.dimensions.boardPreview = null));
    },
    local722 = arg383.doc.on("change", () => {
      local719.committing ||
        (fn107(),
        local713 ||
          ((local719.frame = null),
          (local719.preview = null),
          (local719.params = null),
          (local719.stepMessage = "工程已变化；请重新点击第一根边界梁。"),
          fn110()));
    }),
    local723 = arg383.doc.on("project-context", fn105);
  ((local719.clearHover = () => {
    !local719.railIds.length &&
      !local719.preview &&
      arg383.viewport.clearPreview();
  }),
    (local719.reselect = () => {
      local713 ||
        (fn107(),
        (local719.frame = null),
        (local719.params = null),
        (local719.stepMessage = "第 1 步：点击第一根真实边界梁。"),
        fn110());
    }));
  let fn108 = async () => {
      let local725 = ++local719.token;
      ((local719.preview = null),
        arg383.viewport.clearPreview(),
        (arg383.viewport.dimensions.boardPreview = null));
      let local726 = local716.querySelector(".board-surface-actions .primary");
      if (
        (local726 && (local726.disabled = true),
        local716.querySelector(".board-segment-summary")?.remove(),
        !local719.frame || !local719.params || !local719.valid)
      ) {
        local719.frame &&
          (fn47(arg383, local719.frame),
          fn106("请填写有效的板材尺寸、切角和固定件套数", true));
        return;
      }
      try {
        let local727 = profilePlacement_l(
          arg383,
          local719.frame,
          local719.params,
          {
            existing: local713,
            selectedPartKey: local719.selectedPartKey,
            pieceSettings: local719.draftPieceFasteners,
          },
        );
        (local719.materialId
          ? (local727.materialId = local719.materialId)
          : delete local727.materialId,
          (local727.productionRole = "board"));
        let local728 = await materialCatalog_w(local727);
        if (local725 !== local719.token || !local719.active) return;
        let local729 =
          !local719.selectedPartKey ||
          !local728.faces[0].boardSurface.pieceFasteners[
            local719.selectedPartKey
          ];
        local729 &&
          (local719.selectedPartKey = materialCatalog_s(
            local728.faces[0],
            local728.faces[0],
          ));
        let local730 = {
            ...arg383.doc.state,
            entities: [
              ...arg383.doc.state.entities.filter(
                (arg388) =>
                  arg388.id !== local727.id &&
                  arg388.boardSegment?.designId !== local727.id,
              ),
              ...local728.faces,
            ],
          },
          local731 =
            !local713 &&
            !local719.draftPieceFasteners &&
            local719.params.fastenerType === "shelf-support" &&
            local719.params.autoFasteners.counts.every(
              (arg389) => arg389 === 1,
            );
        (!local713 &&
          local719.params.fastenerType === "shelf-support" &&
          geometryCore_yb(local730, local728.faces[0], {
            excludeKeys: local719.editedPieceKeys,
          }),
          (local719.draftPieceFasteners = structuredClone(
            local728.faces[0].boardSurface.pieceFasteners,
          )),
          (local731 || local729) &&
            ((local719.params.autoFasteners = structuredClone(
              local719.draftPieceFasteners[
                local719.selectedPartKey ||
                  materialCatalog_s(local728.faces[0], local728.faces[0])
              ],
            )),
            fn110()));
        let local732 = geometryCore_xb(local730, local728.faces[0]);
        local719.preview = {
          ...local728,
          placements: local732,
        };
        let local733 = appLogger_m("select", {
          "aria-label": "当前分板",
        });
        for (let [local739, local740] of local728.faces.entries())
          local733.append(
            appLogger_m("option", {
              value: materialCatalog_s(local740, local728.faces[0]),
              text:
                "第 " +
                (local739 + 1) +
                " 块 · 连接件 " +
                local732.filter(
                  (arg390) =>
                    arg390.partKey ===
                    materialCatalog_s(local740, local728.faces[0]),
                ).length +
                " " +
                (local719.params.fastenerType === "slot-strip" ? "根" : "套") +
                "（下/右/上/左 " +
                local719.draftPieceFasteners[
                  materialCatalog_s(local740, local728.faces[0])
                ].counts.join("/") +
                "）",
            }),
          );
        ((local733.value = local719.selectedPartKey),
          (local733.onchange = () => {
            ((local719.selectedPartKey = local733.value),
              (local719.params.autoFasteners = structuredClone(
                local719.draftPieceFasteners[local733.value],
              )),
              fn110(),
              fn108());
          }),
          local716.querySelector(".board-piece-picker")?.remove(),
          local716.querySelector(".board-surface-actions")?.before(
            appLogger_m(
              "label",
              {
                class: "board-piece-picker",
              },
              appLogger_m("span", {
                text: "当前分板固定件",
              }),
              local733,
            ),
          ));
        let local734 = local716.querySelector(
          ".board-surface-actions .primary",
        );
        (local734 && (local734.disabled = false),
          (arg383.viewport.dimensions.boardPreview = local727),
          arg383.viewport.previewEntities(local728.faces, arg383.doc.state),
          arg383.ui.setMeasure(
            local719.params.width +
              " × " +
              local719.params.height +
              " × " +
              local719.params.thickness +
              " mm · " +
              local728.faces.length +
              " 块",
          ));
        let local735 = new THREE_9.Quaternion(...local727.quaternion),
          local736 = fn45(local727.position);
        for (let [local741, local742] of [
          [
            new THREE_9.Vector3(),
            new THREE_9.Vector3(local719.params.width, 0, 0),
          ],
          [
            new THREE_9.Vector3(),
            new THREE_9.Vector3(0, local719.params.height, 0),
          ],
        ])
          arg383.viewport.previewLine(
            local741.applyQuaternion(local735).add(local736),
            local742.applyQuaternion(local735).add(local736),
            14984486,
            {
              preserve: true,
              dashed: true,
              append: true,
            },
          );
        let local737 = local728.faces.slice(0, 8).map((arg391, arg392) => {
            let local743 = arg391.polygon.map((arg393) => arg393[0]),
              local744 = arg391.polygon.map((arg394) => arg394[1]);
            return (
              arg392 +
              1 +
              ": " +
              Number(
                (Math.max(...local743) - Math.min(...local743)).toFixed(1),
              ) +
              " × " +
              Number(
                (Math.max(...local744) - Math.min(...local744)).toFixed(1),
              ) +
              " mm"
            );
          }),
          local738 = appLogger_m("p", {
            class: "board-segment-summary",
            text:
              local737.join(" · ") +
              (local728.faces.length > 8
                ? " · 其余 " + (local728.faces.length - 8) + " 块"
                : ""),
          });
        (local716.querySelector(".board-surface-actions")?.before(local738),
          fn106(
            "预览 " +
              local728.faces.length +
              " 块 · " +
              profilePlacement_j(local727) +
              " · 自动件实际可放 " +
              local732.length +
              " " +
              (local719.params.fastenerType === "slot-strip" ? "根" : "套") +
              (local728.faces.length > 1 ? "；分板拼缝需另设支承" : "") +
              fn46(local728.faces[0], local732),
          ));
      } catch (local745) {
        local725 === local719.token && fn106(local745.message, true);
      }
    },
    fn109 = async () => {
      if (local719.preparing || local719.committing)
        throw Error("正在生成板材面，请稍候");
      if (!local719.valid || !local719.preview) throw Error("请先修正预览参数");
      local719.preparing = true;
      let local746 = local716.querySelector(".board-surface-actions .primary");
      local746 && (local746.disabled = true);
      let local747 = local719.token;
      try {
        let local748 = await profilePlacement_p(
          arg383,
          local719.frame,
          local719.params,
          {
            existing: local713,
            selectedPartKey: local719.selectedPartKey,
            pieceSettings: local719.draftPieceFasteners,
          },
        );
        if (!local719.active || local747 !== local719.token)
          throw Error("参数已变化，请重新确认预览");
        for (let local750 of local748.faces)
          (local719.materialId
            ? (local750.materialId = local719.materialId)
            : delete local750.materialId,
            (local750.productionRole = "board"));
        local719.committing = true;
        let local749;
        try {
          local749 = profilePlacement_q(arg383, local748, {
            existing: local713,
          });
        } finally {
          local719.committing = false;
        }
        if (!local713) {
          let local751 = local719.params;
          toolParameters_writeToolParameters("board-face", {
            mode: local751.mode,
            materialId: local719.materialId,
            thickness: local751.thickness,
            clearance: local751.clearance,
            autoCuts: local751.autoCuts,
            supportFace: local751.supportFace,
            autoFasteners: local721 || local751.autoFasteners,
          }).catch((arg395) =>
            console.warn("保存板面工具参数失败：" + arg395.message),
          );
        }
        (arg383.doc.select([local749]),
          fn105(),
          arg383.ui.message(
            "板材面已生成 " +
              local748.faces.length +
              " 块，自动连接件 " +
              local748.kits.length +
              " " +
              (local719.params.fastenerType === "slot-strip" ? "根" : "套") +
              fn46(local748.faces[0], local748.kits, local748.warnings),
          ));
      } finally {
        ((local719.preparing = false),
          local746?.isConnected &&
            (local746.disabled = !local719.valid || !local719.preview));
      }
    },
    fn110 = () => {
      (local716.replaceChildren(),
        local716.append(
          appLogger_m("p", {
            class: "board-surface-status",
            text: local719.stepMessage,
          }),
        ),
        !local713 &&
          !local719.frame &&
          local716.append(
            appLogger_m("button", {
              type: "button",
              class:
                "board-surface-card" +
                (local719.mode === "overlay" ? " active" : ""),
              text:
                local719.mode === "overlay"
                  ? "退出整个平台平铺，改选局部板"
                  : "平铺整个连续平台",
              onclick: () => {
                let local754 = local719.mode !== "overlay";
                (local719.reselect(),
                  (local719.mode = local754 ? "overlay" : "slot"),
                  (local719.userModeChanged = true),
                  (local719.stepMessage = local754
                    ? "平铺模式：点击同层平台的两根平行外边梁；中间隔梁由框架自动识别。"
                    : "局部模式：点击第一根边界梁，再点平行对边。"),
                  fn110());
              },
            }),
          ));
      let local752 = appLogger_m("select", {
        "aria-label": "板材材质",
      });
      local752.append(
        appLogger_m("option", {
          value: "",
          text: "普通板材 · 稍后指定材质",
        }),
      );
      for (let local755 of arg383.materials.list())
        local752.append(
          appLogger_m("option", {
            value: local755.id,
            text: local755.name,
          }),
        );
      if (
        ((local752.value = local719.materialId),
        (local752.onchange = () => {
          ((local719.materialId = local752.value),
            (local719.materialTouched = true),
            fn108());
        }),
        local716.append(
          appLogger_m(
            "label",
            {
              class: "board-material-choice",
            },
            appLogger_m("span", {
              text: "板材材质",
            }),
            local752,
          ),
        ),
        local719.frame && local719.params)
      ) {
        if (!local713 && local719.scopeOptions?.length > 1) {
          let local758 = appLogger_m("div", {
            style: "display:flex;gap:6px;margin:6px 0;flex-wrap:wrap;",
          });
          for (let local759 of local719.scopeOptions) {
            let local760 =
                Math.round((local759.outer[1] - local759.outer[0]) * 10) / 10,
              local761 =
                Math.round((local759.outer[3] - local759.outer[2]) * 10) / 10,
              local762 = local759 === local719.frame;
            local758.append(
              appLogger_m("button", {
                type: "button",
                class: "board-surface-card" + (local762 ? " active" : ""),
                style: "flex:1;padding:5px 8px;font-size:11px;",
                text:
                  (local759.openEdges?.length
                    ? "全高含开口平铺"
                    : "闭合框平铺") +
                  " " +
                  local760 +
                  "×" +
                  local761,
                onclick: () => {
                  local759 !== local719.frame && local719.pick(local759);
                },
              }),
            );
          }
          local716.append(local758);
        }
        let local756 = appLogger_m("div", {
          class: "board-editor-fields",
        });
        local716.append(local756);
        let local757 = profilePlacement_n(local756, local719.params, {
          modeDefaults: (arg396) => {
            if (
              (local719.frame.mergedOverlay ||
                local719.frame.openEdges?.length) &&
              arg396 !== "overlay"
            )
              throw Error(
                local719.frame.openEdges?.length
                  ? "开口两梁框架仅支持平铺固定"
                  : "跨格平台仅支持平铺固定",
              );
            return geometryCore_Gb(
              arg383.doc.state,
              arg383.connectionRecipes,
              local719.frame,
              arg396,
            );
          },
          onError: (arg397) => fn106(arg397.message, true),
          onChange: (arg398, arg399) => {
            if (
              (local719.mode !== arg398.mode &&
                ((local719.selectedPartKey = null),
                (local719.draftPieceFasteners = null),
                local719.editedPieceKeys.clear(),
                (local721 =
                  !local713 && arg398.fastenerType === "shelf-support"
                    ? structuredClone(arg398.autoFasteners)
                    : null)),
              (local719.mode = arg398.mode),
              (local719.params = arg398),
              (local719.valid = arg399),
              local719.selectedPartKey &&
                local719.draftPieceFasteners?.[local719.selectedPartKey])
            ) {
              let local764 =
                local719.draftPieceFasteners[local719.selectedPartKey];
              ((local764.enabled !== arg398.autoFasteners.enabled ||
                local764.counts.some(
                  (arg400, arg401) =>
                    arg400 !== arg398.autoFasteners.counts[arg401],
                )) &&
                local719.editedPieceKeys.add(local719.selectedPartKey),
                local721 &&
                  (local764.enabled !== arg398.autoFasteners.enabled &&
                    (local721.enabled = arg398.autoFasteners.enabled),
                  arg398.autoFasteners.counts.forEach((arg402, arg403) => {
                    arg402 !== local764.counts[arg403] &&
                      (local721.counts[arg403] = arg402);
                  })),
                (local719.draftPieceFasteners[local719.selectedPartKey] = {
                  version: 1,
                  enabled: arg398.autoFasteners.enabled,
                  counts: [...arg398.autoFasteners.counts],
                }));
            }
            let local763 = local716.querySelector(
              ".board-surface-actions .primary",
            );
            (local763 && (local763.disabled = !arg399), fn108());
          },
        });
        ((local719.params = local757.params),
          (local719.valid = local757.valid));
      }
      let local753 = appLogger_m(
        "div",
        {
          class: "board-surface-actions",
        },
        appLogger_m("button", {
          type: "button",
          text: "退出模式",
          onclick: fn105,
        }),
      );
      if (
        (local719.railIds.length &&
          !local713 &&
          local753.append(
            appLogger_m("button", {
              type: "button",
              text: "重选边梁",
              onclick: local719.reselect,
            }),
          ),
        local719.frame)
      ) {
        let local765 = appLogger_m("button", {
          type: "button",
          class: "primary",
          text: local713 ? "更新整个板面" : "生成板材面",
          onclick: async () => {
            try {
              await fn109();
            } catch (local766) {
              fn106(local766.message, true);
            }
          },
        });
        local753.prepend(local765);
      }
      local716.append(local753);
    };
  ((local719.pick = async (arg404) => {
    if (local719.preparing) throw Error("正在生成板材面，请稍候");
    if (!arg404?.profileIds?.length) throw Error("未找到真实四边型材框架");
    ((local719.frame = arg404),
      (local719.selectedPartKey = null),
      (local719.draftPieceFasteners = null),
      local719.editedPieceKeys.clear());
    let local767,
      local768 = "";
    try {
      local767 = geometryCore_Gb(
        arg383.doc.state,
        arg383.connectionRecipes,
        arg404,
        local719.mode,
      );
    } catch (local770) {
      if (local719.mode !== "slot") throw local770;
      ((local719.mode = "inset"),
        (local767 = geometryCore_Gb(
          arg383.doc.state,
          arg383.connectionRecipes,
          arg404,
          local719.mode,
        )),
        (local768 = "当前框架槽位不适配，已改用内嵌固定；"));
    }
    let local769 = await local720;
    if (!(!local719.active || local719.frame !== arg404)) {
      if (
        ((local719.params = {
          ...local767,
          autoFasteners: local767.autoFasteners || geometryCore_sb(),
        }),
        !local713 && local769?.mode === local719.mode)
      ) {
        if (
          (Number.isFinite(local769.clearance) &&
            local769.clearance >= 0 &&
            local769.clearance <= 100 &&
            local769.clearance * 2 === Math.round(local769.clearance * 2) &&
            (local719.params.clearance = local769.clearance),
          typeof local769.autoCuts == "boolean" &&
            (local719.params.autoCuts = local769.autoCuts),
          local719.mode === "overlay" &&
            Number.isFinite(local769.thickness) &&
            local769.thickness >= 0.5 &&
            local769.thickness <= 40 &&
            local769.thickness * 2 === Math.round(local769.thickness * 2) &&
            (local719.params.fastenerType === "acrylic-screw" ||
              local769.thickness > 10) &&
            (local719.params.thickness = local769.thickness),
          local719.mode === "inset" && local769.supportFace === "reverse")
        ) {
          let local772 = {
            12: 3,
            18: 7,
            21: 11,
          }[local767.thickness];
          local772 &&
            ((local719.params.supportFace = "reverse"),
            (local719.params.thickness = local772));
        }
        let local771 = local769.autoFasteners;
        if (
          typeof local771?.enabled == "boolean" &&
          Array.isArray(local771.counts) &&
          local771.counts.length === 4 &&
          local771.counts.every(
            (arg405) =>
              Number.isInteger(arg405) &&
              arg405 >= 0 &&
              arg405 <= (local719.mode === "slot" ? 1 : 20),
          )
        ) {
          let local773 =
            local767.fastenerType === "shelf-support" &&
            local771.enabled &&
            local771.counts.every((arg406) => arg406 === 0);
          !arg404.openEdges?.length &&
            !local773 &&
            (local719.params.autoFasteners = {
              version: 1,
              enabled: local771.enabled,
              counts: [...local771.counts],
            });
        }
        !local719.materialTouched &&
          local769.materialId &&
          arg383.materials
            .list()
            .some((arg407) => arg407.id === local769.materialId) &&
          (local719.materialId = local769.materialId);
      }
      ((local721 =
        !local713 && local767.fastenerType === "shelf-support"
          ? structuredClone(local719.params.autoFasteners)
          : null),
        (local719.stepMessage =
          local768 +
          "第 3 步：局部板面已确定；确认尺寸和安装方式即可生成，材质可稍后设置。"),
        fn110(),
        await fn108());
    }
  }),
    (local719.selectRail = async (arg408) => {
      if (local713) throw Error("正在修改原板材面，请使用当前参数更新");
      if (local719.preparing || local719.committing)
        throw Error("正在生成板材面，请稍候");
      if (
        (local719.railState !== arg383.doc.state && local719.reselect(),
        local719.frame && local719.reselect(),
        local719.railIds.includes(arg408))
      )
        return;
      let local774 = [...local719.railIds, arg408];
      if (local774.length === 1) {
        ((local719.railIds = local774),
          (local719.frameCandidates =
            local719.mode === "overlay"
              ? geometryCore_Fb(arg383.doc.state, {
                  cameraPosition: arg383.viewport.camera.position.toArray(),
                })
              : geometryCore_Eb(arg383.doc.state, {
                  cameraPosition: arg383.viewport.camera.position.toArray(),
                })),
          (local719.stepMessage =
            "第 2 步：已选第一根边界梁；请点同平面的平行对边。"),
          (arg383.viewport.boardPickRailIds = new Set(local774)),
          arg383.viewport.highlight?.(),
          fn110());
        return;
      }
      let local775 = [...fn43(local719.frameCandidates || [], local774)];
      if (local774.length === 2) {
        let local776 = geometryCore_Cb(
          arg383.doc.state,
          local774[0],
          local774[1],
          {
            cameraPosition: arg383.viewport.camera.position.toArray(),
          },
        );
        if (local776) {
          let fn111 = (arg409) =>
              (arg409.outer[1] - arg409.outer[0]) *
              (arg409.outer[3] - arg409.outer[2]),
            local777 = local775.length ? Math.max(...local775.map(fn111)) : 0;
          (!local775.length ||
            (local719.mode === "overlay" && fn111(local776) > local777 + 1)) &&
            (local775.push(local776),
            (!local775.length || local719.mode !== "overlay") &&
              (local719.mode = "overlay"));
        }
      }
      if (!local775.length)
        throw Error(
          local774.length === 2
            ? "这两根梁不是同一板框的平行对边；请重选第二根。"
            : "这根梁不属于已选局部范围；请点相邻侧边。",
        );
      if (
        ((local719.railIds = local774),
        (local719.candidates = local775),
        (arg383.viewport.boardPickRailIds = new Set(local774)),
        arg383.viewport.highlight?.(),
        local719.mode === "overlay" &&
          new Set(
            local775.map(
              (arg410) =>
                arg410.axes.n
                  .map((arg411) => Math.round(arg411 * 1000))
                  .join(",") +
                "|" +
                Math.round(arg410.plane * 10),
            ),
          ).size === 1)
      ) {
        let local778 = [...local775].sort(
          (arg412, arg413) =>
            (arg413.outer[1] - arg413.outer[0]) *
              (arg413.outer[3] - arg413.outer[2]) -
            (arg412.outer[1] - arg412.outer[0]) *
              (arg412.outer[3] - arg412.outer[2]),
        );
        ((local719.scopeOptions = local778.length > 1 ? local778 : null),
          await local719.pick(local778[0]));
        return;
      }
      if (local775.length === 1) {
        await local719.pick(local775[0]);
        return;
      }
      ((local719.stepMessage =
        local719.mode === "overlay"
          ? "两根边梁对应多个工作平面；请点一根同层侧边确认板面方向。"
          : "存在多个合法局部范围；请点一根相邻侧边缩小范围。"),
        fn47(arg383, local775[0]),
        fn110());
    }),
    (local719.hover = (arg414) => {
      if (!local719.candidates.length || local719.frame) return;
      let local779 = arg383.viewport.hit(arg414.x, arg414.y),
        local780 = local779?.object?.userData?.entityId,
        local781 =
          local719.candidates.find((arg415) =>
            arg415.profileIds.includes(local780),
          ) || local719.candidates[0];
      local719.hoverFrame !== local781 &&
        ((local719.hoverFrame = local781), fn47(arg383, local781));
    }),
    (arg383.boardMode = local719),
    fn110(),
    arg383.input.activate("board-surface"),
    local713
      ? fn108()
      : (local720.then((arg416) => {
          local719.active &&
            !local719.userModeChanged &&
            !local719.railIds.length &&
            !local719.frame &&
            ["slot", "inset", "overlay"].includes(arg416?.mode) &&
            ((local719.mode = arg416.mode), fn110());
        }),
        arg383.ui.message(
          "板材面：先点一根边界梁，再点同平面平行对边；多个局部范围时继续点侧边。",
        )));
}
function activate_2(arg417) {
  (arg417.registerTool("board-surface", (arg418) =>
    fn44(arg418, {
      controller: arg418.boardMode,
    }),
  ),
    arg417.registerCommand({
      id: "main.panel-slot",
      label: "板材面",
      execute: () => fn48(arg417.viewport.app),
    }),
    arg417.registerCommand({
      id: "board.machining",
      label: "板件加工",
      execute: async () => {
        let local783 = arg417.viewport.app,
          {
            openBoardMachiningDialog: local784,
            selectedMachinableBoard: local785,
          } = await import("../../modules/ui/board-machining-dialog.js"),
          local786 = local785(local783);
        if (!local786) {
          local783.ui.message("请先选中一块板件，再点击板件加工", true);
          return;
        }
        try {
          local784(local783, local786);
        } catch (local787) {
          local783.ui.message(local787.message, true);
        }
      },
    }));
  for (let local788 of ["panel"])
    arg417.registerTool(local788, (arg419) =>
      arg417.tools.kit.drawTool(arg419, {
        mode: local788,
      }),
    );
  arg417.registerTool("line", fn34);
  let local782 = [
    ["freehand", "手绘", fn8],
    [
      "arc.center",
      "圆心弧",
      (arg420) =>
        fn6(arg420, {
          mode: "arc.center",
        }),
    ],
    [
      "arc.two",
      "两点弧",
      (arg421) =>
        fn6(arg421, {
          mode: "arc.two",
        }),
    ],
    [
      "arc.three",
      "三点弧",
      (arg422) =>
        fn6(arg422, {
          mode: "arc.three",
        }),
    ],
    [
      "arc.sector",
      "扇形",
      (arg423) =>
        fn6(arg423, {
          mode: "arc.sector",
        }),
    ],
    [
      "rotated-rectangle",
      "旋转矩形",
      (arg424) =>
        fn7(arg424, {
          mode: "rotated-rectangle",
        }),
    ],
    [
      "polygon",
      "正多边形",
      (arg425) =>
        fn7(arg425, {
          mode: "polygon",
        }),
    ],
    ["offset", "偏移", fn9],
    ["eraser", "橡皮擦", fn19],
    ["scale", "缩放", fn20],
    ["flip", "翻转", fn21],
    ["measure", "卷尺 / 参考线", fn22],
    ["paint", "油漆桶", fn23],
  ];
  for (let [local789, local790, local791] of local782)
    (arg417.registerTool(local789, local791),
      arg417.registerCommand({
        id: local789,
        label: local790,
        execute: () => arg417.tools.activate(local789),
      }));
  for (let local792 of ["rectangle", "circle"])
    (arg417.registerTool(local792, (arg426) =>
      fn33(arg426, {
        mode: local792,
      }),
    ),
      arg417.registerCommand({
        id: local792,
        label: local792 === "circle" ? "圆形面 C" : "矩形面 R",
        execute: () => arg417.tools.activate(local792),
      }));
  (arg417.registerTool("face.pushpull", fn35),
    arg417.registerCommand({
      id: "pushpull",
      label: "推拉 P",
      execute: () => {
        let local793 = arg417.document.read(),
          local794 = local793.entities.filter((arg427) =>
            arg417.document.selection().includes(arg427.id),
          );
        return local794.length === 1 &&
          local794[0].type === "component" &&
          local793.definitions[local794[0].componentId]?.kind === "profile"
          ? arg417.tools.activate("profile-stretch", {
              id: local794[0].id,
            })
          : arg417.tools.activate("face.pushpull");
      },
    }),
    arg417.registerContextAction({
      id: "pushpull",
      label: "轮廓 / 块体推拉",
      shortcut: "P",
      enabled: () =>
        arg417.document
          .read()
          .entities.some(
            (arg428) =>
              arg417.document.selection().includes(arg428.id) &&
              ["face", "panel"].includes(arg428.type) &&
              !arg428.locked,
          ),
    }),
    arg417.registerCommand({
      id: "component.create",
      label: "创建组件…",
      execute: async () => {
        let local795 = arg417.viewport.app;
        local795.input.activate("select");
        let local796 = local795.doc.state,
          local797 = arg417.document.selection(),
          local798 = await arg417.ui.form({
            title: "创建可复用组件",
            fields: [
              {
                name: "name",
                label: "组件名称",
                type: "text",
                value: "自建组件",
              },
            ],
          });
        if (local798) {
          if (
            local795.doc.state !== local796 ||
            JSON.stringify(arg417.document.selection()) !==
              JSON.stringify(local797)
          )
            throw Error("工程或选择已变化，请重新创建组件");
          (await geometryBake_b(local795, local798.name),
            arg417.ui.message(
              "已创建组件，可从“项目组件”再次放置或导出.alupart",
            ));
        }
      },
    }),
    arg417.registerContextAction({
      id: "component.create",
      label: "创建可复用组件…",
      enabled: () => arg417.document.selection().length > 0,
    }),
    arg417.registerCommand({
      id: "component.project",
      label: "项目组件…",
      execute: async () => {
        let local799 = arg417.viewport.app,
          local800 = local799.doc.state,
          local801 = Object.values(local800.definitions).filter(
            (arg429) => arg429.reusable,
          );
        if (!local801.length)
          throw Error("当前工程还没有自建组件，请选择块体并创建组件");
        let local802 = await arg417.ui.form({
          title: "放置项目组件",
          fields: [
            {
              name: "id",
              label: "组件",
              options: local801.map((arg430) => ({
                value: arg430.id,
                label: arg430.name,
              })),
              value: local801[0].id,
            },
          ],
        });
        if (local802) {
          if (local799.doc.state !== local800)
            throw Error("工程已变化，请重新选择项目组件");
          let local803 = local799.doc.state.definitions[local802.id];
          if (!local803) throw Error("组件定义已更改");
          ((local799.activeDefinition = local803),
            arg417.tools.activate("part", {
              definition: local803,
            }));
        }
      },
    }));
  for (let local804 of ["move", "rotate"])
    arg417.registerTool(local804, (arg431) =>
      arg417.tools.kit.transformTool(arg431, {
        mode: local804,
      }),
    );
  for (let [local805, local806] of [
    ["line", "线段"],
    ["panel", "矩形面板"],
    ["move", "移动"],
    ["rotate", "旋转"],
  ])
    arg417.registerCommand({
      id: local805,
      label: local806,
      execute: () => arg417.tools.activate(local805),
    });
  (arg417.registerTool("rotate-x", (arg432) =>
    arg417.tools.kit.transformTool(arg432, {
      mode: "rotate",
      fixedAxis: [1, 0, 0],
    }),
  ),
    arg417.registerCommand({
      id: "rotate.x",
      label: "绕 X 轴旋转",
      execute: () => arg417.tools.activate("rotate-x"),
    }),
    arg417.registerTool("pegboard-place", (arg433, { definition: arg434 }) => {
      let local807 = arg417.THREE,
        local808 = arg434.pegboard,
        local809 = [];
      if (!arg433.doc.state.entities.length) {
        let local810 = arg433.viewport,
          local811 = local810.controls.target,
          local812 = local810.camera.position.clone().sub(local811).normalize(),
          local813 = Math.max(local808.width, local808.height) * 2.8;
        (local810.camera.position
          .copy(local811)
          .addScaledVector(local812, Math.max(local813, 220)),
          local810.controls.update(),
          local810.updateClipping(true));
      }
      let fn114 = () => {
          arg433.viewport.clearPreview();
          for (let local814 of local809) local814.remove();
          local809.length = 0;
        },
        fn115 = (arg435, arg436, arg437) => {
          let local815 = document.createElement("span"),
            local816 = arg433.viewport.project(arg436);
          ((local815.className = "pegboard-placement-label"),
            (local815.dataset.kind = arg437),
            (local815.textContent = arg435),
            (local815.style.left = local816.x + "px"),
            (local815.style.top = local816.y + "px"),
            arg433.viewport.el.append(local815),
            local809.push(local815));
        },
        fn116 = (arg438) => {
          (fn114(), arg433.viewport.previewComponent(arg434, arg438));
          let local817 = new local807.Vector3(
              ...local808.centers[0],
              local808.thickness + 0.5,
            ).add(arg438),
            local818 = local817
              .clone()
              .add(new local807.Vector3(local808.pitchX, 0, 0)),
            local819 = local817
              .clone()
              .add(new local807.Vector3(0, local808.pitchY, 0));
          (local808.countX > 1 &&
            arg433.viewport.previewLine(local817, local818, 16098851, {
              preserve: true,
              dashed: true,
            }),
            local808.countY > 1 &&
              arg433.viewport.previewLine(local817, local819, 16098851, {
                preserve: true,
                dashed: true,
                append: local808.countX > 1,
              }),
            local808.countX > 1 &&
              fn115(
                "X " + local808.pitchX + " mm",
                local817.clone().lerp(local818, 0.5),
                "x",
              ),
            local808.countY > 1 &&
              fn115(
                "Y " + local808.pitchY + " mm",
                local817.clone().lerp(local819, 0.5),
                "y",
              ),
            fn115(
              local808.centers.length + " 孔",
              arg438
                .clone()
                .add(
                  new local807.Vector3(
                    local808.width * 0.5,
                    local808.height * 0.5,
                    local808.thickness + 1,
                  ),
                ),
              "count",
            ),
            arg433.ui.setMeasure(
              local808.width +
                " × " +
                local808.height +
                " × " +
                local808.thickness +
                " mm · " +
                local808.centers.length +
                " 孔",
            ));
        };
      return {
        hint: "洞洞板：移动鼠标预览孔阵及中心距，单击左下角放置；Esc 取消",
        move(arg439) {
          fn116(arg439.point);
        },
        up(arg440) {
          if (arg440.invalidConstraint) throw Error(arg440.label);
          let local820 = arg417.model.entity("component", {
            name: arg434.name,
            componentId: arg434.id,
            position: arg440.point.toArray(),
            color: materialCatalog_q(local808.material),
          });
          (arg417.document.transact("放置洞洞板", (arg441) => {
            ((arg441.definitions[arg434.id] = arg434),
              arg441.entities.push(local820));
          }),
            arg417.document.select([local820.id]),
            fn114(),
            arg433.input.activate("select"),
            arg417.ui.message(
              "已放置 " + local808.centers.length + " 孔洞洞板",
            ));
        },
        cancel: fn114,
        deactivate: fn114,
        suspend: fn114,
        resume() {
          arg433.input.update();
        },
      };
    }));
  let fn112 = () => {
      let local821 = arg417.document.selection(),
        local822 = arg417.viewport.app.doc.state;
      if (local821.length !== 1) return null;
      let local823 = local822.entities.find(
        (arg442) => arg442.id === local821[0],
      );
      return local823 &&
        ((local823.type === "component" &&
          local822.definitions[local823.componentId]?.pegboard) ||
          (["panel", "face"].includes(local823.type) &&
            !(local823.type === "face" && Math.abs(local823.depth) < 1e-8)))
        ? local823
        : null;
    },
    fn113 = (arg443) => {
      if (arg443.scale?.some((arg444) => Math.abs(arg444 - 1) > 1e-8))
        throw Error(
          "洞洞板已缩放，图纸坐标无法与实体一致；请撤销缩放或重新按参数生成",
        );
    };
  arg417.registerCommand({
    id: "main.panel-contour",
    label: "洞洞板",
    execute: async () => {
      let local824 = arg417.viewport.app,
        fn117 = () => {
          let local826 = fn112();
          if (!local826 || local826.locked || local826.hidden) return null;
          let local827 =
              local824.doc.state.definitions[local826.componentId]?.pegboard ||
              null,
            local828 = local826.type === "face" ? local826.polygon : null,
            local829 =
              local826.type === "panel"
                ? local826.size[0]
                : local828
                  ? Math.max(...local828.map((arg445) => arg445[0])) -
                    Math.min(...local828.map((arg446) => arg446[0]))
                  : null,
            local830 =
              local826.type === "panel"
                ? local826.size[1]
                : local828
                  ? Math.max(...local828.map((arg447) => arg447[1])) -
                    Math.min(...local828.map((arg448) => arg448[1]))
                  : null,
            local831 =
              local826.type === "panel"
                ? local826.size[2]
                : local826.type === "face"
                  ? Math.abs(local826.depth)
                  : null,
            local832 = local826.materialId || "",
            local833 = local832.startsWith("aluminum-")
              ? "metal"
              : local832.startsWith("acrylic-")
                ? "acrylic"
                : "wood",
            local834 = local827 ||
              local826.pegboard || {
                width: local829,
                height: local830,
                thickness: local831,
                material: local833,
              };
          return {
            entity: local826,
            original: local827,
            fixedBoard: !local827,
            initial: local834,
          };
        },
        local825 = fn117();
      await fn42(
        arg417,
        local825?.initial || null,
        async (arg449, arg450, arg451) => {
          if (arg450.aborted) return;
          let local835 = arg451 === void 0 ? fn117() : arg451,
            local836 = local835?.entity || null,
            local837 = local835?.original || null,
            local838 = local824.doc.state;
          if (local836 && !local837) {
            if (arg449.holeMode !== "through")
              throw Error("已有板件原位开孔目前仅支持通孔");
            let local840 = structuredClone(local836);
            if (
              ((local840.pegboard = arg449),
              materialCatalog_m(local840),
              local824.doc.state !== local838)
            )
              throw Error("工程在生成期间已变化，请重新打开洞洞板");
            (arg417.document.transact("原位洞洞化板件", (arg452) => {
              let local841 = arg452.entities.find(
                (arg453) => arg453.id === local836.id,
              );
              if (!local841 || local841.locked || local841.hidden)
                throw Error("待修改的板件已变化");
              local841.pegboard = arg449;
            }),
              arg417.document.select([local836.id]),
              arg417.ui.message(
                "已在原板原位生成 " +
                  arg449.centers.length +
                  " 孔，板件编号与配件归属保持不变",
              ));
            return;
          }
          let local839 = await materialCatalog_p(arg449);
          if (!arg450.aborted) {
            if (local824.doc.state !== local838)
              throw Error("工程在生成期间已变化，请重新打开洞洞板");
            if (local836) {
              let local842 = local824.doc.state.entities.find(
                (arg454) => arg454.id === local836.id,
              );
              if (!local842 || local842.componentId !== local836.componentId)
                throw Error("待修改的洞洞板已变化");
              if (local842.locked || local842.hidden)
                throw Error("请先解除洞洞板的锁定或隐藏，再修改参数");
              (fn113(local842),
                arg417.document.transact("修改洞洞板", (arg455) => {
                  arg455.definitions[local839.id] = local839;
                  let local843 = arg455.entities.find(
                    (arg456) => arg456.id === local836.id,
                  );
                  ((local843.componentId = local839.id),
                    (local843.name = local839.name),
                    (local843.color = materialCatalog_q(arg449.material)));
                }),
                arg417.document.select([local836.id]),
                arg417.ui.message(
                  "洞洞板已更新为 " + arg449.centers.length + " 孔",
                ));
            } else
              arg417.tools.activate("pegboard-place", {
                definition: local839,
              });
          }
        },
        {
          fixedBoard: !!local825?.fixedBoard,
          resolveTarget: fn117,
        },
      );
    },
  });
  for (let [local844, local845] of [
    ["pegboard.export-dxf", "DXF"],
    ["pegboard.export-pdf", "PDF"],
  ])
    arg417.registerCommand({
      id: local844,
      label: "导出洞洞板" + local845 + "加工图",
      execute: async () => {
        let local846 = arg417.viewport.app.doc.state,
          local847 = fn112();
        if (
          !local847?.pegboard &&
          !local846.definitions[local847?.componentId]?.pegboard
        )
          throw Error("请先选择一块洞洞板");
        let local848 = local846.definitions[local847.componentId],
          local849 = local847.pegboard || local848.pegboard,
          local850 =
            "洞洞板-" +
            local849.width +
            "x" +
            local849.height +
            "-" +
            local849.centers.length +
            "孔",
          local851 = local845.toLowerCase(),
          local852 = local850 + "." + local851,
          local853 = null;
        if (local847.pegboard) {
          let local854 = panelGeometry_d(local846);
          if (
            ((local853 = local854.boards.find(
              (arg457) => arg457.entityId === local847.id,
            )),
            !local853)
          )
            throw Error(
              local854.issues.find((arg458) => arg458.entityId === local847.id)
                ?.reason || "板件生产预检失败",
            );
          if (local845 === "PDF")
            throw Error("原位板件 PDF 需包含原有异形轮廓，请使用完整板件 DXF");
        } else fn113(local847);
        return reportAccess_runReportExport(local846, {
          format: local851,
          name: local852,
          generate: () =>
            local845 === "PDF"
              ? {
                  html: fn40(local848),
                }
              : {
                  data: local847.pegboard
                    ? panelGeometry_j(local853)
                    : fn39(local848),
                },
          legacy: (arg459) =>
            local845 === "PDF"
              ? (window.desktop?.exportDrawingPdf?.(local852, arg459.html) ??
                Promise.reject(Error("PDF 导出需要桌面工作台")))
              : arg417.files.exportText(local852, arg459.data),
        });
      },
    });
  (arg417.registerContextAction({
    id: "main.panel-contour",
    label: "修改洞洞板参数…",
    enabled: () => {
      let local855 = fn112();
      return !!local855 && !local855.locked && !local855.hidden;
    },
  }),
    arg417.registerContextAction({
      id: "pegboard.export-dxf",
      label: "洞洞板 DXF 加工图",
      enabled: () => !!fn112(),
    }),
    arg417.registerContextAction({
      id: "pegboard.export-pdf",
      label: "洞洞板 PDF 加工图",
      enabled: () => !!fn112(),
    }));
}
export { activate_2 as activate };
