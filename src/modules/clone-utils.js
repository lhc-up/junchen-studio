// 模块：clone-utils
// 职责：工程/定义对象克隆清理工具
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

function export_a(arg1) {
  let local1 = structuredClone(arg1);
  return (
    delete local1.position,
    delete local1.partNumber,
    delete local1.productSpec,
    delete local1.groupId,
    delete local1.groupName,
    local1.boardSurface?.sourceDesign &&
      delete local1.boardSurface.sourceDesign.position,
    JSON.stringify(local1)
  );
}
export { export_a as a };
