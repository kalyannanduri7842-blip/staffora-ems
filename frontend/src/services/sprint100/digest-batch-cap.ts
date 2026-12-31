export interface DigestBatchCapInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Reduces manager inbox fatigue sustainably.
 */
export function assessDigestBatchCap(input: DigestBatchCapInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid digest_batch_cap input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 1,
    headroom: Number((1 - measured).toFixed(2)),
    unit: 'daily' as const,
  };
}
