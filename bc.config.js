const fs = require('node:fs');
const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { styleLoader } = require('@base-client/frame');
const { VueLoaderPlugin } = require('vue-loader');

const root = __dirname;
const pluginsDir = path.join(root, 'src', 'plugins');

function readPluginManifests() {
  if (!fs.existsSync(pluginsDir)) return [];
  return fs
    .readdirSync(pluginsDir)
    .filter((name) => fs.existsSync(path.join(pluginsDir, name, 'plugin.json')))
    .sort()
    .map((name) => {
      const manifest = JSON.parse(fs.readFileSync(path.join(pluginsDir, name, 'plugin.json'), 'utf8'));
      const id = manifest.id || name;
      const entry = manifest.entry || 'index.js';
      return { ...manifest, id, entry, url: `/plugins/${id}/${entry}` };
    });
}

function collectPluginEntries() {
  const entries = {};
  for (const manifest of readPluginManifests()) {
    const entry = path.join(pluginsDir, manifest.id, manifest.entry || 'index.js');
    if (fs.existsSync(entry)) entries[`plugins/${manifest.id}/index`] = entry;
  }
  return entries;
}

class EmitPluginsManifestPlugin {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('EmitPluginsManifestPlugin', (compilation) => {
      const { RawSource } = compiler.webpack.sources;
      compilation.emitAsset('api/plugins', new RawSource(JSON.stringify(readPluginManifests(), null, 2)));
    });
  }
}

function pluginsApiMiddleware() {
  return (req, res, next) => {
    if (req.url && req.url.startsWith('/api/plugins')) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(readPluginManifests()));
      return;
    }
    next();
  };
}

module.exports = (ctx) => ({
  // 暂不启用 bytenode 主进程字节码（动态 import 本地 .mjs 渲染器在 Electron 22 字节码上下文受限）
  bytenode: false,
  main: {},
  preload: {},
  renderer: {
    entry: {
      account: path.join(root, 'src', 'renderer', 'account.js'),
      ...collectPluginEntries(),
    },
    output: {
      module: true,
      chunkFormat: 'module',
      library: { type: 'module' },
      filename: (pathData) => {
        const name = (pathData.chunk && pathData.chunk.name) || 'chunk';
        return name.startsWith('plugins/') ? '[name].js' : ctx.isDev ? '[name].js' : '[name].[contenthash:8].js';
      },
      chunkFilename: ctx.isDev ? '[name].js' : '[name].[contenthash:8].js',
    },
    experiments: {
      outputModule: true,
    },
    resolve: {
      extensions: ['.js', '.ts', '.vue', '.json'],
      fallback: {
        'node:module': false,
        'node:fs/promises': false,
        'node:fs': false,
        'node:path': false,
      },
    },
    module: {
      rules: [
        { test: /\.vue$/i, loader: 'vue-loader' },
        { test: /\.ts$/i, loader: 'ts-loader', options: { appendTsSuffixTo: [/\.vue$/], transpileOnly: true } },
        {
          test: /\.css$/i,
          use: [styleLoader(ctx), { loader: 'css-loader', options: { url: false, import: false } }],
        },
      ],
    },
    plugins: [
      new VueLoaderPlugin(),
      new HtmlWebpackPlugin({
        template: path.join(root, 'src', 'renderer', 'index.html'),
        filename: 'index.html',
        chunks: ['index'],
        scriptLoading: 'module',
      }),
      new HtmlWebpackPlugin({
        template: path.join(root, 'src', 'renderer', 'account.html'),
        filename: 'account.html',
        chunks: ['account'],
        scriptLoading: 'module',
      }),
      new CopyWebpackPlugin({
        patterns: [
          { from: path.join(root, 'public', 'assets'), to: 'assets' },
          { from: path.join(root, 'public', 'vendor'), to: 'vendor' },
        ],
      }),
      new EmitPluginsManifestPlugin(),
    ],
    devServer: {
      port: 8023,
      setupMiddlewares(middlewares) {
        middlewares.unshift({ name: 'plugins-api', middleware: pluginsApiMiddleware() });
        return middlewares;
      },
    },
  },
});
