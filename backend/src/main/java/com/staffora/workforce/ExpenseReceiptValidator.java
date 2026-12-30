package com.staffora.workforce;

public final class ExpenseReceiptValidator {
    public boolean isValidReceipt(byte[] header, long sizeBytes) {
        if (header == null || sizeBytes <= 0 || sizeBytes > 5L * 1024L * 1024L) return false;
        boolean pdf = header.length >= 4 && header[0] == '%' && header[1] == 'P' && header[2] == 'D' && header[3] == 'F';
        boolean png = header.length >= 4 && (header[0] & 0xFF) == 0x89 && header[1] == 'P' && header[2] == 'N' && header[3] == 'G';
        boolean jpg = header.length >= 3 && (header[0] & 0xFF) == 0xFF && (header[1] & 0xFF) == 0xD8 && (header[2] & 0xFF) == 0xFF;
        return pdf || png || jpg;
    }
}
