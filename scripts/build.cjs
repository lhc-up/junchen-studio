'use strict';

// 构建前端产物：用 Electron 自带的 Node 运行 Vite，避免系统 Node 版本偏低导致 Vite 8 启动失败。

const { spawn } = require('node:child_process');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const electronPath = require('electron');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');

const child = spawn(electronPath, [viteBin, 'build', ...process.argv.slice(2)], {
  cwd: root,
  env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code || 0));
child.on('error', (error) => {
  console.error(error && error.message ? error.message : error);
  process.exit(1);
});
