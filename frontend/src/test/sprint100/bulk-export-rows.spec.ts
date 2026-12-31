import { describe, expect, it } from 'vitest';
import { auditBulkExportRowsBatch } from '../../services/sprint100/bulk-export-rows';

describe('auditBulkExportRowsBatch', () => {
  it('computes mean batch value and verifies [1, 500] target', () => {
    expect(auditBulkExportRowsBatch([250.5, 250.5]).withinTarget).toBe(true);
    expect(auditBulkExportRowsBatch([650.7, 650.7]).withinTarget).toBe(false);
  });
});
