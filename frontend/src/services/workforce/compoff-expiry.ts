export function isCompOffRedeemable(earnedIso: string, targetIso: string): boolean {
  const earned = new Date(`${earnedIso}T00:00:00Z`);
  const target = new Date(`${targetIso}T00:00:00Z`);
  if (Number.isNaN(earned.getTime()) || Number.isNaN(target.getTime()) || target < earned) return false;
  const days = Math.floor((target.getTime() - earned.getTime()) / 86400000);
  return days <= 90;
}
