package com.staffora.workforce;

public final class AttendancePunchDebouncer {
    public boolean shouldAcceptPunch(long lastPunchEpochSec, long currentPunchEpochSec) {
        if (currentPunchEpochSec < lastPunchEpochSec) return false;
        return (currentPunchEpochSec - lastPunchEpochSec) >= 60L;
    }
}
