import { describe, expect, it } from 'vitest';
import { auditBreakDurationMinBatch } from '../../services/sprint100/break-duration-min';

describe('auditBreakDurationMinBatch', () => {
  it('computes mean batch value and verifies [45, 90] target', () => {
    expect(auditBreakDurationMinBatch([67.5, 67.5]).withinTarget).toBe(true);
    expect(auditBreakDurationMinBatch([104.5, 104.5]).withinTarget).toBe(false);
  });
});
