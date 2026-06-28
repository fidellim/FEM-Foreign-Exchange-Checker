# FX Checker implementation notes

## Stack

- React + TypeScript on Vite
- Plain CSS with custom properties for the Figma design tokens
- Vitest + Testing Library setup for focused regression tests
- Frankfurter API endpoints from the challenge README

## API usage

- `/v1/currencies` populates the picker.
- `/v1/latest?from=USD&to=EUR` style requests drive conversion, compare rows, and ticker values.
- `/v1/{start}..{end}?from=USD&to=EUR` style requests drive the history chart.

The challenge README references the v2-style examples, but the live Frankfurter service currently returns data from the v1 `from`/`to` routes.

## Design approach

The Figma file has a design-system page and a design board with 1440, 768, and 375px frames. The CSS mirrors those breakpoints with a two-column desktop dashboard, a single-column tablet layout, and a compact mobile layout where tabs become a native select control.

The chart is implemented as responsive SVG so the neon line/area styling can be tuned closely to the Figma mockup without adding a large charting dependency.
