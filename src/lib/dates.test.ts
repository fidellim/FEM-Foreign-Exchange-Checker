import { describe, expect, it } from 'vitest';
import { getHistoryWindow } from './dates';

describe('history date windows', () => {
  it('moves a Sunday end date back to the previous Friday', () => {
    expect(getHistoryWindow('1w', new Date('2026-06-28T12:00:00Z')).end).toBe('2026-06-26');
  });

  it('supports one month windows', () => {
    expect(getHistoryWindow('1m', new Date('2026-06-15T12:00:00Z')).start).toBe('2026-05-15');
  });
});
