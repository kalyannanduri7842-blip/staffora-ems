import { describe, expect, it } from 'vitest';
import { isWithinOfficePerimeter } from '../../services/workforce/office-geofence';

describe('isWithinOfficePerimeter', () => {
  it('accepts on-campus pins and rejects remote coordinates', () => {
    expect(isWithinOfficePerimeter(17.441, 78.381, 17.4408, 78.3812, 250)).toBe(true);
    expect(isWithinOfficePerimeter(17.5, 78.5, 17.4408, 78.3812, 250)).toBe(false);
  });
});
