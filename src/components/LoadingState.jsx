export default function LoadingState({ label = 'Loading rates...' }) {
  return (
    <div className="loading" role="status">
      <p className="loading-label">{label}</p>
      <div className="skeleton" style={{ width: '90%' }} />
      <div className="skeleton" style={{ width: '65%' }} />
      <div className="skeleton" style={{ width: '78%' }} />
      <div className="skeleton" style={{ width: '55%' }} />
    </div>
  );
}
