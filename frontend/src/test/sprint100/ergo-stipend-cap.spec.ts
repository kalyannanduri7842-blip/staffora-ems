import { describe, expect, it } from 'vitest';
import { checkErgoStipendCapQuota } from '../../services/sprint100/ergo-stipend-cap';

describe('checkErgoStipendCapQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for ergo_stipend_cap', () => {
    expect(checkErgoStipendCapQuota(7500.0, 0).permitted).toBe(true);
    expect(checkErgoStipendCapQuota(19501.0, 1).permitted).toBe(false);
  });
});
