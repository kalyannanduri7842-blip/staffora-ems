/**
 * Keeps procurement & management ethics auditable.
 */
export function classifyConflictDiscYr(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid conflict_disc_yr observation');
  }
  const pct = Number(((observed / Math.max(1, 1)) * 100).toFixed(2));
  const severity =
    observed > 1 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 1.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
