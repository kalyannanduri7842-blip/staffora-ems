/**
 * Improves first-month retention and onboarding clarity.
 */
export function classifyMentorBuddyDays(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid mentor_buddy_days observation');
  }
  const pct = Number(((observed / Math.max(1, 60)) * 100).toFixed(2));
  const severity =
    observed > 60 ? 'BREACH' : observed < 14 ? 'BELOW_FLOOR' : observed >= 48.5 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
