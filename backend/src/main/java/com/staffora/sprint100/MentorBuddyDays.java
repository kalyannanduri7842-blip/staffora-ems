package com.staffora.sprint100;

/**
 * Improves first-month retention and onboarding clarity.
 */
public final class MentorBuddyDays {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for MentorBuddyDays");
        }
        double pct = 60 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 60)) * 10000.0) / 100.0;
        String severity = observed > 60 ? "BREACH" : (observed < 14 ? "BELOW_FLOOR" : (observed >= 48.5 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
