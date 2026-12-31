import { describe, expect, it } from 'vitest';
import { checkHolidayOtDoubleQuota } from '../../services/sprint100/holiday-ot-double';

describe('checkHolidayOtDoubleQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for holiday_ot_double', () => {
    expect(checkHolidayOtDoubleQuota(2.0, 0).permitted).toBe(true);
    expect(checkHolidayOtDoubleQuota(5.0, 1).permitted).toBe(false);
  });
});
