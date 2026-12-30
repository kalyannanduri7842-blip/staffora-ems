package com.staffora.workforce;

import java.util.HashSet;
import java.util.Map;
import java.util.Set;

public final class ManagerCycleDetector {
    public boolean createsCycle(long employeeId, long proposedManagerId, Map<Long, Long> currentManagers) {
        if (employeeId == proposedManagerId) return true;
        Set<Long> visited = new HashSet<>();
        visited.add(employeeId);
        Long cursor = proposedManagerId;
        while (cursor != null) {
            if (!visited.add(cursor)) return true;
            cursor = currentManagers == null ? null : currentManagers.get(cursor);
        }
        return false;
    }
}
