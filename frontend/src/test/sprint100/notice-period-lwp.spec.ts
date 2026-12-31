import { describe, expect, it } from 'vitest';
import { classifyNoticePeriodLwp } from '../../services/sprint100/notice-period-lwp';

describe('classifyNoticePeriodLwp', () => {
  it('flags healthy vs breach states for notice_period_lwp', () => {
    expect(classifyNoticePeriodLwp('rec-1', 15.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyNoticePeriodLwp('rec-2', 40.0).severity).toBe('BREACH');
  });
});
