export interface QuorumCheck {
  readonly safeToApprove: boolean;
  readonly projectedCoveragePct: number;
}

export function checkDepartmentQuorum(totalActiveStaff: number, alreadyOnLeave: number, requestedConcurrent: number): QuorumCheck {
  if (totalActiveStaff <= 0 || alreadyOnLeave < 0 || requestedConcurrent < 0) {
    throw new Error('Invalid staffing counts');
  }
  const present = Math.max(0, totalActiveStaff - alreadyOnLeave - requestedConcurrent);
  const projectedCoveragePct = Number(((present / totalActiveStaff) * 100).toFixed(2));
  return { safeToApprove: projectedCoveragePct >= 60, projectedCoveragePct };
}
