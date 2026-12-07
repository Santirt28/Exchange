import EmptyState from '../components/EmptyState';
import FavoritesPanel from '../components/FavoritesPanel';
import PageHeader from '../components/PageHeader';
import { useExchange } from '../hooks/useExchange';
import { formatMoney, formatRate } from '../utils/format';

export default function HistoryPage() {
  const { history, clearHistory, mostUsedPair } = useExchange();
  const count = history.length;

  const subtitle = count
    ? `Saved in your browser. ${count} conversion${count === 1 ? '' : 's'} · most used: ${mostUsedPair}`
    : 'Saved in your browser.';

  return (
    <>
      <PageHeader title="History" subtitle={subtitle} />

      <div className="history-grid">
        <FavoritesPanel removable />

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Recent conversions</h2>
            {count > 0 && (
              <button type="button" className="btn btn-danger" onClick={clearHistory}>
                Clear history
              </button>
            )}
          </div>

          {count === 0 ? (
            <EmptyState
              title="No conversions yet"
              text="Your conversions will show up here."
              linkTo="/"
              linkText="Make a conversion"
            />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th className="num">Amount</th>
                    <th className="num">Result</th>
                    <th className="num">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td>{item.date}</td>
                      <td className="num">
                        {formatMoney(item.amount)} {item.from}
                      </td>
                      <td className="num">
                        <strong>
                          {formatMoney(item.result)} {item.to}
                        </strong>
                      </td>
                      <td className="num">{formatRate(item.rate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
