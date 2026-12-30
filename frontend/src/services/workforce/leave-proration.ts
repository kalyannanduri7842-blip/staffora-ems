export function prorateLeaveEntitlement(annualQuota: number, activeMonthsRemaining: number): number {
  if (annualQuota < 0 || activeMonthsRemaining < 0 || activeMonthsRemaining > 12) {
    throw new Error('Invalid leave accrual bounds');
  }
  const raw = (annualQuota * activeMonthsRemaining) / 12;
  return Math.round(raw * 2) / 2;
}
