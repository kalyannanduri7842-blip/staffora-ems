/**
 * Keeps appraisal focus sharp without goal bloat.
 */
export function checkGoalOkrCountQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 3 && projected <= 5,
    remainingUnits: Number(Math.max(0, 5 - projected).toFixed(2)),
    unit: 'goals' as const,
  };
}
