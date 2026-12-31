import { describe, expect, it } from 'vitest';
import { classifyMaternityWeeks } from '../../services/sprint100/maternity-weeks';

describe('classifyMaternityWeeks', () => {
  it('flags healthy vs breach states for maternity_weeks', () => {
    expect(classifyMaternityWeeks('rec-1', 13.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyMaternityWeeks('rec-2', 34.5).severity).toBe('BREACH');
  });
});
