
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useReadingList } from '../context/useReadingList.js';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookDetail() {
  const { id } = useParams();
  const { readingList, addBook, removeBook } = useReadingList();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isInReadingList = readingList.some(
    (item) => item.id === book?.id,
  );

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError('');
      setBook(null);

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (response.status === 404) {
          throw new Error('This book could not be found.');
        }

        if (!response.ok) {
          throw new Error(`Unable to load this book (${response.status}).`);
        }

        const result = await response.json();
        setBook(result);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="state-message">
        <span className="loader" /> Loading book details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-message error-state">
        <h2>Book unavailable</h2>
        <p>{error}</p>
        <Link to="/" className="primary-button">
          Back to catalog
        </Link>
      </div>
    );
  }

  if (!book) return null;

  function handleReadingListClick() {
    if (isInReadingList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

  return (
    <section className="detail-page">
      <Link to="/" className="back-link">
        ← Back to catalog
      </Link>

      <article className="detail-card">
        <div className="detail-cover">
          <span className="cover-symbol">▤</span>
          <span className="cover-label">BOOKNEST COLLECTION</span>
        </div>

        <div className="detail-content">
          <span className="eyebrow">
            {book.genre?.name || 'BOOK DETAILS'}
          </span>

          <h1>{book.title}</h1>
          <p className="detail-author">by {book.author}</p>

          <button
            type="button"
            onClick={handleReadingListClick}
            className="reading-list-button"
          >
            {isInReadingList
              ? 'Remove from reading list'
              : 'Add to reading list'}
          </button>

          <div className="detail-divider" />

          <h2>About this book</h2>

          <p className="detail-description">
            {book.description ||
              'No description is available for this book yet.'}
          </p>

          <dl className="book-information">
            <div>
              <dt>Author</dt>
              <dd>{book.author}</dd>
            </div>

            <div>
              <dt>Genre</dt>
              <dd>{book.genre?.name || 'Not specified'}</dd>
            </div>

            <div>
              <dt>ISBN</dt>
              <dd>{book.isbn || 'Not available'}</dd>
            </div>

            <div>
              <dt>Published year</dt>
              <dd>{book.publishedYear || 'Not available'}</dd>
            </div>

            <div>
              <dt>Total copies</dt>
              <dd>{book.totalCopies ?? 'Not available'}</dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  );
}

export default BookDetail;
