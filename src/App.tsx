import { useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import { getRate, getSeries, getStats } from './lib/calculations';
import { COMPARE_CURRENCIES, DEFAULT_AMOUNT, DEFAULT_BASE, DEFAULT_TARGET, MARKET_PAIRS } from './lib/constants';
import { formatMoney, pairId } from './lib/format';
import type { AppTab, ChartRange, ConversionEntry, CurrencyCode, FavoritePair, Theme } from './lib/types';
import { useCurrencies, useHistoryRates, useLatestRates } from './hooks/useFrankfurter';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ComparePanel } from './components/ComparePanel';
import { ConverterCard } from './components/ConverterCard';
import { CurrencyPicker } from './components/CurrencyPicker';
import { FavoritesPanel } from './components/FavoritesPanel';
import { Header } from './components/Header';
import { HistoryPanel } from './components/HistoryPanel';
import { LogPanel } from './components/LogPanel';
import { MarketTicker } from './components/MarketTicker';
import { Tabs } from './components/Tabs';
import './styles.css';

type PickerSide = 'base' | 'target' | null;

const fallbackCurrencies = {
  USD: 'US Dollar',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',
  INR: 'Indian Rupee',
};

function App() {
  const [amount, setAmount] = useLocalStorage('fx:amount', DEFAULT_AMOUNT);
  const [base, setBase] = useLocalStorage<CurrencyCode>('fx:base', DEFAULT_BASE);
  const [target, setTarget] = useLocalStorage<CurrencyCode>('fx:target', DEFAULT_TARGET);
  const [activeTab, setActiveTab] = useLocalStorage<AppTab>('fx:tab', 'history');
  const [favorites, setFavorites] = useLocalStorage<FavoritePair[]>('fx:favorites', []);
  const [log, setLog] = useLocalStorage<ConversionEntry[]>('fx:log', []);
  const [theme, setTheme] = useLocalStorage<Theme>('fx:theme', 'dark');
  const [range, setRange] = useState<ChartRange>('1m');
  const [pickerSide, setPickerSide] = useState<PickerSide>(null);
  const [announcement, setAnnouncement] = useState('');

  const currenciesState = useCurrencies();
  const symbols = useMemo(() => Array.from(new Set([target, ...COMPARE_CURRENCIES])), [target]);
  const marketSymbols = useMemo(() => Array.from(new Set(MARKET_PAIRS.map(([, pairTarget]) => pairTarget))), []);
  const latestState = useLatestRates(base, symbols);
  const marketState = useLatestRates(DEFAULT_BASE, marketSymbols);
  const historyState = useHistoryRates(base, target, range);

  const currencies = currenciesState.data ?? fallbackCurrencies;
  const rates = latestState.data?.rates ?? {};
  const rate = getRate(rates, target, base);
  const series = getSeries(historyState.data, target);
  const stats = getStats(series);
  const favoriteIds = new Set(favorites.map((pair) => pair.id));
  const activeFavoriteId = pairId(base, target);
  const isFavorite = favoriteIds.has(activeFavoriteId);

  function toggleFavorite(pairBase = base, pairTarget = target) {
    const id = pairId(pairBase, pairTarget);
    setFavorites((current) => {
      const exists = current.some((pair) => pair.id === id);
      if (exists) return current.filter((pair) => pair.id !== id);
      return [{ id, base: pairBase, target: pairTarget, createdAt: Date.now() }, ...current];
    });
    setAnnouncement(`${pairBase} to ${pairTarget} ${favoriteIds.has(id) ? 'unpinned' : 'pinned'}.`);
  }

  function logConversion() {
    if (!amount || !rate) return;
    const result = amount * rate;
    setLog((current) => [
      {
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        base,
        target,
        amount,
        result,
        rate,
      },
      ...current.slice(0, 24),
    ]);
    setAnnouncement(`Logged ${formatMoney(amount, base)} to ${formatMoney(result, target)}.`);
  }

  function chooseCurrency(code: CurrencyCode) {
    if (pickerSide === 'base') setBase(code);
    if (pickerSide === 'target') setTarget(code);
  }

  function selectPair(nextBase: CurrencyCode, nextTarget: CurrencyCode) {
    setBase(nextBase);
    setTarget(nextTarget);
    setActiveTab('history');
  }

  const panel = {
    history: (
      <HistoryPanel
        base={base}
        target={target}
        range={range}
        series={series}
        stats={stats}
        loading={historyState.loading}
        error={historyState.error}
        onRangeChange={setRange}
      />
    ),
    compare: (
      <ComparePanel
        amount={amount}
        base={base}
        target={target}
        currencies={currencies}
        rates={rates}
        favorites={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    ),
    favorites: (
      <FavoritesPanel
        favorites={favorites}
        rates={rates}
        onSelect={selectPair}
        onRemove={(id) => setFavorites((current) => current.filter((pair) => pair.id !== id))}
      />
    ),
    log: (
      <LogPanel
        entries={log}
        onClear={() => setLog([])}
        onDelete={(id) => setLog((current) => current.filter((entry) => entry.id !== id))}
      />
    ),
  } satisfies Record<AppTab, ReactElement>;

  return (
    <div className="app" data-theme={theme}>
      <Header
        currencyCount={Object.keys(currencies).length}
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      >
        <MarketTicker latest={marketState.data} />
      </Header>
      <main className="dashboard">
        <ConverterCard
          amount={amount}
          base={base}
          target={target}
          rate={rate}
          isFavorite={isFavorite}
          onAmountChange={setAmount}
          onOpenPicker={setPickerSide}
          onSwap={() => {
            setBase(target);
            setTarget(base);
          }}
          onToggleFavorite={() => toggleFavorite()}
          onLog={logConversion}
        />
        <div className="workspace">
          <Tabs activeTab={activeTab} favoritesCount={favorites.length} logCount={log.length} onChange={setActiveTab} />
          {panel[activeTab]}
        </div>
      </main>
      {pickerSide ? (
        <CurrencyPicker
          title={pickerSide === 'base' ? 'Send currency' : 'Receive currency'}
          currencies={currencies}
          selected={pickerSide === 'base' ? base : target}
          side={pickerSide}
          onSelect={chooseCurrency}
          onClose={() => setPickerSide(null)}
        />
      ) : null}
      <div className="sr-only" aria-live="polite">{announcement}</div>
    </div>
  );
}

export default App;
