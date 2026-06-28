import { flagSrc } from '../lib/currency';
import type { CurrencyCode } from '../lib/types';

type FlagProps = {
  code: CurrencyCode;
};

export function Flag({ code }: FlagProps) {
  return <img className="flag" src={flagSrc(code)} alt="" aria-hidden="true" loading="lazy" />;
}
