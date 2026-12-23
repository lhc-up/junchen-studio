#!/usr/bin/env node
'use strict';

/**
 * Phase 1 M1.2：把 src/chunks 重命名为语义模块文件名（src/modules/*.js），
 * 同步更新 main / modules / plugins 的 import 路径与导入别名：
 *   `chunk_xpcrw4qi_a` → `textGeometry_a`；
 *   `import { a as x } from "./chunks/chunk-XPCRW4QI.js"` → `from "./modules/text-geometry.js"`。
 *
 * 只做机械等价重写，不改逻辑；产物由 `npm run build` + `npm run baseline:ui` 验证。
 */

const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;

const ROOT = path.resolve(__dirname, '..', '..');

const MODULE_MAP = {
  'basic-frame-HIWQUDUY': 'basic-frame',
  'board-machining-dialog-56HNQGZB': 'board-machining-dialog',
  'chunk-225QGUR3': 'report-access',
  'chunk-2KLQTHXI': 'display-settings',
  'chunk-3EUUAQNR': 'profile-machining-mesh',
  'chunk-44RV3UFN': 'connection-machining',
  'chunk-4A5JX5GB': 'profile-placement',
  'chunk-4NPYJAPW': 'machining-features',
  'chunk-54Q5WQFL': 'tool-parameters',
  'chunk-6GI5INC4': 'project-container',
  'chunk-7IOVTHGN': 'panel-geometry',
  'chunk-EFCIVH6J': 'number-validation',
  'chunk-EI7TSDDX': 'report-styles',
  'chunk-EJPWHQKI': 'geometry-bake',
  'chunk-ENMU4R2S': 'profile-clearance',
  'chunk-FDZ32DBG': 'model-transforms',
  'chunk-FZIL7PJW': 'project-preview',
  'chunk-G25HY3V5': 'dimension-anchors',
  'chunk-G27R63UJ': 'profile-catalog',
  'chunk-GISH4TRA': 'material-catalog',
  'chunk-HCN3LVRU': 'product-instance',
  'chunk-HSJ6MCDX': 'polygon-extrusion',
  'chunk-IKMDM3HU': 'internal-export-helper',
  'chunk-KMEMMADF': 'material-assets',
  'chunk-MDXOG4FA': 'hardware-geometry',
  'chunk-R4YZWOVQ': 'light-channel-specs',
  'chunk-R74JQXAC': 'machining-accessories',
  'chunk-RLXRQZUU': 'mesh-slicing',
  'chunk-SKAYZLZD': 'machining-plan',
  'chunk-T6ASGOGU': 'hardware-catalog',
  'chunk-T7GLXWM6': 'dialog-utils',
  'chunk-TTIPQKQA': 'dimension-geometry',
  'chunk-U5YWWNPE': 'product-templates',
  'chunk-UF3HUQNU': 'profile-placement-solver',
  'chunk-WOMNMX6Q': 'geometry-core',
  'chunk-X7UXPP6E': 'contour-geometry',
  'chunk-XD3D26FG': 'drawer-dialog-core',
  'chunk-XMH4N5LU': 'app-logger',
  'chunk-XPCRW4QI': 'text-geometry',
  'chunk-XYOAIZ5Y': 'clone-utils',
  'chunk-YKXVRXEW': 'profile-section',
  'chunk-ZHDFT73S': 'project-identity',
  'connection-drawings-KKB6KZFJ': 'connection-drawings',
  'connection-install-dialog-YWFNKQWP': 'connection-install-dialog',
  'drawer-dialog-TVYLY7AB': 'drawer-dialog',
  'export-cad-EXQKE4Y6': 'export-cad',
  'light-channel-dialog-RQPDHLTU': 'light-channel-dialog',
  'product-thumbnail-3OIFX3KQ': 'product-thumbnail',
  'text-dialog-Q43AHAAX': 'text-dialog',
  'wardrobe-dialog-PK2P36OS': 'wardrobe-dialog',
};

function camelCase(base) {
  return base.replace(/-([a-z0-9])/g, (_match, char) => char.toUpperCase());
}

function moduleBaseOfOldPath(absPath) {
  if (!absPath.startsWith(path.join(ROOT, 'src', 'chunks') + path.sep)) return null;
  if (!absPath.endsWith('.js')) return null;
  const oldBase = path.basename(absPath, '.js');
  return MODULE_MAP[oldBase] || null;
}

function parse(code) {
  return parser.parse(code, {
    sourceType: 'module',
    plugins: [
      'importMeta',
      'topLevelAwait',
      'classProperties',
      'classPrivateProperties',
      'classPrivateMethods',
      'optionalChaining',
      'nullishCoalescingOperator',
      'numericSeparator',
      'dynamicImport',
    ],
    attachComment: true,
  });
}

