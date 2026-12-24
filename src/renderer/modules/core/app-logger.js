// 模块：app-logger
// 职责：应用日志系统：日志收集、筛选、导出与未处理错误捕获
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { openNativeReportWindow as reportStyles_openNativeReportWindow } from "./report-styles.js";
import { enhanceDialogWindow as dialogUtils_enhanceDialogWindow } from "./dialog-utils.js";
var value1 = "yujing-workbench-app-logs-v1",
  value2 = [],
  value3 = false;
function fn1() {
  let local1 = new Date(),
    fn24 = (arg1) => String(arg1).padStart(2, "0");
  return (
    local1.getFullYear() +
    "-" +
    fn24(local1.getMonth() + 1) +
    "-" +
    fn24(local1.getDate()) +
    " " +
    fn24(local1.getHours()) +
    ":" +
    fn24(local1.getMinutes()) +
    ":" +
    fn24(local1.getSeconds())
  );
}
function fn2() {
  try {
    if (typeof localStorage > "u") return;
    let local2 = value2.slice(-120);
    localStorage.setItem(value1, JSON.stringify(local2));
  } catch {}
}
function fn3(arg2, arg3, arg4, arg5 = "") {
  let local3 = {
    time: fn1(),
    level: String(arg2 || "INFO").toUpperCase(),
    source: String(arg3 || "app"),
    message: String(arg4 || ""),
    ...(arg5
      ? {
          stack: String(arg5).slice(0, 1500),
        }
      : {}),
  };
  return (
    value2.push(local3),
    value2.length > 400 && value2.splice(0, value2.length - 400),
    (local3.level === "ERROR" || local3.level === "WARN") && fn2(),
    local3
  );
}
function export_a() {
  if (value3) return;
  value3 = true;
  try {
    if (typeof localStorage < "u") {
      let local6 = JSON.parse(localStorage.getItem(value1) || "[]");
      Array.isArray(local6) && value2.push(...local6.slice(-120));
    }
  } catch {}
  (fn3("INFO", "system", "工作台日志系统已启动"),
    typeof window < "u" &&
      (window.addEventListener("error", (arg6) => {
        fn3(
          "ERROR",
          "window.error",
          arg6.message || "未捕获脚本错误",
          arg6.error?.stack || (arg6.filename || "") + ":" + (arg6.lineno || 0),
        );
      }),
      window.addEventListener("unhandledrejection", (arg7) => {
        let local7 = arg7.reason;
        fn3(
          "ERROR",
          "unhandledrejection",
          local7?.message || String(local7 || "未处理异步拒绝"),
          local7?.stack || "",
        );
      })));
  let local4 = console.error.bind(console),
    local5 = console.warn.bind(console);
  ((console.error = (...arg8) => {
    try {
      fn3(
        "ERROR",
        "console.error",
        arg8
          .map((arg9) =>
            arg9 instanceof Error
              ? arg9.message
              : typeof arg9 == "object"
                ? JSON.stringify(arg9)
                : String(arg9),
          )
          .join(" "),
        arg8.find((arg10) => arg10 instanceof Error)?.stack || "",
      );
    } catch {}
    return local4(...arg8);
  }),
    (console.warn = (...arg11) => {
      try {
        fn3(
          "WARN",
          "console.warn",
          arg11
            .map((arg12) =>
              typeof arg12 == "object" ? JSON.stringify(arg12) : String(arg12),
            )
            .join(" "),
        );
      } catch {}
      return local5(...arg11);
    }));
}
function fn4() {
  value2.length = 0;
  try {
    typeof localStorage < "u" && localStorage.removeItem(value1);
  } catch {}
}
function fn5(arg13 = "ALL") {
  return (
    arg13 === "ALL" ? value2 : value2.filter((arg14) => arg14.level === arg13)
  )
    .map(
      (arg15) =>
        "[" +
        arg15.time +
        "] [" +
        arg15.level +
        "] [" +
        arg15.source +
        "] " +
        arg15.message +
        (arg15.stack ? "\n" + arg15.stack : ""),
    )
    .join("\n");
}
function export_b(arg16, arg17) {
  let local8 = "ALL",
    local9 = arg17("div", {
      style: "display:flex;flex-direction:column;gap:8px;",
    }),
    local10 = arg17("div", {
      style: "display:flex;align-items:center;gap:6px;flex-wrap:wrap;",
    }),
    local11 = arg17("pre", {
      style:
        "margin:0;padding:10px;border:1px solid #cbd5e1;border-radius:6px;background:#0f172a;color:#e2e8f0;font-size:12px;line-height:1.5;max-height:58vh;overflow:auto;white-space:pre-wrap;word-break:break-all;",
    }),
    fn25 = () => {
      let local12 = fn5(local8);
      ((local11.textContent = local12 || "当前筛选条件下暂无日志记录。"),
        (local11.scrollTop = local11.scrollHeight));
    };
  for (let [local13, local14] of [
    ["ALL", "全部日志"],
    ["ERROR", "仅看错误"],
    ["WARN", "警告"],
  ])
    local10.append(
      arg17("button", {
        type: "button",
        text: local14,
        style: "font-size:12px;padding:4px 10px;",
        onclick: () => {
          ((local8 = local13), fn25());
        },
      }),
    );
  return (
    local10.append(
      arg17("button", {
        type: "button",
        text: "一键复制日志",
        style: "font-size:12px;padding:4px 10px;margin-left:auto;",
        onclick: async () => {
          try {
            (await navigator.clipboard.writeText(fn5(local8)),
              arg16.ui.message("日志已复制到剪贴板，可直接粘贴反馈"));
          } catch {
            arg16.ui.message("复制失败，请手动选中复制", true);
          }
        },
      }),
      arg17("button", {
        type: "button",
        text: "导出 .log 文件",
        style: "font-size:12px;padding:4px 10px;",
        onclick: () => {
          let local15 = new Blob([fn5(local8)], {
              type: "text/plain;charset=utf-8",
            }),
            local16 = URL.createObjectURL(local15),
            local17 = document.createElement("a");
          ((local17.href = local16),
            (local17.download = "junchen-studio-log-" + Date.now() + ".log"),
            local17.click(),
            setTimeout(() => URL.revokeObjectURL(local16), 1500));
        },
      }),
      arg17("button", {
        type: "button",
        text: "清空",
        style: "font-size:12px;padding:4px 10px;",
        onclick: () => {
          (fn4(), fn25());
        },
      }),
    ),
    local9.append(
      arg17("p", {
        class: "muted",
        style: "margin:0;font-size:12px;",
        text: "自动记录软件运行过程中的错误、警告与操作提示（保留最近 400 条并自动缓存错误日志）。",
      }),
      local10,
      local11,
    ),
    fn25(),
    arg16.ui.dialog("软件运行与错误日志", local9, {
      width: 780,
      buttons: [
        {
          label: "关闭",
          primary: true,
          run: (arg18) => arg18.close(),
        },
      ],
    })
  );
}
function export_c(arg19) {
  let local18 =
    typeof arg19 == "string"
      ? arg19
      : String(arg19?.message || arg19 || "操作失败");
  if (
    ((local18 = local18
      .replace(/^Error invoking remote method '[^']+':\s*(Error:\s*)?/i, "")
      .trim()),
    !local18)
  )
    return "操作未能完成，请重试";
  if (/\bENOENT\b|no such file or directory/i.test(local18)) {
    let local19 = local18.match(/['"]([^'"]+)['"]/),
      local20 = local19 ? local19[1].split(/[\\/]/).pop() : "";
    return local20
      ? "找不到文件「" +
          local20 +
          "」（文件可能已被移动、重命名或删除，请通过「打开文件」重新选择）"
      : "找不到目标文件（可能已被移动、重命名或删除）";
  }
  return /\bEACCES\b|\bEPERM\b|operation not permitted|permission denied/i.test(
    local18,
  )
    ? "没有权限访问该文件或目录（可能被系统或安全软件拦截）"
    : /\bEBUSY\b|resource busy or locked/i.test(local18)
      ? "文件正被其他程序占用，请先关闭后重试"
      : /\bENOSPC\b|no space left/i.test(local18)
        ? "磁盘空间不足，请清理空间后重试"
        : /\bETIMEDOUT\b|\bESOCKETTIMEDOUT\b|timed out/i.test(local18)
          ? "网络或服务响应超时，请稍后重试"
          : /\bECONNREFUSED\b|\bENOTFOUND\b|\bECONNRESET\b|Failed to fetch|NetworkError|ERR_NETWORK|ERR_INTERNET/i.test(
                local18,
              )
            ? "无法连接到服务器，请检查网络连接后重试"
            : /Unexpected token|Unexpected end of JSON|JSON\.parse/i.test(
                  local18,
                )
              ? "文件格式损坏或内容不完整，无法解析"
              : /Cannot read properties of|is not a function|is not defined|ReferenceError|TypeError:/i.test(
                    local18,
                  )
                ? "界面内部数据状态异常，请重试或重新打开工程"
                : /AbortError|The user aborted/i.test(local18)
                  ? "操作已取消"
                  : local18;
}
var value4 = Object.freeze([
    {
      id: "select",
      category: "editing",
      label: "选择",
      key: " ",
    },
    {
      id: "navigation.orbit",
      category: "navigation",
      label: "环绕观察",
      key: "o",
    },
    {
      id: "navigation.pan",
      category: "navigation",
      label: "平移视图",
      key: "h",
    },
    {
      id: "move",
      category: "editing",
      label: "移动",
      key: "m",
    },
    {
      id: "rotate",
      category: "editing",
      label: "平面旋转",
      key: "q",
    },
    {
      id: "rotate.x",
      category: "editing",
      label: "绕 X 轴上下旋转",
      key: "w",
    },
    {
      id: "pushpull",
      category: "editing",
      label: "推拉",
      key: "p",
    },
    {
      id: "scale",
      category: "editing",
      label: "缩放",
      key: "s",
    },
    {
      id: "offset",
      category: "editing",
      label: "偏移",
      key: "f",
    },
    {
      id: "paint",
      category: "editing",
      label: "油漆桶",
      key: "g",
    },
    {
      id: "line",
      category: "drawing",
      label: "线段",
      key: "l",
    },
    {
      id: "rectangle",
      category: "drawing",
      label: "矩形面",
      key: "r",
    },
    {
      id: "circle",
      category: "drawing",
      label: "圆形面",
      key: "c",
    },
    {
      id: "measure",
      category: "inspection",
      label: "测量",
      key: "t",
    },
    {
      id: "dimension.create",
      category: "inspection",
      label: "尺寸标注",
      key: "d",
    },
    {
      id: "profile-library",
      category: "drawing",
      label: "铝型材目录",
      key: "e",
    },
    {
      id: "frame.create",
      category: "drawing",
      label: "成品",
      key: "b",
    },
    {
      id: "profile.roll-quarter",
      category: "editing",
      label: "型材截面朝向 +90°",
      key: "+",
    },
  ]),
  value5 = [
    ["undo", "撤销", "Ctrl+Z"],
    ["redo", "重做", "Ctrl+Y", "Ctrl+Shift+Z"],
    ["save", "保存工程", "Ctrl+S"],
    ["save-as", "另存工程", "Ctrl+Shift+S"],
    ["open", "打开工程", "Ctrl+O"],
    ["new", "新建工程", "Ctrl+N"],
    ["select-all", "全选", "Ctrl+A"],
    ["copy", "复制", "Ctrl+C"],
    ["paste", "粘贴", "Ctrl+V"],
    ["group", "成组", "Ctrl+G"],
    ["ungroup", "解组", "Ctrl+Shift+G"],
    ["delete", "删除", "Delete", "Backspace"],
    ["fit", "缩放全图", "Shift+Z"],
    ["hide-selected", "隐藏选中模型"],
    ["show-last", "显示最后隐藏"],
    ["show-all", "显示全部模型"],
    ["shortcut.settings", "快捷键设置"],
    ["import.external", "导入外部工程"],
    ["recover", "恢复自动保存"],
    ["component.import", "导入组件包"],
    ["component.export", "导出选中组件"],
    ["view.top", "顶视图"],
    ["view.front", "前视图"],
    ["view.right", "右视图"],
    ["view.iso", "轴测图"],
    ["projection", "切换投影"],
    ["grid", "显示/隐藏网格"],
    ["display.settings", "显示设置"],
    ["layout.toggle.props", "显示属性面板"],
    ["layout.toggle.tree", "显示对象树"],
    ["layout.toggle.materials", "显示材质面板"],
    ["layout.restore", "恢复默认布局"],
    ["profile.stretch", "型材推拉"],
    ["panel", "固定面板"],
    ["drawer.create", "抽屉"],
    ["main.door", "门"],
    ["component.create", "创建组件"],
    ["component.project", "项目组件"],
    ["freehand", "手绘"],
    ["arc.center", "圆心弧"],
    ["arc.two", "两点弧"],
    ["arc.three", "三点弧"],
    ["arc.sector", "扇形弧"],
    ["rotated-rectangle", "旋转矩形"],
    ["polygon", "正多边形"],
    ["eraser", "橡皮擦"],
    ["flip", "翻转"],
    ["dimension.batch", "批量尺寸"],
    ["dimension.frame", "一键框架标注"],
    ["dimension.list", "尺寸标注列表"],
    ["bom.show", "清单与图纸"],
    ["material.panel", "材质面板"],
    ["rbz.inspect", "RBZ兼容检查"],
    ["plugins", "插件管理"],
    ["plugin-folder", "插件目录"],
    ["help", "操作说明"],
    ["about", "关于"],
  ],
  export_d = Object.freeze([
    ...value4.map((arg20) => ({
      id: arg20.id,
      label: arg20.label,
      category: arg20.category,
    })),
    ...value5.map(([arg21, arg22]) => ({
      id: arg21,
      label: arg22,
      category: "general",
    })),
  ]),
  value6 = Object.fromEntries([
    ...value4.map((arg23) => [
      arg23.id,
      [
        arg23.key === " "
          ? "Space"
          : arg23.key === "+"
            ? "Plus"
            : arg23.key.toUpperCase(),
      ],
    ]),
    ...value5.map(([arg24, , ...arg25]) => [arg24, arg25]),
  ]);
