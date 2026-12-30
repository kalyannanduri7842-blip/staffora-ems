export interface ProbationDecision {
  readonly confirmEligible: boolean;
  readonly status: 'IN_PROGRESS' | 'CONFIRMED' | 'EXTEND_30_DAYS' | 'PIP_REVIEW';
}

export function evaluateProbationReadiness(daysServed: number, attendancePct: number, reviewScore: number): ProbationDecision {
  if (daysServed < 0 || attendancePct < 0 || attendancePct > 100 || reviewScore < 0 || reviewScore > 5) {
    throw new Error('Invalid probation review metrics');
  }
  if (daysServed < 90) return { confirmEligible: false, status: 'IN_PROGRESS' };
  if (attendancePct >= 92 && reviewScore >= 3.5) return { confirmEligible: true, status: 'CONFIRMED' };
  if (reviewScore >= 2.8) return { confirmEligible: false, status: 'EXTEND_30_DAYS' };
  return { confirmEligible: false, status: 'PIP_REVIEW' };
}
