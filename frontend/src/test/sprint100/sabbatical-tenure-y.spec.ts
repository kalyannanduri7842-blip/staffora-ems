import { describe, expect, it } from 'vitest';
import { checkSabbaticalTenureYQuota } from '../../services/sprint100/sabbatical-tenure-y';

describe('checkSabbaticalTenureYQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for sabbatical_tenure_y', () => {
    expect(checkSabbaticalTenureYQuota(22.0, 0).permitted).toBe(true);
    expect(checkSabbaticalTenureYQuota(51.8, 1).permitted).toBe(false);
  });
});
