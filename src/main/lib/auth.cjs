'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

function hashPassword(phone, password) {
  return crypto.createHash('sha256').update(`${phone}|${password}`).digest('hex');
}

/**
 * 本地账号：不联网、不调用云端接口；账号信息与会话仅保存在 userData/account.json。
 * 首次使用任意合法手机号+密码登录即创建本地账号；同一手机号再次登录需使用相同密码。
 */
class LocalAuth {
  constructor(dataDir) {
    this.file = path.join(dataDir, 'account.json');
    this.state = this.read();
  }

  read() {
    try {
      const raw = JSON.parse(fs.readFileSync(this.file, 'utf8'));
      return {
        version: 1,
        loggedIn: !!raw.loggedIn,
        phone: typeof raw.phone === 'string' ? raw.phone : '',
        username: typeof raw.username === 'string' ? raw.username : '',
        passwordHash: typeof raw.passwordHash === 'string' ? raw.passwordHash : '',
        createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : '',
        lastLoginAt: typeof raw.lastLoginAt === 'string' ? raw.lastLoginAt : '',
      };
    } catch {
      return { version: 1, loggedIn: false, phone: '', username: '', passwordHash: '', createdAt: '', lastLoginAt: '' };
    }
  }

  persist() {
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    const tmp = `${this.file}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.state, null, 2), 'utf8');
    fs.renameSync(tmp, this.file);
  }

  hasAccount() {
    return !!(this.state.phone && this.state.passwordHash);
  }

  isLoggedIn() {
    return !!(this.state.loggedIn && this.hasAccount());
  }

  status() {
    let notice = '';
    if (this.isLoggedIn()) notice = '';
    else if (this.hasAccount()) notice = '请输入已创建的本地账号与密码';
    else notice = '首次使用：输入任意 11 位手机号和密码即可创建本地账号';
    return {
      loggedIn: this.isLoggedIn(),
      version: '0.0.1',
      releaseVersion: '0.0.1',
      channel: 'local',
      notice,
      phone: this.state.phone,
    };
  }

  me() {
    if (!this.isLoggedIn()) return null;
    return {
      id: 'local-workbench',
      username: this.state.username || this.state.phone || '本地用户',
      phone: this.state.phone,
      role: 'local',
      local: true,
      createdAt: this.state.createdAt,
    };
  }

  login(phone, password) {
    const phoneValue = String(phone || '').trim();
    const passwordValue = String(password || '');
    if (!/^1[3-9]\d{9}$/.test(phoneValue)) throw new Error('请输入 11 位有效手机号');
    if (!passwordValue) throw new Error('请输入密码');
    const hash = hashPassword(phoneValue, passwordValue);
    const now = new Date().toISOString();
    if (this.hasAccount() && this.state.phone === phoneValue) {
      if (this.state.passwordHash !== hash) throw new Error('本地账号密码不正确');
    } else {
      // 新手机号（或尚无账号）→ 在本机创建/切换本地账号
      this.state.phone = phoneValue;
      this.state.username = phoneValue;
      this.state.passwordHash = hash;
      this.state.createdAt = now;
    }
    this.state.loggedIn = true;
    this.state.lastLoginAt = now;
    this.persist();
    return { ok: true, message: '登录成功，正在打开工作台…' };
  }

  logout() {
    this.state.loggedIn = false;
    this.persist();
    return { ok: true, remote: false, message: '已退出本地账号' };
  }

  entitlement() {
    return {
      customer: {
        plan: 'local',
        permanent: true,
        vip_expires_at: null,
      },
      material_package_projects: [],
    };
  }

  registrationHint() {
    return '本地模式无需联网注册：在登录页输入任意 11 位手机号和密码并点击登录，即在本机创建账号；之后使用同一手机号和密码登录。';
  }
}

module.exports = { LocalAuth };
