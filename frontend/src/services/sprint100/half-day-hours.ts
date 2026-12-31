export interface HalfDayHoursInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Prevents partial-shift payroll deductions on half-day leave.
 */
export function assessHalfDayHours(input: HalfDayHoursInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid half_day_hours input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 4.0 && measured <= 6.0,
    headroom: Number((6.0 - measured).toFixed(2)),
    unit: 'hours' as const,
  };
}
