/**
 * Reduces last-minute corporate airfare surcharges.
 */
export function checkFlightAdvanceDQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 7 && projected <= 180,
    remainingUnits: Number(Math.max(0, 180 - projected).toFixed(2)),
    unit: 'days' as const,
  };
}
