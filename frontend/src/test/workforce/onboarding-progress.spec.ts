import { describe, expect, it } from 'vitest';
import { computeOnboardingProgress } from '../../services/workforce/onboarding-progress';

describe('computeOnboardingProgress', () => {
  it('requires all mandatory steps for dayOneReady flag', () => {
    expect(computeOnboardingProgress(4, 4, 1, 2)).toEqual({ pct: 83.33, dayOneReady: true });
    expect(computeOnboardingProgress(3, 4, 2, 2).dayOneReady).toBe(false);
  });
});
