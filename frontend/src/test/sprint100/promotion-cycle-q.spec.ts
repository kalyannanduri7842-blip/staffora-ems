import { describe, expect, it } from 'vitest';
import { classifyPromotionCycleQ } from '../../services/sprint100/promotion-cycle-q';

describe('classifyPromotionCycleQ', () => {
  it('flags healthy vs breach states for promotion_cycle_q', () => {
    expect(classifyPromotionCycleQ('rec-1', 7.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyPromotionCycleQ('rec-2', 18.9).severity).toBe('BREACH');
  });
});
