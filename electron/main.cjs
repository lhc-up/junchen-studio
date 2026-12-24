'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const {
  app,
  BrowserWindow,
  Menu,
  dialog,
  ipcMain,
  protocol,
  shell,
} = require('electron');

const { LocalStore, writeFileAtomic } = require('./lib/store.cjs');
const { extractPreviewPng, decodeProjectJson, normalizeBytes } = require('./lib/yjl.cjs');
const { createProcessRunner } = require('./lib/processes.cjs');
const { LocalCatalog, sha256Hex } = require('./lib/catalog.cjs');
const { QuoteService } = require('./lib/quote.cjs');
const { LocalAuth } = require('./lib/auth.cjs');

// Electron 22 内置 Node 16 没有 global structuredClone，主进程兜底（仅克隆纯数据对象）
if (typeof globalThis.structuredClone !== 'function') {
  globalThis.structuredClone = (value) => {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  };
}

// 固定独立的用户数据目录，避免与原安装版（中文目录）互相污染。
const USER_DATA_DIR = process.env.ALU_USER_DATA
  ? path.resolve(process.env.ALU_USER_DATA)
  : path.join(app.getPath('appData'), 'junchen-studio');
// 旧版离线数据目录一次性迁移到新目录，避免升级后丢失本地账号/设置。
if (!process.env.ALU_USER_DATA) {
  const legacyUserDataDir = path.join(app.getPath('appData'), 'yujing-aluminum-studio');
  if (!fs.existsSync(USER_DATA_DIR) && fs.existsSync(legacyUserDataDir)) {
    try {
      fs.cpSync(legacyUserDataDir, USER_DATA_DIR, { recursive: true });
    } catch (error) {
      console.error('迁移旧用户数据目录失败：', error);
    }
  }
}
app.setPath('userData', USER_DATA_DIR);

// Electron 22 内置 Node 16 没有 Web Response，app:// 协议适配层使用极简替代
if (typeof globalThis.Response !== 'function') {
  globalThis.Response = class Response {
    constructor(body, init = {}) {
      this.body = body;
      this.status = init.status || 200;
      this.headers = new Map(
        Object.entries(init.headers || {}).map(([key, value]) => [String(key).toLowerCase(), value]),
      );
    }
    async arrayBuffer() {
      const body = this.body;
      if (typeof body === 'string') return new TextEncoder().encode(body).buffer;
      if (Buffer.isBuffer(body)) return body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength);
      if (body instanceof Uint8Array) return body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength);
      return new ArrayBuffer(0);
    }
    async text() {
      if (typeof this.body === 'string') return this.body;
      return Buffer.from(await this.arrayBuffer()).toString('utf8');
    }
  };
}

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

const FRAME_BUILD = typeof __BC_BUILD__ !== 'undefined' && __BC_BUILD__ ? __BC_BUILD__ : null;
const FRAME_DEV = !!(FRAME_BUILD && FRAME_BUILD.isPkgDev);
const PROJECT_ROOT = FRAME_DEV ? process.cwd() : path.resolve(__dirname, '..');
const IS_PACKAGED = app.isPackaged;
const DEV_SERVER_URL =
  process.env.ALU_DEV_SERVER_URL || (FRAME_DEV && FRAME_BUILD.devUrl ? FRAME_BUILD.devUrl : '');
const PRELOAD_PATH = fs.existsSync(path.join(__dirname, '..', 'preload', 'index.js'))
  ? path.join(__dirname, '..', 'preload', 'index.js')
  : path.join(__dirname, 'preload.cjs');
const SMOKE_TEST = process.env.ALU_SMOKE === '1';
const SMOKE_SHOW_WINDOW = SMOKE_TEST && process.env.ALU_SMOKE_SHOW === '1';

function resolveFrameRendererRoot() {
  const packagesDir = path.join(process.resourcesPath, 'packages');
  try {
    const expected =
      FRAME_BUILD && FRAME_BUILD.name && FRAME_BUILD.env && FRAME_BUILD.version
        ? `${FRAME_BUILD.name}-${FRAME_BUILD.env}-v${FRAME_BUILD.version}.asar`
        : '';
    const candidates = fs.readdirSync(packagesDir).filter((name) => name.endsWith('.asar'));
    const match = candidates.find((name) => name === expected) || candidates[0];
    if (match) return path.join(packagesDir, match, 'renderer');
  } catch {
    /* 回退到 app.asar 内 renderer */
  }
  return path.join(app.getAppPath(), 'renderer');
}
const RUNTIME = IS_PACKAGED
  ? (() => {
      const rendererRoot = resolveFrameRendererRoot();
      return {
        marineCam: path.join(process.resourcesPath, 'marine-cam'),
        appRuntime: path.join(process.resourcesPath, 'app'),
        localCatalogSeed: path.join(process.resourcesPath, 'local-catalog'),
        webRoot: rendererRoot,
        assetsRoot: path.join(rendererRoot, 'assets'),
        vendorRoot: path.join(rendererRoot, 'vendor'),
        rendererPath: path.join(process.resourcesPath, 'desktop', 'local-bom-renderer.mjs'),
        rbzShim: path.join(process.resourcesPath, 'desktop', 'rbz-shim.rb'),
        rbzRunner: path.join(process.resourcesPath, 'ruby', 'rbz-runner.rb'),
        toolsDir: path.join(process.resourcesPath, 'tools'),
      };
    })()
  : {
      marineCam: path.join(PROJECT_ROOT, 'resources', 'marine-cam'),
      appRuntime: path.join(PROJECT_ROOT, 'app'),
      localCatalogSeed: path.join(PROJECT_ROOT, 'resources', 'local-catalog'),
      webRoot: path.join(PROJECT_ROOT, 'build'),
      assetsRoot: path.join(PROJECT_ROOT, 'public', 'assets'),
      vendorRoot: path.join(PROJECT_ROOT, 'public', 'vendor'),
      rendererPath: path.join(PROJECT_ROOT, 'desktop', 'local-bom-renderer.mjs'),
      rbzShim: path.join(PROJECT_ROOT, 'desktop', 'rbz-shim.rb'),
      rbzRunner: path.join(PROJECT_ROOT, 'electron', 'ruby', 'rbz-runner.rb'),
      toolsDir: path.join(PROJECT_ROOT, 'tools'),
    };

let mainWindow = null;
let loginWindow = null;
let skipClosePrompt = false;
let auth = null;
let store = null;
let catalog = null;
let quote = null;
let runner = null;
let currentFilePath = null;
let isDirty = false;
let isQuitting = false;
let pendingOpenPath = null;
const printPages = new Map();
const pendingReports = new Map();
const rbzSessions = new Map();
const closeRequests = new Map();
let localRendererModule = null;

// ----------------------------- 工具函数 -----------------------------

function normalizeForIpc(data) {
  const buf = normalizeBytes(data);
  if (!buf) return null;
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}

