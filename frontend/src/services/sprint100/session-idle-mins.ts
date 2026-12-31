export interface SessionIdleMinsInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Protects PII dashboards left open on desks.
 */
export function assessSessionIdleMins(input: SessionIdleMinsInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid session_idle_mins input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 5 && measured <= 30,
    headroom: Number((30 - measured).toFixed(2)),
    unit: 'minutes' as const,
  };
}
