export interface ReimburseTaxCapInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Enforces monthly corporate connectivity allowance limit.
 */
export function assessReimburseTaxCap(input: ReimburseTaxCapInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid reimburse_tax_cap input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 2500,
    headroom: Number((2500 - measured).toFixed(2)),
    unit: 'currency' as const,
  };
}
