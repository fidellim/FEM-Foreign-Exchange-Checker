import { useEffect, useMemo, useRef, useState } from 'react';
import { POPULAR_CURRENCIES } from '../lib/constants';
import { filterCurrencies, getCurrencyName } from '../lib/currency';
import type { CurrencyCode, CurrencyMap } from '../lib/types';
import { Flag } from './Flag';
import { Icon } from './Icon';

type CurrencyPickerProps = {
  title: string;
  currencies: CurrencyMap;
  selected: CurrencyCode;
  onSelect: (code: CurrencyCode) => void;
  onClose: () => void;
};

export function CurrencyPicker({ title, currencies, selected, onSelect, onClose }: CurrencyPickerProps) {
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const filtered = useMemo(() => filterCurrencies(currencies, query), [currencies, query]);
  const popular = filtered.filter(([code]) => POPULAR_CURRENCIES.includes(code as (typeof POPULAR_CURRENCIES)[number]));
  const other = filtered.filter(([code]) => !POPULAR_CURRENCIES.includes(code as (typeof POPULAR_CURRENCIES)[number]));

  useEffect(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('disabled') && element.offsetParent !== null);

      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  function choose(code: CurrencyCode) {
    onSelect(code);
    onClose();
  }

  return (
    <div className="picker-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        className="currency-picker"
        role="dialog"
        aria-modal="true"
        aria-labelledby="currency-picker-title"
        ref={dialogRef}
      >
        <div className="picker-top">
          <h2 id="currency-picker-title">{title}</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close currency picker">
            ×
          </button>
        </div>
        <label className="search-field">
          <Icon name="search" />
          <span className="sr-only">Search currencies</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search currencies..."
            autoFocus
          />
        </label>
        <CurrencyGroup title="Popular" count={popular.length} items={popular} selected={selected} onSelect={choose} currencies={currencies} />
        <CurrencyGroup title="Other currencies" count={other.length} items={other} selected={selected} onSelect={choose} currencies={currencies} />
      </div>
    </div>
  );
}

type CurrencyGroupProps = {
  title: string;
  count: number;
  items: [CurrencyCode, string][];
  selected: CurrencyCode;
  onSelect: (code: CurrencyCode) => void;
  currencies: CurrencyMap;
};

function CurrencyGroup({ title, count, items, selected, onSelect, currencies }: CurrencyGroupProps) {
  if (!items.length) return null;

  return (
    <section className="currency-group">
      <div className="group-heading">
        <h3>{title}</h3>
        <span>{count}</span>
      </div>
      <ul>
        {items.map(([code]) => (
          <li key={code}>
            <button
              className="currency-row"
              type="button"
              onClick={() => onSelect(code)}
              aria-pressed={selected === code}
            >
              <Flag code={code} />
              <strong>{code}</strong>
              <span>{getCurrencyName(code, currencies)}</span>
              {selected === code ? <Icon name="check" /> : null}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
