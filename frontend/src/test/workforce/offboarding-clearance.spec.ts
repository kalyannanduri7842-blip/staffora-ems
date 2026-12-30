import { describe, expect, it } from 'vitest';
import { checkOffboardingClearance } from '../../services/workforce/offboarding-clearance';

describe('checkOffboardingClearance', () => {
  it('blocks FNF settlement until assets and dues are cleared', () => {
    expect(checkOffboardingClearance(false, true, 0).blockingReason).toBe('PENDING_IT_ASSET');
    expect(checkOffboardingClearance(true, true, 0).readyForSettlement).toBe(true);
  });
});
