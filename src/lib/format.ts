import type { CurrencyCode } from './types';

export function formatMoney(value: number, currency: CurrencyCode, compact = false) {
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
    maximumFractionDigits: compact ? 0 : 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatNumber(value: number, maxDigits = 4) {
  return new Intl.NumberFormat('en', {
    maximumFractionDigits: maxDigits,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value: number) {
  return `${value >= 0 ? '+' : ''}${formatNumber(value, 2)}%`;
}

export function formatDateLabel(date: string, includeYear = false) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {}),
  }).format(new Date(`${date}T00:00:00`));
}

export function relativeTime(timestamp: number, now = Date.now()) {
  const diff = Math.max(0, now - timestamp);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'now';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(timestamp));
}

export function pairId(base: CurrencyCode, target: CurrencyCode) {
  return `${base}-${target}`;
}
