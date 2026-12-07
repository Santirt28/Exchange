export default function StatCard({ label, value, note, trend }) {
  return (
    <div className="card stat-card">
      <p className="hint">{label}</p>
      <p className={trend ? `stat-value trend-${trend}` : 'stat-value'}>
        {trend === 'up' && '▲ '}
        {trend === 'down' && '▼ '}
        {value}
      </p>
      {note && <p className="hint">{note}</p>}
    </div>
  );
}
