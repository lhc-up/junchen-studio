'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { buildSingleSheetXlsx } = require('./xlsx.cjs');

const DEFAULT_PROCESSES = [
  {
    group: '常用加工',
    items: [
      { name: '打孔', price: 0, unit: '个' },
      { name: '攻丝', price: 0, unit: '个' },
      { name: '开槽', price: 0, unit: '米' },
    ],
  },
];

const DEFAULT_SETTINGS = {
  meta: {
    studio: '',
    service: '',
    customer: '',
    address: '',
    contact: '',
    phone: '',
    tax_note: '',
    notice: '',
    order_notice: '',
    footer_text: '',
    sheet_name: '报价表',
  },
  loss_rate: 3,
  profile_prices: [],
  board_prices: [],
  accessories: [],
  processes: DEFAULT_PROCESSES,
  fallback_profile_price: 0,
  fallback_board_price: 0,
  output_dir: '',
  last_scope: 'model',
};

function num(value) {
  const n = parseFloat(String(value == null ? '' : value).replace(/[^\d.\-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function round(value, digits = 2) {
  const factor = Math.pow(10, digits);
  return Math.round((Number(value) || 0) * factor) / factor;
}

function sanitizeFileName(value) {
  return (
    String(value || '报价表')
      .replace(/[\\/:*?"<>|\x00-\x1f]/g, '_')
      .replace(/[\s.]+$/g, '')
      .slice(0, 80) || '报价表'
  );
}

function normalizeSettings(input) {
  const src = input && typeof input === 'object' ? input : {};
  const meta = { ...DEFAULT_SETTINGS.meta, ...(src.meta && typeof src.meta === 'object' ? src.meta : {}) };
  return {
    ...DEFAULT_SETTINGS,
    ...src,
    meta,
    loss_rate: Number.isFinite(Number(src.loss_rate)) ? Number(src.loss_rate) : DEFAULT_SETTINGS.loss_rate,
    profile_prices: Array.isArray(src.profile_prices) ? src.profile_prices : [],
    board_prices: Array.isArray(src.board_prices) ? src.board_prices : [],
    accessories: Array.isArray(src.accessories) ? src.accessories : [],
    processes: Array.isArray(src.processes) && src.processes.length ? src.processes : structuredClone(DEFAULT_PROCESSES),
    fallback_profile_price: Number.isFinite(Number(src.fallback_profile_price)) ? Number(src.fallback_profile_price) : 0,
    fallback_board_price: Number.isFinite(Number(src.fallback_board_price)) ? Number(src.fallback_board_price) : 0,
    output_dir: typeof src.output_dir === 'string' ? src.output_dir : '',
    last_scope: typeof src.last_scope === 'string' && src.last_scope ? src.last_scope : 'model',
  };
}

function matchRule(text, rules, fallback) {
  const haystack = String(text || '').toLowerCase();
  for (const rule of rules || []) {
    const keys = (rule.keys || []).map((k) => String(k).toLowerCase()).filter(Boolean);
    if (!keys.length) continue;
    if (keys.every((key) => haystack.includes(key))) return rule;
  }
  return null;
}

function findProcessDef(settings, name) {
  for (const group of settings.processes || []) {
    const hit = (group.items || []).find((item) => item.name === name);
    if (hit) return hit;
  }
  return null;
}

function familyFromText(text) {
  const m = String(text || '').match(/(1515|2020|2040|2060|3030|3060|3090|4040|4080|5050|6060|8080)/);
  return m ? m[1] : '';
}

function computeQuote(payload, settings) {
  const source = payload && typeof payload === 'object' ? payload : {};
  const lossRateRaw = Number.isFinite(Number(source.loss_rate)) ? Number(source.loss_rate) : num(settings.loss_rate);
  const loss = Math.min(0.999, Math.max(0, lossRateRaw / 100));
  const divisor = 1 - loss;
  const row_calc = {};

  const profileRows = Array.isArray(source.profile_rows) ? source.profile_rows : [];
  const boardRows = Array.isArray(source.board_rows) ? source.board_rows : [];
  const accRows = Array.isArray(source.accessory_rows) ? source.accessory_rows : [];
  const extraRows = Array.isArray(source.extra_rows) ? source.extra_rows : [];

  let profileQty = 0;
  let profileMeters = 0;
  let profileAmount = 0;
  let processAmount = 0;
  for (const row of profileRows) {
    const quantity = num(row.quantity);
    const meters = divisor > 0 ? (num(row.length) * quantity) / 1000 / divisor : 0;
    const amount = round(meters * num(row.unit_price));
    let procAmount = 0;
    for (const proc of row.processes || []) {
      procAmount += num(proc.quantity) * num(proc.unit_price);
    }
    procAmount = round(procAmount);
    row_calc[row.id] = { meters: round(meters, 6), amount, process_amount: procAmount };
    profileQty += quantity;
    profileMeters += meters;
    profileAmount += amount;
    processAmount += procAmount;
  }

  let boardArea = 0;
  let boardAmount = 0;
  for (const row of boardRows) {
    const area = (num(row.length) * num(row.width) * num(row.quantity)) / 1e6;
    const amount = round(area * num(row.unit_price));
    row_calc[row.id] = { area: round(area, 6), amount };
    boardArea += area;
    boardAmount += amount;
  }

  let accessoryAmount = 0;
  for (const row of accRows) {
    const amount = round(num(row.quantity) * num(row.unit_price));
    row_calc[row.id] = { amount };
    accessoryAmount += amount;
  }

  let extraAmount = 0;
  for (const row of extraRows) {
    const amount = round(num(row.quantity) * num(row.unit_price));
    row_calc[row.id] = { amount };
    extraAmount += amount;
  }

  const profile_total = {
    quantity: profileQty,
    meters: round(profileMeters, 6),
    amount: round(profileAmount),
  };
  const process_total = { amount: round(processAmount) };
  const board_total = { area: round(boardArea, 6), amount: round(boardAmount) };
  const accessory_total = { amount: round(accessoryAmount) };
  const extra_total = { amount: round(extraAmount) };
  const grand_total = round(
    profile_total.amount + process_total.amount + board_total.amount + accessory_total.amount + extra_total.amount,
  );

  return {
    row_calc,
    profile_total,
    process_total,
    board_total,
    accessory_total,
    extra_total,
    grand_total,
    boards: boardRows,
    extras: extraRows,
    profiles: profileRows,
  };
}

class QuoteService {
  constructor({ dataDir, app }) {
    this.app = app;
    this.storeFile = path.join(dataDir, 'quote-store.json');
    this.state = this.readState();
  }

  readState() {
    try {
      const raw = JSON.parse(fs.readFileSync(this.storeFile, 'utf8'));
      return {
        settings: normalizeSettings(raw.settings),
        quoteState: raw.quoteState && typeof raw.quoteState === 'object' ? raw.quoteState : null,
      };
    } catch {
      return { settings: normalizeSettings(null), quoteState: null };
    }
  }

  persist() {
    fs.mkdirSync(path.dirname(this.storeFile), { recursive: true });
    const tmp = `${this.storeFile}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.state, null, 2), 'utf8');
    fs.renameSync(tmp, this.storeFile);
  }

  scanModel(extra) {
    const settings = this.state.settings;
    const scan = extra && typeof extra === 'object' ? extra : {};
    const profiles = (scan.profiles || []).map((row, index) => {
      const text = [row.material, row.section].filter(Boolean).join(' ');
      const rule = matchRule(text, settings.profile_prices, settings.fallback_profile_price);
      const family = row.family || familyFromText(text);
      const processes = (row.processes || []).map((proc) => {
        const def = findProcessDef(settings, proc.name);
        return {
          ...proc,
          unit_price: proc.unit_price != null ? num(proc.unit_price) : def ? num(def.price) : 0,
          unit: proc.unit || (def ? def.unit : ''),
        };
      });
      return {
        ...row,
        id: 'p' + (index + 1) + '_' + Math.random().toString(36).slice(2, 6),
        label: rule ? rule.name : text || '未命名型材',
        material: row.material || '',
        section: row.section || '',
        family,
        unit_price: rule ? num(rule.price) : num(settings.fallback_profile_price),
        processes,
      };
    });
    const boards = (scan.boards || []).map((row, index) => {
      const text = [row.material, row.length, row.width, row.thickness].filter(Boolean).join(' ');
      const rule = matchRule(text, settings.board_prices, settings.fallback_board_price);
      return {
        ...row,
        id: 'b' + (index + 1) + '_' + Math.random().toString(36).slice(2, 6),
        label: rule ? rule.name : row.material || '板材',
        unit_price: rule ? num(rule.price) : num(settings.fallback_board_price),
      };
    });

    const catalogFlat = [];
    for (const group of settings.accessories || []) {
      for (const item of group.items || []) {
        catalogFlat.push({ group: group.group, name: item.name, price: num(item.price), unit: item.unit || '' });
      }
    }
    const accessories = [];
    for (const row of scan.unknown || []) {
      const candidates = [row.catalogKey, row.sku, row.definition, row.name, row.material].filter(Boolean).map(String);
      let hit = null;
      for (const cand of candidates) {
        hit = catalogFlat.find((item) => item.name === cand);
        if (hit) break;
      }
      const name = hit ? hit.name : row.definition || row.name || row.material || '未识别配件';
      accessories.push({
        id: 'a' + (accessories.length + 1) + '_' + Math.random().toString(36).slice(2, 6),
        name,
        group: hit ? hit.group : row.kind || row.series || '其他',
        quantity: num(row.quantity) || 1,
        unit: hit ? hit.unit || row.unit || '个' : row.unit || '个',
        unit_price: hit ? hit.price : 0,
        sku: row.sku || '',
        kind: row.kind || '',
        series: row.series || '',
        productCode: row.productCode || '',
        catalogKey: hit ? hit.name : row.catalogKey || '',
        source: row.definition || row.material || '',
        manualPrice: false,
      });
    }

    return {
      method: 'scanResult',
      payload: {
        ok: true,
        profiles,
        boards,
        accessories,
        unknown: scan.unknown || [],
        stats: scan.stats || {},
        message: `已扫描：型材 ${profiles.length} 行、板材 ${boards.length} 行、配件 ${accessories.length} 行`,
      },
    };
  }

  buildExportRows(payload) {
    const settings = this.state.settings;
    const quote = computeQuote(payload, settings);
    const meta = { ...settings.meta, ...(payload && payload.meta ? payload.meta : {}) };
    const rows = [];
    rows.push(['铝型材报价表']);
    rows.push([]);
    rows.push(['客户', meta.customer || '', '项目', meta.project || meta.studio || '']);
    rows.push(['联系人', meta.contact || '', '电话', meta.phone || '']);
    rows.push(['日期', new Date().toLocaleDateString('zh-CN'), '损耗率', `${num(payload.loss_rate)}%`]);
    rows.push([]);
    rows.push(['一、型材']);
    rows.push(['序号', '报价型号', '模型材质', '长度(mm)', '数量', '单价(元/米)', '加工费', '米数', '金额(元)']);
    (payload.profile_rows || []).forEach((row, index) => {
      const calc = quote.row_calc[row.id] || {};
      rows.push([
        index + 1,
        row.label || '',
        [row.material, row.section].filter(Boolean).join(' '),
        num(row.length),
        num(row.quantity),
        num(row.unit_price),
        round(calc.process_amount || 0),
        round(calc.meters || 0, 3),
        round(calc.amount || 0),
      ]);
    });
    rows.push([
      '型材合计',
      '',
      '',
      '',
      quote.profile_total.quantity,
      '',
      quote.process_total.amount,
      round(quote.profile_total.meters, 3),
      quote.profile_total.amount,
    ]);
    rows.push([]);

    if ((payload.board_rows || []).length) {
      rows.push(['二、板材']);
      rows.push(['序号', '板材名称', '模型材质', '长(mm)', '宽(mm)', '厚(mm)', '数量', '面积(㎡)', '单价(元/㎡)', '金额(元)']);
      (payload.board_rows || []).forEach((row, index) => {
        const calc = quote.row_calc[row.id] || {};
        rows.push([
          index + 1,
          row.label || '',
          row.material || '',
          num(row.length),
          num(row.width),
          num(row.thickness),
          num(row.quantity),
          round(calc.area || 0, 3),
          num(row.unit_price),
          round(calc.amount || 0),
        ]);
      });
      rows.push(['板材合计', '', '', '', '', '', '', round(quote.board_total.area, 3), '', quote.board_total.amount]);
      rows.push([]);
    }

    if ((payload.accessory_rows || []).length) {
      rows.push(['三、配件']);
      rows.push(['序号', '配件名称', '类别', '数量', '单位', '单价(元)', '金额(元)']);
      (payload.accessory_rows || []).forEach((row, index) => {
        const calc = quote.row_calc[row.id] || {};
        rows.push([
          index + 1,
          row.name || '',
          row.group || '',
          num(row.quantity),
          row.unit || '',
          num(row.unit_price),
          round(calc.amount || 0),
        ]);
      });
      rows.push(['配件合计', '', '', '', '', '', quote.accessory_total.amount]);
      rows.push([]);
    }

    if ((payload.extra_rows || []).length) {
      rows.push(['四、其他费用']);
      rows.push(['序号', '项目名称', '说明', '数量', '单位', '单价(元)', '金额(元)']);
      (payload.extra_rows || []).forEach((row, index) => {
        const calc = quote.row_calc[row.id] || {};
        rows.push([
          index + 1,
          row.name || '',
          row.remark || '',
          num(row.quantity),
          row.unit || '',
          num(row.unit_price),
          round(calc.amount || 0),
        ]);
      });
      rows.push(['杂费合计', '', '', '', '', '', quote.extra_total.amount]);
      rows.push([]);
    }

    rows.push(['总计（元）', quote.grand_total]);
    rows.push([]);
    rows.push(['备注', meta.notice || meta.order_notice || meta.footer_text || '']);
    return { quote, rows, sheetName: meta.sheet_name || '报价表', meta };
  }

  async exportQuote(payload, { dialog, app }) {
    const { rows, sheetName, meta } = this.buildExportRows(payload || {});
    const customer = String(meta.customer || '客户').trim() || '客户';
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
    const fileName = sanitizeFileName(`报价表_${customer}_${stamp}`) + '.xlsx';

    let target = null;
    const outputDir = String((payload && payload.output_dir) || this.state.settings.output_dir || '').trim();
    if (outputDir) {
      fs.mkdirSync(outputDir, { recursive: true });
      target = path.join(outputDir, fileName);
    } else {
      const result = await dialog.showSaveDialog({
        title: '生成报价表',
        defaultPath: path.join(app.getPath('documents'), fileName),
        filters: [{ name: 'Excel 工作簿', extensions: ['xlsx'] }],
      });
      if (result.canceled || !result.filePath) {
        return { method: 'exportResult', payload: { cancelled: true, message: '已取消导出' } };
      }
      target = result.filePath.endsWith('.xlsx') ? result.filePath : result.filePath + '.xlsx';
    }
    const buffer = await buildSingleSheetXlsx({ sheetName, rows, colWidths: [14, 26, 24, 12, 10, 12, 12, 12, 14] });
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, buffer);
    return {
      method: 'exportResult',
      payload: {
        ok: true,
        message: '报价表已生成',
        paths: [target],
        folder: path.dirname(target),
      },
    };
  }

  async handle(cmd, payload, extra, { dialog, shell, app }) {
    switch (cmd) {
      case 'ready': {
        const drafts = this.state.quoteState;
        const frequent = [];
        for (const row of (drafts && drafts.accs) || []) {
          if (row && row.name && !frequent.includes(row.name)) frequent.push(row.name);
        }
        return {
          method: 'loadSettings',
          payload: {
            version: '1.6.3-offline',
            settings: this.state.settings,
            quoteState: drafts,
            frequent: frequent.slice(0, 12),
          },
        };
      }
      case 'saveQuote':
        this.state.quoteState = payload && typeof payload === 'object' ? payload : null;
        this.persist();
        return { method: 'quoteSaved', payload: { ok: true } };
      case 'saveSettings':
        this.state.settings = normalizeSettings(payload);
        this.persist();
        return { method: 'settingsSaved', payload: { ok: true, message: '报价设置已保存' } };
      case 'restoreCatalog': {
        const defaults = normalizeSettings(null);
        this.state.settings = {
          ...this.state.settings,
          profile_prices: [],
          board_prices: [],
          accessories: [],
          processes: structuredClone(DEFAULT_PROCESSES),
        };
        this.persist();
        return {
          method: 'catalogRestored',
          payload: {
            profilePriceDefaults: defaults.profile_prices,
            boardPriceDefaults: defaults.board_prices,
            accessoryCatalog: defaults.accessories,
            processCatalog: defaults.processes,
          },
        };
      }
      case 'scanModel':
        return this.scanModel(extra);
      case 'compute':
        return {
          method: 'computed',
          payload: { ok: true, quote: computeQuote(payload || {}, this.state.settings) },
        };
      case 'export':
        return this.exportQuote(payload || {}, { dialog, app });
      case 'pickFolder': {
        const result = await dialog.showOpenDialog({
          title: '选择报价表输出文件夹',
          defaultPath: typeof payload === 'string' && payload ? payload : undefined,
          properties: ['openDirectory', 'createDirectory'],
        });
        if (result.canceled || !result.filePaths || !result.filePaths[0]) {
          return { method: 'folderPicked', payload: { dir: null } };
        }
        return { method: 'folderPicked', payload: { dir: result.filePaths[0], warn: null } };
      }
      case 'openPath': {
        const target = typeof payload === 'string' ? payload : '';
        if (target) {
          try {
            const stat = fs.existsSync(target) ? fs.statSync(target) : null;
            if (stat && stat.isDirectory()) await shell.openPath(target);
            else if (stat) shell.showItemInFolder(target);
            else await shell.openPath(target);
          } catch {
            /* ignore */
          }
        }
        return { method: 'openPathDone', payload: { ok: true } };
      }
      default:
        return { method: 'bridgeError', payload: { message: '未知报价命令：' + cmd } };
    }
  }
}

module.exports = { QuoteService, computeQuote, normalizeSettings, DEFAULT_SETTINGS, num, round };
