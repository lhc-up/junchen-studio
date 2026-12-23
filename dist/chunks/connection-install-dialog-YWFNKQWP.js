import { b as _0x5986ab, c as _0x52a378 } from "./chunk-44RV3UFN.js";
import "./chunk-SKAYZLZD.js";
import "./chunk-G27R63UJ.js";
import "./chunk-MDXOG4FA.js";
import "./chunk-225QGUR3.js";
import "./chunk-7IOVTHGN.js";
import "./chunk-T6ASGOGU.js";
import "./chunk-U5YWWNPE.js";
import "./chunk-XYOAIZ5Y.js";
import { m as _0x3dc19f } from "./chunk-XMH4N5LU.js";
import "./chunk-EI7TSDDX.js";
import "./chunk-T7GLXWM6.js";
import "./chunk-WOMNMX6Q.js";
import "./chunk-EFCIVH6J.js";
import "./chunk-GISH4TRA.js";
import "./chunk-FDZ32DBG.js";
import "./chunk-KMEMMADF.js";
import "./chunk-IKMDM3HU.js";
var se = (_0x1516f1) =>
    _0x1516f1 === "angle-bracket"
      ? "角度角码（30°/60°/120°）·\x20一键装配"
      : _0x1516f1 === "slot-angle"
        ? "内置角槽\x20·\x20一键参考装配"
        : _0x1516f1 === "flat-plate"
          ? "外置连接板\x20·\x20一键参考装配"
          : _0x1516f1 === "corner-bracket"
            ? "角码连接件\x20·\x20一键参考装配"
            : _0x1516f1 === "slider-connector"
              ? "滑块连接件\x20·\x20参考装配"
              : _0x1516f1 === "internal-anchor"
                ? "卯式连接件\x20·\x20内置锚栓"
                : _0x1516f1 === "mixed"
                  ? "混合连接\x20·\x20沉孔＋弹性扣件"
                  : "沉孔＋攻丝标注",
  re = (_0x4151d0) =>
    _0x4151d0["kind"] === "angle-bracket"
      ? "将安装\x20" +
        _0x4151d0["installable"]["length"] +
        "\x20套角度角码\x20·\x20已安装\x20" +
        (_0x4151d0["existing"]?.["length"] || 0x0) +
        "\x20套\x20·\x20跳过\x20" +
        _0x4151d0["skipped"]["length"] +
        "\x20处"
      : _0x4151d0["kind"] === "corner-bracket"
        ? "将安装\x20" +
          _0x4151d0["installable"]["length"] +
          "\x20套\x20·\x20保留\x20" +
          (_0x4151d0["existing"]?.["length"] || 0x0) +
          "\x20套\x20·\x20移除内侧\x20" +
          (_0x4151d0["removeRecordIds"]?.["length"] || 0x0) +
          "\x20套\x20·\x20跳过\x20" +
          _0x4151d0["skipped"]["length"] +
          "\x20处"
        : ["slot-angle", "flat-plate"]["includes"](_0x4151d0["kind"])
          ? "将安装\x20" +
            _0x4151d0["installable"]["length"] +
            "\x20套\x20·\x20已安装\x20" +
            (_0x4151d0["existing"]?.["length"] || 0x0) +
            "\x20套" +
            (_0x4151d0["kind"] === "flat-plate" && _0x4151d0["removeRecordIds"]?.["length"]
              ? "\x20·\x20将替换\x20" + _0x4151d0["removeRecordIds"]["length"] + "\x20套旧平板"
              : "") +
            "\x20·\x20跳过\x20" +
            _0x4151d0["skipped"]["length"] +
            "\x20处"
          : _0x4151d0["kind"] === "slider-connector"
            ? "将安装\x20" +
              _0x4151d0["installable"]["length"] * 0x2 +
              "\x20套\x20·\x20已安装\x20" +
              (_0x4151d0["existing"]?.["length"] * 0x2 || 0x0) +
              "\x20套\x20·\x20跳过\x20" +
              _0x4151d0["skipped"]["length"] +
              "\x20处"
            : "将安装\x20" +
              _0x4151d0["installable"]["length"] +
              "\x20处\x20·\x20已安装\x20" +
              (_0x4151d0["existing"]?.["length"] || 0x0) +
              "\x20处\x20·\x20跳过\x20" +
              _0x4151d0["skipped"]["length"] +
              "\x20处",
  U = (_0x5dfd82) =>
    ({ installable: "可安装", "needs-review": "待核实", blocked: "不可安装" })[_0x5dfd82] ||
    _0x5dfd82,
  _ = (_0x2e4dee) =>
    ({ passed: "通过", pending: "待核实", blocked: "受阻" })[_0x2e4dee] || _0x2e4dee,
  oe = (_0x46ac8b) =>
    ({
      "jlcfa-process": "嘉立创\x20FA\x20工艺参数（可编辑初值）",
      "嘉立创FA工艺参数\x20·\x20可编辑初值": "嘉立创\x20FA\x20工艺参数（可编辑初值）",
      "user-specification": "用户编辑值",
    })[_0x46ac8b] || "来源待核实",
  Y = (_0x57da9d) => {
    let _0x1dae9d = new Map();
    for (let _0x3ec2ef of _0x57da9d) {
      let _0x3001cc = _0x3ec2ef["reason"] || String(_0x3ec2ef);
      _0x1dae9d["set"](_0x3001cc, (_0x1dae9d["get"](_0x3001cc) || 0x0) + 0x1);
    }
    let _0x18987c = _0x3dc19f("ul");
    for (let [_0x3975bb, _0x1de02c] of _0x1dae9d)
      _0x18987c["append"](
        _0x3dc19f("li", {
          text: _0x1de02c > 0x1 ? _0x3975bb + "（" + _0x1de02c + "\x20处）" : _0x3975bb,
        }),
      );
    return _0x18987c;
  },
  ee = (_0x172429, _0x131fbf, _0x4a0ca9 = "未打孔\x20/\x20跳过节点") => {
    if (!_0x131fbf?.["length"]) return null;
    let _0x2935d1 = (_0x57b5ba) => {
        let _0x4215d8 = _0x172429["doc"]["state"]["entities"]["find"](
          (_0x2c5879) => _0x2c5879["id"] === _0x57b5ba,
        );
        return _0x4215d8?.["partNumber"] || _0x4215d8?.["name"] || null;
      },
      _0x42864a = _0x3dc19f("div", {
        style: "display:flex;flex-direction:column;gap:6px;margin-top:6px;",
      });
    for (let _0x165fb8 of _0x131fbf) {
      let _0x1cb67b = [_0x165fb8["srcId"], _0x165fb8["dstId"]]["filter"](
          (_0x82d944, _0x507a4c, _0x1a1cdd) =>
            _0x82d944 &&
            _0x1a1cdd["indexOf"](_0x82d944) === _0x507a4c &&
            _0x172429["doc"]["state"]["entities"]["some"](
              (_0x40d2a1) => _0x40d2a1["id"] === _0x82d944,
            ),
        ),
        _0x57269b = _0x1cb67b["map"](_0x2935d1)["filter"](Boolean),
        _0x204609 = _0x57269b["length"] ? _0x57269b["join"]("\x20→\x20") : "未定位节点",
        _0x104b42 = _0x165fb8["reason"] || String(_0x165fb8),
        _0x1105d7 = () => {
          _0x1cb67b["length"] &&
            (_0x172429["doc"]["select"](_0x1cb67b),
            _0x172429["viewport"]?.["fit"]?.(!0x0),
            _0x172429["ui"]["message"]("已选中并定位未打孔型材：" + _0x204609));
        },
        _0x395a97 = _0x3dc19f(
          "div",
          {
            style:
              "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px\x208px;border:1px\x20solid\x20#fecaca;border-radius:6px;background:#fef2f2;font-size:12px;" +
              (_0x1cb67b["length"] ? "cursor:pointer;" : ""),
            onclick: _0x1cb67b["length"] ? _0x1105d7 : void 0x0,
          },
          _0x3dc19f(
            "div",
            { style: "min-width:0;" },
            _0x3dc19f("strong", { text: _0x204609, style: "color:#991b1b;" }),
            _0x3dc19f("span", { text: "：" + _0x104b42, style: "color:#7f1d1d;" }),
          ),
          ...(_0x1cb67b["length"]
            ? [
                _0x3dc19f("button", {
                  type: "button",
                  text: "定位选中",
                  style:
                    "flex-shrink:0;font-size:11px;padding:3px\x208px;border-radius:5px;border:1px\x20solid\x20#dc2626;background:#fff;color:#dc2626;cursor:pointer;",
                  onclick: (_0x525b10) => {
                    (_0x525b10["stopPropagation"](), _0x1105d7());
                  },
                }),
              ]
            : []),
        );
      _0x42864a["append"](_0x395a97);
    }
    return _0x3dc19f(
      "details",
      {
        open: !0x0,
        style:
          "margin:8px\x200;padding:8px\x2010px;border:1px\x20solid\x20#fca5a5;border-radius:8px;background:#fff5f5;",
      },
      _0x3dc19f("summary", {
        text:
          "⚠\x20" +
          _0x4a0ca9 +
          "（" +
          _0x131fbf["length"] +
          "\x20处\x20·\x20点击条目可在\x203D\x20中选中并定位该型材）",
        style: "font-weight:600;color:#b91c1c;cursor:pointer;",
      }),
      _0x42864a,
    );
  };
