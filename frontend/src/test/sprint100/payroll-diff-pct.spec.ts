import { describe, expect, it } from 'vitest';
import { assessPayrollDiffPct } from '../../services/sprint100/payroll-diff-pct';

describe('assessPayrollDiffPct', () => {
  it('verifies payroll_diff_pct compliance inside [0, 8] pct_var', () => {
    const ok = assessPayrollDiffPct({ entityId: 'analytics-01', measured: 4.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessPayrollDiffPct({ entityId: 'analytics-02', measured: 11.4 }).compliant).toBe(false);
  });
});
