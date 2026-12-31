import { describe, expect, it } from 'vitest';
import { checkFlightAdvanceDQuota } from '../../services/sprint100/flight-advance-d';

describe('checkFlightAdvanceDQuota', () => {
  it('permits inside bounds and rejects quota exhaustion for flight_advance_d', () => {
    expect(checkFlightAdvanceDQuota(93.5, 0).permitted).toBe(true);
    expect(checkFlightAdvanceDQuota(232.9, 1).permitted).toBe(false);
  });
});