function sanitizeName(name, fallback = '导出文件') {
  return (
    String(name || fallback)
      .replace(/[\\/:*?"<>|\x00-\x1f]/g, '_')
      .trim() || fallback
  );
}

function ensureExtension(name, ext) {
  const value = String(name || '').trim() || `未命名${ext}`;
  return value.toLowerCase().endsWith(ext.toLowerCase()) ? value : value + ext;
}

async function chooseSave(defaultPath, filters) {
  const documents = app.getPath('documents');
  const result = await dialog.showSaveDialog(mainWindow || undefined, {
    defaultPath: path.isAbsolute(defaultPath) ? defaultPath : path.join(documents, defaultPath),
    filters,
  });
  if (result.canceled || !result.filePath) return null;
  return result.filePath;
}

async function chooseSaveWithExt(name, ext, label, fallbackName) {
  const safe = ensureExtension(sanitizeName(name, fallbackName || '导出文件'), ext);
  return chooseSave(safe, [{ name: label, extensions: [ext.replace(/^\./, '')] }]);
}

function fileExists(file) {
  try {
    return fs.existsSync(file);
  } catch {
    return false;
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.bmp': 'image/bmp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.txt': 'text/plain; charset=utf-8',
  '.step': 'text/plain; charset=utf-8',
  '.stp': 'text/plain; charset=utf-8',
  '.scene': 'application/xml; charset=utf-8',
  '.dxf': 'application/dxf; charset=utf-8',
  '.skp': 'application/octet-stream',
  '.pdf': 'application/pdf',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};

function mimeFor(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
}

function safeJoin(root, relativePath) {
  const normalized = path.normalize(relativePath || '').replace(/^([/\\])+/, '');
  const target = path.resolve(root, normalized);
  const resolvedRoot = path.resolve(root);
  if (target !== resolvedRoot && !target.startsWith(resolvedRoot + path.sep)) return null;
  return target;
}

function userPlugins() {
  const dir = path.join(store.pluginsDir);
  const manifests = [];
  if (!fs.existsSync(dir)) return manifests;
  for (const name of fs.readdirSync(dir)) {
    const pluginDir = path.join(dir, name);
    const manifestPath = path.join(pluginDir, 'plugin.json');
    if (!fs.existsSync(manifestPath)) continue;
    try {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      const id = manifest.id || name;
      const entry = manifest.entry || 'index.js';
      manifests.push({ ...manifest, id, entry, url: `/plugins-local/${encodeURIComponent(name)}/${entry}` });
    } catch {
      /* 跳过无效插件 */
    }
  }
  return manifests;
}

// ----------------------------- app:// 静态协议 -----------------------------

function handleAppRequestSync(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return { mimeType: 'text/plain; charset=utf-8', data: Buffer.from('Bad Request') };
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return { mimeType: 'text/plain; charset=utf-8', data: Buffer.from('Bad Request') };
  }
  const fromFile = (file) => {
    if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
    return { mimeType: mimeFor(file), data: fs.readFileSync(file) };
  };
  const fromText = (text, mimeType) => ({ mimeType, data: Buffer.from(String(text), 'utf8') });
  if (pathname.startsWith('/__print/')) {
    const id = pathname.slice('/__print/'.length);
    const html = printPages.get(id);
    return html ? fromText(html, 'text/html; charset=utf-8') : null;
  }
  if (pathname === '/api/plugins') {
    let builtin = [];
    try {
      builtin = JSON.parse(fs.readFileSync(path.join(RUNTIME.webRoot, 'api', 'plugins'), 'utf8'));
    } catch {
      builtin = [];
    }
    return fromText(JSON.stringify([...builtin, ...userPlugins()]), 'application/json; charset=utf-8');
  }
  if (pathname.startsWith('/plugins-local/')) {
    return fromFile(safeJoin(store.pluginsDir, pathname.slice('/plugins-local/'.length)));
  }
  if (pathname.startsWith('/assets/')) {
    return fromFile(safeJoin(RUNTIME.assetsRoot, pathname.slice('/assets/'.length)));
  }
  if (pathname.startsWith('/vendor/')) {
    return fromFile(safeJoin(RUNTIME.vendorRoot, pathname.slice('/vendor/'.length)));
  }
  if (!IS_PACKAGED && pathname !== '/' && pathname !== '/index.html') {
    const projectFile = safeJoin(PROJECT_ROOT, pathname);
    if (projectFile && fs.existsSync(projectFile) && fs.statSync(projectFile).isFile()) {
      if (!fileExists(path.join(RUNTIME.webRoot, pathname))) return fromFile(projectFile);
    }
  }
  const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
  return fromFile(safeJoin(RUNTIME.webRoot, relative));
}

async function handleAppRequest(request) {
  let url;
  try {
    url = new URL(request.url);
  } catch {
    return new Response('Bad Request', { status: 400 });
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return new Response('Bad Request', { status: 400 });
  }

  const respond = (filePath) => {
    try {
      const data = fs.readFileSync(filePath);
      return new Response(data, {
        status: 200,
        headers: {
          'content-type': mimeFor(filePath),
          'cache-control': 'no-store',
        },
      });
    } catch {
      return new Response('Not Found', { status: 404 });
    }
  };

  if (pathname.startsWith('/__print/')) {
    const id = pathname.slice('/__print/'.length);
    const html = printPages.get(id);
    if (!html) return new Response('Not Found', { status: 404 });
    return new Response(html, {
      status: 200,
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    });
  }

  if (pathname === '/api/plugins') {
    let builtin = [];
    try {
      builtin = JSON.parse(fs.readFileSync(path.join(RUNTIME.webRoot, 'api', 'plugins'), 'utf8'));
    } catch {
      builtin = [];
    }
    const merged = [...builtin, ...userPlugins()];
    return new Response(JSON.stringify(merged), {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }

  if (pathname.startsWith('/plugins-local/')) {
    const rest = pathname.slice('/plugins-local/'.length);
    const file = safeJoin(store.pluginsDir, rest);
    if (!file) return new Response('Forbidden', { status: 403 });
    return respond(file);
  }

  if (pathname.startsWith('/assets/')) {
    const file = safeJoin(RUNTIME.assetsRoot, pathname.slice('/assets/'.length));
    if (!file) return new Response('Forbidden', { status: 403 });
    return respond(file);
  }

  if (pathname.startsWith('/vendor/')) {
    const file = safeJoin(RUNTIME.vendorRoot, pathname.slice('/vendor/'.length));
    if (!file) return new Response('Forbidden', { status: 403 });
    return respond(file);
  }

  // 兼容 Vite 根目录静态文件（style.css 等）
  if (!IS_PACKAGED && pathname !== '/' && pathname !== '/index.html') {
    const projectFile = safeJoin(PROJECT_ROOT, pathname);
    if (projectFile && fs.existsSync(projectFile) && fs.statSync(projectFile).isFile()) {
      if (!fileExists(path.join(RUNTIME.webRoot, pathname))) return respond(projectFile);
    }
  }

  const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
  const file = safeJoin(RUNTIME.webRoot, relative);
  if (!file) return new Response('Forbidden', { status: 403 });
  return respond(file);
}

// ----------------------------- 隐藏窗口打印 PDF -----------------------------

async function htmlToPdfBuffer(html) {
  const id = crypto.randomUUID();
  printPages.set(id, String(html || ''));
  const win = new BrowserWindow({
    show: false,
    width: 1200,
    height: 1600,
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      javascript: true,
    },
  });
  try {
    await win.loadURL(`app://bundle/__print/${id}`);
    await win.webContents
      .executeJavaScript('document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true).catch(() => true) : true')
      .catch(() => {});
    await new Promise((resolve) => setTimeout(resolve, 300));
    return await win.webContents.printToPDF({
      printBackground: true,
      preferCSSPageSize: true,
    });
  } finally {
    printPages.delete(id);
    try {
      win.destroy();
    } catch {
      /* ignore */
    }
  }
}

// ----------------------------- 本地 BOM 渲染器 -----------------------------

function canonicalJson(value) {
  if (value === null || typeof value === 'boolean') return String(value);
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('清单包含无效数值');
    return String(value);
  }
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    if (typeof value[0] === 'number') {
      const allNumbers = value.every((item) => typeof item === 'number' && Number.isFinite(item));
      if (allNumbers) return JSON.stringify(value);
    }
    return '[' + value.map((item) => canonicalJson(item)).join(',') + ']';
  }
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const keys = Object.keys(value).sort();
    return '{' + keys.map((key) => JSON.stringify(key) + ':' + canonicalJson(value[key])).join(',') + '}';
  }
  throw new Error('清单快照必须是普通 JSON');
}

