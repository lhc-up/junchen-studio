// 模块：number-validation
// 职责：毫米数值解析与区间校验
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var value1 = /\s*mm\s*$/i;
function fn1(arg1) {
  let local1 = Number(
    typeof arg1 == "string" ? arg1.trim().replace(value1, "") : arg1,
  );
  if (!Number.isFinite(local1)) throw Error("请输入有效的毫米数值");
  return local1;
}
function export_a(arg2) {
  return Number.isFinite(Number(arg2))
    ? String(Number(Number(arg2).toFixed(1)))
    : "";
}
function export_b(arg3) {
  let local2 = Number(arg3);
  if (!Number.isFinite(local2)) return "";
  let local3 = Math.abs(local2) < 1e-9 ? 0 : local2;
  return "" + (local3 >= 0 ? "+" : "") + export_a(local3);
}
function export_c(arg4, { min: arg5 = 0.5, max: arg6 = 1000000 } = {}) {
  let local4 = fn1(arg4),
    local5 = Math.round((local4 + Number.EPSILON) * 2) / 2,
    local6 = Object.is(local5, -0) ? 0 : local5;
  if (local6 < arg5 || local6 > arg6)
    throw Error("长度须在 " + arg5 + " 至 " + arg6 + " mm 之间");
  return local6;
}
function export_d(arg7, { min: arg8 = 0.5, max: arg9 = 1000000 } = {}) {
  return export_c(arg7, {
    min: arg8,
    max: arg9,
  });
}
function export_e(arg10, { min: arg11 = -1000000, max: arg12 = 1000000 } = {}) {
  let local7 = fn1(arg10);
  if (local7 < arg11 || local7 > arg12)
    throw Error("位移须在 " + arg11 + " 至 " + arg12 + " mm 之间");
  return export_c(local7, {
    min: arg11,
    max: arg12,
  });
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
};
