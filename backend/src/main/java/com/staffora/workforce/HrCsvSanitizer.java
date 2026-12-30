package com.staffora.workforce;

public final class HrCsvSanitizer {
    public String escapeCell(String raw) {
        if (raw == null) return "\"\"";
        String val = raw;
        if (!val.isEmpty() && "=+-@\t\r".indexOf(val.charAt(0)) >= 0) {
            val = "'" + val;
        }
        return "\"" + val.replace("\"", "\"\"") + "\"";
    }
}
