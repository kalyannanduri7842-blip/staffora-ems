import { describe, expect, it } from 'vitest';
import { auditAdvanceSalaryCapBatch } from '../../services/sprint100/advance-salary-cap';

describe('auditAdvanceSalaryCapBatch', () => {
  it('computes mean batch value and verifies [0.1, 2.0] target', () => {
    expect(auditAdvanceSalaryCapBatch([1.05, 1.05]).withinTarget).toBe(true);
    expect(auditAdvanceSalaryCapBatch([5.0, 5.0]).withinTarget).toBe(false);
  });
});