value6.select.push("V");
var value7 = new Set(export_d.map((arg26) => arg26.id)),
  value8 = export_e(),
  value9 = new Map();
function fn6(arg27) {
  if (typeof arg27 != "string" || arg27.length > 40)
    throw Error("快捷键格式无效");
  let local21 = arg27.split("+"),
    local22 = local21.pop(),
    local23 = new Set(local21);
  if (
    local21.some((arg28) => !["Ctrl", "Alt", "Shift"].includes(arg28)) ||
    local23.size !== local21.length ||
    !local22 ||
    !(
      /^[A-Z0-9]$/.test(local22) ||
      ["Space", "Plus", "Delete", "Backspace", "Period", "Minus"].includes(
        local22,
      ) ||
      /^F(?:[1-9]|1[0-2])$/.test(local22)
    )
  )
    throw Error("快捷键格式无效");
  if (
    (local22 === "F4" && local23.has("Alt")) ||
    (!local23.size &&
      (/^[0-9]$/.test(local22) ||
        ["Period", "Minus", "X", "Y", "Z"].includes(local22)))
  )
    throw Error("该按键保留给系统或尺寸输入");
  return ["Ctrl", "Alt", "Shift"]
    .filter((arg29) => local23.has(arg29))
    .concat(local22)
    .join("+");
}
function export_e() {
  return {
    version: 1,
    bindings: Object.fromEntries(
      Object.entries(value6).map(([arg30, arg31]) => [arg30, [...arg31]]),
    ),
  };
}
function export_f(arg32) {
  if (
    !arg32 ||
    arg32.version !== 1 ||
    !arg32.bindings ||
    typeof arg32.bindings != "object" ||
    Array.isArray(arg32.bindings) ||
    Object.keys(arg32.bindings).some((arg33) => !value7.has(arg33))
  )
    throw Error("快捷键设置格式无效");
  let local24 = export_e().bindings,
    local25 = new Map();
  for (let [local26, local27] of Object.entries(arg32.bindings)) {
    if (!Array.isArray(local27) || local27.length > 4)
      throw Error("快捷键设置格式无效");
    local24[local26] = local27.map(fn6);
  }
  for (let [local28, local29] of Object.entries(local24))
    for (let local30 of local29) {
      if (local25.has(local30))
        throw Error(
          local30 +
            " 已分配给“" +
            export_d.find((arg34) => arg34.id === local25.get(local30)).label +
            "”",
        );
      local25.set(local30, local28);
    }
  return {
    version: 1,
    bindings: local24,
  };
}
function export_g(arg35) {
  return (
    (value8 = export_f(arg35)),
    (value9 = new Map(
      Object.entries(value8.bindings).flatMap(([arg36, arg37]) =>
        arg37.map((arg38) => [arg38, arg36]),
      ),
    )),
    export_h()
  );
}
function export_h() {
  return {
    version: 1,
    bindings: Object.fromEntries(
      Object.entries(value8.bindings).map(([arg39, arg40]) => [
        arg39,
        [...arg40],
      ]),
    ),
  };
}
function export_i(arg41) {
  if (arg41.isComposing || arg41.key === "Process") return null;
  let local31 =
    arg41.key === " "
      ? "Space"
      : arg41.key === "+"
        ? "Plus"
        : arg41.key === "."
          ? "Period"
          : arg41.key === "-"
            ? "Minus"
            : arg41.key.length === 1
              ? arg41.key.toUpperCase()
              : arg41.key;
  try {
    return fn6(
      [
        arg41.ctrlKey || arg41.metaKey ? "Ctrl" : null,
        arg41.altKey ? "Alt" : null,
        arg41.shiftKey && local31 !== "Plus" ? "Shift" : null,
        local31,
      ]
        .filter(Boolean)
        .join("+"),
    );
  } catch {
    return null;
  }
}
function export_j(arg42) {
  return value9.get(export_i(arg42)) || null;
}
function fn7(arg43) {
  return (value8.bindings[arg43] || []).join(" / ");
}
var fn8 = (arg44) => export_d.find((arg45) => arg45.id === arg44) || null;
export_g(value8);
var value10 = Object.freeze({
    new: "new.svg",
    open: "open.svg",
    save: "save.svg",
    cut: "cut.svg",
    copy: "copy.svg",
    paste: "paste.svg",
    delete: "delete.svg",
    undo: "undo.svg",
    redo: "redo.svg",
    select: "select.svg",
    "navigation.orbit": "navigation-orbit.svg",
    "navigation.pan": "navigation-pan.svg",
    move: "move.svg",
    rotate: "rotate.svg",
    "rotate.x": "rotate.svg",
    pushpull: "pushpull.svg",
    group: "group.svg",
    ungroup: "ungroup.svg",
    eraser: "eraser.svg",
    line: "line.svg",
    "arc.center": "arc.center.png",
    rectangle: "rectangle.svg",
    offset: "offset.svg",
    scale: "scale.svg",
    flip: "flip.svg",
    paint: "paint.svg",
    "component.create": "component-create.svg",
    measure: "measure.png",
    "dimension.create": "dimension-create.svg",
    "dimension.frame": "dimension-frame.png",
    "dimension.clear-all": "eraser.svg",
    grid: "grid.svg",
    snaps: "snaps.svg",
    fit: "fit.svg",
    freehand: "freehand.svg",
    "arc.two": "arc.two.png",
    "arc.three": "arc.three.png",
    "arc.sector": "arc.sector.png",
    "rotated-rectangle": "rotated-rectangle.svg",
    circle: "circle.svg",
    polygon: "polygon.svg",
    units: "units.svg",
    "component-library": "component-library.svg",
    "component.project": "component-project.svg",
    "bom.show": "bom-show.svg",
    "render.studio": "render-studio.svg",
    "board.machining": "board-machining.svg",
    "text3d.create": "text-3d.svg",
    "light-channel.open": "light-channel.svg",
    "wardrobe.open": "wardrobe-system.svg",
    "entry.add-part": "entry-add-part.svg",
    "frame.edit": "frame-edit.png",
    plugins: "plugins.svg",
    "display.settings": "display-settings.svg",
    "profile-library": "profile-library.png",
    "main.angle-profile": "main.angle-profile.png",
    "frame.create": "frame.create.png",
    "main.door": "main-door.svg",
    "main.edit-connector": "main.edit-connector.png",
    "main.panel-slot": "main.panel-slot.png",
    "main.panel-contour": "pegboard.png",
    "library.END_CAP": "library.END_CAP.png",
    "library.CORNER_PIECE": "library.CORNER_PIECE.png",
    "drawer.create": "drawer.svg",
    "library.ACCESSORY": "library.ACCESSORY.png",
    "library.FLOOR": "library.FLOOR.png",
    "shaft-guard.install": "line.svg",
    "library.FASTENERS": "library.FASTENERS.png",
    "main.angle-slice": "main.angle-slice.png",
  }),
  value11 = Object.freeze({
    new: ["新建工程", "创建空白工程；未保存时先显示确认。", "Ctrl+N"],
    open: ["打开工程", "打开已有工程文件。", "Ctrl+O"],
    save: ["保存工程", "将当前工程保存为 .YJL 文件。", "Ctrl+S"],
    cut: ["剪切", "复制选中对象，并删除可编辑的选中对象。"],
    copy: ["复制", "复制选中对象，准备在工程中粘贴。", "Ctrl+C"],
    paste: ["粘贴", "将已复制对象放到鼠标指定位置。", "Ctrl+V"],
    delete: ["删除", "删除选中的可编辑对象。", "Delete"],
    undo: ["撤销", "撤销上一步工程修改。", "Ctrl+Z"],
    redo: ["重做", "重新执行已撤销的修改。", "Ctrl+Y"],
    select: ["选择", "点选或框选对象，Shift 可多选。", "Space"],
    "navigation.orbit": ["环绕观察", "围绕模型转动观察视角。", "O"],
    "navigation.pan": ["平移视图", "移动观察位置，不移动模型。", "H"],
    move: ["移动", "指定基准点和目标点，移动选中对象。", "M"],
    rotate: ["平面旋转", "在平面内旋转选中对象；可输入角度。", "Q"],
    "rotate.x": [
      "绕 X 轴上下旋转",
      "沿 X 轴上下旋转选中对象；可输入角度。",
      "W",
    ],
    pushpull: ["推拉", "推拉面或块体；型材可调整端面长度。", "P"],
    group: ["成组", "将选中对象组织为一个组。", "Ctrl+G"],
    ungroup: ["解组", "解除选中对象的组关系。", "Ctrl+Shift+G"],
    eraser: ["橡皮擦", "擦除绘图边，按相邻面关系更新几何。"],
    line: ["直线", "逐点绘制线段；闭合边界可生成面。", "L"],
    freehand: ["手绘", "按鼠标轨迹绘制自由曲线。"],
    "arc.center": ["圆心弧", "指定圆心、起点和终点绘制圆弧。"],
    "arc.two": ["两点弧", "指定两个端点，再确定圆弧鼓出位置。"],
    "arc.three": ["三点弧", "指定三个经过点绘制圆弧。"],
    "arc.sector": ["扇形", "指定圆心与弧边界，绘制闭合扇形面。"],
    rectangle: ["矩形", "指定对角点绘制矩形面。", "R"],
    "rotated-rectangle": ["旋转矩形", "指定底边及第三点，绘制任意朝向的矩形。"],
    circle: ["圆", "指定圆心和半径绘制圆形面。", "C"],
    polygon: ["正多边形", "指定中心和半径绘制正多边形。"],
    offset: ["偏移", "按指定距离生成轮廓的平行边界。", "F"],
    scale: ["缩放", "拖动把手改变对象尺寸；标准型材仅缩放长度。", "S"],
    flip: ["翻转", "沿指定轴镜像选中对象。"],
    paint: ["油漆桶", "给面或零件应用材质，Alt 可吸取材质。", "G"],
    "component.create": ["创建组件", "将选中几何创建为可复用的项目组件。"],
    measure: [
      "卷尺 / 参考线",
      "测量两点距离，Tab 切换参考点或参考线模式。",
      "T",
    ],
    "dimension.create": ["尺寸标注", "选择两端点，再指定尺寸线的位置。", "D"],
    "dimension.frame": [
      "一键框架标注",
      "按当前展示面标注框架外宽、高、深和无板空格净尺寸；再次点击关闭当前范围的自动标注，手工标注保留。",
    ],
    "dimension.clear-all": [
      "一键清除全部标注",
      "一键删除工程中所有的尺寸标注（包括自动框架标注、手工标注及导入的历史标注），可按 Ctrl+Z 撤销。",
    ],
    grid: ["辅助网格", "显示或隐藏视口辅助网格。"],
    snaps: ["捕捉", "开启或关闭绘图与移动时的点位捕捉。"],
    fit: ["缩放全图", "调整视图，让模型完整显示。", "Shift+Z"],
    units: ["工程单位：毫米", "当前工程统一使用毫米（mm）；点击查看单位提示。"],
    "component-library": [
      "组件库",
      "打开本机组件目录，默认显示铝型材；可切换配件分类。",
    ],
    "component.project": [
      "项目组件",
      "从当前工程已创建的可复用组件中选择并放置。",
    ],
    "bom.show": [
      "清单与图纸",
      "查看工程构件与图纸入口，保留详细清单、切割方案及 HTML / CSV 导出。",
    ],
    "entry.add-part": [
      "添加零件",
      "打开组件库选择型号后放置；与“组件库”使用同一入口。",
    ],
    "frame.edit": [
      "成品参数更改",
      "选择同一成品的散件，更改外包尺寸、内部分格与层距。",
    ],
    plugins: ["插件管理", "查看、启停和安装本地插件，执行已加载的扩展命令。"],
    "display.settings": [
      "设置 / 背景",
      "调整背景、边线和阴影，以及镜头速度、吸附与自动保存。",
    ],
  }),
  fn9 = (arg46, arg47 = 20) => {
    let local32 = value10[arg46];
    if (!local32) return null;
    let local33 = document.createElement("img");
    return (
      (local33.src = "/assets/tool-icons/precision/" + local32),
      (local33.width = local33.height = arg47),
      (local33.alt = ""),
      (local33.dataset.icon = arg46),
      local33
    );
  },
  value12 = Object.freeze({
    "profile-library": ["铝型材", "打开型材库，选择型号后开始绘制。", "E"],
    "main.angle-profile": [
      "斜角铝型材",
      "自由角度绘制斜撑铝型材，自动计算角度、支持直接输入角度与两端自动斜切贴合。",
    ],
    "frame.create": [
      "成品",
      "选择双抽屉海洋板桌或方形框架，按外包尺寸生成构件。",
      "B",
    ],
    "main.door": ["门", "选择海洋板或铝框门，设置尺寸与开门方向。"],
    "main.edit-connector": ["编辑连接件", "连接件编辑工具尚未实现。"],
    "main.panel-slot": [
      "板材面",
      "拖框识别型材框架，选择插槽、内嵌或平铺固定。",
    ],
    "main.panel-contour": [
      "洞洞板",
      "选择金属或木质 / 亚克力，设置真实圆孔阵列并放置板件。",
    ],
    "bom.show": ["清单与图纸", "查看工程构件、加工图纸和切割方案。"],
    "render.studio": [
      "效果图渲染",
      "进入照片级 GPU 光追渲染工作室，切换 3 套棚景、5 种画幅并导出高清成图。",
    ],
    "board.machining": [
      "板件加工",
      "选中板件后开圆孔、方孔、腰圆、拱形孔，木板可铣槽；四角 R 与拱形 / 椭圆外形。",
    ],
    "text3d.create": [
      "3D文字",
      "使用免费商用字体（思源黑体、站酷系列、马善政楷书等）生成 3D 立体字，支持赋予木纹/亚克力/金属/色卡等任意材质。",
    ],
    "light-channel.open": [
      "灯槽系统",
      "选中板材（及中间/相邻铝型材），2D CAD 拖拽定位灯槽，一键联动板材铣灯槽 + 铝型材自动打穿线通孔 + 生成可调色温的 3D 发光灯带。",
    ],
    "wardrobe.open": [
      "开放式衣柜",
      "独立 CAD 式开放式衣柜系统：输入长宽高并拖拽调节各功能区，一键生成铝型材骨架、可选挂衣杆（光轴/椭圆杆/型材杆）、抽屉、层板、局部/侧面洞洞板、全封侧板与底部脚杯/脚轮。",
    ],
    "library.END_CAP": ["端盖", "打开组件库中的端盖分类。"],
    "library.CORNER_PIECE": [
      "三通",
      "在三根正交型材可安装的交点显示标记，点击安装对应规格的三通。",
    ],
    "drawer.create": [
      "抽屉",
      "木作输入柜内净空尺寸；铝框输入净高、净深，再选择两根侧纵梁实测净宽。",
    ],
    "library.ACCESSORY": ["配件", "打开组件库中的配件分类。"],
    "library.FLOOR": ["地脚", "打开组件库中的地脚分类。"],
    "shaft-guard.install": [
      "光轴",
      "选择 SHF 对面安装或 SK 立式安装，按槽面定位并预览光轴。",
    ],
    "library.FASTENERS": [
      "自动连接件",
      "按所选接头生成或移除打孔攻丝、滑块连接。",
    ],
    "main.angle-slice": [
      "角切割",
      "对铝型材端面进行 1°–60° 斜切，拐角自动识别双边对切，并自动生成厂家斜切加工图。",
    ],
  }),
  value13 = false,
  value14 = null,
  value15 = null,
  value16 = 400,
  value17 = "toolbar-function-tooltip",
  fn10 = (arg48) => {
    let local34 =
      value12[arg48.dataset.iconKey] || value11[arg48.dataset.iconKey];
    if (!local34) return null;
    if (arg48.dataset.toolFamily)
      return [local34[0] + "子工具", "展开同类绘图工具，选择需要的绘制方式。"];
    if (arg48.disabled && arg48.dataset.iconKey === "frame.create")
      return [local34[0], "成品功能尚未加载；启用成品插件后可用。", local34[2]];
    let local35 = arg48.dataset.group;
    return local35
      ? [local35 + " · " + local34[0], local34[1], local34[2]]
      : local34;
  };
