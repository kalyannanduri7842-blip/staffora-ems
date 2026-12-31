export interface DiversityPanelPctInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Enforces inclusive interview slate standards.
 */
export function assessDiversityPanelPct(input: DiversityPanelPctInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid diversity_panel_pct input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 95 && measured <= 100,
    headroom: Number((100 - measured).toFixed(2)),
    unit: 'pct' as const,
  };
}
