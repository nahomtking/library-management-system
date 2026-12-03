
import { Link } from 'react-router-dom';

function BookCard({ book }) {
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
            <span>{book.publishedYear || 'Publication year unavailable'}</span>
            <span className="view-details">View details →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default BookCard;
