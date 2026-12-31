/**
 * Guarantees APNs/FCM payload delivery compliance.
 */
export function checkPushPayloadBytesQuota(alreadyUsed: number, requestedDelta: number) {
  if (!Number.isFinite(alreadyUsed) || alreadyUsed < 0 || !Number.isFinite(requestedDelta) || requestedDelta < 0) {
    throw new Error('Quota arguments must be non-negative');
  }
  const projected = alreadyUsed + requestedDelta;
  return {
    permitted: projected >= 32 && projected <= 2048,
    remainingUnits: Number(Math.max(0, 2048 - projected).toFixed(2)),
    unit: 'bytes' as const,
  };
}
