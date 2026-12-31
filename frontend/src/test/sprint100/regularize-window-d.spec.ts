import { describe, expect, it } from 'vitest';
import { checkRegularizeWindowDQuota } from '../../services/sprint100/regularize-window-d';

describe('checkRegularizeWindowDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for regularize_window_d', () => {
    expect(checkRegularizeWindowDQuota(3.5, 0).permitted).toBe(true);
    expect(checkRegularizeWindowDQuota(10.1, 1).permitted).toBe(false);
  });
});
