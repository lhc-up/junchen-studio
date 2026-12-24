// 模块：number-validation
// 职责：毫米数值解析与区间校验
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var MILLIMETER_SUFFIX_PATTERN = /\s*mm\s*$/i;
function parseMillimeterNumber(input) {
  let parsed = Number(
    typeof input == "string"
      ? input.trim().replace(MILLIMETER_SUFFIX_PATTERN, "")
      : input,
  );
  if (!Number.isFinite(parsed)) throw Error("请输入有效的毫米数值");
  return parsed;
}
function formatMillimeterValue(value) {
  return Number.isFinite(Number(value))
    ? String(Number(Number(value).toFixed(1)))
    : "";
}
function formatSignedMillimeter(numericValue) {
  let numeric = Number(numericValue);
  if (!Number.isFinite(numeric)) return "";
  let cleanValue = Math.abs(numeric) < 1e-9 ? 0 : numeric;
  return "" + (cleanValue >= 0 ? "+" : "") + formatMillimeterValue(cleanValue);
}
function parseLengthMm(
  rawLength,
  { min: minLength = 0.5, max: maxLength = 1000000 } = {},
) {
  let numericLength = parseMillimeterNumber(rawLength),
    halfRounded = Math.round((numericLength + Number.EPSILON) * 2) / 2,
    roundedLength = Object.is(halfRounded, -0) ? 0 : halfRounded;
  if (roundedLength < minLength || roundedLength > maxLength)
    throw Error("长度须在 " + minLength + " 至 " + maxLength + " mm 之间");
  return roundedLength;
}
function normalizeLengthMm(
  rawLengthInput,
  { min: minLengthBound = 0.5, max: maxLengthBound = 1000000 } = {},
) {
  return parseLengthMm(rawLengthInput, {
    min: minLengthBound,
    max: maxLengthBound,
  });
}
function parseOffsetMm(
  rawOffset,
  { min: minOffset = -1000000, max: maxOffset = 1000000 } = {},
) {
  let offset = parseMillimeterNumber(rawOffset);
  if (offset < minOffset || offset > maxOffset)
    throw Error("位移须在 " + minOffset + " 至 " + maxOffset + " mm 之间");
  return parseLengthMm(offset, {
    min: minOffset,
    max: maxOffset,
  });
}
export {
  formatMillimeterValue,
  formatSignedMillimeter,
  parseLengthMm,
  normalizeLengthMm,
  parseOffsetMm,
};
