export interface TrainingBudgetHInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Sustains engineering & compliance upskilling.
 */
export function assessTrainingBudgetH(input: TrainingBudgetHInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid training_budget_h input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 20 && measured <= 200,
    headroom: Number((200 - measured).toFixed(2)),
    unit: 'hours' as const,
  };
}
