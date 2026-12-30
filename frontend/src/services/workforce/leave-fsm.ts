const GRAPH: Record<string, readonly string[]> = {
  PENDING: ['APPROVED', 'REJECTED', 'WITHDRAWN'],
  APPROVED: ['CANCELLED_BY_HR'],
  REJECTED: [],
  WITHDRAWN: [],
  CANCELLED_BY_HR: [],
};

export function isLegalLeaveTransition(current: string, next: string): boolean {
  return (GRAPH[current.trim().toUpperCase()] ?? []).includes(next.trim().toUpperCase());
}
