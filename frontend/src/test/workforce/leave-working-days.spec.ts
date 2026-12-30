import { describe, expect, it } from 'vitest';
import { countChargeableLeaveDays } from '../../services/workforce/leave-working-days';

describe('countChargeableLeaveDays', () => {
  it('excludes weekends and public holidays cleanly', () => {
    expect(countChargeableLeaveDays('2026-12-24', '2026-12-28', ['2026-12-25'])).toBe(2);
  });
});
