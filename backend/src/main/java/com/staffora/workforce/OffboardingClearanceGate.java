package com.staffora.workforce;

public final class OffboardingClearanceGate {
    public record ClearanceStatus(boolean readyForSettlement, String blockingReason) {}

    public ClearanceStatus check(boolean laptopReturned, boolean idBadgeReturned, double pendingAdvanceBalance) {
        if (pendingAdvanceBalance < 0) throw new IllegalArgumentException("Balance cannot be negative");
        if (!laptopReturned) return new ClearanceStatus(false, "PENDING_IT_ASSET");
        if (!idBadgeReturned) return new ClearanceStatus(false, "PENDING_BADGE_RETURN");
        if (pendingAdvanceBalance > 0.0) return new ClearanceStatus(false, "PENDING_FINANCE_RECOVERY");
        return new ClearanceStatus(true, "CLEARED");
    }
}
