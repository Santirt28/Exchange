const HIDDEN_CODES = ['SLL', 'CUC', 'HRK', 'XDR'];

const NAME_FIXES = {
  ZWG: 'Zimbabwe Gold',
  XCG: 'Caribbean Guilder',
};

const OFFICIAL_CODES = new Set(Intl.supportedValuesOf('currency'));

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

export function matchesCurrency(code, name, query) {
  const search = query.trim().toLowerCase();
  return (
    search === '' ||
    code.toLowerCase().includes(search) ||
    name.toLowerCase().includes(search)
  );
}
