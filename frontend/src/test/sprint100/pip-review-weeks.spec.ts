import { describe, expect, it } from 'vitest';
import { classifyPipReviewWeeks } from '../../services/sprint100/pip-review-weeks';

describe('classifyPipReviewWeeks', () => {
  it('flags healthy vs breach states for pip_review_weeks', () => {
    expect(classifyPipReviewWeeks('rec-1', 8.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyPipReviewWeeks('rec-2', 15.4).severity).toBe('BREACH');
  });
});
