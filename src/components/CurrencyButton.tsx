import { Flag } from './Flag';
import { Icon } from './Icon';
import type { CurrencyCode } from '../lib/types';

type CurrencyButtonProps = {
  code: CurrencyCode;
  label: string;
  onClick: () => void;
};

export function CurrencyButton({ code, label, onClick }: CurrencyButtonProps) {
  return (
    <button className="currency-button" type="button" onClick={onClick} aria-label={label}>
      <Flag code={code} />
      <span>{code}</span>
      <Icon name="chevron-down" />
    </button>
  );
}
