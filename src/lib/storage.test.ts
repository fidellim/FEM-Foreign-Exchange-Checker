import { beforeEach, describe, expect, it } from 'vitest';
import { readStorage, writeStorage } from './storage';

describe('storage helpers', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns fallback values when no item exists', () => {
    expect(readStorage('missing', ['USD'])).toEqual(['USD']);
  });

  it('round trips JSON values', () => {
    writeStorage('amount', 1000);
    expect(readStorage('amount', 0)).toBe(1000);
  });
});
