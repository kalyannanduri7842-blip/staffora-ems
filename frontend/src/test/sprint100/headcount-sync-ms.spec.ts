import { describe, expect, it } from 'vitest';
import { auditHeadcountSyncMsBatch } from '../../services/sprint100/headcount-sync-ms';

describe('auditHeadcountSyncMsBatch', () => {
  it('computes mean batch value and verifies [10, 350] target', () => {
    expect(auditHeadcountSyncMsBatch([180.0, 180.0]).withinTarget).toBe(true);
    expect(auditHeadcountSyncMsBatch([453.0, 453.0]).withinTarget).toBe(false);
  });
});
