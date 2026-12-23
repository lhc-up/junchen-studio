import { b as _0x51fc58 } from "./chunk-G27R63UJ.js";
import {
  c as _0x440e85,
  d as _0x39b85b,
  h as _0x3560d3,
  v as _0x342b9d,
} from "./chunk-MDXOG4FA.js";
import { b as _0x19e99f, c as _0x308571, e as _0x4310df } from "./chunk-225QGUR3.js";
import { a as _0xf22c12 } from "./chunk-7IOVTHGN.js";
import { a as _0x21aa0a } from "./chunk-EI7TSDDX.js";
import { a as _0x3b1d40 } from "./chunk-T7GLXWM6.js";
import { H as _0x39f922, ra as _0x123f4e, sa as _0x145095 } from "./chunk-WOMNMX6Q.js";
function ue(_0x289e42, _0x295725) {
  if (_0x295725 === void 0x0) return _0x289e42["connections"] || [];
  let _0x3a0021 = new Set(_0x295725),
    _0x3e2ed8 = (_0x289e42["connections"] || [])["filter"]((_0x27bbfe) =>
      _0x3a0021["has"](_0x27bbfe["id"]),
    );
  if (
    !_0x3a0021["size"] ||
    _0x3e2ed8["length"] !== _0x3a0021["size"] ||
    _0x3e2ed8["some"]((_0x51c9e0) => _0x51c9e0["purpose"] !== "machining-plan")
  )
    throw Error("所选连接加工记录缺失或类型不一致");
  return _0x3e2ed8;
}
function Kt(_0x4acef2, _0x152ee0, _0x2b9151) {
  if (_0x4acef2["kind"] === "tapAnnotation") return null;
  let _0x489de4 =
    _0x4acef2["face"] ||
    { "-1,0,0": "A", "0,-1,0": "B", "1,0,0": "C", "0,1,0": "D" }[
      _0x4acef2["localAxis"]["join"](",")
    ];
  if (_0x2b9151 === _0x489de4) return "entry";
  let _0x40719a = { A: "C", B: "D", C: "A", D: "B" }[_0x489de4],
    _0xdcc77c = ["A", "C"]["includes"](_0x489de4) ? 0x0 : 0x1;
  if (_0x2b9151 !== _0x40719a) return null;
  let _0x3d10b8 =
      _0x4acef2["localOrigin"][_0xdcc77c] +
      _0x4acef2["localAxis"][_0xdcc77c] * _0x4acef2["parameters"]["depth"],
    _0x371a1e = ["A", "B"]["includes"](_0x489de4)
      ? _0x152ee0["min"][_0xdcc77c]
      : _0x152ee0["max"][_0xdcc77c];
  return _0x4acef2["localAxis"][_0xdcc77c] * (_0x3d10b8 - _0x371a1e) >= -0.001 ? "exit" : null;
}
function Dt(_0xa4ee33, { recordIds: _0x2b69ff, ownerIds: _0x3f1153, recipes: _0x5ac9e6 } = {}) {
  let _0x61c5c0 = _0x2b69ff !== void 0x0 || _0x3f1153 !== void 0x0,
    _0x2aa2cd = ue(_0xa4ee33, _0x2b69ff),
    _0xa3832c = new Map(_0xa4ee33["entities"]["map"]((_0x1f58ac) => [_0x1f58ac["id"], _0x1f58ac])),
    _0x4f8206 = _0x61c5c0 ? new Set(_0x3f1153 || []) : null;
  if (_0x3f1153 !== void 0x0)
    for (let _0x1feef5 of _0x4f8206) {
      let _0x4da4bc = _0xa3832c["get"](_0x1feef5);
      if (!_0x4da4bc || _0xa4ee33["definitions"][_0x4da4bc["componentId"]]?.["kind"] !== "profile")
        throw Error("所选型材\x20" + _0x1feef5 + "\x20不存在或类型无效");
    }
  if (_0x2b69ff !== void 0x0) {
    for (let _0x47021d of _0x2aa2cd)
      for (let _0x47831e of _0x47021d["machining"] || [])
        _0x4f8206["add"](_0x47831e["ownerEntityId"]);
  }
  if (_0x4f8206 && !_0x4f8206["size"]) throw Error("所选型材没有可出图的加工记录");
  let _0x208b54 = _0x4f8206
      ? (_0xa4ee33["connections"] || [])["filter"]((_0x286975) =>
          (_0x286975["machining"] || [])["some"]((_0x12a39d) =>
            _0x4f8206["has"](_0x12a39d["ownerEntityId"]),
          ),
        )
      : _0x2aa2cd,
    _0x30912f = _0x5ac9e6
      ? _0x342b9d(_0xa4ee33, _0x5ac9e6, _0x4f8206 ? { ownerIds: [..._0x4f8206] } : {})
      : {
          operations: _0x208b54["flatMap"]((_0x2ec907) => _0x2ec907["machining"] || []),
          issues: [],
        };
  if (_0x30912f["issues"]["length"])
    throw Error(
      _0x30912f["issues"]
        ["map"](
          (_0x4b10c4) =>
            (_0x4b10c4["partNumber"] ||
              _0xa3832c["get"](_0x4b10c4["ownerEntityId"])?.["partNumber"] ||
              "连接加工") +
            "：" +
            _0x4b10c4["reason"],
        )
        ["join"]("；"),
    );
  let _0x2923f7 = new Map();
  for (let _0xcd0756 of _0x30912f["operations"]) {
    if (
      !["tapAnnotation", "counterbore", "crossBlind", "accessHole", "throughHole"]["includes"](
        _0xcd0756["kind"],
      )
    )
      continue;
    let _0x2ac57e = _0xa3832c["get"](_0xcd0756["ownerEntityId"]);
    if (!_0x2ac57e) throw Error("加工记录的所属型材不存在");
    (_0x2923f7["has"](_0x2ac57e["id"]) ||
      _0x2923f7["set"](_0x2ac57e["id"], { owner: _0x2ac57e, operations: [] }),
      _0x2923f7["get"](_0x2ac57e["id"])["operations"]["push"](_0xcd0756));
  }
  if (_0x3f1153 !== void 0x0)
    for (let _0x53c4c1 of _0x4f8206) {
      let _0x1acbb1 = _0xa3832c["get"](_0x53c4c1);
      _0x1acbb1 &&
        _0xa4ee33["definitions"][_0x1acbb1["componentId"]]?.["kind"] === "profile" &&
        !_0x2923f7["has"](_0x53c4c1) &&
        _0x2923f7["set"](_0x53c4c1, { owner: _0x1acbb1, operations: [] });
    }
  for (let _0x396b81 of _0xa4ee33["entities"])
    _0x396b81["hidden"] ||
      _0xa4ee33["definitions"][_0x396b81["componentId"]]?.["kind"] !== "profile" ||
      (_0x4f8206 && !_0x4f8206["has"](_0x396b81["id"])) ||
      (_0x440e85(_0x396b81["endSlices"]) &&
        !_0x2923f7["has"](_0x396b81["id"]) &&
        _0x2923f7["set"](_0x396b81["id"], { owner: _0x396b81, operations: [] }));
  if (!_0x2923f7["size"])
    throw Error(_0x61c5c0 ? "所选连接没有可出图的加工记录" : "工程中没有已安装连接件的加工标注");
  let _0x5278d5 = [..._0x2923f7["values"]()]
      ["sort"]((_0x73c183, _0x50a8b4) =>
        String(_0x73c183["owner"]["partNumber"])["localeCompare"](
          String(_0x50a8b4["owner"]["partNumber"]),
        ),
      )
      ["map"](({ owner: _0x5aa02c, operations: _0x520480 }) => {
        let _0x2e0a49 = _0xa4ee33["definitions"][_0x5aa02c["componentId"]];
        if (
          !_0x2e0a49?.["bounds"] ||
          !Number["isFinite"](_0x5aa02c["length"]) ||
          _0x5aa02c["length"] <= 0x0 ||
          !_0x5aa02c["partNumber"]
        )
          throw Error("加工图缺少型材编号、长度或截面尺寸");
        let _0x131c60 = _0x2e0a49["bounds"],
          _0x33435d = _0x131c60["min"],
          _0x16de8d = _0x131c60["size"];
        if (
          !Array["isArray"](_0x33435d) ||
          !Array["isArray"](_0x16de8d) ||
          ![..._0x33435d, ..._0x16de8d]["every"](Number["isFinite"]) ||
          _0x16de8d[0x0] <= 0x0 ||
          _0x16de8d[0x1] <= 0x0
        )
          throw Error("型材截面尺寸无效");
        for (let _0x91f887 of _0x520480)
          if (_0x91f887["kind"] === "tapAnnotation") {
            if (
              !["A", "B"]["includes"](_0x91f887["end"]) ||
              !Array["isArray"](_0x91f887["localXY"]) ||
              _0x91f887["localXY"]["length"] !== 0x2 ||
              !_0x91f887["localXY"]["every"](Number["isFinite"]) ||
              !_0x91f887["thread"] ||
              !Number["isFinite"](_0x91f887["effectiveDepthMm"]) ||
              _0x91f887["effectiveDepthMm"] <= 0x0
            )
              throw Error("攻丝标注缺少端面、坐标、螺纹或深度");
          } else {
            let _0x168d1b = _0x91f887["parameters"];
            if (
              !Array["isArray"](_0x91f887["localOrigin"]) ||
              _0x91f887["localOrigin"]["length"] !== 0x3 ||
              !_0x91f887["localOrigin"]["every"](Number["isFinite"]) ||
              !Array["isArray"](_0x91f887["localAxis"]) ||
              _0x91f887["localAxis"]["length"] !== 0x3 ||
              !_0x91f887["localAxis"]["every"](Number["isFinite"]) ||
              !_0x168d1b ||
              ![_0x168d1b["diameter"], _0x168d1b["depth"]]["every"](
                (_0x13eee2) => Number["isFinite"](_0x13eee2) && _0x13eee2 > 0x0,
              ) ||
              (!["accessHole", "throughHole"]["includes"](_0x91f887["kind"]) &&
                ![_0x168d1b["secondDiameter"], _0x168d1b["secondDepth"]]["every"](
                  (_0x45921c) => Number["isFinite"](_0x45921c) && _0x45921c > 0x0,
                ))
            )
              throw Error("切孔记录缺少真实孔径、深度、坐标或孔轴");
            let _0x14fb4f =
              (_0x91f887["endAnchor"] ? _0x5aa02c["length"] : 0x0) + _0x91f887["localOrigin"][0x2];
            if (_0x14fb4f < 0x0 || _0x14fb4f > _0x5aa02c["length"])
              throw Error(
                _0x5aa02c["partNumber"] +
                  "\x20的\x20" +
                  (_0x520480["indexOf"](_0x91f887) + 0x1) +
                  "\x20号孔超出型材长度，局部\x20Z=" +
                  _0x14fb4f,
              );
          }
        return { owner: _0x5aa02c, definition: _0x2e0a49, operations: _0x520480 };
      }),
    _0x3a01ff = (_0x3a36dd) => Number(_0x3a36dd)["toFixed"](0x6),
    _0x38547f = (_0x4015a0, _0x3ef048) =>
      _0x4015a0["kind"] === "tapAnnotation"
        ? [
            "tap",
            _0x4015a0["end"],
            _0x4015a0["localXY"]["map"](_0x3a01ff),
            _0x4015a0["thread"],
            _0x3a01ff(_0x4015a0["effectiveDepthMm"]),
            _0x4015a0["pilotDiameterMm"] ?? null,
          ]
        : [
            _0x4015a0["kind"],
            _0x4015a0["face"] ||
              { "-1,0,0": "A", "0,-1,0": "B", "1,0,0": "C", "0,1,0": "D" }[
                _0x4015a0["localAxis"]["join"](",")
              ] ||
              null,
            [
              _0x4015a0["localOrigin"][0x0],
              _0x4015a0["localOrigin"][0x1],
              (_0x4015a0["endAnchor"] ? _0x3ef048 : 0x0) + _0x4015a0["localOrigin"][0x2],
            ]["map"](_0x3a01ff),
            _0x4015a0["localAxis"]["map"](_0x3a01ff),
            _0x3a01ff(_0x4015a0["parameters"]["diameter"]),
            _0x3a01ff(_0x4015a0["parameters"]["depth"]),
            _0x4015a0["parameters"]["secondDiameter"] == null
              ? null
              : _0x3a01ff(_0x4015a0["parameters"]["secondDiameter"]),
            _0x4015a0["parameters"]["secondDepth"] == null
              ? null
              : _0x3a01ff(_0x4015a0["parameters"]["secondDepth"]),
          ],
    _0xddbec1 = new Map();
  for (let _0x151079 of _0x5278d5) {
    let _0x1c9586 = JSON["stringify"]([
        _0x151079["owner"]["componentId"],
        _0x3a01ff(_0x151079["owner"]["length"]),
        _0x440e85(_0x151079["owner"]["endSlices"]) || null,
        _0x151079["operations"]
          ["map"]((_0x26f53b) => _0x38547f(_0x26f53b, _0x151079["owner"]["length"]))
          ["map"](JSON["stringify"])
          ["sort"](),
      ]),
      _0x3a6562 = _0xddbec1["get"](_0x1c9586);
    _0x3a6562
      ? (_0x3a6562["memberIds"]["push"](_0x151079["owner"]["id"]),
        _0x3a6562["partNumbers"]["push"](_0x151079["owner"]["partNumber"]),
        _0x3a6562["quantity"]++)
      : _0xddbec1["set"](_0x1c9586, {
          ..._0x151079,
          memberIds: [_0x151079["owner"]["id"]],
          partNumbers: [_0x151079["owner"]["partNumber"]],
          quantity: 0x1,
        });
  }
  let _0x4e25bd = [..._0xddbec1["values"]()],
    _0x284d8e = new Set(_0x208b54["map"]((_0xa65128) => _0xa65128["id"])),
    _0x1b47a1 = (_0xa4ee33["assemblyNodes"] || [])["filter"](
      (_0x531a67) =>
        _0x531a67["memberConnectionIds"]?.["some"]((_0x27b340) => _0x284d8e["has"](_0x27b340)) ||
        !_0x61c5c0,
    ),
    _0xcd0930 = new Set([
      ..._0x284d8e,
      ..._0x1b47a1["flatMap"]((_0xc76a1) => _0xc76a1["memberConnectionIds"] || []),
    ]),
    _0x5e3ab8 = new Map();
  for (let _0x279142 of _0xa4ee33["connections"] || []) {
    if (!_0xcd0930["has"](_0x279142["id"])) continue;
    let _0x4534c9 = _0x279142["specifiedHardware"]?.["find"](
      (_0xbd0963) => _0xbd0963["role"] === "screw",
    );
    for (let _0x2b3bf2 of _0x279142["specifiedHardware"] || []) {
      let _0xe9fd79 =
          _0x2b3bf2["role"] === "clip" && _0x4534c9
            ? {
                standard: _0x4534c9["standard"],
                thread: _0x4534c9["thread"],
                lengthMm: _0x4534c9["lengthMm"],
                sku: _0x4534c9["sku"],
              }
            : void 0x0,
        _0x489fdc = JSON["stringify"]([
          _0x2b3bf2["role"],
          _0x2b3bf2["standard"],
          _0x2b3bf2["thread"],
          _0x2b3bf2["lengthMm"],
          _0x2b3bf2["sku"],
          _0xe9fd79,
        ]),
        _0x1fe92b = _0x5e3ab8["get"](_0x489fdc);
      _0x5e3ab8["set"](
        _0x489fdc,
        _0x1fe92b
          ? { ..._0x1fe92b, quantity: _0x1fe92b["quantity"] + _0x2b3bf2["quantity"] }
          : { ..._0x2b3bf2, ...(_0xe9fd79 ? { pairedScrew: _0xe9fd79 } : {}) },
      );
    }
  }
  let _0x4eb217 = [..._0x5e3ab8["values"]()];
  return {
    panels: _0x4e25bd,
    hardware: _0x4eb217,
    nodes: _0x1b47a1,
    entities: _0xa3832c,
    selected: _0x61c5c0,
    title:
      _0x3f1153 !== void 0x0 ? "所选型材加工图" : _0x61c5c0 ? "所选连接加工图" : "连接件加工标注图",
  };
}
function gt(_0x4210a8, _0x539391, _0x25585e) {
  let [_0x5416eb, _0x4677af] = _0x25585e,
    _0x203b8d = _0x4210a8["min"],
    _0x6f0c0a = _0x4210a8["size"];
  return [
    _0x539391 === "A" ? _0x203b8d[0x0] + _0x6f0c0a[0x0] - _0x5416eb : _0x5416eb - _0x203b8d[0x0],
    _0x4677af - _0x203b8d[0x1],
  ];
}
function it(_0x2736ce, _0x3d7be4, _0x631956) {
  let _0x17dcb9 = _0x2736ce["min"],
    _0xfb5cae = _0x2736ce["size"];
  switch (_0x3d7be4) {
    case "A":
      return [_0x17dcb9[0x1] + _0xfb5cae[0x1] - _0x631956[0x1], _0xfb5cae[0x1]];
    case "B":
      return [_0x631956[0x0] - _0x17dcb9[0x0], _0xfb5cae[0x0]];
    case "C":
      return [_0x631956[0x1] - _0x17dcb9[0x1], _0xfb5cae[0x1]];
    case "D":
      return [_0x17dcb9[0x0] + _0xfb5cae[0x0] - _0x631956[0x0], _0xfb5cae[0x0]];
    default:
      throw Error("未知型材侧面");
  }
}
function pt(_0x4bbbfc, _0x32bc6f, _0x202e0e) {
  let _0x278596 = ["A", "C"]["includes"](_0x32bc6f) ? 0x0 : 0x1,
    _0x34e6f7 = ["A", "B"]["includes"](_0x32bc6f)
      ? _0x4bbbfc["max"][_0x278596]
      : _0x4bbbfc["min"][_0x278596],
    _0x329b46 = _0x4bbbfc["size"][0x1 - _0x278596],
    _0x3aff66 = 0.0001,
    _0x1e188b = _0x202e0e["filter"](
      (_0x42e0a6) =>
        Math["abs"](_0x42e0a6["a"][_0x278596] - _0x34e6f7) <= _0x3aff66 &&
        Math["abs"](_0x42e0a6["b"][_0x278596] - _0x34e6f7) <= _0x3aff66,
    )
      ["map"]((_0x25bfd3) =>
        [
          it(_0x4bbbfc, _0x32bc6f, _0x25bfd3["a"])[0x0],
          it(_0x4bbbfc, _0x32bc6f, _0x25bfd3["b"])[0x0],
        ]["sort"]((_0x730766, _0x39b711) => _0x730766 - _0x39b711),
      )
      ["filter"](([_0x466c76, _0x101d85]) => _0x101d85 - _0x466c76 > _0x3aff66)
      ["sort"]((_0x4524c0, _0x4af6c1) => _0x4524c0[0x0] - _0x4af6c1[0x0]),
    _0x352853 = [];
  for (let [_0x428911, _0x677503] of _0x1e188b) {
    let _0x40efa7 = _0x352853["at"](-0x1);
    _0x40efa7 && _0x428911 <= _0x40efa7[0x1] + _0x3aff66
      ? (_0x40efa7[0x1] = Math["max"](_0x40efa7[0x1], _0x677503))
      : _0x352853["push"]([_0x428911, _0x677503]);
  }
  let _0x5e75ff = [];
  for (let _0x2d1240 = 0x1; _0x2d1240 < _0x352853["length"]; _0x2d1240++)
    if (_0x352853[_0x2d1240][0x0] - _0x352853[_0x2d1240 - 0x1][0x1] > _0x3aff66) {
      let _0x7c0cb = _0x352853[_0x2d1240 - 0x1][0x1],
        _0x398703 = _0x352853[_0x2d1240][0x0];
      _0x7c0cb > _0x3aff66 &&
        _0x398703 < _0x329b46 - _0x3aff66 &&
        _0x5e75ff["push"](_0x7c0cb, _0x398703);
    }
  return _0x5e75ff;
}
var R = (_0x4e153f, _0xe3d8c5) => _0x4e153f + "\x0a" + _0xe3d8c5 + "\x0a",
  J = (_0x239673) => Number(_0x239673["toFixed"](0x5)),
  Wt = (_0x5d51e9) =>
    String(_0x5d51e9)["replace"](/[^\x20-\x7e]/gu, (_0x214c8a) =>
      _0x214c8a["split"]("")
        ["map"](
          (_0x4290b4) =>
            "\x5cU+" +
            _0x4290b4["charCodeAt"](0x0)["toString"](0x10)["toUpperCase"]()["padStart"](0x4, "0"),
        )
        ["join"](""),
    );
function Nt(_0x5b61e5) {
  let _0x353d83 = _0x5b61e5?.["parts"];
  if (!Array["isArray"](_0x353d83) || !_0x353d83["length"])
    throw Error("DXF\x20端视缺少真实型材截面网格");
  let _0x395431 = 0x1 / 0x0;
  for (let _0x12d20b of _0x353d83)
    for (let _0xe71cf4 = 0x2; _0xe71cf4 < _0x12d20b["positions"]["length"]; _0xe71cf4 += 0x3)
      _0x395431 = Math["min"](_0x395431, _0x12d20b["positions"][_0xe71cf4]);
  if (!Number["isFinite"](_0x395431)) throw Error("DXF\x20型材截面网格无效");
  let _0x2e1687 = new Map(),
    _0x4445ad = (_0x522946, _0x1987e3) =>
      Array["from"](_0x522946["positions"]["slice"](_0x1987e3 * 0x3, _0x1987e3 * 0x3 + 0x3)),
    _0x5bd4d0 = (_0x147de8) =>
      _0x147de8["slice"](0x0, 0x2)
        ["map"]((_0x2947ea) => Math["round"](_0x2947ea * 0x186a0))
        ["join"](",");
  for (let _0x18a6de of _0x353d83)
    for (let _0x5d7303 = 0x0; _0x5d7303 < _0x18a6de["indices"]["length"]; _0x5d7303 += 0x3) {
      let _0x144a4e = [0x0, 0x1, 0x2]["map"]((_0x355e4a) =>
        _0x4445ad(_0x18a6de, _0x18a6de["indices"][_0x5d7303 + _0x355e4a]),
      );
      if (!_0x144a4e["some"]((_0x249d8c) => Math["abs"](_0x249d8c[0x2] - _0x395431) > 0.0001))
        for (let _0x1eb136 = 0x0; _0x1eb136 < 0x3; _0x1eb136++) {
          let _0x49c4e1 = _0x144a4e[_0x1eb136],
            _0x63db8e = _0x144a4e[(_0x1eb136 + 0x1) % 0x3],
            _0x1cfab9 = _0x5bd4d0(_0x49c4e1),
            _0x55a4b5 = _0x5bd4d0(_0x63db8e);
          if (_0x1cfab9 === _0x55a4b5) continue;
          let _0x391a27 =
              _0x1cfab9 < _0x55a4b5 ? _0x1cfab9 + "|" + _0x55a4b5 : _0x55a4b5 + "|" + _0x1cfab9,
            _0x46b507 = _0x2e1687["get"](_0x391a27);
          _0x2e1687["set"](
            _0x391a27,
            _0x46b507
              ? { ..._0x46b507, count: _0x46b507["count"] + 0x1 }
              : { a: _0x49c4e1, b: _0x63db8e, count: 0x1 },
          );
        }
    }
  let _0x5aa4f0 = [..._0x2e1687["values"]()]["filter"]((_0x34e04c) => _0x34e04c["count"] === 0x1);
  if (!_0x5aa4f0["length"]) throw Error("DXF\x20无法从原始网格提取真实端面轮廓");
  return _0x5aa4f0;
}
function Zt(_0x508ba5, { referenceReason: _0x1a39f4 = null } = {}) {
  let _0x564032 = _0x1a39f4 ? null : at(_0x508ba5),
    _0x440d2a = [],
    _0x4d8c74 = 0x1000,
    _0x20eb1c = (_0xb53d23, _0x59dcbc, _0x2794d7, _0x3e18a7) =>
      _0x440d2a["push"](
        "0\x0a" +
          _0xb53d23 +
          "\x0a5\x0a" +
          (_0x4d8c74++)["toString"](0x10)["toUpperCase"]() +
          "\x0a330\x0a17\x0a100\x0aAcDbEntity\x0a8\x0a" +
          _0x59dcbc +
          "\x0a" +
          (_0x3e18a7 ? "62\x0a" + _0x3e18a7 + "\x0a" : "") +
          "100\x0aAcDb" +
          (_0xb53d23[0x0] + _0xb53d23["slice"](0x1)["toLowerCase"]()) +
          "\x0a" +
          _0x2794d7 +
          (_0xb53d23 === "TEXT" ? "7\x0aALU_CJK\x0a100\x0aAcDbText\x0a" : ""),
      ),
    _0x117447 = (_0x493fdc) =>
      _0x493fdc === "section" || _0x493fdc === "outline" || _0x493fdc === "groove"
        ? "OUTLINE"
        : _0x493fdc === "hole" ||
            _0x493fdc === "counterbore" ||
            _0x493fdc === "tap" ||
            _0x493fdc === "tapMarker" ||
            _0x493fdc === "marker"
          ? "HOLE"
          : _0x493fdc === "dimension" ||
              _0x493fdc === "dimensionText" ||
              _0x493fdc === "stationDimension" ||
              _0x493fdc === "stationText"
            ? "DIM"
            : _0x493fdc === "frame"
              ? "REF"
              : "NOTE";
  for (let [_0x136bab, _0x508ce0] of (_0x564032?.["pages"] || [])["entries"]()) {
    let _0x4bdd8a = _0x136bab * (_0x564032["height"] + 0x6);
    for (let _0x6def7f of _0x508ce0["items"]) {
      let _0x467f33 =
        _0x6def7f["style"] === "tapMarker"
          ? 0x1
          : _0x6def7f["style"] === "stationDimension" || _0x6def7f["style"] === "stationText"
            ? 0x5
            : _0x6def7f["style"] === "hole" || _0x6def7f["style"] === "counterbore"
              ? 0x7
              : void 0x0;
      _0x6def7f["type"] === "line"
        ? _0x20eb1c(
            "LINE",
            _0x117447(_0x6def7f["style"]),
            R(0xa, J(_0x6def7f["x1"])) +
              R(0x14, J(-_0x6def7f["y1"] - _0x4bdd8a)) +
              R(0x1e, 0x0) +
              R(0xb, J(_0x6def7f["x2"])) +
              R(0x15, J(-_0x6def7f["y2"] - _0x4bdd8a)) +
              R(0x1f, 0x0),
            _0x467f33,
          )
        : _0x6def7f["type"] === "circle"
          ? _0x20eb1c(
              "CIRCLE",
              _0x117447(_0x6def7f["style"]),
              R(0xa, J(_0x6def7f["x"])) +
                R(0x14, J(-_0x6def7f["y"] - _0x4bdd8a)) +
                R(0x1e, 0x0) +
                R(0x28, J(_0x6def7f["r"])),
              _0x467f33,
            )
          : _0x20eb1c(
              "TEXT",
              _0x117447(_0x6def7f["style"]),
              R(0xa, J(_0x6def7f["x"])) +
                R(0x14, J(-_0x6def7f["y"] - _0x4bdd8a)) +
                R(0x1e, 0x0) +
                R(0x28, J(_0x6def7f["size"])) +
                R(0x1, Wt(_0x6def7f["value"])) +
                (_0x6def7f["angle"] ? R(0x32, J(-_0x6def7f["angle"])) : ""),
              _0x467f33,
            );
    }
  }
  let _0x3cdd73 = 0x0,
    _0x524246 = (_0x2a909f, _0x50d504, _0x5faa89, _0x27d280, _0x4f7ed3 = "MODEL_1_1") =>
      _0x20eb1c(
        "LINE",
        _0x4f7ed3,
        R(0xa, J(_0x2a909f)) +
          R(0x14, J(_0x50d504)) +
          R(0x1e, 0x0) +
          R(0xb, J(_0x5faa89)) +
          R(0x15, J(_0x27d280)) +
          R(0x1f, 0x0),
      ),
    _0x4d9a48 = (_0x93ea25, _0xa867ae, _0x1958ea) =>
      _0x20eb1c(
        "CIRCLE",
        "MODEL_HOLE",
        R(0xa, J(_0x93ea25)) + R(0x14, J(_0xa867ae)) + R(0x1e, 0x0) + R(0x28, J(_0x1958ea / 0x2)),
      ),
    _0x3d42d1 = (_0x26bcd6, _0x2b841c, _0x243cda) =>
      _0x20eb1c(
        "TEXT",
        "MODEL_NOTE",
        R(0xa, J(_0x26bcd6)) +
          R(0x14, J(_0x2b841c)) +
          R(0x1e, 0x0) +
          R(0x28, 0x3) +
          R(0x1, Wt(_0x243cda)),
      );
  for (let [_0x22fa16, _0x2587ea] of _0x508ba5["panels"]["entries"]()) {
    let {
        owner: _0x19f561,
        definition: _0x5c1cb1,
        operations: _0x80f6ba,
        quantity: _0x3b3173,
      } = _0x2587ea,
      _0x3b8023 = _0x5c1cb1["bounds"],
      _0x4acb61 = _0x3b8023["size"],
      _0x2a0edd = 0x15e,
      _0x418fbd = Nt(_0x5c1cb1["meshData"]),
      _0x5ef5f3 = Math["max"](_0x4acb61[0x0], _0x4acb61[0x1]);
    _0x3d42d1(
      _0x2a0edd,
      _0x3cdd73 + _0x5ef5f3 + 0xd,
      _0x1a39f4
        ? "设计参考\x20不可投产\x20孔位未核实\x20" +
            (_0x2587ea["partNumbers"]?.["join"]("\x20/\x20") || _0x19f561["partNumber"]) +
            "\x20L=" +
            _0x19f561["length"] +
            "\x20mm\x20\x20" +
            _0x1a39f4
        : "G" +
            String(_0x22fa16 + 0x1)["padStart"](0x3, "0") +
            "\x20\x201:1\x20REAL-MM\x20\x20" +
            (_0x5c1cb1["sku"] || _0x5c1cb1["abstractId"] || "") +
            "\x20\x20L=" +
            _0x19f561["length"] +
            "\x20\x20QTY=" +
            _0x3b3173 +
            "\x20\x20SAME\x20HOLES\x20IN\x20FOUR\x20VIEWS",
    );
    for (let [_0x6d3c39, _0x435dbc] of [..."ABCD"]["entries"]()) {
      let _0x5715e6 = ["A", "C"]["includes"](_0x435dbc) ? _0x4acb61[0x1] : _0x4acb61[0x0],
        _0x36bd22 = _0x3cdd73 - _0x6d3c39 * (_0x5ef5f3 + 0x12);
      (_0x524246(_0x2a0edd, _0x36bd22, _0x2a0edd + _0x19f561["length"], _0x36bd22),
        _0x524246(
          _0x2a0edd + _0x19f561["length"],
          _0x36bd22,
          _0x2a0edd + _0x19f561["length"],
          _0x36bd22 + _0x5715e6,
        ),
        _0x524246(
          _0x2a0edd + _0x19f561["length"],
          _0x36bd22 + _0x5715e6,
          _0x2a0edd,
          _0x36bd22 + _0x5715e6,
        ),
        _0x524246(_0x2a0edd, _0x36bd22 + _0x5715e6, _0x2a0edd, _0x36bd22));
      for (let _0x69e423 of pt(_0x3b8023, _0x435dbc, _0x418fbd))
        _0x524246(
          _0x2a0edd,
          _0x36bd22 + _0x69e423,
          _0x2a0edd + _0x19f561["length"],
          _0x36bd22 + _0x69e423,
        );
      _0x3d42d1(
        _0x2a0edd,
        _0x36bd22 + _0x5715e6 + 0x4,
        _0x435dbc + "\x20FACE\x20·\x20Z\x20FROM\x20L\x20·\x201:1",
      );
      for (let _0x6a94c8 of _0x80f6ba) {
        if (_0x6a94c8["kind"] === "tapAnnotation") continue;
        let _0x28b52a = Kt(_0x6a94c8, _0x3b8023, _0x435dbc);
        if (!_0x28b52a) continue;
        let _0x3ff0de =
            (_0x6a94c8["endAnchor"] ? _0x19f561["length"] : 0x0) + _0x6a94c8["localOrigin"][0x2],
          _0x455c0e = it(_0x3b8023, _0x435dbc, _0x6a94c8["localOrigin"])[0x0],
          _0x1311fc = _0x6a94c8["parameters"];
        (_0x4d9a48(_0x2a0edd + _0x3ff0de, _0x36bd22 + _0x455c0e, _0x1311fc["diameter"]),
          _0x28b52a === "entry" &&
            _0x1311fc["secondDiameter"] &&
            _0x4d9a48(_0x2a0edd + _0x3ff0de, _0x36bd22 + _0x455c0e, _0x1311fc["secondDiameter"]));
      }
    }
    let _0x516ded = _0x3cdd73 - 0x4 * (_0x5ef5f3 + 0x12) - _0x5ef5f3,
      _0x554bf3 = [];
    for (let [_0x5b301a, _0x5510d8] of ["A", "B"]["entries"]()) {
      let _0x5f164c = _0x2a0edd + _0x5b301a * (_0x5ef5f3 + 0x12);
      for (let _0x3dcf4d of _0x418fbd) {
        let _0x1b67eb = gt(_0x3b8023, _0x5510d8, _0x3dcf4d["a"]),
          _0x39c7ff = gt(_0x3b8023, _0x5510d8, _0x3dcf4d["b"]);
        _0x524246(
          _0x5f164c + _0x1b67eb[0x0],
          _0x516ded + _0x1b67eb[0x1],
          _0x5f164c + _0x39c7ff[0x0],
          _0x516ded + _0x39c7ff[0x1],
        );
      }
      _0x3d42d1(
        _0x5f164c,
        _0x516ded + _0x5ef5f3 + 0x4,
        (_0x5510d8 === "A" ? "L" : "R") + "\x20END\x201:1",
      );
      for (let _0x21c771 of _0x80f6ba)
        if (_0x21c771["kind"] === "tapAnnotation" && _0x21c771["end"] === _0x5510d8) {
          let [_0x5a1948, _0x58768d] = gt(_0x3b8023, _0x5510d8, _0x21c771["localXY"]);
          (_0x524246(
            _0x5f164c + _0x5a1948 - 1.5,
            _0x516ded + _0x58768d,
            _0x5f164c + _0x5a1948 + 1.5,
            _0x516ded + _0x58768d,
            "MODEL_HOLE",
          ),
            _0x524246(
              _0x5f164c + _0x5a1948,
              _0x516ded + _0x58768d - 1.5,
              _0x5f164c + _0x5a1948,
              _0x516ded + _0x58768d + 1.5,
              "MODEL_HOLE",
            ),
            _0x554bf3["push"](
              (_0x5510d8 === "A" ? "L" : "R") +
                "端攻丝\x20" +
                _0x21c771["thread"] +
                "\x20深" +
                _0x21c771["effectiveDepthMm"] +
                "\x20X" +
                _0x21c771["localXY"][0x0] +
                "\x20Y" +
                _0x21c771["localXY"][0x1],
            ));
        }
    }
    (_0x554bf3["forEach"]((_0x5f2a84, _0x3bb50e) =>
      _0x3d42d1(_0x2a0edd, _0x516ded - 0x8 - _0x3bb50e * 0x5, _0x5f2a84),
    ),
      (_0x3cdd73 = _0x516ded - _0x5ef5f3 - Math["max"](0x23, 0xd + _0x554bf3["length"] * 0x5)));
  }
  if (!_0xf22c12["includes"]("__ALU_ENTITIES__") || !_0xf22c12["includes"]("__ALU_HANDSEED__"))
    throw Error("DXF\x20基础结构缺少实体或句柄标记");
  return _0xf22c12["replace"]("__ALU_ENTITIES__", _0x440d2a["join"](""))["replace"](
    "__ALU_HANDSEED__",
    _0x4d8c74["toString"](0x10)["toUpperCase"](),
  );
}
var It = ["A面(+X)留长", "B面(+Y)留长", "C面(-X)留长", "D面(-Y)留长"],
  Jt = { width: 0x129, height: 0xd2 },
  yt = 0x8a,
  ut = 6.5,
  lt = 5.7,
  jt = 0xc3,
  et = (_0x31a5f1) => Number(_0x31a5f1["toFixed"](0x4)),
  I = (_0x41e682) =>
    Number(_0x41e682)
      ["toFixed"](0x2)
      ["replace"](/\.00$/, "")
      ["replace"](/(\.\d)0$/, "$1"),
  ee = (_0x15cfdb) =>
    String(_0x15cfdb)["replace"](
      /[&<>"']/g,
      (_0x4cb9f1) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&apos;" })[_0x4cb9f1],
    ),
  $t = (_0x21a34c) =>
    _0x21a34c["face"] ||
    { "-1,0,0": "A", "0,-1,0": "B", "1,0,0": "C", "0,1,0": "D" }[
      _0x21a34c["localAxis"]?.["join"](",")
    ] ||
    "?",
  tt = (_0xf4a379, _0x42125b) =>
    (_0xf4a379["endAnchor"] ? _0x42125b : 0x0) + _0xf4a379["localOrigin"][0x2],
  ft = (_0x1cf271) => JSON["stringify"](_0x1cf271),
  S = (_0x14944e, _0x3fd5ff, _0x592fd1, _0xee1879, _0x499043 = 2.8, _0x3c1ad0 = "note") =>
    _0x14944e["push"]({
      type: "text",
      x: et(_0x3fd5ff),
      y: et(_0x592fd1),
      value: String(_0xee1879),
      size: _0x499043,
      style: _0x3c1ad0,
    }),
  K = (_0x13fa25, _0x2bded1, _0x3e625d, _0x3b2bc3, _0x4dfbe1, _0x1fcdac = "outline") =>
    _0x13fa25["push"]({
      type: "line",
      x1: et(_0x2bded1),
      y1: et(_0x3e625d),
      x2: et(_0x3b2bc3),
      y2: et(_0x4dfbe1),
      style: _0x1fcdac,
    }),
  Ft = (_0x24c06f, _0xc4e1bd, _0xfdda23, _0x5be257, _0x240596 = "hole") =>
    _0x24c06f["push"]({
      type: "circle",
      x: et(_0xc4e1bd),
      y: et(_0xfdda23),
      r: et(_0x5be257),
      style: _0x240596,
    }),
  wt = (_0x4fe4e5, _0x53c49b, _0x5e19ba = "outline") => {
    for (let _0x19be29 = 0x0; _0x19be29 < _0x53c49b["length"] - 0x1; _0x19be29++)
      K(_0x4fe4e5, ..._0x53c49b[_0x19be29], ..._0x53c49b[_0x19be29 + 0x1], _0x5e19ba);
  },
  ct = (_0x1f8a1f, _0x5a403c, _0x2e51f5, _0x490cca, _0x1e297d, _0x1e11a7 = "frame") =>
    wt(
      _0x1f8a1f,
      [
        [_0x5a403c, _0x2e51f5],
        [_0x5a403c + _0x490cca, _0x2e51f5],
        [_0x5a403c + _0x490cca, _0x2e51f5 + _0x1e297d],
        [_0x5a403c, _0x2e51f5 + _0x1e297d],
        [_0x5a403c, _0x2e51f5],
      ],
      _0x1e11a7,
    );
function fe(_0x1ab51e) {
  let _0x3c1cae = new Map();
  for (let _0x462800 of _0x1ab51e["operations"]) {
    let _0x1212af =
        _0x462800["kind"] === "tapAnnotation"
          ? _0x462800["end"] === "A"
            ? "L\x20端"
            : "R\x20端"
          : $t(_0x462800) + "\x20面",
      _0x5c3442 = _0x462800["parameters"],
      _0x86c3 =
        _0x462800["kind"] === "tapAnnotation"
          ? "X\x20" + I(_0x462800["localXY"][0x0]) + "\x20/\x20Y\x20" + I(_0x462800["localXY"][0x1])
          : { A: "B", B: "C", C: "D", D: "A" }[_0x1212af[0x0]] +
            "边\x20" +
            I(it(_0x1ab51e["definition"]["bounds"], _0x1212af[0x0], _0x462800["localOrigin"])[0x0]),
      _0x298dee =
        _0x462800["kind"] === "tapAnnotation"
          ? "攻丝\x20" +
            _0x462800["thread"] +
            "\x20有效深\x20" +
            I(_0x462800["effectiveDepthMm"]) +
            (_0x462800["pilotDiameterMm"]
              ? "\x20底孔\x20Ø" + I(_0x462800["pilotDiameterMm"])
              : "\x20底孔待定")
          : _0x462800["kind"] === "crossBlind"
            ? "Ø" +
              I(_0x5c3442["diameter"]) +
              "\x20盲孔深\x20" +
              I(_0x5c3442["depth"]) +
              "\x20/\x20Ø" +
              I(_0x5c3442["secondDiameter"]) +
              "\x20深\x20" +
              I(_0x5c3442["secondDepth"])
            : _0x462800["kind"] === "counterbore"
              ? _0x462800["recipeId"] === "user-3030" &&
                _0x5c3442["diameter"] === 0x9 &&
                _0x5c3442["secondDiameter"] === 0xe &&
                _0x5c3442["secondDepth"] === 6.5
                ? "30系列沉头孔"
                : "Ø" +
                  I(_0x5c3442["diameter"]) +
                  "\x20通孔\x20/\x20沉孔\x20Ø" +
                  I(_0x5c3442["secondDiameter"]) +
                  "\x20深\x20" +
                  I(_0x5c3442["secondDepth"])
              : "Ø" +
                I(_0x5c3442["diameter"]) +
                (_0x462800["kind"] === "throughHole" ||
                _0x5c3442["depth"] >=
                  _0x1ab51e["definition"]["bounds"]["size"][
                    ["A", "C"]["includes"](_0x1212af[0x0]) ? 0x0 : 0x1
                  ] -
                    0.001
                  ? "\x20通孔"
                  : "\x20操作孔\x20深\x20" + I(_0x5c3442["depth"])),
      _0x3696a3 = ft([
        _0x1212af,
        _0x86c3,
        _0x462800["kind"],
        _0x5c3442,
        _0x462800["thread"],
        _0x462800["effectiveDepthMm"],
        _0x462800["pilotDiameterMm"],
      ]);
    (_0x3c1cae["has"](_0x3696a3) ||
      _0x3c1cae["set"](_0x3696a3, {
        face: _0x1212af,
        transverse: _0x86c3,
        spec: _0x298dee,
        operations: [],
      }),
      _0x3c1cae["get"](_0x3696a3)["operations"]["push"](_0x462800));
  }
  return [..._0x3c1cae["values"]()]
    ["sort"](
      (_0x1a6dc2, _0x58ae92) =>
        _0x1a6dc2["face"]["localeCompare"](_0x58ae92["face"]) ||
        Math["min"](
          ..._0x1a6dc2["operations"]["map"]((_0x1c907c) =>
            _0x1c907c["kind"] === "tapAnnotation"
              ? 0x0
              : tt(_0x1c907c, _0x1ab51e["owner"]["length"]),
          ),
        ) -
          Math["min"](
            ..._0x58ae92["operations"]["map"]((_0x2521c8) =>
              _0x2521c8["kind"] === "tapAnnotation"
                ? 0x0
                : tt(_0x2521c8, _0x1ab51e["owner"]["length"]),
            ),
          ) ||
        ft([_0x1a6dc2["transverse"], _0x1a6dc2["spec"]])["localeCompare"](
          ft([_0x58ae92["transverse"], _0x58ae92["spec"]]),
        ),
    )
    ["map"]((_0xb95026, _0x2cfa08) => ({
      ..._0xb95026,
      id: "H" + (_0x2cfa08 + 0x1),
      operations: _0xb95026["operations"]["sort"]((_0x4d8f21, _0x44a699) =>
        _0x4d8f21["kind"] === "tapAnnotation"
          ? _0x4d8f21["end"]["localeCompare"](_0x44a699["end"])
          : tt(_0x4d8f21, _0x1ab51e["owner"]["length"]) -
            tt(_0x44a699, _0x1ab51e["owner"]["length"]),
      ),
    }));
}
function be(_0x3b0737) {
  let _0x33ae87 = _0x440e85(_0x3b0737["owner"]?.["endSlices"]);
  if (!_0x33ae87) return [];
  let _0x112a9b = _0x3b0737["definition"]["bounds"],
    _0x46095f = _0x3b0737["owner"]["length"],
    _0x2fdb5e = [],
    _0x31ae8f = _0x33ae87["start"] ? _0x39b85b(_0x112a9b, _0x33ae87["start"]) : 0x0,
    _0x2c8523 = _0x33ae87["end"] ? _0x39b85b(_0x112a9b, _0x33ae87["end"]) : 0x0,
    _0x2d1a2e = Math["max"](0x0, _0x46095f - _0x31ae8f - _0x2c8523),
    _0x4d0d14 = 0x1;
  for (let [_0x25a009, _0x55aeee, _0x27130f] of [
    ["start", "L\x20端", _0x31ae8f],
    ["end", "R\x20端", _0x2c8523],
  ]) {
    let _0x4599b1 = _0x33ae87[_0x25a009];
    _0x4599b1 &&
      _0x2fdb5e["push"]({
        id: "S" + _0x4d0d14++,
        face: _0x55aeee + "斜切",
        count: "1",
        stations: _0x25a009 === "start" ? "0（外尖）" : I(_0x46095f) + "（外尖）",
        transverse: It[_0x4599b1["orient"]] || "+X\x20留长",
        spec:
          "锯切\x20" +
          I(_0x4599b1["angle"]) +
          "°\x20·\x20退让深\x20" +
          I(_0x27130f) +
          "\x20mm\x20·\x20总长\x20" +
          I(_0x46095f) +
          "\x20/\x20短边\x20" +
          I(_0x2d1a2e) +
          "\x20mm",
      });
  }
  return _0x2fdb5e;
}
function Gt(_0x54e9ff, _0x368fdc) {
  let _0x445a56 = be(_0x54e9ff);
  if (!_0x368fdc["length"] && !_0x445a56["length"])
    return [
      { id: "—", face: "—", count: "0", stations: "无加工，仅下料", transverse: "—", spec: "—" },
    ];
  let _0x304bc2 = new Set(),
    _0x34d4b9 = _0x368fdc["flatMap"]((_0x389995) => {
      if (_0x304bc2["has"](_0x389995["id"])) return [];
      if (_0x389995["face"] === "L\x20端") {
        let _0x2e0636 = _0x368fdc["find"](
          (_0x9a73e8) =>
            _0x9a73e8["face"] === "R\x20端" &&
            _0x9a73e8["transverse"] === _0x389995["transverse"] &&
            _0x9a73e8["spec"] === _0x389995["spec"] &&
            _0x9a73e8["operations"]["length"] === _0x389995["operations"]["length"],
        );
        if (_0x2e0636)
          return (
            _0x304bc2["add"](_0x2e0636["id"]),
            [
              {
                id: _0x389995["id"] + "/" + _0x2e0636["id"],
                face: "两端",
                count: String(_0x389995["operations"]["length"] * 0x2),
                stations: "L\x20/\x20R",
                transverse: _0x389995["transverse"],
                spec: _0x389995["spec"],
              },
            ]
          );
      }
      let _0x336fd8 = _0x389995["operations"]["map"]((_0x2bbaec) =>
          _0x2bbaec["kind"] === "tapAnnotation"
            ? "端面"
            : I(tt(_0x2bbaec, _0x54e9ff["owner"]["length"])),
        ),
        _0x24e3a1 = [];
      for (let _0x59bd9e = 0x0; _0x59bd9e < _0x336fd8["length"]; _0x59bd9e += 0x8)
        _0x24e3a1["push"]({
          id: _0x59bd9e ? _0x389995["id"] + "\x20续" : _0x389995["id"],
          face: _0x389995["face"],
          count: _0x59bd9e ? "" : String(_0x389995["operations"]["length"]),
          stations: _0x336fd8["slice"](_0x59bd9e, _0x59bd9e + 0x8)["join"]("\x20/\x20"),
          transverse: _0x59bd9e ? "" : _0x389995["transverse"],
          spec: _0x59bd9e ? "" : _0x389995["spec"],
        });
      return _0x24e3a1;
    });
  return [..._0x445a56, ..._0x34d4b9];
}
function bt(
  _0x433566,
  _0x1222fa,
  _0x230d1b,
  _0x32fa8a,
  _0x13716d,
  _0x3b8154,
  _0x1f5b27,
  _0x3ee321,
  _0xbcd02b = !0x1,
) {
  let { bounds: _0x3c895e } = _0x433566["definition"],
    _0x29841b = _0x3c895e["size"],
    _0x3735fd = Math["min"]((_0x3ee321 - 0x3) / _0x29841b[0x0], (_0x3ee321 - 0x3) / _0x29841b[0x1]),
    _0x2c1697 = (_0xc86466) => {
      let [_0xbd868d, _0x3e2502] = gt(_0x3c895e, _0x13716d, _0xc86466);
      return [
        et(_0x3b8154 + (_0x3ee321 - _0x29841b[0x0] * _0x3735fd) / 0x2 + _0xbd868d * _0x3735fd),
        et(
          _0x1f5b27 +
            (_0x3ee321 - _0x29841b[0x1] * _0x3735fd) / 0x2 +
            (_0x29841b[0x1] - _0x3e2502) * _0x3735fd,
        ),
      ];
    };
  for (let _0x46db59 of _0x1222fa)
    wt(_0x32fa8a, [_0x2c1697(_0x46db59["a"]), _0x2c1697(_0x46db59["b"])], "section");
  let [_0x5e26ee, _0xd5dace] = _0x2c1697([
    _0x3c895e["min"][0x0] + _0x29841b[0x0] / 0x2,
    _0x3c895e["min"][0x1] + _0x29841b[0x1] / 0x2,
  ]);
  (K(_0x32fa8a, _0x5e26ee - 1.5, _0xd5dace, _0x5e26ee + 1.5, _0xd5dace, "dimension"),
    K(_0x32fa8a, _0x5e26ee, _0xd5dace - 1.5, _0x5e26ee, _0xd5dace + 1.5, "dimension"));
  let _0x6fe908 = [
    _0x3c895e["min"][0x0] + _0x29841b[0x0] / 0x2,
    _0x3c895e["min"][0x1] + _0x29841b[0x1] / 0x2,
  ];
  _0x230d1b["some"]((_0x26c118) =>
    _0x26c118["operations"]["some"](
      (_0x1852cc) =>
        _0x1852cc["kind"] === "tapAnnotation" &&
        _0x1852cc["end"] === _0x13716d &&
        Math["hypot"](
          _0x1852cc["localXY"][0x0] - _0x6fe908[0x0],
          _0x1852cc["localXY"][0x1] - _0x6fe908[0x1],
        ) < 0x6,
    ),
  ) || S(_0x32fa8a, _0x5e26ee + 1.8, _0xd5dace - 1.2, "0", 0x2);
  let _0x378a85 = [
      _0x2c1697(_0x3c895e["min"]),
      _0x2c1697([_0x3c895e["min"][0x0] + _0x29841b[0x0], _0x3c895e["min"][0x1] + _0x29841b[0x1]]),
    ],
    _0x18b679 = Math["min"](_0x378a85[0x0][0x0], _0x378a85[0x1][0x0]),
    _0x268087 = Math["max"](_0x378a85[0x0][0x0], _0x378a85[0x1][0x0]),
    _0x4bdd55 = Math["min"](_0x378a85[0x0][0x1], _0x378a85[0x1][0x1]),
    _0x190537 = Math["max"](_0x378a85[0x0][0x1], _0x378a85[0x1][0x1]);
  (S(
    _0x32fa8a,
    _0x18b679 - 0x3,
    (_0x4bdd55 + _0x190537) / 0x2,
    _0x13716d === "A" ? "A" : "C",
    2.8,
    "markerText",
  ),
    S(
      _0x32fa8a,
      _0x268087 + 0x1,
      (_0x4bdd55 + _0x190537) / 0x2,
      _0x13716d === "A" ? "C" : "A",
      2.8,
      "markerText",
    ),
    S(_0x32fa8a, (_0x18b679 + _0x268087) / 0x2, _0x4bdd55 - 0x2, "B", 2.8, "markerText"),
    S(_0x32fa8a, (_0x18b679 + _0x268087) / 0x2, _0x190537 + 0x3, "D", 2.8, "markerText"));
  let _0x444758 = _0x230d1b["flatMap"]((_0xd63f29) =>
    _0xd63f29["operations"]
      ["filter"](
        (_0x40f7a9) => _0x40f7a9["kind"] === "tapAnnotation" && _0x40f7a9["end"] === _0x13716d,
      )
      ["map"]((_0x1acf04) => ({ group: _0xd63f29, op: _0x1acf04 })),
  )["sort"](
    (_0x1817d6, _0x3e7981) =>
      _0x2c1697(_0x1817d6["op"]["localXY"])[0x1] - _0x2c1697(_0x3e7981["op"]["localXY"])[0x1] ||
      _0x2c1697(_0x1817d6["op"]["localXY"])[0x0] - _0x2c1697(_0x3e7981["op"]["localXY"])[0x0],
  );
  for (let [_0x4d790c, { group: _0xbdaa67, op: _0x3bb80e }] of _0x444758["entries"]()) {
    let [_0x55813f, _0x553ca2] = _0x2c1697(_0x3bb80e["localXY"]);
    if (
      (Ft(_0x32fa8a, _0x55813f, _0x553ca2, _0x3ee321 >= 0x3c ? 2.7 : 0x2, "tapMarker"),
      K(_0x32fa8a, _0x55813f - 3.8, _0x553ca2, _0x55813f + 3.8, _0x553ca2, "dimension"),
      K(_0x32fa8a, _0x55813f, _0x553ca2 - 3.8, _0x55813f, _0x553ca2 + 3.8, "dimension"),
      _0xbcd02b)
    ) {
      let _0x5329dd = _0x3b8154 - 0x6,
        _0x1f3d24 = _0x1f5b27 + _0x3ee321 + 0x4 + _0x4d790c * 0x4;
      (K(_0x32fa8a, _0x55813f, _0x553ca2, _0x5329dd + 0x3, _0x1f3d24 - 0x2, "dimension"),
        S(_0x32fa8a, _0x5329dd, _0x1f3d24, _0xbdaa67["id"], 2.5, "tapMarker"));
    } else
      _0x3ee321 >= 0x3c
        ? S(
            _0x32fa8a,
            _0x3b8154,
            _0x1f5b27 + _0x3ee321 + 0x5 + _0x4d790c * 4.5,
            _0xbdaa67["id"] +
              "\x20" +
              (_0x13716d === "A" ? "L" : "R") +
              "端攻丝\x20" +
              _0x3bb80e["thread"] +
              "\x20深" +
              I(_0x3bb80e["effectiveDepthMm"]) +
              "\x20·\x20X\x20" +
              I(_0x3bb80e["localXY"][0x0]) +
              "\x20/\x20Y\x20" +
              I(_0x3bb80e["localXY"][0x1]),
            3.2,
            "markerText",
          )
        : S(
            _0x32fa8a,
            0xd3,
            _0x1f5b27 + _0x3ee321 + 0x6 + _0x4d790c * 3.5,
            _0xbdaa67["id"] +
              "\x20" +
              (_0x13716d === "A" ? "L" : "R") +
              "端攻丝\x20" +
              _0x3bb80e["thread"] +
              "\x20深" +
              I(_0x3bb80e["effectiveDepthMm"]) +
              "\x20X" +
              I(_0x3bb80e["localXY"][0x0]) +
              "\x20Y" +
              I(_0x3bb80e["localXY"][0x1]),
            2.7,
            "markerText",
          );
  }
  _0xbcd02b
    ? S(
        _0x32fa8a,
        _0x3b8154,
        _0x1f5b27 - 0x5,
        (_0x13716d === "A" ? "L" : "R") +
          "端\x20·\x20沿\x20" +
          (_0x13716d === "A" ? "+Z" : "−Z") +
          "\x20看",
        2.5,
      )
    : _0x444758["length"] && _0x3ee321 < 0x3c
      ? (S(
          _0x32fa8a,
          _0x3b8154,
          _0x1f5b27 - 0x8,
          (_0x13716d === "A" ? "L" : "R") + "\x20端攻丝\x20·\x20" + _0x444758["length"] + "\x20孔",
          3.2,
        ),
        S(
          _0x32fa8a,
          _0x3b8154,
          _0x1f5b27 - 0x4,
          "沿\x20" + (_0x13716d === "A" ? "+Z" : "−Z") + "\x20看",
          3.2,
        ))
      : S(
          _0x32fa8a,
          _0x3b8154,
          _0x1f5b27 - 0x8,
          _0x444758["length"]
            ? (_0x13716d === "A" ? "L" : "R") +
                "\x20端攻丝\x20·\x20" +
                _0x444758["length"] +
                "\x20孔\x20·\x20沿\x20" +
                (_0x13716d === "A" ? "+Z" : "−Z") +
                "\x20看"
            : _0x13716d === "A"
              ? "L\x20端\x20·\x20沿\x20+Z\x20看"
              : "R\x20端\x20·\x20沿\x20−Z\x20看",
          3.2,
        );
}
function xe(_0x521417, _0x4e64e1, _0x7d5979) {
  let _0x58a9f0 = new Map();
  for (let _0x58a78f of _0x7d5979["ops"]) {
    let _0x4fd34a = tt(_0x58a78f, _0x521417["owner"]["length"]),
      _0x49a86e = _0x4e64e1["find"]((_0x2e7dfc) => _0x2e7dfc["operations"]["includes"](_0x58a78f));
    (_0x58a9f0["has"](_0x49a86e["id"]) || _0x58a9f0["set"](_0x49a86e["id"], []),
      _0x58a9f0["get"](_0x49a86e["id"])["push"](I(_0x4fd34a)));
  }
  let _0x1d3af4 = [..._0x58a9f0]["map"](
      ([_0x46cb26, _0x46b88b]) => _0x46cb26 + "\x20Z\x20" + _0x46b88b["join"]("/") + "\x20mm",
    ),
    _0x347c12 = [];
  for (let _0x232595 of _0x1d3af4)
    _0x347c12["length"] && _0x347c12["at"](-0x1)["length"] + _0x232595["length"] + 0x3 <= 0x36
      ? (_0x347c12[_0x347c12["length"] - 0x1] += "\x20·\x20" + _0x232595)
      : _0x347c12["push"](_0x232595);
  if (_0x347c12["some"]((_0x49001c) => _0x49001c["length"] > 0x36))
    throw Error(_0x7d5979["face"] + "\x20面局部详图站位文字超出\x20A4\x20图格");
  return _0x347c12;
}
function ye(_0x160716, _0x4e9d11, _0xa2acfa, _0x47cbc6, _0x7ea883, _0x330e29, _0x3dda01) {
  let _0x530acf = ["A", "C"]["includes"](_0x47cbc6["face"])
    ? _0x4e9d11["definition"]["bounds"]["size"][0x1]
    : _0x4e9d11["definition"]["bounds"]["size"][0x0];
  ct(_0x160716, _0x7ea883, _0x330e29, 0x84, _0x3dda01, "frame");
  let _0x148c3d = _0x7ea883 + 0x3,
    _0x5e010e = _0x330e29 + 0x5,
    _0x35a350 = Math["min"](0x1d / _0x47cbc6["length"], (_0x3dda01 - 0x7) / _0x530acf),
    _0x3abb8f = _0x47cbc6["length"] * _0x35a350,
    _0x1d5c1b = _0x530acf * _0x35a350;
  (S(
    _0x160716,
    _0x7ea883 + 0x2,
    _0x330e29 + 3.5,
    _0x47cbc6["face"] +
      "\x20面侧孔局部详图\x20·\x20Z\x20" +
      I(_0x47cbc6["startZ"]) +
      "–" +
      I(_0x47cbc6["startZ"] + _0x47cbc6["length"]) +
      "\x20mm\x20·\x201:" +
      I(0x1 / _0x35a350),
    2.6,
    "markerText",
  ),
    ct(_0x160716, _0x148c3d, _0x5e010e, _0x3abb8f, _0x1d5c1b, "outline"));
  for (let _0x34ced7 of pt(_0x4e9d11["definition"]["bounds"], _0x47cbc6["face"], _0xa2acfa))
    K(
      _0x160716,
      _0x148c3d,
      _0x5e010e + _0x1d5c1b - _0x34ced7 * _0x35a350,
      _0x148c3d + _0x3abb8f,
      _0x5e010e + _0x1d5c1b - _0x34ced7 * _0x35a350,
      "groove",
    );
  for (let _0x5487cc of _0x47cbc6["ops"]) {
    let _0x2378c9 = tt(_0x5487cc, _0x4e9d11["owner"]["length"]),
      [_0x187e17] = it(
        _0x4e9d11["definition"]["bounds"],
        _0x47cbc6["face"],
        _0x5487cc["localOrigin"],
      ),
      _0x4dc690 = _0x148c3d + (_0x2378c9 - _0x47cbc6["startZ"]) * _0x35a350,
      _0x43a570 = _0x5e010e + (_0x530acf - _0x187e17) * _0x35a350;
    (_0x5487cc["parameters"]["secondDiameter"] &&
      Ft(
        _0x160716,
        _0x4dc690,
        _0x43a570,
        (_0x5487cc["parameters"]["secondDiameter"] * _0x35a350) / 0x2,
        "counterbore",
      ),
      Ft(
        _0x160716,
        _0x4dc690,
        _0x43a570,
        (_0x5487cc["parameters"]["diameter"] * _0x35a350) / 0x2,
        "hole",
      ));
  }
  _0x47cbc6["labels"]["forEach"]((_0x194706, _0x26e6f5) =>
    S(
      _0x160716,
      _0x7ea883 + 0x24,
      _0x330e29 + 0x8 + _0x26e6f5 * 0x4,
      _0x194706,
      2.6,
      "dimensionText",
    ),
  );
}
function ne(_0xd1fe5e, _0x127bac) {
  let _0x3f0061 = [];
  for (let _0x2c27ef = 0x0; _0x2c27ef < _0xd1fe5e["length"]; _0x2c27ef += 0x2) {
    let _0x132556 = _0xd1fe5e["slice"](_0x2c27ef, _0x2c27ef + 0x2),
      _0x41905e = Math["max"](
        ..._0x132556["map"]((_0x44b98f) => 0x7 + 0x4 * _0x44b98f["labels"]["length"]),
      );
    if (_0x41905e > _0x127bac + 0.000001) break;
    (_0x3f0061["push"]({ cells: _0x132556, height: _0x41905e }), (_0x127bac -= _0x41905e));
  }
  return _0x3f0061;
}
function Qt(_0x182ad, _0x74806) {
  let _0x2848e0 = jt - yt - ut - 0x3,
    _0x5e80ba = ne(_0x74806, _0x2848e0 - lt)["reduce"](
      (_0x23dcf4, _0x4e389f) => _0x23dcf4 + _0x4e389f["height"],
      0x0,
    );
  return Math["min"](_0x182ad["length"], 0x6, Math["floor"]((_0x2848e0 - _0x5e80ba) / lt));
}
function Vt(_0x1ed2b8, _0xcf5bfa, _0x54558c, _0x24d8db, _0x4ad133) {
  let _0x5d02d0 = ne(_0x24d8db, jt - _0x4ad133),
    _0x54082a =
      jt -
      _0x4ad133 -
      _0x5d02d0["reduce"]((_0x4ee402, _0x1d18f9) => _0x4ee402 + _0x1d18f9["height"], 0x0),
    _0x2ade2e = 0x0;
  for (let { cells: _0x2d8149, height: _0x772e5a } of _0x5d02d0) {
    let _0x39b50e =
      _0x772e5a + Math["min"](Math["max"](0x0, 0x14 - _0x772e5a), _0x54082a / _0x5d02d0["length"]);
    (_0x2d8149["forEach"]((_0xf4fd58, _0xdc4ab1) =>
      ye(
        _0x1ed2b8,
        _0xcf5bfa,
        _0x54558c,
        _0xf4fd58,
        0xd + _0xdc4ab1 * 0x87,
        _0x4ad133,
        _0x39b50e - 0.5,
      ),
    ),
      (_0x4ad133 += _0x39b50e),
      (_0x2ade2e += _0x2d8149["length"]));
  }
  return _0x24d8db["slice"](_0x2ade2e);
}
function te(_0x559028, _0x536f34, _0x4fa40a, _0x58eace, _0x1a034a, _0x1ddd54 = []) {
  let _0x23bc9c = _0x559028["definition"]["bounds"],
    _0x262f64 = _0x559028["owner"]["length"],
    _0x570673 = _0x559028["operations"]["filter"](
      (_0x21de52) => _0x21de52["kind"] !== "tapAnnotation" && $t(_0x21de52) === _0x1a034a,
    ),
    _0x5a5697 = ["A", "C"]["includes"](_0x1a034a) ? _0x23bc9c["size"][0x1] : _0x23bc9c["size"][0x0],
    _0x2ec3ac = ["A", "C"]["includes"](_0x1a034a) ? _0x23bc9c["size"][0x0] : _0x23bc9c["size"][0x1],
    _0x3142e1 = { A: "D", B: "A", C: "B", D: "C" }[_0x1a034a],
    _0x1725e2 = { A: "B", B: "C", C: "D", D: "A" }[_0x1a034a],
    _0x3c7c18 = _0x262f64,
    _0xe5e3cd = _0x570673["filter"]((_0x132827) => tt(_0x132827, _0x262f64) <= _0x262f64 / 0x2)[
      "length"
    ],
    _0x55ef50 = 0x76 - 0x4 * Math["max"](0x0, Math["min"](_0xe5e3cd, 0x5) - 0x2),
    _0x47a5a3 = Math["min"](
      0xb4 / (_0x3c7c18 * 0.92 + _0x2ec3ac * 0.32),
      (_0x55ef50 - 0x36) / (_0x3c7c18 * 0.36 + _0x5a5697 * 0.82 + _0x2ec3ac * 0.24),
      0x1,
    ),
    _0xefe33c = 0x16 + _0x2ec3ac * 0.32 * _0x47a5a3,
    _0x522607 = (_0x3acea6, _0x4ef202) => [
      _0xefe33c + _0x3acea6 * 0.92 * _0x47a5a3,
      _0x55ef50 - _0x3acea6 * 0.36 * _0x47a5a3 - _0x4ef202 * 0.82 * _0x47a5a3,
    ],
    _0x2ce52b = (_0x343c43, _0x5d5edf = _0x2ec3ac) => [
      _0x343c43[0x0] - _0x5d5edf * 0.32 * _0x47a5a3,
      _0x343c43[0x1] - _0x5d5edf * 0.24 * _0x47a5a3,
    ],
    _0x2ec3c8 = (_0x218b0d, _0x1541ed, _0x51b259 = "outline") =>
      K(_0x58eace, ..._0x218b0d, ..._0x1541ed, _0x51b259),
    _0x515b0f = [[0x0, _0x262f64]];
  S(
    _0x58eace,
    0xd,
    0x2b,
    (_0x570673["length"] ? _0x1a034a + "\x20面斜轴视" : "型材斜轴视\x20·\x20端部攻丝") +
      "\x20·\x20L→R\x20·\x20邻面\x20" +
      _0x3142e1 +
      "\x20·\x20" +
      _0x1725e2 +
      "\x20基准边",
    3.3,
    "title",
  );
  for (let [_0x5a8d2b, _0x46fa02] of _0x515b0f) {
    let _0x3060a2 = _0x522607(_0x5a8d2b, 0x0),
      _0x7415be = _0x522607(_0x46fa02, 0x0),
      _0x49665e = _0x522607(_0x5a8d2b, _0x5a5697),
      _0x37a47f = _0x522607(_0x46fa02, _0x5a5697);
    (_0x2ec3c8(_0x3060a2, _0x7415be, "section"),
      _0x2ec3c8(_0x49665e, _0x37a47f),
      _0x2ec3c8(_0x3060a2, _0x49665e),
      _0x2ec3c8(_0x7415be, _0x37a47f),
      _0x2ec3c8(_0x2ce52b(_0x49665e), _0x2ce52b(_0x37a47f)),
      _0x2ec3c8(_0x49665e, _0x2ce52b(_0x49665e)),
      _0x2ec3c8(_0x37a47f, _0x2ce52b(_0x37a47f)));
    for (let _0x2b2c90 of pt(_0x23bc9c, _0x1a034a, _0x536f34)) {
      let _0x41b834 = _0x570673["flatMap"]((_0x3107af) => {
          let [_0x25eebc] = it(_0x23bc9c, _0x1a034a, _0x3107af["localOrigin"]),
            _0x143abc =
              Math["max"](
                _0x3107af["parameters"]["diameter"],
                _0x3107af["parameters"]["secondDiameter"] || 0x0,
              ) / 0x2,
            _0xfdd2ff = Math["sqrt"](
              Math["max"](0x0, _0x143abc * _0x143abc - (_0x25eebc - _0x2b2c90) ** 0x2),
            );
          return _0xfdd2ff > 0x0
            ? [
                [
                  Math["max"](_0x5a8d2b, tt(_0x3107af, _0x262f64) - _0xfdd2ff),
                  Math["min"](_0x46fa02, tt(_0x3107af, _0x262f64) + _0xfdd2ff),
                ],
              ]
            : [];
        })
          ["filter"](([_0x5d390c, _0x216618]) => _0x5d390c < _0x216618)
          ["sort"]((_0x4b2091, _0x1855d8) => _0x4b2091[0x0] - _0x1855d8[0x0]),
        _0x24614f = _0x5a8d2b;
      for (let [_0x5829e4, _0x59eea3] of _0x41b834)
        (_0x5829e4 > _0x24614f &&
          _0x2ec3c8(_0x522607(_0x24614f, _0x2b2c90), _0x522607(_0x5829e4, _0x2b2c90), "groove"),
          (_0x24614f = Math["max"](_0x24614f, _0x59eea3)));
      _0x24614f < _0x46fa02 &&
        _0x2ec3c8(_0x522607(_0x24614f, _0x2b2c90), _0x522607(_0x46fa02, _0x2b2c90), "groove");
    }
    for (let _0x279ee0 of pt(_0x23bc9c, _0x3142e1, _0x536f34)) {
      let _0x35d72c = _0x2ce52b(_0x49665e, _0x279ee0),
        _0x4d37db = _0x2ce52b(_0x37a47f, _0x279ee0);
      _0x2ec3c8(_0x35d72c, _0x4d37db, "groove");
    }
  }
  for (let _0x57cd3d of _0x536f34) {
    let _0x365ae7 = (_0x14ac9b) => {
      let _0x160116 = it(_0x23bc9c, _0x1a034a, _0x14ac9b)[0x0],
        _0x5e5409 =
          _0x1a034a === "A"
            ? _0x23bc9c["max"][0x0] - _0x14ac9b[0x0]
            : _0x1a034a === "B"
              ? _0x23bc9c["max"][0x1] - _0x14ac9b[0x1]
              : _0x1a034a === "C"
                ? _0x14ac9b[0x0] - _0x23bc9c["min"][0x0]
                : _0x14ac9b[0x1] - _0x23bc9c["min"][0x1];
      return _0x2ce52b(_0x522607(0x0, _0x160116), _0x5e5409);
    };
    _0x2ec3c8(_0x365ae7(_0x57cd3d["a"]), _0x365ae7(_0x57cd3d["b"]), "section");
  }
  let _0x43aa36 = _0x559028["operations"]["filter"](
    (_0x171b2d) => _0x171b2d["kind"] === "tapAnnotation",
  );
  for (let _0x28de29 of _0x43aa36) {
    let _0x158c08 = it(_0x23bc9c, _0x1a034a, _0x28de29["localXY"])[0x0],
      _0x2d29d0 =
        _0x1a034a === "A"
          ? _0x23bc9c["max"][0x0] - _0x28de29["localXY"][0x0]
          : _0x1a034a === "B"
            ? _0x23bc9c["max"][0x1] - _0x28de29["localXY"][0x1]
            : _0x1a034a === "C"
              ? _0x28de29["localXY"][0x0] - _0x23bc9c["min"][0x0]
              : _0x28de29["localXY"][0x1] - _0x23bc9c["min"][0x1],
      [_0xb35df5, _0x182278] = _0x2ce52b(
        _0x522607(_0x28de29["end"] === "A" ? 0x0 : _0x262f64, _0x158c08),
        _0x2d29d0,
      );
    (Ft(_0x58eace, _0xb35df5, _0x182278, 1.4, "tapMarker"),
      S(
        _0x58eace,
        _0xb35df5 + 0x2,
        _0x182278 - 0x2,
        _0x4fa40a["find"]((_0xa19747) => _0xa19747["operations"]["includes"](_0x28de29))["id"],
        2.6,
        "tapMarker",
      ));
  }
  _0x43aa36["length"] &&
    S(_0x58eace, 0xd, 0x39, "红色圆标\x20=\x20端部攻丝（详见\x20H\x20组与端视）", 2.6, "tapMarker");
  let _0x323b87 = _0x522607(0x0, 0x0),
    _0x4c55b9 = _0x522607(_0x262f64, 0x0);
  (S(_0x58eace, _0x323b87[0x0] - 0xa, _0x323b87[0x1] + 0x1, "L端", 2.8, "markerText"),
    S(_0x58eace, _0x4c55b9[0x0] + 0x4, _0x4c55b9[0x1] - 0x2, "R端", 2.8, "markerText"));
  let _0xfaed61 = _0x522607(_0x262f64 * 0.68, _0x5a5697 * 0.5),
    _0x165e2c = _0x522607(_0x262f64 * 0.68, _0x5a5697 + 0x19);
  (_0x2ec3c8(_0xfaed61, _0x165e2c, "dimension"),
    S(
      _0x58eace,
      _0x165e2c[0x0] + 0x2,
      _0x165e2c[0x1] - 0x3,
      "" + _0x1a034a + (_0x570673["length"] ? "加工面" : "面"),
      0x3,
      "markerText",
    ));
  let _0x98b27c = _0x2ce52b(_0x522607(_0x262f64 * 0.3, _0x5a5697), _0x2ec3ac * 0.5);
  (_0x2ec3c8(_0x98b27c, [_0x98b27c[0x0] - 0x5, _0x98b27c[0x1] - 0x5], "dimension"),
    S(
      _0x58eace,
      _0x98b27c[0x0] - 0x12,
      _0x98b27c[0x1] - 0x6,
      _0x3142e1 + "邻面",
      2.7,
      "markerText",
    ),
    S(
      _0x58eace,
      0xd,
      0x30,
      _0x1725e2 +
        "\x20基准边\x20·\x20" +
        _0x1a034a +
        "\x20面宽\x20" +
        I(_0x5a5697) +
        "\x20mm\x20·\x20" +
        _0x3142e1 +
        "\x20面宽\x20" +
        I(_0x2ec3ac) +
        "\x20mm" +
        (_0x570673["length"] ? "\x20·\x20深蓝=相邻轴向站位" : ""),
      2.8,
      "dimensionText",
    ));
  let _0x562e42 = [];
  for (let _0x1ac662 of _0x570673) {
    let _0x4e8f6d = tt(_0x1ac662, _0x262f64),
      [_0xd7379c] = it(_0x23bc9c, _0x1a034a, _0x1ac662["localOrigin"]),
      _0x4fcc5a = _0x1ac662["parameters"],
      _0x59897a = _0x522607(_0x4e8f6d, _0xd7379c),
      _0x4531b9 = _0x4fa40a["find"]((_0x511d6f) => _0x511d6f["operations"]["includes"](_0x1ac662)),
      _0x40c593 = (_0x1e476c, _0xc54303) => {
        let _0x44b669 = (_0x1e476c * _0x47a5a3) / 0x2,
          _0x46487b = [];
        for (let _0x239fa1 = 0x0; _0x239fa1 <= 0x20; _0x239fa1++) {
          let _0x2f072f = (_0x239fa1 * Math["PI"]) / 0x10;
          _0x46487b["push"]([
            _0x59897a[0x0] + _0x44b669 * 0.92 * Math["cos"](_0x2f072f),
            _0x59897a[0x1] -
              _0x44b669 * 0.36 * Math["cos"](_0x2f072f) -
              _0x44b669 * 0.82 * Math["sin"](_0x2f072f),
          ]);
        }
        wt(_0x58eace, _0x46487b, _0xc54303);
      };
    (_0x4fcc5a["secondDiameter"] && _0x40c593(_0x4fcc5a["secondDiameter"], "counterbore"),
      _0x40c593(_0x4fcc5a["diameter"], "hole"),
      _0x562e42["push"]({ centre: _0x59897a, id: _0x4531b9["id"] }));
  }
  for (let _0x191a85 = 0x0; _0x191a85 < _0x562e42["length"];) {
    let _0x24d112 = [_0x562e42[_0x191a85++]];
    for (
      ;
      _0x191a85 < _0x562e42["length"] &&
      _0x562e42[_0x191a85]["id"] === _0x24d112[0x0]["id"] &&
      Math["hypot"](
        _0x562e42[_0x191a85]["centre"][0x0] - _0x24d112["at"](-0x1)["centre"][0x0],
        _0x562e42[_0x191a85]["centre"][0x1] - _0x24d112["at"](-0x1)["centre"][0x1],
      ) < 4.5;
    )
      _0x24d112["push"](_0x562e42[_0x191a85++]);
    if (_0x24d112["length"] === 0x1) {
      S(
        _0x58eace,
        _0x24d112[0x0]["centre"][0x0] + 0x2,
        _0x24d112[0x0]["centre"][0x1] - 0x2,
        _0x24d112[0x0]["id"],
        0x3,
        "markerText",
      );
      continue;
    }
    let _0x3c0ba7 =
        _0x24d112["reduce"]((_0x2074ff, _0x3a7aa3) => _0x2074ff + _0x3a7aa3["centre"][0x0], 0x0) /
        _0x24d112["length"],
      _0x4f08b8 =
        _0x24d112["reduce"]((_0x5b7976, _0x5f001b) => _0x5b7976 + _0x5f001b["centre"][0x1], 0x0) /
        _0x24d112["length"];
    (_0x24d112["forEach"]((_0x2a9fac) =>
      K(_0x58eace, ..._0x2a9fac["centre"], _0x3c0ba7 + 0x1, _0x4f08b8 - 0x3, "dimension"),
    ),
      S(_0x58eace, _0x3c0ba7 + 0x2, _0x4f08b8 - 0x4, _0x24d112[0x0]["id"], 0x3, "markerText"));
  }
  let _0x19ba21 = _0x570673["length"]
    ? [
        0x0,
        ...new Set(
          _0x570673["map"]((_0x27ac44) => tt(_0x27ac44, _0x262f64))["sort"](
            (_0x13a5d4, _0x31f743) => _0x13a5d4 - _0x31f743,
          ),
        ),
        _0x262f64,
      ]
    : [];
  if (_0x19ba21["length"] > 0x20) throw Error(_0x1a034a + "\x20面孔位尺寸超出\x20A4\x20图面");
  let _0x3ee2c7 = _0x19ba21["map"]((_0x23ad02) => _0x522607(_0x23ad02, -0xb));
  for (let _0x4b2b38 = 0x0; _0x4b2b38 < _0x3ee2c7["length"]; _0x4b2b38++) {
    let [_0x425062, _0x1e64af] = _0x3ee2c7[_0x4b2b38];
    _0x4b2b38 &&
      K(_0x58eace, ..._0x3ee2c7[_0x4b2b38 - 0x1], _0x425062, _0x1e64af, "stationDimension");
    let [_0x3114ae, _0x309a64] = _0x522607(_0x19ba21[_0x4b2b38], 0x0);
    (K(_0x58eace, _0x3114ae, _0x309a64, _0x425062, _0x1e64af + 1.2, "stationDimension"),
      K(
        _0x58eace,
        _0x425062 - 0x1,
        _0x1e64af - 0x2,
        _0x425062 + 0x1,
        _0x1e64af + 0x2,
        "stationDimension",
      ));
  }
  let _0x4b5f51 = [];
  for (let _0x46e490 = 0x1; _0x46e490 < _0x3ee2c7["length"];) {
    let _0x584cc8 = _0x19ba21[_0x46e490] - _0x19ba21[_0x46e490 - 0x1];
    if (_0x584cc8 < 0.00001) {
      _0x46e490++;
      continue;
    }
    let _0x1e3f85 = _0x46e490;
    for (
      ;
      _0x1e3f85 + 0x1 < _0x3ee2c7["length"] &&
      Math["abs"](_0x19ba21[_0x1e3f85 + 0x1] - _0x19ba21[_0x1e3f85] - _0x584cc8) < 0.00001;
    )
      _0x1e3f85++;
    let _0x2a46f4 = _0x1e3f85 - _0x46e490 + 0x1,
      _0xd8901e = _0x2a46f4 >= 0x3,
      _0x16af69 = _0x3ee2c7[_0x46e490 - 0x1],
      _0x38457f = _0x3ee2c7[_0xd8901e ? _0x1e3f85 : _0x46e490];
    (_0x4b5f51["push"]({
      a: _0x16af69,
      b: _0x38457f,
      value: _0xd8901e
        ? _0x2a46f4 +
          "\x20×\x20" +
          I(_0x584cc8) +
          "\x20mm\x20=\x20" +
          I(_0x2a46f4 * _0x584cc8) +
          "\x20mm"
        : I(_0x584cc8) + "\x20mm",
    }),
      (_0x46e490 = _0xd8901e ? _0x1e3f85 + 0x1 : _0x46e490 + 0x1));
  }
  let _0x2f5966 = [],
    _0x4161cb = (_0x25761b, _0xf2cf92) =>
      _0x25761b["left"] < _0xf2cf92["right"] + 0x1 &&
      _0x25761b["right"] + 0x1 > _0xf2cf92["left"] &&
      _0x25761b["top"] < _0xf2cf92["bottom"] + 0x1 &&
      _0x25761b["bottom"] + 0x1 > _0xf2cf92["top"];
  for (let { a: _0x4565b9, b: _0x5968ad, value: _0x161847 } of _0x4b5f51) {
    let _0x5948b7 = (_0x4565b9[0x0] + _0x5968ad[0x0]) / 0x2,
      _0x4b43ba = (_0x4565b9[0x1] + _0x5968ad[0x1]) / 0x2,
      _0x56dd3e = Math["hypot"](_0x5968ad[0x0] - _0x4565b9[0x0], _0x5968ad[0x1] - _0x4565b9[0x1]),
      _0x10e26b = (_0x5968ad[0x0] - _0x4565b9[0x0]) / _0x56dd3e,
      _0x521e55 = (_0x5968ad[0x1] - _0x4565b9[0x1]) / _0x56dd3e,
      _0x9438eb = _0x161847["length"] * 1.65;
    if (_0x56dd3e > _0x161847["length"] * 2.2 + 0x4) {
      let _0x39611c = _0x5948b7 - (_0x10e26b * _0x9438eb) / 0x2 - _0x521e55 * 0x4,
        _0x152b0b = _0x4b43ba - (_0x521e55 * _0x9438eb) / 0x2 + _0x10e26b * 0x4;
      (_0x58eace["push"]({
        type: "text",
        x: et(_0x39611c),
        y: et(_0x152b0b),
        value: _0x161847,
        size: 2.8,
        style: "stationText",
        angle: -21.37,
      }),
        _0x2f5966["push"]({
          left: Math["min"](_0x39611c, _0x39611c + _0x10e26b * _0x9438eb) - 0x2,
          right: Math["max"](_0x39611c, _0x39611c + _0x10e26b * _0x9438eb) + 0x2,
          top: Math["min"](_0x152b0b, _0x152b0b + _0x521e55 * _0x9438eb) - 0x4,
          bottom: Math["max"](_0x152b0b, _0x152b0b + _0x521e55 * _0x9438eb) + 0x1,
        }));
      continue;
    }
    let _0x4b4c01 = !0x1;
    for (let _0x192ef0 of [0x6, 0xb, 0x10]) {
      if (_0x4b4c01) break;
      for (let _0x5d649f of [0x0, 0xc, -0xc, 0x18, -0x18, 0x24, -0x24]) {
        let _0xf23acf = _0x5948b7 + _0x10e26b * _0x5d649f - _0x521e55 * _0x192ef0 - _0x9438eb / 0x2,
          _0x25988b = _0x4b43ba + _0x521e55 * _0x5d649f + _0x10e26b * _0x192ef0,
          _0x4d8134 = {
            left: _0xf23acf,
            right: _0xf23acf + _0x9438eb,
            top: _0x25988b - 3.2,
            bottom: _0x25988b + 0.8,
          };
        if (!(
          _0x4d8134["left"] < 0xd ||
          _0x4d8134["right"] > 0xe1 ||
          _0x4d8134["top"] < 0x36 ||
          _0x4d8134["bottom"] > 0x86 ||
          _0x2f5966["some"]((_0x1b8514) => _0x4161cb(_0x4d8134, _0x1b8514))
        )) {
          (K(
            _0x58eace,
            _0x5948b7,
            _0x4b43ba,
            _0xf23acf + _0x9438eb / 0x2,
            _0x25988b - 0x2,
            "stationDimension",
          ),
            S(_0x58eace, _0xf23acf, _0x25988b, _0x161847, 2.8, "stationText"),
            _0x2f5966["push"](_0x4d8134),
            (_0x4b4c01 = !0x0));
          break;
        }
      }
    }
    if (!_0x4b4c01)
      throw Error(_0x1a034a + "\x20面孔位尺寸超出\x20A4\x20图面（相邻站位文字无法避让）");
  }
  if (_0x47a5a3 < 0.4) {
    let _0x798ebd = _0x570673["slice"]()["sort"](
      (_0x2c5c57, _0x2c3ac4) => tt(_0x2c5c57, _0x262f64) - tt(_0x2c3ac4, _0x262f64),
    );
    for (let _0x35f6f2 = 0x0; _0x35f6f2 < _0x798ebd["length"];) {
      let _0x299f45 = [],
        _0x5c1a92 = 0x1 / 0x0,
        _0x151250 = -0x1 / 0x0;
      for (; _0x35f6f2 < _0x798ebd["length"] && _0x299f45["length"] < 0x6;) {
        let _0x245039 = _0x798ebd[_0x35f6f2],
          _0x5bae9b = tt(_0x245039, _0x262f64),
          _0x523a3c =
            Math["max"](
              _0x245039["parameters"]["diameter"],
              _0x245039["parameters"]["secondDiameter"] || 0x0,
            ) /
              0x2 +
            0x2;
        if (
          _0x299f45["length"] &&
          Math["max"](_0x151250, _0x5bae9b + _0x523a3c) -
            Math["min"](_0x5c1a92, _0x5bae9b - _0x523a3c) >
            0x3c
        )
          break;
        (_0x299f45["push"](_0x245039),
          (_0x5c1a92 = Math["min"](_0x5c1a92, _0x5bae9b - _0x523a3c)),
          (_0x151250 = Math["max"](_0x151250, _0x5bae9b + _0x523a3c)),
          _0x35f6f2++);
      }
      let _0x1653e0 = Math["min"](_0x262f64, Math["max"](0x3c, _0x151250 - _0x5c1a92)),
        _0x1962af =
          _0x5c1a92 >= 0x0 && _0x151250 <= _0x1653e0
            ? 0x0
            : _0x5c1a92 >= _0x262f64 - _0x1653e0 && _0x151250 <= _0x262f64
              ? _0x262f64 - _0x1653e0
              : Math["max"](
                  0x0,
                  Math["min"](_0x262f64 - _0x1653e0, (_0x5c1a92 + _0x151250 - _0x1653e0) / 0x2),
                ),
        _0x4e7dbd = { face: _0x1a034a, startZ: _0x1962af, length: _0x1653e0, ops: _0x299f45 };
      _0x1ddd54["push"]({ ..._0x4e7dbd, labels: xe(_0x559028, _0x4fa40a, _0x4e7dbd) });
    }
  }
}
function $e(_0x311064, _0x4c773a, _0x2babcf) {
  let { bounds: _0x30a041 } = _0x311064["definition"],
    _0x12dca4 = _0x311064["operations"]["find"](
      (_0x324511) => _0x324511["kind"] !== "tapAnnotation",
    ),
    _0x5dc18a = _0x440e85(_0x311064["owner"]?.["endSlices"]),
    _0x3d70cb = _0x12dca4 ? $t(_0x12dca4) : "A",
    _0xe1d3f = ["A", "C"]["includes"](_0x3d70cb) ? _0x30a041["size"][0x1] : _0x30a041["size"][0x0],
    _0x5d9e38 = 0xa;
  for (let _0x57874e of [0x14, 0x32, 0x64, 0xc8, 0x1f4, 0x3e8]) {
    if (_0x311064["owner"]["length"] / _0x5d9e38 <= 0xb9 && _0xe1d3f / _0x5d9e38 <= 0x8) break;
    _0x5d9e38 = _0x57874e;
  }
  (_0x311064["owner"]["length"] / _0x5d9e38 > 0xb9 || _0xe1d3f / _0x5d9e38 > 0x8) &&
    (_0x5d9e38 =
      Math["ceil"](Math["max"](_0x311064["owner"]["length"] / 0xb9, _0xe1d3f / 0x8) / 0x3e8) *
      0x3e8);
  let _0x5597a6 = 0x5f,
    _0x5c9c8a = 0x1e,
    _0x3888ff = _0x311064["owner"]["length"] / _0x5d9e38,
    _0x2e3cb4 = _0xe1d3f / _0x5d9e38;
  if (
    (S(
      _0x2babcf,
      0xd,
      0x20,
      "型材外形\x201:" +
        _0x5d9e38 +
        "\x20·\x20" +
        _0x3d70cb +
        "\x20面" +
        (_0x5dc18a ? "（含端面斜切）" : ""),
      2.9,
      "title",
    ),
    _0x5dc18a)
  ) {
    let _0x38c1a7 = _0x5dc18a["start"] ? _0x39b85b(_0x30a041, _0x5dc18a["start"]) / _0x5d9e38 : 0x0,
      _0x17e40d = _0x5dc18a["end"] ? _0x39b85b(_0x30a041, _0x5dc18a["end"]) / _0x5d9e38 : 0x0,
      _0x3fb874 =
        _0x5dc18a["start"] &&
        (_0x5dc18a["start"]["orient"] === 0x0 || _0x5dc18a["start"]["orient"] === 0x1)
          ? 0x0
          : _0x38c1a7,
      _0x494c3a =
        _0x5dc18a["start"] &&
        (_0x5dc18a["start"]["orient"] === 0x0 || _0x5dc18a["start"]["orient"] === 0x1)
          ? _0x38c1a7
          : 0x0,
      _0x5c3f9a =
        _0x5dc18a["end"] &&
        (_0x5dc18a["end"]["orient"] === 0x0 || _0x5dc18a["end"]["orient"] === 0x1)
          ? 0x0
          : _0x17e40d,
      _0x12e694 =
        _0x5dc18a["end"] &&
        (_0x5dc18a["end"]["orient"] === 0x0 || _0x5dc18a["end"]["orient"] === 0x1)
          ? _0x17e40d
          : 0x0;
    wt(
      _0x2babcf,
      [
        [_0x5597a6 + _0x3fb874, _0x5c9c8a],
        [_0x5597a6 + _0x3888ff - _0x5c3f9a, _0x5c9c8a],
        [_0x5597a6 + _0x3888ff - _0x12e694, _0x5c9c8a + _0x2e3cb4],
        [_0x5597a6 + _0x494c3a, _0x5c9c8a + _0x2e3cb4],
        [_0x5597a6 + _0x3fb874, _0x5c9c8a],
      ],
      "outline",
    );
  } else ct(_0x2babcf, _0x5597a6, _0x5c9c8a, _0x3888ff, _0x2e3cb4, "outline");
  for (let _0x172e3e of pt(_0x30a041, _0x3d70cb, _0x4c773a))
    K(
      _0x2babcf,
      _0x5597a6,
      _0x5c9c8a + _0x2e3cb4 - _0x172e3e / _0x5d9e38,
      _0x5597a6 + _0x3888ff,
      _0x5c9c8a + _0x2e3cb4 - _0x172e3e / _0x5d9e38,
      "groove",
    );
  S(_0x2babcf, 0xd, 35.5, "A4\x20按实际大小（100%）打印", 2.7);
}
function we(_0x454113, _0xf50475) {
  let _0x44254e = _0x440e85(_0x454113["owner"]?.["endSlices"]);
  if (!_0x44254e) return;
  let _0x1173a2 = _0x454113["definition"]["bounds"],
    _0x2322a2 = _0x454113["owner"]["length"],
    _0x5b418e = _0x44254e["start"] ? _0x39b85b(_0x1173a2, _0x44254e["start"]) : 0x0,
    _0x28c9a3 = _0x44254e["end"] ? _0x39b85b(_0x1173a2, _0x44254e["end"]) : 0x0,
    _0x359959 = Math["max"](0x0, _0x2322a2 - _0x5b418e - _0x28c9a3),
    _0x4bdc75 =
      (_0x44254e["start"]?.["orient"] ?? _0x44254e["end"]?.["orient"] ?? 0x0) % 0x2 === 0x0
        ? _0x1173a2["size"][0x0]
        : _0x1173a2["size"][0x1],
    _0x1e1bcf = 0xd,
    _0x733318 = 0x2e,
    _0x146302 = 0xbe,
    _0x56d420 = 0x50;
  (S(
    _0xf50475,
    _0x1e1bcf,
    _0x733318 - 0x2,
    "端面斜切下料详图（锯切基准：外尖总长\x20L，内边校验短边）",
    3.2,
    "title",
  ),
    ct(_0xf50475, _0x1e1bcf, _0x733318, _0x146302, _0x56d420, "frame"));
  let _0x374eb7 = 0x88,
    _0x229a55 = Math["max"](0x12, Math["min"](0x1e, _0x4bdc75 * 0.75)),
    _0x5873ba = _0x1e1bcf + 0x1b,
    _0xccb536 = _0x733318 + 0x19,
    _0x5b6ba6 = _0x44254e["start"]
      ? Math["max"](
          0xa,
          Math["min"](
            0x1c,
            _0x229a55 * Math["tan"]((_0x44254e["start"]["angle"] * Math["PI"]) / 0xb4),
          ),
        )
      : 0x0,
    _0x26a8db = _0x44254e["end"]
      ? Math["max"](
          0xa,
          Math["min"](
            0x1c,
            _0x229a55 * Math["tan"]((_0x44254e["end"]["angle"] * Math["PI"]) / 0xb4),
          ),
        )
      : 0x0,
    _0x49c586 =
      !_0x44254e["start"] ||
      _0x44254e["start"]["orient"] === 0x0 ||
      _0x44254e["start"]["orient"] === 0x1,
    _0x224150 =
      !_0x44254e["end"] || _0x44254e["end"]["orient"] === 0x0 || _0x44254e["end"]["orient"] === 0x1,
    _0x409caa = [_0x5873ba + (_0x49c586 ? 0x0 : _0x5b6ba6), _0xccb536],
    _0x2ea06d = [_0x5873ba + _0x374eb7 - (_0x224150 ? 0x0 : _0x26a8db), _0xccb536],
    _0xa20a5d = [_0x5873ba + _0x374eb7 - (_0x224150 ? _0x26a8db : 0x0), _0xccb536 + _0x229a55],
    _0x254455 = [_0x5873ba + (_0x49c586 ? _0x5b6ba6 : 0x0), _0xccb536 + _0x229a55];
  (K(_0xf50475, _0x5873ba, _0xccb536 - 0xa, _0x5873ba, _0xccb536 + _0x229a55 + 0xa, "dimension"),
    K(
      _0xf50475,
      _0x5873ba + _0x374eb7,
      _0xccb536 - 0xa,
      _0x5873ba + _0x374eb7,
      _0xccb536 + _0x229a55 + 0xa,
      "dimension",
    ),
    K(
      _0xf50475,
      _0x5873ba,
      _0xccb536 - 0x7,
      _0x5873ba + _0x374eb7,
      _0xccb536 - 0x7,
      "stationDimension",
    ),
    S(
      _0xf50475,
      _0x5873ba + _0x374eb7 / 0x2 - 0x16,
      _0xccb536 - 9.5,
      "下料外总长\x20L\x20=\x20" + I(_0x2322a2) + "\x20mm",
      3.1,
      "stationText",
    ),
    wt(_0xf50475, [_0x409caa, _0x2ea06d, _0xa20a5d, _0x254455, _0x409caa], "outline"),
    K(
      _0xf50475,
      _0x5873ba + 0x4,
      _0xccb536 + _0x229a55 / 0x2,
      _0x5873ba + _0x374eb7 - 0x4,
      _0xccb536 + _0x229a55 / 0x2,
      "groove",
    ));
  let _0x93b27d = Math["max"](_0x409caa[0x0], _0x254455[0x0]),
    _0x25ad30 = Math["min"](_0x2ea06d[0x0], _0xa20a5d[0x0]);
  (_0x25ad30 > _0x93b27d + 0xc &&
    (K(
      _0xf50475,
      _0x93b27d,
      _0xccb536 + _0x229a55 + 0x2,
      _0x93b27d,
      _0xccb536 + _0x229a55 + 0xa,
      "dimension",
    ),
    K(
      _0xf50475,
      _0x25ad30,
      _0xccb536 + _0x229a55 + 0x2,
      _0x25ad30,
      _0xccb536 + _0x229a55 + 0xa,
      "dimension",
    ),
    K(
      _0xf50475,
      _0x93b27d,
      _0xccb536 + _0x229a55 + 0x8,
      _0x25ad30,
      _0xccb536 + _0x229a55 + 0x8,
      "stationDimension",
    ),
    S(
      _0xf50475,
      (_0x93b27d + _0x25ad30) / 0x2 - 0x14,
      _0xccb536 + _0x229a55 + 0xd,
      "短边校验\x20=\x20" + I(_0x359959) + "\x20mm",
      2.9,
      "stationText",
    )),
    _0x44254e["start"]
      ? (S(
          _0xf50475,
          _0x1e1bcf + 0x4,
          _0xccb536 + _0x229a55 / 0x2 - 0x3,
          "L\x20端\x20" + I(_0x44254e["start"]["angle"]) + "°",
          3.1,
          "tapMarker",
        ),
        S(
          _0xf50475,
          _0x1e1bcf + 0x4,
          _0xccb536 + _0x229a55 / 0x2 + 0x2,
          "切深\x20" + I(_0x5b418e) + "mm",
          2.5,
          "markerText",
        ),
        S(
          _0xf50475,
          _0x1e1bcf + 0x4,
          _0xccb536 + _0x229a55 + 0x14,
          "L\x20端基准：" + It[_0x44254e["start"]["orient"]],
          2.6,
          "dimensionText",
        ))
      : S(
          _0xf50475,
          _0x1e1bcf + 0x4,
          _0xccb536 + _0x229a55 / 0x2,
          "L\x20端\x2090°直切",
          2.7,
          "dimensionText",
        ),
    _0x44254e["end"]
      ? (S(
          _0xf50475,
          _0x5873ba + _0x374eb7 + 0x3,
          _0xccb536 + _0x229a55 / 0x2 - 0x3,
          "R\x20端\x20" + I(_0x44254e["end"]["angle"]) + "°",
          3.1,
          "tapMarker",
        ),
        S(
          _0xf50475,
          _0x5873ba + _0x374eb7 + 0x3,
          _0xccb536 + _0x229a55 / 0x2 + 0x2,
          "切深\x20" + I(_0x28c9a3) + "mm",
          2.5,
          "markerText",
        ),
        S(
          _0xf50475,
          _0x1e1bcf + 0x60,
          _0xccb536 + _0x229a55 + 0x14,
          "R\x20端基准：" + It[_0x44254e["end"]["orient"]],
          2.6,
          "dimensionText",
        ))
      : S(
          _0xf50475,
          _0x5873ba + _0x374eb7 + 0x3,
          _0xccb536 + _0x229a55 / 0x2,
          "R\x20端\x2090°直切",
          2.7,
          "dimensionText",
        ));
}
function xt(
  _0x2fbb68,
  _0x431221,
  _0x59b2b3,
  _0x5e7778,
  _0xbf26ce,
  _0x3a7e0c,
  _0x375738,
  _0x22daf9,
  _0x3d6486,
) {
  let { owner: _0x3e7e4b, definition: _0x3115d9, quantity: _0x4a9ac2 } = _0x2fbb68,
    _0x153810 = _0x2fbb68["partNumbers"] || [_0x3e7e4b["partNumber"]],
    _0xde054f = _0x3115d9["bounds"]["size"];
  ct(_0x431221, 0x8, 0x8, 0x119, 0xc2, "frame");
  let _0x45048c = !!_0x440e85(_0x3e7e4b["endSlices"]),
    _0x8c05e = _0x3a7e0c?.["startsWith"]("门框角部设计加工图")
      ? "门框角部设计加工图" + (_0x375738 ? "\x20·\x20" + _0x375738 + "面" : "")
      : _0x375738
        ? _0x375738 +
          "面加工（同件第" +
          _0x22daf9 +
          "/" +
          _0x3d6486 +
          "面）" +
          (_0x45048c ? "\x20·\x20含斜切" : "")
        : _0x45048c
          ? "型材端面斜切加工图"
          : "型材工厂加工图";
  (S(
    _0x431221,
    0xd,
    0x10,
    (_0x153810["length"] === 0x1 ? _0x153810[0x0] : _0xbf26ce + "-" + (_0x375738 || "端")) +
      "\x20·\x20长\x20" +
      I(_0x3e7e4b["length"]) +
      "\x20mm\x20·\x20" +
      _0x8c05e,
    4.3,
    "title",
  ),
    S(
      _0x431221,
      0xdd,
      0x10,
      _0x3115d9["sku"] || _0x3115d9["abstractId"] || _0x3115d9["name"] || "型号待核实",
      0x3,
      "title",
    ));
  let _0x150f9e =
    _0x153810["length"] <= 0x6
      ? _0x153810["join"]("\x20/\x20")
      : _0x153810[0x0] + "…" + _0x153810["at"](-0x1) + "（完整编号附页）";
  (S(
    _0x431221,
    0xd,
    0x17,
    "图号\x20" +
      _0xbf26ce +
      "\x20·\x20" +
      _0x150f9e +
      "\x20\x20\x20长\x20" +
      I(_0x3e7e4b["length"]) +
      "\x20mm\x20\x20\x20数量\x20" +
      _0x4a9ac2 +
      "\x20件\x20\x20\x20截面\x20" +
      I(_0xde054f[0x0]) +
      "×" +
      I(_0xde054f[0x1]) +
      "\x20mm",
    3.1,
  ),
    S(_0x431221, 0x102, 0x17, "第\x20" + _0x59b2b3 + "\x20/\x20" + _0x5e7778 + "\x20页", 2.8),
    K(_0x431221, 0x8, 0x1b, 0x121, 0x1b, "frame"),
    S(
      _0x431221,
      0xd,
      0xc8,
      _0x3a7e0c?.["startsWith"]("门框角部设计加工图")
        ? "单位\x20mm\x20·\x20L/R\x20为型材两端；角部孔位按已建门框几何，合页及安装工法未确认"
        : "单位\x20mm\x20·\x20L=局部\x20Z\x200；R=局部\x20Z\x20长度\x20·\x20局部图同孔放大、不增加孔数；孔径和偏置见\x20H\x20表",
      2.6,
    ));
}
function zt(
  _0x1b6e14,
  _0x1adff7,
  _0x6fb8e2,
  _0x223332,
  _0x5e4943 = _0x223332["operations"]["length"],
) {
  let _0x5c5223 = [0xd, 0x1c, 0x33, 0x42, 0x8f, 0xaf, 0x11b],
    _0x41bc23 = _0x223332["operations"]["length"];
  S(
    _0x1b6e14,
    0xd,
    _0x6fb8e2 - 0x3,
    "H\x20组加工表\x20·\x20" +
      (_0x41bc23 === _0x5e4943
        ? "每件\x20" + _0x41bc23 + "\x20孔位"
        : "本面每件\x20" + _0x41bc23 + "\x20孔位\x20·\x20整件\x20" + _0x5e4943 + "\x20孔位") +
      "\x20·\x20" +
      (_0x41bc23 === _0x5e4943 ? "本组" : "本面合计") +
      "\x20" +
      _0x41bc23 * _0x223332["quantity"] +
      "\x20孔位\x20·\x20数量按型材件数计",
    3.1,
    "title",
  );
  let _0x2be3c8 = _0x6fb8e2 + ut + _0x1adff7["length"] * lt;
  ct(_0x1b6e14, 0xd, _0x6fb8e2, 0x10e, _0x2be3c8 - _0x6fb8e2, "frame");
  for (let _0x228f3d of _0x5c5223["slice"](0x1, -0x1))
    K(_0x1b6e14, _0x228f3d, _0x6fb8e2, _0x228f3d, _0x2be3c8, "frame");
  for (let _0x1270c4 = 0x0; _0x1270c4 < _0x1adff7["length"]; _0x1270c4++)
    K(
      _0x1b6e14,
      0xd,
      _0x6fb8e2 + ut + _0x1270c4 * lt,
      0x11b,
      _0x6fb8e2 + ut + _0x1270c4 * lt,
      "frame",
    );
  (["组号", "入口", "孔数", "距\x20L\x20端\x20Z\x20(mm)", "距指定边", "加工规格"]["forEach"](
    (_0x23ee7b, _0x42f721) =>
      S(_0x1b6e14, _0x5c5223[_0x42f721] + 0x1, _0x6fb8e2 + 4.5, _0x23ee7b, 2.55, "header"),
  ),
    _0x1adff7["forEach"]((_0x49ccce, _0x36ccb6) =>
      [
        _0x49ccce["id"],
        _0x49ccce["face"],
        _0x49ccce["count"],
        _0x49ccce["stations"],
        _0x49ccce["transverse"],
        _0x49ccce["spec"],
      ]["forEach"]((_0x18dc26, _0x234051) =>
        S(
          _0x1b6e14,
          _0x5c5223[_0x234051] + 0x1,
          _0x6fb8e2 + 10.5 + _0x36ccb6 * lt,
          _0x18dc26,
          2.45,
        ),
      ),
    ));
}
function at(_0x583244) {
  let _0x3e34fd = [],
    _0x420d28 = [];
  for (let [_0x3a2986, _0x37ac71] of _0x583244["panels"]["entries"]()) {
    let _0x1277b0 = _0x3e34fd["length"],
      _0x1e6582 = [],
      _0x4873a7 = [],
      _0x19399d = Nt(_0x37ac71["definition"]["meshData"]),
      _0x1c8421 = fe(_0x37ac71),
      _0x190a16 = Gt(_0x37ac71, _0x1c8421),
      _0x321acd = [..."ABCD"]["filter"]((_0x3cdb43) =>
        _0x37ac71["operations"]["some"](
          (_0x354665) => _0x354665["kind"] !== "tapAnnotation" && $t(_0x354665) === _0x3cdb43,
        ),
      ),
      _0x299818 = "G" + String(_0x3a2986 + 0x1)["padStart"](0x3, "0"),
      _0x34c865 = _0x37ac71["partNumbers"] || [_0x37ac71["owner"]["partNumber"]],
      _0x20041b = _0x34c865["length"] > 0x6 ? Math["ceil"](_0x34c865["length"] / 0x28) : 0x0,
      _0x3d448c = 0x0,
      _0x2eceef = _0x37ac71["operations"]["filter"](
        (_0x6ec6d0) => _0x6ec6d0["kind"] === "tapAnnotation",
      );
    _0x420d28["push"]({
      code: _0x299818,
      panel: _0x37ac71,
      start: _0x3e34fd["length"] + 0x1,
      taps: _0x2eceef,
      sideHoles: _0x37ac71["operations"]["length"] - _0x2eceef["length"],
    });
    for (let _0x41a381 = 0x0, _0x2c7db3 = 0x0; _0x2c7db3 < _0x190a16["length"]; _0x41a381++) {
      let _0x520b36 = [],
        _0x5925df = _0x41a381 === 0x0;
      if (
        (xt(
          _0x37ac71,
          _0x520b36,
          _0x41a381 + 0x1,
          _0x3d448c,
          _0x299818,
          _0x583244["title"],
          _0x5925df ? _0x321acd[0x0] : null,
          0x1,
          _0x321acd["length"],
        ),
        _0x5925df)
      ) {
        if (
          ($e(_0x37ac71, _0x19399d, _0x520b36),
          _0x321acd["length"] || _0x2eceef["length"]
            ? te(_0x37ac71, _0x19399d, _0x1c8421, _0x520b36, _0x321acd[0x0] || "A", _0x1e6582)
            : _0x440e85(_0x37ac71["owner"]?.["endSlices"]) && we(_0x37ac71, _0x520b36),
          !_0x2eceef["length"])
        )
          (bt(_0x37ac71, _0x19399d, _0x1c8421, _0x520b36, "A", 0xf0, 0x32, 15.5),
            bt(_0x37ac71, _0x19399d, _0x1c8421, _0x520b36, "B", 0x109, 0x32, 15.5));
        else {
          let _0x3643b7 = _0x2eceef["filter"]((_0x224d14) => _0x224d14["end"] === "A"),
            _0x406823 = _0x2eceef["filter"]((_0x52204e) => _0x52204e["end"] === "B"),
            _0x13469e = (_0x2c8367) =>
              _0x2c8367["map"]((_0xa5a3c1) =>
                ft([
                  _0xa5a3c1["localXY"],
                  _0xa5a3c1["thread"],
                  _0xa5a3c1["effectiveDepthMm"],
                  _0xa5a3c1["pilotDiameterMm"] ?? null,
                ]),
              )["sort"](),
            _0x3814d7 =
              _0x3643b7["length"] > 0x0 &&
              _0x3643b7["length"] === _0x406823["length"] &&
              ft(_0x13469e(_0x3643b7)) === ft(_0x13469e(_0x406823));
          _0x3814d7
            ? bt(_0x37ac71, _0x19399d, _0x1c8421, _0x520b36, "A", 0xf1, 0x37, 0x19, !0x0)
            : (_0x3643b7["length"] &&
                bt(
                  _0x37ac71,
                  _0x19399d,
                  _0x1c8421,
                  _0x520b36,
                  "A",
                  _0x3643b7["length"] && _0x406823["length"] ? 0xd8 : 0xf1,
                  0x37,
                  0x19,
                  !0x0,
                ),
              _0x406823["length"] &&
                bt(_0x37ac71, _0x19399d, _0x1c8421, _0x520b36, "B", 0xfc, 0x37, 0x19, !0x0));
          let _0x57d295 = 0xd2,
            _0x5cac85 = _0x3814d7
              ? "每件两端各\x20" + _0x3643b7["length"] + "\x20孔"
              : "每件\x20L\x20端\x20" +
                _0x3643b7["length"] +
                "\x20孔\x20/\x20R\x20端\x20" +
                _0x406823["length"] +
                "\x20孔";
          (S(
            _0x520b36,
            _0x57d295,
            0x5b,
            "型材\x20" + _0x37ac71["quantity"] + "\x20件\x20·\x20" + _0x5cac85,
            2.5,
            "tapMarker",
          ),
            S(
              _0x520b36,
              _0x57d295,
              0x5f,
              "每件攻牙共\x20" +
                _0x2eceef["length"] +
                "\x20孔\x20·\x20本组攻牙共\x20" +
                _0x2eceef["length"] * _0x37ac71["quantity"] +
                "\x20孔",
              2.5,
              "tapMarker",
            ));
          let _0x15589d = [
            ...new Set(
              _0x2eceef["map"](
                (_0x36c96e) =>
                  _0x36c96e["thread"] +
                  "\x20·\x20有效深" +
                  I(_0x36c96e["effectiveDepthMm"]) +
                  "\x20mm",
              ),
            ),
          ];
          if (_0x3814d7)
            S(
              _0x520b36,
              _0x57d295,
              0x64,
              _0x15589d["length"] === 0x1
                ? "两端攻丝\x20" + _0x15589d[0x0]
                : "两端攻丝\x20·\x20各孔规格见\x20H\x20组",
              2.5,
              "tapMarker",
            );
          else
            for (let [_0x4ef7bc, [_0x388342, _0x797129]] of [
              ["L", _0x3643b7],
              ["R", _0x406823],
            ]
              ["filter"](([, _0x2787e0]) => _0x2787e0["length"])
              ["entries"]()) {
              let _0x3dbe7b = [
                ...new Set(
                  _0x797129["map"](
                    (_0x591a22) =>
                      _0x591a22["thread"] +
                      "\x20·\x20有效深" +
                      I(_0x591a22["effectiveDepthMm"]) +
                      "\x20mm",
                  ),
                ),
              ];
              S(
                _0x520b36,
                _0x57d295,
                0x64 + _0x4ef7bc * 0x4,
                _0x3dbe7b["length"] === 0x1
                  ? _0x388342 + "端攻丝\x20" + _0x3dbe7b[0x0]
                  : _0x388342 + "端攻丝\x20·\x20各孔规格见\x20H\x20组",
                2.5,
                "tapMarker",
              );
            }
        }
      } else
        S(
          _0x520b36,
          0xd,
          0x30,
          "孔组续页\x20·\x20型材、长度与件数同首页；站位均从\x20L\x20端测量。",
          0x3,
        );
      let _0x48bf1e = _0x5925df ? Qt(_0x190a16, _0x1e6582) : 0x13,
        _0x3f7fe6 = yt + ut + _0x48bf1e * lt + 0x3;
      (zt(
        _0x520b36,
        _0x190a16["slice"](_0x2c7db3, _0x2c7db3 + _0x48bf1e),
        _0x5925df ? yt : 0x3c,
        _0x37ac71,
      ),
        (_0x2c7db3 += _0x48bf1e),
        _0x3e34fd["push"]({
          panel: _0x37ac71,
          items: _0x520b36,
          number: _0x41a381 + 0x1,
          total: _0x3d448c,
        }),
        _0x5925df &&
          _0x321acd["length"] &&
          _0x4873a7["push"]({ face: _0x321acd[0x0], items: _0x520b36, detailTop: _0x3f7fe6 }));
    }
    for (let _0x35b044 = 0x1; _0x35b044 < _0x321acd["length"]; _0x35b044++) {
      let _0x1908c0 = [],
        _0x2a12b8 = _0x3e34fd["length"] - _0x1277b0 + 0x1;
      (xt(
        _0x37ac71,
        _0x1908c0,
        _0x2a12b8,
        _0x3d448c,
        _0x299818,
        _0x583244["title"],
        _0x321acd[_0x35b044],
        _0x35b044 + 0x1,
        _0x321acd["length"],
      ),
        S(_0x1908c0, 0xd, 0x26, _0x321acd[_0x35b044] + "\x20面加工续页", 0x3, "title"),
        te(_0x37ac71, _0x19399d, _0x1c8421, _0x1908c0, _0x321acd[_0x35b044], _0x1e6582));
      let _0x1f184a = Gt(
          _0x37ac71,
          _0x1c8421["filter"]((_0x5c4b3c) => _0x5c4b3c["face"] === _0x321acd[_0x35b044] + "\x20面"),
        ),
        _0x2626b4 = {
          ..._0x37ac71,
          operations: _0x37ac71["operations"]["filter"](
            (_0x78e388) => $t(_0x78e388) === _0x321acd[_0x35b044],
          ),
        },
        _0x399d69 = Qt(
          _0x1f184a,
          _0x1e6582["filter"]((_0x12c03b) => _0x12c03b["face"] === _0x321acd[_0x35b044]),
        );
      (zt(
        _0x1908c0,
        _0x1f184a["slice"](0x0, _0x399d69),
        yt,
        _0x2626b4,
        _0x37ac71["operations"]["length"],
      ),
        _0x3e34fd["push"]({
          panel: _0x37ac71,
          items: _0x1908c0,
          number: _0x2a12b8,
          total: _0x3d448c,
        }),
        _0x4873a7["push"]({
          face: _0x321acd[_0x35b044],
          items: _0x1908c0,
          detailTop: yt + ut + _0x399d69 * lt + 0x3,
        }));
      for (let _0x335608 = _0x399d69; _0x335608 < _0x1f184a["length"]; _0x335608 += 0x13) {
        let _0x545197 = [],
          _0x3ac757 = _0x3e34fd["length"] - _0x1277b0 + 0x1;
        (xt(_0x37ac71, _0x545197, _0x3ac757, _0x3d448c, _0x299818, _0x583244["title"]),
          S(
            _0x545197,
            0xd,
            0x30,
            _0x321acd[_0x35b044] + "\x20面孔组续表\x20·\x20站位均从\x20L\x20端测量",
            0x3,
            "title",
          ),
          zt(
            _0x545197,
            _0x1f184a["slice"](_0x335608, _0x335608 + 0x13),
            0x3c,
            _0x2626b4,
            _0x37ac71["operations"]["length"],
          ),
          _0x3e34fd["push"]({
            panel: _0x37ac71,
            items: _0x545197,
            number: _0x3ac757,
            total: _0x3d448c,
          }));
      }
    }
    for (let { face: _0x179ae5, items: _0x372473, detailTop: _0x43da90 } of _0x4873a7) {
      let _0x59ee86 = Vt(
        _0x372473,
        _0x37ac71,
        _0x19399d,
        _0x1e6582["filter"]((_0x2741b6) => _0x2741b6["face"] === _0x179ae5),
        _0x43da90,
      );
      for (; _0x59ee86["length"];) {
        let _0x38df2b = [],
          _0x1c3179 = _0x3e34fd["length"] - _0x1277b0 + 0x1;
        (xt(
          _0x37ac71,
          _0x38df2b,
          _0x1c3179,
          _0x3d448c,
          _0x299818,
          _0x583244["title"],
          _0x179ae5,
          _0x321acd["indexOf"](_0x179ae5) + 0x1,
          _0x321acd["length"],
        ),
          S(
            _0x38df2b,
            0xd,
            0x26,
            _0x179ae5 + "\x20面侧孔详图续页\x20·\x20孔径、偏置及数量见\x20H\x20组加工表",
            0x3,
            "title",
          ),
          (_0x59ee86 = Vt(_0x38df2b, _0x37ac71, _0x19399d, _0x59ee86, 0x2c)),
          _0x3e34fd["push"]({
            panel: _0x37ac71,
            items: _0x38df2b,
            number: _0x1c3179,
            total: _0x3d448c,
          }));
      }
    }
    for (let _0x693646 = 0x0; _0x693646 < _0x20041b; _0x693646++) {
      let _0x37c5f9 = [],
        _0x595b2f = _0x3e34fd["length"] - _0x1277b0 + 0x1;
      (xt(_0x37ac71, _0x37c5f9, _0x595b2f, _0x3d448c, _0x299818, _0x583244["title"]),
        S(
          _0x37c5f9,
          0xd,
          0x26,
          "同工艺型材完整编号\x20·\x20数量\x20" + _0x37ac71["quantity"] + "\x20件",
          3.5,
          "title",
        ),
        _0x34c865["slice"](_0x693646 * 0x28, (_0x693646 + 0x1) * 0x28)["forEach"](
          (_0x869358, _0x5a5dfb) =>
            S(
              _0x37c5f9,
              0xd + Math["floor"](_0x5a5dfb / 0x14) * 0x82,
              0x30 + (_0x5a5dfb % 0x14) * 6.4,
              _0x869358,
              0x3,
            ),
        ),
        _0x3e34fd["push"]({
          panel: _0x37ac71,
          items: _0x37c5f9,
          number: _0x595b2f,
          total: _0x3d448c,
        }));
    }
    _0x3d448c = _0x3e34fd["length"] - _0x1277b0;
    for (let _0x9ff801 of _0x3e34fd["slice"](_0x1277b0)) {
      _0x9ff801["total"] = _0x3d448c;
      let _0x35de0f = _0x9ff801["items"]["find"](
        (_0x189623) =>
          _0x189623["type"] === "text" && _0x189623["x"] === 0x102 && _0x189623["y"] === 0x17,
      );
      _0x35de0f &&
        (_0x35de0f["value"] = "第\x20" + _0x9ff801["number"] + "\x20/\x20" + _0x3d448c + "\x20页");
    }
  }
  if (_0x420d28["length"]) {
    let _0x59c9d7 = Math["ceil"](_0x420d28["length"] / 0x12),
      _0x34868f = [];
    for (let _0x535cbf = 0x0; _0x535cbf < _0x59c9d7; _0x535cbf++) {
      let _0x2bb3f2 = [];
      (ct(_0x2bb3f2, 0x8, 0x8, 0x119, 0xc2, "frame"),
        S(_0x2bb3f2, 0xd, 0x11, "加工图目录\x20·\x20按实际工艺分组", 0x5, "title"),
        S(
          _0x2bb3f2,
          0xe6,
          0x11,
          "第\x20" + (_0x535cbf + 0x1) + "\x20/\x20" + _0x59c9d7 + "\x20页",
          2.8,
        ),
        S(_0x2bb3f2, 0xd, 0x18, "图号\x20/\x20型号与编号", 2.8, "header"),
        S(_0x2bb3f2, 0x6e, 0x18, "长度", 2.8, "header"),
        S(_0x2bb3f2, 0x8a, 0x18, "件数", 2.8, "header"),
        S(_0x2bb3f2, 0x9e, 0x18, "侧孔/件", 2.8, "header"),
        S(_0x2bb3f2, 0xba, 0x18, "L\x20端攻丝/件", 2.8, "header"),
        S(_0x2bb3f2, 0xe1, 0x18, "R\x20端攻丝/件", 2.8, "header"),
        S(_0x2bb3f2, 0x10a, 0x18, "图纸页", 2.8, "header"),
        K(_0x2bb3f2, 0xd, 0x1b, 0x11b, 0x1b, "frame"),
        _0x420d28["slice"](_0x535cbf * 0x12, (_0x535cbf + 0x1) * 0x12)["forEach"](
          (_0x4a57cd, _0x501b79) => {
            let { panel: _0x4183c8, taps: _0x4b2940 } = _0x4a57cd,
              _0x3675de = 0x21 + _0x501b79 * 0x8,
              _0x85a402 = _0x4183c8["partNumbers"] || [_0x4183c8["owner"]["partNumber"]],
              _0x53ed3e =
                _0x85a402["length"] <= 0x3
                  ? _0x85a402["join"]("/")
                  : _0x85a402[0x0] +
                    "…" +
                    _0x85a402["at"](-0x1) +
                    "（" +
                    (_0x85a402["length"] > 0x6 ? "编号附页" : "完整编号见图头") +
                    "）";
            (S(
              _0x2bb3f2,
              0xd,
              _0x3675de,
              _0x4a57cd["code"] +
                "\x20" +
                (_0x4183c8["definition"]["sku"] || _0x4183c8["definition"]["abstractId"] || ""),
              2.55,
            ),
              S(_0x2bb3f2, 0xd, _0x3675de + 3.1, _0x53ed3e, 2.05),
              S(_0x2bb3f2, 0x6e, _0x3675de, I(_0x4183c8["owner"]["length"]), 2.7),
              S(_0x2bb3f2, 0x8a, _0x3675de, String(_0x4183c8["quantity"]), 2.7),
              S(_0x2bb3f2, 0x9e, _0x3675de, String(_0x4a57cd["sideHoles"]), 2.7),
              S(
                _0x2bb3f2,
                0xba,
                _0x3675de,
                String(_0x4b2940["filter"]((_0x4bbcfe) => _0x4bbcfe["end"] === "A")["length"]),
                2.7,
              ),
              S(
                _0x2bb3f2,
                0xe1,
                _0x3675de,
                String(_0x4b2940["filter"]((_0x54a2cc) => _0x54a2cc["end"] === "B")["length"]),
                2.7,
              ),
              S(_0x2bb3f2, 0x10a, _0x3675de, String(_0x4a57cd["start"] + _0x59c9d7), 2.7));
          },
        ),
        S(
          _0x2bb3f2,
          0xd,
          0xc5,
          "每行侧孔及\x20L/R\x20端攻丝均按单件计；完整成员编号见对应图头或附页。",
          2.6,
        ),
        _0x34868f["push"]({
          panel: null,
          items: _0x2bb3f2,
          number: _0x535cbf + 0x1,
          total: _0x59c9d7,
        }));
    }
    _0x3e34fd["unshift"](..._0x34868f);
  }
  if (_0x583244["hardware"]?.["length"] || _0x583244["nodes"]?.["length"]) {
    let _0x34fcec = [
      ...(_0x583244["hardware"] || [])["map"]((_0x46e03a) =>
        _0x46e03a["role"] === "clip"
          ? "弹性扣件\x20" +
            (_0x46e03a["sku"] || "规格待定") +
            "\x20·\x20" +
            _0x46e03a["quantity"] +
            "\x20个" +
            (_0x46e03a["pairedScrew"]
              ? "；配套\x20" +
                (_0x46e03a["pairedScrew"]["standard"] === "ISO\x207380-1" ? "半圆头螺丝" : "螺丝") +
                "\x20" +
                _0x46e03a["pairedScrew"]["standard"] +
                "\x20" +
                _0x46e03a["pairedScrew"]["thread"] +
                "×" +
                _0x46e03a["pairedScrew"]["lengthMm"] +
                "（见螺丝行）"
              : "")
          : _0x46e03a["role"] === "cover"
            ? "装饰盖\x20" +
              (_0x46e03a["sku"] || "规格待定") +
              "\x20·\x20" +
              _0x46e03a["quantity"] +
              "\x20个"
            : _0x46e03a["standard"] === "无头全牙紧定螺丝"
              ? "全牙螺杆\x20" +
                _0x46e03a["thread"] +
                "×" +
                _0x46e03a["lengthMm"] +
                "\x20·\x20" +
                _0x46e03a["quantity"] +
                "\x20根"
              : (_0x46e03a["standard"] === "DIN\x20912"
                  ? "杯头螺丝"
                  : _0x46e03a["standard"] === "ISO\x207380-1"
                    ? "半圆头螺丝"
                    : "螺丝") +
                "\x20" +
                (_0x46e03a["standard"] || _0x46e03a["sku"] || "规格待定") +
                "\x20" +
                (_0x46e03a["thread"] || "") +
                "×" +
                (_0x46e03a["lengthMm"] || "") +
                "\x20·\x20" +
                _0x46e03a["quantity"] +
                "\x20颗",
      ),
      ...(_0x583244["nodes"] || [])["flatMap"]((_0x16a019) => [
        "节点\x20" +
          (_0x16a019["profileIds"] || [])
            ["map"](
              (_0x3f1563) => _0x583244["entities"]?.["get"](_0x3f1563)?.["partNumber"] || _0x3f1563,
            )
            ["join"]("\x20/\x20"),
        ...(_0x16a019["steps"] || [])["map"](
          (_0xa27f88) =>
            _0xa27f88["order"] +
            ".\x20" +
            (_0xa27f88["description"] || _0xa27f88["action"]) +
            "\x20·\x20" +
            (_0xa27f88["status"] || "待核实"),
        ),
      ]),
    ];
    for (let _0x104fc8 = 0x0; _0x104fc8 < _0x34fcec["length"]; _0x104fc8 += 0x18) {
      let _0xd5efab = [];
      (ct(_0xd5efab, 0x8, 0x8, 0x119, 0xc2, "frame"),
        S(_0xd5efab, 0xd, 0x11, "配套与装配说明", 0x5, "title"),
        S(
          _0xd5efab,
          0x104,
          0x11,
          "第\x20" + (Math["floor"](_0x104fc8 / 0x18) + 0x1) + "\x20页",
          2.8,
        ),
        _0x34fcec["slice"](_0x104fc8, _0x104fc8 + 0x18)["forEach"]((_0x3f23f7, _0x446cba) =>
          S(_0xd5efab, 0xf, 0x1e + _0x446cba * 6.5, _0x3f23f7, 0x3),
        ),
        S(_0xd5efab, 0xd, 0xc6, "配套数量按连接记录统计，不按加工图张数倍乘。", 2.6),
        _0x3e34fd["push"]({ panel: null, items: _0xd5efab, number: 0x1, total: 0x1 }));
    }
  }
  return {
    pages: _0x3e34fd,
    width: Jt["width"],
    height: Jt["height"],
    hardware: _0x583244["hardware"] || [],
    nodes: _0x583244["nodes"] || [],
    entities: _0x583244["entities"] || new Map(),
    title: _0x583244["title"],
  };
}
function kt(_0x15470a, _0x51e643) {
  let _0x5bb0a7 = {
      outline: "#111",
      section: "#111",
      groove: "#555",
      hole: "#000",
      counterbore: "#000",
      tap: "#000",
      tapMarker: "#c22",
      dimension: "#111",
      stationDimension: "#173b69",
      frame: "#666",
      marker: "#000",
    },
    _0x1d8048 = _0x15470a["items"]["map"]((_0x584a19) =>
      _0x584a19["type"] === "line"
        ? "<line\x20x1=\x22" +
          _0x584a19["x1"] +
          "\x22\x20y1=\x22" +
          _0x584a19["y1"] +
          "\x22\x20x2=\x22" +
          _0x584a19["x2"] +
          "\x22\x20y2=\x22" +
          _0x584a19["y2"] +
          "\x22\x20stroke=\x22" +
          (_0x5bb0a7[_0x584a19["style"]] || _0x5bb0a7["outline"]) +
          "\x22\x20stroke-width=\x22" +
          (_0x584a19["style"] === "section" ? 0.36 : 0.24) +
          "\x22/>"
        : _0x584a19["type"] === "circle"
          ? "<circle\x20cx=\x22" +
            _0x584a19["x"] +
            "\x22\x20cy=\x22" +
            _0x584a19["y"] +
            "\x22\x20r=\x22" +
            _0x584a19["r"] +
            "\x22\x20fill=\x22" +
            (_0x584a19["style"] === "tapMarker" ? "#c22" : "white") +
            "\x22\x20stroke=\x22" +
            (_0x5bb0a7[_0x584a19["style"]] || _0x5bb0a7["hole"]) +
            "\x22\x20stroke-width=\x22.35\x22/>"
          : "<text\x20x=\x22" +
            _0x584a19["x"] +
            "\x22\x20y=\x22" +
            _0x584a19["y"] +
            "\x22" +
            (_0x584a19["angle"]
              ? "\x20transform=\x22rotate(" +
                _0x584a19["angle"] +
                "\x20" +
                _0x584a19["x"] +
                "\x20" +
                _0x584a19["y"] +
                ")\x22"
              : "") +
            "\x20font-size=\x22" +
            _0x584a19["size"] +
            "\x22\x20fill=\x22" +
            (_0x584a19["style"] === "tapMarker"
              ? "#c22"
              : _0x584a19["style"] === "stationText"
                ? "#173b69"
                : "#111") +
            "\x22\x20font-family=\x22Microsoft\x20YaHei,\x20Noto\x20Sans\x20CJK\x20SC,\x20sans-serif\x22>" +
            ee(_0x584a19["value"]) +
            "</text>",
    );
  return (
    "<svg\x20xmlns=\x22http://www.w3.org/2000/svg\x22\x20width=\x22" +
    _0x51e643["width"] +
    "mm\x22\x20height=\x22" +
    _0x51e643["height"] +
    "mm\x22\x20viewBox=\x220\x200\x20" +
    _0x51e643["width"] +
    "\x20" +
    _0x51e643["height"] +
    "\x22\x20role=\x22img\x22><rect\x20width=\x22100%\x22\x20height=\x22100%\x22\x20fill=\x22white\x22/>" +
    _0x1d8048["join"]("") +
    "</svg>"
  );
}
function oe(_0x7c57ab) {
  let _0x1d1079 = _0x7c57ab["pages"]["length"] * (_0x7c57ab["height"] + 0x6),
    _0x94e82e = _0x7c57ab["pages"]
      ["map"]((_0x324c96, _0xf9e448) => {
        let _0x466f6e = kt(_0x324c96, _0x7c57ab)
          ["replace"](/^<svg[^>]*>/, "")
          ["replace"](/<\/svg>$/, "");
        return (
          "<g\x20transform=\x22translate(0\x20" +
          _0xf9e448 * (_0x7c57ab["height"] + 0x6) +
          ")\x22>" +
          _0x466f6e +
          "</g>"
        );
      })
      ["join"]("");
  return (
    "<svg\x20xmlns=\x22http://www.w3.org/2000/svg\x22\x20width=\x221120\x22\x20height=\x22" +
    Math["round"]((_0x1d1079 / _0x7c57ab["width"]) * 0x460) +
    "\x22\x20viewBox=\x220\x200\x20" +
    _0x7c57ab["width"] +
    "\x20" +
    _0x1d1079 +
    "\x22\x20role=\x22img\x22\x20aria-label=\x22" +
    ee(_0x7c57ab["title"] || "型材加工图") +
    "\x22>" +
    _0x94e82e +
    "</svg>"
  );
}
function ie(_0x53652d) {
  let _0x5e3ecd =
      Array["isArray"](_0x53652d["profileSummary"]?.["rows"]) &&
      _0x53652d["profileSummary"]["rows"]["length"] > 0x0,
    _0x465658 = _0x53652d["panels"]?.["length"] || !_0x5e3ecd ? at(_0x53652d) : { pages: [] },
    _0x50b82b = (_0x1b7d8f) =>
      String(_0x1b7d8f ?? "")["replace"](
        /[&<>"']/g,
        (_0x378cd4) =>
          ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&#39;" })[
            _0x378cd4
          ],
      ),
    _0x23553f = _0x50b82b(_0x53652d["title"] || "型材工厂加工图"),
    _0x357a13 = (_0x3c57f6) =>
      Array["from"](String(_0x3c57f6 ?? ""))["reduce"](
        (_0x3e75db, _0x2882ad) => _0x3e75db + (_0x2882ad["charCodeAt"](0x0) < 0x80 ? 0.6 : 0x1),
        0x0,
      ),
    _0x6ba55c = Array["isArray"](_0x53652d["profileSummary"]?.["rows"])
      ? _0x53652d["profileSummary"]["rows"]
      : [],
    _0x385a76 = (_0x1ad887) =>
      6.5 +
      0x4 *
        Math["max"](
          Math["ceil"](_0x357a13(_0x1ad887["spec"]) / 0x16),
          Math["ceil"](_0x357a13(_0x1ad887["material"]) / 0xc),
          Math["ceil"](_0x357a13(_0x1ad887["machining"]) / 0x14),
          Math["ceil"](_0x357a13(_0x1ad887["partNumbers"]) / 0x16),
          0x1,
        ),
    _0x4c12ec = [],
    _0x2c1399 = [],
    _0x4b06a7 = 0x0;
  for (let _0x38d3d7 of _0x6ba55c) {
    let _0x5639a4 = _0x385a76(_0x38d3d7);
    (_0x2c1399["length"] &&
      _0x4b06a7 + _0x5639a4 > 0x7e &&
      (_0x4c12ec["push"](_0x2c1399), (_0x2c1399 = []), (_0x4b06a7 = 0x0)),
      _0x2c1399["push"](_0x38d3d7),
      (_0x4b06a7 += _0x5639a4));
  }
  _0x2c1399["length"] && _0x4c12ec["push"](_0x2c1399);
  let _0x242ecb = Array["isArray"](_0x53652d["directory"]) ? _0x53652d["directory"] : [],
    _0x479679 = (_0x58d216) =>
      0x6 +
      0x4 *
        Math["max"](
          Math["ceil"](_0x357a13(_0x58d216["position"]) / 0x8),
          Math["ceil"](_0x357a13(_0x58d216["partNumber"]) / 0x14),
          Math["ceil"](_0x357a13(_0x58d216["status"]) / 0xc),
          Math["ceil"](_0x357a13(_0x58d216["drawing"]) / 0x1c),
          0x1,
        ),
    _0x5c209d = [],
    _0x171a29 = [],
    _0x336b70 = 0x0;
  for (let _0x121c2e of _0x242ecb) {
    let _0x29795a = _0x479679(_0x121c2e);
    if (_0x29795a > 0x82)
      throw Error("型材\x20" + _0x121c2e["partNumber"] + "\x20的目录文字过长，无法安全排版\x20PDF");
    (_0x171a29["length"] &&
      _0x336b70 + _0x29795a > 0x82 &&
      (_0x5c209d["push"](_0x171a29), (_0x171a29 = []), (_0x336b70 = 0x0)),
      _0x171a29["push"](_0x121c2e),
      (_0x336b70 += _0x29795a));
  }
  _0x171a29["length"] && _0x5c209d["push"](_0x171a29);
  let _0x2aa923 = _0x4c12ec["length"] + _0x465658["pages"]["length"] + _0x5c209d["length"],
    _0x39d1fd = [],
    _0x328ba3 = 0x0;
  for (let _0x18d77a of _0x4c12ec) {
    let _0x148ab = _0x18d77a["map"](
        (_0x5b9012) =>
          "<tr" +
          (_0x5b9012["unmachined"] ? "\x20class=\x22unmachined\x22" : "") +
          "><td>" +
          ++_0x328ba3 +
          "</td><td>" +
          _0x50b82b(_0x5b9012["spec"]) +
          "</td><td>" +
          _0x50b82b(_0x5b9012["material"]) +
          "</td><td\x20class=\x22num\x22>" +
          _0x50b82b(_0x5b9012["lengthMm"]) +
          "</td><td\x20class=\x22num\x22>" +
          _0x50b82b(_0x5b9012["quantity"]) +
          "</td><td>" +
          _0x50b82b(_0x5b9012["machining"]) +
          "</td><td>" +
          _0x50b82b(_0x5b9012["partNumbers"]) +
          "</td></tr>",
      )["join"](""),
      _0x56f695 = _0x53652d["profileSummary"];
    _0x39d1fd["push"](
      "<section\x20class=\x22page\x20directory\x20summary\x22><h1>全工程铝型材清单明细（含无加工仅下料型材）</h1><p>共\x20" +
        _0x50b82b(_0x56f695["rows"]["length"]) +
        "\x20项，总计\x20<strong>" +
        _0x50b82b(_0x56f695["totalPieces"]) +
        "</strong>\x20支\x20/\x20<strong>" +
        _0x50b82b(_0x56f695["totalMeters"]) +
        "</strong>\x20m（其中有加工\x20" +
        _0x50b82b(_0x56f695["machinedPieces"]) +
        "\x20支，无加工仅下料\x20<strong>" +
        _0x50b82b(_0x56f695["unmachinedPieces"]) +
        "</strong>\x20支）。请加工厂按本明细核对全部铝型材备料与下料，切勿漏掉无加工型材。</p><table\x20class=\x22summary-table\x22><thead><tr><th>序号</th><th>型号\x20/\x20规格</th><th>材质\x20/\x20颜色</th><th>下料长度\x20(mm)</th><th>数量\x20(支)</th><th>加工状态\x20/\x20说明</th><th>对应零件号</th></tr></thead><tbody>" +
        _0x148ab +
        "</tbody></table><span\x20class=\x22sheet-page\x22>第\x20" +
        (_0x39d1fd["length"] + 0x1) +
        "\x20/\x20" +
        _0x2aa923 +
        "\x20页</span></section>",
    );
  }
  let _0xef45c8 = _0x465658["pages"]
      ["map"](
        (_0x2b466c, _0x9ba9d1) =>
          "<section\x20class=\x22page\x22>" +
          kt(_0x2b466c, _0x465658) +
          "<span\x20class=\x22sheet-page\x22>第\x20" +
          (_0x39d1fd["length"] + _0x9ba9d1 + 0x1) +
          "\x20/\x20" +
          _0x2aa923 +
          "\x20页</span></section>",
      )
      ["join"](""),
    _0xa79c61 = [];
  for (let _0x173b51 of _0x5c209d) {
    let _0x4e3525 = _0x173b51["map"](
      (_0x179992) =>
        "<tr><td>" +
        _0x50b82b(_0x179992["position"]) +
        "</td><td>" +
        _0x50b82b(_0x179992["partNumber"]) +
        "</td><td>" +
        _0x50b82b(_0x179992["status"]) +
        "</td><td>" +
        _0x50b82b(_0x179992["drawing"]) +
        "</td></tr>",
    )["join"]("");
    _0xa79c61["push"](
      "<section\x20class=\x22page\x20directory\x22><h1>全工程型材成员核对目录\x20·\x20附录</h1><p>模型型材\x20" +
        _0x53652d["modelCount"] +
        "\x20件；有加工图纸\x20" +
        _0x53652d["drawingCount"] +
        "\x20件；全部成员逐件状态见下表。</p><table><thead><tr><th>清单位置</th><th>零件号</th><th>状态</th><th>图纸</th></tr></thead><tbody>" +
        _0x4e3525 +
        "</tbody></table><span\x20class=\x22sheet-page\x22>第\x20" +
        (_0x39d1fd["length"] + _0x465658["pages"]["length"] + _0xa79c61["length"] + 0x1) +
        "\x20/\x20" +
        _0x2aa923 +
        "\x20页</span></section>",
    );
  }
  return (
    "<!doctype\x20html><html\x20lang=\x22zh-CN\x22><head><meta\x20charset=\x22utf-8\x22><title>" +
    _0x23553f +
    "</title><style>@page{size:A4\x20landscape;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0}body{font-family:\x22Microsoft\x20YaHei\x22,\x22Noto\x20Sans\x20CJK\x20SC\x22,sans-serif;color:#203745}.page{width:297mm;height:210mm;position:relative;break-after:page;overflow:hidden}.page:last-child{break-after:auto}.page>svg{display:block;width:297mm;height:210mm}.sheet-page{position:absolute;right:11mm;bottom:4mm;font-size:8pt}.directory{padding:13mm\x2014mm}.directory\x20h1{font-size:16pt;margin:0\x200\x204mm}.directory\x20p{font-size:9pt;margin:0\x200\x205mm}.directory\x20table{width:100%;border-collapse:collapse;font-size:8pt;table-layout:fixed}.directory\x20th,.directory\x20td{border:1px\x20solid\x20#cedae8;padding:2mm\x202.5mm;word-break:break-all}.directory\x20th{background:#eaf2fb}.directory\x20th:nth-child(1){width:14%}.directory\x20th:nth-child(2){width:31%}.directory\x20th:nth-child(3){width:18%}.summary\x20.summary-table\x20th:nth-child(1){width:6%;text-align:center}.summary\x20.summary-table\x20th:nth-child(2){width:24%}.summary\x20.summary-table\x20th:nth-child(3){width:12%}.summary\x20.summary-table\x20th:nth-child(4){width:12%;text-align:right}.summary\x20.summary-table\x20th:nth-child(5){width:9%;text-align:right}.summary\x20.summary-table\x20th:nth-child(6){width:19%}.summary\x20.summary-table\x20th:nth-child(7){width:18%}.summary\x20.summary-table\x20td:first-child{text-align:center}.summary\x20.summary-table\x20td.num{text-align:right;font-variant-numeric:tabular-nums}.summary\x20.summary-table\x20tr.unmachined\x20td{background:#fff8eb}</style></head><body>" +
    _0x39d1fd["join"]("") +
    _0xef45c8 +
    _0xa79c61["join"]("") +
    "</body></html>"
  );
}
import * as _0x23cee8 from "three";
var se = [
    "#0f6b8a",
    "#e07022",
    "#1b8a5a",
    "#c92a6a",
    "#6d42c7",
    "#2563eb",
    "#b45309",
    "#0d9488",
    "#be123c",
    "#4f46e5",
    "#15803d",
    "#a21caf",
    "#0369a1",
    "#c2410c",
  ],
  O = (_0x145e43) =>
    String(_0x145e43 ?? "")["replace"](
      /[&<>"']/g,
      (_0x5bf0a7) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&#39;" })[_0x5bf0a7],
    ),
  B = (_0x3ecad8) =>
    Number["isFinite"](_0x3ecad8) ? String(Number(_0x3ecad8["toFixed"](0x1))) : "";
function ke(_0x710a29) {
  let _0x3e31f3 = String(_0x710a29?.["abstractId"] || _0x710a29?.["name"] || "")
    ["trim"]()
    ["match"](/\b(2020|2040|2060|2080|3030|3060|3090|4040|4080|4545|5050|6060|8080)\b/);
  if (_0x3e31f3) return _0x3e31f3[0x1] + "\x20型材";
  let _0x5db471 = _0x710a29?.["bounds"]?.["size"];
  if (_0x5db471 && _0x5db471["length"] >= 0x2) {
    let _0x3016c6 = Math["round"](Math["min"](_0x5db471[0x0], _0x5db471[0x1])),
      _0x47c66b = Math["round"](Math["max"](_0x5db471[0x0], _0x5db471[0x1]));
    if (_0x3016c6 >= 0xa && _0x47c66b >= 0xa) return "" + _0x3016c6 + _0x47c66b + "\x20型材";
  }
  return _0x710a29?.["name"] || "铝型材";
}
function re(_0x1d5eaa) {
  if (_0x1d5eaa["length"] <= 0x6) return _0x1d5eaa["join"]("、");
  let _0xb4693f = _0x1d5eaa["map"]((_0x449f58) => {
    let _0x40eee2 = /^([A-Za-z]+)(\d+)$/["exec"](_0x449f58);
    return _0x40eee2 ? { p: _0x40eee2[0x1], n: Number(_0x40eee2[0x2]), c: _0x449f58 } : null;
  });
  if (_0xb4693f["every"](Boolean)) {
    let _0x464c26 = [];
    for (let _0x503f91 of _0xb4693f) {
      let _0x4a5d8a = _0x464c26["at"](-0x1);
      _0x4a5d8a && _0x4a5d8a["p"] === _0x503f91["p"] && _0x503f91["n"] === _0x4a5d8a["end"] + 0x1
        ? (_0x4a5d8a["end"] = _0x503f91["n"])
        : _0x464c26["push"]({
            p: _0x503f91["p"],
            start: _0x503f91["n"],
            end: _0x503f91["n"],
            pad: _0x503f91["c"]["slice"](_0x503f91["p"]["length"])["length"],
          });
    }
    return _0x464c26["map"]((_0x1732a4) =>
      _0x1732a4["start"] === _0x1732a4["end"]
        ? "" + _0x1732a4["p"] + String(_0x1732a4["start"])["padStart"](_0x1732a4["pad"], "0")
        : "" +
          _0x1732a4["p"] +
          String(_0x1732a4["start"])["padStart"](_0x1732a4["pad"], "0") +
          "–" +
          _0x1732a4["p"] +
          String(_0x1732a4["end"])["padStart"](_0x1732a4["pad"], "0"),
    )["join"]("、");
  }
  return _0x1d5eaa["slice"](0x0, 0x5)["join"]("、") + "\x20等\x20" + _0x1d5eaa["length"] + "\x20根";
}
function Me(_0x3e06d6, _0x44f22a) {
  let _0x45918e = _0x44f22a["entities"]["find"](
      (_0x43c82a) =>
        _0x43c82a["id"] === _0x3e06d6["srcEntityId"] ||
        _0x43c82a["id"] === _0x3e06d6["hostEntityId"],
    ),
    _0x5c7156 = _0x45918e ? _0x44f22a["definitions"][_0x45918e["componentId"]] : null,
    _0x457940 =
      _0x3e06d6["specification"]?.["series"] || _0x3e06d6["specification"]?.["profileSeries"] || "",
    _0x2796df = String(_0x457940)["match"](/^(20|30|40|45|50|60|80)/)?.[0x1] || "",
    _0x430cf1 = _0x2796df ? _0x2796df + "系列" : "",
    _0x483d88 = [];
  if (_0x3e06d6["kind"] === "counterbore-tap") {
    let _0x3f8830 = _0x3e06d6["specifiedHardware"]?.["find"](
        (_0x4f21d3) => _0x4f21d3["role"] === "screw",
      ),
      _0x5d4bba = _0x3f8830
        ? (_0x3f8830["thread"] || "M8") + "×" + (_0x3f8830["lengthMm"] || "")
        : "杯头螺丝";
    return (
      _0x483d88["push"]({
        name: ((_0x3f8830?.["thread"] || "") + "\x20沉头杯头螺丝")["trim"](),
        spec: _0x5d4bba,
        qty: 0x1,
        icon: "screw",
      }),
      {
        key: "counterbore-" + _0x2796df + "-" + _0x5d4bba,
        title: (_0x430cf1 + "端面攻丝沉头连接")["trim"](),
        items: _0x483d88,
      }
    );
  }
  if (_0x3e06d6["kind"] === "spring-clip") {
    let _0x2e2fca = _0x3e06d6["specifiedHardware"]?.["find"](
        (_0x19838f) => _0x19838f["role"] === "clip",
      ),
      _0x52c66a = _0x3e06d6["specifiedHardware"]?.["find"](
        (_0x412242) => _0x412242["role"] === "screw",
      );
    return (
      _0x483d88["push"]({
        name: (_0x430cf1 + "弹性扣件")["trim"](),
        spec: _0x2e2fca?.["sku"] || "内置扣件",
        qty: 0x1,
        icon: "clip",
      }),
      _0x483d88["push"]({
        name: ((_0x52c66a?.["thread"] || "") + "\x20半圆头螺丝")["trim"](),
        spec: _0x52c66a ? _0x52c66a["thread"] + "×" + _0x52c66a["lengthMm"] : "配套螺丝",
        qty: 0x1,
        icon: "screw",
      }),
      {
        key: "spring-" + _0x2796df + "-" + (_0x52c66a?.["lengthMm"] || ""),
        title: (_0x430cf1 + "弹性扣件连接")["trim"](),
        items: _0x483d88,
      }
    );
  }
  if (_0x3e06d6["kind"] === "opposed-stud") {
    let _0x49d767 = _0x3e06d6["specifiedHardware"]?.["find"](
      (_0x1f1eb9) => _0x1f1eb9["role"] === "screw",
    );
    return _0x49d767
      ? (_0x483d88["push"]({
          name: ((_0x49d767["thread"] || "") + "\x20无头全牙螺杆")["trim"](),
          spec: (_0x49d767["thread"] || "") + "×" + (_0x49d767["lengthMm"] || ""),
          qty: 0x1,
          icon: "stud",
        }),
        {
          key: "opposed-" + _0x2796df + "-" + (_0x49d767["lengthMm"] || ""),
          title: (_0x430cf1 + "对向共轴螺杆连接")["trim"](),
          items: _0x483d88,
        })
      : null;
  }
  if (_0x3e06d6["kind"] === "corner-bracket") {
    let _0x29cfe9 = _0x3e06d6["specification"]?.["code"] || "",
      _0xa032e3 = _0x44f22a["entities"]["find"](
        (_0x4e3e9c) => _0x4e3e9c["id"] === _0x3e06d6["connectorEntityIds"]?.[0x0],
      ),
      _0x14bbc9 = (_0xa032e3 ? _0x44f22a["definitions"][_0xa032e3["componentId"]] : null)?.[
        "cornerBracketSpec"
      ];
    return (
      _0x483d88["push"]({
        name: (_0x430cf1 + "角码本体\x20" + _0x29cfe9)["trim"](),
        spec: _0x14bbc9?.["profileStandard"] || _0x430cf1 + "连接件",
        qty: 0x1,
        icon: "bracket",
      }),
      _0x483d88["push"]({
        name: _0x14bbc9?.["screw"] || "内六角螺丝",
        spec: "角码配套",
        qty: 0x2,
        icon: "screw",
      }),
      _0x483d88["push"]({
        name: _0x14bbc9?.["tNut"] || "T\x20型螺母",
        spec: "入槽固定",
        qty: 0x2,
        icon: "tnut",
      }),
      _0x483d88["push"]({
        name: _0x14bbc9?.["washer"] || "圆形垫片",
        spec: "防松垫片",
        qty: 0x2,
        icon: "washer",
      }),
      {
        key: "corner-" + (_0x29cfe9 || _0x2796df),
        title: (_0x430cf1 + "直角角码连接" + (_0x29cfe9 ? "\x20(" + _0x29cfe9 + ")" : ""))[
          "trim"
        ](),
        items: _0x483d88,
      }
    );
  }
  if (_0x3e06d6["kind"] === "slot-angle") {
    let _0x3f850b = _0x44f22a["entities"]["find"](
        (_0x30667f) => _0x30667f["id"] === _0x3e06d6["connectorEntityIds"]?.[0x0],
      ),
      _0x5d477c = _0x3f850b
        ? _0x44f22a["definitions"][_0x3f850b["componentId"]]?.["slotPlateSpec"]
        : null,
      _0x5a47e3 = _0x5d477c?.["series"] ? _0x5d477c["series"] + "系列" : _0x430cf1;
    return (
      _0x483d88["push"]({
        name: (_0x5a47e3 + "内置角槽")["trim"](),
        spec: _0x5a47e3 + "连接件本体",
        qty: 0x1,
        icon: "slot-angle",
      }),
      _0x483d88["push"]({
        name: (_0x5d477c?.["screw"] || "M6") + "\x20内六角顶丝",
        spec: "紧定螺钉",
        qty: 0x2,
        icon: "grub",
      }),
      {
        key: "slot-angle-" + (_0x5d477c?.["series"] || _0x2796df),
        title: (_0x5a47e3 + "内置角槽连接")["trim"](),
        items: _0x483d88,
      }
    );
  }
  if (_0x3e06d6["kind"] === "flat-plate") {
    let _0x98007a = _0x44f22a["entities"]["find"](
        (_0x2d91bc) => _0x2d91bc["id"] === _0x3e06d6["connectorEntityIds"]?.[0x0],
      ),
      _0x579799 = _0x98007a
        ? _0x44f22a["definitions"][_0x98007a["componentId"]]?.["slotPlateSpec"]
        : null,
      _0x5347c7 = _0x579799?.["series"] ? _0x579799["series"] + "系列" : _0x430cf1,
      _0x352821 = _0x579799?.["shape"] || "L",
      _0x3259ad = _0x579799?.["count"] || 0x4;
    return (
      _0x483d88["push"]({
        name: (_0x5347c7 + "\x20" + _0x352821 + "\x20型外置连接板")["trim"](),
        spec: _0x5347c7 + "平板连接件",
        qty: 0x1,
        icon: "plate",
      }),
      _0x483d88["push"]({
        name: (_0x579799?.["screw"] || "M6") + "\x20圆头螺丝",
        spec: "连接板配套",
        qty: _0x3259ad,
        icon: "screw",
      }),
      _0x483d88["push"]({
        name: "" + (_0x579799?.["nut"] || "T\x20型螺母"),
        spec: "入槽螺母",
        qty: _0x3259ad,
        icon: "tnut",
      }),
      {
        key: "flat-plate-" + (_0x579799?.["series"] || _0x2796df) + "-" + _0x352821,
        title: (_0x5347c7 + "\x20" + _0x352821 + "\x20型外置连接板")["trim"](),
        items: _0x483d88,
      }
    );
  }
  if (_0x3e06d6["kind"] === "slider")
    return (
      _0x483d88["push"]({
        name: (_0x430cf1 + "内六角滑块组件")["trim"](),
        spec: "隐形内置连接",
        qty: 0x1,
        icon: "clip",
      }),
      { key: "slider-" + _0x2796df, title: (_0x430cf1 + "滑块连接")["trim"](), items: _0x483d88 }
    );
  if (_0x3e06d6["kind"] === "three-way-joint")
    return (
      _0x483d88["push"]({
        name: (_0x430cf1 + "三维角接头")["trim"](),
        spec: "三向转角件",
        qty: 0x1,
        icon: "cube",
      }),
      {
        key: "three-way-" + _0x2796df,
        title: (_0x430cf1 + "三维角接头")["trim"](),
        items: _0x483d88,
      }
    );
  if (_0x3e06d6["kind"] === "end-cap") {
    let _0x1b1117 = _0x3e06d6["specification"],
      _0x1a69eb =
        _0x1b1117?.["material"] === "acrylic"
          ? "亚克力"
          : _0x1b1117?.["material"] === "aluminum"
            ? "铝合金"
            : "塑料";
    return (
      _0x483d88["push"]({
        name: ((_0x1b1117?.["series"] || "") + "\x20" + _0x1a69eb + "端盖")["trim"](),
        spec: _0x1b1117?.["material"] === "plastic" ? "免攻丝直插" : "端面封口",
        qty: 0x1,
        icon: "cap",
      }),
      _0x1b1117?.["fastener"] &&
        _0x483d88["push"]({
          name: "倒边内六角螺丝",
          spec: _0x1b1117["fastener"],
          qty: _0x3e06d6["holes"]?.["length"] || 0x1,
          icon: "screw",
        }),
      {
        key: "end-cap-" + (_0x1b1117?.["material"] || "") + "-" + (_0x1b1117?.["series"] || ""),
        title: ((_0x1b1117?.["series"] || "") + "\x20" + _0x1a69eb + "端盖安装")["trim"](),
        items: _0x483d88,
      }
    );
  }
  if (_0x3e06d6["kind"] === "floor-mount") {
    let _0x21518c =
      _0x44f22a["entities"]["find"](
        (_0x4edaed) => _0x4edaed["id"] === _0x3e06d6["connectorEntityIds"]?.[0x0],
      )?.["name"] ||
      _0x5c7156?.["name"] ||
      "地脚\x20/\x20脚轮";
    return (
      _0x483d88["push"]({ name: _0x21518c, spec: "底部承重安装", qty: 0x1, icon: "foot" }),
      {
        key: "floor-" + _0x21518c,
        title: "底部地脚\x20/\x20脚轮安装（" + _0x21518c + "）",
        items: _0x483d88,
      }
    );
  }
  return null;
}
function an(_0x4fb1b8, _0x7aab3b) {
  let _0x572f30 = [],
    _0x1e8d68 = [],
    _0x1e0845 = 0x1,
    _0x10646e = 0x1,
    _0x19a4f4 = 0x1,
    _0x5e22ca = 0x1;
  for (let _0x2859be of _0x4fb1b8["entities"] || []) {
    if (_0x2859be["hidden"]) continue;
    let _0x6dcbca = _0x4fb1b8["definitions"]?.[_0x2859be["componentId"]];
    if (
      _0x2859be["type"] === "component" &&
      _0x6dcbca?.["kind"] === "profile" &&
      Number["isFinite"](_0x2859be["length"]) &&
      _0x2859be["length"] > 0x0
    ) {
      let _0x2aaf01 = new _0x23cee8["Quaternion"](
          ...(_0x2859be["quaternion"] || [0x0, 0x0, 0x0, 0x1]),
        ),
        _0x4ecc26 = new _0x23cee8["Vector3"](...(_0x2859be["position"] || [0x0, 0x0, 0x0])),
        _0x30dc62 = _0x6dcbca["bounds"] ||
          _0x6dcbca["meshData"]?.["bounds"] || { min: [-0xf, -0xf, 0x0], max: [0xf, 0xf, 0x1] },
        _0x299082 = (_0x30dc62["min"][0x0] + _0x30dc62["max"][0x0]) / 0x2,
        _0x4df940 = (_0x30dc62["min"][0x1] + _0x30dc62["max"][0x1]) / 0x2,
        _0x215cab = new _0x23cee8["Vector3"](_0x299082, _0x4df940, 0x0)
          ["applyQuaternion"](_0x2aaf01)
          ["add"](_0x4ecc26),
        _0x35c62d = new _0x23cee8["Vector3"](_0x299082, _0x4df940, _0x2859be["length"])
          ["applyQuaternion"](_0x2aaf01)
          ["add"](_0x4ecc26),
        _0x41fa50 = Math["round"](_0x2859be["length"] * 0xa) / 0xa,
        _0x5815c2 = ke(_0x6dcbca),
        _0x1ecb14 = _0x2859be["partNumber"] || "P" + String(_0x1e0845)["padStart"](0x3, "0");
      (_0x1e0845++,
        _0x572f30["push"]({
          id: _0x2859be["id"],
          code: _0x1ecb14,
          spec: _0x5815c2,
          lengthMm: _0x41fa50,
          a: [
            Number(_0x215cab["x"]["toFixed"](0x1)),
            Number(_0x215cab["y"]["toFixed"](0x1)),
            Number(_0x215cab["z"]["toFixed"](0x1)),
          ],
          b: [
            Number(_0x35c62d["x"]["toFixed"](0x1)),
            Number(_0x35c62d["y"]["toFixed"](0x1)),
            Number(_0x35c62d["z"]["toFixed"](0x1)),
          ],
        }));
    } else {
      if (
        _0x2859be["type"] === "panel" ||
        _0x2859be["type"] === "face" ||
        (_0x2859be["type"] === "component" &&
          (_0x6dcbca?.["drawerSpec"] || _0x6dcbca?.["doorSpec"]))
      ) {
        let _0x1e46d1 = new _0x23cee8["Quaternion"](
            ...(_0x2859be["quaternion"] || [0x0, 0x0, 0x0, 0x1]),
          ),
          _0x16db28 = new _0x23cee8["Vector3"](...(_0x2859be["position"] || [0x0, 0x0, 0x0])),
          _0x19e181,
          _0x338898;
        if (_0x2859be["type"] === "panel" && _0x2859be["size"]?.["length"] === 0x3)
          ((_0x19e181 = [0x0, 0x0, 0x0]), (_0x338898 = _0x2859be["size"]));
        else {
          if (_0x2859be["type"] === "face" && _0x2859be["polygon"]?.["length"]) {
            let _0x471d6b = _0x2859be["polygon"]["map"]((_0x5a1cfd) => _0x5a1cfd[0x0]),
              _0x3a6f8d = _0x2859be["polygon"]["map"]((_0x3d417c) => _0x3d417c[0x1]);
            ((_0x19e181 = [
              Math["min"](..._0x471d6b),
              Math["min"](..._0x3a6f8d),
              Math["min"](0x0, _0x2859be["depth"] || 0x0),
            ]),
              (_0x338898 = [
                Math["max"](..._0x471d6b),
                Math["max"](..._0x3a6f8d),
                Math["max"](0x0, _0x2859be["depth"] || 0x0),
              ]));
          } else {
            if (_0x6dcbca?.["bounds"])
              ((_0x19e181 = _0x6dcbca["bounds"]["min"]), (_0x338898 = _0x6dcbca["bounds"]["max"]));
            else continue;
          }
        }
        let _0x5bd19c = _0x338898[0x0] - _0x19e181[0x0],
          _0x4534b6 = _0x338898[0x1] - _0x19e181[0x1],
          _0x3038df = _0x338898[0x2] - _0x19e181[0x2],
          _0x9b23b7 =
            _0x5bd19c <= _0x4534b6 && _0x5bd19c <= _0x3038df
              ? 0x0
              : _0x4534b6 <= _0x5bd19c && _0x4534b6 <= _0x3038df
                ? 0x1
                : 0x2,
          _0x560a82 = (_0x19e181[_0x9b23b7] + _0x338898[_0x9b23b7]) / 0x2,
          _0x180c9d = (
            _0x9b23b7 === 0x2
              ? [
                  [_0x19e181[0x0], _0x19e181[0x1], _0x560a82],
                  [_0x338898[0x0], _0x19e181[0x1], _0x560a82],
                  [_0x338898[0x0], _0x338898[0x1], _0x560a82],
                  [_0x19e181[0x0], _0x338898[0x1], _0x560a82],
                ]
              : _0x9b23b7 === 0x1
                ? [
                    [_0x19e181[0x0], _0x560a82, _0x19e181[0x2]],
                    [_0x338898[0x0], _0x560a82, _0x19e181[0x2]],
                    [_0x338898[0x0], _0x560a82, _0x338898[0x2]],
                    [_0x19e181[0x0], _0x560a82, _0x338898[0x2]],
                  ]
                : [
                    [_0x560a82, _0x19e181[0x1], _0x19e181[0x2]],
                    [_0x560a82, _0x338898[0x1], _0x19e181[0x2]],
                    [_0x560a82, _0x338898[0x1], _0x338898[0x2]],
                    [_0x560a82, _0x19e181[0x1], _0x338898[0x2]],
                  ]
          )["map"]((_0x1730a3) => {
            let _0x3da427 = new _0x23cee8["Vector3"](..._0x1730a3)
              ["applyQuaternion"](_0x1e46d1)
              ["add"](_0x16db28);
            return [
              Number(_0x3da427["x"]["toFixed"](0x1)),
              Number(_0x3da427["y"]["toFixed"](0x1)),
              Number(_0x3da427["z"]["toFixed"](0x1)),
            ];
          }),
          _0x456c38 = !!_0x6dcbca?.["drawerSpec"] || /抽屉/["test"](_0x2859be["name"] || ""),
          _0x561354 = !!_0x6dcbca?.["doorSpec"] || /柜门|门板/["test"](_0x2859be["name"] || ""),
          _0x290a58 = _0x456c38 ? "drawer" : _0x561354 ? "door" : "board",
          _0x280d70 = _0x456c38
            ? "DR" + _0x5e22ca++
            : _0x561354
              ? "D" + _0x19a4f4++
              : "B" + _0x10646e++,
          _0x2a8bd0 = [_0x5bd19c, _0x4534b6, _0x3038df]["sort"](
            (_0x255f0f, _0x4a663f) => _0x4a663f - _0x255f0f,
          );
        _0x1e8d68["push"]({
          id: _0x2859be["id"],
          code: _0x280d70,
          kind: _0x290a58,
          name: _0x2859be["name"] || (_0x456c38 ? "抽屉" : _0x561354 ? "柜门" : "层板"),
          sizeLabel:
            Math["round"](_0x2a8bd0[0x0]) +
            "×" +
            Math["round"](_0x2a8bd0[0x1]) +
            "×" +
            Math["round"](_0x2a8bd0[0x2]),
          corners: _0x180c9d,
        });
      }
    }
  }
  let _0x17c282 = new Map();
  for (let _0x5564ea of _0x572f30) {
    let _0x374447 = _0x5564ea["spec"] + "|" + _0x5564ea["lengthMm"],
      _0x58482b = _0x17c282["get"](_0x374447);
    (_0x58482b ||
      ((_0x58482b = {
        key: _0x374447,
        spec: _0x5564ea["spec"],
        lengthMm: _0x5564ea["lengthMm"],
        codes: [],
        memberIndices: [],
      }),
      _0x17c282["set"](_0x374447, _0x58482b)),
      _0x58482b["codes"]["push"](_0x5564ea["code"]),
      _0x58482b["memberIndices"]["push"](_0x572f30["indexOf"](_0x5564ea)));
  }
  let _0xa522d6 = [..._0x17c282["values"]()]
      ["sort"](
        (_0x4ae8f2, _0x10272f) =>
          _0x10272f["lengthMm"] - _0x4ae8f2["lengthMm"] ||
          _0x10272f["codes"]["length"] - _0x4ae8f2["codes"]["length"] ||
          _0x4ae8f2["spec"]["localeCompare"](_0x10272f["spec"]),
      )
      ["map"]((_0x31a83c, _0x3f3b10) => ({ ..._0x31a83c, color: se[_0x3f3b10 % se["length"]] })),
    _0x5c1dd0 = new Map();
  for (let _0x44eaf9 of _0x4fb1b8["connections"] || []) {
    let _0x1d7ea1 = Me(_0x44eaf9, _0x4fb1b8);
    if (!_0x1d7ea1) continue;
    let _0x1582f3 = _0x5c1dd0["get"](_0x1d7ea1["key"]);
    (_0x1582f3 ||
      ((_0x1582f3 = { title: _0x1d7ea1["title"], count: 0x0, items: _0x1d7ea1["items"] }),
      _0x5c1dd0["set"](_0x1d7ea1["key"], _0x1582f3)),
      _0x1582f3["count"]++);
  }
  let _0x29f0a1 = [..._0x5c1dd0["values"]()]
    ["sort"](
      (_0x236af5, _0x5008ab) =>
        _0x5008ab["count"] - _0x236af5["count"] ||
        _0x236af5["title"]["localeCompare"](_0x5008ab["title"]),
    )
    ["map"]((_0x5dd046, _0x127452) => ({ code: "C" + (_0x127452 + 0x1), ..._0x5dd046 }));
  return {
    project: _0x7aab3b?.["meta"]?.["project"] || _0x4fb1b8["meta"]?.["name"] || "铝型材工程",
    profiles: _0x572f30,
    batches: _0xa522d6,
    boards: _0x1e8d68,
    connections: _0x29f0a1,
  };
}
function Ct(_0x26533b, _0x347ac0, _0x117543, _0x5e1adf = 0x5f, _0x3547a1 = 0x24) {
  let _0x14797a = Math["cos"](Math["PI"] / 0x6),
    _0x29de8a = Math["sin"](Math["PI"] / 0x6),
    _0x38724a = (_0x3bf641) => [
      (_0x3bf641[0x0] - _0x3bf641[0x1]) * _0x14797a,
      (_0x3bf641[0x0] + _0x3bf641[0x1]) * _0x29de8a - _0x3bf641[0x2],
    ],
    _0x23973e = 0x1 / 0x0,
    _0x2642bb = -0x1 / 0x0,
    _0x4bb8e3 = 0x1 / 0x0,
    _0x432b8c = -0x1 / 0x0;
  for (let _0x59bbae of _0x26533b) {
    let [_0x594dfc, _0x30920c] = _0x38724a(_0x59bbae);
    (_0x594dfc < _0x23973e && (_0x23973e = _0x594dfc),
      _0x594dfc > _0x2642bb && (_0x2642bb = _0x594dfc),
      _0x30920c < _0x4bb8e3 && (_0x4bb8e3 = _0x30920c),
      _0x30920c > _0x432b8c && (_0x432b8c = _0x30920c));
  }
  if (!Number["isFinite"](_0x23973e)) return () => [_0x347ac0 / 0x2, _0x117543 / 0x2];
  let _0x353a33 = Math["max"](0x1, _0x2642bb - _0x23973e),
    _0x49b056 = Math["max"](0x1, _0x432b8c - _0x4bb8e3),
    _0x5daf13 = Math["max"](0x28, _0x347ac0 - _0x5e1adf * 0x2),
    _0x5294df = Math["max"](0x28, _0x117543 - _0x3547a1 * 0x2),
    _0x362a67 = Math["min"](_0x5daf13 / _0x353a33, _0x5294df / _0x49b056),
    _0x15a702 = (_0x23973e + _0x2642bb) / 0x2,
    _0x569b40 = (_0x4bb8e3 + _0x432b8c) / 0x2;
  return (_0x52e9ae) => {
    let [_0x55b449, _0x4886ce] = _0x38724a(_0x52e9ae);
    return [
      _0x347ac0 / 0x2 + (_0x55b449 - _0x15a702) * _0x362a67,
      _0x117543 / 0x2 + (_0x4886ce - _0x569b40) * _0x362a67,
    ];
  };
}
function ae(
  _0x53b1b9,
  _0x4a182a,
  _0x42d74b,
  _0xb463f5 = 0x14,
  _0x2115b0 = 0x14,
  _0xe36743 = 0x2c,
  _0x2c5893 = null,
) {
  let _0xe25d91 = _0x2c5893 ?? _0x4a182a - 0x2c,
    _0x42bd4f = _0x4a182a / 0x2,
    _0x3be2e4 = [],
    _0x333eff = [];
  for (let _0x26563f of _0x53b1b9)
    (_0x26563f["x"] < _0x42bd4f ? _0x3be2e4 : _0x333eff)["push"]({ ..._0x26563f });
  let _0x21daf6 = (_0x5a0d73, _0x2fd409, _0x39b0e9) => {
    if (
      (_0x5a0d73["sort"]((_0x41e613, _0x91018d) => _0x41e613["y"] - _0x91018d["y"]),
      !_0x5a0d73["length"])
    )
      return [];
    let _0x14a8a8 = Math["max"](0x14, _0x42d74b - _0xb463f5 - _0x2115b0),
      _0xe7833f = Math["min"](0x14, _0x14a8a8 / Math["max"](0x1, _0x5a0d73["length"])),
      _0x43f112 = _0xb463f5;
    for (let _0x22357d of _0x5a0d73)
      ((_0x22357d["labelY"] = Math["max"](
        _0x43f112,
        Math["min"](_0x42d74b - _0x2115b0, _0x22357d["y"]),
      )),
        (_0x43f112 = _0x22357d["labelY"] + _0xe7833f));
    if (_0x5a0d73["length"] && _0x5a0d73["at"](-0x1)["labelY"] > _0x42d74b - _0x2115b0) {
      let _0x462b93 = _0x14a8a8 / Math["max"](0x1, _0x5a0d73["length"] - 0x1 || 0x1);
      _0x5a0d73["forEach"](
        (_0x42e46c, _0xdac499) => (_0x42e46c["labelY"] = _0xb463f5 + _0xdac499 * _0x462b93),
      );
    }
    return _0x5a0d73["map"]((_0x119484) => ({ ..._0x119484, labelX: _0x2fd409, side: _0x39b0e9 }));
  };
  return [..._0x21daf6(_0x3be2e4, _0xe36743, "left"), ..._0x21daf6(_0x333eff, _0xe25d91, "right")];
}
function ve(_0x5f48fa) {
  switch (_0x5f48fa) {
    case "screw":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><rect\x20x=\x2215\x22\x20y=\x228\x22\x20width=\x2218\x22\x20height=\x229\x22\x20rx=\x222\x22\x20fill=\x22#94a3b8\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><rect\x20x=\x2220\x22\x20y=\x2217\x22\x20width=\x228\x22\x20height=\x2222\x22\x20rx=\x221.5\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><path\x20d=\x22M20\x2022h8M20\x2027h8M20\x2032h8\x22\x20stroke=\x22#64748b\x22\x20stroke-width=\x221.2\x22/></svg>";
    case "stud":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><rect\x20x=\x2219\x22\x20y=\x228\x22\x20width=\x2210\x22\x20height=\x2232\x22\x20rx=\x222\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><path\x20d=\x22M19\x2014h10M19\x2019h10M19\x2024h10M19\x2029h10M19\x2034h10\x22\x20stroke=\x22#64748b\x22\x20stroke-width=\x221.2\x22/></svg>";
    case "clip":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><path\x20d=\x22M14\x2014h20v20H14z\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><circle\x20cx=\x2224\x22\x20cy=\x2224\x22\x20r=\x225\x22\x20fill=\x22#fff\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.5\x22/><path\x20d=\x22M10\x2018h4M34\x2018h4M10\x2030h4M34\x2030h4\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x222\x22/></svg>";
    case "bracket":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><path\x20d=\x22M12\x2010v26h26v-7H19V10z\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><path\x20d=\x22M19\x2016l13\x2013\x22\x20stroke=\x22#64748b\x22\x20stroke-width=\x221.5\x22/><circle\x20cx=\x2215.5\x22\x20cy=\x2218\x22\x20r=\x222\x22\x20fill=\x22#475569\x22/><circle\x20cx=\x2230\x22\x20cy=\x2232.5\x22\x20r=\x222\x22\x20fill=\x22#475569\x22/></svg>";
    case "slot-angle":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><path\x20d=\x22M14\x2010v24h24v-8H22V10z\x22\x20fill=\x22#94a3b8\x22\x20stroke=\x22#334155\x22\x20stroke-width=\x221.6\x22/><circle\x20cx=\x2218\x22\x20cy=\x2217\x22\x20r=\x222\x22\x20fill=\x22#f8fafc\x22/><circle\x20cx=\x2231\x22\x20cy=\x2230\x22\x20r=\x222\x22\x20fill=\x22#f8fafc\x22/></svg>";
    case "grub":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><rect\x20x=\x2218\x22\x20y=\x2212\x22\x20width=\x2212\x22\x20height=\x2224\x22\x20rx=\x222\x22\x20fill=\x22#94a3b8\x22\x20stroke=\x22#334155\x22\x20stroke-width=\x221.6\x22/><path\x20d=\x22M18\x2018h12M18\x2024h12M18\x2030h12\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.2\x22/></svg>";
    case "tnut":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><path\x20d=\x22M10\x2022h28v10H10zM17\x2016h14v6H17z\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><circle\x20cx=\x2224\x22\x20cy=\x2227\x22\x20r=\x223\x22\x20fill=\x22#fff\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.4\x22/></svg>";
    case "washer":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><ellipse\x20cx=\x2224\x22\x20cy=\x2226\x22\x20rx=\x2214\x22\x20ry=\x228\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><ellipse\x20cx=\x2224\x22\x20cy=\x2226\x22\x20rx=\x226\x22\x20ry=\x223.4\x22\x20fill=\x22#fff\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.4\x22/></svg>";
    case "plate":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><path\x20d=\x22M10\x2010h12v16h16v12H10z\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><circle\x20cx=\x2216\x22\x20cy=\x2216\x22\x20r=\x222\x22\x20fill=\x22#fff\x22/><circle\x20cx=\x2216\x22\x20cy=\x2232\x22\x20r=\x222\x22\x20fill=\x22#fff\x22/><circle\x20cx=\x2232\x22\x20cy=\x2232\x22\x20r=\x222\x22\x20fill=\x22#fff\x22/></svg>";
    case "cube":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><polygon\x20points=\x2224,8\x2038,16\x2038,32\x2024,40\x2010,32\x2010,16\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><path\x20d=\x22M24\x208v16m0\x200l14-8m-14\x208l-14-8\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.3\x22/></svg>";
    case "cap":
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><rect\x20x=\x2212\x22\x20y=\x2214\x22\x20width=\x2224\x22\x20height=\x2220\x22\x20rx=\x223\x22\x20fill=\x22#64748b\x22\x20stroke=\x22#334155\x22\x20stroke-width=\x221.6\x22/><circle\x20cx=\x2224\x22\x20cy=\x2224\x22\x20r=\x223\x22\x20fill=\x22#e2e8f0\x22/></svg>";
    default:
      return "<svg\x20viewBox=\x220\x200\x2048\x2048\x22><rect\x20x=\x2212\x22\x20y=\x2212\x22\x20width=\x2224\x22\x20height=\x2224\x22\x20rx=\x224\x22\x20fill=\x22#cbd5e1\x22\x20stroke=\x22#475569\x22\x20stroke-width=\x221.6\x22/><circle\x20cx=\x2224\x22\x20cy=\x2224\x22\x20r=\x224\x22\x20fill=\x22#475569\x22/></svg>";
  }
}
function le(_0xf92f23) {
  if (!_0xf92f23 || typeof _0xf92f23 != "object") return "";
  let _0x5e3e4b = Array["isArray"](_0xf92f23["profiles"]) ? _0xf92f23["profiles"] : [],
    _0x1f6bb3 = Array["isArray"](_0xf92f23["batches"]) ? _0xf92f23["batches"] : [],
    _0x48a704 = Array["isArray"](_0xf92f23["boards"]) ? _0xf92f23["boards"] : [],
    _0x18ef25 = Array["isArray"](_0xf92f23["connections"]) ? _0xf92f23["connections"] : [];
  if (!_0x5e3e4b["length"] && !_0x48a704["length"] && !_0x18ef25["length"]) return "";
  let _0x2a1b76 = [];
  for (let _0x5a861c of _0x5e3e4b) _0x2a1b76["push"](_0x5a861c["a"], _0x5a861c["b"]);
  for (let _0x3d50a7 of _0x48a704)
    for (let _0x30f142 of _0x3d50a7["corners"] || []) _0x2a1b76["push"](_0x30f142);
  let _0xa2a431 = [];
  if (_0x5e3e4b["length"] && _0x1f6bb3["length"]) {
    let _0x452651 = Ct(_0x2a1b76, 0x2f8, 0x1cc, 0x3c, 0x24),
      _0x220f71 = new Map();
    for (let _0x3c7c89 of _0x1f6bb3)
      for (let _0x1a7c87 of _0x3c7c89["memberIndices"] || [])
        _0x220f71["set"](_0x1a7c87, _0x3c7c89["color"]);
    let _0x3e1f42 = _0x5e3e4b["map"]((_0x211ef3, _0x117b51) => {
        let [_0x4d0e1e, _0x495d9e] = _0x452651(_0x211ef3["a"]),
          [_0x168976, _0x1a78a0] = _0x452651(_0x211ef3["b"]),
          _0x1ba62 = _0x220f71["get"](_0x117b51) || "#0f6b8a";
        return (
          "<line\x20x1=\x22" +
          B(_0x4d0e1e) +
          "\x22\x20y1=\x22" +
          B(_0x495d9e) +
          "\x22\x20x2=\x22" +
          B(_0x168976) +
          "\x22\x20y2=\x22" +
          B(_0x1a78a0) +
          "\x22\x20stroke=\x22" +
          O(_0x1ba62) +
          "\x22\x20stroke-width=\x225.2\x22\x20stroke-linecap=\x22round\x22\x20stroke-opacity=\x220.92\x22/>"
        );
      })["join"](""),
      _0x1b03a8 = _0x1f6bb3["map"](
        (_0x265256) =>
          "\x0a\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-batch-row\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22guide-batch-pill\x22\x20style=\x22border-color:" +
          O(_0x265256["color"]) +
          ";color:" +
          O(_0x265256["color"]) +
          ";background:" +
          O(_0x265256["color"]) +
          "14\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<i\x20style=\x22background:" +
          O(_0x265256["color"]) +
          "\x22></i>" +
          O(B(_0x265256["lengthMm"])) +
          "\x20mm\x20×\x20" +
          _0x265256["codes"]["length"] +
          "\x20根\x0a\x20\x20\x20\x20\x20\x20\x20\x20</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22guide-batch-meta\x22>" +
          O(_0x265256["spec"]) +
          "\x20·\x20本图\x20" +
          _0x265256["codes"]["length"] +
          "\x20根\x20·\x20编号\x20" +
          O(re(_0x265256["codes"])) +
          "</span>\x0a\x20\x20\x20\x20\x20\x20</div>",
      )["join"]("");
    _0xa2a431["push"](
      "\x0a\x20\x20\x20\x20\x20\x20<section\x20class=\x22bom-guide-page\x22\x20id=\x22bom-guide-xray\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<h2>构件\x20X\x20光分色总览图与型材批次索引</h2>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22guide-subtitle\x22>批次按「规格\x20+\x20切长」自动分色，安装时先按颜色与长度归堆，再对照下方分批定位图逐批拼装框架。</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-xray-box\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20viewBox=\x220\x200\x20760\x20460\x22\x20aria-label=\x22构件\x20X\x20光分色总览图\x22>" +
        _0x3e1f42 +
        "</svg>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<h3\x20class=\x22guide-subhead\x22>型材批次索引</h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-batch-index\x22>" +
        _0x1b03a8 +
        "</div>\x0a\x20\x20\x20\x20\x20\x20</section>",
    );
  }
  if (_0x5e3e4b["length"] && _0x1f6bb3["length"]) {
    let _0x420c6e = Math["ceil"](_0x1f6bb3["length"] / 0x4);
    for (let _0x52b320 = 0x0; _0x52b320 < _0x420c6e; _0x52b320++) {
      let _0x311e21 = _0x1f6bb3["slice"](_0x52b320 * 0x4, (_0x52b320 + 0x1) * 0x4)
        ["map"]((_0x57e0a4) => {
          let _0x14a99d = Ct(_0x2a1b76, 0x1f4, 0x140, 0x56, 0x1c),
            _0x20f4bd = new Set(_0x57e0a4["memberIndices"] || []),
            _0x302e36 = [],
            _0x5052d9 = [],
            _0x43fee6 = [];
          _0x5e3e4b["forEach"]((_0x5024d2, _0x1901ed) => {
            let [_0x520c4, _0x2b54af] = _0x14a99d(_0x5024d2["a"]),
              [_0x11e844, _0x5b9c14] = _0x14a99d(_0x5024d2["b"]);
            _0x20f4bd["has"](_0x1901ed)
              ? (_0x5052d9["push"](
                  "<line\x20x1=\x22" +
                    B(_0x520c4) +
                    "\x22\x20y1=\x22" +
                    B(_0x2b54af) +
                    "\x22\x20x2=\x22" +
                    B(_0x11e844) +
                    "\x22\x20y2=\x22" +
                    B(_0x5b9c14) +
                    "\x22\x20stroke=\x22" +
                    O(_0x57e0a4["color"]) +
                    "\x22\x20stroke-width=\x224.8\x22\x20stroke-linecap=\x22round\x22/>",
                ),
                _0x43fee6["push"]({
                  code: _0x5024d2["code"],
                  x: (_0x520c4 + _0x11e844) / 0x2,
                  y: (_0x2b54af + _0x5b9c14) / 0x2,
                }))
              : _0x302e36["push"](
                  "<line\x20x1=\x22" +
                    B(_0x520c4) +
                    "\x22\x20y1=\x22" +
                    B(_0x2b54af) +
                    "\x22\x20x2=\x22" +
                    B(_0x11e844) +
                    "\x22\x20y2=\x22" +
                    B(_0x5b9c14) +
                    "\x22\x20stroke=\x22#cbd5e1\x22\x20stroke-width=\x221.6\x22\x20stroke-linecap=\x22round\x22/>",
                );
          });
          let _0x576269 = ae(_0x43fee6["slice"](0x0, 0x10), 0x1f4, 0x140, 0x16, 0x16, 0x2a, 0x1ca)
            ["map"]((_0x336428) => {
              let _0x136a06 = _0x336428["side"] === "left" ? "end" : "start",
                _0x7eb46c =
                  _0x336428["side"] === "left"
                    ? _0x336428["labelX"] - 0x4
                    : _0x336428["labelX"] + 0x4;
              return (
                "<line\x20x1=\x22" +
                B(_0x336428["x"]) +
                "\x22\x20y1=\x22" +
                B(_0x336428["y"]) +
                "\x22\x20x2=\x22" +
                B(_0x336428["labelX"]) +
                "\x22\x20y2=\x22" +
                B(_0x336428["labelY"]) +
                "\x22\x20stroke=\x22" +
                O(_0x57e0a4["color"]) +
                "\x22\x20stroke-width=\x220.9\x22\x20stroke-opacity=\x220.72\x22/><circle\x20cx=\x22" +
                B(_0x336428["x"]) +
                "\x22\x20cy=\x22" +
                B(_0x336428["y"]) +
                "\x22\x20r=\x222.6\x22\x20fill=\x22" +
                O(_0x57e0a4["color"]) +
                "\x22/><text\x20x=\x22" +
                B(_0x7eb46c) +
                "\x22\x20y=\x22" +
                B(_0x336428["labelY"]) +
                "\x22\x20dy=\x22.34em\x22\x20text-anchor=\x22" +
                _0x136a06 +
                "\x22\x20fill=\x22" +
                O(_0x57e0a4["color"]) +
                "\x22\x20font-size=\x2211\x22\x20font-weight=\x22700\x22>" +
                O(_0x336428["code"]) +
                "</text>"
              );
            })
            ["join"]("");
          return (
            "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<article\x20class=\x22guide-batch-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-batch-card-head\x22\x20style=\x22border-left-color:" +
            O(_0x57e0a4["color"]) +
            "\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<strong\x20style=\x22color:" +
            O(_0x57e0a4["color"]) +
            "\x22><i\x20style=\x22background:" +
            O(_0x57e0a4["color"]) +
            "\x22></i>" +
            O(B(_0x57e0a4["lengthMm"])) +
            "\x20mm\x20×\x20" +
            _0x57e0a4["codes"]["length"] +
            "\x20根</strong>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span>" +
            O(_0x57e0a4["spec"]) +
            "\x20·\x20本图\x20" +
            _0x57e0a4["codes"]["length"] +
            "\x20根\x20·\x20编号\x20" +
            O(re(_0x57e0a4["codes"])) +
            "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20viewBox=\x220\x200\x20500\x20320\x22\x20aria-label=\x22" +
            O(_0x57e0a4["spec"]) +
            "\x20" +
            O(B(_0x57e0a4["lengthMm"])) +
            "\x20mm\x20定位图\x22>" +
            _0x302e36["join"]("") +
            _0x5052d9["join"]("") +
            _0x576269 +
            "</svg>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</article>"
          );
        })
        ["join"]("");
      _0xa2a431["push"](
        "\x0a\x20\x20\x20\x20\x20\x20\x20\x20<section\x20class=\x22bom-guide-page\x22" +
          (_0x52b320 === 0x0 ? "\x20id=\x22bom-guide-batches\x22" : "") +
          ">\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h2>型材分批\x20X\x20光高亮定位图（" +
          (_0x52b320 + 0x1) +
          "/" +
          _0x420c6e +
          "）</h2>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22guide-subtitle\x22>X\x20光透视模式下按同规格同长度分批高亮，一眼看清每批型材的根数与安装位置。</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-batch-grid\x22>" +
          _0x311e21 +
          "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</section>",
      );
    }
  }
  if (_0x48a704["length"]) {
    let _0x40ffbf = Ct(_0x2a1b76, 0x348, 0x1e0, 0x87, 0x22),
      _0x388f05 = _0x5e3e4b["map"]((_0x47b0fb) => {
        let [_0x242acd, _0x50dcdb] = _0x40ffbf(_0x47b0fb["a"]),
          [_0x97e1a1, _0x23313e] = _0x40ffbf(_0x47b0fb["b"]);
        return (
          "<line\x20x1=\x22" +
          B(_0x242acd) +
          "\x22\x20y1=\x22" +
          B(_0x50dcdb) +
          "\x22\x20x2=\x22" +
          B(_0x97e1a1) +
          "\x22\x20y2=\x22" +
          B(_0x23313e) +
          "\x22\x20stroke=\x22#94a3b8\x22\x20stroke-width=\x222.2\x22\x20stroke-linecap=\x22round\x22/>"
        );
      })["join"](""),
      _0x2bba75 = { board: "#d97742", door: "#c26735", drawer: "#64748b" },
      _0x40c199 = [],
      _0x8c55d6 = _0x48a704["map"]((_0x2bd40e) => {
        let _0x32efa4 = (_0x2bd40e["corners"] || [])["map"]((_0x464fd4) => _0x40ffbf(_0x464fd4));
        if (_0x32efa4["length"] < 0x3) return "";
        let _0x35aace =
            _0x32efa4["reduce"]((_0x2df51b, _0xbe8e4b) => _0x2df51b + _0xbe8e4b[0x0], 0x0) /
            _0x32efa4["length"],
          _0x1dbdcf =
            _0x32efa4["reduce"]((_0x124516, _0x5457a5) => _0x124516 + _0x5457a5[0x1], 0x0) /
            _0x32efa4["length"];
        _0x40c199["push"]({
          code: _0x2bd40e["code"],
          sub: _0x2bd40e["sizeLabel"],
          x: _0x35aace,
          y: _0x1dbdcf,
          kind: _0x2bd40e["kind"],
        });
        let _0x33b3a4 = _0x2bba75[_0x2bd40e["kind"]] || "#d97742";
        return (
          "<polygon\x20points=\x22" +
          _0x32efa4["map"]((_0x2bacec) => B(_0x2bacec[0x0]) + "," + B(_0x2bacec[0x1]))["join"](
            "\x20",
          ) +
          "\x22\x20fill=\x22" +
          _0x33b3a4 +
          "\x22\x20fill-opacity=\x220.56\x22\x20stroke=\x22#7c2d12\x22\x20stroke-width=\x221.15\x22/>"
        );
      })["join"](""),
      _0x5f12b1 = ae(_0x40c199, 0x348, 0x1e0, 0x18, 0x18, 0x6c, 0x2dc)
        ["map"]((_0x4722a2) => {
          let _0x594a08 = _0x4722a2["side"] === "left" ? "end" : "start",
            _0x4b84c1 =
              _0x4722a2["side"] === "left" ? _0x4722a2["labelX"] - 0x6 : _0x4722a2["labelX"] + 0x6;
          return (
            "<line\x20x1=\x22" +
            B(_0x4722a2["x"]) +
            "\x22\x20y1=\x22" +
            B(_0x4722a2["y"]) +
            "\x22\x20x2=\x22" +
            B(_0x4722a2["labelX"]) +
            "\x22\x20y2=\x22" +
            B(_0x4722a2["labelY"]) +
            "\x22\x20stroke=\x22#64748b\x22\x20stroke-width=\x220.95\x22\x20stroke-dasharray=\x222\x202\x22/><circle\x20cx=\x22" +
            B(_0x4722a2["x"]) +
            "\x22\x20cy=\x22" +
            B(_0x4722a2["y"]) +
            "\x22\x20r=\x222.8\x22\x20fill=\x22#1f3864\x22/><text\x20x=\x22" +
            B(_0x4b84c1) +
            "\x22\x20y=\x22" +
            B(_0x4722a2["labelY"]) +
            "\x22\x20dy=\x22.34em\x22\x20text-anchor=\x22" +
            _0x594a08 +
            "\x22\x20fill=\x22#1f3864\x22\x20font-size=\x2211.5\x22\x20font-weight=\x22700\x22>" +
            O(_0x4722a2["code"]) +
            "\x20<tspan\x20fill=\x22#64748b\x22\x20font-weight=\x22400\x22\x20font-size=\x2210\x22>" +
            O(_0x4722a2["sub"]) +
            "</tspan></text>"
          );
        })
        ["join"]("");
    _0xa2a431["push"](
      "\x0a\x20\x20\x20\x20\x20\x20<section\x20class=\x22bom-guide-page\x22\x20id=\x22bom-guide-boards\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<h2>板材编号定位总览图</h2>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22guide-subtitle\x22>图例说明：B\x20为层板/背板/侧板，D\x20为柜门板，DR\x20为抽屉组件；按左右引线核对每块板的安装位置与尺寸。</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-xray-box\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<svg\x20viewBox=\x220\x200\x20840\x20480\x22\x20aria-label=\x22板材编号定位总览图\x22>" +
        _0x8c55d6 +
        _0x388f05 +
        _0x5f12b1 +
        "</svg>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20</section>",
    );
  }
  if (_0x18ef25["length"]) {
    let _0x12224d = _0x18ef25["map"]((_0x18cb1c) => {
      let _0x1e3049 = _0x18cb1c["items"]
        ["map"](
          (_0x286a5a, _0x5d1c62) =>
            "\x0a\x20\x20\x20\x20\x20\x20\x20\x20" +
            (_0x5d1c62 > 0x0 ? "<span\x20class=\x22guide-conn-plus\x22>+</span>" : "") +
            "\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-conn-part\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-conn-icon\x22>" +
            ve(_0x286a5a["icon"]) +
            "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<strong>" +
            O(_0x286a5a["name"]) +
            "\x20<b>×" +
            O(_0x286a5a["qty"]) +
            "</b></strong>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span>" +
            O(_0x286a5a["spec"] || "") +
            "</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</div>",
        )
        ["join"]("");
      return (
        "\x0a\x20\x20\x20\x20\x20\x20\x20\x20<article\x20class=\x22guide-conn-card\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-conn-head\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<h3>" +
        O(_0x18cb1c["code"]) +
        "\x20·\x20" +
        O(_0x18cb1c["title"]) +
        "</h3>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22guide-conn-total\x22>共\x20" +
        _0x18cb1c["count"] +
        "\x20处</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-conn-sub\x22>每处需要</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-conn-body\x22>" +
        _0x1e3049 +
        "</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20</article>"
      );
    })["join"]("");
    _0xa2a431["push"](
      "\x0a\x20\x20\x20\x20\x20\x20<section\x20class=\x22bom-guide-page\x22\x20id=\x22bom-guide-connections\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<h2>每处连接怎么配</h2>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<p\x20class=\x22guide-subtitle\x22>图示用于快速辨认，采购规格以物料清单为准；每张卡片展示单处连接标准配套与本工程总处数。</p>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22guide-conn-list\x22>" +
        _0x12224d +
        "</div>\x0a\x20\x20\x20\x20\x20\x20</section>",
    );
  }
  return _0xa2a431["join"]("");
}
var ce =
    "\x0a.bom-guide-page{box-sizing:border-box;max-width:1180px;margin:20px\x20auto;padding:28px\x2032px;background:#fff;color:#0F172A;font:13px/1.55\x20\x22Microsoft\x20YaHei\x20UI\x22,\x22Microsoft\x20YaHei\x22,\x22Segoe\x20UI\x22,sans-serif;border:1px\x20solid\x20#E2E8F0;border-radius:10px;box-shadow:0\x204px\x2020px\x20rgba(15,23,42,.05)}\x0a.bom-guide-page\x20h2{margin:0\x200\x206px;padding:2px\x200\x202px\x2010px;color:#0F172A;font-size:17px;font-weight:700;border-left:3.5px\x20solid\x20#2563EB;border-bottom:0}\x0a.guide-subtitle{margin:0\x200\x2014px;color:#64748B;font-size:12px}\x0a.guide-subhead{margin:18px\x200\x2010px;color:#0F172A;font-size:14.5px;font-weight:700}\x0a.guide-xray-box{border:1px\x20solid\x20#E2E8F0;background:#FAFBFD;border-radius:6px;padding:10px}\x0a.guide-xray-box\x20svg{display:block;width:100%;height:auto;max-height:520px;margin:0\x20auto}\x0a.guide-batch-index{display:grid;gap:7px}\x0a.guide-batch-row{display:flex;align-items:center;gap:12px;padding:6px\x2010px;border:1px\x20solid\x20#E2E8F0;border-radius:6px;background:#F8FAFC}\x0a.guide-batch-pill{display:inline-flex;align-items:center;gap:6px;padding:2px\x2010px;border:1.4px\x20solid;border-radius:999px;font-weight:700;font-size:12px;white-space:nowrap}\x0a.guide-batch-pill\x20i,.guide-batch-card-head\x20i{display:inline-block;width:8px;height:8px;border-radius:50%}\x0a.guide-batch-meta{color:#334155;font-size:12.5px}\x0a.guide-batch-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\x0a.guide-batch-card{border:1px\x20solid\x20#D8DDE5;border-radius:6px;background:#FAFBFD;overflow:hidden;break-inside:avoid}\x0a.guide-batch-card-head{padding:8px\x2011px;border-left:4px\x20solid\x20#0f6b8a;border-bottom:1px\x20solid\x20#E2E8F0;background:#fff}\x0a.guide-batch-card-head\x20strong{display:flex;align-items:center;gap:6px;font-size:13.5px}\x0a.guide-batch-card-head\x20span{display:block;margin-top:2px;color:#64748b;font-size:11.5px}\x0a.guide-batch-card\x20svg{display:block;width:100%;height:auto}\x0a.guide-conn-list{display:grid;gap:12px}\x0a.guide-conn-card{border:1px\x20solid\x20#D8DDE5;border-radius:8px;background:#FAFBFD;padding:14px\x2016px;break-inside:avoid}\x0a.guide-conn-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px}\x0a.guide-conn-head\x20h3{margin:0;color:#1F3864;font-size:15px}\x0a.guide-conn-total{color:#1F3864;font-weight:700;font-size:13px;background:#E8F0FB;padding:2px\x2010px;border-radius:999px}\x0a.guide-conn-sub{color:#64748b;font-size:11.5px;margin-bottom:10px}\x0a.guide-conn-body{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:14px;padding:6px\x200}\x0a.guide-conn-part{display:flex;flex-direction:column;align-items:center;min-width:130px;text-align:center}\x0a.guide-conn-icon{width:46px;height:46px;margin-bottom:4px}\x0a.guide-conn-icon\x20svg{width:100%;height:100%;display:block}\x0a.guide-conn-part\x20strong{font-size:12.5px;color:#1e293b}\x0a.guide-conn-part\x20strong\x20b{color:#0f6b8a}\x0a.guide-conn-part\x20span{font-size:11px;color:#64748b;margin-top:2px}\x0a.guide-conn-plus{font-size:18px;font-weight:700;color:#94a3b8}\x0a@media(max-width:760px){.bom-guide-page{padding:12px}.guide-batch-grid{grid-template-columns:1fr}.guide-batch-row{flex-direction:column;align-items:flex-start}}\x0a@media\x20print{.bom-guide-page{break-before:page;margin:0;padding:0;border:0;max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}.guide-batch-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}\x0a",
  z = (_0x385159) =>
    String(_0x385159 ?? "")
      ["replaceAll"]("&", "&amp;")
      ["replaceAll"]("<", "&lt;")
      ["replaceAll"](">", "&gt;")
      ["replaceAll"]("\x22", "&quot;")
      ["replaceAll"]("\x27", "&#39;"),
  Ae = ["位置", "零件号", "名称\x20/\x20规格", "相关零件", "单位", "数量", "加工信息", "备注"],
  Se = (_0x365d67) => {
    let _0x5dc28f = Mt(_0x365d67),
      _0x215c8b =
        vt(_0x365d67) ||
        _0x365d67["kind"]?.["startsWith"]("shaft-guard-") ||
        [
          "drawer-threeway-kit",
          "cube-connector-kit",
          "drawer-shelf-support-kit",
          "shelf-support-kit",
        ]["includes"](_0x365d67["kind"])
          ? _0x5dc28f["shortName"] + "｜" + _0x5dc28f["spec"]
          : _0x365d67["name"];
    return [
      _0x365d67["position"],
      _0x365d67["code"],
      _0x215c8b + "\x0a材质\x20/\x20颜色：" + _0x365d67["material"],
      _0x365d67["relatedParts"],
      _0x365d67["unit"],
      _0x365d67["quantity"],
      dt(_0x365d67),
      _0x365d67["remark"] || "",
    ];
  },
  H = (_0x12e288) =>
    Number["isFinite"](_0x12e288) ? String(Number(_0x12e288["toFixed"](0x3))) : "—";
function me(_0x1d7b9d) {
  let _0x2b1178 = _0x1d7b9d["sections"]["find"]((_0x4a8cfd) => _0x4a8cfd["key"] === "accessories"),
    _0x1af6d6 = _0x1d7b9d["sections"]["find"]((_0x554ba9) => _0x554ba9["key"] === "boards"),
    _0x2334c3 =
      _0x2b1178?.["rows"]["filter"]((_0x29c706) =>
        _0x29c706["kind"]?.["startsWith"]("shaft-guard-"),
      ) || [],
    _0x1fd03d =
      _0x1af6d6?.["rows"]["filter"](
        (_0x55661b) =>
          _0x55661b["selfDrawn"] ||
          _0x55661b["material"] === "材质待核实" ||
          _0x55661b["material"] === "",
      ) || [];
  if (!_0x2334c3["length"] && !_0x1fd03d["length"]) return _0x1d7b9d["sections"];
  let _0x3324c6 = new Set(_0x2334c3),
    _0x284141 = new Set(_0x1fd03d),
    _0x4721a8 = (_0x44c92b, _0x3ad263) => ({
      ..._0x44c92b,
      rows: _0x3ad263,
      subtotal: _0x3ad263["reduce"](
        (_0x2a35d4, _0x5b1451) => _0x2a35d4 + _0x5b1451["quantity"],
        0x0,
      ),
    }),
    _0x1904b8 = _0x1d7b9d["sections"]["map"]((_0x4c0bd5) =>
      _0x4c0bd5 === _0x2b1178 && _0x2334c3["length"]
        ? _0x4721a8(
            _0x4c0bd5,
            _0x4c0bd5["rows"]["filter"]((_0x510eb4) => !_0x3324c6["has"](_0x510eb4)),
          )
        : _0x4c0bd5 === _0x1af6d6 && _0x1fd03d["length"]
          ? _0x4721a8(
              _0x4c0bd5,
              _0x4c0bd5["rows"]["filter"]((_0x24ca38) => !_0x284141["has"](_0x24ca38)),
            )
          : _0x4c0bd5,
    );
  return (
    _0x1fd03d["length"] &&
      _0x1904b8["push"](
        _0x4721a8(
          { key: "unverified-boards", title: "自建参考块体\x20/\x20未核实材质" },
          _0x1fd03d,
        ),
      ),
    _0x2334c3["length"] &&
      _0x1904b8["push"](_0x4721a8({ key: "shaft-guard", title: "轴系采购清单" }, _0x2334c3)),
    _0x1904b8
  );
}
function Ee(_0x2b2f7a) {
  if (_0x2b2f7a["section"] === "boards") {
    let _0x1eb604 = _0x2b2f7a["boardSizeMm"],
      _0xecc506 =
        Array["isArray"](_0x1eb604) &&
        _0x1eb604["length"] >= 0x3 &&
        _0x1eb604["every"]((_0x2c8dfe) => Number["isFinite"](_0x2c8dfe) && _0x2c8dfe > 0x0);
    return {
      wall: _0xecc506 ? H(_0x1eb604[0x2]) : "待确认",
      color: _0xecc506 ? H(_0x1eb604[0x0]) + "\x20×\x20" + H(_0x1eb604[0x1]) : "待确认",
      dimension:
        Number["isFinite"](_0x2b2f7a["areaMm2"]) && _0x2b2f7a["areaMm2"] > 0x0
          ? H(_0x2b2f7a["areaMm2"] / 0xf4240)
          : "待确认",
    };
  }
  let _0x5f323b = {
    "board-fastener-kit": "固定板材用",
    "shelf-support-kit": "固定板材用",
    "drawer-shelf-support-kit": "固定板材用",
    "slot-strip": "固定板材用",
    "corner-bracket-kit": "连接铝型材用",
    "slot-plate-kit": "连接铝型材用",
    "cube-connector-kit": "连接铝型材用",
    "drawer-threeway-kit": "连接铝型材用",
    "slider-kit": "连接铝型材用",
    "spring-clip-kit": "连接铝型材用",
    "drawer-front-mount": "固定抽面用",
    "drawer-slide": "抽屉导向用",
    "drawer-slide-pair": "抽屉导向用",
    "drawer-rail-screw": "固定滑轨用",
    "drawer-rail-t-nut": "固定滑轨用",
    "rail-screw": "固定滑轨用",
    "rail-t-nut": "固定滑轨用",
    "door-screw": "连接门框用",
    "end-cap-screw": "固定端盖用",
    "local-floor-product": "支撑/移动用",
    "shaft-guard-rod": "护栏横杆",
    "shaft-guard-support": "支撑光轴",
    "shaft-guard-screw": "固定轴座",
    "shaft-guard-nut": "固定轴座",
    "shaft-guard-cross-clamp": "连接两根光轴",
  };
  if (_0x2b2f7a["section"] === "accessories") {
    let _0x26dc52 =
      _0x2b2f7a["kind"] === "planned" &&
      (vt(_0x2b2f7a) || /^弹性扣件(?:\s|$)/["test"](_0x2b2f7a["name"] || "")) &&
      _0x2b2f7a["records"]?.["length"] > 0x0 &&
      _0x2b2f7a["records"]["every"](
        (_0x23ccb7) =>
          _0x23ccb7["purpose"] === "machining-plan" &&
          _0x23ccb7["srcEntityId"] &&
          _0x23ccb7["dstEntityId"],
      );
    return {
      wall:
        _0x5f323b[_0x2b2f7a["kind"]] ||
        (_0x26dc52 ? "连接铝型材用" : vt(_0x2b2f7a) ? "" : "待确认"),
      color: _0x2b2f7a["color"] || "",
      dimension: "—",
    };
  }
  return {
    wall: _0x2b2f7a["wallThicknessMm"] ?? "",
    color: _0x2b2f7a["color"] || "",
    dimension: H(_0x2b2f7a["lengthMm"]),
  };
}
function Lt(_0x11f076) {
  if (_0x11f076["key"] === "accessories" || _0x11f076["key"] === "shaft-guard") {
    let _0x4ae1bc = new Map();
    for (let _0x831cd8 of _0x11f076["rows"])
      _0x4ae1bc["set"](
        _0x831cd8["unit"],
        (_0x4ae1bc["get"](_0x831cd8["unit"]) || 0x0) + _0x831cd8["quantity"],
      );
    return (
      "总配件数量：" +
      ([..._0x4ae1bc]
        ["map"](([_0x366443, _0x3b2484]) => H(_0x3b2484) + "\x20" + _0x366443)
        ["join"]("\x20·\x20") || "无")
    );
  }
  if (_0x11f076["key"] === "boards") {
    let _0x1aa0db = 0x0,
      _0xc2fab1 = !0x1;
    for (let _0x176357 of _0x11f076["rows"]) {
      if (
        _0x176357["unit"] !== "块" ||
        !Number["isFinite"](_0x176357["areaMm2"]) ||
        _0x176357["areaMm2"] <= 0x0
      ) {
        _0xc2fab1 = !0x0;
        continue;
      }
      _0x1aa0db += _0x176357["areaMm2"] * _0x176357["quantity"];
    }
    return (
      "总面积：" +
      H(_0x1aa0db / 0xf4240) +
      "\x20m²" +
      (_0xc2fab1 ? "（部分面积或采购单位待确认）" : "")
    );
  }
  return _0x11f076["key"] === "unverified-boards"
    ? "共\x20" + _0x11f076["subtotal"] + "\x20项（材质未核实，已从正式板材采购表中分离）"
    : "";
}
function dt(_0x4a2716) {
  if (_0x4a2716["section"] === "boards" && _0x4a2716["pegboard"]) return "洞洞板";
  if (_0x4a2716["sourceRows"]?.["length"] === 0x1) return dt(_0x4a2716["sourceRows"][0x0]);
  if (_0x4a2716["sourceRows"]?.["length"] > 0x1) {
    let _0x1ecc9a = _0x4a2716["sourceRows"]["flatMap"](
      (_0x312ef7) => _0x312ef7["machiningItems"] || [],
    );
    if (
      _0x1ecc9a["length"] &&
      _0x4a2716["sourceRows"]["every"]((_0x3ed023) => !_0x3ed023["machiningPlan"])
    )
      return dt({ ..._0x4a2716, sourceRows: null, machiningItems: _0x1ecc9a });
    let _0x3655be = new Map(),
      _0x30770c = [];
    for (let _0x5865ef of _0x4a2716["sourceRows"]) {
      if (
        _0x5865ef["machiningPlan"] &&
        !/无需(?:端)?攻丝|无加工/["test"](_0x5865ef["machiningPlan"])
      ) {
        _0x3655be["set"](
          _0x5865ef["machiningPlan"],
          (_0x3655be["get"](_0x5865ef["machiningPlan"]) || 0x0) +
            (_0x5865ef["modelQuantity"] ?? _0x5865ef["quantity"]),
        );
        continue;
      }
      let _0x20eabf = dt(_0x5865ef);
      _0x20eabf && _0x30770c["push"](_0x20eabf);
    }
    return [
      ...[..._0x3655be]["map"](([_0x5111b5, _0x18d570]) => _0x18d570 + "根：" + _0x5111b5),
      ..._0x30770c,
    ]["join"]("；");
  }
  if (_0x4a2716["machiningItems"]?.["length"] && _0x4a2716["section"] === "profiles") {
    let _0x500642 = {
        throughHole: "通孔",
        accessHole: "工具通孔",
        counterbore: "沉孔",
        crossBlind: "盲孔",
        tapAnnotation: "攻丝",
      },
      _0x1b8ba2 = new Map(_0x4a2716["members"]["map"]((_0x17a0db) => [_0x17a0db["id"], []]));
    for (let _0x300a14 of _0x4a2716["machiningItems"])
      (_0x1b8ba2["has"](_0x300a14["memberId"]) || _0x1b8ba2["set"](_0x300a14["memberId"], []),
        _0x1b8ba2["get"](_0x300a14["memberId"])["push"](_0x300a14));
    let _0x180ac2 = new Map();
    for (let _0x1643d9 of _0x1b8ba2["values"]()) {
      let _0x3852b0 = new Map(),
        _0x3e5e0a = _0x1643d9["filter"]((_0x5c6093) => _0x5c6093["kind"] === "tapAnnotation");
      for (let _0x4ab159 of _0x1643d9["filter"](
        (_0x3a8fde) => _0x3a8fde["kind"] !== "tapAnnotation",
      )) {
        let _0x242f9a = JSON["stringify"]([_0x4ab159["kind"], _0x4ab159["diameter"] ?? null]);
        _0x3852b0["set"](_0x242f9a, (_0x3852b0["get"](_0x242f9a) || 0x0) + 0x1);
      }
      let _0x35a1bc = [
        _0x3e5e0a["length"] === 0x2 &&
        new Set(_0x3e5e0a["map"]((_0x14bd21) => _0x14bd21["end"]))["size"] === 0x2
          ? "两端攻丝"
          : _0x3e5e0a["length"] === 0x1 && ["A", "B"]["includes"](_0x3e5e0a[0x0]["end"])
            ? "单端攻丝"
            : _0x3e5e0a["length"]
              ? _0x3e5e0a["length"] + "处攻丝"
              : "",
        ...[..._0x3852b0]["map"](([_0x585632, _0x386bc3]) => {
          let [_0x35c20f, _0x2f3036] = JSON["parse"](_0x585632);
          return (
            "" +
            (_0x2f3036 == null ? "" : "Ø" + H(_0x2f3036)) +
            (_0x500642[_0x35c20f] || _0x35c20f) +
            _0x386bc3 +
            "孔"
          );
        }),
      ]
        ["filter"](Boolean)
        ["join"]("、");
      _0x180ac2["set"](_0x35a1bc, (_0x180ac2["get"](_0x35a1bc) || 0x0) + 0x1);
    }
    return [..._0x180ac2]
      ["filter"](([_0x4b05a3]) => _0x4b05a3)
      ["map"](([_0x4b01ba, _0x3f1bfe]) => _0x3f1bfe + "根：每根" + _0x4b01ba + "；孔位见加工图")
      ["join"]("；");
  }
  if (_0x4a2716["tapSummary"]) return _0x4a2716["tapSummary"];
  if (_0x4a2716["machiningPlan"] && !/无需(?:端)?攻丝|无加工/["test"](_0x4a2716["machiningPlan"]))
    return _0x4a2716["section"] === "profiles" && _0x4a2716["modelQuantity"] > 0x1
      ? _0x4a2716["modelQuantity"] + "根：" + _0x4a2716["machiningPlan"]
      : _0x4a2716["machiningPlan"];
  let _0x154c52 = {
      throughHole: "通孔",
      accessHole: "工具通孔",
      counterbore: "沉孔",
      crossBlind: "盲孔",
      tapAnnotation: "攻丝",
    },
    _0x79f4b =
      Number["isFinite"](_0x4a2716["modelQuantity"] ?? _0x4a2716["quantity"]) &&
      _0x4a2716["members"]?.["length"] > 0x0,
    _0x3cb6de = _0x4a2716["machiningCounts"] || {},
    _0x3540a4 = Object["entries"](_0x3cb6de)["some"](
      ([_0x3a6233, _0x58f7dd]) => _0x3a6233 !== "tapAnnotation" && _0x58f7dd > 0x0,
    ),
    _0x60b685 = Object["entries"](_0x3cb6de)
      ["filter"](([, _0x4af626]) => _0x4af626 > 0x0)
      ["map"](([_0x3f56e3, _0x3877a1]) => {
        let _0x25e8e4 =
          _0x79f4b && _0x3877a1 % (_0x4a2716["modelQuantity"] ?? _0x4a2716["quantity"]) === 0x0
            ? _0x3877a1 / (_0x4a2716["modelQuantity"] ?? _0x4a2716["quantity"])
            : _0x3877a1;
        return _0x3f56e3 === "tapAnnotation"
          ? (_0x25e8e4 === 0x2 ? "两端" : _0x25e8e4 === 0x1 ? "单端" : H(_0x25e8e4) + "\x20处") +
              "攻丝"
          : (_0x154c52[_0x3f56e3] || _0x3f56e3) + "\x20" + H(_0x25e8e4) + "\x20孔";
      });
  return _0x60b685["length"]
    ? "" +
        (_0x79f4b ? "每根：" : "") +
        _0x60b685["join"]("、") +
        (_0x3540a4 ? "；孔位见加工图" : "")
    : "";
}
function dn(_0x791e0c) {
  let _0x64ec5d = _0x791e0c["meta"],
    _0x5b5775 = _0x791e0c["summary"],
    _0x5d0b8a = _0x791e0c["cutting"],
    _0x562ae9 =
      "<header><h1>物料清单</h1><div\x20class=\x22bom-meta\x22>" +
      [
        ["项目", _0x64ec5d["project"]],
        ["客户", _0x64ec5d["customer"]],
        ["外形尺寸", _0x64ec5d["size"]],
        ["设计师\x20/\x20单位", _0x64ec5d["designer"]],
        ["联系人\x20/\x20电话", _0x64ec5d["phone"]],
        ["日期", _0x64ec5d["date"]],
        ["统计范围", _0x64ec5d["scope"]],
      ]
        ["map"](
          ([_0x1ebb0f, _0x199029]) =>
            "<div><strong>" +
            z(_0x1ebb0f) +
            "</strong><span>" +
            z(_0x199029 || "—") +
            "</span></div>",
        )
        ["join"]("") +
      "</div></header>",
    _0x3c78a0 =
      [
        _0x5b5775["sliderKits"] && "滑块连接件\x20" + _0x5b5775["sliderKits"] + "\x20套",
        _0x5b5775["boardFastenerKits"] &&
          "板面\x20L\x20固定件\x20" + _0x5b5775["boardFastenerKits"] + "\x20套",
        _0x5b5775["accessoryPieces"] -
          _0x5b5775["sliderKits"] -
          (_0x5b5775["boardFastenerKits"] || 0x0) >
          0x0 &&
          "其他配件五金\x20" +
            (_0x5b5775["accessoryPieces"] -
              _0x5b5775["sliderKits"] -
              (_0x5b5775["boardFastenerKits"] || 0x0)) +
            "\x20个",
      ]
        ["filter"](Boolean)
        ["join"]("\x20/\x20") || "0\x20个",
    _0x5e6c15 = me(_0x791e0c)
      ["map"](
        (_0x265f57) =>
          "<section><h2>" +
          z(_0x265f57["title"]) +
          "\x20<small>" +
          _0x265f57["rows"]["length"] +
          "\x20种\x20/\x20" +
          (_0x265f57["key"] === "shaft-guard" ||
          (_0x265f57["key"] === "accessories" &&
            _0x265f57["subtotal"] !== _0x5b5775["accessoryPieces"])
            ? Lt(_0x265f57)
            : _0x265f57["key"] === "accessories" && _0x5b5775["sliderKits"]
              ? _0x3c78a0
              : _0x265f57["subtotal"] +
                "\x20" +
                (_0x265f57["key"] === "profiles"
                  ? "支"
                  : _0x265f57["key"] === "boards"
                    ? "块"
                    : "个")) +
          "</small></h2><table><thead><tr>" +
          Ae["map"]((_0x34be18) => "<th>" + z(_0x34be18) + "</th>")["join"]("") +
          "</tr></thead><tbody>" +
          (_0x265f57["rows"]
            ["map"](
              (_0x368db0) =>
                "<tr>" +
                Se(_0x368db0)
                  ["map"]((_0x4b426c) => "<td>" + z(_0x4b426c) + "</td>")
                  ["join"]("") +
                "</tr>",
            )
            ["join"]("") || "<tr><td\x20colspan=\x228\x22>无</td></tr>") +
          "</tbody></table></section>",
      )
      ["join"](""),
    _0x18c501 =
      "<section><h2>汇总</h2><p>总件数\x20" +
      _0x5b5775["totalPieces"] +
      "，种类\x20" +
      _0x5b5775["types"] +
      "；型材\x20" +
      _0x5b5775["profilePieces"] +
      "\x20支\x20/\x20" +
      H(_0x5b5775["profileMeters"]) +
      "\x20m；配件五金\x20" +
      _0x3c78a0 +
      "；板材\x20" +
      _0x5b5775["boardPieces"] +
      "\x20块\x20/\x20" +
      H(_0x5b5775["boardAreaM2"]) +
      "\x20m²（" +
      z(_0x5b5775["boardAreaStatus"]) +
      "）；重量：" +
      z(_0x5b5775["weight"]) +
      "。</p></section>",
    _0x3748fc = _0x5d0b8a["groups"]
      ["map"](
        (_0x14365b) =>
          "<section\x20class=\x22bom-cut-group\x22><h3>" +
          z(_0x14365b["name"]) +
          "｜" +
          z(_0x14365b["sku"]) +
          "｜" +
          z(_0x14365b["material"]) +
          "</h3>" +
          _0x14365b["bars"]
            ["map"]((_0x7b696c) => {
              let _0x2a0689 = _0x7b696c["cuts"]["reduce"](
                  (_0x25b4c8, _0x464dec) => _0x25b4c8 + _0x464dec["lengthMm"] + _0x5d0b8a["kerfMm"],
                  0x0,
                ),
                _0x1f30f0 = (_0x5e2816) =>
                  Math["max"](
                    0x0,
                    Math["min"](0x64, (_0x5e2816 / _0x5d0b8a["stockLengthMm"]) * 0x64),
                  );
              return (
                "<div\x20class=\x22bom-bar-line\x22><strong>原料\x20" +
                _0x7b696c["number"] +
                "</strong><div\x20class=\x22bom-bar\x22>" +
                _0x7b696c["cuts"]
                  ["map"](
                    (_0x8ce8c1) =>
                      "<span\x20class=\x22bom-segment\x22\x20style=\x22width:" +
                      _0x1f30f0(_0x8ce8c1["lengthMm"] + _0x5d0b8a["kerfMm"]) +
                      "%\x22\x20title=\x22位置\x20" +
                      _0x8ce8c1["position"] +
                      "\x20" +
                      z(_0x8ce8c1["partNumber"]) +
                      "\x20" +
                      H(_0x8ce8c1["lengthMm"]) +
                      "\x20mm\x22></span>",
                  )
                  ["join"]("") +
                "<span\x20class=\x22bom-remain\x22\x20style=\x22width:" +
                _0x1f30f0(_0x7b696c["remainingMm"]) +
                "%\x22></span></div><div>切段：" +
                _0x7b696c["cuts"]
                  ["map"](
                    (_0x427438) =>
                      "位置\x20" +
                      _0x427438["position"] +
                      (_0x427438["partNumber"] ? "\x20/\x20" + z(_0x427438["partNumber"]) : "") +
                      "：" +
                      H(_0x427438["lengthMm"]) +
                      "\x20mm",
                  )
                  ["join"]("；") +
                "；余料\x20" +
                H(_0x7b696c["remainingMm"]) +
                "\x20mm</div></div>"
              );
            })
            ["join"]("") +
          "</section>",
      )
      ["join"](""),
    _0x697ec0 =
      "<section><h2>推荐切割方案</h2><p>原料长\x20" +
      H(_0x5d0b8a["stockLengthMm"]) +
      "\x20mm，锯缝\x20" +
      H(_0x5d0b8a["kerfMm"]) +
      "\x20mm；按长段优先最佳适配排列，每段计一次锯缝。原料\x20" +
      _0x5d0b8a["stockCount"] +
      "\x20根；净料\x20" +
      H(_0x5d0b8a["netLengthMm"]) +
      "\x20mm，锯缝损耗\x20" +
      H(_0x5d0b8a["kerfLossMm"]) +
      "\x20mm，余料\x20" +
      H(_0x5d0b8a["offcutMm"]) +
      "\x20mm；" +
      (_0x5d0b8a["utilization"] == null
        ? "利用率无可排型材"
        : "净料利用率\x20" + H(_0x5d0b8a["utilization"]) + "%") +
      "。切割建议未计斜切、端头修整及库存余料。</p>" +
      _0x3748fc +
      (_0x5d0b8a["oversized"]["length"]
        ? "<p\x20class=\x22bom-warning\x22>超原料长，待调整：" +
          _0x5d0b8a["oversized"]
            ["map"](
              (_0x5f2a1a) =>
                "位置\x20" +
                _0x5f2a1a["position"] +
                (_0x5f2a1a["partNumber"] ? "\x20/\x20" + z(_0x5f2a1a["partNumber"]) : "") +
                "\x20" +
                H(_0x5f2a1a["lengthMm"]) +
                "\x20mm",
            )
            ["join"]("；") +
          "。未覆盖\x20" +
          _0x5d0b8a["oversized"]["length"] +
          "\x20件。</p>"
        : "") +
      "</section>",
    _0x11ce7e = _0x791e0c["issues"]["length"]
      ? "<section><h2>加工待核实</h2><ul>" +
        _0x791e0c["issues"]
          ["map"](
            (_0x2da695) =>
              "<li>" +
              z(
                _0x2da695["partNumber"] ||
                  _0x2da695["ownerEntityId"] ||
                  _0x2da695["recordId"] ||
                  "连接",
              ) +
              "：" +
              z(_0x2da695["reason"]) +
              "</li>",
          )
          ["join"]("") +
        "</ul></section>"
      : "";
  return (
    "<div\x20class=\x22bom-document\x22>" +
    _0x562ae9 +
    _0x5e6c15 +
    _0x18c501 +
    _0x697ec0 +
    _0x11ce7e +
    "</div>"
  );
}
var mn =
    ".bom-document{font:13px/1.55\x20system-ui,\x22Microsoft\x20YaHei\x22,sans-serif;color:#253747;background:#fff;padding:20px;max-width:1200px;margin:auto}.bom-document\x20*{box-sizing:border-box}.bom-document\x20h1{font-size:24px;color:#173653;margin:0\x200\x2012px}.bom-document\x20h2{font-size:17px;color:#214761;border-bottom:2px\x20solid\x20#8ea9b9;margin:24px\x200\x209px;padding-bottom:5px}.bom-document\x20h2\x20small{font-size:12px;font-weight:400;margin-left:8px}.bom-document\x20h3{font-size:13px;margin:14px\x200\x206px}.bom-document\x20.bom-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px\x2016px}.bom-document\x20.bom-meta\x20div{display:flex;border-bottom:1px\x20solid\x20#dce5eb;padding:3px\x200;gap:10px}.bom-document\x20.bom-meta\x20strong{min-width:100px;color:#4d6675}.bom-document\x20table{width:100%;border-collapse:collapse;table-layout:fixed}.bom-document\x20th,.bom-document\x20td{border:1px\x20solid\x20#cbd8e1;padding:5px\x207px;vertical-align:top;overflow-wrap:anywhere;white-space:pre-wrap}.bom-document\x20th{background:#e7eff4;text-align:left}.bom-document\x20th:nth-child(1){width:5%}.bom-document\x20th:nth-child(2){width:13%}.bom-document\x20th:nth-child(3){width:27%}.bom-document\x20th:nth-child(4){width:14%}.bom-document\x20th:nth-child(5){width:5%}.bom-document\x20th:nth-child(6){width:6%}.bom-document\x20th:nth-child(7){width:30%}.bom-document\x20.bom-bar-line{margin:8px\x200\x2014px;border-bottom:1px\x20solid\x20#dce5eb;padding-bottom:8px;overflow-wrap:anywhere}.bom-document\x20.bom-bar{height:18px;width:100%;display:flex;border:1px\x20solid\x20#8ea9b9;background:#f5f7f8}.bom-document\x20.bom-segment{height:100%;background:#6e9ebb;border-right:1px\x20solid\x20#fff;min-width:1px}.bom-document\x20.bom-remain{height:100%;background:#edf1f3}.bom-document\x20.bom-warning{color:#a83b22;font-weight:600}@media\x20print{@page{size:A4\x20landscape;margin:12mm}.bom-document{padding:0;max-width:none;font-size:9pt}.bom-document\x20h1{font-size:17pt}.bom-document\x20h2{font-size:12pt}.bom-document\x20section{break-inside:auto}.bom-document\x20thead{display:table-header-group}.bom-document\x20tr{break-inside:auto}.bom-document\x20.bom-bar-line{break-inside:avoid}.bom-document\x20th,.bom-document\x20td{padding:3px\x204px}}",
  pn =
    ".bom-document>header{display:block;justify-content:initial;align-items:initial;background:transparent;padding:0;font-size:inherit}",
  vt = (_0x37b40c) =>
    _0x37b40c["section"] === "accessories" &&
    (/(?:screw|nut)$/["test"](_0x37b40c["kind"] || "") ||
      (_0x37b40c["kind"] === "planned" &&
        /螺丝|螺钉|螺母|全牙螺杆/["test"](_0x37b40c["name"] || ""))),
  de = (_0x470c81) =>
    _0x470c81["status"] === "参考" ||
    (_0x470c81["section"] === "profiles" &&
      _0x470c81["procurementKnown"] &&
      _0x470c81["status"] === "待核实") ||
    (vt(_0x470c81) && ["计划", "待确认"]["includes"](_0x470c81["status"]))
      ? ""
      : _0x470c81["status"] || "";
function Mt(_0x4acc64) {
  let _0x30df9e = String(_0x4acc64["name"] || "")
      ["replace"](/MAY-?CAD/gi, "")
      ["replace"](/ {2,}/g, "\x20")
      ["trim"](),
    [_0x9af43c, ..._0x404a37] = _0x30df9e["split"]("｜"),
    _0x5cd00e = {
      "door-screw": "杯头螺丝",
      "wood-hinge-self-tapping-screw": "自攻螺丝",
      "drawer-rail-screw": "导轨固定螺丝",
      "drawer-rail-t-nut": "T\x20型螺母",
      "drawer-slide": "三节侧装导轨",
      "drawer-slide-pair": "三节侧装导轨",
      "slider-kit": "滑块连接件",
      "board-fastener-kit": "板面\x20L\x20固定件",
      "drawer-threeway-kit": "抽屉三通连接件",
      "drawer-shelf-support-kit": "层板托",
      "shelf-support-kit": "层板托",
      "end-cap-screw": "端盖固定螺丝",
      "cube-connector-kit": "三通连接件",
      "drawer-cam": "抽屉三合一连接件",
      "drawer-front-mount": "抽屉面板连接件",
      "drawer-rail-adapter": "抽屉导轨转接件",
      "door-profile": "铝型材",
      "drawer-profile": "铝型材",
    },
    _0x234461 =
      _0x4acc64["kind"] === "planned"
        ? /^杯头螺丝(?:\s|$)/["test"](_0x9af43c)
          ? "杯头螺丝"
          : /^弹性扣件(?:\s|$)/["test"](_0x9af43c)
            ? "弹性扣件"
            : null
        : null,
    _0x68863 = String(_0x4acc64["code"] || "")["match"](/^T(20|30|40)M\d/i)?.[0x1],
    _0x39fc4d = /^(2020|3030|4040)$/["test"](_0x4acc64["accessorySeries"])
      ? _0x4acc64["accessorySeries"]
      : _0x68863?.["repeat"](0x2) || null,
    _0x26225a =
      _0x39fc4d &&
      ["drawer-rail-t-nut", "rail-t-nut"]["includes"](_0x4acc64["kind"]) &&
      _0x4acc64["accessoryThread"]
        ? "欧标" + _0x39fc4d + "\x20T型螺母"
        : _0x39fc4d && ["drawer-threeway-kit", "cube-connector-kit"]["includes"](_0x4acc64["kind"])
          ? "欧标" + _0x39fc4d + "三通"
          : _0x39fc4d &&
              ["drawer-shelf-support-kit", "shelf-support-kit"]["includes"](_0x4acc64["kind"])
            ? "欧标" + _0x39fc4d + "层板托"
            : null;
  if (vt(_0x4acc64)) {
    let _0x5931aa = /(?:^|-)nut$/["test"](_0x4acc64["kind"]) || /螺母/["test"](_0x9af43c),
      _0x4f856b = _0x30df9e["match"](/M\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?/i)?.[0x0]?.["replace"](
        /\s*[x×]\s*/i,
        "×",
      ),
      _0x3877f0 = _0x4acc64["accessoryThread"] || _0x30df9e["match"](/M\d+(?:\.\d+)?/i)?.[0x0];
    return {
      shortName:
        (_0x4acc64["purchaseName"]
          ? String(_0x4acc64["purchaseName"])
              ["replace"](/MAY-?CAD/gi, "")
              ["trim"]()
          : null) ||
        (_0x5931aa
          ? _0x26225a || "T\x20型螺母"
          : _0x5cd00e[_0x4acc64["kind"]] ||
            (/全牙螺杆/["test"](_0x9af43c)
              ? "全牙螺杆"
              : /半圆头/["test"](_0x9af43c)
                ? "半圆头螺丝"
                : /沉头/["test"](_0x9af43c)
                  ? "沉头内六角螺钉"
                  : /杯头/["test"](_0x9af43c)
                    ? "杯头螺丝"
                    : "螺钉")),
      spec:
        _0x4acc64["purchaseSpec"] ||
        (_0x4acc64["kind"]?.["startsWith"]("shaft-guard-") && _0x4acc64["accessorySpec"]) ||
        (_0x5931aa
          ? [_0x39fc4d ? "欧标" + _0x39fc4d + "型材" : "", _0x3877f0 || "螺纹未提供"]
              ["filter"](Boolean)
              ["join"]("\x20·\x20")
          : _0x4f856b || "规格未提供"),
      original: _0x30df9e,
      source: [
        _0x30df9e,
        _0x4acc64["code"] && _0x4acc64["code"] !== "—" ? "SKU\x20" + _0x4acc64["code"] : "",
      ]
        ["filter"](Boolean)
        ["join"]("\x20·\x20"),
    };
  }
  let _0x109fe3 = () => {
      let _0x809f46 =
          (_0x4acc64["procurementSpec"] || "") +
          "\x20" +
          (_0x4acc64["stockName"] || "") +
          "\x20" +
          _0x30df9e +
          "\x20" +
          (_0x4acc64["code"] || ""),
        _0x4e5faf = _0x809f46["match"](/(\d{2})\s*[×x]\s*(\d{2,3})/i);
      if (_0x4e5faf) return "欧标\x20" + _0x4e5faf[0x1] + _0x4e5faf[0x2] + "\x20铝型材";
      let _0x2e72de = _0x809f46["match"](
        /\b(2020|2040|2060|2080|3030|3060|3090|4040|4080|4545|5050|6060|8080)\b/,
      );
      if (_0x2e72de) return "欧标\x20" + _0x2e72de[0x1] + "\x20铝型材";
      let _0x4df75a = String(_0x4acc64["procurementCode"] || _0x4acc64["code"] || "")["match"](
        /\.0?(\d{2})0?(\d{2})\./,
      );
      return _0x4df75a ? "欧标\x20" + _0x4df75a[0x1] + _0x4df75a[0x2] + "\x20铝型材" : "欧标铝型材";
    },
    _0x49a1c5 = (_0x562490) => {
      let _0x57e194 = String(_0x562490 || "")["trim"]();
      return (
        (_0x57e194 = _0x57e194["replace"](/\s*[·•]\s*P-[A-Za-z0-9-]+$/i, "")["replace"](
          /\s*[·•]\s*[A-Z]{1,3}\d+$/,
          "",
        )),
        (_0x57e194 = _0x57e194["replace"](/\s+\d+(?:\.\d+)?\s*mm\b/gi, "")
          ["replace"](/\s+\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?(?:\s*[×x]\s*\d+(?:\.\d+)?)?/gi, "")
          ["trim"]()),
        _0x57e194 || "板材"
      );
    },
    _0x3c1589 =
      (_0x4acc64["purchaseName"]
        ? String(_0x4acc64["purchaseName"])
            ["replace"](/MAY-?CAD/gi, "")
            ["trim"]()
        : null) ||
      _0x234461 ||
      _0x26225a ||
      (_0x4acc64["section"] === "profiles"
        ? _0x109fe3()
        : _0x4acc64["section"] === "boards"
          ? _0x49a1c5(_0x5cd00e[_0x4acc64["kind"]] || _0x9af43c["trim"]() || _0x30df9e)
          : _0x5cd00e[_0x4acc64["kind"]] || _0x9af43c["trim"]() || _0x30df9e),
    _0x54e323 = _0x404a37["join"]("｜")["trim"](),
    _0x2b215c = String(_0x4acc64["section"] || ""),
    _0x4878f7 = (_0x54e323["match"](
      /\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?(?:\s*[×x]\s*\d+(?:\.\d+)?)?/i,
    ) || _0x9af43c["match"](/\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?/i))?.[0x0],
    _0x303d53 = _0x30df9e["match"](/M\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?/i)?.[0x0],
    _0x4dad9a = _0x54e323["match"](/\d+(?:\.\d+)?\s*mm/i)?.[0x0],
    _0x1bcac0 = _0x30df9e["match"](/(?:20|30|40)\s*系列/i)?.[0x0],
    _0x306376 =
      _0x4acc64["material"] && !/未提供|未指定/["test"](_0x4acc64["material"])
        ? _0x4acc64["material"]
        : "",
    _0x3fd1cc = [];
  (_0x2b215c === "profiles"
    ? _0x3fd1cc["push"](
        _0x4acc64["procurementSpec"] ||
          (_0x4878f7
            ? _0x4878f7["split"](/[×x]/)["slice"](0x0, 0x2)["join"]("\x20×\x20") + "\x20mm"
            : "截面待核实"),
      )
    : _0x2b215c === "boards"
      ? _0x3fd1cc["push"](_0x306376 || "材质待核实")
      : _0x2b215c === "accessories" && _0x4acc64["accessorySpec"]
        ? _0x3fd1cc["push"](_0x4acc64["accessorySpec"])
        : ["drawer-rail-t-nut", "rail-t-nut"]["includes"](_0x4acc64["kind"]) && _0x26225a
          ? _0x3fd1cc["push"](
              "欧标" + _0x39fc4d + "型材通用\x20·\x20" + _0x4acc64["accessoryThread"],
            )
          : _0x26225a
            ? _0x3fd1cc["push"]("欧标" + _0x39fc4d + "型材通用")
            : _0x4acc64["kind"] === "planned" && _0x234461 === "弹性扣件"
              ? _0x3fd1cc["push"](
                  _0x4acc64["code"] && _0x4acc64["code"] !== "—" ? _0x4acc64["code"] : "型号未提供",
                )
              : ["drawer-rail-t-nut", "rail-t-nut"]["includes"](_0x4acc64["kind"])
                ? _0x3fd1cc["push"]("规格待核实")
                : _0x3fd1cc["push"](
                    _0x303d53?.["replace"](/\s*[x×]\s*/i, "×") ||
                      _0x1bcac0 ||
                      _0x4dad9a ||
                      _0x4878f7 ||
                      "规格待核实",
                  ),
    _0x306376 &&
      _0x2b215c === "profiles" &&
      !_0x4acc64["procurementSpec"] &&
      _0x3fd1cc["push"](_0x306376));
  let _0x1fcd4a = [
    _0x4acc64["purchaseSpec"] || _0x3fd1cc["join"]("\x20·\x20"),
    _0x4acc64["purchaseStale"] ? "采购覆盖待复核" : "",
  ];
  return {
    shortName: _0x3c1589,
    spec: _0x1fcd4a["filter"](Boolean)["join"]("\x20·\x20"),
    original: _0x30df9e,
    source: [
      _0x30df9e,
      _0x4acc64["code"] && _0x4acc64["code"] !== "—" ? "SKU\x20" + _0x4acc64["code"] : "",
    ]
      ["filter"](Boolean)
      ["join"]("\x20·\x20"),
  };
}
var De =
    ".bom-list-page{box-sizing:border-box;max-width:1050px;margin:0\x20auto;padding:25px\x2032px\x2036px;background:#fff;color:#253746;font:13px/1.6\x20\x22Microsoft\x20YaHei\x22,sans-serif}.bom-list-page\x20*{box-sizing:border-box}.bom-list-page\x20h1{margin:0;color:#17476f;font-size:25px;font-weight:600;letter-spacing:2px}.bom-list-page\x20.list-subtitle{color:#73818b;font-size:12px;margin:1px\x200\x2017px}.bom-list-page\x20.list-meta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px\x2018px;margin-bottom:16px}.bom-list-page\x20.list-meta\x20div{border-bottom:1px\x20solid\x20#dbe2e7;padding:3px\x200;overflow-wrap:anywhere}.bom-list-page\x20.list-meta\x20b{font-weight:400;color:#687986;margin-right:9px}.bom-list-page\x20.list-directory{border:1px\x20solid\x20#cddbe5;padding:10px\x2013px;margin:0\x200\x2018px;background:#f8fbfd}.bom-list-page\x20.list-directory-title{color:#164d78;font-weight:600}.bom-list-page\x20.list-directory-items{display:flex;flex-wrap:wrap;gap:8px\x2024px}.bom-list-page\x20.list-directory\x20button{border:0;background:none;color:#1c6193;font:inherit;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}.bom-list-page\x20.list-directory\x20span{color:#61717c}.bom-list-page\x20h2{background:#164d78;color:#fff;font-size:14px;font-weight:500;margin:21px\x200\x200;padding:6px\x2011px}.bom-list-page\x20table{border-collapse:collapse;width:100%;table-layout:fixed}.bom-list-page\x20th,.bom-list-page\x20td{border:1px\x20solid\x20#cdd8e0;padding:7px\x208px;vertical-align:middle;overflow-wrap:anywhere}.bom-list-page\x20th{background:#edf1f4;color:#354b5c;font-weight:500;text-align:left}.bom-list-page\x20.list-number{width:7%;text-align:center}.bom-list-page\x20.list-photo{width:31%}.bom-list-page\x20.list-spec{width:34%}.bom-list-page\x20.list-length{width:10%;text-align:right}.bom-list-page\x20.list-qty{width:8%;text-align:right}.bom-list-page\x20.list-unit{width:10%;text-align:center}.bom-list-page\x20.list-item{display:flex;align-items:center;gap:10px;min-width:0}.bom-list-page\x20.list-thumb{width:54px;height:48px;object-fit:contain;flex:none;filter:url(#bom-product-linework)}.bom-list-page\x20.list-geometry{filter:none}.bom-list-page\x20.list-missing{width:54px;min-width:54px;color:#9aa8b2;font-size:10px;line-height:1.3;text-align:center}.bom-list-page\x20.list-item-name{font-weight:500}.bom-list-page\x20.list-photo-note{display:block;color:#72828c;font-size:10px;line-height:1.4}.bom-list-page\x20.list-spec-text{color:#52616d}.bom-list-page\x20.list-note{color:#788691;font-size:11px}.bom-list-page\x20.list-footer{border-top:1px\x20solid\x20#cdd8e0;padding-top:10px;color:#687986;font-size:11px;margin-top:17px}.bom-list-page\x20.list-alert{color:#9a4b33}.bom-list-page\x20.list-legacy{margin-top:20px}.bom-list-page\x20.list-legacy\x20summary{cursor:pointer;color:#365e7a}@media(max-width:760px){.bom-list-page{padding:15px\x2012px}.bom-list-page\x20.list-meta{grid-template-columns:repeat(2,minmax(0,1fr))}.bom-list-page\x20th,.bom-list-page\x20td{padding:5px\x204px;font-size:11px}.bom-list-page\x20.list-thumb,.bom-list-page\x20.list-missing{width:38px;min-width:38px;height:36px}.bom-list-page\x20.list-item{gap:4px}.bom-list-page\x20.list-photo-note{font-size:9px}}@media\x20print{@page{size:A4\x20portrait;margin:12mm}body{background:#fff!important}.bom-list-page{padding:0;max-width:none}.bom-list-page\x20.list-directory\x20button{display:none}.bom-list-page\x20thead{display:table-header-group}.bom-list-page\x20tr{break-inside:avoid}.bom-list-page\x20.list-legacy{display:none}}",
  Fe =
    ".bom-list-page{max-width:1180px;font:13px/1.6\x20\x22Microsoft\x20YaHei\x22,\x22微软雅黑\x22,Arial,sans-serif}.bom-list-page\x20h1{color:#1f3864;letter-spacing:0;font-size:23px}.bom-list-page\x20.list-subtitle{display:none}.bom-list-page\x20header{display:block!important;background:#fff!important;color:#253746!important;padding:0\x200\x208px!important;border-bottom:1px\x20solid\x20#cdd6e0}.bom-list-page\x20.list-directory{border:0;border-top:1px\x20solid\x20#dce3ea;background:transparent;padding:7px\x200\x200;margin:6px\x200\x200}.bom-list-page\x20.list-directory-title{color:#1f3864}.bom-list-page\x20.list-directory\x20button{color:#1f3864;text-decoration:none}.bom-list-page\x20.list-directory\x20button:hover{text-decoration:underline}.bom-list-page\x20.list-main-title{background:#1f3864;color:#fff;font-size:14px;padding:7px\x2010px;margin-top:14px}.bom-list-page\x20section\x20h2,.bom-list-page\x20section:first-of-type\x20h2,.bom-list-page\x20section:not(:first-of-type)\x20h2{background:transparent;color:#1f3864;border-bottom:1px\x20solid\x20#9dafc4;padding:4px\x200;margin-top:14px;font-weight:600}.bom-list-page\x20th,.bom-list-page\x20td{font:13px/1.6\x20\x22Microsoft\x20YaHei\x22,\x22微软雅黑\x22,Arial,sans-serif;border-color:#cdd5de}.bom-list-page\x20th{background:#edf0f3}.bom-list-page\x20.list-number{width:6%}.bom-list-page\x20.list-photo{width:23%}.bom-list-page\x20.list-spec{width:28%}.bom-list-page\x20.list-length{width:9%}.bom-list-page\x20.list-qty{width:7%}.bom-list-page\x20.list-unit{width:7%}.bom-list-page\x20.list-remark{width:20%}.bom-list-page\x20.list-note{font-size:12px;color:#5d6d78}.bom-list-page\x20.list-note\x20summary{cursor:pointer;color:#1f3864}.bom-list-page\x20.list-note\x20details>div{padding-top:5px;white-space:pre-wrap}@media\x20print{.bom-list-page\x20.list-note\x20details>div{display:block!important}}@media(max-width:760px){.bom-list-page\x20.list-note,.bom-list-page\x20th,.bom-list-page\x20td{font-size:11px}}",
  Ne =
    "\x0a.bom-list-page{max-width:1180px;margin:20px\x20auto;padding:28px\x2032px\x2032px;background:#fff;border:1px\x20solid\x20#E2E8F0;border-radius:10px;box-shadow:0\x204px\x2020px\x20rgba(15,23,42,.05);color:#0F172A;font:13px/1.55\x20\x22Microsoft\x20YaHei\x20UI\x22,\x22Microsoft\x20YaHei\x22,\x22Segoe\x20UI\x22,sans-serif}\x0a.bom-list-page\x20header{padding:0\x200\x2014px!important;border-bottom:1px\x20solid\x20#E2E8F0}\x0a.bom-list-page\x20h1{margin:0\x200\x2012px;color:#0F172A;font-size:22px;font-weight:700;letter-spacing:.3px;display:flex;align-items:center;gap:10px}\x0a.bom-list-page\x20h1::before{content:\x22\x22;display:inline-block;width:4px;height:20px;border-radius:2px;background:#2563EB}\x0a.bom-list-page\x20.list-meta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px\x2020px;padding:12px\x2016px;background:#F8FAFC;border:1px\x20solid\x20#E2E8F0;border-radius:8px;margin-bottom:12px}\x0a.bom-list-page\x20.list-meta\x20div{border:0;padding:2px\x200;font-size:12.5px;color:#1E293B;display:flex;align-items:baseline;gap:8px;min-width:0}\x0a.bom-list-page\x20.list-meta\x20b{color:#64748B;font-weight:500;white-space:nowrap;flex:none;margin:0}\x0a.bom-list-page\x20.list-directory{border:0;padding:10px\x200\x200;margin:0;background:transparent;display:flex;align-items:center;flex-wrap:wrap;gap:8px\x2012px}\x0a.bom-list-page\x20.list-directory-title{color:#475569;font-size:12px;font-weight:600;margin:0}\x0a.bom-list-page\x20.list-directory-items{display:flex;flex-wrap:wrap;gap:6px\x208px}\x0a.bom-list-page\x20.list-directory\x20a,.bom-list-page\x20.list-directory\x20button{display:inline-flex;align-items:center;padding:4px\x2010px;border-radius:6px;border:1px\x20solid\x20#DBEAFE;background:#EFF6FF;color:#1D4ED8;font-size:12px;font-weight:500;text-decoration:none;cursor:pointer;transition:background\x20.15s}\x0a.bom-list-page\x20.list-directory\x20a:hover,.bom-list-page\x20.list-directory\x20button:hover{background:#DBEAFE;text-decoration:none}\x0a.bom-list-page\x20.list-main-title{display:none}\x0a.bom-list-page\x20section{margin-top:20px}\x0a.bom-list-page\x20section\x20h2,.bom-list-page\x20section:first-of-type\x20h2,.bom-list-page\x20section:not(:first-of-type)\x20h2{display:flex;align-items:center;gap:8px;background:transparent;color:#0F172A;border:0;border-left:3.5px\x20solid\x20#2563EB;padding:2px\x200\x202px\x2010px;margin:0\x200\x2010px;font-size:15px;font-weight:700}\x0a.bom-list-page\x20table{border-collapse:separate;border-spacing:0;width:100%;table-layout:fixed;border:1px\x20solid\x20#E2E8F0;border-radius:8px;overflow:hidden}\x0a.bom-list-page\x20th,.bom-list-page\x20td{border:0;border-bottom:1px\x20solid\x20#E2E8F0;border-right:1px\x20solid\x20#F1F5F9;padding:8px\x206px;vertical-align:middle;font:12.5px/1.5\x20\x22Microsoft\x20YaHei\x20UI\x22,\x22Microsoft\x20YaHei\x22,\x22Segoe\x20UI\x22,sans-serif;color:#1E293B;word-break:keep-all;overflow-wrap:break-word}\x0a.bom-list-page\x20th:last-child,.bom-list-page\x20td:last-child{border-right:0}\x0a.bom-list-page\x20tbody\x20tr:last-child\x20td{border-bottom:0}\x0a.bom-list-page\x20tbody\x20tr{background:#fff}\x0a.bom-list-page\x20tbody\x20tr.has-machining{background:#EFF6FF}\x0a.bom-list-page\x20tbody\x20tr:hover{background:#F8FAFC}\x0a.bom-list-page\x20tbody\x20tr.has-machining:hover{background:#DBEAFE}\x0a.bom-list-page\x20th{background:#F8FAFC;color:#475569;font-weight:600;font-size:11.5px;text-align:center;white-space:nowrap;border-bottom:1px\x20solid\x20#CBD5E1;padding:8px\x205px}\x0a.bom-list-page\x20th.list-photo,.bom-list-page\x20th.list-spec,.bom-list-page\x20th.list-machining,.bom-list-page\x20th.list-remark{text-align:left}\x0a.bom-list-page\x20[data-bom-section=shaft-guard]\x20.list-photo{width:25%}\x0a.bom-list-page\x20[data-bom-section=shaft-guard]\x20.list-spec{width:23%}\x0a.bom-list-page\x20[data-bom-section=shaft-guard]\x20h2{break-after:avoid}\x0a.bom-list-page\x20.list-number{width:5.5%;text-align:center;color:#64748B;font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}\x0a.bom-list-page\x20.list-photo{width:19.5%}\x0a.bom-list-page\x20.list-spec{width:16%}\x0a.bom-list-page\x20.list-wall{width:7%;text-align:center;font-variant-numeric:tabular-nums}\x0a.bom-list-page\x20.list-color{width:9.5%;text-align:center;font-variant-numeric:tabular-nums}\x0a.bom-list-page\x20.list-length{width:8%;text-align:right;font-variant-numeric:tabular-nums;font-weight:600;color:#0F172A;white-space:nowrap}\x0a.bom-list-page\x20.list-qty{width:7.5%;text-align:right;font-variant-numeric:tabular-nums;font-weight:700;color:#1D4ED8;white-space:nowrap}\x0a.bom-list-page\x20th.list-qty{text-align:center;font-size:11px;padding:8px\x202px}\x0a.bom-list-page\x20.list-unit{width:4.5%;text-align:center;color:#475569;white-space:nowrap}\x0a.bom-list-page\x20.list-machining{width:9.5%;font-size:12px}\x0a.bom-list-page\x20.list-remark{width:13%}\x0a.bom-list-page\x20.list-item{display:flex;align-items:center;gap:10px;min-width:0}\x0a.bom-list-page\x20.list-thumb{filter:none;width:46px;height:38px;object-fit:contain;flex:none;background:#F8FAFC;border:1px\x20solid\x20#E2E8F0;border-radius:5px;padding:2px}\x0a.bom-list-page\x20.list-missing{width:46px;min-width:46px;height:38px;flex:none;background:#F8FAFC;border:1px\x20dashed\x20#CBD5E1;border-radius:5px}\x0a.bom-list-page\x20.list-item-name{font-weight:600;color:#0F172A;line-height:1.4;word-break:keep-all}\x0a.bom-list-page\x20.list-spec-text{color:#334155}\x0a.bom-list-page\x20.list-section-total{margin:8px\x202px\x200;text-align:right;font-size:12px;color:#475569;font-weight:500}\x0a.bom-list-page\x20.list-user-remark{margin:0;color:#334155;white-space:pre-wrap;font-size:12px}\x0a.bom-list-page\x20.list-photo-note{font-size:11px;color:#94A3B8}\x0a.bom-list-page\x20.list-note{font-size:12px;color:#64748B}\x0a.bom-list-page\x20.list-note\x20summary{color:#1D4ED8;font-size:12px}\x0a.bom-list-page\x20.list-note\x20details>div{font-size:11.5px;color:#475569}\x0a.bom-list-page\x20.list-footer{margin-top:20px;padding-top:12px;border-top:1px\x20solid\x20#E2E8F0;font-size:12px;color:#64748B;display:flex;flex-wrap:wrap;gap:6px\x2014px}\x0a.bom-list-page\x20.list-machining\x20summary{cursor:pointer;color:#1D4ED8;font-weight:500;white-space:nowrap}\x0a.bom-list-page\x20.list-machining\x20details\x20div{margin-top:5px;color:#334155;font-size:11.5px}\x0a.bom-list-page\x20.list-machining\x20ul{margin:4px\x200\x200;padding-left:15px}\x0a.list-machining-print{display:none}\x0a@media\x20print{\x0a\x20\x20.bom-list-page{margin:0;padding:0;border:0;border-radius:0;box-shadow:none;max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}\x0a\x20\x20.bom-list-page\x20.list-directory{display:none}\x0a\x20\x20.bom-list-page\x20.list-machining\x20details{display:none}\x0a\x20\x20.list-machining-print{display:inline}\x0a\x20\x20.bom-list-page\x20.list-print-appendix{display:block;break-before:page}\x0a\x20\x20.bom-list-page\x20.list-print-appendix\x20h2{background:#0F172A!important;color:#fff!important;padding:6px\x2010px!important;border:0!important}\x0a\x20\x20.bom-list-page\x20.list-print-entry{border-bottom:1px\x20solid\x20#E2E8F0;padding:6px\x200;break-inside:avoid}\x0a\x20\x20.bom-list-page\x20.list-print-entry\x20strong{display:block;color:#0F172A}\x0a\x20\x20.bom-list-page\x20.list-print-entry\x20span{display:block;color:#475569}\x0a\x20\x20.bom-list-page\x20.list-note\x20details>div{display:none!important}\x0a}\x0a@media(max-width:760px){\x0a\x20\x20.bom-list-page{padding:14px\x2012px;margin:0;border-radius:0}\x0a\x20\x20.bom-list-page\x20.list-meta{grid-template-columns:repeat(2,minmax(0,1fr))}\x0a\x20\x20.bom-list-page\x20.list-thumb,.bom-list-page\x20.list-missing{width:38px;min-width:38px;height:32px}\x0a}";
function ze(_0x1ca8e8) {
  let _0x13d03c = dt(_0x1ca8e8);
  if (!_0x13d03c || _0x1ca8e8["section"] !== "profiles") return z(_0x13d03c);
  let _0x2dfe21 = (_0x1ca8e8["sourceRows"]?.["length"] ? _0x1ca8e8["sourceRows"] : [_0x1ca8e8])
      ["filter"]((_0x13617a) => _0x13617a["machiningPlan"])
      ["flatMap"]((_0x8c0a02) => _0x8c0a02["notes"] || []),
    _0x395592 = [...new Set(_0x2dfe21)]["filter"](Boolean);
  return (
    "<details><summary>加工详情</summary>" +
    ("<div>" +
      z(_0x13d03c) +
      (_0x395592["length"]
        ? "<ul>" +
          _0x395592["map"]((_0x30578d) => "<li>" + z(_0x30578d) + "</li>")["join"]("") +
          "</ul>"
        : "") +
      "</div>") +
    "</details><span\x20class=\x22list-machining-print\x22>" +
    z(_0x13d03c) +
    "</span>"
  );
}
function Ie(
  _0x192f76,
  {
    images: _0x1820aa = {},
    photoNotes: _0x219c9d = {},
    offline: _0x4c448a = !0x1,
    appendix: _0x40c249 = null,
    linkedPositions: _0x577af3 = new Set(),
  } = {},
) {
  let _0x9947e6 = _0x192f76["meta"],
    _0x35a522 = _0x192f76["summary"],
    _0x36d944 = _0x4c448a
      ? _0x40c249
        ? "<div\x20class=\x22list-directory-items\x22><a\x20href=\x22#bom-assembly-exploded\x22>分解图</a><a\x20href=\x22#bom-assembly-iso\x22>装配轴测</a>" +
          ((_0x40c249["pages"] || [])["some"]((_0x716d51) => _0x716d51["view"] === "front")
            ? "<a\x20href=\x22#bom-assembly-front\x22>正视图</a>"
            : "") +
          ((_0x40c249["pages"] || [])["some"]((_0x29eee1) => _0x29eee1["view"] === "left")
            ? "<a\x20href=\x22#bom-assembly-left\x22>左视图</a>"
            : "") +
          ((_0x40c249["pages"] || [])["some"]((_0x34988f) => _0x34988f["view"] === "top")
            ? "<a\x20href=\x22#bom-assembly-top\x22>俯视图</a>"
            : "") +
          (_0x40c249["guide"]?.["batches"]?.["length"]
            ? "<a\x20href=\x22#bom-guide-xray\x22>X光分色总览</a><a\x20href=\x22#bom-guide-batches\x22>型材分批定位</a>"
            : "") +
          (_0x40c249["guide"]?.["boards"]?.["length"]
            ? "<a\x20href=\x22#bom-guide-boards\x22>板材定位图</a>"
            : "") +
          (_0x40c249["guide"]?.["connections"]?.["length"]
            ? "<a\x20href=\x22#bom-guide-connections\x22>每处连接怎么配</a>"
            : "") +
          "</div>"
        : "<div\x20class=\x22list-directory-items\x22><span>铝型材加工图、板材下单图、安装步骤和独立安装示例请从工作台分别导出并随文件保存。</span></div>"
      : "<div\x20class=\x22list-directory-items\x22><button\x20type=\x22button\x22\x20data-bom-directory=\x22metal\x22>单根铝型材加工图导出</button><button\x20type=\x22button\x22\x20data-bom-directory=\x22metal-all\x22>全部铝型材加工图导出</button><button\x20type=\x22button\x22\x20data-bom-directory=\x22board\x22>板材下单图下载</button><button\x20type=\x22button\x22\x20data-bom-directory=\x22manual\x22>安装步骤</button><button\x20type=\x22button\x22\x20data-bom-directory=\x22example\x22>安装示例</button><button\x20type=\x22button\x22\x20data-bom-directory=\x22cutting\x22>汇总与切割方案</button></div>",
    _0x35d84d =
      "<header><h1>铝型材物料清单</h1><p\x20class=\x22list-subtitle\x22>ALUMINUM\x20PROFILE\x20MATERIAL\x20LIST</p><div\x20class=\x22list-meta\x22>" +
      [
        ["项目名称", _0x9947e6["project"]],
        ["客户名称", _0x9947e6["customer"]],
        ["外形尺寸", _0x9947e6["size"]],
        ["设计师\x20/\x20单位", _0x9947e6["designer"]],
        ["联系方式", _0x9947e6["phone"]],
        ["日期", _0x9947e6["date"]],
      ]
        ["map"](
          ([_0xe65a95, _0x33efdd]) =>
            "<div><b>" + z(_0xe65a95) + "</b>" + z(_0x33efdd || "—") + "</div>",
        )
        ["join"]("") +
      "</div><nav\x20class=\x22list-directory\x22><div\x20class=\x22list-directory-title\x22>资料目录</div>" +
      _0x36d944 +
      "</nav></header>",
    _0x126b82 = me(_0x192f76)
      ["map"]((_0x462582) => {
        let _0xbd8675 = _0x462582["key"] === "shaft-guard",
          _0x57ebbf = _0x462582["key"] === "boards" || _0x462582["key"] === "unverified-boards",
          _0xd5b8b = _0xbd8675 ? 0x8 : 0xa;
        return (
          "<section\x20data-bom-section=\x22" +
          _0x462582["key"] +
          "\x22><h2>" +
          z(_0x462582["title"]) +
          "\u3000" +
          _0x462582["rows"]["length"] +
          "\x20种</h2><table><thead><tr><th\x20class=\x22list-number\x22>编号</th><th\x20class=\x22list-photo\x22>图片\x20/\x20名称</th><th\x20class=\x22list-spec\x22>规格</th><th\x20class=\x22list-wall\x22>" +
          (_0x57ebbf
            ? "厚度\x20mm"
            : _0x462582["key"] === "accessories" || _0xbd8675
              ? "连接方式"
              : "壁厚\x20mm") +
          "</th><th\x20class=\x22list-color\x22>" +
          (_0x57ebbf ? "尺寸\x20mm" : "颜色") +
          "</th>" +
          (_0xbd8675
            ? ""
            : "<th\x20class=\x22list-length\x22>" +
              (_0x462582["key"] === "profiles"
                ? "长度\x20mm"
                : _0x57ebbf
                  ? "面积\x20m²"
                  : "尺寸\x20mm") +
              "</th>") +
          "<th\x20class=\x22list-qty\x22>采购数量</th><th\x20class=\x22list-unit\x22>单位</th>" +
          (_0xbd8675 ? "" : "<th\x20class=\x22list-machining\x22>加工信息</th>") +
          "<th\x20class=\x22list-remark\x22>备注</th></tr></thead><tbody>" +
          (_0x462582["rows"]
            ["map"]((_0x301717) => {
              let _0x25a2e1 = Mt(_0x301717),
                _0x29a5a8 = Ee(_0x301717),
                _0x5b2cb2 = _0x1820aa[_0x301717["position"]],
                _0x1e8b0e = _0x5b2cb2
                  ? "<img\x20class=\x22list-thumb" +
                    (_0x301717["section"] === "accessories" ? "" : "\x20list-geometry") +
                    "\x22\x20src=\x22" +
                    z(_0x5b2cb2) +
                    "\x22\x20alt=\x22" +
                    z(_0x25a2e1["shortName"]) +
                    "\x22>"
                  : "<span\x20class=\x22list-missing\x22></span>",
                _0x3b9080 = !!dt(_0x301717);
              return (
                "<tr\x20data-bom-row=\x22" +
                z(_0x301717["position"]) +
                "\x22" +
                (_0x3b9080 ? "\x20class=\x22has-machining\x22" : "") +
                (_0x40c249 ? "\x20id=\x22bom-row-" + z(_0x301717["position"]) + "\x22" : "") +
                "><td\x20class=\x22list-number\x22>" +
                (_0x577af3["has"](Number(_0x301717["position"]))
                  ? "<a\x20href=\x22#assembly-callout-" +
                    z(_0x301717["position"]) +
                    "\x22>" +
                    z(_0x301717["position"]) +
                    "</a>"
                  : z(_0x301717["position"])) +
                "</td><td><div\x20class=\x22list-item\x22>" +
                _0x1e8b0e +
                "<span><span\x20class=\x22list-item-name\x22>" +
                z(_0x25a2e1["shortName"]) +
                "</span></span></div></td><td\x20class=\x22list-spec-text\x22>" +
                z(_0x25a2e1["spec"]) +
                (de(_0x301717)
                  ? "<span\x20class=\x22list-note\x22>\x20·\x20" + z(de(_0x301717)) + "</span>"
                  : "") +
                "</td><td\x20class=\x22list-wall\x22>" +
                z(_0x29a5a8["wall"]) +
                "</td><td\x20class=\x22list-color\x22>" +
                z(_0x29a5a8["color"]) +
                "</td>" +
                (_0xbd8675
                  ? ""
                  : "<td\x20class=\x22list-length\x22>" + z(_0x29a5a8["dimension"]) + "</td>") +
                "<td\x20class=\x22list-qty\x22>" +
                z(_0x301717["quantity"]) +
                "</td><td\x20class=\x22list-unit\x22>" +
                z(_0x301717["unit"]) +
                "</td>" +
                (_0xbd8675
                  ? ""
                  : "<td\x20class=\x22list-machining\x22>" + ze(_0x301717) + "</td>") +
                "<td\x20class=\x22list-note\x22>" +
                (_0x301717["remark"]
                  ? "<p\x20class=\x22list-user-remark\x22>" + z(_0x301717["remark"]) + "</p>"
                  : "") +
                "</td></tr>"
              );
            })
            ["join"]("") || "<tr><td\x20colspan=\x22" + _0xd5b8b + "\x22>无</td></tr>") +
          "</tbody></table>" +
          (Lt(_0x462582)
            ? "<p\x20class=\x22list-section-total\x22>" + z(Lt(_0x462582)) + "</p>"
            : "") +
          "</section>"
        );
      })
      ["join"](""),
    _0x392d75 = new Map();
  for (let _0x3b9905 of _0x192f76["sections"])
    for (let _0x317b7e of _0x3b9905["rows"])
      _0x392d75["set"](
        _0x317b7e["unit"],
        (_0x392d75["get"](_0x317b7e["unit"]) || 0x0) + _0x317b7e["quantity"],
      );
  return (
    "<div\x20class=\x22bom-list-page\x22>" +
    _0x35d84d +
    "<div\x20class=\x22list-main-title\x22>物料清单</div>" +
    _0x126b82 +
    "<footer\x20class=\x22list-footer\x22>数量按单位汇总：" +
    ([..._0x392d75]
      ["map"](([_0x4d6078, _0x118238]) => z(_0x4d6078) + "\x20" + z(_0x118238))
      ["join"]("\x20·\x20") || "无") +
    "。" +
    (_0x192f76["purchaseIssues"]?.["length"]
      ? "<span\x20class=\x22list-alert\x22>采购覆盖有\x20" +
        _0x192f76["purchaseIssues"]["length"] +
        "\x20项待复核：" +
        z(_0x192f76["purchaseIssues"]["join"]("；")) +
        "。</span>"
      : "") +
    (_0x192f76["issues"]["length"]
      ? "<span\x20class=\x22list-alert\x22>有\x20" +
        _0x192f76["issues"]["length"] +
        "\x20项加工信息待核实，请查看加工资料。</span>"
      : "") +
    "</footer></div>"
  );
}
function je(_0x105122, _0x4b7b50, _0x1d635d) {
  if (!_0x105122["length"]) return [];
  let _0x4642a7 = Math["min"](..._0x105122["map"]((_0x52c802) => _0x52c802["x"])),
    _0x53bc0c = Math["max"](..._0x105122["map"]((_0x29d6ef) => _0x29d6ef["x"])),
    _0x177a1e = (_0x4642a7 + _0x53bc0c) / 0x2,
    _0x28ffe0 = (_0x420834) => Math["min"](_0x4b7b50 - 0x18, Math["max"](0x18, _0x420834)),
    _0x513cd4 = [_0x28ffe0(_0x4642a7 - 0x48), _0x28ffe0(_0x53bc0c + 0x48)],
    _0x22470e = 0x26,
    _0x59a007 = 0x1a,
    _0x2e90e1 = Math["floor"]((_0x1d635d - _0x59a007 * 0x2) / _0x22470e) + 0x1,
    _0x5158a6 = [[], []];
  for (let [_0x5e675f, _0x8e6b3e] of _0x105122["entries"]()) {
    let _0x8c3c26 =
        Math["abs"](_0x8e6b3e["x"] - _0x177a1e) < 0x1
          ? _0x5e675f % 0x2
          : _0x8e6b3e["x"] < _0x177a1e
            ? 0x0
            : 0x1,
      _0x22ef9b = _0x5158a6[_0x8c3c26]["length"] < _0x2e90e1 ? _0x8c3c26 : 0x1 - _0x8c3c26;
    _0x5158a6[_0x22ef9b]["length"] < _0x2e90e1 && _0x5158a6[_0x22ef9b]["push"](_0x8e6b3e);
  }
  return _0x5158a6["flatMap"]((_0x611b72, _0x25e3fe) => {
    _0x611b72["sort"](
      (_0x20977c, _0x102ac8) =>
        _0x20977c["y"] - _0x102ac8["y"] || _0x20977c["position"] - _0x102ac8["position"],
    );
    let _0x48ea24 = _0x59a007 - _0x22470e;
    return _0x611b72["map"]((_0xbe4827, _0x18aded) => {
      let _0x1ad711 = Math["min"](
        _0x1d635d - _0x59a007 - (_0x611b72["length"] - 0x1 - _0x18aded) * _0x22470e,
        Math["max"](_0x48ea24 + _0x22470e, _0xbe4827["y"]),
      );
      return (
        (_0x48ea24 = _0x1ad711),
        { ..._0xbe4827, labelX: _0x513cd4[_0x25e3fe], labelY: _0x1ad711, side: _0x25e3fe }
      );
    });
  });
}
function Ce(_0x2e2e22, _0x4d7297, _0x11f6d7 = new Set()) {
  if (!_0x4d7297) return "";
  let { pages: _0x1a9112, steps: _0x5e2878 = [] } = _0x4d7297,
    _0x362d10 = new Map(
      _0x2e2e22["rows"]
        ["filter"]((_0x5ccdea) => Number["isInteger"](_0x5ccdea["position"]))
        ["map"]((_0x38ca9e) => [_0x38ca9e["position"], _0x38ca9e]),
    ),
    _0x40a7d9 = new Set(_0x362d10["keys"]());
  if (
    Object["keys"](_0x4d7297)["some"](
      (_0x212482) =>
        !["pages", "steps", "boardImages", "profileImages", "guide"]["includes"](_0x212482),
    ) ||
    !Array["isArray"](_0x1a9112) ||
    _0x1a9112["length"] < 0x2 ||
    _0x1a9112["length"] > 0x5 ||
    _0x1a9112[0x0]["kind"] !== "exploded" ||
    _0x1a9112["slice"](0x1)["some"]((_0x5c4d3d) => _0x5c4d3d?.["kind"] !== "assembly")
  )
    throw Error("装配图页结构无效");
  if (!Array["isArray"](_0x5e2878) || _0x5e2878["length"] > 0x5dc) throw Error("安装顺序数据无效");
  let _0xe06d3f = _0x5e2878["map"]((_0x112187) => {
      if (
        !_0x112187 ||
        typeof _0x112187["title"] != "string" ||
        _0x112187["title"]["length"] > 0xf0 ||
        typeof _0x112187["note"] != "string" ||
        _0x112187["note"]["length"] > 0x7d0 ||
        !Array["isArray"](_0x112187["items"]) ||
        _0x112187["items"]["length"] > 0x1f4
      )
        throw Error("安装顺序数据无效");
      let _0x1de0dc = _0x112187["items"]
        ["map"]((_0x22b3c1) => {
          if (
            !_0x22b3c1 ||
            !_0x40a7d9["has"](_0x22b3c1["position"]) ||
            !Number["isFinite"](_0x22b3c1["quantity"]) ||
            _0x22b3c1["quantity"] <= 0x0 ||
            typeof _0x22b3c1["unit"] != "string" ||
            _0x22b3c1["unit"]["length"] > 0x10
          )
            throw Error("安装顺序编号与清单不一致");
          return (
            "<a\x20href=\x22#bom-row-" +
            _0x22b3c1["position"] +
            "\x22\x20title=\x22" +
            z(Mt(_0x362d10["get"](_0x22b3c1["position"]))["shortName"]) +
            "\x22>" +
            _0x22b3c1["position"] +
            "\x20<small>×" +
            H(_0x22b3c1["quantity"]) +
            "\x20" +
            z(_0x22b3c1["unit"]) +
            "</small></a>"
          );
        })
        ["join"]("");
      return (
        "<li><strong>" +
        z(_0x112187["title"]) +
        "</strong>" +
        (_0x112187["note"] ? "<p>" + z(_0x112187["note"]) + "</p>" : "") +
        (_0x1de0dc ? "<div\x20class=\x22bom-assembly-step-parts\x22>" + _0x1de0dc + "</div>" : "") +
        "</li>"
      );
    })["join"](""),
    _0xbd71d6 = _0x2e2e22["rows"]
      ["filter"](
        (_0x2461fa) =>
          _0x2461fa["section"] === "profiles" &&
          Number["isInteger"](_0x2461fa["position"]) &&
          Number["isFinite"](_0x2461fa["lengthMm"]),
      )
      ["sort"](
        (_0x2aad21, _0x5bce98) =>
          _0x5bce98["lengthMm"] - _0x2aad21["lengthMm"] ||
          _0x2aad21["position"] - _0x5bce98["position"],
      ),
    _0x3b135c = _0xbd71d6["length"]
      ? "<div\x20class=\x22bom-assembly-legend\x22><h3>型材长度</h3><div\x20class=\x22bom-assembly-legend-rows\x22>" +
        _0xbd71d6["map"](
          (_0x4ef095) =>
            "<a\x20href=\x22#bom-row-" +
            _0x4ef095["position"] +
            "\x22\x20title=\x22" +
            z(Mt(_0x4ef095)["shortName"]) +
            "\x22><b>" +
            _0x4ef095["position"] +
            "</b><span>" +
            z(H(_0x4ef095["lengthMm"])) +
            "\x20mm</span><small>×\x20" +
            z(_0x4ef095["quantity"]) +
            "</small></a>",
        )["join"]("") +
        "</div></div>"
      : "",
    _0x69e46e = _0x3b135c
      ? "<aside\x20class=\x22bom-assembly-sidebar\x22>" + _0x3b135c + "</aside>"
      : "",
    _0x3aca4d = _0xe06d3f
      ? "<details\x20class=\x22bom-assembly-order\x22><summary>安装顺序\x20<small>" +
        _0x5e2878["length"] +
        "\x20个阶段</small></summary><ol>" +
        _0xe06d3f +
        "</ol></details>"
      : "",
    _0x2cd969 = _0x1a9112["map"]((_0x30362e, _0x31b4b6) => {
      if (
        !_0x30362e ||
        Object["keys"](_0x30362e)["some"](
          (_0x442a74) => !["kind", "view", "image", "callouts"]["includes"](_0x442a74),
        ) ||
        !["iso", "front", "left", "top"]["includes"](_0x30362e["view"]) ||
        typeof _0x30362e["image"] != "string" ||
        _0x30362e["image"]["length"] > 0x8 * 0x400 * 0x400 ||
        !_0x30362e["image"]["startsWith"]("data:image/png;base64,") ||
        _0x30362e["image"]["slice"](0x16)["length"] % 0x4 !== 0x0 ||
        !/^[A-Za-z0-9+/]+={0,2}$/["test"](_0x30362e["image"]["slice"](0x16)) ||
        !Array["isArray"](_0x30362e["callouts"]) ||
        _0x30362e["callouts"]["length"] > 0x1f4
      )
        throw Error("装配图图像或标号无效");
      let _0xac3db3 = atob(_0x30362e["image"]["slice"](0x16, 0x36)),
        _0x5fefbd = Array["from"](_0xac3db3, (_0x5418b0) => _0x5418b0["charCodeAt"](0x0)),
        _0xd38e5f = (_0x48e5c5) =>
          _0x5fefbd["slice"](_0x48e5c5, _0x48e5c5 + 0x4)["reduce"](
            (_0x3042e1, _0x5d460a) => _0x3042e1 * 0x100 + _0x5d460a,
            0x0,
          ),
        _0x3b44a1 = _0xd38e5f(0x10),
        _0x459279 = _0xd38e5f(0x14);
      if (
        _0x5fefbd["slice"](0x0, 0x8)["join"](",") !== "137,80,78,71,13,10,26,10" ||
        _0xac3db3["slice"](0xc, 0x10) !== "IHDR" ||
        _0x3b44a1 < 0x1 ||
        _0x459279 < 0x1 ||
        _0x3b44a1 > 0x2000 ||
        _0x459279 > 0x2000 ||
        _0x3b44a1 * _0x459279 > 0x10 * 0x400 * 0x400
      )
        throw Error("装配图\x20PNG\x20尺寸无效");
      let _0x597050 = _0x30362e["callouts"]
          ["map"]((_0x52d69) => {
            if (
              !_0x52d69 ||
              Object["keys"](_0x52d69)["some"](
                (_0x1ed73e) => !["position", "x", "y"]["includes"](_0x1ed73e),
              ) ||
              !_0x40a7d9["has"](_0x52d69["position"]) ||
              !Number["isFinite"](_0x52d69["x"]) ||
              !Number["isFinite"](_0x52d69["y"]) ||
              _0x52d69["x"] < 0x0 ||
              _0x52d69["x"] > 0x1 ||
              _0x52d69["y"] < 0x0 ||
              _0x52d69["y"] > 0x1
            )
              throw Error("装配图编号与清单不一致");
            return {
              position: _0x52d69["position"],
              x: _0x52d69["x"] * _0x3b44a1,
              y: _0x52d69["y"] * _0x459279,
            };
          })
          ["sort"](
            (_0x32379e, _0x1f47b5) =>
              +(_0x362d10["get"](_0x32379e["position"])["section"] === "accessories") -
              +(_0x362d10["get"](_0x1f47b5["position"])["section"] === "accessories"),
          ),
        _0x2b5e54 = je(_0x597050, _0x3b44a1, _0x459279)
          ["map"](
            ({
              position: _0x1e4a00,
              x: _0x3f5265,
              y: _0x58f9a8,
              labelX: _0x2fb37a,
              labelY: _0x5cc4c9,
              side: _0x24f2f1,
            }) => {
              let _0x2b26fd = _0x11f6d7["has"](_0x1e4a00)
                ? ""
                : "\x20id=\x22assembly-callout-" + _0x1e4a00 + "\x22";
              _0x11f6d7["add"](_0x1e4a00);
              let _0x4559a0 = _0x362d10["get"](_0x1e4a00),
                _0x4a19a8 =
                  { profiles: "#2E7D5B", boards: "#956019", accessories: "#4A6FA5" }[
                    _0x4559a0["section"]
                  ] || "#1F3864",
                _0x31157d = Mt(_0x4559a0),
                _0x2a3e4d = [
                  _0x31157d["shortName"],
                  Number["isFinite"](_0x4559a0["lengthMm"])
                    ? H(_0x4559a0["lengthMm"]) + "\x20mm"
                    : _0x31157d["spec"],
                ]
                  ["filter"](Boolean)
                  ["join"]("\x20·\x20"),
                _0x22bdfd = _0x2fb37a + (_0x24f2f1 === 0x0 ? 0x22 : -0x22);
              return (
                "<a" +
                _0x2b26fd +
                "\x20href=\x22#bom-row-" +
                _0x1e4a00 +
                "\x22\x20aria-label=\x22清单位置\x20" +
                _0x1e4a00 +
                "\x22><title>" +
                z(_0x2a3e4d) +
                "</title><path\x20d=\x22M\x20" +
                H(_0x3f5265) +
                "\x20" +
                H(_0x58f9a8) +
                "\x20H\x20" +
                H(_0x22bdfd) +
                "\x20L\x20" +
                H(_0x2fb37a) +
                "\x20" +
                H(_0x5cc4c9) +
                "\x22\x20fill=\x22none\x22\x20stroke=\x22" +
                _0x4a19a8 +
                "\x22\x20stroke-opacity=\x22.78\x22\x20stroke-width=\x221.45\x22/><circle\x20cx=\x22" +
                H(_0x3f5265) +
                "\x22\x20cy=\x22" +
                H(_0x58f9a8) +
                "\x22\x20r=\x223.5\x22\x20fill=\x22" +
                _0x4a19a8 +
                "\x22/><circle\x20cx=\x22" +
                H(_0x2fb37a) +
                "\x22\x20cy=\x22" +
                H(_0x5cc4c9) +
                "\x22\x20r=\x2216.5\x22\x20fill=\x22#fff\x22\x20stroke=\x22" +
                _0x4a19a8 +
                "\x22\x20stroke-width=\x222\x22/><text\x20x=\x22" +
                H(_0x2fb37a) +
                "\x22\x20y=\x22" +
                H(_0x5cc4c9) +
                "\x22\x20dy=\x22.33em\x22\x20text-anchor=\x22middle\x22\x20fill=\x22" +
                _0x4a19a8 +
                "\x22>" +
                _0x1e4a00 +
                "</text></a>"
              );
            },
          )
          ["join"](""),
        _0x9476c9 =
          _0x30362e["kind"] === "exploded"
            ? "分解图"
            : { iso: "装配轴测图", front: "正视图", left: "左视图", top: "俯视图" }[
                _0x30362e["view"]
              ],
        _0x1350aa =
          _0x31b4b6 === 0x0 ? "bom-assembly-exploded" : "bom-assembly-" + _0x30362e["view"];
      return (
        "<section\x20class=\x22bom-assembly-page" +
        (_0x31b4b6 === 0x0 ? "\x20bom-assembly-exploded" : "") +
        "\x22\x20id=\x22" +
        _0x1350aa +
        "\x22><h2>" +
        _0x9476c9 +
        (_0x31b4b6 >= 0x2
          ? "<a\x20class=\x22bom-assembly-enlarge\x22\x20href=\x22#" +
            _0x1350aa +
            "\x22>放大</a><a\x20class=\x22bom-assembly-reduce\x22\x20href=\x22#bom-assembly-orthos\x22>返回三视图</a>"
          : "") +
        "</h2><div\x20class=\x22bom-assembly-content\x22><figure><img\x20src=\x22" +
        _0x30362e["image"] +
        "\x22\x20alt=\x22" +
        _0x9476c9 +
        "\x22><svg\x20class=\x22bom-assembly-overlay\x22\x20viewBox=\x220\x200\x20" +
        _0x3b44a1 +
        "\x20" +
        _0x459279 +
        "\x22\x20preserveAspectRatio=\x22none\x22\x20aria-label=\x22清单编号定位\x22>" +
        _0x2b5e54 +
        "</svg></figure>" +
        (_0x31b4b6 === 0x0 ? _0x69e46e : "") +
        "</div>" +
        (_0x31b4b6 === 0x0 ? _0x3aca4d : "") +
        "</section>"
      );
    });
  return (
    _0x2cd969["slice"](0x0, 0x2)["join"]("") +
    (_0x2cd969["length"] > 0x2
      ? "<div\x20class=\x22bom-assembly-orthos\x22\x20id=\x22bom-assembly-orthos\x22>" +
        _0x2cd969["slice"](0x2)["join"]("") +
        "</div>"
      : "") +
    le(_0x4d7297["guide"])
  );
}
var Le =
  ".bom-list-page{border:1px\x20solid\x20#D8DDE5}.bom-list-page\x20h1,.bom-list-page\x20.list-directory-title{color:#1F3864}.bom-list-page\x20.list-directory\x20a,.bom-list-page\x20.list-number\x20a{color:#1F3864;text-decoration:none}.bom-list-page\x20.list-directory\x20a:hover,.bom-list-page\x20.list-number\x20a:hover{text-decoration:underline}.bom-assembly-page{box-sizing:border-box;max-width:1180px;margin:20px\x20auto;padding:24px;background:#fff;color:#253746;font:13px/1.5\x20\x22Microsoft\x20YaHei\x20UI\x22,\x22Microsoft\x20YaHei\x22,\x22Segoe\x20UI\x22,sans-serif;border:1px\x20solid\x20#D8DDE5}.bom-assembly-page\x20h2{margin:0\x200\x2014px;padding:0\x200\x208px;color:#1F3864;font-size:19px;border-bottom:1px\x20solid\x20#D8DDE5}.bom-assembly-content{display:flex;align-items:flex-start;gap:16px}.bom-assembly-page\x20figure{margin:0;position:relative;flex:1;min-width:0;border:1px\x20solid\x20#D8DDE5;background:#F8F7F4}.bom-assembly-page\x20img{display:block;width:100%;height:auto}.bom-assembly-overlay{position:absolute;inset:0;width:100%;height:100%}.bom-assembly-overlay\x20text{font:700\x2016px\x20\x22Segoe\x20UI\x22,Arial,sans-serif;font-variant-numeric:tabular-nums}.bom-assembly-overlay\x20a:hover\x20circle{fill:#EEF1F5}.bom-assembly-sidebar{width:224px;flex:none;display:grid;gap:12px}.bom-assembly-legend,.bom-assembly-order{border:1px\x20solid\x20#D8DDE5;background:#F8F7F4;padding:11px}.bom-assembly-legend\x20h3,.bom-assembly-order\x20h3{margin:0\x200\x208px;color:#1F3864;font-size:13px}.bom-assembly-legend-rows{display:grid;gap:5px;}.bom-assembly-legend-rows\x20a{display:flex;align-items:center;gap:7px;color:#253746;text-decoration:none;border-bottom:1px\x20solid\x20#D8DDE5;padding:3px\x200}.bom-assembly-legend-rows\x20a:hover{text-decoration:underline}.bom-assembly-legend-rows\x20b{color:#2E7D5B;min-width:22px}.bom-assembly-legend-rows\x20span{flex:1;white-space:nowrap}.bom-assembly-legend-rows\x20small{color:#61717c}.bom-assembly-order{margin-top:12px}.bom-assembly-order\x20summary{cursor:pointer;color:#1F3864;font-weight:600}.bom-assembly-order\x20summary\x20small{font-weight:400;color:#63778C;margin-left:8px}.bom-assembly-order\x20ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px\x2026px;margin:12px\x200\x200;padding-left:20px}.bom-assembly-order\x20li{margin:0;padding:2px\x200\x205px;border-bottom:1px\x20solid\x20#D8DDE5;break-inside:avoid}.bom-assembly-order\x20li::marker{color:#61717c;font-weight:600}.bom-assembly-order\x20p{margin:3px\x200;white-space:pre-wrap;overflow-wrap:anywhere}.bom-assembly-step-parts{display:flex;flex-wrap:wrap;gap:3px\x205px;margin-top:5px}.bom-assembly-step-parts\x20a{display:inline-flex;gap:4px;align-items:baseline;padding:0\x204px;background:#EDF3FB;color:#1F3864;text-decoration:none;border-radius:3px}.bom-assembly-step-parts\x20a:hover{text-decoration:underline}.bom-assembly-step-parts\x20small{color:#4B5D70}.bom-assembly-orthos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:1180px;margin:auto}.bom-assembly-orthos\x20.bom-assembly-page{min-width:0;width:100%;margin:0}.bom-assembly-orthos\x20.bom-assembly-page:target{grid-column:1/-1}.bom-assembly-enlarge,.bom-assembly-reduce{float:right;color:#4A6FA5;font-size:12px;line-height:2}.bom-assembly-reduce,.bom-assembly-page:target\x20.bom-assembly-enlarge{display:none}.bom-assembly-page:target\x20.bom-assembly-reduce{display:inline}.bom-list-page\x20tr:target{background:#EDF3FB}.bom-assembly-overlay\x20a:target\x20circle:last-of-type{fill:#EDF3FB;stroke-width:3}@media(max-width:760px){.bom-assembly-page{padding:12px}.bom-assembly-content{display:block}.bom-assembly-sidebar{width:auto;margin-top:10px}.bom-assembly-orthos{display:block}.bom-assembly-orthos\x20.bom-assembly-page{margin:12px\x20auto}}@media\x20print{.bom-assembly-order::details-content{content-visibility:visible;display:block}.bom-assembly-order\x20ol{grid-template-columns:repeat(2,minmax(0,1fr))}.bom-assembly-enlarge,.bom-assembly-reduce,.bom-assembly-page:target\x20.bom-assembly-reduce{display:none}.bom-assembly-page{break-before:page;break-inside:avoid;margin:0;padding:0;border:0;max-width:none}.bom-assembly-page\x20h2{font-size:17px}.bom-assembly-exploded{break-inside:auto}.bom-assembly-exploded\x20.bom-assembly-content{display:block}.bom-assembly-sidebar{width:auto;margin-top:8px}.bom-assembly-exploded\x20.bom-assembly-legend-rows{grid-template-columns:repeat(4,minmax(0,1fr));max-height:none}.bom-assembly-orthos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:none;break-before:page}.bom-assembly-orthos\x20.bom-assembly-page{break-before:auto;break-inside:avoid;width:100%;max-width:none;margin:0}.bom-assembly-overlay{-webkit-print-color-adjust:exact;print-color-adjust:exact}}";
function hn(_0x2a53ab, _0x4940f1 = {}) {
  let _0x15354d = new Set(),
    _0x28ce4b = Ce(_0x2a53ab, _0x4940f1["appendix"], _0x15354d),
    _0x1af3d4 = { ..._0x4940f1["images"] };
  for (let [_0x2b6e73, _0x5827b1] of [
    ["boardImages", "boards"],
    ["profileImages", "profiles"],
  ]) {
    let _0x3ccb28 = _0x4940f1["appendix"]?.[_0x2b6e73];
    if (_0x3ccb28 === void 0x0) continue;
    if (!_0x3ccb28 || typeof _0x3ccb28 != "object" || Array["isArray"](_0x3ccb28))
      throw Error("物料缩略图无效");
    let _0x77b16d = new Set(
      _0x2a53ab["rows"]
        ["filter"]((_0x4f8c7c) => _0x4f8c7c["section"] === _0x5827b1)
        ["map"]((_0x2cc403) => String(_0x2cc403["position"])),
    );
    for (let [_0x362c96, _0x3cb840] of Object["entries"](_0x3ccb28)) {
      if (
        !_0x77b16d["has"](_0x362c96) ||
        typeof _0x3cb840 != "string" ||
        _0x3cb840["length"] > 0x400 * 0x400 ||
        !/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/["test"](_0x3cb840)
      )
        throw Error("物料缩略图与清单不一致");
      _0x1af3d4[_0x362c96] = _0x3cb840;
    }
  }
  return (
    "<!doctype\x20html><html\x20lang=\x22zh-CN\x22><head><meta\x20charset=\x22utf-8\x22><meta\x20name=\x22viewport\x22\x20content=\x22width=device-width,initial-scale=1\x22><title>" +
    z(_0x2a53ab["meta"]["project"] || "工程") +
    "\x20·\x20物料清单</title>" +
    (_0x28ce4b
      ? "<meta\x20http-equiv=\x22Content-Security-Policy\x22\x20content=\x22default-src\x20data:;\x20script-src\x20\x27none\x27;\x20style-src\x20\x27unsafe-inline\x27;\x20img-src\x20data:\x22>"
      : "") +
    "<style>body{margin:0;background:" +
    (_0x28ce4b ? "#EEF1F5" : "#e9eef2") +
    "}" +
    De +
    Fe +
    Ne +
    (_0x28ce4b ? Le + ce : "") +
    "</style></head><body>" +
    Ie(_0x2a53ab, { ..._0x4940f1, offline: !0x0, images: _0x1af3d4, linkedPositions: _0x15354d }) +
    _0x28ce4b +
    "</body></html>"
  );
}
var Be = (_0x9f8d43) =>
    String(_0x9f8d43)
      ["replace"](/[\\/:*?"<>|]/g, "_")
      ["slice"](0x0, 0x50),
  pe = { bda457307048856dc1e44123: _0x39f922, "6d9e02ab804ea5a78a5439b0": _0x123f4e };
function Te(_0x1a94ea, _0x3b8123) {
  let _0x4f75ef = new Map(
      _0x1a94ea["entities"]["map"]((_0x17dc03) => [_0x17dc03["id"], _0x17dc03]),
    ),
    _0x413251 = [],
    _0x4ef881 = {},
    _0x311103 = [];
  for (let _0x5ee5d2 of _0x3b8123) {
    let _0x9d82d1 = _0x4f75ef["get"](_0x5ee5d2["parentId"]),
      _0x446d3b = _0x1a94ea["definitions"][_0x9d82d1?.["componentId"]];
    if (!_0x446d3b?.["doorSpec"] || _0x446d3b["doorSpec"]["kind"] !== "aluminum")
      throw Error("门框来源缺失");
    _0x145095(_0x446d3b);
    let _0x4d6aa2 = _0x446d3b["meshData"]["parts"][_0x5ee5d2["partIndex"]],
      _0x372204 = pe[_0x4d6aa2?.["profileSourceId"]];
    if (
      !_0x372204 ||
      _0x4d6aa2["material"] !== "aluminum" ||
      _0x5ee5d2["id"] !== _0x9d82d1["id"] + ":door:" + (_0x5ee5d2["partIndex"] + 0x1) ||
      _0x5ee5d2["role"] !== _0x4d6aa2["role"] ||
      _0x5ee5d2["length"] !== _0x4d6aa2["cutSize"][0x0] ||
      _0x5ee5d2["profileSourceId"] !== _0x4d6aa2["profileSourceId"]
    )
      throw Error("门框型材与原始截面或几何不一致");
    let _0x22b22d = _0x372204["bounds"]["size"][0x0],
      _0x3ce73a = _0x4d6aa2["cutSize"][0x0];
    if (
      !Number["isFinite"](_0x3ce73a) ||
      _0x3ce73a <= 0x0 ||
      _0x4d6aa2["cutSize"][0x1] !== _0x22b22d ||
      _0x4d6aa2["cutSize"][0x2] !== _0x22b22d
    )
      throw Error("门框型材截面或长度无效");
    if (
      ((_0x4ef881[_0x4d6aa2["profileSourceId"]] = {
        kind: "profile",
        sku: _0x446d3b["sku"],
        bounds: _0x372204["bounds"],
        meshData: _0x372204,
      }),
      _0x413251["push"]({
        id: _0x5ee5d2["id"],
        componentId: _0x4d6aa2["profileSourceId"],
        partNumber: _0x5ee5d2["partNumber"],
        length: _0x3ce73a,
      }),
      ["top", "bottom"]["includes"](_0x4d6aa2["role"]) ||
        (_0x446d3b["doorSpec"]["joinery"] === "three-way" &&
          ["left", "right"]["includes"](_0x4d6aa2["role"])))
    ) {
      if (
        _0x4d6aa2["tappedEnds"] !== 0x2 ||
        !["M6x1.0", "M8x1.25"]["includes"](_0x4d6aa2["tapThread"]) ||
        !Array["isArray"](_0x4d6aa2["tapCenter"]) ||
        _0x4d6aa2["tapCenter"]["length"] !== 0x2 ||
        !_0x4d6aa2["tapCenter"]["every"](Number["isFinite"]) ||
        !Number["isFinite"](_0x4d6aa2["tapDepthMm"]) ||
        _0x4d6aa2["tapDepthMm"] <= 0x0 ||
        _0x4d6aa2["tapDepthMm"] > _0x3ce73a
      )
        throw Error("门框横边端攻丝记录不完整");
      for (let _0x536c99 of ["A", "B"])
        _0x311103["push"]({
          id: _0x5ee5d2["id"] + ":" + _0x536c99,
          ownerEntityId: _0x5ee5d2["id"],
          kind: "tapAnnotation",
          end: _0x536c99,
          localXY: [..._0x4d6aa2["tapCenter"]],
          thread: _0x4d6aa2["tapThread"],
          effectiveDepthMm: _0x4d6aa2["tapDepthMm"],
        });
    } else {
      if (["left", "right"]["includes"](_0x4d6aa2["role"])) {
        let _0x37af76 = _0x4d6aa2["role"] === "left" ? "C" : "A",
          _0x374236 =
            _0x37af76 === "C" ? _0x372204["bounds"]["min"][0x0] : _0x372204["bounds"]["max"][0x0],
          _0x745969 = _0x37af76 === "C" ? 0x1 : -0x1;
        if (
          _0x4d6aa2["drillAxis"] !== "across-frame-width" ||
          _0x4d6aa2["counterboreFace"] !== _0x4d6aa2["role"] + "-outside" ||
          !Array["isArray"](_0x4d6aa2["drillStations"]) ||
          _0x4d6aa2["drillStations"]["length"] !== 0x2 ||
          !_0x4d6aa2["drillStations"]["every"](
            (_0x3d3450) =>
              Number["isFinite"](_0x3d3450) && _0x3d3450 > 0x0 && _0x3d3450 < _0x3ce73a,
          ) ||
          !Number["isFinite"](_0x4d6aa2["drillDiameterMm"]) ||
          _0x4d6aa2["drillDiameterMm"] <= 0x0 ||
          !Number["isFinite"](_0x4d6aa2["counterboreDiameterMm"]) ||
          _0x4d6aa2["counterboreDiameterMm"] <= _0x4d6aa2["drillDiameterMm"] ||
          !Number["isFinite"](_0x4d6aa2["counterboreDepthMm"]) ||
          _0x4d6aa2["counterboreDepthMm"] <= 0x0 ||
          _0x4d6aa2["counterboreDepthMm"] >= _0x22b22d ||
          _0x4d6aa2["drillCenterY"] !== -_0x22b22d / 0x2
        )
          throw Error("门框立边孔位或外侧沉孔记录不完整");
        for (let [_0x24ec9d, _0x14193b] of _0x4d6aa2["drillStations"]["entries"]())
          _0x311103["push"]({
            id: _0x5ee5d2["id"] + ":hole:" + _0x24ec9d,
            ownerEntityId: _0x5ee5d2["id"],
            kind: "counterbore",
            face: _0x37af76,
            localOrigin: [_0x374236, 0x0, _0x14193b],
            localAxis: [_0x745969, 0x0, 0x0],
            parameters: {
              diameter: _0x4d6aa2["drillDiameterMm"],
              depth: _0x22b22d,
              secondDiameter: _0x4d6aa2["counterboreDiameterMm"],
              secondDepth: _0x4d6aa2["counterboreDepthMm"],
            },
          });
      } else throw Error("门框型材角色不支持出图");
    }
  }
  let _0x548cb3 = Dt({
    entities: _0x413251,
    definitions: _0x4ef881,
    connections: [{ id: "door-corners", purpose: "machining-plan", machining: _0x311103 }],
  });
  return ((_0x548cb3["title"] = "门框角部设计加工图\x20·\x20合页安装未定"), _0x548cb3);
}
function At(_0xd1c8e4, _0x2c6df6, _0x3ef7a9, { recipes: _0x212ebd } = {}) {
  if (
    _0x2c6df6?.["section"] !== "profiles" ||
    !Array["isArray"](_0x2c6df6["members"]) ||
    !_0x2c6df6["members"]["length"]
  )
    throw Error("所选清单行不是型材");
  let _0x312a77 =
    _0x3ef7a9 === void 0x0
      ? _0x2c6df6["members"]
      : _0x2c6df6["members"]["filter"]((_0x2a6c11) => _0x2a6c11["id"] === _0x3ef7a9);
  if (!_0x312a77["length"] || (_0x3ef7a9 !== void 0x0 && _0x312a77["length"] !== 0x1))
    throw Error("所选型材成员已变化，请重新打开物料清单");
  if (_0x2c6df6["kind"] === "drawer-profile")
    throw Error("抽屉参考型材攻丝有效深度未核实，不能生成加工图或\x20PDF/DXF");
  if (_0x2c6df6["kind"] === "door-profile") return Te(_0xd1c8e4, _0x312a77);
  let _0x1471eb = new Map(_0xd1c8e4["entities"]["map"]((_0x958a5) => [_0x958a5["id"], _0x958a5]));
  for (let _0x3eacb7 of _0x312a77)
    if (JSON["stringify"](_0x1471eb["get"](_0x3eacb7["id"])) !== JSON["stringify"](_0x3eacb7))
      throw Error("所选型材已变化，请重新打开物料清单");
  return Dt(_0xd1c8e4, {
    ownerIds: _0x312a77["map"]((_0x393a4d) => _0x393a4d["id"]),
    recipes: _0x212ebd,
  });
}
function He(_0x186e79) {
  let _0x4af65 = [],
    _0x1685c2 = new Map(),
    _0x1e5dea = 0x0,
    _0x5909b2 = 0x0,
    _0x31b56f = 0x0,
    _0x38eff4 = 0x0;
  for (let _0x591f89 of (_0x186e79?.["rows"] || [])["filter"](
    (_0x2cab2b) => _0x2cab2b["section"] === "profiles",
  )) {
    let _0x39f3ea =
        _0x591f89["procurementSpec"] ||
        _0x591f89["stockName"] ||
        String(_0x591f89["name"] || "铝型材")["split"]("｜")[0x0],
      _0xbad3ea =
        _0x591f89["procurementCode"] ||
        (_0x591f89["code"] && _0x591f89["code"] !== "—" ? _0x591f89["code"] : ""),
      _0xb02ff5 =
        _0xbad3ea && !_0x39f3ea["includes"](_0xbad3ea)
          ? _0x39f3ea + "（" + _0xbad3ea + "）"
          : _0x39f3ea,
      _0x2e8b9b = _0x591f89["material"] || "铝本色",
      _0x9bb739 = Number["isFinite"](_0x591f89["lengthMm"])
        ? Math["round"](_0x591f89["lengthMm"] * 0xa) / 0xa
        : 0x0,
      _0x34e7d0 = dt(_0x591f89),
      _0x3faad5 =
        _0x591f89["sliceSummary"] || _0x3560d3(_0x591f89["members"]?.[0x0]?.["endSlices"]),
      _0x26e2a1 =
        !!_0x34e7d0 ||
        !!_0x3faad5 ||
        Object["values"](_0x591f89["machiningCounts"] || {})["some"](
          (_0x34bf45) => _0x34bf45 > 0x0,
        ) ||
        _0x591f89["machiningItems"]?.["length"] > 0x0,
      _0x1594d8 = _0x26e2a1
        ? [_0x3faad5, _0x34e7d0]["filter"](Boolean)["join"]("；") || "有加工（见详细图）"
        : "无加工（仅下料切割）",
      _0x18841e = (_0x591f89["members"] || [])
        ["map"]((_0x249032) => _0x249032["partNumber"] || _0x249032["id"])
        ["filter"](Boolean),
      _0xb3352e = JSON["stringify"]([_0xb02ff5, _0x2e8b9b, _0x9bb739, _0x1594d8]);
    _0x1685c2["has"](_0xb3352e) ||
      _0x1685c2["set"](_0xb3352e, {
        spec: _0xb02ff5,
        material: _0x2e8b9b,
        lengthMm: _0x9bb739,
        quantity: 0x0,
        machining: _0x1594d8,
        unmachined: !_0x26e2a1,
        partNumbers: [],
      });
    let _0x60cff = _0x1685c2["get"](_0xb3352e);
    ((_0x60cff["quantity"] += _0x591f89["quantity"]),
      _0x60cff["partNumbers"]["push"](..._0x18841e),
      (_0x1e5dea += _0x591f89["quantity"]),
      (_0x5909b2 += _0x9bb739 * _0x591f89["quantity"]),
      _0x26e2a1 ? (_0x31b56f += _0x591f89["quantity"]) : (_0x38eff4 += _0x591f89["quantity"]));
  }
  for (let _0x9e5b30 of _0x1685c2["values"]())
    _0x4af65["push"]({ ..._0x9e5b30, partNumbers: _0x9e5b30["partNumbers"]["join"]("、") || "—" });
  return (
    _0x4af65["sort"](
      (_0x54dca7, _0x534086) =>
        _0x54dca7["spec"]["localeCompare"](_0x534086["spec"], "zh-CN") ||
        _0x534086["lengthMm"] - _0x54dca7["lengthMm"],
    ),
    {
      rows: _0x4af65,
      totalPieces: _0x1e5dea,
      totalMeters: Number((_0x5909b2 / 0x3e8)["toFixed"](0x3)),
      machinedPieces: _0x31b56f,
      unmachinedPieces: _0x38eff4,
    }
  );
}
function Pe(_0x25df09, _0xc3efaf, { recipes: _0x211340 } = {}) {
  qe(_0x25df09);
  let _0x31e82a = [],
    _0x4afdab = new Set(),
    _0x2fc419 = [],
    _0x4c8727 = new Map();
  for (let _0x68db44 of _0xc3efaf["rows"]["filter"](
    (_0x4071aa) => _0x4071aa["section"] === "profiles",
  )) {
    if (_0x68db44["members"]["length"] !== _0x68db44["quantity"])
      throw Error("位置\x20" + _0x68db44["position"] + "\x20的逐件编号与数量不一致");
    for (let _0x5d773c of _0x68db44["members"]) {
      if (_0x4afdab["has"](_0x5d773c["id"])) throw Error("型材成员重复：" + _0x5d773c["id"]);
      _0x4afdab["add"](_0x5d773c["id"]);
      let _0x6b9e9b =
          _0x68db44["kind"] === "drawer-profile"
            ? null
            : At(_0x25df09, _0x68db44, _0x5d773c["id"], { recipes: _0x211340 }),
        _0x3477a0 = _0x6b9e9b?.["panels"]["flatMap"]((_0x18b4c3) => _0x18b4c3["operations"]) || [],
        _0x1ddeb7 = _0x3477a0["some"]((_0x2a5249) => _0x2a5249["kind"] !== "tapAnnotation"),
        _0x5b370d =
          _0x3477a0["some"]((_0xdfda3f) => _0xdfda3f["kind"] === "tapAnnotation") ||
          (_0x68db44["kind"] === "drawer-profile" && _0x5d773c["tappedEnds"] > 0x0),
        _0x1768d2 = !!_0x440e85(_0x5d773c["endSlices"]),
        _0x247ac6 = _0x1768d2
          ? _0x1ddeb7
            ? "斜切\x20+\x20有孔"
            : _0x5b370d
              ? "斜切\x20+\x20攻丝"
              : "端面斜切"
          : _0x1ddeb7
            ? "有孔"
            : _0x5b370d
              ? "仅攻丝"
              : "无加工";
      _0x31e82a["push"]({
        row: _0x68db44,
        member: _0x5d773c,
        data: _0x6b9e9b,
        hasDrill: _0x1ddeb7,
        hasTap: _0x5b370d,
        hasSlice: _0x1768d2,
        status: _0x247ac6,
      });
    }
  }
  let _0x1ca383 = _0x31e82a["some"](
    (_0x12ef15) =>
      _0x12ef15["hasDrill"] ||
      _0x12ef15["hasSlice"] ||
      (_0x12ef15["row"]["kind"] === "door-profile" && _0x12ef15["hasTap"]),
  );
  for (let _0x3cf550 of _0x31e82a)
    if (
      ((_0x3cf550["includeDrawing"] =
        (_0x3cf550["hasSlice"] || (_0x1ca383 && (_0x3cf550["hasDrill"] || _0x3cf550["hasTap"]))) &&
        !!_0x3cf550["data"]),
      (_0x3cf550["pending"] = _0x1ca383 && _0x3cf550["hasTap"] && !_0x3cf550["data"]),
      _0x3cf550["includeDrawing"])
    ) {
      _0x2fc419["push"](..._0x3cf550["data"]["panels"]);
      for (let [_0x41be8d, _0x11ed21] of _0x3cf550["data"]["entities"])
        _0x4c8727["set"](_0x41be8d, _0x11ed21);
    }
  let _0x3031cb = _0x31e82a["map"]((_0x26cc86) => ({
      position: _0x26cc86["row"]["position"],
      partNumber: _0x26cc86["member"]["partNumber"] || _0x26cc86["member"]["id"],
      status: _0x26cc86["pending"] ? "仅攻丝\x20·\x20深度待核实" : _0x26cc86["status"],
      drawing: _0x26cc86["includeDrawing"]
        ? (_0x26cc86["member"]["partNumber"] || _0x26cc86["member"]["id"]) + "\x20·\x20详细加工图"
        : _0x26cc86["pending"]
          ? "攻丝资料未齐，未出图"
          : "清单说明，无需单独加工图",
    })),
    _0x494556 = He(_0xc3efaf);
  return {
    entries: _0x31e82a,
    scopeHasDrill: _0x1ca383,
    pending: _0x31e82a["filter"]((_0xc4fda7) => _0xc4fda7["pending"]),
    data: {
      panels: _0x2fc419,
      hardware: [],
      nodes: [],
      entities: _0x4c8727,
      selected: !0x0,
      title: "全部铝型材加工图\x20·\x20有孔工程包含所有可核实加工成员",
      directory: _0x3031cb,
      profileSummary: _0x494556,
      modelCount: _0x31e82a["length"],
      drawingCount: _0x31e82a["filter"]((_0x14a6f6) => _0x14a6f6["includeDrawing"])["length"],
    },
  };
}
function he(_0xb4e6d2, _0x1d38c8, _0x1bf71c, { recipes: _0xc1f9ae } = {}) {
  let _0x15ccf9 = Pe(_0xb4e6d2, _0x51fc58(_0xb4e6d2, { recipes: _0xc1f9ae }), {
      recipes: _0xc1f9ae,
    })["entries"]["filter"](
      (_0x4358da) =>
        _0x4358da["row"]["sourceKey"] === _0x1d38c8?.["sourceKey"] &&
        (_0x1bf71c === void 0x0 || _0x4358da["member"]["id"] === _0x1bf71c),
    ),
    _0xc463b1 = (
      _0x1bf71c === void 0x0
        ? _0x1d38c8?.["members"]?.["map"]((_0x3df1f2) => _0x3df1f2["id"])
        : [_0x1bf71c]
    )?.["sort"]();
  if (
    !_0xc463b1?.["length"] ||
    JSON["stringify"](_0x15ccf9["map"]((_0x22a2d7) => _0x22a2d7["member"]["id"])["sort"]()) !==
      JSON["stringify"](_0xc463b1)
  )
    throw Error("所选型材成员已变化，请重新打开物料清单");
  return _0x15ccf9["some"]((_0x1e0e45) => _0x1e0e45["includeDrawing"]);
}
function qe(_0x3264a0) {
  for (let _0x2832df of _0x3264a0["entities"] || []) {
    if (_0x2832df["hidden"]) continue;
    let _0x43b992 = _0x3264a0["definitions"]?.[_0x2832df["componentId"]];
    if (_0x43b992?.["kind"] !== "profile" && _0x43b992?.["machiningOperations"]?.["length"])
      throw Error(
        "组件\x20" +
          (_0x2832df["partNumber"] || _0x2832df["name"] || _0x2832df["id"]) +
          "\x20含已烘焙加工，但缺少可追溯型材成员，无法宣称全部铝型材加工图已导出",
      );
  }
}
function Dn(_0x5f4c24, _0x4751be, _0x4c55ca) {
  let _0x3d165a = _0x4751be["members"]["find"]((_0x31a4ee) => _0x31a4ee["id"] === _0x4c55ca),
    _0x3b5a18 = _0x5f4c24["entities"]["find"](
      (_0x2b245d) => _0x2b245d["id"] === _0x3d165a?.["parentId"],
    ),
    _0x521d05 =
      pe[_0x3d165a?.["profileSourceId"]] ||
      _0x5f4c24["definitions"][_0x3d165a?.["profileSourceId"]],
    _0x1350be = _0x521d05?.["meshData"]
      ? _0x521d05
      : _0x521d05?.["parts"]
        ? { bounds: _0x521d05["bounds"], meshData: _0x521d05 }
        : null;
  if (
    _0x4751be["kind"] !== "drawer-profile" ||
    !_0x3d165a ||
    !_0x3b5a18 ||
    !_0x1350be?.["bounds"] ||
    !_0x1350be["meshData"]?.["parts"]?.["length"] ||
    !Number["isFinite"](_0x3d165a["length"]) ||
    _0x3d165a["length"] <= 0x0 ||
    !_0x3d165a["partNumber"]
  )
    throw Error("型材\x20" + _0x4c55ca + "\x20缺少可核实的原始截面、长度或编号");
  let _0x40f812 = Dt(
    {
      entities: [
        {
          id: _0x3d165a["id"],
          componentId: _0x3d165a["profileSourceId"],
          partNumber: _0x3d165a["partNumber"],
          length: _0x3d165a["length"],
        },
      ],
      definitions: { [_0x3d165a["profileSourceId"]]: { ..._0x1350be, kind: "profile" } },
      connections: [],
    },
    { ownerIds: [_0x3d165a["id"]] },
  );
  return (
    (_0x40f812["title"] = "设计参考\x20·\x20不可投产\x20·\x20攻丝深度及孔位未核实"),
    _0x40f812
  );
}
function Re(_0x27f750, _0xd033f8, _0x2d7287, _0x181409 = {}) {
  return oe(at(At(_0x27f750, _0xd033f8, _0x2d7287, _0x181409)));
}
function Fn(_0x3d7c44, _0x121634, _0x35cd7d, _0x201a7a = {}) {
  let _0x3e294a = at(At(_0x3d7c44, _0x121634, _0x35cd7d, _0x201a7a));
  return {
    count: _0x3e294a["pages"]["length"],
    initialPageIndex: _0x3e294a["pages"]["findIndex"]((_0x304e94) => _0x304e94["panel"] !== null),
  };
}
function Nn(_0x175a38, _0x207b26, _0x4b8de8, _0x14fa29, _0x3d1c43 = {}) {
  let _0x42ab77 = at(At(_0x175a38, _0x207b26, _0x4b8de8, _0x3d1c43));
  if (
    !Number["isInteger"](_0x14fa29) ||
    _0x14fa29 < 0x0 ||
    _0x14fa29 >= _0x42ab77["pages"]["length"]
  )
    throw Error("加工图页码无效");
  return kt(_0x42ab77["pages"][_0x14fa29], _0x42ab77);
}
async function Oe(
  _0x426189,
  _0x4a9f94,
  _0x592f55,
  _0x4077e3,
  { recipes: _0x40c51d, format: _0x5900df = "pdf" } = {},
) {
  if (!["pdf", "dxf"]["includes"](_0x5900df)) throw Error("仅支持\x20PDF\x20或\x20DXF\x20加工图");
  if (!he(_0x4a9f94, _0x592f55, _0x4077e3, { recipes: _0x40c51d }))
    throw Error("当前工程没有该型材的独立加工图；纯攻丝工程在清单说明即可");
  let _0x55645b = _0x426189["document"]["read"]();
  if (
    JSON["stringify"]({ ..._0x55645b, bomSettings: void 0x0 }) !==
    JSON["stringify"]({ ..._0x4a9f94, bomSettings: void 0x0 })
  )
    throw Error("工程已变化，请重新打开物料清单");
  let _0x512c19 = _0x426189["viewport"]["app"];
  if (!_0x512c19["installedConnectionStatus"]) throw Error("连接加工状态检查尚未就绪");
  let _0xae0aa9 =
    _0x4077e3 === void 0x0
      ? _0x592f55["members"]
      : _0x592f55["members"]["filter"]((_0x563fe5) => _0x563fe5["id"] === _0x4077e3);
  for (let _0x4c8f30 of _0x4a9f94["connections"] || [])
    if (
      _0x4c8f30["machining"]?.["some"]((_0x27253d) =>
        _0xae0aa9["some"]((_0x393c90) => _0x393c90["id"] === _0x27253d["ownerEntityId"]),
      )
    ) {
      let _0x1ce8c2 = _0x512c19["installedConnectionStatus"](_0x4a9f94, _0x4c8f30);
      if (_0x1ce8c2["state"] !== "valid")
        throw Error(
          "连接加工\x20" +
            _0x4c8f30["id"] +
            "\x20已失效：" +
            (_0x1ce8c2["reason"] || "加工数据未就绪"),
        );
    }
  let _0x2bfd2c =
      _0x4077e3 === void 0x0
        ? "位置" + _0x592f55["position"] + "-全部" + _0x592f55["quantity"] + "件"
        : _0xae0aa9[0x0]?.["partNumber"] || "位置" + _0x592f55["position"],
    _0xdf18fd = Be((_0x4a9f94["name"] || "工程") + "-" + _0x2bfd2c + "-加工图") + "." + _0x5900df;
  return _0x4310df(_0x4a9f94, {
    format: _0x5900df,
    name: _0xdf18fd,
    generate: () => {
      let _0x163bcd = At(_0x4a9f94, _0x592f55, _0x4077e3, { recipes: _0x40c51d });
      return _0x5900df === "pdf" ? { html: ie(_0x163bcd) } : { data: Zt(_0x163bcd) };
    },
    legacy: (_0x5af398) =>
      _0x5900df === "pdf"
        ? (window["desktop"]?.["exportDrawingPdf"]?.(_0xdf18fd, _0x5af398["html"]) ??
          Promise["reject"](Error("PDF\x20导出需要桌面工作台")))
        : _0x426189["files"]["exportText"](_0xdf18fd, _0x5af398["data"]),
  });
}
async function zn(_0xcab23d, _0x3b3443, _0x28a988, _0x143be0, { recipes: _0x314dba } = {}) {
  if (!(await _0x19e99f(_0x3b3443))) return _0x308571(_0xcab23d, "型材加工图");
  if (!he(_0x3b3443, _0x28a988, _0x143be0, { recipes: _0x314dba }))
    throw Error("当前工程没有该型材的独立加工图；纯攻丝工程在清单说明即可");
  let _0x38178c = Re(_0x3b3443, _0x28a988, _0x143be0, { recipes: _0x314dba }),
    _0x78150e = URL["createObjectURL"](
      new Blob([_0x38178c], { type: "image/svg+xml;charset=utf-8" }),
    ),
    _0x278efe = document["createElement"]("dialog"),
    _0x262951 = document["createElement"]("img"),
    _0x11d1c1 = document["createElement"]("p"),
    _0x561717 = document["createElement"]("div");
  ((_0x278efe["style"]["cssText"] = "width:min(1120px,96vw);max-height:90vh;padding:12px"),
    (_0x262951["src"] = _0x78150e),
    (_0x262951["alt"] = "所选型材加工图"),
    (_0x262951["style"]["cssText"] = "display:block;width:100%;height:auto;background:#fff"),
    (_0x561717["className"] = "dialog-buttons"));
  for (let _0x5571d7 of ["pdf", "dxf"]) {
    let _0x56f2e5 = document["createElement"]("button");
    ((_0x56f2e5["type"] = "button"),
      (_0x56f2e5["textContent"] = "导出\x20" + _0x5571d7["toUpperCase"]()),
      (_0x56f2e5["onclick"] = async () => {
        try {
          ((_0x56f2e5["disabled"] = !0x0),
            await Oe(_0xcab23d, _0x3b3443, _0x28a988, _0x143be0, {
              recipes: _0x314dba,
              format: _0x5571d7,
            }),
            (_0x11d1c1["textContent"] = ""));
        } catch (_0x782890) {
          _0x11d1c1["textContent"] = "导出失败：" + _0x782890["message"];
        } finally {
          _0x56f2e5["disabled"] = !0x1;
        }
      }),
      _0x561717["append"](_0x56f2e5));
  }
  let _0x24a424 = document["createElement"]("button");
  ((_0x24a424["type"] = "button"),
    (_0x24a424["textContent"] = "关闭"),
    (_0x24a424["onclick"] = () => _0x278efe["close"]()),
    _0x561717["append"](_0x24a424));
  let _0x117e3b = document["createElement"]("header");
  ((_0x117e3b["textContent"] = "型材加工图"),
    _0x278efe["append"](_0x117e3b, _0x262951, _0x11d1c1, _0x561717));
  let _0x49ba15 = _0xcab23d["on"]("project-context", () => {
    _0x278efe["open"] && _0x278efe["close"]();
  });
  (_0x278efe["addEventListener"]("close", () => {
    (_0x49ba15(), _0x2239d2(), URL["revokeObjectURL"](_0x78150e), _0x278efe["remove"]());
  }),
    (_0x278efe["dataset"]["modal"] = "false"));
  let _0x5c208c = _0x21aa0a(_0x278efe, "型材加工图");
  _0x278efe["show"]();
  let _0x2239d2 = _0x5c208c ? () => {} : _0x3b1d40(_0x278efe, _0x117e3b);
  return _0x278efe;
}
export {
  ue as a,
  Dt as b,
  at as c,
  oe as d,
  Zt as e,
  ie as f,
  an as g,
  dn as h,
  mn as i,
  pn as j,
  vt as k,
  de as l,
  Mt as m,
  De as n,
  Fe as o,
  Ne as p,
  Ie as q,
  hn as r,
  He as s,
  Pe as t,
  he as u,
  qe as v,
  Dn as w,
  Fn as x,
  Nn as y,
  Oe as z,
  zn as A,
};
