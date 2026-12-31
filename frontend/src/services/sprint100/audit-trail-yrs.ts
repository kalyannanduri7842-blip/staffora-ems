export interface AuditTrailYrsInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Satisfies statutory tax and labor audit mandates.
 */
export function assessAuditTrailYrs(input: AuditTrailYrsInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid audit_trail_yrs input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 8 && measured <= 25,
    headroom: Number((25 - measured).toFixed(2)),
    unit: 'years' as const,
  };
}
