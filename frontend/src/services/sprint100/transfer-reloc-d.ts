/**
 * Supports smooth internal office transfer mobility.
 */
export function checkTransferRelocDQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 1 && projected <= 7,
    remainingUnits: Number(Math.max(0, 7 - projected).toFixed(2)),
    unit: 'days' as const,
  };
}
