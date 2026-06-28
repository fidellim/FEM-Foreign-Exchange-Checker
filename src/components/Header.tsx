import type { ReactNode } from 'react';

type HeaderProps = {
  currencyCount: number;
  children: ReactNode;
};

export function Header({ currencyCount, children }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="brand-row">
        <a className="logo-link" href="/" aria-label="FX Checker home">
          <img src="/assets/images/logo.svg" alt="FX Checker" />
        </a>
        <p>Currencies · EOD · ECB data</p>
        <span className="count-pill">{currencyCount || '--'}</span>
      </div>
      {children}
    </header>
  );
}
