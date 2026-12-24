'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

function countOf(value) {
  if (Array.isArray(value)) return value.length;
  if (value && typeof value === 'object') return Object.keys(value).length;
  return value == null ? null : typeof value;
}

module.exports = {
  id: 'yjl-catalog',
  title: '本地成品库 7 个 YJL 容器解析/校验',
  kind: 'node',
  run: ({ root }) => {
    const { decodeProjectJson, extractPreviewPng } = require(path.join(root, 'src/main/lib/yjl.cjs'));
    const catalog = JSON.parse(fs.readFileSync(path.join(root, 'resources/local-catalog/catalog.json'), 'utf8'));
    const items = (catalog.items || []).slice().sort((a, b) => String(a.id).localeCompare(String(b.id)));
    const rows = items.map((item) => {
      const dir = path.join(root, 'resources/local-catalog/items', item.id);
      const file = path.join(dir, 'project.YJL');
      const bytes = fs.existsSync(file) ? fs.readFileSync(file) : Buffer.alloc(0);
      const actualSha = crypto.createHash('sha256').update(bytes).digest('hex');
      const doc = decodeProjectJson(bytes);
      const png = extractPreviewPng(bytes);
      return {
        id: item.id,
        name: item.name,
        fileExists: fs.existsSync(file),
        sha256MatchesCatalog: actualSha === item.sha256,
        decoded: !!doc,
        doc: doc
          ? {
              format: doc.format,
              version: doc.version,
              units: doc.units,
              coordinateSystem: doc.coordinateSystem,
              keys: Object.keys(doc).sort(),
              entityCount: countOf(doc.entities),
              connectionCount: countOf(doc.connections),
              assemblyNodeCount: countOf(doc.assemblyNodes),
              definitionCount: countOf(doc.definitions),
              materialCount: countOf(doc.materials),
              assetCount: countOf(doc.assets),
              selectionCount: countOf(doc.projectSelections),
            }
          : null,
        previewPngBytes: png ? png.length : null,
      };
    });
    return {
      catalogVersion: catalog.version ?? null,
      itemCount: items.length,
      items: rows,
    };
  },
};
