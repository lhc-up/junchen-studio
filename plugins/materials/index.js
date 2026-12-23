import {
  a as _0x36d96d,
  c as _0x4574ba,
  f as _0x161e7e,
} from "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
function D(_0x5e88b9) {
  let _0x3d0dac = _0x5e88b9["viewport"]["app"]["doc"]["state"],
    _0x3157e0 = _0x5e88b9["document"]["selection"]();
  return _0x3d0dac["entities"]["filter"]((_0x2c7af9) => _0x3157e0["includes"](_0x2c7af9["id"]));
}
function de(_0x5a2f20, _0x92dd6f) {
  let _0x51c628 = document["createElement"]("input");
  ((_0x51c628["type"] = "file"),
    (_0x51c628["accept"] = "image/png,image/jpeg,image/webp,image/gif,image/bmp"),
    (_0x51c628["onchange"] = async () => {
      let _0x55d8ca = _0x51c628["files"]?.[0x0];
      if (_0x55d8ca)
        try {
          let _0x5808d7 = await _0x5a2f20["materials"]["importTexture"](
            new Uint8Array(await _0x55d8ca["arrayBuffer"]()),
            _0x55d8ca["type"],
            _0x55d8ca["name"],
          );
          (_0x5a2f20["materials"]["attachTexture"](_0x92dd6f, _0x5808d7),
            _0x5a2f20["ui"]["message"](
              "贴图已保存到工程资产层：" + _0x5808d7["slice"](0x0, 0xc) + "…",
            ),
            _0x5a2f20["ui"]["refresh"]());
        } catch (_0x273e6e) {
          _0x5a2f20["ui"]["message"](_0x273e6e["message"], !0x0);
        }
    }),
    _0x51c628["click"]());
}
function ge(_0x1e5906) {
  let _0x10ebbc = null,
    _0x5842f0,
    _0x2c592e = "",
    _0x51f773 = "木作",
    _0x39298c = "",
    _0x101d2d = null,
    _0x2d0f3f = "",
    _0x3406f3 = !0x1;
  (_0x1e5906["registerCommand"]({
    id: "material.panel",
    label: "材质\x20/\x20贴图",
    execute: () => {
      _0x1e5906["viewport"]["app"]["materialRail"]
        ? _0x1e5906["viewport"]["app"]["materialRail"]["open"]()
        : _0x1e5906["ui"]["message"]("材质面板位于左侧快捷栏。");
    },
  }),
    _0x1e5906["registerContextAction"]({ id: "material.panel", label: "材质\x20/\x20贴图" }));
  let _0x29ce78 = {
    id: "materials",
    title: "材质\x20/\x20贴图",
    render(_0x26316c, _0xecd377) {
      _0x10ebbc = _0x26316c;
      let _0x54fd81 = _0x1e5906["viewport"]["app"]["materialRail"];
      (_0x54fd81 &&
        !_0x3406f3 &&
        ((_0x3406f3 = !0x0),
        _0x54fd81["onCategory"]?.((_0xeb8818) => {
          ((_0x51f773 = _0xeb8818),
            (_0x39298c = ""),
            _0x10ebbc?.["isConnected"] && _0x29ce78["render"](_0x10ebbc));
        })),
        _0x54fd81?.["activeCategory"] && (_0x51f773 = _0x54fd81["activeCategory"]()),
        _0x26316c["replaceChildren"]());
      let _0x39c455 = _0x1e5906["viewport"]["app"]["doc"]["state"],
        _0x218a36 = D(_0x1e5906),
        _0x5c09ab = _0x218a36["map"](
          (_0x2363a0) => _0x2363a0["id"] + ":" + (_0x2363a0["materialId"] || ""),
        )
          ["sort"]()
          ["join"]("|");
      (_0x5c09ab !== _0x2c592e && ((_0x5842f0 = void 0x0), (_0x2c592e = _0x5c09ab)),
        _0xecd377 !== void 0x0 && (_0x5842f0 = _0xecd377));
      let _0x25c09a = _0x1e5906["materials"]["list"](),
        _0x2f1aeb = _0x218a36["map"]((_0x3cb962) => _0x3cb962["materialId"] || ""),
        _0xc6b968 =
          _0x5842f0 !== void 0x0
            ? _0x5842f0
            : (_0x2f1aeb["length"] &&
              _0x2f1aeb["every"]((_0x5c4021) => _0x5c4021 === _0x2f1aeb[0x0])
                ? _0x2f1aeb[0x0]
                : "") ||
              _0x1e5906["materials"]["current"]() ||
              "",
        _0x4c43a7 =
          _0x25c09a["find"]((_0xb659da) => _0xb659da["id"] === _0xc6b968) ||
          _0x25c09a["find"]((_0x4c1917) => _0x4c1917["id"] === "aluminum-natural");
      _0x2d0f3f !== _0x4c43a7?.["id"] &&
        ((_0x2d0f3f = _0x4c43a7?.["id"] || ""),
        (_0x101d2d = {
          hex: _0x4c43a7?.["color"] || "#e6e6e2",
          opacity: Math["round"]((_0x4c43a7?.["opacity"] ?? 0x1) * 0x64),
        }));
      let _0x118623 = (_0x4a914e) => {
          let _0x310a14 = _0x4a914e["baseMaterialId"] || _0x4a914e["id"];
          return _0x310a14["startsWith"]("aluminum-")
            ? "铝型材"
            : _0x310a14["startsWith"]("acrylic-")
              ? "亚克力"
              : _0x310a14["startsWith"]("glass-")
                ? "玻璃"
                : _0x310a14["startsWith"]("wood-") || _0x310a14 === "marine-plywood"
                  ? "木作"
                  : "其他\x20/\x20自定义";
        },
        _0x28b51f = document["createElement"]("div");
      _0x28b51f["className"] = "material-cards";
      for (let _0x398360 of ["木作", "铝型材", "亚克力", "玻璃", "其他\x20/\x20自定义", "颜色"]) {
        let _0xace73 = document["createElement"]("button");
        ((_0xace73["type"] = "button"),
          (_0xace73["textContent"] = _0x398360),
          (_0xace73["className"] =
            "material-category" + (_0x51f773 === _0x398360 ? "\x20active" : "")),
          (_0xace73["onclick"] = () => {
            ((_0x51f773 = _0x398360), (_0x39298c = ""), _0x29ce78["render"](_0x26316c));
          }),
          _0x28b51f["append"](_0xace73));
      }
      let _0x2f5733 = (_0x4037ca) =>
          _0x4037ca["id"] === "marine-plywood" || _0x4037ca["baseMaterialId"] === "marine-plywood"
            ? "海洋板"
            : _0x4037ca["name"]["split"]("\x20·\x20")[0x0],
        _0x476ce2 = _0x25c09a["filter"]((_0x54b5d1) => _0x118623(_0x54b5d1) === _0x51f773),
        _0x42bcbf = [...new Set(_0x476ce2["map"](_0x2f5733))];
      _0x42bcbf["includes"](_0x39298c) || (_0x39298c = _0x42bcbf[0x0] || "");
      let _0x27b569 = document["createElement"]("div");
      _0x27b569["className"] = "material-subgroups";
      for (let _0x414282 of _0x42bcbf) {
        let _0x5fccfc = document["createElement"]("button");
        ((_0x5fccfc["type"] = "button"),
          (_0x5fccfc["textContent"] = _0x414282),
          (_0x5fccfc["className"] = _0x39298c === _0x414282 ? "active" : ""),
          (_0x5fccfc["onclick"] = () => {
            ((_0x39298c = _0x414282), _0x29ce78["render"](_0x26316c));
          }),
          _0x27b569["append"](_0x5fccfc));
      }
      let _0x5edb3b = document["createElement"]("div");
      _0x5edb3b["className"] = "material-cards\x20material-options";
      let _0x1751d1 = _0x476ce2["filter"]((_0x1dafad) => _0x2f5733(_0x1dafad) === _0x39298c);
      for (let _0x582ae8 of _0x1751d1) {
        let _0x574bcf = document["createElement"]("button");
        ((_0x574bcf["type"] = "button"),
          (_0x574bcf["className"] =
            "material-option" + (_0xc6b968 === _0x582ae8["id"] ? "\x20active" : "")),
          _0x574bcf["setAttribute"](
            "aria-pressed",
            _0xc6b968 === _0x582ae8["id"] ? "true" : "false",
          ));
        let _0x576b4b = document["createElement"]("span");
        _0x576b4b["className"] = "material-swatch";
        let _0x16ec59 =
            _0x582ae8["textureHash"] &&
            (_0x1e5906["materials"]["assetUrl"](_0x582ae8["textureHash"]) ||
              (_0x582ae8["id"] === "marine-plywood" &&
                "data:" + _0x36d96d["mime"] + ";base64," + _0x36d96d["data"])),
          _0x19fb01 = _0x4574ba(_0x582ae8),
          _0x517311 = _0x161e7e(_0x582ae8, (_0x2e0ac0) => {
            _0x576b4b["style"]["background"] =
              "url(\x22" + _0x2e0ac0 + "\x22)\x20center\x20/\x20cover";
          });
        _0x576b4b["style"]["background"] = _0x19fb01
          ? "repeating-linear-gradient(" +
            (_0x19fb01 === "x" ? "0deg" : "90deg") +
            ",\x20#e8f7fb\x200\x202px,\x20#8faebc\x203px,\x20#fff\x204px,\x20#e8f7fb\x205px)"
          : _0x517311
            ? "url(\x22" + _0x517311 + "\x22)\x20center\x20/\x20cover"
            : _0x582ae8["baseMaterialId"] === "marine-plywood" &&
                _0x582ae8["id"] !== "marine-plywood"
              ? _0x582ae8["color"]
              : _0x16ec59
                ? "url(\x22" + _0x16ec59 + "\x22)\x20center\x20/\x20cover"
                : _0x582ae8["color"];
        let _0x18687f = document["createElement"]("span");
        ((_0x18687f["textContent"] =
          _0x582ae8["name"]["split"]("\x20·\x20")["slice"](0x1)["join"]("\x20·\x20") ||
          _0x582ae8["name"]),
          _0x574bcf["append"](_0x576b4b, _0x18687f),
          (_0x574bcf["onclick"] = () => {
            (_0x1e5906["materials"]["select"](_0x582ae8["id"]),
              (_0x5842f0 = _0x582ae8["id"]),
              _0x1e5906["tools"]["activate"]("paint"),
              _0x1e5906["ui"]["message"](
                "已选择\x20" + _0x582ae8["name"] + "；连续点击模型上色，Esc\x20退出",
              ),
              _0x29ce78["render"](_0x26316c, _0x582ae8["id"]));
          }),
          _0x5edb3b["append"](_0x574bcf));
      }
      if (_0x51f773 === "亚克力" || _0x51f773 === "玻璃") {
        let _0x5df155 = _0x25c09a["find"](
            (_0x1daf03) =>
              _0x1daf03["id"] ===
              (_0x51f773 === "亚克力"
                ? _0x4574ba(_0x4c43a7)
                  ? _0x4c43a7["baseMaterialId"] || _0x4c43a7["id"]
                  : "acrylic-clear"
                : "glass-clear"),
          ),
          _0x839e6d = document["createElement"]("label");
        ((_0x839e6d["className"] = "material-tint-choice"),
          (_0x839e6d["textContent"] = "自定颜色"));
        let _0x45683c = document["createElement"]("input");
        _0x45683c["type"] = "color";
        let _0x4df641 = _0x25c09a["find"]((_0x198af9) => _0x198af9["id"] === _0xc6b968);
        ((_0x45683c["value"] =
          _0x4df641?.["baseMaterialId"] === _0x5df155["id"]
            ? _0x4df641["color"]
            : _0x5df155["color"]),
          _0x45683c["setAttribute"]("aria-label", "自定" + _0x51f773 + "颜色"),
          (_0x45683c["title"] = "选择" + _0x51f773 + "颜色，保持原透明度"),
          (_0x45683c["onchange"] = async () => {
            try {
              _0x45683c["disabled"] = !0x0;
              let {
                  id: _0x49d47c,
                  name: _0x49f047,
                  ..._0x64a1f4
                } = { ..._0x5df155, baseMaterialId: _0x5df155["id"], color: _0x45683c["value"] },
                _0xd7b650 = await crypto["subtle"]["digest"](
                  "SHA-256",
                  new TextEncoder()["encode"](JSON["stringify"](_0x64a1f4)),
                ),
                _0x4ae6ee = [...new Uint8Array(_0xd7b650)]
                  ["slice"](0x0, 0x10)
                  ["map"]((_0x4f1c8c) => _0x4f1c8c["toString"](0x10)["padStart"](0x2, "0"))
                  ["join"](""),
                _0xd16041 = "user-color-" + _0x4ae6ee;
              (_0x1e5906["materials"]["register"]({
                ..._0x64a1f4,
                id: _0xd16041,
                name:
                  _0x51f773 +
                  "\x20·\x20" +
                  _0x45683c["value"]["toUpperCase"]() +
                  "\x20·\x20" +
                  Math["round"](_0x5df155["opacity"] * 0x64) +
                  "%\x20不透明",
              }),
                _0x1e5906["materials"]["select"](_0xd16041),
                _0x1e5906["tools"]["activate"]("paint"),
                _0x1e5906["ui"]["message"](
                  "已选择" + _0x51f773 + "颜色；连续点击模型上色，Esc\x20退出",
                ),
                _0x29ce78["render"](_0x26316c, _0xd16041));
            } catch (_0x1770b8) {
              _0x1e5906["ui"]["message"](_0x1770b8["message"], !0x0);
            } finally {
              _0x45683c["disabled"] = !0x1;
            }
          }),
          _0x839e6d["append"](_0x45683c));
        let _0x1cbbe3 = _0x1751d1["findIndex"]((_0x48724f) => _0x48724f["id"] === _0x5df155["id"]);
        _0x1cbbe3 >= 0x0 &&
          _0x5edb3b["insertBefore"](_0x839e6d, _0x5edb3b["children"][_0x1cbbe3 + 0x1] || null);
      }
      let _0x3c1119 = document["createElement"]("select");
      (_0x3c1119["setAttribute"]("aria-label", "当前材质"), (_0x3c1119["hidden"] = !0x0));
      for (let _0x3c0a6a of _0x25c09a) {
        let _0x25a200 = document["createElement"]("option");
        ((_0x25a200["value"] = _0x3c0a6a["id"]),
          (_0x25a200["textContent"] = _0x3c0a6a["name"]),
          _0x3c1119["append"](_0x25a200));
      }
      _0x3c1119["value"] = _0xc6b968 || "";
      let _0x3f9491 = document["createElement"]("button");
      ((_0x3f9491["textContent"] = "应用到选中对象"),
        (_0x3f9491["disabled"] = !_0x218a36["length"]),
        (_0x3f9491["onclick"] = () => {
          try {
            let _0x1501ac = D(_0x1e5906)["map"]((_0x4e579a) => _0x4e579a["id"]);
            if (_0x3c1119["value"]) {
              let _0x48ff8c = _0x1e5906["materials"]["get"](_0x3c1119["value"]),
                _0x47d5d8 = _0x48ff8c["baseMaterialId"] || _0x48ff8c["id"],
                _0x1361b5 =
                  !!_0x4574ba(_0x48ff8c) ||
                  _0x47d5d8["startsWith"]("acrylic-") ||
                  _0x47d5d8["startsWith"]("glass-");
              for (let _0x2dc27e of D(_0x1e5906)) {
                let _0x391492 = _0x39c455["definitions"]?.[_0x2dc27e["componentId"]];
                if (_0x1361b5 && (_0x391492?.["doorSpec"] || _0x391492?.["drawerSpec"])) {
                  let _0x575966 = _0x391492["meshData"]?.["parts"] || [],
                    _0x2986f6 = !0x1;
                  for (let [_0x3f22c0, _0x59b0b1] of _0x575966["entries"]())
                    _0x59b0b1["material"] === "acrylic" &&
                      (_0x1e5906["materials"]["assign"](
                        [_0x2dc27e["id"]],
                        _0x3c1119["value"],
                        _0x3f22c0,
                      ),
                      (_0x2986f6 = !0x0));
                  _0x2986f6 ||
                    _0x1e5906["materials"]["assign"]([_0x2dc27e["id"]], _0x3c1119["value"]);
                } else _0x1e5906["materials"]["assign"]([_0x2dc27e["id"]], _0x3c1119["value"]);
              }
              _0x1e5906["ui"]["message"]("已应用材质：" + _0x3c1119["value"]);
            } else
              (_0x1e5906["materials"]["clear"](_0x1501ac),
                _0x1e5906["ui"]["message"]("已恢复对象原色"));
            _0x1e5906["ui"]["refresh"]();
          } catch (_0x4925ed) {
            _0x1e5906["ui"]["message"](_0x4925ed["message"], !0x0);
          }
        }));
      let _0x787b13 = document["createElement"]("button");
      ((_0x787b13["textContent"] = "恢复对象原色"),
        (_0x787b13["disabled"] =
          !_0x218a36["length"] ||
          !_0x218a36["some"]((_0x1d9273) => _0x1d9273["materialId"] || _0x1d9273["partMaterials"])),
        (_0x787b13["onclick"] = () => {
          try {
            (_0x1e5906["materials"]["clear"](D(_0x1e5906)["map"]((_0x2d77c5) => _0x2d77c5["id"])),
              _0x1e5906["ui"]["message"]("已恢复对象原色"),
              _0x1e5906["ui"]["refresh"]());
          } catch (_0x111c69) {
            _0x1e5906["ui"]["message"](_0x111c69["message"], !0x0);
          }
        }));
      let _0x1e412f = document["createElement"]("button");
      ((_0x1e412f["textContent"] = "导入贴图并绑定"),
        (_0x1e412f["disabled"] =
          !_0x3c1119["value"] || !!_0x4574ba(_0x1e5906["materials"]["get"](_0x3c1119["value"]))),
        (_0x1e412f["onclick"] = () => de(_0x1e5906, _0x3c1119["value"])));
      let _0xf2611c = (_0x5d56f1) => {
        let _0x88b08 = document["createElement"]("strong");
        return (
          (_0x88b08["className"] = "material-section-label"),
          (_0x88b08["textContent"] = _0x5d56f1),
          _0x88b08
        );
      };
      if (
        (_0x54fd81 || _0x26316c["append"](_0xf2611c("材质大类"), _0x28b51f), _0x51f773 === "颜色")
      ) {
        let _0x12e104 = document["createElement"]("div");
        _0x12e104["className"] = "material-color-editor";
        let _0x1376ef = document["createElement"]("p");
        ((_0x1376ef["className"] = "muted"),
          (_0x1376ef["textContent"] =
            "基材：" +
            (_0x4c43a7?.["name"] || "默认铝材") +
            "\x20·\x20当前不透明度\x20" +
            Math["round"]((_0x4c43a7?.["opacity"] ?? 0x1) * 0x64) +
            "%。选择具体材质后再调色；使用颜色会生成保留基材与贴图的新材质。"));
        let _0x3a4f35 = document["createElement"]("span");
        _0x3a4f35["className"] = "material-color-preview-pane";
        let _0x29d044 = document["createElement"]("span");
        ((_0x29d044["className"] = "material-color-preview"), _0x3a4f35["append"](_0x29d044));
        let _0x23a785 = document["createElement"]("input");
        ((_0x23a785["type"] = "color"), _0x23a785["setAttribute"]("aria-label", "选择颜色"));
        let _0x2d0450 = document["createElement"]("input");
        ((_0x2d0450["type"] = "text"),
          (_0x2d0450["maxLength"] = 0x7),
          _0x2d0450["setAttribute"]("aria-label", "颜色\x20HEX"));
        let _0x1740f1 = document["createElement"]("input");
        ((_0x1740f1["type"] = "range"),
          (_0x1740f1["min"] = "0"),
          (_0x1740f1["max"] = "100"),
          (_0x1740f1["step"] = "1"),
          _0x1740f1["setAttribute"]("aria-label", "不透明度百分比"));
        let _0x1b4893 = document["createElement"]("input");
        ((_0x1b4893["type"] = "number"),
          (_0x1b4893["min"] = "0"),
          (_0x1b4893["max"] = "100"),
          (_0x1b4893["step"] = "1"),
          _0x1b4893["setAttribute"]("aria-label", "不透明度百分比数值"));
        let _0x3c39f = () => {
            ((_0x23a785["value"] = _0x101d2d["hex"]),
              (_0x2d0450["value"] = _0x101d2d["hex"]["toUpperCase"]()),
              (_0x1740f1["value"] = String(_0x101d2d["opacity"])),
              (_0x1b4893["value"] = String(_0x101d2d["opacity"])),
              (_0x29d044["style"]["backgroundColor"] = _0x101d2d["hex"]),
              (_0x29d044["style"]["opacity"] = String(_0x101d2d["opacity"] / 0x64)));
          },
          _0x24b499 = (_0x3d29f3) =>
            /^#[0-9a-f]{6}$/i["test"](_0x3d29f3)
              ? ((_0x101d2d["hex"] = _0x3d29f3["toLowerCase"]()), _0x3c39f(), !0x0)
              : (_0x1e5906["ui"]["message"]("请输入\x20#RRGGBB\x20颜色值", !0x0), _0x3c39f(), !0x1),
          _0x1985f7 = (_0xe223c3) => {
            let _0x2b806d = Number(_0xe223c3);
            return !Number["isInteger"](_0x2b806d) || _0x2b806d < 0x0 || _0x2b806d > 0x64
              ? (_0x1e5906["ui"]["message"]("不透明度须为\x200–100%", !0x0), _0x3c39f(), !0x1)
              : ((_0x101d2d["opacity"] = _0x2b806d), _0x3c39f(), !0x0);
          };
        ((_0x23a785["oninput"] = () => _0x24b499(_0x23a785["value"])),
          (_0x2d0450["onchange"] = () => _0x24b499(_0x2d0450["value"]["trim"]())),
          (_0x1740f1["oninput"] = () => _0x1985f7(_0x1740f1["value"])),
          (_0x1b4893["onchange"] = () => _0x1985f7(_0x1b4893["value"])));
        let _0x525c1d = document["createElement"]("div");
        _0x525c1d["className"] = "material-color-palette";
        for (let _0x1082f3 of [
          "#ffffff",
          "#d9d9d9",
          "#888888",
          "#333333",
          "#000000",
          "#e53935",
          "#f57c00",
          "#fbc02d",
          "#43a047",
          "#00897b",
          "#1e88e5",
          "#3949ab",
          "#8e24aa",
          "#ad6e45",
          "#c9b08a",
        ]) {
          let _0x548307 = document["createElement"]("button");
          ((_0x548307["type"] = "button"),
            (_0x548307["style"]["backgroundColor"] = _0x1082f3),
            _0x548307["setAttribute"]("aria-label", "选择颜色\x20" + _0x1082f3),
            (_0x548307["title"] = _0x1082f3),
            (_0x548307["onclick"] = () => _0x24b499(_0x1082f3)),
            _0x525c1d["append"](_0x548307));
        }
        let _0x315932 = document["createElement"]("button");
        ((_0x315932["type"] = "button"),
          (_0x315932["textContent"] = "使用颜色"),
          (_0x315932["onclick"] = async () => {
            try {
              let _0x4874ef = _0x2d0450["value"]["trim"](),
                _0x948442 = _0x1b4893["value"];
              if (!_0x24b499(_0x4874ef) || !_0x1985f7(_0x948442)) return;
              _0x315932["disabled"] = !0x0;
              let _0x915607 =
                  _0x4c43a7 ||
                  _0x25c09a["find"]((_0x134495) => _0x134495["id"] === "aluminum-natural"),
                {
                  id: _0x4fbd47,
                  name: _0x35f94f,
                  ..._0x4482de
                } = {
                  ..._0x915607,
                  baseMaterialId: _0x915607["baseMaterialId"] || _0x915607["id"],
                  color: _0x101d2d["hex"],
                  opacity: _0x101d2d["opacity"] / 0x64,
                },
                _0x47b5c8 = await crypto["subtle"]["digest"](
                  "SHA-256",
                  new TextEncoder()["encode"](JSON["stringify"](_0x4482de)),
                ),
                _0x192611 = [...new Uint8Array(_0x47b5c8)]
                  ["slice"](0x0, 0x10)
                  ["map"]((_0x3f299a) => _0x3f299a["toString"](0x10)["padStart"](0x2, "0"))
                  ["join"](""),
                _0x380148 = "user-color-" + _0x192611;
              (_0x1e5906["materials"]["register"]({
                ..._0x4482de,
                id: _0x380148,
                name:
                  _0x915607["name"]["split"]("\x20·\x20")[0x0] +
                  "\x20·\x20" +
                  _0x101d2d["hex"]["toUpperCase"]() +
                  "\x20·\x20" +
                  _0x101d2d["opacity"] +
                  "%\x20不透明",
              }),
                _0x1e5906["materials"]["select"](_0x380148),
                _0x1e5906["tools"]["activate"]("paint"),
                _0x1e5906["ui"]["message"]("颜色材质已保存；点击模型上色，Esc\x20退出"),
                _0x29ce78["render"](_0x26316c, _0x380148));
            } catch (_0x53ce75) {
              _0x1e5906["ui"]["message"](_0x53ce75["message"], !0x0);
            } finally {
              _0x315932["disabled"] = !0x1;
            }
          }));
        let _0x28d047 = document["createElement"]("label");
        ((_0x28d047["className"] = "material-color-row"),
          _0x28d047["append"](document["createTextNode"]("基色"), _0x23a785, _0x2d0450));
        let _0xc00e48 = document["createElement"]("label");
        ((_0xc00e48["className"] = "material-color-row\x20material-opacity-row"),
          _0xc00e48["append"](
            document["createTextNode"]("不透明度\x200–100%"),
            _0x1740f1,
            _0x1b4893,
          ),
          _0x12e104["append"](_0x525c1d, _0x3a4f35, _0x28d047, _0xc00e48, _0x315932),
          _0x26316c["append"](_0xf2611c("颜色与不透明度"), _0x1376ef, _0x12e104, _0x3c1119),
          _0x3c39f());
      } else
        _0x26316c["append"](
          _0xf2611c("子类"),
          _0x27b569,
          _0xf2611c("具体材质\x20·\x20点击后在模型上连续上色"),
          _0x5edb3b,
          _0x3c1119,
        );
      let _0x1c262d = document["createElement"]("details");
      _0x1c262d["className"] = "material-advanced";
      let _0x2f0f03 = document["createElement"]("summary");
      ((_0x2f0f03["textContent"] = "选中对象与贴图设置"),
        _0x1c262d["append"](_0x2f0f03, _0x3f9491, _0x787b13, _0x1e412f),
        _0x26316c["append"](_0x1c262d));
      let _0x2c0ae0 = _0x25c09a["find"]((_0x157276) => _0x157276["id"] === _0x3c1119["value"]);
      if (_0x2c0ae0) {
        let _0x2d9063 = document["createElement"]("div");
        if (
          ((_0x2d9063["className"] = "muted"),
          (_0x2d9063["textContent"] =
            _0x2c0ae0["name"] +
            "\x20·\x20基色\x20" +
            _0x2c0ae0["color"] +
            "\x20·\x20金属度\x20" +
            _0x2c0ae0["metalness"] +
            "\x20·\x20粗糙度\x20" +
            _0x2c0ae0["roughness"] +
            (_0x4574ba(_0x2c0ae0)
              ? "\x20·\x20内置直纹示意"
              : _0x2c0ae0["textureHash"]
                ? "\x20·\x20已绑定贴图"
                : "")),
          _0x1c262d["append"](_0x2d9063),
          !_0x4574ba(_0x2c0ae0))
        )
          for (let [_0x41e94a, _0x26db01, _0x13ebf0, _0x40ac1c] of [
            [
              "textureScale",
              _0x2c0ae0["textureScaleY"] === void 0x0 ? "贴图单元\x20mm" : "贴图宽度\x20mm",
              0.001,
              0x186a0,
            ],
            ...(_0x2c0ae0["textureScaleY"] === void 0x0
              ? []
              : [["textureScaleY", "贴图高度\x20mm", 0.001, 0x186a0]]),
            ["textureRotation", "贴图旋转\x20°", -0x168, 0x168],
          ]) {
            let _0x5cbd79 = document["createElement"]("label");
            _0x5cbd79["className"] = "property-row";
            let _0xb80124 = document["createElement"]("span");
            _0xb80124["textContent"] = _0x26db01;
            let _0x17c243 = document["createElement"]("input");
            ((_0x17c243["type"] = "number"),
              (_0x17c243["min"] = _0x13ebf0),
              (_0x17c243["max"] = _0x40ac1c),
              (_0x17c243["value"] = _0x2c0ae0[_0x41e94a]),
              _0x17c243["setAttribute"]("aria-label", _0x26db01),
              (_0x17c243["onchange"] = () => {
                let _0x13026a = Number(_0x17c243["value"]);
                if (
                  !Number["isFinite"](_0x13026a) ||
                  _0x13026a < _0x13ebf0 ||
                  _0x13026a > _0x40ac1c
                ) {
                  _0x1e5906["ui"]["message"]("贴图参数超出范围", !0x0);
                  return;
                }
                _0x1e5906["materials"]["register"]({ ..._0x2c0ae0, [_0x41e94a]: _0x13026a });
              }),
              _0x5cbd79["append"](_0xb80124, _0x17c243),
              _0x1c262d["append"](_0x5cbd79));
          }
      } else
        _0x218a36["length"] &&
          _0x26316c["append"](document["createTextNode"]("当前对象保留工程原色"));
      let _0x4c6a9c = document["createElement"]("button");
      ((_0x4c6a9c["textContent"] = "新建材质…"),
        (_0x4c6a9c["onclick"] = async () => {
          let _0x55d0ed = await _0x1e5906["ui"]["form"]({
            title: "新建材质",
            fields: [
              { name: "id", label: "ID（英文）", type: "text", value: "material-custom" },
              { name: "name", label: "名称", type: "text", value: "自定义材质" },
              { name: "color", label: "基色", type: "text", value: "#b8bec2" },
              { name: "metalness", label: "金属度", value: 0.2, min: 0x0, max: 0x1 },
              { name: "roughness", label: "粗糙度", value: 0.65, min: 0.04, max: 0x1 },
              { name: "opacity", label: "不透明度（0–100%）", value: 0x64, min: 0x0, max: 0x64 },
            ],
          });
          if (_0x55d0ed)
            try {
              let _0x202e2a = Number(_0x55d0ed["opacity"]);
              if (!Number["isFinite"](_0x202e2a) || _0x202e2a < 0x0 || _0x202e2a > 0x64)
                throw Error("不透明度须为\x200–100%");
              (_0x1e5906["materials"]["register"]({
                ..._0x55d0ed,
                metalness: Number(_0x55d0ed["metalness"]),
                roughness: Number(_0x55d0ed["roughness"]),
                opacity: _0x202e2a / 0x64,
              }),
                _0x1e5906["ui"]["message"]("材质已注册到当前工程"),
                _0x1e5906["ui"]["refresh"]());
            } catch (_0x5db3d5) {
              _0x1e5906["ui"]["message"](_0x5db3d5["message"], !0x0);
            }
        }),
        _0x1c262d["append"](_0x4c6a9c));
      let _0x3e9879 = document["createElement"]("p");
      ((_0x3e9879["className"] = "muted"),
        (_0x3e9879["textContent"] =
          "工程材质\x20" +
          Object["keys"](_0x39c455["materials"] || {})["length"] +
          "\x20个；选择高亮使用显示叠加，不覆盖材质。"),
        _0x26316c["append"](_0x3e9879));
    },
  };
  (_0x1e5906["registerPanel"](_0x29ce78),
    _0x1e5906["on"]("material-current", (_0x1c4f81) => {
      _0x10ebbc?.["isConnected"] && _0x29ce78["render"](_0x10ebbc, _0x1c4f81);
    }),
    _0x1e5906["on"]("selection", () => {
      _0x10ebbc?.["isConnected"] && _0x29ce78["render"](_0x10ebbc);
    }));
}
export { ge as activate };
