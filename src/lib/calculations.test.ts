import { describe, expect, it } from 'vitest';
import { convert, getRate, getStats } from './calculations';

describe('currency calculations', () => {
  it('converts an amount with the supplied rate', () => {
    expect(convert(1000, 0.85)).toBe(850);
  });

  it('uses 1 as the rate when base and target match', () => {
    expect(getRate({ EUR: 0.9 }, 'USD', 'USD')).toBe(1);
  });

  it('derives chart stats from ordered points', () => {
    const stats = getStats([{ value: 1.1 }, { value: 1.25 }]);

    expect(stats.open).toBe(1.1);
    expect(stats.last).toBe(1.25);
    expect(stats.change).toBeCloseTo(0.15);
    expect(stats.percent).toBeCloseTo(13.64);
  });
});
