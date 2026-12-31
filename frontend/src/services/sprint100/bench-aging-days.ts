/**
 * Accelerates staffing reassignment across projects.
 */
export function classifyBenchAgingDays(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid bench_aging_days observation');
  }
  const pct = Number(((observed / Math.max(1, 21)) * 100).toFixed(2));
  const severity =
    observed > 21 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 15.75 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
