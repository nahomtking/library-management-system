
import { useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not load genres.');
        }

        const result = await response.json();
        setGenres(Array.isArray(result) ? result : result.data || []);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setGenreError(error.message);
        }
      }
    }

    fetchGenres();

    return () => controller.abort();
  }, []);

  return (
    <section className="home-page">
      <div className="hero">
        <div className="hero-content">
          <span className="eyebrow">DISCOVER YOUR NEXT READ</span>
          <h1>Find a book worth getting lost in.</h1>
          <p>Explore our collection, search your favorites, and discover something new.</p>
        </div>
        <div className="hero-decoration" aria-hidden="true">📚</div>
      </div>

      <section className="catalog-section">
        <div className="catalog-heading">
          <div>
            <span className="eyebrow">THE COLLECTION</span>
            <h2>Explore books</h2>
          </div>
          <span className="catalog-subtitle">Find your next favorite</span>
        </div>

        <div className="catalog-controls">
          <SearchBar onSearch={setSearch} />
          <label className="genre-control">
            <span className="visually-hidden">Filter by genre</span>
            <select
              value={genreId}
              onChange={(event) => setGenreId(event.target.value)}
              aria-label="Filter books by genre"
            >
              <option value="">All genres</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {genreError && <p className="inline-warning">{genreError}</p>}

        <BookGrid search={search} genreId={genreId} />
      </section>
    </section>
  );
}

export default HomePage;
