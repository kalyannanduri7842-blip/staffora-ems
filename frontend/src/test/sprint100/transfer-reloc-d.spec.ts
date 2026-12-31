import { describe, expect, it } from 'vitest';
import { checkTransferRelocDQuota } from '../../services/sprint100/transfer-reloc-d';

describe('checkTransferRelocDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for transfer_reloc_d', () => {
    expect(checkTransferRelocDQuota(4.0, 0).permitted).toBe(true);
    expect(checkTransferRelocDQuota(10.0, 1).permitted).toBe(false);
  });
});
