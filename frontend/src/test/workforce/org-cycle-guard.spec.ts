import { describe, expect, it } from 'vitest';
import { createsManagerCycle } from '../../services/workforce/org-cycle-guard';

describe('createsManagerCycle', () => {
  it('detects direct and transitive reporting loops', () => {
    const map = { 2: 1, 3: 2 };
    expect(createsManagerCycle(1, 3, map)).toBe(true);
    expect(createsManagerCycle(4, 3, map)).toBe(false);
  });
});
