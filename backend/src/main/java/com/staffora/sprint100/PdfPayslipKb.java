package com.staffora.sprint100;

/**
 * Enables instant download on slow mobile networks.
 */
public final class PdfPayslipKb {
    public record AlertStatus(String recordId, double utilizationPct, String severity) {}

    public AlertStatus classify(String recordId, double observed) {
        if (recordId == null || recordId.isBlank() || !Double.isFinite(observed) || observed < 0) {
            throw new IllegalArgumentException("Invalid observation for PdfPayslipKb");
        }
        double pct = 250 == 0 ? 0.0 : Math.round((observed / Math.max(1.0, 250)) * 10000.0) / 100.0;
        String severity = observed > 250 ? "BREACH" : (observed < 10 ? "BELOW_FLOOR" : (observed >= 190.0 ? "WATCH" : "HEALTHY"));
        return new AlertStatus(recordId.trim(), pct, severity);
    }
}
