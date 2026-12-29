
import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import MovieDetails from './components/MovieDetails'
import SortBar from './components/SortBar'
import Watchlist from './pages/Watchlist'

import {
  getPopularMovies,
  searchMovies,
} from './services/movieService'

const IMAGE = 'https://image.tmdb.org/t/p/w500'

function Home() {
  const [movies, setMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [sortType, setSortType] = useState('default')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load popular movies when the page opens
  useEffect(() => {
    loadPopularMovies()
  }, [])

  const formatMovies = (results) => {
    return results.map((movie) => ({
      ...movie,
      poster_url: movie.poster_path
        ? `${IMAGE}${movie.poster_path}`
        : null,
    }))
  }

  const loadPopularMovies = async () => {
    try {
      setLoading(true)
      setError('')

      const results = await getPopularMovies()

      setMovies(formatMovies(results))
      setSortType('default')
    } catch (err) {
      console.error('Popular movies error:', err)
      setError('Unable to load movies. Please check your API key and internet connection.')
    } finally {
      setLoading(false)
    }
  }

  // Search movies using TMDB API
  const handleSearch = async (searchTerm) => {
    try {
      setLoading(true)
      setError('')

      const results = await searchMovies(searchTerm)

      setMovies(formatMovies(results))
      setSortType('default')
    } catch (err) {
      console.error('Search error:', err)
      setError('Movie search failed. Please try again.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const sortedMovies = [...movies]

  if (sortType === 'high') {
    sortedMovies.sort(
      (a, b) => b.vote_average - a.vote_average
    )
  } else if (sortType === 'low') {
    sortedMovies.sort(
      (a, b) => a.vote_average - b.vote_average
    )
  } else if (sortType === 'latest') {
    sortedMovies.sort(
      (a, b) =>
        new Date(b.release_date) - new Date(a.release_date)
    )
  }

  return (
    <>
      <section className="hero">
        <h1>Welcome to CINEVERSE</h1>
        <p>Discover Movies. Explore Universes.</p>

        <SearchBar onSearch={handleSearch} />

        <button onClick={loadPopularMovies}>
          Explore Popular Movies
        </button>
      </section>

      <section className="movies">
        <h2>Discover Movies 🎬</h2>

        <SortBar onSort={setSortType} />

        {loading ? (
          <p>Loading movies... Please wait.</p>
        ) : error ? (
          <p>{error}</p>
        ) : sortedMovies.length > 0 ? (
          <MovieList
            movies={sortedMovies}
            onSelect={setSelectedMovie}
          />
        ) : (
          <p>No movies found. Try another search.</p>
        )}
      </section>

      <MovieDetails
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </>
  )
}

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="logo">
          🎬 CINEVERSE
        </Link>

        <div>
          <Link to="/">Home</Link>
          <Link to="/watchlist">My Watchlist ❤️</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watchlist" element={<Watchlist />} />
      </Routes>

      <footer>
        <p>© 2026 CINEVERSE | Movie Explorer</p>
      </footer>
    </div>
  )
}

export default App
