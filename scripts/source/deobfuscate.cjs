#!/usr/bin/env node
'use strict';

/**
 * Phase 1 机械反混淆工具（保真、可重复）。
 *
 * 做三件事（不改变控制流与业务逻辑）：
 *   1. 作用域安全地重命名所有压缩标识符（_0x… 与 1~2 字符短名）为可读占位名；
 *   2. 归一化字面量：!0x0 / !0x1 → true / false，十六进制数字 → 十进制，转义字符串 → 正常文本；
 *   3. 把 obj["prop"] 归一化为 obj.prop（仅合法标识符属性名）。
 *
 * 用法：
 *   node scripts/source/deobfuscate.cjs [--out=src] [--only=name,name] [--no-prettier]
 *
 * 语义命名表（可选）：scripts/source/names/<module>.json
 *   { "旧标识符": "新标识符" }  —— 可按模块逐步补充语义名称。
 */

const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const ROOT = path.resolve(__dirname, '..', '..');
const SOURCE_ROOT = path.join(ROOT, 'dist');
const PLUGIN_ROOT = path.join(ROOT, 'plugins');

const RESERVED_WORDS = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do', 'else',
  'export', 'extends', 'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof', 'new', 'return',
  'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield', 'let',
  'static', 'enum', 'await', 'implements', 'package', 'protected', 'interface', 'private', 'public',
  'null', 'true', 'false', 'arguments', 'eval',
]);

const PARSER_PLUGINS = [
  'importMeta',
  'topLevelAwait',
  'classProperties',
  'classPrivateProperties',
  'classPrivateMethods',
  'optionalChaining',
  'nullishCoalescingOperator',
  'numericSeparator',
  'dynamicImport',
];

function isMinifiedName(name) {
  if (name === 'avatarText' || name === 'sheet') return false;
  if (/^_0x[0-9a-f]+$/i.test(name)) return true;
  return name.length <= 2;
}

function sanitizeIdentifier(value) {
  let name = String(value || '')
    .replace(/[^A-Za-z0-9_$]/g, '_')
    .replace(/^[^A-Za-z_$]/, '_$&');
  if (!name) name = 'name';
  if (RESERVED_WORDS.has(name)) name = name + '_';
  return name;
}

function sanitizeExportAlias(alias) {
  const value = String(alias || '');
  if (value && !isMinifiedName(value) && !RESERVED_WORDS.has(value) && /^[A-Za-z_$][\w$]*$/.test(value)) {
    return value;
  }
  return 'export_' + sanitizeIdentifier(value || 'value');
}

function importBaseName(specPath) {
  const decl = specPath.parentPath;
  const source = decl && decl.node && decl.node.source ? String(decl.node.source.value) : '';
  const fileBase = path.basename(source, '.js');
  let prefix;
  if (source === 'three') prefix = 'three';
  else if (source.startsWith('three/')) prefix = 'three';
  else if (/^chunk-[A-Z0-9]+$/i.test(fileBase)) prefix = 'chunk_' + fileBase.replace(/^chunk-/i, '').toLowerCase();
  else if (source.startsWith('.')) prefix = 'mod_' + sanitizeIdentifier(fileBase.toLowerCase());
  else prefix = sanitizeIdentifier(source.replace(/[^A-Za-z0-9_$]/g, '_'));

  if (specPath.isImportNamespaceSpecifier()) {
    if (source === 'three') return 'THREE';
    return prefix + '_ns';
  }
  if (specPath.isImportDefaultSpecifier()) return prefix + '_default';
  if (specPath.isImportSpecifier()) {
    const imported = specPath.node.imported;
    const importedName = imported && imported.name ? imported.name : imported && imported.value;
    const suffix = sanitizeIdentifier(importedName || 'imported');
    if (source === 'three') return 'three_' + suffix;
    return prefix + '_' + suffix;
  }
  return prefix + '_import';
}

