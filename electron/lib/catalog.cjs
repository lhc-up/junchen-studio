'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { extractPreviewPng, normalizeBytes } = require('./yjl.cjs');

function sha256Hex(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirSync(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}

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

/**
 * 本地成品库：替代原云端的「成品库」接口，数据全部落在 userData/catalog。
 */
class LocalCatalog {
  constructor(dataDir, seedDir) {
    this.root = path.join(dataDir, 'catalog');
    this.itemsDir = path.join(this.root, 'items');
    this.catalogFile = path.join(this.root, 'catalog.json');
    this.reviewsFile = path.join(this.root, 'reviews.json');
    if (!fs.existsSync(this.catalogFile) && seedDir && fs.existsSync(seedDir)) {
      copyDirSync(seedDir, this.root);
    }
    const catalog = readJson(this.catalogFile, { version: 1, items: [] });
    this.items = Array.isArray(catalog.items) ? catalog.items : [];
    const reviews = readJson(this.reviewsFile, {});
    this.reviews = reviews && typeof reviews === 'object' ? reviews : {};
    this.pendingOpen = new Map();
    this.persist();
  }

  persist() {
    writeJsonAtomic(this.catalogFile, { version: 1, items: this.items });
  }

  persistReviews() {
    writeJsonAtomic(this.reviewsFile, this.reviews);
  }

  refreshCounts(item) {
    const data = this.reviews[item.id] || { items: [], ratings: {} };
    const ratings = Object.values(data.ratings || {}).filter((n) => Number.isFinite(n));
    item.ratingCount = ratings.length;
    item.ratingAverage = ratings.length ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10 : 0;
    item.commentCount = (data.items || []).length;
    item.hasThumbnail = fs.existsSync(path.join(this.itemsDir, item.id, 'preview.png'));
    return item;
  }

  find(id) {
    return this.items.find((item) => item.id === id) || null;
  }

  /** @returns {{items: object[], total: number}} */
  list({ q = '', category = '' } = {}) {
    const keyword = String(q || '').trim().toLowerCase();
    const cat = String(category || '').trim();
    const items = this.items
      .filter((item) => {
        if (cat && item.category !== cat) return false;
        if (!keyword) return true;
        return `${item.name || ''} ${item.description || ''} ${item.category || ''} ${item.uploaderName || ''}`
          .toLowerCase()
          .includes(keyword);
      })
      .map((item) => ({ ...this.refreshCounts(item) }));
    return { items, total: items.length };
  }

  preview(id) {
    const item = this.find(id);
    if (!item) throw new Error('成品不存在：' + id);
    const file = path.join(this.itemsDir, id, 'project.YJL');
    if (!fs.existsSync(file)) throw new Error('成品工程文件缺失：' + item.name);
    const bytes = fs.readFileSync(file);
    return { id: item.id, name: item.name, sha256: item.sha256, bytes: new Uint8Array(bytes) };
  }

  previewImage(id) {
    const item = this.find(id);
    if (!item) return null;
    const file = path.join(this.itemsDir, id, 'preview.png');
    if (!fs.existsSync(file)) return null;
    const bytes = fs.readFileSync(file);
    return { sha256: item.sha256, bytes: new Uint8Array(bytes) };
  }

  thumbnail(id) {
    const item = this.find(id);
    if (!item) return null;
    const file = path.join(this.itemsDir, id, 'preview.png');
    if (!fs.existsSync(file)) return null;
    return { bytes: new Uint8Array(fs.readFileSync(file)), mimeType: 'image/png' };
  }

  savePreviewImage(id, sha256, bytes) {
    const item = this.find(id);
    const data = normalizeBytes(bytes);
    if (!item || !data || item.sha256 !== sha256) return false;
    const dir = path.join(this.itemsDir, id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'preview.png'), data);
    item.hasThumbnail = true;
    this.persist();
    return true;
  }

  open(id) {
    const item = this.find(id);
    if (!item) throw new Error('成品不存在：' + id);
    const file = path.join(this.itemsDir, id, 'project.YJL');
    if (!fs.existsSync(file)) throw new Error('成品工程文件缺失：' + item.name);
    const bytes = fs.readFileSync(file);
    const nonce = crypto.randomUUID();
    this.pendingOpen.set(nonce, id);
    return { id: item.id, name: item.name, sha256: item.sha256, nonce, bytes: new Uint8Array(bytes) };
  }

  accepted(nonce) {
    if (nonce && this.pendingOpen.has(nonce)) this.pendingOpen.delete(nonce);
    return true;
  }

  upload({ name, category, description, bytes } = {}) {
    const data = normalizeBytes(bytes);
    if (!data || !data.length) throw new Error('上传内容为空');
    const sha256 = sha256Hex(data);
    const id = crypto.randomUUID();
    const dir = path.join(this.itemsDir, id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'project.YJL'), data);
    const preview = extractPreviewPng(data);
    if (preview) fs.writeFileSync(path.join(dir, 'preview.png'), preview);
    const now = new Date().toISOString();
    const item = {
      id,
      sha256,
      name: String(name || '未命名成品').trim() || '未命名成品',
      description: String(description || '').trim(),
      category: String(category || '本地成品').trim() || '本地成品',
      uploaderName: '本机用户',
      dimensions: '',
      createdAt: now,
      updatedAt: now,
      hasThumbnail: !!preview,
      ratingAverage: 0,
      ratingCount: 0,
      commentCount: 0,
    };
    this.items.unshift(item);
    this.persist();
    return { ok: true, product: item };
  }

  reviewsFor(id, cursor) {
    const item = this.find(id);
    if (!item) throw new Error('成品不存在：' + id);
    const data = this.reviews[id] || { items: [], ratings: {} };
    if (!this.reviews[id]) this.reviews[id] = data;
    const start = Number.isFinite(Number(cursor)) ? Number(cursor) : 0;
    const page = (data.items || []).slice(start, start + 50);
    return {
      items: page,
      nextCursor: start + 50 < (data.items || []).length ? String(start + 50) : null,
      ratingAverage: this.refreshCounts(item).ratingAverage,
      ratingCount: item.ratingCount,
      commentCount: item.commentCount,
      myRating: null,
    };
  }

  rate(id, rating) {
    const item = this.find(id);
    if (!item) throw new Error('成品不存在：' + id);
    const value = Number(rating);
    if (!Number.isFinite(value) || value < 1 || value > 5) throw new Error('评分必须为 1-5');
    const data = (this.reviews[id] ||= { items: [], ratings: {} });
    data.ratings.local = Math.round(value);
    this.refreshCounts(item);
    this.persist();
    this.persistReviews();
    return { ok: true, ratingAverage: item.ratingAverage, ratingCount: item.ratingCount };
  }

  comment(id, text) {
    const item = this.find(id);
    if (!item) throw new Error('成品不存在：' + id);
    const body = String(text || '').trim();
    if (!body) throw new Error('评论内容不能为空');
    const data = (this.reviews[id] ||= { items: [], ratings: {} });
    const comment = {
      id: crypto.randomUUID(),
      author: '本机用户',
      text: body.slice(0, 1000),
      createdAt: new Date().toISOString(),
    };
    data.items.unshift(comment);
    this.refreshCounts(item);
    this.persist();
    this.persistReviews();
    return { ok: true, comment };
  }
}

module.exports = { LocalCatalog, sha256Hex };
