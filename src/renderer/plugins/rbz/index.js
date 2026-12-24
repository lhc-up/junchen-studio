// 内置插件：rbz · RBZ 兼容层 v0.1.0
// 职责：只读分析 RBZ 的入口、依赖、原生扩展和 SketchUp API，并通过隔离 Ruby 工作进程运行纯 Ruby 入口。
// 依赖：modeling；API 契约见 docs/plugin-api.md

import { enhanceDialogWindow as dialogUtils_enhanceDialogWindow } from "../../modules/core/dialog-utils.js";
import { Wb as geometryCore_Wb } from "../../modules/geometry/geometry-core.js";
import "../../modules/core/number-validation.js";
import "../../modules/materials/material-catalog.js";
import { rotateEntityAroundPoint as modelTransforms_rotateEntityAroundPoint } from "../../modules/geometry/model-transforms.js";
import {
  BUILTIN_MATERIALS as materialAssets_BUILTIN_MATERIALS,
  normalizeMaterialDefinition as materialAssets_normalizeMaterialDefinition,
} from "../../modules/materials/material-assets.js";
import "../../modules/core/internal-export-helper.js";
import {
  unzipSync as fflate_unzipSync,
  strFromU8 as fflate_strFromU8,
} from "fflate";
var value1 = 80 * 1024 * 1024,
  value2 = 150 * 1024 * 1024,
  value3 = 2000,
  value4 = Object.freeze([
    {
      id: "sketchup-model",
      label: "Sketchup.active_model / Model",
      status: "subset",
      reason:
        "真实模型/selection快照；operation回传一次文档事务。不提供原生B-rep。",
      pattern: /\bSketchup\s*\.\s*(active_model|active_model=)|Sketchup::Model/,
    },
    {
      id: "sketchup-entities",
      label: "Sketchup::Entities / Selection",
      status: "partial",
      reason: "可映射到工程实体和选择集，原生拓扑 API 仍未覆盖。",
      pattern: /Sketchup::(Entities|Selection|Entity|ComponentInstance|Group)/,
    },
    {
      id: "sketchup-geom",
      label: "Geom::*",
      status: "partial",
      reason: "只提供点、向量和矩阵的桥接子集。",
      pattern: /Geom::[A-Za-z0-9_:]+/,
    },
    {
      id: "sketchup-ui",
      label: "UI::*",
      status: "partial",
      reason: "菜单注册/点击和messagebox；不支持HtmlDialog及其他原生对话框。",
      pattern: /\bUI\s*(?:::|\.)\s*[A-Za-z0-9_:]+/,
    },
    {
      id: "sketchup-require",
      label: "require 'sketchup.rb'",
      status: "supported",
      reason: "由隔离工作进程提供兼容入口。",
      pattern: /require\s*['"]sketchup\.rb['"]/,
    },
    {
      id: "native-extension",
      label: "原生扩展",
      status: "rejected",
      reason: "依赖 SketchUp 专用 DLL 或 Ruby 原生扩展，不能在隔离层加载。",
      pattern: /\.(dll|so|dylib|bundle|node|rbe)\b/i,
    },
  ]);
function fn1(arg1) {
  return (
    typeof arg1 == "string" &&
    arg1.length > 0 &&
    arg1.length < 260 &&
    !arg1.includes("..") &&
    !arg1.includes(":") &&
    !arg1.includes("\\") &&
    !arg1.startsWith("/") &&
    !/^[a-z]:/i.test(arg1)
  );
}
function fn2(arg2) {
  let local1 = arg2 instanceof Uint8Array ? arg2 : new Uint8Array(arg2);
  if (!local1.length || local1.byteLength > value1)
    throw Error("RBZ 文件为空或超过 80 MB");
  let local2,
    local3 = 0,
    local4 = 0;
  try {
    local2 = fflate_unzipSync(local1, {
      filter: (arg3) => {
        if (
          ((local3 += arg3.originalSize),
          local4++,
          local4 > value3 || local3 > value2 || !fn1(arg3.name))
        )
          throw Error("不安全路径、文件过多或解压尺寸超限");
        return true;
      },
    });
  } catch (local8) {
    throw Error("RBZ 解包失败：" + local8.message);
  }
  let local5 = {},
    local6 = 0,
    local7 = [];
  for (let [local9, local10] of Object.entries(local2)) {
    let local11 = local10.byteLength;
    if (
      ((local6 += local11),
      Object.keys(local5).length >= value3 || local6 > value2 || !fn1(local9))
    ) {
      local7.push(local9);
      continue;
    }
    local5[local9] = new Uint8Array(local10);
  }
  if (local7.length)
    throw Error("RBZ 包含不安全路径、文件过多或解压后超过 150 MB");
  return local5;
}
function fn3(arg4) {
  if (!arg4 || arg4.byteLength > 5 * 1024 * 1024) return null;
  try {
    return fflate_strFromU8(arg4);
  } catch {
    return null;
  }
}
function fn4(arg5) {
  return [...new Set(arg5)];
}
function fn5(arg6) {
  let local12 = fn2(arg6),
    local13 = Object.keys(local12).sort(),
    local14 = Object.fromEntries(
      local13
        .filter((arg7) => /\.(rb|rbs)$/i.test(arg7))
        .map((arg8) => [arg8, fn3(local12[arg8])])
        .filter(([, arg9]) => arg9 !== null),
    ),
    local15 = Object.values(local14).join("\n"),
    local16 = local13.filter(
      (arg10) => !arg10.includes("/") && /\.rb$/i.test(arg10),
    ),
    local17 =
      local16.find((arg11) => /^plugin\.rb$/i.test(arg11)) ||
      (local16.length === 1 ? local16[0] : null),
    local18 = local13.filter((arg12) =>
      /\.(dll|so|dylib|bundle|node|rbe)$/i.test(arg12),
    ),
    local19 = fn4(
      [...local15.matchAll(/(?:require|load)\s*\(?\s*['"]([^'"]+)['"]/g)].map(
        (arg13) => arg13[1],
      ),
    ),
    local20 = [],
    local21 =
      /\bSketchupExtension\b|require\s*['"]extensions(?:\.rb)?['"]|Sketchup\s*\.\s*register_extension/.test(
        local15,
      ),
    local22 = value4
      .map((arg14) => {
        let local24 =
          arg14.pattern.test(local15) ||
          (arg14.id === "native-extension" && local18.length > 0);
        return (
          local24 && local20.push(arg14.id),
          {
            ...arg14,
            matched: local24,
          }
        );
      })
      .filter((arg15) => arg15.matched),
    local23 = fn4(
      [...local15.matchAll(/\b(?:Sketchup|UI|Geom)::?[A-Za-z0-9_:]*/g)].map(
        (arg16) => arg16[0],
      ),
    ).filter((arg17) => !local22.some((arg18) => arg18.pattern.test(arg17)));
  return {
    format: "rbz-inspection",
    version: 1,
    fileCount: local13.length,
    files: local13,
    sourceFiles: local14,
    entry: local17 || null,
    requires: local19,
    nativeExtensions: local18,
    apiCalls: fn4(local20),
    unknownSketchup: local23,
    coverage: local22,
    canRun: !!local17 && local18.length === 0 && !local21,
    status: local18.length
      ? "rejected-native-extension"
      : local21
        ? "unsupported-extension-registration"
        : local17
          ? "ruby-subset-needs-runtime-validation"
          : "missing-unambiguous-root-loader",
  };
}
import * as THREE from "three";
function fn6(arg19, arg20, arg21 = "RBZ 插件命令") {
  if (!Array.isArray(arg20) || arg20.length > 10000)
    throw Error("RBZ 编辑数量无效");
  arg20.length &&
    arg19.transact(arg21, (arg22) => {
      for (let local25 of arg20)
        if (local25.type === "line") {
          if (
            ![local25.a, local25.b].every(
              (arg23) =>
                Array.isArray(arg23) &&
                arg23.length === 3 &&
                arg23.every(Number.isFinite),
            )
          )
            throw Error("RBZ线段坐标无效");
          let local26 = new THREE.Vector3(...local25.a).multiplyScalar(25.4),
            local27 = new THREE.Vector3(...local25.b).multiplyScalar(25.4);
          arg22.entities.push(
            geometryCore_Wb("line", {
              id: local25.id,
              name: "RBZ线段",
              position: local26.toArray(),
              end: local27.sub(local26).toArray(),
            }),
          );
        } else {
          if (local25.type === "transform") {
            if (
              !Array.isArray(local25.matrix) ||
              local25.matrix.length !== 16 ||
              !local25.matrix.every(Number.isFinite) ||
              local25.matrix[3] !== 0 ||
              local25.matrix[7] !== 0 ||
              local25.matrix[11] !== 0 ||
              local25.matrix[15] !== 1
            )
              throw Error("RBZ变换矩阵无效");
            let local28 = new THREE.Matrix4().fromArray(local25.matrix),
              local29 = new THREE.Vector3(),
              local30 = new THREE.Quaternion(),
              local31 = new THREE.Vector3();
            local28.decompose(local29, local30, local31);
            let local32 = new THREE.Matrix4().compose(
              local29,
              local30,
              local31,
            );
            if (
              local31.distanceTo(new THREE.Vector3(1, 1, 1)) > 0.000001 ||
              local28.elements.some(
                (arg24, arg25) =>
                  Math.abs(arg24 - local32.elements[arg25]) > 0.000001,
              )
            )
              throw Error("RBZ仅支持刚体平移和旋转");
            local29.multiplyScalar(25.4);
            for (let local33 of local25.ids) {
              let local34 = arg22.entities.find(
                (arg26) => arg26.id === local33,
              );
              if (!local34 || local34.locked)
                throw Error("RBZ目标已失效或锁定");
              let local35 = modelTransforms_rotateEntityAroundPoint(
                local34,
                local30,
              );
              ((local35.position = new THREE.Vector3(...local35.position)
                .add(local29)
                .toArray()),
                Object.assign(local34, local35));
            }
          } else {
            if (local25.type === "material-register") {
              let local36 = materialAssets_normalizeMaterialDefinition(
                local25.material,
              );
              arg22.materials[local36.id] = local36;
            } else {
              if (local25.type === "material") {
                let local37 = arg22.entities.find(
                  (arg27) => arg27.id === local25.id,
                );
                if (!local37 || local37.locked)
                  throw Error("RBZ材质目标已失效或锁定");
                if (local25.material === null) {
                  delete local37.materialId;
                  continue;
                }
                let local38 = local25.material;
                if (
                  !arg22.materials[local38] &&
                  !materialAssets_BUILTIN_MATERIALS[local38]
                ) {
                  let local39 =
                    {
                      red: "#ff0000",
                      green: "#008000",
                      blue: "#0000ff",
                      white: "#ffffff",
                      black: "#000000",
                      yellow: "#ffff00",
                    }[String(local38).toLowerCase()] || local38;
                  if (!/^#[a-f\d]{6}$/i.test(local39))
                    throw Error("RBZ不支持该材质：" + local38);
                  ((local38 = "rbz-" + local39.slice(1).toLowerCase()),
                    (arg22.materials[local38] =
                      materialAssets_normalizeMaterialDefinition({
                        id: local38,
                        name: String(local25.material),
                        color: local39,
                      })));
                }
                local37.materialId = local38;
              } else throw Error("未支持的RBZ编辑：" + local25.type);
            }
          }
        }
    });
}
async function installRbz_2(arg28, arg29, arg30) {
  if (!arg29.canRun || !window.desktop?.loadRbz)
    throw Error("此包不能加载到当前Ruby适配子集");
  let local40 = await window.desktop.loadRbz({
      entry: arg29.entry,
      files: arg29.sourceFiles,
      state: arg28.document.read(),
      selection: arg28.document.selection(),
    }),
    local41 = [],
    local42 = local40.sessionId;
  arg30.set(local42, local41);
  try {
    for (let local43 of local40.events || []) {
      if (
        (local43.type === "message" && arg28.ui.message(local43.payload.text),
        local43.type !== "command")
      )
        continue;
      let local44 = local43.payload,
        local45 = "rbz." + local42 + "." + local44.id;
      local41.push(
        arg28.registerCommand({
          id: local45,
          label: local44.name,
          rubyMenu: local44.menu,
          execute: async () => {
            arg28.tools.activate("select");
            let local46 = arg28.document.read(),
              local47 = arg28.document.selection(),
              local48 = JSON.stringify(local46),
              local49 = await window.desktop.commandRbz({
                sessionId: local42,
                command: local44.id,
                state: local46,
                selection: local47,
              });
            if (local49.status !== "executed")
              throw Error(local49.error || "RBZ命令失败");
            if (JSON.stringify(arg28.document.read()) !== local48)
              throw Error("命令执行期间工程已更改，请重新执行");
            fn6(arg28.document, local49.operations, "RBZ · " + local44.name);
            for (let local50 of local49.events || [])
              local50.type === "message" &&
                arg28.ui.message(local50.payload.text);
          },
        }),
      );
    }
    return (
      arg28.ui.refresh(),
      {
        sessionId: local42,
        commands: [...local41].length,
      }
    );
  } catch (local51) {
    for (let local52 of local41) local52();
    throw (
      arg30.delete(local42),
      await window.desktop.closeRbz(local42),
      local51
    );
  }
}
function fn7(arg31, arg32, arg33 = false) {
  let local53 = document.createElement("button");
  return (
    (local53.textContent = arg31),
    arg33 && (local53.className = "primary"),
    (local53.onclick = arg32),
    local53
  );
}
function fn8(arg34, arg35, arg36) {
  let local54 = document.createElement("dialog");
  local54.style.width = "780px";
  let local55 = document.createElement("header");
  local55.textContent = "RBZ 兼容检查 · " + (arg35.entry || "没有 plugin.rb");
  let local56 = document.createElement("div");
  local56.className = "dialog-content";
  let local57 = document.createElement("p");
  if (
    ((local57.textContent =
      "文件 " +
      arg35.fileCount +
      " 个 · Ruby 源文件 " +
      Object.keys(arg35.sourceFiles).length +
      " 个 · " +
      arg35.status),
    local56.append(local57),
    arg35.nativeExtensions.length)
  ) {
    let local63 = document.createElement("p");
    ((local63.className = "rbz-warning"),
      (local63.textContent =
        "拒绝加载原生扩展：" + arg35.nativeExtensions.join(", ")),
      local56.append(local63));
  }
  let local58 = document.createElement("table"),
    local59 = local58.createTHead().insertRow();
  for (let local64 of ["API / 能力", "状态", "说明"]) {
    let local65 = document.createElement("th");
    ((local65.textContent = local64), local59.append(local65));
  }
  for (let local66 of arg35.coverage) {
    let local67 = local58.insertRow();
    for (let local68 of [local66.label, local66.status, local66.reason]) {
      let local69 = local67.insertCell();
      local69.textContent = local68;
    }
  }
  if (arg35.unknownSketchup.length) {
    let local70 = local58.insertRow();
    ((local70.insertCell().textContent = "未覆盖调用"),
      (local70.insertCell().textContent = "partial"),
      (local70.insertCell().textContent = arg35.unknownSketchup.join(", ")));
  }
  local56.append(local58);
  let local60 = document.createElement("p");
  ((local60.className = "muted"), local56.append(local60));
  let local61 = document.createElement("div");
  ((local61.className = "dialog-buttons"),
    local61.append(
      fn7("导出检查报告", () =>
        arg34.files.exportText(
          "rbz-inspection.json",
          JSON.stringify(arg35, null, 2),
          "application/json",
        ),
      ),
    ));
  let local62 = document.createElement("p");
  ((local62.className = "muted"),
    (local62.textContent =
      "仅加载可信的纯Ruby插件：工作进程可访问本机文件，不是权限沙箱。支持菜单、真实选择、刚体变换、线段与简单材质；不支持原生扩展或完整SketchUp拓扑API。"),
    local56.append(local62),
    local61.append(
      fn7(
        "加载可信 RBZ 菜单",
        async () => {
          if (!arg35.canRun || !arg35.entry) {
            local60.textContent =
              "当前 RBZ 不能进入隔离运行：存在原生扩展、未覆盖调用或没有入口。";
            return;
          }
          if (!window.desktop?.runRbz) {
            local60.textContent = "浏览器预览没有桌面 Ruby 工作进程。";
            return;
          }
          local60.textContent = "正在启动隔离 Ruby 工作进程…";
          try {
            let local71 = await installRbz_2(arg34, arg35, arg36);
            local60.textContent =
              "已注册 " +
              local71.commands +
              " 个真实菜单命令；关闭此窗口后可从上方“RBZ扩展”执行。";
          } catch (local72) {
            local60.textContent = "隔离运行失败：" + local72.message;
          }
        },
        true,
      ),
    ),
    local61.append(fn7("关闭", () => local54.close())),
    local54.append(local55, local56, local61),
    local54.addEventListener("keydown", (arg37) => {
      arg37.key === "Escape" &&
        (arg37.preventDefault(),
        arg37.stopPropagation(),
        local54.requestClose());
    }));
  let fn9 = () => {};
  ((local54.onclose = () => {
    (fn9(), local54.remove());
  }),
    document.body.append(local54),
    local54.show(),
    (fn9 = dialogUtils_enhanceDialogWindow(local54, local55)));
}
function activate_2(arg38) {
  let local73 = new Map();
  return (
    arg38.registerCommand({
      id: "rbz.unload",
      label: "卸载本次加载的RBZ",
      execute: async () => {
        for (let [local74, local75] of local73) {
          for (let local76 of local75) local76();
          await window.desktop.closeRbz(local74);
        }
        (local73.clear(),
          arg38.ui.refresh(),
          arg38.ui.message("RBZ菜单和工作进程已卸载"));
      },
    }),
    arg38.registerCommand({
      id: "rbz.inspect",
      label: "RBZ 兼容检查",
      execute: () => {
        let local77 = document.createElement("input");
        ((local77.type = "file"),
          (local77.accept = ".rbz,.zip,application/zip"),
          (local77.onchange = async () => {
            let local78 = local77.files?.[0];
            if (local78)
              try {
                fn8(
                  arg38,
                  fn5(new Uint8Array(await local78.arrayBuffer())),
                  local73,
                );
              } catch (local79) {
                arg38.ui.message(local79.message, true);
              }
          }),
          local77.click());
      },
    }),
    arg38.registerContextAction({
      id: "rbz.inspect",
      label: "RBZ 兼容检查",
    }),
    () => {
      for (let [local80, local81] of local73) {
        for (let local82 of local81) local82();
        window.desktop?.closeRbz(local80).catch(console.error);
      }
      local73.clear();
    }
  );
}
export { activate_2 as activate, installRbz_2 as installRbz };
