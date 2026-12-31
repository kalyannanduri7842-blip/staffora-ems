import { describe, expect, it } from 'vitest';
import { checkLaptopRefreshMQuota } from '../../services/sprint100/laptop-refresh-m';

describe('checkLaptopRefreshMQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for laptop_refresh_m', () => {
    expect(checkLaptopRefreshMQuota(42.0, 0).permitted).toBe(true);
    expect(checkLaptopRefreshMQuota(52.6, 1).permitted).toBe(false);
  });
});
