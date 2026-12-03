
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/useReadingList.js';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id,
  );

  function handleReadingListClick() {
    if (isInReadingList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-link">
        <div className="book-cover">
          <span className="cover-symbol">▤</span>
          <span className="cover-label">BOOKNEST COLLECTION</span>
        </div>

        <div className="book-card-content">
          <span className="book-genre">
            {book.genre?.name || 'General'}
          </span>

          <h3>{book.title}</h3>
          <p className="book-author">by {book.author}</p>

          <div className="book-card-footer">
            <span>
              {book.publishedYear || 'Publication year unavailable'}
            </span>
            <span className="view-details">View details →</span>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleReadingListClick}
        className="reading-list-button"
      >
        {isInReadingList ? 'Remove from reading list' : 'Add to reading list'}
      </button>
    </article>
  );
}

export default BookCard;
