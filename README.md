> **当前分支（phase3/base-client-integration）构建基座已切换为 `@base-client/frame` + `@base-client/toolkit` + Electron 22.3.1**
> （webpack，宿主+业务包模型）。最新命令、目录与迁移状态见 [`docs/frame-migration.md`](docs/frame-migration.md)；
> 下文 Vite 8 / Electron 44 / 旧 `release/` 相关描述为迁移前历史记录。
>
# 峻晨木业Studio · 离线桌面版（二次开发工程）

由原 Electron 安装包（`D:\software\yujing-aluminum-workbench`，v0.5.22）还原并改造的**全离线桌面客户端**。
原应用是「原生 ES Modules + Three.js 0.183 + manifold-3d」的纯前端单页应用（非 Vue/React），
本工程在其解密后的模块之上补齐 Vite 构建链路，并重写了 Electron 主进程（`electron/`）；
登录页与个人中心保留但改为**纯本地账号**（不联网、不调用任何云端接口），云端授权逻辑已移除。

## 快速开始

```bash
npm install            # 安装依赖（含 Electron 44.9.3、electron-builder）
npm run dev            # 本地调试：启动 Vite 开发服务器 + Electron 窗口（HMR 生效；不再用浏览器调试）
npm run build          # 构建前端产物到 build/
npm start              # 用 Electron 加载 build/ 运行（生产预览）
npm run package:dir    # 打包为免安装目录 release/win-unpacked/
npm run package        # 构建并生成 NSIS 安装包（release/）
npm run format         # Prettier 格式化 src/、electron/、scripts/
```

> `npm run dev` / `npm run build` 通过脚本调用 **Electron 内置 Node** 运行 Vite 8，
> 因此系统 Node 18 也能执行；如 Electron 二进制未自动下载，可在 Node 22+ 下执行
> `node node_modules/electron/install.js`（可设置 `ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/`）。

> 本地调试固定走 Electron（`window.desktop` 由 `src/preload/desktop.cjs` 注入）。应用存在大量仅桌面可用的能力，
> 纯浏览器模式无法完整运行，见下文「纯 Web 可行性评估」。

## 目录结构

```
junchen-studio/
├── index.html                 # 主页面入口（开发态加载 /src/main.js；构建后由 Vite 重写为 /bundle/index-*.js）
├── account.html / account-login.js / account.css   # 本地账号登录页（不走网络接口）
├── cad-render.html            # CAD 渲染宿主页（未纳入构建）
├── src/
│   ├── main.js                # 前端主入口（机械反混淆后的可维护源码）
│   ├── modules/*.js           # 50 个共享业务模块（语义文件名，已去混淆并更新引用）
│   └── plugins/               # 11 个内置插件源码
│       └── <id>/{plugin.json,index.js}
├── public/
│   ├── assets/                # 静态资源（图标/缩略图/型材库目录 JSON/字体等）
│   └── vendor/manifold-3d/manifold.wasm
├── electron/                  # 离线版 Electron 主进程（新写、可读）
│   ├── main.cjs               # 窗口/登录窗口切换、app:// 静态协议、全部 IPC 实现、打印 PDF、冒烟测试
│   ├── preload.cjs            # 暴露 window.desktop API（含本地账号接口）
│   ├── lib/
│   │   ├── store.cjs          # 设置 / 最近工程 / 缩略图 / 恢复副本 / 机床配置 持久化（首次迁移原版视图设置）
│   │   ├── auth.cjs           # 本地账号（userData/account.json；首次登录自动创建；无网络请求）
│   │   ├── yjl.cjs            # YJL 工程容器解析（AES-256-GCM + deflateRaw，读取预览图/JSON）
│   │   ├── processes.cjs      # 随包 Ruby（CAM / RBZ）与 Python 工具调用
│   │   ├── catalog.cjs        # 本地成品库（替代云端成品库）
│   │   ├── quote.cjs          # 本地报价计算与 Excel 导出
│   │   ├── xlsx.cjs           # 极简单表 XLSX 生成器
│   └── ruby/rbz-runner.rb     # RBZ 可信纯 Ruby 子集运行器
├── resources/
│   ├── marine-cam/            # 从原安装包复制的 Ruby 3.3 运行时 + CAM 脚本（30MB）
│   └── local-catalog/         # 从原客户端缓存导出的 7 个本地成品（含 YJL 与预览图）
├── desktop/                   # 原包桌面文件（保留参考）：local-bom-renderer.mjs、rbz-shim.rb 仍被使用
├── tools/                     # 原包 Python 工具：read_external_project.py / write_skp.py 等
├── scripts/
│   ├── dev.cjs / build.cjs    # Electron 内置 Node 驱动 Vite
│   └── decrypt-enc.cjs        # 原安装包 *.enc 解密还原工具
├── vite.config.mjs
├── package.json               # 含 electron-builder 打包配置
├── build/                     # 前端构建产物（已 gitignore）
└── release/                   # 安装包 / 免安装目录输出（已 gitignore）
```

