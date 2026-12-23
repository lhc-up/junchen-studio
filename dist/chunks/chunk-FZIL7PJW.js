import { b as _0x12f390 } from "./chunk-3EUUAQNR.js";
import { b as _0x572d24 } from "./chunk-RLXRQZUU.js";
import { g as _0x4fd21e } from "./chunk-KMEMMADF.js";
import * as _0x44b2ae from "three";
var G = async (_0x3879ae) => {
  let _0x1a0cc9 = new Image();
  return ((_0x1a0cc9["src"] = _0x3879ae), await _0x1a0cc9["decode"](), _0x1a0cc9);
};
async function F(
  _0x25b2be,
  _0x81cb29,
  {
    width: _0x31af46 = 0x280,
    height: _0xa95da8 = 0x190,
    view: _0x697077 = "iso",
    circle: _0x43b9b9 = !0x1,
    transparent: _0x25c4e1 = !0x1,
  } = {},
) {
  let _0x2a8b5e = _0x25b2be["entities"]["filter"](
    (_0x2229a6) =>
      !_0x2229a6["hidden"] && ["component", "panel", "face"]["includes"](_0x2229a6["type"]),
  );
  if (!_0x2a8b5e["length"]) throw Error("工程没有可显示的实体");
  let _0x114c2f = new _0x12f390({ connectionRecipes: _0x81cb29["connectionRecipes"] });
  _0x114c2f["wasm"] = _0x81cb29["machining"]?.["wasm"] || null;
  try {
    await _0x114c2f["prepareState"](_0x25b2be);
  } catch {}
  let _0x2dc719 = document["createElement"]("canvas"),
    _0x386dfd = new _0x44b2ae["WebGLRenderer"]({
      canvas: _0x2dc719,
      antialias: !0x0,
      alpha: _0x43b9b9 || _0x25c4e1,
      preserveDrawingBuffer: !0x0,
    }),
    _0x5961ab = new _0x4fd21e({ doc: { state: _0x25b2be }, ui: { message: () => {} } }),
    _0x4feb8f = new _0x572d24({ machining: _0x114c2f, materials: _0x5961ab }),
    _0xc3ddc9 = new _0x44b2ae["Scene"](),
    _0x3f0614 = [],
    _0x48e231 = new Map();
  try {
    (_0x386dfd["setPixelRatio"](0x1),
      _0x386dfd["setSize"](_0x31af46, _0xa95da8, !0x1),
      (_0x386dfd["outputColorSpace"] = _0x44b2ae["SRGBColorSpace"]),
      (_0xc3ddc9["background"] = _0x43b9b9 || _0x25c4e1 ? null : new _0x44b2ae["Color"]("#e7edf3")),
      _0xc3ddc9["add"](new _0x44b2ae["HemisphereLight"](0xffffff, 0xb9c8d7, 0.9)));
    let _0x25fa82 = new _0x44b2ae["DirectionalLight"](0xffffff, 1.25);
    (_0x25fa82["position"]["set"](-0x1, -0x2, 0x3), _0xc3ddc9["add"](_0x25fa82));
    let _0x19e0e0 = new _0x44b2ae["DirectionalLight"](0xdcecff, 0.5);
    (_0x19e0e0["position"]["set"](0x2, 0x1, 0x2), _0xc3ddc9["add"](_0x19e0e0));
    for (let _0x531fb6 of _0x2a8b5e) {
      let _0x52a2fb;
      try {
        _0x52a2fb = _0x4feb8f["create"](_0x531fb6, _0x25b2be);
      } catch {
        continue;
      }
      if (_0x52a2fb) {
        ((_0x52a2fb["userData"]["entityId"] = _0x531fb6["id"]),
          _0x3f0614["push"](_0x52a2fb),
          _0xc3ddc9["add"](_0x52a2fb));
        for (let _0x7db2db of _0x52a2fb["children"])
          _0x7db2db["traverse"]((_0x596d5f) => {
            (_0x596d5f["isLine"] || _0x596d5f["isLineSegments"] || _0x596d5f["isLineSegments2"]) &&
              (_0x596d5f["visible"] = !0x1);
          });
      }
    }
    for (let _0x3276d7 of _0x3f0614)
      _0x3276d7["traverse"]((_0x3184db) => {
        if (
          !_0x3184db["isMesh"] ||
          !_0x3184db["material"]?.["map"] ||
          (_0x3184db["material"]["map"]["isDataTexture"] &&
            _0x3184db["material"]["map"]["image"]?.["data"])
        )
          return;
        let _0x49698a = _0x3184db["material"]["userData"]?.["textureHash"],
          _0x5232d5 =
            _0x25b2be["definitions"]?.[
              _0x25b2be["entities"]["find"](
                (_0x44f458) => _0x44f458["id"] === _0x3276d7["userData"]["entityId"],
              )?.["componentId"]
            ],
          _0x15841c = _0x5232d5?.["resources"]
            ? {
                ..._0x25b2be,
                assets: { ..._0x5232d5["resources"]["assets"], ..._0x25b2be["assets"] },
              }
            : _0x25b2be,
          _0x406d66 = _0x49698a && _0x5961ab["assetUrl"](_0x49698a, _0x15841c);
        _0x406d66 &&
          (_0x48e231["has"](_0x406d66) ||
            _0x48e231["set"](
              _0x406d66,
              G(_0x406d66)["catch"](() => null),
            ),
          (_0x3184db["userData"]["productTextureUrl"] = _0x406d66));
      });
    await Promise["all"](
      [..._0x48e231]["map"](async ([_0x57d2d0, _0x53808c]) =>
        _0x48e231["set"](_0x57d2d0, await _0x53808c),
      ),
    );
    for (let _0x1975e1 of _0x3f0614)
      _0x1975e1["traverse"]((_0x758dd7) => {
        let _0x14668e = _0x758dd7["userData"]["productTextureUrl"];
        if (!_0x14668e) return;
        let _0x185d6b = _0x48e231["get"](_0x14668e);
        if (!_0x185d6b) return;
        let _0x5d79ac = _0x758dd7["material"]["map"],
          _0x55ded4 = new _0x44b2ae["Texture"](_0x185d6b);
        ((_0x55ded4["wrapS"] = _0x5d79ac["wrapS"]),
          (_0x55ded4["wrapT"] = _0x5d79ac["wrapT"]),
          _0x55ded4["repeat"]["copy"](_0x5d79ac["repeat"]),
          _0x55ded4["center"]["copy"](_0x5d79ac["center"]),
          (_0x55ded4["rotation"] = _0x5d79ac["rotation"]),
          (_0x55ded4["colorSpace"] = _0x5d79ac["colorSpace"]),
          (_0x55ded4["flipY"] = _0x5d79ac["flipY"]),
          (_0x55ded4["needsUpdate"] = !0x0),
          _0x5d79ac["dispose"](),
          (_0x758dd7["material"]["map"] = _0x55ded4),
          (_0x758dd7["material"]["needsUpdate"] = !0x0));
      });
    _0xc3ddc9["updateMatrixWorld"](!0x0);
    let _0x1f94ed = new _0x44b2ae["Box3"]();
    for (let _0x3a3df2 of _0x3f0614)
      _0x1f94ed["union"](new _0x44b2ae["Box3"]()["setFromObject"](_0x3a3df2));
    if (_0x1f94ed["isEmpty"]()) throw Error("工程模型没有可渲染的几何");
    let _0x55c495 = _0x1f94ed["getCenter"](new _0x44b2ae["Vector3"]()),
      _0x3fc40b = _0x1f94ed["getSize"](new _0x44b2ae["Vector3"]()),
      _0x3bc4d5 = Math["max"](_0x3fc40b["length"](), 0x1),
      _0x249fb6 = new _0x44b2ae["OrthographicCamera"](-0x1, 0x1, 0x1, -0x1, 0.1, _0x3bc4d5 * 0x14);
    (_0x249fb6["up"]["set"](0x0, 0x0, 0x1),
      _0x249fb6["position"]
        ["copy"](_0x55c495)
        ["add"](
          (_0x697077 === "side"
            ? new _0x44b2ae["Vector3"](0x0, -0x1, 0x0)
            : new _0x44b2ae["Vector3"](1.25, -1.6, 1.05)["normalize"]())["multiplyScalar"](
            _0x3bc4d5 * 2.5,
          ),
        ),
      _0x249fb6["lookAt"](_0x55c495),
      _0x249fb6["updateMatrixWorld"](!0x0));
    let _0x51b44e = _0x1f94ed["clone"]()["applyMatrix4"](_0x249fb6["matrixWorldInverse"]),
      _0x412204 =
        Math["max"](Math["abs"](_0x51b44e["min"]["x"]), Math["abs"](_0x51b44e["max"]["x"])) * 1.15,
      _0x2a025c =
        Math["max"](Math["abs"](_0x51b44e["min"]["y"]), Math["abs"](_0x51b44e["max"]["y"])) * 1.15,
      _0x4d5c08 =
        Math["max"](_0x2a025c, (_0x412204 * _0xa95da8) / _0x31af46, 0x1) *
        (_0x43b9b9 ? Math["SQRT2"] : 0x1);
    if (
      ((_0x249fb6["left"] = (-_0x4d5c08 * _0x31af46) / _0xa95da8),
      (_0x249fb6["right"] = (_0x4d5c08 * _0x31af46) / _0xa95da8),
      (_0x249fb6["top"] = _0x4d5c08),
      (_0x249fb6["bottom"] = -_0x4d5c08),
      _0x249fb6["updateProjectionMatrix"](),
      _0x386dfd["render"](_0xc3ddc9, _0x249fb6),
      !_0x43b9b9)
    )
      return _0x2dc719["toDataURL"]("image/png");
    let _0x5ab8cb = document["createElement"]("canvas");
    ((_0x5ab8cb["width"] = _0x31af46), (_0x5ab8cb["height"] = _0xa95da8));
    let _0x9ebbbd = _0x5ab8cb["getContext"]("2d");
    return (
      _0x9ebbbd["beginPath"](),
      _0x9ebbbd["arc"](
        _0x31af46 / 0x2,
        _0xa95da8 / 0x2,
        Math["min"](_0x31af46, _0xa95da8) / 0x2 - 0x1,
        0x0,
        Math["PI"] * 0x2,
      ),
      (_0x9ebbbd["fillStyle"] = "#e5f0f8"),
      _0x9ebbbd["fill"](),
      _0x9ebbbd["clip"](),
      _0x9ebbbd["drawImage"](_0x2dc719, 0x0, 0x0),
      _0x5ab8cb["toDataURL"]("image/png")
    );
  } finally {
    for (let _0x18fefc of _0x3f0614) _0x4feb8f["disposeObject"](_0x18fefc);
    for (let _0x1411c6 of _0x4feb8f["cache"]["values"]())
      for (let _0xa8f6bf of _0x1411c6)
        (_0xa8f6bf["geometry"]["dispose"](),
          _0xa8f6bf["edges"]["dispose"](),
          _0xa8f6bf["topology"]?.["dispose"]?.());
    (_0x4feb8f["cache"]["clear"](),
      _0x114c2f["cache"]["clear"](),
      _0x386dfd["dispose"](),
      _0x386dfd["forceContextLoss"](),
      _0xc3ddc9["clear"]());
  }
}
export { F as a };
