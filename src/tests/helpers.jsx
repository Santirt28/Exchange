import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import App from '../App';
import { ExchangeProvider } from '../context/ExchangeContext';

const NAMES = {
  usd: 'US Dollar',
  eur: 'Euro',
  cop: 'Colombian Peso',
  mxn: 'Mexican Peso',
  btc: 'Bitcoin',
};

const USD_RATES = { eur: 0.92, cop: 3500, mxn: 19.8, btc: 0.00001 };

function jsonResponse(body) {
  return { ok: true, json: async () => body };
}

export function mockApi({ fail = false } = {}) {
  const fetchMock = vi.fn(async (url) => {
    if (fail) return { ok: false, status: 500 };
    if (url.endsWith('currencies.json')) return jsonResponse(NAMES);
    return jsonResponse({ date: '2026-12-07', usd: USD_RATES });
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function renderApp(url = '/') {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={[url]}>
      <ExchangeProvider>
        <App />
      </ExchangeProvider>
    </MemoryRouter>,
  );
  return user;
}

export async function chooseCurrency(user, label, search) {
  const input = await screen.findByLabelText(label);
  await user.click(input);
  await user.type(input, search);
  await user.keyboard('{Enter}');
}
