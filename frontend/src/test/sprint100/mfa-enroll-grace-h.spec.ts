import { describe, expect, it } from 'vitest';
import { classifyMfaEnrollGraceH } from '../../services/sprint100/mfa-enroll-grace-h';

describe('classifyMfaEnrollGraceH', () => {
  it('flags healthy vs breach states for mfa_enroll_grace_h', () => {
    expect(classifyMfaEnrollGraceH('rec-1', 12.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyMfaEnrollGraceH('rec-2', 32.2).severity).toBe('BREACH');
  });
});
