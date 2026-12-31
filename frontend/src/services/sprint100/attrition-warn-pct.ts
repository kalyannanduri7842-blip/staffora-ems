/**
 * Alerts HR business partners to retention risk.
 */
export function checkAttritionWarnPctQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 0 && projected <= 12,
    remainingUnits: Number(Math.max(0, 12 - projected).toFixed(2)),
    unit: 'pct' as const,
  };
}
