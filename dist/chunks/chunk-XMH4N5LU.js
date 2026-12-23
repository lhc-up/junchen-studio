import { a as _0x414d2f } from "./chunk-EI7TSDDX.js";
import { a as _0xd7c5a0 } from "./chunk-T7GLXWM6.js";
var K = "yujing-workbench-app-logs-v1",
  C = [],
  ee = !0x1;
function ke() {
  let _0x40d074 = new Date(),
    _0x5d8b07 = (_0x5c3f9) => String(_0x5c3f9)["padStart"](0x2, "0");
  return (
    _0x40d074["getFullYear"]() +
    "-" +
    _0x5d8b07(_0x40d074["getMonth"]() + 0x1) +
    "-" +
    _0x5d8b07(_0x40d074["getDate"]()) +
    "\x20" +
    _0x5d8b07(_0x40d074["getHours"]()) +
    ":" +
    _0x5d8b07(_0x40d074["getMinutes"]()) +
    ":" +
    _0x5d8b07(_0x40d074["getSeconds"]())
  );
}
function Re() {
  try {
    if (typeof localStorage > "u") return;
    let _0x4fe7cf = C["slice"](-0x78);
    localStorage["setItem"](K, JSON["stringify"](_0x4fe7cf));
  } catch {}
}
function j(_0x5849b5, _0x2f9ced, _0x42f9a4, _0xa8fa25 = "") {
  let _0x240ddd = {
    time: ke(),
    level: String(_0x5849b5 || "INFO")["toUpperCase"](),
    source: String(_0x2f9ced || "app"),
    message: String(_0x42f9a4 || ""),
    ...(_0xa8fa25 ? { stack: String(_0xa8fa25)["slice"](0x0, 0x5dc) } : {}),
  };
  return (
    C["push"](_0x240ddd),
    C["length"] > 0x190 && C["splice"](0x0, C["length"] - 0x190),
    (_0x240ddd["level"] === "ERROR" || _0x240ddd["level"] === "WARN") && Re(),
    _0x240ddd
  );
}
function $e() {
  if (ee) return;
  ee = !0x0;
  try {
    if (typeof localStorage < "u") {
      let _0x4399c0 = JSON["parse"](localStorage["getItem"](K) || "[]");
      Array["isArray"](_0x4399c0) && C["push"](..._0x4399c0["slice"](-0x78));
    }
  } catch {}
  (j("INFO", "system", "工作台日志系统已启动"),
    typeof window < "u" &&
      (window["addEventListener"]("error", (_0x2ce1e3) => {
        j(
          "ERROR",
          "window.error",
          _0x2ce1e3["message"] || "未捕获脚本错误",
          _0x2ce1e3["error"]?.["stack"] ||
            (_0x2ce1e3["filename"] || "") + ":" + (_0x2ce1e3["lineno"] || 0x0),
        );
      }),
      window["addEventListener"]("unhandledrejection", (_0x1f5eb5) => {
        let _0x36e555 = _0x1f5eb5["reason"];
        j(
          "ERROR",
          "unhandledrejection",
          _0x36e555?.["message"] || String(_0x36e555 || "未处理异步拒绝"),
          _0x36e555?.["stack"] || "",
        );
      })));
  let _0x3a62b7 = console["error"]["bind"](console),
    _0x414936 = console["warn"]["bind"](console);
  ((console["error"] = (..._0x1dbfb8) => {
    try {
      j(
        "ERROR",
        "console.error",
        _0x1dbfb8["map"]((_0x2ee165) =>
          _0x2ee165 instanceof Error
            ? _0x2ee165["message"]
            : typeof _0x2ee165 == "object"
              ? JSON["stringify"](_0x2ee165)
              : String(_0x2ee165),
        )["join"]("\x20"),
        _0x1dbfb8["find"]((_0x26e59b) => _0x26e59b instanceof Error)?.["stack"] || "",
      );
    } catch {}
    return _0x3a62b7(..._0x1dbfb8);
  }),
    (console["warn"] = (..._0x46e60d) => {
      try {
        j(
          "WARN",
          "console.warn",
          _0x46e60d["map"]((_0x24b15f) =>
            typeof _0x24b15f == "object" ? JSON["stringify"](_0x24b15f) : String(_0x24b15f),
          )["join"]("\x20"),
        );
      } catch {}
      return _0x414936(..._0x46e60d);
    }));
}
function Oe() {
  C["length"] = 0x0;
  try {
    typeof localStorage < "u" && localStorage["removeItem"](K);
  } catch {}
}
function U(_0x4db449 = "ALL") {
  return (_0x4db449 === "ALL" ? C : C["filter"]((_0x2424d2) => _0x2424d2["level"] === _0x4db449))
    ["map"](
      (_0x346a2f) =>
        "[" +
        _0x346a2f["time"] +
        "]\x20[" +
        _0x346a2f["level"] +
        "]\x20[" +
        _0x346a2f["source"] +
        "]\x20" +
        _0x346a2f["message"] +
        (_0x346a2f["stack"] ? "\x0a" + _0x346a2f["stack"] : ""),
    )
    ["join"]("\x0a");
}
function _e(_0x66e87f, _0x788cf8) {
  let _0x5d5eae = "ALL",
    _0x5e39cc = _0x788cf8("div", { style: "display:flex;flex-direction:column;gap:8px;" }),
    _0x2f3c1d = _0x788cf8("div", {
      style: "display:flex;align-items:center;gap:6px;flex-wrap:wrap;",
    }),
    _0x379b14 = _0x788cf8("pre", {
      style:
        "margin:0;padding:10px;border:1px\x20solid\x20#cbd5e1;border-radius:6px;background:#0f172a;color:#e2e8f0;font-size:12px;line-height:1.5;max-height:58vh;overflow:auto;white-space:pre-wrap;word-break:break-all;",
    }),
    _0x1739c8 = () => {
      let _0x4036ad = U(_0x5d5eae);
      ((_0x379b14["textContent"] = _0x4036ad || "当前筛选条件下暂无日志记录。"),
        (_0x379b14["scrollTop"] = _0x379b14["scrollHeight"]));
    };
  for (let [_0x1c127f, _0x5e9365] of [
    ["ALL", "全部日志"],
    ["ERROR", "仅看错误"],
    ["WARN", "警告"],
  ])
    _0x2f3c1d["append"](
      _0x788cf8("button", {
        type: "button",
        text: _0x5e9365,
        style: "font-size:12px;padding:4px\x2010px;",
        onclick: () => {
          ((_0x5d5eae = _0x1c127f), _0x1739c8());
        },
      }),
    );
  return (
    _0x2f3c1d["append"](
      _0x788cf8("button", {
        type: "button",
        text: "一键复制日志",
        style: "font-size:12px;padding:4px\x2010px;margin-left:auto;",
        onclick: async () => {
          try {
            (await navigator["clipboard"]["writeText"](U(_0x5d5eae)),
              _0x66e87f["ui"]["message"]("日志已复制到剪贴板，可直接粘贴反馈"));
          } catch {
            _0x66e87f["ui"]["message"]("复制失败，请手动选中复制", !0x0);
          }
        },
      }),
      _0x788cf8("button", {
        type: "button",
        text: "导出\x20.log\x20文件",
        style: "font-size:12px;padding:4px\x2010px;",
        onclick: () => {
          let _0x574902 = new Blob([U(_0x5d5eae)], { type: "text/plain;charset=utf-8" }),
            _0x76cfbb = URL["createObjectURL"](_0x574902),
            _0x2cbb6b = document["createElement"]("a");
          ((_0x2cbb6b["href"] = _0x76cfbb),
            (_0x2cbb6b["download"] = "junchen-studio-log-" + Date["now"]() + ".log"),
            _0x2cbb6b["click"](),
            setTimeout(() => URL["revokeObjectURL"](_0x76cfbb), 0x5dc));
        },
      }),
      _0x788cf8("button", {
        type: "button",
        text: "清空",
        style: "font-size:12px;padding:4px\x2010px;",
        onclick: () => {
          (Oe(), _0x1739c8());
        },
      }),
    ),
    _0x5e39cc["append"](
      _0x788cf8("p", {
        class: "muted",
        style: "margin:0;font-size:12px;",
        text: "自动记录软件运行过程中的错误、警告与操作提示（保留最近\x20400\x20条并自动缓存错误日志）。",
      }),
      _0x2f3c1d,
      _0x379b14,
    ),
    _0x1739c8(),
    _0x66e87f["ui"]["dialog"]("软件运行与错误日志", _0x5e39cc, {
      width: 0x30c,
      buttons: [{ label: "关闭", primary: !0x0, run: (_0x3945e3) => _0x3945e3["close"]() }],
    })
  );
}
function te(_0x4d26dd) {
  let _0x310d44 =
    typeof _0x4d26dd == "string"
      ? _0x4d26dd
      : String(_0x4d26dd?.["message"] || _0x4d26dd || "操作失败");
  if (
    ((_0x310d44 = _0x310d44["replace"](
      /^Error invoking remote method '[^']+':\s*(Error:\s*)?/i,
      "",
    )["trim"]()),
    !_0x310d44)
  )
    return "操作未能完成，请重试";
  if (/\bENOENT\b|no such file or directory/i["test"](_0x310d44)) {
    let _0x20f19c = _0x310d44["match"](/['"]([^'"]+)['"]/),
      _0xba4539 = _0x20f19c ? _0x20f19c[0x1]["split"](/[\\/]/)["pop"]() : "";
    return _0xba4539
      ? "找不到文件「" +
          _0xba4539 +
          "」（文件可能已被移动、重命名或删除，请通过「打开文件」重新选择）"
      : "找不到目标文件（可能已被移动、重命名或删除）";
  }
  return /\bEACCES\b|\bEPERM\b|operation not permitted|permission denied/i["test"](_0x310d44)
    ? "没有权限访问该文件或目录（可能被系统或安全软件拦截）"
    : /\bEBUSY\b|resource busy or locked/i["test"](_0x310d44)
      ? "文件正被其他程序占用，请先关闭后重试"
      : /\bENOSPC\b|no space left/i["test"](_0x310d44)
        ? "磁盘空间不足，请清理空间后重试"
        : /\bETIMEDOUT\b|\bESOCKETTIMEDOUT\b|timed out/i["test"](_0x310d44)
          ? "网络或服务响应超时，请稍后重试"
          : /\bECONNREFUSED\b|\bENOTFOUND\b|\bECONNRESET\b|Failed to fetch|NetworkError|ERR_NETWORK|ERR_INTERNET/i[
                "test"
              ](_0x310d44)
            ? "无法连接到服务器，请检查网络连接后重试"
            : /Unexpected token|Unexpected end of JSON|JSON\.parse/i["test"](_0x310d44)
              ? "文件格式损坏或内容不完整，无法解析"
              : /Cannot read properties of|is not a function|is not defined|ReferenceError|TypeError:/i[
                    "test"
                  ](_0x310d44)
                ? "界面内部数据状态异常，请重试或重新打开工程"
                : /AbortError|The user aborted/i["test"](_0x310d44)
                  ? "操作已取消"
                  : _0x310d44;
}
var oe = Object["freeze"]([
    { id: "select", category: "editing", label: "选择", key: "\x20" },
    { id: "navigation.orbit", category: "navigation", label: "环绕观察", key: "o" },
    { id: "navigation.pan", category: "navigation", label: "平移视图", key: "h" },
    { id: "move", category: "editing", label: "移动", key: "m" },
    { id: "rotate", category: "editing", label: "平面旋转", key: "q" },
    { id: "rotate.x", category: "editing", label: "绕\x20X\x20轴上下旋转", key: "w" },
    { id: "pushpull", category: "editing", label: "推拉", key: "p" },
    { id: "scale", category: "editing", label: "缩放", key: "s" },
    { id: "offset", category: "editing", label: "偏移", key: "f" },
    { id: "paint", category: "editing", label: "油漆桶", key: "g" },
    { id: "line", category: "drawing", label: "线段", key: "l" },
    { id: "rectangle", category: "drawing", label: "矩形面", key: "r" },
    { id: "circle", category: "drawing", label: "圆形面", key: "c" },
    { id: "measure", category: "inspection", label: "测量", key: "t" },
    { id: "dimension.create", category: "inspection", label: "尺寸标注", key: "d" },
    { id: "profile-library", category: "drawing", label: "铝型材目录", key: "e" },
    { id: "frame.create", category: "drawing", label: "成品", key: "b" },
    { id: "profile.roll-quarter", category: "editing", label: "型材截面朝向\x20+90°", key: "+" },
  ]),
  ne = [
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
  V = Object["freeze"]([
    ...oe["map"]((_0x31c59a) => ({
      id: _0x31c59a["id"],
      label: _0x31c59a["label"],
      category: _0x31c59a["category"],
    })),
    ...ne["map"](([_0x38142d, _0x5bf878]) => ({
      id: _0x38142d,
      label: _0x5bf878,
      category: "general",
    })),
  ]),
  re = Object["fromEntries"]([
    ...oe["map"]((_0x78b991) => [
      _0x78b991["id"],
      [
        _0x78b991["key"] === "\x20"
          ? "Space"
          : _0x78b991["key"] === "+"
            ? "Plus"
            : _0x78b991["key"]["toUpperCase"](),
      ],
    ]),
    ...ne["map"](([_0x3b351f, , ..._0x331e8b]) => [_0x3b351f, _0x331e8b]),
  ]);
re["select"]["push"]("V");
var Me = new Set(V["map"]((_0x4e10d2) => _0x4e10d2["id"])),
  P = se(),
  ie = new Map();
function ae(_0x4562c0) {
  if (typeof _0x4562c0 != "string" || _0x4562c0["length"] > 0x28) throw Error("快捷键格式无效");
  let _0x300d97 = _0x4562c0["split"]("+"),
    _0x1ef62e = _0x300d97["pop"](),
    _0x53fa42 = new Set(_0x300d97);
  if (
    _0x300d97["some"]((_0x4534d8) => !["Ctrl", "Alt", "Shift"]["includes"](_0x4534d8)) ||
    _0x53fa42["size"] !== _0x300d97["length"] ||
    !_0x1ef62e ||
    !(
      /^[A-Z0-9]$/["test"](_0x1ef62e) ||
      ["Space", "Plus", "Delete", "Backspace", "Period", "Minus"]["includes"](_0x1ef62e) ||
      /^F(?:[1-9]|1[0-2])$/["test"](_0x1ef62e)
    )
  )
    throw Error("快捷键格式无效");
  if (
    (_0x1ef62e === "F4" && _0x53fa42["has"]("Alt")) ||
    (!_0x53fa42["size"] &&
      (/^[0-9]$/["test"](_0x1ef62e) || ["Period", "Minus", "X", "Y", "Z"]["includes"](_0x1ef62e)))
  )
    throw Error("该按键保留给系统或尺寸输入");
  return ["Ctrl", "Alt", "Shift"]
    ["filter"]((_0x373ccc) => _0x53fa42["has"](_0x373ccc))
    ["concat"](_0x1ef62e)
    ["join"]("+");
}
function se() {
  return {
    version: 0x1,
    bindings: Object["fromEntries"](
      Object["entries"](re)["map"](([_0x1ee59c, _0x19dca9]) => [_0x1ee59c, [..._0x19dca9]]),
    ),
  };
}
function Le(_0x9eb724) {
  if (
    !_0x9eb724 ||
    _0x9eb724["version"] !== 0x1 ||
    !_0x9eb724["bindings"] ||
    typeof _0x9eb724["bindings"] != "object" ||
    Array["isArray"](_0x9eb724["bindings"]) ||
    Object["keys"](_0x9eb724["bindings"])["some"]((_0x12cc4b) => !Me["has"](_0x12cc4b))
  )
    throw Error("快捷键设置格式无效");
  let _0x142f78 = se()["bindings"],
    _0x499a6e = new Map();
  for (let [_0x7f7a05, _0x192b12] of Object["entries"](_0x9eb724["bindings"])) {
    if (!Array["isArray"](_0x192b12) || _0x192b12["length"] > 0x4)
      throw Error("快捷键设置格式无效");
    _0x142f78[_0x7f7a05] = _0x192b12["map"](ae);
  }
  for (let [_0x24204e, _0x58e94e] of Object["entries"](_0x142f78))
    for (let _0x23475a of _0x58e94e) {
      if (_0x499a6e["has"](_0x23475a))
        throw Error(
          _0x23475a +
            "\x20已分配给“" +
            V["find"]((_0x42f088) => _0x42f088["id"] === _0x499a6e["get"](_0x23475a))["label"] +
            "”",
        );
      _0x499a6e["set"](_0x23475a, _0x24204e);
    }
  return { version: 0x1, bindings: _0x142f78 };
}
function Te(_0x2d7fde) {
  return (
    (P = Le(_0x2d7fde)),
    (ie = new Map(
      Object["entries"](P["bindings"])["flatMap"](([_0xf2f627, _0x4c0ae9]) =>
        _0x4c0ae9["map"]((_0x2db390) => [_0x2db390, _0xf2f627]),
      ),
    )),
    Ae()
  );
}
function Ae() {
  return {
    version: 0x1,
    bindings: Object["fromEntries"](
      Object["entries"](P["bindings"])["map"](([_0xdfce31, _0x756040]) => [
        _0xdfce31,
        [..._0x756040],
      ]),
    ),
  };
}
function Ne(_0x46bd54) {
  if (_0x46bd54["isComposing"] || _0x46bd54["key"] === "Process") return null;
  let _0x1eb91e =
    _0x46bd54["key"] === "\x20"
      ? "Space"
      : _0x46bd54["key"] === "+"
        ? "Plus"
        : _0x46bd54["key"] === "."
          ? "Period"
          : _0x46bd54["key"] === "-"
            ? "Minus"
            : _0x46bd54["key"]["length"] === 0x1
              ? _0x46bd54["key"]["toUpperCase"]()
              : _0x46bd54["key"];
  try {
    return ae(
      [
        _0x46bd54["ctrlKey"] || _0x46bd54["metaKey"] ? "Ctrl" : null,
        _0x46bd54["altKey"] ? "Alt" : null,
        _0x46bd54["shiftKey"] && _0x1eb91e !== "Plus" ? "Shift" : null,
        _0x1eb91e,
      ]
        ["filter"](Boolean)
        ["join"]("+"),
    );
  } catch {
    return null;
  }
}
function Be(_0x2ee9c0) {
  return ie["get"](Ne(_0x2ee9c0)) || null;
}
function A(_0x595f19) {
  return (P["bindings"][_0x595f19] || [])["join"]("\x20/\x20");
}
var W = (_0x5964a6) => V["find"]((_0x2bbec5) => _0x2bbec5["id"] === _0x5964a6) || null;
Te(P);
var De = Object["freeze"]({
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
  le = Object["freeze"]({
    new: ["新建工程", "创建空白工程；未保存时先显示确认。", "Ctrl+N"],
    open: ["打开工程", "打开已有工程文件。", "Ctrl+O"],
    save: ["保存工程", "将当前工程保存为\x20.YJL\x20文件。", "Ctrl+S"],
    cut: ["剪切", "复制选中对象，并删除可编辑的选中对象。"],
    copy: ["复制", "复制选中对象，准备在工程中粘贴。", "Ctrl+C"],
    paste: ["粘贴", "将已复制对象放到鼠标指定位置。", "Ctrl+V"],
    delete: ["删除", "删除选中的可编辑对象。", "Delete"],
    undo: ["撤销", "撤销上一步工程修改。", "Ctrl+Z"],
    redo: ["重做", "重新执行已撤销的修改。", "Ctrl+Y"],
    select: ["选择", "点选或框选对象，Shift\x20可多选。", "Space"],
    "navigation.orbit": ["环绕观察", "围绕模型转动观察视角。", "O"],
    "navigation.pan": ["平移视图", "移动观察位置，不移动模型。", "H"],
    move: ["移动", "指定基准点和目标点，移动选中对象。", "M"],
    rotate: ["平面旋转", "在平面内旋转选中对象；可输入角度。", "Q"],
    "rotate.x": ["绕\x20X\x20轴上下旋转", "沿\x20X\x20轴上下旋转选中对象；可输入角度。", "W"],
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
    paint: ["油漆桶", "给面或零件应用材质，Alt\x20可吸取材质。", "G"],
    "component.create": ["创建组件", "将选中几何创建为可复用的项目组件。"],
    measure: ["卷尺\x20/\x20参考线", "测量两点距离，Tab\x20切换参考点或参考线模式。", "T"],
    "dimension.create": ["尺寸标注", "选择两端点，再指定尺寸线的位置。", "D"],
    "dimension.frame": [
      "一键框架标注",
      "按当前展示面标注框架外宽、高、深和无板空格净尺寸；再次点击关闭当前范围的自动标注，手工标注保留。",
    ],
    "dimension.clear-all": [
      "一键清除全部标注",
      "一键删除工程中所有的尺寸标注（包括自动框架标注、手工标注及导入的历史标注），可按\x20Ctrl+Z\x20撤销。",
    ],
    grid: ["辅助网格", "显示或隐藏视口辅助网格。"],
    snaps: ["捕捉", "开启或关闭绘图与移动时的点位捕捉。"],
    fit: ["缩放全图", "调整视图，让模型完整显示。", "Shift+Z"],
    units: ["工程单位：毫米", "当前工程统一使用毫米（mm）；点击查看单位提示。"],
    "component-library": ["组件库", "打开本机组件目录，默认显示铝型材；可切换配件分类。"],
    "component.project": ["项目组件", "从当前工程已创建的可复用组件中选择并放置。"],
    "bom.show": [
      "清单与图纸",
      "查看工程构件与图纸入口，保留详细清单、切割方案及\x20HTML\x20/\x20CSV\x20导出。",
    ],
    "entry.add-part": ["添加零件", "打开组件库选择型号后放置；与“组件库”使用同一入口。"],
    "frame.edit": ["成品参数更改", "选择同一成品的散件，更改外包尺寸、内部分格与层距。"],
    plugins: ["插件管理", "查看、启停和安装本地插件，执行已加载的扩展命令。"],
    "display.settings": [
      "设置\x20/\x20背景",
      "调整背景、边线和阴影，以及镜头速度、吸附与自动保存。",
    ],
  }),
  I = (_0x5a1ba6, _0x3f4fc5 = 0x14) => {
    let _0x339e6e = De[_0x5a1ba6];
    if (!_0x339e6e) return null;
    let _0xff7182 = document["createElement"]("img");
    return (
      (_0xff7182["src"] = "/assets/tool-icons/precision/" + _0x339e6e),
      (_0xff7182["width"] = _0xff7182["height"] = _0x3f4fc5),
      (_0xff7182["alt"] = ""),
      (_0xff7182["dataset"]["icon"] = _0x5a1ba6),
      _0xff7182
    );
  },
  ce = Object["freeze"]({
    "profile-library": ["铝型材", "打开型材库，选择型号后开始绘制。", "E"],
    "main.angle-profile": [
      "斜角铝型材",
      "自由角度绘制斜撑铝型材，自动计算角度、支持直接输入角度与两端自动斜切贴合。",
    ],
    "frame.create": ["成品", "选择双抽屉海洋板桌或方形框架，按外包尺寸生成构件。", "B"],
    "main.door": ["门", "选择海洋板或铝框门，设置尺寸与开门方向。"],
    "main.edit-connector": ["编辑连接件", "连接件编辑工具尚未实现。"],
    "main.panel-slot": ["板材面", "拖框识别型材框架，选择插槽、内嵌或平铺固定。"],
    "main.panel-contour": ["洞洞板", "选择金属或木质\x20/\x20亚克力，设置真实圆孔阵列并放置板件。"],
    "bom.show": ["清单与图纸", "查看工程构件、加工图纸和切割方案。"],
    "render.studio": [
      "效果图渲染",
      "进入照片级\x20GPU\x20光追渲染工作室，切换\x203\x20套棚景、5\x20种画幅并导出高清成图。",
    ],
    "board.machining": [
      "板件加工",
      "选中板件后开圆孔、方孔、腰圆、拱形孔，木板可铣槽；四角\x20R\x20与拱形\x20/\x20椭圆外形。",
    ],
    "text3d.create": [
      "3D文字",
      "使用免费商用字体（思源黑体、站酷系列、马善政楷书等）生成\x203D\x20立体字，支持赋予木纹/亚克力/金属/色卡等任意材质。",
    ],
    "light-channel.open": [
      "灯槽系统",
      "选中板材（及中间/相邻铝型材），2D\x20CAD\x20拖拽定位灯槽，一键联动板材铣灯槽\x20+\x20铝型材自动打穿线通孔\x20+\x20生成可调色温的\x203D\x20发光灯带。",
    ],
    "wardrobe.open": [
      "开放式衣柜",
      "独立\x20CAD\x20式开放式衣柜系统：输入长宽高并拖拽调节各功能区，一键生成铝型材骨架、可选挂衣杆（光轴/椭圆杆/型材杆）、抽屉、层板、局部/侧面洞洞板、全封侧板与底部脚杯/脚轮。",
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
      "选择\x20SHF\x20对面安装或\x20SK\x20立式安装，按槽面定位并预览光轴。",
    ],
    "library.FASTENERS": ["自动连接件", "按所选接头生成或移除打孔攻丝、滑块连接。"],
    "main.angle-slice": [
      "角切割",
      "对铝型材端面进行\x201°–60°\x20斜切，拐角自动识别双边对切，并自动生成厂家斜切加工图。",
    ],
  }),
  de = !0x1,
  z = null,
  q = null,
  je = 0x190,
  X = "toolbar-function-tooltip",
  ue = (_0x3d8998) => {
    let _0x10e1b6 = ce[_0x3d8998["dataset"]["iconKey"]] || le[_0x3d8998["dataset"]["iconKey"]];
    if (!_0x10e1b6) return null;
    if (_0x3d8998["dataset"]["toolFamily"])
      return [_0x10e1b6[0x0] + "子工具", "展开同类绘图工具，选择需要的绘制方式。"];
    if (_0x3d8998["disabled"] && _0x3d8998["dataset"]["iconKey"] === "frame.create")
      return [_0x10e1b6[0x0], "成品功能尚未加载；启用成品插件后可用。", _0x10e1b6[0x2]];
    let _0x317388 = _0x3d8998["dataset"]["group"];
    return _0x317388
      ? [_0x317388 + "\x20·\x20" + _0x10e1b6[0x0], _0x10e1b6[0x1], _0x10e1b6[0x2]]
      : _0x10e1b6;
  };
function k() {
  (clearTimeout(z),
    (z = null),
    q?.["removeAttribute"]("aria-describedby"),
    (q = null),
    document["getElementById"](X)?.["remove"]());
}
function Ie(_0xe39b76) {
  let _0x496404 = ue(_0xe39b76);
  if (!_0x496404 || !_0xe39b76["isConnected"]) return;
  let _0x46211e = _0xe39b76["getBoundingClientRect"]();
  if (
    _0x46211e["right"] <= 0x0 ||
    _0x46211e["left"] >= innerWidth ||
    _0x46211e["bottom"] <= 0x0 ||
    _0x46211e["top"] >= innerHeight
  )
    return;
  let _0x1bad49 = document["createElement"]("div");
  ((_0x1bad49["id"] = X),
    (_0x1bad49["className"] = "toolbar-tooltip"),
    _0x1bad49["setAttribute"]("role", "tooltip"));
  let _0x192bc4 = document["createElement"]("div");
  _0x192bc4["className"] = "toolbar-tooltip-heading";
  let _0x1da33b = document["createElement"]("strong");
  ((_0x1da33b["textContent"] = _0x496404[0x0]), _0x192bc4["append"](_0x1da33b));
  let _0x5b882c = _0xe39b76["dataset"]["command"],
    _0x574186 =
      _0x5b882c === "profile.stretch"
        ? A(_0x5b882c) || A("pushpull")
        : W(_0x5b882c)
          ? A(_0x5b882c)
          : _0x496404[0x2];
  if (_0x574186) {
    let _0x5f19a2 = document["createElement"]("kbd");
    ((_0x5f19a2["textContent"] = _0x574186), _0x192bc4["append"](_0x5f19a2));
  }
  let _0x55eb14 = document["createElement"]("p");
  ((_0x55eb14["textContent"] = _0x496404[0x1]),
    _0x1bad49["append"](_0x192bc4, _0x55eb14),
    document["body"]["append"](_0x1bad49));
  let _0x31195c = _0x1bad49["getBoundingClientRect"](),
    _0x3f4581 = 0x8,
    _0x1f7a1b = 0x8,
    _0x4d5bed = document["querySelector"]("#quick-toolbar")["getBoundingClientRect"]()["bottom"],
    _0x55d038 = _0xe39b76["closest"](".tool-family-menu"),
    _0x3aceb0 = _0x55d038 ? _0x46211e["right"] + _0x1f7a1b : _0x46211e["left"],
    _0x2e961d = _0x55d038
      ? _0x46211e["top"]
      : Math["max"](_0x46211e["bottom"], _0x4d5bed) + _0x1f7a1b;
  (_0x55d038 &&
    _0x3aceb0 + _0x31195c["width"] > innerWidth - _0x3f4581 &&
    (_0x3aceb0 = _0x46211e["left"] - _0x31195c["width"] - _0x1f7a1b),
    (_0x3aceb0 = Math["max"](
      _0x3f4581,
      Math["min"](_0x3aceb0, innerWidth - _0x31195c["width"] - _0x3f4581),
    )),
    _0x2e961d + _0x31195c["height"] > innerHeight - _0x3f4581 &&
      (_0x2e961d = _0x46211e["top"] - _0x31195c["height"] - _0x1f7a1b),
    (_0x1bad49["style"]["left"] = _0x3aceb0 + "px"),
    (_0x1bad49["style"]["top"] = Math["max"](_0x3f4581, _0x2e961d) + "px"),
    _0xe39b76["setAttribute"]("aria-describedby", X),
    (q = _0xe39b76));
}
function pe(_0x2e2b71) {
  (_0x2e2b71 === q && z) ||
    (_0x2e2b71 === q && document["getElementById"](X)) ||
    (k(),
    !(!_0x2e2b71 || !ue(_0x2e2b71)) &&
      ((q = _0x2e2b71),
      (z = setTimeout(() => {
        ((z = null), Ie(_0x2e2b71));
      }, je))));
}
var Z = (_0x3c4987) => _0x3c4987["target"]?.["closest"]?.("[data-icon-key]");
function me() {
  if (!de) {
    ((de = !0x0),
      document["addEventListener"]("pointerover", (_0x3df4a7) => {
        let _0x564602 = Z(_0x3df4a7);
        _0x564602 && !_0x564602["contains"](_0x3df4a7["relatedTarget"]) && pe(_0x564602);
      }),
      document["addEventListener"]("pointerout", (_0x1fec6e) => {
        let _0x296d67 = Z(_0x1fec6e);
        _0x296d67 && !_0x296d67["contains"](_0x1fec6e["relatedTarget"]) && k();
      }),
      document["addEventListener"]("focusin", (_0x1503e9) => {
        let _0x34c95c = Z(_0x1503e9);
        _0x34c95c &&
          (_0x34c95c["scrollIntoView"]({ block: "nearest", inline: "nearest" }), pe(_0x34c95c));
      }),
      document["addEventListener"]("focusout", k),
      document["addEventListener"]("pointerdown", k, !0x0),
      document["addEventListener"]("click", k, !0x0),
      document["addEventListener"](
        "keydown",
        (_0x3a26de) => {
          _0x3a26de["key"] === "Escape" && k();
        },
        !0x0,
      ),
      document["addEventListener"]("scroll", k, !0x0));
    for (let _0x26a8d8 of document["querySelectorAll"]("#main-toolbar,#quick-toolbar"))
      _0x26a8d8["addEventListener"](
        "wheel",
        (_0x91cf58) => {
          _0x91cf58["ctrlKey"] ||
            _0x26a8d8["scrollWidth"] <= _0x26a8d8["clientWidth"] ||
            (_0x91cf58["preventDefault"](),
            (_0x26a8d8["scrollLeft"] +=
              Math["abs"](_0x91cf58["deltaX"]) > Math["abs"](_0x91cf58["deltaY"])
                ? _0x91cf58["deltaX"]
                : _0x91cf58["deltaY"]));
        },
        { passive: !0x1 },
      );
    (window["addEventListener"]("resize", k), window["addEventListener"]("blur", k));
  }
}
import * as _0x4b36c3 from "three";
var qe = "http://www.w3.org/2000/svg",
  ge = [
    {
      id: "right",
      label: "右",
      axis: "X",
      vec: new _0x4b36c3["Vector3"](0x1, 0x0, 0x0),
      positive: !0x0,
    },
    {
      id: "left",
      label: "左",
      axis: "-X",
      vec: new _0x4b36c3["Vector3"](-0x1, 0x0, 0x0),
      positive: !0x1,
    },
    {
      id: "front",
      label: "前",
      axis: "-Y",
      vec: new _0x4b36c3["Vector3"](0x0, -0x1, 0x0),
      positive: !0x0,
    },
    {
      id: "back",
      label: "后",
      axis: "Y",
      vec: new _0x4b36c3["Vector3"](0x0, 0x1, 0x0),
      positive: !0x1,
    },
    {
      id: "top",
      label: "顶",
      axis: "Z",
      vec: new _0x4b36c3["Vector3"](0x0, 0x0, 0x1),
      positive: !0x0,
    },
    {
      id: "bottom",
      label: "底",
      axis: "-Z",
      vec: new _0x4b36c3["Vector3"](0x0, 0x0, -0x1),
      positive: !0x1,
    },
  ];
function fe(_0x229580, _0x411f34 = {}) {
  let _0x162b71 = document["createElementNS"](qe, _0x229580);
  for (let [_0xc56c13, _0x7ad0cc] of Object["entries"](_0x411f34))
    _0x162b71["setAttribute"](_0xc56c13, String(_0x7ad0cc));
  return _0x162b71;
}
function he(_0x584af6) {
  let _0x1b3871 = document["querySelector"]("#view-buttons");
  if (!_0x1b3871) return null;
  let _0x20e375 = 0x4c,
    _0x3672d5 = _0x20e375 / 0x2,
    _0x28cd2b = 0x18,
    _0x1233b6 = document["createElement"]("div");
  ((_0x1233b6["className"] = "view-gizmo-sphere"),
    _0x1233b6["setAttribute"]("role", "group"),
    _0x1233b6["setAttribute"]("aria-label", "三维视图导航球"),
    (_0x1233b6["title"] = "点击切换视角，拖动球体环绕观察"));
  let _0x2ffa5e = fe("svg", {
      class: "view-gizmo-svg",
      viewBox: "0\x200\x20" + _0x20e375 + "\x20" + _0x20e375,
      width: _0x20e375,
      height: _0x20e375,
    }),
    _0x55f021 = new Map();
  for (let _0x5022bf of ge) {
    if (!_0x5022bf["positive"]) continue;
    let _0x37b1cd = fe("line", {
      x1: _0x3672d5,
      y1: _0x3672d5,
      x2: _0x3672d5,
      y2: _0x3672d5,
      stroke: "#9ca3af",
      "stroke-width": 1.3,
      "stroke-linecap": "round",
      opacity: 0.7,
    });
    (_0x2ffa5e["append"](_0x37b1cd), _0x55f021["set"](_0x5022bf["id"], _0x37b1cd));
  }
  _0x1233b6["append"](_0x2ffa5e);
  let _0x268e1d = ge["map"]((_0x2eae6b) => {
      let _0x308243 = document["createElement"]("button");
      return (
        (_0x308243["type"] = "button"),
        (_0x308243["className"] =
          "view-gizmo-node\x20" + (_0x2eae6b["positive"] ? "is-primary" : "is-secondary")),
        (_0x308243["dataset"]["view"] = _0x2eae6b["id"]),
        (_0x308243["textContent"] = _0x2eae6b["label"]),
        (_0x308243["title"] = _0x2eae6b["label"] + "视图\x20(" + _0x2eae6b["axis"] + ")"),
        _0x308243["setAttribute"]("aria-label", _0x2eae6b["label"] + "视图"),
        _0x308243["addEventListener"]("click", (_0x10c149) => {
          (_0x10c149["stopPropagation"](),
            !_0x17ade8 && _0x584af6["viewport"]["standard"](_0x2eae6b["id"]));
        }),
        _0x1233b6["append"](_0x308243),
        { ..._0x2eae6b, button: _0x308243 }
      );
    }),
    _0x395678 = document["createElement"]("div");
  _0x395678["className"] = "view-gizmo-actions";
  let _0x5df105 = document["createElement"]("button");
  ((_0x5df105["type"] = "button"),
    (_0x5df105["dataset"]["view"] = "iso"),
    (_0x5df105["textContent"] = "轴测"),
    (_0x5df105["title"] = "标准轴测视角"),
    _0x5df105["addEventListener"]("click", () => _0x584af6["viewport"]["standard"]("iso")));
  let _0x169fe5 = document["createElement"]("button");
  ((_0x169fe5["type"] = "button"),
    (_0x169fe5["id"] = "fit"),
    (_0x169fe5["textContent"] = "全图"),
    (_0x169fe5["title"] = "缩放显示全部模型\x20(Shift+Z)"),
    _0x169fe5["addEventListener"]("click", () => _0x584af6["viewport"]["fit"]()),
    _0x395678["append"](_0x5df105, _0x169fe5),
    _0x1b3871["classList"]["add"]("view-gizmo"),
    _0x1b3871["replaceChildren"](_0x1233b6, _0x395678));
  let _0x150dc4 = !0x1,
    _0x17ade8 = !0x1,
    _0x18a8d5 = 0x0,
    _0x115e27 = 0x0;
  (_0x1233b6["addEventListener"]("pointerdown", (_0x38feaf) => {
    _0x38feaf["button"] === 0x0 &&
      ((_0x150dc4 = !0x0),
      (_0x17ade8 = !0x1),
      (_0x18a8d5 = _0x38feaf["clientX"]),
      (_0x115e27 = _0x38feaf["clientY"]));
  }),
    _0x1233b6["addEventListener"]("pointermove", (_0x438a77) => {
      if (!_0x150dc4) return;
      let _0x3803a2 = _0x438a77["clientX"] - _0x18a8d5,
        _0xbc076b = _0x438a77["clientY"] - _0x115e27;
      if (!_0x17ade8) {
        if (Math["hypot"](_0x3803a2, _0xbc076b) < 0x4) return;
        ((_0x17ade8 = !0x0), _0x1233b6["setPointerCapture"]?.(_0x438a77["pointerId"]));
      }
      ((_0x18a8d5 = _0x438a77["clientX"]), (_0x115e27 = _0x438a77["clientY"]));
      let _0x4932f0 = _0x584af6["viewport"]["controls"]["target"],
        _0x360a2c = _0x584af6["viewport"]["camera"]["position"]["clone"]()["sub"](_0x4932f0),
        _0x38772d = _0x360a2c["length"]();
      if (_0x38772d < 0.000001) return;
      let _0x15f830 = Math["atan2"](_0x360a2c["y"], _0x360a2c["x"]) - _0x3803a2 * 0.014,
        _0x5e1174 =
          Math["acos"](_0x4b36c3["MathUtils"]["clamp"](_0x360a2c["z"] / _0x38772d, -0x1, 0x1)) -
          _0xbc076b * 0.014;
      ((_0x5e1174 = _0x4b36c3["MathUtils"]["clamp"](_0x5e1174, 0.03, Math["PI"] - 0.03)),
        _0x360a2c["set"](
          _0x38772d * Math["sin"](_0x5e1174) * Math["cos"](_0x15f830),
          _0x38772d * Math["sin"](_0x5e1174) * Math["sin"](_0x15f830),
          _0x38772d * Math["cos"](_0x5e1174),
        ),
        _0x584af6["viewport"]["camera"]["position"]["copy"](_0x4932f0)["add"](_0x360a2c),
        _0x584af6["viewport"]["controls"]["update"]());
    }));
  let _0x383a96 = (_0xb79dcd) => {
    _0x150dc4 &&
      ((_0x150dc4 = !0x1),
      _0x1233b6["hasPointerCapture"]?.(_0xb79dcd["pointerId"]) &&
        _0x1233b6["releasePointerCapture"](_0xb79dcd["pointerId"]),
      _0x17ade8 &&
        setTimeout(() => {
          _0x17ade8 = !0x1;
        }, 0x0));
  };
  (_0x1233b6["addEventListener"]("pointerup", _0x383a96),
    _0x1233b6["addEventListener"]("pointercancel", _0x383a96));
  let _0x2664d4 = new _0x4b36c3["Quaternion"](),
    _0x39bcea = new _0x4b36c3["Vector3"](),
    _0x1d1311 = "",
    _0x233cb5 = () => {
      let _0x329ba7 = _0x584af6["viewport"]?.["camera"]?.["quaternion"];
      if (!_0x329ba7) return;
      let _0x9f27dd =
        _0x329ba7["x"]["toFixed"](0x4) +
        "," +
        _0x329ba7["y"]["toFixed"](0x4) +
        "," +
        _0x329ba7["z"]["toFixed"](0x4) +
        "," +
        _0x329ba7["w"]["toFixed"](0x4);
      if (_0x9f27dd === _0x1d1311) return;
      ((_0x1d1311 = _0x9f27dd), _0x2664d4["copy"](_0x329ba7)["invert"]());
      let _0x3380b0 = _0x268e1d["map"](
        (_0x14fd83) => (
          _0x39bcea["copy"](_0x14fd83["vec"])["applyQuaternion"](_0x2664d4),
          {
            node: _0x14fd83,
            x: _0x3672d5 + _0x39bcea["x"] * _0x28cd2b,
            y: _0x3672d5 - _0x39bcea["y"] * _0x28cd2b,
            z: _0x39bcea["z"],
          }
        ),
      );
      _0x3380b0["sort"]((_0x1cb792, _0x3a9f8a) => _0x1cb792["z"] - _0x3a9f8a["z"]);
      for (let _0x2cc86b = 0x0; _0x2cc86b < _0x3380b0["length"]; _0x2cc86b++) {
        let { node: _0x6e69d1, x: _0x2e5287, y: _0x29c307, z: _0x1f3155 } = _0x3380b0[_0x2cc86b],
          _0x31d26a = (_0x1f3155 + 0x1) / 0x2,
          _0x6e371a = 0.84 + _0x31d26a * 0.2;
        ((_0x6e69d1["button"]["style"]["left"] = _0x2e5287["toFixed"](0x1) + "px"),
          (_0x6e69d1["button"]["style"]["top"] = _0x29c307["toFixed"](0x1) + "px"),
          (_0x6e69d1["button"]["style"]["zIndex"] = String(_0x2cc86b + 0x2)),
          (_0x6e69d1["button"]["style"]["opacity"] = (
            _0x6e69d1["positive"] ? 0.5 + _0x31d26a * 0.5 : 0.28 + _0x31d26a * 0.52
          )["toFixed"](0x2)),
          (_0x6e69d1["button"]["style"]["transform"] =
            "translate(-50%,-50%)\x20scale(" + _0x6e371a["toFixed"](0x3) + ")"));
        let _0x21dec0 = _0x55f021["get"](_0x6e69d1["id"]);
        _0x21dec0 &&
          (_0x21dec0["setAttribute"]("x2", _0x2e5287["toFixed"](0x1)),
          _0x21dec0["setAttribute"]("y2", _0x29c307["toFixed"](0x1)),
          _0x21dec0["setAttribute"]("opacity", (0.25 + _0x31d26a * 0.55)["toFixed"](0x2)));
      }
    };
  return (_0x233cb5(), { sync: _0x233cb5 });
}
var be = {
    "main.panel-slot": {
      title: "板材面\x20·\x20使用教程",
      summary: "沿四根共面铝型材一键生成插槽、内嵌或平铺板材，自动切角并配齐固定件。",
      media: "/assets/tool-guides/board-surface-toolbar.webp",
      steps: [
        "点击顶部「板材面」进入添加模式，在画布点选框架开口的四根边梁。",
        "在右侧面板选择「插槽固定\x20/\x20内嵌固定\x20/\x20平铺固定」并微调厚度、缩边与切角。",
        "点击「生成板材面」自动落位真实板件与层板托/卡槽条，同步写入清单与加工图。",
      ],
      tips: ["按\x20Esc\x20或点「退出模式」返回常规建模；选中已生成板面可随时在右侧修改参数。"],
    },
    "main.panel-contour": {
      title: "洞洞板\x20·\x20使用教程",
      summary: "参数化生成金属、木质或亚克力真实孔阵洞洞板，支持圆孔、大小孔及宜家跑道孔。",
      media: "/assets/tool-guides/pegboard-toolbar.webp",
      steps: [
        "点击顶部「洞洞板」，选择材质与孔阵布局（支持「宜家跑道孔\x20SKÅDIS」）。",
        "调整宽高、板厚、孔径/槽长与孔距，预览区实时校验孔阵排布。",
        "点击「生成并放置」后在画布单击落位，自动同步\x20CNC\x20DXF\x20与加工图。",
      ],
      tips: ["选中已有普通面板再点「洞洞板」，可在原板上直接原位开洞洞孔。"],
    },
    "library.FASTENERS": {
      title: "自动连接件\x20·\x20使用教程",
      summary: "一键批量识别铝型材接头并生成连接件与加工孔图，无需手动逐个摆放。",
      media: "/assets/tool-guides/auto-connector-toolbar.webp",
      steps: [
        "在画布中框选需要连接的铝型材（或在弹窗中切换作用范围为「整个工程」）。",
        "点击顶部工具栏「自动连接件」，选择需要的连接方式。",
        "点击「开启并生成」并确认，所有接头自动装配并同步写入\x20BOM\x20与图纸。",
      ],
      tips: ["支持随时点击「移除」整批清理，或按\x20Ctrl+Z\x20一键撤销。"],
    },
    "auto-connector.machining": {
      title: "打孔攻丝连接\x20·\x20使用教程",
      summary: "自动为所选型材接头批量生成沉头过孔与端面攻丝加工记录。",
      media: "/assets/tool-guides/auto-connector-machining.webp",
      steps: [
        "先在画布中框选接头两侧的铝型材（至少\x202\x20根），或切到「整个工程」。",
        "点击本卡片右侧「开启并生成」，打开核对弹窗。",
        "确认入口面后点「生成加工图」，系统自动写入过孔与端攻丝加工数据。",
      ],
      tips: ["适合隐藏式高强度框架，可在「清单与图纸」直接导出工厂加工图。"],
    },
    "auto-connector.slider": {
      title: "滑块连接\x20·\x20使用教程",
      summary: "自动为所选接头批量装配隐藏式槽内滑块与紧定螺钉套装。",
      media: "/assets/tool-guides/auto-connector-slider.webp",
      steps: [
        "先在画布中框选需要连接的型材（或将作用范围切换为「整个工程」）。",
        "点击右侧「开启并生成」，核对系统自动匹配的\x2020/30/40\x20系列滑块数量。",
        "点击「批量安装」即可在所有接头槽内生成真实\x203D\x20滑块并计入清单。",
      ],
      tips: ["适合需要后期沿槽微调位置的横梁与可调层架。"],
    },
    "auto-connector.corner": {
      title: "角码一键装配\x20·\x20使用教程",
      summary: "自动在所选直角型材内侧批量放置\x2090°\x20压铸角码、螺栓与\x20T\x20型螺母。",
      media: "/assets/tool-guides/auto-connector-corner.webp",
      steps: [
        "在画布中框选需要装配角码的型材（或将作用范围切换为「整个工程」）。",
        "点击右侧「开启并生成」，确认每个接头的角码规格与数量。",
        "点击「批量安装」，所有内转角自动补齐角码与全套紧固件。",
      ],
      tips: ["免打孔免攻丝，新手\x20DIY\x20与常规框架最快捷的加固方式。"],
    },
    "auto-connector.slot-angle": {
      title: "内置角槽\x20·\x20使用教程",
      summary: "自动在直角接头槽腔内部批量装配隐藏式\x20L\x20型内置角槽件。",
      media: "/assets/tool-guides/auto-connector-slot-angle.webp",
      steps: [
        "在画布中框选需要隐藏连接的直角型材（或选择「整个工程」）。",
        "点击右侧「开启并生成」，查看接头列表。",
        "点击「批量安装」，L\x20型角槽自动插入槽内并配齐双侧顶丝。",
      ],
      tips: ["外观完全平整无凸出，不影响外侧贴装门板或亚克力板。"],
    },
    "auto-connector.flat-plate": {
      title: "外置连接板\x20·\x20使用教程",
      summary: "自动按接头形状匹配\x20L\x20/\x20T\x20/\x20十字型外置金属连接板与螺栓。",
      media: "/assets/tool-guides/auto-connector-flat-plate.webp",
      steps: [
        "在画布中框选共面相交的型材（支持\x20L\x20/\x20T\x20/\x20十字接头）。",
        "点击右侧「开启并生成」，核对连接板样式与紧固件明细。",
        "点击「批量安装」，连接板自动贴合外侧面并同步写入\x20BOM\x20清单。",
      ],
      tips: ["适合重载外侧加固或内转角空间受限的结构。"],
    },
  },
  w = null,
  G = null,
  Y = null,
  $ = null,
  ye = !0x1;
function Fe() {
  return (
    w?.["isConnected"] ||
      ((w = c("aside", {
        id: "tool-guide-popover",
        class: "tool-guide-popover",
        role: "tooltip",
        hidden: "",
      })),
      w["addEventListener"]("pointerenter", () => {
        clearTimeout(Y);
      }),
      w["addEventListener"]("pointerleave", () => {
        ve();
      }),
      document["body"]["append"](w),
      ye ||
        ((ye = !0x0),
        window["addEventListener"]("keydown", (_0x263437) => {
          _0x263437["key"] === "Escape" && _();
        }),
        window["addEventListener"](
          "pointerdown",
          (_0x3e6460) => {
            w && !w["hidden"] && !w["contains"](_0x3e6460["target"]) && _();
          },
          !0x0,
        ),
        window["addEventListener"]("resize", () => _()))),
    w
  );
}
function _() {
  (clearTimeout(G),
    clearTimeout(Y),
    ($ = null),
    w && ((w["hidden"] = !0x0), w["classList"]["remove"]("is-visible")));
}
function ve(_0x55a062 = 0xb4) {
  (clearTimeout(G), clearTimeout(Y), (Y = setTimeout(() => _(), _0x55a062)));
}
function Pe(_0x6d07d, _0x9f650, _0x2dc61a = "auto") {
  let _0x1cf537 = _0x6d07d["getBoundingClientRect"](),
    _0x5eb43e = window["innerWidth"],
    _0x28c029 = window["innerHeight"],
    _0x449136 = 0xc,
    _0x1848f4 = 0xa,
    _0x3fa27b = _0x9f650["offsetWidth"] || 0x208,
    _0x1040df = _0x9f650["offsetHeight"] || 0x1e0,
    _0xbed2fb,
    _0x12b5de;
  (_0x2dc61a === "bottom" || _0x1cf537["top"] < 0x5a
    ? ((_0xbed2fb = Math["min"](
        _0x5eb43e - _0x3fa27b - _0x449136,
        Math["max"](_0x449136, _0x1cf537["left"] + (_0x1cf537["width"] - _0x3fa27b) / 0x2),
      )),
      (_0x12b5de = _0x1cf537["bottom"] + _0x1848f4),
      _0x12b5de + _0x1040df > _0x28c029 - _0x449136 &&
        (_0x12b5de = Math["max"](_0x449136, _0x1cf537["top"] - _0x1040df - _0x1848f4)))
    : (_0x1cf537["right"] + _0x1848f4 + _0x3fa27b <= _0x5eb43e - _0x449136
        ? (_0xbed2fb = _0x1cf537["right"] + _0x1848f4)
        : _0x1cf537["left"] - _0x1848f4 - _0x3fa27b >= _0x449136
          ? (_0xbed2fb = _0x1cf537["left"] - _0x1848f4 - _0x3fa27b)
          : (_0xbed2fb = Math["min"](
              _0x5eb43e - _0x3fa27b - _0x449136,
              Math["max"](_0x449136, _0x1cf537["left"] + (_0x1cf537["width"] - _0x3fa27b) / 0x2),
            )),
      (_0x12b5de = Math["min"](
        _0x28c029 - _0x1040df - _0x449136,
        Math["max"](_0x449136, _0x1cf537["top"] - 0xc),
      ))),
    (_0x9f650["style"]["left"] = Math["round"](_0xbed2fb) + "px"),
    (_0x9f650["style"]["top"] = Math["round"](_0x12b5de) + "px"));
}
function ze(_0x314971, _0x517f39, _0x4d746e = "auto") {
  let _0x304364 = be[_0x517f39];
  if (!_0x304364 || !_0x314971?.["isConnected"]) return;
  let _0x2c4258 = Fe(),
    _0x53abd5 = c(
      "div",
      { class: "tg-stage" },
      c("img", { class: "tg-video", src: _0x304364["media"], alt: _0x304364["title"] }),
    ),
    _0x532243 = c(
      "ol",
      { class: "tg-steps" },
      ..._0x304364["steps"]["map"]((_0x1ac3c2) => c("li", { text: _0x1ac3c2 })),
    ),
    _0x17f02a = c(
      "ul",
      { class: "tg-tips" },
      ..._0x304364["tips"]["map"]((_0xf58954) => c("li", { text: _0xf58954 })),
    );
  (_0x2c4258["replaceChildren"](
    c(
      "div",
      { class: "tg-head" },
      c("span", { class: "tg-badge", text: "工具向导" }),
      c("strong", { class: "tg-title", text: _0x304364["title"] }),
    ),
    c("p", { class: "tg-summary", text: _0x304364["summary"] }),
    _0x53abd5,
    c("div", { class: "tg-section-label", text: "操作步骤" }),
    _0x532243,
    c("div", { class: "tg-section-label", text: "提示" }),
    _0x17f02a,
  ),
    (_0x2c4258["hidden"] = !0x1),
    Pe(_0x314971, _0x2c4258, _0x4d746e),
    requestAnimationFrame(() => {
      $ === _0x314971 && _0x2c4258["classList"]["add"]("is-visible");
    }));
}
function xe(
  _0xcfd674,
  _0x285f9d,
  { delayMs: _0x38a219 = 0x208, placement: _0x133fc6 = "auto" } = {},
) {
  !_0xcfd674 ||
    !be[_0x285f9d] ||
    ((_0xcfd674["dataset"]["toolGuide"] = _0x285f9d),
    _0xcfd674["addEventListener"]("pointerenter", () => {
      (clearTimeout(Y),
        clearTimeout(G),
        ($ = _0xcfd674),
        (G = setTimeout(() => {
          $ === _0xcfd674 && ze(_0xcfd674, _0x285f9d, _0x133fc6);
        }, _0x38a219)));
    }),
    _0xcfd674["addEventListener"]("pointerleave", () => {
      $ === _0xcfd674 && ve(0xb4);
    }),
    _0xcfd674["addEventListener"]("pointerdown", () => _()));
}
var Ee = (_0xb0b80d) =>
    String(_0xb0b80d)
      ["replace"](/MAY-?CAD/gi, "")
      ["replace"](/ {2,}/g, "\x20")
      ["trim"](),
  c = (_0xbc7b04, _0x1881a9 = {}, ..._0x464f82) => {
    let _0x22f09a = document["createElement"](_0xbc7b04);
    for (let [_0x2ad6fb, _0x56709e] of Object["entries"](_0x1881a9))
      _0x2ad6fb === "text"
        ? (_0x22f09a["textContent"] = Ee(_0x56709e))
        : _0x2ad6fb === "class"
          ? (_0x22f09a["className"] = _0x56709e)
          : _0x2ad6fb["startsWith"]("on")
            ? _0x22f09a["addEventListener"](_0x2ad6fb["slice"](0x2)["toLowerCase"](), _0x56709e)
            : _0x56709e !== void 0x0 &&
              _0x22f09a["setAttribute"](
                _0x2ad6fb,
                ["title", "aria-label", "placeholder"]["includes"](_0x2ad6fb)
                  ? Ee(_0x56709e)
                  : _0x56709e,
              );
    for (let _0x2040ce of _0x464f82) _0x22f09a["append"](_0x2040ce);
    return _0x22f09a;
  },
  Qe = (_0x35e7e6, _0x33c998 = 0x10) =>
    c("img", { src: "/assets/reference/icons/" + _0x33c998 + "/" + _0x35e7e6 + ".png", alt: "" }),
  we = (_0x352c38, _0x37bcf3 = "") =>
    _0x352c38 === "profile.stretch"
      ? A(_0x352c38) || A("pushpull")
      : W(_0x352c38)
        ? A(_0x352c38)
        : _0x37bcf3,
  Se = class {
    constructor(_0xdee66f) {
      ((this["app"] = _0xdee66f),
        me(),
        (this["measure"] = document["querySelector"]("#measure")),
        this["measure"]["addEventListener"]("keydown", (_0x4d9424) => {
          (_0x4d9424["key"] === "Enter" &&
            (_0x4d9424["preventDefault"](), _0xdee66f["input"]["value"](this["measure"]["value"])),
            _0x4d9424["key"] === "Escape" &&
              (this["measure"]["blur"](), _0xdee66f["input"]["activate"]("select")));
        }),
        document["querySelectorAll"]("[data-command]")["forEach"](
          (_0x20cfa8) =>
            (_0x20cfa8["onclick"] = (_0x371c43) =>
              _0xdee66f["command"](_0x20cfa8["dataset"]["command"], {
                freeDirection: _0x371c43["ctrlKey"],
              })),
        ),
        (document["querySelector"]("#projection")["onclick"] = () => {
          ((document["querySelector"]("#projection")["textContent"] =
            _0xdee66f["viewport"]["projection"]()),
            _0xdee66f["input"]["tool"]?.["reposition"]?.());
        }));
      let _0x28ff13 = he(_0xdee66f);
      (_0x28ff13
        ? (this["viewGizmo"] = _0x28ff13)
        : ((document["querySelector"]("#fit")["onclick"] = () => _0xdee66f["viewport"]["fit"]()),
          document["querySelectorAll"]("[data-view]")["forEach"](
            (_0x39fadc) =>
              (_0x39fadc["onclick"] = () =>
                _0xdee66f["viewport"]["standard"](_0x39fadc["dataset"]["view"])),
          )),
        document["querySelector"]("#viewport")["append"](
          c("span", { id: "snap-marker", hidden: "" }),
        ));
    }
    ["message"](_0xd960ed, _0x2f8bc0 = !0x1) {
      let _0x3d85ef = _0x2f8bc0 ? te(_0xd960ed) : String(_0xd960ed ?? "");
      j(_0x2f8bc0 ? "ERROR" : "INFO", "ui.toast", _0x3d85ef);
      let _0x3b88c2 = document["querySelector"]("#toast");
      ((_0x3b88c2["textContent"] = _0x3d85ef),
        (_0x3b88c2["hidden"] = !0x1),
        _0x3b88c2["classList"]["toggle"]("error", _0x2f8bc0),
        clearTimeout(this["toastTimer"]),
        (this["toastTimer"] = setTimeout(
          () => (_0x3b88c2["hidden"] = !0x0),
          _0x2f8bc0 ? 0x2328 : 0x1388,
        )));
    }
    ["toolChanged"](_0x4d978c, _0x200707) {
      ((document["querySelector"]("#tool-status")["textContent"] = _0x200707),
        (document["querySelector"]("#snap-label")["hidden"] = !0x0),
        document["querySelector"]("#snap-marker")?.["setAttribute"]("hidden", ""),
        (document["querySelector"]("#snap-status")["textContent"] = ""),
        document["querySelectorAll"]("[data-tool]")["forEach"]((_0x149e03) =>
          _0x149e03["classList"]["toggle"]("active", _0x149e03["dataset"]["tool"] === _0x4d978c),
        ));
    }
    ["setMeasure"](_0xd7dcbe) {
      document["activeElement"] !== this["measure"] && (this["measure"]["value"] = _0xd7dcbe);
    }
    ["setMeasureMode"](_0x5e7e18 = "尺寸") {
      let _0x16845d = document["querySelector"]("#measure-mode");
      _0x16845d && (_0x16845d["textContent"] = _0x5e7e18);
    }
    ["setMeasureTotal"](_0x5264d3 = "") {
      let _0x2e5247 = document["querySelector"]("#measure-total");
      _0x2e5247 && (_0x2e5247["textContent"] = _0x5264d3);
    }
    ["floatingMeasure"](_0xbd441f, _0x5ae751, _0x4d000c) {
      let _0x51e450 = document["querySelector"]("#floating-measure");
      if (!_0x51e450) {
        let _0x505a5b = c("input", { type: "text", "aria-label": "推拉增量\x20mm" });
        ((_0x51e450 = c(
          "label",
          { id: "floating-measure", class: "floating-measure" },
          c("span", { text: "增量\x20mm" }),
          _0x505a5b,
          c("output"),
        )),
          this["app"]["viewport"]["el"]["append"](_0x51e450),
          _0x505a5b["addEventListener"]("keydown", (_0x7ea009) => {
            (_0x7ea009["key"] === "Enter" &&
              (_0x7ea009["preventDefault"](), this["app"]["input"]["value"](_0x505a5b["value"])),
              _0x7ea009["key"] === "Escape" &&
                (_0x7ea009["preventDefault"](), this["app"]["input"]["activate"]("select")));
          }));
      }
      let _0x51a600 = _0x51e450["querySelector"]("input");
      (document["activeElement"] !== _0x51a600 && (_0x51a600["value"] = _0x5ae751),
        (_0x51e450["querySelector"]("output")["textContent"] = _0x4d000c),
        (_0x51e450["style"]["left"] =
          Math["max"](
            0x8,
            Math["min"](_0xbd441f["x"] + 0x12, this["app"]["viewport"]["el"]["clientWidth"] - 0xb9),
          ) + "px"),
        (_0x51e450["style"]["top"] =
          Math["max"](
            0x24,
            Math["min"](_0xbd441f["y"] + 0xc, this["app"]["viewport"]["el"]["clientHeight"] - 0x5a),
          ) + "px"));
    }
    ["hideFloatingMeasure"]() {
      document["querySelector"]("#floating-measure")?.["remove"]();
    }
    ["snap"](_0x405fb5, _0x4efe1a) {
      let _0xd0d6c7 =
          this["app"]["input"]["toolId"] === "measure"
            ? this["app"]["input"]["tool"]?.["measureStage"]
            : null,
        _0x36834e = _0xd0d6c7 ? _0xd0d6c7 + "\x20·\x20" : "",
        _0x4ef647 =
          _0x36834e +
          _0x405fb5["label"] +
          "\x20\x20" +
          _0x405fb5["point"]
            ["toArray"]()
            ["map"]((_0x52bc0d) => _0x52bc0d["toFixed"](0x1))
            ["join"](",\x20");
      document["querySelector"]("#snap-status")["textContent"] = _0x4ef647;
      let _0x420fd3 = document["querySelector"]("#snap-label");
      ((_0x420fd3["textContent"] =
        _0x36834e + _0x405fb5["label"] + (_0x4efe1a ? "\x20·\x20已锁定" : "")),
        _0x420fd3["classList"]["toggle"]("measure-stage-end", _0xd0d6c7 === "选择终点"));
      let _0x3b4414 = new Set(["select", "paint", "shaft-guard", "three-way", "floor", "end-cap"]);
      ((_0x420fd3["hidden"] =
        _0x3b4414["has"](this["app"]["input"]["toolId"]) ||
        (_0x405fb5["label"] === "网格" && !_0x4efe1a) ||
        this["app"]["input"]["tool"]?.["snapFeedback"]?.["kind"] === "coplanar"),
        (_0x420fd3["style"]["left"] =
          Math["min"](
            this["app"]["input"]["pointer"]["x"] + 0xf,
            this["app"]["viewport"]["el"]["clientWidth"] - 0x82,
          ) + "px"),
        (_0x420fd3["style"]["top"] = this["app"]["input"]["pointer"]["y"] + 0xf + "px"));
      let _0x220d85 = document["querySelector"]("#snap-marker");
      if (_0x220d85 && ((_0x220d85["hidden"] = !_0x405fb5["marker"]), _0x405fb5["marker"])) {
        let _0x5959ad = this["app"]["viewport"]["project"](_0x405fb5["point"]);
        ((_0x220d85["style"]["left"] = _0x5959ad["x"] + "px"),
          (_0x220d85["style"]["top"] = _0x5959ad["y"] + "px"),
          _0x220d85["classList"]["toggle"](
            "is-midpoint",
            _0x405fb5["kind"] === "midpoint" ||
              _0x405fb5["kind"] === "profile-midpoint" ||
              /中点/["test"](_0x405fb5["label"] || ""),
          ));
      }
    }
    ["selectionRect"](_0x34bde5, _0x478670) {
      let _0x104703 = document["querySelector"]("#selection-rect");
      ((_0x104703["hidden"] = !0x1),
        Object["assign"](_0x104703["style"], {
          left: Math["min"](_0x34bde5["x"], _0x478670["x"]) + "px",
          top: Math["min"](_0x34bde5["y"], _0x478670["y"]) + "px",
          width: Math["abs"](_0x34bde5["x"] - _0x478670["x"]) + "px",
          height: Math["abs"](_0x34bde5["y"] - _0x478670["y"]) + "px",
          borderStyle: _0x478670["x"] < _0x34bde5["x"] ? "dashed" : "solid",
        }));
    }
    ["hideSelectionRect"]() {
      document["querySelector"]("#selection-rect")["hidden"] = !0x0;
    }
    ["closeContext"]() {
      (this["contextCleanup"]?.(),
        (this["contextCleanup"] = null),
        document["querySelector"]("#context-menu")?.["remove"]());
    }
    ["contextMenu"](_0x41f0e5, _0x23e45d) {
      this["closeContext"]();
      let _0x4d40b3 = this["app"];
      _0x4d40b3["input"]["activate"]("select");
      let _0x48c0d4 = _0x4d40b3["viewport"]["hit"](_0x23e45d["x"], _0x23e45d["y"]),
        _0x2f6216 = _0x48c0d4?.["object"]["userData"]["entityId"];
      _0x2f6216 && !_0x4d40b3["doc"]["selection"]["has"](_0x2f6216)
        ? _0x4d40b3["doc"]["select"]([_0x2f6216])
        : _0x2f6216 || _0x4d40b3["doc"]["select"]([]);
      let _0x13a773 = c("div", { id: "context-menu", class: "context-menu", role: "menu" }),
        _0x160a7f = (_0x34ac18, _0x3e17e8, _0x305193 = "", _0x491985 = !0x0) => {
          let _0x39cb3f = c(
            "button",
            {
              role: "menuitem",
              "data-context-command": _0x3e17e8,
              onclick: () => {
                (this["closeContext"](), _0x4d40b3["command"](_0x3e17e8));
              },
            },
            c("span", { text: _0x34ac18 }),
            c("kbd", { text: we(_0x3e17e8, _0x305193) }),
          );
          ((_0x39cb3f["disabled"] = !_0x491985), _0x13a773["append"](_0x39cb3f));
        };
      for (let _0x566464 of _0x4d40b3["host"]["contextActions"]["values"]())
        _0x160a7f(
          _0x566464["label"],
          _0x566464["id"],
          _0x566464["shortcut"],
          _0x566464["enabled"]?.() !== !0x1,
        );
      let _0x48582c =
          _0x2f6216 &&
          _0x4d40b3["doc"]["state"]["entities"]["find"](
            (_0x23cb4f) => _0x23cb4f["id"] === _0x2f6216,
          ),
        _0x5e6800 = !!_0x48582c && !_0x48582c["locked"],
        _0xd470e8 = _0x4d40b3["doc"]["state"]["entities"]["filter"]((_0x16ab02) =>
          _0x4d40b3["doc"]["selection"]["has"](_0x16ab02["id"]),
        ),
        _0x58165b =
          _0xd470e8["length"] > 0x0 &&
          _0xd470e8["every"]((_0xf69cb8) => !_0xf69cb8["locked"] && !_0xf69cb8["hidden"]);
      (_0x160a7f("成组", "group", "Ctrl+G", _0x58165b && _0xd470e8["length"] > 0x1),
        _0x160a7f(
          "解组",
          "ungroup",
          "Ctrl+Shift+G",
          _0x58165b &&
            _0xd470e8["some"](
              (_0x286d07) =>
                _0x286d07["groupId"] ||
                (_0x286d07["type"] === "component" &&
                  (_0x4d40b3["doc"]["state"]["definitions"][_0x286d07["componentId"]]?.[
                    "doorSpec"
                  ] ||
                    _0x4d40b3["doc"]["state"]["definitions"][_0x286d07["componentId"]]?.[
                      "drawerSpec"
                    ])),
            ),
        ),
        _0x160a7f("平面旋转", "rotate", "Q", _0x5e6800),
        _0x160a7f("绕\x20X\x20轴上下旋转", "rotate.x", "W", _0x5e6800),
        _0x160a7f("删除", "delete", "Del", !!_0x2f6216),
        _0x160a7f("隐藏选中模型", "hide-selected", "", !!_0x2f6216),
        _0x160a7f(
          "显示最后隐藏",
          "show-last",
          "",
          !!_0x4d40b3["doc"]["state"]["hiddenBatches"]?.["length"],
        ),
        _0x160a7f(
          "显示全部模型",
          "show-all",
          "",
          _0x4d40b3["doc"]["state"]["entities"]["some"]((_0x1c2b83) => _0x1c2b83["hidden"]),
        ),
        _0x160a7f("操作\x20/\x20显示设置…", "display.settings"),
        _0x160a7f("缩放全图", "fit", "Shift+Z"),
        document["body"]["append"](_0x13a773),
        (_0x13a773["style"]["left"] =
          Math["min"](_0x41f0e5["clientX"], innerWidth - _0x13a773["offsetWidth"] - 0x8) + "px"),
        (_0x13a773["style"]["top"] =
          Math["min"](_0x41f0e5["clientY"], innerHeight - _0x13a773["offsetHeight"] - 0x8) + "px"));
      let _0x498e8c = (_0xf42e5b) => {
        _0x13a773["contains"](_0xf42e5b["target"]) || this["closeContext"]();
      };
      (document["addEventListener"]("pointerdown", _0x498e8c),
        (this["contextCleanup"] = () => document["removeEventListener"]("pointerdown", _0x498e8c)));
    }
    ["dialog"](
      _0x55060d,
      _0x20973d,
      {
        width: _0x5058bd = 0x230,
        buttons: _0x5e4670 = [],
        modal: _0x3e2d15 = !0x1,
        report: _0x2293f3 = !0x1,
      } = {},
    ) {
      let _0x468852 = c("dialog", { "data-modal": String(_0x3e2d15) });
      _0x468852["style"]["width"] = _0x5058bd + "px";
      let _0x3a2bdb = () => _0x468852["close"](),
        _0x13c22c = c(
          "header",
          {},
          c("span", { text: _0x55060d }),
          c("button", { text: "关闭", onclick: _0x3a2bdb }),
        );
      if (
        (_0x468852["append"](_0x13c22c, c("div", { class: "dialog-content" }, _0x20973d)),
        _0x5e4670["length"])
      ) {
        let _0x271366 = c("div", { class: "dialog-buttons" });
        for (let _0x291849 of _0x5e4670)
          _0x271366["append"](
            c("button", {
              text: _0x291849["label"],
              class: _0x291849["primary"] ? "primary" : "",
              onclick: () => _0x291849["run"](_0x468852),
            }),
          );
        _0x468852["append"](_0x271366);
      }
      let _0x3267a2 = _0x2293f3
        ? _0x414d2f(_0x468852, _0x55060d, { compact: _0x2293f3 === "summary" })
        : !0x1;
      (_0x2293f3 || document["body"]["append"](_0x468852),
        _0x3e2d15 ? _0x468852["showModal"]() : _0x468852["show"](),
        _0x3e2d15 ||
          _0x468852["addEventListener"]("keydown", (_0x535266) => {
            _0x535266["key"] === "Escape" &&
              !_0x535266["defaultPrevented"] &&
              (_0x535266["preventDefault"](),
              _0x535266["stopPropagation"](),
              _0x468852["requestClose"]());
          }));
      let _0x3aaf92 = _0x3267a2 ? () => {} : _0xd7c5a0(_0x468852, _0x13c22c);
      return (
        _0x468852["addEventListener"]("close", () => {
          (_0x3aaf92(), _0x468852["remove"]());
        }),
        _0x468852
      );
    }
    ["form"]({ title: _0x1efc1d, fields: _0x2fe7fc, submit: _0x4ac51 = "确定" }) {
      return new Promise((_0x502e04) => {
        let _0x32eacc = c("form");
        for (let _0x5ab9eb of _0x2fe7fc) {
          let _0x43c651 = _0x5ab9eb["options"]
            ? c("select", { name: _0x5ab9eb["name"] })
            : c("input", {
                name: _0x5ab9eb["name"],
                type: _0x5ab9eb["type"] || "number",
                value: _0x5ab9eb["value"] ?? "",
                step: "any",
                required: "",
                min: _0x5ab9eb["min"],
                max: _0x5ab9eb["max"],
              });
          if (_0x5ab9eb["options"]) {
            for (let _0x5b61fa of _0x5ab9eb["options"])
              _0x43c651["append"](
                c("option", { value: _0x5b61fa["value"], text: _0x5b61fa["label"] }),
              );
          }
          (_0x5ab9eb["options"] && _0x5ab9eb["value"] && (_0x43c651["value"] = _0x5ab9eb["value"]),
            _0x32eacc["append"](
              c("label", {}, c("span", { text: _0x5ab9eb["label"] }), _0x43c651),
            ));
        }
        let _0x166dd6 = !0x1,
          _0x1f6088 = this["dialog"](_0x1efc1d, _0x32eacc, {
            buttons: [
              { label: "取消", run: (_0xc6fe36) => _0xc6fe36["close"]() },
              { label: _0x4ac51, primary: !0x0, run: () => _0x32eacc["requestSubmit"]() },
            ],
          });
        ((_0x32eacc["onsubmit"] = (_0x1c7f55) => {
          (_0x1c7f55["preventDefault"](),
            _0x32eacc["reportValidity"]() &&
              ((_0x166dd6 = !0x0),
              _0x502e04(Object["fromEntries"](new FormData(_0x32eacc))),
              _0x1f6088["close"]()));
        }),
          _0x1f6088["addEventListener"]("close", () => {
            _0x166dd6 || _0x502e04(null);
          }));
      });
    }
    ["menus"]() {
      let _0x36ac67 = [
        [
          "文件(F)",
          [
            ["新建工程", "new", "Ctrl+N"],
            ["打开工程…", "open", "Ctrl+O"],
            ["导入外部工程…", "import.external", ""],
            ["保存工程…", "save", "Ctrl+S"],
            ["另存工程…", "save-as", ""],
            ["导出\x20STEP\x20模型\x20(.step)…", "export.step", ""],
            ["导出\x20SketchUp\x20(.skp)…", "export.skp", ""],
            ["导出\x20MayCAD\x20工程\x20(.scene)…", "export.maycad", ""],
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
            ["操作\x20/\x20显示设置…", "display.settings", ""],
          ],
        ],
        [
          "绘图(D)",
          [
            ["铝型材", "profile-library", "E"],
            ["移动", "move", "M"],
            ["型材推拉", "profile.stretch", "P"],
            ["平面旋转", "rotate", "Q"],
            ["绕\x20X\x20轴上下旋转", "rotate.x", "W"],
            ["线段", "line", "L"],
            ["矩形面", "rectangle", "R"],
            ["圆形面", "circle", "C"],
            ["轮廓\x20/\x20块体推拉", "pushpull", "P"],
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
            ["卷尺\x20/\x20参考线", "measure", "T"],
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
            ["材质\x20/\x20贴图", "material.panel", ""],
            ["RBZ\x20兼容检查", "rbz.inspect", ""],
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
            ["关于\x20/\x20当前能力", "about", ""],
          ],
        ],
      ];
      (_0x36ac67[0x4][0x1]["splice"](
        0x1,
        0x0,
        ["报价表生成器", "quote.open", ""],
        ["效果图渲染", "render.studio", ""],
      ),
        _0x36ac67[0x2][0x1]["push"](
          [this["app"]["docks"]["label"]("props"), "layout.toggle.props", ""],
          [this["app"]["docks"]["label"]("tree"), "layout.toggle.tree", ""],
          [this["app"]["docks"]["label"]("materials"), "layout.toggle.materials", ""],
          ["恢复默认布局", "layout.restore", ""],
        ));
      let _0x57d83d = [...this["app"]["host"]["commands"]["values"]()]["filter"](
        (_0x3f922e) => _0x3f922e["rubyMenu"],
      );
      _0x57d83d["length"] &&
        _0x36ac67["splice"](0x5, 0x0, [
          "RBZ扩展",
          _0x57d83d["map"]((_0x5efc84) => [_0x5efc84["label"], _0x5efc84["id"], ""]),
        ]);
      let _0x48061b = document["querySelector"]("#menubar");
      _0x48061b["replaceChildren"]();
      for (let [_0x4b5d75, _0x3df63e] of _0x36ac67) {
        let _0x48e8e2 = c("button", {
          text: _0x4b5d75,
          onclick: () => {
            document["querySelector"](".menu-pop")?.["remove"]();
            let _0x2abc17 = c("div", { class: "menu-pop" });
            _0x2abc17["style"]["left"] = _0x48e8e2["offsetLeft"] + "px";
            for (let [_0x15ebd5, _0x43cdc9, _0x2196de] of _0x3df63e)
              _0x2abc17["append"](
                c(
                  "button",
                  {
                    "data-menu-command": _0x43cdc9,
                    onclick: (_0xecf9e8) => {
                      (_0x2abc17["remove"](),
                        this["runMenuCommand"](_0x43cdc9, _0xecf9e8["ctrlKey"]));
                    },
                  },
                  c("span", { text: _0x15ebd5 }),
                  c("kbd", { text: we(_0x43cdc9, _0x2196de) }),
                ),
              );
            _0x48061b["append"](_0x2abc17);
            let _0x2abbaa = (_0x230e81) => {
              !_0x2abc17["contains"](_0x230e81["target"]) &&
                _0x230e81["target"] !== _0x48e8e2 &&
                (_0x2abc17["remove"](), document["removeEventListener"]("pointerdown", _0x2abbaa));
            };
            document["addEventListener"]("pointerdown", _0x2abbaa);
          },
        });
        _0x48061b["append"](_0x48e8e2);
      }
      _0x48061b["append"](
        c("span", { class: "project-title", id: "project-title", text: "未命名.YJL" }),
      );
    }
    ["runMenuCommand"](_0x4fc93c, _0x3eaf0a) {
      if (_0x4fc93c["startsWith"]("unavailable.")) {
        this["message"](
          "「" + _0x4fc93c["slice"](0xc) + "」尚未开放：相关建模能力还在验证中。",
          !0x1,
        );
        return;
      }
      this["app"]["command"](_0x4fc93c, { freeDirection: _0x3eaf0a });
    }
    ["toolbars"]() {
      let _0x401c2d = document["querySelector"]("#main-toolbar");
      _0x401c2d["replaceChildren"]();
      let _0x5b6d1d = [
        ["选择(Space)", "select", "select", "select"],
        ["铝型材(E)", "profile-library", "profile-library", "profile"],
        ["斜角铝型材", "main.angle-profile", "main.angle-profile", "angle-profile"],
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
        ["脚杯\x20/\x20轮子", "library.FLOOR", "library.FLOOR", ""],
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
      for (let [_0x172764, _0x1bf393, _0x56ac23, _0x14748c] of _0x5b6d1d) {
        let _0x20f623 = c(
          "button",
          {
            "data-icon-key": _0x1bf393,
            "data-command": _0x56ac23 ?? void 0x0,
            "data-tool": _0x14748c,
            "aria-label": _0x172764,
            onclick: (_0x598f38) =>
              _0x56ac23 &&
              this["app"]["command"](_0x56ac23, { freeDirection: _0x598f38["ctrlKey"] }),
          },
          I(_0x1bf393, 0x24),
          c("span", { text: _0x172764 }),
        );
        ((_0x20f623["disabled"] =
          !_0x56ac23 ||
          (_0x56ac23 === "frame.create" && !this["app"]["host"]["commands"]["has"](_0x56ac23))),
          _0x20f623["disabled"] &&
            _0x20f623["setAttribute"](
              "aria-description",
              _0x56ac23 ? "成品功能未加载。" : "此工具尚未实现。",
            ),
          ["library.FASTENERS", "main.panel-contour", "main.panel-slot"]["includes"](_0x1bf393) &&
            xe(_0x20f623, _0x1bf393, { delayMs: 0x226, placement: "bottom" }),
          _0x401c2d["append"](_0x20f623));
      }
      _0x401c2d["append"](c("div", { class: "brand", text: "铝型材工作台" }));
      let _0x54822c = document["querySelector"]("#quick-toolbar");
      _0x54822c["replaceChildren"]();
      let _0x11a576 = [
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
              ["选择\x20Space", null, "select"],
              ["环绕\x20O", null, "navigation.orbit"],
              ["平移\x20H", null, "navigation.pan"],
              ["网格", "grid_step", "grid"],
              ["捕捉", "all_snaps", "snaps"],
              ["全图", "select_objects", "fit"],
            ],
          ],
          [
            "变换",
            [
              ["移动\x20M", null, "move"],
              ["平面旋转\x20Q", null, "rotate"],
              ["绕\x20X\x20轴上下旋转\x20W", null, "rotate.x"],
              ["推拉\x20P", null, "pushpull"],
              ["偏移\x20F", null, "offset"],
              ["缩放\x20S", null, "scale"],
              ["翻转", null, "flip"],
            ],
          ],
          [
            "绘制",
            [
              ["线段\x20L", null, "line"],
              ["圆心弧", null, "arc.center"],
              ["矩形\x20R", null, "rectangle"],
              ["橡皮擦", null, "eraser"],
              ["油漆桶\x20G", null, "paint"],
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
              ["测量\x20T", null, "measure"],
              ["尺寸标注\x20D", null, "dimension.create"],
              ["一键框架标注", null, "dimension.frame"],
              ["一键清除全部标注", null, "dimension.clear-all"],
            ],
          ],
        ],
        _0x573436 = {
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
        _0x3015fe = {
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
      for (let [_0x4d952f, _0x30e212] of _0x11a576) {
        _0x54822c["childElementCount"] &&
          _0x54822c["append"](
            c("span", { class: "separator", role: "separator", "aria-hidden": "true" }),
          );
        for (let [_0x229859, _0x4f9d49, _0x26509b] of _0x30e212)
          if (_0x3015fe[_0x26509b]) {
            let _0x48fe48 = c("div", { class: "tool-tile-family" }),
              _0xfc9a42 = c(
                "button",
                {
                  "aria-label": _0x229859,
                  title: _0x229859,
                  "data-icon-key": _0x26509b,
                  "data-command": _0x26509b,
                  "data-tool": _0x573436[_0x26509b],
                  "data-group": _0x4d952f,
                  onclick: (_0x1e0e62) =>
                    this["app"]["command"](_0x26509b, { freeDirection: _0x1e0e62["ctrlKey"] }),
                },
                I(_0x26509b),
              ),
              _0x310d3 = c("button", {
                "aria-label": _0x229859 + "\x20·\x20更多",
                title: _0x229859 + "子工具",
                class: "tool-family-corner",
                "data-tool-family": _0x26509b,
                "data-icon-key": _0x26509b,
                onclick: (_0x1358e2) => {
                  (_0x1358e2["stopPropagation"](),
                    document["querySelector"](".tool-family-menu")?.["remove"]());
                  let _0x53973f = c("div", { class: "tool-family-menu\x20menu-pop" }),
                    _0x4be7e5 = _0x48fe48["getBoundingClientRect"]();
                  ((_0x53973f["style"]["left"] = _0x4be7e5["left"] + "px"),
                    (_0x53973f["style"]["top"] = _0x4be7e5["bottom"] + 0x2 + "px"));
                  for (let [_0x165e8a, _0x442bc2] of _0x3015fe[_0x26509b])
                    _0x53973f["append"](
                      c(
                        "button",
                        {
                          "aria-label": _0x165e8a,
                          "data-icon-key": _0x442bc2,
                          "data-command": _0x442bc2,
                          "data-subtool": _0x442bc2,
                          onclick: () => {
                            (_0x53973f["remove"](), this["app"]["command"](_0x442bc2));
                          },
                        },
                        I(_0x442bc2),
                        c("span", { text: _0x165e8a }),
                      ),
                    );
                  document["body"]["append"](_0x53973f);
                  let _0x47de8c = (_0x39e392) => {
                    !_0x53973f["contains"](_0x39e392["target"]) &&
                      _0x39e392["target"] !== _0x310d3 &&
                      (_0x53973f["remove"](),
                      document["removeEventListener"]("pointerdown", _0x47de8c));
                  };
                  document["addEventListener"]("pointerdown", _0x47de8c);
                },
              });
            (_0x48fe48["append"](_0xfc9a42, _0x310d3), _0x54822c["append"](_0x48fe48));
          } else {
            let _0x22eeb6 = c(
              "button",
              {
                "aria-label": _0x229859,
                title: _0x229859,
                "data-icon-key": _0x26509b,
                "data-command": _0x26509b,
                "data-tool": _0x573436[_0x26509b],
                "data-group": _0x4d952f,
                onclick: (_0x58ac04) =>
                  this["app"]["command"](_0x26509b, { freeDirection: _0x58ac04["ctrlKey"] }),
              },
              I(_0x26509b),
            );
            _0x54822c["append"](_0x22eeb6);
          }
      }
      _0x54822c["append"](
        c("span", { class: "separator", role: "separator", "aria-hidden": "true" }),
      );
      for (let [_0x5234f9, _0x1099ae, _0x1dcddb] of [
        ["单位\x20(mm)", "units", "units"],
        ["组件库", "component-library", "component-library"],
        ["项目组件", "component.project", "component.project"],
        ["添加零件", "entry.add-part", "component-library"],
        ["成品参数更改", "frame.edit", "frame.edit"],
        ["插件管理", "plugins", "plugins"],
        ["设置\x20/\x20背景", "display.settings", "display.settings"],
      ])
        _0x54822c["append"](
          c(
            "button",
            {
              "aria-label": _0x5234f9,
              title: _0x5234f9,
              "data-icon-key": _0x1099ae,
              "data-command": _0x1dcddb,
              "data-group": "工作台",
              onclick: (_0x30de9f) =>
                this["app"]["command"](_0x1dcddb, { freeDirection: _0x30de9f["ctrlKey"] }),
            },
            I(_0x1099ae),
          ),
        );
    }
  };
export {
  $e as a,
  _e as b,
  te as c,
  V as d,
  se as e,
  Le as f,
  Te as g,
  Ae as h,
  Ne as i,
  Be as j,
  _ as k,
  xe as l,
  c as m,
  Qe as n,
  Se as o,
};
