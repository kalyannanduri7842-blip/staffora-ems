import { describe, expect, it } from 'vitest';
import { classifyTeamDinnerPp } from '../../services/sprint100/team-dinner-pp';

describe('classifyTeamDinnerPp', () => {
  it('flags healthy vs breach states for team_dinner_pp', () => {
    expect(classifyTeamDinnerPp('rec-1', 600.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyTeamDinnerPp('rec-2', 1561.0).severity).toBe('BREACH');
  });
});
