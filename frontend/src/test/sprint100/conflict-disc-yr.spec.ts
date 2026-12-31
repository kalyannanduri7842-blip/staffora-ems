import { describe, expect, it } from 'vitest';
import { classifyConflictDiscYr } from '../../services/sprint100/conflict-disc-yr';

describe('classifyConflictDiscYr', () => {
  it('flags healthy vs breach states for conflict_disc_yr', () => {
    expect(classifyConflictDiscYr('rec-1', 1.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyConflictDiscYr('rec-2', 4.0).severity).toBe('BREACH');
  });
});
