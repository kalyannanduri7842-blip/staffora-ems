/**
 * Tracks resignation notice extension adjustment days.
 */
export function classifyNoticePeriodLwp(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid notice_period_lwp observation');
  }
  const pct = Number(((observed / Math.max(1, 30)) * 100).toFixed(2));
  const severity =
    observed > 30 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 22.5 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
