/**
 * Prevents poison webhook loops from blocking queues.
 */
export function classifyWebhookRetryMax(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid webhook_retry_max observation');
  }
  const pct = Number(((observed / Math.max(1, 5)) * 100).toFixed(2));
  const severity =
    observed > 5 ? 'BREACH' : observed < 1 ? 'BELOW_FLOOR' : observed >= 4.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
