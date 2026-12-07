import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchCurrencies, fetchRates } from '../api/currencyApi';
import AmountInput from '../components/AmountInput';
import ConversionResult from '../components/ConversionResult';
import CurrencySelect from '../components/CurrencySelect';
import ErrorState from '../components/ErrorState';
import FavoritesPanel from '../components/FavoritesPanel';
import LoadingState from '../components/LoadingState';
import PageHeader from '../components/PageHeader';
import RecentPanel from '../components/RecentPanel';
import { useExchange } from '../hooks/useExchange';
import { useFetch } from '../hooks/useFetch';
import { validateAmount } from '../utils/validate';

export default function ConverterPage() {
  const [searchParams] = useSearchParams();
  const currencies = useFetch(fetchCurrencies, []);
  const { addConversion, isFavorite, toggleFavorite } = useExchange();

  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState(searchParams.get('from') || '');
  const [to, setTo] = useState(searchParams.get('to') || '');
  const [errors, setErrors] = useState({});

  const [result, setResult] = useState(null);
  const [converting, setConverting] = useState(false);
  const [convertError, setConvertError] = useState('');

  function handleSwap() {
    setFrom(to);
    setTo(from);
  }

  function handleSelectFavorite(favFrom, favTo) {
    setFrom(favFrom);
    setTo(favTo);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    const amountError = validateAmount(amount);
    if (amountError) newErrors.amount = amountError;
    if (!from || !to) newErrors.pair = 'Choose both currencies.';
    else if (from === to) newErrors.pair = 'Choose two different currencies.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setConverting(true);
    setConvertError('');
    try {
      const data = await fetchRates(from);
      const rate = data.rates[to];
      const value = Number(amount);
      const conversion = {
        id: crypto.randomUUID(),
        date: data.date,
        amount: value,
        from,
        to,
        rate,
        result: value * rate,
      };
      setResult(conversion);
      addConversion(conversion);
    } catch {
      setConvertError("Couldn't convert right now.");
    } finally {
      setConverting(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Convert currencies"
        subtitle="Daily exchange rates from the free Fawaz Currency API."
      />

      <div className="converter-grid">
        <section className="card">
          <h2 className="card-title">Amount to convert</h2>

          {currencies.loading && <LoadingState label="Loading currencies..." />}
          {currencies.error && <ErrorState onRetry={currencies.retry} />}

          {currencies.data && (
            <form onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="amount">Amount</label>
                <AmountInput
                  id="amount"
                  value={amount}
                  onChange={setAmount}
                  hasError={Boolean(errors.amount)}
                  describedBy="amount-help"
                />
                {errors.amount ? (
                  <p id="amount-help" className="field-error">
                    {errors.amount}
                  </p>
                ) : (
                  <p id="amount-help" className="hint">
                    Positive number, up to 2 decimals.
                  </p>
                )}
              </div>

              <div className="pair-fields">
                <CurrencySelect
                  id="from"
                  label="From"
                  value={from}
                  onChange={setFrom}
                  currencies={currencies.data}
                />
                <button
                  type="button"
                  className="swap-btn"
                  onClick={handleSwap}
                  aria-label="Swap currencies"
                >
                  ⇆
                </button>
                <CurrencySelect
                  id="to"
                  label="To"
                  value={to}
                  onChange={setTo}
                  currencies={currencies.data}
                />
              </div>
              {errors.pair && <p className="field-error">{errors.pair}</p>}

              <button type="submit" className="btn btn-primary btn-block" disabled={converting}>
                {converting ? 'Converting...' : 'Convert'}
              </button>
            </form>
          )}

          {convertError && (
            <div className="result-space">
              <ErrorState title={convertError} />
            </div>
          )}

          {result && !convertError && (
            <ConversionResult
              conversion={result}
              isFavorite={isFavorite(result.from, result.to)}
              onToggleFavorite={() => toggleFavorite(result.from, result.to, result.rate)}
            />
          )}
        </section>

        <aside className="side-column">
          <FavoritesPanel onSelect={handleSelectFavorite} />
          <RecentPanel />
        </aside>
      </div>
    </>
  );
}
