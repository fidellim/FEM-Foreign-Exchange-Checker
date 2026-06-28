import { FLAG_OVERRIDES } from './constants';
import type { CurrencyCode, CurrencyMap } from './types';

export function getFlagCode(code: CurrencyCode) {
  return FLAG_OVERRIDES[code] ?? code.slice(0, 2).toLowerCase();
}

export function flagSrc(code: CurrencyCode) {
  return `/assets/images/flags/${getFlagCode(code)}.webp`;
}

export function getCurrencyName(code: CurrencyCode, currencies: CurrencyMap) {
  return currencies[code] ?? code;
}

export function sortCurrencies(currencies: CurrencyMap) {
  return Object.entries(currencies).sort(([aCode, aName], [bCode, bName]) => {
    if (aCode === 'USD') return -1;
    if (bCode === 'USD') return 1;
    return aName.localeCompare(bName);
  });
}

export function filterCurrencies(currencies: CurrencyMap, query: string) {
  const normalized = query.trim().toLowerCase();
  const entries = sortCurrencies(currencies);
  if (!normalized) return entries;

  return entries.filter(([code, name]) => {
    return code.toLowerCase().includes(normalized) || name.toLowerCase().includes(normalized);
  });
}
