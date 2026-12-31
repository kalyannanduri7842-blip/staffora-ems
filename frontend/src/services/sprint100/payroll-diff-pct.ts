export interface PayrollDiffPctInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Catches formula errors before bank disbursement upload.
 */
export function assessPayrollDiffPct(input: PayrollDiffPctInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid payroll_diff_pct input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 8,
    headroom: Number((8 - measured).toFixed(2)),
    unit: 'pct_var' as const,
  };
}
