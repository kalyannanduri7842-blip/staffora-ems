/**
 * Tracks statutory maternal leave policy compliance.
 */
export function classifyMaternityWeeks(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid maternity_weeks observation');
  }
  const pct = Number(((observed / Math.max(1, 26)) * 100).toFixed(2));
  const severity =
    observed > 26 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 19.75 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
