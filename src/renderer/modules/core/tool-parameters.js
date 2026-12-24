// 模块：tool-parameters
// 职责：工具参数持久化读写 helper
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

async function readToolParameters_2(toolId) {
  try {
    let stored = window.desktop?.readToolParameters
      ? await window.desktop.readToolParameters(toolId)
      : JSON.parse(
          localStorage.getItem("alu-tool-parameters-" + toolId) || "null",
        );
    return stored && typeof stored == "object" && !Array.isArray(stored)
      ? stored
      : null;
  } catch (error) {
    return (console.warn("读取工具参数失败：" + error.message), null);
  }
}
async function writeToolParameters_2(writeToolId, parameters) {
  return window.desktop?.writeToolParameters
    ? window.desktop.writeToolParameters(writeToolId, parameters)
    : (localStorage.setItem(
        "alu-tool-parameters-" + writeToolId,
        JSON.stringify(parameters),
      ),
      true);
}
function bindToolParameterInputs(
  bindToolId,
  inputs,
  {
    scope: scope_2,
    active: isActive = () => true,
    onRestore: onRestore_2 = () => {},
    onError: onError_2 = console.warn,
  } = {},
) {
  let watchedInputs = Object.entries(inputs).filter(([, input]) => input),
    hasUserEdited = false,
    storedPromise = readToolParameters_2(bindToolId);
  for (let [, watchedInput] of watchedInputs)
    watchedInput.addEventListener("change", () => {
      if (
        ((hasUserEdited = true),
        watchedInputs.some(([, arg11]) => !arg11.checkValidity()))
      )
        return;
      let nextValues = Object.fromEntries(
        watchedInputs.map(([arg12, arg13]) => [arg12, arg13.value]),
      );
      storedPromise
        .then((arg14) =>
          writeToolParameters_2(bindToolId, {
            ...arg14,
            [scope_2]: nextValues,
          }),
        )
        .catch(onError_2);
    });
  storedPromise.then((arg15) => {
    if (hasUserEdited || !isActive()) return;
    let saved = arg15?.[scope_2];
    if (!(!saved || typeof saved != "object")) {
      for (let [fieldName, fieldInput] of watchedInputs) {
        if (typeof saved[fieldName] != "string") continue;
        let previousValue = fieldInput.value;
        ((fieldInput.value = saved[fieldName]),
          (fieldInput.value !== saved[fieldName] ||
            !fieldInput.checkValidity()) &&
            (fieldInput.value = previousValue));
      }
      onRestore_2();
    }
  });
}
export {
  readToolParameters_2 as readToolParameters,
  writeToolParameters_2 as writeToolParameters,
  bindToolParameterInputs,
};
