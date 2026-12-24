// 内置插件：dimensions · 点对点尺寸标注 v0.1.0
// 职责：D 创建持久尺寸标注；T 仍为临时测量。标注保存语义端点，引用对象移动后自动更新。
// 依赖：modeling；API 契约见 docs/plugin-api.md

import {
  createBatchDimensionsAlongBaseline as dimensionAnchors_createBatchDimensionsAlongBaseline,
  collectAutoDimensionGroups as dimensionAnchors_collectAutoDimensionGroups,
} from "../../modules/ui/dimension-anchors.js";
import {
  d as dimensionGeometry_d,
  f as dimensionGeometry_f,
  h as dimensionGeometry_h,
  i as dimensionGeometry_i,
} from "../../modules/machining/dimension-geometry.js";
import { enhanceDialogWindow as dialogUtils_enhanceDialogWindow } from "../../modules/core/dialog-utils.js";
import { P as geometryCore_P } from "../../modules/geometry/geometry-core.js";
import { formatMillimeterValue as numberValidation_formatMillimeterValue } from "../../modules/core/number-validation.js";
import "../../modules/materials/material-catalog.js";
import "../../modules/geometry/model-transforms.js";
import "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
import * as THREE from "three";
function fn1(arg1) {
  return (arg2) => {
    let local1 = null,
      local2 = null,
      local3 = null;
    function fn3() {
      let local4 = new THREE.Vector3(...local1.point),
        local5 = new THREE.Vector3(...local2.point),
        local6 = arg1.model.entity("dimension", {
          name: "尺寸标注",
          endpoints: [local1, local2],
          offset: local3.toArray(),
          unit: "mm",
          precision: 1,
          style: {
            color: "#164d72",
            lineWidth: 1.4,
            textSize: 13,
            arrowType: "slash",
          },
        });
      (arg1.document.transact("创建尺寸标注", (arg3) =>
        arg3.entities.push(local6),
      ),
        arg1.document.select([local6.id]),
        (local1 = local2 = local3 = null),
        arg2.viewport.dimensions.setPreview(null, null),
        arg2.input.clearAxis(),
        arg2.ui.message("尺寸已创建，请选择下一组端点"));
    }
    return {
      defaultValue: "",
      hint: "选择两个端点 → 拉出尺寸线 → 单击确认；Enter 接受默认偏移；Esc / 空格退出",
      move(arg4) {
        if (local2) {
          let local7 = new THREE.Vector3(...local1.point),
            local8 = new THREE.Vector3(...local2.point);
          ((local3 = dimensionGeometry_i(
            local7,
            local8,
            arg2.viewport.camera,
            arg2.input.pointer,
            arg2.viewport.el.clientWidth,
            arg2.viewport.el.clientHeight,
          )),
            arg2.viewport.dimensions.setPreview(local1, local2, local3));
          return;
        }
        local1 && arg4?.point
          ? (arg2.viewport.dimensions.setPreview(local1, arg4),
            arg2.ui.setMeasureMode("标注"),
            arg2.ui.setMeasure(
              new THREE.Vector3(...local1.point)
                .distanceTo(arg4.point)
                .toFixed(1),
            ))
          : (arg2.viewport.dimensions.setPreview(null, null),
            arg2.ui.setMeasureMode("尺寸"));
      },
      up(arg5) {
        if (local2) {
          fn3();
          return;
        }
        if (!arg5?.point) throw Error("没有可用的推断点");
        if (!local1) {
          ((local1 = dimensionGeometry_d(arg2.viewport, arg5)),
            arg2.ui.message(
              "已记录第一个" + local1.label + "，请选择第二个点",
            ));
          return;
        }
        local2 = dimensionGeometry_d(arg2.viewport, arg5);
        let local9 = new THREE.Vector3(...local1.point),
          local10 = new THREE.Vector3(...local2.point);
        if (local9.distanceTo(local10) < 0.001)
          throw ((local2 = null), Error("两个尺寸端点不能重合"));
        ((local3 = dimensionGeometry_h(
          local9,
          local10,
          arg2.viewport.camera,
          40,
        )),
          arg2.viewport.dimensions.setPreview(local1, local2, local3),
          arg2.ui.message("移动鼠标拉出尺寸线，单击确认；Enter 使用默认位置"));
      },
      value() {
        if (!local2) throw Error("请先选择两个尺寸端点");
        fn3();
      },
      cancel() {
        ((local1 = local2 = local3 = null),
          arg2.viewport.dimensions.setPreview(null, null),
          arg2.ui.setMeasureMode("尺寸"));
      },
      deactivate() {
        ((local1 = local2 = local3 = null),
          arg2.viewport.dimensions.setPreview(null, null),
          arg2.ui.setMeasureMode("尺寸"));
      },
      suspend() {
        arg2.viewport.dimensions.setPreview(null, null);
      },
    };
  };
}
function fn2(arg6) {
  return (arg7) => {
    let fn4 = () =>
        [...arg7.doc.selection].filter((arg8) => {
          let local18 = arg7.doc.state.entities.find(
            (arg9) => arg9.id === arg8,
          );
          return (
            local18 &&
            !local18.hidden &&
            ["component", "panel", "line", "curve", "face"].includes(
              local18.type,
            )
          );
        }),
      local11 = null,
      local12 = null,
      local13 = null,
      local14 = "net",
      local15 = fn4(),
      local16 = null,
      local17 = new Set(),
      fn5 = () => {
        (arg7.viewport.dimensions.setBatchPreview([]),
          arg7.viewport.clearPreview(),
          arg7.ui.setMeasureMode("尺寸"));
      },
      fn6 = () =>
        dimensionAnchors_createBatchDimensionsAlongBaseline(
          arg7.doc.state,
          local11.point,
          local12.point,
          {
            selectedIds: local15,
            editingGroup: arg7.editingGroup,
            mode: local14,
          },
        ),
      fn7 = () => {
        let local19 = fn6(),
          local20 = new THREE.Vector3(...local11.point),
          local21 = new THREE.Vector3(...local12.point),
          local22 =
            local13?.length() > 0.1
              ? local13
              : dimensionGeometry_h(local20, local21, arg7.viewport.camera, 40),
          local23 = local22
            .clone()
            .addScaledVector(local22.clone().normalize(), 35);
        return [...local19.spans, local19.total].map((arg10) => {
          let local24 =
              arg10.a.distanceTo(local20) < 0.01 && local11.ref
                ? structuredClone(local11)
                : structuredClone(arg10.first),
            local25 =
              arg10.b.distanceTo(local21) < 0.01 && local12.ref
                ? structuredClone(local12)
                : structuredClone(arg10.second),
            local26 = arg10.kind === "total" ? local23 : local22,
            local27 =
              arg10.kind === "total"
                ? "总长尺寸"
                : arg10.kind === "net"
                  ? "净空尺寸"
                  : "连续分段尺寸",
            local28 = JSON.stringify([
              arg10.kind === "total" ? "total" : local14,
              arg10.kind,
              local24.point.map((arg11) => Math.round(arg11 * 1000)),
              local25.point.map((arg12) => Math.round(arg12 * 1000)),
              local26.toArray().map((arg13) => Math.round(arg13 * 1000)),
            ]);
          return {
            name: local27,
            endpoints: [local24, local25],
            offset: local26.toArray(),
            unit: "mm",
            precision: 1,
            style: {
              color: "#164d72",
              lineWidth: 1.4,
              textSize: 13,
              arrowType: "slash",
            },
            batchKey: local28,
          };
        });
      },
      fn8 = () => {
        if (!local12) return;
        let local29 = fn7();
        (arg7.viewport.dimensions.setBatchPreview(local29),
          arg7.ui.setMeasureMode(local14 === "net" ? "净空分段" : "连续分段"),
          arg7.ui.setMeasure(local29.length - 1 + " 段 + 总长"));
      },
      fn9 = () => {
        if (!local12) throw Error("请先选完批量尺寸基线");
        if (arg7.doc.state !== local16)
          throw Error("工程已变化，请重新确定批量尺寸");
        let fn10 = (arg14) =>
            arg14.toArray().map((arg15) => Math.round(arg15 * 1000)),
          local30 = new Set(
            arg7.doc.state.entities
              .filter((arg16) => arg16.type === "dimension" && arg16.batchKey)
              .map((arg17) => {
                try {
                  let [local32, local33] = JSON.parse(arg17.batchKey),
                    local34 = dimensionGeometry_f(arg17, arg7.doc.state);
                  return local34.broken
                    ? null
                    : JSON.stringify([
                        local32,
                        local33,
                        fn10(local34.a.point),
                        fn10(local34.b.point),
                        arg17.offset.map((arg18) => Math.round(arg18 * 1000)),
                      ]);
                } catch {
                  return null;
                }
              })
              .filter(Boolean),
          ),
          local31 = fn7().filter((arg19) => !local30.has(arg19.batchKey));
        if (local31.length) {
          let local35 = local31.map((arg20) =>
            arg6.model.entity("dimension", arg20),
          );
          (arg6.document.transact("批量尺寸标注", (arg21) =>
            arg21.entities.push(...local35),
          ),
            (local17 = new Set(local35.map((arg22) => arg22.id))),
            arg6.document.select(local35.map((arg23) => arg23.id)));
        }
        (fn5(),
          (local11 = local12 = local13 = null),
          (local16 = null),
          arg7.ui.message(
            local31.length
              ? "已创建 " + local31.length + " 条批量尺寸"
              : "相同位置的尺寸已存在",
          ));
      };
    return {
      hint: "批量尺寸：选基线两点 → 拉出尺寸线 → 单击或 Enter；Tab 切换净空/连续分段",
      defaultValue: "",
      up(arg24) {
        if (local12) {
          fn9();
          return;
        }
        if (!arg24?.point) throw Error("请选择有效的基线端点");
        if (!local11) {
          local11 = dimensionGeometry_d(arg7.viewport, arg24);
          let local36 = [...arg7.doc.selection],
            local37 = fn4();
          ((local36.length > 0 &&
            local36.every((arg25) => local17.has(arg25))) ||
            (local15 = local37),
            (local16 = arg7.doc.state),
            arg7.ui.message("已选基线起点，请选终点"));
          return;
        }
        if (
          ((local12 = dimensionGeometry_d(arg7.viewport, arg24)),
          new THREE.Vector3(...local11.point).distanceTo(
            new THREE.Vector3(...local12.point),
          ) < 0.01)
        )
          throw ((local12 = null), Error("基线两端不能重合"));
        (arg7.viewport.clearPreview(),
          fn8(),
          arg7.ui.message(
            "移动鼠标拉出标注；Tab 切换净空/连续分段；单击或 Enter 创建",
          ));
      },
      move(arg26) {
        if (!local11) return;
        if (!local12) {
          arg26?.point &&
            arg7.viewport.previewLine(
              new THREE.Vector3(...local11.point),
              arg26.point,
              2373962,
              {
                dashed: true,
              },
            );
          return;
        }
        let local38 = new THREE.Vector3(...local11.point),
          local39 = new THREE.Vector3(...local12.point);
        ((local13 = dimensionGeometry_i(
          local38,
          local39,
          arg7.viewport.camera,
          arg7.input.pointer,
          arg7.viewport.el.clientWidth,
          arg7.viewport.el.clientHeight,
        )),
          fn8());
      },
      value() {
        fn9();
      },
      key(arg27) {
        return arg27.key !== "Tab"
          ? false
          : (arg27.preventDefault(),
            (local14 = local14 === "net" ? "continuous" : "net"),
            fn8(),
            true);
      },
      cancel: fn5,
      deactivate: fn5,
      suspend() {
        (arg7.viewport.dimensions.setBatchPreview([]),
          arg7.viewport.clearPreview());
      },
      resume() {
        fn8();
      },
    };
  };
}
function activate_2(arg28) {
  let local40 = null;
  return (
    arg28.registerEntityType("dimension", (arg29) =>
      arg28.viewport.dimensions.create(arg29),
    ),
    arg28.registerTool(
      "dimension",
      (arg30) => ((local40 = arg30), fn1(arg28)(arg30)),
    ),
    arg28.registerTool(
      "dimension-batch",
      (arg31) => ((local40 = arg31), fn2(arg28)(arg31)),
    ),
    arg28.registerCommand({
      id: "dimension.create",
      label: "尺寸标注 D",
      execute: () => {
        local40?.input?.toolId === "dimension"
          ? local40.input.activate("select")
          : arg28.tools.activate("dimension");
      },
    }),
    arg28.registerContextAction({
      id: "dimension.create",
      label: "创建尺寸标注",
      shortcut: "D",
    }),
    arg28.registerCommand({
      id: "dimension.batch",
      label: "批量尺寸（净空/连续分段）",
      execute: () => {
        local40?.input?.toolId === "dimension-batch"
          ? local40.input.activate("select")
          : arg28.tools.activate("dimension-batch");
      },
    }),
    arg28.registerContextAction({
      id: "dimension.batch",
      label: "批量尺寸（净空/连续分段）",
    }),
    arg28.registerCommand({
      id: "dimension.frame",
      label: "一键框架标注",
      execute: () => {
        let local41 = arg28.viewport.app,
          local42 = local41.doc.state,
          local43 = [...local41.doc.selection],
          local44 = new Map(local42.entities.map((arg32) => [arg32.id, arg32]));
        if (
          local43.length &&
          local43.every(
            (arg33) =>
              local44.get(arg33)?.type === "dimension" &&
              local44.get(arg33)?.frameAutoScope,
          )
        ) {
          let local56 = new Set(
              local43.map((arg34) => local44.get(arg34).frameAutoScope),
            ),
            local57 = local42.entities.filter(
              (arg35) =>
                arg35.type === "dimension" && local56.has(arg35.frameAutoScope),
            ),
            local58 = new Set(local57.map((arg36) => arg36.id)),
            local59 = [
              ...new Set(
                local57.flatMap((arg37) => arg37.frameAutoProfiles || []),
              ),
            ].filter((arg38) => local44.get(arg38)?.type === "component");
          (arg28.document.transact("关闭一键框架标注", (arg39) => {
            arg39.entities = arg39.entities.filter(
              (arg40) => !local58.has(arg40.id),
            );
          }),
            arg28.document.select(local59),
            arg28.ui.message("已关闭 " + local57.length + " 条框架自动标注"));
          return;
        }
        let local45 =
            local43.length &&
            local43.every(
              (arg41) =>
                local44.get(arg41)?.type === "dimension" &&
                local44.get(arg41)?.frameAutoScope,
            )
              ? [
                  ...new Set(
                    local43.flatMap(
                      (arg42) => local44.get(arg42).frameAutoProfiles || [],
                    ),
                  ),
                ]
              : local43,
          local46 = local41.viewport.camera;
        local46.updateMatrixWorld();
        let local47 = new THREE.Frustum().setFromProjectionMatrix(
            new THREE.Matrix4().multiplyMatrices(
              local46.projectionMatrix,
              local46.matrixWorldInverse,
            ),
          ),
          local48 = local42.entities
            .filter(
              (arg43) =>
                arg43.type === "component" &&
                !arg43.hidden &&
                local42.definitions[arg43.componentId]?.kind === "profile",
            )
            .filter((arg44) => {
              let local60 = local42.definitions[arg44.componentId],
                local61 = new THREE.Box3().setFromPoints(
                  [0, 1].flatMap((arg45) =>
                    geometryCore_P(arg44, local60, arg45),
                  ),
                );
              return local47.intersectsBox(local61);
            })
            .map((arg46) => arg46.id),
          local49 = dimensionAnchors_collectAutoDimensionGroups(local42, {
            selectedIds: local45,
            visibleIds: local48,
            editingGroup: local41.editingGroup,
            cameraPosition: local46.position.toArray(),
          });
        if (!local49.length) throw Error("当前范围没有可标注的完整型材框架");
        let fn11 = (arg47) =>
            arg47.toArray().map((arg48) => Math.round(arg48 * 100) / 100),
          fn12 = (arg49) => {
            let local62 = dimensionGeometry_f(arg49, local42);
            if (local62.broken) return null;
            let local63 = [fn11(local62.a.point), fn11(local62.b.point)].sort(
              (arg50, arg51) =>
                JSON.stringify(arg50).localeCompare(JSON.stringify(arg51)),
            );
            return JSON.stringify([
              ...local63,
              arg49.offset.map((arg52) => Math.round(arg52 * 100) / 100),
            ]);
          },
          fn13 = (arg53) =>
            local49.some((arg54) => arg53.frameAutoScope === arg54.scopeKey),
          local50 = local42.entities.filter(
            (arg55) => arg55.type === "dimension" && fn13(arg55),
          ),
          local51 = local49.flatMap((arg56) =>
            arg56.dimensions.map((arg57) => ({
              name: arg57.kind.startsWith("outer")
                ? "框架外尺寸"
                : "框架净空尺寸",
              endpoints: arg57.endpoints,
              offset: arg57.offset,
              unit: "mm",
              precision: 1,
              style: arg57.kind.startsWith("net")
                ? {
                    color: "#263846",
                    lineWidth: 1.2,
                    textSize: 12,
                    arrowType: "closed",
                    lineStyle: "dashed",
                  }
                : {
                    color: "#164d72",
                    lineWidth: 1.4,
                    textSize: 13,
                    arrowType: "slash",
                  },
              frameAutoScope: arg56.scopeKey,
              frameAutoProfiles: arg56.profileIds,
              frameAutoKind: arg57.kind,
            })),
          );
        if (
          local50.length &&
          local49.every((arg58) =>
            local50.some((arg59) => arg59.frameAutoScope === arg58.scopeKey),
          )
        ) {
          let local64 = new Set(local50.map((arg60) => arg60.id));
          (arg28.document.transact("关闭一键框架标注", (arg61) => {
            arg61.entities = arg61.entities.filter(
              (arg62) => !local64.has(arg62.id),
            );
          }),
            arg28.document.select(local45),
            arg28.ui.message("已关闭 " + local50.length + " 条框架自动标注"));
          return;
        }
        let local52 = new Set(
            local42.entities
              .filter(
                (arg63) => arg63.type === "dimension" && !arg63.frameAutoScope,
              )
              .map(fn12)
              .filter(Boolean),
          ),
          local53 = new Set(),
          local54 = local51
            .filter((arg64) => {
              let local65 = fn12(arg64);
              return !local65 || local52.has(local65) || local53.has(local65)
                ? false
                : (local53.add(local65), true);
            })
            .map((arg65) => arg28.model.entity("dimension", arg65)),
          local55 = new Set(local50.map((arg66) => arg66.id));
        (arg28.document.transact("一键框架标注", (arg67) => {
          ((arg67.entities = arg67.entities.filter(
            (arg68) => !local55.has(arg68.id),
          )),
            arg67.entities.push(...local54));
        }),
          arg28.document.select(local54.map((arg69) => arg69.id)),
          arg28.ui.message(
            "框架标注已更新：外尺寸 " +
              local54.filter((arg70) => arg70.frameAutoKind.startsWith("outer"))
                .length +
              " 条，净空 " +
              local54.filter((arg71) => arg71.frameAutoKind.startsWith("net"))
                .length +
              " 条",
          ));
      },
    }),
    arg28.registerContextAction({
      id: "dimension.frame",
      label: "一键框架标注",
    }),
    arg28.registerCommand({
      id: "dimension.clear-all",
      label: "一键清除所有尺寸标注",
      execute: () => {
        let local66 = arg28.document
          .read()
          .entities.filter((arg72) => arg72.type === "dimension");
        if (!local66.length) {
          arg28.ui.message("当前工程中没有尺寸标注");
          return;
        }
        let local67 = new Set(local66.map((arg73) => arg73.id));
        (arg28.document.transact("一键清除所有尺寸标注", (arg74) => {
          arg74.entities = arg74.entities.filter(
            (arg75) => !local67.has(arg75.id),
          );
        }),
          arg28.document.select([]),
          arg28.ui.message(
            "已清除全部 " + local66.length + " 条尺寸标注（可按 Ctrl+Z 撤销）",
          ));
      },
    }),
    arg28.registerContextAction({
      id: "dimension.clear-all",
      label: "一键清除所有尺寸标注",
    }),
    arg28.registerCommand({
      id: "dimension.list",
      label: "尺寸标注列表",
      execute: () => {
        let local68 = arg28.document
            .read()
            .entities.filter((arg76) => arg76.type === "dimension"),
          local69 = document.createElement("div");
        local69.className = "dimension-list";
        for (let local76 of local68) {
          let local77 = document.createElement("div"),
            local78 = dimensionGeometry_f(local76, arg28.document.read());
          ((local77.textContent =
            "" +
            (local78.broken ? "⚠ " : "") +
            local76.name +
            " · " +
            (local78.broken
              ? "引用失效"
              : numberValidation_formatMillimeterValue(
                  local76.displayValueMm ?? local78.distance,
                ) + " mm")),
            local69.append(local77));
        }
        (local68.length || (local69.textContent = "工程中还没有持久尺寸标注。"),
          arg28.ui.form &&
            arg28.ui.message(local68.length + " 个持久尺寸标注"));
        let local70 = document.createElement("dialog");
        local70.style.width = "520px";
        let local71 = document.createElement("header");
        local71.textContent = "尺寸标注列表";
        let local72 = document.createElement("div");
        ((local72.className = "dialog-content"), local72.append(local69));
        let local73 = document.createElement("div");
        if (((local73.className = "dialog-buttons"), local68.length)) {
          let local79 = document.createElement("button");
          ((local79.textContent = "一键清除全部 (" + local68.length + ")"),
            (local79.onclick = () => {
              (arg28.viewport.app.command("dimension.clear-all"),
                local70.close());
            }),
            local73.append(local79));
        }
        let local74 = document.createElement("button");
        ((local74.textContent = "关闭"),
          (local74.onclick = () => local70.close()),
          local73.append(local74),
          local70.append(local71, local72, local73),
          (local70.onclose = () => {
            (local75(), local70.remove());
          }),
          local70.addEventListener("keydown", (arg77) => {
            arg77.key === "Escape" &&
              (arg77.preventDefault(),
              arg77.stopPropagation(),
              local70.requestClose());
          }),
          document.body.append(local70),
          local70.show());
        let local75 = dialogUtils_enhanceDialogWindow(local70, local71);
      },
    }),
    () => arg28.viewport.dimensions.clear()
  );
}
export { activate_2 as activate };
