// 内置插件：profile-edit · 型材断面编辑 v0.2.0
// 职责：右键 / P 激活断面推拉，固定对端定长；断面四点辅助 M 对点移动。
// 依赖：profiles, modeling；API 契约见 docs/plugin-api.md

import { computeProfileEndClearance as profileClearance_computeProfileEndClearance } from "../../modules/geometry/profile-clearance.js";
import { findCoplanarJoint as profileSection_findCoplanarJoint } from "../../modules/geometry/profile-section.js";
import {
  La as geometryCore_La,
  O as geometryCore_O,
  Q as geometryCore_Q,
  R as geometryCore_R,
} from "../../modules/geometry/geometry-core.js";
import {
  formatMillimeterValue as numberValidation_formatMillimeterValue,
  formatSignedMillimeter as numberValidation_formatSignedMillimeter,
  parseLengthMm as numberValidation_parseLengthMm,
  parseOffsetMm as numberValidation_parseOffsetMm,
} from "../../modules/core/number-validation.js";
import "../../modules/materials/material-catalog.js";
import "../../modules/geometry/model-transforms.js";
import "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
import * as THREE from "three";
function fn1(arg1, arg2) {
  let local1 = new THREE.Quaternion(...arg1.quaternion).normalize(),
    local2 = new THREE.Vector3(...arg1.position),
    local3 = new THREE.Vector3(0, 0, 1).applyQuaternion(local1),
    local4 = Number(arg1.length ?? arg2.shaftGuardSpec.lengthMm);
  return {
    q: local1,
    start: local2,
    axis: local3,
    end: local2.clone().addScaledVector(local3, local4),
  };
}
function fn2(arg3, arg4, arg5) {
  let local5 = arg3.objects.get(arg4.id);
  local5 &&
    (local5.position.fromArray(arg4.position),
    (local5.scale.z = Math.max(0.0001, arg4.length / arg5)),
    local5.updateMatrixWorld(true),
    (arg3.clipBounds = null),
    arg3.highlight(),
    arg3.profileHandles.rebuild(arg4),
    arg3.style?.updateShadowBounds());
}
function fn3(arg6, { id: arg7 }) {
  let local6,
    local7,
    local8,
    local9 = false,
    local10 = null,
    local11 = null,
    local12 = null,
    local13 = 0,
    local14 = null,
    local15 = 1 / 0,
    fn4 = (arg8) =>
      local9
        ? 1 / 0
        : profileClearance_computeProfileEndClearance(
            arg6.doc.state,
            local6,
            local7,
            arg8,
          ),
    local16 = arg6.viewport,
    local17 = {
      selectionTarget: arg7,
      exclude: [arg7],
      hint: "拖动断面箭头伸缩 · 数值框输入增量（+加长 / -缩短） · Esc 取消",
      start() {
        ((local6 = structuredClone(
          arg6.doc.state.entities.find((arg9) => arg9.id === arg7),
        )),
          (local7 = arg6.doc.state.definitions[local6.componentId]),
          (local9 = local7?.shaftGuardSpec?.kind === "shaft"),
          local9
            ? ((local13 = Number(local7.shaftGuardSpec.lengthMm)),
              (local6.length = local13),
              (local8 = fn1(local6, local7)))
            : ((local8 = geometryCore_O(local6, local7)),
              (local13 = Number(local6.length)),
              geometryCore_Q(local6, local7, 1, local13)),
          local16.setProfileHandles(arg7, true),
          arg6.ui.setMeasureMode?.("推拉增量"),
          fn5(0, local13));
      },
      down(arg10, arg11) {
        if (local11) return;
        let local18 = local16.handleAt(
          arg6.input.pointer.x,
          arg6.input.pointer.y,
        );
        if (!local18 || local18.id !== arg7) return;
        ((local14 = null), (local10 = local18.end));
        let local19 = local8.axis.clone().multiplyScalar(local10 ? 1 : -1),
          local20 = (local10 ? local8.end : local8.start).clone();
        (local16.setRay(arg6.input.pointer.x, arg6.input.pointer.y),
          (local11 = {
            origin: local20,
            axis: local19,
            start: geometryCore_R(
              local16.ray.ray,
              local20,
              local19,
              local16.camera.getWorldDirection(new THREE.Vector3()),
            ),
          }),
          (local15 = fn4(local10)),
          fn5(0, local13));
      },
      move(arg12) {
        if (!local11) return;
        local16.setRay(arg6.input.pointer.x, arg6.input.pointer.y);
        let local21 = geometryCore_R(
          local16.ray.ray,
          local11.origin,
          local11.axis,
          local16.camera.getWorldDirection(new THREE.Vector3()),
        );
        if (local21 === null || local11.start === null) {
          arg6.ui.message("当前视角沿着轴线，请输入增量，或换角度再拖动");
          return;
        }
        ((local21 -= local11.start),
          arg12.id &&
            arg12.id !== arg7 &&
            ((local21 = arg12.point
              .clone()
              .sub(local11.origin)
              .dot(local11.axis)),
            (arg12.label = "沿轴参考 " + arg12.label)));
        let local22 = false;
        local21 > local15 && ((local21 = local15), (local22 = true));
        let local23 = local13 + local21;
        if (local9) {
          if (!Number.isFinite(local23) || local23 < 10 || local23 > 1000000) {
            ((local12 = null),
              fn2(local16, local6, local13),
              arg6.ui.setMeasure(""),
              arg6.ui.setMeasureTotal?.("长度超出范围"));
            return;
          }
          let local24 = Math.round(local23 * 2) / 2,
            local25 = local24 - local13,
            local26 = new THREE.Vector3(...local6.position)
              .addScaledVector(local8.axis, local10 ? 0 : -local25)
              .toArray();
          ((local12 = {
            ...local6,
            position: local26,
            length: local24,
          }),
            fn2(local16, local12, local13),
            fn5(local24 - local13, local24));
          return;
        }
        try {
          if (
            ((local12 = geometryCore_Q(local6, local7, local10, local23)),
            (local17.snapFeedback = null),
            arg6.input.snap)
          ) {
            let local27 = profileSection_findCoplanarJoint(arg6.doc.state, {
              source: local12,
              ends: [local10],
              axis: local11.axis,
              referenceId: arg12.id,
              linkSeedId: arg7,
              previousTargetId: local14,
              excludeIds: [arg7],
              tolerance: local16.style?.settings.profileSnapDistance ?? 5,
            });
            if (local27) {
              let local28 = geometryCore_Q(
                  local6,
                  local7,
                  local10,
                  local12.length + local27.delta.dot(local11.axis),
                ),
                local29 = profileSection_findCoplanarJoint(arg6.doc.state, {
                  source: local28,
                  ends: [local10],
                  axis: local11.axis,
                  referenceId: local27.targetId,
                  linkSeedId: arg7,
                  excludeIds: [arg7],
                  tolerance: local16.style?.settings.profileSnapDistance ?? 5,
                });
              local29?.targetId === local27.targetId &&
                Math.abs(local29.distanceMm) <= 0.001 &&
                ((local12 = local28), (local17.snapFeedback = local29));
            }
          }
          (local12.length - local13 > local15 + 0.000001 &&
            ((local12 = geometryCore_Q(
              local6,
              local7,
              local10,
              local13 + local15,
            )),
            (local17.snapFeedback = null),
            (local22 = true)),
            (local14 = local17.snapFeedback?.targetId || null),
            local16.previewProfileEdit(local12),
            fn5(local12.length - local13, local12.length),
            local22 &&
              arg6.ui.setMeasureTotal?.(
                "总长 " +
                  numberValidation_formatMillimeterValue(local12.length) +
                  " mm · 已贴到端面，不能再延伸",
              ));
        } catch {
          ((local12 = null),
            (local17.snapFeedback = null),
            (local14 = null),
            local16.previewProfileEdit(local6),
            arg6.ui.setMeasure(""),
            arg6.ui.setMeasureTotal?.("长度超出范围"));
        }
      },
      up(arg13, arg14, arg15) {
        local11 &&
          (arg15 > 4 || local11.clickMode
            ? (local17.move(arg13),
              local12
                ? fn6(local12.length - local13)
                : arg6.ui.message("当前长度无效，请重新拖动或输入增量", true))
            : (local11.clickMode = true));
      },
      value(arg16) {
        if (local10 === null) throw Error("请先点击要伸缩的那一端箭头");
        let local30 = numberValidation_parseOffsetMm(arg16),
          local31 = fn4(local10);
        (local30 > local31 &&
          ((local30 = local31),
          arg6.ui.message(
            "前方有型材，已按端面齐平截止：最多加长 " +
              numberValidation_formatMillimeterValue(local31) +
              " mm",
          )),
          fn6(local30));
      },
      cancel() {
        ((local11 = null),
          (local12 = null),
          (local14 = null),
          (local17.snapFeedback = null),
          local16.clearProfileSnapFeedback(),
          arg6.ui.hideFloatingMeasure?.(),
          local16.setProfileHandles(null, false),
          local16.sync(),
          arg6.ui.setMeasureMode?.("尺寸"),
          arg6.ui.setMeasure(""),
          arg6.ui.setMeasureTotal?.(""));
      },
      deactivate() {
        ((local14 = null),
          (local17.snapFeedback = null),
          local16.clearProfileSnapFeedback(),
          arg6.ui.hideFloatingMeasure?.(),
          local16.setProfileHandles(null, false),
          arg6.ui.setMeasureMode?.("尺寸"),
          arg6.ui.setMeasureTotal?.(""));
      },
    };
  function fn5(arg17, arg18) {
    (arg6.ui.setMeasure(numberValidation_formatSignedMillimeter(arg17)),
      arg6.ui.setMeasureTotal?.(
        "总长 " + numberValidation_formatMillimeterValue(arg18) + " mm",
      ),
      local10 !== null &&
        local16.project &&
        arg6.ui.floatingMeasure?.(
          local16.project(local10 ? local8.end : local8.start),
          numberValidation_formatSignedMillimeter(arg17),
          "总长 " + numberValidation_formatMillimeterValue(arg18) + " mm",
        ));
  }
  function fn6(arg19) {
    if (local9) {
      let local35 = numberValidation_parseLengthMm(local13 + arg19, {
        min: 10,
        max: 1000000,
      });
      (geometryCore_La(arg6.doc, arg7, local35, local10 ? "start" : "end"),
        (local6 = structuredClone(
          arg6.doc.state.entities.find((arg20) => arg20.id === arg7),
        )),
        (local7 = arg6.doc.state.definitions[local6.componentId]),
        (local13 = Number(local7.shaftGuardSpec.lengthMm)),
        (local6.length = local13),
        (local8 = fn1(local6, local7)),
        (local11 = null),
        (local12 = null),
        (local10 = null),
        (local14 = null),
        (local17.snapFeedback = null),
        local16.clearProfileSnapFeedback(),
        arg6.ui.hideFloatingMeasure?.(),
        local16.setProfileHandles(arg7, true),
        fn5(0, local13));
      return;
    }
    let local32 = numberValidation_parseLengthMm(local13 + arg19, {
        max: Math.min(local7.maxLength || 1000000, 1000000),
      }),
      local33 = local13 + fn4(local10);
    local32 > local33 + 0.000001 &&
      (local32 = Math.round((local33 + 0.001) * 1000) / 1000);
    let local34 = geometryCore_Q(local6, local7, local10, local32);
    (arg6.doc.transact("型材断面推拉", (arg21) => {
      let local36 = arg21.entities.find((arg22) => arg22.id === arg7);
      if (!local36 || local36.locked) throw Error("型材不可编辑");
      Object.assign(local36, local34);
    }),
      (local6 = structuredClone(local34)),
      (local13 = local34.length),
      (local8 = geometryCore_O(local6, local7)),
      (local11 = null),
      (local12 = null),
      (local10 = null),
      (local14 = null),
      (local17.snapFeedback = null),
      local16.clearProfileSnapFeedback(),
      arg6.ui.hideFloatingMeasure?.(),
      local16.setProfileHandles(arg7, true),
      fn5(0, local13));
  }
  return local17;
}
function activate_2(arg23) {
  let fn7 = (arg24, arg25) =>
      arg25.type === "component" &&
      !arg25.locked &&
      !arg25.hidden &&
      (arg24.definitions[arg25.componentId]?.kind === "profile" ||
        arg24.definitions[arg25.componentId]?.shaftGuardSpec?.kind === "shaft"),
    fn8 = () => {
      let local37 = arg23.document.read(),
        local38 = arg23.document.selection();
      return local37.entities.filter(
        (arg26) => local38.includes(arg26.id) && fn7(local37, arg26),
      );
    };
  (arg23.registerTool("profile-stretch", (arg27, arg28) => fn3(arg27, arg28)),
    arg23.registerCommand({
      id: "profile.stretch",
      label: "型材 / 光轴推拉 P",
      execute: () => {
        let local39 = fn8();
        if (local39.length !== 1 || arg23.document.selection().length !== 1)
          throw Error(
            "请先选中一根未锁定的直型材或光轴；组内可右键直接选择杆件",
          );
        arg23.tools.activate("profile-stretch", {
          id: local39[0].id,
        });
      },
    }),
    arg23.registerContextAction({
      id: "profile.stretch",
      label: "型材 / 光轴推拉",
      shortcut: "P",
      enabled: () =>
        fn8().length === 1 && arg23.document.selection().length === 1,
    }),
    arg23.registerContextAction({
      id: "move",
      label: "点对点移动 / 吸附",
      shortcut: "M",
      enabled: () => arg23.document.selection().length > 0,
    }));
}
export { activate_2 as activate };
