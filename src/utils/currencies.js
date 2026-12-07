// Codes that are old, replaced or not real money, so we hide them.
const HIDDEN_CODES = ['SLL', 'CUC', 'HRK', 'XDR'];

// Names the API returns empty or wrong.
const NAME_FIXES = {
  ZWG: 'Zimbabwe Gold',
  XCG: 'Caribbean Guilder',
  AWG: 'Aruban Florin',
};

const OFFICIAL_CODES = new Set(Intl.supportedValuesOf('currency'));

// The API mixes real currencies with crypto. Keep only official currencies
// and return them as { USD: 'US Dollar', ... } with uppercase codes.
export function cleanCurrencies(apiNames) {
  const result = {};

  Object.keys(apiNames)
    .map((code) => code.toUpperCase())
    .filter((code) => OFFICIAL_CODES.has(code) && !HIDDEN_CODES.includes(code))
    .sort()
    .forEach((code) => {
      result[code] = NAME_FIXES[code] || apiNames[code.toLowerCase()] || code;
    });

  return result;
}
