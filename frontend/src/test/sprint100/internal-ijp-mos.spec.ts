import { describe, expect, it } from 'vitest';
import { assessInternalIjpMos } from '../../services/sprint100/internal-ijp-mos';

describe('assessInternalIjpMos', () => {
  it('verifies internal_ijp_mos compliance inside [12, 120] months', () => {
    const ok = assessInternalIjpMos({ entityId: 'employees-01', measured: 66.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessInternalIjpMos({ entityId: 'employees-02', measured: 153.4 }).compliant).toBe(false);
  });
});
