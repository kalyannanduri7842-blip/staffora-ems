import { describe, expect, it } from 'vitest';
import { checkCrossDeptLoanDQuota } from '../../services/sprint100/cross-dept-loan-d';

describe('checkCrossDeptLoanDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for cross_dept_loan_d', () => {
    expect(checkCrossDeptLoanDQuota(45.5, 0).permitted).toBe(true);
    expect(checkCrossDeptLoanDQuota(117.7, 1).permitted).toBe(false);
  });
});
