import { describe, expect, it } from 'vitest';
import { computeOvertimePay } from '../../services/workforce/overtime-pay';

describe('computeOvertimePay', () => {
  it('computes 1.5x weekday and 2.0x holiday overtime payouts', () => {
    expect(computeOvertimePay(40, 4, 2)).toEqual({ weekdayPay: 240, holidayPay: 160, totalPay: 400 });
  });
});
