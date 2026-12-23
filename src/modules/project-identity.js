// 模块：project-identity
// 职责：工程身份、未保存标识与版本令牌
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var value1 = new Map(),
  value2 = null;
function fn1(arg1) {
  let local1 = arg1?.state;
  return local1
    ? local1.licenseProjectId || "__unsaved__:" + (local1.name || "未命名")
    : "__default__";
}
function export_a(arg2, arg3) {
  let local2 = fn1(arg2);
  (value2 && value2 !== local2 && value1.delete(value2), (value2 = local2));
  let local3 = value1.get(local2);
  return local3?.has(arg3) ? structuredClone(local3.get(arg3)) : null;
}
function export_b(arg4, arg5, arg6) {
  let local4 = fn1(arg4);
  (value2 && value2 !== local4 && value1.delete(value2),
    (value2 = local4),
    value1.has(local4) || value1.set(local4, new Map()),
    value1.get(local4).set(arg5, structuredClone(arg6)));
}
function export_c(arg7, arg8 = null) {
  let local5 = fn1(arg7);
  if (!arg8) {
    value1.delete(local5);
    return;
  }
  value1.get(local5)?.delete(arg8);
}
export { export_a as a, export_b as b, export_c as c };
