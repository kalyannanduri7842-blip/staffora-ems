function checkChar(nineDigits: string): string {
  let sum = 0;
  for (let i = 0; i < nineDigits.length; i += 1) {
    sum += Number(nineDigits[i]) * (10 - i);
  }
  const rem = sum % 11;
  return rem === 10 ? 'X' : String(rem);
}

export function formatEmployeeBadgeId(hireYear: number, seq: number): string {
  if (!Number.isInteger(hireYear) || hireYear < 2000 || hireYear > 2099 || !Number.isInteger(seq) || seq < 1 || seq > 99999) {
    throw new Error('Invalid hireYear or sequence');
  }
  const y = String(hireYear).padStart(4, '0');
  const s = String(seq).padStart(5, '0');
  return `STF-${y}-${s}-${checkChar(y + s)}`;
}

export function verifyEmployeeBadgeId(code: string): boolean {
  const norm = code.trim().toUpperCase();
  if (!/^STF-\d{4}-\d{5}-[0-9X]$/.test(norm)) return false;
  return checkChar(norm.slice(4, 8) + norm.slice(9, 14)) === norm[15];
}