## 离线化改造要点

1. **登录与个人中心改为本地实现（不联网）**
   - 保留 `account.html` / `account-login.js` / `account.css` 登录页（已纳入 Vite 构建）：
     首次使用任意 11 位手机号 + 密码登录即在本机 `userData/account.json` 创建本地账号，
     密码仅以本机 SHA-256 摘要保存；之后需使用同一手机号与密码登录。
   - 未登录时只打开登录窗口；登录成功后进入主窗口；个人中心对话框显示本地账号/导出权益/工程隐私，
     「退出登录」会按未保存确认后返回登录页；菜单栏与启动页的「个人中心」入口已恢复。
   - 所有账号能力走 `src/main/lib/auth.cjs` 与 `account:*` IPC，**不发起任何网络请求**。
   - `src/renderer/plugins/quote` 删除 Studio 老板账号登录表单 / 权限检查，直接进入报价工作区；
     `src/renderer/plugins/frame` 删除上传前登录校验；`src/renderer/plugins/bom` 删除「会员权益」页签与权益卡片；
     `src/renderer/modules/report-access.js` 报告访问 / 预览直接放行。
   - 云端账号/权益/点数/支付/更新/studioQuote 相关接口仍不暴露。
2. **Electron 桌面壳**
   - 使用 Electron `44.9.3`（与原包一致），`app://bundle/` 自定义协议提供生产静态资源（`/assets`、`/vendor`、
     `/api/plugins` 由主进程直接映射）。
   - `window.desktop` 的本地实现覆盖：工程保存/打开/最近工程/缩略图/自动恢复/拖放打开、视图/工具/快捷键/抽屉/洞洞板设置、
     导出文本/字节/CAD/PDF/HTML、本地 BOM 渲染（`desktop/local-bom-renderer.mjs`）、CAM（随包 Ruby）、
     RBZ（随包 Ruby 子集）、本地成品库、本地报价、插件安装等。
   - 开发态由 `scripts/dev.cjs` 同时拉起 Vite 与 Electron；生产态由 `scripts/build.cjs` + electron-builder 打包
     （`files` 打入 `build/`，`extraResources` 携带资源、Ruby、工具与渲染器）。
3. **全离线运行**
   - 页面运行期只请求同源 `/api/plugins` 与 `/assets/**`，没有外部 HTTP 请求。
   - 云端能力全部本地替换：账号/权益/点数/支付/更新 → 删除；云端成品库 → 本地成品库；云端报价服务 → 本地报价引擎。

## 纯 Web 可行性评估（结论：不可行，已统一改为 Electron 调试）

| 能力 | 依赖 | 纯 Web 能否运行 |
| --- | --- | --- |
| 板材加工轮廓 / 排版 / NC 代码 | 随包 Ruby 3.3 + `marine-cam/cam-core`（`prepare_contours.rb`） | 否（需本地进程） |
| RBZ 插件（纯 Ruby 子集） | 随包 Ruby + `rbz-shim.rb` + 工作进程读写工程状态 | 否 |
| 导入 SKP / MAYCAD、导出 SKP | Python 3 + `SketchUpAPI.dll`（`tools/*.py`） | 否（原生 Python / DLL） |
| 工程文件读写、最近工程、缩略图、自动恢复 | 本地文件系统 | 否 |
| 拖放打开工程、打开插件目录、安装插件 | Electron `webUtils` / 文件系统 | 否 |
| 导出 PDF / 本地 BOM 渲染（XLSX/CSV/HTML） | Electron `printToPDF` + Node 版 `local-bom-renderer.mjs` | 否 |
| 照片级渲染工作室（原「效果图渲染」） | 外部 Blender Cycles + Intel OIDN（原逻辑在主进程字节码中） | 否；原版与离线版均未随包 Blender，记为待开发功能（KI-001） |
| 本地报价计算与 Excel 导出 | 本地报价引擎（Electron 主进程） | 否（离线版已本地实现） |

因此后续开发调试请使用 `npm run dev`（Electron），不要再以浏览器方式调试。

## 云端资源与本地化处理

