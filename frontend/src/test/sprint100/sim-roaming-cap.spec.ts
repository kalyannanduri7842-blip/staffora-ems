import { describe, expect, it } from 'vitest';
import { classifySimRoamingCap } from '../../services/sprint100/sim-roaming-cap';

describe('classifySimRoamingCap', () => {
  it('flags healthy vs breach states for sim_roaming_cap', () => {
    expect(classifySimRoamingCap('rec-1', 2.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifySimRoamingCap('rec-2', 8.0).severity).toBe('BREACH');
  });
});
