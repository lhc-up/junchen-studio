'use strict';

// 本地调试：用 Electron 自带的 Node 运行 Vite（无需系统 Node 22+），再启动 Electron 指向 Vite 开发服务器。

const { spawn } = require('node:child_process');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const electronPath = require('electron');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const port = Number(process.env.ALU_DEV_PORT) || 5173;
const url = `http://127.0.0.1:${port}/`;

function waitForServer(target, timeoutMs) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const attempt = () => {
      const req = http.get(target, (res) => {
        res.resume();
        resolve();
      });
      req.on('error', () => {
        if (Date.now() - started > timeoutMs) {
          reject(new Error(`Vite 开发服务器 ${target} 启动超时`));
          return;
        }
        setTimeout(attempt, 300);
      });
      req.setTimeout(1000, () => {
        req.destroy();
      });
    };
    attempt();
  });
}

let vite = null;
let electron = null;
let exiting = false;

function stopVite() {
  if (!vite || vite.killed) return;
  try {
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', String(vite.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true });
    } else {
      vite.kill('SIGTERM');
    }
  } catch {
    /* ignore */
  }
  vite = null;
}

function shutdown(code = 0) {
  if (exiting) return;
  exiting = true;
  stopVite();
  process.exit(code);
}

async function main() {
  vite = spawn(electronPath, [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: root,
    env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });
  vite.stdout.on('data', (chunk) => process.stdout.write(chunk));
  vite.stderr.on('data', (chunk) => process.stderr.write(chunk));
  vite.on('exit', (code) => {
    if (!exiting && !electron) shutdown(code || 1);
  });

  await waitForServer(url, 30000);

  const electronArgs = [root, ...process.argv.slice(2)];
  electron = spawn(electronPath, electronArgs, {
    cwd: root,
    env: { ...process.env, ALU_DEV_SERVER_URL: url },
    stdio: 'inherit',
  });
  electron.on('exit', (code) => shutdown(code || 0));
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

main().catch((error) => {
  console.error(error && error.message ? error.message : error);
  shutdown(1);
});
