import { describe, expect, it } from 'vitest';
import { isCompliantStaffPassword } from '../../services/workforce/password-policy';

describe('isCompliantStaffPassword', () => {
  it('enforces character classes and blocks email reuse', () => {
    expect(isCompliantStaffPassword('StrongPass!2026', 'arjun@staffora.com')).toBe(true);
    expect(isCompliantStaffPassword('Arjun!202699', 'arjun@staffora.com')).toBe(false);
  });
});
