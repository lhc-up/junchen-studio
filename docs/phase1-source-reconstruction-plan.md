# Phase 1：保真源码化（source reconstruction）完成记录

> 分支：`phase1/source-reconstruction` · 基线：`baseline-v1`（提交 `496029d`）
> 状态：**Phase 1 完成（待合并 main / 打 `phase1-source-baseline` 标签）**
> 目标：把项目从「可运行的构建产物级代码」变为**可作为客户端项目二次开发的前端源码**；
> 原则：**保真优先**——除机械等价变换与目录/命名整理外，不改业务行为；验收以 `npm run baseline:ui` 为准。

## 1. 完成结果

| 里程碑 | 状态 | 提交 |
|---|---|---|
| M1.1 机械反混淆（去 `_0x`、字面量/属性归一化、`src/` 源码树、Vite/Electron 切源） | ✅ 完成 | `11b157f` |
| M1.2 模块语义命名（50 个 chunk → `src/modules/*.js`，同步重写 import/动态 import 与别名） | ✅ 完成 | `6570a4c` |
| M1.3 `src/main.js` 领域拆分 | ⏭ 顺延 Phase 2（见下文决策） | — |
| M1.4 插件源码与 API 文档（`docs/plugin-api.md`、`docs/source-architecture.md`、模块注释） | ✅ 完成 | 本次提交 |
| M1.5 清理、文档与打包验证 | ✅ 完成 | 本次提交 |

### 关键决策：主入口领域拆分顺延到 Phase 2

`src/main.js` 是原应用的单一模块闭包：约 2.6 万行 / 453 个顶层绑定（179 个顶层函数/类/变量 + 190 个导入），
彼此通过顶层作用域直接引用；原 Vite 已把可拆分的 UI 对话框/业务模块分到 50 个 chunks（本次已迁到
`src/modules/*.js`）。在 **Phase 1 保真优先** 的前提下，继续机械拆分顶层闭包会改变模块求值顺序、提升与
循环依赖语义，风险远大于收益；因此：

- Phase 1 将 `src/main.js` 保持为单入口闭包（已去混淆、可读、可搜索修改），领域拆分与语义重命名
  纳入 **Phase 2「抽离核心与契约」**，按「无 DOM 的纯函数/数据 → 可独立测试模块 → UI/编排」逐步拆，
  每批拆分跑 `baseline:ui`；
- 模块职责与入口索引见 [`docs/source-architecture.md`](source-architecture.md)。

## 2. 源码工程结构

```
index.html / account.html / *.css / account-login.js    页面与样式（Vite 直接处理）
src/
├── main.js                主入口/应用装配（26k 行，已去混淆）
├── modules/               50 个共享业务模块（语义文件名；每文件含职责头注释）
└── plugins/<id>/          11 个内置插件（plugin.json + index.js 源码）
electron/                  Electron 主进程/preload/本地服务
docs/                      架构、插件 API、基线与本阶段记录
baseline/                  自动化基线回归（12 场景 + golden + 截图）、手工验收清单
```

- 构建：`index.html` → `/src/main.js`；`vite.config.mjs` 从 `src/plugins` 收集 11 个插件入口，
  开发态 `/api/plugins` 的 URL 指向 `/src/plugins/...`，构建产物仍输出 `/plugins/...`。
- `src/main/business-main.cjs` 开发态插件安装/打开目录指向 `src/plugins`。
- 旧 `dist/`、顶层 `plugins/` 已移除（历史保留在 `baseline-v1`）。

## 3. 反混淆与命名约定

- `scripts/source/deobfuscate.cjs`：从基线输入（`baseline-v1` 的 `dist/`、`plugins/`）重建初始源码的工具
  （作用域安全重命名 `_0x…`/1~2 字符压缩标识符、`!0x0/!0x1`→布尔、十六进制/字符串归一化、`obj["x"]`→`obj.x`）；
- `scripts/source/rename-modules.cjs`：把 50 个 chunk 改为 `src/modules/<语义名>.js` 并重写 import/动态 import/本地别名；
- 当前源码命名现状：
  - 文件/目录：语义化完成（50 个模块 + 11 个插件 + 主入口）；
  - 导入别名：按模块名派生（如 `textGeometry_c`、`geometryCore_Wb`）；
  - 函数/变量：确定性占位名（`fn1`/`arg1`/`local1`/`value1`/`Class1`）；
  - 模块导出别名：保留原压缩别名 `a/b/c…`（通过 `src/modules/<name>.js` 导出表可查）。
- 后续语义重命名（M2 阶段）应按模块小步进行，每批改完跑基线；可选借助 `scripts/source/names/<module>.json` 覆盖表。

## 4. 验证记录（M1 完成时）

| 验证项 | 结果 |
|---|---|
| 源码语法：`node --check src/main.js src/modules/*.js src/plugins/*/index.js` | 73/73 通过 |
| `_0x` 残留（`src/`） | 0 |
| `npm run build`（从 `src/` + `src/plugins`） | 成功 |
| `npm run baseline:ui` | **12/12 PASS**；截图差异 0~0.004%（阈值 1%） |
| `npm run dev` 冒烟 | 通过：Electron+Vite 启动、`/api/plugins` 返回 11 个插件、URL `/src/plugins/...`、最近工程页可见（注：开发态点击示例因启动未完成异步目录加载可能落入空工程，生产构建与基线无此问题；作为 Phase 2 已知待查项） |
| `npm run package` | 成功：`release/峻晨木业Studio-v0.0.1.exe` + `release/win-unpacked/` |
| 打包版冒烟 | 登录页标题/logo/表单正常、`errors: []` |

## 5. 已知限制 / Phase 2 入口

1. `src/main.js` 仍是 26k 行单入口、函数名为 `fn1` 等占位名，需要语义命名与领域拆分；
2. 50 个模块导出别名仍为 `a/b/c`，部分占位名（`local1` 等）尚未语义化；
3. 没有原始 TS/JSX/sourcemap（原厂源码不可得，本阶段是保真重建而非还原原码）；
4. 手工基线清单（`baseline/manual-checklist.md`）在 Phase 1 验收时执行一次，后续每个拆分批次跑自动化；
5. 开发态 `npm run dev` 点击示例工程在本次冒烟中出现落入空工程（生产构建 `open-sample-frame` 基线正常），记为 Phase 2 待查；
6. 阶段完成后可打 tag `phase1-source-baseline` 作为 Phase 2 起点，并在 README/CLAUDE 更新为最终说明。
