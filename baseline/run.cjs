#!/usr/bin/env node
'use strict';

/**
 * 保真重构基线回归运行器（Step 0）。
 *
 * 用法：
 *   node baseline/run.cjs               # 对比 baseline/golden 下的黄金结果
 *   node baseline/run.cjs --record      # 记录/更新黄金结果（仅在确认基线变更时使用）
 *   node baseline/run.cjs --screenshots # 额外执行截图像素对比（需要系统 Python + Pillow + numpy）
 *   node baseline/run.cjs --only=open-sample-frame
 *   node baseline/run.cjs --list
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const util = require('node:util');

const ROOT = path.resolve(__dirname, '..');
const BASELINE_DIR = __dirname;
const SCENARIO_DIR = path.join(BASELINE_DIR, 'scenarios');
const GOLDEN_DIR = path.join(BASELINE_DIR, 'golden');
const GOLDEN_SCREENSHOT_DIR = path.join(GOLDEN_DIR, 'screenshots');
const RUNS_DIR = path.join(ROOT, '.baseline', 'runs');
const ELECTRON_BIN = require('electron');

const ACCOUNT_PHONE = '13800138000';
const ACCOUNT_PASSWORD = 'baseline-pass';
const ACCOUNT_CREATED_AT = '2026-12-23T00:00:00.000Z';

function parseArgs(argv) {
  const options = { record: false, screenshots: false, only: null, list: false };
  for (const arg of argv) {
    if (arg === '--record') options.record = true;
    else if (arg === '--screenshots') options.screenshots = true;
    else if (arg === '--list') options.list = true;
    else if (arg.startsWith('--only=')) options.only = arg.slice('--only='.length).split(',');
    else throw new Error('未知参数：' + arg);
  }
  return options;
}

function loadScenarios() {
  return fs
    .readdirSync(SCENARIO_DIR)
    .filter((name) => name.endsWith('.cjs'))
    .sort()
    .map((name) => {
      const scenario = require(path.join(SCENARIO_DIR, name));
      if (!scenario.id) throw new Error(`场景缺少 id：${name}`);
      return scenario;
    });
}

function writeAccountFixture(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const passwordHash = crypto
    .createHash('sha256')
    .update(`${ACCOUNT_PHONE}|${ACCOUNT_PASSWORD}`)
    .digest('hex');
  const account = {
    version: 1,
    loggedIn: true,
    phone: ACCOUNT_PHONE,
    username: ACCOUNT_PHONE,
    passwordHash,
    createdAt: ACCOUNT_CREATED_AT,
    lastLoginAt: ACCOUNT_CREATED_AT,
  };
  fs.writeFileSync(path.join(dataDir, 'account.json'), JSON.stringify(account, null, 2), 'utf8');
}

function rmrf(target) {
  fs.rmSync(target, { recursive: true, force: true });
}

function resetDir(dir) {
  rmrf(dir);
  fs.mkdirSync(dir, { recursive: true });
}

function normalizeString(value, context) {
  let text = value.replace(/\r\n/g, '\n');
  for (const [token, dir] of Object.entries(context.pathTokens)) {
    if (!dir) continue;
    const variants = [dir, dir.replace(/\\/g, '/'), dir.replace(/\//g, '\\')];
    for (const variant of variants) {
      if (variant) text = text.split(variant).join(token);
    }
  }
  return text;
}

function normalizeValue(value, context, key = '') {
  if (value == null) return value;
  if (typeof value === 'string') {
    let text = normalizeString(value, context);
    // 动态时间字段统一归一化，保证黄金结果可重复
    if (key === 'lastLoginAt' || key === 'updatedAt' || key === 'createdAt') {
      // fixture 中固定创建时间保留；新产生的当前时间归一
      if (text && !text.startsWith('2026-12-23T00:00:00')) return '<TIMESTAMP>';
    }
    return text;
  }
  if (typeof value === 'number' || typeof value === 'boolean') return value;
  if (Array.isArray(value)) return value.map((item, index) => normalizeValue(item, context, String(index)));
  if (typeof value === 'object') {
    const out = {};
    for (const k of Object.keys(value).sort()) {
      out[k] = normalizeValue(value[k], context, k);
    }
    return out;
  }
  return String(value);
}

function parseSmokeLines(stdout) {
  const lines = String(stdout || '').split(/\r?\n/);
  const parsed = {
    evalResult: undefined,
    smokeResult: undefined,
    rendererKeys: null,
    pdfMarker: null,
    shotMarker: null,
    evalErrors: [],
    loadFailures: [],
    rendererErrors: [],
    rendererWarnings: [],
    rawLines: lines,
  };
  for (const line of lines) {
    if (line.startsWith('SMOKE_EVAL:')) {
      try {
        parsed.evalResult = JSON.parse(line.slice('SMOKE_EVAL:'.length));
      } catch (error) {
        parsed.evalErrors.push('SMOKE_EVAL JSON 解析失败：' + error.message);
      }
    } else if (line.startsWith('SMOKE_RESULT:')) {
      try {
        parsed.smokeResult = JSON.parse(line.slice('SMOKE_RESULT:'.length));
      } catch (error) {
        parsed.evalErrors.push('SMOKE_RESULT JSON 解析失败：' + error.message);
      }
    } else if (line.startsWith('SMOKE_RENDERER:')) {
      parsed.rendererKeys = line.slice('SMOKE_RENDERER:'.length).split(',').filter(Boolean).sort();
    } else if (line.startsWith('SMOKE_PDF:')) {
      parsed.pdfMarker = line.slice('SMOKE_PDF:'.length);
    } else if (line.startsWith('SMOKE_SHOT:')) {
      parsed.shotMarker = line.slice('SMOKE_SHOT:'.length);
    } else if (line.startsWith('SMOKE_EVAL_ERROR:')) {
      parsed.evalErrors.push(line.slice('SMOKE_EVAL_ERROR:'.length));
    } else if (line.startsWith('SMOKE_CLICK_ERROR:')) {
      parsed.evalErrors.push(line.slice('SMOKE_CLICK_ERROR:'.length));
    } else if (line.startsWith('SMOKE_LOAD_FAIL:')) {
      parsed.loadFailures.push(line.slice('SMOKE_LOAD_FAIL:'.length));
    } else if (line.startsWith('SMOKE_PDF_ERROR:')) {
      parsed.evalErrors.push(line.slice('SMOKE_PDF_ERROR:'.length));
    } else if (line.startsWith('[renderer:error]')) {
      parsed.rendererErrors.push(line);
    } else if (line.startsWith('[renderer:warning]')) {
      parsed.rendererWarnings.push(line);
    }
  }
  return parsed;
}

function summarizeSmoke(smoke) {
  if (!smoke) return null;
  return {
    title: smoke.title,
    hasDesktop: smoke.hasDesktop,
    errors: smoke.errors,
    hasLoginForm: smoke.hasLoginForm,
    recentShell: smoke.recentShell,
    appInert: smoke.appInert,
    openDialogs: smoke.openDialogs,
    toastText: smoke.toastText,
  };
}

async function runElectronScenario(scenario, options) {
  const runDir = path.join(RUNS_DIR, scenario.id);
  const dataDir = path.join(runDir, 'userdata');
  const artifactsDir = path.join(runDir, 'artifacts');
  resetDir(artifactsDir);
  resetDir(dataDir);

  if (scenario.seedAccount !== false) writeAccountFixture(dataDir);
  if (typeof scenario.seed === 'function') await scenario.seed({ dataDir, artifactsDir, root: ROOT });

  const context = {
    id: scenario.id,
    root: ROOT,
    dataDir,
    artifactsDir,
    shotPath: path.join(artifactsDir, 'screenshot.png'),
    pdfPath: path.join(artifactsDir, 'smoke.pdf'),
    account: { phone: ACCOUNT_PHONE, password: ACCOUNT_PASSWORD },
  };
  context.pathTokens = {
    '<DATA>': dataDir,
    '<ARTIFACTS>': artifactsDir,
  };

  const evalScript = typeof scenario.eval === 'function' ? scenario.eval(context) : scenario.eval;
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith('ALU_SMOKE')) delete env[key];
  }
  Object.assign(env, {
    ALU_USER_DATA: dataDir,
    ALU_SMOKE: '1',
    ALU_SMOKE_WAIT_MS: String(scenario.waitMs ?? 600),
  });
  if (evalScript) env.ALU_SMOKE_EVAL = evalScript;
  if (scenario.screenshot) {
    env.ALU_SMOKE_SHOT = context.shotPath;
    env.ALU_SMOKE_SHOW = '1';
  }
  if (scenario.pdf) env.ALU_SMOKE_PDF = context.pdfPath;
  if (scenario.renderer) env.ALU_SMOKE_RENDERER = '1';
  if (typeof scenario.env === 'function') {
    for (const [key, value] of Object.entries(scenario.env(context) || {})) {
      if (value === undefined || value === null) delete env[key];
      else env[key] = String(value);
    }
  }

  const started = Date.now();
  const packagedDir = path.join(ROOT, 'dist', 'win-unpacked');
  let command = ELECTRON_BIN;
  let commandArgs = ['.'];
  try {
    const exe = fs
      .readdirSync(packagedDir)
      .find((name) => name.endsWith('.exe') && !name.includes('uninstall'));
    if (exe) {
      command = path.join(packagedDir, exe);
      commandArgs = [];
    }
  } catch {
    /* 未打包时退回 Electron 开发二进制 */
  }
  const result = spawnSync(command, commandArgs, {
    cwd: ROOT,
    env,
    encoding: 'utf8',
    timeout: scenario.timeoutMs ?? 60000,
    maxBuffer: 64 * 1024 * 1024,
    windowsHide: true,
  });
  const elapsedMs = Date.now() - started;
  const stdout = result.stdout || '';
  const stderr = result.stderr || '';
  const parsed = parseSmokeLines(stdout);

  const output = {
    id: scenario.id,
    title: scenario.title,
    kind: 'electron',
    exitCode: result.status,
    signal: result.signal || null,
    timedOut: !!(result.error && result.error.code === 'ETIMEDOUT'),
    eval: normalizeValue(parsed.evalResult, context),
    smoke: normalizeValue(summarizeSmoke(parsed.smokeResult), context),
    markers: {
      evalErrors: parsed.evalErrors.map((v) => normalizeValue(v, context)),
      loadFailures: parsed.loadFailures.map((v) => normalizeValue(v, context)),
      rendererErrors: parsed.rendererErrors.map((v) => normalizeValue(v, context)),
      rendererWarningCount: parsed.rendererWarnings.length,
    },
  };
  if (scenario.renderer) output.rendererKeys = parsed.rendererKeys;
  if (scenario.pdf) {
    const exists = fs.existsSync(context.pdfPath);
    const bytes = exists ? fs.readFileSync(context.pdfPath) : Buffer.alloc(0);
    output.pdf = {
      exists,
      prefix: bytes.subarray(0, 5).toString('latin1'),
      sizeOk: bytes.length > 1000,
      marker: parsed.pdfMarker ? 'present' : 'missing',
    };
  }
  if (typeof scenario.after === 'function') {
    const extra = await scenario.after({
      ...context,
      output,
      parsed,
      stdout,
      stderr,
      result,
    });
    if (extra !== undefined) output.after = normalizeValue(extra, context);
  }

  // stderr 可能是 Chromium GPU/驱动噪声（非确定性），只用于失败诊断，不进入黄金结果比较。
  const diagnostics = {
    stderrTail: normalizeString(stderr.trim().split(/\r?\n/).slice(-4).join('\n'), context),
  };
  return {
    output,
    diagnostics,
    artifacts: {
      screenshot: scenario.screenshot && fs.existsSync(context.shotPath) ? context.shotPath : null,
      pdf: scenario.pdf && fs.existsSync(context.pdfPath) ? context.pdfPath : null,
      elapsedMs,
    },
  };
}

