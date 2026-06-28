import { TABS } from '../lib/constants';
import type { AppTab } from '../lib/types';

type TabsProps = {
  activeTab: AppTab;
  favoritesCount: number;
  logCount: number;
  onChange: (tab: AppTab) => void;
};

export function Tabs({ activeTab, favoritesCount, logCount, onChange }: TabsProps) {
  return (
    <div className="tabs-shell">
      <label className="mobile-tab-select">
        <span className="sr-only">Choose panel</span>
        <select value={activeTab} onChange={(event) => onChange(event.target.value as AppTab)}>
          {TABS.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.label}
            </option>
          ))}
        </select>
      </label>
      <div className="tab-list" role="tablist" aria-label="FX Checker sections">
        {TABS.map((tab) => {
          const badge = tab.id === 'favorites' ? favoritesCount : tab.id === 'log' ? logCount : null;
          return (
            <button
              key={tab.id}
              id={`${tab.id}-tab`}
              className={activeTab === tab.id ? 'tab-button is-active' : 'tab-button'}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => onChange(tab.id)}
            >
              {tab.label}
              {badge ? <span>{badge}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
