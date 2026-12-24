// 宿主主进程入口：设置宿主数据目录/特权协议，建立 toolkit 宿主运行时并挂载业务包
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { app, protocol } = require('electron');
const { exposeHostRuntime, createHost } = require('@base-client/toolkit/host');

const BUILD = typeof __BC_BUILD__ !== 'undefined' && __BC_BUILD__ ? __BC_BUILD__ : null;
const FRAME_DEV = !!(BUILD && BUILD.isPkgDev);
exposeHostRuntime({ isHostDev: FRAME_DEV });

// 用户数据目录（须在任何 toolkit/业务模块读取路径前设置）
const USER_DATA_DIR = process.env.ALU_USER_DATA
  ? path.resolve(process.env.ALU_USER_DATA)
  : path.join(app.getPath('appData'), 'junchen-studio');
if (!process.env.ALU_USER_DATA) {
  const legacyUserDataDir = path.join(app.getPath('appData'), 'yujing-aluminum-studio');
  if (!fs.existsSync(USER_DATA_DIR) && fs.existsSync(legacyUserDataDir)) {
    try {
      fs.cpSync(legacyUserDataDir, USER_DATA_DIR, { recursive: true });
    } catch (error) {
      console.error('迁移旧用户数据目录失败：', error);
    }
  }
}
app.setPath('userData', USER_DATA_DIR);

// app:// 特权协议（须在 app ready 前声明）
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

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
    const pkg = load(resolvePkgEntry());
    await host.mount(pkg);
    console.log('[host] 已挂载业务包：' + pkg.name);
  } catch (error) {
    console.error('[host] 挂载业务包失败', error);
    app.quit();
  }
});
