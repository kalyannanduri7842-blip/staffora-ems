package com.staffora.workforce;

public final class ProgressiveTaxWithholder {
    public double estimateAnnualTax(double annualTaxable) {
        if (annualTaxable < 0) throw new IllegalArgumentException("Taxable income must be non-negative");
        double tax = 0.0;
        if (annualTaxable > 1500000.0) {
            tax += (annualTaxable - 1500000.0) * 0.30;
            annualTaxable = 1500000.0;
        }
        if (annualTaxable > 900000.0) {
            tax += (annualTaxable - 900000.0) * 0.20;
            annualTaxable = 900000.0;
        }
        if (annualTaxable > 400000.0) {
            tax += (annualTaxable - 400000.0) * 0.10;
        }
        return Math.round(tax * 100.0) / 100.0;
    }
}
