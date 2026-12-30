import { describe, expect, it } from 'vitest';
import { isCompOffRedeemable } from '../../services/workforce/compoff-expiry';

describe('isCompOffRedeemable', () => {
  it('permits redemption within 90 days and expires past cutoff', () => {
    expect(isCompOffRedeemable('2026-09-01', '2026-11-15')).toBe(true);
    expect(isCompOffRedeemable('2026-09-01', '2026-12-20')).toBe(false);
  });
});
