'use strict';

module.exports = {
  id: 'open-sample-frame',
  title: '打开内置「方形框架示例」',
  screenshot: true,
  waitMs: 1500,
  eval: `(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const card = document.querySelector('.recent-card.recent-sample');
    const clicked = !!card;
    card?.click();
    await wait(1600);
    const canvasList = [...document.querySelectorAll('canvas')];
    return {
      clicked,
      title: document.title,
      partCount: document.querySelector('#part-count')?.textContent?.trim(),
      objectTreeText: (document.querySelector('#object-tree')?.innerText || '').trim(),
      viewLabel: document.querySelector('.view-label')?.textContent?.trim(),
      appInert: document.querySelector('#app')?.inert ?? null,
      recentVisible: !!document.querySelector('#recent-projects'),
      dialogsOpen: [...document.querySelectorAll('dialog[open]')].length,
      toastText: document.querySelector('#toast')?.textContent?.trim() || '',
      canvasCount: canvasList.length,
      canvasPositive: canvasList.length > 0 && canvasList.every((c) => c.width > 0 && c.height > 0),
      errors: Array.isArray(window.aluErrors) ? window.aluErrors : [],
    };
  })()`,
};
