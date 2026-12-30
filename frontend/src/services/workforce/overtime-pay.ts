export interface OvertimePayout {
  readonly weekdayPay: number;
  readonly holidayPay: number;
  readonly totalPay: number;
}

export function computeOvertimePay(hourlyRate: number, weekdayOtHours: number, holidayOtHours: number): OvertimePayout {
  if (hourlyRate <= 0 || weekdayOtHours < 0 || holidayOtHours < 0) {
    throw new Error('Invalid overtime values');
  }
  const weekdayPay = Number((hourlyRate * 1.5 * weekdayOtHours).toFixed(2));
  const holidayPay = Number((hourlyRate * 2.0 * holidayOtHours).toFixed(2));
  return { weekdayPay, holidayPay, totalPay: Number((weekdayPay + holidayPay).toFixed(2)) };
}
