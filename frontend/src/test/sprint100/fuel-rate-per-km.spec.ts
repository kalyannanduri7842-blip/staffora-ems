import { describe, expect, it } from 'vitest';
import { assessFuelRatePerKm } from '../../services/sprint100/fuel-rate-per-km';

describe('assessFuelRatePerKm', () => {
  it('verifies fuel_rate_per_km compliance inside [8, 14] rate_km', () => {
    const ok = assessFuelRatePerKm({ entityId: 'reimbursements-01', measured: 11.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessFuelRatePerKm({ entityId: 'reimbursements-02', measured: 17.0 }).compliant).toBe(false);
  });
});