async function runNodeScenario(scenario) {
  const runDir = path.join(RUNS_DIR, scenario.id);
  const dataDir = path.join(runDir, 'userdata');
  const artifactsDir = path.join(runDir, 'artifacts');
  resetDir(artifactsDir);
  resetDir(dataDir);
  const context = {
    id: scenario.id,
    root: ROOT,
    dataDir,
    artifactsDir,
    pathTokens: { '<DATA>': dataDir, '<ARTIFACTS>': artifactsDir },
  };
  const result = await scenario.run(context);
  return {
    output: {
      id: scenario.id,
      title: scenario.title,
      kind: 'node',
      node: normalizeValue(result, context),
    },
    artifacts: { screenshot: null, pdf: null, elapsedMs: 0 },
  };
}

function collectDiffs(expected, actual, pointer = '', diffs = []) {
  if (diffs.length >= 25) return diffs;
  const bothObjects =
    expected && actual && typeof expected === 'object' && typeof actual === 'object' && !Array.isArray(expected) && !Array.isArray(actual);
  if (bothObjects) {
    const keys = [...new Set([...Object.keys(expected), ...Object.keys(actual)])].sort();
    for (const key of keys) {
      if (!(key in expected)) {
        diffs.push({ pointer: `${pointer}/${key}`, expected: '<missing>', actual: actual[key] });
      } else if (!(key in actual)) {
        diffs.push({ pointer: `${pointer}/${key}`, expected: expected[key], actual: '<missing>' });
      } else {
        collectDiffs(expected[key], actual[key], `${pointer}/${key}`, diffs);
      }
    }
    return diffs;
  }
  if (Array.isArray(expected) && Array.isArray(actual)) {
    if (expected.length !== actual.length) {
      diffs.push({ pointer: `${pointer}.length`, expected: expected.length, actual: actual.length });
    }
    const len = Math.min(expected.length, actual.length);
    for (let i = 0; i < len; i += 1) collectDiffs(expected[i], actual[i], `${pointer}[${i}]`, diffs);
    return diffs;
  }
  if (!Object.is(expected, actual)) {
    diffs.push({ pointer: pointer || '/', expected, actual });
  }
  return diffs;
}

