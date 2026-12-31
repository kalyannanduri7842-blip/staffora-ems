export interface EncashMinBalInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Preserves minimum rest buffer while permitting payout.
 */
export function assessEncashMinBal(input: EncashMinBalInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid encash_min_bal input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 15 && measured <= 60,
    headroom: Number((60 - measured).toFixed(2)),
    unit: 'days' as const,
  };
}
