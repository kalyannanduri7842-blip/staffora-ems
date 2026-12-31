import { describe, expect, it } from 'vitest';
import { assessIdCardReissue } from '../../services/sprint100/id-card-reissue';

describe('assessIdCardReissue', () => {
  it('verifies id_card_reissue compliance inside [0, 2] reissues', () => {
    const ok = assessIdCardReissue({ entityId: 'employees-01', measured: 1.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessIdCardReissue({ entityId: 'employees-02', measured: 5.0 }).compliant).toBe(false);
  });
});
