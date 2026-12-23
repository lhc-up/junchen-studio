import {
  a as _0x111b90,
  b as _0x2a535c,
  c as _0x3aacdd,
  d as _0x4310b5,
} from "../../dist/chunks/chunk-EJPWHQKI.js";
import { a as _0x165326, b as _0x302d09 } from "../../dist/chunks/chunk-ZHDFT73S.js";
import { e as _0x332000 } from "../../dist/chunks/chunk-225QGUR3.js";
import { a as _0x278b53, b as _0x27a60c } from "../../dist/chunks/chunk-54Q5WQFL.js";
import { d as _0x5c1dbb, j as _0x4c30bf } from "../../dist/chunks/chunk-7IOVTHGN.js";
import "../../dist/chunks/chunk-T6ASGOGU.js";
import {
  j as _0x554186,
  k as _0x2d6684,
  l as _0x43ae94,
  n as _0x24427f,
  p as _0xc40d8a,
  q as _0x3e26b8,
} from "../../dist/chunks/chunk-4A5JX5GB.js";
import "../../dist/chunks/chunk-U5YWWNPE.js";
import { a as _0x171b28, d as _0xb63f33 } from "../../dist/chunks/chunk-HSJ6MCDX.js";
import {
  a as _0x1f6591,
  c as _0x1da7e2,
  d as _0x1f73cd,
} from "../../dist/chunks/chunk-X7UXPP6E.js";
import "../../dist/chunks/chunk-XYOAIZ5Y.js";
import { e as _0xd58c04 } from "../../dist/chunks/chunk-TTIPQKQA.js";
import { m as _0x2b44d5 } from "../../dist/chunks/chunk-XMH4N5LU.js";
import "../../dist/chunks/chunk-EI7TSDDX.js";
import "../../dist/chunks/chunk-T7GLXWM6.js";
import "../../dist/chunks/chunk-ENMU4R2S.js";
import "../../dist/chunks/chunk-YKXVRXEW.js";
import {
  Cb as _0x5e9df2,
  Eb as _0x2f089e,
  Fb as _0x5eb648,
  Gb as _0x4c476d,
  Ib as _0x470e01,
  P as _0x5df127,
  Wb as _0x578e30,
  fb as _0x3162d6,
  sb as _0x51130f,
  tb as _0x390666,
  vb as _0x35ca9d,
  xb as _0x1fb202,
  yb as _0x217939,
} from "../../dist/chunks/chunk-WOMNMX6Q.js";
import { a as _0x4d79e3, c as _0x3bbd2a } from "../../dist/chunks/chunk-EFCIVH6J.js";
import {
  a as _0x4689ed,
  f as _0x7ad01d,
  g as _0x40a8e9,
  h as _0x4f40f9,
  i as _0x3a21d7,
  j as _0x13b61f,
  k as _0x837671,
  l as _0xaeb22d,
  m as _0x5e44d4,
  n as _0x48fa27,
  p as _0x44e35e,
  q as _0x365eb2,
  r as _0x56106f,
  s as _0x5f3faa,
  u as _0x2f79da,
  v as _0x1dd7e9,
  w as _0x4379be,
} from "../../dist/chunks/chunk-GISH4TRA.js";
import {
  a as _0x4ec581,
  b as _0x28baf3,
  c as _0x5a4d2c,
  d as _0x179011,
} from "../../dist/chunks/chunk-FDZ32DBG.js";
import { e as _0x2d9ffc } from "../../dist/chunks/chunk-KMEMMADF.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
import * as _0x217593 from "three";
import * as _0x1512c6 from "three";
function ze(_0x3a3e58, _0x4747f2) {
  let _0x2af7a3 = _0x3a3e58["entities"]["find"]((_0x697fed) => _0x697fed["id"] === _0x4747f2);
  if (!_0x2af7a3 || !["line", "curve"]["includes"](_0x2af7a3["type"])) return null;
  let _0x3d4450 = _0x3a3e58["entities"]
      ["filter"](
        (_0x360257) =>
          ["line", "curve"]["includes"](_0x360257["type"]) &&
          !_0x360257["hidden"] &&
          !_0x360257["locked"] &&
          _0x360257["groupId"] === _0x2af7a3["groupId"],
      )
      ["map"]((_0x1f8d4c) => {
        let _0x2c8767 = _0x4ec581(_0x1f8d4c, _0x3a3e58),
          _0x2904a8 = (
            _0x1f8d4c["type"] === "line" ? [[0x0, 0x0, 0x0], _0x1f8d4c["end"]] : _0x1f8d4c["points"]
          )["map"]((_0x110437) =>
            new _0x1512c6["Vector3"](..._0x110437)["applyMatrix4"](_0x2c8767),
          );
        return { id: _0x1f8d4c["id"], points: _0x2904a8 };
      }),
    _0x73385a = _0x3d4450["find"]((_0x1714cd) => _0x1714cd["id"] === _0x4747f2),
    _0x1f7e4b = (_0x445100, _0x5e5c7a) => _0x445100["distanceToSquared"](_0x5e5c7a) < 1e-8,
    _0x2e199f = 0x7d0,
    _0x434af7 = (_0x57474e, _0x4f1e5a, _0x1d1463, _0x5d25ee) => {
      if (
        --_0x2e199f < 0x0 ||
        _0x5d25ee["reduce"](
          (_0x205166, _0x3e7d4a) => _0x205166 + _0x3e7d4a["points"]["length"] - 0x1,
          0x0,
        ) +
          _0x73385a["points"]["length"] >
          0x200
      )
        return null;
      if (_0x5d25ee["length"] && _0x1f7e4b(_0x57474e, _0x4f1e5a)) return _0x5d25ee;
      for (let _0x214a41 of _0x3d4450) {
        if (_0x1d1463["has"](_0x214a41["id"])) continue;
        let _0x2b786d;
        if (_0x1f7e4b(_0x214a41["points"][0x0], _0x57474e)) _0x2b786d = _0x214a41["points"];
        else {
          if (_0x1f7e4b(_0x214a41["points"]["at"](-0x1), _0x57474e))
            _0x2b786d = [..._0x214a41["points"]]["reverse"]();
          else continue;
        }
        let _0x3bcdec = _0x434af7(
          _0x2b786d["at"](-0x1),
          _0x4f1e5a,
          new Set([..._0x1d1463, _0x214a41["id"]]),
          [..._0x5d25ee, { ..._0x214a41, points: _0x2b786d }],
        );
        if (_0x3bcdec) return _0x3bcdec;
      }
      return null;
    },
    _0x423ac2 = _0x434af7(
      _0x73385a["points"]["at"](-0x1),
      _0x73385a["points"][0x0],
      new Set([_0x73385a["id"]]),
      [],
    );
  if (!_0x423ac2) return null;
  let _0x1bac93 = [_0x73385a, ..._0x423ac2],
    _0x3e9649 = _0x1bac93["flatMap"]((_0x484e6e) => _0x484e6e["points"]["slice"](0x0, -0x1));
  try {
    let _0x2c0b00 = _0x578e30("face", {
      ..._0x1f6591(_0x3e9649),
      name: "闭合边界面",
      groupId: _0x2af7a3["groupId"],
    });
    return (
      (_0x3a3e58["entities"] = _0x3a3e58["entities"]["filter"](
        (_0x3ec6b5) => !_0x1bac93["some"]((_0x1b3da2) => _0x1b3da2["id"] === _0x3ec6b5["id"]),
      )),
      _0x3a3e58["entities"]["push"](_0x2c0b00),
      _0x2c0b00
    );
  } catch {
    return null;
  }
}
var he = (_0x212d9c) => new _0x217593["Vector3"](..._0x212d9c);
function Ue(_0x4d9bde, _0x506a99) {
  let _0x1f5ea3 = new _0x217593["Plane"]()["setFromNormalAndCoplanarPoint"](
      (_0x4d9bde["input"]["axis"]
        ? he(_0x4d9bde["input"]["axis"])
        : _0x506a99["normal"]?.["clone"]() || he([0x0, 0x0, 0x1]))["normalize"](),
      _0x506a99["point"],
    ),
    _0x4d8dc5 = new _0x217593["Quaternion"]()["setFromUnitVectors"](
      he([0x0, 0x0, 0x1]),
      _0x1f5ea3["normal"],
    );
  return (
    _0x4d9bde["input"]["clearAxis"](),
    { plane: _0x1f5ea3, q: _0x4d8dc5, origin: _0x506a99["point"]["clone"]() }
  );
}
function Fo(_0x3b5c76, _0x20723e, _0x49edd8) {
  return _0x578e30("curve", {
    name: "圆弧",
    points: _0x20723e["map"]((_0x2d7d88) => [..._0x2d7d88, 0x0]),
    position: _0x49edd8["origin"]["toArray"](),
    quaternion: _0x49edd8["q"]["toArray"](),
    groupId: _0x3b5c76["editingGroup"],
  });
}
function Ne(_0xf5dca2, _0x5acc32, _0x2ad680) {
  let _0x40440c = _0x5acc32;
  (_0xf5dca2["doc"]["transact"](_0x2ad680, (_0x2b1b73) => {
    (_0x2b1b73["entities"]["push"](_0x5acc32),
      (_0x40440c = ze(_0x2b1b73, _0x5acc32["id"]) || _0x5acc32));
  }),
    _0xf5dca2["doc"]["select"]([_0x40440c["id"]]),
    _0xf5dca2["viewport"]["clearPreview"]());
}
function ke(_0x522d7a, { mode: _0x3ff2d0 = "arc.center" } = {}) {
  let _0x54ea7b = [],
    _0x8ca259 = null,
    _0x1baa7c = null,
    _0x1eb033 = 0x18,
    _0x4fc116 = {
      base: null,
      plane: null,
      preferFace: !0x0,
      hint:
        _0x3ff2d0 === "arc.center" || _0x3ff2d0 === "arc.sector"
          ? "圆心→起点→终点；输入有符号角度；Tab切换长弧"
          : "起点→" + (_0x3ff2d0 === "arc.two" ? "终点→弧高；输入弧高" : "经过点→终点"),
      long: !0x1,
      up(_0x164af7) {
        if (_0x164af7["invalidConstraint"]) throw Error(_0x164af7["label"]);
        _0x8ca259 ||
          ((_0x8ca259 = Ue(_0x522d7a, _0x164af7)), (_0x4fc116["plane"] = _0x8ca259["plane"]));
        let _0x197ef2 = _0x73c87c(_0x164af7["point"]);
        if (_0x54ea7b["length"] < 0x2) {
          (_0x54ea7b["push"](_0x197ef2), (_0x4fc116["base"] = _0x164af7["point"]["clone"]()));
          return;
        }
        _0x3d508a(_0x169a6b(_0x197ef2));
      },
      move(_0x4c8d8a) {
        if (((_0x1baa7c = _0x73c87c(_0x4c8d8a["point"])), !(_0x54ea7b["length"] < 0x2)))
          try {
            _0x522d7a["viewport"]["previewEntities"](
              [_0x169a6b(_0x1baa7c)],
              _0x522d7a["doc"]["state"],
            );
          } catch {
            _0x522d7a["viewport"]["clearPreview"]();
          }
      },
      key(_0x2d098e) {
        return _0x2d098e["key"] !== "Tab"
          ? !0x1
          : (_0x2d098e["preventDefault"](),
            (_0x4fc116["long"] = !_0x4fc116["long"]),
            _0x1baa7c &&
              _0x54ea7b["length"] === 0x2 &&
              _0x4fc116["move"]({ point: _0x24f2c4(_0x1baa7c) }),
            !0x0);
      },
      value(_0x34d36b) {
        let _0x59232b = _0x34d36b["split"](/[,，]/),
          _0x5c749e = Number(_0x59232b[0x0]);
        if (!Number["isFinite"](_0x5c749e)) throw Error("请输入有效角度或弧高");
        if (
          _0x59232b[0x1] &&
          ((_0x1eb033 = Number(_0x59232b[0x1])),
          !Number["isInteger"](_0x1eb033) || _0x1eb033 < 0x3 || _0x1eb033 > 0x100)
        )
          throw Error("分段数须为3至256");
        if (_0x54ea7b["length"] !== 0x2) throw Error("请先指定前两个点");
        _0x3d508a(_0x169a6b(_0x1baa7c || _0x54ea7b[0x1], _0x5c749e));
      },
      cancel() {
        _0x522d7a["viewport"]["clearPreview"]();
      },
    };
  function _0x73c87c(_0xc7c7a5) {
    if (!_0x8ca259) return [0x0, 0x0];
    let _0x18b3e0 = _0xc7c7a5["clone"]()
      ["sub"](_0x8ca259["origin"])
      ["applyQuaternion"](_0x8ca259["q"]["clone"]()["invert"]());
    return [_0x18b3e0["x"], _0x18b3e0["y"]];
  }
  function _0x24f2c4(_0x3451f9) {
    return he([..._0x3451f9, 0x0])
      ["applyQuaternion"](_0x8ca259["q"])
      ["add"](_0x8ca259["origin"]);
  }
  function _0x169a6b(_0x1c96af, _0x193ef4) {
    let _0x579762;
    if (_0x3ff2d0 === "arc.center" || _0x3ff2d0 === "arc.sector") {
      let _0x2b1965 = _0x193ef4;
      if (_0x2b1965 === void 0x0 && _0x4fc116["long"]) {
        let _0x36fe93 =
          Math["atan2"](
            _0x1c96af[0x1] - _0x54ea7b[0x0][0x1],
            _0x1c96af[0x0] - _0x54ea7b[0x0][0x0],
          ) -
          Math["atan2"](
            _0x54ea7b[0x1][0x1] - _0x54ea7b[0x0][0x1],
            _0x54ea7b[0x1][0x0] - _0x54ea7b[0x0][0x0],
          );
        _0x2b1965 = _0x217593["MathUtils"]["radToDeg"](
          _0x36fe93 > 0x0 ? _0x36fe93 - 0x2 * Math["PI"] : _0x36fe93,
        );
      }
      _0x579762 = _0x7ad01d(_0x54ea7b[0x0], _0x54ea7b[0x1], _0x1c96af, _0x2b1965, _0x1eb033);
    } else {
      if (_0x3ff2d0 === "arc.three")
        _0x579762 = _0x40a8e9(_0x54ea7b[0x0], _0x54ea7b[0x1], _0x1c96af, _0x1eb033);
      else {
        let _0x41eb69 = _0x54ea7b[0x0],
          _0x17f225 = _0x54ea7b[0x1],
          _0x4209d0 = _0x17f225[0x0] - _0x41eb69[0x0],
          _0x56cc42 = _0x17f225[0x1] - _0x41eb69[0x1],
          _0x31b5fb =
            _0x193ef4 ??
            ((_0x1c96af[0x0] - (_0x41eb69[0x0] + _0x17f225[0x0]) / 0x2) * -_0x56cc42 +
              (_0x1c96af[0x1] - (_0x41eb69[0x1] + _0x17f225[0x1]) / 0x2) * _0x4209d0) /
              Math["hypot"](_0x4209d0, _0x56cc42);
        _0x579762 = _0x4f40f9(_0x41eb69, _0x17f225, _0x31b5fb, _0x1eb033);
      }
    }
    if (_0x3ff2d0 === "arc.sector")
      return _0x578e30("face", {
        ..._0x1f6591([_0x24f2c4(_0x54ea7b[0x0]), ..._0x579762["points"]["map"](_0x24f2c4)]),
        name: "扇形面",
        groupId: _0x522d7a["editingGroup"],
      });
    let _0x33daa7 = Fo(_0x522d7a, _0x579762["points"], _0x8ca259);
    return (
      (_0x33daa7["arc"] = {
        mode: _0x3ff2d0,
        segments: _0x1eb033,
        center: _0x579762["center"],
        radius: _0x579762["radius"],
        sweep: _0x579762["sweep"],
      }),
      _0x33daa7
    );
  }
  function _0x3d508a(_0x19b7e4) {
    (Ne(_0x522d7a, _0x19b7e4, "绘制" + _0x19b7e4["name"]),
      (_0x54ea7b = []),
      (_0x8ca259 = null),
      (_0x4fc116["base"] = _0x4fc116["plane"] = null),
      _0x522d7a["input"]["clearAxis"]());
  }
  return _0x4fc116;
}
function We(_0x2ed80a, { mode: _0x58a74e = "polygon" } = {}) {
  let _0x5794f6 = [],
    _0x3714e1 = null,
    _0x508a89 = null,
    _0x5ab67a = 0x6,
    _0x3e2d9a = {
      base: null,
      plane: null,
      preferFace: !0x0,
      hint:
        _0x58a74e === "rotated-rectangle"
          ? "第一角点→基线终点→宽度；输入宽度"
          : "圆心→半径；输入半径,边数（3至256）",
      up(_0x44591e) {
        if (_0x44591e["invalidConstraint"]) throw Error(_0x44591e["label"]);
        if (!_0x3714e1) {
          ((_0x3714e1 = Ue(_0x2ed80a, _0x44591e)),
            (_0x3e2d9a["plane"] = _0x3714e1["plane"]),
            _0x5794f6["push"]([0x0, 0x0]),
            (_0x3e2d9a["base"] = _0x44591e["point"]["clone"]()));
          return;
        }
        let _0x3e4d73 = _0x3aca27(_0x44591e["point"]);
        if (_0x58a74e === "rotated-rectangle" && _0x5794f6["length"] === 0x1) {
          if (Math["hypot"](..._0x3e4d73) < 0.001) throw Error("基线过短");
          (_0x5794f6["push"](_0x3e4d73), (_0x3e2d9a["base"] = _0x44591e["point"]["clone"]()));
          return;
        }
        _0x1dae8f(_0x1605bd(_0x3e4d73));
      },
      move(_0x5ea38e) {
        if (_0x3714e1) {
          if (
            ((_0x508a89 = _0x3aca27(_0x5ea38e["point"])),
            _0x58a74e === "rotated-rectangle" && _0x5794f6["length"] < 0x2)
          ) {
            _0x2ed80a["viewport"]["previewLine"](_0x3714e1["origin"], _0x5ea38e["point"]);
            return;
          }
          try {
            _0x2ed80a["viewport"]["previewEntities"](
              [_0x1605bd(_0x508a89)],
              _0x2ed80a["doc"]["state"],
            );
          } catch {
            _0x2ed80a["viewport"]["clearPreview"]();
          }
        }
      },
      value(_0x184cbe) {
        if (!_0x3714e1) throw Error("请先点击起点");
        let _0x3be8ad = _0x184cbe["split"](/[,，]/),
          _0x76e274 = Number(_0x3be8ad[0x0]);
        if (!Number["isFinite"](_0x76e274) || Math["abs"](_0x76e274) < 0.001)
          throw Error("尺寸无效");
        if (_0x58a74e === "polygon")
          ((_0x5ab67a = Number(_0x3be8ad[0x1] || _0x5ab67a)),
            _0x1dae8f(_0x1605bd(_0x508a89 || [0x1, 0x0], _0x76e274)));
        else {
          if (_0x5794f6["length"] < 0x2) throw Error("请先指定基线");
          _0x1dae8f(_0x1605bd(_0x508a89 || _0x5794f6[0x1], _0x76e274));
        }
      },
      cancel() {
        _0x2ed80a["viewport"]["clearPreview"]();
      },
    };
  function _0x3aca27(_0x3b6b32) {
    let _0x176280 = _0x3b6b32["clone"]()
      ["sub"](_0x3714e1["origin"])
      ["applyQuaternion"](_0x3714e1["q"]["clone"]()["invert"]());
    return [_0x176280["x"], _0x176280["y"]];
  }
  function _0x1605bd(_0xb5e8f2, _0x143364) {
    let _0x18c60;
    if (_0x58a74e === "polygon")
      _0x18c60 = _0x3a21d7(
        [0x0, 0x0],
        _0x143364 ?? Math["hypot"](..._0xb5e8f2),
        _0x5ab67a,
        Math["atan2"](_0xb5e8f2[0x1], _0xb5e8f2[0x0]),
      );
    else {
      let [_0x547e80, _0xf2968a] = _0x5794f6,
        _0x2a767a = _0xf2968a[0x0] - _0x547e80[0x0],
        _0x550c04 = _0xf2968a[0x1] - _0x547e80[0x1],
        _0x4bd769 =
          _0x143364 ??
          ((_0xb5e8f2[0x0] - _0xf2968a[0x0]) * -_0x550c04 +
            (_0xb5e8f2[0x1] - _0xf2968a[0x1]) * _0x2a767a) /
            Math["hypot"](_0x2a767a, _0x550c04);
      _0x18c60 = _0x13b61f(_0x547e80, _0xf2968a, _0x4bd769);
    }
    return _0x578e30("face", {
      ..._0x1f6591(
        _0x18c60["map"]((_0x1f5fb3) =>
          he([..._0x1f5fb3, 0x0])
            ["applyQuaternion"](_0x3714e1["q"])
            ["add"](_0x3714e1["origin"]),
        ),
      ),
      name: _0x58a74e === "polygon" ? _0x5ab67a + "边形面" : "旋转矩形面",
      groupId: _0x2ed80a["editingGroup"],
    });
  }
  function _0x1dae8f(_0x4f13fc) {
    (Ne(_0x2ed80a, _0x4f13fc, "绘制" + _0x4f13fc["name"]),
      (_0x5794f6 = []),
      (_0x3714e1 = null),
      (_0x3e2d9a["base"] = _0x3e2d9a["plane"] = null));
  }
  return _0x3e2d9a;
}
function Zt(_0x2ec176) {
  let _0x48a222 = null,
    _0x1f8acc = [],
    _0x2cadc0 = !0x1,
    _0x4ec7dc = null,
    _0x46e432 = {
      base: null,
      plane: null,
      preferFace: !0x0,
      hint: "按住鼠标自由绘线，松开提交；靠近起点闭合成面",
      down(_0x5c6035) {
        ((_0x48a222 = Ue(_0x2ec176, _0x5c6035)),
          (_0x46e432["plane"] = _0x48a222["plane"]),
          (_0x1f8acc = [_0x5c6035["point"]["clone"]()]),
          (_0x4ec7dc = _0x2ec176["viewport"]["project"](_0x5c6035["point"])),
          (_0x46e432["base"] = _0x5c6035["point"]["clone"]()),
          (_0x2cadc0 = !0x0));
      },
      move(_0x9bd77f, _0xe4ee26) {
        if (!_0x2cadc0 || !(_0xe4ee26["buttons"] & 0x1)) return;
        let _0x1cff40 = _0x2ec176["viewport"]["project"](_0x9bd77f["point"]);
        if (
          !(Math["hypot"](_0x1cff40["x"] - _0x4ec7dc["x"], _0x1cff40["y"] - _0x4ec7dc["y"]) < 0x3)
        ) {
          if (_0x1f8acc["length"] >= 0x200) {
            _0x2ec176["ui"]["message"]("单笔最多512个采样点，请松开后继续", !0x0);
            return;
          }
          ((_0x4ec7dc = _0x1cff40),
            _0x1f8acc["push"](_0x9bd77f["point"]["clone"]()),
            _0x2ec176["viewport"]["previewEntities"]([_0x5dacd4(!0x1)], _0x2ec176["doc"]["state"]));
        }
      },
      up(_0x4bbd00) {
        if (!_0x2cadc0) return;
        if (((_0x2cadc0 = !0x1), _0x1f8acc["length"] < 0x2)) {
          _0x1d4791();
          return;
        }
        let _0x580a0e = _0x2ec176["viewport"]["project"](_0x1f8acc[0x0]),
          _0x25f53e = _0x2ec176["viewport"]["project"](_0x4bbd00["point"]),
          _0xb61bf3 =
            _0x1f8acc["length"] > 0x3 &&
            Math["hypot"](_0x580a0e["x"] - _0x25f53e["x"], _0x580a0e["y"] - _0x25f53e["y"]) < 0xc;
        !_0xb61bf3 &&
          _0x1f8acc["at"](-0x1)["distanceTo"](_0x4bbd00["point"]) > 0.001 &&
          _0x1f8acc["length"] < 0x200 &&
          _0x1f8acc["push"](_0x4bbd00["point"]["clone"]());
        let _0x5b13da;
        if (_0xb61bf3) {
          _0x1f8acc["at"](-0x1)["distanceTo"](_0x1f8acc[0x0]) < 0.00001 && _0x1f8acc["pop"]();
          try {
            _0x5b13da = _0x5dacd4(!0x0);
          } catch (_0x3af7a0) {
            ((_0x5b13da = _0x5dacd4(!0x1)),
              _0x2ec176["ui"]["message"](_0x3af7a0["message"] + "；已保留手绘线", !0x0));
          }
        } else _0x5b13da = _0x5dacd4(!0x1);
        (Ne(_0x2ec176, _0x5b13da, "手绘轮廓"), _0x1d4791());
      },
      suspend() {
        (_0x2cadc0 && _0x1f8acc["length"] >= 0x2 && Ne(_0x2ec176, _0x5dacd4(!0x1), "手绘线段"),
          (_0x2cadc0 = !0x1),
          _0x1d4791());
      },
      cancel() {
        ((_0x2cadc0 = !0x1), _0x1d4791());
      },
    };
  function _0x5dacd4(_0x1badb5) {
    return _0x1badb5
      ? _0x578e30("face", {
          ..._0x1f6591(_0x1f8acc),
          name: "手绘轮廓面",
          groupId: _0x2ec176["editingGroup"],
        })
      : _0x578e30("curve", {
          name: "手绘线",
          points: _0x1f8acc["map"]((_0x7f4db) =>
            _0x7f4db["clone"]()
              ["sub"](_0x48a222["origin"])
              ["applyQuaternion"](_0x48a222["q"]["clone"]()["invert"]())
              ["toArray"](),
          ),
          position: _0x48a222["origin"]["toArray"](),
          quaternion: _0x48a222["q"]["toArray"](),
          groupId: _0x2ec176["editingGroup"],
        });
  }
  function _0x1d4791() {
    ((_0x1f8acc = []),
      (_0x48a222 = null),
      (_0x46e432["base"] = _0x46e432["plane"] = null),
      _0x2ec176["viewport"]["clearPreview"]());
  }
  return _0x46e432;
}
function _t(_0x26aebb) {
  let _0x4a5af7 = null,
    _0x51536d = null,
    _0x980809 = 0x0,
    _0x17505d = null,
    _0x1220b2 = {
      base: null,
      plane: null,
      preferFace: !0x0,
      hint: "点击未拉伸平面边界→向内/外偏移；输入正值向内、负值向外（mm）",
      up(_0xe22106) {
        if (_0xe22106["invalidConstraint"]) throw Error(_0xe22106["label"]);
        if (!_0x4a5af7) {
          let _0x44417e = _0x26aebb["doc"]["state"]["entities"]["find"](
            (_0x1d775e) => _0x1d775e["id"] === _0xe22106["id"],
          );
          if (
            _0x44417e?.["type"] !== "face" ||
            Math["abs"](_0x44417e["depth"]) > 0.0001 ||
            _0x44417e["locked"] ||
            _0x44417e["hidden"]
          )
            throw Error("请选择未拉伸且未锁定的平面");
          if (_0x44417e["holes"]?.["length"])
            throw Error("请先选择单环平面；已有内环请擦除分界后再偏移");
          ((_0x4a5af7 = structuredClone(_0x44417e)),
            (_0x51536d = _0xe22106["point"]
              ["clone"]()
              ["applyMatrix4"](_0x4ec581(_0x44417e, _0x26aebb["doc"]["state"])["invert"]())));
          let _0x589f45 = _0x44417e["scale"] || [0x1, 0x1, 0x1],
            _0x57adf2 = _0x44417e["polygon"]["map"]((_0x94a096) => [
              _0x94a096[0x0] * _0x589f45[0x0],
              _0x94a096[0x1] * _0x589f45[0x1],
            ]),
            _0x1aadd4 = [_0x51536d["x"] * _0x589f45[0x0], _0x51536d["y"] * _0x589f45[0x1]],
            _0x54cd76 = _0x57adf2["reduce"](
              (_0x5d8f1a, _0x1c94f6, _0x2a8038) =>
                _0x5d8f1a +
                _0x1c94f6[0x0] * _0x57adf2[(_0x2a8038 + 0x1) % _0x57adf2["length"]][0x1] -
                _0x1c94f6[0x1] * _0x57adf2[(_0x2a8038 + 0x1) % _0x57adf2["length"]][0x0],
              0x0,
            );
          ((_0x17505d = _0x57adf2["map"]((_0x4ddac0, _0x412c10) => {
            let _0xecf1ac = _0x57adf2[(_0x412c10 + 0x1) % _0x57adf2["length"]],
              _0x33bbf9 = _0xecf1ac[0x0] - _0x4ddac0[0x0],
              _0x215743 = _0xecf1ac[0x1] - _0x4ddac0[0x1],
              _0x375223 = Math["max"](
                0x0,
                Math["min"](
                  0x1,
                  ((_0x1aadd4[0x0] - _0x4ddac0[0x0]) * _0x33bbf9 +
                    (_0x1aadd4[0x1] - _0x4ddac0[0x1]) * _0x215743) /
                    (_0x33bbf9 * _0x33bbf9 + _0x215743 * _0x215743),
                ),
              );
            return {
              a: _0x4ddac0,
              b: _0xecf1ac,
              sign: Math["sign"](_0x54cd76),
              distance: Math["hypot"](
                _0x1aadd4[0x0] - _0x4ddac0[0x0] - _0x375223 * _0x33bbf9,
                _0x1aadd4[0x1] - _0x4ddac0[0x1] - _0x375223 * _0x215743,
              ),
            };
          })["sort"]((_0x361af5, _0x2f2af9) => _0x361af5["distance"] - _0x2f2af9["distance"])[0x0]),
            (_0x1220b2["base"] = _0xe22106["point"]["clone"]()),
            (_0x1220b2["plane"] = new _0x217593["Plane"]()["setFromNormalAndCoplanarPoint"](
              he([0x0, 0x0, 0x1])["applyQuaternion"](
                new _0x217593["Quaternion"](..._0x44417e["quaternion"]),
              ),
              _0xe22106["point"],
            )));
          return;
        }
        _0xb0bd3e(_0x980809);
      },
      move(_0x52a76a) {
        if (!_0x4a5af7) return;
        let _0x340ac3 = _0x52a76a["point"]
            ["clone"]()
            ["applyMatrix4"](_0x4ec581(_0x4a5af7, _0x26aebb["doc"]["state"])["invert"]()),
          _0x2942c2 = _0x4a5af7["scale"] || [0x1, 0x1, 0x1],
          _0x47af4c = _0x17505d["b"][0x0] - _0x17505d["a"][0x0],
          _0x46c572 = _0x17505d["b"][0x1] - _0x17505d["a"][0x1];
        _0x980809 =
          (((_0x340ac3["x"] * _0x2942c2[0x0] - _0x17505d["a"][0x0]) * -_0x46c572 +
            (_0x340ac3["y"] * _0x2942c2[0x1] - _0x17505d["a"][0x1]) * _0x47af4c) /
            Math["hypot"](_0x47af4c, _0x46c572)) *
          _0x17505d["sign"];
        try {
          let _0x29b64f = _0x3038b5(_0x980809);
          _0x26aebb["viewport"]["previewEntities"](_0x29b64f, _0x26aebb["doc"]["state"]);
          let _0x418316 = _0x26aebb["viewport"]["objects"]["get"](_0x4a5af7["id"]);
          (_0x418316 && (_0x418316["visible"] = !0x1),
            _0x26aebb["ui"]["setMeasure"](_0x980809["toFixed"](0x3)));
        } catch (_0x2ec3e9) {
          (_0x26aebb["viewport"]["clearPreview"](),
            _0x5c1654(),
            _0x26aebb["ui"]["message"](_0x2ec3e9["message"], !0x0));
        }
      },
      value(_0x15cd20) {
        _0xb0bd3e(Number(_0x15cd20));
      },
      cancel() {
        (_0x26aebb["viewport"]["clearPreview"](), _0x5c1654());
      },
    };
  function _0x3038b5(_0x2b3bae) {
    if (!_0x4a5af7 || !Number["isFinite"](_0x2b3bae)) throw Error("请先选择平面并输入偏移距离");
    let _0xb7b3ee = _0x4a5af7["scale"] || [0x1, 0x1, 0x1],
      _0x52cc27 = _0x837671(
        _0x4a5af7["polygon"]["map"]((_0x4013f2) => [
          _0x4013f2[0x0] * _0xb7b3ee[0x0],
          _0x4013f2[0x1] * _0xb7b3ee[0x1],
        ]),
        _0x2b3bae,
      )["map"]((_0x46e5d6) => [_0x46e5d6[0x0] / _0xb7b3ee[0x0], _0x46e5d6[0x1] / _0xb7b3ee[0x1]]),
      _0x3a7198 = structuredClone(_0x4a5af7),
      _0xae51e1 = structuredClone(_0x4a5af7);
    return (
      (_0xae51e1["id"] = crypto["randomUUID"]()),
      (_0xae51e1["name"] = "偏移内面"),
      _0x2b3bae > 0x0
        ? ((_0x3a7198["holes"] = [_0x52cc27]), (_0xae51e1["polygon"] = _0x52cc27))
        : ((_0x3a7198["id"] = crypto["randomUUID"]()),
          (_0x3a7198["polygon"] = _0x52cc27),
          (_0x3a7198["holes"] = [_0x4a5af7["polygon"]]),
          (_0xae51e1["id"] = _0x4a5af7["id"])),
      [_0x3a7198, _0xae51e1]
    );
  }
  function _0xb0bd3e(_0x4d5f9e) {
    let _0x350625 = _0x3038b5(_0x4d5f9e);
    (_0x26aebb["doc"]["transact"]("等距偏移并分割平面", (_0x3fde58) => {
      ((_0x3fde58["entities"] = _0x3fde58["entities"]["filter"](
        (_0x2a8dfb) => _0x2a8dfb["id"] !== _0x4a5af7["id"],
      )),
        _0x3fde58["entities"]["push"](..._0x350625));
    }),
      _0x26aebb["doc"]["select"](_0x350625["map"]((_0x294670) => _0x294670["id"])),
      _0x5c1654(),
      _0x26aebb["viewport"]["clearPreview"](),
      (_0x4a5af7 = null),
      (_0x1220b2["base"] = _0x1220b2["plane"] = null));
  }
  function _0x5c1654() {
    let _0x244eec = _0x26aebb["viewport"]["objects"]["get"](_0x4a5af7?.["id"]);
    _0x244eec && (_0x244eec["visible"] = !_0x4a5af7["hidden"]);
  }
  function _0x45fec4(_0x3dc874, _0x30d59c) {
    let _0x300887 = !0x1;
    for (
      let _0x1fc061 = 0x0, _0x2b7958 = _0x30d59c["length"] - 0x1;
      _0x1fc061 < _0x30d59c["length"];
      _0x2b7958 = _0x1fc061++
    )
      _0x30d59c[_0x1fc061][0x1] > _0x3dc874["y"] != _0x30d59c[_0x2b7958][0x1] > _0x3dc874["y"] &&
        _0x3dc874["x"] <
          ((_0x30d59c[_0x2b7958][0x0] - _0x30d59c[_0x1fc061][0x0]) *
            (_0x3dc874["y"] - _0x30d59c[_0x1fc061][0x1])) /
            (_0x30d59c[_0x2b7958][0x1] - _0x30d59c[_0x1fc061][0x1]) +
            _0x30d59c[_0x1fc061][0x0] &&
        (_0x300887 = !_0x300887);
    return _0x300887;
  }
  return _0x1220b2;
}
import * as _0x561af5 from "three";
import * as _0x47cd88 from "three";
async function Ze(
  _0x39bd95,
  _0x4c643b,
  _0x1995da,
  { copy: _0x36dc7f = !0x1, label: _0x5ee268 = "变换对象", guard: _0xd5d9f8 = () => !0x0 } = {},
) {
  let _0x4b5fa7 = _0x39bd95["doc"]["snapshot"](),
    _0x59fbc9 = _0x39bd95["doc"]["serialize"](),
    _0x4bea1b = _0x4b5fa7["entities"]["filter"]((_0x4b41b5) =>
      _0x4c643b["includes"](_0x4b41b5["id"]),
    );
  if (
    !_0x4bea1b["length"] ||
    _0x4bea1b["some"]((_0x4a5b2d) => _0x4a5b2d["locked"] || _0x4a5b2d["hidden"])
  )
    throw Error("请选择未锁定的可见对象");
  let _0x27beee = new Set(
    (_0x4b5fa7["connections"] || [])
      ["filter"]((_0x1afd60) => _0x1afd60["purpose"] !== "machining-plan")
      ["flatMap"]((_0x1fbdd8) => [
        _0x1fbdd8["srcEntityId"],
        _0x1fbdd8["dstEntityId"],
        ..._0x1fbdd8["connectorEntityIds"],
      ]),
  );
  if (_0x4bea1b["some"]((_0x558685) => _0x27beee["has"](_0x558685["id"])))
    throw Error("已安装接头不支持缩放或镜像；请先移除所属连接件");
  if (
    _0x1995da["determinant"]() < 0x0 &&
    _0x4bea1b["some"]((_0x5d97af) => _0x5d97af["manualMachining"]?.["length"])
  )
    throw Error("带手动孔位的型材暂不支持镜像；请先移除或重建手动加工标注");
  let _0x3aebbd = [],
    _0x47c4eb = [],
    _0x43d1ea = new Map(),
    _0x41dd13 = new Map();
  for (let _0x5c45b4 of _0x4bea1b) {
    let _0x312514 = structuredClone(_0x5c45b4),
      _0x2b7ecd = !0x1,
      _0x1572d3 = !0x1,
      _0x182260 = _0x4b5fa7["definitions"][_0x5c45b4["componentId"]]?.["kind"] === "profile";
    if (_0x5c45b4["type"] === "dimension") {
      for (let _0x6ac847 of _0x312514["endpoints"])
        _0x6ac847["ref"] ||
          (_0x6ac847["point"] = new _0x47cd88["Vector3"](..._0x6ac847["point"])
            ["applyMatrix4"](_0x1995da)
            ["toArray"]());
      _0x312514["offset"] = new _0x47cd88["Vector3"](...(_0x312514["offset"] || [0x0, 0x0, 0x28]))
        ["applyMatrix3"](new _0x47cd88["Matrix3"]()["setFromMatrix4"](_0x1995da))
        ["toArray"]();
    } else {
      if (_0x182260) {
        let _0x17c0da = _0x4ec581(_0x5c45b4, _0x4b5fa7),
          _0x1ee41a = new _0x47cd88["Vector3"]()
            ["setFromMatrixColumn"](_0x17c0da, 0x0)
            ["applyMatrix3"](new _0x47cd88["Matrix3"]()["setFromMatrix4"](_0x1995da)),
          _0x1f6fc9 = new _0x47cd88["Vector3"]()
            ["setFromMatrixColumn"](_0x17c0da, 0x1)
            ["applyMatrix3"](new _0x47cd88["Matrix3"]()["setFromMatrix4"](_0x1995da)),
          _0x121ad4 = new _0x47cd88["Vector3"]()
            ["setFromMatrixColumn"](_0x17c0da, 0x2)
            ["applyMatrix3"](new _0x47cd88["Matrix3"]()["setFromMatrix4"](_0x1995da));
        if (
          Math["abs"](_0x1ee41a["length"]() - 0x1) > 1e-7 ||
          Math["abs"](_0x1f6fc9["length"]() - 0x1) > 1e-7 ||
          Math["abs"](_0x1ee41a["dot"](_0x1f6fc9)) > 1e-7 ||
          Math["abs"](_0x1ee41a["dot"](_0x121ad4)) / _0x121ad4["length"]() > 1e-7 ||
          Math["abs"](_0x1f6fc9["dot"](_0x121ad4)) / _0x121ad4["length"]() > 1e-7
        )
          throw Error("标准型材仅能沿自身长度轴缩放；请先创建自定义组件");
        if (_0x1995da["determinant"]() < 0x0)
          ((_0x312514 = _0x179011(_0x5c45b4, _0x1995da)), (_0x1572d3 = !0x0));
        else {
          let _0x4ff7a9 = _0x28baf3(_0x1995da["clone"]()["multiply"](_0x17c0da));
          if (!_0x4ff7a9) throw Error("标准型材不能剪切");
          ((_0x312514["position"] = _0x4ff7a9["position"]),
            (_0x312514["quaternion"] = _0x4ff7a9["quaternion"]));
        }
        ((_0x312514["length"] = _0x3bbd2a(_0x121ad4["length"](), {
          max: _0x4b5fa7["definitions"][_0x5c45b4["componentId"]]["maxLength"] || 0xf4240,
        })),
          delete _0x312514["scale"]);
      } else {
        let _0xdda6f7 = _0x28baf3(
          _0x1995da["clone"]()["multiply"](_0x4ec581(_0x5c45b4, _0x4b5fa7)),
        );
        if (_0xdda6f7) Object["assign"](_0x312514, _0xdda6f7);
        else {
          let _0x276896 = await _0x111b90(_0x39bd95, [_0x5c45b4], _0x4b5fa7, _0x5c45b4["name"], {
            matrix: _0x1995da,
          });
          (_0x47c4eb["push"](_0x276896["definition"]),
            (_0x312514 = {
              ..._0x312514,
              type: "component",
              componentId: _0x276896["definition"]["id"],
              position: _0x276896["anchor"]["toArray"](),
              quaternion: [0x0, 0x0, 0x0, 0x1],
              scale: [0x1, 0x1, 0x1],
            }));
          for (let _0x504f37 of [
            "polygon",
            "holes",
            "depth",
            "size",
            "materialId",
            "partMaterials",
            "surfaceMaterials",
            "textureMatrix",
          ])
            delete _0x312514[_0x504f37];
          _0x2b7ecd = !0x0;
        }
      }
    }
    (_0x36dc7f &&
      ((_0x312514["id"] = crypto["randomUUID"]()),
      _0x312514["groupId"] &&
        (_0x41dd13["has"](_0x312514["groupId"]) ||
          _0x41dd13["set"](_0x312514["groupId"], crypto["randomUUID"]()),
        (_0x312514["groupId"] = _0x41dd13["get"](_0x312514["groupId"])))),
      _0x43d1ea["set"](_0x5c45b4["id"], { out: _0x312514, baked: _0x2b7ecd, reversed: _0x1572d3 }),
      _0x3aebbd["push"](_0x312514));
  }
  if (!_0xd5d9f8()) throw Error("已取消变换");
  if (_0x39bd95["doc"]["serialize"]() !== _0x59fbc9) throw Error("变换期间工程已更改，请重试");
  return (
    _0x39bd95["doc"]["transact"](_0x5ee268, (_0x4fa1ce) => {
      for (let _0x953f53 of _0x47c4eb)
        ((_0x4fa1ce["definitions"][_0x953f53["id"]] = _0x953f53),
          Object["assign"](_0x4fa1ce["materials"], _0x953f53["resources"]["materials"]),
          Object["assign"](_0x4fa1ce["assets"], _0x953f53["resources"]["assets"]));
      for (let _0x7d24e0 of _0x3aebbd)
        _0x36dc7f
          ? _0x4fa1ce["entities"]["push"](_0x7d24e0)
          : (_0x4fa1ce["entities"][
              _0x4fa1ce["entities"]["findIndex"]((_0x4da348) => _0x4da348["id"] === _0x7d24e0["id"])
            ] = _0x7d24e0);
      for (let _0x1a9762 of _0x4fa1ce["entities"]["filter"](
        (_0x1c9252) =>
          _0x1c9252["type"] === "dimension" &&
          (!_0x36dc7f || _0x3aebbd["some"]((_0x35dffc) => _0x35dffc["id"] === _0x1c9252["id"])),
      ))
        for (let _0x4d4972 of _0x1a9762["endpoints"]) {
          let _0x5c0007 = _0x43d1ea["get"](_0x4d4972["ref"]?.["entityId"]);
          if (!_0x5c0007) continue;
          let _0x22f1be =
            _0x4b5fa7["entities"]["find"](
              (_0xc06a58) =>
                _0xc06a58["id"] ===
                (_0x36dc7f
                  ? _0x4bea1b["find"](
                      (_0x3f9a1a) =>
                        _0x43d1ea["get"](_0x3f9a1a["id"])?.["out"]["id"] === _0x1a9762["id"],
                    )?.["id"]
                  : _0x1a9762["id"]),
            )?.["endpoints"]?.[_0x1a9762["endpoints"]["indexOf"](_0x4d4972)] || _0x4d4972;
          if (_0x5c0007["baked"]) {
            let _0x44c1db = _0xd58c04(_0x22f1be, _0x4b5fa7)["point"]["applyMatrix4"](_0x1995da);
            _0x4d4972["ref"] = {
              entityId: _0x5c0007["out"]["id"],
              local: _0x44c1db["applyMatrix4"](_0x4ec581(_0x5c0007["out"], _0x4fa1ce)["invert"]())[
                "toArray"
              ](),
            };
          } else
            ((_0x4d4972["ref"]["entityId"] = _0x5c0007["out"]["id"]),
              _0x5c0007["reversed"] &&
                (_0x4d4972["ref"]["local"] &&
                  (_0x4d4972["ref"]["local"][0x2] = 0x1 - _0x4d4972["ref"]["local"][0x2]),
                _0x4d4972["ref"]["end"] !== void 0x0 &&
                  (_0x4d4972["ref"]["end"] = 0x1 - _0x4d4972["ref"]["end"])));
        }
    }),
    _0x39bd95["doc"]["select"](_0x3aebbd["map"]((_0x2fac01) => _0x2fac01["id"])),
    _0x3aebbd
  );
}
import * as _0x59abc7 from "three";
function Ao(_0x19ca5d, _0x57c03e) {
  return _0x19ca5d["type"] === "face"
    ? _0x171b28(_0x19ca5d)
    : _0x19ca5d["type"] === "line"
      ? [{ id: "0", a: [0x0, 0x0, 0x0], b: _0x19ca5d["end"] }]
      : _0x19ca5d["type"] === "curve"
        ? _0x19ca5d["points"]
            ["slice"](0x1)
            ["map"]((_0x2d1fa0, _0x20ea23) => ({
              id: String(_0x20ea23),
              a: _0x19ca5d["points"][_0x20ea23],
              b: _0x2d1fa0,
            }))
        : [];
}
function Ie(_0x5da72a, _0x152f5c, _0x19cea6, _0x484df4 = 0xa) {
  let _0x1574e9 = _0x5da72a["doc"]["state"],
    _0x2c83c8 = _0x5da72a["viewport"]["hit"](_0x152f5c, _0x19cea6),
    _0x57e9bc = _0x5da72a["viewport"]["ray"]["ray"],
    _0x5c665e = null;
  for (let _0x12e554 of _0x1574e9["entities"]) {
    if (
      _0x12e554["hidden"] ||
      _0x12e554["locked"] ||
      (_0x5da72a["editingGroup"] && _0x12e554["groupId"] !== _0x5da72a["editingGroup"])
    )
      continue;
    let _0x4db1e5 = Ao(_0x12e554, _0x1574e9);
    if (!_0x4db1e5["length"]) continue;
    let _0xe43a41 = _0x4ec581(_0x12e554, _0x1574e9);
    for (let _0x2d84f4 of _0x4db1e5) {
      let _0x56427c = new _0x59abc7["Vector3"](..._0x2d84f4["a"])["applyMatrix4"](_0xe43a41),
        _0xd20eff = new _0x59abc7["Vector3"](..._0x2d84f4["b"])["applyMatrix4"](_0xe43a41),
        _0x4919dc = _0x5da72a["viewport"]["project"](_0x56427c),
        _0x455e95 = _0x5da72a["viewport"]["project"](_0xd20eff),
        _0x339055 = _0x455e95["x"] - _0x4919dc["x"],
        _0x1d7644 = _0x455e95["y"] - _0x4919dc["y"],
        _0x55774b = Math["max"](
          0x0,
          Math["min"](
            0x1,
            ((_0x152f5c - _0x4919dc["x"]) * _0x339055 + (_0x19cea6 - _0x4919dc["y"]) * _0x1d7644) /
              (_0x339055 * _0x339055 + _0x1d7644 * _0x1d7644 || 0x1),
          ),
        ),
        _0x9a9985 = Math["hypot"](
          _0x152f5c - _0x4919dc["x"] - _0x339055 * _0x55774b,
          _0x19cea6 - _0x4919dc["y"] - _0x1d7644 * _0x55774b,
        ),
        _0x3cddb9 = _0x56427c["clone"]()["lerp"](_0xd20eff, _0x55774b);
      if (
        _0x9a9985 > _0x484df4 ||
        _0x3cddb9["clone"]()["project"](_0x5da72a["viewport"]["camera"])["z"] > 0x1
      )
        continue;
      let _0x213790 = _0x5da72a["viewport"]["project"](_0x3cddb9);
      _0x5da72a["viewport"]["setRay"](_0x213790["x"], _0x213790["y"]);
      let _0x35c8be = _0x5da72a["viewport"]["hit"](_0x213790["x"], _0x213790["y"]);
      (_0x35c8be &&
        _0x35c8be["distance"] +
          Math["max"](
            0.1,
            _0x3cddb9["distanceTo"](_0x5da72a["viewport"]["camera"]["position"]) * 0.00001,
          ) <
          _0x5da72a["viewport"]["ray"]["ray"]["origin"]["distanceTo"](_0x3cddb9)) ||
        ((!_0x5c665e || _0x9a9985 < _0x5c665e["distance"]) &&
          (_0x5c665e = {
            entity: _0x12e554,
            edge: _0x2d84f4,
            a: _0x56427c,
            b: _0xd20eff,
            point: _0x3cddb9,
            distance: _0x9a9985,
          }));
    }
  }
  return (_0x5da72a["viewport"]["setRay"](_0x152f5c, _0x19cea6), _0x5c665e);
}
var Se = (_0x1e4337, _0x423e05) => _0x1e4337["distanceToSquared"](_0x423e05) < 1e-7;
function Jt(_0xd4d1a3, _0x4e76bc) {
  let _0x3eaf22 = new Set(),
    _0x5b32cc = new Map();
  for (let _0x3aba16 of _0x4e76bc)
    (_0x5b32cc["has"](_0x3aba16["entity"]["id"]) ||
      _0x5b32cc["set"](_0x3aba16["entity"]["id"], { ..._0x3aba16, edgeIds: new Set() }),
      _0x5b32cc["get"](_0x3aba16["entity"]["id"])["edgeIds"]["add"](_0x3aba16["edge"]["id"]));
  for (let _0x20e645 of _0x5b32cc["values"]()) {
    let _0x2d893f = _0xd4d1a3["entities"]["find"](
      (_0x34255a) => _0x34255a["id"] === _0x20e645["entity"]["id"],
    );
    if (
      !_0x2d893f ||
      _0x2d893f["locked"] ||
      _0x2d893f["hidden"] ||
      _0x3eaf22["has"](_0x2d893f["id"])
    )
      continue;
    if (_0x2d893f["groupId"] && !_0x20e645["editingGroup"]) {
      for (let _0x259e57 of _0xd4d1a3["entities"])
        _0x259e57["groupId"] === _0x2d893f["groupId"] &&
          !_0x259e57["locked"] &&
          _0x3eaf22["add"](_0x259e57["id"]);
      continue;
    }
    if (_0x2d893f["type"] === "component" || _0x2d893f["type"] === "guide") {
      _0x3eaf22["add"](_0x2d893f["id"]);
      continue;
    }
    if (_0x2d893f["type"] === "line") {
      _0x3eaf22["add"](_0x2d893f["id"]);
      continue;
    }
    if (_0x2d893f["type"] === "curve") {
      let _0x228373 = [],
        _0xb98753 = [_0x2d893f["points"][0x0]];
      for (let _0x354c41 = 0x0; _0x354c41 < _0x2d893f["points"]["length"] - 0x1; _0x354c41++)
        _0x20e645["edgeIds"]["has"](String(_0x354c41))
          ? (_0xb98753["length"] >= 0x2 && _0x228373["push"](_0xb98753),
            (_0xb98753 = [_0x2d893f["points"][_0x354c41 + 0x1]]))
          : _0xb98753["push"](_0x2d893f["points"][_0x354c41 + 0x1]);
      (_0xb98753["length"] >= 0x2 && _0x228373["push"](_0xb98753),
        _0x3eaf22["add"](_0x2d893f["id"]));
      for (let _0x3a93a6 of _0x228373)
        _0xd4d1a3["entities"]["push"](
          _0x578e30("curve", {
            ...structuredClone(_0x2d893f),
            id: crypto["randomUUID"](),
            points: _0x3a93a6,
          }),
        );
      continue;
    }
    if (_0x2d893f["type"] !== "face") continue;
    let _0x3a20b7 = _0x4ec581(_0x2d893f, _0xd4d1a3),
      _0x172884 = (_0x125068) => new _0x59abc7["Vector3"](..._0x125068)["applyMatrix4"](_0x3a20b7),
      _0xfb335c = _0x171b28(_0x2d893f)["filter"]((_0x3dbcda) =>
        _0x20e645["edgeIds"]["has"](_0x3dbcda["id"]),
      ),
      _0x13d6da = _0xfb335c[0x0];
    if (!_0x13d6da) continue;
    let _0x5ecd3c = !0x1;
    for (let _0x5e9776 of _0xd4d1a3["entities"]["filter"](
      (_0x118cef) =>
        _0x118cef["type"] === "face" &&
        Math["abs"](_0x118cef["depth"]) < 1e-8 &&
        !_0x118cef["locked"] &&
        !_0x118cef["hidden"] &&
        _0x118cef["groupId"] === _0x2d893f["groupId"] &&
        !_0x3eaf22["has"](_0x118cef["id"]),
    )) {
      let _0x3142b2 = _0x4ec581(_0x5e9776, _0xd4d1a3);
      for (let _0x3b7b00 = 0x0; _0x3b7b00 < (_0x5e9776["holes"] || [])["length"]; _0x3b7b00++) {
        let _0x54db1e = _0x5e9776["holes"][_0x3b7b00]["map"]((_0x11ee6c) =>
            new _0x59abc7["Vector3"](..._0x11ee6c, 0x0)["applyMatrix4"](_0x3142b2),
          ),
          _0x1a4532 = _0xd4d1a3["entities"]["find"](
            (_0xd4a220) =>
              _0xd4a220["id"] !== _0x5e9776["id"] &&
              _0xd4a220["type"] === "face" &&
              !_0xd4a220["locked"] &&
              !_0xd4a220["hidden"] &&
              _0xd4a220["groupId"] === _0x2d893f["groupId"] &&
              Math["abs"](_0xd4a220["depth"]) < 1e-8 &&
              _0xd4a220["polygon"]["length"] === _0x54db1e["length"] &&
              _0xd4a220["polygon"]["every"]((_0xf1d03b) =>
                _0x54db1e["some"]((_0x39abb7) =>
                  Se(
                    _0x39abb7,
                    new _0x59abc7["Vector3"](..._0xf1d03b, 0x0)["applyMatrix4"](
                      _0x4ec581(_0xd4a220, _0xd4d1a3),
                    ),
                  ),
                ),
              ),
          );
        if (!_0x1a4532 || ![_0x1a4532["id"], _0x5e9776["id"]]["includes"](_0x2d893f["id"]))
          continue;
        let _0x38d8a3 = _0x172884(_0x13d6da["a"]),
          _0x1f0606 = _0x172884(_0x13d6da["b"]);
        if (
          !_0x54db1e["some"](
            (_0x15b264, _0x46c020) =>
              (Se(_0x15b264, _0x38d8a3) &&
                Se(_0x54db1e[(_0x46c020 + 0x1) % _0x54db1e["length"]], _0x1f0606)) ||
              (Se(_0x15b264, _0x1f0606) &&
                Se(_0x54db1e[(_0x46c020 + 0x1) % _0x54db1e["length"]], _0x38d8a3)),
          )
        )
          continue;
        let _0x233355 = _0x3142b2["clone"]()["invert"](),
          _0x2aa44a = (_0x1a4532["holes"] || [])["map"]((_0x22860f) =>
            _0x22860f["map"]((_0x222c50) => {
              let _0x5122c5 = new _0x59abc7["Vector3"](..._0x222c50, 0x0)
                ["applyMatrix4"](_0x4ec581(_0x1a4532, _0xd4d1a3))
                ["applyMatrix4"](_0x233355);
              return [_0x5122c5["x"], _0x5122c5["y"]];
            }),
          );
        (_0x5e9776["holes"]["splice"](_0x3b7b00, 0x1, ..._0x2aa44a),
          _0x3eaf22["add"](_0x1a4532["id"]),
          (_0x5ecd3c = !0x0));
        break;
      }
      if (_0x5ecd3c) break;
    }
    if (!_0x5ecd3c) {
      if ((_0x3eaf22["add"](_0x2d893f["id"]), Math["abs"](_0x2d893f["depth"]) > 1e-8)) {
        for (let _0x537cfd of _0xb63f33(_0x2d893f, _0xd4d1a3))
          _0xfb335c["some"]((_0x3e58d9) => _0x3e58d9["surfaces"]["includes"](_0x537cfd["id"])) ||
            _0xd4d1a3["entities"]["push"](_0x537cfd["entity"]);
      } else {
        for (let _0x4ed6ca of _0x171b28(_0x2d893f))
          if (!_0x20e645["edgeIds"]["has"](_0x4ed6ca["id"])) {
            let _0x53cffd = _0x172884(_0x4ed6ca["a"]),
              _0x192807 = _0x172884(_0x4ed6ca["b"]);
            _0xd4d1a3["entities"]["push"](
              _0x578e30("line", {
                name: "保留轮廓边",
                position: _0x53cffd["toArray"](),
                end: _0x192807["sub"](_0x53cffd)["toArray"](),
                groupId: _0x2d893f["groupId"],
                color: _0x2d893f["color"],
              }),
            );
          }
      }
    }
  }
  return (
    _0x3162d6(_0xd4d1a3, _0x3eaf22),
    (_0xd4d1a3["entities"] = _0xd4d1a3["entities"]["filter"](
      (_0x3acf6d) =>
        !_0x3eaf22["has"](_0x3acf6d["id"]) &&
        !(
          _0x3acf6d["type"] === "dimension" &&
          _0x3acf6d["endpoints"]["some"]((_0x2ade63) =>
            _0x3eaf22["has"](_0x2ade63["ref"]?.["entityId"]),
          )
        ),
    )),
    _0x3eaf22
  );
}
import * as _0x2f3a2a from "three";
var _e = 0xe,
  me = 0xc,
  zo = 0x12,
  No = 0.0001,
  eo = new WeakMap(),
  Ce = (_0x152a08, _0x4e76a9, _0x22cc26) =>
    _0x4e76a9["clone"]()
      ["sub"](_0x152a08)
      ["addScaledVector"](_0x22cc26, -_0x4e76a9["clone"]()["sub"](_0x152a08)["dot"](_0x22cc26))
      ["length"]() <= No;
