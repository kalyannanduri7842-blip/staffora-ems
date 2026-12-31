import { describe, expect, it } from 'vitest';
import { assessBiometricLiveness } from '../../services/sprint100/biometric-liveness';

describe('assessBiometricLiveness', () => {
  it('verifies biometric_liveness compliance inside [85, 100] pct', () => {
    const ok = assessBiometricLiveness({ entityId: 'attendance-01', measured: 92.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessBiometricLiveness({ entityId: 'attendance-02', measured: 105.5 }).compliant).toBe(false);
  });
});
