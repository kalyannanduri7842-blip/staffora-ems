import { describe, expect, it } from 'vitest';
import { checkGoalOkrCountQuota } from '../../services/sprint100/goal-okr-count';

describe('checkGoalOkrCountQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for goal_okr_count', () => {
    expect(checkGoalOkrCountQuota(4.0, 0).permitted).toBe(true);
    expect(checkGoalOkrCountQuota(8.0, 1).permitted).toBe(false);
  });
});
