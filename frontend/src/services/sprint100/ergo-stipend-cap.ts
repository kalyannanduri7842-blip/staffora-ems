/**
 * Enforces fair one-time hybrid setup allowance.
 */
export function checkErgoStipendCapQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 0 && projected <= 15000,
    remainingUnits: Number(Math.max(0, 15000 - projected).toFixed(2)),
    unit: 'currency' as const,
  };
}
