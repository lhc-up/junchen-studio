async function p(_0x4f569b) {
  try {
    let _0xa76ba4 = window["desktop"]?.["readToolParameters"]
      ? await window["desktop"]["readToolParameters"](_0x4f569b)
      : JSON["parse"](localStorage["getItem"]("alu-tool-parameters-" + _0x4f569b) || "null");
    return _0xa76ba4 && typeof _0xa76ba4 == "object" && !Array["isArray"](_0xa76ba4)
      ? _0xa76ba4
      : null;
  } catch (_0x208bfd) {
    return (console["warn"]("读取工具参数失败：" + _0x208bfd["message"]), null);
  }
}
async function w(_0x34fab0, _0x6f1e71) {
  return window["desktop"]?.["writeToolParameters"]
    ? window["desktop"]["writeToolParameters"](_0x34fab0, _0x6f1e71)
    : (localStorage["setItem"]("alu-tool-parameters-" + _0x34fab0, JSON["stringify"](_0x6f1e71)),
      !0x0);
}
function v(
  _0x61916e,
  _0x366660,
  {
    scope: _0x413014,
    active: _0x2124c7 = () => !0x0,
    onRestore: _0x27f8ac = () => {},
    onError: _0x5c0747 = console["warn"],
  } = {},
) {
  let _0xf7ccaa = Object["entries"](_0x366660)["filter"](([, _0x5a67b8]) => _0x5a67b8),
    _0x3498e0 = !0x1,
    _0x15b763 = p(_0x61916e);
  for (let [, _0x33577f] of _0xf7ccaa)
    _0x33577f["addEventListener"]("change", () => {
      if (((_0x3498e0 = !0x0), _0xf7ccaa["some"](([, _0x37d23]) => !_0x37d23["checkValidity"]())))
        return;
      let _0x54aa81 = Object["fromEntries"](
        _0xf7ccaa["map"](([_0x587b5c, _0x18861c]) => [_0x587b5c, _0x18861c["value"]]),
      );
      _0x15b763["then"]((_0x32b1cc) => w(_0x61916e, { ..._0x32b1cc, [_0x413014]: _0x54aa81 }))[
        "catch"
      ](_0x5c0747);
    });
  _0x15b763["then"]((_0x1c3e85) => {
    if (_0x3498e0 || !_0x2124c7()) return;
    let _0x53bb82 = _0x1c3e85?.[_0x413014];
    if (!(!_0x53bb82 || typeof _0x53bb82 != "object")) {
      for (let [_0x73b634, _0x148e80] of _0xf7ccaa) {
        if (typeof _0x53bb82[_0x73b634] != "string") continue;
        let _0x3969a5 = _0x148e80["value"];
        ((_0x148e80["value"] = _0x53bb82[_0x73b634]),
          (_0x148e80["value"] !== _0x53bb82[_0x73b634] || !_0x148e80["checkValidity"]()) &&
            (_0x148e80["value"] = _0x3969a5));
      }
      _0x27f8ac();
    }
  });
}
export { p as a, w as b, v as c };
