import { describe, expect, it } from 'vitest';
import { auditEmergencyContactBatch } from '../../services/sprint100/emergency-contact';

describe('auditEmergencyContactBatch', () => {
  it('computes mean batch value and verifies [1, 3] target', () => {
    expect(auditEmergencyContactBatch([2.0, 2.0]).withinTarget).toBe(true);
    expect(auditEmergencyContactBatch([6.0, 6.0]).withinTarget).toBe(false);
  });
});
