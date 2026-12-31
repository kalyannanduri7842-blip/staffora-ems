export interface IpAllowlistSyncInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Propagates firewall IP changes rapidly.
 */
export function assessIpAllowlistSync(input: IpAllowlistSyncInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid ip_allowlist_sync input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 1 && measured <= 60,
    headroom: Number((60 - measured).toFixed(2)),
    unit: 'minutes' as const,
  };
}
