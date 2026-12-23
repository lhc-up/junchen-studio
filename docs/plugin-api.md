# 插件 API 契约（apiVersion 1）

> 来源：`src/main.js` 中 `PluginManager.load()` 构造并冻结的 `api` 对象（保真基线 `baseline-v1`）。
> 修改本契约属破坏性变更，必须更新本文件、示例插件与基线测试。

## 1. 清单 `plugin.json`

```json
{
  "id": "selection-report",
  "name": "选择报告",
  "version": "0.1.0",
  "apiVersion": 1,
  "entry": "index.js",
  "order": 30,
  "requires": ["modeling"],
  "description": "…"
}
```

- `id`：唯一 ID；重复会抛「重复插件 ID」。
- `apiVersion`：目前只接受 `1`。
- `requires`：依赖插件 ID 列表；加载前必须已加载，卸载前必须先卸载依赖它的插件。
- `entry`：入口文件（默认 `index.js`），必须具名导出 `activate(api)`。
- `order`：内置插件加载顺序。
- 内置插件源码在 `src/plugins/<id>/`；外部插件示例见 `examples/plugins/selection-report/`。

## 2. 入口函数

```js
export function activate(api) {
  const offCommand = api.registerCommand({
    id: 'selection.report',
    /* … 命令定义：与内置命令相同字段（title/run/快捷键等由命令系统消费） */
  });
  // 可返回一个清理函数；卸载插件时与所有注册返回的清理函数逆序调用
  return () => {
    /* release non-managed resources */
    api.ui.message('selection plugin disposed');
  };
}
```

- `activate(api)` 可以是 async；抛错时所有已注册清理函数会逆序回滚。
- 通过 `register*` 返回的函数（以及 `api.on` 返回的函数）在卸载时自动调用；`activate` 返回的函数也会被登记。
- 卸载插件时若还有依赖它的插件、或当前工程含该插件注册的实体类型，会拒绝卸载。

## 3. `api` 对象

| 字段 | 说明 |
|---|---|
| `version` | 固定 `1` |
| `THREE` | 应用共享的 Three.js 命名空间 |
| `registerCommand(def)` | 注册命令（`{ id, … }`），重复 id 抛错；返回取消函数 |
| `registerTool(name, factory)` | 注册工具工厂 `factory`；返回取消函数 |
| `registerPanel(def)` | 注册面板（`{ id, … }`），重复 id 抛错；返回取消函数 |
| `registerContextAction(def)` | 注册右键/上下文动作（`{ id, … }`） |
| `registerEntityType(type, create)` | 注册自定义实体类型与构造工厂；可出现在工程 `entities` 中 |
| `on(event, listener)` | 订阅文档事件（`api.doc.on(event, listener)`）；返回取消函数 |
| `document.read()` | 读取当前文档快照 |
| `document.transact(label, fn, meta?)` | 事务修改文档；`fn(draft)` **必须同步**（返回 Promise 会抛「插件事务必须同步」）；板材面添加模式中禁止事务；draft 中非内置实体类型必须已注册 provider |
| `document.selection()` | 当前选择 ID 数组副本 |
| `document.select(ids)` | 设置选择；板材面添加模式下禁止 |
| `tools.activate(toolId, options?)` | 激活工具（等同 `app.input.activate`） |
| `tools.kit` | 内置工具集（`app.toolkit`） |
| `catalog.items()` | 目录项深拷贝 |
| `catalog.current()` | 当前激活的型材/目录定义 |
| `catalog.choose(id)` | 打开/选择目录项 |
| `catalog.load(id)` | 加载目录项定义 |
| `ui.message(text, isError?)` | 顶部消息提示 |
| `ui.form(spec)` | 显示表单对话框 |
| `ui.dialog(title, content, options?)` | 显示对话框（可带 buttons/report 等，内置插件大量使用） |
| `ui.refresh()` | 刷新界面 |
| `files.exportText(name, text)` | 导出文本文件（走桌面端保存对话框） |
| `model.entity(...)` | 创建实体（`app.makeEntity`） |
| `view.fit()` / `view.standard(name)` | 视图适配 / 标准视角 |
| `view.style()` / `view.setStyle(patch)` | 读取 / 设置视图样式 |
| `viewport` | 视口控制器（`app.viewport`） |
| `materials.list()` / `get(id)` | 读取材质列表/单个材质 |
| `materials.register(def)` | 注册材质（板材面添加模式下禁止） |
| `materials.assign(...)` | 应用/指派材质（板材面添加模式下禁止） |
| `materials.select(id)` / `current()` | 选择材质 / 当前材质 ID |
| `materials.clear(...)` | 清除材质 / 贴图（板材面添加模式下禁止） |
| `materials.importTexture(...)` | 导入贴图并登记哈希资产（板材面添加模式下禁止） |
| `materials.attachTexture(...)` | 绑定贴图（板材面添加模式下禁止） |
| `materials.assetUrl(asset)` | 得到贴图/材质资产 URL |

> 注意：`api` 在加载时被 `Object.freeze`；不要修改 `api` 本身，应通过 `register*`/`on` 扩展。

## 4. 内置插件参考

| 插件 | 可读作 API 用法参考 |
|---|---|
| `src/plugins/modeling/index.js` | 工具（`registerTool`）、命令、事务建模、材料桶 |
| `src/plugins/frame/index.js` | 参数化构建框架、实体创建、ui dialog |
| `src/plugins/bom/index.js` | 读取文档/目录、生成加工图与导出 |
| `src/plugins/quote/index.js` | 桌面端 `window.desktop.quoteAction` 报价引擎桥接 |
| `src/plugins/dimensions/index.js` | 自定义实体类型（`registerEntityType`）与上下文动作 |
| `src/plugins/materials/index.js` | 材质列表/应用、贴图导入 |
| `src/plugins/profile-edit/index.js` | 交互工具、断面编辑 |
| `src/plugins/render-studio/index.js` | 效果图工作室 UI（离线版渲染状态禁用，KI-001） |

## 5. 开发/加载方式

- 开发态：`npm run dev` 的 Vite 中间件输出 `/api/plugins`（URL `/src/plugins/<id>/index.js`），动态 import 热更新；
- 打包态：Vite 输出 `build/plugins/<id>/index.js` 与 `build/api/plugins`，由 `app://` 协议提供；
- 「插件管理 → 安装本地插件」：开发态复制到 `src/plugins/<id>/`，打包态复制到 `%APPDATA%\junchen-studio\plugins\<id>\`（`/plugins-local/...` 提供）。