function fn11() {
  (clearTimeout(value14),
    (value14 = null),
    value15?.removeAttribute("aria-describedby"),
    (value15 = null),
    document.getElementById(value17)?.remove());
}
function fn12(arg49) {
  let local36 = fn10(arg49);
  if (!local36 || !arg49.isConnected) return;
  let local37 = arg49.getBoundingClientRect();
  if (
    local37.right <= 0 ||
    local37.left >= innerWidth ||
    local37.bottom <= 0 ||
    local37.top >= innerHeight
  )
    return;
  let local38 = document.createElement("div");
  ((local38.id = value17),
    (local38.className = "toolbar-tooltip"),
    local38.setAttribute("role", "tooltip"));
  let local39 = document.createElement("div");
  local39.className = "toolbar-tooltip-heading";
  let local40 = document.createElement("strong");
  ((local40.textContent = local36[0]), local39.append(local40));
  let local41 = arg49.dataset.command,
    local42 =
      local41 === "profile.stretch"
        ? fn7(local41) || fn7("pushpull")
        : fn8(local41)
          ? fn7(local41)
          : local36[2];
  if (local42) {
    let local51 = document.createElement("kbd");
    ((local51.textContent = local42), local39.append(local51));
  }
  let local43 = document.createElement("p");
  ((local43.textContent = local36[1]),
    local38.append(local39, local43),
    document.body.append(local38));
  let local44 = local38.getBoundingClientRect(),
    local45 = 8,
    local46 = 8,
    local47 = document
      .querySelector("#quick-toolbar")
      .getBoundingClientRect().bottom,
    local48 = arg49.closest(".tool-family-menu"),
    local49 = local48 ? local37.right + local46 : local37.left,
    local50 = local48
      ? local37.top
      : Math.max(local37.bottom, local47) + local46;
  (local48 &&
    local49 + local44.width > innerWidth - local45 &&
    (local49 = local37.left - local44.width - local46),
    (local49 = Math.max(
      local45,
      Math.min(local49, innerWidth - local44.width - local45),
    )),
    local50 + local44.height > innerHeight - local45 &&
      (local50 = local37.top - local44.height - local46),
    (local38.style.left = local49 + "px"),
    (local38.style.top = Math.max(local45, local50) + "px"),
    arg49.setAttribute("aria-describedby", value17),
    (value15 = arg49));
}
function fn13(arg50) {
  (arg50 === value15 && value14) ||
    (arg50 === value15 && document.getElementById(value17)) ||
    (fn11(),
    !(!arg50 || !fn10(arg50)) &&
      ((value15 = arg50),
      (value14 = setTimeout(() => {
        ((value14 = null), fn12(arg50));
      }, value16))));
}
var fn14 = (arg51) => arg51.target?.closest?.("[data-icon-key]");
function fn15() {
  if (!value13) {
    ((value13 = true),
      document.addEventListener("pointerover", (arg52) => {
        let local52 = fn14(arg52);
        local52 && !local52.contains(arg52.relatedTarget) && fn13(local52);
      }),
      document.addEventListener("pointerout", (arg53) => {
        let local53 = fn14(arg53);
        local53 && !local53.contains(arg53.relatedTarget) && fn11();
      }),
      document.addEventListener("focusin", (arg54) => {
        let local54 = fn14(arg54);
        local54 &&
          (local54.scrollIntoView({
            block: "nearest",
            inline: "nearest",
          }),
          fn13(local54));
      }),
      document.addEventListener("focusout", fn11),
      document.addEventListener("pointerdown", fn11, true),
      document.addEventListener("click", fn11, true),
      document.addEventListener(
        "keydown",
        (arg55) => {
          arg55.key === "Escape" && fn11();
        },
        true,
      ),
      document.addEventListener("scroll", fn11, true));
    for (let local55 of document.querySelectorAll(
      "#main-toolbar,#quick-toolbar",
    ))
      local55.addEventListener(
        "wheel",
        (arg56) => {
          arg56.ctrlKey ||
            local55.scrollWidth <= local55.clientWidth ||
            (arg56.preventDefault(),
            (local55.scrollLeft +=
              Math.abs(arg56.deltaX) > Math.abs(arg56.deltaY)
                ? arg56.deltaX
                : arg56.deltaY));
        },
        {
          passive: false,
        },
      );
    (window.addEventListener("resize", fn11),
      window.addEventListener("blur", fn11));
  }
}
import * as THREE from "three";
var value18 = "http://www.w3.org/2000/svg",
  value19 = [
    {
      id: "right",
      label: "右",
      axis: "X",
      vec: new THREE.Vector3(1, 0, 0),
      positive: true,
    },
    {
      id: "left",
      label: "左",
      axis: "-X",
      vec: new THREE.Vector3(-1, 0, 0),
      positive: false,
    },
    {
      id: "front",
      label: "前",
      axis: "-Y",
      vec: new THREE.Vector3(0, -1, 0),
      positive: true,
    },
    {
      id: "back",
      label: "后",
      axis: "Y",
      vec: new THREE.Vector3(0, 1, 0),
      positive: false,
    },
    {
      id: "top",
      label: "顶",
      axis: "Z",
      vec: new THREE.Vector3(0, 0, 1),
      positive: true,
    },
    {
      id: "bottom",
      label: "底",
      axis: "-Z",
      vec: new THREE.Vector3(0, 0, -1),
      positive: false,
    },
  ];
