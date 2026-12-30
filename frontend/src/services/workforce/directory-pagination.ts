const SAFE_SORTS = new Set(['fullName', 'department', 'hireDate', 'employeeCode']);

export function sanitizeDirectoryPage(page: number, size: number, sortBy?: string): { page: number; size: number; sortBy: string } {
  const safePage = Math.max(0, Math.trunc(page || 0));
  const safeSize = Math.min(100, Math.max(1, Math.trunc(size || 20)));
  const safeSort = sortBy && SAFE_SORTS.has(sortBy.trim()) ? sortBy.trim() : 'fullName';
  return { page: safePage, size: safeSize, sortBy: safeSort };
}
