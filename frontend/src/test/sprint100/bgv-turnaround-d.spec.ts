import { describe, expect, it } from 'vitest';
import { checkBgvTurnaroundDQuota } from '../../services/sprint100/bgv-turnaround-d';

describe('checkBgvTurnaroundDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for bgv_turnaround_d', () => {
    expect(checkBgvTurnaroundDQuota(7.5, 0).permitted).toBe(true);
    expect(checkBgvTurnaroundDQuota(18.9, 1).permitted).toBe(false);
  });
});