function fn16(arg57, arg58 = {}) {
  let local56 = document.createElementNS(value18, arg57);
  for (let [local57, local58] of Object.entries(arg58))
    local56.setAttribute(local57, String(local58));
  return local56;
}
function fn17(arg59) {
  let local59 = document.querySelector("#view-buttons");
  if (!local59) return null;
  let local60 = 76,
    local61 = local60 / 2,
    local62 = 24,
    local63 = document.createElement("div");
  ((local63.className = "view-gizmo-sphere"),
    local63.setAttribute("role", "group"),
    local63.setAttribute("aria-label", "三维视图导航球"),
    (local63.title = "点击切换视角，拖动球体环绕观察"));
  let local64 = fn16("svg", {
      class: "view-gizmo-svg",
      viewBox: "0 0 " + local60 + " " + local60,
      width: local60,
      height: local60,
    }),
    local65 = new Map();
  for (let local77 of value19) {
    if (!local77.positive) continue;
    let local78 = fn16("line", {
      x1: local61,
      y1: local61,
      x2: local61,
      y2: local61,
      stroke: "#9ca3af",
      "stroke-width": 1.3,
      "stroke-linecap": "round",
      opacity: 0.7,
    });
    (local64.append(local78), local65.set(local77.id, local78));
  }
  local63.append(local64);
  let local66 = value19.map((arg60) => {
      let local79 = document.createElement("button");
      return (
        (local79.type = "button"),
        (local79.className =
          "view-gizmo-node " +
          (arg60.positive ? "is-primary" : "is-secondary")),
        (local79.dataset.view = arg60.id),
        (local79.textContent = arg60.label),
        (local79.title = arg60.label + "视图 (" + arg60.axis + ")"),
        local79.setAttribute("aria-label", arg60.label + "视图"),
        local79.addEventListener("click", (arg61) => {
          (arg61.stopPropagation(),
            !local71 && arg59.viewport.standard(arg60.id));
        }),
        local63.append(local79),
        {
          ...arg60,
          button: local79,
        }
      );
    }),
    local67 = document.createElement("div");
  local67.className = "view-gizmo-actions";
  let local68 = document.createElement("button");
  ((local68.type = "button"),
    (local68.dataset.view = "iso"),
    (local68.textContent = "轴测"),
    (local68.title = "标准轴测视角"),
    local68.addEventListener("click", () => arg59.viewport.standard("iso")));
  let local69 = document.createElement("button");
  ((local69.type = "button"),
    (local69.id = "fit"),
    (local69.textContent = "全图"),
    (local69.title = "缩放显示全部模型 (Shift+Z)"),
    local69.addEventListener("click", () => arg59.viewport.fit()),
    local67.append(local68, local69),
    local59.classList.add("view-gizmo"),
    local59.replaceChildren(local63, local67));
  let local70 = false,
    local71 = false,
    local72 = 0,
    local73 = 0;
  (local63.addEventListener("pointerdown", (arg62) => {
    arg62.button === 0 &&
      ((local70 = true),
      (local71 = false),
      (local72 = arg62.clientX),
      (local73 = arg62.clientY));
  }),
    local63.addEventListener("pointermove", (arg63) => {
      if (!local70) return;
      let local80 = arg63.clientX - local72,
        local81 = arg63.clientY - local73;
      if (!local71) {
        if (Math.hypot(local80, local81) < 4) return;
        ((local71 = true), local63.setPointerCapture?.(arg63.pointerId));
      }
      ((local72 = arg63.clientX), (local73 = arg63.clientY));
      let local82 = arg59.viewport.controls.target,
        local83 = arg59.viewport.camera.position.clone().sub(local82),
        local84 = local83.length();
      if (local84 < 0.000001) return;
      let local85 = Math.atan2(local83.y, local83.x) - local80 * 0.014,
        local86 =
          Math.acos(THREE.MathUtils.clamp(local83.z / local84, -1, 1)) -
          local81 * 0.014;
      ((local86 = THREE.MathUtils.clamp(local86, 0.03, Math.PI - 0.03)),
        local83.set(
          local84 * Math.sin(local86) * Math.cos(local85),
          local84 * Math.sin(local86) * Math.sin(local85),
          local84 * Math.cos(local86),
        ),
        arg59.viewport.camera.position.copy(local82).add(local83),
        arg59.viewport.controls.update());
    }));
  let fn26 = (arg64) => {
    local70 &&
      ((local70 = false),
      local63.hasPointerCapture?.(arg64.pointerId) &&
        local63.releasePointerCapture(arg64.pointerId),
      local71 &&
        setTimeout(() => {
          local71 = false;
        }, 0));
  };
  (local63.addEventListener("pointerup", fn26),
    local63.addEventListener("pointercancel", fn26));
  let local74 = new THREE.Quaternion(),
    local75 = new THREE.Vector3(),
    local76 = "",
    fn27 = () => {
      let local87 = arg59.viewport?.camera?.quaternion;
      if (!local87) return;
      let local88 =
        local87.x.toFixed(4) +
        "," +
        local87.y.toFixed(4) +
        "," +
        local87.z.toFixed(4) +
        "," +
        local87.w.toFixed(4);
      if (local88 === local76) return;
      ((local76 = local88), local74.copy(local87).invert());
      let local89 = local66.map(
        (arg65) => (
          local75.copy(arg65.vec).applyQuaternion(local74),
          {
            node: arg65,
            x: local61 + local75.x * local62,
            y: local61 - local75.y * local62,
            z: local75.z,
          }
        ),
      );
      local89.sort((arg66, arg67) => arg66.z - arg67.z);
      for (let local90 = 0; local90 < local89.length; local90++) {
        let {
            node: local91,
            x: local92,
            y: local93,
            z: local94,
          } = local89[local90],
          local95 = (local94 + 1) / 2,
          local96 = 0.84 + local95 * 0.2;
        ((local91.button.style.left = local92.toFixed(1) + "px"),
          (local91.button.style.top = local93.toFixed(1) + "px"),
          (local91.button.style.zIndex = String(local90 + 2)),
          (local91.button.style.opacity = (
            local91.positive ? 0.5 + local95 * 0.5 : 0.28 + local95 * 0.52
          ).toFixed(2)),
          (local91.button.style.transform =
            "translate(-50%,-50%) scale(" + local96.toFixed(3) + ")"));
        let local97 = local65.get(local91.id);
        local97 &&
          (local97.setAttribute("x2", local92.toFixed(1)),
          local97.setAttribute("y2", local93.toFixed(1)),
          local97.setAttribute("opacity", (0.25 + local95 * 0.55).toFixed(2)));
      }
    };
  return (
    fn27(),
    {
      sync: fn27,
    }
  );
}
var value20 = {
    "main.panel-slot": {
      title: "板材面 · 使用教程",
      summary:
        "沿四根共面铝型材一键生成插槽、内嵌或平铺板材，自动切角并配齐固定件。",
      media: "/assets/tool-guides/board-surface-toolbar.webp",
      steps: [
        "点击顶部「板材面」进入添加模式，在画布点选框架开口的四根边梁。",
        "在右侧面板选择「插槽固定 / 内嵌固定 / 平铺固定」并微调厚度、缩边与切角。",
        "点击「生成板材面」自动落位真实板件与层板托/卡槽条，同步写入清单与加工图。",
      ],
      tips: [
        "按 Esc 或点「退出模式」返回常规建模；选中已生成板面可随时在右侧修改参数。",
      ],
    },
    "main.panel-contour": {
      title: "洞洞板 · 使用教程",
      summary:
        "参数化生成金属、木质或亚克力真实孔阵洞洞板，支持圆孔、大小孔及宜家跑道孔。",
      media: "/assets/tool-guides/pegboard-toolbar.webp",
      steps: [
        "点击顶部「洞洞板」，选择材质与孔阵布局（支持「宜家跑道孔 SKÅDIS」）。",
        "调整宽高、板厚、孔径/槽长与孔距，预览区实时校验孔阵排布。",
        "点击「生成并放置」后在画布单击落位，自动同步 CNC DXF 与加工图。",
      ],
      tips: ["选中已有普通面板再点「洞洞板」，可在原板上直接原位开洞洞孔。"],
    },
    "library.FASTENERS": {
      title: "自动连接件 · 使用教程",
      summary:
        "一键批量识别铝型材接头并生成连接件与加工孔图，无需手动逐个摆放。",
      media: "/assets/tool-guides/auto-connector-toolbar.webp",
      steps: [
        "在画布中框选需要连接的铝型材（或在弹窗中切换作用范围为「整个工程」）。",
        "点击顶部工具栏「自动连接件」，选择需要的连接方式。",
        "点击「开启并生成」并确认，所有接头自动装配并同步写入 BOM 与图纸。",
      ],
      tips: ["支持随时点击「移除」整批清理，或按 Ctrl+Z 一键撤销。"],
    },
    "auto-connector.machining": {
      title: "打孔攻丝连接 · 使用教程",
      summary: "自动为所选型材接头批量生成沉头过孔与端面攻丝加工记录。",
      media: "/assets/tool-guides/auto-connector-machining.webp",
      steps: [
        "先在画布中框选接头两侧的铝型材（至少 2 根），或切到「整个工程」。",
        "点击本卡片右侧「开启并生成」，打开核对弹窗。",
        "确认入口面后点「生成加工图」，系统自动写入过孔与端攻丝加工数据。",
      ],
      tips: ["适合隐藏式高强度框架，可在「清单与图纸」直接导出工厂加工图。"],
    },
    "auto-connector.slider": {
      title: "滑块连接 · 使用教程",
      summary: "自动为所选接头批量装配隐藏式槽内滑块与紧定螺钉套装。",
      media: "/assets/tool-guides/auto-connector-slider.webp",
      steps: [
        "先在画布中框选需要连接的型材（或将作用范围切换为「整个工程」）。",
        "点击右侧「开启并生成」，核对系统自动匹配的 20/30/40 系列滑块数量。",
        "点击「批量安装」即可在所有接头槽内生成真实 3D 滑块并计入清单。",
      ],
      tips: ["适合需要后期沿槽微调位置的横梁与可调层架。"],
    },
    "auto-connector.corner": {
      title: "角码一键装配 · 使用教程",
      summary: "自动在所选直角型材内侧批量放置 90° 压铸角码、螺栓与 T 型螺母。",
      media: "/assets/tool-guides/auto-connector-corner.webp",
      steps: [
        "在画布中框选需要装配角码的型材（或将作用范围切换为「整个工程」）。",
        "点击右侧「开启并生成」，确认每个接头的角码规格与数量。",
        "点击「批量安装」，所有内转角自动补齐角码与全套紧固件。",
      ],
      tips: ["免打孔免攻丝，新手 DIY 与常规框架最快捷的加固方式。"],
    },
    "auto-connector.slot-angle": {
      title: "内置角槽 · 使用教程",
      summary: "自动在直角接头槽腔内部批量装配隐藏式 L 型内置角槽件。",
      media: "/assets/tool-guides/auto-connector-slot-angle.webp",
      steps: [
        "在画布中框选需要隐藏连接的直角型材（或选择「整个工程」）。",
        "点击右侧「开启并生成」，查看接头列表。",
        "点击「批量安装」，L 型角槽自动插入槽内并配齐双侧顶丝。",
      ],
      tips: ["外观完全平整无凸出，不影响外侧贴装门板或亚克力板。"],
    },
    "auto-connector.flat-plate": {
      title: "外置连接板 · 使用教程",
      summary: "自动按接头形状匹配 L / T / 十字型外置金属连接板与螺栓。",
      media: "/assets/tool-guides/auto-connector-flat-plate.webp",
      steps: [
        "在画布中框选共面相交的型材（支持 L / T / 十字接头）。",
        "点击右侧「开启并生成」，核对连接板样式与紧固件明细。",
        "点击「批量安装」，连接板自动贴合外侧面并同步写入 BOM 清单。",
      ],
      tips: ["适合重载外侧加固或内转角空间受限的结构。"],
    },
  },
  value21 = null,
  value22 = null,
  value23 = null,
  value24 = null,
  value25 = false;
