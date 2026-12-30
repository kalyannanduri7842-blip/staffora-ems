import { describe, expect, it } from 'vitest';
import { routeLeaveApproval } from '../../services/workforce/approval-escalation';

describe('routeLeaveApproval', () => {
  it('escalates stale or manager-absent requests cleanly', () => {
    expect(routeLeaveApproval(52, false)).toBe('HR_ADMIN_BACKUP');
    expect(routeLeaveApproval(4, true)).toBe('HR_ADMIN_BACKUP');
    expect(routeLeaveApproval(30, false)).toBe('REMINDER_TO_MANAGER');
  });
});
