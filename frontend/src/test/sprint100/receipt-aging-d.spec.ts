import { describe, expect, it } from 'vitest';
import { auditReceiptAgingDBatch } from '../../services/sprint100/receipt-aging-d';

describe('auditReceiptAgingDBatch', () => {
  it('computes mean batch value and verifies [0, 30] target', () => {
    expect(auditReceiptAgingDBatch([15.0, 15.0]).withinTarget).toBe(true);
    expect(auditReceiptAgingDBatch([40.0, 40.0]).withinTarget).toBe(false);
  });
});
