# Frontend Mentor - FX Checker solution

This is a solution to the [FX Checker challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/foreign-exchange-currency-converter). The app converts currencies with live exchange-rate data, shows rate history, compares multiple currencies, and lets users save favorite pairs and conversion logs locally.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Features implemented](#features-implemented)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI collaboration](#ai-collaboration)
- [Running locally](#running-locally)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Enter an amount and see converted values update in real time.
- Pick send and receive currencies from a searchable picker grouped into popular and other currencies.
- See the live exchange rate for the active pair.
- Swap the send and receive currencies.
- Favorite currency pairs and load them again later.
- See an animated live markets ticker.
- View rate history in a line/area chart with 1D, 1W, 1M, 3M, 1Y, and 5Y ranges.
- Compare the send amount against multiple currencies.
- Log conversions, delete individual entries, and clear the full log.
- Persist favorites, conversion logs, active tab, amount, selected currencies, and theme preference in the browser.
- Switch between the dark-first design and a readable light theme.
- Navigate the interface with keyboard-friendly controls and visible focus states.

### Screenshot

![Screenshot of the completed FX Checker app](./assets/screenshot.png)

### Links

- Solution URL: [Solution Site](https://www.frontendmentor.io/solutions/fx-checker-using-react-typescript-yQthGm25NO)
- Live Site URL: [Live Site](https://fem-foreign-exchange-checker.netlify.app/)

## My process

### Built with

- Semantic HTML through React components
- React 19
- TypeScript
- Vite
- CSS custom properties
- CSS Grid and Flexbox
- Responsive layouts for desktop, tablet, and mobile
- SVG chart rendering without a charting dependency
- Frankfurter API for live and historical exchange-rate data
- `localStorage` for user preferences and saved data
- Vitest and Testing Library

### Features implemented

- **Converter:** real-time conversion, swap action, active-pair favorite toggle, and conversion logging.
- **Currency picker:** searchable dialog/dropdown with flags, grouped results, selected-state checks, Escape handling, and focus trapping.
- **Live markets:** animated marquee-style ticker with multiple USD pairs and reduced-motion support.
- **Rate history:** SVG line/area chart, range controls, open/last/change/% change stats, and cross-year x-axis labels.
- **Compare:** multi-currency comparison table with favorite pinning.
- **Favorites:** saved pairs that can be selected back into the converter.
- **Conversion log:** persisted log with individual delete and clear-all actions.
- **Themes:** persisted dark/light theme switch in the header.
- **Accessibility:** visible focus styles, semantic tabs/tab panels, live-region announcements, and keyboard-friendly controls.

### What I learned

This project was a good exercise in keeping a data-heavy UI maintainable without reaching for a larger framework or chart library. A few implementation choices stood out:

- Centralizing exchange-rate fetching in hooks kept the components focused on display and interaction.
- Using CSS custom properties made the dark-first design easier to extend into a light theme.
- A custom SVG chart was enough for the challenge requirements and avoided adding a heavy dependency.
- Persisted UI state needs the same care as visual state. Theme, favorites, logs, amount, selected currencies, and active tab all affect the user experience after refresh.
- The chart x-axis needed range-aware labels; including years only when visible ticks cross years keeps labels compact without becoming ambiguous.

### Continued development

Areas I would improve next:

- Add a hover/focus crosshair to the rate chart with exact date and value.
- Cache the last successful API response and show an offline/out-of-date state when the API is unavailable.
- Add CSV export for the conversion log.
- Persist the active currency pair in the URL for sharing/bookmarking.
- Add more end-to-end style interaction coverage for the picker, tabs, theme switch, and log actions.

### Useful resources

- [Frankfurter API documentation](https://frankfurter.dev/) - Used for currency lists, latest rates, and historical time-series data.
- [MDN: ARIA tab role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tab_role) - Helpful when checking the tab and tab panel semantics.
- [MDN: Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties) - Useful for structuring the dark and light theme tokens.
- [Testing Library docs](https://testing-library.com/docs/) - Used for user-facing React tests.

### AI collaboration

AI assistance was used during implementation for code review, iteration planning, visual alignment against the Figma design, accessibility checks, and focused regression improvements. The final code was verified with the project test and build scripts.

## Running locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Build for production:

```bash
npm run build
```

## Author

- Website - [Fidel Lim](https://fidellim-portfolio.netlify.app/)
- Frontend Mentor - [@fidellim](https://www.frontendmentor.io/profile/fidellim)
- Github - [@fidellim](https://github.com/fidellim)
