import { useEffect, useState } from 'react';
import { fetchCurrencies, fetchHistory, fetchLatest } from '../lib/api';
import type { ChartRange, CurrencyCode, CurrencyMap, HistoryRates, LatestRates } from '../lib/types';

type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

const initialState = { data: null, loading: true, error: null };

export function useCurrencies() {
  const [state, setState] = useState<AsyncState<CurrencyMap>>(initialState);

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: null }));

    fetchCurrencies(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (controller.signal.aborted) return;
        setState({ data: null, loading: false, error: error.message });
      });

    return () => controller.abort();
  }, []);

  return state;
}

export function useLatestRates(base: CurrencyCode, symbols?: CurrencyCode[]) {
  const [state, setState] = useState<AsyncState<LatestRates>>(initialState);
  const symbolKey = symbols?.join(',');

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: null }));

    fetchLatest(base, symbols, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (controller.signal.aborted) return;
        setState((current) => ({ ...current, loading: false, error: error.message }));
      });

    return () => controller.abort();
  }, [base, symbolKey]);

  return state;
}

export function useHistoryRates(base: CurrencyCode, target: CurrencyCode, range: ChartRange) {
  const [state, setState] = useState<AsyncState<HistoryRates>>(initialState);

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: null }));

    fetchHistory(base, target, range, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (controller.signal.aborted) return;
        setState((current) => ({ ...current, loading: false, error: error.message }));
      });

    return () => controller.abort();
  }, [base, target, range]);

  return state;
}
