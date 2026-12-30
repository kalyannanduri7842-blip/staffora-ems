package com.staffora.workforce;

public final class AppraisalCompositeScorer {
    public record AppraisalSummary(double compositeScore, String ratingBand) {}

    public AppraisalSummary score(double delivery, double collaboration, double attendance, double leadership) {
        if (delivery < 0 || delivery > 5 || collaboration < 0 || collaboration > 5
            || attendance < 0 || attendance > 5 || leadership < 0 || leadership > 5) {
            throw new IllegalArgumentException("All pillar ratings must be in [0, 5]");
        }
        double weighted = Math.round((delivery * 0.40 + collaboration * 0.25 + attendance * 0.15 + leadership * 0.20) * 100.0) / 100.0;
        String band = weighted >= 4.4 ? "EXCEEDS" : weighted >= 3.5 ? "STRONG" : weighted >= 2.6 ? "MEETS" : "NEEDS_COACHING";
        return new AppraisalSummary(weighted, band);
    }
}
