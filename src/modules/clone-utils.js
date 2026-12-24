// 模块：clone-utils
// 职责：工程/定义对象克隆清理工具
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

function createEntityFingerprint(entity) {
  let clone = structuredClone(entity);
  return (
    delete clone.position,
    delete clone.partNumber,
    delete clone.productSpec,
    delete clone.groupId,
    delete clone.groupName,
    clone.boardSurface?.sourceDesign &&
      delete clone.boardSurface.sourceDesign.position,
    JSON.stringify(clone)
  );
}
export { createEntityFingerprint };