function aliasSuffix(localName) {
  const match = localName.match(/^chunk_[0-9a-z]+_(.+)$/i);
  return match ? match[1] : localName;
}

async function transformFile(job) {
  const code = fs.readFileSync(job.readPath, 'utf8');
  const ast = parse(code);
  const renames = [];

  const rewriteSourceLiteral = (sourceNode) => {
    const oldAbs = path.resolve(path.dirname(job.readPath), sourceNode.value);
    const newBase = moduleBaseOfOldPath(oldAbs);
    if (!newBase) return null;
    const newAbs = path.join(ROOT, 'src', 'modules', newBase + '.js');
    let newRel = path.relative(path.dirname(job.writePath), newAbs).split(path.sep).join('/');
    if (!newRel.startsWith('.')) newRel = './' + newRel;
    sourceNode.value = newRel;
    return newBase;
  };

  traverse(ast, {
    ImportDeclaration(declPath) {
      const newBase = rewriteSourceLiteral(declPath.node.source);
      if (!newBase) return;
      const prefix = camelCase(newBase);
      for (const spec of declPath.node.specifiers) {
        const local = spec.local && spec.local.name;
        if (!local) continue;
        const suffix = aliasSuffix(local);
        const next = `${prefix}_${suffix}`;
        if (next !== local) {
          renames.push({ oldName: local, newName: next, scope: declPath.scope });
        }
      }
    },
    CallExpression(callPath) {
      if (!callPath.node.callee || callPath.node.callee.type !== 'Import') return;
      const arg = callPath.node.arguments && callPath.node.arguments[0];
      if (arg && arg.type === 'StringLiteral') rewriteSourceLiteral(arg);
    },
  });

  const used = new Set();
  for (const item of renames) {
    let candidate = item.newName;
    let index = 2;
    while (used.has(candidate)) candidate = `${item.newName}_${index++}`;
    used.add(candidate);
    item.scope.rename(item.oldName, candidate);
  }

  let output = generate(ast, { comments: true, jsescOption: { minimal: true } }, code).code;
  try {
    const prettier = require('prettier');
    output = await prettier.format(output, { parser: 'babel', filepath: 'source.js' });
  } catch (error) {
    console.error('Prettier 格式化失败：' + error.message);
  }
  if (!output.endsWith('\n')) output += '\n';
  fs.mkdirSync(path.dirname(job.writePath), { recursive: true });
  fs.writeFileSync(job.writePath, output, 'utf8');
  return renames.length;
}

function collectJobs() {
  const jobs = [];
  const oldChunksDir = path.join(ROOT, 'src', 'chunks');
  const newModulesDir = path.join(ROOT, 'src', 'modules');
  if (!fs.existsSync(oldChunksDir)) throw new Error('找不到 src/chunks，M1.2 可能已执行过');
  for (const name of fs.readdirSync(oldChunksDir).sort()) {
    if (!name.endsWith('.js')) continue;
    const oldBase = name.slice(0, -3);
    const newBase = MODULE_MAP[oldBase];
    if (!newBase) throw new Error('模块映射缺失：' + oldBase);
    jobs.push({
      kind: 'module',
      readPath: path.join(oldChunksDir, name),
      writePath: path.join(newModulesDir, newBase + '.js'),
      oldPath: path.join(oldChunksDir, name),
    });
  }
  const mainPath = path.join(ROOT, 'src', 'main.js');
  jobs.push({ kind: 'main', readPath: mainPath, writePath: mainPath });
  const pluginsDir = path.join(ROOT, 'src', 'plugins');
  for (const id of fs.readdirSync(pluginsDir).sort()) {
    const entry = path.join(pluginsDir, id, 'index.js');
    if (fs.existsSync(entry)) jobs.push({ kind: 'plugin', readPath: entry, writePath: entry });
  }
  return jobs;
}

async function main() {
  const jobs = collectJobs();
  const oldChunkPaths = jobs.filter((job) => job.kind === 'module').map((job) => job.oldPath);
  let total = 0;
  for (const job of jobs) {
    const started = Date.now();
    const renamed = await transformFile(job);
    total += renamed;
    console.log(
      `[rename-modules] ${path.relative(ROOT, job.writePath)}  aliases=${renamed}  ${((Date.now() - started) / 1000).toFixed(1)}s`,
    );
  }
  for (const oldPath of oldChunkPaths) fs.unlinkSync(oldPath);
  try {
    fs.rmdirSync(path.join(ROOT, 'src', 'chunks'));
  } catch {
    /* 忽略非空（不应发生） */
  }
  console.log(`完成：${jobs.length} 个模块文件，重命名导入别名 ${total} 个，输出目录 src/modules`);
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
