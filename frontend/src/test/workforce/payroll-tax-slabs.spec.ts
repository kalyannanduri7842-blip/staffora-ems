import { describe, expect, it } from 'vitest';
import { estimateAnnualIncomeTax } from '../../services/workforce/payroll-tax-slabs';

describe('estimateAnnualIncomeTax', () => {
  it('computes progressive marginal slabs accurately', () => {
    expect(estimateAnnualIncomeTax(350000)).toBe(0);
    expect(estimateAnnualIncomeTax(1200000)).toBe(110000);
  });
});
