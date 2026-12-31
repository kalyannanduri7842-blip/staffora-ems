package com.staffora.sprint100;

/**
 * Enforces calibrated compensation committee cadence.
 */
public final class PromotionCycleQ {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for PromotionCycleQ");
        }
        double pct = 14 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 14)) * 10000.0) / 100.0;
        String severity = observed > 14 ? "BREACH" : (observed < 1 ? "BELOW_FLOOR" : (observed >= 10.75 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
