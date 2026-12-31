/**
 * Protects night-roster occupational fatigue guidelines.
 */
export function checkNightShiftHoursQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 4 && projected <= 9,
    remainingUnits: Number(Math.max(0, 9 - projected).toFixed(2)),
    unit: 'hours' as const,
  };
}
