'use strict';

module.exports = {
  id: 'bom-dialog',
  title: '「清单与图纸」物料清单弹窗',
  screenshot: true,
  waitMs: 1000,
  eval: `(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    document.querySelector('.recent-card.recent-sample')?.click();
    await wait(1700);
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === '清单与图纸');
    const clicked = !!btn;
    btn?.click();
    await wait(1600);
    const dialog = document.querySelector('dialog.bom-dialog, dialog[open]');
    const text = (dialog?.innerText || '')
      .replace(/\\d{4}[-/年]\\d{1,2}[-/月]\\d{1,2}日?/g, '<DATE>')
      .replace(/\\s+/g, ' ')
      .trim();
    return {
      clicked,
      opened: !!dialog,
      dialogClass: dialog?.className || '',
      dialogText: text.slice(0, 1500),
      buttons: dialog
        ? [...new Set([...dialog.querySelectorAll('button')].map((b) => b.textContent.trim().replace(/\\s+/g, ' ')))].slice(0, 40)
        : [],
      dialogsOpen: [...document.querySelectorAll('dialog[open]')].length,
    };
  })()`,
};
