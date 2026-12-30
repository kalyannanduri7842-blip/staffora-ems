import { describe, expect, it } from 'vitest';
import { isValidExpenseReceipt } from '../../services/workforce/expense-file-guard';

describe('isValidExpenseReceipt', () => {
  it('accepts valid image/PDF signatures and rejects executables', () => {
    expect(isValidExpenseReceipt([0x25, 0x50, 0x44, 0x46], 20480)).toBe(true);
    expect(isValidExpenseReceipt([0x4d, 0x5a, 0x90, 0x00], 20480)).toBe(false);
  });
});