function to(_0x4188c4, _0xd2d19f = null, _0x2bb187 = null) {
  let _0x401583 = _0x4188c4["viewport"],
    { x: _0x4e9d25, y: _0x45f1f4 } = _0x4188c4["input"]["pointer"],
    _0xed53e2 =
      _0x4188c4["input"]["axis"] &&
      new _0x2f3a2a["Vector3"](..._0x4188c4["input"]["axis"])["normalize"](),
    _0x1ca067 = _0x401583["hit"](_0x4e9d25, _0x45f1f4),
    _0x52350f = _0x1ca067?.["object"]["userData"]["entityId"],
    _0x54c9d8 = new Map(
      _0x4188c4["doc"]["state"]["entities"]["map"]((_0x23cd2d) => [_0x23cd2d["id"], _0x23cd2d]),
    ),
    _0x57fb06 = _0x54c9d8["get"](_0x52350f),
    _0x3c955d = (_0x45a343) =>
      _0x45a343 &&
      !_0x45a343["hidden"] &&
      (!_0x4188c4["editingGroup"] || _0x45a343["groupId"] === _0x4188c4["editingGroup"]) &&
      (!_0x4188c4["editingBoardId"] || _0x45a343["id"] === _0x4188c4["editingBoardId"]),
    _0x58b5fc = [],
    _0x26aad0 = Ie(_0x4188c4, _0x4e9d25, _0x45f1f4, me);
  _0x26aad0 &&
    _0x3c955d(_0x26aad0["entity"]) &&
    _0x58b5fc["push"]({
      a: _0x26aad0["a"],
      b: _0x26aad0["b"],
      id: _0x26aad0["entity"]["id"],
      semantic: !0x0,
    });
  let _0x5da8f5 = [
      ..._0x401583["camera"]["position"]["toArray"](),
      ..._0x401583["camera"]["quaternion"]["toArray"](),
      _0x401583["camera"]["zoom"],
      _0x401583["camera"]["projectionMatrix"]["elements"]["join"](","),
    ]["join"](","),
    _0x1ef197 = [...(_0x401583["objects"] || [])]["filter"](([_0x1b0dc3, _0x2e7c82]) => {
      let _0x1af2cd = _0x54c9d8["get"](_0x1b0dc3);
      if (!_0x2e7c82["visible"] || !_0x3c955d(_0x1af2cd)) return !0x1;
      if (_0x1b0dc3 === _0x52350f) return !0x0;
      let _0x5b1082 = _0x2e7c82["matrixWorld"]["elements"]["join"](","),
        _0x312eeb = eo["get"](_0x2e7c82);
      if (
        ((!_0x312eeb ||
          _0x312eeb["key"] !== _0x5b1082 ||
          _0x312eeb["state"] !== _0x4188c4["doc"]["state"]) &&
          ((_0x312eeb = {
            key: _0x5b1082,
            state: _0x4188c4["doc"]["state"],
            box: new _0x2f3a2a["Box3"]()["setFromObject"](_0x2e7c82),
          }),
          eo["set"](_0x2e7c82, _0x312eeb)),
        _0x312eeb["cameraKey"] !== _0x5da8f5)
      ) {
        let _0x40ddf0 = _0x312eeb["box"],
          _0x1a7c1c = 0x1 / 0x0,
          _0x23d5ab = 0x1 / 0x0,
          _0x5c1440 = -0x1 / 0x0,
          _0x26127d = -0x1 / 0x0,
          _0x294196 = !0x1;
        if (!_0x40ddf0["isEmpty"]()) {
          for (let _0x276636 of [_0x40ddf0["min"]["x"], _0x40ddf0["max"]["x"]])
            for (let _0x2f3f4d of [_0x40ddf0["min"]["y"], _0x40ddf0["max"]["y"]])
              for (let _0x3c05cb of [_0x40ddf0["min"]["z"], _0x40ddf0["max"]["z"]]) {
                let _0x4b2505 = _0x401583["project"](
                  new _0x2f3a2a["Vector3"](_0x276636, _0x2f3f4d, _0x3c05cb),
                );
                ((_0x294196 ||= _0x4b2505["z"] > -0x1 && _0x4b2505["z"] < 0x1),
                  (_0x1a7c1c = Math["min"](_0x1a7c1c, _0x4b2505["x"])),
                  (_0x5c1440 = Math["max"](_0x5c1440, _0x4b2505["x"])),
                  (_0x23d5ab = Math["min"](_0x23d5ab, _0x4b2505["y"])),
                  (_0x26127d = Math["max"](_0x26127d, _0x4b2505["y"])));
              }
        }
        Object["assign"](_0x312eeb, {
          cameraKey: _0x5da8f5,
          minX: _0x1a7c1c,
          minY: _0x23d5ab,
          maxX: _0x5c1440,
          maxY: _0x26127d,
          visible: _0x294196,
        });
      }
      return (
        _0x312eeb["visible"] &&
        _0x4e9d25 >= _0x312eeb["minX"] - me &&
        _0x4e9d25 <= _0x312eeb["maxX"] + me &&
        _0x45f1f4 >= _0x312eeb["minY"] - me &&
        _0x45f1f4 <= _0x312eeb["maxY"] + me
      );
    });
  for (let [_0x26d05f, _0x22b650] of _0x1ef197)
    _0x22b650?.["traverse"]((_0x5d0ad3) => {
      if (
        !_0x5d0ad3["visible"] ||
        (!_0x5d0ad3["userData"]["displayEdge"] && !_0x5d0ad3["userData"]["silhouette"])
      )
        return;
      _0x5d0ad3["parent"]["updateMatrixWorld"](!0x0);
      let _0x393aa3 = _0x5d0ad3["userData"]["silhouette"]
        ? _0x5d0ad3["positions"]
        : _0x5d0ad3["geometry"]["getAttribute"]("instanceStart")?.["data"]["array"];
      if (!_0x393aa3) return;
      let _0x4a4c5e = _0x5d0ad3["userData"]["silhouette"]
        ? _0x5d0ad3["segmentCount"]
        : _0x5d0ad3["geometry"]["instanceCount"];
      for (let _0x342fd3 = 0x0; _0x342fd3 < _0x4a4c5e; _0x342fd3++) {
        let _0x540ced = _0x342fd3 * 0x6,
          _0x3d78bf = new _0x2f3a2a["Vector3"](..._0x393aa3["slice"](_0x540ced, _0x540ced + 0x3))[
            "applyMatrix4"
          ](_0x5d0ad3["parent"]["matrixWorld"]),
          _0x5615a9 = new _0x2f3a2a["Vector3"](
            ..._0x393aa3["slice"](_0x540ced + 0x3, _0x540ced + 0x6),
          )["applyMatrix4"](_0x5d0ad3["parent"]["matrixWorld"]);
        _0x58b5fc["push"]({ a: _0x3d78bf, b: _0x5615a9, id: _0x26d05f });
      }
    });
  let _0x3082ed = (_0x13c112, _0x4bfcea, _0xbe44d1) => {
      let _0x5080a2 = _0x401583["project"](_0x13c112),
        _0x1b0663 = _0x401583["hit"](_0x5080a2["x"], _0x5080a2["y"]),
        _0x1bf2a0 = _0x13c112["distanceTo"](_0x401583["camera"]["position"]);
      if (!_0x1b0663) return !0x0;
      let _0xd9e13f = _0x1bf2a0 - _0x1b0663["point"]["distanceTo"](_0x401583["camera"]["position"]);
      if (_0xd9e13f <= Math["max"](0.1, _0x1bf2a0 * 0.00001)) return !0x0;
      let _0x35a506 = _0x54c9d8["get"](_0x4bfcea),
        _0x3a2de7 = _0x4188c4["doc"]["state"]["definitions"]?.[_0x35a506?.["componentId"]],
        _0x5e4521 = _0x3a2de7?.["bounds"] || _0x3a2de7?.["meshData"]?.["bounds"];
      return (
        _0xbe44d1 === "datum" &&
        _0x1b0663["object"]?.["userData"]["entityId"] === _0x4bfcea &&
        _0x5e4521 &&
        _0xd9e13f <=
          Math["min"](
            _0x5e4521["max"][0x0] - _0x5e4521["min"][0x0],
            _0x5e4521["max"][0x1] - _0x5e4521["min"][0x1],
          ) *
            0.2
      );
    },
    _0x489a3d = null,
    _0x3b677c = (_0x1dbdcc, _0x34204f, _0x396a01, _0x50d03c, _0x5c6edd, _0x52ff7d) => {
      if (
        _0x5c6edd >
          (_0x396a01 === "轴与边交点" && !_0xed53e2
            ? 0x5
            : _0x34204f === "edge"
              ? me
              : _0x34204f === "datum"
                ? 0x8
                : _e) ||
        (_0x489a3d &&
          (_0x52ff7d > _0x489a3d["rank"] ||
            (_0x52ff7d === _0x489a3d["rank"] && _0x5c6edd > _0x489a3d["pixels"] + 0.25)))
      )
        return;
      let _0x36e634 = _0x401583["project"](_0x1dbdcc);
      if (
        _0x36e634["z"] <= -0x1 ||
        _0x36e634["z"] >= 0x1 ||
        (_0xed53e2 && _0xd2d19f && !Ce(_0xd2d19f, _0x1dbdcc, _0xed53e2)) ||
        !_0x3082ed(_0x1dbdcc, _0x50d03c, _0x34204f)
      )
        return;
      let _0x248ad3 = _0x1dbdcc["distanceTo"](_0x401583["camera"]["position"]);
      (!_0x489a3d ||
        _0x52ff7d < _0x489a3d["rank"] ||
        (_0x52ff7d === _0x489a3d["rank"] &&
          (_0x5c6edd < _0x489a3d["pixels"] - 0.25 ||
            (Math["abs"](_0x5c6edd - _0x489a3d["pixels"]) <= 0.25 &&
              _0x248ad3 < _0x489a3d["depth"])))) &&
        (_0x489a3d = {
          point: _0x1dbdcc["clone"](),
          kind: _0x34204f,
          label: _0x396a01,
          id: _0x50d03c,
          marker: !0x0,
          pixels: _0x5c6edd,
          rank: _0x52ff7d,
          depth: _0x248ad3,
        });
    };
  for (let [_0x15eea3] of _0x1ef197) {
    let _0x44d967 = _0x54c9d8["get"](_0x15eea3),
      _0x5c94e4 = _0x4188c4["doc"]["state"]["definitions"]?.[_0x44d967["componentId"]];
    if (!(_0x5c94e4?.["kind"] !== "profile" || !Number["isFinite"](_0x44d967["length"]))) {
      for (let _0x17daf1 of [0x0, 0x1])
        for (let _0x450eb0 of _0x5df127(_0x44d967, _0x5c94e4, _0x17daf1)) {
          let _0x15f05c = _0x401583["project"](_0x450eb0);
          _0x3b677c(
            _0x450eb0,
            "datum",
            "型材外包控制角（名义尺寸）",
            _0x15eea3,
            Math["hypot"](_0x15f05c["x"] - _0x4e9d25, _0x15f05c["y"] - _0x45f1f4),
            -0x1,
          );
        }
    }
  }
  for (let _0x4be4c1 of _0x58b5fc) {
    let _0x9336c3 = _0x401583["project"](_0x4be4c1["a"]),
      _0x4a00e5 = _0x401583["project"](_0x4be4c1["b"]),
      _0x7b62fd = _0x4a00e5["x"] - _0x9336c3["x"],
      _0x1f037d = _0x4a00e5["y"] - _0x9336c3["y"],
      _0x4933b5 = _0x7b62fd * _0x7b62fd + _0x1f037d * _0x1f037d;
    if (_0x4933b5 < 1e-8) continue;
    let _0x19d6c1 = Math["max"](
      0x0,
      Math["min"](
        0x1,
        ((_0x4e9d25 - _0x9336c3["x"]) * _0x7b62fd + (_0x45f1f4 - _0x9336c3["y"]) * _0x1f037d) /
          _0x4933b5,
      ),
    );
    if (
      Math["hypot"](
        _0x4e9d25 - _0x9336c3["x"] - _0x19d6c1 * _0x7b62fd,
        _0x45f1f4 - _0x9336c3["y"] - _0x19d6c1 * _0x1f037d,
      ) > _e
    )
      continue;
    _0x401583["setRay"](_0x4e9d25, _0x45f1f4);
    let _0x4375a3 = new _0x2f3a2a["Vector3"]();
    if (
      (_0x401583["ray"]["ray"]["distanceSqToSegment"](
        _0x4be4c1["a"],
        _0x4be4c1["b"],
        new _0x2f3a2a["Vector3"](),
        _0x4375a3,
      ),
      _0xd2d19f)
    )
      for (let _0x280f93 of _0xed53e2
        ? [_0xed53e2]
        : [
            [0x1, 0x0, 0x0],
            [0x0, 0x1, 0x0],
            [0x0, 0x0, 0x1],
          ]["map"]((_0x2321e4) => new _0x2f3a2a["Vector3"](..._0x2321e4))) {
        let _0x2b892a = _0x4be4c1["b"]["clone"]()["sub"](_0x4be4c1["a"]),
          _0x154eaa = _0x4be4c1["a"]["clone"]()["sub"](_0xd2d19f),
          _0x4d674f = _0x2b892a["dot"](_0x280f93),
          _0x3dbf50 = _0x2b892a["lengthSq"]() - _0x4d674f * _0x4d674f;
        if (_0x3dbf50 > 1e-10) {
          let _0x323d24 =
            (_0x4d674f * _0x154eaa["dot"](_0x280f93) - _0x154eaa["dot"](_0x2b892a)) / _0x3dbf50;
          if (_0x323d24 >= -1e-8 && _0x323d24 <= 0x1 + 1e-8) {
            let _0x466876 = _0x4be4c1["a"]["clone"]()["addScaledVector"](_0x2b892a, _0x323d24),
              _0x4cd36a = _0x401583["project"](_0x466876);
            Ce(_0xd2d19f, _0x466876, _0x280f93) &&
              _0x3b677c(
                _0x466876,
                "edge",
                "轴与边交点",
                _0x4be4c1["id"],
                Math["hypot"](_0x4cd36a["x"] - _0x4e9d25, _0x4cd36a["y"] - _0x45f1f4),
                _0xed53e2 ? 0x0 : 0.5,
              );
          }
        } else {
          if (Ce(_0xd2d19f, _0x4be4c1["a"], _0x280f93)) {
            let _0x5e0170 = _0x401583["project"](_0x4375a3);
            _0x3b677c(
              _0x4375a3,
              "edge",
              "边上",
              _0x4be4c1["id"],
              Math["hypot"](_0x5e0170["x"] - _0x4e9d25, _0x5e0170["y"] - _0x45f1f4),
              _0xed53e2 ? 0x0 : 0x1,
            );
          }
        }
      }
    if (_0xed53e2 && _0xd2d19f) continue;
    if (_0x4be4c1["semantic"])
      for (let [_0x150ee8, _0x3c00b3, _0x836949] of [
        [_0x4be4c1["a"], "endpoint", "端点"],
        [_0x4be4c1["b"], "endpoint", "端点"],
        [_0x4be4c1["a"]["clone"]()["lerp"](_0x4be4c1["b"], 0.5), "midpoint", "中点"],
      ]) {
        let _0xb0a396 = _0x401583["project"](_0x150ee8);
        _0x3b677c(
          _0x150ee8,
          _0x3c00b3,
          _0x836949,
          _0x4be4c1["id"],
          Math["hypot"](_0xb0a396["x"] - _0x4e9d25, _0xb0a396["y"] - _0x45f1f4),
          0x0,
        );
      }
    let _0x1cf0c4 = _0x401583["project"](_0x4375a3);
    _0x3b677c(
      _0x4375a3,
      "edge",
      "边上",
      _0x4be4c1["id"],
      Math["hypot"](_0x1cf0c4["x"] - _0x4e9d25, _0x1cf0c4["y"] - _0x45f1f4),
      0x1,
    );
  }
  if (
    _0x2bb187 &&
    ["endpoint", "midpoint", "datum"]["includes"](_0x2bb187["kind"]) &&
    _0x3c955d(_0x54c9d8["get"](_0x2bb187["id"])) &&
    (!_0xed53e2 || !_0xd2d19f || Ce(_0xd2d19f, _0x2bb187["point"], _0xed53e2)) &&
    (!_0x489a3d || _0x489a3d["rank"] >= _0x2bb187["rank"])
  ) {
    let _0x44ae5d = _0x401583["project"](_0x2bb187["point"]),
      _0x42db05 = Math["hypot"](_0x44ae5d["x"] - _0x4e9d25, _0x44ae5d["y"] - _0x45f1f4);
    if (
      _0x42db05 <= zo &&
      _0x44ae5d["z"] > -0x1 &&
      _0x44ae5d["z"] < 0x1 &&
      (!_0x489a3d ||
        _0x489a3d["rank"] > _0x2bb187["rank"] ||
        _0x489a3d["pixels"] + 0x2 >= _0x42db05) &&
      _0x3082ed(_0x2bb187["point"], _0x2bb187["id"], _0x2bb187["kind"])
    )
      return _0x2bb187;
  }
  if (_0x489a3d) return _0x489a3d;
  if (!_0x3c955d(_0x57fb06) || !_0x1ca067?.["face"]) return null;
  if (!_0xed53e2 || !_0xd2d19f)
    return {
      point: _0x1ca067["point"]["clone"](),
      kind: "face",
      label: "面上",
      id: _0x52350f,
      normal: _0x1ca067["face"]["normal"]?.["clone"](),
      marker: !0x0,
    };
  let _0x5a6976 = new _0x2f3a2a["Raycaster"](),
    _0x4eb2de = null;
  for (let _0xaa0190 of [0x1, -0x1]) {
    _0x5a6976["ray"]["set"](_0xd2d19f, _0xed53e2["clone"]()["multiplyScalar"](_0xaa0190));
    let _0x348460 = _0x5a6976["intersectObject"](_0x1ca067["object"], !0x1)[0x0];
    _0x348460 &&
      (!_0x4eb2de ||
        _0x348460["point"]["distanceTo"](_0xd2d19f) < _0x4eb2de["distanceTo"](_0xd2d19f)) &&
      (_0x4eb2de = _0x348460["point"]);
  }
  if (!_0x4eb2de) return null;
  let _0x22c0d0 = _0x401583["project"](_0x4eb2de);
  return Math["hypot"](_0x22c0d0["x"] - _0x4e9d25, _0x22c0d0["y"] - _0x45f1f4) <= _e
    ? { point: _0x4eb2de, kind: "face", label: "轴与面交点", id: _0x52350f, marker: !0x0 }
    : null;
}
function Be(_0x3c06bb, _0x7d3235) {
  if (_0x7d3235["clone"]()["sub"](_0x3c06bb)["lengthSq"]() < 1e-12) return 0x87b83;
  for (let _0x68b4ef = 0x0; _0x68b4ef < 0x3; _0x68b4ef++) {
    let _0x864cd6 = new _0x2f3a2a["Vector3"]()["setComponent"](_0x68b4ef, 0x1);
    if (Ce(_0x3c06bb, _0x7d3235, _0x864cd6)) return [0xd53a34, 0x26934a, 0x315ee8][_0x68b4ef];
  }
  return 0x87b83;
}
var de = (_0x5aa823) => new _0x561af5["Vector3"](..._0x5aa823);
function oo(_0x524ee4) {
  let _0x4b120a = [],
    _0x51397c = !0x1,
    _0x54ef1b = {
      hint: "点击或按住拖扫擦边；组件/组外按整体擦除；Esc取消本次拖扫",
      down() {
        ((_0x51397c = !0x0), (_0x4b120a = []), _0xaf7a5d());
      },
      move(_0x75b133, _0x566e2c) {
        _0x51397c && _0x566e2c["buttons"] & 0x1 && _0xaf7a5d();
      },
      up() {
        _0x51397c &&
          (_0xaf7a5d(),
          (_0x51397c = !0x1),
          _0x4b120a["length"] &&
            _0x524ee4["doc"]["transact"]("擦除图元/边", (_0x2afadc) => Jt(_0x2afadc, _0x4b120a)),
          (_0x4b120a = []),
          _0x524ee4["viewport"]["clearPreview"]());
      },
      cancel() {
        ((_0x51397c = !0x1), (_0x4b120a = []), _0x524ee4["viewport"]["clearPreview"]());
      },
    };
  function _0xaf7a5d() {
    let { x: _0xa5b091, y: _0x1a8056 } = _0x524ee4["input"]["pointer"],
      _0x3fd15a = Ie(_0x524ee4, _0xa5b091, _0x1a8056);
    if (!_0x3fd15a) {
      let _0x29482b = _0x524ee4["viewport"]["hit"](_0xa5b091, _0x1a8056),
        _0x5728c5 = _0x524ee4["doc"]["state"]["entities"]["find"](
          (_0x12479a) => _0x12479a["id"] === _0x29482b?.["object"]["userData"]["entityId"],
        );
      _0x5728c5 &&
        !_0x5728c5["locked"] &&
        !_0x5728c5["hidden"] &&
        ["component", "guide"]["includes"](_0x5728c5["type"]) &&
        (_0x3fd15a = { entity: _0x5728c5, edge: { id: "whole" } });
    }
    !_0x3fd15a ||
      _0x4b120a["some"](
        (_0x915774) =>
          _0x915774["entity"]["id"] === _0x3fd15a["entity"]["id"] &&
          _0x915774["edge"]["id"] === _0x3fd15a["edge"]["id"],
      ) ||
      (_0x4b120a["push"]({ ..._0x3fd15a, editingGroup: _0x524ee4["editingGroup"] }),
      _0x3fd15a["a"] && _0x524ee4["viewport"]["previewLine"](_0x3fd15a["a"], _0x3fd15a["b"]));
  }
  return _0x54ef1b;
}
function ro(_0x454041) {
  let _0x37b93f = [],
    _0x32ff77 = null,
    _0x2b4315 = [],
    _0x1e9e28 = null,
    _0x466bcf = null,
    _0x2ac91d = new _0x561af5["Quaternion"](),
    _0x181a8c = [0x1, 0x1, 0x1],
    _0x574c94 = !0x1,
    _0x582249 = !0x1,
    _0x3a4cde = !0x1,
    _0x3f340e = {
      base: null,
      exclude: [],
      get inferenceAxis() {
        return _0x1e9e28?.["axis"] !== null && _0x1e9e28
          ? new _0x561af5["Vector3"]()
              ["setComponent"](_0x1e9e28["axis"], 0x1)
              ["applyQuaternion"](_0x2ac91d)
              ["toArray"]()
          : null;
      },
      hint: "选择对象→点击包围框角点/轴柄→拖动或输入倍率；Shift等比，Ctrl以中心缩放",
      start() {
        if (
          ((_0x37b93f = _0x454041["doc"]["state"]["entities"]
            ["filter"](
              (_0x444100) =>
                _0x454041["doc"]["selection"]["has"](_0x444100["id"]) &&
                !_0x444100["hidden"] &&
                !_0x444100["locked"],
            )
            ["map"]((_0x3c959a) => structuredClone(_0x3c959a))),
          !_0x37b93f["length"])
        )
          throw Error("请先选择需要缩放的对象");
        if (
          _0x37b93f["some"](
            (_0x506268) =>
              _0x454041["doc"]["state"]["definitions"][_0x506268["componentId"]]?.["pegboard"],
          )
        )
          throw Error("洞洞板请修改宽、高、厚度等参数，不支持直接缩放");
        let _0x49f2d4 =
          _0x37b93f["length"] === 0x1 &&
          _0x454041["doc"]["state"]["definitions"][_0x37b93f[0x0]["componentId"]]?.["kind"] ===
            "profile";
        if (((_0x32ff77 = new _0x561af5["Box3"]()), _0x49f2d4)) {
          _0x2ac91d = new _0x561af5["Quaternion"](..._0x37b93f[0x0]["quaternion"]);
          let _0x12a914 = _0x37b93f[0x0],
            _0x39ca90 = de(_0x12a914["position"]),
            _0x3dd7d4 = de([0x0, 0x0, _0x12a914["length"]])
              ["applyQuaternion"](_0x2ac91d)
              ["add"](_0x39ca90);
          _0x2b4315 = [
            { point: _0x39ca90, opposite: _0x3dd7d4, axis: 0x2 },
            { point: _0x3dd7d4, opposite: _0x39ca90, axis: 0x2 },
          ];
        } else {
          for (let _0x101005 of _0x37b93f)
            _0x32ff77["expandByObject"](_0x454041["viewport"]["objects"]["get"](_0x101005["id"]));
          let _0x440b8b = _0x32ff77["getCenter"](new _0x561af5["Vector3"]());
          for (let _0x993a09 of [_0x32ff77["min"]["x"], _0x32ff77["max"]["x"]])
            for (let _0x4889ea of [_0x32ff77["min"]["y"], _0x32ff77["max"]["y"]])
              for (let _0x502439 of [_0x32ff77["min"]["z"], _0x32ff77["max"]["z"]])
                _0x2b4315["push"]({
                  point: de([_0x993a09, _0x4889ea, _0x502439]),
                  opposite: _0x32ff77["min"]
                    ["clone"]()
                    ["add"](_0x32ff77["max"])
                    ["sub"](de([_0x993a09, _0x4889ea, _0x502439])),
                  axis: null,
                });
          for (let _0x31f7d2 = 0x0; _0x31f7d2 < 0x3; _0x31f7d2++)
            for (let _0x459f9a of [
              _0x32ff77["min"]["getComponent"](_0x31f7d2),
              _0x32ff77["max"]["getComponent"](_0x31f7d2),
            ]) {
              let _0x4cb339 = _0x440b8b["clone"]()["setComponent"](_0x31f7d2, _0x459f9a),
                _0x577094 = _0x440b8b["clone"]()["setComponent"](
                  _0x31f7d2,
                  _0x32ff77["min"]["getComponent"](_0x31f7d2) +
                    _0x32ff77["max"]["getComponent"](_0x31f7d2) -
                    _0x459f9a,
                );
              _0x4cb339["distanceTo"](_0x577094) > 0.001 &&
                _0x2b4315["push"]({ point: _0x4cb339, opposite: _0x577094, axis: _0x31f7d2 });
            }
        }
        _0x46be91();
      },
      up(_0x4f5bd0, _0x2a82d4) {
        if (_0x4f5bd0["invalidConstraint"]) throw Error(_0x4f5bd0["label"]);
        if (!_0x1e9e28) {
          let { x: _0x57c007, y: _0x29eca8 } = _0x454041["input"]["pointer"];
          if (
            ((_0x1e9e28 = _0x2b4315["map"]((_0x2b7f5c) => ({
              ..._0x2b7f5c,
              distance: Math["hypot"](
                _0x454041["viewport"]["project"](_0x2b7f5c["point"])["x"] - _0x57c007,
                _0x454041["viewport"]["project"](_0x2b7f5c["point"])["y"] - _0x29eca8,
              ),
            }))["sort"](
              (_0x30caf6, _0x15626d) => _0x30caf6["distance"] - _0x15626d["distance"],
            )[0x0]),
            _0x1e9e28["distance"] > 0x12)
          )
            throw ((_0x1e9e28 = null), Error("请点击可见的绿色缩放柄"));
          ((_0x466bcf = _0x2a82d4["ctrlKey"]
            ? _0x1e9e28["point"]["clone"]()["add"](_0x1e9e28["opposite"])["multiplyScalar"](0.5)
            : _0x1e9e28["opposite"]["clone"]()),
            (_0x3f340e["base"] = _0x1e9e28["point"]["clone"]()),
            _0x1e9e28["axis"] === null &&
              (_0x3f340e["plane"] = new _0x561af5["Plane"]()["setFromNormalAndCoplanarPoint"](
                _0x454041["viewport"]["camera"]["getWorldDirection"](new _0x561af5["Vector3"]()),
                _0x1e9e28["point"],
              )),
            (_0x3f340e["exclude"] = _0x37b93f["map"]((_0x4bd8e2) => _0x4bd8e2["id"])));
          return;
        }
        return _0x55c4e3(_0x181a8c);
      },
      move(_0x57eecc, _0x119c17) {
        if (!_0x1e9e28) return;
        _0x466bcf = _0x119c17["ctrlKey"]
          ? _0x1e9e28["point"]["clone"]()["add"](_0x1e9e28["opposite"])["multiplyScalar"](0.5)
          : _0x1e9e28["opposite"]["clone"]();
        let _0x9a8edf = _0x2ac91d["clone"]()["invert"](),
          _0x44459 = _0x1e9e28["point"]["clone"]()["sub"](_0x466bcf)["applyQuaternion"](_0x9a8edf),
          _0x3dc963 = _0x57eecc["point"]["clone"]()["sub"](_0x466bcf)["applyQuaternion"](_0x9a8edf);
        if (_0x1e9e28["axis"] === null || _0x119c17["shiftKey"]) {
          let _0x5dfc51 = _0x3dc963["dot"](_0x44459) / _0x44459["lengthSq"]();
          _0x181a8c = [_0x5dfc51, _0x5dfc51, _0x5dfc51];
        } else
          ((_0x181a8c = [0x1, 0x1, 0x1]),
            (_0x181a8c[_0x1e9e28["axis"]] =
              _0x3dc963["getComponent"](_0x1e9e28["axis"]) /
              _0x44459["getComponent"](_0x1e9e28["axis"])));
        _0x2eb359(_0x181a8c);
      },
      value(_0x5a2235) {
        if (!_0x1e9e28) throw Error("请先点击缩放柄");
        let _0x1bb282 = _0x5a2235["split"](/[,，]/)["map"](Number);
        if (
          _0x1bb282["some"](
            (_0x25cc69) => !Number["isFinite"](_0x25cc69) || Math["abs"](_0x25cc69) < 0.000001,
          ) ||
          ![0x1, 0x3]["includes"](_0x1bb282["length"])
        )
          throw Error("请输入非零倍率或X,Y,Z倍率");
        return (
          (_0x181a8c =
            _0x1bb282["length"] === 0x3
              ? _0x1bb282
              : _0x1e9e28["axis"] === null
                ? [_0x1bb282[0x0], _0x1bb282[0x0], _0x1bb282[0x0]]
                : [0x1, 0x1, 0x1]["map"]((_0x13e34b, _0x3fb2e3) =>
                    _0x3fb2e3 === _0x1e9e28["axis"] ? _0x1bb282[0x0] : _0x13e34b,
                  )),
          _0x55c4e3(_0x181a8c)
        );
      },
      cancel() {
        ((_0x3a4cde = !0x0),
          _0x454041["viewport"]["clearPreview"](),
          _0x454041["viewport"]["sync"]());
      },
    };
  function _0x46be91() {
    _0x454041["viewport"]["clearPreview"]();
    for (let _0x1be85a of _0x2b4315) {
      let _0x264e84 =
          _0x454041["viewport"]["camera"]["position"]["distanceTo"](_0x1be85a["point"]) * 0.006,
        _0x1fc2a0 = new _0x561af5["Mesh"](
          new _0x561af5["BoxGeometry"](_0x264e84, _0x264e84, _0x264e84),
          new _0x561af5["MeshBasicMaterial"]({ color: 0x43b85b, depthTest: !0x1 }),
        );
      (_0x1fc2a0["position"]["copy"](_0x1be85a["point"]),
        (_0x1fc2a0["renderOrder"] = 0x63),
        _0x454041["viewport"]["preview"]["add"](_0x1fc2a0));
    }
  }
  function _0x2eb359(_0x5eb30d) {
    try {
      if (
        _0x5eb30d["some"](
          (_0x5bf7ee) => !Number["isFinite"](_0x5bf7ee) || Math["abs"](_0x5bf7ee) < 0.000001,
        )
      )
        throw Error("倍率不能为零");
      let _0x298051 = _0x5a4d2c(_0x466bcf, _0x5eb30d, _0x2ac91d);
      _0x454041["viewport"]["clearPreview"]();
      for (let _0x4395c6 of _0x37b93f) {
        let _0x35b8c5;
        if (
          _0x454041["doc"]["state"]["definitions"][_0x4395c6["componentId"]]?.["kind"] === "profile"
        ) {
          if (_0x5eb30d[0x0] !== 0x1 || _0x5eb30d[0x1] !== 0x1 || _0x5eb30d[0x2] <= 0x0)
            throw Error("标准型材仅支持正向长度缩放");
          _0x35b8c5 = _0x454041["viewport"]["geometry"]["create"](
            {
              ..._0x4395c6,
              position: de(_0x4395c6["position"])["applyMatrix4"](_0x298051)["toArray"](),
              length: _0x4395c6["length"] * _0x5eb30d[0x2],
            },
            _0x454041["doc"]["state"],
          );
        } else
          ((_0x35b8c5 = _0x454041["viewport"]["geometry"]["create"](
            _0x4395c6,
            _0x454041["doc"]["state"],
          )),
            _0x35b8c5["updateMatrix"](),
            _0x35b8c5["matrix"]["premultiply"](_0x298051),
            (_0x35b8c5["matrixAutoUpdate"] = !0x1));
        ((_0x35b8c5["userData"]["sharedGeometry"] = _0x4395c6["type"] === "component"),
          _0x35b8c5["traverse"]((_0x44fa94) => {
            _0x44fa94["material"] &&
              ((_0x44fa94["material"]["transparent"] = !0x0),
              (_0x44fa94["material"]["opacity"] = 0.65),
              (_0x44fa94["material"]["depthWrite"] = !0x1));
          }),
          _0x454041["viewport"]["preview"]["add"](_0x35b8c5),
          (_0x454041["viewport"]["objects"]["get"](_0x4395c6["id"])["visible"] = !0x1));
      }
      _0x454041["ui"]["setMeasure"](
        _0x5eb30d["map"]((_0x3a4196) => _0x3a4196["toFixed"](0x3))["join"](","),
      );
    } catch (_0x56a172) {
      _0x454041["viewport"]["clearPreview"]();
      for (let _0x633bf5 of _0x37b93f)
        _0x454041["viewport"]["objects"]["get"](_0x633bf5["id"])["visible"] = !0x0;
      _0x454041["ui"]["message"](_0x56a172["message"], !0x0);
    }
  }
  async function _0x55c4e3(_0x5ca583) {
    if (!_0x582249) {
      _0x582249 = !0x0;
      try {
        (await Ze(
          _0x454041,
          _0x37b93f["map"]((_0xb9616) => _0xb9616["id"]),
          _0x5a4d2c(_0x466bcf, _0x5ca583, _0x2ac91d),
          { label: "缩放对象", guard: () => !_0x3a4cde },
        ),
          _0x454041["viewport"]["clearPreview"](),
          (_0x1e9e28 = null),
          (_0x3f340e["base"] = null),
          _0x454041["input"]["activate"]("scale"));
      } finally {
        _0x582249 = !0x1;
      }
    }
  }
  return _0x3f340e;
}
function no(_0x3691a8) {
  let _0x1bc676 = [],
    _0xebf78a = null,
    _0x2c8c91 = 0x0,
    _0x18728c = !0x1,
    _0x462161 = !0x1,
    _0x3ff7f3 = {
      hint: "选择对象→点击镜像平面；右/左/上箭头选X/Y/Z，Tab换轴，Ctrl单击复制；可输入X/Y/Z",
      start() {
        if (
          ((_0x1bc676 = _0x3691a8["doc"]["state"]["entities"]
            ["filter"](
              (_0x4317bc) =>
                _0x3691a8["doc"]["selection"]["has"](_0x4317bc["id"]) &&
                !_0x4317bc["locked"] &&
                !_0x4317bc["hidden"],
            )
            ["map"]((_0x4d060a) => _0x4d060a["id"])),
          !_0x1bc676["length"])
        )
          throw Error("请先选择要翻转的对象");
        let _0x118d79 = new _0x561af5["Box3"]();
        for (let _0x6b6243 of _0x1bc676)
          _0x118d79["expandByObject"](_0x3691a8["viewport"]["objects"]["get"](_0x6b6243));
        ((_0xebf78a = _0x118d79["getCenter"](new _0x561af5["Vector3"]())), _0x4462a1());
      },
      up(_0x117960, _0x17408f) {
        return _0x55784c(_0x17408f["ctrlKey"]);
      },
      key(_0x120ac6) {
        let _0x57a65a = { ArrowRight: 0x0, ArrowLeft: 0x1, ArrowUp: 0x2 };
        return _0x120ac6["key"] === "Tab" || _0x120ac6["key"] in _0x57a65a
          ? (_0x120ac6["preventDefault"](),
            (_0x2c8c91 = _0x57a65a[_0x120ac6["key"]] ?? (_0x2c8c91 + 0x1) % 0x3),
            _0x4462a1(),
            !0x0)
          : !0x1;
      },
      value(_0x3ae038) {
        let _0x49ddeb = ["x", "y", "z"]["indexOf"](_0x3ae038["toLowerCase"]()["trim"]());
        if (_0x49ddeb < 0x0) throw Error("请输入X、Y或Z");
        return ((_0x2c8c91 = _0x49ddeb), _0x55784c(!0x1));
      },
      cancel() {
        _0x3691a8["viewport"]["clearPreview"]();
      },
    };
  function _0x4462a1() {
    let _0x5b87e0 = de([0x0, 0x0, 0x0])["setComponent"](_0x2c8c91, 0x1),
      _0x32ccd3 = new _0x561af5["Mesh"](
        new _0x561af5["PlaneGeometry"](0xfa, 0xfa),
        new _0x561af5["MeshBasicMaterial"]({
          color: [0xd95e53, 0x4db56d, 0x548de0][_0x2c8c91],
          opacity: 0.24,
          transparent: !0x0,
          side: _0x561af5["DoubleSide"],
          depthWrite: !0x1,
        }),
      );
    (_0x32ccd3["quaternion"]["setFromUnitVectors"](de([0x0, 0x0, 0x1]), _0x5b87e0),
      _0x32ccd3["position"]["copy"](_0xebf78a),
      _0x3691a8["viewport"]["clearPreview"](),
      _0x3691a8["viewport"]["preview"]["add"](_0x32ccd3));
  }
  async function _0x55784c(_0x1463b9) {
    if (!_0x462161) {
      _0x462161 = !0x0;
      try {
        let _0x20864b = [0x1, 0x1, 0x1];
        ((_0x20864b[_0x2c8c91] = -0x1),
          await Ze(_0x3691a8, _0x1bc676, _0x5a4d2c(_0xebf78a, _0x20864b), {
            copy: _0x1463b9,
            label: _0x1463b9 ? "镜像复制" : "翻转对象",
          }),
          _0x3691a8["viewport"]["clearPreview"](),
          _0x3691a8["input"]["activate"]("flip"));
      } finally {
        _0x462161 = !0x1;
      }
    }
  }
  return _0x3ff7f3;
}
function io(_0x2e5ab5) {
  let _0x33a342 = null,
    _0x284924 = null,
    _0x9e00b4 = "measure",
    _0x3d119b = null,
    _0x10e4d2 = null,
    _0x50ed6d = { measure: "测距", point: "参考点", line: "平行参考线" },
    _0x23faf2 = (_0x270420 = !0x1) => {
      ((_0x33a342 = _0x284924 = _0x3d119b = _0x10e4d2 = null),
        (_0x579632["base"] = _0x579632["plane"] = null),
        (_0x579632["faceSnap"] = null),
        _0x2e5ab5["viewport"]["clearPreview"](),
        _0x270420 || _0x2e5ab5["viewport"]["dimensions"]?.["setTapePreview"](null),
        _0x2e5ab5["input"]["clearAxis"]());
    },
    _0xcdf81e = (_0x269f2c) => {
      if (_0x269f2c["invalidConstraint"]) throw Error(_0x269f2c["label"]);
      if (_0x9e00b4 !== "line" || !_0x33a342) return _0x269f2c["point"]["clone"]();
      if (!_0x3d119b || !_0x579632["plane"]) throw Error("请选择真实有限边作为参考线");
      let _0xef71bc = _0x269f2c["point"]["clone"]()["sub"](_0x33a342),
        _0x4ba8d1 = _0xef71bc["addScaledVector"](_0x3d119b, -_0xef71bc["dot"](_0x3d119b));
      if (_0x2e5ab5["input"]["axis"]) {
        let _0x43faee = new _0x561af5["Vector3"](..._0x2e5ab5["input"]["axis"])["normalize"]();
        if (
          _0x4ba8d1["clone"]()
            ["addScaledVector"](_0x43faee, -_0x4ba8d1["dot"](_0x43faee))
            ["length"]() > 0.0001
        )
          throw Error("锁定轴与参考边垂直偏移冲突");
      }
      return _0x33a342["clone"]()["add"](_0x4ba8d1);
    },
    _0x21e2a7 = (_0x3c2695) =>
      _0x3c2695 ? (_0x3c2695[0x0] ? "红轴\x20X" : _0x3c2695[0x1] ? "绿轴\x20Y" : "蓝轴\x20Z") : "",
    _0x31d08e = (_0x493c1b) => {
      if (!_0x33a342 || !_0x2e5ab5["input"]["axis"] || !_0x493c1b) return _0x493c1b;
      let _0x27a8ff = new _0x561af5["Vector3"](..._0x2e5ab5["input"]["axis"])["normalize"]();
      return _0x33a342["clone"]()["addScaledVector"](
        _0x27a8ff,
        _0x493c1b["clone"]()["sub"](_0x33a342)["dot"](_0x27a8ff),
      );
    },
    _0x1264de = () => {
      if (
        !_0x33a342 ||
        !_0x2e5ab5["input"]["axis"] ||
        !_0x2e5ab5["viewport"]["setRay"] ||
        !_0x2e5ab5["input"]["pointer"]
      )
        return null;
      _0x2e5ab5["viewport"]["setRay"](
        _0x2e5ab5["input"]["pointer"]["x"],
        _0x2e5ab5["input"]["pointer"]["y"],
      );
      let _0x4bf35d = _0x2e5ab5["viewport"]["ray"]["ray"],
        _0x124f69 = new _0x561af5["Vector3"](..._0x2e5ab5["input"]["axis"])["normalize"](),
        _0x466776 = _0x2e5ab5["viewport"]["camera"]["getWorldDirection"](
          new _0x561af5["Vector3"](),
        ),
        _0x2ed041 = _0x466776["clone"]()["addScaledVector"](
          _0x124f69,
          -_0x466776["dot"](_0x124f69),
        );
      if (_0x2ed041["lengthSq"]() < 0.000001) return null;
      let _0x295022 = _0x4bf35d["intersectPlane"](
        new _0x561af5["Plane"]()["setFromNormalAndCoplanarPoint"](
          _0x2ed041["normalize"](),
          _0x33a342,
        ),
        new _0x561af5["Vector3"](),
      );
      return _0x295022 ? _0x31d08e(_0x295022) : null;
    },
    _0x11db1f = (_0x19ac6b) => {
      if (_0x9e00b4 === "measure") {
        let _0x118b14 = _0x19ac6b["validMeasureTarget"] ? _0x19ac6b : null;
        if (!_0x33a342) {
          _0x579632["faceSnap"] = _0x118b14 || {
            point: _0x19ac6b["point"],
            label: "请选择可见的真实边或面",
            marker: !0x1,
          };
          return;
        }
        let _0x486aee = _0x2e5ab5["input"]["axis"],
          _0x7c40 = _0x118b14 ? _0x31d08e(_0x118b14["point"]) : _0x486aee ? _0x1264de() : null,
          _0x2021f7 = _0x486aee ? _0x21e2a7(_0x486aee) + "锁定" : "";
        ((_0x579632["faceSnap"] = _0x7c40
          ? {
              point: _0x7c40,
              label:
                [_0x2021f7, _0x118b14?.["label"]]["filter"](Boolean)["join"]("\x20·\x20") ||
                "测距终点",
              marker: !0x0,
            }
          : { point: _0x33a342, label: "请选择可见的真实边或面", marker: !0x1 }),
          (_0x284924 = _0x7c40),
          _0x2e5ab5["viewport"]["dimensions"]?.["setTapePreview"]({
            a: _0x33a342,
            b: _0x7c40 || _0x33a342,
            color: Be(_0x33a342, _0x7c40 || _0x33a342),
            live: !0x0,
          }),
          _0x2e5ab5["ui"]["setMeasure"](
            _0x7c40 ? _0x33a342["distanceTo"](_0x7c40)["toFixed"](0x3) : "",
          ));
        return;
      }
      if (_0x33a342)
        try {
          let _0x4c3043 = _0xcdf81e(_0x19ac6b);
          ((_0x284924 = _0x4c3043),
            _0x2e5ab5["viewport"]["previewLine"](_0x33a342, _0x4c3043),
            _0x2e5ab5["ui"]["setMeasure"](_0x33a342["distanceTo"](_0x4c3043)["toFixed"](0x3)),
            (_0x579632["faceSnap"] = {
              point: _0x4c3043,
              label: _0x9e00b4 === "line" ? "垂直于参考边的偏移" : _0x19ac6b["label"] || "测量点",
              marker: !0x0,
            }));
        } catch (_0x5d4570) {
          ((_0x284924 = null),
            _0x2e5ab5["viewport"]["clearPreview"](),
            (_0x579632["faceSnap"] = { point: _0x33a342, label: _0x5d4570["message"] }));
        }
    },
    _0x579632 = {
      base: null,
      hint: "卷尺（草图大师风格）：点选起终点测距；→/←/↑\x20或\x20X/Y/Z\x20锁轴投影；输数字回车打参考点；Tab\x20切参考线",
      get isMeasureMode() {
        return _0x9e00b4 === "measure";
      },
      resolvePoint() {
        let _0x3aa6e6 = _0x2e5ab5["input"]["axis"];
        _0x33a342 && _0x3aa6e6 && (_0x2e5ab5["input"]["axis"] = null);
        let _0x478d20;
        try {
          _0x478d20 = to(_0x2e5ab5, _0x33a342, _0x10e4d2);
        } finally {
          _0x33a342 && _0x3aa6e6 && (_0x2e5ab5["input"]["axis"] = _0x3aa6e6);
        }
        if (((_0x10e4d2 = _0x478d20), _0x478d20)) {
          let _0x48b4be =
            _0x33a342 && _0x3aa6e6 ? _0x31d08e(_0x478d20["point"]) : _0x478d20["point"];
          return { ..._0x478d20, point: _0x48b4be, validMeasureTarget: !0x0 };
        }
        if (_0x33a342 && _0x3aa6e6) {
          let _0x47f05b = _0x1264de();
          if (_0x47f05b)
            return {
              point: _0x47f05b,
              kind: "axis",
              label: _0x21e2a7(_0x3aa6e6) + "锁定",
              marker: !0x0,
              validMeasureTarget: !0x0,
            };
        }
        return {
          point: _0x33a342?.["clone"]() || new _0x561af5["Vector3"](),
          kind: "invalid",
          label: "请选择可见的真实边或面",
          marker: !0x1,
        };
      },
      get measureStage() {
        return _0x33a342 ? "选择终点" : "选择起点";
      },
      key(_0x5a5bb5) {
        if (_0x5a5bb5["key"] === "Tab")
          return (
            _0x5a5bb5["preventDefault"](),
            (_0x9e00b4 = ["measure", "point", "line"][
              (["measure", "point", "line"]["indexOf"](_0x9e00b4) + 0x1) % 0x3
            ]),
            _0x23faf2(),
            _0x2e5ab5["ui"]["message"]("卷尺：" + _0x50ed6d[_0x9e00b4] + "，请选择起点"),
            !0x0
          );
        let _0x8c3a0 = {
          x: [0x1, 0x0, 0x0],
          y: [0x0, 0x1, 0x0],
          z: [0x0, 0x0, 0x1],
          arrowright: [0x1, 0x0, 0x0],
          arrowleft: [0x0, 0x1, 0x0],
          arrowup: [0x0, 0x0, 0x1],
          arrowdown: [0x0, 0x0, 0x1],
        }[_0x5a5bb5["key"]["toLowerCase"]()];
        return _0x8c3a0
          ? (_0x5a5bb5["preventDefault"](),
            (_0x2e5ab5["input"]["axis"] =
              JSON["stringify"](_0x2e5ab5["input"]["axis"]) === JSON["stringify"](_0x8c3a0)
                ? null
                : _0x8c3a0),
            _0x2e5ab5["viewport"]["inference"]?.["lock"]?.(_0x2e5ab5["input"]["axis"]),
            _0x2e5ab5["ui"]["message"](
              _0x2e5ab5["input"]["axis"]
                ? "测距已锁定" + _0x21e2a7(_0x2e5ab5["input"]["axis"]) + "（再按一次取消）"
                : "已取消方向锁定",
            ),
            _0x11db1f(_0x579632["resolvePoint"]()),
            !0x0)
          : !0x1;
      },
      up(_0x16a7c8) {
        if (_0x9e00b4 === "measure") {
          let _0x58a260 = _0x16a7c8["validMeasureTarget"] ? _0x16a7c8 : null;
          if (!_0x33a342) {
            if (!_0x58a260) throw Error("请选择可见的真实边或面");
            (_0x2e5ab5["ui"]["setMeasure"](""),
              (_0x33a342 = _0x58a260["point"]["clone"]()),
              (_0x579632["base"] = _0x33a342),
              _0x2e5ab5["viewport"]["dimensions"]?.["setTapePreview"]({
                a: _0x33a342,
                b: _0x33a342,
                color: Be(_0x33a342, _0x33a342),
                live: !0x0,
              }),
              _0x2e5ab5["ui"]["message"](
                "卷尺：测距，选择终点（→/←/↑\x20或\x20X/Y/Z\x20锁轴投影）",
              ));
            return;
          }
          let _0x5c1684 = _0x58a260
            ? _0x31d08e(_0x58a260["point"])
            : _0x2e5ab5["input"]["axis"]
              ? _0x1264de()
              : null;
          if (!_0x5c1684) throw Error("请选择可见的真实边或面");
          if (_0x5c1684["distanceTo"](_0x33a342) < 0.00001) throw Error("终点必须与起点不同");
          _0x162828(_0x5c1684);
          return;
        }
        if (_0x16a7c8["invalidConstraint"]) throw ((_0x284924 = null), Error(_0x16a7c8["label"]));
        if (!_0x33a342) {
          if (
            ((_0x33a342 = _0x16a7c8["point"]["clone"]()),
            (_0x579632["base"] = _0x33a342),
            _0x9e00b4 === "line")
          ) {
            let _0x1116ee = Ie(
              _0x2e5ab5,
              _0x2e5ab5["input"]["pointer"]["x"],
              _0x2e5ab5["input"]["pointer"]["y"],
            );
            if (!_0x1116ee) throw (_0x23faf2(), Error("请选择真实有限边作为平行参考线"));
            ((_0x33a342 = _0x1116ee["point"]["clone"]()),
              (_0x579632["base"] = _0x33a342),
              (_0x3d119b = _0x1116ee["b"]["clone"]()["sub"](_0x1116ee["a"])["normalize"]()));
            let _0x538a68 = _0x2e5ab5["input"]["axis"]
              ? new _0x561af5["Vector3"](..._0x2e5ab5["input"]["axis"])
              : _0x16a7c8["normal"]?.["clone"]() ||
                _0x2e5ab5["viewport"]["camera"]["getWorldDirection"](new _0x561af5["Vector3"]());
            (_0x538a68["addScaledVector"](_0x3d119b, -_0x538a68["dot"](_0x3d119b)),
              _0x538a68["lengthSq"]() < 1e-8 &&
                ((_0x538a68 = new _0x561af5["Vector3"](0x0, 0x0, 0x1)),
                _0x538a68["addScaledVector"](_0x3d119b, -_0x538a68["dot"](_0x3d119b))),
              _0x538a68["lengthSq"]() < 1e-8 &&
                ((_0x538a68 = new _0x561af5["Vector3"](0x0, 0x1, 0x0)),
                _0x538a68["addScaledVector"](_0x3d119b, -_0x538a68["dot"](_0x3d119b))),
              (_0x579632["plane"] = new _0x561af5["Plane"]()["setFromNormalAndCoplanarPoint"](
                _0x538a68["normalize"](),
                _0x33a342,
              )),
              _0x2e5ab5["input"]["clearAxis"]());
          }
          _0x2e5ab5["ui"]["message"]("卷尺：" + _0x50ed6d[_0x9e00b4] + "，请选择终点或偏移");
          return;
        }
        let _0x342838 = _0xcdf81e(_0x16a7c8);
        if (_0x9e00b4 === "line" && _0x342838["distanceTo"](_0x33a342) < 0.00001)
          throw Error("请沿参考边的垂直方向指定偏移");
        _0x162828(_0x342838);
      },
      move: _0x11db1f,
      value(_0x34b389) {
        let _0xf1c484 = Number(_0x34b389);
        if (
          !_0x33a342 ||
          !Number["isFinite"](_0xf1c484) ||
          !_0x284924 ||
          _0x284924["distanceTo"](_0x33a342) < 0.001
        )
          throw Error("请先选择起点并指示方向");
        let _0x47837c = _0x33a342["clone"]()["addScaledVector"](
          _0x284924["clone"]()["sub"](_0x33a342)["normalize"](),
          _0xf1c484,
        );
        if (_0x9e00b4 === "measure") {
          let _0x5a0f31 = _0x578e30("guide", {
            name: "参考点",
            position: _0x47837c["toArray"](),
            direction: null,
          });
          (_0x2e5ab5["doc"]["transact"]("创建参考点", (_0x27de6e) =>
            _0x27de6e["entities"]["push"](_0x5a0f31),
          ),
            _0x2e5ab5["doc"]["select"]([_0x5a0f31["id"]]),
            _0x2e5ab5["ui"]["message"]("已在\x20" + _0xf1c484 + "\x20mm\x20处创建参考点"),
            _0x23faf2(!0x0));
          return;
        }
        _0x162828(_0x47837c);
      },
      suspend() {
        _0x9e00b4 !== "measure" && _0x2e5ab5["viewport"]["clearPreview"]();
      },
      resume() {
        _0x33a342 && _0x11db1f(_0x2e5ab5["input"]["point"]());
      },
      cancel: () => _0x23faf2(),
      deactivate: () => _0x23faf2(),
    };
  function _0x162828(_0x48642f) {
    if (_0x9e00b4 === "measure")
      (_0x2e5ab5["viewport"]["dimensions"]?.["setTapePreview"]({
        a: _0x33a342["clone"](),
        b: _0x48642f["clone"](),
        color: Be(_0x33a342, _0x48642f),
        live: !0x1,
      }),
        _0x2e5ab5["ui"]["setMeasure"](_0x33a342["distanceTo"](_0x48642f)["toFixed"](0x3)),
        _0x2e5ab5["ui"]["message"](
          "测量距离：" + _0x33a342["distanceTo"](_0x48642f)["toFixed"](0x3) + "\x20mm",
        ),
        _0x23faf2(!0x0));
    else {
      let _0x460263 = _0x578e30("guide", {
        name: _0x9e00b4 === "point" ? "参考点" : "平行参考线",
        position: _0x48642f["toArray"](),
        direction: _0x9e00b4 === "point" ? null : _0x3d119b["toArray"](),
      });
      (_0x2e5ab5["doc"]["transact"]("创建" + _0x460263["name"], (_0x522bc3) =>
        _0x522bc3["entities"]["push"](_0x460263),
      ),
        _0x2e5ab5["doc"]["select"]([_0x460263["id"]]),
        _0x23faf2());
    }
  }
  return _0x579632;
}
function ao(_0x1a6a4f) {
  let _0x50cf8d = !0x0;
  return {
    hint: "选择材质后可连续点击对象上色（Esc\x20退出）；Alt吸管取样，Tab切换面/整个对象",
    preferFace: !0x0,
    key(_0x535ca1) {
      return _0x535ca1["key"] !== "Tab"
        ? !0x1
        : (_0x535ca1["preventDefault"](),
          (_0x50cf8d = !_0x50cf8d),
          _0x1a6a4f["ui"]["message"](_0x50cf8d ? "应用到整个对象" : "应用到当前面/组件零件"),
          !0x0);
    },
    up(_0x41508a, _0xd425f9) {
      let _0x1b8caa = _0x1a6a4f["viewport"]["hit"](
          _0x1a6a4f["input"]["pointer"]["x"],
          _0x1a6a4f["input"]["pointer"]["y"],
        ),
        _0x30dd4f = _0x1a6a4f["doc"]["state"]["entities"]["find"](
          (_0x39c646) => _0x39c646["id"] === _0x1b8caa?.["object"]["userData"]["entityId"],
        );
      if (
        !_0x30dd4f ||
        _0x30dd4f["locked"] ||
        _0x30dd4f["hidden"] ||
        !_0x1b8caa["object"]["isMesh"]
      )
        throw Error("请选择未锁定的可见面");
      let _0x152777 =
          _0x1b8caa["object"]["userData"]["surfaceId"] ||
          _0x1b8caa["object"]["userData"]["surfaceIds"]?.[_0x1b8caa["faceIndex"]],
        _0x185961 = _0x1b8caa["object"]["userData"]["partIndex"] ?? 0x0;
      if (_0xd425f9["altKey"]) {
        let _0x3ea6fb = _0x1a6a4f["materials"]["idFor"](
            _0x30dd4f,
            _0x1a6a4f["doc"]["state"],
            _0x185961,
            _0x152777,
          ),
          _0x430d58 = _0x1a6a4f["doc"]["state"]["definitions"][_0x30dd4f["componentId"]],
          _0x5adbf3 =
            _0x3ea6fb &&
            _0x1a6a4f["materials"]["get"](_0x3ea6fb, {
              ..._0x1a6a4f["doc"]["state"],
              materials: {
                ..._0x430d58?.["resources"]?.["materials"],
                ..._0x1a6a4f["doc"]["state"]["materials"],
              },
            });
        if (_0x5adbf3)
          _0x1a6a4f["materials"]["list"]()["some"]((_0x5cef8) => _0x5cef8["id"] === _0x3ea6fb) ||
            (_0x1a6a4f["materials"]["pendingMaterial"] = _0x5adbf3);
        else {
          let _0x33d90e = _0x1b8caa["object"]["material"];
          ((_0x3ea6fb = "sample-" + crypto["randomUUID"]()),
            (_0x1a6a4f["materials"]["pendingMaterial"] = _0x2d9ffc({
              id: _0x3ea6fb,
              name: "吸取的对象颜色",
              color: "#" + _0x33d90e["color"]["getHexString"](),
              opacity: _0x33d90e["opacity"],
              metalness: _0x33d90e["metalness"],
              roughness: _0x33d90e["roughness"],
            })));
        }
        (_0x1a6a4f["materials"]["select"](_0x3ea6fb),
          _0x1a6a4f["ui"]["message"]("已吸取：" + (_0x5adbf3?.["name"] || "对象颜色")));
        return;
      }
      let _0x32f652 = _0x1a6a4f["materials"]["currentId"];
      if (!_0x32f652) throw Error("请先在材质/贴图面板选择材质");
      let _0x965eba = _0x1a6a4f["doc"]["state"]["definitions"][_0x30dd4f["componentId"]],
        _0x309450 = _0x1a6a4f["materials"]["get"](_0x32f652)["baseMaterialId"] || _0x32f652,
        _0x181850 = _0x965eba?.["meshData"]?.["parts"]?.[_0x185961];
      if (
        (_0x965eba?.["doorSpec"] || _0x965eba?.["drawerSpec"]) &&
        _0x181850?.["material"] === "acrylic"
      ) {
        _0x1a6a4f["materials"]["assign"]([_0x30dd4f["id"]], _0x32f652, _0x185961);
        return;
      }
      if (
        (_0x309450 === "acrylic-clear" ||
          _0x309450 === "glass-clear" ||
          _0x309450 === "acrylic-fluted-x" ||
          _0x309450 === "acrylic-fluted-y") &&
        (_0x965eba?.["doorSpec"] || _0x965eba?.["drawerSpec"])
      )
        throw Error("请选择门或抽屉的内嵌亚克力板");
      _0x1a6a4f["materials"]["assign"](
        [_0x30dd4f["id"]],
        _0x32f652,
        _0x50cf8d ? null : _0x30dd4f["type"] === "component" ? _0x185961 : null,
        _0x50cf8d ? null : ["face", "panel"]["includes"](_0x30dd4f["type"]) ? _0x152777 : null,
      );
    },
    cancel() {},
  };
}
import * as _0xf5c112 from "three";
function Bo(_0x4ab827, _0x58815b) {
  let _0x402315 =
      _0x58815b["type"] === "panel"
        ? [
            [
              [0x0, 0x0],
              [_0x58815b["size"][0x0], 0x0],
              [_0x58815b["size"][0x0], _0x58815b["size"][0x1]],
              [0x0, _0x58815b["size"][0x1]],
            ],
          ]
        : [_0x58815b["polygon"], ...(_0x58815b["holes"] || [])],
    _0x5df4d5 = _0x4ab827,
    _0x3acf4f = 0.00001;
  for (let _0x225bc6 of _0x402315)
    for (let _0x9f6098 = 0x0; _0x9f6098 < _0x225bc6["length"]; _0x9f6098++) {
      let _0x82e80 = _0x225bc6[_0x9f6098],
        _0x35564f = _0x225bc6[(_0x9f6098 + 0x1) % _0x225bc6["length"]],
        _0x3eb65d = _0x35564f[0x0] - _0x82e80[0x0],
        _0xa9871c = _0x35564f[0x1] - _0x82e80[0x1],
        _0x4e7516 = Math["max"](
          0x0,
          Math["min"](
            0x1,
            ((_0x4ab827[0x0] - _0x82e80[0x0]) * _0x3eb65d +
              (_0x4ab827[0x1] - _0x82e80[0x1]) * _0xa9871c) /
              (_0x3eb65d * _0x3eb65d + _0xa9871c * _0xa9871c),
          ),
        ),
        _0x2f64ad = [_0x82e80[0x0] + _0x4e7516 * _0x3eb65d, _0x82e80[0x1] + _0x4e7516 * _0xa9871c],
        _0x12fd56 = Math["hypot"](_0x4ab827[0x0] - _0x2f64ad[0x0], _0x4ab827[0x1] - _0x2f64ad[0x1]);
      _0x12fd56 < _0x3acf4f && ((_0x3acf4f = _0x12fd56), (_0x5df4d5 = _0x2f64ad));
    }
  return _0x5df4d5;
}
function so(
  _0x2f6698,
  { boardId: _0x123832, ring: _0x12cf83, end: _0x3e65c8, deltaMm: _0x25f6a6 },
) {
  let _0x2caab4 = _0x2f6698["entities"]["find"]((_0x3b0176) => _0x3b0176["id"] === _0x123832);
  if (
    !_0x2caab4 ||
    !["face", "panel"]["includes"](_0x2caab4["type"]) ||
    _0x2caab4["locked"] ||
    _0x2caab4["hidden"]
  )
    throw Error("请选择未锁定的板件子面");
  if (
    !Array["isArray"](_0x12cf83) ||
    _0x12cf83["length"] < 0x3 ||
    ![0x0, 0x1]["includes"](_0x3e65c8) ||
    !Number["isFinite"](_0x25f6a6) ||
    _0x25f6a6 >= 0x0
  )
    throw Error("切口轮廓或向内推拉方向无效");
  let _0x16439f =
    (_0x2caab4["type"] === "panel" ? _0x2caab4["size"][0x2] : Math["abs"](_0x2caab4["depth"])) *
    Math["abs"](_0x2caab4["scale"]?.[0x2] ?? 0x1);
  if (!Number["isFinite"](_0x16439f) || _0x16439f <= 0x0) throw Error("板件厚度无效");
  if (-_0x25f6a6 < _0x16439f - 0.01) throw Error("当前仅支持推穿板件；浅槽尚未实现");
  let _0x22d475 = _0x2caab4["boardSurface"]
    ? _0x2caab4
    : _0x2caab4["boardSegment"]
      ? _0x2f6698["entities"]["find"](
          (_0x27b7a) => _0x27b7a["id"] === _0x2caab4["boardSegment"]["designId"],
        )
      : null;
  if (_0x2caab4["boardSegment"] && !_0x22d475) throw Error("板材分块缺少整板设计");
  let _0x1e1e9b = _0x2caab4["boardSegment"]?.["rect"] ||
      _0x2caab4["boardSurface"]?.["segmentRect"] || [0x0, 0x0],
    _0x467562 = _0x12cf83["map"]((_0x3ae56d) => Bo(_0x3ae56d, _0x2caab4))["map"](
      ([_0x388ce6, _0x5c0e05]) => [_0x388ce6 + _0x1e1e9b[0x0], _0x5c0e05 + _0x1e1e9b[0x1]],
    );
  return { piece: _0x2caab4, master: _0x22d475, masterRing: _0x467562 };
}
async function Je(_0x4ba808, _0x4e6ab4) {
  let { piece: _0x4d957b, master: _0x5ed486, masterRing: _0x4a5a83 } = so(_0x4ba808, _0x4e6ab4);
  if (_0x5ed486) {
    let _0x2db4c7 = _0x2d6684(_0x5ed486["boardSurface"]);
    ((_0x2db4c7["userCutouts"] = [...(_0x2db4c7["userCutouts"] || []), _0x4a5a83]),
      (_0x2db4c7["pieceFasteners"] = structuredClone(_0x5ed486["boardSurface"]["pieceFasteners"])));
    let _0x4cdef3 = _0x470e01(_0x4ba808, _0x5ed486["boardSurface"]["frame"], _0x2db4c7, {
      existing: _0x2f79da(_0x5ed486),
    });
    return {
      faces: (
        await _0x4379be(_0x4cdef3, {
          previous: _0x4ba808["entities"]["filter"](
            (_0x50bd52) =>
              _0x50bd52["id"] === _0x5ed486["id"] ||
              _0x50bd52["boardSegment"]?.["designId"] === _0x5ed486["id"],
          ),
        })
      )["faces"],
      boardId: _0x4d957b["id"],
    };
  }
  let _0x42580e =
      _0x4d957b["type"] === "panel"
        ? {
            ..._0x4d957b,
            type: "face",
            polygon: [
              [0x0, 0x0],
              [_0x4d957b["size"][0x0], 0x0],
              [_0x4d957b["size"][0x0], _0x4d957b["size"][0x1]],
              [0x0, _0x4d957b["size"][0x1]],
            ],
            holes: [],
            depth: _0x4d957b["size"][0x2],
          }
        : _0x4d957b,
    _0x4e34dc = await _0x1dd7e9(_0x42580e, _0x4a5a83);
  return (delete _0x4e34dc["size"], { faces: [_0x4e34dc], boardId: _0x4d957b["id"] });
}
async function lo(_0xaad9db, _0x10964f) {
  let _0x205a67 = _0xaad9db["doc"]["state"],
    { piece: _0x2d0ce0, master: _0x58fbe3, masterRing: _0x41669f } = so(_0x205a67, _0x10964f),
    _0x53b6bc = () => {
      if (_0xaad9db["doc"]["state"] !== _0x205a67) throw Error("工程已变化，请重新推拉切口");
      if (
        _0xaad9db["editingBoardId"] !== void 0x0 &&
        (_0xaad9db["editingBoardId"] !== _0x10964f["boardId"] ||
          _0xaad9db["boardEditContour"]?.["boardId"] !== _0x10964f["boardId"] ||
          _0xaad9db["boardEditContour"]["end"] !== _0x10964f["end"] ||
          JSON["stringify"](_0xaad9db["boardEditContour"]["ring"]) !==
            JSON["stringify"](_0x10964f["ring"]))
      )
        throw Error("板件子面编辑已取消");
    };
  if (_0x58fbe3) {
    let _0x2e4649 = _0x2d6684({
      ..._0x58fbe3["boardSurface"],
      autoFasteners: _0x35ca9d(_0x205a67, _0x58fbe3, _0x2d0ce0),
    });
    _0x2e4649["userCutouts"] = [...(_0x2e4649["userCutouts"] || []), _0x41669f];
    let _0x4c7805 = await _0xc40d8a(_0xaad9db, _0x58fbe3["boardSurface"]["frame"], _0x2e4649, {
      existing: _0x58fbe3,
      selectedPartKey: _0x5f3faa(_0x2d0ce0, _0x58fbe3),
    });
    return (
      _0x53b6bc(),
      {
        boardId: _0x3e26b8(_0xaad9db, _0x4c7805, { existing: _0x58fbe3 }),
        faces: _0x4c7805["faces"],
      }
    );
  }
  let _0x1b8f41 = await Je(_0x205a67, _0x10964f);
  return (
    _0x53b6bc(),
    _0xaad9db["doc"]["transact"]("推穿板件切口", (_0x686e18) => {
      let _0x5f4c04 = _0x686e18["entities"]["findIndex"](
        (_0x5e861d) => _0x5e861d["id"] === _0x2d0ce0["id"],
      );
      if (_0x5f4c04 < 0x0) throw Error("板件已删除");
      _0x686e18["entities"][_0x5f4c04] = _0x1b8f41["faces"][0x0];
    }),
    _0x1b8f41
  );
}
function uo(_0x594859, _0x4ba9ff) {
  let _0x48a62a = _0x594859["input"]["axis"]
    ? new _0xf5c112["Vector3"](..._0x594859["input"]["axis"])
    : _0x4ba9ff["normal"]?.["clone"]() || new _0xf5c112["Vector3"](0x0, 0x0, 0x1);
  return new _0xf5c112["Plane"]()["setFromNormalAndCoplanarPoint"](
    _0x48a62a["normalize"](),
    _0x4ba9ff["point"],
  );
}
function co(_0x468b5c) {
  let _0x198661 = _0x468b5c["clone"]()["normalize"]();
  if (Math["abs"](_0x198661["z"]) > 0.999)
    return new _0xf5c112["Quaternion"]()["setFromUnitVectors"](
      new _0xf5c112["Vector3"](0x0, 0x0, 0x1),
      _0x198661,
    );
  let _0x2b58f1 = new _0xf5c112["Vector3"](0x0, 0x0, 0x1)
      ["clone"]()
      ["cross"](_0x198661)
      ["normalize"](),
    _0x1405fc = _0x198661["clone"]()["cross"](_0x2b58f1)["normalize"]();
  return new _0xf5c112["Quaternion"]()["setFromRotationMatrix"](
    new _0xf5c112["Matrix4"]()["makeBasis"](_0x2b58f1, _0x1405fc, _0x198661),
  );
}
function Xe(_0x7feb79, _0x182bdd, _0x3730c4 = null) {
  let _0x2f16c9 = _0x7feb79["doc"]["state"]["entities"]["find"](
    (_0x26f0d0) => _0x26f0d0["id"] === _0x7feb79["editingBoardId"],
  );
  if (!_0x2f16c9) return _0x182bdd;
  let _0x37c7b2 =
      _0x2f16c9["type"] === "panel"
        ? [
            [0x0, 0x0],
            [_0x2f16c9["size"][0x0], 0x0],
            [_0x2f16c9["size"][0x0], _0x2f16c9["size"][0x1]],
            [0x0, _0x2f16c9["size"][0x1]],
          ]
        : _0x2f16c9["polygon"],
    _0x5dee55 = _0x4ec581(_0x2f16c9, _0x7feb79["doc"]["state"]),
    _0x245f83 = _0x2f16c9["type"] === "panel" ? _0x2f16c9["size"][0x2] : _0x2f16c9["depth"],
    _0x20b9c2 = _0x7feb79["input"]["pointer"],
    _0x678f07 = _0x182bdd["point"]["clone"]()["applyMatrix4"](_0x5dee55["clone"]()["invert"]()),
    _0x649aff =
      _0x3730c4 === null && _0x182bdd["id"] === _0x2f16c9["id"]
        ? [Math["abs"](_0x678f07["z"] - _0x245f83) < Math["abs"](_0x678f07["z"]) ? 0x1 : 0x0]
        : _0x3730c4 === null
          ? [0x0, 0x1]
          : [_0x3730c4],
    _0x19b20f = null;
  for (let _0x4d6ef0 of _0x649aff)
    for (let _0x3ffbc3 = 0x0; _0x3ffbc3 < _0x37c7b2["length"]; _0x3ffbc3++) {
      let _0x2cbab0 = _0x37c7b2[_0x3ffbc3],
        _0x2783a4 = _0x37c7b2[(_0x3ffbc3 + 0x1) % _0x37c7b2["length"]],
        _0x19d8e7 = _0x4d6ef0 ? _0x245f83 : 0x0,
        _0x56ee3d = _0x7feb79["viewport"]["project"](
          new _0xf5c112["Vector3"](..._0x2cbab0, _0x19d8e7)["applyMatrix4"](_0x5dee55),
        ),
        _0x210d15 = _0x7feb79["viewport"]["project"](
          new _0xf5c112["Vector3"](..._0x2783a4, _0x19d8e7)["applyMatrix4"](_0x5dee55),
        ),
        _0x18050d = _0x210d15["x"] - _0x56ee3d["x"],
        _0x30fb3f = _0x210d15["y"] - _0x56ee3d["y"],
        _0x3d951c = Math["max"](
          0x0,
          Math["min"](
            0x1,
            ((_0x20b9c2["x"] - _0x56ee3d["x"]) * _0x18050d +
              (_0x20b9c2["y"] - _0x56ee3d["y"]) * _0x30fb3f) /
              (_0x18050d * _0x18050d + _0x30fb3f * _0x30fb3f || 0x1),
          ),
        ),
        _0x344a28 = Math["hypot"](
          _0x20b9c2["x"] - _0x56ee3d["x"] - _0x3d951c * _0x18050d,
          _0x20b9c2["y"] - _0x56ee3d["y"] - _0x3d951c * _0x30fb3f,
        );
      _0x344a28 <= 0xc &&
        (!_0x19b20f || _0x344a28 < _0x19b20f["distance"]) &&
        (_0x19b20f = {
          distance: _0x344a28,
          point: new _0xf5c112["Vector3"](
            _0x2cbab0[0x0] + (_0x2783a4[0x0] - _0x2cbab0[0x0]) * _0x3d951c,
            _0x2cbab0[0x1] + (_0x2783a4[0x1] - _0x2cbab0[0x1]) * _0x3d951c,
            _0x19d8e7,
          )["applyMatrix4"](_0x5dee55),
        });
    }
  return _0x19b20f ? { ..._0x182bdd, point: _0x19b20f["point"], id: _0x2f16c9["id"] } : _0x182bdd;
}
function fo(_0x13cfe9, _0x563ff4, _0x282a4c) {
  return _0x578e30("face", {
    name: _0x563ff4,
    ..._0x1f6591(_0x13cfe9),
    groupId: _0x282a4c["editingGroup"],
  });
}
function Xo(_0x242eb8, _0x266afe, _0x3b533b) {
  (_0x242eb8["doc"]["transact"](_0x3b533b, (_0x34efcd) => _0x34efcd["entities"]["push"](_0x266afe)),
    _0x242eb8["doc"]["select"]([_0x266afe["id"]]),
    _0x242eb8["viewport"]["clearPreview"]());
}
function ho(_0x334d3a, { mode: _0x3abe2d = "rectangle" } = {}) {
  let _0x3658a5 = null,
    _0x2f5d6a = null,
    _0x4938f9 = null,
    _0x19d05b = 0x30,
    _0x424097 = null,
    _0x1dc874 = null,
    _0x21f050 = (_0x5d9578) =>
      Math["abs"](_0x5d9578["x"]) > 0.9
        ? "YZ\x20竖面（红轴法向）"
        : Math["abs"](_0x5d9578["y"]) > 0.9
          ? "XZ\x20竖面（绿轴法向）"
          : "XY\x20水平面（蓝轴法向）",
    _0x175d4c = {
      base: null,
      plane: null,
      preferFace: !0x0,
      hint:
        _0x3abe2d === "circle"
          ? "点击圆心→指定半径；→/←/↑\x20切换绘制平面"
          : _0x334d3a["editingBoardId"]
            ? "沿板边点击矩形两角；完成后按\x20P\x20点击矩形并向板内推穿"
            : "点击矩形角点→对角点（点型材竖面自动贴面竖画，→/←/↑\x20切换平面，输入\x20宽,高）",
      key(_0x63aef5) {
        if (_0x334d3a["editingBoardId"]) return !0x1;
        let _0x49ac01 = {
          ArrowRight: [0x1, 0x0, 0x0],
          ArrowLeft: [0x0, 0x1, 0x0],
          ArrowUp: [0x0, 0x0, 0x1],
          ArrowDown: [0x0, 0x0, 0x1],
        }[_0x63aef5["key"]];
        if (!_0x49ac01) return !0x1;
        _0x63aef5["preventDefault"]();
        let _0x1802ed = new _0xf5c112["Vector3"](..._0x49ac01);
        return (
          (_0x1dc874 =
            _0x1dc874 && Math["abs"](_0x1dc874["dot"](_0x1802ed)) > 0.999 ? null : _0x1802ed),
          _0x3658a5 &&
            _0x1dc874 &&
            ((_0x175d4c["plane"] = new _0xf5c112["Plane"]()["setFromNormalAndCoplanarPoint"](
              _0x1dc874,
              _0x3658a5,
            )),
            (_0x2f5d6a = co(_0x1dc874)),
            _0x4938f9 && _0x175d4c["move"]({ point: _0x4938f9 })),
          _0x334d3a["ui"]["message"](
            _0x1dc874 ? "绘制平面已切换：" + _0x21f050(_0x1dc874) : "已恢复自动贴面绘制",
          ),
          !0x0
        );
      },
      up(_0x326e6a) {
        if (
          (_0x334d3a["editingBoardId"] &&
            !_0x326e6a["numeric"] &&
            (_0x326e6a = Xe(_0x334d3a, _0x326e6a, _0x424097)),
          _0x326e6a["invalidConstraint"])
        )
          throw Error(_0x326e6a["label"]);
        if (!_0x3658a5) {
          if (_0x334d3a["editingBoardId"]) {
            let _0x405070 = _0x334d3a["doc"]["state"]["entities"]["find"](
                (_0x10181f) => _0x10181f["id"] === _0x334d3a["editingBoardId"],
              ),
              _0x986e05 = _0x4ec581(_0x405070, _0x334d3a["doc"]["state"]),
              _0x4e482c = _0x326e6a["point"]
                ["clone"]()
                ["applyMatrix4"](_0x986e05["clone"]()["invert"]()),
              _0x1af5f4 =
                _0x405070["type"] === "panel" ? _0x405070["size"][0x2] : _0x405070["depth"];
            if (
              _0x326e6a["id"] !== _0x405070["id"] &&
              !_0x334d3a["viewport"]["hit"](
                _0x334d3a["input"]["pointer"]["x"],
                _0x334d3a["input"]["pointer"]["y"],
              )
            )
              throw Error("请在当前板件的顶面或底面起笔");
            if (
              ((_0x424097 =
                Math["abs"](_0x4e482c["z"] - _0x1af5f4) < Math["abs"](_0x4e482c["z"]) ? 0x1 : 0x0),
              Math["abs"](_0x4e482c["z"] - (_0x424097 ? _0x1af5f4 : 0x0)) > 0.01)
            )
              throw Error("请在板件的顶面或底面起笔");
            let _0xfca336 = new _0xf5c112["Vector3"](0x0, 0x0, _0x424097 ? 0x1 : -0x1)[
              "applyQuaternion"
            ](new _0xf5c112["Quaternion"](..._0x405070["quaternion"]));
            ((_0x175d4c["plane"] = new _0xf5c112["Plane"]()["setFromNormalAndCoplanarPoint"](
              _0xfca336,
              _0x326e6a["point"],
            )),
              (_0x334d3a["boardEditContour"] = null),
              _0x334d3a["viewport"]["boardEditBoundary"](),
              (_0x2f5d6a = new _0xf5c112["Quaternion"](..._0x405070["quaternion"])));
          } else {
            let _0x30c970 = _0x1dc874 ? _0x1dc874["clone"]() : uo(_0x334d3a, _0x326e6a)["normal"];
            ((_0x175d4c["plane"] = new _0xf5c112["Plane"]()["setFromNormalAndCoplanarPoint"](
              _0x30c970,
              _0x326e6a["point"],
            )),
              (_0x2f5d6a = co(_0x30c970)));
          }
          ((_0x3658a5 = _0x326e6a["point"]["clone"]()),
            (_0x175d4c["base"] = _0x3658a5),
            _0x334d3a["input"]["clearAxis"]());
          return;
        }
        let _0x418038 = _0x175d4c["plane"]
            ? _0x175d4c["plane"]["projectPoint"](_0x326e6a["point"], new _0xf5c112["Vector3"]())
            : _0x326e6a["point"],
          _0x3adafd = _0x2a7ec3(_0x418038);
        if (_0x334d3a["editingBoardId"]) {
          let _0x28189e = _0x334d3a["doc"]["state"]["entities"]["find"](
              (_0x19b8d5) => _0x19b8d5["id"] === _0x334d3a["editingBoardId"],
            ),
            _0x5e9a15 = _0x4ec581(_0x28189e, _0x334d3a["doc"]["state"])["invert"](),
            _0x5876f9 = _0x4ec581(_0x3adafd, _0x334d3a["doc"]["state"]),
            _0x256432 = _0x3adafd["polygon"]["map"](([_0x5943e4, _0x5bd0fd]) => {
              let _0x2a8a96 = new _0xf5c112["Vector3"](_0x5943e4, _0x5bd0fd, 0x0)
                ["applyMatrix4"](_0x5876f9)
                ["applyMatrix4"](_0x5e9a15);
              return [_0x2a8a96["x"], _0x2a8a96["y"]];
            });
          ((_0x334d3a["boardEditContour"] = {
            boardId: _0x28189e["id"],
            ring: _0x256432,
            end: _0x424097,
          }),
            _0x334d3a["viewport"]["clearPreview"](),
            _0x334d3a["viewport"]["boardEditBoundary"](),
            _0x334d3a["ui"]["message"]("已画出板内子面；按\x20P\x20点击橙色矩形，向板内推穿"));
        } else Xo(_0x334d3a, _0x3adafd, "绘制" + _0x3adafd["name"]);
        _0x6f85c8();
      },
      move(_0x7fa88) {
        if (
          (_0x334d3a["editingBoardId"] && (_0x7fa88 = Xe(_0x334d3a, _0x7fa88, _0x424097)),
          (_0x4938f9 = _0x7fa88["point"]["clone"]()),
          !_0x3658a5)
        )
          return;
        let _0x195b16 = _0x175d4c["plane"]
          ? _0x175d4c["plane"]["projectPoint"](_0x7fa88["point"], new _0xf5c112["Vector3"]())
          : _0x7fa88["point"];
        try {
          let _0x129334 = _0x2a7ec3(_0x195b16);
          _0x334d3a["viewport"]["previewEntities"]([_0x129334], _0x334d3a["doc"]["state"]);
        } catch {
          _0x334d3a["viewport"]["clearPreview"]();
        }
      },
      value(_0x561658) {
        if (!_0x3658a5) throw Error("请先点击起点");
        let _0x1fcda3;
        if (_0x3abe2d === "circle") {
          let _0x1e20fd = _0x561658["split"](/[,，]/);
          if (
            ((_0x19d05b = Number(_0x1e20fd[0x1] || _0x19d05b)),
            !Number["isInteger"](_0x19d05b) || _0x19d05b < 0x3 || _0x19d05b > 0x100)
          )
            throw Error("圆分段数须为3至256");
          _0x1fcda3 = _0x3658a5["clone"]()["add"](
            new _0xf5c112["Vector3"](_0x3aacdd(_0x1e20fd[0x0]), 0x0, 0x0)["applyQuaternion"](
              _0x2f5d6a,
            ),
          );
        } else {
          let _0x45a70d = _0x561658["split"](/[,，]/);
          if (_0x45a70d["length"] !== 0x2) throw Error("请输入宽,高，例如200,100");
          _0x1fcda3 = _0x3658a5["clone"]()["add"](
            new _0xf5c112["Vector3"](_0x3aacdd(_0x45a70d[0x0]), _0x3aacdd(_0x45a70d[0x1]), 0x0)[
              "applyQuaternion"
            ](_0x2f5d6a),
          );
        }
        _0x175d4c["up"]({ point: _0x1fcda3, numeric: !0x0 });
      },
      cancel() {
        _0x334d3a["viewport"]["clearPreview"]();
      },
    };
  function _0x2a7ec3(_0x2ddd5e) {
    let _0x18a704 = _0x2ddd5e["clone"]()
        ["sub"](_0x3658a5)
        ["applyQuaternion"](_0x2f5d6a["clone"]()["invert"]()),
      _0x545933;
    if (_0x3abe2d === "circle") {
      let _0x286ca0 = Math["hypot"](_0x18a704["x"], _0x18a704["y"]);
      if (_0x286ca0 < 0.001) throw Error("圆半径过小");
      _0x545933 = Array["from"](
        { length: _0x19d05b },
        (_0x2ed380, _0x5d5165) =>
          new _0xf5c112["Vector3"](
            _0x286ca0 * Math["cos"]((_0x5d5165 * Math["PI"] * 0x2) / _0x19d05b),
            _0x286ca0 * Math["sin"]((_0x5d5165 * Math["PI"] * 0x2) / _0x19d05b),
            0x0,
          ),
      );
    } else {
      if (Math["abs"](_0x18a704["x"]) < 0.001 || Math["abs"](_0x18a704["y"]) < 0.001)
        throw Error("矩形宽高必须有效");
      ((_0x545933 = [
        [0x0, 0x0],
        [_0x18a704["x"], 0x0],
        [_0x18a704["x"], _0x18a704["y"]],
        [0x0, _0x18a704["y"]],
      ]["map"]((_0x4e1c69) => new _0xf5c112["Vector3"](..._0x4e1c69, 0x0))),
        _0x18a704["x"] * _0x18a704["y"] < 0x0 &&
          (_0x545933 = [_0x545933[0x0], _0x545933[0x3], _0x545933[0x2], _0x545933[0x1]]));
    }
    return fo(
      _0x545933["map"]((_0x3361b9) => _0x3361b9["applyQuaternion"](_0x2f5d6a)["add"](_0x3658a5)),
      _0x3abe2d === "circle" ? "圆形面（" + _0x19d05b + "段）" : "矩形面",
      _0x334d3a,
    );
  }
  function _0x6f85c8() {
    ((_0x3658a5 = null),
      (_0x175d4c["base"] = null),
      (_0x175d4c["plane"] = null),
      (_0x2f5d6a = null),
      (_0x4938f9 = null),
      (_0x424097 = null),
      (_0x1dc874 = null),
      _0x334d3a["input"]["clearAxis"]());
  }
  return _0x175d4c;
}
function mo(_0x2b8cd7) {
  let _0x49e462 = [],
    _0x2ad1b0 = [],
    _0x5c16ee = null,
    _0x36bcfe = null,
    _0x38a217 = null,
    _0x52c7cd = {
      base: null,
      plane: null,
      preferFace: !0x0,
      hint: _0x2b8cd7["editingBoardId"]
        ? "沿板面逐点画线；点击起点或\x20Enter\x20闭合子面，再按\x20P\x20推穿"
        : "连续点选绘制直线；点击起点或Enter闭合成面；Esc结束，保留已画线段",
      up(_0x26da93) {
        if (
          (_0x2b8cd7["editingBoardId"] &&
            !_0x26da93["numeric"] &&
            (_0x26da93 = Xe(_0x2b8cd7, _0x26da93, _0x38a217)),
          _0x26da93["invalidConstraint"])
        )
          throw Error(_0x26da93["label"]);
        if (_0x2b8cd7["editingBoardId"]) {
          let _0x4a5a5c = _0x2b8cd7["doc"]["state"]["entities"]["find"](
            (_0x12234a) => _0x12234a["id"] === _0x2b8cd7["editingBoardId"],
          );
          if (!_0x4a5a5c) throw Error("当前板件已删除");
          let _0x156326 = _0x4ec581(_0x4a5a5c, _0x2b8cd7["doc"]["state"]),
            _0x2b8b2d = _0x26da93["point"]
              ["clone"]()
              ["applyMatrix4"](_0x156326["clone"]()["invert"]()),
            _0x4e7503 = _0x4a5a5c["type"] === "panel" ? _0x4a5a5c["size"][0x2] : _0x4a5a5c["depth"];
          if (_0x49e462["length"])
            Math["abs"](_0x2b8b2d["z"] - (_0x38a217 ? _0x4e7503 : 0x0)) > 0.01 &&
              (_0x26da93 = {
                ..._0x26da93,
                point: _0x52c7cd["plane"]["projectPoint"](
                  _0x26da93["point"],
                  new _0xf5c112["Vector3"](),
                ),
              });
          else {
            if (_0x26da93["id"] !== _0x4a5a5c["id"]) throw Error("请在当前板件的顶面或底面起笔");
            if (
              ((_0x38a217 =
                Math["abs"](_0x2b8b2d["z"] - _0x4e7503) < Math["abs"](_0x2b8b2d["z"]) ? 0x1 : 0x0),
              Math["abs"](_0x2b8b2d["z"] - (_0x38a217 ? _0x4e7503 : 0x0)) > 0.01)
            )
              throw Error("请在板件的顶面或底面起笔");
            ((_0x52c7cd["plane"] = new _0xf5c112["Plane"]()["setFromNormalAndCoplanarPoint"](
              new _0xf5c112["Vector3"](0x0, 0x0, _0x38a217 ? 0x1 : -0x1)["applyQuaternion"](
                new _0xf5c112["Quaternion"](..._0x4a5a5c["quaternion"]),
              ),
              _0x26da93["point"],
            )),
              (_0x2b8cd7["boardEditContour"] = null),
              _0x2b8cd7["viewport"]["boardEditBoundary"]());
          }
        }
        if (!_0x49e462["length"]) {
          ((_0x49e462 = [_0x26da93["point"]["clone"]()]),
            (_0x52c7cd["base"] = _0x49e462[0x0]),
            _0x2b8cd7["editingBoardId"] || (_0x52c7cd["plane"] = uo(_0x2b8cd7, _0x26da93)),
            _0x2b8cd7["input"]["clearAxis"]());
          return;
        }
        if (
          _0x49e462["length"] >= 0x3 &&
          _0x26da93["point"]["distanceTo"](_0x49e462[0x0]) < 0.001
        ) {
          _0x1fc738();
          return;
        }
        let _0x13293f = _0x49e462["at"](-0x1);
        if (_0x13293f["distanceTo"](_0x26da93["point"]) < 0.001) throw Error("线段长度过小");
        if (_0x2b8cd7["editingBoardId"]) {
          if (
            (_0x49e462["push"](_0x26da93["point"]["clone"]()),
            (_0x52c7cd["base"] = _0x49e462["at"](-0x1)),
            _0x49e462["length"] >= 0x3 && _0x3296f8() !== void 0x0)
          ) {
            _0x1fc738();
            return;
          }
          _0x3b5187();
          return;
        }
        let _0x5a9b49 = _0x578e30("line", {
            name: "轮廓线",
            position: _0x13293f["toArray"](),
            end: _0x26da93["point"]["clone"]()["sub"](_0x13293f)["toArray"](),
            groupId: _0x2b8cd7["editingGroup"],
          }),
          _0x4589d4 = null;
        if (
          (_0x2b8cd7["doc"]["transact"]("绘制线段", (_0x186a7e) => {
            (_0x186a7e["entities"]["push"](_0x5a9b49),
              (_0x4589d4 = ze(_0x186a7e, _0x5a9b49["id"])));
          }),
          _0x4589d4)
        ) {
          (_0x2b8cd7["doc"]["select"]([_0x4589d4["id"]]),
            (_0x49e462 = []),
            (_0x2ad1b0 = []),
            (_0x52c7cd["base"] = _0x52c7cd["plane"] = null),
            _0x2b8cd7["viewport"]["clearPreview"]());
          return;
        }
        (_0x2ad1b0["push"](_0x5a9b49["id"]),
          _0x49e462["push"](_0x26da93["point"]["clone"]()),
          (_0x52c7cd["base"] = _0x49e462["at"](-0x1)),
          _0x2b8cd7["viewport"]["clearPreview"]());
      },
      move(_0x2f19a7) {
        if (
          (_0x2b8cd7["editingBoardId"] && (_0x2f19a7 = Xe(_0x2b8cd7, _0x2f19a7, _0x38a217)),
          (_0x5c16ee = _0x2f19a7["point"]["clone"]()),
          _0x49e462["length"])
        ) {
          if (
            ((_0x36bcfe = _0x2f19a7["axis"]
              ? new _0xf5c112["Vector3"](..._0x2f19a7["axis"])
              : _0x2f19a7["point"]["clone"]()["sub"](_0x49e462["at"](-0x1))),
            _0x2b8cd7["editingBoardId"])
          ) {
            _0x3b5187(_0x2f19a7["point"]);
            return;
          }
          _0x2b8cd7["viewport"]["previewLine"](_0x49e462["at"](-0x1), _0x2f19a7["point"]);
        }
      },
      key(_0x6d5c33) {
        return _0x6d5c33["key"] !== "Enter"
          ? !0x1
          : (_0x6d5c33["preventDefault"](), _0x1fc738(), !0x0);
      },
      value(_0x3fc596) {
        if (!_0x52c7cd["base"]) throw Error("请先点击起点");
        let _0xfbd2ae = _0x36bcfe?.["clone"]() || _0x5c16ee?.["clone"]()["sub"](_0x52c7cd["base"]);
        if (!_0xfbd2ae || _0xfbd2ae["length"]() < 0.1) throw Error("请先指定方向");
        _0x52c7cd["up"]({
          point: _0x52c7cd["base"]
            ["clone"]()
            ["addScaledVector"](_0xfbd2ae["normalize"](), _0x3aacdd(_0x3fc596)),
        });
      },
      cancel() {
        _0x2b8cd7["viewport"]["clearPreview"]();
      },
    };
  function _0x3b5187(_0x2fc8bd = null) {
    _0x2b8cd7["viewport"]["clearPreview"]();
    for (let _0xe93dc8 = 0x1; _0xe93dc8 < _0x49e462["length"]; _0xe93dc8++)
      _0x2b8cd7["viewport"]["previewLine"](
        _0x49e462[_0xe93dc8 - 0x1],
        _0x49e462[_0xe93dc8],
        0xec9a20,
        { preserve: !0x0, append: !0x0 },
      );
    _0x2fc8bd &&
      _0x2b8cd7["viewport"]["previewLine"](
        _0x49e462["at"](-0x1),
        _0x52c7cd["plane"]["projectPoint"](_0x2fc8bd, new _0xf5c112["Vector3"]()),
        0xec9a20,
        { preserve: !0x0, append: !0x0 },
      );
  }
  function _0x3296f8() {
    let _0x5a8cd1 = _0x2b8cd7["doc"]["state"]["entities"]["find"](
      (_0x3efed1) => _0x3efed1["id"] === _0x2b8cd7["editingBoardId"],
    );
    if (!_0x5a8cd1 || _0x49e462["length"] < 0x3) return;
    let _0x492139 =
        _0x5a8cd1["type"] === "panel"
          ? [
              [0x0, 0x0],
              [_0x5a8cd1["size"][0x0], 0x0],
              [_0x5a8cd1["size"][0x0], _0x5a8cd1["size"][0x1]],
              [0x0, _0x5a8cd1["size"][0x1]],
            ]
          : _0x5a8cd1["polygon"],
      _0x1b89ad = _0x4ec581(_0x5a8cd1, _0x2b8cd7["doc"]["state"]),
      _0x2719c9 = _0x1b89ad["clone"]()["invert"](),
      _0x1eaea1 = (_0x3b782e) => {
        let _0x29842b = _0x3b782e["clone"]()["applyMatrix4"](_0x2719c9);
        return _0x492139["flatMap"]((_0x9c4e75, _0x502e44) => {
          let _0x9e5b17 = _0x492139[(_0x502e44 + 0x1) % _0x492139["length"]],
            _0x50a562 = _0x9e5b17[0x0] - _0x9c4e75[0x0],
            _0xdd5c77 = _0x9e5b17[0x1] - _0x9c4e75[0x1],
            _0x11b2fa =
              ((_0x29842b["x"] - _0x9c4e75[0x0]) * _0x50a562 +
                (_0x29842b["y"] - _0x9c4e75[0x1]) * _0xdd5c77) /
              (_0x50a562 * _0x50a562 + _0xdd5c77 * _0xdd5c77);
          return _0x11b2fa >= -0.001 &&
            _0x11b2fa <= 1.001 &&
            Math["abs"](
              (_0x29842b["x"] - _0x9c4e75[0x0]) * _0xdd5c77 -
                (_0x29842b["y"] - _0x9c4e75[0x1]) * _0x50a562,
            ) /
              Math["hypot"](_0x50a562, _0xdd5c77) <
              0.05
            ? [_0x502e44]
            : [];
        });
      },
      _0x449203 = _0x1eaea1(_0x49e462[0x0]),
      _0x2002f1 = _0x1eaea1(_0x49e462["at"](-0x1));
    for (let _0x5d799b of _0x449203)
      for (let _0x27b348 of _0x2002f1) {
        if (_0x5d799b === _0x27b348) return null;
        if ((_0x5d799b + 0x1) % _0x492139["length"] === _0x27b348)
          return new _0xf5c112["Vector3"](
            ..._0x492139[_0x27b348],
            _0x38a217
              ? _0x5a8cd1["type"] === "panel"
                ? _0x5a8cd1["size"][0x2]
                : _0x5a8cd1["depth"]
              : 0x0,
          )["applyMatrix4"](_0x1b89ad);
        if ((_0x27b348 + 0x1) % _0x492139["length"] === _0x5d799b)
          return new _0xf5c112["Vector3"](
            ..._0x492139[_0x5d799b],
            _0x38a217
              ? _0x5a8cd1["type"] === "panel"
                ? _0x5a8cd1["size"][0x2]
                : _0x5a8cd1["depth"]
              : 0x0,
          )["applyMatrix4"](_0x1b89ad);
      }
  }
  function _0x1fc738() {
    if (_0x49e462["length"] < 0x3) throw Error("至少三个点才能闭合");
    if (
      _0x2ad1b0["some"](
        (_0x2631c9) =>
          !_0x2b8cd7["doc"]["state"]["entities"]["some"](
            (_0x50f2c3) => _0x50f2c3["id"] === _0x2631c9,
          ),
      )
    )
      throw Error("轮廓线已更改，请重新开始绘图");
    let _0x1e2271 = _0x2b8cd7["editingBoardId"] ? _0x3296f8() : void 0x0,
      _0x51f450 = fo(_0x1e2271 ? [..._0x49e462, _0x1e2271] : _0x49e462, "轮廓面", _0x2b8cd7);
    if (_0x2b8cd7["editingBoardId"]) {
      let _0x26d8b1 = _0x2b8cd7["doc"]["state"]["entities"]["find"](
        (_0x5c55f7) => _0x5c55f7["id"] === _0x2b8cd7["editingBoardId"],
      );
      if (!_0x26d8b1) throw Error("当前板件已删除");
      let _0x1f35d0 = _0x4ec581(_0x26d8b1, _0x2b8cd7["doc"]["state"])["invert"](),
        _0x20a002 = _0x4ec581(_0x51f450, _0x2b8cd7["doc"]["state"]),
        _0x1ca8ea = _0x51f450["polygon"]["map"](([_0x4a96db, _0x2b50f1]) => {
          let _0x4afd45 = new _0xf5c112["Vector3"](_0x4a96db, _0x2b50f1, 0x0)
            ["applyMatrix4"](_0x20a002)
            ["applyMatrix4"](_0x1f35d0);
          return [_0x4afd45["x"], _0x4afd45["y"]];
        });
      ((_0x2b8cd7["boardEditContour"] = {
        boardId: _0x26d8b1["id"],
        ring: _0x1ca8ea,
        end: _0x38a217,
        contained: !0x0,
      }),
        _0x2b8cd7["viewport"]["boardEditBoundary"](),
        _0x2b8cd7["ui"]["message"]("已闭合板内子面；按\x20P\x20点击橙色区域，向板内推穿"));
    } else
      (_0x2b8cd7["doc"]["transact"]("闭合轮廓成面", (_0x567b2d) => {
        ((_0x567b2d["entities"] = _0x567b2d["entities"]["filter"](
          (_0x5d25e6) => !_0x2ad1b0["includes"](_0x5d25e6["id"]),
        )),
          _0x567b2d["entities"]["push"](_0x51f450));
      }),
        _0x2b8cd7["doc"]["select"]([_0x51f450["id"]]));
    ((_0x49e462 = []),
      (_0x2ad1b0 = []),
      (_0x52c7cd["base"] = _0x52c7cd["plane"] = null),
      (_0x38a217 = null),
      _0x2b8cd7["viewport"]["clearPreview"](),
      _0x2b8cd7["input"]["clearAxis"]());
  }
  return _0x52c7cd;
}
function po(_0x1cbc64) {
  let _0x34b09 = null,
    _0x129d34 = null,
    _0x2f22fc = null,
    _0x23baee = 0x1,
    _0x436b14 = !0x1,
    _0x405e4c = null,
    _0x18678e = null,
    _0x19ef77 = null,
    _0x4d2884 = 0x0,
    _0x53fad1 = _0x1cbc64["doc"]["state"]["entities"]["filter"]((_0x5bc353) =>
      _0x1cbc64["doc"]["selection"]["has"](_0x5bc353["id"]),
    );
  _0x53fad1["length"] === 0x1 &&
    ["face", "panel"]["includes"](_0x53fad1[0x0]["type"]) &&
    (!_0x1cbc64["editingGroup"] || _0x53fad1[0x0]["groupId"] === _0x1cbc64["editingGroup"]) &&
    (_0x34b09 = structuredClone(_0x53fad1[0x0]));
  function _0x2e8b85(_0x12467e, _0x11f84e, _0x391968) {
    let _0x2234b4 = _0x4ec581(_0x12467e, _0x1cbc64["doc"]["state"]),
      _0x323056 = _0x2234b4["clone"]()["invert"](),
      _0x29549d = _0x11f84e["clone"]()["applyMatrix4"](_0x323056),
      _0x44538b = new _0xf5c112["Vector3"](0x0, 0x0, 0x1)["applyNormalMatrix"](
        new _0xf5c112["Matrix3"]()["getNormalMatrix"](_0x2234b4),
      );
    if (
      Math["abs"](_0x391968["dot"](_0x44538b)) > 0.2 ||
      _0x29549d["z"] < Math["min"](0x0, _0x12467e["depth"]) - 0.15 ||
      _0x29549d["z"] > Math["max"](0x0, _0x12467e["depth"]) + 0.15
    )
      throw Error("请选择板件真实外侧面");
    let _0x535eee = _0x391968["clone"]()["applyNormalMatrix"](
        new _0xf5c112["Matrix3"]()["getNormalMatrix"](_0x323056),
      ),
      _0x3ddbc5 = _0x12467e["polygon"],
      _0x2eb93e = Math["sign"](_0x4689ed(_0x3ddbc5)),
      _0x27a079 = null;
    for (let _0x8113d5 = 0x0; _0x8113d5 < _0x3ddbc5["length"]; _0x8113d5++) {
      let _0x339a94 = _0x3ddbc5[_0x8113d5],
        _0x57fefe = _0x3ddbc5[(_0x8113d5 + 0x1) % _0x3ddbc5["length"]],
        _0x5a8838 = _0x57fefe[0x0] - _0x339a94[0x0],
        _0x358c90 = _0x57fefe[0x1] - _0x339a94[0x1],
        _0x21c18d = Math["hypot"](_0x5a8838, _0x358c90);
      if (_0x21c18d < 0.000001) continue;
      let _0x17f14a = new _0xf5c112["Vector3"](
        (_0x2eb93e * _0x358c90) / _0x21c18d,
        (-_0x2eb93e * _0x5a8838) / _0x21c18d,
        0x0,
      );
      if (_0x17f14a["dot"](_0x535eee) < 0.98) continue;
      let _0x5d2b4a =
          ((_0x29549d["x"] - _0x339a94[0x0]) * _0x5a8838 +
            (_0x29549d["y"] - _0x339a94[0x1]) * _0x358c90) /
          (_0x21c18d * _0x21c18d),
        _0x5273d =
          Math["abs"](
            (_0x29549d["x"] - _0x339a94[0x0]) * _0x358c90 -
              (_0x29549d["y"] - _0x339a94[0x1]) * _0x5a8838,
          ) / _0x21c18d;
      _0x5d2b4a < -0.01 ||
        _0x5d2b4a > 1.01 ||
        _0x5273d > 0.15 ||
        ((!_0x27a079 || _0x5273d < _0x27a079["distance"]) &&
          (_0x27a079 = { index: _0x8113d5, outward: _0x17f14a["toArray"](), distance: _0x5273d }));
    }
    if (!_0x27a079) throw Error("请选择板件真实外侧面；内孔和切角边不能作为整板外边");
    return _0x27a079;
  }
  function _0x50d08a(_0x5ad614) {
    let _0x559294 = _0x4ec581(_0x34b09, _0x1cbc64["doc"]["state"])["invert"](),
      _0x42d7ff = _0x129d34["clone"]()
        ["multiplyScalar"](_0x5ad614)
        ["applyMatrix3"](new _0xf5c112["Matrix3"]()["setFromMatrix4"](_0x559294));
    return [_0x42d7ff["x"], _0x42d7ff["y"]];
  }
  function _0x5786a1(_0x413d6f, _0x5f9587) {
    let _0x21d929 = _0x413d6f["boardSurface"],
      _0x9c55a5 =
        _0x1cbc64["doc"]["state"]["entities"]["find"](
          (_0x2d02eb) =>
            (_0x2d02eb["id"] === _0x413d6f["id"] ||
              _0x2d02eb["boardSegment"]?.["designId"] === _0x413d6f["id"]) &&
            _0x5f3faa(_0x2d02eb, _0x413d6f) === _0x19ef77,
        ) || _0x413d6f,
      _0x3fe502 = _0x2d6684({
        ..._0x21d929,
        autoFasteners: _0x35ca9d(_0x1cbc64["doc"]["state"], _0x413d6f, _0x9c55a5),
      }),
      [_0x20804a, _0x16a660] = _0x18678e["outward"],
      _0x2306f6 =
        Math["abs"](_0x20804a) > 0.999 ? "x" : Math["abs"](_0x16a660) > 0.999 ? "y" : null;
    if (!_0x2306f6) throw Error("切角斜边不能通过整板宽高侧推，请改用轮廓编辑");
    let _0x19ae8d = _0x34b09["polygon"][_0x18678e["index"]],
      _0x287d47 = _0x34b09["polygon"][(_0x18678e["index"] + 0x1) % _0x34b09["polygon"]["length"]],
      _0x4acdfb = _0x21d929["width"],
      _0x6bd45 = _0x21d929["height"],
      _0x416cbe,
      _0x5286e2;
    if (_0x2306f6 === "x") {
      let _0x5f0cc5 = _0x20804a > 0x0,
        _0x520ff3 = _0x5f0cc5 ? _0x4acdfb : 0x0;
      if (
        Math["abs"](_0x19ae8d[0x0] - _0x520ff3) > 0.05 ||
        Math["abs"](_0x287d47[0x0] - _0x520ff3) > 0.05
      )
        throw Error("所选侧面不是板件外主边，不能调整整板宽高");
      ((_0x416cbe = _0x5f0cc5 ? 0x1 : 0x3),
        (_0x5286e2 = _0x5f9587[0x0] * Math["sign"](_0x20804a)),
        (_0x3fe502["width"] += _0x5286e2));
    } else {
      let _0x55b229 = _0x16a660 > 0x0,
        _0x1d7e1d = _0x55b229 ? _0x6bd45 : 0x0;
      if (
        Math["abs"](_0x19ae8d[0x1] - _0x1d7e1d) > 0.05 ||
        Math["abs"](_0x287d47[0x1] - _0x1d7e1d) > 0.05
      )
        throw Error("所选侧面不是板件外主边，不能调整整板宽高");
      ((_0x416cbe = _0x55b229 ? 0x2 : 0x0),
        (_0x5286e2 = _0x5f9587[0x1] * Math["sign"](_0x16a660)),
        (_0x3fe502["height"] += _0x5286e2));
    }
    if (
      ((_0x3fe502["edgeOffsets"][_0x416cbe] += _0x5286e2),
      _0x3fe502["userCutouts"] &&
        (_0x416cbe === 0x3 || _0x416cbe === 0x0) &&
        (_0x3fe502["userCutouts"] = _0x3fe502["userCutouts"]["map"]((_0x43710d) =>
          _0x43710d["map"](([_0x29ec06, _0x37a6ee]) => [
            _0x29ec06 + (_0x416cbe === 0x3 ? _0x5286e2 : 0x0),
            _0x37a6ee + (_0x416cbe === 0x0 ? _0x5286e2 : 0x0),
          ]),
        )),
      (_0x2306f6 === "x" ? _0x3fe502["width"] : _0x3fe502["height"]) <= 0.01)
    )
      throw Error("侧推越过对边，板材尺寸须大于零");
    return _0x3fe502;
  }
  let _0x36acdc = {
      base: null,
      exclude: [],
      pointerAxis: !0x0,
      hint: _0x1cbc64["boardEditContour"]
        ? "点击橙色矩形→向板内推穿；可输入穿透深度\x20mm；浅槽暂不支持"
        : _0x1cbc64["editingBoardId"]
          ? "点击板件顶/底面调整整板厚度，或点击外侧面调整边界"
          : "点击轮廓面或块体顶/底/外侧面→沿法线移动→单击；输入推拉增量；Esc取消",
      get inferenceAxis() {
        return _0x36acdc["base"] && _0x129d34["toArray"]();
      },
      up(_0x206c4e) {
        if (!_0x436b14) {
          if (!_0x36acdc["base"]) {
            let _0x230d92 =
              _0x1cbc64["doc"]["state"]["entities"]["find"](
                (_0x218fe6) => _0x218fe6["id"] === _0x206c4e["id"],
              ) || (_0x206c4e["id"] ? null : _0x34b09);
            if (
              !["face", "panel"]["includes"](_0x230d92?.["type"]) ||
              (_0x1cbc64["editingGroup"] && _0x230d92["groupId"] !== _0x1cbc64["editingGroup"]) ||
              (_0x1cbc64["editingBoardId"] && _0x230d92["id"] !== _0x1cbc64["editingBoardId"])
            )
              throw Error("请选择当前组内的轮廓面或板件");
            let _0x55ca2e =
              _0x230d92["type"] === "panel"
                ? {
                    ...structuredClone(_0x230d92),
                    type: "face",
                    polygon: [
                      [0x0, 0x0],
                      [_0x230d92["size"][0x0], 0x0],
                      [_0x230d92["size"][0x0], _0x230d92["size"][0x1]],
                      [0x0, _0x230d92["size"][0x1]],
                    ],
                    depth: _0x230d92["size"][0x2],
                  }
                : _0x230d92;
            ((_0x34b09 = structuredClone(_0x55ca2e)), _0x1da7e2(_0x34b09, 0x0));
            let _0x326e0f = new _0xf5c112["Quaternion"](..._0x34b09["quaternion"]),
              _0x178426 = _0x206c4e["point"]
                ["clone"]()
                ["applyMatrix4"](_0x4ec581(_0x34b09, _0x1cbc64["doc"]["state"])["invert"]());
            if (
              ((_0x405e4c =
                _0x1cbc64["boardEditContour"]?.["boardId"] === _0x230d92["id"]
                  ? _0x1cbc64["boardEditContour"]
                  : null),
              (_0x129d34 = new _0xf5c112["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x326e0f)),
              _0x206c4e["normal"] &&
                Math["abs"](_0x206c4e["normal"]["dot"](_0x129d34)) < 0.8 &&
                !_0x405e4c)
            ) {
              let _0x2e1f0b = _0x230d92["boardSurface"]
                ? _0x230d92
                : _0x230d92["boardSegment"]
                  ? _0x1cbc64["doc"]["state"]["entities"]["find"](
                      (_0x174727) => _0x174727["id"] === _0x230d92["boardSegment"]["designId"],
                    )
                  : null;
              if (_0x230d92["boardSegment"] && !_0x2e1f0b) throw Error("板面设计已更改");
              ((_0x19ef77 = _0x2e1f0b ? _0x5f3faa(_0x230d92, _0x2e1f0b) : null),
                _0x2e1f0b && (_0x34b09 = structuredClone(_0x2f79da(_0x2e1f0b))),
                (_0x18678e = _0x2e8b85(
                  _0x34b09,
                  _0x206c4e["point"],
                  _0x206c4e["normal"]["clone"]()["normalize"](),
                )),
                (_0x129d34 = _0x206c4e["normal"]["clone"]()["normalize"]()),
                (_0x36acdc["base"] = _0x206c4e["point"]["clone"]()),
                (_0x36acdc["exclude"] = _0x2e1f0b
                  ? _0x1cbc64["doc"]["state"]["entities"]
                      ["filter"](
                        (_0x3142c8) =>
                          _0x3142c8["id"] === _0x2e1f0b["id"] ||
                          _0x3142c8["boardSegment"]?.["designId"] === _0x2e1f0b["id"],
                      )
                      ["map"]((_0x254c1e) => _0x254c1e["id"])
                  : [_0x230d92["id"]]));
              return;
            }
            if (_0x405e4c) {
              if (
                !_0x4765c5([_0x178426["x"], _0x178426["y"]], _0x405e4c["ring"]) ||
                Math["abs"](_0x178426["z"] - (_0x405e4c["end"] ? _0x34b09["depth"] : 0x0)) > 0.1
              )
                throw Error("请点击橙色矩形的内部");
              _0x23baee = _0x405e4c["end"];
            } else
              _0x23baee =
                Math["abs"](_0x34b09["depth"]) > 1e-8 &&
                Math["abs"](_0x178426["z"]) < Math["abs"](_0x178426["z"] - _0x34b09["depth"])
                  ? 0x0
                  : 0x1;
            if (
              _0x206c4e["normal"] &&
              Math["abs"](_0x206c4e["normal"]["dot"](_0x129d34)) < 0.999 &&
              !_0x405e4c
            )
              throw Error("请选择顶面、底面或真实外侧面");
            (_0x129d34["multiplyScalar"](
              (_0x23baee ? 0x1 : -0x1) *
                (_0x34b09["depth"] < 0x0 ? -0x1 : 0x1) *
                Math["sign"](_0x34b09["scale"]?.[0x2] ?? 0x1),
            ),
              (_0x36acdc["base"] = _0x206c4e["point"]["clone"]()),
              (_0x36acdc["exclude"] = [_0x230d92["id"]]));
            return;
          }
          if (_0x206c4e["invalidConstraint"]) throw Error(_0x206c4e["label"]);
          return _0x22c100(
            _0x206c4e["point"]["clone"]()["sub"](_0x36acdc["base"])["dot"](_0x129d34),
          );
        }
      },
      async move(_0x52a12a) {
        if (!_0x36acdc["base"]) return;
        let _0x1acbad = _0x52a12a["point"]["clone"]()["sub"](_0x36acdc["base"])["dot"](_0x129d34),
          _0x51c39b = _0x34b09["boardSegment"]?.["designId"] || _0x34b09["id"],
          _0x42f495 = () =>
            _0x1cbc64["doc"]["state"]["entities"]["filter"](
              (_0x5fef73) =>
                _0x5fef73["id"] === _0x51c39b ||
                _0x5fef73["boardSegment"]?.["designId"] === _0x51c39b,
            ),
          _0x44e640 = (_0x4949c5) => {
            for (let _0x452978 of _0x42f495()) {
              let _0x3bfc36 = _0x1cbc64["viewport"]["objects"]?.["get"](_0x452978["id"]);
              _0x3bfc36 && (_0x3bfc36["visible"] = _0x4949c5 && !_0x452978["hidden"]);
            }
          };
        if (_0x405e4c) {
          let _0xfcef6e = ++_0x4d2884,
            _0x2465d3 =
              Math["abs"](_0x34b09["depth"]) * Math["abs"](_0x34b09["scale"]?.[0x2] ?? 0x1);
          if (-_0x1acbad < _0x2465d3 - 0.01) {
            (_0x1cbc64["viewport"]["clearPreview"](),
              _0x44e640(!0x0),
              _0x1cbc64["ui"]["setMeasure"](
                Math["max"](0x0, -_0x1acbad)["toFixed"](0x3) +
                  "\x20/\x20" +
                  _0x2465d3["toFixed"](0x3) +
                  "\x20mm",
              ));
            return;
          }
          try {
            let _0x3eac65 = await Je(_0x1cbc64["doc"]["state"], {
              ..._0x405e4c,
              deltaMm: _0x1acbad,
            });
            if (_0xfcef6e !== _0x4d2884 || _0x1cbc64["input"]["tool"] !== _0x36acdc) return;
            (_0x1cbc64["viewport"]["previewEntities"](
              _0x3eac65["faces"],
              _0x1cbc64["doc"]["state"],
            ),
              _0x44e640(!0x1));
          } catch (_0xc969c7) {
            _0xfcef6e === _0x4d2884 &&
              (_0x1cbc64["viewport"]["clearPreview"](),
              _0x44e640(!0x0),
              _0x1cbc64["ui"]["message"](_0xc969c7["message"], !0x0));
          }
        } else
          try {
            if (
              ((_0x2f22fc = _0x18678e
                ? _0x1f73cd(_0x34b09, _0x18678e["index"], _0x50d08a(_0x1acbad))
                : _0x1da7e2(_0x34b09, _0x1acbad, _0x23baee)),
              _0x1cbc64["viewport"]["previewEntities"]([_0x2f22fc], _0x1cbc64["doc"]["state"]),
              _0x18678e)
            )
              _0x44e640(!0x1);
            else {
              let _0x35f87a = _0x1cbc64["viewport"]["objects"]?.["get"](_0x34b09["id"]);
              _0x35f87a && (_0x35f87a["visible"] = !0x1);
            }
          } catch (_0x26d68f) {
            (_0x1cbc64["viewport"]["clearPreview"](),
              _0x44e640(!0x0),
              _0x1cbc64["ui"]["setMeasure"](_0x26d68f["message"]));
            return;
          }
        _0x1cbc64["ui"]["setMeasure"](_0x1acbad["toFixed"](0x3));
      },
      value(_0x507053) {
        if (!_0x34b09) throw Error("请先选中轮廓面或块体");
        return _0x22c100(_0x405e4c ? -Math["abs"](_0x4310b5(_0x507053)) : _0x4310b5(_0x507053));
      },
      cancel() {
        if ((_0x4d2884++, _0x1cbc64["viewport"]["clearPreview"](), _0x34b09)) {
          let _0x27cf1e = _0x34b09["boardSegment"]?.["designId"] || _0x34b09["id"];
          for (let _0x3c2c90 of _0x1cbc64["doc"]["state"]["entities"]["filter"](
            (_0x1a12a9) =>
              _0x1a12a9["id"] === _0x27cf1e ||
              _0x1a12a9["boardSegment"]?.["designId"] === _0x27cf1e,
          )) {
            let _0x1377a7 = _0x1cbc64["viewport"]["objects"]?.["get"](_0x3c2c90["id"]);
            _0x1377a7 && (_0x1377a7["visible"] = !_0x3c2c90["hidden"]);
          }
        }
      },
    },
    _0x4765c5 = (_0x5158f0, _0x3ef8c8) => {
      let _0x4bd304 = !0x1;
      for (
        let _0xe37ff1 = 0x0, _0x14a86a = _0x3ef8c8["length"] - 0x1;
        _0xe37ff1 < _0x3ef8c8["length"];
        _0x14a86a = _0xe37ff1++
      ) {
        let _0x522180 = _0x3ef8c8[_0xe37ff1],
          _0xdd9d1f = _0x3ef8c8[_0x14a86a];
        _0x522180[0x1] > _0x5158f0[0x1] != _0xdd9d1f[0x1] > _0x5158f0[0x1] &&
          _0x5158f0[0x0] <
            ((_0xdd9d1f[0x0] - _0x522180[0x0]) * (_0x5158f0[0x1] - _0x522180[0x1])) /
              (_0xdd9d1f[0x1] - _0x522180[0x1]) +
              _0x522180[0x0] &&
          (_0x4bd304 = !_0x4bd304);
      }
      return _0x4bd304;
    };
  async function _0x22c100(_0x3646d7) {
    if (_0x436b14) return;
    let _0x5dd8f3 = _0x18678e ? _0x50d08a(_0x3646d7) : null,
      _0x2e9f52 = _0x405e4c
        ? null
        : _0x18678e
          ? _0x1f73cd(_0x34b09, _0x18678e["index"], _0x5dd8f3)
          : _0x1da7e2(_0x34b09, _0x3646d7, _0x23baee),
      _0x2a61a4 = _0x1cbc64["doc"]["state"]["entities"]["find"](
        (_0x2f04f6) => _0x2f04f6["id"] === _0x34b09["id"],
      );
    if (!_0x2a61a4 || _0x2a61a4["locked"] || _0x2a61a4["hidden"])
      throw Error("推拉对象已更改或锁定");
    _0x436b14 = !0x0;
    try {
      if (_0x405e4c) {
        let _0x4ca383 = await lo(_0x1cbc64, { ..._0x405e4c, deltaMm: _0x3646d7 });
        if (_0x1cbc64["input"]["tool"] !== _0x36acdc) throw Error("推拉已取消");
        ((_0x1cbc64["boardEditContour"] = null),
          _0x1cbc64["viewport"]["boardEditBoundary"](),
          _0x1cbc64["doc"]["select"]([_0x4ca383["boardId"]]));
      } else {
        if (_0x18678e && _0x2a61a4["boardSurface"]) {
          let _0x15ddc7 = _0x5786a1(_0x2a61a4, _0x5dd8f3),
            _0x4f2c87 = await _0xc40d8a(_0x1cbc64, _0x2a61a4["boardSurface"]["frame"], _0x15ddc7, {
              existing: _0x2a61a4,
              selectedPartKey: _0x19ef77,
            });
          if (_0x1cbc64["input"]["tool"] !== _0x36acdc) throw Error("推拉已取消");
          _0x3e26b8(_0x1cbc64, _0x4f2c87, { existing: _0x2a61a4 });
        } else {
          if (_0x18678e)
            _0x1cbc64["doc"]["transact"]("板材侧面推拉", (_0x2d8c7c) => {
              let _0x1cb0e5 = _0x2d8c7c["entities"]["find"](
                (_0x3ec983) => _0x3ec983["id"] === _0x2e9f52["id"],
              );
              if (!_0x1cb0e5 || _0x1cb0e5["locked"] || _0x1cb0e5["hidden"])
                throw Error("推拉对象已更改或锁定");
              let _0x4ca9dc = _0x2d8c7c["entities"]["filter"](
                (_0x3f414b) => _0x3f414b["boardFastenerMount"]?.["boardId"] === _0x1cb0e5["id"],
              );
              if (_0x4ca9dc["some"]((_0x2fc0e5) => _0x2fc0e5["locked"] || _0x2fc0e5["hidden"]))
                throw Error("板材安装件已锁定或隐藏，请先解除后再修改轮廓");
              if (
                (Object["assign"](_0x1cb0e5, _0x2e9f52),
                delete _0x1cb0e5["size"],
                _0x1cb0e5["boardMount"])
              ) {
                delete _0x1cb0e5["boardMount"];
                let _0x3a740c = new Set(_0x4ca9dc["map"]((_0x927ed9) => _0x927ed9["id"]));
                _0x2d8c7c["entities"] = _0x2d8c7c["entities"]["filter"](
                  (_0x30cacb) => !_0x3a740c["has"](_0x30cacb["id"]),
                );
              }
            });
          else {
            if (_0x2a61a4["boardSurface"] || _0x2a61a4["boardSegment"]) {
              let _0x2636c9 = _0x2a61a4["boardSurface"]
                ? _0x2a61a4
                : _0x1cbc64["doc"]["state"]["entities"]["find"](
                    (_0x26c720) => _0x26c720["id"] === _0x2a61a4["boardSegment"]["designId"],
                  );
              if (!_0x2636c9) throw Error("板面设计已更改");
              let _0x23dcb3 = _0x2f79da(_0x2636c9),
                _0x298f69 = _0x1da7e2(_0x23dcb3, _0x3646d7, _0x23baee),
                _0x22495e = _0x2d6684({
                  ..._0x2636c9["boardSurface"],
                  autoFasteners: _0x35ca9d(_0x1cbc64["doc"]["state"], _0x2636c9, _0x2a61a4),
                });
              if (((_0x22495e["thickness"] = _0x298f69["depth"]), _0x22495e["thickness"] <= 0x0))
                throw Error("板厚须大于\x200\x20mm");
              let _0x2a1a91 = await _0xc40d8a(
                _0x1cbc64,
                _0x2636c9["boardSurface"]["frame"],
                _0x22495e,
                { existing: _0x2636c9, selectedPartKey: _0x5f3faa(_0x2a61a4, _0x2636c9) },
              );
              if (_0x1cbc64["input"]["tool"] !== _0x36acdc) throw Error("推拉已取消");
              let _0x3aab43 = new _0xf5c112["Vector3"](..._0x298f69["position"])["sub"](
                new _0xf5c112["Vector3"](..._0x2a1a91["whole"]["position"]),
              );
              for (let _0x56be3a of [..._0x2a1a91["faces"], ..._0x2a1a91["kits"]])
                _0x56be3a["position"] = new _0xf5c112["Vector3"](..._0x56be3a["position"])
                  ["add"](_0x3aab43)
                  ["toArray"]();
              let _0x480eb0 = _0x2a1a91["faces"][0x0]["boardSurface"]?.["sourceDesign"];
              (_0x480eb0 &&
                (_0x480eb0["position"] = new _0xf5c112["Vector3"](..._0x480eb0["position"])
                  ["add"](_0x3aab43)
                  ["toArray"]()),
                _0x3e26b8(_0x1cbc64, _0x2a1a91, { existing: _0x2636c9 }));
            } else
              _0x1cbc64["doc"]["transact"]("轮廓法向推拉", (_0x47d187) => {
                let _0x4cfe6b = _0x47d187["entities"]["find"](
                  (_0x1173e7) => _0x1173e7["id"] === _0x2e9f52["id"],
                );
                if (!_0x4cfe6b || _0x4cfe6b["locked"]) throw Error("推拉对象已更改或锁定");
                (Object["assign"](_0x4cfe6b, _0x2e9f52), delete _0x4cfe6b["size"]);
              });
          }
        }
      }
      ((_0x34b09 = structuredClone(
        _0x1cbc64["doc"]["state"]["entities"]["find"](
          (_0x182a98) => _0x182a98["id"] === _0x34b09["id"],
        ),
      )),
        (_0x36acdc["base"] = null),
        (_0x36acdc["exclude"] = []),
        (_0x2f22fc = null),
        (_0x405e4c = null),
        (_0x18678e = null),
        (_0x19ef77 = null),
        (_0x23baee = 0x1),
        _0x4d2884++,
        _0x1cbc64["viewport"]["clearPreview"]());
      let _0x4adc9b = _0x1cbc64["viewport"]["objects"]?.["get"](_0x34b09["id"]);
      (_0x4adc9b && (_0x4adc9b["visible"] = !_0x34b09["hidden"]),
        _0x1cbc64["input"]["clearAxis"]());
    } finally {
      _0x436b14 = !0x1;
    }
  }
  return _0x36acdc;
}
var C = (_0x9d7e6c) => String(Number(_0x9d7e6c["toFixed"](0xc))),
  go = (_0x38e51a) =>
    String(_0x38e51a)["replace"](
      /[&<>"']/g,
      (_0x401df5) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&#39;" })[_0x401df5],
    ),
  q = (_0xbf5b4b, _0x5c54f2) => _0xbf5b4b + "\x0a" + _0x5c54f2 + "\x0a";
function bo(_0x6093dd) {
  let _0x28959b = _0x48fa27(_0x6093dd["pegboard"]),
    _0x22ae9e = _0x28959b["holeMode"] === "blind" ? "BLIND_HOLES" : "THROUGH_HOLES",
    _0x1ea3d8 = [
      "0\x0aSECTION\x0a2\x0aHEADER\x0a9\x0a$ACADVER\x0a1\x0aAC1015\x0a9\x0a$INSUNITS\x0a70\x0a4\x0a9\x0a$HANDSEED\x0a5\x0aFFFFFF\x0a0\x0aENDSEC\x0a0\x0aSECTION\x0a2\x0aTABLES\x0a0\x0aTABLE\x0a2\x0aLAYER\x0a5\x0a1\x0a100\x0aAcDbSymbolTable\x0a70\x0a3\x0a",
    ];
  for (let [_0x3c7a49, [_0xa4d7d8, _0x191a25]] of [
    ["BOARD_OUTLINE", 0x7],
    [_0x22ae9e, 0x1],
    ["NOTES", 0x4],
  ]["entries"]())
    _0x1ea3d8["push"](
      "0\x0aLAYER\x0a5\x0a" +
        (_0x3c7a49 + 0x2) +
        "\x0a100\x0aAcDbSymbolTableRecord\x0a100\x0aAcDbLayerTableRecord\x0a2\x0a" +
        _0xa4d7d8 +
        "\x0a70\x0a0\x0a62\x0a" +
        _0x191a25 +
        "\x0a6\x0aCONTINUOUS\x0a",
    );
  _0x1ea3d8["push"]("0\x0aENDTAB\x0a0\x0aENDSEC\x0a0\x0aSECTION\x0a2\x0aENTITIES\x0a");
  let _0xefe9b9 = 0x5,
    _0x4edb75 = (_0x877fd6, _0x2e029e, _0x2edc77, _0x314c9b) =>
      _0x1ea3d8["push"](
        "0\x0a" +
          _0x877fd6 +
          "\x0a5\x0a" +
          (_0xefe9b9++)["toString"](0x10)["toUpperCase"]() +
          "\x0a100\x0aAcDbEntity\x0a8\x0a" +
          _0x2e029e +
          "\x0a100\x0a" +
          _0x2edc77 +
          "\x0a" +
          _0x314c9b,
      ),
    _0x12de23 = "90\x0a4\x0a70\x0a1\x0a";
  for (let [_0x48c453, _0x582f84] of [
    [0x0, 0x0],
    [_0x28959b["width"], 0x0],
    [_0x28959b["width"], _0x28959b["height"]],
    [0x0, _0x28959b["height"]],
  ])
    _0x12de23 += q(0xa, C(_0x48c453)) + q(0x14, C(_0x582f84));
  _0x4edb75("LWPOLYLINE", "BOARD_OUTLINE", "AcDbPolyline", _0x12de23);
  let _0x1bb3b0 = _0xaeb22d(_0x28959b),
    _0x3a87a0 = _0x28959b["version"] === 0x2,
    _0x74eac1 = _0x28959b["holeShape"] === "slot";
  for (let {
    center: [_0x2fae79, _0x4beca7],
    diameter: _0x1a88fb,
    shape: _0x4d0d95,
    slotLength: _0x212882,
  } of _0x1bb3b0)
    if (_0x4d0d95 === "slot") {
      let _0x6b57ca = _0x1a88fb / 0x2,
        _0x244dde = (_0x212882 - _0x1a88fb) / 0x2,
        _0x418bcc =
          "90\x0a4\x0a70\x0a1\x0a" +
          q(0xa, C(_0x2fae79 + _0x6b57ca)) +
          q(0x14, C(_0x4beca7 + _0x244dde)) +
          q(0x2a, 0x1) +
          q(0xa, C(_0x2fae79 - _0x6b57ca)) +
          q(0x14, C(_0x4beca7 + _0x244dde)) +
          q(0xa, C(_0x2fae79 - _0x6b57ca)) +
          q(0x14, C(_0x4beca7 - _0x244dde)) +
          q(0x2a, 0x1) +
          q(0xa, C(_0x2fae79 + _0x6b57ca)) +
          q(0x14, C(_0x4beca7 - _0x244dde));
      _0x4edb75("LWPOLYLINE", _0x22ae9e, "AcDbPolyline", _0x418bcc);
    } else
      _0x4edb75(
        "CIRCLE",
        _0x22ae9e,
        "AcDbCircle",
        q(0xa, C(_0x2fae79)) + q(0x14, C(_0x4beca7)) + q(0x1e, 0x0) + q(0x28, C(_0x1a88fb / 0x2)),
      );
  let _0x1664a7 =
    "PEGBOARD\x20" +
    C(_0x28959b["width"]) +
    "x" +
    C(_0x28959b["height"]) +
    "x" +
    C(_0x28959b["thickness"]) +
    "\x20mm;\x20" +
    (_0x28959b["holeMode"] === "through" ? "THROUGH" : "BLIND") +
    "\x20" +
    (_0x74eac1
      ? "SLOT\x20" + C(_0x28959b["holeDiameter"]) + "x" + C(_0x28959b["slotLength"])
      : "DIA\x20" +
        C(_0x28959b["holeDiameter"]) +
        (_0x3a87a0 ? "\x20/\x20" + C(_0x28959b["smallHoleDiameter"]) : "")) +
    "\x20DEPTH\x20" +
    C(_0x28959b["holeDepth"]) +
    ";\x20COUNT\x20" +
    _0x1bb3b0["length"] +
    ";\x20MATERIAL\x20" +
    _0x28959b["material"]["toUpperCase"]() +
    ";\x20ORIGIN\x20LOWER_LEFT;\x20ENTRY\x20+Z;\x20CUT\x20-Z;\x20" +
    (_0x3a87a0 ? "GRID\x20" : "") +
    "PITCH\x20" +
    C(_0x28959b["pitchX"]) +
    "x" +
    C(_0x28959b["pitchY"]) +
    (_0x3a87a0
      ? ";\x20LARGE\x20HOLE\x20PITCH\x20" +
        C(0x2 * _0x28959b["pitchX"]) +
        "x" +
        C(0x2 * _0x28959b["pitchY"])
      : "");
  return (
    _0x4edb75(
      "TEXT",
      "NOTES",
      "AcDbText",
      q(0xa, 0x0) +
        q(0x14, C(-Math["max"](0xc, _0x28959b["height"] * 0.06))) +
        q(0x1e, 0x0) +
        q(0x28, C(Math["max"](0x5, Math["min"](0xc, _0x28959b["height"] * 0.03)))) +
        q(0x1, _0x1664a7),
    ),
    _0x1ea3d8["push"]("0\x0aENDSEC\x0a0\x0aEOF\x0a"),
    _0x1ea3d8["join"]("")
  );
}
function yo(_0x581c19) {
  let _0x49ecd2 = _0x48fa27(_0x581c19["pegboard"]),
    _0x3e03af = go(_0x581c19["name"] || "洞洞板"),
    _0x22f590 = _0xaeb22d(_0x49ecd2),
    _0x47a128 = _0x49ecd2["version"] === 0x2,
    _0x11a3bd = _0x49ecd2["holeShape"] === "slot",
    _0xdf103a = _0x22f590["map"](
      (
        {
          center: [_0x35eff9, _0x111aa2],
          diameter: _0x542e73,
          shape: _0x1b6b26,
          slotLength: _0x5846e8,
        },
        _0xf62f92,
      ) =>
        "<tr><td>" +
        (_0xf62f92 + 0x1) +
        "</td><td>" +
        C(_0x35eff9) +
        "</td><td>" +
        C(_0x111aa2) +
        "</td><td>" +
        (_0x1b6b26 === "slot" ? C(_0x542e73) + "×" + C(_0x5846e8) : C(_0x542e73)) +
        "</td><td>" +
        (_0x49ecd2["holeMode"] === "through" ? "通孔" : "盲孔") +
        (_0x1b6b26 === "slot" ? "（跑道槽）" : "") +
        "</td><td>" +
        C(_0x49ecd2["holeDepth"]) +
        "</td></tr>",
    ),
    _0x1b1e71 = [];
  for (let _0x269a5d = 0x0; _0x269a5d < _0xdf103a["length"]; _0x269a5d += 0x16)
    _0x1b1e71["push"](
      "<section\x20class=\x22sheet\x20hole-page\x22><h2>" +
        _0x3e03af +
        "\x20·\x20孔位表</h2><p>第\x20" +
        (Math["floor"](_0x269a5d / 0x16) + 0x2) +
        "\x20/\x20" +
        (Math["ceil"](_0xdf103a["length"] / 0x16) + 0x1) +
        "\x20页\x20·\x20" +
        _0x49ecd2["width"] +
        "\x20×\x20" +
        _0x49ecd2["height"] +
        "\x20×\x20" +
        _0x49ecd2["thickness"] +
        "\x20mm\x20·\x20全部坐标为板件局部坐标，左下角为\x20(0,\x200)，入口在\x20+Z\x20正面，沿\x20−Z\x20加工；单位\x20mm。</p><table><thead><tr><th>孔号</th><th>X\x20中心</th><th>Y\x20中心</th><th>孔径\x20/\x20槽尺寸</th><th>孔型</th><th>深度</th></tr></thead><tbody>" +
        _0xdf103a["slice"](_0x269a5d, _0x269a5d + 0x16)["join"]("") +
        "</tbody></table></section>",
    );
  let _0x2f51f0 = _0x22f590["map"](
      ({
        center: [_0x452ee9, _0x25d83c],
        diameter: _0x1a3aca,
        shape: _0x46bcc5,
        slotLength: _0x35942a,
      }) =>
        _0x46bcc5 === "slot"
          ? "<rect\x20x=\x22" +
            C(_0x452ee9 - _0x1a3aca / 0x2) +
            "\x22\x20y=\x22" +
            C(_0x49ecd2["height"] - _0x25d83c - _0x35942a / 0x2) +
            "\x22\x20width=\x22" +
            C(_0x1a3aca) +
            "\x22\x20height=\x22" +
            C(_0x35942a) +
            "\x22\x20rx=\x22" +
            C(_0x1a3aca / 0x2) +
            "\x22\x20ry=\x22" +
            C(_0x1a3aca / 0x2) +
            "\x22/>"
          : "<circle\x20cx=\x22" +
            C(_0x452ee9) +
            "\x22\x20cy=\x22" +
            C(_0x49ecd2["height"] - _0x25d83c) +
            "\x22\x20r=\x22" +
            C(_0x1a3aca / 0x2) +
            "\x22/>",
    )["join"](""),
    _0x203690 = Math["min"](0x1, 0x2bc / _0x49ecd2["width"], 0x1c2 / _0x49ecd2["height"]),
    _0xaba521 = Math["max"](0x104, _0x49ecd2["width"] * _0x203690),
    _0x3d9602 = Math["max"](0xb4, _0x49ecd2["height"] * _0x203690),
    [_0x3b4b01, _0x16eecc] = _0x22f590[0x0]["center"],
    [_0x4a4a6a, _0x43a62c] = _0x22f590["at"](-0x1)["center"],
    _0x35ded3 = _0x47a128
      ? _0x22f590["filter"]((_0x4e8004) => _0x4e8004["diameter"] === _0x49ecd2["holeDiameter"])[
          "length"
        ]
      : _0x22f590["length"],
    _0x21080b = _0x11a3bd
      ? "宜家跑道槽\x20" +
        C(_0x49ecd2["holeDiameter"]) +
        "\x20×\x20" +
        C(_0x49ecd2["slotLength"]) +
        "\x20mm"
      : _0x47a128
        ? "Ø" +
          C(_0x49ecd2["holeDiameter"]) +
          "\x20×\x20" +
          _0x35ded3 +
          "\x20孔、Ø" +
          C(_0x49ecd2["smallHoleDiameter"]) +
          "\x20×\x20" +
          (_0x22f590["length"] - _0x35ded3) +
          "\x20孔"
        : "Ø" + C(_0x49ecd2["holeDiameter"]),
    _0x418a18 =
      "<p>X\x20/\x20Y\x20" +
      (_0x47a128 ? "阵列网格距" : "孔中心距") +
      "：" +
      C(_0x49ecd2["pitchX"]) +
      "\x20/\x20" +
      C(_0x49ecd2["pitchY"]) +
      "\x20mm</p>" +
      (_0x47a128
        ? "<p>X\x20/\x20Y\x20大孔中心距：" +
          C(0x2 * _0x49ecd2["pitchX"]) +
          "\x20/\x20" +
          C(0x2 * _0x49ecd2["pitchY"]) +
          "\x20mm</p>"
        : "");
  return (
    "<!doctype\x20html><html\x20lang=\x22zh-CN\x22><head><meta\x20charset=\x22utf-8\x22><title>" +
    _0x3e03af +
    "\x20加工图</title><style>@page{size:A4\x20landscape;margin:11mm}*{box-sizing:border-box}body{font:12px/1.45\x20Arial,\x27Microsoft\x20YaHei\x27,sans-serif;color:#162c3a;margin:0}.sheet{break-after:page}.sheet:last-child{break-after:auto}h1{font-size:19px;margin:0\x200\x208px}h2{font-size:15px;margin:0\x200\x208px}p{margin:4px\x200\x208px}.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px\x200\x2012px}.meta\x20div{border:1px\x20solid\x20#aec0ca;padding:6px}.meta\x20strong{display:block;color:#476477;font-size:10px}.drawing{display:flex;gap:18px;align-items:flex-start}.drawing\x20svg{max-width:100%;height:auto;border:1px\x20solid\x20#9eb4c1;background:#f7fafb}.notes{width:200px;flex:none}.notes\x20p{padding:6px;border-left:3px\x20solid\x20#2e6b95;background:#eef5f8}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px\x20solid\x20#bac9d1;padding:3px\x205px;text-align:right}th:first-child,td:first-child{text-align:center}thead{background:#e9f1f5}tr{break-inside:avoid}</style></head><body><section\x20class=\x22sheet\x22><h1>" +
    _0x3e03af +
    "\x20·\x20洞洞板加工图</h1><p>第\x201\x20/\x20" +
    (_0x1b1e71["length"] + 0x1) +
    "\x20页</p><div\x20class=\x22meta\x22><div><strong>外包尺寸\x20W\x20×\x20H\x20×\x20T</strong>" +
    C(_0x49ecd2["width"]) +
    "\x20×\x20" +
    C(_0x49ecd2["height"]) +
    "\x20×\x20" +
    C(_0x49ecd2["thickness"]) +
    "\x20mm</div><div><strong>材料</strong>" +
    go(_0x56106f(_0x49ecd2["material"])) +
    "</div><div><strong>孔阵</strong>" +
    _0x49ecd2["countX"] +
    "\x20×\x20" +
    _0x49ecd2["countY"] +
    "\x20=\x20" +
    _0x22f590["length"] +
    "\x20孔</div><div><strong>孔径\x20/\x20孔深</strong>" +
    _0x21080b +
    "\x20/\x20" +
    C(_0x49ecd2["holeDepth"]) +
    "\x20mm\x20·\x20" +
    (_0x49ecd2["holeMode"] === "through" ? "通孔" : "盲孔") +
    "</div></div><div\x20class=\x22drawing\x22><svg\x20width=\x22" +
    (_0xaba521 + 0x24) +
    "\x22\x20height=\x22" +
    (_0x3d9602 + 0x24) +
    "\x22\x20viewBox=\x22-18\x20-18\x20" +
    C(_0x49ecd2["width"] + 0x24) +
    "\x20" +
    C(_0x49ecd2["height"] + 0x24) +
    "\x22\x20preserveAspectRatio=\x22xMidYMid\x20meet\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22><rect\x20x=\x220\x22\x20y=\x220\x22\x20width=\x22" +
    C(_0x49ecd2["width"]) +
    "\x22\x20height=\x22" +
    C(_0x49ecd2["height"]) +
    "\x22\x20fill=\x22#f0f5f7\x22\x20stroke=\x22#142f40\x22\x20stroke-width=\x221\x22/><g\x20fill=\x22#fff\x22\x20stroke=\x22#1d5e89\x22\x20stroke-width=\x22.6\x22>" +
    _0x2f51f0 +
    "</g><g\x20fill=\x22none\x22\x20stroke=\x22#e0851b\x22\x20stroke-width=\x22.6\x22\x20stroke-dasharray=\x223\x202\x22>" +
    (_0x49ecd2["countX"] > 0x1
      ? "<line\x20x1=\x22" +
        C(_0x3b4b01) +
        "\x22\x20y1=\x22" +
        C(_0x49ecd2["height"] - _0x16eecc) +
        "\x22\x20x2=\x22" +
        C(_0x3b4b01 + _0x49ecd2["pitchX"]) +
        "\x22\x20y2=\x22" +
        C(_0x49ecd2["height"] - _0x16eecc) +
        "\x22/>"
      : "") +
    (_0x49ecd2["countY"] > 0x1
      ? "<line\x20x1=\x22" +
        C(_0x3b4b01) +
        "\x22\x20y1=\x22" +
        C(_0x49ecd2["height"] - _0x16eecc) +
        "\x22\x20x2=\x22" +
        C(_0x3b4b01) +
        "\x22\x20y2=\x22" +
        C(_0x49ecd2["height"] - _0x16eecc - _0x49ecd2["pitchY"]) +
        "\x22/>"
      : "") +
    "</g></svg><div\x20class=\x22notes\x22><p>局部坐标原点：板件左下角。孔从\x20+Z\x20正面往\x20−Z\x20加工。</p>" +
    _0x418a18 +
    "<p>X\x20/\x20Y\x20首孔中心边距：" +
    C(_0x3b4b01) +
    "\x20/\x20" +
    C(_0x16eecc) +
    "\x20mm</p><p>X\x20/\x20Y\x20末孔中心边距：" +
    C(_0x49ecd2["width"] - _0x4a4a6a) +
    "\x20/\x20" +
    C(_0x49ecd2["height"] - _0x43a62c) +
    "\x20mm</p><p>孔型：" +
    (_0x49ecd2["holeMode"] === "through"
      ? "通孔，贯穿\x20" + C(_0x49ecd2["thickness"]) + "\x20mm"
      : "盲孔，孔底保留\x20" + C(_0x49ecd2["thickness"] - _0x49ecd2["holeDepth"]) + "\x20mm") +
    "</p></div></div></section>" +
    _0x1b1e71["join"]("") +
    "</body></html>"
  );
}
var Vo = Object["freeze"]([
    {
      id: "wood-32",
      title: "32mm\x20家具圆孔",
      desc: "Ø6\x20·\x2032×32",
      holeShape: "circle",
      holeDiameter: 0x6,
      pitchX: 0x20,
      pitchY: 0x20,
      edgeMargin: 0x10,
    },
    {
      id: "std-25",
      title: "25mm\x20通用圆孔",
      desc: "Ø6\x20·\x2025×25",
      holeShape: "circle",
      holeDiameter: 0x6,
      pitchX: 0x19,
      pitchY: 0x19,
      edgeMargin: 0xf,
    },
    {
      id: "ikea-skadis",
      title: "宜家跑道孔",
      desc: "5×15\x20·\x2040×20",
      holeShape: "slot",
      staggered: !0x0,
      holeDiameter: 0x5,
      slotLength: 0xf,
      pitchX: 0x28,
      pitchY: 0x14,
      edgeMargin: 0xf,
    },
    {
      id: "heavy-38",
      title: "38mm\x20工具墙",
      desc: "Ø8\x20·\x2038×38",
      holeShape: "circle",
      holeDiameter: 0x8,
      pitchX: 0x26,
      pitchY: 0x26,
      edgeMargin: 0x12,
    },
  ]),
  xo = {
    standardId: "wood-32",
    material: "wood",
    holeShape: "circle",
    width: 0x258,
    height: 0x190,
    thickness: 0xc,
    holeDiameter: 0x6,
    slotLength: 0xf,
    countX: 0x10,
    countY: 0xa,
    edgeMargin: 0xf,
    pitchX: 0x20,
    pitchY: 0x20,
    offsetX: 0x0,
    offsetY: 0x0,
    excludeCols: "",
    excludeRows: "",
    autoCenter: !0x0,
    holeMode: "through",
    holeDepth: 0x6,
  },
  wo = "pegboard-dialog-v4",
  O = _0x4d79e3;
function pe(_0x36dec4, _0x2f9aa0, _0x43575f, _0x75a7c0) {
  let _0x11f50e = Math["max"](0x0, _0x36dec4 - 0x2 * _0x2f9aa0 - _0x75a7c0);
  return Math["max"](0x1, Math["floor"](_0x11f50e / Math["max"](0x1, _0x43575f)) + 0x1);
}
async function vo(
  _0x4f4b7c,
  _0x546d0c,
  _0x46c104,
  { fixedBoard: _0x435278 = !0x1, resolveTarget: _0x439263 = null } = {},
) {
  let _0x5cc49d = _0x4f4b7c["viewport"]?.["app"]?.["doc"],
    _0x60a6af = _0x165326(_0x5cc49d, wo) || {};
  return new Promise((_0x10f3d4) => {
    let _0x539f23 = _0x439263 ? _0x439263() : null,
      _0x3ff94f = _0x539f23 ? !!_0x539f23["fixedBoard"] : _0x435278,
      _0x5d47f1 = _0x539f23 ? _0x539f23["initial"] : _0x546d0c,
      _0x35cffc = _0x539f23?.["entity"]?.["id"] || null,
      _0x3260e0 = { ...xo, ..._0x60a6af, ...(_0x5d47f1 || {}) },
      _0x492e5f = ["metal", "wood", "acrylic"]["includes"](_0x3260e0["material"])
        ? _0x3260e0["material"]
        : "wood",
      _0x4c372a = _0x3260e0["holeShape"] === "slot" ? "slot" : "circle",
      _0x2998ed = _0x3260e0["autoCenter"] !== !0x1,
      _0x51a068 = _0x3260e0["holeMode"] === "blind" ? _0x3260e0["holeDepth"] : xo["holeDepth"],
      _0x487086 = !0x1,
      _0x19cec0 = !0x1,
      _0x36b657 = new AbortController(),
      _0x3da1db = _0x2b44d5("div", {
        class: "yj-dialog-fill",
        style:
          "display:flex;flex-direction:column;gap:10px;width:100%;box-sizing:border-box;font-family:var(--yj-font-sans,sans-serif);",
      }),
      _0x1f3d2a = _0x2b44d5("div", {
        style:
          "padding:7px\x2010px;border-radius:8px;background:var(--yj-accent-soft,#eff6ff);border:1px\x20solid\x20#bfdbfe;color:#1e40af;font-size:12px;",
        text: "已选中画布板件，将在原位开通孔；板件外形、厚度、材质、编号与配件保持原样。",
      });
    _0x1f3d2a["hidden"] = !_0x3ff94f;
    let _0x3d09e4 = _0x2b44d5("div", {
        class: "yj-fill-grid",
        style:
          "display:grid;grid-template-columns:minmax(0,1.08fr)\x20minmax(0,1fr);gap:14px;align-items:stretch;width:100%;box-sizing:border-box;",
      }),
      _0x4f80df = _0x2b44d5("div", {
        class: "yj-fill-col",
        style: "display:flex;flex-direction:column;gap:8px;min-width:0;",
      }),
      _0x19ecbd = _0x2b44d5("div", {
        class: "yj-fill-stage",
        style:
          "border:1px\x20solid\x20var(--yj-border,#cbd5e1);border-radius:10px;background:#ffffff;padding:12px;display:flex;align-items:center;justify-content:center;min-height:320px;box-sizing:border-box;",
      }),
      _0x58a44 = document["createElementNS"]("http://www.w3.org/2000/svg", "svg");
    (_0x58a44["setAttribute"]("class", "pegboard-preview"),
      _0x58a44["setAttribute"]("role", "img"),
      _0x58a44["setAttribute"]("aria-label", "实时孔阵\x20CAD\x20预览"),
      (_0x58a44["style"]["cssText"] = "width:100%;height:100%;display:block;"),
      _0x19ecbd["append"](_0x58a44));
    let _0x2af89c = _0x2b44d5("div", {
        style:
          "padding:8px\x2010px;border-radius:8px;background:var(--yj-bg-subtle,#f8fafc);border:1px\x20solid\x20var(--yj-border,#e2e8f0);font-size:12px;font-variant-numeric:tabular-nums;color:var(--yj-text-muted,#334155);line-height:1.5;flex-shrink:0;",
      }),
      _0x1c2bf9 = _0x2b44d5("p", {
        class: "pegboard-status",
        style: "margin:0;font-size:12px;color:var(--yj-text-muted,#64748b);flex-shrink:0;",
      });
    _0x4f80df["append"](_0x19ecbd, _0x2af89c, _0x1c2bf9);
    let _0x3ce6df = _0x2b44d5("div", {
        class: "yj-fill-col",
        style:
          "display:flex;flex-direction:column;gap:10px;min-width:0;overflow-y:auto;overflow-x:hidden;padding-right:4px;box-sizing:border-box;",
      }),
      _0x110194 = (_0x349171, _0x190d94, _0x12b198 = "") => {
        let _0x17c422 = _0x2b44d5("div", {
          style: "display:flex;align-items:center;justify-content:space-between;gap:8px;",
        });
        (_0x17c422["append"](
          _0x2b44d5(
            "div",
            {
              style:
                "font-size:12px;font-weight:600;color:var(--yj-text,#0f172a);display:flex;align-items:center;gap:6px;",
            },
            _0x2b44d5("span", {
              style:
                "width:3px;height:12px;border-radius:2px;background:var(--yj-accent,#1d6ce0);display:inline-block;",
            }),
            _0x2b44d5("span", { text: _0x349171 }),
          ),
        ),
          _0x12b198 &&
            _0x17c422["append"](
              _0x2b44d5("span", {
                style:
                  "font-size:11px;padding:2px\x207px;border-radius:999px;background:var(--yj-accent-soft,#eff6ff);color:var(--yj-accent,#1d6ce0);font-weight:600;",
                text: _0x12b198,
              }),
            ));
        let _0x2b7c72 = _0x2b44d5("div", {
          style:
            "display:flex;flex-direction:column;gap:8px;padding:10px\x2012px;border:1px\x20solid\x20var(--yj-border,#e2e8f0);border-radius:10px;background:var(--yj-bg-surface,#fff);box-sizing:border-box;",
        });
        return (
          _0x2b7c72["append"](
            _0x17c422,
            ...(Array["isArray"](_0x190d94) ? _0x190d94 : [_0x190d94]),
          ),
          _0x2b7c72
        );
      },
      _0x55c366 = (_0xce175e, _0x20ae7f, _0x199550 = "") => {
        let _0x573402 = _0x2b44d5("div", {
          style:
            "display:flex;align-items:center;border:1px\x20solid\x20var(--yj-border,#cbd5e1);border-radius:7px;background:var(--yj-bg-subtle,#f8fafc);overflow:hidden;",
        });
        return (
          (_0x20ae7f["style"]["cssText"] =
            "flex:1;min-width:0;border:none;background:transparent;padding:6px\x208px;font-size:12px;font-variant-numeric:tabular-nums;outline:none;"),
          _0x573402["append"](_0x20ae7f),
          _0x199550 &&
            _0x573402["append"](
              _0x2b44d5("span", {
                style:
                  "padding:0\x208px\x200\x202px;font-size:11px;color:var(--yj-text-muted,#64748b);flex-shrink:0;",
                text: _0x199550,
              }),
            ),
          _0x2b44d5(
            "label",
            {
              style:
                "display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--yj-text-muted,#475569);min-width:0;",
            },
            _0x2b44d5("span", { text: _0xce175e }),
            _0x573402,
          )
        );
      },
      _0x471e12 = (_0x38fb60, _0x1e078a, _0x44981f = "0.5") =>
        _0x2b44d5("input", {
          type: "number",
          step: _0x44981f,
          value: O(_0x1e078a),
          "data-pegboard-field": _0x38fb60,
        }),
      _0x293dda = (_0xe56dd8, _0x197764, _0x8eb90a) =>
        _0x2b44d5("input", {
          type: "text",
          value: Array["isArray"](_0x197764) ? _0x197764["join"](",") : String(_0x197764 || ""),
          placeholder: _0x8eb90a,
          "data-pegboard-field": _0xe56dd8,
        }),
      _0x3c8481 = {
        width: _0x471e12("width", _0x3260e0["width"]),
        height: _0x471e12("height", _0x3260e0["height"]),
        thickness: _0x471e12("thickness", _0x3260e0["thickness"]),
        holeDiameter: _0x471e12("holeDiameter", _0x3260e0["holeDiameter"]),
        slotLength: _0x471e12("slotLength", _0x3260e0["slotLength"] ?? 0xf),
        countX: _0x471e12(
          "countX",
          _0x3260e0["countX"] ??
            pe(
              _0x3260e0["width"],
              _0x3260e0["edgeMargin"] ?? 0xf,
              _0x3260e0["pitchX"] ?? 0x20,
              _0x3260e0["holeDiameter"] ?? 0x6,
            ),
          "1",
        ),
        countY: _0x471e12(
          "countY",
          _0x3260e0["countY"] ??
            pe(
              _0x3260e0["height"],
              _0x3260e0["edgeMargin"] ?? 0xf,
              _0x3260e0["pitchY"] ?? 0x20,
              _0x3260e0["holeDiameter"] ?? 0x6,
            ),
          "1",
        ),
        edgeMargin: _0x471e12("edgeMargin", _0x3260e0["edgeMargin"] ?? 0xf, "1"),
        pitchX: _0x471e12("pitchX", _0x3260e0["pitchX"] ?? 0x20, "1"),
        pitchY: _0x471e12("pitchY", _0x3260e0["pitchY"] ?? 0x20, "1"),
        offsetX: _0x471e12("offsetX", _0x3260e0["offsetX"] ?? 0x0, "1"),
        offsetY: _0x471e12("offsetY", _0x3260e0["offsetY"] ?? 0x0, "1"),
        excludeCols: _0x293dda("excludeCols", _0x3260e0["excludeCols"], "例如\x202,4"),
        excludeRows: _0x293dda("excludeRows", _0x3260e0["excludeRows"], "例如\x201,3"),
        holeDepth: _0x471e12("holeDepth", _0x3260e0["holeDepth"] ?? 0x6),
      },
      _0x2216da = _0x2b44d5("div", {
        style: "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;",
      }),
      _0x4398bc = new Map();
    for (let [_0x1e5395, _0xb6f080] of [
      ["wood", "海洋板木质"],
      ["metal", "金属洞洞板"],
      ["acrylic", "亚克力透明"],
    ]) {
      let _0x494c07 = _0x2b44d5("button", {
        type: "button",
        text: _0xb6f080,
        "data-pegboard-card": _0x1e5395,
        style:
          "padding:6px\x204px;font-size:12px;border-radius:7px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);background:var(--yj-bg-surface,#fff);cursor:pointer;",
      });
      ((_0x494c07["onclick"] = () => {
        ((_0x492e5f = _0x1e5395),
          _0x3ff94f ||
            (_0x1e5395 === "metal"
              ? (_0x3c8481["thickness"]["value"] = "2")
              : _0x1e5395 === "acrylic"
                ? (_0x3c8481["thickness"]["value"] = "5")
                : Number(_0x3c8481["thickness"]["value"]) <= 0x5 &&
                  (_0x3c8481["thickness"]["value"] = "12")),
          _0x46b519());
      }),
        _0x4398bc["set"](_0x1e5395, _0x494c07),
        _0x2216da["append"](_0x494c07));
    }
    let _0x2b7fa7 = _0x2b44d5("div", {
      style: "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;",
    });
    for (let _0x2b84c9 of Vo)
      _0x2b7fa7["append"](
        _0x2b44d5(
          "button",
          {
            type: "button",
            style:
              "display:flex;align-items:center;justify-content:space-between;gap:4px;padding:6px\x208px;border-radius:7px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);background:var(--yj-bg-subtle,#f8fafc);cursor:pointer;font-size:11.5px;",
            onclick: () => {
              ((_0x4c372a = _0x2b84c9["holeShape"]),
                (_0x3c8481["holeDiameter"]["value"] = O(_0x2b84c9["holeDiameter"])),
                _0x2b84c9["slotLength"] &&
                  (_0x3c8481["slotLength"]["value"] = O(_0x2b84c9["slotLength"])),
                (_0x3c8481["pitchX"]["value"] = O(_0x2b84c9["pitchX"])),
                (_0x3c8481["pitchY"]["value"] = O(_0x2b84c9["pitchY"])),
                (_0x3c8481["edgeMargin"]["value"] = O(_0x2b84c9["edgeMargin"])));
              let _0x37f591 = _0x3ff94f
                  ? Number(_0x5d47f1["width"])
                  : Number(_0x3c8481["width"]["value"]) || 0x258,
                _0x58673d = _0x3ff94f
                  ? Number(_0x5d47f1["height"])
                  : Number(_0x3c8481["height"]["value"]) || 0x190;
              ((_0x3c8481["countX"]["value"] = String(
                pe(
                  _0x37f591,
                  _0x2b84c9["edgeMargin"],
                  _0x2b84c9["pitchX"],
                  _0x2b84c9["holeDiameter"],
                ),
              )),
                (_0x3c8481["countY"]["value"] = String(
                  pe(
                    _0x58673d,
                    _0x2b84c9["edgeMargin"],
                    _0x2b84c9["pitchY"],
                    _0x2b84c9["slotLength"] || _0x2b84c9["holeDiameter"],
                  ),
                )),
                (_0x3c8481["offsetX"]["value"] = "0"),
                (_0x3c8481["offsetY"]["value"] = "0"),
                _0x46b519());
            },
          },
          _0x2b44d5("strong", { style: "color:var(--yj-text,#0f172a);", text: _0x2b84c9["title"] }),
          _0x2b44d5("span", {
            style: "font-size:10.5px;color:var(--yj-text-muted,#64748b);",
            text: _0x2b84c9["desc"],
          }),
        ),
      );
    let _0x2793a5 = _0x2b44d5("div", {
      style: "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;",
    });
    _0x2793a5["append"](
      _0x55c366("板宽\x20W", _0x3c8481["width"], "mm"),
      _0x55c366("板高\x20H", _0x3c8481["height"], "mm"),
      _0x55c366("板厚\x20T", _0x3c8481["thickness"], "mm"),
    );
    let _0x41805b = _0x2b44d5("div", {
        style:
          "display:grid;grid-template-columns:1fr\x201fr;gap:4px;padding:3px;border-radius:7px;background:var(--yj-bg-subtle,#f1f5f9);border:1px\x20solid\x20var(--yj-border,#dbe3ee);",
      }),
      _0x2c986e = _0x2b44d5("button", {
        type: "button",
        text: "圆孔阵列",
        style:
          "padding:5px;font-size:11.5px;font-weight:600;border-radius:5px;border:none;cursor:pointer;",
      }),
      _0x5eb770 = _0x2b44d5("button", {
        type: "button",
        text: "宜家跑道槽孔",
        style:
          "padding:5px;font-size:11.5px;font-weight:600;border-radius:5px;border:none;cursor:pointer;",
      });
    ((_0x2c986e["onclick"] = () => {
      ((_0x4c372a = "circle"), _0x46b519());
    }),
      (_0x5eb770["onclick"] = () => {
        ((_0x4c372a = "slot"), _0x46b519());
      }),
      _0x41805b["append"](_0x2c986e, _0x5eb770));
    let _0x16a816 = _0x2b44d5("div", {
        style: "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;",
      }),
      _0x137a68 = _0x55c366("孔径\x20/\x20槽宽", _0x3c8481["holeDiameter"], "mm"),
      _0x209261 = _0x55c366("跑道槽长", _0x3c8481["slotLength"], "mm"),
      _0x1a4d2c = _0x2b44d5(
        "select",
        {
          "data-pegboard-field": "holeMode",
          style:
            "width:100%;padding:6px\x208px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);border-radius:7px;font-size:12px;background:var(--yj-bg-subtle,#f8fafc);",
        },
        _0x2b44d5("option", { value: "through", text: "通孔贯穿" }),
        _0x2b44d5("option", { value: "blind", text: "盲孔" }),
      );
    _0x1a4d2c["value"] = _0x3ff94f ? "through" : _0x3260e0["holeMode"];
    let _0x20f4e3 = _0x55c366("盲孔深", _0x3c8481["holeDepth"], "mm");
    _0x16a816["append"](
      _0x137a68,
      _0x209261,
      _0x2b44d5(
        "label",
        {
          style:
            "display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--yj-text-muted,#475569);",
        },
        _0x2b44d5("span", { text: "孔型" }),
        _0x1a4d2c,
      ),
      _0x20f4e3,
    );
    let _0x233eb8 = _0x2b44d5("div", {
      style: "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;",
    });
    _0x233eb8["append"](
      _0x55c366("列数", _0x3c8481["countX"], "列"),
      _0x55c366("行数", _0x3c8481["countY"], "行"),
      _0x55c366("边缘净距", _0x3c8481["edgeMargin"], "mm"),
      _0x55c366("横向中心距", _0x3c8481["pitchX"], "mm"),
      _0x55c366("纵向中心距", _0x3c8481["pitchY"], "mm"),
      _0x55c366("整体左右移动（局部\x20X）", _0x3c8481["offsetX"], "mm"),
      _0x55c366("整体上下移动（局部\x20Y）", _0x3c8481["offsetY"], "mm"),
      _0x55c366("排除列（X-\x20到\x20X+）", _0x3c8481["excludeCols"], ""),
      _0x55c366("排除行（Y-\x20到\x20Y+）", _0x3c8481["excludeRows"], ""),
    );
    let _0x57eee6 = _0x2b44d5("button", {
        type: "button",
        text: "按当前孔距自动填满板面",
        style:
          "padding:5px\x208px;font-size:11.5px;border-radius:6px;border:1px\x20solid\x20var(--yj-border,#cbd5e1);background:var(--yj-bg-subtle,#f8fafc);color:var(--yj-accent,#1d6ce0);cursor:pointer;font-weight:500;",
        onclick: () => {
          let _0x262320 = _0x3ff94f
              ? Number(_0x5d47f1["width"])
              : Number(_0x3c8481["width"]["value"]) || 0x258,
            _0x5e5130 = _0x3ff94f
              ? Number(_0x5d47f1["height"])
              : Number(_0x3c8481["height"]["value"]) || 0x190,
            _0x5349d1 = Number(_0x3c8481["edgeMargin"]["value"]) || 0x0,
            _0x174d50 = Number(_0x3c8481["pitchX"]["value"]) || 0x20,
            _0x21634e = Number(_0x3c8481["pitchY"]["value"]) || 0x20,
            _0x1e0378 = Number(_0x3c8481["holeDiameter"]["value"]) || 0x6,
            _0x7ef995 =
              _0x4c372a === "slot" ? Number(_0x3c8481["slotLength"]["value"]) || 0xf : _0x1e0378;
          ((_0x3c8481["countX"]["value"] = String(pe(_0x262320, _0x5349d1, _0x174d50, _0x1e0378))),
            (_0x3c8481["countY"]["value"] = String(pe(_0x5e5130, _0x5349d1, _0x21634e, _0x7ef995))),
            _0x46b519());
        },
      }),
      _0x29662d = _0x2b44d5("input", {
        type: "checkbox",
        style: "width:16px;height:16px;accent-color:var(--yj-accent,#1d6ce0);cursor:pointer;",
      });
    ((_0x29662d["checked"] = _0x2998ed),
      (_0x29662d["onchange"] = () => {
        ((_0x2998ed = _0x29662d["checked"]), _0x46b519());
      }));
    let _0x2e09f9 = _0x2b44d5(
      "label",
      {
        style:
          "display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px\x2010px;border-radius:8px;background:var(--yj-accent-soft,#eff6ff);border:1px\x20solid\x20#bfdbfe;cursor:pointer;",
      },
      _0x2b44d5(
        "div",
        { style: "display:flex;flex-direction:column;gap:2px;" },
        _0x2b44d5("strong", { style: "font-size:12px;color:#1e3a8a;", text: "阵列自动居中" }),
        _0x2b44d5("small", {
          style: "font-size:11px;color:#475569;",
          text: "关闭后从左下角边缘净距起排，配合局部\x20X/Y\x20自由定位",
        }),
      ),
      _0x29662d,
    );
    (_0x3ce6df["append"](
      _0x110194("板材材质与尺寸", [_0x2216da, _0x2793a5, _0x41805b, _0x16a816]),
      _0x110194("行业标准一键填入（点击后仍可自由改行列数）", _0x2b7fa7),
      _0x110194("数量、间距与位置", [_0x233eb8, _0x57eee6, _0x2e09f9], "最多\x202500\x20个"),
    ),
      _0x3d09e4["append"](_0x4f80df, _0x3ce6df));
    let _0x9e421c = _0x2b44d5("button", {
        type: "button",
        "data-pegboard-clear": "",
        text: "清除洞洞",
        onclick: () => {
          let _0x48cee8 = _0x539f23?.["entity"];
          if (!(!_0x5cc49d || !_0x48cee8)) {
            if (_0x48cee8["locked"])
              return _0x4f4b7c["ui"]["message"]("板件已锁定，请先解锁", !0x0);
            (_0x5cc49d["transact"]("清除洞洞板孔阵", (_0x55c302) => {
              let _0x210d70 = _0x55c302["entities"]["find"](
                (_0x1065ad) => _0x1065ad["id"] === _0x48cee8["id"],
              );
              _0x210d70 &&
                (delete _0x210d70["pegboard"],
                Array["isArray"](_0x210d70["holes"]) &&
                  _0x210d70["holes"]["length"] &&
                  (_0x210d70["holes"] = []),
                Array["isArray"](_0x210d70["shaftMountHoles"]) &&
                  delete _0x210d70["shaftMountHoles"]);
            }),
              _0x4f4b7c["ui"]["message"]("已清除板件洞洞"),
              (_0x19cec0 = !0x0),
              _0x308d6a["close"](),
              _0x10f3d4(!0x0));
          }
        },
      }),
      _0x2eabd8 = _0x2b44d5("button", {
        type: "button",
        class: "primary",
        "data-pegboard-generate": "",
        text: _0x5d47f1 ? "更新洞洞板" : "生成并放置",
      });
    ((_0x9e421c["hidden"] = !(
      _0x3ff94f &&
      (_0x539f23?.["entity"]?.["pegboard"] || _0x539f23?.["entity"]?.["holes"]?.["length"])
    )),
      _0x3da1db["append"](
        _0x1f3d2a,
        _0x3d09e4,
        _0x2b44d5(
          "div",
          { class: "pegboard-actions\x20dialog-buttons", style: "flex-shrink:0;" },
          _0x9e421c,
          _0x2eabd8,
        ),
      ));
    let _0x308d6a = _0x4f4b7c["ui"]["dialog"](
        _0x5d47f1 ? "修改洞洞板" : "智能洞洞板设计",
        _0x3da1db,
        { width: 0x3ac },
      ),
      _0x32fcd2 = _0x308d6a["querySelector"]("header\x20>\x20span"),
      _0x319337 = () =>
        _0x48fa27({
          version: 0x4,
          gridMode: "explicit",
          material: _0x492e5f,
          holeShape: _0x4c372a,
          staggered: _0x4c372a === "slot",
          holeMode: _0x1a4d2c["value"],
          width: _0x3ff94f ? _0x5d47f1["width"] : _0x3bbd2a(_0x3c8481["width"]["value"]),
          height: _0x3ff94f ? _0x5d47f1["height"] : _0x3bbd2a(_0x3c8481["height"]["value"]),
          thickness: _0x3ff94f
            ? _0x5d47f1["thickness"]
            : _0x3bbd2a(_0x3c8481["thickness"]["value"]),
          holeDiameter: _0x3bbd2a(_0x3c8481["holeDiameter"]["value"]),
          ...(_0x4c372a === "slot"
            ? { slotLength: _0x3bbd2a(_0x3c8481["slotLength"]["value"]) }
            : {}),
          countX: Math["trunc"](Number(_0x3c8481["countX"]["value"])),
          countY: Math["trunc"](Number(_0x3c8481["countY"]["value"])),
          edgeMargin:
            Math["round"](Math["max"](0x0, Number(_0x3c8481["edgeMargin"]["value"]) || 0x0) * 0x2) /
            0x2,
          pitchX: _0x3bbd2a(_0x3c8481["pitchX"]["value"]),
          pitchY: _0x3bbd2a(_0x3c8481["pitchY"]["value"]),
          offsetX: Math["round"]((Number(_0x3c8481["offsetX"]["value"]) || 0x0) * 0x2) / 0x2,
          offsetY: Math["round"]((Number(_0x3c8481["offsetY"]["value"]) || 0x0) * 0x2) / 0x2,
          excludeCols: _0x3c8481["excludeCols"]["value"],
          excludeRows: _0x3c8481["excludeRows"]["value"],
          autoCenter: _0x2998ed,
          holeDepth: _0x3ff94f
            ? _0x5d47f1["thickness"]
            : _0x3bbd2a(_0x3c8481["holeDepth"]["value"]),
        }),
      _0x121cc6 = () => {
        _0x302d09(_0x5cc49d, wo, {
          material: _0x492e5f,
          holeShape: _0x4c372a,
          autoCenter: _0x2998ed,
          width: Number(_0x3c8481["width"]["value"]) || 0x258,
          height: Number(_0x3c8481["height"]["value"]) || 0x190,
          thickness: Number(_0x3c8481["thickness"]["value"]) || 0xc,
          holeDiameter: Number(_0x3c8481["holeDiameter"]["value"]) || 0x6,
          slotLength: Number(_0x3c8481["slotLength"]["value"]) || 0xf,
          countX: Math["trunc"](Number(_0x3c8481["countX"]["value"])) || 0xa,
          countY: Math["trunc"](Number(_0x3c8481["countY"]["value"])) || 0x6,
          edgeMargin: Number(_0x3c8481["edgeMargin"]["value"]) || 0x0,
          pitchX: Number(_0x3c8481["pitchX"]["value"]) || 0x20,
          pitchY: Number(_0x3c8481["pitchY"]["value"]) || 0x20,
          offsetX: Number(_0x3c8481["offsetX"]["value"]) || 0x0,
          offsetY: Number(_0x3c8481["offsetY"]["value"]) || 0x0,
          excludeCols: _0x3c8481["excludeCols"]["value"],
          excludeRows: _0x3c8481["excludeRows"]["value"],
          holeMode: _0x1a4d2c["value"],
          holeDepth: Number(_0x3c8481["holeDepth"]["value"]) || 0x6,
        });
      },
      _0x46b519 = () => {
        for (let [_0x4c1718, _0x32a6ba] of _0x4398bc["entries"]()) {
          let _0x35c2ec = _0x492e5f === _0x4c1718;
          ((_0x32a6ba["style"]["borderColor"] = _0x35c2ec
            ? "var(--yj-accent,#1d6ce0)"
            : "var(--yj-border,#cbd5e1)"),
            (_0x32a6ba["style"]["background"] = _0x35c2ec
              ? "var(--yj-accent-soft,#eff6ff)"
              : "var(--yj-bg-surface,#fff)"),
            (_0x32a6ba["style"]["color"] = _0x35c2ec
              ? "var(--yj-accent,#1d6ce0)"
              : "var(--yj-text,#1e293b)"),
            (_0x32a6ba["style"]["fontWeight"] = _0x35c2ec ? "600" : "400"),
            (_0x32a6ba["disabled"] = _0x487086 || _0x3ff94f));
        }
        ((_0x2c986e["style"]["background"] = _0x4c372a === "circle" ? "#ffffff" : "transparent"),
          (_0x2c986e["style"]["color"] =
            _0x4c372a === "circle" ? "var(--yj-accent,#1d6ce0)" : "var(--yj-text-muted,#475569)"),
          (_0x5eb770["style"]["background"] = _0x4c372a === "slot" ? "#ffffff" : "transparent"),
          (_0x5eb770["style"]["color"] =
            _0x4c372a === "slot" ? "var(--yj-accent,#1d6ce0)" : "var(--yj-text-muted,#475569)"),
          (_0x209261["style"]["display"] = _0x4c372a === "slot" ? "" : "none"),
          (_0x20f4e3["style"]["display"] = _0x1a4d2c["value"] === "blind" ? "" : "none"));
        for (let [_0x40e7b5, _0x5598d2] of Object["entries"](_0x3c8481))
          _0x5598d2["disabled"] =
            _0x487086 ||
            (_0x3ff94f && ["width", "height", "thickness", "holeDepth"]["includes"](_0x40e7b5));
        ((_0x1a4d2c["disabled"] = _0x487086 || _0x3ff94f),
          _0x1a4d2c["value"] === "through" &&
            (_0x3c8481["holeDepth"]["value"] = _0x3c8481["thickness"]["value"]));
        try {
          let _0x31a258 = _0x319337(),
            _0x4850c6 = _0xaeb22d(_0x31a258),
            [_0x408a62, _0x18bd91] = _0x4850c6[0x0]["center"],
            _0x263c2a = { wood: "#f3e6d3", metal: "#eef2f6", acrylic: "#e8f4fb" },
            _0x4c58dc = { wood: "#a67c52", metal: "#475569", acrylic: "#38bdf8" },
            _0x22c1c6 = _0x263c2a[_0x492e5f] || "#f8fafc",
            _0x331362 = _0x4c58dc[_0x492e5f] || "#475569";
          _0x2af89c["innerHTML"] =
            "<strong>实际生成\x20" +
            _0x4850c6["length"] +
            "\x20孔</strong>（" +
            _0x31a258["countX"] +
            "\x20列\x20×\x20" +
            _0x31a258["countY"] +
            "\x20行" +
            (_0x31a258["excludeCols"]["length"] || _0x31a258["excludeRows"]["length"]
              ? "\x20·\x20已排除指定行列"
              : "") +
            "）<br>中心距\x20X\x20" +
            O(_0x31a258["pitchX"]) +
            "\x20/\x20Y\x20" +
            O(_0x31a258["pitchY"]) +
            "\x20mm\x20·\x20边缘净距\x20≥\x20" +
            O(_0x31a258["edgeMargin"]) +
            "\x20mm\x20·\x20" +
            (_0x31a258["autoCenter"] ? "自动居中" : "左下偏移排布");
          let _0x402922 = _0x4850c6["map"](
              ({
                center: [_0x896716, _0x3cf6da],
                diameter: _0x540c68,
                shape: _0x4b1ae1,
                slotLength: _0xf6712f,
              }) =>
                _0x4b1ae1 === "slot"
                  ? "<rect\x20x=\x22" +
                    (_0x896716 - _0x540c68 / 0x2) +
                    "\x22\x20y=\x22" +
                    (_0x31a258["height"] - _0x3cf6da - _0xf6712f / 0x2) +
                    "\x22\x20width=\x22" +
                    _0x540c68 +
                    "\x22\x20height=\x22" +
                    _0xf6712f +
                    "\x22\x20rx=\x22" +
                    _0x540c68 / 0x2 +
                    "\x22\x20ry=\x22" +
                    _0x540c68 / 0x2 +
                    "\x22\x20fill=\x22#ffffff\x22\x20stroke=\x22#334155\x22\x20stroke-width=\x22" +
                    Math["max"](0.6, _0x31a258["width"] * 0.0014) +
                    "\x22/>"
                  : "<circle\x20cx=\x22" +
                    _0x896716 +
                    "\x22\x20cy=\x22" +
                    (_0x31a258["height"] - _0x3cf6da) +
                    "\x22\x20r=\x22" +
                    _0x540c68 / 0x2 +
                    "\x22\x20fill=\x22#ffffff\x22\x20stroke=\x22#334155\x22\x20stroke-width=\x22" +
                    Math["max"](0.6, _0x31a258["width"] * 0.0014) +
                    "\x22/>",
            )["join"](""),
            _0x29c241 = Math["max"](
              0x18,
              Math["max"](_0x31a258["width"], _0x31a258["height"]) * 0.08,
            ),
            _0xd55f3f = Math["max"](
              0xa,
              Math["max"](_0x31a258["width"], _0x31a258["height"]) * 0.03,
            ),
            _0x4dc450 =
              _0x31a258["countX"] > 0x1
                ? "<line\x20x1=\x22" +
                  _0x408a62 +
                  "\x22\x20y1=\x22" +
                  (_0x31a258["height"] - _0x18bd91) +
                  "\x22\x20x2=\x22" +
                  (_0x408a62 + _0x31a258["pitchX"]) +
                  "\x22\x20y2=\x22" +
                  (_0x31a258["height"] - _0x18bd91) +
                  "\x22\x20stroke=\x22#1d6ce0\x22\x20stroke-width=\x22" +
                  Math["max"](0x1, _0x31a258["width"] * 0.0025) +
                  "\x22\x20stroke-dasharray=\x22" +
                  _0xd55f3f * 0.35 +
                  "\x20" +
                  _0xd55f3f * 0.2 +
                  "\x22/>"
                : "";
          (_0x58a44["setAttribute"](
            "viewBox",
            -_0x29c241 +
              "\x20" +
              -_0x29c241 +
              "\x20" +
              (_0x31a258["width"] + _0x29c241 * 0x2) +
              "\x20" +
              (_0x31a258["height"] + _0x29c241 * 0x2),
          ),
            (_0x58a44["innerHTML"] =
              "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<rect\x20x=\x220\x22\x20y=\x220\x22\x20width=\x22" +
              _0x31a258["width"] +
              "\x22\x20height=\x22" +
              _0x31a258["height"] +
              "\x22\x20rx=\x222\x22\x20fill=\x22" +
              _0x22c1c6 +
              "\x22\x20stroke=\x22" +
              _0x331362 +
              "\x22\x20stroke-width=\x22" +
              Math["max"](1.2, _0x31a258["width"] * 0.0025) +
              "\x22/>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<g>" +
              _0x402922 +
              "</g>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20" +
              _0x4dc450 +
              "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<text\x20x=\x22" +
              _0x31a258["width"] / 0x2 +
              "\x22\x20y=\x22" +
              -_0x29c241 * 0.35 +
              "\x22\x20text-anchor=\x22middle\x22\x20fill=\x22#334155\x22\x20font-size=\x22" +
              _0xd55f3f +
              "\x22\x20font-weight=\x22600\x22>" +
              O(_0x31a258["width"]) +
              "\x20×\x20" +
              O(_0x31a258["height"]) +
              "\x20×\x20" +
              O(_0x31a258["thickness"]) +
              "\x20mm</text>\x0a\x20\x20\x20\x20\x20\x20\x20\x20"),
            (_0x1c2bf9["textContent"] =
              "预览已实时同步（当前工程内自动记住参数，新建工程恢复默认）。"),
            _0x1c2bf9["classList"]["remove"]("error"),
            (_0x2eabd8["disabled"] = _0x487086),
            _0x121cc6());
        } catch (_0x40f2b1) {
          ((_0x2af89c["textContent"] = "孔位超出范围或参数无效"),
            _0x58a44["replaceChildren"](),
            (_0x1c2bf9["textContent"] = _0x40f2b1["message"]),
            _0x1c2bf9["classList"]["add"]("error"),
            (_0x2eabd8["disabled"] = !0x0));
        }
      },
      _0x455ee6 = () => {
        if (!_0x439263 || _0x487086 || _0x19cec0) return;
        let _0x223a7a = _0x439263(),
          _0x428542 = _0x223a7a?.["entity"]?.["id"] || null;
        if (
          ((_0x539f23 = _0x223a7a),
          (_0x3ff94f = _0x223a7a ? !!_0x223a7a["fixedBoard"] : !0x1),
          (_0x5d47f1 = _0x223a7a ? _0x223a7a["initial"] : null),
          (_0x1f3d2a["hidden"] = !_0x3ff94f),
          (_0x9e421c["hidden"] = !(
            _0x3ff94f &&
            (_0x223a7a?.["entity"]?.["pegboard"] || _0x223a7a?.["entity"]?.["holes"]?.["length"])
          )),
          _0x32fcd2 && (_0x32fcd2["textContent"] = _0x223a7a ? "修改洞洞板" : "智能洞洞板设计"),
          (_0x2eabd8["textContent"] = _0x223a7a ? "更新洞洞板" : "生成并放置"),
          _0x223a7a && _0x428542 !== _0x35cffc)
        ) {
          let _0x424e61 = _0x223a7a["initial"] || {};
          (_0x424e61["width"] !== void 0x0 && (_0x3c8481["width"]["value"] = O(_0x424e61["width"])),
            _0x424e61["height"] !== void 0x0 &&
              (_0x3c8481["height"]["value"] = O(_0x424e61["height"])),
            _0x424e61["thickness"] !== void 0x0 &&
              (_0x3c8481["thickness"]["value"] = O(_0x424e61["thickness"])),
            _0x424e61["material"] && (_0x492e5f = _0x424e61["material"]),
            _0x424e61["holeShape"] &&
              (_0x4c372a = _0x424e61["holeShape"] === "slot" ? "slot" : "circle"),
            _0x424e61["countX"] !== void 0x0 &&
              (_0x3c8481["countX"]["value"] = String(_0x424e61["countX"])),
            _0x424e61["countY"] !== void 0x0 &&
              (_0x3c8481["countY"]["value"] = String(_0x424e61["countY"])),
            _0x424e61["pitchX"] !== void 0x0 &&
              (_0x3c8481["pitchX"]["value"] = O(_0x424e61["pitchX"])),
            _0x424e61["pitchY"] !== void 0x0 &&
              (_0x3c8481["pitchY"]["value"] = O(_0x424e61["pitchY"])),
            _0x424e61["edgeMargin"] !== void 0x0 &&
              (_0x3c8481["edgeMargin"]["value"] = O(_0x424e61["edgeMargin"])),
            _0x424e61["holeDiameter"] !== void 0x0 &&
              (_0x3c8481["holeDiameter"]["value"] = O(_0x424e61["holeDiameter"])),
            _0x424e61["slotLength"] !== void 0x0 &&
              (_0x3c8481["slotLength"]["value"] = O(_0x424e61["slotLength"])),
            _0x424e61["offsetX"] !== void 0x0 &&
              (_0x3c8481["offsetX"]["value"] = O(_0x424e61["offsetX"])),
            _0x424e61["offsetY"] !== void 0x0 &&
              (_0x3c8481["offsetY"]["value"] = O(_0x424e61["offsetY"])),
            _0x424e61["excludeCols"] !== void 0x0 &&
              (_0x3c8481["excludeCols"]["value"] = Array["isArray"](_0x424e61["excludeCols"])
                ? _0x424e61["excludeCols"]["join"](",")
                : String(_0x424e61["excludeCols"])),
            _0x424e61["excludeRows"] !== void 0x0 &&
              (_0x3c8481["excludeRows"]["value"] = Array["isArray"](_0x424e61["excludeRows"])
                ? _0x424e61["excludeRows"]["join"](",")
                : String(_0x424e61["excludeRows"])),
            _0x424e61["autoCenter"] !== void 0x0 &&
              ((_0x2998ed = !!_0x424e61["autoCenter"]), (_0x29662d["checked"] = _0x2998ed)),
            _0x223a7a["fixedBoard"]
              ? (_0x1a4d2c["value"] = "through")
              : _0x424e61["holeMode"] && (_0x1a4d2c["value"] = _0x424e61["holeMode"]));
        }
        ((_0x35cffc = _0x428542), _0x46b519());
      },
      _0x375cce = _0x439263 && _0x5cc49d?.["on"] ? _0x5cc49d["on"]("selection", _0x455ee6) : null,
      _0x406c85 = _0x439263 && _0x5cc49d?.["on"] ? _0x5cc49d["on"]("change", _0x455ee6) : null;
    _0x1a4d2c["onchange"] = () => {
      (_0x1a4d2c["value"] === "blind" && (_0x3c8481["holeDepth"]["value"] = _0x51a068),
        _0x46b519());
    };
    for (let [_0x3319a7, _0x2617cc] of Object["entries"](_0x3c8481))
      _0x2617cc["oninput"] = () => {
        (_0x3319a7 === "holeDepth" &&
          _0x1a4d2c["value"] === "blind" &&
          (_0x51a068 = _0x2617cc["value"]),
          _0x46b519());
      };
    ((_0x2eabd8["onclick"] = async () => {
      if (_0x487086) return;
      let _0x4b3296;
      try {
        _0x4b3296 = _0x319337();
      } catch (_0xec1070) {
        ((_0x1c2bf9["textContent"] = _0xec1070["message"]), _0x1c2bf9["classList"]["add"]("error"));
        return;
      }
      ((_0x487086 = !0x0),
        _0x46b519(),
        (_0x2eabd8["disabled"] = !0x0),
        (_0x1c2bf9["textContent"] = "正在生成真实洞洞板实体…"),
        _0x1c2bf9["classList"]["remove"]("error"),
        await new Promise(requestAnimationFrame));
      try {
        (await _0x46c104(_0x4b3296, _0x36b657["signal"], _0x539f23),
          _0x36b657["signal"]["aborted"] ||
            (_0x121cc6(), (_0x19cec0 = !0x0), _0x308d6a["close"](), _0x10f3d4(!0x0)));
      } catch (_0x5715ff) {
        _0x36b657["signal"]["aborted"] ||
          ((_0x487086 = !0x1),
          _0x46b519(),
          (_0x1c2bf9["textContent"] = _0x5715ff["message"]),
          _0x1c2bf9["classList"]["add"]("error"));
      }
    }),
      _0x308d6a["addEventListener"]("close", () => {
        (_0x375cce?.(), _0x406c85?.(), _0x36b657["abort"](), _0x19cec0 || _0x10f3d4(!0x1));
      }),
      _0x46b519());
  });
}
function Eo(_0x416fda, _0x3211b6) {
  return _0x3211b6["length"] < 0x2
    ? []
    : _0x416fda["filter"]((_0x44b5ea) => {
        let _0xb5ac92 =
          _0x44b5ea["edgeProfileIds"] || _0x44b5ea["profileIds"]["map"]((_0x351b61) => [_0x351b61]);
        return (
          _0x3211b6["every"]((_0x33736b) =>
            _0xb5ac92["some"]((_0x117192) => _0x117192["includes"](_0x33736b)),
          ) &&
          ((_0xb5ac92[0x0]["includes"](_0x3211b6[0x0]) &&
            _0xb5ac92[0x2]["includes"](_0x3211b6[0x1])) ||
            (_0xb5ac92[0x2]["includes"](_0x3211b6[0x0]) &&
              _0xb5ac92[0x0]["includes"](_0x3211b6[0x1])) ||
            (_0xb5ac92[0x1]["includes"](_0x3211b6[0x0]) &&
              _0xb5ac92[0x3]["includes"](_0x3211b6[0x1])) ||
            (_0xb5ac92[0x3]["includes"](_0x3211b6[0x0]) &&
              _0xb5ac92[0x1]["includes"](_0x3211b6[0x1])))
        );
      });
}
function Mo(_0x41287f, { controller: _0x3b6a07 }) {
  return {
    hint: "板材面：先点第一根边界梁，再点同层平行对边；有多个框时点侧边补充。Esc\x20退出。",
    up(_0x353f36, _0x4bb99b, _0x335410) {
      if (_0x335410 >= 0x8) return;
      let _0x4981ab = _0x41287f["input"]["pointer"],
        _0x4a63e4 = _0x41287f["viewport"]["hit"](_0x4981ab["x"], _0x4981ab["y"]),
        _0x23bf05 = _0x4a63e4?.["object"]?.["userData"]?.["entityId"],
        _0x1207a7 = _0x41287f["doc"]["state"]["entities"]["find"](
          (_0x8e96c9) => _0x8e96c9["id"] === _0x23bf05,
        ),
        _0x5b9bfc = _0x41287f["doc"]["state"]["definitions"][_0x1207a7?.["componentId"]];
      if (!_0x1207a7 || _0x1207a7["hidden"] || _0x5b9bfc?.["kind"] !== "profile")
        throw Error("请点击可见的真实框架型材");
      return _0x3b6a07["selectRail"](_0x23bf05);
    },
    move() {
      _0x3b6a07["hover"]?.(_0x41287f["input"]["pointer"]);
    },
    gestureAborted() {
      _0x3b6a07["clearHover"]?.();
    },
    cancel() {
      _0x3b6a07["clearHover"]?.();
    },
    suspend() {
      _0x3b6a07["clearHover"]?.();
    },
    deactivate() {
      _0x3b6a07["clearHover"]?.();
    },
  };
}
import * as _0x4419fc from "three";
var Ve = (_0x34cff8) => new _0x4419fc["Vector3"](..._0x34cff8);
function To(_0x1c6ca1, _0x336c83, _0x41e0cb = _0x336c83["warnings"]) {
  if (_0x41e0cb["length"]) return "；" + [...new Set(_0x41e0cb)]["join"]("；");
  if (_0x336c83["length"]) return "";
  if (_0x390666(_0x1c6ca1)) return "；板边直接入槽，无需连接件";
  let _0x519417 = Object["values"](_0x1c6ca1["boardSurface"]["pieceFasteners"]);
  return _0x519417["every"]((_0x3872b6) => !_0x3872b6["enabled"])
    ? "；自动配置未开启"
    : _0x519417["every"](
          (_0x5d9ab9) =>
            !_0x5d9ab9["enabled"] || _0x5d9ab9["counts"]["every"]((_0x24db9f) => _0x24db9f === 0x0),
        )
      ? "；已启用的边位套数均为\x200"
      : "";
}
function et(_0x17078d, _0x412eeb) {
  _0x17078d["viewport"]["clearPreview"]();
  let _0x1a27c2 = Ve(_0x412eeb["axes"]["u"]),
    _0x3a7389 = Ve(_0x412eeb["axes"]["v"]),
    _0x2a456d = Ve(_0x412eeb["axes"]["n"]),
    [_0x36af3c, _0x26bb3f, _0x18fc72, _0x29a9ed] = _0x412eeb["inner"],
    _0x3ee329 = [
      [_0x36af3c, _0x18fc72],
      [_0x26bb3f, _0x18fc72],
      [_0x26bb3f, _0x29a9ed],
      [_0x36af3c, _0x29a9ed],
    ]["map"](([_0x576b7a, _0x3fb77c]) =>
      _0x1a27c2["clone"]()
        ["multiplyScalar"](_0x576b7a)
        ["addScaledVector"](_0x3a7389, _0x3fb77c)
        ["addScaledVector"](_0x2a456d, _0x412eeb["plane"]),
    );
  for (let _0x3922b2 = 0x0; _0x3922b2 < 0x4; _0x3922b2++)
    _0x17078d["viewport"]["previewLine"](
      _0x3ee329[_0x3922b2],
      _0x3ee329[(_0x3922b2 + 0x1) % 0x4],
      0x168fc9,
      { preserve: !0x0, dashed: !0x0, append: !0x0 },
    );
}
function ko(_0x4a1a95) {
  if (_0x4a1a95["boardMode"]?.["active"]) {
    _0x4a1a95["boardMode"]["exit"]();
    return;
  }
  let _0xbfe0b1 =
      _0x4a1a95["doc"]["selection"]["size"] === 0x1
        ? _0x4a1a95["doc"]["state"]["entities"]["find"]((_0x57ed0) =>
            _0x4a1a95["doc"]["selection"]["has"](_0x57ed0["id"]),
          )
        : null,
    _0x3a9a5a = _0xbfe0b1?.["boardSurface"]
      ? _0xbfe0b1
      : _0xbfe0b1?.["boardSegment"]
        ? _0x4a1a95["doc"]["state"]["entities"]["find"](
            (_0x2b3e33) => _0x2b3e33["id"] === _0xbfe0b1["boardSegment"]["designId"],
          )
        : null;
  if (_0x3a9a5a?.["locked"] || _0x3a9a5a?.["hidden"])
    throw Error("请先解除板材面的锁定或隐藏，再修改参数");
  let _0x2fc7f4 = document["querySelector"]("#sidebar"),
    _0x57d912 = _0x2b44d5(
      "section",
      { class: "dock\x20board-surface-panel" },
      _0x2b44d5("h2", { text: "板材面\x20·\x20添加模式" }),
    ),
    _0x19e634 = _0x2b44d5("div", { class: "board-surface-body" });
  (_0x57d912["append"](_0x19e634),
    _0x2fc7f4["prepend"](_0x57d912),
    _0x2fc7f4["classList"]["add"]("board-mode-active"));
  let _0x3e6cd0 = _0x3a9a5a ? _0x5f3faa(_0xbfe0b1, _0x3a9a5a) : null,
    _0x2d5a59 = _0x3a9a5a ? _0x35ca9d(_0x4a1a95["doc"]["state"], _0x3a9a5a, _0xbfe0b1) : null,
    _0x7d4af6 = {
      active: !0x0,
      frame: _0x3a9a5a?.["boardSurface"]["frame"] || null,
      mode: _0x3a9a5a?.["boardSurface"]["mode"] || "slot",
      params: _0x3a9a5a
        ? _0x2d6684({ ..._0x3a9a5a["boardSurface"], autoFasteners: _0x2d5a59 })
        : null,
      materialId: _0x3a9a5a?.["materialId"] || "",
      existing: _0x3a9a5a,
      selectedPartKey: _0x3e6cd0,
      draftPieceFasteners: _0x3a9a5a?.["boardSurface"]["pieceFasteners"]
        ? structuredClone(_0x3a9a5a["boardSurface"]["pieceFasteners"])
        : null,
      editedPieceKeys: new Set(),
      preview: null,
      preparing: !0x1,
      committing: !0x1,
      token: 0x0,
      railIds: [],
      railState: _0x4a1a95["doc"]["state"],
      candidates: [],
      stepMessage: _0x3a9a5a ? "修改原板材面参数。" : "第\x201\x20步：点击第一根真实边界梁。",
      userModeChanged: !0x1,
      materialTouched: !0x1,
    },
    _0x416b0d = _0x3a9a5a ? Promise["resolve"](null) : _0x278b53("board-face"),
    _0x2c7892 = null,
    _0xa7f66f = () => {
      _0x7d4af6["active"] &&
        ((_0x7d4af6["active"] = !0x1),
        _0x7d4af6["token"]++,
        _0x418934(),
        _0x1ae29a(),
        (_0x4a1a95["viewport"]["boardPickRailIds"] = null),
        _0x4a1a95["viewport"]["highlight"]?.(),
        (_0x4a1a95["boardMode"] = null),
        _0x57d912["remove"](),
        _0x2fc7f4["classList"]["remove"]("board-mode-active"),
        _0x4a1a95["viewport"]["clearPreview"](),
        (_0x4a1a95["viewport"]["dimensions"]["boardPreview"] = null),
        _0x4a1a95["ui"]["hideSelectionRect"](),
        _0x4a1a95["input"]["activate"]("select"));
    };
  _0x7d4af6["exit"] = _0xa7f66f;
  let _0xc6f29f = (_0x2e96fe, _0x30f742 = !0x1) => {
      let _0x53c679 = _0x19e634["querySelector"](".board-surface-status");
      _0x53c679 &&
        ((_0x53c679["textContent"] = _0x2e96fe),
        _0x53c679["classList"]["toggle"]("error", _0x30f742));
    },
    _0x3ad957 = () => {
      (_0x7d4af6["token"]++,
        (_0x7d4af6["railIds"] = []),
        (_0x7d4af6["candidates"] = []),
        (_0x7d4af6["frameCandidates"] = null),
        (_0x7d4af6["railState"] = _0x4a1a95["doc"]["state"]),
        (_0x7d4af6["preview"] = null),
        (_0x4a1a95["viewport"]["boardPickRailIds"] = null),
        _0x4a1a95["viewport"]["highlight"]?.(),
        _0x4a1a95["viewport"]["clearPreview"](),
        (_0x4a1a95["viewport"]["dimensions"]["boardPreview"] = null));
    },
    _0x418934 = _0x4a1a95["doc"]["on"]("change", () => {
      _0x7d4af6["committing"] ||
        (_0x3ad957(),
        _0x3a9a5a ||
          ((_0x7d4af6["frame"] = null),
          (_0x7d4af6["preview"] = null),
          (_0x7d4af6["params"] = null),
          (_0x7d4af6["stepMessage"] = "工程已变化；请重新点击第一根边界梁。"),
          _0x383319()));
    }),
    _0x1ae29a = _0x4a1a95["doc"]["on"]("project-context", _0xa7f66f);
  ((_0x7d4af6["clearHover"] = () => {
    !_0x7d4af6["railIds"]["length"] &&
      !_0x7d4af6["preview"] &&
      _0x4a1a95["viewport"]["clearPreview"]();
  }),
    (_0x7d4af6["reselect"] = () => {
      _0x3a9a5a ||
        (_0x3ad957(),
        (_0x7d4af6["frame"] = null),
        (_0x7d4af6["params"] = null),
        (_0x7d4af6["stepMessage"] = "第\x201\x20步：点击第一根真实边界梁。"),
        _0x383319());
    }));
  let _0x1f3751 = async () => {
      let _0x428982 = ++_0x7d4af6["token"];
      ((_0x7d4af6["preview"] = null),
        _0x4a1a95["viewport"]["clearPreview"](),
        (_0x4a1a95["viewport"]["dimensions"]["boardPreview"] = null));
      let _0x1e71e9 = _0x19e634["querySelector"](".board-surface-actions\x20.primary");
      if (
        (_0x1e71e9 && (_0x1e71e9["disabled"] = !0x0),
        _0x19e634["querySelector"](".board-segment-summary")?.["remove"](),
        !_0x7d4af6["frame"] || !_0x7d4af6["params"] || !_0x7d4af6["valid"])
      ) {
        _0x7d4af6["frame"] &&
          (et(_0x4a1a95, _0x7d4af6["frame"]),
          _0xc6f29f("请填写有效的板材尺寸、切角和固定件套数", !0x0));
        return;
      }
      try {
        let _0x2105a4 = _0x43ae94(_0x4a1a95, _0x7d4af6["frame"], _0x7d4af6["params"], {
          existing: _0x3a9a5a,
          selectedPartKey: _0x7d4af6["selectedPartKey"],
          pieceSettings: _0x7d4af6["draftPieceFasteners"],
        });
        (_0x7d4af6["materialId"]
          ? (_0x2105a4["materialId"] = _0x7d4af6["materialId"])
          : delete _0x2105a4["materialId"],
          (_0x2105a4["productionRole"] = "board"));
        let _0x3b25f7 = await _0x4379be(_0x2105a4);
        if (_0x428982 !== _0x7d4af6["token"] || !_0x7d4af6["active"]) return;
        let _0x16edb4 =
          !_0x7d4af6["selectedPartKey"] ||
          !_0x3b25f7["faces"][0x0]["boardSurface"]["pieceFasteners"][_0x7d4af6["selectedPartKey"]];
        _0x16edb4 &&
          (_0x7d4af6["selectedPartKey"] = _0x5f3faa(
            _0x3b25f7["faces"][0x0],
            _0x3b25f7["faces"][0x0],
          ));
        let _0x282f70 = {
            ..._0x4a1a95["doc"]["state"],
            entities: [
              ..._0x4a1a95["doc"]["state"]["entities"]["filter"](
                (_0x34bd77) =>
                  _0x34bd77["id"] !== _0x2105a4["id"] &&
                  _0x34bd77["boardSegment"]?.["designId"] !== _0x2105a4["id"],
              ),
              ..._0x3b25f7["faces"],
            ],
          },
          _0x1a332f =
            !_0x3a9a5a &&
            !_0x7d4af6["draftPieceFasteners"] &&
            _0x7d4af6["params"]["fastenerType"] === "shelf-support" &&
            _0x7d4af6["params"]["autoFasteners"]["counts"]["every"](
              (_0x5422a7) => _0x5422a7 === 0x1,
            );
        (!_0x3a9a5a &&
          _0x7d4af6["params"]["fastenerType"] === "shelf-support" &&
          _0x217939(_0x282f70, _0x3b25f7["faces"][0x0], {
            excludeKeys: _0x7d4af6["editedPieceKeys"],
          }),
          (_0x7d4af6["draftPieceFasteners"] = structuredClone(
            _0x3b25f7["faces"][0x0]["boardSurface"]["pieceFasteners"],
          )),
          (_0x1a332f || _0x16edb4) &&
            ((_0x7d4af6["params"]["autoFasteners"] = structuredClone(
              _0x7d4af6["draftPieceFasteners"][
                _0x7d4af6["selectedPartKey"] ||
                  _0x5f3faa(_0x3b25f7["faces"][0x0], _0x3b25f7["faces"][0x0])
              ],
            )),
            _0x383319()));
        let _0x173398 = _0x1fb202(_0x282f70, _0x3b25f7["faces"][0x0]);
        _0x7d4af6["preview"] = { ..._0x3b25f7, placements: _0x173398 };
        let _0x47a2de = _0x2b44d5("select", { "aria-label": "当前分板" });
        for (let [_0x1ba237, _0xe91ece] of _0x3b25f7["faces"]["entries"]())
          _0x47a2de["append"](
            _0x2b44d5("option", {
              value: _0x5f3faa(_0xe91ece, _0x3b25f7["faces"][0x0]),
              text:
                "第\x20" +
                (_0x1ba237 + 0x1) +
                "\x20块\x20·\x20连接件\x20" +
                _0x173398["filter"](
                  (_0x56a9a4) =>
                    _0x56a9a4["partKey"] === _0x5f3faa(_0xe91ece, _0x3b25f7["faces"][0x0]),
                )["length"] +
                "\x20" +
                (_0x7d4af6["params"]["fastenerType"] === "slot-strip" ? "根" : "套") +
                "（下/右/上/左\x20" +
                _0x7d4af6["draftPieceFasteners"][_0x5f3faa(_0xe91ece, _0x3b25f7["faces"][0x0])][
                  "counts"
                ]["join"]("/") +
                "）",
            }),
          );
        ((_0x47a2de["value"] = _0x7d4af6["selectedPartKey"]),
          (_0x47a2de["onchange"] = () => {
            ((_0x7d4af6["selectedPartKey"] = _0x47a2de["value"]),
              (_0x7d4af6["params"]["autoFasteners"] = structuredClone(
                _0x7d4af6["draftPieceFasteners"][_0x47a2de["value"]],
              )),
              _0x383319(),
              _0x1f3751());
          }),
          _0x19e634["querySelector"](".board-piece-picker")?.["remove"](),
          _0x19e634["querySelector"](".board-surface-actions")?.["before"](
            _0x2b44d5(
              "label",
              { class: "board-piece-picker" },
              _0x2b44d5("span", { text: "当前分板固定件" }),
              _0x47a2de,
            ),
          ));
        let _0x33dcb4 = _0x19e634["querySelector"](".board-surface-actions\x20.primary");
        (_0x33dcb4 && (_0x33dcb4["disabled"] = !0x1),
          (_0x4a1a95["viewport"]["dimensions"]["boardPreview"] = _0x2105a4),
          _0x4a1a95["viewport"]["previewEntities"](_0x3b25f7["faces"], _0x4a1a95["doc"]["state"]),
          _0x4a1a95["ui"]["setMeasure"](
            _0x7d4af6["params"]["width"] +
              "\x20×\x20" +
              _0x7d4af6["params"]["height"] +
              "\x20×\x20" +
              _0x7d4af6["params"]["thickness"] +
              "\x20mm\x20·\x20" +
              _0x3b25f7["faces"]["length"] +
              "\x20块",
          ));
        let _0x46d7f6 = new _0x4419fc["Quaternion"](..._0x2105a4["quaternion"]),
          _0x52f0c2 = Ve(_0x2105a4["position"]);
        for (let [_0x5b99e9, _0x56d2be] of [
          [
            new _0x4419fc["Vector3"](),
            new _0x4419fc["Vector3"](_0x7d4af6["params"]["width"], 0x0, 0x0),
          ],
          [
            new _0x4419fc["Vector3"](),
            new _0x4419fc["Vector3"](0x0, _0x7d4af6["params"]["height"], 0x0),
          ],
        ])
          _0x4a1a95["viewport"]["previewLine"](
            _0x5b99e9["applyQuaternion"](_0x46d7f6)["add"](_0x52f0c2),
            _0x56d2be["applyQuaternion"](_0x46d7f6)["add"](_0x52f0c2),
            0xe4a526,
            { preserve: !0x0, dashed: !0x0, append: !0x0 },
          );
        let _0xf1f42a = _0x3b25f7["faces"]["slice"](0x0, 0x8)["map"]((_0x38226d, _0x6bb84) => {
            let _0x54a3f7 = _0x38226d["polygon"]["map"]((_0x5ac98f) => _0x5ac98f[0x0]),
              _0x4bf8eb = _0x38226d["polygon"]["map"]((_0x11be34) => _0x11be34[0x1]);
            return (
              _0x6bb84 +
              0x1 +
              ":\x20" +
              Number((Math["max"](..._0x54a3f7) - Math["min"](..._0x54a3f7))["toFixed"](0x1)) +
              "\x20×\x20" +
              Number((Math["max"](..._0x4bf8eb) - Math["min"](..._0x4bf8eb))["toFixed"](0x1)) +
              "\x20mm"
            );
          }),
          _0x315c65 = _0x2b44d5("p", {
            class: "board-segment-summary",
            text:
              _0xf1f42a["join"]("\x20·\x20") +
              (_0x3b25f7["faces"]["length"] > 0x8
                ? "\x20·\x20其余\x20" + (_0x3b25f7["faces"]["length"] - 0x8) + "\x20块"
                : ""),
          });
        (_0x19e634["querySelector"](".board-surface-actions")?.["before"](_0x315c65),
          _0xc6f29f(
            "预览\x20" +
              _0x3b25f7["faces"]["length"] +
              "\x20块\x20·\x20" +
              _0x554186(_0x2105a4) +
              "\x20·\x20自动件实际可放\x20" +
              _0x173398["length"] +
              "\x20" +
              (_0x7d4af6["params"]["fastenerType"] === "slot-strip" ? "根" : "套") +
              (_0x3b25f7["faces"]["length"] > 0x1 ? "；分板拼缝需另设支承" : "") +
              To(_0x3b25f7["faces"][0x0], _0x173398),
          ));
      } catch (_0x58f715) {
        _0x428982 === _0x7d4af6["token"] && _0xc6f29f(_0x58f715["message"], !0x0);
      }
    },
    _0x52f895 = async () => {
      if (_0x7d4af6["preparing"] || _0x7d4af6["committing"]) throw Error("正在生成板材面，请稍候");
      if (!_0x7d4af6["valid"] || !_0x7d4af6["preview"]) throw Error("请先修正预览参数");
      _0x7d4af6["preparing"] = !0x0;
      let _0x56ce14 = _0x19e634["querySelector"](".board-surface-actions\x20.primary");
      _0x56ce14 && (_0x56ce14["disabled"] = !0x0);
      let _0x1629e9 = _0x7d4af6["token"];
      try {
        let _0x5f1f75 = await _0xc40d8a(_0x4a1a95, _0x7d4af6["frame"], _0x7d4af6["params"], {
          existing: _0x3a9a5a,
          selectedPartKey: _0x7d4af6["selectedPartKey"],
          pieceSettings: _0x7d4af6["draftPieceFasteners"],
        });
        if (!_0x7d4af6["active"] || _0x1629e9 !== _0x7d4af6["token"])
          throw Error("参数已变化，请重新确认预览");
        for (let _0x3678df of _0x5f1f75["faces"])
          (_0x7d4af6["materialId"]
            ? (_0x3678df["materialId"] = _0x7d4af6["materialId"])
            : delete _0x3678df["materialId"],
            (_0x3678df["productionRole"] = "board"));
        _0x7d4af6["committing"] = !0x0;
        let _0x57d386;
        try {
          _0x57d386 = _0x3e26b8(_0x4a1a95, _0x5f1f75, { existing: _0x3a9a5a });
        } finally {
          _0x7d4af6["committing"] = !0x1;
        }
        if (!_0x3a9a5a) {
          let _0x3a22ff = _0x7d4af6["params"];
          _0x27a60c("board-face", {
            mode: _0x3a22ff["mode"],
            materialId: _0x7d4af6["materialId"],
            thickness: _0x3a22ff["thickness"],
            clearance: _0x3a22ff["clearance"],
            autoCuts: _0x3a22ff["autoCuts"],
            supportFace: _0x3a22ff["supportFace"],
            autoFasteners: _0x2c7892 || _0x3a22ff["autoFasteners"],
          })["catch"]((_0x485431) =>
            console["warn"]("保存板面工具参数失败：" + _0x485431["message"]),
          );
        }
        (_0x4a1a95["doc"]["select"]([_0x57d386]),
          _0xa7f66f(),
          _0x4a1a95["ui"]["message"](
            "板材面已生成\x20" +
              _0x5f1f75["faces"]["length"] +
              "\x20块，自动连接件\x20" +
              _0x5f1f75["kits"]["length"] +
              "\x20" +
              (_0x7d4af6["params"]["fastenerType"] === "slot-strip" ? "根" : "套") +
              To(_0x5f1f75["faces"][0x0], _0x5f1f75["kits"], _0x5f1f75["warnings"]),
          ));
      } finally {
        ((_0x7d4af6["preparing"] = !0x1),
          _0x56ce14?.["isConnected"] &&
            (_0x56ce14["disabled"] = !_0x7d4af6["valid"] || !_0x7d4af6["preview"]));
      }
    },
    _0x383319 = () => {
      (_0x19e634["replaceChildren"](),
        _0x19e634["append"](
          _0x2b44d5("p", { class: "board-surface-status", text: _0x7d4af6["stepMessage"] }),
        ),
        !_0x3a9a5a &&
          !_0x7d4af6["frame"] &&
          _0x19e634["append"](
            _0x2b44d5("button", {
              type: "button",
              class: "board-surface-card" + (_0x7d4af6["mode"] === "overlay" ? "\x20active" : ""),
              text:
                _0x7d4af6["mode"] === "overlay"
                  ? "退出整个平台平铺，改选局部板"
                  : "平铺整个连续平台",
              onclick: () => {
                let _0x5e3b4d = _0x7d4af6["mode"] !== "overlay";
                (_0x7d4af6["reselect"](),
                  (_0x7d4af6["mode"] = _0x5e3b4d ? "overlay" : "slot"),
                  (_0x7d4af6["userModeChanged"] = !0x0),
                  (_0x7d4af6["stepMessage"] = _0x5e3b4d
                    ? "平铺模式：点击同层平台的两根平行外边梁；中间隔梁由框架自动识别。"
                    : "局部模式：点击第一根边界梁，再点平行对边。"),
                  _0x383319());
              },
            }),
          ));
      let _0x30c9b2 = _0x2b44d5("select", { "aria-label": "板材材质" });
      _0x30c9b2["append"](
        _0x2b44d5("option", { value: "", text: "普通板材\x20·\x20稍后指定材质" }),
      );
      for (let _0x3f2d2d of _0x4a1a95["materials"]["list"]())
        _0x30c9b2["append"](
          _0x2b44d5("option", { value: _0x3f2d2d["id"], text: _0x3f2d2d["name"] }),
        );
      if (
        ((_0x30c9b2["value"] = _0x7d4af6["materialId"]),
        (_0x30c9b2["onchange"] = () => {
          ((_0x7d4af6["materialId"] = _0x30c9b2["value"]),
            (_0x7d4af6["materialTouched"] = !0x0),
            _0x1f3751());
        }),
        _0x19e634["append"](
          _0x2b44d5(
            "label",
            { class: "board-material-choice" },
            _0x2b44d5("span", { text: "板材材质" }),
            _0x30c9b2,
          ),
        ),
        _0x7d4af6["frame"] && _0x7d4af6["params"])
      ) {
        if (!_0x3a9a5a && _0x7d4af6["scopeOptions"]?.["length"] > 0x1) {
          let _0xf10721 = _0x2b44d5("div", {
            style: "display:flex;gap:6px;margin:6px\x200;flex-wrap:wrap;",
          });
          for (let _0x535b32 of _0x7d4af6["scopeOptions"]) {
            let _0x56a671 =
                Math["round"]((_0x535b32["outer"][0x1] - _0x535b32["outer"][0x0]) * 0xa) / 0xa,
              _0x3c54dd =
                Math["round"]((_0x535b32["outer"][0x3] - _0x535b32["outer"][0x2]) * 0xa) / 0xa,
              _0x798f4 = _0x535b32 === _0x7d4af6["frame"];
            _0xf10721["append"](
              _0x2b44d5("button", {
                type: "button",
                class: "board-surface-card" + (_0x798f4 ? "\x20active" : ""),
                style: "flex:1;padding:5px\x208px;font-size:11px;",
                text:
                  (_0x535b32["openEdges"]?.["length"] ? "全高含开口平铺" : "闭合框平铺") +
                  "\x20" +
                  _0x56a671 +
                  "×" +
                  _0x3c54dd,
                onclick: () => {
                  _0x535b32 !== _0x7d4af6["frame"] && _0x7d4af6["pick"](_0x535b32);
                },
              }),
            );
          }
          _0x19e634["append"](_0xf10721);
        }
        let _0x55367d = _0x2b44d5("div", { class: "board-editor-fields" });
        _0x19e634["append"](_0x55367d);
        let _0x199017 = _0x24427f(_0x55367d, _0x7d4af6["params"], {
          modeDefaults: (_0x1660ff) => {
            if (
              (_0x7d4af6["frame"]["mergedOverlay"] ||
                _0x7d4af6["frame"]["openEdges"]?.["length"]) &&
              _0x1660ff !== "overlay"
            )
              throw Error(
                _0x7d4af6["frame"]["openEdges"]?.["length"]
                  ? "开口两梁框架仅支持平铺固定"
                  : "跨格平台仅支持平铺固定",
              );
            return _0x4c476d(
              _0x4a1a95["doc"]["state"],
              _0x4a1a95["connectionRecipes"],
              _0x7d4af6["frame"],
              _0x1660ff,
            );
          },
          onError: (_0x77729) => _0xc6f29f(_0x77729["message"], !0x0),
          onChange: (_0x11ebff, _0x499c25) => {
            if (
              (_0x7d4af6["mode"] !== _0x11ebff["mode"] &&
                ((_0x7d4af6["selectedPartKey"] = null),
                (_0x7d4af6["draftPieceFasteners"] = null),
                _0x7d4af6["editedPieceKeys"]["clear"](),
                (_0x2c7892 =
                  !_0x3a9a5a && _0x11ebff["fastenerType"] === "shelf-support"
                    ? structuredClone(_0x11ebff["autoFasteners"])
                    : null)),
              (_0x7d4af6["mode"] = _0x11ebff["mode"]),
              (_0x7d4af6["params"] = _0x11ebff),
              (_0x7d4af6["valid"] = _0x499c25),
              _0x7d4af6["selectedPartKey"] &&
                _0x7d4af6["draftPieceFasteners"]?.[_0x7d4af6["selectedPartKey"]])
            ) {
              let _0x1a261c = _0x7d4af6["draftPieceFasteners"][_0x7d4af6["selectedPartKey"]];
              ((_0x1a261c["enabled"] !== _0x11ebff["autoFasteners"]["enabled"] ||
                _0x1a261c["counts"]["some"](
                  (_0x5f0059, _0x1c7745) =>
                    _0x5f0059 !== _0x11ebff["autoFasteners"]["counts"][_0x1c7745],
                )) &&
                _0x7d4af6["editedPieceKeys"]["add"](_0x7d4af6["selectedPartKey"]),
                _0x2c7892 &&
                  (_0x1a261c["enabled"] !== _0x11ebff["autoFasteners"]["enabled"] &&
                    (_0x2c7892["enabled"] = _0x11ebff["autoFasteners"]["enabled"]),
                  _0x11ebff["autoFasteners"]["counts"]["forEach"]((_0x4e2ffb, _0xeddd4) => {
                    _0x4e2ffb !== _0x1a261c["counts"][_0xeddd4] &&
                      (_0x2c7892["counts"][_0xeddd4] = _0x4e2ffb);
                  })),
                (_0x7d4af6["draftPieceFasteners"][_0x7d4af6["selectedPartKey"]] = {
                  version: 0x1,
                  enabled: _0x11ebff["autoFasteners"]["enabled"],
                  counts: [..._0x11ebff["autoFasteners"]["counts"]],
                }));
            }
            let _0x185423 = _0x19e634["querySelector"](".board-surface-actions\x20.primary");
            (_0x185423 && (_0x185423["disabled"] = !_0x499c25), _0x1f3751());
          },
        });
        ((_0x7d4af6["params"] = _0x199017["params"]), (_0x7d4af6["valid"] = _0x199017["valid"]));
      }
      let _0x580380 = _0x2b44d5(
        "div",
        { class: "board-surface-actions" },
        _0x2b44d5("button", { type: "button", text: "退出模式", onclick: _0xa7f66f }),
      );
      if (
        (_0x7d4af6["railIds"]["length"] &&
          !_0x3a9a5a &&
          _0x580380["append"](
            _0x2b44d5("button", {
              type: "button",
              text: "重选边梁",
              onclick: _0x7d4af6["reselect"],
            }),
          ),
        _0x7d4af6["frame"])
      ) {
        let _0xb5bbf1 = _0x2b44d5("button", {
          type: "button",
          class: "primary",
          text: _0x3a9a5a ? "更新整个板面" : "生成板材面",
          onclick: async () => {
            try {
              await _0x52f895();
            } catch (_0x2269be) {
              _0xc6f29f(_0x2269be["message"], !0x0);
            }
          },
        });
        _0x580380["prepend"](_0xb5bbf1);
      }
      _0x19e634["append"](_0x580380);
    };
  ((_0x7d4af6["pick"] = async (_0x1fdf3a) => {
    if (_0x7d4af6["preparing"]) throw Error("正在生成板材面，请稍候");
    if (!_0x1fdf3a?.["profileIds"]?.["length"]) throw Error("未找到真实四边型材框架");
    ((_0x7d4af6["frame"] = _0x1fdf3a),
      (_0x7d4af6["selectedPartKey"] = null),
      (_0x7d4af6["draftPieceFasteners"] = null),
      _0x7d4af6["editedPieceKeys"]["clear"]());
    let _0x457d0a,
      _0x3d2c5e = "";
    try {
      _0x457d0a = _0x4c476d(
        _0x4a1a95["doc"]["state"],
        _0x4a1a95["connectionRecipes"],
        _0x1fdf3a,
        _0x7d4af6["mode"],
      );
    } catch (_0x507c33) {
      if (_0x7d4af6["mode"] !== "slot") throw _0x507c33;
      ((_0x7d4af6["mode"] = "inset"),
        (_0x457d0a = _0x4c476d(
          _0x4a1a95["doc"]["state"],
          _0x4a1a95["connectionRecipes"],
          _0x1fdf3a,
          _0x7d4af6["mode"],
        )),
        (_0x3d2c5e = "当前框架槽位不适配，已改用内嵌固定；"));
    }
    let _0x22c9ea = await _0x416b0d;
    if (!(!_0x7d4af6["active"] || _0x7d4af6["frame"] !== _0x1fdf3a)) {
      if (
        ((_0x7d4af6["params"] = {
          ..._0x457d0a,
          autoFasteners: _0x457d0a["autoFasteners"] || _0x51130f(),
        }),
        !_0x3a9a5a && _0x22c9ea?.["mode"] === _0x7d4af6["mode"])
      ) {
        if (
          (Number["isFinite"](_0x22c9ea["clearance"]) &&
            _0x22c9ea["clearance"] >= 0x0 &&
            _0x22c9ea["clearance"] <= 0x64 &&
            _0x22c9ea["clearance"] * 0x2 === Math["round"](_0x22c9ea["clearance"] * 0x2) &&
            (_0x7d4af6["params"]["clearance"] = _0x22c9ea["clearance"]),
          typeof _0x22c9ea["autoCuts"] == "boolean" &&
            (_0x7d4af6["params"]["autoCuts"] = _0x22c9ea["autoCuts"]),
          _0x7d4af6["mode"] === "overlay" &&
            Number["isFinite"](_0x22c9ea["thickness"]) &&
            _0x22c9ea["thickness"] >= 0.5 &&
            _0x22c9ea["thickness"] <= 0x28 &&
            _0x22c9ea["thickness"] * 0x2 === Math["round"](_0x22c9ea["thickness"] * 0x2) &&
            (_0x7d4af6["params"]["fastenerType"] === "acrylic-screw" ||
              _0x22c9ea["thickness"] > 0xa) &&
            (_0x7d4af6["params"]["thickness"] = _0x22c9ea["thickness"]),
          _0x7d4af6["mode"] === "inset" && _0x22c9ea["supportFace"] === "reverse")
        ) {
          let _0x5433c2 = { 0xc: 0x3, 0x12: 0x7, 0x15: 0xb }[_0x457d0a["thickness"]];
          _0x5433c2 &&
            ((_0x7d4af6["params"]["supportFace"] = "reverse"),
            (_0x7d4af6["params"]["thickness"] = _0x5433c2));
        }
        let _0x4e424b = _0x22c9ea["autoFasteners"];
        if (
          typeof _0x4e424b?.["enabled"] == "boolean" &&
          Array["isArray"](_0x4e424b["counts"]) &&
          _0x4e424b["counts"]["length"] === 0x4 &&
          _0x4e424b["counts"]["every"](
            (_0x2468a0) =>
              Number["isInteger"](_0x2468a0) &&
              _0x2468a0 >= 0x0 &&
              _0x2468a0 <= (_0x7d4af6["mode"] === "slot" ? 0x1 : 0x14),
          )
        ) {
          let _0x23af6c =
            _0x457d0a["fastenerType"] === "shelf-support" &&
            _0x4e424b["enabled"] &&
            _0x4e424b["counts"]["every"]((_0x25fbd7) => _0x25fbd7 === 0x0);
          !_0x1fdf3a["openEdges"]?.["length"] &&
            !_0x23af6c &&
            (_0x7d4af6["params"]["autoFasteners"] = {
              version: 0x1,
              enabled: _0x4e424b["enabled"],
              counts: [..._0x4e424b["counts"]],
            });
        }
        !_0x7d4af6["materialTouched"] &&
          _0x22c9ea["materialId"] &&
          _0x4a1a95["materials"]
            ["list"]()
            ["some"]((_0x15a78a) => _0x15a78a["id"] === _0x22c9ea["materialId"]) &&
          (_0x7d4af6["materialId"] = _0x22c9ea["materialId"]);
      }
      ((_0x2c7892 =
        !_0x3a9a5a && _0x457d0a["fastenerType"] === "shelf-support"
          ? structuredClone(_0x7d4af6["params"]["autoFasteners"])
          : null),
        (_0x7d4af6["stepMessage"] =
          _0x3d2c5e +
          "第\x203\x20步：局部板面已确定；确认尺寸和安装方式即可生成，材质可稍后设置。"),
        _0x383319(),
        await _0x1f3751());
    }
  }),
    (_0x7d4af6["selectRail"] = async (_0x4d7cec) => {
      if (_0x3a9a5a) throw Error("正在修改原板材面，请使用当前参数更新");
      if (_0x7d4af6["preparing"] || _0x7d4af6["committing"]) throw Error("正在生成板材面，请稍候");
      if (
        (_0x7d4af6["railState"] !== _0x4a1a95["doc"]["state"] && _0x7d4af6["reselect"](),
        _0x7d4af6["frame"] && _0x7d4af6["reselect"](),
        _0x7d4af6["railIds"]["includes"](_0x4d7cec))
      )
        return;
      let _0x9c5f15 = [..._0x7d4af6["railIds"], _0x4d7cec];
      if (_0x9c5f15["length"] === 0x1) {
        ((_0x7d4af6["railIds"] = _0x9c5f15),
          (_0x7d4af6["frameCandidates"] =
            _0x7d4af6["mode"] === "overlay"
              ? _0x5eb648(_0x4a1a95["doc"]["state"], {
                  cameraPosition: _0x4a1a95["viewport"]["camera"]["position"]["toArray"](),
                })
              : _0x2f089e(_0x4a1a95["doc"]["state"], {
                  cameraPosition: _0x4a1a95["viewport"]["camera"]["position"]["toArray"](),
                })),
          (_0x7d4af6["stepMessage"] = "第\x202\x20步：已选第一根边界梁；请点同平面的平行对边。"),
          (_0x4a1a95["viewport"]["boardPickRailIds"] = new Set(_0x9c5f15)),
          _0x4a1a95["viewport"]["highlight"]?.(),
          _0x383319());
        return;
      }
      let _0x50a6fa = [...Eo(_0x7d4af6["frameCandidates"] || [], _0x9c5f15)];
      if (_0x9c5f15["length"] === 0x2) {
        let _0x10c76c = _0x5e9df2(_0x4a1a95["doc"]["state"], _0x9c5f15[0x0], _0x9c5f15[0x1], {
          cameraPosition: _0x4a1a95["viewport"]["camera"]["position"]["toArray"](),
        });
        if (_0x10c76c) {
          let _0x45e680 = (_0x5f40ab) =>
              (_0x5f40ab["outer"][0x1] - _0x5f40ab["outer"][0x0]) *
              (_0x5f40ab["outer"][0x3] - _0x5f40ab["outer"][0x2]),
            _0x4c7dc9 = _0x50a6fa["length"] ? Math["max"](..._0x50a6fa["map"](_0x45e680)) : 0x0;
          (!_0x50a6fa["length"] ||
            (_0x7d4af6["mode"] === "overlay" && _0x45e680(_0x10c76c) > _0x4c7dc9 + 0x1)) &&
            (_0x50a6fa["push"](_0x10c76c),
            (!_0x50a6fa["length"] || _0x7d4af6["mode"] !== "overlay") &&
              (_0x7d4af6["mode"] = "overlay"));
        }
      }
      if (!_0x50a6fa["length"])
        throw Error(
          _0x9c5f15["length"] === 0x2
            ? "这两根梁不是同一板框的平行对边；请重选第二根。"
            : "这根梁不属于已选局部范围；请点相邻侧边。",
        );
      if (
        ((_0x7d4af6["railIds"] = _0x9c5f15),
        (_0x7d4af6["candidates"] = _0x50a6fa),
        (_0x4a1a95["viewport"]["boardPickRailIds"] = new Set(_0x9c5f15)),
        _0x4a1a95["viewport"]["highlight"]?.(),
        _0x7d4af6["mode"] === "overlay" &&
          new Set(
            _0x50a6fa["map"](
              (_0x36f9da) =>
                _0x36f9da["axes"]["n"]
                  ["map"]((_0x57f648) => Math["round"](_0x57f648 * 0x3e8))
                  ["join"](",") +
                "|" +
                Math["round"](_0x36f9da["plane"] * 0xa),
            ),
          )["size"] === 0x1)
      ) {
        let _0x745d3e = [..._0x50a6fa]["sort"](
          (_0x1709b2, _0x283893) =>
            (_0x283893["outer"][0x1] - _0x283893["outer"][0x0]) *
              (_0x283893["outer"][0x3] - _0x283893["outer"][0x2]) -
            (_0x1709b2["outer"][0x1] - _0x1709b2["outer"][0x0]) *
              (_0x1709b2["outer"][0x3] - _0x1709b2["outer"][0x2]),
        );
        ((_0x7d4af6["scopeOptions"] = _0x745d3e["length"] > 0x1 ? _0x745d3e : null),
          await _0x7d4af6["pick"](_0x745d3e[0x0]));
        return;
      }
      if (_0x50a6fa["length"] === 0x1) {
        await _0x7d4af6["pick"](_0x50a6fa[0x0]);
        return;
      }
      ((_0x7d4af6["stepMessage"] =
        _0x7d4af6["mode"] === "overlay"
          ? "两根边梁对应多个工作平面；请点一根同层侧边确认板面方向。"
          : "存在多个合法局部范围；请点一根相邻侧边缩小范围。"),
        et(_0x4a1a95, _0x50a6fa[0x0]),
        _0x383319());
    }),
    (_0x7d4af6["hover"] = (_0x2c0e04) => {
      if (!_0x7d4af6["candidates"]["length"] || _0x7d4af6["frame"]) return;
      let _0x25fba2 = _0x4a1a95["viewport"]["hit"](_0x2c0e04["x"], _0x2c0e04["y"]),
        _0x496652 = _0x25fba2?.["object"]?.["userData"]?.["entityId"],
        _0x5415cc =
          _0x7d4af6["candidates"]["find"]((_0x36811c) =>
            _0x36811c["profileIds"]["includes"](_0x496652),
          ) || _0x7d4af6["candidates"][0x0];
      _0x7d4af6["hoverFrame"] !== _0x5415cc &&
        ((_0x7d4af6["hoverFrame"] = _0x5415cc), et(_0x4a1a95, _0x5415cc));
    }),
    (_0x4a1a95["boardMode"] = _0x7d4af6),
    _0x383319(),
    _0x4a1a95["input"]["activate"]("board-surface"),
    _0x3a9a5a
      ? _0x1f3751()
      : (_0x416b0d["then"]((_0x138c6a) => {
          _0x7d4af6["active"] &&
            !_0x7d4af6["userModeChanged"] &&
            !_0x7d4af6["railIds"]["length"] &&
            !_0x7d4af6["frame"] &&
            ["slot", "inset", "overlay"]["includes"](_0x138c6a?.["mode"]) &&
            ((_0x7d4af6["mode"] = _0x138c6a["mode"]), _0x383319());
        }),
        _0x4a1a95["ui"]["message"](
          "板材面：先点一根边界梁，再点同平面平行对边；多个局部范围时继续点侧边。",
        )));
}
function dn(_0x2c7f9e) {
  (_0x2c7f9e["registerTool"]("board-surface", (_0xec3d87) =>
    Mo(_0xec3d87, { controller: _0xec3d87["boardMode"] }),
  ),
    _0x2c7f9e["registerCommand"]({
      id: "main.panel-slot",
      label: "板材面",
      execute: () => ko(_0x2c7f9e["viewport"]["app"]),
    }),
    _0x2c7f9e["registerCommand"]({
      id: "board.machining",
      label: "板件加工",
      execute: async () => {
        let _0x16f32e = _0x2c7f9e["viewport"]["app"],
          { openBoardMachiningDialog: _0x40c6d8, selectedMachinableBoard: _0x444384 } =
            await import("../../dist/chunks/board-machining-dialog-56HNQGZB.js"),
          _0xb1df27 = _0x444384(_0x16f32e);
        if (!_0xb1df27) {
          _0x16f32e["ui"]["message"]("请先选中一块板件，再点击板件加工", !0x0);
          return;
        }
        try {
          _0x40c6d8(_0x16f32e, _0xb1df27);
        } catch (_0xd5f2ef) {
          _0x16f32e["ui"]["message"](_0xd5f2ef["message"], !0x0);
        }
      },
    }));
  for (let _0x320e3b of ["panel"])
    _0x2c7f9e["registerTool"](_0x320e3b, (_0x23fec1) =>
      _0x2c7f9e["tools"]["kit"]["drawTool"](_0x23fec1, { mode: _0x320e3b }),
    );
  _0x2c7f9e["registerTool"]("line", mo);
  let _0x374043 = [
    ["freehand", "手绘", Zt],
    ["arc.center", "圆心弧", (_0xdeef6c) => ke(_0xdeef6c, { mode: "arc.center" })],
    ["arc.two", "两点弧", (_0x19462c) => ke(_0x19462c, { mode: "arc.two" })],
    ["arc.three", "三点弧", (_0x51ea24) => ke(_0x51ea24, { mode: "arc.three" })],
    ["arc.sector", "扇形", (_0x582d39) => ke(_0x582d39, { mode: "arc.sector" })],
    ["rotated-rectangle", "旋转矩形", (_0x2a9717) => We(_0x2a9717, { mode: "rotated-rectangle" })],
    ["polygon", "正多边形", (_0x4fd6d3) => We(_0x4fd6d3, { mode: "polygon" })],
    ["offset", "偏移", _t],
    ["eraser", "橡皮擦", oo],
    ["scale", "缩放", ro],
    ["flip", "翻转", no],
    ["measure", "卷尺\x20/\x20参考线", io],
    ["paint", "油漆桶", ao],
  ];
  for (let [_0x581126, _0x245245, _0x2bd77a] of _0x374043)
    (_0x2c7f9e["registerTool"](_0x581126, _0x2bd77a),
      _0x2c7f9e["registerCommand"]({
        id: _0x581126,
        label: _0x245245,
        execute: () => _0x2c7f9e["tools"]["activate"](_0x581126),
      }));
  for (let _0x15606f of ["rectangle", "circle"])
    (_0x2c7f9e["registerTool"](_0x15606f, (_0x2661cc) => ho(_0x2661cc, { mode: _0x15606f })),
      _0x2c7f9e["registerCommand"]({
        id: _0x15606f,
        label: _0x15606f === "circle" ? "圆形面\x20C" : "矩形面\x20R",
        execute: () => _0x2c7f9e["tools"]["activate"](_0x15606f),
      }));
  (_0x2c7f9e["registerTool"]("face.pushpull", po),
    _0x2c7f9e["registerCommand"]({
      id: "pushpull",
      label: "推拉\x20P",
      execute: () => {
        let _0x1b6203 = _0x2c7f9e["document"]["read"](),
          _0x493a16 = _0x1b6203["entities"]["filter"]((_0x8e027b) =>
            _0x2c7f9e["document"]["selection"]()["includes"](_0x8e027b["id"]),
          );
        return _0x493a16["length"] === 0x1 &&
          _0x493a16[0x0]["type"] === "component" &&
          _0x1b6203["definitions"][_0x493a16[0x0]["componentId"]]?.["kind"] === "profile"
          ? _0x2c7f9e["tools"]["activate"]("profile-stretch", { id: _0x493a16[0x0]["id"] })
          : _0x2c7f9e["tools"]["activate"]("face.pushpull");
      },
    }),
    _0x2c7f9e["registerContextAction"]({
      id: "pushpull",
      label: "轮廓\x20/\x20块体推拉",
      shortcut: "P",
      enabled: () =>
        _0x2c7f9e["document"]
          ["read"]()
          ["entities"]["some"](
            (_0x8918d1) =>
              _0x2c7f9e["document"]["selection"]()["includes"](_0x8918d1["id"]) &&
              ["face", "panel"]["includes"](_0x8918d1["type"]) &&
              !_0x8918d1["locked"],
          ),
    }),
    _0x2c7f9e["registerCommand"]({
      id: "component.create",
      label: "创建组件…",
      execute: async () => {
        let _0x128cfd = _0x2c7f9e["viewport"]["app"];
        _0x128cfd["input"]["activate"]("select");
        let _0x134153 = _0x128cfd["doc"]["state"],
          _0x5233c7 = _0x2c7f9e["document"]["selection"](),
          _0x2b0a46 = await _0x2c7f9e["ui"]["form"]({
            title: "创建可复用组件",
            fields: [{ name: "name", label: "组件名称", type: "text", value: "自建组件" }],
          });
        if (_0x2b0a46) {
          if (
            _0x128cfd["doc"]["state"] !== _0x134153 ||
            JSON["stringify"](_0x2c7f9e["document"]["selection"]()) !== JSON["stringify"](_0x5233c7)
          )
            throw Error("工程或选择已变化，请重新创建组件");
          (await _0x2a535c(_0x128cfd, _0x2b0a46["name"]),
            _0x2c7f9e["ui"]["message"]("已创建组件，可从“项目组件”再次放置或导出.alupart"));
        }
      },
    }),
    _0x2c7f9e["registerContextAction"]({
      id: "component.create",
      label: "创建可复用组件…",
      enabled: () => _0x2c7f9e["document"]["selection"]()["length"] > 0x0,
    }),
    _0x2c7f9e["registerCommand"]({
      id: "component.project",
      label: "项目组件…",
      execute: async () => {
        let _0x229cc2 = _0x2c7f9e["viewport"]["app"],
          _0x5cfc26 = _0x229cc2["doc"]["state"],
          _0x5b77ca = Object["values"](_0x5cfc26["definitions"])["filter"](
            (_0x28a8fb) => _0x28a8fb["reusable"],
          );
        if (!_0x5b77ca["length"]) throw Error("当前工程还没有自建组件，请选择块体并创建组件");
        let _0x29b813 = await _0x2c7f9e["ui"]["form"]({
          title: "放置项目组件",
          fields: [
            {
              name: "id",
              label: "组件",
              options: _0x5b77ca["map"]((_0x4407e4) => ({
                value: _0x4407e4["id"],
                label: _0x4407e4["name"],
              })),
              value: _0x5b77ca[0x0]["id"],
            },
          ],
        });
        if (_0x29b813) {
          if (_0x229cc2["doc"]["state"] !== _0x5cfc26)
            throw Error("工程已变化，请重新选择项目组件");
          let _0x394009 = _0x229cc2["doc"]["state"]["definitions"][_0x29b813["id"]];
          if (!_0x394009) throw Error("组件定义已更改");
          ((_0x229cc2["activeDefinition"] = _0x394009),
            _0x2c7f9e["tools"]["activate"]("part", { definition: _0x394009 }));
        }
      },
    }));
  for (let _0x5ee2bc of ["move", "rotate"])
    _0x2c7f9e["registerTool"](_0x5ee2bc, (_0x2f0a6d) =>
      _0x2c7f9e["tools"]["kit"]["transformTool"](_0x2f0a6d, { mode: _0x5ee2bc }),
    );
  for (let [_0x209398, _0x3d55ba] of [
    ["line", "线段"],
    ["panel", "矩形面板"],
    ["move", "移动"],
    ["rotate", "旋转"],
  ])
    _0x2c7f9e["registerCommand"]({
      id: _0x209398,
      label: _0x3d55ba,
      execute: () => _0x2c7f9e["tools"]["activate"](_0x209398),
    });
  (_0x2c7f9e["registerTool"]("rotate-x", (_0x596f1a) =>
    _0x2c7f9e["tools"]["kit"]["transformTool"](_0x596f1a, {
      mode: "rotate",
      fixedAxis: [0x1, 0x0, 0x0],
    }),
  ),
    _0x2c7f9e["registerCommand"]({
      id: "rotate.x",
      label: "绕\x20X\x20轴旋转",
      execute: () => _0x2c7f9e["tools"]["activate"]("rotate-x"),
    }),
    _0x2c7f9e["registerTool"]("pegboard-place", (_0x3f61bb, { definition: _0x410f54 }) => {
      let _0x2cabf4 = _0x2c7f9e["THREE"],
        _0x242ba0 = _0x410f54["pegboard"],
        _0x35f718 = [];
      if (!_0x3f61bb["doc"]["state"]["entities"]["length"]) {
        let _0xd88eab = _0x3f61bb["viewport"],
          _0x48e74c = _0xd88eab["controls"]["target"],
          _0x4ae2da = _0xd88eab["camera"]["position"]["clone"]()["sub"](_0x48e74c)["normalize"](),
          _0xd62814 = Math["max"](_0x242ba0["width"], _0x242ba0["height"]) * 2.8;
        (_0xd88eab["camera"]["position"]
          ["copy"](_0x48e74c)
          ["addScaledVector"](_0x4ae2da, Math["max"](_0xd62814, 0xdc)),
          _0xd88eab["controls"]["update"](),
          _0xd88eab["updateClipping"](!0x0));
      }
      let _0x3d39d5 = () => {
          _0x3f61bb["viewport"]["clearPreview"]();
          for (let _0x15cb7e of _0x35f718) _0x15cb7e["remove"]();
          _0x35f718["length"] = 0x0;
        },
        _0x31aa92 = (_0x3371f8, _0x1dd0c1, _0x27b648) => {
          let _0x2e43bb = document["createElement"]("span"),
            _0x237805 = _0x3f61bb["viewport"]["project"](_0x1dd0c1);
          ((_0x2e43bb["className"] = "pegboard-placement-label"),
            (_0x2e43bb["dataset"]["kind"] = _0x27b648),
            (_0x2e43bb["textContent"] = _0x3371f8),
            (_0x2e43bb["style"]["left"] = _0x237805["x"] + "px"),
            (_0x2e43bb["style"]["top"] = _0x237805["y"] + "px"),
            _0x3f61bb["viewport"]["el"]["append"](_0x2e43bb),
            _0x35f718["push"](_0x2e43bb));
        },
        _0x22daf3 = (_0x4289ec) => {
          (_0x3d39d5(), _0x3f61bb["viewport"]["previewComponent"](_0x410f54, _0x4289ec));
          let _0x28f652 = new _0x2cabf4["Vector3"](
              ..._0x242ba0["centers"][0x0],
              _0x242ba0["thickness"] + 0.5,
            )["add"](_0x4289ec),
            _0x11ffc5 = _0x28f652["clone"]()["add"](
              new _0x2cabf4["Vector3"](_0x242ba0["pitchX"], 0x0, 0x0),
            ),
            _0x4bfa69 = _0x28f652["clone"]()["add"](
              new _0x2cabf4["Vector3"](0x0, _0x242ba0["pitchY"], 0x0),
            );
          (_0x242ba0["countX"] > 0x1 &&
            _0x3f61bb["viewport"]["previewLine"](_0x28f652, _0x11ffc5, 0xf5a623, {
              preserve: !0x0,
              dashed: !0x0,
            }),
            _0x242ba0["countY"] > 0x1 &&
              _0x3f61bb["viewport"]["previewLine"](_0x28f652, _0x4bfa69, 0xf5a623, {
                preserve: !0x0,
                dashed: !0x0,
                append: _0x242ba0["countX"] > 0x1,
              }),
            _0x242ba0["countX"] > 0x1 &&
              _0x31aa92(
                "X\x20" + _0x242ba0["pitchX"] + "\x20mm",
                _0x28f652["clone"]()["lerp"](_0x11ffc5, 0.5),
                "x",
              ),
            _0x242ba0["countY"] > 0x1 &&
              _0x31aa92(
                "Y\x20" + _0x242ba0["pitchY"] + "\x20mm",
                _0x28f652["clone"]()["lerp"](_0x4bfa69, 0.5),
                "y",
              ),
            _0x31aa92(
              _0x242ba0["centers"]["length"] + "\x20孔",
              _0x4289ec["clone"]()["add"](
                new _0x2cabf4["Vector3"](
                  _0x242ba0["width"] * 0.5,
                  _0x242ba0["height"] * 0.5,
                  _0x242ba0["thickness"] + 0x1,
                ),
              ),
              "count",
            ),
            _0x3f61bb["ui"]["setMeasure"](
              _0x242ba0["width"] +
                "\x20×\x20" +
                _0x242ba0["height"] +
                "\x20×\x20" +
                _0x242ba0["thickness"] +
                "\x20mm\x20·\x20" +
                _0x242ba0["centers"]["length"] +
                "\x20孔",
            ));
        };
      return {
        hint: "洞洞板：移动鼠标预览孔阵及中心距，单击左下角放置；Esc\x20取消",
        move(_0xcc4c22) {
          _0x22daf3(_0xcc4c22["point"]);
        },
        up(_0x41495c) {
          if (_0x41495c["invalidConstraint"]) throw Error(_0x41495c["label"]);
          let _0x7f0039 = _0x2c7f9e["model"]["entity"]("component", {
            name: _0x410f54["name"],
            componentId: _0x410f54["id"],
            position: _0x41495c["point"]["toArray"](),
            color: _0x365eb2(_0x242ba0["material"]),
          });
          (_0x2c7f9e["document"]["transact"]("放置洞洞板", (_0x15921c) => {
            ((_0x15921c["definitions"][_0x410f54["id"]] = _0x410f54),
              _0x15921c["entities"]["push"](_0x7f0039));
          }),
            _0x2c7f9e["document"]["select"]([_0x7f0039["id"]]),
            _0x3d39d5(),
            _0x3f61bb["input"]["activate"]("select"),
            _0x2c7f9e["ui"]["message"](
              "已放置\x20" + _0x242ba0["centers"]["length"] + "\x20孔洞洞板",
            ));
        },
        cancel: _0x3d39d5,
        deactivate: _0x3d39d5,
        suspend: _0x3d39d5,
        resume() {
          _0x3f61bb["input"]["update"]();
        },
      };
    }));
  let _0x2fa190 = () => {
      let _0x2f2744 = _0x2c7f9e["document"]["selection"](),
        _0x18d418 = _0x2c7f9e["viewport"]["app"]["doc"]["state"];
      if (_0x2f2744["length"] !== 0x1) return null;
      let _0x2b76ff = _0x18d418["entities"]["find"](
        (_0x23c454) => _0x23c454["id"] === _0x2f2744[0x0],
      );
      return _0x2b76ff &&
        ((_0x2b76ff["type"] === "component" &&
          _0x18d418["definitions"][_0x2b76ff["componentId"]]?.["pegboard"]) ||
          (["panel", "face"]["includes"](_0x2b76ff["type"]) &&
            !(_0x2b76ff["type"] === "face" && Math["abs"](_0x2b76ff["depth"]) < 1e-8)))
        ? _0x2b76ff
        : null;
    },
    _0x4297f4 = (_0x3b8c01) => {
      if (_0x3b8c01["scale"]?.["some"]((_0xe8b873) => Math["abs"](_0xe8b873 - 0x1) > 1e-8))
        throw Error("洞洞板已缩放，图纸坐标无法与实体一致；请撤销缩放或重新按参数生成");
    };
  _0x2c7f9e["registerCommand"]({
    id: "main.panel-contour",
    label: "洞洞板",
    execute: async () => {
      let _0x368e6b = _0x2c7f9e["viewport"]["app"],
        _0x214faa = () => {
          let _0x7cafae = _0x2fa190();
          if (!_0x7cafae || _0x7cafae["locked"] || _0x7cafae["hidden"]) return null;
          let _0x5500c9 =
              _0x368e6b["doc"]["state"]["definitions"][_0x7cafae["componentId"]]?.["pegboard"] ||
              null,
            _0x4dfdd5 = _0x7cafae["type"] === "face" ? _0x7cafae["polygon"] : null,
            _0xe86409 =
              _0x7cafae["type"] === "panel"
                ? _0x7cafae["size"][0x0]
                : _0x4dfdd5
                  ? Math["max"](..._0x4dfdd5["map"]((_0x4f0a2c) => _0x4f0a2c[0x0])) -
                    Math["min"](..._0x4dfdd5["map"]((_0x74daf4) => _0x74daf4[0x0]))
                  : null,
            _0x5caa3 =
              _0x7cafae["type"] === "panel"
                ? _0x7cafae["size"][0x1]
                : _0x4dfdd5
                  ? Math["max"](..._0x4dfdd5["map"]((_0x3cfa90) => _0x3cfa90[0x1])) -
                    Math["min"](..._0x4dfdd5["map"]((_0x2ac8bf) => _0x2ac8bf[0x1]))
                  : null,
            _0x127f43 =
              _0x7cafae["type"] === "panel"
                ? _0x7cafae["size"][0x2]
                : _0x7cafae["type"] === "face"
                  ? Math["abs"](_0x7cafae["depth"])
                  : null,
            _0x45828c = _0x7cafae["materialId"] || "",
            _0x721081 = _0x45828c["startsWith"]("aluminum-")
              ? "metal"
              : _0x45828c["startsWith"]("acrylic-")
                ? "acrylic"
                : "wood",
            _0xc99619 = _0x5500c9 ||
              _0x7cafae["pegboard"] || {
                width: _0xe86409,
                height: _0x5caa3,
                thickness: _0x127f43,
                material: _0x721081,
              };
          return {
            entity: _0x7cafae,
            original: _0x5500c9,
            fixedBoard: !_0x5500c9,
            initial: _0xc99619,
          };
        },
        _0x2eb796 = _0x214faa();
      await vo(
        _0x2c7f9e,
        _0x2eb796?.["initial"] || null,
        async (_0xda2e50, _0x1491fb, _0x26e4a5) => {
          if (_0x1491fb["aborted"]) return;
          let _0x570489 = _0x26e4a5 === void 0x0 ? _0x214faa() : _0x26e4a5,
            _0x263ba0 = _0x570489?.["entity"] || null,
            _0x57a6c9 = _0x570489?.["original"] || null,
            _0x3f9a80 = _0x368e6b["doc"]["state"];
          if (_0x263ba0 && !_0x57a6c9) {
            if (_0xda2e50["holeMode"] !== "through") throw Error("已有板件原位开孔目前仅支持通孔");
            let _0x50fe1d = structuredClone(_0x263ba0);
            if (
              ((_0x50fe1d["pegboard"] = _0xda2e50),
              _0x5e44d4(_0x50fe1d),
              _0x368e6b["doc"]["state"] !== _0x3f9a80)
            )
              throw Error("工程在生成期间已变化，请重新打开洞洞板");
            (_0x2c7f9e["document"]["transact"]("原位洞洞化板件", (_0x25df79) => {
              let _0x1a406e = _0x25df79["entities"]["find"](
                (_0x320338) => _0x320338["id"] === _0x263ba0["id"],
              );
              if (!_0x1a406e || _0x1a406e["locked"] || _0x1a406e["hidden"])
                throw Error("待修改的板件已变化");
              _0x1a406e["pegboard"] = _0xda2e50;
            }),
              _0x2c7f9e["document"]["select"]([_0x263ba0["id"]]),
              _0x2c7f9e["ui"]["message"](
                "已在原板原位生成\x20" +
                  _0xda2e50["centers"]["length"] +
                  "\x20孔，板件编号与配件归属保持不变",
              ));
            return;
          }
          let _0x16bf86 = await _0x44e35e(_0xda2e50);
          if (!_0x1491fb["aborted"]) {
            if (_0x368e6b["doc"]["state"] !== _0x3f9a80)
              throw Error("工程在生成期间已变化，请重新打开洞洞板");
            if (_0x263ba0) {
              let _0x595410 = _0x368e6b["doc"]["state"]["entities"]["find"](
                (_0xcabc67) => _0xcabc67["id"] === _0x263ba0["id"],
              );
              if (!_0x595410 || _0x595410["componentId"] !== _0x263ba0["componentId"])
                throw Error("待修改的洞洞板已变化");
              if (_0x595410["locked"] || _0x595410["hidden"])
                throw Error("请先解除洞洞板的锁定或隐藏，再修改参数");
              (_0x4297f4(_0x595410),
                _0x2c7f9e["document"]["transact"]("修改洞洞板", (_0x287723) => {
                  _0x287723["definitions"][_0x16bf86["id"]] = _0x16bf86;
                  let _0x54794e = _0x287723["entities"]["find"](
                    (_0x5b2c93) => _0x5b2c93["id"] === _0x263ba0["id"],
                  );
                  ((_0x54794e["componentId"] = _0x16bf86["id"]),
                    (_0x54794e["name"] = _0x16bf86["name"]),
                    (_0x54794e["color"] = _0x365eb2(_0xda2e50["material"])));
                }),
                _0x2c7f9e["document"]["select"]([_0x263ba0["id"]]),
                _0x2c7f9e["ui"]["message"](
                  "洞洞板已更新为\x20" + _0xda2e50["centers"]["length"] + "\x20孔",
                ));
            } else _0x2c7f9e["tools"]["activate"]("pegboard-place", { definition: _0x16bf86 });
          }
        },
        { fixedBoard: !!_0x2eb796?.["fixedBoard"], resolveTarget: _0x214faa },
      );
    },
  });
  for (let [_0x36def9, _0x2957c5] of [
    ["pegboard.export-dxf", "DXF"],
    ["pegboard.export-pdf", "PDF"],
  ])
    _0x2c7f9e["registerCommand"]({
      id: _0x36def9,
      label: "导出洞洞板" + _0x2957c5 + "加工图",
      execute: async () => {
        let _0x23906b = _0x2c7f9e["viewport"]["app"]["doc"]["state"],
          _0x22f25d = _0x2fa190();
        if (
          !_0x22f25d?.["pegboard"] &&
          !_0x23906b["definitions"][_0x22f25d?.["componentId"]]?.["pegboard"]
        )
          throw Error("请先选择一块洞洞板");
        let _0x19afcf = _0x23906b["definitions"][_0x22f25d["componentId"]],
          _0x2b8bb8 = _0x22f25d["pegboard"] || _0x19afcf["pegboard"],
          _0x23b874 =
            "洞洞板-" +
            _0x2b8bb8["width"] +
            "x" +
            _0x2b8bb8["height"] +
            "-" +
            _0x2b8bb8["centers"]["length"] +
            "孔",
          _0x3e31db = _0x2957c5["toLowerCase"](),
          _0x512662 = _0x23b874 + "." + _0x3e31db,
          _0x5b6897 = null;
        if (_0x22f25d["pegboard"]) {
          let _0xf8ff77 = _0x5c1dbb(_0x23906b);
          if (
            ((_0x5b6897 = _0xf8ff77["boards"]["find"](
              (_0x35c1b3) => _0x35c1b3["entityId"] === _0x22f25d["id"],
            )),
            !_0x5b6897)
          )
            throw Error(
              _0xf8ff77["issues"]["find"](
                (_0x4551aa) => _0x4551aa["entityId"] === _0x22f25d["id"],
              )?.["reason"] || "板件生产预检失败",
            );
          if (_0x2957c5 === "PDF")
            throw Error("原位板件\x20PDF\x20需包含原有异形轮廓，请使用完整板件\x20DXF");
        } else _0x4297f4(_0x22f25d);
        return _0x332000(_0x23906b, {
          format: _0x3e31db,
          name: _0x512662,
          generate: () =>
            _0x2957c5 === "PDF"
              ? { html: yo(_0x19afcf) }
              : { data: _0x22f25d["pegboard"] ? _0x4c30bf(_0x5b6897) : bo(_0x19afcf) },
          legacy: (_0x3e6c28) =>
            _0x2957c5 === "PDF"
              ? (window["desktop"]?.["exportDrawingPdf"]?.(_0x512662, _0x3e6c28["html"]) ??
                Promise["reject"](Error("PDF\x20导出需要桌面工作台")))
              : _0x2c7f9e["files"]["exportText"](_0x512662, _0x3e6c28["data"]),
        });
      },
    });
  (_0x2c7f9e["registerContextAction"]({
    id: "main.panel-contour",
    label: "修改洞洞板参数…",
    enabled: () => {
      let _0x4c3e28 = _0x2fa190();
      return !!_0x4c3e28 && !_0x4c3e28["locked"] && !_0x4c3e28["hidden"];
    },
  }),
    _0x2c7f9e["registerContextAction"]({
      id: "pegboard.export-dxf",
      label: "洞洞板\x20DXF\x20加工图",
      enabled: () => !!_0x2fa190(),
    }),
    _0x2c7f9e["registerContextAction"]({
      id: "pegboard.export-pdf",
      label: "洞洞板\x20PDF\x20加工图",
      enabled: () => !!_0x2fa190(),
    }));
}
export { dn as activate };
