import { describe, expect, it } from 'vitest';
import { auditExitInterviewPctBatch } from '../../services/sprint100/exit-interview-pct';

describe('auditExitInterviewPctBatch', () => {
  it('computes mean batch value and verifies [85, 100] target', () => {
    expect(auditExitInterviewPctBatch([92.5, 92.5]).withinTarget).toBe(true);
    expect(auditExitInterviewPctBatch([105.5, 105.5]).withinTarget).toBe(false);
  });
});
