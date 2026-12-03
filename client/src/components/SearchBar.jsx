
import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(value.trim());
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [value, onSearch]);

  return (
    <label className="search-control">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search by book title or author..."
        aria-label="Search books by title or author"
      />
      {value && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setValue('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </label>
  );
}

export default SearchBar;
