import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { computeQuote, normalizeSettings } = require('../../src/main/lib/quote.cjs');
const { decodeProjectJson, extractPreviewPng } = require('../../src/main/lib/yjl.cjs');
const fs = require('node:fs');
const path = require('node:path');

describe('quote engine', () => {
  it('computes meter/amount with loss rate', () => {
    const settings = normalizeSettings({ loss_rate: 3, fallback_profile_price: 0 });
    const quote = computeQuote(
      {
        loss_rate: 3,
        profile_rows: [
          { id: 'p1', length: 1000, quantity: 4, unit_price: 25, processes: [{ quantity: 2, unit_price: 1.5 }] },
        ],
        board_rows: [{ id: 'b1', length: 600, width: 400, quantity: 1, unit_price: 120 }],
        accessory_rows: [{ id: 'a1', quantity: 8, unit_price: 2 }],
        extra_rows: [{ id: 'e1', quantity: 1, unit_price: 20 }],
      },
      settings,
    );
    expect(quote.profile_total.meters).toBeCloseTo(4.123711, 5);
    expect(quote.profile_total.amount).toBe(103.09);
    expect(quote.process_total.amount).toBe(3);
    expect(quote.board_total.amount).toBe(28.8);
    expect(quote.grand_total).toBe(170.89);
  });
});

describe('YJL container', () => {
  it('decodes local catalog items and extracts preview PNG', () => {
    const root = path.resolve('.');
    const catalog = JSON.parse(fs.readFileSync(path.join(root, 'resources/local-catalog/catalog.json'), 'utf8'));
    expect(catalog.items.length).toBe(7);
    for (const item of catalog.items) {
      const file = path.join(root, 'resources/local-catalog/items', item.id, 'project.YJL');
      const bytes = fs.readFileSync(file);
      const doc = decodeProjectJson(bytes);
      expect(doc).toBeTruthy();
      expect(doc.version).toBe(2);
      expect(extractPreviewPng(bytes)).toBeTruthy();
    }
  });
});
