import {
  a as _0x500508,
  c as _0x195f69,
  e as _0x55dd6c,
  f as _0x2578a3,
  g as _0x1dc070,
  h as _0x5f5a0c,
} from "./chunk-4A5JX5GB.js";
import { e as _0x5e775a } from "./chunk-TTIPQKQA.js";
import { a as _0xaa76b5 } from "./chunk-ENMU4R2S.js";
import { a as _0x2ca609 } from "./chunk-YKXVRXEW.js";
import {
  P as _0x535c7f,
  Ua as _0x367427,
  Wb as _0x5db7f3,
  b as _0x14d58e,
  gb as _0xfce748,
  hb as _0x30624e,
  i as _0x4fcaaa,
  ib as _0x5e2407,
  j as _0x5ee035,
  k as _0x1d764a,
  l as _0x584668,
  m as _0x50c4cb,
  n as _0x4bfafa,
  o as _0x271aeb,
  v as _0x52e586,
} from "./chunk-WOMNMX6Q.js";
import { c as _0x259e10, d as _0x2dd733, e as _0x307e2a } from "./chunk-EFCIVH6J.js";
import { a as _0x2105f4, e as _0x2e5dbf, i as _0x393443 } from "./chunk-FDZ32DBG.js";
import { e as _0x150ad0 } from "./chunk-KMEMMADF.js";
import { a as _0x9b1941 } from "./chunk-IKMDM3HU.js";
import * as _0x41b258 from "three";
function Je(_0xa4617b, _0x28227f, _0x17c8ff) {
  let _0x178ef5 = _0xa4617b["getAttribute"]("uv");
  if (!_0x178ef5) return null;
  let _0x45d394 = Array["from"](_0x178ef5["array"]);
  if (!_0x17c8ff) return _0x45d394;
  let _0x1c9868 = _0xa4617b["getAttribute"]("position"),
    _0x3de244 =
      _0xa4617b["index"]?.["array"] ||
      Array["from"]({ length: _0x1c9868["count"] }, (_0x4b230a, _0x11d2c8) => _0x11d2c8),
    _0x4f116c = new _0x41b258["Matrix3"]()["setFromMatrix4"](_0x17c8ff);
  for (let _0x17b334 = 0x0; _0x17b334 < _0x3de244["length"]; _0x17b334 += 0x3) {
    let [_0x3c9deb, _0x3bd2af, _0x1f044e] = Array["from"](
        _0x3de244["slice"](_0x17b334, _0x17b334 + 0x3),
      ),
      _0x5a5b11 = (_0xbae633) =>
        new _0x41b258["Vector3"]()
          ["fromBufferAttribute"](_0x1c9868, _0xbae633)
          ["applyMatrix4"](_0x28227f),
      _0x378fa2 = _0x5a5b11(_0x3bd2af)["sub"](_0x5a5b11(_0x3c9deb)),
      _0x412c02 = _0x5a5b11(_0x1f044e)["sub"](_0x5a5b11(_0x3c9deb)),
      _0x334129 = _0x178ef5["getX"](_0x3bd2af) - _0x178ef5["getX"](_0x3c9deb),
      _0x3d5b6f = _0x178ef5["getX"](_0x1f044e) - _0x178ef5["getX"](_0x3c9deb),
      _0x3aac8b = _0x178ef5["getY"](_0x3bd2af) - _0x178ef5["getY"](_0x3c9deb),
      _0x31ecf0 = _0x178ef5["getY"](_0x1f044e) - _0x178ef5["getY"](_0x3c9deb),
      _0x5b0790 = _0x334129 * _0x31ecf0 - _0x3d5b6f * _0x3aac8b;
    if (Math["abs"](_0x5b0790) < 1e-12) continue;
    let _0x403def = _0x378fa2["clone"]()
        ["multiplyScalar"](_0x31ecf0)
        ["addScaledVector"](_0x412c02, -_0x3aac8b)
        ["multiplyScalar"](0x1 / _0x5b0790),
      _0x373910 = _0x412c02["clone"]()
        ["multiplyScalar"](_0x334129)
        ["addScaledVector"](_0x378fa2, -_0x3d5b6f)
        ["multiplyScalar"](0x1 / _0x5b0790),
      _0x323e7b =
        _0x403def["clone"]()["applyMatrix3"](_0x4f116c)["length"]() / _0x403def["length"](),
      _0x175375 =
        _0x373910["clone"]()["applyMatrix3"](_0x4f116c)["length"]() / _0x373910["length"]();
    for (let _0x55c010 of [_0x3c9deb, _0x3bd2af, _0x1f044e])
      ((_0x45d394[_0x55c010 * 0x2] = _0x178ef5["getX"](_0x55c010) * _0x323e7b),
        (_0x45d394[_0x55c010 * 0x2 + 0x1] = _0x178ef5["getY"](_0x55c010) * _0x175375));
  }
  return _0x45d394;
}
async function Xe(
  _0x32526e,
  _0x36a6cb,
  _0x4eac4c,
  _0x3cf790,
  { matrix: _0x51fd97 = null, reusable: _0x425645 = !0x1 } = {},
) {
  if (
    !_0x36a6cb["length"] ||
    _0x36a6cb["some"](
      (_0x2a4b84) =>
        _0x2a4b84["locked"] ||
        _0x2a4b84["hidden"] ||
        !["face", "panel", "component"]["includes"](_0x2a4b84["type"]),
    )
  )
    throw Error("烘焙仅支持未锁定的面、块体、面板和组件；不包含线、参考线或尺寸");
  let _0x6b856c = _0x36a6cb["filter"](
      (_0x155840) => _0x4eac4c["definitions"][_0x155840["componentId"]]?.["kind"] === "profile",
    )["map"]((_0x1c5e63) => _0x1c5e63["id"]),
    _0x17a4b1 = [];
  if (_0x6b856c["length"]) {
    if (!_0x32526e["machining"]) throw Error("型材加工服务未就绪，拒绝烘焙原型材");
    let _0x523639 = _0x32526e["machining"]["collect"](_0x4eac4c, { ownerIds: _0x6b856c });
    if (_0x523639["issues"]["length"])
      throw Error("型材加工记录失效，拒绝烘焙：" + _0x523639["issues"][0x0]["reason"]);
    ((_0x17a4b1 = _0x523639["operations"]),
      await _0x32526e["machining"]["prepareState"](_0x4eac4c, { ownerIds: _0x6b856c }));
    for (let _0x24399b of _0x6b856c) {
      let _0x44098b = _0x36a6cb["find"]((_0x4ede51) => _0x4ede51["id"] === _0x24399b);
      if (
        _0x523639["operations"]["some"](
          (_0x202516) =>
            _0x202516["ownerEntityId"] === _0x24399b && _0x202516["geometryEffect"] === "cut",
        ) &&
        !_0x32526e["machining"]["definitionFor"](_0x44098b, _0x4eac4c)
      )
        throw Error(
          (_0x44098b["partNumber"] || _0x44098b["name"] || _0x24399b) +
            "\x20模型孔预览未完成，拒绝烘焙原型材",
        );
    }
  }
  let _0xe4f839 = _0x36a6cb["map"]((_0xafde54) =>
      _0x32526e["viewport"]["geometry"]["create"](_0xafde54, _0x4eac4c),
    ),
    _0x374320 = [],
    _0x1e7172 = {},
    _0x35768b = { materials: {}, assets: {} },
    _0x11e5d6 = new _0x41b258["Box3"](),
    _0x2e5442 = crypto["randomUUID"]();
  try {
    for (let [_0xf12326, _0x6a7aab] of _0xe4f839["entries"]()) {
      _0x6a7aab["updateMatrixWorld"](!0x0);
      let _0x52bcbc = 0x0;
      _0x6a7aab["traverse"]((_0x2de879) => {
        if (
          !_0x2de879["isMesh"] ||
          _0x2de879["isLineSegments2"] ||
          _0x2de879["userData"]["displayEdge"]
        )
          return;
        let _0x15c521 = _0x2de879["geometry"],
          _0x441671 = _0x15c521["getAttribute"]("position"),
          _0x21b117 = _0x15c521["getAttribute"]("normal"),
          _0x545d9c = _0x51fd97
            ? _0x51fd97["clone"]()["multiply"](_0x2de879["matrixWorld"])
            : _0x2de879["matrixWorld"],
          _0x591742 = new _0x41b258["Matrix3"]()["getNormalMatrix"](_0x545d9c),
          _0x2b06eb = [],
          _0x3d23d2 = [];
        for (let _0x241b53 = 0x0; _0x241b53 < _0x441671["count"]; _0x241b53++) {
          let _0x263594 = new _0x41b258["Vector3"]()
            ["fromBufferAttribute"](_0x441671, _0x241b53)
            ["applyMatrix4"](_0x545d9c);
          (_0x11e5d6["expandByPoint"](_0x263594),
            _0x2b06eb["push"](..._0x263594["toArray"]()),
            _0x21b117 &&
              _0x3d23d2["push"](
                ...new _0x41b258["Vector3"]()
                  ["fromBufferAttribute"](_0x21b117, _0x241b53)
                  ["applyNormalMatrix"](_0x591742)
                  ["toArray"](),
              ));
        }
        let _0x58e846 = _0x36a6cb[_0xf12326],
          _0x5d0a4e = _0x4eac4c["definitions"][_0x58e846["componentId"]],
          _0x362ba4 =
            (_0x2de879["userData"]["surfaceId"] &&
              _0x58e846["surfaceMaterials"]?.[_0x2de879["userData"]["surfaceId"]]) ||
            _0x58e846["partMaterials"]?.[String(_0x52bcbc)] ||
            _0x58e846["materialId"] ||
            _0x5d0a4e?.["partMaterials"]?.[String(_0x52bcbc)] ||
            _0x5d0a4e?.["materialId"],
          _0xb65383 =
            _0x362ba4 && _0x32526e["materials"]
              ? _0x32526e["materials"]["get"](_0x362ba4, {
                  ..._0x4eac4c,
                  materials: {
                    ..._0x5d0a4e?.["resources"]?.["materials"],
                    ..._0x4eac4c["materials"],
                  },
                })
              : _0x150ad0({
                  id: "custom-" + _0x2e5442 + "-" + _0x374320["length"],
                  name: _0x3cf790 + "\x20/\x20" + (_0x374320["length"] + 0x1),
                  color: "#" + _0x2de879["material"]["color"]["getHexString"](),
                  opacity: _0x2de879["material"]["opacity"],
                  metalness: _0x2de879["material"]["metalness"],
                  roughness: _0x2de879["material"]["roughness"],
                });
        if (((_0x35768b["materials"][_0xb65383["id"]] = _0xb65383), _0xb65383["textureHash"])) {
          let _0x5d6836 =
            _0x4eac4c["assets"]?.[_0xb65383["textureHash"]] ||
            _0x5d0a4e?.["resources"]?.["assets"]?.[_0xb65383["textureHash"]];
          if (!_0x5d6836) throw Error("组件贴图资产缺失");
          _0x35768b["assets"][_0xb65383["textureHash"]] = structuredClone(_0x5d6836);
        }
        _0x1e7172[String(_0x374320["length"])] = _0xb65383["id"];
        let _0x5afd8f = _0x15c521["index"]
          ? Array["from"](_0x15c521["index"]["array"])
          : Array["from"]({ length: _0x441671["count"] }, (_0x3fe1b1, _0x1a3b39) => _0x1a3b39);
        if (_0x545d9c["determinant"]() < 0x0) {
          for (let _0x5e5be0 = 0x0; _0x5e5be0 < _0x5afd8f["length"]; _0x5e5be0 += 0x3)
            [_0x5afd8f[_0x5e5be0 + 0x1], _0x5afd8f[_0x5e5be0 + 0x2]] = [
              _0x5afd8f[_0x5e5be0 + 0x2],
              _0x5afd8f[_0x5e5be0 + 0x1],
            ];
        }
        let _0x21fc7b = Je(_0x15c521, _0x2de879["matrixWorld"], _0x51fd97);
        (_0x374320["push"]({
          positions: _0x2b06eb,
          normals: _0x3d23d2,
          ...(_0x21fc7b ? { uvs: _0x21fc7b } : {}),
          indices: _0x5afd8f,
        }),
          _0x52bcbc++);
      });
    }
    if (_0x11e5d6["isEmpty"]()) throw Error("选中对象没有可转换的几何");
    let _0x2b64e2 = _0x11e5d6["min"]["clone"]();
    for (let _0x51ad64 of _0x374320)
      for (let _0x45dd88 = 0x0; _0x45dd88 < _0x51ad64["positions"]["length"]; _0x45dd88 += 0x3)
        ((_0x51ad64["positions"][_0x45dd88] -= _0x2b64e2["x"]),
          (_0x51ad64["positions"][_0x45dd88 + 0x1] -= _0x2b64e2["y"]),
          (_0x51ad64["positions"][_0x45dd88 + 0x2] -= _0x2b64e2["z"]));
    let _0x4e27d1 = _0x11e5d6["getSize"](new _0x41b258["Vector3"]())["toArray"](),
      _0x5d32cf = {
        format: "alu-display-mesh",
        version: 0x1,
        units: "mm",
        axis: "Z",
        bounds: { min: [0x0, 0x0, 0x0], max: _0x4e27d1, size: _0x4e27d1 },
        parts: _0x374320,
      },
      _0x2a99d3 = [
        ...new Uint8Array(
          await crypto["subtle"]["digest"](
            "SHA-256",
            new TextEncoder()["encode"](JSON["stringify"](_0x5d32cf)),
          ),
        ),
      ]
        ["map"]((_0x3835cc) => _0x3835cc["toString"](0x10)["padStart"](0x2, "0"))
        ["join"]("");
    return {
      definition: {
        id: _0x2e5442,
        name: _0x3cf790,
        sku: _0x3cf790,
        kind: "part",
        reusable: _0x425645,
        bounds: _0x5d32cf["bounds"],
        meshData: _0x5d32cf,
        meshHash: _0x2a99d3,
        partMaterials: _0x1e7172,
        resources: _0x35768b,
        ...(_0x17a4b1["length"] ? { machiningOperations: structuredClone(_0x17a4b1) } : {}),
      },
      anchor: _0x2b64e2,
    };
  } finally {
    for (let _0x2112a4 of _0xe4f839) _0x32526e["viewport"]["geometry"]["disposeObject"](_0x2112a4);
  }
}
async function at(_0x2ba64a, _0x15ca6c) {
  let _0x9c60b0 = [..._0x2ba64a["doc"]["selection"]],
    _0xee862a = _0x2ba64a["doc"]["snapshot"](),
    _0x4f27eb = _0xee862a["entities"]["filter"]((_0x28d333) =>
      _0x9c60b0["includes"](_0x28d333["id"]),
    );
  if (((_0x15ca6c = String(_0x15ca6c || "")["trim"]()), !_0x15ca6c)) throw Error("请输入组件名称");
  let _0x2fff40 = _0x2ba64a["doc"]["serialize"](),
    { definition: _0x473899, anchor: _0x205292 } = await Xe(
      _0x2ba64a,
      _0x4f27eb,
      _0xee862a,
      _0x15ca6c,
      { reusable: !0x0 },
    ),
    _0x40fc41 = _0x5db7f3("component", {
      name: _0x15ca6c,
      componentId: _0x473899["id"],
      position: _0x205292["toArray"](),
    });
  if (
    _0x2ba64a["doc"]["serialize"]() !== _0x2fff40 ||
    [..._0x2ba64a["doc"]["selection"]]["join"]("|") !== _0x9c60b0["join"]("|")
  )
    throw Error("创建组件期间工程或选择已更改，请重新执行");
  return (
    _0x2ba64a["doc"]["transact"]("创建组件\x20" + _0x15ca6c, (_0x1c321b) => {
      for (let _0x1838ca of _0x1c321b["entities"])
        if (_0x1838ca["type"] === "dimension") {
          for (let _0x12d896 of _0x1838ca["endpoints"])
            if (_0x9c60b0["includes"](_0x12d896["ref"]?.["entityId"])) {
              let _0x5d03dc = _0x5e775a(_0x12d896, _0xee862a)["point"];
              ((_0x12d896["point"] = _0x5d03dc["toArray"]()),
                (_0x12d896["ref"] = {
                  entityId: _0x40fc41["id"],
                  local: _0x5d03dc["sub"](_0x205292)["toArray"](),
                }));
            }
        }
      ((_0x1c321b["entities"] = _0x1c321b["entities"]["filter"](
        (_0x291feb) => !_0x9c60b0["includes"](_0x291feb["id"]),
      )),
        (_0x1c321b["definitions"][_0x473899["id"]] = _0x473899),
        Object["assign"](
          _0x1c321b["materials"],
          structuredClone(_0x473899["resources"]["materials"]),
        ),
        Object["assign"](_0x1c321b["assets"], structuredClone(_0x473899["resources"]["assets"])),
        _0x1c321b["entities"]["push"](_0x40fc41));
    }),
    _0x2ba64a["doc"]["select"]([_0x40fc41["id"]]),
    _0x473899
  );
}
var ot = {};
_0x9b1941(ot, {
  cardinalDirection: () => Le,
  constrainProfileEnd: () => be,
  drawTool: () => et,
  lengthValue: () => he,
  placeTool: () => tt,
  profileLengthValue: () => Ze,
  signedDistanceValue: () => ge,
  snapEntitiesToProfileBoundaries: () => Ne,
  transformTool: () => nt,
});
import * as _0x27b753 from "three";
import * as _0x2e6e0c from "three";
var te = class {
  constructor(_0x5aefa3, _0x8fd408) {
    ((this["view"] = _0x5aefa3),
      (this["definition"] = _0x8fd408),
      (this["object"] = null),
      (this["corner"] = null),
      (this["markers"] = []),
      (this["pairMarkers"] = []),
      (this["targetMarkers"] = []));
  }
  ["corners"]() {
    let _0x152766 = this["definition"]["bounds"] || this["definition"]["meshData"]["bounds"];
    return [
      [_0x152766["min"][0x0], _0x152766["min"][0x1]],
      [_0x152766["max"][0x0], _0x152766["min"][0x1]],
      [_0x152766["max"][0x0], _0x152766["max"][0x1]],
      [_0x152766["min"][0x0], _0x152766["max"][0x1]],
    ]["map"](([_0x2cf31b, _0x3126c2]) => new _0x2e6e0c["Vector3"](_0x2cf31b, _0x3126c2, 0x0));
  }
  ["chooseCorner"](_0x3a505d, _0xf88918) {
    if (this["corner"] !== null) return;
    if (!this["view"]["project"]) {
      this["corner"] = 0x0;
      return;
    }
    let _0x1d732d = this["corners"]()["map"]((_0x5051a3, _0x23d66e) => ({
      index: _0x23d66e,
      screen: this["view"]["project"](_0x5051a3["applyQuaternion"](_0xf88918)["add"](_0x3a505d)),
    }));
    (_0x1d732d["sort"](
      (_0x4f2e88, _0x173891) =>
        _0x4f2e88["screen"]["x"] - _0x173891["screen"]["x"] ||
        _0x173891["screen"]["y"] - _0x4f2e88["screen"]["y"] ||
        _0x4f2e88["index"] - _0x173891["index"],
    ),
      (this["corner"] = _0x1d732d["slice"](0x0, 0x2)["sort"](
        (_0x15e72f, _0x4a1651) =>
          _0x4a1651["screen"]["y"] - _0x15e72f["screen"]["y"] ||
          _0x15e72f["screen"]["x"] - _0x4a1651["screen"]["x"] ||
          _0x15e72f["index"] - _0x4a1651["index"],
      )[0x0]["index"]));
  }
  ["originAt"](_0x12f121, _0x58a072) {
    return (
      this["chooseCorner"](_0x12f121, _0x58a072),
      _0x12f121["clone"]()["sub"](this["corners"]()[this["corner"]]["applyQuaternion"](_0x58a072))
    );
  }
  ["show"](_0x5ab230, _0xecce1f, _0x24655e = "none", _0x324ecc = null, _0x35802d = !0x1) {
    if (!this["object"]) {
      let _0x1e98cd = this["definition"];
      ((this["object"] = this["view"]["geometry"]["create"](
        {
          id: "section-cursor",
          type: "component",
          componentId: _0x1e98cd["id"],
          length: 0.5,
          position: [0x0, 0x0, 0x0],
          quaternion: [0x0, 0x0, 0x0, 0x1],
        },
        { definitions: { [_0x1e98cd["id"]]: _0x1e98cd } },
        { applyMachining: !0x1 },
      )),
        this["object"]["traverse"]((_0x4371f5) => {
          (_0x4371f5["userData"]["displayEdge"] &&
            ((_0x4371f5["visible"] = !0x0),
            (_0x4371f5["material"]["depthTest"] = !0x1),
            (_0x4371f5["renderOrder"] = 0x15)),
            _0x4371f5["isMesh"] &&
              !_0x4371f5["isLineSegments2"] &&
              ((_0x4371f5["material"]["transparent"] = !0x0),
              (_0x4371f5["material"]["opacity"] = 0.94),
              (_0x4371f5["material"]["depthTest"] = !0x1),
              (_0x4371f5["material"]["depthWrite"] = !0x1),
              (_0x4371f5["renderOrder"] = 0x14)));
        }),
        this["view"]["scene"]["add"](this["object"]));
    }
    if (
      (_0x324ecc
        ? this["object"]["quaternion"]["copy"](_0x324ecc)
        : this["object"]["quaternion"]["setFromUnitVectors"](
            new _0x2e6e0c["Vector3"](0x0, 0x0, 0x1),
            _0xecce1f["clone"]()["normalize"](),
          ),
      _0x35802d && this["chooseCorner"](_0x5ab230, this["object"]["quaternion"]),
      this["object"]["position"]["copy"](
        _0x35802d ? _0x5ab230 : this["originAt"](_0x5ab230, this["object"]["quaternion"]),
      ),
      this["object"]["traverse"]((_0x95ceea) => {
        (_0x95ceea["isMesh"] &&
          !_0x95ceea["isLineSegments2"] &&
          _0x95ceea["material"]["color"]["set"](
            _0x24655e === "invalid" ? "#c51f2e" : _0x24655e === "valid" ? "#0058db" : "#24465c",
          ),
          _0x95ceea["userData"]["displayEdge"] &&
            _0x95ceea["material"]["color"]["set"](
              _0x24655e === "invalid" ? "#7a0f19" : _0x24655e === "valid" ? "#003b91" : "#132b39",
            ));
      }),
      this["object"]["updateMatrixWorld"](!0x0),
      !(typeof document > "u" || !this["view"]["el"]))
    ) {
      if (!this["markers"]["length"])
        for (let _0x1f97fb = 0x0; _0x1f97fb < 0x4; _0x1f97fb++) {
          let _0x4b9686 = document["createElement"]("span");
          ((_0x4b9686["className"] = "profile-corner-marker"),
            this["view"]["el"]["append"](_0x4b9686),
            this["markers"]["push"](_0x4b9686));
        }
      this["corners"]()["forEach"]((_0x163505, _0x47b9c6) => {
        let _0x3dcb93 = this["view"]["project"](
            _0x163505["applyQuaternion"](this["object"]["quaternion"])["add"](
              this["object"]["position"],
            ),
          ),
          _0x488389 = this["markers"][_0x47b9c6];
        ((_0x488389["style"]["left"] = _0x3dcb93["x"] + "px"),
          (_0x488389["style"]["top"] = _0x3dcb93["y"] + "px"),
          _0x488389["classList"]["toggle"]("grabbed", _0x47b9c6 === this["corner"]));
      });
    }
  }
  ["showPair"](_0x3e2b6c) {
    for (let _0x116193 of this["pairMarkers"]) _0x116193["remove"]();
    if (((this["pairMarkers"] = []), !(typeof document > "u" || !this["view"]["el"])))
      for (let _0x3e67a2 of _0x3e2b6c || []) {
        let _0x271b09 = document["createElement"]("span"),
          _0x4e3b19 = this["view"]["project"](_0x3e67a2);
        ((_0x271b09["className"] = "profile-pair-marker"),
          (_0x271b09["style"]["left"] = _0x4e3b19["x"] + "px"),
          (_0x271b09["style"]["top"] = _0x4e3b19["y"] + "px"),
          this["view"]["el"]["append"](_0x271b09),
          this["pairMarkers"]["push"](_0x271b09));
      }
  }
  ["showTarget"](_0x5afd4c) {
    if (!(typeof document > "u" || !this["view"]["el"])) {
      for (; this["targetMarkers"]["length"] > (_0x5afd4c?.["length"] || 0x0);)
        this["targetMarkers"]["pop"]()["remove"]();
      for (let _0xc23289 = 0x0; _0xc23289 < (_0x5afd4c?.["length"] || 0x0); _0xc23289++) {
        let _0x20695d = this["targetMarkers"][_0xc23289];
        _0x20695d ||
          ((_0x20695d = document["createElement"]("span")),
          (_0x20695d["className"] = "profile-target-corner-marker"),
          this["view"]["el"]["append"](_0x20695d),
          this["targetMarkers"]["push"](_0x20695d));
        let _0x374ca4 = this["view"]["project"](_0x5afd4c[_0xc23289]);
        ((_0x20695d["style"]["left"] = _0x374ca4["x"] + "px"),
          (_0x20695d["style"]["top"] = _0x374ca4["y"] + "px"));
      }
    }
  }
  ["clear"](_0x461eab = !0x0) {
    this["object"] &&
      (this["view"]["scene"]["remove"](this["object"]),
      this["view"]["geometry"]["disposeObject"](this["object"]),
      (this["object"] = null));
    for (let _0x399a99 of [...this["markers"], ...this["pairMarkers"], ...this["targetMarkers"]])
      _0x399a99["remove"]();
    ((this["markers"] = []),
      (this["pairMarkers"] = []),
      (this["targetMarkers"] = []),
      _0x461eab && (this["corner"] = null));
  }
};
import * as _0x3d28e2 from "three";
var ne = new WeakMap(),
  pe = (_0x2635b9) => new _0x3d28e2["Vector3"]()["setComponent"](_0x2635b9, 0x1);
