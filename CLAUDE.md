## 当前基座（2026-12-24 起）

- 构建已迁移到 `@base-client/frame@0.1.2` + `@base-client/toolkit@0.1.4` + Electron 22.3.1（webpack，非 Vite），入口：
  `bc.config.js`、`electron-builder.config.js`、`src/main/index.js`（宿主）、`src/main/pkg.js`（业务包）、`src/preload/index.js`、`src/renderer/{index,account}.js`。
- 常用命令：`npm run dev`（base-client dev:app）、`npm run dev:web`、`npm run build`、`npm run package:dir`、`npm run package`、`npm run installer`；基线 `npm run baseline` / `baseline:ui` 自动用 `dist/win-unpacked/` 打包版。
- 旧 `vite.config.mjs`、`scripts/build.cjs`、`scripts/dev.cjs`、根 `index.html`/`account.html` 已移除；`src/main/business-main.cjs` 仍被宿主加载，后续迁入 `pkg`/capability。
- 详见 `docs/frame-migration.md`；以下历史说明中 Vite/Electron 44 部分保留作参考。

# 峻晨木业Studio（junchen-studio 离线桌面版）

由原 Electron 安装包 `D:\software\yujing-aluminum-workbench`（v0.5.22）还原前端源码、移除云端授权，
并用 Electron 44.9.3 重新包裹的**全离线桌面客户端**。登录页与个人中心保留但为本地账号
（`src/main/lib/auth.cjs`，`userData/account.json`，不联网；首次登录任意合法手机号+密码自动建号）。
架构、云端资源处理、加密/字节码清单与限制见 `README.md`。

## 常用命令

```bash
npm run dev            # 本地调试：Vite(HMR) + Electron 窗口（不要用浏览器调试）
npm run build          # 构建前端产物到 build/（由 Electron 内置 Node 运行 Vite 8）
npm start              # Electron 加载 build/ 运行
npm run package:dir    # 打包免安装目录 release/win-unpacked
npm run package        # 生成 NSIS 安装包到 release/
npm run format         # Prettier 格式化 src/、electron/、scripts/
```

## 关键约定

- 主进程在 `electron/`：`main.cjs`（登录窗口/主窗口切换、`app://` 协议、IPC、关闭前保存确认）、
  `preload.cjs`（暴露 `window.desktop`，含本地账号 `login/loginStatus/accountMe/accountLogout/openRegistration`）、
  `lib/*`（本地账号/存储/YJL/进程/本地成品库/本地报价/XLSX）。
  账号、权益、个人中心均为本地实现，不调用任何云端接口；云端支付/更新/studio-quote 接口不暴露。
- 登录页 `account.html` / `account-login.js` / `account.css` 已纳入 Vite 构建；未登录显示登录窗口，登录后打开主窗口，
  个人中心「退出登录」返回登录窗口。关闭有未保存修改的工程会弹「保存并退出 / 不保存 / 取消」。
- `desktop/` 是原包桌面文件，仅 `local-bom-renderer.mjs`（被主进程动态 import）与 `rbz-shim.rb`（RBZ Ruby 兼容层）
  仍被使用；`main.jsc`、`rbz-worker.jsc`、`preload.cjs`、`cloud-license-*.pem` 仅作参考保留。
- 运行时资源：`resources/marine-cam`（随包 Ruby 3.3 + CAM 脚本）、`resources/local-catalog`（本地成品库种子）、
  `tools/*.py`（外部导入/SKP，需系统 Python；SKP 还需 SketchUpAPI.dll：查找 `ALU_SKETCHUP_API` →
  `tools/SketchUpAPI.dll` → `resources/sketchup/SketchUpAPI.dll` → `D:/su2022/SketchUpAPI.dll`）。
- 品牌/图标资源：源图 `branding/logo-source.png`，`python scripts/make-brand-assets.py` 生成 `public/assets/icons/junchen-studio.{png,ico}` 与 `branding/installer{Sidebar,Header}.bmp` 等；`package.json` 的 `build.win.icon`、`build.nsis.*` 引用这些文件。
- 为兼容旧工程与数据，内部标识 `.yujing` 扩展名、YJL 魔数/加密密钥、`localStorage` 键名等保留旧字符串，不要随品牌改名。
- 已知问题见 `docs/known-issues.md`（KI-001 渲染引擎缺失、KI-002 SKP DLL 等）。
- 打包时 electron-builder 把 `build/` 打入 asar，`public/assets`/`public/vendor` 走 extraResources 到
  `resources/app/app/{assets,vendor}`，`local-bom-renderer.mjs` 的 `../app/assets` 依赖此布局；开发态
  `src/main/business-main.cjs` 会自动创建 `app/assets` 目录联接指向 `public/assets`。
- 离线资源均已本地化：页面只请求同源 `/api/plugins` 与 `/assets/**`；云端成品库改为 `userData/catalog` 本地库；
  报价引擎本地计算/导出 xlsx；报告导出直接放行。
- 前端源码在 `src/`：`src/main.js` + `src/modules/*.js`（50 个语义模块）+ `src/plugins/<id>/{plugin.json,index.js}`（11 个）；已做机械反混淆与语义模块命名（无 `_0x`，导入别名按模块名生成；函数名为确定性占位名，导出别名保留原 `a/b/c`），由 Vite 直接构建；没有原始 TS/JSX/sourcemap。原 `dist/`、`plugins/` 仅存在于 `baseline-v1` 及更早提交。
- 原安装目录 `D:\software\yujing-aluminum-workbench` 与 `resources/app.asar` 保持原样，不要改动。
- 原项目还原细节：`scripts/decrypt-enc.cjs`、`README.md`「原还原过程记录」。

## 调试/验证

- `ALU_SMOKE=1 ALU_SMOKE_WAIT_MS=6000 ./node_modules/electron/dist/electron.exe .` 可无交互冒烟（输出
  `SMOKE_RESULT` JSON，含 `window.aluErrors`）。可选 `ALU_SMOKE_CLICK`（选择器）、`ALU_SMOKE_EVAL`（异步 JS）、
  `ALU_SMOKE_SHOT`（截图）、`ALU_SMOKE_PDF`、`ALU_SMOKE_RENDERER`。
- 用户数据目录固定为 `%APPDATA%\junchen-studio`（首次启动会从旧目录 `%APPDATA%\yujing-aluminum-studio` 迁移），与原版 `%APPDATA%\屿镜铝型材设计工作台` 隔离。

## 会话数据

Claude Code 的本项目会话记录在 `~/.claude/projects/F--myProject-aluminum-studio/`，
新会话请在本目录（`F:\myProject\aluminum-studio`）启动。
