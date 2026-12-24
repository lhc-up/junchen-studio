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
src/main/index.js         宿主入口：用户数据目录/特权协议设置 + exposeHostRuntime + createHost + 挂载内置业务包
src/main/pkg.js           业务包入口（definePkg；activate 启动业务主进程，后续继续迁入 capability）
src/preload/index.js      toolkit preload init + 现有 window.desktop 预加载
src/renderer/index.js     主页面入口（引入 CSS 与 ../main.js）
src/renderer/account.js   登录页入口
src/modules/*             50 个共享业务模块
src/plugins/*             11 个内置插件（webpack 独立 ESM 入口 → /plugins/<id>/index.js）
resources/                安装包资源镜像：marine-cam、local-catalog、desktop、ruby、tools
build/icon.png            唯一图标输入（由 branding/logo-source.png 生成）
src/main/business-main.cjs         现有业务主进程实现（由宿主入口加载，逐步迁入 pkg）
```

## 已完成

- Electron 22.3.1 适配：`protocol.handle` → `registerBufferProtocol` 同步适配、`Response`/`structuredClone` 垫片、`webUtils.getPathForFile` 兜底
- frame webpack 构建：main/preload/renderer 编译通过；插件以 ESM 入口输出并通过原生动态 import 加载；开发态 `/api/plugins` 中间件与生产 `api/plugins` 资产
- toolkit 宿主：`exposeHostRuntime` + `createHost()`，在 dev / 打包态通过 `createRequire` 挂载内置业务包（`[host] 已挂载业务包：junchen-studio`）；用户数据目录迁移与 `app://` 特权协议声明已上收宿主，业务主进程由 `pkg.js` 的 `activate()` 启动
- 生产打包：`base-client pack --dir --env prod`、`base-client installer --env prod` 成功；产物 `dist/win-unpacked/`、`dist/junchen-studio-prod-v0.0.1.asax`、`dist/峻晨木业Studio-v0.0.1.exe`
- 资源迁移：`resources/desktop/local-bom-renderer.mjs`、`rbz-shim.rb`、`resources/ruby/rbz-runner.rb`、`resources/tools/*.py` 随包分发
- 基线：`baseline/run.cjs` 自动使用 `dist/win-unpacked/*.exe`；Electron 22 / Chromium 108 下重录 6 张截图；`node baseline/run.cjs --screenshots` **12/12 PASS，截图 0.000%**

## 已知注意点

- `bytenode: false`（`bc.config.js`）：Electron 22 字节码上下文动态 import 本地 `.mjs` 报 `Invalid host defined options`；按需再评估
- `desktop/*.jsc` 与 `release/` 旧产物仅作参考/历史，不再参与构建；旧 Vite 配置与脚本已移除
- 开发态 v1 遗留：点击示例在极早期可能落入空工程（基线已通过加长等待稳定；生产打包版正常），后续框架迁移时处理
- 业务主进程实现仍在 `src/main/business-main.cjs`（已由 `src/main/pkg.js` 的 `activate()` 启动），尚未拆分为 `provides` capability / toolkit `BaseWindow`/`protocol`/`logger`/`store`
- 安装包（`dist/峻晨木业Studio-v0.0.1.exe`）已生成，尚未在本轮做人工安装/卸载走查

## 下一步

1. 将 `src/main/business-main.cjs` 的业务 IPC/本地服务逐步迁入 `src/main/pkg.js`（`definePkg` + `provides` capability / `activate`），接入 toolkit `BaseWindow`、`protocol`、`logger`、`store`
2. 用 `dist/峻晨木业Studio-v0.0.1.exe` 做实机安装/卸载/快捷方式/图标验证
3. 清理旧文档、`electron/` 适配层与残余依赖；随后开始 Step 3.2：Vue 3 + TypeScript UI 壳迁移（核心 `src/modules` / Three.js / 几何保持框架无关）
