// 宿主主进程入口：建立 toolkit 宿主运行时并启动现有应用主进程（后续逐步迁移到 host/pkg + BaseWindow）
const { app } = require('electron');
const { exposeHostRuntime, createHost } = require('@base-client/toolkit/host');

const BUILD = typeof __BC_BUILD__ !== 'undefined' && __BC_BUILD__ ? __BC_BUILD__ : null;
exposeHostRuntime({ isHostDev: !!(BUILD && BUILD.isPkgDev) });

// 在业务主进程之前初始化 toolkit 宿主（Service/Notice IPC 桥）
app.whenReady().then(() => {
  try {
    createHost();
  } catch (error) {
    console.error('[host] createHost failed', error);
  }
});

// 现有主进程：保留业务逻辑，后续按 step 3 逐步拆入 pkg 与 capability
require('../../electron/main.cjs');