async function loadLocalBomRenderer() {
  if (localRendererModule) return localRendererModule;
  if (!fs.existsSync(RUNTIME.rendererPath)) {
    throw new Error('缺少本地物料清单渲染器：' + RUNTIME.rendererPath);
  }
  if (!IS_PACKAGED) {
    // local-bom-renderer 通过 ../app/assets 读取缩略图资源；开发态建立指向 public/assets 的目录联接。
    const appAssets = path.join(PROJECT_ROOT, 'app', 'assets');
    if (!fs.existsSync(appAssets)) {
      try {
        fs.mkdirSync(path.join(PROJECT_ROOT, 'app'), { recursive: true });
        fs.symlinkSync(path.join(PROJECT_ROOT, 'public', 'assets'), appAssets, 'junction');
      } catch {
        /* 资源缺失会由渲染器自身报错 */
      }
    }
  }
  localRendererModule = await import(/* webpackIgnore: true */ pathToFileURL(RUNTIME.rendererPath).href);
  return localRendererModule;
}

// ----------------------------- 报告导出实现 -----------------------------

async function finishReportExport(req, payload) {
  const format = String(req.format || '').toLowerCase();
  const kind = String(req.kind || '').toLowerCase();
  const name = String(req.name || payload.name || '').trim();

  if (Array.isArray(payload.cadFiles) && payload.cadFiles.length) {
    const files = payload.cadFiles
      .map((entry) => {
        const data = normalizeBytes(entry && entry.data);
        if (!data) return null;
        return { name: sanitizeName(entry.name || 'drawing.dxf'), data };
      })
      .filter(Boolean);
    if (!files.length) throw new Error('没有可导出的 CAD 文件');
    if (files.length === 1) {
      const target = await chooseSaveWithExt(name || files[0].name, '.dxf', 'DXF 文件', files[0].name);
      if (!target) return null;
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, files[0].data);
      return target;
    }
    const result = await dialog.showOpenDialog(mainWindow || undefined, {
      title: `选择导出文件夹（${files.length} 个 DXF）`,
      properties: ['openDirectory', 'createDirectory'],
    });
    if (result.canceled || !result.filePaths || !result.filePaths[0]) return null;
    const folder = result.filePaths[0];
    const used = new Set();
    for (const file of files) {
      let candidate = file.name;
      const base = candidate.replace(/\.dxf$/i, '');
      let index = 2;
      while (used.has(candidate.toLowerCase())) {
        candidate = `${base}-${index++}.dxf`;
      }
      used.add(candidate.toLowerCase());
      fs.writeFileSync(path.join(folder, candidate), file.data);
    }
    return folder;
  }

  if (kind === 'bom' || Object.prototype.hasOwnProperty.call(payload, 'appendix')) {
    const renderer = await loadLocalBomRenderer();
    const snapshot = req.snapshot || {};
    const snapshotJson = canonicalJson(snapshot);
    const snapshotHash = 'sha256:' + crypto.createHash('sha256').update(snapshotJson, 'utf8').digest('hex');
    const outputFormat =
      format === 'pdf' || format === 'print'
        ? 'print'
        : format === 'xlsx' || format === 'excel'
          ? 'xlsx'
          : format === 'csv'
            ? 'csv'
            : 'html';
    const buffer = renderer.renderLocalBom({
      snapshotJson,
      originalSnapshotJson: snapshotJson,
      snapshotHash,
      format: outputFormat,
      operationId: String(req.operationId || crypto.randomUUID()),
      appendix: payload.appendix == null ? null : payload.appendix,
      localTestExport: false,
    });
    if (outputFormat === 'print') {
      const target = await chooseSaveWithExt(name || '物料清单.pdf', '.pdf', 'PDF 文件');
      if (!target) return null;
      const pdf = await htmlToPdfBuffer(buffer.toString('utf8'));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, pdf);
      return target;
    }
    if (outputFormat === 'xlsx') {
      const target = await chooseSaveWithExt(name || '物料清单.xlsx', '.xlsx', 'Excel 工作簿');
      if (!target) return null;
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, buffer);
      return target;
    }
    if (outputFormat === 'csv') {
      const target = await chooseSaveWithExt(name || '物料清单.csv', '.csv', 'CSV 文件');
      if (!target) return null;
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, buffer);
      return target;
    }
    const target = await chooseSaveWithExt(name || '物料清单.html', '.html', 'HTML 文件');
    if (!target) return null;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, buffer);
    return target;
  }

  if (payload.html != null) {
    if (format === 'pdf') {
      const target = await chooseSaveWithExt(name || '导出.pdf', '.pdf', 'PDF 文件');
      if (!target) return null;
      const pdf = await htmlToPdfBuffer(String(payload.html));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, pdf);
      return target;
    }
    const target = await chooseSaveWithExt(name || '导出.html', '.html', 'HTML 文件');
    if (!target) return null;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, String(payload.html), 'utf8');
    return target;
  }

  if (payload.data != null) {
    const data = normalizeBytes(payload.data);
    if (!data) throw new Error('导出内容为空');
    const ext =
      format === 'dxf'
        ? '.dxf'
        : format === 'svg'
          ? '.svg'
          : format === 'csv'
            ? '.csv'
            : format === 'xlsx' || format === 'excel'
              ? '.xlsx'
              : format === 'json'
                ? '.json'
                : format === 'pdf'
                  ? '.pdf'
                  : path.extname(name) || '';
    let target;
    if (ext && ext.toLowerCase() === '.pdf') {
      // data 直接是 PDF 二进制时也保存
      target = await chooseSaveWithExt(name || '导出.pdf', '.pdf', 'PDF 文件');
    } else if (ext) {
      target = await chooseSaveWithExt(name || `导出${ext}`, ext, `${ext.replace('.', '').toUpperCase()} 文件`);
    } else {
      target = await chooseSave(sanitizeName(name || '导出文件'), [{ name: '所有文件', extensions: ['*'] }]);
    }
    if (!target) return null;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, data);
    return target;
  }

  throw new Error('导出内容为空');
}

