import { CHART_RANGES } from '../lib/constants';
import { formatNumber, formatPercent } from '../lib/format';
import type { ChartRange, CurrencyCode } from '../lib/types';
import { RateChart } from './RateChart';

type HistoryPanelProps = {
  base: CurrencyCode;
  target: CurrencyCode;
  range: ChartRange;
  series: { date: string; value: number }[];
  stats: { open: number; last: number; change: number; percent: number };
  loading: boolean;
  error: string | null;
  onRangeChange: (range: ChartRange) => void;
};

export function HistoryPanel({ base, target, range, series, stats, loading, error, onRangeChange }: HistoryPanelProps) {
  return (
    <section className="history-panel" id="history-panel" role="tabpanel" aria-labelledby="history-tab">
      <div className="history-controls">
        <div className="stats-grid" aria-label={`${base} to ${target} range statistics`}>
          <Stat label="Open" value={formatNumber(stats.open, 4)} />
          <Stat label="Last" value={loading ? 'Loading' : formatNumber(stats.last, 4)} />
          <Stat label="Change" value={`${stats.change >= 0 ? '+' : ''}${formatNumber(stats.change, 4)}`} trend={stats.change} />
          <Stat label="% change" value={`${stats.percent >= 0 ? '▲' : '▼'} ${formatPercent(stats.percent)}`} trend={stats.percent} />
        </div>
        <div className="range-group" aria-label="Date range selector">
          {CHART_RANGES.map((item) => (
            <button
              key={item}
              className={item === range ? 'range-button is-active' : 'range-button'}
              type="button"
              aria-pressed={item === range}
              aria-label={`Show ${item} rate history`}
              onClick={() => onRangeChange(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="panel chart-panel">
        <div className="panel-toolbar">
          <h2>{base}/{target}</h2>
          <p>{formatNumber(stats.last, 4)} · ECB latest</p>
        </div>
        {error ? (
          <div className="chart-empty">
            <strong>No chart data available</strong>
            <span>We couldn't load rate history for {base}/{target} right now. This usually clears up in a minute.</span>
          </div>
        ) : (
          <RateChart series={series} />
        )}
      </div>
    </section>
  );
}

function Stat({ label, value, trend }: { label: string; value: string; trend?: number }) {
  const className = trend === undefined ? '' : trend >= 0 ? 'positive' : 'negative';
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong className={className}>{value}</strong>
    </article>
  );
}
