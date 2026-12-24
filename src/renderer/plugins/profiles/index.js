// 内置插件：profiles · MAYTEC 本地组件库 v0.1.0
// 职责：读取实际目录、源缩略图和毫米网格，支持直型材拉伸与配件手动放置。
// 依赖：无；API 契约见 docs/plugin-api.md

import {
  quaternionFromAxisAndRoll as modelTransforms_quaternionFromAxisAndRoll,
  orientProfileToAxis as modelTransforms_orientProfileToAxis,
  quarterTurnProfileOnAxis as modelTransforms_quarterTurnProfileOnAxis,
} from "../../modules/geometry/model-transforms.js";
import "../../modules/core/internal-export-helper.js";
import * as THREE from "three";
function activate_2(arg1) {
  (arg1.registerTool("profile", (arg2, arg3) =>
    arg1.tools.kit.drawTool(arg2, {
      mode: "profile",
      ...arg3,
    }),
  ),
    arg1.registerTool("part", (arg4, arg5) =>
      arg1.tools.kit.placeTool(arg4, arg5),
    ),
    arg1.registerCommand({
      id: "profile-library",
      label: "铝型材目录",
      execute: () => arg1.catalog.choose("PROFILE"),
    }),
    arg1.registerCommand({
      id: "component-library",
      label: "组件库",
      execute: () => arg1.catalog.choose("PROFILE"),
    }),
    arg1.registerCommand({
      id: "profile.roll-quarter",
      label: "截面朝向 +90°",
      execute: () => {
        if (arg1.viewport.app.input?.toolId !== "select") return;
        let local1 = arg1.document.read(),
          local2 = new Set(arg1.document.selection()),
          local3 = local1.entities.filter(
            (arg6) =>
              local2.has(arg6.id) &&
              !arg6.locked &&
              !arg6.hidden &&
              local1.definitions[arg6.componentId]?.kind === "profile",
          );
        if (!local3.length) return;
        let local4 = new Set(local3.map((arg7) => arg7.id));
        arg1.document.transact("型材截面旋转 90°", (arg8) => {
          for (let local5 of arg8.entities.filter((arg9) =>
            local4.has(arg9.id),
          ))
            Object.assign(
              local5,
              modelTransforms_quarterTurnProfileOnAxis(
                local5,
                arg8.definitions[local5.componentId],
              ),
            );
        });
      },
    }),
    arg1.registerCommand({
      id: "profile.orientation",
      label: "型材方向 / 截面朝向…",
      execute: async () => {
        let local6 = arg1.viewport.app.doc.state,
          local7 = arg1.document.read(),
          local8 = arg1.document.selection(),
          local9 = local7.entities.filter(
            (arg10) =>
              local8.includes(arg10.id) &&
              local7.definitions[arg10.componentId]?.kind === "profile" &&
              !arg10.locked &&
              !arg10.hidden,
          );
        if (!local9.length) throw Error("请先选择可编辑型材");
        let local10 = [
            ["x", "+X 红轴", [1, 0, 0]],
            ["-x", "-X 红轴", [-1, 0, 0]],
            ["y", "+Y 绿轴", [0, 1, 0]],
            ["-y", "-Y 绿轴", [0, -1, 0]],
            ["z", "+Z 蓝轴", [0, 0, 1]],
            ["-z", "-Z 蓝轴", [0, 0, -1]],
          ],
          local11 = new THREE.Vector3(0, 0, 1).applyQuaternion(
            new THREE.Quaternion(...local9[0].quaternion),
          ),
          local12 = modelTransforms_quaternionFromAxisAndRoll(local11.toArray())
            .invert()
            .multiply(new THREE.Quaternion(...local9[0].quaternion)),
          local13 =
            (((Math.round(
              THREE.MathUtils.radToDeg(
                new THREE.Euler().setFromQuaternion(local12, "XYZ").z,
              ) / 90,
            ) *
              90) %
              360) +
              360) %
            360,
          local14 = await arg1.ui.form({
            title: "型材方向 / 截面朝向（20 / 40 面切换）",
            fields: [
              {
                name: "axis",
                label: "长轴方向（固定截面起点）",
                options: [
                  {
                    value: "keep",
                    label: "保持各自长轴方向",
                  },
                  ...local10.map((arg11) => ({
                    value: arg11[0],
                    label: arg11[1],
                  })),
                ],
                value: "keep",
              },
              {
                name: "roll",
                label: "截面朝向（90° 切换 20 / 40 面）",
                options: [0, 90, 180, 270].map((arg12) => ({
                  value: String(arg12),
                  label: arg12 + "°",
                })),
                value: String(local13),
              },
            ],
          });
        if (!local14) return;
        if (
          arg1.viewport.app.doc.state !== local6 ||
          JSON.stringify(arg1.document.selection()) !== JSON.stringify(local8)
        )
          throw Error("工程或选择已变化，请重新选择型材");
        let local15 = new Set(local9.map((arg13) => arg13.id)),
          local16 = Number(local14.roll);
        if (![0, 90, 180, 270].includes(local16))
          throw Error("截面朝向必须为 0 / 90 / 180 / 270°");
        arg1.document.transact("调整型材方向与截面朝向", (arg14) => {
          for (let local17 of arg14.entities.filter((arg15) =>
            local15.has(arg15.id),
          )) {
            let local18 = local10.find(
                (arg16) => arg16[0] === local14.axis,
              )?.[2],
              local19 =
                local18 ||
                new THREE.Vector3(0, 0, 1)
                  .applyQuaternion(new THREE.Quaternion(...local17.quaternion))
                  .toArray();
            Object.assign(
              local17,
              modelTransforms_orientProfileToAxis(
                local17,
                arg14.definitions[local17.componentId],
                modelTransforms_quaternionFromAxisAndRoll(local19, local16),
              ),
            );
          }
        });
      },
    }),
    arg1.registerContextAction({
      id: "profile.orientation",
      label: "型材方向 / 截面朝向（20 / 40 面）…",
      enabled: () => {
        let local20 = arg1.document.read();
        return local20.entities.some(
          (arg17) =>
            arg1.document.selection().includes(arg17.id) &&
            local20.definitions[arg17.componentId]?.kind === "profile" &&
            !arg17.locked &&
            !arg17.hidden,
        );
      },
    }));
  for (let local21 of [
    "ACCESSORY",
    "END_CAP",
    "CONNECTOR",
    "CORNER_PIECE",
    "SLOT_COVER",
    "FLOOR",
    "FASTENERS",
    "ALL",
  ])
    arg1.registerCommand({
      id: "library." + local21,
      label: local21,
      execute: () => arg1.catalog.choose(local21),
    });
}
export { activate_2 as activate };
