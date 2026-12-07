import { useContext } from 'react';
import { ExchangeContext } from '../context/ExchangeContext';

// Custom hook to read favorites and history from any component.
export function useExchange() {
  const context = useContext(ExchangeContext);
  if (!context) {
    throw new Error('useExchange must be used inside ExchangeProvider');
  }
  return context;
}
