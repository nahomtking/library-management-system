
import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SpaceBookingPage from './pages/SpaceBookingPage.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { ReadingListProvider } from './context/ReadingListContext.jsx';
import './App.css';

function App() {
  return (
    <ReadingListProvider>
      <div className="app">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/spaces"
              element={
                <ProtectedRoute>
                  <SpaceBookingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="*"
              element={
                <div className="state-message">
                  <h2>Page not found</h2>
                  <Link to="/" className="text-link">
                    Return to the catalog
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="site-footer">
          <p>BookNest · Library Management System</p>
        </footer>
      </div>
    </ReadingListProvider>
  );
}

export default App;
