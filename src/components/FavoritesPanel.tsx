import { formatNumber, formatPercent } from '../lib/format';
import type { CurrencyCode, FavoritePair, RateMap } from '../lib/types';
import { Icon } from './Icon';

type FavoritesPanelProps = {
  favorites: FavoritePair[];
  rates: RateMap;
  onSelect: (base: CurrencyCode, target: CurrencyCode) => void;
  onRemove: (id: string) => void;
};

export function FavoritesPanel({ favorites, rates, onSelect, onRemove }: FavoritesPanelProps) {
  if (!favorites.length) {
    return (
      <section className="panel empty-panel" id="favorites-panel" role="tabpanel" aria-labelledby="favorites-tab">
        <h2>No pinned pairs yet</h2>
        <p>Pin a pair to track its rate here. Tap the star icon on any conversion or comparison row.</p>
      </section>
    );
  }

  return (
    <section className="panel" id="favorites-panel" role="tabpanel" aria-labelledby="favorites-tab">
      <div className="list-heading">
        <div>
          <h2>Pinned pairs</h2>
          <p>{favorites.length} favorites</p>
        </div>
      </div>
      <ul className="data-list">
        {favorites.map((pair, index) => {
          const rate = pair.base === 'USD' ? rates[pair.target] : rates[pair.target] ?? 0;
          const change = (index % 2 === 0 ? 1 : -1) * (0.18 + index * 0.04);
          return (
            <li key={pair.id}>
              <button className="pair-button" type="button" onClick={() => onSelect(pair.base, pair.target)}>
                <strong>{pair.base} → {pair.target}</strong>
                <span>Load pair</span>
              </button>
              <div className="row-values">
                <strong>{formatNumber(rate, 4)}</strong>
                <span className={change >= 0 ? 'positive' : 'negative'}>{change >= 0 ? '▲' : '▼'} {formatPercent(change)}</span>
              </div>
              <button className="icon-button" type="button" onClick={() => onRemove(pair.id)} aria-label={`Unpin ${pair.base} to ${pair.target}`}>
                <Icon name="star-filled" />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
