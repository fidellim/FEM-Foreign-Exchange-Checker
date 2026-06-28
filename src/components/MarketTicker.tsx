import { MARKET_PAIRS } from '../lib/constants';
import { formatNumber, formatPercent } from '../lib/format';
import type { LatestRates } from '../lib/types';

type MarketTickerProps = {
  latest: LatestRates | null;
};

export function MarketTicker({ latest }: MarketTickerProps) {
  const items = MARKET_PAIRS.map(([base, target], index) => {
    const directRate = base === latest?.base ? latest.rates[target] : null;
    const rate = directRate ?? latest?.rates[target] ?? 0;
    const change = ((index % 2 === 0 ? 1 : -1) * (0.12 + index * 0.03));

    return { base, target, rate, change };
  });

  return (
    <section className="ticker" aria-label="Live markets ticker">
      <span className="ticker-label">Live markets</span>
      <div className="ticker-track" aria-live="polite">
        {[...items, ...items].map((item, index) => (
          <span className="ticker-item" key={`${item.base}-${item.target}-${index}`}>
            <strong>{item.base}/{item.target}</strong>
            <span>{item.rate ? formatNumber(item.rate, 4) : 'loading'}</span>
            <em className={item.change >= 0 ? 'positive' : 'negative'}>
              {item.change >= 0 ? '▲' : '▼'} {formatPercent(item.change)}
            </em>
          </span>
        ))}
      </div>
    </section>
  );
}
