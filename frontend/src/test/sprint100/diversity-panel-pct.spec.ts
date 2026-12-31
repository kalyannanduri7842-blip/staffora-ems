import { describe, expect, it } from 'vitest';
import { assessDiversityPanelPct } from '../../services/sprint100/diversity-panel-pct';

describe('assessDiversityPanelPct', () => {
  it('verifies diversity_panel_pct compliance inside [95, 100] pct', () => {
    const ok = assessDiversityPanelPct({ entityId: 'departments-01', measured: 97.5 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessDiversityPanelPct({ entityId: 'departments-02', measured: 103.0 }).compliant).toBe(false);
  });
});
