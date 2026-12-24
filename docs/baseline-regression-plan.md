# 基线回归方案（Step 0 · 保真重构前冻结）

> 版本：baseline v1.0 · 日期：2026-12-23 · 适用代码：保真源码化（Phase 1）开始前的当前工程

## 1. 目标与原则

本方案把当前可运行工程冻结成一把「尺子」：

- **Phase 1（保真源码化）**：反混淆、重命名、拆模块后，必须做到数据/流程/导出/视觉与基线一致；
- **Phase 2（抽离核心）**：接口与契约冻结后，IPC / 数据格式 / 插件接口 / 计算结果不能漂移；
- **Phase 3（框架迁移）**：功能与数据仍以本基线为准；视觉基线在获得确认后可逐屏升级重录，但行为与数据不得回退。

四条原则：

1. **基线阶段不改业务行为**：除测试钩子（`ALU_SMOKE_SHOW`）外，任何功能调整都必须先记录，再作为新基线单独评审。
2. **证据优先**：每项改动必须提供基线脚本输出与截图差异，不以“看起来没变”作为通过依据。
3. **黄金文件只增不改**：默认情况下 `baseline/golden/**` 只读；更新黄金文件必须走「解释差异 → 确认是预期变更 → 重新记录」流程。
4. **保真优先于整洁**：Phase 1 的目标是行为等价，不是顺手优化；任何“顺便优化”都留到基线通过之后。

## 2. 基线组成

### 2.1 自动化基线（`npm run baseline`）

当前包含 12 个场景，黄金结果位于 `baseline/golden/`：

| # | 场景 id | 覆盖内容 | 主要断言 |
|---|---|---|---|
| 01 | `login-page` | 未登录启动登录页 | 标题/品牌文案/logo 加载、登录表单字段、`window.desktop` 全部接口名、`loginStatus`、注册提示 |
| 02 | `login-flow` | 本地账号登录 → 主窗口 | 登录页状态、`desktop.login` 返回、切到工作台（recentShell）、`account.json` 写入与 SHA-256 摘要 |
| 03 | `recent-page` | 最近工程起始页 | 标题、品牌、版本文案、示例卡片、导航/按钮、账号入口、`loginStatus`/`accountMe` |
| 04 | `open-sample-frame` | 打开内置「方形框架示例」 | 标题（含 `*`）、12 个对象、对象树文本、canvas 存在、appInert、无弹窗、无 JS 错误、截图 |
| 05 | `personal-center` | 个人中心弹窗 | 弹窗文案（本地账号、权益、纯本地、已登录）、按钮列表、未保存切换、截图 |
| 06 | `bom-dialog` | 「清单与图纸」弹窗 | 弹窗 class、文本骨架（日期归一）、按钮列表、截图 |
| 07 | `catalog-dialog` | 本地成品库弹窗 | 7 个离线成品名称/评分骨架、按钮列表、截图 |
| 08 | `quote-engine` | 本地报价引擎 | `ready`/`saveSettings`/`compute` 数值结果、导出 xlsx 文件名模式、ZIP 条目、sheet XML（日期归一） |
| 09 | `settings-roundtrip` | 设置持久化 IPC | 默认值 null、写入/读回 view/tool/shortcuts/drawer/pegboard/manual，缺失 key 返回 |
| 10 | `api-surface` | 只读 IPC 契约 | `desktop` 键清单、账号/权益/报告/渲染状态、7 个成品条目元数据、预览/缩略图字节长度与 SHA 校验、recent/cam/recovery |
| 11 | `renderer-pdf` | 本地 BOM 渲染器 + PDF | `local-bom-renderer.mjs` 导出键、隐藏窗口 `printToPDF` 产出 `%PDF-` 且大小合理 |
| 12 | `yjl-catalog` | YJL 容器解析 | 7 个本地成品 `.YJL` 的 SHA-256 与 catalog 一致、v2 容器可解码、实体/连接/材质等计数、内嵌预览 PNG 长度 |

配套：

- `baseline/golden/*.json`：每个场景的归一化结构化结果；
- `baseline/golden/screenshots/*.png`：6 张关键界面截图（登录、最近工程、示例工程、个人中心、BOM、成品库）；
- `baseline/compare-screenshots.py`：截图像素对比（差异像素比例，默认阈值 1%）。

### 2.2 手工交互基线（`baseline/manual-checklist.md`）

自动化暂未覆盖的鼠标拖拽、文件对话框、快捷键、CAM/RBZ、插件运行时、性能感受等，按清单人工回归并记录证据。

### 2.3 构建与安装包检查（每次里程碑执行）

- `npm run build` 成功；
- `npm run dev` 可进入最近工程页、打开示例、建模/导出无报错；
- `npm run package` 生成 `release/峻晨木业Studio-v0.0.1.exe`（版本见 `package.json`）与 `release/win-unpacked/`；
- 打包产物冒烟：登录页/主界面标题、logo、`window.aluErrors=[]`；
- 安装向导页面文案与 `branding/customFinish.nsh` 定义的完成页布局正常。

## 3. 执行方式

