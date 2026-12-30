export type ArrivalStatus = 'ON_TIME' | 'GRACE_WINDOW' | 'LATE_DEDUCTION' | 'HALF_DAY';

export function classifyClockInArrival(minutesAfterShiftStart: number): ArrivalStatus {
  if (!Number.isFinite(minutesAfterShiftStart)) throw new Error('Invalid punch delta');
  if (minutesAfterShiftStart <= 0) return 'ON_TIME';
  if (minutesAfterShiftStart <= 15) return 'GRACE_WINDOW';
  if (minutesAfterShiftStart <= 120) return 'LATE_DEDUCTION';
  return 'HALF_DAY';
}
