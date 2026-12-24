// 宿主 preload：装配 toolkit bridge（主端 createHost 已 init Service/Notice），保留现有 window.desktop 接口
const { init } = require('@base-client/toolkit/preload');

try {
  init();
} catch (error) {
  console.error('[preload] toolkit init failed', error);
}

require('../../electron/preload.cjs');