async function ie(
  _0x2b4e0e,
  _0xbe98ca,
  { selectionIds: _0x510e29 = [..._0x2b4e0e["doc"]["selection"]] } = {},
) {
  if (
    ![
      "internal-anchor",
      "counterbore-tap",
      "mixed",
      "slider-connector",
      "corner-bracket",
      "angle-bracket",
      "slot-angle",
      "flat-plate",
    ]["includes"](_0xbe98ca)
  )
    throw Error("未知连接方式");
  let _0x4ba1ef = [..._0x510e29],
    _0x2127d0 = _0x3dc19f("div", { class: "help" }),
    _0x3eccbe = _0x3dc19f("p", { role: "status", text: "正在读取当前选择与真实目录…" }),
    _0x8aa3f2 = _0x3dc19f("form"),
    _0x28f0ab = _0x3dc19f("div");
  _0x2127d0["append"](
    _0x3dc19f("p", {
      text:
        _0xbe98ca === "slot-angle"
          ? "内置角槽两臂进入真实槽；每个有效内角一套，不加工型材。"
          : _0xbe98ca === "flat-plate"
            ? "在共同外侧面安装平板；L、T、十字按所选节点和有限槽线自动核对。"
            : _0xbe98ca === "mixed"
              ? "仅规划当前选中型材组成的三向节点；请先框选至少三根型材。"
              : _0xbe98ca === "corner-bracket"
                ? "每个有效侧位安装\x201\x20套角码；内侧是否安装可选择。不生成钻孔或攻丝，4040A\x20须实物核对槽型。"
                : _0xbe98ca === "slider-connector"
                  ? "每连接端\x202\x20套；模型仅供参考，以实际发货型材和配件为准。"
                  : "仅检查当前选中型材之间的接头；请先框选至少两根型材。",
    }),
    _0x3eccbe,
    _0x8aa3f2,
    _0x28f0ab,
  );
  let _0x3890fd =
    _0xbe98ca === "corner-bracket"
      ? _0x3dc19f(
          "select",
          { "aria-label": "角码内侧安装选项" },
          _0x3dc19f("option", { value: "yes", text: "内侧也安装" }),
          _0x3dc19f("option", { value: "no", text: "内侧不安装" }),
        )
      : null;
  _0x3890fd &&
    _0x8aa3f2["append"](_0x3dc19f("label", {}, _0x3dc19f("span", { text: "角码内侧" }), _0x3890fd));
  let _0x439c76 =
    _0xbe98ca === "flat-plate"
      ? _0x3dc19f(
          "select",
          { "aria-label": "外置连接板形状" },
          _0x3dc19f("option", { value: "auto", text: "自动混用（L／T／十字）" }),
          _0x3dc19f("option", { value: "L", text: "L\x20形" }),
          _0x3dc19f("option", { value: "T", text: "T\x20形" }),
          _0x3dc19f("option", { value: "+", text: "十字形" }),
        )
      : null;
  _0x439c76 &&
    _0x8aa3f2["append"](_0x3dc19f("label", {}, _0x3dc19f("span", { text: "平板形状" }), _0x439c76));
  let _0x280bbc = null,
    _0xa8f3ce = !0x1,
    _0x156807 = !0x1,
    _0x5c0c78 = !0x1,
    _0x296253 = !0x1,
    _0xf3ec3 = null,
    _0x16d97e = [],
    _0x3b701d = [],
    _0x531fe6 = [],
    _0x5080e8 = {},
    _0x1f2ed6 = _0x2b4e0e["ui"]["dialog"](se(_0xbe98ca), _0x2127d0, {
      width: _0xbe98ca === "mixed" ? 0x334 : 0x2a8,
      buttons: [
        { label: "取消", run: (_0x29f0aa) => _0x29f0aa["close"]() },
        { label: "批量安装", primary: !0x0, run: () => _0xd2f0cf() },
      ],
    }),
    [_0x4c5064, _0x23d145] = _0x1f2ed6["querySelectorAll"](".dialog-buttons\x20button"),
    _0x18b0e7 = _0x1f2ed6["querySelector"]("header\x20button");
  _0x8aa3f2["onsubmit"] = (_0x164071) => _0x164071["preventDefault"]();
  let _0x122449 = () => {
    ((_0x23d145["disabled"] =
      _0xa8f3ce ||
      (!_0x280bbc?.["installable"]?.["length"] && !_0x280bbc?.["removeRecordIds"]?.["length"])),
      (_0x4c5064["disabled"] = !0x1),
      (_0x18b0e7["disabled"] = !0x1));
    for (let _0x1d5c52 of [
      ..._0x8aa3f2["querySelectorAll"]("select,input,button"),
      ..._0x28f0ab["querySelectorAll"]("select,button"),
    ])
      _0x1d5c52["disabled"] = _0xa8f3ce;
  };
  (_0x122449(),
    _0x1f2ed6["addEventListener"]("close", () => {
      ((_0x5c0c78 = !0x0),
        _0x296253 && !_0xf3ec3 && _0x2b4e0e["connectionInstaller"]["inspect"](!0x1));
    }));
  let _0x47faa2 = () => {
      _0x296253 ||
        ((_0x296253 = !0x0),
        (_0xf3ec3 = _0x2b4e0e["ui"]["dialog"](
          "连接件检查",
          _0x3dc19f("p", { class: "muted", text: "可在模型中环绕观察真实连接件与加工孔。" }),
          {
            width: 0x104,
            modal: !0x1,
            buttons: [
              { label: "恢复正常显示\x20/\x20关闭", run: (_0x2f6535) => _0x2f6535["close"]() },
            ],
          },
        )),
        Object["assign"](_0xf3ec3["style"], {
          position: "fixed",
          top: "118px",
          right: "18px",
          left: "auto",
          margin: "0",
          zIndex: "30",
        }),
        _0xf3ec3["addEventListener"]("close", () => {
          (_0x2b4e0e["connectionInstaller"]["inspect"](!0x1),
            (_0x296253 = !0x1),
            (_0xf3ec3 = null));
        }),
        _0x1f2ed6["close"](),
        _0x2b4e0e["doc"]["select"]([]),
        _0x2b4e0e["connectionInstaller"]["inspect"](!0x0));
    },
    _0x192735 = () => {
      if (!(_0x2b4e0e["doc"]["state"]["connections"] || [])["length"]) return;
      let _0x46340e = _0x3dc19f("div", { class: "dialog-buttons" });
      (["corner-bracket", "angle-bracket", "slot-angle", "flat-plate"]["includes"](_0xbe98ca) ||
        _0x46340e["append"](
          _0x3dc19f("button", {
            text: "导出加工图\x20SVG",
            onclick: async () => {
              try {
                await _0x5986ab(_0x2b4e0e);
              } catch (_0x223454) {
                _0x3eccbe["textContent"] = "加工图导出失败：" + _0x223454["message"];
              }
            },
          }),
        ),
        _0x46340e["append"](_0x3dc19f("button", { text: "查看连接件", onclick: _0x47faa2 })),
        _0x28f0ab["append"](_0x46340e));
    },
    _0x575e3b = (_0x5419b5) => {
      if (!Array["isArray"](_0x5419b5["nodes"])) throw Error("混合连接方案缺少节点");
      ((_0x280bbc = _0x5419b5), _0x28f0ab["replaceChildren"]());
      let _0x4d142a = _0x3dc19f(
          "details",
          {},
          _0x3dc19f("summary", { text: "展开节点、校核与跳过详情" }),
        ),
        _0x574b83 = { installable: 0x0, "needs-review": 0x0, blocked: 0x0 };
      for (let _0x4ef3a6 of _0x5419b5["nodes"])
        _0x574b83[_0x4ef3a6["state"]] = (_0x574b83[_0x4ef3a6["state"]] || 0x0) + 0x1;
      _0x3eccbe["textContent"] =
        "可安装\x20" +
        _0x574b83["installable"] +
        "\x20个节点\x20·\x20待核实\x20" +
        _0x574b83["needs-review"] +
        "\x20个\x20·\x20受阻\x20" +
        _0x574b83["blocked"] +
        "\x20个\x20·\x20已安装\x20" +
        _0x5419b5["existing"]["length"] +
        "\x20处\x20·\x20跳过\x20" +
        _0x5419b5["skipped"]["length"] +
        "\x20处";
      for (let _0x37c333 of _0x5419b5["nodes"]) {
        if (
          !Array["isArray"](_0x37c333["profileIds"]) ||
          !Array["isArray"](_0x37c333["candidates"]) ||
          (_0x37c333["candidates"]["length"] &&
            !_0x37c333["candidates"]["some"](
              (_0x5b9dd6) => _0x5b9dd6["id"] === _0x37c333["selectedCandidateId"],
            ))
        )
          throw Error("混合连接节点候选不完整");
        let _0x2bbb49 = _0x37c333["profileIds"]
            ["map"](
              (_0x56caae) =>
                _0x2b4e0e["doc"]["state"]["entities"]["find"](
                  (_0x357de3) => _0x357de3["id"] === _0x56caae,
                )?.["partNumber"] || _0x56caae,
            )
            ["join"]("\x20/\x20"),
          _0x19a357 = _0x3dc19f(
            "div",
            {},
            _0x3dc19f("strong", {
              text: "节点\x20" + _0x2bbb49 + "\x20·\x20" + U(_0x37c333["state"]),
            }),
          ),
          _0x535804 = _0x37c333["candidates"]["find"](
            (_0x2619fb) => _0x2619fb["id"] === _0x37c333["selectedCandidateId"],
          );
        if (_0x37c333["candidates"]["length"]) {
          let _0x25cc9a = _0x3dc19f("select", {
            "aria-label": "节点\x20" + _0x2bbb49 + "\x20的连接组合",
            onchange: (_0x421538) => {
              ((_0x5080e8[_0x37c333["id"]] = _0x421538["target"]["value"]), _0x42d11e());
            },
          });
          for (let _0x40c324 of _0x37c333["candidates"]) {
            let _0x52dbf6 = _0x40c324["connections"]
              ["map"]((_0x1eddcd) =>
                _0x1eddcd["kind"] === "spring-clip"
                  ? "弹性扣件"
                  : _0x1eddcd["kind"] === "counterbore-tap"
                    ? "沉孔螺钉"
                    : _0x1eddcd["kind"],
              )
              ["join"]("＋");
            _0x25cc9a["append"](
              _0x3dc19f("option", {
                value: _0x40c324["id"],
                text: (_0x52dbf6 || _0x40c324["id"]) + "\x20·\x20" + U(_0x40c324["state"]),
              }),
            );
          }
          ((_0x25cc9a["value"] = _0x37c333["selectedCandidateId"]),
            (_0x5080e8[_0x37c333["id"]] = _0x37c333["selectedCandidateId"]),
            _0x19a357["append"](
              _0x3dc19f("label", {}, _0x3dc19f("span", { text: "节点组合" }), _0x25cc9a),
            ));
        }
        if (_0x535804) {
          let _0x2bab80 = _0x3dc19f("ul");
          for (let _0x553a25 of _0x535804["connections"]) {
            let _0x372fee =
                _0x2b4e0e["doc"]["state"]["entities"]["find"](
                  (_0x2c15ca) => _0x2c15ca["id"] === _0x553a25["srcId"],
                )?.["partNumber"] || _0x553a25["srcId"],
              _0x37e1be =
                _0x2b4e0e["doc"]["state"]["entities"]["find"](
                  (_0x1a3902) => _0x1a3902["id"] === _0x553a25["dstId"],
                )?.["partNumber"] || _0x553a25["dstId"],
              _0x4c8249 = (_0x553a25["hardware"] || [])
                ["map"](
                  (_0x5d663b) =>
                    _0x5d663b["label"] || _0x5d663b["role"] + "\x20" + _0x5d663b["sku"],
                )
                ["join"]("、"),
              _0x349178 = [
                _0x372fee +
                  "\x20→\x20" +
                  _0x37e1be +
                  "：" +
                  (_0x553a25["kind"] === "spring-clip" ? "弹性扣件" : "沉孔螺钉"),
                _0x4c8249,
              ];
            Number["isFinite"](_0x553a25["engagementMm"]) &&
              _0x349178["push"](
                "螺钉进入源端\x20" +
                  Number(_0x553a25["engagementMm"]["toFixed"](0x2)) +
                  "\x20mm；攻丝仅标注有效深\x2060\x20mm",
              );
            for (let _0x128566 of _0x553a25["operations"] || [])
              _0x128566["kind"] === "accessHole" &&
                _0x349178["push"](
                  "扳手通孔\x20Ø" +
                    _0x128566["parameters"]?.["diameter"] +
                    "\x20mm，深\x20" +
                    _0x128566["parameters"]?.["depth"] +
                    "\x20mm",
                );
            _0x2bab80["append"](
              _0x3dc19f("li", { text: _0x349178["filter"](Boolean)["join"]("\x20·\x20") }),
            );
          }
          _0x19a357["append"](_0x3dc19f("p", { text: "逐侧连接与真实部件" }), _0x2bab80);
          let _0x2a6950 = [...(_0x535804["steps"] || _0x37c333["steps"] || [])]["sort"](
              (_0x314095, _0x1ee798) => _0x314095["order"] - _0x1ee798["order"],
            ),
            _0x1600ab = _0x3dc19f("ol");
          for (let _0x1c5350 of _0x2a6950)
            _0x1600ab["append"](
              _0x3dc19f("li", {
                text:
                  (_0x1c5350["description"] || _0x1c5350["action"]) +
                  "\x20·\x20" +
                  _(_0x1c5350["status"]) +
                  (_0x1c5350["reason"] ? "：" + _0x1c5350["reason"] : ""),
              }),
            );
          _0x2a6950["length"] &&
            _0x19a357["append"](_0x3dc19f("p", { text: "装配顺序" }), _0x1600ab);
          let _0x10d6e9 = _0x535804["checks"] || _0x37c333["checks"] || [];
          if (_0x10d6e9["length"]) {
            let _0x37565b = _0x3dc19f("ul");
            for (let _0x4fdb1a of _0x10d6e9)
              _0x37565b["append"](
                _0x3dc19f("li", {
                  text:
                    _0x4fdb1a["label"] +
                    "：" +
                    _(_0x4fdb1a["status"]) +
                    (_0x4fdb1a["reason"] ? "\x20·\x20" + _0x4fdb1a["reason"] : ""),
                }),
              );
            _0x19a357["append"](_0x3dc19f("p", { text: "校核" }), _0x37565b);
          }
        }
        let _0x8baa5b = [
          ...new Map(
            [...(_0x37c333["issues"] || []), ...(_0x535804?.["issues"] || [])]["map"](
              (_0x44dd06) => [_0x44dd06["severity"] + ":" + _0x44dd06["reason"], _0x44dd06],
            ),
          )["values"](),
        ];
        if (_0x8baa5b["length"]) {
          let _0x4e6cdd = _0x3dc19f("ul");
          for (let _0x348384 of _0x8baa5b)
            _0x4e6cdd["append"](
              _0x3dc19f("li", { text: U(_0x348384["severity"]) + "：" + _0x348384["reason"] }),
            );
          _0x19a357["append"](_0x3dc19f("p", { text: "待处理原因" }), _0x4e6cdd);
        }
        _0x4d142a["append"](_0x3dc19f("section", { class: "plugin-row" }, _0x19a357));
      }
      (_0x5419b5["skipped"]["length"] &&
        _0x4d142a["append"](_0x3dc19f("strong", { text: "跳过原因" }), Y(_0x5419b5["skipped"])),
        _0x28f0ab["append"](_0x4d142a),
        _0x5419b5["installable"]["length"] ||
          _0x28f0ab["append"](
            _0x3dc19f("p", { text: "没有可提交的三向节点；待核实或受阻的候选不会标记为已安装。" }),
          ),
        _0x192735(),
        _0x122449());
    },
    _0x3181ff = (_0x73e263) => {
      if (_0xbe98ca === "mixed") return _0x575e3b(_0x73e263);
      ((_0x280bbc = _0x73e263),
        _0x28f0ab["replaceChildren"](),
        (_0x3eccbe["textContent"] = re(_0x73e263)));
      let _0x29cbed = _0x3dc19f(
        "details",
        {},
        _0x3dc19f("summary", { text: "展开安装与跳过详情" }),
      );
      if (_0x73e263["installable"]["length"]) {
        let _0x7d026 = _0x3dc19f("ul");
        for (let _0x380847 of _0x73e263["installable"]) {
          let _0x106908 =
            _0x380847["description"] ||
            _0x380847["label"] ||
            _0x380847["srcId"] + "\x20→\x20" + _0x380847["dstId"] + "\x20·\x20" + _0x380847["sku"];
          if (_0xbe98ca === "counterbore-tap") {
            if (
              !Number["isFinite"](_0x380847["engagementMm"]) ||
              !Number["isFinite"](_0x380847["tapDepthMm"])
            )
              throw Error("安装方案缺少螺钉进入长度或攻丝标注深度");
            let _0x28abd6 =
              _0x16d97e["find"]((_0x454050) => _0x454050["key"] === _0x380847["series"])?.["screw"][
                "selectedOptions"
              ][0x0]?.["textContent"] || _0x380847["sku"];
            (_0x106908["endsWith"]("\x20·\x20" + _0x380847["sku"]) &&
              (_0x106908 = _0x106908["slice"](0x0, -("\x20·\x20" + _0x380847["sku"])["length"])),
              (_0x106908 +=
                "\x20·\x20螺钉\x20" +
                _0x28abd6 +
                "\x20·\x20螺钉进入源端\x20" +
                Number(_0x380847["engagementMm"]["toFixed"](0x2)) +
                "\x20mm\x20·\x20攻丝标注有效深度\x20" +
                _0x380847["tapDepthMm"] +
                "\x20mm"));
          }
          _0x7d026["append"](_0x3dc19f("li", { text: _0x106908 }));
        }
        _0x29cbed["append"](_0x3dc19f("strong", { text: "将安装" }), _0x7d026);
      }
      if (
        (_0x73e263["existing"]?.["length"] &&
          _0x29cbed["append"](
            _0x3dc19f("p", {
              text: "已有\x20" + _0x73e263["existing"]["length"] + "\x20处，不重复安装。",
            }),
          ),
        _0xbe98ca === "corner-bracket" &&
          _0x73e263["removeRecordIds"]?.["length"] &&
          _0x29cbed["append"](
            _0x3dc19f("p", {
              text:
                "确认后将移除\x20" +
                _0x73e263["removeRecordIds"]["length"] +
                "\x20套已登记内侧角码；外侧和手动配件保留，撤销可恢复。",
            }),
          ),
        _0xbe98ca === "flat-plate" &&
          _0x73e263["removeRecordIds"]?.["length"] &&
          _0x28f0ab["append"](
            _0x3dc19f("p", {
              text:
                "确认后将替换\x20" +
                _0x73e263["removeRecordIds"]["length"] +
                "\x20套形状不符的旧平板；新平板已计入将安装数量，撤销可恢复。",
            }),
          ),
        _0x73e263["skipped"]["length"])
      ) {
        let _0x287aa6 = (_0x3188cf) => {
          let _0x589a4b = _0x2b4e0e["doc"]["state"]["entities"]["find"](
            (_0x1bf597) => _0x1bf597["id"] === _0x3188cf,
          );
          return _0x589a4b?.["partNumber"] || _0x589a4b?.["name"] || "所选型材";
        };
        _0x29cbed["append"](
          _0x3dc19f("strong", { text: "跳过原因" }),
          Y(
            _0x73e263["skipped"]["map"]((_0x1ca12d) => ({
              reason: ["slider-connector", "corner-bracket"]["includes"](_0xbe98ca)
                ? _0x287aa6(_0x1ca12d["srcId"]) +
                  "\x20→\x20" +
                  _0x287aa6(_0x1ca12d["dstId"]) +
                  "：" +
                  _0x1ca12d["reason"]
                : (_0x1ca12d["srcId"] || "所选型材") +
                  "\x20→\x20" +
                  (_0x1ca12d["dstId"] || "接头") +
                  "：" +
                  _0x1ca12d["reason"],
            })),
          ),
        );
      }
      (_0x29cbed["children"]["length"] > 0x1 && _0x28f0ab["append"](_0x29cbed),
        (_0x23d145["textContent"] =
          _0xbe98ca === "flat-plate" && _0x73e263["removeRecordIds"]?.["length"]
            ? "确认替换并安装"
            : "批量安装"),
        !_0x73e263["installable"]["length"] &&
          !_0x73e263["removeRecordIds"]?.["length"] &&
          _0x28f0ab["append"](
            _0x3dc19f("p", { text: "当前选择没有可安装接头；可调整型材贴合或规格后重新检查。" }),
          ),
        _0x192735(),
        _0x122449());
    },
    _0x42d11e = async () => {
      if (!(_0x5c0c78 || _0xa8f3ce || _0x156807)) {
        if (
          _0xbe98ca === "mixed" &&
          _0x3b701d["some"]((_0x1173e3) => !_0x1173e3["input"]["checkValidity"]())
        ) {
          ((_0x280bbc = null),
            (_0x3eccbe["textContent"] = "请输入每个系列大于\x200\x20的扳手通孔直径（mm）。"),
            _0x28f0ab["replaceChildren"](),
            _0x122449());
          return;
        }
        if (
          _0xbe98ca === "counterbore-tap" &&
          _0x16d97e["some"]((_0xc0a854) => !_0xc0a854["screw"]["value"])
        ) {
          ((_0x280bbc = null),
            (_0x3eccbe["textContent"] = "请为每个所选系列选择适配的真实目录螺钉。"),
            _0x28f0ab["replaceChildren"](),
            _0x122449());
          return;
        }
        ((_0x280bbc = null),
          (_0xa8f3ce = !0x0),
          (_0x23d145["textContent"] = "批量安装"),
          _0x122449(),
          _0x28f0ab["replaceChildren"](),
          (_0x3eccbe["textContent"] = ["slider-connector", "corner-bracket"]["includes"](_0xbe98ca)
            ? "正在定位参考装配…"
            : "正在核对孔槽、紧固件与加工条件…"));
        try {
          let _0x4f87d4 =
              _0xbe98ca === "flat-plate"
                ? { shape: _0x439c76["value"] }
                : _0xbe98ca === "corner-bracket"
                  ? { includeInner: _0x3890fd["value"] === "yes" }
                  : ["internal-anchor", "slider-connector", "angle-bracket"]["includes"](_0xbe98ca)
                    ? {}
                    : _0xbe98ca === "mixed"
                      ? {
                          candidateIds: { ..._0x5080e8 },
                          accessDiameters: Object["fromEntries"](
                            _0x3b701d["filter"](
                              (_0x373038) =>
                                Number(_0x373038["input"]["value"]) !== _0x373038["initial"],
                            )["map"]((_0x41da58) => [
                              _0x41da58["key"],
                              Number(_0x41da58["input"]["value"]),
                            ]),
                          ),
                          series: Object["fromEntries"](
                            _0x531fe6["filter"]((_0x19f6cd) => _0x19f6cd["screw"]["value"])["map"](
                              (_0x297ad8) => [
                                _0x297ad8["key"],
                                { screwSku: _0x297ad8["screw"]["value"], tapDepthMm: 0x3c },
                              ],
                            ),
                          ),
                        }
                      : {
                          method: "direct",
                          series: Object["fromEntries"](
                            _0x16d97e["map"]((_0x20e48b) => [
                              _0x20e48b["key"],
                              { screwSku: _0x20e48b["screw"]["value"], tapDepthMm: 0x3c },
                            ]),
                          ),
                        },
            _0x4b61fa = await _0x2b4e0e["connectionInstaller"]["planInstall"](
              _0x2b4e0e["doc"]["state"],
              _0x4ba1ef,
              _0xbe98ca,
              _0x4f87d4,
            );
          if (
            !_0x4b61fa ||
            !Array["isArray"](_0x4b61fa["installable"]) ||
            !Array["isArray"](_0x4b61fa["skipped"]) ||
            !Array["isArray"](_0x4b61fa["existing"])
          )
            throw Error("安装服务返回的方案不完整");
          _0x5c0c78 || _0x3181ff(_0x4b61fa);
        } catch (_0x3eecf2) {
          _0x5c0c78 ||
            ((_0x3eccbe["textContent"] = "无法计算安装方案：" + _0x3eecf2["message"]),
            _0x28f0ab["replaceChildren"]());
        } finally {
          ((_0xa8f3ce = !0x1), _0x5c0c78 || _0x122449());
        }
      }
    },
    _0x533be4 = _0x3dc19f("button", {
      type: "button",
      class: "wide",
      text: "重新核对",
      onclick: _0x42d11e,
    });
  (_0x3890fd?.["addEventListener"]("change", _0x42d11e),
    _0x439c76?.["addEventListener"]("change", _0x42d11e));
  let _0xd2f0cf = async () => {
    if (!(
      _0xa8f3ce ||
      _0x156807 ||
      !_0x280bbc ||
      (!_0x280bbc["installable"]["length"] && !_0x280bbc["removeRecordIds"]?.["length"])
    )) {
      ((_0x156807 = !0x0),
        (_0xa8f3ce = !0x0),
        _0x122449(),
        (_0x3eccbe["textContent"] =
          _0xbe98ca === "angle-bracket"
            ? "正在放置角度角码套件…"
            : _0xbe98ca === "corner-bracket"
              ? "正在放置角码套件…"
              : _0xbe98ca === "slot-angle"
                ? "正在放置内置槽角套件…"
                : _0xbe98ca === "flat-plate"
                  ? "正在放置外置平板套件…"
                  : _0xbe98ca === "slider-connector"
                    ? "正在放置滑块套件…"
                    : "正在计算真实连接件与加工孔，完成前请稍候…"));
      try {
        if ((await new Promise((_0x50ceb9) => setTimeout(_0x50ceb9, 0x0)), _0x5c0c78)) return;
        let _0x4528d4 = await _0x2b4e0e["connectionInstaller"]["apply"](_0x280bbc, {
          canCommit: () => !_0x5c0c78 && _0x1f2ed6["open"],
        });
        if (_0x5c0c78) return;
        ((_0x280bbc = null),
          (_0x3eccbe["textContent"] =
            _0xbe98ca === "mixed"
              ? "已安装\x20" +
                _0x4528d4["nodesInstalled"] +
                "\x20个节点、" +
                _0x4528d4["installed"] +
                "\x20处连接\x20·\x20跳过\x20" +
                (_0x4528d4["skipped"]?.["length"] || 0x0) +
                "\x20处"
              : _0xbe98ca === "corner-bracket"
                ? "已安装\x20" +
                  _0x4528d4["installed"] +
                  "\x20套\x20·\x20已移除内侧\x20" +
                  (_0x4528d4["removed"] || 0x0) +
                  "\x20套\x20·\x20跳过\x20" +
                  (_0x4528d4["skipped"]?.["length"] || 0x0) +
                  "\x20处"
                : ["slot-angle", "flat-plate", "slider-connector"]["includes"](_0xbe98ca)
                  ? "已安装\x20" +
                    _0x4528d4["installed"] +
                    "\x20套" +
                    (_0xbe98ca === "flat-plate" && _0x4528d4["removed"]
                      ? "\x20·\x20已替换\x20" + _0x4528d4["removed"] + "\x20套旧平板"
                      : "") +
                    "\x20·\x20跳过\x20" +
                    (_0x4528d4["skipped"]?.["length"] || 0x0) +
                    "\x20处"
                  : "已安装\x20" +
                    _0x4528d4["installed"] +
                    "\x20处\x20·\x20跳过\x20" +
                    (_0x4528d4["skipped"]?.["length"] || 0x0) +
                    "\x20处"),
          _0x28f0ab["replaceChildren"](),
          _0x4528d4["skipped"]?.["length"] &&
            _0x28f0ab["append"](
              _0x3dc19f(
                "details",
                {},
                _0x3dc19f("summary", {
                  text: "未安装原因\x20·\x20" + _0x4528d4["skipped"]["length"] + "\x20处",
                }),
                Y(_0x4528d4["skipped"]),
              ),
            ),
          _0x192735(),
          _0x2b4e0e["ui"]["message"](
            _0xbe98ca === "mixed"
              ? "已安装\x20" + _0x4528d4["nodesInstalled"] + "\x20个混合节点"
              : _0xbe98ca === "angle-bracket"
                ? "已安装\x20" + _0x4528d4["installed"] + "\x20套角度角码"
                : _0xbe98ca === "corner-bracket"
                  ? "已安装\x20" + _0x4528d4["installed"] + "\x20套角码连接件"
                  : _0xbe98ca === "slot-angle"
                    ? "已安装\x20" + _0x4528d4["installed"] + "\x20套内置槽角"
                    : _0xbe98ca === "flat-plate"
                      ? "已安装\x20" + _0x4528d4["installed"] + "\x20套外置平板"
                      : _0xbe98ca === "slider-connector"
                        ? "已安装\x20" + _0x4528d4["installed"] + "\x20套滑块连接件"
                        : "已安装\x20" + _0x4528d4["installed"] + "\x20处连接件",
          ),
          (_0x23d145["textContent"] = "安装完成"),
          (_0x4c5064["textContent"] = "关闭"));
      } catch (_0x421811) {
        _0x5c0c78 ||
          ((_0x3eccbe["textContent"] = "安装未提交：" + _0x421811["message"]),
          _0x28f0ab["append"](_0x3dc19f("p", { text: "请检查当前工程与规格后重新核对。" })),
          (_0x280bbc = null));
      } finally {
        ((_0x156807 = !0x1), (_0xa8f3ce = !0x1), _0x5c0c78 || _0x122449());
      }
    }
  };
  try {
    if (_0x4ba1ef["length"] < (_0xbe98ca === "mixed" ? 0x3 : 0x2))
      return (
        (_0x3eccbe["textContent"] =
          _0xbe98ca === "mixed"
            ? "请先框选至少三根型材，再规划混合连接。"
            : "请先框选至少两根型材，再从自动连接件入口批量安装。"),
        _0x122449(),
        _0x1f2ed6
      );
    if (!_0x2b4e0e["connectionInstaller"]) throw Error("安装服务尚未载入");
    if (_0xbe98ca === "mixed") {
      let _0x123e9a = await _0x2b4e0e["connectionInstaller"]["hardwareOptions"](
        _0xbe98ca,
        _0x4ba1ef,
      );
      if (_0x5c0c78) return _0x1f2ed6;
      if (!Array["isArray"](_0x123e9a?.["series"])) throw Error("安装服务没有返回真实弹性扣件规格");
      for (let _0x32b47e of _0x123e9a["series"]) {
        if (
          !["2020", "3030", "4040"]["includes"](_0x32b47e["key"]) ||
          !Number["isFinite"](_0x32b47e["accessDiameterMm"]) ||
          !_0x32b47e["springSku"] ||
          !_0x32b47e["screwSku"]
        )
          throw Error("混合连接规格不完整");
        let _0x5d6764 = _0x32b47e["springDimensions"];
        if (
          !_0x5d6764 ||
          ![
            _0x5d6764["outerWidthMm"],
            _0x5d6764["plateHoleDiameterMm"],
            _0x5d6764["plateThicknessMm"],
            _0x5d6764["shortSpanMm"],
            _0x5d6764["innerSpanMm"],
            _0x5d6764["archHeightMm"],
            _0x5d6764["earWidthMm"],
          ]["every"](Number["isFinite"])
        )
          throw Error("弹性扣件尺寸来源不完整");
        let _0x1eabb2 = _0x3dc19f("input", {
          type: "number",
          step: "any",
          min: "0.001",
          required: "",
          value: _0x32b47e["accessDiameterMm"],
          "aria-label": _0x32b47e["key"] + "\x20扳手通孔直径\x20mm",
          oninput: () => {
            ((_0x280bbc = null),
              _0x28f0ab["replaceChildren"](),
              (_0x3eccbe["textContent"] = "工具孔直径已修改；完成输入后重新核对。"),
              _0x122449());
          },
          onchange: _0x42d11e,
        });
        if (!Array["isArray"](_0x32b47e["screws"])) throw Error("沉孔侧缺少真实目录螺钉列表");
        let _0x1733f4 = _0x3dc19f(
          "select",
          { "aria-label": _0x32b47e["key"] + "\x20沉孔侧真实螺钉", onchange: _0x42d11e },
          _0x3dc19f("option", { value: "", text: "请选择沉孔侧真实螺钉" }),
        );
        for (let _0x2b56ac of _0x32b47e["screws"]) {
          if (!_0x2b56ac["sku"] || !Number["isFinite"](_0x2b56ac["length"]))
            throw Error("沉孔侧螺钉规格不完整");
          _0x1733f4["append"](
            _0x3dc19f("option", {
              value: _0x2b56ac["sku"],
              text:
                _0x2b56ac["label"] ||
                _0x2b56ac["sku"] + "\x20·\x20" + _0x2b56ac["length"] + "\x20mm",
            }),
          );
        }
        _0x32b47e["defaultSku"] &&
          _0x32b47e["screws"]["some"](
            (_0x13f6b7) => _0x13f6b7["sku"] === _0x32b47e["defaultSku"],
          ) &&
          (_0x1733f4["value"] = _0x32b47e["defaultSku"]);
        let _0x42dbfa = _0x3dc19f(
          "div",
          {},
          _0x3dc19f("strong", {
            text:
              _0x32b47e["label"] +
              "\x20·\x20" +
              _0x32b47e["springSku"] +
              "\x20＋\x20" +
              (_0x32b47e["screwLabel"] || _0x32b47e["screwSku"]),
          }),
          _0x3dc19f("p", {
            class: "muted",
            text:
              "OB\x20外宽\x20" +
              _0x5d6764["outerWidthMm"] +
              "\x20mm\x20·\x20板宽\x20" +
              _0x5d6764["shortSpanMm"] +
              "\x20mm\x20·\x20板中孔\x20Ø" +
              _0x5d6764["plateHoleDiameterMm"] +
              "\x20mm\x20·\x20板厚\x20" +
              _0x5d6764["plateThicknessMm"] +
              "\x20mm\x20·\x20卷耳宽\x20" +
              _0x5d6764["earWidthMm"] +
              "\x20mm\x20·\x20图示\x20" +
              _0x5d6764["innerSpanMm"] +
              "\x20mm\x20·\x20拱高\x20" +
              _0x5d6764["archHeightMm"] +
              "\x20mm；卷边形面为近似显示，未验证压缩量。",
          }),
        );
        (_0x42dbfa["append"](
          _0x3dc19f("label", {}, _0x3dc19f("span", { text: "沉孔侧螺钉" }), _0x1733f4),
          _0x3dc19f("label", {}, _0x3dc19f("span", { text: "扳手通孔\x20Ø\x20mm" }), _0x1eabb2),
          _0x3dc19f("p", {
            class: "muted",
            text:
              oe(_0x32b47e["accessDiameterSource"]) +
              "；此孔供工具进入，不是\x20OB\x20板中孔。OB\x20侧半圆头螺钉采用用户指定固定长度；沉孔侧可按真实目录选择。",
          }),
        ),
          _0x8aa3f2["append"](_0x3dc19f("section", { class: "plugin-row" }, _0x42dbfa)),
          _0x3b701d["push"]({
            key: _0x32b47e["key"],
            input: _0x1eabb2,
            initial: _0x32b47e["accessDiameterMm"],
          }),
          _0x531fe6["push"]({ key: _0x32b47e["key"], screw: _0x1733f4 }));
      }
      if (!_0x3b701d["length"])
        return (
          (_0x3eccbe["textContent"] =
            "所选型材没有可规划的\x202020、3030\x20或\x204040\x20三向节点。"),
          _0x122449(),
          _0x1f2ed6
        );
    }
    if (_0xbe98ca === "counterbore-tap") {
      let _0x3c4bef = await _0x2b4e0e["connectionInstaller"]["hardwareOptions"](
        _0xbe98ca,
        _0x4ba1ef,
      );
      if (_0x5c0c78) return _0x1f2ed6;
      if (
        !_0x3c4bef ||
        !Array["isArray"](_0x3c4bef["series"]) ||
        !Array["isArray"](_0x3c4bef["methods"])
      )
        throw Error("安装服务返回的系列规格不完整");
      if (!_0x3c4bef["methods"]["some"]((_0x2eed2f) => _0x2eed2f["value"] === "direct"))
        throw Error("当前没有已验证的直接端面攻丝方式");
      _0x8aa3f2["append"](
        _0x3dc19f("p", {
          class: "muted",
          text: "以下通孔直径、柱形沉孔直径、螺纹规格及\x2060\x20mm\x20有效攻丝深度由用户指定。沉孔深度按真实槽底自动计算，小通孔贯穿目标型材。DIN\x20912\x20/\x20DIN\x206912\x20为柱形沉孔，非\x2090°\x20锥形沉头孔。源端仅作攻丝位置与工艺标注，模型不生成螺纹实体。",
        }),
      );
      for (let _0x5811b4 of _0x3c4bef["series"]) {
        if (
          !["2020", "3030", "4040"]["includes"](_0x5811b4["key"]) ||
          !Array["isArray"](_0x5811b4["screws"])
        )
          throw Error("安装服务返回未知型材系列或螺钉");
        let _0x40fe5f = _0x3dc19f(
            "section",
            { class: "plugin-row" },
            _0x3dc19f(
              "div",
              {},
              _0x3dc19f("strong", {
                text:
                  (_0x5811b4["label"] || _0x5811b4["key"]) +
                  "\x20·\x20通孔\x20Ø" +
                  _0x5811b4["clearanceDiameterMm"] +
                  "\x20mm\x20·\x20柱形沉孔\x20Ø" +
                  _0x5811b4["counterboreDiameterMm"] +
                  "\x20mm\x20·\x20攻丝\x20" +
                  _0x5811b4["thread"],
              }),
            ),
          ),
          _0x8466f3 = _0x3dc19f("select", {
            "aria-label": _0x5811b4["key"] + "\x20真实目录螺钉",
            onchange: _0x42d11e,
          });
        for (let _0x19b504 of _0x5811b4["screws"])
          _0x8466f3["append"](
            _0x3dc19f("option", {
              value: _0x19b504["sku"],
              text: _0x19b504["label"] || _0x19b504["sku"],
            }),
          );
        (_0x5811b4["screws"]["length"] ||
          _0x8466f3["append"](_0x3dc19f("option", { value: "", text: "此系列没有适配的目录螺钉" })),
          _0x5811b4["screws"]["some"](
            (_0x4128b9) => _0x4128b9["sku"] === _0x5811b4["recommendedSku"],
          ) && (_0x8466f3["value"] = _0x5811b4["recommendedSku"]),
          _0x40fe5f["firstChild"]["append"](
            _0x3dc19f("label", {}, _0x3dc19f("span", { text: "目录螺钉" }), _0x8466f3),
            _0x3dc19f("p", {
              class: "muted",
              text: "柱形沉孔至真实槽底\x20·\x20小通孔贯穿\x20·\x20有效攻丝\x2060\x20mm。默认选择当前几何可放置规格；不推断机械强度。",
            }),
          ),
          _0x8aa3f2["append"](_0x40fe5f),
          _0x16d97e["push"]({ key: _0x5811b4["key"], screw: _0x8466f3 }));
      }
      if (!_0x16d97e["length"])
        return (
          (_0x3eccbe["textContent"] = "当前选择没有支持的\x202020、3030\x20或\x204040\x20系列。"),
          _0x122449(),
          _0x1f2ed6
        );
    }
    (_0x8aa3f2["append"](_0x533be4), await _0x42d11e());
  } catch (_0x2384cb) {
    _0x5c0c78 ||
      ((_0x3eccbe["textContent"] = "无法读取安装选项：" + _0x2384cb["message"]), _0x122449());
  }
  return _0x1f2ed6;
}
async function ce(
  _0x2f83f2,
  { selectionIds: _0x4ade81 = [..._0x2f83f2["doc"]["selection"]] } = {},
) {
  let _0x454ffe = [..._0x4ade81],
    _0x5162c8 = _0x3dc19f("div", { class: "help" }),
    _0x302629 = _0x3dc19f("p", { role: "status", text: "正在核对所选型材的真实端孔与槽面…" }),
    _0x175c42 = _0x3dc19f("p", { role: "alert" }),
    _0x5c738c = _0x3dc19f("input", { type: "checkbox", checked: !0x0 }),
    _0x35fcb0 = _0x3dc19f("label", {}, _0x5c738c, "\x20我已核对真实入口面，接受多面加工"),
    _0x15d8ba = _0x3dc19f("div");
  ((_0x35fcb0["hidden"] = !0x0),
    _0x5162c8["append"](
      _0x3dc19f("p", {
        text: "选择两根或多根型材后，一键生成孔加工与端面攻丝标注；对向共轴三件节点使用用户指定全牙螺杆。出图同时包含相关型材已有的手动加工。",
      }),
      _0x3dc19f("p", { class: "muted", text: "加工记录不代表螺杆已安装；装配顺序待实物确认。" }),
      _0x302629,
      _0x175c42,
      _0x35fcb0,
      _0x15d8ba,
    ));
  let _0x3d222a = null,
    _0x4238d2 = !0x1,
    _0x53537d = !0x1,
    _0x347579 = null,
    _0x597c08 = 0x0,
    _0x44e3c5 = _0x2f83f2["ui"]["dialog"]("一键生成连接加工", _0x5162c8, {
      width: 0x2d0,
      buttons: [
        { label: "取消", run: (_0x51b403) => _0x51b403["close"]() },
        { label: "生成加工图", primary: !0x0, run: () => _0x146fdc() },
      ],
    }),
    _0x319a23 = _0x44e3c5["querySelector"](".dialog-buttons\x20.primary"),
    _0x1e4c3d = _0x44e3c5["querySelector"](".dialog-buttons\x20button:not(.primary)"),
    _0x2844ce = _0x44e3c5["querySelector"]("header\x20button");
  (_0x44e3c5["addEventListener"]("close", () => {
    _0x53537d = !0x0;
  }),
    _0x44e3c5["addEventListener"]("cancel", (_0x175216) => {
      _0x4238d2 && _0x175216["preventDefault"]();
    }));
  let _0x108a1e = () => {
      ((_0x319a23["disabled"] =
        _0x4238d2 ||
        (!_0x347579 &&
          !(_0x3d222a?.["records"]?.["length"] || _0x3d222a?.["existing"]?.["length"]))),
        (_0x1e4c3d["disabled"] = _0x4238d2),
        (_0x2844ce["disabled"] = _0x4238d2),
        (_0x319a23["textContent"] = _0x4238d2
          ? "正在保存加工记录…"
          : _0x347579
            ? "查看加工图"
            : "生成加工图"));
    },
    _0x23e35d = (_0x2fec90) => {
      _0x15d8ba["replaceChildren"]();
      for (let _0x335fa3 of _0x2fec90) {
        let _0x2f1d61 = (_0x335fa3["operations"] || [])
            ["filter"]((_0x4d9dee) => _0x4d9dee["kind"] === "tapAnnotation")
            ["map"](
              (_0x49b02f) =>
                (_0x49b02f["end"] === "A" ? "起点端" : "末端") +
                "\x20" +
                _0x49b02f["thread"] +
                "\x20有效深\x20" +
                _0x49b02f["effectiveDepthMm"] +
                "\x20mm",
            ),
          _0x2c6ce6 =
            _0x335fa3["partNumber"] +
            "：侧面打孔\x20" +
            _0x335fa3["holeCount"] +
            "\x20处" +
            (_0x2f1d61["length"] ? "；" + _0x2f1d61["join"]("、") : ""),
          _0x2f16cc = _0x3dc19f(
            "details",
            {},
            _0x3dc19f("summary", { text: "孔位与自动配套详情" }),
          ),
          _0x56a23d = _0x3dc19f("ul");
        for (let _0x2213e9 of _0x335fa3["operations"] || [])
          _0x2213e9["kind"] === "tapAnnotation"
            ? _0x56a23d["append"](
                _0x3dc19f("li", {
                  text:
                    (_0x2213e9["end"] === "A" ? "起点端" : "末端") +
                    "局部\x20X=" +
                    _0x2213e9["localXY"]?.[0x0] +
                    "\x20Y=" +
                    _0x2213e9["localXY"]?.[0x1] +
                    "\x20·\x20" +
                    _0x2213e9["thread"] +
                    "\x20有效深\x20" +
                    _0x2213e9["effectiveDepthMm"] +
                    "\x20mm",
                }),
              )
            : _0x56a23d["append"](
                _0x3dc19f("li", {
                  text:
                    (_0x2213e9["kind"] === "accessHole" ? "扳手通孔" : "柱形沉孔＋通孔") +
                    "\x20·\x20局部\x20" +
                    _0x2213e9["localOrigin"]?.["join"](",\x20") +
                    "\x20mm\x20·\x20Ø" +
                    _0x2213e9["parameters"]?.["diameter"] +
                    "\x20mm" +
                    (_0x2213e9["parameters"]?.["secondDiameter"]
                      ? "\x20/\x20Ø" + _0x2213e9["parameters"]["secondDiameter"] + "\x20mm"
                      : ""),
                }),
              );
        for (let _0x1e65f3 of _0x335fa3["specifiedHardware"] || []) {
          let _0x3d31c = _0x1e65f3["standard"] === "无头全牙紧定螺丝",
            _0x566f5a =
              _0x1e65f3["standard"] === "DIN\x20912"
                ? "杯头螺丝"
                : _0x1e65f3["standard"] === "ISO\x207380-1"
                  ? "半圆头螺丝"
                  : _0x3d31c
                    ? "全牙螺杆"
                    : "标准螺钉",
            _0x312adb =
              _0x1e65f3["role"] === "clip"
                ? (_0x335fa3["specifiedHardware"] || [])["find"](
                    (_0x588997) => _0x588997["role"] === "screw",
                  )
                : null;
          _0x56a23d["append"](
            _0x3dc19f("li", {
              text:
                _0x1e65f3["role"] === "clip"
                  ? "配套弹性扣件（" +
                    _0x1e65f3["sku"] +
                    "）×" +
                    _0x1e65f3["quantity"] +
                    (_0x312adb
                      ? "；同连接配套\x20" +
                        _0x312adb["standard"] +
                        "\x20" +
                        _0x312adb["thread"] +
                        "×" +
                        _0x312adb["lengthMm"] +
                        "\x20半圆头螺丝（螺丝另计）"
                      : "")
                  : "配套" +
                    _0x566f5a +
                    "\x20" +
                    _0x1e65f3["thread"] +
                    "×" +
                    _0x1e65f3["lengthMm"] +
                    "\x20mm\x20×" +
                    _0x1e65f3["quantity"] +
                    (_0x3d31c
                      ? ""
                      : "\x20·\x20" +
                        _0x1e65f3["standard"] +
                        (_0x1e65f3["sku"]
                          ? "\x20·\x20" + _0x1e65f3["sku"]
                          : "\x20·\x20当前目录无精确\x20SKU")),
            }),
          );
        }
        (_0x2f16cc["append"](_0x56a23d),
          _0x15d8ba["append"](
            _0x3dc19f(
              "section",
              { class: "plugin-row" },
              _0x3dc19f("div", {}, _0x3dc19f("strong", { text: _0x2c6ce6 }), _0x2f16cc),
            ),
          ));
      }
    },
    _0x146fdc = async () => {
      if (!_0x4238d2) {
        if (_0x347579) {
          try {
            await _0x52a378(_0x2f83f2, _0x347579);
          } catch (_0x272b1e) {
            _0x302629["textContent"] = "图纸预览失败：" + _0x272b1e["message"];
          }
          return;
        }
        if (_0x3d222a) {
          ((_0x4238d2 = !0x0), _0x108a1e(), (_0x302629["textContent"] = "正在保存连接加工记录…"));
          try {
            let _0x22bdce = await _0x2f83f2["connectionInstaller"]["applyMachining"](_0x3d222a, {
              canCommit: () => !_0x53537d && _0x44e3c5["open"],
            });
            if (_0x53537d) return;
            if (!Array["isArray"](_0x22bdce["recordIds"]) || !_0x22bdce["recordIds"]["length"])
              throw Error("加工服务未返回本次图纸的记录编号");
            ((_0x347579 = _0x22bdce["recordIds"]), _0x23e35d(_0x22bdce["summary"] || []));
            let _0x126908 =
              "已保存\x20" +
              _0x22bdce["created"] +
              "\x20条新连接加工记录" +
              (_0x3d222a["nodes"]?.["length"]
                ? "（" + _0x3d222a["nodes"]["length"] + "\x20个对向共轴节点，每节点只打一侧沉孔）"
                : "") +
              "\x20·\x20已有\x20" +
              _0x22bdce["existing"] +
              "\x20条" +
              (_0x22bdce["skipped"]?.["length"]
                ? "\x20·\x20未打孔\x20" + _0x22bdce["skipped"]["length"] + "\x20处（可点击定位）"
                : "") +
              (_0x22bdce["notchedSlotBoards"]
                ? "\x20·\x20已自动为\x20" +
                  _0x22bdce["notchedSlotBoards"] +
                  "\x20块插槽板材开避让缺口"
                : "") +
              (_0x22bdce["modelPreviewIssues"]?.["length"]
                ? "；模型孔预览未完成，尺寸图纸仍可查看"
                : "");
            ((_0x302629["textContent"] = _0x126908),
              _0x302629["scrollIntoView"]?.({ block: "nearest" }),
              _0x2f83f2["ui"]["message"](_0x126908));
            let _0x369c8a = ee(_0x2f83f2, _0x22bdce["skipped"], "以下节点未打上孔");
            (_0x369c8a && _0x15d8ba["prepend"](_0x369c8a),
              _0x22bdce["modelPreviewIssues"]?.["length"] &&
                _0x15d8ba["append"](
                  _0x3dc19f(
                    "details",
                    {},
                    _0x3dc19f("summary", {
                      text:
                        "模型孔预览未完成\x20·\x20" +
                        _0x22bdce["modelPreviewIssues"]["length"] +
                        "\x20条原因",
                    }),
                    Y(_0x22bdce["modelPreviewIssues"]),
                  ),
                ));
          } catch (_0x21ff4c) {
            if (!_0x53537d) {
              let _0x45654f =
                (_0x347579 ? "图纸预览失败：" : "生成失败：") +
                (_0x21ff4c?.["message"] || _0x21ff4c);
              ((_0x302629["textContent"] = _0x45654f),
                _0x302629["scrollIntoView"]?.({ block: "nearest" }),
                _0x2f83f2["ui"]["message"](_0x45654f, !0x0));
            }
          } finally {
            ((_0x4238d2 = !0x1), _0x53537d || _0x108a1e());
          }
        }
      }
    };
  if ((_0x108a1e(), _0x454ffe["length"] < 0x2))
    return ((_0x302629["textContent"] = "请先框选至少两根型材。"), _0x44e3c5);
  if (!_0x2f83f2["connectionInstaller"]?.["planMachining"])
    return ((_0x302629["textContent"] = "连接加工服务尚未就绪。"), _0x44e3c5);
  let _0xc6efe = async () => {
    let _0x222755 = ++_0x597c08;
    ((_0x3d222a = null), (_0x302629["textContent"] = "正在重新核对真实入口面…"), _0x108a1e());
    try {
      let _0x2a0f0d = await _0x2f83f2["connectionInstaller"]["planMachining"](
        _0x2f83f2["doc"]["state"],
        _0x454ffe,
        { allowMultiFace: _0x5c738c["checked"] },
      );
      if (_0x53537d || _0x222755 !== _0x597c08) return _0x44e3c5;
      if (
        !_0x2a0f0d ||
        _0x2a0f0d["purpose"] !== "machining-plan" ||
        !Array["isArray"](_0x2a0f0d["records"]) ||
        !Array["isArray"](_0x2a0f0d["summary"]) ||
        !Array["isArray"](_0x2a0f0d["skipped"]) ||
        !Array["isArray"](_0x2a0f0d["existing"])
      )
        throw Error("连接加工服务返回的方案不完整");
      ((_0x3d222a = _0x2a0f0d),
        _0x23e35d(_0x2a0f0d["summary"]),
        (_0x175c42["textContent"] = (_0x2a0f0d["faceWarnings"] || [])
          ["map"]((_0x56fb05) => _0x56fb05["reason"])
          ["join"]("；")),
        (_0x35fcb0["hidden"] = !_0x2a0f0d["faceWarnings"]?.["length"]));
      let _0x3e3839 = [
        ...new Set(
          _0x2a0f0d["summary"]["map"]((_0x526fa9) => _0x526fa9["ownerEntityId"])["filter"](Boolean),
        ),
      ];
      if (_0x3e3839["length"]) {
        let _0x3bdc25 = new Set(_0x2a0f0d["replaceIds"] || []),
          _0x126d83 = {
            ..._0x2f83f2["doc"]["state"],
            connections: [
              ...(_0x2f83f2["doc"]["state"]["connections"] || [])["filter"](
                (_0x403161) => !_0x3bdc25["has"](_0x403161["id"]),
              ),
              ..._0x2a0f0d["records"],
            ],
            assemblyNodes: [
              ...(_0x2f83f2["doc"]["state"]["assemblyNodes"] || [])["filter"](
                (_0x512f65) =>
                  !_0x512f65["memberConnectionIds"]["some"]((_0x29bcb6) =>
                    _0x3bdc25["has"](_0x29bcb6),
                  ),
              ),
              ...(_0x2a0f0d["nodes"] || []),
            ],
          },
          _0x26a676 = _0x2f83f2["machining"]["collect"](_0x126d83, { ownerIds: _0x3e3839 })[
            "issues"
          ];
        if (_0x26a676["length"])
          return (
            (_0x3d222a = null),
            (_0x302629["textContent"] =
              "所选型材已有\x20" + _0x26a676["length"] + "\x20条冲突或失效加工，展开原因查看"),
            _0x15d8ba["append"](
              _0x3dc19f(
                "details",
                {},
                _0x3dc19f("summary", {
                  text: "冲突与失效原因\x20·\x20" + _0x26a676["length"] + "\x20条",
                }),
                Y(_0x26a676),
              ),
            ),
            _0x108a1e(),
            _0x44e3c5
          );
      }
      _0x302629["textContent"] =
        "将生成\x20" +
        _0x2a0f0d["records"]["length"] +
        "\x20条连接加工记录" +
        (_0x2a0f0d["nodes"]?.["length"]
          ? "（" + _0x2a0f0d["nodes"]["length"] + "\x20个对向共轴节点，单侧沉孔）"
          : "") +
        "\x20·\x20已有\x20" +
        _0x2a0f0d["existing"]["length"] +
        "\x20条\x20·\x20未打孔/跳过\x20" +
        _0x2a0f0d["skipped"]["length"] +
        "\x20处";
      let _0x1ef0ef = ee(_0x2f83f2, _0x2a0f0d["skipped"], "未打孔\x20/\x20跳过节点");
      (_0x1ef0ef && _0x15d8ba["prepend"](_0x1ef0ef),
        !_0x2a0f0d["records"]["length"] &&
          !_0x2a0f0d["existing"]["length"] &&
          _0x15d8ba["append"](
            _0x3dc19f("p", {
              text: _0x2a0f0d["faceWarnings"]?.["length"]
                ? "请核对上方实际入口面；接受多面加工后可生成这组孔位，或调整接法。"
                : "当前选择没有可出图的端孔对槽接头。",
            }),
          ));
    } catch (_0x3dad01) {
      !_0x53537d &&
        _0x222755 === _0x597c08 &&
        (_0x302629["textContent"] = "无法规划连接加工：" + _0x3dad01["message"]);
    }
    _0x108a1e();
  };
  return (_0x5c738c["addEventListener"]("change", _0xc6efe), await _0xc6efe(), _0x44e3c5);
}
export { ie as openConnectionInstallDialog, ce as openConnectionMachiningDialog };
