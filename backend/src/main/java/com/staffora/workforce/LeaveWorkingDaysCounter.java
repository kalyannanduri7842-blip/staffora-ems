package com.staffora.workforce;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Set;

public final class LeaveWorkingDaysCounter {
    public int countLeaveDays(LocalDate start, LocalDate end, Set<LocalDate> companyHolidays) {
        if (start == null || end == null || end.isBefore(start)) {
            throw new IllegalArgumentException("Invalid leave date range");
        }
        Set<LocalDate> holidays = companyHolidays == null ? Set.of() : companyHolidays;
        int chargeable = 0;
        for (LocalDate d = start; !d.isAfter(end); d = d.plusDays(1)) {
            DayOfWeek dow = d.getDayOfWeek();
            if (dow != DayOfWeek.SATURDAY && dow != DayOfWeek.SUNDAY && !holidays.contains(d)) {
                chargeable++;
            }
        }
        return chargeable;
    }
}
