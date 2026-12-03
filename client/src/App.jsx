
import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            <span className="brand-icon">B</span>
            <span>BookNest</span>
          </Link>
          <span className="header-caption">Your library, at your fingertips</span>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={
            <div className="state-message">
              <h2>Page not found</h2>
              <Link to="/" className="text-link">Return to the catalog</Link>
            </div>
          } />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>BookNest · Library Management System</p>
      </footer>
    </div>
  );
}

export default App;
