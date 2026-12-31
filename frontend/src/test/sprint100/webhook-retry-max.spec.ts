import { describe, expect, it } from 'vitest';
import { classifyWebhookRetryMax } from '../../services/sprint100/webhook-retry-max';

describe('classifyWebhookRetryMax', () => {
  it('flags healthy vs breach states for webhook_retry_max', () => {
    expect(classifyWebhookRetryMax('rec-1', 3.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyWebhookRetryMax('rec-2', 8.0).severity).toBe('BREACH');
  });
});
