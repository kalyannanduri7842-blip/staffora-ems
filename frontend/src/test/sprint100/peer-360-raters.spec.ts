import { describe, expect, it } from 'vitest';
import { auditPeer360RatersBatch } from '../../services/sprint100/peer-360-raters';

describe('auditPeer360RatersBatch', () => {
  it('computes mean batch value and verifies [3, 8] target', () => {
    expect(auditPeer360RatersBatch([5.5, 5.5]).withinTarget).toBe(true);
    expect(auditPeer360RatersBatch([11.0, 11.0]).withinTarget).toBe(false);
  });
});