// ----------------------------- 工程文件读写 -----------------------------

async function saveProjectFile(data, name, meta, saveAs) {
  const bytes = normalizeBytes(meta && meta.bytes != null ? meta.bytes : data);
  if (!bytes || !bytes.length) throw new Error('工程内容为空');
  let target = null;
  if (!saveAs && currentFilePath) {
    target = currentFilePath;
  } else {
    const suggested = ensureExtension(sanitizeName(name || '未命名', '未命名'), '.YJL');
    target = await chooseSave(suggested, [
      { name: '峻晨木业工程', extensions: ['YJL', 'yjl', 'yujing', 'aluproject'] },
    ]);
    if (!target) return null;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  writeFileAtomic(target, bytes);
  currentFilePath = target;
  const recentItem = store.touchRecent(target);
  const preview = extractPreviewPng(bytes);
  if (recentItem && preview) store.saveThumbnail(recentItem.id, preview);
  isDirty = false;
  return {
    path: target,
    licenseProjectId: (meta && meta.id) || null,
  };
}

async function readProjectFile(filePath) {
  if (!filePath) return null;
  const absolute = path.resolve(filePath);
  if (!fs.existsSync(absolute)) throw new Error('工程文件不存在：' + absolute);
  const bytes = fs.readFileSync(absolute);
  return { path: absolute, bytes: normalizeForIpc(bytes) };
}

function extractFileArg(argv) {
  const exts = ['.yjl', '.yujing', '.aluproject'];
  for (const arg of argv || []) {
    if (!arg || arg.startsWith('-')) continue;
    const candidate = arg.replace(/^["']|["']$/g, '');
    if (!exts.some((ext) => candidate.toLowerCase().endsWith(ext))) continue;
    if (fileExists(candidate)) return path.resolve(candidate);
  }
  return null;
}

// ----------------------------- 设置读写 -----------------------------

function registerSettingHandlers() {
  ipcMain.handle('view:read', async () => store.getSetting('viewSettings', null));
  ipcMain.handle('view:write', async (_event, settings) => {
    store.setSetting('viewSettings', settings);
    return true;
  });
  ipcMain.handle('tool-parameters:read', async (_event, tool) => {
    const map = store.getSetting('toolParameters', {}) || {};
    return Object.prototype.hasOwnProperty.call(map, tool) ? map[tool] : null;
  });
  ipcMain.handle('tool-parameters:write', async (_event, tool, parameters) => {
    const map = { ...(store.getSetting('toolParameters', {}) || {}) };
    map[tool] = parameters;
    store.setSetting('toolParameters', map);
    return true;
  });
  ipcMain.handle('manual-settings:read', async (_event, kind) => {
    const map = store.getSetting('manualSettings', {}) || {};
    return map[kind] || {};
  });
  ipcMain.handle('manual-settings:write', async (_event, kind, value) => {
    const map = { ...(store.getSetting('manualSettings', {}) || {}) };
    map[kind] = value || {};
    store.setSetting('manualSettings', map);
    return true;
  });
  ipcMain.handle('shortcut:read', async () => store.getSetting('shortcuts', null));
  ipcMain.handle('shortcut:write', async (event, data) => {
    store.setSetting('shortcuts', data);
    for (const win of BrowserWindow.getAllWindows()) {
      if (win.webContents && win.webContents !== event.sender) {
        win.webContents.send('shortcut:changed', data);
      }
    }
    return true;
  });
  ipcMain.handle('drawer-settings:read', async (_event, kind) => {
    const value = store.getSetting('drawerSettings', null);
    if (kind === undefined || kind === null) return value;
    return value && typeof value === 'object' ? value[kind] ?? null : null;
  });
  ipcMain.handle('drawer-settings:write', async (_event, kind, value) => {
    if (value === undefined) {
      store.setSetting('drawerSettings', kind);
    } else {
      const map = { ...(store.getSetting('drawerSettings', {}) || {}) };
      map[kind] = value;
      store.setSetting('drawerSettings', map);
    }
    return true;
  });
  ipcMain.handle('pegboard-settings:read', async () => store.getSetting('pegboardSettings', null));
  ipcMain.handle('pegboard-settings:write', async (_event, value) => {
    store.setSetting('pegboardSettings', value);
    return true;
  });
}

// ----------------------------- IPC 注册 -----------------------------

function registerIpcHandlers() {
  registerSettingHandlers();

  // ---- 工程与最近文件 ----
  ipcMain.handle('project:save', async (_event, data, name, meta) => saveProjectFile(data, name, meta, false));
  ipcMain.handle('project:save-as', async (_event, data, name, meta) => saveProjectFile(data, name, meta, true));
  ipcMain.handle('project:open', async (_event, filePath) => {
    let target = filePath;
    if (!target) {
      const result = await dialog.showOpenDialog(mainWindow || undefined, {
        title: '打开工程',
        filters: [{ name: '峻晨木业工程', extensions: ['YJL', 'yjl', 'yujing', 'aluproject'] }],
        properties: ['openFile'],
      });
      if (result.canceled || !result.filePaths || !result.filePaths[0]) return null;
      target = result.filePaths[0];
    }
    return readProjectFile(target);
  });
  ipcMain.handle('project:open-recent', async (_event, id) => {
    const item = store.getRecent(id);
    if (!item) throw new Error('最近工程记录不存在');
    return readProjectFile(item.path);
  });
  ipcMain.handle('project:recent-list', async () => store.recentList());
  ipcMain.handle('project:recent-thumbnail', async (_event, id) => {
    const bytes = store.readThumbnail(id);
    if (!bytes) return null;
    return { bytes: normalizeForIpc(bytes) };
  });
  ipcMain.handle('project:accept', async (_event, filePath) => {
    if (filePath) {
      currentFilePath = path.resolve(filePath);
      store.touchRecent(currentFilePath);
    } else {
      currentFilePath = null;
    }
    return true;
  });
  ipcMain.handle('project:confirm-replace', async () => {
    if (!isDirty) return 'discard';
    const result = await dialog.showMessageBox(mainWindow || undefined, {
      type: 'question',
      title: '当前工程尚未保存',
      message: '当前工程尚未保存，是否先保存？',
      buttons: ['保存', '不保存', '取消'],
      defaultId: 0,
      cancelId: 2,
      noLink: true,
    });
    if (result.response === 0) return 'save';
    if (result.response === 1) return 'discard';
    return 'cancel';
  });
  ipcMain.on('project:dirty', (_event, flag) => {
    isDirty = !!flag;
  });
  ipcMain.handle('project:autosave', async (_event, data) => {
    const bytes = normalizeBytes(data);
    if (!bytes) return false;
    store.writeRecovery(bytes);
    return true;
  });
  ipcMain.handle('project:recovery', async () => {
    const bytes = store.readRecovery();
    if (!bytes) return null;
    return normalizeForIpc(bytes);
  });
  ipcMain.handle('project:cancel-open', async () => true);
  ipcMain.handle('project:startup', async () => pendingOpenPath || extractFileArg(process.argv));
  ipcMain.handle('project:import-external', async () => {
    const result = await dialog.showOpenDialog(mainWindow || undefined, {
      title: '导入外部工程（MAYCAD XML / SketchUp SKP）',
      filters: [
        { name: '外部工程', extensions: ['skp', 'xml', 'scene', 'maycad'] },
        { name: 'MAYCAD Scene XML', extensions: ['xml', 'scene'] },
        { name: 'SketchUp 模型', extensions: ['skp'] },
      ],
      properties: ['openFile'],
    });
    if (result.canceled || !result.filePaths || !result.filePaths[0]) return null;
    const target = result.filePaths[0];
    const mode = path.extname(target).toLowerCase() === '.skp' ? 'skp' : 'scene';
    const parsed = await runner.runPythonTool('read_external_project.py', [mode, target], {
      timeoutMs: 300000,
    });
    return { external: parsed, path: target };
  });
  ipcMain.handle('project:export-cad', async (_event, payload) => {
    const format = String((payload && payload.format) || '').toLowerCase();
    const name = String((payload && payload.name) || '未命名');
    if (format === 'step') {
      const target = await chooseSaveWithExt(name, '.step', 'STEP 文件');
      if (!target) return null;
      fs.writeFileSync(target, String(payload.text || ''), 'utf8');
      return target;
    }
    if (format === 'scene') {
      const target = await chooseSaveWithExt(name, '.scene', 'MAYCAD Scene');
      if (!target) return null;
      fs.writeFileSync(target, String(payload.text || ''), 'utf8');
      return target;
    }
    if (format === 'skp') {
      const target = await chooseSaveWithExt(name, '.skp', 'SketchUp 模型');
      if (!target) return null;
      const tmpDir = path.join(USER_DATA_DIR, 'tmp');
      fs.mkdirSync(tmpDir, { recursive: true });
      const tmpJson = path.join(tmpDir, `skp-${crypto.randomUUID()}.json`);
      fs.writeFileSync(tmpJson, JSON.stringify({ meshes: (payload && payload.meshes) || [] }), 'utf8');
      try {
        await runner.runPythonTool('write_skp.py', [tmpJson, target], { timeoutMs: 300000 });
      } finally {
        try {
          fs.rmSync(tmpJson, { force: true });
        } catch {
          /* ignore */
        }
      }
      return target;
    }
    throw new Error('不支持的 CAD 导出格式：' + format);
  });

  // ---- 通用文件导出 ----
  ipcMain.handle('file:export-text', async (_event, name, text) => {
    const target = await chooseSave(sanitizeName(name || '导出.txt'), [{ name: '所有文件', extensions: ['*'] }]);
    if (!target) return null;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, typeof text === 'string' ? text : String(text ?? ''), 'utf8');
    return target;
  });
  ipcMain.handle('file:export-bytes', async (_event, name, data) => {
    const bytes = normalizeBytes(data);
    if (!bytes) throw new Error('导出内容为空');
    const target = await chooseSave(sanitizeName(name || '导出.bin'), [{ name: '所有文件', extensions: ['*'] }]);
    if (!target) return null;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, bytes);
    return target;
  });
  ipcMain.handle('file:read-component', async () => {
    const result = await dialog.showOpenDialog(mainWindow || undefined, {
      title: '导入组件',
      filters: [{ name: '峻晨木业组件', extensions: ['alupart'] }],
      properties: ['openFile'],
    });
    if (result.canceled || !result.filePaths || !result.filePaths[0]) return null;
    return { bytes: normalizeForIpc(fs.readFileSync(result.filePaths[0])) };
  });
  ipcMain.handle('drawing:export-pdf', async (_event, name, html) => {
    const target = await chooseSaveWithExt(name || '加工图.pdf', '.pdf', 'PDF 文件');
    if (!target) return null;
    const pdf = await htmlToPdfBuffer(String(html || ''));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, pdf);
    return target;
  });
  ipcMain.handle('manual:export-html', async (_event, name, html) => {
    const target = await chooseSaveWithExt(name || '安装说明.html', '.html', 'HTML 文件');
    if (!target) return null;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, String(html || ''), 'utf8');
    return target;
  });

  // ---- 报告导出（离线放行，不校验权益/点数） ----
  ipcMain.handle('report:access', async () => true);
  ipcMain.handle('report:preview-access', async () => true);
  ipcMain.handle('report:quota', async () => ({ remaining: 0, free: true, whitelisted: true }));
  ipcMain.handle('report:unlock', async () => ({ unlocked: true }));
  ipcMain.handle('report:show-model', async () => true);
  ipcMain.handle('report:begin', async (_event, req) => {
    const id = crypto.randomUUID();
    pendingReports.set(id, { ...(req || {}), operationId: id });
    return { id };
  });
  ipcMain.handle('report:finish', async (_event, payload) => {
    const id = payload && payload.id;
    const req = pendingReports.get(id) || pendingReports.get(String(id)) || {};
    pendingReports.delete(id);
    return finishReportExport(req, payload || {});
  });
  ipcMain.handle('report:fail', async (_event, payload) => {
    if (payload && payload.id) pendingReports.delete(payload.id);
    return true;
  });

  // ---- 本地成品库（替代云端成品库） ----
  ipcMain.handle('catalog:list', async (_event, query) => catalog.list(query || {}));
  ipcMain.handle('catalog:preview', async (_event, id) => catalog.preview(id));
  ipcMain.handle('catalog:preview-image', async (_event, id) => catalog.previewImage(id));
  ipcMain.handle('catalog:thumbnail', async (_event, id) => catalog.thumbnail(id));
  ipcMain.handle('catalog:save-preview-image', async (_event, id, sha256, bytes) =>
    catalog.savePreviewImage(id, sha256, bytes),
  );
  ipcMain.handle('catalog:open', async (_event, id) => catalog.open(id));
  ipcMain.handle('catalog:accepted', async (_event, nonce) => catalog.accepted(nonce));
  ipcMain.handle('catalog:upload', async (_event, payload) => catalog.upload(payload || {}));
  ipcMain.handle('catalog:reviews', async (_event, id, cursor) => catalog.reviewsFor(id, cursor));
  ipcMain.handle('catalog:rate', async (_event, id, rating) => catalog.rate(id, rating));
  ipcMain.handle('catalog:comment', async (_event, id, text) => catalog.comment(id, text));

  // ---- CAM（随包 Ruby 计算） ----
  ipcMain.handle('cam:prepare-contours', async (_event, payload) =>
    runner.runRubyCam({ action: 'prepare', ...(payload || {}) }),
  );
  ipcMain.handle('cam:nest', async (_event, payload) => runner.runRubyCam({ action: 'nest', ...(payload || {}) }));
  ipcMain.handle('cam:profile-read', async () => store.readCamProfile());
  ipcMain.handle('cam:profile-import', async () => {
    const result = await dialog.showOpenDialog(mainWindow || undefined, {
      title: '导入机床配置 JSON',
      filters: [{ name: '机床配置 JSON', extensions: ['json'] }],
      properties: ['openFile'],
    });
    if (result.canceled || !result.filePaths || !result.filePaths[0]) return null;
    const target = result.filePaths[0];
    const raw = fs.readFileSync(target);
    let profile;
    try {
      profile = JSON.parse(raw.toString('utf8'));
    } catch {
      throw new Error('机床配置 JSON 格式无效');
    }
    const validated = await runner.runRubyCam({ action: 'validate_profile', machineProfile: profile });
    const normalized = validated && validated.profile ? validated.profile : profile;
    const stored = {
      hash: sha256Hex(raw),
      name: String(normalized.name || path.basename(target)),
      profile: normalized,
      sourcePath: target,
      importedAt: new Date().toISOString(),
    };
    store.writeCamProfile(stored);
    return stored;
  });
  ipcMain.handle('cam:export-board-nc', async (_event, payload) => {
    const stored = store.readCamProfile();
    if (!stored) throw new Error('请先导入并确认机床配置 JSON');
    if (payload && payload.profileHash && payload.profileHash !== stored.hash) {
      throw new Error('机床配置已变化，请重新导入并确认');
    }
    const result = await runner.runRubyCam({
      action: 'nc',
      machineProfile: stored.profile,
      preview: payload && payload.preview,
      basename: (payload && payload.basename) || '海洋板加工',
    });
    const files = Array.isArray(result && result.files) ? result.files : [];
    if (!files.length) throw new Error('没有可导出的木板 NC 文件');
    const dirResult = await dialog.showOpenDialog(mainWindow || undefined, {
      title: `选择 NC 输出文件夹（将生成 ${files.length} 个文件）`,
      properties: ['openDirectory', 'createDirectory'],
    });
    if (dirResult.canceled || !dirResult.filePaths || !dirResult.filePaths[0]) {
      return { canceled: true };
    }
    const folder = dirResult.filePaths[0];
    const written = [];
    for (const file of files) {
      const fileName = sanitizeName(file.filename || `board-${file.sheet_index}.nc`, 'board.nc');
      const target = path.join(folder, fileName);
      fs.writeFileSync(target, file.content || '', 'utf8');
      written.push(target);
    }
    const verificationState =
      (result && result.profile && result.profile.verification_state) ||
      (stored.profile && stored.profile.verification_state) ||
      '待机床校核';
    return {
      count: written.length,
      files: written,
      folder,
      verificationState,
    };
  });

  // ---- Quote（离线本地报价引擎） ----
  ipcMain.handle('quote:action', async (_event, cmd, payload, extra) =>
    quote.handle(cmd, payload, extra, { dialog, shell, app }),
  );

  // ---- RBZ Ruby 子集 ----
  const runRbzLoad = async (_event, payload) => {
    const req = payload || {};
    const result = await runner.runRbz({
      action: 'load',
      entry: req.entry,
      files: req.files || {},
      state: req.state || { entities: [] },
      selection: req.selection || [],
    });
    if (result && result.error) throw new Error(result.error);
    const sessionId = crypto.randomUUID();
    rbzSessions.set(sessionId, {
      entry: req.entry,
      files: req.files || {},
    });
    return { sessionId, events: result.events || [] };
  };
  ipcMain.handle('rbz:load', runRbzLoad);
  ipcMain.handle('rbz:run', runRbzLoad);
  ipcMain.handle('rbz:command', async (_event, payload) => {
    const req = payload || {};
    const session = rbzSessions.get(req.sessionId);
    if (!session) throw new Error('RBZ 会话已关闭，请重新加载');
    const result = await runner.runRbz({
      action: 'command',
      entry: session.entry,
      files: session.files,
      state: req.state || { entities: [] },
      selection: req.selection || [],
      command: req.command,
    });
    if (!result || result.error) {
      return {
        status: 'execution-error',
        error: (result && result.error) || 'RBZ 命令执行失败',
        events: [],
        operations: [],
      };
    }
    return result;
  });
  ipcMain.handle('rbz:close', async (_event, sessionId) => {
    rbzSessions.delete(sessionId);
    return true;
  });

  // ---- 渲染工作室（离线版不随包 Blender，明确不可用） ----
  ipcMain.handle('render-studio:status', async () => ({
    available: false,
    reason: '离线版未随包 Blender Cycles 渲染引擎，无法生成照片级效果图；其余建模与导出功能不受影响。',
  }));
  ipcMain.handle('render-studio:render', async () => {
    throw new Error('离线版未内置 Blender Cycles 渲染引擎');
  });
  ipcMain.handle('render-studio:cancel', async () => true);
  ipcMain.handle('render-studio:save-image', async (_event, name, base64, format) => {
    const ext = format === 'jpg' || format === 'jpeg' ? '.jpg' : '.png';
    const target = await chooseSaveWithExt(name || `效果图${ext}`, ext, '图片');
    if (!target) return null;
    fs.writeFileSync(target, Buffer.from(String(base64 || ''), 'base64'));
    return target;
  });

  // ---- 插件安装 ----
  ipcMain.handle('plugin:install', async () => {
    const result = await dialog.showOpenDialog(mainWindow || undefined, {
      title: '选择插件文件夹（包含 plugin.json）',
      properties: ['openDirectory'],
    });
    if (result.canceled || !result.filePaths || !result.filePaths[0]) return null;
    const source = result.filePaths[0];
    const manifestPath = path.join(source, 'plugin.json');
    if (!fs.existsSync(manifestPath)) throw new Error('所选文件夹缺少 plugin.json');
    let manifest;
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    } catch {
      throw new Error('plugin.json 格式无效');
    }
    const id = String(manifest.id || path.basename(source)).replace(/[^\w.-]/g, '_');
    const entry = manifest.entry || 'index.js';
    if (!fs.existsSync(path.join(source, entry))) throw new Error('插件入口文件不存在：' + entry);
    // 开发：复制到工程 src/plugins 目录（vite 实时提供 /api/plugins 与 /src/plugins/<id>/index.js）
    // 打包：复制到 userData/plugins（由 app:// 协议与 /api/plugins 合并提供）
    const targetRoot = IS_PACKAGED ? store.pluginsDir : path.join(PROJECT_ROOT, 'src', 'plugins');
    const targetDir = path.join(targetRoot, id);
    fs.mkdirSync(targetDir, { recursive: true });
    const copyDeep = (from, to) => {
      fs.mkdirSync(to, { recursive: true });
      for (const entryInfo of fs.readdirSync(from, { withFileTypes: true })) {
        if (entryInfo.name === 'node_modules' || entryInfo.name === '.git') continue;
        const src = path.join(from, entryInfo.name);
        const dst = path.join(to, entryInfo.name);
        if (entryInfo.isDirectory()) copyDeep(src, dst);
        else if (entryInfo.isFile()) fs.copyFileSync(src, dst);
      }
    };
    copyDeep(source, targetDir);
    return manifest.id || id;
  });
  ipcMain.handle('plugin:folder', async () => {
    const dir = IS_PACKAGED ? store.pluginsDir : path.join(PROJECT_ROOT, 'src', 'plugins');
    fs.mkdirSync(dir, { recursive: true });
    await shell.openPath(dir);
    return true;
  });

  // ---- 本地账号（不联网；账号/会话仅保存在本机 account.json） ----
  ipcMain.handle('account:login', async (_event, phone, password) => {
    const result = auth.login(phone, password);
    setTimeout(() => {
      void showMainAfterLogin();
    }, 350);
    return result;
  });
  ipcMain.handle('account:status', async () => auth.status());
  ipcMain.handle('account:me', async () => auth.me());
  ipcMain.handle('account:entitlement', async () => auth.entitlement());
  ipcMain.handle('account:refresh-entitlement', async () => auth.entitlement());
  ipcMain.handle('account:logout', async () => {
    const result = auth.logout();
    setTimeout(() => {
      showLoginAfterLogout();
    }, 120);
    return result;
  });
  ipcMain.handle('account:registration', async () => auth.registrationHint());
  ipcMain.handle('account:show-login', async () => {
    showLoginAfterLogout();
    return true;
  });

  // ---- 事件类 ----
  ipcMain.on('project:open-dropped', (_event, filePath) => {
    if (filePath && mainWindow) mainWindow.webContents.send('project:open-from-os', filePath);
  });
  ipcMain.on('project:save-before-close:result', (_event, requestId, ok) => {
    const entry = closeRequests.get(requestId);
    if (!entry) return;
    closeRequests.delete(requestId);
    if (ok) {
      isQuitting = true;
      mainWindow && mainWindow.close();
    }
  });
}

