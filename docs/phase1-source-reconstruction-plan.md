# Phase 1：保真源码化方案与进度（source reconstruction）

> 分支：`phase1/source-reconstruction` · 基线：`baseline-v1`（tag `baseline-v1`，提交 `496029d`）
> 目标：把项目从「可运行的构建产物级代码」变为**可作为真正客户端项目进行二次开发的源码工程**；
> 本阶段不改业务功能、不升级 UI 框架，全部验收以 `npm run baseline:ui` 为准。

## 1. 阶段边界与原则

- **行为零变更**：机械反混淆只做语义等价变换（作用域重命名、字面量归一化、属性访问归一化）；
- **可回退**：每个里程碑独立可验证，`baseline-v1` 可随时对照；基线脚本 12/12 + 截图 0.000% 是硬门禁；
- **渐进语义化**：先机械去混淆得到可读、可 grep、可改的源码，再做语义命名、模块拆分与契约整理；
- **不混入顺手重构**：`src/` 的模块边界/命名改造分步提交，便于定位回归。

## 2. 里程碑

### M1.1 机械反混淆与构建链路切换（已完成 · 未提交当前工作区）

- `scripts/source/deobfuscate.cjs`：AST 级机械反混淆工具（Babel parse + scope rename + generator + Prettier）
  - 作用域安全重命名全部 `_0x…` 与 1~2 字符压缩标识符 → 确定性占位名（`fn1`/`Class1`/`value1`/`arg1`/`local1`/`error1`/`export_a` 等）；
  - 导入绑定按来源命名（`three_OrbitControls`、`chunk_xpcrw4qi_a` 等），导出本地绑定按导出别名命名（`export_a`、`activate`）；
  - 字面量归一化：`!0x0` / `!0x1` → `true` / `false`；十六进制数字 → 十进制；转义字符串 → 正常文本（中文可直接阅读）；
  - 方括号属性访问归一化：`obj["foo"]` → `obj.foo`（仅合法标识符属性）；
  - 支持 `scripts/source/names/<module>.json` 语义命名覆盖表（后续 M1.2 用）。
- 生成源码树：
  - `src/main.js`（原 `dist/main.js`，约 2.6 万行）
  - `src/chunks/*.js`（50 个原分包，路径/文件名暂时保留）
  - `src/plugins/<id>/index.js + plugin.json`（11 个插件源码从原 `plugins/` 迁入，相对 import 改为 `../../chunks/...`）
- 构建与开发链路切到 `src/`：
  - `index.html` 入口 `/src/main.js`
  - `vite.config.mjs`：`pluginsDir = src/plugins`；开发态 `/api/plugins` 清单 URL 指向 `/src/plugins/...`，构建产物清单仍为 `/plugins/...`
  - `electron/main.cjs`：开发态安装插件/打开插件目录改到 `src/plugins`
  - `package.json` 的 `format` 脚本改为格式化 `src/**/*.js`
- 删除旧 `dist/` 与顶层 `plugins/`（旧提交仍可从 `baseline-v1` 找回）。
- 验证：
  - 73 个生成文件全部 `node --check` 通过，`src/` 中无 `_0x` 残留；
  - `npm run build` 从 `src/` 构建成功；
  - `npm run baseline:ui` **12/12 PASS，6 张截图差异 0.000%**；
  - `npm run dev` 开发态冒烟通过：`/api/plugins` 返回 11 个插件且 URL 指向 `/src/plugins/...`，最近工程示例可见。

### M1.2 语义命名与模块台账（待做）

- 为 50 个 `src/chunks/*.js` 和 11 个插件建立模块台账（职责、导出符号、被谁引用）；
- 基于字符串/调用上下文/模板前缀为重要模块手动命名，写入 `scripts/source/names/<module>.json`，
  重新运行 `deobfuscate`（或独立 rename codemod，追加在 `src/` 上）：
  - 每个 chunk 的导出别名 `a/b/c` 改为语义导出名（同步更新所有 importer）；
  - 顶层函数/类/常量改为领域名（几何、文档事务、命令、工具、UI、BOM、报价等）；
  - 保留 `chunk-XXXX` 文件名到这一步再按职责重命名/移动。
- 建议优先顺序（按业务价值）：`chunk-225QGUR3`（离线放行）→ `chunk-G25HY3V5` / `chunk-225` 依赖小模块 →
  文档/YJL/几何核心（`chunk-6GI5INC4`、`chunk-WOMNMX6Q`）→ 各 dialog chunk。

### M1.3 主入口与领域模块拆分（待做）

- 将 `src/main.js` 按领域拆分为源码目录：
  - `src/app/` 启动装配与生命周期
  - `src/core/` 文档状态、命令/事务、撤销重做、YJL 工程、选择
  - `src/geometry/` 型材/板材/洞洞板/配件建模、吸附、测量、manifold
  - `src/scene/` Three.js 场景、相机、材质、渲染、截图
  - `src/ui/` 工作台外壳、菜单/工具栏、属性面板、对话框
  - `src/features/` 成品库、BOM、加工图、报价、报告、渲染工作室
  - `src/shared/` 通用工具与 IPC 封装
- 拆分过程中保持 `window.desktop` API 与插件 API 契约不变（`baseline/golden/api-surface.json` 会锁住键清单）。

### M1.4 插件源码化与 API 文档（待做）

- 11 个插件按统一结构整理（`src/plugins/<id>/README.md` + 源码语义命名 + 最小注释）；
- 冻结/记录 `api` 对象契约（registerCommand/registerTool/registerPanel/registerContextAction/registerEntityType/on/document/tools/catalog/...）；
- 用 `examples/plugins/selection-report` 跑通外部插件开发流程并补充文档；
- 插件 API 冒烟加入 `baseline/scenarios`。

### M1.5 清理、打包与交付文档（待做）

- 清理 `scripts/source/deobfuscate.cjs` 对旧 `dist/` 的依赖说明（保留为历史工具，记录从 `baseline-v1` 输入重建方式）；
- 补充开发指南：目录结构、数据流、插件开发、常用命令、调试/基线运行方式；
- 完整验证：`npm run dev`、`npm run build`、`npm run baseline:ui`、`npm run package`（NSIS + 免安装目录冒烟）；
- 成功后作为进入 Phase 2（抽离核心与契约冻结）的输入。

## 3. 当前状态（M1.1 完成时）

| 项 | 状态 |
|---|---|
| `src/` 源码树 | 73 文件（main + 50 chunks + 11 plugins + 11 plugin.json），约 7.2MB |
| `_0x` 标识符 | 0（已全部重命名） |
| 构建入口 | `index.html → /src/main.js`；Vite 直接从源码构建 |
| 旧 `dist/`、`plugins/` | 已从工作区删除（保留在 `baseline-v1` 历史提交） |
| 基线回归 | `npm run baseline:ui` 12/12 PASS，截图 0.000% |
| 开发模式 | 已验证 Vite + Electron、插件清单 `/src/plugins/*` 可加载 |
| 代表性问题 | 占位命名（`fn1/local1/arg1`）、chunk 文件名与导出别名仍为原压缩形态，`main.js` 仍为 2.6 万行单文件 |

## 4. 下一会话建议起点

1. 先审阅并提交 M1.1（提交信息建议 `refactor: mechanically deobfuscate frontend source into src/`）；
2. 从 `scripts/source/names/` 开始给核心 chunk 做语义命名（先跑模块台账脚本，列出 exports 与引用计数）；
3. 再进入 `src/main.js` 拆分（先拆出纯函数/无 DOM 的 core/geometry 子模块，每拆一批跑一次 `npm run baseline:ui`）。
