'use strict';

module.exports = {
  id: 'recent-page',
  title: '最近工程起始页',
  screenshot: true,
  waitMs: 900,
  eval: `(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    await wait(500);
    const d = window.desktop;
    const logo = document.querySelector('.recent-brand-logo');
    const status = await d.loginStatus();
    const me = await d.accountMe();
    return {
      title: document.title,
      brandName: document.querySelector('.recent-brand-name')?.textContent?.trim(),
      logo: logo ? { src: logo.getAttribute('src'), naturalWidth: logo.naturalWidth, alt: logo.alt } : null,
      versionText: document.querySelector('.recent-version-text')?.textContent?.trim(),
      heading: document.querySelector('.recent-header h1')?.textContent?.trim(),
      actions: [...document.querySelectorAll('.recent-actions button')].map((b) => b.textContent.trim()),
      navItems: [...document.querySelectorAll('.recent-nav-item')].map((b) => b.textContent.trim()),
      cards: [...document.querySelectorAll('.recent-card')].map((card) => ({
        className: card.className,
        name: card.querySelector('.recent-card-name')?.textContent?.trim(),
        date: card.querySelector('.recent-card-date')?.textContent?.trim(),
        hasImage: !!card.querySelector('img'),
      })),
      appInert: document.querySelector('#app')?.inert ?? null,
      recentShell: !!document.querySelector('.recent-shell'),
      hasAccountEntry: !!document.querySelector('.recent-account'),
      status: { loggedIn: status.loggedIn, version: status.version, channel: status.channel, phone: status.phone },
      me: me
        ? { id: me.id, username: me.username, phone: me.phone, role: me.role, local: me.local }
        : null,
    };
  })()`,
};
