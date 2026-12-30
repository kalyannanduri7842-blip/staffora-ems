package com.staffora.workforce;

public final class DepartmentQuorumGuard {
    public record QuorumCheck(boolean safeToApprove, double projectedCoveragePct) {}

    public QuorumCheck evaluate(int totalActiveStaff, int alreadyOnLeave, int requestedConcurrent) {
        if (totalActiveStaff <= 0 || alreadyOnLeave < 0 || requestedConcurrent < 0) {
            throw new IllegalArgumentException("Invalid department counts");
        }
        int present = Math.max(0, totalActiveStaff - alreadyOnLeave - requestedConcurrent);
        double pct = Math.round(((double) present / totalActiveStaff) * 10000.0) / 100.0;
        return new QuorumCheck(pct >= 60.0, pct);
    }
}
