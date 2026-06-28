import { describe, expect, it } from 'vitest';
import { filterCurrencies, getFlagCode } from './currency';

const currencies = {
  USD: 'US Dollar',
  EUR: 'Euro',
  JPY: 'Japanese Yen',
};

describe('currency helpers', () => {
  it('filters by code', () => {
    expect(filterCurrencies(currencies, 'jp')).toEqual([['JPY', 'Japanese Yen']]);
  });

  it('filters by name', () => {
    expect(filterCurrencies(currencies, 'euro')).toEqual([['EUR', 'Euro']]);
  });

  it('maps currency codes to bundled flag files', () => {
    expect(getFlagCode('USD')).toBe('us');
    expect(getFlagCode('EUR')).toBe('eu');
  });
});
