import * as _0x1396ec from "three";
var o = Object["freeze"]({
  background: "#cdcdca",
  edges: !0x0,
  edgeColor: "#202020",
  edgeOpacity: 0.9,
  grid: !0x1,
  gridSpacingMm: 0x32,
  shadows: !0x1,
  onGround: !0x0,
  onFaces: !0x0,
  sunShading: !0x0,
  light: 0x50,
  dark: 0x32,
  hour: 0xf,
  day: 0xac,
  latitude: 0x1f,
  orbitSpeed: 0.35,
  wheelZoomSpeed: 0.5,
  profileSnapDistance: 0xa,
  autosaveEnabled: !0x0,
  autosaveMinutes: 0x1e,
});
function l(_0x237a4f, _0x34d945 = o) {
  let _0x59023f = { ...o, ..._0x34d945 };
  for (let [_0xe005b9, _0x57b845] of Object["entries"](_0x237a4f || {}))
    if (_0xe005b9 in o) {
      if (typeof o[_0xe005b9] == "boolean")
        typeof _0x57b845 == "boolean" && (_0x59023f[_0xe005b9] = _0x57b845);
      else {
        if (typeof o[_0xe005b9] == "string")
          /^#[a-f\d]{6}$/i["test"](_0x57b845) && (_0x59023f[_0xe005b9] = _0x57b845);
        else {
          let _0x60ed76 = {
            orbitSpeed: [0.05, 0x2],
            wheelZoomSpeed: [0.1, 0x2],
            profileSnapDistance: [0x0, 0x14],
            gridSpacingMm: [0x1, 0x3e8],
            edgeOpacity: [0x0, 0x1],
            light: [0x0, 0x64],
            dark: [0x0, 0x64],
            hour: [0x0, 0x18],
            day: [0x1, 0x16d],
            latitude: [-0x55, 0x55],
            autosaveMinutes: [0x1, 0x5a0],
          };
          if (Number["isFinite"](_0x57b845)) {
            let [_0x1a3f9f, _0x1c2f18] = _0x60ed76[_0xe005b9];
            _0x59023f[_0xe005b9] = Math["max"](_0x1a3f9f, Math["min"](_0x1c2f18, _0x57b845));
          }
        }
      }
    }
  return _0x59023f;
}
function c(_0x48b297) {
  let _0x4048db = Math["PI"] / 0xb4,
    _0x4e61e2 =
      23.44 * _0x4048db * Math["sin"]((0x2 * Math["PI"] * (0x11c + _0x48b297["day"])) / 0x16d),
    _0xf603cb = _0x48b297["latitude"] * _0x4048db,
    _0x1eef19 = (_0x48b297["hour"] - 0xc) * 0xf * _0x4048db;
  return new _0x1396ec["Vector3"](
    -Math["cos"](_0x4e61e2) * Math["sin"](_0x1eef19),
    Math["cos"](_0xf603cb) * Math["sin"](_0x4e61e2) -
      Math["sin"](_0xf603cb) * Math["cos"](_0x4e61e2) * Math["cos"](_0x1eef19),
    Math["sin"](_0xf603cb) * Math["sin"](_0x4e61e2) +
      Math["cos"](_0xf603cb) * Math["cos"](_0x4e61e2) * Math["cos"](_0x1eef19),
  )["normalize"]();
}
var d = class {
  constructor(_0x9d4b97) {
    ((this["view"] = _0x9d4b97),
      (this["settings"] = { ...o }),
      (this["pending"] = null),
      (this["bounds"] = new _0x1396ec["Box3"]()),
      (this["center"] = new _0x1396ec["Vector3"]()),
      (this["radius"] = 0x3e8));
    for (let _0x4c4278 of _0x9d4b97["scene"]["children"]["filter"](
      (_0x28f0d2) => _0x28f0d2["isLight"],
    ))
      _0x9d4b97["scene"]["remove"](_0x4c4278);
    ((this["ambient"] = new _0x1396ec["AmbientLight"](0xffffff, 1.1)),
      (this["sun"] = new _0x1396ec["DirectionalLight"](0xffffff, 1.8)),
      (this["sun"]["castShadow"] = !0x0),
      this["sun"]["shadow"]["mapSize"]["set"](0x800, 0x800),
      (this["sun"]["shadow"]["bias"] = -0.00002),
      (this["sun"]["shadow"]["normalBias"] = 0.25),
      (_0x9d4b97["renderer"]["shadowMap"]["enabled"] = !0x0),
      (_0x9d4b97["renderer"]["shadowMap"]["type"] = _0x1396ec["PCFShadowMap"]),
      (_0x9d4b97["renderer"]["shadowMap"]["autoUpdate"] = !0x1),
      (_0x9d4b97["renderer"]["shadowMap"]["needsUpdate"] = !0x0),
      (this["ground"] = new _0x1396ec["Mesh"](
        new _0x1396ec["PlaneGeometry"](0x1, 0x1),
        new _0x1396ec["ShadowMaterial"]({ opacity: 0.28, depthWrite: !0x1 }),
      )),
      (this["ground"]["position"]["z"] = -0.05),
      (this["ground"]["receiveShadow"] = !0x0),
      _0x9d4b97["scene"]["add"](
        this["ambient"],
        this["sun"],
        this["sun"]["target"],
        this["ground"],
      ),
      this["set"]({}, !0x1));
  }
  ["snapshot"]() {
    return { ...this["settings"] };
  }
  async ["load"]() {
    try {
      let _0x2fa4fc = window["desktop"]
        ? await window["desktop"]["readViewSettings"]()
        : JSON["parse"](localStorage["getItem"]("alu-view-style") || "null");
      this["set"](_0x2fa4fc || {}, !0x1);
    } catch (_0x1c75e2) {
      this["view"]["app"]["ui"]["message"](
        "显示设置读取失败，使用默认值：" + _0x1c75e2["message"],
        !0x0,
      );
    }
  }
  ["set"](_0x4d47d5, _0x51dcde = !0x0) {
    this["settings"] = l(_0x4d47d5, this["settings"]);
    let _0x1de35a = this["settings"],
      _0x5008a6 = this["view"];
    return (
      _0x5008a6["scene"]["background"]["set"](_0x1de35a["background"]),
      (_0x5008a6["grid"]["visible"] = _0x1de35a["grid"]),
      (_0x5008a6["renderer"]["shadowMap"]["enabled"] = _0x1de35a["shadows"]),
      ("autosaveEnabled" in _0x4d47d5 || "autosaveMinutes" in _0x4d47d5) &&
        _0x5008a6["app"]["autosave"]?.["set"](_0x1de35a),
      (this["ambient"]["intensity"] = 0.35 + (_0x1de35a["dark"] / 0x64) * 1.7),
      (this["sun"]["intensity"] = 0.3 + (_0x1de35a["light"] / 0x64) * 1.8),
      (this["ground"]["visible"] = _0x1de35a["shadows"] && _0x1de35a["onGround"]),
      (this["ground"]["material"]["opacity"] = 0.65 - _0x1de35a["dark"] * 0.0045),
      this["applyObjects"](),
      _0x5008a6["paintSelection"](),
      this["updateShadowBounds"](),
      (_0x5008a6["renderer"]["shadowMap"]["needsUpdate"] = !0x0),
      _0x5008a6["requestRender"]?.(),
      "profileSnapDistance" in _0x4d47d5 && _0x5008a6["syncContacts"](),
      "gridSpacingMm" in _0x4d47d5 && _0x5008a6["grid"]["update"](),
      _0x51dcde &&
        (clearTimeout(this["pending"]),
        (this["pending"] = setTimeout(async () => {
          try {
            window["desktop"]
              ? await window["desktop"]["writeViewSettings"](this["settings"])
              : localStorage["setItem"]("alu-view-style", JSON["stringify"](this["settings"]));
          } catch (_0x117e3c) {
            _0x5008a6["app"]["ui"]["message"]("显示设置保存失败：" + _0x117e3c["message"], !0x0);
          }
        }, 0xfa))),
      this["snapshot"]()
    );
  }
  ["applyObjects"]() {
    let _0x30346e = this["settings"];
    for (let _0x232882 of this["view"]["objects"]["values"]())
      _0x232882["traverse"]((_0x8eff37) => {
        _0x8eff37["isMesh"] && !_0x8eff37["isLineSegments2"]
          ? ((_0x8eff37["castShadow"] = _0x30346e["shadows"]),
            (_0x8eff37["receiveShadow"] = _0x30346e["shadows"] && _0x30346e["onFaces"]),
            _0x8eff37["userData"]["sourceColor"] ||
              (_0x8eff37["userData"]["sourceColor"] = _0x8eff37["material"]["color"]?.["clone"]()),
            _0x8eff37["userData"]["sourceColor"] &&
              _0x8eff37["material"]["color"] &&
              _0x8eff37["material"]["color"]["copy"](_0x8eff37["userData"]["sourceColor"]))
          : _0x8eff37["userData"]["displayEdge"] &&
            ((_0x8eff37["visible"] = _0x30346e["edges"]),
            _0x8eff37["material"]["color"]["set"](_0x30346e["edgeColor"]),
            (_0x8eff37["material"]["transparent"] = _0x30346e["edgeOpacity"] < 0x1),
            (_0x8eff37["material"]["opacity"] = _0x30346e["edgeOpacity"]),
            (_0x8eff37["material"]["linewidth"] = _0x8eff37["userData"]["edgeWidth"] || 1.05),
            (_0x8eff37["material"]["needsUpdate"] = !0x0));
      });
  }
  ["updateShadowBounds"]() {
    this["bounds"]["makeEmpty"]();
    for (let _0x23dd9e of this["view"]["objects"]["values"]())
      _0x23dd9e["visible"] &&
        !_0x23dd9e["userData"]["auxiliary"] &&
        this["bounds"]["expandByObject"](_0x23dd9e);
    this["bounds"]["isEmpty"]()
      ? (this["center"]["set"](0x0, 0x0, 0xc8), (this["radius"] = 0x3e8))
      : (this["bounds"]["getCenter"](this["center"]),
        (this["radius"] = Math["max"](
          this["bounds"]["getSize"](new _0x1396ec["Vector3"]())["length"](),
          0x64,
        )));
    let _0x245388 = this["radius"],
      _0x482076 = this["sun"]["shadow"]["camera"];
    ((_0x482076["left"] = _0x482076["bottom"] = -_0x245388),
      (_0x482076["right"] = _0x482076["top"] = _0x245388),
      (_0x482076["near"] = 0.1),
      (_0x482076["far"] = _0x245388 * 0x8),
      _0x482076["updateProjectionMatrix"](),
      this["ground"]["position"]["set"](this["center"]["x"], this["center"]["y"], -0.05),
      this["ground"]["scale"]["set"](_0x245388 * 0x8, _0x245388 * 0x8, 0x1),
      this["beforeRender"](),
      (this["view"]["renderer"]["shadowMap"]["needsUpdate"] = !0x0),
      this["view"]["requestRender"]?.());
  }
  ["beforeRender"]() {
    let _0x21484c = this["settings"],
      _0x31c5a3 = this["view"],
      _0x5831ae =
        _0x21484c["sunShading"] || _0x21484c["shadows"]
          ? c(_0x21484c)
          : _0x31c5a3["camera"]["position"]
              ["clone"]()
              ["sub"](_0x31c5a3["controls"]["target"])
              ["normalize"]();
    ((this["sun"]["visible"] =
      _0x5831ae["z"] > 0x0 || (!_0x21484c["sunShading"] && !_0x21484c["shadows"])),
      this["sun"]["target"]["position"]["copy"](this["center"]),
      this["sun"]["position"]
        ["copy"](this["center"])
        ["addScaledVector"](_0x5831ae, this["radius"] * 0x3));
  }
};
export { o as a, d as b };
