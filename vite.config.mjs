import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));
const pluginsDir = path.join(root, 'src', 'plugins');

/**
 * 读取 plugins/<id>/plugin.json，生成与原 Electron 主进程 /api/plugins 一致的清单。
 * 前端会按 manifest.url 动态 import() 插件入口。
 */
function readPluginManifests(urlPrefix = '/plugins') {
  if (!fs.existsSync(pluginsDir)) return [];
  const manifests = [];
  for (const name of fs.readdirSync(pluginsDir)) {
    const dir = path.join(pluginsDir, name);
    if (!fs.statSync(dir).isDirectory()) continue;
    try {
      const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'plugin.json'), 'utf8'));
      const id = manifest.id || name;
      const entry = manifest.entry || 'index.js';
      manifests.push({ ...manifest, id, url: `${urlPrefix}/${id}/${entry}` });
    } catch (error) {
      manifests.push({ id: name, error: String(error && error.message ? error.message : error), url: `${urlPrefix}/${name}/index.js` });
    }
  }
  return manifests;
}

function readText(file) {
  return fs.readFileSync(file, 'utf8');
}

function pluginsApiPlugin() {
  const makeMiddleware = (urlPrefix) => (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(readPluginManifests(urlPrefix)));
  };
  return {
    name: 'aluminum-plugins-api',
    configureServer(server) {
      // 开发态直接从 src/plugins 按源码加载
      server.middlewares.use('/api/plugins', makeMiddleware('/src/plugins'));
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/plugins', makeMiddleware('/plugins'));
    },
    generateBundle() {
      // 纯静态部署时可直接访问 /api/plugins
      this.emitFile({ type: 'asset', fileName: 'api/plugins', source: JSON.stringify(readPluginManifests(), null, 2) });
      for (const name of fs.readdirSync(pluginsDir)) {
        const manifestPath = path.join(pluginsDir, name, 'plugin.json');
        if (fs.existsSync(manifestPath)) {
          this.emitFile({ type: 'asset', fileName: `plugins/${name}/plugin.json`, source: readText(manifestPath) });
        }
      }
    },
  };
}

/** 收集 plugins 入口，让 Rollup 一并打包成 build/plugins/<id>/index.js */
function collectPluginEntries() {
  const entries = {};
  if (!fs.existsSync(pluginsDir)) return entries;
  for (const name of fs.readdirSync(pluginsDir)) {
    const dir = path.join(pluginsDir, name);
    const manifestPath = path.join(dir, 'plugin.json');
    if (!fs.existsSync(manifestPath)) continue;
    try {
      const manifest = JSON.parse(readText(manifestPath));
      const id = manifest.id || name;
      const entry = manifest.entry || 'index.js';
      const entryPath = path.join(dir, entry);
      if (fs.existsSync(entryPath)) entries[`plugin-${id}`] = entryPath;
    } catch (error) {
      console.warn(`[plugins] 跳过无效插件清单 ${manifestPath}: ${error.message}`);
    }
  }
  return entries;
}

export default defineConfig({
  root,
  publicDir: 'public',
  base: '/',
  server: {
    port: 5173,
    strictPort: false,
    host: '127.0.0.1',
  },
  preview: {
    port: 4173,
  },
  optimizeDeps: {
    include: [
      'three',
      'three/addons/controls/OrbitControls.js',
      'three/addons/exporters/GLTFExporter.js',
      'three/addons/geometries/TextGeometry.js',
      'three/addons/libs/opentype.module.js',
      'three/addons/lines/LineMaterial.js',
      'three/addons/lines/LineSegments2.js',
      'three/addons/lines/LineSegmentsGeometry.js',
      'three/addons/loaders/FontLoader.js',
      'three/addons/math/OBB.js',
      'three/addons/postprocessing/Pass.js',
      'three/addons/utils/BufferGeometryUtils.js',
      'fflate',
      'manifold-3d',
    ],
  },
  build: {
    outDir: 'build',
    emptyOutDir: true,
    assetsDir: 'bundle',
    sourcemap: false,
    chunkSizeWarningLimit: 4096,
    rollupOptions: {
      external: ['node:fs/promises'],
      preserveEntrySignatures: 'strict',
      input: {
        index: path.join(root, 'index.html'),
        account: path.join(root, 'account.html'),
        ...collectPluginEntries(),
      },
      output: {
        entryFileNames(chunkInfo) {
          if (chunkInfo.name === 'main') return 'dist/main.js';
          if (chunkInfo.name.startsWith('plugin-')) {
            return `plugins/${chunkInfo.name.slice('plugin-'.length)}/index.js`;
          }
          return 'bundle/[name]-[hash].js';
        },
        chunkFileNames: 'bundle/chunks/[name]-[hash].js',
        assetFileNames: 'bundle/[name]-[hash][extname]',
      },
    },
  },
  plugins: [pluginsApiPlugin()],
});
