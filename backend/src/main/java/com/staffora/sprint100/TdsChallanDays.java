package com.staffora.sprint100;

/**
 * Avoids statutory payroll tax late interest penalties.
 */
public final class TdsChallanDays {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for TdsChallanDays");
        }
        double pct = 7 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 7)) * 10000.0) / 100.0;
        String severity = observed > 7 ? "BREACH" : (observed < 1 ? "BELOW_FLOOR" : (observed >= 5.5 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
