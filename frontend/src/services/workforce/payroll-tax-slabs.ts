export function estimateAnnualIncomeTax(annualTaxable: number): number {
  if (!Number.isFinite(annualTaxable) || annualTaxable < 0) {
    throw new Error('Taxable income must be non-negative');
  }
  let rem = annualTaxable;
  let tax = 0;
  if (rem > 1500000) {
    tax += (rem - 1500000) * 0.3;
    rem = 1500000;
  }
  if (rem > 900000) {
    tax += (rem - 900000) * 0.2;
    rem = 900000;
  }
  if (rem > 400000) {
    tax += (rem - 400000) * 0.1;
  }
  return Number(tax.toFixed(2));
}