function Ye(_0x37603c) {
  if (_0x37603c?.["category"] !== "END_CAP") return null;
  let _0x5330b2 = _0x37603c["bounds"] || _0x37603c["meshData"]?.["bounds"];
  if (!_0x5330b2) return null;
  let _0x217c50 = (_0x5330b2["min"][0x0] + _0x5330b2["max"][0x0]) / 0x2,
    _0x56e287 = (_0x5330b2["min"][0x1] + _0x5330b2["max"][0x1]) / 0x2;
  if (_0x37603c["programmatic"] === "end-cap")
    return {
      normal: new _0x3d28e2["Vector3"](0x0, 0x0, -0x1),
      point: new _0x3d28e2["Vector3"](_0x217c50, _0x56e287, 0x0),
      area:
        (_0x5330b2["max"][0x0] - _0x5330b2["min"][0x0]) *
        (_0x5330b2["max"][0x1] - _0x5330b2["min"][0x1]),
    };
  let _0x5499e9 = (_0xb3ac5a) => {
      let _0x2878cb = 0x1 / 0x0,
        _0xf97bd3 = -0x1 / 0x0,
        _0x18a33c = 0x1 / 0x0,
        _0x4cc0b7 = -0x1 / 0x0,
        _0x37b9b3 = !0x1;
      for (let _0x1e9cc2 of _0x37603c["meshData"]?.["parts"] || []) {
        let _0x3e7af1 = _0x1e9cc2["positions"];
        for (let _0x3e9db2 = 0x0; _0x3e9db2 < _0x3e7af1["length"]; _0x3e9db2 += 0x3)
          Math["abs"](_0x3e7af1[_0x3e9db2 + 0x2] - _0xb3ac5a) < 0.25 &&
            ((_0x37b9b3 = !0x0),
            _0x3e7af1[_0x3e9db2] < _0x2878cb && (_0x2878cb = _0x3e7af1[_0x3e9db2]),
            _0x3e7af1[_0x3e9db2] > _0xf97bd3 && (_0xf97bd3 = _0x3e7af1[_0x3e9db2]),
            _0x3e7af1[_0x3e9db2 + 0x1] < _0x18a33c && (_0x18a33c = _0x3e7af1[_0x3e9db2 + 0x1]),
            _0x3e7af1[_0x3e9db2 + 0x1] > _0x4cc0b7 && (_0x4cc0b7 = _0x3e7af1[_0x3e9db2 + 0x1]));
      }
      return _0x37b9b3 ? (_0xf97bd3 - _0x2878cb) * (_0x4cc0b7 - _0x18a33c) : 0x0;
    },
    _0x10b0d4 = _0x5499e9(_0x5330b2["max"][0x2]) < _0x5499e9(_0x5330b2["min"][0x2]),
    _0x578b7c =
      _0x5330b2["min"][0x2] < 0x0 && _0x5330b2["max"][0x2] > 0x0
        ? 0x0
        : _0x10b0d4
          ? _0x5330b2["max"][0x2]
          : _0x5330b2["min"][0x2];
  return {
    normal: new _0x3d28e2["Vector3"](0x0, 0x0, _0x10b0d4 ? 0x1 : -0x1),
    point: new _0x3d28e2["Vector3"](_0x217c50, _0x56e287, _0x578b7c),
    area:
      (_0x5330b2["max"][0x0] - _0x5330b2["min"][0x0]) *
      (_0x5330b2["max"][0x1] - _0x5330b2["min"][0x1]),
  };
}
function me(_0x5978f6) {
  if (ne["has"](_0x5978f6)) return ne["get"](_0x5978f6);
  let _0x36869f = Ye(_0x5978f6);
  if (_0x36869f) {
    let _0x4680d7 = [_0x36869f];
    return (ne["set"](_0x5978f6, _0x4680d7), _0x4680d7);
  }
  let _0x1ac3fb = _0x5978f6["bounds"] || _0x5978f6["meshData"]["bounds"],
    _0x294ad2 = [];
  for (let _0x16a383 = 0x0; _0x16a383 < 0x3; _0x16a383++)
    for (let _0x39828e of [-0x1, 0x1]) {
      let _0x27d7e6 = _0x39828e < 0x0 ? _0x1ac3fb["min"][_0x16a383] : _0x1ac3fb["max"][_0x16a383],
        _0x3b6fcc = 0x0;
      for (let _0x11132d of _0x5978f6["meshData"]["parts"]) {
        let _0x2d00b1 = _0x11132d["positions"],
          _0x1cd30a = _0x11132d["indices"];
        for (let _0x55de66 = 0x0; _0x55de66 < _0x1cd30a["length"]; _0x55de66 += 0x3) {
          let _0x57be46 = _0x1cd30a["slice"](_0x55de66, _0x55de66 + 0x3)["map"](
            (_0x415f8c) =>
              new _0x3d28e2["Vector3"](
                _0x2d00b1[_0x415f8c * 0x3],
                _0x2d00b1[_0x415f8c * 0x3 + 0x1],
                _0x2d00b1[_0x415f8c * 0x3 + 0x2],
              ),
          );
          _0x57be46["every"](
            (_0x2d42cc) => Math["abs"](_0x2d42cc["getComponent"](_0x16a383) - _0x27d7e6) < 0.03,
          ) &&
            (_0x3b6fcc +=
              _0x57be46[0x1]
                ["clone"]()
                ["sub"](_0x57be46[0x0])
                ["cross"](_0x57be46[0x2]["clone"]()["sub"](_0x57be46[0x0]))
                ["length"]() / 0x2);
        }
      }
      if (_0x3b6fcc > 0.5) {
        let _0x5d866e = new _0x3d28e2["Vector3"]()
          ["fromArray"](_0x1ac3fb["min"])
          ["lerp"](new _0x3d28e2["Vector3"]()["fromArray"](_0x1ac3fb["max"]), 0.5);
        (_0x5d866e["setComponent"](_0x16a383, _0x27d7e6),
          _0x294ad2["push"]({
            normal: pe(_0x16a383)["multiplyScalar"](_0x39828e),
            point: _0x5d866e,
            area: _0x3b6fcc,
          }));
      }
    }
  return (ne["set"](_0x5978f6, _0x294ad2), _0x294ad2);
}
function We(_0x32709d, _0x45e3f5, _0x4c1776) {
  let _0x3f99f3 = _0x32709d["clone"]()["normalize"](),
    _0xa6ba60 = _0x45e3f5["clone"]()["normalize"](),
    _0x55d179 = new _0x3d28e2["Quaternion"]()["setFromUnitVectors"](_0x3f99f3, _0xa6ba60);
  if (!_0x4c1776 || _0x4c1776["lengthSq"]() < 0.000001) return _0x55d179;
  let _0x2b9fe7 = _0x4c1776["clone"]()["addScaledVector"](_0xa6ba60, -_0x4c1776["dot"](_0xa6ba60));
  if (_0x2b9fe7["lengthSq"]() < 0.000001) return _0x55d179;
  _0x2b9fe7["normalize"]();
  let _0x14ce0b = (
      Math["abs"](_0x3f99f3["z"]) < 0.9
        ? new _0x3d28e2["Vector3"](0x0, 0x0, 0x1)
        : new _0x3d28e2["Vector3"](0x1, 0x0, 0x0)
    )
      ["clone"]()
      ["applyQuaternion"](_0x55d179),
    _0x4b5a52 = _0x14ce0b["addScaledVector"](_0xa6ba60, -_0x14ce0b["dot"](_0xa6ba60));
  if (_0x4b5a52["lengthSq"]() < 0.000001) return _0x55d179;
  _0x4b5a52["normalize"]();
  let _0x33b7ec = Math["atan2"](
    _0x4b5a52["clone"]()["cross"](_0x2b9fe7)["dot"](_0xa6ba60),
    _0x3d28e2["MathUtils"]["clamp"](_0x4b5a52["dot"](_0x2b9fe7), -0x1, 0x1),
  );
  return new _0x3d28e2["Quaternion"]()
    ["setFromAxisAngle"](_0xa6ba60, _0x33b7ec)
    ["multiply"](_0x55d179);
}
function Fe(_0x4f2c13, _0x74225a) {
  let _0x35f076 = new _0x3d28e2["Quaternion"](..._0x4f2c13["quaternion"]),
    _0x5033d6 = new _0x3d28e2["Vector3"](..._0x4f2c13["position"]),
    _0x21b186 = new _0x3d28e2["Vector3"](0x0, 0x0, 0x1)
      ["applyQuaternion"](_0x35f076)
      ["normalize"](),
    _0x392125 = _0x74225a["bounds"] || _0x74225a["meshData"]?.["bounds"];
  if (!_0x392125) return [];
  let _0x20b7a6 = _0x4fcaaa(_0x74225a),
    _0x26ae80 = [];
  for (let _0x39a3d2 = 0x0; _0x39a3d2 < 0x2; _0x39a3d2++)
    for (let _0x25bb71 of [-0x1, 0x1]) {
      if (!_0x20b7a6["planes"][_0x39a3d2 + ":" + _0x25bb71]) continue;
      let _0x4bf195 = _0x25bb71 > 0x0 ? _0x392125["max"][_0x39a3d2] : _0x392125["min"][_0x39a3d2],
        _0x47450d = pe(_0x39a3d2)
          ["multiplyScalar"](_0x25bb71)
          ["applyQuaternion"](_0x35f076)
          ["normalize"](),
        _0x5598cd = 0x1 - _0x39a3d2,
        _0x25df0d = _0x20b7a6[_0x39a3d2 + ":" + _0x25bb71]?.["length"]
          ? _0x20b7a6[_0x39a3d2 + ":" + _0x25bb71]
          : [{ center: (_0x392125["min"][_0x5598cd] + _0x392125["max"][_0x5598cd]) / 0x2 }];
      for (let _0x2cf657 of _0x25df0d) {
        let _0xf3b7a3 = new _0x3d28e2["Vector3"]();
        (_0xf3b7a3["setComponent"](_0x39a3d2, _0x4bf195),
          _0xf3b7a3["setComponent"](_0x5598cd, _0x2cf657["center"]),
          (_0xf3b7a3["z"] = 0x0));
        let _0x543d84 = _0xf3b7a3["applyQuaternion"](_0x35f076)["add"](_0x5033d6);
        _0x26ae80["push"]({
          e: _0x4f2c13,
          axisZ: _0x21b186,
          normal: _0x47450d,
          start: _0x543d84,
          length: _0x4f2c13["length"],
        });
      }
    }
  return _0x26ae80;
}
function $e(_0x55abe2, _0x1a973a, _0x2b8581, _0x13c153 = 0x5, _0x4249f5 = 0x0) {
  let _0x44c241 = !!(_0x1a973a?.["sliderSeries"] && _0x14d58e[_0x1a973a["sliderSeries"]]),
    _0x5a6eec = _0x1a973a?.["slotPlateSpec"]?.["kind"] === "slot-angle",
    _0x4661c2 = _0x44c241 || _0x5a6eec;
  if (!_0x1a973a?.["cornerBracketProductCode"] && !_0x4661c2 && me(_0x1a973a)["length"] < 0x2)
    return null;
  if (!_0x1a973a?.["cornerBracketProductCode"] && !_0x4661c2) {
    let _0x458c9a = me(_0x1a973a),
      _0x5d3cdb = !0x1;
    for (let _0x7181e5 = 0x0; _0x7181e5 < _0x458c9a["length"] && !_0x5d3cdb; _0x7181e5++)
      for (let _0x27d428 = _0x7181e5 + 0x1; _0x27d428 < _0x458c9a["length"]; _0x27d428++)
        Math["abs"](_0x458c9a[_0x7181e5]["normal"]["dot"](_0x458c9a[_0x27d428]["normal"])) < 0.05 &&
          (_0x5d3cdb = !0x0);
    if (!_0x5d3cdb) return null;
  }
  let _0x5b23d2 = Math["max"](_0x13c153 * 0x7, 0x2d),
    _0x50de9c = _0x2b8581["point"],
    _0x1692dc = [];
  for (let _0xd990c7 of _0x55abe2["entities"]) {
    let _0x301c76 = _0x55abe2["definitions"][_0xd990c7["componentId"]];
    if (
      _0xd990c7["hidden"] ||
      _0x301c76?.["kind"] !== "profile" ||
      !Number["isFinite"](_0xd990c7["length"]) ||
      _0xd990c7["length"] < 0xa
    )
      continue;
    let _0x9088c1 = new _0x3d28e2["Quaternion"](..._0xd990c7["quaternion"]),
      _0x35f520 = new _0x3d28e2["Vector3"](..._0xd990c7["position"]),
      _0x1a2dc9 = new _0x3d28e2["Vector3"](0x0, 0x0, 0x1)
        ["applyQuaternion"](_0x9088c1)
        ["normalize"](),
      _0x37be94 = _0x50de9c["clone"]()["sub"](_0x35f520),
      _0x535df8 = _0x3d28e2["MathUtils"]["clamp"](
        _0x37be94["dot"](_0x1a2dc9),
        0x0,
        _0xd990c7["length"],
      ),
      _0xfbf3ec = _0x35f520["clone"]()["addScaledVector"](_0x1a2dc9, _0x535df8),
      _0x454560 = _0x301c76["bounds"] || _0x301c76["meshData"]?.["bounds"],
      _0x3028ce = _0x454560
        ? Math["hypot"](
            _0x454560["max"][0x0] - _0x454560["min"][0x0],
            _0x454560["max"][0x1] - _0x454560["min"][0x1],
          ) * 0.5
        : 0x19;
    _0xfbf3ec["distanceTo"](_0x50de9c) <= _0x5b23d2 + _0x3028ce &&
      _0x1692dc["push"]({
        e: _0xd990c7,
        def: _0x301c76,
        axisZ: _0x1a2dc9,
        slots: Fe(_0xd990c7, _0x301c76),
      });
  }
  if (_0x1692dc["length"] < 0x2) return null;
  let _0x21e0fc = [],
    _0x4accc1 = Math["min"](_0x1a973a["cornerBracketSpec"]?.["armMm"] || 0x14, 0x10);
  for (let _0xd8cf26 = 0x0; _0xd8cf26 < _0x1692dc["length"]; _0xd8cf26++)
    for (let _0x43a524 = _0xd8cf26 + 0x1; _0x43a524 < _0x1692dc["length"]; _0x43a524++) {
      let _0x4065b2 = _0x1692dc[_0xd8cf26],
        _0x2d83ae = _0x1692dc[_0x43a524];
      if (!(Math["abs"](_0x4065b2["axisZ"]["dot"](_0x2d83ae["axisZ"])) > 0.05)) {
        for (let _0x4991b5 of _0x4065b2["slots"])
          if (!(Math["abs"](_0x4991b5["normal"]["dot"](_0x2d83ae["axisZ"])) < 0.98))
            for (let _0x273929 of _0x2d83ae["slots"]) {
              if (Math["abs"](_0x273929["normal"]["dot"](_0x4065b2["axisZ"])) < 0.98) continue;
              let _0x468e76 = _0x273929["start"]
                  ["clone"]()
                  ["sub"](_0x4991b5["start"])
                  ["dot"](_0x4065b2["axisZ"]),
                _0x3be14b = _0x4991b5["start"]
                  ["clone"]()
                  ["sub"](_0x273929["start"])
                  ["dot"](_0x2d83ae["axisZ"]);
              if (
                _0x468e76 < -0.5 ||
                _0x468e76 > _0x4065b2["e"]["length"] + 0.5 ||
                _0x3be14b < -0.5 ||
                _0x3be14b > _0x2d83ae["e"]["length"] + 0.5
              )
                continue;
              let _0x4d60cb = _0x4991b5["start"]
                  ["clone"]()
                  ["addScaledVector"](_0x4065b2["axisZ"], _0x468e76),
                _0x2ba8b4 = _0x273929["start"]
                  ["clone"]()
                  ["addScaledVector"](_0x2d83ae["axisZ"], _0x3be14b),
                _0x17070e = _0x4d60cb["distanceTo"](_0x2ba8b4);
              if (_0x17070e > 0x1) continue;
              let _0x3ebfe5 = _0x4d60cb["clone"]()["add"](_0x2ba8b4)["multiplyScalar"](0.5),
                _0x24b057 = _0x3ebfe5["distanceTo"](_0x50de9c);
              if (_0x24b057 > _0x5b23d2) continue;
              let _0x3a879 = _0x273929["normal"]["dot"](_0x4065b2["axisZ"]),
                _0x287ef1 = _0x4991b5["normal"]["dot"](_0x2d83ae["axisZ"]),
                _0xf56ef2 = _0x3a879 > 0x0 ? _0x4065b2["e"]["length"] - _0x468e76 : _0x468e76,
                _0x4f3875 = _0x287ef1 > 0x0 ? _0x2d83ae["e"]["length"] - _0x3be14b : _0x3be14b;
              if (_0xf56ef2 < _0x4accc1 * 0.5 || _0x4f3875 < _0x4accc1 * 0.5) continue;
              let _0x174825,
                _0x23f83c,
                _0x1898e6,
                _0x261f4b,
                _0x2f4856 = "90°\x20内角双槽吸附\x20·\x20Tab\x20切换方向";
              if (_0x44c241) {
                let _0x47d7cc = _0x14d58e[_0x1a973a["sliderSeries"]]["boreDepth"],
                  _0x5a07ac = _0x4991b5["normal"]["clone"]()["negate"]()["normalize"](),
                  _0x9a5523 = _0x273929["normal"]["clone"]()["negate"]()["normalize"](),
                  _0x545118 = _0x5a07ac["clone"]()["cross"](_0x9a5523)["normalize"]();
                ((_0x174825 = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                  new _0x3d28e2["Matrix4"]()["makeBasis"](_0x545118, _0x5a07ac, _0x9a5523),
                )),
                  (_0x1898e6 = _0x3ebfe5["clone"]()["addScaledVector"](_0x5a07ac, _0x47d7cc)));
                let _0x39b193 = _0x273929["normal"]["clone"]()["negate"]()["normalize"](),
                  _0x3d05b2 = _0x4991b5["normal"]["clone"]()["negate"]()["normalize"](),
                  _0x6ac441 = _0x39b193["clone"]()["cross"](_0x3d05b2)["normalize"]();
                ((_0x23f83c = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                  new _0x3d28e2["Matrix4"]()["makeBasis"](_0x6ac441, _0x39b193, _0x3d05b2),
                )),
                  (_0x261f4b = _0x3ebfe5["clone"]()["addScaledVector"](_0x39b193, _0x47d7cc)),
                  (_0x2f4856 = "滑块入槽吸附\x20·\x20Tab\x20切换入槽方向"));
              } else {
                if (_0x5a6eec) {
                  let _0x279909 = _0x273929["normal"]["clone"]()["normalize"](),
                    _0x516d1a = _0x4991b5["normal"]["clone"]()["normalize"](),
                    _0x15e132 = _0x279909["clone"]()["cross"](_0x516d1a)["normalize"]();
                  _0x174825 = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                    new _0x3d28e2["Matrix4"]()["makeBasis"](_0x15e132, _0x279909, _0x516d1a),
                  );
                  let _0xbeed8 = _0x516d1a["clone"](),
                    _0x19cac1 = _0x279909["clone"](),
                    _0x4a480c = _0xbeed8["clone"]()["cross"](_0x19cac1)["normalize"]();
                  ((_0x23f83c = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                    new _0x3d28e2["Matrix4"]()["makeBasis"](_0x4a480c, _0xbeed8, _0x19cac1),
                  )),
                    (_0x1898e6 = _0x3ebfe5["clone"]()),
                    (_0x261f4b = _0x3ebfe5["clone"]()),
                    (_0x2f4856 = "内置角槽入槽吸附\x20·\x20Tab\x20切换方向"));
                } else {
                  let _0x53b75e = _0x273929["normal"]["clone"]()["normalize"](),
                    _0x1116f5 = _0x4991b5["normal"]["clone"]()["normalize"](),
                    _0x390fe9 = _0x53b75e["clone"]()["cross"](_0x1116f5)["normalize"]();
                  _0x174825 = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                    new _0x3d28e2["Matrix4"]()["makeBasis"](_0x390fe9, _0x53b75e, _0x1116f5),
                  );
                  let _0x5016a7 = _0x1116f5["clone"](),
                    _0x2b3654 = _0x53b75e["clone"](),
                    _0x312e87 = _0x5016a7["clone"]()["cross"](_0x2b3654)["normalize"]();
                  if (
                    ((_0x23f83c = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                      new _0x3d28e2["Matrix4"]()["makeBasis"](_0x312e87, _0x5016a7, _0x2b3654),
                    )),
                    (_0x1898e6 = _0x3ebfe5["clone"]()),
                    (_0x261f4b = _0x3ebfe5["clone"]()),
                    !_0x1a973a["cornerBracketProductCode"])
                  ) {
                    let _0xed52c4 = _0x1a973a["bounds"] || _0x1a973a["meshData"]["bounds"],
                      _0x9b8c3 = new _0x3d28e2["Vector3"](
                        (_0xed52c4["min"][0x0] + _0xed52c4["max"][0x0]) / 0x2,
                        _0xed52c4["min"][0x1],
                        _0xed52c4["min"][0x2],
                      );
                    ((_0x1898e6 = _0x3ebfe5["clone"]()["sub"](
                      _0x9b8c3["clone"]()["applyQuaternion"](_0x174825),
                    )),
                      (_0x261f4b = _0x3ebfe5["clone"]()["sub"](
                        _0x9b8c3["clone"]()["applyQuaternion"](_0x23f83c),
                      )));
                  }
                }
              }
              let _0x444439 =
                _0x2b8581["normal"] &&
                (_0x4991b5["normal"]["dot"](_0x2b8581["normal"]) > 0.7 ||
                  _0x273929["normal"]["dot"](_0x2b8581["normal"]) > 0.7)
                  ? -0x4
                  : 0x0;
              _0x21e0fc["push"]({
                point: _0x1898e6,
                pointAlt: _0x261f4b,
                contact: _0x3ebfe5,
                normal: _0x4991b5["normal"],
                sourceNormal: new _0x3d28e2["Vector3"](0x0, 0x0, -0x1)["applyQuaternion"](
                  _0x174825,
                ),
                quaternion: _0x174825,
                quaternionAlt: _0x23f83c,
                id: _0x4065b2["e"]["id"],
                gap: _0x24b057,
                score: _0x24b057 + _0x17070e * 0x2 + _0x444439,
                kind: "corner",
                label: _0x2f4856,
              });
            }
      }
    }
  if (!_0x21e0fc["length"]) return null;
  _0x21e0fc["sort"]((_0x4ddedc, _0x14804b) => _0x4ddedc["score"] - _0x14804b["score"]);
  let _0x596915 = [];
  for (let _0xcd8bf of _0x21e0fc)
    _0x596915["some"](
      (_0x32c968) =>
        _0x32c968["contact"]["distanceTo"](_0xcd8bf["contact"]) < 0x1 &&
        Math["abs"](_0x32c968["quaternion"]["dot"](_0xcd8bf["quaternion"])) > 0.99,
    ) || _0x596915["push"](_0xcd8bf);
  let _0x1dd962 = _0x596915[_0x4249f5 % _0x596915["length"]];
  return _0x596915["length"] === 0x1 && _0x4249f5 % 0x2 === 0x1
    ? { ..._0x1dd962, point: _0x1dd962["pointAlt"], quaternion: _0x1dd962["quaternionAlt"] }
    : _0x1dd962;
}
function Ge(_0x582dcc, _0x4e68da, _0x571f9c, _0x5c6978 = 0x5, _0x28b013 = 0x0) {
  let _0x3c833f = _0x4e68da?.["angleBracketSpec"];
  if (!_0x3c833f || !Number["isFinite"](_0x3c833f["angleDeg"])) return null;
  let _0x27ea51 = _0x3c833f["angleDeg"],
    _0xe80a59 = Math["max"](_0x5c6978 * 0x8, 0x37),
    _0x1d81d5 = _0x571f9c["point"],
    _0xa93c3f = [];
  for (let _0x3e7503 of _0x582dcc["entities"]) {
    let _0xa2cf26 = _0x582dcc["definitions"][_0x3e7503["componentId"]];
    if (
      _0x3e7503["hidden"] ||
      _0xa2cf26?.["kind"] !== "profile" ||
      !Number["isFinite"](_0x3e7503["length"]) ||
      _0x3e7503["length"] < 0xa
    )
      continue;
    let _0x1ca8f3 = new _0x3d28e2["Quaternion"](..._0x3e7503["quaternion"]),
      _0x42a903 = new _0x3d28e2["Vector3"](..._0x3e7503["position"]),
      _0xf79a15 = new _0x3d28e2["Vector3"](0x0, 0x0, 0x1)
        ["applyQuaternion"](_0x1ca8f3)
        ["normalize"](),
      _0x29ecd1 = _0x1d81d5["clone"]()["sub"](_0x42a903),
      _0x5c10dd = _0x3d28e2["MathUtils"]["clamp"](
        _0x29ecd1["dot"](_0xf79a15),
        0x0,
        _0x3e7503["length"],
      ),
      _0x2ddafd = _0x42a903["clone"]()["addScaledVector"](_0xf79a15, _0x5c10dd),
      _0x5697fc = _0xa2cf26["bounds"] || _0xa2cf26["meshData"]?.["bounds"],
      _0x1b7a56 = _0x5697fc
        ? Math["hypot"](
            _0x5697fc["max"][0x0] - _0x5697fc["min"][0x0],
            _0x5697fc["max"][0x1] - _0x5697fc["min"][0x1],
          ) * 0.5
        : 0x19;
    _0x2ddafd["distanceTo"](_0x1d81d5) <= _0xe80a59 + _0x1b7a56 &&
      _0xa93c3f["push"]({
        e: _0x3e7503,
        def: _0xa2cf26,
        axisZ: _0xf79a15,
        slots: Fe(_0x3e7503, _0xa2cf26),
      });
  }
  if (_0xa93c3f["length"] < 0x2) return null;
  let _0x573d94 = [];
  for (let _0x3d38a6 = 0x0; _0x3d38a6 < _0xa93c3f["length"]; _0x3d38a6++)
    for (let _0x174095 = _0x3d38a6 + 0x1; _0x174095 < _0xa93c3f["length"]; _0x174095++) {
      let _0x272032 = _0xa93c3f[_0x3d38a6],
        _0x4e9ee5 = _0xa93c3f[_0x174095],
        _0xb873ac = _0x272032["axisZ"]["dot"](_0x4e9ee5["axisZ"]),
        _0x5b0a85 = 0x1 - _0xb873ac * _0xb873ac;
      if (_0x5b0a85 < 0.04) continue;
      let _0x1f2e09 = new _0x3d28e2["Vector3"]()
        ["crossVectors"](_0x272032["axisZ"], _0x4e9ee5["axisZ"])
        ["normalize"]();
      for (let _0x123c04 of _0x272032["slots"])
        if (!(Math["abs"](_0x123c04["normal"]["dot"](_0x1f2e09)) > 0.08))
          for (let _0xd1e8c5 of _0x4e9ee5["slots"]) {
            if (Math["abs"](_0xd1e8c5["normal"]["dot"](_0x1f2e09)) > 0.08) continue;
            let _0x40b931 = _0xd1e8c5["start"]["clone"]()["sub"](_0x123c04["start"]),
              _0x26126e =
                (_0x40b931["dot"](_0x272032["axisZ"]) -
                  _0x40b931["dot"](_0x4e9ee5["axisZ"]) * _0xb873ac) /
                _0x5b0a85,
              _0x52c48f =
                (_0x40b931["dot"](_0x272032["axisZ"]) * _0xb873ac -
                  _0x40b931["dot"](_0x4e9ee5["axisZ"])) /
                _0x5b0a85;
            if (
              _0x26126e < -0xc ||
              _0x26126e > _0x272032["e"]["length"] + 0xc ||
              _0x52c48f < -0xc ||
              _0x52c48f > _0x4e9ee5["e"]["length"] + 0xc
            )
              continue;
            let _0x74c4d1 = _0x123c04["start"]
                ["clone"]()
                ["addScaledVector"](_0x272032["axisZ"], _0x26126e),
              _0x9acc03 = _0xd1e8c5["start"]
                ["clone"]()
                ["addScaledVector"](_0x4e9ee5["axisZ"], _0x52c48f),
              _0x38ffb4 = _0x74c4d1["distanceTo"](_0x9acc03);
            if (_0x38ffb4 > 1.8) continue;
            let _0x494b02 = _0x74c4d1["clone"]()["add"](_0x9acc03)["multiplyScalar"](0.5),
              _0xdbf739 = _0x494b02["distanceTo"](_0x1d81d5);
            if (_0xdbf739 > _0xe80a59) continue;
            let _0x3e5f5a = _0x272032["axisZ"]
                ["clone"]()
                ["multiplyScalar"](
                  _0xd1e8c5["normal"]["dot"](_0x272032["axisZ"]) >= 0x0 ? 0x1 : -0x1,
                ),
              _0x8f84ed = _0x4e9ee5["axisZ"]
                ["clone"]()
                ["multiplyScalar"](
                  _0x123c04["normal"]["dot"](_0x4e9ee5["axisZ"]) >= 0x0 ? 0x1 : -0x1,
                ),
              _0x377daf =
                (Math["acos"](
                  _0x3d28e2["MathUtils"]["clamp"](_0x3e5f5a["dot"](_0x8f84ed), -0x1, 0x1),
                ) *
                  0xb4) /
                Math["PI"];
            if (Math["abs"](_0x377daf - _0x27ea51) > 8.5) continue;
            let _0x183875 = _0x3e5f5a["clone"]()["normalize"](),
              _0xf7f943 = _0x123c04["normal"]["clone"]()["normalize"](),
              _0x10e401 = _0x183875["clone"]()["cross"](_0xf7f943)["normalize"](),
              _0x20023b = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                new _0x3d28e2["Matrix4"]()["makeBasis"](_0x10e401, _0x183875, _0xf7f943),
              ),
              _0x5f3c55 = _0x8f84ed["clone"]()["normalize"](),
              _0x301104 = _0xd1e8c5["normal"]["clone"]()["normalize"](),
              _0x4a42a8 = _0x5f3c55["clone"]()["cross"](_0x301104)["normalize"](),
              _0x2c474e = new _0x3d28e2["Quaternion"]()["setFromRotationMatrix"](
                new _0x3d28e2["Matrix4"]()["makeBasis"](_0x4a42a8, _0x5f3c55, _0x301104),
              );
            _0x573d94["push"]({
              point: _0x494b02["clone"](),
              pointAlt: _0x494b02["clone"](),
              contact: _0x494b02,
              normal: _0x123c04["normal"],
              sourceNormal: new _0x3d28e2["Vector3"](0x0, 0x0, -0x1)["applyQuaternion"](_0x20023b),
              quaternion: _0x20023b,
              quaternionAlt: _0x2c474e,
              id: _0x272032["e"]["id"],
              gap: _0xdbf739,
              score: _0xdbf739 + _0x38ffb4 * 0x2 + Math["abs"](_0x377daf - _0x27ea51) * 0.4,
              kind: "corner",
              label: _0x27ea51 + "°\x20角度角码双槽吸附\x20·\x20Tab\x20翻转方向",
            });
          }
    }
  if (!_0x573d94["length"]) return null;
  _0x573d94["sort"]((_0x1382bb, _0x7a14f9) => _0x1382bb["score"] - _0x7a14f9["score"]);
  let _0x1ae31e = _0x573d94[_0x28b013 % _0x573d94["length"]];
  return _0x573d94["length"] === 0x1 && _0x28b013 % 0x2 === 0x1
    ? { ..._0x1ae31e, point: _0x1ae31e["pointAlt"], quaternion: _0x1ae31e["quaternionAlt"] }
    : _0x1ae31e;
}
function je(_0x1fea9f, _0x115fa3, _0xe23f54, _0x17b84d = 0x5, _0x44112f = 0x0) {
  if (_0x17b84d <= 0x0 || !_0xe23f54?.["point"]) return null;
  let _0x3abea7 = Ge(_0x1fea9f, _0x115fa3, _0xe23f54, _0x17b84d, _0x44112f);
  if (_0x3abea7) return _0x3abea7;
  let _0x38e2d5 = $e(_0x1fea9f, _0x115fa3, _0xe23f54, _0x17b84d, _0x44112f);
  if (_0x38e2d5) return _0x38e2d5;
  let _0x3e5d4b = _0x115fa3["bounds"] || _0x115fa3["meshData"]["bounds"],
    _0x3f05ca = null;
  for (let _0x1ea362 of _0x1fea9f["entities"]) {
    let _0x287cd4 = _0x1fea9f["definitions"][_0x1ea362["componentId"]];
    if (
      _0x1ea362["hidden"] ||
      _0x287cd4?.["kind"] !== "profile" ||
      (_0xe23f54["id"] && _0xe23f54["id"] !== _0x1ea362["id"])
    )
      continue;
    let _0x1e207e = new _0x3d28e2["Quaternion"](..._0x1ea362["quaternion"]),
      _0x4819bc = _0x1e207e["clone"]()["invert"](),
      _0x1adcd0 = new _0x3d28e2["Vector3"](..._0x1ea362["position"]),
      _0xefcfb = _0xe23f54["point"]["clone"]()["sub"](_0x1adcd0)["applyQuaternion"](_0x4819bc),
      _0x4a68b0 = _0x287cd4["bounds"] || _0x287cd4["meshData"]["bounds"],
      _0x1de20a = new _0x3d28e2["Vector3"](0x0, 0x0, 0x1)
        ["applyQuaternion"](_0x1e207e)
        ["normalize"](),
      _0x2d55fc = new _0x3d28e2["Vector3"](0x1, 0x0, 0x0)
        ["applyQuaternion"](_0x1e207e)
        ["normalize"]();
    for (let _0x5bed10 = 0x0; _0x5bed10 < 0x3; _0x5bed10++)
      for (let _0x2a91e3 of [-0x1, 0x1]) {
        let _0xe2f39a =
            _0x5bed10 === 0x2
              ? _0x2a91e3 > 0x0
                ? _0x1ea362["length"]
                : 0x0
              : _0x2a91e3 > 0x0
                ? _0x4a68b0["max"][_0x5bed10]
                : _0x4a68b0["min"][_0x5bed10],
          _0xd71031 = Math["abs"](_0xefcfb["getComponent"](_0x5bed10) - _0xe2f39a),
          _0x3c80d9 = pe(_0x5bed10)["multiplyScalar"](_0x2a91e3)["applyQuaternion"](_0x1e207e);
        if (
          _0xd71031 > _0x17b84d + 0.000001 ||
          (_0xe23f54["normal"] && _0x3c80d9["dot"](_0xe23f54["normal"]) < 0.7) ||
          [0x0, 0x1, 0x2]["some"](
            (_0x172082) =>
              _0x172082 !== _0x5bed10 &&
              (_0xefcfb["getComponent"](_0x172082) <
                (_0x172082 === 0x2 ? 0x0 : _0x4a68b0["min"][_0x172082]) - _0x17b84d ||
                _0xefcfb["getComponent"](_0x172082) >
                  (_0x172082 === 0x2 ? _0x1ea362["length"] : _0x4a68b0["max"][_0x172082]) +
                    _0x17b84d),
          )
        )
          continue;
        let _0x169137 = _0xefcfb["clone"]()["setComponent"](_0x5bed10, _0xe2f39a);
        if (_0x5bed10 === 0x2)
          ((_0x169137["x"] = (_0x4a68b0["min"][0x0] + _0x4a68b0["max"][0x0]) / 0x2),
            (_0x169137["y"] = (_0x4a68b0["min"][0x1] + _0x4a68b0["max"][0x1]) / 0x2));
        else {
          let _0xd62200 = _0x4fcaaa(_0x287cd4);
          if (!_0xd62200["planes"][_0x5bed10 + ":" + _0x2a91e3]) continue;
          let _0x3cd1f5 = 0x1 - _0x5bed10,
            _0x147d8f = _0xd62200[_0x5bed10 + ":" + _0x2a91e3];
          _0x147d8f["length"] &&
            _0x169137["setComponent"](
              _0x3cd1f5,
              _0x147d8f["reduce"]((_0x1f8782, _0x182411) =>
                Math["abs"](_0x182411["center"] - _0xefcfb["getComponent"](_0x3cd1f5)) <
                Math["abs"](_0x1f8782["center"] - _0xefcfb["getComponent"](_0x3cd1f5))
                  ? _0x182411
                  : _0x1f8782,
              )["center"],
            );
        }
        for (let _0x24b673 of me(_0x115fa3)) {
          let _0x3508e4 =
              _0x5bed10 === 0x2 && _0x115fa3["category"] === "END_CAP"
                ? _0x1e207e["clone"]()["multiply"](
                    _0x24b673["normal"]["z"] * _0x2a91e3 > 0x0
                      ? new _0x3d28e2["Quaternion"]()["setFromAxisAngle"](
                          new _0x3d28e2["Vector3"](0x1, 0x0, 0x0),
                          Math["PI"],
                        )
                      : new _0x3d28e2["Quaternion"](),
                  )
                : We(
                    _0x24b673["normal"],
                    _0x3c80d9["clone"]()["negate"](),
                    _0x5bed10 === 0x2 ? _0x2d55fc : _0x1de20a,
                  ),
            _0x1f2686 = _0x3508e4["angleTo"](new _0x3d28e2["Quaternion"]());
          _0x3508e4["premultiply"](
            new _0x3d28e2["Quaternion"]()["setFromAxisAngle"](
              _0x3c80d9,
              (_0x44112f * Math["PI"]) / 0x2,
            ),
          );
          let _0x24a0f6 = [];
          for (let _0x58c7d9 of [_0x3e5d4b["min"][0x0], _0x3e5d4b["max"][0x0]])
            for (let _0x40861f of [_0x3e5d4b["min"][0x1], _0x3e5d4b["max"][0x1]])
              for (let _0x489065 of [_0x3e5d4b["min"][0x2], _0x3e5d4b["max"][0x2]])
                _0x24a0f6["push"](
                  new _0x3d28e2["Vector3"](_0x58c7d9, _0x40861f, _0x489065)
                    ["sub"](_0x24b673["point"])
                    ["applyQuaternion"](_0x3508e4)
                    ["applyQuaternion"](_0x4819bc),
                );
          let _0x31c107 = _0x169137["clone"]();
          if (_0x5bed10 !== 0x2) {
            let _0x39ad77 = Math["min"](..._0x24a0f6["map"]((_0xdf0ada) => _0xdf0ada["z"])),
              _0x590178 = Math["max"](..._0x24a0f6["map"]((_0x498f42) => _0x498f42["z"]));
            if (_0x590178 - _0x39ad77 > _0x1ea362["length"] + 0.000001) continue;
            _0x31c107["z"] = _0x3d28e2["MathUtils"]["clamp"](
              _0x31c107["z"],
              -_0x39ad77,
              _0x1ea362["length"] - _0x590178,
            );
          }
          let _0x30d1ed = _0x31c107["applyQuaternion"](_0x1e207e)["add"](_0x1adcd0),
            _0x10de02 = _0x30d1ed["clone"]()["sub"](
              _0x24b673["point"]["clone"]()["applyQuaternion"](_0x3508e4),
            ),
            _0x4a8ea9 = _0xd71031 + _0x1f2686 * 0.05 - _0x24b673["area"] * 1e-7;
          (!_0x3f05ca || _0x4a8ea9 < _0x3f05ca["score"]) &&
            (_0x3f05ca = {
              point: _0x10de02,
              contact: _0x30d1ed,
              normal: _0x3c80d9,
              sourceNormal: _0x24b673["normal"]["clone"]()["applyQuaternion"](_0x3508e4),
              quaternion: _0x3508e4,
              id: _0x1ea362["id"],
              gap: _0xd71031,
              score: _0x4a8ea9,
              kind: "face",
              label:
                (_0x5bed10 === 0x2 ? "端面" : "外侧面\x20/\x20槽中心") +
                "\x20·\x20配件平面吸附\x20·\x20Tab\x20旋转\x2090°",
            });
        }
      }
  }
  return _0x3f05ca;
}
function Be(_0xeaeb79, _0x4bc14b, _0x25e2e4) {
  let _0x22e164 = new _0x27b753["Box3"](),
    _0x2edbde = _0x25e2e4 || new _0x27b753["Vector3"]();
  if (
    _0x4bc14b["type"] === "panel" &&
    Array["isArray"](_0x4bc14b["size"]) &&
    _0x4bc14b["size"]["length"] === 0x3
  ) {
    let _0x3e8a50 = _0x2105f4(_0x4bc14b, _0xeaeb79);
    for (let _0x196cbe of [0x0, _0x4bc14b["size"][0x0]])
      for (let _0x15af9c of [0x0, _0x4bc14b["size"][0x1]])
        for (let _0x28287d of [0x0, _0x4bc14b["size"][0x2]])
          _0x22e164["expandByPoint"](
            new _0x27b753["Vector3"](_0x196cbe, _0x15af9c, _0x28287d)
              ["applyMatrix4"](_0x3e8a50)
              ["add"](_0x2edbde),
          );
    return _0x22e164;
  }
  if (
    _0x4bc14b["type"] === "face" &&
    Array["isArray"](_0x4bc14b["polygon"]) &&
    _0x4bc14b["polygon"]["length"] >= 0x3
  ) {
    let _0x23463d = _0x2105f4(_0x4bc14b, _0xeaeb79),
      _0x45674b = Number(_0x4bc14b["depth"]) || 0x0,
      _0x2e2819 = Math["abs"](_0x45674b) > 1e-8 ? [0x0, _0x45674b] : [0x0];
    for (let [_0x1f22e7, _0x496a8f] of _0x4bc14b["polygon"])
      for (let _0x2c49a3 of _0x2e2819)
        _0x22e164["expandByPoint"](
          new _0x27b753["Vector3"](_0x1f22e7, _0x496a8f, _0x2c49a3)
            ["applyMatrix4"](_0x23463d)
            ["add"](_0x2edbde),
        );
    return _0x22e164;
  }
  if (_0x4bc14b["type"] === "component") {
    let _0x42c993 = _0xeaeb79["definitions"]?.[_0x4bc14b["componentId"]];
    if (_0x42c993?.["kind"] === "profile" && Number["isFinite"](_0x4bc14b["length"])) {
      for (let _0x2d8ae0 of [0x0, 0x1])
        for (let _0x1d741b of _0x535c7f(_0x4bc14b, _0x42c993, _0x2d8ae0))
          _0x22e164["expandByPoint"](_0x1d741b["clone"]()["add"](_0x2edbde));
      return _0x22e164;
    }
    let _0x57110b = _0x42c993?.["bounds"] || _0x42c993?.["meshData"]?.["bounds"];
    if (_0x57110b) {
      let _0x10f8d8 = _0x2105f4(_0x4bc14b, _0xeaeb79);
      for (let _0x3f0b9e of [_0x57110b["min"][0x0], _0x57110b["max"][0x0]])
        for (let _0x23b124 of [_0x57110b["min"][0x1], _0x57110b["max"][0x1]])
          for (let _0xb5873d of [_0x57110b["min"][0x2], _0x57110b["max"][0x2]])
            _0x22e164["expandByPoint"](
              new _0x27b753["Vector3"](_0x3f0b9e, _0x23b124, _0xb5873d)
                ["applyMatrix4"](_0x10f8d8)
                ["add"](_0x2edbde),
            );
      return _0x22e164;
    }
  }
  return null;
}
function Ne(
  _0x47436f,
  _0x55ec78,
  _0x4750c7,
  { excludeIds: _0x4ffb24 = [], tolerance: _0x27db26 = 0x6, axisLock: _0x2102dd = null } = {},
) {
  let _0x1b55f4 = new _0x27b753["Box3"](),
    _0x27aa08 = !0x1;
  for (let _0x354d21 of _0x55ec78 || []) {
    let _0xcdd344 = Be(_0x47436f, _0x354d21, _0x4750c7);
    _0xcdd344 && !_0xcdd344["isEmpty"]() && (_0x1b55f4["union"](_0xcdd344), (_0x27aa08 = !0x0));
  }
  if (!_0x27aa08) return null;
  let _0x3264be = new Set(_0x4ffb24),
    _0x150f30 = Math["max"](_0x27db26 || 0x5, 0x6),
    _0x5d397d = 0x23,
    _0x107eb2 = [null, null, null];
  for (let _0x44b209 of _0x47436f["entities"] || []) {
    if (
      _0x44b209["hidden"] ||
      _0x3264be["has"](_0x44b209["id"]) ||
      _0x44b209["type"] !== "component" ||
      _0x47436f["definitions"]?.[_0x44b209["componentId"]]?.["kind"] !== "profile" ||
      !Number["isFinite"](_0x44b209["length"])
    )
      continue;
    let _0x2b15a2 = Be(_0x47436f, _0x44b209, null);
    if (!(!_0x2b15a2 || _0x2b15a2["isEmpty"]()))
      for (let _0x1bafc0 = 0x0; _0x1bafc0 < 0x3; _0x1bafc0++) {
        if (_0x2102dd && Math["abs"](_0x2102dd[_0x1bafc0]) < 0.5) continue;
        let _0x19a710 = (_0x1bafc0 + 0x1) % 0x3,
          _0x31dfb8 = (_0x1bafc0 + 0x2) % 0x3,
          _0x2f1a95 =
            Math["min"](
              _0x1b55f4["max"]["getComponent"](_0x19a710),
              _0x2b15a2["max"]["getComponent"](_0x19a710),
            ) -
            Math["max"](
              _0x1b55f4["min"]["getComponent"](_0x19a710),
              _0x2b15a2["min"]["getComponent"](_0x19a710),
            ),
          _0x3a6089 =
            Math["min"](
              _0x1b55f4["max"]["getComponent"](_0x31dfb8),
              _0x2b15a2["max"]["getComponent"](_0x31dfb8),
            ) -
            Math["max"](
              _0x1b55f4["min"]["getComponent"](_0x31dfb8),
              _0x2b15a2["min"]["getComponent"](_0x31dfb8),
            );
        if (_0x2f1a95 < -_0x5d397d || _0x3a6089 < -_0x5d397d) continue;
        let _0x2da116 = _0x1b55f4["min"]["getComponent"](_0x1bafc0),
          _0x4a9f35 = _0x1b55f4["max"]["getComponent"](_0x1bafc0),
          _0x13acde = _0x2b15a2["min"]["getComponent"](_0x1bafc0),
          _0xe74061 = _0x2b15a2["max"]["getComponent"](_0x1bafc0),
          _0x3fa315 = [
            { shift: _0x13acde - _0x4a9f35, coord: _0x13acde },
            { shift: _0xe74061 - _0x2da116, coord: _0xe74061 },
            { shift: _0x13acde - _0x2da116, coord: _0x13acde },
            { shift: _0xe74061 - _0x4a9f35, coord: _0xe74061 },
          ];
        for (let _0x35e985 of _0x3fa315) {
          let _0x105f55 = Math["abs"](_0x35e985["shift"]);
          if (
            _0x105f55 <= _0x150f30 &&
            (!_0x107eb2[_0x1bafc0] || _0x105f55 < _0x107eb2[_0x1bafc0]["dist"])
          ) {
            let _0x4827db = new _0x27b753["Vector3"]();
            (_0x4827db["setComponent"](_0x1bafc0, _0x35e985["coord"]),
              _0x4827db["setComponent"](
                _0x19a710,
                (Math["max"](
                  _0x1b55f4["min"]["getComponent"](_0x19a710),
                  _0x2b15a2["min"]["getComponent"](_0x19a710),
                ) +
                  Math["min"](
                    _0x1b55f4["max"]["getComponent"](_0x19a710),
                    _0x2b15a2["max"]["getComponent"](_0x19a710),
                  )) /
                  0x2,
              ),
              _0x4827db["setComponent"](
                _0x31dfb8,
                (Math["max"](
                  _0x1b55f4["min"]["getComponent"](_0x31dfb8),
                  _0x2b15a2["min"]["getComponent"](_0x31dfb8),
                ) +
                  Math["min"](
                    _0x1b55f4["max"]["getComponent"](_0x31dfb8),
                    _0x2b15a2["max"]["getComponent"](_0x31dfb8),
                  )) /
                  0x2,
              ),
              (_0x107eb2[_0x1bafc0] = {
                shift: _0x35e985["shift"],
                dist: _0x105f55,
                contact: _0x4827db,
              }));
          }
        }
      }
  }
  let _0x4dcaa3 = _0x4750c7["clone"](),
    _0x3861f9 = null,
    _0x37f5d1 = !0x1;
  for (let _0x543017 = 0x0; _0x543017 < 0x3; _0x543017++)
    _0x107eb2[_0x543017] &&
      (_0x4dcaa3["setComponent"](
        _0x543017,
        _0x4dcaa3["getComponent"](_0x543017) + _0x107eb2[_0x543017]["shift"],
      ),
      _0x3861f9 || (_0x3861f9 = _0x107eb2[_0x543017]["contact"]),
      (_0x37f5d1 = !0x0));
  return _0x37f5d1
    ? {
        delta: _0x4dcaa3,
        snapPoint: _0x3861f9,
        snappedAxes: _0x107eb2["map"](Boolean),
        reason: "吸附型材边界",
      }
    : null;
}
function he(_0x94f546) {
  let _0xec6135 = Number(String(_0x94f546)["trim"]()["replace"](/mm$/i, ""));
  if (!Number["isFinite"](_0xec6135) || _0xec6135 <= 0x0 || _0xec6135 > 0xf4240)
    throw Error("请输入有效的毫米长度");
  return _0xec6135;
}
function Ze(_0x2d6fc4, _0x10fb03 = 0xf4240) {
  return _0x2dd733(_0x2d6fc4, { max: _0x10fb03 });
}
function ge(_0x247e1a) {
  return _0x307e2a(_0x247e1a);
}
function Le(_0x2d9e44, _0x298743 = null) {
  if (_0x298743) {
    let _0x41d339 = new _0x27b753["Vector3"](..._0x298743);
    if (_0x41d339["lengthSq"]()) return _0x41d339["normalize"]();
  }
  let _0x2ba89e = _0x2d9e44["toArray"](),
    _0xa35fcd = _0x2ba89e["reduce"](
      (_0x43a0c0, _0x1065a6, _0x198f6c) =>
        Math["abs"](_0x1065a6) > Math["abs"](_0x2ba89e[_0x43a0c0]) ? _0x198f6c : _0x43a0c0,
      0x0,
    ),
    _0x3fc7ea = new _0x27b753["Vector3"]();
  return (
    _0x3fc7ea["setComponent"](_0xa35fcd, Math["sign"](_0x2ba89e[_0xa35fcd]) || 0x1),
    _0x3fc7ea
  );
}
function be(_0x577039, _0x53b3c9, _0x138526 = null) {
  let _0x161a3c = _0x53b3c9["clone"]()["sub"](_0x577039),
    _0x39b608 = Le(_0x161a3c, _0x138526),
    _0x26954c = _0x138526
      ? _0x161a3c["dot"](_0x39b608)
      : Math["abs"](_0x161a3c["getComponent"](_0x39b608["x"] ? 0x0 : _0x39b608["y"] ? 0x1 : 0x2));
  return {
    point: _0x577039["clone"]()["addScaledVector"](_0x39b608, _0x26954c),
    direction: _0x39b608["multiplyScalar"](_0x26954c < 0x0 ? -0x1 : 0x1),
  };
}
function oe(_0x9b176b, _0x3729d9) {
  let _0x3195b6 = _0x3729d9["input"]["axis"]
    ? new _0x27b753["Vector3"](..._0x3729d9["input"]["axis"])["normalize"]()
    : null;
  if (_0x3195b6) {
    if (_0x9b176b["last"] && _0x9b176b["base"]) {
      let _0x32ee6d = _0x9b176b["last"]["clone"]()["sub"](_0x9b176b["base"])["dot"](_0x3195b6);
      if (Math["abs"](_0x32ee6d) > 0.0001)
        return _0x3195b6["multiplyScalar"](Math["sign"](_0x32ee6d));
    } else {
      if (_0x9b176b["direction"]) {
        let _0x2a890e = _0x9b176b["direction"]["dot"](_0x3195b6);
        if (Math["abs"](_0x2a890e) > 0.0001)
          return _0x3195b6["multiplyScalar"](Math["sign"](_0x2a890e));
      }
    }
    return _0x3195b6;
  }
  let _0x2b1773 =
    _0x9b176b["direction"] ||
    _0x9b176b["startConnection"]?.["normal"] ||
    _0x9b176b["last"]?.["clone"]()["sub"](_0x9b176b["base"])["normalize"]();
  if (!_0x2b1773 || _0x2b1773["length"]() < 0.1) throw Error("先用鼠标指定方向");
  return _0x2b1773["normalize"]();
}
function De(_0x596081, _0x4719f3, _0x59ddbb) {
  return _0x596081["base"]
    ["clone"]()
    ["addScaledVector"](_0x596081["direction"] || oe(_0x596081, _0x59ddbb), _0x4719f3);
}
function Ke(_0x5ed3dc, _0x16cf5e, _0x44d9b3) {
  return _0x5ed3dc["base"]["clone"]()["addScaledVector"](oe(_0x5ed3dc, _0x44d9b3), _0x16cf5e);
}
function _e(_0x124823, _0x42e629) {
  let _0x14b891 = _0x124823["viewport"],
    _0x3e542c = _0x124823["input"]?.["pointer"];
  if (!_0x14b891?.["project"] || !_0x14b891?.["setRay"] || !_0x14b891?.["camera"] || !_0x3e542c)
    return null;
  let _0x2d3fd2 = _0x14b891["project"](_0x42e629);
  if (!_0x2d3fd2) return null;
  let _0x190d0f = _0x3e542c["x"] - _0x2d3fd2["x"],
    _0x18c6c3 = _0x3e542c["y"] - _0x2d3fd2["y"],
    _0x56fd17 = Math["hypot"](_0x190d0f, _0x18c6c3);
  if (_0x56fd17 < 0xa) return null;
  let _0x46836b = (_0x1859e6) => {
      let _0x1a3c76 = _0x14b891["project"](
        _0x42e629["clone"]()["addScaledVector"](_0x1859e6, 0x64),
      );
      if (!_0x1a3c76) return 0x0;
      let _0x2d0daa = _0x1a3c76["x"] - _0x2d3fd2["x"],
        _0x11e487 = _0x1a3c76["y"] - _0x2d3fd2["y"],
        _0x459935 = Math["hypot"](_0x2d0daa, _0x11e487);
      return _0x459935 < 0x4
        ? 0x0
        : Math["abs"]((_0x190d0f * _0x2d0daa + _0x18c6c3 * _0x11e487) / (_0x56fd17 * _0x459935));
    },
    _0x51b3df = _0x46836b(new _0x27b753["Vector3"](0x0, 0x0, 0x1));
  if (_0x51b3df < 0.82) return null;
  let _0x157591 = _0x46836b(new _0x27b753["Vector3"](0x1, 0x0, 0x0)),
    _0x5b004c = _0x46836b(new _0x27b753["Vector3"](0x0, 0x1, 0x0));
  if (_0x51b3df <= Math["max"](_0x157591, _0x5b004c) + 0.06) return null;
  let _0x1abb66 = _0x14b891["camera"]["getWorldDirection"](new _0x27b753["Vector3"]());
  ((_0x1abb66["z"] = 0x0),
    _0x1abb66["lengthSq"]() < 0.000001 ? _0x1abb66["set"](0x1, 0x0, 0x0) : _0x1abb66["normalize"](),
    _0x14b891["setRay"](_0x3e542c["x"], _0x3e542c["y"]));
  let _0x16757c = _0x14b891["ray"]["ray"]["intersectPlane"](
    new _0x27b753["Plane"]()["setFromNormalAndCoplanarPoint"](_0x1abb66, _0x42e629),
    new _0x27b753["Vector3"](),
  );
  return !_0x16757c || !Number["isFinite"](_0x16757c["z"])
    ? null
    : new _0x27b753["Vector3"](_0x42e629["x"], _0x42e629["y"], _0x16757c["z"]);
}
function et(
  _0xfba263,
  { mode: _0x141a57 = "line", definition: _0x5dc915 = null, freeDirection: _0x187530 = !0x1 } = {},
) {
  let _0x2d8e76 = _0x141a57 === "profile" ? new te(_0xfba263["viewport"], _0x5dc915) : null,
    _0x2f3907 = { axis: null },
    _0x3f4446 = 0x0,
    _0x51ee8b = null,
    _0x28ce14 = (_0x15e76f) =>
      _0x3f4446 % 0x4
        ? _0x15e76f["clone"]()["multiply"](
            new _0x27b753["Quaternion"]()["setFromAxisAngle"](
              new _0x27b753["Vector3"](0x0, 0x0, 0x1),
              ((_0x3f4446 % 0x4) * Math["PI"]) / 0x2,
            ),
          )
        : _0x15e76f,
    _0x1b121a = {
      base: null,
      last: null,
      freeDirection: _0x187530,
      preferFace: _0x141a57 === "profile",
      hint:
        _0x141a57 === "profile"
          ? _0x187530
            ? "自由方向\x20·\x20点击起点和终点\x20·\x20Tab\x20切换横/竖放；可输入长度"
            : "点击型材面或起点\x20→\x20沿三轴延伸\x20·\x20Tab\x20切换横/竖放；末端进入吸附距离时贴合目标面"
          : "点击第一个点，再点击第二个点；可直接输入尺寸",
      key(_0x2a6e48) {
        return _0x141a57 !== "profile" || _0x2a6e48["key"] !== "Tab"
          ? !0x1
          : (_0x2a6e48["preventDefault"](),
            (_0x3f4446 = (_0x3f4446 + (_0x2a6e48["shiftKey"] ? 0x3 : 0x1)) % 0x4),
            _0x51ee8b && _0x1b121a["move"](_0x51ee8b),
            _0xfba263["ui"]["message"]?.("已切换型材截面朝向（" + _0x3f4446 * 0x5a + "°）"),
            !0x0);
      },
      get inferenceAxis() {
        return (
          !_0x187530 &&
          _0x1b121a["base"] &&
          (_0x1b121a["startContact"] && _0xfba263["input"]["axis"]
            ? _0xfba263["input"]["axis"]
            : _0x1b121a["startConnection"]?.["normal"]["toArray"]())
        );
      },
      get softAxis() {
        return _0x141a57 === "profile" &&
          !_0x187530 &&
          _0x1b121a["base"] &&
          !_0x1b121a["startConnection"] &&
          !_0xfba263["input"]["axis"]
          ? _0x2f3907
          : null;
      },
      get plane() {
        return _0x141a57 === "profile" &&
          _0x187530 &&
          _0x1b121a["base"] &&
          !_0xfba263["input"]["axis"]
          ? new _0x27b753["Plane"]()["setFromNormalAndCoplanarPoint"](
              _0xfba263["viewport"]["camera"]["getWorldDirection"](new _0x27b753["Vector3"]()),
              _0x1b121a["base"],
            )
          : null;
      },
      up(_0x5dd8e6) {
        if (_0x1b121a["base"] && _0x5dd8e6["invalidConstraint"]) throw Error(_0x5dd8e6["label"]);
        if (!_0x1b121a["base"]) {
          if ((_0x1b121a["move"](_0x5dd8e6), _0x1b121a["preventCommit"]))
            throw Error(_0x1b121a["faceSnap"]?.["label"] || "当前连接位置不可放置");
          let _0x50ed06 = _0x1b121a["hoverJoint"] || _0x12f54f(_0x5dd8e6);
          if (
            _0x141a57 === "profile" &&
            _0xfba263["input"]["snap"] &&
            _0x5dd8e6["id"] &&
            _0xfba263["doc"]["state"]["definitions"][
              _0xfba263["doc"]["state"]["entities"]["find"](
                (_0x43f382) => _0x43f382["id"] === _0x5dd8e6["id"],
              )?.["componentId"]
            ]?.["kind"] === "profile" &&
            !_0x50ed06
          )
            throw Error("此面没有可匹配的平面或槽位，请选择其他连接面");
          let _0xb56e = _0x50ed06?.["kind"] === "end-side-start";
          ((_0x1b121a["base"] = (_0x50ed06?.["point"] || _0x5dd8e6["point"])["clone"]()),
            (_0x1b121a["anchorIsOrigin"] = !!_0x50ed06),
            (_0x1b121a["freeCornerJoint"] = _0x187530 || !_0xb56e ? null : _0x50ed06),
            (_0x1b121a["startConnection"] = _0x187530 || _0xb56e ? null : _0x50ed06),
            (_0x1b121a["startContact"] =
              _0x50ed06?.["faceAxis"] === 0x2
                ? {
                    joint: _0x50ed06,
                    targetId: _0x50ed06["id"],
                    targetEnd: _0x50ed06["targetEnd"] ?? (_0x50ed06["faceSign"] > 0x0 ? 0x1 : 0x0),
                  }
                : null),
            (_0x1b121a["direction"] =
              _0x187530 || _0xb56e ? null : _0x50ed06?.["normal"]["clone"]()),
            (_0x1b121a["profileQuaternion"] = _0x187530
              ? null
              : _0x50ed06?.["quaternion"]["clone"]()),
            (_0x1b121a["faceSnap"] = null),
            (_0x1b121a["snapFeedback"] = null),
            (_0x1b121a["coplanarTargetId"] = null),
            (_0x1b121a["targetCorners"] = []),
            _0x2d8e76?.["showTarget"]([]),
            (_0x2f3907["axis"] = null));
          return;
        }
        let _0x16a48a =
          _0x141a57 === "profile" ? _0x286152(_0x5dd8e6["point"], _0x5dd8e6) : _0x5dd8e6["point"];
        if (_0x1b121a["preventCommit"])
          throw Error(_0x1b121a["faceSnap"]?.["label"] || "此端面沿所选方向无法形成接触");
        _0x3458dd(_0x16a48a);
      },
      move(_0x18d642) {
        _0x51ee8b = _0x18d642;
        let _0x2b5589 = _0x1b121a["base"] ? null : _0x2ee292(_0x18d642);
        ((_0x1b121a["hoverJoint"] = _0x2b5589),
          (_0x1b121a["connectionBlocked"] =
            _0x141a57 === "profile" &&
            !_0x1b121a["base"] &&
            _0xfba263["input"]["snap"] &&
            !!_0x18d642["id"] &&
            _0xfba263["doc"]["state"]["definitions"][
              _0xfba263["doc"]["state"]["entities"]["find"](
                (_0x561b92) => _0x561b92["id"] === _0x18d642["id"],
              )?.["componentId"]
            ]?.["kind"] === "profile" &&
            !_0x2b5589),
          _0x1b121a["connectionBlocked"] && (_0x18d642["label"] = "此处无匹配连接面"));
        let _0x117e4c =
          _0x1b121a["base"] && _0x141a57 === "profile"
            ? _0x286152(_0x18d642["point"], _0x18d642)
            : (_0x2b5589?.["point"] || _0x18d642["point"])["clone"]();
        if (((_0x1b121a["last"] = _0x117e4c), _0x2d8e76)) {
          _0x1b121a["base"] ||
            ((_0x1b121a["faceSnap"] = _0x2b5589),
            _0x2b5589 && _0x2b5589["kind"] === "face" && _0x2b5589["faceAxis"] !== 0x2 && _0x5dc915
              ? ((_0xfba263["viewport"]["previewProfileDefinition"] = _0x5dc915),
                (_0xfba263["viewport"]["previewProfileEntity"] = {
                  id: "preview-hover",
                  type: "component",
                  componentId: _0x5dc915["id"],
                  position: _0x2b5589["point"]["toArray"](),
                  quaternion: _0x28ce14(_0x2b5589["quaternion"])["toArray"](),
                  length: 0xa,
                }))
              : _0xfba263["viewport"]["previewProfileEntity"]?.["id"] === "preview-hover" &&
                ((_0xfba263["viewport"]["previewProfileEntity"] = null),
                (_0xfba263["viewport"]["previewProfileDefinition"] = null)));
          let _0x2caa50 = _0x1b121a["base"]
            ? _0x378914(_0x1b121a["previewBase"] || _0x1b121a["base"], _0x117e4c)
            : null;
          _0x2caa50 &&
            !_0x1b121a["preventCommit"] &&
            (_0x1b121a["faceSnap"] = { point: _0x2caa50["point"], label: _0x2caa50["reason"] });
          let _0x163d35 = _0x2b5589?.["quaternion"]
            ? _0x28ce14(_0x2b5589["quaternion"])
            : _0x28ce14(new _0x27b753["Quaternion"]());
          (_0x2d8e76["show"](
            _0x117e4c,
            _0x1b121a["direction"] ||
              _0x2b5589?.["normal"] ||
              new _0x27b753["Vector3"](0x0, 0x0, 0x1),
            _0x1b121a["connectionBlocked"] ||
              _0x1b121a["preventCommit"] ||
              _0x2caa50?.["state"] === "invalid"
              ? "invalid"
              : _0x2b5589 || _0x2caa50?.["state"] === "valid"
                ? "valid"
                : "none",
            _0x1b121a["profileQuaternion"] || _0x163d35,
            !!_0x1b121a["base"] || !!_0x2b5589,
          ),
            _0x2d8e76["showTarget"](_0x1b121a["base"] ? [] : _0x1b121a["targetCorners"]),
            _0x2d8e76["showPair"](_0x2b5589?.["cornerPairs"]));
        }
        _0x1b121a["base"] &&
          (_0x141a57 === "profile"
            ? _0xfba263["viewport"]["previewComponent"](
                _0x5dc915,
                _0x1b121a["previewBase"] || _0x1b121a["base"],
                _0x117e4c,
                _0x1b121a["profileQuaternion"],
              )
            : _0xfba263["viewport"]["previewLine"](_0x1b121a["base"], _0x117e4c),
          _0xfba263["ui"]["setMeasure"](
            _0x1b121a["base"]["distanceTo"](_0x117e4c)["toFixed"](0x2),
          ));
      },
      value(_0x2419bb) {
        if (!_0x1b121a["base"]) throw Error("请先选择起点");
        if (_0x141a57 === "panel" && _0x2419bb["includes"](",")) {
          let [_0xc93135, _0x119eb2] = _0x2419bb["split"](",")["map"](he);
          _0x3458dd(
            _0x1b121a["base"]
              ["clone"]()
              ["add"](new _0x27b753["Vector3"](_0xc93135, _0x119eb2, 0x0)),
          );
        } else {
          if (_0x141a57 === "profile") {
            let _0x4fe1ae = Ze(_0x2419bb, _0x5dc915?.["maxLength"] || 0xf4240),
              _0x5c75b8 = _0x286152(De(_0x1b121a, _0x4fe1ae, _0xfba263), {
                kind: "numeric",
                length: _0x4fe1ae,
              });
            if (_0x1b121a["preventCommit"])
              throw Error(_0x1b121a["faceSnap"]?.["label"] || "此端面沿所选方向无法形成接触");
            _0x3458dd(_0x5c75b8);
          } else _0x3458dd(De(_0x1b121a, he(_0x2419bb), _0xfba263));
        }
      },
      cancel() {
        ((_0x1b121a["coplanarTargetId"] = null),
          (_0x1b121a["snapFeedback"] = null),
          _0xfba263["viewport"]["clearProfileSnapFeedback"](),
          _0xfba263["viewport"]["clearPreview"](),
          _0x2d8e76?.["clear"]());
      },
      deactivate() {
        ((_0x1b121a["coplanarTargetId"] = null),
          (_0x1b121a["snapFeedback"] = null),
          _0xfba263["viewport"]["clearProfileSnapFeedback"](),
          _0x2d8e76?.["clear"]());
      },
      suspend() {
        ((_0x1b121a["snapFeedback"] = null),
          _0xfba263["viewport"]["clearProfileSnapFeedback"](),
          _0x2d8e76?.["clear"](!0x1));
      },
    };
  function _0x53e59c(_0x3b0ff3) {
    let _0x2939a8 = _0x1b121a["startContact"],
      _0x415c83 = _0xfba263["doc"]["state"]["entities"]["find"](
        (_0x3f4e2a) => _0x3f4e2a["id"] === _0x2939a8["targetId"],
      ),
      _0x5d1c60 = _0xfba263["doc"]["state"]["definitions"][_0x415c83?.["componentId"]];
    if (!_0x415c83 || _0x415c83["hidden"] || _0x5d1c60?.["kind"] !== "profile") return null;
    let _0xcecd26 = new _0x27b753["Quaternion"](..._0x415c83["quaternion"]),
      _0xff5a92 = new _0x27b753["Vector3"](0x0, 0x0, _0x2939a8["targetEnd"] ? 0x1 : -0x1)[
        "applyQuaternion"
      ](_0xcecd26),
      _0xe442ca = _0x3b0ff3["dot"](_0xff5a92);
    if (_0xe442ca > 0.9999) {
      let _0x2c8bf2 = new _0x27b753["Vector3"](
        0x0,
        0x0,
        _0x2939a8["targetEnd"] ? _0x415c83["length"] : 0x0,
      )
        ["applyQuaternion"](_0xcecd26)
        ["add"](new _0x27b753["Vector3"](..._0x415c83["position"]));
      return _0x5ee035(_0x415c83, _0x5d1c60, _0x5dc915, _0x2c8bf2, _0xff5a92, _0x3b0ff3);
    }
    if (Math["abs"](_0xe442ca) > 0.0001) return null;
    let _0x26debb = _0x3b0ff3["clone"]()["applyQuaternion"](_0xcecd26["clone"]()["invert"]()),
      _0x5972ea =
        Math["abs"](_0x26debb["x"]) > 0.9999
          ? 0x0
          : Math["abs"](_0x26debb["y"]) > 0.9999
            ? 0x1
            : -0x1;
    if (_0x5972ea < 0x0) return null;
    let _0x202cd6 = _0x5d1c60["bounds"] || _0x5d1c60["meshData"]?.["bounds"];
    if (!_0x202cd6) return null;
    let _0x466430 = new _0x27b753["Vector3"](
      0x0,
      0x0,
      _0x2939a8["targetEnd"] ? _0x415c83["length"] : 0x0,
    );
    return (
      _0x466430["setComponent"](
        _0x5972ea,
        _0x26debb["getComponent"](_0x5972ea) > 0x0
          ? _0x202cd6["min"][_0x5972ea]
          : _0x202cd6["max"][_0x5972ea],
      ),
      _0x466430["setComponent"](
        0x1 - _0x5972ea,
        (_0x202cd6["min"][0x1 - _0x5972ea] + _0x202cd6["max"][0x1 - _0x5972ea]) / 0x2,
      ),
      _0x1d764a(
        _0x415c83,
        _0x5d1c60,
        _0x5dc915,
        _0x466430["applyQuaternion"](_0xcecd26)["add"](
          new _0x27b753["Vector3"](..._0x415c83["position"]),
        ),
        _0x3b0ff3,
      )
    );
  }
  function _0x12f54f(_0x169c75) {
    if (_0x141a57 !== "profile" || !_0xfba263["input"]["snap"])
      return ((_0x1b121a["targetCornerTargetId"] = null), null);
    let _0x1fe81f = _0xfba263["input"]["axis"]
      ? new _0x27b753["Vector3"](..._0xfba263["input"]["axis"])
      : null;
    if (_0x169c75?.["kind"] === "profile-midpoint" && _0x169c75["id"] && _0x169c75["normal"]) {
      _0x1b121a["targetCornerTargetId"] = null;
      let _0x31b328 = _0xfba263["doc"]["state"]["entities"]["find"](
          (_0x5e3fc2) => _0x5e3fc2["id"] === _0x169c75["id"],
        ),
        _0x3cb30e = _0xfba263["doc"]["state"]["definitions"][_0x31b328?.["componentId"]];
      if (_0x3cb30e?.["kind"] === "profile")
        return _0x5ee035(
          _0x31b328,
          _0x3cb30e,
          _0x5dc915,
          _0x169c75["point"],
          _0x169c75["normal"],
          _0x1fe81f,
          _0xfba263["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
        );
    }
    if (_0x187530) _0x1b121a["targetCorners"] = [];
    else {
      let _0x48370b = _0x1fe81f || new _0x27b753["Vector3"](0x0, 0x0, 0x1),
        _0x2ccfe4 = new _0x27b753["Quaternion"]()["setFromUnitVectors"](
          new _0x27b753["Vector3"](0x0, 0x0, 0x1),
          _0x48370b["clone"]()["normalize"](),
        ),
        _0x576917 = _0xfba263["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
        _0x394770 = _0x2ccfe4["clone"](),
        _0x5755df = _0x2d8e76["originAt"](_0x169c75["point"], _0x394770),
        _0x283b69 = _0x584668(
          _0xfba263["viewport"],
          _0x5dc915,
          _0x5755df,
          _0x394770,
          _0x2d8e76["corner"],
          _0x48370b,
          _0xfba263["input"]["pointer"]["x"],
          _0xfba263["input"]["pointer"]["y"],
          _0x576917,
        );
      if (
        (_0x283b69["targetId"] !== _0x1b121a["targetCornerTargetId"] &&
          ((_0x2d8e76["corner"] = null),
          (_0x1b121a["targetCornerTargetId"] = _0x283b69["targetId"]),
          (_0x5755df = _0x2d8e76["originAt"](_0x169c75["point"], _0x394770)),
          (_0x283b69 = _0x584668(
            _0xfba263["viewport"],
            _0x5dc915,
            _0x5755df,
            _0x394770,
            _0x2d8e76["corner"],
            _0x48370b,
            _0xfba263["input"]["pointer"]["x"],
            _0xfba263["input"]["pointer"]["y"],
            _0x576917,
          ))),
        (_0x1b121a["targetCorners"] = _0x283b69["targetCorners"]),
        _0x283b69["joint"])
      )
        return _0x283b69["joint"];
      for (let _0x3061d9 = 0x1; _0x3061d9 < 0x4; _0x3061d9++)
        if (
          ((_0x394770 = _0x2ccfe4["clone"]()["multiply"](
            new _0x27b753["Quaternion"]()["setFromAxisAngle"](
              new _0x27b753["Vector3"](0x0, 0x0, 0x1),
              (_0x3061d9 * Math["PI"]) / 0x2,
            ),
          )),
          (_0x5755df = _0x2d8e76["originAt"](_0x169c75["point"], _0x394770)),
          (_0x283b69 = _0x584668(
            _0xfba263["viewport"],
            _0x5dc915,
            _0x5755df,
            _0x394770,
            _0x2d8e76["corner"],
            _0x48370b,
            _0xfba263["input"]["pointer"]["x"],
            _0xfba263["input"]["pointer"]["y"],
            _0x576917,
          )),
          _0x283b69["joint"])
        )
          return ((_0x1b121a["targetCorners"] = _0x283b69["targetCorners"]), _0x283b69["joint"]);
    }
    let _0x55a2d6 = _0x4bfafa(
      _0xfba263["viewport"],
      _0x5dc915,
      _0xfba263["input"]["pointer"]["x"],
      _0xfba263["input"]["pointer"]["y"],
      _0x1fe81f,
    );
    if (_0x55a2d6) return _0x55a2d6;
    if (!_0x187530 && _0x169c75?.["point"]) {
      let _0x16202f = (_0x1fe81f || new _0x27b753["Vector3"](0x0, 0x0, 0x1))
          ["clone"]()
          ["normalize"](),
        _0xc5493 = new _0x27b753["Quaternion"]()["setFromUnitVectors"](
          new _0x27b753["Vector3"](0x0, 0x0, 0x1),
          _0x16202f,
        ),
        _0x520da9 = _0xfba263["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
        _0x1c288f = _0x5dc915["bounds"] || _0x5dc915["meshData"]?.["bounds"];
      if (_0x1c288f) {
        let _0x3dd416 = null;
        for (let _0x522098 of _0xfba263["doc"]["state"]["entities"]) {
          if (_0x522098["hidden"] || !Number["isFinite"](_0x522098["length"])) continue;
          let _0x399316 = _0xfba263["doc"]["state"]["definitions"][_0x522098["componentId"]];
          if (_0x399316?.["kind"] !== "profile") continue;
          let _0x44efa4 = _0x399316["bounds"] || _0x399316["meshData"]?.["bounds"];
          if (!_0x44efa4) continue;
          let _0x31c220 = new _0x27b753["Quaternion"](..._0x522098["quaternion"]),
            _0x5c6249 = new _0x27b753["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x31c220);
          if (Math["abs"](_0x5c6249["dot"](_0x16202f)) < 0.999) continue;
          let _0x440288 = new _0x27b753["Vector3"](..._0x522098["position"]),
            _0x4234d3 = _0x31c220["clone"]()["invert"](),
            _0x593635 =
              _0x5c6249["dot"](_0x16202f) > 0x0
                ? _0x31c220["clone"]()
                : _0x31c220["clone"]()["multiply"](
                    new _0x27b753["Quaternion"]()["setFromAxisAngle"](
                      new _0x27b753["Vector3"](0x1, 0x0, 0x0),
                      Math["PI"],
                    ),
                  ),
            _0x3d7f5b = _0x2d8e76["originAt"](_0x169c75["point"], _0x593635)
              ["clone"]()
              ["sub"](_0x440288)
              ["applyQuaternion"](_0x4234d3);
          if (_0x3d7f5b["z"] < -_0x520da9 || _0x3d7f5b["z"] > _0x522098["length"] + _0x520da9)
            continue;
          let _0x38ca72 = (_0x1c288f["max"][0x0] - _0x1c288f["min"][0x0]) / 0x2,
            _0x36c6c1 = (_0x1c288f["max"][0x1] - _0x1c288f["min"][0x1]) / 0x2,
            _0x49e27c = (_0x1c288f["min"][0x0] + _0x1c288f["max"][0x0]) / 0x2,
            _0x4b0471 = (_0x1c288f["min"][0x1] + _0x1c288f["max"][0x1]) / 0x2,
            _0x29f54d = (_0x44efa4["min"][0x0] + _0x44efa4["max"][0x0]) / 0x2,
            _0x58cc36 = (_0x44efa4["min"][0x1] + _0x44efa4["max"][0x1]) / 0x2,
            _0x56e95a = [
              {
                k: 0x0,
                sign: 0x1,
                targetX: _0x44efa4["max"][0x0] + _0x38ca72 - _0x49e27c,
                targetY: _0x58cc36 - _0x4b0471,
              },
              {
                k: 0x0,
                sign: -0x1,
                targetX: _0x44efa4["min"][0x0] - _0x38ca72 - _0x49e27c,
                targetY: _0x58cc36 - _0x4b0471,
              },
              {
                k: 0x1,
                sign: 0x1,
                targetX: _0x29f54d - _0x49e27c,
                targetY: _0x44efa4["max"][0x1] + _0x36c6c1 - _0x4b0471,
              },
              {
                k: 0x1,
                sign: -0x1,
                targetX: _0x29f54d - _0x49e27c,
                targetY: _0x44efa4["min"][0x1] - _0x36c6c1 - _0x4b0471,
              },
            ];
          for (let _0x31b66d of _0x56e95a) {
            let _0x277e74 = _0x31b66d["targetX"] - _0x3d7f5b["x"],
              _0x10c01b = _0x31b66d["targetY"] - _0x3d7f5b["y"],
              _0x52fa24 = _0x31b66d["k"] === 0x0 ? Math["abs"](_0x277e74) : Math["abs"](_0x10c01b),
              _0x2eba02 = _0x31b66d["k"] === 0x0 ? Math["abs"](_0x10c01b) : Math["abs"](_0x277e74);
            if (_0x52fa24 > _0x520da9 || _0x2eba02 > _0x520da9 + Math["max"](_0x38ca72, _0x36c6c1))
              continue;
            let _0xeea7cb = _0x3d7f5b["clone"]();
            (_0x31b66d["k"] === 0x0
              ? ((_0xeea7cb["x"] = _0x31b66d["targetX"]),
                Math["abs"](_0x10c01b) <= _0x520da9
                  ? (_0xeea7cb["y"] = _0x31b66d["targetY"])
                  : (_0xeea7cb["y"] = Math["round"](_0xeea7cb["y"] * 0x2) / 0x2))
              : ((_0xeea7cb["y"] = _0x31b66d["targetY"]),
                Math["abs"](_0x277e74) <= _0x520da9
                  ? (_0xeea7cb["x"] = _0x31b66d["targetX"])
                  : (_0xeea7cb["x"] = Math["round"](_0xeea7cb["x"] * 0x2) / 0x2)),
              Math["abs"](_0xeea7cb["z"]) <= _0x520da9
                ? (_0xeea7cb["z"] = 0x0)
                : Math["abs"](_0xeea7cb["z"] - _0x522098["length"]) <= _0x520da9
                  ? (_0xeea7cb["z"] = _0x522098["length"])
                  : (_0xeea7cb["z"] = Math["round"](_0xeea7cb["z"] * 0x2) / 0x2));
            let _0x4e3e8 = _0x52fa24 + _0x2eba02 * 0.25;
            if (!_0x3dd416 || _0x4e3e8 < _0x3dd416["score"]) {
              let _0x26aef1 = _0xeea7cb["applyQuaternion"](_0x31c220)["add"](_0x440288);
              _0x3dd416 = {
                score: _0x4e3e8,
                point: _0x26aef1,
                quaternion: _0x593635,
                normal: _0x16202f["clone"](),
                id: _0x522098["id"],
                kind: "parallel-side",
                label: "并排侧面贴合",
                marker: !0x0,
              };
            }
          }
        }
        if (_0x3dd416) return _0x3dd416;
      }
    }
    return null;
  }
  function _0x2ee292(_0x29f7e3) {
    ((_0x1b121a["preventCommit"] = !0x1),
      (_0x1b121a["snapFeedback"] = null),
      (_0x1b121a["targetCorners"] = []));
    let _0x405ffe = _0x12f54f(_0x29f7e3);
    return _0x405ffe
      ? _0x405ffe["kind"] === "end-side-start"
        ? ((_0x1b121a["snapFeedback"] = _0x405ffe), _0x405ffe)
        : (_0x405ffe["faceAxis"] === 0x2 &&
            (_0x1b121a["snapFeedback"] = {
              alignmentKind: "end",
              targetId: _0x405ffe["id"],
              neighborId: _0x405ffe["id"],
              neighborEnd: _0x405ffe["faceSign"] > 0x0 ? 0x1 : 0x0,
            }),
          _0x405ffe)
      : null;
  }
  function _0x286152(_0x372b76, _0x1d2530 = null) {
    _0x1b121a["preventCommit"] = !0x1;
    let _0x27dce4 = _0xfba263["input"]["axis"],
      _0x5b0dd8 =
        _0x1b121a["startContact"]?.["joint"]["normal"] || _0x1b121a["startConnection"]?.["normal"],
      _0x18c8af = _0x27dce4 || _0x5b0dd8?.["toArray"](),
      _0x42d5a6 =
        !_0x18c8af && !_0x187530 && _0x1d2530?.["kind"] !== "numeric"
          ? _e(_0xfba263, _0x1b121a["base"])
          : null,
      _0x3da612 =
        _0x1d2530?.["kind"] === "numeric"
          ? _0x1b121a["base"]
              ["clone"]()
              ["addScaledVector"](oe(_0x1b121a, _0xfba263), _0x1d2530["length"])
          : _0x42d5a6 || _0x372b76,
      _0xbc4df5 = _0x187530
        ? {
            point: _0x3da612["clone"](),
            direction: _0x3da612["clone"]()["sub"](_0x1b121a["base"])["normalize"](),
          }
        : be(_0x1b121a["base"], _0x3da612, _0x18c8af);
    if (_0x1b121a["startContact"]) {
      let _0x4795dc = _0x53e59c(_0xbc4df5["direction"]);
      if (!_0x4795dc)
        return (
          (_0x1b121a["preventCommit"] = !0x0),
          (_0x1b121a["faceSnap"] = { label: "此端面沿所选方向无法形成真实接触" }),
          (_0x1b121a["previewBase"] = _0x1b121a["base"]["clone"]()),
          _0x1b121a["base"]["clone"]()
        );
      ((_0x1b121a["startConnection"] = _0x4795dc),
        (_0x1b121a["base"] = _0x4795dc["point"]["clone"]()),
        (_0x1b121a["anchorIsOrigin"] = !0x0),
        (_0x1b121a["profileQuaternion"] = _0x4795dc["quaternion"]["clone"]()));
      let _0x4abfe5 =
        _0x1d2530?.["kind"] === "numeric"
          ? _0x1b121a["base"]
              ["clone"]()
              ["addScaledVector"](_0xbc4df5["direction"], _0x1d2530["length"])
          : _0x372b76;
      _0xbc4df5 = be(_0x1b121a["base"], _0x4abfe5, _0xbc4df5["direction"]["toArray"]());
    } else
      _0x1b121a["startConnection"] &&
        _0xbc4df5["direction"]["dot"](_0x1b121a["startConnection"]["normal"]) < 0x0 &&
        (_0xbc4df5["point"]["copy"](_0x1b121a["base"]),
        _0xbc4df5["direction"]["copy"](_0x1b121a["startConnection"]["normal"]));
    if (((_0x1b121a["direction"] = _0xbc4df5["direction"]), _0x1b121a["startContact"])) {
      let _0x132953 = _0xbc4df5["direction"]["toArray"](),
        _0x1dbe17 = _0x132953["findIndex"]((_0x1cc7b6) => Math["abs"](_0x1cc7b6) > 0.9999),
        _0x32eedf = "" + (_0x132953[_0x1dbe17] < 0x0 ? "-" : "+") + "XYZ"[_0x1dbe17];
      _0x1b121a["axisLabel"] !== _0x32eedf &&
        ((_0x1b121a["axisLabel"] = _0x32eedf),
        _0xfba263["ui"]["toolChanged"]?.(
          "profile",
          _0x1b121a["hint"] + "\x20·\x20当前\x20" + _0x32eedf,
        ));
    }
    if (_0xbc4df5["direction"]["lengthSq"]() < 0.5)
      return (
        (_0x1b121a["previewBase"] = _0x1b121a["base"]["clone"]()),
        _0x1b121a["base"]["clone"]()
      );
    let _0x484ef2 =
        _0x1b121a["freeCornerJoint"] &&
        _0xbc4df5["direction"]["dot"](_0x1b121a["freeCornerJoint"]["normal"]) > 0.9999
          ? _0x1b121a["freeCornerJoint"]["quaternion"]
          : null,
      _0x218e68 =
        _0x1b121a["startConnection"]?.["quaternion"] ||
        _0x484ef2 ||
        new _0x27b753["Quaternion"]()["setFromUnitVectors"](
          new _0x27b753["Vector3"](0x0, 0x0, 0x1),
          _0xbc4df5["direction"],
        ),
      _0x5d1903 = _0x28ce14(_0x218e68),
      _0x2a2c78 = _0x1b121a["anchorIsOrigin"]
        ? _0x1b121a["base"]
        : _0x2d8e76["originAt"](_0x1b121a["base"], _0x5d1903),
      _0x3dd4c0 = _0x2a2c78["clone"]()["addScaledVector"](
        _0xbc4df5["direction"],
        _0x1b121a["base"]["distanceTo"](_0xbc4df5["point"]),
      ),
      _0x510852 =
        _0xfba263["input"]["snap"] && !_0x187530 && _0x1d2530?.["kind"] !== "numeric"
          ? _0x271aeb(
              _0xfba263["viewport"],
              _0x5dc915,
              _0x2a2c78,
              _0x3dd4c0,
              _0xfba263["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
              !!_0x1b121a["startConnection"],
            )
          : null;
    (_0x510852 &&
      _0x1b121a["startConnection"] &&
      _0x510852["quaternion"]["angleTo"](_0x1b121a["startConnection"]["quaternion"]) > 0.00001 &&
      (_0x510852 = null),
      (_0x1b121a["previewBase"] = _0x510852?.["base"] || _0x2a2c78),
      (_0x1b121a["profileQuaternion"] = _0x510852?.["quaternion"] || _0x5d1903),
      (_0x1b121a["faceSnap"] = _0x510852),
      (_0x1b121a["snapFeedback"] = null));
    let _0x988cf9 = _0x510852?.["point"] || _0x3dd4c0,
      _0x35de7e = null,
      _0x1aba43 =
        _0x1b121a["profileQuaternion"] ||
        new _0x27b753["Quaternion"]()["setFromUnitVectors"](
          new _0x27b753["Vector3"](0x0, 0x0, 0x1),
          _0xbc4df5["direction"],
        ),
      _0x482075 = _0xaa76b5(
        _0xfba263["doc"]["state"],
        {
          id: "preview-draw",
          position: _0x1b121a["previewBase"]["toArray"](),
          quaternion: _0x1aba43["toArray"](),
          length: 0x0,
        },
        _0x5dc915,
        0x1,
        _0x1b121a["startConnection"] ? [_0x1b121a["startConnection"]["id"]] : [],
      ),
      _0x19deb3 = !0x1;
    if (
      (Number["isFinite"](_0x482075) &&
        _0x988cf9["distanceTo"](_0x1b121a["previewBase"]) > _0x482075 + 0.0001 &&
        ((_0x988cf9 = _0x1b121a["previewBase"]
          ["clone"]()
          ["addScaledVector"](_0xbc4df5["direction"], _0x482075)),
        (_0x19deb3 = !0x0)),
      _0xfba263["input"]["snap"] &&
        _0x1d2530?.["kind"] !== "numeric" &&
        _0x988cf9["distanceTo"](_0x1b121a["previewBase"]) > 0.1)
    ) {
      let _0x230e54 =
          _0x1b121a["profileQuaternion"] ||
          new _0x27b753["Quaternion"]()["setFromUnitVectors"](
            new _0x27b753["Vector3"](0x0, 0x0, 0x1),
            _0xbc4df5["direction"],
          ),
        _0x2737c1 = {
          id: "preview",
          type: "component",
          componentId: _0x5dc915["id"],
          position: _0x1b121a["previewBase"]["toArray"](),
          quaternion: _0x230e54["toArray"](),
          length: _0x988cf9["distanceTo"](_0x1b121a["previewBase"]),
        },
        _0xaa8243 = {
          ..._0xfba263["doc"]["state"],
          definitions: {
            ..._0xfba263["doc"]["state"]["definitions"],
            [_0x5dc915["id"]]: _0x5dc915,
          },
        };
      ((_0x35de7e = _0x2ca609(_0xaa8243, {
        source: _0x2737c1,
        ends: [0x1],
        axis: _0xbc4df5["direction"],
        referenceId: _0x1d2530?.["id"] || _0x510852?.["id"] || null,
        referencePoint: _0x1d2530?.["point"] || null,
        linkSeedId: _0x1b121a["startConnection"]?.["id"] || null,
        previousTargetId: _0x1b121a["coplanarTargetId"],
        excludeIds: _0x1b121a["startConnection"] ? [_0x1b121a["startConnection"]["id"]] : [],
        tolerance: _0xfba263["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
      })),
        _0x35de7e &&
        (!Number["isFinite"](_0x482075) ||
          _0x988cf9["clone"]()["add"](_0x35de7e["delta"])["distanceTo"](_0x1b121a["previewBase"]) <=
            _0x482075 + 0.0001)
          ? (_0x988cf9 = _0x988cf9["clone"]()["add"](_0x35de7e["delta"]))
          : (_0x35de7e = null));
    }
    let _0x43e15e = Math["min"](_0x5dc915?.["maxLength"] || 0xf4240, 0xf4240),
      _0x5bb877 = _0x988cf9["distanceTo"](_0x1b121a["previewBase"]);
    if (_0x5bb877 < 0.1) return _0x988cf9;
    let _0x3b4176 = _0x19deb3
        ? Math["min"](_0x43e15e, Math["round"](_0x5bb877 * 0x3e8) / 0x3e8)
        : _0x259e10(_0x5bb877, { max: _0x43e15e }),
      _0x1c0419 = _0x1b121a["previewBase"]
        ["clone"]()
        ["addScaledVector"](_0xbc4df5["direction"], _0x3b4176);
    return !(_0x1c0419["distanceTo"](_0x988cf9) <= 0.001) && (_0x510852 || _0x35de7e)
      ? ((_0x1b121a["previewBase"] = _0x2a2c78),
        (_0x1b121a["profileQuaternion"] = _0x5d1903),
        (_0x1b121a["faceSnap"] = null),
        (_0x1b121a["snapFeedback"] = null),
        (_0x1b121a["coplanarTargetId"] = null),
        _0x2a2c78["clone"]()["addScaledVector"](
          _0xbc4df5["direction"],
          _0x259e10(_0x1b121a["base"]["distanceTo"](_0xbc4df5["point"]), { max: _0x43e15e }),
        ))
      : ((_0x1b121a["coplanarTargetId"] = _0x35de7e?.["targetId"] || null),
        _0x19deb3
          ? (_0x1b121a["faceSnap"] = { point: _0x1c0419, label: "端面齐平，已止停", marker: !0x0 })
          : _0x35de7e &&
            ((_0x1b121a["snapFeedback"] = _0x35de7e),
            (_0x1b121a["faceSnap"] = { point: _0x1c0419, label: "端面齐平", marker: !0x0 })),
        _0x1c0419);
  }
  function _0x378914(_0x1639b7, _0x42163e) {
    let _0x50be51 = _0x1639b7["distanceTo"](_0x42163e);
    if (_0x50be51 < 0.1) return { state: "invalid", point: _0x42163e, reason: "长度过小" };
    let _0x50dc6e =
      _0x1b121a["profileQuaternion"] ||
      new _0x27b753["Quaternion"]()["setFromUnitVectors"](
        new _0x27b753["Vector3"](0x0, 0x0, 0x1),
        _0x42163e["clone"]()["sub"](_0x1639b7)["normalize"](),
      );
    if (
      oe(_0x1b121a, _0xfba263)["dot"](
        new _0x27b753["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x50dc6e),
      ) < 0.9999
    )
      return { state: "invalid", point: _0x42163e, reason: "断面朝向与主轴不一致" };
    let _0x3db374 = {
        id: "preview",
        componentId: _0x5dc915["id"],
        position: _0x1639b7["toArray"](),
        quaternion: _0x50dc6e["toArray"](),
        length: _0x259e10(_0x50be51, {
          max: Math["min"](_0x5dc915["maxLength"] || 0xf4240, 0xf4240),
        }),
      },
      _0x13fe46 = _0xfba263["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
      _0x7ea69c = _0x52e586(_0xfba263["doc"]["state"], _0x3db374, _0x5dc915, 0x1, _0x13fe46),
      _0x49da83 = _0x52e586(_0xfba263["doc"]["state"], _0x3db374, _0x5dc915, 0x0, _0x13fe46);
    return _0x7ea69c?.["state"] === "invalid"
      ? _0x7ea69c
      : _0x49da83?.["state"] === "invalid"
        ? _0x49da83
        : _0x7ea69c;
  }
  function _0x3458dd(_0x8de298) {
    _0x141a57 === "profile" &&
      _0x1b121a["previewBase"] &&
      (_0x1b121a["base"] = _0x1b121a["previewBase"]["clone"]());
    let _0x4b0c70 = _0x1b121a["base"]["distanceTo"](_0x8de298);
    if (_0x4b0c70 < 0.1) throw Error("长度过小");
    let _0x31915a =
      _0x141a57 === "profile"
        ? _0x259e10(_0x4b0c70, { max: Math["min"](_0x5dc915?.["maxLength"] || 0xf4240, 0xf4240) })
        : _0x4b0c70;
    if (_0x141a57 === "measure") {
      (_0xfba263["ui"]["message"]("测量距离：" + _0x31915a["toFixed"](0x3) + "\x20mm"),
        (_0x1b121a["base"] = null));
      return;
    }
    let _0x4f4295;
    if (_0x141a57 === "profile") {
      if (_0x31915a > (_0x5dc915["maxLength"] || 0xf4240))
        throw Error("长度超过该型号目录中的最大长度\x20" + _0x5dc915["maxLength"] + "\x20mm");
      let _0x224868 =
        _0x1b121a["profileQuaternion"]?.["clone"]() ||
        new _0x27b753["Quaternion"]()["setFromUnitVectors"](
          new _0x27b753["Vector3"](0x0, 0x0, 0x1),
          _0x8de298["clone"]()["sub"](_0x1b121a["base"])["normalize"](),
        );
      _0x4f4295 = _0x5db7f3("component", {
        name: _0x5dc915["name"],
        componentId: _0x5dc915["id"],
        length: _0x31915a,
        position: _0x1b121a["base"]["toArray"](),
        quaternion: _0x224868["toArray"](),
        groupId: _0xfba263["editingGroup"],
      });
    } else {
      if (_0x141a57 === "panel") {
        let _0x246253 = _0x8de298["x"] - _0x1b121a["base"]["x"],
          _0x5a2904 = _0x8de298["y"] - _0x1b121a["base"]["y"];
        if (Math["abs"](_0x246253) < 0.1 || Math["abs"](_0x5a2904) < 0.1)
          throw Error("矩形面板需要有效的宽和深");
        _0x4f4295 = _0x5db7f3("panel", {
          name: "矩形面板",
          position: [
            Math["min"](_0x8de298["x"], _0x1b121a["base"]["x"]),
            Math["min"](_0x8de298["y"], _0x1b121a["base"]["y"]),
            _0x1b121a["base"]["z"],
          ],
          size: [Math["abs"](_0x246253), Math["abs"](_0x5a2904), 0x12],
          groupId: _0xfba263["editingGroup"],
        });
      } else
        _0x4f4295 = _0x5db7f3("line", {
          name: "线段",
          position: _0x1b121a["base"]["toArray"](),
          end: _0x8de298["clone"]()["sub"](_0x1b121a["base"])["toArray"](),
          groupId: _0xfba263["editingGroup"],
        });
    }
    (_0xfba263["doc"]["transact"]("绘制\x20" + _0x4f4295["name"], (_0x589b0a) => {
      (_0x5dc915 &&
        (_0x367427(_0x589b0a, _0x5dc915),
        (_0x589b0a["definitions"][_0x5dc915["id"]] = structuredClone(_0x5dc915))),
        _0x589b0a["entities"]["push"](_0x4f4295));
    }),
      _0xfba263["doc"]["select"]([_0x4f4295["id"]]),
      _0xfba263["viewport"]["clearPreview"](),
      _0xfba263["viewport"]["clearProfileSnapFeedback"](),
      _0x2d8e76?.["clear"](),
      (_0x1b121a["base"] = null),
      (_0x1b121a["direction"] = null),
      (_0x1b121a["faceSnap"] = null),
      (_0x1b121a["snapFeedback"] = null),
      (_0x1b121a["coplanarTargetId"] = null),
      (_0x1b121a["startConnection"] = null),
      (_0x1b121a["freeCornerJoint"] = null),
      (_0x1b121a["startContact"] = null),
      (_0x1b121a["axisLabel"] = null),
      (_0x1b121a["previewBase"] = null),
      (_0x1b121a["profileQuaternion"] = null),
      _0xfba263["input"]["clearAxis"]());
  }
  return _0x1b121a;
}
function tt(_0x192c49, { definition: _0x5eb327 }) {
  let _0x1e643f = null,
    _0x5316c9 = null,
    _0xabf595 = 0x0,
    _0x238569 = {
      preferFace: !0x0,
      hint: "配件\x2090°\x20内角\x20/\x20槽面自动吸附\x20·\x20Tab\x20切换\x2090°\x20朝向\x20·\x20单击放置；放置后可用\x20Q\x20旋转",
      move(_0x44ba57) {
        _0x5316c9 = _0x44ba57;
        let _0x3a6fd2 = _0x192c49["input"]["snap"]
            ? _0x50c4cb(
                _0x192c49["viewport"],
                _0x192c49["input"]["pointer"]["x"],
                _0x192c49["input"]["pointer"]["y"],
              )[0x0]
            : null,
          _0xaf66d7 = _0x192c49["input"]["snap"]
            ? je(
                _0x192c49["doc"]["state"],
                _0x5eb327,
                _0x3a6fd2 || _0x44ba57,
                _0x192c49["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
                _0xabf595,
              )
            : null;
        ((_0x238569["faceSnap"] = _0xaf66d7),
          (_0x1e643f = {
            point: _0xaf66d7?.["point"] || _0x44ba57["point"],
            quaternion:
              _0xaf66d7?.["quaternion"] ||
              new _0x27b753["Quaternion"]()["setFromAxisAngle"](
                new _0x27b753["Vector3"](0x0, 0x0, 0x1),
                (_0xabf595 * Math["PI"]) / 0x2,
              ),
          }),
          _0x192c49["viewport"]["previewComponent"](
            _0x5eb327,
            _0x1e643f["point"],
            null,
            _0x1e643f["quaternion"],
          ));
      },
      key(_0x1dc6a0) {
        return _0x1dc6a0["key"] !== "Tab"
          ? !0x1
          : (_0x1dc6a0["preventDefault"](),
            (_0xabf595 = (_0xabf595 + (_0x1dc6a0["shiftKey"] ? 0x3 : 0x1)) % 0x4),
            _0x5316c9 && _0x238569["move"](_0x5316c9),
            !0x0);
      },
      up(_0x11fa23) {
        _0x238569["move"](_0x11fa23);
        let _0x5726c2 = _0x5db7f3("component", {
          name: _0x5eb327["name"],
          componentId: _0x5eb327["id"],
          position: _0x1e643f["point"]["toArray"](),
          quaternion: _0x1e643f["quaternion"]["toArray"](),
          groupId: _0x192c49["editingGroup"],
        });
        (_0x192c49["doc"]["transact"]("放置\x20" + _0x5726c2["name"], (_0x17d363) => {
          (_0x367427(_0x17d363, _0x5eb327),
            (_0x17d363["definitions"][_0x5eb327["id"]] = structuredClone(_0x5eb327)),
            _0x17d363["entities"]["push"](_0x5726c2));
        }),
          _0x192c49["doc"]["select"]([_0x5726c2["id"]]));
      },
      cancel() {
        _0x192c49["viewport"]["clearPreview"]();
      },
    };
  return _0x238569;
}
function nt(_0x2279c3, { mode: _0x4f0248 = "move", fixedAxis: _0x4b5126 = null } = {}) {
  let _0x57c6b0 = () =>
      new _0x27b753["Vector3"](...(_0x2279c3["input"]["axis"] || _0x4b5126 || [0x0, 0x0, 0x1])),
    _0x2f6fe1 = [],
    _0x12972a = new Set(),
    _0x1a2d05 = null,
    _0x528f2f = null,
    _0x3313f4 = null,
    _0x26b90c = null,
    _0x1be167 = null,
    _0x53c6e4 = null,
    _0x3d70da = null,
    _0x38156c = { axis: null },
    _0x400a57 = {
      defaultValue: _0x4f0248 === "rotate" ? "90" : void 0x0,
      base: null,
      last: null,
      exclude: [],
      hint:
        _0x4f0248 === "move"
          ? "先选择对象，点击移动基准点，再点击目标；Ctrl\x20复制"
          : _0x4b5126
            ? "选择对象→中心→基准方向→目标；默认绕\x20X\x20轴，箭头键切换轴，输入角度或\x20Enter\x20转\x2090°"
            : "选择对象→中心→基准方向→目标；输入角度或Enter转90°；箭头键选择轴",
      get softAxis() {
        return _0x4f0248 === "move" &&
          _0x400a57["base"] &&
          !_0x2279c3["input"]["axis"] &&
          _0x2279c3["input"]["snap"]
          ? _0x38156c
          : ((_0x38156c["axis"] = null), null);
      },
      start() {
        ((_0x1a2d05 = null),
          (_0x528f2f = null),
          (_0x3313f4 = null),
          (_0x1be167 = null),
          (_0x400a57["snapFeedback"] = null),
          (_0x38156c = { axis: null }),
          (_0x53c6e4 = _0x2279c3["doc"]["state"]),
          (_0x12972a = new Set(
            _0x2279c3["doc"]["state"]["entities"]
              ["filter"](
                (_0x223f71) =>
                  _0x2279c3["doc"]["selection"]["has"](_0x223f71["id"]) &&
                  !_0x223f71["locked"] &&
                  !_0x223f71["hidden"],
              )
              ["map"]((_0x585b0d) => _0x585b0d["id"]),
          )));
        let _0x4286cf = new Set(_0x12972a);
        for (let _0x108c12 of _0x2279c3["doc"]["state"]["connections"] || [])
          if (_0x4286cf["has"](_0x108c12["srcEntityId"])) {
            for (let _0x1ef0e2 of _0x108c12["connectorEntityIds"]) _0x4286cf["add"](_0x1ef0e2);
          }
        ((_0x2f6fe1 = _0x2279c3["doc"]["state"]["entities"]
          ["filter"]((_0x7013c3) => _0x4286cf["has"](_0x7013c3["id"]))
          ["map"]((_0x127426) => structuredClone(_0x127426))),
          (_0x26b90c =
            _0x2f6fe1["find"](
              (_0x45a58c) =>
                _0x12972a["has"](_0x45a58c["id"]) &&
                _0x2279c3["doc"]["state"]["definitions"][_0x45a58c["componentId"]]?.["kind"] ===
                  "profile",
            ) || null),
          (_0x400a57["exclude"] = []),
          _0x2f6fe1["length"] || _0x2279c3["ui"]["message"]("请先选择可编辑对象，再使用工具"));
      },
      up(_0xe153a3, _0x1f5199 = {}) {
        if (!_0x2f6fe1["length"]) return;
        if (!_0x400a57["base"]) {
          let _0x188cc3 = _0x4f0248 === "move" ? _0x10e46b(_0xe153a3) : null;
          if (
            ((_0x400a57["base"] = (_0x188cc3?.["point"] || _0xe153a3["point"])["clone"]()),
            (_0x400a57["faceSnap"] = null),
            (_0x38156c = { axis: null }),
            (_0x400a57["duplicate"] = !!_0x1f5199["ctrlKey"]),
            (_0x400a57["exclude"] = _0x2f6fe1["map"]((_0x56a7b0) => _0x56a7b0["id"])),
            _0x188cc3?.["entity"])
          )
            _0x26b90c = _0x188cc3["entity"];
          else {
            let _0x1b8b43 = _0x2279c3["viewport"]["hit"]?.(
                _0x2279c3["input"]["pointer"]?.["x"],
                _0x2279c3["input"]["pointer"]?.["y"],
              ),
              _0x253fbd = _0x2f6fe1["find"](
                (_0x1cdf3a) =>
                  _0x1cdf3a["id"] === _0x1b8b43?.["object"]["userData"]["entityId"] &&
                  _0x2279c3["doc"]["state"]["definitions"][_0x1cdf3a["componentId"]]?.["kind"] ===
                    "profile",
              );
            _0x253fbd && (_0x26b90c = _0x253fbd);
          }
          return;
        }
        let _0x196e1b =
          _0x4f0248 === "move"
            ? _0x3a849f(_0xe153a3["point"], _0xe153a3)
            : _0x49e3d6(_0xe153a3["point"]);
        if (_0x400a57["preventCommit"])
          throw Error(_0x400a57["faceSnap"]?.["label"] || "当前贴面轨道没有可放置位置");
        if (_0x4f0248 === "rotate" && !_0x400a57["reference"]) {
          if (_0x196e1b["distanceTo"](_0x400a57["base"]) < 0.001)
            throw Error("请选择离开旋转中心的基准方向");
          ((_0x400a57["reference"] = _0x196e1b["clone"]()["sub"](_0x400a57["base"])),
            (_0x3d70da = _0x57c6b0()));
          return;
        }
        _0x282451(_0x196e1b, _0x400a57["duplicate"] || _0x1f5199["ctrlKey"]);
      },
      move(_0x5a677c, _0x464771 = {}) {
        _0x400a57["base"] && _0x464771["ctrlKey"] && (_0x400a57["duplicate"] = !0x0);
        let _0x15c34f = _0x49e3d6(_0x5a677c["point"]);
        if (((_0x400a57["last"] = _0x15c34f["clone"]()), !_0x400a57["base"])) {
          if (_0x4f0248 === "move") {
            let _0x19c8e7 = _0x10e46b(_0x5a677c);
            _0x400a57["faceSnap"] = _0x19c8e7
              ? { point: _0x19c8e7["point"], label: "断面角点", marker: !0x0 }
              : null;
          }
          return;
        }
        let _0x4ea06f = _0x4f0248 === "move" ? _0x3a849f(_0x15c34f, _0x5a677c) : _0x15c34f,
          _0x2b3b49 = _0x4ea06f["clone"]()["sub"](_0x400a57["base"]);
        if (_0x4f0248 === "move") {
          if (_0x400a57["duplicate"]) {
            (_0x20ddc2(),
              _0x2279c3["viewport"]["clearMovePreview"]?.(),
              (_0x528f2f ??= _0x55dd6c(_0x2279c3["doc"]["state"], [..._0x12972a])));
            let _0xa47b8e = _0x528f2f;
            ((_0x3313f4 = _0x1dc070(
              _0x2279c3,
              _0xa47b8e,
              new _0x27b753["Vector3"](..._0xa47b8e["anchor"])["add"](_0x2b3b49),
              _0x3313f4,
            )),
              _0x2279c3["viewport"]["highlight"]());
          } else {
            for (let _0x4a8d4a of _0x2f6fe1)
              _0x2279c3["viewport"]["objects"]
                ["get"](_0x4a8d4a["id"])
                ?.["position"]["fromArray"](_0x4a8d4a["position"])
                ["add"](_0x2b3b49);
            _0x2279c3["viewport"]["previewMove"]
              ? _0x2279c3["viewport"]["previewMove"](
                  _0x2f6fe1["map"]((_0x2759ea) => _0x2759ea["id"]),
                  _0x2b3b49,
                )
              : _0x2279c3["viewport"]["highlight"]();
          }
          (_0x2279c3["viewport"]["previewLine"](
            _0x400a57["base"],
            _0x4ea06f,
            _0x500508(_0x2b3b49),
            { preserve: !!_0x400a57["duplicate"], dashed: !0x0 },
          ),
            _0x2279c3["ui"]["setMeasure"](_0x2b3b49["length"]()["toFixed"](0x1)));
        } else {
          let _0x42d543 = _0x5a7f8a(_0x434939(_0x4ea06f));
          for (let _0x2e722e of _0x2f6fe1) {
            let _0x5b1c76 = _0x2e5dbf(_0x2e722e, _0x42d543, _0x400a57["base"]),
              _0x31bd6b = _0x2279c3["viewport"]["objects"]["get"](_0x2e722e["id"]);
            _0x31bd6b &&
              (_0x31bd6b["position"]["fromArray"](_0x5b1c76["position"]),
              _0x31bd6b["quaternion"]["fromArray"](_0x5b1c76["quaternion"]));
          }
          (_0x2279c3["viewport"]["highlight"](),
            _0x2279c3["viewport"]["previewLine"](_0x400a57["base"], _0x4ea06f, 0x24394a, {
              dashed: !0x0,
            }),
            _0x2279c3["ui"]["setMeasure"](_0x434939(_0x4ea06f)["toFixed"](0x1) + "°"));
        }
      },
      key(_0x21f11c) {
        return (
          _0x21f11c["key"] === "Control" &&
            _0x400a57["base"] &&
            ((_0x400a57["duplicate"] = !0x0),
            _0x400a57["last"] &&
              _0x400a57["move"]({ point: _0x400a57["last"] }, { ctrlKey: !0x0 })),
          !0x1
        );
      },
      value(_0x376c1e) {
        if (_0x4f0248 === "move" && !_0x400a57["base"] && _0x1a2d05) {
          _0x26bb57(ge(_0x376c1e));
          return;
        }
        if (!_0x400a57["base"]) throw Error("请先点击基准点");
        if (_0x4f0248 === "move") {
          let _0x40db8c = Ke(_0x400a57, ge(_0x376c1e), _0x2279c3),
            _0x458f3f = _0x3a849f(_0x40db8c, { kind: "numeric" });
          if (
            _0x400a57["preventCommit"] ||
            (_0x400a57["snapFeedback"]?.["blocked"] && _0x458f3f["distanceTo"](_0x40db8c) > 0.001)
          )
            throw Error(_0x400a57["faceSnap"]?.["label"] || "当前连接位置不可放置");
          _0x282451(_0x458f3f, _0x400a57["duplicate"]);
        } else {
          let _0x2b99be = Number(_0x376c1e["replace"]("°", ""));
          if (!Number["isFinite"](_0x2b99be)) throw Error("角度无效");
          _0x282451(_0x400a57["last"] || _0x400a57["base"], _0x400a57["duplicate"], _0x2b99be);
        }
      },
      cancel() {
        if (_0x400a57["base"] && _0x2279c3["doc"]["state"] === _0x53c6e4) {
          _0x20ddc2();
          for (let _0x245bfc of _0x2279c3["viewport"]["selectionBoxes"] || [])
            _0x245bfc["update"]();
        }
        ((_0x1a2d05 = null),
          (_0x528f2f = null),
          (_0x3313f4 = null),
          (_0x1be167 = null),
          (_0x400a57["snapFeedback"] = null),
          (_0x38156c = { axis: null }),
          (_0x400a57["base"] = null),
          (_0x400a57["reference"] = null),
          _0x2279c3["viewport"]["clearPreview"](),
          _0x2279c3["viewport"]["clearProfileSnapFeedback"]?.(),
          _0x2279c3["viewport"]["clearMovePreview"]?.());
      },
      suspend() {
        (_0x2279c3["viewport"]["clearPreview"](),
          _0x2279c3["viewport"]["clearProfileSnapFeedback"](),
          _0x2279c3["viewport"]["clearMovePreview"]?.(),
          _0x400a57["duplicate"] && _0x20ddc2());
      },
      resume() {
        _0x400a57["base"] && _0x400a57["last"] && _0x400a57["move"]({ point: _0x400a57["last"] });
      },
    };
  function _0x10e46b(_0x1c7ab9) {
    if (_0x4f0248 !== "move" || !_0x2279c3["input"]["snap"] || !_0x2f6fe1["length"]) return null;
    let _0x4bbcd7 = _0x2f6fe1["filter"](
      (_0x3f7a1f) =>
        _0x12972a["has"](_0x3f7a1f["id"]) &&
        _0x2279c3["doc"]["state"]["definitions"][_0x3f7a1f["componentId"]]?.["kind"] === "profile",
    );
    if (!_0x4bbcd7["length"]) return null;
    let _0x104895 = _0x2279c3["viewport"],
      _0x563918 = _0x2279c3["input"]?.["pointer"],
      _0x36b49c =
        _0x104895?.["hit"] && _0x563918
          ? _0x104895["hit"](_0x563918["x"], _0x563918["y"])?.["object"]?.["userData"]?.["entityId"]
          : _0x1c7ab9?.["id"] || null,
      _0x24d5ca = _0x4bbcd7["find"]((_0x3692b4) => _0x3692b4["id"] === _0x36b49c) || null,
      _0x397ee3 = _0x24d5ca ? [_0x24d5ca] : _0x4bbcd7;
    if (_0x104895?.["project"] && _0x563918) {
      let _0x47dc2c = null,
        _0x181103 = 0x1 / 0x0;
      for (let _0x226348 of _0x397ee3) {
        let _0x217d02 = _0x2279c3["doc"]["state"]["definitions"][_0x226348["componentId"]];
        for (let _0x24d7b8 of [0x0, 0x1])
          for (let _0x18f2ef of _0x535c7f(_0x226348, _0x217d02, _0x24d7b8)) {
            let _0x5d3b0f = _0x104895["project"](_0x18f2ef);
            if (!_0x5d3b0f) continue;
            let _0x4c00c6 = Math["hypot"](
              _0x5d3b0f["x"] - _0x563918["x"],
              _0x5d3b0f["y"] - _0x563918["y"],
            );
            _0x4c00c6 < _0x181103 &&
              ((_0x181103 = _0x4c00c6), (_0x47dc2c = { point: _0x18f2ef, entity: _0x226348 }));
          }
      }
      return _0x47dc2c && (_0x24d5ca || _0x181103 <= 0x1c) ? _0x47dc2c : null;
    }
    if (_0x24d5ca && _0x1c7ab9?.["point"]) {
      let _0x5bd446 = _0x2279c3["doc"]["state"]["definitions"][_0x24d5ca["componentId"]],
        _0x43e9ec = null,
        _0x4e058f = 0x1 / 0x0;
      for (let _0x10e631 of [0x0, 0x1])
        for (let _0x441429 of _0x535c7f(_0x24d5ca, _0x5bd446, _0x10e631)) {
          let _0x11b1d1 = _0x441429["distanceTo"](_0x1c7ab9["point"]);
          _0x11b1d1 < _0x4e058f &&
            ((_0x4e058f = _0x11b1d1), (_0x43e9ec = { point: _0x441429, entity: _0x24d5ca }));
        }
      return _0x43e9ec;
    }
    return null;
  }
  function _0x3a849f(_0x4dc495, _0x5e58ad = null) {
    if (_0x2279c3["input"]["axis"]) {
      let _0x162d5f = new _0x27b753["Vector3"](..._0x2279c3["input"]["axis"])["normalize"]();
      _0x4dc495 = _0x400a57["base"]
        ["clone"]()
        ["addScaledVector"](
          _0x162d5f,
          _0x4dc495["clone"]()["sub"](_0x400a57["base"])["dot"](_0x162d5f),
        );
    }
    if (!_0x2279c3["input"]["snap"])
      return (
        (_0x1be167 = null),
        (_0x400a57["faceSnap"] = null),
        (_0x400a57["snapFeedback"] = null),
        (_0x400a57["preventCommit"] = !0x1),
        _0x4dc495
      );
    if (!_0x26b90c) {
      if (
        ((_0x1be167 = null),
        (_0x400a57["snapFeedback"] = null),
        (_0x400a57["preventCommit"] = !0x1),
        _0x5e58ad?.["kind"] === "numeric")
      )
        return ((_0x400a57["faceSnap"] = null), _0x4dc495);
      let _0x2d200f = _0x4dc495["clone"]()["sub"](_0x400a57["base"]),
        _0x4e5115 = Ne(_0x2279c3["doc"]["state"], _0x2f6fe1, _0x2d200f, {
          excludeIds: _0x400a57["exclude"],
          tolerance: _0x2279c3["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
          axisLock: _0x2279c3["input"]["axis"],
        }),
        _0x4e7c29 = _0x4e5115 ? _0x4e5115["delta"]["clone"]() : _0x2d200f["clone"](),
        _0x132cfa = _0x4e5115?.["snappedAxes"] || [!0x1, !0x1, !0x1];
      if (
        (_0x4e5115
          ? (_0x400a57["faceSnap"] = {
              point: _0x4e5115["snapPoint"] || _0x400a57["base"]["clone"]()["add"](_0x4e7c29),
              label: _0x4e5115["reason"],
              marker: !0x0,
            })
          : (_0x400a57["faceSnap"] = null),
        !_0x5e58ad || ["plane", "grid", "axis", "soft-axis"]["includes"](_0x5e58ad["kind"]))
      ) {
        let _0x1bd27f = _0x2f6fe1[0x0]?.["position"]
          ? new _0x27b753["Vector3"](..._0x2f6fe1[0x0]["position"])
          : null;
        for (let _0x4e3307 = 0x0; _0x4e3307 < 0x3; _0x4e3307++) {
          if (
            _0x132cfa[_0x4e3307] ||
            (_0x2279c3["input"]["axis"] && Math["abs"](_0x2279c3["input"]["axis"][_0x4e3307]) < 0.5)
          )
            continue;
          let _0x3376ad = _0x1bd27f ? _0x1bd27f["getComponent"](_0x4e3307) : 0x0,
            _0x8e3940 =
              Math["round"]((_0x3376ad + _0x4e7c29["getComponent"](_0x4e3307)) * 0x2) / 0x2;
          _0x4e7c29["setComponent"](_0x4e3307, _0x8e3940 - _0x3376ad);
        }
      }
      return _0x400a57["base"]["clone"]()["add"](_0x4e7c29);
    }
    let _0xa96e06 = _0x4dc495["clone"]()["sub"](_0x400a57["base"]),
      _0x8a54ad = _0x195f69(_0x2279c3["doc"]["state"], _0x26b90c, _0xa96e06, {
        grab: _0x400a57["base"],
        reference: _0x5e58ad,
        excludeIds: _0x400a57["exclude"],
        tolerance: _0x2279c3["viewport"]["style"]?.["settings"]["profileSnapDistance"] ?? 0xa,
        axisLock: _0x2279c3["input"]["axis"],
        faceSlide: !0x1,
        previousCoplanarTargetId: _0x1be167,
      });
    ((_0x1be167 =
      _0x8a54ad["feedback"]?.["kind"] === "coplanar" ? _0x8a54ad["feedback"]["targetId"] : null),
      (_0x400a57["snapFeedback"] = _0x8a54ad["feedback"] || null),
      (_0x400a57["preventCommit"] = !!_0x8a54ad["preventCommit"]),
      (_0x400a57["faceSnap"] = _0x8a54ad["reason"]
        ? {
            point:
              _0x8a54ad["snapPoint"] || _0x400a57["base"]["clone"]()["add"](_0x8a54ad["delta"]),
            label: _0x8a54ad["reason"],
            marker: !!_0x8a54ad["snapPoint"],
          }
        : null));
    let _0x135dcd = _0x8a54ad["delta"]["clone"]();
    if (!_0x5e58ad || ["plane", "grid", "axis", "soft-axis"]["includes"](_0x5e58ad["kind"])) {
      let _0x35dba4 = _0x26b90c?.["position"];
      for (let _0x51d221 = 0x0; _0x51d221 < 0x3; _0x51d221++) {
        if (
          (_0x2279c3["input"]["axis"] &&
            Math["abs"](_0x2279c3["input"]["axis"][_0x51d221]) < 0.5) ||
          (!!_0x8a54ad["reason"] &&
            (_0x8a54ad["kind"] === "midpoint" ||
              _0x8a54ad["kind"] === "coplanar" ||
              _0x8a54ad["kind"] === "aligned" ||
              Math["abs"](
                _0x135dcd["getComponent"](_0x51d221) - _0xa96e06["getComponent"](_0x51d221),
              ) > 0.0001))
        )
          continue;
        let _0x357f57 = _0x35dba4 ? _0x35dba4[_0x51d221] : 0x0;
        _0x135dcd["setComponent"](
          _0x51d221,
          Math["round"]((_0x357f57 + _0x135dcd["getComponent"](_0x51d221)) * 0x2) / 0x2 - _0x357f57,
        );
      }
    }
    return _0x400a57["base"]["clone"]()["add"](_0x135dcd);
  }
  function _0x20ddc2() {
    for (let _0xa27821 of _0x2f6fe1) {
      let _0x21ddc5 = _0x2279c3["viewport"]["objects"]["get"](_0xa27821["id"]);
      _0x21ddc5 &&
        (_0x21ddc5["position"]["fromArray"](_0xa27821["position"]),
        _0x21ddc5["quaternion"]["fromArray"](_0xa27821["quaternion"]),
        _0x21ddc5["updateMatrixWorld"]?.(!0x0));
    }
  }
  function _0x26bb57(_0x2ed16d) {
    if (
      _0x2279c3["doc"]["state"] !== _0x1a2d05["stateRef"] ||
      _0x1a2d05["ids"]["length"] !== _0x2279c3["doc"]["selection"]["size"] ||
      _0x1a2d05["ids"]["some"]((_0x31f6c0) => !_0x2279c3["doc"]["selection"]["has"](_0x31f6c0))
    )
      throw ((_0x1a2d05 = null), Error("对象已变化，请重新移动"));
    let _0xbe09d5 = _0x1a2d05["direction"]["clone"]()["multiplyScalar"](_0x2ed16d);
    (_0x2279c3["doc"]["transactEntities"]("修正移动距离", (_0x2e89c3) => {
      for (let _0x1b83cf of _0x1a2d05["entries"]) {
        let _0x3dd1b1 = _0x2e89c3["entities"]["find"](
          (_0x1fb132) => _0x1fb132["id"] === _0x1b83cf["id"],
        );
        if (!_0x3dd1b1) throw Error("移动对象已不存在");
        ((_0x3dd1b1["position"] = new _0x27b753["Vector3"](..._0x1b83cf["position"])
          ["add"](_0xbe09d5)
          ["toArray"]()),
          _0x1b83cf["endpoints"] &&
            _0x3dd1b1["endpoints"]["forEach"](
              (_0x115ecb, _0x3d2d3f) =>
                (_0x115ecb["point"] = new _0x27b753["Vector3"](..._0x1b83cf["endpoints"][_0x3d2d3f])
                  ["add"](_0xbe09d5)
                  ["toArray"]()),
            ));
      }
    }),
      (_0x1a2d05["stateRef"] = _0x2279c3["doc"]["state"]),
      (_0x53c6e4 = _0x2279c3["doc"]["state"]),
      (_0x2f6fe1 = _0x2279c3["doc"]["state"]["entities"]
        ["filter"]((_0x1e3215) => _0x12972a["has"](_0x1e3215["id"]))
        ["map"]((_0x143cb5) => structuredClone(_0x143cb5))),
      _0x2279c3["ui"]["setMeasure"](_0x2ed16d["toFixed"](0x1)));
  }
  function _0x49e3d6(_0x17d82b) {
    if (
      _0x4f0248 !== "rotate" ||
      !_0x400a57["base"] ||
      !_0x2279c3["viewport"]["setRay"] ||
      !_0x2279c3["input"]["pointer"]
    )
      return _0x17d82b;
    let _0x18a8f8 = _0x57c6b0();
    return (
      _0x400a57["reference"] &&
        _0x3d70da &&
        _0x3d70da["angleTo"](_0x18a8f8) > 0.000001 &&
        (_0x400a57["reference"]["projectOnPlane"](_0x18a8f8),
        _0x400a57["reference"]["lengthSq"]() < 1e-8 &&
          ((_0x400a57["reference"] = null),
          _0x2279c3["ui"]["message"]("旋转轴已改变，请重新选基准方向或输入角度")),
        (_0x3d70da = _0x18a8f8)),
      _0x2279c3["viewport"]["setRay"](
        _0x2279c3["input"]["pointer"]["x"],
        _0x2279c3["input"]["pointer"]["y"],
      ),
      _0x2279c3["viewport"]["ray"]["ray"]["intersectPlane"](
        new _0x27b753["Plane"]()["setFromNormalAndCoplanarPoint"](_0x18a8f8, _0x400a57["base"]),
        new _0x27b753["Vector3"](),
      ) || _0x17d82b
    );
  }
  function _0x434939(_0x1c46cc) {
    return _0x400a57["reference"]
      ? _0x27b753["MathUtils"]["radToDeg"](
          _0x393443(
            _0x400a57["reference"],
            _0x1c46cc["clone"]()["sub"](_0x400a57["base"]),
            _0x57c6b0(),
          ),
        )
      : 0x0;
  }
  function _0x5a7f8a(_0x84795d) {
    return new _0x27b753["Quaternion"]()["setFromAxisAngle"](
      _0x57c6b0(),
      _0x27b753["MathUtils"]["degToRad"](_0x84795d),
    );
  }
  function _0x282451(_0x360431, _0xb90a14, _0x566bc0) {
    let _0x345011 = _0x360431["clone"]()["sub"](_0x400a57["base"]),
      _0x149737 = new _0x27b753["Quaternion"]()["setFromAxisAngle"](
        _0x57c6b0(),
        _0x27b753["MathUtils"]["degToRad"](_0x566bc0 ?? _0x434939(_0x360431)),
      ),
      _0x299661 = [];
    if (((_0x1a2d05 = null), _0x4f0248 === "move" && _0xb90a14)) {
      let _0x48159a = _0x55dd6c(_0x2279c3["doc"]["state"], [..._0x12972a]),
        _0xcc3e43 = _0x2578a3(
          _0x48159a,
          new _0x27b753["Vector3"](..._0x48159a["anchor"])["add"](_0x345011),
        );
      (_0x5f5a0c(_0x2279c3, _0x48159a, _0xcc3e43, "复制对象"),
        _0x299661["push"](..._0xcc3e43["entities"]["map"]((_0x4f80d9) => _0x4f80d9["id"])),
        (_0x299661["length"] !== _0x2279c3["doc"]["selection"]["size"] ||
          _0x299661["some"]((_0x202ae8) => !_0x2279c3["doc"]["selection"]["has"](_0x202ae8))) &&
          _0x2279c3["doc"]["select"](_0x299661),
        _0x345011["lengthSq"]() > 1e-12 &&
          (_0x1a2d05 = {
            stateRef: _0x2279c3["doc"]["state"],
            ids: _0x299661,
            entries: _0xcc3e43["entities"]["map"]((_0x2ce669, _0x4e9ba8) => ({
              id: _0x2ce669["id"],
              position: [..._0x48159a["entities"][_0x4e9ba8]["position"]],
              endpoints: _0x48159a["entities"][_0x4e9ba8]["endpoints"]?.["map"]((_0x430a76) => [
                ..._0x430a76["point"],
              ]),
            })),
            direction: _0x345011["clone"]()["normalize"](),
          }),
        (_0x400a57["base"] = null),
        (_0x400a57["reference"] = null),
        (_0x400a57["duplicate"] = !0x1),
        (_0x400a57["snapFeedback"] = null),
        (_0x528f2f = null),
        (_0x3313f4 = null),
        (_0x1be167 = null),
        (_0x38156c = { axis: null }),
        _0x2279c3["viewport"]["clearPreview"](),
        (_0x53c6e4 = _0x2279c3["doc"]["state"]),
        (_0x2f6fe1 = _0x2279c3["doc"]["state"]["entities"]
          ["filter"]((_0x20c245) => _0x299661["includes"](_0x20c245["id"]))
          ["map"]((_0x86859e) => structuredClone(_0x86859e))),
        (_0x12972a = new Set(_0x299661)),
        (_0x400a57["exclude"] = []),
        _0x2279c3["input"]["clearAxis"]());
      return;
    }
    let _0x4c608b = new Map(),
      _0x1028b5 = new Set(_0x12972a);
    if (_0xb90a14) {
      for (let _0xd742c7 of _0xfce748(_0x2279c3["doc"]["state"], _0x2f6fe1))
        for (let _0x6131c7 of _0xd742c7["connectorEntityIds"]) _0x1028b5["add"](_0x6131c7);
    }
    let _0x187ba0 = _0xb90a14
        ? _0x2f6fe1["filter"]((_0xf05241) => _0x1028b5["has"](_0xf05241["id"]))
        : _0x2f6fe1,
      _0x11e5bb = new Map(
        _0xb90a14 ? _0x187ba0["map"]((_0x48cf7f) => [_0x48cf7f["id"], crypto["randomUUID"]()]) : [],
      ),
      _0x254d7b = _0xb90a14
        ? _0x30624e(_0xfce748(_0x2279c3["doc"]["state"], _0x187ba0), _0x11e5bb)
        : [],
      _0x49ba87 = _0xb90a14
        ? _0x5e2407(_0x2279c3["doc"]["state"]["assemblyNodes"], _0x254d7b, _0x11e5bb)
        : [],
      _0x257f0d = new Map(
        _0x254d7b["map"](({ sourceId: _0x4c3156, record: _0x318706 }) => [
          _0x4c3156,
          _0x318706["id"],
        ]),
      );
    (_0x2279c3["doc"][_0xb90a14 ? "transact" : "transactEntities"](
      _0xb90a14 ? "复制对象" : _0x4f0248 === "move" ? "移动对象" : "旋转对象",
      (_0x5707ea) => {
        for (let _0x547a4d of _0x187ba0) {
          let _0x47e356 = structuredClone(_0x547a4d);
          if (
            (_0xb90a14 &&
              ((_0x47e356["id"] = _0x11e5bb["get"](_0x547a4d["id"])),
              _0x47e356["groupId"] &&
                (_0x4c608b["has"](_0x47e356["groupId"]) ||
                  _0x4c608b["set"](_0x47e356["groupId"], crypto["randomUUID"]()),
                (_0x47e356["groupId"] = _0x4c608b["get"](_0x47e356["groupId"])))),
            _0x4f0248 === "move")
          )
            ((_0x47e356["position"] = new _0x27b753["Vector3"](..._0x547a4d["position"])
              ["add"](_0x345011)
              ["toArray"]()),
              _0x47e356["endpoints"] &&
                _0x47e356["endpoints"]["forEach"](
                  (_0x398258) =>
                    (_0x398258["point"] = new _0x27b753["Vector3"](..._0x398258["point"])
                      ["add"](_0x345011)
                      ["toArray"]()),
                ));
          else {
            let _0x35230c = _0x47e356["id"],
              _0x52a15c = _0x47e356["groupId"];
            Object["assign"](_0x47e356, _0x2e5dbf(_0x547a4d, _0x149737, _0x400a57["base"]), {
              id: _0x35230c,
              groupId: _0x52a15c,
            });
          }
          (_0xb90a14 &&
            _0x47e356["connectionId"] &&
            (_0x257f0d["has"](_0x47e356["connectionId"])
              ? (_0x47e356["connectionId"] = _0x257f0d["get"](_0x47e356["connectionId"]))
              : (delete _0x47e356["connectionId"], delete _0x47e356["connectionRole"])),
            _0xb90a14
              ? _0x5707ea["entities"]["push"](_0x47e356)
              : Object["assign"](
                  _0x5707ea["entities"]["find"]((_0xc1ad7b) => _0xc1ad7b["id"] === _0x547a4d["id"]),
                  _0x47e356,
                ),
            _0x299661["push"](_0x47e356["id"]));
        }
        _0xb90a14 &&
          (_0x5707ea["connections"]["push"](
            ..._0x254d7b["map"](({ record: _0x2ac6d5 }) => _0x2ac6d5),
          ),
          _0x5707ea["assemblyNodes"]["push"](..._0x49ba87));
      },
    ),
      (_0x299661["length"] !== _0x2279c3["doc"]["selection"]["size"] ||
        _0x299661["some"]((_0x3fc8ba) => !_0x2279c3["doc"]["selection"]["has"](_0x3fc8ba))) &&
        _0x2279c3["doc"]["select"](_0x299661),
      _0x4f0248 === "move" &&
        _0x345011["lengthSq"]() > 1e-12 &&
        (_0x1a2d05 = {
          stateRef: _0x2279c3["doc"]["state"],
          ids: _0x299661,
          entries: _0x187ba0["map"]((_0x233ca3) => ({
            id: _0xb90a14 ? _0x11e5bb["get"](_0x233ca3["id"]) : _0x233ca3["id"],
            position: [..._0x233ca3["position"]],
            endpoints: _0x233ca3["endpoints"]?.["map"]((_0xc65acd) => [..._0xc65acd["point"]]),
          })),
          direction: _0x345011["clone"]()["normalize"](),
        }),
      (_0x400a57["base"] = null),
      (_0x400a57["reference"] = null),
      (_0x400a57["duplicate"] = !0x1),
      (_0x400a57["snapFeedback"] = null),
      (_0x528f2f = null),
      (_0x1be167 = null),
      (_0x38156c = { axis: null }),
      _0x2279c3["viewport"]["clearPreview"](),
      (_0x53c6e4 = _0x2279c3["doc"]["state"]),
      (_0x2f6fe1 = _0x2279c3["doc"]["state"]["entities"]
        ["filter"]((_0x557e33) => _0x299661["includes"](_0x557e33["id"]))
        ["map"]((_0x2e8866) => structuredClone(_0x2e8866))),
      (_0x12972a = new Set(_0x299661)),
      (_0x400a57["exclude"] = []),
      _0x2279c3["input"]["clearAxis"]());
  }
  return _0x400a57;
}
export { Xe as a, at as b, he as c, ge as d, ot as e };
