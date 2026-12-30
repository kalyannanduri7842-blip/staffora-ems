import { describe, expect, it } from 'vitest';
import { classifyClockInArrival } from '../../services/workforce/late-punch-policy';

describe('classifyClockInArrival', () => {
  it('applies 15-minute grace window and half-day threshold past 2 hours', () => {
    expect(classifyClockInArrival(-5)).toBe('ON_TIME');
    expect(classifyClockInArrival(12)).toBe('GRACE_WINDOW');
    expect(classifyClockInArrival(45)).toBe('LATE_DEDUCTION');
    expect(classifyClockInArrival(140)).toBe('HALF_DAY');
  });
});
