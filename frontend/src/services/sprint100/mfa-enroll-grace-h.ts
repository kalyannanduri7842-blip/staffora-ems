/**
 * Eliminates unguarded new-hire password accounts.
 */
export function classifyMfaEnrollGraceH(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid mfa_enroll_grace_h observation');
  }
  const pct = Number(((observed / Math.max(1, 24)) * 100).toFixed(2));
  const severity =
    observed > 24 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 18.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
