export function validateAmount(value) {
  const text = String(value).trim();

  if (text === '') return 'Enter an amount.';
  if (!/^-?\d+(\.\d+)?$/.test(text)) return 'Enter a valid number.';
  if (Number(text) <= 0) return 'Amount must be greater than 0.';
  if (text.includes('.') && text.split('.')[1].length > 2) {
    return 'Use up to 2 decimals.';
  }
  return '';
}
