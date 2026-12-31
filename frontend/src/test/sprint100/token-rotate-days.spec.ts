import { describe, expect, it } from 'vitest';
import { checkTokenRotateDaysQuota } from '../../services/sprint100/token-rotate-days';

describe('checkTokenRotateDaysQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for token_rotate_days', () => {
    expect(checkTokenRotateDaysQuota(45.5, 0).permitted).toBe(true);
    expect(checkTokenRotateDaysQuota(117.7, 1).permitted).toBe(false);
  });
});
