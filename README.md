# Currency Converter

A React app to convert between 150+ world currencies, check today's exchange rates, see how a currency moved over time, and save favorites and conversion history.

**Live demo:** https://santirt28.github.io/Exchange/

Rates come from the free [Fawaz Currency API](https://github.com/fawazahmed0/exchange-api) (no API key needed). I chose it because it covers almost every currency in the world.

## Features

### Core

- Converter
- Rates
- Currency detail
- History
- Favorites
- Not Found page
- Loading, error and empty states
- Form validation

### Stretch

- Searchable currency picker
- Live amount formatting
- Historical line chart (SVG, no library)
- Saved favorites and history (localStorage)
- API timeout and backup server
- Shareable URLs

## Screenshots

| Converter | Rates |
| --- | --- |
| ![Converter](docs/screenshots/converter.png) | ![Rates](docs/screenshots/rates.png) |

| Currency detail | History |
| --- | --- |
| ![Currency detail](docs/screenshots/detail.png) | ![History](docs/screenshots/history.png) |

| Not Found |
| --- |
| ![Not Found](docs/screenshots/not-found.png) |

## Tech stack

- React 19
- React Router 7
- Vite
- Vitest + React Testing Library
- Plain CSS

## Getting started

Requirements: Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/Santirt28/Exchange.git
cd Exchange
npm install
npm run dev
```

Open the link Vite prints in the terminal (usually `http://localhost:5173`).

## Project structure

```
src/
├── api/          currencyApi.js (fetch, timeout, backup server, cache)
├── context/      ExchangeContext.jsx + exchangeReducer.js
├── hooks/        useFetch.js, useExchange.js
├── components/   reusable UI (CurrencySelect, AmountInput, LineChart, ...)
├── pages/        one file per route
├── utils/        format, validate, stats, currencies
└── tests/        Vitest + React Testing Library
```

### Component tree

```
main.jsx
└── BrowserRouter
    └── ExchangeProvider (Context + useReducer)
        └── App
            ├── Navbar
            └── Routes
                ├── /                → ConverterPage
                ├── /rates           → RatesPage
                ├── /currency/:code  → CurrencyDetailPage
                ├── /history         → HistoryPage
                └── *                → NotFoundPage
```

`LoadingState`, `ErrorState` and `EmptyState` are shared by every page that loads data or can be empty.

## Decisions and tradeoffs

- **Context + useReducer instead of Redux:** favorites and history are the only global state, so a reducer is enough and adds no dependency.
- **localStorage for persistence:** no backend needed, but data stays in one browser only.
- **SVG chart instead of a chart library:** smaller bundle and full control of the design, but more code to maintain.
- **Timeout + backup server:** the free API can be slow or down, so each request stops after 5 seconds and tries the backup URL. If both fail, the user can wait up to 10 seconds before seeing the error.
- **Base currency in the URL:** pages can be shared and reloaded without losing the selection.
- **Currency list cached in memory:** the list of currencies is downloaded only once and reused by every page, so there are fewer requests. The cache is cleared when the page reloads.

## Testing

```bash
npm test
```

15 tests in `src/tests/`, all passing. They use a mocked API, so they don't need internet.

- `exchangeReducer.test.js`: history, favorites, most used pair
- `utils.test.js`: amount validation, formatting, chart stats
- `ConverterPage.test.jsx`: bad input shows errors, valid conversion works
- `RatesPage.test.jsx`: API error + "Try again", filter
- `routing.test.jsx`: unknown routes and currency codes show Not Found
- `currencyApi.test.js`: the chart still works when the API is missing a day

### Manual checklist

- [x] Converter: valid conversion shows result and rate date
- [x] Converter: empty, negative, text and 3+ decimals show an error
- [x] Converter: same currency in both fields shows an error
- [x] Rates: change base currency, filter by code and name
- [x] Currency detail: 30 days, 90 days and 1 year ranges load
- [x] Favorites: add and remove from converter, rates and detail
- [x] History: conversions are saved, clear history works
- [x] Reload the page: favorites and history are still there
- [x] `/abc` and `/currency/XYZ` show Not Found
- [x] Offline (DevTools → Network → Offline): error state and "Try again"
- [x] No errors in the browser console

## Reflection

I verified the app in two ways: 15 automated tests with a mocked API (`npm test`, all passing) and the manual checklist above, where I tested every page in the browser, bad input, unknown routes, offline mode and the console. The hardest bug was the API being very slow: pages took a long time to load and sometimes never answered. I fixed it by caching the currency list in memory so it downloads only once, adding a 5-second timeout with a backup server, and cancelling old requests in the `useEffect` cleanup. This taught me that an API can be slow or fail, so the app needs loading, error and retry states.

I now understand React much better: how custom hooks like `useFetch` keep logic in one place, how Context with a reducer shares state between pages without passing props through many levels, and how to split code into reusable components. About AI, I learned that it is a helper, not a replacement. Once I gave it an unclear prompt and it created many unnecessary files with repeated code; I rejected them and turned that code into one reusable `FavoriteButton` component. Now I write clearer prompts and review every answer until I can explain it.

## AI Use

AI (Claude) was used in this project to help plan the structure, design, code, bug fixes and tests. Every entry, with date, prompt, purpose, what AI produced, what I kept, changed or rejected, and what I learned, is in [`ai-use-log.json`](ai-use-log.json).

**Example of correcting AI output:** an unclear prompt made the AI create many unnecessary files with repeated code. I rejected them and turned the repeated code into one reusable `FavoriteButton` component.

## Credits

- Exchange rates: [Fawaz Currency API](https://github.com/fawazahmed0/exchange-api) by Fawaz Ahmed.
