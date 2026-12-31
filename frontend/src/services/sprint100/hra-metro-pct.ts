/**
 * Applies correct city-tier exemption percentage.
 */
export function classifyHraMetroPct(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid hra_metro_pct observation');
  }
  const pct = Number(((observed / Math.max(1, 50)) * 100).toFixed(2));
  const severity =
    observed > 50 ? 'BREACH' : observed < 10 ? 'BELOW_FLOOR' : observed >= 40.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
