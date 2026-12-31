import { describe, expect, it } from 'vitest';
import { checkNightShiftHoursQuota } from '../../services/sprint100/night-shift-hours';

describe('checkNightShiftHoursQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for night_shift_hours', () => {
    expect(checkNightShiftHoursQuota(6.5, 0).permitted).toBe(true);
    expect(checkNightShiftHoursQuota(12.0, 1).permitted).toBe(false);
  });
});
