import { describe, expect, it } from 'vitest';
import { assessEsiWageCeiling } from '../../services/sprint100/esi-wage-ceiling';

describe('assessEsiWageCeiling', () => {
  it('verifies esi_wage_ceiling compliance inside [0, 21000] currency', () => {
    const ok = assessEsiWageCeiling({ entityId: 'payroll-01', measured: 10500.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessEsiWageCeiling({ entityId: 'payroll-02', measured: 27301.0 }).compliant).toBe(false);
  });
});
