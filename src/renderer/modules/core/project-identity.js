// 模块：project-identity
// 职责：工程身份、未保存标识与版本令牌
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var memoByProject = new Map(),
  activeProjectKey = null;
function resolveProjectKey(project) {
  let projectState = project?.state;
  return projectState
    ? projectState.licenseProjectId ||
        "__unsaved__:" + (projectState.name || "未命名")
    : "__default__";
}
function readProjectMemo(project_2, key) {
  let projectKey = resolveProjectKey(project_2);
  (activeProjectKey &&
    activeProjectKey !== projectKey &&
    memoByProject.delete(activeProjectKey),
    (activeProjectKey = projectKey));
  let projectMemo = memoByProject.get(projectKey);
  return projectMemo?.has(key) ? structuredClone(projectMemo.get(key)) : null;
}
function writeProjectMemo(project_3, key_2, value) {
  let projectKey_2 = resolveProjectKey(project_3);
  (activeProjectKey &&
    activeProjectKey !== projectKey_2 &&
    memoByProject.delete(activeProjectKey),
    (activeProjectKey = projectKey_2),
    memoByProject.has(projectKey_2) ||
      memoByProject.set(projectKey_2, new Map()),
    memoByProject.get(projectKey_2).set(key_2, structuredClone(value)));
}
function clearProjectMemo(project_4, key_3 = null) {
  let projectKey_3 = resolveProjectKey(project_4);
  if (!key_3) {
    memoByProject.delete(projectKey_3);
    return;
  }
  memoByProject.get(projectKey_3)?.delete(key_3);
}
export { readProjectMemo, writeProjectMemo, clearProjectMemo };
