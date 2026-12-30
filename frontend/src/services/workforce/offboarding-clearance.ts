export function checkOffboardingClearance(laptopReturned: boolean, idBadgeReturned: boolean, pendingAdvanceBalance: number) {
  if (pendingAdvanceBalance < 0) throw new Error('Balance cannot be negative');
  if (!laptopReturned) return { readyForSettlement: false, blockingReason: 'PENDING_IT_ASSET' };
  if (!idBadgeReturned) return { readyForSettlement: false, blockingReason: 'PENDING_BADGE_RETURN' };
  if (pendingAdvanceBalance > 0) return { readyForSettlement: false, blockingReason: 'PENDING_FINANCE_RECOVERY' };
  return { readyForSettlement: true, blockingReason: 'CLEARED' };
}
