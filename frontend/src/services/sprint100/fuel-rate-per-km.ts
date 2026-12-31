export interface FuelRatePerKmInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Maintains transparent commuter reimbursement tariff.
 */
export function assessFuelRatePerKm(input: FuelRatePerKmInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid fuel_rate_per_km input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 8 && measured <= 14,
    headroom: Number((14 - measured).toFixed(2)),
    unit: 'rate_km' as const,
  };
}
