# 分阶段重构路线（每步一个基线）

> 原则：**每步只做一类事，完成后冻结一个基线标签；下一步只在上一步基线通过的前提下继续。**
> 验收统一使用 `npm run baseline:ui`（12 场景 + 截图对比）、`npm run build`、`npm run package` 与人工清单。

## 总览

| 步骤 | 名称 | 内容 | 完成基线标签 | 状态 |
|---|---|---|---|---|
| Step 0 | 基线冻结 | 自动化基线脚本 + 12 黄金场景 + 手工清单 | `baseline-v1` | ✅ 完成 |
| Step 1 | 反混淆 / 源码化 | `dist/`、`plugins/` → `src/main.js` + `src/modules/*.js` + `src/plugins/*`；去 `_0x`、字面量/属性归一化、模块语义文件名与导入别名重写；构建/开发链路切到 `src/`；模块台账与插件 API 文档 | `phase1-source-baseline` | ✅ 完成 |
| Step 2 | 美化（可读化） | 语义命名（函数/变量/类/导出别名）、JSDoc 与注释、目录清理；`main.js` 领域拆分与超大核心模块深度语义化顺延 Phase 3 | `phase2-readability-baseline` | ✅ 完成 |
| Step 3 | 框架化 / 工程化 | TypeScript、主流 UI 框架（建议 Vue 3 + TS，仅接管 UI 壳，保留 Three.js/几何/核心模块）、目录架构、Lint/格式化/测试（Vitest/E2E）、插件 SDK 类型、构建发布流水线 | `phase3-framework-baseline` | ⏳ 待开始 |

## Step 1 已冻结的事实（作为 Step 2 起点）

- 源码：`src/main.js`（约 2.6 万行，单一闭包）、`src/modules/`（50 个语义模块）、`src/plugins/`（11 个插件源码）。
- 现状命名：文件与目录语义化；导入别名按模块名派生（`textGeometry_c`、`geometryCore_Wb`）；模块内部函数/局部变量为确定性占位名（`fn1`/`arg1`/`local1` 等）；模块导出别名仍为 `a/b/c`。
- 运行时无字节码/加密业务代码；`desktop/local-bom-renderer.mjs` 为明文压缩打包 ESM（仍在用，Step 2/3 评估是否源码化）；`desktop/*.jsc` 仅参考保留。
- 照片级渲染记为待开发功能（`docs/known-issues.md` KI-001），不属于离线化回退。

## Step 2（美化 / 可读化）建议批次

> 全程保持行为等价；每批完成后跑 `baseline:ui`，通过即提交，不跨批混改。

1. **S2.1 模块可读化（由小到大）**
   - 先处理 10 个左右小模块（`clone-utils`、`number-validation`、`project-identity`、`dialog-utils`、`report-access`、`display-settings`、`tool-parameters`、`contour-geometry` 等）；
   - 语义重命名导出绑定与函数/参数/关键局部变量，补 JSDoc；同步更新 importer（可写 codemod + 小步校验收口）；
   - 导出别名 `a/b/c` 改为语义导出名（同步全仓 importer）。
2. **S2.2 中大型业务模块**
   - `geometry-core`、`machining-plan`、`project-container`、dialog 类模块按同样方式分批语义化；
   - 对超大模块（`geometry-core.js` 6.5 万行）按职责再拆子模块前先建子模块单元测试。
3. **S2.3 `src/main.js` 领域拆分**
   - 按 `app / core(document, commands, selection) / geometry / scene / ui / features / shared` 拆出可独立测试的模块；
   - 由无 DOM 纯函数/数据依赖开始，再到 UI/编排；每拆一批跑基线 + 打包冒烟。
4. **S2.4 清理与工程整洁**
   - 合并重复外观模块（如 `drawer-dialog` 与 `drawer-dialog-core`）、整理目录分层；
   - 修复开发态点击示例的已知问题（见 `docs/phase1-source-reconstruction-plan.md`）；
   - 视需要处理 `desktop/local-bom-renderer.mjs`（评估源码化或作为受控依赖保留）；
   - 清理/归档 `desktop/*.jsc` 参考文件（`baseline-v1` 标签已有历史）。
