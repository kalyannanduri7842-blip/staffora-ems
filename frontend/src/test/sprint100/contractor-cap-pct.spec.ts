import { describe, expect, it } from 'vitest';
import { auditContractorCapPctBatch } from '../../services/sprint100/contractor-cap-pct';

describe('auditContractorCapPctBatch', () => {
  it('computes mean batch value and verifies [0, 25] target', () => {
    expect(auditContractorCapPctBatch([12.5, 12.5]).withinTarget).toBe(true);
    expect(auditContractorCapPctBatch([33.5, 33.5]).withinTarget).toBe(false);
  });
});
