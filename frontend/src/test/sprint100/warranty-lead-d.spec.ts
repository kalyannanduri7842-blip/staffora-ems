import { describe, expect, it } from 'vitest';
import { auditWarrantyLeadDBatch } from '../../services/sprint100/warranty-lead-d';

describe('auditWarrantyLeadDBatch', () => {
  it('computes mean batch value and verifies [30, 90] target', () => {
    expect(auditWarrantyLeadDBatch([60.0, 60.0]).withinTarget).toBe(true);
    expect(auditWarrantyLeadDBatch([109.0, 109.0]).withinTarget).toBe(false);
  });
});
