import { describe, expect, it } from 'vitest';
import { auditSickMedCertDaysBatch } from '../../services/sprint100/sick-med-cert-days';

describe('auditSickMedCertDaysBatch', () => {
  it('computes mean batch value and verifies [0, 2] target', () => {
    expect(auditSickMedCertDaysBatch([1.0, 1.0]).withinTarget).toBe(true);
    expect(auditSickMedCertDaysBatch([5.0, 5.0]).withinTarget).toBe(false);
  });
});
