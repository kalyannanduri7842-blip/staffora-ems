import { describe, expect, it } from 'vitest';
import { assessPaternityLeaveD } from '../../services/sprint100/paternity-leave-d';

describe('assessPaternityLeaveD', () => {
  it('verifies paternity_leave_d compliance inside [1, 15] days', () => {
    const ok = assessPaternityLeaveD({ entityId: 'leave-01', measured: 8.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessPaternityLeaveD({ entityId: 'leave-02', measured: 20.2 }).compliant).toBe(false);
  });
});
