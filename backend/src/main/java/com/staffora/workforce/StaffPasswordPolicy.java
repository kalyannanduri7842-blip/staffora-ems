package com.staffora.workforce;

public final class StaffPasswordPolicy {
    public boolean isCompliant(String password, String email) {
        if (password == null || password.length() < 10) return false;
        boolean hasUp = false, hasLow = false, hasDig = false, hasSym = false;
        for (char c : password.toCharArray()) {
            if (Character.isUpperCase(c)) hasUp = true;
            else if (Character.isLowerCase(c)) hasLow = true;
            else if (Character.isDigit(c)) hasDig = true;
            else hasSym = true;
        }
        if (!(hasUp && hasLow && hasDig && hasSym)) return false;
        if (email != null && email.contains("@")) {
            String local = email.substring(0, email.indexOf('@')).toLowerCase();
            if (local.length() >= 3 && password.toLowerCase().contains(local)) return false;
        }
        return true;
    }
}
