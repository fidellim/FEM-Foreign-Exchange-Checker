import { formatMoney, relativeTime } from '../lib/format';
import type { ConversionEntry } from '../lib/types';
import { Icon } from './Icon';

type LogPanelProps = {
  entries: ConversionEntry[];
  onClear: () => void;
  onDelete: (id: string) => void;
};

export function LogPanel({ entries, onClear, onDelete }: LogPanelProps) {
  if (!entries.length) {
    return (
      <section className="panel empty-panel" id="log-panel" role="tabpanel" aria-labelledby="log-tab">
        <h2>No conversions logged yet</h2>
        <p>Every conversion is recorded here automatically when you tap Log conversion. Your log is private to this session and this browser.</p>
      </section>
    );
  }

  return (
    <section className="panel" id="log-panel" role="tabpanel" aria-labelledby="log-tab">
      <div className="list-heading">
        <div>
          <h2>Conversion log</h2>
          <p>{entries.length} logged</p>
        </div>
        <button className="clear-button" type="button" onClick={onClear}>Clear all</button>
      </div>
      <ul className="data-list log-list">
        {entries.map((entry) => (
          <li key={entry.id}>
            <time>{relativeTime(entry.createdAt)}</time>
            <div className="pair-button">
              <strong>{entry.base} → {entry.target}</strong>
              <span>{formatMoney(entry.amount, entry.base)} to {formatMoney(entry.result, entry.target)}</span>
            </div>
            <button className="icon-button" type="button" onClick={() => onDelete(entry.id)} aria-label="Delete conversion">
              <Icon name="delete" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
