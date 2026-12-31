import { describe, expect, it } from 'vitest';
import { checkBirthdayOptoutMsQuota } from '../../services/sprint100/birthday-optout-ms';

describe('checkBirthdayOptoutMsQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for birthday_optout_ms', () => {
    expect(checkBirthdayOptoutMsQuota(50.5, 0).permitted).toBe(true);
    expect(checkBirthdayOptoutMsQuota(130.7, 1).permitted).toBe(false);
  });
});
