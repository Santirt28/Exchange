import { formatAmountInput } from '../utils/format';
import { getSeriesStats } from '../utils/stats';
import { validateAmount } from '../utils/validate';

describe('validateAmount', () => {
  test('rejects empty, non-numeric, negative and too many decimals', () => {
    expect(validateAmount('')).toBe('Enter an amount.');
    expect(validateAmount('abc')).toBe('Enter a valid number.');
    expect(validateAmount('-50')).toBe('Amount must be greater than 0.');
    expect(validateAmount('0')).toBe('Amount must be greater than 0.');
    expect(validateAmount('10.123')).toBe('Use up to 2 decimals.');
  });

  test('accepts positive numbers with up to 2 decimals', () => {
    expect(validateAmount('100')).toBe('');
    expect(validateAmount('99.5')).toBe('');
    expect(validateAmount('0.25')).toBe('');
  });
});

test('formatAmountInput adds thousands commas and leaves other text alone', () => {
  expect(formatAmountInput('1250000.75')).toBe('1,250,000.75');
  expect(formatAmountInput('999')).toBe('999');
  expect(formatAmountInput('abc')).toBe('abc');
});

test('getSeriesStats finds the change, high and low of a series', () => {
  const stats = getSeriesStats([
    { date: '2026-09-01', value: 100 },
    { date: '2026-10-01', value: 90 },
    { date: '2026-11-01', value: 130 },
    { date: '2026-12-01', value: 110 },
  ]);

  expect(stats.changePercent).toBeCloseTo(10);
  expect(stats.high).toEqual({ date: '2026-11-01', value: 130 });
  expect(stats.low).toEqual({ date: '2026-10-01', value: 90 });
  expect(getSeriesStats([])).toBeNull();
});
