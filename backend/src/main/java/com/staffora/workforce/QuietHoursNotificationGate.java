package com.staffora.workforce;

public final class QuietHoursNotificationGate {
    public boolean deliverNow(int localHour24, boolean urgentSecurityOrOutage) {
        if (localHour24 < 0 || localHour24 > 23) throw new IllegalArgumentException("Hour must be 0..23");
        if (urgentSecurityOrOutage) return true;
        return localHour24 >= 7 && localHour24 < 21;
    }
}
