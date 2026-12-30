import { describe, expect, it } from 'vitest';
import { capTravelPerDiem } from '../../services/workforce/travel-perdiem-cap';

describe('capTravelPerDiem', () => {
  it('caps excessive travel expense claims to city-tier ceiling', () => {
    expect(capTravelPerDiem(15000, true, 2)).toEqual({ approvedAmount: 11000, outOfPocketOverflow: 4000 });
  });
});
