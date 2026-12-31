/**
 * Maintains statutory workplace compliance audits.
 */
export function classifyPoshTrainingPct(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid posh_training_pct observation');
  }
  const pct = Number(((observed / Math.max(1, 100)) * 100).toFixed(2));
  const severity =
    observed > 100 ? 'BREACH' : observed < 100 ? 'BELOW_FLOOR' : observed >= 100.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
