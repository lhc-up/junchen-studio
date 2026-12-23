// 模块：internal-export-helper
// 职责：ES 模块导出 interop helper
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var value1 = Object.defineProperty,
  export_a = (arg1, arg2) => {
    for (var local1 in arg2)
      value1(arg1, local1, {
        get: arg2[local1],
        enumerable: true,
      });
  };
export { export_a as a };