function formatValue(value) {
  const text = util.inspect(value, { depth: 4, breakLength: 120, compact: true });
  return text.length > 260 ? text.slice(0, 257) + '...' : text;
}

function compareScreenshots(goldenPath, actualPath, threshold) {
  const script = path.join(BASELINE_DIR, 'compare-screenshots.py');
  const child = spawnSync('python', ['-X', 'utf8', script, goldenPath, actualPath, '--threshold', String(threshold)], {
    encoding: 'utf8',
    windowsHide: true,
  });
  if (child.error) return { ok: false, message: '无法启动 Python 截图对比：' + child.error.message };
  const line = String(child.stdout || '')
    .split(/\r?\n/)
    .find((item) => item.startsWith('SCREENSHOT_COMPARE:'));
  if (!line) return { ok: false, message: '截图对比脚本未输出结果：' + (child.stderr || child.stdout || '').slice(-300) };
  try {
    const data = JSON.parse(line.slice('SCREENSHOT_COMPARE:'.length));
    return { ok: child.status === 0, data, message: line };
  } catch (error) {
    return { ok: false, message: '截图对比结果解析失败：' + error.message };
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const scenarios = loadScenarios();
  if (options.list) {
    for (const scenario of scenarios) console.log(`${scenario.id}\t${scenario.title || ''}`);
    return;
  }
  const selected = options.only ? scenarios.filter((s) => options.only.includes(s.id)) : scenarios;
  if (!selected.length) {
    console.error('没有匹配的场景。可用场景：' + scenarios.map((s) => s.id).join(', '));
    process.exitCode = 1;
    return;
  }

  fs.mkdirSync(GOLDEN_DIR, { recursive: true });
  fs.mkdirSync(GOLDEN_SCREENSHOT_DIR, { recursive: true });
  fs.mkdirSync(RUNS_DIR, { recursive: true });

  let failed = 0;
  const results = [];
  for (const scenario of selected) {
    process.stdout.write(`[baseline] ${scenario.id} ... `);
    let outcome;
    try {
      outcome = scenario.kind === 'node' ? await runNodeScenario(scenario) : await runElectronScenario(scenario, options);
    } catch (error) {
      console.log('ERROR');
      console.error(error && error.stack ? error.stack : error);
      failed += 1;
      results.push({ id: scenario.id, ok: false });
      continue;
    }
    const { output, artifacts, diagnostics } = outcome;
    const goldenFile = path.join(GOLDEN_DIR, `${scenario.id}.json`);
    const goldenShot = path.join(GOLDEN_SCREENSHOT_DIR, `${scenario.id}.png`);

    const markerErrors =
      (output.markers && output.markers.evalErrors.length) ||
      (output.markers && output.markers.loadFailures.length) ||
      (output.kind === 'electron' && output.exitCode !== 0) ||
      output.timedOut;
    const hardError = markerErrors || (output.markers && output.markers.rendererErrors.length > 0);

    if (options.record) {
      fs.writeFileSync(goldenFile, JSON.stringify(output, null, 2) + '\n', 'utf8');
      if (artifacts.screenshot) fs.copyFileSync(artifacts.screenshot, goldenShot);
      console.log(hardError ? `RECORDED (有错误标记，请检查)` : 'RECORDED');
      if (hardError) {
        failed += 1;
        printIssues(output, diagnostics);
      }
      results.push({ id: scenario.id, ok: !hardError });
      continue;
    }

    if (!fs.existsSync(goldenFile)) {
      console.log('FAIL (缺少黄金文件)');
      failed += 1;
      results.push({ id: scenario.id, ok: false });
      continue;
    }
    const expected = JSON.parse(fs.readFileSync(goldenFile, 'utf8'));
    const diffs = collectDiffs(expected, output);
    let ok = diffs.length === 0 && !hardError;
    let screenshotInfo = null;
    if (ok && options.screenshots && scenario.screenshot) {
      if (!fs.existsSync(goldenShot) || !artifacts.screenshot) {
        screenshotInfo = { ok: false, message: '缺少截图基线或本次截图' };
        ok = false;
      } else {
        screenshotInfo = compareScreenshots(goldenShot, artifacts.screenshot, scenario.screenshotThreshold ?? 0.01);
        if (!screenshotInfo.ok) ok = false;
      }
    }
    if (ok) {
      console.log('PASS' + (screenshotInfo && screenshotInfo.data ? ` (截图差异 ${(screenshotInfo.data.diffRatio * 100).toFixed(3)}%)` : ''));
    } else {
      console.log('FAIL');
      failed += 1;
      if (hardError) printIssues(output, diagnostics);
      if (diffs.length) {
        console.log(`  差异 ${diffs.length} 处：`);
        for (const diff of diffs.slice(0, 12)) {
          console.log(`  - ${diff.pointer}`);
          console.log(`      期望: ${formatValue(diff.expected)}`);
          console.log(`      实际: ${formatValue(diff.actual)}`);
        }
      }
      if (screenshotInfo && !screenshotInfo.ok) console.log('  截图: ' + screenshotInfo.message);
    }
    results.push({ id: scenario.id, ok, screenshot: screenshotInfo && screenshotInfo.data });
  }

  console.log('\n========== 基线回归汇总 ==========');
  for (const item of results) {
    console.log(`${item.ok ? 'PASS' : 'FAIL'}  ${item.id}${item.screenshot ? `  (像素差异 ${(item.screenshot.diffRatio * 100).toFixed(3)}%)` : ''}`);
  }
  console.log(`共 ${results.length} 项，通过 ${results.length - failed}，失败 ${failed}`);
  if (failed) process.exitCode = 1;
}

function printIssues(output, diagnostics) {
  if (!output.markers) return;
  if (output.timedOut) console.log('  问题: 超时');
  if (output.exitCode && output.exitCode !== 0) console.log(`  问题: 退出码 ${output.exitCode}`);
  for (const item of output.markers.evalErrors || []) console.log('  问题(eval): ' + item);
  for (const item of output.markers.loadFailures || []) console.log('  问题(load): ' + item);
  for (const item of output.markers.rendererErrors || []) console.log('  问题(renderer): ' + item);
  if (diagnostics && diagnostics.stderrTail) {
    console.log('  stderr: ' + diagnostics.stderrTail.split('\n').slice(-2).join(' | '));
  }
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
