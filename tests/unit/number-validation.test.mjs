import { describe, expect, it } from 'vitest';
import {
  formatMillimeterValue,
  formatSignedMillimeter,
  parseLengthMm,
  normalizeLengthMm,
  parseOffsetMm,
} from '../../src/renderer/modules/core/number-validation.js';

describe('number-validation', () => {
  it('formats millimeter values to one decimal', () => {
    expect(formatMillimeterValue(12.345)).toBe('12.3');
    expect(formatMillimeterValue('bad')).toBe('');
  });
  it('formats signed millimeter values', () => {
    expect(formatSignedMillimeter(-2)).toBe('-2');
    expect(formatSignedMillimeter(2)).toBe('+2');
  });
  it('parses length with 0.5 mm rounding and bounds', () => {
    expect(parseLengthMm('12.34 mm')).toBe(12.5);
    expect(() => parseLengthMm(0.1)).toThrow(/长度须在/);
    expect(normalizeLengthMm(10)).toBe(10);
  });
  it('parses offset with custom bounds', () => {
    expect(parseOffsetMm(-5)).toBe(-5);
    expect(() => parseOffsetMm(2000000)).toThrow(/位移须在/);
  });
});
