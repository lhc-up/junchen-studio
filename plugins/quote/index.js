import { b as _0x53bf96 } from "../../dist/chunks/chunk-G27R63UJ.js";
import "../../dist/chunks/chunk-MDXOG4FA.js";
import "../../dist/chunks/chunk-7IOVTHGN.js";
import "../../dist/chunks/chunk-T6ASGOGU.js";
import "../../dist/chunks/chunk-U5YWWNPE.js";
import "../../dist/chunks/chunk-XYOAIZ5Y.js";
import { m as _0x136214 } from "../../dist/chunks/chunk-XMH4N5LU.js";
import "../../dist/chunks/chunk-EI7TSDDX.js";
import "../../dist/chunks/chunk-T7GLXWM6.js";
import { I as _0x1cb541 } from "../../dist/chunks/chunk-WOMNMX6Q.js";
import "../../dist/chunks/chunk-EFCIVH6J.js";
import "../../dist/chunks/chunk-GISH4TRA.js";
import "../../dist/chunks/chunk-FDZ32DBG.js";
import "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
var Q = (_0x488540) => Math["round"](_0x488540 * 0x3e8) / 0x3e8,
  W = (_0x595eef) => [
    Math["max"](..._0x595eef["map"]((_0x182468) => _0x182468[0x0])) -
      Math["min"](..._0x595eef["map"]((_0x2e7554) => _0x2e7554[0x0])),
    Math["max"](..._0x595eef["map"]((_0xe0249c) => _0xe0249c[0x1])) -
      Math["min"](..._0x595eef["map"]((_0x12a4ce) => _0x12a4ce[0x1])),
  ],
  K = (..._0x4f14a2) => _0x4f14a2["find"]((_0x2f7ab6) => _0x2f7ab6 && _0x2f7ab6 !== "—") || null,
  J = (_0x29cad9, _0x5ab4bf, _0x494f5a) => ({
    sku: K(_0x5ab4bf?.["code"], _0x29cad9["code"], _0x494f5a?.["sku"]),
    kind: _0x29cad9["kind"] || null,
    series: K(
      _0x29cad9["accessorySeries"],
      _0x494f5a?.["cubeConnectorSeries"],
      _0x494f5a?.["sliderSeries"],
      _0x494f5a?.["shelfSupportSeries"],
      _0x494f5a?.["boardFastenerSeries"],
    ),
    productCode: _0x494f5a?.["cornerBracketProductCode"] || null,
    unit: _0x29cad9["unit"] || null,
    catalogKey: K(_0x5ab4bf?.["catalogKey"], _0x29cad9["catalogKey"]),
    sourceKey: _0x29cad9["sourceKey"],
    sourceMemberId: _0x5ab4bf?.["id"] || null,
  }),
  R = (_0x120637) => {
    let _0x1129a6 = String(_0x120637 || "")["match"](/(\d+(?:\.\d+)?)\s*[×xX]\s*(\d+(?:\.\d+)?)/);
    if (!_0x1129a6) return "";
    let _0x50c2ac = "" + Number(_0x1129a6[0x1]) + Number(_0x1129a6[0x2]);
    return new Set(["2020", "2040", "3030", "3060", "3090", "4040", "4080", "6060", "8080"])["has"](
      _0x50c2ac,
    )
      ? _0x50c2ac
      : "";
  },
  T = (_0x5117bd, _0x52e9c1) => {
    if (!_0x52e9c1?.["length"]) return _0x5117bd;
    let _0x4bf9ae = new Map(
      (_0x5117bd || [])["map"]((_0x2630d9) => [_0x2630d9["name"], { ..._0x2630d9 }]),
    );
    for (let _0x29f3da of _0x52e9c1) {
      let _0x13f9cb = Number(_0x29f3da["quantity"]) || 0x0;
      if (!_0x29f3da?.["name"] || _0x13f9cb <= 0x0) continue;
      let _0x4bf4eb = _0x4bf9ae["get"](_0x29f3da["name"]);
      _0x4bf4eb
        ? (_0x4bf4eb["quantity"] += _0x13f9cb)
        : _0x4bf9ae["set"](_0x29f3da["name"], { name: _0x29f3da["name"], quantity: _0x13f9cb });
    }
    return [..._0x4bf9ae["values"]()];
  },
  U = (_0x468b79, _0x5731dd, _0x4401b5) => {
    let _0x48b3ee = (_0x468b79["machiningItems"] || [])["filter"](
      (_0x836629) =>
        _0x836629["memberId"] === _0x5731dd["id"] ||
        (_0x468b79["members"]["length"] === 0x1 && !_0x836629["memberId"]),
    );
    if (_0x48b3ee["length"]) {
      let _0x13d1a1 = new Map(),
        _0x42a413 = (_0x49dfb9, _0x5504a9) => {
          _0x5504a9 > 0x0 &&
            _0x13d1a1["set"](_0x49dfb9, (_0x13d1a1["get"](_0x49dfb9) || 0x0) + _0x5504a9);
        };
      for (let _0x46c126 of _0x48b3ee)
        _0x46c126["kind"] === "tapAnnotation"
          ? _0x42a413("攻丝", 0x1)
          : _0x46c126["kind"] === "counterbore"
            ? _0x42a413("沉头孔", 0x1)
            : _0x46c126["kind"] === "throughHole" || _0x46c126["kind"] === "accessHole"
              ? _0x42a413("通孔", 0x1)
              : _0x46c126["kind"] === "crossBlind" && _0x42a413("打孔", 0x1);
      return [..._0x13d1a1["entries"]()]["map"](([_0x369bc3, _0x3db1f4]) => ({
        name: _0x369bc3,
        quantity: _0x3db1f4 * _0x4401b5,
      }));
    }
    let _0x41a0d8 = String(_0x468b79["machiningPlan"] || "");
    if (!_0x41a0d8) return [];
    let _0x1e1b34 = [];
    _0x41a0d8["includes"]("两端攻丝")
      ? _0x1e1b34["push"]({ name: "攻丝", quantity: 0x2 * _0x4401b5 })
      : _0x41a0d8["includes"]("单端攻丝") &&
        _0x1e1b34["push"]({ name: "攻丝", quantity: _0x4401b5 });
    let _0x564772 = _0x41a0d8["match"](/沉孔\s*(\d+)\s*孔/);
    _0x564772 &&
      _0x1e1b34["push"]({ name: "沉头孔", quantity: Number(_0x564772[0x1]) * _0x4401b5 });
    let _0x5f5104 = _0x41a0d8["match"](/通孔\s*(\d+)\s*孔/);
    return (
      _0x5f5104 &&
        _0x1e1b34["push"]({ name: "通孔", quantity: Number(_0x5f5104[0x1]) * _0x4401b5 }),
      _0x1e1b34
    );
  },
  A = (_0x5c93ec, _0x310788) => {
    let _0x375b65 = new Map();
    for (let _0x457961 of _0x5c93ec) {
      let _0x2b1dec = JSON["stringify"](_0x310788["map"]((_0x3656e5) => _0x457961[_0x3656e5]));
      _0x375b65["has"](_0x2b1dec) ||
        _0x375b65["set"](_0x2b1dec, {
          ..._0x457961,
          quantity: 0x0,
          sample_names: [],
          ...(_0x457961["processes"] ? { processes: [] } : {}),
        });
      let _0x446ad2 = _0x375b65["get"](_0x2b1dec);
      ((_0x446ad2["quantity"] += _0x457961["quantity"]),
        _0x457961["sample_names"] &&
          _0x446ad2["sample_names"]["push"](..._0x457961["sample_names"]["slice"](0x0, 0x3)),
        _0x457961["processes"]?.["length"] &&
          (_0x446ad2["processes"] = T(_0x446ad2["processes"], _0x457961["processes"])));
    }
    return [..._0x375b65["values"]()]["map"]((_0x421c86) => ({
      ..._0x421c86,
      sample_names: _0x421c86["sample_names"]?.["slice"](0x0, 0x3),
    }));
  },
  V = (_0x24c67c, _0x298db2, _0x17040d, _0x14ba28) => {
    if (_0x24c67c["parentId"]) {
      let _0x4c6873 = _0x14ba28["get"](_0x24c67c["id"]);
      return _0x4c6873
        ? [...W(_0x4c6873["polygon"]), _0x4c6873["thickness"]]
        : Array["isArray"](_0x24c67c["size"]) && _0x24c67c["size"]["length"] === 0x3
          ? _0x24c67c["size"]
          : null;
    }
    let _0x59e3b9 = (_0x298db2["scale"] || [0x1, 0x1, 0x1])["map"](Math["abs"]);
    return _0x298db2["type"] === "panel"
      ? _0x298db2["size"]?.["map"]((_0x41d119, _0x128d63) => _0x41d119 * _0x59e3b9[_0x128d63])
      : _0x298db2["type"] === "face" && _0x298db2["polygon"]?.["length"]
        ? [
            ...W(_0x298db2["polygon"])["map"](
              (_0x2592ab, _0x3e020c) => _0x2592ab * _0x59e3b9[_0x3e020c],
            ),
            Math["abs"](_0x298db2["depth"]) * _0x59e3b9[0x2],
          ]
        : _0x17040d?.["kind"] === "board"
          ? _0x17040d["bounds"]?.["size"]?.["map"](
              (_0x1d0c5c, _0x4198ab) => _0x1d0c5c * _0x59e3b9[_0x4198ab],
            )
          : null;
  };
