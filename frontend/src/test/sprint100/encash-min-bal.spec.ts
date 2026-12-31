import { describe, expect, it } from 'vitest';
import { assessEncashMinBal } from '../../services/sprint100/encash-min-bal';

describe('assessEncashMinBal', () => {
  it('verifies encash_min_bal compliance inside [15, 60] days', () => {
    const ok = assessEncashMinBal({ entityId: 'leave-01', measured: 37.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessEncashMinBal({ entityId: 'leave-02', measured: 74.5 }).compliant).toBe(false);
  });
});
