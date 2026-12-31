import { describe, expect, it } from 'vitest';
import { auditCarryforwardCapDBatch } from '../../services/sprint100/carryforward-cap-d';

describe('auditCarryforwardCapDBatch', () => {
  it('computes mean batch value and verifies [0, 30] target', () => {
    expect(auditCarryforwardCapDBatch([15.0, 15.0]).withinTarget).toBe(true);
    expect(auditCarryforwardCapDBatch([40.0, 40.0]).withinTarget).toBe(false);
  });
});
