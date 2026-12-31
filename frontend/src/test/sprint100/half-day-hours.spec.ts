import { describe, expect, it } from 'vitest';
import { assessHalfDayHours } from '../../services/sprint100/half-day-hours';

describe('assessHalfDayHours', () => {
  it('verifies half_day_hours compliance inside [4.0, 6.0] hours', () => {
    const ok = assessHalfDayHours({ entityId: 'leave-01', measured: 5.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessHalfDayHours({ entityId: 'leave-02', measured: 9.0 }).compliant).toBe(false);
  });
});
