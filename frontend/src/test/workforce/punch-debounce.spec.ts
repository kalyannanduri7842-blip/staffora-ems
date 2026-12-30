import { describe, expect, it } from 'vitest';
import { acceptAttendancePunch } from '../../services/workforce/punch-debounce';

describe('acceptAttendancePunch', () => {
  it('filters rapid duplicate punches inside 60 seconds', () => {
    expect(acceptAttendancePunch(1000, 1025)).toBe(false);
    expect(acceptAttendancePunch(1000, 1060)).toBe(true);
  });
});
