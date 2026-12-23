'use strict';

module.exports = {
  id: 'login-page',
  title: '登录页（未登录态）',
  seedAccount: false,
  screenshot: true,
  waitMs: 800,
  eval: `(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    await wait(400);
    const d = window.desktop;
    const logo = document.querySelector('.brand-logo');
    const status = await d.loginStatus();
    const hint = await d.openRegistration();
    const me = await d.accountMe();
    return {
      title: document.title,
      brandTitle: document.querySelector('.brand-title')?.textContent?.trim(),
      brandSub: document.querySelector('.brand-sub')?.textContent?.trim(),
      brandFoot: document.querySelector('.brand-foot')?.textContent?.trim(),
      logo: logo ? { src: logo.getAttribute('src'), naturalWidth: logo.naturalWidth, alt: logo.alt } : null,
      hasLoginForm: !!document.querySelector('#login-form'),
      phoneInput: {
        type: document.querySelector('#phone')?.type,
        name: document.querySelector('#phone')?.name,
        maxLength: document.querySelector('#phone')?.maxLength,
        placeholder: document.querySelector('#phone')?.placeholder,
      },
      passwordInput: {
        type: document.querySelector('#password')?.type,
        name: document.querySelector('#password')?.name,
        placeholder: document.querySelector('#password')?.placeholder,
      },
      message: document.querySelector('#message')?.textContent?.trim(),
      buttons: [...document.querySelectorAll('button')].map((b) => b.textContent.trim()),
      status: { loggedIn: status.loggedIn, version: status.version, releaseVersion: status.releaseVersion, channel: status.channel, notice: status.notice, phone: status.phone },
      registrationHint: hint,
      accountMe: me,
      desktopKeys: Object.keys(d).sort(),
    };
  })()`,
};
