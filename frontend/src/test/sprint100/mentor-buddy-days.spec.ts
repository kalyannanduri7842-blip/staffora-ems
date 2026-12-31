import { describe, expect, it } from 'vitest';
import { classifyMentorBuddyDays } from '../../services/sprint100/mentor-buddy-days';

describe('classifyMentorBuddyDays', () => {
  it('flags healthy vs breach states for mentor_buddy_days', () => {
    expect(classifyMentorBuddyDays('rec-1', 37.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyMentorBuddyDays('rec-2', 74.8).severity).toBe('BREACH');
  });
});
