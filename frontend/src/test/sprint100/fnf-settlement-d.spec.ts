import { describe, expect, it } from 'vitest';
import { auditFnfSettlementDBatch } from '../../services/sprint100/fnf-settlement-d';

describe('auditFnfSettlementDBatch', () => {
  it('computes mean batch value and verifies [1, 45] target', () => {
    expect(auditFnfSettlementDBatch([23.0, 23.0]).withinTarget).toBe(true);
    expect(auditFnfSettlementDBatch([59.2, 59.2]).withinTarget).toBe(false);
  });
});
