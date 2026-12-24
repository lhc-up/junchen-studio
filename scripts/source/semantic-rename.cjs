#!/usr/bin/env node
'use strict';

/**
 * Step 2（美化）：按模块语义命名表重命名模块内部绑定/导出别名，并同步更新全仓 importer。
 *
 * 命名表位置：scripts/source/names/<module>.json
 * 格式：
 *   {
 *     "bindings": { "旧绑定名": "新语义名", ... },      // 模块内函数/变量/参数
 *     "exports":  { "a": "semanticExportName", ... }     // 导出别名旧→新（自动重命名本地绑定并更新 importer）
 *   }
 *
 * 只做语义等价重命名，不改任何逻辑；完成后必须跑 `npm run build && npm run baseline:ui`。
 */

const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(ROOT, 'src');
const MODULES = path.join(SRC, 'modules');
const NAMES_DIR = path.join(__dirname, 'names');
const NEWLINE = String.fromCharCode(10);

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

const RESERVED = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do', 'else',
  'export', 'extends', 'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof', 'new', 'return',
  'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield', 'let',
  'static', 'enum', 'await', 'implements', 'package', 'protected', 'interface', 'private', 'public',
  'null', 'true', 'false', 'arguments', 'eval', 'undefined', 'NaN', 'Infinity',
]);

function parse(code) {
  return parser.parse(code, { sourceType: 'module', plugins: PARSER_PLUGINS, attachComment: true });
}

function camelCase(base) {
  return base.replace(/-([a-z0-9])/g, (_m, c) => c.toUpperCase());
}

function collectBindings(ast) {
  const map = new Map();
  traverse(ast, {
    Scopable(scopePath) {
      const scope = scopePath.scope;
      if (!scope) return;
      for (const [name, binding] of Object.entries(scope.bindings)) {
        if (!map.has(name)) map.set(name, binding);
      }
    },
  });
  return map;
}

function allIdentifiers(ast) {
  const names = new Set();
  traverse(ast, {
    Identifier(p) {
      names.add(p.node.name);
    },
  });
  return names;
}

function ensureFreeName(base, usedNames) {
  let name = String(base || '').replace(/[^A-Za-z0-9_$]/g, '_');
  if (!name || !/^[A-Za-z_$]/.test(name)) name = '_' + name;
  if (RESERVED.has(name)) name += '_';
  if (!usedNames.has(name)) return name;
  let index = 2;
  while (usedNames.has(`${name}_${index}`)) index += 1;
  return `${name}_${index}`;
}

async function format(code) {
  try {
    const prettier = require('prettier');
    return await prettier.format(code, { parser: 'babel', filepath: 'source.js' });
  } catch (error) {
    console.error('Prettier 格式化失败：' + error.message);
    return code;
  }
}

function findExportSpecifier(ast, exportedAlias) {
  for (const stmt of ast.program.body) {
    if (stmt.type !== 'ExportNamedDeclaration' || !stmt.specifiers) continue;
    for (const spec of stmt.specifiers) {
      if (spec.type !== 'ExportSpecifier') continue;
      const exported = spec.exported && (spec.exported.name || spec.exported.value);
      if (exported === exportedAlias) return spec;
    }
  }
  return null;
}

async function processModule(moduleName, config) {
  const file = path.join(MODULES, moduleName + '.js');
  if (!fs.existsSync(file)) throw new Error('找不到模块：' + file);
  const code = fs.readFileSync(file, 'utf8');
  const ast = parse(code);
  const used = allIdentifiers(ast);
  const bindings = collectBindings(ast);
  const exportRenames = {};
  const exportSpecs = [];

  // 1. 处理导出别名：export_a as a → newLocal as newExport
  for (const [oldAlias, rawNewAlias] of Object.entries(config.exports || {})) {
    const spec = findExportSpecifier(ast, oldAlias);
    if (!spec) {
      const newAlias = String(rawNewAlias).trim();
      if (findExportSpecifier(ast, newAlias)) {
        // 已应用过该命名表：跳过
        exportRenames[oldAlias] = newAlias;
        continue;
      }
      throw new Error(`${moduleName}: 找不到导出别名 ${oldAlias}`);
    }
    const oldLocal = spec.local.name || spec.local.value;
    const newAlias = String(rawNewAlias).trim();
    if (!/^[A-Za-z_$][\w$]*$/.test(newAlias) || RESERVED.has(newAlias)) {
      throw new Error(`${moduleName}: 非法导出名 ${newAlias}`);
    }
    const preferredLocal = (config.bindings && config.bindings[oldLocal]) || newAlias;
    const newLocal = ensureFreeName(preferredLocal, new Set([...used].filter((n) => n !== oldLocal)));
    used.add(newLocal);
    const binding = bindings.get(oldLocal);
    if (!binding) throw new Error(`${moduleName}: 找不到导出本地绑定 ${oldLocal}`);
    binding.scope.rename(oldLocal, newLocal);
    spec.local = t.identifier(newLocal);
    spec.exported = t.identifier(newAlias);
    bindings.delete(oldLocal);
    bindings.set(newLocal, binding);
    exportRenames[oldAlias] = newAlias;
    exportSpecs.push({ oldAlias, newAlias, oldLocal, newLocal });
  }

  // 2. 处理普通绑定重命名（跳过已被导出处理的旧本地名）
  const handledExportLocals = new Set(exportSpecs.map((item) => item.oldLocal));
  const freshBindings = collectBindings(ast);
  const freshUsed = allIdentifiers(ast);
  for (const [oldName, rawNewName] of Object.entries(config.bindings || {})) {
    if (handledExportLocals.has(oldName)) continue;
    const binding = freshBindings.get(oldName) || bindings.get(oldName);
    if (!binding) {
      if (!freshUsed.has(rawNewName)) {
        console.warn(`[semantic-rename] ${moduleName}: 跳过不存在的绑定 ${oldName}`);
      }
      continue;
    }
    const newName = ensureFreeName(rawNewName, new Set([...freshUsed].filter((n) => n !== oldName)));
    if (newName !== oldName) {
      freshUsed.add(newName);
      binding.scope.rename(oldName, newName);
    }
    freshUsed.delete(oldName);
  }

  let output = generate(ast, { comments: true, jsescOption: { minimal: true } }, code).code;
  output = await format(output);
  if (!output.endsWith(NEWLINE)) output += NEWLINE;
  fs.writeFileSync(file, output, 'utf8');
  return { exportRenames };
}

