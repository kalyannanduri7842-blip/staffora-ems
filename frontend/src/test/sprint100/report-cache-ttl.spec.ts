import { describe, expect, it } from 'vitest';
import { checkReportCacheTtlQuota } from '../../services/sprint100/report-cache-ttl';

describe('checkReportCacheTtlQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for report_cache_ttl', () => {
    expect(checkReportCacheTtlQuota(8.0, 0).permitted).toBe(true);
    expect(checkReportCacheTtlQuota(20.2, 1).permitted).toBe(false);
  });
});
