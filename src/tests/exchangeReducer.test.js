import { exchangeReducer, getMostUsedPair, initialState } from '../context/exchangeReducer';

const usdToCop = { id: '1', from: 'USD', to: 'COP', amount: 100, rate: 3500, result: 350000 };
const eurToGbp = { id: '2', from: 'EUR', to: 'GBP', amount: 10, rate: 0.83, result: 8.3 };

describe('exchangeReducer', () => {
  test('adds new conversions to the top of the history without changing the old state', () => {
    const first = exchangeReducer(initialState, { type: 'ADD_CONVERSION', payload: usdToCop });
    const second = exchangeReducer(first, { type: 'ADD_CONVERSION', payload: eurToGbp });

    expect(second.history).toEqual([eurToGbp, usdToCop]);
    expect(first.history).toEqual([usdToCop]);
    expect(initialState.history).toEqual([]);
  });

  test('toggling the same favorite pair adds it once and then removes it', () => {
    const action = { type: 'TOGGLE_FAVORITE', payload: { from: 'USD', to: 'COP', rate: 3500 } };

    const added = exchangeReducer(initialState, action);
    expect(added.favorites).toEqual([{ from: 'USD', to: 'COP', rate: 3500 }]);

    const removed = exchangeReducer(added, action);
    expect(removed.favorites).toEqual([]);
  });

  test('getMostUsedPair returns the pair converted the most times', () => {
    expect(getMostUsedPair([])).toBeNull();
    expect(getMostUsedPair([usdToCop, eurToGbp, usdToCop])).toBe('USD → COP');
  });
});
