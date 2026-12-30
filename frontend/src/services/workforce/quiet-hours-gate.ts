export function shouldDeliverNotificationNow(localHour24: number, urgent: boolean): boolean {
  if (!Number.isInteger(localHour24) || localHour24 < 0 || localHour24 > 23) throw new Error('Hour must be 0..23');
  if (urgent) return true;
  return localHour24 >= 7 && localHour24 < 21;
}
