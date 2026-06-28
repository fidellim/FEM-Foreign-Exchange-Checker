import { convert } from '../lib/calculations';
import { formatMoney, formatNumber } from '../lib/format';
import type { CurrencyCode } from '../lib/types';
import { CurrencyButton } from './CurrencyButton';
import { Icon } from './Icon';

type ConverterCardProps = {
  amount: number;
  base: CurrencyCode;
  target: CurrencyCode;
  rate: number;
  isFavorite: boolean;
  onAmountChange: (amount: number) => void;
  onOpenPicker: (side: 'base' | 'target') => void;
  onSwap: () => void;
  onToggleFavorite: () => void;
  onLog: () => void;
};

export function ConverterCard({
  amount,
  base,
  target,
  rate,
  isFavorite,
  onAmountChange,
  onOpenPicker,
  onSwap,
  onToggleFavorite,
  onLog,
}: ConverterCardProps) {
  const result = convert(amount, rate);

  return (
    <section className="converter-card" aria-labelledby="converter-title">
      <h1 id="converter-title">Check the rate</h1>
      <div className="converter-body">
        <div className="converter-grid">
          <label className="amount-field">
            <span>Send</span>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(event) => onAmountChange(Number(event.target.value))}
              inputMode="decimal"
            />
          </label>
          <CurrencyButton code={base} label="Choose send currency" onClick={() => onOpenPicker('base')} />
          <button className="swap-button" type="button" onClick={onSwap} aria-label="Swap send and receive currencies">
            <Icon name="exchange" />
          </button>
          <label className="amount-field amount-field--readonly">
            <span>Receive</span>
            <output aria-live="polite">{formatMoney(result, target)}</output>
          </label>
          <CurrencyButton code={target} label="Choose receive currency" onClick={() => onOpenPicker('target')} />
        </div>
        <div className="converter-footer">
          <div className="rate-line">
            <span>Exchange rate</span>
            <strong>1 {base} = {formatNumber(rate, 4)} {target}</strong>
          </div>
          <div className="converter-actions">
            <button className={isFavorite ? 'ghost-button is-active' : 'ghost-button'} type="button" onClick={onToggleFavorite}>
              <Icon name={isFavorite ? 'star-filled' : 'star'} />
              {isFavorite ? 'Favorited' : 'Favorite'}
            </button>
            <button className="primary-button" type="button" onClick={onLog}>
              Log conversion
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
