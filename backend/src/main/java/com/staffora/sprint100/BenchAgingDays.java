package com.staffora.sprint100;

/**
 * Accelerates staffing reassignment across projects.
 */
public final class BenchAgingDays {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for BenchAgingDays");
        }
        double pct = 21 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 21)) * 10000.0) / 100.0;
        String severity = observed > 21 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 15.75 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