- **基础资源均已本地**：型材目录 `public/assets/catalog`、模板、图标、字体、`manifold.wasm` 等均在包内；
  原前端没有外部 API fetch（只有 Vite 产生的同源 `/api/plugins` 与 `/assets`）。
- **已拉到本地的云端资源**：
  - 原客户端缓存 `%APPDATA%\屿镜铝型材设计工作台\catalog-cache` 中的 7 个成品（YJL 工程 + 预览 PNG）
    已解密校验（文件名哈希 = YJL 的 SHA-256）并放入 `resources/local-catalog/`，首次运行复制到
    `%APPDATA%\junchen-studio\catalog\` 作为本地成品库种子。
- **被替换 / 移除的云端功能**：
  - 云端账号登录、设备绑定、权益/导出点数、支付、报告解锁、软件更新（`https://yujingstudio.cn/...`）：全部移除或本地化；
    登录页与个人中心现为本地账号（`account.json`），不联网。
  - 云端「成品库」：改为本地成品库（列表/预览/插入/搜索/上传/评分/评论均落在本地 userData）。
  - 云端「Studio 报价」与老板账号：改为本地报价引擎（按原界面公式 `米数 = 长×数量÷1000÷(1−损耗率)` 计算，
    导出 `.xlsx`）。原云端默认价格库未在本地缓存中出现，离线版初始价格表为空，需在「⑤ 价格库」中维护。
- **原始数据未改动**：原安装目录 `D:\software\yujing-aluminum-workbench` 及原 `%APPDATA%\屿镜铝型材设计工作台`
  的账号 / 设备 DPAPI 缓存保持不变；离线版使用独立目录 `%APPDATA%\junchen-studio`。

## 加密 / 字节码 / 混淆资源清单与重写评估

| 资源 | 原状态 | 离线版处理 | 重写难度与可行性 |
| --- | --- | --- | --- |
| `src/renderer/app-main.js` + 50 个业务模块 + 11 个插件 `index.js`（原为 62 个 `.enc`） | AES-256-GCM 加密，主进程运行时解密 | 已全部离线解密 + Prettier 格式化；工程内已无 `.enc` | 不涉及重写；产物级源码（`_0x…` 标识符），可读可局部改写 |
| `desktop/main.jsc`（约 426KB） | V8 字节码，未反编译 | 由 `src/main/business-main.cjs` + `src/main/lib/*` 重写替代 | **中**，已完成：按前端 IPC 调用反推契约实现了本地能力；个别原实现细节（如 Blender 渲染管线）未复刻 |
| `desktop/rbz-worker.jsc`（约 18KB） | V8 字节码 | 由 `electron/ruby/rbz-runner.rb` + 原 `rbz-shim.rb` 替代 | **低-中**，已完成：纯 Ruby 子集加载/命令/事件/操作回传已验证 |
| `desktop/preload.cjs` | 混淆后的 CommonJS | 由可读的 `src/preload/desktop.cjs` 替代 | **低**，已完成 |
| `desktop/local-bom-renderer.mjs`（4.4MB） | 明文但压缩打包的 ESM | 原样复用（通过动态 import） | **高**（数千行打包代码），但无需重写，保留文件与依赖即可 |
| `.YJL` 工程文件 | AES-256-GCM（密钥 = SHA-256("Yujing workbench project container v1")，deflateRaw 载荷） | 已实现解析（`src/main/lib/yjl.cjs`），仍与前端加密容器互通 | **低** |
| `aluminum-account.dpapi` / `aluminum-device.dpapi` | 账号令牌 DPAPI 封装（已不必要） | 不再使用 | 无需处理 |

## 品牌与图标

- 品牌图标输入：`build/icon.png`（1024×1024，由原品牌源图生成）。
- 运行 `python scripts/make-brand-assets.py` 可重新生成：
  - 界面 logo `public/assets/icons/junchen-studio.png`（1024×1024）；
  - 应用图标 `public/assets/icons/junchen-studio.ico`（16–256 多尺寸）；
  - 安装向导品牌图 `branding/installerSidebar.bmp`（164×314）、`branding/installerHeader.bmp`（150×57）
    及 `branding/*Icon.ico`（安装/卸载/向导头部图标）。
- `package.json` 的 `build.win.icon` 与 `build.nsis.*` 引用上述资源；品牌文案（峻晨木业 / JUNCHEN STUDIO）
  分布在 `index.html`、`account.html`、`src/renderer/app-main.js`、`src/renderer/modules/*`、`src/renderer/plugins/render-studio/index.js`、
  `src/main/business-main.cjs` 与 `package.json`。