// ----------------------------- 窗口与启动 -----------------------------

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    show: false,
    backgroundColor: '#f4f7fb',
    title: '峻晨木业Studio',
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      spellcheck: false,
    },
  });

  mainWindow.once('ready-to-show', () => {
    if (!SMOKE_TEST || SMOKE_SHOW_WINDOW) mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && (input.key === 'F12' || (input.control && input.shift && input.key.toLowerCase() === 'i'))) {
      mainWindow.webContents.toggleDevTools();
      event.preventDefault();
    }
  });

  let closePromptPending = false;
  mainWindow.on('close', (event) => {
    if (isQuitting || SMOKE_TEST) return;
    if (skipClosePrompt) {
      skipClosePrompt = false;
      return;
    }
    if (!isDirty || !mainWindow || mainWindow.webContents.isDestroyed()) return;
    event.preventDefault();
    if (closePromptPending) return;
    closePromptPending = true;
    (async () => {
      try {
        const result = await dialog.showMessageBox(mainWindow, {
          type: 'question',
          title: '关闭工作台',
          message: '当前工程有未保存的修改，关闭前是否保存？',
          detail: '保存并退出：写入当前工程（未命名工程会弹出另存为）；不保存：放弃本次修改并退出；取消：返回工作台。',
          buttons: ['保存并退出', '不保存', '取消'],
          defaultId: 0,
          cancelId: 2,
          noLink: true,
        });
        if (!mainWindow) return;
        if (result.response === 1) {
          isQuitting = true;
          mainWindow.close();
          return;
        }
        if (result.response === 0) {
          const requestId = crypto.randomUUID();
          const timer = setTimeout(() => {
            closeRequests.delete(requestId);
          }, 60000);
          closeRequests.set(requestId, { timer });
          mainWindow.webContents.send('project:save-before-close', requestId);
        }
      } finally {
        closePromptPending = false;
      }
    })();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  if (DEV_SERVER_URL) {
    return mainWindow.loadURL(DEV_SERVER_URL);
  }
  return mainWindow.loadURL('app://bundle/index.html');
}

function accountPageUrl() {
  return DEV_SERVER_URL ? new URL('account.html', DEV_SERVER_URL).href : 'app://bundle/account.html';
}

function createLoginWindow() {
  if (loginWindow && !loginWindow.isDestroyed()) {
    loginWindow.show();
    loginWindow.focus();
    return Promise.resolve();
  }
  loginWindow = new BrowserWindow({
    width: 940,
    height: 640,
    resizable: false,
    maximizable: false,
    show: false,
    backgroundColor: '#eef2f7',
    title: '登录 · 峻晨木业Studio',
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      spellcheck: false,
    },
  });
  loginWindow.setMenuBarVisibility(false);
  loginWindow.once('ready-to-show', () => {
    if (!SMOKE_TEST || SMOKE_SHOW_WINDOW) loginWindow.show();
  });
  loginWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  loginWindow.webContents.on('before-input-event', (event, input) => {
    if (
      input.type === 'keyDown' &&
      (input.key === 'F12' || (input.control && input.shift && input.key.toLowerCase() === 'i'))
    ) {
      loginWindow.webContents.toggleDevTools();
      event.preventDefault();
    }
  });
  loginWindow.on('closed', () => {
    loginWindow = null;
  });
  return loginWindow.loadURL(accountPageUrl());
}

