'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

function baseEnv(extra = {}) {
  const env = { ...process.env, ...extra };
  // 避免外部 Ruby/Python 环境变量干扰随包运行时。
  delete env.RUBYOPT;
  delete env.RUBYLIB;
  delete env.BUNDLE_GEMFILE;
  delete env.PYTHONPATH;
  env.PYTHONIOENCODING = 'utf-8';
  return env;
}

function runProcess(command, args, { input, cwd, env, timeoutMs = 180000 } = {}) {
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(command, args, {
        cwd,
        env: baseEnv(env),
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'pipe'],
      });
    } catch (error) {
      reject(error);
      return;
    }
    const out = [];
    const err = [];
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        child.kill();
      } catch {
        /* ignore */
      }
      reject(new Error(`进程执行超时（${Math.round(timeoutMs / 1000)}s）：${path.basename(command)}`));
    }, timeoutMs);

    child.stdout.on('data', (chunk) => out.push(chunk));
    child.stderr.on('data', (chunk) => err.push(chunk));
    child.on('error', (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (error && error.code === 'ENOENT') {
        reject(new Error(`未找到可执行文件：${command}`));
      } else {
        reject(error);
      }
    });
    child.on('close', (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        code,
        stdout: Buffer.concat(out).toString('utf8'),
        stderr: Buffer.concat(err).toString('utf8'),
      });
    });
    if (input !== undefined && input !== null) {
      child.stdin.end(typeof input === 'string' || Buffer.isBuffer(input) ? input : JSON.stringify(input));
    } else {
      child.stdin.end();
    }
  });
}

function parseJsonOutput(stdout, stderr, label) {
  const text = String(stdout || '').trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) {
    try {
      return JSON.parse(text.slice(start, end + 1));
    } catch {
      /* fallthrough */
    }
  }
  const detail = String(stderr || text || '').trim().slice(0, 800);
  throw new Error(`${label} 返回了无法解析的结果${detail ? '：' + detail : ''}`);
}

function createProcessRunner(paths) {
  const rubyExe =
    paths.rubyExe ||
    (process.platform === 'win32'
      ? path.join(paths.marineCam, 'ruby', 'bin', 'ruby.exe')
      : 'ruby');
  const pythonExe = process.env.ALU_PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

  async function runRubyCam(payload) {
    const script = path.join(paths.marineCam, 'prepare_contours.rb');
    if (!fs.existsSync(script)) throw new Error(`缺少加工计算脚本：${script}`);
    const result = await runProcess(rubyExe, [script], {
      cwd: paths.marineCam,
      input: JSON.stringify(payload),
      env: { ALU_RUBY_RUNTIME_HOME: paths.marineCam },
      timeoutMs: 180000,
    });
    const parsed = parseJsonOutput(result.stdout, result.stderr, 'Ruby 加工计算');
    if (parsed && parsed.error) throw new Error(String(parsed.error));
    if (result.code !== 0) {
      throw new Error(`Ruby 加工计算失败（退出码 ${result.code}）${result.stderr ? '：' + result.stderr.trim().slice(0, 500) : ''}`);
    }
    return parsed;
  }

  async function runPythonTool(toolName, args, { timeoutMs = 180000 } = {}) {
    const script = path.join(paths.toolsDir, toolName);
    if (!fs.existsSync(script)) throw new Error(`缺少工具脚本：${script}`);
    const result = await runProcess(pythonExe, [script, ...args], {
      cwd: paths.toolsDir,
      timeoutMs,
    });
    let parsed = null;
    try {
      parsed = parseJsonOutput(result.stdout, result.stderr, toolName);
    } catch (error) {
      if (result.code !== 0) {
        throw new Error(`Python 工具执行失败（退出码 ${result.code}）：${(result.stderr || result.stdout).trim().slice(0, 600)}`);
      }
      throw error;
    }
    if (result.code !== 0 || (parsed && parsed.error)) {
      throw new Error(parsed && parsed.error ? String(parsed.error) : `Python 工具执行失败（退出码 ${result.code}）`);
    }
    return parsed;
  }

  async function runRbz(request) {
    if (!fs.existsSync(paths.rbzRunner)) throw new Error(`缺少 RBZ 运行脚本：${paths.rbzRunner}`);
    if (!fs.existsSync(paths.rbzShim)) throw new Error(`缺少 RBZ 兼容层：${paths.rbzShim}`);
    const result = await runProcess(rubyExe, [paths.rbzRunner], {
      cwd: paths.marineCam,
      input: JSON.stringify({ ...request, shim: paths.rbzShim }),
      env: { ALU_RUBY_RUNTIME_HOME: paths.marineCam },
      timeoutMs: 60000,
    });
    const parsed = parseJsonOutput(result.stdout, result.stderr, 'RBZ Ruby 运行器');
    if (request.action !== 'command' && parsed && parsed.error) throw new Error(String(parsed.error));
    return parsed;
  }

  return { runRubyCam, runPythonTool, runRbz, rubyExe, pythonExe };
}

module.exports = { createProcessRunner, runProcess };
