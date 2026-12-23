'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const LOGIN_PHONE = '13912345678';
const LOGIN_PASSWORD = 'new-local-pass';

module.exports = {
  id: 'login-flow',
  title: '本地账号登录 → 进入工作台',
  seedAccount: false,
  waitMs: 1800,
  eval: `(async () => {
    const d = window.desktop;
    const before = await d.loginStatus();
    const result = await d.login(${JSON.stringify(LOGIN_PHONE)}, ${JSON.stringify(LOGIN_PASSWORD)});
    return {
      title: document.title,
      before: { loggedIn: before.loggedIn, notice: before.notice, phone: before.phone },
      loginResult: result,
    };
  })()`,
  after: ({ dataDir }) => {
    const file = path.join(dataDir, 'account.json');
    const exists = fs.existsSync(file);
    const account = exists ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
    const expectedHash = crypto
      .createHash('sha256')
      .update(`${LOGIN_PHONE}|${LOGIN_PASSWORD}`)
      .digest('hex');
    return {
      accountFileExists: exists,
      account: account
        ? {
            loggedIn: account.loggedIn,
            phone: account.phone,
            username: account.username,
            passwordHashMatches: account.passwordHash === expectedHash,
            hasTimestamps: typeof account.createdAt === 'string' && typeof account.lastLoginAt === 'string',
          }
        : null,
    };
  },
};