5. **S2.5 基线冻结**
   - `npm run baseline:ui` 全过、截图差异在阈值内、`npm run build`/`npm run package`/打包冒烟通过；
   - 打 tag `phase2-readability-baseline`。

## Step 3（框架化 / 工程化）要点

- 框架只接管 UI 外壳（菜单、工具栏、面板、对话框、启动/登录页），**Three.js 场景、几何算法、文档/事务、导出计算保持框架无关**；
- 逐步绞杀：旧面板与新框架面板可共存，一次迁移一个功能面；每迁移一块跑完整基线；
- 工程化：TypeScript 逐步铺开、ESLint/Prettier、Vitest 单元测试（纯函数/几何/价格计算/YJL）、Electron E2E 或扩展基线脚本、插件 API 类型声明与示例；
- 完成打 tag `phase3-framework-baseline`，并更新发布文档与开发指南。

## 基线门禁（每一步都适用）

- `node --check` 全部源码通过；
- `npm run build`、`npm run baseline:ui` 12/12 通过（截图阈值默认 1%，当前基线 ≤0.004%）；
- `npm run package` 产物 + 打包版冒烟通过；
- `baseline/manual-checklist.md` P0 项在每步收尾时人工回归一次；
- 黄金文件更新只允许在确认是预期变更后进行，并在提交说明写清原因。

## Step 2 进度记录

- **2026-12-24 · S2.1 第 1 批**（提交 `7fc452c`）：`clone-utils`、`internal-export-helper`、`number-validation`、`project-identity`、`tool-parameters`、`report-styles`、`report-access`、`display-settings` 完成导出与内部绑定语义命名；新增 `scripts/source/semantic-rename.cjs` 与 `scripts/source/names/*.json`（支持幂等复跑、同步更新 importer）。
- **2026-12-24 · S2.1 第 2 批**（提交 `95212d8`）：`profile-clearance`、`profile-section`、`project-preview`、`dialog-utils`、`polygon-extrusion`、`model-transforms` 完成语义命名。
- 每批均 `node --check` + `npm run build` + `npm run baseline` 通过（12/12）；下一步继续 S2.1 剩余中小模块与 S2.3 `main.js` 拆分。

- **2026-12-24 · S2.1 第 3 批**（提交 `56ad7a3`）：`connection-machining`、`contour-geometry`、`machining-accessories`、`profile-placement-solver`、`text-geometry`、`product-instance` 完成语义命名。
- **2026-12-24 · S2.1 第 4 批**：`machining-features`、`profile-machining-mesh`、`material-assets`、`light-channel-specs`、`mesh-slicing` 完成语义命名。
- **2026-12-24 · S2.1 第 5 批**：`product-templates`、`profile-catalog`、`dimension-anchors`、`export-cad`、`text-dialog` 完成语义命名。

## Step 2 收尾记录（phase2-readability-baseline）

- **S2.1 命名覆盖**：50 个模块中 **39 个** 完成导出别名/关键绑定语义化（命名表见 `scripts/source/names/*.json`）。
  - 余下 11 个超大型模块（`geometry-core` 6.5 万行/157 导出、`machining-plan`、`project-container`、`material-catalog`、
    `hardware-geometry`、`hardware-catalog`、`panel-geometry`、`profile-placement`、`geometry-bake`、`dimension-geometry`、`app-logger`）
    保持原导出别名 `a/b/c…` 与占位内部名；已通过 `docs/source-architecture.md` 标注职责，作为稳定低层 API 台账，
    深度语义化安排在 Phase 3 按需重构时进行（避免在保真阶段机械猜测命名引入误导）。
- **主入口 `src/main.js` 领域拆分**：经评估保持单入口闭包；拆分会改变模块求值顺序与循环依赖风险，
  安排在 Phase 3 框架化时随 UI 壳/核心分层层进式迁移，继续由 12 场景基线守护。
- **开发态示例问题**：已记录在 `docs/phase1-source-reconstruction-plan.md`（生产构建/打包版正常）；随 Phase 3 dev 工程化一并处理。
- **验证**：`npm run build`、`npm run baseline` 均通过；工作区提交后打标签 `phase2-readability-baseline`。
