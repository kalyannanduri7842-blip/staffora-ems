package com.staffora.workforce;

public final class ProbationConfirmationEvaluator {
    public record ProbationDecision(boolean confirmEligible, String status) {}

    public ProbationDecision evaluate(int daysServed, double attendancePct, double reviewScore) {
        if (daysServed < 0 || attendancePct < 0 || attendancePct > 100 || reviewScore < 0 || reviewScore > 5) {
            throw new IllegalArgumentException("Invalid probation review metrics");
        }
        if (daysServed < 90) return new ProbationDecision(false, "IN_PROGRESS");
        if (attendancePct >= 92.0 && reviewScore >= 3.5) return new ProbationDecision(true, "CONFIRMED");
        if (reviewScore >= 2.8) return new ProbationDecision(false, "EXTEND_30_DAYS");
        return new ProbationDecision(false, "PIP_REVIEW");
    }
}
