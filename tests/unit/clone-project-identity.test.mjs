import { describe, expect, it } from 'vitest';
import { createEntityFingerprint } from '../../src/renderer/modules/core/clone-utils.js';
import { readProjectMemo, writeProjectMemo, clearProjectMemo } from '../../src/renderer/modules/core/project-identity.js';

describe('clone-utils / project-identity', () => {
  it('fingerprint ignores instance fields', () => {
    const a = { id: 'e1', length: 100, position: [1, 2, 3], partNumber: 'P01', extra: { x: 1 } };
    const b = { id: 'e1', length: 100, position: [9, 9, 9], partNumber: 'P09', extra: { x: 1 } };
    expect(createEntityFingerprint(a)).toBe(createEntityFingerprint(b));
  });
  it('project memo is isolated by project key', () => {
    const p1 = { state: { licenseProjectId: 'p1', name: 'A' } };
    const p2 = { state: { licenseProjectId: 'p2', name: 'B' } };
    writeProjectMemo(p1, 'k', { value: 1 });
    expect(readProjectMemo(p1, 'k')).toEqual({ value: 1 });
    expect(readProjectMemo(p2, 'k')).toBeNull();
    clearProjectMemo(p1, 'k');
    expect(readProjectMemo(p1, 'k')).toBeNull();
  });
});
