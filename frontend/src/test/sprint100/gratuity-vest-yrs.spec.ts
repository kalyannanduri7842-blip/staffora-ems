import { describe, expect, it } from 'vitest';
import { classifyGratuityVestYrs } from '../../services/sprint100/gratuity-vest-yrs';

describe('classifyGratuityVestYrs', () => {
  it('flags healthy vs breach states for gratuity_vest_yrs', () => {
    expect(classifyGratuityVestYrs('rec-1', 25.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyGratuityVestYrs('rec-2', 58.0).severity).toBe('BREACH');
  });
});
