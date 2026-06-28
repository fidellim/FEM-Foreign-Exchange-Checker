import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const latest = {
  amount: 1,
  base: 'USD',
  date: '2026-06-26',
  rates: {
    EUR: 0.86,
    GBP: 0.74,
    JPY: 144.21,
    CAD: 1.36,
    AUD: 1.52,
    CHF: 0.81,
    CNY: 7.18,
    INR: 86.2,
  },
};

const history = {
  amount: 1,
  base: 'USD',
  start_date: '2026-06-01',
  end_date: '2026-06-26',
  rates: {
    '2026-06-01': { EUR: 0.84 },
    '2026-06-12': { EUR: 0.85 },
    '2026-06-26': { EUR: 0.86 },
  },
};

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('/currencies')) {
          return Promise.resolve(Response.json({ USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', JPY: 'Japanese Yen' }));
        }
        if (url.includes('..')) {
          return Promise.resolve(Response.json(history));
        }
        return Promise.resolve(Response.json(latest));
      }),
    );
  });

  it('renders the default converter and async rate data', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /check the rate/i })).toBeInTheDocument();
    expect(await screen.findByText(/1 USD = 0.86 EUR/i)).toBeInTheDocument();
    expect(await screen.findAllByText('USD/EUR')).not.toHaveLength(0);
  });

  it('lets users toggle and persist the light theme', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const toggle = screen.getByRole('switch', { name: /use light theme/i });

    expect(container.firstElementChild).toHaveAttribute('data-theme', 'dark');

    await user.click(toggle);

    expect(container.firstElementChild).toHaveAttribute('data-theme', 'light');
    expect(window.localStorage.getItem('fx:theme')).toBe('"light"');
  });
});
