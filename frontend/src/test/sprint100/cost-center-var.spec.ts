import { describe, expect, it } from 'vitest';
import { classifyCostCenterVar } from '../../services/sprint100/cost-center-var';

describe('classifyCostCenterVar', () => {
  it('flags healthy vs breach states for cost_center_var', () => {
    expect(classifyCostCenterVar('rec-1', 5.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyCostCenterVar('rec-2', 14.0).severity).toBe('BREACH');
  });
});
