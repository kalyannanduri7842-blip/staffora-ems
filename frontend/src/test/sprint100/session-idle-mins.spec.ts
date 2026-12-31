import { describe, expect, it } from 'vitest';
import { assessSessionIdleMins } from '../../services/sprint100/session-idle-mins';

describe('assessSessionIdleMins', () => {
  it('verifies session_idle_mins compliance inside [5, 30] minutes', () => {
    const ok = assessSessionIdleMins({ entityId: 'security-01', measured: 17.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessSessionIdleMins({ entityId: 'security-02', measured: 38.5 }).compliant).toBe(false);
  });
});
