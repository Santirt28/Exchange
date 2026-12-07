import { screen } from '@testing-library/react';
import { chooseCurrency, mockApi, renderApp } from './helpers';

describe('Converter page', () => {
  test('shows validation errors and does not convert bad input', async () => {
    const fetchMock = mockApi();
    const user = renderApp('/');

    const amount = await screen.findByLabelText('Amount');
    await user.clear(amount);
    await user.type(amount, '-50');
    await user.click(screen.getByRole('button', { name: 'Convert' }));

    expect(screen.getByText('Amount must be greater than 0.')).toBeInTheDocument();
    expect(screen.getByText('Choose both currencies.')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test('converts a valid amount, shows the result and saves it to history', async () => {
    mockApi();
    const user = renderApp('/');

    const amount = await screen.findByLabelText('Amount');
    await user.clear(amount);
    await user.type(amount, '100');
    await chooseCurrency(user, 'From', 'usd');
    await chooseCurrency(user, 'To', 'colombian');
    await user.click(screen.getByRole('button', { name: 'Convert' }));

    expect(await screen.findByText('350,000.00 COP')).toBeInTheDocument();
    expect(screen.getByText('1 USD = 3,500.00 COP · 1 COP = 0.00029 USD')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /History/ })).toHaveTextContent('1');
  });
});
