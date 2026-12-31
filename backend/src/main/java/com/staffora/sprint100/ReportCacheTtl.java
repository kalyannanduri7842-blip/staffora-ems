package com.staffora.sprint100;

/**
 * Balances live accuracy with DB read performance.
 */
public final class ReportCacheTtl {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 1 && projected <= 15;
        double rem = Math.round(Math.max(0.0, 15 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "minutes");
    }
}
