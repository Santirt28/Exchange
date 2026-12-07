import { useExchange } from '../hooks/useExchange';

export default function FavoriteButton({ from, to, rate, showLabel = true }) {
  const { isFavorite, toggleFavorite } = useExchange();
  const saved = isFavorite(from, to);
  const label = saved ? 'Remove from favorites' : 'Add to favorites';

  return (
    <button
      type="button"
      className={showLabel ? 'btn btn-outline' : 'star-btn'}
      onClick={() => toggleFavorite(from, to, rate)}
      aria-label={showLabel ? undefined : `${label}: ${from} → ${to}`}
      aria-pressed={saved}
    >
      <span className="star">{saved ? '★' : '☆'}</span>
      {showLabel && label}
    </button>
  );
}
