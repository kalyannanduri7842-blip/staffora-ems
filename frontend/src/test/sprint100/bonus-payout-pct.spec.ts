import { describe, expect, it } from 'vitest';
import { checkBonusPayoutPctQuota } from '../../services/sprint100/bonus-payout-pct';

describe('checkBonusPayoutPctQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for bonus_payout_pct', () => {
    expect(checkBonusPayoutPctQuota(20.0, 0).permitted).toBe(true);
    expect(checkBonusPayoutPctQuota(45.0, 1).permitted).toBe(false);
  });
});
