package com.staffora.workforce;

public final class OvertimeCompensationCalculator {
    public record OvertimePayout(double weekdayPay, double holidayPay, double totalPay) {}

    public OvertimePayout compute(double hourlyRate, double weekdayOtHours, double holidayOtHours) {
        if (hourlyRate <= 0 || weekdayOtHours < 0 || holidayOtHours < 0) {
            throw new IllegalArgumentException("Invalid overtime inputs");
        }
        double weekdayPay = Math.round(hourlyRate * 1.5 * weekdayOtHours * 100.0) / 100.0;
        double holidayPay = Math.round(hourlyRate * 2.0 * holidayOtHours * 100.0) / 100.0;
        return new OvertimePayout(weekdayPay, holidayPay, Math.round((weekdayPay + holidayPay) * 100.0) / 100.0);
    }
}
