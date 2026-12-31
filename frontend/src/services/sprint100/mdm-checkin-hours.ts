export interface MdmCheckinHoursInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Monitors endpoint encryption & patch compliance.
 */
export function assessMdmCheckinHours(input: MdmCheckinHoursInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid mdm_checkin_hours input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 72,
    headroom: Number((72 - measured).toFixed(2)),
    unit: 'hours' as const,
  };
}
