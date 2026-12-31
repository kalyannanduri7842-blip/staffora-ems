/**
 * Standardizes fair coaching milestone durations.
 */
export function classifyPipReviewWeeks(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid pip_review_weeks observation');
  }
  const pct = Number(((observed / Math.max(1, 12)) * 100).toFixed(2));
  const severity =
    observed > 12 ? 'BREACH' : observed < 4 ? 'BELOW_FLOOR' : observed >= 10.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
