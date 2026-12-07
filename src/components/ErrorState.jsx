export default function ErrorState({
  title = "Couldn't load exchange rates.",
  message = 'Check your connection and try again.',
  onRetry,
}) {
  return (
    <div className="error-box" role="alert">
      <p className="error-title">{title}</p>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-outline" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
