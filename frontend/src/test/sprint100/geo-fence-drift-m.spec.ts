import { describe, expect, it } from 'vitest';
import { assessGeoFenceDriftM } from '../../services/sprint100/geo-fence-drift-m';

describe('assessGeoFenceDriftM', () => {
  it('verifies geo_fence_drift_m compliance inside [0, 200] meters', () => {
    const ok = assessGeoFenceDriftM({ entityId: 'attendance-01', measured: 100.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessGeoFenceDriftM({ entityId: 'attendance-02', measured: 261.0 }).compliant).toBe(false);
  });
});
