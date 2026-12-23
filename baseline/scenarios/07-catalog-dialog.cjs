'use strict';

module.exports = {
  id: 'catalog-dialog',
  title: '本地成品库弹窗（7 个离线成品）',
  screenshot: true,
  waitMs: 1000,
  eval: `(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    document.querySelector('.recent-card.recent-sample')?.click();
    await wait(1000);
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === '成品(B)');
    const clicked = !!btn;
    btn?.click();
    await wait(1300);
    const dialog = document.querySelector('dialog.product-catalog-dialog, dialog[open]');
    const text = (dialog?.innerText || '').replace(/\\s+/g, ' ').trim();
    return {
      clicked,
      opened: !!dialog,
      dialogClass: dialog?.className || '',
      dialogText: text.slice(0, 1600),
      buttons: dialog
        ? [...new Set([...dialog.querySelectorAll('button')].map((b) => b.textContent.trim().replace(/\\s+/g, ' ')))].slice(0, 40)
        : [],
      dialogsOpen: [...document.querySelectorAll('dialog[open]')].length,
    };
  })()`,
};
