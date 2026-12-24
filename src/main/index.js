// 宿主主进程入口：建立 toolkit 宿主运行时，挂载内置业务包，再启动现有应用主进程
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { app } = require('electron');
const { exposeHostRuntime, createHost } = require('@base-client/toolkit/host');

const BUILD = typeof __BC_BUILD__ !== 'undefined' && __BC_BUILD__ ? __BC_BUILD__ : null;
const FRAME_DEV = !!(BUILD && BUILD.isPkgDev);
exposeHostRuntime({ isHostDev: FRAME_DEV });

function resolvePkgEntry() {
  if (FRAME_DEV) return path.join(__dirname, 'pkg.js');
  const packagesDir = path.join(process.resourcesPath, 'packages');
  const expected = BUILD && BUILD.name && BUILD.env && BUILD.version ? `${BUILD.name}-${BUILD.env}-v${BUILD.version}.asar` : '';
  const candidates = fs.readdirSync(packagesDir).filter((name) => name.endsWith('.asar'));
  const match = candidates.find((name) => name === expected) || candidates[0];
  if (!match) throw new Error('未找到内置业务包：' + packagesDir);
  return path.join(packagesDir, match, 'main', 'pkg.js');
}

app.whenReady().then(async () => {
  try {
    const host = createHost();
    const load = createRequire(__filename);
    const pkgEntry = resolvePkgEntry();
    const pkg = load(pkgEntry);
    await host.mount(pkg);
    console.log('[host] 已挂载业务包：' + pkg.name);
  } catch (error) {
    console.error('[host] 挂载业务包失败', error);
  }
});

// 现有业务主进程：后续逐步迁移到 pkg 的 activate / capability 与 toolkit 窗口、协议、存储
require('../../electron/main.cjs');
