// 业务包入口（宿主 + 包模型）：当前阶段先保留最小声明，业务主进程迁移到包内 activate 后逐步演进
const { definePkg } = require('@base-client/toolkit/runtime');

module.exports = definePkg({
  name: 'junchen-studio',
  provides: [],
  activate() {},
});
