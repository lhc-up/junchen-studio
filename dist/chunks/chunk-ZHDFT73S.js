var n = new Map(),
  o = null;
function s(_0x4b760c) {
  let _0x444251 = _0x4b760c?.["state"];
  return _0x444251
    ? _0x444251["licenseProjectId"] || "__unsaved__:" + (_0x444251["name"] || "未命名")
    : "__default__";
}
function u(_0x5d7a1c, _0x265488) {
  let _0x4c5602 = s(_0x5d7a1c);
  (o && o !== _0x4c5602 && n["delete"](o), (o = _0x4c5602));
  let _0x47fd88 = n["get"](_0x4c5602);
  return _0x47fd88?.["has"](_0x265488) ? structuredClone(_0x47fd88["get"](_0x265488)) : null;
}
function l(_0x29c5b5, _0x2f5f43, _0x184a8e) {
  let _0x1eb899 = s(_0x29c5b5);
  (o && o !== _0x1eb899 && n["delete"](o),
    (o = _0x1eb899),
    n["has"](_0x1eb899) || n["set"](_0x1eb899, new Map()),
    n["get"](_0x1eb899)["set"](_0x2f5f43, structuredClone(_0x184a8e)));
}
function a(_0x525667, _0x3b8224 = null) {
  let _0xa436ee = s(_0x525667);
  if (!_0x3b8224) {
    n["delete"](_0xa436ee);
    return;
  }
  n["get"](_0xa436ee)?.["delete"](_0x3b8224);
}
export { u as a, l as b, a as c };
