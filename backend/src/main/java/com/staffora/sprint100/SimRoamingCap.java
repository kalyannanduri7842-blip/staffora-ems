package com.staffora.sprint100;

/**
 * Prevents roaming bill shock on work trips.
 */
public final class SimRoamingCap {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for SimRoamingCap");
        }
        double pct = 5 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 5)) * 10000.0) / 100.0;
        String severity = observed > 5 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 3.75 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
