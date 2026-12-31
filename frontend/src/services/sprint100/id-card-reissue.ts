export interface IdCardReissueInput {
  readonly entityId: string;
  readonly measured: number;
  readonly adjustmentPct?: number;
}

/**
 * Prevents unmonitored physical security token sprawl.
 */
export function assessIdCardReissue(input: IdCardReissueInput) {
  if (!input.entityId.trim()) throw new Error('entityId is required');
  const adj = input.adjustmentPct ?? 0;
  if (!Number.isFinite(input.measured) || input.measured < 0 || adj < -50) {
    throw new Error('Invalid id_card_reissue input');
  }
  const measured = Number((input.measured * (1 + adj / 100)).toFixed(2));
  return {
    entityId: input.entityId.trim(),
    measured,
    compliant: measured >= 0 && measured <= 2,
    headroom: Number((2 - measured).toFixed(2)),
    unit: 'reissues' as const,
  };
}
