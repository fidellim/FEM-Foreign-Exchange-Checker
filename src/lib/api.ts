import { getHistoryWindow } from './dates';
import type { ChartRange, CurrencyCode, CurrencyMap, HistoryRates, LatestRates } from './types';

const API_URL = 'https://api.frankfurter.dev/v1';

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`Frankfurter request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export function fetchCurrencies(signal?: AbortSignal) {
  return request<CurrencyMap>('/currencies', signal);
}

export function fetchLatest(base: CurrencyCode, symbols?: CurrencyCode[], signal?: AbortSignal) {
  const params = new URLSearchParams({ from: base });
  if (symbols?.length) params.set('to', symbols.join(','));
  return request<LatestRates>(`/latest?${params.toString()}`, signal);
}

export function fetchHistory(base: CurrencyCode, target: CurrencyCode, range: ChartRange, signal?: AbortSignal) {
  const { start, end } = getHistoryWindow(range);
  const params = new URLSearchParams({ from: base, to: target });
  return request<HistoryRates>(`/${start}..${end}?${params.toString()}`, signal);
}
