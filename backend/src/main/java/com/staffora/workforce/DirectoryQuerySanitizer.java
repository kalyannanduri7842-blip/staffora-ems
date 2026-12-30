package com.staffora.workforce;

import java.util.Set;

public final class DirectoryQuerySanitizer {
    private static final Set<String> SAFE_SORTS = Set.of("fullName", "department", "hireDate", "employeeCode");

    public record SafePage(int page, int size, String sortBy) {}

    public SafePage sanitize(int requestedPage, int requestedSize, String requestedSort) {
        int page = Math.max(0, requestedPage);
        int size = Math.min(100, Math.max(1, requestedSize));
        String sort = requestedSort != null && SAFE_SORTS.contains(requestedSort.trim()) ? requestedSort.trim() : "fullName";
        return new SafePage(page, size, sort);
    }
}
