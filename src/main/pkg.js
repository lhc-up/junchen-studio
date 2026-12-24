// 业务包入口（宿主 + 包模型）：activate 时启动业务主进程
const { definePkg } = require('@base-client/toolkit/runtime');

module.exports = definePkg({
  name: 'junchen-studio',
  provides: [],
  activate() {
    const { startAppRuntime } = require('../../electron/main.cjs');
    startAppRuntime();
  },
});
