import { useExchange } from '../hooks/useExchange';
import EmptyState from './EmptyState';

export default function FavoritesPanel({ onSelect }) {
  const { favorites } = useExchange();

  return (
    <section className="card">
      <h2 className="card-title">Favorite pairs</h2>
      {favorites.length === 0 ? (
        <EmptyState text="No favorites yet. Convert and tap ☆ to save a pair." />
      ) : (
        <ul className="pair-list">
          {favorites.map((fav) => (
            <li key={`${fav.from}-${fav.to}`}>
              <button
                type="button"
                className="pair-row"
                onClick={() => onSelect?.(fav.from, fav.to)}
              >
                <strong>
                  {fav.from} → {fav.to}
                </strong>
                <span className="muted">{fav.rate.toFixed(4)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
