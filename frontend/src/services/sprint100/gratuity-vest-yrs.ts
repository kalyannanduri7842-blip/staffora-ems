/**
 * Checks employee continuous service threshold.
 */
export function classifyGratuityVestYrs(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid gratuity_vest_yrs observation');
  }
  const pct = Number(((observed / Math.max(1, 45)) * 100).toFixed(2));
  const severity =
    observed > 45 ? 'BREACH' : observed < 5 ? 'BELOW_FLOOR' : observed >= 35.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
