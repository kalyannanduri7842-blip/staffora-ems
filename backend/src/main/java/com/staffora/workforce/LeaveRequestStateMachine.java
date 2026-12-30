package com.staffora.workforce;

import java.util.Map;
import java.util.Set;

public final class LeaveRequestStateMachine {
    private static final Map<String, Set<String>> GRAPH = Map.of(
        "PENDING", Set.of("APPROVED", "REJECTED", "WITHDRAWN"),
        "APPROVED", Set.of("CANCELLED_BY_HR"),
        "REJECTED", Set.of(),
        "WITHDRAWN", Set.of(),
        "CANCELLED_BY_HR", Set.of()
    );

    public boolean isLegalTransition(String current, String next) {
        if (current == null || next == null) return false;
        Set<String> targets = GRAPH.get(current.trim().toUpperCase());
        return targets != null && targets.contains(next.trim().toUpperCase());
    }
}
