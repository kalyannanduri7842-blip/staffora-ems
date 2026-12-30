export interface ShiftSlot {
  readonly startMin: number;
  readonly endMin: number;
}

export function hasShiftConflict(existing: readonly ShiftSlot[], candidate: ShiftSlot): boolean {
  if (candidate.startMin < 0 || candidate.endMin <= candidate.startMin || candidate.endMin > 1440) {
    throw new Error('Invalid shift bounds');
  }
  return existing.some((s) => candidate.startMin < s.endMin && s.startMin < candidate.endMin);
}
