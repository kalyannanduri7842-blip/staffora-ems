import { describe, expect, it } from 'vitest';
import { assessAuditTrailYrs } from '../../services/sprint100/audit-trail-yrs';

describe('assessAuditTrailYrs', () => {
  it('verifies audit_trail_yrs compliance inside [8, 25] years', () => {
    const ok = assessAuditTrailYrs({ entityId: 'compliance-01', measured: 16.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessAuditTrailYrs({ entityId: 'compliance-02', measured: 31.1 }).compliant).toBe(false);
  });
});
