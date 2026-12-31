/**
 * Enables instant download on slow mobile networks.
 */
export function classifyPdfPayslipKb(recordId: string, observed: number) {
  if (!recordId.trim() || !Number.isFinite(observed) || observed < 0) {
    throw new Error('Invalid pdf_payslip_kb observation');
  }
  const pct = Number(((observed / Math.max(1, 250)) * 100).toFixed(2));
  const severity =
    observed > 250 ? 'BREACH' : observed < 10 ? 'BELOW_FLOOR' : observed >= 190.0 ? 'WATCH' : 'HEALTHY';
  return { recordId: recordId.trim(), utilizationPct: pct, severity };
}
