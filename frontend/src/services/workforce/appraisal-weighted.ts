export interface AppraisalSummary {
  readonly compositeScore: number;
  readonly ratingBand: 'EXCEEDS' | 'STRONG' | 'MEETS' | 'NEEDS_COACHING';
}

export function computeAppraisalComposite(delivery: number, collaboration: number, attendance: number, leadership: number): AppraisalSummary {
  const pillars = [delivery, collaboration, attendance, leadership];
  if (pillars.some((p) => p < 0 || p > 5)) throw new Error('Ratings must be in [0, 5]');
  const compositeScore = Number((delivery * 0.4 + collaboration * 0.25 + attendance * 0.15 + leadership * 0.2).toFixed(2));
  const ratingBand: AppraisalSummary['ratingBand'] =
    compositeScore >= 4.4 ? 'EXCEEDS' : compositeScore >= 3.5 ? 'STRONG' : compositeScore >= 2.6 ? 'MEETS' : 'NEEDS_COACHING';
  return { compositeScore, ratingBand };
}
