package com.staffora.sprint100;

/**
 * Enforces fair team morale budget guardrails.
 */
public final class TeamDinnerPp {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for TeamDinnerPp");
        }
        double pct = 1200 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 1200)) * 10000.0) / 100.0;
        String severity = observed > 1200 ? "BREACH" : (observed < 0 ? "BELOW_FLOOR" : (observed >= 900.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
