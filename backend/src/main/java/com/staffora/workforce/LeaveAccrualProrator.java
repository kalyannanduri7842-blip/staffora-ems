package com.staffora.workforce;

public final class LeaveAccrualProrator {
    public double prorateAnnualDays(double annualQuota, int activeMonthsRemaining) {
        if (annualQuota < 0 || activeMonthsRemaining < 0 || activeMonthsRemaining > 12) {
            throw new IllegalArgumentException("Invalid accrual bounds");
        }
        double raw = (annualQuota * activeMonthsRemaining) / 12.0;
        return Math.round(raw * 2.0) / 2.0;
    }
}
