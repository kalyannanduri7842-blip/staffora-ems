/**
 * Plans IT hardware lifecycle CapEx cleanly.
 */
export function checkLaptopRefreshMQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 36 && projected <= 48,
    remainingUnits: Number(Math.max(0, 48 - projected).toFixed(2)),
    unit: 'months' as const,
  };
}
