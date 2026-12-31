import { describe, expect, it } from 'vitest';
import { classifyHraMetroPct } from '../../services/sprint100/hra-metro-pct';

describe('classifyHraMetroPct', () => {
  it('flags healthy vs breach states for hra_metro_pct', () => {
    expect(classifyHraMetroPct('rec-1', 30.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyHraMetroPct('rec-2', 63.0).severity).toBe('BREACH');
  });
});
