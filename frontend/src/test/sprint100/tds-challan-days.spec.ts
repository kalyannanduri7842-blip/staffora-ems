import { describe, expect, it } from 'vitest';
import { classifyTdsChallanDays } from '../../services/sprint100/tds-challan-days';

describe('classifyTdsChallanDays', () => {
  it('flags healthy vs breach states for tds_challan_days', () => {
    expect(classifyTdsChallanDays('rec-1', 4.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyTdsChallanDays('rec-2', 10.0).severity).toBe('BREACH');
  });
});
