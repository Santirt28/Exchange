import { cleanCurrencies } from '../utils/currencies';
import { daysAgo } from '../utils/format';

// Free API, no key needed: https://github.com/fawazahmed0/exchange-api
const BASE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api';

// date is 'latest' or 'YYYY-MM-DD'
function buildUrl(date, path) {
  return `${BASE_URL}@${date}/v1/${path}`;
}

export async function getJSON(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

// Returns { USD: 'US Dollar', EUR: 'Euro', COP: 'Colombian Peso', ... }
export async function fetchCurrencies(signal) {
  const names = await getJSON(buildUrl('latest', 'currencies.json'), signal);
  return cleanCurrencies(names);
}

// Returns { date: '2026-12-06', rates: { EUR: 0.92, COP: 3513.79, ... } }
export async function fetchRates(base, signal, date = 'latest') {
  const code = base.toLowerCase();
  const data = await getJSON(buildUrl(date, `currencies/${code}.json`), signal);

  const rates = {};
  Object.entries(data[code]).forEach(([target, rate]) => {
    rates[target.toUpperCase()] = rate;
  });

  return { date: data.date, rates };
}

// The API gives one day per request, so we ask for a few days spread
// across the range and use them as the points of the chart.
export const HISTORY_POINTS = 15;

export async function fetchHistory(base, target, days, signal) {
  const dates = [];
  for (let i = HISTORY_POINTS - 1; i > 0; i--) {
    dates.push(daysAgo(Math.round((days * i) / (HISTORY_POINTS - 1))));
  }
  dates.push('latest');

  const results = await Promise.all(
    dates.map((date) => fetchRates(base, signal, date)),
  );

  return results.map((result) => ({
    date: result.date,
    value: result.rates[target],
  }));
}