function O(_0x160bc7, _0x602f5e = "model") {
  if (!["model", "selection"]["includes"](_0x602f5e)) throw Error("报价扫描范围无效");
  let _0x2b8c1f = _0x160bc7["document"]["read"](),
    _0x24e0d4 = new Set(_0x160bc7["document"]["selection"]());
  if (_0x602f5e === "selection" && !_0x24e0d4["size"])
    throw Error("当前没有选择对象，请先在模型里选中要报价的零件");
  let _0x34acd8 = _0x2b8c1f["entities"]["filter"](
      (_0x60662) =>
        !_0x60662["hidden"] && (_0x602f5e === "model" || _0x24e0d4["has"](_0x60662["id"])),
    ),
    _0x4a6c6d = new Map(_0x34acd8["map"]((_0x26fce8) => [_0x26fce8["id"], _0x26fce8])),
    _0x2bac67 = [..._0x4a6c6d["keys"]()],
    _0x493b6b = _0x53bf96(_0x2b8c1f, {
      recipes: _0x160bc7["viewport"]["app"]["connectionRecipes"],
      entityIds: _0x2bac67,
    }),
    _0x107f0a = new Map();
  for (let _0x4162d2 of _0x34acd8) {
    let _0x328125 = _0x2b8c1f["definitions"]?.[_0x4162d2["componentId"]];
    if (!(
      !_0x328125?.["drawerSpec"] ||
      !(
        _0x328125["drawerSpec"]["productionRecipe"] ||
        _0x328125["meshData"]?.["parts"]?.["some"]((_0x1c0572) => _0x1c0572["productionBoard"])
      )
    )) {
      for (let _0x5ee975 of _0x1cb541(_0x328125, _0x4162d2))
        _0x107f0a["set"](_0x5ee975["id"], _0x5ee975);
    }
  }
  let _0x92bfe1 = [],
    _0x3db6fb = [],
    _0x26a220 = [],
    _0x2f390a = new Set(),
    _0x5bb1ac = [];
  for (let _0x5760af of _0x493b6b["rows"]) {
    for (let _0x5ed939 of _0x5760af["members"]) {
      let _0xd21af7 = _0x5760af["sourceKey"] + ":" + _0x5ed939["id"];
      if (_0x2f390a["has"](_0xd21af7)) continue;
      _0x2f390a["add"](_0xd21af7);
      let _0x2c633d = _0x4a6c6d["get"](_0x5ed939["parentId"] || _0x5ed939["id"]);
      if (!_0x2c633d) continue;
      let _0x38fff9 = _0x5760af["memberQuantities"]["get"](_0x5ed939["id"]) || 0x0;
      if (_0x38fff9 <= 0x0) continue;
      let _0x25121f = _0x2b8c1f["definitions"]?.[_0x2c633d["componentId"]],
        _0x3457b5 =
          _0x5ed939["partNumber"] ||
          _0x2c633d["partNumber"] ||
          _0x2c633d["name"] ||
          _0x5760af["name"],
        _0x37b05d =
          [
            _0x5760af["code"] && _0x5760af["code"] !== "—" ? _0x5760af["code"] : null,
            _0x5760af["material"],
          ]
            ["filter"](Boolean)
            ["join"]("\x20") || "材质未确认";
      if ((_0x5bb1ac["push"](_0x3457b5), _0x5760af["section"] === "profiles")) {
        let _0x2a59c4 =
            _0x5ed939["lengthMm"] ||
            _0x5ed939["length"] ||
            _0x2c633d["length"] ||
            _0x5760af["lengthMm"],
          _0x250ea7 =
            _0x5ed939["stockName"] ||
            _0x5760af["stockName"] ||
            _0x25121f?.["bounds"]?.["size"]?.["slice"](0x0, 0x2)["map"](Q)["join"]("×") ||
            "",
          _0x24dc55 = [R(_0x250ea7), _0x250ea7, _0x5ed939["material"] || _0x5760af["material"]]
            ["filter"](Boolean)
            ["join"]("\x20"),
          _0x31768e = U(_0x5760af, _0x5ed939, _0x38fff9);
        Number["isFinite"](_0x2a59c4) && _0x2a59c4 > 0x0
          ? _0x92bfe1["push"]({
              material: _0x24dc55 || _0x37b05d,
              length: Q(_0x2a59c4),
              section: _0x250ea7,
              quantity: _0x38fff9,
              sample_names: [_0x3457b5],
              ...(_0x31768e["length"] ? { processes: _0x31768e } : {}),
            })
          : _0x26a220["push"]({
              material: _0x37b05d,
              definition: _0x3457b5,
              length: 0x0,
              width: 0x0,
              height: 0x0,
              quantity: _0x38fff9,
              is_hardware: !0x1,
            });
      } else {
        if (_0x5760af["section"] === "boards") {
          let _0x1c13a7 = V(_0x5ed939, _0x2c633d, _0x25121f, _0x107f0a);
          if (
            _0x1c13a7?.["length"] === 0x3 &&
            _0x1c13a7["every"]((_0x209fd4) => Number["isFinite"](_0x209fd4) && _0x209fd4 > 0x0)
          ) {
            let [_0x28d1c6, _0x237376] = _0x1c13a7["slice"](0x0, 0x2)["sort"](
              (_0x896d02, _0x45850d) => _0x45850d - _0x896d02,
            );
            _0x3db6fb["push"]({
              material: _0x5760af["material"] || _0x37b05d,
              length: Q(_0x28d1c6),
              width: Q(_0x237376),
              thickness: Q(_0x1c13a7[0x2]),
              quantity: _0x38fff9,
            });
          } else
            _0x26a220["push"]({
              material: _0x37b05d,
              definition: _0x3457b5,
              length: 0x0,
              width: 0x0,
              height: 0x0,
              quantity: _0x38fff9,
              is_hardware: !0x1,
            });
        } else {
          let _0x4c0098 =
            _0x5760af["kind"] === "shaft-guard-rod" &&
            Number["isFinite"](_0x5760af["lengthMm"]) &&
            _0x5760af["lengthMm"] > 0x0
              ? Q(_0x5760af["lengthMm"])
              : 0x0;
          _0x26a220["push"]({
            material: _0x5760af["material"] || _0x37b05d,
            definition: _0x5760af["accessorySpec"] || _0x5760af["name"] || _0x3457b5,
            length: _0x4c0098,
            width: 0x0,
            height: 0x0,
            quantity: _0x38fff9,
            is_hardware: !0x0,
            ...J(_0x5760af, _0x5ed939, _0x25121f),
          });
        }
      }
    }
    for (let _0x4e0fa3 of _0x5760af["records"]) {
      let _0x1d64ea = _0x5760af["sourceKey"] + ":" + _0x4e0fa3["id"];
      if (_0x2f390a["has"](_0x1d64ea)) continue;
      _0x2f390a["add"](_0x1d64ea);
      let _0x6cdebf = _0x5760af["recordQuantities"]["get"](_0x4e0fa3["id"]) || 0x0;
      _0x6cdebf <= 0x0 ||
        _0x26a220["push"]({
          material: _0x5760af["material"] || "材质未确认",
          definition: _0x5760af["accessorySpec"] || _0x5760af["name"] || "计划配件",
          length: 0x0,
          width: 0x0,
          height: 0x0,
          quantity: _0x6cdebf,
          is_hardware: !0x0,
          ...J(_0x5760af, null, null),
          sourceMemberId: _0x4e0fa3["id"],
        });
    }
  }
  let _0x3eef21 = A(_0x92bfe1, ["material", "length", "section"]),
    _0x4134d5 = A(_0x3db6fb, ["material", "length", "width", "thickness"]),
    _0x16af7c = A(_0x26a220, [
      "material",
      "definition",
      "length",
      "width",
      "height",
      "is_hardware",
      "sku",
      "kind",
      "series",
      "productCode",
      "unit",
      "catalogKey",
      "sourceKey",
    ]),
    _0x136494 = (_0x3cc31e) =>
      _0x3cc31e["reduce"]((_0x2f1ef2, _0x4c94fe) => _0x2f1ef2 + _0x4c94fe["quantity"], 0x0);
  return {
    profiles: _0x3eef21,
    boards: _0x4134d5,
    unknown: _0x16af7c,
    stats: {
      part_count: _0x136494(_0x3eef21) + _0x136494(_0x4134d5) + _0x136494(_0x16af7c),
      profile_count: _0x3eef21["length"],
      board_count: _0x4134d5["length"],
      unknown_count: _0x136494(_0x16af7c["filter"]((_0x2c1e14) => !_0x2c1e14["is_hardware"])),
      hardware_count: _0x136494(_0x16af7c["filter"]((_0x395faa) => _0x395faa["is_hardware"])),
      empty_group_count: 0x0,
      skipped_count: 0x0,
    },
  };
}
var X = new Set([
    "ready",
    "saveQuote",
    "scanModel",
    "compute",
    "saveSettings",
    "restoreCatalog",
    "export",
    "pickFolder",
    "openPath",
  ]),
  z = null;
