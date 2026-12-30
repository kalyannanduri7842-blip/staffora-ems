import { describe, expect, it } from 'vitest';
import { prorateLeaveEntitlement } from '../../services/workforce/leave-proration';

describe('prorateLeaveEntitlement', () => {
  it('prorates annual entitlement to nearest half day', () => {
    expect(prorateLeaveEntitlement(24, 5)).toBe(10);
    expect(prorateLeaveEntitlement(18, 3)).toBe(4.5);
  });
});
