
import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);

        const query = params.toString();
        const url = `${API_URL}/books${query ? `?${query}` : ''}`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load books (${response.status}).`);
        }

        const result = await response.json();
        setBooks(Array.isArray(result) ? result : result.data || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while loading books.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [search, genreId]);

  if (loading) {
    return <div className="state-message"><span className="loader" /> Loading books...</div>;
  }

  if (error) {
    return (
      <div className="state-message error-state">
        <span className="state-icon">!</span>
        <h3>We couldn't load the books</h3>
        <p>{error}</p>
        <button className="primary-button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-message">
        <span className="state-icon">⌕</span>
        <h3>No books found</h3>
        <p>Try another search or choose a different genre.</p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
