'use strict';

// YJL 工程容器解析：YUJING\r\n + 版本 + 原始 JSON 长度 + 12B IV [+ PNG 长度 + PNG] + AES-256-GCM(deflateRaw(JSON))
// 密钥与前端的 chunk-6GI5INC4.js 保持一致，仅用于读取预览图/校验文件。

const crypto = require('node:crypto');
const zlib = require('node:zlib');

const MAGIC = Buffer.from('YUJING\r\n', 'latin1');
const KEY = crypto.createHash('sha256').update('Yujing workbench project container v1').digest();

function toBuffer(data) {
  if (Buffer.isBuffer(data)) return data;
  if (data instanceof Uint8Array) return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  if (data instanceof ArrayBuffer) return Buffer.from(data);
  return Buffer.from(data);
}

/**
 * 从 YJL 字节中取出内嵌的 PNG 预览图；没有预览或格式不符时返回 null。
 * @param {Uint8Array|Buffer} data
 * @returns {Buffer|null}
 */
function extractPreviewPng(data) {
  try {
    const buf = toBuffer(data);
    if (buf.length < 29) return null;
    if (!buf.subarray(0, 8).equals(MAGIC)) return null;
    const version = buf[8];
    if (version !== 2) return null;
    const pngLen = buf.readUInt32LE(25);
    if (!pngLen || pngLen > 1024 * 1024) return null;
    const start = 29;
    const end = start + pngLen;
    if (end > buf.length) return null;
    const png = buf.subarray(start, end);
    if (png[0] !== 0x89 || png.toString('latin1', 1, 4) !== 'PNG') return null;
    return Buffer.from(png);
  } catch {
    return null;
  }
}

/**
 * 解出 YJL 内的工程 JSON（用于读取名称、实体数等元信息）。
 * @param {Uint8Array|Buffer} data
 * @returns {object|null}
 */
function decodeProjectJson(data) {
  try {
    const buf = toBuffer(data);
    if (buf.length < 0x29 || !buf.subarray(0, 8).equals(MAGIC)) return null;
    const version = buf[8];
    if (version !== 1 && version !== 2) return null;
    const rawLen = buf.readUInt32LE(9);
    if (!rawLen || rawLen > 150 * 1024 * 1024) return null;
    let offset = 0x19;
    if (version === 2) {
      const pngLen = buf.readUInt32LE(0x19);
      offset = 0x1d + pngLen;
      if (offset + 16 > buf.length) return null;
    }
    const iv = buf.subarray(0xd, 0x19);
    const tag = buf.subarray(buf.length - 16);
    const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, iv);
    decipher.setAAD(buf.subarray(0, offset));
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([decipher.update(buf.subarray(offset, buf.length - 16)), decipher.final()]);
    const json = zlib.inflateRawSync(plain).toString('utf8');
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function normalizeBytes(data) {
  if (data == null) return null;
  if (Buffer.isBuffer(data)) return data;
  if (data instanceof Uint8Array) return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  if (data instanceof ArrayBuffer) return Buffer.from(data);
  if (Array.isArray(data)) return Buffer.from(data);
  if (typeof data === 'string') return Buffer.from(data, 'utf8');
  return null;
}

module.exports = { extractPreviewPng, decodeProjectJson, normalizeBytes, toBuffer };
