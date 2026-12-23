#!/usr/bin/env node
/**
 * 还原工具：解密原 Electron 安装包中 app/dist 与 app/plugins 下的 *.enc 资源。
 *
 * 原应用加密格式（由主进程 AES-256-GCM 解密）：
 *   - 密钥：32 字节 AES-256（见下方 KEY，运行时由 desktop/main.jsc 传给 crypto.createDecipheriv）
 *   - 布局：12 字节 IV | 16 字节 GCM Tag | 密文
 *   - AAD ：去掉 .enc 后缀后的相对路径，例如 "dist/main.js"、"plugins/frame/index.js"
 *
 * 用法：
 *   node scripts/decrypt-enc.cjs <源 app 目录，例如 ...\resources\app\app> [输出目录]
 *   默认输出到当前工程的 dist/ 与 plugins/（会覆盖同名文件）。
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const KEY = Buffer.from(
  'ae48f5e929fda316366d15f214b13934f498440b9524d54fb01a84065f551be3',
  'hex',
);

const srcRoot = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'resources', 'app', 'app'));
const outRoot = path.resolve(process.argv[3] || path.join(__dirname, '..'));

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (full.endsWith('.enc')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(srcRoot)) {
  console.error('源目录不存在：' + srcRoot);
  process.exit(1);
}

let ok = 0;
let fail = 0;
for (const file of walk(srcRoot)) {
  const rel = path.relative(srcRoot, file).split(path.sep).join('/');
  const aad = rel.replace(/\.enc$/, '');
  const buf = fs.readFileSync(file);
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const ciphertext = buf.subarray(28);
  try {
    const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, iv);
    decipher.setAAD(Buffer.from(aad, 'utf8'));
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    const dst = path.join(outRoot, aad);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.writeFileSync(dst, plain);
    ok++;
    console.log('OK  ', aad, plain.length);
  } catch (error) {
    fail++;
    console.error('FAIL', aad, error.message);
  }
}
console.log(`完成：成功 ${ok}，失败 ${fail}`);
process.exit(fail ? 1 : 0);
