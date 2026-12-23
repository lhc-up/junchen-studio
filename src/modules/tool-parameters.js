// 模块：tool-parameters
// 职责：工具参数持久化读写 helper
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

async function export_a(arg1) {
  try {
    let local1 = window.desktop?.readToolParameters
      ? await window.desktop.readToolParameters(arg1)
      : JSON.parse(
          localStorage.getItem("alu-tool-parameters-" + arg1) || "null",
        );
    return local1 && typeof local1 == "object" && !Array.isArray(local1)
      ? local1
      : null;
  } catch (local2) {
    return (console.warn("读取工具参数失败：" + local2.message), null);
  }
}
async function export_b(arg2, arg3) {
  return window.desktop?.writeToolParameters
    ? window.desktop.writeToolParameters(arg2, arg3)
    : (localStorage.setItem(
        "alu-tool-parameters-" + arg2,
        JSON.stringify(arg3),
      ),
      true);
}
function export_c(
  arg4,
  arg5,
  {
    scope: arg6,
    active: arg7 = () => true,
    onRestore: arg8 = () => {},
    onError: arg9 = console.warn,
  } = {},
) {
  let local3 = Object.entries(arg5).filter(([, arg10]) => arg10),
    local4 = false,
    local5 = export_a(arg4);
  for (let [, local6] of local3)
    local6.addEventListener("change", () => {
      if (((local4 = true), local3.some(([, arg11]) => !arg11.checkValidity())))
        return;
      let local7 = Object.fromEntries(
        local3.map(([arg12, arg13]) => [arg12, arg13.value]),
      );
      local5
        .then((arg14) =>
          export_b(arg4, {
            ...arg14,
            [arg6]: local7,
          }),
        )
        .catch(arg9);
    });
  local5.then((arg15) => {
    if (local4 || !arg7()) return;
    let local8 = arg15?.[arg6];
    if (!(!local8 || typeof local8 != "object")) {
      for (let [local9, local10] of local3) {
        if (typeof local8[local9] != "string") continue;
        let local11 = local10.value;
        ((local10.value = local8[local9]),
          (local10.value !== local8[local9] || !local10.checkValidity()) &&
            (local10.value = local11));
      }
      arg8();
    }
  });
}
export { export_a as a, export_b as b, export_c as c };
