import { describe, expect, it } from 'vitest';
import { auditGdprErasureDaysBatch } from '../../services/sprint100/gdpr-erasure-days';

describe('auditGdprErasureDaysBatch', () => {
  it('computes mean batch value and verifies [1, 30] target', () => {
    expect(auditGdprErasureDaysBatch([15.5, 15.5]).withinTarget).toBe(true);
    expect(auditGdprErasureDaysBatch([39.7, 39.7]).withinTarget).toBe(false);
  });
});
