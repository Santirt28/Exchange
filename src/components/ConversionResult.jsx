import { Link } from 'react-router-dom';
import { formatMoney, formatRate } from '../utils/format';

export default function ConversionResult({ conversion, isFavorite, onToggleFavorite }) {
  const { amount, from, to, rate, result, date } = conversion;

  return (
    <div className="result-box" aria-live="polite">
      <p className="muted">
        {formatMoney(amount)} {from} =
      </p>
      <p className="result-big">
        {formatMoney(result)} {to}
      </p>
      <p className="result-rates">
        1 {from} = {formatRate(rate)} {to} · 1 {to} = {formatRate(1 / rate)} {from}
      </p>
      <p className="hint">Rates for {date}</p>

      <div className="result-actions">
        <button type="button" className="btn btn-outline" onClick={onToggleFavorite}>
          <span className="star">{isFavorite ? '★' : '☆'}</span>
          {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        </button>
        <Link to={`/currency/${to}?base=${from}`} className="link">
          View {to} chart →
        </Link>
      </div>
    </div>
  );
}
