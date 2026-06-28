import type { AppTab, ChartRange, CurrencyCode } from './types';

export const DEFAULT_BASE: CurrencyCode = 'USD';
export const DEFAULT_TARGET: CurrencyCode = 'EUR';
export const DEFAULT_AMOUNT = 1000;

export const POPULAR_CURRENCIES = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'AUD',
  'CAD',
  'CHF',
  'CNY',
  'HKD',
  'NZD',
  'SGD',
  'INR',
] as const;

export const COMPARE_CURRENCIES = ['EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'INR'] as const;

export const MARKET_PAIRS = [
  ['USD', 'EUR'],
  ['USD', 'GBP'],
  ['USD', 'JPY'],
  ['USD', 'CHF'],
  ['USD', 'AUD'],
  ['USD', 'CAD'],
  ['USD', 'NZD'],
  ['USD', 'SGD'],
  ['USD', 'INR'],
  ['USD', 'CNY'],
  ['USD', 'HKD'],
  ['USD', 'MXN'],
  ['USD', 'BRL'],
  ['USD', 'ZAR'],
] as const;

export const CHART_RANGES: ChartRange[] = ['1d', '1w', '1m', '3m', '1y', '5y'];

export const TABS: { id: AppTab; label: string }[] = [
  { id: 'history', label: 'History' },
  { id: 'compare', label: 'Compare' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'log', label: 'Log' },
];

export const FLAG_OVERRIDES: Record<string, string> = {
  EUR: 'eu',
  GBP: 'gb',
  USD: 'us',
  JPY: 'jp',
  CNY: 'cn',
  CHF: 'ch',
  AUD: 'au',
  CAD: 'ca',
  NZD: 'nz',
  INR: 'in',
  HKD: 'hk',
  SGD: 'sg',
  ZAR: 'za',
  BRL: 'br',
  MXN: 'mx',
  KRW: 'kr',
  SEK: 'se',
  NOK: 'no',
  DKK: 'dk',
  PLN: 'pl',
  CZK: 'cz',
  HUF: 'hu',
  TRY: 'tr',
  THB: 'th',
  MYR: 'my',
  IDR: 'id',
  PHP: 'ph',
  VND: 'vn',
};
