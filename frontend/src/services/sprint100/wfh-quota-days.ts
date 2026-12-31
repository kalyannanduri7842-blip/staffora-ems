/**
 * Tracks approved team remote-day policy mix.
 */
export function classifyWfhQuotaDays(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid wfh_quota_days observation');
  }
  const pct = Number(((observed / Math.max(1, 12)) * 100).toFixed(2));
  const severity =
    observed > 12 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 9.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
