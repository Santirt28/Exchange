export const initialState = {
  favorites: [],
  history: [],
};

const MAX_HISTORY = 50;

function samePair(item, from, to) {
  return item.from === from && item.to === to;
}

export function exchangeReducer(state, action) {
  switch (action.type) {
    case 'ADD_CONVERSION':
      return {
        ...state,
        history: [action.payload, ...state.history].slice(0, MAX_HISTORY),
      };

    case 'CLEAR_HISTORY':
      return { ...state, history: [] };

    case 'TOGGLE_FAVORITE': {
      const { from, to, rate } = action.payload;
      const exists = state.favorites.some((fav) => samePair(fav, from, to));

      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((fav) => !samePair(fav, from, to))
          : [...state.favorites, { from, to, rate }],
      };
    }

    case 'REMOVE_FAVORITE': {
      const { from, to } = action.payload;
      return {
        ...state,
        favorites: state.favorites.filter((fav) => !samePair(fav, from, to)),
      };
    }

    default:
      return state;
  }
}

// Derived value: the pair converted the most times, like "USD → COP".
export function getMostUsedPair(history) {
  if (history.length === 0) return null;

  const counts = {};
  history.forEach((item) => {
    const pair = `${item.from} → ${item.to}`;
    counts[pair] = (counts[pair] || 0) + 1;
  });

  return Object.keys(counts).reduce((best, pair) =>
    counts[pair] > counts[best] ? pair : best,
  );
}