async function showMainAfterLogin() {
  if (!auth || !auth.isLoggedIn()) return;
  if (!mainWindow || mainWindow.isDestroyed()) {
    const loading = createWindow();
    setupSmokeTest();
    await loading;
  } else {
    mainWindow.show();
    mainWindow.focus();
  }
  if (loginWindow && !loginWindow.isDestroyed()) loginWindow.close();
}

function showLoginAfterLogout() {
  if (!loginWindow || loginWindow.isDestroyed()) {
    void createLoginWindow();
  }
  if (mainWindow && !mainWindow.isDestroyed()) {
    skipClosePrompt = true;
    mainWindow.close();
  }
}

function setupSmokeTest(targetWindow = mainWindow) {
  if (!SMOKE_TEST || !targetWindow) return;
  const win = targetWindow;
  const finish = async (code) => {
    try {
      const activeWin =
        win && !win.isDestroyed() && !win.webContents.isDestroyed()
          ? win
          : mainWindow && !mainWindow.isDestroyed() && !mainWindow.webContents.isDestroyed()
            ? mainWindow
            : loginWindow && !loginWindow.isDestroyed() && !loginWindow.webContents.isDestroyed()
              ? loginWindow
              : null;
      if (activeWin) {
        const result = await activeWin.webContents.executeJavaScript(
          `(() => ({
            title: document.title,
            hasDesktop: !!window.desktop,
            desktopKeys: window.desktop ? Object.keys(window.desktop).sort() : [],
            errors: Array.isArray(window.aluErrors) ? window.aluErrors : [],
            hasLoginForm: !!document.querySelector('#login-form'),
            recentBoot: !!document.querySelector('#recent-boot'),
            recentShell: !!document.querySelector('.recent-shell'),
            appInert: document.querySelector('#app')?.inert ?? null,
            hasAccountEntry: !!document.querySelector('.account-entry, .recent-account'),
            toastText: document.querySelector('#toast')?.textContent || '',
            openDialogs: [...document.querySelectorAll('dialog[open]')].length,
            dialogSnippet: [...document.querySelectorAll('dialog[open]')].map((d) => (d.innerText || '').slice(0, 160)),
            pluginCount: window.R && window.R.pluginManifests ? window.R.pluginManifests.length : null,
            bodyText: (document.body.innerText || '').slice(0, 300)
          }))()`,
        );
        console.log('SMOKE_RESULT:' + JSON.stringify(result));
        if (process.env.ALU_SMOKE_RENDERER) {
          try {
            const renderer = await loadLocalBomRenderer();
            console.log('SMOKE_RENDERER:' + Object.keys(renderer).join(','));
          } catch (error) {
            console.log('SMOKE_RENDERER_ERROR:' + (error && error.message ? error.message : String(error)));
          }
        }
        if (process.env.ALU_SMOKE_PDF) {
          try {
            const pdf = await htmlToPdfBuffer('<html><body><h1>离线版 PDF 测试</h1><p>ok</p></body></html>');
            fs.writeFileSync(process.env.ALU_SMOKE_PDF, pdf);
            console.log('SMOKE_PDF:' + pdf.length + ':' + pdf.subarray(0, 5).toString('latin1'));
          } catch (error) {
            console.log('SMOKE_PDF_ERROR:' + (error && error.message ? error.message : String(error)));
          }
        }
        if (process.env.ALU_SMOKE_SHOT) {
          const image = await activeWin.webContents.capturePage();
          fs.writeFileSync(process.env.ALU_SMOKE_SHOT, image.toPNG());
          console.log('SMOKE_SHOT:' + process.env.ALU_SMOKE_SHOT);
        }
      }
    } catch (error) {
      console.log('SMOKE_EVAL_ERROR:' + (error && error.message ? error.message : String(error)));
    }
    app.exit(code);
  };
  win.webContents.on('did-fail-load', (_event, code, description, url) => {
    console.log(`SMOKE_LOAD_FAIL:${code}:${description}:${url}`);
    app.exit(1);
  });
  win.webContents.on('console-message', (_event, level, message) => {
    console.log(`[renderer:${level}] ${message}`);
  });
  win.webContents.once('did-finish-load', () => {
    const wait = Number(process.env.ALU_SMOKE_WAIT_MS) || 8000;
    const clickSelector = process.env.ALU_SMOKE_CLICK;
    const evalScript = process.env.ALU_SMOKE_EVAL;
    if (clickSelector || evalScript) {
      setTimeout(async () => {
        try {
          if (clickSelector) {
            const clicked = await win.webContents.executeJavaScript(
              `(() => { const el = document.querySelector(${JSON.stringify(clickSelector)}); if (el) { el.click(); return true; } return false; })()`,
            );
            console.log('SMOKE_CLICK:' + clicked);
            await new Promise((resolve) =>
              setTimeout(resolve, Number(process.env.ALU_SMOKE_CLICK_WAIT_MS) || 3000),
            );
          }
          if (evalScript) {
            const value = await win.webContents.executeJavaScript(evalScript);
            console.log('SMOKE_EVAL:' + JSON.stringify(value));
          }
        } catch (error) {
          console.log('SMOKE_CLICK_ERROR:' + (error && error.message ? error.message : String(error)));
        }
        setTimeout(() => finish(0), wait);
      }, 1200);
    } else {
      setTimeout(() => finish(0), wait);
    }
  });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', (_event, argv) => {
    const file = extractFileArg(argv);
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
      if (file) mainWindow.webContents.send('project:open-from-os', file);
    } else if (loginWindow) {
      if (loginWindow.isMinimized()) loginWindow.restore();
      loginWindow.focus();
      pendingOpenPath = file || pendingOpenPath;
    } else {
      pendingOpenPath = file;
    }
  });

  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    store = new LocalStore(USER_DATA_DIR);
    auth = new LocalAuth(USER_DATA_DIR);
    catalog = new LocalCatalog(USER_DATA_DIR, RUNTIME.localCatalogSeed);
    quote = new QuoteService({ dataDir: USER_DATA_DIR, app });
    runner = createProcessRunner(RUNTIME);
    pendingOpenPath = pendingOpenPath || extractFileArg(process.argv);

    if (typeof protocol.handle === 'function') {
      protocol.handle('app', handleAppRequest);
    } else {
      // Electron 22 兼容：没有 protocol.handle，用同步 registerBufferProtocol 适配
      protocol.registerBufferProtocol('app', (request, callback) => {
        try {
          const result = handleAppRequestSync(request && request.url);
          if (!result) return callback({ error: -6 });
          callback({
            mimeType: result.mimeType,
            headers: { 'content-type': result.mimeType },
            data: result.data,
          });
        } catch {
          callback({ error: -6 });
        }
      });
    }
    registerIpcHandlers();
    try {
      const forceLoginPage = SMOKE_TEST && process.env.ALU_SMOKE_LOGIN === '1';
      if (forceLoginPage || !auth.isLoggedIn()) {
        const loading = createLoginWindow();
        setupSmokeTest(loginWindow);
        await loading;
      } else {
        const loading = createWindow();
        setupSmokeTest();
        await loading;
      }
    } catch (error) {
      console.error('窗口加载失败：', error);
    }
  });

  app.on('window-all-closed', () => {
    app.quit();
  });
}
