package com.staffora.workforce;

public final class EmployeeBadgeCodec {
    public String formatId(int hireYear, int seq) {
        if (hireYear < 2000 || hireYear > 2099 || seq < 1 || seq > 99999) {
            throw new IllegalArgumentException("Invalid hireYear or sequence");
        }
        String digits = String.format("%04d%05d", hireYear, seq);
        return String.format("STF-%04d-%05d-%c", hireYear, seq, checkDigit(digits));
    }

    public boolean verifyId(String code) {
        if (code == null) return false;
        String norm = code.trim().toUpperCase();
        if (!norm.matches("^STF-\\d{4}-\\d{5}-[0-9X]$")) return false;
        String digits = norm.substring(4, 8) + norm.substring(9, 14);
        return checkDigit(digits) == norm.charAt(15);
    }

    private char checkDigit(String nineDigits) {
        int sum = 0;
        for (int i = 0; i < nineDigits.length(); i++) {
            sum += (nineDigits.charAt(i) - '0') * (10 - i);
        }
        int rem = sum % 11;
        return rem == 10 ? 'X' : (char) ('0' + rem);
    }
}
