export function maskTrailingFour(secretValue: string): string {
  const clean = secretValue.trim();
  if (!clean) return '';
  if (clean.length <= 4) return '****';
  return `${'*'.repeat(clean.length - 4)}${clean.slice(-4)}`;
}
