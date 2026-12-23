import { b as _0x440efa } from "./chunk-X7UXPP6E.js";
import "./chunk-GISH4TRA.js";
import { a as _0x418f07 } from "./chunk-FDZ32DBG.js";
import "./chunk-IKMDM3HU.js";
import * as _0x5a53b8 from "three";
var $ = (_0x53c0f7) => {
    if (!Number["isFinite"](_0x53c0f7) || Math["abs"](_0x53c0f7) < 1e-9) return "0.";
    let _0x456fce = _0x53c0f7["toFixed"](0x9)["replace"](/0+$/, "");
    return (_0x456fce === "-0." && (_0x456fce = "0."), _0x456fce);
  },
  ae = (_0x477aa5, _0x1960ff = "Part") =>
    String(_0x477aa5 || "")
      ["replace"](/[^\x20-\x7E]/g, "\x20")
      ["replace"](/'/g, "\x27\x27")
      ["replace"](/\s+/g, "_")
      ["replace"](/^_+|_+$/g, "")
      ["slice"](0x0, 0x50) || _0x1960ff,
  le = (_0x30d7fe) =>
    String(_0x30d7fe ?? "")["replace"](
      /[&<>"']/g,
      (_0x29741a) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&#39;" })[_0x29741a],
    );
function Ie(_0x5542ff) {
  let _0x4d701a = [],
    _0x2128a3 = new _0x5a53b8["Vector3"]();
  for (let _0x3be1a3 of _0x5542ff["entities"] || []) {
    if (_0x3be1a3["hidden"] || !["component", "panel", "face"]["includes"](_0x3be1a3["type"]))
      continue;
    let _0x590fdf = _0x418f07(_0x3be1a3, _0x5542ff),
      _0x199c86 = _0x590fdf["determinant"]() < 0x0,
      _0x4125c3 = _0x3be1a3["partNumber"]
        ? _0x3be1a3["partNumber"] + "_" + (_0x3be1a3["name"] || _0x3be1a3["type"])
        : _0x3be1a3["name"] || _0x3be1a3["type"],
      _0x344a40 =
        _0x3be1a3["color"] ||
        (_0x3be1a3["type"] === "component"
          ? _0x5542ff["definitions"][_0x3be1a3["componentId"]]?.["color"]
          : "#cbd5e1") ||
        "#cbd5e1";
    if (_0x3be1a3["type"] === "component") {
      let _0x3c118b = _0x5542ff["definitions"][_0x3be1a3["componentId"]],
        _0x58ebb5 = _0x3c118b?.["meshData"];
      if (!_0x58ebb5?.["parts"]?.["length"]) continue;
      let _0x516077 = _0x3c118b["kind"] === "profile",
        _0x544aae = (_0x516077 && _0x58ebb5["baseLength"]) || 0x1,
        _0x5723f = [],
        _0x35699b = [],
        _0x37b049 = 0x0;
      for (let _0x2c7c4c of _0x58ebb5["parts"]) {
        let _0x235e59 = _0x2c7c4c["positions"],
          _0x1e7300 = _0x2c7c4c["indices"];
        if (!_0x235e59?.["length"] || !_0x1e7300?.["length"]) continue;
        let _0x5a4f78 = Math["floor"](_0x235e59["length"] / 0x3);
        for (let _0x22d023 = 0x0; _0x22d023 < _0x5a4f78; _0x22d023++)
          (_0x2128a3["set"](
            _0x235e59[_0x22d023 * 0x3],
            _0x235e59[_0x22d023 * 0x3 + 0x1],
            _0x516077
              ? _0x235e59[_0x22d023 * 0x3 + 0x2] / _0x544aae
              : _0x235e59[_0x22d023 * 0x3 + 0x2],
          )["applyMatrix4"](_0x590fdf),
            _0x5723f["push"](_0x2128a3["x"], _0x2128a3["y"], _0x2128a3["z"]));
        for (let _0x34780e = 0x0; _0x34780e < _0x1e7300["length"]; _0x34780e += 0x3)
          _0x199c86
            ? _0x35699b["push"](
                _0x37b049 + _0x1e7300[_0x34780e],
                _0x37b049 + _0x1e7300[_0x34780e + 0x2],
                _0x37b049 + _0x1e7300[_0x34780e + 0x1],
              )
            : _0x35699b["push"](
                _0x37b049 + _0x1e7300[_0x34780e],
                _0x37b049 + _0x1e7300[_0x34780e + 0x1],
                _0x37b049 + _0x1e7300[_0x34780e + 0x2],
              );
        _0x37b049 += _0x5a4f78;
      }
      _0x35699b["length"] &&
        _0x4d701a["push"]({
          name: _0x4125c3,
          color: _0x344a40,
          positions: _0x5723f,
          indices: _0x35699b,
        });
    } else {
      let _0x108abf =
          _0x3be1a3["type"] === "panel"
            ? {
                type: "face",
                polygon: [
                  [0x0, 0x0],
                  [_0x3be1a3["size"][0x0], 0x0],
                  [_0x3be1a3["size"][0x0], _0x3be1a3["size"][0x1]],
                  [0x0, _0x3be1a3["size"][0x1]],
                ],
                depth: _0x3be1a3["size"][0x2],
                pegboard: _0x3be1a3["pegboard"],
              }
            : _0x3be1a3,
        _0x1e9b4c;
      try {
        _0x1e9b4c = _0x440efa(_0x108abf);
      } catch {
        continue;
      }
      try {
        let _0x3a9e18 = _0x1e9b4c["getAttribute"]("position"),
          _0xd5b004 = _0x1e9b4c["getIndex"](),
          _0x313856 = [],
          _0x8bfea7 = [];
        for (let _0x380432 = 0x0; _0x380432 < _0x3a9e18["count"]; _0x380432++)
          (_0x2128a3["fromBufferAttribute"](_0x3a9e18, _0x380432)["applyMatrix4"](_0x590fdf),
            _0x313856["push"](_0x2128a3["x"], _0x2128a3["y"], _0x2128a3["z"]));
        if (_0xd5b004) {
          for (let _0x2c746d = 0x0; _0x2c746d < _0xd5b004["count"]; _0x2c746d += 0x3)
            _0x199c86
              ? _0x8bfea7["push"](
                  _0xd5b004["getX"](_0x2c746d),
                  _0xd5b004["getX"](_0x2c746d + 0x2),
                  _0xd5b004["getX"](_0x2c746d + 0x1),
                )
              : _0x8bfea7["push"](
                  _0xd5b004["getX"](_0x2c746d),
                  _0xd5b004["getX"](_0x2c746d + 0x1),
                  _0xd5b004["getX"](_0x2c746d + 0x2),
                );
        } else {
          for (let _0x2210ff = 0x0; _0x2210ff < _0x3a9e18["count"]; _0x2210ff += 0x3)
            _0x199c86
              ? _0x8bfea7["push"](_0x2210ff, _0x2210ff + 0x2, _0x2210ff + 0x1)
              : _0x8bfea7["push"](_0x2210ff, _0x2210ff + 0x1, _0x2210ff + 0x2);
        }
        _0x8bfea7["length"] &&
          _0x4d701a["push"]({
            name: _0x4125c3,
            color: _0x344a40,
            positions: _0x313856,
            indices: _0x8bfea7,
          });
      } finally {
        _0x1e9b4c["dispose"]();
      }
    }
  }
  return _0x4d701a;
}
function ge(_0x3281c6) {
  let _0x583224 = Ie(_0x3281c6);
  if (!_0x583224["length"]) throw Error("当前工程没有可导出的\x203D\x20实体");
  let _0x2b0826 = [],
    _0x496fa4 = 0x1,
    _0x3d1829 = (_0x571c5c) => {
      let _0x4f906a = _0x496fa4++;
      return (_0x2b0826["push"]("#" + _0x4f906a + "=" + _0x571c5c + ";"), _0x4f906a);
    },
    _0x59785b = ae(_0x3281c6["name"], "Junchen_Assembly"),
    _0xf5f1fc = new Date()["toISOString"]()["slice"](0x0, 0x13),
    _0x2e184b = [
      "ISO-10303-21;",
      "HEADER;",
      "FILE_DESCRIPTION((\x27Junchen\x20Studio\x20CAD\x20Export\x27),\x272;1\x27);",
      "FILE_NAME(\x27" +
        _0x59785b +
        ".step\x27,\x27" +
        _0xf5f1fc +
        "\x27,(\x27Junchen\x27),(\x27Junchen\x20Studio\x27),\x27Junchen\x20Studio\x20STEP\x20Exporter\x201.0\x27,\x27Junchen\x20Studio\x27,\x27\x27);",
      "FILE_SCHEMA((\x27AUTOMOTIVE_DESIGN\x20{\x201\x200\x2010303\x20214\x201\x201\x201\x201\x20}\x27));",
      "ENDSEC;",
      "DATA;",
    ],
    _0x466605 = _0x3d1829(
      "APPLICATION_CONTEXT(\x27core\x20data\x20for\x20automotive\x20mechanical\x20design\x20processes\x27)",
    );
  _0x3d1829(
    "APPLICATION_PROTOCOL_DEFINITION(\x27international\x20standard\x27,\x27automotive_design\x27,2000,#" +
      _0x466605 +
      ")",
  );
  let _0x44bd19 = _0x3d1829("PRODUCT_CONTEXT(\x27\x27,#" + _0x466605 + ",\x27mechanical\x27)"),
    _0x5616d4 = _0x3d1829(
      "PRODUCT_DEFINITION_CONTEXT(\x27part\x20definition\x27,#" + _0x466605 + ",\x27design\x27)",
    ),
    _0x1048e6 = _0x3d1829("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),
    _0x8913b8 = _0x3d1829("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),
    _0x35cb86 = _0x3d1829("(NAMED_UNIT(*)SOLID_ANGLE_UNIT()SI_UNIT($,.STERADIAN.))"),
    _0x37a49f = _0x3d1829(
      "UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-05),#" +
        _0x1048e6 +
        ",\x27distance_accuracy_value\x27,\x27confusion\x20accuracy\x27)",
    ),
    _0x204ca0 = _0x3d1829(
      "(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#" +
        _0x37a49f +
        "))GLOBAL_UNIT_ASSIGNED_CONTEXT((#" +
        _0x1048e6 +
        ",#" +
        _0x8913b8 +
        ",#" +
        _0x35cb86 +
        "))REPRESENTATION_CONTEXT(\x27Context3D\x27,\x273D\x20Context\x20with\x20UNIT\x20and\x20UNCERTAINTY\x27))",
    ),
    _0x2b3548 = _0x3d1829("CARTESIAN_POINT(\x27\x27,(0.,0.,0.))"),
    _0x32f177 = _0x3d1829("DIRECTION(\x27\x27,(0.,0.,1.))"),
    _0x8e318e = _0x3d1829("DIRECTION(\x27\x27,(1.,0.,0.))"),
    _0x2a27cb = _0x3d1829(
      "AXIS2_PLACEMENT_3D(\x27\x27,#" + _0x2b3548 + ",#" + _0x32f177 + ",#" + _0x8e318e + ")",
    ),
    _0x335e9b = [],
    _0x384417 = new _0x5a53b8["Vector3"](),
    _0x1ef4bf = new _0x5a53b8["Vector3"](),
    _0x2881dc = new _0x5a53b8["Vector3"](),
    _0x26a7e6 = new _0x5a53b8["Vector3"](),
    _0x10073c = new _0x5a53b8["Vector3"](),
    _0x2ef93a = new _0x5a53b8["Vector3"]();
  for (let _0x475dcd = 0x0; _0x475dcd < _0x583224["length"]; _0x475dcd++) {
    let _0x578391 = _0x583224[_0x475dcd],
      _0x672126 = _0x578391["positions"],
      _0x413761 = _0x578391["indices"],
      _0xb11fdf = new Map(),
      _0x3d5bf3 = [],
      _0x446781 = [],
      _0x18b743 = [],
      _0x242361 = Math["floor"](_0x672126["length"] / 0x3);
    for (let _0x34f08e = 0x0; _0x34f08e < _0x242361; _0x34f08e++) {
      let _0x907578 = _0x672126[_0x34f08e * 0x3],
        _0x5814bd = _0x672126[_0x34f08e * 0x3 + 0x1],
        _0x5f320b = _0x672126[_0x34f08e * 0x3 + 0x2],
        _0x124c50 =
          Math["round"](_0x907578 * 0x2710) +
          "," +
          Math["round"](_0x5814bd * 0x2710) +
          "," +
          Math["round"](_0x5f320b * 0x2710),
        _0x1ffb9b = _0xb11fdf["get"](_0x124c50);
      if (!_0x1ffb9b) {
        let _0x7551ef = _0x3d1829(
          "CARTESIAN_POINT(\x27\x27,(" +
            $(_0x907578) +
            "," +
            $(_0x5814bd) +
            "," +
            $(_0x5f320b) +
            "))",
        );
        ((_0x1ffb9b = {
          vid: _0x3d1829("VERTEX_POINT(\x27\x27,#" + _0x7551ef + ")"),
          ptId: _0x7551ef,
          coord: [_0x907578, _0x5814bd, _0x5f320b],
        }),
          _0xb11fdf["set"](_0x124c50, _0x1ffb9b));
      }
      (_0x3d5bf3["push"](_0x1ffb9b["vid"]),
        _0x446781["push"](_0x1ffb9b["ptId"]),
        _0x18b743["push"](_0x1ffb9b["coord"]));
    }
    let _0x109c44 = new Map(),
      _0x27e027 = (_0x2ca649, _0x5313f0) => {
        let _0x302465 = _0x3d5bf3[_0x2ca649],
          _0x12a5d0 = _0x3d5bf3[_0x5313f0];
        if (_0x302465 === _0x12a5d0) return null;
        let _0x4a0ab9 = _0x302465 < _0x12a5d0,
          _0x2e6cbb = _0x4a0ab9 ? _0x302465 + ":" + _0x12a5d0 : _0x12a5d0 + ":" + _0x302465,
          _0x612ba0 = _0x109c44["get"](_0x2e6cbb);
        if (!_0x612ba0) {
          let _0x381878 = _0x4a0ab9 ? _0x2ca649 : _0x5313f0,
            _0x1a2374 = _0x4a0ab9 ? _0x5313f0 : _0x2ca649,
            _0x1479f1 = _0x18b743[_0x381878],
            _0x374e35 = _0x18b743[_0x1a2374],
            _0x4cead8 = _0x374e35[0x0] - _0x1479f1[0x0],
            _0x3bbf10 = _0x374e35[0x1] - _0x1479f1[0x1],
            _0x40568d = _0x374e35[0x2] - _0x1479f1[0x2],
            _0x3f819b = Math["hypot"](_0x4cead8, _0x3bbf10, _0x40568d);
          if (_0x3f819b < 1e-9) return null;
          let _0x35e7a2 = _0x3d1829(
              "DIRECTION(\x27\x27,(" +
                $(_0x4cead8 / _0x3f819b) +
                "," +
                $(_0x3bbf10 / _0x3f819b) +
                "," +
                $(_0x40568d / _0x3f819b) +
                "))",
            ),
            _0x7175b3 = _0x3d1829("VECTOR(\x27\x27,#" + _0x35e7a2 + ",1.)"),
            _0x12eee5 = _0x3d1829(
              "LINE(\x27\x27,#" + _0x446781[_0x381878] + ",#" + _0x7175b3 + ")",
            );
          ((_0x612ba0 = _0x3d1829(
            "EDGE_CURVE(\x27\x27,#" +
              (_0x4a0ab9 ? _0x302465 : _0x12a5d0) +
              ",#" +
              (_0x4a0ab9 ? _0x12a5d0 : _0x302465) +
              ",#" +
              _0x12eee5 +
              ",.T.)",
          )),
            _0x109c44["set"](_0x2e6cbb, _0x612ba0));
        }
        return _0x3d1829(
          "ORIENTED_EDGE(\x27\x27,*,*,#" + _0x612ba0 + "," + (_0x4a0ab9 ? ".T." : ".F.") + ")",
        );
      },
      _0x34100d = [];
    for (let _0x525d57 = 0x0; _0x525d57 < _0x413761["length"]; _0x525d57 += 0x3) {
      let _0x305311 = _0x413761[_0x525d57],
        _0x197dfe = _0x413761[_0x525d57 + 0x1],
        _0xb490c6 = _0x413761[_0x525d57 + 0x2],
        _0x4464ea = _0x18b743[_0x305311],
        _0x924861 = _0x18b743[_0x197dfe],
        _0x606e94 = _0x18b743[_0xb490c6];
      (_0x384417["set"](_0x4464ea[0x0], _0x4464ea[0x1], _0x4464ea[0x2]),
        _0x1ef4bf["set"](_0x924861[0x0], _0x924861[0x1], _0x924861[0x2]),
        _0x2881dc["set"](_0x606e94[0x0], _0x606e94[0x1], _0x606e94[0x2]),
        _0x26a7e6["subVectors"](_0x1ef4bf, _0x384417),
        _0x10073c["subVectors"](_0x2881dc, _0x384417),
        _0x2ef93a["crossVectors"](_0x26a7e6, _0x10073c));
      let _0x146328 = _0x2ef93a["length"]();
      if (_0x146328 < 1e-10) continue;
      _0x2ef93a["divideScalar"](_0x146328);
      let _0x2b4b40 = _0x27e027(_0x305311, _0x197dfe),
        _0x5d81bb = _0x27e027(_0x197dfe, _0xb490c6),
        _0x24a571 = _0x27e027(_0xb490c6, _0x305311);
      if (!_0x2b4b40 || !_0x5d81bb || !_0x24a571) continue;
      let _0x1ae135 = _0x26a7e6["clone"]()["normalize"](),
        _0x2a66ba = _0x3d1829(
          "DIRECTION(\x27\x27,(" +
            $(_0x2ef93a["x"]) +
            "," +
            $(_0x2ef93a["y"]) +
            "," +
            $(_0x2ef93a["z"]) +
            "))",
        ),
        _0x1fe08a = _0x3d1829(
          "DIRECTION(\x27\x27,(" +
            $(_0x1ae135["x"]) +
            "," +
            $(_0x1ae135["y"]) +
            "," +
            $(_0x1ae135["z"]) +
            "))",
        ),
        _0x5e8d5a = _0x3d1829(
          "AXIS2_PLACEMENT_3D(\x27\x27,#" +
            _0x446781[_0x305311] +
            ",#" +
            _0x2a66ba +
            ",#" +
            _0x1fe08a +
            ")",
        ),
        _0x3c67b2 = _0x3d1829("PLANE(\x27\x27,#" + _0x5e8d5a + ")"),
        _0xfb62dd = _0x3d1829(
          "EDGE_LOOP(\x27\x27,(#" + _0x2b4b40 + ",#" + _0x5d81bb + ",#" + _0x24a571 + "))",
        ),
        _0x302a87 = _0x3d1829("FACE_OUTER_BOUND(\x27\x27,#" + _0xfb62dd + ",.T.)");
      _0x34100d["push"](
        _0x3d1829("ADVANCED_FACE(\x27\x27,(#" + _0x302a87 + "),#" + _0x3c67b2 + ",.T.)"),
      );
    }
    if (_0x34100d["length"]) {
      let _0x2621e3 = _0x3d1829(
        "CLOSED_SHELL(\x27\x27,(" +
          _0x34100d["map"]((_0x492996) => "#" + _0x492996)["join"](",") +
          "))",
      );
      _0x335e9b["push"](
        _0x3d1829(
          "MANIFOLD_SOLID_BREP(\x27" +
            ae(_0x578391["name"], "Part_" + (_0x475dcd + 0x1)) +
            "\x27,#" +
            _0x2621e3 +
            ")",
        ),
      );
    }
  }
  if (!_0x335e9b["length"]) throw Error("未生成有效的\x20STEP\x20几何面");
  let _0x1af506 = _0x3d1829(
    "PRODUCT(\x27" + _0x59785b + "\x27,\x27" + _0x59785b + "\x27,\x27\x27,(#" + _0x44bd19 + "))",
  );
  _0x3d1829("PRODUCT_RELATED_PRODUCT_CATEGORY(\x27part\x27,\x27\x27,(#" + _0x1af506 + "))");
  let _0x22d6c7 = _0x3d1829("PRODUCT_DEFINITION_FORMATION(\x27\x27,\x27\x27,#" + _0x1af506 + ")"),
    _0x4f45b0 = _0x3d1829(
      "PRODUCT_DEFINITION(\x27design\x27,\x27\x27,#" + _0x22d6c7 + ",#" + _0x5616d4 + ")",
    ),
    _0x29e569 = _0x3d1829("PRODUCT_DEFINITION_SHAPE(\x27\x27,\x27\x27,#" + _0x4f45b0 + ")"),
    _0x3533d0 = _0x3d1829(
      "ADVANCED_BREP_SHAPE_REPRESENTATION(\x27" +
        _0x59785b +
        "\x27,(#" +
        _0x2a27cb +
        "," +
        _0x335e9b["map"]((_0x4a58f2) => "#" + _0x4a58f2)["join"](",") +
        "),#" +
        _0x204ca0 +
        ")",
    );
  return (
    _0x3d1829("SHAPE_DEFINITION_REPRESENTATION(#" + _0x29e569 + ",#" + _0x3533d0 + ")"),
    [..._0x2e184b, ..._0x2b0826, "ENDSEC;", "END-ISO-10303-21;", ""]["join"]("\x0a")
  );
}
var ue = new _0x5a53b8["Matrix4"]()["set"](
    0x1,
    0x0,
    0x0,
    0x0,
    0x0,
    0x0,
    -0x1,
    0x0,
    0x0,
    0x1,
    0x0,
    0x0,
    0x0,
    0x0,
    0x0,
    0x1,
  ),
  pe = ue["clone"]()["invert"](),
  z = (_0x597d5f) => {
    if (!Number["isFinite"](_0x597d5f) || Math["abs"](_0x597d5f) < 1e-7) return "0.0";
    let _0x3df392 = String(Number(_0x597d5f["toFixed"](0x6)));
    return _0x3df392["includes"](".") || _0x3df392["includes"]("e") || _0x3df392["includes"]("E")
      ? _0x3df392
      : _0x3df392 + ".0";
  },
  _e = (_0x59630c) => {
    let _0x1acda0 = _0x59630c["elements"];
    return [
      _0x1acda0[0x0],
      _0x1acda0[0x4],
      _0x1acda0[0x8],
      _0x1acda0[0xc],
      _0x1acda0[0x1],
      _0x1acda0[0x5],
      _0x1acda0[0x9],
      _0x1acda0[0xd],
      _0x1acda0[0x2],
      _0x1acda0[0x6],
      _0x1acda0[0xa],
      _0x1acda0[0xe],
      0x0,
      0x0,
      0x0,
      0x1,
    ]
      ["map"](z)
      ["join"](",");
  };
function Ne(_0x2dcb0e) {
  let _0x58c64e = String(_0x2dcb0e?.["abstractId"] || "")
    ["trim"]()
    ["replace"](/-PUBLIC-/gi, "-");
  if (/^PROF\d+-/i["test"](_0x58c64e) && !/JLCFA|CUSTOM/i["test"](_0x58c64e)) return _0x58c64e;
  let _0x38d1fd = Math["round"](Number(_0x2dcb0e?.["bounds"]?.["size"]?.[0x0] || 0x0)),
    _0x2806e0 = Math["round"](Number(_0x2dcb0e?.["bounds"]?.["size"]?.[0x1] || 0x0)),
    _0x527236 = Math["min"](_0x38d1fd, _0x2806e0),
    _0x12ed9c = Math["max"](_0x38d1fd, _0x2806e0);
  return _0x527236 === 0x14 && _0x12ed9c === 0x14
    ? "PROF20-2020"
    : _0x527236 === 0x14 && _0x12ed9c === 0x28
      ? "PROF20-2040"
      : _0x527236 === 0x1e && _0x12ed9c === 0x1e
        ? "PROF30-3030L"
        : _0x527236 === 0x1e && _0x12ed9c === 0x3c
          ? "PROF30-3060L"
          : _0x527236 === 0x28 && _0x12ed9c === 0x28
            ? "PROF40-4040L"
            : _0x527236 === 0x28 && _0x12ed9c === 0x50
              ? "PROF40-4080L"
              : _0x527236 === 0x50 && _0x12ed9c === 0x50
                ? "PROF40-8080L"
                : "PROF30-3030L";
}
function de(_0x546f9a, _0x43cc39) {
  let _0x2f86d6 = _0x546f9a["materialId"]
      ? _0x43cc39["materials"]?.[_0x546f9a["materialId"]]?.["color"]
      : null,
    _0xf5937d = String(_0x546f9a["color"] || _0x2f86d6 || "")["trim"]();
  return /^#[0-9a-f]{6}$/i["test"](_0xf5937d)
    ? "<cust_color>" + _0xf5937d["toLowerCase"]() + "ff</cust_color>"
    : "";
}
function Ce(_0x5bc93e) {
  let _0x19da15 = [],
    _0xe3edab = 0x1;
  for (let _0x4af8d5 of _0x5bc93e["entities"] || [])
    if (!(_0x4af8d5["hidden"] || !["component", "panel", "face"]["includes"](_0x4af8d5["type"]))) {
      if (_0x4af8d5["type"] === "component") {
        let _0xdb4d2c = _0x5bc93e["definitions"][_0x4af8d5["componentId"]];
        if (!_0xdb4d2c || _0xdb4d2c["kind"] !== "profile") continue;
        let _0xab3f17 = _0xe3edab++,
          _0x4eaa44 = Ne(_0xdb4d2c),
          _0x446c5e = _0x4af8d5["position"] || [0x0, 0x0, 0x0],
          _0x432f34 = new _0x5a53b8["Quaternion"](
            ...(_0x4af8d5["quaternion"] || [0x0, 0x0, 0x0, 0x1]),
          )["normalize"](),
          _0x921b15 = new _0x5a53b8["Matrix4"]()["compose"](
            new _0x5a53b8["Vector3"](
              _0x446c5e[0x0] / 0xa,
              _0x446c5e[0x1] / 0xa,
              _0x446c5e[0x2] / 0xa,
            ),
            _0x432f34,
            new _0x5a53b8["Vector3"](0x1, 0x1, 0x1),
          ),
          _0x494036 = pe["clone"]()["multiply"](_0x921b15)["multiply"](ue),
          _0x34493b = _e(_0x494036),
          _0xfcef90 = z(
            Number(_0x4af8d5["length"] || _0xdb4d2c["bounds"]?.["size"]?.[0x2] || 0x64) / 0xa,
          ),
          _0x49e8d9 = z(Number(_0xdb4d2c["bounds"]?.["size"]?.[0x0] || 0x1e) / 0xa),
          _0x5b77cb = z(Number(_0xdb4d2c["bounds"]?.["size"]?.[0x1] || 0x1e) / 0xa),
          _0x3b5c2c = de(_0x4af8d5, _0x5bc93e);
        _0x19da15["push"](
          "<object><height>" +
            _0xfcef90 +
            "</height><width>" +
            _0x49e8d9 +
            "</width><length>" +
            _0x5b77cb +
            "</length><radius_cover_thickness>0.3</radius_cover_thickness><type>Profile</type><id>" +
            _0xab3f17 +
            "</id><name>Profile(" +
            _0xab3f17 +
            ")</name><rotation>" +
            _0x34493b +
            "</rotation><position><Vector3d><x>0.0</x><y>0.0</y><z>0.0</z></Vector3d></position><profile>" +
            le(_0x4eaa44) +
            "</profile>" +
            _0x3b5c2c +
            "<bom_exclude>0</bom_exclude><black_finish>0</black_finish><is_anchored>0</is_anchored><is_conveyor_part>0</is_conveyor_part></object>",
        );
      } else {
        let _0x5ebc59 =
          _0x4af8d5["type"] === "panel"
            ? [
                [0x0, 0x0],
                [_0x4af8d5["size"][0x0], 0x0],
                [_0x4af8d5["size"][0x0], _0x4af8d5["size"][0x1]],
                [0x0, _0x4af8d5["size"][0x1]],
              ]
            : _0x4af8d5["polygon"] || [];
        if (_0x5ebc59["length"] < 0x3) continue;
        let _0x3097d5 = _0xe3edab++,
          _0x4da780 =
            _0x4af8d5["type"] === "panel"
              ? Number(_0x4af8d5["size"]?.[0x2] || 0x4)
              : Number(_0x4af8d5["depth"] || 0x4),
          _0x4cf736 = _0x4af8d5["position"] || [0x0, 0x0, 0x0],
          _0x1a519f = new _0x5a53b8["Quaternion"](
            ...(_0x4af8d5["quaternion"] || [0x0, 0x0, 0x0, 0x1]),
          )["normalize"](),
          _0x1654cd = new _0x5a53b8["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x1a519f),
          _0x511970 = new _0x5a53b8["Vector3"](
            (_0x4cf736[0x0] + (_0x1654cd["x"] * _0x4da780) / 0x2) / 0xa,
            (_0x4cf736[0x1] + (_0x1654cd["y"] * _0x4da780) / 0x2) / 0xa,
            (_0x4cf736[0x2] + (_0x1654cd["z"] * _0x4da780) / 0x2) / 0xa,
          ),
          _0x15f51d = new _0x5a53b8["Matrix4"]()["compose"](
            _0x511970,
            _0x1a519f,
            new _0x5a53b8["Vector3"](0x1, 0x1, 0x1),
          ),
          _0x31cbe8 = pe["clone"]()["multiply"](_0x15f51d),
          _0x207a50 = _e(_0x31cbe8),
          _0x59e744 = _0x5ebc59["map"](
            ([_0x21b6d6, _0x37f414]) =>
              "<Vector3d><x>" +
              z(_0x21b6d6 / 0xa) +
              "</x><y>" +
              z(_0x37f414 / 0xa) +
              "</y><z>0.0</z></Vector3d>",
          )["join"](""),
          _0x5b3264 = de(_0x4af8d5, _0x5bc93e);
        _0x19da15["push"](
          "<object><points_count>" +
            _0x5ebc59["length"] +
            "</points_count><contour>" +
            _0x59e744 +
            "</contour><expanded_points_count>" +
            _0x5ebc59["length"] +
            "</expanded_points_count><expanded_contour>" +
            _0x59e744 +
            "</expanded_contour><pseudo_slots_count>0</pseudo_slots_count><pseudo_slot_list></pseudo_slot_list><pseudo_holes_count>0</pseudo_holes_count><pseudo_hole_list></pseudo_hole_list><custom_mount>0</custom_mount><framed_panel>0</framed_panel><fastener_screw_type>FHSCS</fastener_screw_type><fastener_nut_type>ECO_T_NUT</fastener_nut_type><fastener_step>50.0</fastener_step><fastener_end_offset>6.0</fastener_end_offset><type>Panel</type><id>" +
            _0x3097d5 +
            "</id><name>Panel(" +
            _0x3097d5 +
            ")</name><rotation>" +
            _0x207a50 +
            "</rotation><position><Vector3d><x>0.0</x><y>0.0</y><z>0.0</z></Vector3d></position><profile>PANL_POLY-4.0MM-CL-EU</profile>" +
            _0x5b3264 +
            "<bom_exclude>0</bom_exclude><black_finish>0</black_finish><is_anchored>0</is_anchored><is_conveyor_part>0</is_conveyor_part></object>",
        );
      }
    }
  if (!_0x19da15["length"]) throw Error("当前工程没有可导出的型材或板件");
  let _0x230be4 = le(_0x5bc93e["name"] || "");
  return (
    "<?xml\x20version=\x221.0\x22\x20encoding=\x22UTF-8\x22\x20?>\x0a<scene><version>14</version><software_branch_uid>win_maytec_maycad_64</software_branch_uid><software_version>11.200.00</software_version><isparamsample>0</isparamsample><software_computer_id>963355978840</software_computer_id><software_session_id>1735908474581</software_session_id><settings_market>0</settings_market><settings_vendor_idx>1</settings_vendor_idx><settings_currency>0</settings_currency><settings_bom_lang>0</settings_bom_lang><vendors>MAYTEC</vendors><metric>1</metric><enable_parallels>1</enable_parallels><objects>" +
    _0x19da15["join"]("") +
    "</objects>\x0a<connection_data></connection_data>\x0a<variable_manager></variable_manager><AuthorName><![CDATA[]]></AuthorName><AuthorLastName><![CDATA[]]></AuthorLastName><AuthorEmail><![CDATA[]]></AuthorEmail><AuthorCompany><![CDATA[]]></AuthorCompany><AuthorUUID><![CDATA[{72a69d7e-6691-41a9-ac0b-7eb3b67f9aed}]]></AuthorUUID><design_title><![CDATA[" +
    _0x230be4 +
    "]]></design_title><design_description><![CDATA[]]></design_description><revision_level><![CDATA[]]></revision_level><approved_by><![CDATA[]]></approved_by></scene>\x0a"
  );
}
export { Ie as collectSceneMeshes, Ce as exportMaycadScene, ge as exportStep };
