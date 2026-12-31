import { describe, expect, it } from 'vitest';
import { auditDbPoolWaitMsBatch } from '../../services/sprint100/db-pool-wait-ms';

describe('auditDbPoolWaitMsBatch', () => {
  it('computes mean batch value and verifies [1, 150] target', () => {
    expect(auditDbPoolWaitMsBatch([75.5, 75.5]).withinTarget).toBe(true);
    expect(auditDbPoolWaitMsBatch([195.7, 195.7]).withinTarget).toBe(false);
  });
});
