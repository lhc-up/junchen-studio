var c = /\s*mm\s*$/i;
function u(_0x4be0e7) {
  let _0x1ac8ea = Number(
    typeof _0x4be0e7 == "string" ? _0x4be0e7["trim"]()["replace"](c, "") : _0x4be0e7,
  );
  if (!Number["isFinite"](_0x1ac8ea)) throw Error("请输入有效的毫米数值");
  return _0x1ac8ea;
}
function m(_0x14b604) {
  return Number["isFinite"](Number(_0x14b604))
    ? String(Number(Number(_0x14b604)["toFixed"](0x1)))
    : "";
}
function f(_0x7a5b33) {
  let _0xb3fe14 = Number(_0x7a5b33);
  if (!Number["isFinite"](_0xb3fe14)) return "";
  let _0x436ca2 = Math["abs"](_0xb3fe14) < 1e-9 ? 0x0 : _0xb3fe14;
  return "" + (_0x436ca2 >= 0x0 ? "+" : "") + m(_0x436ca2);
}
function s(_0xb71e2d, { min: _0x4a47cb = 0.5, max: _0x4da2a1 = 0xf4240 } = {}) {
  let _0x581ed4 = u(_0xb71e2d),
    _0x4cf329 = Math["round"]((_0x581ed4 + Number["EPSILON"]) * 0x2) / 0x2,
    _0x1dc87c = Object["is"](_0x4cf329, -0x0) ? 0x0 : _0x4cf329;
  if (_0x1dc87c < _0x4a47cb || _0x1dc87c > _0x4da2a1)
    throw Error("长度须在\x20" + _0x4a47cb + "\x20至\x20" + _0x4da2a1 + "\x20mm\x20之间");
  return _0x1dc87c;
}
function b(_0x3d00d0, { min: _0x4c7178 = 0.5, max: _0x1aad2e = 0xf4240 } = {}) {
  return s(_0x3d00d0, { min: _0x4c7178, max: _0x1aad2e });
}
function N(_0x3b52a2, { min: _0x15c7df = -0xf4240, max: _0x52f8a0 = 0xf4240 } = {}) {
  let _0x58790b = u(_0x3b52a2);
  if (_0x58790b < _0x15c7df || _0x58790b > _0x52f8a0)
    throw Error("位移须在\x20" + _0x15c7df + "\x20至\x20" + _0x52f8a0 + "\x20mm\x20之间");
  return s(_0x58790b, { min: _0x15c7df, max: _0x52f8a0 });
}
export { m as a, f as b, s as c, b as d, N as e };
