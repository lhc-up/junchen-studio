# 已知问题记录

> 更新：2026-12-24 · 适用离线桌面版 0.0.1

## KI-001 效果图渲染（照片级渲染 / Blender Cycles）——待开发

- **现象**：原客户端点击「效果图渲染」提示「未找到Blender Cycles渲染引擎（请确认vendor/blender已就位）」；
  离线版进入该页面提示离线版未内置 Blender Cycles 渲染引擎，渲染按钮禁用。原版安装包本身也没有可用的渲染引擎（即原版也未实现完整照片级渲染能力）。
- **根因**：安装包及 `app.asar` 中均没有 Blender 本体，也没有自动下载引擎的逻辑。
  原 `desktop/main.jsc`（V8 字节码）只包含调度代码：`resolveRenderEngineDir`、`resolveBlenderExecutable`、
  `getRenderEngineStatus`、`runCyclesRender` —— 它们查找外部 `vendor/blender` 目录中的 `blender.exe`
  及配套渲染脚本/配置/资源，缺失即判定引擎未就位。
- **影响**：照片级效果图（Cycles + Intel OIDN）不可生成；模型、BOM、加工图、报价等其他功能不受影响。
- **恢复条件**：需要原厂配套的 `vendor/blender` 引擎包（便携 Blender + 渲染脚本/资源/配置），
  仅放置官方 `blender.exe` 不一定能直接对接。离线版当前未接入该管线。
- **状态**：**待开发**（不是离线化引入的回退；作为后续功能项：接入 Blender/Cycles 渲染引擎与渲染脚本，或替换为其他引擎；现有模型、BOM、加工图、报价等功能不受影响）。

## KI-002 SKP 导入/导出依赖 SketchUpAPI.dll + 系统 Python

- **现象**：没有 `SketchUpAPI.dll` 时，SKP 导入/导出报错；MAYCAD Scene XML 导入不需要 DLL。
- **根因**：`tools/read_external_project.py`、`tools/write_skp.py` 通过 Python ctypes 调用
  SketchUp 2022 C API（`SketchUpAPI.dll`）；工具自身依赖系统 Python（本机实测 3.10.11）。
- **当前查找顺序**（2026-12-23 更新）：
  1. 环境变量 `ALU_SKETCHUP_API`（DLL 完整路径）；
  2. 工具目录旁 `tools/SketchUpAPI.dll`（打包后为 `resources/app/tools/SketchUpAPI.dll`）；
  3. 项目 `resources/sketchup/SketchUpAPI.dll`（打包后为 `resources/sketchup/SketchUpAPI.dll`）；
  4. 旧默认路径 `D:/su2022/SketchUpAPI.dll`。
- **使用方式**：将 `SketchUpAPI.dll`（及可能需要的同目录依赖 DLL）放入 `tools/` 即可只依赖 Python 环境；
  DLL 来源为 SketchUp Pro 安装目录或 SketchUp C API SDK（SketchUp 2022 匹配）。
- **状态**：已知问题 / 待提供 DLL。

## KI-003 报价默认价格库为空

- **现象**：首次打开「报价表生成器」时价格库为空，需手动维护单价；计算与 Excel 导出本身可用。
- **原因**：原版默认价格库来自云端报价服务，未在原客户端本地缓存中留存；离线版本地引擎不联网。
- **状态**：已知问题 / 接受现状。

## KI-004 本地成品库仅包含已缓存的 7 个成品

- **现象**：离线版成品库固定为从原客户端 `catalog-cache` 导出的 7 个成品。
- **影响**：后续云端新增成品不会同步；离线版上传/评论/评分只保存本机。
- **状态**：已与用户确认（云端目前也是这 7 个），离线版保证这 7 个可用即可。

## KI-005 关闭窗口的保存确认（已修复，记录备查）

- **原问题**：有未保存修改时点击窗口关闭，直接弹出另存为对话框并（保存后）退出，缺少「不保存 / 取消」。
- **修复**：关闭前弹出「保存并退出 / 不保存 / 取消」；取消另存为不退出；退出登录切换登录窗口不触发保存确认。
