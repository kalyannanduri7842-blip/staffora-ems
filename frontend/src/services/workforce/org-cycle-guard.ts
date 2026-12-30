export function createsManagerCycle(employeeId: number, proposedManagerId: number, managersByEmp: Record<number, number | undefined>): boolean {
  if (employeeId === proposedManagerId) return true;
  const visited = new Set<number>([employeeId]);
  let cursor: number | undefined = proposedManagerId;
  while (cursor !== undefined) {
    if (visited.has(cursor)) return true;
    visited.add(cursor);
    cursor = managersByEmp[cursor];
  }
  return false;
}
