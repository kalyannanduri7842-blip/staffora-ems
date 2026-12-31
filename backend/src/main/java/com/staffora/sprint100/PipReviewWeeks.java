package com.staffora.sprint100;

/**
 * Standardizes fair coaching milestone durations.
 */
public final class PipReviewWeeks {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for PipReviewWeeks");
        }
        double pct = 12 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 12)) * 10000.0) / 100.0;
        String severity = observed > 12 ? "BREACH" : (observed < 4 ? "BELOW_FLOOR" : (observed >= 10.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
