import { useLayoutEffect, useRef } from 'react';
import { formatAmountInput } from '../utils/format';

export default function AmountInput({ id, value, onChange, hasError, describedBy }) {
  const inputRef = useRef(null);
  const charsBeforeCursor = useRef(null);

  function handleChange(event) {
    const { value: shown, selectionStart } = event.target;
    charsBeforeCursor.current = shown.slice(0, selectionStart).replace(/,/g, '').length;
    onChange(shown.replace(/,/g, ''));
  }

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (charsBeforeCursor.current === null || document.activeElement !== input) return;

    let position = 0;
    let count = 0;
    while (position < input.value.length && count < charsBeforeCursor.current) {
      if (input.value[position] !== ',') count++;
      position++;
    }
    input.setSelectionRange(position, position);
    charsBeforeCursor.current = null;
  }, [value]);

  return (
    <input
      ref={inputRef}
      id={id}
      className={hasError ? 'input input-error' : 'input'}
      inputMode="decimal"
      autoComplete="off"
      value={formatAmountInput(value)}
      onChange={handleChange}
      aria-invalid={hasError}
      aria-describedby={describedBy}
    />
  );
}
