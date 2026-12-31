/**
 * Enforces fair team morale budget guardrails.
 */
export function classifyTeamDinnerPp(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid team_dinner_pp observation');
  }
  const pct = Number(((observed / Math.max(1, 1200)) * 100).toFixed(2));
  const severity =
    observed > 1200 ? 'BREACH' : observed < 0 ? 'BELOW_FLOOR' : observed >= 900.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
