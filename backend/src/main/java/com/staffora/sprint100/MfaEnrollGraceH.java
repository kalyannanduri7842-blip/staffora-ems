package com.staffora.sprint100;

/**
 * Eliminates unguarded new-hire password accounts.
 */
public final class MfaEnrollGraceH {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for MfaEnrollGraceH");
        }
        double pct = 24 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 24)) * 10000.0) / 100.0;
        String severity = observed > 24 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 18.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