function collectExportAliases(ast) {
  const map = new Map();
  for (const stmt of ast.program.body) {
    if (stmt.type !== 'ExportNamedDeclaration' || !stmt.specifiers) continue;
    for (const spec of stmt.specifiers) {
      if (spec.type !== 'ExportSpecifier') continue;
      const local = spec.local && (spec.local.name || spec.local.value);
      const exported = spec.exported && (spec.exported.name || spec.exported.value);
      if (!local || !exported) continue;
      if (!map.has(local)) map.set(local, exported);
    }
  }
  return map;
}

function collectPropertyExclusions(path) {
  const parent = path.parentPath;
  if (!parent) return false;
  const node = path.node;
  if (parent.isMemberExpression() || parent.isOptionalMemberExpression()) {
    return parent.node.property === node && !parent.node.computed;
  }
  if (parent.isObjectProperty() || parent.isObjectMethod() || parent.isClassMethod() || parent.isClassProperty()) {
    return parent.node.key === node && !parent.node.computed;
  }
  if (parent.isExportSpecifier()) {
    return parent.node.exported === node;
  }
  if (parent.isImportSpecifier()) {
    return parent.node.imported === node;
  }
  return false;
}

function transformLiterals(ast) {
  traverse(ast, {
    UnaryExpression(path) {
      const { operator, argument } = path.node;
      if (operator === '!' && t.isNumericLiteral(argument) && (argument.value === 0 || argument.value === 1)) {
        path.replaceWith(t.booleanLiteral(argument.value === 0));
      }
    },
    NumericLiteral(path) {
      if (path.node.extra) delete path.node.extra;
    },
    StringLiteral(path) {
      if (path.node.extra) delete path.node.extra;
    },
    MemberExpression(path) {
      if (!path.node.computed) return;
      const prop = path.node.property;
      if (!t.isStringLiteral(prop)) return;
      const value = prop.value;
      if (!/^[A-Za-z_$][\w$]*$/.test(value)) return;
      path.node.property = t.identifier(value);
      path.node.computed = false;
    },
    OptionalMemberExpression(path) {
      if (!path.node.computed) return;
      const prop = path.node.property;
      if (!t.isStringLiteral(prop)) return;
      const value = prop.value;
      if (!/^[A-Za-z_$][\w$]*$/.test(value)) return;
      path.node.property = t.identifier(value);
      path.node.computed = false;
    },
  });
}

