import { describe, expect, it } from 'vitest';
import { sanitizeHrCsvCell } from '../../services/workforce/csv-export-guard';

describe('sanitizeHrCsvCell', () => {
  it('neutralizes formula prefixes and escapes quotes', () => {
    expect(sanitizeHrCsvCell('=SUM(A1:A5)')).toBe('"\'=SUM(A1:A5)"');
    expect(sanitizeHrCsvCell('Ops "Lead"')).toBe('"Ops ""Lead"""');
  });
});
