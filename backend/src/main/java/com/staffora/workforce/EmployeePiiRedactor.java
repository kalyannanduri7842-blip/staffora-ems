package com.staffora.workforce;

public final class EmployeePiiRedactor {
    public String maskLastFour(String secretValue) {
        if (secretValue == null || secretValue.trim().isEmpty()) return "";
        String clean = secretValue.trim();
        if (clean.length() <= 4) return "****";
        return "*".repeat(clean.length() - 4) + clean.substring(clean.length() - 4);
    }
}
