export function isValidExpenseReceipt(header: readonly number[], sizeBytes: number): boolean {
  if (sizeBytes <= 0 || sizeBytes > 5 * 1024 * 1024) return false;
  const pdf = header.length >= 4 && header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46;
  const png = header.length >= 4 && header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47;
  const jpg = header.length >= 3 && header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  return pdf || png || jpg;
}
