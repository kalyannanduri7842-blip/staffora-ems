import { describe, expect, it } from 'vitest';
import { classifyShiftSwapNoticeH } from '../../services/sprint100/shift-swap-notice-h';

describe('classifyShiftSwapNoticeH', () => {
  it('flags healthy vs breach states for shift_swap_notice_h', () => {
    expect(classifyShiftSwapNoticeH('rec-1', 180.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyShiftSwapNoticeH('rec-2', 430.6).severity).toBe('BREACH');
  });
});
