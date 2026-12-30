export function computeOnboardingProgress(mandatoryDone: number, mandatoryTotal: number, optionalDone: number, optionalTotal: number) {
  if (mandatoryTotal <= 0 || mandatoryDone > mandatoryTotal || optionalDone > optionalTotal || mandatoryDone < 0 || optionalDone < 0) {
    throw new Error('Invalid onboarding counts');
  }
  const pct = Number((((mandatoryDone + optionalDone) / (mandatoryTotal + optionalTotal)) * 100).toFixed(2));
  return { pct, dayOneReady: mandatoryDone === mandatoryTotal };
}
