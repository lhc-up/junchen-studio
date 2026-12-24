# 源码结构与模块台账（Phase 1）

> 更新：2026-12-24 · 对应分支 `phase1/source-reconstruction`（基线 `baseline-v1`）

## 目录总览

```
index.html / account.html / *.css / account-login.js   页面与样式（Vite 直接处理）
src/
├── main.js                前端主入口/应用装配（由原 dist/main.js 机械反混淆）
├── modules/               50 个共享业务模块（语义文件名，已重写导入路径/别名）
└── plugins/<id>/          11 个内置插件（plugin.json + index.js 源码）
electron/                  Electron 主进程、preload 与本地服务（lib/*）
resources/                 随包 Ruby CAM 运行时 + 本地成品库种子
tools/                     外部 SKP/MAYCAD 导入导出 Python 工具
baseline/                  基线回归脚本、黄金结果与手工验收清单
branding/                  品牌 logo 源图、安装向导图与自定义 NSIS 完成页
```

## 模块台账（src/modules）

| 模块 | 职责 |
|---|---|
| `app-logger.js` | 应用日志系统：日志收集、筛选、导出与未处理错误捕获 |
| `basic-frame.js` | 内置「方形框架示例」构造入口（12 根可编辑型材） |
| `board-machining-dialog.js` | 板件加工对话框：可加工板件选择、加工图与 NC 导出 |
| `clone-utils.js` | 工程/定义对象克隆清理工具 |
| `connection-drawings.js` | 连接加工图导出与预览入口 |
| `connection-install-dialog.js` | 连接件安装 / 连接加工对话框 |
| `connection-machining.js` | 连接加工计划校验与加工图数据 |
| `contour-geometry.js` | 闭合轮廓与多边形面积/合法性校验 |
| `dialog-utils.js` | 原生 dialog 弹窗兼容与焦点管理工具 |
| `dimension-anchors.js` | 尺寸标注基准点与实体边界锚点计算 |
| `dimension-geometry.js` | 尺寸标注端点投影与局部坐标几何 |
| `display-settings.js` | 显示设置（背景/边线/网格/样式）读取、默认值与保存 |
| `drawer-dialog.js` | 抽屉对话框懒加载入口 |
| `drawer-dialog-core.js` | 抽屉建模对话核心：放置工具、面板/支撑数量、重绑定 |
| `export-cad.js` | CAD 导出：场景网格收集、STEP 与 MAYCAD Scene 导出 |
| `geometry-bake.js` | 几何烘焙：型材加工结果烘焙为实体网格 |
| `geometry-core.js` | 核心几何与建模算法库（型材、滑块、轮廓、CAD 等） |
| `hardware-catalog.js` | 五金与拉手目录数据 |
| `hardware-geometry.js` | 五金开槽/孔位几何计算 |
| `internal-export-helper.js` | ES 模块导出 interop helper |
| `light-channel-dialog.js` | 灯槽/穿线孔联动开槽对话框 |
| `light-channel-specs.js` | 嵌入式铝槽 / 灯槽规格目录与计算 |
| `machining-accessories.js` | 加工配件数据（全牙螺杆、配套型材、螺钉规格） |
| `machining-features.js` | 加工特征解析（打孔、攻丝、起点/两端攻丝等） |
| `machining-plan.js` | 型材加工计划、加工图与导出 |
| `material-assets.js` | 内置材质资产与贴图预设（海洋板等） |
| `material-catalog.js` | 材质分类、颜色与属性目录 |
| `mesh-slicing.js` | 网格按平面剖切与轮廓线提取 |
| `model-transforms.js` | 模型变换矩阵、缩放/旋转与包围盒校验 |
| `number-validation.js` | 毫米数值解析与区间校验 |
| `panel-geometry.js` | 板材/面板几何、纹理方向与直纹亚克力规则 |
| `polygon-extrusion.js` | 带孔多边形挤出表面与边线生成 |
| `product-instance.js` | 成品实例参数、散件约束与整体改尺寸 |
| `product-templates.js` | 内置成品模板数据（海洋板餐柜等） |
| `product-thumbnail.js` | 成品缩略图渲染入口 |
| `profile-catalog.js` | 型材目录与默认型材规格 |
| `profile-clearance.js` | 型材端部净空/避让距离计算 |
| `profile-machining-mesh.js` | 型材加工网格与钻孔封闭性校验 |
| `profile-placement.js` | 型材放置、吸附与邻杆对齐 |
| `profile-placement-solver.js` | 型材布局与候选位置求解 |
| `profile-section.js` | 型材截面与包围盒 helper |
| `project-container.js` | YJL 工程容器编解码（AES-GCM、deflate、预览 PNG） |
| `project-identity.js` | 工程身份、未保存标识与版本令牌 |
| `project-preview.js` | 工程缩略图场景渲染 |
| `report-access.js` | 报告访问/预览放行与导出流程 |
| `report-styles.js` | 报告 HTML 内联样式 |
| `text-dialog.js` | 3D 文字对话框（字体、内容、对齐） |
| `text-geometry.js` | 3D 文字几何与字体加载 |
| `tool-parameters.js` | 工具参数持久化读写 helper |
| `wardrobe-dialog.js` | 衣柜 / 柜体设计对话框 |

