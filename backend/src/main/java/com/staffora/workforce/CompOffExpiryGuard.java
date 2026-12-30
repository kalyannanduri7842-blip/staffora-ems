package com.staffora.workforce;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public final class CompOffExpiryGuard {
    public boolean isRedeemable(LocalDate earnedDate, LocalDate targetDate) {
        if (earnedDate == null || targetDate == null || targetDate.isBefore(earnedDate)) return false;
        return ChronoUnit.DAYS.between(earnedDate, targetDate) <= 90;
    }
}
