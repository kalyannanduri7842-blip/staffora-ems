package com.staffora.workforce;

public final class TravelPerDiemCapper {
    public record ClaimReimbursement(double approvedAmount, double outOfPocketOverflow) {}

    public ClaimReimbursement capClaim(double claimed, boolean metroCity, int tripDays) {
        if (claimed < 0 || tripDays <= 0) throw new IllegalArgumentException("Invalid travel claim params");
        double dailyLimit = metroCity ? 5500.0 : 3500.0;
        double maxAllowed = dailyLimit * tripDays;
        double approved = Math.min(claimed, maxAllowed);
        return new ClaimReimbursement(Math.round(approved * 100.0) / 100.0, Math.round((claimed - approved) * 100.0) / 100.0);
    }
}
