package com.staffora.sprint100;

/**
 * Alerts HR business partners to retention risk.
 */
public final class AttritionWarnPct {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 0 && projected <= 12;
        double rem = Math.round(Math.max(0.0, 12 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "pct");
    }
}
