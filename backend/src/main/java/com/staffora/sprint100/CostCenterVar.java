package com.staffora.sprint100;

/**
 * Highlights unbudgeted hiring burn early.
 */
public final class CostCenterVar {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for CostCenterVar");
        }
        double pct = 10 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 10)) * 10000.0) / 100.0;
        String severity = observed > 10 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 7.5 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
