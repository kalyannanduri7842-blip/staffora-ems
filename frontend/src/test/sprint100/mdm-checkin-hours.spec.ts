import { describe, expect, it } from 'vitest';
import { assessMdmCheckinHours } from '../../services/sprint100/mdm-checkin-hours';

describe('assessMdmCheckinHours', () => {
  it('verifies mdm_checkin_hours compliance inside [0, 72] hours', () => {
    const ok = assessMdmCheckinHours({ entityId: 'assets-01', measured: 36.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessMdmCheckinHours({ entityId: 'assets-02', measured: 94.6 }).compliant).toBe(false);
  });
});