function G(_0x9a0a18) {
  if (z?.["open"]) return (z["focus"](), z);
  let _0x4d950d = _0x9a0a18["viewport"]["app"],
    _0x4f16b4 = _0x136214("iframe", { class: "quote-iframe", title: "铝型材报价表六页工作区" }),
    _0x13401b = _0x136214("p", { class: "quote-login-message", role: "status" }),
    _0x195cdc = _0x136214("div", { class: "quote-workspace" }, _0x4f16b4, _0x13401b),
    _0x19ea73 = _0x9a0a18["ui"]["dialog"]("报价表生成器", _0x195cdc, { width: 0x4c4, modal: !0x1 });
  ((z = _0x19ea73),
    _0x19ea73["classList"]["add"]("quote-dialog"),
    (_0x19ea73["dataset"]["modal"] = "false"));
  let _0x576686 = !0x1,
    _0x5b6979 = !0x1,
    _0x5d3c32 = 0x0,
    _0x4ca6ef = 0x0,
    _0xfc1a13 = 0x0,
    _0x361934 = Promise["resolve"](),
    _0x123a99 = (_0x177479) => {
      ((_0x5b6979 = !0x1),
        _0x5d3c32++,
        _0x4ca6ef++,
        (_0x4f16b4["hidden"] = !0x0),
        _0x4f16b4["removeAttribute"]("src"),
        (_0x13401b["hidden"] = !0x1),
        (_0x13401b["textContent"] = _0x177479 || "报价服务暂不可用"));
    },
    _0x5300c9 = (_0xf162de) => {
      ((_0x5b6979 = !0x0),
        _0x5d3c32++,
        (_0x13401b["hidden"] = !0x0),
        (_0x13401b["textContent"] = ""),
        (_0x4f16b4["hidden"] = !0x1),
        (_0x4f16b4["src"] = "/assets/quote/dialog.html"));
    },
    _0x495d41 = (_0x151429, _0x54e730) => {
      !_0x576686 &&
        _0x5b6979 &&
        _0x151429 &&
        _0x4f16b4["contentWindow"] &&
        _0x4f16b4["contentWindow"]["postMessage"](
          { channel: "quote-host", method: _0x151429, payload: _0x54e730 },
          location["origin"],
        );
    },
    _0x30fb82 = (_0x468d72) => {
      if (
        _0x576686 ||
        !_0x5b6979 ||
        _0x468d72["origin"] !== location["origin"] ||
        _0x468d72["source"] !== _0x4f16b4["contentWindow"] ||
        _0x468d72["data"]?.["channel"] !== "quote-ui" ||
        !X["has"](_0x468d72["data"]["cmd"])
      )
        return;
      let { cmd: _0x5450cb, payload: _0x48e796 } = _0x468d72["data"],
        _0x4d89de = _0x5d3c32,
        _0x38049a = _0x4d950d["projectEpoch"] || 0x0,
        _0x1901d6 = _0x5450cb === "compute" ? ++_0x4ca6ef : null,
        _0x516ec5 = _0x5450cb === "scanModel" ? ++_0xfc1a13 : null,
        _0x411024 = _0x4d950d["doc"]["state"],
        _0xd28f97 =
          _0x5450cb === "scanModel" && _0x48e796 === "selection"
            ? JSON["stringify"](_0x9a0a18["document"]["selection"]())
            : null,
        _0x3f5a02 = async () => {
          if (!(
            _0x576686 ||
            !_0x5b6979 ||
            _0x4d89de !== _0x5d3c32 ||
            _0x38049a !== (_0x4d950d["projectEpoch"] || 0x0)
          ))
            try {
              if (
                _0x5450cb === "saveQuote" &&
                _0x48e796?.["sourceProjectId"] !== _0x4d950d["doc"]["state"]["licenseProjectId"]
              )
                throw Error("报价草稿来源工程已变化，请重新打开报价");
              let _0x229ca4 = _0x5450cb === "scanModel" ? O(_0x9a0a18, _0x48e796) : null,
                _0x4fd718 = await window["desktop"]["quoteAction"](_0x5450cb, _0x48e796, _0x229ca4);
              if (
                _0x576686 ||
                !_0x5b6979 ||
                _0x4d89de !== _0x5d3c32 ||
                _0x38049a !== (_0x4d950d["projectEpoch"] || 0x0) ||
                (_0x1901d6 !== null && _0x1901d6 !== _0x4ca6ef) ||
                (_0x516ec5 !== null && _0x516ec5 !== _0xfc1a13)
              )
                return;
              if (
                _0x5450cb === "scanModel" &&
                (_0x4d950d["doc"]["state"] !== _0x411024 ||
                  (_0xd28f97 !== null &&
                    _0xd28f97 !== JSON["stringify"](_0x9a0a18["document"]["selection"]())))
              ) {
                _0x495d41("bridgeError", { message: "模型或选集已变化，请重新扫描报价" });
                return;
              }
              _0x495d41(
                _0x4fd718["method"],
                _0x5450cb === "ready" && _0x4fd718["method"] === "loadSettings"
                  ? {
                      ..._0x4fd718["payload"],
                      sourceProjectId: _0x4d950d["doc"]["state"]["licenseProjectId"],
                    }
                  : _0x4fd718["payload"],
              );
            } catch (_0x3f1fb6) {
              if (
                _0x576686 ||
                _0x4d89de !== _0x5d3c32 ||
                _0x38049a !== (_0x4d950d["projectEpoch"] || 0x0)
              )
                return;
              _0x495d41("bridgeError", { message: _0x3f1fb6["message"] });
            }
        };
      _0x5450cb === "saveQuote"
        ? (_0x361934 = _0x361934["then"](_0x3f5a02, _0x3f5a02))
        : _0x3f5a02();
    };
  addEventListener("message", _0x30fb82);
  let _0x2dc608 = _0x9a0a18["on"]("project-context", () => {
      _0x19ea73["open"] && _0x19ea73["close"]();
    });
  (_0x19ea73["addEventListener"]("close", () => {
      ((_0x576686 = !0x0),
        _0x5d3c32++,
        _0xfc1a13++,
        z === _0x19ea73 && (z = null),
        removeEventListener("message", _0x30fb82),
        _0x2dc608(),
        _0x4f16b4["removeAttribute"]("src"));
    }),
    _0x5300c9(null));
  return _0x19ea73;
}
function ne(_0x3f83a4) {
  _0x3f83a4["registerCommand"]({
    id: "quote.open",
    label: "报价表生成器",
    execute: () => G(_0x3f83a4),
  });
}
export { ne as activate };
