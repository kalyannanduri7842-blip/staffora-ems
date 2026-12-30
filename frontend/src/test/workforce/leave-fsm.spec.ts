import { describe, expect, it } from 'vitest';
import { isLegalLeaveTransition } from '../../services/workforce/leave-fsm';

describe('isLegalLeaveTransition', () => {
  it('permits manager approval and prevents mutating rejected leaves', () => {
    expect(isLegalLeaveTransition('PENDING', 'APPROVED')).toBe(true);
    expect(isLegalLeaveTransition('REJECTED', 'APPROVED')).toBe(false);
  });
});
