import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { fetchCurrencies, fetchHistory } from '../api/currencyApi';
import CurrencySelect from '../components/CurrencySelect';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import FavoriteButton from '../components/FavoriteButton';
import LineChart from '../components/LineChart';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { useFetch } from '../hooks/useFetch';
import { formatRate } from '../utils/format';
import { getSeriesStats } from '../utils/stats';
import NotFoundPage from './NotFoundPage';

const RANGES = [
  { days: 30, label: '30 days', short: '30-day' },
  { days: 90, label: '90 days', short: '90-day' },
  { days: 365, label: '1 year', short: '1-year' },
];

export default function CurrencyDetailPage() {
  const code = useParams().code.toUpperCase();
  const [searchParams, setSearchParams] = useSearchParams();
  const base = (searchParams.get('base') || '').toUpperCase();
  const [range, setRange] = useState(RANGES[1]);

  const currencies = useFetch(fetchCurrencies, []);
  const names = currencies.data;
  const ready = Boolean(names?.[code] && names?.[base] && base !== code);

  const history = useFetch(
    ready ? (signal) => fetchHistory(base, code, range.days, signal) : null,
    [ready, base, code, range.days],
  );

  const stats = useMemo(() => getSeriesStats(history.data ?? []), [history.data]);

  if (currencies.loading) return <LoadingState label="Loading currencies..." />;
  if (currencies.error) return <ErrorState onRetry={currencies.retry} />;
  if (!names[code]) return <NotFoundPage />;

  return (
    <>
      <p className="breadcrumb">
        <Link to={base ? `/rates?base=${base}` : '/rates'} className="link">
          Rates
        </Link>{' '}
        / {code}
      </p>

      <PageHeader
        title={`${names[code]} (${code})`}
        subtitle={ready ? `Against ${names[base]}` : undefined}
      >
        {ready && stats && <FavoriteButton from={base} to={code} rate={stats.last.value} />}
      </PageHeader>

      <div className="detail-base">
        <CurrencySelect
          id="base"
          label="Compare against"
          value={names[base] ? base : ''}
          onChange={(next) => setSearchParams({ base: next })}
          currencies={names}
        />
      </div>

      {!ready && (
        <section className="card">
          <EmptyState
            text={
              base === code
                ? 'Choose a different currency to compare against.'
                : 'Choose a currency to compare against.'
            }
          />
        </section>
      )}

      {ready && history.loading && (
        <section className="card">
          <LoadingState label="Loading history..." />
        </section>
      )}

      {ready && history.error && (
        <section className="card">
          <ErrorState title="Couldn't load the history." onRetry={history.retry} />
        </section>
      )}

      {ready && !history.loading && stats && (
        <>
          <div className="stats-grid">
            <StatCard
              label="Today"
              value={formatRate(stats.last.value)}
              note={`1 ${base} in ${code}`}
            />
            <StatCard
              label={`${range.short} change`}
              value={`${Math.abs(stats.changePercent).toFixed(2)}%`}
              note={`from ${formatRate(stats.first.value)}`}
              trend={stats.changePercent >= 0 ? 'up' : 'down'}
            />
            <StatCard
              label={`${range.short} high`}
              value={formatRate(stats.high.value)}
              note={stats.high.date}
            />
            <StatCard
              label={`${range.short} low`}
              value={formatRate(stats.low.value)}
              note={stats.low.date}
            />
          </div>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">
                {base} → {code}
              </h2>
              <div className="range-buttons">
                {RANGES.map((option) => (
                  <button
                    key={option.days}
                    type="button"
                    className={option.days === range.days ? 'btn btn-active' : 'btn btn-outline'}
                    onClick={() => setRange(option)}
                    aria-pressed={option.days === range.days}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <LineChart points={history.data} label={`${base} to ${code}, last ${range.label}`} />

            <div className="chart-footer">
              <Link to={`/?from=${base}&to=${code}`} className="btn btn-primary">
                Convert {base} → {code}
              </Link>
            </div>
          </section>
        </>
      )}
    </>
  );
}
