package com.staffora.sprint100;

/**
 * Audits festival-duty compensation payroll entries.
 */
public final class HolidayOtDouble {
    public record QuotaDecision(boolean permitted, double remainingUnits, String unit) {}

    public QuotaDecision checkQuota(double alreadyUsed, double requestedDelta) {
        if (!Double.isFinite(alreadyUsed) || alreadyUsed < 0 || !Double.isFinite(requestedDelta) || requestedDelta < 0) {
            throw new IllegalArgumentException("Negative quota arguments rejected");
        }
        double projected = alreadyUsed + requestedDelta;
        boolean ok = projected >= 2.0 && projected <= 2.0;
        double rem = Math.round(Math.max(0.0, 2.0 - projected) * 100.0) / 100.0;
        return new QuotaDecision(ok, rem, "multiplier");
    }
}
