import { describe, expect, it } from 'vitest';
import { hasShiftConflict } from '../../services/workforce/shift-overlap';

describe('hasShiftConflict', () => {
  it('allows back-to-back shifts and flags partial overlaps', () => {
    const existing = [{ startMin: 540, endMin: 1020 }];
    expect(hasShiftConflict(existing, { startMin: 1020, endMin: 1260 })).toBe(false);
    expect(hasShiftConflict(existing, { startMin: 960, endMin: 1200 })).toBe(true);
  });
});
