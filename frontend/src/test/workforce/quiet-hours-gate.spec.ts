import { describe, expect, it } from 'vitest';
import { shouldDeliverNotificationNow } from '../../services/workforce/quiet-hours-gate';

describe('shouldDeliverNotificationNow', () => {
  it('holds non-urgent HR notices overnight while passing urgent alerts', () => {
    expect(shouldDeliverNotificationNow(22, false)).toBe(false);
    expect(shouldDeliverNotificationNow(22, true)).toBe(true);
    expect(shouldDeliverNotificationNow(10, false)).toBe(true);
  });
});
