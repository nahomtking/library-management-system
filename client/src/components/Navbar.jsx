
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/useReadingList.js';
function Navbar() {
  const { readingList } = useReadingList();
  const token = localStorage.getItem('token');

  return (
    <header className="site-header">
      <nav className="header-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">B</span>
          <span>BookNest</span>
        </Link>

        <span className="header-caption">
          Your library, at your fingertips
        </span>

        <div className="nav-links">
          <Link to="/">Catalog</Link>
          <span>Reading list: {readingList.length}</span>
          <Link to="/spaces">Book a space</Link>

          {token ? (
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/';
              }}
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
