package com.staffora.sprint100;

/**
 * Tracks statutory maternal leave policy compliance.
 */
public final class MaternityWeeks {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for MaternityWeeks");
        }
        double pct = 26 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 26)) * 10000.0) / 100.0;
        String severity = observed > 26 ? "BREACH" : (observed < 1 ? "BELOW_FLOOR" : (observed >= 19.75 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
