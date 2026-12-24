'use strict';

const fs = require('node:fs');
const path = require('node:path');

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

function writeFileAtomic(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, data);
  fs.renameSync(tmp, file);
}

class LocalStore {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.settingsFile = path.join(dataDir, 'settings.json');
    this.recentFile = path.join(dataDir, 'recent-projects.json');
    this.recoveryFile = path.join(dataDir, 'recovery.YJL');
    this.camProfileFile = path.join(dataDir, 'cam-profile.json');
    this.thumbDir = path.join(dataDir, 'thumbnails');
    this.pluginsDir = path.join(dataDir, 'plugins');
    this.settings = readJson(this.settingsFile, {});
    this.recent = readJson(this.recentFile, { items: [] });
    if (!Array.isArray(this.recent.items)) this.recent.items = [];
    this.migrateLegacyData();
  }

  /** 首次启动时从原安装版 userData 迁移用户可见设置与仍然存在的最近工程。 */
  migrateLegacyData() {
    const legacyDir = path.join(path.dirname(this.dataDir), '屿镜铝型材设计工作台');
    if (!fs.existsSync(legacyDir)) return;
    if (!fs.existsSync(this.settingsFile)) {
      const view = readJson(path.join(legacyDir, 'view-settings.json'), null);
      if (view && typeof view === 'object' && !Array.isArray(view)) {
        this.settings.viewSettings = view;
        this.saveSettings();
      }
      const shortcuts = readJson(path.join(legacyDir, 'shortcuts.json'), null);
      if (shortcuts && typeof shortcuts === 'object') {
        this.settings.shortcuts = shortcuts;
        this.saveSettings();
      }
    }
    if (!fs.existsSync(this.recentFile)) {
      const legacyRecent = readJson(path.join(legacyDir, 'recent-projects.json'), null);
      if (Array.isArray(legacyRecent)) {
        for (const entry of legacyRecent) {
          const filePath = entry && typeof entry.path === 'string' ? entry.path : '';
          if (filePath && fs.existsSync(filePath)) {
            const item = this.touchRecent(filePath);
            if (item && entry.usedAt) item.usedAt = Number(entry.usedAt) || item.usedAt;
          }
        }
        this.recent.items.sort((a, b) => (b.usedAt || 0) - (a.usedAt || 0));
        this.saveRecent();
      }
    }
  }

  saveSettings() {
    writeJsonAtomic(this.settingsFile, this.settings);
  }

  saveRecent() {
    writeJsonAtomic(this.recentFile, this.recent);
  }

  getSetting(key, fallback = null) {
    return Object.prototype.hasOwnProperty.call(this.settings, key) ? this.settings[key] : fallback;
  }

  setSetting(key, value) {
    this.settings[key] = value;
    this.saveSettings();
  }

  getRecent(id) {
    return this.recent.items.find((item) => item.id === id) || null;
  }

  touchRecent(filePath) {
    if (!filePath) return null;
    const absolute = path.resolve(filePath);
    const name = path.basename(absolute);
    const extension = path.extname(name) || '';
    const baseName = name.replace(/\.(aluproject|yujing|yjl)$/i, '') || name;
    let item = this.recent.items.find((entry) => entry.path && path.resolve(entry.path) === absolute);
    if (!item) {
      item = {
        id: path.basename(absolute).replace(/[^\w.-]/g, '_') + '-' + Date.now().toString(36),
        path: absolute,
        name: baseName,
        directory: path.dirname(absolute),
        extension,
      };
      this.recent.items.push(item);
    } else {
      item.name = baseName;
      item.directory = path.dirname(absolute);
      item.extension = extension;
    }
    item.usedAt = Date.now();
    this.recent.items.sort((a, b) => (b.usedAt || 0) - (a.usedAt || 0));
    this.saveRecent();
    return item;
  }

  removeRecentByPath(filePath) {
    if (!filePath) return;
    const absolute = path.resolve(filePath);
    const before = this.recent.items.length;
    this.recent.items = this.recent.items.filter((entry) => !entry.path || path.resolve(entry.path) !== absolute);
    if (this.recent.items.length !== before) this.saveRecent();
  }

  recentList() {
    return this.recent.items.map(({ id, name, directory, extension, usedAt }) => ({
      id,
      name,
      directory,
      extension,
      usedAt,
    }));
  }

  saveThumbnail(recentId, pngBytes) {
    if (!recentId || !pngBytes) return;
    try {
      writeFileAtomic(path.join(this.thumbDir, `${recentId}.png`), pngBytes);
    } catch {
      /* 缩略图失败不影响工程保存 */
    }
  }

  readThumbnail(recentId) {
    try {
      return fs.readFileSync(path.join(this.thumbDir, `${recentId}.png`));
    } catch {
      return null;
    }
  }

  readRecovery() {
    try {
      return fs.readFileSync(this.recoveryFile);
    } catch {
      return null;
    }
  }

  writeRecovery(data) {
    if (!data) return false;
    writeFileAtomic(this.recoveryFile, data);
    return true;
  }

  clearRecovery() {
    try {
      fs.rmSync(this.recoveryFile, { force: true });
    } catch {
      /* ignore */
    }
  }

  readCamProfile() {
    const value = readJson(this.camProfileFile, null);
    if (!value || !value.hash || !value.profile) return null;
    return value;
  }

  writeCamProfile(value) {
    writeJsonAtomic(this.camProfileFile, value);
  }
}

module.exports = { LocalStore, readJson, writeJsonAtomic, writeFileAtomic };
