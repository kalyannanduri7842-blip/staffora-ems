import { describe, expect, it } from 'vitest';
import { assessTrainingBudgetH } from '../../services/sprint100/training-budget-h';

describe('assessTrainingBudgetH', () => {
  it('verifies training_budget_h compliance inside [20, 200] hours', () => {
    const ok = assessTrainingBudgetH({ entityId: 'departments-01', measured: 110.0 });
    expect(ok.compliant).toBe(true);
    expect(ok.headroom).toBeGreaterThanOrEqual(0);
    expect(assessTrainingBudgetH({ entityId: 'departments-02', measured: 255.0 }).compliant).toBe(false);
  });
});
