package com.staffora.sprint100;

/**
 * Tracks resignation notice extension adjustment days.
 */
public final class NoticePeriodLwp {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for NoticePeriodLwp");
        }
        double pct = 30 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 30)) * 10000.0) / 100.0;
        String severity = observed > 30 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 22.5 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
