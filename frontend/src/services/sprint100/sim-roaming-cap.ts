/**
 * Prevents roaming bill shock on work trips.
 */
export function classifySimRoamingCap(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid sim_roaming_cap observation');
  }
  const pct = Number(((observed / Math.max(1, 5)) * 100).toFixed(2));
  const severity =
    observed > 5 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 3.75 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
