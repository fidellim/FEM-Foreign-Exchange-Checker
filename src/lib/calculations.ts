import type { CurrencyCode, HistoryRates, RateMap } from './types';

export function convert(amount: number, rate?: number) {
  if (!Number.isFinite(amount) || !rate) return 0;
  return amount * rate;
}

export function getRate(rates: RateMap, target: CurrencyCode, base: CurrencyCode) {
  if (target === base) return 1;
  return rates[target] ?? 0;
}

export function getSeries(history: HistoryRates | null, target: CurrencyCode) {
  if (!history) return [];
  return Object.entries(history.rates)
    .map(([date, rates]) => ({ date, value: rates[target] }))
    .filter((point) => Number.isFinite(point.value))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getStats(series: { value: number }[]) {
  const open = series[0]?.value ?? 0;
  const last = series.at(-1)?.value ?? 0;
  const change = last - open;
  const percent = open ? (change / open) * 100 : 0;
  return { open, last, change, percent };
}
