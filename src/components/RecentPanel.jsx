import { Link } from 'react-router-dom';
import { useExchange } from '../hooks/useExchange';
import { formatMoney } from '../utils/format';
import EmptyState from './EmptyState';

export default function RecentPanel({ limit = 3 }) {
  const { history } = useExchange();
  const recent = history.slice(0, limit);

  return (
    <section className="card">
      <div className="card-header">
        <h2 className="card-title">Recent</h2>
        {history.length > 0 && (
          <Link to="/history" className="link">
            See all
          </Link>
        )}
      </div>
      {recent.length === 0 ? (
        <EmptyState text="Your conversions will show up here." />
      ) : (
        <ul className="recent-list">
          {recent.map((item) => (
            <li key={item.id}>
              <strong>
                {formatMoney(item.amount)} {item.from}
              </strong>{' '}
              → {formatMoney(item.result)} {item.to}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
