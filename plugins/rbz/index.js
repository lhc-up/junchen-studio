import { a as _0x156bc3 } from "../../dist/chunks/chunk-T7GLXWM6.js";
import { Wb as _0x2604c8 } from "../../dist/chunks/chunk-WOMNMX6Q.js";
import "../../dist/chunks/chunk-EFCIVH6J.js";
import "../../dist/chunks/chunk-GISH4TRA.js";
import { e as _0x1d9ebf } from "../../dist/chunks/chunk-FDZ32DBG.js";
import { b as _0x50026d, e as _0x1b5cf2 } from "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
import { unzipSync as _0x54178b, strFromU8 as _0x4707da } from "fflate";
var T = 0x50 * 0x400 * 0x400,
  k = 0x96 * 0x400 * 0x400,
  B = 0x7d0,
  j = Object["freeze"]([
    {
      id: "sketchup-model",
      label: "Sketchup.active_model\x20/\x20Model",
      status: "subset",
      reason: "真实模型/selection快照；operation回传一次文档事务。不提供原生B-rep。",
      pattern: /\bSketchup\s*\.\s*(active_model|active_model=)|Sketchup::Model/,
    },
    {
      id: "sketchup-entities",
      label: "Sketchup::Entities\x20/\x20Selection",
      status: "partial",
      reason: "可映射到工程实体和选择集，原生拓扑\x20API\x20仍未覆盖。",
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
      label: "require\x20\x27sketchup.rb\x27",
      status: "supported",
      reason: "由隔离工作进程提供兼容入口。",
      pattern: /require\s*['"]sketchup\.rb['"]/,
    },
    {
      id: "native-extension",
      label: "原生扩展",
      status: "rejected",
      reason: "依赖\x20SketchUp\x20专用\x20DLL\x20或\x20Ruby\x20原生扩展，不能在隔离层加载。",
      pattern: /\.(dll|so|dylib|bundle|node|rbe)\b/i,
    },
  ]);
function C(_0x25b48b) {
  return (
    typeof _0x25b48b == "string" &&
    _0x25b48b["length"] > 0x0 &&
    _0x25b48b["length"] < 0x104 &&
    !_0x25b48b["includes"]("..") &&
    !_0x25b48b["includes"](":") &&
    !_0x25b48b["includes"]("\x5c") &&
    !_0x25b48b["startsWith"]("/") &&
    !/^[a-z]:/i["test"](_0x25b48b)
  );
}
function _(_0x1351b9) {
  let _0x2e40d6 = _0x1351b9 instanceof Uint8Array ? _0x1351b9 : new Uint8Array(_0x1351b9);
  if (!_0x2e40d6["length"] || _0x2e40d6["byteLength"] > T)
    throw Error("RBZ\x20文件为空或超过\x2080\x20MB");
  let _0x4a5cd2,
    _0x3f86a9 = 0x0,
    _0x4d3fa3 = 0x0;
  try {
    _0x4a5cd2 = _0x54178b(_0x2e40d6, {
      filter: (_0x23825a) => {
        if (
          ((_0x3f86a9 += _0x23825a["originalSize"]),
          _0x4d3fa3++,
          _0x4d3fa3 > B || _0x3f86a9 > k || !C(_0x23825a["name"]))
        )
          throw Error("不安全路径、文件过多或解压尺寸超限");
        return !0x0;
      },
    });
  } catch (_0x3ee6e3) {
    throw Error("RBZ\x20解包失败：" + _0x3ee6e3["message"]);
  }
  let _0x3f7f24 = {},
    _0x20798b = 0x0,
    _0x4d3f9f = [];
  for (let [_0x12b371, _0x3c4ec6] of Object["entries"](_0x4a5cd2)) {
    let _0x3e59bf = _0x3c4ec6["byteLength"];
    if (
      ((_0x20798b += _0x3e59bf),
      Object["keys"](_0x3f7f24)["length"] >= B || _0x20798b > k || !C(_0x12b371))
    ) {
      _0x4d3f9f["push"](_0x12b371);
      continue;
    }
    _0x3f7f24[_0x12b371] = new Uint8Array(_0x3c4ec6);
  }
  if (_0x4d3f9f["length"]) throw Error("RBZ\x20包含不安全路径、文件过多或解压后超过\x20150\x20MB");
  return _0x3f7f24;
}
function M(_0x3c9f39) {
  if (!_0x3c9f39 || _0x3c9f39["byteLength"] > 0x5 * 0x400 * 0x400) return null;
  try {
    return _0x4707da(_0x3c9f39);
  } catch {
    return null;
  }
}
function y(_0x36c381) {
  return [...new Set(_0x36c381)];
}
function S(_0x2e3902) {
  let _0x5254cd = _(_0x2e3902),
    _0x1fcfe1 = Object["keys"](_0x5254cd)["sort"](),
    _0x2e5b88 = Object["fromEntries"](
      _0x1fcfe1["filter"]((_0x1598e5) => /\.(rb|rbs)$/i["test"](_0x1598e5))
        ["map"]((_0x1e3c7f) => [_0x1e3c7f, M(_0x5254cd[_0x1e3c7f])])
        ["filter"](([, _0x204c72]) => _0x204c72 !== null),
    ),
    _0xe9870c = Object["values"](_0x2e5b88)["join"]("\x0a"),
    _0x1e3dab = _0x1fcfe1["filter"](
      (_0xed17dc) => !_0xed17dc["includes"]("/") && /\.rb$/i["test"](_0xed17dc),
    ),
    _0x49b27e =
      _0x1e3dab["find"]((_0x3c89c6) => /^plugin\.rb$/i["test"](_0x3c89c6)) ||
      (_0x1e3dab["length"] === 0x1 ? _0x1e3dab[0x0] : null),
    _0x5a7e3b = _0x1fcfe1["filter"]((_0x10183a) =>
      /\.(dll|so|dylib|bundle|node|rbe)$/i["test"](_0x10183a),
    ),
    _0x3ee195 = y(
      [..._0xe9870c["matchAll"](/(?:require|load)\s*\(?\s*['"]([^'"]+)['"]/g)]["map"](
        (_0x3b773c) => _0x3b773c[0x1],
      ),
    ),
    _0x187b06 = [],
    _0x144c94 =
      /\bSketchupExtension\b|require\s*['"]extensions(?:\.rb)?['"]|Sketchup\s*\.\s*register_extension/[
        "test"
      ](_0xe9870c),
    _0x286522 = j["map"]((_0x227f88) => {
      let _0x46f4e8 =
        _0x227f88["pattern"]["test"](_0xe9870c) ||
        (_0x227f88["id"] === "native-extension" && _0x5a7e3b["length"] > 0x0);
      return (
        _0x46f4e8 && _0x187b06["push"](_0x227f88["id"]),
        { ..._0x227f88, matched: _0x46f4e8 }
      );
    })["filter"]((_0x4d4c44) => _0x4d4c44["matched"]),
    _0x456e52 = y(
      [..._0xe9870c["matchAll"](/\b(?:Sketchup|UI|Geom)::?[A-Za-z0-9_:]*/g)]["map"](
        (_0x57e417) => _0x57e417[0x0],
      ),
    )["filter"](
      (_0x10b619) => !_0x286522["some"]((_0x50e1e6) => _0x50e1e6["pattern"]["test"](_0x10b619)),
    );
  return {
    format: "rbz-inspection",
    version: 0x1,
    fileCount: _0x1fcfe1["length"],
    files: _0x1fcfe1,
    sourceFiles: _0x2e5b88,
    entry: _0x49b27e || null,
    requires: _0x3ee195,
    nativeExtensions: _0x5a7e3b,
    apiCalls: y(_0x187b06),
    unknownSketchup: _0x456e52,
    coverage: _0x286522,
    canRun: !!_0x49b27e && _0x5a7e3b["length"] === 0x0 && !_0x144c94,
    status: _0x5a7e3b["length"]
      ? "rejected-native-extension"
      : _0x144c94
        ? "unsupported-extension-registration"
        : _0x49b27e
          ? "ruby-subset-needs-runtime-validation"
          : "missing-unambiguous-root-loader",
  };
}
import * as _0xa08668 from "three";
function z(_0x270d2f, _0x5ba002, _0x4ac549 = "RBZ\x20插件命令") {
  if (!Array["isArray"](_0x5ba002) || _0x5ba002["length"] > 0x2710)
    throw Error("RBZ\x20编辑数量无效");
  _0x5ba002["length"] &&
    _0x270d2f["transact"](_0x4ac549, (_0x20d978) => {
      for (let _0x5879dc of _0x5ba002)
        if (_0x5879dc["type"] === "line") {
          if (
            ![_0x5879dc["a"], _0x5879dc["b"]]["every"](
              (_0x47afd7) =>
                Array["isArray"](_0x47afd7) &&
                _0x47afd7["length"] === 0x3 &&
                _0x47afd7["every"](Number["isFinite"]),
            )
          )
            throw Error("RBZ线段坐标无效");
          let _0x37b076 = new _0xa08668["Vector3"](..._0x5879dc["a"])["multiplyScalar"](25.4),
            _0x383120 = new _0xa08668["Vector3"](..._0x5879dc["b"])["multiplyScalar"](25.4);
          _0x20d978["entities"]["push"](
            _0x2604c8("line", {
              id: _0x5879dc["id"],
              name: "RBZ线段",
              position: _0x37b076["toArray"](),
              end: _0x383120["sub"](_0x37b076)["toArray"](),
            }),
          );
        } else {
          if (_0x5879dc["type"] === "transform") {
            if (
              !Array["isArray"](_0x5879dc["matrix"]) ||
              _0x5879dc["matrix"]["length"] !== 0x10 ||
              !_0x5879dc["matrix"]["every"](Number["isFinite"]) ||
              _0x5879dc["matrix"][0x3] !== 0x0 ||
              _0x5879dc["matrix"][0x7] !== 0x0 ||
              _0x5879dc["matrix"][0xb] !== 0x0 ||
              _0x5879dc["matrix"][0xf] !== 0x1
            )
              throw Error("RBZ变换矩阵无效");
            let _0x4dff4f = new _0xa08668["Matrix4"]()["fromArray"](_0x5879dc["matrix"]),
              _0x558bc1 = new _0xa08668["Vector3"](),
              _0x3646a7 = new _0xa08668["Quaternion"](),
              _0xa5a337 = new _0xa08668["Vector3"]();
            _0x4dff4f["decompose"](_0x558bc1, _0x3646a7, _0xa5a337);
            let _0x37d46c = new _0xa08668["Matrix4"]()["compose"](_0x558bc1, _0x3646a7, _0xa5a337);
            if (
              _0xa5a337["distanceTo"](new _0xa08668["Vector3"](0x1, 0x1, 0x1)) > 0.000001 ||
              _0x4dff4f["elements"]["some"](
                (_0x285573, _0x42ec94) =>
                  Math["abs"](_0x285573 - _0x37d46c["elements"][_0x42ec94]) > 0.000001,
              )
            )
              throw Error("RBZ仅支持刚体平移和旋转");
            _0x558bc1["multiplyScalar"](25.4);
            for (let _0x3f4d66 of _0x5879dc["ids"]) {
              let _0x1d4ee0 = _0x20d978["entities"]["find"](
                (_0x3dd259) => _0x3dd259["id"] === _0x3f4d66,
              );
              if (!_0x1d4ee0 || _0x1d4ee0["locked"]) throw Error("RBZ目标已失效或锁定");
              let _0x3c677f = _0x1d9ebf(_0x1d4ee0, _0x3646a7);
              ((_0x3c677f["position"] = new _0xa08668["Vector3"](..._0x3c677f["position"])
                ["add"](_0x558bc1)
                ["toArray"]()),
                Object["assign"](_0x1d4ee0, _0x3c677f));
            }
          } else {
            if (_0x5879dc["type"] === "material-register") {
              let _0x293288 = _0x1b5cf2(_0x5879dc["material"]);
              _0x20d978["materials"][_0x293288["id"]] = _0x293288;
            } else {
              if (_0x5879dc["type"] === "material") {
                let _0x53c294 = _0x20d978["entities"]["find"](
                  (_0x156d79) => _0x156d79["id"] === _0x5879dc["id"],
                );
                if (!_0x53c294 || _0x53c294["locked"]) throw Error("RBZ材质目标已失效或锁定");
                if (_0x5879dc["material"] === null) {
                  delete _0x53c294["materialId"];
                  continue;
                }
                let _0x44dbd7 = _0x5879dc["material"];
                if (!_0x20d978["materials"][_0x44dbd7] && !_0x50026d[_0x44dbd7]) {
                  let _0x294914 =
                    {
                      red: "#ff0000",
                      green: "#008000",
                      blue: "#0000ff",
                      white: "#ffffff",
                      black: "#000000",
                      yellow: "#ffff00",
                    }[String(_0x44dbd7)["toLowerCase"]()] || _0x44dbd7;
                  if (!/^#[a-f\d]{6}$/i["test"](_0x294914))
                    throw Error("RBZ不支持该材质：" + _0x44dbd7);
                  ((_0x44dbd7 = "rbz-" + _0x294914["slice"](0x1)["toLowerCase"]()),
                    (_0x20d978["materials"][_0x44dbd7] = _0x1b5cf2({
                      id: _0x44dbd7,
                      name: String(_0x5879dc["material"]),
                      color: _0x294914,
                    })));
                }
                _0x53c294["materialId"] = _0x44dbd7;
              } else throw Error("未支持的RBZ编辑：" + _0x5879dc["type"]);
            }
          }
        }
    });
}
async function L(_0x18157d, _0x15bf20, _0x32d15d) {
  if (!_0x15bf20["canRun"] || !window["desktop"]?.["loadRbz"])
    throw Error("此包不能加载到当前Ruby适配子集");
  let _0x5be29a = await window["desktop"]["loadRbz"]({
      entry: _0x15bf20["entry"],
      files: _0x15bf20["sourceFiles"],
      state: _0x18157d["document"]["read"](),
      selection: _0x18157d["document"]["selection"](),
    }),
    _0x1afa4b = [],
    _0x241999 = _0x5be29a["sessionId"];
  _0x32d15d["set"](_0x241999, _0x1afa4b);
  try {
    for (let _0xc91205 of _0x5be29a["events"] || []) {
      if (
        (_0xc91205["type"] === "message" &&
          _0x18157d["ui"]["message"](_0xc91205["payload"]["text"]),
        _0xc91205["type"] !== "command")
      )
        continue;
      let _0x1ddcc8 = _0xc91205["payload"],
        _0x4a2f5 = "rbz." + _0x241999 + "." + _0x1ddcc8["id"];
      _0x1afa4b["push"](
        _0x18157d["registerCommand"]({
          id: _0x4a2f5,
          label: _0x1ddcc8["name"],
          rubyMenu: _0x1ddcc8["menu"],
          execute: async () => {
            _0x18157d["tools"]["activate"]("select");
            let _0x486993 = _0x18157d["document"]["read"](),
              _0x29c241 = _0x18157d["document"]["selection"](),
              _0x2f4226 = JSON["stringify"](_0x486993),
              _0x4cdae5 = await window["desktop"]["commandRbz"]({
                sessionId: _0x241999,
                command: _0x1ddcc8["id"],
                state: _0x486993,
                selection: _0x29c241,
              });
            if (_0x4cdae5["status"] !== "executed")
              throw Error(_0x4cdae5["error"] || "RBZ命令失败");
            if (JSON["stringify"](_0x18157d["document"]["read"]()) !== _0x2f4226)
              throw Error("命令执行期间工程已更改，请重新执行");
            z(_0x18157d["document"], _0x4cdae5["operations"], "RBZ\x20·\x20" + _0x1ddcc8["name"]);
            for (let _0x321fb4 of _0x4cdae5["events"] || [])
              _0x321fb4["type"] === "message" &&
                _0x18157d["ui"]["message"](_0x321fb4["payload"]["text"]);
          },
        }),
      );
    }
    return (
      _0x18157d["ui"]["refresh"](),
      { sessionId: _0x241999, commands: [..._0x1afa4b]["length"] }
    );
  } catch (_0x3847c5) {
    for (let _0x2168ac of _0x1afa4b) _0x2168ac();
    throw (
      _0x32d15d["delete"](_0x241999),
      await window["desktop"]["closeRbz"](_0x241999),
      _0x3847c5
    );
  }
}
function g(_0x1bd207, _0x214b79, _0xcb11d5 = !0x1) {
  let _0x5699a2 = document["createElement"]("button");
  return (
    (_0x5699a2["textContent"] = _0x1bd207),
    _0xcb11d5 && (_0x5699a2["className"] = "primary"),
    (_0x5699a2["onclick"] = _0x214b79),
    _0x5699a2
  );
}
function N(_0x49b70b, _0x103b7b, _0x216ad1) {
  let _0xb0fe = document["createElement"]("dialog");
  _0xb0fe["style"]["width"] = "780px";
  let _0x26b874 = document["createElement"]("header");
  _0x26b874["textContent"] =
    "RBZ\x20兼容检查\x20·\x20" + (_0x103b7b["entry"] || "没有\x20plugin.rb");
  let _0x480827 = document["createElement"]("div");
  _0x480827["className"] = "dialog-content";
  let _0x25bb3b = document["createElement"]("p");
  if (
    ((_0x25bb3b["textContent"] =
      "文件\x20" +
      _0x103b7b["fileCount"] +
      "\x20个\x20·\x20Ruby\x20源文件\x20" +
      Object["keys"](_0x103b7b["sourceFiles"])["length"] +
      "\x20个\x20·\x20" +
      _0x103b7b["status"]),
    _0x480827["append"](_0x25bb3b),
    _0x103b7b["nativeExtensions"]["length"])
  ) {
    let _0x194dcf = document["createElement"]("p");
    ((_0x194dcf["className"] = "rbz-warning"),
      (_0x194dcf["textContent"] =
        "拒绝加载原生扩展：" + _0x103b7b["nativeExtensions"]["join"](",\x20")),
      _0x480827["append"](_0x194dcf));
  }
  let _0xbcdf5f = document["createElement"]("table"),
    _0x1a99af = _0xbcdf5f["createTHead"]()["insertRow"]();
  for (let _0xa18481 of ["API\x20/\x20能力", "状态", "说明"]) {
    let _0xde939b = document["createElement"]("th");
    ((_0xde939b["textContent"] = _0xa18481), _0x1a99af["append"](_0xde939b));
  }
  for (let _0x20789a of _0x103b7b["coverage"]) {
    let _0x29fb77 = _0xbcdf5f["insertRow"]();
    for (let _0xbf1ad7 of [_0x20789a["label"], _0x20789a["status"], _0x20789a["reason"]]) {
      let _0xb27c36 = _0x29fb77["insertCell"]();
      _0xb27c36["textContent"] = _0xbf1ad7;
    }
  }
  if (_0x103b7b["unknownSketchup"]["length"]) {
    let _0x13e48d = _0xbcdf5f["insertRow"]();
    ((_0x13e48d["insertCell"]()["textContent"] = "未覆盖调用"),
      (_0x13e48d["insertCell"]()["textContent"] = "partial"),
      (_0x13e48d["insertCell"]()["textContent"] = _0x103b7b["unknownSketchup"]["join"](",\x20")));
  }
  _0x480827["append"](_0xbcdf5f);
  let _0x2ff018 = document["createElement"]("p");
  ((_0x2ff018["className"] = "muted"), _0x480827["append"](_0x2ff018));
  let _0x3f105e = document["createElement"]("div");
  ((_0x3f105e["className"] = "dialog-buttons"),
    _0x3f105e["append"](
      g("导出检查报告", () =>
        _0x49b70b["files"]["exportText"](
          "rbz-inspection.json",
          JSON["stringify"](_0x103b7b, null, 0x2),
          "application/json",
        ),
      ),
    ));
  let _0x59c719 = document["createElement"]("p");
  ((_0x59c719["className"] = "muted"),
    (_0x59c719["textContent"] =
      "仅加载可信的纯Ruby插件：工作进程可访问本机文件，不是权限沙箱。支持菜单、真实选择、刚体变换、线段与简单材质；不支持原生扩展或完整SketchUp拓扑API。"),
    _0x480827["append"](_0x59c719),
    _0x3f105e["append"](
      g(
        "加载可信\x20RBZ\x20菜单",
        async () => {
          if (!_0x103b7b["canRun"] || !_0x103b7b["entry"]) {
            _0x2ff018["textContent"] =
              "当前\x20RBZ\x20不能进入隔离运行：存在原生扩展、未覆盖调用或没有入口。";
            return;
          }
          if (!window["desktop"]?.["runRbz"]) {
            _0x2ff018["textContent"] = "浏览器预览没有桌面\x20Ruby\x20工作进程。";
            return;
          }
          _0x2ff018["textContent"] = "正在启动隔离\x20Ruby\x20工作进程…";
          try {
            let _0x14ed3e = await L(_0x49b70b, _0x103b7b, _0x216ad1);
            _0x2ff018["textContent"] =
              "已注册\x20" +
              _0x14ed3e["commands"] +
              "\x20个真实菜单命令；关闭此窗口后可从上方“RBZ扩展”执行。";
          } catch (_0x338b34) {
            _0x2ff018["textContent"] = "隔离运行失败：" + _0x338b34["message"];
          }
        },
        !0x0,
      ),
    ),
    _0x3f105e["append"](g("关闭", () => _0xb0fe["close"]())),
    _0xb0fe["append"](_0x26b874, _0x480827, _0x3f105e),
    _0xb0fe["addEventListener"]("keydown", (_0x22eee8) => {
      _0x22eee8["key"] === "Escape" &&
        (_0x22eee8["preventDefault"](), _0x22eee8["stopPropagation"](), _0xb0fe["requestClose"]());
    }));
  let _0x1e9672 = () => {};
  ((_0xb0fe["onclose"] = () => {
    (_0x1e9672(), _0xb0fe["remove"]());
  }),
    document["body"]["append"](_0xb0fe),
    _0xb0fe["show"](),
    (_0x1e9672 = _0x156bc3(_0xb0fe, _0x26b874)));
}
function G(_0x3c49f2) {
  let _0x18383a = new Map();
  return (
    _0x3c49f2["registerCommand"]({
      id: "rbz.unload",
      label: "卸载本次加载的RBZ",
      execute: async () => {
        for (let [_0x3b041a, _0x44e86] of _0x18383a) {
          for (let _0x9f0fa1 of _0x44e86) _0x9f0fa1();
          await window["desktop"]["closeRbz"](_0x3b041a);
        }
        (_0x18383a["clear"](),
          _0x3c49f2["ui"]["refresh"](),
          _0x3c49f2["ui"]["message"]("RBZ菜单和工作进程已卸载"));
      },
    }),
    _0x3c49f2["registerCommand"]({
      id: "rbz.inspect",
      label: "RBZ\x20兼容检查",
      execute: () => {
        let _0x302ca5 = document["createElement"]("input");
        ((_0x302ca5["type"] = "file"),
          (_0x302ca5["accept"] = ".rbz,.zip,application/zip"),
          (_0x302ca5["onchange"] = async () => {
            let _0x34eda0 = _0x302ca5["files"]?.[0x0];
            if (_0x34eda0)
              try {
                N(_0x3c49f2, S(new Uint8Array(await _0x34eda0["arrayBuffer"]())), _0x18383a);
              } catch (_0x1c713b) {
                _0x3c49f2["ui"]["message"](_0x1c713b["message"], !0x0);
              }
          }),
          _0x302ca5["click"]());
      },
    }),
    _0x3c49f2["registerContextAction"]({ id: "rbz.inspect", label: "RBZ\x20兼容检查" }),
    () => {
      for (let [_0x1eb046, _0x505187] of _0x18383a) {
        for (let _0x11065c of _0x505187) _0x11065c();
        window["desktop"]?.["closeRbz"](_0x1eb046)["catch"](console["error"]);
      }
      _0x18383a["clear"]();
    }
  );
}
export { G as activate, L as installRbz };
