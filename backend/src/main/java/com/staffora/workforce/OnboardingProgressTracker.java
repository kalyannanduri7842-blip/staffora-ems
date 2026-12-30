package com.staffora.workforce;

public final class OnboardingProgressTracker {
    public record Progress(double pct, boolean dayOneReady) {}

    public Progress compute(int mandatoryDone, int mandatoryTotal, int optionalDone, int optionalTotal) {
        if (mandatoryTotal <= 0 || mandatoryDone < 0 || mandatoryDone > mandatoryTotal
            || optionalTotal < 0 || optionalDone < 0 || optionalDone > optionalTotal) {
            throw new IllegalArgumentException("Invalid onboarding counts");
        }
        int totalTasks = mandatoryTotal + optionalTotal;
        int doneTasks = mandatoryDone + optionalDone;
        double pct = Math.round(((double) doneTasks / totalTasks) * 10000.0) / 100.0;
        return new Progress(pct, mandatoryDone == mandatoryTotal);
    }
}
