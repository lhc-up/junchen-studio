import { a as _0x5ca137, b as _0x267400 } from "../../dist/chunks/chunk-G25HY3V5.js";
import {
  d as _0x1aa335,
  f as _0x485e90,
  h as _0x3f792e,
  i as _0x1c3843,
} from "../../dist/chunks/chunk-TTIPQKQA.js";
import { a as _0x1cec62 } from "../../dist/chunks/chunk-T7GLXWM6.js";
import { P as _0x33ccdd } from "../../dist/chunks/chunk-WOMNMX6Q.js";
import { a as _0xd6b979 } from "../../dist/chunks/chunk-EFCIVH6J.js";
import "../../dist/chunks/chunk-GISH4TRA.js";
import "../../dist/chunks/chunk-FDZ32DBG.js";
import "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
import * as _0x277cd9 from "three";
function D(_0x392e0b) {
  return (_0x5d2011) => {
    let _0x3594e1 = null,
      _0x1a7a12 = null,
      _0x1a8fa0 = null;
    function _0x4392d7() {
      let _0x323975 = new _0x277cd9["Vector3"](..._0x3594e1["point"]),
        _0x19f02a = new _0x277cd9["Vector3"](..._0x1a7a12["point"]),
        _0x373568 = _0x392e0b["model"]["entity"]("dimension", {
          name: "尺寸标注",
          endpoints: [_0x3594e1, _0x1a7a12],
          offset: _0x1a8fa0["toArray"](),
          unit: "mm",
          precision: 0x1,
          style: { color: "#164d72", lineWidth: 1.4, textSize: 0xd, arrowType: "slash" },
        });
      (_0x392e0b["document"]["transact"]("创建尺寸标注", (_0x4dfe9c) =>
        _0x4dfe9c["entities"]["push"](_0x373568),
      ),
        _0x392e0b["document"]["select"]([_0x373568["id"]]),
        (_0x3594e1 = _0x1a7a12 = _0x1a8fa0 = null),
        _0x5d2011["viewport"]["dimensions"]["setPreview"](null, null),
        _0x5d2011["input"]["clearAxis"](),
        _0x5d2011["ui"]["message"]("尺寸已创建，请选择下一组端点"));
    }
    return {
      defaultValue: "",
      hint: "选择两个端点\x20→\x20拉出尺寸线\x20→\x20单击确认；Enter\x20接受默认偏移；Esc\x20/\x20空格退出",
      move(_0x2304ec) {
        if (_0x1a7a12) {
          let _0x4d7c29 = new _0x277cd9["Vector3"](..._0x3594e1["point"]),
            _0x40d8db = new _0x277cd9["Vector3"](..._0x1a7a12["point"]);
          ((_0x1a8fa0 = _0x1c3843(
            _0x4d7c29,
            _0x40d8db,
            _0x5d2011["viewport"]["camera"],
            _0x5d2011["input"]["pointer"],
            _0x5d2011["viewport"]["el"]["clientWidth"],
            _0x5d2011["viewport"]["el"]["clientHeight"],
          )),
            _0x5d2011["viewport"]["dimensions"]["setPreview"](_0x3594e1, _0x1a7a12, _0x1a8fa0));
          return;
        }
        _0x3594e1 && _0x2304ec?.["point"]
          ? (_0x5d2011["viewport"]["dimensions"]["setPreview"](_0x3594e1, _0x2304ec),
            _0x5d2011["ui"]["setMeasureMode"]("标注"),
            _0x5d2011["ui"]["setMeasure"](
              new _0x277cd9["Vector3"](..._0x3594e1["point"])
                ["distanceTo"](_0x2304ec["point"])
                ["toFixed"](0x1),
            ))
          : (_0x5d2011["viewport"]["dimensions"]["setPreview"](null, null),
            _0x5d2011["ui"]["setMeasureMode"]("尺寸"));
      },
      up(_0xf611a2) {
        if (_0x1a7a12) {
          _0x4392d7();
          return;
        }
        if (!_0xf611a2?.["point"]) throw Error("没有可用的推断点");
        if (!_0x3594e1) {
          ((_0x3594e1 = _0x1aa335(_0x5d2011["viewport"], _0xf611a2)),
            _0x5d2011["ui"]["message"]("已记录第一个" + _0x3594e1["label"] + "，请选择第二个点"));
          return;
        }
        _0x1a7a12 = _0x1aa335(_0x5d2011["viewport"], _0xf611a2);
        let _0xedcea8 = new _0x277cd9["Vector3"](..._0x3594e1["point"]),
          _0x313611 = new _0x277cd9["Vector3"](..._0x1a7a12["point"]);
        if (_0xedcea8["distanceTo"](_0x313611) < 0.001)
          throw ((_0x1a7a12 = null), Error("两个尺寸端点不能重合"));
        ((_0x1a8fa0 = _0x3f792e(_0xedcea8, _0x313611, _0x5d2011["viewport"]["camera"], 0x28)),
          _0x5d2011["viewport"]["dimensions"]["setPreview"](_0x3594e1, _0x1a7a12, _0x1a8fa0),
          _0x5d2011["ui"]["message"]("移动鼠标拉出尺寸线，单击确认；Enter\x20使用默认位置"));
      },
      value() {
        if (!_0x1a7a12) throw Error("请先选择两个尺寸端点");
        _0x4392d7();
      },
      cancel() {
        ((_0x3594e1 = _0x1a7a12 = _0x1a8fa0 = null),
          _0x5d2011["viewport"]["dimensions"]["setPreview"](null, null),
          _0x5d2011["ui"]["setMeasureMode"]("尺寸"));
      },
      deactivate() {
        ((_0x3594e1 = _0x1a7a12 = _0x1a8fa0 = null),
          _0x5d2011["viewport"]["dimensions"]["setPreview"](null, null),
          _0x5d2011["ui"]["setMeasureMode"]("尺寸"));
      },
      suspend() {
        _0x5d2011["viewport"]["dimensions"]["setPreview"](null, null);
      },
    };
  };
}
function K(_0x24d3de) {
  return (_0x477000) => {
    let _0xa40ccb = () =>
        [..._0x477000["doc"]["selection"]]["filter"]((_0x13a85d) => {
          let _0x5e5e6b = _0x477000["doc"]["state"]["entities"]["find"](
            (_0x303edc) => _0x303edc["id"] === _0x13a85d,
          );
          return (
            _0x5e5e6b &&
            !_0x5e5e6b["hidden"] &&
            ["component", "panel", "line", "curve", "face"]["includes"](_0x5e5e6b["type"])
          );
        }),
      _0x5ddab9 = null,
      _0x5b7fe3 = null,
      _0x21e0a5 = null,
      _0x5e3109 = "net",
      _0x12c46f = _0xa40ccb(),
      _0x2f749e = null,
      _0x10997c = new Set(),
      _0xb5a1dd = () => {
        (_0x477000["viewport"]["dimensions"]["setBatchPreview"]([]),
          _0x477000["viewport"]["clearPreview"](),
          _0x477000["ui"]["setMeasureMode"]("尺寸"));
      },
      _0x405e7e = () =>
        _0x5ca137(_0x477000["doc"]["state"], _0x5ddab9["point"], _0x5b7fe3["point"], {
          selectedIds: _0x12c46f,
          editingGroup: _0x477000["editingGroup"],
          mode: _0x5e3109,
        }),
      _0x1343b1 = () => {
        let _0x1426df = _0x405e7e(),
          _0x29f184 = new _0x277cd9["Vector3"](..._0x5ddab9["point"]),
          _0x255ceb = new _0x277cd9["Vector3"](..._0x5b7fe3["point"]),
          _0x946307 =
            _0x21e0a5?.["length"]() > 0.1
              ? _0x21e0a5
              : _0x3f792e(_0x29f184, _0x255ceb, _0x477000["viewport"]["camera"], 0x28),
          _0x335cc9 = _0x946307["clone"]()["addScaledVector"](
            _0x946307["clone"]()["normalize"](),
            0x23,
          );
        return [..._0x1426df["spans"], _0x1426df["total"]]["map"]((_0x49b4e3) => {
          let _0x4fc0f4 =
              _0x49b4e3["a"]["distanceTo"](_0x29f184) < 0.01 && _0x5ddab9["ref"]
                ? structuredClone(_0x5ddab9)
                : structuredClone(_0x49b4e3["first"]),
            _0x20ec48 =
              _0x49b4e3["b"]["distanceTo"](_0x255ceb) < 0.01 && _0x5b7fe3["ref"]
                ? structuredClone(_0x5b7fe3)
                : structuredClone(_0x49b4e3["second"]),
            _0x54a75a = _0x49b4e3["kind"] === "total" ? _0x335cc9 : _0x946307,
            _0x1e8129 =
              _0x49b4e3["kind"] === "total"
                ? "总长尺寸"
                : _0x49b4e3["kind"] === "net"
                  ? "净空尺寸"
                  : "连续分段尺寸",
            _0x29caec = JSON["stringify"]([
              _0x49b4e3["kind"] === "total" ? "total" : _0x5e3109,
              _0x49b4e3["kind"],
              _0x4fc0f4["point"]["map"]((_0x5b745e) => Math["round"](_0x5b745e * 0x3e8)),
              _0x20ec48["point"]["map"]((_0x28a68f) => Math["round"](_0x28a68f * 0x3e8)),
              _0x54a75a["toArray"]()["map"]((_0xc2f18a) => Math["round"](_0xc2f18a * 0x3e8)),
            ]);
          return {
            name: _0x1e8129,
            endpoints: [_0x4fc0f4, _0x20ec48],
            offset: _0x54a75a["toArray"](),
            unit: "mm",
            precision: 0x1,
            style: { color: "#164d72", lineWidth: 1.4, textSize: 0xd, arrowType: "slash" },
            batchKey: _0x29caec,
          };
        });
      },
      _0x2c2cf4 = () => {
        if (!_0x5b7fe3) return;
        let _0x28eaa1 = _0x1343b1();
        (_0x477000["viewport"]["dimensions"]["setBatchPreview"](_0x28eaa1),
          _0x477000["ui"]["setMeasureMode"](_0x5e3109 === "net" ? "净空分段" : "连续分段"),
          _0x477000["ui"]["setMeasure"](_0x28eaa1["length"] - 0x1 + "\x20段\x20+\x20总长"));
      },
      _0x141ca6 = () => {
        if (!_0x5b7fe3) throw Error("请先选完批量尺寸基线");
        if (_0x477000["doc"]["state"] !== _0x2f749e) throw Error("工程已变化，请重新确定批量尺寸");
        let _0x1d1c81 = (_0x116648) =>
            _0x116648["toArray"]()["map"]((_0x10e879) => Math["round"](_0x10e879 * 0x3e8)),
          _0x11fc56 = new Set(
            _0x477000["doc"]["state"]["entities"]
              ["filter"]((_0x5d1d64) => _0x5d1d64["type"] === "dimension" && _0x5d1d64["batchKey"])
              ["map"]((_0x5c9285) => {
                try {
                  let [_0x251bce, _0x20939f] = JSON["parse"](_0x5c9285["batchKey"]),
                    _0x5c351c = _0x485e90(_0x5c9285, _0x477000["doc"]["state"]);
                  return _0x5c351c["broken"]
                    ? null
                    : JSON["stringify"]([
                        _0x251bce,
                        _0x20939f,
                        _0x1d1c81(_0x5c351c["a"]["point"]),
                        _0x1d1c81(_0x5c351c["b"]["point"]),
                        _0x5c9285["offset"]["map"]((_0x5c176e) => Math["round"](_0x5c176e * 0x3e8)),
                      ]);
                } catch {
                  return null;
                }
              })
              ["filter"](Boolean),
          ),
          _0x1bfa55 = _0x1343b1()["filter"](
            (_0x2cf427) => !_0x11fc56["has"](_0x2cf427["batchKey"]),
          );
        if (_0x1bfa55["length"]) {
          let _0x39f968 = _0x1bfa55["map"]((_0x105fb0) =>
            _0x24d3de["model"]["entity"]("dimension", _0x105fb0),
          );
          (_0x24d3de["document"]["transact"]("批量尺寸标注", (_0x1c3b33) =>
            _0x1c3b33["entities"]["push"](..._0x39f968),
          ),
            (_0x10997c = new Set(_0x39f968["map"]((_0x338f58) => _0x338f58["id"]))),
            _0x24d3de["document"]["select"](_0x39f968["map"]((_0x5f24c6) => _0x5f24c6["id"])));
        }
        (_0xb5a1dd(),
          (_0x5ddab9 = _0x5b7fe3 = _0x21e0a5 = null),
          (_0x2f749e = null),
          _0x477000["ui"]["message"](
            _0x1bfa55["length"]
              ? "已创建\x20" + _0x1bfa55["length"] + "\x20条批量尺寸"
              : "相同位置的尺寸已存在",
          ));
      };
    return {
      hint: "批量尺寸：选基线两点\x20→\x20拉出尺寸线\x20→\x20单击或\x20Enter；Tab\x20切换净空/连续分段",
      defaultValue: "",
      up(_0x44b19d) {
        if (_0x5b7fe3) {
          _0x141ca6();
          return;
        }
        if (!_0x44b19d?.["point"]) throw Error("请选择有效的基线端点");
        if (!_0x5ddab9) {
          _0x5ddab9 = _0x1aa335(_0x477000["viewport"], _0x44b19d);
          let _0x2c4c14 = [..._0x477000["doc"]["selection"]],
            _0x110bd7 = _0xa40ccb();
          ((_0x2c4c14["length"] > 0x0 &&
            _0x2c4c14["every"]((_0x4939c7) => _0x10997c["has"](_0x4939c7))) ||
            (_0x12c46f = _0x110bd7),
            (_0x2f749e = _0x477000["doc"]["state"]),
            _0x477000["ui"]["message"]("已选基线起点，请选终点"));
          return;
        }
        if (
          ((_0x5b7fe3 = _0x1aa335(_0x477000["viewport"], _0x44b19d)),
          new _0x277cd9["Vector3"](..._0x5ddab9["point"])["distanceTo"](
            new _0x277cd9["Vector3"](..._0x5b7fe3["point"]),
          ) < 0.01)
        )
          throw ((_0x5b7fe3 = null), Error("基线两端不能重合"));
        (_0x477000["viewport"]["clearPreview"](),
          _0x2c2cf4(),
          _0x477000["ui"]["message"](
            "移动鼠标拉出标注；Tab\x20切换净空/连续分段；单击或\x20Enter\x20创建",
          ));
      },
      move(_0x424fa6) {
        if (!_0x5ddab9) return;
        if (!_0x5b7fe3) {
          _0x424fa6?.["point"] &&
            _0x477000["viewport"]["previewLine"](
              new _0x277cd9["Vector3"](..._0x5ddab9["point"]),
              _0x424fa6["point"],
              0x24394a,
              { dashed: !0x0 },
            );
          return;
        }
        let _0x279a7c = new _0x277cd9["Vector3"](..._0x5ddab9["point"]),
          _0x118630 = new _0x277cd9["Vector3"](..._0x5b7fe3["point"]);
        ((_0x21e0a5 = _0x1c3843(
          _0x279a7c,
          _0x118630,
          _0x477000["viewport"]["camera"],
          _0x477000["input"]["pointer"],
          _0x477000["viewport"]["el"]["clientWidth"],
          _0x477000["viewport"]["el"]["clientHeight"],
        )),
          _0x2c2cf4());
      },
      value() {
        _0x141ca6();
      },
      key(_0x6ad603) {
        return _0x6ad603["key"] !== "Tab"
          ? !0x1
          : (_0x6ad603["preventDefault"](),
            (_0x5e3109 = _0x5e3109 === "net" ? "continuous" : "net"),
            _0x2c2cf4(),
            !0x0);
      },
      cancel: _0xb5a1dd,
      deactivate: _0xb5a1dd,
      suspend() {
        (_0x477000["viewport"]["dimensions"]["setBatchPreview"]([]),
          _0x477000["viewport"]["clearPreview"]());
      },
      resume() {
        _0x2c2cf4();
      },
    };
  };
}
function G(_0x3b3b85) {
  let _0xb67ebd = null;
  return (
    _0x3b3b85["registerEntityType"]("dimension", (_0x520a28) =>
      _0x3b3b85["viewport"]["dimensions"]["create"](_0x520a28),
    ),
    _0x3b3b85["registerTool"](
      "dimension",
      (_0x877440) => ((_0xb67ebd = _0x877440), D(_0x3b3b85)(_0x877440)),
    ),
    _0x3b3b85["registerTool"](
      "dimension-batch",
      (_0xe278aa) => ((_0xb67ebd = _0xe278aa), K(_0x3b3b85)(_0xe278aa)),
    ),
    _0x3b3b85["registerCommand"]({
      id: "dimension.create",
      label: "尺寸标注\x20D",
      execute: () => {
        _0xb67ebd?.["input"]?.["toolId"] === "dimension"
          ? _0xb67ebd["input"]["activate"]("select")
          : _0x3b3b85["tools"]["activate"]("dimension");
      },
    }),
    _0x3b3b85["registerContextAction"]({
      id: "dimension.create",
      label: "创建尺寸标注",
      shortcut: "D",
    }),
    _0x3b3b85["registerCommand"]({
      id: "dimension.batch",
      label: "批量尺寸（净空/连续分段）",
      execute: () => {
        _0xb67ebd?.["input"]?.["toolId"] === "dimension-batch"
          ? _0xb67ebd["input"]["activate"]("select")
          : _0x3b3b85["tools"]["activate"]("dimension-batch");
      },
    }),
    _0x3b3b85["registerContextAction"]({
      id: "dimension.batch",
      label: "批量尺寸（净空/连续分段）",
    }),
    _0x3b3b85["registerCommand"]({
      id: "dimension.frame",
      label: "一键框架标注",
      execute: () => {
        let _0x1297eb = _0x3b3b85["viewport"]["app"],
          _0x3ac793 = _0x1297eb["doc"]["state"],
          _0x12c2e0 = [..._0x1297eb["doc"]["selection"]],
          _0x422156 = new Map(
            _0x3ac793["entities"]["map"]((_0x2aa5f9) => [_0x2aa5f9["id"], _0x2aa5f9]),
          );
        if (
          _0x12c2e0["length"] &&
          _0x12c2e0["every"](
            (_0x5ec92a) =>
              _0x422156["get"](_0x5ec92a)?.["type"] === "dimension" &&
              _0x422156["get"](_0x5ec92a)?.["frameAutoScope"],
          )
        ) {
          let _0x5a0ea4 = new Set(
              _0x12c2e0["map"]((_0x2c1ad3) => _0x422156["get"](_0x2c1ad3)["frameAutoScope"]),
            ),
            _0x87e384 = _0x3ac793["entities"]["filter"](
              (_0x1ee15f) =>
                _0x1ee15f["type"] === "dimension" && _0x5a0ea4["has"](_0x1ee15f["frameAutoScope"]),
            ),
            _0x359990 = new Set(_0x87e384["map"]((_0x14c661) => _0x14c661["id"])),
            _0xe13368 = [
              ...new Set(_0x87e384["flatMap"]((_0x53e51d) => _0x53e51d["frameAutoProfiles"] || [])),
            ]["filter"]((_0x48de77) => _0x422156["get"](_0x48de77)?.["type"] === "component");
          (_0x3b3b85["document"]["transact"]("关闭一键框架标注", (_0x2953a0) => {
            _0x2953a0["entities"] = _0x2953a0["entities"]["filter"](
              (_0x187abe) => !_0x359990["has"](_0x187abe["id"]),
            );
          }),
            _0x3b3b85["document"]["select"](_0xe13368),
            _0x3b3b85["ui"]["message"]("已关闭\x20" + _0x87e384["length"] + "\x20条框架自动标注"));
          return;
        }
        let _0xe650fd =
            _0x12c2e0["length"] &&
            _0x12c2e0["every"](
              (_0x435de2) =>
                _0x422156["get"](_0x435de2)?.["type"] === "dimension" &&
                _0x422156["get"](_0x435de2)?.["frameAutoScope"],
            )
              ? [
                  ...new Set(
                    _0x12c2e0["flatMap"](
                      (_0x4c0772) => _0x422156["get"](_0x4c0772)["frameAutoProfiles"] || [],
                    ),
                  ),
                ]
              : _0x12c2e0,
          _0x43dc38 = _0x1297eb["viewport"]["camera"];
        _0x43dc38["updateMatrixWorld"]();
        let _0x4cad0d = new _0x277cd9["Frustum"]()["setFromProjectionMatrix"](
            new _0x277cd9["Matrix4"]()["multiplyMatrices"](
              _0x43dc38["projectionMatrix"],
              _0x43dc38["matrixWorldInverse"],
            ),
          ),
          _0x39592c = _0x3ac793["entities"]
            ["filter"](
              (_0x4e6407) =>
                _0x4e6407["type"] === "component" &&
                !_0x4e6407["hidden"] &&
                _0x3ac793["definitions"][_0x4e6407["componentId"]]?.["kind"] === "profile",
            )
            ["filter"]((_0x139872) => {
              let _0x236644 = _0x3ac793["definitions"][_0x139872["componentId"]],
                _0x5c6d56 = new _0x277cd9["Box3"]()["setFromPoints"](
                  [0x0, 0x1]["flatMap"]((_0x4a8d14) => _0x33ccdd(_0x139872, _0x236644, _0x4a8d14)),
                );
              return _0x4cad0d["intersectsBox"](_0x5c6d56);
            })
            ["map"]((_0x991c95) => _0x991c95["id"]),
          _0x11e472 = _0x267400(_0x3ac793, {
            selectedIds: _0xe650fd,
            visibleIds: _0x39592c,
            editingGroup: _0x1297eb["editingGroup"],
            cameraPosition: _0x43dc38["position"]["toArray"](),
          });
        if (!_0x11e472["length"]) throw Error("当前范围没有可标注的完整型材框架");
        let _0x40245c = (_0x6115fb) =>
            _0x6115fb["toArray"]()["map"]((_0x4ede65) => Math["round"](_0x4ede65 * 0x64) / 0x64),
          _0x450fe5 = (_0x2c9c72) => {
            let _0x1c695f = _0x485e90(_0x2c9c72, _0x3ac793);
            if (_0x1c695f["broken"]) return null;
            let _0x4c2dd0 = [
              _0x40245c(_0x1c695f["a"]["point"]),
              _0x40245c(_0x1c695f["b"]["point"]),
            ]["sort"]((_0x1e20cf, _0x2d5f90) =>
              JSON["stringify"](_0x1e20cf)["localeCompare"](JSON["stringify"](_0x2d5f90)),
            );
            return JSON["stringify"]([
              ..._0x4c2dd0,
              _0x2c9c72["offset"]["map"]((_0x394474) => Math["round"](_0x394474 * 0x64) / 0x64),
            ]);
          },
          _0x1098e0 = (_0x44ed57) =>
            _0x11e472["some"]((_0x3aef6a) => _0x44ed57["frameAutoScope"] === _0x3aef6a["scopeKey"]),
          _0x352294 = _0x3ac793["entities"]["filter"](
            (_0x4f7077) => _0x4f7077["type"] === "dimension" && _0x1098e0(_0x4f7077),
          ),
          _0x5a6f1f = _0x11e472["flatMap"]((_0x334ef2) =>
            _0x334ef2["dimensions"]["map"]((_0x2f2695) => ({
              name: _0x2f2695["kind"]["startsWith"]("outer") ? "框架外尺寸" : "框架净空尺寸",
              endpoints: _0x2f2695["endpoints"],
              offset: _0x2f2695["offset"],
              unit: "mm",
              precision: 0x1,
              style: _0x2f2695["kind"]["startsWith"]("net")
                ? {
                    color: "#263846",
                    lineWidth: 1.2,
                    textSize: 0xc,
                    arrowType: "closed",
                    lineStyle: "dashed",
                  }
                : { color: "#164d72", lineWidth: 1.4, textSize: 0xd, arrowType: "slash" },
              frameAutoScope: _0x334ef2["scopeKey"],
              frameAutoProfiles: _0x334ef2["profileIds"],
              frameAutoKind: _0x2f2695["kind"],
            })),
          );
        if (
          _0x352294["length"] &&
          _0x11e472["every"]((_0x570263) =>
            _0x352294["some"]((_0x326351) => _0x326351["frameAutoScope"] === _0x570263["scopeKey"]),
          )
        ) {
          let _0x2e28e6 = new Set(_0x352294["map"]((_0x294210) => _0x294210["id"]));
          (_0x3b3b85["document"]["transact"]("关闭一键框架标注", (_0x3bd7d4) => {
            _0x3bd7d4["entities"] = _0x3bd7d4["entities"]["filter"](
              (_0x100f76) => !_0x2e28e6["has"](_0x100f76["id"]),
            );
          }),
            _0x3b3b85["document"]["select"](_0xe650fd),
            _0x3b3b85["ui"]["message"]("已关闭\x20" + _0x352294["length"] + "\x20条框架自动标注"));
          return;
        }
        let _0x4d3e5e = new Set(
            _0x3ac793["entities"]
              ["filter"](
                (_0x4b0aad) => _0x4b0aad["type"] === "dimension" && !_0x4b0aad["frameAutoScope"],
              )
              ["map"](_0x450fe5)
              ["filter"](Boolean),
          ),
          _0x3e47d5 = new Set(),
          _0x82a8d7 = _0x5a6f1f["filter"]((_0x1f59cc) => {
            let _0x12c092 = _0x450fe5(_0x1f59cc);
            return !_0x12c092 || _0x4d3e5e["has"](_0x12c092) || _0x3e47d5["has"](_0x12c092)
              ? !0x1
              : (_0x3e47d5["add"](_0x12c092), !0x0);
          })["map"]((_0x493dd1) => _0x3b3b85["model"]["entity"]("dimension", _0x493dd1)),
          _0xacf3da = new Set(_0x352294["map"]((_0x44a38a) => _0x44a38a["id"]));
        (_0x3b3b85["document"]["transact"]("一键框架标注", (_0x334328) => {
          ((_0x334328["entities"] = _0x334328["entities"]["filter"](
            (_0x3b88c5) => !_0xacf3da["has"](_0x3b88c5["id"]),
          )),
            _0x334328["entities"]["push"](..._0x82a8d7));
        }),
          _0x3b3b85["document"]["select"](_0x82a8d7["map"]((_0xec36f1) => _0xec36f1["id"])),
          _0x3b3b85["ui"]["message"](
            "框架标注已更新：外尺寸\x20" +
              _0x82a8d7["filter"]((_0x388a45) => _0x388a45["frameAutoKind"]["startsWith"]("outer"))[
                "length"
              ] +
              "\x20条，净空\x20" +
              _0x82a8d7["filter"]((_0x648b79) => _0x648b79["frameAutoKind"]["startsWith"]("net"))[
                "length"
              ] +
              "\x20条",
          ));
      },
    }),
    _0x3b3b85["registerContextAction"]({ id: "dimension.frame", label: "一键框架标注" }),
    _0x3b3b85["registerCommand"]({
      id: "dimension.clear-all",
      label: "一键清除所有尺寸标注",
      execute: () => {
        let _0x583330 = _0x3b3b85["document"]
          ["read"]()
          ["entities"]["filter"]((_0x2b1eea) => _0x2b1eea["type"] === "dimension");
        if (!_0x583330["length"]) {
          _0x3b3b85["ui"]["message"]("当前工程中没有尺寸标注");
          return;
        }
        let _0x43951b = new Set(_0x583330["map"]((_0x44e442) => _0x44e442["id"]));
        (_0x3b3b85["document"]["transact"]("一键清除所有尺寸标注", (_0x2504b5) => {
          _0x2504b5["entities"] = _0x2504b5["entities"]["filter"](
            (_0x475fba) => !_0x43951b["has"](_0x475fba["id"]),
          );
        }),
          _0x3b3b85["document"]["select"]([]),
          _0x3b3b85["ui"]["message"](
            "已清除全部\x20" + _0x583330["length"] + "\x20条尺寸标注（可按\x20Ctrl+Z\x20撤销）",
          ));
      },
    }),
    _0x3b3b85["registerContextAction"]({
      id: "dimension.clear-all",
      label: "一键清除所有尺寸标注",
    }),
    _0x3b3b85["registerCommand"]({
      id: "dimension.list",
      label: "尺寸标注列表",
      execute: () => {
        let _0x4ae360 = _0x3b3b85["document"]
            ["read"]()
            ["entities"]["filter"]((_0x4986d0) => _0x4986d0["type"] === "dimension"),
          _0x3fbf37 = document["createElement"]("div");
        _0x3fbf37["className"] = "dimension-list";
        for (let _0x183203 of _0x4ae360) {
          let _0x2cf57a = document["createElement"]("div"),
            _0x5ad581 = _0x485e90(_0x183203, _0x3b3b85["document"]["read"]());
          ((_0x2cf57a["textContent"] =
            "" +
            (_0x5ad581["broken"] ? "⚠\x20" : "") +
            _0x183203["name"] +
            "\x20·\x20" +
            (_0x5ad581["broken"]
              ? "引用失效"
              : _0xd6b979(_0x183203["displayValueMm"] ?? _0x5ad581["distance"]) + "\x20mm")),
            _0x3fbf37["append"](_0x2cf57a));
        }
        (_0x4ae360["length"] || (_0x3fbf37["textContent"] = "工程中还没有持久尺寸标注。"),
          _0x3b3b85["ui"]["form"] &&
            _0x3b3b85["ui"]["message"](_0x4ae360["length"] + "\x20个持久尺寸标注"));
        let _0x311185 = document["createElement"]("dialog");
        _0x311185["style"]["width"] = "520px";
        let _0x1405be = document["createElement"]("header");
        _0x1405be["textContent"] = "尺寸标注列表";
        let _0x35caea = document["createElement"]("div");
        ((_0x35caea["className"] = "dialog-content"), _0x35caea["append"](_0x3fbf37));
        let _0x18de50 = document["createElement"]("div");
        if (((_0x18de50["className"] = "dialog-buttons"), _0x4ae360["length"])) {
          let _0x46d4cd = document["createElement"]("button");
          ((_0x46d4cd["textContent"] = "一键清除全部\x20(" + _0x4ae360["length"] + ")"),
            (_0x46d4cd["onclick"] = () => {
              (_0x3b3b85["viewport"]["app"]["command"]("dimension.clear-all"),
                _0x311185["close"]());
            }),
            _0x18de50["append"](_0x46d4cd));
        }
        let _0x2bb7a3 = document["createElement"]("button");
        ((_0x2bb7a3["textContent"] = "关闭"),
          (_0x2bb7a3["onclick"] = () => _0x311185["close"]()),
          _0x18de50["append"](_0x2bb7a3),
          _0x311185["append"](_0x1405be, _0x35caea, _0x18de50),
          (_0x311185["onclose"] = () => {
            (_0x41dc81(), _0x311185["remove"]());
          }),
          _0x311185["addEventListener"]("keydown", (_0x52ad24) => {
            _0x52ad24["key"] === "Escape" &&
              (_0x52ad24["preventDefault"](),
              _0x52ad24["stopPropagation"](),
              _0x311185["requestClose"]());
          }),
          document["body"]["append"](_0x311185),
          _0x311185["show"]());
        let _0x41dc81 = _0x1cec62(_0x311185, _0x1405be);
      },
    }),
    () => _0x3b3b85["viewport"]["dimensions"]["clear"]()
  );
}
export { G as activate };
