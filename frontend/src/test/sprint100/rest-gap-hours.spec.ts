import { describe, expect, it } from 'vitest';
import { auditRestGapHoursBatch } from '../../services/sprint100/rest-gap-hours';

describe('auditRestGapHoursBatch', () => {
  it('computes mean batch value and verifies [11, 48] target', () => {
    expect(auditRestGapHoursBatch([29.5, 29.5]).withinTarget).toBe(true);
    expect(auditRestGapHoursBatch([60.1, 60.1]).withinTarget).toBe(false);
  });
});
