import type { ReactNode } from 'react';
import type { Theme } from '../lib/types';

type HeaderProps = {
  currencyCount: number;
  theme: Theme;
  onThemeToggle: () => void;
  children: ReactNode;
};

export function Header({ currencyCount, theme, onThemeToggle, children }: HeaderProps) {
  const isLight = theme === 'light';

  return (
    <header className="site-header">
      <div className="brand-row">
        <a className="logo-link" href="/" aria-label="FX Checker home">
          <img src="/assets/images/logo.svg" alt="FX Checker" />
        </a>
        <div className="header-tools">
          <p>{currencyCount || '--'} currencies · EOD · ECB data</p>
          <button
            className="theme-toggle"
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label={`Use ${isLight ? 'dark' : 'light'} theme`}
            onClick={onThemeToggle}
          >
            <span aria-hidden="true">{isLight ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
      {children}
    </header>
  );
}
