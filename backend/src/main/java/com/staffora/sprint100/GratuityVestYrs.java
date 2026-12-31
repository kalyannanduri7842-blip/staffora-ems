package com.staffora.sprint100;

/**
 * Checks employee continuous service threshold.
 */
public final class GratuityVestYrs {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for GratuityVestYrs");
        }
        double pct = 45 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 45)) * 10000.0) / 100.0;
        String severity = observed > 45 ? "BREACH" : (observed < 5 ? "BELOW_FLOOR" : (observed >= 35.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
