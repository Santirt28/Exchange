import { useEffect, useMemo, useRef, useState } from 'react';

export default function CurrencySelect({ id, label, value, onChange, currencies }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef(null);

  const options = useMemo(() => {
    const search = query.trim().toLowerCase();
    return Object.entries(currencies).filter(
      ([code, name]) =>
        search === '' ||
        code.toLowerCase().includes(search) ||
        name.toLowerCase().includes(search),
    );
  }, [currencies, query]);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' });
  }, [active, open]);

  function openList() {
    setQuery('');
    setActive(Math.max(0, Object.keys(currencies).indexOf(value)));
    setOpen(true);
  }

  function closeList() {
    setOpen(false);
    setQuery('');
  }

  function choose(code) {
    onChange(code);
    closeList();
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) openList();
      else setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (options[active]) choose(options[active][0]);
    } else if (event.key === 'Escape') {
      closeList();
    }
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="combo">
        <input
          id={id}
          className="input combo-input"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={open ? 'Search code or name...' : 'Choose currency'}
          value={open ? query : value ? `${value} — ${currencies[value] ?? ''}` : ''}
          onFocus={openList}
          onClick={() => !open && openList()}
          onBlur={closeList}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
        />
        <span className="combo-arrow" aria-hidden="true">
          ▾
        </span>

        {open && (
          <ul id={`${id}-list`} role="listbox" className="combo-list" ref={listRef}>
            {options.length === 0 ? (
              <li className="combo-empty">No currencies match &quot;{query}&quot;</li>
            ) : (
              options.map(([code, name], index) => (
                <li
                  key={code}
                  role="option"
                  aria-selected={code === value}
                  className={[
                    'combo-option',
                    index === active ? 'active' : '',
                    code === value ? 'selected' : '',
                  ].join(' ')}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    choose(code);
                  }}
                  onMouseEnter={() => setActive(index)}
                >
                  <strong>{code}</strong>
                  <span className="muted">{name}</span>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
