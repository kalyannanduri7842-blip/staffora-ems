import { describe, expect, it } from 'vitest';
import { checkAttritionWarnPctQuota } from '../../services/sprint100/attrition-warn-pct';

describe('checkAttritionWarnPctQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for attrition_warn_pct', () => {
    expect(checkAttritionWarnPctQuota(6.0, 0).permitted).toBe(true);
    expect(checkAttritionWarnPctQuota(16.6, 1).permitted).toBe(false);
  });
});
