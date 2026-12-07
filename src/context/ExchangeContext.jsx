import { createContext, useEffect, useMemo, useReducer } from 'react';
import { exchangeReducer, getMostUsedPair, initialState, samePair } from './exchangeReducer';

export const ExchangeContext = createContext(null);

const STORAGE_KEY = 'currency-converter';

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...initialState, ...saved } : initialState;
  } catch {
    return initialState;
  }
}

export function ExchangeProvider({ children }) {
  const [state, dispatch] = useReducer(exchangeReducer, undefined, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(
    () => ({
      favorites: state.favorites,
      history: state.history,
      mostUsedPair: getMostUsedPair(state.history),

      addConversion: (conversion) =>
        dispatch({ type: 'ADD_CONVERSION', payload: conversion }),
      clearHistory: () => dispatch({ type: 'CLEAR_HISTORY' }),
      toggleFavorite: (from, to, rate) =>
        dispatch({ type: 'TOGGLE_FAVORITE', payload: { from, to, rate } }),
      isFavorite: (from, to) =>
        state.favorites.some((fav) => samePair(fav, from, to)),
    }),
    [state],
  );

  return (
    <ExchangeContext.Provider value={value}>{children}</ExchangeContext.Provider>
  );
}
