// 模块：internal-export-helper
// 职责：ES 模块导出 interop helper
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var defineProperty_2 = Object.defineProperty,
  defineEnumerableGetters = (target, getters) => {
    for (var key in getters)
      defineProperty_2(target, key, {
        get: getters[key],
        enumerable: true,
      });
  };
export { defineEnumerableGetters };
