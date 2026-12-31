export interface PaternityLeaveDInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Enforces family leave ceiling cleanly.
 */
export function assessPaternityLeaveD(input: PaternityLeaveDInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid paternity_leave_d input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 15,
    headroom: Number((15 - measured).toFixed(2)),
    unit: 'days' as const,
  };
}
