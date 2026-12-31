export interface PfContribPctInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Ensures exact monthly PF deduction matching wage cap.
 */
export function assessPfContribPct(input: PfContribPctInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid pf_contrib_pct input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 12 && measured <= 12,
    headroom: Number((12 - measured).toFixed(2)),
    unit: 'pct' as const,
  };
}
