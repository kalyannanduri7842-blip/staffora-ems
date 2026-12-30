import { describe, expect, it } from 'vitest';
import { checkDepartmentQuorum } from '../../services/workforce/dept-quorum-guard';

describe('checkDepartmentQuorum', () => {
  it('blocks leave request when team presence drops under 60%', () => {
    expect(checkDepartmentQuorum(10, 2, 1).safeToApprove).toBe(true);
    expect(checkDepartmentQuorum(10, 4, 1).safeToApprove).toBe(false);
  });
});
