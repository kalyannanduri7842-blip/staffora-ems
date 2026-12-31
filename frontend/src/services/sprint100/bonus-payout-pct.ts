/**
 * Guards payroll bonus runs against accidental extremes.
 */
export function checkBonusPayoutPctQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 5 && projected <= 35,
    remainingUnits: Number(Math.max(0, 35 - projected).toFixed(2)),
    unit: 'pct' as const,
  };
}
