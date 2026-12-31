import { describe, expect, it } from 'vitest';
import { checkArrearsCalcDaysQuota } from '../../services/sprint100/arrears-calc-days';

describe('checkArrearsCalcDaysQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for arrears_calc_days', () => {
    expect(checkArrearsCalcDaysQuota(45.5, 0).permitted).toBe(true);
    expect(checkArrearsCalcDaysQuota(117.7, 1).permitted).toBe(false);
  });
});
