package com.staffora.workforce;

import java.util.List;

public final class ShiftOverlapGuard {
    public record ShiftSlot(int startMin, int endMin) {}

    public boolean hasConflict(List<ShiftSlot> existing, ShiftSlot candidate) {
        if (candidate.startMin() < 0 || candidate.endMin() <= candidate.startMin() || candidate.endMin() > 1440) {
            throw new IllegalArgumentException("Invalid shift bounds");
        }
        if (existing == null) return false;
        for (ShiftSlot slot : existing) {
            if (candidate.startMin() < slot.endMin() && slot.startMin() < candidate.endMin()) {
                return true;
            }
        }
        return false;
    }
}