function renameBindings(ast, semanticNames) {
  const scopes = [];
  const seenScopes = new Set();
  const exportedAliases = collectExportAliases(ast);
  const reserved = new Set(RESERVED_WORDS);
  const referencedGlobalNames = new Set();

  traverse(ast, {
    Scopable(scopePath) {
      if (scopePath.scope && !seenScopes.has(scopePath.scope)) {
        seenScopes.add(scopePath.scope);
        scopes.push(scopePath.scope);
      }
    },
    ReferencedIdentifier(idPath) {
      const name = idPath.node.name;
      if (collectPropertyExclusions(idPath)) return;
      if (!idPath.scope.getBinding(name)) referencedGlobalNames.add(name);
    },
  });

  // 全文件已存在的标识符（属性名等也算）避免新名字冲突
  const existingNames = new Set();
  traverse(ast, {
    Identifier(idPath) {
      const name = idPath.node.name;
      if (!isMinifiedName(name)) existingNames.add(name);
    },
  });
  for (const name of referencedGlobalNames) reserved.add(name);
  for (const name of existingNames) reserved.add(name);

  const tasks = [];
  const counters = new Map();
  const usedNewNames = new Set();

  function allocate(base, numbered) {
    let stem = sanitizeIdentifier(base);
    const nextNumber = () => {
      const n = (counters.get(stem) || 0) + 1;
      counters.set(stem, n);
      return n;
    };
    if (numbered) {
      while (true) {
        const candidate = `${stem}${nextNumber()}`;
        if (!reserved.has(candidate) && !usedNewNames.has(candidate)) {
          usedNewNames.add(candidate);
          return candidate;
        }
      }
    }
    if (!reserved.has(stem) && !usedNewNames.has(stem)) {
      usedNewNames.add(stem);
      return stem;
    }
    let index = 2;
    while (true) {
      const candidate = `${stem}_${index}`;
      index += 1;
      if (!reserved.has(candidate) && !usedNewNames.has(candidate)) {
        usedNewNames.add(candidate);
        return candidate;
      }
    }
  }

  for (const scope of scopes) {
    for (const [oldName, binding] of Object.entries(scope.bindings)) {
      if (!isMinifiedName(oldName)) continue;
      const bindingPath = binding.path;
      const start = binding.identifier && typeof binding.identifier.start === 'number' ? binding.identifier.start : 0;
      let preferred = semanticNames && semanticNames[oldName];
      let newName = null;
      if (preferred && /^[A-Za-z_$][\w$]*$/.test(preferred) && !RESERVED_WORDS.has(preferred)) {
        newName = allocate(preferred, false);
      } else if (binding.kind === 'module') {
        newName = allocate(importBaseName(bindingPath), false);
      } else if (exportedAliases.has(oldName)) {
        newName = allocate(sanitizeExportAlias(exportedAliases.get(oldName)), false);
      } else if (bindingPath.isFunctionDeclaration()) {
        newName = allocate('fn', true);
      } else if (bindingPath.isClassDeclaration()) {
        newName = allocate('Class', true);
      } else if (binding.kind === 'param') {
        const parentNode = bindingPath.parentPath && bindingPath.parentPath.node;
        if (parentNode && parentNode.type === 'CatchClause') newName = allocate('error', true);
        else newName = allocate('arg', true);
      } else {
        const parentPath = bindingPath.parentPath;
        const initNode =
          bindingPath.isVariableDeclarator() ? bindingPath.node.init : parentPath && parentPath.isVariableDeclarator() ? parentPath.node.init : null;
        const isProgramScope = scope.path && scope.path.isProgram();
        if (initNode && (initNode.type === 'FunctionExpression' || initNode.type === 'ArrowFunctionExpression')) {
          newName = allocate('fn', true);
        } else if (initNode && initNode.type === 'ClassExpression') {
          newName = allocate('Class', true);
        } else if (isProgramScope) {
          newName = allocate('value', true);
        } else {
          newName = allocate('local', true);
        }
      }
      tasks.push({ scope, oldName, newName, start });
    }
  }

  tasks.sort((a, b) => a.start - b.start);
  const renamed = [];
  for (const task of tasks) {
    try {
      task.scope.rename(task.oldName, task.newName);
      renamed.push(task.oldName + '→' + task.newName);
    } catch (error) {
      console.error(`重命名失败 ${task.oldName} → ${task.newName}: ${error.message}`);
      throw error;
    }
  }
  return renamed;
}

async function formatCode(code, usePrettier) {
  if (!usePrettier) return code;
  try {
    const prettier = require('prettier');
    return await prettier.format(code, { parser: 'babel', filepath: 'source.js' });
  } catch (error) {
    console.error('Prettier 格式化失败，保留 Babel 输出：' + error.message);
    return code;
  }
}

async function deobfuscateCode(code, { fileLabel, semanticNames, usePrettier }) {
  const ast = parser.parse(code, { sourceType: 'module', plugins: PARSER_PLUGINS, attachComment: true });
  transformLiterals(ast);
  const renamed = renameBindings(ast, semanticNames || {});
  let output = generate(
    ast,
    {
      comments: true,
      jsescOption: { minimal: true },
    },
    code,
  ).code;
  output = await formatCode(output, usePrettier);
  if (!output.endsWith('\n')) output += '\n';
  return { code: output, renamedCount: renamed.length };
}

