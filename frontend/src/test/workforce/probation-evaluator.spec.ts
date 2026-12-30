import { describe, expect, it } from 'vitest';
import { evaluateProbationReadiness } from '../../services/workforce/probation-evaluator';

describe('evaluateProbationReadiness', () => {
  it('confirms qualified staff past 90 days and flags extension otherwise', () => {
    expect(evaluateProbationReadiness(95, 96, 4.2).status).toBe('CONFIRMED');
    expect(evaluateProbationReadiness(95, 88, 3.1).status).toBe('EXTEND_30_DAYS');
  });
});
