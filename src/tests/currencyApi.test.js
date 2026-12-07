import { vi } from 'vitest';
import { fetchHistory } from '../api/currencyApi';

// Fake API: `isMissing(date)` decides which dates return 404 (like a day the API skipped).
function stubFetch(isMissing) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url) => {
      const date = url.match(/currency-api@([^/]+)/)[1];
      if (isMissing(date)) return { ok: false, status: 404 };
      return { ok: true, json: async () => ({ date, usd: { eur: 0.9 } }) };
    }),
  );
}

test('fetchHistory skips a day the API is missing instead of failing the chart', async () => {
  let firstDate = null;
  stubFetch((date) => {
    firstDate ??= date;
    return date === firstDate;
  });

  const points = await fetchHistory('USD', 'EUR', 30);

  expect(points).toHaveLength(14); // 15 dates requested, 1 missing
  expect(points.some((point) => point.date === firstDate)).toBe(false);
  // The missing day is not retried on the backup server (that caused the CORS error).
  expect(fetch.mock.calls.some(([url]) => url.includes('pages.dev'))).toBe(false);
});

test('fetchHistory shows an error when there is not enough data for a chart', async () => {
  stubFetch((date) => date !== 'latest');

  await expect(fetchHistory('USD', 'EUR', 30)).rejects.toThrow();
});
