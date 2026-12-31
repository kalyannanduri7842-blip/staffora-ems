export interface SpanOfControlInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Flags overloaded supervisors or thin micro-teams.
 */
export function assessSpanOfControl(input: SpanOfControlInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid span_of_control input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 4 && measured <= 12,
    headroom: Number((12 - measured).toFixed(2)),
    unit: 'reports' as const,
  };
}