```bash
npm run baseline              # 全量对比（默认不比较截图像素）
npm run baseline:ui           # 全量对比 + 截图像素对比（需要系统 Python + Pillow + numpy）
npm run baseline:list         # 列出场景

# 定向场景
node baseline/run.cjs --only=open-sample-frame
node baseline/run.cjs --only=open-sample-frame --screenshots

# 仅在确认是预期变更时更新黄金结果（需在提交说明中写清原因）
npm run baseline:record
```

运行器行为：

- 每个 Electron 场景使用隔离临时目录 `.baseline/runs/<id>/userdata`（固定测试账号 `13800138000 / baseline-pass`）；
- 自动注入 `ALU_SMOKE=1`、`ALU_SMOKE_EVAL`、`ALU_SMOKE_WAIT_MS`、`ALU_SMOKE_SHOT`、`ALU_SMOKE_SHOW=1`（截图场景）；
- 解析 `SMOKE_EVAL` / `SMOKE_RESULT` / `SMOKE_RENDERER` / `SMOKE_PDF` 输出，归一化临时路径、动态时间与文件名时间戳；
- 任一场景出现 `SMOKE_EVAL_ERROR`、`SMOKE_LOAD_FAIL`、`SMOKE_PDF_ERROR`、`[renderer:error]`、非 0 退出码或超时均判失败；
- 结果通过对象字段逐项 diff（输出具体路径、期望值、实际值，最多 25 处）。

`ALU_SMOKE_SHOW=1` 是基线脚本新增的测试钩子：截图场景会短暂显示窗口，确保 Chromium 对隐藏窗口不做节流、WebGL/canvas 真实绘制后再 `capturePage()`；非截图场景仍保持隐藏运行。

## 4. 通过门禁

### Phase 1（保真源码化）通过条件

- [ ] `npm run baseline:ui` 12/12 通过，且 6 张截图差异均 ≤ 1%（当前基线复跑为 0.000%）；
- [ ] `baseline/manual-checklist.md` 的 P0 项全部人工通过；
- [ ] `npm run build`、`npm run package` 成功，打包产物冒烟通过；
- [ ] 无新增 `window.aluErrors` 或控制台 `[renderer:error]`；
- [ ] 导出样本（xlsx、BOM HTML/PDF 等）人工抽检与基线一致；
- [ ] 任何黄金文件改动都有书面原因并经确认。

### Phase 2（抽离核心）通过条件

- [ ] 上述全部通过；
- [ ] `api-surface` 中 `desktop` 键清单与 `window.desktop` 行为不变（除非单独批准接口升级）；
- [ ] `yjl-catalog` 与 `quote-engine` 黄金结果不变（数据格式、算法结果不变）；
- [ ] 插件 API 契约与示例插件冒烟通过（`examples/plugins/selection-report`）。

### Phase 3（框架迁移）通过条件

- [ ] 数据与业务场景（`quote-engine`、`settings-roundtrip`、`api-surface`、`yjl-catalog`、`renderer-pdf`）必须完全通过；
- [ ] UI 场景的功能断言必须通过；截图可按已批准的新设计重新录制新基线；
- [ ] 手工清单 P0 项逐屏回归。

## 5. 失败处理与基线更新流程

1. 先看失败项是**数据/计算类**还是**时序/环境类**：
   - 计算类（quote、YJL、设置、IPC 返回）任何差异都先按缺陷排查；
   - 时序类（截图、加载中状态）优先稳定等待条件，不通过放宽断言掩盖。
2. 若确认是预期变更（例如 Phase 3 有意改版 UI）：
   - 在变更说明中列出改动原因、影响场景；
   - 重新 `npm run baseline:record` 并人工检查截图 golden；
   - 单独提交黄金文件更新，不与功能代码混在同一提交（便于回溯）。
3. 禁止通过删除失败场景或把断言改成常量来“通过”。

## 6. 当前已识别覆盖缺口（后续补齐）

以下内容已列入手工清单，计划在 Phase 1 完成前逐步脚本化：

- **鼠标/键盘级建模交互**：拖拽放置型材、推拉、吸附、旋转/平移、批量选择、快捷键；
- **系统文件对话框**：保存/另存为/打开、导出 xlsx/csv/html/pdf/dxf/step、导入外部工程（可用可注入 dialog stub 或 CDP 扩展）；
- **插件运行时**：11 个内置插件安装/禁用/卸载、示例插件加载与命令执行；
- **Ruby CAM**：`prepareBoardContours`、`nestPreparedBoards`、`exportBoardNc`、`cam-profile` 读写；
- **RBZ**：`loadRbz`/`runRbz`/`commandRbz`/`closeRbz` 可信 Ruby 子集执行；
- **关闭确认与退出**：脏工程关闭三按钮（保存并退出/不保存/取消）、退出登录不触发保存确认；
- **性能基线**：示例工程打开耗时、拖动旋转 FPS、内存峰值；
- **第三方资源/字体/贴图加载**：材质、海洋板、型材库目录检索与搜索。

## 7. 基线冻结信息

- Git 初始提交（功能代码基线）：`f1e7d3e chore: initialize junchen-studio offline workbench`
- Step 0 增加的测试钩子：`src/main/business-main.cjs` 中 `ALU_SMOKE_SHOW`
- 基线脚本与黄金结果：`baseline/**`（提交后建议打本地 tag `baseline-v1`）
- 版本：`0.0.1` · 产品名：`峻晨木业Studio` · 数据目录：`%APPDATA%\junchen-studio`
