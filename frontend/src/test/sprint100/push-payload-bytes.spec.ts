import { describe, expect, it } from 'vitest';
import { checkPushPayloadBytesQuota } from '../../services/sprint100/push-payload-bytes';

describe('checkPushPayloadBytesQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for push_payload_bytes', () => {
    expect(checkPushPayloadBytesQuota(1040.0, 0).permitted).toBe(true);
    expect(checkPushPayloadBytesQuota(2653.8, 1).permitted).toBe(false);
  });
});
