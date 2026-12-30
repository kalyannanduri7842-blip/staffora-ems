export function sanitizeHrCsvCell(raw: string | null | undefined): string {
  if (raw == null) return '""';
  let val = String(raw);
  if (val.length > 0 && '=+-@\t\r'.includes(val[0])) {
    val = `'${val}`;
  }
  return `"${val.replace(/"/g, '""')}"`;
}
