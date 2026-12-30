import { describe, expect, it } from 'vitest';
import { formatEmployeeBadgeId, verifyEmployeeBadgeId } from '../../services/workforce/emp-id-codec';

describe('employee badge codec', () => {
  it('formats and validates employee badge identifiers', () => {
    const badge = formatEmployeeBadgeId(2026, 412);
    expect(verifyEmployeeBadgeId(badge)).toBe(true);
    expect(verifyEmployeeBadgeId('STF-2026-00419-0')).toBe(false);
  });
});
