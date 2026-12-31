import { describe, expect, it } from 'vitest';
import { assessIpAllowlistSync } from '../../services/sprint100/ip-allowlist-sync';

describe('assessIpAllowlistSync', () => {
  it('verifies ip_allowlist_sync compliance inside [1, 60] minutes', () => {
    const ok = assessIpAllowlistSync({ entityId: 'security-01', measured: 30.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessIpAllowlistSync({ entityId: 'security-02', measured: 78.7 }).compliant).toBe(false);
  });
});
