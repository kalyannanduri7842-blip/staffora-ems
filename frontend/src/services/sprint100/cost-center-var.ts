/**
 * Highlights unbudgeted hiring burn early.
 */
export function classifyCostCenterVar(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid cost_center_var observation');
  }
  const pct = Number(((observed / Math.max(1, 10)) * 100).toFixed(2));
  const severity =
    observed > 10 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 7.5 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