function fn18() {
  return (
    value21?.isConnected ||
      ((value21 = export_m("aside", {
        id: "tool-guide-popover",
        class: "tool-guide-popover",
        role: "tooltip",
        hidden: "",
      })),
      value21.addEventListener("pointerenter", () => {
        clearTimeout(value23);
      }),
      value21.addEventListener("pointerleave", () => {
        fn19();
      }),
      document.body.append(value21),
      value25 ||
        ((value25 = true),
        window.addEventListener("keydown", (arg68) => {
          arg68.key === "Escape" && export_k();
        }),
        window.addEventListener(
          "pointerdown",
          (arg69) => {
            value21 &&
              !value21.hidden &&
              !value21.contains(arg69.target) &&
              export_k();
          },
          true,
        ),
        window.addEventListener("resize", () => export_k()))),
    value21
  );
}
function export_k() {
  (clearTimeout(value22),
    clearTimeout(value23),
    (value24 = null),
    value21 &&
      ((value21.hidden = true), value21.classList.remove("is-visible")));
}
function fn19(arg70 = 180) {
  (clearTimeout(value22),
    clearTimeout(value23),
    (value23 = setTimeout(() => export_k(), arg70)));
}
function fn20(arg71, arg72, arg73 = "auto") {
  let local98 = arg71.getBoundingClientRect(),
    local99 = window.innerWidth,
    local100 = window.innerHeight,
    local101 = 12,
    local102 = 10,
    local103 = arg72.offsetWidth || 520,
    local104 = arg72.offsetHeight || 480,
    local105,
    local106;
  (arg73 === "bottom" || local98.top < 90
    ? ((local105 = Math.min(
        local99 - local103 - local101,
        Math.max(local101, local98.left + (local98.width - local103) / 2),
      )),
      (local106 = local98.bottom + local102),
      local106 + local104 > local100 - local101 &&
        (local106 = Math.max(local101, local98.top - local104 - local102)))
    : (local98.right + local102 + local103 <= local99 - local101
        ? (local105 = local98.right + local102)
        : local98.left - local102 - local103 >= local101
          ? (local105 = local98.left - local102 - local103)
          : (local105 = Math.min(
              local99 - local103 - local101,
              Math.max(local101, local98.left + (local98.width - local103) / 2),
            )),
      (local106 = Math.min(
        local100 - local104 - local101,
        Math.max(local101, local98.top - 12),
      ))),
    (arg72.style.left = Math.round(local105) + "px"),
    (arg72.style.top = Math.round(local106) + "px"));
}
function fn21(arg74, arg75, arg76 = "auto") {
  let local107 = value20[arg75];
  if (!local107 || !arg74?.isConnected) return;
  let local108 = fn18(),
    local109 = export_m(
      "div",
      {
        class: "tg-stage",
      },
      export_m("img", {
        class: "tg-video",
        src: local107.media,
        alt: local107.title,
      }),
    ),
    local110 = export_m(
      "ol",
      {
        class: "tg-steps",
      },
      ...local107.steps.map((arg77) =>
        export_m("li", {
          text: arg77,
        }),
      ),
    ),
    local111 = export_m(
      "ul",
      {
        class: "tg-tips",
      },
      ...local107.tips.map((arg78) =>
        export_m("li", {
          text: arg78,
        }),
      ),
    );
  (local108.replaceChildren(
    export_m(
      "div",
      {
        class: "tg-head",
      },
      export_m("span", {
        class: "tg-badge",
        text: "工具向导",
      }),
      export_m("strong", {
        class: "tg-title",
        text: local107.title,
      }),
    ),
    export_m("p", {
      class: "tg-summary",
      text: local107.summary,
    }),
    local109,
    export_m("div", {
      class: "tg-section-label",
      text: "操作步骤",
    }),
    local110,
    export_m("div", {
      class: "tg-section-label",
      text: "提示",
    }),
    local111,
  ),
    (local108.hidden = false),
    fn20(arg74, local108, arg76),
    requestAnimationFrame(() => {
      value24 === arg74 && local108.classList.add("is-visible");
    }));
}
function export_l(
  arg79,
  arg80,
  { delayMs: arg81 = 520, placement: arg82 = "auto" } = {},
) {
  !arg79 ||
    !value20[arg80] ||
    ((arg79.dataset.toolGuide = arg80),
    arg79.addEventListener("pointerenter", () => {
      (clearTimeout(value23),
        clearTimeout(value22),
        (value24 = arg79),
        (value22 = setTimeout(() => {
          value24 === arg79 && fn21(arg79, arg80, arg82);
        }, arg81)));
    }),
    arg79.addEventListener("pointerleave", () => {
      value24 === arg79 && fn19(180);
    }),
    arg79.addEventListener("pointerdown", () => export_k()));
}
var fn22 = (arg83) =>
    String(arg83)
      .replace(/MAY-?CAD/gi, "")
      .replace(/ {2,}/g, " ")
      .trim(),
  export_m = (arg84, arg85 = {}, ...arg86) => {
    let local112 = document.createElement(arg84);
    for (let [local113, local114] of Object.entries(arg85))
      local113 === "text"
        ? (local112.textContent = fn22(local114))
        : local113 === "class"
          ? (local112.className = local114)
          : local113.startsWith("on")
            ? local112.addEventListener(
                local113.slice(2).toLowerCase(),
                local114,
              )
            : local114 !== void 0 &&
              local112.setAttribute(
                local113,
                ["title", "aria-label", "placeholder"].includes(local113)
                  ? fn22(local114)
                  : local114,
              );
    for (let local115 of arg86) local112.append(local115);
    return local112;
  },
  export_n = (arg87, arg88 = 16) =>
    export_m("img", {
      src: "/assets/reference/icons/" + arg88 + "/" + arg87 + ".png",
      alt: "",
    }),
  fn23 = (arg89, arg90 = "") =>
    arg89 === "profile.stretch"
      ? fn7(arg89) || fn7("pushpull")
      : fn8(arg89)
        ? fn7(arg89)
        : arg90,
  export_o = class {
    constructor(arg91) {
      ((this.app = arg91),
        fn15(),
        (this.measure = document.querySelector("#measure")),
        this.measure.addEventListener("keydown", (arg92) => {
          (arg92.key === "Enter" &&
            (arg92.preventDefault(), arg91.input.value(this.measure.value)),
            arg92.key === "Escape" &&
              (this.measure.blur(), arg91.input.activate("select")));
        }),
        document.querySelectorAll("[data-command]").forEach(
          (arg93) =>
            (arg93.onclick = (arg94) =>
              arg91.command(arg93.dataset.command, {
                freeDirection: arg94.ctrlKey,
              })),
        ),
        (document.querySelector("#projection").onclick = () => {
          ((document.querySelector("#projection").textContent =
            arg91.viewport.projection()),
            arg91.input.tool?.reposition?.());
        }));
      let local116 = fn17(arg91);
      (local116
        ? (this.viewGizmo = local116)
        : ((document.querySelector("#fit").onclick = () =>
            arg91.viewport.fit()),
          document
            .querySelectorAll("[data-view]")
            .forEach(
              (arg95) =>
                (arg95.onclick = () =>
                  arg91.viewport.standard(arg95.dataset.view)),
            )),
        document.querySelector("#viewport").append(
          export_m("span", {
            id: "snap-marker",
            hidden: "",
          }),
        ));
    }
    ["message"](arg96, arg97 = false) {
      let local117 = arg97 ? export_c(arg96) : String(arg96 ?? "");
      fn3(arg97 ? "ERROR" : "INFO", "ui.toast", local117);
      let local118 = document.querySelector("#toast");
      ((local118.textContent = local117),
        (local118.hidden = false),
        local118.classList.toggle("error", arg97),
        clearTimeout(this.toastTimer),
        (this.toastTimer = setTimeout(
          () => (local118.hidden = true),
          arg97 ? 9000 : 5000,
        )));
    }
    ["toolChanged"](arg98, arg99) {
      ((document.querySelector("#tool-status").textContent = arg99),
        (document.querySelector("#snap-label").hidden = true),
        document.querySelector("#snap-marker")?.setAttribute("hidden", ""),
        (document.querySelector("#snap-status").textContent = ""),
        document
          .querySelectorAll("[data-tool]")
          .forEach((arg100) =>
            arg100.classList.toggle("active", arg100.dataset.tool === arg98),
          ));
    }
    ["setMeasure"](arg101) {
      document.activeElement !== this.measure && (this.measure.value = arg101);
    }
    ["setMeasureMode"](arg102 = "尺寸") {
      let local119 = document.querySelector("#measure-mode");
      local119 && (local119.textContent = arg102);
    }
    ["setMeasureTotal"](arg103 = "") {
      let local120 = document.querySelector("#measure-total");
      local120 && (local120.textContent = arg103);
    }
    ["floatingMeasure"](arg104, arg105, arg106) {
      let local121 = document.querySelector("#floating-measure");
      if (!local121) {
        let local123 = export_m("input", {
          type: "text",
          "aria-label": "推拉增量 mm",
        });
        ((local121 = export_m(
          "label",
          {
            id: "floating-measure",
            class: "floating-measure",
          },
          export_m("span", {
            text: "增量 mm",
          }),
          local123,
          export_m("output"),
        )),
          this.app.viewport.el.append(local121),
          local123.addEventListener("keydown", (arg107) => {
            (arg107.key === "Enter" &&
              (arg107.preventDefault(), this.app.input.value(local123.value)),
              arg107.key === "Escape" &&
                (arg107.preventDefault(), this.app.input.activate("select")));
          }));
      }
      let local122 = local121.querySelector("input");
      (document.activeElement !== local122 && (local122.value = arg105),
        (local121.querySelector("output").textContent = arg106),
        (local121.style.left =
          Math.max(
            8,
            Math.min(arg104.x + 18, this.app.viewport.el.clientWidth - 185),
          ) + "px"),
        (local121.style.top =
          Math.max(
            36,
            Math.min(arg104.y + 12, this.app.viewport.el.clientHeight - 90),
          ) + "px"));
    }
    ["hideFloatingMeasure"]() {
      document.querySelector("#floating-measure")?.remove();
    }
    ["snap"](arg108, arg109) {
      let local124 =
          this.app.input.toolId === "measure"
            ? this.app.input.tool?.measureStage
            : null,
        local125 = local124 ? local124 + " · " : "",
        local126 =
          local125 +
          arg108.label +
          "  " +
          arg108.point
            .toArray()
            .map((arg110) => arg110.toFixed(1))
            .join(", ");
      document.querySelector("#snap-status").textContent = local126;
      let local127 = document.querySelector("#snap-label");
      ((local127.textContent =
        local125 + arg108.label + (arg109 ? " · 已锁定" : "")),
        local127.classList.toggle(
          "measure-stage-end",
          local124 === "选择终点",
        ));
      let local128 = new Set([
        "select",
        "paint",
        "shaft-guard",
        "three-way",
        "floor",
        "end-cap",
      ]);
      ((local127.hidden =
        local128.has(this.app.input.toolId) ||
        (arg108.label === "网格" && !arg109) ||
        this.app.input.tool?.snapFeedback?.kind === "coplanar"),
        (local127.style.left =
          Math.min(
            this.app.input.pointer.x + 15,
            this.app.viewport.el.clientWidth - 130,
          ) + "px"),
        (local127.style.top = this.app.input.pointer.y + 15 + "px"));
      let local129 = document.querySelector("#snap-marker");
      if (local129 && ((local129.hidden = !arg108.marker), arg108.marker)) {
        let local130 = this.app.viewport.project(arg108.point);
        ((local129.style.left = local130.x + "px"),
          (local129.style.top = local130.y + "px"),
          local129.classList.toggle(
            "is-midpoint",
            arg108.kind === "midpoint" ||
              arg108.kind === "profile-midpoint" ||
              /中点/.test(arg108.label || ""),
          ));
      }
    }
    ["selectionRect"](arg111, arg112) {
      let local131 = document.querySelector("#selection-rect");
      ((local131.hidden = false),
        Object.assign(local131.style, {
          left: Math.min(arg111.x, arg112.x) + "px",
          top: Math.min(arg111.y, arg112.y) + "px",
          width: Math.abs(arg111.x - arg112.x) + "px",
          height: Math.abs(arg111.y - arg112.y) + "px",
          borderStyle: arg112.x < arg111.x ? "dashed" : "solid",
        }));
    }
    ["hideSelectionRect"]() {
      document.querySelector("#selection-rect").hidden = true;
    }
    ["closeContext"]() {
      (this.contextCleanup?.(),
        (this.contextCleanup = null),
        document.querySelector("#context-menu")?.remove());
    }
    ["contextMenu"](arg113, arg114) {
      this.closeContext();
      let local132 = this.app;
      local132.input.activate("select");
      let local133 = local132.viewport.hit(arg114.x, arg114.y),
        local134 = local133?.object.userData.entityId;
      local134 && !local132.doc.selection.has(local134)
        ? local132.doc.select([local134])
        : local134 || local132.doc.select([]);
      let local135 = export_m("div", {
          id: "context-menu",
          class: "context-menu",
          role: "menu",
        }),
        fn28 = (arg115, arg116, arg117 = "", arg118 = true) => {
          let local140 = export_m(
            "button",
            {
              role: "menuitem",
              "data-context-command": arg116,
              onclick: () => {
                (this.closeContext(), local132.command(arg116));
              },
            },
            export_m("span", {
              text: arg115,
            }),
            export_m("kbd", {
              text: fn23(arg116, arg117),
            }),
          );
          ((local140.disabled = !arg118), local135.append(local140));
        };
      for (let local141 of local132.host.contextActions.values())
        fn28(
          local141.label,
          local141.id,
          local141.shortcut,
          local141.enabled?.() !== false,
        );
      let local136 =
          local134 &&
          local132.doc.state.entities.find((arg119) => arg119.id === local134),
        local137 = !!local136 && !local136.locked,
        local138 = local132.doc.state.entities.filter((arg120) =>
          local132.doc.selection.has(arg120.id),
        ),
        local139 =
          local138.length > 0 &&
          local138.every((arg121) => !arg121.locked && !arg121.hidden);
      (fn28("成组", "group", "Ctrl+G", local139 && local138.length > 1),
        fn28(
          "解组",
          "ungroup",
          "Ctrl+Shift+G",
          local139 &&
            local138.some(
              (arg122) =>
                arg122.groupId ||
                (arg122.type === "component" &&
                  (local132.doc.state.definitions[arg122.componentId]
                    ?.doorSpec ||
                    local132.doc.state.definitions[arg122.componentId]
                      ?.drawerSpec)),
            ),
        ),
        fn28("平面旋转", "rotate", "Q", local137),
        fn28("绕 X 轴上下旋转", "rotate.x", "W", local137),
        fn28("删除", "delete", "Del", !!local134),
        fn28("隐藏选中模型", "hide-selected", "", !!local134),
        fn28(
          "显示最后隐藏",
          "show-last",
          "",
          !!local132.doc.state.hiddenBatches?.length,
        ),
        fn28(
          "显示全部模型",
          "show-all",
          "",
          local132.doc.state.entities.some((arg123) => arg123.hidden),
        ),
        fn28("操作 / 显示设置…", "display.settings"),
        fn28("缩放全图", "fit", "Shift+Z"),
        document.body.append(local135),
        (local135.style.left =
          Math.min(arg113.clientX, innerWidth - local135.offsetWidth - 8) +
          "px"),
        (local135.style.top =
          Math.min(arg113.clientY, innerHeight - local135.offsetHeight - 8) +
          "px"));
      let fn29 = (arg124) => {
        local135.contains(arg124.target) || this.closeContext();
      };
      (document.addEventListener("pointerdown", fn29),
        (this.contextCleanup = () =>
          document.removeEventListener("pointerdown", fn29)));
    }
    ["dialog"](
      arg125,
      arg126,
      {
        width: arg127 = 560,
        buttons: arg128 = [],
        modal: arg129 = false,
        report: arg130 = false,
      } = {},
    ) {
      let local142 = export_m("dialog", {
        "data-modal": String(arg129),
      });
      local142.style.width = arg127 + "px";
      let fn30 = () => local142.close(),
        local143 = export_m(
          "header",
          {},
          export_m("span", {
            text: arg125,
          }),
          export_m("button", {
            text: "关闭",
            onclick: fn30,
          }),
        );
      if (
        (local142.append(
          local143,
          export_m(
            "div",
            {
              class: "dialog-content",
            },
            arg126,
          ),
        ),
        arg128.length)
      ) {
        let local146 = export_m("div", {
          class: "dialog-buttons",
        });
        for (let local147 of arg128)
          local146.append(
            export_m("button", {
              text: local147.label,
              class: local147.primary ? "primary" : "",
              onclick: () => local147.run(local142),
            }),
          );
        local142.append(local146);
      }
      let local144 = arg130
        ? reportStyles_openNativeReportWindow(local142, arg125, {
            compact: arg130 === "summary",
          })
        : false;
      (arg130 || document.body.append(local142),
        arg129 ? local142.showModal() : local142.show(),
        arg129 ||
          local142.addEventListener("keydown", (arg131) => {
            arg131.key === "Escape" &&
              !arg131.defaultPrevented &&
              (arg131.preventDefault(),
              arg131.stopPropagation(),
              local142.requestClose());
          }));
      let local145 = local144
        ? () => {}
        : dialogUtils_enhanceDialogWindow(local142, local143);
      return (
        local142.addEventListener("close", () => {
          (local145(), local142.remove());
        }),
        local142
      );
    }
    ["form"]({ title: arg132, fields: arg133, submit: arg134 = "确定" }) {
      return new Promise((arg135) => {
        let local148 = export_m("form");
        for (let local151 of arg133) {
          let local152 = local151.options
            ? export_m("select", {
                name: local151.name,
              })
            : export_m("input", {
                name: local151.name,
                type: local151.type || "number",
                value: local151.value ?? "",
                step: "any",
                required: "",
                min: local151.min,
                max: local151.max,
              });
          if (local151.options) {
            for (let local153 of local151.options)
              local152.append(
                export_m("option", {
                  value: local153.value,
                  text: local153.label,
                }),
              );
          }
          (local151.options &&
            local151.value &&
            (local152.value = local151.value),
            local148.append(
              export_m(
                "label",
                {},
                export_m("span", {
                  text: local151.label,
                }),
                local152,
              ),
            ));
        }
        let local149 = false,
          local150 = this.dialog(arg132, local148, {
            buttons: [
              {
                label: "取消",
                run: (arg136) => arg136.close(),
              },
              {
                label: arg134,
                primary: true,
                run: () => local148.requestSubmit(),
              },
            ],
          });
        ((local148.onsubmit = (arg137) => {
          (arg137.preventDefault(),
            local148.reportValidity() &&
              ((local149 = true),
              arg135(Object.fromEntries(new FormData(local148))),
              local150.close()));
        }),
          local150.addEventListener("close", () => {
            local149 || arg135(null);
          }));
      });
    }
    ["menus"]() {
      let local154 = [
        [
          "文件(F)",
          [
            ["新建工程", "new", "Ctrl+N"],
            ["打开工程…", "open", "Ctrl+O"],
            ["导入外部工程…", "import.external", ""],
            ["保存工程…", "save", "Ctrl+S"],
            ["另存工程…", "save-as", ""],
            ["导出 STEP 模型 (.step)…", "export.step", ""],
            ["导出 SketchUp (.skp)…", "export.skp", ""],
            ["导出 MayCAD 工程 (.scene)…", "export.maycad", ""],
            ["恢复自动保存", "recover", ""],
            ["导入组件包…", "component.import", ""],
            ["导出选中组件…", "component.export", ""],
          ],
        ],
        [
          "编辑(E)",
          [
            ["撤销", "undo", "Ctrl+Z"],
            ["重做", "redo", "Ctrl+Y"],
            ["复制", "copy", "Ctrl+C"],
            ["粘贴", "paste", "Ctrl+V"],
            ["删除", "delete", "Del"],
            ["全选", "select-all", "Ctrl+A"],
            ["隐藏选中模型", "hide-selected", ""],
            ["成组", "group", "Ctrl+G"],
            ["解组", "ungroup", "Ctrl+Shift+G"],
          ],
        ],
        [
          "视图(V)",
          [
            ["环绕观察", "navigation.orbit", "O"],
            ["平移视图", "navigation.pan", "H"],
            ["缩放全图", "fit", "Shift+Z"],
            ["顶视图", "view.top", ""],
            ["前视图", "view.front", ""],
            ["右视图", "view.right", ""],
            ["轴测图", "view.iso", ""],
            ["切换投影", "projection", ""],
            ["显示/隐藏网格", "grid", ""],
            ["显示最后隐藏", "show-last", ""],
            ["显示全部模型", "show-all", ""],
            ["操作 / 显示设置…", "display.settings", ""],
          ],
        ],
        [
          "绘图(D)",
          [
            ["铝型材", "profile-library", "E"],
            ["移动", "move", "M"],
            ["型材推拉", "profile.stretch", "P"],
            ["平面旋转", "rotate", "Q"],
            ["绕 X 轴上下旋转", "rotate.x", "W"],
            ["线段", "line", "L"],
            ["矩形面", "rectangle", "R"],
            ["圆形面", "circle", "C"],
            ["轮廓 / 块体推拉", "pushpull", "P"],
            ["固定18mm面板", "panel", ""],
            ["抽屉…", "drawer.create", ""],
            ["门…", "main.door", ""],
            ["3D文字…", "text3d.create", ""],
            ["灯槽系统…", "light-channel.open", ""],
            ["开放式衣柜系统…", "wardrobe.open", ""],
            ["光轴", "shaft-guard.install", ""],
            ["创建组件…", "component.create", ""],
            ["项目组件…", "component.project", ""],
            ["手绘", "freehand", ""],
            ["圆心弧", "arc.center", ""],
            ["两点弧", "arc.two", ""],
            ["三点弧", "arc.three", ""],
            ["扇形", "arc.sector", ""],
            ["旋转矩形", "rotated-rectangle", ""],
            ["正多边形", "polygon", ""],
            ["偏移", "offset", "F"],
            ["橡皮擦", "eraser", ""],
            ["缩放", "scale", "S"],
            ["翻转", "flip", ""],
            ["卷尺 / 参考线", "measure", "T"],
            ["油漆桶", "paint", "G"],
            ["尺寸标注", "dimension.create", "D"],
            ["批量尺寸（净空/连续分段）", "dimension.batch", ""],
            ["一键框架标注", "dimension.frame", ""],
            ["一键清除所有标注", "dimension.clear-all", ""],
            ["尺寸标注列表", "dimension.list", ""],
            ["斜切型材（未开放）", "unavailable.斜切型材", ""],
            ["门（未开放）", "unavailable.门", ""],
            ["编辑连接件（未开放）", "unavailable.编辑连接件", ""],
            ["角切割（未开放）", "unavailable.角切割", ""],
          ],
        ],
        [
          "工具(W)",
          [
            ["清单与图纸", "bom.show", ""],
            ["安装示例", "manual.example", ""],
            ["批量尺寸（净空/连续分段）", "dimension.batch", ""],
            ["材质 / 贴图", "material.panel", ""],
            ["RBZ 兼容检查", "rbz.inspect", ""],
            ["插件管理…", "plugins", ""],
            ["快捷键设置…", "shortcut.settings", ""],
            ["插件目录", "plugin-folder", ""],
          ],
        ],
        [
          "帮助(H)",
          [
            ["操作说明", "help", ""],
            ["运行与错误日志…", "app.logs", ""],
            ["关于 / 当前能力", "about", ""],
          ],
        ],
      ];
      (local154[4][1].splice(
        1,
        0,
        ["报价表生成器", "quote.open", ""],
        ["效果图渲染", "render.studio", ""],
      ),
        local154[2][1].push(
          [this.app.docks.label("props"), "layout.toggle.props", ""],
          [this.app.docks.label("tree"), "layout.toggle.tree", ""],
          [this.app.docks.label("materials"), "layout.toggle.materials", ""],
          ["恢复默认布局", "layout.restore", ""],
        ));
      let local155 = [...this.app.host.commands.values()].filter(
        (arg138) => arg138.rubyMenu,
      );
      local155.length &&
        local154.splice(5, 0, [
          "RBZ扩展",
          local155.map((arg139) => [arg139.label, arg139.id, ""]),
        ]);
      let local156 = document.querySelector("#menubar");
      local156.replaceChildren();
      for (let [local157, local158] of local154) {
        let local159 = export_m("button", {
          text: local157,
          onclick: () => {
            document.querySelector(".menu-pop")?.remove();
            let local160 = export_m("div", {
              class: "menu-pop",
            });
            local160.style.left = local159.offsetLeft + "px";
            for (let [local161, local162, local163] of local158)
              local160.append(
                export_m(
                  "button",
                  {
                    "data-menu-command": local162,
                    onclick: (arg140) => {
                      (local160.remove(),
                        this.runMenuCommand(local162, arg140.ctrlKey));
                    },
                  },
                  export_m("span", {
                    text: local161,
                  }),
                  export_m("kbd", {
                    text: fn23(local162, local163),
                  }),
                ),
              );
            local156.append(local160);
            let fn31 = (arg141) => {
              !local160.contains(arg141.target) &&
                arg141.target !== local159 &&
                (local160.remove(),
                document.removeEventListener("pointerdown", fn31));
            };
            document.addEventListener("pointerdown", fn31);
          },
        });
        local156.append(local159);
      }
      local156.append(
        export_m("span", {
          class: "project-title",
          id: "project-title",
          text: "未命名.YJL",
        }),
      );
    }
    ["runMenuCommand"](arg142, arg143) {
      if (arg142.startsWith("unavailable.")) {
        this.message(
          "「" + arg142.slice(12) + "」尚未开放：相关建模能力还在验证中。",
          false,
        );
        return;
      }
      this.app.command(arg142, {
        freeDirection: arg143,
      });
    }
    ["toolbars"]() {
      let local164 = document.querySelector("#main-toolbar");
      local164.replaceChildren();
      let local165 = [
        ["选择(Space)", "select", "select", "select"],
        ["铝型材(E)", "profile-library", "profile-library", "profile"],
        [
          "斜角铝型材",
          "main.angle-profile",
          "main.angle-profile",
          "angle-profile",
        ],
        ["角切割", "main.angle-slice", "main.angle-slice", "angle-slice"],
        ["成品(B)", "frame.create", "frame.create", ""],
        ["板材面", "main.panel-slot", "main.panel-slot", "board-surface"],
        ["洞洞板", "main.panel-contour", "main.panel-contour", ""],
        ["矩形面(R)", "rectangle", "rectangle", "rectangle"],
        ["端盖", "library.END_CAP", "library.END_CAP", ""],
        ["三通", "library.CORNER_PIECE", "three-way.install", "three-way"],
        ["抽屉", "drawer.create", "drawer.create", "drawer"],
        ["门", "main.door", "main.door", "door"],
        ["配件", "library.ACCESSORY", "library.ACCESSORY", ""],
        ["脚杯 / 轮子", "library.FLOOR", "library.FLOOR", ""],
        ["光轴", "shaft-guard.install", "shaft-guard.install", "shaft-guard"],
        ["自动连接件", "library.FASTENERS", "library.FASTENERS", ""],
        ["测量(T)", "measure", "measure", "measure"],
        ["清单与图纸", "bom.show", "bom.show", ""],
        ["效果图渲染", "render.studio", "render.studio", ""],
        ["板件加工", "board.machining", "board.machining", ""],
        ["3D文字", "text3d.create", "text3d.create", ""],
        ["灯槽系统", "light-channel.open", "light-channel.open", ""],
        ["开放式衣柜", "wardrobe.open", "wardrobe.open", ""],
      ];
      for (let [local170, local171, local172, local173] of local165) {
        let local174 = export_m(
          "button",
          {
            "data-icon-key": local171,
            "data-command": local172 ?? void 0,
            "data-tool": local173,
            "aria-label": local170,
            onclick: (arg144) =>
              local172 &&
              this.app.command(local172, {
                freeDirection: arg144.ctrlKey,
              }),
          },
          fn9(local171, 36),
          export_m("span", {
            text: local170,
          }),
        );
        ((local174.disabled =
          !local172 ||
          (local172 === "frame.create" &&
            !this.app.host.commands.has(local172))),
          local174.disabled &&
            local174.setAttribute(
              "aria-description",
              local172 ? "成品功能未加载。" : "此工具尚未实现。",
            ),
          [
            "library.FASTENERS",
            "main.panel-contour",
            "main.panel-slot",
          ].includes(local171) &&
            export_l(local174, local171, {
              delayMs: 550,
              placement: "bottom",
            }),
          local164.append(local174));
      }
      local164.append(
        export_m("div", {
          class: "brand",
          text: "铝型材工作台",
        }),
      );
      let local166 = document.querySelector("#quick-toolbar");
      local166.replaceChildren();
      let local167 = [
          [
            "文件",
            [
              ["新建", "new", "new"],
              ["打开", "open", "open"],
              ["保存", "save", "save"],
            ],
          ],
          [
            "编辑",
            [
              ["剪切", "cut", "cut"],
              ["复制", "copy", "copy"],
              ["粘贴", "paste", "paste"],
              ["删除", "delete", "delete"],
              ["撤销", "undo", "undo"],
              ["重做", "redo", "redo"],
            ],
          ],
          [
            "视图",
            [
              ["选择 Space", null, "select"],
              ["环绕 O", null, "navigation.orbit"],
              ["平移 H", null, "navigation.pan"],
              ["网格", "grid_step", "grid"],
              ["捕捉", "all_snaps", "snaps"],
              ["全图", "select_objects", "fit"],
            ],
          ],
          [
            "变换",
            [
              ["移动 M", null, "move"],
              ["平面旋转 Q", null, "rotate"],
              ["绕 X 轴上下旋转 W", null, "rotate.x"],
              ["推拉 P", null, "pushpull"],
              ["偏移 F", null, "offset"],
              ["缩放 S", null, "scale"],
              ["翻转", null, "flip"],
            ],
          ],
          [
            "绘制",
            [
              ["线段 L", null, "line"],
              ["圆心弧", null, "arc.center"],
              ["矩形 R", null, "rectangle"],
              ["橡皮擦", null, "eraser"],
              ["油漆桶 G", null, "paint"],
            ],
          ],
          [
            "组件",
            [
              ["成组", "group", "group"],
              ["解组", "ungroup", "ungroup"],
              ["创建组件", null, "component.create"],
            ],
          ],
          [
            "标注",
            [
              ["测量 T", null, "measure"],
              ["尺寸标注 D", null, "dimension.create"],
              ["一键框架标注", null, "dimension.frame"],
              ["一键清除全部标注", null, "dimension.clear-all"],
            ],
          ],
        ],
        local168 = {
          select: "select",
          move: "move",
          rotate: "rotate",
          "rotate.x": "rotate-x",
          pushpull: "face.pushpull",
          "profile.stretch": "profile.stretch",
          rectangle: "rectangle",
          circle: "circle",
          line: "line",
          panel: "panel",
          eraser: "eraser",
          scale: "scale",
          offset: "offset",
          flip: "flip",
          paint: "paint",
          measure: "measure",
          "arc.center": "arc.center",
          "dimension.create": "dimension",
        },
        local169 = {
          line: [
            ["直线", "line"],
            ["手绘", "freehand"],
          ],
          "arc.center": [
            ["圆心弧", "arc.center"],
            ["两点弧", "arc.two"],
            ["三点弧", "arc.three"],
            ["扇形", "arc.sector"],
          ],
          rectangle: [
            ["矩形", "rectangle"],
            ["旋转矩形", "rotated-rectangle"],
            ["圆", "circle"],
            ["正多边形", "polygon"],
          ],
        };
      for (let [local175, local176] of local167) {
        local166.childElementCount &&
          local166.append(
            export_m("span", {
              class: "separator",
              role: "separator",
              "aria-hidden": "true",
            }),
          );
        for (let [local177, local178, local179] of local176)
          if (local169[local179]) {
            let local180 = export_m("div", {
                class: "tool-tile-family",
              }),
              local181 = export_m(
                "button",
                {
                  "aria-label": local177,
                  title: local177,
                  "data-icon-key": local179,
                  "data-command": local179,
                  "data-tool": local168[local179],
                  "data-group": local175,
                  onclick: (arg145) =>
                    this.app.command(local179, {
                      freeDirection: arg145.ctrlKey,
                    }),
                },
                fn9(local179),
              ),
              local182 = export_m("button", {
                "aria-label": local177 + " · 更多",
                title: local177 + "子工具",
                class: "tool-family-corner",
                "data-tool-family": local179,
                "data-icon-key": local179,
                onclick: (arg146) => {
                  (arg146.stopPropagation(),
                    document.querySelector(".tool-family-menu")?.remove());
                  let local183 = export_m("div", {
                      class: "tool-family-menu menu-pop",
                    }),
                    local184 = local180.getBoundingClientRect();
                  ((local183.style.left = local184.left + "px"),
                    (local183.style.top = local184.bottom + 2 + "px"));
                  for (let [local185, local186] of local169[local179])
                    local183.append(
                      export_m(
                        "button",
                        {
                          "aria-label": local185,
                          "data-icon-key": local186,
                          "data-command": local186,
                          "data-subtool": local186,
                          onclick: () => {
                            (local183.remove(), this.app.command(local186));
                          },
                        },
                        fn9(local186),
                        export_m("span", {
                          text: local185,
                        }),
                      ),
                    );
                  document.body.append(local183);
                  let fn32 = (arg147) => {
                    !local183.contains(arg147.target) &&
                      arg147.target !== local182 &&
                      (local183.remove(),
                      document.removeEventListener("pointerdown", fn32));
                  };
                  document.addEventListener("pointerdown", fn32);
                },
              });
            (local180.append(local181, local182), local166.append(local180));
          } else {
            let local187 = export_m(
              "button",
              {
                "aria-label": local177,
                title: local177,
                "data-icon-key": local179,
                "data-command": local179,
                "data-tool": local168[local179],
                "data-group": local175,
                onclick: (arg148) =>
                  this.app.command(local179, {
                    freeDirection: arg148.ctrlKey,
                  }),
              },
              fn9(local179),
            );
            local166.append(local187);
          }
      }
      local166.append(
        export_m("span", {
          class: "separator",
          role: "separator",
          "aria-hidden": "true",
        }),
      );
      for (let [local188, local189, local190] of [
        ["单位 (mm)", "units", "units"],
        ["组件库", "component-library", "component-library"],
        ["项目组件", "component.project", "component.project"],
        ["添加零件", "entry.add-part", "component-library"],
        ["成品参数更改", "frame.edit", "frame.edit"],
        ["插件管理", "plugins", "plugins"],
        ["设置 / 背景", "display.settings", "display.settings"],
      ])
        local166.append(
          export_m(
            "button",
            {
              "aria-label": local188,
              title: local188,
              "data-icon-key": local189,
              "data-command": local190,
              "data-group": "工作台",
              onclick: (arg149) =>
                this.app.command(local190, {
                  freeDirection: arg149.ctrlKey,
                }),
            },
            fn9(local189),
          ),
        );
    }
  };
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
  export_f as f,
  export_g as g,
  export_h as h,
  export_i as i,
  export_j as j,
  export_k as k,
  export_l as l,
  export_m as m,
  export_n as n,
  export_o as o,
};
