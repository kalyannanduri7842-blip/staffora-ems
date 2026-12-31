import { describe, expect, it } from 'vitest';
import { assessSpanOfControl } from '../../services/sprint100/span-of-control';

describe('assessSpanOfControl', () => {
  it('verifies span_of_control compliance inside [4, 12] reports', () => {
    const ok = assessSpanOfControl({ entityId: 'departments-01', measured: 8.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessSpanOfControl({ entityId: 'departments-02', measured: 15.4 }).compliant).toBe(false);
  });
});
