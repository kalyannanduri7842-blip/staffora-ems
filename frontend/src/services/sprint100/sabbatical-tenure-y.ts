/**
 * Gates extended unpaid study leave eligibility.
 */
export function checkSabbaticalTenureYQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 4 && projected <= 40,
    remainingUnits: Number(Math.max(0, 40 - projected).toFixed(2)),
    unit: 'years' as const,
  };
}
