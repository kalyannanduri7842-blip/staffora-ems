package com.staffora.sprint100;

/**
 * Gates extended unpaid study leave eligibility.
 */
public final class SabbaticalTenureY {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 4 && projected <= 40;
        double rem = Math.round(Math.max(0.0, 40 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "years");
    }
}
