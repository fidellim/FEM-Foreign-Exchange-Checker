import { COMPARE_CURRENCIES } from '../lib/constants';
import { flagSrc, getCurrencyName } from '../lib/currency';
import { formatMoney, formatNumber } from '../lib/format';
import type { CurrencyCode, CurrencyMap, RateMap } from '../lib/types';
import { Icon } from './Icon';

type ComparePanelProps = {
  amount: number;
  base: CurrencyCode;
  target: CurrencyCode;
  currencies: CurrencyMap;
  rates: RateMap;
  favorites: Set<string>;
  onToggleFavorite: (base: CurrencyCode, target: CurrencyCode) => void;
};

export function ComparePanel({ amount, base, target, currencies, rates, favorites, onToggleFavorite }: ComparePanelProps) {
  const targets = COMPARE_CURRENCIES.filter((code) => code !== base).slice(0, 8);

  if (!amount) {
    return (
      <section className="panel empty-panel" id="compare-panel" role="tabpanel" aria-labelledby="compare-tab">
        <h2>No comparison available</h2>
        <p>Enter an amount in Send above to see what your money is worth in other currencies.</p>
      </section>
    );
  }

  return (
    <section className="panel" id="compare-panel" role="tabpanel" aria-labelledby="compare-tab">
      <div className="list-heading">
        <div>
          <h2>Multi-currency</h2>
          <p>{formatNumber(amount, 0)} from {base}</p>
        </div>
        <span>{targets.length} pairs</span>
      </div>
      <ul className="data-list">
        {targets.map((code) => {
          const rate = code === base ? 1 : rates[code] ?? 0;
          const favoriteId = `${base}-${code}`;
          return (
            <li key={code} className={code === target ? 'is-highlighted' : ''}>
              <div className="currency-summary">
                <img className="flag" src={flagSrc(code)} alt="" aria-hidden="true" />
                <strong>{code}</strong>
                <span>{getCurrencyName(code, currencies)}</span>
              </div>
              <div className="row-values">
                <strong>{formatMoney(amount * rate, code)}</strong>
                <span>@ {formatNumber(rate, 4)}</span>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => onToggleFavorite(base, code)}
                aria-pressed={favorites.has(favoriteId)}
                aria-label={`${favorites.has(favoriteId) ? 'Unpin' : 'Pin'} ${base} to ${code}`}
              >
                <Icon name={favorites.has(favoriteId) ? 'star-filled' : 'star'} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