- 为兼容原版工程文件，`.yjl` 扩展名、`.yujing` 旧扩展名、YJL 容器魔数/密钥、`localStorage` 键名等内部标识保持不变。
- 离线版用户数据目录由 `%APPDATA%\yujing-aluminum-studio` 改为 `%APPDATA%\junchen-studio`，
  首次启动会自动迁移旧目录数据。

## 已知限制 / 已知问题

> 详细记录见 [`docs/known-issues.md`](docs/known-issues.md)。

- `src/` 已从基线 `dist/`、`plugins/` 完成机械反混淆与模块整理：`_0x…` 与短标识符已按作用域安全重命名为确定性占位名（`fn1`/`arg1`/`local1` 等）；50 个分包已重命名为语义模块文件名（`src/renderer/modules/*.js`）并同步重写导入路径/别名（`textGeometry_c` 等）；字面量与方括号属性访问已归一化。仍保留原模块导出别名（`a/b/c`）、占位函数名；`src/renderer/app-main.js` 仍为单入口闭包，领域拆分顺延到 Phase 2。没有原始 TS/JSX、sourcemap。
- **效果图渲染工作室（待开发，KI-001）**：原客户端安装包本身未随包 Blender 引擎（原版也未实现完整照片级渲染）；原主进程字节码只含调度逻辑
  （查找 `vendor/blender` → 调 `blender.exe` Cycles/OIDN），仅把官方 blender.exe 放到该目录还需匹配原引擎的渲染脚本/配置。
  当前 UI 明确返回不可用；后续作为功能项接入渲染引擎。
- **SKP 导入/导出**：`tools/read_external_project.py`、`tools/write_skp.py` 需要系统 Python（本机实测 3.10.11）
  与 `SketchUpAPI.dll`（SketchUp 2022 C API，可安装 SketchUp 或从 SDK 获取）。
  DLL 查找顺序：环境变量 `ALU_SKETCHUP_API` → `tools/SketchUpAPI.dll`（可随项目/打包携带）→
  `resources/sketchup/SketchUpAPI.dll` → 旧默认 `D:/su2022/SketchUpAPI.dll`；同目录依赖 DLL 放在一起即可。
  MAYCAD Scene XML 导入只依赖 Python（无需 DLL）。
- **报价默认价格库**：云端默认价目未在本地缓存中留痕，首次使用价格库为空（可手动编辑并保存到本机）。
- **效果图渲染（Blender 引擎，待开发 KI-001）**：原客户端安装包只包含主进程字节码（`resolveRenderEngineDir` / `resolveBlenderExecutable` /
  `getRenderEngineStatus` / `runCyclesRender` 等调度逻辑），**不含 Blender 本体，也未发现自动下载逻辑**；运行时会查找外部
  `vendor/blender` 目录，缺失即提示「未找到Blender Cycles渲染引擎（请确认vendor/blender已就位）」。原版与离线版均未随包该引擎，作为后续功能项。
- **本地成品库**：原客户端当前显示的 7 个云端成品已全部导出到本地（与原客户端 `catalog-cache` 中的 7 项一致）。
  离线版不发起联网请求：后续云端新增成品不会自动同步，上传 / 评论 / 评分只写本机库；原安装版仍可正常联网访问云端社区。
- **下载更新**：已移除。

## 插件二次开发

模块台账见 [`docs/source-architecture.md`](docs/source-architecture.md)，插件 API 契约见 [`docs/plugin-api.md`](docs/plugin-api.md)。

参考 `examples/plugins/selection-report/`：新建 `src/renderer/plugins/<id>/plugin.json` + `index.js`，导出
`export function activate(api) { … return () => cleanup(); }`。重启 `npm run dev` 后插件清单会自动被
`/api/plugins` 发现并加载。开发态「插件管理 → 安装本地插件」会复制到工程 `src/renderer/plugins/`；打包后则复制到
`%APPDATA%\junchen-studio\plugins\` 并由 `app://` 协议提供。

## 原还原过程记录（保留）

- 原包资源 `*.enc` 为 AES-256-GCM：密钥 `ae48f5e929fda316366d15f214b13934f498440b9524d54fb01a84065f551be3`，
  布局 `IV(12B) | AuthTag(16B) | Ciphertext`，AAD 为去掉 `.enc` 后的相对路径。
- 还原脚本：`scripts/decrypt-enc.cjs`（后续原应用升级时可复用）。
- Vite 适配：移除 importmap，改由 Vite 解析 `three/fflate/manifold-3d`；`/api/plugins` 清单与插件多入口构建；
  保留 `wasm-unsafe-eval` 供 manifold WASM；`preserveEntrySignatures: 'strict'` 确保插件入口导出 `activate`。
