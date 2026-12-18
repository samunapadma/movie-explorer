
import { useState } from 'react';
import './App.css';

const movies = [
  {
    id: 1,
    title: 'Inception',
    genre: 'Action',
    rating: '8.8',
    year: '2010',
    image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg'
  },
  {
    id: 2,
    title: 'Interstellar',
    genre: 'Drama',
    rating: '8.7',
    year: '2014',
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'
  },
  {
    id: 3,
    title: 'The Dark Knight',
    genre: 'Action',
    rating: '9.0',
    year: '2008',
    image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg'
  },
  {
    id: 4,
    title: 'Titanic',
    genre: 'Romance',
    rating: '7.9',
    year: '1997',
    image: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg'
  },
  {
    id: 5,
    title: 'Avengers: Endgame',
    genre: 'Action',
    rating: '8.4',
    year: '2019',
    image: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg'
  },
  {
    id: 6,
    title: 'Joker',
    genre: 'Drama',
    rating: '8.1',
    year: '2019',
    image: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg'
  }
];

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || movie.genre === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <nav className="navbar">
        <h1>🎬 Movie Explorer</h1>
        <span>Discover Your Favourite Movies</span>
      </nav>

      <main className="container">
        <section className="hero">
          <h2>Explore Movies</h2>
          <p>Find your favourite movies and discover new stories.</p>

          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>

        <section className="movie-section">
          <h2>Browse Categories</h2>

          <div className="categories">
            {['All', 'Action', 'Drama', 'Romance'].map((item) => (
              <button
                key={item}
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <h2>Popular Movies</h2>

          <div className="movie-grid">
            {filteredMovies.length > 0 ? (
              filteredMovies.map((movie) => (
                <div className="movie-card" key={movie.id}>
                  <img src={movie.image} alt={movie.title} />

                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.year} | {movie.genre}</p>
                    <p className="rating">⭐ {movie.rating} / 10</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">No movies found!</p>
            )}
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Movie Explorer | Created using React.js</p>
      </footer>
    </div>
  );
}

export default App;
