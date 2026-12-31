import { describe, expect, it } from 'vitest';
import { classifyMarriageLeaveD } from '../../services/sprint100/marriage-leave-d';

describe('classifyMarriageLeaveD', () => {
  it('flags healthy vs breach states for marriage_leave_d', () => {
    expect(classifyMarriageLeaveD('rec-1', 3.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyMarriageLeaveD('rec-2', 8.0).severity).toBe('BREACH');
  });
});
