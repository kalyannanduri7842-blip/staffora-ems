package com.staffora.sprint100;

/**
 * Applies correct city-tier exemption percentage.
 */
public final class HraMetroPct {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for HraMetroPct");
        }
        double pct = 50 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 50)) * 10000.0) / 100.0;
        String severity = observed > 50 ? "BREACH" : (observed < 10 ? "BELOW_FLOOR" : (observed >= 40.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
