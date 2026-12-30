import { describe, expect, it } from 'vitest';
import { maskTrailingFour } from '../../services/workforce/payroll-pii-mask';

describe('maskTrailingFour', () => {
  it('masks account numbers preserving last 4 characters', () => {
    expect(maskTrailingFour('9012345678')).toBe('******5678');
    expect(maskTrailingFour('123')).toBe('****');
  });
});
