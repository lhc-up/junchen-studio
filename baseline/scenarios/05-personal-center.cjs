'use strict';

module.exports = {
  id: 'personal-center',
  title: '个人中心弹窗（本地账号信息）',
  screenshot: true,
  waitMs: 700,
  eval: `(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    document.querySelector('.recent-card.recent-sample')?.click();
    await wait(1700);
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === '个人中心');
    const clicked = !!btn;
    btn?.click();
    await wait(500);
    const dialog = document.querySelector('dialog[open]');
    const text = (dialog?.innerText || '').replace(/\\d{4}[-/年]\\d{1,2}[-/月]\\d{1,2}日?/g, '<DATE>').trim();
    return {
      clicked,
      opened: !!dialog,
      dialogClass: dialog?.className || '',
      dialogText: text,
      buttons: dialog ? [...dialog.querySelectorAll('button')].map((b) => b.textContent.trim()) : [],
    };
  })()`,
};
