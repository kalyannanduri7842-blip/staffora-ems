import { describe, expect, it } from 'vitest';
import { checkPolicyAckDaysQuota } from '../../services/sprint100/policy-ack-days';

describe('checkPolicyAckDaysQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for policy_ack_days', () => {
    expect(checkPolicyAckDaysQuota(7.0, 0).permitted).toBe(true);
    expect(checkPolicyAckDaysQuota(19.2, 1).permitted).toBe(false);
  });
});
