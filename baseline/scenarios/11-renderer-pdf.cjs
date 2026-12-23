'use strict';

module.exports = {
  id: 'renderer-pdf',
  title: '本地 BOM 渲染器加载 + 隐藏窗口 PDF 打印',
  renderer: true,
  pdf: true,
  waitMs: 400,
  eval: `({ title: document.title, hasDesktop: !!window.desktop })`,
};
