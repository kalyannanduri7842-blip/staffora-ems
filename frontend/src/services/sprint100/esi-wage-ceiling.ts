export interface EsiWageCeilingInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Identifies employees covered under social health fund.
 */
export function assessEsiWageCeiling(input: EsiWageCeilingInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid esi_wage_ceiling input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 21000,
    headroom: Number((21000 - measured).toFixed(2)),
    unit: 'currency' as const,
  };
}
