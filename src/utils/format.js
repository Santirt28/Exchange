export function formatMoney(value) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatRate(value) {
  if (value >= 1000) return formatMoney(value);
  return value.toFixed(5);
}

export function formatShortDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function daysAgo(days) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

export function formatAmountInput(raw) {
  const match = /^(-?)(\d*)(\.\d*)?$/.exec(raw);
  if (!match) return raw;

  const [, sign, integer, decimals = ''] = match;
  const withCommas = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return sign + withCommas + decimals;
}
