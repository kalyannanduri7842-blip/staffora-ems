export function routeLeaveApproval(hoursPending: number, managerOnLeave: boolean): 'HR_ADMIN_BACKUP' | 'REMINDER_TO_MANAGER' | 'PRIMARY_MANAGER' {
  if (hoursPending < 0) throw new Error('hoursPending must be non-negative');
  if (managerOnLeave || hoursPending > 48) return 'HR_ADMIN_BACKUP';
  if (hoursPending >= 24) return 'REMINDER_TO_MANAGER';
  return 'PRIMARY_MANAGER';
}
