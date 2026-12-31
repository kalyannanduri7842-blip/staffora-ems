import { describe, expect, it } from 'vitest';
import { assessDigestBatchCap } from '../../services/sprint100/digest-batch-cap';

describe('assessDigestBatchCap', () => {
  it('verifies digest_batch_cap compliance inside [1, 1] daily', () => {
    const ok = assessDigestBatchCap({ entityId: 'notifications-01', measured: 1.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessDigestBatchCap({ entityId: 'notifications-02', measured: 4.0 }).compliant).toBe(false);
  });
});