async function updateImporters(exportMap) {
  const targets = new Map();
  for (const [moduleName, info] of Object.entries(exportMap)) {
    targets.set(path.join(MODULES, moduleName + '.js'), {
      moduleName,
      exportRenames: info.exportRenames,
    });
  }
  const files = [];
  const mainFile = path.join(SRC, 'main.js');
  if (fs.existsSync(mainFile)) files.push(mainFile);
  for (const name of fs.readdirSync(MODULES).sort()) {
    if (name.endsWith('.js')) files.push(path.join(MODULES, name));
  }
  const pluginsDir = path.join(SRC, 'plugins');
  if (fs.existsSync(pluginsDir)) {
    for (const id of fs.readdirSync(pluginsDir).sort()) {
      const entry = path.join(pluginsDir, id, 'index.js');
      if (fs.existsSync(entry)) files.push(entry);
    }
  }

  let changedFiles = 0;
  let changedAliases = 0;
  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    const ast = parse(code);
    const pendingRenames = [];
    let dirty = false;

    traverse(ast, {
      ImportDeclaration(declPath) {
        if (!declPath.node.source || declPath.node.source.type !== 'StringLiteral') return;
        const target = path.resolve(path.dirname(file), declPath.node.source.value);
        const info = targets.get(target);
        if (!info) return;
        for (const spec of declPath.node.specifiers) {
          if (spec.type === 'ImportNamespaceSpecifier') {
            throw new Error(`${path.relative(ROOT, file)} 使用 namespace import 引用 ${info.moduleName}，需手工适配`);
          }
          if (spec.type !== 'ImportSpecifier') continue;
          const importedName = spec.imported.name || spec.imported.value;
          const newImported = info.exportRenames[importedName];
          if (!newImported || newImported === importedName) continue;
          const oldLocal = spec.local.name;
          const prefix = camelCase(info.moduleName);
          const newLocal = oldLocal === `${prefix}_${importedName}` ? `${prefix}_${newImported}` : oldLocal;
          spec.imported = t.identifier(newImported);
          if (newLocal !== oldLocal) pendingRenames.push({ oldLocal, newLocal });
          dirty = true;
          changedAliases += 1;
        }
      },
      CallExpression(callPath) {
        if (!callPath.node.callee || callPath.node.callee.type !== 'Import') return;
        const arg = callPath.node.arguments && callPath.node.arguments[0];
        if (!arg || arg.type !== 'StringLiteral') return;
        const target = path.resolve(path.dirname(file), arg.value);
        if (targets.has(target)) {
          const info = targets.get(target);
          const changed = Object.entries(info.exportRenames).some(([from, to]) => from !== to);
          if (changed) {
            throw new Error(`${path.relative(ROOT, file)} 使用动态 import 引用 ${info.moduleName}，需手工适配`);
          }
        }
      },
    });

    if (!dirty) continue;
    const bindings = collectBindings(ast);
    const used = allIdentifiers(ast);
    for (const item of pendingRenames) {
      if (item.oldLocal === item.newLocal) continue;
      const binding = bindings.get(item.oldLocal);
      if (!binding) continue;
      const safeName = ensureFreeName(item.newLocal, new Set([...used].filter((n) => n !== item.oldLocal)));
      used.add(safeName);
      binding.scope.rename(item.oldLocal, safeName);
    }

    let output = generate(ast, { comments: true, jsescOption: { minimal: true } }, code).code;
    output = await format(output);
    if (!output.endsWith(NEWLINE)) output += NEWLINE;
    fs.writeFileSync(file, output, 'utf8');
    changedFiles += 1;
  }
  return { changedFiles, changedAliases };
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const only = onlyArg ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()) : null;
  if (!fs.existsSync(NAMES_DIR)) {
    console.log('没有 scripts/source/names 目录，无需重命名');
    return;
  }
  const configs = fs
    .readdirSync(NAMES_DIR)
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => ({ moduleName: name.slice(0, -5), config: JSON.parse(fs.readFileSync(path.join(NAMES_DIR, name), 'utf8')) }))
    .filter((item) => !only || only.includes(item.moduleName));
  if (!configs.length) {
    console.log('没有匹配的命名表');
    return;
  }
  const exportMap = {};
  for (const { moduleName, config } of configs) {
    const started = Date.now();
    const info = await processModule(moduleName, config);
    exportMap[moduleName] = info;
    console.log(
      `[semantic-rename] ${moduleName}.js  bindings=${Object.keys(config.bindings || {}).length}  exports=${JSON.stringify(info.exportRenames)}  ${((Date.now() - started) / 1000).toFixed(1)}s`,
    );
  }
  const importStats = await updateImporters(exportMap);
  console.log(
    `完成：${configs.length} 个模块；更新 importer 文件 ${importStats.changedFiles} 个 / 导入别名 ${importStats.changedAliases} 处`,
  );
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
