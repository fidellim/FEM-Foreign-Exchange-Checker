export type CurrencyCode = string;

export type CurrencyMap = Record<CurrencyCode, string>;

export type RateMap = Record<CurrencyCode, number>;

export type LatestRates = {
  amount: number;
  base: CurrencyCode;
  date: string;
  rates: RateMap;
};

export type HistoryRates = {
  amount: number;
  base: CurrencyCode;
  start_date: string;
  end_date: string;
  rates: Record<string, RateMap>;
};

export type ChartRange = '1d' | '1w' | '1m' | '3m' | '1y' | '5y';

export type AppTab = 'history' | 'compare' | 'favorites' | 'log';

export type Theme = 'dark' | 'light';

export type FavoritePair = {
  id: string;
  base: CurrencyCode;
  target: CurrencyCode;
  createdAt: number;
};

export type ConversionEntry = {
  id: string;
  createdAt: number;
  base: CurrencyCode;
  target: CurrencyCode;
  amount: number;
  result: number;
  rate: number;
};
