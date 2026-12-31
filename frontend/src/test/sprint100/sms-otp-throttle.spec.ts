import { describe, expect, it } from 'vitest';
import { auditSmsOtpThrottleBatch } from '../../services/sprint100/sms-otp-throttle';

describe('auditSmsOtpThrottleBatch', () => {
  it('computes mean batch value and verifies [1, 3] target', () => {
    expect(auditSmsOtpThrottleBatch([2.0, 2.0]).withinTarget).toBe(true);
    expect(auditSmsOtpThrottleBatch([6.0, 6.0]).withinTarget).toBe(false);
  });
});
