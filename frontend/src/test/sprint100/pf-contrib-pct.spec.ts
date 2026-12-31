import { describe, expect, it } from 'vitest';
import { assessPfContribPct } from '../../services/sprint100/pf-contrib-pct';

describe('assessPfContribPct', () => {
  it('verifies pf_contrib_pct compliance inside [12, 12] pct', () => {
    const ok = assessPfContribPct({ entityId: 'payroll-01', measured: 12.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessPfContribPct({ entityId: 'payroll-02', measured: 15.0 }).compliant).toBe(false);
  });
});
