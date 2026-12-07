import { screen } from '@testing-library/react';
import { mockApi, renderApp } from './helpers';

describe('Rates page', () => {
  test('shows an error with Try again when the API fails, and recovers on retry', async () => {
    mockApi({ fail: true });
    const user = renderApp('/rates?base=USD');

    expect(await screen.findByText("Couldn't load exchange rates.")).toBeInTheDocument();

    mockApi();
    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('table')).toBeInTheDocument();
    expect(screen.queryByText("Couldn't load exchange rates.")).not.toBeInTheDocument();
  });

  test('lists official currencies only and filters them by name', async () => {
    mockApi();
    const user = renderApp('/rates?base=USD');

    await screen.findByRole('table');
    expect(screen.queryByText('BTC')).not.toBeInTheDocument();
    expect(screen.getByText('3 of 3 currencies · 2026-12-07')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Filter currencies'), 'peso');

    const rows = screen.getAllByRole('row').slice(1);
    expect(rows.map((row) => row.cells[0].textContent)).toEqual(['COP', 'MXN']);
  });
});
