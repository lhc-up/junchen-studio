# Frame / Toolkit 基座迁移记录（phase3/base-client-integration）

> 更新：2026-12-24 · 基座：`@base-client/frame@0.1.2`、`@base-client/toolkit@0.1.4`、`Electron@22.3.1`

## 当前可用命令

```bash
npm run dev          # = base-client dev:app（webpack dev server + Electron 22）
npm run dev:web      # = base-client dev:web
npm run build        # = base-client build
npm run package:dir  # = base-client pack --dir --env prod（输出 dist/win-unpacked）
npm run package      # = base-client pack（输出安装包与更新包）
npm run installer    # = base-client installer（复用 unpacked 生成 NSIS 安装包）
npm run baseline     # 12 场景基线（打包版自动读取 dist/win-unpacked）
npm run baseline:ui  # 基线 + 截图像素对比
```

需要 Node `20.19+ / 22.13+ / 24`（见 `.nvmrc`、`engines`）；Electron 22.3.1 内置 Node 16.17 仅运行主进程，不用于构建。

## 目录与入口

```
bc.config.js              webpack 配置（renderer 多入口：index/account/11 插件；Copy public assets/vendor）
electron-builder.config.js 应用打包配置（appId / productName / artifactName）
src/main/index.js         宿主入口：用户数据目录迁移/特权协议 + exposeHostRuntime + createHost + 挂载业务包
src/main/pkg.js           业务包入口（definePkg；activate 调用 business-main.startAppRuntime()）
src/preload/index.js      toolkit preload init + 现有 window.desktop 预加载
src/renderer/index.js     主页面入口（引入 CSS 与 ../main.js）
src/renderer/account.js   登录页入口
src/renderer/app-main.js  主应用闭包（由原 src/main.js 迁入）
src/renderer/modules/{core,geometry,materials,machining,ui,features}/*  50 个共享业务模块按职责分组
src/renderer/plugins/*    11 个内置插件（webpack 独立 ESM 入口 → /plugins/<id>/index.js）
resources/                运行时资源单一来源：marine-cam、local-catalog、desktop、ruby、tools
build/icon.png            唯一图标输入（由 branding/logo-source.png 生成）
src/main/business-main.cjs         现有业务主进程实现（由宿主入口加载，逐步迁入 pkg）
```

## 已完成

- Electron 22.3.1 适配：`protocol.handle` → `registerBufferProtocol` 同步适配、`Response`/`structuredClone` 垫片、`webUtils.getPathForFile` 兜底
- frame webpack 构建：main/preload/renderer 编译通过；插件以 ESM 入口输出并通过原生动态 import 加载；开发态 `/api/plugins` 中间件与生产 `api/plugins` 资产
- toolkit 宿主：`exposeHostRuntime` + `createHost()`，在 dev / 打包态通过 `createRequire` 挂载内置业务包（`[host] 已挂载业务包：junchen-studio`）；用户数据目录迁移与 `app://` 特权协议声明已上收宿主，业务主进程由 `pkg.js` 的 `activate()` 启动
- 业务主进程/预加载/本地库已迁入 frame 源码目录：`src/main/business-main.cjs`、`src/preload/desktop.cjs`、`src/main/lib/*`；旧 `electron/` 目录已移除
- 运行时资源统一到 `resources/` 单一来源（`local-bom-renderer.mjs`、`rbz-shim.rb`、`rbz-runner.rb`、`tools/*.py`），开发与打包共用；根 `desktop` 仅保留原包参考文件
- 修复主进程 `xlsx.cjs` 的 `fflate` 动态 import（改同步 require），避免 pkg bundle 异步分包缺失；最终 `node baseline/run.cjs --screenshots` **12/12 PASS，截图 0.000%**
- 最终安装包：`dist/峻晨木业Studio-v0.0.1.exe`（NSIS，约 144MB）
- 生产打包：`base-client pack --dir --env prod`、`base-client installer --env prod` 成功；产物 `dist/win-unpacked/`、`dist/junchen-studio-prod-v0.0.1.asax`、`dist/峻晨木业Studio-v0.0.1.exe`
- 资源迁移：`resources/desktop/local-bom-renderer.mjs`、`rbz-shim.rb`、`resources/ruby/rbz-runner.rb`、`resources/tools/*.py` 随包分发
- 基线：`baseline/run.cjs` 自动使用 `dist/win-unpacked/*.exe`；Electron 22 / Chromium 108 下重录 6 张截图；`node baseline/run.cjs --screenshots` **12/12 PASS，截图 0.000%**

