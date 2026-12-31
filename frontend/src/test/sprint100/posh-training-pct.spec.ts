import { describe, expect, it } from 'vitest';
import { classifyPoshTrainingPct } from '../../services/sprint100/posh-training-pct';

describe('classifyPoshTrainingPct', () => {
  it('flags healthy vs breach states for posh_training_pct', () => {
    expect(classifyPoshTrainingPct('rec-1', 100.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyPoshTrainingPct('rec-2', 103.0).severity).toBe('BREACH');
  });
});