## 内置插件（src/plugins）

| 插件 id | 名称 | 版本 | 依赖 | 入口 | 说明 |
|---|---|---|---|---|---|
| `bom` | 物料与下料清单 | 0.1.0 | — | `index.js` | 生成三类详细物料清单与推荐切割方案，导出独立 HTML 或 CSV；未知重量明确标注未提供。 |
| `dimensions` | 点对点尺寸标注 | 0.1.0 | modeling | `index.js` | D 创建持久尺寸标注；T 仍为临时测量。标注保存语义端点，引用对象移动后自动更新。 |
| `display-style` | 背景与阴影 | 0.2.0 | — | `index.js` | 灰底线面风格、边线开关、太阳时 / 日期、明暗及地面 / 模型阴影。 |
| `frame` | 箱体框架 | 0.1.0 | profiles | `index.js` | 用本机真实方形型材创建十二根杆件的框架，一次事务撤销；连接件由用户另行放置。 |
| `materials` | 材质与贴图 | 0.1.0 | modeling | `index.js` | 为型材、配件和板材分配工程内材质；贴图按内容哈希保存，不依赖外部绝对路径。 |
| `modeling` | 基础建模工具 | 0.1.0 | — | `index.js` | 基础绘图、圆弧、偏移、擦边、缩放、翻转、卷尺和材质桶，共用捕捉与撤销。 |
| `profile-edit` | 型材断面编辑 | 0.2.0 | profiles, modeling | `index.js` | 右键 / P 激活断面推拉，固定对端定长；断面四点辅助 M 对点移动。 |
| `profiles` | MAYTEC 本地组件库 | 0.1.0 | — | `index.js` | 读取实际目录、源缩略图和毫米网格，支持直型材拉伸与配件手动放置。 |
| `quote` | 报价表生成器 | 0.1.0 | — | `index.js` | 沿用原六页报价界面；离线版在本机完成计算与 Excel 导出。 |
| `rbz` | RBZ 兼容层 | 0.1.0 | modeling | `index.js` | 只读分析 RBZ 的入口、依赖、原生扩展和 SketchUp API，并通过隔离 Ruby 工作进程运行纯 Ruby 入口。 |
| `render-studio` | 效果图渲染工作室 | 1.0.0 | — | `index.js` | 面向铝型材家具的照片级 GPU 路径追踪渲染工作室，内置 3 套棚景与 5 种画幅导出。 |

## 开发约定

- 前端只通过 `window.desktop`（`src/preload/desktop.cjs`）访问主进程能力；新增 IPC 需同步 `preload.cjs`、`src/main/business-main.cjs` 与 `baseline/scenarios/10-api-surface.cjs` 期望。
- 插件 API 见 [`docs/plugin-api.md`](plugin-api.md)。
- 修改任何前端/主进程行为后：`npm run build` → `npm run baseline:ui`；打包前跑 `npm run package`。
- 源码中的占位命名（`fn1`/`local1`/`arg1`）是机械反混淆阶段的确定性名称，语义重命名需按模块小步进行并跑基线；`export_a` 等是原压缩导出别名的保留。
