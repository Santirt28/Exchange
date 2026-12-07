import { cleanCurrencies } from '../utils/currencies';
import { daysAgo } from '../utils/format';

const SERVERS = [
  (date, path) => `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/${path}`,
  (date, path) => `https://${date}.currency-api.pages.dev/v1/${path}`,
];

const TIMEOUT_MS = 5000;

async function getJSON(url, signal) {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);

  const cancel = () => controller.abort();
  signal?.addEventListener('abort', cancel);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    if (timedOut) throw new Error('The server took too long to answer');
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}

async function fetchFromApi(date, path, signal) {
  let lastError;
  for (const buildUrl of SERVERS) {
    try {
      return await getJSON(buildUrl(date, path), signal);
    } catch (error) {
      if (signal?.aborted) throw error;
      lastError = error;
    }
  }
  throw lastError;
}

let cachedCurrencies = null;

export async function fetchCurrencies(signal) {
  if (cachedCurrencies) return cachedCurrencies;

  const names = await fetchFromApi('latest', 'currencies.json', signal);
  cachedCurrencies = cleanCurrencies(names);
  return cachedCurrencies;
}

export async function fetchRates(base, signal, date = 'latest') {
  const code = base.toLowerCase();
  const data = await fetchFromApi(date, `currencies/${code}.json`, signal);

  const rates = {};
  Object.entries(data[code]).forEach(([target, rate]) => {
    rates[target.toUpperCase()] = rate;
  });

  return { date: data.date, rates };
}

const HISTORY_POINTS = 15;

export async function fetchHistory(base, target, days, signal) {
  const dates = [];
  for (let i = HISTORY_POINTS - 1; i > 0; i--) {
    dates.push(daysAgo(Math.round((days * i) / (HISTORY_POINTS - 1))));
  }
  dates.push('latest');

  const results = await Promise.all(
    dates.map((date) => fetchRates(base, signal, date)),
  );

  return results
    .map((result) => ({ date: result.date, value: result.rates[target] }))
    .filter((point) => point.value !== undefined);
}
