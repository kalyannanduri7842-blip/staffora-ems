import { describe, expect, it } from 'vitest';
import { computeAppraisalComposite } from '../../services/workforce/appraisal-weighted';

describe('computeAppraisalComposite', () => {
  it('computes weighted score and assigns band cleanly', () => {
    const res = computeAppraisalComposite(4.8, 4.5, 4.6, 4.4);
    expect(res.ratingBand).toBe('EXCEEDS');
    expect(res.compositeScore).toBeGreaterThanOrEqual(4.4);
  });
});
