import { describe, expect, it } from 'vitest';
import { auditInternToFtePctBatch } from '../../services/sprint100/intern-to-fte-pct';

describe('auditInternToFtePctBatch', () => {
  it('computes mean batch value and verifies [0, 20] target', () => {
    expect(auditInternToFtePctBatch([10.0, 10.0]).withinTarget).toBe(true);
    expect(auditInternToFtePctBatch([27.0, 27.0]).withinTarget).toBe(false);
  });
});
