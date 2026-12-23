import { a as _0x439b7c } from "../../dist/chunks/chunk-ENMU4R2S.js";
import { a as _0x515979 } from "../../dist/chunks/chunk-YKXVRXEW.js";
import {
  La as _0x3b50d5,
  O as _0x1c6dbc,
  Q as _0x3181ee,
  R as _0x528c24,
} from "../../dist/chunks/chunk-WOMNMX6Q.js";
import {
  a as _0x4b9282,
  b as _0x21a660,
  c as _0x5e5e94,
  e as _0x48c3d1,
} from "../../dist/chunks/chunk-EFCIVH6J.js";
import "../../dist/chunks/chunk-GISH4TRA.js";
import "../../dist/chunks/chunk-FDZ32DBG.js";
import "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
import * as _0x29a0b2 from "three";
function z(_0x290914, _0x5684bf) {
  let _0x11d7b5 = new _0x29a0b2["Quaternion"](..._0x290914["quaternion"])["normalize"](),
    _0x55e9d6 = new _0x29a0b2["Vector3"](..._0x290914["position"]),
    _0x1c1da1 = new _0x29a0b2["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x11d7b5),
    _0x363ba1 = Number(_0x290914["length"] ?? _0x5684bf["shaftGuardSpec"]["lengthMm"]);
  return {
    q: _0x11d7b5,
    start: _0x55e9d6,
    axis: _0x1c1da1,
    end: _0x55e9d6["clone"]()["addScaledVector"](_0x1c1da1, _0x363ba1),
  };
}
function A(_0x39c1f6, _0x2d028c, _0x15baff) {
  let _0x50ba80 = _0x39c1f6["objects"]["get"](_0x2d028c["id"]);
  _0x50ba80 &&
    (_0x50ba80["position"]["fromArray"](_0x2d028c["position"]),
    (_0x50ba80["scale"]["z"] = Math["max"](0.0001, _0x2d028c["length"] / _0x15baff)),
    _0x50ba80["updateMatrixWorld"](!0x0),
    (_0x39c1f6["clipBounds"] = null),
    _0x39c1f6["highlight"](),
    _0x39c1f6["profileHandles"]["rebuild"](_0x2d028c),
    _0x39c1f6["style"]?.["updateShadowBounds"]());
}
function G(_0x1beb98, { id: _0x43b5d6 }) {
  let _0x551617,
    _0x3c292b,
    _0x97e138,
    _0x18dc6f = !0x1,
    _0x1e34ef = null,
    _0x34d740 = null,
    _0x27c29c = null,
    _0xcdadf = 0x0,
    _0xbcc788 = null,
    _0x453fbf = 0x1 / 0x0,
    _0x454a6a = (_0x5d155c) =>
      _0x18dc6f ? 0x1 / 0x0 : _0x439b7c(_0x1beb98["doc"]["state"], _0x551617, _0x3c292b, _0x5d155c),
    _0x227b95 = _0x1beb98["viewport"],
    _0x1311e8 = {
      selectionTarget: _0x43b5d6,
      exclude: [_0x43b5d6],
      hint: "拖动断面箭头伸缩\x20·\x20数值框输入增量（+加长\x20/\x20-缩短）\x20·\x20Esc\x20取消",
      start() {
        ((_0x551617 = structuredClone(
          _0x1beb98["doc"]["state"]["entities"]["find"](
            (_0x5137a8) => _0x5137a8["id"] === _0x43b5d6,
          ),
        )),
          (_0x3c292b = _0x1beb98["doc"]["state"]["definitions"][_0x551617["componentId"]]),
          (_0x18dc6f = _0x3c292b?.["shaftGuardSpec"]?.["kind"] === "shaft"),
          _0x18dc6f
            ? ((_0xcdadf = Number(_0x3c292b["shaftGuardSpec"]["lengthMm"])),
              (_0x551617["length"] = _0xcdadf),
              (_0x97e138 = z(_0x551617, _0x3c292b)))
            : ((_0x97e138 = _0x1c6dbc(_0x551617, _0x3c292b)),
              (_0xcdadf = Number(_0x551617["length"])),
              _0x3181ee(_0x551617, _0x3c292b, 0x1, _0xcdadf)),
          _0x227b95["setProfileHandles"](_0x43b5d6, !0x0),
          _0x1beb98["ui"]["setMeasureMode"]?.("推拉增量"),
          _0x32ad7b(0x0, _0xcdadf));
      },
      down(_0x303869, _0x365832) {
        if (_0x34d740) return;
        let _0x5bf9ff = _0x227b95["handleAt"](
          _0x1beb98["input"]["pointer"]["x"],
          _0x1beb98["input"]["pointer"]["y"],
        );
        if (!_0x5bf9ff || _0x5bf9ff["id"] !== _0x43b5d6) return;
        ((_0xbcc788 = null), (_0x1e34ef = _0x5bf9ff["end"]));
        let _0x108d69 = _0x97e138["axis"]["clone"]()["multiplyScalar"](_0x1e34ef ? 0x1 : -0x1),
          _0x4ae64a = (_0x1e34ef ? _0x97e138["end"] : _0x97e138["start"])["clone"]();
        (_0x227b95["setRay"](
          _0x1beb98["input"]["pointer"]["x"],
          _0x1beb98["input"]["pointer"]["y"],
        ),
          (_0x34d740 = {
            origin: _0x4ae64a,
            axis: _0x108d69,
            start: _0x528c24(
              _0x227b95["ray"]["ray"],
              _0x4ae64a,
              _0x108d69,
              _0x227b95["camera"]["getWorldDirection"](new _0x29a0b2["Vector3"]()),
            ),
          }),
          (_0x453fbf = _0x454a6a(_0x1e34ef)),
          _0x32ad7b(0x0, _0xcdadf));
      },
      move(_0x1d2606) {
        if (!_0x34d740) return;
        _0x227b95["setRay"](_0x1beb98["input"]["pointer"]["x"], _0x1beb98["input"]["pointer"]["y"]);
        let _0x78cd11 = _0x528c24(
          _0x227b95["ray"]["ray"],
          _0x34d740["origin"],
          _0x34d740["axis"],
          _0x227b95["camera"]["getWorldDirection"](new _0x29a0b2["Vector3"]()),
        );
        if (_0x78cd11 === null || _0x34d740["start"] === null) {
          _0x1beb98["ui"]["message"]("当前视角沿着轴线，请输入增量，或换角度再拖动");
          return;
        }
        ((_0x78cd11 -= _0x34d740["start"]),
          _0x1d2606["id"] &&
            _0x1d2606["id"] !== _0x43b5d6 &&
            ((_0x78cd11 = _0x1d2606["point"]
              ["clone"]()
              ["sub"](_0x34d740["origin"])
              ["dot"](_0x34d740["axis"])),
            (_0x1d2606["label"] = "沿轴参考\x20" + _0x1d2606["label"])));
        let _0x56a765 = !0x1;
        _0x78cd11 > _0x453fbf && ((_0x78cd11 = _0x453fbf), (_0x56a765 = !0x0));
        let _0x6bdc3b = _0xcdadf + _0x78cd11;
        if (_0x18dc6f) {
          if (!Number["isFinite"](_0x6bdc3b) || _0x6bdc3b < 0xa || _0x6bdc3b > 0xf4240) {
            ((_0x27c29c = null),
              A(_0x227b95, _0x551617, _0xcdadf),
              _0x1beb98["ui"]["setMeasure"](""),
              _0x1beb98["ui"]["setMeasureTotal"]?.("长度超出范围"));
            return;
          }
          let _0x132e95 = Math["round"](_0x6bdc3b * 0x2) / 0x2,
            _0x256af5 = _0x132e95 - _0xcdadf,
            _0x4ceb9f = new _0x29a0b2["Vector3"](..._0x551617["position"])
              ["addScaledVector"](_0x97e138["axis"], _0x1e34ef ? 0x0 : -_0x256af5)
              ["toArray"]();
          ((_0x27c29c = { ..._0x551617, position: _0x4ceb9f, length: _0x132e95 }),
            A(_0x227b95, _0x27c29c, _0xcdadf),
            _0x32ad7b(_0x132e95 - _0xcdadf, _0x132e95));
          return;
        }
        try {
          if (
            ((_0x27c29c = _0x3181ee(_0x551617, _0x3c292b, _0x1e34ef, _0x6bdc3b)),
            (_0x1311e8["snapFeedback"] = null),
            _0x1beb98["input"]["snap"])
          ) {
            let _0x3ac818 = _0x515979(_0x1beb98["doc"]["state"], {
              source: _0x27c29c,
              ends: [_0x1e34ef],
              axis: _0x34d740["axis"],
              referenceId: _0x1d2606["id"],
              linkSeedId: _0x43b5d6,
              previousTargetId: _0xbcc788,
              excludeIds: [_0x43b5d6],
              tolerance: _0x227b95["style"]?.["settings"]["profileSnapDistance"] ?? 0x5,
            });
            if (_0x3ac818) {
              let _0x3235d6 = _0x3181ee(
                  _0x551617,
                  _0x3c292b,
                  _0x1e34ef,
                  _0x27c29c["length"] + _0x3ac818["delta"]["dot"](_0x34d740["axis"]),
                ),
                _0xdeef0c = _0x515979(_0x1beb98["doc"]["state"], {
                  source: _0x3235d6,
                  ends: [_0x1e34ef],
                  axis: _0x34d740["axis"],
                  referenceId: _0x3ac818["targetId"],
                  linkSeedId: _0x43b5d6,
                  excludeIds: [_0x43b5d6],
                  tolerance: _0x227b95["style"]?.["settings"]["profileSnapDistance"] ?? 0x5,
                });
              _0xdeef0c?.["targetId"] === _0x3ac818["targetId"] &&
                Math["abs"](_0xdeef0c["distanceMm"]) <= 0.001 &&
                ((_0x27c29c = _0x3235d6), (_0x1311e8["snapFeedback"] = _0xdeef0c));
            }
          }
          (_0x27c29c["length"] - _0xcdadf > _0x453fbf + 0.000001 &&
            ((_0x27c29c = _0x3181ee(_0x551617, _0x3c292b, _0x1e34ef, _0xcdadf + _0x453fbf)),
            (_0x1311e8["snapFeedback"] = null),
            (_0x56a765 = !0x0)),
            (_0xbcc788 = _0x1311e8["snapFeedback"]?.["targetId"] || null),
            _0x227b95["previewProfileEdit"](_0x27c29c),
            _0x32ad7b(_0x27c29c["length"] - _0xcdadf, _0x27c29c["length"]),
            _0x56a765 &&
              _0x1beb98["ui"]["setMeasureTotal"]?.(
                "总长\x20" +
                  _0x4b9282(_0x27c29c["length"]) +
                  "\x20mm\x20·\x20已贴到端面，不能再延伸",
              ));
        } catch {
          ((_0x27c29c = null),
            (_0x1311e8["snapFeedback"] = null),
            (_0xbcc788 = null),
            _0x227b95["previewProfileEdit"](_0x551617),
            _0x1beb98["ui"]["setMeasure"](""),
            _0x1beb98["ui"]["setMeasureTotal"]?.("长度超出范围"));
        }
      },
      up(_0x431d30, _0x416d4f, _0x443e4b) {
        _0x34d740 &&
          (_0x443e4b > 0x4 || _0x34d740["clickMode"]
            ? (_0x1311e8["move"](_0x431d30),
              _0x27c29c
                ? _0x2aa6d9(_0x27c29c["length"] - _0xcdadf)
                : _0x1beb98["ui"]["message"]("当前长度无效，请重新拖动或输入增量", !0x0))
            : (_0x34d740["clickMode"] = !0x0));
      },
      value(_0x60f940) {
        if (_0x1e34ef === null) throw Error("请先点击要伸缩的那一端箭头");
        let _0x437208 = _0x48c3d1(_0x60f940),
          _0x5d3f59 = _0x454a6a(_0x1e34ef);
        (_0x437208 > _0x5d3f59 &&
          ((_0x437208 = _0x5d3f59),
          _0x1beb98["ui"]["message"](
            "前方有型材，已按端面齐平截止：最多加长\x20" + _0x4b9282(_0x5d3f59) + "\x20mm",
          )),
          _0x2aa6d9(_0x437208));
      },
      cancel() {
        ((_0x34d740 = null),
          (_0x27c29c = null),
          (_0xbcc788 = null),
          (_0x1311e8["snapFeedback"] = null),
          _0x227b95["clearProfileSnapFeedback"](),
          _0x1beb98["ui"]["hideFloatingMeasure"]?.(),
          _0x227b95["setProfileHandles"](null, !0x1),
          _0x227b95["sync"](),
          _0x1beb98["ui"]["setMeasureMode"]?.("尺寸"),
          _0x1beb98["ui"]["setMeasure"](""),
          _0x1beb98["ui"]["setMeasureTotal"]?.(""));
      },
      deactivate() {
        ((_0xbcc788 = null),
          (_0x1311e8["snapFeedback"] = null),
          _0x227b95["clearProfileSnapFeedback"](),
          _0x1beb98["ui"]["hideFloatingMeasure"]?.(),
          _0x227b95["setProfileHandles"](null, !0x1),
          _0x1beb98["ui"]["setMeasureMode"]?.("尺寸"),
          _0x1beb98["ui"]["setMeasureTotal"]?.(""));
      },
    };
  function _0x32ad7b(_0x1d2965, _0x4365c) {
    (_0x1beb98["ui"]["setMeasure"](_0x21a660(_0x1d2965)),
      _0x1beb98["ui"]["setMeasureTotal"]?.("总长\x20" + _0x4b9282(_0x4365c) + "\x20mm"),
      _0x1e34ef !== null &&
        _0x227b95["project"] &&
        _0x1beb98["ui"]["floatingMeasure"]?.(
          _0x227b95["project"](_0x1e34ef ? _0x97e138["end"] : _0x97e138["start"]),
          _0x21a660(_0x1d2965),
          "总长\x20" + _0x4b9282(_0x4365c) + "\x20mm",
        ));
  }
  function _0x2aa6d9(_0x42cc76) {
    if (_0x18dc6f) {
      let _0x1fac04 = _0x5e5e94(_0xcdadf + _0x42cc76, { min: 0xa, max: 0xf4240 });
      (_0x3b50d5(_0x1beb98["doc"], _0x43b5d6, _0x1fac04, _0x1e34ef ? "start" : "end"),
        (_0x551617 = structuredClone(
          _0x1beb98["doc"]["state"]["entities"]["find"](
            (_0x45fed0) => _0x45fed0["id"] === _0x43b5d6,
          ),
        )),
        (_0x3c292b = _0x1beb98["doc"]["state"]["definitions"][_0x551617["componentId"]]),
        (_0xcdadf = Number(_0x3c292b["shaftGuardSpec"]["lengthMm"])),
        (_0x551617["length"] = _0xcdadf),
        (_0x97e138 = z(_0x551617, _0x3c292b)),
        (_0x34d740 = null),
        (_0x27c29c = null),
        (_0x1e34ef = null),
        (_0xbcc788 = null),
        (_0x1311e8["snapFeedback"] = null),
        _0x227b95["clearProfileSnapFeedback"](),
        _0x1beb98["ui"]["hideFloatingMeasure"]?.(),
        _0x227b95["setProfileHandles"](_0x43b5d6, !0x0),
        _0x32ad7b(0x0, _0xcdadf));
      return;
    }
    let _0x39e260 = _0x5e5e94(_0xcdadf + _0x42cc76, {
        max: Math["min"](_0x3c292b["maxLength"] || 0xf4240, 0xf4240),
      }),
      _0x8e777d = _0xcdadf + _0x454a6a(_0x1e34ef);
    _0x39e260 > _0x8e777d + 0.000001 &&
      (_0x39e260 = Math["round"]((_0x8e777d + 0.001) * 0x3e8) / 0x3e8);
    let _0x5932ed = _0x3181ee(_0x551617, _0x3c292b, _0x1e34ef, _0x39e260);
    (_0x1beb98["doc"]["transact"]("型材断面推拉", (_0x17f26a) => {
      let _0x2ff96a = _0x17f26a["entities"]["find"]((_0x589b49) => _0x589b49["id"] === _0x43b5d6);
      if (!_0x2ff96a || _0x2ff96a["locked"]) throw Error("型材不可编辑");
      Object["assign"](_0x2ff96a, _0x5932ed);
    }),
      (_0x551617 = structuredClone(_0x5932ed)),
      (_0xcdadf = _0x5932ed["length"]),
      (_0x97e138 = _0x1c6dbc(_0x551617, _0x3c292b)),
      (_0x34d740 = null),
      (_0x27c29c = null),
      (_0x1e34ef = null),
      (_0xbcc788 = null),
      (_0x1311e8["snapFeedback"] = null),
      _0x227b95["clearProfileSnapFeedback"](),
      _0x1beb98["ui"]["hideFloatingMeasure"]?.(),
      _0x227b95["setProfileHandles"](_0x43b5d6, !0x0),
      _0x32ad7b(0x0, _0xcdadf));
  }
  return _0x1311e8;
}
function Q(_0x50bf87) {
  let _0xb7e92f = (_0x2b8276, _0x4914f4) =>
      _0x4914f4["type"] === "component" &&
      !_0x4914f4["locked"] &&
      !_0x4914f4["hidden"] &&
      (_0x2b8276["definitions"][_0x4914f4["componentId"]]?.["kind"] === "profile" ||
        _0x2b8276["definitions"][_0x4914f4["componentId"]]?.["shaftGuardSpec"]?.["kind"] ===
          "shaft"),
    _0xb4c3e5 = () => {
      let _0x97e92c = _0x50bf87["document"]["read"](),
        _0x287bf8 = _0x50bf87["document"]["selection"]();
      return _0x97e92c["entities"]["filter"](
        (_0x41f037) => _0x287bf8["includes"](_0x41f037["id"]) && _0xb7e92f(_0x97e92c, _0x41f037),
      );
    };
  (_0x50bf87["registerTool"]("profile-stretch", (_0x4707c0, _0x500318) => G(_0x4707c0, _0x500318)),
    _0x50bf87["registerCommand"]({
      id: "profile.stretch",
      label: "型材\x20/\x20光轴推拉\x20P",
      execute: () => {
        let _0x5bf35e = _0xb4c3e5();
        if (_0x5bf35e["length"] !== 0x1 || _0x50bf87["document"]["selection"]()["length"] !== 0x1)
          throw Error("请先选中一根未锁定的直型材或光轴；组内可右键直接选择杆件");
        _0x50bf87["tools"]["activate"]("profile-stretch", { id: _0x5bf35e[0x0]["id"] });
      },
    }),
    _0x50bf87["registerContextAction"]({
      id: "profile.stretch",
      label: "型材\x20/\x20光轴推拉",
      shortcut: "P",
      enabled: () =>
        _0xb4c3e5()["length"] === 0x1 && _0x50bf87["document"]["selection"]()["length"] === 0x1,
    }),
    _0x50bf87["registerContextAction"]({
      id: "move",
      label: "点对点移动\x20/\x20吸附",
      shortcut: "M",
      enabled: () => _0x50bf87["document"]["selection"]()["length"] > 0x0,
    }));
}
export { Q as activate };
