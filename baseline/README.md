# baseline 基线回归脚本

保真重构（Phase 1）前的可重复回归基线，方案说明见 [`../docs/baseline-regression-plan.md`](../docs/baseline-regression-plan.md)。

## 命令

```bash
npm run baseline        # 全量对比
npm run baseline:ui     # 全量对比 + 截图像素对比（Python + Pillow + numpy）
npm run baseline:list   # 列出场景
node baseline/run.cjs --only=open-sample-frame --screenshots
npm run baseline:record # 仅在确认基线变更时更新黄金结果
```

## 目录

```
baseline/
├── run.cjs                      # 运行器：隔离 userData → 启动 Electron 冒烟 → 归一化 → 对比 golden
├── compare-screenshots.py       # 截图像素差异工具（输出 SCREENSHOT_COMPARE JSON）
├── scenarios/                   # 12 个场景（Node/Electron）
├── golden/                      # 黄金 JSON（自动生成，只读）
│   └── screenshots/             # 6 张关键界面截图基线
└── README.md
```

运行产物写入项目根 `.baseline/runs/<scenario-id>/`（已加入 `.gitignore`）：

- `userdata/`：隔离的 `%APPDATA%` 替代目录；
- `artifacts/screenshot.png`、`artifacts/smoke.pdf`、`artifacts/quote-out/*.xlsx`。

## 场景编写约定

`scenarios/NN-name.cjs` 导出：

| 字段 | 说明 |
|---|---|
| `id` / `title` | 唯一 id 与中文标题 |
| `kind` | `'electron'`（默认）或 `'node'` |
| `seedAccount` | 默认 true（写入固定测试账号）；false 用于登录页/登录流程场景 |
| `screenshot` | true 时设置 `ALU_SMOKE_SHOT` 与 `ALU_SMOKE_SHOW=1`，并参与像素对比 |
| `waitMs` | `executeJavaScript` 返回后等待多久再抓结果/截图 |
| `eval` | 字符串或 `(ctx) => string`，在 renderer 中执行，返回 JSON 可序列化对象 |
| `env(ctx)` | 额外环境变量（如 `ALU_SMOKE_RENDERER`/`ALU_SMOKE_PDF`） |
| `after(ctx)` | 进程退出后在 Node 侧补充检查（如解析 xlsx、读 account.json） |
| `renderer` / `pdf` | 快捷开关；开启后结果包含 renderer 导出键与 PDF 校验 |
| `kind:'node'` + `run(ctx)` | 纯 Node 数据/库级检查（不走 Electron） |

结果归一化会自动替换 `<DATA>`/`<ARTIFACTS>` 路径、把动态时间字段转为 `<TIMESTAMP>`；场景内应主动把日期文本替换为 `<DATE>`，并避免把随机 id/耗时写入返回值。
