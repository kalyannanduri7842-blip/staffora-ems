import { describe, expect, it } from 'vitest';
import { classifyBenchAgingDays } from '../../services/sprint100/bench-aging-days';

describe('classifyBenchAgingDays', () => {
  it('flags healthy vs breach states for bench_aging_days', () => {
    expect(classifyBenchAgingDays('rec-1', 10.5).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyBenchAgingDays('rec-2', 28.3).severity).toBe('BREACH');
  });
});
