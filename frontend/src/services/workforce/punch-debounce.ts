export function acceptAttendancePunch(lastEpochSec: number, currentEpochSec: number): boolean {
  if (currentEpochSec < lastEpochSec) return false;
  return currentEpochSec - lastEpochSec >= 60;
}
