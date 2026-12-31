package com.staffora.sprint100;

/**
 * Preserves predictable floor coverage schedules.
 */
public final class ShiftSwapNoticeH {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for ShiftSwapNoticeH");
        }
        double pct = 336 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 336)) * 10000.0) / 100.0;
        String severity = observed > 336 ? "BREACH" : (observed < 24 ? "BELOW_FLOOR" : (observed >= 258.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
