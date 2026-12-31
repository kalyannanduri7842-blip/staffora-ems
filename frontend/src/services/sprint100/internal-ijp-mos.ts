export interface InternalIjpMosInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Stabilizes project teams prior to internal job moves.
 */
export function assessInternalIjpMos(input: InternalIjpMosInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid internal_ijp_mos input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 12 && measured <= 120,
    headroom: Number((120 - measured).toFixed(2)),
    unit: 'months' as const,
  };
}
