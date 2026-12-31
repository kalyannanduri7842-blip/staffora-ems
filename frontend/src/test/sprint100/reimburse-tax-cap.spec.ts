import { describe, expect, it } from 'vitest';
import { assessReimburseTaxCap } from '../../services/sprint100/reimburse-tax-cap';

describe('assessReimburseTaxCap', () => {
  it('verifies reimburse_tax_cap compliance inside [0, 2500] currency', () => {
    const ok = assessReimburseTaxCap({ entityId: 'payroll-01', measured: 1250.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessReimburseTaxCap({ entityId: 'payroll-02', measured: 3251.0 }).compliant).toBe(false);
  });
});