## 已知注意点

- `bytenode: false`（`bc.config.js`）：Electron 22 字节码上下文动态 import 本地 `.mjs` 报 `Invalid host defined options`；按需再评估
- `desktop/*.jsc` 与 `release/` 旧产物仅作参考/历史，不再参与构建；旧 Vite 配置与脚本已移除
- 开发态 v1 遗留：点击示例在极早期可能落入空工程（基线已通过加长等待稳定；生产打包版正常），后续框架迁移时处理
- 业务主进程主体已随业务包激活运行；下一步架构细化是把 `business-main.cjs` 的 IPC/本地服务拆为 toolkit `provides` capability，并接入 `BaseWindow`/toolkit `protocol`/`logger`/`store`（不影响当前功能与基线）
- 安装包（`dist/峻晨木业Studio-v0.0.1.exe`）已生成，尚未在本轮做人工安装/卸载走查

## 下一步

1. 实机运行 `dist/峻晨木业Studio-v0.0.1.exe` 做安装/卸载/快捷方式/图标人工验收（自动打包与免安装冒烟已验证）
2. 架构细化（可选）：将 `business-main.cjs` 业务 IPC 拆为 toolkit `provides` capability，接入 `BaseWindow`/toolkit `protocol`/`logger`/`store`；当前基座迁移功能闭环已完成
3. 基座闭环后开始 Step 3.2：Vue 3 + TypeScript UI 壳迁移（`pilot/vue-login` 登录页试点可续做；核心 `src/modules` / Three.js / 几何保持框架无关）

- 2026-12-24 清理：已删除旧 Vite 配置/脚本、`branding/` 自定义 NSIS 资源、`desktop/` 原包字节码参考文件、旧 `release/`/`app/`/`build/`（仅保留 `build/icon.png`）与历史还原脚本目录；`dist/` 保留最新打包产物。

- 2026-12-25 目录分层：`src/renderer/app-main.js` → `src/renderer/app-main.js`；`src/renderer/modules/*` 按职责分为 `core/geometry/materials/machining/ui/features`；`src/renderer/plugins/*` → `src/renderer/plugins/*`；所有 import 路径与 webpack 插件入口已同步，打包与 12 场景基线通过。

- 2026-12-25 工程化补充：接入 Vitest（`npm test`），新增 core 数值校验、指纹/工程缓存、本地报价引擎、YJL 容器解析 8 个单测。

- 2026-12-25 可读化拆分批次 1：从 `app-main.js` 提取纯 Three.js 场景概览合批/轮廓逻辑 → `src/renderer/modules/geometry/overview-builder.js`（`buildOverviewGroup` / `rebuildOverviewSilhouette` / `disposeOverviewGroup`），12 场景基线通过。

- 2026-12-25 可读化拆分批次 2：从 `app-main.js` 提取 `PluginManager` → `src/renderer/modules/core/plugin-manager.js`、`AutosaveManager` → `src/renderer/modules/core/autosave-manager.js`；打包与 12 场景基线通过。

- 2026-12-25 可读化拆分批次 3：提取 `ProfileHandleMarkers` → `src/renderer/modules/geometry/profile-handle-markers.js`（依赖 three + geometry-core 导出）；打包与 12 场景基线通过。

- 2026-12-25 可读化拆分批次 4：提取 `renderRecentProjectsPage` → `modules/features/recent-projects-page.js`，`createMaterialDrawerController` → `modules/ui/material-drawer.js`；打包与基线验证通过。
