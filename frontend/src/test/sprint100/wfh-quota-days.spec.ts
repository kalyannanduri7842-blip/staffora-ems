import { describe, expect, it } from 'vitest';
import { classifyWfhQuotaDays } from '../../services/sprint100/wfh-quota-days';

describe('classifyWfhQuotaDays', () => {
  it('flags healthy vs breach states for wfh_quota_days', () => {
    expect(classifyWfhQuotaDays('rec-1', 6.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyWfhQuotaDays('rec-2', 16.6).severity).toBe('BREACH');
  });
});
