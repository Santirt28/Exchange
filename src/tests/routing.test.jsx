import { screen } from '@testing-library/react';
import { mockApi, renderApp } from './helpers';

describe('Routing', () => {
  test('shows the Not Found page for an unknown route', () => {
    mockApi();
    renderApp('/this-page-does-not-exist');

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText('/this-page-does-not-exist')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Converter' })).toHaveAttribute('href', '/');
  });

  test('shows the Not Found page for a currency code that does not exist', async () => {
    mockApi();
    renderApp('/currency/XYZ?base=USD');

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText('/currency/XYZ')).toBeInTheDocument();
  });
});