function collectFiles(outRoot, only) {
  const jobs = [];
  const out = path.resolve(ROOT, outRoot);
  const add = (src, dst, rewritePluginImports) => jobs.push({ src, dst, rewritePluginImports });
  const filter = (label) => !only || only.some((item) => label.includes(item));

  if (fs.existsSync(path.join(SOURCE_ROOT, 'main.js')) && filter('main')) {
    add(path.join(SOURCE_ROOT, 'main.js'), path.join(out, 'main.js'), false);
  }
  const chunksDir = path.join(SOURCE_ROOT, 'chunks');
  if (fs.existsSync(chunksDir)) {
    for (const name of fs.readdirSync(chunksDir).sort()) {
      if (!name.endsWith('.js')) continue;
      if (!filter('chunk-' + name) && !only) continue;
      if (only && !only.some((item) => item === 'chunks' || name.includes(item))) continue;
      add(path.join(chunksDir, name), path.join(out, 'chunks', name), false);
    }
  }
  if (fs.existsSync(PLUGIN_ROOT)) {
    for (const id of fs.readdirSync(PLUGIN_ROOT).sort()) {
      const srcDir = path.join(PLUGIN_ROOT, id);
      if (!fs.statSync(srcDir).isDirectory()) continue;
      if (only && !only.some((item) => item === 'plugins' || item === id || item.includes(id))) continue;
      const entry = path.join(srcDir, 'index.js');
      if (fs.existsSync(entry)) add(entry, path.join(out, 'plugins', id, 'index.js'), true);
      const manifest = path.join(srcDir, 'plugin.json');
      if (fs.existsSync(manifest)) jobs.push({ copy: true, src: manifest, dst: path.join(out, 'plugins', id, 'plugin.json') });
    }
  }
  return { jobs, out };
}

async function main() {
  const argv = process.argv.slice(2);
  const getArg = (prefix, fallback) => {
    const item = argv.find((a) => a.startsWith(prefix + '='));
    return item ? item.slice(prefix.length + 1) : fallback;
  };
  const outRoot = getArg('--out', 'src');
  const onlyArg = getArg('--only', '');
  const only = onlyArg ? onlyArg.split(',').map((s) => s.trim()).filter(Boolean) : null;
  const usePrettier = !argv.includes('--no-prettier');

  const { jobs, out } = collectFiles(outRoot, only);
  const namesDir = path.join(__dirname, 'names');
  let totalRenamed = 0;
  for (const job of jobs) {
    if (job.copy) {
      fs.mkdirSync(path.dirname(job.dst), { recursive: true });
      fs.copyFileSync(job.src, job.dst);
      continue;
    }
    fs.mkdirSync(path.dirname(job.dst), { recursive: true });
    let code = fs.readFileSync(job.src, 'utf8');
    if (job.rewritePluginImports) {
      code = code.replace(/(["'])\.\.\/\.\.\/dist\/chunks\//g, '$1../../chunks/');
    }
    const rel = path.relative(ROOT, job.src).replace(/\\/g, '/');
    let semanticNames = {};
    const namesFile = path.join(namesDir, path.basename(job.src).replace(/\.js$/, '.json'));
    if (fs.existsSync(namesFile)) {
      semanticNames = JSON.parse(fs.readFileSync(namesFile, 'utf8'));
    }
    const started = Date.now();
    const { code: output, renamedCount } = await deobfuscateCode(code, {
      fileLabel: rel,
      semanticNames,
      usePrettier,
    });
    fs.writeFileSync(job.dst, output, 'utf8');
    totalRenamed += renamedCount;
    console.log(
      `[deobfuscate] ${rel} → ${path.relative(ROOT, job.dst)}  renamed=${renamedCount}  ${((Date.now() - started) / 1000).toFixed(1)}s`,
    );
  }
  console.log(`完成：${jobs.length} 个文件，共重命名 ${totalRenamed} 个标识符，输出目录 ${path.relative(ROOT, out)}`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error && error.stack ? error.stack : error);
    process.exitCode = 1;
  });
}

module.exports = { deobfuscateCode };
