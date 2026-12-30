package com.staffora.workforce;

public final class LatePunchPolicy {
    public String classifyArrival(int minutesAfterShiftStart) {
        if (minutesAfterShiftStart <= 0) return "ON_TIME";
        if (minutesAfterShiftStart <= 15) return "GRACE_WINDOW";
        if (minutesAfterShiftStart <= 120) return "LATE_DEDUCTION";
        return "HALF_DAY";
    }
}
