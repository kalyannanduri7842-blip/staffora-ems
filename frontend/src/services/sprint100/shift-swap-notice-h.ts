/**
 * Preserves predictable floor coverage schedules.
 */
export function classifyShiftSwapNoticeH(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid shift_swap_notice_h observation');
  }
  const pct = Number(((observed / Math.max(1, 336)) * 100).toFixed(2));
  const severity =
    observed > 336 ? 'BREACH' : observed < 24 ? 'BELOW_FLOOR' : observed >= 258.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
