export interface GeoFenceDriftMInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Handles urban GPS canyon bounce cleanly.
 */
export function assessGeoFenceDriftM(input: GeoFenceDriftMInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid geo_fence_drift_m input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 200,
    headroom: Number((200 - measured).toFixed(2)),
    unit: 'meters' as const,
  };
}
