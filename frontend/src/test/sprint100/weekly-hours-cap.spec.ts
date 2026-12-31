import { describe, expect, it } from 'vitest';
import { auditWeeklyHoursCapBatch } from '../../services/sprint100/weekly-hours-cap';

describe('auditWeeklyHoursCapBatch', () => {
  it('computes mean batch value and verifies [20, 48] target', () => {
    expect(auditWeeklyHoursCapBatch([34.0, 34.0]).withinTarget).toBe(true);
    expect(auditWeeklyHoursCapBatch([57.4, 57.4]).withinTarget).toBe(false);
  });
});
