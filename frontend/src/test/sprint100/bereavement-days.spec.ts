import { describe, expect, it } from 'vitest';
import { checkBereavementDaysQuota } from '../../services/sprint100/bereavement-days';

describe('checkBereavementDaysQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for bereavement_days', () => {
    expect(checkBereavementDaysQuota(3.0, 0).permitted).toBe(true);
    expect(checkBereavementDaysQuota(8.0, 1).permitted).toBe(false);
  });
});
