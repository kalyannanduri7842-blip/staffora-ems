import { describe, expect, it } from 'vitest';
import { auditAuditSamplePctBatch } from '../../services/sprint100/audit-sample-pct';

describe('auditAuditSamplePctBatch', () => {
  it('computes mean batch value and verifies [15, 100] target', () => {
    expect(auditAuditSamplePctBatch([57.5, 57.5]).withinTarget).toBe(true);
    expect(auditAuditSamplePctBatch([126.5, 126.5]).withinTarget).toBe(false);
  });
});
