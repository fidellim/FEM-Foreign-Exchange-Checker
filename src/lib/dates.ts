import type { ChartRange } from './types';

const DAY = 24 * 60 * 60 * 1000;

export function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function getHistoryWindow(range: ChartRange, now = new Date()) {
  const end = new Date(now);
  const start = new Date(now);

  if (range === '1d') start.setDate(start.getDate() - 2);
  if (range === '1w') start.setDate(start.getDate() - 7);
  if (range === '1m') start.setMonth(start.getMonth() - 1);
  if (range === '3m') start.setMonth(start.getMonth() - 3);
  if (range === '1y') start.setFullYear(start.getFullYear() - 1);
  if (range === '5y') start.setFullYear(start.getFullYear() - 5);

  if (end.getDay() === 0) end.setTime(end.getTime() - 2 * DAY);
  if (end.getDay() === 6) end.setTime(end.getTime() - DAY);

  return { start: toIsoDate(start), end: toIsoDate(end) };
}
