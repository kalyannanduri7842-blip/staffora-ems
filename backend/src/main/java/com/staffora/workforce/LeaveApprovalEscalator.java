package com.staffora.workforce;

public final class LeaveApprovalEscalator {
    public String determineReviewer(double hoursPending, boolean managerOnLeave) {
        if (hoursPending < 0) throw new IllegalArgumentException("hoursPending must be non-negative");
        if (managerOnLeave || hoursPending > 48.0) return "HR_ADMIN_BACKUP";
        if (hoursPending >= 24.0) return "REMINDER_TO_MANAGER";
        return "PRIMARY_MANAGER";
    }
}
