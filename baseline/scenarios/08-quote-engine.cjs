'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

module.exports = {
  id: 'quote-engine',
  title: '本地报价引擎：设置/计算/XLSX 导出',
  waitMs: 800,
  eval: (ctx) => `(async () => {
    const d = window.desktop;
    const exportDir = ${JSON.stringify(path.join(ctx.artifactsDir, 'quote-out'))};
    const out = {};
    const ready = await d.quoteAction('ready');
    out.ready = {
      method: ready.method,
      version: ready.payload.version,
      loss_rate: ready.payload.settings.loss_rate,
      processes: ready.payload.settings.processes,
      quoteState: ready.payload.quoteState,
      frequent: ready.payload.frequent,
    };
    const settings = {
      ...ready.payload.settings,
      meta: { ...ready.payload.settings.meta, customer: '基线客户', project: '基线工程', notice: '仅用于基线回归' },
      loss_rate: 3,
      output_dir: exportDir,
    };
    out.saveSettings = await d.quoteAction('saveSettings', settings);
    const ready2 = await d.quoteAction('ready');
    out.ready2 = {
      customer: ready2.payload.settings.meta.customer,
      project: ready2.payload.settings.meta.project,
      notice: ready2.payload.settings.meta.notice,
      loss_rate: ready2.payload.settings.loss_rate,
      outputBasename: String(ready2.payload.settings.output_dir || '').split(/[\\\\/]/).pop(),
    };
    const payload = {
      loss_rate: 3,
      profile_rows: [
        {
          id: 'p1',
          label: '3030 欧标',
          material: '铝材',
          section: '3030',
          length: 1000,
          quantity: 4,
          unit_price: 25,
          processes: [{ name: '打孔', quantity: 2, unit_price: 1.5 }],
        },
        {
          id: 'p2',
          label: '4040 国标',
          material: '铝材',
          section: '4040',
          length: 500,
          quantity: 2,
          unit_price: 32,
        },
      ],
      board_rows: [
        { id: 'b1', label: '台面', material: '海洋板', length: 600, width: 400, thickness: 18, quantity: 1, unit_price: 120 },
      ],
      accessory_rows: [{ id: 'a1', name: '角码', group: '配件', quantity: 8, unit: '个', unit_price: 2 }],
      extra_rows: [{ id: 'e1', name: '运费', quantity: 1, unit: '次', unit_price: 20 }],
    };
    const computed = await d.quoteAction('compute', payload);
    out.compute = computed;
    const exported = await d.quoteAction('export', { ...payload, output_dir: exportDir });
    out.export = {
      method: exported.method,
      ok: exported.payload.ok,
      message: exported.payload.message,
      fileCount: exported.payload.paths?.length,
      fileName: exported.payload.paths?.[0]
        ? String(exported.payload.paths[0]).split(/[\\\\/]/).pop().replace(/_\\d{8}_\\d{4}\\.xlsx$/, '_<STAMP>.xlsx')
        : null,
    };
    return out;
  })()`,
  after: async ({ artifactsDir }) => {
    const dir = path.join(artifactsDir, 'quote-out');
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.xlsx')) : [];
    if (!files.length) return { exportDirExists: fs.existsSync(dir), xlsxCount: 0 };
    const file = path.join(dir, files[0]);
    const bytes = fs.readFileSync(file);
    const { unzipSync, strFromU8 } = await import('fflate');
    const archive = unzipSync(new Uint8Array(bytes));
    const entries = Object.keys(archive).sort();
    const sheetBytes = archive['xl/worksheets/sheet1.xml'];
    const rawSheet = sheetBytes ? strFromU8(sheetBytes) : '';
    const normSheet = rawSheet.replace(/\d{4}\/\d{1,2}\/\d{1,2}/g, '<DATE>');
    return {
      exportDirExists: true,
      xlsxCount: files.length,
      fileNamePattern: files[0].replace(/_\d{8}_\d{4}\.xlsx$/, '_<STAMP>.xlsx'),
      zipEntries: entries,
      sheetXml: normSheet,
      sheetXmlSha256: crypto.createHash('sha256').update(normSheet).digest('hex'),
    };
  },
};
