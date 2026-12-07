import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchCurrencies, fetchRates } from '../api/currencyApi';
import CurrencySelect from '../components/CurrencySelect';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import FavoriteButton from '../components/FavoriteButton';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import { useFetch } from '../hooks/useFetch';
import { matchesCurrency } from '../utils/currencies';
import { formatRate } from '../utils/format';

export default function RatesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const base = searchParams.get('base') || '';
  const [query, setQuery] = useState('');

  const currencies = useFetch(fetchCurrencies, []);
  const rates = useFetch(base ? (signal) => fetchRates(base, signal) : null, [base]);

  const allRows = useMemo(() => {
    if (!currencies.data || !rates.data) return [];
    return Object.entries(currencies.data)
      .filter(([code]) => code !== base && rates.data.rates[code] !== undefined)
      .map(([code, name]) => ({ code, name, rate: rates.data.rates[code] }));
  }, [currencies.data, rates.data, base]);

  const rows = allRows.filter((row) => matchesCurrency(row.code, row.name, query));

  function retry() {
    if (currencies.error) currencies.retry();
    if (rates.error) rates.retry();
  }

  return (
    <>
      <PageHeader
        title="Exchange rates"
        subtitle="How much 1 unit of the base currency buys today."
      />

      <section className="card">
        {currencies.loading && <LoadingState label="Loading currencies..." />}
        {(currencies.error || rates.error) && <ErrorState onRetry={retry} />}

        {currencies.data && (
          <div className="toolbar">
            <CurrencySelect
              id="base"
              label="Base currency"
              value={base}
              onChange={(code) => setSearchParams({ base: code })}
              currencies={currencies.data}
            />
            <div className="field">
              <label htmlFor="filter">Filter currencies</label>
              <input
                id="filter"
                className="input"
                placeholder="Search by code or name..."
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            {rates.data && (
              <p className="hint toolbar-count">
                {rows.length} of {allRows.length} currencies · {rates.data.date}
              </p>
            )}
          </div>
        )}

        {currencies.data && !base && (
          <EmptyState text="Choose a base currency to see today's rates." />
        )}

        {base && rates.loading && <LoadingState />}

        {rates.data && !rates.loading && rows.length === 0 && (
          <EmptyState text={`No currencies match "${query}".`} />
        )}

        {rates.data && !rates.loading && rows.length > 0 && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Currency</th>
                  <th className="num">1 {base} =</th>
                  <th className="center">Favorite</th>
                  <th>
                    <span className="sr-only">Chart</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.code}>
                    <td>
                      <strong>{row.code}</strong>
                    </td>
                    <td>{row.name}</td>
                    <td className="num">{formatRate(row.rate)}</td>
                    <td className="center">
                      <FavoriteButton from={base} to={row.code} rate={row.rate} showLabel={false} />
                    </td>
                    <td>
                      <Link to={`/currency/${row.code}?base=${base}`} className="link">
                        View chart →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
