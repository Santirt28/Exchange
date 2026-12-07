import { useExchange } from '../hooks/useExchange';
import { formatRate } from '../utils/format';
import EmptyState from './EmptyState';

export default function FavoritesPanel({ onSelect, removable = false }) {
  const { favorites, toggleFavorite } = useExchange();

  return (
    <section className="card">
      <h2 className="card-title">Favorite pairs</h2>
      {favorites.length === 0 ? (
        <EmptyState text="No favorites yet. Convert and tap ☆ to save a pair." />
      ) : (
        <ul className="pair-list">
          {favorites.map((fav) => {
            const info = (
              <>
                <strong>
                  {fav.from} → {fav.to}
                </strong>
                <span className="muted">{formatRate(fav.rate)}</span>
              </>
            );

            return (
              <li key={`${fav.from}-${fav.to}`}>
                {removable ? (
                  <div className="pair-row">
                    <span className="pair-info">{info}</span>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => toggleFavorite(fav.from, fav.to, fav.rate)}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="pair-row"
                    onClick={() => onSelect?.(fav.from, fav.to)}
                  >
                    {info}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
