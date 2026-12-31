import { describe, expect, it } from 'vitest';
import { classifyPdfPayslipKb } from '../../services/sprint100/pdf-payslip-kb';

describe('classifyPdfPayslipKb', () => {
  it('flags healthy vs breach states for pdf_payslip_kb', () => {
    expect(classifyPdfPayslipKb('rec-1', 130.0).severity).toMatch(/HEALTHY|WATCH/);
    expect(classifyPdfPayslipKb('rec-2', 323.0).severity).toBe('BREACH');
  });
});
