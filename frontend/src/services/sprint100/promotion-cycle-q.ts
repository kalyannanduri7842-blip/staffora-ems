/**
 * Enforces calibrated compensation committee cadence.
 */
export function classifyPromotionCycleQ(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid promotion_cycle_q observation');
  }
  const pct = Number(((observed / Math.max(1, 14)) * 100).toFixed(2));
  const severity =
    observed > 14 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 10.75 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
