import { describe, expect, it } from 'vitest';
import { sanitizeDirectoryPage } from '../../services/workforce/directory-pagination';

describe('sanitizeDirectoryPage', () => {
  it('clamps out-of-range page sizes and rejects SQL sort injection', () => {
    expect(sanitizeDirectoryPage(-2, 500, 'drop table')).toEqual({ page: 0, size: 100, sortBy: 'fullName' });
    expect(sanitizeDirectoryPage(3, 25, 'hireDate')).toEqual({ page: 3, size: 25, sortBy: 'hireDate' });
  });
});
